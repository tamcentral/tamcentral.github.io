// Oyunlar ve indirme adresleri oyunlar.json dosyasından gelir. TAM Central uygulaması da aynı dosyayı okur.
const kac = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const UA = navigator.userAgent;
const cihaz = /android/i.test(UA) ? 'android'
  : /iphone|ipad|ipod/i.test(UA) || (/macintosh/i.test(UA) && navigator.maxTouchPoints > 1) ? 'ios' : 'pc';

function indirme(u) {
  const pc = { yazi: 'Windows için indir', adres: u.pc, not: 'Windows 10 ve 11, 64 bit.' };
  const android = { yazi: 'Android için indir (APK)', adres: u.android, not: u.android ? 'Android 8 ve üstü. İndirdiğin APK dosyasını açıp kur.' : 'Telefon uygulamasını hazırlıyoruz. Bilgisayardan girersen Windows sürümünü hemen indirebilirsin.' };
  const sira = cihaz === 'android' ? [android, pc] : [pc, android];
  document.getElementById('dugmeler').innerHTML = sira.map((d, i) => {
    const s = 'dugme ' + (i ? 'ikinci' : 'ana');
    return d.adres ? `<a class="${s}" href="${kac(d.adres)}" download>${d.yazi}</a>` : `<span class="${s} kapali">${d.yazi}, yakında</span>`;
  }).join('');
  document.getElementById('not').textContent = cihaz === 'ios' ? 'iPhone ve iPad için sürüm yok. Uygulama Windows bilgisayarda ve Android telefonda çalışır.' : sira[0].not;
}

function oyun(o, one) {
  const kapak = o.kapak ? `<img class="kapak" src="${kac(o.kapak)}" alt="${kac(o.ad)} oyunundan görüntü" width="724" height="400"${one ? '' : ' loading="lazy"'}>`
    : '<div class="kapak bos"><svg width="64" height="64" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="16" height="11" rx="1.500"/><path d="M11 15v3.500M7.500 18.500h7"/></svg></div>';
  const pc = !o.yakinda && o.pc && o.pc.indir, telefon = !o.yakinda && o.android && o.android.indir;
  const dugme = !(cihaz === 'android' ? telefon : pc) ? '<span class="dugme kapali">Yakında</span>' : `<a class="dugme" href="#indir" aria-label="${kac(o.ad)}: uygulamayla indir">Uygulamayla indir</a>`;
  const nerede = !pc && !telefon ? '' : `<small>${pc && telefon ? 'PC ve telefonda' : pc ? 'PC’de. Telefona yakında' : 'Telefonda. PC’ye yakında'}</small>`;
  return `<article class="oyun${one ? ' one' : ''}">${kapak}<div class="bilgi"><small>${kac(o.tur)}${o.pc && o.pc.surum ? ', sürüm ' + kac(o.pc.surum) : ''}</small><h3>${kac(o.ad)}</h3><p>${kac(o.aciklama)}</p><div class="alt">${dugme}${nerede}</div></div></article>`;
}

fetch('oyunlar.json', { cache: 'no-cache' }).then((y) => { if (!y.ok) throw 0; return y.json(); }).then((d) => {
  indirme(d.uygulama);
  const one = d.oyunlar.find((o) => o.id === d.oneCikan) || d.oyunlar[0];
  document.getElementById('liste').innerHTML = [one, ...d.oyunlar.filter((o) => o !== one)].map((o) => oyun(o, o === one)).join('');
}).catch(() => {
  document.getElementById('liste').innerHTML = '<p class="not">Oyun listesi yüklenemedi. Sayfayı yenile.</p>';
});
