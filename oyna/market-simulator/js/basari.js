/* Market Kur — hedefler: uzun vadeli işler, bitince para ödülü. */
const BASARI = (() => {
  const cesit = () => new Set(K.es.filter(e => e.u != null && e.n > 0).map(e => e.u)).size;
  const L = [
    ['ilk', ['İlk müşteri', 'First customer'], ['İlk satışını yap', 'Make your first sale'], () => K.sat, 1, 50],
    ['sat100', ['Esnaf', 'Shopkeeper'], ['100 ürün sat', 'Sell 100 items'], () => K.sat, 100, 150],
    ['sat1000', ['Mahallenin marketi', 'Local favourite'], ['1.000 ürün sat', 'Sell 1,000 items'], () => K.sat, 1000, 600],
    ['sat5000', ['Efsane market', 'Legend'], ['5.000 ürün sat', 'Sell 5,000 items'], () => K.sat, 5000, 2500],
    ['ciro', ['Kasa doldu', 'Full till'], ['Toplam 10.000 ₺ satış yap', 'Reach 10,000 ₺ in sales'], () => K.ciro, 10000, 400],
    ['ciro2', ['Zengin esnaf', 'Tycoon'], ['Toplam 100.000 ₺ satış yap', 'Reach 100,000 ₺ in sales'], () => K.ciro, 100000, 3000],
    ['gun7', ['İlk hafta', 'First week'], ['7 gün ayakta kal', 'Survive 7 days'], () => K.gun - 1, 7, 200],
    ['gun30', ['Koca bir ay', 'A whole month'], ['30 gün ayakta kal', 'Survive 30 days'], () => K.gun - 1, 30, 1500],
    ['boy2', ['Büyüyoruz', 'Growing'], ['Dükkânı 2 kez büyüt', 'Expand twice'], () => K.boy, 2, 500],
    ['boyS', ['Dev market', 'Giant store'], ['En büyük dükkâna ulaş', 'Reach the biggest size'], () => K.boy + 7 - BOY.length, 6, 5000],
    ['puan', ['Herkes seni seviyor', 'Loved by all'], ['5. günden sonra puanın 4,8 olsun', 'Rating of 4.8 after day 5'], () => K.gun > 5 ? K.puan : Math.min(K.puan, 4.7), 4.8, 500],
    ['ces', ['Aradığın her şey', 'One-stop shop'], ['Raflarda 12 çeşit ürün olsun', '12 products on shelves'], cesit, 12, 400],
    ['ces2', ['Yok yok', 'Everything!'], ['Raflarda 30 çeşit ürün olsun', '30 products on shelves'], cesit, 30, 3000],
    ['hir', ['Kartal göz', 'Eagle eye'], ['5 hırsız yakala', 'Catch 5 thieves'], () => K.yak || 0, 5, 500],
    ['tem', ['Tertemiz', 'Spotless'], ['10 döküntüyü kendin sil', 'Mop up 10 spills yourself'], () => K.silT || 0, 10, 300],
    ['ekip', ['Koca ekip', 'Full crew'], ['Dört işe de eleman al', 'Hire for all four jobs'], () => ['k', 'r', 't', 'g'].filter(k => K.per[k]).length, 4, 800],
    ['gor', ['Çalışkan', 'Hard worker'], ['10 gün bütün görevleri bitir', 'Finish all tasks on 10 days'], () => K.grT || 0, 10, 700],
    ['pkt', ['Kapıya kadar', 'To your door'], ['10 paket siparişi yetiştir', 'Fulfil 10 delivery orders'], () => K.pkt || 0, 10, 700],
    ['sus', ['Zevk sahibi', 'Good taste'], ['8 süsleme al', 'Buy 8 decorations'], () => (K.sahip || []).length + K.es.filter(e => DL[e.t].sus).length, 8, 400],
  ];
  let zam = 1; const var_ = id => !!(K.bas && K.bas[id]);
  function adim(dt) { if (demo || (zam -= dt) > 0) return; zam = 1; for (const [id, ad, , f, n, od] of L) if (!var_(id) && f() >= n) { K.bas = { ...K.bas, [id]: K.gun }; K.para += od; if (gun0) { gun0.gel += od; gun0.od = (gun0.od || 0) + od; } U.yazi('🏆 ' + T(...ad).toLocaleUpperCase('tr') + '!', '#ffc93c'); bil('🏆 ' + T(`Hedef tamam: ${ad[0]}. +${tl(od)}`, `Goal reached: ${ad[1]}. +${tl(od)}`), '#ffe04a'); bild[0].t = 7; SES.sevye(); sakla(); break; } }
  function sekme(p) { const iz = ekle(p, 'div', 'hd_'); for (const [id, ad, ac, f, n, od] of [...L].sort((a, b) => var_(a[0]) - var_(b[0]))) { const v = var_(id), d = ekle(iz, 'div', v ? 'ok' : ''), i = rsm(d, 'kupa'); const o = ekle(d, 'div'); ekle(o, 'b', '', T(...ad)); ekle(o, 'span', '', T(...ac)); if (!v) { const c = ekle(o, 'div', 'cb'); ekle(c, 'u').style.width = Math.min(100, Math.max(0, f() / n * 100)) + '%'; } ekle(d, 'em', '', v ? T('Tamam', 'Done') : '+' + tl(od)); } }
  return { adim, sekme, say: () => [L.filter(q => var_(q[0])).length, L.length] };
})();
