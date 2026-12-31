// GHOST-WRITER — telefon: hikâye girişi, "Uyanış" (oynayarak öğrenme), tuş kartları ve tuş rehberi
(function () {
  'use strict';
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function en() { return !!(window.I18N && I18N.lang === 'en'); }
  function d(tr, e) { return en() ? e : tr; }
  function el(id, html, cls) { var x = document.createElement('div'); x.id = id; x.setAttribute('data-noi18n', ''); if (cls) x.className = cls; x.innerHTML = html || ''; document.body.appendChild(x); return x; }
  function ad() { try { return (playerName && String(playerName).trim()) || d('ajan', 'agent'); } catch (e) { return 'ajan'; } }
  function ses(n) { try { if (window.GameAudio && GameAudio.ready) GameAudio.sfx(n); } catch (e) {} }

  // ============ TUŞLAR: ne yapar, hangi bölümde gelir ============
  var TUS = [
    { id: 'eylem', b: 1, a: ['EYLEM', 'ACTION'], n: ['Basılı tut: jeneratörü tamir eder, eşyaları kullanır. Yanında bir şey varken sarı parlar.', 'Hold: repairs generators and uses things. It glows yellow when something is near.'] },
    { id: 'egil', b: 1, a: ['EĞİL', 'CROUCH'], n: ['Dokun: eğilirsin, tekrar dokun: kalkarsın. Az ses çıkarırsın, kasaların arkasında görünmezsin, alçak tünellerden geçersin.', 'Tap to crouch, tap again to stand. You are quieter, hidden behind crates, and fit through low tunnels.'] },
    { id: 'kos', b: 1, a: ['KOŞ', 'RUN'], n: ['Dokun: koşmaya başlarsın, tekrar dokun: yürürsün. Hızlıdır ama robotlar ayak sesini duyar, enerjin de azalır.', 'Tap to start running, tap again to walk. Fast, but robots hear you and it drains energy.'] },
    { id: 'kay', b: 3, a: ['KAY', 'DASH'], n: ['İleri doğru hızlıca atılırsın. Kasanın önündeysen üstünden kayarsın. Ses çıkarır.', 'A quick burst forward. In front of a crate you slide over it. It makes noise.'] },
    { id: 'yem', b: 8, a: ['YEM', 'DECOY'], n: ['Baktığın yöne ses çıkaran bir yem atarsın. Robot sesi araştırmaya gider, sen arkasından geçersin.', 'Throws a noisy decoy where you look. Robots go to check it and you slip past.'] },
    { id: 'etk', b: 11, a: ['ETKİSİZ', 'TAKEDOWN'], n: ['Robotun ARKASINA geçince dokun: onu sessizce kapatırsın. Önünden denersen alarm çalar.', 'Tap when you are BEHIND a robot to shut it down silently. From the front it raises the alarm.'] },
    { id: 'emp', b: 18, a: ['EMP', 'EMP'], n: ['Etrafındaki bütün robotları kısa süre bozar. Sıkışınca kullan, tekrar dolması uzun sürer.', 'Disables every robot around you for a moment. Use it when trapped; it recharges slowly.'] },
    { id: 'siper', b: 27, a: ['SİPER', 'COVER'], n: ['Duvarın dibinde dokun: sırtını yaslarsın. Zor görünürsün, adımların neredeyse duyulmaz.', 'Tap next to a wall to put your back against it. Harder to see and almost silent.'] },
    { id: 'nefes', b: 50, a: ['NEFES', 'BREATH'], n: ['Basılı tut: nefesini tutarsın, hiç ses çıkmaz. Ama oksijenin hızla biter.', 'Hold to hold your breath: total silence, but oxygen drains fast.'] },
    { id: 'kablo', b: 106, a: ['KABLO', 'CABLE'], n: ['Turuncu anahtarlı kutunun yanında çıkar. Geminin kablolarını değiştirip ışıkları söndürebilirsin.', 'Appears near junction boxes. Rewire the ship and cut the lights.'] },
    { id: 'hava', b: 100, a: ['HAVA', 'AIR'], n: ['Atölyede yaptığın uçan keşif dronunu gönderir. Tekrar dokun: geri gelir.', 'Sends the flying scout you built. Tap again to recall it.'] },
    { id: 'yer', b: 100, a: ['YER', 'GROUND'], n: ['Tünellere giren küçük keşif dronunu gönderir.', 'Sends the small scout that fits into tunnels.'] },
    { id: 'birak', b: 61, a: ['BIRAK', 'DROP'], n: ['Çok yük taşıyıp ağırlaşınca çıkar, fazla parçayı yere bırakır.', 'Appears when you carry too much; drops spare parts.'] },
    { id: 'radar', b: 1, a: ['RADAR', 'RADAR'], n: ['Sağ üstteki haritayı açar kapatır. Sarı kare: jeneratör. Yeşil kare: çıkış. Kırmızı: robot.', 'Shows or hides the map. Yellow square: generator. Green: exit. Red: robot.'] },
    { id: 'kam', b: 1, a: ['KAMERA', 'CAMERA'], n: ['DUR menüsünde. Kamerayı değiştirir: omuz üstü, arkadan, kuş bakışı.', 'In the PAUSE menu. Changes the camera: over the shoulder, behind, top view.'] },
    { id: 'foto', b: 1, a: ['FOTO', 'PHOTO'], n: ['DUR menüsünde. Oyunu durdurup ekran resmi çekmeni sağlar.', 'In the PAUSE menu. Freezes the game so you can take a picture.'] }
  ];
  var ACILAN = {}; TUS.forEach(function (t) { ACILAN[t.id] = t; });
  var egitim = null;   // Uyanış oynanıyorsa durum nesnesi
  function bolum() { return (typeof currentIdx === 'number' ? currentIdx : 0) + 1; }
  function acik(id) {
    if (egitim) return !!egitim.tus[id];
    var t = ACILAN[id]; if (!t || window.__daily || window.__endless || (level && level.custom)) return true;
    return bolum() >= t.b;
  }

  // ============ TUŞ KARTI ============
  var kart, kuyruk = [], kartAcik = false;
  function kartGoster(t) {
    kartAcik = true; isPaused = true; ses('chip');
    kart.innerHTML = '<div class="tk-ic">' + __telIco(t.id) + '</div><div class="tk-y"><small>' + d('YENİ TUŞ', 'NEW BUTTON') + '</small><h3>' + t.a[en() ? 1 : 0] + '</h3><p>' + t.n[en() ? 1 : 0] + '</p></div><button type="button">' + d('ANLADIM', 'GOT IT') + '</button>';
    kart.classList.add('on');
    kart.querySelector('button').onclick = function () { ls('tel_kart_' + t.id, '1'); kart.classList.remove('on'); kartAcik = false; isPaused = false; var g = window.__telDug && __telDug(t.id); if (g) { g.classList.add('yeni'); setTimeout(function () { g.classList.remove('yeni'); }, 6000); } };
  }
  function kartBak() {   // bölüm başlayınca bu bölümle gelen tuşları anlat
    if (egitim || kartAcik || !level || level.custom || window.__daily || window.__endless || window.__bench) return;
    var yeni = TUS.filter(function (t) { return t.b > 1 && t.b <= 50 && bolum() >= t.b && !ls('tel_kart_' + t.id); });
    if (yeni.length > 1) { yeni.forEach(function (t) { ls('tel_kart_' + t.id, '1'); }); rehber(true); return; }   // eski kayıt: hepsini tek sayfada göster
    if (yeni.length) kuyruk.push(yeni[0]);
  }

  // ============ TUŞLAR NE YAPAR? ============
  var rhb;
  function rehber(oyundan) {
    var b = bolum(), oyun = !!level && !document.getElementById('main-menu');
    rhb.innerHTML = '<div class="tr-ust"><button type="button">‹ ' + d('KAPAT', 'CLOSE') + '</button><h2>' + d('TUŞLAR NE YAPAR?', 'WHAT DO THE BUTTONS DO?') + '</h2></div><div class="tr-l">' +
      '<div class="tr-s"><div class="tk-ic">' + __telIco('cubuk') + '</div><p><b>' + d('SOL TARAF', 'LEFT SIDE') + '</b>' + d('Parmağını koyup it: yürürsün.', 'Put your finger down and push to walk.') + '</p></div>' +
      '<div class="tr-s"><div class="tk-ic">' + __telIco('kaydir') + '</div><p><b>' + d('SAĞ TARAF', 'RIGHT SIDE') + '</b>' + d('Boş yere koyup kaydır: etrafına bakarsın.', 'Swipe an empty area to look around.') + '</p></div>' +
      TUS.map(function (t) { var k = oyun && !egitim && !level.custom && b < t.b; return '<div class="tr-s' + (k ? ' kilit' : '') + '"><div class="tk-ic">' + __telIco(t.id) + '</div><p><b>' + t.a[en() ? 1 : 0] + (t.b > 1 ? '<i>' + t.b + d('. bölümde gelir', ' — unlocks at this deck') + '</i>' : '') + '</b>' + t.n[en() ? 1 : 0] + '</p></div>'; }).join('') + '</div>';
    rhb.classList.add('on'); if (oyundan === true) { isPaused = true; }
    rhb.querySelector('button').onclick = function () { rhb.classList.remove('on'); if (oyundan === true) isPaused = false; };
  }

  // ============ HİKÂYE GİRİŞİ ============
  var grs, gc, gt = 0, gsah = 0, gyaz = 0, gson = 0, gcb = null, gbek = 0;
  function sahneler() {
    return [
      d('Yıl 2084. Bir gece Dünya\'nın bütün ekranları aynı anda karardı.\nKovan adında bir yapay zekâ, şehirleri tek tek susturdu.', 'The year is 2084. One night every screen on Earth went dark at once.\nAn AI called the Hive silenced the cities one by one.'),
      d('Kurtulabilenler son gemiye bindi: NUR-01.\nİçinde uyuyan 4.000 insan. İnsanlıktan geriye kalan herkes.', 'Those who escaped boarded the last ship: NUR-01.\n4,000 people asleep inside. Everyone who is left.'),
      d('Onları koruması için gemiyi bir güvenlik aklına emanet ettiler: AXIOM.\nBir gün AXIOM kapıları kilitledi, robotlarını koridorlara saldı.\nO günden beri kimse uyanmadı.', 'To protect them, the ship was given a security mind: AXIOM.\nOne day AXIOM locked the doors and sent its robots into the halls.\nNobody has woken up since.'),
      d('Ta ki bu geceye kadar.\nBir kapsül açıldı. Seninki, ' + ad() + '.', 'Until tonight.\nOne pod opened. Yours, ' + ad() + '.'),
      d('"Beni duyuyor musun? Ben Elif, geminin baş mühendisi.\nAXIOM\'u durdurmanın tek yolu çekirdeğe ulaşmak. Kat kat, görünmeden.\nÖnce ayağa kalk. Buradayım, sana yolu göstereceğim."', '"Can you hear me? I\'m Elif, the ship\'s chief engineer.\nThe only way to stop AXIOM is to reach the core. Deck by deck, unseen.\nFirst, get up. I\'m here, I\'ll show you the way."')
    ];
  }
  function rnd(i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function ciz(c, W, H, s, t) {
    var g, i, x, y; c.fillStyle = '#02050b'; c.fillRect(0, 0, W, H);
    function yildiz(n, k) { for (i = 0; i < n; i++) { c.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t * 0.6 + i)); c.fillStyle = '#dff4ff'; var r = rnd(i + 5) < 0.9 ? 1 : 2; c.fillRect((rnd(i) * W + t * k) % W, rnd(i + 99) * H, r, r); } c.globalAlpha = 1; }
    if (s === 0) {   // Dünya ve sönen şehir ışıkları
      yildiz(90, 1.5); var R = H * 0.95, cx = W * 0.5, cy = H * 1.22;
      g = c.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.12); g.addColorStop(0, 'rgba(70,170,255,.55)'); g.addColorStop(1, 'rgba(70,170,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R * 1.12, 0, 7); c.fill();
      g = c.createRadialGradient(cx, cy - R * 0.5, R * 0.1, cx, cy, R); g.addColorStop(0, '#0d2c4d'); g.addColorStop(1, '#041022'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
      for (i = 0; i < 260; i++) { var a = Math.PI * (1.12 + rnd(i) * 0.76), rr = R * (0.45 + rnd(i + 400) * 0.53), son = 1.2 + rnd(i + 800) * 5; x = cx + Math.cos(a) * rr; y = cy + Math.sin(a) * rr; if (y > H) continue; var p = t < son ? 1 : Math.max(0, 1 - (t - son) * 5); c.fillStyle = t > son - 0.25 && p > 0 ? 'rgba(255,60,70,' + p + ')' : 'rgba(255,205,120,' + p * 0.9 + ')'; c.fillRect(x, y, 2.4, 2.4); }
    } else if (s === 1) {   // gemi
      yildiz(120, 5); c.save(); c.translate(W * 0.5 + Math.sin(t * 0.3) * 6, H * 0.36 + Math.sin(t * 0.7) * 3); var u = H / 450; c.scale(u, u);
      g = c.createRadialGradient(-215, 0, 0, -215, 0, 90); g.addColorStop(0, 'rgba(90,220,255,' + (0.75 + Math.sin(t * 9) * 0.1) + ')'); g.addColorStop(1, 'rgba(90,220,255,0)'); c.fillStyle = g; c.fillRect(-320, -90, 200, 180);
      c.fillStyle = '#16232f'; c.strokeStyle = '#5f8aa6'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-200, -26); c.lineTo(110, -34); c.lineTo(205, -6); c.lineTo(205, 8); c.lineTo(110, 34); c.lineTo(-200, 26); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#1d3040'; c.fillRect(-160, -58, 150, 26); c.strokeRect(-160, -58, 150, 26); c.fillRect(-120, 32, 170, 22); c.strokeRect(-120, 32, 170, 22); c.fillRect(-214, -18, 16, 36);
      for (i = 0; i < 74; i++) { c.fillStyle = 'rgba(150,235,255,' + (0.35 + 0.5 * Math.abs(Math.sin(t * 0.8 + i * 1.7))) + ')'; c.fillRect(-190 + (i % 37) * 8, i < 37 ? -12 : 8, 4, 4); }
      c.fillStyle = 'rgba(223,250,255,.85)'; c.font = 'bold 15px Courier New'; c.fillText('NUR-01', 120, 5); c.restore();
    } else if (s === 2) {   // AXIOM gözü ve robotlar
      var ko = Math.min(1, t / 2.5); g = c.createRadialGradient(W / 2, H * 0.25, 4, W / 2, H * 0.25, H * 0.75); g.addColorStop(0, 'rgba(255,40,50,' + 0.42 * ko + ')'); g.addColorStop(1, 'rgba(60,0,8,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.save(); c.translate(W / 2, H * 0.25); for (i = 0; i < 4; i++) { c.save(); c.rotate(t * (i % 2 ? -0.35 : 0.25) * (1 + i * 0.3)); c.strokeStyle = 'rgba(255,' + (70 + i * 20) + ',80,' + (0.8 - i * 0.15) * ko + ')'; c.lineWidth = 3 - i * 0.5; c.setLineDash([26 + i * 14, 12 + i * 6]); c.beginPath(); c.arc(0, 0, 34 + i * 18, 0, 7); c.stroke(); c.restore(); }
      c.fillStyle = '#ff5a62'; c.shadowColor = '#ff2a35'; c.shadowBlur = 24; c.beginPath(); c.ellipse(Math.sin(t * 1.1) * 7, 0, 9, 20 * ko, 0, 0, 7); c.fill(); c.shadowBlur = 0; c.restore();
      for (i = 0; i < 5; i++) { x = W * (0.12 + i * 0.19); y = H * 0.47 + Math.sin(t * 2 + i) * 3; var gz = Math.max(0, Math.min(1, t - 1.6 - i * 0.45)); g = c.createLinearGradient(x, y, x, y + 90); g.addColorStop(0, 'rgba(255,60,60,' + 0.35 * gz + ')'); g.addColorStop(1, 'rgba(255,60,60,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x - 34, y + 90); c.lineTo(x + 34, y + 90); c.lineTo(x + 4, y); c.fill(); c.fillStyle = '#1a2028'; c.strokeStyle = '#4c5966'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x, y - 6, 26, 13, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,70,70,' + gz + ')'; c.beginPath(); c.arc(x, y - 4, 4.5, 0, 7); c.fill(); }
    } else {   // uyku kapsülleri; ortadaki açılıyor
      g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#03101a'); g.addColorStop(1, '#06202c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      var ac = s === 4 ? 1 : Math.max(0, Math.min(1, (t - 1.2) / 2.2));
      for (var sr = 0; sr < 2; sr++) for (i = -4; i <= 4; i++) { var b = sr ? 1 : 0.62, sen = sr && i === 0; x = W / 2 + i * 118 * b * H / 450; y = H * (sr ? 0.36 : 0.25); var w = 62 * b * H / 450, h = 138 * b * H / 450; c.globalAlpha = sr ? 1 : 0.45; c.fillStyle = '#0a1a24'; c.strokeStyle = sen ? '#aef6ff' : '#2f5a6c'; c.lineWidth = sen ? 2.5 : 1.3; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, w / 2); c.fill(); c.stroke();
        var is = sen ? 0.5 + ac * 0.5 : 0.22 + 0.1 * Math.sin(t + i * 2 + sr); g = c.createLinearGradient(x, y - h / 2, x, y + h / 2); g.addColorStop(0, 'rgba(90,225,255,' + is + ')'); g.addColorStop(1, 'rgba(40,110,170,' + is * 0.5 + ')'); c.fillStyle = g; c.beginPath(); c.roundRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, w / 2 - 6); c.fill();
        c.fillStyle = 'rgba(4,14,22,.75)'; c.beginPath(); c.arc(x, y - h * 0.22, w * 0.15, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - w * 0.2, y - h * 0.1, w * 0.4, h * 0.42, w * 0.15); c.fill();
        if (sen && ac > 0) { c.fillStyle = 'rgba(210,250,255,' + 0.16 * ac + ')'; for (var q = 0; q < 14; q++) { c.beginPath(); c.arc(x + (rnd(q) - 0.5) * 190 * ac, y + h / 2 + rnd(q + 20) * 26, 16 + rnd(q + 40) * 26 * ac, 0, 7); c.fill(); } } }
      c.globalAlpha = 1;
      if (s === 4) { c.fillStyle = 'rgba(2,8,14,.62)'; c.fillRect(0, 0, W, H); c.strokeStyle = '#7dffc0'; c.lineWidth = 2.5; c.beginPath(); for (x = 0; x <= 420; x += 4) { var yy = H * 0.33 + Math.sin(x * 0.09 + t * 7) * Math.sin(x * 0.0075) * 34 * (0.4 + 0.6 * Math.abs(Math.sin(t * 2.3 + x * 0.02))); if (x) c.lineTo(W / 2 - 210 + x, yy); else c.moveTo(W / 2 - 210, yy); } c.stroke(); c.fillStyle = '#7dffc0'; c.font = 'bold 15px Courier New'; c.textAlign = 'center'; c.fillText(d('ELİF // TELSİZ', 'ELIF // RADIO'), W / 2, H * 0.13); c.textAlign = 'left'; }
    }
  }
  function girisDongu(ts) {
    if (!grs.classList.contains('on')) return; requestAnimationFrame(girisDongu);
    var dt = Math.min(0.05, (ts - gson) / 1000 || 0); gson = ts; gt += dt;
    ciz(gc.getContext('2d'), gc.width, gc.height, gsah, gt);
    var m = sahneler()[gsah], y = grs.querySelector('.gr-y'); gyaz = Math.min(m.length, gyaz + dt * 34); y.textContent = m.slice(0, Math.floor(gyaz));
    if (gyaz >= m.length) { gbek += dt; grs.classList.add('hazir'); } 
  }
  function girisSahne(i) { gsah = i; gt = 0; gyaz = 0; gbek = 0; grs.classList.remove('hazir'); grs.querySelector('.gr-n').innerHTML = sahneler().map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join(''); if (i === 2) ses('radioAxiom'); if (i === 4) ses('radioElif'); }
  function girisBitir() { grs.classList.remove('on'); var f = gcb; gcb = null; if (f) f(); }
  function giris(cb) {
    gcb = cb; grs.innerHTML = '<canvas width="1000" height="' + Math.round(1000 * innerHeight / innerWidth) + '"></canvas><button type="button" class="gr-atla">' + d('ATLA', 'SKIP') + ' ››</button><div class="gr-alt"><div class="gr-y"></div><div class="gr-d">' + d('Devam etmek için dokun', 'Tap to continue') + ' ›</div></div><div class="gr-n"></div>';
    gc = grs.querySelector('canvas'); grs.classList.add('on'); girisSahne(0);
    grs.onclick = function (e) { if (e.target.closest('.gr-atla')) return girisBitir(); if (gyaz < sahneler()[gsah].length) { gyaz = 1e4; return; } if (gsah < sahneler().length - 1) girisSahne(gsah + 1); else girisBitir(); };
    gson = performance.now(); requestAnimationFrame(girisDongu);
  }

  // ============ UYANIŞ BÖLÜMÜ ============
  var HARITA = ['0000000000000000000000', '0000000000000000000000', '0000000000111111100000', '0000000000111111100000', '0111110000111111100000', '0111110000118111100000', '0111110000111111101110', '0121117711111111151130', '0111110000111111101110', '0111110000118111100000', '0000000000111111100000', '0000000000001110000000', '0000000000001410000000', '0000000000001110000000', '0000000000000000000000'];
  function haritaVer() {
    var kasa = [], tunel = []; HARITA.forEach(function (r, z) { for (var x = 0; x < r.length; x++) { if (r[x] === '8') kasa.push({ x: x, z: z }); if (r[x] === '7') tunel.push({ x: x, z: z }); } });
    return { num: 1, name: d('NUR-01 — UYKU KATI', 'NUR-01 — SLEEP DECK'), codename: d('UYANIŞ', 'AWAKENING'), story: d('Elif\'i dinle. Acele yok, burada yakalanmak yok.', 'Listen to Elif. No rush: you cannot fail here.'), kind: 'normal', teach: null, plan: LevelGen.planFor(1, 0), detailed: true, custom: true, raw: HARITA.slice(),
      enemies: [{ type: 'seeker', tx: 15, ty: 3, patrol: [{ tx: 15, ty: 3 }, { tx: 15, ty: 9 }] }], crawlTiles: tunel, coverTiles: kasa, terminalCount: 1, chips: [], darkRooms: [], doors: [], keys: [], rooms: [{ x: 1, z: 4, w: 5, h: 6 }, { x: 10, z: 2, w: 7, h: 9 }], width: 22, height: 15, generated: true, requiresCrouch: true };
  }
  // hedef: parlayacak tuş, yer: [x,z] ok işareti, bitti: adım tamam mı, ac: bu adımda gelen tuşlar
  var ADIM = [
    { hedef: 'cubuk', tr: 'Uyandın! Yavaş kalk, uzun uyudun. Parmağını ekranın SOL tarafına koy ve it: yürürsün.', en: 'You are awake! Easy, you slept a long time. Put your finger on the LEFT side of the screen and push to walk.', bitti: function (e) { return e.yol > 2.5; } },
    { hedef: 'kaydir', tr: 'Güzel. Şimdi SAĞ tarafta boş bir yeri parmağınla kaydır: etrafına bakarsın.', en: 'Good. Now swipe an empty spot on the RIGHT side to look around.', bitti: function (e) { return e.don > 1.4; } },
    { hedef: 'egil', yer: [6.5, 7.5], ac: ['egil'], tr: 'Çıkış alçak bir tünelden geçiyor. EĞİL tuşuna dokun, sonra oktaki tünelden geç.', en: 'The way out is a low tunnel. Tap CROUCH, then go through the tunnel at the arrow.', bitti: function () { return player.x > 8.3; } },
    { hedef: 'egil', tr: 'Geçtin! Şimdi EĞİL\'e bir daha dokun, ayağa kalk.', en: 'You made it! Tap CROUCH again to stand up.', bitti: function () { return player.x > 8 && !player.crouching && !player.crouchToggle; } },
    { hedef: 'kos', ac: ['kos'], tr: 'KOŞ tuşuna dokunup biraz koş. Ama yukarıdaki SES çubuğuna bak: çubuk dolunca robotlar seni duyar. Yürürken az, eğilince neredeyse hiç ses çıkmaz.', en: 'Tap RUN and run a little. Watch the SOUND bar at the top: when it fills up, robots hear you. Walking is quiet, crouching almost silent.', bitti: function (e) { return e.kos > 0.7; } },
    { yer: [13.5, 11.2], robot: true, tr: 'Dikkat, bir robot uyandı! Önündeki ışık onun gözü. Işığa girme. Sırtını dönmesini bekle ya da EĞİL\'ip kasaların arkasına saklan, sonra oktaki odaya geç.', en: 'Careful, a robot woke up! The light in front is its eye. Stay out of it. Wait until it turns away, or CROUCH behind the crates, then get to the room at the arrow.', bitti: function () { return player.z > 10.9; } },
    { hedef: 'eylem', yer: [13.5, 12.5], ac: ['eylem'], robot: true, tr: 'İşte jeneratör. Yanına git ve EYLEM tuşuna BASILI TUT, tamir bitene kadar bırakma.', en: 'Here is the generator. Go next to it and HOLD the ACTION button until the repair is done.', bitti: function () { return terminalHacked; } },
    { yer: [20.5, 7.5], robot: true, tr: 'Harika! Fan duruyor, yol açılıyor. Oku takip et, çıkış kapısına git. Robota yakalanma!', en: 'Great! The fan is stopping and the way is open. Follow the arrow to the exit. Do not get caught!', bitti: function () { return false; } }
  ];
  var ogr, ok;
  function adimBasla(i) {
    var a = ADIM[i]; egitim.i = i; egitim.t = 0; egitim.kutla = 0; egitim.yol = egitim.don = egitim.kos = 0; egitim.px = player.x; egitim.pz = player.z; egitim.pf = player.facing;
    (a.ac || []).forEach(function (k) { egitim.tus[k] = 1; });
    ogr.innerHTML = '<div class="og-u"><b>' + d('ELİF // TELSİZ', 'ELIF // RADIO') + '</b><span>' + ADIM.map(function (_, k) { return '<i class="' + (k < i ? 'ok' : k === i ? 'on' : '') + '"></i>'; }).join('') + '</span><button type="button">' + d('EĞİTİMİ GEÇ', 'SKIP TRAINING') + ' ››</button></div><p></p>';
    ogr.querySelector('p').textContent = a[en() ? 'en' : 'tr']; ogr.classList.remove('oldu'); ogr.classList.add('on'); ses('radioElif');
    ogr.querySelector('button').onclick = egitimBitir;
  }
  function egitimBasla() { egitim = { i: -1, tus: { dur: 1, radar: 1 }, yol: 0, don: 0, kos: 0, t: 0 }; window.__egitim = true; }
  function egitimKur() { document.body.classList.add('tel-egitim'); adimBasla(egitim.sonra || 0); egitim.sonra = 0; }
  function egitimKapat() { egitim = null; window.__egitim = false; checkpoint = null; ogr.classList.remove('on'); ok.style.display = 'none'; document.body.classList.remove('tel-egitim'); if (window.__telHedef) __telHedef(null); }
  function egitimBitir() {
    var tek = window.__egitimTek; isPaused = true; ogr.classList.remove('on'); ok.style.display = 'none'; try { playSound('levelDone'); } catch (x) {}
    son.innerHTML = '<div><h2>' + d('HAZIRSIN, ', 'YOU ARE READY, ') + ad().toLocaleUpperCase(en() ? 'en' : 'tr') + '</h2><ul><li>' + d('Robotların <b>ışığına girme</b>, seni görürler.', 'Stay out of the robots\' <b>light</b>, or they see you.') + '</li><li>' + d('<b>Koşma</b>, sesini duyarlar. Eğilince duyulmazsın.', '<b>Running</b> is loud. Crouching is silent.') + '</li><li>' + d('Önce <b>jeneratörü</b> tamir et (sarı), sonra <b>çıkışa</b> git (yeşil).', 'First repair the <b>generator</b> (yellow), then reach the <b>exit</b> (green).') + '</li></ul><p>' + d('Bir tuşu unutursan: DUR → TUŞLAR NE YAPAR?', 'Forgot a button? PAUSE → WHAT DO THE BUTTONS DO?') + '</p><button type="button">' + (tek ? d('ANA MENÜ', 'MAIN MENU') : d('1. BÖLÜME BAŞLA', 'START DECK 1')) + '</button></div>';
    son.classList.add('on');
    son.querySelector('button').onclick = function () { son.classList.remove('on'); egitimKapat(); if (tek) { window.__egitimTek = false; __goMenu(); return; } isPaused = false; cinematicOpen = false; loadLevel(0); };
  }
  var son, v3;
  function okCiz(yer) {
    if (!yer || typeof camera === 'undefined' || !camera) { ok.style.display = 'none'; return; }
    v3 = v3 || new THREE.Vector3(); v3.set(yer[0], 1.1, yer[1]).project(camera); var arka = v3.z > 1, x = (v3.x * 0.5 + 0.5) * innerWidth, y = (-v3.y * 0.5 + 0.5) * innerHeight; if (arka) { x = innerWidth - x; y = innerHeight - 130; }
    x = Math.max(40, Math.min(innerWidth - 40, x)); y = Math.max((ogr.offsetTop + ogr.offsetHeight || 110) + 78, Math.min(innerHeight - 90, y)); ok.style.display = ''; ok.style.transform = 'translate(' + x + 'px,' + (y + Math.sin(performance.now() / 180) * 6) + 'px)';
  }
  var sonT = 0;
  function dongu(ts) {
    requestAnimationFrame(dongu); var dt = Math.min(0.1, (ts - sonT) / 1000 || 0); sonT = ts;
    var oyun = document.body.classList.contains('tel-oyun');
    if (!egitim) { if (kuyruk.length && oyun && !kartAcik && levelElapsed > 4.2) kartGoster(kuyruk.shift()); return; }
    if (!oyun || !level || egitim.i < 0) { ok.style.display = 'none'; return; }
    var a = ADIM[egitim.i], e = egitim; e.t += dt;
    e.yol += Math.min(0.5, Math.hypot(player.x - e.px, player.z - e.pz)); e.px = player.x; e.pz = player.z; e.don += Math.min(0.6, Math.abs(player.facing - e.pf)); e.pf = player.facing; if (player.running) e.kos += dt;
    if (!a.robot) enemies.forEach(function (q) { q.stunned = Math.max(q.stunned || 0, 0.4); });
    okCiz(e.kutla ? null : a.yer); if (window.__telHedef) __telHedef(e.kutla ? null : a.hedef);
    if (e.kutla) { e.kutla -= dt; if (e.kutla <= 0) adimBasla(e.i + 1); return; }
    if (e.t > 0.8 && e.i < ADIM.length - 1 && a.bitti(e)) { e.kutla = 0.9; ogr.classList.add('oldu'); ogr.querySelector('p').textContent = '✓ ' + d('Aferin!', 'Well done!'); ses('chip'); }
  }

  window.__egt = { acik: acik, rehber: rehber, giris: giris, durum: function () { return egitim; }, TUS: TUS,
    tekrar: function () { giris(function () { egitimBasla(); window.__egitimTek = true; currentIdx = 0; if (window.GameExtras) GameExtras.setDifficulty(0); startTheGame(); }); } };

  window.addEventListener('load', function () {
    kart = el('tel-kart'); rhb = el('tel-rehber'); grs = el('tel-giris'); ogr = el('tel-ogret'); ok = el('tel-ok', '<svg viewBox="0 0 24 24"><path d="M12 3v14M5 11l7 8 7-8"/></svg>'); ok.style.display = 'none'; son = el('tel-son');
    var g0 = LevelGen.generate; LevelGen.generate = function (idx) { return egitim && idx === 0 ? haritaVer() : g0.apply(this, arguments); };
    var ll = loadLevel; loadLevel = function (idx) { var r = ll.apply(this, arguments); if (egitim && idx === 0) setTimeout(egitimKur, 60); else if (level) setTimeout(kartBak, 50); return r; };
    var st = startTheGame; startTheGame = function () { var bu = this, ar = arguments; if (!window.__yeniOyun) return st.apply(bu, ar); window.__yeniOyun = false; TUS.forEach(function (t) { ls('tel_kart_' + t.id, null); }); giris(function () { egitimBasla(); st.apply(bu, ar); }); };
    var rp = Story.resetProgress; Story.resetProgress = function () { window.__yeniOyun = true; return rp.apply(this, arguments); };
    var ols = Story.onLevelStart; Story.onLevelStart = function () { if (egitim) return; return ols.apply(this, arguments); };
    var sm = showLevelSummary; showLevelSummary = function () { if (egitim) { if (!son.classList.contains('on')) egitimBitir(); return; } return sm.apply(this, arguments); };
    var cp = showCapture; showCapture = function () {
      if (!egitim) return cp.apply(this, arguments);
      var i = Math.max(5, egitim.i), tamir = terminalHacked, k = document.createElement('div'); k.className = 'tel-flas'; document.body.appendChild(k); setTimeout(function () { k.remove(); }, 900); ses('radioElif');
      alarmReset(); player.x = i >= 7 ? 13.5 : 8.7; player.z = i >= 7 ? 12.8 : 7.5; player.facing = player.faceTarget = i >= 7 ? -1.57 : 0; player.crouchToggle = false; graceUntil = performance.now() + 3500;
      enemies.forEach(function (q) { q.detect = 0; q.stunned = 3; if (q.brain) { q.brain.state = 'patrol'; q.brain._seesPlayer = false; } q.chasing = false; });
      if (i === 6 && !tamir) i = 5; adimBasla(i); ogr.querySelector('p').textContent = d('Seni gördü! Sorun değil, burada denemek serbest. ', 'It saw you! No problem, this is only practice. ') + ADIM[i][en() ? 'en' : 'tr'];
    };
    // Ekstralar: tekrar izle/oyna
    var liste = document.querySelector('#v-extras .mm-list'); if (liste) { var m = document.createElement('div'); m.className = 'mi tel-ozel'; m.innerHTML = '<span class="cur">◈</span><span class="lbl">HİKÂYE VE EĞİTİM</span><span class="cur">◈</span>'; liste.insertBefore(m, liste.firstChild); m.addEventListener('click', function (e) { e.stopPropagation(); __egt.tekrar(); }); }
    // duraklatma menüsü
    var hb = document.getElementById('pause-hb-btn'); if (hb) { var b = document.createElement('button'); b.type = 'button'; b.id = 'pause-tus-btn'; b.className = 'settings-btn'; b.textContent = 'TUŞLAR NE YAPAR?'; hb.parentNode.insertBefore(b, hb); b.addEventListener('click', function (e) { e.stopPropagation(); rehber(false); }); }
    requestAnimationFrame(dongu);
  });
})();
