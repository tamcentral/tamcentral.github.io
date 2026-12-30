/* Market Kur — günü renklendiren sürprizler: elektrik kesilmesi, zabıta denetimi, ünlü müşteri. Günde en çok biri olur. */
const SURPRIZ = (() => {
  let G = null, vur = null, kes = 0, hd = 0, kal = 0, plan = null, bs = 0, son = '';
  /* --- sigorta kutusu ve elektrik --- */
  function kur() { if (!G) { G = new THREE.Group(); G.add(SAHNE.tek('kedi', 'sigorta', {}, false)); vur = new THREE.Mesh(new THREE.BoxGeometry(.8, .8, .4), new THREE.MeshBasicMaterial({ visible: false })); vur.position.z = -.15; G.add(vur); G.scale.setScalar(.82); } G.position.set(GW - .055, 1.62, GD - .62); G.rotation.y = PI / 2; if (!demo) scene.add(G); }
  function kesinti() { if (hd) return; hd = 1; kal = 55; bs = 0; SES.nota(140, .5, 'sawtooth', .10, 40); bil(T('Elektrik kesildi! Sigorta kutusuna git', 'Power cut! Go to the fuse box'), '#ff9a7a'); bild[0].t = 8; U.yazi(T('ELEKTRİK KESİLDİ!', 'POWER CUT!'), '#ffb35c'); for (const m of MU) if (m.ic && Math.random() < .5) bal(m, sec1(T(['Aaa, ne oldu?', 'Işıklar gitti!', 'Göremiyorum!'], ['What happened?', 'Lights out!', 'I cannot see!'])), 2.5, -1); }
  function ac(kim) { if (!hd) return; hd = 0; SES.nota(90, .08, 'square', .16); SES.sevye(); if (kim === 'ben') { bil(T('Işıklar geldi, aferin!', 'Lights are back, well done!'), '#7dff8a'); for (const m of MU) if (m.ic) { hisset(m, .12); if (Math.random() < .4) bal(m, T('Oh be!', 'Phew!'), 2, 1); } if (gun0) gun0.elk = 1; } else bil(kim === 'bekci' ? T('Kemal sigortayı açtı', 'Kemal reset the fuse') : T('Elektrik kendiliğinden geldi', 'The power came back'), '#8fd0ff'); }
  const bak = nis => G && hd && (nis.intersectObject(vur, false)[0] || Math.hypot(HX.x - G.position.x, HX.z - G.position.z) < 3.1 && Math.cos(ctl.yaw - Math.atan2(HX.x - G.position.x, HX.z - G.position.z)) > .86) ? { t: 'sigorta' } : null;
  const yazi = t => [t + T('Sigortayı aç', 'Reset the fuse'), T('Sigorta kutusu', 'Fuse box')];
  function etiket() { if (!hd) return; const [X, Y] = ek(G.position.x, 2.1, G.position.z); balon('⚡ ' + T('Sigorta', 'Fuse box'), X, Y + Math.sin(zaman * 5) * 4, '#ffc93c', '#2c1f04', 15); }

  /* --- zabıta: dükkânı gezer, üç şeye bakar --- */
  const ZG = { tip: 'E', ust: '#dfe6ee', alt: '#1b2338', giysi: 'hirka', hirka: '#22304f', sac: '#2a2320', sacT: 'sacE1', biyik: 1, ten: '#d79a6c', sapkaM: ['bekci'] };
  function zabita() { const m = musteri(ZG); gun0.mus--; m.ad = T('Zabıta', 'Inspector'); m.hal = 'zab'; m.yor = 1; m.sor = false; m.L = []; m.v = 1.7; m.zab = { f: 'gir', n: 0, t: 0 }; bil(T('Zabıta denetime geldi! Yerler temiz, fiyatlar makul olsun', 'An inspector is here! Keep it clean and fair'), '#ffe04a'); bild[0].t = 8; return m; }
  function karar(m) {
    const H = []; if ((K.le || []).length) H.push([T('yerler kirli', 'dirty floor'), 120 + K.boy * 60]); const p = K.es.find(e => e.u != null && K.fy[e.u] > UR[e.u][4] * 1.35); if (p) H.push([T(`${UR[p.u][0][0]} çok pahalı`, `${UR[p.u][0][1]} is overpriced`), 100 + K.boy * 50]); const b = K.es.filter(e => DL[e.t].cap && e.u != null && !e.n).length; if (b > 2) H.push([T('raflar boş', 'empty shelves'), 60 + K.boy * 30]);
    if (H.length) { const c = Math.min(Math.max(0, K.para), H.reduce((a, h) => a + h[1], 0)); K.para -= c; gun0.gid += c; puan(-.08); ifade(m, 2, 5); bal(m, T('Olmamış, ceza yazdım!', 'Not good, that is a fine!'), 4, -1); SES.hata(); bil('📋 ' + T(`Ceza ${tl(c)}: ${H.map(h => h[0]).join(', ')}`, `Fine ${tl(c)}: ${H.map(h => h[0]).join(', ')}`), '#ff9a7a'); son = 'ceza'; }
    else { const o = 150 + K.boy * 80 + sev() * 15; K.para += o; gun0.gel += o; gun0.od = (gun0.od || 0) + o; puan(.12); ifade(m, 1, 5); bal(m, T('Tertemiz, tebrikler!', 'Spotless, congratulations!'), 4, 1); SES.sevye(); bil('📋 ' + T(`Denetimden geçtin! +${tl(o)}`, `Inspection passed! +${tl(o)}`), '#7dff8a'); son = 'gecti'; } bild[0].t = 8;
  }
  function gez(m) { const z = m.zab, Y = []; for (let i = 0; i < 14; i++) { const x = Math.floor(Math.random() * GW), q = Math.floor(Math.random() * GD); if (!eng(x, q) && Math.hypot(x + .5 - m.x, q + .5 - m.z) > 1.6) Y.push([x + .5, q + .5]); } for (const h of Y) { const y = yol([m.x, m.z], h); if (y) { m.yol = y; z.f = 'yuru'; return; } } z.f = 'bak'; z.t = 2; }
  function zabAdim(m, dt) { const z = m.zab, U_ = m.g.userData; z.t -= dt; z.s = (z.s || 0) + dt; if (z.s > 70) { karar(m); m.zab = null; git(m); return; }
    if (z.f === 'gir') { if (yuru(m, dt)) gez(m); } else if (z.f === 'yuru') { if (!m.yol || !m.yol.length || yuru(m, dt)) { z.f = 'bak'; z.t = 3; z.y = Math.random() * 6.28; } } else if (z.f === 'bak') { don(m, z.y, dt, 4); poz(m, z.t > 1.4 ? 'dusun' : 'koy'); U_.bak(Math.sin(z.t * 2) * .5, -.12); if (z.t < 0) { poz(m); if (++z.n >= 4) { z.f = 'karar'; z.t = 2.6; karar(m); } else gez(m); } } else { don(m, Math.atan2(m.x - HX.x, m.z - HX.z), dt, 5); poz(m, 'konus'); if (z.t < 0) { poz(m); m.zab = null; git(m); } } }

  /* --- ünlü müşteri: memnun giderse videosu ertesi gün müşteri getirir --- */
  function unlu() { const m = musteri({ tip: 'K', ust: '#e0457b', alt: '#22242c', giysi: 'hirka', hirka: '#f2ede2', sac: '#c98a3a', sacT: 'sacK2', gozluk: 1, canta: '#1b1d22', ten: '#eab891' }); m.ad = T('Ünlü Ada', 'Ada the star'); m.unlu = 1; m.sor = false; m.huy = 'acele'; if (!m.L.length) return; bil(T('⭐ Ünlü bir müşteri geldi, telefonuyla çekim yapıyor. Onu bekletme!', '⭐ A famous customer is filming. Do not keep her waiting!'), '#ffb0d0'); bild[0].t = 8; return m; }
  function odedi(m, hata) { if (!m.unlu) return; if (!hata && m.duy > -.15) { K.rek = (K.rek || []).filter(r => r.t !== 'unlu'); K.rek.push({ t: 'unlu', g: 2 }); bal(m, T('Bayıldım, videoya koyuyorum!', 'Love it, posting this!'), 4, 1); bil(T('⭐ Ünlü Ada seni övdü! Yarın da kalabalık olacak', '⭐ Ada praised your shop! Expect a crowd tomorrow too'), '#ffb0d0'); son = 'unlu'; } else bil(T('Ünlü Ada memnun kalmadı', 'Ada was not impressed'), '#ff9a7a'); }

  function gunBasi() { hd = 0; plan = null; if (demo || K.gun < 4 || Math.random() > .58) return; const L = ['kesinti', 'zabita', 'unlu']; plan = { t: sec1(L.filter(q => q !== K.sonS)), z: GUN * (.22 + Math.random() * .42) }; K.sonS = plan.t; }
  function adim(dt) {
    if (kes !== hd) { kes += Math.sign(hd - kes) * Math.min(Math.abs(hd - kes), dt * (hd ? 5 : 2.4)); ISIK.kes(kes); }
    if (plan && !K.kap && sure > plan.z && !KASA.acik()) { const p = plan.t; plan = null; if (K.es.some(e => e.n > 0)) ({ kesinti, zabita, unlu })[p](); }
    if (hd) { kal -= dt; if ((bs += dt) > 6) { bs = 0; for (const m of MU) if (m.ic && !m.odedi) hisset(m, -.05); } if (K.per.g && kal < 38) ac('bekci'); else if (kal < 0) ac(); if (U.st === 'menu') ac(); }
    if (G) G.visible = !demo;
  }
  return { kur, adim, ac, bak, yazi, etiket, gunBasi, zabAdim, odedi, kesinti, zabita, unlu, sifir() { hd = kes = 0; plan = null; ISIK.kes(0); }, get kes() { return kes; }, get son() { return son; } };
})();
