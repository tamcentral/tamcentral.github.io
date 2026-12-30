/* Market Kur — banka: kredi çekilir, her akşam taksidi kesilir. Batan dükkân silinmez, eşya satıp devam edebilir. */
const BANKA = (() => {
  const TUR = [{ v: 1500, t: 180, g: 10, sv: 1 }, { v: 5000, t: 590, g: 10, sv: 4 }, { v: 15000, t: 1170, g: 15, sv: 7 }];
  const taksit = () => K.kr2 && K.kr2.g > 0 ? K.kr2.t : 0;
  function cek(i) { const q = TUR[i]; if (taksit() || q.sv > sev()) return; K.kr2 = { t: q.t, g: q.g }; K.para += q.v; SES.satis(); bil('🏦 ' + T(`${tl(q.v)} kredi çektin, ${q.g} gün ${tl(q.t)} ödeyeceksin`, `Borrowed ${tl(q.v)}, ${tl(q.t)} a day for ${q.g} days`), '#8fd0ff'); sakla(); }
  const kapat = () => { const b = Math.round(taksit() * K.kr2.g * .92); if (!taksit() || K.para < b) return; K.para -= b; if (gun0) gun0.gid += b; K.kr2 = null; SES.satis(); bil('🏦 ' + T('Kredini kapattın!', 'Loan paid off!'), '#7dff8a'); sakla(); };
  /* gün sonu */
  function gunSonu() { const t = taksit(); if (!t) return 0; K.para -= t; if (--K.kr2.g <= 0) { K.kr2 = null; bil('🏦 ' + T('Kredin bitti!', 'Loan paid off!'), '#7dff8a'); } return t; }
  function sekme(iz, kart) {
    const t = taksit(); if (t) { const b = Math.round(t * K.kr2.g * .92); kart(iz, 'paratorba', T('Kredi borcun', 'Your loan'), T(`${K.kr2.g} gün daha, her akşam ${tl(t)} kesilir. Şimdi kapatırsan %8 daha az ödersin`, `${K.kr2.g} more days, ${tl(t)} each evening. Pay now and save 8%`), b, a => { dugme(a, T('Borcu kapat', 'Pay off'), () => { kapat(); yenile(); }, 'ek_').disabled = K.para < b; }); return; }
    TUR.forEach((q, i) => { const kl = q.sv > sev(); if (kl && i && TUR[i - 1].sv > sev()) return; kart(iz, 'paratorba', T(`${tl(q.v)} kredi`, `${tl(q.v)} loan`), kl ? T(`${q.sv}. seviyede açılır`, `Unlocks at level ${q.sv}`) : T(`${q.g} gün boyunca her akşam ${tl(q.t)} ödersin`, `Pay ${tl(q.t)} each evening for ${q.g} days`), null, a => { if (!kl) dugme(a, T('Kredi çek', 'Borrow'), () => { cek(i); yenile(); }, 'ek_'); }, kl); });
  }
  /* hiç malı, koli parası olmayan oyuncu kapalı dükkânda takılıp kalmasın */
  const caresiz = () => { const uc_ = Math.min(...UR.map((u, i) => u[6] <= sev() ? OLAY.alis(i) * 12 : 1e9)); return !K.ko.length && !K.sip.length && !KARGO.yolda() && !el && !elY.length && !K.es.some(e => e.kl && e.kl.length) && K.para < uc_ + 60; };
  /* iflas: eşyalar satılır, kasa ve bir raf kalır, market yaşamaya devam eder */
  function kurtul() { let t = 0; const k = K.es.find(e => e.t === 'kasa'), r = K.es.find(e => e.t === 'raf' || e.t === 'stand'); for (const e of K.es) { if (e === k || e === r) continue; t += DL[e.t].f * GERI; } for (const e of K.kr) t += DL[e.t].f * GERI; K.kr = K.kr.filter(e => e.t === 'kasa' && !k); K.es = K.es.filter(e => e === k || e === r); if (r) { r.n = 0; r.u = null; } K.per = { k: 0, r: 0, t: 0, g: 0 }; K.kr2 = null; K.ko = []; K.sip = []; K.le = []; K.eksi = 0; K.para = Math.max(900, Math.round(K.para + t)); elemanSifir(); insa(); koliCiz(); KARGO.sifir(); KARGO.krCiz(); sakla(); bil(T('Borcu kapattın, sıfırdan toparlıyorsun', 'Debts cleared, time to rebuild'), '#7dff8a'); }
  return { TUR, taksit, cek, kapat, gunSonu, sekme, caresiz, kurtul };
})();
