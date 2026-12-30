/*
 * Sahne tuvali (canvas): ekran boyutu ve piksel yoğunluğu (Retina / telefon) yönetimi.
 * Oyun kodu her zaman "CSS pikseli" ile çalışır; keskinlik burada otomatik ayarlanır.
 */
(function (PK) {
  'use strict';

  class Stage extends PK.EventBus {
    constructor(canvas) {
      super();
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.w = 0; this.h = 0; this.dpr = 1;
      this.resize = this.resize.bind(this);
      window.addEventListener('resize', this.resize);
      window.addEventListener('orientationchange', () => setTimeout(this.resize, 150));
      this.resize();
    }

    resize() {
      // Oyun alanının boyutu #wrap kutusundan okunur (tel sürümünde bilgisayarda telefon çerçevesi olur)
      const box = document.getElementById('wrap') || document.documentElement;
      const w = Math.max(320, Math.round(box.clientWidth || window.innerWidth));
      const h = Math.max(320, Math.round(box.clientHeight || window.innerHeight));
      const dpr = Math.min(PK.CONFIG.DPR_MAX, window.devicePixelRatio || 1);
      if (w === this.w && h === this.h && dpr === this.dpr) return;
      this.w = w; this.h = h; this.dpr = dpr;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
      this.emit('resize', { w, h, dpr });
    }

    get isLandscape() { return PK.CONFIG.PLATFORM !== 'tel' && this.w > this.h * 1.05; }

    begin() {
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.ctx.clearRect(0, 0, this.w, this.h);
    }
  }

  PK.Stage = Stage;
})(globalThis.PK = globalThis.PK || {});
