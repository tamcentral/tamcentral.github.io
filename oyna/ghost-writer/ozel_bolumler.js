/* =====================================================================
   GHOST-WRITER // NUR-01 — Elle tasarlanmış özel bölümler
   ---------------------------------------------------------------------
   Her bölgenin önemli noktasında kodla üretilmeyen, özel düzenlenmiş bir harita:
     10 Kriyo Kubbesi · 20 Pompa Dairesi · 25 Büyük Sera · 40 Yükleme Rıhtımı
     50 Sunucu Salonu · 60 Reaktör Salonu · 70 Anten Dizisi · 75 Kovan Yuvası
     90 Komuta Köprüsü · 99 Çekirdeğe Giden Koridor
     2. paket: 15 Soğutma Hattı · 30 Tohum Bankası · 35 Soğuk Depo · 45 Veri Kasası
     55 Soğutma Kuleleri · 65 Sinyal Kulesi · 80 Karantina Koğuşu · 85 Subay Yatakhanesi
     95 Çekirdek Arşivi · 100 AXIOM Çekirdeği
   Haritalar küçük bir çizim diliyle kurulur (oda, elips, çizgi). Karo kodları:
     0 duvar · 1 zemin · 2 başlangıç · 3 çıkış · 4 jeneratör · 5 fan
     6 zemin deseni · 7 alçak tünel · 8 alçak siper · 9 lazer
   Zorluk arttıkça (diff 0..3) ek düşmanlar devreye girer (minDiff).
   Çıktı biçimi harita_uretici.js'teki attempt() ile aynıdır.
   ===================================================================== */
(function (global) {
  'use strict';

  function Map2(W, H) {
    var g = [];
    for (var z = 0; z < H; z++) { var r = []; for (var x = 0; x < W; x++) r.push(0); g.push(r); }
    var m = {
      W: W, H: H, g: g, en: [], chips: [], doors: [], keys: [], dark: [], name: '',
      inb: function (x, z) { return x > 0 && z > 0 && x < W - 1 && z < H - 1; },
      set: function (x, z, v) { if (m.inb(x, z)) g[z][x] = v; return m; },
      get: function (x, z) { return (g[z] && g[z][x] !== undefined) ? g[z][x] : 0; },
      rect: function (x, z, w, h, v) { v = v === undefined ? 1 : v; for (var zz = z; zz < z + h; zz++) for (var xx = x; xx < x + w; xx++) m.set(xx, zz, v); return m; },
      ell: function (cx, cz, rx, rz, v) {
        v = v === undefined ? 1 : v;
        for (var zz = 0; zz < H; zz++) for (var xx = 0; xx < W; xx++) {
          var dx = (xx + 0.5 - (cx + 0.5)) / rx, dz = (zz + 0.5 - (cz + 0.5)) / rz;
          if (dx * dx + dz * dz <= 1) m.set(xx, zz, v);
        }
        return m;
      },
      ring: function (cx, cz, rx, rz, t, v) {   // elips kuşağı (kalınlık t)
        for (var zz = 0; zz < H; zz++) for (var xx = 0; xx < W; xx++) {
          var dx = (xx + 0.5 - (cx + 0.5)), dz = (zz + 0.5 - (cz + 0.5));
          var o = (dx * dx) / (rx * rx) + (dz * dz) / (rz * rz);
          var i = (dx * dx) / ((rx - t) * (rx - t)) + (dz * dz) / ((rz - t) * (rz - t));
          if (o <= 1 && i > 1) m.set(xx, zz, v);
        }
        return m;
      },
      h: function (x1, x2, z, v) { for (var x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) m.set(x, z, v === undefined ? 1 : v); return m; },
      v: function (x, z1, z2, v) { for (var z = Math.min(z1, z2); z <= Math.max(z1, z2); z++) m.set(x, z, v === undefined ? 1 : v); return m; },
      // düşman: tip, başlangıç, rota, en düşük zorluk
      e: function (type, x, z, route, minDiff) { m.en.push({ type: type, tx: x, ty: z, route: route || [], minDiff: minDiff || 0 }); return m; },
      cam: function (x, z, minDiff) { m.en.push({ type: 'camera', tx: x, ty: z, route: [], minDiff: minDiff || 0 }); return m; },
      chip: function (x, z) { m.chips.push({ x: x, z: z }); return m; },
      door: function (x, z) { m.set(x, z, 1); m.doors.push({ x: x, z: z }); return m; },
      key: function (x, z) { m.keys.push({ x: x, z: z }); return m; },
      darkRoom: function (x, z, w, h) { m.dark.push({ x: x, z: z, w: w, h: h }); return m; },
      pick: function (x, z) {   // (x,z)'ye en yakın boş zemin karesi
        for (var r = 0; r < 12; r++) for (var dz = -r; dz <= r; dz++) for (var dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
          var v = m.get(x + dx, z + dz); if (v === 1 || v === 6) return [x + dx, z + dz];
        }
        return [x, z];
      },
      at: function (x, z, v) { var p = m.pick(x, z); m.set(p[0], p[1], v); return p; },
      route: function (pts) { return pts.map(function (q) { return m.pick(q[0], q[1]); }); }
    };
    return m;
  }

  var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // ------------------------------------------------------------------
  // HARİTALAR
  // ------------------------------------------------------------------
  var BUILD = {};

  // 10 — KRİYO KUBBESİ: kapsül sıralı dev yuvarlak salon, ortada kriyo çekirdeği (patron)
  BUILD[10] = function () {
    var m = Map2(26, 17); m.name = 'KRİYO KUBBESİ';
    m.ell(13, 8, 7.4, 5.4);                 // kubbe
    m.rect(12, 7, 3, 3, 0);                 // ortadaki kriyo çekirdeği
    m.rect(1, 11, 4, 4); m.h(5, 7, 12);     // doğuş odası + kubbeye koridor
    m.rect(1, 2, 3, 3); m.v(2, 5, 6); m.h(2, 7, 6);   // jeneratör odası ve koridoru
    m.v(2, 7, 9, 7); m.set(2, 10, 1);       // jeneratör odasından doğuşa alçak tünel
    m.rect(21, 1, 3, 3); m.h(20, 22, 8); m.v(22, 5, 8); m.set(22, 4, 5);   // çıkış + fan
    [[8, 6], [18, 6], [8, 10], [18, 10], [11, 4], [15, 12]].forEach(function (c) { if (m.get(c[0], c[1])) m.set(c[0], c[1], 8); });   // kapsüller (siper)
    m.set(2, 13, 2); m.set(2, 3, 4); m.set(22, 2, 3);
    m.chip(1, 2).chip(13, 12).chip(19, 7);
    m.e('sentinel', 13, 4, [[10, 5], [16, 5], [16, 11], [10, 11]]);
    m.e('seeker', 8, 8, [[8, 7], [10, 9]]);
    m.e('scanner', 18, 8);
    m.e('seeker', 5, 6, [[4, 6], [6, 6]], 1);
    m.cam(13, 3, 2);
    m.e('seeker', 13, 12, [[11, 12], [16, 12]], 3);
    return m;
  };

  // 20 — POMPA DAİRESİ: boru blokları arasında labirent, boruların altından geçitler
  BUILD[20] = function () {
    var m = Map2(26, 17); m.name = 'POMPA DAİRESİ';
    m.rect(4, 3, 19, 11);
    [6, 10, 14, 18].forEach(function (bx) { [5, 9].forEach(function (bz) { m.rect(bx, bz, 2, 2, 0); }); });
    m.h(10, 11, 5, 7); m.h(14, 15, 10, 7);  // boru altı geçitleri
    m.rect(1, 1, 2, 3); m.set(3, 3, 5);     // çıkış odası + fan
    m.rect(1, 15, 4, 1); m.set(4, 14, 1);   // doğuş
    m.rect(23, 8, 2, 3);                    // jeneratör odası
    [[8, 12], [16, 3], [21, 11], [12, 8]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.set(1, 15, 2); m.set(24, 9, 4); m.set(1, 2, 3);
    m.chip(22, 13).chip(8, 3).chip(17, 11);
    m.e('sentinel', 21, 12, [[21, 12], [21, 4], [13, 4], [13, 12]]);
    m.e('seeker', 9, 8, [[4, 8], [16, 8]]);
    m.e('scanner', 22, 7);
    m.e('seeker', 17, 12, [[12, 12], [22, 12]], 1);
    m.cam(12, 3, 2);
    m.e('seeker', 5, 4, [[5, 4], [5, 11]], 3);
    return m;
  };

  // 25 — BÜYÜK SERA (eğitim: kartlı kapı): uzun bitki sıraları, karanlık gece bölümü
  BUILD[25] = function () {
    var m = Map2(26, 17); m.name = 'BÜYÜK SERA';
    m.rect(2, 5, 22, 7);
    [7, 9].forEach(function (z) { [4, 5, 6, 9, 10, 11, 14, 15, 16, 19, 20, 21].forEach(function (x) { m.set(x, z, 8); }); });   // bitki tarhları
    m.rect(10, 1, 5, 3); m.door(12, 4);     // jeneratör odası, kartlı kapı
    m.rect(20, 1, 3, 3); m.set(21, 4, 5);   // çıkış + fan
    m.rect(20, 13, 4, 3); m.set(21, 12, 1); // doğuş
    m.rect(2, 13, 3, 2); m.set(3, 12, 1);   // kart köşesi
    m.darkRoom(13, 5, 11, 7);
    m.set(22, 14, 2); m.set(12, 2, 4); m.set(21, 2, 3); m.key(2, 14);
    m.chip(2, 5).chip(14, 1).chip(23, 8);
    m.e('seeker', 8, 6, [[3, 6], [11, 6]]);
    m.e('seeker', 15, 10, [[13, 10], [22, 10]]);
    m.cam(6, 5, 1);
    m.e('sentinel', 17, 8, [[3, 8], [22, 8]], 2);
    m.e('seeker', 11, 2, [[10, 2], [14, 2]], 3);
    return m;
  };

  // 40 — YÜKLEME RIHTIMI: kasa yığınlarından koridorlar, kameralar, kilitli depo
  BUILD[40] = function () {
    var m = Map2(28, 18); m.name = 'YÜKLEME RIHTIMI';
    m.rect(2, 2, 23, 13);
    [[5, 4, 3, 2], [11, 4, 3, 2], [17, 4, 3, 2], [8, 8, 3, 2], [14, 8, 3, 2], [20, 8, 3, 2], [5, 12, 3, 2], [11, 12, 3, 2], [17, 12, 3, 2]]
      .forEach(function (b) { m.rect(b[0], b[1], b[2], b[3], 0); });   // konteyner yığınları
    m.door(25, 9); m.rect(26, 8, 1, 4);     // kilitli depo
    m.rect(12, 16, 3, 1); m.set(13, 15, 5); // çıkış + fan
    m.rect(1, 16, 3, 1); m.set(2, 15, 1);   // doğuş
    [[9, 6], [15, 6], [21, 11], [4, 10]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.darkRoom(2, 2, 8, 6);
    m.set(1, 16, 2); m.set(24, 3, 4); m.set(26, 11, 4); m.set(13, 16, 3); m.key(3, 3);
    m.chip(2, 14).chip(12, 3).chip(26, 8);
    m.e('sentinel', 23, 7, [[23, 7], [3, 7], [3, 11], [23, 11]]);
    m.e('seeker', 9, 3, [[3, 3], [16, 3]]);
    m.e('seeker', 16, 14, [[9, 14], [24, 14]]);
    m.e('scanner', 14, 10);
    m.cam(8, 2, 1);
    m.e('seeker', 21, 3, [[20, 3], [24, 6]], 2);
    m.cam(19, 14, 3);
    return m;
  };

  // 50 — SUNUCU SALONU (eğitim: gizli geçitler): raf sıraları, rafların altından sürünme
  BUILD[50] = function () {
    var m = Map2(30, 19); m.name = 'SUNUCU SALONU';
    m.rect(2, 2, 24, 15);
    [5, 9, 13].forEach(function (z) { m.h(5, 23, z, 0); m.set(14, z, 1); m.set(8, z, 7); m.set(20, z, 7); });   // raf sıraları
    m.set(14, 9, 9); m.set(14, 13, 9);      // orta geçitte lazerler
    m.rect(27, 2, 2, 3); m.set(26, 3, 5);   // çıkış + fan
    m.rect(2, 17, 3, 1);                    // doğuş
    [[11, 7], [18, 11], [4, 15]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.darkRoom(16, 10, 9, 3);
    m.set(2, 17, 2); m.set(3, 3, 4); m.set(25, 15, 4); m.set(28, 3, 3);
    m.chip(24, 6).chip(3, 10).chip(14, 16);
    m.e('sentinel', 22, 7, [[4, 7], [24, 7], [24, 11], [4, 11]]);
    m.e('seeker', 10, 3, [[5, 3], [22, 3]]);
    m.e('seeker', 18, 15, [[10, 15], [24, 15]]);
    m.e('scanner', 6, 11);
    m.e('seeker', 12, 11, [[12, 11], [22, 11]], 1);
    m.cam(25, 16, 2);
    m.e('seeker', 20, 3, [[16, 3], [24, 4]], 3);
    return m;
  };

  // 60 — REAKTÖR SALONU: ortada dev çekirdek, etrafında halka; halkanın kapılarında lazerler
  BUILD[60] = function () {
    var m = Map2(30, 19); m.name = 'REAKTÖR SALONU';
    m.ell(15, 9, 12.4, 8.4);                 // salon
    m.ring(15, 9, 8.6, 6.2, 1.1, 0);         // iç halka duvarı
    m.ell(15, 9, 3.6, 2.6, 0);               // reaktör çekirdeği
    // halka kapıları (N, S, W, E) ve lazerler
    m.v(15, 2, 4, 1); m.v(15, 13, 16, 1); m.h(5, 8, 9, 1); m.h(22, 25, 9, 1);
    for (var z = 2; z <= 16; z++) if (m.get(15, z) && (m.get(14, z) === 0 && m.get(16, z) === 0)) m.set(15, z, 9);
    for (var x = 4; x <= 26; x++) if (m.get(x, 9) && (m.get(x, 8) === 0 && m.get(x, 10) === 0)) m.set(x, 9, 9);
    m.rect(24, 1, 3, 2); m.set(24, 3, 5);    // çıkış + fan (salondan tek geçiş)
    m.rect(1, 16, 3, 2); m.h(3, 10, 16);     // doğuş + koridor
    [[6, 5], [24, 13], [8, 14], [22, 4]].forEach(function (c) { if (m.get(c[0], c[1]) === 1) m.set(c[0], c[1], 8); });
    m.set(1, 17, 2); m.set(25, 1, 3);
    m.set(10, 6, 4); m.set(20, 12, 4); m.set(4, 9, 4);
    m.chip(15, 1).chip(26, 9).chip(15, 12);
    m.e('sentinel', 15, 3, [[9, 3], [21, 3], [26, 11], [9, 16]]);
    m.e('seeker', 11, 12, [[9, 11], [12, 13]]);
    m.e('seeker', 19, 6, [[18, 5], [21, 8]]);
    m.e('scanner', 4, 6);
    m.cam(20, 16, 1);
    m.e('seeker', 26, 7, [[25, 5], [26, 12]], 2);
    m.e('seeker', 9, 4, [[7, 5], [11, 5]], 3);
    return m;
  };

  // 70 — ANTEN DİZİSİ (eğitim: üç jeneratör): merkezden üç kola ayrılan salon
  BUILD[70] = function () {
    var m = Map2(30, 19); m.name = 'ANTEN DİZİSİ';
    m.rect(12, 7, 6, 5);                     // merkez
    m.rect(5, 8, 7, 3); m.rect(1, 6, 4, 7);  // batı kolu + oda
    m.h(8, 8, 8, 0); m.h(8, 8, 10, 0); m.set(8, 9, 7);   // batı kolunda alçak geçit
    m.v(14, 4, 6); m.rect(11, 1, 8, 3);      // kuzey kolu + oda
    m.set(14, 5, 9);                         // kuzey koridorunda lazer
    m.rect(18, 8, 7, 3); m.rect(25, 6, 4, 7);// doğu kolu + oda
    m.rect(13, 15, 4, 3); m.v(14, 12, 14); m.v(15, 12, 14);   // doğuş + koridor
    m.v(26, 13, 13); m.set(26, 14, 5); m.rect(25, 15, 3, 3);  // fan + çıkış
    m.darkRoom(18, 8, 7, 3);
    [[13, 8], [16, 10], [2, 7], [27, 11]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.set(14, 16, 2); m.set(26, 16, 3);
    m.set(1, 9, 4); m.set(15, 1, 4); m.set(28, 9, 4);
    m.chip(4, 12).chip(18, 2).chip(25, 6);
    m.e('sentinel', 16, 8, [[12, 9], [21, 9], [16, 8]]);
    m.e('seeker', 3, 10, [[2, 8], [4, 11]]);
    m.e('seeker', 13, 2, [[11, 2], [18, 2]]);
    m.e('seeker', 26, 8, [[25, 7], [28, 11]]);
    m.cam(12, 7, 1);
    m.e('scanner', 22, 9, null, 2);
    m.cam(18, 3, 3);
    return m;
  };

  // 75 — KOVAN YUVASI: düzensiz, karanlık odalar; tünel ağı; Dinleyiciler; kilitli jeneratör
  BUILD[75] = function () {
    var m = Map2(30, 19); m.name = 'KOVAN YUVASI';
    m.ell(6, 5, 4.4, 3.4);                    // A (kuzeybatı)
    m.ell(22, 4, 5.4, 3.0);                   // B (kuzeydoğu)
    m.ell(15, 10, 5.2, 3.8);                  // C (merkez)
    m.ell(5, 14, 4.2, 3.2);                   // D (güneybatı, doğuş)
    m.ell(23, 14, 4.4, 3.2);                  // E (güneydoğu)
    m.h(9, 11, 7, 7); m.v(11, 7, 8, 7);       // A → C alçak tünel
    m.h(7, 10, 11); m.v(7, 9, 11);            // D → C koridor
    m.v(4, 9, 10); m.set(4, 9, 9);            // A → D koridor (lazer)
    m.h(20, 22, 11, 7); m.set(20, 12, 7);     // C → E alçak tünel
    m.v(18, 7, 7); m.door(18, 6);             // C → B kilitli kapı
    m.v(26, 1, 8, 0); m.h(27, 28, 5, 0); m.v(27, 1, 4, 0);     // B ile çıkış odası arasına duvar
    m.rect(27, 6, 2, 2); m.v(27, 9, 12); m.set(27, 8, 5);      // çıkış ← fan ← E
    m.darkRoom(2, 2, 9, 7); m.darkRoom(17, 1, 11, 6); m.darkRoom(10, 7, 11, 7);
    [[16, 9], [13, 12], [5, 3], [24, 15]].forEach(function (c) { if (m.get(c[0], c[1]) === 1) m.set(c[0], c[1], 8); });
    m.set(4, 15, 2); m.set(28, 6, 3);
    m.set(3, 4, 4); m.set(24, 3, 4); m.set(25, 16, 4); m.key(9, 4);
    m.chip(2, 5).chip(25, 2).chip(15, 13);
    m.e('seeker', 14, 9, [[12, 9], [18, 11]]);
    m.e('seeker', 22, 14, [[20, 14], [25, 13]]);
    m.e('sentinel', 22, 3, [[19, 3], [25, 5]]);
    m.e('seeker', 6, 6, [[4, 6], [8, 5]], 1);
    m.cam(15, 7, 2);
    m.e('seeker', 16, 12, [[12, 11], [18, 9]], 3);
    return m;
  };

  // 90 — KOMUTA KÖPRÜSÜ: konsol sıraları, kaptan platformu, kamera ağı, kilitli kamara
  BUILD[90] = function () {
    var m = Map2(30, 17); m.name = 'KOMUTA KÖPRÜSÜ';
    m.rect(3, 4, 24, 9);
    m.rect(13, 7, 4, 2, 0);                   // kaptan platformu
    [6, 10].forEach(function (z) { [5, 6, 7, 8, 21, 22, 23, 24].forEach(function (x) { m.set(x, z, 8); }); });   // konsollar
    m.rect(13, 1, 4, 2); m.door(14, 3);       // kaptan kamarası
    m.rect(1, 6, 2, 5);                       // batı kanadı
    m.rect(27, 6, 2, 5);                      // doğu kanadı
    m.set(15, 13, 5); m.rect(14, 14, 3, 2);   // fan + çıkış
    m.rect(1, 14, 3, 2); m.set(3, 13, 1);     // doğuş
    m.set(1, 15, 2); m.set(15, 15, 3);
    m.set(1, 8, 4); m.set(28, 8, 4); m.set(15, 1, 4); m.key(26, 12);
    m.chip(3, 4).chip(26, 4).chip(13, 2);
    m.e('sentinel', 15, 10, [[11, 6], [18, 6], [18, 10], [11, 10]]);
    m.e('seeker', 9, 5, [[4, 5], [11, 5]]);
    m.e('seeker', 20, 11, [[19, 11], [26, 11]]);
    m.cam(3, 4); m.cam(26, 4, 1);
    m.e('scanner', 10, 8, null, 1);
    m.e('seeker', 20, 7, [[19, 5], [25, 8]], 2);
    m.cam(12, 12, 3);
    return m;
  };

  // 99 — ÇEKİRDEĞE GİDEN KORİDOR: uzun koridor, art arda lazer boğazları, yan odalarda jeneratörler
  BUILD[99] = function () {
    var m = Map2(40, 13); m.name = 'ÇEKİRDEĞE GİDEN KORİDOR';
    m.rect(3, 5, 33, 3);
    m.rect(1, 4, 2, 5);                       // doğuş
    m.set(36, 6, 5); m.rect(37, 5, 2, 3);     // fan + çıkış
    [7, 17, 27].forEach(function (x) { m.rect(x, 1, 3, 3); m.set(x + 1, 4, 1); });    // kuzey odaları
    [12, 22, 32].forEach(function (x) { m.rect(x, 9, 3, 3); m.set(x + 1, 8, 1); });   // güney odaları
    m.door(23, 8);
    [10, 20, 30].forEach(function (x) { m.set(x, 5, 0); m.set(x, 7, 0); m.set(x, 6, 9); });   // lazer boğazları
    [[6, 5], [14, 7], [25, 5], [34, 5]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.darkRoom(21, 5, 9, 3);
    m.set(1, 6, 2); m.set(38, 6, 3);
    m.set(8, 2, 4); m.set(23, 10, 4); m.set(28, 2, 4); m.key(18, 2);
    m.chip(13, 11).chip(34, 10).chip(9, 1);
    m.e('sentinel', 15, 6, [[12, 6], [19, 6]]);
    m.e('sentinel', 26, 6, [[22, 6], [29, 6]]);
    m.e('seeker', 18, 2, [[17, 2], [19, 3]]);
    m.e('seeker', 33, 10, [[32, 9], [34, 11]]);
    m.cam(15, 5, 1);
    m.e('seeker', 34, 6, [[31, 6], [35, 6]], 2);
    m.cam(28, 1, 3);
    return m;
  };


  // ================= 2. PAKET (iskelet): 15 · 30 · 35 · 45 · 55 · 65 · 80 · 85 · 95 · 100 =================

  // 15 — SOĞUTMA HATTI (eğitim: lazer): uzun soğutma borusu, iki lazer boğazı, yan bakım odaları
  BUILD[15] = function () {
    var m = Map2(26, 15); m.name = 'SOĞUTMA HATTI';
    m.rect(3, 6, 19, 3);                      // ana boru hattı
    m.rect(1, 10, 4, 3); m.set(3, 9, 1);      // doğuş odası
    m.rect(6, 2, 3, 3); m.set(7, 5, 1);       // bakım odası A (jeneratör)
    m.rect(17, 2, 4, 3); m.set(18, 5, 1);     // bakım odası B
    m.rect(11, 10, 4, 3); m.set(12, 9, 1);    // pompa odası
    [9, 15].forEach(function (x) { m.set(x, 6, 0); m.set(x, 8, 0); m.set(x, 7, 9); });   // lazer boğazları
    m.set(22, 7, 5); m.rect(23, 6, 2, 3);     // fan + çıkış
    [[5, 7], [18, 8], [13, 7]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.set(2, 11, 2); m.set(7, 2, 4); m.set(24, 7, 3);
    m.chip(8, 4).chip(20, 2).chip(14, 12);
    m.e('seeker', 12, 6, [[11, 6], [14, 8]]);
    m.e('sentinel', 19, 7, [[17, 7], [21, 7]]);
    m.e('scanner', 19, 3);
    m.e('seeker', 12, 11, [[11, 11], [14, 11]], 1);
    m.cam(16, 6, 2);
    m.e('seeker', 7, 3, [[6, 3], [8, 3]], 3);
    return m;
  };

  // 30 — TOHUM BANKASI (kritik, iki jeneratör): yuvarlak sera, iç halka duvarı, ortada tohum kasası
  BUILD[30] = function () {
    var m = Map2(28, 17); m.name = 'TOHUM BANKASI';
    m.ell(13, 7, 10, 5.6);                    // dış sera
    m.ring(13, 7, 5.6, 3.4, 1, 0);            // iç halka duvarı
    m.set(13, 4, 1); m.set(13, 10, 1); m.set(8, 7, 7); m.set(18, 7, 1);   // halkaya girişler (biri alçak tünel)
    m.rect(11, 15, 5, 1); m.set(13, 13, 1); m.set(13, 14, 1);   // doğuş
    m.set(24, 7, 5); m.rect(25, 6, 2, 3);     // fan + çıkış
    [[6, 4], [20, 4], [6, 10], [20, 10], [10, 7], [16, 7]].forEach(function (c) { if (m.get(c[0], c[1]) === 1) m.set(c[0], c[1], 8); });   // tohum dolapları
    m.set(13, 15, 2); m.set(13, 7, 4); m.set(4, 7, 4); m.set(26, 7, 3);
    m.chip(13, 2).chip(22, 9).chip(5, 5);
    m.e('sentinel', 13, 2, [[9, 3], [17, 3], [21, 7], [17, 11], [9, 11]]);
    m.e('seeker', 12, 6, [[11, 6], [15, 8]]);
    m.e('seeker', 6, 7, [[5, 5], [5, 9]]);
    m.e('scanner', 21, 6, null, 1);
    m.cam(12, 5, 2);
    m.e('seeker', 16, 12, [[10, 12], [17, 12]], 3);
    return m;
  };

  // 35 — SOĞUK DEPO: raf sıraları, rafların arası kasalı kısayollar, kilitli soğuk oda
  BUILD[35] = function () {
    var m = Map2(30, 17); m.name = 'SOĞUK DEPO';
    m.rect(2, 3, 24, 12);
    [5, 8, 11].forEach(function (z, i) {      // raf sıraları (duvar), arada geçit ve kasalı kısayol
      m.h(5, 22, z, 0);
      m.set(i === 1 ? 20 : 7, z, 1);
      m.set(i === 1 ? 7 : 20, z, 8);
      m.set(13 + i, z, 1);
    });
    m.door(26, 4); m.rect(27, 3, 2, 3);       // kilitli soğuk oda
    m.set(14, 2, 5); m.set(14, 1, 1);         // fan + çıkış
    m.rect(1, 15, 3, 1); m.set(2, 14, 1);     // doğuş köşesi
    m.darkRoom(15, 3, 11, 5);
    m.set(1, 15, 2); m.set(14, 1, 3);
    m.set(3, 4, 4); m.set(28, 3, 4); m.key(24, 14);
    m.chip(2, 3).chip(25, 9).chip(10, 14);
    m.e('sentinel', 4, 9, [[4, 9], [24, 9]]);
    m.e('seeker', 18, 4, [[16, 4], [24, 4]]);
    m.e('seeker', 11, 12, [[9, 12], [17, 12]]);
    m.cam(25, 6, 1);
    m.e('scanner', 13, 7, null, 2);
    m.e('seeker', 20, 14, [[15, 14], [25, 14]], 3);
    return m;
  };

  // 45 — VERİ KASASI: sunucu koridorları, ortada kilitli veri kasası, lazerli bölme
  BUILD[45] = function () {
    var m = Map2(30, 17); m.name = 'VERİ KASASI';
    m.rect(2, 2, 24, 13);
    m.rect(9, 5, 9, 7, 0); m.rect(10, 6, 7, 5, 1);   // veri kasası (halka duvar)
    m.door(13, 5);
    m.v(21, 2, 14, 0); m.set(21, 4, 9); m.set(21, 11, 1);   // bölme: lazerli ve açık geçit
    [[4, 4], [4, 8], [4, 12], [7, 6], [7, 10]].forEach(function (c) { m.set(c[0], c[1], 8); });   // sunucu dolapları
    m.set(26, 8, 5); m.rect(27, 7, 2, 3);     // fan + çıkış
    m.set(2, 8, 2); m.set(28, 8, 3);
    m.set(13, 8, 4); m.set(24, 3, 4); m.key(24, 13);
    m.chip(16, 10).chip(25, 2).chip(2, 14);
    m.e('sentinel', 19, 3, [[19, 3], [19, 13], [8, 13], [8, 3]]);
    m.e('seeker', 23, 8, [[23, 6], [23, 12]]);
    m.e('seeker', 12, 9, [[11, 9], [15, 7]]);
    m.cam(25, 5, 1);
    m.e('seeker', 6, 13, [[3, 13], [10, 13]], 2);
    m.e('scanner', 15, 3, null, 3);
    return m;
  };

  // 55 — SOĞUTMA KULELERİ: üç yuvarlak kule, kulelere alçak tünellerle girilir
  BUILD[55] = function () {
    var m = Map2(30, 17); m.name = 'SOĞUTMA KULELERİ';
    m.rect(2, 2, 24, 13);
    [[8, 8], [15, 6], [21, 10]].forEach(function (c) { m.ell(c[0], c[1], 2.8, 2.8, 0); m.ell(c[0], c[1], 1.4, 1.4, 1); });
    m.v(8, 10, 10, 7); m.v(8, 11, 11, 7);     // kule 1 girişi (tünel)
    m.v(15, 3, 3, 7); m.v(15, 4, 4, 7);       // kule 2 girişi (tünel)
    m.h(18, 18, 10, 7); m.set(19, 10, 7);     // kule 3 girişi (tünel)
    m.set(26, 3, 5); m.rect(27, 2, 2, 3);     // fan + çıkış
    m.set(3, 13, 2); m.set(28, 3, 3);
    m.set(8, 8, 4); m.set(21, 10, 4);
    [[6, 12], [4, 4], [24, 6], [17, 13]].forEach(function (c) { if (m.get(c[0], c[1]) === 1) m.set(c[0], c[1], 8); });
    m.chip(15, 6).chip(24, 13).chip(3, 3);
    m.e('sentinel', 12, 3, [[4, 3], [24, 3], [24, 13], [12, 13]]);
    m.e('seeker', 11, 9, [[11, 6], [12, 12]]);
    m.e('seeker', 18, 6, [[18, 4], [19, 7]]);
    m.e('scanner', 25, 9, null, 1);
    m.cam(15, 14, 2);
    m.e('seeker', 5, 6, [[3, 6], [6, 4]], 3);
    return m;
  };

  // 65 — SİNYAL KULESİ: dairesel anten odası, merkeze inen çapraz koridorlar
  BUILD[65] = function () {
    var m = Map2(28, 17); m.name = 'SİNYAL KULESİ';
    m.ring(13, 8, 9, 6.4, 2, 1);              // dış halka koridoru
    m.rect(12, 6, 3, 5);                      // merkez anten odası
    m.h(6, 11, 8); m.h(15, 20, 8, 7);         // batı koridor + doğu alçak tünel
    m.v(13, 3, 5);                            // kuzey koridor
    m.rect(1, 13, 3, 3); m.set(4, 13, 1); m.set(5, 13, 1); m.set(5, 12, 1);   // doğuş
    m.set(23, 8, 5); m.rect(24, 7, 2, 3);     // fan + çıkış
    m.set(1, 15, 2); m.set(25, 8, 3);
    m.set(13, 8, 4); m.set(13, 15, 4);
    m.v(13, 12, 14);
    [[7, 4], [9, 13], [11, 12]].forEach(function (c) { if (m.get(c[0], c[1]) === 1) m.set(c[0], c[1], 8); });
    m.chip(13, 2).chip(18, 12).chip(6, 4);
    m.e('sentinel', 13, 2, [[6, 4], [5, 8], [6, 12], [13, 14], [20, 12], [21, 8], [20, 4]]);
    m.e('seeker', 12, 7, [[12, 7], [14, 9]]);
    m.e('seeker', 20, 11, [[21, 9], [18, 13]], 1);
    m.cam(14, 6, 1);
    m.e('scanner', 8, 8, null, 2);
    m.e('seeker', 18, 3, [[16, 3], [21, 6]], 3);
    return m;
  };

  // 80 — KARANTİNA KOĞUŞU (kritik, üç jeneratör): hücre sıraları, karanlık koğuşlar, kilitli laboratuvar
  BUILD[80] = function () {
    var m = Map2(30, 19); m.name = 'KARANTİNA KOĞUŞU';
    m.rect(2, 8, 25, 3);                      // ana koridor
    [3, 8, 13, 18, 23].forEach(function (x) { m.rect(x, 3, 4, 4); m.set(x + 1, 7, 1); m.rect(x, 12, 4, 4); m.set(x + 2, 11, 1); });   // hücreler
    m.set(8 + 1, 7, 0); m.set(8 + 3, 7, 7); m.set(8 + 3, 6, 1);   // bir hücreye alçak tünelden
    m.door(15, 11);                           // kilitli laboratuvar
    m.set(27, 9, 5); m.rect(28, 8, 1, 3);     // fan + çıkış
    m.rect(1, 16, 2, 2); m.set(2, 15, 1); m.set(2, 14, 1); m.set(2, 13, 1); m.set(2, 12, 1); m.set(2, 11, 1);   // doğuş + koridor
    m.darkRoom(3, 3, 9, 4); m.darkRoom(18, 12, 9, 4);
    m.set(1, 17, 2); m.set(28, 9, 3);
    m.set(9, 3, 4); m.set(15, 15, 4); m.set(25, 3, 4); m.key(4, 14);
    [[7, 9], [17, 9], [22, 9]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.chip(3, 3).chip(20, 15).chip(26, 6);
    m.e('sentinel', 14, 9, [[4, 9], [25, 9]]);
    m.e('seeker', 20, 4, [[18, 4], [21, 6]]);
    m.e('seeker', 25, 13, [[23, 13], [26, 15]]);
    m.e('seeker', 10, 14, [[8, 13], [11, 15]], 1);
    m.cam(12, 8, 2); m.cam(24, 10, 2);
    m.e('seeker', 5, 5, [[3, 5], [6, 3]], 3);
    return m;
  };

  // 85 — SUBAY YATAKHANESİ: iki kat ranza koridoru, ortada kantin, kameralı köprü
  BUILD[85] = function () {
    var m = Map2(32, 17); m.name = 'SUBAY YATAKHANESİ';
    m.rect(2, 2, 26, 3); m.rect(2, 12, 26, 3);   // kuzey ve güney yatakhane koridorları
    m.rect(11, 6, 8, 5);                      // kantin
    m.v(4, 5, 11); m.v(25, 5, 11, 7);         // batı merdiven, doğu bakım tüneli
    m.v(14, 5, 5); m.v(15, 11, 11);           // kantin girişleri
    [5, 9, 19, 23].forEach(function (x) { m.set(x, 3, 8); m.set(x, 13, 8); });   // ranzalar
    m.set(28, 3, 5); m.rect(29, 2, 2, 3);     // fan + çıkış
    m.set(1, 13, 2); m.set(30, 3, 3);
    m.set(16, 8, 4); m.set(27, 13, 4); m.set(3, 2, 4);
    m.chip(12, 6).chip(27, 2).chip(8, 14);
    m.e('sentinel', 15, 3, [[3, 3], [26, 3]]);
    m.e('sentinel', 15, 13, [[6, 13], [26, 13]]);
    m.e('seeker', 13, 8, [[12, 7], [17, 9]]);
    m.cam(18, 6, 1);
    m.e('scanner', 4, 8, null, 2);
    m.e('seeker', 22, 12, [[20, 12], [26, 14]], 3);
    return m;
  };

  // 95 — ÇEKİRDEK ARŞİVİ: dar veri koridorları, art arda lazer, kilitli arşiv
  BUILD[95] = function () {
    var m = Map2(32, 17); m.name = 'ÇEKİRDEK ARŞİVİ';
    m.rect(2, 2, 27, 2); m.rect(2, 8, 27, 1); m.rect(2, 13, 27, 2);   // üç uzun koridor
    [5, 12, 19, 26].forEach(function (x, i) { m.v(x, 4, 7, i % 2 ? 7 : 1); m.v(x + 2, 9, 12, i % 2 ? 1 : 7); });   // bağlantılar
    [9, 16, 23].forEach(function (x) { m.set(x, 8, 9); });   // lazerler
    m.rect(9, 10, 4, 2); m.set(10, 9, 1); m.door(10, 9);      // kilitli arşiv
    m.set(29, 3, 5); m.rect(30, 2, 1, 3);     // fan + çıkış
    m.set(2, 14, 2); m.set(30, 3, 3);
    m.set(11, 11, 4); m.set(28, 13, 4); m.set(15, 2, 4); m.key(3, 8);
    [[8, 3], [20, 13], [24, 2]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.chip(2, 2).chip(28, 8).chip(12, 10);
    m.e('sentinel', 16, 3, [[4, 3], [27, 3]]);
    m.e('sentinel', 20, 14, [[10, 14], [27, 14]]);
    m.e('seeker', 18, 8, [[13, 8], [21, 8]]);
    m.cam(28, 9, 1);
    m.e('seeker', 26, 2, [[22, 3], [28, 2]], 2);
    m.cam(4, 3, 3);
    return m;
  };

  // 100 — AXIOM ÇEKİRDEĞİ (final): dev yuvarlak salon, üç jeneratör, merkez çekirdek
  BUILD[100] = function () {
    var m = Map2(30, 19); m.name = 'AXIOM ÇEKİRDEĞİ';
    m.ell(14, 9, 11, 7.2);                    // çekirdek salonu
    m.ell(14, 9, 3.2, 2.4, 0);                // merkez çekirdek
    m.ring(14, 9, 7.4, 5, 1, 0);              // iç güvenlik halkası
    m.set(14, 4, 1); m.set(14, 14, 7); m.set(7, 9, 1); m.set(21, 9, 7);   // halka geçitleri
    m.rect(1, 8, 2, 3);                       // doğuş
    m.set(26, 9, 5); m.rect(27, 8, 2, 3);     // fan + çıkış
    m.set(1, 9, 2); m.set(28, 9, 3);
    m.set(14, 3, 4); m.set(14, 15, 4); m.set(10, 9, 4);
    [[6, 5], [22, 5], [6, 13], [22, 13], [18, 9]].forEach(function (c) { if (m.get(c[0], c[1]) === 1) m.set(c[0], c[1], 8); });
    m.darkRoom(8, 5, 13, 9);
    m.chip(14, 2).chip(24, 9).chip(9, 14);
    m.e('sentinel', 14, 6, [[9, 7], [19, 7], [19, 11], [9, 11]]);
    m.e('seeker', 20, 4, [[17, 3], [23, 6]]);
    m.e('seeker', 20, 14, [[17, 15], [23, 12]]);
    m.cam(14, 5, 1);
    m.e('seeker', 8, 4, [[6, 6], [11, 3]], 2);
    m.e('scanner', 24, 9, null, 3);
    return m;
  };

  // Özel güvertelerin giriş hikâyesi (eğitim güvertelerinde eğitim metni öncelikli)
  var STORY = {
    10: 'Kriyo kapsüllerinin buzu çözülüyor. Uyanan tek sen değilsin, AXIOM da gözlerini açtı.',
    20: 'Pompalar hâlâ çalışıyor ama kimse onları yönetmiyor. Basınç vanaları AXIOM\'un nabzı gibi atıyor.',
    35: 'Raflarda yıllarca yetecek erzak var. AXIOM mürettebatı beslemek için değil, saklamak için toplamış.',
    40: 'Yükleme rıhtımı kargo yerine drone dolu. Gemiden çıkan son mekik hiç kalkmamış.',
    45: 'Veri kasasında mürettebatın kayıtları duruyor. Biri senin adını çoktan silmiş.',
    55: 'Kuleler reaktörün sıcağını uzaya atıyor. Tünellerin içi fırın gibi, hızlı ol.',
    60: 'Reaktörün kalbi burada atıyor. AXIOM bu salonu en çok korunan yer yaptı.',
    65: 'Anten hâlâ Dünya\'ya sinyal gönderiyor. Mesajı kimin yazdığını bilmiyorsun.',
    75: 'Duvarlar nabız gibi atıyor. Kovan burada büyüyor ve senin geldiğini biliyor.',
    80: 'Karantina kapıları içeriden kilitlenmiş. Buradakiler hasta değildi, tanıktı.',
    85: 'Ranzalar hâlâ düzgün. Subaylar bir gece yatıp bir daha kalkmamış.',
    90: 'Köprüden gemiyi yöneten koltuk boş. AXIOM dümeni çoktan devraldı.',
    95: 'Arşivde her şeyin kaydı var: geminin, mürettebatın ve senin. Belki gerçeği burada bulursun.',
    99: 'Çekirdeğe giden son koridor. Bundan sonrası geri dönüşü olmayan bir yol.',
    100: 'AXIOM\'un çekirdeği önünde. Üç jeneratör, bir karar.'
  };

  // ------------------------------------------------------------------
  // Derleme: harita_uretici çıktı biçimine çevir
  // ------------------------------------------------------------------
  function compile(n, diff) {
    var m = BUILD[n]();
    var g = m.g, W = m.W, H = m.H;
    var crawl = [], covers = [], terms = [];
    for (var z = 0; z < H; z++) for (var x = 0; x < W; x++) {
      var v = g[z][x];
      if (v === 7) crawl.push({ x: x, z: z });
      if (v === 8) covers.push({ x: x, z: z });
      if (v === 4) terms.push({ x: x, z: z });
    }
    var en = m.en.filter(function (e) { return diff >= e.minDiff; }).map(function (e) {
      if (e.type === 'camera') {
        var face = 0;
        for (var q = 0; q < 4; q++) if (g[e.ty + D4[q][1]] && g[e.ty + D4[q][1]][e.tx + D4[q][0]] === 0) { face = Math.atan2(-D4[q][0], -D4[q][1]); break; }
        return { type: 'camera', tx: e.tx, ty: e.ty, patrol: [], face: face };
      }
      var patrol = [{ tx: e.tx, ty: e.ty }];
      if (e.type !== 'scanner') (e.route || []).forEach(function (p) { patrol.push({ tx: p[0], ty: p[1] }); });
      return { type: e.type, tx: e.tx, ty: e.ty, patrol: patrol };
    });
    return {
      raw: g.map(function (r) { return r.join(''); }),
      enemies: en, crawlTiles: crawl, coverTiles: covers, terminals: terms,
      chips: m.chips.slice(), darkRooms: m.dark.slice(), doors: m.doors.slice(), keys: m.keys.slice(),
      width: W, height: H, specialName: m.name, specialStory: STORY[n] || ''
    };
  }

  // 150 güverte: hikâyeye bağlı özel bölümler sona taşındı (Kovan yuvası Kovan Ağı bölgesine, çekirdek 150'ye)
  var MOVE = { 75: 105, 95: 145, 99: 149, 100: 150 };
  Object.keys(MOVE).forEach(function (k) { var t = MOVE[k]; BUILD[t] = BUILD[k]; delete BUILD[k]; if (STORY[k] !== undefined) { STORY[t] = STORY[k]; delete STORY[k]; } });


  // ================= 3. PAKET (150 güverte): 95 · 115 · 120 · 125 · 135 =================
  // 95 — DERİN KRİYO SALONU: sıra sıra kriyo kapsülleri (kasa), karanlık batı kanadı
  BUILD[95] = function () {
    var m = Map2(30, 17); m.name = 'DERİN KRİYO SALONU';
    m.rect(2, 2, 25, 13);
    [4, 7, 10].forEach(function (z) { [5, 9, 13, 17, 21].forEach(function (x) { if (z !== 7 || x % 2 === 1) { m.set(x, z, 8); m.set(x + 1, z, 8); } }); });
    m.set(1, 8, 2); m.set(27, 8, 5); m.set(28, 8, 3);
    m.at(4, 3, 4); m.at(15, 13, 4); m.at(25, 3, 4);
    m.darkRoom(2, 2, 8, 13);
    var c1 = m.pick(8, 13), c2 = m.pick(19, 2), c3 = m.pick(24, 13); m.chip(c1[0], c1[1]).chip(c2[0], c2[1]).chip(c3[0], c3[1]);
    m.e('sentinel', 15, 8, m.route([[8, 8], [24, 8]]));
    m.e('seeker', 11, 3, m.route([[3, 3], [26, 3]]));
    m.e('seeker', 18, 12, m.route([[10, 12], [26, 12]]));
    m.cam(14, 2); m.cam(26, 13, 1);
    m.e('seeker', 6, 8, m.route([[3, 6], [8, 11]]), 2);
    m.e('scanner', 20, 6, null, 3);
    return m;
  };
  // 115 — YANKI GALERİSİ: üç paralel koridor, lazer boğazları, karanlık orta koridor, kartlı geçit
  BUILD[115] = function () {
    var m = Map2(32, 17); m.name = 'YANKI GALERİSİ';
    m.h(2, 28, 3); m.h(2, 28, 8); m.h(2, 28, 13);
    m.v(4, 3, 13); m.v(28, 3, 13); m.v(16, 3, 8); m.v(16, 8, 13);
    m.set(10, 2, 4); m.set(12, 9, 4); m.set(22, 14, 4);
    m.set(8, 3, 9); m.set(22, 3, 9); m.set(8, 13, 9); m.set(22, 13, 9); m.set(20, 8, 9);
    m.door(16, 11); m.key(2, 13);
    m.darkRoom(5, 7, 22, 3);
    m.set(2, 8, 2); m.set(29, 8, 5); m.set(30, 8, 3);
    m.chip(14, 3).chip(26, 13).chip(6, 8);
    m.e('seeker', 12, 3, [[5, 3], [27, 3]]);
    m.e('seeker', 18, 13, [[5, 13], [27, 13]]);
    m.e('sentinel', 10, 8, [[5, 8], [15, 8]]);
    m.cam(16, 4); m.cam(27, 12, 1);
    m.e('seeker', 24, 8, [[17, 8], [27, 8]], 1);
    m.e('scanner', 28, 5, null, 2);
    return m;
  };
  // 120 — SİNYAL KESİCİ (kritik): dev halka koridor, ortada anten odası; içeri sadece tünellerden girilir
  BUILD[120] = function () {
    var m = Map2(30, 19); m.name = 'SİNYAL KESİCİ';
    m.ring(15, 9, 13, 8, 2);
    m.ell(15, 9, 4, 3);
    m.h(4, 10, 9, 7); m.h(20, 26, 9, 7);
    for (var x = 11; x <= 19; x++) if (x !== 15) m.set(x, 12, 0);
    m.set(15, 11, 5); m.set(15, 12, 3);
    var sp = m.pick(2, 9); m.set(sp[0], sp[1], 2);
    m.at(15, 1, 4); m.at(4, 15, 4); m.at(26, 15, 4);
    var c1 = m.pick(26, 3), c2 = m.pick(4, 3), c3 = m.pick(15, 8); m.chip(c1[0], c1[1]).chip(c2[0], c2[1]).chip(c3[0], c3[1]);
    m.e('sentinel', 15, 17, m.route([[4, 13], [15, 17], [26, 13], [26, 5], [15, 1], [4, 5]]));
    m.e('seeker', 26, 9, m.route([[27, 5], [27, 13]]));
    m.e('seeker', 8, 2, m.route([[5, 4], [12, 1]]));
    m.cam(15, 7); m.cam(3, 13, 1);
    m.e('seeker', 20, 16, m.route([[18, 17], [24, 15]]), 2);
    m.cam(27, 5, 3);
    return m;
  };
  // 125 — SOĞUTMA POMPALARI: pompa blokları arasında sokaklar, karanlık orta bölge
  BUILD[125] = function () {
    var m = Map2(31, 19); m.name = 'SOĞUTMA POMPALARI';
    m.rect(1, 1, 27, 17);
    for (var bx = 4; bx <= 24; bx += 5) for (var bz = 3; bz <= 15; bz += 4) m.rect(bx, bz, 3, 2, 0);
    [[3, 5], [13, 9], [23, 13], [18, 1], [8, 17]].forEach(function (q) { var p = m.pick(q[0], q[1]); m.set(p[0], p[1], 8); });
    m.set(1, 9, 2); m.set(28, 9, 5); m.set(29, 9, 3);
    m.at(14, 2, 4); m.at(6, 16, 4); m.at(24, 16, 4);
    m.darkRoom(11, 5, 9, 9);
    var c1 = m.pick(2, 2), c2 = m.pick(26, 2), c3 = m.pick(15, 16); m.chip(c1[0], c1[1]).chip(c2[0], c2[1]).chip(c3[0], c3[1]);
    m.e('sentinel', 15, 7, m.route([[3, 7], [27, 7]]));
    m.e('seeker', 8, 12, m.route([[3, 11], [17, 11]]));
    m.e('seeker', 22, 2, m.route([[13, 2], [27, 2]]));
    m.e('seeker', 20, 16, m.route([[12, 15], [27, 15]]));
    m.cam(12, 1); m.cam(27, 17, 1);
    m.e('seeker', 3, 14, m.route([[2, 12], [8, 17]]), 2);
    m.e('scanner', 18, 9, null, 3);
    return m;
  };
  // 135 — ÇEKİRDEK KABUĞU KAPISI: ortadan geçen kalın sur; lazerli kartlı kapı ya da iki dar tünel
  BUILD[135] = function () {
    var m = Map2(34, 17); m.name = 'KABUK KAPISI';
    m.rect(1, 1, 13, 15); m.rect(18, 1, 13, 15);
    m.h(14, 17, 8); m.set(15, 8, 9); m.door(16, 8); m.key(3, 14);
    m.h(14, 17, 3, 7); m.h(14, 17, 13, 7);
    m.set(1, 8, 2); m.set(31, 8, 5); m.set(32, 8, 3);
    m.at(7, 2, 4); m.at(22, 2, 4); m.at(28, 14, 4);
    m.darkRoom(18, 1, 6, 6);
    m.chip(12, 14).chip(29, 2).chip(20, 12);
    m.e('sentinel', 7, 8, m.route([[2, 8], [12, 8]]));
    m.e('seeker', 6, 12, m.route([[2, 12], [12, 4]]));
    m.e('seeker', 25, 5, m.route([[19, 4], [30, 4]]));
    m.e('seeker', 24, 11, m.route([[19, 12], [30, 12]]));
    m.cam(13, 7); m.cam(19, 9, 1);
    m.e('sentinel', 26, 8, m.route([[19, 8], [30, 8]]), 2);
    m.cam(30, 14, 3);
    return m;
  };
  // ================= 4. PAKET: KAÇIŞ ROTASI (153 · 157 · 161 · 165) =================
  // 153 — KOPUK KORİDOR: ortası boşluğa açılmış geniş geçit; iki yandaki dar kalıntılardan ya da alçak kanaldan geçilir
  BUILD[153] = function () {
    var m = Map2(31, 17); m.name = 'KOPUK KORİDOR';
    m.rect(2, 5, 8, 7); m.rect(21, 5, 7, 7);               // iki sağlam uç
    m.h(10, 20, 3); m.v(9, 3, 5); m.v(21, 3, 5);           // üst kalıntı
    m.h(10, 20, 13); m.v(9, 11, 13); m.v(21, 11, 13);      // alt kalıntı
    m.h(10, 20, 8, 7);                                     // orta: patlak bakım kanalı
    m.rect(14, 1, 3, 2); m.rect(14, 14, 3, 2);             // kalıntılardaki odacıklar
    [[4, 7], [6, 9], [24, 6], [24, 10], [12, 13], [18, 3]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.set(1, 8, 2); m.set(28, 8, 5); m.set(29, 8, 3);
    m.set(15, 1, 4); m.set(15, 15, 4); m.set(26, 11, 4);
    m.set(12, 3, 9); m.set(18, 13, 9);
    m.chip(3, 11).chip(16, 1).chip(27, 5);
    m.e('sentinel', 23, 8, m.route([[22, 6], [26, 6], [26, 10], [22, 10]]));
    m.e('seeker', 15, 3, m.route([[10, 3], [20, 3]]));
    m.e('seeker', 14, 13, m.route([[10, 13], [20, 13]]));
    m.cam(8, 5); m.cam(21, 11, 1);
    m.e('seeker', 8, 9, m.route([[5, 6], [8, 10]]), 2);
    m.e('scanner', 27, 9, null, 3);
    return m;
  };
  // 157 — YANAN AMBAR: devrilmiş kasa blokları arasında zikzak, duman altında karanlık doğu yarısı
  BUILD[157] = function () {
    var m = Map2(30, 18); m.name = 'YANAN AMBAR';
    m.rect(2, 3, 25, 12);
    [[5, 4, 2, 5], [9, 8, 2, 6], [13, 4, 2, 5], [17, 8, 2, 6], [21, 4, 2, 5]].forEach(function (b) { m.rect(b[0], b[1], b[2], b[3], 0); });
    [[5, 11], [6, 11], [13, 11], [14, 11], [9, 5], [10, 5], [17, 5], [18, 5], [24, 9], [25, 9]].forEach(function (c) { m.set(c[0], c[1], 8); });
    m.h(9, 10, 10, 7); m.h(17, 18, 10, 7);                 // yıkıntının altından geçitler
    m.set(1, 13, 2); m.set(27, 4, 5); m.set(28, 4, 3);
    m.at(3, 4, 4); m.at(15, 14, 4); m.at(25, 14, 4);
    m.darkRoom(15, 3, 12, 12);
    m.chip(12, 4).chip(20, 14).chip(23, 7);
    m.e('sentinel', 12, 12, m.route([[4, 13], [26, 13]]));
    m.e('seeker', 8, 4, m.route([[8, 4], [8, 13]]));
    m.e('seeker', 16, 6, m.route([[16, 4], [16, 13]]));
    m.e('seeker', 20, 5, m.route([[20, 4], [20, 13]]), 1);
    m.cam(12, 3); m.cam(26, 14, 2);
    m.e('seeker', 24, 6, m.route([[24, 4], [24, 12]]), 3);
    return m;
  };
  // 161 — ÇÖKEN KÖPRÜ: ortadan ayrılmış yuvarlak köprü; halka yol + dört kalıntı ada
  BUILD[161] = function () {
    var m = Map2(31, 19); m.name = 'ÇÖKEN KÖPRÜ';
    m.ell(15, 9, 12.4, 7.4); m.ell(15, 9, 7.6, 3.8, 0);    // dış halka
    m.rect(12, 7, 7, 5); m.rect(14, 8, 3, 3, 0);           // ortadaki kaptan adası
    m.h(8, 11, 9, 7); m.h(19, 22, 9, 7);                   // adaya alçak geçitler
    m.v(15, 4, 6); m.set(15, 5, 9); m.v(15, 12, 14); m.set(15, 13, 9);   // lazerli köprüler
    [[7, 5], [23, 5], [7, 13], [23, 13], [11, 3], [19, 15]].forEach(function (c) { if (m.get(c[0], c[1])) m.set(c[0], c[1], 8); });
    m.h(1, 3, 9); m.set(1, 9, 2); m.h(27, 28, 9); m.set(28, 9, 5); m.set(29, 9, 3);
    m.set(13, 7, 4); m.at(6, 4, 4); m.at(24, 14, 4);
    m.chip(18, 11).chip(15, 2).chip(15, 16);
    m.e('sentinel', 15, 3, m.route([[8, 4], [22, 4], [25, 9], [22, 14], [8, 14], [5, 9]]));
    m.e('seeker', 20, 15, m.route([[10, 15], [20, 15]]));
    m.e('seeker', 13, 11, m.route([[13, 11], [18, 7]]));
    m.cam(4, 8, 1); m.cam(26, 10);
    m.e('seeker', 22, 4, m.route([[10, 3], [20, 3]]), 2);
    m.e('scanner', 25, 8, null, 3);
    return m;
  };
  // 165 — KAPSÜL HANGARI (final): iki yanında kapsül sıraları olan dev hangar
  BUILD[165] = function () {
    var m = Map2(34, 19); m.name = 'KAPSÜL HANGARI';
    m.rect(6, 3, 23, 13);
    [5, 13].forEach(function (z) { for (var x = 8; x < 27; x += 3) { m.set(x, z, 8); if (x % 2) m.set(x + 1, z, 8); } });
    m.rect(14, 8, 7, 3, 0); m.h(14, 20, 9, 7);             // ortadaki fırlatma kulesi ve altındaki kanal
    m.rect(1, 7, 3, 5); m.h(4, 5, 9);                      // doğuş
    m.rect(1, 1, 4, 3); m.h(5, 6, 3); m.rect(1, 15, 4, 3); m.h(5, 6, 15);   // jeneratör odaları
    m.door(5, 15); m.key(27, 4);
    m.h(29, 30, 9); m.set(30, 9, 5); m.rect(31, 8, 2, 3); m.set(32, 9, 3);
    m.set(1, 9, 2); m.set(2, 2, 4); m.set(2, 16, 4); m.set(28, 14, 4);
    m.set(5, 3, 9);
    m.chip(17, 4).chip(17, 14).chip(1, 1);
    m.darkRoom(6, 11, 12, 5);
    m.e('sentinel', 17, 7, m.route([[8, 7], [27, 7]]));
    m.e('sentinel', 17, 11, m.route([[27, 11], [8, 11]]));
    m.e('seeker', 12, 4, m.route([[7, 4], [28, 4]]));
    m.e('seeker', 22, 14, m.route([[7, 14], [27, 14]]));
    m.cam(28, 3); m.cam(7, 15, 1);
    m.e('seeker', 23, 9, m.route([[22, 9], [28, 9]]), 1);
    m.e('scanner', 26, 9, null, 2);
    m.e('seeker', 10, 9, m.route([[7, 9], [12, 9]]), 3);
    return m;
  };
  STORY[153] = 'Koridorun ortası uzaya açılmış. Kalan parçaların üstünden geçmek zorundasın.';
  STORY[157] = 'Ambar yanıyor. Dumanın içinde droneler seni zor görür, sen de onları.';
  STORY[161] = 'Köprü ikiye ayrılıyor. Buradan sonra geriye dönecek bir gemi yok.';
  STORY[165] = 'Dört bin kapsül, tek bir kapı. Hepsi seni bekliyor.';
  STORY[95] = 'Bu salondaki kapsüllerin hiçbiri açılmamış. Ya da açıldılar ve kimse çıkmadı.';
  STORY[115] = 'Koridorlarda adımların yankılanıyor. Bazı yankılar sana ait değil.';
  STORY[120] = 'Elif\'in sinyalini taşıyan anten burada. Biri onu bilerek susturmak istiyor.';
  STORY[125] = 'Pompalar çekirdeği soğutuyor. Durursa bütün gemi ısınır, senin devrelerin de.';
  STORY[135] = 'Çekirdeğin kabuğu. Bu surun ötesinde AXIOM\'un kalbi atıyor.';

  global.SpecialLevels = {
    has: function (n) { return !!BUILD[n]; },
    list: function () { return Object.keys(BUILD).map(Number); },
    build: compile
  };
})(typeof window !== 'undefined' ? window : this);
