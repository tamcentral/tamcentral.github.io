/* Market Kur — sesler ve müzik. Hepsi burada kodla üretilir, dışarıdan dosya yoktur; müzik özgündür. */
const SES = (() => {
  let c = null, ana, efk, muz, yan, gur = null, calan = null, uyku = false; const S = { muzik: .55, efekt: .8 };
  const susk = (() => { try { return new URLSearchParams(location.search).has('demo'); } catch (e) { return false; } })();
  try { for (const k in S) { const v = localStorage.getItem('mk_ses_' + k); if (v != null && isFinite(+v)) S[k] = Math.min(1, Math.max(0, +v)); } if (localStorage.getItem('mk_mute') === '1') { S.muzik = S.efekt = 0; localStorage.removeItem('mk_mute'); ayarYaz(); } } catch (e) {}
  function ayarYaz() { try { for (const k in S) localStorage.setItem('mk_ses_' + k, S[k]); } catch (e) {} }
  function kur(ctx) {
    c = ctx; ana = c.createDynamicsCompressor(); ana.threshold.value = -14; ana.ratio.value = 5; ana.attack.value = .004; ana.release.value = .2; ana.connect(c.destination);
    efk = c.createGain(); efk.gain.value = S.efekt * 1.7; efk.connect(ana); muz = c.createGain(); muz.gain.value = 0; muz.connect(ana);
    const n = c.sampleRate, b = c.createBuffer(2, n * 1.5, n); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); } yan = c.createConvolver(); yan.buffer = b; const yg = c.createGain(); yg.gain.value = .16; yan.connect(yg); yg.connect(ana);
    gur = c.createBuffer(1, n * 2, n); { const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  }
  function uyan() { if (susk || uyku) return; if (!c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { kur(new A({ latencyHint: 'interactive' })); } catch (e) { return; } muzikBas(); } if (c.state === 'suspended' && c.resume) c.resume().catch(() => {}); }
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, uyan, true);
  document.addEventListener('visibilitychange', () => { uyku = document.hidden; if (c && c.suspend) (uyku ? c.suspend() : c.resume()).catch(() => {}); });
  const hazir = () => c && S.efekt > 0 && c.state === 'running';

  /* --- yapı taşları --- */
  const kap = (v, pan, hedef) => { const g = c.createGain(); g.gain.value = v; if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); p.connect(hedef || efk); } else g.connect(hedef || efk); return g; };
  function ton(f, t, sure, v, o = {}) { const s = c.createOscillator(), g = c.createGain(); s.type = o.tip || 'sine'; s.frequency.setValueAtTime(f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t + sure); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.at || .004)); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v * .03), t + sure); g.gain.linearRampToValueAtTime(0, t + sure + .025); s.connect(g); g.connect(o.cik || efk); if (o.yan) g.connect(yan); s.start(t); s.stop(t + sure + .03); return s; }
  function hisir(t, sure, v, tip, f, q = 1, o = {}) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = gur; b.type = tip; b.frequency.setValueAtTime(f, t); if (o.f2) b.frequency.exponentialRampToValueAtTime(o.f2, t + sure); b.Q.value = q; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.at || .004)); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v * .03), t + sure); g.gain.linearRampToValueAtTime(0, t + sure + .025); s.connect(b); b.connect(g); g.connect(o.cik || efk); s.start(t, Math.random() * 1.2, sure + .08); }
  /* bir yerden gelen ses: uzaklığa göre kısılır, sağa sola kayar */
  function yer(x, z, menzil = 9) { const dx = x - HX.x, dz = z - HX.z, d = Math.hypot(dx, dz), a = ctl.yaw, sag = dx * Math.cos(a) - dz * Math.sin(a); return { v: Math.max(0, 1 - d / menzil) ** 1.4, pan: d > .3 ? sag / d * .7 : 0 }; }

  /* --- efektler --- */
  const E = {
    bip() { const t = c.currentTime; ton(1975, t, .1, .2, { tip: 'square', at: .002 }); ton(3950, t, .07, .07); },
    cekmece() { const t = c.currentTime; hisir(t, .16, .35, 'lowpass', 900, 1, { f2: 260 }); ton(150, t, .1, .25, { tip: 'triangle', f2: 80 }); for (const [f, d, v] of [[2093, 0, .13], [2637, .055, .12], [3136, .055, .05]]) ton(f, t + .06 + d, .75, v, { yan: 1 }); },
    kagit() { const t = c.currentTime; hisir(t, .09, .45, 'bandpass', 3200, .8, { f2: 5200 }); hisir(t + .05, .06, .1, 'highpass', 4200); },
    bozuk() { const t = c.currentTime, f = 3100 + Math.random() * 700; for (const [k, v] of [[1, .2], [1.51, .13], [2.27, .08]]) ton(f * k, t, .22, v); ton(f * 1.08, t + .045, .16, .1); },
    satis() { const t = c.currentTime; [[1047, 0], [1319, .07], [1568, .14], [2093, .21]].forEach(([f, d]) => ton(f, t + d, .42, .1, { tip: 'triangle', yan: 1 })); },
    hata() { const t = c.currentTime; ton(196, t, .16, .14, { tip: 'square', f2: 175 }); ton(156, t + .15, .24, .14, { tip: 'square', f2: 139 }); },
    kapi(x, z) { const y = yer(x, z, 13), t = c.currentTime; if (y.v < .02) return; const k = kap(y.v, y.pan); ton(1319, t, .7, .26, { cik: k, yan: 1 }); ton(1047, t + .22, .95, .26, { cik: k, yan: 1 }); hisir(t, .5, .1, 'bandpass', 700, .7, { cik: k, f2: 1300, at: .15 }); },
    koliAl() { const t = c.currentTime; hisir(t, .12, .4, 'bandpass', 500, .8, { f2: 1100 }); ton(120, t, .11, .3, { tip: 'triangle', f2: 180 }); },
    koliKoy() { const t = c.currentTime; ton(105, t, .16, .5, { tip: 'triangle', f2: 48 }); hisir(t, .13, .35, 'lowpass', 800, 1, { f2: 200 }); },
    diz(n = 1) { const t = c.currentTime; for (let i = 0; i < Math.min(7, n); i++) { const a = t + i * .055 + Math.random() * .012; ton(300 + Math.random() * 130, a, .05, .11, { tip: 'triangle', f2: 170 }); hisir(a, .035, .11, 'bandpass', 1800 + Math.random() * 900, 1); } },
    kur() { const t = c.currentTime; ton(90, t, .24, .6, { tip: 'triangle', f2: 40 }); hisir(t, .2, .4, 'lowpass', 1200, 1, { f2: 160 }); hisir(t + .1, .1, .12, 'highpass', 3000); },
    adim(v = .035) { const t = c.currentTime, k = v / .035; hisir(t, .07, .13 * k, 'lowpass', 520 + Math.random() * 260, .7); ton(92 + Math.random() * 18, t, .06, .1 * k, { tip: 'triangle', f2: 55 }); hisir(t + .035, .03, .03 * k, 'highpass', 2600); },
    tik() { const t = c.currentTime; ton(720, t, .05, .15, { tip: 'triangle', f2: 520 }); },
    sevye() { const t = c.currentTime; [523, 659, 784, 1047, 1319].forEach((f, i) => { ton(f, t + i * .09, .6, .12, { tip: 'triangle', yan: 1 }); ton(f * 2, t + i * .09, .3, .03); }); },
    gunSonu() { const t = c.currentTime; [[784, 0], [659, .16], [523, .32], [587, .52], [523, .7]].forEach(([f, d]) => ton(f, t + d, .7, .11, { tip: 'triangle', yan: 1 })); },
    gunBasi() { const t = c.currentTime; [[523, 0], [659, .13], [784, .26], [1047, .42]].forEach(([f, d]) => ton(f, t + d, .5, .1, { tip: 'triangle', yan: 1 })); },
    iflas() { const t = c.currentTime; [[392, 0], [370, .3], [349, .6], [262, .95]].forEach(([f, d]) => ton(f, t + d, .75, .14, { tip: 'sawtooth', f2: f * .94, yan: 1 })); },
    bardak() { const t = c.currentTime; for (const f of [2400, 3650, 5100]) ton(f * (1 + Math.random() * .03), t, .3, .12, { yan: 1 }); },
    dokul(x, z) { const y = yer(x, z, 11), t = c.currentTime, k = kap(y.v, y.pan); ton(180, t, .12, .6, { cik: k, tip: 'triangle', f2: 80 }); hisir(t + .04, .5, .8, 'bandpass', 900, .9, { cik: k, f2: 380 }); for (let i = 0; i < 5; i++) ton(500 + Math.random() * 700, t + .1 + i * .07, .06, .05, { cik: k, f2: 1300 }); },
    sil() { const t = c.currentTime; hisir(t, .3, .5, 'bandpass', 1500, 1.2, { f2: 2600, at: .08 }); },
    alarm(x, z) { const y = yer(x, z, 20), t = c.currentTime, k = kap(Math.max(.25, y.v), y.pan); for (let i = 0; i < 4; i++) { ton(988, t + i * .3, .15, .3, { cik: k, tip: 'square' }); ton(740, t + i * .3 + .15, .15, .3, { cik: k, tip: 'square' }); } },
    yakala() { const t = c.currentTime; hisir(t, .1, .5, 'lowpass', 1500, 1, { f2: 300 }); [523, 784, 1047].forEach((f, i) => ton(f, t + .08 + i * .07, .35, .12, { tip: 'square' })); },
    firin() { const t = c.currentTime; for (let i = 0; i < 3; i++) ton(2349, t + i * .17, .13, .09, { yan: 1 }); },
    bicak() { const t = c.currentTime; hisir(t, .05, .4, 'highpass', 2600, 1); ton(170, t + .01, .08, .4, { tip: 'triangle', f2: 70 }); }
  };
  /* müşteri mırıltısı: söz yok, sadece insan sesi havası. duygu: 1 mutlu, 0 düz, -1 kızgın */
  function mirilti(m, duygu = 0) {
    if (!hazir()) return; const y = yer(m.x, m.z, 8); if (y.v < .05) return; const tip = m.tip || 'E', f0 = ({ E: 118, K: 205, Y: 98, C: 290 }[tip] || 125) * (m.ses || 1), n = 2 + Math.floor(Math.random() * 3), k = kap(y.v * .5, y.pan); let t = c.currentTime + .02;
    for (let i = 0; i < n; i++) { const d = .09 + Math.random() * .08, o = c.createOscillator(), a = c.createBiquadFilter(), b = c.createBiquadFilter(), g = c.createGain(), g2 = c.createGain(), eg = duygu > 0 ? 1 + i * .09 : duygu < 0 ? 1.12 - i * .1 : 1 + (Math.random() - .5) * .12, [f1, f2] = [[720, 1200], [330, 2100], [470, 900], [560, 1750]][Math.floor(Math.random() * 4)], bo = tip === 'E' || tip === 'Y' ? 1 : tip === 'K' ? 1.16 : 1.35; o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * eg, t); o.frequency.linearRampToValueAtTime(f0 * eg * (duygu > 0 ? 1.1 : duygu < 0 ? .88 : .97), t + d); a.type = b.type = 'bandpass'; a.frequency.value = f1 * bo; a.Q.value = 6; b.frequency.value = f2 * bo; b.Q.value = 9; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.55, t + .02); g.gain.linearRampToValueAtTime(.4, t + d * .7); g.gain.linearRampToValueAtTime(.0001, t + d); g2.gain.value = .5; o.connect(a); o.connect(b); a.connect(g); b.connect(g2); g2.connect(g); g.connect(k); o.start(t); o.stop(t + d + .02); t += d + .03 + Math.random() * .03; }
  }
  /* eski Kit.snd çağrıları da aynı ses düğmesinden geçsin */
  function nota(f, d = .1, tip = 'sine', v = .08, f2) { if (hazir() && isFinite(f) && isFinite(v)) ton(f, c.currentTime, Math.max(.03, d), Math.min(.4, v * 1.5), { tip, f2 }); }

  /* --- ortam: soğuk dolap uğultusu --- */
  let ugul = null; function ortam(dt) { if (!hazir()) return; if (!ugul) { const o = c.createOscillator(), o2 = c.createOscillator(), n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), ng = c.createGain(); o.type = 'sawtooth'; o.frequency.value = 50; o2.frequency.value = 100.4; f.type = 'lowpass'; f.frequency.value = 170; n.buffer = gur; n.loop = true; ng.gain.value = .12; g.gain.value = 0; o.connect(f); o2.connect(f); n.connect(ng); ng.connect(f); f.connect(g); g.connect(efk); o.start(); o2.start(); n.start(); ugul = g; } let v = 0; if (U.st === 'play' && !panel) for (const e of K.es) if (e.t === 'dolap') { const [a, b] = mer(e); v = Math.max(v, Math.max(0, 1 - Math.hypot(a - HX.x, b - HX.z) / 4.5)); } ugul.gain.setTargetAtTime(v * .05, c.currentTime, .3); muzikSes(); }

  /* yağmur: camdan içeride boğuk, dışarıda açık */
  let yg = null; function yagmur(v) { if (!hazir() || !yg && v < .01) return; if (!yg) { const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); n.buffer = gur; n.loop = true; f.type = 'lowpass'; f.frequency.value = 2600; g.gain.value = 0; n.connect(f); f.connect(g); g.connect(efk); n.start(); yg = { f, g, v: -1 }; } if (Math.abs(v - yg.v) > .01) { yg.v = v; yg.g.gain.setTargetAtTime(v * .17, c.currentTime, .5); yg.f.frequency.setTargetAtTime(v > .6 ? 5200 : 1100, c.currentTime, .4); } }

  /* --- müzik: üç kısa dükkân ezgisi, sırayla döner --- */
  const A4 = m => 440 * 2 ** ((m - 69) / 12), PARCA = [
    { bpm: 96, sal: .1, ak: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59], [57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65]], bas: [41, 40, 38, 43, 36, 45, 38, 43], ez: [[0, 72, 1], [1.5, 76, .5], [2, 79, 1.5], [4, 77, 1], [5, 76, .5], [5.5, 74, 1.5], [8, 74, 1], [9.5, 77, .5], [10, 81, 1.5], [12, 79, 1], [13, 77, .5], [13.5, 74, 2]] },
    { bpm: 108, sal: .13, ak: [[50, 54, 57, 61], [55, 59, 62, 66], [50, 54, 57, 61], [55, 59, 62, 66], [52, 55, 59, 62], [57, 61, 64, 67], [54, 57, 61, 64], [57, 61, 64, 67]], bas: [38, 43, 38, 43, 40, 45, 42, 45], ez: [[0, 78, .5], [.5, 81, .5], [1.5, 78, 1], [3, 76, .75], [4, 74, .5], [4.5, 76, .5], [5.5, 78, 1.5], [8, 78, .5], [8.5, 81, .5], [9.5, 83, 1], [11, 81, .75], [12, 78, 1], [13.5, 76, 1.5]] },
    { bpm: 84, sal: .08, ak: [[55, 59, 62, 66], [54, 57, 61, 64], [52, 55, 59, 62], [50, 54, 57, 61], [48, 52, 55, 59], [47, 50, 54, 57], [57, 60, 64, 67], [50, 54, 57, 60]], bas: [43, 42, 40, 38, 36, 35, 45, 38], ez: [[0, 74, 2], [2.5, 78, .5], [3, 79, 1], [4, 78, 1.5], [6, 74, 1.5], [8, 71, 1], [9, 74, .5], [9.5, 76, 1.5], [12, 74, 1], [13, 71, .5], [13.5, 69, 2]] }];
  const TEL = new Map(); function tel(m, cx = c) { let b = TEL.get(m); if (b) return b; const n = cx.sampleRate, P = n / A4(m), L = Math.floor(n * 1.5), N = Math.ceil(P), d = new Float32Array(L), h = new Float32Array(N); let o = 0; for (let i = 0; i < N; i++) { o = o * .55 + (Math.random() * 2 - 1) * .45; h[i] = o; } let y = 0; const S1 = .4988 - Math.max(0, m - 70) * .00009; for (let i = 0; i < L; i++) { const j = i % N, k = h[j]; d[i] = k; h[j] = (k + y) * S1; y = k; } let mx = 0; for (const v of d) mx = Math.max(mx, Math.abs(v)); for (let i = 0; i < L; i++) d[i] = d[i] / mx * Math.min(1, (L - i) / 2000); b = cx.createBuffer(1, L, n); b.copyToChannel(d, 0); TEL.set(m, b); return b; }
  function gitar(m, t, v, pan = 0) { const s = c.createBufferSource(), k = kap(v, pan, muz); s.buffer = tel(m); s.connect(k); k.connect(yan); s.start(t); }
  function piyano(m, t, sure, v, pan) { const k = kap(1, pan, muz), o = c.createOscillator(), mo = c.createOscillator(), mg = c.createGain(), g = c.createGain(), f = A4(m); o.frequency.value = f; mo.frequency.value = f; mg.gain.setValueAtTime(f * .9, t); mg.gain.exponentialRampToValueAtTime(f * .08, t + sure * .6); mo.connect(mg); mg.connect(o.frequency); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(v * .35, t + sure * .5); g.gain.exponentialRampToValueAtTime(.0001, t + sure); o.connect(g); g.connect(k); o.start(t); mo.start(t); o.stop(t + sure + .05); mo.stop(t + sure + .05); }
  function basgitar(m, t, sure, v) { ton(A4(m), t, sure, v, { tip: 'triangle', cik: muz, at: .012 }); ton(A4(m) * 2, t, sure * .4, v * .2, { cik: muz }); }
  let pi = 0, olcu = 0, sonraki = 0, zaman1 = null;
  function olcuYaz(p, o, t) { /* o: 0..31, 4 vuruşluk ölçü */
    const v = 60 / p.bpm, i = o % 8, sal = v * p.sal, tur = Math.floor(o / 8), ak = p.ak[i]; const an = b => t + b * v + (b % 1 ? sal : 0);
    basgitar(p.bas[i], an(0), v * 1.4, .2); basgitar(p.bas[i] + (i % 2 ? 7 : 12), an(2.5), v * .9, .13); if (i % 4 === 3) basgitar(p.bas[i] + 5, an(3.5), v * .5, .11);
    const vur = i % 2 ? [.5, 2, 3.5] : [0, 1.5, 3]; vur.forEach((b, j) => ak.forEach((m, q) => piyano(m, an(b) + q * .008, v * (j === 0 ? 1.7 : 1.1), .036, (q - 1.5) * .2)));
    for (let b = 0; b < 4; b++) { hisir(an(b), .04, .018, 'highpass', 7000, .7, { cik: muz }); hisir(an(b + .5), .05, .034, 'highpass', 6200, .7, { cik: muz }); if (b % 2) hisir(an(b), .09, .06, 'bandpass', 1700, .9, { cik: muz }); }
    if (tur === 1 || tur === 3) { const yari = Math.floor(i / 4) * 16, bb = (i % 4) * 4; for (const [b, m, s] of p.ez) if (b >= bb && b < bb + 4) { const kay = yari && b >= 12 ? -2 * (m > 74) : 0; gitar(m + (tur === 3 && yari ? 0 : 0) + kay * 0, an(b - bb), .2, .12); if (tur === 3 && s >= 1) gitar(m - 12, an(b - bb) + .012, .08, -.2); } }
    else if (tur === 2) for (const [b, q] of [[0, 0], [.5, 1], [1, 2], [1.5, 3], [2.5, 2], [3, 1]]) gitar(ak[q] + 12, an(b), .1, q % 2 ? -.35 : .35);
    return 4 * v;
  }
  function muzikBas() { if (zaman1 || !c) return; sonraki = c.currentTime + .15; pi = Math.floor(Math.random() * PARCA.length); olcu = 0; zaman1 = setInterval(() => { if (!c || c.state !== 'running' || S.muzik <= 0) { if (c) sonraki = Math.max(sonraki, c.currentTime + .1); return; } if (sonraki < c.currentTime) sonraki = c.currentTime + .05; while (sonraki < c.currentTime + .7) { sonraki += olcuYaz(PARCA[pi], olcu, sonraki); if (++olcu >= 32) { olcu = 0; pi = (pi + 1) % PARCA.length; sonraki += 2.2; } } }, 180); }
  let sonMs = -1; function muzikSes() { if (!c) return; let k = .5; if (typeof U !== 'undefined') k = U.st === 'menu' ? .7 : U.st === 'pause' ? .22 : typeof panel !== 'undefined' && panel ? .35 : HX.z > GD + .2 ? .3 : .55; const v = S.muzik * k * 2.1; if (Math.abs(v - sonMs) > .002) { sonMs = v; muz.gain.setTargetAtTime(v, c.currentTime, .35); } }
  function ayar(k, v) { if (v != null) { S[k] = Math.min(1, Math.max(0, v)); ayarYaz(); if (c) { if (k === 'efekt') efk.gain.setTargetAtTime(S.efekt * 1.7, c.currentTime, .03); else muzikSes(); } } return S[k]; }
  const cikti = { nota, mirilti, ortam, yagmur, ayar, uyan, _dene(ctx, sn) { const e = [c, ana, efk, muz, yan, gur]; TEL.clear(); kur(ctx); muz.gain.value = .63; let t = .1, o = 0; while (t < sn) t += olcuYaz(PARCA[o < 32 ? 0 : o < 64 ? 1 : 2], o++ % 32, t); return () => { TEL.clear(); [c, ana, efk, muz, yan, gur] = e; }; }, _efekt(ctx, ad) { const e = [c, ana, efk, muz, yan, gur]; kur(ctx); ad === 'adim' || ad === 'diz' ? E[ad]() : E[ad](HX.x + 1, HX.z); [c, ana, efk, muz, yan, gur] = e; }, _ad: () => Object.keys(E), _c: () => c };
  for (const ad in E) cikti[ad] = (...a) => { if (hazir()) try { E[ad](...a); } catch (e) { console.warn('ses', ad, e); } };
  return cikti;
})();
