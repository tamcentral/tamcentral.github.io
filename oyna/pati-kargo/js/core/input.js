/*
 * Girdi: mouse, dokunmatik ve klavyeyi tek bir sisteme toplar.
 * Oyun kodu "mouse mu parmak mı" diye hiç düşünmez; sadece 'down', 'move', 'up', 'key' olaylarını dinler.
 */
(function (PK) {
  'use strict';

  class Input extends PK.EventBus {
    constructor(canvas) {
      super();
      this.canvas = canvas;
      this.x = -1; this.y = -1;
      this.isDown = false;
      this.hasMouse = false;

      const pos = e => {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };

      canvas.addEventListener('pointerdown', e => {
        e.preventDefault();
        PK.Audio.unlock();
        const p = pos(e);
        this.x = p.x; this.y = p.y; this.isDown = true;
        this.hasMouse = e.pointerType === 'mouse';
        this.emit('down', p);
      });
      canvas.addEventListener('pointermove', e => {
        const p = pos(e);
        this.x = p.x; this.y = p.y;
        if (e.pointerType === 'mouse') this.hasMouse = true;
        this.emit('move', p);
      });
      const up = e => {
        if (!this.isDown) return;
        this.isDown = false;
        this.emit('up', pos(e));
      };
      canvas.addEventListener('pointerup', up);
      canvas.addEventListener('pointercancel', up);
      canvas.addEventListener('pointerleave', () => { this.x = -1; this.y = -1; });
      canvas.addEventListener('contextmenu', e => e.preventDefault());

      window.addEventListener('keydown', e => {
        if (e.repeat) return;
        PK.Audio.unlock();
        this.emit('key', { key: e.key.toLowerCase(), code: e.code });
      });
    }
  }

  PK.Input = Input;
})(globalThis.PK = globalThis.PK || {});
