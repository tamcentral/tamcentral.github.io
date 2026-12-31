/*
 * OYUN SAHNESİ
 * ---------------------------------------------------------------
 * Mantığı (Board) ekrana bağlayan katman.
 *
 * Nasıl çalışır?
 *  1) Oyuncu bir sütuna dokunur -> Board.tap() kuralları ANINDA uygular ve olay listesi döner.
 *  2) Olaylar bir kuyruğa eklenir ve SIRAYLA canlandırılır (koli uçar, kamyon gider, yenisi gelir...).
 *  3) Ekrandaki kopya (vCols, vSlots, vTrucks) olaylar oynadıkça güncellenir.
 * Böylece hızlı dokunan oyuncu da hep doğru animasyonu görür.
 */
(function (PK) {
  'use strict';

  const { Ease, createRng, clamp } = PK.Utils;
  const LO = PK.Layout;
  const UI = PK.UI;

  class GameScene {
    constructor(app) {
      this.app = app;
      this.save = app.save;
      this.particles = new PK.Particles();
      this.toasts = new UI.Toasts();
      this.time = 0;
      this.overlay = null;
      this.queue = Promise.resolve();
      this.pending = 0;
      this.shake = 0;
      this.slotFlash = 0;
      this.hoverCol = -1;
      this.idle = 0;
      this.hintCol = -1;
      this.catMood = 'idle';
      this.catMoodT = 0;
      this.adShowing = null;
      this.pressedBtn = null;

      this.createButtons();

      PK.Events.on('ads:show', e => { this.adShowing = { kind: e.kind, t: 0 }; });
      PK.Events.on('ads:hide', () => { this.adShowing = null; });

      const inp = app.input;
      inp.on('down', p => this.onDown(p));
      inp.on('up', p => this.onUp(p));
      inp.on('move', p => this.onMove(p));
      inp.on('key', k => this.onKey(k));
      // Tuval yeniden boyutlanınca statik katman silinir: yeniden çizilmesi için anahtarı sıfırla
      app.stage.on('resize', () => { this.staticKey = null; this.relayout(true); });
    }

    // =========================================================
    //  SEVİYE
    // =========================================================
    startLevel(n) {
      this.levelNum = n;
      this.level = PK.LevelGenerator.generate(n);
      this.board = new PK.Board(this.level);
      this.rng = createRng(this.level.seed ^ 0xC47);
      this.dims = { cols: this.level.columns.length, maxStack: Math.max(...this.level.columns.map(c => c.length)) };
      this.overlay = null;
      // Nesil sayacı: önceki seviyeden kalan animasyonlar yeni seviyeye karışmasın
      this.gen = (this.gen || 0) + 1;
      this.queue = Promise.resolve();
      this.pending = 0;
      this.idle = 0; this.hintCol = -1;
      this.catMood = 'idle';
      this.theme = PK.Themes.forLevel(n);
      this.chapter = PK.Themes.chapterOf(n);
      PK.Tweens.timeScale = 1;
      this.relayout(false);
      this.buildVisuals();
      this.introAnimation();
      this.announceLevel(n);
      this.save.stats.played++;
      this.app.persist();
    }

    // Bölüm başı, yeni mekanik veya özel seviye türünü duyur
    announceLevel(n) {
      this.banner = null;
      const LG = PK.LevelGenerator;
      if (this.level.intro) {
        const m = LG.mechanicInfo(this.level.intro);
        this.banner = { title: 'Yeni: ' + m.name, sub: m.tip, color: '#9A62E0', t: 0, life: 3200 };
      } else if (PK.Themes.isChapterStart(n) || n === 1) {
        this.banner = { title: `Bölüm ${this.chapter}`, sub: this.theme.name, color: '#F07C1C', t: 0, life: 2600 };
      }
      const k = LG.kindInfo(this.level.kind);
      if (k) setTimeout(() => this.toasts.show(k, this.level.kind === 'breather' ? '#3E9A2B' : '#6A4A7C'), this.banner ? 1800 : 500);
    }

    relayout(snap) {
      const st = this.app.stage;
      PK.Art.dpr = st.dpr;
      this.L = LO.compute(st.w, st.h, this.dims || { cols: 5, maxStack: 5 });
      this.positionButtons();
      if (snap && this.board) this.snapAll();
      if (this.overlay && this.overlay.layout) this.overlay.layout(this.L);
    }

    // =========================================================
    //  EKRAN KOPYASI (görsel durum)
    // =========================================================
    buildVisuals() {
      const b = this.board;
      this.ents = new Map();
      this.vCols = b.columns.map(c => c.map(box => { this.makeEnt(box); return box.id; }));
      this.vSlots = b.slots.map(box => (box ? (this.makeEnt(box), box.id) : null));
      this.vActive = b.truckIndex;
      this.vTrucks = b.trucks.map((color, i) => ({
        index: i, color, cargo: [], x: 0, y: 0, scale: 1, alpha: 1, bounce: 0,
        state: i < b.truckIndex ? 'gone' : i === b.truckIndex ? 'active' : 'queue'
      }));
      const active = this.vTrucks[b.truckIndex];
      if (active) for (let k = 0; k < b.truckLoad; k++) active.cargo.push({ color: active.color });
      this.snapAll();
    }

    makeEnt(box) {
      const e = { id: box.id, color: box.color, type: box.type, ice: box.ice || 0, lock: box.lockGroup || 0, key: box.keyGroup || 0,
        x: 0, y: 0, k: 1, sx: 1, sy: 1, rot: 0, alpha: 1, flying: false, shakeX: 0 };
      this.ents.set(box.id, e);
      return e;
    }

    boxTarget(id) {
      for (let c = 0; c < this.vCols.length; c++) {
        const i = this.vCols[c].indexOf(id);
        if (i >= 0) return LO.boxInColumn(this.L, c, i);
      }
      const s = this.vSlots.indexOf(id);
      if (s >= 0) return LO.slotPos(this.L, s, this.vSlots.length);
      return null;
    }

    truckTarget(truck) {
      const L = this.L, rel = truck.index - this.vActive;
      if (rel < 0) return { x: L.truckExitX, y: L.truckActive.y, scale: 1, alpha: 1 };
      if (rel === 0) return { x: L.truckActive.x, y: L.truckActive.y, scale: 1, alpha: 1 };
      if (rel <= L.truckQueue.length) { const q = L.truckQueue[rel - 1]; return { x: q.x, y: q.y, scale: L.queueScale, alpha: 1 }; }
      return { x: L.truckEnterX, y: L.truckQueue.length ? L.truckQueue[0].y : L.truckActive.y, scale: L.queueScale, alpha: 0 };
    }

    snapAll() {
      for (const e of this.ents.values()) {
        const t = this.boxTarget(e.id);
        if (t) { e.x = t.x; e.y = t.y; e.k = 1; }
      }
      for (const tr of this.vTrucks) {
        if (tr.state === 'gone' || tr.state === 'leaving') continue;
        Object.assign(tr, this.truckTarget(tr));
      }
    }

    removeFromColumns(id) {
      for (const col of this.vCols) { const i = col.indexOf(id); if (i >= 0) { col.splice(i, 1); return; } }
    }

    introAnimation() {
      const L = this.L;
      let n = 0;
      this.vCols.forEach((col, c) => col.forEach((id, i) => {
        const e = this.ents.get(id);
        const ty = e.y;
        e.y = ty - L.h * 0.6; e.alpha = 0;
        PK.Tweens.to(e, { y: ty, alpha: 1 }, { duration: 420, delay: 40 * c + 35 * i, ease: 'outBack' });
        n++;
      }));
      for (const tr of this.vTrucks) {
        if (tr.alpha <= 0) continue;
        const tx = tr.x;
        tr.x = L.truckEnterX;
        PK.Tweens.to(tr, { x: tx }, { duration: 650, delay: 100 + (tr.index - this.vActive) * 120, ease: 'outBack' });
      }
    }

    // Geri al / karıştır sonrası: kolileri yeni yerlerine uçurarak yeniden kur
    rebuildAnimated() {
      const old = this.ents;
      this.buildVisuals();
      for (const e of this.ents.values()) {
        const o = old.get(e.id);
        const tx = e.x, ty = e.y;
        if (o) {
          e.x = o.x; e.y = o.y;
          PK.Tweens.to(e, { x: tx, y: ty }, { duration: 320, ease: 'inOutCubic' });
        } else {
          e.alpha = 0; e.k = 0.5;
          PK.Tweens.to(e, { alpha: 1, k: 1 }, { duration: 300, ease: 'outBack' });
        }
      }
    }

    retargetSlots() {
      this.vSlots.forEach(id => {
        if (!id) return;
        const e = this.ents.get(id), t = this.boxTarget(id);
        if (e && t) PK.Tweens.to(e, { x: t.x, y: t.y }, { duration: 220, ease: 'outCubic' });
      });
    }

    // =========================================================
    //  OLAY KUYRUĞU
    // =========================================================
    enqueue(events) {
      const gen = this.gen;
      this.pending++;
      this.queue = this.queue
        .then(() => this.play(events, gen))
        .catch(err => console.error('[GameScene] animasyon hatası', err))
        .then(() => { if (gen === this.gen) this.pending--; });
    }

    whenIdle(fn) {
      const gen = this.gen;
      this.queue = this.queue.then(() => (gen === this.gen ? fn() : null)).catch(err => console.error(err));
      return this.queue;
    }

    async play(events, gen) {
      for (const e of events) {
        if (gen !== this.gen) return;   // seviye değişti: eski animasyonları bırak
        await this.playEvent(e, gen);
      }
    }

    fly(e, tx, ty, dur, opts = {}) {
      const x0 = e.x, y0 = e.y, k0 = e.k, k1 = opts.k || 1;
      const dist = Math.hypot(tx - x0, ty - y0);
      const cx = (x0 + tx) / 2, cy = Math.min(y0, ty) - Math.max(24, dist * (opts.arc || 0.32));
      const dir = tx >= x0 ? 1 : -1;
      e.flying = true;
      return PK.Tweens.run(dur, p => {
        const t = Ease.inOutCubic(p), u = 1 - t;
        e.x = u * u * x0 + 2 * u * t * cx + t * t * tx;
        e.y = u * u * y0 + 2 * u * t * cy + t * t * ty;
        e.k = k0 + (k1 - k0) * t;
        const s = Math.sin(p * Math.PI);
        e.sx = e.sy = 1 + s * 0.12;
        e.rot = s * 0.18 * dir;
      }).then(() => {
        e.flying = false; e.rot = 0; e.sx = 1; e.x = tx; e.y = ty; e.k = k1;
        e.sy = 0.82;
        PK.Tweens.to(e, { sy: 1 }, { duration: 220, ease: 'outElastic' });
      });
    }

    async playEvent(ev, gen) {
      const L = this.L;
      switch (ev.type) {
        case 'toSlot': {
          this.removeFromColumns(ev.boxId);
          this.vSlots[ev.slot] = ev.boxId;
          const e = this.ents.get(ev.boxId);
          const p = LO.slotPos(L, ev.slot, this.vSlots.length);
          PK.Audio.tap();
          await this.fly(e, p.x, p.y, 250);
          PK.Audio.toSlot();
          this.particles.dust(p.x, p.y + L.slotSize * 0.38, 5);
          break;
        }
        case 'toTruck': {
          if (ev.from.kind === 'column') this.removeFromColumns(ev.boxId);
          else { const i = this.vSlots.indexOf(ev.boxId); if (i >= 0) this.vSlots[i] = null; }
          const tr = this.vTrucks[ev.truckIndex];
          const e = this.ents.get(ev.boxId);
          const cp = LO.cargoPos(L, tr, ev.loadIndex);
          if (ev.from.kind === 'column') PK.Audio.tap();
          await this.fly(e, cp.x, cp.y, ev.from.kind === 'slot' ? 230 : 270, { k: cp.w / L.boxW, arc: 0.25 });
          this.ents.delete(ev.boxId);
          tr.cargo.push({ color: e.color, drop: 6 });
          const cargo = tr.cargo[tr.cargo.length - 1];
          PK.Tweens.to(cargo, { drop: 0 }, { duration: 260, ease: 'outBack' });
          tr.bounce = 5;
          PK.Tweens.to(tr, { bounce: 0 }, { duration: 420, ease: 'outElastic' });
          PK.Audio.toTruck();
          this.particles.sparkle(cp.x, cp.y - 6, 6);
          break;
        }
        case 'slotsCompact': {
          this.vSlots = ev.order.slice();
          const proms = [];
          this.vSlots.forEach((id, i) => {
            if (!id) return;
            const e = this.ents.get(id), p = LO.slotPos(L, i, this.vSlots.length);
            if (Math.abs(e.x - p.x) > 1) proms.push(PK.Tweens.to(e, { x: p.x, y: p.y }, { duration: 170, ease: 'outCubic' }));
          });
          await Promise.all(proms);
          break;
        }
        case 'truckDepart': {
          const tr = this.vTrucks[ev.truckIndex];
          tr.state = 'leaving';
          const col = PK.CONFIG.COLORS[tr.color];
          PK.Audio.truckGo();
          this.particles.confetti(tr.x, tr.y - L.truckH * 0.35, 20, [col.base, col.light, '#FFFFFF', '#FFE58A']);
          PK.Tweens.to(tr, { x: L.truckExitX }, { duration: 560, ease: 'inBack' }).then(() => { tr.state = 'gone'; });
          if (tr.color !== undefined) { this.catMood = 'happy'; this.catMoodT = 900; }
          await PK.Tweens.wait(240);
          break;
        }
        case 'truckArrive': {
          this.vActive = ev.truckIndex;
          const proms = [];
          for (const tr of this.vTrucks) {
            if (tr.index < ev.truckIndex || tr.state === 'gone') continue;
            tr.state = tr.index === ev.truckIndex ? 'active' : 'queue';
            const tg = this.truckTarget(tr);
            proms.push(PK.Tweens.to(tr, tg, { duration: 430, ease: 'outBack' }));
          }
          if (this.level.mystery) {
            const tr = this.vTrucks[ev.truckIndex];
            if (tr) this.particles.sparkle(tr.x, tr.y - this.L.truckH * 0.3, 10, '#FFFFFF');
          }
          await Promise.race([Promise.all(proms), PK.Tweens.wait(330)]);
          break;
        }
        case 'unlock': {
          const keyEnt = this.ents.get(ev.keyId);
          if (keyEnt) keyEnt.key = 0;
          PK.Audio.coin();
          for (const id of ev.boxIds) {
            const e = this.ents.get(id);
            if (!e) continue;
            e.lock = 0;
            this.particles.sparkle(e.x, e.y, 10, PK.Art.LOCK_COLORS[(ev.group - 1) % 3]);
            e.sx = 1.18; e.sy = 1.18;
            PK.Tweens.to(e, { sx: 1, sy: 1 }, { duration: 320, ease: 'outElastic' });
          }
          this.toasts.show('Kilit açıldı!', '#3E9A2B');
          break;
        }
        case 'reveal': {
          const e = this.ents.get(ev.boxId);
          if (!e) break;
          PK.Tweens.to(e, { sx: 0 }, { duration: 100, ease: 'inQuad' })
            .then(() => { e.type = 'normal'; return PK.Tweens.to(e, { sx: 1 }, { duration: 160, ease: 'outBack' }); });
          break;
        }
        case 'iceCrack': {
          const e = this.ents.get(ev.boxId);
          e.ice = ev.remaining;
          if (e.ice <= 0) e.type = 'normal';
          PK.Audio.iceCrack();
          this.particles.shards(e.x, e.y, 12);
          e.sx = 1.15; e.sy = 0.88;
          PK.Tweens.to(e, { sx: 1, sy: 1 }, { duration: 260, ease: 'outElastic' });
          await PK.Tweens.wait(90);
          break;
        }
        case 'win':
          await PK.Tweens.wait(380);
          if (gen === this.gen) this.onWin();
          break;
        case 'lose':
          await PK.Tweens.wait(250);
          if (gen === this.gen) this.onLose();
          break;
      }
    }

    playBlocked(ev) {
      PK.Audio.blocked();
      this.slotFlash = 1;
      const e = this.ents.get(ev.boxId);
      if (e) PK.Tweens.run(380, p => { e.shakeX = Math.sin(p * Math.PI * 6) * 7 * (1 - p); });
      this.toasts.show('Yuvalar dolu! Önce kamyona uygun koliyi seç.', '#B4561A');
    }

    playLocked(ev) {
      PK.Audio.blocked();
      const e = this.ents.get(ev.boxId);
      if (e) PK.Tweens.run(380, p => { e.shakeX = Math.sin(p * Math.PI * 6) * 6 * (1 - p); });
      this.toasts.show('Kilitli! Aynı renk anahtarlı koliyi al.', '#6A4A7C');
    }

    // =========================================================
    //  HAMLELER ve GÜÇLENDİRİCİLER
    // =========================================================
    tapColumn(col) {
      if (!this.board || this.board.status !== 'playing' || this.overlay) return;
      const r = this.board.tap(col);
      this.idle = 0; this.hintCol = -1;
      if (!r.ok) {
        if (r.reason === 'slotsFull') this.playBlocked(r.events[0]);
        else if (r.reason === 'locked') this.playLocked(r.events[0]);
        return;
      }
      this.enqueue(r.events);
    }

    useBooster(kind) {
      if (this.overlay || this.board.status === 'won') return;
      this.whenIdle(() => {
        const b = this.board;
        if (kind === 'undo' && !b.canUndo()) return this.toasts.show('Geri alınacak hamle yok');
        if (kind === 'slot' && b.slotCount >= PK.CONFIG.MAX_SLOTS) return this.toasts.show('En fazla yuva sayısına ulaştın');
        if (kind === 'shuffle' && b.boxesLeft() < 2) return;
        const pay = PK.Economy.useBooster(this.save, kind);
        if (!pay.ok) return this.toasts.show(`Yetersiz altın (${pay.need} eksik)`, '#A9302A');
        PK.Audio.click();
        if (kind === 'undo') { b.undo(); this.rebuildAnimated(); }
        else if (kind === 'shuffle') { b.shuffle(this.rng); this.rebuildAnimated(); PK.Audio.toSlot(); }
        else if (kind === 'slot') { this.addSlotVisual(); }
        this.idle = 0; this.hintCol = -1;
        this.app.persist();
      });
    }

    addSlotVisual() {
      if (!this.board.addSlot()) return false;
      this.vSlots.push(null);
      this.retargetSlots();
      const p = LO.slotPos(this.L, this.vSlots.length - 1, this.vSlots.length);
      this.particles.sparkle(p.x, p.y, 12, '#FFFFFF');
      PK.Audio.coin();
      return true;
    }

    // =========================================================
    //  KAZANMA / KAYBETME
    // =========================================================
    onWin() {
      const s = this.save;
      const reward = PK.Economy.rewardFor(this.levelNum);
      s.level = Math.max(s.level, this.levelNum + 1);
      s.coins += reward;
      s.stars += PK.CONFIG.STARS_PER_LEVEL;
      s.stats.wins++;
      s.ads.levelsSinceAd++;
      this.app.persist();
      this.catMood = 'happy'; this.catMoodT = 99999;
      PK.Audio.win();
      this.particles.confetti(this.L.w / 2, this.L.h * 0.45, 60);
      this.overlay = PK.Overlays.win(this, { reward });
      this.overlay.layout(this.L);
    }

    onLose() {
      this.save.stats.fails++;
      this.app.persist();
      this.catMood = 'sad'; this.catMoodT = 99999;
      this.shake = 1;
      PK.Audio.fail();
      this.overlay = PK.Overlays.lose(this);
      this.overlay.layout(this.L);
    }

    async goNextLevel() {
      const s = this.save;
      const now = Date.now() / 1000;
      if (PK.Ads.shouldShowInterstitial(s, this.levelNum, now)) {
        this.overlay = null;
        await PK.Ads.showInterstitial();
        s.ads.lastInterstitialAt = now;
        s.ads.levelsSinceAd = 0;
        this.app.persist();
      }
      this.startLevel(s.level);
    }

    openShop() {
      if (this.overlay) return;
      PK.Audio.click();
      this.overlay = PK.Overlays.shop(this);
      this.overlay.layout(this.L);
    }

    closeOverlay() { this.overlay = null; this.catMood = 'idle'; }

    // =========================================================
    //  BUTONLAR
    // =========================================================
    createButtons() {
      const B = UI.Button;
      this.btn = {
        undo:    new B({ id: 'undo', icon: 'undo', label: 'Geri Al', style: 'booster', onClick: () => this.useBooster('undo') }),
        shuffle: new B({ id: 'shuffle', icon: 'shuffle', label: 'Karıştır', style: 'booster', onClick: () => this.useBooster('shuffle') }),
        slot:    new B({ id: 'slot', icon: 'slot', label: '+1 Yuva', style: 'booster', onClick: () => this.useBooster('slot') }),
        shop:    new B({ id: 'shop', icon: 'shop', label: 'Dükkân', style: 'booster', onClick: () => this.openShop() }),
        sound:   new B({ id: 'sound', icon: 'sound', style: 'icon', onClick: () => this.toggleSound() }),
        restart: new B({ id: 'restart', icon: 'restart', style: 'icon', onClick: () => { if (!this.overlay) { PK.Audio.click(); this.startLevel(this.levelNum); } } })
      };
      this.buttons = Object.values(this.btn);
    }

    positionButtons() {
      const L = this.L, b = this.btn;
      if (L.landscape) {
        const rp = L.rightPanel, lp = L.leftPanel;
        const bw = Math.min(rp.w * 0.62, 150), bh = Math.min(bw * 0.82, rp.h * 0.15);
        const gap = bh * 0.22;
        let y = rp.y + rp.h * 0.38;
        for (const k of ['undo', 'shuffle', 'slot']) { b[k].set({ x: rp.x + (rp.w - bw) / 2, y, w: bw, h: bh }); y += bh + gap; }
        const ib = Math.min(52, rp.w * 0.26);
        b.sound.set({ x: rp.x + rp.w / 2 - ib - 8, y: rp.y + rp.h - ib - 14, w: ib, h: ib });
        b.restart.set({ x: rp.x + rp.w / 2 + 8, y: rp.y + rp.h - ib - 14, w: ib, h: ib });
        const sw = Math.min(lp.w * 0.7, 170), sh = Math.min(sw * 0.6, 90);
        b.shop.set({ x: lp.x + (lp.w - sw) / 2, y: lp.y + lp.h - sh - 16, w: sw, h: sh });
      } else {
        const tb = L.topBar, bb = L.bottomBar;
        const ib = tb.h * 0.74;
        b.sound.set({ x: tb.x + 8, y: tb.y + (tb.h - ib) / 2, w: ib, h: ib });
        b.restart.set({ x: tb.x + 14 + ib, y: tb.y + (tb.h - ib) / 2, w: ib, h: ib });
        const keys = ['undo', 'shuffle', 'slot', 'shop'];
        const bw = Math.min((bb.w - 20) / 4 - 10, 110), bh = bb.h * 0.86;
        const total = bw * 4 + 10 * 3;
        keys.forEach((k, i) => b[k].set({ x: bb.x + (bb.w - total) / 2 + i * (bw + 10), y: bb.y + (bb.h - bh) / 2, w: bw, h: bh }));
      }
    }

    refreshButtons() {
      const s = this.save, b = this.btn;
      for (const k of ['undo', 'shuffle', 'slot']) {
        const n = s.boosters[k];
        b[k].badge = n > 0 ? { text: String(n), color: '#4FAE3A' } : null;
        b[k].sub = n > 0 ? null : String(PK.CONFIG.BOOSTER_COST[k]);
      }
      b.undo.enabled = this.board && this.board.canUndo();
      b.slot.enabled = this.board && this.board.slotCount < PK.CONFIG.MAX_SLOTS;
      const info = PK.Economy.shopInfo(s);
      b.shop.badge = !info.done && s.stars >= info.cost ? { text: '!', color: '#EF5A4C' } : null;
      b.sound.icon = s.sound ? 'sound' : 'mute';
    }

    toggleSound() {
      this.save.sound = !this.save.sound;
      PK.Audio.setEnabled(this.save.sound);
      PK.Audio.click();
      this.app.persist();
    }

    // =========================================================
    //  GİRDİ
    // =========================================================
    activeButtons() { return this.overlay ? this.overlay.buttons : this.buttons; }

    onDown(p) {
      if (this.adShowing) return;
      const btn = this.activeButtons().find(b => b.visible && b.enabled && b.contains(p.x, p.y));
      if (btn) { btn.pressed = true; this.pressedBtn = btn; return; }
      if (this.overlay) { if (this.overlay.onBackdrop) this.overlay.onBackdrop(p); return; }
      const col = LO.columnAt(this.L, p.x, p.y, this.vCols.length);
      if (col >= 0) this.tapColumn(col);
    }

    onUp(p) {
      const btn = this.pressedBtn;
      this.pressedBtn = null;
      if (!btn) return;
      btn.pressed = false;
      if (btn.contains(p.x, p.y) && btn.enabled) btn.onClick();
    }

    onMove(p) {
      for (const b of this.activeButtons()) b.hover = b.contains(p.x, p.y);
      this.hoverCol = this.overlay ? -1 : LO.columnAt(this.L, p.x, p.y, this.vCols ? this.vCols.length : 0);
    }

    onKey({ key }) {
      if (this.adShowing) return;
      if (this.overlay) {
        if (key === 'enter' || key === ' ') { const def = this.overlay.buttons.find(b => b.isDefault && b.visible); if (def) def.onClick(); }
        if (key === 'escape' && this.overlay.closable) this.closeOverlay();
        return;
      }
      if (key >= '1' && key <= '9') { const c = Number(key) - 1; if (c < this.vCols.length) this.tapColumn(c); return; }
      switch (key) {
        case 'z': this.useBooster('undo'); break;
        case 's': this.useBooster('shuffle'); break;
        case 'e': this.useBooster('slot'); break;
        case 'd': this.openShop(); break;
        case 'm': this.toggleSound(); break;
        case 'r': this.startLevel(this.levelNum); break;
        case 'n': if (this.app.debug) { this.save.level = this.levelNum + 1; this.startLevel(this.levelNum + 1); } break;
        case 'b': if (this.app.debug) { this.save.level = Math.max(1, this.levelNum - 1); this.startLevel(this.save.level); } break;
      }
    }

    // =========================================================
    //  GÜNCELLEME
    // =========================================================
    update(dt) {
      this.time += dt;
      this.particles.update(dt);
      this.toasts.update(dt);
      this.shake = Math.max(0, this.shake - dt / 450);
      this.slotFlash = Math.max(0, this.slotFlash - dt / 500);
      if (this.catMoodT > 0) { this.catMoodT -= dt; if (this.catMoodT <= 0 && !this.overlay) this.catMood = 'idle'; }
      if (this.adShowing) this.adShowing.t += dt;
      if (this.banner) { this.banner.t += dt; if (this.banner.t > this.banner.life) this.banner = null; }
      PK.Tweens.timeScale = 1 + Math.min(1.5, Math.max(0, this.pending - 1) * 0.5);

      // İpucu: bir süre hamle yapılmazsa doğru sütunu göster
      if (this.board && this.board.status === 'playing' && !this.overlay && this.pending === 0) {
        this.idle += dt;
        const wait = this.levelNum <= 3 ? 2200 : 9000;
        if (this.idle > wait && this.hintCol < 0) this.hintCol = PK.Solver.hint(this.board, 4000);
      }
      if (this.overlay && this.overlay.update) this.overlay.update(dt);
      this.refreshButtons();
    }

    // =========================================================
    //  ÇİZİM
    // =========================================================
    // Sakin an: animasyon, parçacık, pencere yok. Bu sırada döngü 30 FPS çizer (pil ve ısınma için).
    isCalm() {
      return PK.Tweens.list.length === 0 && this.particles.list.length === 0 && this.pending === 0 &&
        !this.overlay && !this.banner && !this.adShowing && !this.pressedBtn && this.toasts.list.length === 0 && this.shake === 0;
    }

    // Statik katman: arka plan + paneller. Sadece ekran boyutu, kalite veya tema değişince yeniden çizilir.
    ensureStatic() {
      const L = this.L, st = this.app.stage;
      const key = `${L.w}x${L.h}@${st.dpr}:${this.theme.name}:${Math.round(L.table.y)}:${Math.round(L.table.h)}:${L.landscape}`;
      if (key === this.staticKey) return;
      const g = st.beginStatic();
      if (!g) return;
      this.staticKey = key;
      PK.Art.paintBackground(g, L, this.theme);
      if (L.landscape) {
        UI.panel(g, L.leftPanel, { realShadow: true });
        UI.panel(g, L.rightPanel, { realShadow: true });
      } else {
        UI.panel(g, L.topBar, { radius: L.topBar.h / 2, realShadow: true });
        UI.panel(g, L.bottomBar, { radius: Math.min(28, L.bottomBar.h * 0.3), realShadow: true });
      }
    }

    draw(ctx) {
      const L = this.L;
      const hasStatic = !!this.app.stage.bgCtx;
      if (hasStatic) this.ensureStatic();
      else PK.Art.paintBackground(ctx, L, this.theme);   // yedek: tek tuval
      if (PK.Quality.level > 0) this.drawAmbient(ctx);

      ctx.save();
      if (this.shake > 0) { const s = this.shake * 8; ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s); }
      this.drawTrucks(ctx);
      this.drawSlots(ctx);
      this.drawColumns(ctx);
      this.drawFlying(ctx);
      this.drawHint(ctx);
      ctx.restore();

      this.drawHUD(ctx);
      this.particles.draw(ctx);
      if (this.banner && !this.overlay) this.drawBanner(ctx);
      if (this.overlay) this.overlay.draw(ctx, L, this.time);
      if (this.adShowing) this.drawAd(ctx);
      this.toasts.draw(ctx, L.w, L.landscape ? L.pad + 10 : L.topBar.y + L.topBar.h + 10);
    }

    // Temaya göre havada süzülen efektler: toz, kabarcık, kar, ateş böceği, yaprak, kum
    drawAmbient(ctx) {
      const t = this.time * 0.001, L = this.L, kind = this.theme ? this.theme.ambient : 'dust';
      const N = Math.round((kind === 'snow' ? 40 : kind === 'firefly' ? 26 : 20) * (PK.Quality.level >= 2 ? 1 : 0.5));
      const glow = kind === 'firefly' ? PK.Art.glow(9, 'rgba(255,240,150,1)') : null;
      ctx.save();
      for (let i = 0; i < N; i++) {
        const sx = (i * 197.3) % L.w, sy = (i * 131.7) % L.h, sp = (i % 4) + 1;
        let x, y;
        if (kind === 'snow' || kind === 'petal' || kind === 'sand') {
          const fall = kind === 'sand' ? 4 : 18 * sp;
          const drift = kind === 'sand' ? 40 * sp : 10;
          x = (sx + Math.sin(t * 0.8 + i) * 24 + t * drift + L.w * 10) % L.w;
          y = (sy + t * fall) % L.h;
        } else {
          x = (sx + Math.sin(t * 0.3 + i) * 30 + t * 8 * ((i % 3) + 1)) % L.w;
          y = (sy - t * 12 * sp + L.h * 10) % L.h;
        }
        const tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.7);
        switch (kind) {
          case 'snow':
            ctx.globalAlpha = 0.85; ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
            break;
          case 'firefly': {
            ctx.globalAlpha = 0.25 + 0.75 * tw;
            ctx.drawImage(glow, x - 9, y - 9, 18, 18);
            break;
          }
          case 'petal':
            ctx.globalAlpha = 0.8; ctx.fillStyle = i % 2 ? '#FFB3CF' : '#FFFFFF';
            ctx.save(); ctx.translate(x, y); ctx.rotate(t * 1.5 + i);
            ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
            break;
          case 'bubble':
            ctx.globalAlpha = 0.45; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(x, y, 3 + (i % 4) * 1.5, 0, Math.PI * 2); ctx.stroke();
            break;
          case 'sand':
            ctx.globalAlpha = 0.4; ctx.fillStyle = '#FFF1D0';
            ctx.beginPath(); ctx.arc(x, y, 1.2 + (i % 3) * 0.6, 0, Math.PI * 2); ctx.fill();
            break;
          default:
            ctx.globalAlpha = 0.25 + 0.2 * tw; ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.arc(x, y, 2 + (i % 4), 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    drawBanner(ctx) {
      const b = this.banner, L = this.L;
      const inK = Math.min(1, b.t / 350), outK = Math.min(1, (b.life - b.t) / 400);
      const k = Math.min(inK, outK);
      const w = Math.min(L.w * 0.86, 460), h = 96;
      const cx = L.region.x + L.region.w / 2, cy = L.slotRow.y + L.slotRow.h / 2 + (1 - PK.Utils.Ease.outBack(inK)) * -40;
      ctx.save();
      ctx.globalAlpha = Math.max(0, k);
      UI.panel(ctx, { x: cx - w / 2, y: cy - h / 2, w, h }, { fill: 'rgba(255,255,255,0.94)', radius: 24, shadowBlur: 24 });
      PK.Utils.roundRectPath(ctx, cx - w / 2, cy - h / 2, w, 8, 4);
      ctx.fillStyle = b.color; ctx.fill();
      UI.text(ctx, b.title, cx, cy - 12, { size: 30, color: '#FFFFFF', stroke: b.color, strokeWidth: 7, weight: 700, maxWidth: w * 0.9 });
      UI.text(ctx, b.sub, cx, cy + 24, { size: 17, color: '#6A4A7C', weight: 600, maxWidth: w * 0.9 });
      ctx.restore();
    }

    drawTrucks(ctx) {
      const L = this.L;
      const order = this.vTrucks.filter(t => t.state !== 'gone' && t.alpha > 0.01).sort((a, b) => b.index - a.index);
      for (const tr of order) {
        const hideColor = this.level.mystery && tr.index > this.vActive;
        PK.Art.drawTruck(ctx, hideColor ? -1 : tr.color, tr.x, tr.y, L.truckW * tr.scale, L.truckH * tr.scale, tr.cargo, { bounce: tr.bounce, alpha: tr.alpha, baseW: L.truckW, baseH: L.truckH });
      }
      // Aktif kamyonun doluluk göstergesi
      const act = this.vTrucks[this.vActive];
      if (act && act.state === 'active') {
        const r = Math.max(5, L.truckH * 0.055), y = act.y - L.truckH * 0.5;
        const px = act.x + L.truckW * 0.16;
        PK.Utils.roundRectPath(ctx, px - r * 4.6, y - r * 1.7, r * 9.2, r * 3.4, r * 1.7);
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill();
        for (let k = 0; k < 3; k++) {
          const x = px + (k - 1) * r * 3;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = k < act.cargo.length ? PK.CONFIG.COLORS[act.color].base : 'rgba(255,255,255,0.8)';
          ctx.fill();
          ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(90,50,100,0.35)'; ctx.stroke();
        }
      }
      // Kalan kamyon rozeti
      const left = this.board.trucks.length - this.vActive;
      if (left > 1 + L.truckQueue.length) {
        const q = L.truckQueue[L.truckQueue.length - 1];
        const x = q.x + L.truckW * L.queueScale * 0.5 + 6, y = q.y - L.truckH * 0.32;
        UI.text(ctx, '+' + (left - 1 - L.truckQueue.length), x, y, { size: Math.max(14, L.truckH * 0.18), color: '#FFFFFF', stroke: '#6A4A7C', weight: 700, align: 'left' });
      }
    }

    drawSlots(ctx) {
      const L = this.L, n = this.vSlots.length;
      for (let i = 0; i < n; i++) {
        const p = LO.slotPos(L, i, n);
        ctx.drawImage(PK.Art.slotSprite(L.slotSize, false), p.x - L.slotSize / 2, p.y - L.slotSize / 2, L.slotSize, L.slotSize);
        if (this.slotFlash > 0) {
          ctx.save(); ctx.globalAlpha = this.slotFlash * 0.5;
          PK.Utils.roundRectPath(ctx, p.x - L.slotSize / 2, p.y - L.slotSize / 2, L.slotSize, L.slotSize, L.slotSize * 0.2);
          ctx.fillStyle = '#EF5A4C'; ctx.fill(); ctx.restore();
        }
      }
      // Yuva doluluk uyarısı (son yuva kalınca)
      const used = this.vSlots.filter(Boolean).length;
      if (used === n - 1 && n > 0 && this.board.status === 'playing') {
        const p = LO.slotPos(L, n - 1, n);
        ctx.save(); ctx.globalAlpha = 0.35 + 0.25 * Math.sin(this.time * 0.008);
        ctx.strokeStyle = '#EF5A4C'; ctx.lineWidth = 3;
        PK.Utils.roundRectPath(ctx, p.x - L.slotSize / 2 + 2, p.y - L.slotSize / 2 + 2, L.slotSize - 4, L.slotSize - 4, L.slotSize * 0.2);
        ctx.stroke(); ctx.restore();
      }
      for (const id of this.vSlots) {
        if (!id) continue;
        const e = this.ents.get(id);
        if (e && !e.flying) this.drawEnt(ctx, e, 0.88);
      }
    }

    drawColumns(ctx) {
      const L = this.L;
      // Sütun zemin gölgeleri
      ctx.fillStyle = 'rgba(140,80,40,0.13)';
      for (let c = 0; c < this.vCols.length; c++) {
        const x = LO.columnCenterX(L, c);
        ctx.beginPath(); ctx.ellipse(x, L.colsBaseY + 2, L.boxW * 0.55, L.boxH * 0.12, 0, 0, Math.PI * 2); ctx.fill();
      }
      for (let c = 0; c < this.vCols.length; c++) {
        const col = this.vCols[c];
        for (let i = 0; i < col.length; i++) {
          const e = this.ents.get(col[i]);
          if (!e || e.flying) continue;
          const isTop = i === col.length - 1;
          const lift = isTop && this.hoverCol === c && this.board.status === 'playing' ? 6 : 0;
          this.drawEnt(ctx, e, 1, lift);
          if (lift) {
            ctx.save(); ctx.globalAlpha = 0.5;
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
            PK.Utils.roundRectPath(ctx, e.x - L.boxW / 2 - 3, e.y - L.boxH / 2 - lift - 3 + L.boxH * 0.2, L.boxW + 6, L.boxH * 0.8 + 6, L.boxW * 0.14);
            ctx.stroke(); ctx.restore();
          }
        }
      }
    }

    drawFlying(ctx) {
      for (const e of this.ents.values()) if (e.flying) this.drawEnt(ctx, e, 1);
    }

    drawEnt(ctx, e, scale = 1, lift = 0) {
      const L = this.L;
      const type = e.type === 'hidden' ? 'hidden' : e.ice > 0 ? 'ice' : 'normal';
      const k = e.k * scale;
      const w = L.boxW * k, h = L.boxH * k;
      // Ezilme efekti (sy) altı sabit kalsın diye y'yi kaydır
      const yOff = h * (1 - e.sy) * 0.5;
      const flags = e.lock ? 'L' + e.lock : e.key ? 'K' + e.key : '';
      PK.Art.drawBox(ctx, e.color, type, e.x + e.shakeX, e.y - lift + yOff, w, h, { sx: e.sx, sy: e.sy, rot: e.rot, alpha: e.alpha < 1 ? e.alpha : undefined, flags, baseW: L.boxW, baseH: L.boxH });
    }

    drawHint(ctx) {
      if (this.hintCol < 0 || this.board.status !== 'playing') return;
      const col = this.vCols[this.hintCol];
      if (!col || !col.length) return;
      const e = this.ents.get(col[col.length - 1]);
      if (!e) return;
      const L = this.L, t = this.time;
      const bob = Math.sin(t * 0.008) * 8;
      ctx.save();
      ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 0.008);
      ctx.strokeStyle = '#FFF6A0'; ctx.lineWidth = 4;
      PK.Utils.roundRectPath(ctx, e.x - L.boxW / 2 - 4, e.y - L.boxH / 2 + L.boxH * 0.18, L.boxW + 8, L.boxH * 0.86, L.boxW * 0.16);
      ctx.stroke();
      ctx.globalAlpha = 1;
      // Aşağıyı gösteren ok
      const ax = e.x, ay = e.y - L.boxH * 0.75 + bob;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#6A4A7C'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ax, ay + 16); ctx.lineTo(ax - 14, ay); ctx.lineTo(ax - 6, ay); ctx.lineTo(ax - 6, ay - 16);
      ctx.lineTo(ax + 6, ay - 16); ctx.lineTo(ax + 6, ay); ctx.lineTo(ax + 14, ay); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    drawHUD(ctx) {
      const L = this.L, s = this.save, t = this.time;
      const tier = this.level.tier;
      const tierLabel = tier === 'superHard' ? 'SÜPER ZOR' : tier === 'hard' ? 'ZOR' : null;
      const tierColor = tier === 'superHard' ? '#E5483A' : '#F07C1C';

      if (L.landscape) {
        const lp = L.leftPanel, rp = L.rightPanel;
        if (!this.app.stage.bgCtx) { UI.panel(ctx, lp); UI.panel(ctx, rp); }

        // Sol panel: logo, Pamuk, dükkân ilerlemesi
        const ts = Math.min(lp.w * 0.17, 40);
        UI.text(ctx, 'Pati Kargo', lp.x + lp.w / 2, lp.y + ts * 1.1, { size: ts, color: '#FFFFFF', stroke: '#8E4E9E', strokeWidth: ts * 0.22, weight: 700, shadow: 'rgba(120,50,110,0.35)' });
        const catS = Math.min(lp.w * 0.78, lp.h * 0.34);
        const catY = lp.y + ts * 2.2 + catS * 0.5;
        PK.Art.drawCat(ctx, lp.x + lp.w / 2, catY, catS, t, { mood: this.catMood });
        UI.text(ctx, PK.CONFIG.SHOP.cats[0], lp.x + lp.w / 2, catY + catS * 0.58, { size: Math.min(20, lp.w * 0.09), color: '#6A4A7C' });

        const info = PK.Economy.shopInfo(s);
        let y = catY + catS * 0.75;
        UI.counter(ctx, 'star', s.stars, lp.x + (lp.w - Math.min(44, lp.w * 0.2) * 2.9) / 2, y, Math.min(44, lp.w * 0.2));
        y += Math.min(44, lp.w * 0.2) + 16;
        const fs = Math.min(17, lp.w * 0.075);
        UI.text(ctx, info.done ? 'Dükkân tamamlandı!' : `${info.roomName}  ${info.itemIndex}/${info.itemsInRoom}`, lp.x + lp.w / 2, y, { size: fs, color: '#6A4A7C' });
        y += fs * 1.1;
        UI.progressBar(ctx, lp.x + lp.w * 0.12, y, lp.w * 0.76, Math.max(10, fs * 0.7), info.done ? 1 : info.itemIndex / info.itemsInRoom);
        y += fs * 1.8;
        UI.text(ctx, `Kediler ${info.cats}/${PK.CONFIG.SHOP.cats.length}`, lp.x + lp.w / 2, y, { size: fs * 0.9, color: '#8A6E99', weight: 500 });
        y += fs * 1.6;
        const bh = 64;
        if (this.btn.shop.y - y > bh + 10) this.drawBubble(ctx, this.bubbleText(), lp.x + lp.w * 0.08, y, lp.w * 0.84, bh, true);

        // Sağ panel: altın, seviye, kamyon sayısı
        const ch = Math.min(46, rp.w * 0.24);
        UI.counter(ctx, 'coin', s.coins, rp.x + (rp.w - ch * 2.9) / 2, rp.y + 18, ch);
        const ls = Math.min(30, rp.w * 0.16);
        UI.text(ctx, `Seviye ${this.levelNum}`, rp.x + rp.w / 2, rp.y + 18 + ch + ls * 1.1, { size: ls, color: '#FFFFFF', stroke: '#8E4E9E', strokeWidth: ls * 0.2, weight: 700 });
        let ty = rp.y + 18 + ch + ls * 2.1;
        if (tierLabel) { this.drawTag(ctx, tierLabel, rp.x + rp.w / 2, ty, tierColor, ls * 0.55); ty += ls * 0.95; }
        UI.text(ctx, `Kalan kamyon: ${this.board.trucks.length - this.board.truckIndex}`, rp.x + rp.w / 2, ty + 4, { size: Math.min(16, rp.w * 0.085), color: '#6A4A7C', weight: 500 });
        UI.text(ctx, `Bölüm ${this.chapter} · ${this.theme.name}`, rp.x + rp.w / 2, ty + 26, { size: Math.min(14, rp.w * 0.075), color: '#8A6E99', weight: 500, maxWidth: rp.w * 0.9 });
      } else {
        const tb = L.topBar, bb = L.bottomBar;
        if (!this.app.stage.bgCtx) {
          UI.panel(ctx, tb, { radius: tb.h / 2 });
          UI.panel(ctx, bb, { radius: Math.min(28, bb.h * 0.3) });
        }
        const ls = Math.min(26, tb.h * 0.42);
        UI.text(ctx, `Seviye ${this.levelNum}`, tb.x + tb.w * 0.47, tb.y + tb.h * (tierLabel ? 0.38 : 0.52), { size: ls, color: '#FFFFFF', stroke: '#8E4E9E', strokeWidth: ls * 0.2, weight: 700 });
        if (tierLabel) this.drawTag(ctx, tierLabel, tb.x + tb.w * 0.47, tb.y + tb.h * 0.76, tierColor, ls * 0.48);
        const ch = tb.h * 0.62;
        UI.counter(ctx, 'coin', s.coins, tb.x + tb.w - ch * 2.9 - 8, tb.y + (tb.h - ch) / 2, ch);
        if (L.catArea) {
          const ca = L.catArea, cs = ca.h * 0.92;
          PK.Art.drawCat(ctx, ca.x + cs * 0.55, ca.y + ca.h * 0.5, cs, t, { mood: this.catMood });
          this.drawBubble(ctx, this.bubbleText(), ca.x + cs * 1.1, ca.y + ca.h * 0.18, ca.w - cs * 1.15, ca.h * 0.5);
        }
      }
      for (const b of this.buttons) b.draw(ctx, t);
    }

    // Pamuk'un konuşma balonundaki mesaj
    bubbleText() {
      const tips = {
        1: 'Kamyonla aynı renkteki koliye dokun!',
        2: 'Uymayan koli yuvada bekler.',
        3: 'Yuvalar dolarsa sıkışırsın, dikkat!'
      };
      if (tips[this.levelNum] && this.board.moves < 6) return tips[this.levelNum];
      if (this.level.intro && this.board.moves < 8) return PK.LevelGenerator.mechanicInfo(this.level.intro).tip;
      const n = this.vSlots.length, used = this.vSlots.filter(Boolean).length;
      if (this.board.status === 'playing' && used >= n - 1) return 'Dikkat, yuvalar doluyor!';
      if (this.catMood === 'happy') return 'Harika gidiyorsun!';
      return `Kalan kamyon: ${this.board.trucks.length - this.board.truckIndex}`;
    }

    drawBubble(ctx, msg, x, y, w, h, tailUp) {
      ctx.save();
      PK.Utils.roundRectPath(ctx, x, y + 3, w, h, Math.min(18, h * 0.4));
      ctx.fillStyle = 'rgba(110,50,90,0.12)'; ctx.fill();
      PK.Utils.roundRectPath(ctx, x, y, w, h, Math.min(18, h * 0.4));
      ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.beginPath();
      if (tailUp) { ctx.moveTo(x + w * 0.42, y + 1); ctx.lineTo(x + w * 0.5, y - 10); ctx.lineTo(x + w * 0.58, y + 1); }
      else { ctx.moveTo(x + 1, y + h * 0.35); ctx.lineTo(x - 12, y + h * 0.55); ctx.lineTo(x + 1, y + h * 0.65); }
      ctx.closePath(); ctx.fill();
      ctx.restore();
      UI.text(ctx, msg, x + w / 2, y + h / 2 + 1, { size: Math.min(18, h * 0.32), color: '#6A4A7C', weight: 600, maxWidth: w * 0.9 });
    }

    drawTag(ctx, label, cx, cy, color, size) {
      ctx.font = `700 ${Math.round(size)}px ${PK.CONFIG.FONT}`;
      const w = ctx.measureText(label).width + size * 1.4, h = size * 1.6;
      PK.Utils.roundRectPath(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
      ctx.fillStyle = color; ctx.fill();
      UI.text(ctx, label, cx, cy + 1, { size, color: '#FFFFFF', weight: 700 });
    }

    drawAd(ctx) {
      const L = this.L, a = this.adShowing;
      ctx.save();
      ctx.fillStyle = 'rgba(25,15,35,0.88)'; ctx.fillRect(0, 0, L.w, L.h);
      UI.text(ctx, a.kind === 'rewarded' ? 'ÖDÜLLÜ TEST REKLAMI' : 'TEST REKLAMI', L.w / 2, L.h * 0.42, { size: 30, color: '#FFFFFF', weight: 700 });
      UI.text(ctx, 'Gerçek reklam burada gösterilecek (ads.js)', L.w / 2, L.h * 0.42 + 40, { size: 16, color: '#CDB8DA', weight: 500 });
      UI.progressBar(ctx, L.w / 2 - 120, L.h * 0.42 + 70, 240, 12, clamp(a.t / 1500, 0, 1), '#F6C33B');
      ctx.restore();
    }
  }

  PK.GameScene = GameScene;
})(globalThis.PK = globalThis.PK || {});
