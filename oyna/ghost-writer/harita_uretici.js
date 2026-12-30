/* =====================================================================================
 *  harita_uretici.js — GHOST-WRITER // NUR-01 bölüm üretici
 *
 *  100 güverteyi bölüm numarası + seçilen zorluğa göre DETERMİNİSTİK üretir.
 *  - Sadece gerekli alanlar: oda zinciri (doğuş → ... → fan kapısı → çıkış),
 *    terminal yan odaları, gerektiğinde kısa yol tünelleri. Ölü uç koridorlar budanır.
 *  - 1 → 100 kademeli zorlaşma; zorluk seçimi haritayı da büyütür/karmaşıklaştırır.
 *  - Bölüm türleri: EĞİTİM (yeni mekanik öğretir), NEFES ARASI (sakin), KRİTİK (zorlu), NORMAL.
 *  - Her harita doğrulanır (terminaller fansız ulaşılabilir, çıkış sadece fan kapısının
 *    ardında, tüneller gerçekten eğilmeyi gerektirir). Geçemezse başka tohumla tekrar denenir.
 *
 *  Karo kodları: 0 duvar, 1 zemin, 2 doğuş, 3 çıkış, 4 terminal, 5 fan, 7 alçak tünel, 8 alçak kasa
 * ===================================================================================== */
(function (global) {
  'use strict';

  var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ri(R, a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // ---------------------------------------------------------------------------------
  // Bölüm planı: tür, öğretilen mekanik, parametreler
  // ---------------------------------------------------------------------------------
  var TEACH = {
    1: { key: 'temel', tag: 'EĞİTİM: TEMELLER', story: 'İlk güverte. WASD ile ilerle, sarı terminale gidip [F] basılı tutarak jeneratörü tamir et. Fan durunca yeşil EXIT kapısına koş. Tek drone var; görüş konisine girme.' },
    2: { key: 'egilme', tag: 'YENİ: EĞİLME', story: 'Bu güvertede yol, sarı-siyah çizgili alçak bir bakım tünelinden geçiyor. [CTRL] basılı tut (ya da [C]) ve eğilerek geç. Droneler tünele sığamaz.' },
    3: { key: 'siper', tag: 'YENİ: SİPER', story: 'Alçak kasalar devriye odalarına dağılmış. Kasanın arkasında eğilirsen droneler seni göremez. Fark etme barı dolmadan saklan.' },
    4: { key: 'kosma', tag: 'YENİ: KOŞMA & SES', story: 'Uzun koridorlar. [SHIFT] ile koşabilirsin ama ayak seslerin uzağa yayılır ve dronelar sesi araştırır. Enerji barını izle.' },
    5: { key: 'tarayici', tag: 'YENİ: TARAYICI', story: 'Sabit tarayıcılar ilk kez burada. Yerlerinden kıpırdamazlar ama geniş bir açıyı döne döne süpürürler. Işık senden uzaklaşınca geç.' },
    8: { key: 'yem', tag: 'YENİ: DİKKAT DAĞITICI', story: 'Bir drone tam yolunun üstünde nöbet tutuyor. [Q] ile baktığın yöne ses yemi fırlat; drone oraya bakmaya gidince arkasından geç.' },
    11: { key: 'takedown', tag: 'YENİ: ETKİSİZ BIRAKMA', story: 'Bir drone seni görmeden ARKASINA geçersen [E] ile sessizce kapatabilirsin. Önünden denersen alarm çalar. Arkasında dururken drone üstünde [E] işareti çıkar.' },
    24: { key: 'lazer', tag: 'YENİ: LAZER BARİYERİ', story: 'Kırmızı lazer perdeleri belli aralıklarla açılıp kapanır. Açıkken içinden geçersen alarm çalar. Söndükleri anı bekle, sonra geç.' },
    29: { key: 'kamera', tag: 'YENİ: GÜVENLİK KAMERASI', story: 'Duvarlara monte kameralar sağa sola tarar. Seni tam görürse yakındaki droneları çağırır. Kameralar yürümez ama EMP ile kısa süre kör olurlar.' },
    37: { key: 'karanlik', tag: 'YENİ: KARANLIK BÖLGE', story: 'Bazı odaların ışıkları yanmıyor. Karanlıkta droneler seni çok daha geç fark eder ve daha yakından görmeleri gerekir. Karanlık senin dostun.' },
    41: { key: 'kart', tag: 'YENİ: KARTLI KAPI', story: 'Sarı kilitli bir kapı jeneratör odasını koruyor. Haritada bir yerde sarı ANAHTAR KART var; onu al, kapıya yaklaşınca kendiliğinden açılır.' },
    14: { key: 'muhafiz', tag: 'YENİ: MUHAFIZ', story: 'Muhafız droneler daha yavaş ama daha uzağı görür ve koridorları uzun rotalarla tarar. Rotasını radarda [M] izle.' },
    18: { key: 'emp', tag: 'YENİ: EMP', story: 'Sıkışırsan [X] ile EMP patlat: yakındaki droneler kısa süre devre dışı kalır. Bekleme süresi uzun, akıllıca kullan.' },
    44: { key: 'coklu', tag: 'YENİ: ÇOKLU JENERATÖR', story: 'Bu güverteden itibaren fanları durdurmak için BİRDEN FAZLA jeneratörü tamir etmen gerekiyor. Üst bardaki sayacı takip et.' },
    71: { key: 'kisayol', tag: 'YENİ: GİZLİ GEÇİTLER', story: 'Derin güvertelerde korunan odaların etrafından dolaşan gizli bakım tünelleri var. Radarda sarı çizgileri ara.' },
    21: { key: 'kayma', tag: 'YENİ: SİPERDEN KAYMA', story: 'Alçak bir kasaya yaklaşıp [SPACE] bas: üstünden kayarak öbür tarafa geçersin. Bazı duvarlarda kasayla kapatılmış delikler var; bunlar sadece senin kullanabileceğin kısa yollar. Droneler kasanın üstünden geçemez, ama kayarken biraz ses çıkarırsın.' },
    78: { key: 'uclu', tag: 'ÜÇLÜ JENERATÖR', story: 'Çekirdeğe yaklaşıyorsun. Üç jeneratör, sıkı devriyeler. Acele etme, önce planla.' }
  };

  // Özel bölümler elle çizildi; oyuncunun henüz öğrenmediği mekanikler o bölümden çıkarılır (150 güverte öğretim sırası)
  function teachSafe(out, n) {
    var g = out.raw.map(function (r) { return r.split(''); });
    var termCap = n >= 78 ? 9 : (n >= 44 ? 2 : 1), terms = 0;
    for (var z = 0; z < g.length; z++) for (var x = 0; x < g[z].length; x++) {
      var v = g[z][x];
      if (v === '9' && n < 24) g[z][x] = '1';            // lazer
      if (v === '8' && n < 21) g[z][x] = '0';            // kayılabilir kasa
      if (v === '4') { terms++; if (terms > termCap) g[z][x] = '1'; }
    }
    out.raw = g.map(function (r) { return r.join(''); });
    if (n < 37) out.darkRooms = [];
    if (n < 41) { out.doors = []; out.keys = []; }
    out.enemies = (out.enemies || []).filter(function (e) { return !(e.type === 'camera' && n < 29); }).map(function (e) { if (e.type === 'sentinel' && n < 14) e.type = 'seeker'; if (e.type === 'scanner' && n < 5) e.type = 'seeker'; return e; });
    out.terminals = (out.terminals || []).filter(function (t) { return g[t.z] && g[t.z][t.x] === '4'; });
    return out;
  }

  function planFor(n, diff) {
    var p = Math.min(1, (n - 1) / 149);                      // 0..1 ilerleme (150 güverte)
    var kind = 'normal';
    if (TEACH[n]) kind = 'egitim';
    else if (n % 10 === 6) kind = 'nefes';
    else if (n % 10 === 0) kind = 'kritik';

    var c = 0.08 + p * 0.82 + diff * 0.06;      // karmaşıklık
    if (kind === 'kritik') c += 0.12;
    if (kind === 'nefes') c *= 0.45;
    if (kind === 'egitim') c = Math.min(c, 0.12 + p * 0.6);
    c = clamp(c, 0.05, 1.1);

    var W = 22, H = 15;
    if (n > 30 || (diff >= 2 && n > 20)) { W = 26; H = 17; }
    if (n > 80 || (diff >= 3 && n > 55)) { W = 30; H = 19; }
    if (kind === 'nefes' || n <= 4) { W = 22; H = 15; }

    var terminals = n >= 78 ? 3 : (n >= 44 ? 2 : 1);
    if (kind === 'kritik' && n >= 78) terminals = Math.min(3, terminals + 1);
    if (kind === 'nefes') terminals = 1;

    var enemies = Math.round(1 + c * 8.5);
    if (kind === 'normal' || kind === 'kritik') enemies += [0, 0, 1, 2][diff] || 0;   // zorluk: daha kalabalık güverteler
    if (kind === 'nefes') enemies = n > 30 ? 1 : 0;
    if (n <= 2) enemies = 1;
    if (n === 3 || n === 4) enemies = 2;

    return {
      n: n, diff: diff, kind: kind, teach: TEACH[n] || null, c: c, W: W, H: H,
      mainRooms: clamp(2 + Math.round(c * 3.6) + (diff >= 2 && kind !== 'egitim' && kind !== 'nefes' ? 1 : 0), 2, 6),
      terminals: terminals,
      enemies: enemies,
      scanners: n >= 5,
      sentinels: n >= 14,
      requiredCrawl: n === 2 || (n > 2 && kind !== 'nefes' && n % 3 === 2),
      bypassTunnels: n >= 71 || (n >= 40 && c > 0.55),
      covers: n >= 3,
      vaults: n >= 21 && kind !== 'nefes' ? (n === 21 ? 3 : (c > 0.6 ? 3 : 2)) : 0,
      darkRooms: n >= 37 && kind !== 'nefes' ? (n === 37 ? 2 : (c > 0.5 ? 2 : 1)) : 0,
      doors: n >= 41 && kind !== 'nefes' && (n === 41 || n % 2 === 1 || kind === 'kritik') ? 1 : 0,
      lasers: n >= 24 && kind !== 'nefes' ? (n === 24 ? 2 : Math.round(c * 3.2)) : 0,
      cameras: n >= 29 && kind !== 'nefes' ? (n === 29 ? 2 : Math.round(c * 2.4)) : 0,
      crawlGates: (n >= 6 && (kind === 'normal' || kind === 'kritik')) ? (n % 2 === 0 ? 1 : (c > 0.6 ? 1 : 0)) + (kind === 'kritik' && n >= 40 ? 1 : 0) : 0,
      corridorWide: c < 0.3 ? 0.5 : 0.15
    };
  }

  // ---------------------------------------------------------------------------------
  // Yardımcılar
  // ---------------------------------------------------------------------------------
  function bfs(g, sx, sz, pass) {
    var H = g.length, W = g[0].length;
    var dist = new Int32Array(W * H).fill(-1);
    var q = [sz * W + sx]; dist[sz * W + sx] = 0;
    for (var h = 0; h < q.length; h++) {
      var id = q[h], x = id % W, z = (id / W) | 0;
      for (var k = 0; k < 4; k++) {
        var nx = x + D4[k][0], nz = z + D4[k][1];
        if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue;
        var nid = nz * W + nx;
        if (dist[nid] !== -1 || !pass(g[nz][nx])) continue;
        dist[nid] = dist[id] + 1; q.push(nid);
      }
    }
    return { dist: dist, W: W, count: q.length, at: function (x, z) { return dist[z * W + x]; } };
  }
  var PASS_NOFAN = function (v) { return v !== 0 && v !== 5 && v !== 8; };
  var PASS_ALL = function (v) { return v !== 0 && v !== 8; };
  var PASS_STAND = function (v) { return v !== 0 && v !== 8 && v !== 7; };
  var PASS_STAND_NOFAN = function (v) { return v !== 0 && v !== 8 && v !== 7 && v !== 5; };

  function carveRect(g, r) {
    var shape = r.shape || 'rect';
    var cx = r.x + r.w / 2, cz = r.z + r.h / 2;
    var hx = Math.floor(r.w / 2), hz = Math.floor(r.h / 2);
    for (var z = r.z; z < r.z + r.h; z++) for (var x = r.x; x < r.x + r.w; x++) {
      var ok = true;
      if (shape === 'ellipse') {
        var ex = (x + 0.5 - cx) / (r.w / 2), ez = (z + 0.5 - cz) / (r.h / 2);
        ok = ex * ex + ez * ez <= 1.08;
      } else if (shape === 'round') {
        var cornerX = (x === r.x || x === r.x + r.w - 1), cornerZ = (z === r.z || z === r.z + r.h - 1);
        ok = !(cornerX && cornerZ);
      } else if (shape === 'L') {
        ok = (z <= r.z + hz) || (x <= r.x + hx);
      }
      if (ok) g[z][x] = 1;
    }
    // merkez karo her zaman açık (koridorlar merkeze bağlanır)
    g[r.z + hz][r.x + hx] = 1;
  }
  function pickShape(R, r, c) {
    if (r.w < 4 || r.h < 4) return R() < 0.5 ? 'rect' : 'round';
    var t = R();
    if (t < 0.38) return 'ellipse';
    if (t < 0.66) return 'round';
    if (t < 0.66 + 0.18 * c) return 'L';
    return 'rect';
  }
  // Odayı dik bir duvarla ikiye böl; tek geçit alçak tünel (7) — altından eğilerek geçilir
  function addCrawlGate(g, r, crawl) {
    if (r.w < 5) return false;
    var gx = r.x + Math.floor(r.w / 2) + (r.w % 2 ? 0 : -1);
    var hz = r.z + Math.floor(r.h / 2);
    var any = false;
    for (var z = r.z - 1; z <= r.z + r.h; z++) {
      if (!g[z] || g[z][gx] === undefined) continue;
      var v = g[z][gx];
      if (v === 1) { g[z][gx] = (z === hz) ? 7 : 0; any = true; }
      else if (v !== 0) return false;
    }
    if (!any || g[hz][gx] !== 7) return false;
    crawl.push({ x: gx, z: hz });
    return true;
  }
  function center(r) { return { x: r.x + Math.floor(r.w / 2), z: r.z + Math.floor(r.h / 2) }; }
  function inRoom(r, x, z) { return x >= r.x && x < r.x + r.w && z >= r.z && z < r.z + r.h; }

  // L şeklinde koridor; oyulan karoları (odaların dışında kalanlar) döndürür
  function carveCorridor(g, a, b, R, rooms, wide) {
    var tiles = [];
    var horizFirst = R() < 0.5;
    var x = a.x, z = a.z;
    function put(px, pz) {
      if (g[pz][px] === 0) { g[pz][px] = 1; tiles.push({ x: px, z: pz }); }
      else if (!rooms.some(function (r) { return inRoom(r, px, pz); })) tiles.push({ x: px, z: pz });
    }
    function stepX() { while (x !== b.x) { x += x < b.x ? 1 : -1; put(x, z); if (wide && z + 1 < g.length - 1) { if (g[z + 1][x] === 0) g[z + 1][x] = 1; } } }
    function stepZ() { while (z !== b.z) { z += z < b.z ? 1 : -1; put(x, z); } }
    if (horizFirst) { stepX(); stepZ(); } else { stepZ(); stepX(); }
    return tiles.filter(function (t) { return !rooms.some(function (r) { return inRoom(r, t.x, t.z); }); });
  }

  function overlaps(a, b, pad) {
    return a.x - pad < b.x + b.w && a.x + a.w + pad > b.x && a.z - pad < b.z + b.h && a.z + a.h + pad > b.z;
  }

  // ---------------------------------------------------------------------------------
  // Tek deneme: haritayı kur
  // ---------------------------------------------------------------------------------
  function attempt(P, R) {
    var W = P.W, H = P.H;
    var g = [];
    for (var z = 0; z < H; z++) { g.push([]); for (var x = 0; x < W; x++) g[z].push(0); }

    // --- Ana oda zinciri (soldan sağa) ---
    var rooms = [];
    var spawnRoom = { x: 1, z: ri(R, 2, H - 6), w: 3, h: 3, role: 'spawn' };
    rooms.push(spawnRoom);
    var exitRoom = { w: 3, h: 3, role: 'exit' };
    exitRoom.x = W - 1 - exitRoom.w;
    exitRoom.z = ri(R, 2, H - 2 - exitRoom.h);

    var k = P.mainRooms;
    var x0 = spawnRoom.x + spawnRoom.w + 2, x1 = exitRoom.x - 4;   // fan koridoru için boşluk
    var seg = (x1 - x0) / k;
    var main = [];
    for (var i = 0; i < k; i++) {
      var placed = null;
      for (var t = 0; t < 30 && !placed; t++) {
        var rw = ri(R, 3, Math.max(3, Math.min(6, Math.floor(seg))));
        var rh = ri(R, 3, Math.min(7, H - 4));
        var rx = Math.floor(x0 + i * seg + R() * Math.max(0, seg - rw));
        var rz = ri(R, 1, H - 1 - rh);
        var cand = { x: rx, z: rz, w: rw, h: rh, role: 'main', idx: i };
        cand.shape = pickShape(R, cand, P.c);
        if (rx < 1 || rx + rw > W - 1) continue;
        if (rooms.concat(main, [exitRoom]).some(function (o) { return overlaps(cand, o, 1); })) continue;
        placed = cand;
      }
      if (!placed) return null;
      main.push(placed);
    }
    rooms = rooms.concat(main);
    rooms.forEach(function (r) { carveRect(g, r); });

    // Ana bağlantılar (zincir köprüleri)
    var chain = [spawnRoom].concat(main);
    var links = [];
    for (var j = 0; j < chain.length - 1; j++) {
      var tl = carveCorridor(g, center(chain[j]), center(chain[j + 1]), R, rooms.concat([exitRoom]), R() < P.corridorWide);
      links.push({ a: j, b: j + 1, tiles: tl });
    }

    // --- Fan kapısı → çıkış odası (tek giriş) ---
    var last = chain[chain.length - 1];
    var lc = center(last);
    var gateZ = exitRoom.z + 1;
    // son odadan çıkış odasının hizasına dikey, sonra yatay koridor
    var fanTiles = [];
    var cx = last.x + last.w;               // son odanın sağ kenarından çık
    var startZ = clamp(gateZ, last.z, last.z + last.h - 1);
    for (var xx = cx; xx < exitRoom.x; xx++) { if (g[startZ][xx] === 0) g[startZ][xx] = 1; }
    // yuvarlak odalarda kenar karosu boş olabilir: içeriye kadar bağla
    for (var xl = cx - 1; xl > last.x && g[startZ][xl] === 0; xl--) g[startZ][xl] = 1;
    if (startZ !== gateZ) {
      var vx = exitRoom.x - 2;
      for (var zz = Math.min(startZ, gateZ); zz <= Math.max(startZ, gateZ); zz++) g[zz][vx] = 1;
      for (var xx2 = vx; xx2 < exitRoom.x; xx2++) g[gateZ][xx2] = 1;
      // vx'in sağındaki startZ satırını kapat (gereksiz uç)
      for (var xx3 = vx + 1; xx3 < exitRoom.x; xx3++) if (startZ !== gateZ) g[startZ][xx3] = 0;
    }
    carveRect(g, exitRoom);
    // fanlar: çıkış odasının hemen solundaki 1-2 karo
    var fanCount = P.n >= 40 ? 2 : 1;
    for (var f = 1; f <= fanCount; f++) { if (g[gateZ][exitRoom.x - f] === 1) { g[gateZ][exitRoom.x - f] = 5; fanTiles.push({ x: exitRoom.x - f, z: gateZ }); } }
    if (!fanTiles.length) return null;
    // çıkış kapısı: odanın sağ duvarına bitişik orta karo
    var ex = { x: exitRoom.x + exitRoom.w - 1, z: exitRoom.z + 1 };
    g[ex.z][ex.x] = 3;

    // --- Terminal yan odaları (sadece gerekli olanlar) ---
    var termTiles = [];
    var hosts = main.slice().sort(function () { return R() - 0.5; });
    for (var tI = 0; tI < P.terminals; tI++) {
      var host = hosts[tI % hosts.length];
      var side = null;
      for (var tt = 0; tt < 40 && !side; tt++) {
        var sw = ri(R, 2, 4), sh = ri(R, 2, 3);
        var up = R() < 0.5;
        var sx = clamp(host.x + ri(R, -1, host.w - 1), 1, W - 1 - sw);
        var sz = up ? host.z - sh - ri(R, 2, 3) : host.z + host.h + ri(R, 2, 3);
        if (sz < 1 || sz + sh > H - 1) continue;
        var sr = { x: sx, z: sz, w: sw, h: sh, role: 'term', host: host, shape: (sw >= 3 && sh >= 3 && R() < 0.5) ? 'round' : 'rect' };
        if (rooms.concat([exitRoom]).some(function (o) { return overlaps(sr, o, 1); })) continue;
        // koridor çıkış odasına değmesin
        side = sr;
      }
      if (side) {
        rooms.push(side);
        carveRect(g, side);
        var tl2 = carveCorridor(g, center(host), center(side), R, rooms.concat([exitRoom]), false);
        links.push({ a: -1, b: -1, tiles: tl2, side: true });
        // terminal: yan odanın koridordan en uzak köşesi
        var far = null, best = -1, hc = center(host);
        for (var z2 = side.z; z2 < side.z + side.h; z2++) for (var x2 = side.x; x2 < side.x + side.w; x2++) {
          if (g[z2][x2] !== 1) continue;
          var d = Math.abs(x2 - hc.x) + Math.abs(z2 - hc.z);
          if (d > best) { best = d; far = { x: x2, z: z2 }; }
        }
        if (!far) return null;
        g[far.z][far.x] = 4; termTiles.push(far);
      } else {
        // yer yoksa ana odanın bir köşesine
        var corner = { x: host.x + (R() < 0.5 ? 0 : host.w - 1), z: host.z + (R() < 0.5 ? 0 : host.h - 1) };
        if (g[corner.z][corner.x] !== 1) return null;
        g[corner.z][corner.x] = 4; termTiles.push(corner);
      }
    }

    // --- Doğuş ---
    var sp = { x: spawnRoom.x + 1, z: spawnRoom.z + 1 };
    g[sp.z][sp.x] = 2;

    // --- Ölü uç budama: hiçbir şeye çıkmayan koridor uçlarını kapat ---
    var changed = true;
    while (changed) {
      changed = false;
      for (var z3 = 1; z3 < H - 1; z3++) for (var x3 = 1; x3 < W - 1; x3++) {
        if (g[z3][x3] !== 1) continue;
        if (rooms.concat([exitRoom]).some(function (r) { return inRoom(r, x3, z3); })) continue;
        var nb = 0;
        for (var q = 0; q < 4; q++) if (g[z3 + D4[q][1]][x3 + D4[q][0]] !== 0) nb++;
        if (nb <= 1) { g[z3][x3] = 0; changed = true; }
      }
    }

    // --- Tüneller ---
    var crawl = [];
    function toCrawl(tiles, maxLen) {
      var cands = tiles.filter(function (t) { return g[t.z][t.x] === 1; });
      if (cands.length < 1) return false;
      var mid = Math.floor(cands.length / 2);
      var s0 = Math.max(0, mid - Math.floor(maxLen / 2));
      var used = cands.slice(s0, s0 + maxLen);
      used.forEach(function (t) { g[t.z][t.x] = 7; crawl.push(t); });
      // geniş koridorda paralel şerit tüneli atlatmasın: yan komşu koridor karolarını da tünel yap
      used.forEach(function (t) {
        for (var q2 = 0; q2 < 4; q2++) {
          var nx = t.x + D4[q2][0], nz = t.z + D4[q2][1];
          if (g[nz] && g[nz][nx] === 1 && !rooms.concat([exitRoom]).some(function (r) { return inRoom(r, nx, nz); })) {
            var straight = used.some(function (u) { return u.x === nx && u.z === nz; });
            if (!straight) { g[nz][nx] = 7; crawl.push({ x: nx, z: nz }); }
          }
        }
      });
      return used.length > 0;
    }
    if (P.requiredCrawl) {
      // zincirdeki köprü bağlantılardan birini tünel yap
      var bridges = links.filter(function (l) { return !l.side && l.tiles.length >= 2; });
      if (bridges.length) toCrawl(bridges[ri(R, 0, bridges.length - 1)].tiles, P.n === 2 ? 3 : ri(R, 2, 3));
    }
    if (P.bypassTunnels && main.length >= 3) {
      // korunan odanın etrafından dolaşan gizli tünel (i → i+2)
      var a = ri(R, 0, main.length - 3);
      var A = center(main[a]), B = center(main[a + 2]);
      var off = (main[a + 1].z > H / 2) ? -1 : 1;
      var lane = clamp(off < 0 ? Math.min(main[a].z, main[a + 1].z, main[a + 2].z) - 2 : Math.max(main[a].z + main[a].h, main[a + 1].z + main[a + 1].h, main[a + 2].z + main[a + 2].h) + 1, 1, H - 2);
      var path = [];
      var okLane = true;
      for (var zz4 = Math.min(A.z, lane); zz4 <= Math.max(A.z, lane); zz4++) path.push({ x: A.x, z: zz4 });
      for (var xx4 = Math.min(A.x, B.x); xx4 <= Math.max(A.x, B.x); xx4++) path.push({ x: xx4, z: lane });
      for (var zz5 = Math.min(B.z, lane); zz5 <= Math.max(B.z, lane); zz5++) path.push({ x: B.x, z: zz5 });
      path.forEach(function (t) { if (t.z < 1 || t.z > H - 2 || inRoom(exitRoom, t.x, t.z)) okLane = false; });
      if (okLane) {
        path.forEach(function (t) {
          if (g[t.z][t.x] === 0) { g[t.z][t.x] = 7; crawl.push(t); }
        });
      }
    }

    // --- Dik duvar + altından eğilerek geçilen geçit (bazı odalarda) ---
    if (P.crawlGates > 0) {
      var gateRooms = main.filter(function (r) { return r.w >= 5; }).sort(function () { return R() - 0.5; });
      var made = 0;
      for (var gi = 0; gi < gateRooms.length && made < P.crawlGates; gi++) {
        var snap = g.map(function (row) { return row.slice(); });
        var before = crawl.length;
        if (!addCrawlGate(g, gateRooms[gi], crawl)) { for (var rz2 = 0; rz2 < H; rz2++) g[rz2] = snap[rz2]; crawl.length = before; continue; }
        // terminal/çıkış hâlâ ulaşılabilir mi (eğilerek)?
        var chk = bfs(g, sp.x, sp.z, PASS_ALL);
        var okAll = chk.at(ex.x, ex.z) >= 0 && termTiles.every(function (t3) { return chk.at(t3.x, t3.z) >= 0; });
        if (!okAll) { for (var rz3 = 0; rz3 < H; rz3++) g[rz3] = snap[rz3]; crawl.length = before; continue; }
        made++;
      }
    }

    // --- Kasalar (siper) ---
    var covers = [];
    if (P.covers) {
      var nCov = clamp(Math.round(1 + P.c * 6), 1, 8);
      if (P.teach && P.teach.key === 'siper') nCov = 5;
      var baseCount = bfs(g, sp.x, sp.z, PASS_ALL).count;
      var cands = [];
      main.forEach(function (r) {
        for (var z5 = r.z; z5 < r.z + r.h; z5++) for (var x5 = r.x; x5 < r.x + r.w; x5++) {
          if (g[z5][x5] !== 1) continue;
          var nearSpecial = false;
          for (var dz = -1; dz <= 1; dz++) for (var dx = -1; dx <= 1; dx++) { var v = g[z5 + dz][x5 + dx]; if (v >= 2 && v !== 6) nearSpecial = true; }
          if (nearSpecial) continue;
          cands.push({ x: x5, z: z5, s: R() });
        }
      });
      cands.sort(function (p, q2) { return p.s - q2.s; });
      for (var ci = 0; ci < cands.length && covers.length < nCov; ci++) {
        var cc = cands[ci];
        if (covers.some(function (o) { return Math.abs(o.x - cc.x) + Math.abs(o.z - cc.z) < 3; })) continue;
        g[cc.z][cc.x] = 8;
        var after = bfs(g, sp.x, sp.z, PASS_ALL).count;
        if (after !== baseCount - 1) { g[cc.z][cc.x] = 1; continue; }
        baseCount = after; covers.push({ x: cc.x, z: cc.z });
      }
    }

    // --- Lazer bariyerleri (düz koridor karoları, kod 9) ---
    var allRooms = rooms.concat([exitRoom]);
    var nearSpawn = function (x, z, d) { return Math.abs(x - sp.x) + Math.abs(z - sp.z) < d; };
    if (P.lasers > 0) {
      var lc = [];
      for (var lz = 1; lz < H - 1; lz++) for (var lx = 1; lx < W - 1; lx++) {
        if (g[lz][lx] !== 1 || nearSpawn(lx, lz, 5)) continue;
        if (allRooms.some(function (r) { return inRoom(r, lx, lz); })) continue;
        var hor = g[lz][lx - 1] !== 0 && g[lz][lx + 1] !== 0 && g[lz - 1][lx] === 0 && g[lz + 1][lx] === 0;
        var ver = g[lz - 1][lx] !== 0 && g[lz + 1][lx] !== 0 && g[lz][lx - 1] === 0 && g[lz][lx + 1] === 0;
        if (!hor && !ver) continue;
        var nb9 = false; for (var q9 = 0; q9 < 4; q9++) { var vv = g[lz + D4[q9][1]][lx + D4[q9][0]]; if (vv >= 2 && vv !== 6) nb9 = true; }
        if (!nb9) lc.push({ x: lx, z: lz, s: R() });
      }
      lc.sort(function (a9, b9) { return a9.s - b9.s; });
      var placedL = [];
      for (var li = 0; li < lc.length && placedL.length < P.lasers; li++) {
        if (placedL.some(function (o) { return Math.abs(o.x - lc[li].x) + Math.abs(o.z - lc[li].z) < 4; })) continue;
        g[lc[li].z][lc[li].x] = 9; placedL.push(lc[li]);
      }
    }

    // --- Doğrulama ---
    var vNo = bfs(g, sp.x, sp.z, PASS_NOFAN);
    for (var vt = 0; vt < termTiles.length; vt++) if (vNo.at(termTiles[vt].x, termTiles[vt].z) < 0) return null;
    if (vNo.at(ex.x, ex.z) >= 0) return null;                 // fan kapısı atlanabiliyor
    var vAll = bfs(g, sp.x, sp.z, PASS_ALL);
    if (vAll.at(ex.x, ex.z) < 0) return null;
    if (P.requiredCrawl) {
      var vS = bfs(g, sp.x, sp.z, PASS_STAND);
      if (vS.at(ex.x, ex.z) >= 0) {
        // tünel zorunlu değil — terminallerden biri tünel arkasında mı? değilse geçersiz
        var vSN = bfs(g, sp.x, sp.z, PASS_STAND_NOFAN);
        var anyBehind = termTiles.some(function (tt2) { return vSN.at(tt2.x, tt2.z) < 0; });
        if (!anyBehind) return null;
      }
    }

    // --- Droneler ---
    var en = [];
    var navOk = function (x, z) { var v = g[z] && g[z][x]; return v === 1 || v === 4 || v === 6; };
    var spawnD = bfs(g, sp.x, sp.z, PASS_STAND);
    var tooClose = function (x, z) { return Math.abs(x - sp.x) + Math.abs(z - sp.z) < 7; };
    var guardRooms = main.slice().concat(rooms.filter(function (r) { return r.role === 'term'; }));
    var types = ['seeker'];
    if (P.sentinels) types.push('sentinel');
    var scannerBudget = P.scanners ? Math.max(1, Math.round(P.enemies * 0.25)) : 0;
    if (P.teach && P.teach.key === 'tarayici') scannerBudget = 1;
    function roomTiles(r) { var a2 = []; for (var z6 = r.z; z6 < r.z + r.h; z6++) for (var x6 = r.x; x6 < r.x + r.w; x6++) if (navOk(x6, z6)) a2.push({ tx: x6, ty: z6 }); return a2; }

    for (var e = 0; e < P.enemies; e++) {
      var room = guardRooms[(e + ri(R, 0, 1)) % guardRooms.length];
      if (P.teach && (P.teach.key === 'temel' || P.teach.key === 'egilme')) room = main[main.length - 1];
      var okT = function (t) { return !tooClose(t.tx, t.ty) && spawnD.at(t.tx, t.ty) >= 0; };
      var tiles = roomTiles(room).filter(okT);
      for (var gr = 0; gr < guardRooms.length && !tiles.length; gr++) { room = guardRooms[gr]; tiles = roomTiles(room).filter(okT); }
      if (!tiles.length) continue;
      var type;
      if (scannerBudget > 0 && (e % 3 === 1 || (P.teach && P.teach.key === 'tarayici'))) { type = 'scanner'; scannerBudget--; }
      else type = types[(e + P.n) % types.length];
      if (P.teach && P.teach.key === 'muhafiz' && e === 0) type = 'sentinel';
      var st = tiles[ri(R, 0, tiles.length - 1)];
      var patrol = [st];
      if (type !== 'scanner') {
        // seeker: oda içinde köşeler arası; sentinel: komşu odaya uzanan uzun rota
        var corners = [
          { tx: room.x, ty: room.z }, { tx: room.x + room.w - 1, ty: room.z },
          { tx: room.x + room.w - 1, ty: room.z + room.h - 1 }, { tx: room.x, ty: room.z + room.h - 1 }
        ].filter(function (cn) { return navOk(cn.tx, cn.ty); });
        if (type === 'sentinel' && room.role === 'main') {
          var ni = main.indexOf(room);
          var other = main[ni + 1] || main[ni - 1];
          if (other) { var oc = center(other); if (navOk(oc.x, oc.z)) patrol.push({ tx: oc.x, ty: oc.z }); }
        } else if (corners.length) {
          patrol.push(corners[ri(R, 0, corners.length - 1)]);
        }
        if (P.teach && P.teach.key === 'yem') {
          // yolun üstünde nöbet: sabit gibi duran devriye (aynı noktada bekler)
          patrol = [st];
        }
      }
      en.push({ type: type, tx: st.tx, ty: st.ty, patrol: patrol });
    }
    if (P.enemies > 0 && en.length === 0) return null;

    // --- Güvenlik kameraları: oda kenarında, duvara monte, odaya bakar ---
    if (P.cameras > 0) {
      var camC = [];
      main.forEach(function (r) {
        for (var cz2 = r.z; cz2 < r.z + r.h; cz2++) for (var cx2 = r.x; cx2 < r.x + r.w; cx2++) {
          if (g[cz2][cx2] !== 1 || tooClose(cx2, cz2)) continue;
          for (var qd = 0; qd < 4; qd++) {
            if (g[cz2 + D4[qd][1]][cx2 + D4[qd][0]] !== 0) continue;
            // duvar yönü (wx,wz) → odaya bakış açısı
            camC.push({ tx: cx2, ty: cz2, face: Math.atan2(-D4[qd][0], -D4[qd][1]), s: R() });
            break;
          }
        }
      });
      camC.sort(function (a8, b8) { return a8.s - b8.s; });
      var camPlaced = [];
      for (var ck = 0; ck < camC.length && camPlaced.length < P.cameras; ck++) {
        var cc8 = camC[ck];
        if (camPlaced.some(function (o) { return Math.abs(o.tx - cc8.tx) + Math.abs(o.ty - cc8.ty) < 6; })) continue;
        if (en.some(function (o) { return o.tx === cc8.tx && o.ty === cc8.ty; })) continue;
        camPlaced.push(cc8);
        en.push({ type: 'camera', tx: cc8.tx, ty: cc8.ty, patrol: [], face: cc8.face });
      }
    }

    // --- Karanlık odalar ---
    var darkRooms = [];
    if (P.darkRooms > 0) {
      main.slice().sort(function () { return R() - 0.5; }).slice(0, P.darkRooms).forEach(function (r) {
        darkRooms.push({ x: r.x, z: r.z, w: r.w, h: r.h });
      });
    }

    // --- Kartlı kapı: bir jeneratör odasının koridoruna kilitli kapı, kart başka yerde ---
    var doors = [], keys = [];
    if (P.doors > 0) {
      var sideLinks = links.filter(function (l) { return l.side && l.tiles.length >= 1; });
      for (var dl = 0; dl < sideLinks.length && !doors.length; dl++) {
        var cand = sideLinks[dl].tiles.filter(function (t) { return g[t.z][t.x] === 1; });
        if (!cand.length) continue;
        var dt = cand[0];
        var blocked = function (v, x, z) { return false; };
        var passNoDoor = function (fn) { return function (v) { return fn(v); }; };
        // kapı kapalıyken erişilebilirlik (fan da kapalı)
        g[dt.z][dt.x] = 0;
        var reachD = bfs(g, sp.x, sp.z, PASS_NOFAN);
        // kayma hesaba katılır: kasaların (8) üstünden kayarak da kilitli jeneratöre varılamamalı
        var reachDV = bfs(g, sp.x, sp.z, function (v) { return v !== 0 && v !== 5; });
        var locksTerm = termTiles.some(function (t) { return reachDV.at(t.x, t.z) < 0; });
        var allTermStill = termTiles.every(function (t) { return true; });
        if (locksTerm) {
          // kart: kapı kapalıyken ulaşılabilen, doğuştan uzak bir karo
          var kc = [];
          for (var kz = 1; kz < H - 1; kz++) for (var kx = 1; kx < W - 1; kx++) {
            if (g[kz][kx] !== 1 || nearSpawn(kx, kz, 5)) continue;
            var dd = reachD.at(kx, kz);
            if (dd < 0) continue;
            kc.push({ x: kx, z: kz, s: dd + R() * 4 });
          }
          kc.sort(function (a6, b6) { return b6.s - a6.s; });
          // drone devriyeleri kapıdan geçmesin (geçen devriye noktasını kaldır)
          var reachAll = bfs(g, sp.x, sp.z, PASS_ALL);
          en.forEach(function (e2) {
            if (e2.type === 'camera') return;
            var startSide = reachAll.at(e2.tx, e2.ty) >= 0;
            e2.patrol = (e2.patrol || []).filter(function (pp) { return (reachAll.at(pp.tx, pp.ty) >= 0) === startSide; });
            if (!e2.patrol.length) e2.patrol = [{ tx: e2.tx, ty: e2.ty }];
          });
          if (kc.length) { doors.push({ x: dt.x, z: dt.z }); keys.push({ x: kc[0].x, z: kc[0].z }); }
        }
        g[dt.z][dt.x] = 1;
      }
    }

    if (P.teach && P.teach.key === 'kart' && !doors.length) return null;   // eğitim bölümünde kapı şart

    // --- Kayma kısayolları: tek kalınlıktaki duvar deliğine alçak kasa (8). Sadece oyuncu üstünden kayarak geçer. ---
    var vaultTiles = [];
    if (P.vaults > 0) {
      var PASS_V = function (v) { return v !== 0; };
      var PASS_V_NOFAN = function (v) { return v !== 0 && v !== 5; };
      var doorWall = function (fn) { doors.forEach(function (d) { g[d.z][d.x] = 0; }); var r0 = fn(); doors.forEach(function (d) { g[d.z][d.x] = 1; }); return r0; };
      var lockedT = doorWall(function () { var b0 = bfs(g, sp.x, sp.z, PASS_ALL); return termTiles.filter(function (t) { return b0.at(t.x, t.z) < 0; }); });
      var walk = function (v) { return v === 1 || v === 6; };
      var vc = [];
      for (var vz = 2; vz < H - 2; vz++) for (var vx = 2; vx < W - 2; vx++) {
        if (g[vz][vx] !== 0) continue;
        var hor = walk(g[vz][vx - 1]) && walk(g[vz][vx + 1]) && g[vz - 1][vx] === 0 && g[vz + 1][vx] === 0;
        var ver = walk(g[vz - 1][vx]) && walk(g[vz + 1][vx]) && g[vz][vx - 1] === 0 && g[vz][vx + 1] === 0;
        if (!hor && !ver) continue;
        if (inRoom(exitRoom, vx, vz) || nearSpawn(vx, vz, 4)) continue;
        var a = hor ? { x: vx - 1, z: vz } : { x: vx, z: vz - 1 }, b = hor ? { x: vx + 1, z: vz } : { x: vx, z: vz + 1 };
        var da = bfs(g, a.x, a.z, PASS_ALL).at(b.x, b.z);
        if (da >= 0 && da < 12) continue;                         // kısa yol değilse anlamsız
        vc.push({ x: vx, z: vz, s: (da < 0 ? 0 : -da) + R() * 6 });
      }
      vc.sort(function (p1, p2) { return p1.s - p2.s; });
      for (var vi = 0; vi < vc.length && vaultTiles.length < P.vaults; vi++) {
        var vt = vc[vi];
        if (vaultTiles.some(function (o) { return Math.abs(o.x - vt.x) + Math.abs(o.z - vt.z) < 6; })) continue;
        g[vt.z][vt.x] = 8;
        var okV = bfs(g, sp.x, sp.z, PASS_V_NOFAN).at(ex.x, ex.z) < 0 &&            // fan hâlâ çıkışı kapatıyor
                  doorWall(function () { var b1 = bfs(g, sp.x, sp.z, PASS_V); return lockedT.every(function (t) { return b1.at(t.x, t.z) < 0; }); });
        if (!okV) { g[vt.z][vt.x] = 0; continue; }
        vaultTiles.push({ x: vt.x, z: vt.z }); covers.push({ x: vt.x, z: vt.z });
      }
      if (P.teach && P.teach.key === 'kayma' && !vaultTiles.length) return null;
    }

    // --- Veri çipleri: ana yoldan en çok sapma gerektiren 3 nokta (keşfi ödüllendirir) ---
    var chips = [];
    var dS = bfs(g, sp.x, sp.z, PASS_ALL), dE = bfs(g, ex.x, ex.z, PASS_ALL);
    var Lp = dS.at(ex.x, ex.z);
    var chipC = [];
    for (var hz2 = 1; hz2 < H - 1; hz2++) for (var hx2 = 1; hx2 < W - 1; hx2++) {
      var vh = g[hz2][hx2];
      if (vh !== 1 && vh !== 6 && vh !== 7) continue;
      var a1 = dS.at(hx2, hz2), b1 = dE.at(hx2, hz2);
      if (a1 < 0 || b1 < 0 || nearSpawn(hx2, hz2, 4)) continue;
      chipC.push({ x: hx2, z: hz2, s: (a1 + b1 - Lp) + R() * 2 });
    }
    chipC.sort(function (a7, b7) { return b7.s - a7.s; });
    for (var hc2 = 0; hc2 < chipC.length && chips.length < 3; hc2++) {
      var cp = chipC[hc2];
      if (chips.some(function (o) { return Math.abs(o.x - cp.x) + Math.abs(o.z - cp.z) < 5; })) continue;
      chips.push({ x: cp.x, z: cp.z });
    }

    return {
      raw: g.map(function (r) { return r.join(''); }),
      enemies: en,
      crawlTiles: crawl,
      coverTiles: covers,
      terminals: termTiles,
      chips: chips,
      darkRooms: darkRooms, doors: doors, keys: keys,
      rooms: main.filter(function (r) { return !darkRooms.some(function (d) { return d.x === r.x && d.z === r.z; }); }).map(function (r) { return { x: r.x, z: r.z, w: r.w, h: r.h }; }),
      width: W, height: H
    };
  }

  // ---------------------------------------------------------------------------------
  // Dış arayüz
  // ---------------------------------------------------------------------------------
  var cache = {};
  function generate(idx, diff, srcLevel) {
    // Harita editöründen gelen oyuncu haritası: önbelleğe alınmaz, olduğu gibi kullanılır
    if (global.__customMap && global.__customMap.idx === idx) return customLevel(idx, global.__customMap);
    var salt = (global.LevelGen && global.LevelGen.seedSalt) || 0;   // günlük görev: aynı bölüm, farklı harita
    var key = idx + ':' + diff + ':' + salt;
    if (cache[key]) return cache[key];
    var n = idx + 1;
    var P = planFor(n, diff);
    var out = null;
    // Elle tasarlanmış özel bölüm (günlük görevde değil: orada her gün yeni harita üretilir)
    if (!salt && global.SpecialLevels && global.SpecialLevels.has(n)) {
      try { out = global.SpecialLevels.build(n, diff); } catch (e) { out = null; }
      if (out) out = teachSafe(out, n);
    }
    for (var t = 0; t < 80 && !out; t++) {
      var R = rng((n * 2654435761 + diff * 97 + t * 7919 + salt * 40503) >>> 0);
      var Pt = P;
      if (t > 40) { Pt = {}; for (var k in P) Pt[k] = P[k]; Pt.mainRooms = Math.max(2, P.mainRooms - 1); }
      try { out = attempt(Pt, R); } catch (err) { out = null; }
    }
    var src = srcLevel || {};
    var level = {
      num: n,
      name: 'NUR-01 GÜVERTE — ' + String(n).padStart(2, '0'),
      codename: src.codename ? src.codename + ['', ' II', ' III', ' IV', ' V', ' VI', ' VII', ' VIII'][Math.min(7, Math.floor((n - 1) / 20))] : ('DECK-' + n),   // 20 ad her bölgede tekrar etmesin
      story: P.teach ? P.teach.story : (src.story || ''),
      kind: P.kind,
      teach: P.teach,
      plan: P,
      detailed: (idx % 4 === 0) || P.kind === 'kritik'
    };
    if (out) {
      level.raw = out.raw; level.enemies = out.enemies; level.crawlTiles = out.crawlTiles;
      level.coverTiles = out.coverTiles; level.terminalCount = out.terminals.length; level.chips = out.chips;
      level.darkRooms = out.darkRooms; level.doors = out.doors; level.keys = out.keys; level.rooms = out.rooms || [];
      level.width = out.width; level.height = out.height; level.generated = true;
      if (out.specialName) { level.specialName = out.specialName; level.detailed = true; if (out.specialStory && !P.teach) level.story = out.specialStory; }
    } else {
      // Güvenlik ağı: üretim başarısızsa orijinal levels.js verisi
      level.raw = src.raw; level.enemies = src.enemies || []; level.crawlTiles = []; level.coverTiles = [];
      level.terminalCount = 1; level.chips = []; level.darkRooms = []; level.doors = []; level.keys = []; level.width = src.raw ? src.raw[0].length : 22; level.height = src.raw ? src.raw.length : 15;
      level.generated = false;
    }
    level.requiresCrouch = level.crawlTiles.length > 0;
    cache[key] = level;
    return level;
  }

  function customLevel(idx, cm) {
    var raw = cm.raw, H = raw.length, W = raw[0].length, crawl = [], covers = [], terms = 0;
    for (var z = 0; z < H; z++) for (var x = 0; x < W; x++) {
      var v = raw[z].charCodeAt(x) - 48;
      if (v === 7) crawl.push({ x: x, z: z });
      if (v === 8) covers.push({ x: x, z: z });
      if (v === 4) terms++;
    }
    return {
      num: idx + 1, name: 'OYUNCU HARİTASI', codename: cm.name || 'ÖZEL', story: 'Bir oyuncunun tasarladığı harita. İyi şanslar, ajan.',
      kind: 'normal', teach: null, plan: planFor(idx + 1, 1), detailed: true, custom: true,
      raw: raw.slice(), enemies: cm.enemies.map(function (e) { return { type: e.type, tx: e.tx, ty: e.ty, patrol: e.patrol.slice(), face: e.face }; }),
      crawlTiles: crawl, coverTiles: covers, terminalCount: terms, chips: [], darkRooms: [], doors: [], keys: [],
      width: W, height: H, generated: true, requiresCrouch: crawl.length > 0
    };
  }

  global.LevelGen = { generate: generate, planFor: planFor, TEACH: TEACH, _attempt: attempt, _rng: rng };
  if (typeof module !== 'undefined') module.exports = global.LevelGen;
})(typeof window !== 'undefined' ? window : globalThis);
