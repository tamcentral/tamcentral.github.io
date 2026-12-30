/* Market Kur — reklam: el ilanı, radyo, internet. Birkaç gün müşteriyi artırır. */
const REKLAM = (() => {
  const TUR = {
    ilan: { ad: ['El ilanı', 'Flyers'], im: 'ilan', f: () => 120 + K.boy * 60, g: 1, k: .30, sv: 1 },
    radyo: { ad: ['Yerel radyo', 'Local radio'], im: 'radyo', f: () => 420 + K.boy * 160, g: 3, k: .35, sv: 2 },
    unlu: { ad: ['Ünlü tavsiyesi', 'Star review'], im: 'telefon', f: () => 0, g: 2, k: .45, sv: 1, gizli: 1 },
    net: { ad: ['İnternet reklamı', 'Online ads'], im: 'telefon', f: () => 1100 + K.boy * 320, g: 5, k: .50, sv: 4 },
  };
  const su = k => (K.rek || []).find(r => r.t === k), carpan = () => 1 + (K.rek || []).reduce((a, r) => a + (TUR[r.t] ? TUR[r.t].k : 0), 0);
  function ver(k) { const q = TUR[k], f = q.f(); if (su(k) || K.para < f || q.sv > sev()) return false; K.para -= f; if (gun0) gun0.gid += f; (K.rek = K.rek || []).push({ t: k, g: q.g }); cikT = Math.min(cikT, 2); SES.sevye(); bil('📣 ' + T(`${q.ad[0]} verildi, müşteri artacak`, `${q.ad[1]} running, more customers coming`), '#7dff8a'); sakla(); return true; }
  function gunSonu() { K.rek = (K.rek || []).filter(r => --r.g > 0); }
  const ac = k => { const q = TUR[k], r = su(k); return r ? T(`Sürüyor, ${r.g} gün kaldı`, `Running, ${r.g} days left`) : q.sv > sev() ? T(`${q.sv}. seviyede açılır`, `Unlocks at level ${q.sv}`) : T(`${q.g} gün boyunca %${Math.round(q.k * 100)} daha çok müşteri`, `${Math.round(q.k * 100)}% more customers for ${q.g} days`); };
  return { TUR, su, carpan, ver, gunSonu, ac };
})();
