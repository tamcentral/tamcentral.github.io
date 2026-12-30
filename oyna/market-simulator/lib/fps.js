/* GameVerse 3D birinci şahıs kiti (three.js üzerinde): ızgara harita, duvar çarpışması, fare ile bakış, dokunmatik kontroller */
const FPS = (() => {
  const q = new URLSearchParams(location.search);
  const demo = q.has('demo');
  /* tuval üzerinde çizilen doku */
  let onAdapt = null; const maxPR = () => devicePixelRatio || 1;
  function tex(draw, w = 256, h = 256, rx = 1, ry = 1) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 16; t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function noise(x, w, h, base, amt, n = 4000, sz = 2) { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const v = (Math.random() - .5) * amt; x.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`; x.fillRect(Math.random() * w, Math.random() * h, sz, sz); } }
  /* yüz yüze dönen sprite (karakterler için) */
  function sprite(draw, w = 256, h = 512, sw = 1.6, sh = 3.2) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); m.scale.set(sw, sh, 1); m.userData.canvas = c; m.userData.tex = t; return m;
  }
  /* çok parçalı modelleri tek ağda birleştirir (az çizim çağrısı = akıcı) */
  function rbox(w, h, d, r = .02, seg = 2) {
    r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
    s.moveTo(-x, -y - 0); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: d - r * 2, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: seg, curveSegments: 3 }); g.translate(0, 0, -(d - r * 2) / 2); return g;
  }
  function prof(pts, th, bev = .006) { /* yandan görünüş çizgisinden kalın parça: x = ileri, y = yukarı */
    const s = new THREE.Shape(); pts.forEach((p, i) => i ? (p.length === 4 ? s.quadraticCurveTo(...p) : s.lineTo(...p)) : s.moveTo(...p)); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: th - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 8 }); g.translate(0, 0, -(th - bev * 2) / 2); g.rotateY(Math.PI / 2); return g;
  }
  function builder() {
    const P = [], N = [], C = [], c = new THREE.Color(), m = new THREE.Matrix4(), e = new THREE.Euler(), q = new THREE.Quaternion();
    const api = { add(geo, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
      const g = geo.index ? geo.toNonIndexed() : geo.clone(); m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)); g.applyMatrix4(m); c.set(col);
      const a = g.attributes.position.array, n = g.attributes.normal.array; for (let i = 0; i < a.length; i++) { P.push(a[i]); N.push(n[i]); } for (let i = 0; i < a.length; i += 3) C.push(c.r, c.g, c.b); return api; },
    mesh(mat = {}) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
      return new THREE.Mesh(g, new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: .8 }, mat))); } };
    return api;
  }
  /* metal yüzeylere yansıma verecek basit gökyüzü */
  function envMap(renderer, top, mid, low) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, top); g.addColorStop(.48, mid); g.addColorStop(.52, low); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(0, 0, 64, 128); x.fillStyle = 'rgba(255,255,255,.95)'; x.fillRect(12, 14, 12, 9); x.fillRect(40, 26, 8, 6);
    const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; const p = new THREE.PMREMGenerator(renderer), r = p.fromEquirectangular(t).texture; p.dispose(); t.dispose(); return r;
  }
  /* kendi renderer'i olan oyunlar icin: golge + akicilik ayari */
  function tuner(renderer, scene) { let F = 0, A = 0, L = 0, skip = 1, pr = maxPR(); const noSh = () => { if (!renderer.shadowMap.enabled) return; renderer.shadowMap.enabled = false; scene.traverse(m => { if (m.isLight) m.castShadow = false; if (m.material) [].concat(m.material).forEach(k => k.needsUpdate = true); }); };
    return dt => { if (demo) return; F++; A += dt; if (A < 1.2 || F < 3) return; const fps = F / A; F = A = 0; if (document.hidden || skip-- > 0) return; skip = 0; if (fps >= 43 || L > 5) return; L++; if (L === 1) { document.documentElement.classList.add('lite'); if (fps >= 30) return; }
      if (fps < 18) { pr = Math.max(.5, pr * .5); noSh(); L += 2; } else if (fps < 30) { pr = Math.max(.6, pr * .7); if (L > 1) noSh(); } else if (L === 2) noSh(); else pr = Math.max(.65, pr * .82); renderer.setPixelRatio(pr); }; }
  function tune(renderer, scene, shadows) { if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; } /* çözünürlüğü yarıya düşüren eski ayar kapalı: hızı js/hiz.js yönetir */ }
  function sunShadow(sun, r, size = 1024) { sun.castShadow = true; sun.shadow.mapSize.set(size, size); const c = sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 160; sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; const off = sun.position.clone().setLength(60); return (x, z, y = 0) => { x = Math.round(x); z = Math.round(z); sun.target.position.set(x, y, z); sun.target.updateMatrixWorld(); sun.position.set(x, y, z).add(off); }; }
  function shade2d(x, w, h) { x.save(); x.globalCompositeOperation = 'source-atop'; let g = x.createLinearGradient(w * .1, 0, w * .9, 0); g.addColorStop(0, 'rgba(255,240,215,.26)'); g.addColorStop(.4, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,25,.5)'); x.fillStyle = g; x.fillRect(0, 0, w, h); g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.42)'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.045)'; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } x.restore(); }
  function skyDome(scene, cx, cz, top, mid, low, r = 180) { const t = tex((x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(.5, mid); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const a = Math.random() * w, b = h * (.2 + Math.random() * .24), n = 14 + Math.random() * 14; for (let q = 0; q < n; q++) { const X = a + (Math.random() - .5) * 120, Y = b + (Math.random() - .5) * 16, s = 8 + Math.random() * 20; for (const o of [0, w, -w]) { const k = x.createRadialGradient(X + o, Y, 0, X + o, Y, s); k.addColorStop(0, 'rgba(255,255,255,.34)'); k.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = k; x.fillRect(X + o - s, Y - s, s * 2, s * 2); } } } }, 1024, 512);
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); m.position.set(cx, 0, cz); m.renderOrder = -1; scene.add(m); return m; }
  function tree3d(leaf = '#3f8a3a') { const b = builder(), c = new THREE.Color(leaf), k = new THREE.Color(); b.add(new THREE.CylinderGeometry(.2, .42, 3.2, 8), '#5f4226', 0, 1.6, 0); for (let i = 0; i < 4; i++) b.add(new THREE.CylinderGeometry(.06, .13, 1.6, 5), '#543a20', Math.cos(i * 1.57) * .5, 3.1, Math.sin(i * 1.57) * .5, Math.sin(i * 1.57) * .7, 0, -Math.cos(i * 1.57) * .7);
    for (let i = 0; i < 15; i++) { const a = Math.random() * 6.28, r = .3 + Math.random() * 1.35, y = 3.6 + Math.random() * 2.1; k.copy(c).offsetHSL((Math.random() - .5) * .04, 0, (y - 4.6) * .055 + (Math.random() - .5) * .04); b.add(new THREE.IcosahedronGeometry(.75 + Math.random() * .55, 1), k.clone(), Math.cos(a) * r, y, Math.sin(a) * r, Math.random(), Math.random()); } const m = b.mesh({ roughness: .95, envMapIntensity: .3 }); m.castShadow = m.receiveShadow = true; return m; }
  /* gercek 3B karakter (ogretmen, komsu): yuruyus + kizginlik animasyonlu */
  function person(o) { return window.MDL && MDL[o.model] ? personM(o) : personOld(o); }
  function personM(o) { const g = new THREE.Group(), root = new THREE.Group(), P = {}, sp = new THREE.SphereGeometry(1, 14, 10); g.add(root);
    for (const [n, x, y] of [['lL', -.12, .95], ['lR', .12, .95], ['b', 0, 0], ['h', 0, 1.76], ['aL', -.232, 1.455], ['aR', .232, 1.455]]) { const p = mdl(o.model, n, {}, { envMapIntensity: .35 }); p.children.forEach(m => m.castShadow = true); p.position.set(x, y, 0); root.add(p); P[n] = p; }
    const H = P.h, lm = new THREE.MeshStandardMaterial({ color: o.lips || '#a8293a', roughness: .45 }); if (o.lips !== 0) for (const [y, w, h] of [[-.0885, .033, .0068], [-.1035, .029, .0085]]) { const q = new THREE.Mesh(sp, lm); q.scale.set(w, h, .0105); q.position.set(0, y, -.1455); H.add(q); }
    const mkE = (c, k) => { const e = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c }), w = new THREE.MeshBasicMaterial({ color: '#fff' }); for (const s of [-1, 1]) { const q = new THREE.Mesh(sp, m); q.scale.set(.0118 * k, .0118 * k, .006); q.position.set(s * .052, .034, -.1345); const t = new THREE.Mesh(sp, w); t.scale.setScalar(.0032); t.position.set(s * .052 + .004, .039, -.1405); e.add(q, t); } H.add(e); return e; };
    P.e0 = mkE(o.eye || '#2a1a10', 1); P.e1 = mkE('#ff1a1a', 1.12); for (const s of [-1, 1]) { const q = mdl(o.model, 'k'); q.position.set(s * .055, .092, -.150); q.scale.x = s; H.add(q); P[s < 0 ? 'k0' : 'k1'] = q; }
    return personRig(o, g, root, P, .078, .093); }
  function personOld(o) { const g = new THREE.Group(), root = new THREE.Group(); g.add(root); const sp = new THREE.SphereGeometry(1, 18, 14), hs = new THREE.SphereGeometry(1, 18, 12, 0, 6.3, 0, 1.6), cap = (r, l) => new THREE.CapsuleGeometry(r, l, 5, 12), cy = (a, b, h) => new THREE.CylinderGeometry(a, b, h, 18), P = {}, sk = o.skin, D = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
    const part = (n, b, x, y, z) => { const p = new THREE.Group(), m = b.mesh({ roughness: .8, envMapIntensity: .3 }); m.castShadow = true; p.add(m); p.position.set(x, y, z); root.add(p); P[n] = p; return p; };
    for (const s of [-1, 1]) { const b = builder(), lc = o.skirt ? sk : o.pants; b.add(cap(.1, .3), lc, 0, -.22, 0).add(cap(.08, .3), D(lc, .95), 0, -.6, 0).add(rbox(.15, .11, .3, .05), o.shoes, 0, -.86, -.06).add(rbox(.16, .04, .31, .015), '#111', 0, -.92, -.06); if (o.skirt) b.add(rbox(.05, .1, .05, .01), '#111', 0, -.88, .09); part(s < 0 ? 'lL' : 'lR', b, s * .12, .95, 0); }
    { const b = builder(), c = o.top; b.add(cap(.2, .3), c, 0, 1.3, 0, 0, 0, 0, 1.12, 1, .78).add(sp, c, -.24, 1.48, 0, 0, 0, 0, .1).add(sp, c, .24, 1.48, 0, 0, 0, 0, .1).add(cy(.062, .075, .14), sk, 0, 1.6, 0);
      if (o.belly) b.add(sp, o.shirt || c, 0, 1.17, -.045, 0, 0, 0, .21, .24, .165);
      if (o.skirt) { b.add(cy(.19, .33, .62), o.skirt, 0, .83, 0, 0, 0, 0, 1, 1, .85); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; b.add(cap(.012, .5), D(o.skirt, .75), Math.cos(a) * .27, .82, Math.sin(a) * .23, -Math.sin(a) * .2, 0, Math.cos(a) * .22); } b.add(cy(.2, .2, .06), '#1a1a1a', 0, 1.13, 0, 0, 0, 0, 1, 1, .8); for (let i = 0; i < 4; i++) b.add(sp, '#f3e6b0', 0, 1.2 + i * .085, -.165 + i * .004, 0, 0, 0, .012); for (const s of [-1, 1]) b.add(rbox(.12, .05, .03, .01), '#fff', s * .06, 1.535, -.12, -.3, 0, s * -.5); for (let i = 0; i < 11; i++) { const a = 3.5 + i * .24; b.add(sp, '#f5f0e6', Math.cos(a) * .1, 1.52 + Math.cos(i * .57 - 2.8) * .03, Math.sin(a) * .1 - .02, 0, 0, 0, .014); } }
      else { b.add(cy(.215, .2, .16), o.pants, 0, 1.0, 0, 0, 0, 0, 1, 1, .8).add(cy(.217, .217, .045), '#3a2413', 0, 1.07, 0, 0, 0, 0, 1, 1, .82).add(rbox(.06, .05, .02, .008), '#d9b14a', 0, 1.07, -.19); for (const s of [-1, 1]) b.add(rbox(.14, .46, .06, .025), o.vest, s * .13, 1.33, -.135, 0, s * .28, s * .03).add(rbox(.13, .44, .3, .05), D(o.vest, .9), s * .175, 1.32, .02); b.add(rbox(.34, .46, .08, .03), D(o.vest, .85), 0, 1.32, .13); }
      part('b', b, 0, 0, 0); }
    { const b = builder(), h = o.hair; b.add(sp, sk, 0, .02, 0, 0, 0, 0, .15, .19, .165).add(sp, sk, 0, -.07, -.03, 0, 0, 0, .12, .11, .12).add(sp, D(sk, .92), 0, -.005, -.17, 0, 0, 0, .026, .036, .034); for (const s of [-1, 1]) b.add(sp, sk, s * .152, 0, .01, 0, 0, 0, .025, .045, .03).add(sp, '#fff', s * .055, .04, -.135, 0, 0, 0, .031, .024, .02).add(sp, D(sk, .8), s * .055, .066, -.135, 0, 0, 0, .034, .012, .022); b.add(rbox(.075, .012, .02, .005), '#8a2a2a', 0, -.095, -.142);
      if (o.bun) { b.add(hs, h, 0, .045, .012, .28, 0, 0, .168, .185, .185).add(sp, h, 0, .2, .1, 0, 0, 0, .095).add(sp, D(h, .8), 0, .19, .1, 0, 0, 0, .1, .02, .1).add(cap(.006, .26), '#d9b14a', 0, .21, .1, 0, 0, 1.2); for (const s of [-1, 1]) b.add(sp, h, s * .125, .1, -.06, 0, 0, s * .4, .05, .1, .08).add(sp, '#f5f0e6', s * .155, -.06, .01, 0, 0, 0, .013); }
      else { for (const s of [-1, 1]) b.add(sp, h, s * .13, .05, .04, 0, 0, 0, .04, .085, .1); b.add(sp, h, 0, .03, .1, 0, 0, 0, .13, .12, .08); for (let i = 0; i < 5; i++) b.add(cap(.008, .2), h, -.05 + i * .025, .2, .0, 1.5, 0, .1); for (const s of [-1, 1]) b.add(cap(.022, .05), h, s * .035, -.06, -.155, 0, 0, s * 1.1).add(sp, h, s * .08, -.078, -.142, 0, 0, 0, .018); }
      if (o.glasses) { for (const s of [-1, 1]) b.add(new THREE.TorusGeometry(.042, .007, 8, 20), '#1a1a1a', s * .056, .038, -.165).add(rbox(.006, .008, .16, .002), '#1a1a1a', s * .128, .045, -.08); b.add(rbox(.03, .008, .008, .002), '#1a1a1a', 0, .042, -.17); }
      const H = part('h', b, 0, 1.76, 0), mkE = c => { const e = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: c }); for (const s of [-1, 1]) { const q = new THREE.Mesh(sp, m); q.scale.set(.013, .015, .01); q.position.set(s * .053, .038, -.153); e.add(q); } H.add(e); return e; }; P.e0 = mkE('#1a120c'); P.e1 = mkE('#ff1a1a'); for (const s of [-1, 1]) { const q = new THREE.Mesh(rbox(.066, .015, .02, .006), new THREE.MeshStandardMaterial({ color: D(h, .8), roughness: .9 })); q.position.set(s * .057, .095, -.15); H.add(q); P[s < 0 ? 'k0' : 'k1'] = q; } }
    for (const s of [-1, 1]) { const b = builder(), c = o.sleeve || o.top; b.add(cap(.066, .22), c, 0, -.14, 0).add(cap(.05, .2), o.roll ? sk : c, 0, -.4, 0).add(cy(.058, .058, .04), o.roll ? c : '#fff', 0, o.roll ? -.3 : -.53, 0).add(sp, sk, 0, -.59, 0, 0, 0, 0, .046, .06, .035); for (let i = 0; i < 4; i++) b.add(cap(.011, .05), sk, -.026 + i * .017, -.65, -.008, .3); if (o.item === 'cetvel' && s > 0) { b.add(rbox(.07, .98, .014, .004), '#e0ad4a', 0, -.62, -.42, 1.5); for (let i = 0; i < 18; i++) b.add(rbox(i % 5 ? .018 : .032, .004, .018, .001), '#5a3a10', .02, -.62 + .0035 * i, -.88 + i * .05, 1.5); } part(s < 0 ? 'aL' : 'aR', b, s * .27, 1.48, 0); }
    return personRig(o, g, root, P, .082, .098); }
  function personRig(o, g, root, P, ky1, ky0) { root.scale.setScalar(o.scale || 1.4); let ph = 0; g.userData = { root, P, angry(v) { P.e0.visible = !v; P.e1.visible = !!v; P.k0.rotation.z = v ? -.5 : -.08; P.k1.rotation.z = v ? .5 : .08; P.k0.position.y = P.k1.position.y = v ? ky1 : ky0; g.userData.v = v; },
      tick(dt, mv, fast, hit) { ph += dt * (fast ? 13 : 7.5) * (mv ? 1 : 0); const s = Math.sin(ph) * (mv ? (fast ? .85 : .5) : 0); P.lL.rotation.x += (s - P.lL.rotation.x) * .4; P.lR.rotation.x += (-s - P.lR.rotation.x) * .4; const v = g.userData.v; P.aL.rotation.x += ((v ? 1.2 : -s * .8) - P.aL.rotation.x) * .25; P.aR.rotation.x += ((hit ? 2.5 : o.item ? .7 - s * .3 : v ? 1.35 : s * .8) - P.aR.rotation.x) * .35; P.aL.rotation.z = -.12; P.aR.rotation.z = .12; root.rotation.x = -(mv ? (fast ? .16 : .04) : 0); root.position.y = -(o.half || 1.75) + Math.abs(Math.cos(ph)) * (mv ? .06 : 0); P.h.rotation.z = Math.sin(ph * .5) * .05; } }; g.userData.angry(false); g.userData.tick(.01, 0); return g; }
  /* yakalanma ani: karakter yuzunu kameraya dayar, ekran titrer */
  function grab(p, cam, half, sc, dt) { const G = p.userData; if (!G.gr) { G.gr = 1e-4; G.gy = new THREE.Euler().setFromQuaternion(cam.quaternion, 'YXZ').y; G.angry(true); } G.gr += dt; const k = Math.min(1, G.gr * 5), e = 1 - Math.pow(1 - k, 3), hy = 1.78 * sc, y = G.gy, d = 1.45 - e * .6, sh = Math.max(0, .06 - G.gr * .03);
    cam.position.y += (hy - .03 - cam.position.y) * Math.min(1, dt * 14); p.position.set(cam.position.x - Math.sin(y) * d, half, cam.position.z - Math.cos(y) * d); p.rotation.y = y + Math.PI; G.tick(dt, 0, true, true); G.P.aL.rotation.x = 2.3; G.root.rotation.x = -.1; G.P.h.rotation.z = Math.sin(G.gr * 38) * .1; cam.rotation.set((Math.random() - .5) * sh, y + (Math.random() - .5) * sh, (Math.random() - .5) * sh, 'YXZ'); }
  function create(o) {
    const map = o.map.map(r => r.split('')), H = map.length, W = map[0].length, S = o.cell || 4, WH = o.wallH || 3.2;
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: demo });
    renderer.setPixelRatio(maxPR()); renderer.setSize(innerWidth, innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = o.exposure || 1.1;
    if (o.shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; }
    document.body.appendChild(renderer.domElement);
    /* grafik yükseltmesi: sinematik renk, vinyet ve hafif film greni (GPU'yu yormayan katmanlar) */
    renderer.domElement.style.filter = 'contrast(1.07) saturate(1.1)';
    if (!document.getElementById('fxPost')) { const st = document.createElement('style'); st.textContent = `#fxPost{position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(0,0,0,.42) 100%)}#fxGrain{position:fixed;inset:-50%;pointer-events:none;z-index:6;opacity:.06;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:fxg 1s steps(4) infinite}@keyframes fxg{25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-1%,3%)}}`;
      document.head.appendChild(st); const a = document.createElement('div'); a.id = 'fxPost'; const b = document.createElement('div'); b.id = 'fxGrain'; document.body.append(a, b); }
    const scene = new THREE.Scene(); scene.background = new THREE.Color(o.bg || '#000'); if (o.fog) scene.fog = new THREE.Fog(o.fog[0], o.fog[1], o.fog[2]);
    const camera = new THREE.PerspectiveCamera(o.fov || 72, innerWidth / innerHeight, .05, 400); scene.add(camera);
    scene.add(new THREE.HemisphereLight(o.sky || 0xcfe0ff, o.ground || 0x4a3626, o.hemi ?? .22));
    addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
    /* kasmasın diye: kare hızı düşerse önce çözünürlük, sonra gölge azalır */
    const adapt = tuner(renderer, scene);
    const isWall = (cx, cz) => cx < 0 || cz < 0 || cx >= W || cz >= H || (o.solid || '#').includes(map[cz][cx]);
    const cellOf = (x, z) => [Math.floor(x / S), Math.floor(z / S)];
    const center = (cx, cz) => new THREE.Vector3(cx * S + S / 2, 0, cz * S + S / 2);
    /* zemin + tavan */
    if (o.floorTex) { const f = new THREE.Mesh(new THREE.PlaneGeometry(W * S, H * S), new THREE.MeshStandardMaterial({ map: o.floorTex, roughness: .62, metalness: .04, bumpMap: o.floorTex, bumpScale: .045 })); o.floorTex.repeat.set(W * S / (o.floorRep || 4), H * S / (o.floorRep || 4)); f.rotation.x = -Math.PI / 2; f.position.set(W * S / 2, 0, H * S / 2); f.receiveShadow = true; scene.add(f); }
    if (o.ceilTex) { const c = new THREE.Mesh(new THREE.PlaneGeometry(W * S, H * S), new THREE.MeshStandardMaterial({ map: o.ceilTex, roughness: 1, bumpMap: o.ceilTex, bumpScale: .03 })); o.ceilTex.repeat.set(W * S / 4, H * S / 4); c.rotation.x = Math.PI / 2; c.position.set(W * S / 2, WH, H * S / 2); scene.add(c); }
    /* duvarlar: karakter → doku eşlemesi, her tür tek InstancedMesh */
    const groups = {};
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) { const ch = map[z][x]; if (o.walls[ch]) (groups[ch] = groups[ch] || []).push([x, z]); }
    const wallMeshes = [];
    for (const ch in groups) {
      const def = o.walls[ch], h = def.h || WH, mat = new THREE.MeshStandardMaterial({ map: def.tex, roughness: def.rough ?? .82, color: def.color || '#fff', bumpMap: def.tex, bumpScale: .035 });
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(S, h, S), mat, groups[ch].length); const m4 = new THREE.Matrix4();
      groups[ch].forEach(([x, z], i) => { m4.makeTranslation(x * S + S / 2, h / 2, z * S + S / 2); im.setMatrixAt(i, m4); });
      im.castShadow = im.receiveShadow = !!o.shadows; scene.add(im); wallMeshes.push(im);
    }
    function free() { const a = []; for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (!isWall(x, z)) a.push([x, z]); return a; }
    /* en kısa yol (BFS) */
    function path(a, b) {
      const k = (x, z) => z * W + x, prev = new Map([[k(...a), -1]]), Q = [a];
      while (Q.length) { const [x, z] = Q.shift(); if (x === b[0] && z === b[1]) break;
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, nz = z + dz; if (isWall(nx, nz) || prev.has(k(nx, nz))) continue; prev.set(k(nx, nz), k(x, z)); Q.push([nx, nz]); } }
      if (!prev.has(k(...b))) return null; const out = []; let c = k(...b); while (c !== -1) { out.unshift([c % W, Math.floor(c / W)]); c = prev.get(c); } return out;
    }
    /* görüş hattı */
    function los(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / (S / 4)); for (let i = 1; i < n; i++) { const t = i / n; const [cx, cz] = cellOf(ax + (bx - ax) * t, az + (bz - az) * t); if (isWall(cx, cz)) return false; } return true; }
    /* daire–ızgara çarpışması ile hareket */
    function move(p, dx, dz, r = .35) {
      const tryAx = (nx, nz) => { const x0 = Math.floor((nx - r) / S), x1 = Math.floor((nx + r) / S), z0 = Math.floor((nz - r) / S), z1 = Math.floor((nz + r) / S);
        for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (isWall(x, z)) { const qx = Math.max(x * S, Math.min(nx, x * S + S)), qz = Math.max(z * S, Math.min(nz, z * S + S)); if ((nx - qx) ** 2 + (nz - qz) ** 2 < r * r) return false; } return true; };
      if (tryAx(p.x + dx, p.z)) p.x += dx; if (tryAx(p.x, p.z + dz)) p.z += dz;
    }
    onAdapt = adapt;
    return { renderer, scene, camera, map, W, H, S, WH, isWall, cellOf, center, free, path, los, move, wallMeshes, adapt };
  }
  /* oyuncu kontrolü: WASD + fare (pointer lock) + dokunmatik */
  function controls(dom, opt = {}) {
    const st = { yaw: opt.yaw || 0, pitch: 0, keys: {}, locked: false, mdx: 0, mdy: 0, fire: false, fireDown: false, joy: { x: 0, y: 0 }, sens: .0022 };
    addEventListener('keydown', e => { st.keys[e.code] = 1; if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault(); });
    addEventListener('keyup', e => st.keys[e.code] = 0);
    dom.addEventListener('mousedown', e => { if (!st.locked && opt.lock !== false && !demo) dom.requestPointerLock?.(); if (e.button === 0) { st.fire = true; st.fireDown = true; } });
    addEventListener('mouseup', e => { if (e.button === 0) st.fire = false; });
    document.addEventListener('pointerlockchange', () => st.locked = document.pointerLockElement === dom);
    addEventListener('mousemove', e => { if (st.locked) { st.mdx += e.movementX; st.mdy += e.movementY; } });
    /* telefon: görünür yürüme çubuğu (sol), bakış (boş alanda kaydır), düğmeler (sağ) */
    if (opt.touch && !demo) {
      dom.requestPointerLock = () => {}; // telefonda fare kilidi yok
      const has = opt.touch || [], css = document.createElement('style');
      css.textContent = `.tc{position:fixed;z-index:9;border-radius:50%;display:grid;place-items:center;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font:800 11px system-ui,sans-serif;background:rgba(10,14,28,.38);border:2px solid rgba(255,255,255,.4)}
.tc.on{background:rgba(154,245,90,.45);border-color:#9af55a}.tc b{font-size:22px;line-height:1}.tc span{font-size:9px;opacity:.9;margin-top:1px}.tc>div{text-align:center;pointer-events:none}
#tcJ{left:18px;bottom:92px;width:124px;height:124px}#tcK{position:absolute;left:35px;top:35px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.7);pointer-events:none}
#tc-fire{right:22px;bottom:100px;width:82px;height:82px;background:rgba(255,60,80,.42)}#tc-fire b{font-size:30px}
#tc-jump{right:116px;bottom:92px;width:56px;height:56px}#tc-reload{right:112px;bottom:158px;width:54px;height:54px}#tc-swap{right:40px;bottom:192px;width:54px;height:54px}
#tc-run{left:152px;bottom:92px;width:54px;height:54px}#tc-aim{right:112px;bottom:222px;width:54px;height:54px}#tc-nade{right:40px;bottom:256px;width:54px;height:54px}#tc-buy{left:152px;bottom:156px;width:54px;height:54px}#tc-use{left:50%;margin-left:-38px;bottom:120px;width:76px;height:76px;display:none}#tc-crouch{right:26px;bottom:104px;width:64px;height:64px}
@media(max-height:430px){#tcJ{bottom:64px;width:112px;height:112px}#tcK{left:29px;top:29px}#tc-fire{bottom:72px}#tc-jump{bottom:62px}#tc-reload{bottom:126px}#tc-swap{bottom:160px}#tc-run{bottom:62px}#tc-aim{right:178px;bottom:62px}#tc-nade{right:178px;bottom:126px}#tc-buy{bottom:126px}}`;
      document.head.appendChild(css);
      const mk = (id, h) => { const d = document.createElement('div'); d.className = 'tc'; d.id = id; d.innerHTML = h; document.body.appendChild(d); return d; };
      const J = mk('tcJ', '<div id="tcK"></div>'), K = J.firstChild; let jid = null, lid = null, l0;
      const joy = t => { const r = J.getBoundingClientRect(), R = r.width / 2; let x = (t.clientX - r.left - R) / (R * .75), y = (t.clientY - r.top - R) / (R * .75); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } st.joy.x = x; st.joy.y = y; K.style.transform = `translate(${x * R * .6}px,${y * R * .6}px)`; };
      const jend = e => { for (const t of e.changedTouches) if (t.identifier === jid) { jid = null; st.joy.x = st.joy.y = 0; K.style.transform = ''; } };
      J.addEventListener('touchstart', e => { e.preventDefault(); const t = e.changedTouches[0]; jid = t.identifier; joy(t); }, { passive: false });
      J.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === jid) joy(t); }, { passive: false });
      J.addEventListener('touchend', jend); J.addEventListener('touchcancel', jend);
      /* boş alanda parmağı kaydır = etrafa bak; ateş düğmesinden kaydırınca da bakılır */
      const lookOn = el => { el.addEventListener('touchstart', e => { e.preventDefault(); if (lid == null) { const t = e.changedTouches[0]; lid = t.identifier; l0 = [t.clientX, t.clientY]; } }, { passive: false });
        el.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === lid) { st.mdx += (t.clientX - l0[0]) * 2.4; st.mdy += (t.clientY - l0[1]) * 2; l0 = [t.clientX, t.clientY]; } }, { passive: false });
        const end = e => { for (const t of e.changedTouches) if (t.identifier === lid) lid = null; }; el.addEventListener('touchend', end); el.addEventListener('touchcancel', end); };
      lookOn(dom);
      const btn = (id, ic, tr, en, down, up) => { if (opt.ad && opt.ad[id]) [ic, tr, en] = opt.ad[id]; const d = mk('tc-' + id, `<div><b>${ic}</b><br><span>${T(tr, en)}</span></div>`); d.addEventListener('touchstart', e => { e.preventDefault(); down(d); }, { passive: false }); if (up) { const u = () => up(d); d.addEventListener('touchend', u); d.addEventListener('touchcancel', u); } return d; };
      const tap = c => () => dispatchEvent(new KeyboardEvent('keydown', { code: c })) + setTimeout(() => dispatchEvent(new KeyboardEvent('keyup', { code: c })), 60);
      const tog = c => d => { st.keys[c] = st.keys[c] ? 0 : 1; d.classList.toggle('on', !!st.keys[c]); };
      if (has.includes('fire')) lookOn(btn('fire', '🔥', 'ATEŞ', 'FIRE', d => { clearTimeout(d._t); st.fire = st.fireDown = true; d._s = performance.now(); d.classList.add('on'); }, d => { d._t = setTimeout(() => { st.fire = false; d.classList.remove('on'); }, Math.max(0, 130 - (performance.now() - d._s))); }));
      if (has.includes('reload')) btn('reload', '🔄', 'ŞARJÖR', 'RELOAD', tap('KeyR'));
      if (has.includes('swap')) { let w = 1; const n = opt.slots || 2; btn('swap', '🔫', 'SİLAH', 'WEAPON', () => { w = w % n + 1; tap('Digit' + w)(); }); }
      if (has.includes('aim')) btn('aim', '🎯', 'NİŞAN', 'AIM', tap('KeyQ'));
      if (has.includes('nade')) btn('nade', '💣', 'BOMBA', 'NADE', tap('KeyG'));
      if (has.includes('buy')) btn('buy', '🛒', 'AL', 'BUY', tap('KeyB'));
      if (has.includes('use')) btn('use', '✂️', 'ÇÖZ', 'DEFUSE', d => { st.keys.KeyE = 1; d.classList.add('on'); }, d => { st.keys.KeyE = 0; d.classList.remove('on'); });
      if (has.includes('jump')) btn('jump', '⬆️', 'ZIPLA', 'JUMP', tap('Space'));
      if (has.includes('run')) btn('run', '🏃', 'KOŞ', 'RUN', tog('ShiftLeft'));
      if (has.includes('crouch')) btn('crouch', '🧎', 'EĞİL', 'CROUCH', tog('KeyC'));
      document.querySelectorAll('.keys').forEach(k => k.textContent = T('Sol çubuk: yürü · Boş yerde parmağını kaydır: etrafa bak · Düğmeler sağda ve solda', 'Left stick: walk · Swipe anywhere: look around · Buttons on both sides'));
    }
    st.axes = () => { const k = st.keys; let f = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) - st.joy.y, s = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + st.joy.x; const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; } return [f, s]; };
    st.look = () => { const sk = st.sens * sensK; st.yaw -= st.mdx * sk; st.pitch = Math.max(-1.45, Math.min(1.45, st.pitch - st.mdy * sk)); st.mdx = st.mdy = 0; };
    st.consumeClick = () => { const f = st.fireDown; st.fireDown = false; return f; };
    return st;
  }
  /* Esc = duraklat + fare hızı ayarı */
  let sensK = (() => { try { return Math.min(3, Math.max(.3, +(localStorage.getItem('mk_sens') || 1))) || 1; } catch (e) { return 1; } })();
  function sensRow() { const d = document.createElement('label'); d.className = 'snsR'; d.innerHTML = `<span>🖱️ ${T('Bakış hızı', 'Look speed')}</span><input type="range" min=".3" max="3" step=".1" value="${sensK}"><b>${sensK.toFixed(1)}</b>`; const i = d.children[1]; i.oninput = () => { sensK = +i.value; d.lastChild.textContent = sensK.toFixed(1); try { localStorage.setItem('mk_sens', sensK); } catch (e) {} }; i.onkeydown = e => e.stopPropagation(); return d; }
  function pauser(dom, get, set) { const s = document.createElement('style'); s.textContent = '.snsR{display:flex;gap:10px;align-items:center;margin-top:16px;font-size:14px;font-weight:700;opacity:.9}.snsR input{width:150px;accent-color:#9af55a}.snsR b{min-width:26px}'; document.head.appendChild(s);
    const d = document.createElement('div'); d.className = 'ov hide'; d.id = 'pauseO'; d.innerHTML = `<h1>⏸ ${T('Duraklatıldı', 'Paused')}</h1><p>${T('Oyun seni bekliyor.', 'The game is waiting for you.')}</p><button>${T('DEVAM ET', 'RESUME')}</button>`; d.appendChild(sensRow()); document.body.appendChild(d); const b = document.getElementById('startBtn'); if (b) b.after(sensRow()); let was = false;
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) { was = true; return; } if (was && get() === 'play') { set('pause'); d.classList.remove('hide'); } was = false; });
    d.querySelector('button').onclick = () => { d.classList.add('hide'); if (get() === 'pause') set('play'); try { const r = dom.requestPointerLock?.(); r && r.catch && r.catch(() => {}); } catch (e) {} }; return () => d.classList.add('hide'); }
  /* HUD katmanı */
  function hud(css) { const s = document.createElement('style'); s.textContent = `
    html,body{margin:0;height:100%;overflow:hidden;background:#000;font-family:"Segoe UI",Inter,system-ui,sans-serif;color:#fff;user-select:none;touch-action:none}
    .lite #fxGrain{display:none!important}.lite canvas{filter:none!important}.lite *{backdrop-filter:none!important}@media(pointer:coarse){#fxGrain{display:none!important}}canvas{display:block}.ov{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:20;background:rgba(0,0,0,.7);backdrop-filter:blur(4px);padding:20px}
    .ov h1{font-size:clamp(34px,6vw,72px);margin:0 0 10px;font-weight:900;letter-spacing:-1px}.ov p{max-width:620px;line-height:1.6;opacity:.85;margin:6px 0}
    .ov button{margin-top:22px;font:800 18px inherit;font-family:inherit;padding:16px 40px;border-radius:40px;border:0;cursor:pointer;color:#111;background:#9af55a;box-shadow:0 10px 30px rgba(154,245,90,.35)}
    .ov{overflow:auto;justify-content:safe center;box-sizing:border-box}@media(max-height:430px){.ov h1{font-size:26px!important;margin:0 0 4px}.ov p{font-size:13px;line-height:1.35;margin:2px 0}.ov button{margin-top:8px;padding:9px 26px}.ov .zor{margin-top:6px}.ov .snsR{margin-top:7px}.ov .keys{margin-top:5px;line-height:1.4}}
    .keys{font-size:13px;opacity:.6;margin-top:14px;line-height:1.8}.hide{display:none!important}
    .ch{position:fixed;left:50%;top:50%;width:22px;height:22px;transform:translate(-50%,-50%);pointer-events:none;z-index:5}
    .ch::before,.ch::after{content:"";position:absolute;background:#fff;box-shadow:0 0 3px #000}.ch::before{left:10px;top:0;width:2px;height:22px}.ch::after{top:10px;left:0;height:2px;width:22px}
    ${css || ''}`; document.head.appendChild(s); }
  /* ses */
  let ac; function snd(f, d = .1, type = 'sine', v = .08, f2) { if (demo || !sesli || !isFinite(f) || !isFinite(v)) return; v = Math.max(.0001, v); try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; if (f2) o.frequency.exponentialRampToValueAtTime(f2, ac.currentTime + d); g.gain.setValueAtTime(v, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0008, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d + .02); } catch (e) {} }
  function boom(d = .25, v = .2, f = 900) { if (demo) return; try { ac = ac || new AudioContext(); const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / c.length, 2); const s = ac.createBufferSource(), g = ac.createGain(), fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = f; s.buffer = b; g.gain.value = v; s.connect(fl).connect(g).connect(ac.destination); s.start(); } catch (e) {} }
  /* katmanlı silah sesi: çatlama + gövde + tok bas + mekân yankısı (dosya yok, hepsi üretilir) */
  const GUNS = { tufek: [.17, 3400, 480, 145, 1], tabanca: [.12, 4300, 850, 190, .8], keskin: [.42, 2700, 210, 88, 1.25], pompa: [.34, 2000, 250, 74, 1.2], hafif: [.095, 3900, 850, 170, .72] }; let bus;
  function getBus(c) { if (bus && bus.c === c) return bus; const rate = c.sampleRate, n = c.createBuffer(1, rate, rate), a = n.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; const ir = c.createBuffer(2, rate * .9, rate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.4) * (i < rate * .012 ? 0 : 1); }
    const cmp = c.createDynamicsCompressor(); cmp.threshold.value = -14; cmp.ratio.value = 6; cmp.attack.value = .002; cmp.release.value = .12; const out = c.createGain(); out.gain.value = 2.1; const ws = c.createWaveShaper(), cu = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = (i / 512 - 1) * 3; cu[i] = Math.tanh(x) * .92; } ws.curve = cu; const pre = c.createGain(); pre.gain.value = 1 / 3; cmp.connect(out).connect(pre).connect(ws).connect(c.destination); const cv = c.createConvolver(); cv.buffer = ir; const wet = c.createGain(); wet.gain.value = 1.5; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; cv.connect(lp).connect(wet).connect(cmp); return bus = { c, n, cmp, cv }; }
  function gun(k, v = 1, dist = 0, ctx) { if (demo && !ctx) return; try { const c = ctx || (ac = ac || new AudioContext()); if (c.state === 'suspended' && !ctx) c.resume(); const B = getBus(c), [len, f1, f2, th, g0] = GUNS[k] || GUNS.tufek, t = c.currentTime, far = Math.max(.12, 1 - dist / 60), V = v * g0, mix = c.createGain(); mix.gain.value = V; const air = c.createBiquadFilter(); air.type = 'lowpass'; air.frequency.value = 900 + 15000 * far * far; mix.connect(air); air.connect(B.cmp); air.connect(B.cv);
    const lay = (type, fa, fb, dur, vol) => { const s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(); s.buffer = B.n; q.type = type; q.Q.value = .7; q.frequency.setValueAtTime(fa, t); q.frequency.exponentialRampToValueAtTime(fb, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(q).connect(g).connect(mix); s.start(t, Math.random() * .4, dur + .02); }; const j = .93 + Math.random() * .14;
    lay('highpass', 1700 * j, 2600, .035, .8); lay('lowpass', f1 * j, f2, len, 1); lay('bandpass', 620 * j, 260, len * .7, .8); const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(th * j, t); o.frequency.exponentialRampToValueAtTime(34, t + .16); g.gain.setValueAtTime(.95, t); g.gain.exponentialRampToValueAtTime(.0008, t + .2); o.connect(g).connect(mix); o.start(t); o.stop(t + .22); } catch (e) {} }
  let stT = 0; function step(v = .05, dist = 0) { if (demo || !sesli) return; try { ac = ac || new AudioContext(); const B = getBus(ac), t = ac.currentTime, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = B.n; q.type = 'lowpass'; q.frequency.setValueAtTime(520 + Math.random() * 260, t); q.frequency.exponentialRampToValueAtTime(130, t + .07); g.gain.setValueAtTime(v * 2 / (1 + dist * .35), t); g.gain.exponentialRampToValueAtTime(.0008, t + .085); s.connect(q).connect(g).connect(B.cmp); s.start(t, Math.random() * .5, .1); } catch (e) {} }
  function score() {} /* bağımsız oyun: skor hiçbir yere gönderilmez */
  const lang = q.get('lang') || (() => { try { return localStorage.getItem('mk_lang') || 'tr'; } catch (e) { return 'tr'; } })();
  const T = (tr, en) => lang === 'tr' ? tr : en;
  function loop(fn) { let last = performance.now(); (function f(now) { const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; if (onAdapt && raw < 2) onAdapt(raw); fn(dt, now / 1000); requestAnimationFrame(f); })(performance.now()); }
  /* koşma + dayanıklılık (stamina): Shift ile koş, bar ekranın altında ortada */
  const ST = { v: 1, rest: 0, tired: false, el: null, fov: null, shown: 0 };
  function stamBar() {
    if (ST.el) return ST.el; const st = document.createElement('style');
    st.textContent = `#stamW{position:fixed;left:50%;top:74px;transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 9px;border-radius:20px;background:rgba(8,10,20,.55);backdrop-filter:blur(4px);font:800 12px system-ui,sans-serif;color:#fff;letter-spacing:.04em;transition:opacity .4s;pointer-events:none}
#stamW .b{width:min(170px,22vw);height:8px;border-radius:5px;background:rgba(255,255,255,.15);overflow:hidden}#stamW .b i{display:block;height:100%;width:100%;border-radius:5px;background:linear-gradient(90deg,#3ddc84,#b6ff5a);box-shadow:0 0 10px rgba(130,255,120,.6);transition:background .3s}
#stamW.low .b i{background:linear-gradient(90deg,#ffb020,#ffd84d)}#stamW.tired .b i{background:linear-gradient(90deg,#ff3b5c,#ff7a7a);box-shadow:0 0 10px rgba(255,60,90,.7)}#stamW.tired{animation:stPulse .5s infinite alternate}@keyframes stPulse{to{transform:translateX(-50%) scale(1.05)}}
#stamW em{font-style:normal;min-width:64px}`;
    document.head.appendChild(st); const d = document.createElement('div'); d.id = 'stamW'; d.innerHTML = `<span>⚡</span><div class="b"><i></i></div><em></em>`; document.body.appendChild(d); return ST.el = d;
  }
  function sprint(dt, want, moving, camera) {
    const el = stamBar(); let run = want && moving && !ST.tired && ST.v > 0;
    if (run) { ST.v = Math.max(0, ST.v - dt * .26); ST.rest = .7; if (ST.v <= 0) { ST.tired = true; run = false; snd(160, .25, 'sine', .05, 90); } }
    else { ST.rest -= dt; if (ST.rest <= 0) ST.v = Math.min(1, ST.v + dt * (moving ? .13 : .2)); if (ST.tired && ST.v > .3) ST.tired = false; }
    el.querySelector('i').style.width = (ST.v * 100).toFixed(1) + '%';
    el.classList.toggle('tired', ST.tired); el.classList.toggle('low', !ST.tired && ST.v < .3);
    el.querySelector('em').textContent = ST.tired ? T('YORULDUN', 'TIRED') : run ? T('KOŞUYORSUN', 'RUNNING') : T('DAYANIKLILIK', 'STAMINA');
    ST.shown = ST.v < .999 || run ? 2 : Math.max(0, ST.shown - dt); el.style.opacity = ST.shown > 0 ? 1 : .35;
    if (camera) { if (ST.fov == null) ST.fov = camera.fov; const tf = ST.fov + (run ? 9 : 0); if (Math.abs(camera.fov - tf) > .05) { camera.fov += (tf - camera.fov) * Math.min(1, dt * 6); camera.updateProjectionMatrix(); } }
    return run;
  }
  function stamina() { return ST.v; }
  /* Blender'da yapılan modeller (models/<ad>.js): mdl('araba','govde',{boya:'#00f'}) → Group. Geometri bir kez açılır, malzemeler renk başına paylaşılır. */
  const mCache = new Map(), gCache = new Map();
  const unb = (t, C) => { const b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new C(u.buffer); };
  function mdlGeo(name, part) { const key = name + '/' + part; let r = gCache.get(key); if (r) return r;
    r = MDL[name][part].map(g => { const q = unb(g.v, Uint16Array), p = new Float32Array(g.n * 3); for (let i = 0; i < g.n * 3; i++) p[i] = q[i] / 65535 * g.s + g.lo[i % 3]; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(unb(g.q, Int8Array), 3, true)); geo.setIndex(new THREE.BufferAttribute(unb(g.i, g.b ? Uint32Array : Uint16Array), 1)); return { geo, m: g.m, p: g.p, c: g.c ? unb(g.c, Uint8Array) : null }; }); gCache.set(key, r); return r; }
  function mdl(name, part, col = {}, o = {}) { const G = new THREE.Group(); for (const g of mdlGeo(name, part)) { const c = col[g.m], k = name + g.m + (c || '') + JSON.stringify(o); let m = mCache.get(k);
      if (!m) { m = new THREE.MeshStandardMaterial({ roughness: g.p[3], metalness: g.p[4] }); if (c) m.color.set(c); else m.color.setRGB(g.p[0], g.p[1], g.p[2], THREE.LinearSRGBColorSpace); if (g.p[5]) { m.emissive.copy(m.color); m.emissiveIntensity = Math.min(1.6, g.p[5] * .6); } if (g.p[6] < 1) { m.transparent = true; m.opacity = g.p[6]; } Object.assign(m, o); m.name = g.m; mCache.set(k, m); }
      const q = new THREE.Mesh(g.geo, m); q.name = g.m; G.add(q); } return G; }
  /* aynı modelden çok sayıda: tek çizimde (InstancedMesh). yer: [[x,y,z,donus,olcek],...] */
  function mdlMany(name, part, yer, col = {}, shadow) { const G = mdl(name, part, col), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), out = new THREE.Group(); G.children.forEach(m => { const im = new THREE.InstancedMesh(m.geometry, m.material, yer.length); yer.forEach((a, i) => im.setMatrixAt(i, M.compose(new THREE.Vector3(a[0], a[1], a[2]), q.setFromAxisAngle(Y, a[3] || 0), new THREE.Vector3(1, 1, 1).multiplyScalar(a[4] || 1)))); im.castShadow = !!shadow; im.receiveShadow = true; im.frustumCulled = false; out.add(im); }); return out; }
  /* hazır araba: gövde + dönen 4 teker. userData.sur(hiz, direksiyon, dt) tekerleri çevirir */
  function araba(tur, renk) { const g = new THREE.Group(), sp = tur === 'spor', M = sp ? 'araba' : 'trafik', body = new THREE.Group(), W = []; const o = { envMapIntensity: .9 }; body.add(mdl(M, sp ? 'govde' : tur === 'taksi' ? 'sedan' : tur, { boya: renk || '#e0183c' }, o)); if (tur === 'taksi') body.add(mdl('trafik', 'taksi')); g.add(body);
    if (tur !== 'kamyon') for (const z of [1.36, -1.36]) for (const x of [-1, 1]) { const p = new THREE.Group(), w = mdl(M, 'teker', {}, o), r = new THREE.Group(); if (x < 0) w.rotation.y = Math.PI; r.add(w); p.add(r); p.position.set(x * (sp ? .86 : .8), .335, z); g.add(p); W.push([p, r, z < 0]); }
    g.userData = { body, W, sur(v, st, dt) { for (const [p, r, on] of W) { r.rotation.x -= v * dt / .335; if (on) p.rotation.y += (-st * .42 - p.rotation.y) * Math.min(1, dt * 12); } } }; return g; }
  /* küçük seçim düğmeleri (tema, renk...) : seçim tarayıcıda saklanır */
  function sec(el, key, names, cb, renkli) { let v = 0; try { v = Math.min(names.length - 1, Math.max(0, +localStorage.getItem('mk_' + key) || 0)); } catch (e) {} const u = new URLSearchParams(location.search).get(key); if (u != null) v = +u || 0; const d = document.createElement('div'); d.className = 'sec'; const bs = names.map((n, i) => { const b = document.createElement('button'); b.type = 'button'; if (renkli) { b.style.background = n; b.className = 'rk'; b.setAttribute('aria-label', 'renk ' + (i + 1)); } else b.textContent = n; b.onclick = e => { e.stopPropagation(); try { localStorage.setItem('mk_' + key, i); } catch (x) {} yak(i); cb(i); }; d.appendChild(b); return b; }), yak = i => bs.forEach((b, j) => b.classList.toggle('on', i === j)); yak(v); el.appendChild(d);
    if (!document.getElementById('secCss')) { const s = document.createElement('style'); s.id = 'secCss'; s.textContent = '.ov .sec{display:flex;gap:9px;flex-wrap:wrap;justify-content:center;margin:12px 0}.ov .sec button{margin:0;font:800 14px "Segoe UI",sans-serif;padding:10px 18px;min-width:0;border-radius:22px;border:2px solid rgba(255,255,255,.28);background:rgba(10,12,26,.7);color:#fff;box-shadow:none;cursor:pointer;animation:none}.ov .sec button.on{background:#ffd84d;color:#1a1400;border-color:#fff}.ov .sec button.rk{width:38px;height:38px;padding:0;border-radius:50%}.ov .sec button.rk.on{outline:3px solid #fff;outline-offset:2px}'; document.head.appendChild(s); } return v; }
  let sesli = true; try { sesli = localStorage.getItem('mk_mute') !== '1'; } catch (e) {}
  return { hiz: v => { if (v != null) { sensK = v; try { localStorage.setItem('mk_sens', v); } catch (e) {} } return sensK; }, ses: v => { if (v != null) { sesli = v; try { localStorage.setItem('mk_mute', v ? '0' : '1'); } catch (e) {} } return sesli; }, araba, sec, mdl, mdlGeo, mdlMany, rbox, prof, builder, maxPR, gun, step, GUNS, pauser, person, grab, tune, sunShadow, shade2d, skyDome, tree3d, envMap, demo, tex, noise, sprite, create, controls, hud, snd, boom, score, T, lang, loop, sprint, stamina };
})();
