/*
 * Animasyon (tween) yöneticisi. Oyun döngüsünün zamanıyla çalışır;
 * sekme arka plana geçince animasyonlar da durur.
 *
 * PK.Tweens.to(obj, { x: 100 }, { duration: 300, ease: 'outCubic' }) -> Promise
 * PK.Tweens.wait(200) -> Promise
 */
(function (PK) {
  'use strict';

  class TweenManager {
    constructor() { this.list = []; this.timeScale = 1; }

    to(target, props, opts = {}) {
      return new Promise(resolve => {
        const from = {};
        for (const k of Object.keys(props)) from[k] = target[k];
        this.list.push({
          target, from, to: props,
          duration: Math.max(1, opts.duration || 300),
          delay: opts.delay || 0,
          ease: PK.Utils.Ease[opts.ease || 'outCubic'] || PK.Utils.Ease.outCubic,
          onUpdate: opts.onUpdate, resolve, t: 0, started: false, tag: opts.tag
        });
      });
    }

    // Özel ilerleme fonksiyonu: fn(p) p=0..1 (eğrili uçuşlar için)
    run(duration, fn, opts = {}) {
      const holder = { p: 0 };
      return this.to(holder, { p: 1 }, { ...opts, duration, ease: 'linear', onUpdate: () => fn(holder.p) });
    }

    wait(ms) { return this.to({ v: 0 }, { v: 1 }, { duration: ms, ease: 'linear' }); }

    killTag(tag) { this.list = this.list.filter(tw => tw.tag !== tag); }

    update(dtMs) {
      const dt = dtMs * this.timeScale;
      const done = [];
      for (const tw of this.list) {
        if (tw.delay > 0) { tw.delay -= dt; if (tw.delay > 0) continue; }
        if (!tw.started) { // başlangıç değerlerini gecikme bittiğinde al
          for (const k of Object.keys(tw.to)) tw.from[k] = tw.target[k];
          tw.started = true;
        }
        tw.t += dt;
        const p = Math.min(1, tw.t / tw.duration);
        const e = tw.ease(p);
        for (const k of Object.keys(tw.to)) tw.target[k] = tw.from[k] + (tw.to[k] - tw.from[k]) * e;
        if (tw.onUpdate) tw.onUpdate(e);
        if (p >= 1) done.push(tw);
      }
      if (done.length) {
        this.list = this.list.filter(tw => !done.includes(tw));
        for (const tw of done) tw.resolve();
      }
    }
  }

  PK.TweenManager = TweenManager;
  PK.Tweens = new TweenManager();
})(globalThis.PK = globalThis.PK || {});
