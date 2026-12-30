// GHOST-WRITER — elle modellenmiş nesneler (jeneratör, fan, kapılar, sandık, kamera, keşif dronları, lazer, kart, çip)
// Her modelin sabit parçaları tek geometride birleştirilir: çok detay, az çizim çağrısı. Harici dosya/lisans yok.
(function (W) {
  'use strict';
  var T = W.THREE, S3 = W.Space3DUpgrade;
  if (!T || !S3) return;
  var PI = Math.PI;
  function lin(h) { return new T.Color(h).convertSRGBToLinear(); }
  // palet
  var C = { gun: 0x59636f, dark: 0x2b323b, black: 0x15191f, light: 0x9aa7b5, white: 0xc9d2da, yellow: 0xe0a31a, orange: 0xd9671f, copper: 0xb0703a, rubber: 0x1b1d21, teal: 0x2f6f7c, olive: 0x5d6650, red: 0x9c2b2b, gold: 0xd9b04a, pcb: 0x0f5a4a };

  // ---- ortak yıpranma dokusu ----
  function wearTex() {
    var n = 256, c = document.createElement('canvas'); c.width = c.height = n;
    var g = c.getContext('2d'), s = 7, R = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    g.fillStyle = '#e6e6e6'; g.fillRect(0, 0, n, n);
    for (var i = 0; i < 90; i++) { var r = 8 + R() * 34, x = R() * n, y = R() * n, gr = g.createRadialGradient(x, y, 0, x, y, r), a = 0.05 + R() * 0.1; gr.addColorStop(0, (R() < 0.6 ? 'rgba(60,60,64,' : 'rgba(255,255,255,') + a + ')'); gr.addColorStop(1, 'rgba(128,128,128,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (i = 0; i < 120; i++) { g.strokeStyle = (R() < 0.55 ? 'rgba(255,255,255,' : 'rgba(40,40,44,') + (0.08 + R() * 0.22) + ')'; g.lineWidth = 0.5 + R(); x = R() * n; y = R() * n; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 50, y + (R() - 0.5) * 18); g.stroke(); }
    var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = 4; t.userData = { keep: true }; return t;
  }
  var _metal = null;
  function metal() {
    if (!_metal) { var w = wearTex(); _metal = new T.MeshStandardMaterial({ vertexColors: true, map: w, bumpMap: w, bumpScale: 0.004, metalness: 0.5, roughness: 0.48, envMapIntensity: 0.55 }); _metal.userData.keep = true; }
    return _metal;
  }
  function glow(hex, k) { return new T.MeshStandardMaterial({ color: lin(hex).multiplyScalar(0.12), emissive: lin(hex), emissiveIntensity: k || 1.5, metalness: 0.2, roughness: 0.4 }); }

  // ---- geometri yardımcıları ----
  // pahlı kutu (kenarları kırık): düz kutudan çok daha "gerçek" ışık alır
  function cbox(w, h, d, c) {
    var X = w / 2, Y = h / 2, Z = d / 2; c = Math.min(c === undefined ? 0.02 : c, X * 0.9, Y * 0.9, Z * 0.9);
    var P = [], A = function (i, sx, sy, sz) { return [sx * (i === 0 ? X : X - c), sy * (i === 1 ? Y : Y - c), sz * (i === 2 ? Z : Z - c)]; };
    function tri(a, b, q) {
      var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = q[0] - a[0], vy = q[1] - a[1], vz = q[2] - a[2];
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nx * (a[0] + b[0] + q[0]) + ny * (a[1] + b[1] + q[1]) + nz * (a[2] + b[2] + q[2]) < 0) P.push.apply(P, a.concat(q, b)); else P.push.apply(P, a.concat(b, q));
    }
    function quad(a, b, q, e) { tri(a, b, q); tri(a, q, e); }
    [-1, 1].forEach(function (s) {
      quad(A(0, s, -1, -1), A(0, s, 1, -1), A(0, s, 1, 1), A(0, s, -1, 1));
      quad(A(1, -1, s, -1), A(1, 1, s, -1), A(1, 1, s, 1), A(1, -1, s, 1));
      quad(A(2, -1, -1, s), A(2, 1, -1, s), A(2, 1, 1, s), A(2, -1, 1, s));
      [-1, 1].forEach(function (t) {
        quad(A(0, s, t, -1), A(0, s, t, 1), A(1, s, t, 1), A(1, s, t, -1));
        quad(A(1, -1, s, t), A(1, 1, s, t), A(2, 1, s, t), A(2, -1, s, t));
        quad(A(0, s, -1, t), A(0, s, 1, t), A(2, s, 1, t), A(2, s, -1, t));
        [-1, 1].forEach(function (u) { tri(A(0, s, t, u), A(1, s, t, u), A(2, s, t, u)); });
      });
    });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
  }
  function cyl(r1, r2, h, n, open) { return new T.CylinderGeometry(r1, r2, h, n || 18, 1, !!open); }
  function tor(R, r, a, b, arc) { return new T.TorusGeometry(R, r, a || 8, b || 28, arc || PI * 2); }
  function sph(r, a, b) { return new T.SphereGeometry(r, a || 16, b || 12); }
  function prism(pts, d) { var s = new T.Shape(); pts.forEach(function (p, i) { if (i) s.lineTo(p[0], p[1]); else s.moveTo(p[0], p[1]); }); s.closePath(); var g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; }
  function pipe(pts, r) { return new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); })), Math.max(8, pts.length * 5), r, 7, false); }

  // parça toplayıcı: add(...) ile dizilir, bake() ile tek geometri olur
  function Kit() { this.p = []; }
  Kit.prototype.add = function (geo, col, x, y, z, rx, ry, rz, sx, sy, sz) {
    var m = new T.Matrix4().compose(new T.Vector3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0)), new T.Vector3(sx || 1, sy || sx || 1, sz || sx || 1));
    this.p.push([geo, lin(col === undefined ? 0xffffff : col), m]); return this;
  };
  Kit.prototype.bake = function () {
    var pos = [], nor = [], col = [], uv = [], v = new T.Vector3(), n = new T.Vector3(), nm = new T.Matrix3(), lo = 1e9, hi = -1e9;
    this.p.forEach(function (q) {
      var g = q[0].index ? q[0].toNonIndexed() : q[0], P = g.attributes.position, N = g.attributes.normal; nm.getNormalMatrix(q[2]);
      for (var i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(q[2]); n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
        pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z);
        var k = n.y < -0.5 ? 0.55 : (n.y > 0.7 ? 1.1 : 1);   // alt yüzler koyu, üstler hafif açık
        col.push(q[1].r * k, q[1].g * k, q[1].b * k);
        var ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
        if (ay >= ax && ay >= az) uv.push(v.x * 1.3, v.z * 1.3); else if (ax >= az) uv.push(v.z * 1.3, v.y * 1.3); else uv.push(v.x * 1.3, v.y * 1.3);
        if (v.y < lo) lo = v.y; if (v.y > hi) hi = v.y;
      }
    });
    // yere yakın kısımlar kirli/koyu
    var H = Math.max(1e-3, hi - lo); for (var j = 0; j < pos.length / 3; j++) { var f = 0.62 + 0.38 * Math.min(1, (pos[j * 3 + 1] - lo) / (H * 0.45)); col[j * 3] *= f; col[j * 3 + 1] *= f; col[j * 3 + 2] *= f; }
    var o = new T.BufferGeometry();
    o.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); o.setAttribute('color', new T.Float32BufferAttribute(col, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    o.userData.keep = true; return o;
  };
  var cache = {};
  // f(m, g): m = metal parçalar, g = parlak parçalar
  function model(name, f) { if (!cache[name]) { var m = new Kit(), g = new Kit(); f(m, g); cache[name] = { m: m.p.length ? m.bake() : null, g: g.p.length ? g.bake() : null }; } return cache[name]; }
  function mesh(geo, mat) { var o = new T.Mesh(geo, mat || metal()); o.castShadow = o.receiveShadow = true; return o; }
  function hazard(k, x0, x1, y, z, h, n) { for (var i = 0; i < n; i++) { var w = (x1 - x0) / n, x = x0 + w * i; k.add(prism([[0, 0], [w * 0.5, 0], [w * 0.5 + h * 0.7, h], [h * 0.7, h]], 0.006), C.yellow, x, y, z); } }

  // ================= JENERATÖR / TERMİNAL =================
  function upgradeTerminal(group) {
    var base = group.children[0], screen = group.children[1], light = group.children[2], frame = group.children[3];
    group.remove(base); group.remove(frame);
    var M = model('gen', function (m, g) {
      m.add(cbox(0.98, 0.12, 0.54, 0.03), C.dark, 0, 0.06, 0);
      hazard(m, -0.44, 0.38, 0.03, 0.272, 0.06, 7);
      m.add(cbox(0.92, 0.5, 0.36, 0.03), C.gun, 0, 0.37, -0.06);
      m.add(cbox(0.56, 0.86, 0.26, 0.035), C.gun, 0.18, 0.98, -0.12);          // ekran dolabı
      m.add(cbox(0.6, 0.06, 0.3, 0.02), C.light, 0.18, 1.42, -0.12);
      // ekran çerçevesi
      m.add(cbox(0.56, 0.05, 0.07, 0.012), C.dark, 0.18, 1.29, 0.045); m.add(cbox(0.56, 0.05, 0.07, 0.012), C.dark, 0.18, 0.83, 0.045);
      m.add(cbox(0.05, 0.5, 0.07, 0.012), C.dark, -0.075, 1.06, 0.045); m.add(cbox(0.05, 0.5, 0.07, 0.012), C.dark, 0.435, 1.06, 0.045);
      // eğik klavye tablası
      m.add(prism([[0, 0], [0.24, 0], [0.24, 0.05], [0, 0.16]], 0.54), C.light, 0.18, 0.6, 0.06, 0, -PI / 2, 0);
      for (var r = 0; r < 3; r++) for (var c = 0; c < 8; c++) m.add(cbox(0.045, 0.012, 0.04, 0.004), (r + c) % 7 === 0 ? C.orange : C.black, -0.02 + c * 0.057, 0.752 - r * 0.027, 0.115 + r * 0.058, 0.43);
      // ön kapaklar, havalandırma
      m.add(cbox(0.4, 0.34, 0.03, 0.012), C.dark, 0.2, 0.36, 0.125); for (var i = 0; i < 5; i++) m.add(cbox(0.32, 0.022, 0.03, 0.006), C.light, 0.2, 0.25 + i * 0.055, 0.142, 0.5);
      // enerji çekirdeği yuvası (sol)
      m.add(cyl(0.2, 0.22, 0.1, 20), C.dark, -0.29, 0.67, -0.03); m.add(cyl(0.2, 0.17, 0.12, 20), C.dark, -0.29, 1.36, -0.03); m.add(cyl(0.1, 0.15, 0.06, 16), C.light, -0.29, 1.45, -0.03);
      for (i = 0; i < 6; i++) { var a = i / 6 * PI * 2 + 0.3; m.add(cyl(0.013, 0.013, 0.66, 7), C.light, -0.29 + Math.cos(a) * 0.165, 1.01, -0.03 + Math.sin(a) * 0.165); }
      [0.8, 1.01, 1.22].forEach(function (y) { m.add(tor(0.165, 0.016, 7, 24), C.copper, -0.29, y, -0.03, PI / 2); });
      // borular ve kablolar
      m.add(pipe([[-0.29, 1.47, -0.03], [-0.27, 1.56, -0.08], [-0.08, 1.57, -0.14], [0.06, 1.44, -0.14]], 0.026), C.copper);
      m.add(pipe([[-0.42, 0.55, 0.12], [-0.44, 0.38, 0.19], [-0.34, 0.2, 0.2], [-0.18, 0.13, 0.17]], 0.022), C.rubber); m.add(pipe([[-0.34, 0.55, 0.12], [-0.32, 0.36, 0.2], [-0.2, 0.24, 0.19], [-0.05, 0.13, 0.17]], 0.018), C.orange);
      m.add(cbox(0.2, 0.12, 0.05, 0.015), C.light, -0.33, 0.53, 0.12);
      [[-0.43, 0.13], [0.43, 0.13]].forEach(function (q) { m.add(cyl(0.022, 0.022, 0.03, 6), C.light, q[0], 0.13, q[1] + 0.08); });
      g.add(cyl(0.085, 0.085, 0.6, 16), 0xffffff, -0.29, 1.01, -0.03);
      g.add(cbox(0.03, 0.03, 0.015, 0.004), 0xffffff, 0.36, 0.565, 0.13); g.add(cbox(0.52, 0.014, 0.012, 0.003), 0xffffff, 0.18, 1.375, 0.012);
    });
    var gm = glow(0x25c9ff, 1.25);
    group.add(mesh(M.m), mesh(M.g, gm));
    screen.scale.set(0.76, 0.68, 1); screen.position.set(0.18, 1.06, 0.05); light.position.set(0.05, 1, 0.5);
    var orig = group.userData.setHacked, upd = group.userData.update;
    group.userData.setHacked = function (v) { orig(v); if (screen.material.map) { screen.material.map.encoding = T.sRGBEncoding; screen.material.map.needsUpdate = true; } gm.emissive.copy(lin(v ? 0x25ff8a : 0x25c9ff)); gm.color.copy(gm.emissive).multiplyScalar(0.12); };
    group.userData.update = function (dt) { upd(dt); var h = group.userData.hacked, t = performance.now() * 0.001; gm.emissiveIntensity = h ? 1.5 + Math.sin(t * 5) * 0.2 : 0.75 + Math.sin(t * 2.2) * 0.25 + (Math.random() < 0.03 ? -0.45 : 0); };   // bozukken titrer, tamir edilince dolu yanar
    return group;
  }

  // ================= FAN KAPISI =================
  function upgradeFan(group) {
    var body = group.children[0], ring = body.children[0], hub = body.children[1], blades = body.children[2];
    var Y = 1.2;
    var M = model('fan', function (m) {
      // köşeleri dolu, ortası yuvarlak boş kare gövde
      var s = new T.Shape(), a = 0.76, i; s.moveTo(-a, -a); s.lineTo(a, -a); s.lineTo(a, a); s.lineTo(-a, a); s.closePath();
      var h = new T.Path(); h.absarc(0, 0, 0.66, 0, PI * 2, true); s.holes.push(h);
      var fr = new T.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 28 }); fr.translate(0, 0, -0.12);
      m.add(fr, C.gun, 0, Y, 0);
      [-1, 1].forEach(function (z) {
        m.add(tor(0.67, 0.035, 8, 36), C.light, 0, Y, z * 0.14);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { m.add(cyl(0.035, 0.035, 0.04, 6), C.light, q[0] * 0.67, Y + q[1] * 0.67, z * 0.15, PI / 2); });
        // koruma kafesi: ince halkalar + kollar
        m.add(tor(0.46, 0.011, 6, 30), C.light, 0, Y, z * 0.17); m.add(tor(0.27, 0.011, 6, 24), C.light, 0, Y, z * 0.17);
        for (i = 0; i < 4; i++) { var t = i / 4 * PI + PI / 4; m.add(cbox(1.32, 0.03, 0.022, 0.006), C.dark, 0, Y, z * 0.165, 0, 0, t); }
        hazard(m, -0.7, 0.62, Y - 0.755, z * 0.145, 0.065, 9);
      });
      m.add(cbox(1.52, 0.4, 0.26, 0.03), C.dark, 0, Y - 0.98, 0);
      for (i = 0; i < 6; i++) m.add(cbox(0.14, 0.2, 0.28, 0.02), C.gun, -0.6 + i * 0.24, Y - 0.98, 0);
      m.add(cyl(0.15, 0.15, 0.3, 18), C.dark, 0, Y, 0, PI / 2);
    });
    var B = model('fanB', function (m) {
      for (var i = 0; i < 7; i++) {
        var g = new T.BoxGeometry(0.48, 0.2, 0.022, 5, 1, 1), P = g.attributes.position;
        for (var k = 0; k < P.count; k++) { var u = (P.getX(k) + 0.24) / 0.48, tw = 0.75 - u * 0.4, y = P.getY(k) * (0.75 + u * 0.45), z = P.getZ(k); P.setXYZ(k, P.getX(k) + 0.38, y * Math.cos(tw) - z * Math.sin(tw) + u * u * 0.05, y * Math.sin(tw) + z * Math.cos(tw)); }
        g.computeVertexNormals(); m.add(g, i ? C.light : C.yellow, 0, 0, 0, 0, 0, i / 7 * PI * 2);
      }
      m.add(cyl(0.17, 0.17, 0.1, 18), C.gun, 0, 0, 0, PI / 2);
    });
    var F = model('fanS', function (m) {   // yerinde kalan yan raylar + yerdeki yuva
      [-1, 1].forEach(function (s) { m.add(cbox(0.06, 2.1, 0.34, 0.015), C.dark, s * 0.815, 1.05, 0); m.add(cbox(0.03, 2.0, 0.08, 0.008), C.yellow, s * 0.79, 1.05, 0.14); m.add(cbox(0.03, 2.0, 0.08, 0.008), C.yellow, s * 0.79, 1.05, -0.14); });
      [-1, 1].forEach(function (z) { m.add(cbox(1.6, 0.03, 0.05, 0.008), C.yellow, 0, 0.09, z * 0.19); }); m.add(cbox(1.58, 0.02, 0.32, 0.005), C.black, 0, 0.084, 0);
    });
    body.remove(ring); while (blades.children.length) blades.remove(blades.children[0]);
    hub.geometry = cyl(0.1, 0.12, 0.42, 18); hub.position.y = Y;
    blades.add(mesh(B.m)); body.add(mesh(M.m)); group.add(mesh(F.m));
    return group;
  }

  // ================= ÇIKIŞ KAPISI =================
  function upgradeExit(group, H) {
    var ch = group.children.slice(), doorL = ch[6], doorR = ch[7], neon = ch[3].material;
    ch.slice(0, 6).forEach(function (o) { group.remove(o); });
    var dh = H - 0.25;
    var M = model('exit' + H, function (m, g) {
      [-1, 1].forEach(function (s) {
        m.add(cbox(0.24, H, 0.44, 0.04), C.gun, s * 0.58, H / 2, 0); m.add(cbox(0.3, 0.22, 0.5, 0.04), C.dark, s * 0.58, 0.11, 0); m.add(cbox(0.28, 0.12, 0.48, 0.03), C.dark, s * 0.58, H * 0.56, 0);
        for (var i = 0; i < 4; i++) m.add(cbox(0.14, 0.03, 0.02, 0.006), C.light, s * 0.6, H * 0.64 + i * 0.07, 0.222);
        m.add(cyl(0.025, 0.025, H * 0.4, 8), C.copper, s * 0.69, H * 0.33, 0.2);
        g.add(cbox(0.03, H - 0.62, 0.03, 0.008), 0xffffff, s * 0.478, H * 0.5, 0.215);
      });
      m.add(cbox(1.44, 0.26, 0.5, 0.05), C.gun, 0, H - 0.13, 0); m.add(cbox(0.6, 0.17, 0.06, 0.02), C.dark, 0, H - 0.13, 0.25);
      g.add(cbox(0.92, 0.03, 0.03, 0.008), 0xffffff, 0, H - 0.285, 0.215);
      [-1, 0, 1].forEach(function (i) { g.add(prism([[-0.05, 0], [0, -0.05], [0.05, 0], [0.05, 0.035], [0, -0.015], [-0.05, 0.035]], 0.02), 0xffffff, i * 0.16, H - 0.12, 0.285); });
      m.add(cbox(1.3, 0.05, 0.5, 0.015), C.dark, 0, 0.055, 0.02); hazard(m, -0.44, 0.4, 0.08, 0.13, 0.05, 1); 
    });
    neon.color.copy(lin(0x25ff8a)).multiplyScalar(0.12); neon.emissive.copy(lin(0x25ff8a)); neon.emissiveIntensity = 1.5;
    var D = model('exitD' + H, function (m, g) {   // sol kanat (sağ, aynası)
      m.add(cbox(0.48, dh, 0.1, 0.02), C.gun, 0, 0, 0);
      m.add(cbox(0.34, dh * 0.3, 0.03, 0.015), C.dark, -0.03, dh * 0.27, 0.055); m.add(cbox(0.34, dh * 0.3, 0.03, 0.015), C.dark, -0.03, -dh * 0.27, 0.055);
      for (var i = 0; i < 4; i++) m.add(cbox(0.26, 0.022, 0.02, 0.006), C.light, -0.03, -dh * 0.36 + i * 0.065, 0.075);
      m.add(cbox(0.48, 0.13, 0.045, 0.012), C.light, 0, 0, 0.06); hazard(m, -0.22, 0.14, -0.045, 0.085, 0.09, 4);
      m.add(cbox(0.07, dh * 0.98, 0.13, 0.015), C.dark, 0.2, 0, 0);
      g.add(cbox(0.012, dh * 0.8, 0.02, 0.003), 0xffffff, 0.225, 0, 0.062);
    });
    [[doorL, 1], [doorR, -1]].forEach(function (q) { q[0].geometry = D.m; q[0].material = q[1] > 0 ? metal() : metalFlip(); q[0].scale.x = q[1]; q[0].add(mesh(D.g, neon)); });
    group.add(mesh(M.m), mesh(M.g, neon));
    return group;
  }
  function metalFlip() { return metal(); }   // eksi ölçekte three.js yüz yönünü kendisi çevirir

  // ================= KARTLI KAPI ================= (panel yukarı değil, yere iner)
  function cardDoor(alongX, H) {
    var grp = new T.Group(), ph = H * 0.95;
    var F = model('cdF' + H, function (m) {
      [-1, 1].forEach(function (s) { m.add(cbox(0.1, H, 0.3, 0.025), C.gun, s * 0.46, H / 2, 0); m.add(cbox(0.13, 0.16, 0.34, 0.025), C.dark, s * 0.45, 0.08, 0); m.add(cbox(0.04, H * 0.8, 0.32, 0.01), C.yellow, s * 0.425, H * 0.52, 0); });
      m.add(cbox(1.0, 0.03, 0.26, 0.01), C.dark, 0, 0.05, 0);
    });
    var P = model('cdP' + H, function (m) {
      m.add(cbox(0.86, ph, 0.12, 0.025), C.olive, 0, 0, 0);
      [-1, 1].forEach(function (z) {
        m.add(cbox(0.74, ph * 0.26, 0.03, 0.015), C.gun, 0, ph * 0.31, z * 0.062); m.add(cbox(0.74, ph * 0.26, 0.03, 0.015), C.gun, 0, -ph * 0.32, z * 0.062);
        for (var i = 0; i < 3; i++) m.add(cbox(0.6, 0.03, 0.03, 0.008), C.dark, 0, -ph * 0.39 + i * 0.1, z * 0.075);
        m.add(cbox(0.84, 0.2, 0.03, 0.01), C.black, 0, -0.03, z * 0.065);
        hazard(m, -0.38, 0.26, -0.105, z * 0.083, 0.15, 5);
        m.add(cbox(0.24, 0.3, 0.05, 0.02), C.dark, 0, ph * 0.21, z * 0.08); m.add(cbox(0.14, 0.02, 0.02, 0.004), C.light, 0, ph * 0.15, z * 0.108);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { m.add(cyl(0.018, 0.018, 0.03, 6), C.light, q[0] * 0.39, q[1] * ph * 0.45, z * 0.065, PI / 2); });
      });
    });
    var panel = mesh(P.m); panel.position.y = ph / 2;
    var L = model('cdL' + H, function (m, g) { [-1, 1].forEach(function (z) { g.add(cbox(0.15, 0.09, 0.012, 0.004), 0xffffff, 0, ph * 0.25, z * 0.107); }); });
    var lock = mesh(L.g, glow(0xff2244, 1.6)); panel.add(lock);
    grp.add(mesh(F.m), panel); if (alongX) grp.rotation.y = PI / 2;
    return { grp: grp, panel: panel, lock: lock };
  }

  // ================= LAZER KAPISI =================
  function laserGate(alongX, col) {   // ışınlar x boyunca kurulur; koridor x yönündeyse grup döner
    var grp = new T.Group(), ys = [0.28, 0.62, 0.98, 1.34];
    var core = new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false });
    var halo = new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.2, blending: T.AdditiveBlending, depthWrite: false });
    var bg = model('lzB', function (m, g) { g.add(new T.BoxGeometry(0.88, 0.016, 0.016), 0xffffff); }).g, hg = model('lzH', function (m, g) { g.add(new T.BoxGeometry(0.88, 0.07, 0.012), 0xffffff); g.add(new T.BoxGeometry(0.88, 0.012, 0.07), 0xffffff); }).g;
    var beams = ys.map(function (y) { var b = new T.Mesh(bg, core); b.position.y = y; b.add(new T.Mesh(hg, halo)); grp.add(b); return b; });
    var M = model('lz', function (m, g) {
      [-1, 1].forEach(function (s) {
        m.add(cbox(0.08, 1.5, 0.15, 0.02), C.gun, s * 0.462, 0.8, 0); m.add(cbox(0.13, 0.12, 0.24, 0.025), C.dark, s * 0.44, 0.1, 0); m.add(cbox(0.11, 0.08, 0.2, 0.02), C.dark, s * 0.45, 1.56, 0); m.add(cbox(0.03, 1.3, 0.18, 0.008), C.black, s * 0.485, 0.8, 0);
        ys.forEach(function (y) { m.add(cyl(0.045, 0.055, 0.05, 12), C.dark, s * 0.415, y, 0, 0, 0, s * PI / 2); m.add(cyl(0.048, 0.048, 0.012, 12), C.light, s * 0.395, y, 0, 0, 0, PI / 2); g.add(cyl(0.026, 0.026, 0.02, 10), 0xffffff, s * 0.388, y, 0, 0, 0, PI / 2); });
        [-1, 1].forEach(function (z) { g.add(cbox(0.025, 0.03, 0.01, 0.003), 0xffffff, s * 0.45, 1.56, z * 0.102); });
        m.add(pipe([[s * 0.47, 1.5, -0.07], [s * 0.47, 1.2, -0.1], [s * 0.47, 0.6, -0.1], [s * 0.47, 0.15, -0.09]], 0.012), C.orange);
      });
    });
    grp.add(mesh(M.m), mesh(M.g, glow(col, 1.4)));
    if (alongX) grp.rotation.y = PI / 2;
    return { grp: grp, beams: beams };
  }

  // ================= SANDIKLAR (üstünden atlanır; yükseklik ~0.59) =================
  function crate(i) {
    var kind = i % 3, g = new T.Group();
    var M = model('crate' + kind, function (m, gl) {
      if (kind === 0) {          // askerî kargo kutusu
        m.add(cbox(0.82, 0.44, 0.82, 0.04), C.olive, 0, 0.24, 0); m.add(cbox(0.86, 0.1, 0.86, 0.035), C.olive, 0, 0.51, 0); m.add(cbox(0.7, 0.05, 0.7, 0.02), C.dark, 0, 0.565, 0);
        [-1, 1].forEach(function (s) {
          m.add(cbox(0.07, 0.55, 0.88, 0.015), C.dark, s * 0.24, 0.29, 0);
          [-1, 1].forEach(function (z) { m.add(cbox(0.1, 0.1, 0.03, 0.01), C.light, s * 0.24, 0.45, z * 0.44); });
          m.add(tor(0.075, 0.013, 6, 12, PI), C.light, s * 0.435, 0.33, 0, 0, PI / 2, PI); hazard(m, -0.13, 0.09, 0.15, s * 0.413, 0.07, 2);
        });
      } else if (kind === 1) {   // enerji hücresi kasası
        m.add(cbox(0.84, 0.12, 0.84, 0.03), C.dark, 0, 0.07, 0); m.add(cbox(0.84, 0.1, 0.84, 0.03), C.gun, 0, 0.54, 0); m.add(cbox(0.56, 0.36, 0.56, 0.02), C.black, 0, 0.3, 0);
        [-1, 1].forEach(function (s) { [-1, 1].forEach(function (z) { m.add(cbox(0.12, 0.46, 0.12, 0.025), C.gun, s * 0.35, 0.3, z * 0.35); }); });
        for (var k = 0; k < 3; k++) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (q) { var o = (k - 1) * 0.17, x = q[0] * 0.33 + q[1] * o, z = q[1] * 0.33 + q[0] * o; m.add(cyl(0.062, 0.062, 0.36, 12), C.light, x, 0.3, z); gl.add(cyl(0.065, 0.065, 0.1, 12), 0xffffff, x, 0.3, z); });
        m.add(cbox(0.5, 0.03, 0.12, 0.01), C.yellow, 0, 0.595, 0);
      } else {                   // teknik malzeme sandığı
        m.add(cbox(0.82, 0.52, 0.82, 0.05), C.gun, 0, 0.29, 0); m.add(cbox(0.74, 0.04, 0.74, 0.015), C.light, 0, 0.565, 0);
        [0, 1, 2, 3].forEach(function (k) { var a = k * PI / 2, s = Math.sin(a), c = Math.cos(a); m.add(cbox(0.56, 0.32, 0.03, 0.015), C.dark, s * 0.41, 0.3, c * 0.41, 0, a, 0); for (var j = 0; j < 3; j++) m.add(cbox(0.42, 0.03, 0.03, 0.008), C.light, s * 0.425, 0.22 + j * 0.08, c * 0.425, 0, a, 0); });
        [-1, 1].forEach(function (s) { [-1, 1].forEach(function (z) { m.add(cbox(0.14, 0.14, 0.14, 0.03), C.orange, s * 0.36, 0.53, z * 0.36); m.add(cbox(0.14, 0.12, 0.14, 0.03), C.dark, s * 0.36, 0.06, z * 0.36); }); });
        gl.add(cbox(0.16, 0.02, 0.02, 0.004), 0xffffff, 0, 0.5, 0.413); gl.add(cbox(0.16, 0.02, 0.02, 0.004), 0xffffff, 0, 0.5, -0.413);
      }
    });
    var body = mesh(M.m); g.add(body);
    if (M.g) { if (!crate.gm) { crate.gm = glow(0x25c9ff, 0.9); crate.gm.userData.keep = true; } g.add(mesh(M.g, crate.gm)); }
    return { grp: g, body: body };
  }

  // ================= GÜVENLİK KAMERASI =================
  var prevEnemy = S3.createEnemyMesh;
  S3.createEnemyMesh = function (type) {
    if (type === 'dinleyici') return listener();
    if (type === 'mayinci') return miner();
    if (type !== 'camera') return prevEnemy(type);
    var group = prevEnemy('scanner'), cone = group.userData.visionCone, light = group.userData.eyeLight;
    group.children.slice().forEach(function (c) { if (c !== cone) group.remove(c); });
    var M = model('cam', function (m) {
      m.add(cbox(0.52, 0.42, 1.0, 0.06), C.white, 0, 0.62, 0.05); m.add(cbox(0.6, 0.06, 1.24, 0.025), C.gun, 0, 0.86, 0.14); m.add(cbox(0.54, 0.12, 0.5, 0.03), C.dark, 0, 0.45, -0.1);
      m.add(cbox(0.46, 0.36, 0.08, 0.03), C.black, 0, 0.62, 0.56); m.add(cyl(0.17, 0.19, 0.24, 22), C.dark, 0, 0.62, 0.66, PI / 2); m.add(tor(0.17, 0.028, 8, 26), C.light, 0, 0.62, 0.78);
      m.add(cbox(0.4, 0.3, 0.05, 0.02), C.dark, 0, 0.62, -0.46); for (var i = 0; i < 4; i++) [-1, 1].forEach(function (s) { m.add(cbox(0.02, 0.2, 0.05, 0.005), C.dark, s * 0.262, 0.62, -0.3 + i * 0.1); });
      [-1, 1].forEach(function (s) { m.add(cbox(0.05, 0.46, 0.2, 0.02), C.gun, s * 0.3, 0.44, -0.05); m.add(cyl(0.07, 0.07, 0.04, 14), C.light, s * 0.33, 0.6, -0.05, 0, 0, PI / 2); });
      m.add(cbox(0.66, 0.07, 0.24, 0.025), C.gun, 0, 0.22, -0.05); m.add(cyl(0.1, 0.13, 0.16, 16), C.dark, 0, 0.13, -0.05);
      m.add(pipe([[0.12, 0.6, -0.48], [0.14, 0.5, -0.66], [0.06, 0.26, -0.6], [0, 0.14, -0.3]], 0.025), C.rubber);
    });
    var E = model('camE', function (m, g) { g.add(sph(0.13, 18, 12), 0xffffff, 0, 0.62, 0.74, 0, 0, 0, 1, 1, 0.55); g.add(cbox(0.05, 0.05, 0.02, 0.01), 0xffffff, 0.16, 0.76, 0.605); g.add(cbox(0.3, 0.02, 0.02, 0.005), 0xffffff, 0, 0.47, 0.605); });
    var eye = glow(0xff3b1c, 1.7);
    var P = model('camP', function (m) { m.add(cyl(0.05, 0.05, 0.03, 14), C.black, 0, 0.62, 0.815, PI / 2); });
    group.add(mesh(M.m), mesh(E.g, eye), mesh(P.m)); light.position.set(0, 0.62, 1.0); group.add(light);
    group.userData.eyeHeightOffset = 0.62;
    group.userData.animate = function (dt, alert) { var t = performance.now() * 0.001, p = 0.9 + Math.sin(t * (alert ? 12 : 3)) * (alert ? 0.6 : 0.25); light.intensity = p; eye.emissiveIntensity = 1.1 + p * 0.7; };
    return group;
  };
  function cameraArm() {   // duvar plakası + eklemli kol; -z duvara bakar
    var M = model('camA', function (m) { m.add(cbox(0.2, 0.26, 0.04, 0.015), C.gun, 0, -0.02, -0.24); m.add(cbox(0.06, 0.06, 0.3, 0.015), C.dark, 0, -0.02, -0.09); m.add(cyl(0.05, 0.05, 0.08, 14), C.light, 0, -0.01, 0.06); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { m.add(cyl(0.012, 0.012, 0.02, 6), C.light, q[0] * 0.075, -0.02 + q[1] * 0.1, -0.218, PI / 2); }); });
    return mesh(M.m);
  }

  // ================= ROBOT BİRLEŞTİRME: hareketsiz parçalar gruplar hâlinde tek geometri =================
  var mergeCache = {}, _flat = null;
  function flatMat() { if (!_flat) { _flat = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.42, envMapIntensity: 0.45 }); _flat.userData.keep = true; } return _flat; }
  function matKey(m) { return [m.type, m.color ? m.color.getHexString() : '', m.map ? m.map.uuid : '', m.emissive ? m.emissive.getHexString() + m.emissiveIntensity : '', m.metalness, m.roughness, m.opacity, m.transparent, m.side].join('|'); }
  function mergeParts(parts, key) {
    var dyn = [parts.body, parts.head].concat(parts.arms, parts.legs, parts.reels || [], [parts.lid, parts.iris]).filter(Boolean);
    dyn.forEach(function (node, ni) {
      if (node.isMesh) return;
      node.updateMatrix();
      var groups = {}, order = [], kill = [], count = 0;
      (function walk(o, mat) {
        o.children.forEach(function (c) {
          if (dyn.indexOf(c) >= 0 || c.isLight) return;
          c.updateMatrix(); var m = new T.Matrix4().multiplyMatrices(mat, c.matrix);
          if (c.isMesh && !c.isInstancedMesh && !Array.isArray(c.material) && !c.material.transparent) {   // saydamlar ayrı kalır (çizim sırası)
            var M0 = c.material, plain = M0.isMeshStandardMaterial && !M0.map && !M0.transparent && M0.side === T.FrontSide && (!M0.emissive || M0.emissive.r + M0.emissive.g + M0.emissive.b < 0.02);
            var k = plain ? 'plain' : matKey(M0);
            if (!groups[k]) { groups[k] = { mat: plain ? flatMat() : M0, list: [], plain: plain }; order.push(k); }
            groups[k].list.push([c.geometry, m, plain ? M0.color : null]); kill.push(c); count += c.geometry.attributes.position.count;
          }
          walk(c, m);
        });
      })(node, new T.Matrix4());
      var made = order.map(function (k, gi) {
        var id = key + ni + '_' + gi + '_' + count, G = mergeCache[id];
        if (!G) {
          var pos = [], nor = [], uv = [], col = [], v = new T.Vector3(), nm = new T.Matrix3();
          groups[k].list.forEach(function (q) {
            var g = q[0].index ? q[0].toNonIndexed() : q[0], P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv; nm.getNormalMatrix(q[1]);
            for (var i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(q[1]); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); if (U) uv.push(U.getX(i), U.getY(i)); else uv.push(0, 0); if (q[2]) col.push(q[2].r, q[2].g, q[2].b); }
          });
          G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); if (col.length) G.setAttribute('color', new T.Float32BufferAttribute(col, 3));
          G.userData.keep = true; mergeCache[id] = G;
        }
        return mesh(G, groups[k].mat);
      });
      kill.forEach(function (c) { if (c.parent) c.parent.remove(c); if (c.geometry && !(c.geometry.userData && c.geometry.userData.keep)) c.geometry.dispose(); });
      made.forEach(function (o) { node.add(o); });
    });
  }

  // ================= DİNLEYİCİ ve MAYINCI: kendi gövdeleri =================
  function shell(coneColor) {   // görüş konisi ve arayüz eski gövdeden gelir
    var group = prevEnemy('scanner'), cone = group.userData.visionCone, light = group.userData.eyeLight;
    group.children.slice().forEach(function (c) { if (c !== cone) group.remove(c); });
    if (cone.material) cone.material.color.set(coneColor);
    group.userData.scale = 1; return { g: group, light: light };
  }
  function moved(group, st, dt) { var p = group.position; if (st.x === undefined) { st.x = p.x; st.z = p.z; } var v = Math.hypot(p.x - st.x, p.z - st.z) / Math.max(dt, 0.001); st.x = p.x; st.z = p.z; st.v = (st.v || 0) + (Math.min(v, 3) - (st.v || 0)) * Math.min(1, dt * 8); return st.v; }
  function horn() { var p = [], i; for (i = 0; i <= 12; i++) { var t = i / 12; p.push(new T.Vector2(0.022 + 0.018 * t + 0.17 * Math.pow(t, 3.2), t * 0.34)); } for (i = 12; i >= 0; i--) { t = i / 12; p.push(new T.Vector2(0.012 + 0.018 * t + 0.165 * Math.pow(t, 3.2), t * 0.34 + 0.004)); } return new T.LatheGeometry(p, 24); }

  function listener() {   // kör robot: gözü yok, iki dev kulak borusu ve ince uzun bacaklar
    var S = shell(0xa45cff), group = S.g, body = new T.Group(), head = new T.Group(); group.add(body); body.add(head); head.position.y = 0.98;
    var V = 0x4c4560, V2 = 0x6f6688;
    var B = model('lsB', function (m) {
      m.add(sph(0.17, 22, 16), V2, 0, 0.7, 0, 0, 0, 0, 1, 1.35, 0.85); m.add(tor(0.155, 0.02, 8, 26), C.dark, 0, 0.62, 0, PI / 2, 0, 0, 1, 0.86, 1); m.add(tor(0.13, 0.016, 8, 24), C.copper, 0, 0.8, 0, PI / 2, 0, 0, 1, 0.86, 1);
      m.add(cyl(0.05, 0.075, 0.12, 14), C.dark, 0, 0.92, 0); m.add(cyl(0.1, 0.07, 0.09, 16), C.dark, 0, 0.47, 0);
      for (var i = 0; i < 4; i++) m.add(cbox(0.14 - i * 0.02, 0.018, 0.03, 0.005), C.black, 0, 0.76 - i * 0.045, 0.137);
      m.add(pipe([[0.05, 0.93, -0.06], [0.12, 0.88, -0.16], [0.08, 0.72, -0.17]], 0.013), C.rubber); m.add(pipe([[-0.05, 0.93, -0.06], [-0.12, 0.88, -0.16], [-0.08, 0.72, -0.17]], 0.013), C.copper);
    });
    var H = model('lsH', function (m) {
      m.add(sph(0.12, 20, 14), V, 0, 0.05, 0, 0, 0, 0, 1, 0.86, 1); m.add(cbox(0.2, 0.05, 0.05, 0.015), C.dark, 0, 0.06, 0.105); m.add(tor(0.075, 0.018, 8, 22), C.dark, 0, 0.0, 0.095);
      var h = horn(); [-1, 1].forEach(function (s) { m.add(h, C.gold, s * 0.1, 0.07, 0.01, 0.55, 0, -s * 1.2); m.add(cyl(0.035, 0.04, 0.05, 12), C.dark, s * 0.11, 0.07, 0.01, 0, 0, PI / 2); });
      [[0, 0.24], [-0.04, 0.19], [0.04, 0.19], [-0.075, 0.13], [0.075, 0.13]].forEach(function (q) { m.add(cyl(0.005, 0.006, q[1], 6), C.light, q[0], 0.13 + q[1] / 2, -0.03); m.add(sph(0.011, 8, 6), C.copper, q[0], 0.13 + q[1], -0.03); });
    });
    var G = model('lsG', function (m, g) { g.add(tor(0.045, 0.012, 8, 20), 0xffffff, 0, 0.0, 0.112); g.add(cyl(0.016, 0.016, 0.012, 12), 0xffffff, 0, 0, 0.112, PI / 2); [-1, 1].forEach(function (s) { g.add(sph(0.028, 10, 8), 0xffffff, s * 0.2, 0.14, 0.035); }); });
    var A = model('lsA', function (m) { m.add(sph(0.036, 12, 8), C.dark); m.add(cyl(0.017, 0.014, 0.24, 9), V2, 0, -0.13, 0); m.add(sph(0.024, 10, 8), C.dark, 0, -0.26, 0); m.add(cyl(0.013, 0.011, 0.2, 9), C.light, 0, -0.35, 0.03, -0.3); [-1, 0, 1].forEach(function (i) { m.add(cyl(0.006, 0.003, 0.08, 6), C.dark, i * 0.017, -0.475, 0.07, -0.3, 0, i * 0.2); }); });
    var L = model('lsL', function (m) { m.add(sph(0.04, 12, 8), C.dark); m.add(cyl(0.028, 0.02, 0.22, 10), V2, 0, -0.1, 0.035, -0.35); m.add(sph(0.026, 10, 8), C.dark, 0, -0.2, 0.07); m.add(cyl(0.018, 0.014, 0.22, 9), C.light, 0, -0.3, 0.03, 0.4); m.add(sph(0.05, 14, 8), C.rubber, 0, -0.405, 0.015, 0, 0, 0, 1, 0.42, 1.35); });
    body.add(mesh(B.m)); head.add(mesh(H.m)); var gl = mesh(G.g, glow(0xa45cff, 1.7)); head.add(gl);
    var arms = [-1, 1].map(function (s) { var p = new T.Group(); p.position.set(s * 0.18, 0.8, 0); p.rotation.z = s * 0.1; p.add(mesh(A.m)); body.add(p); return p; });
    var legs = [-1, 1].map(function (s) { var p = new T.Group(); p.position.set(s * 0.08, 0.435, 0); p.add(mesh(L.m)); body.add(p); return p; });
    S.light.position.set(0, 0.05, 0.3); S.light.color.set(0xa45cff); head.add(S.light);
    var st = { t: Math.random() * 9, ph: 0 };
    group.userData.radarHead = head;
    group.userData.animate = function (dt, alert) {
      dt = Math.min(dt || 0, 0.05); st.t += dt; var w = Math.min(1, moved(group, st, dt) / 0.7); st.ph += dt * (3 + 6.5 * w); var s = Math.sin(st.ph) * w;
      legs[0].rotation.x = s * 0.6; legs[1].rotation.x = -s * 0.6; arms[0].rotation.x = -s * 0.3 + (alert ? -0.7 : Math.sin(st.t * 1.1) * 0.05); arms[1].rotation.x = s * 0.3 + (alert ? -0.7 : -Math.sin(st.t * 1.1) * 0.05);
      body.position.y = Math.abs(Math.cos(st.ph)) * 0.025 * w; body.rotation.x = 0.06 * w;
      head.rotation.y = alert ? Math.sin(st.t * 7) * 0.5 : Math.sin(st.t * 0.8) * 0.45 * (1 - w * 0.6); head.rotation.z = Math.sin(st.t * 1.7) * 0.1; var pu = 0.8 + Math.sin(st.t * (alert ? 13 : 4)) * 0.35; S.light.intensity = pu; if (gl.material.emissive) gl.material.emissiveIntensity = 1 + pu * 0.8;
    };
    return group;
  }

  function miner() {   // paletli, sırtında mayın haznesi ve önünde matkap
    var S = shell(0xff3b3b), group = S.g, body = new T.Group(), head = new T.Group(); group.add(body); body.add(head); head.position.set(0, 0.66, 0.12);
    var Y = 0xc9851c;
    var B = model('mnB', function (m) {
      m.add(prism([[-0.26, 0.24], [0.2, 0.24], [0.3, 0.36], [0.24, 0.54], [-0.24, 0.54], [-0.29, 0.38]], 0.34), Y, 0, 0, 0, 0, -PI / 2, 0); m.add(cbox(0.3, 0.07, 0.5, 0.02), C.dark, 0, 0.22, 0); m.add(cbox(0.36, 0.05, 0.3, 0.015), C.gun, 0, 0.555, -0.02);
      hazard(m, -0.15, 0.11, 0.4, 0.262, 0.07, 3);
      [-1, 1].forEach(function (s) {   // paletler
        m.add(cbox(0.1, 0.06, 0.52, 0.02), C.gun, s * 0.23, 0.3, 0); var n = 22; for (var i = 0; i < n; i++) { var a = i / n * PI * 2, z = Math.max(-0.17, Math.min(0.17, Math.cos(a) * 0.3)), k = Math.cos(a) * 0.3 - z, y = 0.13 + Math.sin(a) * 0.115; m.add(cbox(0.11, 0.024, 0.055, 0.005), i % 2 ? C.rubber : 0x2a2d33, s * 0.23, y, z + k * 0.75, -a + PI / 2); }
        for (i = 0; i < 4; i++) m.add(cbox(0.012, 0.09, 0.05, 0.004), C.dark, s * 0.176, 0.44, -0.16 + i * 0.09);
      });
      m.add(cbox(0.32, 0.22, 0.2, 0.03), C.gun, 0, 0.66, -0.2); m.add(cbox(0.26, 0.05, 0.15, 0.01), C.black, 0, 0.765, -0.2);   // hazne
      [-0.08, 0.08].forEach(function (x) { m.add(cyl(0.065, 0.075, 0.05, 16), C.black, x, 0.8, -0.2); m.add(tor(0.05, 0.008, 6, 18), C.light, x, 0.826, -0.2, PI / 2); }); m.add(pipe([[0.15, 0.62, -0.28], [0.24, 0.52, -0.26], [0.2, 0.36, -0.24]], 0.02), C.rubber);
      m.add(cyl(0.085, 0.1, 0.1, 16), C.dark, 0, 0.36, 0.31, PI / 2); [-1, 1].forEach(function (s) { m.add(cyl(0.014, 0.014, 0.22, 8), C.light, s * 0.09, 0.47, 0.24, 1.1); });
    });
    var D = model('mnD', function (m) { m.add(new T.ConeGeometry(0.07, 0.24, 16), C.light, 0, 0, 0.12, PI / 2); for (var i = 0; i < 20; i++) { var t = i / 20, a = t * PI * 6, r = 0.073 * (1 - t); m.add(cbox(0.034, 0.012, 0.03, 0.003), C.dark, Math.cos(a) * r, Math.sin(a) * r, 0.01 + t * 0.21, 0, 0, a + PI / 2); } });
    var W1 = model('mnW', function (m) { [-1, 1].forEach(function (s) { m.add(cyl(0.085, 0.085, 0.112, 14), C.gun, s * 0.23, 0, 0, 0, 0, PI / 2); for (var i = 0; i < 5; i++) { var a = i / 5 * PI * 2; m.add(cyl(0.013, 0.013, 0.122, 6), Y, s * 0.23, Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0, 0, PI / 2); } }); });
    var H = model('mnH', function (m) { m.add(cyl(0.05, 0.06, 0.08, 12), C.dark, 0, -0.06, 0); m.add(cbox(0.24, 0.13, 0.17, 0.03), Y, 0, 0.03, 0); m.add(cbox(0.27, 0.03, 0.22, 0.012), C.dark, 0, 0.105, 0.015); m.add(tor(0.05, 0.014, 8, 20), C.dark, -0.045, 0.03, 0.09); m.add(cbox(0.07, 0.05, 0.02, 0.008), C.dark, 0.065, 0.03, 0.088); m.add(cyl(0.03, 0.036, 0.03, 12), C.dark, 0.06, 0.135, -0.03); });
    var G = model('mnG', function (m, g) { g.add(cyl(0.04, 0.04, 0.014, 18), 0xffffff, -0.045, 0.03, 0.09, PI / 2); g.add(cbox(0.05, 0.028, 0.012, 0.004), 0xffffff, 0.065, 0.03, 0.098); g.add(sph(0.026, 12, 8), 0xffffff, 0.06, 0.158, -0.03); });
    var G2 = model('mnG2', function (m, g) { [-0.08, 0.08].forEach(function (x) { g.add(sph(0.018, 10, 6), 0xffffff, x, 0.826, -0.2); }); });
    body.add(mesh(B.m)); body.add(mesh(G2.g, glow(0xff2a1a, 1.6))); head.add(mesh(H.m)); var gl = mesh(G.g, glow(0xff7a1a, 1.7)); head.add(gl);
    var drill = mesh(D.m); drill.position.set(0, 0.36, 0.36); body.add(drill); var wh = [-0.17, 0, 0.17].map(function (z) { var w = mesh(W1.m); w.position.set(0, 0.13, z); body.add(w); return w; });
    S.light.position.set(0, 0.03, 0.3); S.light.color.set(0xff8a2a); head.add(S.light);
    var st = { t: Math.random() * 9 }; group.userData.radarHead = head;
    group.userData.animate = function (dt, alert) {
      dt = Math.min(dt || 0, 0.05); st.t += dt; var v = moved(group, st, dt); wh.forEach(function (w) { w.rotation.x += v * dt * 11; }); drill.rotation.z += dt * (alert ? 26 : 3 + v * 6);
      body.position.y = Math.sin(st.t * 31) * 0.003 * Math.min(1, v * 2); head.rotation.y = alert ? Math.sin(st.t * 5) * 0.35 : Math.sin(st.t * 0.7) * 0.5; var pu = 0.85 + Math.sin(st.t * (alert ? 11 : 3.2)) * 0.3; S.light.intensity = pu; if (gl.material.emissive) gl.material.emissiveIntensity = 1.1 + pu * 0.6;
    };
    return group;
  }

  // ================= KEŞİF DRONLARI =================
  function scoutMesh(kind, col) {
    var g = new T.Group(), gm = glow(col, 1.5), i;
    if (kind === 'hava') {
      var M = model('sAir', function (m, gl) {
        m.add(sph(0.1, 20, 12), C.white, 0, 0.012, 0, 0, 0, 0, 0.95, 0.42, 1.25); m.add(sph(0.09, 18, 10), C.dark, 0, -0.012, 0, 0, 0, 0, 1, 0.42, 1.3); m.add(cbox(0.07, 0.014, 0.11, 0.005), C.gun, 0, 0.052, -0.015);
        m.add(cyl(0.012, 0.012, 0.03, 8), C.gun, 0, -0.045, 0.075); m.add(sph(0.034, 16, 12), C.black, 0, -0.06, 0.085); m.add(cyl(0.022, 0.024, 0.02, 14), C.light, 0, -0.06, 0.112, PI / 2);
        [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) {
          var x = q[0] * 0.15, z = q[1] * 0.14, a = Math.atan2(-z, x);
          m.add(cbox(0.15, 0.014, 0.024, 0.005), C.gun, x * 0.58, 0.01, z * 0.58, 0, a, 0); m.add(cyl(0.016, 0.02, 0.036, 12), C.dark, x, 0.014, z); m.add(tor(0.078, 0.0055, 6, 26), C.dark, x, 0.026, z, PI / 2); m.add(cyl(0.007, 0.007, 0.016, 8), C.light, x, 0.038, z);
          for (var k = 0; k < 3; k++) { var b = k / 3 * PI * 2; m.add(cbox(0.06, 0.004, 0.006, 0.001), C.dark, x + Math.cos(b) * 0.046, 0.022, z - Math.sin(b) * 0.046, 0, b, 0); }
          gl.add(cbox(0.012, 0.007, 0.012, 0.002), 0xffffff, x, -0.007, z);
        });
        [-1, 1].forEach(function (s) { m.add(pipe([[s * 0.05, -0.02, 0.06], [s * 0.07, -0.07, 0.065], [s * 0.07, -0.085, 0], [s * 0.07, -0.07, -0.065], [s * 0.05, -0.02, -0.06]], 0.005), C.dark); });
        gl.add(cyl(0.015, 0.015, 0.012, 12), 0xffffff, 0, -0.06, 0.12, PI / 2); gl.add(cbox(0.05, 0.008, 0.008, 0.002), 0xffffff, 0, 0.018, 0.122); gl.add(cbox(0.04, 0.008, 0.008, 0.002), 0xffffff, 0, 0.018, -0.122);
      });
      g.add(mesh(M.m), mesh(M.g, gm));
      if (!scoutMesh.rm) { scoutMesh.rm = new T.MeshBasicMaterial({ color: 0xbfc8d4, transparent: true, opacity: 0.55, depthWrite: false, side: T.DoubleSide }); scoutMesh.rm.userData.keep = true; }
      var R = model('sRot', function (m) { m.add(cbox(0.142, 0.003, 0.014, 0.001), C.white, 0, 0, 0, 0.25); });
      g.userData.rotors = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(function (q) { var piv = new T.Group(); piv.rotation.x = -PI / 2; piv.position.set(q[0] * 0.15, 0.036, q[1] * 0.14); var b = new T.Mesh(R.m, metal()); b.rotation.x = PI / 2; var d = new T.Mesh(disc(), scoutMesh.rm); piv.add(b, d); g.add(piv); return piv; });
    } else {
      var N = model('sGnd', function (m, gl) {
        m.add(prism([[-0.14, 0.05], [0.12, 0.05], [0.165, 0.085], [0.1, 0.135], [-0.12, 0.135], [-0.15, 0.1]], 0.16), C.white, 0, 0, 0, 0, -PI / 2, 0); m.add(cbox(0.19, 0.04, 0.2, 0.012), C.dark, 0, 0.065, 0); m.add(cbox(0.12, 0.018, 0.13, 0.006), C.gun, 0, 0.142, -0.03);
        for (var k = 0; k < 3; k++) m.add(cbox(0.09, 0.008, 0.012, 0.002), C.dark, 0, 0.153, -0.07 + k * 0.03);
        [-1, 1].forEach(function (s) { m.add(cbox(0.05, 0.018, 0.25, 0.006), C.orange, s * 0.118, 0.112, 0); m.add(cbox(0.02, 0.03, 0.2, 0.006), C.gun, s * 0.095, 0.06, 0); });
        m.add(cyl(0.012, 0.014, 0.05, 10), C.gun, 0, 0.165, 0.05); m.add(cbox(0.075, 0.042, 0.05, 0.01), C.dark, 0, 0.2, 0.055); m.add(cyl(0.018, 0.02, 0.015, 14), C.light, 0.012, 0.2, 0.085, PI / 2);
        m.add(cyl(0.003, 0.003, 0.13, 5), C.light, -0.06, 0.2, -0.09, 0.15); m.add(tor(0.02, 0.005, 6, 12, PI), C.dark, 0, 0.09, -0.155, PI / 2);
        gl.add(cyl(0.013, 0.013, 0.012, 12), 0xffffff, 0.012, 0.2, 0.091, PI / 2); gl.add(cbox(0.012, 0.012, 0.006, 0.002), 0xffffff, -0.022, 0.2, 0.082); [-1, 1].forEach(function (s) { gl.add(cbox(0.03, 0.012, 0.01, 0.003), 0xffffff, s * 0.055, 0.088, 0.163); }); gl.add(sph(0.007, 8, 6), 0xffffff, -0.06, 0.266, -0.1);
      });
      g.add(mesh(N.m), mesh(N.g, gm));
      var wh = model('sWh', function (m) {
        m.add(cyl(0.05, 0.05, 0.042, 20), C.rubber, 0, 0, 0, 0, 0, PI / 2); [-1, 1].forEach(function (s) { m.add(tor(0.044, 0.008, 6, 20), C.rubber, s * 0.018, 0, 0, 0, PI / 2); m.add(cyl(0.026, 0.028, 0.01, 12), C.light, s * 0.022, 0, 0, 0, 0, PI / 2); });
        for (var k = 0; k < 14; k++) { var a = k / 14 * PI * 2; m.add(cbox(0.044, 0.01, 0.009, 0.002), 0x2a2d33, 0, Math.cos(a) * 0.052, Math.sin(a) * 0.052, a); } for (k = 0; k < 5; k++) { a = k / 5 * PI * 2; m.add(cbox(0.05, 0.009, 0.009, 0.002), C.orange, 0, Math.cos(a) * 0.016, Math.sin(a) * 0.016, a); }
      });
      g.userData.wheels = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(function (q) { var w = mesh(wh.m); w.position.set(q[0] * 0.122, 0.055, q[1] * 0.088); g.add(w); return w; });
    }
    var light = new T.PointLight(col, 0.6, 2.2, 2); light.position.y = 0.1; g.add(light);
    return g;
  }
  function disc() { if (!disc.g) { disc.g = new T.RingGeometry(0.03, 0.072, 24); disc.g.userData.keep = true; } return disc.g; }

  // ================= TOPLANANLAR =================
  function keyCard() {
    var g = new T.Group();
    var M = model('key', function (m, gl) {
      m.add(cbox(0.25, 0.012, 0.16, 0.005), C.dark, 0, 0, 0); [-1, 1].forEach(function (s) { m.add(cbox(0.055, 0.004, 0.045, 0.001), C.gold, -0.07, s * 0.0075, -0.012); m.add(cbox(0.2, 0.003, 0.018, 0.001), C.white, 0.005, s * 0.007, -0.056); for (var i = 0; i < 3; i++) m.add(cbox(0.075 - i * 0.018, 0.003, 0.009, 0.001), C.light, 0.045 - i * 0.009, s * 0.007, -0.02 + i * 0.018); gl.add(cbox(0.22, 0.004, 0.016, 0.001), 0xffffff, 0, s * 0.0065, 0.052); });
      gl.add(cbox(0.262, 0.006, 0.006, 0.002), 0xffffff, 0, 0, 0.081); gl.add(cbox(0.262, 0.006, 0.006, 0.002), 0xffffff, 0, 0, -0.081); gl.add(cbox(0.006, 0.006, 0.168, 0.002), 0xffffff, 0.128, 0, 0); gl.add(cbox(0.006, 0.006, 0.168, 0.002), 0xffffff, -0.128, 0, 0);
    });
    g.add(mesh(M.m), mesh(M.g, glow(0xffb400, 1.6))); g.scale.setScalar(1.15); return g;
  }
  function dataChip() {
    var g = new T.Group();
    var M = model('chip', function (m, gl) {
      m.add(cbox(0.19, 0.19, 0.022, 0.008), C.pcb); m.add(cbox(0.115, 0.115, 0.044, 0.01), C.black);
      for (var i = 0; i < 5; i++) { var o = (i - 2) * 0.032; [-1, 1].forEach(function (s) { m.add(cbox(0.012, 0.035, 0.012, 0.002), C.gold, o, s * 0.105, 0); m.add(cbox(0.035, 0.012, 0.012, 0.002), C.gold, s * 0.105, o, 0); }); }
      [-1, 1].forEach(function (z) { gl.add(cbox(0.062, 0.062, 0.01, 0.003), 0xffffff, 0, 0, z * 0.021, 0, 0, PI / 4); [-1, 1].forEach(function (s) { gl.add(cbox(0.15, 0.006, 0.006, 0.001), 0xffffff, 0, s * 0.077, z * 0.0115); gl.add(cbox(0.006, 0.15, 0.006, 0.001), 0xffffff, s * 0.077, 0, z * 0.0115); }); });
    });
    g.add(mesh(M.m), mesh(M.g, glow(0x1fe0ff, 1.6))); return g;
  }


  // ================= BÖLGE DEKORLARI (InstancedMesh geometrileri; eski basit şekillerin yerine, aynı boyda) =================
  var _soft = null;
  function soft() { if (!_soft) { _soft = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.02, roughness: 0.75, envMapIntensity: 0.3, side: T.DoubleSide }); _soft.userData.keep = true; } return _soft; }
  // kavisli yaprak: kökten yukarı çıkar, dışa kıvrılır
  function leaf(len, w, bend) {
    var P = [], I = [], n = 5; for (var i = 0; i <= n; i++) { var t = i / n, a = t * bend, y = len * (Math.sin(a) / bend), z = len * (1 - Math.cos(a)) / bend, ww = w * Math.sin(PI * Math.min(1, 0.12 + t * 0.88)) * 0.5 + 0.002; P.push(-ww, y, z + ww * 0.35, 0, y, z, ww, y, z + ww * 0.35); if (i < n) { var k = i * 3; I.push(k, k + 1, k + 4, k, k + 4, k + 3, k + 1, k + 2, k + 5, k + 1, k + 5, k + 4); } }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  function flip(g) { g = g.index ? g.toNonIndexed() : g; var P = g.attributes.position.array, N = g.attributes.normal.array; for (var i = 0; i < P.length; i += 9) for (var k = 0; k < 3; k++) { var t = P[i + 3 + k]; P[i + 3 + k] = P[i + 6 + k]; P[i + 6 + k] = t; t = N[i + 3 + k]; N[i + 3 + k] = N[i + 6 + k]; N[i + 6 + k] = t; } for (i = 0; i < N.length; i++) N[i] = -N[i]; return g; }
  var DECOR = {
    podBody: function (m) { m.add(cyl(0.2, 0.2, 0.92, 20), C.dark); m.add(cbox(0.3, 0.9, 0.16, 0.03), C.gun, 0, 0, -0.13); [-1, 1].forEach(function (s) { m.add(cbox(0.05, 0.9, 0.07, 0.015), C.light, s * 0.19, 0, 0.09); m.add(pipe([[s * 0.15, 0.4, -0.12], [s * 0.25, 0.3, -0.08], [s * 0.25, -0.3, -0.08], [s * 0.16, -0.42, -0.1]], 0.018), s > 0 ? C.copper : C.rubber); }); [-0.24, 0.24].forEach(function (y) { m.add(tor(0.206, 0.014, 6, 24), C.light, 0, y, 0, PI / 2); }); m.add(cbox(0.13, 0.07, 0.04, 0.01), C.black, 0, -0.37, 0.215); },
    podCap: function (m) { m.add(cyl(0.21, 0.245, 0.05, 20), C.light, 0, 0.012, 0); m.add(cyl(0.25, 0.25, 0.03, 20), C.gun, 0, -0.022, 0); m.add(cyl(0.09, 0.12, 0.035, 14), C.dark, 0, 0.05, 0); for (var i = 0; i < 8; i++) { var a = i / 8 * PI * 2; m.add(cyl(0.012, 0.012, 0.02, 6), C.white, Math.cos(a) * 0.19, 0.045, Math.sin(a) * 0.19); } },
    frostTop: function (m) { [[0, 0, 0.3, 0, 0], [0.11, 0.03, 0.2, 0.2, -0.5], [-0.1, 0.05, 0.22, 0.3, 0.45], [0.02, -0.11, 0.17, -0.55, 0], [-0.05, 0.12, 0.14, 0.7, 0.1]].forEach(function (q) { m.add(new T.OctahedronGeometry(1, 0), 0xffffff, q[0], q[2] * 0.42 - 0.06, q[1], q[3], q[0] * 9, q[4], q[2] * 0.26, q[2], q[2] * 0.26); }); },
    vPipe: function (m) { var h = 1.7; m.add(cyl(0.055, 0.055, h, 14), C.copper); [-0.38, 0, 0.38].forEach(function (k) { m.add(cyl(0.08, 0.08, 0.035, 14), C.light, 0, k * h - 0.02, 0); m.add(cyl(0.08, 0.08, 0.035, 14), C.gun, 0, k * h + 0.02, 0); for (var i = 0; i < 6; i++) { var a = i / 6 * PI * 2; m.add(cyl(0.009, 0.009, 0.1, 6), C.dark, Math.cos(a) * 0.068, k * h, Math.sin(a) * 0.068); } }); [-0.2, 0.2].forEach(function (k) { m.add(cbox(0.15, 0.04, 0.05, 0.01), C.dark, 0, k * h, -0.04); }); },
    valve: function (m) { m.add(tor(0.11, 0.018, 7, 20), 0xffffff); for (var i = 0; i < 3; i++) m.add(cbox(0.2, 0.018, 0.014, 0.004), 0xffffff, 0, 0, 0, 0, 0, i / 3 * PI); m.add(cyl(0.028, 0.028, 0.05, 10), 0xffffff, 0, 0, 0, PI / 2); },
    barrel: function (m) { m.add(cyl(0.17, 0.17, 0.5, 22), C.orange); [-0.24, -0.09, 0.09, 0.24].forEach(function (y) { m.add(tor(0.172, 0.013, 6, 24), C.orange, 0, y, 0, PI / 2); }); m.add(cyl(0.15, 0.15, 0.015, 20), C.dark, 0, 0.253, 0); m.add(cyl(0.028, 0.028, 0.025, 8), C.light, 0.08, 0.268, 0); m.add(cyl(0.018, 0.018, 0.02, 8), C.light, -0.07, 0.266, 0.05); m.add(new T.CylinderGeometry(0.1735, 0.1735, 0.12, 10, 1, true, -0.6, 1.2), C.yellow, 0, 0, 0); m.add(new T.CylinderGeometry(0.1745, 0.1745, 0.03, 10, 1, true, -0.45, 0.9), C.black, 0, 0, 0); },
    planter: function (m) { m.add(cbox(0.84, 0.2, 0.38, 0.03), C.gun, 0, -0.02, 0); m.add(cbox(0.88, 0.05, 0.42, 0.015), C.light, 0, 0.09, 0); m.add(cbox(0.8, 0.03, 0.34, 0.008), 0x3a2414, 0, 0.108, 0); [-0.28, 0, 0.28].forEach(function (x) { [-1, 1].forEach(function (z) { m.add(cbox(0.03, 0.17, 0.02, 0.005), C.dark, x, -0.02, z * 0.195); }); }); m.add(pipe([[-0.41, 0.13, -0.12], [-0.1, 0.15, -0.14], [0.2, 0.14, -0.13], [0.41, 0.13, -0.12]], 0.012), C.rubber); },
    plant: function (m) { var G = [0x2f8f45, 0x3fae55, 0x25733a, 0x63b85a]; for (var i = 0; i < 13; i++) { var a = i * 2.4, r = i / 13; m.add(leaf(0.3 + r * 0.26, 0.085 + (i % 3) * 0.015, 1.7 - r * 1.1), G[i % 4], 0, -0.3, 0, 0, a, 0); } m.add(cyl(0.009, 0.014, 0.4, 6), 0x3d7a3a, 0, -0.1, 0); for (i = 0; i < 4; i++) m.add(sph(0.022, 8, 6), 0xd8587f, Math.cos(i * 1.7) * 0.04, 0.1 + i * 0.03, Math.sin(i * 1.7) * 0.04); },
    vine: function (m) { [-0.05, 0.03].forEach(function (x, j) { m.add(pipe([[x, 0.45, 0], [x + 0.03, 0.2, 0.02], [x - 0.03, -0.1, 0.015], [x + 0.015, -0.45 + j * 0.14, 0.025]], 0.008), 0x3b6b34); for (var i = 0; i < 9 - j; i++) m.add(leaf(0.11, 0.07, 1.1), i % 2 ? 0x2e8f45 : 0x4aa552, x + (i % 2 ? 0.014 : -0.014), 0.4 - i * 0.095, 0.015, 2.2, 0, (i % 2 ? -0.9 : 0.9)); }); },
    crate: function (m) { m.add(cbox(0.34, 0.34, 0.34, 0.012), 0xffffff); [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { m.add(cbox(0.05, 0.36, 0.05, 0.01), 0xb8b8b8, a * 0.158, 0, b * 0.158); m.add(cbox(0.27, 0.045, 0.05, 0.01), 0xb8b8b8, 0, a * 0.158, b * 0.158); m.add(cbox(0.05, 0.045, 0.27, 0.01), 0xb8b8b8, a * 0.158, b * 0.158, 0); }); m.add(cbox(0.12, 0.08, 0.01, 0.003), 0xffffff, 0, 0.02, a * 0.173); m.add(cbox(0.08, 0.012, 0.012, 0.003), 0x303030, 0, 0.03, a * 0.175); m.add(cbox(0.08, 0.012, 0.012, 0.003), 0x303030, 0, 0.008, a * 0.175); }); },
    mast: function (m) { m.add(cyl(0.022, 0.032, 0.8, 10), C.light); m.add(cyl(0.12, 0.14, 0.05, 14), C.dark, 0, -0.37, 0); for (var i = 0; i < 3; i++) { var a = i / 3 * PI * 2; m.add(cyl(0.01, 0.01, 0.34, 6), C.gun, Math.cos(a) * 0.06, -0.21, Math.sin(a) * 0.06, Math.sin(a) * -0.42, 0, Math.cos(a) * 0.42); } m.add(cbox(0.1, 0.13, 0.07, 0.015), C.gun, 0, 0.05, 0.03); m.add(cyl(0.045, 0.045, 0.08, 12), C.dark, 0, 0.36, 0); },
    dish: function (m) { m.add(new T.SphereGeometry(0.32, 22, 8, 0, PI * 2, 0, 0.9), C.light); m.add(flip(new T.SphereGeometry(0.314, 22, 8, 0, PI * 2, 0, 0.9)), C.white); m.add(tor(0.251, 0.012, 6, 30), C.light, 0, 0.199, 0, PI / 2); for (var i = 0; i < 3; i++) { var a = i / 3 * PI * 2; m.add(cyl(0.006, 0.006, 0.3, 5), C.dark, Math.cos(a) * 0.12, 0.09, Math.sin(a) * 0.12, Math.sin(a) * 0.86, 0, -Math.cos(a) * 0.86); } m.add(cyl(0.035, 0.02, 0.07, 12), C.dark, 0, -0.01, 0); },
    hotPipe: function (m) { m.add(cyl(0.11, 0.11, 0.95, 18), 0x4a3a36); [-0.45, -0.17, 0.17, 0.45].forEach(function (y) { m.add(cyl(0.145, 0.145, 0.045, 18), C.gun, 0, y, 0); }); m.add(cbox(0.2, 0.1, 0.16, 0.02), C.dark, 0.06, 0, 0); m.add(cyl(0.02, 0.02, 0.12, 8), C.copper, -0.13, 0.3, 0, 0, 0, PI / 2); },
    hotBand: function (m) { [-0.31, 0.31].forEach(function (y) { m.add(cyl(0.114, 0.114, 0.1, 18), 0xffffff, 0, y, 0); }); },
    clamp: function (m) { [-0.46, -0.15, 0.15, 0.46].forEach(function (y) { m.add(cbox(0.15, 0.06, 0.15, 0.015), C.gun, 0, y, 0); }); m.add(cbox(0.03, 0.95, 0.1, 0.008), C.dark, -0.055, 0, 0); m.add(cyl(0.02, 0.02, 0.95, 8), C.rubber, -0.02, 0, 0.065); m.add(cyl(0.02, 0.02, 0.95, 8), C.rubber, -0.02, 0, -0.065); },
    tendril: function (m) { var p = [[0, -0.28, 0], [0.05, -0.12, 0.02], [0.0, 0.06, 0.05], [-0.07, 0.2, 0.02], [-0.04, 0.3, -0.04]]; for (var i = 0; i < 4; i++) m.add(pipe([p[i], [(p[i][0] + p[i + 1][0]) / 2 + 0.008, (p[i][1] + p[i + 1][1]) / 2, (p[i][2] + p[i + 1][2]) / 2], p[i + 1]], 0.05 - i * 0.012), 0xffffff); for (i = 0; i < 6; i++) { var q = p[i % 4]; m.add(sph(0.022 - i * 0.002, 8, 6), 0xffffff, q[0] + (i % 2 ? 0.035 : -0.035), q[1] + 0.03, q[2] + 0.02); } m.add(sph(0.035, 10, 8), 0xffffff, -0.04, 0.31, -0.045); },
    blob: function (m) { m.add(sph(0.11, 14, 10), 0xffffff); for (var i = 0; i < 9; i++) { var a = i * 2.4, r = 0.05 + (i % 3) * 0.03; m.add(sph(0.034 + (i % 4) * 0.008, 9, 7), 0xffffff, Math.cos(a) * r, Math.sin(a) * r, 0.075 - r * 0.25); } },
    console: function (m) { m.add(cbox(0.7, 0.62, 0.24, 0.03), C.white, 0, -0.1, -0.03); m.add(prism([[-0.15, 0.2], [0.17, 0.2], [0.17, 0.26], [-0.15, 0.41]], 0.7), C.gun, 0, 0, 0, 0, -PI / 2, 0); m.add(cbox(0.74, 0.07, 0.3, 0.015), C.dark, 0, -0.375, 0); [-0.18, 0.18].forEach(function (x) { m.add(cbox(0.28, 0.36, 0.02, 0.008), C.light, x, -0.1, 0.095); m.add(cbox(0.1, 0.018, 0.02, 0.004), C.dark, x, 0.03, 0.11); }); [-1, 1].forEach(function (s) { m.add(cbox(0.035, 0.6, 0.27, 0.01), C.teal, s * 0.345, -0.08, -0.01); }); },
    eyeBox: function (m) { m.add(cbox(0.5, 0.5, 0.05, 0.03), C.black); m.add(tor(0.2, 0.022, 8, 30), C.gun, 0, 0, 0.028); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { m.add(cbox(0.1, 0.1, 0.07, 0.02), C.dark, q[0] * 0.2, q[1] * 0.2, 0.01); m.add(cyl(0.014, 0.014, 0.02, 6), C.light, q[0] * 0.2, q[1] * 0.2, 0.05, PI / 2); }); }
  };
  function spike(k, n, len, up) { for (var i = 0; i < n; i++) { var x = (i / (n - 1) - 0.5) * 0.86, l = len * (0.45 + 0.55 * Math.abs(Math.sin(i * 2.3 + 1))); k.add(new T.ConeGeometry(0.035 + 0.02 * (i % 2), l, 6), 0xffffff, x, up ? l / 2 : -l / 2, (i % 3) * 0.02, up ? 0 : PI, i, 0); } }
  Object.assign(DECOR, {
    // Derin Kriyo
    icicle: function (m) { spike(m, 9, 0.5, false); m.add(cbox(0.92, 0.05, 0.07, 0.02), 0xffffff, 0, 0.01, 0.01); },
    podOld: function (m) { m.add(cyl(0.2, 0.2, 0.92, 18), 0x3a4a58); m.add(cbox(0.32, 0.94, 0.16, 0.03), C.dark, 0, 0, -0.13); [-1, 1].forEach(function (s) { m.add(cbox(0.05, 0.9, 0.07, 0.015), C.light, s * 0.19, 0, 0.09); }); m.add(cyl(0.24, 0.25, 0.08, 18), C.light, 0, 0.49, 0); m.add(cyl(0.25, 0.27, 0.1, 18), C.gun, 0, -0.48, 0); [[0.08, 0.3, 0.09], [-0.06, 0.12, 0.13], [0.1, -0.1, 0.1], [-0.1, -0.28, 0.12], [0.02, 0.42, 0.08]].forEach(function (q) { m.add(new T.IcosahedronGeometry(q[2], 0), 0xd5f1ff, q[0], q[1], 0.15, q[0] * 9, q[1] * 7, 0, 1, 0.8, 0.5); }); },
    snow: function (m) { [[0, 0, 0.34], [0.26, 0.1, 0.22], [-0.24, -0.08, 0.26], [0.05, -0.22, 0.2]].forEach(function (q) { m.add(sph(q[2], 14, 8), 0x8fb0c6, q[0], -0.02, q[1], 0, 0, 0, 1, 0.42, 0.9); }); },
    // Kovan Ağı
    comb: function (m) { for (var r = 0; r < 5; r++) for (var c = 0; c < 6; c++) { if ((r * 5 + c * 3) % 7 === 0) continue; var x = (c - 2.5) * 0.125 + (r % 2) * 0.0625, y = (r - 2) * 0.108; m.add(new T.TorusGeometry(0.062, 0.014, 4, 6), 0x5a2348, x, y, 0.02 + ((r + c) % 3) * 0.012, 0, 0, PI / 6); m.add(new T.CylinderGeometry(0.06, 0.05, 0.03, 6), 0x2a0f22, x, y, 0, PI / 2); } },
    cell: function (m) { [[-0.19, 0.11], [0.06, -0.1], [0.19, 0.11], [-0.06, 0.11], [-0.31, -0.1], [0.31, -0.1]].forEach(function (q) { m.add(sph(0.045, 10, 8), 0xffffff, q[0], q[1], 0.035, 0, 0, 0, 1, 1, 0.6); }); },
    egg: function (m) { [[0, 0, 0.2], [0.23, 0.09, 0.15], [-0.2, 0.1, 0.17], [0.07, -0.21, 0.14], [-0.14, -0.17, 0.12]].forEach(function (q) { m.add(sph(q[2], 14, 12), 0xffffff, q[0], q[2] * 0.85, q[1], 0, 0, 0, 0.8, 1.25, 0.8); m.add(tor(q[2] * 0.68, 0.012, 5, 16), 0xffffff, q[0], q[2] * 1.1, q[1], PI / 2 + 0.2); }); },
    // Yankı Koridorları
    foam: function (m) { m.add(cbox(0.84, 0.84, 0.04, 0.012), C.dark); for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) m.add(new T.ConeGeometry(0.088, 0.1, 4), (r + c) % 2 ? 0x3d4a66 : 0x2c3750, (c - 2.5) * 0.132, (r - 2.5) * 0.132, 0.065, PI / 2, PI / 4, 0); },
    speaker: function (m) { m.add(cbox(0.44, 0.7, 0.16, 0.03), C.dark); [[0.15, 0.15], [-0.17, 0.11]].forEach(function (q) { m.add(tor(q[1], 0.018, 8, 26), C.light, 0, q[0], 0.085); m.add(new T.ConeGeometry(q[1] * 0.95, 0.07, 24, 1, true), 0x1a1e26, 0, q[0], 0.06, -PI / 2); m.add(flip(new T.ConeGeometry(q[1] * 0.95, 0.07, 24, 1, true)), 0x343c4c, 0, q[0], 0.06, -PI / 2); m.add(sph(q[1] * 0.32, 12, 8), C.gun, 0, q[0], 0.05, 0, 0, 0, 1, 1, 0.5); }); },
    fork: function (m) { m.add(cyl(0.14, 0.17, 0.07, 18), C.dark, 0, 0.035, 0); m.add(cyl(0.025, 0.03, 0.3, 10), C.gold, 0, 0.2, 0); m.add(tor(0.1, 0.026, 8, 18, PI), C.gold, 0, 0.45, 0, 0, 0, PI); [-1, 1].forEach(function (s) { m.add(cbox(0.05, 0.46, 0.05, 0.012), C.gold, s * 0.1, 0.67, 0); }); },
    ringGlow: function (m) { [0.5, 0.68, 0.84].forEach(function (y, i) { m.add(tor(0.19 + i * 0.05, 0.009, 6, 30), 0xffffff, 0, y, 0, PI / 2); }); },
    // Soğutma Hatları
    fins: function (m) { m.add(cbox(0.84, 0.08, 0.14, 0.02), C.gun, 0, 0.36, 0); m.add(cbox(0.84, 0.08, 0.14, 0.02), C.gun, 0, -0.36, 0); for (var i = 0; i < 15; i++) m.add(cbox(0.016, 0.66, 0.13, 0.003), i % 2 ? C.light : C.white, -0.385 + i * 0.055, 0, 0.005); m.add(pipe([[-0.4, 0.4, 0.05], [-0.46, 0.5, 0.05], [-0.4, 0.6, 0.02]], 0.026), C.copper); m.add(pipe([[0.4, -0.4, 0.05], [0.46, -0.5, 0.05], [0.4, -0.58, 0.02]], 0.026), C.copper); },
    tank: function (m) { m.add(cyl(0.2, 0.2, 0.1, 20), C.gun, 0, 0.05, 0); m.add(cyl(0.2, 0.17, 0.12, 20), C.gun, 0, 0.66, 0); m.add(cyl(0.05, 0.07, 0.1, 12), C.copper, 0, 0.76, 0); [0, 1, 2, 3].forEach(function (i) { var a = i * PI / 2 + PI / 4; m.add(cyl(0.014, 0.014, 0.52, 8), C.light, Math.cos(a) * 0.18, 0.36, Math.sin(a) * 0.18); }); m.add(pipe([[0, 0.8, 0], [0.12, 0.9, 0], [0.3, 0.86, 0], [0.36, 0.6, 0], [0.36, 0.04, 0]], 0.024), C.copper); },
    tankGlow: function (m) { m.add(cyl(0.155, 0.155, 0.48, 20), 0xffffff, 0, 0.35, 0); },
    // Çekirdek Kabuğu
    armor: function (m) { m.add(cbox(0.9, 0.9, 0.07, 0.03), 0x474e59); m.add(cbox(0.72, 0.3, 0.05, 0.02), 0x646d7a, 0, 0.2, 0.05); m.add(cbox(0.72, 0.3, 0.05, 0.02), 0x646d7a, 0, -0.2, 0.05); [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1]].forEach(function (q) { m.add(cyl(0.03, 0.03, 0.03, 6), C.light, q[0] * 0.4, q[1] * 0.4, 0.045, PI / 2); }); m.add(cbox(0.1, 0.94, 0.09, 0.02), C.dark); hazard(m, -0.42, 0.34, -0.42, 0.04, 0.05, 8); },
    armorGlow: function (m) { [-1, 1].forEach(function (s) { m.add(cbox(0.26, 0.022, 0.014, 0.004), 0xffffff, s * 0.24, 0, 0.045); }); m.add(cbox(0.016, 0.7, 0.014, 0.004), 0xffffff, 0, 0, 0.055); },
    pylon: function (m) { m.add(cbox(0.36, 0.1, 0.36, 0.03), C.dark, 0, 0.05, 0); m.add(new T.CylinderGeometry(0.06, 0.14, 0.5, 4), 0x5b6470, 0, 0.34, 0, 0, PI / 4, 0); m.add(cbox(0.2, 0.05, 0.2, 0.015), C.light, 0, 0.6, 0); [-1, 1].forEach(function (s) { m.add(cbox(0.03, 0.2, 0.07, 0.008), C.gun, s * 0.09, 0.72, 0); }); },
    orb: function (m) { m.add(sph(0.07, 16, 12), 0xffffff, 0, 0.75, 0); },
    // Kaçış Rotası: dağılan gemi
    wreck: function (m) { m.add(cbox(0.8, 0.62, 0.03, 0.01), C.dark, 0, 0, 0); m.add(cbox(0.44, 0.5, 0.03, 0.01), C.gun, -0.22, -0.05, 0.12, 0, 0.45, 0.12); m.add(cbox(0.3, 0.34, 0.03, 0.01), C.gun, 0.24, 0.12, 0.08, 0.3, -0.35, -0.2); for (var i = 0; i < 5; i++) m.add(pipe([[-0.2 + i * 0.09, 0.22, 0.03], [-0.16 + i * 0.09, 0.0, 0.13 + (i % 2) * 0.05], [-0.22 + i * 0.1, -0.24 - (i % 3) * 0.07, 0.09]], 0.012), i % 2 ? C.orange : C.rubber); },
    wreckGlow: function (m) { [[-0.2, -0.32, 0.09], [0.0, -0.38, 0.1], [0.17, -0.25, 0.1]].forEach(function (q) { m.add(new T.OctahedronGeometry(0.03, 0), 0xffffff, q[0], q[1], q[2]); }); },
    beacon: function (m) { m.add(cyl(0.12, 0.15, 0.07, 18), C.dark, 0, 0.035, 0); m.add(tor(0.1, 0.014, 6, 20), C.light, 0, 0.08, 0, PI / 2); for (var i = 0; i < 4; i++) { var a = i * PI / 2; m.add(cyl(0.007, 0.007, 0.2, 5), C.light, Math.cos(a) * 0.1, 0.17, Math.sin(a) * 0.1); } m.add(cyl(0.05, 0.11, 0.04, 16), C.dark, 0, 0.285, 0); },
    beaconGlow: function (m) { m.add(cyl(0.075, 0.075, 0.16, 16), 0xffffff, 0, 0.17, 0); },
    girder: function (m) { m.add(cbox(1.0, 0.04, 0.14, 0.008), 0x6a4a38, 0, 0.1, 0, 0, 0.3, 0.16); m.add(cbox(1.0, 0.12, 0.03, 0.006), 0x57402f, 0, 0.16, 0, 0, 0.3, 0.16); m.add(cbox(0.3, 0.05, 0.24, 0.01), C.gun, 0.2, 0.03, 0.2, 0.1, 0.8, 0.05); m.add(cbox(0.2, 0.04, 0.2, 0.01), C.dark, -0.3, 0.03, -0.12, 0, 0.4, -0.1); }
  });
  var SOFT = { plant: 1, vine: 1, snow: 1, comb: 1, foam: 1 };
  function decorGeo(n) { return model('d_' + n, DECOR[n]).m; }
  function decorMat(n) { return SOFT[n] ? soft() : metal(); }

  // havalandırma kanalı kaplaması (tünel tavanı ve yanları)
  function ductTex() {
    if (ductTex.t) return ductTex.t;
    var n = 256, c = document.createElement('canvas'); c.width = c.height = n; var g = c.getContext('2d'), i;
    g.fillStyle = '#8d97a3'; g.fillRect(0, 0, n, n); g.globalAlpha = 0.55; g.drawImage(metal().map.image, 0, 0); g.globalAlpha = 1;
    g.fillStyle = '#2b3138'; g.fillRect(0, 0, n, 5); g.fillRect(0, 0, 5, n); g.fillStyle = '#c3ccd6'; g.fillRect(5, 5, n, 3); g.fillRect(5, 5, 3, n);
    g.fillStyle = '#6d7782'; g.fillRect(52, 60, 152, 136); g.fillStyle = '#23282e'; g.fillRect(58, 66, 140, 124);
    for (i = 0; i < 7; i++) { g.fillStyle = '#7b8692'; g.fillRect(60, 70 + i * 17, 136, 9); g.fillStyle = '#b4bec9'; g.fillRect(60, 70 + i * 17, 136, 2); }
    [[24, 24], [232, 24], [24, 232], [232, 232]].forEach(function (q) { g.fillStyle = '#4a525b'; g.beginPath(); g.arc(q[0], q[1], 7, 0, 7); g.fill(); g.fillStyle = '#cfd7df'; g.beginPath(); g.arc(q[0] - 1, q[1] - 1, 4, 0, 7); g.fill(); });
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; t.userData = { keep: true }; return (ductTex.t = t);
  }
  // sahne malzeme seti kurulunca nesneleri bu modellerle değiştir
  function upgradeSet(set, wallH) {
    var t = set.createTerminalMesh, f = set.createFanMesh, e = set.createExitMesh;
    set.createTerminalMesh = function () { return upgradeTerminal(t()); };
    set.createFanMesh = function () { return upgradeFan(f()); };
    set.createExitMesh = function () { return upgradeExit(e(), wallH()); };
    return set;
  }
  W.Models3D = { upgradeSet: upgradeSet, cardDoor: cardDoor, laserGate: laserGate, crate: crate, cameraArm: cameraArm, scoutMesh: scoutMesh, keyCard: keyCard, dataChip: dataChip, decorGeo: decorGeo, decorMat: decorMat, ductTex: ductTex, mergeParts: mergeParts };
})(window);
