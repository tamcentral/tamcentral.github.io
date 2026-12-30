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
    document.getElementById('dugmeler').innerHTML = '<a class="dugme ana" href="#oyunlar">Hemen oyna</a>';
    document.getElementById('aciklama').textContent = 'Oyunlarımızı iPhone ve iPad’inde doğrudan buradan oyna. Bir şey yüklemene gerek yok.';
    document.querySelector('h1').textContent = 'Oyunlarımızın hepsi tek yerde';
    document.querySelector('.ekran').hidden = true;
    document.getElementById('not').textContent = 'TAM Central uygulaması Windows ve Android içindir.';
    document.getElementById('kurulum').querySelector('h2').textContent = 'Nasıl oynanır?';
    document.querySelector('nav a[href="#kurulum"]').textContent = 'Yardım';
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

function oyun(o, one) {
  const kapak = o.kapak ? `<img class="kapak" src="${kac(o.kapak)}" alt="${kac(o.ad)} oyunundan görüntü" width="724" height="400"${one ? '' : ' loading="lazy"'}>`
    : '<div class="kapak bos"><svg width="64" height="64" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="16" height="11" rx="1.500"/><path d="M11 15v3.500M7.500 18.500h7"/></svg></div>';
  const pc = !o.yakinda && o.pc && o.pc.indir, telefon = !o.yakinda && o.android && o.android.indir;
  const surum = (cihaz === 'pc' ? o.pc : o.android)?.surum;
  const oyna = !o.yakinda && /^oyna\/[a-z0-9-]+\/$/.test(o.iphone || '');
  const dugme = cihaz === 'ios' ? (oyna ? `<a class="dugme oyna" href="${kac(o.iphone)}" aria-label="${kac(o.ad)}: oyna">Oyna</a>` : '<span class="dugme kapali">Yakında</span>')
    : !(cihaz === 'android' ? telefon : pc) ? '<span class="dugme kapali">Yakında</span>' : `<a class="dugme" href="#indir" aria-label="${kac(o.ad)}: uygulamayla indir">Uygulamayla indir</a>`;
  const nerede = cihaz === 'ios' || !pc && !telefon ? '' : `<small>${pc && telefon ? 'PC ve telefonda' : pc ? 'PC’de. Telefona yakında' : 'Telefonda. PC’ye yakında'}</small>`;
  return `<article class="oyun${one ? ' one' : ''}">${kapak}<div class="bilgi"><small>${kac(o.tur)}${surum ? ', sürüm ' + kac(surum) : ''}</small><h3>${kac(o.ad)}</h3><p>${kac(o.aciklama)}</p><div class="alt">${dugme}${nerede}</div></div></article>`;
}

fetch('oyunlar.json', { cache: 'no-cache' }).then((y) => { if (!y.ok) throw 0; return y.json(); }).then((d) => {
  indirme(d.uygulama);
  const one = d.oyunlar.find((o) => o.id === d.oneCikan) || d.oyunlar[0];
  document.getElementById('liste').innerHTML = [one, ...d.oyunlar.filter((o) => o !== one)].map((o) => oyun(o, o === one)).join('');
}).catch(() => {
  document.getElementById('liste').innerHTML = '<p class="not">Oyun listesi yüklenemedi. Sayfayı yenile.</p>';
});
