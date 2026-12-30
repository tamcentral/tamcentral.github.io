/* Market Kur — elemanlar: kasiyer, rafçı, temizlikçi, güvenlikçi ve eğitim (0-3 yıldız).
   Ana oyundan önce yüklenir, içindekiler oyun sırasında çalışır. */
const ELE = {
  k: { ad: ['Kasiyer', 'Cashier'], ac: ['Kasada senin yerine durur', 'Runs a till for you'], f: 1200, m: 110, hizli: ['daha hızlı okutur', 'scans faster'] },
  r: { ad: ['Rafçı', 'Stocker'], ac: ['Kolileri raflara kendisi dizer', 'Stocks the shelves for you'], f: 1800, m: 140, hizli: ['daha hızlı dizer', 'stocks faster'] },
  t: { ad: ['Temizlikçi', 'Cleaner'], ac: ['Dökülenleri siler, dükkânı temiz tutar', 'Mops up spills, keeps the shop clean'], f: 900, m: 80, hizli: ['daha hızlı temizler', 'cleans faster'] },
  g: { ad: ['Güvenlikçi', 'Guard'], ac: ['Kapıda durur, hırsızı kovalayıp yakalar', 'Watches the door and chases thieves'], f: 1500, m: 120, hizli: ['daha hızlı koşar', 'runs faster'] },
};
const egt = k => (K.eg && K.eg[k]) || 0, egtF = k => 350 + egt(k) * 350, maas = () => Object.keys(ELE).reduce((a, k) => a + (K.per[k] || 0) * (ELE[k].m + egt(k) * 15), 0);
const ELG = { k: { tip: 'K', ust: '#f2f2ee', onluk: '#d8352c', sac: '#5a2a16', sacT: 'sacK2' }, k2: { tip: 'E', ust: '#f2f2ee', onluk: '#d8352c', sac: '#2a1a12', sacT: 'sacE1' }, r: { ust: '#e8ecf2', onluk: '#2f6fd8', sapka: '#2f6fd8', ten: '#c98a5a', sac: '#141414' }, r2: { tip: 'K', ust: '#e8ecf2', onluk: '#2f6fd8', sapka: '#2f6fd8', ten: '#e8b48c', sac: '#6e2f1c', sacT: 'sacK2' }, t: { tip: 'K', ust: '#2a9d9a', giysi: 'tisort', onluk: '#f4c542', alt: '#33475a', sac: '#2a1a12', sacT: 'sacK3', ten: '#e8b48c' }, g: { tip: 'E', ust: '#24324f', alt: '#1a2233', sac: '#2a1a12', sapkaM: ['bekci'], ten: '#c08050', ayk: '#1c1e23', biyik: 1 } };
const EL_AD = { k: ['Elif', 'Burak', 'Selin', 'Onur'], r: ['Cemal', 'Nazlı'], t: 'Gülsüm', g: 'Kemal' };
let temizci = null, bekci = null, RAFCI = []; /* en çok iki rafçı */

function eleman(dt) { kasiyerler(dt); rafcilar(dt); temizciAdim(dt); bekciAdim(dt); }
function elemanSifir() { for (const r of [...RAFCI, temizci, bekci]) if (r) { scene.remove(r.g); if (r.km) scene.remove(r.km); if (r.lv) scene.remove(r.lv); } for (const g of kasiyer || []) scene.remove(g); kasiyer = null; RAFCI = []; temizci = bekci = null; }
function elemanKaydir(fz) { for (const r of [...RAFCI, temizci, bekci]) if (r) { r.z += fz; r.yol = []; r.hal = 'bos'; r.bek = .5; r.he = r.ki = null; } }
const elemanlar = () => [...RAFCI.slice(0, K.per.r || 0), temizci && K.per.t && temizci, bekci && K.per.g && bekci].filter(Boolean);
function yeniEleman(k, x, z, v) { const g = SAHNE.kahraman(ELG[k], true); scene.add(g); return { g, x, z, a: 0, v, hz: 0, hal: 'bos', yol: [], bek: .5 }; }
function elCiz(r, dt) { r.g.position.set(r.x, 0, r.z); r.g.rotation.y = r.a; r.g.userData.yur(r.hz, dt); }
/* dükkânın içinde boş rastgele yer */
function bosYer(n = 20) { for (let i = 0; i < n; i++) { const x = .5 + Math.floor(Math.random() * GW), z = .5 + Math.floor(Math.random() * (GD - 1)); if (!eng(Math.floor(x), Math.floor(z))) return [x, z]; } return null; }

/* --- kasiyerler --- */
function kasiyerler(dt) {
  kasiyer = kasiyer || []; const L = K.es.filter(e => e.t === 'kasa'); while (kasiyer.length < K.per.k) { const g = SAHNE.kahraman(kasiyer.length % 2 ? ELG.k2 : ELG.k, true); scene.add(g); kasiyer.push(g); }
  kasiyer.forEach((g, j) => { const k = L[j]; g.visible = !!k && j < K.per.k; if (!g.visible) return; const [x, z] = kasiyerY(k), U = g.userData, s = KASA._s(k); g.position.set(x, 0, z); g.rotation.y = k.r * PI / 2; const is = s && s.m && s.asama !== 'diz' && s.asama !== 'bos'; U.poz(is ? 'kasada' : ''); U.yuz = is || s && s.m ? 1 : 0; if (s && s.m && s.asama === 'ode') U.bak(0, .04); else if (is) U.bak(-.18, -.28); else U.bak(null); U.yur(0, dt); });
}

/* --- rafçı --- */
function rafcilar(dt) {
  while (RAFCI.length < (K.per.r || 0)) RAFCI.push({ ...yeniEleman(RAFCI.length ? 'r2' : 'r', DX + 1 + RAFCI.length * .4, GD + 1, 2.3), el: null, no: RAFCI.length });
  RAFCI.forEach((r, i) => { const var_ = i < (K.per.r || 0); r.g.visible = var_; if (var_) { rafciAdim(r, dt); return; } if (r.el) { K.ko.push(r.el); r.el = null; koliCiz(); } if (r.km) r.km.visible = false; r.hal = 'bos'; r.x = DX + 1; r.z = GD + 1; });
}
function rafciAdim(r, dt) {
  r.v = 2.3 + egt('r') * .4; r.hz = 0; r.bek -= dt; const D2 = RAFCI.filter(q => q !== r && q.hal !== 'bos' && q.hal !== 'don');
  /* takılma bekçisi: bir işte 16 saniyeden uzun kalırsa bırakıp baştan karar verir */
  if (r.hal === r.hal0) { if (r.hal !== 'bos' && (r.ht += dt) > 16) { r.hal = 'bos'; r.bek = .3; r.dz = 0; r.yol = []; r.g.userData.poz(''); r.ht = 0; if (!bosta(r.x, r.z, .12)) { r.x = DX + 1; r.z = GD - .6; } } } else { r.hal0 = r.hal; r.ht = 0; }
  const yer = u => K.es.find(e => DL[e.t].cap && e.t === UR[u][5] && (DL[e.t].is ? !e.cg && (e.u === u && e.n < 5 || !e.n && !K.es.some(q => q !== e && q.u === u && q.n)) : (e.u === u || e.u == null || !e.n && !K.es.some(q => q !== e && q.u === u)) && e.n < DL[e.t].cap) && !D2.some(q => q.he === e && q.hal === 'diz')), az = u => K.es.some(e => e.u === u && e.n <= 5 && !e.cg) && yer(u), sigar = k => { const e = yer(k.u); return e && (DL[e.t].is || e.u !== k.u || DL[e.t].cap - e.n >= Math.min(k.n, 7)); }, bosK = k => !D2.some(q => q.ki === k && q.hal === 'al');
  if (r.hal === 'bos') {
    if (r.el) { const e = yer(r.el.u); if (e) { r.he = e; r.yol = yol([r.x, r.z], onu(e)) || [onu(e)]; r.hal = 'diz'; } else if (REYON.depoYer()) { r.he = REYON.depoYer(); r.yol = yol([r.x, r.z], onu(r.he)) || [onu(r.he)]; r.hal = 'dkoy'; } else if (r.bek < 0) { K.ko.push(r.el); r.el = null; koliCiz(); r.bek = 4; } }
    else if (r.bek < 0) { const kes = K.es.find(e => e.t === 'kasap' && e.cg), D = REYON.depolar().map(e => [e, (e.kl || []).findIndex(k => az(k.u))]).find(q => q[1] >= 0); let i = K.ko.findIndex(k => bosK(k) && az(k.u)); if (i < 0) i = K.ko.findIndex(k => bosK(k) && sigar(k)); if (i < 0 && REYON.depoYer()) i = K.ko.findIndex(bosK); if (kes && !KASA.acik() && !(yakin && yakin.e === kes)) { r.he = kes; r.yol = yol([r.x, r.z], onu(kes)) || [onu(kes)]; r.hal = 'kes'; r.dz = 0; } else if (D && !K.ko.some(k => az(k.u))) { r.he = D[0]; r.ku = D[0].kl[D[1]].u; r.yol = yol([r.x, r.z], onu(D[0])) || [onu(D[0])]; r.hal = 'dal'; } else if (i >= 0) { r.ki = K.ko[i]; r.yol = yol([r.x, r.z], [r.ki.x - .5, r.ki.z]) || [[r.ki.x, r.ki.z]]; r.hal = 'al'; } else { const b = [DX + 2.5 + r.no * .8, GD - .5]; if (Math.hypot(r.x - b[0], r.z - b[1]) > .6 && !eng(Math.floor(b[0]), GD - 1)) { r.yol = yol([r.x, r.z], b) || []; r.hal = 'don'; } } r.bek = .7; }
  } else if (r.hal === 'don') { if (yuru(r, dt)) r.hal = 'bos'; }
  else if (r.hal === 'al') { if (yuru(r, dt)) { const i = K.ko.indexOf(r.ki); if (i >= 0) { r.el = K.ko.splice(i, 1)[0]; koliCiz(); } r.hal = 'bos'; } }
  else if (r.hal === 'kes') { if (!K.es.includes(r.he) || !r.he.cg) { r.hal = 'bos'; r.dz = 0; r.g.userData.poz(''); } else if (yuru(r, dt)) { don(r, Math.atan2(-(mer(r.he)[0] - r.x), -(mer(r.he)[1] - r.z)), dt); r.g.userData.poz('kasada'); r.dz += dt; if (r.dz > .8 - egt('r') * .15) { r.dz = 0; REYON.kes(r.he); } } }
  else if (r.hal === 'dal') { if (yuru(r, dt)) { const j = K.es.includes(r.he) ? (r.he.kl || []).findIndex(k => k.u === r.ku) : -1; if (j >= 0) r.el = REYON.depoAl(r.he, j); r.hal = 'bos'; } }
  else if (r.hal === 'dkoy') { if (yuru(r, dt)) { if (K.es.includes(r.he) && (r.he.kl || []).length < REYON.DEPO) { REYON.depoKoy(r.he, r.el); r.el = null; } r.hal = 'bos'; r.bek = .4; } }
  else if (r.hal === 'diz') { if (yuru(r, dt)) { const e = r.he; if (K.es.includes(e) && (DL[e.t].is ? !e.cg && (e.u === r.el.u || !e.n) : e.u === r.el.u || !e.n)) { don(r, Math.atan2(-(mer(e)[0] - r.x), -(mer(e)[1] - r.z)), dt); r.dz = (r.dz || 0) + dt; if (r.dz < .9 - egt('r') * .2) { r.g.userData.poz('uzan'); } else { r.dz = 0; r.g.userData.poz(''); if (DL[e.t].is) { e.cg = { u: r.el.u, n: r.el.n }; e.pi = e.t === 'firin' ? 18 : 5; r.el = null; r.hal = 'bos'; r.bek = .4; elCiz(r, dt); return; } e.u = r.el.u; const n = Math.min(DL[e.t].cap - e.n, r.el.n); e.n += n; r.el.n -= n; urun(); if (!r.el.n) r.el = null; r.hal = 'bos'; r.bek = .4; } } else { r.hal = 'bos'; r.bek = .4; } } }
  r.g.userData.tasi = r.el && !(r.dz > 0) ? 1 : 0; if (r.el && !r.km) { r.km = tek('v2', 'koli', {}, true); scene.add(r.km); } if (r.km) { r.km.visible = !!r.el; const y = r.dz > 0 ? 0 : .72, u = r.dz > 0 ? .42 : .48; r.km.position.set(r.x - Math.sin(r.a) * u + (r.dz > 0 ? Math.cos(r.a) * .45 : 0), y, r.z - Math.cos(r.a) * u - (r.dz > 0 ? Math.sin(r.a) * .45 : 0)); r.km.rotation.y = r.a; } elCiz(r, dt);
}

/* --- temizlikçi: dökülen varsa koşar, yoksa boş yerleri paspaslar --- */
function temizciAdim(dt) {
  if (K.per.t && !temizci) { temizci = yeniEleman('t', DX + 1.5, GD - .8, 1.8); const p = temizci.pp = SAHNE.tek('olay', 'paspas', {}, true); p.position.set(.02, 1.10, -.36); p.rotation.set(.36, 0, 0); temizci.g.userData.P.g.add(p); temizci.lv = SAHNE.tek('olay', 'levha', {}, true); temizci.lv.visible = false; scene.add(temizci.lv); }
  if (!temizci) return; const r = temizci, U = r.g.userData; r.g.visible = !!K.per.t; if (!K.per.t) { r.lv.visible = false; return; } r.v = 1.75 + egt('t') * .35; r.hz = 0; r.bek -= dt; const le = K.le || [];
  if (r.hal !== 'git' && r.hal !== 'sil' && le.length && !OLAY.paspas) { const l = le.slice().sort((a, b) => Math.hypot(a.x - r.x, a.z - r.z) - Math.hypot(b.x - r.x, b.z - r.z))[0], d = Math.hypot(l.x - r.x, l.z - r.z) || 1, h = [[l.x + (r.x - l.x) / d * .72, l.z + (r.z - l.z) / d * .72], [l.x, l.z + .72], [l.x, l.z - .72], [l.x + .72, l.z], [l.x - .72, l.z], [l.x, l.z]].find(q => bosta(q[0], q[1], .16)) || [l.x, l.z]; r.l = l; r.yol = yol([r.x, r.z], h) || [h]; r.hal = 'git'; }
  if (r.hal === 'bos') { if (r.bek < 0) { const y = bosYer(); r.yol = y && yol([r.x, r.z], y) || []; r.hal = 'gez'; } }
  else if (r.hal === 'gez') { if (yuru(r, dt)) { r.hal = 'pas'; r.bek = arada(2.5, 5); } }
  else if (r.hal === 'pas') { if (r.bek < 0) { r.hal = 'bos'; r.bek = arada(.6, 2.2); } }
  else if (r.hal === 'git') { if (!le.includes(r.l)) { r.hal = 'bos'; r.lv.visible = false; } else if (yuru(r, dt)) { r.hal = 'sil'; r.t = 0; const s = [[.55, .3], [-.55, .3], [.5, -.4], [-.5, -.4]].map(q => [r.l.x + q[0], r.l.z + q[1]]).find(q => bosta(q[0], q[1], .2) && Math.hypot(q[0] - r.x, q[1] - r.z) > .5); if (s) { r.lv.position.set(s[0], 0, s[1]); r.lv.rotation.y = Math.random() * .6; r.lv.visible = true; } } }
  else if (r.hal === 'sil') { if (!le.includes(r.l)) { r.hal = 'bos'; r.bek = .5; r.lv.visible = false; } else { don(r, Math.atan2(-(r.l.x - r.x), -(r.l.z - r.z)), dt); r.t += dt * (1 + egt('t') * .45); if (r.t > 1.1) { r.t = 0; r.l.s -= .34; if (benY(r) < 7) SES.sil(); if (r.l.s <= .05) { K.le = le.filter(q => q !== r.l); OLAY.lekeCiz(); r.hal = 'bos'; r.bek = 1; r.lv.visible = false; } else OLAY.lekeBoy(); } } }
  const is = r.hal === 'pas' || r.hal === 'sil', s = is ? Math.sin(zaman * (4.6 + egt('t'))) : 0; r.sw = (r.sw || 0) + (s - (r.sw || 0)) * Math.min(1, dt * 10); r.pp.rotation.set(.36, r.sw * .15, r.sw * .30); U.poz('paspas'); U.yuz = r.hal === 'sil' ? 0 : 1; if (is) U.bak(0, -.34); else U.bak(null); elCiz(r, dt);
}

/* --- güvenlikçi: kapıda durur, ara sıra dolaşır, hırsızı kovalar --- */
function bekciAdim(dt) {
  if (K.per.g && !bekci) { bekci = yeniEleman('g', DX + 1, GD - .8, 1.7); const t = SAHNE.tek('olay', 'telsiz', {}, true); t.position.set(.03, -.30, -.055); t.rotation.set(-.15, PI, 0); bekci.g.userData.P.eL.add(t); }
  if (!bekci) return; const r = bekci, U = r.g.userData; r.g.visible = !!K.per.g; if (!K.per.g) return; r.hz = 0; r.bek -= dt; const h = OLAY.hirsiz(), ev = [DX - .35 >= .4 && bosta(DX - .4, GD - .55, .2) ? DX - .4 : DX + 2.4, GD - .55];
  if (h && h.hirsiz.f !== 'teslim' && (h.hirsiz.f === 'kac' || h.sep.length && Math.hypot(h.x - r.x, h.z - r.z) < 4 + egt('g'))) {
    if (r.hal !== 'kov') { r.hal = 'kov'; r.yz = 0; bil(T(`${EL_AD.g} hırsızın peşinde!`, `${EL_AD.g} is after the thief!`), '#8fd0ff'); } r.v = 4.15 + egt('g') * .35; r.yz -= dt; if (r.yz <= 0) { r.yz = .35; r.yol = yol([r.x, r.z], [h.x + (h.hz > 1 ? -Math.sin(h.a) * .6 : 0), Math.min(GD + 4, h.z + (h.hz > 1 ? -Math.cos(h.a) * .6 : 0))]) || [[h.x, h.z]]; r.hay = 1; } yuru(r, dt); U.poz(''); U.yuz = 2; U.bak(null); if (Math.hypot(h.x - r.x, h.z - r.z) < .75) { don(r, Math.atan2(-(h.x - r.x), -(h.z - r.z)), 1); OLAY.yakala(h, EL_AD.g); r.hal = 'dur'; r.bek = 2.6; r.yol = []; } elCiz(r, dt); return;
  }
  r.v = 1.7; if (r.hal === 'kov') { r.hal = 'don'; r.yol = yol([r.x, r.z], ev) || [ev]; }
  /* şüpheli birine yaklaşırsa hırsız çekinir */if (h && h.hirsiz.f === 'bak' && Math.hypot(h.x - r.x, h.z - r.z) < 2.6 + egt('g') * .5) h.hirsiz.goz += dt * .9;
  if (r.hal === 'bos') { if (Math.hypot(r.x - ev[0], r.z - ev[1]) > .3) { r.yol = yol([r.x, r.z], ev) || [ev]; r.hal = 'don'; } else { r.hal = 'dur'; r.bek = arada(9, 16); } }
  else if (r.hal === 'don' || r.hal === 'gez') { if (yuru(r, dt)) { r.bek = r.hal === 'gez' ? arada(2, 3.5) : arada(9, 16); r.hal = r.hal === 'gez' ? 'bak' : 'dur'; } }
  else if (r.hal === 'bak') { if (r.bek < 0) { r.hal = 'don'; r.yol = yol([r.x, r.z], ev) || [ev]; } }
  else if (r.hal === 'dur') { if (Math.hypot(r.x - ev[0], r.z - ev[1]) < .5) don(r, r.x < DX + 1 ? -.9 : .9, dt, 5); if (r.bek < 0) { const y = h && h.hirsiz.f !== 'teslim' && Math.random() < .5 + egt('g') * .15 ? [h.x, h.z] : bosYer(); r.yol = y && yol([r.x, r.z], y) || []; r.hal = 'gez'; } }
  U.yuz = 0; U.poz(r.hz > .2 ? '' : 'nobet'); U.bak(null); elCiz(r, dt);
}
