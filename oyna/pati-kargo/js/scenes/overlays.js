/*
 * AÇILIR PENCERELER: Kazandın, Sıkıştın, Dükkân.
 * Her pencere: { buttons, layout(L), update(dt), draw(ctx, L, t) }
 */
(function (PK) {
  'use strict';

  const UI = PK.UI;
  const { Ease, roundRectPath } = PK.Utils;

  function base(scene, opts) {
    const o = {
      t: 0, buttons: [], closable: !!opts.closable, card: { x: 0, y: 0, w: 0, h: 0 },
      update(dt) { this.t += dt; },
      layout(L) {
        const w = Math.min(L.w * 0.88, opts.w || 420);
        const h = Math.min(L.h * 0.84, opts.h || 470);
        this.card = { x: (L.w - w) / 2, y: (L.h - h) / 2, w, h };
        if (opts.layout) opts.layout.call(this, this.card, L);
      },
      draw(ctx, L, time) {
        const k = Math.min(1, this.t / 320);
        ctx.save();
        ctx.fillStyle = `rgba(50,25,60,${0.55 * k})`;
        ctx.fillRect(0, 0, L.w, L.h);
        const s = 0.7 + 0.3 * Ease.outBack(k);
        const c = this.card;
        ctx.translate(c.x + c.w / 2, c.y + c.h / 2); ctx.scale(s, s); ctx.translate(-(c.x + c.w / 2), -(c.y + c.h / 2));
        ctx.globalAlpha = k;
        UI.panel(ctx, c, { fill: '#FFF7FB', radius: 28, shadowBlur: 30, shadowColor: 'rgba(40,10,40,0.35)' });
        // Başlık şeridi
        if (opts.title) ribbon(ctx, opts.title, c.x + c.w / 2, c.y + 6, Math.min(c.w * 0.86, 330), opts.titleColor || '#9A62E0');
        if (opts.drawBody) opts.drawBody.call(this, ctx, c, time);
        for (const b of this.buttons) b.draw(ctx, time);
        ctx.restore();
      }
    };
    return o;
  }

  function ribbon(ctx, label, cx, cy, w, color) {
    const h = Math.max(46, w * 0.18);
    const x = cx - w / 2, y = cy - h / 2;
    ctx.fillStyle = PK.Utils.shade(color, -0.3);
    for (const dir of [-1, 1]) {
      const ex = dir < 0 ? x - h * 0.35 : x + w + h * 0.35;
      ctx.beginPath(); ctx.moveTo(dir < 0 ? x + 8 : x + w - 8, y + h * 0.2); ctx.lineTo(ex, y + h * 0.2); ctx.lineTo(ex + dir * -h * 0.25, y + h * 0.7); ctx.lineTo(ex, y + h * 1.2); ctx.lineTo(dir < 0 ? x + 8 : x + w - 8, y + h * 1.2); ctx.closePath(); ctx.fill();
    }
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, PK.Utils.shade(color, 0.25)); g.addColorStop(1, color);
    roundRectPath(ctx, x, y, w, h, h * 0.3); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    UI.text(ctx, label, cx, cy + 2, { size: h * 0.5, color: '#FFFFFF', stroke: PK.Utils.shade(color, -0.4), strokeWidth: h * 0.09, weight: 700, maxWidth: w * 0.9 });
  }

  // ---------------- KAZANDIN ----------------
  function win(scene, data) {
    let doubled = false;
    const B = UI.Button;
    const bDouble = new B({ id: 'double', label: '2x Altın', icon: 'video', style: 'reward', pulse: true });
    const bNext = new B({ id: 'next', label: 'Devam', style: 'primary' });
    bNext.isDefault = true;

    const o = base(scene, {
      title: 'Harika!', titleColor: '#5DBB46', h: 480,
      layout(c) {
        const bw = c.w * 0.7, bh = Math.min(64, c.h * 0.13);
        bDouble.set({ x: c.x + (c.w - bw) / 2, y: c.y + c.h - bh * 2 - 38, w: bw, h: bh });
        bNext.set({ x: c.x + (c.w - bw) / 2, y: c.y + c.h - bh - 22, w: bw, h: bh });
      },
      drawBody(ctx, c, t) {
        UI.text(ctx, `Seviye ${scene.levelNum} tamam`, c.x + c.w / 2, c.y + c.h * 0.17, { size: Math.min(22, c.w * 0.06), color: '#6A4A7C' });
        const catS = Math.min(c.w * 0.42, c.h * 0.32);
        PK.Art.drawCat(ctx, c.x + c.w / 2, c.y + c.h * 0.21 + catS * 0.55, catS, t, { mood: 'happy' });
        const ry = c.y + c.h * 0.21 + catS * 1.15;
        const amt = doubled ? data.reward * 2 : data.reward;
        PK.Art.icons.coinIcon(ctx, c.x + c.w * 0.3, ry, 18);
        UI.text(ctx, `+${amt}`, c.x + c.w * 0.3 + 28, ry + 1, { size: 26, color: '#B4841A', weight: 700, align: 'left' });
        PK.Art.icons.starIcon(ctx, c.x + c.w * 0.62, ry, 19);
        UI.text(ctx, `+${PK.CONFIG.STARS_PER_LEVEL}`, c.x + c.w * 0.62 + 28, ry + 1, { size: 26, color: '#B4841A', weight: 700, align: 'left' });
      }
    });

    bDouble.onClick = async () => {
      if (doubled) return;
      bDouble.enabled = false;
      const ok = await PK.Ads.showRewarded();
      if (ok) {
        doubled = true;
        scene.save.coins += data.reward;
        scene.app.persist();
        bDouble.visible = false;
        PK.Audio.coin();
        scene.particles.sparkle(o.card.x + o.card.w * 0.3, o.card.y + o.card.h * 0.6, 14);
      } else bDouble.enabled = true;
    };
    bNext.onClick = () => { PK.Audio.click(); scene.overlay = null; scene.goNextLevel(); };
    o.buttons = [bDouble, bNext];
    return o;
  }

  // ---------------- SIKIŞTIN ----------------
  function lose(scene) {
    const B = UI.Button;
    const canSlot = scene.board.slotCount < PK.CONFIG.MAX_SLOTS;
    const bSlot = new B({ id: 'slot', label: '+1 Yuva', icon: 'video', style: 'reward', pulse: true });
    const bRetry = new B({ id: 'retry', label: 'Tekrar Dene', style: canSlot ? 'secondary' : 'primary' });
    bSlot.visible = canSlot;
    (canSlot ? bSlot : bRetry).isDefault = true;

    const o = base(scene, {
      title: 'Sıkıştın!', titleColor: '#EF5A4C', h: 450,
      layout(c) {
        const bw = c.w * 0.7, bh = Math.min(62, c.h * 0.13);
        bSlot.set({ x: c.x + (c.w - bw) / 2, y: c.y + c.h - bh * 2 - 38, w: bw, h: bh });
        bRetry.set({ x: c.x + (c.w - bw) / 2, y: c.y + c.h - bh - 22, w: bw, h: bh });
      },
      drawBody(ctx, c, t) {
        const catS = Math.min(c.w * 0.42, c.h * 0.34);
        PK.Art.drawCat(ctx, c.x + c.w / 2, c.y + c.h * 0.16 + catS * 0.55, catS, t, { mood: 'sad' });
        UI.text(ctx, 'Yuvalar doldu, uygun koli kalmadı.', c.x + c.w / 2, c.y + c.h * 0.16 + catS * 1.18, { size: Math.min(18, c.w * 0.05), color: '#6A4A7C', weight: 500, maxWidth: c.w * 0.86 });
      }
    });

    bSlot.onClick = async () => {
      bSlot.enabled = false;
      const ok = await PK.Ads.showRewarded();
      if (ok) { scene.overlay = null; scene.catMood = 'idle'; scene.addSlotVisual(); }
      else bSlot.enabled = true;
    };
    bRetry.onClick = () => { PK.Audio.click(); scene.startLevel(scene.levelNum); };
    o.buttons = [bSlot, bRetry];
    return o;
  }

  // ---------------- DÜKKÂN ----------------
  function shop(scene) {
    const B = UI.Button;
    const bBuy = new B({ id: 'buy', label: 'Yerleştir', style: 'primary' });
    const bClose = new B({ id: 'close', icon: 'close', style: 'icon' });
    bBuy.isDefault = true;

    const o = base(scene, {
      title: 'Pamuk\'un Dükkânı', titleColor: '#F07C1C', closable: true, h: 520, w: 460,
      layout(c) {
        const bw = c.w * 0.62, bh = Math.min(62, c.h * 0.12);
        bBuy.set({ x: c.x + (c.w - bw) / 2, y: c.y + c.h - bh - 22, w: bw, h: bh });
        bClose.set({ x: c.x + c.w - 54, y: c.y + 40, w: 42, h: 42 });
      },
      drawBody(ctx, c, t) {
        const s = scene.save, info = PK.Economy.shopInfo(s);
        const fs = Math.min(20, c.w * 0.05);
        let y = c.y + 72;
        UI.counter(ctx, 'star', s.stars, c.x + 24, y - 20, 40);
        UI.text(ctx, `Kediler ${info.cats}/${PK.CONFIG.SHOP.cats.length}`, c.x + c.w - 110, y, { size: fs * 0.85, color: '#8A6E99', weight: 500 });
        y += 44;
        if (info.done) {
          UI.text(ctx, 'Tüm odalar tamam! Yeni odalar yakında.', c.x + c.w / 2, y + 60, { size: fs, color: '#6A4A7C', maxWidth: c.w * 0.9 });
          bBuy.visible = false;
          return;
        }
        UI.text(ctx, `Oda ${info.roomIndex + 1}/${info.totalRooms}: ${info.roomName}`, c.x + c.w / 2, y, { size: fs * 1.1, color: '#6A4A7C', weight: 700 });
        y += fs * 1.6;
        UI.progressBar(ctx, c.x + c.w * 0.12, y, c.w * 0.76, 14, info.itemIndex / info.itemsInRoom, '#F68A35');
        y += 34;
        const room = PK.CONFIG.SHOP.rooms[info.roomIndex];
        const rowH = Math.min(38, (c.y + c.h - 110 - y) / room.items.length);
        room.items.forEach((name, i) => {
          const done = i < info.itemIndex, next = i === info.itemIndex;
          const rx = c.x + c.w * 0.12, rw = c.w * 0.76;
          roundRectPath(ctx, rx, y, rw, rowH - 6, 10);
          ctx.fillStyle = next ? 'rgba(246,138,53,0.18)' : done ? 'rgba(93,187,70,0.15)' : 'rgba(150,120,170,0.08)';
          ctx.fill();
          UI.text(ctx, name, rx + 14, y + (rowH - 6) / 2 + 1, { size: rowH * 0.42, color: done ? '#3E9A2B' : '#5B3E6B', align: 'left', weight: next ? 700 : 500 });
          if (done) UI.text(ctx, '✓', rx + rw - 18, y + (rowH - 6) / 2 + 1, { size: rowH * 0.5, color: '#3E9A2B', weight: 700 });
          else {
            const cost = PK.CONFIG.SHOP.itemCost[i];
            PK.Art.icons.starIcon(ctx, rx + rw - 40, y + (rowH - 6) / 2, rowH * 0.24);
            UI.text(ctx, String(cost), rx + rw - 18, y + (rowH - 6) / 2 + 1, { size: rowH * 0.42, color: '#B4841A', weight: 700 });
          }
          y += rowH;
        });
        bBuy.enabled = s.stars >= info.cost;
        bBuy.label = `Yerleştir (${info.cost} yıldız)`;
      }
    });

    bBuy.onClick = () => {
      const r = PK.Economy.buyNextItem(scene.save);
      if (!r.ok) { scene.toasts.show('Yeterli yıldız yok. Seviye geçerek kazan!', '#B4561A'); return; }
      scene.app.persist();
      PK.Audio.coin();
      scene.particles.sparkle(o.card.x + o.card.w / 2, o.card.y + o.card.h * 0.5, 16);
      scene.toasts.show(`${r.item} yerleştirildi!`, '#3E9A2B');
      if (r.newCat) setTimeout(() => scene.toasts.show(`Yeni kedi geldi: ${r.newCat}!`, '#9A62E0'), 500);
    };
    bClose.onClick = () => { PK.Audio.click(); scene.closeOverlay(); };
    o.onBackdrop = p => { const c = o.card; if (p.x < c.x || p.x > c.x + c.w || p.y < c.y || p.y > c.y + c.h) scene.closeOverlay(); };
    o.buttons = [bBuy, bClose];
    return o;
  }

  PK.Overlays = { win, lose, shop };
})(globalThis.PK = globalThis.PK || {});
