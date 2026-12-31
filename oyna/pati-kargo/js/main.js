/*
 * BAŞLANGIÇ NOKTASI
 * Her şeyi kurar ve oyun döngüsünü başlatır.
 *
 * Adres çubuğu seçenekleri (test için):
 *   index.html?level=25     -> 25. seviyeden başla
 *   index.html?debug=1      -> N: sonraki seviye, B: önceki seviye
 *   index.html?reset=1      -> kaydı sıfırla
 *   index.html?kalite=2     -> grafik kalitesini sabitle (0 düşük, 1 orta, 2 yüksek; otomatik ayar kapanır)
 */
(function (PK) {
  'use strict';

  function showError(msg) {
    const el = document.getElementById('loading');
    if (!el) return;
    el.style.display = 'flex';
    el.innerHTML = `<div class="err"><b>Bir hata oluştu</b><br>${String(msg).replace(/</g, '&lt;')}</div>`;
  }
  window.addEventListener('error', e => showError(e.message + (e.filename ? `<br><small>${e.filename}:${e.lineno}</small>` : '')));
  window.addEventListener('unhandledrejection', e => console.error(e.reason));

  async function fontsReady() {
    if (!document.fonts || !document.fonts.load) return;
    try {
      await Promise.race([
        Promise.all([document.fonts.load('700 20px "Fredoka"'), document.fonts.load('500 20px "Fredoka"')]),
        new Promise(r => setTimeout(r, 1800))
      ]);
    } catch (e) { /* font yüklenemezse sistem fontu kullanılır */ }
  }

  async function boot() {
    const params = new URLSearchParams(location.search);
    if (params.get('reset')) PK.Storage.clear(PK.CONFIG.SAVE_KEY);

    document.body.classList.add('platform-' + PK.CONFIG.PLATFORM);
    const canvas = document.getElementById('game');
    const save0 = PK.Storage.load(PK.CONFIG.SAVE_KEY, PK.Economy.defaults());
    // ?kalite=0|1|2 ile kalite sabitlenir ve otomatik ayar kapanır (test için)
    const fixedQ = params.get('kalite');
    PK.Quality.level = fixedQ !== null ? Math.max(0, Math.min(2, Number(fixedQ) || 0)) : save0.quality;
    PK.CONFIG.DPR_MAX = Math.min(PK.CONFIG.DPR_MAX, PK.Quality.dpr[PK.Quality.level]);
    const stage = new PK.Stage(canvas, document.getElementById('bg'));
    const input = new PK.Input(canvas);
    const save = save0;
    PK.Audio.setEnabled(save.sound);

    const app = {
      stage, input, save,
      debug: params.get('debug') === '1',
      persist() { PK.Storage.save(PK.CONFIG.SAVE_KEY, save); }
    };

    let lastDpr = stage.dpr;
    stage.on('resize', ({ dpr }) => { if (dpr !== lastDpr) { PK.Art.clearCache(); lastDpr = dpr; } });

    await fontsReady();
    PK.Art.clearCache(); // font yüklendikten sonra yazılı sprite'lar doğru fontla çizilsin

    const scene = new PK.GameScene(app);
    const startAt = parseInt(params.get('level'), 10);
    scene.startLevel(Number.isFinite(startAt) && startAt > 0 ? startAt : save.level);

    const loading = document.getElementById('loading');
    if (loading) { loading.classList.add('hide'); setTimeout(() => loading.remove(), 400); }

    // Oyun döngüsü
    //  - 120 Hz ekranlarda 60 FPS ile sınırlanır (çift iş ve pil tüketimi olmasın)
    //  - Kareler sürekli yavaşsa kalite otomatik düşer: önce piksel yoğunluğu, sonra efektler
    let last = performance.now();
    let samples = [], bootAt = last, lastQChange = last;
    function adaptQuality(now, dt) {
      if (fixedQ !== null || document.hidden || now - bootAt < 2500) return;
      samples.push(dt);
      if (samples.length < 90) return;
      const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
      samples = [];
      if (avg > 24 && PK.Quality.level > 0 && now - lastQChange > 2500) {
        PK.Quality.level--;
        lastQChange = now;
        save.quality = PK.Quality.level;
        app.persist();
        PK.Art.clearCache();
        stage.setMaxDpr(PK.Quality.dpr[PK.Quality.level]);
        console.info('[Pati Kargo] Kalite düşürüldü:', PK.Quality.level, '(ortalama kare', avg.toFixed(1), 'ms)');
      }
    }
    function frame(now) {
      requestAnimationFrame(frame);
      const minGap = scene.isCalm() ? 1000 / 31 : 1000 / 62;   // hareket yokken 30, oyun sırasında 60 FPS
      if (now - last < minGap) return;
      const dt = Math.min(50, now - last);
      last = now;
      PK.Tweens.update(dt);
      scene.update(dt);
      stage.begin();
      scene.draw(stage.ctx);
      adaptQuality(now, dt);
    }
    requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', () => { last = performance.now(); samples = []; });

    // Konsoldan erişim (geliştirme için): PK_APP.scene.startLevel(10)
    window.PK_APP = { app, scene };
  }

  boot().catch(e => { console.error(e); showError(e.message); });
})(globalThis.PK = globalThis.PK || {});
