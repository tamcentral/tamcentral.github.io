/*
 * SEVİYE ÜRETİCİ
 * ---------------------------------------------------------------
 * Her seviye, seviye numarasından türetilen tohumla (seed) üretilir:
 * Seviye 37 her açılışta, her cihazda aynıdır. Elle seviye tasarlamana gerek yok.
 *
 * TEKRARA DÜŞMEMEK İÇİN her seviyede şunlar değişir:
 *  - Boyut: renk, kamyon ve sütun sayısı seviyeye göre yavaşça artar ama her seviyede biraz oynar
 *  - Yığın şekli: düz, piramit, vadi, merdiven, zikzak, kuleler, rastgele
 *  - Seviye türü: normal, rahat (nefes aldıran), büyük, dar depo (4 yuva), geniş depo (6 yuva)
 *  - Mekanikler: buzlu, gizli, gizli kamyon, kilitli koli; açıldıktan sonra karışık gelir
 *  - Zorluk: her 5. seviye "Zor", her 10. "Süper Zor"
 *
 * Çözülebilirlik GARANTİSİ nasıl sağlanıyor?
 *  1) Önce kamyon sırası seçilir.
 *  2) "Kusursuz oyuncunun" kutuları alacağı sıra oluşturulur (önce 1. kamyonun 3 kutusu, sonra 2.nin ...).
 *  3) Bu sıra biraz karıştırılır: bazı kutular erken gelir ve yuvada beklemek zorunda kalır.
 *     Karışık sıra, yuva sınırını aşmıyorsa kabul edilir (simülasyonla kontrol).
 *  4) Sıradaki kutular sütunlara dağıtılır; her sütunda erken alınacak kutu üste konur.
 *     Anahtarlar, açtıkları kilitten ÖNCE alınacak kutulara konur.
 *  5) Son olarak gerçek Board ile oynatılıp doğrulanır.
 */
(function (PK) {
  'use strict';

  const { createRng, clamp } = PK.Utils;

  // Yeni mekaniklerin ilk göründüğü seviyeler (o seviye tanıtım seviyesidir)
  const MECHANICS = [
    { id: 'ice', from: 16, name: 'Buzlu Koli', tip: 'Önce buzu kır: iki dokunuş!' },
    { id: 'hidden', from: 24, name: 'Gizli Koli', tip: 'Gri koliler üste gelince rengi açılır.' },
    { id: 'mystery', from: 32, name: 'Gizli Kamyon', tip: 'Sıradaki kamyonların rengi sürpriz!' },
    { id: 'lock', from: 40, name: 'Kilitli Koli', tip: 'Aynı renk anahtarlı koliyi al, kilit açılır.' }
  ];

  const SHAPES = ['flat', 'pyramid', 'valley', 'stairsUp', 'stairsDown', 'zigzag', 'towers', 'random'];

  const KIND_INFO = {
    breather: 'Rahat seviye: biraz nefes al!',
    big: 'Büyük teslimat: kamyon çok!',
    narrow: 'Dar depo: sadece 4 yuva var!',
    wide: 'Geniş depo: 6 yuva, ama koliler karışık!'
  };

  function tierOf(level) {
    if (level % 10 === 0) return 'superHard';
    if (level % 5 === 0) return 'hard';
    return 'normal';
  }

  function introOf(level) {
    const m = MECHANICS.find(x => x.from === level);
    return m ? m.id : null;
  }

  function kindOf(level, rng) {
    const tier = tierOf(level);
    const r = rng.next();
    if (introOf(level)) return 'normal';
    if (tier === 'normal' && level % 7 === 3) return 'breather';
    if (level >= 12 && r < 0.14) return 'big';
    if (level >= 25 && tier === 'normal' && r < 0.24) return 'narrow';
    if (level >= 25 && r < 0.32) return 'wide';
    return 'normal';
  }

  // Aynı şekil art arda gelmesin
  function shapeOf(level) {
    if (level < 6) return 'flat';
    const pick = l => SHAPES[createRng(l * 31 + 7).int(0, SHAPES.length - 1)];
    const s = pick(level);
    return s === pick(level - 1) ? SHAPES[(SHAPES.indexOf(s) + 1) % SHAPES.length] : s;
  }

  // Zorluk eğrisi: buradaki sayılarla oynayarak oyunun zorluğunu ayarlarsın.
  function paramsFor(level) {
    const tier = tierOf(level);
    const rng = createRng(level * 7919 + 17);

    // İlk seviyeler öğretici, elle ayarlı
    const tutorial = {
      1: { colors: 2, truckCounts: [1, 1], columns: 3, perturb: 0, window: 1 },
      2: { colors: 3, truckCounts: [1, 1, 1], columns: 4, perturb: 0.1, window: 2 },
      3: { colors: 3, truckCounts: [1, 1, 1], columns: 4, perturb: 0.25, window: 2 }
    }[level];
    const slot0 = PK.CONFIG.BASE_SLOTS;
    if (tutorial) {
      return { ...tutorial, tier: 'normal', kind: 'tutorial', shape: 'flat', intro: null, slotCount: slot0, maxBuffer: slot0 - 2,
        mechanics: [], iceRate: 0, hiddenRate: 0, locks: 0, mystery: false };
    }

    const kind = kindOf(level, rng);
    const intro = introOf(level);
    const prog = 1 - Math.exp(-level / 55);            // 0'dan 1'e yavaşça yükselir
    const jit = () => rng.next() * 2 - 1;               // -1..1 arası oynama

    let colors = Math.round(3 + prog * 5 + jit() * 1.2);
    let totalTrucks = Math.round(4 + prog * 11 + jit() * 2.5);
    let columns = Math.round(4 + prog * 4.5 + jit() * 1.3);
    let perturb = 0.22 + prog * 0.26 + rng.next() * 0.06;
    let window = 2 + Math.round(prog * 2);
    let slotCount = slot0;

    switch (kind) {
      case 'breather': colors -= 2; totalTrucks = Math.min(totalTrucks, 5 + Math.round(prog * 3)); perturb *= 0.5; columns -= 1; break;
      case 'big': totalTrucks += 5; perturb *= 0.8; columns += 1; break;
      case 'narrow': slotCount = 4; perturb *= 0.75; break;
      case 'wide': slotCount = 6; perturb += 0.1; window += 1; break;
    }
    if (tier === 'hard') { perturb += 0.12; window += 1; }
    if (tier === 'superHard') { perturb += 0.2; window += 1; colors += 1; }
    if (intro) perturb *= 0.8;

    colors = clamp(colors, 3, 8);
    totalTrucks = clamp(totalTrucks, colors, 20);
    // Renk başına kamyon sayısı eşit değil: bazı renkler daha sık gelir
    const truckCounts = new Array(colors).fill(1);
    for (let i = colors; i < totalTrucks; i++) truckCounts[rng.int(0, colors - 1)]++;

    const maxBuffer = tier === 'superHard' ? slotCount : slotCount - 1;

    // Mekanikler: tanıtım seviyesinde sadece yenisi, sonra açılanlardan rastgele en fazla 2 tanesi
    const unlocked = MECHANICS.filter(m => level > m.from).map(m => m.id);
    let mechanics = [];
    if (intro) mechanics = [intro];
    else if (kind !== 'breather') {
      mechanics = rng.shuffle(unlocked.slice()).filter(() => rng.chance(0.4)).slice(0, 2);
    }
    const has = id => mechanics.includes(id);

    return {
      tier, kind, intro, shape: shapeOf(level), slotCount, maxBuffer,
      colors, truckCounts, columns: clamp(columns, 3, 9), perturb, window, mechanics,
      iceRate: has('ice') ? 0.1 + rng.next() * 0.1 : 0,
      hiddenRate: has('hidden') ? 0.12 + rng.next() * 0.1 : 0,
      locks: has('lock') ? (intro ? 1 : rng.int(1, 3)) : 0,
      mystery: has('mystery')
    };
  }

  // Bir alım sırasının yuva sınırını aşmadan bitip bitmediğini simüle eder
  function simulate(seq, trucks, maxBuffer, capacity) {
    let ti = 0, load = 0, peak = 0;
    const buffer = [];
    const settle = () => {
      while (load >= capacity) {
        ti++; load = 0;
        if (ti >= trucks.length) return;
        for (let i = 0; i < buffer.length && load < capacity;) {
          if (buffer[i] === trucks[ti]) { buffer.splice(i, 1); load++; } else i++;
        }
      }
    };
    for (const c of seq) {
      if (ti < trucks.length && c === trucks[ti]) { load++; settle(); }
      else { buffer.push(c); peak = Math.max(peak, buffer.length); if (buffer.length > maxBuffer) return { ok: false, peak }; }
    }
    return { ok: ti >= trucks.length, peak };
  }

  function buildTrucks(rng, colorsUsed, counts) {
    const trucks = [];
    colorsUsed.forEach((c, i) => { for (let k = 0; k < counts[i]; k++) trucks.push(c); });
    // Aynı renk art arda gelmesin (mümkün olduğunca)
    for (let attempt = 0; attempt < 30; attempt++) {
      rng.shuffle(trucks);
      let ok = true;
      for (let i = 1; i < trucks.length; i++) if (trucks[i] === trucks[i - 1]) { ok = false; break; }
      if (ok || colorsUsed.length < 2) break;
    }
    return trucks;
  }

  function perturbSequence(rng, base, trucks, p, capacity) {
    for (let attempt = 0; attempt < 40; attempt++) {
      const s = base.slice();
      const prob = p.perturb * (1 - attempt / 40);
      for (let i = 1; i < s.length; i++) {
        if (rng.chance(prob)) {
          const k = rng.int(1, p.window);
          const j = Math.max(0, i - k);
          const [el] = s.splice(i, 1);
          s.splice(j, 0, el);
        }
      }
      const sim = simulate(s, trucks, p.maxBuffer, capacity);
      if (sim.ok) return { seq: s, peak: sim.peak };
    }
    return { seq: base.slice(), peak: 0 };
  }

  // Yığın şekli: her sütunun göreli yüksekliği
  function shapeWeights(shape, n, rng) {
    const mid = (n - 1) / 2;
    return Array.from({ length: n }, (_, c) => {
      switch (shape) {
        case 'pyramid': return 1 + (mid - Math.abs(c - mid));
        case 'valley': return 1 + Math.abs(c - mid);
        case 'stairsUp': return 1 + c * 0.8;
        case 'stairsDown': return 1 + (n - 1 - c) * 0.8;
        case 'zigzag': return c % 2 ? 1 : 2.2;
        case 'towers': return (c === 0 || c === n - 1 || Math.abs(c - mid) < 0.6) ? 3 : 1;
        case 'random': return 0.6 + rng.next() * 1.6;
        default: return 1;
      }
    });
  }

  function distribute(rng, seq, nCols, shape) {
    const total = seq.length;
    const w = shapeWeights(shape, nCols, rng);
    const sw = w.reduce((a, b) => a + b, 0);
    const maxH = Math.max(3, Math.min(10, Math.ceil((total / nCols) * 2.2)));
    const target = w.map(x => (total * x) / sw);
    const h = target.map(t => clamp(Math.floor(t), 1, maxH));
    let diff = total - h.reduce((a, b) => a + b, 0);
    while (diff > 0) {      // eksikleri hedefin en çok altında kalan sütuna ekle
      let best = -1, bv = -Infinity;
      h.forEach((v, c) => { if (v < maxH && target[c] - v > bv) { bv = target[c] - v; best = c; } });
      if (best < 0) break;
      h[best]++; diff--;
    }
    while (diff < 0) {      // fazlaları hedefin en çok üstündekinden al
      let best = -1, bv = -Infinity;
      h.forEach((v, c) => { if (v > 1 && v - target[c] > bv) { bv = v - target[c]; best = c; } });
      if (best < 0) break;
      h[best]--; diff++;
    }

    const order = [];
    h.forEach((k, c) => { for (let i = 0; i < k; i++) order.push(c); });
    rng.shuffle(order);
    const colSeq = Array.from({ length: nCols }, () => []);
    seq.forEach((box, i) => colSeq[order[i]].push(box));
    // Sütun yığını: alttan üste = alım sırasının tersi (ilk alınacak en üstte)
    return { columns: colSeq.map(s => s.slice().reverse()), assign: order };
  }

  // Kilit + anahtar çiftleri: anahtar, kilitten önce alınacak bir koliye konur
  function addLocks(rng, seqBoxes, assign, count) {
    const n = seqBoxes.length;
    const plain = b => b.type === 'normal' && !b.lockGroup && !b.keyGroup;
    for (let g = 1; g <= count; g++) {
      const lockCands = [];
      for (let j = Math.max(3, Math.floor(n * 0.25)); j < n; j++) if (plain(seqBoxes[j])) lockCands.push(j);
      if (!lockCands.length) return;
      const j = rng.pick(lockCands);
      const keyCands = [];
      for (let i = 0; i <= j - 2; i++) if (assign[i] !== assign[j] && plain(seqBoxes[i])) keyCands.push(i);
      if (!keyCands.length) continue;
      const i = rng.pick(keyCands);
      seqBoxes[j].lockGroup = g;
      seqBoxes[i].keyGroup = g;
    }
  }

  function generate(level) {
    const capacity = PK.CONFIG.TRUCK_CAPACITY;
    const p = paramsFor(level);
    const seed = (level * 2654435761) ^ 0x5eed;
    const rng = createRng(seed);

    for (let tryNo = 0; tryNo < 6; tryNo++) {
      const palette = rng.shuffle([...Array(PK.CONFIG.COLORS.length).keys()]);
      const colorsUsed = palette.slice(0, p.colors);
      const trucks = buildTrucks(rng, colorsUsed, p.truckCounts);

      let id = 1;
      const base = [];
      for (const t of trucks) for (let i = 0; i < capacity; i++) base.push({ id: id++, color: t, type: 'normal', ice: 0, lockGroup: 0, keyGroup: 0 });

      const pp = tryNo >= 4 ? { ...p, perturb: p.perturb * 0.3 } : p;
      const pert = perturbSequence(rng, base.map(b => b.color), trucks, pp, capacity);
      const pools = {};
      for (const b of base) (pools[b.color] = pools[b.color] || []).push(b);
      const seqBoxes = pert.seq.map(c => pools[c].shift());

      // Sütun sayısı: çok yüksek yığın olmasın diye en az (koli / 7)
      const nCols = clamp(Math.max(p.columns, Math.ceil(seqBoxes.length / 7)), 1, Math.min(9, seqBoxes.length));
      const { columns, assign } = distribute(rng, seqBoxes, nCols, tryNo >= 5 ? 'flat' : p.shape);

      // Özel koliler (en üstteki gizli olamaz)
      for (const col of columns) {
        col.forEach((b, i) => {
          const isTop = i === col.length - 1;
          if (p.iceRate && rng.chance(p.iceRate)) { b.type = 'ice'; b.ice = 1; }
          else if (!isTop && p.hiddenRate && rng.chance(p.hiddenRate)) b.type = 'hidden';
        });
      }
      if (p.locks) addLocks(rng, seqBoxes, assign, p.locks);

      const data = {
        level, seed, tier: p.tier, kind: p.kind, shape: p.shape, intro: p.intro,
        mechanics: p.mechanics, mystery: p.mystery, params: p,
        columns, trucks, slotCount: p.slotCount, difficulty: pert.peak
      };
      if (verify(data, seqBoxes.map((b, i) => assign[i]))) {
        data.solution = assign; // ipucu sistemi için saklanır
        return data;
      }
    }
    throw new Error('Seviye üretilemedi: ' + level);
  }

  // Üretilen seviyeyi gerçek kurallarla oynatıp bittiğini doğrular
  function verify(data, assign) {
    const v = PK.Board.validate(data, PK.CONFIG.TRUCK_CAPACITY);
    if (!v.ok) return false;
    const b = new PK.Board(data);
    for (const col of assign) {
      let r = b.tap(col);
      while (r.ok && r.events.length && r.events[0].type === 'iceCrack') r = b.tap(col);
      if (!r.ok) return false;
    }
    return b.status === 'won';
  }

  function mechanicInfo(id) { return MECHANICS.find(m => m.id === id) || null; }
  function kindInfo(kind) { return KIND_INFO[kind] || null; }

  PK.LevelGenerator = { generate, paramsFor, tierOf, simulate, verify, mechanicInfo, kindInfo, MECHANICS, SHAPES };
})(globalThis.PK = globalThis.PK || {});
