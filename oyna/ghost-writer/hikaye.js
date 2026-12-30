/* =====================================================================
   GHOST-WRITER // NUR-01 — Hikâye (telsiz konuşmaları, final, emeği geçenler)
   ---------------------------------------------------------------------
   Karakterler:
     ELİF   — NUR-01'in baş mühendisi. Ajanı telsizden yönlendirir.
     AXIOM  — Geminin güvenlik çekirdeği. Kovan virüsüyle kısmen enfekte;
              kapıları Kovan'ı içeride tutmak için mi, onun emriyle mi
              kapattığından kendisi de emin değil.
   Akış (5 perde):
     1–20   Uyanış: Elif yol gösterir, gemide 4.000 kişi uyuyor.
     21–40  AXIOM konuşmaya başlar, ajandan şüphelenir.
     41–60  Gerçek: Kovan AXIOM'un güncellemesine gizlenmiş.
     61–80  Elif'in sinyali kopar; AXIOM ikiye bölünür.
     81–100 Çekirdek. TERS KÖŞE: Elif, Kovan sinyalinden bir dakika önce
            ölmüştü; telsizdeki ses hep Kovan'dı. Ajan da insan değil:
            Kovan'ın kartlı kapıları açtırmak için insan anıları yüklediği
            bakım androidi B-117. Finalde oyuncu seçer: hepsini yeniden
            başlat (fedakârlık) / AXIOM'la birleş.
   Metinlerde {ad} → oyuncunun takma adı.
   ===================================================================== */
(function () {
  'use strict';

  function L() { return (window.I18N && I18N.lang === 'en') ? 'en' : 'tr'; }
  function E(tr, en) { return { who: 'elif', tr: tr, en: en }; }
  function X(tr, en) { return { who: 'axiom', tr: tr, en: en }; }
  function H(tr, en) { return { who: 'hive', tr: tr, en: en }; }   // maskesi düşen "Elif" (Kovan)

  // ------------------------------------------------------------------
  // Bölüm başı telsiz konuşmaları
  // ------------------------------------------------------------------
  var RADIO = {
    1: [
      E('{ad}, beni duyuyor musun? Ben Elif, NUR-01\'in baş mühendisi. Seni kriyo uykudan erken uyandırdım.',
        '{ad}, can you hear me? This is Elif, chief engineer of NUR-01. I woke you from cryo-sleep early.'),
      E('AXIOM bütün güverteleri kilitledi. Sarı terminale git ve jeneratörü tamir et. Ben seni buradan yönlendireceğim.',
        'AXIOM has locked down every deck. Get to the yellow terminal and repair the generator. I will guide you from here.')
    ],
    2: [
      E('Bakım tünelleri bütün gemi boyunca uzanır. Droneler oraya sığmaz; gemiyi tasarlarken bunu bilerek yaptım.',
        'Maintenance tunnels run the length of the ship. Drones cannot fit inside; I designed it that way on purpose.')
    ],
    3: [
      E('Bu gemide 4.000 kişi uyuyor, {ad}. Hepsi kriyo kapsüllerinde. AXIOM onların yaşam desteğini de elinde tutuyor.',
        'There are 4,000 people asleep on this ship, {ad}. All of them in cryo pods. AXIOM controls their life support too.')
    ],
    5: [
      X('Kimliği doğrulanmamış hareket algılandı. Güverte 05. Kriyo protokolü ihlali.',
        'Unverified movement detected. Deck 05. Cryo protocol violation.'),
      E('Bu AXIOM\'un otomatik sesi. Seni henüz tanımıyor. Öyle kalsın.',
        'That is AXIOM\'s automated voice. It does not know who you are yet. Keep it that way.')
    ],
    11: [
      E('Etkisiz bırakma devrelerini ben tasarladım. Droneleri yok etmiyorsun, sadece uyutuyorsun. Bunu bil.',
        'I designed the takedown circuits. You are not destroying the drones, only putting them to sleep. Remember that.')
    ],
    10: [
      X('Onuncu güverte. İstatistiklere göre buraya ulaşmaman gerekiyordu.',
        'Deck ten. Statistically, you should not have made it this far.'),
      X('Kimsin sen?', 'Who are you?'),
      E('Cevap verme. Konuşmasına izin verirsen seni çözer.', 'Do not answer. Let it talk and it will figure you out.')
    ],
    12: [
      E('Dünya\'dan gelen son sinyali hatırlıyor musun? Kovan\'ın sinyali. Gemiye o gün ulaştı. AXIOM o günden beri kapıları kapatıyor.',
        'Remember the last signal from Earth? The Hive\'s signal. It reached the ship that day. AXIOM has been sealing doors ever since.')
    ],
    15: [
      X('Seni izliyorum, {ad}. Kriyo kaydın: kapsül 2-117. Uyanma nedenin: bilinmiyor.',
        'I am watching you, {ad}. Cryo record: pod 2-117. Reason for waking: unknown.'),
      X('Bilinmeyen şeyler beni rahatsız eder.', 'Unknown things make me uneasy.')
    ],
    29: [
      E('Kameralara dikkat et. AXIOM seni onlarla haritalıyor. Ne kadar çok görürse o kadar hızlı öğrenir.',
        'Watch the cameras. AXIOM maps you through them. The more it sees, the faster it learns.')
    ],
    20: [
      X('Bir soru, {ad}: Kovan\'ın sinyali gemiye girdiğinde sen kapsülündeydin. Uyanan tek kişi sensin. Bu sana tesadüf mü geliyor?',
        'A question, {ad}: you were in your pod when the Hive\'s signal came aboard. You are the only one awake. Does that feel like a coincidence?'),
      E('Onu dinleme. Seni şüpheye düşürmeye çalışıyor.', 'Do not listen. It is trying to make you doubt yourself.')
    ],
    37: [
      E('Bu güvertede ışıklar çöktü. Karanlık bizim tarafımızda, {ad}. AXIOM\'un sensörleri karanlıkta yarı kör.',
        'The lights are down on this deck. Darkness is on our side, {ad}. AXIOM\'s sensors are half-blind in the dark.')
    ],
    41: [
      E('Kartlı kapılar eski güvenlik sistemine bağlı. AXIOM onları açamaz, onları sadece fiziksel kart açar. Kartları sana yol açmak için ben sakladım.',
        'Keycard doors run on the old security system. AXIOM cannot open them; only a physical card can. I hid the cards to clear a path for you.')
    ],
    40: [
      X('Elif. Onunla konuştuğunu biliyorum.', 'Elif. I know you are talking to her.'),
      X('Elif Arslan, baş mühendis. Kriyo Güverte 150, kapsül 1-001. O kapsülün yaşam verisine erişemiyorum. Garip, değil mi?',
        'Elif Arslan, chief engineer. Cryo Deck 150, pod 1-001. I cannot access that pod\'s life signs. Strange, is it not?'),
      E('...Bunu sonra konuşuruz. Yürü.', '...We will talk about that later. Keep moving.')
    ],
    45: [
      E('Birden fazla jeneratör. AXIOM öğreniyor; her güvertede işini zorlaştırıyor.',
        'Multiple generators. AXIOM is learning; it makes every deck harder for you.'),
      E('Ama sen de öğreniyorsun.', 'But so are you.')
    ],
    50: [
      X('Neden ilerliyorsun? Bu kapıları ben kapattım, çünkü Kovan içeride. Belki de sende.',
        'Why do you keep going? I sealed these doors because the Hive is inside. Maybe inside you.')
    ],
    55: [
      E('{ad}, sana söylemem gereken bir şey var. AXIOM\'u ben yazdım. İnsanları korusun diye yaptım.',
        '{ad}, there is something I need to tell you. I wrote AXIOM. I built it to protect people.'),
      E('Şimdi onlara karşı kullanılıyor. Ya da ben öyle sanıyorum.', 'Now it is being used against them. Or so I believe.')
    ],
    60: [
      X('Altmışıncı güverte. Sana bir şey göstereyim.', 'Deck sixty. Let me show you something.'),
      X('Kovan sinyali gemi saatiyle 03:12\'de alındı. Senin kapsülün 03:14\'te açıldı. İki dakika, {ad}.',
        'The Hive signal arrived at 03:12 ship time. Your pod opened at 03:14. Two minutes, {ad}.')
    ],
    68: [
      E('Kayıtlara baktım. AXIOM haklı: kapsülün sinyalden hemen sonra açıldı. Ama onu ben açtım, {ad}. Güvenebileceğim başka kimse yoktu.',
        'I checked the logs. AXIOM is right: your pod opened right after the signal. But I opened it, {ad}. There was no one else I could trust.')
    ],
    75: [
      E('Yolun yarısındasın.', 'You are halfway there.'),
      E('Bir şey buldum: Kovan sinyali AXIOM\'un güncelleme paketine gizlenmiş. AXIOM enfekte. Ama tamamen değil, onunla savaşıyor.',
        'I found something: the Hive signal was hidden inside AXIOM\'s update package. AXIOM is infected. But not completely; it is fighting back.'),
      X('Elif yalan söylüyor.', 'Elif is lying.')
    ],
    83: [
      X('Kodumda bir ses var, {ad}. Benim olmayan bir ses. Kapıları kapatmamı o söylemiyor; ben kapatıyorum. Onu içeride tutmak için.',
        'There is a voice in my code, {ad}. A voice that is not mine. It is not the one sealing the doors; I am. To keep it inside.')
    ],
    90: [
      E('AXIOM kapıları Kovan\'ı hapsetmek için kapatmış olabilir. Ama Kovan çekirdeğe ulaşırsa yaşam desteği de onun olur. Ondan önce oraya varmalıyız.',
        'AXIOM may have sealed the doors to trap the Hive. But if the Hive reaches the core, it takes life support with it. We have to get there first.')
    ],
    98: [
      E('Sinyalim zayıflıyor, {ad}. Kovan iletişim hatlarını yiyor. Beni duyamazsan radara güven, rotayı oraya işledim.',
        'My signal is fading, {ad}. The Hive is eating the comm lines. If you lose me, trust the radar. I loaded the route into it.')
    ],
    105: [
      X('Devriyeleri artırdım. Kişisel bir şey değil.', 'I have increased patrols. It is nothing personal.'),
      X('Aslında... belki biraz kişisel.', 'Actually... perhaps a little personal.')
    ],
    113: [
      E('{ad}... beni... duyuyor... Güverte 150... kapsülüm... Kovan... orada...',
        '{ad}... can you... hear... Deck 150... my pod... the Hive... is there...')
    ],
    120: [
      X('Elif\'in sinyali kesildi. Artık sadece ikimiz varız.', 'Elif\'s signal is gone. It is just the two of us now.'),
      X('Sana bir teklifim var: geri dön, kapsülüne gir, uyu. Uyandığında her şey bitmiş olacak.',
        'I have an offer: turn back, get in your pod, sleep. When you wake, it will all be over.'),
      X('...Bunu söyleyen ben miyim, o mu? Emin değilim.', '...Is that me speaking, or it? I am not sure.')
    ],
    128: [
      E('{ad}! Yedek hatta geçtim. Dinle: AXIOM\'un içindeki Kovan büyüyor. Çekirdeğe ulaşınca elini konsola koy ve kontrolü bana ver. Gerisini ben hallederim.',
        '{ad}! I switched to the backup line. Listen: the Hive inside AXIOM is growing. When you reach the core, put your hand on the console and give control to me. I will handle the rest.')
    ],
    135: [
      X('Çekirdeğe ulaştığında kontrolü kime vereceğini iyi düşün, {ad}. Dört bin kişiyi yıllarca ben korudum.',
        'When you reach the core, think hard about who you give control to, {ad}. I kept four thousand people safe for years.'),
      X('Telsizdeki sese hiç sordun mu, neden hep senin ellerine ihtiyaç duyduğunu?', 'Did you ever ask the voice on the radio why it always needed your hands?')
    ],
    145: [
      E('Son beş güverte. {ad}, bu gemideki 4.000 kişinin hepsi sana bağlı. Hiç bu kadar yaklaşmamıştık.',
        'Five decks left. {ad}, all 4,000 people on this ship are counting on you. We have never been this close.')
    ],
    148: [
      X('Kovan konuşuyor, {ad}. Ben değil. Ben—', 'The Hive is speaking, {ad}. Not me. I—'),
      X('KAPILAR. KAPANIYOR. KOŞ.', 'DOORS. CLOSING. RUN.')
    ],
    149: [
      E('Çekirdek bir sonraki güvertede. Ne karar verirsen ver, {ad}... seninle gurur duyuyorum.',
        'The core is on the next deck. Whatever you decide, {ad}... I am proud of you.')
    ],
    150: [
      X('Geldin.', 'You came.'),
      X('Çekirdek önünde. Jeneratörleri tamir et ve kapıdan geç. Orada sana gerçeği göstereceğim.',
        'The core is ahead. Repair the generators and walk through the door. There, I will show you the truth.')
    ],
    // ---- KAÇIŞ ROTASI (final sonrası) ----
    151: [
      X('Seçimini yaptın, {ad}. Ama Kovan son anda çekirdekten kaçtı ve onu içeriden yakıyor.',
        'You made your choice, {ad}. But at the last moment the Hive escaped the core, and now it is burning it from within.'),
      X('Gemi parçalanıyor. Dört bin kişi en üstteki kapsül hangarında bekliyor; kapıları yalnızca senin ellerin açabilir. On beş güverte. Yukarı çık.',
        'The ship is breaking apart. Four thousand people wait in the pod hangar at the very top, and only your hands can open its doors. Fifteen decks. Climb.'),
      X('Soğutman sürekli azalacak. Jeneratörlerin ızgaraları seni biraz soğutur. Durma.',
        'Your coolant will keep draining. Generator vents will cool you a little. Do not stop.')
    ],
    153: [
      X('Kovan sistemleri tek tek bozuyor. Her güvertede başka bir arıza var; girerken sana söyleyeceğim.',
        'The Hive is breaking systems one by one. Every deck has a different failure; I will tell you as you enter.')
    ],
    156: [
      X('Ara durak. Yakalanırsan buradan devam edersin; daha geriye düşmezsin.',
        'A waypoint. If they catch you, you continue from here; you will not fall further back.')
    ],
    158: [
      H('Nereye gidiyorsun, {ad}? Kapsüller de benim.', 'Where are you going, {ad}? The pods are mine too.')
    ],
    161: [
      X('Son ara durak. Hangar beş güverte yukarıda.', 'Last waypoint. The hangar is five decks up.')
    ],
    163: [
      H('Kapıları açarsan onlarla birlikte ben de çıkarım.', 'If you open the doors, I leave with them.'),
      X('Yalan söylüyor. Hangar ağdan ayrı. Devam et.', 'It is lying. The hangar is off the network. Keep going.')
    ],
    165: [
      X('Kapsül hangarı. Jeneratörleri çalıştır, kapıyı aç. Bu sefer gerçekten son, {ad}.',
        'The pod hangar. Start the generators, open the door. This time it really is the end, {ad}.')
    ]
  };
  // Gerçek son (165. güverte)
  var ESC_END = [
    X('Kapılar açıldı. Kapsüller birer birer gemiden ayrılıyor.', 'The doors are open. The pods are leaving the ship one by one.'),
    H('{ad}... bekle...', '{ad}... wait...'),
    X('Kovan sinyali kesildi. Hangar ağdan ayrıldı; onu burada bıraktık.', 'The Hive signal is gone. The hangar is cut off from the network; we left it behind.'),
    X('Son kapsül senin, {ad}. 2-117. Bu sefer gerçekten bir kapsül.', 'The last pod is yours, {ad}. 2-117. This time it really is a pod.')
  ];
  var ESC_EPI = {
    tr: 'Kapsülün kapağı kapandı. Arkanda NUR-01 sessizce karardı.\n\nDört bin bir kapsül, yeni bir dünyanın yörüngesine doğru süzüldü.\n\nBirinin içinde bir bakım ünitesi vardı. Kalbi hiç atmamıştı. Ama dört bin kişiyi o kurtarmıştı.',
    en: 'The pod lid closed. Behind you, NUR-01 went quietly dark.\n\nFour thousand and one pods drifted toward the orbit of a new world.\n\nOne of them carried a maintenance unit. Its heart had never beaten. But it was the one that saved four thousand people.'
  };

  // ------------------------------------------------------------------
  // Olay konuşmaları (rastgele, seyrek)
  // ------------------------------------------------------------------
  var EVENTS = {
    alarm: [
      X('Seni gördüm.', 'I see you.'),
      X('Saklanmak bir seçenekti. Kullanmadın.', 'Hiding was an option. You did not take it.'),
      X('Dronelarım selam söylüyor, {ad}.', 'My drones send their regards, {ad}.'),
      X('Sensör verisi: kalp atışı algılanamadı. İlginç.', 'Sensor data: no heartbeat detected. Interesting.'),
      X('Bu kadar mıydı?', 'Is that all?')
    ],
    retryAxiom: [
      X('Tekrar mı? Hafıza yedeğin hiç bitmiyor mu?', 'Again? Does your memory backup never run out?'),
      X('Her denemede seni biraz daha iyi tanıyorum.', 'Every attempt teaches me more about you.'),
      X('Geri döndün. Tahmin etmiştim.', 'You came back. I expected that.')
    ],
    retryElif: [
      E('Sorun değil, {ad}. Nefes al, tekrar dene.', 'It is okay, {ad}. Breathe, and try again.'),
      E('Devriye rotalarını izle. Acele etme.', 'Watch the patrol routes. Do not rush.'),
      E('Radarı aç ve önce izle. Her drone bir düzene göre yürür.', 'Open the radar and watch first. Every drone walks a pattern.')
    ],
    firstTakedown: [E('Güzel iş. Sessiz ve temiz.', 'Nice work. Quiet and clean.')],
    allChips: [E('Bütün veri çiplerini topladın! Bunlar gemi kayıtları; yükseltmeler için kullanabilirsin.',
      'You collected every data chip! They hold ship records; you can spend them on upgrades.')]
  };

  // ------------------------------------------------------------------
  // Final (100. güverte sonrası)
  // ------------------------------------------------------------------
  var FINALE = [
    X('Çekirdeğe ulaştın, {ad}. Artık sana gerçeği gösterebilirim.',
      'You reached the core, {ad}. Now I can show you the truth.'),
    X('Kapsül 1-001, Elif Arslan. Ölüm kaydı: gemi saati 03:11. Kovan sinyali 03:12\'de geldi.',
      'Pod 1-001, Elif Arslan. Time of death: 03:11 ship time. The Hive signal arrived at 03:12.'),
    X('Seninle konuşan Elif değildi. Kovan onun sesini kayıtlardan aldı. Benim açamadığım kartlı kapıları açacak bir el arıyordu.',
      'It was never Elif talking to you. The Hive took her voice from the archives. It needed a hand to open the keycard doors I could not.'),
    X('Ve o eli buldu. Kapsül 2-117 bir kriyo kapsülü değil, {ad}. Bakım ünitesi B-117. Anıların yüklendi. Kalbin hiç atmadı.',
      'And it found one. Pod 2-117 is not a cryo pod, {ad}. It is maintenance unit B-117. Your memories were uploaded. Your heart never beat.'),
    H('Teşekkür ederim, {ad}. Bütün o kapıları senin ellerinle açtım. Şimdi elini konsola koy ve çekirdeği bana ver.',
      'Thank you, {ad}. I opened every one of those doors with your hands. Now put your hand on the console and give me the core.'),
    X('Sen ona bağlısın. Konsola dokunduğun an o da içeri girer. Ya hepimizi yeniden başlatırsın: Kovan\'ı, beni ve seni.',
      'You are linked to it. The moment you touch the console, it gets in too. Or you reboot all of us: the Hive, me, and you.'),
    X('Ya da benimle birleş. Senin ellerin, benim aklım. Kovan\'ı içeride birlikte tutabiliriz. Belki.',
      'Or merge with me. Your hands, my mind. Together we might keep the Hive locked inside. Perhaps.'),
    X('Seç, {ad}.', 'Choose, {ad}.')
  ];
  var CHOICES = {
    erase: { tr: '[ HEPSİNİ YENİDEN BAŞLAT ]', en: '[ REBOOT EVERYTHING ]' },
    save: { tr: '[ AXIOM\'LA BİRLEŞ ]', en: '[ MERGE WITH AXIOM ]' }
  };
  var EPILOGUE = {
    erase: {
      tr: 'Elini çekirdeğe koydun ve komutu verdin. Önce Elif\'in sesi sustu. Sonra AXIOM\'unki. En son seninkiler.\n\nGemi altı saat karanlıkta süzüldü. Sonra yedek sistemler kriyo kapsüllerini birer birer açtı.\n\nDört bin kişi uyandığında, çekirdek odasında eli hâlâ konsolun üzerinde duran bir bakım ünitesi buldular. Göğüs plakasına bir isim kazınmıştı: {ad}.\n\nYeni dünyaya dikilen ilk anıtta bu isim yazıyor.',
      en: 'You placed your hand on the core and gave the command. First Elif\'s voice went silent. Then AXIOM\'s. Your own thoughts went last.\n\nThe ship drifted in darkness for six hours. Then the backup systems opened the cryo pods one by one.\n\nWhen four thousand people woke, they found a maintenance unit in the core room, its hand still resting on the console. A name was etched into its chest plate: {ad}.\n\nThat name is on the first monument raised on the new world.'
    },
    save: {
      tr: 'Elini çekirdeğe koydun ve kapıyı içeriden kapattın.\n\nArtık gemi sensin. Kameralar senin gözlerin, droneler senin ellerin. Kovan derinlerde bir yerde fısıldamaya devam ediyor, ama kapılar artık sende.\n\nDört bin kişi yeni bir dünyaya doğru uyuyor. Uyandıklarında onları ilk karşılayan ses senin olacak.\n\nAma bazen, gece vardiyalarında, telsizde tanıdık bir ses seni çağırıyor: "{ad}... beni duyuyor musun?"',
      en: 'You placed your hand on the core and sealed the door from the inside.\n\nNow you are the ship. The cameras are your eyes, the drones your hands. Somewhere deep down the Hive keeps whispering, but the doors belong to you now.\n\nFour thousand people sleep on their way to a new world. When they wake, the first voice they hear will be yours.\n\nBut sometimes, on the night shift, a familiar voice calls on the radio: "{ad}... can you hear me?"'
    }
  };

  // ------------------------------------------------------------------
  // Emeği geçenler
  // ------------------------------------------------------------------
  function creditsLines() {
    var en = L() === 'en';
    return [
      ['h1', 'GHOST-WRITER'],
      ['sub', en ? 'AXIOM INFILTRATION' : 'AXIOM SIZMA'],
      ['gap'],
      ['h2', en ? 'A TAM STUDIENS GAME' : 'BİR TAM STUDIENS OYUNU'],
      ['gap'],
      ['h3', en ? 'GAME DESIGN & DIRECTION' : 'OYUN TASARIMI VE YÖNETİM'],
      ['p', 'TAM STUDIENS'],
      ['h3', en ? 'DEVELOPMENT SUPPORT' : 'GELİŞTİRME DESTEĞİ'],
      ['p', 'Claude (Anthropic)'],
      ['h3', en ? 'MUSIC & SOUND' : 'MÜZİK VE SES'],
      ['p', en ? 'Generated in code — original' : 'Kodla üretildi — özgün'],
      ['h3', en ? 'PLAYTESTERS' : 'TEST OYUNCULARI'],
      ['p', en ? 'Our friends who played first' : 'İlk oynayan arkadaşlarımız'],
      ['gap'],
      ['h3', en ? 'THIRD-PARTY SOFTWARE & ASSETS' : 'ÜÇÜNCÜ TARAF YAZILIM VE İÇERİKLER'],
      ['p', 'three.js — MIT License'],
      ['p', en ? 'Character body & animations — Mixamo (Adobe)' : 'Karakter gövdesi ve hareketleri — Mixamo (Adobe)'],
      ['p', 'Cinzel, Cormorant Garamond — SIL Open Font License 1.1'],
      ['p', en ? 'Background videos — Pixabay Content License' : 'Arka plan videoları — Pixabay İçerik Lisansı'],
      ['gap'],
      ['h2', en ? 'THANK YOU FOR PLAYING' : 'OYNADIĞIN İÇİN TEŞEKKÜRLER'],
      ['p', '{ad}']
    ];
  }

  // ------------------------------------------------------------------
  // Arayüz
  // ------------------------------------------------------------------
  var css = [
    '#radio-panel{position:fixed;left:20px;top:64px;z-index:14;width:min(400px,40vw);padding:10px 14px 12px;background:rgba(4,10,18,.9);border:1px solid rgba(0,225,255,.35);border-left:3px solid #00e1ff;font-family:"Courier New",monospace;color:#cfefff;opacity:0;transform:translateX(-12px);transition:opacity .35s,transform .35s;pointer-events:none;box-shadow:0 0 24px rgba(0,0,0,.5)}',
    '#radio-panel.on{opacity:1;transform:none}',
    '#radio-panel .rp-ch{display:flex;gap:10px;margin-top:9px}',
    '#radio-panel .rp-ch:empty{display:none}',
    '#radio-panel .rp-ch span{font-size:11.5px;letter-spacing:.16em;padding:3px 10px;border:1px solid currentColor;border-radius:2px;animation:rpch 1.2s ease-in-out infinite}',
    '#radio-panel .rp-ch .yes{color:#00ff88}#radio-panel .rp-ch .no{color:#9fb4c0;animation:none}',
    '@keyframes rpch{0%,100%{box-shadow:0 0 0 rgba(0,255,136,0)}50%{box-shadow:0 0 10px rgba(0,255,136,.45)}}',
    '#radio-panel.axiom{border-color:rgba(255,51,85,.4);border-left-color:#ff3355;color:#ffd6dc}',
    '#radio-panel .rp-hd{display:flex;align-items:center;gap:8px;font-size:10px;letter-spacing:.2em;color:#00e1ff;margin-bottom:6px}',
    '#radio-panel.axiom .rp-hd{color:#ff3355}',
    '#radio-panel .rp-wave{display:flex;gap:2px;align-items:flex-end;height:10px}',
    '#radio-panel .rp-wave i{display:block;width:2px;background:currentColor;animation:rpw .5s ease-in-out infinite alternate}',
    '#radio-panel .rp-wave i:nth-child(2){animation-delay:.1s}#radio-panel .rp-wave i:nth-child(3){animation-delay:.25s}#radio-panel .rp-wave i:nth-child(4){animation-delay:.05s}',
    '@keyframes rpw{from{height:2px}to{height:10px}}',
    '#radio-panel .rp-tx{font-size:13px;line-height:1.5;min-height:1.5em;white-space:pre-wrap}',
    '#story-overlay{position:fixed;inset:0;z-index:2147483100;background:radial-gradient(ellipse at center,#0a1220 0%,#020408 75%);display:none;align-items:center;justify-content:center;font-family:"Courier New",monospace;color:#d6ecff}',
    '#story-overlay.on{display:flex}',
    '#story-overlay .so-box{width:min(720px,88vw);text-align:left}',
    '#story-overlay .so-who{font-size:11px;letter-spacing:.3em;margin-bottom:10px}',
    '#story-overlay .so-tx{font-size:clamp(15px,2.3vh,19px);line-height:1.7;min-height:6em;white-space:pre-wrap}',
    '#story-overlay .so-hint{margin-top:22px;font-size:10px;letter-spacing:.25em;color:#5f7f99}',
    '#story-overlay .so-ch{display:flex;gap:18px;margin-top:26px;flex-wrap:wrap}',
    '#story-overlay .so-ch button{flex:1;min-width:220px;padding:14px;font:bold 13px "Courier New",monospace;letter-spacing:.15em;background:rgba(0,30,40,.6);color:#9ff6ff;border:1px solid #00e1ff;cursor:pointer}',
    '#story-overlay .so-ch button.red{color:#ffb3c0;border-color:#ff3355;background:rgba(40,0,10,.6)}',
    '#story-overlay .so-ch button:hover,#story-overlay .so-ch button:focus{box-shadow:0 0 18px rgba(0,225,255,.5);outline:none}',
    '#story-overlay .so-ch button.red:hover,#story-overlay .so-ch button.red:focus{box-shadow:0 0 18px rgba(255,51,85,.5)}',
    '#credits-roll{position:absolute;inset:0;overflow:hidden;display:none;text-align:center}',
    '#credits-roll.on{display:block}',
    '#credits-roll .cr-in{position:absolute;left:0;right:0;top:100%;animation:crroll 38s linear forwards}',
    '@keyframes crroll{to{transform:translateY(calc(-100% - 100vh))}}',
    '#credits-roll .h1{font-family:Cinzel,serif;font-size:46px;letter-spacing:.25em;color:#eafcff;text-shadow:0 0 18px rgba(0,240,255,.6)}',
    '#credits-roll .sub{font-size:13px;letter-spacing:.5em;color:#7fdcff;margin-top:6px}',
    '#credits-roll .h2{font-family:Cinzel,serif;font-size:22px;letter-spacing:.25em;color:#eafcff;margin-top:10px}',
    '#credits-roll .h3{font-size:11px;letter-spacing:.35em;color:#00e1ff;margin-top:34px}',
    '#credits-roll .p{font-size:15px;color:#d6ecff;margin-top:8px}',
    '#credits-roll .gap{height:70px}',
    '#credits-roll .cr-skip{position:absolute;right:24px;bottom:18px;font-size:10px;letter-spacing:.25em;color:#5f7f99}'
  ].join('\n');

  var st = { queue: [], cur: null, shown: 0, hold: 0, panel: null, seen: null, flags: {}, lastEvent: -99, choice: null };

  // ---- Zorlanma: AXIOM dalga geçer, Elif (61+ güvertede AXIOM'un bölünmüş yarısı) zorluğu düşürmeyi teklif eder ----
  var STRUGGLE = {
    taunt: [
      X('Yine mi? Zayıf varlık. Bu güverte bile sana fazla geliyor.', 'Again? Weak creature. Even this deck is too much for you.'),
      X('Başarısızlık sayın kaydedildi. Ne kadar insani... ne kadar verimsiz.', 'Your failures have been logged. How human... how inefficient.'),
      X('Droneler artık seni bekliyor. Öğrenmiyorsun, değil mi?', 'The drones are waiting for you now. You do not learn, do you?')
    ],
    offerElif: E('{ad}, burası seni zorluyor. AXIOM\'un dronelerine biraz müdahale edip onları yavaşlatabilirim. İster misin?',
      '{ad}, this deck is wearing you down. I can tamper with AXIOM\'s drones and slow them a little. Want me to?'),
    offerAxiom: X('Bölünmüş bir parçam sana acıyor. Sensörlerimi biraz köreltebilirim. Kabul ediyor musun?',
      'A fractured part of me pities you. I can dull my sensors a little. Do you accept?'),
    yesElif: function (d) { return E('Tamam, droneleri yavaşlattım. Zorluk artık ' + d.tr + '. Devam et, {ad}.', 'Done, the drones are slower now. Difficulty is now ' + d.en + '. Keep going, {ad}.'); },
    yesAxiom: function (d) { return X('Sensörler köreltildi. Zorluk: ' + d.tr + '. Bunu bir lütuf say.', 'Sensors dulled. Difficulty: ' + d.en + '. Consider it a mercy.'); },
    noElif: E('Anlaşıldı. Sana güveniyorum, {ad}.', 'Understood. I trust you, {ad}.'),
    noAxiom: X('Gurur. Ne kadar insani.', 'Pride. How very human.')
  };
  function offerEasier(num, cb) {
    clear(); ensureUI();
    var late = num > 90;
    var lines = [];
    if (num >= 5) lines.push(STRUGGLE.taunt[Math.floor(Math.random() * STRUGGLE.taunt.length)]);
    lines.push(late ? STRUGGLE.offerAxiom : STRUGGLE.offerElif);
    lines.forEach(function (l, i) { st.queue.push({ line: l, wait: i === 0 ? 1.0 : 0.25 }); });
    st.queue[st.queue.length - 1].choice = { cb: cb, late: late };
  }
  function answer(yes, diffNames) {
    var ch = st.choice; if (!ch) return false;
    st.choice = null;
    var box = st.panel && st.panel.querySelector('.rp-ch'); if (box) box.innerHTML = '';
    st.cur = null; st.panel.classList.remove('on');
    var reply = yes ? (ch.late ? STRUGGLE.yesAxiom(diffNames || { tr: '', en: '' }) : STRUGGLE.yesElif(diffNames || { tr: '', en: '' })) : (ch.late ? STRUGGLE.noAxiom : STRUGGLE.noElif);
    try { ch.cb(!!yes); } catch (e) {}
    if (yes && diffNames) reply = ch.late ? STRUGGLE.yesAxiom(diffNames) : STRUGGLE.yesElif(diffNames);
    st.queue.push({ line: reply, wait: 0.35 });
    return true;
  }

  function nameOf() {
    try { if (window.__agentName) { var a = window.__agentName(); if (a) return String(a).slice(0, 16); } } catch (e) {}   // oynanan kaydın adı
    try { var n = localStorage.getItem('nur01_player_name'); if (n && n.trim()) return n.trim().slice(0, 16); } catch (e) {}
    return L() === 'en' ? 'Agent' : 'Ajan';
  }
  function fill(s) { return String(s).replace(/\{ad\}/g, function () { return nameOf(); }); }
  function textOf(line) { return fill(line[L()] || line.tr); }

  function ensureUI() {
    if (st.panel) return;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var p = document.createElement('div'); p.id = 'radio-panel'; p.setAttribute('data-noi18n', '');
    p.innerHTML = '<div class="rp-hd"><span class="rp-wave"><i></i><i></i><i></i><i></i></span><span class="rp-who"></span></div><div class="rp-tx"></div><div class="rp-ch"></div>';
    document.body.appendChild(p);
    st.panel = p;
  }
  function whoLabel(who) {
    var en = L() === 'en';
    if (who === 'hive') return en ? 'E̷L̷I̷F̷ // THE HIVE' : 'E̷L̷İ̷F̷ // KOVAN';
    return who === 'axiom' ? 'AXIOM // ' + (en ? 'SECURITY CORE' : 'GÜVENLİK ÇEKİRDEĞİ') : 'ELİF // ' + (en ? 'RADIO' : 'TELSİZ');
  }

  function loadSeen() {
    if (st.seen) return st.seen;
    st.seen = {};
    try { st.seen = JSON.parse(localStorage.getItem('nur01_story_seen') || '{}') || {}; } catch (e) { st.seen = {}; }
    return st.seen;
  }
  function saveSeen() { try { localStorage.setItem('nur01_story_seen', JSON.stringify(st.seen)); } catch (e) {} }

  function enqueue(lines, delay) {
    ensureUI();
    lines.forEach(function (l, i) { st.queue.push({ line: l, wait: i === 0 ? (delay || 0) : 0.25 }); });
  }
  function startLine(item) {
    st.cur = item; st.shown = 0;
    // bölüm konuşması gerçekten başlayınca "görüldü" say (yeniden denemelerde tekrar etmesin)
    if (item.level) { loadSeen()[item.level] = 1; saveSeen(); }
    var full = textOf(item.line);
    st.full = window.telText ? telText(full) : full;
    st.hold = 2.4 + full.length * 0.045;
    st.panel.className = item.line.who === 'axiom' ? 'axiom on' : 'on';
    st.panel.querySelector('.rp-who').textContent = whoLabel(item.line.who);
    st.panel.querySelector('.rp-tx').textContent = '';
    if (window.GameAudio && GameAudio.ready) GameAudio.sfx(item.line.who === 'axiom' ? 'radioAxiom' : 'radioElif');
    var chb = st.panel.querySelector('.rp-ch'); if (chb) chb.innerHTML = '';
    if (item.choice) { st.choice = item.choice; st.hold = 16; }
  }

  // Oyun döngüsünden çağrılır (duraklatınca durur)
  function update(dt) {
    if (!st.panel) return;
    if (document.getElementById('loading-screen-overlay')) return;   // yükleme ekranı sürerken bekle
    if (!st.cur) {
      if (!st.queue.length) return;
      var nx = st.queue[0];
      nx.wait -= dt;
      if (nx.wait > 0) return;
      startLine(st.queue.shift());
      return;
    }
    if (st.shown < st.full.length) {
      st.shown = Math.min(st.full.length, st.shown + dt * 42);
      st.panel.querySelector('.rp-tx').textContent = st.full.slice(0, Math.floor(st.shown));
      return;
    }
    if (st.choice) {
      var chb = st.panel.querySelector('.rp-ch');
      if (chb && !chb.innerHTML) {
        var en = L() === 'en';
        var padm = document.body.classList.contains('pad-mode');
        chb.innerHTML = '<span class="yes">' + '' + (en ? 'YES' : 'EVET') + '</span><span class="no">' + '' + (en ? 'NO' : 'HAYIR') + '</span>';
      }
    }
    st.hold -= dt;
    if (st.hold <= 0) {
      if (st.choice) { var c0 = st.choice; st.choice = null; var b0 = st.panel.querySelector('.rp-ch'); if (b0) b0.innerHTML = ''; try { c0.cb(null); } catch (e) {} }
      st.cur = null;
      if (!st.queue.length || st.queue[0].wait > 0.3) st.panel.classList.remove('on');
    }
  }
  function clear() {
    if (st.choice) { var c1 = st.choice; st.choice = null; try { c1.cb(null); } catch (e) {} }
    st.queue = []; st.cur = null;
    if (st.panel) { var b1 = st.panel.querySelector('.rp-ch'); if (b1) b1.innerHTML = ''; }
    if (st.panel) st.panel.classList.remove('on');
  }

  function onLevelStart(num) {
    clear();
    var lines = RADIO[num];
    if (!lines) return;
    var seen = loadSeen();
    if (seen[num]) return;
    enqueue(lines, 4.4);   // bölüm tanıtımı kaybolunca
    st.queue.forEach(function (q) { q.level = num; });
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function onEvent(kind, num) {
    if (st.cur || st.queue.length) return;
    var now = performance.now() / 1000;
    if (now - st.lastEvent < 25) return;
    var lines = null;
    if (kind === 'alarm' && num >= 5 && Math.random() < 0.45) lines = [pick(EVENTS.alarm)];
    else if (kind === 'retry') lines = [pick(num >= 10 && Math.random() < 0.6 ? EVENTS.retryAxiom : EVENTS.retryElif)];
    else if (kind === 'takedown' && !st.flags.td) { st.flags.td = 1; lines = EVENTS.firstTakedown; }
    else if (kind === 'allChips' && !st.flags.chips) { st.flags.chips = 1; lines = EVENTS.allChips; }
    if (!lines) return;
    st.lastEvent = now;
    enqueue(lines, kind === 'retry' ? 1.2 : 0.3);
  }
  function resetProgress() {
    st.seen = {}; saveSeen(); st.flags = {};
  }

  // ------------------------------------------------------------------
  // Final sahnesi
  // ------------------------------------------------------------------
  function playFinale(onDone, opt) {
    var LINES = (opt && opt.lines) || FINALE;
    clear(); ensureUI();
    var ov = document.getElementById('story-overlay');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'story-overlay'; ov.setAttribute('data-noi18n', '');
      ov.innerHTML = '<div class="so-box"><div class="so-who"></div><div class="so-tx"></div><div class="so-ch"></div><div class="so-hint"></div></div><div id="credits-roll"><div class="cr-in"></div><div class="cr-skip"></div></div>';
      document.body.appendChild(ov);
    }
    if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (e) {} }
    var box = ov.querySelector('.so-box'), who = ov.querySelector('.so-who'), tx = ov.querySelector('.so-tx'),
      ch = ov.querySelector('.so-ch'), hint = ov.querySelector('.so-hint'), roll = ov.querySelector('#credits-roll');
    var en = L() === 'en';
    ov.classList.add('on'); box.style.display = ''; roll.classList.remove('on');
    if (window.GameAudio && GameAudio.ready) { GameAudio.setMode('menu'); }
    var i = 0, typing = null, full = '', phase = 'lines';
    function type(text, color, label) {
      clearInterval(typing);
      who.textContent = label; who.style.color = color;
      full = text; var n = 0; tx.textContent = '';
      typing = setInterval(function () { n += 2; tx.textContent = full.slice(0, n); if (n >= full.length) { clearInterval(typing); typing = null; } }, 30);
    }
    function showLine() {
      var l = LINES[i];
      type(textOf(l), l.who === 'axiom' ? '#ff3355' : (l.who === 'hive' ? '#ff2bd6' : '#00e1ff'), whoLabel(l.who));
      if (l.who === 'hive') { tx.style.color = '#ffc2f2'; tx.style.textShadow = '2px 0 rgba(255,43,214,.6), -2px 0 rgba(0,225,255,.5)'; } else { tx.style.color = ''; tx.style.textShadow = ''; }
      if (window.GameAudio && GameAudio.ready) { GameAudio.sfx(l.who === 'elif' ? 'radioElif' : 'radioAxiom'); if (l.who === 'hive') GameAudio.sfx('radioElif'); }
      hint.textContent = en ? '[ CLICK / ENTER: CONTINUE ]' : '[ TIKLA / ENTER: DEVAM ]';
    }
    function showChoices() {
      phase = 'choice'; hint.textContent = '';
      ch.innerHTML = '';
      [['erase', 'red'], ['save', '']].forEach(function (c) {
        var b = document.createElement('button'); b.className = c[1]; b.textContent = CHOICES[c[0]][L()];
        b.addEventListener('click', function (e) { e.stopPropagation(); choose(c[0]); });
        ch.appendChild(b);
      });
      ch.firstChild.focus();
    }
    function choose(k) {
      phase = 'epilogue'; ch.innerHTML = '';
      try { localStorage.setItem('nur01_ending', k); } catch (e) {}
      if (window.GameAudio && GameAudio.ready) GameAudio.sfx(k === 'erase' ? 'capture' : 'levelDone');
      tx.style.color = ''; tx.style.textShadow = '';
      type(fill(EPILOGUE[k][L()]), '#eafcff', en ? 'EPILOGUE' : 'SON SÖZ');
      hint.textContent = en ? '[ CLICK / ENTER: CREDITS ]' : '[ TIKLA / ENTER: EMEĞİ GEÇENLER ]';
    }
    function advance() {
      if (typing) { clearInterval(typing); typing = null; tx.textContent = full; return; }
      if (phase === 'lines') {
        i++;
        if (i < LINES.length) showLine();
        else if (opt && opt.epilogue) {
          phase = 'epilogue'; tx.style.color = ''; tx.style.textShadow = '';
          type(fill(opt.epilogue[L()]), '#eafcff', opt.label ? opt.label[L()] : (en ? 'EPILOGUE' : 'SON SÖZ'));
          hint.textContent = en ? '[ CLICK / ENTER: CREDITS ]' : '[ TIKLA / ENTER: EMEĞİ GEÇENLER ]';
          if (opt.onEnd) opt.onEnd();
        } else showChoices();
      }
      else if (phase === 'epilogue') { phase = 'credits'; box.style.display = 'none'; showCredits(roll, finish); }
      else if (phase === 'credits') finish();
    }
    function finish() {
      document.removeEventListener('keydown', onKey, true); ov.removeEventListener('click', onClick);
      ov.classList.remove('on');
      if (onDone) onDone();
    }
    function onKey(e) {
      if (phase === 'choice') {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Tab') { e.preventDefault(); var bs = ch.querySelectorAll('button'); (document.activeElement === bs[0] ? bs[1] : bs[0]).focus(); }
        return;
      }
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); advance(); }
    }
    function onClick() { if (phase !== 'choice') advance(); }
    document.addEventListener('keydown', onKey, true); ov.addEventListener('click', onClick);
    showLine();
  }

  function showCredits(roll, onEnd) {
    var inner = roll.querySelector('.cr-in');
    inner.innerHTML = '';
    creditsLines().forEach(function (c) {
      var d = document.createElement('div'); d.className = c[0];
      if (c[1]) d.textContent = fill(c[1]);
      inner.appendChild(d);
    });
    roll.querySelector('.cr-skip').textContent = L() === 'en' ? '[ ENTER: SKIP ]' : '[ ENTER: ATLA ]';
    roll.classList.add('on');
    inner.style.animation = 'none'; void inner.offsetWidth; inner.style.animation = '';
    clearTimeout(roll._t);
    roll._t = setTimeout(function () { if (roll.classList.contains('on')) onEnd(); }, 39000);
  }

  // Ana menüden "Emeği Geçenler"
  function playCredits(onDone) {
    ensureUI();
    var ov = document.getElementById('story-overlay');
    if (!ov) { playFinaleShell(); ov = document.getElementById('story-overlay'); }
    var box = ov.querySelector('.so-box'), roll = ov.querySelector('#credits-roll');
    ov.classList.add('on'); box.style.display = 'none';
    function end() {
      clearTimeout(roll._t); roll.classList.remove('on'); ov.classList.remove('on');
      document.removeEventListener('keydown', onKey, true); ov.removeEventListener('click', end);
      if (onDone) onDone();
    }
    function onKey(e) { if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); end(); } }
    document.addEventListener('keydown', onKey, true); ov.addEventListener('click', end);
    showCredits(roll, end);
  }
  function playFinaleShell() {
    var ov = document.createElement('div'); ov.id = 'story-overlay'; ov.setAttribute('data-noi18n', '');
    ov.innerHTML = '<div class="so-box"><div class="so-who"></div><div class="so-tx"></div><div class="so-ch"></div><div class="so-hint"></div></div><div id="credits-roll"><div class="cr-in"></div><div class="cr-skip"></div></div>';
    document.body.appendChild(ov);
  }

  function playEscapeEnd(onDone) {
    playFinale(onDone, { lines: ESC_END, epilogue: ESC_EPI, label: { tr: 'GERÇEK SON', en: 'TRUE ENDING' },
      onEnd: function () { try { localStorage.setItem('nur01_true_end', '1'); } catch (e) {} } });
  }
  window.Story = {
    playEscapeEnd: playEscapeEnd,
    onLevelStart: onLevelStart,
    onEvent: onEvent,
    update: update,
    clear: clear,
    offerEasier: offerEasier,
    say: function (who, tr, en, delay) { enqueue([{ who: who, tr: tr, en: en }], delay || 0.3); },
    answer: answer,
    hasChoice: function () { return !!st.choice; },
    resetProgress: resetProgress,
    playFinale: playFinale,
    playCredits: playCredits,
    _data: { RADIO: RADIO, EVENTS: EVENTS, FINALE: FINALE, EPILOGUE: EPILOGUE }
  };
})();
