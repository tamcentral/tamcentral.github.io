/* Market Kur — paket sipariş: kurye motoruyla gelir, sen listedekileri raflardan toplayıp ona verirsin. Süre dolmadan verirsen fazlasını öder. */
const KURYE = (() => {
  let S = null, plan = [], M = null, kart_ = null, son = '';
  const GOR = { tip: 'E', ust: '#e2562a', alt: '#24272c', giysi: 'hirka', hirka: '#c9431f', ten: '#c98a5a', sac: '#241a14', sacT: 'sacE1' };
  const hazirU = () => [...new Set(K.es.filter(e => e.u != null && e.n >= 3 && !DL[e.t].is).map(e => e.u))];
  /* kapının iç yanında boş bir yer: müşterilerin yolunu kapatmasın */
  function yerBul() { for (const [x, z] of [[DX + 2, GD - 1], [DX - 1, GD - 1], [DX + 3, GD - 1], [DX + 2, GD - 2], [DX - 1, GD - 2], [DX + 3, GD - 2]]) if (x >= 0 && x < GW && !eng(x, z)) return [x + .5, z + .4]; return null; }
  function gel() {
    if (S || demo) return false; const A = hazirU().sort(() => Math.random() - .5), yr = yerBul(); if (A.length < 2 || !yr) return false; const n = Math.min(A.length, 2 + (sev() > 3 ? 1 : 0) + (sev() > 6 && Math.random() < .5 ? 1 : 0)), L = A.slice(0, n).map(u => ({ u, n: 1 + Math.floor(Math.random() * 3), k: 0 }));
    const m = musteri(GOR); gun0.mus--; m.ad = T('Kurye', 'Courier'); m.hal = 'kur'; m.yor = 1; m.sor = false; m.L = []; m.v = 2.2; m.sem = false; m.g.userData.P.k.add(SAHNE.tek('kurye', 'kask', {}, false)); m.kur = { f: 'gir' }; m.yol = yol([m.x, m.z], yr) || []; S = { L, t: 75 + L.reduce((a, q) => a + q.n, 0) * 6, m, yr }; S.t0 = S.t;
    if (!M) M = SAHNE.tek('kurye', 'motor', {}, true); M.position.set(DX - 2.6, .035, GD + 3.75); M.rotation.y = PI / 2; M.visible = true; if (M.parent !== scene) scene.add(M);
    SES.nota(880, .12, 'square', .05); SES.nota(1175, .18, 'square', .05); U.yazi(T('PAKET SİPARİŞİ!', 'DELIVERY ORDER!'), '#ffb35c'); bil('🛵 ' + T('Kurye geldi. Listedekileri raflardan topla, ona ver', 'Courier is here. Collect the list from the shelves and hand it over'), '#ffb35c'); bild[0].t = 8; return true;
  }
  const tamam = () => S && S.L.every(q => q.k >= q.n), isle = e => S && e && e.u != null ? S.L.find(q => q.u === e.u && q.k < q.n) : null;
  /* rafa bakıp E: birer birer sepete */
  function topla(e) { const q = isle(e); if (!q || el || e.cg) return false; if (!e.n) { bil(T('Bu raf boş', 'This shelf is empty'), '#ff9a7a'); SES.hata(); return true; } e.n--; q.k++; urun(); SES.diz(1); if (tamam()) { bil('🛵 ' + T('Hepsi tamam, kuryeye ver!', 'All set, give it to the courier!'), '#7dff8a'); SES.satis(); } return true; }
  function ver() {
    if (!S) return; if (!tamam()) { const k = S.L.filter(q => q.k < q.n).map(q => `${q.n - q.k} ${T(...UR[q.u][0])}`).join(', '); bil(T(`Daha şunlar lazım: ${k}`, `Still need: ${k}`), '#ffe04a'); bal(S.m, T('Eksik var abi', 'Something is missing'), 2, 0); return; }
    const top = S.L.reduce((a, q) => a + OLAY.fiyat(q.u) * q.n, 0), hiz = S.t / S.t0, p = Math.round(top * 1.2 + 10 + top * .25 * hiz), ad = S.L.reduce((a, q) => a + q.n, 0); K.para += p; K.ciro += p; K.sat += ad; gun0.gel += p; gun0.pkt = (gun0.pkt || 0) + 1; K.pkt = (K.pkt || 0) + 1; puan(.02); uc.push({ p: new THREE.Vector3(S.m.x, 1.9, S.m.z), m: '+' + tl(p), t: 2 }); SES.satis(); bil('🛵 ' + T(`Paket yola çıktı! +${tl(p)}`, `Order sent! +${tl(p)}`), '#7dff8a'); bal(S.m, T('Eyvallah, uçtum!', 'Thanks, gone!'), 2.5, 1); ifade(S.m, 1, 3); S.m.g.userData.tasi = 1; const pk = SAHNE.tek('kargo', 'esyakoli', {}, true); pk.scale.setScalar(.42); pk.position.set(0, 1.02, -.36); S.m.g.add(pk); son = 'tamam'; bitir(); sakla();
  }
  function bitir() { const m = S.m; S = null; m.kur = null; m.v = 2.5; git(m); if (kart_) { kart_.remove(); kart_ = null; } }
  function iptal() { /* süre doldu: toplanan ürünler rafa döner */ for (const q of S.L) { let k = q.k; for (const e of K.es) if (e.u === q.u && !e.cg) while (k > 0 && e.n < DL[e.t].cap) { e.n++; k--; } } urun(); puan(-.03); bal(S.m, T('Çok bekledim, gidiyorum', 'Waited too long, bye'), 3, -1); ifade(S.m, 2, 3); bil(T('Kurye bekleyemedi, sipariş iptal', 'The courier left, order cancelled'), '#ff9a7a'); SES.hata(); son = 'iptal'; bitir(); }
  function kuryeAdim(m, dt) { const k = m.kur, U_ = m.g.userData; if (!k || !S) { m.kur = null; git(m); return; } if (k.f === 'gir') { /* yolu kapanırsa takılıp kalmasın: olduğu yerde bekler, süresi işler */ if (yuru(m, dt) || (k.t = (k.t || 0) + dt) > 30) k.f = 'bekle'; return; } don(m, Math.atan2(m.x - HX.x, m.z - HX.z), dt, 4); poz(m, S.t < 18 ? 'saat' : S.t % 14 > 7 ? 'bel' : ''); U_.bak(0, .03); }
  function gunBasi() { S = null; plan = []; if (kart_) { kart_.remove(); kart_ = null; } if (demo || sev() < 2) return; if (Math.random() < .75) plan.push(GUN * arada(.12, .38)); if (sev() > 4 && Math.random() < .6) plan.push(GUN * arada(.48, .72)); }
  function ciz() {
    if (!S || U.st !== 'play' || panel) { if (kart_) kart_.style.display = 'none'; return; } if (!kart_) { kart_ = document.createElement('div'); kart_.id = 'kur'; document.body.append(kart_); kart_._k = ''; } kart_.style.display = KASA.acik() ? 'none' : ''; const k = S.L.map(q => q.u + ':' + q.k).join();
    if (k !== kart_._k) { kart_._k = k; kart_.innerHTML = ''; const h = document.createElement('b'); h.textContent = T('Paket sipariş', 'Delivery order'); kart_.append(h); for (const q of S.L) { const d = document.createElement('div'), t = q.k >= q.n; d.className = t ? 'ok' : ''; const i = document.createElement('img'); i.alt = ''; if (RSM['u' + q.u]) i.src = RSM['u' + q.u]; const a = document.createElement('span'), c = document.createElement('em'); a.textContent = T(...UR[q.u][0]); c.textContent = t ? '✓' : `${q.k}/${q.n}`; d.append(i, a, c); kart_.append(d); } const s = document.createElement('u'); s.append(document.createElement('i')); kart_.append(s); }
    const i = kart_.querySelector('u i'); i.style.width = Math.max(0, S.t / S.t0 * 100) + '%'; i.style.background = S.t < 20 ? '#e0412f' : '#ffc93c';
  }
  function adim(dt) {
    if (M) M.visible = !!S || MU.some(m => m.ad === T('Kurye', 'Courier') && m.z < GD + 2); if (plan.length && !K.kap && sure > plan[0] && !SURPRIZ.kes && !OLAY.hirsiz()) { if (KASA.acik()) plan[0] += 6; else { plan.shift(); gel(); } }
    if (S) { if (!MU.includes(S.m)) { S = null; if (kart_) { kart_.remove(); kart_ = null; } } else if (S.m.kur.f === 'bekle' && ((S.t -= dt * (KASA.acik() ? .5 : 1)) < 0 || sure > GUN * 1.02 || K.kap === 2)) iptal(); /* kasadayken süre yarı hızda akar */ } ciz();
  }
  /* raflarda ve kuryenin üstünde küçük işaretler */
  function etiket() { if (!S || KASA.acik()) return; if (S.m.kur.f === 'bekle') { const [X, Y] = ek(S.m.x, 2.12, S.m.z); balon(tamam() ? '🛵 ' + T('Paketi ver', 'Hand it over') : '🛵', X, Y, tamam() ? '#7dff8a' : '#ffc93c', '#2c1f04', 14); } for (const q of S.L) if (q.k < q.n) { const e = K.es.find(e => e.u === q.u && e.n > 0 && !e.cg); if (e) { const [x, z] = mer(e), [X, Y] = ek(x, e.t === 'stand' ? 1.45 : 2.2, z); balon(`${q.n - q.k} × ${T(...UR[q.u][0])}`, X, Y + Math.sin(zaman * 4 + q.u) * 3, '#ffc93c', '#2c1f04', 13); } } }
  return { gel, topla, isle, ver, adim, kuryeAdim, gunBasi, etiket, tamam, sifir() { S = null; plan = []; if (kart_) { kart_.remove(); kart_ = null; } if (M) M.visible = false; }, get S() { return S; }, get son() { return son; } };
})();
