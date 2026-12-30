/* =============================================================================================
 *  space3dUpgrade.js
 *  NUR-01 // Space Adventure — Profesyonel Bilim-Kurgu Görsel & Yapay Zeka Yükseltmesi
 * ---------------------------------------------------------------------------------------------
 *  Bu modül mevcut Three.js oyununuza EKLENEN, bağımsız (drop-in) bir yükseltme katmanıdır.
 *  Oyunun kendi ana dosyalarını (sahne kurulumu, oyuncu hareketi, render loop vb.) DEĞİŞTİRMEZ;
 *  bunun yerine üç alt sistemi `window.Space3DUpgrade` altında dışa aktarır ve siz bunları
 *  kendi `createLevel()`, `createPlayer()`, `spawnEnemy()` ve `updateEnemies()` fonksiyonlarınızın
 *  içinden çağırırsınız.
 *
 *  İÇİNDEKİLER
 *    1) createSciFiMaterials()   -> Duvar/Zemin/Terminal/Fan/EXIT için prosedürel materyal+mesh'ler
 *    2) createPlayerMesh()       -> Eklemli 3D siber-ajan
 *       createEnemyMesh(type)    -> seeker / scanner / sentinel güvenlik robotları
 *    3) Pathfinding + updateEnemyAI() -> levels.js'teki "raw" ızgarasını kullanan A* yol bulma
 *                                        + çok yönlü Raycaster ile duvara takılmayı tamamen engelleme
 *
 *  KURULUM
 *    <script src="three.min.js"></script>
 *    <script src="levels.js"></script>
 *    <script src="space3dUpgrade.js"></script>   <!-- three.js'ten SONRA yüklenmeli -->
 *    <script src="game.js"></script>             <!-- window.Space3DUpgrade burada kullanılabilir -->
 *
 *  TEMEL VARSAYIMLAR (projenize göre `options` ile değiştirilebilir)
 *    - Dünya ekseni: X = sütun (tx), Z = satır (ty), Y = yukarı. Her hücre `tileSize` birim (varsayılan 2).
 *    - levels.js'teki `raw` matrisinde "0" = duvar, "4" = terminal -> A* için varsayılan ENGEL kümesi.
 *      "1" zemin, "2" oyuncu başlangıcı, "3" exit, "5" siper, "6" fan -> yürünebilir kabul edilir.
 *    - Düşman/duvar çarpışma kontrolü için raycaster'a verilecek bir `wallMeshes` dizisine
 *      (veya tek bir Object3D grubuna) ihtiyaç vardır. Duvar mesh'lerinizi oluştururken
 *      `mesh.userData.isWall = true` işaretlemeniz ve bunları tek bir diziye toplamanız önerilir.
 *
 *  HIZLI ENTEGRASYON ÖRNEĞİ (dosyanın en altındaki yorum bloğuna bakınız).
 * ============================================================================================= */

(function (global) {
  'use strict';

  var THREE = global.THREE;
  var MathUtils = (THREE && (THREE.MathUtils || THREE.Math)) || null;
  if (!THREE) {
    console.error('[Space3DUpgrade] THREE.js bulunamadı. Bu script three.js YÜKLENDİKTEN SONRA eklenmelidir.');
  }

  // ===========================================================================================
  // 0) ORTAK SABİTLER VE YARDIMCI FONKSİYONLAR
  // ===========================================================================================

  var TILE = {
    WALL: 0,
    FLOOR: 1,
    PLAYER_START: 2,
    EXIT: 3,
    TERMINAL: 4,
    COVER: 5,
    FAN: 6
  };

  var DEFAULTS = {
    TILE_SIZE: 2,
    WALL_HEIGHT: 2.4,
    OBSTACLE_TILES: [TILE.WALL, TILE.TERMINAL],
    EYE_HEIGHT: 1.1
  };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // Açıyı en kısa yoldan (-PI..PI) hedefe doğru yumuşakça döndürür (0/2PI sıçramasını önler)
  function lerpAngle(a, b, t) {
    var diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    return a + diff * t;
  }

  function hashNoise(x, y, seed) {
    var n = Math.sin(x * 127.1 + y * 311.7 + (seed || 0) * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  // =============================================================================================
  // 1) PROSEDÜREL BİLİM-KURGU DOKULARI (HTML5 Canvas -> THREE.CanvasTexture)
  // =============================================================================================

  function drawRivet(ctx, x, y, r) {
    var g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0.2, x, y, r);
    g.addColorStop(0, 'rgba(220,230,235,0.9)');
    g.addColorStop(0.5, 'rgba(90,100,110,0.9)');
    g.addColorStop(1, 'rgba(10,12,15,0.9)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawHazardStripeBand(ctx, size, bandY, bandH, colorA, colorB) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, bandY, size, bandH);
    ctx.clip();
    ctx.fillStyle = colorA;
    ctx.fillRect(0, bandY, size, bandH);
    ctx.fillStyle = colorB;
    var stripeW = bandH * 0.9;
    for (var x = -bandH * 2; x < size + bandH * 2; x += stripeW * 2) {
      ctx.beginPath();
      ctx.moveTo(x, bandY + bandH);
      ctx.lineTo(x + bandH, bandY);
      ctx.lineTo(x + bandH + stripeW, bandY);
      ctx.lineTo(x + stripeW, bandY + bandH);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function makeCanvas(size) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    return c;
  }

  function finalizeTexture(canvas, repeatX, repeatY) {
    var tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX || 1, repeatY || 1);
    tex.anisotropy = 4;
    return tex;
  }

  // --- DUVAR: koyu titanyum zırh plakası + perçinler + sarı-siyah uyarı şeridi + neon enerji hattı
  function createWallAlbedoTexture() {
    var size = 512;
    var c = makeCanvas(size), ctx = c.getContext('2d');

    var grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, '#2b313b');
    grad.addColorStop(0.5, '#1d2128');
    grad.addColorStop(1, '#13161b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    var panels = 3;
    var ps = size / panels;
    ctx.strokeStyle = 'rgba(0,0,0,0.65)';
    ctx.lineWidth = 5;
    for (var i = 0; i <= panels; i++) {
      ctx.beginPath(); ctx.moveTo(i * ps, 0); ctx.lineTo(i * ps, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * ps); ctx.lineTo(size, i * ps); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(150,185,205,0.12)';
    ctx.lineWidth = 1;
    for (var px = 0; px < panels; px++) {
      for (var py = 0; py < panels; py++) {
        ctx.strokeRect(px * ps + 4, py * ps + 4, ps - 8, ps - 8);
        var ox = px * ps, oy = py * ps;
        drawRivet(ctx, ox + 10, oy + 10, 4.2);
        drawRivet(ctx, ox + ps - 10, oy + 10, 4.2);
        drawRivet(ctx, ox + 10, oy + ps - 10, 4.2);
        drawRivet(ctx, ox + ps - 10, oy + ps - 10, 4.2);
      }
    }

    // Sarı/siyah endüstriyel uyarı şeridi (alt kenar)
    drawHazardStripeBand(ctx, size, size * 0.86, size * 0.07, '#e8b923', '#15130a');

    // Neon enerji borusu çizgisi (orta yükseklik)
    var neonY = size * 0.42;
    var ng = ctx.createLinearGradient(0, neonY - 7, 0, neonY + 7);
    ng.addColorStop(0, 'rgba(60,225,255,0)');
    ng.addColorStop(0.5, 'rgba(120,240,255,0.95)');
    ng.addColorStop(1, 'rgba(60,225,255,0)');
    ctx.fillStyle = ng;
    ctx.fillRect(0, neonY - 7, size, 14);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillRect(0, neonY - 1.5, size, 3);

    // Aşınma / kir lekeleri
    for (var n = 0; n < 2200; n++) {
      ctx.fillStyle = 'rgba(0,0,0,' + (Math.random() * 0.1).toFixed(3) + ')';
      ctx.fillRect(Math.random() * size, Math.random() * size, 1.5, 1.5);
    }

    return finalizeTexture(c, 1, 1);
  }

  function createWallBumpTexture() {
    var size = 512;
    var c = makeCanvas(size), ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    var panels = 3, ps = size / panels;
    ctx.strokeStyle = '#303030';
    ctx.lineWidth = 6;
    for (var i = 0; i <= panels; i++) {
      ctx.beginPath(); ctx.moveTo(i * ps, 0); ctx.lineTo(i * ps, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * ps); ctx.lineTo(size, i * ps); ctx.stroke();
    }
    for (var px = 0; px < panels; px++) {
      for (var py = 0; py < panels; py++) {
        var ox = px * ps, oy = py * ps;
        [[10, 10], [ps - 10, 10], [10, ps - 10], [ps - 10, ps - 10]].forEach(function (o) {
          ctx.fillStyle = '#c8c8c8';
          ctx.beginPath(); ctx.arc(ox + o[0], oy + o[1], 5, 0, Math.PI * 2); ctx.fill();
        });
      }
    }
    for (var n = 0; n < 4000; n++) {
      var v = 110 + Math.floor(Math.random() * 40);
      ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
      ctx.fillRect(Math.random() * size, Math.random() * size, 1, 1);
    }
    return finalizeTexture(c, 1, 1);
  }

  function createWallEmissiveTexture() {
    var size = 512;
    var c = makeCanvas(size), ctx = c.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, size, size);
    var neonY = size * 0.42;
    var ng = ctx.createLinearGradient(0, neonY - 8, 0, neonY + 8);
    ng.addColorStop(0, 'rgba(60,225,255,0)');
    ng.addColorStop(0.5, 'rgba(120,240,255,1)');
    ng.addColorStop(1, 'rgba(60,225,255,0)');
    ctx.fillStyle = ng;
    ctx.fillRect(0, neonY - 8, size, 16);
    var panels = 3, ps = size / panels;
    for (var i = 1; i < panels; i++) {
      var gg = ctx.createLinearGradient(i * ps - 6, 0, i * ps + 6, 0);
      gg.addColorStop(0, 'rgba(160,90,255,0)');
      gg.addColorStop(0.5, 'rgba(160,90,255,0.55)');
      gg.addColorStop(1, 'rgba(160,90,255,0)');
      ctx.fillStyle = gg;
      ctx.fillRect(i * ps - 6, 0, 12, size);
    }
    return finalizeTexture(c, 1, 1);
  }

  // --- ZEMİN: yansımalı metalik ızgara / elmas desen uzay gemisi zemini
  function createFloorAlbedoTexture() {
    var size = 512;
    var c = makeCanvas(size), ctx = c.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#1a1d22');
    grad.addColorStop(1, '#23272e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Elmas plaka (diamond-plate) deseni
    var cell = 32;
    for (var y = 0; y < size; y += cell) {
      for (var x = 0; x < size; x += cell) {
        var cx = x + cell / 2, cy = y + cell / 2;
        var g = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, cell * 0.42);
        g.addColorStop(0, 'rgba(150,165,175,0.5)');
        g.addColorStop(1, 'rgba(0,0,0,0.15)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx, cy - cell * 0.32);
        ctx.lineTo(cx + cell * 0.32, cy);
        ctx.lineTo(cx, cy + cell * 0.32);
        ctx.lineTo(cx - cell * 0.32, cy);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Ana panel ızgara hatları (büyük kareler)
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 3;
    var big = size / 2;
    for (var i = 0; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(i * big, 0); ctx.lineTo(i * big, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * big); ctx.lineTo(size, i * big); ctx.stroke();
    }

    // Holografik cyan kılavuz çizgisi (ince, kenar boyunca)
    ctx.strokeStyle = 'rgba(80,220,255,0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, size - 12, size - 12);

    // Pas / yıpranma lekeleri
    for (var n = 0; n < 40; n++) {
      var rx = Math.random() * size, ry = Math.random() * size, rr = 4 + Math.random() * 10;
      var rg = ctx.createRadialGradient(rx, ry, 0, rx, ry, rr);
      rg.addColorStop(0, 'rgba(90,55,25,0.18)');
      rg.addColorStop(1, 'rgba(90,55,25,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.fill();
    }

    return finalizeTexture(c, 1, 1);
  }

  function createFloorBumpTexture() {
    var size = 512;
    var c = makeCanvas(size), ctx = c.getContext('2d');
    ctx.fillStyle = '#787878';
    ctx.fillRect(0, 0, size, size);
    var cell = 32;
    for (var y = 0; y < size; y += cell) {
      for (var x = 0; x < size; x += cell) {
        var cx = x + cell / 2, cy = y + cell / 2;
        ctx.fillStyle = '#d8d8d8';
        ctx.beginPath();
        ctx.moveTo(cx, cy - cell * 0.3);
        ctx.lineTo(cx + cell * 0.3, cy);
        ctx.lineTo(cx, cy + cell * 0.3);
        ctx.lineTo(cx - cell * 0.3, cy);
        ctx.closePath();
        ctx.fill();
      }
    }
    return finalizeTexture(c, 1, 1);
  }

  function createFloorRoughnessTexture() {
    var size = 256;
    var c = makeCanvas(size), ctx = c.getContext('2d');
    ctx.fillStyle = '#9a9a9a';
    ctx.fillRect(0, 0, size, size);
    for (var n = 0; n < 6000; n++) {
      var v = 110 + Math.floor(Math.random() * 90);
      ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
      ctx.fillRect(Math.random() * size, Math.random() * size, 1, 1);
    }
    return finalizeTexture(c, 1, 1);
  }

  // --- Terminal ekranı için holografik veri akışı dokusu
  function createHoloScreenTexture(hacked) {
    var w = 256, h = 256;
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    var baseColor = hacked ? '#35ff9c' : '#2fd9ff';
    ctx.fillStyle = '#021014';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = baseColor;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1;
    for (var y = 8; y < h; y += 10) {
      ctx.beginPath();
      var xStart = 6;
      ctx.moveTo(xStart, y);
      var xx = xStart;
      while (xx < w - 10) {
        xx += 6 + Math.random() * 18;
        if (Math.random() < 0.65) ctx.lineTo(Math.min(xx, w - 6), y);
        else { xx += 6; ctx.moveTo(Math.min(xx, w - 6), y); }
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = baseColor;
    ctx.font = '10px monospace';
    for (var i = 0; i < 10; i++) {
      var hex = Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, '0');
      ctx.fillText('0x' + hex, 4, 14 + i * 24);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // =============================================================================================
  //  createSciFiMaterials() — Ana görsel yükseltme fabrikası
  // =============================================================================================

  function createSciFiMaterials(options) {
    options = options || {};
    var tileSize = options.tileSize || DEFAULTS.TILE_SIZE;
    var wallHeight = options.wallHeight || DEFAULTS.WALL_HEIGHT;

    var wallAlbedo = createWallAlbedoTexture();
    var wallBump = createWallBumpTexture();
    var wallEmissive = createWallEmissiveTexture();
    var floorAlbedo = createFloorAlbedoTexture();
    var floorBump = createFloorBumpTexture();
    var floorRoughness = createFloorRoughnessTexture();

    if (options.floorRepeat) { floorAlbedo.repeat.set(options.floorRepeat[0], options.floorRepeat[1]); floorBump.repeat.copy(floorAlbedo.repeat); floorRoughness.repeat.copy(floorAlbedo.repeat); }
    if (options.wallRepeat) { wallAlbedo.repeat.set(options.wallRepeat[0], options.wallRepeat[1]); wallBump.repeat.copy(wallAlbedo.repeat); wallEmissive.repeat.copy(wallAlbedo.repeat); }

    var wallMaterial = new THREE.MeshStandardMaterial({
      map: wallAlbedo,
      bumpMap: wallBump,
      bumpScale: 0.035,
      emissiveMap: wallEmissive,
      emissive: new THREE.Color(0x66e8ff),
      emissiveIntensity: 1.1,
      metalness: 0.75,
      roughness: 0.55
    });

    var floorMaterial = new THREE.MeshStandardMaterial({
      map: floorAlbedo,
      bumpMap: floorBump,
      bumpScale: 0.05,
      roughnessMap: floorRoughness,
      metalness: 0.85,
      roughness: 0.45
    });

    var coverMaterial = new THREE.MeshStandardMaterial({
      map: wallAlbedo,
      bumpMap: wallBump,
      bumpScale: 0.03,
      metalness: 0.7,
      roughness: 0.5,
      color: new THREE.Color(0x8d99a6)
    });

    var trimMaterial = new THREE.MeshStandardMaterial({ color: 0x2fe3ff, emissive: 0x2fe3ff, emissiveIntensity: 2, metalness: 0.2, roughness: 0.3 });

    // --- Duvar boyunca periyodik "neon enerji borusu" PointLight + tüp mesh'i yerleştirici ---
    function createWallLights(scene, levelRaw, ts, opts) {
      opts = opts || {};
      var every = opts.every || 4;
      var color = opts.color || 0x4fd8ff;
      var intensity = opts.intensity != null ? opts.intensity : 0.9;
      var distance = opts.distance != null ? opts.distance : ts * 4.5;
      var y = opts.height != null ? opts.height : wallHeight * 0.5;
      var lights = [];
      var h = levelRaw.length, w = levelRaw[0].length;
      var counter = 0;
      for (var ty = 0; ty < h; ty++) {
        for (var tx = 0; tx < w; tx++) {
          var tile = parseInt(levelRaw[ty][tx], 10);
          if (tile !== TILE.WALL) continue;
          // Sadece en az bir komşusu zemin olan (yani koridora bakan) duvarlara ışık koy
          var facesCorridor = (
            (levelRaw[ty][tx + 1] && levelRaw[ty][tx + 1] !== '0') ||
            (levelRaw[ty][tx - 1] && levelRaw[ty][tx - 1] !== '0') ||
            (levelRaw[ty + 1] && levelRaw[ty + 1][tx] !== '0') ||
            (levelRaw[ty - 1] && levelRaw[ty - 1][tx] !== '0')
          );
          if (!facesCorridor) continue;
          counter++;
          if (counter % every !== 0) continue;
          var light = new THREE.PointLight(color, intensity, distance, 2);
          light.position.set(tx * ts, y, ty * ts);
          scene.add(light);
          var tubeGeo = new THREE.BoxGeometry(ts * 0.9, 0.04, 0.04);
          var tube = new THREE.Mesh(tubeGeo, trimMaterial);
          tube.position.copy(light.position);
          scene.add(tube);
          lights.push(light);
        }
      }
      return lights;
    }

    // --- Hacklenebilir Terminal (tile 4) ---
    function createTerminalMesh() {
      var group = new THREE.Group();
      group.name = 'terminal';

      var baseMat = new THREE.MeshStandardMaterial({ map: wallAlbedo, bumpMap: wallBump, metalness: 0.8, roughness: 0.4 });
      var base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.45), baseMat);
      base.position.y = 0.55;
      group.add(base);

      var screenTex = createHoloScreenTexture(false);
      var screenMat = new THREE.MeshStandardMaterial({
        map: screenTex, emissiveMap: screenTex, emissive: 0xffffff, emissiveIntensity: 1.4,
        metalness: 0.1, roughness: 0.3, transparent: true, opacity: 0.95
      });
      var screen = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), screenMat);
      screen.position.set(0, 0.95, 0.24);
      group.add(screen);

      var light = new THREE.PointLight(0x2fd9ff, 1.1, 3.2, 2);
      light.position.set(0, 1, 0.5);
      group.add(light);

      var frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.68, 0.68, 0.02));
      var frame = new THREE.LineSegments(frameGeo, new THREE.LineBasicMaterial({ color: 0x9df6ff }));
      frame.position.copy(screen.position);
      group.add(frame);

      group.userData.hacked = false;
      group.userData.setHacked = function (val) {
        group.userData.hacked = val;
        var tex = createHoloScreenTexture(val);
        screenMat.map = tex; screenMat.emissiveMap = tex; screenMat.needsUpdate = true;
        light.color.set(val ? 0x35ff9c : 0x2fd9ff);
      };
      group.userData.update = function (dt) {
        var t = performance.now() * 0.001;
        light.intensity = 0.9 + Math.sin(t * 6) * 0.25 + (Math.random() < 0.02 ? 0.6 : 0);
        screenMat.emissiveIntensity = 1.2 + Math.sin(t * 3) * 0.2;
      };
      return group;
    }

    // --- Fan (tile 6) — dönen endüstriyel pervane, hack ile durur ---
    function createFanMesh() {
      var group = new THREE.Group();
      group.name = 'fan';

      var housingMat = new THREE.MeshStandardMaterial({ color: 0x3a4049, metalness: 0.85, roughness: 0.35 });
      var ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.08, 10, 24), housingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 1.2;
      var body = new THREE.Group(); group.add(body);   // iner/kalkar
      body.add(ring);

      var hubMat = new THREE.MeshStandardMaterial({ color: 0xff8a3d, emissive: 0xff5500, emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.4 });
      var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), hubMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.y = 1.2;
      body.add(hub);

      var bladesGroup = new THREE.Group();
      bladesGroup.position.y = 1.2;
      var bladeMat = new THREE.MeshStandardMaterial({ color: 0x9aa4ad, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide });
      var bladeCount = 6;
      for (var i = 0; i < bladeCount; i++) {
        var blade = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.1, 0.03), bladeMat);
        blade.position.x = 0.28;
        var pivot = new THREE.Group();
        pivot.rotation.z = (i / bladeCount) * Math.PI * 2;
        pivot.add(blade);
        blade.position.x = 0.3;
        bladesGroup.add(pivot);
      }
      body.add(bladesGroup);

      var warnLight = new THREE.PointLight(0xff5500, 0.9, 2.6, 2);
      warnLight.position.set(0, 1.2, 0.2);
      body.add(warnLight);

      // durumlar: run (dönüyor) -> slow (yavaşlıyor) -> lock (durdu, kilitlendi) -> sink (yere iniyor) -> open (yol açık)
      var spd = 14, lockT = 0;
      group.userData.active = true;
      group.userData.state = 'run';
      group.userData.setActive = function (val) {
        group.userData.active = val;
        if (val && group.userData.state !== 'run') { group.userData.state = 'run'; spd = 14; body.position.y = 0; body.visible = true; }
      };
      group.userData.snapOpen = function () { group.userData.active = false; group.userData.state = 'open'; spd = 0; body.position.y = -2.15; body.visible = false; };
      group.userData.update = function (dt) {
        var st = group.userData.state;
        if (group.userData.active) {
          bladesGroup.rotation.z += dt * 14;
          warnLight.intensity = 0.7 + Math.abs(Math.sin(performance.now() * 0.006)) * 0.5;
          hubMat.emissiveIntensity = 0.6;
        } else if (st === 'run' || st === 'slow') {
          group.userData.state = 'slow';
          spd = Math.max(0, spd - dt * 5.5);   // ~2,5 sn'de tamamen durur
          bladesGroup.rotation.z += dt * spd;
          warnLight.intensity = (0.15 + Math.random() * 0.8) * (0.3 + spd / 14);   // titreyen uyarı ışığı
          hubMat.emissiveIntensity = 0.1 + 0.5 * spd / 14;
          group.userData.spin = spd;
          if (spd <= 0) { group.userData.state = 'lock'; lockT = 0; }
        } else if (st === 'lock') {
          lockT += dt;
          warnLight.intensity = lerp(warnLight.intensity, 0, dt * 3);
          if (lockT > 0.45) group.userData.state = 'sink';
        } else if (st === 'sink') {
          body.position.y = Math.max(-2.15, body.position.y - dt * 2.4);   // yerdeki yuvasına iner
          warnLight.intensity = 0;
          if (body.position.y <= -2.15) { group.userData.state = 'open'; body.visible = false; }
        }
      };
      return group;
    }

    // --- EXIT kapısı (tile 3) — neon çerçeveli kayar kapı ---
    function createExitMesh() {
      var group = new THREE.Group();
      group.name = 'exit';

      var frameMat = new THREE.MeshStandardMaterial({ color: 0x20262e, metalness: 0.8, roughness: 0.4 });
      var leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, wallHeight, 0.4), frameMat);
      leftPillar.position.set(-0.55, wallHeight / 2, 0);
      var rightPillar = leftPillar.clone();
      rightPillar.position.x = 0.55;
      var lintel = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.18, 0.4), frameMat);
      lintel.position.set(0, wallHeight - 0.09, 0);
      group.add(leftPillar, rightPillar, lintel);

      var neonMat = new THREE.MeshStandardMaterial({ color: 0x35ff9c, emissive: 0x35ff9c, emissiveIntensity: 2.2 });
      var topNeon = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.04), neonMat);
      topNeon.position.set(0, wallHeight - 0.2, 0.21);
      var leftNeon = new THREE.Mesh(new THREE.BoxGeometry(0.04, wallHeight - 0.4, 0.04), neonMat);
      leftNeon.position.set(-0.55, wallHeight / 2, 0.21);
      var rightNeon = leftNeon.clone();
      rightNeon.position.x = 0.55;
      group.add(topNeon, leftNeon, rightNeon);

      var doorMat = new THREE.MeshStandardMaterial({ color: 0x14181d, metalness: 0.9, roughness: 0.3, emissive: 0x0b3b33, emissiveIntensity: 0.3 });
      var doorL = new THREE.Mesh(new THREE.BoxGeometry(0.46, wallHeight - 0.25, 0.12), doorMat);
      doorL.position.set(-0.24, (wallHeight - 0.25) / 2, 0);
      var doorR = doorL.clone();
      doorR.position.x = 0.24;
      group.add(doorL, doorR);

      var light = new THREE.PointLight(0x35ff9c, 1.3, 4, 2);
      light.position.set(0, wallHeight * 0.6, 0.6);
      group.add(light);

      group.userData.open = false;
      group.userData.setOpen = function (val) { group.userData.open = val; };
      group.userData.update = function (dt) {
        var targetOffset = group.userData.open ? 0.5 : 0;
        doorL.position.x = lerp(doorL.position.x, -0.24 - targetOffset, dt * 4);
        doorR.position.x = lerp(doorR.position.x, 0.24 + targetOffset, dt * 4);
        light.intensity = 1.1 + Math.sin(performance.now() * 0.004) * 0.3;
      };
      return group;
    }

    // --- Siper / saklanma nesnesi (tile 5) — bonus, aynı malzeme dilinde ---
    function createCoverMesh() {
      var group = new THREE.Group();
      var crate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.8, 0.9), coverMaterial);
      crate.position.y = 0.4;
      group.add(crate);
      var stripe = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.92), trimMaterial);
      stripe.position.y = 0.8;
      group.add(stripe);
      return group;
    }

    return {
      wallMaterial: wallMaterial,
      floorMaterial: floorMaterial,
      coverMaterial: coverMaterial,
      trimMaterial: trimMaterial,
      textures: { wallAlbedo: wallAlbedo, wallBump: wallBump, wallEmissive: wallEmissive, floorAlbedo: floorAlbedo, floorBump: floorBump, floorRoughness: floorRoughness },
      createWallLights: createWallLights,
      createTerminalMesh: createTerminalMesh,
      createFanMesh: createFanMesh,
      createExitMesh: createExitMesh,
      createCoverMesh: createCoverMesh
    };
  }

  // =============================================================================================
  // 2) OYUNCU VE DÜŞMAN 3D MODELLERİ
  // =============================================================================================

  function createLimbPair(upperGeo, lowerGeo, mat, side) {
    // side: -1 sol, 1 sağ — omuz/kalça pivotu origin'de, üst-alt parça aşağı doğru dizilir
    var shoulder = new THREE.Group();
    var upper = new THREE.Mesh(upperGeo, mat);
    upper.position.y = -upperGeo.parameters.height / 2;
    shoulder.add(upper);

    var elbow = new THREE.Group();
    elbow.position.y = -upperGeo.parameters.height;
    var lower = new THREE.Mesh(lowerGeo, mat);
    lower.position.y = -lowerGeo.parameters.height / 2;
    elbow.add(lower);
    shoulder.add(elbow);

    return { pivot: shoulder, joint: elbow, end: -(upperGeo.parameters.height + lowerGeo.parameters.height) };
  }

  function createPlayerMesh() {
    var group = new THREE.Group();
    group.name = 'cyberAgent';

    var armorMat = new THREE.MeshStandardMaterial({ color: 0x3a4654, metalness: 0.75, roughness: 0.4 });
    var jointMat = new THREE.MeshStandardMaterial({ color: 0x1b2128, metalness: 0.6, roughness: 0.55 });
    var visorMat = new THREE.MeshStandardMaterial({ color: 0x1bd4ff, emissive: 0x1bd4ff, emissiveIntensity: 2.4 });
    var coreMat = new THREE.MeshStandardMaterial({ color: 0x7a3dff, emissive: 0x9c5bff, emissiveIntensity: 2.2, transparent: true, opacity: 0.92 });

    // --- Gövde ---
    var hips = new THREE.Group();
    hips.position.y = 0.95;
    group.add(hips);

    var pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.3), armorMat);
    hips.add(pelvis);

    var torso = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.56, 0.32), armorMat);
    torso.position.y = 0.42;
    hips.add(torso);

    var chestDetail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.06), jointMat);
    chestDetail.position.set(0, 0.5, 0.17);
    hips.add(chestDetail);

    // --- Baş + vizör ---
    var head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.26), armorMat);
    head.position.set(0, 0.85, 0);
    hips.add(head);
    var visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.03), visorMat);
    visor.position.set(0, 0.85, 0.135);
    hips.add(visor);
    var visorLight = new THREE.SpotLight(0x9fe9ff, 0.8, 9, Math.PI / 6, 0.5, 1.5);
    visorLight.position.set(0, 0.85, 0.2);
    var visorTarget = new THREE.Object3D();
    visorTarget.position.set(0, 0.85, 2);
    hips.add(visorTarget);
    visorLight.target = visorTarget;
    hips.add(visorLight);

    // --- Sırt enerji çekirdeği ---
    var coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), coreMat);
    coreMesh.position.set(0, 0.5, -0.2);
    hips.add(coreMesh);
    var coreLight = new THREE.PointLight(0x9c5bff, 1.1, 2.6, 2);
    coreLight.position.copy(coreMesh.position);
    hips.add(coreLight);

    // --- Kollar (omuz + dirsek eklemli) ---
    var upperArmGeo = new THREE.BoxGeometry(0.11, 0.3, 0.11);
    var lowerArmGeo = new THREE.BoxGeometry(0.09, 0.26, 0.09);
    var leftArm = createLimbPair(upperArmGeo, lowerArmGeo, armorMat, -1);
    leftArm.pivot.position.set(-0.3, 0.66, 0);
    var rightArm = createLimbPair(upperArmGeo, lowerArmGeo, armorMat, 1);
    rightArm.pivot.position.set(0.3, 0.66, 0);
    hips.add(leftArm.pivot, rightArm.pivot);

    // --- Bacaklar (kalça + diz eklemli) ---
    var upperLegGeo = new THREE.BoxGeometry(0.14, 0.36, 0.14);
    var lowerLegGeo = new THREE.BoxGeometry(0.12, 0.34, 0.12);
    var leftLeg = createLimbPair(upperLegGeo, lowerLegGeo, armorMat, -1);
    leftLeg.pivot.position.set(-0.14, 0, 0);
    var rightLeg = createLimbPair(upperLegGeo, lowerLegGeo, armorMat, 1);
    rightLeg.pivot.position.set(0.14, 0, 0);
    hips.add(leftLeg.pivot, rightLeg.pivot);

    group.userData.walkPhase = 0;
    group.userData.parts = {
      hips: hips, head: head, visorLight: visorLight, coreMesh: coreMesh, coreLight: coreLight,
      leftArm: leftArm, rightArm: rightArm, leftLeg: leftLeg, rightLeg: rightLeg
    };

    // isMoving: boolean, speedScale: 0..~2 (koşuyken daha yüksek)
    group.userData.animate = function (dt, isMoving, speedScale) {
      speedScale = speedScale || 1;
      var t = performance.now() * 0.001;
      coreMesh.rotation.y += dt * 1.2;
      coreMesh.scale.setScalar(1 + Math.sin(t * 4) * 0.08);
      coreLight.intensity = 0.9 + Math.sin(t * 4) * 0.3;

      if (isMoving) {
        group.userData.walkPhase += dt * 8 * speedScale;
        var swing = Math.sin(group.userData.walkPhase) * 0.55;
        var swingOpp = Math.sin(group.userData.walkPhase + Math.PI) * 0.55;
        leftLeg.pivot.rotation.x = swing;
        rightLeg.pivot.rotation.x = swingOpp;
        leftLeg.joint.rotation.x = Math.max(0, -swing) * 0.8;
        rightLeg.joint.rotation.x = Math.max(0, -swingOpp) * 0.8;
        leftArm.pivot.rotation.x = swingOpp * 0.6;
        rightArm.pivot.rotation.x = swing * 0.6;
        hips.position.y = 0.95 + Math.abs(Math.sin(group.userData.walkPhase * 2)) * 0.03;
      } else {
        leftLeg.pivot.rotation.x = lerp(leftLeg.pivot.rotation.x, 0, dt * 6);
        rightLeg.pivot.rotation.x = lerp(rightLeg.pivot.rotation.x, 0, dt * 6);
        leftLeg.joint.rotation.x = lerp(leftLeg.joint.rotation.x, 0, dt * 6);
        rightLeg.joint.rotation.x = lerp(rightLeg.joint.rotation.x, 0, dt * 6);
        leftArm.pivot.rotation.x = lerp(leftArm.pivot.rotation.x, 0, dt * 6);
        rightArm.pivot.rotation.x = lerp(rightArm.pivot.rotation.x, 0, dt * 6);
        hips.position.y = 0.95 + Math.sin(t * 2) * 0.01;
      }
    };

    return group;
  }

  // --- Görüş konisi: üçgen yelpaze (fan) geometrisi, her kare Raycaster ile duvarda kesilir ---
  function buildVisionConeMesh(color, maxSegments) {
    var segments = maxSegments || 12;
    var vertCount = segments + 2; // merkez + segments+1 kenar noktası
    var positions = new Float32Array(vertCount * 3);
    var indices = [];
    for (var i = 0; i < segments; i++) {
      indices.push(0, i + 1, i + 2);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeBoundingSphere();
    var mat = new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    mesh.userData.segments = segments;
    return mesh;
  }

  // ---- Hızlı ızgara ışını (performans) ----
  // Oyun bir karo-ızgara ışın fonksiyonu verirse (setGridRaycaster), tam boy duvarlar mesh'lerle tek tek
  // test edilmek yerine DDA ile karo karo yürünerek bulunur. Mesh listesi sadece küçük ek engeller için kalır.
  var _gridRay = null;
  function setGridRaycaster(fn) { _gridRay = (typeof fn === 'function') ? fn : null; }
  function gridDist(origin, dir, far) {
    if (!_gridRay) return Infinity;
    var h = Math.sqrt(dir.x * dir.x + dir.z * dir.z);
    if (h < 1e-6) return Infinity;
    var d2 = _gridRay(origin.x, origin.z, dir.x / h, dir.z / h, far * h);
    return (d2 === Infinity) ? Infinity : d2 / h;
  }
  function firstHitDist(raycaster, origin, dir, far, meshes) {
    var best = gridDist(origin, dir, far);
    if (meshes && meshes.length) {
      raycaster.set(origin, dir);
      raycaster.far = Math.min(far, best);
      var hits = raycaster.intersectObjects(meshes, false);
      if (hits.length && hits[0].distance < best) best = hits[0].distance;
    }
    return best;
  }

  // wallMeshes: Raycaster hedefi (duvar mesh dizisi). localForward: koninin baktığı YEREL yön (+Z varsayılan).
  var _coneInv = new THREE.Matrix4(), _coneDir = new THREE.Vector3(), _conePt = new THREE.Vector3();
  function updateVisionConeMesh(coneMesh, originWorld, forwardWorld, fovDeg, range, wallMeshes, raycaster) {
    var segments = coneMesh.userData.segments;
    var halfFov = THREE.MathUtils ? THREE.MathUtils.degToRad(fovDeg / 2) : (fovDeg / 2) * Math.PI / 180;
    var pos = coneMesh.geometry.attributes.position;
    // Merkez (koninin tepe noktası) -> yerel (0,0,0.05) biraz yerden yukarıda görünür olsun
    pos.setXYZ(0, 0, 0.06, 0);
    var baseAngle = Math.atan2(forwardWorld.x, forwardWorld.z);
    // Akıcılık: her karede yeni nesne üretme (çöp toplayıcı takılmaları) — geçici nesneler yeniden kullanılır
    var inv = _coneInv.copy(coneMesh.matrixWorld).invert();
    for (var i = 0; i <= segments; i++) {
      var t = i / segments;
      var angle = baseAngle - halfFov + t * (halfFov * 2);
      var dir = _coneDir.set(Math.sin(angle), 0, Math.cos(angle));
      var dist = range;
      var hd = firstHitDist(raycaster, originWorld, dir, range, wallMeshes);
      if (hd < Infinity) dist = Math.min(range, hd - 0.05);
      var worldPoint = _conePt.copy(originWorld).addScaledVector(dir, Math.max(0.05, dist));
      worldPoint.y = originWorld.y;
      var localPoint = worldPoint.applyMatrix4(inv);
      pos.setXYZ(i + 1, localPoint.x, 0.0, localPoint.z);
    }
    pos.needsUpdate = true;
    coneMesh.geometry.computeBoundingSphere();
  }

  function createEnemyMesh(type) {
    var group = new THREE.Group();
    group.name = 'enemy_' + type;

    var palette = {
      seeker: { body: 0x5a6472, accent: 0xff3b3b, scale: 1.0 },
      scanner: { body: 0x4a5560, accent: 0xff9f1c, scale: 1.05 },
      sentinel: { body: 0x3d4a52, accent: 0xff2d55, scale: 1.3 }
    };
    var p = palette[type] || palette.seeker;
    var scale = p.scale;

    var bodyMat = new THREE.MeshStandardMaterial({ color: p.body, metalness: 0.8, roughness: 0.35 });
    var darkMat = new THREE.MeshStandardMaterial({ color: 0x1c2126, metalness: 0.7, roughness: 0.5 });
    var eyeMat = new THREE.MeshStandardMaterial({ color: p.accent, emissive: p.accent, emissiveIntensity: 2.6 });

    // --- Gövde ---
    var torso = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * scale, 0.3 * scale, 0.55 * scale, 10), bodyMat);
    torso.position.y = 0.75 * scale;
    group.add(torso);

    var collar = new THREE.Mesh(new THREE.TorusGeometry(0.22 * scale, 0.04 * scale, 8, 16), darkMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.02 * scale;
    group.add(collar);

    // --- Dönen radar/kafa ünitesi ---
    var radarHead = new THREE.Group();
    radarHead.position.y = 1.1 * scale;
    group.add(radarHead);

    var headCore = new THREE.Mesh(new THREE.SphereGeometry(0.17 * scale, 12, 10), bodyMat);
    radarHead.add(headCore);

    var dish = new THREE.Mesh(new THREE.ConeGeometry(0.16 * scale, 0.07 * scale, 10, 1, true), darkMat);
    dish.rotation.x = Math.PI / 2;
    dish.position.z = 0.14 * scale;
    radarHead.add(dish);

    var eyeGeo = new THREE.SphereGeometry(0.045 * scale, 8, 8);
    var eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(0, 0, 0.17 * scale);
    radarHead.add(eye);
    var eyeLight = new THREE.PointLight(p.accent, 1.1, 2.4 * scale, 2);
    eyeLight.position.copy(eye.position);
    radarHead.add(eyeLight);

    if (type === 'sentinel') {
      var eye2 = eye.clone();
      eye2.position.x = 0.09 * scale;
      radarHead.add(eye2);
      var antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22 * scale, 6), darkMat);
      antenna.position.y = 0.2 * scale;
      radarHead.add(antenna);
    }

    // --- Alt kısım: hover tabanı / tripod bacaklar ---
    var baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.3 * scale, 0.22 * scale, 0.14 * scale, 10), darkMat);
    baseRing.position.y = 0.4 * scale;
    group.add(baseRing);
    var skirtGlow = new THREE.Mesh(new THREE.TorusGeometry(0.3 * scale, 0.015, 6, 20), new THREE.MeshStandardMaterial({ color: p.accent, emissive: p.accent, emissiveIntensity: 1.6 }));
    skirtGlow.rotation.x = Math.PI / 2;
    skirtGlow.position.y = 0.33 * scale;
    group.add(skirtGlow);

    // --- Yerdeki kırmızı görüş konisi (duvarda Raycaster ile kesilir) ---
    var visionCone = buildVisionConeMesh(p.accent, 14);
    group.add(visionCone);

    group.userData.type = type;
    group.userData.scale = scale;
    group.userData.radarHead = radarHead;
    group.userData.eyeLight = eyeLight;
    group.userData.visionCone = visionCone;
    group.userData.eyeHeightOffset = 1.1 * scale;

    group.userData.animate = function (dt, alertLevel) {
      var t = performance.now() * 0.001;
      radarHead.rotation.y += dt * (type === 'sentinel' ? 1.6 : 2.6);
      var pulse = 0.9 + Math.sin(t * (alertLevel ? 10 : 4)) * (alertLevel ? 0.5 : 0.25);
      eyeLight.intensity = pulse;
      eyeMat.emissiveIntensity = 1.8 + pulse;
      skirtGlow.rotation.z += dt * 0.6;
    };

    group.userData.updateVisionCone = function (fovDeg, range, wallMeshes, raycaster) {
      var origin = new THREE.Vector3();
      group.getWorldPosition(origin);
      origin.y = 0.08;
      var forward = new THREE.Vector3(0, 0, 1).applyQuaternion(group.getWorldQuaternion(new THREE.Quaternion()));
      forward.y = 0;
      if (forward.lengthSq() < 1e-6) forward.set(0, 0, 1); else forward.normalize();
      updateVisionConeMesh(visionCone, origin, forward, fovDeg, range, wallMeshes, raycaster);
    };

    return group;
  }

  // =============================================================================================
  // 3) A* PATHFINDING (levels.js "raw" ızgarası üzerinde) + DUVARA TAKILMAYAN DÜŞMAN AI
  // =============================================================================================

  function buildGrid(levelRaw, obstacleTiles) {
    var obstacleSet = {};
    (obstacleTiles || DEFAULTS.OBSTACLE_TILES).forEach(function (t) { obstacleSet[t] = true; });
    var height = levelRaw.length;
    var width = levelRaw[0].length;
    var cells = new Array(height);
    for (var y = 0; y < height; y++) {
      cells[y] = new Array(width);
      for (var x = 0; x < width; x++) {
        var raw = levelRaw[y][x];
        var tile = parseInt(raw, 10);
        if (isNaN(tile)) tile = TILE.WALL;
        cells[y][x] = obstacleSet[tile] ? 0 : 1;
      }
    }
    function isWalkable(x, y) {
      if (x < 0 || y < 0 || x >= width || y >= height) return false;
      return cells[y][x] === 1;
    }
    // İki hücre arasında (grid üzerinde) engel var mı? Bresenham tabanlı görüş hattı.
    function lineOfSight(x0, y0, x1, y1) {
      var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
      var sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      var err = dx - dy;
      var cx = x0, cy = y0;
      while (true) {
        if (!isWalkable(cx, cy)) return false;
        if (cx === x1 && cy === y1) break;
        var e2 = 2 * err;
        if (e2 > -dy) { err -= dy; cx += sx; }
        if (e2 < dx) { err += dx; cy += sy; }
      }
      return true;
    }
    function nearestWalkable(x, y, maxRadius) {
      maxRadius = maxRadius || 6;
      if (isWalkable(x, y)) return { x: x, y: y };
      for (var r = 1; r <= maxRadius; r++) {
        for (var oy = -r; oy <= r; oy++) {
          for (var ox = -r; ox <= r; ox++) {
            if (Math.max(Math.abs(ox), Math.abs(oy)) !== r) continue;
            if (isWalkable(x + ox, y + oy)) return { x: x + ox, y: y + oy };
          }
        }
      }
      return null;
    }
    return { width: width, height: height, cells: cells, isWalkable: isWalkable, lineOfSight: lineOfSight, nearestWalkable: nearestWalkable };
  }

  var DIRS_8 = [
    { x: 1, y: 0, c: 1 }, { x: -1, y: 0, c: 1 }, { x: 0, y: 1, c: 1 }, { x: 0, y: -1, c: 1 },
    { x: 1, y: 1, c: Math.SQRT2 }, { x: 1, y: -1, c: Math.SQRT2 }, { x: -1, y: 1, c: Math.SQRT2 }, { x: -1, y: -1, c: Math.SQRT2 }
  ];

  function heuristic(ax, ay, bx, by) {
    var dx = Math.abs(ax - bx), dy = Math.abs(ay - by);
    return (dx + dy) + (Math.SQRT2 - 2) * Math.min(dx, dy); // octile mesafe
  }

  // Standart A*: küçük/orta boyutlu ızgaralar (bu oyundaki haritalar) için düz dizi tabanlı open-set yeterlidir.
  function findPath(grid, start, goal, options) {
    options = options || {};
    var allowDiagonal = options.allowDiagonal !== false;

    if (!grid.isWalkable(start.x, start.y)) {
      var fixedStart = grid.nearestWalkable(start.x, start.y);
      if (!fixedStart) return null;
      start = fixedStart;
    }
    if (!grid.isWalkable(goal.x, goal.y)) {
      var fixedGoal = grid.nearestWalkable(goal.x, goal.y);
      if (!fixedGoal) return null;
      goal = fixedGoal;
    }
    if (start.x === goal.x && start.y === goal.y) return [{ x: start.x, y: start.y }];

    var key = function (x, y) { return x + ',' + y; };
    var open = [];
    var openSet = {};
    var gScore = {};
    var cameFrom = {};
    var startKey = key(start.x, start.y);
    gScore[startKey] = 0;
    var startNode = { x: start.x, y: start.y, g: 0, f: heuristic(start.x, start.y, goal.x, goal.y) };
    open.push(startNode);
    openSet[startKey] = true;

    var maxIterations = options.maxIterations || 4000;
    var iterations = 0;

    while (open.length > 0 && iterations++ < maxIterations) {
      // en düşük f skorlu düğümü bul (küçük ızgaralarda lineer tarama performans sorunu yaratmaz)
      var bestIdx = 0;
      for (var i = 1; i < open.length; i++) { if (open[i].f < open[bestIdx].f) bestIdx = i; }
      var current = open.splice(bestIdx, 1)[0];
      var curKey = key(current.x, current.y);
      delete openSet[curKey];

      if (current.x === goal.x && current.y === goal.y) {
        var path = [{ x: current.x, y: current.y }];
        var ck = curKey;
        while (cameFrom[ck]) {
          var p = cameFrom[ck];
          path.unshift({ x: p.x, y: p.y });
          ck = key(p.x, p.y);
        }
        return path;
      }

      var dirs = allowDiagonal ? DIRS_8 : DIRS_8.slice(0, 4);
      for (var d = 0; d < dirs.length; d++) {
        var nx = current.x + dirs[d].x, ny = current.y + dirs[d].y;
        if (!grid.isWalkable(nx, ny)) continue;
        // Çapraz hareket ederken köşeden "kesmeyi" engelle (ince duvara takılmayı önleyen kritik kural)
        if (dirs[d].x !== 0 && dirs[d].y !== 0) {
          if (!grid.isWalkable(current.x + dirs[d].x, current.y) || !grid.isWalkable(current.x, current.y + dirs[d].y)) continue;
        }
        var tentativeG = current.g + dirs[d].c;
        var nk = key(nx, ny);
        if (gScore[nk] === undefined || tentativeG < gScore[nk]) {
          gScore[nk] = tentativeG;
          cameFrom[nk] = { x: current.x, y: current.y };
          var f = tentativeG + heuristic(nx, ny, goal.x, goal.y);
          if (openSet[nk]) {
            for (var j = 0; j < open.length; j++) { if (open[j].x === nx && open[j].y === ny) { open[j].g = tentativeG; open[j].f = f; break; } }
          } else {
            open.push({ x: nx, y: ny, g: tentativeG, f: f });
            openSet[nk] = true;
          }
        }
      }
    }
    return null; // ulaşılamaz
  }

  // String-pulling: görüş hattı açık olan noktalar arasındaki gereksiz ara adımları atlayarak
  // yolu yumuşatır; A*'ın garanti ettiği "duvara çarpmama" özelliğini KORUR (her atlama lineOfSight ile doğrulanır).
  function smoothPath(grid, path) {
    if (!path || path.length <= 2) return path;
    var result = [path[0]];
    var anchor = 0;
    while (anchor < path.length - 1) {
      var farthest = anchor + 1;
      for (var i = path.length - 1; i > anchor; i--) {
        if (grid.lineOfSight(path[anchor].x, path[anchor].y, path[i].x, path[i].y)) { farthest = i; break; }
      }
      result.push(path[farthest]);
      anchor = farthest;
    }
    return result;
  }

  function worldToTile(worldPos, tileSize, origin) {
    origin = origin || { x: 0, z: 0 };
    return {
      x: Math.round((worldPos.x - origin.x) / tileSize),
      y: Math.round((worldPos.z - origin.z) / tileSize)
    };
  }

  function tileToWorld(tx, ty, tileSize, origin, y) {
    origin = origin || { x: 0, z: 0 };
    return new THREE.Vector3(origin.x + tx * tileSize, y || 0, origin.z + ty * tileSize);
  }

  // ---------------------------------------------------------------------------------------------
  //  Düşman AI "beyni" — her düşman örneği için bir kez oluşturulur, updateEnemyAI() her karede çağrılır.
  // ---------------------------------------------------------------------------------------------

  function createEnemyAI(enemyDef, levelRaw, tileSize, options) {
    options = options || {};
    var grid = buildGrid(levelRaw, options.obstacleTiles);
    var type = enemyDef.type;
    var isStatic = (type === 'scanner') && options.scannerMoves !== true;

    return {
      type: type,
      grid: grid,
      tileSize: tileSize,
      origin: options.origin || { x: 0, z: 0 },
      isStatic: isStatic,
      patrol: (enemyDef.patrol && enemyDef.patrol.length) ? enemyDef.patrol : [{ tx: enemyDef.tx, ty: enemyDef.ty }],
      patrolIndex: 0,
      patrolWaitTimer: 0,
      patrolWait: options.patrolWait != null ? options.patrolWait : 1.2,

      state: 'patrol', // patrol | chase | search
      path: [],
      pathIndex: 0,
      repathTimer: 0,

      lastKnownTile: null,
      searchTimer: 0,
      searchDuration: options.searchDuration != null ? options.searchDuration : 4.5,

      moveSpeed: options.moveSpeed != null ? options.moveSpeed : (type === 'sentinel' ? 1.5 : (type === 'seeker' ? 2.6 : 0)),
      turnSpeed: options.turnSpeed != null ? options.turnSpeed : 5,
      visionRange: options.visionRange != null ? options.visionRange : (type === 'seeker' ? 9 : (type === 'sentinel' ? 7.5 : 8)),
      visionFOV: options.visionFOV != null ? options.visionFOV : (type === 'scanner' ? 80 : 55),

      _raycaster: new THREE.Raycaster(),
      _facingAngle: 0,
      _lastTile: null,
      _stuckTimer: 0,
      _lastProgressPos: null,
      _alert: false
    };
  }

  function canSeeTarget(brain, enemyMesh, targetMesh, wallMeshes) {
    var eyePos = new THREE.Vector3();
    enemyMesh.getWorldPosition(eyePos);
    eyePos.y = enemyMesh.userData.eyeHeightOffset || DEFAULTS.EYE_HEIGHT;
    var targetPos = new THREE.Vector3();
    targetMesh.getWorldPosition(targetPos);
    // Oyuncu eğiliyorsa görüş ışını göğüs hizasına iner (alçak siperler onu gizler) ve menzil kısalır.
    var ud = targetMesh.userData || {};
    targetPos.y = (typeof ud.visionTargetY === 'number') ? ud.visionTargetY : eyePos.y;
    var rangeScale = (typeof ud.visionRangeScale === 'number') ? ud.visionRangeScale : 1;

    var flat = new THREE.Vector3(targetPos.x - eyePos.x, 0, targetPos.z - eyePos.z);
    var flatDist = flat.length();
    if (flatDist > brain.visionRange * rangeScale) return false;
    if (flatDist > 1e-4) flat.multiplyScalar(1 / flatDist);

    var forward = new THREE.Vector3(Math.sin(brain._facingAngle), 0, Math.cos(brain._facingAngle));
    var angleRad = Math.acos(clamp(forward.dot(flat), -1, 1));
    var halfFovRad = (brain.visionFOV / 2) * Math.PI / 180;
    if (flatDist > 0.45 && angleRad > halfFovRad) return false;

    var toTarget = targetPos.clone().sub(eyePos);
    var dist = toTarget.length();
    if (dist < 1e-4) return true;
    toTarget.multiplyScalar(1 / dist);

    if (firstHitDist(brain._raycaster, eyePos, toTarget, dist - 0.05, wallMeshes) < dist - 0.05) return false; // araya duvar giriyor
    return true;
  }

  // Çok yönlü yakın-mesafe Raycaster ile anlık engel kaçınma (A*'ın üstüne ek güvenlik katmanı).
  // Hareket yönü bir duvara çok yakınsa, path'e sadık kalarak yanlara doğru küçük bir sapma uygular
  // ve acil bir yeniden-yol-bulma (repath) tetikler; böylece mesh/grid uyuşmazlıklarında bile
  // robot ASLA duvara saplanmaz.
  function avoidObstacles(enemyMesh, moveDir, wallMeshes, raycaster, probeDist) {
    if ((!_gridRay && (!wallMeshes || !wallMeshes.length)) || moveDir.lengthSq() < 1e-6) return { blocked: false, dir: moveDir };
    var origin = new THREE.Vector3();
    enemyMesh.getWorldPosition(origin);
    origin.y = 0.5;
    var angles = [0, 35, -35, 60, -60];
    var clearDir = null;
    var centerBlocked = false;
    for (var i = 0; i < angles.length; i++) {
      var rad = angles[i] * Math.PI / 180;
      var testDir = moveDir.clone();
      testDir.applyAxisAngle(new THREE.Vector3(0, 1, 0), rad);
      testDir.normalize();
      var isBlocked = firstHitDist(raycaster, origin, testDir, probeDist, wallMeshes) < probeDist;
      if (i === 0 && isBlocked) centerBlocked = true;
      if (!isBlocked && clearDir === null) clearDir = testDir;
    }
    if (!centerBlocked) return { blocked: false, dir: moveDir };
    return { blocked: true, dir: clearDir || moveDir.clone().negate() };
  }

  function faceDirection(enemyMesh, brain, dirVec, dt) {
    if (dirVec.lengthSq() < 1e-8) return;
    var targetAngle = Math.atan2(dirVec.x, dirVec.z);
    brain._facingAngle = lerpAngle(brain._facingAngle, targetAngle, clamp(dt * brain.turnSpeed, 0, 1));
    enemyMesh.rotation.y = brain._facingAngle;
  }

  function getPatrolTargetTile(brain) {
    var p = brain.patrol[brain.patrolIndex];
    return { x: p.tx, y: p.ty };
  }

  function tilesEqual(a, b) { return !!a && !!b && a.x === b.x && a.y === b.y; }

  /**
   * updateEnemyAI — Her karede bir düşman için çağrılır.
   *
   * @param {object} brain        createEnemyAI() ile oluşturulmuş AI durumu
   * @param {THREE.Object3D} enemyMesh  createEnemyMesh() çıktısı (veya onu içeren grup)
   * @param {number} dt           Geçen süre (saniye)
   * @param {THREE.Object3D} playerMesh  Oyuncu mesh'i (konum okumak için)
   * @param {THREE.Object3D[]} wallMeshes  Raycaster için duvar mesh dizisi (çarpışma/görüş testi)
   * @param {object} [options]    { onSpotPlayer, onLoseSight }
   * @returns {{state:string, path:Array}} güncel AI durumu (HUD/debug için)
   */
  function updateEnemyAI(brain, enemyMesh, dt, playerMesh, wallMeshes, options) {
    options = options || {};
    var grid = brain.grid, ts = brain.tileSize, origin = brain.origin;

    var myPos = new THREE.Vector3();
    enemyMesh.getWorldPosition(myPos);
    var myTile = worldToTile(myPos, ts, origin);

    // --- 1) Algılama ---
    var seen = playerMesh ? canSeeTarget(brain, enemyMesh, playerMesh, wallMeshes) : false;
    brain._seesPlayer = seen;
    // İsteğe bağlı kademeli fark etme: options.detection(brain, seen, dt) tam tespitte true döner
    var visible = (typeof options.detection === 'function') ? !!options.detection(brain, seen, dt) : seen;
    var wasChasing = brain.state === 'chase';

    if (visible) {
      var playerPos = new THREE.Vector3();
      playerMesh.getWorldPosition(playerPos);
      brain.lastKnownTile = worldToTile(playerPos, ts, origin);
      if (!brain.isStatic) brain.state = 'chase';
      brain._alert = true;
      if (!wasChasing && options.onSpotPlayer) options.onSpotPlayer(brain, enemyMesh);
    } else if (brain.state === 'chase') {
      brain.state = 'search';
      brain.searchTimer = 0;
      brain._alert = true;
      if (options.onLoseSight) options.onLoseSight(brain, enemyMesh);
    }

    if (brain.state === 'search') {
      brain.searchTimer += dt;
      if (brain.searchTimer > brain.searchDuration) {
        brain.state = 'patrol';
        brain._alert = false;
      }
    } else if (brain.state === 'patrol') {
      brain._alert = false;
    }

    // Durağan (sabit) düşman: sadece döner/tarar, grid hareketi yok (updateVisionCone zaten dışarıdan çağrılır)
    if (brain.isStatic) {
      return { state: brain.state, path: [] };
    }

    // --- 2) Hedef karo belirleme ---
    var targetTile;
    if (brain.state === 'chase') targetTile = brain.lastKnownTile;
    else if (brain.state === 'search') targetTile = brain.lastKnownTile;
    else targetTile = getPatrolTargetTile(brain);

    // --- 3) Yeniden yol bulma (repath) ---
    brain.repathTimer -= dt;
    var finalWaypoint = brain.path.length ? brain.path[brain.path.length - 1] : null;
    var needsRepath = (
      brain.repathTimer <= 0 ||
      brain.path.length === 0 ||
      !finalWaypoint || !tilesEqual(finalWaypoint, targetTile)
    );
    if (needsRepath && targetTile) {
      var rawPath = findPath(grid, myTile, targetTile, { allowDiagonal: true });
      if (rawPath && rawPath.length) {
        brain.path = smoothPath(grid, rawPath);
        brain.pathIndex = 1 < brain.path.length ? 1 : 0; // index 0 = mevcut konum
      } else {
        brain.path = [];
      }
      brain.repathTimer = brain.state === 'chase' ? 0.3 : (brain.state === 'search' ? 0.6 : 1.0);
    }

    // --- 4) Takılma tespiti: ilerleme yoksa zorla yeniden planla / en yakın yürünebilir hücreye ışınla ---
    if (!brain._lastProgressPos) brain._lastProgressPos = myPos.clone();
    var progressDelta = myPos.distanceTo(brain._lastProgressPos);
    if (progressDelta < 0.01) {
      brain._stuckTimer += dt;
    } else {
      brain._stuckTimer = 0;
      brain._lastProgressPos.copy(myPos);
    }
    if (brain._stuckTimer > 1.2) {
      brain.repathTimer = 0; // bir sonraki karede zorla repath
      brain._stuckTimer = 0;
      // Hâlâ ızgara dışı/duvar içi bir konumdaysak en yakın yürünebilir hücreye hizala (son çare)
      if (!grid.isWalkable(myTile.x, myTile.y)) {
        var safe = grid.nearestWalkable(myTile.x, myTile.y);
        if (safe) {
          var safeWorld = tileToWorld(safe.x, safe.y, ts, origin, myPos.y);
          enemyMesh.position.x = safeWorld.x;
          enemyMesh.position.z = safeWorld.z;
        }
      }
    }

    // --- 5) Yol üzerinde hareket ---
    var moveDir = new THREE.Vector3();
    if (brain.path.length > 0 && brain.pathIndex < brain.path.length) {
      var wp = brain.path[brain.pathIndex];
      var wpWorld = tileToWorld(wp.x, wp.y, ts, origin, myPos.y);
      var toWp = wpWorld.clone().sub(myPos);
      toWp.y = 0;
      var distToWp = toWp.length();

      if (distToWp < Math.max(0.12, ts * 0.12)) {
        brain.pathIndex++;
      } else {
        moveDir.copy(toWp).normalize();

        // Çok yönlü Raycaster ile anlık engel kaçınma (A*'a ek güvenlik katmanı)
        var probe = Math.max(0.5, ts * 0.45);
        var avoidance = avoidObstacles(enemyMesh, moveDir, wallMeshes, brain._raycaster, probe);
        var finalDir = avoidance.dir;

        var speedMul = brain.state === 'chase' ? 1.25 : (brain.state === 'search' ? 1.0 : 0.8);
        var step = Math.min(distToWp, brain.moveSpeed * speedMul * dt);
        enemyMesh.position.x += finalDir.x * step;
        enemyMesh.position.z += finalDir.z * step;
        faceDirection(enemyMesh, brain, finalDir, dt);

        if (avoidance.blocked) brain.repathTimer = Math.min(brain.repathTimer, 0.1);
      }
    }

    // --- 6) Devriye noktası ilerletme / bekleme ---
    if (brain.state === 'patrol' && brain.pathIndex >= brain.path.length && brain.path.length > 0) {
      brain.patrolWaitTimer += dt;
      if (brain.patrolWaitTimer >= brain.patrolWait) {
        brain.patrolWaitTimer = 0;
        brain.patrolIndex = (brain.patrolIndex + 1) % brain.patrol.length;
        brain.repathTimer = 0; // yeni hedefe hemen yol bul
      }
    }

    // --- 7) Arama durumunda hedefe varınca etrafı tara, sonra devriyeye dön ---
    if (brain.state === 'search' && brain.pathIndex >= brain.path.length && brain.path.length > 0) {
      brain._facingAngle += dt * 1.4; // yerinde dönerek arama animasyonu
      enemyMesh.rotation.y = brain._facingAngle;
    }

    return { state: brain.state, path: brain.path };
  }

  // =============================================================================================
  //  DIŞA AKTARIM
  // =============================================================================================

  var Space3DUpgrade = {
    VERSION: '1.0.0',
    TILE: TILE,
    DEFAULTS: DEFAULTS,

    // 1) Görseller
    createSciFiMaterials: createSciFiMaterials,

    // 2) Modeller
    createPlayerMesh: createPlayerMesh,
    createEnemyMesh: createEnemyMesh,

    // 3) Pathfinding + AI
    Pathfinding: {
      buildGrid: buildGrid,
      findPath: findPath,
      smoothPath: smoothPath,
      worldToTile: worldToTile,
      tileToWorld: tileToWorld
    },
    createEnemyAI: createEnemyAI,
    setGridRaycaster: setGridRaycaster,
    updateEnemyAI: updateEnemyAI,
    avoidObstacles: avoidObstacles
  };

  global.Space3DUpgrade = Space3DUpgrade;
  if (typeof module !== 'undefined' && module.exports) module.exports = Space3DUpgrade;

})(typeof window !== 'undefined' ? window : this);

/* =============================================================================================
 *  ENTEGRASYON ÖRNEĞİ (kendi game.js dosyanıza benzer şekilde uyarlayın)
 * ---------------------------------------------------------------------------------------------
 *
 *  const TILE_SIZE = 2;
 *  const mats = Space3DUpgrade.createSciFiMaterials({ tileSize: TILE_SIZE });
 *  const wallMeshes = [];
 *
 *  level.raw.forEach((row, ty) => {
 *    [...row].forEach((ch, tx) => {
 *      const tile = parseInt(ch, 10);
 *      if (tile === Space3DUpgrade.TILE.WALL) {
 *        const wall = new THREE.Mesh(new THREE.BoxGeometry(TILE_SIZE, 2.4, TILE_SIZE), mats.wallMaterial);
 *        wall.position.set(tx * TILE_SIZE, 1.2, ty * TILE_SIZE);
 *        wall.userData.isWall = true;
 *        scene.add(wall); wallMeshes.push(wall);
 *      } else if (tile === Space3DUpgrade.TILE.TERMINAL) {
 *        const term = mats.createTerminalMesh();
 *        term.position.set(tx * TILE_SIZE, 0, ty * TILE_SIZE);
 *        scene.add(term);
 *      } else if (tile === Space3DUpgrade.TILE.FAN) {
 *        const fan = mats.createFanMesh();
 *        fan.position.set(tx * TILE_SIZE, 0, ty * TILE_SIZE);
 *        scene.add(fan);
 *      } else if (tile === Space3DUpgrade.TILE.EXIT) {
 *        const exit = mats.createExitMesh();
 *        exit.position.set(tx * TILE_SIZE, 0, ty * TILE_SIZE);
 *        scene.add(exit);
 *      }
 *    });
 *  });
 *  const floor = new THREE.Mesh(new THREE.PlaneGeometry(level.raw[0].length * TILE_SIZE, level.raw.length * TILE_SIZE), mats.floorMaterial);
 *  floor.rotation.x = -Math.PI / 2;
 *  scene.add(floor);
 *  mats.createWallLights(scene, level.raw, TILE_SIZE);
 *
 *  const player = Space3DUpgrade.createPlayerMesh();
 *  scene.add(player);
 *
 *  const enemies = level.enemies.map(def => {
 *    const mesh = Space3DUpgrade.createEnemyMesh(def.type);
 *    mesh.position.set(def.tx * TILE_SIZE, 0, def.ty * TILE_SIZE);
 *    scene.add(mesh);
 *    const brain = Space3DUpgrade.createEnemyAI(def, level.raw, TILE_SIZE);
 *    return { mesh, brain };
 *  });
 *
 *  function animate(dt) {
 *    player.userData.animate(dt, isPlayerMoving, isPlayerRunning ? 1.6 : 1);
 *    enemies.forEach(({ mesh, brain }) => {
 *      Space3DUpgrade.updateEnemyAI(brain, mesh, dt, player, wallMeshes);
 *      mesh.userData.animate(dt, brain._alert);
 *      mesh.userData.updateVisionCone(brain.visionFOV, brain.visionRange, wallMeshes, brain._raycaster);
 *    });
 *  }
 * ============================================================================================= */
