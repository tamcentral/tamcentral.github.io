/*
 * REKLAM SERVİSİ
 * ---------------------------------------------------------------
 * Oyunun geri kalanı sadece bu iki fonksiyonu bilir:
 *   PK.Ads.showInterstitial()  -> Promise<boolean>   (geçiş reklamı)
 *   PK.Ads.showRewarded()      -> Promise<boolean>   (ödüllü reklam; true = ödül ver)
 *
 * Şu an "mock" (sahte) sağlayıcı var: ekranda 1.5 saniyelik test reklamı gösterir.
 * Yayına çıkarken sadece sağlayıcıyı değiştirirsin:
 *   - Web (CrazyGames): window.CrazyGames.SDK.ad.requestAd('rewarded', {...})
 *   - Web (Poki):       PokiSDK.rewardedBreak()
 *   - Android (Capacitor + AdMob eklentisi): AdMob.showRewardVideoAd()
 */
(function (PK) {
  'use strict';

  const MockProvider = {
    name: 'mock',
    _show(kind) {
      // Sahne, bu olayı dinleyip "TEST REKLAMI" katmanını çizer
      return new Promise(resolve => {
        PK.Events.emit('ads:show', { kind });
        setTimeout(() => { PK.Events.emit('ads:hide', { kind }); resolve(true); }, 1500);
      });
    },
    interstitial() { return this._show('interstitial'); },
    rewarded() { return this._show('rewarded'); }
  };

  let provider = MockProvider;
  let busy = false;

  PK.Ads = {
    setProvider(p) { provider = p; },
    get providerName() { return provider.name; },
    get busy() { return busy; },

    // Geçiş reklamı gösterilmeli mi? (kurallar config.js'de)
    shouldShowInterstitial(save, completedLevel, nowSec) {
      const A = PK.CONFIG.ADS;
      if (completedLevel < A.firstInterstitialLevel) return false;
      if (save.ads.levelsSinceAd < A.interstitialEvery) return false;
      if (nowSec - save.ads.lastInterstitialAt < A.minSecondsBetween) return false;
      return true;
    },

    async showInterstitial() {
      if (busy) return false;
      busy = true;
      try { return await provider.interstitial(); }
      catch (e) { console.warn('[Ads] geçiş reklamı hatası', e); return false; }
      finally { busy = false; }
    },

    async showRewarded() {
      if (busy) return false;
      busy = true;
      try { return await provider.rewarded(); }
      catch (e) { console.warn('[Ads] ödüllü reklam hatası', e); return false; }
      finally { busy = false; }
    }
  };
})(globalThis.PK = globalThis.PK || {});
