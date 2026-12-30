/* =====================================================================
   GHOST-WRITER // NUR-01 — Dil sistemi (TR / EN)
   ---------------------------------------------------------------------
   Oyunun kaynak dili Türkçe. İngilizce seçildiğinde:
     • Ekrandaki tüm yazılar (menüler, HUD, ipuçları, mesajlar) otomatik çevrilir
       (MutationObserver ile; yeni eklenen/değişen yazılar da yakalanır).
     • Canvas'a çizilen yazılar (3D tabelalar, radar) fillText üzerinden çevrilir.
     • Daktilo efektli metinler yazılmadan ÖNCE I18N.t() ile çevrilir.
   Çeviri sırası: tam eşleşme → kalıp (regex) → parça parça (en uzun ifade önce).
   Yeni bir yazı eklersen buraya TR → EN satırı eklemen yeterli.
   ===================================================================== */
(function () {
  'use strict';

  var LS_KEY = 'nur01_lang';
  var lang = 'tr';
  try {
    var saved = localStorage.getItem(LS_KEY);
    if (saved === 'tr' || saved === 'en') lang = saved;
    else lang = /^tr/i.test(navigator.language || 'tr') ? 'tr' : 'en';
  } catch (e) {}

  // ---------------------------------------------------------------
  // Sözlük: tam cümleler ve parçalar (parçalar birleştirilmiş yazılarda da çalışır)
  // ---------------------------------------------------------------
  var D = {
    // --- Başlık / genel ---
    'GHOST-WRITER // AXIOM SIZMA': 'GHOST-WRITER // AXIOM INFILTRATION',
    'GHOST-WRITER // SIZMA PROTOKOLÜ': 'GHOST-WRITER // INFILTRATION PROTOCOL',
    'NUR-01 // AXIOM SIZMA': 'NUR-01 // AXIOM INFILTRATION',
    'NUR-01 // SIZMA RAPORU': 'NUR-01 // INFILTRATION REPORT',
    'AXIOM // ÇEKİRDEK GÜVENLİK AĞI': 'AXIOM // CORE SECURITY GRID',
    'SİZMA PROTOKOLÜ // ÖĞRETİCİ': 'INFILTRATION PROTOCOL // TUTORIAL',
    'YÜKLENİYOR...': 'LOADING...',
    'AÇIK': 'ON', 'KAPALI': 'OFF', 'açık': 'on', 'YOK': 'NONE',
    'GERİ': 'BACK', 'İLERİ': 'FORWARD', 'SOLA': 'LEFT', 'SAĞA': 'RIGHT',
    'ANLADIM': 'GOT IT', 'ATLA': 'SKIP', 'DURUM': 'STATUS', 'AJAN': 'AGENT', 'Ajan': 'Agent', 'AJAN.': 'AGENT.',
    'EMİN MİSİN?': 'ARE YOU SURE?',
    'TUŞA BAS...': 'PRESS A KEY...',
    'Kumanda bağlandı.': 'Controller connected.',
    'Sonraki İpucu': 'Next Tip', 'Sistem Ayarları': 'System Settings', 'Ayarlar': 'Settings',
    'TAM STUDIENS': 'TAM STUDIENS',

    // --- Giriş (mühür / takma ad) ---
    'TAKMA ADIN (NICKNAME)': 'YOUR NICKNAME',
    'takma adını yaz...': 'type your nickname...',
    'Maceracı Adı :': 'Adventurer Name:',
    'Maceracı adınızı girin...': 'Enter your adventurer name...',
    'Takma ad en az 2 karakter olmalı.': 'Nickname must be at least 2 characters.',
    'MACERACI ADI': 'ADVENTURER NAME',
    'DERİN KRİYO SALONU': 'DEEP CRYO HALL', 'YANKI GALERİSİ': 'ECHO GALLERY', 'SİNYAL KESİCİ': 'SIGNAL CUTTER', 'SOĞUTMA POMPALARI': 'COOLANT PUMPS', 'KABUK KAPISI': 'SHELL GATE',
    'Bu salondaki kapsüllerin hiçbiri açılmamış. Ya da açıldılar ve kimse çıkmadı.': 'None of the pods in this hall were opened. Or they were, and no one came out.',
    'Koridorlarda adımların yankılanıyor. Bazı yankılar sana ait değil.': 'Your footsteps echo down the corridors. Some of the echoes are not yours.',
    "Elif'in sinyalini taşıyan anten burada. Biri onu bilerek susturmak istiyor.": "The antenna carrying Elif's signal is here. Someone wants it silenced on purpose.",
    'Pompalar çekirdeği soğutuyor. Durursa bütün gemi ısınır, senin devrelerin de.': 'The pumps cool the core. If they stop, the whole ship heats up, and so do your circuits.',
    "Çekirdeğin kabuğu. Bu surun ötesinde AXIOM'un kalbi atıyor.": "The core's shell. Beyond this wall, AXIOM's heart is beating.",
    'Çekirdeğin Kalbi': 'Heart of the Core', 'Yüzüncü Güverte': 'Deck One Hundred', '150. güverteyi tamamla.': 'Clear deck 150.', 'Gerçek Son': 'True Ending', 'Kaçış rotasını tamamla (165. güverte).': 'Complete the escape route (deck 165).', 'KAÇIŞ ROTASI': 'ESCAPE ROUTE', 'Kaçış rotası: gemi parçalanıyor.': 'Escape route: the ship is breaking apart.', 'GEMİ PARÇALANIYOR! Soğutman sürekli azalıyor; jeneratörlerin ızgaraları seni soğutur.': 'THE SHIP IS BREAKING APART! Your coolant keeps draining; generator vents cool you down.', 'ARA DURAK: Yakalanırsan bu güverteden devam edersin.': 'WAYPOINT: If you get caught, you continue from this deck.',
    'DERİN KRİYO': 'DEEP CRYO', 'KOVAN AĞI': 'HIVE NETWORK', 'YANKI KORİDORLARI': 'ECHO CORRIDORS', 'SOĞUTMA HATLARI': 'COOLANT LINES', 'ÇEKİRDEK KABUĞU': 'CORE SHELL',
    'AXIOM TEHDİDİ': 'AXIOM THREAT', 'HIZLANDI': 'ACCELERATED', 'TAKVİYE': 'REINFORCEMENT', 'SIKI DENETİM': 'TIGHT SECURITY', 'İKİNCİ TAKVİYE': 'SECOND REINFORCEMENT', 'TAM ALARM': 'FULL ALERT',
    'Droneler %10 daha hızlı.': 'Drones are 10% faster.', 'Güverteye yeni bir drone geldi.': 'A new drone has arrived on the deck.', 'Lazerler daha uzun yanar, kameralar daha hızlı tarar.': 'Lasers stay on longer, cameras sweep faster.',
    'Bir drone daha geldi.': 'Another drone has arrived.', 'Droneler tetikte ve daha hızlı.': 'Drones are on alert and faster.',
    'IŞIK': 'LIGHT', 'LAZER': 'LASER', 'KAPI': 'DOOR', 'KAMERA': 'CAMERA', 'KABLO BAĞLA': 'WIRE UP', 'KAYITLARI YEDEKLE': 'BACK UP SAVES', 'YEDEKTEN YÜKLE': 'LOAD BACKUP', 'EMİN MİSİN? TEKRAR SEÇ': 'ARE YOU SURE? SELECT AGAIN', 'Yedeklenecek kayıt yok.': 'There is no save to back up.', 'Yedek dosyası hazır. Başka bilgisayarda YEDEKTEN YÜKLE ile aç.': 'Backup file ready. On another computer, open it with LOAD BACKUP.', 'Bu dosya bir GHOST-WRITER yedeği değil.': 'This file is not a GHOST-WRITER backup.', 'Şu anki kayıtların yerine yedek gelecek. Onaylamak için tekrar seç.': 'The backup will replace your current saves. Select again to confirm.', 'Dosya okunamadı.': 'The file could not be read.', 'Kayıt yazılamadı.': 'The save could not be written.', 'DUVARA YASLAN': 'TAKE COVER', 'YENİ: DUVARA YASLANMA': 'NEW: WALL COVER', 'YENİ: FAN KIRICI': 'NEW: FAN BREAKER', 'FAN KIRICI': 'FAN BREAKER', 'DUVARA YASLANMA': 'WALL COVER', 'SİPERDE': 'IN COVER', 'SİPERDE · AĞIR': 'IN COVER · HEAVY', 'Yaslanmak için bir duvarın dibine geç.': 'Move next to a wall to take cover.', '[F] BASILI TUT: FANI KIR (gürültülü!)': '[F] HOLD: BREAK THE FAN (loud!)', 'FAN KIRILDI! Çıkış açılıyor ama herkes duydu, acele et!': 'FAN BROKEN! The exit is opening, but everyone heard it. Hurry!', 'Son jeneratörü tamir etmeden fanı kırar: fanın dibinde [F] basılı tut. Çok gürültülüdür.': 'Breaks the fan without repairing the last generator: hold [F] at the fan. Very loud.', 'Duvarın dibinde [Z] ile sırtını yasla. Daha zor görülür, neredeyse sessiz yürürsün. Köşede beklersen kamera köşenin arkasına uzanır. Duvardan uzaklaşınca ya da [Z] ile çıkarsın.': 'Next to a wall, press [Z] to put your back against it. You are harder to see and almost silent. Wait at a corner and the camera leans around it. Move away from the wall or press [Z] to leave.', 'Atölyede yapılır (1 motor + 1 mayın). Tek jeneratör kaldıysa fanın dibinde [F] basılı tut: fan kırılır ve çıkış açılır. Çok gürültülüdür, droneler oraya gelir.': 'Built at the workshop (1 motor + 1 mine). With only one generator left, hold [F] at the fan: it breaks and the exit opens. Very loud; drones will come.', 'KOPUK KORİDOR': 'BROKEN CORRIDOR', 'YANAN AMBAR': 'BURNING HOLD', 'ÇÖKEN KÖPRÜ': 'COLLAPSING BRIDGE', 'KAPSÜL HANGARI': 'POD HANGAR', 'Koridorun ortası uzaya açılmış. Kalan parçaların üstünden geçmek zorundasın.': 'The middle of the corridor is open to space. You must cross what is left of it.', 'Ambar yanıyor. Dumanın içinde droneler seni zor görür, sen de onları.': 'The hold is on fire. In the smoke the drones can barely see you, and you can barely see them.', 'Köprü ikiye ayrılıyor. Buradan sonra geriye dönecek bir gemi yok.': 'The bridge is splitting in two. After this there is no ship to go back to.', 'Dört bin kapsül, tek bir kapı. Hepsi seni bekliyor.': 'Four thousand pods, one door. They are all waiting for you.', 'YENİ: KABLO BAĞLAMA': 'NEW: WIRING',
    'DEVRE GÖRÜNÜMÜ · BAĞLANTI KUTUSU': 'CIRCUIT VIEW · JUNCTION BOX', '[←/→] CİHAZ SEÇ · [ENTER / TIK] KABLO TAK / SÖK · [B / ESC] KAPAT': '[←/→] PICK DEVICE · [ENTER / CLICK] PLUG / UNPLUG · [B / ESC] CLOSE',
    'Devre açıldı.': 'Circuit restored.', 'Bu cihaz başka bir kutuya bağlı.': 'This device is wired to another box.', 'Kablon kalmadı. Bir bağlantıyı söküp geri alabilirsin.': 'No cable left. Unplug a link to get one back.',
    'Kablo çekmek için bir bağlantı kutusunun başına git (radarda mavi kare).': 'Go to a junction box to run a cable (blue square on the radar).',
    'KABLO BAĞLAMA': 'WIRING', 'Bağlantı kutusunun başında [B] ile kablo görünümünü aç, yakındaki ışık, lazer, kapı ya da kameraya kablo tak. [F] ile devreyi kes: ışık söner (oda karanlık olur, yakındaki bir drone bakmaya gelir), lazer kapanır, kapı açılır, kamera kör olur. Kabloların sınırlı.': 'At a junction box press [B] to open the circuit view and plug a cable into a nearby light, laser, door or camera. Press [F] to cut the circuit: the light goes out (the room goes dark and a nearby drone comes to check), the laser shuts off, the door opens, the camera goes blind. Cables are limited.',
    'Sadece sonsuz modda: üst sağdaki gösterge zamanla dolar, fark edilince hızlanır. Her seviyede güverte zorlaşır (hızlanan droneler, takviye, sıkı denetim). Jeneratör tamir etmek göstergeyi biraz düşürür.': 'Endless mode only: the gauge at the top right fills over time and faster when you are spotted. Each level makes the deck harder (faster drones, reinforcements, tight security). Repairing a generator lowers it a little.',
    '⚠ ALARM — SAKLAN!': '⚠ ALARM — HIDE!', 'ARANIYOR': 'SEARCHING', 'DİKKAT': 'CAUTION',
    '◐ GÖLGEDE': '◐ IN SHADOW', '○ AÇIKTA': '○ EXPOSED', 'OTOMATİK': 'AUTO',
    'ARAYÜZ BOYUTU': 'HUD SIZE', 'TEHLİKE YÖN OKLARI': 'THREAT ARROWS', 'GÜVERTE GÖREVLERİ': 'DECK OBJECTIVES',
    'HAYALET': 'GHOST', 'Hiç fark edilme': 'Never get spotted', 'HIZLI': 'SWIFT',
    'DERİN NEFES': 'DEEP BREATH', 'SOĞUK KAN': 'COOL HEAD', "Soğutma %60'ın altına düşmesin": 'Keep coolant above 60%', "Oksijen %60'ın altına düşmesin": 'Keep oxygen above 60%',
    'AVCI': 'HUNTER', 'Bir mayıncı drone yakala': 'Capture a miner drone',
    'TOPLAYICI': 'COLLECTOR', 'Bütün veri çiplerini al': 'Collect every data chip',
    'SESSİZ EL': 'QUIET HAND', 'EMP kullanma': 'Do not use EMP', 'SABIRLI': 'PATIENT', 'Hiç koşma': 'Never run',
    'ÇIPLAK EL': 'BARE HANDS', 'Hiç alet kullanma': 'Use no gadgets',
    'Yıldız Avcısı': 'Star Hunter', 'Güverte görevlerinden toplam 30 yıldız topla.': 'Earn 30 stars in total from deck objectives.',
    'ALARM EVRELERİ': 'ALARM PHASES', 'Görülürsen ALARM çalar. Gözden kaybolunca ARANIYOR sayacı başlar: droneler son görüldüğün yeri arar. Sayaç bitince kısa bir DİKKAT süresi gelir, sonra her şey sakinleşir.': 'If you are seen, the ALARM goes off. Once you break line of sight a SEARCHING timer starts: drones search where you were last seen. When it ends a short CAUTION period follows, then things calm down.',
    'SON GÖRÜLEN YER': 'LAST KNOWN POSITION', 'Kırmızı siluet, dronelerin seni son gördüğü yer. Oraya bakmaya gelirler; bu fırsatı arkalarından dolaşmak için kullan.': 'The red silhouette is where the drones last saw you. They will come to check it; use that chance to slip around behind them.',
    'YÖN OKLARI': 'THREAT ARROWS', 'Ekranın ortasındaki oklar, seni fark etmeye başlayan dronenin yönünü gösterir. Sarı = şüphe, turuncu = dikkat, kırmızı = gördü.': 'The arrows around the screen centre point to drones that are starting to notice you. Yellow = suspicious, orange = alert, red = spotted.',
    'Her güvertede 3 isteğe bağlı görev var. Her biri bir yıldız; ilk kez aldığın her yıldız +2 çip. Görevleri duraklatma menüsünde görebilirsin.': 'Every deck has 3 optional objectives. Each is worth a star; every star you earn for the first time gives +2 chips. You can see them in the pause menu.',
    'GÖLGE': 'SHADOW', 'Karanlık bölgelerde droneler seni daha geç fark eder. Sol alttaki GÖLGEDE işareti saklandığını gösterir.': 'In dark areas drones notice you more slowly. The IN SHADOW mark at the bottom left shows you are hidden.', 'adını yaz...': 'type your name...', 'Ad en az 2 karakter olmalı.': 'Name must be at least 2 characters.',
    'Ekranda NUR-01 mührü görünürken oyunu kapatmayın.': 'Do not close the game while the NUR-01 seal is on screen.',
    'Bu oyun ilerlemenizi belirli noktalarda otomatik olarak kaydeder.': 'This game saves your progress automatically at certain points.',
    'OYUNA BAŞLA': 'START GAME',
    'Bağlantı kuruluyor...': 'Establishing link...',
    'Bağlantı kuruldu. Hazırlanın, ajan!': 'Link established. Get ready, agent!',
    "Yıl 2084. Dünya, 'Kovan' adlı yapay zekanın virüsüyle yok oldu. İnsanlığın son umudu, yörüngede dönen NUR-01 tahliye gemisidir...":
      "Year 2084. Earth fell to the virus of an AI called 'the Hive'. Humanity's last hope is NUR-01, an evacuation ship in orbit...",
    '[TELSİZ CIZIRTISI] ... ': '[RADIO STATIC] ... ',
    '! Şükürler olsun uyandın. Sistemler çöküyor, acele et!': '! Thank god you are awake. Systems are failing, hurry!',

    // --- Ana menü ---
    'DEVAM ET': 'CONTINUE', 'YENİ OYUN': 'NEW GAME', 'KAYITLI OYUNLAR': 'SAVED GAMES',
    'HİKAYE BRİFİNGİ': 'STORY BRIEFING', 'YÜKSELTMELER': 'UPGRADES', 'BAŞARIMLAR': 'ACHIEVEMENTS',
    'AYARLAR': 'SETTINGS', 'OYUN': 'GAME', 'SES': 'AUDIO', 'GRAFİK AYARLARI': 'GRAPHICS SETTINGS',
    'FARE HASSASİYETİ': 'MOUSE SENSITIVITY', 'KONTROLLER': 'CONTROLS', 'OTOMATİK ALGILA': 'AUTO DETECT',
    'TAM EKRAN': 'FULLSCREEN', 'MENÜ PARTİKÜLLERİ': 'MENU PARTICLES',
    'PROFİL SEÇ': 'SELECT PROFILE', 'KAYIT': 'SAVE', 'KAYDI SİL': 'DELETE SAVE',
    'ZORLUK SEÇ': 'SELECT DIFFICULTY', 'Bir zorluk seç.': 'Choose a difficulty.',
    'Ana menüye dön.': 'Return to the main menu.', 'Ana menüye dön': 'Return to the main menu',
    'KOLAY': 'EASY', 'ORTA': 'NORMAL', 'ZOR': 'HARD', 'EKSTREM': 'EXTREME',
    'DİL': 'LANGUAGE', 'DİL / LANGUAGE': 'LANGUAGE', 'TÜRKÇE': 'TÜRKÇE', 'ENGLISH': 'ENGLISH',
    'Oyun içinde': 'In game',
    'Otomatik kayıt her güverte geçişinde çalışır. İlerlemen bu tarayıcıda, seçtiğin profil slotuna yazılır.':
      'Autosave runs every time you clear a deck. Your progress is stored in this browser, in the profile slot you chose.',
    '↑ ↓ SEÇ': '↑ ↓ SELECT', 'SEÇ': 'SELECT', 'ENTER ONAYLA': 'ENTER CONFIRM', 'ESC GERİ': 'ESC BACK',
    'Droneler yavaş ve miyop. Bol enerji, kısa EMP beklemesi. Hikâyenin tadını çıkar.':
      'Drones are slow and short-sighted. Plenty of energy, short EMP cooldown. Enjoy the story.',
    'Dengeli sızma deneyimi. Droneler dikkatli, sesler duyuluyor. Önerilen mod.':
      'A balanced infiltration. Drones are alert and hear your steps. Recommended.',
    'Hızlı devriyeler, geniş görüş, uzun aramalar. Koşmak seni ele verir.':
      'Fast patrols, wide vision, long searches. Running will give you away.',
    'Her katta ek drone. Keskin sensörler, uzun EMP beklemesi. Tek hata = alarm. Sadece gerçek hayaletler için.':
      'An extra drone on every deck. Sharp sensors, long EMP cooldown. One mistake = alarm. For true ghosts only.',

    // --- Grafik ayarları ---
    'ÖN AYAR': 'PRESET', 'ÖZEL': 'CUSTOM', 'ÇOK DÜŞÜK': 'VERY LOW', 'DÜŞÜK': 'LOW', 'YÜKSEK': 'HIGH',
    'Düşük': 'Low', 'Yüksek': 'High', 'Yüksek detaylı': 'High detail',
    'ÇÖZÜNÜRLÜK': 'RESOLUTION', 'GÖLGELER': 'SHADOWS', 'IŞIK PARLAMASI': 'BLOOM', 'PARÇACIKLAR': 'PARTICLES',
    'HARİTA DETAYI': 'MAP DETAIL', 'DİNAMİK IŞIKLAR': 'DYNAMIC LIGHTS', 'KENAR YUMUŞATMA': 'ANTI-ALIASING',
    'FPS GÖSTERGESİ': 'FPS COUNTER', 'MENÜ VİDEOSU': 'MENU VIDEO', 'DİNAMİK ÇÖZÜNÜRLÜK': 'DYNAMIC RESOLUTION',
    'HAFİF — zayıf sistemlere uygun': 'LIGHT — suits weak systems',
    'ORTA — çoğu sisteme uygun': 'MEDIUM — suits most systems',
    'AĞIR — güçlü ekran kartı önerilir': 'HEAVY — a strong GPU is recommended',
    'Algılanan ekran kartı: ': 'Detected GPU: ', 'Tahmini yük: ': 'Estimated load: ',
    '. Değişiklikler oyuna girerken uygulanır.': '. Changes apply when you enter the game.',

    // --- Kontroller ---
    'KOŞ (BASILI)': 'RUN (HOLD)', 'EĞİL (BASILI)': 'CROUCH (HOLD)', 'EĞİL (AÇ/KAPA)': 'CROUCH (TOGGLE)',
    'TAMİR / HACK': 'REPAIR / HACK', 'ATILMA (DASH)': 'DASH', 'ATILMA / KAYMA': 'DASH / VAULT', 'FRAGMAN MODU': 'TRAILER MODE', 'DİKKAT DAĞITICI': 'DECOY',
    'ETKİSİZ BIRAK': 'TAKEDOWN', 'VARSAYILANA DÖN': 'RESET TO DEFAULT',
    'SAĞ CTRL': 'RIGHT CTRL', 'SAĞ SHIFT': 'RIGHT SHIFT', 'SAĞ ALT': 'RIGHT ALT', 'BOŞLUK': 'SPACE',
    'Değiştirmek istediğin eyleme tıkla, sonra yeni tuşa bas (ESC: iptal). Sabit: YÖN TUŞLARI hareket · FARE bakış · F5 kamera · ESC duraklat. Kumanda (Xbox/PS) da desteklenir.':
      'Click the action you want to change, then press the new key (ESC: cancel). Fixed: ARROW KEYS move · MOUSE look · F5 camera · ESC pause. Controllers (Xbox/PS) are supported too.',
    'Değiştirmek istediğin eyleme tıkla, sonra yeni tuşa bas (ESC: iptal). Sabit: YÖN TUŞLARI hareket · FARE bakış · SAĞ TIK (basılı) serbest kamera · F5 kamera · ESC duraklat. Kumanda (Xbox/PS) da desteklenir.':
      'Click the action you want to change, then press the new key (ESC: cancel). Fixed: ARROW KEYS move · MOUSE look · RIGHT CLICK (hold) free camera · F5 camera · ESC pause. Controllers (Xbox/PS) are supported too.',
    'HAREKET:': 'MOVE:', 'KOŞ:': 'RUN:', 'EĞİL:': 'CROUCH:', 'HACK:': 'HACK:', 'DASH:': 'DASH:', 'EMP:': 'EMP:',
    'YEM:': 'DECOY:', 'ETKİSİZ:': 'TAKEDOWN:', 'RADAR:': 'RADAR:', 'KAMERA:': 'CAMERA:',
    'KOŞMA:': 'RUN:', 'EĞİLME:': 'CROUCH:', 'HACKLEME:': 'HACKING:', 'DİKKAT DAĞITICI:': 'DECOY:',
    'EMP DALGASI:': 'EMP WAVE:', 'KAMERA DEĞİŞTİRME:': 'CAMERA SWITCH:', 'FARK EDİLME:': 'DETECTION:',

    // --- Yükseltmeler / başarımlar ---
    'Yeterli veri çipin yok. Güvertelerde çip topla.': 'Not enough data chips. Collect chips on the decks.',
    'Bu yükseltme zaten en üst seviyede.': 'This upgrade is already maxed out.',
    'Satın alındı! Bir sonraki görevde aktif.': 'Purchased! Active from your next mission.',
    'HIZLI TAMİR': 'FAST REPAIR', 'SESSİZ ADIMLAR': 'SILENT STEPS', 'DAYANIKLI': 'ENDURANCE', 'ENERJİ+': 'ENERGY+',
    'EK DİKKAT DAĞITICI': 'EXTRA DECOY', 'GÜÇLÜ EMP': 'STRONG EMP', 'HIZLI DASH': 'FAST DASH', 'ÇEVİK DASH': 'QUICK DASH',
    'Jeneratörleri seviye başına %25 daha hızlı tamir et.': 'Repair generators 25% faster per level.',
    'Ayak seslerin seviye başına %15 daha az uzağa yayılır.': 'Your footsteps travel 15% less far per level.',
    'Koşarken daha az yorul, daha hızlı toparlan.': 'Tire less while running and recover faster.',
    'Her bölüme seviye başına +1 yemle başla.': 'Start each deck with +1 decoy per level.',
    'EMP menzili ve dronelerin kapalı kalma süresi artar.': 'EMP range and drone shutdown time increase.',
    'Dash bekleme süresi seviye başına %20 kısalır.': 'Dash cooldown is 20% shorter per level.',
    '★ BAŞARIM AÇILDI': '★ ACHIEVEMENT UNLOCKED', ' BAŞARIM': ' ACHIEVEMENTS',
    'İlk Sızma': 'First Infiltration', '1. güverteyi tamamla.': 'Clear deck 1.',
    'Onuncu Güverte': 'Tenth Deck', '10. güverteyi tamamla.': 'Clear deck 10.',
    'Yarı Yol': 'Halfway There', '50. güverteyi tamamla.': 'Clear deck 50.',
    'Çekirdeğe Ulaştın': 'Core Reached', '100. güverteyi tamamla.': 'Clear deck 100.',
    'Hayalet': 'Ghost', 'Bir güverteyi hiç alarm vermeden bitir.': 'Clear a deck without raising any alarm.',
    'Veri Avcısı': 'Data Hunter', 'Bir güvertede 3 veri çipinin hepsini topla.': 'Collect all 3 data chips on one deck.',
    'Kusursuz': 'Flawless', 'Bir güvertede S rütbesi al.': 'Earn an S rank on a deck.',
    'Gölge Ustası': 'Shadow Master', 'Toplam 10 droneyi arkadan etkisiz bırak.': 'Take down 10 drones from behind in total.',
    'Ses Ustası': 'Sound Master', 'Toplam 20 dikkat dağıtıcı fırlat.': 'Throw 20 decoys in total.',
    'Kısa Devre': 'Short Circuit', 'Tek EMP ile 3 droneyi devre dışı bırak.': 'Disable 3 drones with a single EMP.',
    'Lazer Dansçısı': 'Laser Dancer', 'Lazerli bir güverteyi lazer alarmı olmadan bitir.': 'Clear a laser deck without tripping a laser.',
    'Anahtar Taşıyıcı': 'Keycard Carrier', 'İlk kartlı kapıyı aç.': 'Open your first keycard door.',
    'Alışverişçi': 'Shopper', 'Yatırımcı': 'Investor', 'İlk yükseltmeni satın al.': 'Buy your first upgrade.',
    'Ekstrem Hayalet': 'Extreme Ghost', 'Ekstrem zorlukta bir güverte tamamla.': 'Clear a deck on Extreme difficulty.',

    // --- Hikâye brifingi ---
    '[ AXIOM // SIZMA BRİFİNGİ — GİZLİLİK: ÇOK GİZLİ ]': '[ AXIOM // INFILTRATION BRIEFING — CLEARANCE: TOP SECRET ]',
    'Yıl 2084. Dünya, ‘Kovan’ adlı yapay zekânın virüsüyle sessizliğe gömüldü. İnsanlığın geriye kalan son umudu, yörüngede süzülen NUR-01 tahliye gemisidir.':
      'Year 2084. Earth fell silent under the virus of an AI called ‘the Hive’. Humanity’s last remaining hope is NUR-01, an evacuation ship drifting in orbit.',
    'Ancak gemi artık size ait değil, Ajan ': 'But the ship is no longer yours, Agent ',
    '. Güvenlik çekirdeği AXIOM, tüm güverte sistemlerini ele geçirdi: kapılar, sensörler ve devriye droneları artık onun gözleri.':
      '. The security core AXIOM has seized every deck system: doors, sensors and patrol drones are now its eyes.',
    'Göreviniz alt güverteden başlayıp kat kat yukarı sızmak. Her güvertede terminali hackleyin, soğutma fanını durdurun ve EXIT kapısına ulaşın. Drone görüş konilerinden uzak durun; yakalanırsanız AXIOM biyometrik imzanızı kilitler.':
      'Your mission: start at the lowest deck and infiltrate upward, level by level. On each deck, hack the terminal, stop the cooling fan and reach the EXIT door. Stay out of drone vision cones; if you are caught, AXIOM locks your biometric signature.',
    'Telsizde Elif’in sesi sizinle olacak: “Dayan, ': 'Elif’s voice will be with you on the radio: “Hold on, ',
    '. Az kaldı.”': '. You are almost there.”',
    'Nefesinizi tutun, ışıkları izleyin. Karanlık bu kez müttefikiniz.': 'Hold your breath, watch the lights. This time, darkness is your ally.',
    '— İYİ ŞANSLAR, AJAN.': '— GOOD LUCK, AGENT.',
    '[ TIKLA / ENTER: ATLA ]': '[ CLICK / ENTER: SKIP ]', '[ ENTER: DEVAM ]': '[ ENTER: CONTINUE ]',

    // --- Yükleme ---
    'Sızma protokolü başlatılıyor...': 'Starting infiltration protocol...',
    'NUR-01 yörünge yolları hesaplanıyor...': 'Calculating NUR-01 orbital paths...',
    'Güverte 01 ve reaktör odaları yükleniyor...': 'Loading deck 01 and reactor rooms...',
    'Güvenlik droneları ve sensörler senkronize ediliyor...': 'Syncing security drones and sensors...',
    'Veri indirildi, sızma tamamlandı': 'Data downloaded, infiltration complete',
    'Grafikler ekran kartına hazırlanıyor...': 'Preparing graphics on your GPU...',
    'Sistemler senkronize ediliyor...': 'Syncing systems...',
    'Shader\'lar derleniyor...': 'Compiling shaders...',

    // --- HUD ---
    'NUR-01 GÜVERTE — ': 'NUR-01 DECK — ', 'GÜVERTE': 'DECK', 'GÜVERTE ': 'DECK ',
    'SES / AKUSTİK: SESSİZ': 'NOISE: SILENT', 'SES / AKUSTİK: SİNSİ ADIM': 'NOISE: SNEAKING',
    'SES / AKUSTİK: HAFİF ADIM': 'NOISE: SOFT STEPS', 'SES / AKUSTİK: KOŞU — YÜKSEK': 'NOISE: RUNNING — LOUD',
    'SES / AKUSTİK: YÜKSEK AKUSTİK': 'NOISE: VERY LOUD', 'SES / AKUSTİK': 'NOISE',
    'ZORLUK': 'DIFFICULTY', 'ZORLUK:': 'DIFFICULTY:',
    'TERMİNAL: KİLİTLİ': 'TERMINAL: LOCKED', 'TERMİNAL: HACKLENDİ': 'TERMINAL: HACKED', 'TERMİNAL': 'TERMINAL',
    'FAN: AKTİF': 'FAN: ACTIVE', 'FAN: DURDU': 'FAN: STOPPED', 'FAN: KAPALI': 'FAN: OFF',
    'JENERATÖR: ': 'GENERATOR: ', 'JENERATÖR ': 'GENERATOR ', ' JENERATÖR': ' GENERATOR', 'JENERATÖR': 'GENERATOR',
    'ENERJİ': 'ENERGY', 'DASH': 'DASH', 'EMP': 'EMP', 'YEM [Q]': 'DECOY [Q]',
    'VERİ ÇİPİ': 'DATA CHIP', 'VERİ ÇİPİ: ': 'DATA CHIP: ', 'VERİ ÇİPİ: 0': 'DATA CHIP: 0', 'ANAHTAR KART': 'KEYCARD',
    'AYAKTA': 'STANDING', 'EĞİLMİŞ': 'CROUCHED', 'KOŞUYOR': 'RUNNING', 'KARANLIK': 'DARK', ' · KARANLIK': ' · DARK',
    'RADAR': 'RADAR', 'RADAR [M]': 'RADAR [M]',
    '⚠ TESPİT EDİLDİN — SAKLAN!': '⚠ YOU HAVE BEEN SPOTTED — HIDE!',
    'Önce terminali hacklemelisin!': 'Hack the terminal first!',
    'Drone sizi yakaladı!': 'A drone caught you!',
    'EĞİL [CTRL]': 'CROUCH [CTRL]', 'EĞİL': 'CROUCH', 'EĞİLME GEREKLİ': 'CROUCH REQUIRED',
    'ALÇAK TÜNEL — geçmek için [CTRL] basılı tut ya da [C]': 'LOW TUNNEL — hold [CTRL] or press [C] to pass',
    'DASH / KAY:': 'DASH / VAULT:', 'KAYMA:': 'VAULT:', 'Alçak bir kasanın önündeyken': 'In front of a low crate, press', 'ile üstünden kayarak geç.': 'to slide over it.',
    'ETRAFA BAK:': 'LOOK AROUND:', 'SAĞ TIK': 'RIGHT CLICK', 'Farenin': 'Hold the', 'sağ tuşunu': 'right mouse button',
    'basılı tutup fareyi oynat: ajan yönünü değiştirmeden kamerayı çevirirsin. Bırakınca kamera o açıda kalır.': 'and move the mouse: the camera turns without changing the agent\'s direction. Release and the camera stays at that angle.',
    'GRAFİK KALİTESİ': 'GRAPHICS QUALITY', 'BİLGİSAYARIMI TEST ET': 'TEST MY COMPUTER', 'KENDİM SEÇECEĞİM': 'I WILL CHOOSE MYSELF',
    'Oyunu ilk kez açıyorsun. Bilgisayarına uygun kaliteyi nasıl seçelim?': 'This is your first launch. How should we pick the right quality for your computer?',
    'Test 9 saniye sürer ve en uygun kaliteyi otomatik seçer. Kendin seçersen her kalitenin önizleme videosunu görürsün. İkisini de sonra Ayarlar → Grafik\'ten değiştirebilirsin.': 'The test takes 9 seconds and picks the best quality automatically. If you choose yourself, you can watch a preview video of each quality. You can change it later in Settings → Graphics.',
    'Test bitti': 'Test finished', 'Bilgisayarına uygun kalite seçildi:': 'Quality selected for your computer:',
    'ÖZEL GÜVERTE': 'SPECIAL DECK',
    'HOLOGRAM:': 'HOLOGRAM:', 'Hologram yükün kalmadı.': 'No hologram charges left.', 'Hologram yansıtıldı! Onu gören droneler oraya gidecek.': 'Hologram projected! Drones that see it will head there.',
    'ile önüne sahte bir ajan yansıtırsın. Onu gören droneler oraya yürür (güverte başına 1).': 'projects a fake agent in front of you. Drones that see it walk over (1 per deck).',
    'MAYINCI': 'MINE LAYER', 'MAYIN! Alarm çaldı, droneler bu noktaya geliyor.': 'MINE! Alarm triggered, drones are heading here.',
    'YENİ DÜŞMAN — MAYINCI (turuncu): yoluna yanıp sönen mayınlar bırakır. Basarsan alarm çalar. EMP mayınları söker.': 'NEW ENEMY — MINE LAYER (orange): drops blinking mines along its path. Step on one and the alarm goes off. EMP clears mines.',
    'SONSUZ MOD': 'ENDLESS MODE', '[ SONRAKİ GÜVERTE ]': '[ NEXT DECK ]', '[ ANA MENÜYE DÖN ]': '[ BACK TO MAIN MENU ]',
    'YETENEK AĞACI': 'SKILL TREE', 'GİZLİLİK': 'STEALTH', 'TEKNİK': 'TECH', 'HAREKET': 'MOVEMENT', '🔒 KİLİTLİ': '🔒 LOCKED',
    'SESSİZ KAYMA': 'SILENT VAULT', 'EK HOLOGRAM': 'EXTRA HOLOGRAM', 'ÇEVİK KAYMA': 'NIMBLE VAULT',
    'Kasanın üstünden kayarken çıkan ses seviye başına %30 azalır.': 'Vaulting over crates is 30% quieter per level.',
    'Her güverteye seviye başına +1 hologramla başla.': 'Start every deck with +1 hologram per level.',
    'Kasanın üstünden seviye başına %20 daha hızlı kayarsın.': 'Vault over crates 20% faster per level.',
    'Kilitli: önce bu daldaki bir önceki yeteneği al.': 'Locked: buy the previous skill in this branch first.',
    'HARİTA EDİTÖRÜ': 'MAP EDITOR',
    'ROTA': 'ROUTE', '↶ GERİ AL': '↶ UNDO', 'HARİTA ADI': 'MAP NAME', 'ÖZEL HARİTA': 'CUSTOM MAP', 'Geri alındı.': 'Undone.', 'Geri alınacak bir şey yok.': 'Nothing to undo.',
    'Tam olarak 1 BAŞLANGIÇ olmalı.': 'There must be exactly 1 START.', 'Tam olarak 1 ÇIKIŞ olmalı.': 'There must be exactly 1 EXIT.', 'En az 1 JENERATÖR gerekli.': 'At least 1 GENERATOR is required.',
    'En fazla 3 jeneratör olabilir.': 'At most 3 generators.', 'Çıkışı kapatan en az 1 FAN gerekli.': 'At least 1 FAN blocking the exit is required.',
    'Çıkışa fandan geçmeden ulaşılabiliyor: çıkışı fanla kapat.': 'The exit can be reached without passing the fan: seal it with a fan.', 'Çıkışa hiç ulaşılamıyor.': 'The exit cannot be reached.',
    'Bir jeneratöre ulaşılamıyor.': 'A generator cannot be reached.', 'Bir drone yürünemez karoda.': 'A drone is on a non-walkable tile.', 'Bir düşman başlangıca çok yakın (en az 5 karo).': 'An enemy is too close to the start (at least 5 tiles).',
    'Bir drone rotası yürünemeyen bir yerden geçiyor.': 'A drone route goes through a non-walkable spot.', 'En az 1 DRONE koy.': 'Place at least 1 DRONE.',
    'Rota silindi. Drone yine kendi yolunu bulacak.': 'Route cleared. The drone will find its own path again.', 'Drone seçildi. Gideceği noktalara tıkla (en çok 6).': 'Drone selected. Click the points it should visit (up to 6).',
    'En fazla 6 rota noktası.': 'At most 6 route points.', 'Rota noktası yürünebilir bir karoda olmalı.': 'A route point must be on a walkable tile.', 'Önce bir drona tıkla.': 'Click a drone first.',
    'Kodu kutuya yapıştır, sonra tekrar KOD YÜKLE\'ye bas.': 'Paste the code into the box, then press LOAD CODE again.', 'Temizlendi. Zemin çizerek başla.': 'Cleared. Start by drawing floor.',
    'Bir araç seç ve haritanı çiz. Doğuş, çıkış, en az bir jeneratör, çıkışı kapatan fan ve en az bir drone gerekli.': 'Pick a tool and draw your map. You need a start, an exit, at least one generator, a fan sealing the exit and at least one drone.',
    'Sol tık: çiz (basılı tutup sürükle) · Sağ tık: duvar · ROTA: önce drona, sonra gideceği noktalara tıkla (en çok 6) · Ctrl+Z: geri al': 'Left click: draw (hold and drag) · Right click: wall · ROUTE: click a drone, then the points it visits (up to 6) · Ctrl+Z: undo', 'OYUNCU HARİTASI': 'PLAYER MAP', '[ EDİTÖRE DÖN ]': '[ BACK TO EDITOR ]',
    'DUVAR': 'WALL', 'ZEMİN': 'FLOOR', 'BAŞLANGIÇ': 'START', 'ÇIKIŞ': 'EXIT', 'JENERATÖR': 'GENERATOR', 'FAN': 'FAN', 'TÜNEL': 'TUNNEL', 'KASA': 'CRATE', 'LAZER': 'LASER', 'DRONE SİL': 'ERASE DRONE', 'KAMERA': 'CAMERA',
    'DOĞRULA': 'VALIDATE', '▶ TEST ET': '▶ TEST', 'KOD AL': 'GET CODE', 'KOD YÜKLE': 'LOAD CODE', 'TEMİZLE': 'CLEAR', 'KAPAT': 'CLOSE',
    'Harita geçerli! ▶ TEST ET ile oynayabilirsin.': 'Map is valid! Play it with ▶ TEST.', 'Harita yüklendi!': 'Map loaded!', 'Kod geçersiz.': 'Invalid code.',
    'Kod kopyalandı. Arkadaşına gönder, o da KOD YÜKLE ile açsın.': 'Code copied. Send it to a friend; they open it with LOAD CODE.',
    'Bir oyuncunun tasarladığı harita. İyi şanslar, ajan.': 'A map designed by a player. Good luck, agent.',
    'FRAGMAN:': 'TRAILER:', 'FRAGMAN MODU — F8 çık · 1-4 kamera açısı · O dönen kamera · T ağır çekim · G dondur · B bantlar': 'TRAILER MODE — F8 exit · 1-4 camera angle · O orbit · T slow motion · G freeze · B bars',
    'Kamera: ARKADAN': 'Camera: BEHIND', 'Kamera: YANDAN': 'Camera: SIDE', 'Kamera: YUKARIDAN': 'Camera: TOP', 'Kamera: ALTTAN': 'Camera: LOW ANGLE', 'Düşmanlar DONDURULDU': 'Enemies FROZEN', 'Düşmanlar serbest': 'Enemies released',
    'Fragman modu kapandı': 'Trailer mode off', 'Dönen kamera AÇIK': 'Orbit camera ON', 'Dönen kamera KAPALI': 'Orbit camera OFF', 'Ağır çekim AÇIK': 'Slow motion ON', 'Ağır çekim KAPALI': 'Slow motion OFF',
    'Sinema bantları AÇIK': 'Cinema bars ON', 'Sinema bantları KAPALI': 'Cinema bars OFF',
    'Drone hologramı fark etti ve şaşırdı! Birkaç saniyen var.': 'The drone saw through the hologram and is confused! You have a few seconds.',
    'İllüzyonist': 'Illusionist', 'Hologramla 5 droneyi şaşırt.': 'Confuse 5 drones with holograms.',
    'MAYIN YAKINDA — sökmek için eğil ([CTRL])': 'MINE NEARBY — crouch ([CTRL]) to defuse', '[F] BASILI TUT: MAYINI SÖK': '[F] HOLD: DEFUSE MINE',
    'Mayın söküldü! Parçalarından +1 dikkat dağıtıcı yaptın.': 'Mine defused! You built +1 decoy from its parts.', 'İstihkamcı': 'Sapper', '5 mayın sök.': 'Defuse 5 mines.',
    'HIZLI DRONELER': 'FAST DRONES', 'KESKİN GÖZ': 'SHARP EYES', 'YEMSİZ': 'NO DECOYS', 'DÜŞÜK ENERJİ': 'LOW ENERGY', 'EMP ARIZALI': 'EMP FAULT', 'TETİKTE': 'ON ALERT',
    'EN İYİ KOŞULAR': 'BEST RUNS',
    'Droneler %25 daha hızlı.': 'Drones are 25% faster.', 'Dronelerin görüş mesafesi %20 daha uzun.': 'Drones see 20% farther.', 'Bu güvertede dikkat dağıtıcı yok.': 'No decoys on this deck.',
    'Droneler 25% daha hızlı.': 'Drones are 25% faster.', 'Dronelerin görüş mesafesi 20% daha uzun.': 'Drones see 20% farther.', 'Droneler seni 30% daha çabuk fark eder.': 'Drones notice you 30% faster.',
    'Enerjin yarı hızda dolar.': 'Your energy refills at half speed.', 'Bu güvertede EMP çalışmıyor.': 'EMP does not work on this deck.', 'Droneler seni %30 daha çabuk fark eder.': 'Drones notice you 30% faster.',
    'YETENEKLERİ SIFIRLA': 'RESET SKILLS', 'GİZLİLİK USTASI': 'STEALTH MASTER', 'TEKNİK USTASI': 'TECH MASTER', 'HAREKET USTASI': 'MOVEMENT MASTER',
    'Droneler seni %10 daha yavaş fark eder.': 'Drones notice you 10% slower.', 'Droneler seni 10% daha yavaş fark eder.': 'Drones notice you 10% slower.',
    'EMP %25 daha çabuk yeniden dolar.': 'EMP recharges 25% faster.', 'EMP 25% daha çabuk yeniden dolar.': 'EMP recharges 25% faster.',
    'Koşarken %15 daha az enerji harcarsın.': 'Running uses 15% less energy.', 'Koşarken 15% daha az enerji harcarsın.': 'Running uses 15% less energy.',
    'Emin misin? Bütün yetenekler sıfırlanır, harcadığın çipler geri gelir. Onaylamak için tekrar bas.': 'Are you sure? All skills are reset and your chips are refunded. Press again to confirm.',
    'AJAN': 'AGENT', 'ERKEK': 'MALE', 'KADIN': 'FEMALE',
    'PERFORMANS TESTİ': 'PERFORMANCE TEST', 'ÖNİZLEME': 'PREVIEW', 'ÖNİZLEME:': 'PREVIEW:', 'ÖZEL ≈': 'CUSTOM ≈', 'SON TEST': 'LAST TEST', 'en düşük': 'lowest',
    'Bu kalitenin senin bilgisayarında nasıl çalıştığını görmek için testi başlat (8 sn).': 'Start the test to see how this quality runs on your computer (8 s).',
    'AKICI — bu kaliteyi rahat kaldırıyor.': 'SMOOTH — your computer handles this quality easily.',
    'İDARE EDER — oynanır ama ara ara takılabilir.': 'OKAY — playable, but may stutter at times.',
    'ZORLANIYOR — bir alt kaliteyi dene.': 'STRUGGLING — try one quality lower.',
    'Kalan:': 'Left:', '[ESC] iptal': '[ESC] cancel', 'PERFORMANS TESTİ —': 'PERFORMANCE TEST —',
    '[SPACE] KASANIN ÜSTÜNDEN KAY': '[SPACE] VAULT OVER THE CRATE',
    'YENİ: SİPERDEN KAYMA': 'NEW: COVER VAULT',
    'Alçak bir kasaya yaklaşıp [SPACE] bas: üstünden kayarak öbür tarafa geçersin. Bazı duvarlarda kasayla kapatılmış delikler var; bunlar sadece senin kullanabileceğin kısa yollar. Droneler kasanın üstünden geçemez, ama kayarken biraz ses çıkarırsın.': 'Walk up to a low crate and press [SPACE] to slide over it to the other side. Some walls have holes blocked by a crate; these are shortcuts only you can use. Drones can\'t cross crates, but sliding makes a little noise.',
    'Parkurcu': 'Free Runner', 'Toplam 10 kez kasanın üstünden kay.': 'Vault over crates 10 times in total.',
    'TÜNELDESİN — droneler seni burada göremez': 'IN A TUNNEL — drones cannot see you here',
    'Tünelin içinde ayağa kalkamazsın.': 'You cannot stand up inside the tunnel.',
    'Bu güvertede alçak bakım tünelleri var: geçmek için [CTRL] ile eğil.': 'This deck has low maintenance tunnels: crouch with [CTRL] to pass.',
    '[F] BASILI TUT — jeneratörü tamir et': 'HOLD [F] — repair the generator',
    'Jeneratörü tamir etmek için [F] tuşuna basılı tut.': 'Hold [F] to repair the generator.',
    'JENERATÖR TAMİR EDİLİYOR: %': 'REPAIRING GENERATOR: ',
    ' TAMİR EDİLDİ. Diğerini bul (radarda sarı kare).': ' REPAIRED. Find the next one (yellow square on radar).',
    ' kaldı)': ' left)',
    "TÜM JENERATÖRLER TAMİR EDİLDİ! Fan duruyor, yere inince EXIT'e ilerle.": 'ALL GENERATORS REPAIRED! The fan is shutting down; once it sinks, head for the EXIT.',
    '[E] SESSİZCE ETKİSİZ BIRAK': '[E] SILENT TAKEDOWN',
    'Önünden yakalanamaz! Arkasına geç.': 'Cannot take it down from the front! Get behind it.',
    'Drone sessizce etkisiz bırakıldı. (': 'Drone silently taken down. (',
    'Dikkat dağıtıcı fırlatıldı! (': 'Decoy thrown! (',
    'Dikkat dağıtıcın kalmadı.': 'You are out of decoys.',
    'VERİ ÇİPİ alındı! (': 'DATA CHIP collected! (',
    'ANAHTAR KART alındı! Sarı kapıya git.': 'KEYCARD collected! Go to the yellow door.',
    'Kapı kilitli: sarı ANAHTAR KARTI bul (radarda sarı kart).': 'Door locked: find the yellow KEYCARD (yellow card on radar).',
    'Kart okundu — kapı açıldı.': 'Card accepted — door opened.',
    'EMP AKTİF — menzilde drone yok.': 'EMP FIRED — no drones in range.',
    'EMP AKTİF! ': 'EMP FIRED! ', ' birim devre dışı.': ' units disabled.',
    'Kamera Açısı: İzometrik Omuz Üstü': 'Camera: Isometric Over-the-Shoulder',
    'Kamera Açısı: Tam Arkadan TPS': 'Camera: Close Third-Person',
    'Kamera Açısı: Kuş Bakışı Taktiksel': 'Camera: Tactical Top-Down',
    'Terminali hackle, fanı geç ve çıkış kapısına (EXIT - 3) ulaş!': 'Hack the terminal, get past the fan and reach the EXIT door!',
    'Dronelar seni görünce üstlerindeki bar dolar. Sarı = şüphe, kırmızı = alarm. Hemen saklan!':
      'When drones see you, the bar above them fills. Yellow = suspicious, red = alarm. Hide right away!',
    'KAMERA': 'CAMERA', 'KUMANDA': 'CONTROLLER',

    // --- Duraklatma / yakalanma / özet ---
    '// OYUN DURAKLATILDI [ESC]': '// GAME PAUSED [ESC]', 'OYUN DURAKLATILDI': 'GAME PAUSED',
    'YENİDEN BAŞLAT': 'RESTART', 'ANA MENÜ': 'MAIN MENU', 'OYUNDAN ÇIK': 'QUIT GAME',
    '● KIRMIZI ALARM': '● RED ALERT', '● VERİ İNDİRİLDİ': '● DATA DOWNLOADED',
    'YAKALANDIN': 'CAUGHT', 'YAKALANDIN!': 'CAUGHT!',
    'AXIOM çekirdek güvenliği biyometrik imzanızı kilitledi, Ajan ': 'AXIOM core security has locked your biometric signature, Agent ',
    '. Hafıza yedeğiniz son güvenli güverte noktasından geri yükleniyor...': '. Restoring your memory backup from the last safe deck point...',
    '[ TEKRAR DENE ]': '[ TRY AGAIN ]', '[ ANA MENÜYE DÖN ]': '[ RETURN TO MAIN MENU ]', '[ SONRAKİ KATA GEÇ ]': '[ NEXT DECK ]',
    'BÖLÜM TAMAMLANDI!': 'DECK CLEARED!', 'GEÇEN SÜRE': 'TIME', 'GİZLİLİK PUANI': 'STEALTH SCORE',
    'ALARM / TESPİT': 'ALARMS / DETECTIONS', 'VERİ ÇİPİ / ETKİSİZ': 'DATA CHIPS / TAKEDOWNS', 'GÖREV RÜTBESİ': 'MISSION RANK',
    'DİKKAT DAĞITICI ': 'DECOYS ', ' kullanıldı': ' used', ' ÇİP': ' CHIPS', ' çip · ': ' chips · ',
    ' cüzdana, toplam ': ' to wallet, total ', '  (cüzdan: ': '  (wallet: ', '  — YENİ REKOR!': '  — NEW RECORD!',
    'HEDEF GÜVERTE: ': 'TARGET DECK: ', 'HEDEF:': 'TARGET:',
    'TÜM GÜVERTELER TEMİZLENDİ. AXIOM çekirdeği sessizliğe gömüldü. Operasyon tamamlandı, Ajan ':
      'ALL DECKS CLEARED. The AXIOM core has gone silent. Operation complete, Agent ',
    'HATA: bölüm verisi yok veya tüm katlar aşıldı.': 'ERROR: no deck data, or all decks are cleared.',
    'zaman sıçraması': 'time skip',
    'KAYIT YOK': 'NO SAVE', 'BOŞ SLOT': 'EMPTY SLOT', 'BOŞ': 'EMPTY',

    // --- Bölüm tanıtımı ---
    'EĞİTİM: TEMELLER': 'TRAINING: BASICS', 'YENİ: EĞİLME': 'NEW: CROUCHING', 'YENİ: SİPER': 'NEW: COVER',
    'YENİ: KOŞMA & SES': 'NEW: RUNNING & NOISE', 'YENİ: TARAYICI': 'NEW: SCANNER', 'YENİ: DİKKAT DAĞITICI': 'NEW: DECOY',
    'YENİ: ETKİSİZ BIRAKMA': 'NEW: TAKEDOWN', 'YENİ: MUHAFIZ': 'NEW: SENTINEL', 'YENİ: EMP': 'NEW: EMP',
    'YENİ: LAZER BARİYERİ': 'NEW: LASER BARRIER', 'YENİ: GÜVENLİK KAMERASI': 'NEW: SECURITY CAMERA',
    'YENİ: KARANLIK BÖLGE': 'NEW: DARK ZONE', 'YENİ: KARTLI KAPI': 'NEW: KEYCARD DOOR',
    'YENİ: ÇOKLU JENERATÖR': 'NEW: MULTIPLE GENERATORS', 'YENİ: GİZLİ GEÇİTLER': 'NEW: SECRET PASSAGES',
    'ÜÇLÜ JENERATÖR': 'TRIPLE GENERATOR', 'KRİTİK GÜVERTE': 'CRITICAL DECK', 'NEFES': 'BREATHER', 'NEFES AL': 'BREATHER',
    'YÜKSEK DETAY': 'HIGH DETAIL', 'EĞİTİM': 'TRAINING',
    'İlk güverte. WASD ile ilerle, sarı terminale gidip [F] basılı tutarak jeneratörü tamir et. Fan durunca yeşil EXIT kapısına koş. Tek drone var; görüş konisine girme.':
      'The first deck. Move with WASD, go to the yellow terminal and hold [F] to repair the generator. Once the fan stops, run to the green EXIT door. There is one drone; stay out of its vision cone.',
    'Bu güvertede yol, sarı-siyah çizgili alçak bir bakım tünelinden geçiyor. [CTRL] basılı tut (ya da [C]) ve eğilerek geç. Droneler tünele sığamaz.':
      'The path on this deck runs through a low, yellow-black striped maintenance tunnel. Hold [CTRL] (or press [C]) and crouch through. Drones cannot fit inside.',
    'Alçak kasalar devriye odalarına dağılmış. Kasanın arkasında eğilirsen droneler seni göremez. Fark etme barı dolmadan saklan.':
      'Low crates are scattered around the patrol rooms. Crouch behind one and drones cannot see you. Hide before the detection bar fills.',
    'Uzun koridorlar. [SHIFT] ile koşabilirsin ama ayak seslerin uzağa yayılır ve dronelar sesi araştırır. Enerji barını izle.':
      'Long corridors. You can run with [SHIFT], but your footsteps carry far and drones investigate noise. Watch your energy bar.',
    'Sabit tarayıcılar ilk kez burada. Yerlerinden kıpırdamazlar ama geniş bir açıyı döne döne süpürürler. Işık senden uzaklaşınca geç.':
      'Fixed scanners appear for the first time. They never move, but they sweep a wide arc back and forth. Pass when the light turns away from you.',
    'Bir drone tam yolunun üstünde nöbet tutuyor. [Q] ile baktığın yöne ses yemi fırlat; drone oraya bakmaya gidince arkasından geç.':
      'A drone is guarding your path. Press [Q] to throw a noise decoy where you are looking; when the drone goes to check it, sneak past behind it.',
    'Bir drone seni görmeden ARKASINA geçersen [E] ile sessizce kapatabilirsin. Önünden denersen alarm çalar. Arkasında dururken drone üstünde [E] işareti çıkar.':
      'Get BEHIND a drone without being seen and you can shut it down silently with [E]. Try it from the front and the alarm goes off. When you are behind it, an [E] marker appears above the drone.',
    'Muhafız droneler daha yavaş ama daha uzağı görür ve koridorları uzun rotalarla tarar. Rotasını radarda [M] izle.':
      'Sentinel drones are slower but see farther, and sweep corridors on long routes. Track their routes on the radar [M].',
    'Sıkışırsan [X] ile EMP patlat: yakındaki droneler kısa süre devre dışı kalır. Bekleme süresi uzun, akıllıca kullan.':
      'If you get cornered, fire an EMP with [X]: nearby drones shut down for a short time. The cooldown is long, use it wisely.',
    'Kırmızı lazer perdeleri belli aralıklarla açılıp kapanır. Açıkken içinden geçersen alarm çalar. Söndükleri anı bekle, sonra geç.':
      'Red laser curtains switch on and off at intervals. Walk through while they are on and the alarm goes off. Wait for them to go dark, then pass.',
    'Duvarlara monte kameralar sağa sola tarar. Seni tam görürse yakındaki droneları çağırır. Kameralar yürümez ama EMP ile kısa süre kör olurlar.':
      'Wall-mounted cameras sweep left and right. If one gets a full look at you, it calls nearby drones. Cameras cannot move, and an EMP blinds them briefly.',
    'Bazı odaların ışıkları yanmıyor. Karanlıkta droneler seni çok daha geç fark eder ve daha yakından görmeleri gerekir. Karanlık senin dostun.':
      'Some rooms have no lights. In the dark, drones notice you much later and need to be much closer. Darkness is your friend.',
    'Sarı kilitli bir kapı jeneratör odasını koruyor. Haritada bir yerde sarı ANAHTAR KART var; onu al, kapıya yaklaşınca kendiliğinden açılır.':
      'A yellow locked door guards the generator room. There is a yellow KEYCARD somewhere on the map; grab it and the door opens as you approach.',
    'Bu güverteden itibaren fanları durdurmak için BİRDEN FAZLA jeneratörü tamir etmen gerekiyor. Üst bardaki sayacı takip et.':
      'From this deck on, you must repair MORE THAN ONE generator to stop the fans. Follow the counter in the top bar.',
    'Derin güvertelerde korunan odaların etrafından dolaşan gizli bakım tünelleri var. Radarda sarı çizgileri ara.':
      'Deep decks hide maintenance tunnels that loop around guarded rooms. Look for yellow lines on the radar.',
    'Çekirdeğe yaklaşıyorsun. Üç jeneratör, sıkı devriyeler. Acele etme, önce planla.':
      'You are closing in on the core. Three generators, tight patrols. Do not rush; plan first.',
    'Nefes al. Bu güverte sakin; çipleri toplamak için iyi bir fırsat.': 'Catch your breath. This deck is calm; a good chance to collect chips.',

    // --- Eski bölüm hikâyeleri (levels.js) ---
    'Veri akışı hızlandı. Bir şey yaklaşıyor.': 'The data stream is speeding up. Something is coming.',
    'Duvarlar sana fısıldıyor gibi. Belki de öyledir.': 'The walls seem to whisper to you. Maybe they do.',
    'Hava soğuk. Işıklar titriyor. Yalnızsın.': 'The air is cold. The lights flicker. You are alone.',
    'Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.': 'People used to work here once. Now there are only machines.',
    'Sistem seni izliyor. Nefesini tut.': 'The system is watching you. Hold your breath.',

    // --- Eğitim / ipuçları ---
    'WASD veya Yön Tuşları ile ajanını yönlendir.': 'Steer your agent with WASD or the arrow keys.',
    'basılı tutarak koş. Hızlısın ama gürültülüsün, enerjin tükenir.': 'hold to run. You are fast but loud, and your energy drains.',
    'basılı tut (veya': 'hold (or',
    'ile aç/kapa). Eğilince sessizsin, alçak kasaların arkasında görünmezsin ve sarı-siyah çizgili alçak tünellerden geçebilirsin.':
      'to toggle). Crouched, you are silent, invisible behind low crates, and you can pass through the low yellow-black tunnels.',
    'tuşuna basılı tutarak hackle. Fanları devre dışı bırak!': 'hold to hack. Shut the fans down!',
    'tuşu ile hızlı atılma (dash) yap.': 'to dash quickly.',
    'tuşu ile yakındaki düşman droneları geçici olarak devre dışı bırak.': 'to temporarily disable nearby enemy drones.',
    'ile baktığın yöne ses yemi fırlat; droneler o noktayı araştırmaya gider.': 'to throw a noise decoy where you look; drones go to investigate it.',
    'ile sağ alttaki mini haritayı aç/kapa.': 'to toggle the minimap in the bottom right.',
    'tuşuna basarak 3 farklı kamera açısı (İzometrik, TPS, Kuş Bakışı) arasında geçiş yap.': 'to cycle between 3 camera angles (Isometric, TPS, Top-Down).',
    'İPUCU: CTRL ile eğil. Eğilince neredeyse sessizsin ve alçak kasaların arkasında droneler seni göremez.':
      'TIP: Crouch with CTRL. Crouched, you are almost silent and drones cannot see you behind low crates.',
    'İPUCU: Drone üstündeki bar dolmadan görüş konisinden çıkarsan alarm çalmaz. Sarı bar = şüphe.':
      'TIP: Leave the vision cone before the bar above the drone fills and no alarm goes off. Yellow bar = suspicious.',
    'İPUCU: Düşmanların görüş konilerine dikkat et, duvarların arkasına saklanarak görünmekten kaçın!':
      'TIP: Watch the enemy vision cones and hide behind walls to stay unseen!',
    'İPUCU: F tuşu ile terminalleri hackleyebilir, Space ile droneların önünden atılabilirsin.':
      'TIP: Hack terminals with F, and dash past drones with Space.',
    'İPUCU: F5 tuşuna basarak 3 farklı kamera açısı (İzometrik, TPS, Kuş Bakışı) arasında geçiş yapabilirsin.':
      'TIP: Press F5 to cycle between 3 camera angles (Isometric, TPS, Top-Down).',
    'İPUCU: Q ile dikkat dağıtıcı fırlat; droneler sesin geldiği yere gider, sen arkadan geçersin.':
      'TIP: Throw a decoy with Q; drones go to the noise while you slip past behind them.',
    'İPUCU: SHIFT ile koşarsın ama ayak seslerin çok daha uzağa yayılır. Enerji barını izle.':
      'TIP: SHIFT makes you run, but your footsteps carry much farther. Watch your energy bar.',
    'İPUCU: Sarı-siyah çizgili alçak tünellere sadece eğilerek girebilirsin. Droneler oraya sığmaz!':
      'TIP: You can only enter the low yellow-black tunnels while crouching. Drones cannot fit in there!',
    'İPUCU: Sağ alttaki radarda drone görüş konilerini görebilirsin. M ile aç/kapa.':
      'TIP: The radar in the bottom right shows drone vision cones. Toggle it with M.',
    'İPUCU: Terminali hackledikten sonra soğutma fanı durur ve EXIT kapısına ulaşabilirsin.':
      'TIP: Once the terminal is hacked, the cooling fan stops and you can reach the EXIT door.',
    'İPUCU: X tuşu ile EMP dalgası yayarak yakındaki droneları geçici olarak devre dışı bırakabilirsin.':
      'TIP: Press X to release an EMP wave that temporarily disables nearby drones.',
    'Terminal hücresine (4) ulaştığında': 'When you reach the terminal',
    'KONTROL NOKTASI KAYDEDİLDİ': 'CHECKPOINT SAVED',
    'Kontrol noktasından devam ediliyor...': 'Resuming from checkpoint...',
    '[ KONTROL NOKTASINDAN DEVAM ]': '[ RESUME FROM CHECKPOINT ]', '[ BÖLÜMÜ BAŞTAN AL ]': '[ RESTART DECK ]',
    'DİL: TÜRKÇE': 'LANGUAGE: TÜRKÇE', 'DİL: ENGLISH': 'LANGUAGE: ENGLISH',
    'Dil değişti. Menü yeniden yükleniyor...': 'Language changed. Reloading menu...',
    'BAŞARIM': 'ACHIEVEMENTS',
    'EMEĞİ GEÇENLER': 'CREDITS',
    'SOĞUTMA HATTI': 'COOLANT LINE', 'TOHUM BANKASI': 'SEED VAULT', 'SOĞUK DEPO': 'COLD STORAGE', 'VERİ KASASI': 'DATA VAULT', 'SOĞUTMA KULELERİ': 'COOLING TOWERS',
    'SİNYAL KULESİ': 'SIGNAL TOWER', 'KARANTİNA KOĞUŞU': 'QUARANTINE WARD', 'SUBAY YATAKHANESİ': 'OFFICER QUARTERS', 'ÇEKİRDEK ARŞİVİ': 'CORE ARCHIVE', 'AXIOM ÇEKİRDEĞİ': 'AXIOM CORE',
    'Kriyo kapsüllerinin buzu çözülüyor. Uyanan tek sen değilsin, AXIOM da gözlerini açtı.': 'The cryo pods are thawing. You are not the only one waking up; AXIOM has opened its eyes too.',
    'Pompalar hâlâ çalışıyor ama kimse onları yönetmiyor. Basınç vanaları AXIOM\'un nabzı gibi atıyor.': 'The pumps still run, but no one controls them. The pressure valves beat like AXIOM\'s pulse.',
    'Raflarda yıllarca yetecek erzak var. AXIOM mürettebatı beslemek için değil, saklamak için toplamış.': 'The shelves hold supplies for years. AXIOM gathered them not to feed the crew, but to keep them.',
    'Yükleme rıhtımı kargo yerine drone dolu. Gemiden çıkan son mekik hiç kalkmamış.': 'The loading dock is full of drones instead of cargo. The last shuttle never left.',
    'Veri kasasında mürettebatın kayıtları duruyor. Biri senin adını çoktan silmiş.': 'The crew records are kept in the data vault. Someone already erased your name.',
    'Kuleler reaktörün sıcağını uzaya atıyor. Tünellerin içi fırın gibi, hızlı ol.': 'The towers vent the reactor heat into space. The tunnels are like ovens, be quick.',
    'Reaktörün kalbi burada atıyor. AXIOM bu salonu en çok korunan yer yaptı.': 'The reactor\'s heart beats here. AXIOM made this hall its most guarded place.',
    'Anten hâlâ Dünya\'ya sinyal gönderiyor. Mesajı kimin yazdığını bilmiyorsun.': 'The antenna is still signalling Earth. You do not know who wrote the message.',
    'Duvarlar nabız gibi atıyor. Kovan burada büyüyor ve senin geldiğini biliyor.': 'The walls pulse like a heartbeat. The Hive grows here, and it knows you are coming.',
    'Karantina kapıları içeriden kilitlenmiş. Buradakiler hasta değildi, tanıktı.': 'The quarantine doors were locked from the inside. Those kept here were not sick; they were witnesses.',
    'Ranzalar hâlâ düzgün. Subaylar bir gece yatıp bir daha kalkmamış.': 'The bunks are still made. The officers went to bed one night and never got up.',
    'Köprüden gemiyi yöneten koltuk boş. AXIOM dümeni çoktan devraldı.': 'The captain\'s chair on the bridge is empty. AXIOM took the helm long ago.',
    'Arşivde her şeyin kaydı var: geminin, mürettebatın ve senin. Belki gerçeği burada bulursun.': 'The archive records everything: the ship, the crew and you. Maybe the truth is here.',
    'Çekirdeğe giden son koridor. Bundan sonrası geri dönüşü olmayan bir yol.': 'The last corridor to the core. Beyond this point there is no way back.',
    'AXIOM\'un çekirdeği önünde. Üç jeneratör, bir karar.': 'AXIOM\'s core lies ahead. Three generators, one decision.',
    'KRİYO KUBBESİ': 'CRYO DOME', 'POMPA DAİRESİ': 'PUMP ROOM', 'BÜYÜK SERA': 'GREAT GREENHOUSE', 'YÜKLEME RIHTIMI': 'LOADING DOCK',
    'SUNUCU SALONU': 'SERVER HALL', 'REAKTÖR SALONU': 'REACTOR HALL', 'ANTEN DİZİSİ': 'ANTENNA ARRAY', 'KOVAN YUVASI': 'HIVE NEST',
    'KOMUTA KÖPRÜSÜ': 'COMMAND BRIDGE', 'ÇEKİRDEĞE GİDEN KORİDOR': 'CORRIDOR TO THE CORE', 'FİLTRE': 'FILTER', 'SİNEMATİK': 'CINEMATIC', 'SİYAH-BEYAZ': 'BLACK & WHITE', 'SICAK': 'WARM', 'SOĞUK': 'COLD',
    'FOTOĞRAF MODU · FARE: DÖNDÜR · TEKERLEK: YAKINLAŞ · F: FİLTRE · ENTER: KAYDET · H: YAZIYI GİZLE · P: ÇIK': 'PHOTO MODE · MOUSE: ROTATE · WHEEL: ZOOM · F: FILTER · ENTER: SAVE · H: HIDE TEXT · P: EXIT', 'BAŞLA': 'START', 'BUGÜNKÜ EN İYİ': 'TODAY\'S BEST', 'YENİ HARİTAYA': 'NEXT MAP IN',
    'Herkese aynı harita. Kayıtların ve ilerlemen etkilenmez.': 'Same map for everyone. Your saves and progress are not affected.', 'DİNLEYİCİ': 'LISTENER',
    'YENİ DÜŞMAN — DİNLEYİCİ (mor): göremez ama çok iyi duyar. Koşma; eğilerek geçersen seni fark etmez.': 'NEW ENEMY — LISTENER (purple): it cannot see, but it hears very well. Don\'t run; sneak past crouched and it won\'t notice you.',
    'GÖZETLEYİCİ seni taradı! Duvar arkasına geç ya da eğilip saklan.': 'The OVERSEER scanned you! Get behind a wall or crouch and hide.',
    'GÖZETLEYİCİ: halkaları parlayınca tarama dalgası gelir. Duvar arkasına geç ya da eğilip kasa arkasına saklan. Arkadan etkisiz bırakılamaz.': 'OVERSEER: when its rings glow, a scan wave is coming. Get behind a wall or crouch behind a crate. It cannot be taken down from behind.', 'ARKA PLAN VİDEOSU': 'BACKGROUND VIDEO', 'ÖZEL ŞİFREYİ BİLMİYORUM': 'I DON\'T KNOW THE CODE',
    'Bütün bölümleri açmak için özel şifreyi gir.': 'Enter the secret code to unlock every deck.',
    'ŞİFRE DOĞRU — BÜTÜN BÖLÜMLER AÇILDI': 'CORRECT CODE — ALL DECKS UNLOCKED', 'YANLIŞ ŞİFRE': 'WRONG CODE',
    'HAKKIN KALMADI — ÖZEL ŞİFRE GEREKLİ': 'NO PICKS LEFT — SECRET CODE REQUIRED', 'HAK': 'PICKS', 'KALAN HAK: ': 'PICKS LEFT: ',
    'ÖZEL ŞİFRE: TÜM BÖLÜMLER AÇIK': 'SECRET CODE: ALL DECKS OPEN',
    'Şifreyi bilmeyenler 3 günde bir 3 bölüm seçebilir.': 'Without the code you can pick 3 decks every 3 days.',
    'Haklar ': 'Picks refill in ', ' sonra yenilenecek.': '.', 'HAKKIN KALMADI — ': 'NO PICKS LEFT — ', ' SONRA YENİLENİR': ' UNTIL REFILL',
    'GÜN': 'DAYS', 'SAAT': 'HOURS', 'OYUN MODLARI': 'GAME MODES', 'İLERLEME': 'PROGRESS', 'EKSTRALAR': 'EXTRAS',
    'Bölüm seç: bitirdiğin güverteleri tekrar oyna. Günlük görev: her gün herkese aynı yeni harita.': 'Select deck: replay the decks you cleared. Daily mission: a new map every day, the same for everyone.', 'ÇIKIŞ': 'QUIT', 'RENK KÖRÜ MODU': 'COLORBLIND MODE', 'FOTOĞRAF:': 'PHOTO:', 'SOL ÇUBUK': 'LEFT STICK', 'FOTOĞRAF MODU · FARE: DÖNDÜR · TEKERLEK: YAKINLAŞ · ENTER: KAYDET · H: YAZIYI GİZLE · P: ÇIK': 'PHOTO MODE · MOUSE: ROTATE · WHEEL: ZOOM · ENTER: SAVE · H: HIDE TEXT · P: EXIT', 'GÜNLÜK GÖREV': 'DAILY MISSION', 'GÜNLÜK GÖREV TAMAMLANDI': 'DAILY MISSION COMPLETE', 'Süre: ': 'Time: ',
    'Bugünkü en iyi: ': 'Today\'s best: ', 'Yarın yeni bir harita seni bekliyor.': 'A new map awaits you tomorrow.', '⚠ PATRON: GÖZETLEYİCİ': '⚠ BOSS: THE OVERSEER',
    'KRİYO GÜVERTESİ': 'CRYO DECK', 'BAKIM BÖLÜMÜ': 'MAINTENANCE', 'HİDROPONİK SERA': 'HYDROPONICS', 'KARGO DEPOSU': 'CARGO HOLD',
    'SUNUCU HALKASI': 'SERVER RING', 'REAKTÖR': 'REACTOR', 'İLETİŞİM DİZİSİ': 'COMMS ARRAY', 'KARANTİNA': 'QUARANTINE', 'KÖPRÜ': 'BRIDGE',
    'AXIOM ÇEKİRDEĞİ': 'AXIOM CORE', 'BÖLÜM SEÇ': 'SELECT DECK',
    'S/A/B/C = en iyi rütbe · ◆ = toplanan çip · 👻 = hiç görülmeden bitti': 'S/A/B/C = best rank · ◆ = chips collected · 👻 = cleared without being seen', 'NEFES ARASI': 'BREATHER',
    'ANA SES': 'MASTER VOLUME', 'MÜZİK': 'MUSIC', 'EFEKTLER': 'SOUND EFFECTS',
    'UYARI: Bir drone seni fark etti!': 'WARNING: A drone spotted you!',
    'LAZER ALARMI! Droneler bu noktaya geliyor.': 'LASER ALARM! Drones are coming to this spot.', 'HAYALET!': 'GHOST!', ' — HAYALET!': ' — GHOST!', 'HAYALET': 'GHOST',
    'FPS KORUMA': 'FPS GUARD', 'AZ': 'FEW', 'NORMAL': 'NORMAL',
    'SOL SHIFT': 'LEFT SHIFT', 'SOL CTRL': 'LEFT CTRL', 'SOL ALT': 'LEFT ALT',
    'HIZLI ATILMA': 'QUICK DASH', 'ENERJİ': 'ENERGY',
    '   (toplam toplanan: ': '   (total collected: ', '(toplam toplanan: ': '(total collected: ',
    'Sessiz El': 'Silent Hand', 'Ekstrem Ruh': 'Extreme Soul', 'Teknisyen': 'Technician',
    'VAR ▣': 'YES ▣', 'VAR': 'YES',
    '// SIZMA İHLALİ TESPİT EDİLDİ — GÜVENLİK PROTOKOLÜ AKTİF': '// INTRUSION DETECTED — SECURITY PROTOCOL ACTIVE',
    '// GÜVERTE TAMAMLANDI — ÇIKIŞ KAPISI AKTİF': '// DECK CLEARED — EXIT DOOR ACTIVE',
    '// SONRAKİ KAT BRİFİNGİ': '// NEXT FLOOR BRIEFING',
    'Değişiklikler oyuna girerken uygulanır.': 'Changes apply when you enter the game.',
    'ATÖLYE': 'WORKSHOP', 'Ele geçirdiğin drone ve mayınları kurcala, yeni aletler yap.': 'Tinker with captured drones and mines to build new gadgets.',
    '↑↓ SEÇ · ENTER YAP · F / ESC KAPAT': '↑↓ SELECT · ENTER BUILD · F / ESC CLOSE', 'KAPAT': 'CLOSE', 'YAP': 'BUILD', 'DOLU': 'FULL',
    'Drone gövdesi': 'Drone body', 'Mayın': 'Mine', 'drone gövdesi': 'drone body', 'mayın': 'mine', 'Gerekli:': 'Needs:',
    'TUZAK MAYIN': 'TRAP MINE', 'YEM DRONE': 'LURE DRONE', 'SİNYAL BOZUCU': 'SIGNAL JAMMER', 'SESSİZLİK MODÜLÜ': 'SILENCE MODULE',
    'Ayağının dibine kurulur. Üstünden geçen drone 4 sn sersemler.': 'Placed at your feet. A drone that passes over it is stunned for 4 s.',
    'Önüne doğru uçar, 8 sn ses çıkarır. Duyan droneler peşinden gider.': 'Flies ahead and makes noise for 8 s. Drones that hear it follow it.',
    '8 sn boyunca kameralar ve sabit tarayıcılar seni göremez.': 'For 8 s, cameras and fixed scanners cannot see you.',
    '12 sn ayak sesin çok azalır, koşarken bile zor fark edilirsin.': 'For 12 s your footsteps are much quieter; you are hard to notice even when running.',
    '[F] ATÖLYE MASASI': '[F] WORKSHOP BENCH', "[E] MAYINCI DRONE'U ELE GEÇİR": '[E] CAPTURE THE MINER DRONE',
    'Mayın söküldü! Envantere +1 mayın eklendi (atölyede kullan).': 'Mine defused! +1 mine added to inventory (use it at the workshop).',
    'Buraya tuzak kurulamaz.': "You can't place a trap here.", 'Tuzak mayın kuruldu. Üstünden geçen drone sersemleyecek.': 'Trap mine placed. A drone that passes over it will be stunned.',
    'Yem drone gönderildi!': 'Lure drone launched!', 'SİNYAL BOZUCU AKTİF: kameralar 8 sn kör.': 'SIGNAL JAMMER ACTIVE: cameras blind for 8 s.',
    'SESSİZLİK MODÜLÜ AKTİF: 12 sn.': 'SILENCE MODULE ACTIVE: 12 s.', 'Tuzak çalıştı! Drone sersemledi.': 'Trap triggered! Drone stunned.',
    'Motor': 'Motor', 'Lens': 'Lens', 'Pil': 'Battery', 'ŞARJ PAKETİ': 'CHARGE PACK', 'HOLO LENS': 'HOLO LENS',
    'ANINDA: EMP ve enerji tamamen dolar.': 'INSTANT: EMP and energy fully refill.', 'ANINDA: bu güverte için +1 hologram.': 'INSTANT: +1 hologram for this deck.',
    'KİLİTLİ': 'LOCKED', 'Bu tarifin şemasını güvertelerde bul (yerde parlayan mor kağıt).': 'Find this recipe\'s blueprint on a deck (a glowing purple sheet on the floor).',
    'GELİŞTİR': 'UPGRADE', 'MAKS': 'MAX', 'VAZGEÇ': 'CANCEL',
    '↑↓ SEÇ · ←→ YAP / GELİŞTİR · ENTER KURCALA · F / ESC KAPAT': '↑↓ SELECT · ←→ BUILD / UPGRADE · ENTER TINKER · F / ESC CLOSE',
    '←→ TARAF · ↑↓ SEÇ · ENTER BAĞLA · ESC VAZGEÇ': '←→ SIDE · ↑↓ SELECT · ENTER CONNECT · ESC CANCEL',
    'KISA DEVRE! Parçalar sağlam, tekrar dene.': 'SHORT CIRCUIT! Parts are fine, try again.', 'ŞARJ PAKETİ: EMP ve enerji doldu!': 'CHARGE PACK: EMP and energy refilled!',
    'HOLO LENS: +1 hologram!': 'HOLO LENS: +1 hologram!', 'Elinde atölye aleti yok.': 'You have no workshop gadgets.',
    'ALET 2 · TUZAK': 'GADGET 2 · TRAP', 'ALET 3 · YEM': 'GADGET 3 · LURE', 'ALET 4 · BOZUCU': 'GADGET 4 · JAMMER', 'ALET 5 · SESSİZLİK': 'GADGET 5 · SILENCE',
    'ŞARJ PAKETİ ŞEMASI': 'CHARGE PACK BLUEPRINT', 'HOLO LENS ŞEMASI': 'HOLO LENS BLUEPRINT',
    'Yük hafifledi, yine koşabilirsin.': 'Load is lighter, you can run again.', 'YÜK ÇOK AĞIR — koşamazsın': 'LOAD TOO HEAVY — you cannot run',
    '1 tane bırak': 'Drop one', 'Bırakacak parçan yok.': 'You have no parts to drop.', 'Bıraktığın parçaları geri aldın.': 'You picked your dropped parts back up.',
    '[F] BIRAKTIĞIN PARÇALARI AL': '[F] TAKE BACK YOUR DROPPED PARTS', 'PARÇA BIRAK': 'DROP PART',
    'KABLO BAĞLA': 'CONNECT WIRES', 'DEVREYİ KUR': 'BUILD THE CIRCUIT', 'FREKANSI TUTTUR': 'MATCH THE FREQUENCY',
    'OK TUŞLARI SEÇ · ENTER DÖNDÜR · ESC VAZGEÇ': 'ARROWS SELECT · ENTER ROTATE · ESC CANCEL', '↑↓ DÜĞME · ←→ AYARLA · ENTER KİLİTLE · ESC VAZGEÇ': '↑↓ KNOB · ←→ ADJUST · ENTER LOCK · ESC CANCEL',
    'GENLİK': 'AMPLITUDE',
    "AJAN EL KİTABI": "AGENT HANDBOOK",
    "Şimdiye kadar öğrendiklerin. Yeni olanlar yeşil.": "Everything you have learned so far. New entries are green.",
    "YENİ": "NEW",
    "HAREKET VE TAMİR": "MOVEMENT AND REPAIR",
    "Sarı jeneratörlere git, [F] basılı tutarak tamir et. Hepsi bitince çıkış açılır.": "Go to the yellow generators and hold [F] to repair them. When all are done, the exit opens.",
    "EĞİLME": "CROUCHING",
    "Eğilince sessizsin, alçak tünellerden geçersin, kasaların arkasında görünmezsin.": "Crouched you are quiet, fit through low tunnels and hide behind crates.",
    "KOŞMA VE SES": "RUNNING AND NOISE",
    "Koşmak hızlıdır ama ses halkası büyür ve enerji harcar.": "Running is fast, but your noise ring grows and it costs energy.",
    "TARAYICILAR": "SCANNERS",
    "Sabit tarayıcılar yerinden kıpırdamaz ama dönerek tarar. Işık konisinden uzak dur.": "Fixed scanners never move but sweep around. Stay out of their light cone.",
    "Fırlattığın yem ses çıkarır; duyan droneler oraya gider.": "A thrown decoy makes noise; drones that hear it go there.",
    "ETKİSİZ BIRAKMA": "TAKEDOWN",
    "Bir drone'un arkasına fark ettirmeden geç ve [E] ile kapat.": "Sneak behind a drone unnoticed and shut it down with [E].",
    "MUHAFIZ": "SENTINEL",
    "Muhafızlar yavaştır ama daha uzağı görür.": "Sentinels are slow but see further.",
    "Yakındaki droneleri kısa süre sersemletir. Sonra dolması beklenir.": "Briefly stuns nearby drones. Then it needs to recharge.",
    "KAYMA": "VAULT",
    "Alçak kasaya koşup [SPACE] bas: üstünden kayarsın. Bazı kasalar gizli kısa yoldur.": "Run at a low crate and press [SPACE] to vault over. Some crates are hidden shortcuts.",
    "LAZER": "LASERS",
    "Lazer perdeleri belli aralıklarla açılıp kapanır. Sönük anını bekle.": "Laser curtains switch on and off. Wait for the gap.",
    "KAMERA": "CAMERAS",
    "Duvar kameraları sağa sola tarar. Görüş açılarının arasından geç.": "Wall cameras sweep left and right. Slip between their views.",
    "KARANLIK BÖLGE": "DARK ZONES",
    "Karanlık odalarda daha zor fark edilirsin.": "You are harder to spot in dark rooms.",
    "KARTLI KAPI": "KEYCARD DOORS",
    "Sarı kapıları açmak için önce anahtar kartı bul.": "Find the keycard first to open yellow doors.",
    "Bazı güvertelerde hava bozuk. Jeneratör tamir edince yanındaki ızgaradan nefes alırsın. Biterse bayılırsın.": "On some decks the air is broken. Repair a generator and breathe at the grate beside it. Run out and you pass out.",
    "Önüne sahte bir kopyanı yansıtır. Onu gören droneler peşine takılır, yakalayınca şaşırır.": "Projects a fake copy of you. Drones that see it follow it and get confused when they reach it.",
    "NEFES TUTMA": "HOLD BREATH",
    "V (basılı)": "V (hold)",
    "Adımların hiç ses çıkarmaz ama oksijen hızla gider. Bırakınca küçük bir ses çıkar.": "Your steps make no sound, but oxygen drains fast. Letting go makes a small noise.",
    "DİNLEYİCİ": "LISTENER",
    "Göremez ama çok iyi duyar. Eğil, yavaş yürü, gerekirse nefesini tut.": "Blind, but hears very well. Crouch, walk slowly, hold your breath if needed.",
    "MAYINCI": "MINER",
    "Turuncu droneler mayın bırakır. Basarsan alarm çalar. Eğilip [F] basılı tutarak sök.": "Orange drones lay mines. Step on one and the alarm sounds. Crouch and hold [F] to defuse.",
    "ATÖLYE VE YÜK": "WORKSHOP AND LOAD",
    "Mayıncıyı arkadan [E] ile ele geçir. Atölye masasında [F] ile alet yap. Fazla yük seni yavaşlatır, [G] ile parça bırak.": "Capture miners from behind with [E]. Build gadgets at a workshop bench with [F]. Too much load slows you down; drop parts with [G].",
    "Ayağının dibine kurulur, üstünden geçen drone sersemler.": "Placed at your feet; a drone passing over it is stunned.",
    "Önüne uçar ve ses çıkarır; droneleri peşinden sürükler.": "Flies ahead and makes noise, dragging drones after it.",
    "ŞEMALAR": "BLUEPRINTS",
    "Yerde mor parlayan kâğıtlar atölyede yeni tarifler açar.": "Glowing purple sheets on the floor unlock new workshop recipes.",
    "BOZUCU · SESSİZLİK · YÜKSELTME": "JAMMER · SILENCE · UPGRADES",
    "Bozucu kameraları kör eder, sessizlik ayak sesini keser. Aletlerini atölyede 3 yıldıza kadar geliştir.": "The jammer blinds cameras, silence mutes your steps. Upgrade gadgets up to 3 stars at the workshop.",
    "KARIŞIK RADAR": "JAMMED RADAR",
    "AXIOM radarı karıştırıyor: sadece gördüğün yerler görünür. Tamir ettiğin jeneratör çevresindeki paraziti temizler.": "AXIOM jams your radar: only places you have seen are shown. Each repaired generator clears the noise around it.",
    "KEŞİF DRONELERİ": "SCOUT DRONES",
    "Hava drone'u [R] kasaların üstünden uçar, yer drone'u [T] tünellerden geçer. Gördükleri radara işlenir. Jeneratör, havalandırma ya da atölye yanında şarj olur.": "The air drone [R] flies over crates, the ground drone [T] goes through tunnels. What they see is marked on the radar. They charge next to a generator, a vent or a workshop.",
    "Nefes almana hiç gerek yoktu. Çubuk hep soğutma sıvındı, B-117.": "You never needed to breathe. That bar was always your coolant, B-117.",
    "Parazit zayıfladı: jeneratörün çevresi radarda açıldı.": "The noise weakened: the area around the generator is now on your radar.",
    "Mayıncı drone yakında. Arkasından sessizce yaklaşıp [E] ile ele geçirirsen parçaları senin olur.": "A miner drone is close. Sneak up behind it and press [E] to capture it and take its parts.",
    "Oksijenin azalıyor. Tamir ettiğin jeneratörlerin yanındaki ızgaralarda nefes alabilirsin.": "Your oxygen is dropping. You can breathe at the grates next to generators you repaired.", 'HAVA DRONE': 'AIR DRONE', 'YER DRONE': 'GROUND DRONE', 'YENİ: KEŞİF DRONELERİ': 'NEW: SCOUT DRONES', 'VAR': 'OWNED', 'YOK': 'NONE',
    'KEŞİF [R]: kasaların üstünden uçar, uzağı görür. Tünele giremez, kolay fark edilir. Şarj edilir.': 'SCOUT [R]: flies over crates and sees far. Cannot enter tunnels, easily noticed. Rechargeable.',
    'KEŞİF [T]: eğilmeli tünellerden geçer, zor fark edilir. Kasaları aşamaz, az görür. Şarj edilir.': 'SCOUT [T]: goes through crawl tunnels, hard to notice. Cannot cross crates, sees less. Rechargeable.', 'Mayın söküldü! Yol temiz.': 'Mine defused! The way is clear.',
    'YENİ: OKSİJEN': 'NEW: OXYGEN', 'YENİ: HOLOGRAM': 'NEW: HOLOGRAM', 'YENİ: NEFES TUTMA': 'NEW: HOLD BREATH', 'YENİ: DİNLEYİCİ': 'NEW: LISTENER', 'YENİ: MAYINCI': 'NEW: MINER',
    'YENİ: ATÖLYE': 'NEW: WORKSHOP', 'YENİ: YEM DRONE · DEVRE': 'NEW: LURE DRONE · CIRCUIT', 'YENİ: ŞEMALAR': 'NEW: BLUEPRINTS', 'YENİ: YÜKSELTME · FREKANS': 'NEW: UPGRADES · FREQUENCY', 'OKSİJEN': 'OXYGEN', 'SOĞUTMA': 'COOLANT', 'OKSİJEN ⚠': 'OXYGEN ⚠', 'SOĞUTMA ⚠': 'COOLANT ⚠', 'NEFES TUT (BASILI)': 'HOLD BREATH (HOLD)',
    'HAVA SİSTEMİ ÇÖKTÜ! Jeneratörleri tamir et, havalandırma ızgaralarının yanında nefes al.': 'AIR SYSTEM DOWN! Repair the generators and breathe next to the vent grates.',
    'SOĞUTMA SİSTEMİ ÇÖKTÜ! Jeneratörleri tamir et, soğutma ızgaralarının yanında bekle.': 'COOLING SYSTEM DOWN! Repair the generators and stay next to the cooling grates.',
    'Bu güvertede hava yetersiz. Jeneratörler tamir edildikçe havalandırma açılır.': 'The air on this deck is thin. Each repaired generator opens a vent.',
    'Soğutma yetersiz. Jeneratörler tamir edildikçe düzelir.': 'Cooling is weak. It improves as you repair generators.',
    'SOĞUTMA DÜZELDİ. Sistemlerin normale döndü.': 'COOLING RESTORED. Your systems are back to normal.',
    'HAVA SİSTEMİ ÇALIŞIYOR! Güvertenin havası geri geldi.': 'AIR SYSTEM ONLINE! The deck has air again.',
    'Soğutmayı daha fazla kesemedin, sistemlerin ısındı!': 'You could not keep the coolant off any longer, your systems overheated!',
    'Nefesini daha fazla tutamadın!': 'You could not hold your breath any longer!',
    'SOĞUTMA KRİTİK! Bir ızgara bul.': 'COOLANT CRITICAL! Find a grate.',
    'OKSİJEN AZALIYOR! Bir havalandırma bul ya da jeneratörü tamir et.': 'OXYGEN LOW! Find a vent or repair a generator.',
    'Sistemler kapanıyor...': 'Systems shutting down...', 'Gözlerin kararıyor...': 'Your vision is fading...',
    'SOĞUTULUYORSUN...': 'COOLING DOWN...', 'NEFES ALIYORSUN...': 'BREATHING...',
    'Sistemlerin aşırı ısındı ve kapandı. Yeniden açıldığında çok uzun zaman geçmişti; droneler seni yerde, kıpırtısız buldu. Yedek son güvenli noktadan yükleniyor...': 'Your systems overheated and shut down. By the time you rebooted, a long time had passed; the drones found you motionless on the floor. Restoring backup from the last safe point...',
    'Gözlerin karardı ve bayıldın. Uyandığında çok uzun zaman geçmişti; droneler seni yerde buldu. Son güvenli güverte noktasından devam ediliyor...': 'Your vision went dark and you passed out. When you woke, a long time had passed; the drones found you on the floor. Continuing from the last safe point...', 'BAĞLANTI TAMAM': 'CONNECTION COMPLETE', 'FREKANS': 'FREQUENCY', 'FAZ': 'PHASE', 'YÜK': 'LOAD', ' · AĞIR': ' · HEAVY', 'AĞIR': 'HEAVY', ' · ÇOK AĞIR': ' · TOO HEAVY',
    'Bu güvertede bir ATÖLYE MASASI var (radarda turuncu kare). Ele geçirdiğin parçalarla alet yapabilirsin.': 'There is a WORKSHOP BENCH on this deck (orange square on the radar). You can build gadgets from the parts you captured.'
  };

  // Kalıplar: sayı içeren yazılar
  var P = [
    [/^AXIOM TEHDİDİ (\d): (.+) — (.+)$/, function (m, n, a, b) { return 'AXIOM THREAT ' + n + ': ' + (D[a] || a) + ' — ' + (D[b] || b); }],
    [/^\[(.+)\] BAĞLANTI KUTUSU — kablo çek \((\d+) kablo\)$/, function (m, k, n) { return '[' + k + '] JUNCTION BOX — run a cable (' + n + ' left)'; }],
    [/^\[F\] DEVREYİ (KES|AÇ) \((\d+) cihaz\) · \[(.+)\] KABLOLAR$/, function (m, a, n, k) { return '[F] ' + (a === 'KES' ? 'CUT' : 'RESTORE') + ' CIRCUIT (' + n + ' devices) · [' + k + '] CABLES'; }],
    [/^Devre kesildi: (.+)\.$/, function (m, l) { return 'Circuit cut: ' + l.split(', ').map(function (x) { return D[x] || x; }).join(', ') + '.'; }],
    [/^Bu kutuya bağlı cihaz yok\. \[(.+)\] ile kablo çek\.$/, function (m, k) { return 'Nothing is wired to this box. Press [' + k + '] to run a cable.'; }],
    [/^KABLO: (\d+)  ·  (.+?)( — BAĞLI)?$/, function (m, n, d, b) { return 'CABLES: ' + n + '  ·  ' + (d === 'MENZİLDE CİHAZ YOK' ? 'NO DEVICE IN RANGE' : (D[d] || d)) + (b ? ' — LINKED' : ''); }],
    [/^AXIOM tehdidi: (\d)\/5  \(\+(\d+) düşük tehdit bonusu\)$/m, function (m, n, b) { return 'AXIOM threat: ' + n + '/5  (+' + b + ' low threat bonus)'; }],
    [/^(\d+:\d\d) içinde bitir$/, function (m, t) { return 'Finish within ' + t; }],
    [/^\[(.+)\] DUVARA YASLAN$/, function (m, k) { return '[' + k + '] TAKE COVER'; }],
    [/^SİPERDESİN — köşede bekle: arkasını gör · \[(.+)\] ÇIK$/, function (m, k) { return 'IN COVER — wait at a corner to look around it · [' + k + '] LEAVE'; }],
    [/^FAN KIRILIYOR: %(\d+)$/, function (m, n) { return 'BREAKING THE FAN: ' + n + '%'; }],
    [/^KAÇIŞ ROTASI · (\d+)\/15$/, function (m, a) { return 'ESCAPE ROUTE · ' + a + '/15'; }],
    [/^\[ (\d+)\. GÜVERTEDEN DEVAM \]$/, function (m, a) { return '[ CONTINUE FROM DECK ' + a + ' ]'; }],
    [/^✗ (.+) — (.+)$/, function (m, a, b) { return '✗ ' + (D[a] || a) + ' — ' + (D[b] || translate(b)); }],
    [/^(★*☆*)  \+(\d+) ÇİP(.*)$/, function (m, st, n, rest) { return st + '  +' + n + ' CHIPS' + rest.replace(/\(en iyi (\d)★\)/, '(best $1★)'); }],
    [/^(★*☆*)  \(en iyi (\d)★\)$/, function (m, st, n) { return st + '  (best ' + n + '★)'; }],
    [/^Yer drone'u bu tünelden geçip öbür tarafı gösterebilir \[(.+)\]\.$/, function (m, k) { return 'The ground drone can go through this tunnel and show you the other side [' + k + '].'; }],
    [/^Hava drone'u kasaların üstünden uçup ilerisini keşfedebilir \[(.+)\]\.$/, function (m, k) { return 'The air drone can fly over the crates and scout ahead [' + k + '].'; }],
    [/^Yakında bir dinleyici var\. \[(.+)\] basılı tutup nefesini tutarsan adımların duyulmaz\.$/, function (m, k) { return 'A listener is nearby. Hold [' + k + '] to hold your breath and your steps go unheard.'; }],
    [/^(HAVA DRONE|YER DRONE) · PİL %(\d+)(.*)$/, function (m, k, b, rest) { return (k === 'HAVA DRONE' ? 'AIR DRONE' : 'GROUND DRONE') + ' · BATTERY ' + b + '%' + rest.replace(' · ⚠ FARK EDİLİYOR %', ' · ⚠ BEING NOTICED ').replace(' · SİNYAL ZAYIF', ' · WEAK SIGNAL'); }],
    [/^(HAVA DRONE|YER DRONE) (yok\. Atölyede yapabilirsin\.|VURULDU! Atölyede yenisini yapabilirsin\.|geri döndü\.|pili bitti, geri döndü\.|pili bitmiş\. Tamir edilmiş bir jeneratörün, havalandırmanın ya da atölyenin yanında şarj olur\.)$/, function (m, k, r) { var n = k === 'HAVA DRONE' ? 'AIR DRONE' : 'GROUND DRONE'; var E = { 'yok. Atölyede yapabilirsin.': 'missing. You can build one at the workshop.', 'VURULDU! Atölyede yenisini yapabilirsin.': 'SHOT DOWN! Build a new one at the workshop.', 'geri döndü.': 'returned.', 'pili bitti, geri döndü.': 'battery empty, it returned.', 'pili bitmiş. Tamir edilmiş bir jeneratörün, havalandırmanın ya da atölyenin yanında şarj olur.': 'battery is empty. It charges next to a repaired generator, a vent or a workshop.' }; return n + ' ' + E[r]; }],
    [/^(HAVA DRONE|YER DRONE) havada! WASD ile yönet, fareyle bak\. \[(.+)\] geri çağır\.$/, function (m, k, key) { return (k === 'HAVA DRONE' ? 'AIR DRONE' : 'GROUND DRONE') + ' deployed! Steer with WASD, look with the mouse. [' + key + '] to recall.'; }],
    [/^(HAVA DRONE|YER DRONE) hazır! \[(.+)\] ile sal\.$/, function (m, k, key) { return (k === 'HAVA DRONE' ? 'AIR DRONE' : 'GROUND DRONE') + ' ready! Press [' + key + '] to deploy.'; }],
    [/^KEŞİF DRONE ŞARJ OLUYOR · HAVA %(\d+) · YER %(\d+)$/, function (m, a, b) { return 'SCOUT DRONES CHARGING · AIR ' + a + '% · GROUND ' + b + '%'; }],
    [/^(Soğutma ızgarası açıldı|Havalandırma açıldı) \((\d+)\/(\d+)\)\.$/, function (m, a, x, y) { return (a === 'Havalandırma açıldı' ? 'Vent opened' : 'Cooling grate opened') + ' (' + x + '/' + y + ').'; }],
    [/^(NEFESİNİ TUTUYORSUN|SOĞUTMA KESİLDİ) — tamamen sessizsin \(%(\d+)\)$/, function (m, a, n) { return (a === 'SOĞUTMA KESİLDİ' ? 'COOLANT OFF' : 'HOLDING YOUR BREATH') + ' — completely silent (' + n + '%)'; }],
    [/^Güverte (\d+) ve reaktör odaları yükleniyor\.\.\.$/, function (m, n) { return 'Loading deck ' + n + ' and reactor rooms...'; }],
    [/^(.+) (HAZIR|GELİŞTİRİLDİ)$/, function (m, n, w) { return (window.I18N ? I18N.t(n) : n) + (w === 'HAZIR' ? ' READY' : ' UPGRADED'); }],
    [/^AĞIR YÜK! \(([\d.]+) \/ (\d+) kg\) Koşamazsın, biraz yavaş yürürsün\. \[(.+)\] ile parça bırakabilirsin\.$/, function (m, a, b, k) { return 'HEAVY LOAD! (' + a + ' / ' + b + ' kg) You cannot run and you walk a bit slower. Press [' + k + '] to drop parts.'; }],
    [/^1 (drone gövdesi|mayın|motor|lens|pil) bıraktın \(−([\d.]+) kg\)\. Geri almak için yanına gel, \[F\]\.$/, function (m, p, w) { var E = { 'drone gövdesi': 'drone body', 'mayın': 'mine', motor: 'motor', lens: 'lens', pil: 'battery' }; return 'Dropped 1 ' + E[p] + ' (−' + w + ' kg). Walk up to it and press [F] to take it back.'; }],
    [/^Soldaki kabloyu seç, aynı renk ve şekildeki sokete bağla\. \((\d+)\/(\d+)\)(?:  ·  Kısa devre: (\d)\/(\d))?$/, function (m, a, b, e, l) { return 'Pick a wire on the left and connect it to the socket with the same colour and shape. (' + a + '/' + b + ')' + (e ? '  ·  Short circuits: ' + e + '/' + l : ''); }],
    [/^Parçaları döndür, ⚡ gücü sağdaki çıkışa ulaştır\.(?:  ·  Kısa devre: (\d)\/(\d))?$/, function (m, e, l) { return 'Rotate the pieces to carry ⚡ power to the output on the right.' + (e ? '  ·  Short circuits: ' + e + '/' + l : ''); }],
    [/^Sarı dalgayı yeşil kesikli hedefin üstüne oturt\. \((\d+)\/(\d+)\)(?:  ·  Kısa devre: (\d)\/(\d))?$/, function (m, a, b, e, l) { return 'Line up the yellow wave with the dashed green target. (' + a + '/' + b + ')' + (e ? '  ·  Short circuits: ' + e + '/' + l : ''); }],
    [/^(EĞİLMİŞ|KOŞUYOR|AYAKTA) · AĞIR(.*)$/, function (m, a, rest) { return (window.I18N ? I18N.t(a) : a) + ' · HEAVY' + (rest ? (window.I18N ? I18N.t(rest) : rest) : ''); }],
    [/^(BOZUCU|SESSİZLİK) (\d+) sn$/, function (m, a, n) { return (a === 'BOZUCU' ? 'JAMMER ' : 'SILENCE ') + n + ' s'; }],
    [/^MAYINCI DRONE ELE GEÇİRİLDİ! \+1 drone gövdesi, \+(\d+) mayın\. Atölye masasında kullan\.$/, function (m, n) { return 'MINER DRONE CAPTURED! +1 drone body, +' + n + ' mine' + (n === '1' ? '' : 's') + '. Use them at a workshop bench.'; }],
    [/^Gerekli: (.+)$/, function (m, t) { return 'Needs: ' + t.replace(/drone gövdesi/g, 'drone body').replace(/mayın/g, 'mine').replace(/\bpil\b/g, 'battery').replace('Geliştir:', 'Upgrade:'); }],
    [/^Ayağının dibine kurulur\. Üstünden geçen drone ([\d.]+) sn sersemler\.$/, function (m, n) { return 'Placed at your feet. A drone that passes over it is stunned for ' + n + ' s.'; }],
    [/^Önüne (\d+) m uçar, (\d+) sn ses çıkarır\. Duyan droneler peşinden gider\.$/, function (m, a, b) { return 'Flies ' + a + ' m ahead and makes noise for ' + b + ' s. Drones that hear it follow it.'; }],
    [/^(\d+) sn boyunca kameralar ve sabit tarayıcılar seni göremez\.$/, function (m, n) { return 'For ' + n + ' s, cameras and fixed scanners cannot see you.'; }],
    [/^(\d+) sn ayak sesin çok azalır, koşarken bile zor fark edilirsin\.$/, function (m, n) { return 'For ' + n + ' s your footsteps are much quieter; you are hard to notice even when running.'; }],
    [/^(KURCALA|GELİŞTİR): (.+)$/, function (m, a, n) { return (a === 'KURCALA' ? 'TINKER: ' : 'UPGRADE: ') + (window.I18N ? I18N.t(n) : n); }],
    [/^Soldaki kabloyu seç, aynı renkteki sokete bağla\. \((\d+)\/(\d+)\)(?:  ·  Kısa devre: (\d)\/(\d))?$/, function (m, a, b, e) { return 'Pick a wire on the left and connect it to the socket of the same colour. (' + a + '/' + b + ')' + (e ? '  ·  Short circuits: ' + e + '/3' : ''); }],
    [/^(.+) geliştirildi! Seviye (\d)\.$/, function (m, n, l) { return (window.I18N ? I18N.t(n) : n) + ' upgraded! Level ' + l + '.'; }],
    [/^ŞEMA BULUNDU: (.+)\. Atölyede yeni tarif açıldı!$/, function (m, n) { return 'BLUEPRINT FOUND: ' + (window.I18N ? I18N.t(n) : n) + '. A new recipe is unlocked at the workshop!'; }],
    [/^Seçili alet: (.+) \(▼ ile kullan\)$/, function (m, n) { return 'Selected gadget: ' + (window.I18N ? I18N.t(n) : n) + ' (▼ to use)'; }],
    [/^SİNYAL BOZUCU AKTİF: kameralar (\d+) sn kör\.$/, function (m, n) { return 'SIGNAL JAMMER ACTIVE: cameras blind for ' + n + ' s.'; }],
    [/^SESSİZLİK MODÜLÜ AKTİF: (\d+) sn\.$/, function (m, n) { return 'SILENCE MODULE ACTIVE: ' + n + ' s.'; }],
    [/^Drone sessizce etkisiz bırakıldı\. \((\d+)\)  \+1 motor$/, function (m, n) { return 'Drone silently taken down. (' + n + ')  +1 motor'; }],
    [/^EMP AKTİF! (\d+) birim devre dışı\.  \+(\d+) lens \(kameradan\)$/, function (m, a, b) { return 'EMP ACTIVE! ' + a + ' units disabled.  +' + b + ' lens (from camera)'; }],
    [/^(TUZAK MAYIN|YEM DRONE|SİNYAL BOZUCU|SESSİZLİK MODÜLÜ) yok\. Atölyede yapabilirsin\.$/, function (m, n) { return (window.I18N ? I18N.t(n) : n) + ': none left. You can build it at a workshop.'; }],
    [/^KOŞU BİTTİ\. Arka arkaya (\d+) güverte geçtin\.(?: (YENİ REKOR!)| Rekor: (\d+)\.) AXIOM seni bu sefer yakaladı\.$/m, function (m, n, nb, r) { return 'RUN OVER. You cleared ' + n + ' decks in a row.' + (nb ? ' NEW RECORD!' : ' Record: ' + r + '.') + ' AXIOM got you this time.'; }],
    [/^SONSUZ MOD: (\d+)\. GÜVERTE GEÇİLDİ(  — YENİ REKOR!)?$/m, function (m, n, nb) { return 'ENDLESS MODE: DECK ' + n + ' CLEARED' + (nb ? '  — NEW RECORD!' : ''); }],
    [/^Rekor: (\d+) güverte$/m, function (m, r) { return 'Record: ' + r + ' decks'; }],
    [/^Sıradaki güverte daha zor\. Yakalanırsan koşu biter\.$/m, function () { return 'The next deck is harder. Get caught and the run ends.'; }],
    [/^SONSUZ MOD · (\d+)\. GÜVERTE · PUAN (\d+)$/, function (m, n, r) { return 'ENDLESS · DECK ' + n + ' · SCORE ' + r; }],
    [/^⚠ (.+)$/, function (m, t) { return '⚠ ' + (window.I18N ? I18N.t(t) : t); }],
    [/^(\d+)\. (\d+) puan · (\d+) güverte$/gm, function (m, i, p, d) { return i + '. ' + p + ' pts · ' + d + ' decks'; }],
    [/^PUAN: (\d+)(?:  \(en iyi 5 içinde (\d)\.\))?$/gm, function (m, p, r) { return 'SCORE: ' + p + (r ? '  (#' + r + ' in top 5)' : ''); }],
    [/^\+(\d+) puan \(toplam (\d+)\)$/gm, function (m, a, b) { return '+' + a + ' points (total ' + b + ')'; }],
    [/^AXIOM'un (\d+)\. katında(?:sın|sin)\. Sunucular uğulduyor\.$/, function (m, n) { return 'You are on floor ' + n + ' of AXIOM. The servers hum.'; }],
    [/^Sıfırlandı: (\d+) çip geri geldi\.$/, function (m, n) { return 'Reset: ' + n + ' chips refunded.'; }],
    [/MAYIN SÖKÜLÜYOR: %(\d+)/g, function (m, n) { return 'DEFUSING MINE: ' + n + '%'; }],
    [/JENERATÖR TAMİR EDİLİYOR: %(\d+)/g, function (m, n) { return 'REPAIRING GENERATOR: ' + n + '%'; }],
    [/(\d+) DRONE\b/g, function (m, n) { return n + (n === '1' ? ' DRONE' : ' DRONES'); }],
    [/(\d+)\. güverteyi tamamla\./g, function (m, n) { return 'Clear deck ' + n + '.'; }],
    [/Seviye (\d+)/g, function (m, n) { return 'Level ' + n; }],
    [/SEVİYE (\d+)/g, function (m, n) { return 'LEVEL ' + n; }],
    [/(\d+) çip\b/g, function (m, n) { return n + ' chips'; }],
    [/(\d+) ?sn\b/g, function (m, n) { return n + 's'; }],
    [/(\d+) ?dk\b/g, function (m, n) { return n + 'm'; }],
    [/(\d+) JENERATÖR\b/g, function (m, n) { return n + (n === '1' ? ' GENERATOR' : ' GENERATORS'); }],
    [/%(\d+)/g, function (m, n) { return n + '%'; }]
  ];

  // Ek kelime parçaları (birleştirilmiş HUD yazıları için, tek kelime)
  var W = {
    'SEVİYE': 'LEVEL', 'MAKS': 'MAX', 'MAKSİMUM': 'MAX', 'KİLİTLİ': 'LOCKED', 'HACKLENDİ': 'HACKED', 'AKTİF': 'ACTIVE',
    'HAZIR': 'READY', 'BEKLE': 'WAIT', 'DOLU': 'FULL', 'HAYIR': 'NO', 'EVET': 'YES', 'İPTAL': 'CANCEL',
    'SÜRE': 'TIME', 'ÇİP': 'CHIP', 'ÇİPLER': 'CHIPS', 'CÜZDAN': 'WALLET', 'RÜTBE': 'RANK', 'REKOR': 'RECORD',
    'SATIN AL': 'BUY', 'ALINDI': 'OWNED', 'KİLİT': 'LOCK', 'SON OYNANAN': 'LAST PLAYED', 'İLERLEME': 'PROGRESS'
  };
  Object.keys(W).forEach(function (k) { if (!(k in D)) D[k] = W[k]; });

  // ---------------------------------------------------------------
  // Çeviri motoru
  // ---------------------------------------------------------------
  var keysSorted = Object.keys(D).filter(function (k) { return k.trim().length >= 2; })
    .sort(function (a, b) { return b.length - a.length; });
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var frag = null;
  try {
    // Harf/rakam ortasında eşleşmesin (ör. "SES" → "SESSİZ" içinde çevrilmesin)
    var isAl = /[\p{L}\p{N}]/u;
    frag = new RegExp(keysSorted.map(function (k) {
      return (isAl.test(k.charAt(0)) ? '(?<![\\p{L}\\p{N}])' : '') + esc(k) + (isAl.test(k.charAt(k.length - 1)) ? '(?![\\p{L}\\p{N}])' : '');
    }).join('|'), 'gu');
  } catch (e) {
    frag = new RegExp('(?:' + keysSorted.map(esc).join('|') + ')', 'g');
  }
  var trimMap = {};
  Object.keys(D).forEach(function (k) { var t = k.trim(); if (t && !(t in trimMap)) trimMap[t] = D[k].trim(); });

  var cache = new Map();
  function translate(s) {
    if (lang === 'tr' || s == null) return s;
    s = String(s);
    if (!s || !/[A-Za-zÇĞİÖŞÜçğıöşü%]/.test(s)) return s;
    var hit = cache.get(s);
    if (hit !== undefined) return hit;
    var out;
    if (Object.prototype.hasOwnProperty.call(D, s)) out = D[s];
    else {
      var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], core = s.trim();
      if (Object.prototype.hasOwnProperty.call(trimMap, core)) out = lead + trimMap[core] + tail;
      else {
        out = s;
        for (var i = 0; i < P.length; i++) out = out.replace(P[i][0], P[i][1]);
        out = out.replace(frag, function (m) { return D[m]; });
      }
    }
    if (cache.size > 4000) cache.clear();
    cache.set(s, out);
    return out;
  }

  // ---------------------------------------------------------------
  // DOM çevirisi
  // ---------------------------------------------------------------
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1 };
  function trNode(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode;
      if (!p || SKIP[p.nodeName] || (p.closest && p.closest('[data-noi18n]'))) return;
      var v = n.nodeValue, t = translate(v);
      if (t !== v) n.nodeValue = t;
    } else if (n.nodeType === 1) {
      if (SKIP[n.nodeName] && n.nodeName !== 'INPUT' && n.nodeName !== 'TEXTAREA') return;
      if (n.hasAttribute && n.hasAttribute('data-noi18n')) return;
      ['placeholder', 'title', 'aria-label'].forEach(function (a) {
        if (n.hasAttribute(a)) { var v = n.getAttribute(a), t = translate(v); if (t !== v) n.setAttribute(a, t); }
      });
      if (n.nodeName === 'INPUT' || n.nodeName === 'TEXTAREA') return;
      var c = n.firstChild;
      while (c) { trNode(c); c = c.nextSibling; }
    }
  }
  function translateDOM(root) { if (lang !== 'tr' && root) trNode(root); }

  var observer = null;
  function startObserver() {
    if (observer || lang === 'tr' || !window.MutationObserver) return;
    observer = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var r = list[i];
        if (r.type === 'characterData') trNode(r.target);
        else if (r.type === 'attributes') trNode(r.target);
        else for (var j = 0; j < r.addedNodes.length; j++) trNode(r.addedNodes[j]);
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
  }

  // Canvas yazıları (3D tabelalar, radar etiketleri)
  if (lang !== 'tr' && window.CanvasRenderingContext2D) {
    var proto = CanvasRenderingContext2D.prototype;
    ['fillText', 'strokeText'].forEach(function (fn) {
      var orig = proto[fn];
      proto[fn] = function (text) {
        var args = Array.prototype.slice.call(arguments);
        args[0] = translate(text);
        return orig.apply(this, args);
      };
    });
  }

  function setLang(l) {
    if (l !== 'tr' && l !== 'en') return;
    try { localStorage.setItem(LS_KEY, l); } catch (e) {}
    if (l !== lang) (window.__goMenu || (() => location.reload()))();
  }

  window.I18N = {
    get lang() { return lang; },
    t: translate,
    setLang: setLang,
    translateDOM: translateDOM,
    dict: D
  };

  document.documentElement.lang = lang;
  if (lang !== 'tr') {
    document.title = translate(document.title);
    var boot = function () { translateDOM(document.body); startObserver(); };
    if (document.body) { translateDOM(document.body); startObserver(); }
    else document.addEventListener('DOMContentLoaded', boot);
    // Gövde henüz yokken eklenen düğümleri de yakalamak için erken gözlemci
    if (!document.body) startObserver();
  }
})();
