/*
 * ARAYÜZ PARÇALARI: buton, panel, yazı, sayaç, ilerleme çubuğu.
 * Hepsi canvas'a çizilir (HTML yok), böylece web ve telefonda birebir aynı görünür.
 */
(function (PK) {
  'use strict';

  const { roundRectPath, shade, Ease } = PK.Utils;
  const FONT = () => PK.CONFIG.FONT;

  function text(ctx, str, x, y, o = {}) {
    const size = o.size || 18;
    ctx.save();
    ctx.font = `${o.weight || 600} ${Math.round(size)}px ${FONT()}`;
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = o.baseline || 'middle';
    if (o.maxWidth) {
      let s = size;
      while (s > 8 && ctx.measureText(str).width > o.maxWidth) { s -= 1; ctx.font = `${o.weight || 600} ${Math.round(s)}px ${FONT()}`; }
    }
    if (o.shadow) { ctx.fillStyle = o.shadow; ctx.fillText(str, x, y + size * 0.08); }
    if (o.stroke) {
      ctx.lineJoin = 'round'; ctx.strokeStyle = o.stroke; ctx.lineWidth = o.strokeWidth || size * 0.18;
      ctx.strokeText(str, x, y);
    }
    ctx.fillStyle = o.color || '#4A3552';
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  // PERFORMANS: bulanık gölge (shadowBlur) telefonda çok pahalı. Sadece bir kez çizilen
  // statik katmanda gerçek gölge (realShadow), her karede çizilenlerde ucuz kaydırılmış gölge kullanılır.
  function panel(ctx, r, o = {}) {
    const rad = o.radius || Math.min(24, r.h * 0.2);
    ctx.save();
    if (o.realShadow) {
      ctx.shadowColor = o.shadowColor || 'rgba(110,50,90,0.18)';
      ctx.shadowBlur = o.shadowBlur === undefined ? 16 : o.shadowBlur;
      ctx.shadowOffsetY = 5;
    } else if (o.shadowBlur !== 0) {
      roundRectPath(ctx, r.x, r.y + 4, r.w, r.h, rad);
      ctx.fillStyle = o.shadowColor || 'rgba(110,50,90,0.14)';
      ctx.fill();
    }
    roundRectPath(ctx, r.x, r.y, r.w, r.h, rad);
    ctx.fillStyle = o.fill || 'rgba(255,250,252,0.62)';
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = o.stroke || 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, r.x + 1, r.y + 1, r.w - 2, r.h - 2, rad);
    ctx.stroke();
  }

  // Altın / yıldız sayacı (hap şeklinde)
  function counter(ctx, kind, value, x, y, h) {
    const w = h * 2.9;
    panel(ctx, { x, y, w, h }, { radius: h / 2, fill: 'rgba(255,255,255,0.8)', shadowBlur: 8 });
    const ix = x + h * 0.52, iy = y + h / 2;
    if (kind === 'coin') PK.Art.icons.coinIcon(ctx, ix, iy, h * 0.4);
    else PK.Art.icons.starIcon(ctx, ix, iy, h * 0.42);
    text(ctx, String(value), x + w * 0.6, y + h * 0.53, { size: h * 0.5, color: '#4A3552', weight: 700, maxWidth: w * 0.55 });
    return { x, y, w, h };
  }

  function progressBar(ctx, x, y, w, h, p, color = '#5DBB46') {
    roundRectPath(ctx, x, y, w, h, h / 2); ctx.fillStyle = 'rgba(90,50,100,0.15)'; ctx.fill();
    if (p > 0) {
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, shade(color, 0.3)); g.addColorStop(1, color);
      roundRectPath(ctx, x, y, Math.max(h, w * Math.min(1, p)), h, h / 2); ctx.fillStyle = g; ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.5;
    roundRectPath(ctx, x, y, w, h, h / 2); ctx.stroke();
  }

  const STYLES = {
    primary:   { top: '#7CD35E', bottom: '#3E9A2B', edge: '#2D7420', text: '#FFFFFF', stroke: '#2D7420' },
    reward:    { top: '#FFB54D', bottom: '#F07C1C', edge: '#B4561A', text: '#FFFFFF', stroke: '#9C4612' },
    secondary: { top: '#FFFFFF', bottom: '#EDE3F2', edge: '#C9B6D6', text: '#5B3E6B', stroke: null },
    danger:    { top: '#FF8C7A', bottom: '#E5483A', edge: '#A9302A', text: '#FFFFFF', stroke: '#8C2520' },
    booster:   { top: '#FFFFFF', bottom: '#F1E7F6', edge: '#CDB8DA', text: '#6A4A7C', stroke: null },
    icon:      { top: '#FFFFFF', bottom: '#F1E7F6', edge: '#CDB8DA', text: '#6A4A7C', stroke: null }
  };

  class Button {
    constructor(o) {
      this.id = o.id;
      this.label = o.label || '';
      this.icon = o.icon || null;
      this.style = o.style || 'secondary';
      this.onClick = o.onClick || (() => {});
      this.badge = o.badge || null;       // { text, color }
      this.sub = o.sub || null;           // alt yazı (ör. fiyat)
      this.enabled = o.enabled !== false;
      this.visible = true;
      this.x = 0; this.y = 0; this.w = 100; this.h = 44;
      this.hover = false; this.pressed = false;
      this.pulse = o.pulse || false;
      this.scale = 1;
    }
    set(r) { this.x = r.x; this.y = r.y; this.w = r.w; this.h = r.h; return this; }
    contains(px, py) { return this.visible && px >= this.x && px <= this.x + this.w && py >= this.y && py <= this.y + this.h; }

    draw(ctx, t) {
      if (!this.visible) return;
      const S = STYLES[this.style];
      const depth = Math.max(3, this.h * 0.09);
      const press = this.pressed ? depth * 0.7 : 0;
      let sc = this.hover && !this.pressed ? 1.04 : 1;
      if (this.pulse) sc *= 1 + Math.sin(t * 0.006) * 0.035;
      const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
      ctx.save();
      ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy);
      if (!this.enabled) ctx.globalAlpha *= 0.5;
      const r = this.style === 'icon' ? this.h / 2 : Math.min(this.h * 0.3, 18);
      const x = this.x, y = this.y, w = this.w, h = this.h - depth;

      ctx.fillStyle = 'rgba(70,30,70,0.18)';
      roundRectPath(ctx, x + 1, y + depth + 3, w - 2, h, r); ctx.fill();
      ctx.fillStyle = S.edge;
      roundRectPath(ctx, x, y + depth, w, h, r); ctx.fill();
      const g = ctx.createLinearGradient(0, y + press, 0, y + press + h);
      g.addColorStop(0, S.top); g.addColorStop(1, S.bottom);
      roundRectPath(ctx, x, y + press, w, h, r); ctx.fillStyle = g; ctx.fill();
      // Parlama
      ctx.save();
      roundRectPath(ctx, x, y + press, w, h, r); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      roundRectPath(ctx, x + w * 0.06, y + press + h * 0.08, w * 0.88, h * 0.36, r * 0.7); ctx.fill();
      ctx.restore();

      const midY = y + press + h / 2;
      if (this.style === 'booster') {
        PK.Art.icons.lineIcon(ctx, this.icon, cx, midY - h * 0.1, h * 0.52, S.text);
        if (this.label) text(ctx, this.label, cx, y + press + h * 0.82, { size: h * 0.17, color: S.text, weight: 600, maxWidth: w * 0.9 });
      } else if (this.style === 'icon') {
        PK.Art.icons.lineIcon(ctx, this.icon, cx, midY, h * 0.5, S.text);
      } else {
        const hasIcon = !!this.icon;
        const fs = h * 0.42;
        ctx.font = `700 ${Math.round(fs)}px ${FONT()}`;
        const tw = ctx.measureText(this.label).width;
        const iconW = hasIcon ? fs * 1.3 : 0;
        const startX = cx - (tw + iconW) / 2;
        if (hasIcon) PK.Art.icons.lineIcon(ctx, this.icon, startX + fs * 0.5, midY, fs * 1.1, this.style === 'secondary' ? S.text : '#FFFFFF');
        text(ctx, this.label, startX + iconW + tw / 2, midY + 1, { size: fs, color: S.text, weight: 700, stroke: S.stroke, strokeWidth: fs * 0.16, maxWidth: w * 0.85 - iconW });
      }

      if (this.badge) {
        const br = Math.max(10, h * 0.2);
        const bx = x + w - br * 0.6, by = y + press + br * 0.5;
        ctx.fillStyle = this.badge.color || '#EF5A4C';
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
        text(ctx, this.badge.text, bx, by + 1, { size: br * 1.05, color: '#FFFFFF', weight: 700 });
      }
      if (this.sub) {
        // Fiyat etiketi (altın)
        const ph = Math.max(16, h * 0.26), pw = ph * 2.6;
        const px = cx - pw / 2, py = y + this.h - ph * 0.55;
        roundRectPath(ctx, px, py, pw, ph, ph / 2); ctx.fillStyle = '#4A3552'; ctx.fill();
        PK.Art.icons.coinIcon(ctx, px + ph * 0.5, py + ph / 2, ph * 0.36);
        text(ctx, this.sub, px + pw * 0.6, py + ph * 0.55, { size: ph * 0.62, color: '#FFE58A', weight: 700 });
      }
      ctx.restore();
    }
  }

  // Ekranın üstünde kısa süreli bilgi mesajı
  class Toasts {
    constructor() { this.list = []; }
    show(msg, color = '#4A3552') { this.list.push({ msg, color, t: 0, life: 1800 }); if (this.list.length > 3) this.list.shift(); }
    update(dt) { for (const m of this.list) m.t += dt; this.list = this.list.filter(m => m.t < m.life); }
    draw(ctx, w, y0) {
      this.list.forEach((m, i) => {
        const k = m.t < 200 ? Ease.outBack(m.t / 200) : m.t > m.life - 300 ? (m.life - m.t) / 300 : 1;
        const h = 44, y = y0 + i * (h + 8);
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, k));
        ctx.font = `700 18px ${FONT()}`;
        const tw = ctx.measureText(m.msg).width + 44;
        const x = w / 2 - tw / 2;
        ctx.translate(w / 2, y + h / 2); ctx.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); ctx.translate(-w / 2, -(y + h / 2));
        roundRectPath(ctx, x, y, tw, h, h / 2); ctx.fillStyle = m.color; ctx.fill();
        text(ctx, m.msg, w / 2, y + h / 2 + 1, { size: 18, color: '#FFFFFF', weight: 700 });
        ctx.restore();
      });
    }
  }

  PK.UI = { text, panel, counter, progressBar, Button, Toasts };
})(globalThis.PK = globalThis.PK || {});
