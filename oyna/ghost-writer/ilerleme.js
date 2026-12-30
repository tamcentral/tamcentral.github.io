/* =====================================================================================
 *  ilerleme.js — GHOST-WRITER // NUR-01 kalıcı ilerleme
 *  - Veri çipi cüzdanı (her bölümde en iyi toplanan çip sayısı birikir)
 *  - Yükseltmeler (çiple satın alınır, kalıcıdır)
 *  - Başarımlar + ekranda açılma bildirimi
 *  Tüm veri tarayıcının localStorage'ında 'nur01_progress' anahtarında tutulur.
 * ===================================================================================== */
(function (global) {
  'use strict';
  var KEY = 'nur01_progress';
  var data = { best: {}, spent: 0, upg: {}, ach: {}, stats: { takedowns: 0, decoys: 0, levels: 0 }, time: {}, ghost: {} };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') {
      data.best = saved.best || {}; data.spent = saved.spent || 0; data.upg = saved.upg || {};
      data.ach = saved.ach || {}; data.stats = Object.assign(data.stats, saved.stats || {});
      data.time = saved.time || {}; data.ghost = saved.ghost || {};
    }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }

  // Yetenek ağacı: 3 dal, her dalda 3 basamak. Bir basamağı almak için dalın önceki basamağından en az 1 seviye gerekir.
  var UPGRADES = [
    { id: 'sessiz', branch: 'gizlilik', tier: 1, name: 'SESSİZ ADIMLAR', desc: 'Ayak seslerin seviye başına %15 daha az uzağa yayılır.', cost: [6, 12] },
    { id: 'yem', branch: 'gizlilik', tier: 2, req: 'sessiz', name: 'EK DİKKAT DAĞITICI', desc: 'Her bölüme seviye başına +1 yemle başla.', cost: [6, 12] },
    { id: 'kayma', branch: 'gizlilik', tier: 3, req: 'yem', name: 'SESSİZ KAYMA', desc: 'Kasanın üstünden kayarken çıkan ses seviye başına %30 azalır.', cost: [8, 14] },
    { id: 'tamir', branch: 'teknik', tier: 1, name: 'HIZLI TAMİR', desc: 'Jeneratörleri seviye başına %25 daha hızlı tamir et.', cost: [4, 8] },
    { id: 'emp', branch: 'teknik', tier: 2, req: 'tamir', name: 'GÜÇLÜ EMP', desc: 'EMP menzili ve dronelerin kapalı kalma süresi artar.', cost: [5, 10] },
    { id: 'holo', branch: 'teknik', tier: 3, req: 'emp', name: 'EK HOLOGRAM', desc: 'Her güverteye seviye başına +1 hologramla başla.', cost: [9, 16] },
    { id: 'dayanik', branch: 'hareket', tier: 1, name: 'ENERJİ', desc: 'Koşarken daha az yorul, daha hızlı toparlan.', cost: [5, 10] },
    { id: 'dash', branch: 'hareket', tier: 2, req: 'dayanik', name: 'HIZLI ATILMA', desc: 'Dash bekleme süresi seviye başına %20 kısalır.', cost: [5, 10] },
    { id: 'cevik', branch: 'hareket', tier: 3, req: 'dash', name: 'ÇEVİK KAYMA', desc: 'Kasanın üstünden seviye başına %20 daha hızlı kayarsın.', cost: [7, 12] }
  ];
  var ACHS = [
    { id: 'ilk', name: 'İlk Sızma', desc: '1. güverteyi tamamla.' },
    { id: 'yildiz', name: 'Yıldız Avcısı', desc: 'Güverte görevlerinden toplam 30 yıldız topla.' },
    { id: 'hayalet', name: 'Hayalet', desc: 'Bir güverteyi hiç alarm vermeden bitir.' },
    { id: 'avci', name: 'Veri Avcısı', desc: 'Bir güvertede 3 veri çipinin hepsini topla.' },
    { id: 'golge', name: 'Gölge Ustası', desc: 'Bir güvertede S rütbesi al.' },
    { id: 'sessizel', name: 'Sessiz El', desc: 'Toplam 10 droneyi arkadan etkisiz bırak.' },
    { id: 'lazer', name: 'Lazer Dansçısı', desc: 'Lazerli bir güverteyi lazer alarmı olmadan bitir.' },
    { id: 'kart', name: 'Anahtar Taşıyıcı', desc: 'İlk kartlı kapıyı aç.' },
    { id: 'kisadevre', name: 'Kısa Devre', desc: 'Tek EMP ile 3 droneyi devre dışı bırak.' },
    { id: 'istihkam', name: 'İstihkamcı', desc: '5 mayın sök.' },
    { id: 'illuzyon', name: 'İllüzyonist', desc: 'Hologramla 5 droneyi şaşırt.' },
    { id: 'parkur', name: 'Parkurcu', desc: 'Toplam 10 kez kasanın üstünden kay.' },
    { id: 'yemci', name: 'Ses Ustası', desc: 'Toplam 20 dikkat dağıtıcı fırlat.' },
    { id: 'g10', name: 'Onuncu Güverte', desc: '10. güverteyi tamamla.' },
    { id: 'g50', name: 'Yarı Yol', desc: '50. güverteyi tamamla.' },
    { id: 'g100', name: 'Yüzüncü Güverte', desc: '100. güverteyi tamamla.' },
    { id: 'g150', name: 'Çekirdeğin Kalbi', desc: '150. güverteyi tamamla.' },
    { id: 'gercekson', name: 'Gerçek Son', desc: 'Kaçış rotasını tamamla (165. güverte).' },
    { id: 'ekstrem', name: 'Ekstrem Ruh', desc: 'Ekstrem zorlukta bir güverte tamamla.' },
    { id: 'yukselt', name: 'Teknisyen', desc: 'İlk yükseltmeni satın al.' }
  ];

  function totalChips() { var t = 0; for (var k in data.best) t += data.best[k] || 0; return t; }
  // zorluk bonusu: zor modda kazanılan çipler daha değerli (KOLAY ×0,75 · ORTA ×1 · ZOR ×1,5 · EKSTREM ×2)
  function wallet() { return Math.max(0, totalChips() + Math.floor(data.bonus || 0) - data.spent); }
  function level(id) { return data.upg[id] || 0; }

  // ---- bildirim ----
  var toastBox = null;
  function toast(title, text) {
    if (!toastBox) {
      toastBox = document.createElement('div');
      toastBox.id = 'ach-toasts';
      toastBox.style.cssText = 'position:fixed;top:44px;right:18px;z-index:100;display:flex;flex-direction:column;gap:8px;pointer-events:none;';
      document.body.appendChild(toastBox);
    }
    var el = document.createElement('div');
    el.style.cssText = 'min-width:240px;max-width:320px;padding:9px 14px;background:rgba(20,16,0,0.92);border:1px solid #ffd400;border-left:4px solid #ffd400;' +
      'color:#fff3b0;font:12px "Courier New",monospace;letter-spacing:0.06em;box-shadow:0 0 18px rgba(255,212,0,0.35);transform:translateX(120%);transition:transform 0.35s ease, opacity 0.4s;';
    el.innerHTML = '<div style="color:#ffd400;font-weight:bold;letter-spacing:0.16em;font-size:11px">' + title + '</div><div style="margin-top:3px;font-size:13px">' + text + '</div>';
    toastBox.appendChild(el);
    requestAnimationFrame(function () { el.style.transform = 'translateX(0)'; });
    setTimeout(function () { el.style.opacity = '0'; el.style.transform = 'translateX(120%)'; }, 4200);
    setTimeout(function () { el.remove(); }, 4800);
  }
  function unlock(id) {
    if (data.ach[id]) return false;
    var a = ACHS.filter(function (x) { return x.id === id; })[0];
    if (!a) return false;
    data.ach[id] = Date.now();
    save();
    toast('★ BAŞARIM AÇILDI', a.name + ' — ' + a.desc);
    try { if (global.playSound) global.playSound('hack'); } catch (e) {}
    return true;
  }

  global.Progress = {
    UPGRADES: UPGRADES, ACHS: ACHS,
    wallet: wallet, totalChips: totalChips, level: level,
    unlocked: function (id) { return !!data.ach[id]; },
    levelInfo: function (idx) { var k = String(idx); return { chips: data.best[k] || 0, time: data.time[k] || 0, ghost: !!data.ghost[k] }; },
    achCount: function () { return Object.keys(data.ach).length; },
    stats: data.stats,
    // Bölüm bitince: en iyi çip sayısını kaydet, başarımları kontrol et
    levelDone: function (info) {
      var k = String(info.idx);
      var before = wallet();
      var gain = Math.max(0, info.chips - (data.best[k] || 0));
      if (gain > 0) data.bonus = (data.bonus || 0) + gain * ([-0.25, 0, 0.5, 1][info.diff] || 0);
      if ((data.best[k] || 0) < info.chips) data.best[k] = info.chips;
      var newRecord = false;
      if (info.time > 0 && (!data.time[k] || info.time < data.time[k])) { data.time[k] = Math.round(info.time * 10) / 10; newRecord = true; }
      if (info.detections === 0) data.ghost[k] = 1;   // hayalet madalyası: hiç görülmeden bitti
      data.stats.levels++;
      save();
      unlock('ilk');
      if (info.detections === 0) unlock('hayalet');
      if (info.chipTotal > 0 && info.chips >= info.chipTotal) unlock('avci');
      if (info.rank === 'S') unlock('golge');
      if (info.hadLasers && info.laserAlarms === 0) unlock('lazer');
      if (info.diff === 3) unlock('ekstrem');
      if (info.idx >= 9) unlock('g10');
      if (info.idx >= 49) unlock('g50');
      if (info.idx >= 99) unlock('g100');
      if (info.idx >= 149) unlock('g150');
      if (info.idx >= 164) unlock('gercekson');
      return { gained: wallet() - before, wallet: wallet(), newRecord: newRecord };
    },
    // Bölüm görevleri: ilk kez kazanılan her yıldız için +2 çip (kayıttan bağımsız, bir kez)
    starsDone: function (idx, mask) {
      data.stars = data.stars || {};
      var k = String(idx), had = data.stars[k] || 0, fresh = mask & ~had, n = 0;
      for (var i = 0; i < 3; i++) if (fresh & (1 << i)) n++;
      if (n) { data.stars[k] = had | mask; data.bonus = (data.bonus || 0) + n * 2; save(); }
      var tot = 0; Object.keys(data.stars).forEach(function (q) { for (var j = 0; j < 3; j++) if (data.stars[q] & (1 << j)) tot++; });
      if (tot >= 30) unlock('yildiz');
      return n * 2;
    },
    addStat: function (name, n) {
      data.stats[name] = (data.stats[name] || 0) + (n || 1);
      save();
      if (data.stats.takedowns >= 10) unlock('sessizel');
      if (data.stats.decoys >= 20) unlock('yemci');
    },
    unlock: unlock,
    buy: function (id) {
      var u = UPGRADES.filter(function (x) { return x.id === id; })[0];
      if (!u) return 'yok';
      var lv = level(id);
      if (lv >= u.cost.length) return 'max';
      if (u.req && level(u.req) < 1) return 'kilitli';
      var c = u.cost[lv];
      if (wallet() < c) return 'yetersiz';
      data.spent += c; data.upg[id] = lv + 1; save();
      unlock('yukselt');
      return 'ok';
    },
    // Dal tamamlama: daldaki 3 yetenek de en üst seviyedeyse ustalık bonusu
    BRANCHES: [
      { id: 'gizlilik', name: 'GİZLİLİK USTASI', desc: 'Droneler seni %10 daha yavaş fark eder.' },
      { id: 'teknik', name: 'TEKNİK USTASI', desc: 'EMP %25 daha çabuk yeniden dolar.' },
      { id: 'hareket', name: 'HAREKET USTASI', desc: 'Koşarken %15 daha az enerji harcarsın.' }
    ],
    branchDone: function (b) {
      var list = UPGRADES.filter(function (u) { return u.branch === b; });
      return list.length > 0 && list.every(function (u) { return level(u.id) >= u.cost.length; });
    },
    // Yetenekleri sıfırla: harcanan bütün çipler geri gelir
    resetUpgrades: function () {
      var back = 0;
      UPGRADES.forEach(function (u) { for (var i = 0; i < level(u.id); i++) back += u.cost[i]; });
      data.spent = Math.max(0, data.spent - back); data.upg = {}; save();
      return back;
    },
    reset: function () { data.time = {}; data.ghost = {}; data.best = {}; data.spent = 0; data.upg = {}; data.ach = {}; data.stats = { takedowns: 0, decoys: 0, levels: 0 }; save(); }
  };
})(window);
