/* Market Kur — elle kasa.
   Müşteri ürünleri banda dizer, sen tıklayıp okutursun, sonra nakit (para üstü) ya da kart (POS) alırsın.
   Kasiyer varsa aynı işleri o yapar. Bu dosya ana oyundan önce yüklenir, içindekiler oyun sırasında çalışır. */
const KASA = (() => {
  const V = new Map(), PARA = [200, 100, 50, 20, 10, 5, 1];
  /* çekmecedeki gözler (çekmecenin kendi içinde x, z) */
  const GOZ = { 200: [-.165, -.295], 100: [-.055, -.295], 50: [.055, -.295], 20: [.165, -.295], 10: [-.165, -.105], 5: [-.055, -.105], 1: [.11, -.105] };
  const TAB = [.2, .918, -.31], OKUY = [.07, 1.02, 0], POSET = [.335, .912, 0], RAF_Y = .916;
  let mod = null, w = 0, sonPoz = new THREE.Vector3(), sonDon = new THREE.Quaternion(), ustunde = null, seri = 0;
  const isin = new THREE.Raycaster(), fare = new THREE.Vector2(0, 0), fpx = [0, 0], v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion(), kam2 = new THREE.PerspectiveCamera();
  const parca = (ad, col) => SAHNE.tek('kasa', ad, col || {}), ses = (...a) => Kit.snd(...a);

  /* --- bir kasanın görüntüsü ve durumu --- */
  function al(k) {
    let s = V.get(k); if (s) return s;
    const g = new THREE.Group(); scene.add(g);
    s = { k, g, m: null, asama: 'bos', it: [], okunan: [], top: 0, zam: 0, cek: 0, cekH: 0, tepsi: [], ucan: [], ver: [], verildi: 0, borc: 0, tut: '', hata: 0, bek: 0 };
    s.cekmece = parca('cekmece'); s.cekmece.position.set(.71, .72, .39); g.add(s.cekmece);
    s.goz = {}; for (const p of PARA) { const [x, z] = GOZ[p], n = p === 1 ? 7 : 4; for (let i = 0; i < n; i++) { const m = parca('para' + p); if (p === 1) m.position.set(x + (i % 4 - 1.5) * .046, .022 + (i > 3 ? .006 : 0), z + (i % 2 ? .035 : -.035)); else { m.position.set(x, .02 + i * .004, z); m.rotation.y = Math.PI / 2 + (i - 1.5) * .02; } m.scale.setScalar(p === 1 ? 1.05 : .98); s.cekmece.add(m); }
      const h = new THREE.Mesh(KUTU, GIZLI); h.scale.set(p === 1 ? .21 : .1, .09, .18); h.position.set(x, .05, z); h.visible = false; h.userData.para = p; s.cekmece.add(h); s.goz[p] = h; }
    s.pos = parca('pos'); s.pos.position.set(.43, .902, -.3); g.add(s.pos);
    s.poset = parca('poset'); s.poset.position.set(...POSET); g.add(s.poset);
    s.mon = parca('monitor'); g.add(s.mon); const c = document.createElement('canvas'); c.width = EW; c.height = EH; s.cv = c; s.tx = new THREE.CanvasTexture(c); s.tx.colorSpace = THREE.SRGBColorSpace; s.tx.anisotropy = 16;
    const e = s.ek = new THREE.Mesh(new THREE.PlaneGeometry(.588, .374), new THREE.MeshBasicMaterial({ map: s.tx, toneMapped: false })); e.position.set(.80, 1.3105, -.1005); e.rotation.x = -14 * Math.PI / 180; g.add(e);
    V.set(k, s); ekranCiz(s); return s;
  }
  const KUTU = new THREE.BoxGeometry(1, 1, 1), GIZLI = new THREE.MeshBasicMaterial({ color: '#f0f' });
  /* --- kasa monitörü: her şey burada görünür, düğmeleri ekrandan tıklanır --- */
  const EW = 1248, EH = 794;
  function ekranCiz(s) {
    const x = s.cv.getContext('2d'), W = EW, H = EH, F1 = '"Segoe UI","Inter",system-ui,sans-serif', v = verilen(s), as = s.asama, B = s.dg = []; x.fillStyle = '#0f2f24'; x.fillRect(0, 0, W, H); x.textBaseline = 'middle';
    const yz = (m, X, Y, b, r, h = 'left', k = 700, en) => { x.textAlign = h; x.fillStyle = r; let q = b; do x.font = `${k} ${q}px ${F1}`; while (en && x.measureText(m).width > en && (q -= 2) > 18); x.fillText(m, X, Y); };
    const dg = (ad, m, X, Y, w, h, r, y, f, kap) => { const u = s.ub === ad && !kap; x.fillStyle = kap ? '#244a3b' : u ? '#ffe08a' : r; Kit.rr(x, X, Y, w, h, 20); x.fill(); yz(m, X + w / 2, Y + h / 2 + 2, Math.min(46, h * .46), kap ? '#6d9382' : y, 'center', 800, w - 26); if (!kap) B.push({ ad, X, Y, w, h, f }); };
    x.fillStyle = '#17553a'; x.fillRect(0, 0, W, 78); yz(K.ad, 32, 41, 40, '#fbf7ee', 'left', 800, 620);
    if (!s.m) { yz(T('Kasa açık', 'Till open'), W / 2, 330, 84, '#fbf7ee', 'center', 800); yz(T('Müşteri bekleniyor', 'Waiting for a customer'), W / 2, 430, 44, '#8fc4a8', 'center', 600); if (mod && mod.k === s.k) dg('cik', T('Kasadan ayrıl', 'Leave the till'), W / 2 - 230, 560, 460, 104, '#fbf7ee', '#17352a', () => cik()); s.tx.needsUpdate = true; return; }
    const kalan = s.it.filter(i => i.hal === 'bant').length + (s.kalan ? s.kalan.length : 0); yz(as === 'diz' || as === 'oku' ? kalan ? T(`${kalan} ürün kaldı`, `${kalan} items left`) : T('Poşetleniyor', 'Bagging') : T(`${s.okunan.length} ürün`, `${s.okunan.length} items`), W - 32, 41, 36, '#bfe3cf', 'right', 700);
    /* alttaki sarı toplam şeridi */
    const top = (m, t) => { x.fillStyle = '#ffc93c'; x.fillRect(0, H - 150, W, 150); yz(m, 36, H - 74, 54, '#2c1f04', 'left', 800); yz(t, W - 36, H - 72, 108, '#2c1f04', 'right', 900); };
    if (as === 'diz' || as === 'oku') { const L = s.okunan.slice(-7); L.forEach((q, i) => { const y = 132 + i * 70, son = i === L.length - 1; yz(T(...UR[q.u][0]), 36, y, 44, son ? '#ffd65f' : '#dcebe2', 'left', son ? 800 : 600, 820); yz(q.f + ' ₺', W - 36, y, 44, son ? '#ffd65f' : '#dcebe2', 'right', son ? 800 : 600); }); if (!L.length) { yz(T('Ürünlere dokun, okut', 'Tap the items to scan'), W / 2, 330, 62, '#fbf7ee', 'center', 800); yz(T('ya da parmağını üstlerinden kaydır', 'or swipe across them'), W / 2, 406, 38, '#8fc4a8', 'center', 600); } top(T('Toplam', 'Total'), s.top + ' ₺'); }
    else if (as === 'konus') { yz(s.m.ad, 36, 146, 50, '#ffd65f', 'left', 800); /* söylediği */x.font = `600 48px ${F1}`; const S = []; let st = ''; for (const q of s.ist.yazi.split(' ')) { if (x.measureText(st + ' ' + q).width > W - 80 && st) { S.push(st); st = q; } else st = st ? st + ' ' + q : q; } S.push(st); S.forEach((q, i) => yz(q, 36, 228 + i * 62, 48, '#fbf7ee', 'left', 600)); dg('evet', s.ist.evet, 36, 460, W / 2 - 54, 128, '#ffc93c', '#2c1f04', () => cevap(s, true)); dg('hayir', s.ist.hayir, W / 2 + 18, 460, W / 2 - 54, 128, '#fbf7ee', '#17352a', () => cevap(s, false)); top(T('Toplam', 'Total'), s.top + ' ₺'); }
    else if (as === 'ode') { yz(s.tur === 'kart' ? T('Müşteri kart uzatıyor', 'Customer hands you a card') : T(`Müşteri ${s.verildi} ₺ uzatıyor`, `Customer hands you ${s.verildi} ₺`), W / 2, 220, 58, '#fbf7ee', 'center', 800, W - 80); dg('al', s.tur === 'kart' ? T('Kartı al', 'Take the card') : T('Parayı al', 'Take the money'), W / 2 - 300, 330, 600, 150, '#ffc93c', '#2c1f04', () => paraAl(s)); top(T('Toplam', 'Total'), s.top + ' ₺'); }
    else if (as === 'ustu') { const sat = (y, a, b, r = '#dcebe2') => { yz(a, 36, y, 44, r, 'left', 600); yz(b, W - 36, y, 48, r, 'right', 800); }; sat(130, T('Toplam', 'Total'), s.top + ' ₺'); sat(200, T('Müşterinin verdiği', 'Received'), s.verildi + ' ₺'); x.fillStyle = '#17553a'; Kit.rr(x, 24, 250, W - 48, 122, 20); x.fill(); yz(T('Para üstü', 'Change due'), 52, 312, 56, '#ffd65f', 'left', 800); yz(s.borc + ' ₺', W - 52, 314, 92, '#ffd65f', 'right', 900);
      const r = v === s.borc ? '#7df0a8' : v > s.borc ? '#ff9a8a' : '#fbf7ee'; yz(T('Verdiğin', 'You give'), 52, 440, 56, r, 'left', 800); yz(v + ' ₺', W - 52, 442, 92, r, 'right', 900); const uz = s.uz; yz(uz ? uz + ' ₺' : s.borc && !s.ver.length ? T('Çekmeceden paralara dokun', 'Tap the money in the drawer') : v < s.borc ? T(`${s.borc - v} ₺ daha ver`, `${s.borc - v} ₺ to go`) : v > s.borc ? T(`${v - s.borc} ₺ fazla`, `${v - s.borc} ₺ too much`) : T('Tamam, tam tuttu', 'Exact'), W / 2, 536, uz ? 56 : 42, uz ? '#ffd65f' : '#8fc4a8', 'center', 700); dg('geri', T('Geri al', 'Undo'), 24, 610, 400, 150, '#fbf7ee', '#17352a', () => geriAl(s), !s.ver.length); dg('ver', s.borc ? T('Para üstünü ver', 'Give change') : T('Üstü yok, tamamla', 'No change, finish'), 448, 610, W - 472, 150, '#ffc93c', '#2c1f04', () => onay(s), v < s.borc); }
    else if (as === 'pos') { yz(T('Toplam', 'Total'), 36, 150, 46, '#dcebe2', 'left', 600); yz(s.top + ' ₺', 540, 152, 68, '#ffd65f', 'right', 900); x.fillStyle = '#08201a'; Kit.rr(x, 36, 220, 504, 170, 20); x.fill(); yz((s.tut || '0') + ' ₺', 512, 308, 100, '#7df0a8', 'right', 900); yz(T('Tutarı gir, OK’e bas', 'Enter the amount, press OK'), 36, 460, 40, '#8fc4a8', 'left', 600, 510); '123456789'.split('').forEach((q, i) => dg('t' + q, q, 590 + (i % 3) * 212, 104 + Math.floor(i / 3) * 168, 196, 152, '#1f6a49', '#fbf7ee', () => posTus(s, q))); dg('sil', T('Sil', 'Del'), 590, 608, 196, 152, '#fbf7ee', '#17352a', () => { s.tut = s.tut.slice(0, -1); }); dg('t0', '0', 802, 608, 196, 152, '#1f6a49', '#fbf7ee', () => posTus(s, '0')); dg('ok', 'OK', 1014, 608, 196, 152, '#ffc93c', '#2c1f04', () => onay(s)); }
    s.tx.needsUpdate = true;
  }
  function temizle(s) {
    for (const i of s.it) s.g.remove(i.mesh); for (const m of [...s.tepsi, ...s.ver]) s.g.remove(m); for (const u of s.ucan) if (!u.kal) u.ust.remove(u.mesh); const kalan = s.ucan.filter(u => u.kal);
    if (s.kart) { s.g.remove(s.kart); s.kart = null; }
    Object.assign(s, { m: null, asama: 'bos', it: [], kalan: [], okunan: [], top: 0, zam: 0, tepsi: [], ucan: kalan, ver: [], verildi: 0, borc: 0, tut: '', hata: 0, cekH: 0, bek: 0, ist: null, vrs: 0 }); s.poset.visible = true; ekranCiz(s);
  }
  function sil(k) { const s = V.get(k); if (!s) return; if (mod && mod.k === k) cik(1); temizle(s); scene.remove(s.g); s.tx.dispose(); V.delete(k); }

  /* --- akış --- */
  const boyC = {}; function boy(u) { if (boyC[u]) return boyC[u]; const g = SAHNE.geo(UR[u][1], UR[u][2]); g.computeBoundingBox(); const b = g.boundingBox, d = Math.max(b.max.x - b.min.x, b.max.z - b.min.z); return boyC[u] = Math.min(1, .19 / d); }
  function baslat(s, m) { temizle(s); s.m = m; s.asama = 'diz'; s.kalan = m.sep.slice(); s.zam = .15; ekranCiz(s); }
  function diz(s, dt) { s.zam -= dt; if (s.zam > 0 || !s.kalan.length) { if (!s.kalan.length) s.asama = 'oku'; return; } s.zam = .15; const q = s.kalan.shift(), mesh = SAHNE.tek(UR[q.u][1], UR[q.u][2], {}); const b = boy(q.u); mesh.scale.setScalar(b); mesh.rotation.y = Math.PI + (Math.random() - .5) * .7; mesh.position.set(-.86, RAF_Y + .1, 0); s.g.add(mesh); s.it.push({ q, mesh, b, hal: 'bant', t: 0 }); if (yakinMi(s)) ses(240 + Math.random() * 60, .05, 'triangle', .04, 150); }
  const yakinMi = s => mod && mod.k === s.k || Math.hypot(HX.x - s.g.position.x, HX.z - s.g.position.z) < 6;
  function tara(s, i) { if (!i || i.hal !== 'bant') return false; i.hal = 'ucus'; i.t = 0; i.bas = i.mesh.position.clone(); return true; }
  function bantAdim(s, dt) {
    let n = 0; for (const i of s.it) {
      if (i.hal === 'bant') { const kol = Math.floor(n / 2), sat = n % 2; n++; const hx = -.205 - kol * .2, hz = sat ? .1 : -.1, y = RAF_Y + (i === ustunde ? .035 : 0), a = Math.min(1, dt * 9); i.mesh.position.x += (hx - i.mesh.position.x) * a; i.mesh.position.z += (hz - i.mesh.position.z) * a; i.mesh.position.y += (y - i.mesh.position.y) * Math.min(1, dt * 14); const h = i.b * (i === ustunde ? 1.08 : 1); i.mesh.scale.setScalar(i.mesh.scale.x + (h - i.mesh.scale.x) * Math.min(1, dt * 14)); }
      else if (i.hal === 'ucus') { i.t += dt / .17; const t = Math.min(1, i.t); i.mesh.position.set(i.bas.x + (OKUY[0] - i.bas.x) * t, i.bas.y + (OKUY[1] - i.bas.y) * t + Math.sin(t * Math.PI) * .07, i.bas.z + (OKUY[2] - i.bas.z) * t); i.mesh.rotation.y += dt * 5; if (t >= 1) { i.hal = 'poset'; i.t = 0; i.bas = i.mesh.position.clone(); s.top += i.q.f; s.okunan.push(i.q); ekranCiz(s); if (yakinMi(s)) SES.bip(); if (mod && mod.k === s.k) uc.push({ p: s.g.localToWorld(new THREE.Vector3(OKUY[0], 1.16, OKUY[2])), m: i.q.f + ' ₺', t: .8 }); } }
      else if (i.hal === 'poset') { i.t += dt / .24; const t = Math.min(1, i.t), n2 = s.okunan.indexOf(i.q), hx = POSET[0] + ((n2 % 2) - .5) * .08, hz = 0, hy = 1.045; i.mesh.position.set(i.bas.x + (hx - i.bas.x) * t, i.bas.y + (hy - i.bas.y) * t * t + Math.sin(t * Math.PI) * .26, i.bas.z + (hz - i.bas.z) * t); i.mesh.scale.setScalar(i.b * (1 - .5 * t)); if (t >= 1) { i.hal = 'dur'; /* poşetin ağzından sadece son iki ürün görünür */ const D = s.it.filter(q => q.hal === 'dur'); D.forEach((q, j) => { q.mesh.visible = j >= D.length - 2; }); if (yakinMi(s)) ses(170, .07, 'triangle', .05, 110); } }
    }
    if (s.asama === 'oku' && s.it.length && s.it.every(i => i.hal === 'dur')) odemeBasla(s);
  }
  /* müşterinin uzatacağı para: bazen tam, çoğu zaman yuvarlak */
  function uzat(top) { if (Math.random() < .14) return top; const S = [...new Set([5, 10, 20, 50, 100, 200].map(b => Math.ceil(top / b) * b).filter(x => x > top))].sort((a, b) => a - b); return S.length ? S[Math.min(S.length - 1, Math.floor(Math.pow(Math.random(), 1.3) * Math.min(3, S.length)))] : top; }
  const boz = n => { const L = []; for (const p of PARA) while (n >= p) { L.push(p); n -= p; } return L; };
  /* ödemeden önce müşterinin isteği: pazarlık ya da veresiye */
  function cevap(s, evet) { if (s.asama !== 'konus') return; if (ESNAF.cevap(s, evet)) { s.vrs = 1; tamam(s); } else odemeBasla(s); domYaz(); }
  function odemeBasla(s) {
    if (mod && mod.k === s.k && !s.vrs) { const i = ESNAF.istek(s); if (i) { s.ist = i; s.asama = 'konus'; bal(s.m, i.yazi, 60, 0); poz(s.m, 'konus'); s.m.hp = 'konus'; return; } }
    const kart = K.sat > 6 && Math.random() < .4; s.asama = 'ode'; s.tur = kart ? 'kart' : 'nakit'; s.bek = 0;
    if (kart) { s.kart = parca('kart'); s.kart.scale.setScalar(1.25); s.kart.position.set(TAB[0], TAB[1] + .16, TAB[2] - .15); s.g.add(s.kart); bal(s.m, T('Kartla ödeyeceğim', 'By card, please'), 2.4); }
    else { s.verildi = uzat(s.top); s.borc = s.verildi - s.top; boz(s.verildi).forEach((p, i, L) => { const m = parca('para' + p); m.position.set(TAB[0], TAB[1] + .2, TAB[2] - .2); m.userData.hedef = [TAB[0] + (i - (L.length - 1) / 2) * Math.min(.05, .2 / L.length), TAB[1] + i * .002, TAB[2] + (p === 1 ? .02 : 0)]; m.rotation.y = (i - (L.length - 1) / 2) * -.16; m.userData.para = p; s.g.add(m); s.tepsi.push(m); }); bal(s.m, T(`Buyur, ${s.verildi} ₺`, `Here, ${s.verildi} ₺`), 2.4); }
    if (yakinMi(s)) ses(430, .09, 'triangle', .05, 560);
  }
  /* sıradaki doğal adım: boşluk tuşu, kasiyer ve düğme de bunu kullanır */
  function paraAl(s) {
    if (s.asama !== 'ode') return;
    if (s.tur === 'kart') { s.asama = 'pos'; s.tut = ''; if (yakinMi(s)) ses(620, .06, 'sine', .05); return; }
    s.asama = 'ustu'; s.cekH = 1; for (const m of s.tepsi) { const p = m.userData.para; s.ucan.push({ mesh: m, ust: s.g, t: 0, bas: m.position.clone(), son: () => { const [x, z] = GOZ[p]; return v1.set(.71 + x, .79, .39 + s.cek * .36 + z); }, bitir: 'sil' }); } s.tepsi = []; if (yakinMi(s)) SES.cekmece(); s.bek = 0;
  }
  function paraKoy(s, p) {
    if (s.asama !== 'ustu' || s.ver.length >= 24) return; const m = parca('para' + p), [x, z] = GOZ[p]; m.position.set(.71 + x, .8, .39 + s.cek * .36 + z); m.rotation.y = Math.PI / 2; m.userData.para = p; s.g.add(m); s.ver.push(m); yerlestir(s); m.userData.uc = 0; if (yakinMi(s)) p === 1 ? SES.bozuk() : SES.kagit();
  }
  function yerlestir(s) { s.ver.forEach((m, i) => { const kag = s.ver.filter(q => q.userData.para !== 1), boz1 = s.ver.filter(q => q.userData.para === 1), p1 = m.userData.para === 1, L = p1 ? boz1 : kag, j = L.indexOf(m), ar = Math.min(.045, .24 / Math.max(1, L.length)); m.userData.hedef = [TAB[0] + (j - (L.length - 1) / 2) * ar, TAB[1] + .002 + j * .0022 + (p1 ? .012 : 0), TAB[2] + (p1 ? .055 : -.005)]; m.userData.hr = p1 ? 0 : (j - (L.length - 1) / 2) * -.12; }); }
  const verilen = s => s.ver.reduce((a, m) => a + m.userData.para, 0);
  function geriAl(s, m) { if (s.asama !== 'ustu' || !s.ver.length) return; m = m || s.ver[s.ver.length - 1]; s.ver = s.ver.filter(q => q !== m); s.g.remove(m); yerlestir(s); ses(260, .06, 'triangle', .05, 190); }
  function onay(s) {
    if (s.asama === 'ustu') { const v = verilen(s); if (v < s.borc) { s.hata++; seri = 0; bal(s.m, T(`Eksik verdin, ${s.borc - v} ₺ daha`, `${s.borc - v} ₺ short`), 2.4); SES.hata(); sars = .35; return; } if (v > s.borc) { const f = v - s.borc; K.para -= f; if (gun0) gun0.gid += f; s.hata++; bal(s.m, T('Fazla verdin ama sağ ol!', 'Too much, but thanks!'), 2.4); bil(T(`${f} ₺ fazla para üstü verdin`, `You gave ${f} ₺ too much`), '#ffb347'); } tamam(s); }
    else if (s.asama === 'pos') { if (+s.tut === s.top) tamam(s); else { s.hata++; seri = 0; bal(s.m, +s.tut > s.top ? T('O kadar tutmadı!', 'That is too much!') : T('Tutar yanlış', 'Wrong amount'), 2.2); s.tut = ''; SES.hata(); sars = .35; } }
  }
  let sars = 0;
  function tamam(s) {
    const m = s.m, el = mod && mod.k === s.k; if (el) { if (!s.hata) { seri++; if (m.sab < 26 && Math.random() < .38) { const b = 1 + Math.floor(Math.random() * Math.min(5, 1 + s.top * .06)); K.para += b; if (gun0) gun0.gel += b; bil(T(`${b} ₺ bahşiş bıraktı`, `Left a ${b} ₺ tip`), '#ffe04a'); } if (seri % 5 === 0) { puan(.05); bil(T(`Üst üste ${seri} hatasız satış!`, `${seri} perfect sales in a row!`), '#7dff8a'); } } }
    /* para üstü müşterinin eline uçar */for (const p of s.ver) { const h = new THREE.Vector3(TAB[0], 1.12, TAB[2] - .42); s.ucan.push({ mesh: p, ust: s.g, t: 0, bas: p.position.clone(), kal: 1, son: () => h }); } s.ver = []; s.cekH = 0; s.asama = 'bitti'; satis(m, s.vrs ? 0 : s.top, s.g.localToWorld(new THREE.Vector3(.1, 1.5, 0)), s.hata); m.posetli = 1; temizle(s); s.poset.visible = false; s.pzam = .5;
  }
  /* kasa taşınınca, satılınca üstündeki monitör, çekmece ve poşet de hemen onunla gider (oyun duraklamışken bile) */
  function esle() { for (const k of [...V.keys()]) if (!K.es.includes(k)) sil(k); for (const k of K.es) if (k.t === 'kasa') { const s = al(k), [x, z] = mer(k); s.g.position.set(x, 0, z); s.g.rotation.y = k.r * Math.PI / 2; } }
  /* taşırken elde görünen kasanın üst parçaları */
  function ustu() { const g = new THREE.Group(), k = (ad, x, y, z) => { const m = parca(ad); m.position.set(x, y, z); g.add(m); }; k('cekmece', .71, .72, .378); k('pos', .43, .902, -.3); k('poset', ...POSET); k('monitor', 0, 0, 0); return g; }
  /* --- her karede --- */
  function adim(dt) {
    for (const k of [...V.keys()]) if (!K.es.includes(k)) sil(k);
    let ki = 0; for (const k of K.es) {
      if (k.t !== 'kasa') continue; const s = al(k), ele = K.per.k > ki++, [x, z] = mer(k); k.ele = ele; k.ben = !!(mod && mod.k === k); s.g.position.set(x, 0, z); s.g.rotation.y = k.r * Math.PI / 2;
      const m = MU.filter(q => q.ks === k && q.hal === 'sira').sort((a, b) => a.sn - b.sn)[0], hazir = m && Math.hypot(siraY(k, 0)[0] - m.x, siraY(k, 0)[1] - m.z) < .3; k.m = m; if (ele && k.ben) cik();
      if (s.m && (s.m !== m || !hazir)) temizle(s); if (!s.m && hazir) baslat(s, m); if (s.pzam > 0) { s.pzam -= dt; if (s.pzam <= 0) s.poset.visible = true; }
      if (m) m.srv = s.m === m && s.asama !== 'diz' && k.ben ? .3 : 1;
      if (s.asama === 'diz') diz(s, dt); bantAdim(s, dt);
      if (s.asama === 'konus' && !k.ben) { s.kz = (s.kz || 0) + dt; if (s.kz > 5 || ele) { s.kz = 0; cevap(s, false); } }
      if (ele && s.m) { s.bek += dt; const h = 1 + .4 * egt('k'); if (s.asama === 'oku' && s.bek > .5 / h) { s.bek = 0; tara(s, s.it.find(i => i.hal === 'bant')); } else if (s.asama === 'ode' && s.bek > .55 / h) paraAl(s); else if ((s.asama === 'ustu' || s.asama === 'pos') && s.bek > .8 / h) { if (s.asama === 'ustu') boz(s.borc).forEach(p => paraKoy(s, p)); s.tut = '' + s.top; onay(s); } }
    }
    goster(dt);
  }
  function goster(dt) {
    for (const s of V.values()) {
      s.mon.visible = s.ek.visible = !(mod && mod.k === s.k); s.cek += (s.cekH - s.cek) * Math.min(1, dt * 11); s.cekmece.position.z = .39 + s.cek * .36 - .012;
      for (const m of [...s.tepsi, ...s.ver]) { const h = m.userData.hedef, a = Math.min(1, dt * 11), kalk = m === ustunde ? .02 : 0; m.position.x += (h[0] - m.position.x) * a; m.position.y += (h[1] + kalk + Math.max(0, Math.hypot(h[0] - m.position.x, h[2] - m.position.z) - .05) * .35 - m.position.y) * a; m.position.z += (h[2] - m.position.z) * a; if (m.userData.hr != null) m.rotation.y += (m.userData.hr - m.rotation.y) * a; }
      if (s.kart) { const h = s.asama === 'pos' ? [.43, 1.0, -.2] : [TAB[0], TAB[1] + .004 + (s.kart === ustunde ? .02 : 0), TAB[2]], a = Math.min(1, dt * 9); s.kart.position.x += (h[0] - s.kart.position.x) * a; s.kart.position.y += (h[1] - s.kart.position.y) * a; s.kart.position.z += (h[2] - s.kart.position.z) * a; }
      s.ucan = s.ucan.filter(u => { u.t += dt / .3; const t = Math.min(1, u.t), h = u.son(); u.mesh.position.set(u.bas.x + (h.x - u.bas.x) * t, u.bas.y + (h.y - u.bas.y) * t + Math.sin(t * Math.PI) * .16, u.bas.z + (h.z - u.bas.z) * t); if (t >= 1) { u.ust.remove(u.mesh); return false; } return true; });
    }
    sars = Math.max(0, sars - dt); if (mod) ustuneBak(); domYaz();
  }

  /* --- kasaya geçme, kamera --- */
  function gir(k) { if (mod || k.t !== 'kasa') return; if (k.ele) { bil(T('Bu kasada kasiyerin çalışıyor', 'Your cashier runs this till'), '#ffc93c'); return; } if (el) return; mod = { k }; const [x, z] = kasiyerY(k); HX.x = x; HX.z = z; HX.v = 0; ctl.yaw = k.r * Math.PI / 2; ctl.pitch = -.3; for (const q in ctl.keys) ctl.keys[q] = 0; kam2.fov = camera.fov; birak(); domK = ''; domYaz(); ses(330, .08, 'triangle', .05, 440); }
  function cik(sessiz) { if (!mod) return; const s = V.get(mod.k); mod = null; ustunde = null; document.body.style.cursor = ''; if (s) { if (s.asama === 'ustu') { for (const m of s.ver) s.g.remove(m); s.ver = []; } s.ub = s.uz = null; ekranCiz(s); } if (!sessiz && U.st === 'play' && !panel) kilitle(); }
  let FOV = 50; const FOVA = { konus: 50, oku: 47, ode: 47, ustu: 40, pos: 50 }, POZ = { konus: [[.52, 1.64, 1.10], [.56, 1.34, -.6]], oku: [[.24, 1.74, 1.14], [.30, 1.13, -.36]], ode: [[.46, 1.70, 1.10], [.54, 1.18, -.36]], ustu: [[.985, 1.42, .92], [.985, .80, .56]], pos: [[.62, 1.62, 1.06], [.68, 1.30, -.5]] };
  function kamera(dt) {
    w += ((mod ? 1 : 0) - w) * Math.min(1, dt * 9); if (mod) { const s = al(mod.k), P = POZ[s.asama] || POZ.oku; FOV += ((FOVA[s.asama] || 47) - FOV) * Math.min(1, dt * 7); s.g.updateMatrixWorld(); v1.set(...P[0]); v2.set(...P[1]); if (sars > 0) v1.x += Math.sin(sars * 60) * .012 * sars; if (innerWidth < innerHeight) v1.z += .35; s.g.localToWorld(v1); s.g.localToWorld(v2); kam2.position.copy(v1); kam2.lookAt(v2); if (!mod.hz) { mod.hz = 1; if (w < .05) { sonPoz.copy(v1); sonDon.copy(kam2.quaternion); } } const a = Math.min(1, dt * 7); sonPoz.lerp(v1, a); sonDon.slerp(kam2.quaternion, a); }
    if (w > .003) { const e = w * w * (3 - 2 * w); q1.copy(camera.quaternion); camera.position.lerp(sonPoz, e); camera.quaternion.copy(q1.slerp(sonDon, e)); const f = 70 + (FOV - 70) * e; if (Math.abs(camera.fov - f) > .02) { camera.fov = f; camera.updateProjectionMatrix(); } } else { w = 0; if (camera.fov !== 70 && U.st !== 'menu') { camera.fov = 70; camera.updateProjectionMatrix(); } }
  }

  /* --- fare --- */
  function ekranda(o, y = .04) { o.getWorldPosition(v1); v1.y += y; v1.project(camera); return [(v1.x + 1) / 2 * innerWidth, (1 - v1.y) / 2 * innerHeight]; }
  function bul() {
    const s = mod && V.get(mod.k); if (!s) return null; const eb = ekranDugme(s); if (eb) return eb.bos ? { tip: 'ekran' } : { tip: 'dugme', b: eb }; if (!s.m) return null; const uzak = (o, y) => { const [a, b] = ekranda(o, y); return Math.hypot(a - fpx[0], b - fpx[1]); }, esik = Math.max(46, innerHeight * .075);
    if (s.asama === 'oku' || s.asama === 'diz') { let e = null, d = esik; for (const i of s.it) if (i.hal === 'bant') { const q = uzak(i.mesh, .06); if (q < d) { d = q; e = i; } } return e && { tip: 'urun', o: e }; }
    if (s.asama === 'ode') { const L = s.kart ? [s.kart] : s.tepsi; for (const o of L) if (uzak(o, 0) < esik * 1.5) return { tip: 'al', o }; return null; }
    if (s.asama === 'ustu') { isin.setFromCamera(fare, camera); const h = isin.intersectObjects(Object.values(s.goz), false)[0]; if (h) return { tip: 'para', o: h.object, p: h.object.userData.para }; let e = null, d = esik * .7; for (const m of s.ver) { const q = uzak(m, 0); if (q < d) { d = q; e = m; } } return e && { tip: 'geri', o: e }; }
    return null;
  }
  function ustuneBak() { const b = bul(), s = V.get(mod.k); ustunde = b && b.o; if (s) { s.ub = b && b.b ? b.b.ad : null; s.uz = b && b.tip === 'para' ? b.p : null; } document.body.style.cursor = b && b.tip !== 'ekran' ? 'pointer' : ''; }
  function gitti(e) { fpx[0] = e.clientX; fpx[1] = e.clientY; fare.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); }
  function tik(e) { if (!mod) return; gitti(e); const s = V.get(mod.k); if (!s) return; if (e.button === 2) { if (s.m) geriAl(s); return; } if (e.button) return; const b = bul(); if (!b || b.tip === 'ekran') return; if (b.tip === 'dugme') { SES.tik(); b.b.f(); domYaz(); return; } if (b.tip === 'urun') tara(s, b.o); else if (b.tip === 'al') paraAl(s); else if (b.tip === 'para') paraKoy(s, b.p); else if (b.tip === 'geri') geriAl(s, b.o); domYaz(); }
  /* parmağı ürünlerin üstünden kaydırınca sırayla okutur */
  function kaydir(e) { if (!mod) return; const s = V.get(mod.k); if (!s || s.asama !== 'oku') return; gitti(e); const b = bul(); if (b && b.tip === 'urun') { tara(s, b.o); domYaz(); return true; } }
  /* telefonda monitörün büyük kopyası: aynı resim, aynı düğmeler */
  const ekran = () => { const s = mod && V.get(mod.k); return s ? s.cv : null; };
  function ekranaBas(X, Y) { const s = mod && V.get(mod.k); if (!s) return false; X *= EW; Y *= EH; const b = s.dg.find(b => X > b.X - 8 && X < b.X + b.w + 8 && Y > b.Y - 8 && Y < b.Y + b.h + 8); if (!b) return false; SES.tik(); b.f(); domYaz(); return true; }
  const cek = () => { fpx[0] = fpx[1] = -9999; fare.set(9, 9); };
  /* --- klavye: true dönerse tuş kullanıldı --- */
  function tus(e) {
    if (!mod) return false; const s = V.get(mod.k), c = e.code; if (c === 'Escape' || c === 'KeyS' || c === 'ArrowDown' || c === 'KeyE') { cik(); return true; } if (!s || !s.m) return true;
    if (c === 'Space' || c === 'Enter' || c === 'NumpadEnter') { ilerle(s); return true; } if (c === 'Backspace') { if (s.asama === 'pos') s.tut = s.tut.slice(0, -1); else geriAl(s); domYaz(); return true; }
    const d = /^(Digit|Numpad)(\d)$/.exec(c); if (d && s.asama === 'konus' && (d[2] === '1' || d[2] === '2')) { cevap(s, d[2] === '1'); return true; } if (d && s.asama === 'pos') { posTus(s, d[2]); return true; } return true;
  }
  function ilerle(s) { if (s.asama === 'konus') return; if (s.asama === 'oku' || s.asama === 'diz') tara(s, s.it.find(i => i.hal === 'bant')); else if (s.asama === 'ode') paraAl(s); else onay(s); domYaz(); }
  function posTus(s, d) { if (s.tut.length < 5 && !(d === '0' && !s.tut)) s.tut += d; ses(900 + d * 30, .04, 'square', .02); domYaz(); }

  /* monitörü yalnız bir şey değişince yeniden çiz */
  let domK = ''; function domYaz() { for (const s of V.values()) if (mod && mod.k === s.k || Math.hypot(HX.x - s.g.position.x, HX.z - s.g.position.z) < 7) monYaz(s); }
  function monYaz(s) { const an = [s.asama, !!s.m, s.it.filter(i => i.hal === 'bant').length + (s.kalan ? s.kalan.length : 0), s.okunan.length, s.top, verilen(s), s.ver.length, s.tut, s.borc, s.ub, s.uz, !!(mod && mod.k === s.k)].join('|'); if (an === s.an) return; s.an = an; ekranCiz(s); }
  const etiketler = () => {};
  /* ekrandaki düğme: fare monitörün neresinde */
  function ekranDugme(s) { if (!s.ek.visible) return null; isin.setFromCamera(fare, camera); const h = isin.intersectObject(s.ek, false)[0]; if (!h) return null; const X = h.uv.x * EW, Y = (1 - h.uv.y) * EH; return s.dg.find(b => X > b.X && X < b.X + b.w && Y > b.Y && Y < b.Y + b.h) || { bos: 1 }; }
  return { adim, esle, ustu, gir, cik, tik, tus, gitti, kaydir, cek, ekran, ekranaBas, asama: () => { const s = mod && V.get(mod.k); return s && s.m ? s.asama : ''; }, kamera, etiketler, sil, acik: () => !!mod, _bas: ad => { const s = mod && V.get(mod.k); if (!s) return false; ekranCiz(s); const b = s.dg.find(q => q.ad === ad); if (b) { b.f(); domYaz(); } return !!b; }, mesgul: () => !!(mod && V.get(mod.k) && V.get(mod.k).m), kasa: () => mod && mod.k, sifir() { for (const k of [...V.keys()]) sil(k); seri = 0; }, _s: k => V.get(k), _ilerle: ilerle, _boz: boz, _koy: paraKoy, _onay: onay };
})();
