/*
 * BAŞLANGIÇ NOKTASI
 * Her şeyi kurar ve oyun döngüsünü başlatır.
 *
 * Adres çubuğu seçenekleri (test için):
 *   index.html?level=25     -> 25. seviyeden başla
 *   index.html?debug=1      -> N: sonraki seviye, B: önceki seviye
 *   index.html?reset=1      -> kaydı sıfırla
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
    const stage = new PK.Stage(canvas);
    const input = new PK.Input(canvas);
    const save = PK.Storage.load(PK.CONFIG.SAVE_KEY, PK.Economy.defaults());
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

    let last = performance.now();
    function frame(now) {
      const dt = Math.min(50, now - last);
      last = now;
      PK.Tweens.update(dt);
      scene.update(dt);
      stage.begin();
      scene.draw(stage.ctx);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', () => { last = performance.now(); });

    // Konsoldan erişim (geliştirme için): PK_APP.scene.startLevel(10)
    window.PK_APP = { app, scene };
  }

  boot().catch(e => { console.error(e); showError(e.message); });
})(globalThis.PK = globalThis.PK || {});
