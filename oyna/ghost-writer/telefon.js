// GHOST-WRITER — telefon katmanı. PC oyununun kodlarına dokunmaz; dokunmatik kontrolleri ve telefona özel davranışları ekler.
(function () {
  'use strict';
  var LS = window.localStorage;
  function ls(k, v) { try { if (v === undefined) return LS.getItem(k); LS.setItem(k, v); } catch (e) { return null; } }
  window.__TEL = true;
  document.documentElement.classList.add('tel');

  // ---- paketlenmiş model ve hareket verisi ----
  function ac(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error('paket ' + r.status); return r.arrayBuffer(); }).then(function (b) {
      var u = new Uint8Array(b), k = [78, 85, 82, 48, 49, 71, 87]; for (var i = 0; i < u.length; i++) u[i] ^= k[i % 7] ^ (i & 255); return u;
    });
  }
  window.WebPaket = {
    gltf: function (url, ok, prog, err) { ac(url).then(function (u) { new THREE.GLTFLoader().parse(u.buffer, '', ok, err); }).catch(function (e) { if (err) err(e); }); },
    json: function (url) { return ac(url).then(function (u) { var o = JSON.parse(new TextDecoder().decode(u)); return { ok: true, json: function () { return o; } }; }); }
  };

  // ---- ilk açılış: telefona uygun hafif grafik ----
  if (!ls('nur01_gfx')) ls('nur01_gfx', JSON.stringify({ preset: 1, fps: false, scale: 0.8, shadows: 0, bloom: false, particles: 1, detail: 1, lights: 0, aa: false, dynRes: true, menuVideo: true }));

  // ---- yazılar: klavye tuşu yerine ekrandaki düğmenin adı ----
  var CIFT = [ // [kalıp, Türkçe, İngilizce]
    [/\[CTRL\] basılı tut \(ya da \[C\]\)|\[CTRL\] basılı tut ya da \[C\]/g, '[EĞİL]', ''],
    [/hold \[CTRL\] or press \[C\]|Hold \[CTRL\] \(or press \[C\]\)/gi, '', 'tap [CROUCH]'],
    [/eğil \(\[CTRL\]\)/g, '[EĞİL]', ''], [/crouch \(\[CTRL\]\)/g, '', 'tap [CROUCH]'],
    [/EĞİL \[CTRL\]/g, 'EĞİL', ''], [/CROUCH \[CTRL\]/g, '', 'CROUCH'],
    [/YEM \[Q\]/g, 'YEM', ''], [/DECOY \[Q\]/g, '', 'DECOY'], [/RADAR \[M\]/g, 'RADAR', 'RADAR'], [/HOLOGRAM \[1\]/g, 'HOLOGRAM', 'HOLOGRAM'],
    [/\[M\] izle/g, 'izle', ''], [/on the radar \[M\]/g, '', 'on the radar'],
    [/üstünde \[E\] işareti çıkar/g, 'üstünde işaret çıkar', ''], [/an \[E\] marker appears/g, '', 'a marker appears'],
    [/tuşuna basılı tut\b/g, 'düğmesine basılı tut', ''], [/tuş(u|una) (ile|basarak)/g, 'düğmesi ile', ''], [/tuşuna basılı tutarak/g, 'düğmesine basılı tutarak', ''],
    [/WASD ile yönet, fareyle bak/g, 'Çubukla yönet, sağ tarafı kaydırarak bak', ''], [/Steer with WASD, look with the mouse/g, '', 'Steer with the stick, swipe the right side to look'],
    [/WASD ile ilerle/g, 'Soldaki çubukla yürü', ''], [/Move with WASD/g, '', 'Move with the left stick'],
    [/WASD veya Yön Tuşları ile/g, 'Soldaki çubukla', ''], [/with WASD or the arrow keys/g, '', 'with the left stick'],
    [/Farenin\s*$/g, 'Ekranın ', ''], [/^sağ tuşunu$/g, 'sağ tarafını', ''], [/basılı tutup fareyi oynat: ajan yönünü değiştirmeden kamerayı çevirirsin\. Bırakınca kamera o açıda kalır\./g, 'parmağınla kaydır: kamera döner.', ''],
    [/^right mouse button$/g, '', 'right side of the screen'], [/and move the mouse: the camera turns without changing the agent's direction\. Release and the camera stays at that angle\./g, '', 'and swipe: the camera turns.'],
    [/İPUCU: F tuşu ile terminalleri hackleyebilir, Space ile/g, 'İPUCU: EYLEM ile terminalleri hackleyebilir, KAY ile', ''],
    [/İPUCU: F5 tuşuna basarak/g, 'İPUCU: DUR menüsündeki KAMERA AÇISI ile', ''], [/İPUCU: X tuşu ile EMP/g, 'İPUCU: EMP düğmesiyle EMP', ''],
    [/BİLGİSAYARIMI TEST ET/g, 'TELEFONUMU TEST ET', ''], [/TEST MY COMPUTER/g, '', 'TEST MY PHONE'],
    [/Bilgisayarına/g, 'Telefonuna', ''], [/senin bilgisayarında/g, 'senin telefonunda', ''], [/Başka bilgisayarda/g, 'Başka telefonda', ''], [/bilgisayarın/g, 'telefonun', ''],
    [/your computer/g, '', 'your phone'], [/another computer/g, '', 'another phone'],
    [/FARE HASSASİYETİ/g, 'KAMERA HASSASİYETİ', ''], [/MOUSE SENSITIVITY/g, '', 'CAMERA SENSITIVITY'],
    [/\[ TIKLA \/ ENTER: /g, '[ DOKUN: ', ''], [/\[ CLICK \/ ENTER: /g, '', '[ TAP: '], [/\[ ENTER: DEVAM \]/g, '[ DOKUN: DEVAM ]', ''], [/\[ ENTER: CONTINUE \]/g, '', '[ TAP: CONTINUE ]'], [/\[ ENTER: ATLA \]/g, '[ DOKUN: ATLA ]', ''], [/\[ ENTER: SKIP \]/g, '', '[ TAP: SKIP ]'],
    [/\s*·\s*\[ESC\] iptal/g, '', ''], [/\s*·\s*\[ESC\] cancel/g, '', ''], [/ \[ESC\]$/g, '', ''],
    [/↑↓ SEÇ · ←→ YAP \/ GELİŞTİR · ENTER KURCALA · F \/ ESC KAPAT|↑↓ SEÇ · ENTER YAP · F \/ ESC KAPAT/g, 'Yapmak istediğine dokun', ''], [/↑↓ SELECT · .*F \/ ESC CLOSE/g, '', 'Tap what you want to build'],
    [/←→ TARAF · ↑↓ SEÇ · ENTER BAĞLA · ESC VAZGEÇ/g, 'Soldaki kabloya, sonra sağdaki sokete dokun', ''], [/←→ SIDE · .*ESC CANCEL/g, '', 'Tap a wire on the left, then its socket'],
    [/OK TUŞLARI SEÇ · ENTER DÖNDÜR · ESC VAZGEÇ/g, 'Döndürmek için parçaya dokun', ''], [/ARROWS SELECT · ENTER ROTATE · ESC CANCEL/g, '', 'Tap a piece to rotate it'],
    [/↑↓ DÜĞME · ←→ AYARLA · ENTER KİLİTLE · ESC VAZGEÇ/g, '− ve + ile ayarla', ''], [/↑↓ KNOB · .*ESC CANCEL/g, '', 'Adjust with − and +'],
    [/\[←\/→\] CİHAZ SEÇ.*KAPAT/g, 'Kablo takmak ya da sökmek için cihaza dokun', ''], [/\[←\/→\] PICK DEVICE.*CLOSE/g, '', 'Tap a device to plug or unplug'],
    [/Sol tık: çiz \(basılı tutup sürükle\) · Sağ tık: duvar · /g, 'Parmağını sürükleyerek çiz · ', ''], [/ · Ctrl\+Z: geri al/g, '', ''], [/Left click: draw \(hold and drag\) · Right click: wall · /g, '', 'Drag your finger to draw · '], [/ · Ctrl\+Z: undo/g, '', ''],
    [/noktalara tıkla/g, 'noktalara dokun', ''], [/drona tıkla/g, 'drona dokun', '']
  ];
  var TUS = { F: ['EYLEM', 'ACTION'], E: ['ETKİSİZ', 'TAKEDOWN'], CTRL: ['EĞİL', 'CROUCH'], C: ['EĞİL', 'CROUCH'], Q: ['YEM', 'DECOY'], X: ['EMP', 'EMP'], SHIFT: ['KOŞ', 'RUN'], SPACE: ['KAY', 'DASH'], 'BOŞLUK': ['KAY', 'DASH'], M: ['RADAR', 'RADAR'], F5: ['KAMERA', 'CAMERA'], Z: ['SİPER', 'COVER'], B: ['KABLO', 'CABLE'], V: ['NEFES', 'BREATH'], G: ['BIRAK', 'DROP'], R: ['HAVA', 'AIR'], T: ['YER', 'GROUND'], '1': ['HOLOGRAM', 'HOLOGRAM'], Y: ['EVET', 'YES'], N: ['HAYIR', 'NO'], P: ['FOTO', 'PHOTO'] };
  function en() { return !!(window.I18N && I18N.lang === 'en'); }
  var HIZLI = /\[|WASD|[Ff]are|tuş|mouse|[Bb]ilgisayar|BİLGİSAYAR|computer|COMPUTER|FARE|MOUSE|ENTER|İPUCU|tıkla|tık:|click|Ctrl/;
  function telText(t) {
    if (!t || !HIZLI.test(t)) return t;
    t = String(t); var d = en() ? 2 : 1;
    if (/BAĞLANTI KUTUSU|JUNCTION BOX/.test(t)) t = t.replace(/^\[[^\]]+\]/, '[' + TUS.B[d - 1] + ']');
    for (var i = 0; i < CIFT.length; i++) t = t.replace(CIFT[i][0], CIFT[i][d]);
    return t.replace(/\[(F5|CTRL|SHIFT|SPACE|BOŞLUK|[A-Z1])\]/g, function (m, k) { return TUS[k] ? '[' + TUS[k][d - 1] + ']' : m; });
  }
  window.telText = telText;
  function gez(n) {
    if (n.nodeType === 3) { var y = telText(n.nodeValue); if (y !== n.nodeValue) n.nodeValue = y; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.tagName)) return;
    for (var c = n.firstChild; c; c = c.nextSibling) gez(c);
  }

  // ---- dosya kaydetme (kayıt yedeği, fotoğraf): Android tarafına ver ----
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if (!a || !window.NurTel) return;
    e.preventDefault(); e.stopPropagation();
    fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) {
      var fr = new FileReader(); fr.onload = function () { NurTel.kaydet(a.download || 'ghost-writer', b.type || 'application/octet-stream', String(fr.result).split(',')[1] || ''); }; fr.readAsDataURL(b);
    });
  }, true);

  // ================= OYUN İÇİ =================
  var ICO = {
    eylem: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-3-1-1-3z"/>', egil: '<circle cx="14" cy="6" r="2.2"/><path d="M13 9l-5 3 3 3-3 5M11 15h5l1 5"/>', kay: '<path d="M4 7h9M3 12h12M4 17h9M14 6l6 6-6 6"/>',
    etk: '<path d="M12 3v7M12 14v.01M5 20c1-4 4-6 7-6s6 2 7 6"/><circle cx="12" cy="12" r="9"/>', yem: '<circle cx="12" cy="12" r="3"/><path d="M6 6a8.5 8.5 0 0 0 0 12M18 6a8.5 8.5 0 0 1 0 12"/>', emp: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
    siper: '<path d="M5 3v18M9 8v12M9 8l5-3v15"/><circle cx="17" cy="7" r="2"/>', kablo: '<path d="M7 3v5M13 3v5M5 8h10v3a5 5 0 0 1-10 0zM10 16v2a3 3 0 0 0 6 0v-3a2.5 2.5 0 0 1 5 0v6"/>', nefes: '<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/>',
    birak: '<path d="M12 3v11M7 10l5 5 5-5M4 20h16"/>', hava: '<path d="M4 6h6M14 6h6M7 6v4M17 6v4M7 10h10l-2 5H9z"/>', yer: '<rect x="4" y="8" width="16" height="7" rx="2"/><circle cx="8" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>',
    kos: '<circle cx="15" cy="4.5" r="2.1"/><path d="M4 11l5-3 4 2-2 5 4 2v5M11 15l-3 4H4M13 10l3 3 4-1"/>', cubuk: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 5.5v1M12 17.5v1M5.5 12h1M17.5 12h1"/>', kaydir: '<path d="M3 8h18M7 4L3 8l4 4M17 4l4 4-4 4M12 21v-7M9.5 16l2.5-2 2.5 2"/>',
    dur: '<path d="M8 5v14M16 5v14"/>', radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l6-6"/>', kam: '<rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 11l6-3v8l-6-3"/>', foto: '<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.5"/>'
  };
  // k: basılınca açılan oyun tuşu, s: ne zaman görünür
  var DUG = [
    { id: 'eylem', k: 'f', tr: 'EYLEM', en: 'ACTION' }, { id: 'egil', tr: 'EĞİL', en: 'CROUCH', f: function () { if (kosu) kosAyar(false); player.crouchToggle = !player.crouchToggle; } },
    { id: 'kos', tr: 'KOŞ', en: 'RUN', f: function () { kosAyar(!kosu); } },
    { id: 'kay', k: ' ', tr: 'KAY', en: 'DASH' }, { id: 'etk', k: 'e', tr: 'ETKİSİZ', en: 'TAKEDOWN' }, { id: 'yem', k: 'q', tr: 'YEM', en: 'DECOY' }, { id: 'emp', k: 'x', tr: 'EMP', en: 'EMP' },
    { id: 'siper', k: '#siper', tr: 'SİPER', en: 'COVER', s: function () { return unlocked('siper'); } },
    { id: 'nefes', k: '#nefes', tr: 'NEFES', en: 'BREATH', s: function () { return unlocked('nefes'); } }
  ];
  var EK = [
    { id: 'kablo', k: '#kablo', tr: 'KABLO', en: 'CABLE', s: function () { return !!kbNear() && !scout; } },
    { id: 'birak', k: '#drop', tr: 'BIRAK', en: 'DROP', s: function () { return !!player.heavy && !scout; } },
    { id: 'hava', k: '#kesifHava', tr: 'HAVA', en: 'AIR', s: function () { return scout ? scout.kind === 'hava' : scoutAvailable('hava'); } },
    { id: 'yer', k: '#kesifYer', tr: 'YER', en: 'GROUND', s: function () { return scout ? scout.kind === 'yer' : scoutAvailable('yer'); } }
  ];
  var UST = [
    { id: 'foto', tr: 'FOTO', en: 'PHOTO', f: function () { togglePhoto(); } },
    { id: 'kam', tr: 'KAMERA', en: 'CAMERA', f: function () { cameraMode = (cameraMode + 1) % 3; setMsg(['Kamera Açısı: İzometrik Omuz Üstü', 'Kamera Açısı: Tam Arkadan TPS', 'Kamera Açısı: Kuş Bakışı Taktiksel'][cameraMode]); } },
    { id: 'radar', tr: 'RADAR', en: 'RADAR', f: function () { document.body.classList.toggle('no-map'); } },
    { id: 'dur', tr: 'DUR', en: 'PAUSE', f: function () { birak(); setPaused(true); } }
  ];
  var ui, cubuk, top_, fotoUi, dugmeler = [], aktif = false, parmak = {}, joyId = null, jx = 0, jy = 0, kosu = false, joyM = [0, 0], fotoM = 0;
  var AY = { boy: Number(ls('tel_boy')) || 100, sol: ls('tel_sol') === '1', tit: ls('tel_tit') !== '0' };
  function titre(ms) { if (AY.tit && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
  function dugYap(d, sinif) {
    var b = document.createElement('div'); b.className = 'tb ' + sinif + ' tb-' + d.id;
    b.innerHTML = '<svg viewBox="0 0 24 24">' + ICO[d.id] + '</svg><span></span>'; b.__d = d; d.el = b; dugmeler.push(d); return b;
  }
  function adlar() { var x = en() ? 'en' : 'tr'; dugmeler.forEach(function (d) { d.el.lastChild.textContent = d[x]; }); if (fotoUi) { var f = en() ? ['CLOSE', 'FILTER', 'SAVE'] : ['KAPAT', 'FİLTRE', 'KAYDET']; [].forEach.call(fotoUi.children, function (b, i) { b.textContent = f[i]; }); } }
  function ayarla() { document.documentElement.style.setProperty('--tz', AY.boy / 100); document.body.classList.toggle('tel-sol', AY.sol); }
  function kur() {
    ui = document.createElement('div'); ui.id = 'tel-ui';
    cubuk = document.createElement('div'); cubuk.id = 'tel-cubuk'; cubuk.innerHTML = '<i></i><b></b>'; top_ = cubuk.lastChild; ui.appendChild(cubuk);
    var sag = document.createElement('div'); sag.id = 'tel-sag'; DUG.forEach(function (d) { sag.appendChild(dugYap(d, 'ana')); }); ui.appendChild(sag);
    var ek = document.createElement('div'); ek.id = 'tel-ek'; EK.forEach(function (d) { ek.appendChild(dugYap(d, 'ek')); }); ui.appendChild(ek);
    var ust = document.createElement('div'); ust.id = 'tel-ust'; UST.forEach(function (d) { ust.appendChild(dugYap(d, 'ust')); }); ui.appendChild(ust);
    document.body.appendChild(ui);
    fotoUi = document.createElement('div'); fotoUi.id = 'tel-foto'; fotoUi.innerHTML = '<button type="button"></button><button type="button"></button><button type="button"></button>'; document.body.appendChild(fotoUi);
    fotoUi.children[0].onclick = function () { togglePhoto(false); }; fotoUi.children[1].onclick = function () { photo.filter = (photo.filter + 1) % PHOTO_FILTERS.length; applyPhotoFilter(); }; fotoUi.children[2].onclick = function () { photo.snap = true; };
    ayarla(); adlar();
  }
  function bas(k, on) { keys[k] = on; }
  function birak() {   // bütün parmakları ve tuşları bırak
    Object.keys(parmak).forEach(function (id) { var p = parmak[id]; if (p.d) { p.d.el.classList.remove('bas'); if (p.d.k) bas(p.d.k, false); } if (p.sl) keys[p.sl] = false; });
    parmak = {}; joyId = null; jx = jy = 0; if (kosu) kosAyar(false);
    if (cubuk) { cubuk.classList.remove('on', 'kos'); cubuk.style.left = cubuk.style.top = ''; top_.style.transform = ''; }
  }
  function oyunda() {
    return !!level && engineReady && !isPaused && !cinematicOpen && !window.__bench && !document.getElementById('main-menu') && !document.getElementById('loading-screen-overlay') && !(typeof trailer !== 'undefined' && trailer.on);
  }
  function kosAyar(v) { kosu = v; keys['shift'] = v; if (v) player.crouchToggle = false; var k = dugmeler.filter(function (d) { return d.id === 'kos'; })[0]; if (k) k.el.classList.toggle('acik', v); if (cubuk) cubuk.classList.toggle('kos', v); }
  var R = 64;
  function joyOynat(x, y) {
    var dx = x - joyM[0], dy = y - joyM[1], m = Math.hypot(dx, dy), r = R * AY.boy / 100;
    var kes = Math.min(1, m / r); jx = m ? dx / m * kes : 0; jy = m ? dy / m * kes : 0; if (kes < 0.2) jx = jy = 0;
    var g = Math.min(m, r); top_.style.transform = 'translate(' + (m ? dx / m * g : 0) + 'px,' + (m ? dy / m * g : 0) + 'px)';
  }
  function basla(e) {
    if (!aktif) return;
    var fo = photo.on;
    for (var i = 0; i < e.changedTouches.length; i++) {
      var t = e.changedTouches[i], h = t.target, el = h && h.closest ? h : null;
      if (el && el.closest('button, a, input, textarea, #tel-foto')) continue;
      e.preventDefault();
      if (fo) { parmak[t.identifier] = { x: t.clientX, y: t.clientY, foto: true }; continue; }
      var ev = el && el.closest('.rp-ch .yes'), ha = el && el.closest('.rp-ch .no');
      if (ev || ha) { var kod = ev ? 'KeyY' : 'KeyN'; window.dispatchEvent(new KeyboardEvent('keydown', { key: ev ? 'y' : 'n', code: kod, bubbles: true, cancelable: true })); titre(12); continue; }
      var b = el && el.closest('.tb');
      if (b) { var d = b.__d; parmak[t.identifier] = { d: d, t: performance.now() }; b.classList.add('bas'); titre(12); if (d.k) bas(d.k, true); else d.f(); continue; }
      var s = el && el.closest('#slotbar .slot');
      if (s) { var n = String([].indexOf.call(s.parentNode.children, s) + 1); parmak[t.identifier] = { sl: n, t: performance.now() }; keys[n] = true; titre(12); continue; }
      var solda = AY.sol ? t.clientX > innerWidth * 0.58 : t.clientX < innerWidth * 0.42;
      if (solda && joyId === null) {
        joyId = t.identifier; parmak[t.identifier] = { joy: true };
        var r = R * AY.boy / 100, x = Math.max(r + 8, Math.min(innerWidth - r - 8, t.clientX)), y = Math.max(r + 60, Math.min(innerHeight - r - 8, t.clientY));
        joyM = [x, y]; cubuk.style.left = x + 'px'; cubuk.style.top = y + 'px'; cubuk.classList.add('on'); joyOynat(t.clientX, t.clientY);
      } else parmak[t.identifier] = { x: t.clientX, y: t.clientY, kam: true };
    }
  }
  function oynat(e) {
    if (!aktif) return; var say = 0;
    for (var i = 0; i < e.changedTouches.length; i++) {
      var t = e.changedTouches[i], p = parmak[t.identifier]; if (!p) continue; say++;
      if (p.joy) { joyOynat(t.clientX, t.clientY); continue; }
      if (p.x === undefined) continue;
      var dx = t.clientX - p.x, dy = t.clientY - p.y; p.x = t.clientX; p.y = t.clientY;
      if (p.foto) {
        var F = Object.keys(parmak).filter(function (q) { return parmak[q].foto; }).map(function (q) { return parmak[q]; });
        if (F.length >= 2) { var m = Math.hypot(F[0].x - F[1].x, F[0].y - F[1].y); if (fotoM) photo.dist = Math.max(1.5, Math.min(12, photo.dist * fotoM / m)); fotoM = m; }
        else { photo.yaw += dx * 0.006; photo.pitch = Math.max(0.05, Math.min(1.45, photo.pitch + dy * 0.006)); }
        continue;
      }
      var hs = (typeof settingsSens !== 'undefined' ? settingsSens : 100) / 100;
      player.facing += dx * 0.0068 * hs; player.faceTarget = player.facing;
      player.pitch = Math.max(-0.7, Math.min(0.8, player.pitch - dy * 0.0032 * hs));
    }
    if (say) e.preventDefault();
  }
  function bitir(e) {
    for (var i = 0; i < e.changedTouches.length; i++) {
      var t = e.changedTouches[i], p = parmak[t.identifier]; if (!p) continue; delete parmak[t.identifier];
      if (p.foto) fotoM = 0;
      if (p.joy) { joyId = null; jx = jy = 0; if (kosu) kosAyar(false); cubuk.classList.remove('on', 'kos'); cubuk.style.left = cubuk.style.top = ''; top_.style.transform = ''; }
      var k = p.d ? p.d.k : p.sl; if (p.d) p.d.el.classList.remove('bas');
      // çok kısa dokunuşta da oyun tuşu en az bir kare görsün
      if (k) { var kal = Math.max(0, 70 - (performance.now() - p.t)); if (kal) setTimeout(function (q) { keys[q] = false; }, kal, k); else keys[k] = false; }
      if (aktif) e.preventDefault();
    }
  }
  var hedef = null, say = 0, IC2 = {};
  function bul(id) { return (IC2[id] = IC2[id] || dugmeler.filter(function (d) { return d.id === id; })[0]).el; }
  window.__telIco = function (id) { return '<svg viewBox="0 0 24 24">' + (ICO[id] || '') + '</svg>'; };
  window.__telDug = function (id) { var d = dugmeler.filter(function (q) { return q.id === id; })[0]; return d && d.el; };
  window.__telHedef = function (id) { if (id === hedef) return; hedef = id || null; cubuk.classList.toggle('cagir', id === 'cubuk'); document.body.classList.toggle('tel-kaydir', id === 'kaydir'); };
  function dongu() {
    requestAnimationFrame(dongu);
    var o = oyunda();
    if (o !== aktif) { aktif = o; if (!o) birak(); document.body.classList.toggle('tel-oyun', o); if (o) adlar(); }
    if (!aktif || ++say % 10) return;
    document.body.classList.toggle('tel-kesif', !!scout);
    dugmeler.forEach(function (d) { var g = d.id !== 'foto' && d.id !== 'kam' && (!d.s || !!d.s()) && (!window.__egt || __egt.acik(d.id) || d.id === 'dur'); if (g !== d.g) { d.g = g; d.el.style.display = g ? '' : 'none'; } });
    var ip = (document.getElementById('ctx-hint') || {}).textContent || '', cx = document.getElementById('ctx-hint'), gorunur = cx && cx.classList.contains('on');
    var dil = en() ? 'en' : 'tr';
    dugmeler.forEach(function (d) { d.el.classList.toggle('cagir', hedef === d.id || !!(gorunur && ip.indexOf('[' + d[dil] + ']') >= 0)); });
    ['yem', 'emp'].forEach(function (k) { document.body.classList.toggle('yok-' + k, !!window.__egt && !__egt.acik(k)); }); document.body.classList.toggle('yok-kay', !!window.__egt && !__egt.acik('kay'));
    var T = function (id, c, v) { bul(id).classList.toggle(c, !!v); };
    T('egil', 'acik', player.crouching); T('kay', 'bekle', player.dashCooldown > 0); T('emp', 'bekle', player.empCooldown > 0); T('siper', 'acik', typeof cover !== 'undefined' && cover);
    if (kosu && (player.exhausted || player.heavy)) kosAyar(false);
    T('hava', 'acik', scout && scout.kind === 'hava'); T('yer', 'acik', scout && scout.kind === 'yer');
  }

  // ---- Android geri tuşu / arka plan ----
  function kac() { var a = document.activeElement; if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) a.blur(); window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true })); window.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', bubbles: true })); }
  window.__tel = {
    geri: function () {
      try {
        var ust = document.querySelector('#tel-rehber.on, #tel-kart.on, #tel-giris.on, #tel-son.on'); if (ust) { if (ust.id === 'tel-giris') ust.querySelector('.gr-atla').click(); else if (ust.id !== 'tel-son') ust.querySelector('button').click(); return 'tamam'; }
        var m = document.getElementById('main-menu'), ed = document.querySelector('#map-editor.on');
        if (ed) { ed.querySelector('[data-a="close"]').click(); return 'tamam'; }
        if (m && getComputedStyle(m).display !== 'none') { if (document.querySelector('#v-main.on') && !document.querySelector('#mm-story.on, #mm-seal')) return 'cik'; var gb = document.querySelector('#mm-story.on') ? null : document.querySelector('.mv.on .mi.back'); if (gb) gb.click(); else kac(); return 'tamam'; }
        if (document.getElementById('loading-screen-overlay')) return 'tamam';
        if (photo.on) { togglePhoto(false); return 'tamam'; }
        if (aktif) { birak(); setPaused(true); } else kac();
      } catch (e) {}
      return 'tamam';
    },
    arka: function (gizli) {
      try {
        if (gizli) { birak(); if (aktif) setPaused(true); if (window.__flushSave) __flushSave(); if (audioCtx && audioCtx.state === 'running') audioCtx.suspend(); document.querySelectorAll('video').forEach(function (v) { v.__cal = !v.paused; v.pause(); }); }
        else { if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume(); document.querySelectorAll('video').forEach(function (v) { if (v.__cal) v.play().catch(function () {}); }); }
      } catch (e) {}
    },
    kaydedildi: function (ok, yer) { var el = document.getElementById('mm-sv-msg'); var y = ok ? (en() ? 'Saved: ' : 'Kaydedildi: ') + yer : (en() ? 'Could not save.' : 'Kaydedilemedi.'); if (level && !document.getElementById('main-menu')) setMsg(y); else if (el) el.textContent = y; }
  };

  // ---- KONTROLLER ekranı: tuş listesi yerine telefon ayarları ----
  function ayarEkrani() {
    var v = document.getElementById('v-set-ctrl'); if (!v) return;
    var k = document.createElement('div'); k.id = 'tel-ayar';
    v.insertBefore(k, v.querySelector('.mi.back') || null);
    function ciz() {
      var E = en();
      k.innerHTML = '<div class="ta-y">' + (E ? 'Left side: walk. Right side: swipe to look around.' : 'Sol taraf: yürü. Sağ taraf: kaydırarak etrafına bak.') + '</div>' +
        '<button type="button" data-i="reh">' + (E ? 'WHAT DO THE BUTTONS DO?' : 'TUŞLAR NE YAPAR?') + '<b>›</b></button><button type="button" data-i="boy">' + (E ? 'BUTTON SIZE' : 'DÜĞME BOYUTU') + '<b>%' + AY.boy + '</b></button><button type="button" data-i="sol">' + (E ? 'LEFT-HANDED' : 'SOLAK DÜZENİ') + '<b>' + (AY.sol ? (E ? 'ON' : 'AÇIK') : (E ? 'OFF' : 'KAPALI')) + '</b></button>' +
        '<button type="button" data-i="tit">' + (E ? 'VIBRATION' : 'TİTREŞİM') + '<b>' + (AY.tit ? (E ? 'ON' : 'AÇIK') : (E ? 'OFF' : 'KAPALI')) + '</b></button>';
    }
    k.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); var i = b.dataset.i;
      if (i === 'reh') { __egt.rehber(false); return; }
      if (i === 'boy') { var o = [70, 85, 100, 115, 130]; AY.boy = o[(o.indexOf(AY.boy) + 1) % o.length]; ls('tel_boy', String(AY.boy)); }
      if (i === 'sol') { AY.sol = !AY.sol; ls('tel_sol', AY.sol ? '1' : '0'); }
      if (i === 'tit') { AY.tit = !AY.tit; ls('tel_tit', AY.tit ? '1' : '0'); titre(30); }
      ayarla(); ciz();
    });
    ciz(); new MutationObserver(ciz).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  function duraklatEk() {
    var hb = document.getElementById('pause-hb-btn'), ana = document.getElementById('pause-menu-btn'); if (!hb || !ana) return;
    [['kam', 'KAMERA AÇISI', 'CAMERA ANGLE'], ['foto', 'FOTOĞRAF ÇEK', 'TAKE A PHOTO']].forEach(function (q) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'settings-btn'; b.id = 'pause-' + q[0] + '-btn'; b.setAttribute('data-noi18n', ''); b.textContent = en() ? q[2] : q[1]; hb.parentNode.insertBefore(b, ana);
      b.addEventListener('click', function (e) { e.stopPropagation(); setPaused(false); setTimeout(function () { UST.filter(function (u) { return u.id === q[0]; })[0].f(); }, 80); });
    });
  }

  // ---- GRAFİK ekranı: üstte dört büyük hazır ayar ----
  function grafikEkrani() {
    var v = document.getElementById('v-set-gfx'), sira = v && v.querySelector('.gfx-row'); if (!sira) return;
    var k = document.createElement('div'); k.id = 'tel-hazir'; k.setAttribute('data-noi18n', ''); v.insertBefore(k, sira);
    var ad = [['ÇOK DÜŞÜK', 'en akıcı', 'VERY LOW', 'smoothest'], ['DÜŞÜK', 'akıcı', 'LOW', 'smooth'], ['ORTA', 'dengeli', 'MEDIUM', 'balanced'], ['YÜKSEK', 'en güzel', 'HIGH', 'prettiest']];
    function ciz() {
      var p = window.GameExtras && GameExtras.gfx ? GameExtras.gfx.preset : -1, E = en(), h = '<p>' + (E ? 'Pick one. If the game stutters, choose a lower one.' : 'Birini seç. Oyun kasıyorsa daha düşüğünü seç.') + '</p><div>' + ad.map(function (a, i) { return '<button type="button" data-p="' + i + '" class="' + (p === i ? 'on' : '') + '">' + a[E ? 2 : 0] + '<small>' + a[E ? 3 : 1] + '</small></button>'; }).join('') + '</div>';
      if (k.__h !== h) { k.__h = h; k.innerHTML = h; }
    }
    k.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); GameExtras.applyPreset(Number(b.dataset.p));
      var o = v.querySelector('[data-k="fps"] .arw'); if (o) { o.click(); o.click(); }   // ekrandaki değerleri tazele
      ciz();
    });
    ciz(); setInterval(function () { if (v.classList.contains('on')) ciz(); }, 300);
  }

  window.addEventListener('load', function () {
    kur(); ayarEkrani(); grafikEkrani(); duraklatEk();
    var sh = document.querySelector('#mm-seal .seal-hint');   // takma ad ekranı: ENTER yerine düğme
    if (sh) { sh.textContent = en() ? 'CONTINUE' : 'DEVAM'; sh.addEventListener('click', function (e) { e.stopPropagation(); if (document.activeElement) document.activeElement.blur(); window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true })); }); }
    padText = telText;                                    // mesaj ve ipuçları
    setInputMode = function () {};                        // kumanda/klavye yazılarına geçme
    var eskiPad = pollGamepad;
    pollGamepad = function (dt) { eskiPad(dt); if (joyId !== null || jx || jy) { pad.active = true; pad.mx = -jx; pad.mz = -jy; } };
    var op = { passive: false, capture: true };
    document.addEventListener('touchstart', basla, op); document.addEventListener('touchmove', oynat, op); document.addEventListener('touchend', bitir, op); document.addEventListener('touchcancel', bitir, op);
    gez(document.body);
    new MutationObserver(function (l) { for (var i = 0; i < l.length; i++) { var r = l[i]; if (r.type === 'characterData') gez(r.target); else for (var j = 0; j < r.addedNodes.length; j++) gez(r.addedNodes[j]); } }).observe(document.body, { childList: true, characterData: true, subtree: true });
    // harita editörü: parmakla sürükleyerek çizme
    ['touchstart', 'touchmove', 'touchend'].forEach(function (ad, i) {
      document.addEventListener(ad, function (e) {
        var c = e.target && e.target.closest ? e.target.closest('#map-editor canvas') : null; if (!c) return; e.preventDefault();
        var t = e.changedTouches[0]; (i === 2 ? window : c).dispatchEvent(new MouseEvent(['mousedown', 'mousemove', 'mouseup'][i], { clientX: t.clientX, clientY: t.clientY, button: 0, bubbles: true }));
      }, { passive: false });
    });
    var db = null;
    document.addEventListener('touchstart', function (e) { var h = e.target.closest && e.target.closest('#main-menu .mi, #main-menu .clear, #main-menu button'); db = h && e.touches.length === 1 ? { h: e.target, x: e.touches[0].clientX, y: e.touches[0].clientY } : null; if (h) h.classList.add('basili'); }, { passive: true });
    document.addEventListener('touchcancel', function () { db = null; document.querySelectorAll('.basili').forEach(function (q) { q.classList.remove('basili'); }); }, { passive: true });
    document.addEventListener('touchend', function (e) {
      document.querySelectorAll('.basili').forEach(function (q) { q.classList.remove('basili'); });
      var b = db; db = null; if (!b || !document.contains(b.h)) return; var t = e.changedTouches[0]; if (Math.hypot(t.clientX - b.x, t.clientY - b.y) > 26) return;
      if (e.cancelable) e.preventDefault(); titre(8); b.h.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: t.clientX, clientY: t.clientY }));
    }, { passive: false });
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    dongu();
  });
})();
