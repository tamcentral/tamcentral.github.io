/* Market Kur telefon: kayıt telefonun kendi belleğinde dosya olarak durur (android/…/Kayit.java yazar, 3 günlük yedek tutar).
   Tel, Android tarafının verdiği köprüdür; tarayıcıda denerken yoktur, o zaman oyun kendi localStorage kaydını kullanır. */
if (window.Tel) {
  const cz = s => { try { return JSON.parse(s); } catch (e) { return null; } };
  window.KAYITLAR = [1, 2, 3].map(n => cz(Tel.oku(n))); window.YUVA = Tel.yuva();
  window.masaKaydet = (j, n) => Tel.kaydet(j, n); window.masaSil = n => Tel.sil(n); window.masaKapat = () => Tel.kapat();
  /* belleği az telefonda oyun hafif kademeyle başlar, oyuncu ayarlardan değiştirebilir */
  const gb = Tel.bellek(); window.TELGR = gb && gb < 3.4 ? 0 : gb && gb < 5.4 ? 1 : 2;
}
