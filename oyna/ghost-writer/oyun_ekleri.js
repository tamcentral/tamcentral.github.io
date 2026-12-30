/* =====================================================================================
 *  oyun_ekleri.js — GHOST-WRITER // NUR-01 eklentileri
 *
 *  - Zorluk seviyeleri (Kolay / Orta / Zor / Ekstrem)
 *  - Harita zenginleştirme: eğilmeyi ZORUNLU kılan alçak tüneller (karo 7) ve
 *    eğilince arkasında saklanılan alçak kasalar (karo 8)
 *  - "Yüksek detaylı" haritalar: sunucu rafları, borular, neon şeritler, buhar,
 *    ışık hüzmeleri, hologramlar
 *  - Eğilme pozu (oyuncu modeli)
 *  - Bloom + kenar yumuşatma (post-processing) ve grafik kalitesi profilleri
 *
 *  Bu dosya three.min.js, levels.js, space3dUpgrade.js ve postfx.js'ten SONRA,
 *  openspace.html içindeki oyun betiğinden ÖNCE yüklenir. Oyun betiğindeki global
 *  değişkenlere (scene, levelRoot, grid, sciFiMats, player ...) yalnızca çağrı anında erişir.
 * ===================================================================================== */
(function (global) {
  'use strict';
  var THREE = global.THREE;
  var GE = global.GameExtras = {};

  // Karo kodları (levels.js: 0 duvar, 1 zemin, 2 doğuş, 3 çıkış, 4 terminal, 5 fan, 6 zemin-varyant)
  var T_CRAWL = 7;   // alçak tünel: sadece eğilerek geçilir, droneler giremez
  var T_COVER = 8;   // alçak kasa: engel; eğilen oyuncuyu drone görüşünden saklar
  GE.T_CRAWL = T_CRAWL;
  GE.T_COVER = T_COVER;

  // ---------------------------------------------------------------------------------
  // 1) ZORLUK
  // ---------------------------------------------------------------------------------
  GE.DIFFICULTIES = [
    {
      key: 'kolay', detect: 0.65, name: 'KOLAY',
      desc: 'Droneler yavaş ve miyop. Bol enerji, kısa EMP beklemesi. Hikâyenin tadını çıkar.',
      enemySpeed: 0.78, vision: 0.8, fov: 0.85, search: 3.0, noise: 0.75, catchDist: 0.5,
      empCd: 3.0, stun: 3.6, dashCd: 3.0, hackRate: 85, stealthLoss: 0.6,
      staminaDrain: 15, staminaRegen: 24, alertRadius: 7, extraEnemies: 0
    },
    {
      key: 'orta', detect: 1.0, name: 'ORTA',
      desc: 'Dengeli sızma deneyimi. Droneler dikkatli, sesler duyuluyor. Önerilen mod.',
      enemySpeed: 1.0, vision: 1.0, fov: 1.0, search: 4.5, noise: 1.0, catchDist: 0.6,
      empCd: 4.5, stun: 2.6, dashCd: 4.0, hackRate: 62, stealthLoss: 1.0,
      staminaDrain: 22, staminaRegen: 18, alertRadius: 10, extraEnemies: 0
    },
    {
      key: 'zor', detect: 1.35, name: 'ZOR',
      desc: 'Hızlı devriyeler, geniş görüş, uzun aramalar. Koşmak seni ele verir.',
      enemySpeed: 1.16, vision: 1.15, fov: 1.1, search: 6.5, noise: 1.25, catchDist: 0.65,
      empCd: 6.0, stun: 2.0, dashCd: 5.0, hackRate: 46, stealthLoss: 1.5,
      staminaDrain: 28, staminaRegen: 14, alertRadius: 13, extraEnemies: 0
    },
    {
      key: 'ekstrem', detect: 1.9, name: 'EKSTREM',
      desc: 'Her katta ek drone. Keskin sensörler, uzun EMP beklemesi. Tek hata = alarm. Sadece gerçek hayaletler için.',
      enemySpeed: 1.3, vision: 1.3, fov: 1.2, search: 9.0, noise: 1.5, catchDist: 0.7,
      empCd: 8.0, stun: 1.5, dashCd: 6.0, hackRate: 36, stealthLoss: 2.2,
      staminaDrain: 34, staminaRegen: 11, alertRadius: 18, extraEnemies: 1
    }
  ];
  GE.difficultyIdx = 1;
  GE.diff = function () { return GE.DIFFICULTIES[GE.difficultyIdx] || GE.DIFFICULTIES[1]; };
  GE.setDifficulty = function (i) {
    i = Math.floor(Number(i));
    GE.difficultyIdx = (i >= 0 && i < GE.DIFFICULTIES.length) ? i : 1;
    var el = document.getElementById('status-diff');
    if (el) {
      el.textContent = 'ZORLUK: ' + GE.diff().name;
      el.className = 'badge d' + GE.difficultyIdx;
    }
  };

  // ---------------------------------------------------------------------------------
  // 2) HARİTA ZENGİNLEŞTİRME (tünel + kasa) — deterministik, bağlantı garantili
  // ---------------------------------------------------------------------------------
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
  GE.rng = rng;

  var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  function bfs(g, sx, sz, passable) {
    var H = g.length, W = g[0].length;
    var dist = new Int32Array(W * H).fill(-1);
    var prev = new Int32Array(W * H).fill(-1);
    var q = [sz * W + sx];
    dist[sz * W + sx] = 0;
    for (var h = 0; h < q.length; h++) {
      var id = q[h], x = id % W, z = (id / W) | 0;
      for (var k = 0; k < 4; k++) {
        var nx = x + D4[k][0], nz = z + D4[k][1];
        if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue;
        var nid = nz * W + nx;
        if (dist[nid] !== -1 || !passable(g[nz][nx], nx, nz)) continue;
        dist[nid] = dist[id] + 1;
        prev[nid] = id;
        q.push(nid);
      }
    }
    return { dist: dist, prev: prev, W: W, count: q.length };
  }

  function find(g, v) {
    for (var z = 0; z < g.length; z++) for (var x = 0; x < g[z].length; x++) if (g[z][x] === v) return { x: x, z: z };
    return null;
  }

  var plainFloor = function (v) { return v === 1 || v === 6; };
  var passAny = function (v) { return v !== 0 && v !== T_COVER; };   // fanlar hack sonrası açılır

  function wallNeighbors4(g, x, z) {
    var n = 0;
    for (var k = 0; k < 4; k++) { var r = g[z + D4[k][1]]; if (!r || r[x + D4[k][0]] === undefined || r[x + D4[k][0]] === 0) n++; }
    return n;
  }
  function near(g, x, z, pred, rad) {
    for (var dz = -rad; dz <= rad; dz++) for (var dx = -rad; dx <= rad; dx++) {
      var r = g[z + dz]; if (r && r[x + dx] !== undefined && pred(r[x + dx])) return true;
    }
    return false;
  }

  // Eğilmeyi zorunlu kılan tünel: doğuştan çıkışa giden HER yolun geçmek zorunda olduğu
  // (kesme noktası) karolar seçilir. Bulunamazsa çıkışın önü tünel yapılır.
  function placeCrawl(g, spawn, exit, R) {
    var res = bfs(g, spawn.x, spawn.z, passAny);
    var W = res.W;
    var exitId = exit.z * W + exit.x;
    if (res.dist[exitId] < 0) return [];
    var path = [];
    for (var id = exitId; id !== -1; id = res.prev[id]) path.unshift({ x: id % W, z: (id / W) | 0 });

    var cands = [];
    for (var i = 3; i < path.length - 1; i++) {
      var p = path[i];
      if (!plainFloor(g[p.z][p.x])) continue;
      if (near(g, p.x, p.z, function (v) { return v === 2 || v === 4; }, 1)) continue;
      var blocked = bfs(g, spawn.x, spawn.z, function (v, x, z) { return passAny(v) && !(x === p.x && z === p.z); });
      if (blocked.dist[exitId] < 0) cands.push(i);
    }

    var tiles = [];
    if (cands.length) {
      var target = path.length * (0.45 + R() * 0.2);
      cands.sort(function (a, b) {
        var sa = Math.abs(a - target) - wallNeighbors4(g, path[a].x, path[a].z) * 2;
        var sb = Math.abs(b - target) - wallNeighbors4(g, path[b].x, path[b].z) * 2;
        return sa - sb;
      });
      var c = cands[0];
      tiles.push(path[c]);
      // Tüneli yol boyunca 3 karoya kadar uzat (dar koridor parçalarında)
      var ok = function (j) {
        if (j <= 2 || j >= path.length - 1) return false;
        var q = path[j];
        return plainFloor(g[q.z][q.x]) && wallNeighbors4(g, q.x, q.z) >= 2 &&
          !near(g, q.x, q.z, function (v) { return v === 2 || v === 4 || v === 3; }, 1);
      };
      if (ok(c - 1)) tiles.push(path[c - 1]);
      if (ok(c + 1)) tiles.push(path[c + 1]);
    } else {
      // Yedek: çıkışın tüm komşuları tünel (hepsi düz zemin olmalı ki zorunluluk bozulmasın)
      var ns = [];
      var allPlain = true;
      for (var k = 0; k < 4; k++) {
        var nx = exit.x + D4[k][0], nz = exit.z + D4[k][1];
        var r = g[nz]; if (!r || r[nx] === undefined || r[nx] === 0) continue;
        if (!plainFloor(r[nx])) { allPlain = false; break; }
        ns.push({ x: nx, z: nz });
      }
      if (allPlain) tiles = ns;
    }
    tiles.forEach(function (t) { g[t.z][t.x] = T_CRAWL; });
    return tiles;
  }

  function placeCovers(g, spawn, count, R) {
    var placed = [];
    var standPass = function (v) { return v !== 0 && v !== T_COVER; };
    var baseCount = bfs(g, spawn.x, spawn.z, standPass).count;
    var cands = [];
    for (var z = 1; z < g.length - 1; z++) for (var x = 1; x < g[z].length - 1; x++) {
      if (!plainFloor(g[z][x])) continue;
      if (Math.abs(x - spawn.x) + Math.abs(z - spawn.z) < 3) continue;
      if (near(g, x, z, function (v) { return v >= 2 && v !== 6; }, 1)) continue;   // özel karo / tünel / kasa yanına koyma
      var open = 0;
      for (var dz = -1; dz <= 1; dz++) for (var dx = -1; dx <= 1; dx++) if ((dx || dz) && g[z + dz][x + dx] !== 0) open++;
      if (open < 5) continue;                       // odalarda, koridorlarda değil
      var score = R() + (wallNeighbors4(g, x, z) >= 1 ? 0.6 : 0);
      cands.push({ x: x, z: z, s: score });
    }
    cands.sort(function (a, b) { return b.s - a.s; });
    for (var i = 0; i < cands.length && placed.length < count; i++) {
      var c = cands[i];
      if (placed.some(function (p) { return Math.abs(p.x - c.x) + Math.abs(p.z - c.z) < 3; })) continue;
      var old = g[c.z][c.x];
      g[c.z][c.x] = T_COVER;
      var after = bfs(g, spawn.x, spawn.z, standPass).count;
      if (after !== baseCount - 1) { g[c.z][c.x] = old; continue; }   // hiçbir karo erişilemez olmasın
      baseCount = after;
      placed.push(c);
    }
    return placed;
  }

  var augCache = {};
  /** levels.js bölümünü (değiştirmeden) zenginleştirilmiş kopya olarak döndürür. */
  GE.augmentLevel = function (src, idx) {
    if (augCache[idx] && augCache[idx].src === src) return augCache[idx].level;
    var g = src.raw.map(function (row) { return row.split('').map(Number); });
    var spawn = find(g, 2), exit = find(g, 3);
    var R = rng((idx + 1) * 7919 + 17);
    var crawl = [], covers = [];
    var detailed = (idx % 4 === 0);
    var wantsCrawl = (idx % 3 === 1) || idx === 4;
    try {
      if (spawn && exit && wantsCrawl) crawl = placeCrawl(g, spawn, exit, R);
      if (spawn) covers = placeCovers(g, spawn, (idx === 0 ? 2 : 2 + (detailed ? 2 : 0) + (idx >= 30 ? 1 : 0) + (idx >= 60 ? 1 : 0)), R);
    } catch (err) {
      console.warn('[GameExtras] Harita zenginleştirme atlandı (bölüm ' + (idx + 1) + '):', err);
      g = src.raw.map(function (row) { return row.split('').map(Number); });
      crawl = []; covers = [];
    }
    var level = {};
    for (var k in src) level[k] = src[k];
    level.raw = g.map(function (r) { return r.join(''); });
    level.crawlTiles = crawl;
    level.coverTiles = covers;
    level.detailed = detailed;
    level.requiresCrouch = crawl.length > 0;
    augCache[idx] = { src: src, level: level };
    return level;
  };

  // Ekstrem modda ek drone (mevcut bir devriyenin ters yönlü kopyası)
  GE.extraEnemies = function (list, idx) {
    var n = GE.diff().extraEnemies || 0;
    if (!n || !list || !list.length) return list;
    var out = list.slice();
    for (var i = 0; i < n; i++) {
      var base = list[(idx + i * 2) % list.length];
      var pat = (base.patrol || []).slice().reverse();
      out.push({ type: 'seeker', tx: pat.length ? pat[0].tx : base.tx, ty: pat.length ? pat[0].ty : base.ty, patrol: pat });
    }
    return out;
  };

  // ---------------------------------------------------------------------------------
  // 3) PAYLAŞILAN DOKULAR
  // ---------------------------------------------------------------------------------
  var texCache = {};
  function keepTex(t) { t.userData = t.userData || {}; t.userData.keep = true; return t; }
  function canvasTex(key, w, h, draw, repeat) {
    if (texCache[key]) return texCache[key];
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    t.anisotropy = 4;
    texCache[key] = keepTex(t);
    return t;
  }
  function hazardTex() {
    return canvasTex('hazard', 128, 32, function (g, w, h) {
      g.fillStyle = '#141414'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffc400';
      for (var x = -h; x < w + h; x += 24) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 12, h); g.lineTo(x + 12 + h, 0); g.lineTo(x + h, 0); g.closePath(); g.fill(); }
    }, true);
  }
  function softDotTex() {
    return canvasTex('softdot', 64, 64, function (g) {
      var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    });
  }
  function shaftTex() {
    return canvasTex('shaft', 4, 128, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    });
  }
  function rackTex(seed) {
    return canvasTex('rack' + seed, 64, 128, function (g, w, h) {
      var R = rng(seed * 31 + 7);
      g.fillStyle = '#05080c'; g.fillRect(0, 0, w, h);
      for (var y = 4; y < h - 4; y += 9) {
        g.fillStyle = '#0d141c'; g.fillRect(4, y, w - 8, 7);
        for (var x = 8; x < w - 8; x += 6) {
          if (R() < 0.45) {
            var c = R();
            g.fillStyle = c < 0.6 ? '#22ff9a' : (c < 0.85 ? '#2bd8ff' : '#ff3355');
            g.fillRect(x, y + 2, 3, 3);
          }
        }
      }
    });
  }
  // Duvar üstü kapak dokusu: koyu plaka, ince kenar çizgisi ve perçinler
  GE.capTexture = function () {
    return canvasTex('cap', 128, 128, function (g, w, h) {
      g.fillStyle = '#07090c'; g.fillRect(0, 0, w, h);
      var gr = g.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, 'rgba(40,52,64,0.35)'); gr.addColorStop(1, 'rgba(10,14,18,0)');
      g.fillStyle = gr; g.fillRect(4, 4, w - 8, h - 8);
      g.strokeStyle = 'rgba(70,90,105,0.55)'; g.lineWidth = 2; g.strokeRect(5, 5, w - 10, h - 10);
      g.strokeStyle = 'rgba(0,0,0,0.8)'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3);
      g.fillStyle = 'rgba(110,130,145,0.6)';
      [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]].forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], 3, 0, Math.PI * 2); g.fill(); });
      g.strokeStyle = 'rgba(60,80,95,0.25)'; g.lineWidth = 1;
      for (var i = 28; i < w - 20; i += 18) { g.beginPath(); g.moveTo(i, 24); g.lineTo(i, h - 24); g.stroke(); }
    });
  };

  function labelTex(text, color) {
    return canvasTex('lbl_' + text + color, 512, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      g.font = 'bold 40px "Courier New", monospace';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.shadowColor = color; g.shadowBlur = 16;
      g.fillStyle = color; g.fillText(text, w / 2, h / 2 + 2);
      g.shadowBlur = 0; g.fillStyle = '#ffffff'; g.globalAlpha = 0.85; g.fillText(text, w / 2, h / 2 + 2);
    });
  }

  // ---------------------------------------------------------------------------------
  // 4) SAHNE İNŞASI: tüneller, kasalar, detaylar
  // ---------------------------------------------------------------------------------
  var deco = null;   // her bölümde yeniden kurulur
  GE.visionBlockersCrouch = [];   // kasalar (sadece eğilen oyuncuyu saklar)
  GE.visionBlockersAlways = [];   // tünel tavanları
  GE.cameraFaders = [];           // kamera ile oyuncu arasına girince soldurulacak ek mesh'ler

  function mat(opts) { return new THREE.MeshStandardMaterial(opts); }

  // Duvara monte detaylar: kamera duvarı soldurunca bunlar da gizlenir (oyuncuyu kapatmasınlar)
  var wallDecor = {};
  function regDecor(key, entry) { (wallDecor[key] = wallDecor[key] || []).push(entry); }
  var _zeroM = new THREE.Matrix4().makeScale(0, 0, 0);
  GE.setWallDecorHidden = function (key, hidden) {
    var list = wallDecor[key];
    if (!list) return;
    list.forEach(function (e) {
      if (e.mesh) { e.mesh.visible = !hidden; return; }
      if (e.im) { e.im.setMatrixAt(e.i, hidden ? _zeroM : e.m); e.im.instanceMatrix.needsUpdate = true; }
    });
  };

  function addInstanced(root, geo, material, items, castShadow) {
    if (!items.length) return null;
    var im = new THREE.InstancedMesh(geo, material, items.length);
    var m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler();
    items.forEach(function (it, i) {
      p.set(it.x, it.y, it.z);
      e.set(it.rx || 0, it.ry || 0, it.rz || 0);
      q.setFromEuler(e);
      s.set(it.sx || 1, it.sy || 1, it.sz || 1);
      m4.compose(p, q, s);
      im.setMatrixAt(i, m4);
      if (it.key) regDecor(it.key, { im: im, i: i, m: m4.clone() });
      if (it.color !== undefined && im.setColorAt) im.setColorAt(i, new THREE.Color(it.color));
    });
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.castShadow = !!castShadow;
    im.frustumCulled = false;
    im.receiveShadow = true;
    root.add(im);
    return im;
  }


  // ================= BÖLGE DEKORLARI =================
  // Her 10 bölüm geminin başka bir yeri. Dekorlar SADECE duvar yüzüne, duvar üstüne ve
  // zemine düz çıkartma olarak konur: yürünen alanı asla kapatmaz, çarpışmayı değiştirmez.
  // Hepsi InstancedMesh (az çizim çağrısı). Duvar soldurulunca üstündeki dekor da gizlenir.
  function buildZoneDecor(ctx, root, g, WALL_H, gfx, R, isWall) {
    var zone = ctx.zone || 0;
    var H = g.length, W = g[0].length;
    // three r128 renkleri doğrusal kabul ediyor: sRGB'den çevirmezsek her şey soluk/beyazımsı çıkar
    var lin = function (hex) { return new THREE.Color(hex).convertSRGBToLinear(); };
    var mat = function (o) {
      if (typeof o.color === 'number') o.color = lin(o.color);
      if (typeof o.emissive === 'number') o.emissive = lin(o.emissive);
      return new THREE.MeshStandardMaterial(o);
    };
    var dens = gfx <= 0 ? 0.55 : (gfx >= 2 ? 1.25 : 1);
    var faces = [], tops = [], floors = [];
    for (var z = 0; z < H; z++) for (var x = 0; x < W; x++) {
      if (g[z][x] === 0) {
        var touches = false;
        for (var k = 0; k < 4; k++) {
          var fx = x + D4[k][0], fz = z + D4[k][1];
          if (isWall(fx, fz)) continue;
          touches = true;
          faces.push({ wx: x, wz: z, dx: D4[k][0], dz: D4[k][1], key: x + ',' + z });
        }
        if (touches) tops.push({ wx: x, wz: z, key: x + ',' + z });
      } else if (g[z][x] === 1 || g[z][x] === 6) floors.push({ x: x, z: z });
    }
    // hacimli duvar dekoru (kapsül, konsol) dar koridora ve fan/kapı/çıkış/jeneratör/lazer dibine konmaz
    function roomy(f) {
      var cx = f.wx + f.dx, cz = f.wz + f.dz;
      if (isWall(cx + f.dx, cz + f.dz)) return false;   // karşısı da duvar: tek karoluk koridor
      for (var oz = -1; oz <= 1; oz++) for (var ox = -1; ox <= 1; ox++) { var r = g[cz + oz], v = r && r[cx + ox]; if (v > 1 && v !== 6) return false; }
      return true;
    }
    function pick(arr, p) { return arr.filter(function () { return R() < p * dens; }); }
    function faceBase(f, out, h) {   // duvar yüzünde, odaya bakan bir nokta
      var o = 0.5 + (out || 0);
      return { x: f.wx + 0.5 + f.dx * o, y: h, z: f.wz + 0.5 + f.dz * o, ry: Math.atan2(f.dx, f.dz), key: f.key };
    }
    function topBase(t) { return { x: t.wx + 0.5 + (R() - 0.5) * 0.4, y: WALL_H, z: t.wz + 0.5 + (R() - 0.5) * 0.4, ry: R() * 6.28, key: t.key }; }
    // parça: yerel ofset (ox, oy, oz) taban dönüşüyle döndürülür
    function part(list, b, ox, oy, oz, extra) {
      var c = Math.cos(b.ry), sn = Math.sin(b.ry);
      var it = { key: b.key, x: b.x + ox * c + oz * sn, y: b.y + oy, z: b.z - ox * sn + oz * c, ry: b.ry };
      if (extra) for (var k2 in extra) it[k2] = extra[k2];
      list.push(it);
    }
    var flick = function (m, base, speed) { deco.flicker.push({ mat: m, base: base, speed: speed || 2 }); return m; };
    var glow = function (col, inten) { return mat({ color: 0x050505, emissive: col, emissiveIntensity: inten || 1.6, metalness: 0.2, roughness: 0.4 }); };
    var metal = function (col) { return mat({ color: col, metalness: 0.75, roughness: 0.38 }); };
    var decal = function (col, op) { return new THREE.MeshBasicMaterial({ color: lin(col), transparent: true, opacity: op, depthWrite: false }); };
    var A = {}, P = function (n) { return (A[n] = A[n] || []); };
    var circle = new THREE.CircleGeometry(0.5, 20); circle.rotateX(-Math.PI / 2);
    var floorDecal = function (list, p, sMin, sMax) {
      pick(floors, p).forEach(function (f) { var sc = sMin + R() * (sMax - sMin); list.push({ x: f.x + 0.2 + R() * 0.6, y: 0.035 + R() * 0.004, z: f.z + 0.2 + R() * 0.6, sx: sc, sz: sc * (0.6 + R() * 0.4), ry: R() * 6.28 }); });
    };

    if (zone === 0) {            // KRİYO: duvara yaslı kriyo kapsülleri, buz lekeleri
      pick(faces, 0.14).filter(roomy).forEach(function (f) {
        var b = faceBase(f, 0.2, 0.62);
        part(P('podBody'), b, 0, 0, 0); part(P('podGlass'), b, 0, 0.02, 0.07); part(P('podCap'), b, 0, 0.5, 0); part(P('podCap'), b, 0, -0.5, 0);
      });
      pick(tops, 0.08).forEach(function (t) { part(P('frostTop'), topBase(t), 0, 0.06, 0); });
      floorDecal(P('frost'), 0.06, 0.35, 0.8);
      addInstanced(root, window.Models3D.decorGeo('podBody'), window.Models3D.decorMat('podBody'), A.podBody || [], true);
      addInstanced(root, new THREE.CylinderGeometry(0.17, 0.17, 0.78, 14, 1, true, -1.1, 2.2), flick(mat({ color: 0x0a2030, emissive: 0x6fe6ff, emissiveIntensity: 1.3, transparent: true, opacity: 0.75, side: THREE.DoubleSide }), 1.3, 1.1), A.podGlass || [], false);
      addInstanced(root, window.Models3D.decorGeo('podCap'), window.Models3D.decorMat('podCap'), A.podCap || [], false);
      addInstanced(root, window.Models3D.decorGeo('frostTop'), mat({ color: 0xcff6ff, emissive: 0x5fd8ff, emissiveIntensity: 0.5, roughness: 0.15, metalness: 0.1 }), A.frostTop || [], false);
      addInstanced(root, circle, decal(0xbfefff, 0.16), A.frost || [], false);
    } else if (zone === 1) {     // BAKIM: dikey borular + vana, varil, yağ lekesi
      pick(faces, 0.16).forEach(function (f) {
        var b = faceBase(f, 0.07, WALL_H * 0.5);
        part(P('vPipe'), b, -0.18, 0, 0); part(P('vPipe'), b, 0.05, 0, 0.02);
        if (R() < 0.6) part(P('valve'), b, 0.05, -0.1, 0.1, { rx: Math.PI / 2 });
      });
      pick(tops, 0.1).forEach(function (t) { var b = topBase(t); part(P('barrel'), b, 0, 0.26, 0); if (R() < 0.5) part(P('barrel'), b, 0.42, 0.26, 0.1); });
      floorDecal(P('oil'), 0.07, 0.3, 0.7);
      addInstanced(root, window.Models3D.decorGeo('vPipe'), window.Models3D.decorMat('vPipe'), A.vPipe || [], true);
      addInstanced(root, window.Models3D.decorGeo('valve'), flick(glow(0xff8a1a, 1.4), 1.4, 1.5), A.valve || [], false);
      addInstanced(root, window.Models3D.decorGeo('barrel'), window.Models3D.decorMat('barrel'), A.barrel || [], true);
      addInstanced(root, circle, decal(0x000000, 0.35), A.oil || [], false);
    } else if (zone === 2) {     // SERA: duvar üstü saksılar ve bitkiler, sarkan sarmaşık, yaprak
      pick(tops, 0.2).forEach(function (t) {
        var b = topBase(t);
        part(P('planter'), b, 0, 0.12, 0);
        for (var i = 0; i < 3; i++) part(P('plant'), b, (i - 1) * 0.24, 0.42 + R() * 0.12, (R() - 0.5) * 0.2, { sy: 0.8 + R() * 0.6, sx: 0.9, sz: 0.9 });
      });
      pick(faces, 0.14).forEach(function (f) { var b = faceBase(f, 0.04, WALL_H - 0.45); part(P('vine'), b, (R() - 0.5) * 0.5, 0, 0, { sy: 0.6 + R() * 0.8 }); part(P('growLight'), b, 0, 0.34, 0.06); });
      floorDecal(P('leaf'), 0.1, 0.18, 0.4);
      addInstanced(root, window.Models3D.decorGeo('planter'), window.Models3D.decorMat('planter'), A.planter || [], true);
      addInstanced(root, window.Models3D.decorGeo('plant'), window.Models3D.decorMat('plant'), A.plant || [], true);
      addInstanced(root, window.Models3D.decorGeo('vine'), window.Models3D.decorMat('vine'), A.vine || [], false);
      addInstanced(root, new THREE.BoxGeometry(0.5, 0.04, 0.05), flick(glow(0xd05cff, 2.0), 2.0, 0.8), A.growLight || [], false);
      addInstanced(root, circle, decal(0x3dff8a, 0.12), A.leaf || [], false);
    } else if (zone === 3) {     // KARGO: duvar üstü kasa yığınları, sarı-siyah uyarı panelleri
      pick(tops, 0.18).forEach(function (t) {
        var b = topBase(t), n = 1 + Math.floor(R() * 3);
        for (var i = 0; i < n; i++) part(P('crate'), b, (R() - 0.5) * 0.25, 0.2 + i * 0.36, (R() - 0.5) * 0.25, { ry: b.ry + (R() - 0.5) * 0.5, color: lin([0x8a6a3a, 0x2f5a96, 0x6a6a6a][Math.floor(R() * 3)]) });
      });
      pick(faces, 0.12).forEach(function (f) { part(P('hazard'), faceBase(f, 0.012, 0.45), 0, 0, 0); });
      floorDecal(P('paint'), 0.05, 0.5, 0.9);
      addInstanced(root, window.Models3D.decorGeo('crate'), window.Models3D.decorMat('crate'), A.crate || [], true);
      addInstanced(root, new THREE.BoxGeometry(0.8, 0.22, 0.02), flick(glow(0xffd400, 1.2), 1.2, 0.6), A.hazard || [], false);
      addInstanced(root, new THREE.BoxGeometry(1, 0.01, 0.08), decal(0xffd400, 0.35), A.paint || [], false);
    } else if (zone === 4) {     // SUNUCU: yanıp sönen raflar, kablo kanalları
      var rk = [0, 1, 2].map(function (i) { var t = rackTex(i + 7); return mat({ color: 0x141b26, map: t, emissive: 0x7fb4ff, emissiveMap: t, emissiveIntensity: 1.1, metalness: 0.6, roughness: 0.35 }); });
      rk.forEach(function (m) { deco.leds.push(m); });
      var racks = [[], [], []];
      pick(faces, 0.22).forEach(function (f, i) { part(racks[i % 3], faceBase(f, 0.04, 0.7), 0, 0, 0); });
      pick(tops, 0.12).forEach(function (t) { var b = topBase(t); b.ry = Math.round(b.ry / (Math.PI / 2)) * Math.PI / 2; part(P('tray'), b, 0, 0.05, 0); });
      var rg = new THREE.BoxGeometry(0.74, 1.3, 0.08);
      racks.forEach(function (list, i) { addInstanced(root, rg, rk[i], list, false); });
      addInstanced(root, new THREE.BoxGeometry(0.95, 0.08, 0.22), flick(glow(0x4f7bff, 0.9), 0.9, 1.7), A.tray || [], false);
    } else if (zone === 5) {     // REAKTÖR: kızgın havalandırma ızgaraları, kalın borular, uyarı altıgenleri
      pick(faces, 0.14).forEach(function (f) { var b = faceBase(f, 0.012, 0.75); part(P('grill'), b, 0, 0, 0); for (var i = 0; i < 4; i++) part(P('bar'), b, 0, -0.24 + i * 0.16, 0.012); });
      pick(tops, 0.12).forEach(function (t) { var b = topBase(t); part(P('hotPipe'), b, 0, 0.14, 0, { rz: Math.PI / 2 }); });
      floorDecal(P('hex'), 0.05, 0.6, 0.9);
      addInstanced(root, new THREE.BoxGeometry(0.62, 0.62, 0.02), flick(glow(0xff3a1a, 2.0), 2.0, 2.6), A.grill || [], false);
      addInstanced(root, new THREE.BoxGeometry(0.64, 0.035, 0.03), metal(0x1a1010), A.bar || [], false);
      addInstanced(root, window.Models3D.decorGeo('hotPipe'), window.Models3D.decorMat('hotPipe'), A.hotPipe || [], true);
      addInstanced(root, window.Models3D.decorGeo('hotBand'), flick(glow(0xff4a1a, 1.5), 1.5, 1.6), A.hotPipe || [], false);
      var hexG = new THREE.CircleGeometry(0.5, 6); hexG.rotateX(-Math.PI / 2);
      addInstanced(root, hexG, decal(0xff3a2b, 0.18), A.hex || [], false);
    } else if (zone === 6) {     // İLETİŞİM: anten çanakları ve direkler, mor kablo demetleri
      pick(tops, 0.12).forEach(function (t) { var b = topBase(t); part(P('mast'), b, 0, 0.4, 0); part(P('dish'), b, 0, 0.78, 0, { rx: -0.9 }); part(P('tip'), b, 0, 1.0, 0); });
      pick(faces, 0.16).forEach(function (f) { var b = faceBase(f, 0.05, WALL_H * 0.55); part(P('cable'), b, -0.2, 0, 0); part(P('cable'), b, -0.08, 0, 0.03); part(P('cable'), b, 0.06, 0, 0); });
      addInstanced(root, window.Models3D.decorGeo('mast'), window.Models3D.decorMat('mast'), A.mast || [], true);
      addInstanced(root, window.Models3D.decorGeo('dish'), window.Models3D.decorMat('dish'), A.dish || [], true);
      addInstanced(root, new THREE.SphereGeometry(0.045, 8, 6), flick(glow(0xff4f9a, 2.4), 2.4, 4.5), A.tip || [], false);
      addInstanced(root, new THREE.CylinderGeometry(0.025, 0.025, WALL_H * 0.95, 6), flick(glow(0x7a5cff, 1.1), 1.1, 1.2), A.cable || [], false);
    } else if (zone === 7) {     // KARANTİNA: Kovan'ın pembe büyümeleri, yeşil sızıntılar
      pick(faces, 0.18).forEach(function (f) {
        var b = faceBase(f, 0.02, 0.4 + R() * 1.1);
        for (var i = 0; i < 4; i++) part(P('blob'), b, (R() - 0.5) * 0.6, (R() - 0.5) * 0.5, 0.02, { sx: 0.6 + R() * 0.8, sy: 0.6 + R() * 0.8, sz: 0.5 });
      });
      pick(tops, 0.12).forEach(function (t) { var b = topBase(t); for (var i = 0; i < 3; i++) part(P('tendril'), b, (R() - 0.5) * 0.5, 0.25, (R() - 0.5) * 0.5, { rx: (R() - 0.5) * 0.6, rz: (R() - 0.5) * 0.6, sy: 0.7 + R() * 0.8 }); });
      floorDecal(P('goo'), 0.08, 0.3, 0.75);
      addInstanced(root, window.Models3D.decorGeo('blob'), flick(mat({ color: 0x3a0830, emissive: 0xff2bd6, emissiveIntensity: 1.2, roughness: 0.35 }), 1.2, 1.3), A.blob || [], false);
      addInstanced(root, window.Models3D.decorGeo('tendril'), mat({ color: 0x40102e, emissive: 0xff2bd6, emissiveIntensity: 0.7, roughness: 0.5 }), A.tendril || [], false);
      addInstanced(root, circle, decal(0x9cff2b, 0.22), A.goo || [], false);
    } else if (zone === 8) {     // KÖPRÜ: ekranlı konsollar, beyaz ışık çubukları
      pick(faces, 0.15).filter(roomy).forEach(function (f) { var b = faceBase(f, 0.16, 0.42); part(P('console'), b, 0, 0, 0); part(P('screen'), b, 0, 0.38, 0.03, { rx: -0.45 }); });
      pick(tops, 0.1).forEach(function (t) { var b = topBase(t); b.ry = Math.round(b.ry / (Math.PI / 2)) * Math.PI / 2; part(P('lightBar'), b, 0, 0.04, 0); });
      addInstanced(root, window.Models3D.decorGeo('console'), window.Models3D.decorMat('console'), A.console || [], true);
      addInstanced(root, new THREE.PlaneGeometry(0.6, 0.26), flick(glow(0x00e1ff, 1.6), 1.6, 0.9), A.screen || [], false);
      addInstanced(root, new THREE.BoxGeometry(0.9, 0.05, 0.08), glow(0xf2fbff, 1.8), A.lightBar || [], false);
    } else if (zone >= 10 && zone <= 15) {   // 91–165: derin bölgelerin kendi dekorları
      var MG = window.Models3D, dg = function (n) { return MG.decorGeo(n); }, dm = function (n) { return MG.decorMat(n); };
      var put = function (n, list, m2, sh) { addInstanced(root, dg(n), m2 || dm(n), list || [], !!sh); };
      if (zone === 10) {         // DERİN KRİYO: buz tutmuş kapsüller, sarkıtlar, kar yığınları
        pick(faces, 0.12).filter(roomy).forEach(function (f) { part(P('podOld'), faceBase(f, 0.2, 0.62), 0, 0, 0); });
        pick(faces, 0.3).forEach(function (f) { part(P('icicle'), faceBase(f, 0.03, WALL_H - 0.02), 0, 0, 0, { sy: 0.7 + R() * 0.7 }); });
        pick(tops, 0.16).forEach(function (t) { part(P('snow'), topBase(t), 0, 0, 0, { sx: 0.8 + R() * 0.6, sz: 0.8 + R() * 0.6 }); });
        floorDecal(P('frost'), 0.12, 0.4, 0.95);
        put('podOld', A.podOld, null, true); put('snow', A.snow, null, true);
        addInstanced(root, dg('icicle'), mat({ color: 0xbfeaff, emissive: 0x3fb4e6, emissiveIntensity: 0.22, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.86 }), A.icicle || [], false);
        addInstanced(root, circle, decal(0xd5f3ff, 0.2), A.frost || [], false);
      } else if (zone === 11) {  // KOVAN AĞI: petekler, yumurta keseleri, yapışkan zemin
        pick(faces, 0.24).forEach(function (f) { var b = faceBase(f, 0.02, 0.45 + R() * 0.7); part(P('comb'), b, 0, 0, 0); part(P('cell'), b, 0, 0, 0); });
        pick(tops, 0.16).forEach(function (t) { part(P('egg'), topBase(t), 0, 0, 0, { sx: 0.8 + R() * 0.5, sy: 0.8 + R() * 0.5, sz: 0.8 + R() * 0.5 }); });
        floorDecal(P('goo'), 0.1, 0.35, 0.85);
        put('comb', A.comb); addInstanced(root, dg('cell'), flick(glow(0xff2bd6, 1.5), 1.5, 1.2), A.cell || [], false);
        addInstanced(root, dg('egg'), flick(mat({ color: 0x6a2a58, emissive: 0xc41e9a, emissiveIntensity: 0.4, roughness: 0.3 }), 0.4, 1.6), A.egg || [], true);
        addInstanced(root, circle, decal(0xff3bd0, 0.16), A.goo || [], false);
      } else if (zone === 12) {  // YANKI: ses köpükleri, hoparlörler, diyapazonlar
        pick(faces, 0.22).forEach(function (f, i) { if (i % 3) part(P('foam'), faceBase(f, 0.02, 0.86), 0, 0, 0); else part(P('speaker'), faceBase(f, 0.08, 0.95), 0, 0, 0); });
        pick(tops, 0.12).forEach(function (t) { var b = topBase(t); part(P('fork'), b, 0, 0, 0); part(P('ringGlow'), b, 0, 0, 0); });
        put('foam', A.foam); put('speaker', A.speaker); put('fork', A.fork, null, true);
        addInstanced(root, dg('ringGlow'), flick(glow(0x7ab8ff, 1.3), 1.3, 2.4), A.ringGlow || [], false);
      } else if (zone === 13) {  // SOĞUTMA: radyatörler, soğutucu tankları, su birikintileri
        pick(faces, 0.22).forEach(function (f) { part(P('fins'), faceBase(f, 0.07, 0.8), 0, 0, 0); });
        pick(tops, 0.13).forEach(function (t) { var b = topBase(t); part(P('tank'), b, 0, 0, 0); part(P('tankGlow'), b, 0, 0, 0); });
        floorDecal(P('water'), 0.12, 0.35, 0.95);
        put('fins', A.fins); put('tank', A.tank, null, true); addInstanced(root, dg('tankGlow'), flick(glow(0x2bb8ff, 1.2), 1.2, 0.9), A.tankGlow || [], false);
        addInstanced(root, circle, decal(0x6fd0ff, 0.17), A.water || [], false);
      } else if (zone === 14) {  // ÇEKİRDEK KABUĞU: zırh plakaları, kalkan direkleri
        pick(faces, 0.26).forEach(function (f) { var b = faceBase(f, 0.03, 0.85); part(P('armor'), b, 0, 0, 0); part(P('armorGlow'), b, 0, 0, 0); });
        pick(tops, 0.13).forEach(function (t) { var b = topBase(t); b.ry = Math.round(b.ry / (Math.PI / 2)) * Math.PI / 2; part(P('pylon'), b, 0, 0, 0); part(P('orb'), b, 0, 0, 0); });
        put('armor', A.armor); put('pylon', A.pylon, null, true); addInstanced(root, dg('armorGlow'), flick(glow(0xff5a3a, 1.2), 1.2, 0.8), A.armorGlow || [], false); addInstanced(root, dg('orb'), flick(glow(0xffb38a, 1.8), 1.8, 2.2), A.orb || [], false);
      } else {                   // KAÇIŞ: parçalanan gemi — kopuk paneller, dönen ikaz lambaları, enkaz
        pick(faces, 0.24).forEach(function (f) { var b = faceBase(f, 0.02, 0.75 + R() * 0.3); part(P('wreck'), b, 0, 0, 0); part(P('wreckGlow'), b, 0, 0, 0); });
        pick(tops, 0.2).forEach(function (t) { var b = topBase(t); if (R() < 0.45) { part(P('beacon'), b, 0, 0, 0); part(P('beaconGlow'), b, 0, 0, 0); } else part(P('girder'), b, 0, 0, 0); });
        floorDecal(P('burn'), 0.12, 0.4, 0.95);
        put('wreck', A.wreck); put('beacon', A.beacon, null, true); put('girder', A.girder, null, true);
        addInstanced(root, dg('wreckGlow'), flick(glow(0xffb040, 2.0), 2.0, 9), A.wreckGlow || [], false); addInstanced(root, dg('beaconGlow'), flick(glow(0xff2a1a, 1.9), 1.9, 5), A.beaconGlow || [], false);
        addInstanced(root, circle, decal(0x000000, 0.4), A.burn || [], false);
      }
    } else {                     // AXIOM ÇEKİRDEĞİ: kırmızı göz monitörleri, nabız gibi atan kablolar
      pick(faces, 0.14).forEach(function (f) { var b = faceBase(f, 0.03, 1.05); part(P('eyeBox'), b, 0, 0, 0); part(P('eye'), b, 0, 0, 0.035); part(P('pupil'), b, 0, 0, 0.045); });
      pick(tops, 0.14).forEach(function (t) { var b = topBase(t); b.ry = Math.round(b.ry / (Math.PI / 2)) * Math.PI / 2; part(P('redCable'), b, 0, 0.06, 0, { rz: Math.PI / 2 }); });
      floorDecal(P('circuit'), 0.06, 0.6, 1.0);
      addInstanced(root, window.Models3D.decorGeo('eyeBox'), window.Models3D.decorMat('eyeBox'), A.eyeBox || [], false);
      addInstanced(root, new THREE.CircleGeometry(0.17, 24), flick(glow(0xff3355, 2.2), 2.2, 1.0), A.eye || [], false);
      addInstanced(root, new THREE.CircleGeometry(0.06, 16), new THREE.MeshBasicMaterial({ color: lin(0x110005) }), A.pupil || [], false);
      addInstanced(root, new THREE.CylinderGeometry(0.05, 0.05, 0.95, 8), flick(glow(0xff2244, 1.4), 1.4, 3.2), A.redCable || [], false);
      addInstanced(root, window.Models3D.decorGeo('clamp'), window.Models3D.decorMat('clamp'), A.redCable || [], false);
      var cg = new THREE.RingGeometry(0.42, 0.46, 4); cg.rotateX(-Math.PI / 2);
      addInstanced(root, cg, decal(0xff3355, 0.25), A.circuit || [], false);
    }
  }

  /**
   * Bölüm sahnesi kurulduktan sonra çağrılır (buildFloorAndWalls sonrası).
   * ctx: { root, grid, level, wallH, gfx, scene }
   */
  GE.buildLevelExtras = function (ctx) {
    var root = ctx.root, g = ctx.grid, lvl = ctx.level, WALL_H = ctx.wallH, gfx = ctx.gfx;
    var H = g.length, W = g[0].length;
    var R = rng((lvl.num || 1) * 104729 + 3);
    GE.visionBlockersCrouch = [];
    GE.visionBlockersAlways = [];
    GE.cameraFaders = [];
    deco = { leds: [], steam: [], flicker: [], holos: [], shafts: [], ductMat: null, ductFade: 1, labels: [] };
    wallDecor = {};

    var isWall = function (x, z) { var r = g[z]; return !r || r[x] === undefined || r[x] === 0; };

    // --- 4a) Duvar üstü neon kenar çizgileri (tüm haritalar; yukarıdan bakınca harita okunur) ---
    var trims = [];
    for (var z = 0; z < H; z++) for (var x = 0; x < W; x++) {
      if (g[z][x] !== 0) continue;
      for (var k = 0; k < 4; k++) {
        var nx = x + D4[k][0], nz = z + D4[k][1];
        if (isWall(nx, nz)) continue;
        trims.push({
          key: x + ',' + z,
          x: x + 0.5 + D4[k][0] * 0.48, y: WALL_H + 0.012, z: z + 0.5 + D4[k][1] * 0.48,
          sx: D4[k][0] ? 0.04 : 1.0, sy: 1, sz: D4[k][0] ? 1.0 : 0.04
        });
      }
    }
    var trimMat = mat({ color: 0x0a2a33, emissive: 0x19e6ff, emissiveIntensity: lvl.detailed ? 0.75 : 0.55, metalness: 0.2, roughness: 0.5 });
    addInstanced(root, new THREE.BoxGeometry(1, 0.025, 1), trimMat, trims, false);

    // --- 4b) Alçak tüneller ---
    var crawl = lvl.crawlTiles || [];
    if (crawl.length) {
      var ductH = WALL_H - 0.72;
      var ductMat = mat({ color: new THREE.Color(0x8a97a6).convertSRGBToLinear(), map: window.Models3D.ductTex(), metalness: 0.35, roughness: 0.62, transparent: true, opacity: 1, envMapIntensity: 0.3 });
      var underMat = mat({ color: 0x221500, emissive: 0xffa31a, emissiveIntensity: 1.8 });
      var hazMat = mat({ map: hazardTex(), emissive: 0xffc400, emissiveMap: hazardTex(), emissiveIntensity: 0.55, roughness: 0.6, metalness: 0.2 });
      deco.ductMat = ductMat;
      var slabGeo = new THREE.BoxGeometry(1, ductH, 1);
      var ribGeo = new THREE.BoxGeometry(1.0, 0.06, 0.07);
      var hazGeo = new THREE.BoxGeometry(1.0, 0.14, 0.05);
      crawl.forEach(function (t) {
        var slab = new THREE.Mesh(slabGeo, ductMat);
        slab.position.set(t.x + 0.5, 0.72 + ductH / 2, t.z + 0.5);
        slab.castShadow = true; slab.receiveShadow = true;
        slab.userData.isDuct = true;
        root.add(slab);
        GE.visionBlockersAlways.push(slab);
        GE.cameraFaders.push(slab);
        // Tavan altı amber ışık şeridi
        var strip = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.08), underMat);
        strip.position.set(t.x + 0.5, 0.705, t.z + 0.5);
        root.add(strip);
        // Girişlerde sarı-siyah uyarı bandı + kaburgalar
        for (var k = 0; k < 4; k++) {
          var nx = t.x + D4[k][0], nz = t.z + D4[k][1];
          if (isWall(nx, nz) || g[nz][nx] === T_CRAWL) continue;
          var band = new THREE.Mesh(hazGeo, hazMat);
          band.position.set(t.x + 0.5 + D4[k][0] * 0.5, 0.79, t.z + 0.5 + D4[k][1] * 0.5);
          band.rotation.y = D4[k][0] ? Math.PI / 2 : 0;
          root.add(band);
          var rib = new THREE.Mesh(ribGeo, ductMat);
          rib.position.set(t.x + 0.5 + D4[k][0] * 0.47, 0.69, t.z + 0.5 + D4[k][1] * 0.47);
          rib.rotation.y = band.rotation.y;
          root.add(rib);
        }
      });
      // Tünel önüne "EĞİL" holo etiketi — sadece öğrenme bölümlerinde (sonra ekran kalabalığı yapmasın)
      var lvNum = (ctx.level && ctx.level.num) || 1;
      if (lvNum <= 12) {
        var first = crawl[0];
        var lbl = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex((window.I18N ? I18N.t('EĞİL') : 'EĞİL'), '#ffc400'), transparent: true, depthWrite: false }));
        lbl.scale.set(2.2, 0.275, 1);
        lbl.position.set(first.x + 0.5, WALL_H + 0.45, first.z + 0.5);
        root.add(lbl);
        deco.labels.push(lbl);
      }
    }

    // --- 4c) Alçak kasalar (siper) ---
    var covers = lvl.coverTiles || [];
    covers.forEach(function (t, i) {
      var CR = window.Models3D.crate(t.x * 5 + t.z * 3), grp = CR.grp, body = CR.body;
      grp.position.set(t.x + 0.5, 0, t.z + 0.5);
      grp.rotation.y = (i % 2) * Math.PI / 2 + (R() - 0.5) * 0.25;
      grp.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      root.add(grp);
      GE.visionBlockersCrouch.push(body);
    });

    // --- 4d) Hologramlar: terminal üstünde dönen şekil, çıkışta etiket (tüm haritalar) ---
    for (var z2 = 0; z2 < H; z2++) for (var x2 = 0; x2 < W; x2++) {
      if (g[z2][x2] === 4) {
        var holo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0),
          new THREE.MeshBasicMaterial({ color: 0x2bf0ff, wireframe: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
        holo.position.set(x2 + 0.5, 1.25, z2 + 0.5);
        root.add(holo);
        deco.holos.push(holo);
      } else if (g[z2][x2] === 3) {
        var ex = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex('EXIT', '#00ff88'), transparent: true, depthWrite: false }));
        ex.scale.set(2.2, 0.275, 1);
        ex.position.set(x2 + 0.5, WALL_H + 0.55, z2 + 0.5);
        root.add(ex);
        deco.labels.push(ex);
      }
    }

    try { buildZoneDecor(ctx, root, g, WALL_H, gfx, R, isWall); } catch (e) { console.warn('Bölge dekoru kurulamadı:', e); }

    if (!lvl.detailed || gfx <= 0) return;

    // ================= YÜKSEK DETAYLI HARİTA =================
    var rackMats = [0, 1, 2].map(function (i) {
      var t = rackTex(i + 1);
      return mat({ color: 0x1a222c, map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1.1, metalness: 0.6, roughness: 0.35 });
    });
    deco.leds = rackMats;
    var rackGeo = new THREE.BoxGeometry(0.72, 1.18, 0.07);
    var pipes = [], pipeGlow = [], floorStrips = [], vents = [];
    var stripColors = ctx.zoneCol ? [ctx.zoneCol.a, ctx.zoneCol.b, ctx.zoneCol.a] : [0x19e6ff, 0xff2bd6, 0x7a5cff];

    for (var z3 = 0; z3 < H; z3++) for (var x3 = 0; x3 < W; x3++) {
      if (g[z3][x3] !== 0) continue;
      for (var k3 = 0; k3 < 4; k3++) {
        var dx = D4[k3][0], dz = D4[k3][1];
        var fx = x3 + dx, fz = z3 + dz;
        if (isWall(fx, fz)) continue;
        var cx = x3 + 0.5 + dx * 0.52, cz = z3 + 0.5 + dz * 0.52;
        var ry = dx ? Math.PI / 2 : 0;
        var roll = R();
        if (roll < 0.2) {
          var rack = new THREE.Mesh(rackGeo, rackMats[(x3 + z3) % 3]);
          rack.position.set(cx, 0.66, cz);
          rack.rotation.y = ry;
          rack.receiveShadow = true;
          root.add(rack);
          regDecor(x3 + ',' + z3, { mesh: rack });
        } else if (roll < 0.42) {
          var py = 1.3 + R() * 0.12;
          for (var pi = 0; pi < 2; pi++) {
            pipes.push({ key: x3 + ',' + z3, x: cx + dx * 0.03 * pi, y: py + pi * 0.11, z: cz + dz * 0.03 * pi, rz: dx ? 0 : Math.PI / 2, rx: dx ? Math.PI / 2 : 0, sx: 1, sy: 1, sz: 1 });
          }
          if (R() < 0.5) pipeGlow.push({ key: x3 + ',' + z3, x: cx + dx * 0.02, y: py - 0.09, z: cz + dz * 0.02, rz: dx ? 0 : Math.PI / 2, rx: dx ? Math.PI / 2 : 0, color: stripColors[(x3 * 7 + z3) % 3] });
        } else if (roll < 0.5) {
          vents.push({ key: x3 + ',' + z3, x: cx, y: 0.32, z: cz, ry: ry });
        }
        // Zeminde duvar dibi neon şerit
        if (R() < 0.38) {
          floorStrips.push({
            x: fx + 0.5 - dx * 0.44, y: 0.052, z: fz + 0.5 - dz * 0.44,
            sx: dx ? 0.035 : 0.92, sy: 1, sz: dx ? 0.92 : 0.035,
            color: stripColors[(x3 + z3 * 3) % 3]
          });
        }
      }
    }
    addInstanced(root, new THREE.CylinderGeometry(0.045, 0.045, 1.0, 10), mat({ color: 0x55606c, metalness: 0.9, roughness: 0.3 }), pipes, true);
    addInstanced(root, new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), pipeGlow, false);
    addInstanced(root, new THREE.BoxGeometry(1, 0.012, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), floorStrips, false);
    if (vents.length) {
      var ventMat = mat({ color: 0x1a0808, emissive: 0xff3322, emissiveIntensity: 1.4, metalness: 0.5, roughness: 0.5 });
      vents.forEach(function (v) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.04), ventMat);
        m.position.set(v.x, v.y, v.z); m.rotation.y = v.ry;
        root.add(m);
        regDecor(v.key, { mesh: m });
      });
      deco.flicker.push({ mat: ventMat, base: 1.4, speed: 3 + R() * 2 });
    }

    // Oda merkezleri: renkli ışık + hacimsel ışık hüzmesi + buhar
    var rooms = [];
    for (var z4 = 2; z4 < H - 2; z4++) for (var x4 = 2; x4 < W - 2; x4++) {
      if (g[z4][x4] === 0 || g[z4][x4] === T_CRAWL) continue;
      var open = 0;
      for (var dz4 = -1; dz4 <= 1; dz4++) for (var dx4 = -1; dx4 <= 1; dx4++) if (g[z4 + dz4][x4 + dx4] !== 0) open++;
      if (open === 9) rooms.push({ x: x4, z: z4 });
    }
    var chosen = [];
    for (var ri = 0; ri < 60 && chosen.length < (gfx >= 2 ? 4 : 2) && rooms.length; ri++) {
      var c = rooms[Math.floor(R() * rooms.length)];
      if (chosen.some(function (o) { return Math.hypot(o.x - c.x, o.z - c.z) < 5; })) continue;
      chosen.push(c);
    }
    var lightCols = ctx.zoneCol ? [ctx.zoneCol.a, ctx.zoneCol.b, ctx.zoneCol.a, ctx.zoneCol.b] : [0xff2bd6, 0x19e6ff, 0xffa31a, 0x7a5cff];
    chosen.forEach(function (c, i) {
      var col = lightCols[i % lightCols.length];
      if (ctx.lights !== false) {
        var pl = new THREE.PointLight(col, 2.2, 5.5, 2);
        pl.position.set(c.x + 0.5, 1.45, c.z + 0.5);
        root.add(pl);
        deco.flicker.push({ light: pl, base: 2.2, speed: 1.5 + R() * 3, glitch: i === 0 });
      }
      // ışık hüzmesi
      var shaftMat = new THREE.MeshBasicMaterial({ color: col, map: shaftTex(), transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.7, WALL_H + 0.3, 20, 1, true), shaftMat);
      shaft.position.set(c.x + 0.5, (WALL_H + 0.3) / 2, c.z + 0.5);
      root.add(shaft);
      deco.shafts.push({ mesh: shaft, base: 0.16, phase: R() * 6 });
      // lamba gövdesi
      var lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.06, 16), mat({ color: 0x111111, emissive: col, emissiveIntensity: 2.5 }));
      lamp.position.set(c.x + 0.5, WALL_H + 0.28, c.z + 0.5);
      root.add(lamp);
    });

    // Buhar menfezleri (yükselen parçacıklar)
    if (gfx >= 1 && (ctx.particles === undefined || ctx.particles > 0)) {
      var steamSpots = [];
      for (var si = 0; si < 40 && steamSpots.length < 3 && rooms.length; si++) {
        var s = rooms[Math.floor(R() * rooms.length)];
        if (chosen.concat(steamSpots).some(function (o) { return Math.hypot(o.x - s.x, o.z - s.z) < 3; })) continue;
        steamSpots.push(s);
      }
      steamSpots.forEach(function (s) {
        var N = 26;
        var pos = new Float32Array(N * 3), life = new Float32Array(N);
        for (var n = 0; n < N; n++) { life[n] = R(); }
        var geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        var pm = new THREE.PointsMaterial({ map: softDotTex(), color: 0x9fdcff, size: 0.5, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending });
        var pts = new THREE.Points(geo, pm);
        pts.position.set(s.x + 0.5, 0.05, s.z + 0.5);
        pts.frustumCulled = false;
        root.add(pts);
        var grate = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.02, 0.6), mat({ color: 0x0b0f14, emissive: 0x2bd8ff, emissiveIntensity: 0.25, metalness: 0.8, roughness: 0.3, wireframe: false }));
        grate.position.set(s.x + 0.5, 0.05, s.z + 0.5);
        root.add(grate);
        deco.steam.push({ pts: pts, life: life, pos: pos, N: N });
      });
    }
  };

  /** Her kare: detay animasyonları + tünel tavanı soldurma */
  GE.updateExtras = function (dt, time, ctx) {
    if (!deco) return;
    dt = Math.min(dt || 0, 0.05);
    deco.holos.forEach(function (h, i) {
      h.rotation.y += dt * 1.4; h.rotation.x += dt * 0.6;
      h.position.y = 1.25 + Math.sin(time * 2 + i) * 0.05;
      h.material.color.setHex(ctx.hacked ? 0x00ff88 : 0x2bf0ff);
    });
    deco.labels.forEach(function (l, i) { l.position.y += Math.sin(time * 2.2 + i) * 0.0015; });
    deco.leds.forEach(function (m, i) {
      if (m.map) { m.emissiveIntensity = 0.8 + 0.4 * (Math.sin(time * (3 + i) + i) > 0.6 ? 1 : 0.35); }
    });
    deco.flicker.forEach(function (f) {
      var v = 0.82 + Math.sin(time * f.speed) * 0.12;
      if (f.glitch && Math.sin(time * 13.7) > 0.93) v *= 0.25;
      if (f.light) f.light.intensity = f.base * v;
      if (f.mat) f.mat.emissiveIntensity = f.base * v;
    });
    deco.shafts.forEach(function (s) { s.mesh.material.opacity = s.base * (0.75 + 0.25 * Math.sin(time * 1.3 + s.phase)); });
    deco.steam.forEach(function (s) {
      for (var n = 0; n < s.N; n++) {
        s.life[n] += dt * 0.45;
        if (s.life[n] > 1) s.life[n] -= 1;
        var L = s.life[n];
        var a = n * 2.399;
        s.pos[n * 3] = Math.cos(a) * 0.12 * (0.4 + L) + Math.sin(time + n) * 0.05;
        s.pos[n * 3 + 1] = L * 1.5;
        s.pos[n * 3 + 2] = Math.sin(a) * 0.12 * (0.4 + L);
      }
      s.pts.geometry.attributes.position.needsUpdate = true;
    });
    // Oyuncu tünele yakınsa tavanı yarı saydam yap (içerisi görünsün)
    if (deco.ductMat) {
      var target = ctx.nearDuct ? 0.28 : 1;
      deco.ductFade += (target - deco.ductFade) * Math.min(1, dt * 8);
      deco.ductMat.opacity = deco.ductFade;
      deco.ductMat.depthWrite = deco.ductFade > 0.95;
    }
  };

  // ---------------------------------------------------------------------------------
  // 5) EĞİLME POZU — Space3DUpgrade.createPlayerMesh() parçalarını harmanlar
  // ---------------------------------------------------------------------------------
  function lerp(a, b, t) { return a + (b - a) * t; }
  GE.applyCrouchPose = function (model, amount) {
    if (!model || !model.userData.parts || amount <= 0.001) return;   // gövde eğimi animate()'e ait
    var p = model.userData.parts, c = amount;
    var tilt = 0.38 * c;
    p.hips.rotation.x = lerp(p.hips.rotation.x, 0.38, c);
    if (p.tails) {
      // eğilince palto etekleri dizlerin önüne/arkasına açılır (bacağın içinden geçmesin)
      p.tails.left.rotation.x = lerp(p.tails.left.rotation.x, -0.55, c);
      p.tails.right.rotation.x = lerp(p.tails.right.rotation.x, -0.55, c);
      p.tails.left.rotation.z = lerp(p.tails.left.rotation.z, -0.3, c);
      p.tails.right.rotation.z = lerp(p.tails.right.rotation.z, 0.3, c);
    }
    p.hips.position.y = lerp(p.hips.position.y, 0.66, c);
    var legs = [p.leftLeg, p.rightLeg];
    legs.forEach(function (leg) {
      var swing = leg.pivot.rotation.x;
      leg.pivot.rotation.x = lerp(swing, -1.2 - tilt + swing * 0.35, c);
      leg.joint.rotation.x = lerp(leg.joint.rotation.x, 1.75 + Math.max(0, -swing) * 0.3, c);
    });
    // ayak bileği: eğilince de taban yere paralel kalsın
    legs.forEach(function (leg) {
      if (leg.extra) leg.extra.rotation.x = -(leg.pivot.rotation.x + leg.joint.rotation.x + p.hips.rotation.x) * 0.95;
    });
    [p.leftArm, p.rightArm].forEach(function (arm) {
      arm.pivot.rotation.x = lerp(arm.pivot.rotation.x, -0.55 + arm.pivot.rotation.x * 0.3, c);
      arm.joint.rotation.x = lerp(arm.joint.rotation.x || 0, -0.9, c);
    });
    if (p.visorLight) p.visorLight.intensity = lerp(0.8, 0.35, c);
  };


  // ---------------------------------------------------------------------------------
  // 7) MİNİ HARİTA (RADAR)
  // ---------------------------------------------------------------------------------
  var mm = { base: null, cell: 9, W: 0, H: 0 };
  GE.minimapBuild = function (g) {
    var cv = document.getElementById('minimap');
    if (!cv || !g || !g.length) return;
    var H = g.length, W = g[0].length;
    var cell = Math.floor(Math.min(cv.width / W, cv.height / H));
    mm.cell = cell; mm.W = W; mm.H = H;
    mm.ox = Math.floor((cv.width - W * cell) / 2); mm.oy = Math.floor((cv.height - H * cell) / 2);
    var b = document.createElement('canvas'); b.width = cv.width; b.height = cv.height;
    var c = b.getContext('2d');
    c.fillStyle = '#02060a'; c.fillRect(0, 0, b.width, b.height);
    for (var z = 0; z < H; z++) for (var x = 0; x < W; x++) {
      var v = g[z][x], col = null;
      if (v === 0) {
        // sadece zemine komşu duvarları çiz (harita hatları)
        var edge = false;
        for (var k = 0; k < 4 && !edge; k++) { var r = g[z + D4[k][1]]; if (r && r[x + D4[k][0]] !== undefined && r[x + D4[k][0]] !== 0) edge = true; }
        if (edge) col = '#1d4a58';
      } else if (v === 7) col = '#8a6a00';
      else if (v === 8) col = '#3c4a56';
      else col = '#0d2430';
      if (col) { c.fillStyle = col; c.fillRect(mm.ox + x * cell, mm.oy + z * cell, cell, cell); }
    }
    mm.base = b;
  };
  GE.minimapDraw = function (st) {
    var cv = document.getElementById('minimap');
    if (!cv || !mm.base) return;
    var c = cv.getContext('2d'), s = mm.cell, ox = mm.ox, oy = mm.oy;
    c.drawImage(mm.base, 0, 0);
    var t = performance.now() * 0.001;
    // fanlar / terminal / çıkış
    st.grid.forEach(function (row, z) {
      row.forEach(function (v, x) {
        if (v === 5 && !st.hacked) { c.fillStyle = '#ff2b6a'; c.fillRect(ox + x * s + 1, oy + z * s + 1, s - 2, s - 2); }
        else if (v === 4) { c.fillStyle = st.hacked ? '#00ff88' : (Math.sin(t * 6) > 0 ? '#ffd400' : '#806a00'); c.fillRect(ox + x * s + 1, oy + z * s + 1, s - 2, s - 2); }
        else if (v === 3) { c.strokeStyle = st.hacked ? '#00ff88' : '#2b6a4a'; c.lineWidth = 2; c.strokeRect(ox + x * s + 1, oy + z * s + 1, s - 2, s - 2); }
        else if (v === 8) {
          // Kayma kısayolu (duvar deliğindeki kasa): sadece minik, soluk bir nokta — yeri belli, ama dikkat çekmez
          var g2 = st.grid, W0 = function (xx, zz) { return !g2[zz] || g2[zz][xx] === 0 || g2[zz][xx] === undefined; };
          if ((W0(x, z - 1) && W0(x, z + 1) && !W0(x - 1, z) && !W0(x + 1, z)) || (W0(x - 1, z) && W0(x + 1, z) && !W0(x, z - 1) && !W0(x, z + 1))) {
            c.fillStyle = 'rgba(255,170,70,0.42)'; c.beginPath(); c.arc(ox + (x + 0.5) * s, oy + (z + 0.5) * s, Math.max(1.2, s * 0.17), 0, Math.PI * 2); c.fill();
          }
        }
      });
    });
    // karanlık odalar, kapılar, anahtar kartlar
    (st.dark || []).forEach(function (r) { c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(ox + r.x * s, oy + r.z * s, r.w * s, r.h * s); });
    (st.doors || []).forEach(function (d) {
      c.fillStyle = d.open ? '#2b6a4a' : '#ffc400';
      c.fillRect(ox + d.x * s + 1, oy + d.z * s + 1, s - 2, s - 2);
    });
    (st.keys || []).forEach(function (k) {
      if (k.got) return;
      c.fillStyle = (Math.sin(t * 5) > 0) ? '#ffc400' : '#fff1a0';
      c.fillRect(ox + k.x * s - s * 0.35, oy + k.z * s - s * 0.22, s * 0.7, s * 0.44);
    });
    // lazerler ve veri çipleri
    (st.lasers || []).forEach(function (l) {
      if (!l.on) return;
      c.fillStyle = '#ff1133'; c.fillRect(ox + l.x * s + s * 0.15, oy + l.z * s + s * 0.4, s * 0.7, s * 0.2);
      c.fillRect(ox + l.x * s + s * 0.4, oy + l.z * s + s * 0.15, s * 0.2, s * 0.7);
    });
    (st.chips || []).forEach(function (ch) {
      if (ch.got) return;
      var cx = ox + ch.x * s, cz = oy + ch.z * s, r = s * 0.32;
      c.fillStyle = '#2bf0ff'; c.beginPath(); c.moveTo(cx, cz - r); c.lineTo(cx + r, cz); c.lineTo(cx, cz + r); c.lineTo(cx - r, cz); c.closePath(); c.fill();
    });
    if (st.bench) {   // atölye masası: turuncu anahtar işareti
      var bx = ox + st.bench.x * s, bz = oy + st.bench.z * s, br = Math.max(3, s * 0.45);
      c.strokeStyle = '#ff9a3c'; c.lineWidth = Math.max(1.2, s * 0.14);
      c.strokeRect(bx - br, bz - br, br * 2, br * 2);
      c.fillStyle = 'rgba(255,154,60,' + (0.35 + 0.25 * Math.sin(t * 3)).toFixed(2) + ')'; c.fillRect(bx - br * 0.55, bz - br * 0.55, br * 1.1, br * 1.1);
    }
    (st.mines || []).forEach(function (m) {
      if (m.t < 1.2) return;
      c.fillStyle = Math.sin(m.t * 9) > 0 ? '#ff5a1a' : '#7a2a08';
      c.beginPath(); c.arc(ox + m.x * s, oy + m.z * s, Math.max(1.5, s * 0.2), 0, Math.PI * 2); c.fill();
    });
    // KARIŞTIRILMIŞ RADAR (derin güverteler): keşfedilmemiş kareler karanlık
    if (st.fog) {
      var F = st.fog, Wf = F.W;
      c.fillStyle = 'rgba(2,5,9,0.94)';
      for (var fz = 0; fz < F.H; fz++) for (var fx = 0; fx < Wf; fx++) if (!F.data[fz * Wf + fx]) c.fillRect(ox + fx * s, oy + fz * s, s + 0.5, s + 0.5);
      // parazit
      c.fillStyle = 'rgba(120,200,255,0.05)';
      for (var q = 0; q < 40; q++) c.fillRect(Math.random() * cv.width, Math.random() * cv.height, 2, 1);
      (F.pins || []).forEach(function (pn) {   // her zaman görünen işaretler (zorluğa göre)
        if (F.data[pn.z * Wf + pn.x]) return;
        if (pn.v === 4) { c.fillStyle = 'rgba(255,212,0,0.75)'; c.fillRect(ox + pn.x * s + 1, oy + pn.z * s + 1, s - 2, s - 2); }
        else { c.strokeStyle = 'rgba(0,255,136,0.8)'; c.lineWidth = 2; c.strokeRect(ox + pn.x * s + 1, oy + pn.z * s + 1, s - 2, s - 2); }
      });
      if (st.scout) { c.strokeStyle = '#38e8ff'; c.lineWidth = 1.5; c.beginPath(); c.arc(ox + st.scout.x * s, oy + st.scout.z * s, Math.max(3, s * 0.4), 0, Math.PI * 2); c.stroke(); }
    }
    (st.kb || []).forEach(function (b) {   // bağlantı kutuları: mavi kare
      var kx = ox + b.wx * s, kz = oy + b.wz * s, kr = Math.max(2.5, s * 0.32);
      c.fillStyle = b.on ? '#38e8ff' : '#ff3d5a'; c.fillRect(kx - kr, kz - kr, kr * 2, kr * 2);
    });
    if (st.lkp) {   // son görülen yer: kırmızı titreşen siluet halkası
      var lx = ox + st.lkp.x * s, lz = oy + st.lkp.z * s, lr = Math.max(3.5, s * 0.55);
      c.strokeStyle = 'rgba(255,61,90,' + (0.55 + 0.35 * Math.sin(t * 7)).toFixed(2) + ')'; c.lineWidth = Math.max(1.2, s * 0.14);
      c.setLineDash([2, 2]); c.beginPath(); c.arc(lx, lz, lr, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
      c.fillStyle = 'rgba(255,61,90,0.8)'; c.beginPath(); c.arc(lx, lz - lr * 0.25, lr * 0.28, 0, Math.PI * 2); c.fill();
      c.fillRect(lx - lr * 0.22, lz + lr * 0.05, lr * 0.44, lr * 0.45);
    }
    // drone görüş konileri ve noktaları
    st.enemies.forEach(function (e) {
      if (!e.brain || e._captured) return;   // envantere alınan mayıncı radarda görünmez
      if (st.fog && !e._rv) return;          // karışık radar: görülmeyen drone gizli
      if (st.fog && e._rv === 2) {           // son görüldüğü yer (soluk)
        c.fillStyle = 'rgba(255,106,58,0.35)'; c.beginPath(); c.arc(ox + e._gx * s, oy + e._gz * s, Math.max(2, s * 0.3), 0, Math.PI * 2); c.fill(); return;
      }
      var ex = ox + e.x * s, ez = oy + e.z * s;
      var stunned = e.stunned > 0;
      if (!stunned) {
        var a = e.brain._facingAngle, half = (e.brain.visionFOV / 2) * Math.PI / 180, R = e.brain.visionRange * s;
        // dünya: ileri = (sin a, cos a) -> canvas açısı = atan2(cos a, sin a)
        var ca = Math.atan2(Math.cos(a), Math.sin(a));
        c.beginPath(); c.moveTo(ex, ez); c.arc(ex, ez, R, ca - half, ca + half); c.closePath();
        c.fillStyle = e.chasing ? 'rgba(255,40,70,0.35)' : (e.detect > 0.05 ? 'rgba(255,170,0,0.28)' : 'rgba(255,80,80,0.14)');
        c.fill();
      }
      if (e.disabled) { c.fillStyle = '#4a5560'; c.beginPath(); c.arc(ex, ez, Math.max(2, s * 0.25), 0, Math.PI * 2); c.fill(); return; }
      c.fillStyle = e.isCamera ? '#ff9d2b' : (stunned ? '#5aa0ff' : (e.chasing ? '#ff2244' : '#ff6a3a'));
      if (e.isCamera) { c.fillRect(ex - s * 0.25, ez - s * 0.25, s * 0.5, s * 0.5); return; }
      c.beginPath(); c.arc(ex, ez, Math.max(2.5, s * 0.33), 0, Math.PI * 2); c.fill();
    });
    // oyuncu oku
    var px = ox + st.player.x * s, pz = oy + st.player.z * s, f = st.player.facing;
    c.save(); c.translate(px, pz); c.rotate(f);
    c.fillStyle = st.player.crouching ? '#00e1ff' : '#00ff88';
    c.shadowColor = c.fillStyle; c.shadowBlur = 6;
    c.beginPath(); c.moveTo(s * 0.7, 0); c.lineTo(-s * 0.45, s * 0.42); c.lineTo(-s * 0.2, 0); c.lineTo(-s * 0.45, -s * 0.42); c.closePath(); c.fill();
    c.restore();
  };

  // ---------------------------------------------------------------------------------
  // 8) PROSEDÜREL ATMOSFER SESİ + GERİLİM MÜZİĞİ (dosya gerektirmez)
  // ---------------------------------------------------------------------------------
  var au = { ctx: null, master: null, tension: 0, tensionGain: null, started: false, timer: null, step: 0, nextT: 0, vol: 1, paused: false };
  GE.audio = au;
  GE.audioStart = function (ctx) {
    if (au.started || !ctx) return;
    // Yeni ses motoru (ses.js) varsa ortam + müzik orada çalar
    if (window.GameAudio && GameAudio.init(ctx)) { au.started = true; au.delegate = true; GameAudio.setMode('game'); return; }
    try {
      au.ctx = ctx; au.started = true;
      au.master = ctx.createGain(); au.master.gain.value = 0; au.master.connect(ctx.destination);
      // Gemi uğultusu
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 170; lp.Q.value = 3;
      var hum = ctx.createGain(); hum.gain.value = 0.11;
      [55, 55.6, 82.4].forEach(function (f, i) {
        var o = ctx.createOscillator(); o.type = i === 2 ? 'triangle' : 'sawtooth'; o.frequency.value = f;
        var g = ctx.createGain(); g.gain.value = i === 2 ? 0.25 : 0.5; o.connect(g); g.connect(lp); o.start();
      });
      var lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; var lfoG = ctx.createGain(); lfoG.gain.value = 60;
      lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start();
      lp.connect(hum); hum.connect(au.master);
      // Havalandırma hışırtısı
      var len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
      var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 0.6;
      var ng = ctx.createGain(); ng.gain.value = 0.022;
      noise.connect(bp); bp.connect(ng); ng.connect(au.master); noise.start();
      // Gerilim katmanı
      au.tensionGain = ctx.createGain(); au.tensionGain.gain.value = 0; au.tensionGain.connect(au.master);
      au.delay = ctx.createDelay(1); au.delay.delayTime.value = 0.375;
      var fb = ctx.createGain(); fb.gain.value = 0.32; au.delay.connect(fb); fb.connect(au.delay); au.delay.connect(au.master);
      au.nextT = ctx.currentTime + 0.1;
      au.timer = setInterval(schedule, 60);
      au.master.gain.setTargetAtTime(au.vol * 0.55, ctx.currentTime, 1.5);
    } catch (err) { console.warn('[GameExtras] Atmosfer sesi başlatılamadı:', err); }
  };
  var ARP = [0, 3, 7, 10, 12, 10, 7, 3];
  function note(t, freq, dur, type, gain, dest) {
    var o = au.ctx.createOscillator(), g = au.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.02);
  }
  function schedule() {
    if (!au.ctx || au.ctx.state !== 'running') return;
    var ctx = au.ctx, stepDur = 60 / 132 / 2;
    while (au.nextT < ctx.currentTime + 0.25) {
      var t = au.nextT, st = au.step++;
      if (au.tension > 0.02 && !au.paused) {
        // bas nabız + arpej (re minör)
        if (st % 2 === 0) note(t, 36.7 * (st % 16 < 8 ? 1 : 1.189), 0.22, 'square', 0.12 * au.tension, au.tensionGain);
        if (au.tension > 0.5) note(t, 293.7 * Math.pow(2, ARP[st % 8] / 12), 0.14, 'sawtooth', 0.035 * au.tension, au.delay);
        if (st % 4 === 2) note(t, 2400, 0.03, 'square', 0.02 * au.tension, au.tensionGain);
      } else if (Math.random() < 0.012 && !au.paused) {
        // uzaktan metal tıkırtısı
        note(t, 600 + Math.random() * 900, 0.5, 'sine', 0.025, au.delay);
      }
      au.nextT += stepDur;
    }
    au.tensionGain.gain.setTargetAtTime(au.paused ? 0 : 1, ctx.currentTime, 0.3);
  }
  // Yönlü kısa drone sinyali (stereo)
  GE.audioBlip = function (pan, gain, freq) {
    if (au.delegate) { if (!au.paused && gain >= 0.01) GameAudio.sfx('blip', { pan: pan, gain: gain, freq: freq }); return; }
    if (!au.started || !au.ctx || au.paused || gain < 0.01) return;
    try {
      var ctx = au.ctx, t = ctx.currentTime;
      var o = ctx.createOscillator(), g = ctx.createGain();
      var p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      o.type = 'sine'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 0.7, t + 0.12);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22 * gain + 0.0002, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(g);
      if (p) { p.pan.setValueAtTime(pan, t); g.connect(p); p.connect(au.master); } else g.connect(au.master);
      o.start(t); o.stop(t + 0.16);
    } catch (e) {}
  };
  GE.audioSet = function (o) {
    if (!au.started) return;
    if (au.delegate) {
      if (o.paused !== undefined) { au.paused = o.paused; GameAudio.setPaused(o.paused); }
      if (o.tension !== undefined) GameAudio.setIntensity(Math.max(0.1, o.tension));
      return;
    }
    if (o.tension !== undefined) au.tension += (o.tension - au.tension) * (o.tension > au.tension ? 0.25 : 0.02);
    if (o.paused !== undefined) au.paused = o.paused;
    if (o.volume !== undefined) au.vol = o.volume;
    var target = au.vol * (au.paused ? 0.25 : 0.55);
    if (Math.abs((au._lastTarget || -1) - target) > 0.001) {
      au._lastTarget = target;
      au.master.gain.setTargetAtTime(target, au.ctx.currentTime, 0.4);
    }
  };


  // ---------------------------------------------------------------------------------
  // 9) GRAFİK AYARLARI: ön ayarlar + özel ayarlar + donanım algılama
  // ---------------------------------------------------------------------------------
  GE.GFX_PRESETS = [
    { name: 'ÇOK DÜŞÜK', scale: 0.6, shadows: 0, bloom: false, particles: 0, detail: 0, lights: 0, aa: false, dynRes: true, menuVideo: false },
    { name: 'DÜŞÜK', scale: 0.8, shadows: 0, bloom: false, particles: 1, detail: 1, lights: 0, aa: false, dynRes: true, menuVideo: true },
    { name: 'ORTA', scale: 0.9, shadows: 1, bloom: false, particles: 1, detail: 1, lights: 1, aa: false, dynRes: true, menuVideo: true },
    { name: 'YÜKSEK', scale: 1.0, shadows: 2, bloom: true, particles: 2, detail: 2, lights: 1, aa: true, dynRes: false, menuVideo: true }
  ];
  GE.GFX_OPTS = {
    preset: { label: 'ÖN AYAR', values: [0, 1, 2, 3], text: function (v) { return v === 4 ? 'ÖZEL' : GE.GFX_PRESETS[v].name; } },
    scale: { label: 'ÇÖZÜNÜRLÜK', values: [0.5, 0.6, 0.7, 0.8, 0.9, 1.0], text: function (v) { return '%' + Math.round(v * 100); } },
    shadows: { label: 'GÖLGELER', values: [0, 1, 2], text: function (v) { return ['KAPALI', 'DÜŞÜK', 'YÜKSEK'][v]; } },
    bloom: { label: 'IŞIK PARLAMASI', values: [false, true], text: function (v) { return v ? 'AÇIK' : 'KAPALI'; } },
    particles: { label: 'PARÇACIKLAR', values: [0, 1, 2], text: function (v) { return ['KAPALI', 'AZ', 'NORMAL'][v]; } },
    detail: { label: 'HARİTA DETAYI', values: [0, 1, 2], text: function (v) { return ['DÜŞÜK', 'NORMAL', 'YÜKSEK'][v]; } },
    lights: { label: 'DİNAMİK IŞIKLAR', values: [0, 1], text: function (v) { return v ? 'NORMAL' : 'AZ'; } },
    aa: { label: 'KENAR YUMUŞATMA', values: [false, true], text: function (v) { return v ? 'AÇIK' : 'KAPALI'; } },
    dynRes: { label: 'FPS KORUMA', values: [false, true], text: function (v) { return v ? 'AÇIK' : 'KAPALI'; } },
    menuVideo: { label: 'MENÜ VİDEOSU', values: [false, true], text: function (v) { return v ? 'AÇIK' : 'KAPALI'; } },
    fps: { label: 'FPS GÖSTERGESİ', values: [false, true], text: function (v) { return v ? 'AÇIK' : 'KAPALI'; } }
  };
  var GFX_KEY = 'nur01_gfx';
  function presetObj(i) { var o = { preset: i, fps: false }; var p = GE.GFX_PRESETS[i]; for (var k in p) if (k !== 'name') o[k] = p[k]; return o; }

  GE.detectGfx = function () {
    var gpu = '', preset = 2;
    try {
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return { preset: 0, gpu: 'WebGL yok' };
      var ext = gl.getExtension('WEBGL_debug_renderer_info');
      gpu = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER));
      var lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
    } catch (e) {}
    var g = gpu.toLowerCase();
    var mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 4;
    if (/swiftshader|llvmpipe|software|basic render/.test(g)) preset = 0;
    else if (/mali|adreno|powervr|apple gpu/.test(g)) preset = 1;
    else if (/intel|uhd|hd graphics|iris/.test(g)) preset = 1;
    else if (/radeon\(tm\) graphics|vega \d|radeon graphics/.test(g)) preset = 1;
    else if (/rtx|gtx 1[0-9]{3}|rx [5-7][0-9]{3}|radeon pro|quadro/.test(g)) preset = 3;
    else if (/nvidia|geforce|radeon/.test(g)) preset = 2;
    if (mem <= 4) preset = Math.min(preset, 1);
    if (cores <= 2) preset = 0;
    return { preset: preset, gpu: gpu || 'bilinmiyor' };
  };
  GE.loadGfx = function () {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(GFX_KEY) || 'null'); } catch (e) {}
    if (saved && typeof saved === 'object') {
      var pi = saved.preset | 0;
      var base = presetObj(pi >= 0 && pi <= 3 ? pi : 2);
      if (pi === 4) {
        // ÖZEL: kullanıcının tek tek seçtikleri
        for (var k in GE.GFX_OPTS) if (saved[k] !== undefined) base[k] = saved[k];
        base.preset = 4;
      } else {
        // hazır ön ayar: güncel ön ayar değerleri kullanılır (oyun güncellenince eski kayıtlı değerler kalmasın)
        if (saved.fps !== undefined) base.fps = saved.fps;
        if (saved.menuVideo !== undefined) base.menuVideo = saved.menuVideo;
      }
      GE.gfx = base;
    } else {
      var d = GE.detectGfx();
      GE.gfx = presetObj(d.preset);
      GE.gfx.autoDetected = true;
      GE.saveGfx();
    }
    return GE.gfx;
  };
  GE.saveGfx = function () { try { localStorage.setItem(GFX_KEY, JSON.stringify(GE.gfx)); } catch (e) {} };
  GE.applyPreset = function (i) { var fps = GE.gfx ? GE.gfx.fps : false; GE.gfx = presetObj(i); GE.gfx.fps = fps; GE.saveGfx(); };
  GE.stepGfxOpt = function (key, d) {
    var o = GE.GFX_OPTS[key]; if (!o || !GE.gfx) return;
    if (key === 'preset') {
      var cur = GE.gfx.preset === 4 ? 2 : GE.gfx.preset;
      GE.applyPreset((cur + d + 4) % 4);
      return;
    }
    var vals = o.values, i = vals.indexOf(GE.gfx[key]);
    if (i < 0) i = 0;
    GE.gfx[key] = vals[(i + d + vals.length) % vals.length];
    if (key !== 'fps') GE.gfx.preset = 4;   // elle değişince ÖZEL
    GE.saveGfx();
  };
  GE.gfxText = function (key) { var o = GE.GFX_OPTS[key]; return o ? o.text(GE.gfx[key]) : ''; };
  // Eski kod uyumu: 0 düşük / 1 orta / 2 yüksek katman
  GE.gfxTier = function () { var g = GE.gfx || presetObj(2); return g.detail >= 2 && g.lights ? 2 : (g.detail >= 1 ? 1 : 0); };
  GE.gfxLoadText = function () {
    var g = GE.gfx; if (!g) return '';
    var w = g.scale * g.scale * 2 + g.shadows * 1.2 + (g.bloom ? 1 : 0) + g.particles * 0.4 + g.detail * 0.6 + g.lights * 1.2 + (g.aa ? 0.6 : 0);
    return w < 2.2 ? 'HAFİF — zayıf sistemlere uygun' : (w < 4.5 ? 'ORTA — çoğu sisteme uygun' : 'AĞIR — güçlü ekran kartı önerilir');
  };
  GE.loadGfx();

  // ---------------------------------------------------------------------------------
  // 6) GRAFİK PROFİLLERİ + POST-PROCESSING (bloom, yumuşatma)
  // ---------------------------------------------------------------------------------
  GE.GFX = [
    { pixelRatio: 1.0, shadowSize: 1024, shadowType: 'basic', bloom: false, exposure: 1.1 },
    { pixelRatio: 1.25, shadowSize: 2048, shadowType: 'soft', bloom: true, bloomRes: 0.5, exposure: 1.12 },
    { pixelRatio: 2.0, shadowSize: 2048, shadowType: 'soft', bloom: true, bloomRes: 1.0, exposure: 1.12 }
  ];
  GE.gfxProfile = function (i) { return GE.GFX[Math.max(0, Math.min(2, i | 0))]; };

  var fx = { composer: null, bloom: null, fxaa: null, enabled: false };
  GE.postfx = fx;
  GE.setupPostFX = function (renderer, scene, camera, gfxIdx) {
    fx.enabled = false;
    var prof = GE.gfxProfile(gfxIdx);
    if (GE.gfx) prof = { bloom: !!GE.gfx.bloom, bloomRes: GE.gfx.shadows >= 2 ? 0.75 : 0.4 };
    if (!prof.bloom || !renderer || !THREE.EffectComposer || !THREE.UnrealBloomPass) return false;
    try {
      var size = renderer.getDrawingBufferSize(new THREE.Vector2());
      var isGL2 = renderer.capabilities && renderer.capabilities.isWebGL2;
      var high = GE.gfx ? (GE.gfx.preset === 3 || GE.gfx.shadows >= 2) : true;
      var wantMSAA = GE.gfx ? !!GE.gfx.aa : true;
      // Orta: MSAA yerine ucuz FXAA ve 8-bit hedef (zayıf kartlarda bant genişliği yarıya iner)
      var rtOpts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, type: (isGL2 && high) ? THREE.HalfFloatType : THREE.UnsignedByteType };
      var rt;
      if (isGL2 && THREE.WebGLMultisampleRenderTarget && wantMSAA) {
        rt = new THREE.WebGLMultisampleRenderTarget(size.x, size.y, rtOpts);
        rt.samples = 4;
      } else {
        rt = new THREE.WebGLRenderTarget(size.x, size.y, rtOpts);
      }
      var composer = new THREE.EffectComposer(renderer, rt);
      composer.setPixelRatio(1);   // boyut zaten çizim tamponu boyutu
      composer.addPass(new THREE.RenderPass(scene, camera));
      var res = new THREE.Vector2(size.x * prof.bloomRes, size.y * prof.bloomRes);
      var bloom = new THREE.UnrealBloomPass(res, 0.7, 0.5, 0.78);
      composer.addPass(bloom);
      var gamma = new THREE.ShaderPass(THREE.GammaCorrectionShader);
      composer.addPass(gamma);
      if (!(isGL2 && THREE.WebGLMultisampleRenderTarget && wantMSAA) && THREE.FXAAShader) {
        var fxaa = new THREE.ShaderPass(THREE.FXAAShader);
        fxaa.material.uniforms.resolution.value.set(1 / size.x, 1 / size.y);
        composer.addPass(fxaa);
        fx.fxaa = fxaa;
      }
      fx.composer = composer; fx.bloom = bloom; fx.bloomRes = prof.bloomRes;
      fx.enabled = true;
      return true;
    } catch (err) {
      console.warn('[GameExtras] Post-processing kapatıldı:', err);
      fx.enabled = false;
      return false;
    }
  };
  GE.resizePostFX = function (renderer) {
    if (!fx.enabled || !fx.composer) return;
    var size = renderer.getDrawingBufferSize(new THREE.Vector2());
    fx.composer.setSize(size.x, size.y);
    if (fx.bloom) fx.bloom.setSize(size.x * fx.bloomRes, size.y * fx.bloomRes);
    if (fx.fxaa) fx.fxaa.material.uniforms.resolution.value.set(1 / size.x, 1 / size.y);
  };
  GE.render = function (renderer, scene, camera) {
    if (fx.enabled && fx.composer) {
      try { fx.composer.render(); return; } catch (err) {
        console.warn('[GameExtras] Bloom hatası, normal çizime dönülüyor:', err);
        fx.enabled = false;
      }
    }
    renderer.render(scene, camera);
  };
})(window);
