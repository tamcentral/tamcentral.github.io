/* Market Kur — jet kasa: müşteri ürününü kendi okutur, kartla öder. Bazen yardım ister. */
const JET = (() => {
  const LG = new THREE.SphereGeometry(.036, 14, 10), LM = { y: new THREE.MeshBasicMaterial({ color: '#4dff9a' }), m: new THREE.MeshBasicMaterial({ color: '#58b8ff' }), k: new THREE.MeshBasicMaterial({ color: '#ff4a3a' }) };
  /* makinedeki yerel x → müşterinin duracağı yer */
  const yer = (e, s, k = .78) => { const a = e.r * PI / 2, [x, z] = onu(e, k), q = s ? .49 : -.49; return [x + Math.cos(a) * q, z - Math.sin(a) * q]; };
  const dolu = (e, s) => MU.some(m => m.jk && m.jk.e === e && m.jk.s === s);
  function sec(m) {
    if (demo || !m.sep.length || m.sep.length > 8) return false; const Y = []; for (const e of K.es) if (e.t === 'jet') for (const s of [0, 1]) if (!dolu(e, s)) Y.push([e, s]); if (!Y.length) return false;
    if (m.huy === 'yasli' && Math.random() < .6) return false; /* yaşlılar kasiyeri sever */
    const uz = q => { const p = yer(...q); return Math.hypot(p[0] - m.x, p[1] - m.z); }; for (const [e, s] of Y.sort((a, b) => uz(a) - uz(b))) { const y = yol([m.x, m.z], yer(e, s)); if (y) { m.jk = { e, s, f: 'git', i: 0, t: 0 }; m.hal = 'jet'; m.sab = 0; m.yol = y; m.ks = null; return true; } } return false;
  }
  function bitir(m) { if (m.jk && m.jk.u) scene.remove(m.jk.u); m.jk = null; }
  function adim(m, dt) {
    const j = m.jk, U = m.g.userData; if (!j || !K.es.includes(j.e)) { bitir(m); m.L = []; sonraki(m); return; }
    if (j.f === 'git') { if (yuru(m, dt)) { j.f = 'oku'; j.t = .7; } return; }
    don(m, j.e.r * PI / 2 + PI, dt, 7); m.var = 1; j.t -= dt; const [cx, cz] = yer(j.e, j.s, 0), a = j.e.r * PI / 2, ses_ = benY(m) < 8;
    if (j.f === 'oku') {
      poz(m, j.t > .35 ? 'koy' : 'uzan'); U.bak(0, -.22); if (j.t > 0) return;
      if (j.u) { scene.remove(j.u); j.u = null; } if (j.i >= m.sep.length) { j.f = 'ode'; j.t = 1.3; poz(m, 'uzan'); return; }
      if (!j.y && Math.random() < .045) { j.y = 1; j.f = 'yardim'; j.t = K.per.k ? 6 : 16; ifade(m, 3, 6); bal(m, T('Okumuyor bu!', 'It will not scan!'), 4, -1); if (ses_) SES.hata(); return; }
      const q = m.sep[j.i++]; j.u = SAHNE.tek(UR[q.u][1], UR[q.u][2], {}); j.u.position.set(cx - Math.cos(a) * .16 - Math.sin(a) * .10, .902, cz + Math.sin(a) * .16 - Math.cos(a) * .10); j.u.rotation.y = a + .4; scene.add(j.u); if (ses_) SES.nota(1650, .07, 'square', .02); j.t = .85 / (m.H.hiz > 1.2 ? 1.4 : m.H.hiz < .8 ? .8 : 1);
    } else if (j.f === 'yardim') { poz(m, j.t % 3 > 1.5 ? 'sor' : 'bel'); U.bak(benY(m) < 5 ? benBak(m) : .3, .05); if (j.t < 0) { if (K.per.k) { bil(T('Kasiyerin jet kasaya baktı', 'Your cashier sorted the self checkout')); } else hisset(m, -.35, 'bakan'); j.f = 'oku'; j.t = .3; } }
    else if (j.f === 'ode' && j.t < 0) { const top = m.sep.reduce((s, q) => s + q.f, 0); if (gun0) gun0.jet = (gun0.jet || 0) + 1; satis(m, top, new THREE.Vector3(cx, 1.5, cz), 0); m.posetli = 1; bitir(m); }
  }
  function yardim(m) { gun0.yrd = (gun0.yrd || 0) + 1; hisset(m, .4, 'yardim'); bal(m, '😊 ' + T('Oh, sağ ol!', 'Oh, thanks!'), 2, 1); ifade(m, 1, 3); m.jk.f = 'oku'; m.jk.t = .3; SES.tik(); }
  /* tepedeki lambalar */
  function lamba() { for (const g of KG) if (g.userData.e.t === 'jet') { const e = g.userData.e; if (!g.userData.lm) g.userData.lm = [0, 1].map(s => { const q = new THREE.Mesh(LG, LM.y); q.position.set((s ? .49 : -.49) - .40, 1.612, .26); g.add(q); return q; }); g.userData.lm.forEach((q, s) => { const m = MU.find(m => m.jk && m.jk.e === e && m.jk.s === s); q.material = !m || m.jk.f === 'git' ? LM.y : m.jk.f === 'yardim' ? Math.sin(zaman * 9) > 0 ? LM.k : LM.m : LM.m; }); } }
  return { sec, adim, yardim, lamba, bitir, yer };
})();
