// Oyunlar ve indirme adresleri oyunlar.json dosyasından gelir. TAM Central uygulaması da aynı dosyayı okur.
const kac = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const UA = navigator.userAgent;
const cihaz = /android/i.test(UA) ? 'android'
  : /iphone|ipad|ipod/i.test(UA) || (/macintosh/i.test(UA) && navigator.maxTouchPoints > 1) ? 'ios' : 'pc';

// Bu tarayıcıdan en son hangi TAM Central sürümü indirildi? Site uygulamanın kurulu olduğunu göremez, bunu hatırlar.
const inen = () => { try { return JSON.parse(localStorage.getItem('inen')) || {}; } catch { return {}; } };
const eski = (a, b) => { const x = a.split('.'), y = b.split('.'); for (let i = 0; i < 3; i++) { const f = (+x[i] || 0) - (+y[i] || 0); if (f) return f < 0; } return false; };

function indirme(u) {
  if (cihaz === 'ios') {
    // iPhone'a APK kurulamaz: oyunlar doğrudan siteden oynanır
    document.getElementById('dugmeler').innerHTML = '<a class="dugme ana" href="#oyunlar">Oyun seç</a>';
    document.getElementById('aciklama').textContent = 'Oyunlarımızı iPhone ve iPad’inde doğrudan buradan oyna. Bir şey yüklemene gerek yok.';
    document.getElementById('indirBaslik').textContent = 'Oyunlarımızın hepsi tek yerde';
    document.querySelector('.ekran').hidden = true;
    document.getElementById('not').textContent = 'TAM Central uygulaması Windows ve Android içindir.';
    document.getElementById('kurulum').querySelector('h2').textContent = 'Nasıl oynanır?';
    document.querySelector('nav a[href="#indir"]').remove();
    const y = document.querySelector('nav a[href="#kurulum"]');
    y.textContent = 'Yardım'; y.className = '';
    document.getElementById('kurulumlar').hidden = true;
    document.getElementById('iphoneKurulum').hidden = false;
    return;
  }
  const pc = { k: 'pc', surum: u.surum, yazi: 'Windows için indir', guncelle: 'Windows sürümünü güncelle', adres: u.pc, not: 'Windows 10 ve 11, 64 bit.' };
  const android = { k: 'android', surum: u.androidSurum, yazi: 'Android için indir (APK)', guncelle: 'Güncelle (APK)', adres: u.android, not: u.android ? 'Android 8 ve üstü. İndirdiğin APK dosyasını açıp kur. Uygulama zaten varsa silme, üstüne kur: güncellenir.' : 'Telefon uygulamasını hazırlıyoruz. Bilgisayardan girersen Windows sürümünü hemen indirebilirsin.' };
  const sira = cihaz === 'android' ? [android, pc] : [pc, android];
  const zorla = location.hash === '#guncelle'; // uygulamadaki "Yeni sürümü al" düğmesi buraya getirir
  const bag = (d, s, yazi) => `<a class="${s}" href="${kac(d.adres)}" data-k="${d.k}" download>${yazi}</a>`;
  const kutu = document.getElementById('dugmeler'), not = document.getElementById('not');
  not.textContent = sira[0].not;
  kutu.innerHTML = sira.map((d, i) => {
    const s = 'dugme ' + (i ? 'ikinci' : 'ana'), v = inen()[d.k];
    if (!d.adres) return `<span class="${s} kapali">${d.yazi}, yakında</span>`;
    if (i || !d.surum || !(v || zorla)) return bag(d, s, d.yazi);
    if (zorla || eski(v, d.surum)) {
      not.textContent = `Yeni sürüm: ${d.surum}. ` + (d.k === 'android' ? 'İnen dosyayı aç, eskisini silmeden üstüne kur.' : 'TAM Central açıksa kapat, inen yeni dosyayı aç.');
      return bag(d, s, d.guncelle);
    }
    not.textContent = `En yeni sürümü (${d.surum}) bu cihaza indirdin. Kurmadıysan inen dosyayı aç ya da tekrar indir.`;
    return `<span class="${s} guncel">Güncel</span>` + bag(d, 'dugme ikinci', 'Tekrar indir');
  }).join('');
  kutu.onclick = (e) => {
    const a = e.target.closest('[data-k]');
    if (!a) return;
    const d = a.dataset.k === 'pc' ? pc : android;
    try { localStorage.setItem('inen', JSON.stringify({ ...inen(), [d.k]: d.surum })); } catch { return; }
    setTimeout(() => { if (zorla) history.replaceState(null, '', location.pathname); indirme(u); }, 1500); // önce indirme başlasın
  };
}

// Oyunun düğmesi: iPhone'da doğrudan oynanır, diğerlerinde uygulama indirilir
const acikMi = (o) => !o.yakinda && !!(cihaz === 'ios' ? /^oyna\/[a-z0-9-]+\/$/.test(o.iphone || '') : (cihaz === 'android' ? o.android : o.pc)?.indir);
const surum = (o) => (cihaz === 'pc' ? o.pc : o.android)?.surum;
const etiket = (o) => kac(o.tur) + (o.yakinda ? ', yakında' : surum(o) ? ', sürüm ' + kac(surum(o)) : '');
const simge = (o, b) => (o.simge ? `<img class="simge" src="${kac(o.simge)}" alt="" width="${b}" height="${b}">` : '');
function dugme(o, s = '') {
  if (!acikMi(o)) return `<span class="dugme kapali ${s}">Yakında</span>`;
  if (cihaz === 'ios') return `<a class="dugme ana ${s}" href="${kac(o.iphone)}" aria-label="${kac(o.ad)}: oyna">Oyna</a>`;
  return `<a class="dugme ana ${s}" href="#indir">TAM Central'ı indir</a>`;
}

const hareketsiz = matchMedia('(prefers-reduced-motion: reduce)');
function vitrin(l) {
  const SURE = 6000, kok = document.getElementById('vitrin'), sahne = document.getElementById('sahne'), yazi = document.getElementById('yazi'), serit = document.getElementById('serit');
  let n = -1, sayac, elle = hareketsiz.matches, uzerinde = false;
  sahne.innerHTML = l.map((o, i) => `<img src="${kac(o.genis || o.kapak)}" alt=""${i ? ' loading="lazy"' : ''}>`).join('');
  serit.innerHTML = l.map((o, i) => `<button type="button" data-n="${i}" aria-label="${kac(o.ad)} oyununu göster"><img src="${kac(o.kapak)}" alt="" width="724" height="400"><i></i></button>`).join('')
    + '<button type="button" class="dur" id="dur"></button>';
  const dur = document.getElementById('dur');
  const kur = () => {
    clearTimeout(sayac);
    const yuru = !elle && !uzerinde && !document.hidden;
    kok.classList.toggle('yuruyor', yuru);
    dur.setAttribute('aria-label', elle ? 'Vitrini oynat' : 'Vitrini durdur');
    dur.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="${elle ? 'M5 3l10 6-10 6z' : 'M4 3h3.500v12H4zM10.500 3H14v12h-3.500z'}"/></svg>`;
    if (yuru) sayac = setTimeout(() => goster(n + 1), SURE);
  };
  function goster(i) {
    n = (i + l.length) % l.length;
    const o = l[n];
    [...sahne.children].forEach((x, k) => { x.classList.toggle('acik', k === n); if (k === n || k === (n + 1) % l.length) x.loading = 'eager'; });
    serit.querySelectorAll('[data-n]').forEach((x, k) => { x.setAttribute('aria-current', k === n); });
    if (serit.scrollWidth > serit.clientWidth) { const b = serit.children[n]; serit.scrollTo({ left: b.offsetLeft - 20, behavior: hareketsiz.matches ? 'auto' : 'smooth' }); }
    yazi.innerHTML = `${simge(o, 88)}<h2>${kac(o.ad)}</h2><p>${kac(o.aciklama)}</p><div class="satir">${dugme(o)}<a class="dugme cam" href="#oyun/${o.id}">Oyunu gör</a></div>`;
    kur();
  }
  serit.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b === dur) { elle = !elle; kur(); } else goster(+b.dataset.n);
  };
  kok.onpointerenter = (e) => { if (e.pointerType === 'mouse') { uzerinde = true; kur(); } };
  kok.onpointerleave = () => { uzerinde = false; kur(); };
  kok.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { uzerinde = true; kur(); } });
  kok.addEventListener('focusout', () => { uzerinde = false; kur(); });
  document.addEventListener('visibilitychange', kur);
  // Telefonda parmakla kaydırma
  let x0 = null, y0 = 0;
  kok.addEventListener('touchstart', (e) => { x0 = e.target.closest('#serit') ? null : e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  kok.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goster(n + (dx < 0 ? 1 : -1));
  }, { passive: true });
  goster(0);
}

const BOS = '<span class="bos"><svg width="64" height="64" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="16" height="11" rx="1.500"/><path d="M11 15v3.500M7.500 18.500h7"/></svg></span>';
const kart = (o) => `<a class="kart" href="#oyun/${o.id}">${o.kapak ? `<img class="resim" src="${kac(o.genis || o.kapak)}" alt="" width="1600" height="900" loading="lazy">` : BOS}<span class="alt">${simge(o, 60)}<span><b>${kac(o.ad)}</b><small>${etiket(o)}</small></span></span></a>`;

function oyunSayfasi(o, l) {
  const r = [o.genis || o.kapak, ...(o.resimler || [])].filter(Boolean);
  const nerede = cihaz === 'ios' ? (acikMi(o) ? 'Tarayıcıda açılır, bir şey yüklenmez.' : '') : acikMi(o) ? 'Oyun, TAM Central uygulamasının içinden iner.' : '';
  return `<section class="tepe">${r[0] ? `<img src="${kac(r[0])}" alt="">` : ''}</section>
    <div class="kap oyunIci"><a class="geri" href="#oyunlar"><svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4 7 11l7 7"/></svg>Bütün oyunlar</a>
    <div class="kunye">${simge(o, 128)}<div><h1>${kac(o.ad)}</h1><p>${kac(o.aciklama)}</p></div><div class="eylem">${dugme(o)}${nerede ? `<p class="not">${nerede}</p>` : ''}</div></div>
    <dl><div><dt>Tür</dt><dd>${kac(o.tur)}</dd></div>${o.yakinda ? '<div><dt>Durum</dt><dd>Hazırlanıyor</dd></div>' : `<div><dt>PC sürümü</dt><dd>${kac(o.pc?.surum) || 'Yakında'}</dd></div><div><dt>Telefon sürümü</dt><dd>${kac(o.android?.surum) || 'Yakında'}</dd></div>`}</dl>
    ${r.length ? `<h2>Oyundan görüntüler</h2><div class="galeri${r.length === 1 ? ' tek' : ''}">${r.map((x, i) => `<img src="${kac(x)}" alt="${kac(o.ad)} oyunundan ${i + 1}. görüntü" width="1600" height="900" loading="lazy">`).join('')}</div>` : ''}
    <h2>Diğer oyunlar</h2><div class="digerleri">${l.filter((x) => x !== o && !x.yakinda).slice(0, 4).map(kart).join('')}</div></div>`;
}

const BASLIK = document.title;
let liste = [], konum = 0;
function yonlen(e) {
  const ana = document.getElementById('ana'), sayfa = document.getElementById('oyunSayfa');
  const o = liste.find((x) => '#oyun/' + x.id === location.hash), acikti = !sayfa.hidden;
  if (o && !acikti) konum = e ? scrollY : 0;
  ana.hidden = !!o; sayfa.hidden = !o;
  document.title = o ? `${o.ad} | TAM Central` : BASLIK;
  if (o) {
    sayfa.innerHTML = oyunSayfasi(o, liste);
    scrollTo({ top: 0, behavior: 'instant' });
    if (e) sayfa.focus({ preventScroll: true });
  } else if (acikti || !e) {
    const h = location.hash === '#guncelle' ? '#indir' : location.hash, hedef = /^#[a-z]+$/i.test(h) && document.querySelector(h);
    if (h === '#oyunlar' && konum) scrollTo({ top: konum, behavior: 'instant' }); else if (hedef) hedef.scrollIntoView({ behavior: 'instant' }); else if (acikti) scrollTo({ top: konum, behavior: 'instant' });
  }
}
addEventListener('hashchange', yonlen);
history.scrollRestoration = 'manual';

fetch('oyunlar.json', { cache: 'no-cache' }).then((y) => { if (!y.ok) throw 0; return y.json(); }).then((d) => {
  const one = d.oyunlar.find((o) => o.id === d.oneCikan) || d.oyunlar[0];
  liste = [one, ...d.oyunlar.filter((o) => o !== one)];
  indirme(d.uygulama);
  vitrin(liste.filter((o) => !o.yakinda && o.kapak));
  document.getElementById('liste').innerHTML = liste.map(kart).join('');
  yonlen();
}).catch(() => {
  document.getElementById('liste').innerHTML = '<p class="not">Oyun listesi yüklenemedi. Sayfayı yenile.</p>';
});
