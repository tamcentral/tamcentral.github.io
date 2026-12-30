/* =====================================================================
   GHOST-WRITER // NUR-01 — Harita Editörü (iskelet)
   Oyuncu kendi güvertesini çizer, doğrular, test eder ve kodla paylaşır.
   Karo kodları oyunla aynı: 0 duvar · 1 zemin · 2 doğuş · 3 çıkış · 4 jeneratör · 5 fan
   7 alçak tünel · 8 kasa · 9 lazer. Düşmanlar: drone (devriye) ve kamera.
   ===================================================================== */
(function () {
  'use strict';
  var W = 26, H = 17, CELL = 26;
  var KEY = 'nur01_editor';
  var TOOLS = [
    { id: 0, n: 'DUVAR', c: '#1a2430' }, { id: 1, n: 'ZEMİN', c: '#3d5466' }, { id: 2, n: 'BAŞLANGIÇ', c: '#00ff88' },
    { id: 3, n: 'ÇIKIŞ', c: '#2bd47a' }, { id: 4, n: 'JENERATÖR', c: '#ffd400' }, { id: 5, n: 'FAN', c: '#ff2b6a' },
    { id: 7, n: 'TÜNEL', c: '#c9a227' }, { id: 8, n: 'KASA', c: '#7d8fa0' }, { id: 9, n: 'LAZER', c: '#ff1133' },
    { id: 'drone', n: 'DRONE', c: '#ff6a3a' }, { id: 'route', n: 'ROTA', c: '#ffcf6a' }, { id: 'camera', n: 'KAMERA', c: '#ff9d2b' }, { id: 'erase', n: 'DRONE SİL', c: '#9fb4c0' }
  ];
  var st = { g: null, en: [], tool: 1, painting: false, el: null, cv: null, msg: null, name: '', undo: [], sel: null };
  function snap() { st.undo.push(JSON.stringify({ g: st.g, en: st.en })); if (st.undo.length > 60) st.undo.shift(); }
  function undo() {
    var u = st.undo.pop(); if (!u) { say('Geri alınacak bir şey yok.'); return; }
    var d = JSON.parse(u); st.g = d.g; st.en = d.en; st.sel = null; save(); draw(); say('Geri alındı.');
  }

  function blank() {
    var g = [];
    for (var z = 0; z < H; z++) { var r = []; for (var x = 0; x < W; x++) r.push(0); g.push(r); }
    return g;
  }
  function inb(x, z) { return x > 0 && z > 0 && x < W - 1 && z < H - 1; }
  function T(s) { return window.I18N ? I18N.t(s) : s; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ raw: st.g.map(function (r) { return r.join(''); }), en: st.en, name: st.name })); } catch (e) {} }
  function load() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && d.raw && d.raw.length === H) { st.g = d.raw.map(function (r) { return r.split('').map(Number); }); st.en = d.en || []; st.name = d.name || ''; return; }
    } catch (e) {}
    st.g = blank(); st.en = [];
    // başlangıç şablonu: küçük bir oda
    for (var z = 2; z < H - 2; z++) for (var x = 2; x < W - 2; x++) st.g[z][x] = 1;
  }

  // ---- doğrulama (oyunun yapay zekâ kurallarıyla aynı) ----
  function bfs(g, sx, sz, pass) {
    var d = {}, q = [[sx, sz]]; d[sx + ',' + sz] = 0;
    while (q.length) {
      var c = q.shift();
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) {
        var nx = c[0] + o[0], nz = c[1] + o[1], k = nx + ',' + nz;
        if (k in d || !g[nz] || g[nz][nx] === undefined || !pass(g[nz][nx])) return;
        d[k] = d[c[0] + ',' + c[1]] + 1; q.push([nx, nz]);
      });
    }
    return d;
  }
  function find(v) { var o = []; st.g.forEach(function (r, z) { r.forEach(function (c, x) { if (c === v) o.push([x, z]); }); }); return o; }
  function validate() {
    var errs = [], sp = find(2), ex = find(3), tm = find(4), fn = find(5);
    if (sp.length !== 1) errs.push('Tam olarak 1 BAŞLANGIÇ olmalı.');
    if (ex.length !== 1) errs.push('Tam olarak 1 ÇIKIŞ olmalı.');
    if (!tm.length) errs.push('En az 1 JENERATÖR gerekli.');
    if (tm.length > 3) errs.push('En fazla 3 jeneratör olabilir.');
    if (!fn.length) errs.push('Çıkışı kapatan en az 1 FAN gerekli.');
    if (sp.length === 1 && ex.length === 1) {
      var s = sp[0], e = ex[0];
      var noFan = bfs(st.g, s[0], s[1], function (v) { return v !== 0 && v !== 5; });
      var all = bfs(st.g, s[0], s[1], function (v) { return v !== 0 && v !== 8; });
      if ((e[0] + ',' + e[1]) in noFan) errs.push('Çıkışa fandan geçmeden ulaşılabiliyor: çıkışı fanla kapat.');
      if (!((e[0] + ',' + e[1]) in all)) errs.push('Çıkışa hiç ulaşılamıyor.');
      var nfStand = bfs(st.g, s[0], s[1], function (v) { return v !== 0 && v !== 5 && v !== 8; });
      tm.forEach(function (t) { if (!((t[0] + ',' + t[1]) in nfStand) && errs.indexOf('Bir jeneratöre ulaşılamıyor.') < 0) errs.push('Bir jeneratöre ulaşılamıyor.'); });
      st.en.forEach(function (en) {
        var v = st.g[en.z][en.x];
        if (en.type !== 'camera' && [1, 4, 6, 9].indexOf(v) < 0) errs.push('Bir drone yürünemez karoda.');
        if (Math.abs(en.x - s[0]) + Math.abs(en.z - s[1]) < 5) errs.push('Bir düşman başlangıca çok yakın (en az 5 karo).');
        if (en.route && en.route.length) {
          var reach = bfs(st.g, en.x, en.z, function (v) { return [1, 2, 3, 4, 6, 9].indexOf(v) >= 0; });
          if (en.route.some(function (p) { return !((p[0] + ',' + p[1]) in reach); }) && errs.indexOf('Bir drone rotası yürünemeyen bir yerden geçiyor.') < 0) errs.push('Bir drone rotası yürünemeyen bir yerden geçiyor.');
        }
      });
    }
    if (!st.en.some(function (e) { return e.type !== 'camera'; })) errs.push('En az 1 DRONE koy.');
    return errs;
  }
  // drone devriyesi: bulunduğu yerden en uzun düz yol (yatay ya da dikey)
  function autoPatrol(x, z) {
    var best = null;
    [[1, 0], [0, 1]].forEach(function (o) {
      var a = 0, b = 0, ok = function (v) { return [1, 4, 6].indexOf(v) >= 0; };
      while (ok(st.g[z - o[1] * (a + 1)] && st.g[z - o[1] * (a + 1)][x - o[0] * (a + 1)]) && a < 8) a++;
      while (ok(st.g[z + o[1] * (b + 1)] && st.g[z + o[1] * (b + 1)][x + o[0] * (b + 1)]) && b < 8) b++;
      if (!best || a + b > best.len) best = { len: a + b, p: [{ tx: x - o[0] * a, ty: z - o[1] * a }, { tx: x + o[0] * b, ty: z + o[1] * b }] };
    });
    return [{ tx: x, ty: z }].concat(best && best.len > 0 ? best.p : []);
  }
  function toMap() {
    var en = st.en.map(function (e) {
      if (e.type === 'camera') {
        var face = 0, D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (var q = 0; q < 4; q++) if (st.g[e.z + D4[q][1]] && st.g[e.z + D4[q][1]][e.x + D4[q][0]] === 0) { face = Math.atan2(-D4[q][0], -D4[q][1]); break; }
        return { type: 'camera', tx: e.x, ty: e.z, patrol: [], face: face };
      }
      var patrol = e.route && e.route.length ? [{ tx: e.x, ty: e.z }].concat(e.route.map(function (p) { return { tx: p[0], ty: p[1] }; })) : autoPatrol(e.x, e.z);
      return { type: 'seeker', tx: e.x, ty: e.z, patrol: patrol };
    });
    return { raw: st.g.map(function (r) { return r.join(''); }), enemies: en, name: (st.name || 'ÖZEL HARİTA').slice(0, 28) };
  }
  // paylaşım kodu: GW1:<base64(json)>
  function exportCode() {
    var j = JSON.stringify({ n: st.name, r: st.g.map(function (r) { return r.join(''); }), e: st.en.map(function (e) { return [e.x, e.z, e.type === 'camera' ? 1 : 0, e.route || []]; }) });
    return 'GW2:' + btoa(unescape(encodeURIComponent(j)));
  }
  function importCode(code) {
    try {
      code = String(code || '').trim();
      if (code.indexOf('GW1:') !== 0 && code.indexOf('GW2:') !== 0) return false;
      var d = JSON.parse(decodeURIComponent(escape(atob(code.slice(4)))));
      if (!d.r || d.r.length !== H || d.r[0].length !== W) return false;
      st.g = d.r.map(function (r) { return r.split('').map(function (c) { var v = Number(c); return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].indexOf(v) >= 0 ? v : 0; }); });
      for (var z = 0; z < H; z++) for (var x = 0; x < W; x++) if (!inb(x, z)) st.g[z][x] = 0;
      snap();
      st.en = (d.e || []).slice(0, 20).map(function (a) {
        var r = Array.isArray(a[3]) ? a[3].slice(0, 6).filter(function (p) { return Array.isArray(p) && inb(p[0] | 0, p[1] | 0); }).map(function (p) { return [p[0] | 0, p[1] | 0]; }) : [];
        return { x: a[0] | 0, z: a[1] | 0, type: a[2] ? 'camera' : 'drone', route: r };
      }).filter(function (e) { return inb(e.x, e.z); });
      st.name = String(d.n || '').slice(0, 28); if (st.nameEl) st.nameEl.value = st.name;
      save(); draw(); return true;
    } catch (e) { return false; }
  }

  // ---- arayüz ----
  function build() {
    if (st.el) return;
    var css = document.createElement('style');
    css.textContent = [
      '#map-editor{position:fixed;inset:0;z-index:3000000;background:rgba(2,6,12,.96);display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-family:"Courier New",monospace;color:#cfefff}',
      '#map-editor.on{display:flex}',
      '#map-editor h2{margin:0;font:600 22px Cinzel,serif;letter-spacing:.25em;color:#eafcff}',
      '#map-editor .me-row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:900px}',
      '#map-editor button{font:bold 11px "Courier New",monospace;letter-spacing:.12em;padding:6px 10px;background:rgba(0,20,30,.8);color:#cfefff;border:1px solid rgba(0,225,255,.35);border-radius:3px;cursor:pointer}',
      '#map-editor button:hover{border-color:#00e1ff;box-shadow:0 0 8px rgba(0,225,255,.4)}',
      '#map-editor button.on{background:rgba(0,225,255,.18);border-color:#00e1ff;color:#fff}',
      '#map-editor button i{display:inline-block;width:10px;height:10px;margin-right:6px;vertical-align:-1px;border-radius:2px}',
      '#map-editor canvas{border:1px solid rgba(0,225,255,.4);cursor:crosshair;image-rendering:pixelated}',
      '#map-editor .me-msg{min-height:3.2em;max-width:720px;font-size:12px;text-align:center;color:#9fb4c0;white-space:pre-line}',
      '#map-editor .me-msg.ok{color:#00ff88}#map-editor .me-msg.bad{color:#ff6a7a}',
      '#map-editor textarea{width:640px;height:54px;background:#020a12;color:#bff6ff;border:1px solid rgba(0,225,255,.35);font:11px "Courier New",monospace;display:none}',
      '#map-editor .me-help{font-size:10.5px;color:#6f8796;letter-spacing:.08em}',
      '#map-editor .me-name{width:260px;text-align:center;background:#020a12;color:#eafcff;border:1px solid rgba(0,225,255,.35);font:bold 13px "Courier New",monospace;letter-spacing:.2em;padding:5px;text-transform:uppercase}'
    ].join('\n');
    document.head.appendChild(css);
    var el = document.createElement('div'); el.id = 'map-editor';
    el.innerHTML = '<h2>HARİTA EDİTÖRÜ</h2><div class="me-row"><input class="me-name" maxlength="28" placeholder="HARİTA ADI" spellcheck="false"></div><div class="me-row me-tools"></div><canvas width="' + W * CELL + '" height="' + H * CELL + '"></canvas>' +
      '<div class="me-help">Sol tık: çiz (basılı tutup sürükle) · Sağ tık: duvar · ROTA: önce drona, sonra gideceği noktalara tıkla (en çok 6) · Ctrl+Z: geri al</div>' +
      '<div class="me-row"><button data-a="undo">↶ GERİ AL</button><button data-a="check">DOĞRULA</button><button data-a="test">▶ TEST ET</button><button data-a="export">KOD AL</button><button data-a="import">KOD YÜKLE</button><button data-a="clear">TEMİZLE</button><button data-a="close">KAPAT</button></div>' +
      '<textarea spellcheck="false" placeholder="GW1:..."></textarea><div class="me-msg"></div>';
    document.body.appendChild(el);
    st.el = el; st.cv = el.querySelector('canvas'); st.msg = el.querySelector('.me-msg'); st.ta = el.querySelector('textarea');
    st.nameEl = el.querySelector('.me-name');
    st.nameEl.addEventListener('input', function () { st.name = st.nameEl.value.toUpperCase().slice(0, 28); save(); });
    st.nameEl.addEventListener('keydown', function (e) { e.stopPropagation(); });
    var tools = el.querySelector('.me-tools');
    TOOLS.forEach(function (t) {
      var b = document.createElement('button'); b.dataset.t = String(t.id);
      b.innerHTML = '<i style="background:' + t.c + '"></i>' + t.n;
      b.addEventListener('click', function () { st.tool = typeof t.id === 'number' ? t.id : t.id; paintTools(); });
      tools.appendChild(b);
    });
    el.querySelectorAll('[data-a]').forEach(function (b) { b.addEventListener('click', function () { act(b.dataset.a); }); });
    st.cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    st.cv.addEventListener('mousedown', function (e) { snap(); st.painting = e.button === 2 ? 'wall' : true; paintAt(e); });
    window.addEventListener('mouseup', function () { if (st.painting) { st.painting = false; save(); } });
    st.cv.addEventListener('mousemove', function (e) { if (st.painting) paintAt(e); });
    window.addEventListener('keydown', function (e) {
      if (!st.el.classList.contains('on')) return;
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); close(); }
      else if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z') && e.target !== st.ta) { e.preventDefault(); e.stopPropagation(); undo(); }
    }, true);
  }
  function paintTools() { st.el.querySelectorAll('.me-tools button').forEach(function (b) { b.classList.toggle('on', b.dataset.t === String(st.tool)); }); }
  function paintAt(e) {
    var r = st.cv.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) / r.width * W), z = Math.floor((e.clientY - r.top) / r.height * H);
    if (!inb(x, z)) return;
    var tool = st.painting === 'wall' ? 0 : st.tool;
    if (tool === 'route') {
      if (e.type === 'mousemove') return;
      var hit = st.en.filter(function (o) { return o.x === x && o.z === z && o.type !== 'camera'; })[0];
      if (hit) { if (st.sel === hit) { hit.route = []; say('Rota silindi. Drone yine kendi yolunu bulacak.'); } else { st.sel = hit; say('Drone seçildi. Gideceği noktalara tıkla (en çok 6).'); } }
      else if (st.sel) {
        st.sel.route = st.sel.route || [];
        if (st.sel.route.length < 6 && [1, 2, 3, 4, 6, 9].indexOf(st.g[z][x]) >= 0) st.sel.route.push([x, z]);
        else say(st.sel.route.length >= 6 ? 'En fazla 6 rota noktası.' : 'Rota noktası yürünebilir bir karoda olmalı.');
      } else say('Önce bir drona tıkla.');
      draw(); return;
    }
    if (tool === 'drone' || tool === 'camera') {
      if (e.type === 'mousemove') return;
      st.en = st.en.filter(function (o) { return !(o.x === x && o.z === z); });
      if (st.en.length < 20) st.en.push({ x: x, z: z, type: tool });
    } else if (tool === 'erase') {
      st.en = st.en.filter(function (o) { return !(o.x === x && o.z === z); });
    } else {
      if (tool === 2 || tool === 3) find(tool).forEach(function (p) { st.g[p[1]][p[0]] = 1; });   // tek başlangıç / tek çıkış
      st.g[z][x] = tool;
      if (tool === 0) st.en = st.en.filter(function (o) { return !(o.x === x && o.z === z); });
    }
    draw();
  }
  function draw() {
    var c = st.cv.getContext('2d');
    var col = {}; TOOLS.forEach(function (t) { col[t.id] = t.c; }); col[6] = col[1];
    for (var z = 0; z < H; z++) for (var x = 0; x < W; x++) {
      c.fillStyle = col[st.g[z][x]] || '#000'; c.fillRect(x * CELL, z * CELL, CELL, CELL);
      c.strokeStyle = 'rgba(255,255,255,0.05)'; c.strokeRect(x * CELL + 0.5, z * CELL + 0.5, CELL - 1, CELL - 1);
      var v = st.g[z][x], lbl = { 2: 'S', 3: 'E', 4: 'J', 5: 'F', 7: '≡', 8: '▣', 9: '┃' }[v];
      if (lbl) { c.fillStyle = v === 2 || v === 3 || v === 4 ? '#03110a' : '#eafcff'; c.font = 'bold 13px Courier New'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lbl, x * CELL + CELL / 2, z * CELL + CELL / 2 + 1); }
    }
    st.en.forEach(function (e) {
      c.fillStyle = e.type === 'camera' ? '#ff9d2b' : '#ff6a3a';
      c.beginPath();
      if (e.type === 'camera') c.rect(e.x * CELL + 6, e.z * CELL + 6, CELL - 12, CELL - 12); else c.arc(e.x * CELL + CELL / 2, e.z * CELL + CELL / 2, CELL * 0.32, 0, Math.PI * 2);
      c.fill();
      if (e.type !== 'camera') {   // devriye önizlemesi: elle çizilmiş rota (sarı) ya da otomatik yol (turuncu)
        if (e.route && e.route.length) {
          c.strokeStyle = '#ffcf6a'; c.lineWidth = 2; c.setLineDash([5, 3]); c.beginPath(); c.moveTo(e.x * CELL + CELL / 2, e.z * CELL + CELL / 2);
          e.route.forEach(function (p) { c.lineTo(p[0] * CELL + CELL / 2, p[1] * CELL + CELL / 2); }); c.lineTo(e.x * CELL + CELL / 2, e.z * CELL + CELL / 2); c.stroke(); c.setLineDash([]);
          e.route.forEach(function (p, i) { c.fillStyle = '#ffcf6a'; c.font = 'bold 10px Courier New'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), p[0] * CELL + CELL / 2, p[1] * CELL + CELL / 2); });
          c.lineWidth = 1;
        } else {
          var p = autoPatrol(e.x, e.z); if (p.length > 2) { c.strokeStyle = 'rgba(255,106,58,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(p[1].tx * CELL + CELL / 2, p[1].ty * CELL + CELL / 2); c.lineTo(p[2].tx * CELL + CELL / 2, p[2].ty * CELL + CELL / 2); c.stroke(); c.lineWidth = 1; }
        }
        if (st.sel === e) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(e.x * CELL + 2, e.z * CELL + 2, CELL - 4, CELL - 4); c.lineWidth = 1; }
      }
    });
  }
  function say(text, cls) { st.msg.className = 'me-msg' + (cls ? ' ' + cls : ''); st.msg.textContent = String(text).split('\n').map(T).join('\n'); }
  function act(a) {
    if (a === 'undo') { undo(); return; }
    if (a === 'check') { var er = validate(); say(er.length ? er.join('\n') : 'Harita geçerli! ▶ TEST ET ile oynayabilirsin.', er.length ? 'bad' : 'ok'); }
    else if (a === 'test') {
      var er2 = validate();
      if (er2.length) { say(er2.join('\n'), 'bad'); return; }
      save();
      try { localStorage.setItem('nur01_editor_test', JSON.stringify(toMap())); } catch (e) {}
      close();
      if (window.__startCustomMap) window.__startCustomMap(toMap());
    }
    else if (a === 'export') { st.ta.style.display = 'block'; st.ta.value = exportCode(); st.ta.select(); try { document.execCommand('copy'); } catch (e) {} say('Kod kopyalandı. Arkadaşına gönder, o da KOD YÜKLE ile açsın.', 'ok'); }
    else if (a === 'import') {
      var val = st.ta.style.display === 'block' ? st.ta.value.trim() : '';
      if (!val || val === exportCode()) { st.ta.style.display = 'block'; st.ta.value = ''; st.ta.focus(); say('Kodu kutuya yapıştır, sonra tekrar KOD YÜKLE\'ye bas.'); return; }
      var ok = importCode(val);
      say(ok ? 'Harita yüklendi!' : 'Kod geçersiz.', ok ? 'ok' : 'bad');
    }
    else if (a === 'clear') { snap(); st.g = blank(); st.en = []; save(); draw(); say('Temizlendi. Zemin çizerek başla.'); }
    else if (a === 'close') close();
  }
  function open() {
    build(); if (!st.g) load();
    st.el.classList.add('on'); paintTools(); draw(); st.nameEl.value = st.name || ''; say('Bir araç seç ve haritanı çiz. Doğuş, çıkış, en az bir jeneratör, çıkışı kapatan fan ve en az bir drone gerekli.');
    if (window.I18N && I18N.lang === 'en') st.nameEl.placeholder = T('HARİTA ADI');
    if (window.I18N && I18N.lang === 'en') st.el.querySelectorAll('button,h2,.me-help').forEach(function (b) { b.childNodes.forEach(function (n) { if (n.nodeType === 3) n.textContent = I18N.t(n.textContent); }); });
  }
  function close() { if (st.el) st.el.classList.remove('on'); }
  window.MapEditor = { open: open, close: close, exportCode: function () { if (!st.g) load(); return exportCode(); }, importCode: function (c) { build(); if (!st.g) load(); return importCode(c); }, validate: function () { if (!st.g) load(); return validate(); }, _st: st };
})();
