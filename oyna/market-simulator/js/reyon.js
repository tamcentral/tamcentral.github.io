/* Market Kur — fırın, kasap, depo rafı, el arabası, fiyat etiketleri, otomatik sipariş. */
let elY = []; /* el arabasındaki diğer koliler */
const REYON = (() => {
  const PIS = 18, KES = 5, DEPO = 9; let KD = [], arG = null, kesT = 0, otoT = 2; const etM = new Map();
  const gecBil = m => bil(m, '#ff9a7a');

  /* --- fırına / kasaba koli koyma --- */
  function koy(e) {
    const u = el.u; if (e.cg) { gecBil(e.t === 'firin' ? T('Fırın çalışıyor, bekle', 'The oven is busy') : T('Önce tezgâhtaki eti doğra', 'Chop what is on the board first')); SES.hata(); return; }
    if (e.n > 0 && e.u !== u) { gecBil(T('Önce tezgâhtaki ürün bitsin', 'Sell what is on display first')); SES.hata(); return; } if (e.n > 6) { gecBil(T('Tezgâh dolu', 'The display is full')); return; }
    e.cg = { u, n: el.n }; e.pi = e.t === 'firin' ? PIS : KES; el.n = 0; SES.koliKoy(); if (gun0) gun0.dz = (gun0.dz || 0) + 1; elBitti(); if (e.t === 'firin') bil(UR[u][7] + ' ' + T('Fırına verildi, pişiyor', 'In the oven'), '#ffb347'); sakla();
  }
  function bitti(e) { const c = e.cg; e.cg = null; e.u = c.u; e.n = Math.min(DL[e.t].cap, (e.n || 0) + c.n); urun(); sakla(); }
  function kes(e) { if (kesT > 0 || !e.cg) return; kesT = .28; e.pi--; SES.bicak(); const [x, z] = mer(e); uc.push({ p: new THREE.Vector3(x, 1.35, z), m: T('tak!', 'chop!'), t: .5 }); if (e.pi <= 0) { bitti(e); bil(UR[e.u][7] + ' ' + T(`${UR[e.u][0][0]} tezgâhta`, `${UR[e.u][0][1]} on display`), '#7dff8a'); } }

  /* --- depo rafı --- */
  const depolar = () => K.es.filter(e => e.t === 'depo'), depoYer = () => depolar().find(e => (e.kl || []).length < DEPO);
  function depoKoy(e, k) { (e.kl = e.kl || []).push({ u: k.u, n: k.n }); depoCiz(); }
  function depoAl(e, i) { const k = e.kl.splice(i, 1)[0]; depoCiz(); return k; }
  function depoCiz() { for (const m of KD) scene.remove(m); KD = []; for (const e of depolar()) { const [x, z] = mer(e), a = e.r * PI / 2, c = Math.cos(a), s = Math.sin(a); (e.kl || []).forEach((k, i) => { const m = tek('v2', 'koli', {}, true), lx = ((i % 3) - 1) * .62; m.scale.setScalar(.94); m.position.set(x + lx * c, [.165, .825, 1.485][Math.floor(i / 3)], z - lx * s); m.rotation.y = a; m.userData.dk = { e, i }; scene.add(m); KD.push(m); }); } }

  /* --- el arabası: 3 koli birden --- */
  const arabaVar = () => !!K.arb, yerVar = () => el && arabaVar() && elY.length < 2;
  function arabaCiz() { if (arG) { scene.remove(arG); arG = null; } if (!el || !arabaVar()) return; arG = new THREE.Group(); arG.add(tek('reyon', 'elarabasi', {}, true)); for (const s of [-1, 1]) { const a = tek('insan', 'onkol', {}); a.scale.set((s < 0 ? 1 : -1) * 1.12, 1.12, 1.12); a.position.set(s * .20, 1.10, .60); a.rotation.set(1.18, 0, s * .10); arG.add(a); } [el, ...elY].forEach((k, i) => { const m = tek('v2', 'koli', {}, true); m.scale.setScalar(.86); m.position.set(0, .15 + i * .375, -.02); m.rotation.y = (i % 2 ? .05 : -.04); arG.add(m); }); scene.add(arG); }

  /* --- fiyat etiketleri --- */
  const EG = new THREE.PlaneGeometry(.80, .165), EY = { raf: [1.862, -.392, 0], dolap: [1.80, -.440, 0], stand: [1.03, .40, 0], firin: [.495, -.432, 0], kasap: [.70, -.434, 0] };
  function etMal(u, f, ind) { const k = [u, f, ind].join(); if (etM.has(k)) return etM.get(k); if (etM.size > 80) { for (const m of etM.values()) { m.map.dispose(); m.dispose(); } etM.clear(); etSay++; }
    const c = document.createElement('canvas'); c.width = 1024; c.height = 212; const x = c.getContext('2d'); x.scale(2, 2); const W = 512, H = 106; x.fillStyle = ind ? '#d8352b' : '#fbf7ee'; x.fillRect(0, 0, W, H); x.fillStyle = ind ? '#ffc93c' : '#17553a'; x.fillRect(0, 0, W, 9); x.textBaseline = 'middle'; x.fillStyle = ind ? '#fff' : '#17352a'; x.textAlign = 'left'; let b = 46; const a = T(...UR[u][0]); do x.font = `800 ${b}px ${F}`; while (x.measureText(a).width > 275 && (b -= 3) > 18); x.fillText(a, 20, 60); x.textAlign = 'right'; x.font = `900 62px ${F}`; x.fillStyle = ind ? '#ffe04a' : '#d8352b'; x.fillText(f + ' ₺', W - 18, 60); if (ind) { x.font = `700 30px ${F}`; x.fillStyle = 'rgba(255,255,255,.8)'; const w = 330; x.fillText(K.fy[u] + '', w, 60); x.fillRect(w - x.measureText(K.fy[u] + '').width - 3, 59, x.measureText(K.fy[u] + '').width + 6, 3); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; const m = new THREE.MeshBasicMaterial({ map: t, color: '#dcdcda' }); etM.set(k, m); return m; }
  let etSay = 0;
  function etiketler() { for (const g of KG) { const e = g.userData.e, y = EY[e.t]; if (!y) continue; let p = g.userData.et; if (e.u == null) { if (p) p.visible = false; continue; } const k = [e.u, OLAY.fiyat(e.u), K.ind, etSay].join(); if (!p) { p = g.userData.et = new THREE.Mesh(EG, etMal(e.u, OLAY.fiyat(e.u), K.ind)); p.position.set(0, y[0], y[1]); p.rotation.y = PI; g.add(p); p.userData.k = k; if (e.t === 'stand') { const s = new THREE.Mesh(new THREE.PlaneGeometry(.80, .165), p.material); s.visible = false; } } p.visible = true; if (p.userData.k !== k) { p.userData.k = k; p.material = etMal(e.u, OLAY.fiyat(e.u), K.ind); } } }

  /* --- otomatik sipariş --- */
  const stok = u => K.es.reduce((a, e) => a + (e.u === u ? e.n : 0) + (e.cg && e.cg.u === u ? e.cg.n : 0) + (e.kl || []).reduce((s, k) => s + (k.u === u ? k.n : 0), 0), 0) + [...K.ko, el, ...elY, ...RAFCI.map(r => r.el)].reduce((a, k) => a + (k && k.u === u ? k.n : 0), 0) + [...(K.sip || []), ...KARGO.kalan()].reduce((a, s) => a + s.u.reduce((q, [i, n]) => q + (i === u ? n * KOLI : 0), 0), 0);
  function siparis(u) { const c = OLAY.alis(u) * KOLI; if (K.para - c < -VERESIYE || K.ko.length + KARGO.bekleyen() >= 24) return false; K.para -= c; if (gun0) gun0.gid += c; KARGO.ver([[u, 1]], []); return true; }

  /* --- her karede --- */
  function adim(dt) {
    kesT -= dt; for (const e of K.es) if (e.t === 'firin' && e.cg) { e.pi -= dt; if (e.pi <= 0) { bitti(e); const [x, z] = mer(e); if (Math.hypot(x - HX.x, z - HX.z) < 12) SES.firin(); bil(UR[e.u][7] + ' ' + T(`${UR[e.u][0][0]} pişti, sıcacık!`, `${UR[e.u][0][1]} is ready!`), '#ffb347'); } }
    otoT -= dt; if (otoT < 0) { otoT = 2.5; for (const u in K.oto || {}) if (K.oto[u] && K.es.some(e => e.u === +u) && stok(+u) < 7 && K.para > OLAY.alis(+u) * KOLI) { if (siparis(+u)) bil('📦 ' + T(`${UR[u][0][0]} kendiliğinden sipariş edildi`, `Auto-ordered ${UR[u][0][1]}`), '#8fd0ff'); break; } }
  }
  function ciz() { if (arG) { arG.visible = !kurT && !KASA.acik(); arG.position.set(HX.x - Math.sin(ctl.yaw) * .92, 0, HX.z - Math.cos(ctl.yaw) * .92); arG.rotation.y = ctl.yaw; } }
  function etiket() { for (const e of K.es) if (e.cg) { const [a, b] = mer(e), [X, Y] = ek(a, e.t === 'firin' ? 1.72 : 1.45, b), k = e.t === 'firin' ? 1 - e.pi / PIS : 1 - e.pi / KES; balon(UR[e.cg.u][7] + ' ' + (e.t === 'firin' ? T('pişiyor', 'baking') : T('doğranacak', 'to chop')), X, Y, '#fff3d6', '#7a3d00', 13); x.fillStyle = 'rgba(0,0,0,.45)'; Kit.rr(x, X - 32, Y + 18, 64, 8, 4); x.fill(); x.fillStyle = '#ff9a2a'; Kit.rr(x, X - 32, Y + 18, Math.max(6, 64 * k), 8, 4); x.fill(); } }
  /* satılan / taşınan eşyanın içindekiler koliye döner */
  function bosalt(e) { if (e.cg) { K.ko.push(e.cg); e.cg = null; } for (const k of e.kl || []) K.ko.push(k); e.kl = []; if (e.n) K.ko.push({ u: e.u, n: e.n }); e.u = null; e.n = 0; }
  return { koy, kes, depoKoy, depoAl, depoYer, depolar, depoCiz, DEPO, yerVar, arabaVar, arabaCiz, etiketler, stok, siparis, adim, ciz, etiket, bosalt, get KD() { return KD; } };
})();
/* elindeki koli bitince arabadaki sıradakine geç */
function elBitti() { const k = elY.shift(); elde(k || null); }
