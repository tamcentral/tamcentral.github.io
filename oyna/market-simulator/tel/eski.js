/* Market Kur telefon: çok eski Android WebView oyunu açamaz; boş ekran yerine ne yapılacağını söyler. (Eski sürümler de okusun diye sade yazıldı.) */
(function () {
  function dene() { try { new Function('var a={};return a?.b??1')(); return true; } catch (e) { return false; } }
  function gl() { try { var c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return true; } catch (e) { return false; } }
  var s = !dene() ? 'Oyunun açılması için telefonundaki "Android System WebView" (ya da Chrome) güncel olmalı. Play Store’dan güncelle, sonra oyunu yeniden aç.' : !gl() ? 'Bu telefonun ekran kartı oyunun 3B görüntüsünü desteklemiyor. Android System WebView güncel değilse Play Store’dan güncelleyip yeniden dene.' : '';
  if (!s) return; window.ESKI = 1;
  document.addEventListener('DOMContentLoaded', function () { var d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:99;background:#17553a;color:#fbf7ee;font:600 18px/1.5 sans-serif;padding:15vh 12vw;text-align:center'; d.appendChild(document.createTextNode(s)); document.body.appendChild(d); });
})();
