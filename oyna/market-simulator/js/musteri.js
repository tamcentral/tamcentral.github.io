/* Market Kur — müşteriler.
   Görünüş, yürüme (yan yana geçme, kestirme yol), raf başı, soru sorma, sıra, sabır, yorum.
   Bu dosya ana oyundan önce yüklenir, içindekiler oyun sırasında çalışır. */

/* --- görünüşler --- */
const PC = (() => {
  const UST = ['#d8553a', '#3f7fd0', '#7a5ad8', '#e0a92e', '#36a090', '#c8c9d2', '#b8456e', '#4a8a4a', '#30405e', '#e8e4da', '#8c3b2e', '#5f8fb8'], ALT = ['#2c3a58', '#3a3a44', '#6a5238', '#1f2a3c', '#7a7f8a', '#4d5a3c'], SAC = ['#2a1a12', '#4a2c18', '#8a5a2a', '#c89a4a', '#1a1614', '#6e2f1c', '#3a2a20'], TEN = ['#e8b48c', '#d79a6c', '#c08050', '#f0c4a0', '#a86c44', '#8a5836'], AYK = ['#f0f0f2', '#2a2a30', '#8a3a2a', '#3d5a8a'], ORT = ['#7a4a7c', '#2f6f74', '#a8443c', '#3d568c', '#8a7a3c'], HRK = ['#8c5a6a', '#4f6b52', '#3f4a66', '#9a7a4a', '#6b3f3a'], CAN = ['#7a3f24', '#2a2a30', '#a8443c', '#c8a878'];
  const E1 = ['sacE1', 'sacE2', 'sacE3'], K1 = ['sacK1', 'sacK2', 'sacK3'];
  return Array.from({ length: 40 }, (_, i) => {
    const tip = 'EKEKYEKKEY'[i % 10], o = { tip, ust: UST[i * 5 % 12], alt: ALT[i * 5 % 6], sac: SAC[i * 3 % 7], ten: TEN[i * 5 % 6], ayk: AYK[i * 3 % 4] };
    if (tip === 'E') { o.sacT = E1[(i + (i / 10 | 0)) % 3]; if (i % 4 === 0) o.sakal = 1; else if (i % 5 === 2) o.biyik = 1; if (i % 7 === 3) o.gozluk = 1; o.giysi = ['', 'tisort', 'cizgili', 'hirka', 'tisort'][(i * 3 + (i / 10 | 0)) % 5]; }
    else if (tip === 'K') { o.giysi = ['cizgili', 'tisort', 'hirka', ''][(i + (i / 10 | 0)) % 4]; if (i % 3 !== 1) o.canta = CAN[i % 4]; if (i % 8 === 6) o.etek = 1; o.sacT = K1[(i + (i / 10 | 0)) % 3]; if (i % 7 === 3) o.gozluk = 1; }
    else { const kadin = (i / 5 | 0) % 2 === 1; o.sac = ['#d6d4ce', '#b9b6b0', '#8f8c88'][i % 3]; if (kadin) { o.kadin = 1; o.etek = 1; o.giysi = 'hirka'; o.biyik = 0; o.gozluk = i % 3 === 0 ? 1 : 0; if (i % 4 < 2) o.ortu = ORT[(i / 10 | 0) % 5]; else o.sacT = 'sacK4'; } else if (i % 4 > 1) { o.sacT = 'sacE3'; o.sakal = 1; } }
    o.hirka = HRK[(i * 2 + (i / 10 | 0)) % 5]; if (o.hirka === o.ust) o.ust = '#e8e4da'; return o;
  });
})();
const AD_M = { E: ['Ali', 'Mehmet', 'Emre', 'Can', 'Burak', 'Murat', 'Serkan', 'Okan', 'Yusuf', 'Hakan', 'Onur', 'Tolga'], K: ['Ayşe', 'Zeynep', 'Elif', 'Merve', 'Selin', 'Derya', 'Esra', 'Buse', 'Gamze', 'Sibel', 'Ceren', 'İrem'], YE: ['Hasan Amca', 'Rıza Dede', 'Kemal Amca', 'İsmail Dede', 'Necati Amca'], YK: ['Hatice Teyze', 'Emine Teyze', 'Nuran Teyze', 'Fatma Teyze', 'Sevim Teyze'] };

/* --- huylar: hiz yürüyüş, sab sabır (sn), bak raf başında kalma, para fiyata bakma, cok alınan çeşit --- */
const HUY = {
  normal: { hiz: 1, sab: 58, bak: 1, para: 1, cok: 1 },
  acele: { hiz: 1.32, sab: 38, bak: .45, para: .6, cok: .7 },
  tutumlu: { hiz: .95, sab: 62, bak: 1.7, para: 1.7, cok: .9 },
  rahat: { hiz: .86, sab: 78, bak: 1.45, para: .8, cok: 1.35 },
  yasli: { hiz: .68, sab: 86, bak: 1.5, para: 1.25, cok: .9 },
};
const UZAKTAN = 18, KISI = .5; /* kaldırımda belirdikleri uzaklık; iki kişi arasındaki en az boşluk */
const sec1 = L => L[Math.floor(Math.random() * L.length)], arada = (a, b) => a + Math.random() * (b - a);

/* --- gelen müşteri --- */
function musteri(ozel) {
  const acik = UR.map((_, i) => i).filter(i => UR[i][6] <= sev()), var_ = [...new Set(K.es.filter(e => e.u != null && e.n > 0).map(e => e.u))];
  const kul = new Set(MU.map(m => m.gor)), bos = PC.map((_, i) => i).filter(i => !kul.has(i)), gor = bos.length ? sec1(bos) : Math.floor(Math.random() * PC.length), pk = ozel || PC[gor], ist = OLAY.istek();
  const r = Math.random(), huy = pk.tip === 'Y' ? 'yasli' : r < .2 ? 'acele' : r < .38 ? 'tutumlu' : r < .55 ? 'rahat' : 'normal', H = HUY[huy];
  const n = Math.max(1, Math.round((1 + Math.floor(Math.random() * Math.min(4, 1 + sev() * .6 + Math.random()))) * H.cok)), L = [];
  for (let i = 0; i < n; i++) { const u = Math.random() < .86 && var_.length ? sec1(var_) : sec1(acik); if (!L.includes(u)) L.push(u); } if (ist != null && Math.random() < .6 && !L.includes(ist)) L.unshift(ist);
  const g = SAHNE.kahraman(pk, true), sol = Math.random() < .5, boy = pk.tip === 'Y' ? arada(.92, .97) : pk.tip === 'K' ? arada(.93, 1) : arada(.98, 1.06); g.scale.set(boy * arada(.97, 1.06), boy, boy * arada(.97, 1.04)); scene.add(g);
  const ses = pk.tip === 'Y' && pk.kadin ? 'K' : pk.tip, m = { g, gor, huy, H, L, sep: [], hal: 'gir', x: sol ? -UZAKTAN : GW + UZAKTAN, z: GD + arada(2.1, 3.3), a: sol ? -PI / 2 : PI / 2, v: arada(1.75, 2.1) * H.hiz, hz: 0, yol: null, bek: 0, sab: 0, sabM: H.sab, bal: null, balT: 0, sol, tip: ses, ses: (pk.kadin ? .8 : 1) * arada(.9, 1.1), ad: sec1(AD_M[pk.tip === 'Y' ? pk.kadin ? 'YK' : 'YE' : pk.tip]), duy: .25, not: {}, dn: 0, sor: Math.random() < (gun0.gr && gun0.gr.some(q => q.k === 'yardim' && !q.ok) ? .3 : .13), dikkat: Math.random() < .55 };
  m.yol = yol([m.x, m.z], [DX + arada(.6, 1.4), GD - .7]) || []; MU.push(m); gun0.mus++; if (!ozel && !demo && pk.tip === 'K' && Math.random() < .22) ESNAF.cocukEkle(m); return m;
}
const bal = (m, s, t = 2.2, duygu) => { m.bal = s; m.balT = t; if (duygu == null) duygu = /😍|😊|sağ ol|thanks/i.test(s) ? 1 : /😠|💸|yok mu|none|Eksik|short|tutmadı|yanlış/i.test(s) ? -1 : 0; SES.mirilti(m, duygu); };
const puan = d => { K.puan = Math.max(1, Math.min(5, K.puan + d)); };
const hisset = (m, d, neden) => { m.duy += d; if (neden && !m.not[neden]) m.not[neden] = Math.abs(d); };
const ifade = (m, n, s) => m.g.userData.ifade(n, s), poz = (m, p) => m.g.userData.poz(p);

/* --- yorum: her müşteri çıkarken yıldız verir, puan bunların ortalamasına yavaşça kayar --- */
const susleme = () => Math.min(.45, K.es.reduce((a, e) => a + (DL[e.t].sus || 0), 0)) + SUSLE.puan();
function yorum(m, y) {
  if (m.yor) return; m.yor = 1; const g = y ?? Math.max(1, Math.min(5, 3.55 + m.duy + susleme())); K.puan = Math.max(1, Math.min(5, K.puan + (g - K.puan) * .045)); if (g >= 3.7 && gun0 && m.odedi) gun0.mut = (gun0.mut || 0) + 1;
  const Y = { yok: [`${T(...UR[m.not.yokU ?? 0][0])} bulamadım`, `No ${UR[m.not.yokU ?? 0][0][1]}`], pahali: [`${T(...UR[m.not.pahaliU ?? 0][0])} çok pahalı`, `${UR[m.not.pahaliU ?? 0][0][1]} costs too much`], bekle: ['Kasada çok bekledim', 'Waited ages at the till'], hata: ['Kasada hesabı şaşırdılar', 'They got the bill wrong'], ucuz: ['Fiyatlar çok iyi', 'Great prices'], hizli: ['Kasada hiç beklemedim', 'No wait at the till'], yardim: ['Sahibi çok ilgili', 'The owner is so helpful'], cay: ['Çay ikram ettiler, bayıldım', 'They served me tea!'], veresiye: ['Deftere yazdı, sağ olsun', 'Let me pay later, bless them'], pazarlik: ['Pazarlıkta kırmadı beni', 'They haggled with me'], kaygan: ['Yer ıslaktı, az kalsın düşüyordum', 'Slippery floor, nearly fell'], bakan: ['Soru sordum, bakan olmadı', 'Nobody answered my question'] };
  const iyi = { ucuz: 1, hizli: 1, yardim: 1, cay: 1, veresiye: 1, pazarlik: 1 }, N = Object.keys(m.not).filter(k => Y[k] && !!iyi[k] === g >= 3.7).sort((a, b) => m.not[b] - m.not[a])[0];
  if (gun0) (gun0.yor = gun0.yor || []).push({ ad: m.ad, y: Math.round(g), s: N ? T(...Y[N]) : g >= 3.7 ? T('Güzel market, yine gelirim', 'Nice shop, will be back') : T('Eh işte', 'So-so') });
  if (gun0 && gun0.yor.length > 40) gun0.yor.shift();
}

/* --- yürüme --- */
/* iki nokta arası boş mu (gövde payıyla) */
function bosMu(a, b, r = .24) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / .14)); for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; for (const [p, q] of [[-r, -r], [r, -r], [-r, r], [r, r]]) if (eng(Math.floor(x + p), Math.floor(z + q))) return false; } return true; }
/* kare kare yolu kestirmeye çevirir */
function duzle(a, Y) { const o = []; let p = a, i = 0; while (i < Y.length) { let j = Math.min(Y.length - 1, i + 14); while (j > i && !bosMu(p, Y[j])) j--; o.push(Y[j]); p = Y[j]; i = j + 1; } return o; }
const don = (m, h, dt, k = 9) => { let q = h - m.a; while (q > PI) q -= 2 * PI; while (q < -PI) q += 2 * PI; m.a += q * Math.min(1, dt * k); };
const bosta = (x, z, r = .2) => !(eng(Math.floor(x - r), Math.floor(z - r)) || eng(Math.floor(x + r), Math.floor(z - r)) || eng(Math.floor(x - r), Math.floor(z + r)) || eng(Math.floor(x + r), Math.floor(z + r)));
function yuru(m, dt) {
  if (!m.yol || !m.yol.length) return true; if (m.yol !== m.yolD) { m.yolD = m.yol = duzle([m.x, m.z], m.yol); m.tk = 0; m.enY = 1e9; }
  const son = m.yol.length === 1, [a, b] = m.yol[0], dx = a - m.x, dz = b - m.z, d = Math.hypot(dx, dz);
  if (d < (son ? .05 : .26)) { m.yol.shift(); if (son) return true; m.enY = 1e9; return yuru(m, 0); }
  /* takılma: hedefe yaklaşamıyorsa bir süre kimseye yol verme */
  if (d < m.enY - .06) { m.enY = d; m.tk = 0; } else if ((m.tk += dt) > 1.3) { m.tk = 0; m.enY = 1e9; m.hay = 1.4; }
  m.hay = Math.max(0, (m.hay || 0) - dt); let ux = dx / d, uz = dz / d, sx = 0, sz = 0, yv = 1;
  if (!m.hay) for (const o of m.dikkat && lekeL.length ? kisiler().concat(lekeL) : kisiler()) {
    if (o === m || o.uz) continue; const px = m.x - o.x, pz = m.z - o.z, q = Math.hypot(px, pz) || .01; if (q > 1.25) continue; const on = -(px * ux + pz * uz) / q; if (on < -.15 && q > KISI) continue;
    const g = (1.25 - q) / .75, sag = px * -uz + pz * ux >= -.12 ? 1 : -1; /* önündekinin sağından geç */ sx += -uz * sag * g * .85 + px / q * g * .55; sz += ux * sag * g * .85 + pz / q * g * .55; if (on > .7 && q < .85) yv = Math.min(yv, .45);
  }
  /* son adımlarda yana kaçma payını azalt ki yerine otursun */
  const w = son ? Math.min(1, d / .9) : 1; ux += sx * w; uz += sz * w; const L = Math.hypot(ux, uz) || 1; ux /= L; uz /= L; m.hzT = m.v * yv * (son && d < .5 ? .55 + d * .9 : 1); m.hzG = (m.hzG ?? m.v * .6) + (m.hzT - (m.hzG ?? 0)) * Math.min(1, dt * 7); const s = Math.min(d, m.hzG * dt);
  const nx = m.x + ux * s, nz = m.z + uz * s, ic = !bosta(m.x, m.z, .18); if (ic || m.hay || bosta(nx, nz, .18)) { m.x = nx; m.z = nz; } else if (bosta(nx, m.z, .18)) m.x = nx; else if (bosta(m.x, nz, .18)) m.z = nz; else { m.x += dx / d * s; m.z += dz / d * s; }
  don(m, Math.atan2(-ux, -uz), dt); m.hz = m.hzG; return false;
}
/* yürürken dikkat edilen herkes: müşteriler, sen, rafçı */
let kisiL = [], lekeL = [], kisiZ = -1; const benK = { x: 0, z: 0 };
function kisiler() { if (kisiZ !== zaman) { kisiZ = zaman; benK.x = HX.x; benK.z = HX.z; benK.uz = KASA.acik() || HX.z > GD + 4; kisiL = MU.concat(benK); kisiL = kisiL.concat(elemanlar()); lekeL = (K.le || []).map(l => ({ x: l.x, z: l.z })); } return kisiL; }

/* --- sıra: kasanın önünden boş yerlere doğru kıvrılarak uzar --- */
let siraD = null, siraC = new Map();
function siraY(k, i) {
  if (siraD !== DO) { siraD = DO; siraC = new Map(); } const ah = [k.x, k.z, k.r].join(); let S = siraC.get(ah); if (!S) siraC.set(ah, S = siraKur(k)); if (i < S.length) return S[i].slice();
  const s = S[S.length - 1], a = i * 2.4, q = [s[0] + Math.cos(a) * .55, s[1] + Math.sin(a) * .55]; return bosta(q[0], q[1], .22) ? q : s.slice();
}
function siraKur(k) {
  const bas = onu(k, .95), [a, b] = on(k), t = k.r * PI / 2, bant = [-Math.cos(t), Math.sin(t)], YN = [bant, [a, b], [-bant[0], -bant[1]], [-a, -b]], raf = K.es.filter(e => DL[e.t].cap || e.t === 'kasa' && e !== k).map(e => onu(e, .95));
  const kapida = p => p[1] > GD - 1.1 && p[0] > DX - .3 && p[0] < DX + 2.3; let en = [bas], son = 0;
  for (const siki of [1, 0]) {
    const ara = (S, yn) => { if (S.length > en.length) en = S.slice(); if (S.length >= 8 || ++son > 4000) return S.length >= 8; const p = S[S.length - 1]; for (const j of [yn, 0, 1, 2, 3].filter((q, i, L) => L.indexOf(q) === i)) { const q = [p[0] + YN[j][0] * .78, p[1] + YN[j][1] * .78]; if (q[1] > GD - .3 || !bosMu(p, q, .25) || S.some(z => Math.hypot(z[0] - q[0], z[1] - q[1]) < .74)) continue; if (siki && (kapida(q) || raf.some(z => Math.hypot(z[0] - q[0], z[1] - q[1]) < .5))) continue; if (ara([...S, q], j)) return true; } return false; };
    son = 0; ara([bas], 0); if (en.length >= 5) break;
  } return en;
}
const siradaki = k => MU.filter(q => q.ks === k && q.hal === 'sira').sort((a, b) => a.sn - b.sn);

/* --- karar: sıradaki ürün, kasa ya da çıkış --- */
function sonraki(m) {
  poz(m); while (m.L.length) {
    const u = m.L.shift(), E = K.es.filter(e => e.u === u && e.n > 0);
    if (!E.length) { bal(m, UR[u][7] + ' ' + T('yok mu?', 'none?')); hisset(m, m.not.yok ? -.22 : -.5, 'yok'); m.not.yokU ??= u; ifade(m, 3, 2.4); poz(m, 'omuz'); m.bek = 1.25; m.hal = 'dus'; return; }
    /* arada sırada yerini sana sorar */
    if (m.sor && !demo && K.adim >= 4 && !KASA.acik() && HX.z < GD && Math.hypot(HX.x - m.x, HX.z - m.z) < 9) { m.sor = 0; m.L.unshift(u); m.soru = u; m.hal = 'sor'; m.bek = 15; bal(m, UR[u][7] + ' ' + T(...UR[u][0]) + ' ' + T('nerede?', '– where?'), 15, 0); return; }
    const uz = e => Math.hypot(mer(e)[0] - m.x, mer(e)[1] - m.z), e = E.sort((a, b) => uz(a) + rafta(a, m) * 3 - uz(b) - rafta(b, m) * 3)[0];
    if (rafta(e, m) > 1 && (m.dn = (m.dn || 0) + 1) < 9) { if (m.L.length && m.dn % 2) { m.L.push(u); continue; } m.L.unshift(u); m.hal = 'dus'; m.bek = arada(.8, 1.5); return; }
    const S = [-.42, .42].map(s => ({ s, d: MU.some(q => q !== m && q.he === e && q.yer === s && (q.hal === 'rafa' || q.hal === 'bak')) ? 1 : 0, r: Math.random() })).sort((a, b) => a.d - b.d || a.r - b.r)[0].s, p = onu(e, e.t === 'stand' ? .98 : e.t === 'raf' || e.t === 'dolap' ? .92 : .96), [oa, ob] = on(e); p[0] += Math.abs(ob) * S; p[1] += Math.abs(oa) * S;
    const y = yol([m.x, m.z], p); if (!y) continue; Object.assign(m, { yol: y, he: e, hu: u, yer: S, hal: 'rafa', as: 0 }); return;
  }
  m.he = null; if (JET.sec(m)) return; if (m.sep.length) { const k = K.es.filter(e => e.t === 'kasa'); if (!k.length) { git(m, 1); return; } m.ks = k.sort((a, b) => siradaki(a).length - siradaki(b).length)[0]; m.hal = 'sira'; m.sab = 0; m.sn = performance.now(); m.syol = null; } else git(m, 0);
}
const rafta = (e, m) => MU.filter(q => q !== m && q.he === e && (q.hal === 'rafa' || q.hal === 'bak')).length;

/* --- çıkış --- */
function git(m, kizgin) {
  if (m.hal === 'cik') return; JET.bitir(m); m.hirsiz = null; m.isaret = 0; if (kizgin) { gun0.kiz++; m.duy = -3; bal(m, '😠 ' + sec1([T('Bir daha gelmem!', 'Never again!'), T('Bu ne ya!', 'Unbelievable!'), T('Olmaz böyle!', 'No way!')]), 3, -1); m.g.userData.yuz = 2; hisset(m, 0, 'bekle'); m.not.bekle = 9; yorum(m, 1); }
  if (m.sep.length) { for (const s of m.sep) { const e = K.es.find(q => q.u === s.u && q.n < DL[q.t].cap); if (e) e.n++; } m.sep = []; urun(); }
  if (!kizgin) { yorum(m); m.g.userData.yuz = m.duy > .3 ? 1 : m.duy < -.35 ? 3 : 0; } poz(m); m.hal = 'cik'; m.he = m.ks = null; m.syol = null; if (kizgin) m.v *= 1.15; m.yol = yol([m.x, m.z], [m.sol ? GW + UZAKTAN : -UZAKTAN, GD + arada(2.2, 3.3)]) || [[m.x, GD + 3]];
}
/* ödeme bitti */
function memnun(m, hata) { m.odedi = 1; SURPRIZ.odedi(m, hata); SUSLE.ekSatis(m);
  if (hata) hisset(m, -.35, 'hata'); else if (m.sab < m.sabM * .28) hisset(m, .42, "hizli"); else if (m.sab < m.sabM * .5) hisset(m, .2); else if (m.sab > m.sabM * .75) hisset(m, -.4, 'bekle');
  if (!hata) { ifade(m, 1, 3); bal(m, m.sab > m.sabM * .75 ? T('Sonunda!', 'Finally!') : '😊 ' + sec1([T('Hayırlı işler!', 'Have a good one!'), T('Kolay gelsin!', 'Take care!'), T('Teşekkürler!', 'Thanks!'), T('Bereketli olsun!', 'Cheers!')]), 2.4, 1); } git(m, 0); m.salla = hata ? 0 : 1.5;
}
/* soruyu cevapladın */
function yardimEt(m) { if (m.jk && m.jk.f === 'yardim') { JET.yardim(m); return; } if (m.hal !== 'sor') return; gun0.yrd = (gun0.yrd || 0) + 1; hisset(m, .5, 'yardim'); bal(m, '😊 ' + T('Sağ ol!', 'Thanks!'), 2, 1); ifade(m, 1, 3); poz(m); m.cok = 1; m.hal = 'dus'; m.bek = .7; bil(`${m.ad}: ${T('yardımına sevindi', 'glad you helped')}`, '#7dff8a'); }
/* dükkânın yerleşimi değişince herkes yolunu yeniden çizer */
function yerDegisti() { KEDI.tasindi(); for (const m of MU) { if (m.kur) { m.yol = m.kur.f === 'gir' && KURYE.S ? yol([m.x, m.z], KURYE.S.yr) || [] : []; } else if (m.zab) { m.yol = m.zab.f === 'gir' ? yol([m.x, m.z], [DX + 1, GD - .7]) || [] : []; } else if (m.hirsiz) { const h = m.hirsiz; if (h.f === 'gir') m.yol = yol([m.x, m.z], [DX + 1, GD - .7]) || []; else if (h.f === 'kac') m.yol = yol([m.x, m.z], [GW + UZAKTAN, GD + 2.6]) || []; else if (h.f !== 'teslim') { m.he = null; h.f = 'sec'; } } else if (m.hal === 'rafa' || m.hal === 'bak') { if (m.hu != null && !m.L.includes(m.hu) && !m.aldi) m.L.unshift(m.hu); elBos(m); sonraki(m); } else if (m.hal === 'gir') m.yol = yol([m.x, m.z], [DX + 1, GD - .7]) || []; else if (m.hal === 'jet') { if (m.jk && K.es.includes(m.jk.e)) { if (m.jk.f === 'git') m.yol = yol([m.x, m.z], JET.yer(m.jk.e, m.jk.s)) || []; } else { JET.bitir(m); m.L = []; sonraki(m); } } else if (m.hal === 'cik') m.yol = yol([m.x, m.z], [m.sol ? GW + UZAKTAN : -UZAKTAN, GD + 2.7]) || [[m.x, GD + 3]]; else m.syol = null; } }

/* --- eldeki sepet, poşet, raftan alınan ürün --- */
function sepetCiz(m) {
  if (m.posetli === 1) { m.posetli = 2; const kol = m.g.userData.P.eR; if (m.sg) kol.remove(m.sg); const p = m.sg = SAHNE.tek('kasa', 'poset', {}, true); p.position.set(.02, -.62, 0); p.rotation.y = PI / 2; kol.add(p); m.g.userData.sepet = 1; }
  if (m.posetli) return; const n = m.ic && m.hal !== 'cik' ? m.sep.length + 1 : 0; if (m.sn2 === n) return; m.sn2 = n; const kol = m.g.userData.P.eR; m.g.userData.sepet = n; if (m.sg) kol.remove(m.sg); m.sg = null; if (!n) return;
  const g = m.sg = new THREE.Group(); g.add(SAHNE.tek('v2', 'sepet', {}, true)); m.sep.slice(0, 6).forEach((q, i) => { const p = SAHNE.tek(UR[q.u][1], UR[q.u][2], {}); p.scale.setScalar(.62); p.position.set((i % 2 ? 1 : -1) * .07, .012 + Math.floor(i / 2) * .055, (i % 2 ? -1 : 1) * .03); p.rotation.y = i * 1.3; g.add(p); }); g.position.set(.03, -.58, 0); g.scale.setScalar(.85); g.rotation.y = PI / 2; kol.add(g);
}
function elAl(m, u) { elBos(m); const p = m.elM = SAHNE.tek(UR[u][1], UR[u][2], {}); p.scale.setScalar(.8); p.position.set(0, -.30, -.05); p.rotation.x = -1.2; m.g.userData.P.eL.add(p); }
function elBos(m) { if (m.elM) { m.g.userData.P.eL.remove(m.elM); m.elM = null; } }

/* --- her karede bir müşteri --- */
const benY = m => Math.hypot(HX.x - m.x, HX.z - m.z);
function benBak(m) { const h = Math.atan2(-(HX.x - m.x), -(HX.z - m.z)); let q = h - m.a; while (q > PI) q -= 2 * PI; while (q < -PI) q += 2 * PI; return q; }
function musAdim(m, dt) {
  m.hz = 0; m.balT -= dt; m.bek -= dt; m.uz = m.z > GD + 1.6; const U = m.g.userData; let bakis = null;
  if (m.kayT > 0) { m.kayT -= dt; poz(m, m.kayT > .15 ? 'kay' : ''); }
  else if (m.hirsiz) OLAY.hirsizAdim(m, dt);
  else if (m.zab) SURPRIZ.zabAdim(m, dt);
  else if (m.kur) KURYE.kuryeAdim(m, dt);
  else if (m.hal === 'gir') {
    if (!m.ic && m.z < GD - .1) { m.ic = 1; /* kasalar çok doluysa bazıları girmeden döner */ const k = K.es.filter(e => e.t === 'kasa'); if (k.length && Math.min(...k.map(e => siradaki(e).length)) > 5 && Math.random() < .5) { bal(m, T('Çok kalabalık!', 'Too crowded!'), 2.2, -1); ifade(m, 4, 2); m.yor = 1; puan(-.01); m.L = []; m.ic = 0; git(m, 0); m.g.userData.yuz = 3; } }
    if (m.hal === 'gir') { if (m.ic && !m.sel && benY(m) < 4 && Math.abs(benBak(m)) < 1.2 && !demo) { m.sel = 1; if (Math.random() < .55) { bal(m, sec1([T('Merhaba!', 'Hi!'), T('Kolay gelsin!', 'Hello there!'), T('Selam!', 'Hey!'), T('İyi günler!', 'Good day!')]), 1.8, 0); ifade(m, 1, 2); m.salla = 1.3; } } if (yuru(m, dt)) sonraki(m); }
  }
  else if (m.hal === 'dus') { if (m.bek < 0) sonraki(m); }
  else if (m.hal === 'sor') {
    don(m, m.a + benBak(m), dt, 5); bakis = [0, .08]; poz(m, m.bek > 10.5 ? 'sor' : 'bel'); if (m.bek < 5 && !m.sorS) { m.sorS = 1; ifade(m, 3, 5); }
    if (m.bek < 0) { hisset(m, -.25, 'bakan'); bal(m, T('Neyse, kendim bulurum', 'Never mind'), 2, -1); m.bek = .8; m.hal = 'dus'; }
  }
  else if (m.hal === 'rafa') { if (!K.es.includes(m.he) || m.he.u !== m.hu || m.he.n < 1) { m.L.unshift(m.hu); m.he = null; sonraki(m); } else if (yuru(m, dt)) { m.hal = 'bak'; m.as = 0; m.aldi = 0; m.bek = arada(.7, 1.5) * m.H.bak; } }
  else if (m.hal === 'bak') rafBasi(m, dt, U);
  else if (m.hal === 'sira') { if (!sirada(m, dt)) return; bakis = m.bakis; }
  else if (m.hal === 'jet') { JET.adim(m, dt); if (m.jk) bakis = 0; }
  else if (m.hal === 'cik') { if (yuru(m, dt)) m.sil = 1; if (m.uz && Math.abs(m.x - GW / 2) > GW / 2 + UZAKTAN - 1.5) m.sil = 1; }
  if (!m.hirsiz) OLAY.kay(m);
  if (m.hirsiz) bakis = null; else if (m.salla > 0) { m.salla -= dt; poz(m, 'salla'); if (benY(m) < 6 && Math.abs(benBak(m)) < 1.3) bakis = [benBak(m), .05]; if (m.salla <= 0) poz(m); }
  else if (!bakis && m.hz > .3 && benY(m) < 2.4 && !KASA.acik() && Math.abs(benBak(m)) < .9 && m.ic) bakis = [benBak(m) * .8, .05];
  if (!m.hirsiz && !m.zab && !m.kur) { if (bakis) U.bak(bakis[0], bakis[1]); else if (bakis !== 0) U.bak(null); }
  /* sana çarpmasın: yanından geçerken yana çekilir */
  if (!KASA.acik() && m.hal !== 'bak' && !(m.jk && m.jk.f !== 'git') && !m.hirsiz && !m.zab && !m.kur && !demo) { const q = benY(m); if (q < .52 && q > .01) { const g = (.52 - q) * Math.min(1, dt * 9), nx = m.x + (m.x - HX.x) / q * g, nz = m.z + (m.z - HX.z) / q * g; if (bosta(nx, nz, .2)) { m.x = nx; m.z = nz; } if (HX.v > 1 && !(m.par > zaman)) { m.par = zaman + 9; if (Math.random() < .6) { bal(m, T('Pardon!', 'Excuse me!'), 1.3, 0); ifade(m, 4, 1.1); } } } }
  if (!m.sg && m.ic || m.sn2 !== undefined || m.posetli) sepetCiz(m); m.g.position.set(m.x, 0, m.z); m.g.rotation.y = m.a; U.yur(m.hz, dt);
}
/* rafın önünde: bakar, fiyatı düşünür, uzanıp alır, sepete koyar */
function rafBasi(m, dt, U) {
  const e = m.he, u = m.hu, gecerli = K.es.includes(e) && e.u === u; if (gecerli) don(m, Math.atan2(-(mer(e)[0] - m.x), -(mer(e)[1] - m.z)), dt, 7);
  if (m.as === 0) { poz(m, m.H.bak > 1 ? 'dusun' : ''); if (m.bek > 0) return;
    if (!gecerli || e.n < 1) { m.L.unshift(u); m.he = null; sonraki(m); return; } const o = OLAY.fiyat(u) / UR[u][4];
    if (o > 1.08 && Math.random() < (o - 1.02) * 2.3 * m.H.para) { bal(m, '💸 ' + (m.huy === 'tutumlu' ? T('Bu ne fiyat!', 'What a price!') : T('Pahalı!', 'Too pricey!'))); hisset(m, -.34, 'pahali'); m.not.pahaliU ??= u; ifade(m, o > 1.3 ? 2 : 4, 2.2); poz(m, 'omuz'); m.as = 9; m.bek = 1.1; return; }
    m.kac = Math.min(e.n, 1 + (m.cok ? 1 : 0) + (Math.random() < (o < .92 ? .75 : .35) ? 1 : 0)); m.cok = 0; if (o < .95) { bal(m, '😍 ' + T('Ucuzmuş!', 'Bargain!'), 1.6, 1); hisset(m, .28, 'ucuz'); ifade(m, 1, 2.4); } else bal(m, UR[u][7], 1.2, 0); m.as = 1; m.bek = .42; }
  else if (m.as === 1) { poz(m, 'uzan'); if (m.bek > 0) return; if (!gecerli || e.n < 1) { m.as = 9; m.bek = .1; return; } e.n--; m.sep.push({ u, f: OLAY.fiyat(u) }); m.aldi = 1; elAl(m, u); m.sn2 = m.sep.length; /* sepette görünmesi için elinden bırakmasını bekle */ urun(); if (!e.n) bil(UR[u][7] + ' ' + T(...UR[u][0]) + T(' bitti!', ' sold out!'), '#ffb347'); m.kac--; m.as = 2; m.bek = .20; }
  else if (m.as === 2) { if (m.bek > 0) return; m.as = 3; m.bek = .42; }
  else if (m.as === 3) { poz(m, 'koy'); if (m.bek > 0) return; elBos(m); m.sn2 = -1; if ((u === 2 || u === 5) && K.gun >= 2 && Math.random() < .07 && OLAY.dok(m.x - Math.sin(m.a + .9) * .35, m.z - Math.cos(m.a + .9) * .35, u)) { m.sep.pop(); m.kaydi = 1; m.kac = 0; bal(m, T('Ayy, elimden kaydı!', 'Oops, dropped it!'), 2.4, -1); ifade(m, 4, 2.6); } if (m.kac > 0) { m.as = 1; m.bek = .36; } else { m.as = 9; m.bek = .25; } }
  else { if (m.as === 9 && !m.elM && m.bek < .2) poz(m); if (m.bek < 0) { elBos(m); m.he = null; m.aldi = 0; m.hal = 'dus'; m.bek = .1; } }
}
/* kasa sırası; false dönerse bu karede başka işe geçti */
function sirada(m, dt) {
  if (!K.es.includes(m.ks)) { m.L = []; sonraki(m); return true; } const S = siradaki(m.ks), i = S.indexOf(m), h = siraY(m.ks, i), U = m.g.userData; m.bakis = null;
  if (Math.hypot(h[0] - m.x, h[1] - m.z) > (m.yeri === i ? .22 : .09)) { if (m.syi !== i || m.syol == null) { m.syi = i; m.syol = 1; m.yol = yol([m.x, m.z], h) || [h]; } yuru(m, dt); if (!m.yol.length) m.syol = null; m.yeri = -1; poz(m); }
  else { m.yeri = i; m.syol = null; const [hx, hz] = i ? [S[i - 1].x, S[i - 1].z] : mer(m.ks); don(m, i ? Math.atan2(-(hx - m.x), -(hz - m.z)) : m.ks.r * PI / 2 + PI, dt, 6); m.var = 1; }
  if (m.var) { m.sab += dt * (m.srv || 1); const k = m.sab / m.sabM; U.yuz = k > .78 ? 2 : k > .42 ? 3 : m.duy > .55 ? 1 : 0;
    if (m.yeri === i) { m.hr = (m.hr ?? arada(3, 7)) - dt; if (m.hr < 0) { m.hr = arada(3.5, 7.5); m.hp = m.hp ? '' : k > .42 ? sec1(['saat', 'bel', 'bel']) : k > .15 ? sec1(['saat', 'dusun', '']) : ''; } poz(m, i === 0 && m.srv < 1 ? '' : m.hp || '');
      if (i === 0 && !m.ks.ben && !m.ks.ele && k > .14 && !m.seslen) { m.seslen = 1; bal(m, T('Kasaya bakar mısın?', 'Anyone at the till?'), 2.8, 0); poz(m, 'sor'); m.hp = 'sor'; m.hr = 2.6; } if (k > .8 && !m.soyle) { m.soyle = 1; bal(m, sec1([T('Hadi ama!', 'Come on!'), T('İşim gücüm var!', 'I have places to be!'), T('Daha ne kadar?', 'How much longer?')]), 2.6, -1); }
      if (!i && m.ks.ben) m.bakis = [0, .02]; else if (benY(m) < 3 && Math.abs(benBak(m)) < 1.1 && !KASA.acik() && m.hp !== 'saat') m.bakis = [benBak(m), .05]; }
    /* yan kasa belirgin daha boşsa oraya geç */if (i > 1 && (m.gec = (m.gec || 0) + dt) > 2.5) { m.gec = 0; const b = K.es.filter(e => e.t === 'kasa' && e !== m.ks).map(e => [e, siradaki(e).length]).sort((a, c) => a[1] - c[1])[0]; if (b && b[1] < i - 1) { m.ks = b[0]; m.sn = performance.now(); m.syol = null; m.yeri = -1; } }
    if (m.sab > m.sabM) { git(m, 1); bil(T(`${m.ad} kasada beklemekten bıktı, gitti!`, `${m.ad} got tired of waiting and left!`), '#ff7a6a'); } }
  return true;
}
/* gün sonunda kalanları topla: dükkânda kimse kalmadıysa true */
const kapandi = () => MU.every(m => m.hal === 'cik' && m.z > GD + 1);
function musTemizle() { for (const m of MU) { JET.bitir(m); scene.remove(m.g); } MU = []; }

/* yardım isteyen müşteriye bakıyor musun */
const v3m = new THREE.Vector3();
function musBak() { let en = null, a = .16; for (const m of MU) { if (m.hal !== 'sor' && !(m.jk && m.jk.f === 'yardim') && !(m.kur && m.kur.f === 'bekle') || benY(m) > 3.2) continue; for (const y of [1.55, 1.1]) { v3m.set(m.x, y, m.z).sub(camera.position).normalize(); const q = Math.acos(Math.min(1, v3m.dot(camera.getWorldDirection(vv)))); if (q < a) { a = q; en = m; } } } return en; }
