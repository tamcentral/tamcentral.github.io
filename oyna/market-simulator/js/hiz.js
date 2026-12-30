/* Market Kur — hız: içeriden görünmeyenleri çizme, uzaktakinin gölgesini kapat, bilgisayar zorlanırsa kaliteyi kendisi ayarla. */
const HIZ = (() => {
  let L = [], ic = null, top = 0, n = 0, kare = 0, bekle = 4, iyi = 0, sonO = 0, bakT = 0;
  /* grafik kademeleri: 0 çok düşük … 4 ekstra yüksek.
     cz çözünürlük, gol gölge dokusu (0 kapalı), per gölge kaç karede bir, insan/urun ayrıntının azaldığı uzaklıklar (m) */
  const KAL = [
    { ad: ['Çok düşük', 'Very low'], cz: d => Math.min(d, .85), gol: 0, per: 3, insan: [1.6, 4, 7], urun: [0, 3.2], gi: 0, esya: [2.5, 6], lamba: 1 },
    { ad: ['Düşük', 'Low'], cz: d => Math.min(d, 1.15), gol: 1024, per: 3, insan: [2, 5, 9], urun: [1.2, 4.2], gi: 3.5, esya: [3, 7.5], lamba: 1 },
    { ad: ['Orta', 'Medium'], cz: d => Math.min(d, 1.5), gol: 1024, per: 2, insan: [3, 6.5, 12], urun: [2.4, 5.5], gi: 5, esya: [4.5, 10], lamba: 1 },
    { ad: ['Yüksek', 'High'], cz: d => Math.min(d, 2), gol: 2048, per: 2, insan: [5.4, 10.5, 99], urun: [3.6, 8], gi: 7, esya: [8, 99], lamba: 0 },
    { ad: ['Ekstra yüksek', 'Ultra'], cz: d => Math.min(d, 2.75), gol: 2048, per: 1, insan: [9, 17, 99], urun: [7, 14], gi: 12, esya: [99, 99], lamba: 0, yan: 1 },
  ];
  /* ekranın gerçek çözünürlüğünün üstü: kenarlar ve yazılar daha keskin */
  const kat = (d, px, en) => Math.min(3, d * Math.max(1, Math.min(en, Math.sqrt(px / (innerWidth * innerHeight * d * d)))));
  const oku = (k, v) => { try { const q = localStorage.getItem(k); return q == null ? v : +q; } catch (e) { return v; } }, yaz_ = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, ar = (v, a, b) => Math.max(a, Math.min(b, Math.round(v) || 0));
  /* sec: oyuncunun seçtiği; kad: şu an çalışan. Kendiliğinden ayar açıksa takılınca altına iner, rahatlayınca geri çıkar */
  let sec = ar(oku('mk_grafik', window.TELGR ?? 2), 0, 4), oto = oku('mk_grafik_oto', 1) !== 0, kad = oto ? ar(oku('mk_grafik_son', sec), 0, sec) : sec, donus = 0, kurdu = -1;
  const Q = () => KAL[kad];
  function kalite(k) { if (k != null) { sec = ar(k, 0, 4); yaz_('mk_grafik', sec); donus = iyi = 0; kademe(sec); } return sec; }
  function kendi(v) { if (v != null) { oto = !!v; yaz_('mk_grafik_oto', oto ? 1 : 0); donus = iyi = 0; if (!oto) kademe(sec); } return oto; }
  function uygula() { const o = Q().cz(FPS.maxPR()); if (Math.abs(o - sonO) < .005) return; sonO = o; renderer.setPixelRatio(o); }
  addEventListener('resize', () => { sonO = 0; uygula(); });
  /* gölge ve yansıma yalnız kademe değişince kurulur */
  function kurQ() {
    if (kurdu === kad) return; kurdu = kad; const q = Q(), tip = kad > 3 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap, ac = q.gol > 0; let yen = false;
    if (sun.castShadow !== ac) { sun.castShadow = ac; yen = true; } if (renderer.shadowMap.type !== tip) { renderer.shadowMap.type = tip; yen = true; }
    if (ac && sun.shadow.mapSize.x !== q.gol) { sun.shadow.mapSize.set(q.gol, q.gol); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    YANSI.ac(!!q.yan); if (yen) scene.traverse(o => { if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true; });
  }
  /* dükkânın arkasında, yanında ve çatısında kalan parçalar: vitrinden görünmez */
  const sil = () => { L = []; ic = null; }, dis = (m, z) => { if (z < GD - .2) L.push(m); return m; };
  /* arkası dönük ya da arkanda kalan rafların ürünlerini çizme */
  const yon = new THREE.Vector3(); let kr2 = 0, lodT = 0;
  const inceGeo = (m, v) => { const u = m.userData; if (u.lv === v) return; u.lv = v; m.geometry = v ? SAHNE.lod(u.tam, v > 1 ? .026 : .013) : u.tam; };
  /* Raf ve dolapların arkası boydan boya kapalı levha: yan yana olanlar tek perde sayılır. Bir perdenin arkasında tamamen kalan eşya, ürün ve insan çizilmez.
     Bir perdenin gölgesi dışbükey olduğu için dört köşesi de aynı perdeye düşen nesnenin tamamı kapalıdır */
  const LEV = { raf: [.34, 1.92], dolap: [.4, 2.08] }; let PR = [], prK = null, GZ = [], GZi = [];
  function perdeler() {
    if (prK === KG) return; prK = KG; const M = {};
    for (const e of K.es) { const q = LEV[e.t]; if (!q) continue; const [x, z] = mer(e), a = e.r * PI / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a)), dik = s !== 0, sbt = dik ? x + q[0] * s : z + q[0] * c, ort = dik ? z : x, k = dik + '|' + sbt.toFixed(2); (M[k] = M[k] || []).push([ort - .985, ort + .985, q[1], sbt, dik]); }
    PR = []; for (const k in M) { let s = null; for (const p of M[k].sort((a, b) => a[0] - b[0])) { if (s && p[0] - s[1] < .06) { s[1] = p[1]; s[2] = Math.min(s[2], p[2]); } else PR.push(s = p.slice()); } }
  }
  /* kutu: merkez, yarım genişlikler, boy */
  function kapali(px, pz, ux, uz, boy) {
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z; if (Math.abs(px - cx) < ux + .3 && Math.abs(pz - cz) < uz + .3) return false;
    p: for (const [a, b, ust, s, dik] of PR) { if (ust <= cy) continue; const g = dik ? s - cx : s - cz; if (Math.abs(g) < .12) continue;
      for (let i = 0; i < 4; i++) { const dx = px + (i & 1 ? ux : -ux) - cx, dz = pz + (i & 2 ? uz : -uz) - cz, t = g / (dik ? dx : dz); if (!(t > 0 && t < .995)) continue p; const v = dik ? cz + dz * t : cx + dx * t; if (v < a + .02 || v > b - .02 || cy + (boy - cy) * t > ust) continue p; } return true; }
    return false;
  }
  const goren = () => !demo && U.st !== 'menu' && HX.z < GD - .1;
  function gizle() {
    golgeBag(); const g_ = goren(); perdeler(); GZ = []; GZi = [];
    for (const g of KG) { const e = g.userData.e, [x, z] = mer(e), y = e.r % 2, t = DL[e.t].tek; g.userData.giz = g_ && !t && e.t !== 'kasa' && kapali(x, z, y ? .5 : 1.08, y ? 1.08 : .5, 2.25); g.visible = !g.userData.giz; if (g.userData.giz) GZ.push(g); }
    for (const m of [...MU, ...elemanlar()]) if (g_ && m.z < GD - .5 && kapali(m.g.position.x, m.g.position.z, .62, .62, 2.15)) GZi.push(m.g);
  }
  /* gizlenenin gölgesi yine düşsün: gölge çizilirken geri açılır */
  let gol0 = null; const golgeBag = () => { if (gol0) return; gol0 = renderer.shadowMap.render; renderer.shadowMap.render = function (...a) { const G = GZ.concat(GZi); for (const g of G) g.visible = true; gol0.apply(this, a); for (const g of G) g.visible = false; }; };
  /* tabela yazıları sadeleşmesin, okunaklı kalsın */
  const yaziYer = (x, y, z) => y > 1.88 || z < -.34 && (y > .22 && y < .62 || y > 1.5 && y < 1.8) ? .004 : 0;
  function esyalar() {
    const [e1, e2] = Q().esya;
    for (const g of KG) { const e = g.userData.e, [x, z] = mer(e), u = g.userData; if (!u.tam) u.tam = g.geometry; if (u.giz) continue;
      const d = Math.hypot(x - camera.position.x, z - camera.position.z), s = u.lv || 0, v = d > e2 - (s > 1 ? .6 : 0) ? 2 : d > e1 - (s > 0 ? .6 : 0) ? 1 : 0; if (s !== v) { u.lv = v; g.geometry = v ? SAHNE.lod(u.tam, v > 1 ? .040 : .022, yaziYer) : u.tam; } }
  }
  /* tavan lambaları düşük kademede sade modele geçer */
  let lmK = null; function lambalar() { const v = Q().lamba; if (lmK === sahneG && lmV === v) return; lmK = sahneG; lmV = v; for (const o of sahneG.children) if (o.isInstancedMesh && o.geometry.index && o.count > 3 && o.geometry.index.count > 1800) { const u = o.userData; if (!u.tam) u.tam = o.geometry; o.geometry = v ? SAHNE.lod(u.tam, .030) : u.tam; } } let lmV = -1;
  function urunler() {
    if (demo || U.st === 'menu') { for (const m of IM) { m.visible = true; if (m.userData.tam) inceGeo(m, kad > 2 ? 0 : kad > 0 ? 1 : 2); } return; }
    camera.getWorldDirection(yon); const cx = camera.position.x, cz = camera.position.z, sn = Math.cos(Math.min(1.45, camera.fov * PI / 360 * Math.max(1, camera.aspect) + .35)), yb = Math.hypot(yon.x, yon.z) || 1, [u1, u2] = Q().urun;
    for (const m of IM) { if (!m.userData.rf) continue; const [x, z, ox, oz, her, eg] = m.userData.rf, dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz), s = m.userData.lv || 0; m.visible = !(eg && eg.userData.giz) && (d < 2.2 || (her || -dx * ox - dz * oz > -.3) && (yb < .75 || (dx * yon.x + dz * yon.z) / (d * yb) > sn)); if (m.visible) inceGeo(m, d > u2 - (s > 1 ? .5 : 0) ? 2 : d > u1 - (s > 0 ? .5 : 0) ? 1 : 0); }
  }
  /* gölge kapalıyken insanlar havada durmasın: ayak altına yumuşak leke */
  let AY = null; const am = new THREE.Matrix4();
  function ayak() {
    const ac = !Q().gol && !demo; if (!ac) { if (AY) AY.visible = false; return; } if (!AY) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 3, 32, 32, 32); g.addColorStop(0, 'rgba(20,26,36,.42)'); g.addColorStop(1, 'rgba(20,26,36,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); AY = new THREE.InstancedMesh(new THREE.PlaneGeometry(.82, .82).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }), 90); AY.frustumCulled = false; AY.renderOrder = 1; scene.add(AY); }
    let i = 0; for (const g of [...MU.map(m => m.g), ...YAYA.map(p => p.g), ...(kasiyer || []), ...elemanlar().map(e => e.g)]) if (g && g.visible && i < 90) AY.setMatrixAt(i++, am.makeTranslation(g.position.x, .012, g.position.z)); AY.count = i; AY.visible = true; AY.instanceMatrix.needsUpdate = true;
  }
  function adim(dt, disari) {
    kurQ(); ayak(); if (kr2++ % 2 === 0) { gizle(); esyalar(); urunler(); lambalar(); } for (const g of GZi) g.visible = false;
    if ((bakT -= dt) < 0) { bakT = 1; uygula(); }
    const i = !disari && HX.z < GD - .25; if (i !== ic) { ic = i; for (const m of L) m.visible = !i; }
    if ((lodT -= dt) < 0) { lodT = .2; const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z, L_ = g => { if (!g || !g.visible || !g.userData.lod) return; const d = Math.hypot(g.position.x - cx, cy - 1.4, g.position.z - cz); const s = g.userData.lv_ || 0, [i1, i2, i3] = Q().insan, v = d > i3 + (s > 2 ? 0 : 1) ? 3 : d > i2 + (s > 1 ? 0 : 1) ? 2 : d > i1 + (s > 0 ? 0 : .6) ? 1 : 0; g.userData.lv_ = v; g.userData.lod(v); }; for (const m of MU) L_(m.g); for (const p of YAYA) L_(p.g); for (const g of kasiyer || []) L_(g); for (const r of elemanlar()) L_(r.g); }
    for (const m of MU) { const u = m.g.userData, uz = Math.hypot(m.x - HX.x, m.z - HX.z) > Q().gi && (!disari || kad < 2); if (u.uzak !== uz) { u.uzak = uz; u.golge && u.golge(!uz); } }
    /* 2 saniyelik ortalama 46 karenin altındaysa bir kademe hafiflet */
    if (oto && (U.st === 'play' && !panel || U.st === 'menu' && isN >= PC.length) && dt > 0 && dt < .2) { if (bekle > 0) { bekle -= dt; return; } top += dt; n++; if (top > 2) { const o = top / n; top = n = 0; if (o > 1 / 46 && kad > 0) { iyi = 0; kademe(Math.max(0, kad - (o > 1 / 26 ? 2 : 1))); } else if (o < 1 / 57 && kad < sec && donus < 2 && ++iyi > 14) { iyi = 0; donus++; kademe(kad + 1); } } } else { top = n = 0; }
  }
  function kademe(k) { kad = ar(k, 0, sec); bekle = 2.5; uygula(); if (oto) yaz_('mk_grafik_son', kad); }
  /* gölge her karede yenilenmez: gözle fark edilmez, ekran kartı rahatlar */
  const cizimden = () => { renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = Q().gol > 0 && kare++ % Q().per === 0; YANSI.ciz(); };
  return { KAL, kalite, kendi, sil, dis, adim, cizimden, kademe, get kad() { return kad; }, get _L() { return L.length; } };
})();
