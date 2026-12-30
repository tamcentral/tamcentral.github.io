/* Market Kur — kapıdaki AÇIK / KAPALI tabelası.
   Sabah dükkân kapalı başlar: saat işlemez, rahatça hazırlanırsın. Tabelayı çevirince gün başlar.
   K.kap: 1 sabah kapalı, 0 açık, 2 erken kapattın. */
const TABELA = (() => {
  let g = null, A = null, B = null, vur = null, ac_ = 1, hd = 1;
  function kur() {
    if (!g) { g = new THREE.Group(); A = SAHNE.tek('sus', 'tacik', {}, true); B = SAHNE.tek('sus', 'tkapali', {}, true); vur = new THREE.Mesh(new THREE.BoxGeometry(.66, .56, .10), new THREE.MeshBasicMaterial({ visible: false })); vur.position.y = -.08; g.add(A, B, vur); g.scale.setScalar(1.12); }
    g.position.set(DX - .5, 1.72, GD - .035); scene.add(g); ac_ = hd = K.kap ? 1 : 0; ciz();
  }
  /* 1 kapalı yüz, 0 açık yüz; ortasında döner */
  function ciz() { const k = ac_ > .5; A.visible = !k; B.visible = k; g.rotation.y = (k ? 1 - ac_ : -ac_) * PI; }
  function adim(dt) { if (ac_ !== hd) { ac_ += Math.sign(hd - ac_) * Math.min(Math.abs(hd - ac_), dt * 3.4); ciz(); } g.rotation.z = Math.sin(zaman * 2.1) * .012 + (ac_ !== hd ? Math.sin(zaman * 22) * .05 : 0); }
  const hazir = () => K.es.some(e => DL[e.t].cap && e.n > 0);
  function ac() { if (K.kap !== 1) return false; if (!hazir() && !BANKA.caresiz()) { bil(T('Raflar boş, önce ürün diz', 'Shelves are empty, stock something first'), '#ff9a7a'); SES.hata(); return false; } K.kap = 0; hd = 0; sure = Math.max(sure, .001); cikT = 1.4; SES.kapi(DX + 1, GD); SES.sevye(); U.yazi(T('DÜKKÂN AÇIK!', 'WE ARE OPEN!'), '#7dff8a'); sakla(); return true; }
  function kapat() { if (K.kap) return false; if (sure < GUN * .42) { bil(T('Daha erken, öğleden sonra kapatabilirsin', 'Too early, you can close after noon'), '#ffe04a'); SES.hata(); return false; } K.kap = 2; hd = 1; SES.tik(); bil(T('Dükkânı kapattın. İçeridekiler çıkınca gün biter', 'Closed. The day ends when everyone has left'), '#ffe04a'); sakla(); return true; }
  function cevir() { if (K.kap === 1) ac(); else if (!K.kap) kapat(); else bil(T('Bugünlük kapattın', 'Closed for today'), '#ffe04a'); }
  const bak = nis => g && nis.intersectObject(vur, false)[0] ? { t: 'tabela' } : null;
  const yazi = t => [K.kap === 1 ? t + T('Çevir, dükkânı aç', 'Flip it and open') : K.kap ? T('Bugünlük kapalı', 'Closed for today') : t + T('Erken kapat', 'Close early'), K.kap ? T('Tabela: KAPALI', 'Sign: CLOSED') : T('Tabela: AÇIK', 'Sign: OPEN')];
  /* sabah hazırlığı sırasında yukarıdaki sarı şerit */
  const serit = () => K.kap === 1 && !demo ? T('Dükkân kapalı, saat işlemiyor. Hazır olunca kapıdaki tabelayı çevir', 'Closed, the clock is stopped. Flip the sign by the door when ready') : '';
  function etiket() { if (K.kap !== 1 || !hazir() || kurT) return; const [X, Y] = ek(DX - .5, 2.12, GD - .04); balon(T('Buradan aç', 'Open here'), X, Y + Math.sin(zaman * 4) * 4, '#7dff8a', '#0c2414', 14); }
  return { kur, adim, ac, kapat, cevir, bak, yazi, serit, etiket, sifir() { ac_ = hd = K.kap ? 1 : 0; if (g) ciz(); }, get g() { return g; } };
})();
