/*
 * Kayıt sistemi: oyuncunun ilerlemesini tarayıcı hafızasına (localStorage) yazar.
 * localStorage kullanılamazsa (gizli sekme vb.) hafızada tutar, oyun çökmez.
 */
(function (PK) {
  'use strict';

  const memory = {};

  function safeGet(key) {
    try { return globalThis.localStorage ? localStorage.getItem(key) : memory[key] || null; }
    catch (e) { return memory[key] || null; }
  }
  function safeSet(key, value) {
    try { if (globalThis.localStorage) { localStorage.setItem(key, value); return; } }
    catch (e) { /* hafızaya düş */ }
    memory[key] = value;
  }

  // Eksik alanları varsayılanlarla tamamlar (yeni sürümde yeni alan eklenirse eski kayıt bozulmaz)
  function mergeDefaults(data, defaults) {
    const out = Array.isArray(defaults) ? [] : {};
    for (const k of Object.keys(defaults)) {
      const d = defaults[k];
      const v = data ? data[k] : undefined;
      if (d && typeof d === 'object' && !Array.isArray(d)) out[k] = mergeDefaults(v || {}, d);
      else out[k] = v === undefined ? d : v;
    }
    return out;
  }

  PK.Storage = {
    load(key, defaults) {
      const raw = safeGet(key);
      if (!raw) return PK.Utils.deepClone(defaults);
      try { return mergeDefaults(JSON.parse(raw), defaults); }
      catch (e) { console.warn('[Storage] Kayıt okunamadı, sıfırlanıyor.', e); return PK.Utils.deepClone(defaults); }
    },
    save(key, data) { safeSet(key, JSON.stringify(data)); },
    clear(key) { try { localStorage.removeItem(key); } catch (e) { delete memory[key]; } }
  };
})(globalThis.PK = globalThis.PK || {});
