/*
 * Ses efektleri: dosya gerektirmez, Web Audio ile anında sentezlenir.
 * İleride gerçek ses dosyalarına geçmek istersen sadece bu dosyayı değiştir.
 */
(function (PK) {
  'use strict';

  let ctx = null;
  let master = null;
  let enabled = true;

  function ensure() {
    if (ctx) return ctx;
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);
    return ctx;
  }

  function tone({ freq = 440, to = null, type = 'sine', dur = 0.12, vol = 0.6, delay = 0 }) {
    if (!enabled || !ensure()) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(master);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }

  function noise({ dur = 0.15, vol = 0.3, delay = 0, hp = 800 }) {
    if (!enabled || !ensure()) return;
    const t0 = ctx.currentTime + delay;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t0);
  }

  PK.Audio = {
    unlock() { const c = ensure(); if (c && c.state === 'suspended') c.resume(); },
    setEnabled(v) { enabled = !!v; },
    isEnabled() { return enabled; },

    tap()      { tone({ freq: 520, to: 680, type: 'triangle', dur: 0.08, vol: 0.4 }); },
    toSlot()   { tone({ freq: 330, to: 260, type: 'triangle', dur: 0.12, vol: 0.45 }); },
    toTruck()  { tone({ freq: 600, to: 900, type: 'sine', dur: 0.1, vol: 0.5 }); noise({ dur: 0.06, vol: 0.12, hp: 2000 }); },
    iceCrack() { noise({ dur: 0.18, vol: 0.35, hp: 3000 }); tone({ freq: 1400, to: 900, type: 'square', dur: 0.05, vol: 0.12 }); },
    blocked()  { tone({ freq: 180, to: 140, type: 'sawtooth', dur: 0.15, vol: 0.25 }); },
    truckGo()  { tone({ freq: 392, type: 'square', dur: 0.09, vol: 0.18 }); tone({ freq: 523, type: 'square', dur: 0.12, vol: 0.18, delay: 0.1 }); noise({ dur: 0.35, vol: 0.08, hp: 200, delay: 0.05 }); },
    win()      { [523, 659, 784, 1047].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.22, vol: 0.4, delay: i * 0.09 })); },
    fail()     { [392, 330, 262].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.25, vol: 0.35, delay: i * 0.12 })); },
    coin()     { tone({ freq: 988, type: 'square', dur: 0.06, vol: 0.15 }); tone({ freq: 1319, type: 'square', dur: 0.12, vol: 0.15, delay: 0.06 }); },
    click()    { tone({ freq: 800, type: 'sine', dur: 0.05, vol: 0.3 }); }
  };
})(globalThis.PK = globalThis.PK || {});
