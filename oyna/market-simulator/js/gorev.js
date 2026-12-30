/* Market Kur — günlük görevler: her gün 3 iş, bitirdikçe para, üçü de biterse ikramiye. */
const GOREV = (() => {
  const g1 = (n, ...q) => T(...q), al = a => a.toLocaleLowerCase('tr');
  const TUR = {
    sat: { uy: () => 1, n: () => 10 + sev() * 5 + K.boy * 12, su: () => gun0.n, ad: q => [`${q.n} ürün sat`, `Sell ${q.n} items`] },
    ciro: { uy: () => 1, n: () => Math.round((120 + sev() * 95 + K.boy * 260) / 50) * 50, su: () => gun0.satis || 0, ad: q => [`${tl(q.n)} satış yap`, `Make ${tl(q.n)} in sales`], para: 1 },
    urun: { uy: () => K.es.some(e => e.u != null), u: () => (K.ol && K.ol.t === 'moda' && K.es.some(e => e.u === K.ol.u)) ? K.ol.u : sec1(K.es.filter(e => e.u != null)).u, n: () => Math.min(14, 4 + sev() + K.boy * 2), su: q => (gun0.us || {})[q.u] || 0, ad: q => [`${q.n} tane ${al(UR[q.u][0][0])} sat`, `Sell ${q.n} ${UR[q.u][0][1].toLowerCase()}`] },
    elle: { uy: () => K.per.k < K.es.filter(e => e.t === 'kasa').length, n: () => 4 + Math.min(6, sev()), su: () => gun0.el || 0, ad: q => [`Kasada ${q.n} hatasız satış yap`, `${q.n} perfect sales at the till`] },
    mutlu: { uy: () => 1, n: () => 6 + sev() * 2 + K.boy * 4, su: () => gun0.mut || 0, ad: q => [`${q.n} müşteri mutlu ayrılsın`, `${q.n} happy customers`] },
    yardim: { uy: () => K.adim >= 4, n: () => 2, su: () => gun0.yrd || 0, ad: q => [`Soru soran ${q.n} müşteriye yardım et`, `Help ${q.n} customers who ask`] },
    diz: { uy: () => !K.per.r, n: () => 2 + Math.floor(sev() / 2) + K.boy, su: () => gun0.dz || 0, ad: q => [`${q.n} koliyi raflara diz`, `Stock ${q.n} boxes`] },
    cesit: { uy: () => new Set(K.es.filter(e => e.u != null).map(e => e.u)).size < UR.filter(u => u[6] <= sev()).length, n: () => new Set(K.es.filter(e => e.u != null).map(e => e.u)).size + 1, su: () => new Set(K.es.filter(e => e.u != null && e.n > 0).map(e => e.u)).size, ad: q => [`Raflarda ${q.n} çeşit ürün olsun`, `Have ${q.n} products on shelves`] },
  };
  const odul = () => 35 + sev() * 15, ikramiye = () => 50 + sev() * 20;
  function sec() {
    const H = Object.keys(TUR).filter(k => TUR[k].uy()), L = []; /* ilk gün kolay ve öğretici */
    if (K.gun === 1) L.push('diz', 'elle', 'sat'); else { const son = K.grS || []; while (L.length < 3 && H.length) { const a = H.map(k => (son.includes(k) ? .35 : 1) * (k === 'cesit' && K.para < 700 ? .3 : 1)), t = a.reduce((x, y) => x + y, 0); let r = Math.random() * t, i = 0; while (r > a[i] && i < a.length - 1) r -= a[i++]; const k = H.splice(i, 1)[0]; if (k === 'ciro' && L.includes('sat') || k === 'sat' && L.includes('ciro')) continue; L.push(k); } }
    K.grS = L.slice(); gun0.gr = L.map(k => { const q = { k, ok: 0, od: odul() }; if (TUR[k].u) q.u = TUR[k].u(); q.n = K.gun === 1 ? { diz: 1, elle: 3, sat: 8 }[k] : TUR[k].n(); return q; }); gun0.grB = 0; anah = '';
  }
  const durum = q => Math.min(q.n, TUR[q.k].su(q)), yaz = q => T(...TUR[q.k].ad(q));
  let zam = 0, anah = '', kut = null;
  function adim(dt) {
    if (demo || !gun0) return; if (!gun0.gr) sec(); zam -= dt; if (zam > 0) return; zam = .3; for (const q of gun0.gr) if (!q.ok && durum(q) >= q.n) { q.ok = 1; ver(q.od); bil('✔ ' + T(`Görev bitti: ${yaz(q)}. +${tl(q.od)}`, `Task done: ${yaz(q)}. +${tl(q.od)}`), '#7dff8a'); bild[0].t = 6; SES.satis(); }
    if (!gun0.grB && gun0.gr.every(q => q.ok)) { gun0.grB = ikramiye(); ver(gun0.grB); K.grT = (K.grT || 0) + 1; U.yazi(T(`BÜTÜN GÖREVLER TAMAM! +${tl(gun0.grB)}`, `ALL TASKS DONE! +${tl(gun0.grB)}`), '#ffc93c'); SES.sevye(); sakla(); }
  }
  const ver = p => { K.para += p; gun0.gel += p; gun0.od = (gun0.od || 0) + p; };
  /* soldaki küçük kart */
  function ciz() {
    const g = U.st === 'play' && !panel && !kurT && !demo && !KASA.acik() && gun0 && gun0.gr; if (!kut) { kut = document.createElement('div'); kut.id = 'gr'; document.body.append(kut); } kut.style.display = g ? 'block' : 'none'; if (!g) return;
    const k = gun0.gr.map(q => durum(q) + '/' + q.ok).join() + K.gun; if (k === anah) return; anah = k; kut.innerHTML = ''; ekle(kut, 'div', 'b', T('Günün işleri', 'Today’s tasks'));
    for (const q of gun0.gr) { const d = ekle(kut, 'div', 'g' + (q.ok ? ' ok' : '')), a = ekle(d, 'i'); a.textContent = q.ok ? '✔' : ''; const o = ekle(d, 'div'); ekle(o, 'span', '', yaz(q)); if (!q.ok) { const c = ekle(o, 'div', 'c'), w = ekle(c, 'u'); w.style.width = Math.round(durum(q) / q.n * 100) + '%'; } ekle(d, 'b', '', q.ok ? '' : '+' + tl(q.od)); }
  }
  return { adim, ciz, sec, durum, yaz };
})();
