/* =====================================================================
   GHOST-WRITER // NUR-01 — Ajan modeli (X Bot vücudu + bizim kıyafetler)
   - modeller/ajan.glb (Mixamo X Bot, sadeleştirilmiş) arka planda yüklenir.
   - Hazırsa Space3DUpgrade.createPlayerMesh() bu modeli döndürür; değilse eski ajan.
   - Hareket: eski ajanın hareket kodu görünmez bir "vekil iskelette" çalışır,
     her karede vekilin açıları X Bot kemiklerine aktarılır (Mixamo animasyonları gelene kadar).
   - Kıyafet: vücut bölgeleri kemik ağırlığına göre boyanır (palto, eldiven, pantolon, bot),
     kapüşon, yaka, atkı ve palto etekleri eski ajandan alınıp kemiklere dikilir.
   ===================================================================== */
(function () {
  'use strict';
  var S3 = window.Space3DUpgrade;
  if (!S3 || !window.THREE || !THREE.GLTFLoader) return;
  var oldCreate = S3.createPlayerMesh;
  S3._oldAgent = oldCreate;

  var tpl = null;              // yüklenen gltf sahnesi
  var HEIGHT = 1.9;            // eski ajanla aynı boy (oyun birimi)
  var FEET_Y = 0.2;            // eski ajanın ayak tabanı yüksekliği (oyun bu ofsete göre yerleştiriyor)

  // bölge renkleri (kemik adına göre)
  var COL = {
    coat: new THREE.Color(0x8a6a48), coatDark: new THREE.Color(0x4a3422), glove: new THREE.Color(0x141416),
    pants: new THREE.Color(0x23262e), boot: new THREE.Color(0x17120e), skin: new THREE.Color(0xc89a7c), hood: new THREE.Color(0x2c2d32)
  };
  Object.keys(COL).forEach(function (k) { COL[k].convertSRGBToLinear(); });   // r128: renkler doğrusal kabul edilir
  function regionOf(name, joint) {
    var n = name.replace('mixamorig', '').replace(/_\d+$/, '');
    if (/Hand|Thumb|Index|Middle|Ring|Pinky/.test(n)) return COL.glove;
    if (/Foot|Toe/.test(n)) return COL.boot;
    if (/UpLeg|Leg/.test(n)) return COL.pants;
    if (/Head|Neck/.test(n)) return joint ? COL.hood : COL.skin;
    if (/Hips/.test(n)) return COL.pants;
    if (joint && /Spine/.test(n)) return COL.coat;     // göğüs ortasındaki eklem topu kumaşla aynı renk (çıkıntı gibi durmasın)
    return joint ? COL.coatDark : COL.coat;
  }
  function paint(mesh, joint) {
    var g = mesh.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, n = g.attributes.position.count;
    var cols = new Float32Array(n * 3), bones = mesh.skeleton.bones;
    for (var i = 0; i < n; i++) {
      var best = 0, bw = -1;
      var ws = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)], is = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)];
      for (var k = 0; k < 4; k++) { if (ws[k] > bw) { bw = ws[k]; best = is[k]; } }
      var c = regionOf(bones[best] ? bones[best].name : '', joint);
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    mesh.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: joint ? 0.55 : 0.86, metalness: joint ? 0.25 : 0.02, skinning: true });
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false;
  }

  // ---- Erkek vücut: X Bot (kadın manken) hatlarını bağlama pozunda yeniden şekillendir ----
  // göğüs öne çıkıntısı düzleşir, kalça daralır, bel ve omuz genişler. Sonuç geometri önbelleğe alınır.
  var maleGeoCache = {};
  function bonePosModel(mesh, name) {
    var b = mesh.skeleton.bones.filter(function (x) { return x.name.replace(/_\d+$/, '') === 'mixamorig' + name; })[0];
    return b ? b.getWorldPosition(new THREE.Vector3()) : null;
  }
  function maleGeometry(mesh) {
    if (maleGeoCache[mesh.name]) return maleGeoCache[mesh.name];
    var g = mesh.geometry.clone();
    var pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = mesh.skeleton.bones;
    mesh.updateMatrixWorld(true);
    var M = mesh.matrixWorld, Mi = M.clone().invert(), v = new THREE.Vector3();
    var sp2 = bonePosModel(mesh, 'Spine2'), hips = bonePosModel(mesh, 'Hips'), sp = bonePosModel(mesh, 'Spine');
    var cz = sp2 ? sp2.z : 0, cx = hips ? hips.x : 0;
    var isJ = mesh.name.indexOf('Joints') >= 0;
    for (var i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(M);
      var ws = [sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i)], is = [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)];
      var wsum = ws[0] + ws[1] + ws[2] + ws[3] || 1; ws = ws.map(function (w) { return w / wsum; });   // ağırlıklar 0-255 gelebilir
      var wOf = function (re) { var t = 0; for (var k = 0; k < 4; k++) { var b = bones[is[k]]; if (b && re.test(b.name)) t += ws[k]; } return t; };
      var y = v.y;
      // göğüs: Spine1/Spine2 ağırlıklı, göğüs yüksekliğinde öne taşan kısmı bastır
      var wc = wOf(/Spine1|Spine2/);
      if (wc > 0.15 && y > 108 && y < 148) {
        var front = v.z - (cz + 1.5);
        if (front > 0) v.z = cz + 1.5 + front * (isJ ? 0.05 : (1 - 0.95 * Math.min(1, wc * 1.4)));
        if (y > 122) v.x = cx + (v.x - cx) * (1 + 0.12 * wc);           // göğüs kafesi ve omuz geniş
      }
      // eklem topu (göğüs ortası): erkekte göğüs plakasının arkasına bastır
      if (isJ) {
        var wj = wOf(/Spine/);
        if (wj > 0.3 && y > 100 && y < 150) {
          var fj = v.z - (cz - 1); if (fj > 0) v.z = cz - 1 + fj * 0.15;
          v.x = cx + (v.x - cx) * 0.8;
        }
      }
      // bel: daha düz (kum saati yok)
      var wsn = wOf(/mixamorigSpine(_\d+)?$/);
      if (wsn > 0.2 && y > 104 && y < 122) v.x = cx + (v.x - cx) * (1 + 0.12 * wsn);
      // kalça: dar
      var wh = wOf(/Hips|UpLeg/);
      if (wh > 0.15 && y > 70 && y < 112) {
        var k2 = Math.max(0, 1 - Math.abs(y - 92) / 21);
        v.x = cx + (v.x - cx) * (1 - 0.2 * k2 * Math.min(1, wh * 1.2));
        if (v.z < (hips ? hips.z : 0) - 3) v.z = (hips ? hips.z : 0) - 3 + (v.z - ((hips ? hips.z : 0) - 3)) * (1 - 0.35 * k2);   // arka (kalça) daha düz
      }
      // omuz ve üst kol: biraz daha iri
      var wsh = wOf(/Shoulder|LeftArm$|RightArm$/);
      if (wsh > 0.3 && y > 130) v.y += 0.6 * wsh;
      v.applyMatrix4(Mi);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    pos.needsUpdate = true; smoothNormals(g);
    maleGeoCache[mesh.name] = g;
    return g;
  }
  function gender() { try { return localStorage.getItem('nur01_agent_gender') === 'kadin' ? 'kadin' : 'erkek'; } catch (e) { return 'erkek'; } }

  // ---- YÜZ: nötr, sakin ifade ----
  // Kafanın önüne oturan, kafa yüzeyinden ölçülmüş ince bir "yüz maskesi" (kabartmalı + boyalı).
  // Gözler, göz kapakları ve kaşlar AYRI parçalar: ileride bakış, göz kırpma, kaş kaldırma kolayca eklenir.
  var faceCache = null;
  function headTris() {
    // X Bot kafasının ön yüzündeki üçgenler (bağ pozu, cm)
    var s = null; tpl.traverse(function (o) { if (o.isSkinnedMesh && o.name === 'Beta_Surface') s = o; });
    var g = s.geometry, pos = g.attributes.position, idx = g.index, n = idx ? idx.count : pos.count, out = [];
    for (var i = 0; i < n; i += 3) {
      var a = idx ? idx.getX(i) : i, b = idx ? idx.getX(i + 1) : i + 1, c = idx ? idx.getX(i + 2) : i + 2;
      var t = [a, b, c].map(function (k) { return [pos.getX(k), pos.getY(k), pos.getZ(k)]; });
      if (t[0][1] < 152 || t[1][1] < 152 || t[2][1] < 152) continue;
      if (t[0][2] < 0 && t[1][2] < 0 && t[2][2] < 0) continue;
      if (Math.abs(t[0][0]) > 11 || t[0][1] > 183) continue;
      out.push(t);
    }
    return out;
  }
  function depthAt(tris, x, y) {   // +z yönünden bakınca kafa yüzeyinin z'si (yoksa null)
    var best = null;
    for (var i = 0; i < tris.length; i++) {
      var t = tris[i], x0 = t[0][0], y0 = t[0][1], x1 = t[1][0], y1 = t[1][1], x2 = t[2][0], y2 = t[2][1];
      var d = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2); if (Math.abs(d) < 1e-9) continue;
      var l0 = ((y1 - y2) * (x - x2) + (x2 - x1) * (y - y2)) / d, l1 = ((y2 - y0) * (x - x2) + (x0 - x2) * (y - y2)) / d, l2 = 1 - l0 - l1;
      if (l0 < -1e-4 || l1 < -1e-4 || l2 < -1e-4) continue;
      var z = l0 * t[0][2] + l1 * t[1][2] + l2 * t[2][2];
      if (best === null || z > best) best = z;
    }
    return best;
  }
  function gauss(x, y, cx, cy, sx, sy) { var dx = (x - cx) / sx, dy = (y - cy) / sy; return Math.exp(-0.5 * (dx * dx + dy * dy)); }
  // kabartma (cm, +z): erkek / kadın
  function sculpt(x, y, male) {
    var h = 0, ax = Math.abs(x);
    // burun sırtı (aşağı doğru yükselir) + uç + kanatlar
    var t = Math.min(1, Math.max(0, (168.3 - y) / 4.2));
    if (y < 168.6 && y > 163.3) h += (0.35 + 1.15 * t) * Math.exp(-0.5 * Math.pow(x / (0.5 + 0.25 * t), 2)) * (male ? 1 : 0.85);
    h += (male ? 1.55 : 1.3) * gauss(x, y, 0, 164.0, 0.72, 0.62);
    h += 0.55 * gauss(ax, y, 0.95, 163.75, 0.5, 0.45);
    h -= 0.15 * gauss(x, y, 0, 162.9, 0.9, 0.3);                          // burun altı
    // göz çukurları, kaş kemeri, elmacık
    h += 0.3 * gauss(ax, y, 3.15, 168.95, 1.3, 0.35);                     // üst kapak kıvrımı
    h += 0.2 * gauss(ax, y, 3.15, 167.3, 1.2, 0.35);                      // alt kapak
    h += (male ? 0.55 : 0.3) * gauss(ax, y, 3.1, 170.6, 1.9, 0.55);
    h += 0.35 * gauss(ax, y, 4.4, 165.6, 1.3, 1.1);
    h -= 0.2 * gauss(ax, y, 2.6, 165.4, 0.9, 1.0);                        // burun yanı oluğu
    // dudaklar (kapalı, nötr)
    h += (male ? 0.45 : 0.6) * gauss(x, y, 0, 161.15, male ? 1.55 : 1.6, 0.38);
    h += (male ? 0.5 : 0.68) * gauss(x, y, 0, 160.35, male ? 1.35 : 1.45, 0.45);
    h -= 0.22 * gauss(x, y, 0, 160.78, 1.9, 0.11);
    h -= 0.2 * gauss(x, y, 0, 162.0, 0.35, 0.45);                         // üst dudak çukuru
    h -= 0.28 * gauss(x, y, 0, 159.4, 1.6, 0.4);                          // dudak altı
    // çene
    h += (male ? 0.75 : 0.45) * gauss(x, y, 0, 157.7, male ? 1.7 : 1.2, 1.0);
    if (male) h += 0.3 * gauss(ax, y, 1.5, 157.5, 0.7, 0.8);              // hafif çift çene ucu (köşeli)
    return Math.max(h, -0.08);                                            // maske kafanın içine girmesin
  }
  var faceBox = { x0: -7.6, x1: 7.6, y0: 154.6, y1: 176.5 };
  function faceDepths(male) {
    var tris = headTris(), NX = 72, NY = 104, Z = [];
    for (var j = 0; j <= NY; j++) { Z[j] = []; for (var i = 0; i <= NX; i++) {
      var x = faceBox.x0 + (faceBox.x1 - faceBox.x0) * i / NX, y = faceBox.y0 + (faceBox.y1 - faceBox.y0) * j / NY;
      Z[j][i] = depthAt(tris, x, y);
    } }
    // köşeli kafa yüzeyini biraz yumuşat
    for (var pass = 0; pass < 2; pass++) {
      var Z2 = Z.map(function (r) { return r.slice(); });
      for (var j2 = 1; j2 < NY; j2++) for (var i2 = 1; i2 < NX; i2++) {
        if (Z[j2][i2] == null) continue; var sum = 0, c = 0;
        for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) { var v = Z[j2 + dj][i2 + di]; if (v != null) { sum += v; c++; } }
        Z2[j2][i2] = sum / c;
      }
      Z = Z2;
    }
    return { Z: Z, NX: NX, NY: NY, tris: tris };
  }
  function paintFace(male) {
    var W = 512, H = Math.round(512 * (faceBox.y1 - faceBox.y0) / (faceBox.x1 - faceBox.x0));
    var c = document.createElement('canvas'); c.width = W; c.height = H; var g = c.getContext('2d');
    function X(x) { return (x - faceBox.x0) / (faceBox.x1 - faceBox.x0) * W; }
    function Y(y) { return (1 - (y - faceBox.y0) / (faceBox.y1 - faceBox.y0)) * H; }
    var k = W / (faceBox.x1 - faceBox.x0);   // px / cm
    g.fillStyle = '#c89a7c'; g.fillRect(0, 0, W, H);
    function soft(x, y, rx, ry, col, a) { g.save(); g.translate(X(x), Y(y)); g.scale(1, ry / rx); var gr = g.createRadialGradient(0, 0, 0, 0, 0, rx * k); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(-rx * k, -rx * k, rx * k * 2, rx * k * 2); g.restore(); }
    [-1, 1].forEach(function (sd) {
      soft(sd * 3.15, 168.0, 2.0, 1.4, '#7a5040', 0.35);                  // göz çevresi gölgesi
      soft(sd * 4.3, 165.0, 1.8, 1.4, '#d07a6a', male ? 0.1 : 0.2);       // yanak rengi
      // kirpik çizgisi (üst) ve alt kapak çizgisi
      g.save(); g.strokeStyle = male ? 'rgba(40,24,18,0.85)' : 'rgba(25,14,12,0.95)'; g.lineCap = 'round';
      g.lineWidth = (male ? 0.16 : 0.24) * k;
      g.beginPath(); g.moveTo(X(sd * 1.95), Y(168.05)); g.quadraticCurveTo(X(sd * 3.1), Y(168.95), X(sd * 4.35), Y(168.2)); g.stroke();
      g.lineWidth = 0.07 * k; g.strokeStyle = 'rgba(90,55,45,0.55)';
      g.beginPath(); g.moveTo(X(sd * 2.1), Y(167.75)); g.quadraticCurveTo(X(sd * 3.15), Y(167.2), X(sd * 4.2), Y(167.8)); g.stroke();
      // göz kapağı kıvrımı
      g.lineWidth = 0.08 * k; g.strokeStyle = 'rgba(110,70,55,0.45)';
      g.beginPath(); g.moveTo(X(sd * 2.0), Y(168.55)); g.quadraticCurveTo(X(sd * 3.15), Y(169.45), X(sd * 4.3), Y(168.6)); g.stroke();
      g.restore();
      // burun delikleri
      soft(sd * 0.55, 163.35, 0.38, 0.2, '#3a2018', 0.75);
    });
    soft(0, 165.8, 0.45, 2.2, '#f0c8ac', 0.35);                            // burun sırtı ışığı
    soft(0, 164.1, 0.55, 0.45, '#f4d0b4', 0.35);
    // dudaklar
    g.save(); g.fillStyle = male ? 'rgba(165,105,92,0.85)' : 'rgba(176,96,96,0.95)';
    var w = male ? 1.55 : 1.6;
    g.beginPath(); g.moveTo(X(-w), Y(160.8));
    g.bezierCurveTo(X(-w * 0.6), Y(161.25), X(-0.35), Y(161.55), X(0), Y(161.3));
    g.bezierCurveTo(X(0.35), Y(161.55), X(w * 0.6), Y(161.25), X(w), Y(160.8));
    g.bezierCurveTo(X(w * 0.6), Y(male ? 159.95 : 159.8), X(-w * 0.6), Y(male ? 159.95 : 159.8), X(-w), Y(160.8));
    g.fill();
    g.strokeStyle = 'rgba(80,40,36,0.85)'; g.lineWidth = 0.09 * k; g.beginPath(); g.moveTo(X(-w * 0.95), Y(160.8)); g.quadraticCurveTo(X(0), Y(160.72), X(w * 0.95), Y(160.8)); g.stroke();
    g.restore();
    soft(0, 159.3, 1.4, 0.4, '#8a5a48', 0.3);
    if (male) {   // hafif sakal gölgesi
      g.save(); g.globalAlpha = 0.13; g.fillStyle = '#4a3428'; g.filter = 'blur(' + Math.round(0.35 * k) + 'px)';
      g.beginPath(); g.moveTo(X(-6.6), Y(162.5)); g.quadraticCurveTo(X(-6), Y(156), X(0), Y(155.2)); g.quadraticCurveTo(X(6), Y(156), X(6.6), Y(162.5));
      g.quadraticCurveTo(X(3), Y(159.8), X(1.7), Y(161.6)); g.quadraticCurveTo(X(0), Y(162.4), X(-1.7), Y(161.6)); g.quadraticCurveTo(X(-3), Y(159.8), X(-6.6), Y(162.5)); g.fill();
      g.beginPath(); g.ellipse(X(0), Y(162.05), 1.7 * k, 0.32 * k, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
    // tene hafif doku
    for (var i = 0; i < 3000; i++) { g.fillStyle = 'rgba(120,70,55,' + (Math.random() * 0.06).toFixed(3) + ')'; g.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
    // göz açıklıkları (badem): burada maske saydam, arkadaki göz küresi görünür
    g.save(); g.globalCompositeOperation = 'destination-out';
    [-1, 1].forEach(function (sd) {
      var l = X(sd * 1.95), r = X(sd * 4.35);
      g.beginPath(); g.moveTo(l, Y(168.05)); g.quadraticCurveTo(X(sd * 3.1), Y(169.0), r, Y(168.2)); g.quadraticCurveTo(X(sd * 3.15), Y(167.15), l, Y(168.05)); g.fill();
    });
    g.restore();
    // kirpik çizgisini deliğin üstüne yeniden çiz (kenar temiz görünsün)
    [-1, 1].forEach(function (sd) {
      g.save(); g.strokeStyle = male ? 'rgba(40,24,18,0.9)' : 'rgba(25,14,12,0.95)'; g.lineCap = 'round'; g.lineWidth = (male ? 0.13 : 0.2) * k;
      g.beginPath(); g.moveTo(X(sd * 1.95), Y(168.05)); g.quadraticCurveTo(X(sd * 3.1), Y(168.97), X(sd * 4.35), Y(168.2)); g.stroke(); g.restore();
    });
    // kenarlara doğru saydamlık (kafa teniyle birleşsin)
    g.globalCompositeOperation = 'destination-in';
    var gr = g.createRadialGradient(W / 2, H * 0.52, W * 0.36, W / 2, H * 0.52, W * 0.54);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.translate(0, 0); g.scale(1, 1.15); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
    var tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4;
    return tex;
  }
  function browTexture(male) {
    var c = document.createElement('canvas'); c.width = 256; c.height = 64; var g = c.getContext('2d');
    // u: 0 = burun tarafı, 1 = şakak; v yukarı. Kaş: iç uçta kalın, dışa doğru incelen hafif kavis
    function arch(t) { return male ? 38 - 7 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.75) : 40 - 13 * Math.sin(Math.pow(t, 0.85) * Math.PI * 0.85); }
    function thick(t) { return male ? 13 - 6 * t : 8.5 - 4.5 * t; }
    var col = male ? '48,33,24' : '62,43,30';
    g.fillStyle = 'rgba(' + col + ',' + (male ? 0.72 : 0.55) + ')';
    g.beginPath();
    for (var i = 0; i <= 30; i++) { var t = i / 30; g.lineTo(18 + t * 222, arch(t) - thick(t) / 2); }
    for (var j = 30; j >= 0; j--) { var t2 = j / 30; g.lineTo(18 + t2 * 222, arch(t2) + thick(t2) / 2); }
    g.closePath(); g.filter = 'blur(1.5px)'; g.fill(); g.filter = 'none';
    g.lineCap = 'round';
    for (var n = 0; n < (male ? 600 : 300); n++) {
      var t3 = Math.random(), x = 18 + t3 * 222, y = arch(t3) + (Math.random() - 0.5) * thick(t3) * 0.8;
      var ang = -0.35 - t3 * 0.25 + (Math.random() - 0.5) * 0.3;   // tüyler dışa ve hafif yukarı
      var len = 6 + Math.random() * 6;
      g.strokeStyle = 'rgba(' + col + ',' + (0.5 + Math.random() * 0.45).toFixed(2) + ')';
      g.lineWidth = 1.2 + Math.random() * 1.2;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); g.stroke();
    }
    var tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    return tex;
  }
  var irisTex = null;
  function irisTexture() {
    if (irisTex) return irisTex;
    var c = document.createElement('canvas'); c.width = 128; c.height = 64; var g = c.getContext('2d');
    g.fillStyle = '#ece6de'; g.fillRect(0, 0, 128, 64);
    // küre dokusunda ön yüz u=0.75 (rotation.y ile öne çevrilir), iris orada
    // SphereGeometry'de +z (ön) u=0.25'te
    var cx = 32, cy = 32;
    var gr = g.createRadialGradient(cx, cy, 2, cx, cy, 10); gr.addColorStop(0, '#3e5260'); gr.addColorStop(0.6, '#6f8796'); gr.addColorStop(1, '#2a363e');
    g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, 9.5, 10, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0a0c0e'; g.beginPath(); g.ellipse(cx, cy, 3.8, 4, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(cx - 3, cy - 3, 1.4, 0, Math.PI * 2); g.fill();
    irisTex = new THREE.CanvasTexture(c); irisTex.encoding = THREE.sRGBEncoding;
    return irisTex;
  }
  function getFaceData(male) {
    faceCache = faceCache || {};
    var key = male ? 'm' : 'f';
    if (faceCache[key]) return faceCache[key];
    var U = 1.9 / 180.9;
    function P(x, y, z) { return new THREE.Vector3(x * U, (y - 159.9) * U, (z + 1.5) * U); }
    var D = faceDepths(male), NX = D.NX, NY = D.NY;
    // maske geometrisi
    var verts = [], uvs = [], ids = [], map = [];
    for (var j = 0; j <= NY; j++) { map[j] = []; for (var i = 0; i <= NX; i++) {
      var z = D.Z[j][i]; if (z == null || z < 1) { map[j][i] = -1; continue; }
      var x = faceBox.x0 + (faceBox.x1 - faceBox.x0) * i / NX, y = faceBox.y0 + (faceBox.y1 - faceBox.y0) * j / NY;
      var v = P(x, y, z + 0.12 + sculpt(x, y, male));
      map[j][i] = verts.length / 3; verts.push(v.x, v.y, v.z); uvs.push(i / NX, j / NY);
    } }
    for (var j3 = 0; j3 < NY; j3++) for (var i3 = 0; i3 < NX; i3++) {
      var a = map[j3][i3], b = map[j3][i3 + 1], c = map[j3 + 1][i3], d = map[j3 + 1][i3 + 1];
      if (a < 0 || b < 0 || c < 0 || d < 0) continue;
      ids.push(a, b, d, a, d, c);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(ids); geo.computeVertexNormals();
    function raw(x, y) { var i = Math.round((x - faceBox.x0) / (faceBox.x1 - faceBox.x0) * NX), j = Math.round((y - faceBox.y0) / (faceBox.y1 - faceBox.y0) * NY); var z = D.Z[j] && D.Z[j][i]; return z == null ? 11 : z; }
    function surf(x, y) { var i = Math.round((x - faceBox.x0) / (faceBox.x1 - faceBox.x0) * NX), j = Math.round((y - faceBox.y0) / (faceBox.y1 - faceBox.y0) * NY); var z = D.Z[j] && D.Z[j][i]; return (z == null ? 11 : z) + sculpt(x, y, male); }
    // kaş şeridi (yüzeye oturan küçük parça)
    function browGeo(sd) {
      var bv = [], bu = [], bi = [], NXb = 12, NYb = 3, x0 = 1.6, x1 = 5.1, y0 = 169.9, y1 = 171.9;
      for (var j = 0; j <= NYb; j++) for (var i = 0; i <= NXb; i++) {
        var t = i / NXb, x = sd * (x0 + (x1 - x0) * t), y = y0 + (y1 - y0) * j / NYb;
        var v = P(x, y, surf(x, y) + 0.3); bv.push(v.x, v.y, v.z); bu.push(sd > 0 ? t : 1 - t, j / NYb);
      }
      for (var j2 = 0; j2 < NYb; j2++) for (var i2 = 0; i2 < NXb; i2++) { var a = j2 * (NXb + 1) + i2, b = a + 1, c = a + NXb + 1, d = c + 1; if (sd > 0) bi.push(a, b, d, a, d, c); else bi.push(a, d, b, a, c, d); }
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bv, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(bu, 2)); g.setIndex(bi); g.computeVertexNormals();
      return g;
    }
    var data = {
      U: U, P: P, geo: geo, tex: paintFace(male), browTex: browTexture(male),
      brows: [browGeo(-1), browGeo(1)],
      eyeZ: [raw(-3.15, 168.1), raw(3.15, 168.1)]
    };
    faceCache[key] = data;
    return data;
  }
  function buildFace(cHead, male) {
    var D = getFaceData(male), U = D.U, P = D.P;
    var F = new THREE.Group(); F.name = 'yuz'; cHead.add(F);
    var mask = new THREE.Mesh(D.geo, new THREE.MeshStandardMaterial({ map: D.tex, transparent: true, alphaTest: 0.02, roughness: 0.66, metalness: 0, polygonOffset: true, polygonOffsetFactor: -1 }));
    mask.name = 'yuzMaske'; F.add(mask);
    var eyeMat = new THREE.MeshStandardMaterial({ map: irisTexture(), roughness: 0.15, metalness: 0 });
    var lidMat = new THREE.MeshStandardMaterial({ color: COL.skin.clone().multiplyScalar(0.94), roughness: 0.7, metalness: 0 });
    var eyes = [], lids = [], brows = [];
    [-1, 1].forEach(function (sd, n) {
      var R = 1.12, ez = D.eyeZ[n] - R + 0.4;
      var e = new THREE.Mesh(new THREE.SphereGeometry(R * U, 20, 14), eyeMat);
      e.position.copy(P(sd * 3.15, 168.15, ez)); e.rotation.y = 0;   // düz, sakin bakış
      e.userData.baseRot = e.rotation.clone(); F.add(e); eyes.push(e);
      // üst göz kapağı: irisin üstünü hafifçe örter (nötr, sakin bakış)
      var lid = new THREE.Mesh(new THREE.SphereGeometry(R * 1.06 * U, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.44), lidMat);
      lid.position.copy(e.position); lid.rotation.x = 0.1; F.add(lid); lids.push(lid);
      lid.userData.open = 0.44;
      var bm = new THREE.Mesh(D.brows[n], new THREE.MeshStandardMaterial({ map: D.browTex, transparent: true, roughness: 0.95, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
      bm.userData.baseY = bm.position.y; F.add(bm); brows.push(bm);
    });
    F.traverse(function (o) { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    return { group: F, mask: mask, eyes: eyes, lids: lids, brows: brows };
  }

  // Yumuşak gölgelendirme: aynı noktadaki ayrık köşelerin normallerini birleştir (köşeli/yüzey yüzey görünüm kalkar)
  function smoothNormals(g) {
    var pos = g.attributes.position, idx = g.index, n = pos.count, acc = {}, keyOf = [];
    var a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
    for (var i = 0; i < n; i++) keyOf[i] = Math.round(pos.getX(i) * 20) + ',' + Math.round(pos.getY(i) * 20) + ',' + Math.round(pos.getZ(i) * 20);
    var tri = idx ? idx.count : n;
    for (var t = 0; t < tri; t += 3) {
      var i0 = idx ? idx.getX(t) : t, i1 = idx ? idx.getX(t + 1) : t + 1, i2 = idx ? idx.getX(t + 2) : t + 2;
      a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
      e1.subVectors(b, a); e2.subVectors(c, a); e1.cross(e2);   // alanla ağırlıklı
      [i0, i1, i2].forEach(function (k) { var q = acc[keyOf[k]] || (acc[keyOf[k]] = [0, 0, 0]); q[0] += e1.x; q[1] += e1.y; q[2] += e1.z; });
    }
    var nr = new Float32Array(n * 3);
    for (var j = 0; j < n; j++) { var q = acc[keyOf[j]] || [0, 1, 0], L = Math.hypot(q[0], q[1], q[2]) || 1; nr[j * 3] = q[0] / L; nr[j * 3 + 1] = q[1] / L; nr[j * 3 + 2] = q[2] / L; }
    g.setAttribute('normal', new THREE.BufferAttribute(nr, 3));
  }
  S3.FOOT_LIFT = 0.17; S3.CROUCH_MIX = 0.35; S3.CROUCH_T = 0.25;
  // adım hızı oyundaki hıza uysun (ayak kaymasın): yürüyüş = yürüme+koşma karışımı, ikisi ortak faz ile sürülür
  S3.GAIT = { walkMix: 0.4, off: 0.06, walk: 0.46, run: 0.31 };   // walk/run: bir tam adım döngüsü (sn)
  // ---- Mixamo animasyonları (modeller/animasyonlar.json): yürüme, koşma, durma, eğilme ----
  var CLIPS = null;
  function loadClips() {
    try {
      WebPaket.json('./veri/hareket.bin?v=2').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j) return;
        var c = {}; Object.keys(j).forEach(function (k) { try { c[k] = THREE.AnimationClip.parse(j[k]); } catch (e) {} });
        if (c.idle && c.walk) { CLIPS = c; try { window.dispatchEvent(new Event('agentmodelready')); } catch (e) {} }
      }).catch(function () {});
    } catch (e) {}
  }
  loadClips();
  function load() {
    WebPaket.gltf('./veri/ajan.bin?v=1', function (g) {
      tpl = g.scene;
      tpl.traverse(function (o) { if (o.isSkinnedMesh) { try { smoothNormals(o.geometry); } catch (e) {} } });
      // yüz verisini menüdeyken boşta hazırla: oyuna girerken yükleme ekranı takılmasın
      // yükleme ekranı açıksa bekle (o sırada ana iş parçacığını meşgul etmesin)
      function idleFace(male, ms) { setTimeout(function () { var lo = document.getElementById('loading-screen-overlay'); if (lo && lo.style.display === 'flex') { idleFace(male, 1500); return; } try { getFaceData(male); } catch (e) {} }, ms); }
      idleFace(gender() === 'erkek', 800);
      idleFace(gender() !== 'erkek', 2500);
      try { window.dispatchEvent(new Event('agentmodelready')); } catch (e) {}
    }, undefined, function () { tpl = null; });
  }
  load();

  // ---- kemik sürme yardımcıları ----
  var _q = new THREE.Quaternion(), _e = new THREE.Euler();
  function eq(rx, ry, rz, order) { _e.set(rx || 0, ry || 0, rz || 0, order || 'XYZ'); return new THREE.Quaternion().setFromEuler(_e); }

  function createXBotAgent() {
    var proxy = oldCreate();                       // görünmez vekil: hareket kodu + kıyafet parçaları
    var P = proxy.userData.parts;
    var root = THREE.SkeletonUtils ? THREE.SkeletonUtils.clone(tpl) : tpl.clone(true);
    var group = new THREE.Group(); group.name = 'xbotAgent';
    var body = new THREE.Group(); body.add(root); group.add(body);
    var s = HEIGHT / 180.9; root.scale.setScalar(s); root.position.y = FEET_Y;
    root.updateMatrixWorld(true);

    // iki ayrı iskeleti (yüzey + eklem) tek iskelette birleştir
    var surf = null, joints = null;
    root.traverse(function (o) { if (o.isSkinnedMesh) { if (o.name.indexOf('Joints') >= 0) joints = o; else surf = o; } });
    var B = {};
    surf.skeleton.bones.forEach(function (b) { B[b.name.replace('mixamorig', '')] = b; });
    if (joints) {
      var mapped = joints.skeleton.bones.map(function (b) { return B[b.name.replace('mixamorig', '').replace(/_\d+$/, '')] || b; });
      joints.bind(new THREE.Skeleton(mapped, joints.skeleton.boneInverses), joints.bindMatrix);
      paint(joints, true);
    }
    if (gender() === 'erkek') {
      // şablondaki bağlama pozunda (kemikler dinlenmede) hesapla
      var tsurf = null, tjoint = null;
      tpl.traverse(function (o) { if (o.isSkinnedMesh) { if (o.name.indexOf('Joints') >= 0) tjoint = o; else tsurf = o; } });
      tpl.updateMatrixWorld(true);
      surf.geometry = maleGeometry(tsurf);
      if (joints && tjoint) joints.geometry = maleGeometry(tjoint);
    }
    paint(surf, false);

    // dinlenme (T-poz) model-uzayı dönüşleri
    var invRoot = root.getWorldQuaternion(new THREE.Quaternion()).invert();
    var rest = {}, restPos = {};
    Object.keys(B).forEach(function (k) {
      var b = B[k];
      rest[k] = invRoot.clone().multiply(b.getWorldQuaternion(new THREE.Quaternion()));
      restPos[k] = b.position.clone();
    });
    function parentKey(k) { var p = B[k].parent; return p && p.isBone ? p.name.replace('mixamorig', '') : null; }
    var restRoot = new THREE.Quaternion();
    // own: model eksenlerinde (dinlenme çerçevesinde) istenen dönüş -> yerel kuaterniyon
    function setOwn(k, own) {
      var b = B[k]; if (!b) return;
      var pk = parentKey(k), qp = pk ? rest[pk] : restRoot;
      b.quaternion.copy(qp).invert().multiply(own).multiply(rest[k]);
    }
    // kol iniş (T-poz -> kollar aşağı): sağ taraf (-X) için +Z, sol (+X) için -Z
    var DOWN = { L: eq(0, 0, -1.42), R: eq(0, 0, 1.42) };
    var DOWNi = { L: DOWN.L.clone().invert(), R: DOWN.R.clone().invert() };
    // eski ajanda "leftArm" -X tarafında: X Bot'ta Right*
    var SIDES = [{ old: 'leftArm', leg: 'leftLeg', x: 'Right', d: 'R' }, { old: 'rightArm', leg: 'rightLeg', x: 'Left', d: 'L' }];
    var hipsRestY = restPos.Hips.y;
    var unit = 1 / s;   // oyun birimi -> kemik birimi (cm)

    function sync() {
      // kalça: konum (sallanma, eğilme) + dönüş
      var hp = P.hips;
      B.Hips.position.set(restPos.Hips.x + hp.position.x * unit, hipsRestY + (hp.position.y - 0.95) * unit * 1.05, restPos.Hips.z);
      setOwn('Hips', eq(hp.rotation.x, hp.rotation.y, hp.rotation.z));
      setOwn('Spine', new THREE.Quaternion());
      var ch = P.chest;
      setOwn('Spine1', eq(ch.rotation.x * 0.5, ch.rotation.y * 0.5, ch.rotation.z * 0.5));
      setOwn('Spine2', eq(ch.rotation.x * 0.5, ch.rotation.y * 0.5, ch.rotation.z * 0.5));
      setOwn('Neck', new THREE.Quaternion());
      setOwn('Head', eq(P.head.rotation.x, P.head.rotation.y, P.head.rotation.z));
      SIDES.forEach(function (sd) {
        var a = P[sd.old], l = P[sd.leg];
        // kol: önce aşağı indir, sonra vekilin salınımı
        setOwn(sd.x + 'Arm', eq(a.pivot.rotation.x, 0, a.pivot.rotation.z).multiply(DOWN[sd.d]));
        // dirsek: kol aşağı çerçevesinde X ekseni etrafında bük
        setOwn(sd.x + 'ForeArm', DOWNi[sd.d].clone().multiply(eq(a.joint.rotation.x * 0.9, 0, 0)).multiply(DOWN[sd.d]));
        setOwn(sd.x + 'Hand', new THREE.Quaternion());
        setOwn(sd.x + 'UpLeg', eq(l.pivot.rotation.x, 0, l.pivot.rotation.z));
        setOwn(sd.x + 'Leg', eq(l.joint.rotation.x, 0, 0));
        setOwn(sd.x + 'Foot', eq(l.extra ? l.extra.rotation.x : 0, 0, 0));
      });
      if (typeof tailWraps !== 'undefined') tailWraps.forEach(function (o) { o.w.rotation.x = -o.t.rotation.x * 0.45; o.w.rotation.z = -o.t.rotation.z * 0.3; });
    }

    // ---- kıyafet: eski ajandan kapüşon, yaka, atkı, palto etekleri; kemiklere dik ----
    function carrier(k) {
      var c = new THREE.Group();
      c.quaternion.copy(rest[k]).invert();               // eksenler model eksenleriyle hizalı
      c.scale.setScalar(unit);                           // içerik oyun biriminde
      B[k].add(c);
      return c;
    }
    var cHead = carrier('Head'), cHips = carrier('Hips'), cChest = carrier('Spine2');
    var face = buildFace(cHead, gender() === 'erkek');
    var take = function (obj, to, pos) { if (!obj) return; obj.parent && obj.parent.remove(obj); if (pos) obj.position.copy(pos); to.add(obj); };
    // kapüşon parçaları: eski "head" grubundaki yüz dışındaki her şey
    var headKids = P.head.children.slice();
    headKids.forEach(function (o) {
      var isHood = o.material && (o.material.side === THREE.BackSide || (o.geometry && o.geometry.type === 'SphereGeometry' && o.geometry.parameters.phiLength > 4)) ;
      var isPeak = o.geometry && o.geometry.type === 'ConeGeometry' && o.position.y > 0.2;
      var isDrape = o.position.z < -0.05 && o.position.y < 0;
      if (isHood || isPeak || isDrape) take(o, cHead, new THREE.Vector3(o.position.x, o.position.y + 0.075, o.position.z - 0.01));
    });
    // gövde: yaka, atkı, ışıklı sırt çekirdeği ve fener
    P.chest.children.slice().forEach(function (o) {
      var g = o.geometry, t = g && g.type;
      var collar = t === 'CylinderGeometry' && g.parameters.openEnded && g.parameters.height < 0.2;
      var scarf = t === 'TorusGeometry';
      if (collar || scarf) take(o, cChest, new THREE.Vector3(o.position.x, o.position.y - (scarf ? 0.5 : 0.47), o.position.z + (scarf ? -0.02 : -0.01)));
      if (o === P.coreMesh) take(o, cChest, new THREE.Vector3(0, 0.0, -0.14));
      if (o === P.visorLight || (P.visorLight && o === P.visorLight.target)) take(o, cChest, new THREE.Vector3(o.position.x, o.position.y - 0.25, o.position.z));
    });
    // palto etekleri: kalçaya
    // her etek bir sarmalayıcıya girer: eski koddaki savrulma X Bot'ta fazla geliyor, %45'ini geri al
    var tailWraps = [P.tails.left, P.tails.right].map(function (t) {
      var w = new THREE.Group(); w.position.set(0, 0.02, 0); cHips.add(w);
      take(t, w, new THREE.Vector3(0, 0, 0)); t.scale.set(0.84, 1.0, 0.92);
      return { w: w, t: t };
    });
    // kemer
    P.hips.children.slice().forEach(function (o) {
      var g = o.geometry;
      if (g && g.type === 'CylinderGeometry' && !g.parameters.openEnded && g.parameters.height < 0.08) take(o, cHips, new THREE.Vector3(0, 0.1, 0));
    });
    if (P.coreLight) take(P.coreLight, cChest, new THREE.Vector3(0, 0, -0.2));

    proxy.visible = false;            // vekilin kalan gövdesi görünmez
    group.add(proxy);
    group.userData.parts = P;         // eğilme pozu vekil üzerinde çalışır
    group.userData.xbot = true;
    group.userData.gender = gender();
    group.userData.face = face;     // { eyes, brows, nose, shell } — minnak detaylar için
    group.userData.syncBones = sync;
    group.userData.animate = function (dt, isMoving, speedScale) {
      proxy.userData.animate(dt, isMoving, speedScale);
      group.userData.walkPhase = proxy.userData.walkPhase;
      sync();
    };
    sync();
    if (CLIPS) {
      // gerçek animasyonlar: kemikleri karıştırıcı sürer, vekil sadece etek/kıyafet salınımı için çalışır
      var mixer = new THREE.AnimationMixer(root), acts = {}, cur = null, wts = {};
      Object.keys(CLIPS).forEach(function (k) { acts[k] = mixer.clipAction(CLIPS[k]); });
      // eğilip bekleme: çok alçak olan "Crouching Idle", eğilerek yürümenin sabit bir karesiyle karıştırılır (nefes hareketi kalır)
      if (acts.crouchWalk) acts.hold = mixer.clipAction(CLIPS.crouchWalk.clone());
      var TS = { idle: 1, walk: 1.25, run: 1.05, crouchWalk: 2.05, crouchIdle: 1, hold: 0, sneakL: 1.75, sneakR: 1.75, coverL: 1.9, coverR: 1.9, coverIdle: 1, coverLow: 1, toCrouch: 1.7, toStand: 3.4, idle2: 1 };
      if (acts.run) { TS.walk = 0; TS.run = 0; }
      var gait = 0;
      var MIX = { idle: { idle: 1 }, walk: acts.run ? { walk: S3.GAIT.walkMix, run: 1 - S3.GAIT.walkMix } : { walk: 1 }, run: acts.run ? { run: 1 } : { walk: 1 }, crouchWalk: acts.crouchWalk ? { crouchWalk: 1 } : { walk: 1 }, crouchIdle: acts.hold ? (acts.crouchIdle ? { hold: 1 - S3.CROUCH_MIX, crouchIdle: S3.CROUCH_MIX } : { hold: 1 }) : { idle: 1 } };
      ['sneakL', 'sneakR', 'coverL', 'coverR', 'coverIdle', 'coverLow', 'toCrouch', 'toStand', 'idle2'].forEach(function (k) { var m = {}; m[acts[k] ? k : 'idle'] = 1; MIX[k] = m; });
      Object.keys(acts).forEach(function (k) { var a = acts[k]; a.enabled = true; a.play(); a.setEffectiveTimeScale(TS[k]); a.setEffectiveWeight(0); wts[k] = 0; });
      if (acts.hold) acts.hold.time = CLIPS.crouchWalk.duration * S3.CROUCH_T;
      var go = function (k) { if (cur !== k) { Object.keys(MIX[k]).forEach(function (n) { if (wts[n] < 0.02 && n !== 'hold' && TS[n]) acts[n].time = 0; }); cur = k; } };
      var weigh = function (dt) {
        var M = MIX[cur], sum = 0, f = Math.min(1, dt * 11);
        for (var n in wts) { wts[n] += ((M[n] || 0) - wts[n]) * f; if (wts[n] < 0.002) wts[n] = 0; sum += wts[n]; }
        for (n in wts) acts[n].setEffectiveWeight(wts[n] / (sum || 1));
      };
      root.position.y += S3.FOOT_LIFT;   // ayak tabanı zemin karosunun üstüne otursun
      group.userData.crouch = 0;
      var wasCr = false, trans = null, idleT = 0;
      // pose: oyunun istediği özel duruşlar. hack 0..1, take/vault/cap 0..1 ilerleme (yoksa -1), cover {v,low}, look {yaw,pitch}, alarm 0..1
      group.userData.pose = { hack: 0, take: -1, vault: -1, cap: -1, cover: null, look: null, alarm: 0 };
      var hk = 0, tw = new THREE.Quaternion();
      function ov(k, q, w) { var b = B[k]; if (!b || w <= 0.001) return; tw.copy(b.quaternion); setOwn(k, q); var t = b.quaternion.clone(); b.quaternion.copy(tw).slerp(t, Math.min(1, w)); }
      function arm(sd, rx, rz, el, w) { ov(sd.x + 'Arm', eq(rx, 0, rz).multiply(DOWN[sd.d]), w); ov(sd.x + 'ForeArm', DOWNi[sd.d].clone().multiply(eq(el, 0, 0)).multiply(DOWN[sd.d]), w); }
      function leg(sd, rx, kn, w) { ov(sd.x + 'UpLeg', eq(rx, 0, 0), w); ov(sd.x + 'Leg', eq(kn, 0, 0), w); }
      var RS = SIDES[0], LS = SIDES[1], clock = Math.random() * 20;
      function bell(p) { return p < 0 ? 0 : Math.sin(Math.min(1, p) * Math.PI); }
      function ease(p, a, b) { p = Math.max(0, Math.min(1, (p - a) / (b - a))); return p * p * (3 - 2 * p); }
      function overlays(dt) {
        var X = group.userData.pose; clock += dt;
        hk += ((X.hack ? 1 : 0) - hk) * Math.min(1, dt * 9);
        if (hk > 0.01) {   // jeneratör tamiri: iki el panelde, parmaklar tuşluyor, baş aşağıda
          var a = Math.sin(clock * 11) * 0.09, b2 = Math.sin(clock * 13 + 1.4) * 0.09;
          arm(RS, -0.72 + a, 0.12, -0.78 + b2, hk); arm(LS, -0.78 + b2, -0.12, -0.7 + a, hk);
          ov('Spine1', eq(0.16, Math.sin(clock * 1.7) * 0.05, 0), hk); ov('Head', eq(0.26, Math.sin(clock * 1.1) * 0.14, 0), hk);
        }
        if (X.take >= 0) {   // arkadan etkisiz bırakma: sol el tutar, sağ el yukarı kalkıp iner
          var p = X.take, w = ease(p, 0, 0.18) * (1 - ease(p, 0.78, 1)), up = ease(p, 0.05, 0.32), dn = ease(p, 0.34, 0.5);
          arm(LS, -1.25, -0.35, -0.55, w); arm(RS, -2.5 * up + 1.75 * dn, 0.1, -1.1 * up + 0.55 * dn, w);
          ov('Spine1', eq(-0.18 * up + 0.52 * dn, 0.35 * up - 0.5 * dn, 0), w); ov('Head', eq(0.2, 0, 0), w); leg(LS, -0.62, 0.55, w * 0.9); leg(RS, 0.28, 0.4, w * 0.9);
        }
        if (X.vault >= 0) {   // kasanın üstünden kayma: bacaklar toplanır, bir el kasaya dayanır
          var v = bell(X.vault); leg(RS, -1.35, 1.25, v); leg(LS, -0.95, 0.5, v); arm(RS, 0.75, 0.55, -0.15, v); arm(LS, -0.9, -0.7, -0.6, v); ov('Spine1', eq(-0.22, 0, 0.12), v); ov('Head', eq(0.12, 0, 0), v);
        }
        if (X.cap >= 0) {   // yakalanma: irkilir, dizlerinin üstüne çöker, eller havada
          var c = ease(X.cap, 0, 0.75), sh = Math.sin(clock * 22) * 0.03 * (1 - c * 0.6);
          leg(RS, -0.55, 1.95, c); leg(LS, -0.4, 1.85, c); arm(RS, -2.25 + sh, 0.38, -1.05, c); arm(LS, -2.2 - sh, -0.38, -1.1, c); ov('Spine1', eq(-0.06 + sh, 0, 0), c); ov('Head', eq(-0.12, sh * 2, 0), c);
          B.Hips.position.y -= c * 40;
        }
      }
      // canlılık: göz kırpma, bakışlar, kaşlar, etrafı süzme
      var bl = 2, blk = 0, gz = { x: 0, y: 0, tx: 0, ty: 0, t: 1 }, hy = 0, hp2 = 0, br = 0;
      function life(dt, moving, sp) {
        var X = group.userData.pose, F = face; bl -= dt; if (bl <= 0) { blk = 0.16; bl = 1.8 + Math.random() * 3.6; if (Math.random() < 0.18) bl = 0.28; }
        blk = Math.max(0, blk - dt); var close = blk > 0 ? Math.sin((1 - blk / 0.16) * Math.PI) : 0;
        gz.t -= dt; if (gz.t <= 0) { gz.t = 0.7 + Math.random() * 2.4; gz.tx = (Math.random() - 0.5) * (moving ? 0.3 : 0.75); gz.ty = (Math.random() - 0.5) * 0.24; }
        var L = X.look, wy = L ? Math.max(-1.05, Math.min(1.05, L.yaw)) : (moving ? 0 : gz.tx * 0.7), wp = L ? L.pitch || 0 : 0;
        hy += (wy - hy) * Math.min(1, dt * 4.5); hp2 += (wp - hp2) * Math.min(1, dt * 4.5);
        if (!X.cover && X.cap < 0 && X.take < 0 && hk < 0.3) { B.Neck.quaternion.multiply(eq(hp2 * 0.4, hy * 0.35, 0)); B.Head.quaternion.multiply(eq(hp2 * 0.6, hy * 0.5, 0)); }
        gz.x += ((L ? wy * 0.35 : gz.tx) - gz.x) * Math.min(1, dt * 16); gz.y += (gz.ty - gz.y) * Math.min(1, dt * 16);
        br += (((X.alarm || 0) > 0.5 ? 1 : 0) - br) * Math.min(1, dt * 6);
        if (F && F.eyes) { F.eyes.forEach(function (e) { e.rotation.y = gz.x * 0.55; e.rotation.x = -gz.y * 0.6; }); F.lids.forEach(function (l) { l.rotation.x = 0.1 + close * 1.15 - br * 0.12; }); F.brows.forEach(function (b, i) { b.position.y = b.userData.baseY + br * 0.012 - close * 0.003; b.rotation.z = (i ? 1 : -1) * br * 0.004; }); }
      }
      // palto: yaylı savrulma (hızlanma, dönüş ve adım ritmi)
      var ct = [{ x: 0, vx: 0, z: 0, vz: 0 }, { x: 0, vx: 0, z: 0, vz: 0 }], lastYaw = null, lp = new THREE.Vector3(), lastSp = 0;
      function coat(dt, moving, sp) {
        if (dt <= 0) return; dt = Math.min(dt, 0.05);
        var par = group.parent, yaw = par ? par.rotation.y : 0, dy = lastYaw === null ? 0 : Math.atan2(Math.sin(yaw - lastYaw), Math.cos(yaw - lastYaw)) / dt; lastYaw = yaw;
        var spd = moving ? (sp > 1.3 ? 1 : 0.5) : 0, acc = (spd - lastSp) / dt; lastSp = spd; dy = Math.max(-7, Math.min(7, dy)); acc = Math.max(-8, Math.min(8, acc));
        var low = group.userData.crouch > 0.5 || group.userData.pose.cover && group.userData.pose.cover.low;
        tailWraps.forEach(function (o, i) {
          var c = ct[i], s = i ? 1 : -1, ph = gait * Math.PI * 2 + (i ? Math.PI : 0);
          var tx = spd * 0.34 + Math.sin(ph) * 0.13 * spd + acc * 0.02 + (low ? -0.16 : 0) + (moving ? 0 : Math.sin(clock * 1.3 + i) * 0.015), tz = -dy * 0.045 + s * spd * 0.05 + (moving ? Math.cos(ph) * 0.05 * spd : 0);
          c.vx += ((tx - c.x) * 90 - c.vx * 11) * dt; c.x += c.vx * dt; c.vz += ((tz - c.z) * 80 - c.vz * 9) * dt; c.z += c.vz * dt;
          c.x = Math.max(-0.35, Math.min(0.75, c.x)); c.z = Math.max(-0.4, Math.min(0.4, c.z));
          o.w.rotation.x = c.x - o.t.rotation.x; o.w.rotation.z = c.z - o.t.rotation.z;
        });
      }
      group.userData.mixer = mixer;
      group.userData.syncBones = function () {};
      group.userData.animate = function (dt, isMoving, speedScale) {
        proxy.userData.animate(dt, isMoving, speedScale);     // etek ve kıyafet salınımı vekilden gelir
        group.userData.walkPhase = proxy.userData.walkPhase;
        var cr = group.userData.crouch > 0.5;
        var X = group.userData.pose, st;
        if (X.cover) st = X.cover.low ? (X.cover.v ? (X.cover.v < 0 ? 'sneakL' : 'sneakR') : 'coverLow') : (X.cover.v ? (X.cover.v < 0 ? 'coverL' : 'coverR') : 'coverIdle');
        else st = cr ? (isMoving ? 'crouchWalk' : 'crouchIdle') : (isMoving ? (speedScale > 1.3 ? 'run' : 'walk') : 'idle');
        // eğilme / kalkma geçişi (dururken): Mixamo geçiş animasyonunun hızlı bir parçası
        if (cr !== wasCr) { trans = !isMoving && !X.cover && acts.toCrouch && acts.toStand ? { k: cr ? 'toCrouch' : 'toStand', t: cr ? 0.26 : 0.42 } : null; if (trans) acts[trans.k].time = cr ? 0.05 : 0.18; wasCr = cr; }
        if (trans) { trans.t -= dt || 0; if (trans.t <= 0 || isMoving || X.cover) trans = null; else st = trans.k; }
        // uzun süre durunca ara sıra başka bir duruşa geçer
        if (st === 'idle' && acts.idle2) { idleT += dt || 0; if (idleT > 9) st = 'idle2'; if (idleT > 18.5) idleT = 0; } else if (st !== 'idle2') idleT = 0;
        go(st);
        if (acts.run) {
          var G = S3.GAIT, fr = function (x) { return x - Math.floor(x); };
          if (isMoving && !cr && !X.cover) gait = fr(gait + (dt || 0) / (cur === 'run' ? G.run : G.walk));
          acts.walk.time = gait * CLIPS.walk.duration; acts.run.time = fr(gait + G.off) * CLIPS.run.duration;
        }
        weigh(dt || 0); mixer.update(dt || 0);
        overlays(dt || 0, isMoving); life(dt || 0, isMoving, speedScale); coat(dt || 0, isMoving, speedScale);
      };
      go('idle'); weigh(1); mixer.update(0);
    }
    return group;
  }

  S3.createPlayerMesh = function () {
    if (!tpl) return oldCreate();
    try { return createXBotAgent(); } catch (e) { console.warn('X Bot ajan kurulamadı:', e); return oldCreate(); }
  };
  S3.agentModelReady = function () { return !!tpl; };
  S3.agentHasClips = function () { return !!CLIPS; };
  S3.agentGender = gender;
  S3._maleGeometry = maleGeometry; S3._tpl = function () { return tpl; };

  // eğilme pozu vekil parçalarına uygulandıktan sonra kemikleri yeniden eşitle
  function wrapCrouch() {
    var GE = window.GameExtras;
    if (!GE || !GE.applyCrouchPose || GE.applyCrouchPose._xbot) return;
    var orig = GE.applyCrouchPose;
    GE.applyCrouchPose = function (model, amount) { if (model && model.userData.mixer) { model.userData.crouch = amount; return; } orig(model, amount); if (model && model.userData.syncBones) model.userData.syncBones(); };
    GE.applyCrouchPose._xbot = true;
  }
  wrapCrouch();
  window.addEventListener('load', wrapCrouch);
})();
