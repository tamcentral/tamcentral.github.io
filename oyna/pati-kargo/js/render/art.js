/*
 * ÇİZİMLER (Art)
 * ---------------------------------------------------------------
 * Tüm görseller kodla (vektör) çiziliyor: resim dosyası yok, her ekranda keskin.
 * Pahalı çizimler (koli, kamyon, arka plan) bir kez çizilip önbelleğe alınır,
 * sonra her karede sadece kopyalanır. Bu, zayıf bilgisayarda bile akıcı olmasını sağlar.
 *
 * İleride çizer/tasarımcıyla çalışırsan: buradaki fonksiyonları PNG sprite çizen
 * fonksiyonlarla değiştirmen yeterli, oyunun geri kalanı değişmez.
 */
(function (PK) {
  'use strict';

  const U = PK.Utils;
  const { roundRectPath, shade, rgba } = U;

  const GRAY = { name: 'Gizli', base: '#9AA3B5', light: '#CDD3DE', dark: '#5E677A' };

  const Art = {
    dpr: 1,
    cache: new Map(),
    clearCache() { this.cache.clear(); },

    sprite(key, w, h, draw) {
      const k = key + '|' + w + 'x' + h + '@' + this.dpr;
      let c = this.cache.get(k);
      if (c) return c;
      c = document.createElement('canvas');
      c.width = Math.max(1, Math.ceil(w * this.dpr));
      c.height = Math.max(1, Math.ceil(h * this.dpr));
      const g = c.getContext('2d');
      g.scale(this.dpr, this.dpr);
      draw(g, w, h);
      if (this.cache.size > 600) this.cache.delete(this.cache.keys().next().value);
      this.cache.set(k, c);
      return c;
    },

    blit(ctx, spr, cx, cy, w, h) { ctx.drawImage(spr, cx - w / 2, cy - h / 2, w, h); }
  };

  // ============================================================
  //  İKONLAR
  // ============================================================
  function paw(g, cx, cy, s, color) {
    g.fillStyle = color;
    g.beginPath(); g.ellipse(cx, cy + s * 0.18, s * 0.3, s * 0.24, 0, 0, Math.PI * 2); g.fill();
    const toes = [[-0.32, -0.12, 0.12], [-0.12, -0.32, 0.13], [0.12, -0.32, 0.13], [0.32, -0.12, 0.12]];
    for (const [dx, dy, r] of toes) { g.beginPath(); g.ellipse(cx + dx * s, cy + dy * s, r * s, r * s * 1.15, 0, 0, Math.PI * 2); g.fill(); }
  }

  function star(g, cx, cy, r, fill, stroke) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const rr = i % 2 ? r * 0.48 : r;
      g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    g.closePath();
    g.lineJoin = 'round';
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = r * 0.22; g.stroke(); }
    g.fillStyle = fill; g.fill();
  }

  function coinIcon(g, cx, cy, r) {
    const gr = g.createLinearGradient(cx, cy - r, cx, cy + r);
    gr.addColorStop(0, '#FFE58A'); gr.addColorStop(0.5, '#F7C531'); gr.addColorStop(1, '#C98A12');
    g.fillStyle = '#9A6408'; g.beginPath(); g.arc(cx, cy + r * 0.12, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = r * 0.12;
    g.beginPath(); g.arc(cx, cy, r * 0.72, 0, Math.PI * 2); g.stroke();
    paw(g, cx, cy + r * 0.04, r * 0.82, '#C98A12');
  }

  function starIcon(g, cx, cy, r) {
    star(g, cx, cy + r * 0.1, r, '#C98A12');
    const gr = g.createLinearGradient(cx, cy - r, cx, cy + r);
    gr.addColorStop(0, '#FFF09A'); gr.addColorStop(1, '#F5B820');
    star(g, cx, cy, r, gr);
    g.fillStyle = 'rgba(255,255,255,0.6)';
    g.beginPath(); g.ellipse(cx - r * 0.2, cy - r * 0.25, r * 0.18, r * 0.1, -0.6, 0, Math.PI * 2); g.fill();
  }

  // Basit çizgi ikonlar (butonlar için)
  function lineIcon(g, name, cx, cy, s, color) {
    g.save();
    g.strokeStyle = color; g.fillStyle = color;
    g.lineWidth = Math.max(2, s * 0.13); g.lineCap = 'round'; g.lineJoin = 'round';
    const r = s * 0.36;
    g.beginPath();
    switch (name) {
      case 'undo':
        g.arc(cx + s * 0.04, cy + s * 0.06, r, Math.PI * 1.05, Math.PI * 0.35, false); g.stroke();
        g.beginPath(); g.moveTo(cx - r - s * 0.16, cy - s * 0.02); g.lineTo(cx - r + s * 0.02, cy + s * 0.14); g.lineTo(cx - r + s * 0.14, cy - s * 0.1); g.stroke();
        break;
      case 'shuffle':
        g.moveTo(cx - r, cy - r * 0.6); g.bezierCurveTo(cx, cy - r * 0.6, cx, cy + r * 0.6, cx + r, cy + r * 0.6);
        g.moveTo(cx - r, cy + r * 0.6); g.bezierCurveTo(cx, cy + r * 0.6, cx, cy - r * 0.6, cx + r, cy - r * 0.6); g.stroke();
        g.beginPath(); g.moveTo(cx + r * 0.65, cy - r * 0.95); g.lineTo(cx + r, cy - r * 0.6); g.lineTo(cx + r * 0.65, cy - r * 0.25);
        g.moveTo(cx + r * 0.65, cy + r * 0.25); g.lineTo(cx + r, cy + r * 0.6); g.lineTo(cx + r * 0.65, cy + r * 0.95); g.stroke();
        break;
      case 'slot':
        roundRectPath(g, cx - r, cy - r, r * 2, r * 2, r * 0.35); g.stroke();
        g.beginPath(); g.moveTo(cx, cy - r * 0.5); g.lineTo(cx, cy + r * 0.5); g.moveTo(cx - r * 0.5, cy); g.lineTo(cx + r * 0.5, cy); g.stroke();
        break;
      case 'restart':
        g.arc(cx, cy, r, -Math.PI * 0.3, Math.PI * 1.45); g.stroke();
        g.beginPath(); g.moveTo(cx + r * 0.25, cy - r * 1.2); g.lineTo(cx + r * 0.65, cy - r * 0.75); g.lineTo(cx + r * 0.1, cy - r * 0.5); g.stroke();
        break;
      case 'sound':
      case 'mute':
        g.moveTo(cx - r, cy - r * 0.35); g.lineTo(cx - r * 0.45, cy - r * 0.35); g.lineTo(cx + r * 0.05, cy - r * 0.85);
        g.lineTo(cx + r * 0.05, cy + r * 0.85); g.lineTo(cx - r * 0.45, cy + r * 0.35); g.lineTo(cx - r, cy + r * 0.35); g.closePath(); g.fill();
        g.beginPath();
        if (name === 'sound') { g.arc(cx + r * 0.2, cy, r * 0.5, -0.8, 0.8); g.moveTo(cx + r * 0.55, cy - r * 0.75); g.arc(cx + r * 0.2, cy, r * 0.9, -0.8, 0.8); }
        else { g.moveTo(cx + r * 0.4, cy - r * 0.4); g.lineTo(cx + r * 1.05, cy + r * 0.4); g.moveTo(cx + r * 1.05, cy - r * 0.4); g.lineTo(cx + r * 0.4, cy + r * 0.4); }
        g.stroke();
        break;
      case 'shop':
        g.moveTo(cx - r, cy - r * 0.1); g.lineTo(cx, cy - r * 0.95); g.lineTo(cx + r, cy - r * 0.1); g.stroke();
        g.beginPath(); roundRectPath(g, cx - r * 0.75, cy - r * 0.2, r * 1.5, r * 1.15, r * 0.15); g.stroke();
        g.beginPath(); g.moveTo(cx, cy + r * 0.95); g.lineTo(cx, cy + r * 0.35); g.stroke();
        break;
      case 'video':
        roundRectPath(g, cx - r, cy - r * 0.65, r * 2, r * 1.3, r * 0.3); g.fill();
        g.fillStyle = color === '#FFFFFF' ? '#F07C1C' : '#FFFFFF'; g.beginPath(); g.moveTo(cx - r * 0.25, cy - r * 0.38); g.lineTo(cx + r * 0.42, cy); g.lineTo(cx - r * 0.25, cy + r * 0.38); g.closePath(); g.fill();
        break;
      case 'close':
        g.moveTo(cx - r * 0.7, cy - r * 0.7); g.lineTo(cx + r * 0.7, cy + r * 0.7); g.moveTo(cx + r * 0.7, cy - r * 0.7); g.lineTo(cx - r * 0.7, cy + r * 0.7); g.stroke();
        break;
      case 'play':
        g.moveTo(cx - r * 0.5, cy - r * 0.8); g.lineTo(cx + r * 0.75, cy); g.lineTo(cx - r * 0.5, cy + r * 0.8); g.closePath(); g.fill();
        break;
    }
    g.restore();
  }

  // ============================================================
  //  KOLİ
  // ============================================================
  function drawBoxShape(g, w, h, col, opts = {}) {
    const d = h * 0.22;            // üst yüz derinliği
    const fh = h - d;              // ön yüz yüksekliği
    const r = w * 0.12;
    const lw = Math.max(1, w * 0.022);

    // Ön yüz
    const gr = g.createLinearGradient(0, d, 0, h);
    gr.addColorStop(0, col.light); gr.addColorStop(0.28, col.base); gr.addColorStop(1, col.dark);
    roundRectPath(g, 0, d, w, fh, r); g.fillStyle = gr; g.fill();

    // Sağ kenar gölgesi (hacim hissi)
    const sg = g.createLinearGradient(w * 0.7, 0, w, 0);
    sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,0.16)');
    roundRectPath(g, 0, d, w, fh, r); g.fillStyle = sg; g.fill();

    // Üst yüz (kapak)
    const tg = g.createLinearGradient(0, 0, 0, d + 2);
    tg.addColorStop(0, shade(col.light, 0.35)); tg.addColorStop(1, col.light);
    g.beginPath();
    g.moveTo(w * 0.05, d + r * 0.4); g.lineTo(w * 0.95, d + r * 0.4);
    g.lineTo(w * 0.86, r * 0.15); g.quadraticCurveTo(w * 0.85, 0, w * 0.8, 0);
    g.lineTo(w * 0.2, 0); g.quadraticCurveTo(w * 0.15, 0, w * 0.14, r * 0.15);
    g.closePath(); g.fillStyle = tg; g.fill();
    g.strokeStyle = rgba(col.dark, 0.3); g.lineWidth = lw * 0.8; g.stroke();

    // Bant
    const tw = w * 0.22;
    g.fillStyle = 'rgba(255,248,230,0.55)';
    g.beginPath(); g.moveTo(w / 2 - tw * 0.42, 0); g.lineTo(w / 2 + tw * 0.42, 0); g.lineTo(w / 2 + tw / 2, d + r * 0.4); g.lineTo(w / 2 - tw / 2, d + r * 0.4); g.closePath(); g.fill();
    g.fillRect(w / 2 - tw / 2, d + r * 0.4 - 0.5, tw, fh * 0.3);
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = lw * 0.7;
    g.beginPath(); g.moveTo(w / 2 - tw / 2, d + r * 0.4); g.lineTo(w / 2 - tw / 2, d + fh * 0.3 + r * 0.4); g.stroke();

    // Etiket
    const lx = w * 0.22, ly = d + fh * 0.44, lwid = w * 0.56, lh = fh * 0.42;
    g.fillStyle = 'rgba(0,0,0,0.12)'; roundRectPath(g, lx, ly + lw, lwid, lh, r * 0.6); g.fill();
    g.fillStyle = '#FFF8EC'; roundRectPath(g, lx, ly, lwid, lh, r * 0.6); g.fill();
    if (opts.question) {
      g.fillStyle = col.dark;
      g.font = `700 ${Math.round(lh * 0.9)}px ${PK.CONFIG.FONT}`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('?', w / 2, ly + lh * 0.54);
    } else {
      paw(g, w / 2, ly + lh * 0.52, lh * 0.72, col.base);
    }

    // Parlak üst kenar ve dış çizgi
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = lw;
    g.beginPath(); g.moveTo(r, d + r * 0.45 + lw); g.lineTo(w - r, d + r * 0.45 + lw); g.stroke();
    g.strokeStyle = rgba(col.dark, 0.55); g.lineWidth = lw;
    roundRectPath(g, lw / 2, d + lw / 2, w - lw, fh - lw, r); g.stroke();
  }

  function drawIce(g, w, h) {
    const r = w * 0.14;
    const ig = g.createLinearGradient(0, 0, w, h);
    ig.addColorStop(0, 'rgba(235,250,255,0.62)'); ig.addColorStop(0.5, 'rgba(180,225,250,0.28)'); ig.addColorStop(1, 'rgba(130,195,240,0.45)');
    roundRectPath(g, -w * 0.03, -h * 0.02, w * 1.06, h * 1.04, r); g.fillStyle = ig; g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = Math.max(1.5, w * 0.03); g.stroke();
    // Parlamalar
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = Math.max(1.5, w * 0.04); g.lineCap = 'round';
    g.beginPath(); g.moveTo(w * 0.15, h * 0.35); g.lineTo(w * 0.32, h * 0.18); g.moveTo(w * 0.15, h * 0.52); g.lineTo(w * 0.24, h * 0.43); g.stroke();
    // Çatlaklar
    g.strokeStyle = 'rgba(80,150,210,0.7)'; g.lineWidth = Math.max(1, w * 0.018);
    g.beginPath(); g.moveTo(w * 0.62, h * 0.1); g.lineTo(w * 0.55, h * 0.4); g.lineTo(w * 0.72, h * 0.55); g.lineTo(w * 0.66, h * 0.86);
    g.moveTo(w * 0.55, h * 0.4); g.lineTo(w * 0.38, h * 0.58); g.stroke();
  }

  // Kilit/anahtar grup renkleri: aynı renkteki anahtar aynı renkteki kilidi açar
  const LOCK_COLORS = ['#F6C33B', '#2DC3B3', '#EE6AA7'];

  function drawChainBand(g, x0, y0, x1, y1, s) {
    const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(3, Math.floor(len / (s * 1.1)));
    const ang = Math.atan2(y1 - y0, x1 - x0);
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      g.save(); g.translate(x, y); g.rotate(ang + (i % 2 ? Math.PI / 2 : 0));
      g.lineWidth = s * 0.32; g.strokeStyle = '#6E7385';
      g.beginPath(); g.ellipse(0, 0, s * 0.62, s * 0.36, 0, 0, Math.PI * 2); g.stroke();
      g.lineWidth = s * 0.14; g.strokeStyle = '#DDE1EA';
      g.beginPath(); g.ellipse(0, -s * 0.04, s * 0.58, s * 0.3, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      g.restore();
    }
  }

  function drawLock(g, w, h, color) {
    const d = h * 0.22;
    // Kolinin üstüne hafif gölge (kilitli olduğu belli olsun)
    g.fillStyle = 'rgba(40,25,60,0.22)';
    roundRectPath(g, 0, d, w, h - d, w * 0.12); g.fill();
    const s = w * 0.11;
    drawChainBand(g, w * 0.02, d + (h - d) * 0.08, w * 0.98, h * 0.96, s);
    drawChainBand(g, w * 0.98, d + (h - d) * 0.08, w * 0.02, h * 0.96, s);
    // Asma kilit
    const cx = w / 2, cy = d + (h - d) * 0.6, bw = w * 0.42, bh = w * 0.34;
    g.lineWidth = w * 0.06; g.strokeStyle = '#7C8194';
    g.beginPath(); g.arc(cx, cy - bh * 0.35, bw * 0.3, Math.PI, 0); g.stroke();
    g.strokeStyle = '#E4E7EF'; g.lineWidth = w * 0.02;
    g.beginPath(); g.arc(cx, cy - bh * 0.35, bw * 0.3, Math.PI * 1.1, Math.PI * 1.5); g.stroke();
    const lg = g.createLinearGradient(0, cy - bh * 0.4, 0, cy + bh * 0.6);
    lg.addColorStop(0, shade(color, 0.35)); lg.addColorStop(1, shade(color, -0.25));
    roundRectPath(g, cx - bw / 2, cy - bh * 0.4, bw, bh, bw * 0.18); g.fillStyle = lg; g.fill();
    g.strokeStyle = shade(color, -0.45); g.lineWidth = Math.max(1, w * 0.02); g.stroke();
    g.fillStyle = shade(color, -0.6);
    g.beginPath(); g.arc(cx, cy + bh * 0.02, bw * 0.1, 0, Math.PI * 2); g.fill();
    g.fillRect(cx - bw * 0.04, cy + bh * 0.02, bw * 0.08, bh * 0.28);
  }

  function keyIcon(g, cx, cy, s, color) {
    g.save(); g.translate(cx, cy); g.rotate(-0.6);
    g.fillStyle = color; g.strokeStyle = shade(color, -0.45); g.lineWidth = Math.max(1, s * 0.08);
    g.beginPath(); g.arc(-s * 0.32, 0, s * 0.28, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(-s * 0.32, 0, s * 0.1, 0, Math.PI * 2); g.fill();
    g.fillStyle = color;
    g.fillRect(-s * 0.06, -s * 0.08, s * 0.62, s * 0.16); g.strokeRect(-s * 0.06, -s * 0.08, s * 0.62, s * 0.16);
    g.fillRect(s * 0.3, s * 0.06, s * 0.1, s * 0.18); g.fillRect(s * 0.46, s * 0.06, s * 0.1, s * 0.24);
    g.restore();
  }

  function drawKeyBadge(g, w, h, color) {
    const r = w * 0.2, cx = w - r * 0.5, cy = h * 0.66;   // görünen ön yüzde dursun (üstteki koli örtmesin)
    g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.arc(cx, cy + r * 0.12, r, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = color; g.lineWidth = Math.max(1.5, r * 0.22); g.stroke();
    keyIcon(g, cx + r * 0.05, cy, r * 1.25, color);
  }

  // Koli sprite'ı: kutunun etrafında gölge için boşluk bırakılır
  // flags: '' | 'L1' (kilit grubu 1) | 'K2' (anahtar grubu 2) ...
  Art.boxSprite = function (colorIndex, type, w, h, flags = '') {
    const col = type === 'hidden' ? GRAY : PK.CONFIG.COLORS[colorIndex];
    const pad = Math.ceil(w * 0.18);
    const spr = this.sprite(`box:${colorIndex}:${type}:${flags}`, w + pad * 2, h + pad * 2, g => {
      g.translate(pad, pad);
      // Zemin gölgesi
      g.fillStyle = 'rgba(60,30,60,0.22)';
      g.beginPath(); g.ellipse(w / 2, h + pad * 0.1, w * 0.52, pad * 0.45, 0, 0, Math.PI * 2); g.fill();
      drawBoxShape(g, w, h, col, { question: type === 'hidden' });
      if (type === 'ice') drawIce(g, w, h);
      const m = /([LK])(\d)/.exec(flags);
      if (m) {
        const lc = LOCK_COLORS[(Number(m[2]) - 1) % LOCK_COLORS.length];
        if (m[1] === 'L') drawLock(g, w, h, lc); else drawKeyBadge(g, w, h, lc);
      }
    });
    return { spr, pad };
  };

  // PERFORMANS: sprite her zaman TEMEL boyutta (baseW/baseH) çizilir ve önbellekte tutulur;
  // uçarken küçülme/büyüme sadece drawImage ölçeğiyle yapılır (her karede yeni çizim yok).
  Art.drawBox = function (ctx, colorIndex, type, cx, cy, w, h, opts = {}) {
    const bw = Math.round(opts.baseW || w), bh = Math.round(opts.baseH || h);
    const { spr, pad } = this.boxSprite(colorIndex, type, bw, bh, opts.flags || '');
    const sx = (opts.sx || 1) * (w / bw), sy = (opts.sy || 1) * (h / bh);
    const tw = (bw + pad * 2) * sx, th = (bh + pad * 2) * sy;
    if (opts.rot || opts.alpha !== undefined) {
      ctx.save();
      ctx.translate(cx, cy);
      if (opts.rot) ctx.rotate(opts.rot);
      if (opts.alpha !== undefined) ctx.globalAlpha *= opts.alpha;
      ctx.drawImage(spr, -tw / 2, -th / 2, tw, th);
      ctx.restore();
    } else {
      ctx.drawImage(spr, cx - tw / 2, cy - th / 2, tw, th);
    }
  };

  Art.LOCK_COLORS = LOCK_COLORS;
  Art.keyIcon = keyIcon;

  // ============================================================
  //  KAMYON (sola bakar)
  // ============================================================
  function drawTruckBody(g, W, H, col) {
    // Gölge
    g.fillStyle = 'rgba(40,20,50,0.28)';
    g.beginPath(); g.ellipse(W * 0.5, H * 0.95, W * 0.48, H * 0.07, 0, 0, Math.PI * 2); g.fill();

    // Şasi
    g.fillStyle = '#3B3550';
    roundRectPath(g, W * 0.04, H * 0.66, W * 0.94, H * 0.12, H * 0.05); g.fill();

    // Kasa arka duvarı
    const bg = g.createLinearGradient(0, H * 0.28, 0, H * 0.68);
    bg.addColorStop(0, shade(col.base, -0.18)); bg.addColorStop(1, shade(col.dark, -0.3));
    roundRectPath(g, W * 0.33, H * 0.27, W * 0.65, H * 0.42, H * 0.06); g.fillStyle = bg; g.fill();
    g.fillStyle = 'rgba(0,0,0,0.18)';
    roundRectPath(g, W * 0.355, H * 0.31, W * 0.6, H * 0.34, H * 0.04); g.fill();
    // Arka duvar çıtaları
    g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = Math.max(1, H * 0.015);
    for (let i = 1; i < 3; i++) { const yy = H * (0.31 + i * 0.11); g.beginPath(); g.moveTo(W * 0.36, yy); g.lineTo(W * 0.95, yy); g.stroke(); }
    if (col === GRAY) {
      g.fillStyle = '#FFFFFF';
      g.font = `700 ${Math.round(H * 0.3)}px ${PK.CONFIG.FONT}`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('?', W * 0.655, H * 0.4);
    }

    // Kabin
    const cg = g.createLinearGradient(0, H * 0.16, 0, H * 0.74);
    cg.addColorStop(0, col.light); cg.addColorStop(0.3, col.base); cg.addColorStop(1, col.dark);
    g.beginPath();
    g.moveTo(W * 0.02, H * 0.74);
    g.lineTo(W * 0.02, H * 0.42);
    g.quadraticCurveTo(W * 0.03, H * 0.17, W * 0.15, H * 0.16);
    g.lineTo(W * 0.27, H * 0.16);
    g.quadraticCurveTo(W * 0.32, H * 0.16, W * 0.32, H * 0.22);
    g.lineTo(W * 0.32, H * 0.74);
    g.closePath(); g.fillStyle = cg; g.fill();
    g.strokeStyle = rgba(col.dark, 0.7); g.lineWidth = Math.max(1, H * 0.02); g.stroke();

    // Cam
    const wg = g.createLinearGradient(0, H * 0.22, 0, H * 0.45);
    wg.addColorStop(0, '#E2F5FF'); wg.addColorStop(1, '#78B9E6');
    g.beginPath();
    g.moveTo(W * 0.055, H * 0.45); g.lineTo(W * 0.06, H * 0.32);
    g.quadraticCurveTo(W * 0.075, H * 0.23, W * 0.15, H * 0.225);
    g.lineTo(W * 0.27, H * 0.225); g.lineTo(W * 0.27, H * 0.45); g.closePath();
    g.fillStyle = wg; g.fill();
    g.strokeStyle = rgba(col.dark, 0.6); g.lineWidth = Math.max(1, H * 0.018); g.stroke();
    g.save(); g.clip();
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.beginPath(); g.moveTo(W * 0.12, H * 0.2); g.lineTo(W * 0.17, H * 0.2); g.lineTo(W * 0.09, H * 0.5); g.lineTo(W * 0.04, H * 0.5); g.closePath(); g.fill();
    g.restore();

    // Kapı çizgisi, kulp ve kapıdaki pati logosu
    g.strokeStyle = rgba(col.dark, 0.55); g.lineWidth = Math.max(1, H * 0.015);
    g.beginPath(); g.moveTo(W * 0.27, H * 0.47); g.lineTo(W * 0.27, H * 0.7); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath(); g.arc(W * 0.17, H * 0.58, H * 0.075, 0, Math.PI * 2); g.fill();
    paw(g, W * 0.17, H * 0.585, H * 0.1, col.dark);

    // Far ve tampon
    const fg = g.createRadialGradient(W * 0.03, H * 0.6, 0, W * 0.03, H * 0.6, H * 0.08);
    fg.addColorStop(0, '#FFFBD0'); fg.addColorStop(1, '#F7C531');
    g.fillStyle = fg; roundRectPath(g, W * 0.012, H * 0.54, W * 0.03, H * 0.1, H * 0.03); g.fill();
    g.fillStyle = '#D9D4E3'; roundRectPath(g, W * 0.0, H * 0.7, W * 0.1, H * 0.07, H * 0.03); g.fill();

    // Tekerlekler
    for (const wx of [0.17, 0.62, 0.84]) {
      const cx = W * wx, cy = H * 0.8, wr = H * 0.13;
      g.fillStyle = '#2A2537'; g.beginPath(); g.arc(cx, cy, wr, 0, Math.PI * 2); g.fill();
      const hg = g.createRadialGradient(cx - wr * 0.2, cy - wr * 0.2, 0, cx, cy, wr * 0.55);
      hg.addColorStop(0, '#FFFFFF'); hg.addColorStop(1, '#AFA8C2');
      g.fillStyle = hg; g.beginPath(); g.arc(cx, cy, wr * 0.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#6E6784'; g.beginPath(); g.arc(cx, cy, wr * 0.14, 0, Math.PI * 2); g.fill();
    }
  }

  // Kasanın ön kenarı: kolilerin ÜSTÜNE çizilir, böylece koliler kasanın içinde görünür
  function drawTruckLip(g, W, H, col) {
    const lg = g.createLinearGradient(0, H * 0.53, 0, H * 0.7);
    lg.addColorStop(0, col.light); lg.addColorStop(0.35, col.base); lg.addColorStop(1, col.dark);
    roundRectPath(g, W * 0.33, H * 0.53, W * 0.65, H * 0.16, H * 0.04); g.fillStyle = lg; g.fill();
    g.strokeStyle = rgba(col.dark, 0.7); g.lineWidth = Math.max(1, H * 0.018); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = Math.max(1, H * 0.014);
    g.beginPath(); g.moveTo(W * 0.35, H * 0.545); g.lineTo(W * 0.96, H * 0.545); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.7)';
    for (const bx of [0.36, 0.95]) { g.beginPath(); g.arc(W * bx, H * 0.615, H * 0.018, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.font = `700 ${Math.round(H * 0.095)}px ${PK.CONFIG.FONT}`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('PATİ KARGO', W * 0.655, H * 0.618);
  }

  Art.drawTruck = function (ctx, colorIndex, cx, cy, W, H, cargo, opts = {}) {
    // colorIndex = -1: gizli kamyon (gri, üstünde soru işareti)
    const col = colorIndex < 0 ? GRAY : PK.CONFIG.COLORS[colorIndex];
    // Sprite temel boyutta (sıradaki küçük kamyonlar da aynı sprite'ı ölçekleyerek kullanır)
    const w = Math.round(opts.baseW || W), h = Math.round(opts.baseH || H);
    const body = this.sprite(`truck:${colorIndex}`, w, h, (g) => drawTruckBody(g, w, h, col));
    const lip = this.sprite(`truckLip:${colorIndex}`, w, h, (g) => drawTruckLip(g, w, h, col));
    const s = W / w;
    ctx.save();
    if (opts.alpha !== undefined) ctx.globalAlpha *= opts.alpha;
    const bounce = (opts.bounce || 0) / s;
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.drawImage(body, -w / 2, -h / 2 - bounce, w, h);
    // Kasadaki koliler
    if (cargo && cargo.length) {
      const bedX0 = -w / 2 + w * 0.35, bedW = w * 0.62;
      const bw = Math.round((bedW / 3) * 0.86), bh = Math.round(bw * 0.86);
      cargo.forEach((c, k) => {
        const bx = bedX0 + bedW * (k + 0.5) / 3;
        const by = -h / 2 + h * 0.5 - bounce - (c.drop || 0);
        Art.drawBox(ctx, c.color, 'normal', bx, by, bw, bh);
      });
    }
    ctx.drawImage(lip, -w / 2, -h / 2 - bounce, w, h);
    ctx.restore();
  };

  // ============================================================
  //  YUVA
  // ============================================================
  Art.slotSprite = function (s, locked) {
    return this.sprite(`slot:${locked ? 1 : 0}`, s, s, (g) => {
      const r = s * 0.2;
      roundRectPath(g, 1, 1, s - 2, s - 2, r);
      g.fillStyle = locked ? 'rgba(90,70,110,0.12)' : 'rgba(80,45,100,0.18)'; g.fill();
      const ig = g.createLinearGradient(0, 0, 0, s);
      ig.addColorStop(0, 'rgba(50,20,70,0.28)'); ig.addColorStop(0.4, 'rgba(50,20,70,0)');
      g.fillStyle = ig; g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(r, s - 1.5); g.lineTo(s - r, s - 1.5); g.stroke();
      g.setLineDash([s * 0.08, s * 0.06]);
      g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1.5;
      roundRectPath(g, s * 0.12, s * 0.12, s * 0.76, s * 0.76, r * 0.6); g.stroke();
    });
  };

  // ============================================================
  //  ARKA PLAN (oyun alanı dekorlarıyla birlikte, ekran boyutu değişince yeniden çizilir)
  // ============================================================
  // Arka planı doğrudan verilen tuvale çizer (statik katman bunu ekran boyutu/tema değişince bir kez çağırır)
  Art.paintBackground = function (g, L, theme) {
    const T = theme || PK.CONFIG.THEMES[0];
    const w = L.w, h = L.h;
    {
      const bg = g.createLinearGradient(0, 0, w * 0.3, h);
      bg.addColorStop(0, T.bg[0]); bg.addColorStop(0.45, T.bg[1]); bg.addColorStop(1, T.bg[2]);
      g.fillStyle = bg; g.fillRect(0, 0, w, h);

      // Yumuşak ışık lekeleri
      const rng = U.createRng(1234);
      const dark = T.ambient === 'firefly';
      for (let i = 0; i < 14; i++) {
        const x = rng.next() * w, y = rng.next() * h, r = (0.08 + rng.next() * 0.2) * Math.max(w, h);
        const rg = g.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, dark ? `rgba(255,200,140,${0.05 + rng.next() * 0.08})` : `rgba(255,255,255,${0.12 + rng.next() * 0.18})`);
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // Gece temasında ip üzerinde fener ışıkları
      if (dark) {
        g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 1.5;
        for (let row = 0; row < 2; row++) {
          const y0 = h * (0.06 + row * 0.5);
          g.beginPath(); g.moveTo(0, y0);
          for (let x = 0; x <= w; x += w / 6) g.quadraticCurveTo(x + w / 12, y0 + 34, x + w / 6, y0);
          g.stroke();
          for (let x = w / 24; x < w; x += w / 12) {
            const yy = y0 + 16 * Math.sin(((x % (w / 6)) / (w / 6)) * Math.PI) + 6;
            const lg = g.createRadialGradient(x, yy, 0, x, yy, 16);
            lg.addColorStop(0, 'rgba(255,220,140,0.95)'); lg.addColorStop(0.3, 'rgba(255,190,90,0.5)'); lg.addColorStop(1, 'rgba(255,190,90,0)');
            g.fillStyle = lg; g.fillRect(x - 16, yy - 16, 32, 32);
          }
        }
      }
      // Pati deseni
      const step = Math.max(70, Math.min(w, h) * 0.14);
      for (let y = step * 0.4, row = 0; y < h + step; y += step * 0.8, row++) {
        for (let x = (row % 2) * step * 0.5; x < w + step; x += step) {
          g.save(); g.translate(x, y); g.rotate(((row * 7 + x) % 5 - 2) * 0.15);
          paw(g, 0, 0, step * 0.22, T.pattern);
          g.restore();
        }
      }

      const R = L.region;
      // Yol (kamyonların durduğu yer)
      const roadTop = L.roadY - L.truckH * 0.42, roadH = L.truckH * 0.52;
      g.save();
      g.shadowColor = 'rgba(40,20,50,0.25)'; g.shadowBlur = 14; g.shadowOffsetY = 4;
      const rg = g.createLinearGradient(0, roadTop, 0, roadTop + roadH);
      rg.addColorStop(0, T.road[0]); rg.addColorStop(1, T.road[1]);
      roundRectPath(g, R.x, roadTop, R.w, roadH, roadH * 0.3); g.fillStyle = rg; g.fill();
      g.restore();
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = Math.max(2, roadH * 0.05);
      g.setLineDash([roadH * 0.35, roadH * 0.3]);
      g.beginPath(); g.moveTo(R.x + 10, roadTop + roadH * 0.5); g.lineTo(R.x + R.w - 10, roadTop + roadH * 0.5); g.stroke();
      g.setLineDash([]);
      g.fillStyle = 'rgba(255,255,255,0.75)';
      roundRectPath(g, R.x, roadTop - roadH * 0.08, R.w, roadH * 0.1, roadH * 0.05); g.fill();
      // Yükleme rampası (aktif kamyonun altında)
      g.fillStyle = 'rgba(255,214,90,0.9)';
      const lx = L.truckActive.x - L.truckW * 0.15, ly = roadTop + roadH * 0.82;
      for (let i = 0; i < 6; i++) { g.save(); g.translate(lx + i * L.truckW * 0.09, ly); g.transform(1, 0, -0.6, 1, 0, 0); g.fillRect(0, 0, L.truckW * 0.045, roadH * 0.12); g.restore(); }

      // Yuva tepsisi
      const sr = L.slotRow;
      g.save();
      g.shadowColor = 'rgba(60,30,70,0.18)'; g.shadowBlur = 10; g.shadowOffsetY = 3;
      roundRectPath(g, sr.x + sr.w * 0.03, sr.y, sr.w * 0.94, sr.h, sr.h * 0.3);
      g.fillStyle = dark ? 'rgba(255,240,250,0.3)' : 'rgba(255,248,252,0.55)'; g.fill();
      g.restore();
      g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 1.5;
      roundRectPath(g, sr.x + sr.w * 0.03, sr.y, sr.w * 0.94, sr.h, sr.h * 0.3); g.stroke();

      // Koli masası (temaya göre malzeme)
      const t = L.table, M = T.table, rad = Math.min(28, t.h * 0.08);
      g.save();
      g.shadowColor = 'rgba(50,25,40,0.3)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
      const tg = g.createLinearGradient(0, t.y, 0, t.y + t.h);
      tg.addColorStop(0, M.top); tg.addColorStop(1, M.bottom);
      roundRectPath(g, t.x, t.y, t.w, t.h, rad); g.fillStyle = tg; g.fill();
      g.restore();
      g.save();
      roundRectPath(g, t.x, t.y, t.w, t.h, rad); g.clip();
      drawTableTexture(g, t, M, L);
      g.restore();
      g.strokeStyle = M.edge; g.lineWidth = 3;
      roundRectPath(g, t.x + 1.5, t.y + 1.5, t.w - 3, t.h - 3, rad); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(t.x + 20, t.y + 5); g.lineTo(t.x + t.w - 20, t.y + 5); g.stroke();
    }
  };

  // Hafif parıltı sprite'ı (ateş böceği vb. için her karede gradyan oluşturmamak adına)
  Art.glow = function (r, color) {
    return this.sprite(`glow:${r}:${color}`, r * 2, r * 2, g => {
      const gr = g.createRadialGradient(r, r, 0, r, r, r);
      gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(255,220,90,0)');
      g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2);
    });
  };

  function drawTableTexture(g, t, M, L) {
    const r = U.createRng(99);
    g.strokeStyle = M.line; g.fillStyle = M.line; g.lineWidth = 2;
    switch (M.style) {
      case 'crate': {   // dikey kalın tahtalar ve çiviler
        const pw = Math.max(40, L.boxW * 1.2);
        for (let x = t.x + pw; x < t.x + t.w; x += pw) { g.lineWidth = 3; g.beginPath(); g.moveTo(x, t.y); g.lineTo(x, t.y + t.h); g.stroke(); }
        for (let x = t.x + pw / 2; x < t.x + t.w; x += pw) for (const yy of [t.y + 14, t.y + t.h - 14]) { g.beginPath(); g.arc(x - pw * 0.35, yy, 2.5, 0, Math.PI * 2); g.arc(x + pw * 0.35, yy, 2.5, 0, Math.PI * 2); g.fill(); }
        break;
      }
      case 'ice': {     // parlak çizikler ve kar taneleri
        g.strokeStyle = 'rgba(255,255,255,0.8)';
        for (let i = 0; i < 18; i++) { const x = t.x + r.next() * t.w, y = t.y + r.next() * t.h, l = 20 + r.next() * 50; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y - l * 0.4); g.stroke(); }
        g.fillStyle = M.line;
        for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(t.x + r.next() * t.w, t.y + r.next() * t.h, 1 + r.next() * 2.5, 0, Math.PI * 2); g.fill(); }
        break;
      }
      case 'grass': {   // çim tutamları ve minik çiçekler
        for (let i = 0; i < 110; i++) {
          const x = t.x + r.next() * t.w, y = t.y + r.next() * t.h, l = 6 + r.next() * 8;
          g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y - l); g.moveTo(x, y); g.lineTo(x + 3, y - l * 0.8); g.stroke();
        }
        const fl = ['#FFFFFF', '#FFD84D', '#FF9EC4'];
        for (let i = 0; i < 16; i++) {
          const x = t.x + r.next() * t.w, y = t.y + r.next() * t.h;
          g.fillStyle = fl[i % 3];
          for (let k = 0; k < 5; k++) { const a = k * Math.PI * 0.4; g.beginPath(); g.arc(x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2.4, 0, Math.PI * 2); g.fill(); }
          g.fillStyle = '#F6A623'; g.beginPath(); g.arc(x, y, 1.8, 0, Math.PI * 2); g.fill();
        }
        break;
      }
      case 'sand': {    // kum dalgaları
        g.lineWidth = 2;
        for (let y = t.y + 18; y < t.y + t.h; y += 22) {
          g.beginPath();
          for (let x = t.x; x <= t.x + t.w; x += 12) g.lineTo(x, y + Math.sin(x * 0.03 + y) * 4);
          g.stroke();
        }
        break;
      }
      default: {        // ahşap döşeme
        const plank = Math.max(26, L.boxH * 0.9);
        for (let y = t.y + plank; y < t.y + t.h; y += plank) { g.beginPath(); g.moveTo(t.x, y); g.lineTo(t.x + t.w, y); g.stroke(); }
        for (let y = t.y, i = 0; y < t.y + t.h; y += plank, i++) {
          const off = (i % 2) * t.w * 0.33;
          for (let x = t.x + off + t.w * 0.33; x < t.x + t.w; x += t.w * 0.66) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + plank); g.stroke(); }
        }
      }
    }
  }

  // ============================================================
  //  PAMUK (kedi)
  // ============================================================
  Art.drawCat = function (ctx, cx, cy, s, t, opts = {}) {
    const mood = opts.mood || 'idle';          // idle | happy | sad
    const fur = opts.fur || '#FFF7EE', furDark = opts.furDark || '#EBD9C8', inner = '#FFB3C1';
    const blink = (Math.sin(t * 0.0021) > 0.985) || opts.blink;
    const bob = Math.sin(t * 0.003) * s * 0.012 + (mood === 'happy' ? Math.abs(Math.sin(t * 0.012)) * -s * 0.04 : 0);
    ctx.save();
    ctx.translate(cx, cy + bob);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';

    // Gölge
    ctx.fillStyle = 'rgba(60,30,60,0.2)';
    ctx.beginPath(); ctx.ellipse(0, s * 0.47 - bob, s * 0.34, s * 0.05, 0, 0, Math.PI * 2); ctx.fill();

    // Kuyruk
    const sway = Math.sin(t * 0.004) * 0.35;
    ctx.strokeStyle = furDark; ctx.lineWidth = s * 0.1;
    ctx.beginPath(); ctx.moveTo(s * 0.18, s * 0.38);
    ctx.bezierCurveTo(s * 0.5, s * 0.42, s * (0.48 + sway * 0.2), s * 0.05, s * (0.34 + sway * 0.3), s * -0.06);
    ctx.stroke();
    ctx.strokeStyle = fur; ctx.lineWidth = s * 0.075; ctx.stroke();

    // Gövde
    const bg = ctx.createRadialGradient(-s * 0.08, s * 0.1, s * 0.05, 0, s * 0.22, s * 0.38);
    bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, furDark);
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.ellipse(0, s * 0.25, s * 0.27, s * 0.24, 0, 0, Math.PI * 2); ctx.fill();
    // Ön patiler
    ctx.fillStyle = fur;
    for (const px of [-0.11, 0.11]) { ctx.beginPath(); ctx.ellipse(px * s, s * 0.44, s * 0.08, s * 0.05, 0, 0, Math.PI * 2); ctx.fill(); }

    // Kulaklar
    for (const dir of [-1, 1]) {
      ctx.fillStyle = furDark;
      ctx.beginPath(); ctx.moveTo(dir * s * 0.28, -s * 0.12); ctx.lineTo(dir * s * 0.26, -s * 0.44); ctx.lineTo(dir * s * 0.06, -s * 0.26); ctx.closePath(); ctx.fill();
      ctx.fillStyle = inner;
      ctx.beginPath(); ctx.moveTo(dir * s * 0.24, -s * 0.17); ctx.lineTo(dir * s * 0.235, -s * 0.37); ctx.lineTo(dir * s * 0.11, -s * 0.25); ctx.closePath(); ctx.fill();
    }
    // Kafa
    const hg = ctx.createRadialGradient(-s * 0.08, -s * 0.16, s * 0.04, 0, -s * 0.08, s * 0.34);
    hg.addColorStop(0, '#FFFFFF'); hg.addColorStop(1, fur);
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.ellipse(0, -s * 0.08, s * 0.31, s * 0.25, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = furDark; ctx.lineWidth = s * 0.012; ctx.stroke();

    // Gözler
    const ey = -s * 0.1;
    for (const dir of [-1, 1]) {
      const ex = dir * s * 0.12;
      if (mood === 'happy') {
        ctx.strokeStyle = '#3A2E3F'; ctx.lineWidth = s * 0.03;
        ctx.beginPath(); ctx.arc(ex, ey + s * 0.02, s * 0.05, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      } else if (blink) {
        ctx.strokeStyle = '#3A2E3F'; ctx.lineWidth = s * 0.025;
        ctx.beginPath(); ctx.moveTo(ex - s * 0.045, ey); ctx.lineTo(ex + s * 0.045, ey); ctx.stroke();
      } else {
        ctx.fillStyle = '#3A2E3F';
        ctx.beginPath(); ctx.ellipse(ex, ey, s * 0.05, s * (mood === 'sad' ? 0.05 : 0.065), 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#7FD3C3';
        ctx.beginPath(); ctx.ellipse(ex, ey + s * 0.012, s * 0.032, s * 0.04, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1F1824';
        ctx.beginPath(); ctx.ellipse(ex, ey + s * 0.012, s * 0.016, s * 0.035, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex - s * 0.018, ey - s * 0.022, s * 0.016, 0, Math.PI * 2); ctx.fill();
      }
      if (mood === 'sad') {
        ctx.strokeStyle = '#3A2E3F'; ctx.lineWidth = s * 0.018;
        ctx.beginPath(); ctx.moveTo(ex - dir * s * 0.06, ey - s * 0.1); ctx.lineTo(ex + dir * s * 0.04, ey - s * 0.08); ctx.stroke();
      }
    }
    // Yanak allığı
    ctx.fillStyle = 'rgba(255,140,160,0.35)';
    for (const dir of [-1, 1]) { ctx.beginPath(); ctx.ellipse(dir * s * 0.2, -s * 0.01, s * 0.05, s * 0.03, 0, 0, Math.PI * 2); ctx.fill(); }
    // Burun ve ağız
    ctx.fillStyle = '#F28AA0';
    ctx.beginPath(); ctx.moveTo(-s * 0.025, -s * 0.03); ctx.lineTo(s * 0.025, -s * 0.03); ctx.lineTo(0, s * 0.0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3A2E3F'; ctx.lineWidth = s * 0.014;
    ctx.beginPath();
    if (mood === 'sad') { ctx.arc(0, s * 0.06, s * 0.035, Math.PI * 1.2, Math.PI * 1.8); }
    else { ctx.arc(-s * 0.025, s * 0.005, s * 0.025, 0.1, Math.PI - 0.3); ctx.moveTo(s * 0.05, s * 0.01); ctx.arc(s * 0.025, s * 0.005, s * 0.025, 0.3, Math.PI - 0.1); }
    ctx.stroke();
    // Bıyıklar
    ctx.strokeStyle = 'rgba(80,60,80,0.45)'; ctx.lineWidth = s * 0.008;
    for (const dir of [-1, 1]) for (const k of [-1, 0, 1]) {
      ctx.beginPath(); ctx.moveTo(dir * s * 0.1, s * 0.0 + k * s * 0.015); ctx.lineTo(dir * s * 0.3, -s * 0.01 + k * s * 0.04); ctx.stroke();
    }
    // Tasma ve çan
    ctx.fillStyle = '#E8574A';
    roundRectPath(ctx, -s * 0.17, s * 0.1, s * 0.34, s * 0.055, s * 0.025); ctx.fill();
    const bellG = ctx.createRadialGradient(-s * 0.01, s * 0.15, 0, 0, s * 0.16, s * 0.04);
    bellG.addColorStop(0, '#FFF2A8'); bellG.addColorStop(1, '#E2A91C');
    ctx.fillStyle = bellG; ctx.beginPath(); ctx.arc(0, s * 0.165, s * 0.035, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  Art.icons = { paw, star, coinIcon, starIcon, lineIcon };
  Art.GRAY = GRAY;
  PK.Art = Art;
})(globalThis.PK = globalThis.PK || {});
