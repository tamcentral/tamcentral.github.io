/* =====================================================================
   GHOST-WRITER // NUR-01 — Ses motoru (GameAudio)
   ---------------------------------------------------------------------
   Tüm efektler ve müzik Web Audio ile KODLA üretilir: dosya yok,
   lisans derdi yok, oyun klasörü küçük kalır.

   Ses yolları:  efektler ─┐
                 müzik   ──┼─► ana ses ─► kompresör ─► hoparlör
                 ortam   ──┘        ▲
                 yankı (reverb) ────┘

   Müzik uyarlanabilir: oyun "gerilim" değeri (0..1) gönderir,
     0.0–0.3  sakin gizlilik: pad + seyrek çan notaları
     0.3–0.6  şüphe: bas nabzı + hi-hat
     0.6–1.0  kovalamaca: davul + arpej
   Ana menüde ayrı, daha yavaş bir tema çalar.
   ===================================================================== */
(function () {
  'use strict';

  var A = {
    ctx: null, ready: false,
    vol: { master: 1, music: 0.7, sfx: 0.9 },
    mode: 'off',          // 'off' | 'menu' | 'game'
    intensity: 0, target: 0,
    paused: false,
    step: 0, nextT: 0, timer: null,
    chordIdx: -1, padVoices: [],
    zone: 0, surf: 'metal', zoneSurf: 'metal', ambT: 6
  };

  // ------------------------------------------------------------------
  // Kurulum
  // ------------------------------------------------------------------
  function makeImpulse(ctx, seconds, decay) {
    var len = Math.floor(ctx.sampleRate * seconds), buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function init(ctx) {
    if (A.ready || !ctx) return !!A.ready;
    try {
      A.ctx = ctx;
      A.comp = ctx.createDynamicsCompressor();
      A.comp.threshold.value = -16; A.comp.knee.value = 10; A.comp.ratio.value = 4;
      A.comp.attack.value = 0.004; A.comp.release.value = 0.2;
      A.comp.connect(ctx.destination);
      // 35 Hz altını kes: dizüstü hoparlörler zaten veremez, sadece çamurlaşır
      A.hp = ctx.createBiquadFilter(); A.hp.type = 'highpass'; A.hp.frequency.value = 35; A.hp.connect(A.comp);
      A.master = ctx.createGain(); A.master.connect(A.hp);
      A.music = ctx.createGain(); A.music.connect(A.master);
      A.sfx = ctx.createGain(); A.sfx.connect(A.master);
      A.amb = ctx.createGain(); A.amb.connect(A.master);
      A.musicDuck = ctx.createGain(); A.musicDuck.connect(A.music);   // duraklatınca kısılır

      A.reverb = ctx.createConvolver(); A.reverb.buffer = makeImpulse(ctx, 2.6, 2.4);
      A.revOut = ctx.createGain(); A.revOut.gain.value = 0.55;
      A.reverb.connect(A.revOut); A.revOut.connect(A.master);
      A.musRev = ctx.createGain(); A.musRev.gain.value = 1; A.musRev.connect(A.reverb);
      A.sfxRev = ctx.createGain(); A.sfxRev.gain.value = 1; A.sfxRev.connect(A.reverb);

      // Müzik için eko (arpej ve çanlar)
      A.delay = ctx.createDelay(1.5); A.delay.delayTime.value = 60 / 92 * 0.75;
      var fb = ctx.createGain(); fb.gain.value = 0.36;
      var dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2600;
      A.delay.connect(dlp); dlp.connect(fb); fb.connect(A.delay);
      A.delayOut = ctx.createGain(); A.delayOut.gain.value = 0.5;
      dlp.connect(A.delayOut); A.delayOut.connect(A.musicDuck);

      // Paylaşılan gürültü tamponu
      var nlen = ctx.sampleRate, nb = ctx.createBuffer(1, nlen, ctx.sampleRate), nd = nb.getChannelData(0);
      for (var i = 0; i < nlen; i++) nd[i] = Math.random() * 2 - 1;
      A.noise = nb;

      A.ready = true;
      applyVol(true);
      A.timer = setInterval(schedule, 50);
    } catch (e) {
      console.warn('[GameAudio] başlatılamadı:', e);
      A.ready = false;
    }
    return A.ready;
  }

  function applyVol(instant) {
    if (!A.ready) return;
    var t = A.ctx.currentTime, tc = instant ? 0.001 : 0.15;
    A.master.gain.setTargetAtTime(A.vol.master, t, tc);
    A.music.gain.setTargetAtTime(A.vol.music * 0.8, t, tc);
    A.sfx.gain.setTargetAtTime(A.vol.sfx, t, tc);
    A.amb.gain.setTargetAtTime(A.vol.sfx * 0.9, t, tc);
    A.musicDuck.gain.setTargetAtTime(A.paused ? 0.35 : 1, t, 0.3);
  }

  // ------------------------------------------------------------------
  // Yapı taşları
  // ------------------------------------------------------------------
  function env(g, t, a, peak, dur, endLevel) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.exponentialRampToValueAtTime(endLevel || 0.0001, t + dur);
  }
  function panNode(pan, dest) {
    if (!pan || !A.ctx.createStereoPanner) return dest;
    var p = A.ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); p.connect(dest); return p;
  }
  // Ton: freq → to (kayma), dalga türü, süre, seviye
  function tone(o) {
    var ctx = A.ctx, t = o.t || ctx.currentTime;
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || o.dur));
    if (o.detune) osc.detune.value = o.detune;
    var out = g;
    if (o.lp) { var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; f.Q.value = o.q || 0.7; g.connect(f); out = f; }
    env(g, t, o.a || 0.005, o.g, o.dur);
    var dest = panNode(o.pan, o.dest || A.sfx);
    out.connect(dest);
    if (o.rev) { var s = ctx.createGain(); s.gain.value = o.rev; out.connect(s); s.connect(o.revBus || A.sfxRev); }
    osc.connect(g); osc.start(t); osc.stop(t + o.dur + 0.05);
    return osc;
  }
  // Gürültü patlaması (filtreli)
  function noise(o) {
    var ctx = A.ctx, t = o.t || ctx.currentTime;
    var src = ctx.createBufferSource(); src.buffer = A.noise;
    src.playbackRate.value = o.rate || 1;
    var f = ctx.createBiquadFilter(); f.type = o.ft || 'bandpass'; f.frequency.setValueAtTime(o.f || 1000, t); f.Q.value = o.q || 1;
    if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
    var g = ctx.createGain(); env(g, t, o.a || 0.002, o.g, o.dur);
    src.connect(f); f.connect(g);
    g.connect(panNode(o.pan, o.dest || A.sfx));
    if (o.rev) { var s = ctx.createGain(); s.gain.value = o.rev; g.connect(s); s.connect(o.revBus || A.sfxRev); }
    src.start(t, Math.random() * 0.5); src.stop(t + o.dur + 0.05);
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // ------------------------------------------------------------------
  // EFEKTLER
  // ------------------------------------------------------------------
  // Zemine göre adım: buz, ızgara, toprak, ıslak, yapışkan, kablo kanalı
  function surfStep(o, k) {
    var p = (o && o.pan) || 0, v = rnd(0.85, 1.12) * k, s = A.surf;
    if (s === 'buz') { noise({ f: rnd(3800, 5200), q: 0.9, g: 0.075 * v, dur: 0.09, pan: p, to: 2400 }); noise({ f: rnd(900, 1200), q: 1, g: 0.05 * v, dur: 0.05, pan: p }); tone({ f: 88, to: 46, g: 0.1 * v, dur: 0.08, pan: p }); }
    else if (s === 'toprak') { noise({ f: rnd(420, 620), q: 0.6, g: 0.12 * v, dur: 0.1, pan: p }); noise({ f: rnd(2300, 3000), q: 0.8, g: 0.018 * v, dur: 0.07, pan: p }); }
    else if (s === 'islak') { noise({ f: rnd(1100, 1500), q: 1.2, g: 0.085 * v, dur: 0.1, pan: p, to: 500 }); tone({ f: rnd(420, 560), to: 180, g: 0.022 * v, dur: 0.07, pan: p }); tone({ f: 92, to: 46, g: 0.1 * v, dur: 0.08, pan: p }); }
    else if (s === 'yapiskan') { noise({ f: rnd(500, 700), q: 2.2, g: 0.1 * v, dur: 0.12, pan: p, to: 1300 }); tone({ f: rnd(140, 180), to: 70, g: 0.08 * v, dur: 0.12, pan: p }); }
    else if (s === 'kanal') { noise({ f: rnd(700, 950), q: 3, g: 0.12 * v, dur: 0.1, pan: p, rev: 0.7 }); tone({ f: rnd(150, 180), to: 90, type: 'triangle', g: 0.1 * v, dur: 0.18, pan: p, rev: 0.9 }); }
    else { noise({ f: rnd(2300, 3100), q: 2.6, g: 0.09 * v, dur: 0.07, pan: p }); tone({ f: rnd(780, 980), type: 'triangle', g: 0.022 * v, dur: 0.14, pan: p, rev: 0.7 }); tone({ f: 104, to: 50, g: 0.11 * v, dur: 0.09, pan: p }); }   // ızgara
  }
  var SFX = {
    // Robotların kendi sesi: türe göre servo, ağır basış, tarama tınısı, palet
    robot: function (o) {
      var p = o.pan || 0, g = Math.min(1, o.g || 0), t = A.ctx.currentTime, hot = o.hot ? 1.25 : 1;
      if (g < 0.02) return;
      if (o.kind === 'sentinel') { tone({ f: 64 * hot, to: 38, g: 0.17 * g, dur: 0.16, pan: p }); noise({ f: 480, q: 0.8, g: 0.07 * g, dur: 0.12, pan: p }); tone({ t: t + 0.12, f: 180 * hot, to: 120, type: 'sawtooth', lp: 700, g: 0.03 * g, dur: 0.22, pan: p }); }
      else if (o.kind === 'dinleyici') { tone({ f: 620 * hot, to: 940 * hot, g: 0.022 * g, dur: 0.5, a: 0.12, pan: p, rev: 0.9 }); noise({ f: 5200, q: 5, g: 0.018 * g, dur: 0.35, a: 0.08, pan: p }); }
      else if (o.kind === 'mayinci') { for (var i = 0; i < 5; i++) noise({ t: t + i * 0.055, f: 1300 + (i % 2) * 300, q: 4, g: 0.05 * g, dur: 0.03, pan: p }); tone({ f: 96 * hot, type: 'sawtooth', lp: 420, g: 0.05 * g, dur: 0.34, a: 0.03, pan: p }); }
      else { tone({ f: 330 * hot, to: 470 * hot, type: 'square', lp: 1500, g: 0.018 * g, dur: 0.12, pan: p }); noise({ t: t + 0.09, f: 1700, q: 2, g: 0.045 * g, dur: 0.04, pan: p }); noise({ t: t + 0.3, f: 1450, q: 2, g: 0.04 * g, dur: 0.04, pan: p }); }
    },
    fanBreak: function () {
      var t = A.ctx.currentTime;
      noise({ f: 2400, q: 0.7, g: 0.4, dur: 0.35, to: 400, rev: 0.8 }); tone({ f: 210, to: 38, type: 'sawtooth', lp: 1400, g: 0.28, dur: 0.9, rev: 0.6 });
      for (var i = 0; i < 6; i++) { noise({ t: t + 0.12 + i * 0.09 + Math.random() * 0.03, f: rnd(1500, 3800), q: 6, g: 0.16 / (1 + i * 0.4), dur: 0.12, rev: 0.7 }); tone({ t: t + 0.1 + i * 0.1, f: rnd(420, 900), to: 200, type: 'triangle', g: 0.06, dur: 0.2, rev: 0.6 }); }
    },
    // Ayak sesleri: metal güverte. Her adım biraz farklı (insan kulağı tekrarı hemen fark eder)
    step: function (o) {
      if (A.surf !== 'metal') return surfStep(o, 1);
      var p = (o && o.pan) || 0, v = rnd(0.85, 1.1);
      noise({ f: rnd(1500, 2100), q: 1.4, g: 0.11 * v, dur: 0.06, pan: p });
      tone({ f: rnd(95, 120), to: 48, type: 'sine', g: 0.14 * v, dur: 0.09, pan: p });
      tone({ f: rnd(1900, 2600), type: 'triangle', g: 0.012, dur: 0.12, pan: p, rev: 0.6 });   // metal çınlaması
    },
    stepSoft: function (o) {
      if (A.surf !== 'metal') return surfStep(o, 0.38);
      var p = (o && o.pan) || 0;
      noise({ f: rnd(700, 900), q: 0.8, g: 0.035, dur: 0.07, pan: p });
      tone({ f: 80, to: 45, g: 0.06, dur: 0.07, pan: p });
    },
    stepRun: function (o) {
      if (A.surf !== 'metal') return surfStep(o, 1.5);
      var p = (o && o.pan) || 0, v = rnd(0.9, 1.1);
      noise({ f: rnd(1800, 2500), q: 1.2, g: 0.17 * v, dur: 0.07, pan: p, rev: 0.25 });
      tone({ f: rnd(110, 135), to: 50, type: 'sine', g: 0.2 * v, dur: 0.1, pan: p });
      tone({ f: rnd(2200, 3000), type: 'triangle', g: 0.02, dur: 0.16, pan: p, rev: 0.8 });
    },
    // Terminal tamiri: kısa elektronik tıkırtı (ilerleme yükseldikçe ton yükselir)
    hack: function (o) {
      var k = (o && o.progress) || 0, f = 900 + k * 700;
      tone({ f: f, type: 'square', g: 0.05, dur: 0.05, lp: 3000 });
      tone({ t: A.ctx.currentTime + 0.05, f: f * 1.5, type: 'square', g: 0.035, dur: 0.05, lp: 3000 });
    },
    hackDone: function () {
      var t = A.ctx.currentTime;
      [0, 4, 7, 12].forEach(function (s, i) {
        tone({ t: t + i * 0.07, f: 523.25 * Math.pow(2, s / 12), type: 'triangle', g: 0.12, dur: 0.35, rev: 0.4 });
      });
      noise({ t: t, f: 3000, ft: 'highpass', g: 0.05, dur: 0.25 });
    },
    allHacked: function () {
      var t = A.ctx.currentTime;
      // jeneratör sesi: aşağıdan yukarı kalkan uğultu + akor
      tone({ t: t, f: 55, to: 110, type: 'sawtooth', g: 0.12, dur: 1.4, glide: 1.2, lp: 600 });
      [0, 7, 12, 16, 19].forEach(function (s, i) {
        tone({ t: t + 0.25 + i * 0.08, f: 261.63 * Math.pow(2, s / 12), type: 'triangle', g: 0.09, dur: 1.2, rev: 0.7 });
      });
      // fan duruyor: azalan vınlama
      tone({ t: t + 0.2, f: 180, to: 30, type: 'sawtooth', g: 0.08, dur: 1.8, lp: 900 });
    },
    emp: function () {
      var t = A.ctx.currentTime;
      tone({ f: 1600, to: 50, type: 'sawtooth', g: 0.22, dur: 0.6, lp: 4000, rev: 0.6 });
      noise({ f: 4000, to: 200, ft: 'lowpass', q: 0.5, g: 0.3, dur: 0.7, rev: 0.5 });
      tone({ t: t + 0.02, f: 60, to: 30, g: 0.35, dur: 0.5 });
      for (var i = 0; i < 6; i++) tone({ t: t + 0.05 + i * 0.05, f: rnd(2000, 5000), type: 'square', g: 0.02, dur: 0.03 });
    },
    dash: function () {
      noise({ f: 600, to: 3500, ft: 'bandpass', q: 1.5, g: 0.22, dur: 0.22 });
      tone({ f: 200, to: 70, type: 'sine', g: 0.15, dur: 0.2 });
    },
    // Alarm: iki tonlu siren
    alarm: function () {
      var t = A.ctx.currentTime;
      for (var i = 0; i < 3; i++) {
        tone({ t: t + i * 0.22, f: 740, to: 988, glide: 0.18, type: 'sawtooth', g: 0.12, dur: 0.2, lp: 2600, rev: 0.35 });
      }
      tone({ t: t, f: 98, type: 'square', g: 0.1, dur: 0.6, lp: 400 });
    },
    laser: function () {
      tone({ f: 1800, to: 900, type: 'sawtooth', g: 0.12, dur: 0.25, lp: 5000 });
      SFX.alarm();
    },
    chip: function () {
      var t = A.ctx.currentTime;
      [0, 7, 12, 19].forEach(function (s, i) {
        tone({ t: t + i * 0.045, f: 880 * Math.pow(2, s / 12), type: 'sine', g: 0.09, dur: 0.4, rev: 0.6 });
        tone({ t: t + i * 0.045, f: 1760 * Math.pow(2, s / 12), type: 'sine', g: 0.025, dur: 0.2 });
      });
    },
    key: function () {
      var t = A.ctx.currentTime;
      tone({ t: t, f: 660, type: 'square', g: 0.06, dur: 0.08, lp: 2500 });
      tone({ t: t + 0.09, f: 990, type: 'square', g: 0.06, dur: 0.08, lp: 2500 });
      tone({ t: t + 0.18, f: 1320, type: 'triangle', g: 0.09, dur: 0.45, rev: 0.5 });
    },
    door: function () {
      var t = A.ctx.currentTime;
      tone({ t: t, f: 1200, type: 'square', g: 0.05, dur: 0.07, lp: 3000 });              // kart okundu bip
      tone({ t: t + 0.08, f: 1800, type: 'square', g: 0.05, dur: 0.07, lp: 3000 });
      noise({ t: t + 0.15, f: 400, to: 1400, q: 2, g: 0.12, dur: 0.6 });                   // servo
      tone({ t: t + 0.15, f: 70, to: 140, type: 'sawtooth', g: 0.06, dur: 0.55, lp: 500 });
      tone({ t: t + 0.75, f: 80, to: 40, g: 0.25, dur: 0.18, rev: 0.4 });                  // yerine oturma
    },
    doorLocked: function () {
      var t = A.ctx.currentTime;
      tone({ t: t, f: 220, type: 'square', g: 0.07, dur: 0.12, lp: 1200 });
      tone({ t: t + 0.14, f: 165, type: 'square', g: 0.07, dur: 0.2, lp: 1200 });
    },
    decoyThrow: function () {
      noise({ f: 900, to: 2400, q: 2, g: 0.08, dur: 0.18 });
    },
    decoyPing: function (o) {
      var p = (o && o.pan) || 0, g = (o && o.gain !== undefined) ? o.gain : 1;
      tone({ f: 1250, type: 'square', g: 0.06 * g, dur: 0.07, lp: 3500, pan: p, rev: 0.5 });
      tone({ t: A.ctx.currentTime + 0.1, f: 1250, type: 'square', g: 0.045 * g, dur: 0.07, lp: 3500, pan: p, rev: 0.5 });
    },
    takedown: function () {
      var t = A.ctx.currentTime;
      noise({ f: 5000, ft: 'highpass', g: 0.12, dur: 0.12 });                              // elektrik çıtırtısı
      tone({ f: 900, to: 60, type: 'sawtooth', g: 0.14, dur: 0.45, lp: 2500 });           // güç kesildi
      tone({ t: t + 0.35, f: 90, to: 40, g: 0.3, dur: 0.2, rev: 0.4 });                     // yere çöktü
      noise({ t: t + 0.35, f: 300, q: 0.8, g: 0.1, dur: 0.15 });
    },
    spotted: function () {
      // drone ilk kez şüphelendi: kısa yükselen "?" sesi
      tone({ f: 520, to: 880, type: 'triangle', g: 0.07, dur: 0.18 });
    },
    capture: function () {
      var t = A.ctx.currentTime;
      tone({ t: t, f: 440, to: 55, type: 'sawtooth', g: 0.2, dur: 1.4, lp: 1800, rev: 0.6 });
      tone({ t: t, f: 446, to: 56, type: 'sawtooth', g: 0.15, dur: 1.4, lp: 1800 });
      for (var i = 0; i < 10; i++) noise({ t: t + 0.1 + i * 0.09, f: rnd(400, 4000), q: 3, g: 0.08, dur: 0.05 });  // bozulma
      tone({ t: t + 1.2, f: 49, g: 0.35, dur: 1.2, rev: 0.6 });
    },
    levelDone: function () {
      var t = A.ctx.currentTime;
      var seq = [[0, 0], [0.12, 4], [0.24, 7], [0.42, 12]];
      seq.forEach(function (s) { tone({ t: t + s[0], f: 392 * Math.pow(2, s[1] / 12), type: 'triangle', g: 0.13, dur: 0.6, rev: 0.6 }); });
      [0, 4, 7, 11].forEach(function (s) { tone({ t: t + 0.42, f: 196 * Math.pow(2, s / 12), type: 'sawtooth', g: 0.035, dur: 1.6, lp: 1500, a: 0.05, rev: 0.8 }); });
    },
    checkpoint: function () {
      var t = A.ctx.currentTime;
      tone({ t: t, f: 784, type: 'sine', g: 0.07, dur: 0.25, rev: 0.6 });
      tone({ t: t + 0.1, f: 1175, type: 'sine', g: 0.07, dur: 0.4, rev: 0.6 });
    },
    // Telsiz: Elif (cızırtılı açılış), AXIOM (dijital bozulma)
    radioElif: function () {
      var t = A.ctx.currentTime;
      noise({ t: t, f: 2200, q: 0.8, g: 0.05, dur: 0.18 });
      tone({ t: t + 0.02, f: 1400, type: 'sine', g: 0.04, dur: 0.06 });
      tone({ t: t + 0.1, f: 1800, type: 'sine', g: 0.035, dur: 0.06 });
    },
    radioAxiom: function () {
      var t = A.ctx.currentTime;
      tone({ t: t, f: 110, to: 70, type: 'sawtooth', g: 0.08, dur: 0.4, lp: 900 });
      for (var i = 0; i < 5; i++) tone({ t: t + i * 0.045, f: rnd(300, 1600), type: 'square', g: 0.025, dur: 0.03, lp: 3000 });
    },
    uiMove: function () { tone({ f: 1800, type: 'sine', g: 0.025, dur: 0.04 }); },
    uiSelect: function () {
      var t = A.ctx.currentTime;
      tone({ t: t, f: 880, type: 'triangle', g: 0.05, dur: 0.08 });
      tone({ t: t + 0.06, f: 1320, type: 'triangle', g: 0.05, dur: 0.12, rev: 0.3 });
    },
    uiBack: function () { tone({ f: 660, to: 440, type: 'triangle', g: 0.045, dur: 0.1 }); },
    // Drone yaklaşma sinyali (stereo, yönlü)
    blip: function (o) {
      var f = o.freq || 440;
      tone({ f: f, to: f * 0.7, type: 'sine', g: 0.16 * (o.gain || 0), dur: 0.14, pan: o.pan || 0 });
    }
  };

  function sfx(type, opts) {
    if (!A.ready || A.vol.sfx <= 0 || A.vol.master <= 0) return false;
    var fn = SFX[type];
    if (!fn) return false;
    try { fn(opts || {}); } catch (e) {}
    return true;
  }

  // ------------------------------------------------------------------
  // ORTAM: gemi uğultusu + havalandırma (sadece oyunda)
  // ------------------------------------------------------------------
  function startAmbience() {
    if (A.ambOn || !A.ready) return;
    A.ambOn = true;
    var ctx = A.ctx;
    A.ambGain = ctx.createGain(); A.ambGain.gain.value = 0; A.ambGain.connect(A.amb);
    var lp = A.ambLp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = ZONES[A.zone].lp; lp.Q.value = 2.5;
    [55, 55.4, 82.4].forEach(function (f, i) {
      var o = ctx.createOscillator(); o.type = i === 2 ? 'triangle' : 'sawtooth'; o.frequency.value = f;
      var g = ctx.createGain(); g.gain.value = i === 2 ? 0.008 : 0.012; o.connect(g); g.connect(lp); o.start();
    });
    var lfo = ctx.createOscillator(); lfo.frequency.value = 0.06; var lg = ctx.createGain(); lg.gain.value = 50;
    lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    lp.connect(A.ambGain);
    var src = ctx.createBufferSource(); src.buffer = A.noise; src.loop = true;
    var bp = A.ambBp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = ZONES[A.zone].ng[0]; bp.Q.value = 0.5;
    var ng = A.ambNg = ctx.createGain(); ng.gain.value = ZONES[A.zone].ng[1];
    src.connect(bp); bp.connect(ng); ng.connect(A.ambGain); src.start();
  }
  function setAmbience(on) {
    if (on) startAmbience();
    if (A.ambGain) A.ambGain.gain.setTargetAtTime(on && !A.paused ? 1 : 0, A.ctx.currentTime, 0.8);
  }

  // ------------------------------------------------------------------
  // MÜZİK (re minör, 92 BPM)
  // ------------------------------------------------------------------
  // Bölge müzikleri: her bölgenin kendi tonu, hızı, sesi, zemini ve ortam uğultusu var.
  // ton: kök nota (midi) · m: akorlar [yarım ses, 1 = minör / 0 = majör / 2 = eksik] · s: gam · w: pad dalgası · imza: bölgeye özel küçük motif
  var MIN = [0, 2, 3, 5, 7, 8, 10], MAJ = [0, 2, 4, 5, 7, 9, 11], PHR = [0, 1, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10], HAR = [0, 2, 3, 5, 7, 8, 11];
  var ZONES = [
    { ton: 38, bpm: 86, m: [[0, 1], [-4, 0], [3, 0], [-2, 0]], s: MIN, w: 'sawtooth', imza: 'buz', yer: 'buz', lp: 150, ng: [900, 0.012] },          // Kriyo
    { ton: 40, bpm: 94, m: [[0, 1], [1, 0], [0, 1], [-2, 1]], s: PHR, w: 'sawtooth', imza: 'metal', yer: 'metal', lp: 190, ng: [420, 0.014] },       // Bakım
    { ton: 43, bpm: 78, m: [[0, 0], [2, 0], [-3, 1], [-5, 0]], s: MAJ, w: 'triangle', imza: 'damla', yer: 'toprak', lp: 130, ng: [1500, 0.008] },   // Sera
    { ton: 45, bpm: 98, m: [[0, 1], [-4, 0], [-5, 1], [-2, 0]], s: MIN, w: 'sawtooth', imza: 'metal', yer: 'metal', lp: 170, ng: [520, 0.012] },    // Kargo
    { ton: 37, bpm: 108, m: [[0, 1], [3, 0], [-2, 0], [-4, 0]], s: MIN, w: 'square', imza: 'veri', yer: 'izgara', lp: 210, ng: [2100, 0.009] },     // Sunucu
    { ton: 41, bpm: 102, m: [[0, 1], [0, 1], [1, 0], [-2, 1]], s: PHR, w: 'sawtooth', imza: 'nabiz', yer: 'izgara', lp: 240, ng: [300, 0.018] },    // Reaktör
    { ton: 47, bpm: 88, m: [[0, 1], [-4, 0], [-2, 0], [3, 0]], s: MIN, w: 'triangle', imza: 'mors', yer: 'metal', lp: 150, ng: [1300, 0.010] },     // İletişim
    { ton: 39, bpm: 74, m: [[0, 2], [1, 0], [0, 2], [-1, 2]], s: PHR, w: 'sawtooth', imza: 'kalp', yer: 'yapiskan', lp: 120, ng: [380, 0.014] },    // Karantina
    { ton: 38, bpm: 96, m: [[0, 1], [5, 0], [3, 0], [-2, 0]], s: DOR, w: 'sawtooth', imza: 'veri', yer: 'metal', lp: 170, ng: [700, 0.010] },       // Köprü
    { ton: 36, bpm: 70, m: [[0, 1], [-4, 0], [-7, 1], [-2, 0]], s: MIN, w: 'triangle', imza: 'buz', yer: 'buz', lp: 110, ng: [1100, 0.016] },       // Derin Kriyo
    { ton: 42, bpm: 84, m: [[0, 1], [1, 0], [0, 2], [1, 0]], s: PHR, w: 'sawtooth', imza: 'kalp', yer: 'yapiskan', lp: 140, ng: [340, 0.016] },     // Kovan Ağı
    { ton: 45, bpm: 68, m: [[0, 1], [3, 0], [-4, 0], [-5, 1]], s: MIN, w: 'sine', imza: 'yanki', yer: 'izgara', lp: 130, ng: [820, 0.010] },        // Yankı
    { ton: 43, bpm: 90, m: [[0, 1], [-2, 0], [-4, 0], [-5, 1]], s: MIN, w: 'sawtooth', imza: 'damla', yer: 'islak', lp: 200, ng: [620, 0.018] },    // Soğutma
    { ton: 40, bpm: 100, m: [[0, 1], [-4, 0], [1, 0], [-5, 1]], s: HAR, w: 'sawtooth', imza: 'metal', yer: 'izgara', lp: 220, ng: [420, 0.014] },   // Çekirdek Kabuğu
    { ton: 38, bpm: 106, m: [[0, 1], [1, 0], [-4, 0], [-5, 0]], s: HAR, w: 'sawtooth', imza: 'nabiz', yer: 'metal', lp: 260, ng: [260, 0.018] },    // AXIOM Çekirdeği
    { ton: 38, bpm: 124, m: [[0, 1], [-4, 0], [-2, 0], [-5, 0]], s: HAR, w: 'sawtooth', imza: 'siren', yer: 'metal', lp: 300, ng: [240, 0.026], taban: 0.42 }   // Kaçış
  ];
  var BPM = 86, STEP = 60 / BPM / 4;          // 16'lık nota süresi
  // Akor ilerleyişi: i – VI – III – VII (Dm – Bb – F – C), her akor 2 ölçü
  var CHORDS = [], SCALE = [];
  function buildZoneMusic(z) {
    var Z = ZONES[z];
    CHORDS = Z.m.map(function (c) {
      var r = Z.ton + c[0], q = c[1], b = r + 12; while (b > 54) b -= 12; while (b < 45) b += 12;
      while (r > 45) r -= 12; while (r < 33) r += 12;
      return { root: r, notes: [b, b + (q === 0 ? 4 : 3), b + (q === 2 ? 6 : 7), b + 12] };
    });
    var base = Z.ton + 24; while (base > 65) base -= 12; while (base < 57) base += 12;
    SCALE = Z.s.map(function (n) { return base + n; }).concat([base + 12, base + 12 + Z.s[2], base + 12 + Z.s[4]]);
    BPM = Z.bpm; STEP = 60 / BPM / 4;
  }
  buildZoneMusic(0);
  // Menü teması: daha karanlık ve yavaş (Dm – Gm – Bb – A)
  var MENU_CHORDS = [
    { root: 38, notes: [50, 53, 57, 62] },
    { root: 43, notes: [50, 55, 58, 62] },
    { root: 34, notes: [46, 50, 53, 58] },
    { root: 33, notes: [45, 49, 52, 57] }
  ];
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function padChord(t, chord, dur, bright) {
    var ctx = A.ctx;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500 + bright * 1400; lp.Q.value = 0.8;
    var g = ctx.createGain();
    // akorlar üst üste biner: yeni akor gelirken eskisi yavaşça söner (boşluk olmaz)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.7);
    g.gain.setValueAtTime(0.05, t + dur);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 1.8);
    lp.connect(g); g.connect(A.musicDuck);
    var s = ctx.createGain(); s.gain.value = 0.6; g.connect(s); s.connect(A.musRev);
    chord.notes.forEach(function (n) {
      [-7, 7].forEach(function (det) {
        var wv = A.mode === 'menu' ? 'sawtooth' : ZONES[A.zone].w, o = ctx.createOscillator(); o.type = wv; o.frequency.value = mtof(n); o.detune.value = det;
        var og = ctx.createGain(); og.gain.value = wv === 'sawtooth' ? 0.25 : (wv === 'square' ? 0.14 : 0.5); o.connect(og); og.connect(lp);
        o.start(t); o.stop(t + dur + 2);
      });
    });
    // yavaş filtre hareketi
    lp.frequency.setValueAtTime(400 + bright * 1000, t);
    lp.frequency.linearRampToValueAtTime(700 + bright * 1600, t + dur * 0.6);
  }
  function bass(t, midi, g, dur) {
    tone({ t: t, f: mtof(midi), type: 'sawtooth', g: g, dur: dur, lp: 260, q: 4, dest: A.musicDuck });
    tone({ t: t, f: mtof(midi - 12), type: 'sine', g: g * 0.45, dur: dur, dest: A.musicDuck });
  }
  function kick(t, g) {
    tone({ t: t, f: 130, to: 42, glide: 0.12, type: 'sine', g: g, dur: 0.22, dest: A.musicDuck });
    noise({ t: t, f: 1800, ft: 'lowpass', g: g * 0.15, dur: 0.02, dest: A.musicDuck });
  }
  function hat(t, g, open) {
    noise({ t: t, f: 8000, ft: 'highpass', q: 0.7, g: g, dur: open ? 0.14 : 0.035, dest: A.musicDuck });
  }
  function snare(t, g) {
    noise({ t: t, f: 1900, q: 0.7, g: g, dur: 0.16, dest: A.musicDuck, rev: 0.4, revBus: A.musRev });
    tone({ t: t, f: 190, to: 140, type: 'triangle', g: g * 0.6, dur: 0.1, dest: A.musicDuck });
  }
  function bell(t, midi, g) {
    tone({ t: t, f: mtof(midi), type: 'sine', g: g, dur: 2.2, a: 0.004, dest: A.delay, rev: 0.8, revBus: A.musRev });
    tone({ t: t, f: mtof(midi) * 2.76, type: 'sine', g: g * 0.25, dur: 0.6, a: 0.002, dest: A.delay });
    tone({ t: t, f: mtof(midi), type: 'sine', g: g * 0.7, dur: 2.2, a: 0.004, dest: A.musicDuck });
  }
  function arp(t, midi, g) {
    tone({ t: t, f: mtof(midi), type: 'triangle', g: g, dur: 0.16, dest: A.delay });
    tone({ t: t, f: mtof(midi), type: 'sawtooth', g: g * 0.35, dur: 0.12, lp: 2200, dest: A.musicDuck });
  }

  // bölgenin imzası: seyrek, kısa motifler
  function signature(t, st, s16, bar, ch, d, I) {
    var k = ZONES[A.zone].imza, D = A.musicDuck, top = ch.notes[3] + 12;
    if (k === 'buz') { if (s16 === 0 && bar % 2 === 1 && Math.random() < 0.7) [0, 1, 2].forEach(function (i) { bell(t + i * d * 3, top + [0, 7, 12][i], 0.028); }); }
    else if (k === 'metal') { if ((s16 === 4 || s16 === 12) && bar % 2 === 0) { noise({ t: t, f: 2600, q: 9, g: 0.05, dur: 0.18, dest: D, rev: 0.6, revBus: A.musRev }); tone({ t: t, f: 410, type: 'triangle', g: 0.018, dur: 0.25, dest: D }); } }
    else if (k === 'damla') { if (Math.random() < 0.07) tone({ t: t, f: mtof(SCALE[st % SCALE.length] + 12), to: mtof(SCALE[st % SCALE.length] + 7), glide: 0.05, g: 0.03, dur: 0.25, dest: A.delay, rev: 0.8, revBus: A.musRev }); }
    else if (k === 'veri') { if (s16 % 2 === 0 && (st * 7) % 5 < 2) tone({ t: t, f: mtof(SCALE[(st * 3) % SCALE.length] + 12), type: 'square', lp: 2600, g: 0.011, dur: 0.05, dest: D }); }
    else if (k === 'nabiz') { if (s16 === 0 || s16 === 3) tone({ t: t, f: mtof(ch.root), to: mtof(ch.root - 5), g: 0.07 - s16 * 0.008, dur: 0.24, dest: D }); }
    else if (k === 'mors') { var P = [1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0]; if (bar % 4 === 1 && P[s16]) tone({ t: t, f: mtof(top + 12), g: 0.014, dur: d * 0.8, dest: A.delay }); }
    else if (k === 'kalp') { if (s16 === 0 || s16 === 2) tone({ t: t, f: 58, to: 36, g: s16 ? 0.09 : 0.13, dur: 0.2, dest: D }); if (s16 === 8 && bar % 4 === 3) tone({ t: t, f: mtof(top + 1), to: mtof(top), g: 0.016, dur: 1.4, a: 0.4, dest: D, rev: 0.9, revBus: A.musRev }); }
    else if (k === 'yanki') { if (s16 === 0 && bar % 2 === 0) for (var i = 0; i < 4; i++) bell(t + i * d * 4, SCALE[(bar * 2) % SCALE.length] + 12, 0.05 / (i + 1)); }
    else if (k === 'siren') { if (s16 === 0 && bar % 4 === 2) tone({ t: t, f: 392, to: 587, glide: d * 7, type: 'sawtooth', lp: 1100, g: 0.02, dur: d * 14, a: 0.2, dest: D, rev: 0.8, revBus: A.musRev }); if (s16 % 4 === 0) kick(t, 0.07); }
  }
  // seyrek ortam olayları: uzak darbe, damla, elektrik cızırtısı, buz çatlaması...
  function ambEvent() {
    var p = rnd(-0.9, 0.9), k = ZONES[A.zone].imza, B = { dest: A.amb };
    if (k === 'buz') { noise({ f: rnd(2500, 4200), q: 3, g: 0.03, dur: 0.5, to: 900, pan: p, rev: 1, dest: A.amb }); tone({ f: rnd(900, 1300), to: 300, g: 0.012, dur: 0.6, pan: p, rev: 1, dest: A.amb }); }
    else if (k === 'damla') { for (var i = 0; i < 3; i++) tone({ t: A.ctx.currentTime + i * rnd(0.2, 0.5), f: rnd(1100, 1700), to: 700, glide: 0.04, g: 0.018, dur: 0.12, pan: p, rev: 1, dest: A.amb }); }
    else if (k === 'veri' || k === 'mors') { for (var j = 0; j < 5; j++) tone({ t: A.ctx.currentTime + j * 0.07, f: rnd(1400, 3000), type: 'square', lp: 3000, g: 0.006, dur: 0.04, pan: p, rev: 0.5, dest: A.amb }); }
    else if (k === 'kalp') { tone({ f: rnd(90, 130), to: 60, type: 'sawtooth', lp: 300, g: 0.05, dur: 1.6, a: 0.5, pan: p, rev: 1, dest: A.amb }); noise({ f: 600, q: 2, g: 0.02, dur: 0.9, a: 0.3, to: 1400, pan: p, dest: A.amb }); }
    else if (k === 'siren' || k === 'nabiz') { tone({ f: rnd(50, 70), to: 28, g: 0.16, dur: 1.5, pan: p, rev: 1, dest: A.amb }); noise({ f: 260, ft: 'lowpass', g: 0.09, dur: 1.2, pan: p, rev: 1, dest: A.amb }); }
    else { noise({ f: rnd(500, 1100), q: 5, g: 0.06, dur: 0.35, pan: p, rev: 1, dest: A.amb }); tone({ f: rnd(140, 210), to: 90, type: 'triangle', g: 0.035, dur: 0.9, pan: p, rev: 1, dest: A.amb }); }
  }
  function schedule(force) {
    if (!A.ready || (A.ctx.state !== 'running' && force !== true)) return;
    var ctx = A.ctx;
    // gerilim yumuşak geçsin: yükselirken hızlı, düşerken yavaş
    var k = A.target > A.intensity ? 0.08 : 0.012;
    A.intensity += (A.target - A.intensity) * k;
    if (A.mode === 'game' && !A.paused && A.vol.master > 0) { var nowT = ctx.currentTime; if (!A.ambNext) A.ambNext = nowT + 5; if (nowT > A.ambNext) { A.ambNext = nowT + rnd(6, 17) * (A.zone === 15 ? 0.45 : 1); try { ambEvent(); } catch (e) {} } }
    if (A.mode === 'off' || A.vol.music <= 0) { A.nextT = ctx.currentTime + 0.1; return; }
    if (A.nextT < ctx.currentTime) A.nextT = ctx.currentTime + 0.05;
    while (A.nextT < ctx.currentTime + 0.2) {
      playStep(A.nextT, A.step++);
      A.nextT += STEP * (A.mode === 'menu' ? 1.25 : 1);
    }
  }

  function playStep(t, st) {
    var menu = A.mode === 'menu';
    var I = menu ? 0.1 : Math.max(A.intensity, ZONES[A.zone].taban || 0);
    var bar = Math.floor(st / 16), s16 = st % 16;
    var prog = menu ? MENU_CHORDS : CHORDS;
    var ch = prog[Math.floor(bar / 2) % prog.length];
    var stepDur = STEP * (menu ? 1.25 : 1);

    // Pad: her akor değişiminde (2 ölçüde bir)
    if (s16 === 0 && bar % 2 === 0) padChord(t, ch, stepDur * 32, menu ? 0.4 : Math.min(1, 0.2 + I));

    if (menu) {
      // Menü: seyrek çan melodisi + derin bas notası
      if (s16 === 0) bass(t, ch.root, 0.035, stepDur * 15);
      if ((s16 === 0 || s16 === 6 || s16 === 10) && Math.random() < 0.55) {
        var pick = ch.notes[Math.floor(Math.random() * ch.notes.length)] + 12;
        bell(t, pick, 0.085);
      }
      return;
    }

    if (A.paused) return;
    signature(t, st, s16, bar, ch, stepDur, I);

    // Sakin: seyrek çanlar (gizlilik)
    if (I < 0.45 && (s16 === 0 || s16 === 8) && Math.random() < 0.3) {
      bell(t, SCALE[Math.floor(Math.random() * SCALE.length)], 0.055);
    }
    // Bas nabzı: şüphe arttıkça belirginleşir
    var bassG = 0.013 + I * 0.04;
    if (I > 0.6) { if (s16 % 2 === 0) bass(t, ch.root + (s16 === 14 ? 12 : 0), bassG, stepDur * 1.6); }
    else if (s16 % 4 === 0) bass(t, ch.root, bassG, stepDur * 3);
    // Hi-hat
    if (I > 0.3) {
      if (s16 % 4 === 2) hat(t, 0.025 + I * 0.03, false);
      if (I > 0.7 && s16 % 2 === 1) hat(t, 0.015, false);
    }
    // Davul: kovalamaca
    if (I > 0.55) {
      if (s16 === 0 || s16 === 8 || (I > 0.8 && (s16 === 6 || s16 === 10))) kick(t, 0.16 + I * 0.1);
      if (I > 0.75 && (s16 === 4 || s16 === 12)) snare(t, 0.09);
    }
    // Arpej
    if (I > 0.6) {
      var n = ch.notes[(st * 3) % ch.notes.length] + (s16 >= 8 ? 12 : 0);
      if (s16 % 2 === 0 || I > 0.85) arp(t, n, 0.03 + (I - 0.6) * 0.05);
    }
  }

  // ------------------------------------------------------------------
  // Dış arayüz
  // ------------------------------------------------------------------
  window.GameAudio = {
    init: init,
    get ready() { return A.ready; },
    sfx: sfx,
    setVolumes: function (master, music, sfxV) {
      if (master !== undefined) A.vol.master = Math.max(0, Math.min(1, master));
      if (music !== undefined) A.vol.music = Math.max(0, Math.min(1, music));
      if (sfxV !== undefined) A.vol.sfx = Math.max(0, Math.min(1, sfxV));
      applyVol();
    },
    setMode: function (m) {
      if (m === A.mode) return;
      A.mode = m;
      A.step = 0; A.target = m === 'game' ? 0.1 : 0; A.intensity = A.target;
      if (A.ready) A.nextT = A.ctx.currentTime + 0.1;
      setAmbience(m === 'game');
    },
    get mode() { return A.mode; },
    zoneCount: ZONES.length,
    setZone: function (z) {   // 0–15: bölüm bölgesi
      z = Math.max(0, Math.min(ZONES.length - 1, z | 0));
      A.zoneSurf = ZONES[z].yer; A.surf = A.zoneSurf;
      if (z === A.zone) return;
      A.zone = z; buildZoneMusic(z); A.step = 0;
      if (A.ready) { var t = A.ctx.currentTime; A.nextT = t + 0.4; if (A.ambLp) { A.ambLp.frequency.setTargetAtTime(ZONES[z].lp, t, 1.2); A.ambBp.frequency.setTargetAtTime(ZONES[z].ng[0], t, 1.2); A.ambNg.gain.setTargetAtTime(ZONES[z].ng[1], t, 1.2); } }
    },
    setSurface: function (s) { A.surf = s || A.zoneSurf; },
    setIntensity: function (v) { A.target = Math.max(0, Math.min(1, v)); },
    setPaused: function (p) {
      p = !!p;
      if (p === A.paused) return;
      A.paused = p; applyVol(); setAmbience(A.mode === 'game');
    },
    // Test/önizleme için: müziği ve efektleri çevrimdışı bir bağlamda çalmak
    _internal: A,
    _tick: function () { schedule(true); }
  };
})();
