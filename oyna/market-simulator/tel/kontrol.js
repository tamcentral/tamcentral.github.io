/* Market Kur telefon: dokunmatik kontroller.
   Sol taraf yürüme çubuğu (parmağı koyduğun yerde belirir, iyice itince koşar), sağ taraf bakış.
   Sağ alttaki sarı düğme baktığın şeyle ilgili işi yapar; şeyin kendisine dokunmak da aynı işi yapar. */
(() => {
  const dom = renderer.domElement, ek_ = (id, cls, h) => { const d = document.createElement('div'); d.id = id; d.className = cls; if (h) d.innerHTML = h; document.body.append(d); return d; }, ik = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
  const IK = { el: 'M8 13V5.500a1.500 1.500 0 0 1 3 0V11M11 10.500V4a1.500 1.500 0 0 1 3 0v7M14 11V5.500a1.500 1.500 0 0 1 3 0V13M17 9.500a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.500a6 6 0 0 1-4.700-2.300L4.300 14a1.600 1.600 0 0 1 2.500-2L8 13.300', koli: 'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9', birak: 'M12 3v11M7.500 10l4.500 4.500L16.500 10M4 20h16', ayar: 'M12 3v18M3 12h18M12 3l-2.500 2.500M12 3l2.500 2.500M12 21l-2.500-2.500M12 21l2.500-2.500M3 12l2.500-2.500M3 12l2.500 2.500M21 12l-2.500-2.500M21 12l-2.500 2.500', dur: 'M9 5v14M15 5v14', tamam: 'M4.500 12.500l5 5L20 7', cevir: 'M20 11.500a8 8 0 1 1-2.600-5.400M20.500 3v4.500H16', kapat: 'M6 6l12 12M18 6L6 18', geri: 'M15 5l-7 7 7 7', is: 'M9 6h11M9 12h11M9 18h11M4 6l.8.8L6.500 5M4 12l.8.8 1.700-1.800M4 18l.8.8 1.700-1.800' };

  /* çentik ve yuvarlak köşe payı */
  const olcum = ek_('tsa', ''); function pay() { const s = getComputedStyle(olcum), k = s.paddingLeft, g = s.paddingRight; TEL.sol = Math.round(parseFloat(k) || 0); TEL.sag = Math.round(parseFloat(g) || 0); } pay(); addEventListener('resize', () => setTimeout(pay, 60));
  const titre = (g = 0) => { if (TEL.titreAc() && window.Tel) try { Tel.titret(g); } catch (e) {} }; TEL.titre = titre;

  /* --- yürüme çubuğu --- */
  const J = ek_('tJ', 'tk', '<i></i>'), top_ = J.firstChild; let ji = null, jx = 0, jy = 0; const JR = 54;
  function cubuk(t) { let x = (t.clientX - jx) / JR, y = (t.clientY - jy) / JR; const l = Math.hypot(x, y), k = l > 1 ? 1 / l : 1, o = l < .14 ? 0 : 1; ctl.joy.x = x * k * o; ctl.joy.y = y * k * o; const kos = l > 1.28 ? 1 : 0; if (kos !== (ctl.keys.ShiftLeft || 0)) { ctl.keys.ShiftLeft = kos; J.classList.toggle('kos', !!kos); } top_.style.transform = `translate(${x * k * JR * .72}px,${y * k * JR * .72}px)`; }
  function cubukBit() { ji = null; ctl.joy.x = ctl.joy.y = 0; ctl.keys.ShiftLeft = 0; J.classList.remove('on', 'kos'); J.style.left = J.style.top = ''; top_.style.transform = ''; }

  /* --- bakış ve dokunuş --- */
  let bi = null, bx = 0, by = 0, b0 = null; const BX = 3.1, BY = 2.5;
  const bakBas = (t, z) => { if (bi != null) return false; bi = t.identifier; bx = t.clientX; by = t.clientY; b0 = { x: bx, y: by, t: z, g: 0 }; return true; };
  const bakGit = t => { const dx = t.clientX - bx, dy = t.clientY - by; bx = t.clientX; by = t.clientY; b0.g = Math.max(b0.g, Math.hypot(bx - b0.x, by - b0.y)); if (b0.g < 7) return; ctl.mdx += dx * BX; ctl.mdy += dy * BY; };
  /* kısa dokunuş: parmağın altındaki şeye en yakın iş */
  function dokun(X, Y) {
    if (!aktif() || kurT) return; const o = orta.clone(); orta.set(X / innerWidth * 2 - 1, 1 - Y / innerHeight * 2); let y = null; try { y = bulYakin(); } finally { orta.copy(o); }
    if (!y) return; const eski = yakin; yakin = y; etki(); if (yakin === y) yakin = eski; titre();
  }
  const K_ = e => KASA.acik() && U.st === 'play' && !panel;
  dom.addEventListener('touchstart', e => {
    e.preventDefault(); if (document.activeElement && document.activeElement.blur && document.activeElement !== document.body) document.activeElement.blur();
    for (const t of e.changedTouches) {
      if (U.st !== 'play' || panel) continue;
      if (K_()) { const a = KASA.asama(); KASA.tik({ clientX: t.clientX, clientY: t.clientY, button: 0 }); if (a) titre(); continue; }
      if (ji == null && t.clientX < innerWidth * .40 && t.clientY > innerHeight * .26) { ji = t.identifier; jx = Math.max(JR + 8 + TEL.sol, t.clientX); jy = Math.min(innerHeight - JR - 8, t.clientY); J.style.left = jx - 60 + 'px'; J.style.top = jy - 60 + 'px'; J.classList.add('on'); cubuk(t); } else bakBas(t, e.timeStamp);
    }
  }, { passive: false });
  dom.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) { if (K_()) { if (KASA.kaydir({ clientX: t.clientX, clientY: t.clientY })) titre(); } else if (t.identifier === ji) cubuk(t); else if (t.identifier === bi) bakGit(t); } }, { passive: false });
  const bit = (e, ip) => { for (const t of e.changedTouches) { if (t.identifier === ji) cubukBit(); else if (t.identifier === bi) { bi = null; if (!ip && b0.g < 9 && e.timeStamp - b0.t < (TEL.dokMs || 300)) dokun(b0.x, b0.y); } } if (KASA.acik()) setTimeout(() => KASA.acik() && KASA.cek(), 130); };
  dom.addEventListener('touchend', e => bit(e, 0)); dom.addEventListener('touchcancel', e => bit(e, 1));

  /* --- düğmeler --- */
  const etk = d => d.querySelector('span'), dg = (id, i, cls, f, bas_) => {
    const d = ek_(id, 'tk ' + (cls || ''), ik(IK[i]) + '<span></span>'); d.setAttribute('role', 'button'); let ti = null, bk = 0;
    d.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); if (ti != null) return; const t = e.changedTouches[0]; ti = t.identifier; d.classList.add('b'); bk = bakBas(t, 0); if (bk) b0.g = 0; if (f(1) !== false) titre(); }, { passive: false });
    /* parmak düğmedeyken de bakılabilir (paspas sürerken) */
    d.addEventListener('touchmove', e => { e.preventDefault(); if (bk) for (const t of e.changedTouches) if (t.identifier === ti && bi === ti) bakGit(t); }, { passive: false });
    const son = e => { for (const t of e.changedTouches) if (t.identifier === ti) { if (bi === ti) bi = null; ti = null; d.classList.remove('b'); if (bas_) bas_(); } }; d.addEventListener('touchend', son); d.addEventListener('touchcancel', son); d._son = () => { if (ti != null && bi === ti) bi = null; ti = null; d.classList.remove('b'); if (bas_) bas_(); }; return d; };
  const E = dg('tE', 'el', '', () => { ctl.keys.KeyE = 1; if (!yakin) return false; etki(); }, () => { ctl.keys.KeyE = 0; }),
    G = dg('tG', 'birak', '', () => { if (OLAY.paspas) OLAY.birak(); else koliBirak(); }),
    F_ = dg('tF', 'ayar', '', () => { if (yakin && yakin.t === 'dolap' && !el) dolapP(yakin.e); }),
    P = dg('tP', 'dur', 'kc', () => { if (U.st === 'play' && !panel) U.dur(); }),
    Y = dg('tY', 'tamam', '', () => kurBit(1)), C = dg('tC', 'cevir', '', () => cevir()), V = dg('tV', 'kapat', '', () => kurBit(0)),
    X = dg('tX', 'geri', '', () => KASA.cik());
  P.setAttribute('aria-label', T('Duraklat', 'Pause')); etk(G).textContent = T('Bırak', 'Drop'); etk(F_).textContent = T('Taşı, sat', 'Move, sell'); etk(Y).textContent = T('Yerleştir', 'Place'); etk(C).textContent = T('Çevir', 'Rotate'); etk(V).textContent = T('Vazgeç', 'Cancel'); etk(X).textContent = T('Kasadan çık', 'Leave till');

  /* kasa ekranı: monitörün aynısı, parmakla basılacak boyda */
  const kE = ek_('tK', ''); let kC = null; kE.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); if (!K_() || !kC) return; const r = kC.getBoundingClientRect(); for (const t of e.changedTouches) if (KASA.ekranaBas((t.clientX - r.left) / r.width, (t.clientY - r.top) / r.height)) titre(); }, { passive: false });
  const kasaE = a => { const c = a ? KASA.ekran() : null, s = c ? 'g ' + (/oku|^diz$|^$/.test(KASA.asama()) ? 'k' : '') : ''; if (kE.className !== s) kE.className = s; if (c && c !== kC) { kE.replaceChildren(c); kC = c; } };

  /* günün işleri: küçük ekranda bir düğmenin arkasında durur */
  const is_ = ek_('tI', 'tk', ik(IK.is) + '<span></span>'); is_.setAttribute('role', 'button'); is_.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); document.body.classList.toggle('isac'); titre(); }, { passive: false });

  /* her karede: hangi düğme görünür, üstünde ne yazar */
  let son_ = ''; const gst = (d, v) => { const a = v ? '1' : '0'; if (d._g !== a) { d._g = a; d.classList.toggle('g', !!v); if (!v && d._son) d._son(); } };
  function ciz() {
    const o = U.st === 'play' && !panel && !demo, ks = o && KASA.acik(), yr = o && !ks && !!kurT, n = o && !ks && !yr, y = n && yakin, kase = y && yakin.t === 'dolap' && !el && !OLAY.paspas && (yakin.e.t === 'cay' || yakin.e.t === 'kasa' && !yakin.e.ele || yakin.e.t === 'kasap' && !!yakin.e.cg);
    gst(J, n || yr); gst(E, n); gst(G, n && (!!el || OLAY.paspas)); gst(F_, kase); gst(P, o); gst(Y, yr); gst(C, yr); gst(V, yr); gst(X, ks); gst(is_, n && gun0 && gun0.gr);
    kasaE(ks);
    document.body.classList.toggle('oyn', !!n);
    if (n) { const a = y ? TEL.ad || T('Al', 'Take') : ''; const k = a + '|' + !!y; if (k !== son_) { son_ = k; E.classList.toggle('v', !!y); etk(E).textContent = a; } if (gun0 && gun0.gr) { const t = gun0.gr.filter(q => q.ok).length + '/' + gun0.gr.length; if (is_._t !== t) { is_._t = t; etk(is_).textContent = t; } } } else son_ = '';
    if (!o || ks) { if (ji != null) cubukBit(); if (bi != null) bi = null; }
    requestAnimationFrame(ciz);
  }
  ciz();

  /* --- Android'in geri tuşu. 'cik' dönerse uygulama kapanabilir --- */
  window.telGeri = () => {
    if (ayarKap()) return ''; const p = document.querySelector('#gvM:not(.h) .pen'); if (p) { p.remove(); return ''; }
    if (U.st === 'menu') return 'cik'; if (U.st === 'pause') { U.dur(); return ''; } if (panel) { if (!panel.kal) pan(); return ''; }
    if (KASA.acik()) { KASA.cik(); return ''; } if (kurT) { kurBit(0); return ''; } if (U.st === 'play') U.dur(); return '';
  };
  /* PC'den ya da başka telefondan gelen kayıt dosyası: ilk boş yere konur, var olan market ezilmez */
  window.telGeldi = m => {
    const de = t => { const d = document.createElement('div'); d.className = 'pen'; d.innerHTML = '<div class="krt"><p></p></div>'; d.querySelector('p').textContent = t; d.onclick = () => d.remove(); (document.getElementById('gvM') || document.body).append(d); }; let s = null; try { s = JSON.parse(m); } catch (e) {}
    if (!s || typeof s !== 'object' || !Array.isArray(s.es) || !Number.isFinite(s.para) || !Number.isFinite(s.gun)) { de(T('Bu dosya bir Market Kur kaydı değil.', 'This is not a Market Kur save.')); return 0; }
    s.adli = 1; const n = [1, 2, 3].find(i => !doluMu(i === YUVA ? K : KAYITLAR[i - 1])); if (!n) { de(T('Üç market yeri de dolu. Önce Marketlerim’den birini sil.', 'All three slots are full. Delete one first.')); return 0; }
    KAYITLAR[n - 1] = s; if (n === YUVA) { bosaltSahne(); kOku(s); sahneKur(); } if (window.masaKaydet) masaKaydet(JSON.stringify(s), n); U.menu(); de(T(`${s.ad || VARAD}, ${s.gun}. gün: kayıt geldi. Marketlerim’den açabilirsin.`, `${s.ad || VARAD}, day ${s.gun}: loaded. Open it from My markets.`)); return n;
  };
  /* uygulama arkaya alınınca duraklat ve kaydet */
  window.telDur = () => { try { cubukBit(); bi = null; if (U.st === 'play' && !panel) U.dur(); sakla(); } catch (e) {} };
  document.addEventListener('visibilitychange', () => { if (document.hidden) telDur(); });
  /* sistem ekran kartı belleğini geri alırsa oyun kaydedip kendini yeniler */
  let kayip = 0; const yenile_ = () => { if (kayip && !document.hidden) { kayip = 0; location.reload(); } }; dom.addEventListener('webglcontextlost', e => { e.preventDefault(); kayip = 1; try { sakla(); } catch (x) {} setTimeout(yenile_, 400); }); document.addEventListener('visibilitychange', yenile_);
  document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault());
  /* yazı yazılırken klavye ekranın yarısını kaplar: kart yukarı yapışır */
  addEventListener('focusin', e => { if (e.target.tagName === 'INPUT' && e.target.id === 'mad') document.body.classList.add('klv'); }); addEventListener('focusout', () => document.body.classList.remove('klv'));
})();
