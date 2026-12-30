const LEVELS = [
  {
    "num": 1,
    "name": "NUR-01 GÜVERTE — 01",
    "codename": "DEEP ACCESS",
    "desc": "Kat 1 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 2,
    "name": "NUR-01 GÜVERTE — 02",
    "codename": "SCAN PATH",
    "desc": "Kat 2 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 3,
    "name": "NUR-01 GÜVERTE — 03",
    "codename": "CROSS NODE",
    "desc": "Kat 3 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 4,
    "name": "NUR-01 GÜVERTE — 04",
    "codename": "WATCHER",
    "desc": "Kat 4 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111550",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 5,
    "name": "NUR-01 GÜVERTE — 05",
    "codename": "JUNCTION",
    "desc": "Kat 5 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 6,
    "name": "NUR-01 GÜVERTE — 06",
    "codename": "HARD LINK",
    "desc": "Kat 6 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 6. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000011111001110",
      "0000000000011411001110",
      "0000000000011111001110",
      "0000000000011111001110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 7,
    "name": "NUR-01 GÜVERTE — 07",
    "codename": "BREACH POINT",
    "desc": "Kat 7 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111010",
      "0000000000111111111010",
      "0000000000111111111010",
      "0000000000111111111010",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 8,
    "name": "NUR-01 GÜVERTE — 08",
    "codename": "DATA MAZE",
    "desc": "Kat 8 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 9,
    "name": "NUR-01 GÜVERTE — 09",
    "codename": "MERGE NODE",
    "desc": "Kat 9 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 10,
    "name": "NUR-01 GÜVERTE — 10",
    "codename": "DARK HALL",
    "desc": "Kat 10 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 11,
    "name": "NUR-01 GÜVERTE — 11",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 11 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 12,
    "name": "NUR-01 GÜVERTE — 12",
    "codename": "STORM WALL",
    "desc": "Kat 12 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 12. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 13,
    "name": "NUR-01 GÜVERTE — 13",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 13 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111100110",
      "0000000000011411100110",
      "0000000000011111100110",
      "0000000000011111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 14,
    "name": "NUR-01 GÜVERTE — 14",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 14 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111101111110",
      "0000000111111101111510",
      "0000000111111101111110",
      "0000000111111101111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 15,
    "name": "NUR-01 GÜVERTE — 15",
    "codename": "CORE ACCESS",
    "desc": "Kat 15 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111110110",
      "0000000000001141110110",
      "0000000000001111110110",
      "0000000000001111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 16,
    "name": "NUR-01 GÜVERTE — 16",
    "codename": "FINAL EDGE",
    "desc": "Kat 16 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111550",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 17,
    "name": "NUR-01 GÜVERTE — 17",
    "codename": "SIEGE",
    "desc": "Kat 17 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 18,
    "name": "NUR-01 GÜVERTE — 18",
    "codename": "LAST STAND",
    "desc": "Kat 18 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 18. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 19,
    "name": "NUR-01 GÜVERTE — 19",
    "codename": "CATASTROPHE",
    "desc": "Kat 19 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 20,
    "name": "NUR-01 GÜVERTE — 20",
    "codename": "GHOST ENTRY",
    "desc": "Kat 20 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 21,
    "name": "NUR-01 GÜVERTE — 21",
    "codename": "DEEP ACCESS",
    "desc": "Kat 21 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 22,
    "name": "NUR-01 GÜVERTE — 22",
    "codename": "SCAN PATH",
    "desc": "Kat 22 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000111111100110",
      "0000000000111411100110",
      "0000000000111111100110",
      "0000000000111111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 23,
    "name": "NUR-01 GÜVERTE — 23",
    "codename": "CROSS NODE",
    "desc": "Kat 23 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 24,
    "name": "NUR-01 GÜVERTE — 24",
    "codename": "WATCHER",
    "desc": "Kat 24 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 24. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 25,
    "name": "NUR-01 GÜVERTE — 25",
    "codename": "JUNCTION",
    "desc": "Kat 25 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000111111101110",
      "0000000000111411101110",
      "0000000000111111101110",
      "0000000000111111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 26,
    "name": "NUR-01 GÜVERTE — 26",
    "codename": "HARD LINK",
    "desc": "Kat 26 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 27,
    "name": "NUR-01 GÜVERTE — 27",
    "codename": "BREACH POINT",
    "desc": "Kat 27 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111510",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 28,
    "name": "NUR-01 GÜVERTE — 28",
    "codename": "DATA MAZE",
    "desc": "Kat 28 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 29,
    "name": "NUR-01 GÜVERTE — 29",
    "codename": "MERGE NODE",
    "desc": "Kat 29 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 30,
    "name": "NUR-01 GÜVERTE — 30",
    "codename": "DARK HALL",
    "desc": "Kat 30 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 30. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111550",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 31,
    "name": "NUR-01 GÜVERTE — 31",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 31 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111510",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 32,
    "name": "NUR-01 GÜVERTE — 32",
    "codename": "STORM WALL",
    "desc": "Kat 32 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111101111110",
      "0000000001111101111510",
      "0000000001111101111110",
      "0000000001111101111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 33,
    "name": "NUR-01 GÜVERTE — 33",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 33 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111000111110",
      "0000000011111000111510",
      "0000000011111000111110",
      "0000000011111000111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 34,
    "name": "NUR-01 GÜVERTE — 34",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 34 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111101110",
      "0000000000001141101110",
      "0000000000001111101110",
      "0000000000001111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 35,
    "name": "NUR-01 GÜVERTE — 35",
    "codename": "CORE ACCESS",
    "desc": "Kat 35 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 36,
    "name": "NUR-01 GÜVERTE — 36",
    "codename": "FINAL EDGE",
    "desc": "Kat 36 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 36. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 37,
    "name": "NUR-01 GÜVERTE — 37",
    "codename": "SIEGE",
    "desc": "Kat 37 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111550",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 38,
    "name": "NUR-01 GÜVERTE — 38",
    "codename": "LAST STAND",
    "desc": "Kat 38 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111110111110",
      "0000000011111110111510",
      "0000000011111110111110",
      "0000000011111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 39,
    "name": "NUR-01 GÜVERTE — 39",
    "codename": "CATASTROPHE",
    "desc": "Kat 39 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 40,
    "name": "NUR-01 GÜVERTE — 40",
    "codename": "GHOST ENTRY",
    "desc": "Kat 40 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 41,
    "name": "NUR-01 GÜVERTE — 41",
    "codename": "DEEP ACCESS",
    "desc": "Kat 41 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 42,
    "name": "NUR-01 GÜVERTE — 42",
    "codename": "SCAN PATH",
    "desc": "Kat 42 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 42. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111100111110",
      "0000000011111100111510",
      "0000000011111100111110",
      "0000000011111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 43,
    "name": "NUR-01 GÜVERTE — 43",
    "codename": "CROSS NODE",
    "desc": "Kat 43 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111101111110",
      "0000000001111101111550",
      "0000000001111101111110",
      "0000000001111101111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 44,
    "name": "NUR-01 GÜVERTE — 44",
    "codename": "WATCHER",
    "desc": "Kat 44 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 45,
    "name": "NUR-01 GÜVERTE — 45",
    "codename": "JUNCTION",
    "desc": "Kat 45 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000111111100110",
      "0000000000111411100110",
      "0000000000111111100110",
      "0000000000111111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 4,
        "ty": 7,
        "patrol": [
          {
            "tx": 4,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 8
          },
          {
            "tx": 4,
            "ty": 8
          }
        ]
      }
    ]
  },
  {
    "num": 46,
    "name": "NUR-01 GÜVERTE — 46",
    "codename": "HARD LINK",
    "desc": "Kat 46 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 47,
    "name": "NUR-01 GÜVERTE — 47",
    "codename": "BREACH POINT",
    "desc": "Kat 47 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111510",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 48,
    "name": "NUR-01 GÜVERTE — 48",
    "codename": "DATA MAZE",
    "desc": "Kat 48 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 48. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 49,
    "name": "NUR-01 GÜVERTE — 49",
    "codename": "MERGE NODE",
    "desc": "Kat 49 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 50,
    "name": "NUR-01 GÜVERTE — 50",
    "codename": "DARK HALL",
    "desc": "Kat 50 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111100111110",
      "0000000011111100111510",
      "0000000011111100111110",
      "0000000011111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 51,
    "name": "NUR-01 GÜVERTE — 51",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 51 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111550",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 52,
    "name": "NUR-01 GÜVERTE — 52",
    "codename": "STORM WALL",
    "desc": "Kat 52 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 53,
    "name": "NUR-01 GÜVERTE — 53",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 53 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 4,
        "ty": 7,
        "patrol": [
          {
            "tx": 4,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 8
          },
          {
            "tx": 4,
            "ty": 8
          }
        ]
      }
    ]
  },
  {
    "num": 54,
    "name": "NUR-01 GÜVERTE — 54",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 54 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 54. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 55,
    "name": "NUR-01 GÜVERTE — 55",
    "codename": "CORE ACCESS",
    "desc": "Kat 55 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111100110",
      "0000000000011411100110",
      "0000000000011111100110",
      "0000000000011111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 56,
    "name": "NUR-01 GÜVERTE — 56",
    "codename": "FINAL EDGE",
    "desc": "Kat 56 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 57,
    "name": "NUR-01 GÜVERTE — 57",
    "codename": "SIEGE",
    "desc": "Kat 57 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111100111110",
      "0000000111111100111510",
      "0000000111111100111110",
      "0000000111111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 58,
    "name": "NUR-01 GÜVERTE — 58",
    "codename": "LAST STAND",
    "desc": "Kat 58 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111110111110",
      "0000000011111110111550",
      "0000000011111110111110",
      "0000000011111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 59,
    "name": "NUR-01 GÜVERTE — 59",
    "codename": "CATASTROPHE",
    "desc": "Kat 59 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111101111110",
      "0000000111111101111550",
      "0000000111111101111110",
      "0000000111111101111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 60,
    "name": "NUR-01 GÜVERTE — 60",
    "codename": "GHOST ENTRY",
    "desc": "Kat 60 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 60. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 61,
    "name": "NUR-01 GÜVERTE — 61",
    "codename": "DEEP ACCESS",
    "desc": "Kat 61 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 62,
    "name": "NUR-01 GÜVERTE — 62",
    "codename": "SCAN PATH",
    "desc": "Kat 62 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 63,
    "name": "NUR-01 GÜVERTE — 63",
    "codename": "CROSS NODE",
    "desc": "Kat 63 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 64,
    "name": "NUR-01 GÜVERTE — 64",
    "codename": "WATCHER",
    "desc": "Kat 64 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 65,
    "name": "NUR-01 GÜVERTE — 65",
    "codename": "JUNCTION",
    "desc": "Kat 65 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111110111110",
      "0000000001111110111510",
      "0000000001111110111110",
      "0000000001111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000111111101110",
      "0000000000111411101110",
      "0000000000111111101110",
      "0000000000111111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 66,
    "name": "NUR-01 GÜVERTE — 66",
    "codename": "HARD LINK",
    "desc": "Kat 66 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 66. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111101111110",
      "0000000111111101111510",
      "0000000111111101111110",
      "0000000111111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 67,
    "name": "NUR-01 GÜVERTE — 67",
    "codename": "BREACH POINT",
    "desc": "Kat 67 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 68,
    "name": "NUR-01 GÜVERTE — 68",
    "codename": "DATA MAZE",
    "desc": "Kat 68 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111110110",
      "0000000000001141110110",
      "0000000000001111110110",
      "0000000000001111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 69,
    "name": "NUR-01 GÜVERTE — 69",
    "codename": "MERGE NODE",
    "desc": "Kat 69 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111100110",
      "0000000000011411100110",
      "0000000000011111100110",
      "0000000000011111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 70,
    "name": "NUR-01 GÜVERTE — 70",
    "codename": "DARK HALL",
    "desc": "Kat 70 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 4,
        "ty": 7,
        "patrol": [
          {
            "tx": 4,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 8
          },
          {
            "tx": 4,
            "ty": 8
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 71,
    "name": "NUR-01 GÜVERTE — 71",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 71 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111510",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111110110",
      "0000000000000114110110",
      "0000000000000111110110",
      "0000000000000111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 72,
    "name": "NUR-01 GÜVERTE — 72",
    "codename": "STORM WALL",
    "desc": "Kat 72 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 72. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 73,
    "name": "NUR-01 GÜVERTE — 73",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 73 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 74,
    "name": "NUR-01 GÜVERTE — 74",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 74 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111550",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 75,
    "name": "NUR-01 GÜVERTE — 75",
    "codename": "CORE ACCESS",
    "desc": "Kat 75 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000011111001110",
      "0000000000011411001110",
      "0000000000011111001110",
      "0000000000011111001110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 76,
    "name": "NUR-01 GÜVERTE — 76",
    "codename": "FINAL EDGE",
    "desc": "Kat 76 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 77,
    "name": "NUR-01 GÜVERTE — 77",
    "codename": "SIEGE",
    "desc": "Kat 77 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111110111110",
      "0000000000111110111510",
      "0000000000111110111110",
      "0000000000111110111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 78,
    "name": "NUR-01 GÜVERTE — 78",
    "codename": "LAST STAND",
    "desc": "Kat 78 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 78. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 79,
    "name": "NUR-01 GÜVERTE — 79",
    "codename": "CATASTROPHE",
    "desc": "Kat 79 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 80,
    "name": "NUR-01 GÜVERTE — 80",
    "codename": "GHOST ENTRY",
    "desc": "Kat 80 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111100111110",
      "0000000011111100111510",
      "0000000011111100111110",
      "0000000011111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 81,
    "name": "NUR-01 GÜVERTE — 81",
    "codename": "DEEP ACCESS",
    "desc": "Kat 81 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111110111110",
      "0000000001111110111510",
      "0000000001111110111110",
      "0000000001111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 82,
    "name": "NUR-01 GÜVERTE — 82",
    "codename": "SCAN PATH",
    "desc": "Kat 82 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111550",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000111111101110",
      "0000000000111411101110",
      "0000000000111111101110",
      "0000000000111111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 83,
    "name": "NUR-01 GÜVERTE — 83",
    "codename": "CROSS NODE",
    "desc": "Kat 83 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 84,
    "name": "NUR-01 GÜVERTE — 84",
    "codename": "WATCHER",
    "desc": "Kat 84 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 84. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111110110",
      "0000000000000114110110",
      "0000000000000111110110",
      "0000000000000111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 85,
    "name": "NUR-01 GÜVERTE — 85",
    "codename": "JUNCTION",
    "desc": "Kat 85 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111101111110",
      "0000000001111101111510",
      "0000000001111101111110",
      "0000000001111101111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111011110",
      "0000000000011411011110",
      "0000000000011111011110",
      "0000000000011111011110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 86,
    "name": "NUR-01 GÜVERTE — 86",
    "codename": "HARD LINK",
    "desc": "Kat 86 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 87,
    "name": "NUR-01 GÜVERTE — 87",
    "codename": "BREACH POINT",
    "desc": "Kat 87 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111110111110",
      "0000000011111110111510",
      "0000000011111110111110",
      "0000000011111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 88,
    "name": "NUR-01 GÜVERTE — 88",
    "codename": "DATA MAZE",
    "desc": "Kat 88 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 89,
    "name": "NUR-01 GÜVERTE — 89",
    "codename": "MERGE NODE",
    "desc": "Kat 89 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 90,
    "name": "NUR-01 GÜVERTE — 90",
    "codename": "DARK HALL",
    "desc": "Kat 90 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 90. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000011111110110",
      "0000000000011141110110",
      "0000000000011111110110",
      "0000000000011111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 91,
    "name": "NUR-01 GÜVERTE — 91",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 91 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 92,
    "name": "NUR-01 GÜVERTE — 92",
    "codename": "STORM WALL",
    "desc": "Kat 92 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 93,
    "name": "NUR-01 GÜVERTE — 93",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 93 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 94,
    "name": "NUR-01 GÜVERTE — 94",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 94 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111011110",
      "0000000000011411011110",
      "0000000000011111011110",
      "0000000000011111011110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 95,
    "name": "NUR-01 GÜVERTE — 95",
    "codename": "CORE ACCESS",
    "desc": "Kat 95 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 4,
        "ty": 7,
        "patrol": [
          {
            "tx": 4,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 8
          },
          {
            "tx": 4,
            "ty": 8
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 96,
    "name": "NUR-01 GÜVERTE — 96",
    "codename": "FINAL EDGE",
    "desc": "Kat 96 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 96. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111510",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000011111110110",
      "0000000000011141110110",
      "0000000000011111110110",
      "0000000000011111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 97,
    "name": "NUR-01 GÜVERTE — 97",
    "codename": "SIEGE",
    "desc": "Kat 97 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111000111110",
      "0000000011111000111510",
      "0000000011111000111110",
      "0000000011111000111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 98,
    "name": "NUR-01 GÜVERTE — 98",
    "codename": "LAST STAND",
    "desc": "Kat 98 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111101110",
      "0000000000001141101110",
      "0000000000001111101110",
      "0000000000001111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 99,
    "name": "NUR-01 GÜVERTE — 99",
    "codename": "CATASTROPHE",
    "desc": "Kat 99 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111011110",
      "0000000000011411011110",
      "0000000000011111011110",
      "0000000000011111011110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 100,
    "name": "NUR-01 GÜVERTE — 100",
    "codename": "GHOST ENTRY",
    "desc": "Kat 100 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111100111110",
      "0000000011111100111510",
      "0000000011111100111110",
      "0000000011111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 101,
    "name": "NUR-01 GÜVERTE — 101",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 51 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111550",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 102,
    "name": "NUR-01 GÜVERTE — 102",
    "codename": "STORM WALL",
    "desc": "Kat 52 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 103,
    "name": "NUR-01 GÜVERTE — 103",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 53 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 4,
        "ty": 7,
        "patrol": [
          {
            "tx": 4,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 8
          },
          {
            "tx": 4,
            "ty": 8
          }
        ]
      }
    ]
  },
  {
    "num": 104,
    "name": "NUR-01 GÜVERTE — 104",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 54 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 54. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 105,
    "name": "NUR-01 GÜVERTE — 105",
    "codename": "CORE ACCESS",
    "desc": "Kat 55 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111100110",
      "0000000000011411100110",
      "0000000000011111100110",
      "0000000000011111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 106,
    "name": "NUR-01 GÜVERTE — 106",
    "codename": "FINAL EDGE",
    "desc": "Kat 56 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 107,
    "name": "NUR-01 GÜVERTE — 107",
    "codename": "SIEGE",
    "desc": "Kat 57 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111100111110",
      "0000000111111100111510",
      "0000000111111100111110",
      "0000000111111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 108,
    "name": "NUR-01 GÜVERTE — 108",
    "codename": "LAST STAND",
    "desc": "Kat 58 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111110111110",
      "0000000011111110111550",
      "0000000011111110111110",
      "0000000011111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 109,
    "name": "NUR-01 GÜVERTE — 109",
    "codename": "CATASTROPHE",
    "desc": "Kat 59 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111101111110",
      "0000000111111101111550",
      "0000000111111101111110",
      "0000000111111101111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 110,
    "name": "NUR-01 GÜVERTE — 110",
    "codename": "GHOST ENTRY",
    "desc": "Kat 60 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 60. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 111,
    "name": "NUR-01 GÜVERTE — 111",
    "codename": "DEEP ACCESS",
    "desc": "Kat 61 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 112,
    "name": "NUR-01 GÜVERTE — 112",
    "codename": "SCAN PATH",
    "desc": "Kat 62 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 113,
    "name": "NUR-01 GÜVERTE — 113",
    "codename": "CROSS NODE",
    "desc": "Kat 63 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 114,
    "name": "NUR-01 GÜVERTE — 114",
    "codename": "WATCHER",
    "desc": "Kat 64 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 115,
    "name": "NUR-01 GÜVERTE — 115",
    "codename": "JUNCTION",
    "desc": "Kat 65 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111110111110",
      "0000000001111110111510",
      "0000000001111110111110",
      "0000000001111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000111111101110",
      "0000000000111411101110",
      "0000000000111111101110",
      "0000000000111111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 116,
    "name": "NUR-01 GÜVERTE — 116",
    "codename": "HARD LINK",
    "desc": "Kat 66 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 66. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111101111110",
      "0000000111111101111510",
      "0000000111111101111110",
      "0000000111111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 117,
    "name": "NUR-01 GÜVERTE — 117",
    "codename": "BREACH POINT",
    "desc": "Kat 67 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 118,
    "name": "NUR-01 GÜVERTE — 118",
    "codename": "DATA MAZE",
    "desc": "Kat 68 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111110110",
      "0000000000001141110110",
      "0000000000001111110110",
      "0000000000001111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 119,
    "name": "NUR-01 GÜVERTE — 119",
    "codename": "MERGE NODE",
    "desc": "Kat 69 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111100110",
      "0000000000011411100110",
      "0000000000011111100110",
      "0000000000011111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 120,
    "name": "NUR-01 GÜVERTE — 120",
    "codename": "DARK HALL",
    "desc": "Kat 70 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005111001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 4,
        "ty": 7,
        "patrol": [
          {
            "tx": 4,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 8
          },
          {
            "tx": 4,
            "ty": 8
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 121,
    "name": "NUR-01 GÜVERTE — 121",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 71 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111510",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111110110",
      "0000000000000114110110",
      "0000000000000111110110",
      "0000000000000111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 122,
    "name": "NUR-01 GÜVERTE — 122",
    "codename": "STORM WALL",
    "desc": "Kat 72 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 72. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 123,
    "name": "NUR-01 GÜVERTE — 123",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 73 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 124,
    "name": "NUR-01 GÜVERTE — 124",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 74 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111550",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 125,
    "name": "NUR-01 GÜVERTE — 125",
    "codename": "CORE ACCESS",
    "desc": "Kat 75 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000011111001110",
      "0000000000011411001110",
      "0000000000011111001110",
      "0000000000011111001110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 126,
    "name": "NUR-01 GÜVERTE — 126",
    "codename": "FINAL EDGE",
    "desc": "Kat 76 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100110",
      "0000000000000111111110",
      "0000000000000114111110",
      "0000000000000111111110",
      "0000000000000111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 127,
    "name": "NUR-01 GÜVERTE — 127",
    "codename": "SIEGE",
    "desc": "Kat 77 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111110111110",
      "0000000000111110111510",
      "0000000000111110111110",
      "0000000000111110111110",
      "0000000005011100011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000010",
      "0000000000011111000110",
      "0000000000011411000110",
      "0000000000011111000110",
      "0000000000011111000110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 128,
    "name": "NUR-01 GÜVERTE — 128",
    "codename": "LAST STAND",
    "desc": "Kat 78 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 78. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111001110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 129,
    "name": "NUR-01 GÜVERTE — 129",
    "codename": "CATASTROPHE",
    "desc": "Kat 79 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 130,
    "name": "NUR-01 GÜVERTE — 130",
    "codename": "GHOST ENTRY",
    "desc": "Kat 80 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111100111110",
      "0000000011111100111510",
      "0000000011111100111110",
      "0000000011111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      }
    ]
  },
  {
    "num": 131,
    "name": "NUR-01 GÜVERTE — 131",
    "codename": "DEEP ACCESS",
    "desc": "Kat 81 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111110111110",
      "0000000001111110111510",
      "0000000001111110111110",
      "0000000001111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 132,
    "name": "NUR-01 GÜVERTE — 132",
    "codename": "SCAN PATH",
    "desc": "Kat 82 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111550",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110000110",
      "0000000000111111101110",
      "0000000000111411101110",
      "0000000000111111101110",
      "0000000000111111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 133,
    "name": "NUR-01 GÜVERTE — 133",
    "codename": "CROSS NODE",
    "desc": "Kat 83 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111101111110",
      "0000000011111101111510",
      "0000000011111101111110",
      "0000000011111101111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 134,
    "name": "NUR-01 GÜVERTE — 134",
    "codename": "WATCHER",
    "desc": "Kat 84 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 84. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111111111110",
      "0000000011111111111510",
      "0000000011111111111110",
      "0000000011111111111110",
      "0000000001110001110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511100010",
      "0000000000000111110110",
      "0000000000000114110110",
      "0000000000000111110110",
      "0000000000000111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 135,
    "name": "NUR-01 GÜVERTE — 135",
    "codename": "JUNCTION",
    "desc": "Kat 85 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111101111110",
      "0000000001111101111510",
      "0000000001111101111110",
      "0000000001111101111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111011110",
      "0000000000011411011110",
      "0000000000011111011110",
      "0000000000011111011110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 136,
    "name": "NUR-01 GÜVERTE — 136",
    "codename": "HARD LINK",
    "desc": "Kat 86 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111111110",
      "0000000000011411111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 137,
    "name": "NUR-01 GÜVERTE — 137",
    "codename": "BREACH POINT",
    "desc": "Kat 87 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111110111110",
      "0000000011111110111510",
      "0000000011111110111110",
      "0000000011111110111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 138,
    "name": "NUR-01 GÜVERTE — 138",
    "codename": "DATA MAZE",
    "desc": "Kat 88 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 139,
    "name": "NUR-01 GÜVERTE — 139",
    "codename": "MERGE NODE",
    "desc": "Kat 89 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 140,
    "name": "NUR-01 GÜVERTE — 140",
    "codename": "DARK HALL",
    "desc": "Kat 90 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 90. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111100111110",
      "0000000001111100111510",
      "0000000001111100111110",
      "0000000001111100111110",
      "0000000005111000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000011111110110",
      "0000000000011141110110",
      "0000000000011111110110",
      "0000000000011111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 141,
    "name": "NUR-01 GÜVERTE — 141",
    "codename": "ECHO CHAMBER",
    "desc": "Kat 91 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 142,
    "name": "NUR-01 GÜVERTE — 142",
    "codename": "STORM WALL",
    "desc": "Kat 92 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111111110",
      "0000000000001141111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 143,
    "name": "NUR-01 GÜVERTE — 143",
    "codename": "SILENT PROTOCOL",
    "desc": "Kat 93 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000111111111111110",
      "0000000111111111111510",
      "0000000111111111111110",
      "0000000111111111111110",
      "0000000001110000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000111111111110",
      "0000000000111411111110",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 144,
    "name": "NUR-01 GÜVERTE — 144",
    "codename": "HIDDEN TRUTH",
    "desc": "Kat 94 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111011110",
      "0000000000011411011110",
      "0000000000011111011110",
      "0000000000011111011110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 145,
    "name": "NUR-01 GÜVERTE — 145",
    "codename": "CORE ACCESS",
    "desc": "Kat 95 güvenlik önlemleriyle korunuyor.",
    "story": "Sistem seni izliyor. Nefesini tut.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000001111111111010",
      "0000000005011101110000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000011111111110",
      "0000000000011141111110",
      "0000000000011111111110",
      "0000000000011111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 16,
        "ty": 2,
        "patrol": [
          {
            "tx": 16,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 16,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 4,
        "ty": 7,
        "patrol": [
          {
            "tx": 4,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 7
          },
          {
            "tx": 5,
            "ty": 8
          },
          {
            "tx": 4,
            "ty": 8
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 146,
    "name": "NUR-01 GÜVERTE — 146",
    "codename": "FINAL EDGE",
    "desc": "Kat 96 güvenlik önlemleriyle korunuyor.",
    "story": "AXIOM'un 96. katındasın. Sunucular uğulduyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111001111110",
      "0000000011111001111510",
      "0000000011111001111110",
      "0000000011111001111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000011111110110",
      "0000000000011141110110",
      "0000000000011111110110",
      "0000000000011111110110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 147,
    "name": "NUR-01 GÜVERTE — 147",
    "codename": "SIEGE",
    "desc": "Kat 97 güvenlik önlemleriyle korunuyor.",
    "story": "Veri akışı hızlandı. Bir şey yaklaşıyor.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111000111110",
      "0000000011111000111510",
      "0000000011111000111110",
      "0000000011111000111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000010",
      "0000000000001111100110",
      "0000000000001141100110",
      "0000000000001111100110",
      "0000000000001111100110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 148,
    "name": "NUR-01 GÜVERTE — 148",
    "codename": "LAST STAND",
    "desc": "Kat 98 güvenlik önlemleriyle korunuyor.",
    "story": "Duvarlar sana fısıldıyor gibi. Belki de öyledir.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000000111111111110",
      "0000000000111111111510",
      "0000000000111111111110",
      "0000000000111111111110",
      "0000000005011100111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000111000110",
      "0000000000001111101110",
      "0000000000001141101110",
      "0000000000001111101110",
      "0000000000001111101110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 14,
        "ty": 11,
        "patrol": [
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 14,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 12,
        "ty": 2,
        "patrol": [
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 2
          },
          {
            "tx": 13,
            "ty": 3
          },
          {
            "tx": 12,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 149,
    "name": "NUR-01 GÜVERTE — 149",
    "codename": "CATASTROPHE",
    "desc": "Kat 99 güvenlik önlemleriyle korunuyor.",
    "story": "Hava soğuk. Işıklar titriyor. Yalnızsın.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000001111111111110",
      "0000000001111111111510",
      "0000000001111111111110",
      "0000000001111111111110",
      "0000000005111000111000",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000001110001110",
      "0000000000011111011110",
      "0000000000011411011110",
      "0000000000011111011110",
      "0000000000011111011110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 13,
        "ty": 11,
        "patrol": [
          {
            "tx": 13,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 11
          },
          {
            "tx": 14,
            "ty": 10
          },
          {
            "tx": 13,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 17,
        "ty": 2,
        "patrol": [
          {
            "tx": 17,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 17,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 2
          },
          {
            "tx": 15,
            "ty": 3
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 11,
        "ty": 2,
        "patrol": [
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 2
          },
          {
            "tx": 12,
            "ty": 3
          },
          {
            "tx": 11,
            "ty": 3
          }
        ]
      }
    ]
  },
  {
    "num": 150,
    "name": "NUR-01 GÜVERTE — 150",
    "codename": "GHOST ENTRY",
    "desc": "Kat 100 güvenlik önlemleriyle korunuyor.",
    "story": "Bir zamanlar burada insanlar çalışıyordu. Şimdi makineler var.",
    "objectives": [
      {
        "text": "Terminali hackle",
        "key": "F"
      },
      {
        "text": "Fan bölgesinden geç",
        "key": null
      },
      {
        "text": "EXIT'e ulaş",
        "key": null
      }
    ],
    "newMechanics": [
      "Seeker — görüş hattında düşmanı takip eder",
      "Scanner — sabit noktadan etrafı tarar",
      "Terminal — F tuşu ile hacklenebilir",
      "Fan — geçişi engeller, hack ile durur"
    ],
    "tips": [
      "Scanner ışık konisinden kaçın",
      "Terminal fanı geçici olarak durdurur",
      "Teknik koridorları siper olarak kullan"
    ],
    "raw": [
      "0000000000000000000000",
      "0000000011111100111110",
      "0000000011111100111510",
      "0000000011111100111110",
      "0000000011111100111110",
      "0000000001110000011100",
      "0111111111111111666610",
      "0211111111111111666630",
      "0111111111111111666610",
      "0000000000000511101110",
      "0000000000001111111110",
      "0000000000001114111110",
      "0000000000001111111110",
      "0000000000001111111110",
      "0000000000000000000000"
    ],
    "enemies": [
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 15,
        "ty": 11,
        "patrol": [
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 15,
            "ty": 10
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 18,
        "ty": 2,
        "patrol": [
          {
            "tx": 18,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 18,
            "ty": 3
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "scanner",
        "tx": 19,
        "ty": 2,
        "patrol": [
          {
            "tx": 19,
            "ty": 2
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 3,
            "ty": 7
          },
          {
            "tx": 19,
            "ty": 3
          }
        ]
      },
      {
        "type": "sentinel",
        "tx": 19,
        "ty": 11,
        "patrol": [
          {
            "tx": 19,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 11
          },
          {
            "tx": 15,
            "ty": 10
          },
          {
            "tx": 19,
            "ty": 10
          }
        ]
      },
      {
        "type": "seeker",
        "tx": 10,
        "ty": 2,
        "patrol": [
          {
            "tx": 10,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 2
          },
          {
            "tx": 11,
            "ty": 3
          },
          {
            "tx": 10,
            "ty": 3
          }
        ]
      }
    ]
  }
];
// Kaçış rotası (151–165): final sonrası; harita üretici güverte numarasına göre yeniden üretir
for (let i = 0; i < 15; i++) {
  const s = JSON.parse(JSON.stringify(LEVELS[135 + i]));
  s.num = 151 + i; s.name = 'NUR-01 GÜVERTE — ' + (151 + i); s.desc = 'Kaçış rotası: gemi parçalanıyor.';
  LEVELS.push(s);
}
if (typeof window !== 'undefined') window.LEVELS = LEVELS;
if (typeof module !== 'undefined' && module.exports) module.exports = LEVELS;
