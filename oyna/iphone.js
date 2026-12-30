// iPhone ve iPad'de tarayıcıdan oynanan oyunların ortak ayarı. Oyunların kendi koduna dokunmaz.
(() => {
  const ayar = document.currentScript.dataset, dik = ayar.dik !== undefined;
  // iPhone'da bu özellikler yok. Oyunlar çağırınca hata vermesin.
  const yok = () => { const p = Promise.reject(new Error('desteklenmiyor')); p.catch(() => {}); return p; };
  if (!Element.prototype.requestFullscreen) Element.prototype.requestFullscreen = yok;
  if (!Document.prototype.exitFullscreen) Document.prototype.exitFullscreen = yok;
  if (!Element.prototype.requestPointerLock) Element.prototype.requestPointerLock = yok;

  // İki parmakla ya da çift dokunuşla sayfa büyümesin
  for (const o of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(o, (e) => e.preventDefault(), { passive: false });

  const s = document.createElement('style');
  s.textContent = 'html,body{overscroll-behavior:none;-webkit-touch-callout:none}' +
    '#yanCevir{position:fixed;inset:0;z-index:2147483647;display:none;flex-direction:column;align-items:center;justify-content:center;gap:4vw;padding:8vw;background:#0b0b17;color:#fff;font:600 5.500vw/1.4 -apple-system,sans-serif;text-align:center}' +
    '#yanCevir small{font-weight:400;font-size:3.800vw;color:#bdbadd}#yanCevir svg{width:22vw;height:22vw}' +
    (dik ? '@media (orientation:landscape) and (max-height:480px){#yanCevir{display:flex;padding:3vw;font-size:3vw}#yanCevir small{font-size:2vw}#yanCevir svg{width:10vw;height:10vw;transform:rotate(90deg)}}' : '@media (orientation:portrait){#yanCevir{display:flex}}');
  document.head.appendChild(s);

  // data-yatay: oyun yatay oynanır. data-dik: telefonda dik oynanır.
  if (ayar.yatay !== undefined || dik) addEventListener('DOMContentLoaded', () => {
    const d = document.createElement('div');
    d.id = 'yanCevir';
    d.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="#97f35a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="14" width="40" height="22" rx="4"/><path d="M38 23v4"/><path d="M18 7c4-3 9-3 13 0M31 3v4h-4"/></svg>' + (dik ? 'Ekranı dik çevir' : 'Ekranı yan çevir') + '<small>Ekran dönmüyorsa Denetim Merkezi’nden yön kilidini kapat.</small>';
    d.addEventListener('touchstart', (e) => e.stopPropagation(), { capture: true });
    document.body.appendChild(d);
  });
})();
