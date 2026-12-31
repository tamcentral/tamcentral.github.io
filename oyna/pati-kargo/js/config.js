/*
 * Pati Kargo - Genel ayarlar
 * Oyunun tüm sabit değerleri burada. Bir şeyi değiştirmek istediğinde önce buraya bak.
 */
(function (PK) {
  'use strict';

  PK.CONFIG = {
    VERSION: '0.1.0',

    // Platform: 'pc' = bilgisayar/web (ekrana göre yatay düzen)
    //           'tel' = telefon (her zaman dikey düzen; bilgisayarda telefon çerçevesinde önizlenir)
    PLATFORM: 'pc',
    SAVE_KEY: 'patikargo_save_v1',

    // Oyun kuralları
    TRUCK_CAPACITY: 3,      // Bir kamyon kaç koli alır
    BASE_SLOTS: 5,          // Bekleme yuvası sayısı
    MAX_SLOTS: 7,           // Güçlendiricilerle çıkılabilecek en fazla yuva
    VISIBLE_QUEUE: 2,       // Aktif kamyonun arkasında görünen kamyon sayısı

    // Görüntü
    DPR_MAX: 2,             // Zayıf cihazlarda performans için piksel yoğunluğu sınırı
    FONT: '"Fredoka", "Nunito", "Segoe UI", system-ui, sans-serif',

    // Renk paleti: her renk için ana, açık ve koyu ton (ışık-gölge için)
    COLORS: [
      { name: 'Kırmızı', base: '#EF5A4C', light: '#FF9585', dark: '#A9302A' },
      { name: 'Mavi',    base: '#3D8BEB', light: '#86BDFF', dark: '#1F55A3' },
      { name: 'Yeşil',   base: '#5DBB46', light: '#9BE07F', dark: '#33801F' },
      { name: 'Sarı',    base: '#F6C33B', light: '#FFE182', dark: '#B5841A' },
      { name: 'Mor',     base: '#9A62E0', light: '#C7A2FF', dark: '#6334A6' },
      { name: 'Turuncu', base: '#F68A35', light: '#FFB878', dark: '#B4561A' },
      { name: 'Pembe',   base: '#EE6AA7', light: '#FFA6CF', dark: '#A93A70' },
      { name: 'Turkuaz', base: '#2DC3B3', light: '#79EADC', dark: '#16877B' }
    ],

    // Ödüller (altın)
    REWARD: { normal: 10, hard: 20, superHard: 30 },
    STARS_PER_LEVEL: 1,

    // Güçlendirici fiyatları (altın)
    BOOSTER_COST: { undo: 100, shuffle: 150, slot: 200 },
    START_BOOSTERS: { undo: 2, shuffle: 1, slot: 1 },

    // Reklam kuralları
    ADS: {
      firstInterstitialLevel: 8,  // Bu seviyeden önce geçiş reklamı yok
      interstitialEvery: 2,       // Kaç seviyede bir geçiş reklamı
      minSecondsBetween: 75       // İki geçiş reklamı arası en az süre
    },

    // Bölümler: her CHAPTER_LEN seviyede bir yeni tema (arka plan, masa, yol, ortam efekti)
    CHAPTER_LEN: 15,
    THEMES: [
      { name: 'Pati Mahallesi', bg: ['#FFE3C4', '#FFD0CF', '#E6CBF4'], pattern: 'rgba(160,90,120,0.07)',
        table: { top: '#F6DDBE', bottom: '#E8BF94', edge: '#C8935F', line: 'rgba(150,90,50,0.13)', style: 'wood' },
        road: ['#6E6587', '#4E4766'], ambient: 'dust' },
      { name: 'Liman', bg: ['#D2F0FF', '#B7DDF2', '#CFE0FF'], pattern: 'rgba(40,110,170,0.08)',
        table: { top: '#E2C9A3', bottom: '#BE9A6E', edge: '#8A6640', line: 'rgba(90,55,25,0.2)', style: 'crate' },
        road: ['#5C6F86', '#3E4E63'], ambient: 'bubble' },
      { name: 'Karlı Dağ', bg: ['#F3F8FF', '#DCE8FA', '#C7D3F0'], pattern: 'rgba(90,120,180,0.08)',
        table: { top: '#F4F9FF', bottom: '#CCDDF0', edge: '#8FA9C8', line: 'rgba(120,160,210,0.25)', style: 'ice' },
        road: ['#7C8AA6', '#5A6884'], ambient: 'snow' },
      { name: 'Gece Pazarı', bg: ['#3A2C5C', '#4D3476', '#241E40'], pattern: 'rgba(255,220,150,0.06)',
        table: { top: '#8C6A9E', bottom: '#5E4472', edge: '#3E2B50', line: 'rgba(255,255,255,0.08)', style: 'wood' },
        road: ['#2B2440', '#1C1830'], ambient: 'firefly' },
      { name: 'Çiçek Bahçesi', bg: ['#EAF8D6', '#FCE4EE', '#FFF3CB'], pattern: 'rgba(90,150,60,0.08)',
        table: { top: '#C4E6A0', bottom: '#93C66B', edge: '#5F9440', line: 'rgba(60,110,30,0.18)', style: 'grass' },
        road: ['#7A6A5A', '#5A4C40'], ambient: 'petal' },
      { name: 'Çöl Kervanı', bg: ['#FFE9BC', '#FFD39E', '#F6B98C'], pattern: 'rgba(170,110,40,0.08)',
        table: { top: '#F5DCA8', bottom: '#DDB675', edge: '#B0844A', line: 'rgba(160,110,50,0.2)', style: 'sand' },
        road: ['#8E6E5A', '#6A5040'], ambient: 'sand' }
    ],

    // Pamuk'un dükkânı (meta ilerleme)
    SHOP: {
      rooms: [
        { name: 'Vitrin',       items: ['Tabela', 'Paspas', 'Saksı', 'Lamba', 'Kedi Yatağı'] },
        { name: 'Mama Rafı',    items: ['Raf', 'Mama Kabı', 'Konserve', 'Kavanoz', 'Fiyat Panosu'] },
        { name: 'Oyun Köşesi',  items: ['Tırmalama', 'Top', 'Tünel', 'Olta', 'Minder'] },
        { name: 'Bakım Masası', items: ['Masa', 'Tarak', 'Ayna', 'Havlu', 'Kurdele'] },
        { name: 'Kafe',         items: ['Tezgâh', 'Fincan', 'Sandalye', 'Pasta', 'Menü'] },
        { name: 'Bahçe',        items: ['Çit', 'Çiçek', 'Salıncak', 'Kuş Evi', 'Fıskiye'] }
      ],
      itemCost: [1, 1, 2, 2, 3],  // yıldız
      cats: ['Pamuk', 'Fındık', 'Duman', 'Tarçın', 'Boncuk', 'Zeytin', 'Karamel']
    }
  };

  // Grafik kalitesi (main.js otomatik ayarlar): 2 = yüksek, 1 = orta, 0 = düşük
  PK.Quality = { level: 2, dpr: [1, 1.5, 2] };

  // Seviyenin bölümü ve teması
  PK.Themes = {
    chapterOf(level) { return Math.floor((level - 1) / PK.CONFIG.CHAPTER_LEN) + 1; },
    forLevel(level) {
      const T = PK.CONFIG.THEMES;
      return T[(this.chapterOf(level) - 1) % T.length];
    },
    isChapterStart(level) { return level > 1 && (level - 1) % PK.CONFIG.CHAPTER_LEN === 0; }
  };
})(globalThis.PK = globalThis.PK || {});
