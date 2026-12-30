/* Market Kur — olaylar: günün haberi, indirim günü, yere dökülen süt, hırsız, güvenlik kamerası.
   Ana oyundan önce yüklenir, içindekiler oyun sırasında çalışır. */
const OLAY = (() => {
  const P = (n, col, g) => SAHNE.tek('olay', n, col || {}, g), DUZLEM = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v = new THREE.Vector3(), v2 = new THREE.Vector3();
  let kovaG = null, kovaP = null, lekeM = [], susG = null, kamG = [], paspasEl = null, elde_ = false, darbe = 0, darbeL = null, hirT = -1, alarmT = 0, sonHaber = '';

  /* --- günün haberi: bir gün önceden belli olur ki hazırlanasın --- */
  function haberSec() {
    if (K.gun % 30 === 0) return { t: 'bayram' }; if (K.gun % 7 === 0) return { t: 'pazar' };
    if (K.gun < 2 || Math.random() < .32) return null; const A = UR.map((_, i) => i).filter(i => UR[i][6] <= sev()), u = A[Math.floor(Math.random() * A.length)], r = Math.random();
    return r < .30 ? { t: 'toptan', u } : r < .44 ? { t: 'zam', u } : r < .74 ? { t: 'moda', u: Math.random() < .3 ? 2 : u } : r < .90 ? { t: 'kalabalik' } : { t: 'sakin' };
  }
  function haberYaz(o) {
    if (!o) return ''; const a = o.u != null ? T(...UR[o.u][0]) : '', i = o.u != null ? UR[o.u][7] + ' ' : '';
    return { toptan: i + T(`${a} toptancıda %40 ucuz`, `${a} is 40% off at the wholesaler`), zam: i + T(`${a} toptancıda zamlandı`, `${a} costs more at the wholesaler`), moda: i + (o.u === 2 ? T('Hava çok sıcak, su kapışılır', 'Hot day, water will fly off the shelf') : T(`Herkes ${a.toLocaleLowerCase('tr')} arıyor`, `Everyone wants ${a.toLowerCase()}`)), kalabalik: '🎉 ' + T('Mahallede şenlik var, kapı dolacak', 'Street festival, expect a crowd'), pazar: '🛒 ' + T('Pazar günü, herkes alışverişte', 'Sunday, everyone is shopping'), bayram: '🎉 ' + T('Bayram arifesi, herkes çikolata alıyor', 'Holiday eve, everyone buys chocolate'), sakin: '⚽ ' + T('Akşam maç var, sokaklar sakin', 'Match night, quiet streets') }[o.t];
  }
  const alis = u => Math.max(1, Math.round(UR[u][3] * (K.ol && K.ol.u === u ? K.ol.t === 'toptan' ? .6 : K.ol.t === 'zam' ? 1.35 : 1 : 1)));
  const fiyat = u => K.ind ? Math.max(1, Math.round(K.fy[u] * .8)) : K.fy[u];
  const carpan = () => REKLAM.carpan() * HAVA.carpan() * (K.ind ? 1.85 : 1) * (K.ol ? K.ol.t === 'kalabalik' ? 1.5 : K.ol.t === 'sakin' ? .7 : K.ol.t === 'pazar' ? 1.4 : K.ol.t === 'bayram' ? 1.75 : 1 : 1);
  const istek = () => K.ol && K.ol.t === 'moda' ? K.ol.u : K.ol && K.ol.t === 'bayram' ? 8 : HAVA.istek();
  function gunBasi() { K.ol = K.yar || null; K.yar = null; K.ind = 0; hirT = K.gun >= 3 && Math.random() < Math.min(.6, .3 + K.gun * .02) * (K.per.g ? .75 : 1) ? GUN * arada(.22, .68) : -1; sus(); const s = haberYaz(K.ol); if (s) { bil(T('Bugün: ', 'Today: ') + s, '#ffe04a'); bild[0].t = 9; } HAVA.gunBasi(); }
  function gunSonu() { K.yar = haberSec(); HAVA.sec(); K.ind = 0; REKLAM.gunSonu(); birak(1); }

  /* --- indirim günü --- */
  const IND_F = () => 120 + K.boy * 80, indBekle = () => Math.max(0, (K.indG || -9) + 3 - K.gun);
  function indirim() { if (K.ind || indBekle() || K.para < IND_F()) return false; K.para -= IND_F(); if (gun0) gun0.gid += IND_F(); K.ind = 1; K.indG = K.gun; cikT = Math.min(cikT, 1.5); sus(); sakla(); U.yazi(T('İNDİRİM GÜNÜ!', 'SALE DAY!'), '#ffc93c'); SES.sevye(); return true; }

  /* --- dükkâna asılanlar: indirim bezi, balonlar, kameralar, kova --- */
  function sus() {
    if (susG) scene.remove(susG); susG = null; for (const g of kamG) scene.remove(g); kamG = [];
    if (K.ind) { susG = new THREE.Group(); const a = P('afis', {}, true); a.position.set(GW / 2, 3, GD * .52); susG.add(a); for (const s of [-1.45, 2.62]) { const b = P('balonlar', {}, true); b.position.set(DX + s, 0, GD + .62); b.scale.setScalar(.92); b.userData.b = s; susG.add(b); } scene.add(susG); }
    if (K.kam) for (const [x, z, r] of [[.35, .35, -PI * .75], [GW - .35, GD - .35, PI * .25]]) { const g = P('kamera'); g.position.set(x, 3, z); g.rotation.y = r; g.userData.r = r; scene.add(g); kamG.push(g); }
    kovaKoy();
  }
  function kovaYeri() { const D = DO || new Set(), bos = (x, z) => !D.has(x + ',' + z); for (const x of [DX + 2, DX - 1, DX + 3, DX - 2, DX + 4, DX - 3, DX + 5]) if (x >= 0 && x < GW && bos(x, GD - 1)) return [x + .5, GD - .30, 0]; return [DX + 2.55, GD + .55, 0]; }
  function kovaKoy() { if (kovaG) scene.remove(kovaG); kovaG = new THREE.Group(); const [x, z] = kovaYeri(); kovaG.position.set(x, 0, z); const k = P('kova', {}, true); kovaP = P('paspas', {}, true); kovaP.position.set(-.05, 1.27, .02); kovaP.rotation.set(.10, .6, .09); kovaP.visible = !elde_; kovaG.add(k, kovaP); scene.add(kovaG); }

  /* --- dökülenler --- */
  const RENK = ['#fbfaf4', '#a9cfe4', '#e8a13a'];
  /* beyaz zeminde süt de seçilsin: altına yumuşak gölge */
  const LG = new THREE.PlaneGeometry(1.12, 1.12).rotateX(-Math.PI / 2), LM = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 26, 64, 64, 63); g.addColorStop(0, 'rgba(38,60,92,.34)'); g.addColorStop(.62, 'rgba(38,60,92,.18)'); g.addColorStop(1, 'rgba(38,60,92,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })() });
  function lekeCiz() { for (const m of lekeM) scene.remove(m); lekeM = (K.le || []).map(l => { const g = new THREE.Group(), m = P('leke' + (l.no || 1), { oleke: RENK[l.tur || 0] }); m.receiveShadow = true; g.add(m); { const k = new THREE.Mesh(LG, LM); k.position.y = -.002; m.add(k); } if (l.u != null) { const s = SAHNE.tek(UR[l.u][1], UR[l.u][2], {}, true); s.rotation.set(PI / 2 - .04, 0, l.a || 0); s.position.set(-.05, .075, .1); g.add(s); g.userData.s = s; } g.position.set(l.x, .004, l.z); g.rotation.y = l.a || 0; g.userData.l = l; scene.add(g); return g; }); lekeBoy(); }
  const lekeBoy = () => { for (const g of lekeM) { const s = .25 + .75 * g.userData.l.s; g.children[0].scale.set(s, 1, s); if (g.userData.s) g.userData.s.visible = g.userData.l.s > .7; } };
  function dok(x, z, u) { if (demo || (K.le || []).length >= 4) return false; const s = .3; x = Math.max(s, Math.min(GW - s, x)); z = Math.max(s, Math.min(GD - s, z)); if (!bosta(x, z, .12)) return false; (K.le = K.le || []).push({ x, z, u, tur: u === 2 ? 1 : 0, no: 1 + Math.floor(Math.random() * 3), a: Math.random() * 6, s: 1 }); lekeCiz(); SES.dokul(x, z); return true; }
  /* müşteri ıslak yere basarsa kayar */
  function kay(m) { if (m.kaydi || m.hz < .6 || !K.le || !K.le.length) return; for (const l of K.le) if (Math.hypot(l.x - m.x, l.z - m.z) < .16 + .24 * l.s) { m.kaydi = 1; m.kayT = 1.15; hisset(m, -.35, 'kaygan'); bal(m, sec1([T('Hop! Kayıyordum!', 'Whoa! Slippery!'), T('Yer ıslak!', 'Wet floor!')]), 2.2, -1); ifade(m, 4, 1.6); return; } }

  /* --- paspas --- */
  /* elde paspas: sapı elinde, ucu gerçekten yere değer */
  const BOYU = 1.176, kolV = new THREE.Vector3(), asagi = new THREE.Vector3(0, -1, 0);
  function al() { if (elde_) return; elde_ = true; kovaP.visible = false; if (!paspasEl) { paspasEl = new THREE.Group(); paspasEl.userData.p = P('paspas'); paspasEl.add(paspasEl.userData.p); paspasEl.userData.k = [1, -1].map(s => { const k = SAHNE.tek('insan', 'onkol', {}); k.scale.set(s * 1.12, 1.12, 1.12); { const u = SAHNE.tek('insan', 'kol', { ust: '#f2f2ee' }); u.position.set(0, .262, 0); k.add(u); } paspasEl.add(k); return k; }); } scene.add(paspasEl); SES.koliAl(); }
  function paspasYer() {
    const p = paspasEl.userData.p, q = Math.max(0, Math.min(1, (-ctl.pitch - .2) / .3)), b = Math.min(1, HX.v / 3), sal = Math.sin(darbe * PI * 2), gy = 1.27 - .25 * q + Math.sin(salla * 2) * .010 * b, gf = .52 - .08 * q + Math.sin(darbe * PI) * .10, gx = .20;
    paspasEl.position.set(HX.x, 0, HX.z); paspasEl.rotation.y = ctl.yaw; p.position.set(gx, gy, -gf); const h = Math.sqrt(Math.max(.02, BOYU * BOYU - gy * gy)), yn = v2.set(-.16 * q - sal * .42 * h * 1.1, -gy, -h * (.25 + .75 * q)).normalize(); p.quaternion.setFromUnitVectors(asagi, yn);
    paspasEl.userData.k.forEach((k, i) => { kolV.copy(yn).multiplyScalar(i ? .30 : -.04).add(p.position); const o = v.set(i ? -.24 : .36, 1.16, .02), d = kolV.clone().sub(o).normalize(); k.position.copy(kolV).addScaledVector(d, -.335); k.position.y -= .012; k.quaternion.setFromUnitVectors(asagi, d); });
  }
  function birak(sessiz) { if (!elde_) return; elde_ = false; darbe = 0; if (paspasEl) scene.remove(paspasEl); if (kovaP) kovaP.visible = true; if (!sessiz) SES.koliKoy(); }
  function silmeBasla(l) { if (darbe > 0) return; darbe = 1; darbeL = l; SES.sil(); }
  function paspasAdim(dt) {
    if (darbe > 0) { const o = darbe; darbe = Math.max(0, darbe - dt / .42); const l = darbeL; if (l && o > .45 && darbe <= .45) { l.s -= .34; if (l.s <= .05) { K.le = K.le.filter(q => q !== l); lekeCiz(); puan(.03); bil(T('Tertemiz oldu!', 'Spotless!'), '#7dff8a'); SES.tik(); darbeL = null; K.silT = (K.silT || 0) + 1; if (gun0) gun0.sil = (gun0.sil || 0) + 1; sakla(); } else lekeBoy(); } if (!darbe && l && darbeL && (ctl.keys.KeyE || fareB) && yakin && yakin.t === 'leke' && yakin.l === l) silmeBasla(l); }
    if (elde_ && paspasEl) { paspasEl.visible = !kurT && !KASA.acik(); paspasYer(); }
  }
  let fareB = false; addEventListener('mousedown', e => { if (!e.button) fareB = true; }); addEventListener('mouseup', () => { fareB = false; });

  /* --- hırsız --- */
  const HG = [{ tip: 'E', ust: '#33373f', giysi: 'hirka', hirka: '#262a31', alt: '#1c1e23', ten: '#d79a6c', sac: '#1a1614', ayk: '#2a2a30', sapkaM: ['bere', 'gunesg'], canta: '#1c1e23' }, { tip: 'E', ust: '#23262c', giysi: 'tisort', alt: '#2c3038', ten: '#e8b48c', sac: '#2a1a12', ayk: '#f0f0f2', sapkaM: ['bere', 'gunesg'], sakal: 1, canta: '#3a2a20' }];
  const hirsiz = () => MU.find(m => m.hirsiz);
  /* elemanlar da hırsızı izler */
  function hirsizGel() { const m = musteri(sec1(HG)); gun0.mus--; m.ad = T('Hırsız', 'Thief'); m.hal = 'hir'; m.yor = 1; m.sor = false; m.L = []; m.v = 1.85; m.hirsiz = { f: 'gir', kalan: 2, goz: 0, t: 0, son: null }; return m; }
  /* oyuncu adama bakıyor mu */
  function goruyor(m, uz = 3.4) { if (KASA.acik() || benY(m) > uz) return false; v.set(m.x - HX.x, 0, m.z - HX.z).normalize(); return -Math.sin(ctl.yaw) * v.x - Math.cos(ctl.yaw) * v.z > .82; }
  function hirsizAdim(m, dt) {
    const h = m.hirsiz, U = m.g.userData; h.t += dt; let bak = [Math.sin(h.t * 1.9) * .95, 0];
    if (h.f === 'gir') { if (yuru(m, dt)) { h.f = 'sec'; if (K.kam) { m.isaret = 1; bil('📹 ' + T('Kamera şüpheli birini gördü!', 'Camera spotted someone shady!'), '#ff9a7a'); SES.hata(); } } }
    else if (h.f === 'sec') { const E = K.es.filter(e => e.u != null && e.n > 0 && e !== h.son).sort((a, b) => fiyat(b.u) * Math.min(3, b.n) - fiyat(a.u) * Math.min(3, a.n)); if (h.kalan <= 0 || !E.length) { m.sep.length ? kac(m) : vazgec(m); return; } const e = E[Math.floor(Math.random() * Math.min(3, E.length))], y = yol([m.x, m.z], onu(e, .92)); if (!y) { h.son = e; h.kalan--; return; } Object.assign(m, { yol: y, he: e }); h.f = 'git'; }
    else if (h.f === 'git') { if (!K.es.includes(m.he) || m.he.n < 1) { m.he = null; h.f = 'sec'; } else if (yuru(m, dt)) { h.f = 'bak'; h.b = arada(1.7, 2.8); } }
    else if (h.f === 'bak') { don(m, Math.atan2(-(mer(m.he)[0] - m.x), -(mer(m.he)[1] - m.z)), dt); h.b -= dt; if (goruyor(m)) { h.goz += dt; bak = [benBak(m), .05]; h.b = Math.max(h.b, .5); if (h.goz > 1.7) { bal(m, T('Şey… sadece bakıyordum', 'Uh… just looking'), 2.4, 0); bil(T('Hırsızı gözünle korkuttun!', 'You stared the thief down!'), '#7dff8a'); puan(.02); if (m.sep.length) iade(m); vazgec(m); return; } } else h.goz = Math.max(0, h.goz - dt * .6); if (h.b < 0) { h.f = 'cal'; h.b = .7; } }
    else if (h.f === 'cal') { U.poz('uzan'); h.b -= dt; if (h.b < 0) { const e = m.he; if (K.es.includes(e) && e.n > 0) { const n = Math.min(e.n, 2 + Math.floor(Math.random() * 2)); e.n -= n; for (let i = 0; i < n; i++) m.sep.push({ u: e.u, f: fiyat(e.u) }); urun(); } U.poz(''); h.son = e; h.kalan--; m.he = null; h.f = h.kalan > 0 && Math.random() < .55 ? 'sec' : 'bekle'; h.b = .4; } }
    else if (h.f === 'bekle') { h.b -= dt; if (h.b < 0) kac(m); }
    else if (h.f === 'kac') { bak = [0, 0]; alarmT -= dt; if (alarmT < 0 && m.z < GD + 3) { alarmT = 1.35; SES.alarm(DX + 1, GD); } if (yuru(m, dt) || Math.abs(m.x - GW / 2) > GW / 2 + UZAKTAN - 1.5) { const k = m.sep.reduce((a, q) => a + alis(q.u), 0); if (gun0) { gun0.cal = (gun0.cal || 0) + k; } m.sep = []; m.sil = 1; bil(T(`Hırsız kaçtı! ${tl(k)}’lik mal gitti`, `The thief got away with ${tl(k)} of goods`), '#ff7a6a'); SES.hata(); } }
    else if (h.f === 'teslim') { U.poz('teslim'); bak = [benBak(m) * .7, -.1]; h.b -= dt; if (h.b < 0) { m.v = 1.5; vazgec(m); U.yuz = 3; } }
    if (m.hirsiz) U.bak(bak[0], bak[1]);
  }
  function kac(m) { const h = m.hirsiz; h.f = 'kac'; m.he = null; m.v = 3.75; m.hay = 6; m.isaret = 1; m.g.userData.poz(''); m.yol = yol([m.x, m.z], [Math.random() < .5 ? -UZAKTAN : GW + UZAKTAN, GD + 2.6]) || [[m.x, GD + 3]]; alarmT = 0; bil('🚨 ' + T('HIRSIZ KAÇIYOR! Koş, yakala!', 'THIEF! Run, catch him!'), '#ff5a4a'); bild[0].t = 6; bal(m, T('Eyvah!', 'Uh-oh!'), 1.5, -1); }
  function vazgec(m) { m.hirsiz = null; m.isaret = 0; m.hal = 'bekle_'; m.v = Math.min(m.v, 2); git(m, 0); m.g.userData.yuz = 3; m.g.userData.poz(''); }
  function iade(m) { for (const s of m.sep) { const e = K.es.find(q => q.u === s.u && q.n < DL[q.t].cap); if (e) e.n++; else { const k = K.ko.find(k => k.u === s.u && k.n < KOLI); if (k) k.n++; else { K.ko.push({ u: s.u, n: 1 }); koliCiz(); } } } m.sep = []; urun(); }
  function yakala(m, kim) { const h = m.hirsiz; if (!h || h.f === 'teslim') return; if (!m.sep.length) { bal(m, T('Yok, bakıyordum sadece', 'No, just looking'), 2.2, 0); bil(T('Hırsız vazgeçti, elini kolunu sallayıp gitti', 'The thief gave up and left'), '#7dff8a'); puan(.02); vazgec(m); return; }
    const n = m.sep.length, od = 30 + sev() * 12; iade(m); K.para += od; if (gun0) { gun0.gel += od; gun0.yak = (gun0.yak || 0) + 1; } K.yak = (K.yak || 0) + 1; puan(.06); h.f = 'teslim'; h.b = 2.4; m.yol = []; m.isaret = 0; SES.yakala(); U.yazi(T('YAKALADIN!', 'GOTCHA!'), '#7dff8a'); uc.push({ p: new THREE.Vector3(m.x, 1.6, m.z), m: '+' + tl(od), t: 1.6 }); bal(m, T('Tamam tamam, özür dilerim!', 'Okay, okay, sorry!'), 2.4, -1); bil(kim ? T(`${kim} hırsızı yakaladı! Mallar geri geldi`, `${kim} caught the thief!`) : T(`${n} ürünü geri aldın, mahalle ${tl(od)} ödül verdi`, `Recovered ${n} items, the street chipped in ${tl(od)}`), '#7dff8a'); }

  /* --- her karede --- */
  function adim(dt) {
    if (hirT > 0 && sure > hirT && sure < GUN * .85 && !demo) { hirT = -1; if (K.es.some(e => e.n > 2)) hirsizGel(); }
    paspasAdim(dt); for (const g of kamG) g.rotation.y = g.userData.r + Math.sin(zaman * .5) * .55; if (susG) for (const b of susG.children) if (b.userData.b) b.rotation.z = Math.sin(zaman * 1.3 + b.userData.b) * .03;
    kovaG.visible = true;
  }
  /* --- bakılan şey --- */
  function bakis(nis) {
    const m = hirsiz(); if (m && m.hirsiz.f !== 'teslim' && benY(m) < (m.hirsiz.f === 'kac' ? 2.5 : 2.2)) { v.set(m.x, 1.2, m.z).sub(camera.position); const y = v.length(); v.normalize(); if (v.dot(camera.getWorldDirection(v2)) > (y < 1.3 ? .72 : .86)) return { t: 'hirsiz', m }; }
    if (!el && kovaG) { const h = nis.intersectObject(kovaG, true)[0]; if (h && h.object.visible) return { t: 'kova' }; }
    if (!el && lekeM.length && nis.ray.intersectPlane(DUZLEM, v) && v.distanceTo(camera.position) < 3.1) for (const l of K.le) if (Math.hypot(l.x - v.x, l.z - v.z) < .46) return { t: 'leke', l };
    return null;
  }
  function etki(y) { if (y.t === 'hirsiz') { yakala(y.m); return true; } if (y.t === 'kova') { elde_ ? birak() : al(); return true; } if (y.t === 'leke') { if (elde_) silmeBasla(y.l); else { bil(T('Önce kovadan paspası al', 'Grab the mop from the bucket first'), '#ffe04a'); } return true; } return false; }
  function yazi(y, t) { return y.t === 'hirsiz' ? [t + (y.m.sep.length ? T('YAKALA!', 'CATCH!') : T('Yardımcı olayım mı?', 'Can I help you?')), y.m.sep.length ? T('Hırsız', 'Thief') : T('Şüpheli biri', 'Shady guy')] : y.t === 'kova' ? [t + (elde_ ? T('Paspası bırak', 'Put mop back') : T('Paspası al', 'Take the mop')), T('Temizlik kovası', 'Mop bucket')] : [elde_ ? t + T('Sil', 'Mop up') : T('Paspas kovada', 'Mop is in the bucket'), y.l.tur === 1 ? T('Yere su dökülmüş', 'Spilled water') : T('Yere süt dökülmüş', 'Spilled milk')]; }
  /* hırsızın üstündeki işaret, temizlenecek yerler */
  function etiket() { for (const m of MU) if (m.isaret) { const [X, Y] = ek(m.x, 2.05, m.z); balon('🚨', X, Y - (m.balT > 0 ? 30 : 0), '#ff5a4a', '#fff', 16); } if (!elde_) for (const l of K.le || []) { const [X, Y] = ek(l.x, .5, l.z); balon(T('Temizle', 'Clean up'), X, Y, 'rgba(255,255,255,.88)', '#17553a', 12); } }
  function yukle() { K.le = K.le || []; lekeCiz(); }
  return { gunBasi, gunSonu, haberYaz, alis, fiyat, carpan, istek, indirim, IND_F, indBekle, sus, kovaKoy, dok, kay, al, birak, adim, bakis, etki, yazi, etiket, yukle, lekeBoy, hirsizAdim, hirsizGel, hirsiz, yakala, lekeCiz, get paspas() { return elde_; }, get _lekeler() { return lekeM; }, get kova() { return kovaG; } };
})();
