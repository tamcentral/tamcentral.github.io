/*
 * EKONOMİ ve KAYIT MODELİ
 * Altın, yıldız, güçlendiriciler ve Pamuk'un dükkânı burada yönetilir.
 * Ekrana bir şey çizmez; sadece kayıt verisini değiştirir.
 */
(function (PK) {
  'use strict';

  function defaults() {
    return {
      v: 1,
      level: 1,
      coins: 0,
      stars: 0,
      boosters: { ...PK.CONFIG.START_BOOSTERS },
      sound: true,
      shop: { room: 0, item: 0, cats: 1 },
      stats: { played: 0, wins: 0, fails: 0 },
      ads: { lastInterstitialAt: 0, levelsSinceAd: 0 },
      quality: 2      // otomatik kalite: 2 yüksek, 1 orta, 0 düşük (cihaz yavaşsa kendiliğinden düşer)
    };
  }

  function rewardFor(level) {
    return PK.CONFIG.REWARD[PK.LevelGenerator.tierOf(level)];
  }

  // Güçlendirici kullan: önce envanterden, yoksa altınla satın al
  function useBooster(save, key) {
    if (save.boosters[key] > 0) { save.boosters[key]--; return { ok: true, paid: 0 }; }
    const cost = PK.CONFIG.BOOSTER_COST[key];
    if (save.coins >= cost) { save.coins -= cost; return { ok: true, paid: cost }; }
    return { ok: false, need: cost - save.coins };
  }

  // ---- Dükkân ----
  const rooms = () => PK.CONFIG.SHOP.rooms;

  function shopInfo(save) {
    const r = rooms();
    const done = save.shop.room >= r.length;
    const room = done ? null : r[save.shop.room];
    return {
      done,
      roomIndex: save.shop.room,
      roomName: room ? room.name : 'Tamamlandı',
      itemIndex: save.shop.item,
      itemName: room ? room.items[save.shop.item] : '',
      itemsInRoom: room ? room.items.length : 0,
      cost: room ? PK.CONFIG.SHOP.itemCost[save.shop.item] : 0,
      cats: save.shop.cats,
      totalRooms: r.length
    };
  }

  function buyNextItem(save) {
    const info = shopInfo(save);
    if (info.done) return { ok: false, reason: 'done' };
    if (save.stars < info.cost) return { ok: false, reason: 'stars', need: info.cost - save.stars };
    save.stars -= info.cost;
    save.shop.item++;
    let roomCompleted = false, newCat = null;
    if (save.shop.item >= info.itemsInRoom) {
      save.shop.room++;
      save.shop.item = 0;
      roomCompleted = true;
      if (save.shop.cats < PK.CONFIG.SHOP.cats.length) {
        newCat = PK.CONFIG.SHOP.cats[save.shop.cats];
        save.shop.cats++;
      }
    }
    return { ok: true, item: info.itemName, roomCompleted, newCat };
  }

  PK.Economy = { defaults, rewardFor, useBooster, shopInfo, buyNextItem };
})(globalThis.PK = globalThis.PK || {});
