/*
 * PARÇACIKLAR: konfeti, parıltı, toz, buz kırığı.
 * Sabit büyüklükte bir havuz kullanır (bellek şişmez, zayıf cihazda takılmaz).
 */
(function (PK) {
  'use strict';

  const MAX = 400;

  class Particles {
    constructor() { this.list = []; }

    _add(p) {
      // Düşük kalitede parçacıkların yarısı atlanır
      if (PK.Quality && PK.Quality.level === 0 && Math.random() < 0.5) return;
      if (this.list.length >= MAX) this.list.shift();
      this.list.push(p);
    }

    confetti(x, y, count = 26, colors) {
      const pal = colors || PK.CONFIG.COLORS.map(c => c.base);
      for (let i = 0; i < count; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const sp = 260 + Math.random() * 380;
        this._add({ kind: 'confetti', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 900, life: 1.2 + Math.random() * 0.6,
          t: 0, size: 5 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14, color: pal[i % pal.length] });
      }
    }

    sparkle(x, y, count = 8, color = '#FFF3A6') {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 140;
        this._add({ kind: 'sparkle', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 0, life: 0.45 + Math.random() * 0.3, t: 0,
          size: 4 + Math.random() * 5, color });
      }
    }

    dust(x, y, count = 6) {
      for (let i = 0; i < count; i++) {
        const a = Math.PI + (i / (count - 1)) * Math.PI;
        this._add({ kind: 'dust', x, y, vx: Math.cos(a) * 60, vy: Math.sin(a) * 20 - 10, g: 0, life: 0.45, t: 0, size: 5 + Math.random() * 4 });
      }
    }

    shards(x, y, count = 10) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, sp = 120 + Math.random() * 220;
        this._add({ kind: 'shard', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, g: 800, life: 0.7, t: 0,
          size: 4 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 18 });
      }
    }

    update(dtMs) {
      const dt = dtMs / 1000;
      for (const p of this.list) {
        p.t += dt;
        p.vy += p.g * dt;
        p.vx *= p.kind === 'confetti' ? 0.985 : 0.96;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.vr) p.rot += p.vr * dt;
      }
      this.list = this.list.filter(p => p.t < p.life);
    }

    draw(ctx) {
      for (const p of this.list) {
        const k = 1 - p.t / p.life;
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.translate(p.x, p.y);
        switch (p.kind) {
          case 'confetti':
            ctx.rotate(p.rot);
            ctx.scale(1, Math.abs(Math.cos(p.rot * 1.3)) * 0.8 + 0.2);
            ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
            break;
          case 'sparkle':
            PK.Art.icons.star(ctx, 0, 0, p.size * (0.6 + k * 0.6), p.color);
            break;
          case 'dust':
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            ctx.beginPath(); ctx.arc(0, 0, p.size * (1.6 - k), 0, Math.PI * 2); ctx.fill();
            break;
          case 'shard':
            ctx.rotate(p.rot);
            ctx.fillStyle = 'rgba(210,240,255,0.95)';
            ctx.beginPath(); ctx.moveTo(0, -p.size); ctx.lineTo(p.size * 0.6, p.size * 0.5); ctx.lineTo(-p.size * 0.5, p.size * 0.4); ctx.closePath(); ctx.fill();
            break;
        }
        ctx.restore();
      }
    }
  }

  PK.Particles = Particles;
})(globalThis.PK = globalThis.PK || {});
