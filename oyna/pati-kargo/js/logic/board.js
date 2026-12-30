/*
 * OYUN MANTIĞI (Board)
 * ---------------------------------------------------------------
 * Bu dosya ekrana hiçbir şey çizmez. Sadece kuralları uygular.
 * Böylece aynı mantık tarayıcıda, Node.js testlerinde ve ileride
 * telefonda (Capacitor) değişmeden çalışır.
 *
 * Durum:
 *   columns   : [[kutu, kutu, ...], ...]  -> her sütunun SON elemanı en üstteki kutu
 *   trucks    : [renk, renk, ...]         -> kamyon sırası
 *   truckIndex: aktif kamyonun sırası
 *   truckLoad : aktif kamyona yüklenen kutu sayısı
 *   slots     : [kutu|null, ...]          -> bekleme yuvaları
 *
 * Kutu: { id, color, type: 'normal' | 'hidden' | 'ice', ice: kalanBuzVuruşu,
 *         lockGroup: 0|1|2|3  (kilitli; aynı gruptaki anahtar sütundan çıkınca açılır),
 *         keyGroup:  0|1|2|3  (anahtar taşıyan koli) }
 *
 * tap(sütun) bir "olay listesi" döndürür. Çizim katmanı bu olayları
 * sırayla oynatarak animasyon yapar. Mantık anında biter, görüntü arkadan gelir.
 */
(function (PK) {
  'use strict';

  const clone = o => JSON.parse(JSON.stringify(o));

  class Board {
    constructor(level, opts = {}) {
      this.capacity = opts.capacity || (PK.CONFIG && PK.CONFIG.TRUCK_CAPACITY) || 3;
      this.maxSlots = opts.maxSlots || (PK.CONFIG && PK.CONFIG.MAX_SLOTS) || 7;
      this.columns = clone(level.columns);
      this.trucks = level.trucks.slice();
      this.truckIndex = 0;
      this.truckLoad = 0;
      this.slotCount = level.slotCount;
      this.slots = new Array(level.slotCount).fill(null);
      this.moves = 0;
      this.status = 'playing';
      this.history = [];
      // En üstteki gizli kutular baştan açılır
      for (const c of this.columns) this._revealTop(c);
    }

    // ---------- Okuma yardımcıları ----------
    get activeColor() { return this.truckIndex < this.trucks.length ? this.trucks[this.truckIndex] : -1; }
    get trucksLeft() { return this.trucks.length - this.truckIndex; }
    top(col) { const c = this.columns[col]; return c && c.length ? c[c.length - 1] : null; }
    freeSlotIndex() { return this.slots.indexOf(null); }
    slotsUsed() { return this.slots.filter(Boolean).length; }
    boxesLeft() { return this.columns.reduce((s, c) => s + c.length, 0) + this.slotsUsed(); }

    // ---------- Ana hamle ----------
    tap(col) {
      if (this.status !== 'playing') return { ok: false, reason: 'notPlaying', events: [] };
      const column = this.columns[col];
      if (!column || column.length === 0) return { ok: false, reason: 'empty', events: [] };

      const box = column[column.length - 1];
      const events = [];

      // Kilitli koli: anahtarı alınmadan dokunulamaz
      if (box.lockGroup) {
        return { ok: false, reason: 'locked', events: [{ type: 'locked', col, boxId: box.id, group: box.lockGroup }] };
      }

      // Buzlu kutu: önce buzu kır (kutu yerinden oynamaz)
      if (box.type === 'ice' && box.ice > 0) {
        this._pushHistory();
        box.ice -= 1;
        if (box.ice <= 0) box.type = 'normal';
        this.moves++;
        events.push({ type: 'iceCrack', col, boxId: box.id, remaining: box.ice });
        this._checkEnd(events);
        return { ok: true, events };
      }

      const matches = box.color === this.activeColor && this.truckLoad < this.capacity;
      const free = this.freeSlotIndex();
      if (!matches && free === -1) {
        return { ok: false, reason: 'slotsFull', events: [{ type: 'blocked', col, boxId: box.id }] };
      }

      this._pushHistory();
      column.pop();
      this.moves++;

      if (matches) {
        this._loadIntoTruck(box, { kind: 'column', col }, events);
      } else {
        this.slots[free] = box;
        events.push({ type: 'toSlot', boxId: box.id, from: { kind: 'column', col }, slot: free });
      }

      // Anahtarlı koli sütundan çıktı: aynı gruptaki kilitler açılır
      if (box.keyGroup) this._unlockGroup(box, events);

      const revealed = this._revealTop(column);
      if (revealed) events.push({ type: 'reveal', col, boxId: revealed.id });

      this._checkEnd(events);
      return { ok: true, events };
    }

    // ---------- Güçlendiriciler ----------
    canUndo() { return this.history.length > 0; }
    undo() {
      if (!this.history.length) return false;
      this._restore(this.history.pop());
      return true;
    }

    addSlot() {
      if (this.slotCount >= this.maxSlots) return false;
      this.slotCount++;
      this.slots.push(null);
      if (this.status === 'lost') this.status = 'playing';
      return true;
    }

    shuffle(rng) {
      const heights = this.columns.map(c => c.length);
      const all = [].concat(...this.columns);
      if (all.length < 2) return false;
      this._pushHistory();
      rng.shuffle(all);
      let k = 0;
      this.columns = heights.map(h => all.slice(k, (k += h)));
      for (const c of this.columns) this._revealTop(c);
      // Karıştırma sonrası anahtar kilidin altına düşebilir: güvenli olsun diye tüm kilitler açılır
      for (const b of all) { b.lockGroup = 0; b.keyGroup = 0; }
      if (this.status === 'lost' && !this._isStuck()) this.status = 'playing';
      return true;
    }

    // ---------- Kayıt / kopya ----------
    serialize() {
      return clone({
        columns: this.columns, trucks: this.trucks, truckIndex: this.truckIndex,
        truckLoad: this.truckLoad, slotCount: this.slotCount, slots: this.slots,
        moves: this.moves, status: this.status
      });
    }
    static fromState(s) {
      const b = new Board({ columns: [], trucks: s.trucks, slotCount: s.slotCount });
      b._restore(clone(s));
      return b;
    }
    // Çözücü için kısa durum anahtarı (yuva sırası önemsiz)
    key() {
      const cols = this.columns.map(c => c.map(b => b.color + (b.ice > 0 ? 'i' : '') + (b.lockGroup ? 'L' + b.lockGroup : '') + (b.keyGroup ? 'K' + b.keyGroup : '')).join(',')).join('|');
      const sl = this.slots.filter(Boolean).map(b => b.color).sort().join(',');
      return `${this.truckIndex}:${this.truckLoad}:${this.slotCount}#${cols}#${sl}`;
    }

    // ---------- İç işler ----------
    _loadIntoTruck(box, from, events) {
      this.truckLoad++;
      events.push({ type: 'toTruck', boxId: box.id, from, truckIndex: this.truckIndex, loadIndex: this.truckLoad - 1 });
      this._departCascade(events);
    }

    // Kamyon dolunca gider, yenisi gelir ve yuvadaki uygun kutuları otomatik alır.
    // Yeni kamyon da dolarsa zincirleme devam eder.
    _departCascade(events) {
      while (this.truckLoad >= this.capacity) {
        events.push({ type: 'truckDepart', truckIndex: this.truckIndex, color: this.trucks[this.truckIndex] });
        this.truckIndex++;
        this.truckLoad = 0;
        if (this.truckIndex >= this.trucks.length) return;
        events.push({ type: 'truckArrive', truckIndex: this.truckIndex, color: this.activeColor });

        let moved = false;
        for (let i = 0; i < this.slots.length && this.truckLoad < this.capacity; i++) {
          const b = this.slots[i];
          if (b && b.color === this.activeColor) {
            this.slots[i] = null;
            this.truckLoad++;
            moved = true;
            events.push({ type: 'toTruck', boxId: b.id, from: { kind: 'slot', slot: i }, truckIndex: this.truckIndex, loadIndex: this.truckLoad - 1 });
          }
        }
        if (moved) this._compactSlots(events);
      }
    }

    _compactSlots(events) {
      const boxes = this.slots.filter(Boolean);
      this.slots = boxes.concat(new Array(this.slotCount - boxes.length).fill(null));
      events.push({ type: 'slotsCompact', order: this.slots.map(b => (b ? b.id : null)) });
    }

    _unlockGroup(keyBox, events) {
      const g = keyBox.keyGroup;
      keyBox.keyGroup = 0;
      const ids = [];
      for (const c of this.columns) for (const b of c) if (b.lockGroup === g) { b.lockGroup = 0; ids.push(b.id); }
      events.push({ type: 'unlock', group: g, keyId: keyBox.id, boxIds: ids });
    }

    _revealTop(column) {
      const t = column[column.length - 1];
      if (t && t.type === 'hidden') { t.type = 'normal'; return t; }
      return null;
    }

    // Yapılabilecek hiçbir faydalı hamle yoksa sıkışılmıştır
    _isStuck() {
      if (this.truckIndex >= this.trucks.length) return false;
      const tops = this.columns.filter(c => c.length).map(c => c[c.length - 1]);
      if (!tops.length) return true; // teorik olarak olmamalı, güvenlik için
      const free = this.freeSlotIndex() !== -1;
      const a = this.activeColor;
      return !tops.some(t => !t.lockGroup && (free || t.color === a));
    }

    _checkEnd(events) {
      if (this.truckIndex >= this.trucks.length) {
        this.status = 'won';
        events.push({ type: 'win' });
      } else if (this._isStuck()) {
        this.status = 'lost';
        events.push({ type: 'lose' });
      }
    }

    _pushHistory() {
      this.history.push(this.serialize());
      if (this.history.length > 60) this.history.shift();
    }

    _restore(s) {
      this.columns = s.columns; this.trucks = s.trucks; this.truckIndex = s.truckIndex;
      this.truckLoad = s.truckLoad; this.slotCount = s.slotCount; this.slots = s.slots;
      this.moves = s.moves; this.status = s.status === 'won' ? 'won' : 'playing';
      if (s.status === 'lost') this.status = this._isStuck() ? 'lost' : 'playing';
    }

    // Seviye verisinin tutarlı olup olmadığını kontrol eder
    static validate(level, capacity = 3) {
      const counts = {};
      for (const c of level.columns) for (const b of c) counts[b.color] = (counts[b.color] || 0) + 1;
      const need = {};
      for (const t of level.trucks) need[t] = (need[t] || 0) + capacity;
      const keys = new Set([...Object.keys(counts), ...Object.keys(need)]);
      for (const k of keys) if ((counts[k] || 0) !== (need[k] || 0)) return { ok: false, color: k, have: counts[k] || 0, need: need[k] || 0 };
      return { ok: true };
    }
  }

  PK.Board = Board;
})(globalThis.PK = globalThis.PK || {});
