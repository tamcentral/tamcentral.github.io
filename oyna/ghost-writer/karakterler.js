/* =====================================================================================
 *  karakterler.js — GHOST-WRITER // NUR-01 özgün karakter modelleri (kodla üretilir)
 *
 *  - Ajan: kapüşonlu (içi gölgeli), uzun kahverengi paltolu, taktik yelekli sızma uzmanı.
 *      Animasyonlar: durma (nefes, ağırlık aktarma, etrafa bakma), yürüme (ayak bileği ile
 *      yere düz basan ayaklar), koşma (öne eğilme, kol pompası, uçuşan palto), eğilme
 *      (oyun_ekleri.js applyCrouchPose ile harmanlanır)
 *  - Minik robot  → "seeker" devriye: kutu kafa, dönen kaset makaralı göz, kulaklık
 *  - Büyük robot  → "sentinel" muhafız: yuvarlak paslı gövde, kırpan tek dev göz
 *
 *  Kumaş/örgü/deri/pas için prosedürel renk + kabartma (bump) dokuları kullanılır.
 *  Space3DUpgrade'in model arayüzü (parts, animate, visionCone, eyeLight...) korunur.
 *  Bu dosya space3dUpgrade.js'ten SONRA yüklenir.
 * ===================================================================================== */
(function (global) {
  'use strict';
  var THREE = global.THREE;
  var S3 = global.Space3DUpgrade;
  if (!THREE || !S3) return;

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function hiDetail() { var G = global.GameExtras && global.GameExtras.gfx; return !G || G.detail > 0; }

  // ---------------------------------------------------------------------------------
  // Prosedürel dokular (bir kez üretilir; bölüm değişince silinmez)
  // ---------------------------------------------------------------------------------
  var tex = {};
  function canvasTex(key, w, h, draw, rep, linear) {
    if (tex[key]) return tex[key];
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); }
    if (!linear) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    t.userData = { keep: true };
    tex[key] = t;
    return t;
  }
  function speckle(g, w, h, n, minA, maxA, rgb) {
    for (var i = 0; i < n; i++) {
      g.fillStyle = 'rgba(' + rgb + ',' + (minA + Math.random() * (maxA - minA)) + ')';
      var s = 1 + Math.random() * 2;
      g.fillRect(Math.random() * w, Math.random() * h, s, s);
    }
  }
  // Kumaş (palto): renk + kabartma
  function coatTex() {
    return canvasTex('coat', 256, 256, function (g, w, h) {
      g.fillStyle = '#6a4a2f'; g.fillRect(0, 0, w, h);
      var gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(255,220,170,0.06)'); gr.addColorStop(1, 'rgba(0,0,0,0.18)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 5000, 0.02, 0.14, '0,0,0');
      speckle(g, w, h, 2500, 0.02, 0.10, '200,160,110');
      g.strokeStyle = 'rgba(30,18,8,0.5)'; g.lineWidth = 1.2; g.setLineDash([4, 3]);
      [w * 0.25, w * 0.75].forEach(function (x) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); });
      g.setLineDash([]);
      for (var k = 0; k < 7; k++) {           // eskime lekeleri
        var x = Math.random() * w, y = Math.random() * h, r = 10 + Math.random() * 26;
        var rg = g.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, 'rgba(40,25,12,0.25)'); rg.addColorStop(1, 'rgba(40,25,12,0)');
        g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }, 1);
  }
  function weaveBump() {
    // ince, yönsüz kumaş dokusu (çizgili/karton görünmesin)
    return canvasTex('weave2', 128, 128, function (g, w, h) {
      g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 6000, 0.04, 0.16, '0,0,0');
      speckle(g, w, h, 4000, 0.04, 0.14, '255,255,255');
      for (var i = 0; i < 40; i++) {           // yumuşak kırışıklar
        g.strokeStyle = 'rgba(0,0,0,' + (0.03 + Math.random() * 0.05) + ')'; g.lineWidth = 2 + Math.random() * 3;
        var x = Math.random() * w, y = Math.random() * h;
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y + 15, x + Math.random() * 20 - 10, y + 30); g.stroke();
      }
    }, 3, true);
  }
  function knitTex() {
    return canvasTex('knit2', 64, 64, function (g, w, h) {
      g.fillStyle = '#8f8b84'; g.fillRect(0, 0, w, h);
      for (var y = 0; y < h; y += 5) for (var x = 0; x < w; x += 8) {
        g.fillStyle = 'rgba(255,255,255,0.13)'; g.beginPath(); g.ellipse(x + 2, y + 2.5, 2.4, 2, 0.6, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(0,0,0,0.20)'; g.beginPath(); g.ellipse(x + 6, y + 2.5, 2.4, 2, -0.6, 0, Math.PI * 2); g.fill();
      }
    }, 3);
  }
  function knitBump() {
    return canvasTex('knitb', 64, 64, function (g, w, h) {
      g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, w, h);
      for (var y = 0; y < h; y += 5) for (var x = 0; x < w; x += 8) {
        g.fillStyle = '#a8a8a8'; g.beginPath(); g.ellipse(x + 2, y + 2.5, 2.2, 1.8, 0.6, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(x + 6, y + 2.5, 2.2, 1.8, -0.6, 0, Math.PI * 2); g.fill();
      }
      speckle(g, w, h, 400, 0.05, 0.2, '0,0,0');
    }, 4, true);
  }
  function skinTex() {
    return canvasTex('skin', 128, 128, function (g, w, h) {
      g.fillStyle = '#c08a69'; g.fillRect(0, 0, w, h);
      var gr = g.createLinearGradient(0, h * 0.45, 0, h * 0.8);       // alt yüz: sakal gölgesi
      gr.addColorStop(0, 'rgba(60,40,30,0)'); gr.addColorStop(1, 'rgba(60,40,30,0.45)');
      g.fillStyle = gr; g.fillRect(0, h * 0.45, w, h * 0.55);
      for (var i = 0; i < 900; i++) {          // sakal noktaları: sadece alt yüz
        g.fillStyle = 'rgba(40,25,18,' + (0.05 + Math.random() * 0.2) + ')';
        g.fillRect(Math.random() * w, h * (0.58 + Math.random() * 0.22), 1, 1);
      }
      speckle(g, w, h, 300, 0.02, 0.06, '120,60,50');
    });
  }
  function rustTex(key, base) {
    return canvasTex('rust_' + key, 256, 256, function (g, w, h) {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 40; i++) {
        var x = Math.random() * w, y = Math.random() * h, r = 6 + Math.random() * 28;
        var gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, 'rgba(125,58,20,0.85)'); gr.addColorStop(0.6, 'rgba(95,45,18,0.4)'); gr.addColorStop(1, 'rgba(95,45,18,0)');
        g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (var s = 0; s < 14; s++) {         // pas akıntısı
        var sx = Math.random() * w, sy = Math.random() * h * 0.6, len = 20 + Math.random() * 60;
        var lg = g.createLinearGradient(sx, sy, sx, sy + len);
        lg.addColorStop(0, 'rgba(110,50,18,0.6)'); lg.addColorStop(1, 'rgba(110,50,18,0)');
        g.fillStyle = lg; g.fillRect(sx, sy, 2 + Math.random() * 3, len);
      }
      speckle(g, w, h, 4000, 0.03, 0.22, '0,0,0');
      g.strokeStyle = 'rgba(20,20,20,0.55)'; g.lineWidth = 1.5;     // panel çizgileri
      [h * 0.33, h * 0.66].forEach(function (y) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); });
      g.beginPath(); g.moveTo(w * 0.5, 0); g.lineTo(w * 0.5, h); g.stroke();
      g.fillStyle = 'rgba(25,25,25,0.75)';
      for (var k = 0; k < w; k += 18) { [h * 0.33 + 6, h * 0.66 - 6].forEach(function (y) { g.beginPath(); g.arc(k + 6, y, 2, 0, Math.PI * 2); g.fill(); }); }
    });
  }
  function metalBump() {
    return canvasTex('metalb', 128, 128, function (g, w, h) {
      g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 30; i++) {          // göçükler
        var x = Math.random() * w, y = Math.random() * h, r = 3 + Math.random() * 12;
        var gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, 'rgba(0,0,0,0.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      speckle(g, w, h, 1500, 0.05, 0.3, '0,0,0');
      g.strokeStyle = '#303030'; g.lineWidth = 1.5;
      [h * 0.33, h * 0.66].forEach(function (y) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); });
      g.fillStyle = '#e0e0e0';
      for (var k = 0; k < w; k += 9) { [h * 0.33 + 3, h * 0.66 - 3].forEach(function (y) { g.beginPath(); g.arc(k + 3, y, 1.4, 0, Math.PI * 2); g.fill(); }); }
    }, 0, true);
  }
  function leatherTex() {
    return canvasTex('leather2', 128, 128, function (g, w, h) {
      g.fillStyle = '#5b2e1b'; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 2500, 0.04, 0.25, '0,0,0');
      speckle(g, w, h, 800, 0.03, 0.12, '200,120,80');
      g.strokeStyle = 'rgba(20,8,4,0.7)'; g.setLineDash([3, 2]); g.lineWidth = 1;
      g.strokeRect(6, 6, w - 12, h - 12);
      g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
    });
  }
  function reelTex() {
    return canvasTex('reel1', 64, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      var gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
      gr.addColorStop(0, '#fff1d6'); gr.addColorStop(0.3, '#ff9a3a'); gr.addColorStop(0.75, '#a33c05'); gr.addColorStop(1, 'rgba(60,20,0,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(32, 32, 30, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2a1206'; g.lineWidth = 4;
      for (var a = 0; a < 3; a++) { var an = a * Math.PI * 2 / 3; g.beginPath(); g.moveTo(32, 32); g.lineTo(32 + Math.cos(an) * 22, 32 + Math.sin(an) * 22); g.stroke(); }
      g.fillStyle = '#2a1206'; g.beginPath(); g.arc(32, 32, 6, 0, Math.PI * 2); g.fill();
    });
  }

  // r128 renk kodlarını doğrusal (linear) kabul eder; tasarım renkleri sRGB olduğu için çevir
  // (yoksa koyu pantolon/yelek/kapüşon soluk gri görünür)
  function M(o) {
    var m = new THREE.MeshStandardMaterial(o);
    m.color.convertSRGBToLinear();
    if (m.emissive) m.emissive.convertSRGBToLinear();
    return m;
  }

  // Renkli bölüm ışıkları (camgöbeği/mor dolgu) karakterin rengini bozmasın: ışığın parlaklığı
  // korunur, tonu malzemenin kendi renginden gelir. amount: 0 = normal, 1 = tamamen nötr.
  var NEUTRAL_SRC = 'gl_FragColor = vec4( outgoingLight, diffuseColor.a );';
  function neutralize(root, amount) {
    var done = new Set();
    root.traverse(function (o) {
      if (!o.isMesh || !o.material || done.has(o.material)) return;
      var m = o.material;
      done.add(m);
      if (!m.isMeshStandardMaterial) return;
      if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > 0.05 && m.emissiveIntensity > 0.3) return;   // ışık saçan parçalar
      // kumaş/deri gibi metal olmayan yüzeyler ortam yansımasıyla soluk/gri görünmesin
      if (m.metalness < 0.5) m.envMapIntensity = 0.3;
      m.onBeforeCompile = function (sh) {
        sh.fragmentShader = sh.fragmentShader.replace(NEUTRAL_SRC,
          '{ float nLum = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));' +
          '  float nAlb = max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.03);' +
          '  vec3 nCol = diffuseColor.rgb * min(nLum / nAlb, 2.6);' +
          '  outgoingLight = mix(outgoingLight, nCol, ' + amount.toFixed(2) + ');' +
          '  outgoingLight = min(outgoingLight, diffuseColor.rgb * 2.6 + vec3(0.004));' +   // aşırı ışıkta koyu kumaş beyazlaşmasın
          '  outgoingLight = max(outgoingLight, diffuseColor.rgb * 0.045); }\n' + NEUTRAL_SRC);
      };
      m.customProgramCacheKey = function () { return 'neutral' + amount.toFixed(2); };
      m.needsUpdate = true;
    });
  }
  function box(w, h, d, mat, x, y, z, parent) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (parent) parent.add(m);
    return m;
  }
  function cyl(rt, rb, h, seg, mat, x, y, z, parent) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 12), mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (parent) parent.add(m);
    return m;
  }
  function sph(r, mat, x, y, z, parent, sx, sy, sz, seg) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(r, seg || 14, Math.max(8, Math.floor((seg || 14) * 0.75))), mat);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx || 1, sy || sx || 1, sz || sx || 1);
    if (parent) parent.add(m);
    return m;
  }
  function tube(points, r, mat, parent) {
    var curve = new THREE.CatmullRomCurve3(points.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, r, 6, false), mat);
    if (parent) parent.add(m);
    return m;
  }
  // Uzuv: pivot (eklem) origin'de, üst parça aşağı, ikinci eklem altında
  function limb(upperLen, lowerLen, buildUpper, buildLower) {
    var pivot = new THREE.Group();
    buildUpper(pivot, upperLen);
    var joint = new THREE.Group();
    joint.position.y = -upperLen;
    pivot.add(joint);
    var extra = buildLower(joint, lowerLen);
    return { pivot: pivot, joint: joint, extra: extra };
  }

  // =================================================================================
  // AJAN
  // =================================================================================
  function createAgentMesh() {
    var group = new THREE.Group();
    group.name = 'hoodedAgent';

    var coatMat = M({ color: 0xffffff, map: coatTex(), bumpMap: weaveBump(), bumpScale: 0.004, roughness: 0.86, metalness: 0.02 });
    var coatInner = M({ color: 0x2a1c12, roughness: 0.95, side: THREE.BackSide });
    var coatDark = M({ color: 0x3e2a19, bumpMap: weaveBump(), bumpScale: 0.004, roughness: 0.9 });
    var knitMat = M({ color: 0xffffff, map: knitTex(), bumpMap: knitBump(), bumpScale: 0.006, roughness: 0.96 });
    var pantsMat = M({ color: 0x1e2128, bumpMap: weaveBump(), bumpScale: 0.003, roughness: 0.85 });
    var bootMat = M({ color: 0x17120e, roughness: 0.48, metalness: 0.08 });
    var vestMat = M({ color: 0x1c1d21, bumpMap: weaveBump(), bumpScale: 0.004, roughness: 0.72, metalness: 0.1 });
    var strapMat = M({ color: 0x2b2c30, roughness: 0.6, metalness: 0.25 });
    var buckleMat = M({ color: 0x9aa0a8, metalness: 0.95, roughness: 0.28 });
    var hoodMat = M({ color: 0x2c2d32, bumpMap: weaveBump(), bumpScale: 0.004, roughness: 0.92 });
    var hoodInner = M({ color: 0x08080a, roughness: 1.0, side: THREE.BackSide });
    var skinMat = M({ color: 0xffffff, map: skinTex(), roughness: 0.62 });
    var scarfMat = M({ color: 0x4b5664, bumpMap: knitBump(), bumpScale: 0.005, roughness: 0.95 });
    var gloveMat = M({ color: 0x121214, roughness: 0.5, metalness: 0.12 });
    var techMat = M({ color: 0x0a2a33, emissive: 0x2bf0ff, emissiveIntensity: 2.0 });

    var hips = new THREE.Group();
    hips.position.y = 0.95;
    group.add(hips);
    function ell(mesh, sz) { mesh.scale.z = sz; return mesh; }

    // --- Kalça, kemer ---
    ell(cyl(0.165, 0.175, 0.2, 14, pantsMat, 0, -0.02, 0, hips), 0.76);
    ell(cyl(0.19, 0.19, 0.06, 18, strapMat, 0, 0.08, 0, hips), 0.8);
    box(0.06, 0.055, 0.025, buckleMat, 0, 0.08, 0.155, hips);
    [-0.13, 0.13].forEach(function (x) { box(0.08, 0.1, 0.06, vestMat, x, 0.04, 0.14, hips); box(0.082, 0.02, 0.062, strapMat, x, 0.08, 0.14, hips); });
    box(0.07, 0.12, 0.05, vestMat, 0.17, 0.0, 0.0, hips).rotation.y = 0.4;                      // yan çanta

    // --- Gövde ---
    var chest = new THREE.Group();
    chest.position.y = 0.1;
    hips.add(chest);
    ell(cyl(0.175, 0.16, 0.52, 16, knitMat, 0, 0.28, 0, chest), 0.72);
    ell(cyl(0.2, 0.195, 0.32, 16, vestMat, 0, 0.3, 0, chest), 0.75);
    [-0.105, -0.035, 0.035, 0.105].forEach(function (x) {
      box(0.06, 0.13, 0.045, strapMat, x, 0.27, 0.155, chest);
      box(0.062, 0.025, 0.05, vestMat, x, 0.335, 0.157, chest);                                 // cep kapağı
    });
    box(0.17, 0.045, 0.03, strapMat, 0, 0.18, 0.152, chest);                                    // yelek alt kayışı
    [-0.115, 0.115].forEach(function (x) { box(0.05, 0.24, 0.31, strapMat, x, 0.5, 0, chest); });
    box(0.2, 0.16, 0.06, strapMat, 0, 0.36, -0.16, chest);
    var coreMesh = box(0.12, 0.022, 0.01, techMat, 0, 0.4, -0.195, chest);
    var coreLight = new THREE.PointLight(0x2bf0ff, 0.6, 1.8, 2);
    coreLight.position.set(0, 0.4, -0.25);
    chest.add(coreLight);

    // --- Palto gövdesi: önü açık kumaş, içi koyu astar ---
    var coatGeo = new THREE.CylinderGeometry(0.212, 0.232, 0.6, 22, 1, true, 0.42, Math.PI * 2 - 0.84);
    var coatBody = new THREE.Mesh(coatGeo, coatMat); coatBody.position.y = 0.27; coatBody.scale.z = 0.8; chest.add(coatBody);
    var coatLining = new THREE.Mesh(coatGeo, coatInner); coatLining.position.y = 0.27; coatLining.scale.set(0.985, 1, 0.79); chest.add(coatLining);
    [-1, 1].forEach(function (s) {
      sph(0.1, coatMat, s * 0.215, 0.54, 0, chest, 1.18, 0.78, 1.22, 12);                       // omuz
      var lap = box(0.055, 0.44, 0.02, coatDark, s * 0.112, 0.38, 0.172, chest);                // devrik yaka
      lap.rotation.z = s * 0.17; lap.rotation.y = -s * 0.25;
      box(0.05, 0.06, 0.2, coatDark, s * 0.2, 0.47, 0.02, chest);                               // apolet
    });
    [0.42, 0.3, 0.18].forEach(function (y) { cyl(0.014, 0.014, 0.01, 8, M({ color: 0x1a120c, roughness: 0.4 }), 0.165, y, 0.165, chest).rotation.x = Math.PI / 2; });  // düğmeler
    var collarGeo = new THREE.CylinderGeometry(0.15, 0.2, 0.14, 18, 1, true, 0.6, Math.PI * 2 - 1.2);
    var collar = new THREE.Mesh(collarGeo, coatDark); collar.position.set(0, 0.62, -0.01); collar.scale.z = 0.85; chest.add(collar);
    var collarIn = new THREE.Mesh(collarGeo, coatInner); collarIn.position.copy(collar.position); collarIn.scale.set(0.97, 1, 0.83); chest.add(collarIn);
    var scarf = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.05, 10, 18), scarfMat);
    scarf.rotation.x = Math.PI / 2; scarf.position.set(0, 0.63, 0.02); chest.add(scarf);
    var scarfTail = box(0.06, 0.16, 0.03, scarfMat, -0.06, 0.53, 0.14, chest); scarfTail.rotation.z = 0.15;

    // --- Palto eteği: iki yarım koni (bacaklarla savrulur), cepli ---
    function skirtHalf(thetaStart, thetaLen, side) {
      var piv = new THREE.Group();
      piv.position.set(0, 0.04, 0);
      var geo = new THREE.CylinderGeometry(0.232, 0.33, 0.64, 14, 3, true, thetaStart, thetaLen);
      geo.translate(0, -0.32, 0);
      var outer = new THREE.Mesh(geo, coatMat); outer.scale.z = 0.85; piv.add(outer);
      var inner = new THREE.Mesh(geo, coatInner); inner.scale.set(0.985, 1, 0.835); piv.add(inner);
      var flap = box(0.12, 0.03, 0.03, coatDark, side * 0.2, -0.1, 0.17, piv);                  // cep kapağı
      flap.rotation.y = -side * 0.55;
      hips.add(piv);
      return piv;
    }
    var tailL = skirtHalf(Math.PI, Math.PI - 0.3, -1);
    var tailR = skirtHalf(0.3, Math.PI - 0.3, 1);
    box(0.24, 0.05, 0.02, coatDark, 0, 0.12, -0.19, hips);                                      // sırt kemeri

    // --- Baş: yüz + gölgeli kapüşon ---
    var head = new THREE.Group();
    head.position.set(0, 0.84, 0.01);
    chest.add(head);
    cyl(0.052, 0.062, 0.12, 10, skinMat, 0, -0.08, 0, head);
    var face = sph(0.1, skinMat, 0, 0.04, 0.02, head, 0.84, 1.12, 0.95, 18);
    var jaw = sph(0.075, skinMat, 0, -0.01, 0.035, head, 1.0, 0.75, 1.0, 12);
    var brow = M({ color: 0x22160f, roughness: 0.9 });
    [-1, 1].forEach(function (s) {
      var b = box(0.042, 0.012, 0.014, brow, s * 0.034, 0.078, 0.104, head); b.rotation.z = -s * 0.12;
      box(0.026, 0.014, 0.008, M({ color: 0xe8e2da, roughness: 0.4 }), s * 0.034, 0.056, 0.106, head);   // göz akı
      box(0.012, 0.013, 0.008, M({ color: 0x14100c, roughness: 0.2 }), s * 0.034, 0.056, 0.110, head);  // göz bebeği
    });
    var nose = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.05, 6), skinMat);
    nose.rotation.x = Math.PI / 2 + 0.35; nose.position.set(0, 0.03, 0.115); head.add(nose);
    box(0.034, 0.008, 0.008, M({ color: 0x6e3e30 }), 0, -0.012, 0.104, head);                  // ağız
    // kapüşon: dış kumaş + koyu iç astar (yüz gölgede kalır) + yüz çerçevesi
    var hoodGeo = new THREE.SphereGeometry(0.15, 20, 14, Math.PI * 0.66, Math.PI * 1.68, 0, Math.PI * 0.76);
    var hood = new THREE.Mesh(hoodGeo, hoodMat); hood.scale.set(1.1, 1.24, 1.2); hood.position.set(0, 0.07, -0.012); head.add(hood);
    var hoodIn = new THREE.Mesh(hoodGeo, hoodInner); hoodIn.scale.set(1.06, 1.2, 1.16); hoodIn.position.copy(hood.position); head.add(hoodIn);
    var peak = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.09, 8), hoodMat);
    peak.position.set(0, 0.235, -0.04); peak.rotation.x = -0.6; head.add(peak);
    sph(0.13, hoodMat, 0, -0.03, -0.07, head, 1.3, 0.75, 1.1, 12);                              // sırttaki kapüşon dökümü
    sph(0.07, scarfMat, 0, -0.075, 0.05, head, 1.1, 0.55, 0.9, 12);                             // atkı yüz altı
    var visorLight = new THREE.SpotLight(0xdff6ff, 0.7, 8, Math.PI / 6, 0.5, 1.5);
    visorLight.position.set(0.12, 0.52, 0.18);
    var visorTarget = new THREE.Object3D(); visorTarget.position.set(0.12, 0.3, 2.2);
    chest.add(visorTarget); visorLight.target = visorTarget; chest.add(visorLight);
    box(0.035, 0.035, 0.045, techMat, 0.12, 0.52, 0.17, chest);

    // --- Kollar ---
    function arm(side) {
      var a = limb(0.3, 0.28, function (p, L) {
        cyl(0.07, 0.062, L, 12, coatMat, 0, -L / 2, 0, p);
        sph(0.068, coatMat, 0, -L, 0, p, 1, 0.8, 1, 10);                                         // dirsek
      }, function (j, L) {
        cyl(0.062, 0.072, L - 0.08, 12, coatMat, 0, -(L - 0.08) / 2, 0, j);
        cyl(0.077, 0.077, 0.04, 12, coatDark, 0, -(L - 0.09), 0, j);
        var hand = new THREE.Group(); hand.position.set(0, -L + 0.03, 0.005); j.add(hand);
        box(0.075, 0.09, 0.05, gloveMat, 0, -0.01, 0, hand);
        var th = box(0.025, 0.05, 0.025, gloveMat, -side * 0.035, 0.0, 0.025, hand); th.rotation.z = side * 0.5;
        box(0.07, 0.035, 0.045, gloveMat, 0, -0.065, 0.008, hand).rotation.x = 0.4;              // parmaklar
        return hand;
      });
      a.pivot.position.set(side * 0.268, 0.52, 0);
      chest.add(a.pivot);
      return a;
    }
    var leftArm = arm(-1), rightArm = arm(1);

    // --- Bacaklar: ayak bileği eklemli bot ---
    function leg(side) {
      var l = limb(0.36, 0.34, function (p, L) {
        cyl(0.082, 0.07, L, 12, pantsMat, 0, -L / 2, 0, p);
      }, function (j, L) {
        cyl(0.068, 0.06, L - 0.12, 12, pantsMat, 0, -(L - 0.12) / 2, 0, j);
        sph(0.05, strapMat, 0, -0.01, 0.06, j, 1.15, 1, 0.6, 10);                                // dizlik
        cyl(0.076, 0.07, 0.15, 12, bootMat, 0, -L + 0.1, 0, j);                                   // bot konçu
        box(0.02, 0.1, 0.004, M({ color: 0x3a3a3a }), 0, -L + 0.1, 0.073, j);                    // bağcık
        var ankle = new THREE.Group(); ankle.position.set(0, -L + 0.035, 0); j.add(ankle);
        box(0.13, 0.075, 0.2, bootMat, 0, -0.005, 0.05, ankle);
        sph(0.065, bootMat, 0, -0.008, 0.14, ankle, 1, 0.6, 0.9, 10);                            // burun
        box(0.135, 0.025, 0.25, M({ color: 0x0a0908, roughness: 0.9 }), 0, -0.045, 0.055, ankle);
        return ankle;
      });
      l.pivot.position.set(side * 0.1, 0, 0);
      hips.add(l.pivot);
      return l;
    }
    var leftLeg = leg(-1), rightLeg = leg(1);

    group.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    coatLining.castShadow = false; hoodIn.castShadow = false;
    neutralize(group, 0.72);

    var st = { phase: 0, mv: 0, run: 0, t: Math.random() * 5, lookT: Math.random() * 10 };
    group.userData.walkPhase = 0;
    group.userData.parts = {
      hips: hips, chest: chest, head: head, visorLight: visorLight, coreMesh: coreMesh, coreLight: coreLight,
      leftArm: leftArm, rightArm: rightArm, leftLeg: leftLeg, rightLeg: rightLeg,
      tails: { left: tailL, right: tailR }
    };

    group.userData.animate = function (dt, isMoving, speedScale) {
      dt = Math.min(dt || 0, 0.05);
      speedScale = speedScale || 1;
      st.t += dt;
      var running = speedScale > 1.3;
      st.mv = lerp(st.mv, isMoving ? 1 : 0, clamp01(dt * 10));
      st.run = lerp(st.run, isMoving && running ? 1 : 0, clamp01(dt * 6));
      var mv = st.mv, run = st.run, idle = 1 - mv;
      st.phase += dt * (7.2 + 4.2 * run) * (isMoving ? Math.min(speedScale, 1.25) : 0.5);
      var ph = st.phase;
      group.userData.walkPhase = ph;

      var stride = (0.52 + 0.38 * run) * mv;
      var sL = Math.sin(ph), sR = Math.sin(ph + Math.PI);
      leftLeg.pivot.rotation.x = sL * stride - run * 0.12;
      rightLeg.pivot.rotation.x = sR * stride - run * 0.12;
      leftLeg.joint.rotation.x = mv * (0.1 + (0.75 + 0.7 * run) * Math.max(0, Math.sin(ph - 0.9))) + idle * 0.04;
      rightLeg.joint.rotation.x = mv * (0.1 + (0.75 + 0.7 * run) * Math.max(0, Math.sin(ph + Math.PI - 0.9))) + idle * 0.04;
      // ayak bileği: tabanı yere paralel tut, arkadaki ayakta parmak ucuyla it
      [leftLeg, rightLeg].forEach(function (lg) {
        var sum = lg.pivot.rotation.x + lg.joint.rotation.x + hips.rotation.x;
        lg.extra.rotation.x = -sum * 0.9 + Math.max(0, lg.pivot.rotation.x) * 0.35 * mv;
      });

      var armAmp = (0.45 + 0.35 * run) * mv;
      leftArm.pivot.rotation.x = -sL * armAmp + idle * 0.05;
      rightArm.pivot.rotation.x = -sR * armAmp + idle * 0.05;
      leftArm.joint.rotation.x = -(0.2 + 1.05 * run) * Math.max(mv, 0.35);
      rightArm.joint.rotation.x = -(0.2 + 1.05 * run) * Math.max(mv, 0.35);
      leftArm.pivot.rotation.z = lerp(-0.08, -0.13, run);
      rightArm.pivot.rotation.z = lerp(0.08, 0.13, run);
      leftArm.extra.rotation.x = rightArm.extra.rotation.x = -0.2 * run;    // koşuda yumruk sıkı

      // gövde: koşuda öne eğilme, adımda dönme; dururken nefes + ağırlık aktarma
      var breathe = Math.sin(st.t * 1.9) * idle;
      var shift = Math.sin(st.t * 0.55) * idle;
      hips.position.y = 0.95 - run * 0.05 + Math.abs(Math.sin(ph)) * (0.022 + 0.035 * run) * mv + breathe * 0.005;
      hips.position.x = shift * 0.012;
      hips.rotation.x = run * 0.24 * mv;
      hips.rotation.y = Math.sin(ph) * 0.07 * mv;
      hips.rotation.z = shift * 0.025 + Math.sin(ph) * 0.02 * mv;
      chest.rotation.y = -Math.sin(ph) * 0.1 * mv;
      chest.rotation.z = -shift * 0.02;
      chest.scale.y = 1 + breathe * 0.012;

      st.lookT += dt;
      var look = idle * (Math.sin(st.lookT * 0.45) * 0.35 + Math.sin(st.lookT * 1.3) * 0.05);
      head.rotation.y = lerp(head.rotation.y, look, clamp01(dt * 4));
      head.rotation.x = -run * 0.2 * mv + Math.sin(ph * 2) * 0.02 * mv;   // baş stabilizasyonu

      var flutter = Math.sin(st.t * 15) * 0.04 * run;
      tailL.rotation.x = lerp(tailL.rotation.x, leftLeg.pivot.rotation.x * 0.45 + run * 0.32 + flutter, clamp01(dt * 10));
      tailR.rotation.x = lerp(tailR.rotation.x, rightLeg.pivot.rotation.x * 0.45 + run * 0.32 - flutter, clamp01(dt * 10));
      tailL.rotation.z = lerp(tailL.rotation.z, -0.04 - run * 0.08, clamp01(dt * 6));
      tailR.rotation.z = lerp(tailR.rotation.z, 0.04 + run * 0.08, clamp01(dt * 6));

      coreMesh.material.emissiveIntensity = 1.4 + Math.sin(st.t * 3) * 0.6;
      if (coreLight.parent) coreLight.intensity = 0.45 + Math.sin(st.t * 3) * 0.15;
    };
    return group;
  }

  // =================================================================================
  // DÜŞMANLAR
  // =================================================================================
  function trackMotion(group, st, dt) {
    var p = group.position;
    if (st.px === undefined) { st.px = p.x; st.pz = p.z; }
    var sp = Math.hypot(p.x - st.px, p.z - st.pz) / Math.max(dt, 1e-3);
    st.px = p.x; st.pz = p.z;
    st.speed = lerp(st.speed || 0, Math.min(sp, 3), clamp01(dt * 8));
    return st.speed;
  }
  function rivetRing(parent, mat, y, radius, count, sz, zScale) {
    var im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 6, 4), mat, count);
    var m4 = new THREE.Matrix4();
    for (var i = 0; i < count; i++) {
      var a = (i / count) * Math.PI * 2;
      m4.makeTranslation(Math.sin(a) * radius, y, Math.cos(a) * radius * (zScale || 1));
      im.setMatrixAt(i, m4);
    }
    im.frustumCulled = false;
    parent.add(im);
    return im;
  }

  function buildMiniRobot(root, accent) {
    var hd = hiDetail();
    var metal = M({ color: 0xdcd2ba, map: rustTex('mini', '#c1b79e'), bumpMap: metalBump(), bumpScale: 0.01, metalness: 0.55, roughness: 0.5 });
    var dark = M({ color: 0x2a2724, metalness: 0.65, roughness: 0.45 });
    var chrome = M({ color: 0xb8bcc2, metalness: 1.0, roughness: 0.25 });
    var jacket = M({ color: 0xffffff, map: leatherTex(), bumpMap: weaveBump(), bumpScale: 0.004, roughness: 0.62 });
    var orange = M({ color: 0xe0892a, metalness: 0.35, roughness: 0.38 });
    var bootM = M({ color: 0x3b2015, roughness: 0.55 });
    var reelMat = new THREE.MeshBasicMaterial({ map: reelTex(), transparent: true });
    var glass = M({ color: 0x331400, emissive: 0xff7a1a, emissiveIntensity: 0.6, transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.2 });

    var body = new THREE.Group(); root.add(body);
    // gövde
    var torso = box(0.36, 0.32, 0.26, jacket, 0, 0.6, 0, body);
    box(0.38, 0.07, 0.28, jacket, 0, 0.77, 0, body);
    box(0.012, 0.28, 0.005, chrome, 0.02, 0.6, 0.132, body);                                    // fermuar
    [-1, 1].forEach(function (s) { box(0.1, 0.07, 0.01, M({ color: 0x3d1d10, roughness: 0.6 }), s * 0.1, 0.52, 0.132, body); });   // cepler
    // kafa
    var head = new THREE.Group(); head.position.y = 0.98; body.add(head);
    box(0.5, 0.34, 0.36, metal, 0, 0, 0, head);
    box(0.52, 0.03, 0.38, dark, 0, -0.16, 0, head);                                            // alt çerçeve
    box(0.4, 0.04, 0.3, dark, 0, 0.19, 0, head);
    if (hd) for (var gx = -0.15; gx <= 0.151; gx += 0.05) box(0.025, 0.012, 0.28, chrome, gx, 0.215, 0, head);   // ızgara
    box(0.38, 0.17, 0.02, dark, 0, -0.01, 0.181, head);                                         // pencere çerçevesi
    var reels = [-0.085, 0.085].map(function (x) {
      var r = new THREE.Mesh(new THREE.CircleGeometry(0.058, 20), reelMat);
      r.position.set(x, -0.01, 0.192); head.add(r); return r;
    });
    box(0.34, 0.13, 0.005, glass, 0, -0.01, 0.196, head);
    if (hd) [[-0.22, 0.13], [0.22, 0.13], [-0.22, -0.13], [0.22, -0.13]].forEach(function (p) { sph(0.014, chrome, p[0], p[1], 0.182, head); });   // perçin
    [-1, 1].forEach(function (s) {
      var cup = cyl(0.115, 0.115, 0.08, 18, orange, s * 0.29, -0.01, 0, head); cup.rotation.z = Math.PI / 2;
      cyl(0.08, 0.08, 0.085, 16, dark, s * 0.295, -0.01, 0, head).rotation.z = Math.PI / 2;
      cyl(0.03, 0.03, 0.09, 10, chrome, s * 0.3, -0.01, 0, head).rotation.z = Math.PI / 2;
    });
    var handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.016, 8, 20, Math.PI), chrome);
    handle.position.y = 0.21; head.add(handle);
    // kollar (omuz küresi + dirsek)
    var arms = [-1, 1].map(function (s) {
      var piv = new THREE.Group(); piv.position.set(s * 0.22, 0.72, 0); body.add(piv);
      sph(0.055, chrome, 0, 0, 0, piv);
      box(0.09, 0.18, 0.09, jacket, 0, -0.1, 0, piv);
      sph(0.04, chrome, 0, -0.2, 0, piv);
      var hand = box(0.11, 0.1, 0.11, metal, 0, -0.26, 0.02, piv);
      return piv;
    });
    var tab = box(0.16, 0.02, 0.12, M({ color: 0x111111, emissive: accent, emissiveIntensity: 1.2 }), 0, -0.31, 0.09, arms[1]);
    tab.rotation.x = -0.6;
    // bacaklar
    var legs = [-1, 1].map(function (s) {
      var piv = new THREE.Group(); piv.position.set(s * 0.1, 0.44, 0); body.add(piv);
      cyl(0.045, 0.04, 0.18, 10, chrome, 0, -0.09, 0, piv);
      box(0.15, 0.12, 0.22, bootM, 0, -0.24, 0.03, piv);
      box(0.155, 0.03, 0.23, M({ color: 0x1a0d08 }), 0, -0.3, 0.03, piv);
      return piv;
    });
    if (hd) tube([[0.12, 0.84, -0.13], [0.2, 0.95, -0.22], [0.15, 1.02, -0.19]], 0.012, dark, body);   // kafa kablosu
    var eyeLight = new THREE.PointLight(0xff8a2a, 1.0, 2.2, 2);
    eyeLight.position.set(0, -0.01, 0.3); head.add(eyeLight);
    return { body: body, head: head, arms: arms, legs: legs, eyeMat: glass, eyeLight: eyeLight, torso: torso, reels: reels, eyeBase: 0.4 };
  }

  function buildBigRobot(root, accent) {
    var hd = hiDetail();
    var hull = M({ color: 0xc9cbbb, map: rustTex('big', '#a0a89d'), bumpMap: metalBump(), bumpScale: 0.012, metalness: 0.62, roughness: 0.5 });
    var dark = M({ color: 0x2b2622, metalness: 0.7, roughness: 0.45 });
    var chrome = M({ color: 0xaeb3b8, metalness: 1.0, roughness: 0.22 });
    var rusty = M({ color: 0x7c4b2b, map: rustTex('bigr', '#6e4024'), bumpMap: metalBump(), bumpScale: 0.012, metalness: 0.5, roughness: 0.68 });
    var stripe = M({ color: 0xe08a22, emissive: 0x5a2800, emissiveIntensity: 0.45, metalness: 0.3, roughness: 0.45 });
    var eyeMat = M({ color: 0x330010, emissive: accent, emissiveIntensity: 2.6, roughness: 0.15 });
    var irisMat = M({ color: 0x110005, emissive: 0xffd0e0, emissiveIntensity: 1.5 });

    var body = new THREE.Group(); root.add(body);
    var torso = sph(0.42, hull, 0, 0.86, 0, body, 1, 0.92, 0.9, 24);
    var band = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.07, 28, 1, true), stripe);
    band.position.y = 0.82; band.scale.z = 0.9; body.add(band);
    if (hd) { rivetRing(body, chrome, 0.865, 0.432, 22, 1, 0.9); rivetRing(body, chrome, 0.775, 0.432, 22, 1, 0.9); }
    var belly = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 10, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), rusty);
    belly.position.y = 0.8; belly.scale.z = 0.92; body.add(belly);
    for (var i = 0; i < 4; i++) box(0.22, 0.02, 0.025, dark, 0, 0.66 - i * 0.04, 0.33, body);
    var hatch = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.01, 6, 24), dark);              // kubbe kapağı çizgisi
    hatch.rotation.x = Math.PI / 2; hatch.position.y = 1.2; body.add(hatch);
    // sırttaki egzoz (turuncu ışıltı)
    [-0.1, 0.1].forEach(function (x) {
      var ex = cyl(0.045, 0.05, 0.12, 10, dark, x, 0.95, -0.36, body); ex.rotation.x = -0.5;
      var glow = new THREE.Mesh(new THREE.CircleGeometry(0.035, 12), new THREE.MeshBasicMaterial({ color: 0xff8a2a }));
      glow.position.set(x, 1.0, -0.41); glow.rotation.x = Math.PI - 0.5; body.add(glow);
    });
    // göz: soket + iris + göz bebeği + kırpan kapak
    var head = new THREE.Group(); head.position.set(0, 1.04, 0); body.add(head);
    var socket = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.028, 10, 22), dark);
    socket.position.set(0, 0.02, 0.33); head.add(socket);
    var eye = sph(0.072, eyeMat, 0, 0.02, 0.33, head, 1, 1, 1, 16);
    var iris = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 18), irisMat);
    iris.position.set(0, 0.02, 0.4); head.add(iris);
    sph(0.016, M({ color: 0x050002, roughness: 0.1 }), 0, 0.02, 0.402, head);
    var lid = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), hull);
    lid.position.set(0, 0.02, 0.33); lid.rotation.x = -1.35; head.add(lid);
    cyl(0.012, 0.012, 0.14, 6, chrome, 0.08, 0.32, 0, head);
    sph(0.022, M({ color: 0x220000, emissive: accent, emissiveIntensity: 2 }), 0.08, 0.4, 0, head);   // anten ucu
    // kollar
    var arms = [-1, 1].map(function (s) {
      var pod = cyl(0.1, 0.1, 0.16, 16, stripe, s * 0.42, 0.98, 0, body); pod.rotation.z = Math.PI / 2;
      cyl(0.06, 0.06, 0.17, 12, dark, s * 0.5, 0.98, 0, body).rotation.z = Math.PI / 2;
      var piv = new THREE.Group(); piv.position.set(s * 0.5, 0.95, 0); body.add(piv);
      cyl(0.055, 0.055, 0.26, 12, hull, 0, -0.15, 0, piv);
      sph(0.065, chrome, 0, -0.28, 0, piv);
      box(0.15, 0.24, 0.15, rusty, 0, -0.4, 0.02, piv);
      [-0.045, 0, 0.045].forEach(function (x) {
        var c = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.11, 6), dark);
        c.position.set(x, -0.57, 0.05); c.rotation.x = Math.PI + 0.25; piv.add(c);
      });
      if (hd) tube([[s * 0.36, 0.9, -0.2], [s * 0.5, 0.88, -0.18], [s * 0.52, 0.83, -0.05]], 0.014, dark, body);   // kablo
      return piv;
    });
    // bacaklar + piston
    var legs = [-1, 1].map(function (s) {
      var piv = new THREE.Group(); piv.position.set(s * 0.18, 0.5, 0); body.add(piv);
      cyl(0.085, 0.095, 0.22, 12, dark, 0, -0.11, 0, piv);
      if (hd) { cyl(0.014, 0.014, 0.26, 6, chrome, s * 0.09, -0.15, 0.04, piv); }
      cyl(0.105, 0.115, 0.14, 12, rusty, 0, -0.27, 0, piv);
      box(0.21, 0.08, 0.31, dark, 0, -0.37, 0.05, piv);
      [-0.06, 0.06].forEach(function (x) { sph(0.04, dark, x, -0.39, 0.2, piv, 1, 0.6, 1, 8); });   // ayak parmakları
      return piv;
    });
    var eyeLight = new THREE.PointLight(accent, 1.2, 2.8, 2);
    eyeLight.position.set(0, 0.02, 0.45); head.add(eyeLight);
    return { body: body, head: head, arms: arms, legs: legs, eyeMat: eyeMat, eyeLight: eyeLight, torso: torso, lid: lid, iris: iris, eyeBase: 1.8 };
  }

  var origEnemy = S3.createEnemyMesh;
  function createEnemyMesh(type) {
    var group = origEnemy(type);
    if (type !== 'seeker' && type !== 'sentinel') return group;   // tarayıcı/kamera: orijinal
    var cone = group.userData.visionCone;
    group.children.slice().forEach(function (c) { if (c !== cone) group.remove(c); });
    var accent = type === 'sentinel' ? 0xff2d55 : 0xff3b3b;
    var parts = type === 'sentinel' ? buildBigRobot(group, accent) : buildMiniRobot(group, accent);
    parts.body.scale.setScalar(type === 'sentinel' ? 1.12 : 1.0);
    parts.body.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    neutralize(parts.body, 0.45);
    if (window.Models3D && window.Models3D.mergeParts) window.Models3D.mergeParts(parts, type);   // az çizim çağrısı
    group.userData.eyeLight = parts.eyeLight;
    group.userData.radarHead = parts.head;
    var st = { t: Math.random() * 10, blink: 2 + Math.random() * 3 };
    group.userData.animate = function (dt, alertLevel) {
      dt = Math.min(dt || 0, 0.05);
      st.t += dt;
      var sp = trackMotion(group, st, dt);
      var walking = clamp01(sp / 0.8);
      var rate = type === 'sentinel' ? 5.5 : 9;
      st.ph = (st.ph || 0) + dt * rate * (0.4 + walking);
      var sw = Math.sin(st.ph) * walking;
      var legAmp = type === 'sentinel' ? 0.35 : 0.55;
      parts.legs[0].rotation.x = sw * legAmp;
      parts.legs[1].rotation.x = -sw * legAmp;
      parts.arms[0].rotation.x = -sw * legAmp * 0.7 + (alertLevel ? -0.45 : Math.sin(st.t * 1.2) * 0.04);
      parts.arms[1].rotation.x = sw * legAmp * 0.7 + (alertLevel ? -0.45 : -Math.sin(st.t * 1.2) * 0.04);
      if (type === 'sentinel') {
        parts.body.rotation.z = Math.sin(st.ph) * 0.06 * walking;
        parts.body.position.y = Math.abs(Math.sin(st.ph)) * 0.03 * walking + Math.sin(st.t * 1.5) * 0.006;
        // göz kırpma (alarmda kırpmaz, göz bebeği büyür)
        st.blink -= dt;
        var lidTarget = -1.35;
        if (st.blink < 0.12 && !alertLevel) lidTarget = 0.1;
        if (st.blink < 0) st.blink = 2.5 + Math.random() * 3.5;
        parts.lid.rotation.x = lerp(parts.lid.rotation.x, lidTarget, clamp01(dt * 30));
        var irisS = alertLevel ? 1.35 : 1;
        parts.iris.scale.setScalar(lerp(parts.iris.scale.x, irisS, clamp01(dt * 6)));
      } else {
        parts.body.position.y = Math.abs(Math.sin(st.ph)) * 0.05 * walking + Math.sin(st.t * 2) * 0.01;
        parts.head.rotation.z = Math.sin(st.ph * 0.5) * 0.06 * walking;
        // kaset makaraları: yürürken hızlı, dururken yavaş döner
        var spin = dt * (1.5 + walking * 9 + (alertLevel ? 6 : 0));
        parts.reels[0].rotation.z -= spin; parts.reels[1].rotation.z -= spin;
      }
      parts.head.rotation.y = alertLevel ? Math.sin(st.t * 5) * 0.35 : lerp(parts.head.rotation.y, 0, clamp01(dt * 3));
      var pulse = 0.9 + Math.sin(st.t * (alertLevel ? 10 : 3.5)) * (alertLevel ? 0.5 : 0.25);
      if (parts.eyeLight.parent) parts.eyeLight.intensity = pulse;
      parts.eyeMat.emissiveIntensity = parts.eyeBase + pulse * (type === 'sentinel' ? 1 : 0.4);
    };
    return group;
  }

  S3.createPlayerMesh = createAgentMesh;
  S3.createEnemyMesh = createEnemyMesh;
  S3.createAgentMesh = createAgentMesh;
})(window);
