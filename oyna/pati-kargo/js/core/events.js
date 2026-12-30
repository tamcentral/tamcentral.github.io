/*
 * Olay yolu (EventBus): sistemler birbirini doğrudan çağırmadan haberleşir.
 * Örnek: PK.Events.on('level:won', fn); PK.Events.emit('level:won', { level: 5 });
 */
(function (PK) {
  'use strict';

  class EventBus {
    constructor() { this.handlers = new Map(); }
    on(name, fn) {
      if (!this.handlers.has(name)) this.handlers.set(name, new Set());
      this.handlers.get(name).add(fn);
      return () => this.off(name, fn);
    }
    off(name, fn) { const s = this.handlers.get(name); if (s) s.delete(fn); }
    emit(name, data) {
      const s = this.handlers.get(name);
      if (!s) return;
      for (const fn of [...s]) {
        try { fn(data); } catch (e) { console.error('[Events]', name, e); }
      }
    }
  }

  PK.EventBus = EventBus;
  PK.Events = new EventBus();
})(globalThis.PK = globalThis.PK || {});
