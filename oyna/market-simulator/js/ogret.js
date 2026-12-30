/* Market Kur — ilk gün öğretmeni: dükkân boş başlar, ne yapacağını duruma bakarak söyler. */
const OGRET = (() => {
  const vitrin = () => K.es.filter(e => DL[e.t].cap), malVar = () => K.es.some(e => e.n > 0), sipte = f => [...(K.sip || []), ...KARGO.kalan()].some(f);
  /* 0 raf yok, 1 raf var mal yok, 3 mal var satış yok, 4 öğrendi */
  function adim() { if (K.adim >= 4 || demo) return; K.adim = K.sat > 0 ? 4 : malVar() ? 3 : vitrin().length ? 1 : 0; if (K.adim === 4) { bil(T('İlk satışın hayırlı olsun! Artık dükkân senin', 'First sale! The shop is yours now'), '#7dff8a'); bild[0].t = 7; SES.sevye(); sakla(); } }
  function yazi() {
    if (K.adim >= 4 || demo) return ''; const v = vitrin(), el_ = T('sarı düğme', 'the yellow button');
    if (kurT) return T('Koyacağın yere bak, ✓ ile yerleştir', 'Look at the spot, press ✓ to place');
    if (el) { const t = UR[el.u][5]; if (!v.some(e => e.t === t)) return T(`${UR[el.u][0][0]} için ${DL[t].ad[0]} lazım. Koliyi bırak, mağazadan al`, `${UR[el.u][0][1]} needs a ${DL[t].ad[1]}. Drop it and buy one`); return T(`${DL[t].ad[0]} önüne git, ${el_}ye basıp diz`, `Go to the ${DL[t].ad[1]} and press ${el_}`); }
    if (!v.length) { if ((K.kr || []).length) return T(`Kapının önündeki büyük pakete bak, ${el_}ye bas`, `Look at the big parcel outside, press ${el_}`); if (sipte(s => s.e.length)) return T('Kargo yolda, kapının önünde bekle', 'The van is coming, wait by the door'); return T('Dükkân boş! Mağaza’ya dokun, “Eşya ve raflar”dan bir raf sipariş et', 'Empty shop! Tap Shop and order a shelf'); }
    if (!malVar()) { if (K.ko.length) return T(`Kapının önündeki koliye bak, ${el_}yle al`, `Look at the box outside and press ${el_}`); if (sipte(s => s.u.length)) return T('Kargo yolda, kapının önünde bekle', 'The van is coming, wait by the door'); return T(`Şimdi ${DL[v[0].t].ad[0].toLocaleLowerCase('tr')} için ürün sipariş et (Mağaza)`, `Now order goods for the ${DL[v[0].t].ad[1]} (Shop)`); }
    if (K.kap === 1) return T(`Raf hazır! Kapının solundaki KAPALI tabelasına bak, ${el_}yle çevir`, `Ready! Look at the CLOSED sign by the door and press ${el_}`);
    const k = K.es.find(e => e.t === 'kasa'); if (k && k.m && k.m.var) return T(`Müşteri kasada! Kasaya bak, ${el_}ye bas`, `Customer at the till! Look at it, press ${el_}`); return MU.some(m => m.ic) ? T('İlk müşterin içeride, kasada hazır ol', 'Your first customer is in, get to the till') : T('Dükkân açıldı, müşteri birazdan gelir', 'You are open, customers are coming');
  }
  return { adim, yazi };
})();
