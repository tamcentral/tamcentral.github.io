/* Market Kur — mahalle havası: veresiye defteri, pazarlık, çay, çocuklu müşteri. */
const ESNAF = (() => {
  const VER_EN = 8; let COC = [];
  const toplam = () => (K.ver || []).reduce((a, v) => a + v.t, 0);
  /* kasada ödeme öncesi: müşterinin bir isteği var mı */
  function istek(s) {
    const m = s.m; if (demo || m.ist || s.top < 12 || K.gun < 2) return null; m.ist = 1; const mah = /Teyze|Amca|Dede/.test(m.ad);
    if (Math.random() < (mah ? .30 : .05) && (K.ver || []).length < VER_EN && !(K.ver || []).some(v => v.ad === m.ad)) return { tip: 'ver', yazi: T(`Evladım, ${s.top} ₺’yi deftere yazıver, maaş yatınca veririm.`, `Put ${s.top} ₺ on my tab, dear. I’ll pay on payday.`), evet: T('Deftere yaz', 'Put it on the tab'), hayir: T('Bugün nakit olsun', 'Cash today') };
    if (Math.random() < (m.huy === 'tutumlu' ? .45 : mah ? .30 : .05)) { const y = Math.max(1, s.top - Math.max(1, Math.round(s.top * (.08 + Math.random() * .08)))); return { tip: 'paz', y, yazi: T(`${s.top} ₺ çok, ${y} olsun mu?`, `${s.top} ₺ is a lot. How about ${y}?`), evet: T(`Tamam, ${y} ₺ olsun`, `Fine, ${y} ₺`), hayir: T('Olmaz, fiyat bu', 'Sorry, fixed price') }; }
    return null;
  }
  /* cevap: true dönerse satış veresiye bitti */
  function cevap(s, evet) {
    const m = s.m, i = s.ist; s.ist = null; if (i.tip === 'paz') { if (evet) { s.top = i.y; hisset(m, .45, 'pazarlik'); bal(m, '😊 ' + T('Allah bereket versin!', 'Bless you!'), 2.2, 1); ifade(m, 1, 3); } else if (Math.random() < .75) { hisset(m, -.15); bal(m, T('Eh, ne yapalım…', 'Oh well…'), 2, 0); ifade(m, 3, 2.5); } else { hisset(m, -.4, 'pahali'); m.not.pahaliU ??= m.sep[0] ? m.sep[0].u : 0; bal(m, T('Aman be, pintiye bak!', 'What a miser!'), 2.2, -1); ifade(m, 2, 3); } return false; }
    if (evet) { (K.ver = K.ver || []).push({ ad: m.ad, t: s.top, g: K.gun + 2 + Math.floor(Math.random() * 3), e: 0 }); hisset(m, .7, 'veresiye'); bal(m, '😊 ' + T('Eksik olma evladım!', 'You are a gem!'), 2.4, 1); ifade(m, 1, 3); bil('📒 ' + T(`${m.ad} deftere yazıldı: ${tl(s.top)}`, `${m.ad} on the tab: ${tl(s.top)}`), '#ffe04a'); sakla(); return true; }
    hisset(m, -.2); bal(m, T('Peki evladım, vereyim', 'All right then'), 2, 0); return false;
  }
  function gunBasi() { const k = []; for (const v of K.ver || []) { if (v.g > K.gun) { k.push(v); continue; } const r = Math.random(); if (r < .8 || v.e >= 2 && r < .93) { const b = Math.random() < .3 ? 2 + Math.floor(Math.random() * 6) : 0; K.para += v.t + b; gun0.gel += v.t + b; bil('📒 ' + T(`${v.ad} borcunu ödedi: +${tl(v.t + b)}${b ? ' (üstü kalsın dedi)' : ''}`, `${v.ad} paid the tab: +${tl(v.t + b)}`), '#7dff8a'); } else if (v.e >= 2) bil('📒 ' + T(`${v.ad} taşınmış, ${tl(v.t)} yandı`, `${v.ad} moved away, ${tl(v.t)} lost`), '#ff9a7a'); else { v.e++; v.g = K.gun + 2; k.push(v); bil('📒 ' + T(`${v.ad}: “İki gün daha idare et”`, `${v.ad}: “Two more days, please”`), '#ffe04a'); } } K.ver = k; }
  function defter() { pan(p => { bas(p, T('Veresiye defteri', 'Tab book'), 1); const L = K.ver || []; if (!L.length) ekle(p, 'p', '', T('Defter boş. Mahalleli bazen kasada “yazıver” der, buraya düşer.', 'Empty. Neighbours sometimes ask to pay later; it shows up here.')); for (const v of L) { const d = ekle(p, 'div', 'sat'); ekle(d, 'span', '', v.ad + (v.e ? ' ' + T('(geciktirdi)', '(late)') : '')); ekle(d, 'b', '', tl(v.t)); } if (L.length) { const d = ekle(p, 'div', 'sat'); ekle(d, 'span', '', T('Toplam alacağın', 'Total owed to you')); ekle(d, 'b', '', tl(toplam())).style.color = '#1d6b43'; } dugme(p, T('Mağazaya dön', 'Back to shop'), () => magaza('buyut'), 1); }); }

  /* --- çay ikramı --- */
  function cay(e) {
    if (e.cayT > zaman) { bil('🍵 ' + T(`Çay demleniyor, ${Math.ceil(e.cayT - zaman)} saniye`, `Tea is brewing, ${Math.ceil(e.cayT - zaman)} s`), '#ffe04a'); return; } const L = MU.filter(m => m.ic && !m.hirsiz && m.hal !== 'cik' && benY(m) < 6.5).sort((a, b) => b.sab - a.sab).slice(0, 5); if (!L.length) { bil('🍵 ' + T('İkram edecek kimse yok', 'Nobody around to serve'), '#ffe04a'); return; }
    const c = L.length * 3; K.para -= c; if (gun0) { gun0.gid += c; gun0.cay = (gun0.cay || 0) + L.length; } e.cayT = zaman + 45; SES.bardak(); for (const m of L) { m.sab = Math.max(0, m.sab - m.sabM * .6); hisset(m, .35, 'cay'); ifade(m, 1, 4); bal(m, '🍵 ' + sec1([T('Eline sağlık!', 'Lovely!'), T('Oh, iyi geldi!', 'Just what I needed!'), T('Ziyade olsun!', 'So kind!')]), 2.6, 1); cayVer(m); } bil('🍵 ' + T(`${L.length} kişiye çay ikram ettin`, `Served tea to ${L.length}`), '#7dff8a');
  }
  let BRD = []; function cayVer(m) { const c = SAHNE.tek('reyon', 'caybardak', {}); c.position.set(0, -.315, -.05); c.rotation.x = -1.35; m.g.userData.P.eL.add(c); BRD.push({ c, m, t: zaman + 9 }); }

  /* --- çocuk --- */
  function cocukEkle(m) { const i = Math.floor(Math.random() * PC.length), e = Math.random() < .5, g = SAHNE.kahraman({ ...PC[i], tip: e ? 'E' : 'K', sacT: e ? 'sacE2' : 'sacK3', sakal: 0, biyik: 0, gozluk: 0, ortu: 0, canta: 0, etek: 0, giysi: 'cizgili', ust: sec1(['#e0412f', '#2f78d6', '#ffc93c', '#36a090', '#e8506a']), ten: PC[m.gor].ten }, true); g.scale.setScalar(.62); g.userData.P.k.scale.setScalar(1.34); scene.add(g); const c = { g, m, x: m.x, z: m.z, a: m.a, hz: 0, tip: 'C', ses: 1, iste: 0 }; COC.push(c); m.cocuk = c; }
  function cocukAdim(c, dt) { const m = c.m, yan = m.hal === 'sira' ? .42 : .46, hx = m.x + Math.cos(m.a) * yan + Math.sin(m.a) * .22, hz = m.z - Math.sin(m.a) * yan + Math.cos(m.a) * .22, d = Math.hypot(hx - c.x, hz - c.z); if (d > .10) { const s = Math.min(d, (d > 1 ? 3.2 : 2.1) * dt), ux = (hx - c.x) / d, uz = (hz - c.z) / d; if (bosta(c.x + ux * s, c.z + uz * s, .1) || m.uz) { c.x += ux * s; c.z += uz * s; } else { c.x += (hx - c.x) * dt * 3; c.z += (hz - c.z) * dt * 3; } don(c, Math.atan2(-ux, -uz), dt); c.hz = s / Math.max(dt, .001); } else { c.hz = 0; don(c, m.a, dt, 4); }
    if (!c.iste && m.ic && m.L.length && m.hal === 'bak') { c.iste = 1; const u = [8, 3, 11, 15].find(u => K.es.some(e => e.u === u && e.n > 0)); if (u != null && !m.L.includes(u)) { m.L.push(u); bal(c, UR[u][7] + ' ' + T('Bunu da alalım!', 'Can we get this?'), 2.6, 0); c.g.userData.ifade(1, 3); c.g.userData.poz('sor'); c.pz = 2; } } if (c.pz > 0) { c.pz -= dt; if (c.pz <= 0) c.g.userData.poz(''); } c.balT = (c.balT || 0) - dt; c.g.position.set(c.x, 0, c.z); c.g.rotation.y = c.a; c.g.userData.yur(c.hz, dt); }
  function adim(dt) { COC = COC.filter(c => { if (!MU.includes(c.m)) { scene.remove(c.g); return false; } cocukAdim(c, dt); return true; }); BRD = BRD.filter(b => { if (b.t > zaman && MU.includes(b.m)) return true; b.c.parent && b.c.parent.remove(b.c); return false; }); }
  function etiket() { for (const c of COC) if (c.balT > 0) { const [X, Y] = ek(c.x, 1.32, c.z); balon(c.bal, X, Y); } }
  return { istek, cevap, gunBasi, defter, toplam, cay, cocukEkle, adim, etiket, get cocuklar() { return COC; } };
})();
