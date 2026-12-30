/*
 * YERLEŞİM (Layout)
 * ---------------------------------------------------------------
 * Ekran yatay mı dikey mi, ona göre her şeyin konumunu hesaplar.
 *  - Yatay (bilgisayar/tablet): sol panel (Pamuk + dükkân), orta oyun alanı, sağ panel (altın + güçlendiriciler)
 *  - Dikey (telefon): üst şerit (seviye + altın), orta oyun alanı, alt şerit (güçlendiriciler)
 * Oyun alanının içi her iki durumda da aynı: yol + kamyonlar, yuvalar, koli masası.
 */
(function (PK) {
  'use strict';

  const { clamp } = PK.Utils;

  function compute(w, h, dims) {
    const landscape = PK.CONFIG.PLATFORM === 'tel' ? false : w > h * 1.05;
    const pad = Math.round(clamp(Math.min(w, h) * 0.022, 8, 22));
    const L = { w, h, landscape, pad };

    let region;
    if (landscape) {
      const leftW = Math.round(clamp(w * 0.2, 190, 330));
      const rightW = Math.round(clamp(w * 0.17, 160, 270));
      L.leftPanel = { x: pad, y: pad, w: leftW, h: h - pad * 2 };
      L.rightPanel = { x: w - pad - rightW, y: pad, w: rightW, h: h - pad * 2 };
      region = { x: leftW + pad * 2, y: pad, w: w - leftW - rightW - pad * 4, h: h - pad * 2 };
    } else {
      const topH = Math.round(clamp(h * 0.075, 54, 84));
      const botH = Math.round(clamp(h * 0.105, 74, 118));
      L.topBar = { x: pad, y: pad, w: w - pad * 2, h: topH };
      L.bottomBar = { x: pad, y: h - pad - botH, w: w - pad * 2, h: botH };
      region = { x: pad, y: topH + pad * 2, w: w - pad * 2, h: h - topH - botH - pad * 4 };
    }
    L.region = region;

    // ---- Oyun alanı içi ----
    const inner = pad * 0.8;

    // 1) Kamyon boyutu: aktif + sıradakiler yolun içine sığmalı
    const q = PK.CONFIG.VISIBLE_QUEUE, qs = 0.72, gapT = 10;
    const fitW = region.w * 0.94 - gapT * (q + 1) - 40;          // 40: "+5" rozeti için pay
    const dockMax = clamp(region.h * 0.25, 90, 230);
    const truckH = Math.round(Math.min(dockMax * 0.74, fitW / (2 * (1 + qs * q))));
    const dockH = Math.round(truckH / 0.7);

    // 2) Koli boyutu: sütun sayısı ve en yüksek yığına göre sığdır
    const cols = dims.cols;
    const maxStack = Math.max(4, dims.maxStack + 1);
    const slotRowH0 = clamp(region.h * 0.13, 54, 110);
    const tableAvail0 = region.h - dockH - slotRowH0 - inner * 2;
    const stepK = 0.74;                                          // üst üste binme oranı (boxH'e göre)
    const boxW = Math.floor(Math.min(
      (region.w - inner * 2) / (cols * (landscape ? 1.16 : 1.07)),
      (tableAvail0 - inner * 3) / ((maxStack - 1) * stepK * 0.86 + 0.86),
      landscape ? 96 : 84
    ));
    const boxH = Math.round(boxW * 0.86);
    L.boxW = boxW; L.boxH = boxH;
    L.boxStep = Math.round(boxH * stepK);

    // 3) Yuvalar
    const slotSize = Math.floor(Math.min(boxW * 1.12, (region.w - inner * 2) / (PK.CONFIG.MAX_SLOTS * 1.18), slotRowH0 * 0.82));
    L.slotSize = slotSize;
    L.slotGap = Math.round(slotSize * 0.16);
    const slotRowH = Math.round(slotSize + inner * 1.4);

    // 4) Masa: gerektiği kadar büyük; artan alan bloğu ortalamak için kullanılır
    const tableAvail = region.h - dockH - slotRowH - inner * 2;
    const neededTable = (maxStack - 1) * L.boxStep + boxH + inner * 3;
    let tableH = Math.min(tableAvail, neededTable * 1.08);
    let extra = tableAvail - tableH;
    // Dikey ekranda boş kalan üst alana Pamuk ve konuşma balonu yerleşir
    let catH = 0;
    if (!landscape && extra > 110) {
      catH = Math.round(Math.min(150, extra * 0.55));
      L.catArea = { x: region.x, y: region.y, w: region.w, h: catH };
      extra -= catH;
    }
    tableH += extra * 0.25;
    const y0 = region.y + catH + extra * 0.75 * 0.45;

    L.dock = { x: region.x, y: y0, w: region.w, h: dockH };
    L.slotRow = { x: region.x, y: y0 + dockH + inner, w: region.w, h: slotRowH };
    L.table = { x: region.x, y: L.slotRow.y + slotRowH + inner, w: region.w, h: tableH };
    const colW = Math.min(boxW * (landscape ? 1.16 : 1.07), (region.w - inner * 2) / cols);
    L.colW = colW;
    L.colsX0 = region.x + (region.w - colW * cols) / 2;
    L.colsBaseY = L.table.y + L.table.h - inner * 1.2;          // yığınların alt çizgisi

    // 5) Kamyon konumları
    L.truckH = truckH;
    L.truckW = truckH * 2;
    L.roadY = L.dock.y + dockH * 0.88;                          // tekerleklerin bastığı çizgi
    const activeCx = region.x + region.w * 0.03 + L.truckW / 2;
    L.truckActive = { x: activeCx, y: L.roadY - L.truckH / 2 };
    L.queueScale = qs;
    L.truckQueue = [];
    let qx = activeCx + L.truckW * 0.5 + gapT * 1.5;
    for (let i = 0; i < q; i++) {
      const qw = L.truckW * qs;
      L.truckQueue.push({ x: qx + qw / 2, y: L.roadY - (L.truckH * qs) / 2 });
      qx += qw + gapT;
    }
    L.truckEnterX = region.x + region.w + L.truckW;       // sağdan girer
    L.truckExitX = region.x - L.truckW * 1.2;             // soldan çıkar
    return L;
  }

  // ---- Konum yardımcıları ----
  function columnCenterX(L, col) { return L.colsX0 + L.colW * (col + 0.5); }

  function boxInColumn(L, col, index) {
    return { x: columnCenterX(L, col), y: L.colsBaseY - L.boxH / 2 - index * L.boxStep };
  }

  function slotPos(L, i, slotCount) {
    const total = slotCount * L.slotSize + (slotCount - 1) * L.slotGap;
    const x0 = L.slotRow.x + (L.slotRow.w - total) / 2;
    return { x: x0 + i * (L.slotSize + L.slotGap) + L.slotSize / 2, y: L.slotRow.y + L.slotRow.h / 2 };
  }

  // Kamyon kasasındaki k. koli yeri (kamyon merkezine göre, ölçekli)
  function cargoPos(L, truck, k) {
    const W = L.truckW * truck.scale, H = L.truckH * truck.scale;
    const bedX0 = truck.x - W / 2 + W * 0.35, bedW = W * 0.62;
    return { x: bedX0 + bedW * (k + 0.5) / 3, y: truck.y - H / 2 + H * 0.5, w: (bedW / 3) * 0.86 };
  }

  // Dokunulan noktanın hangi sütuna denk geldiğini bulur (-1 = hiçbiri)
  function columnAt(L, x, y, cols) {
    if (y < L.table.y || y > L.table.y + L.table.h + 4) return -1;
    const c = Math.floor((x - L.colsX0) / L.colW);
    return c >= 0 && c < cols ? c : -1;
  }

  PK.Layout = { compute, columnCenterX, boxInColumn, slotPos, cargoPos, columnAt };
})(globalThis.PK = globalThis.PK || {});
