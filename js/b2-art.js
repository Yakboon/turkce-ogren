/* B2 dersleri için çizimler: yeni karakterler ve arka planlar */
(function () {
  "use strict";

  /* ---------- Yeni karakter: Ebru (Tom'un karşı komşusu, iki çocuk annesi) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.ebru = {
      name: "Ebru",
      color: "#0f766e",
      bg: "#ccfbf1",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "long", hairColor: "#7c2d12", outfit: "#0d9488",
        parts: [
          /* beyaz bluz yakası */
          '<path d="M42 70 L50 81 L58 70 L54 70 L50 76 L46 70 Z" fill="#ffffff"/>',
          /* omzunda çanta askısı ve el çantası */
          '<path d="M60 70 L74 92" stroke="#7c2d12" stroke-width="2"/>',
          '<rect x="68" y="90" width="15" height="12" rx="2.5" fill="#b45309"/><rect x="73" y="94" width="5" height="2" rx="1" fill="#fde68a"/>'
        ]
      })
    };
  }

  /* ---------- Yeni karakter: Cemal Usta (tadilat ustası; baret, tulum) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.cemal = {
      name: "Cemal Usta",
      color: "#c2410c",
      bg: "#ffedd5",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "short", hairColor: "#44403c", outfit: "#1d4ed8",
        parts: [
          /* turuncu tulum: askılar ve göğüs cebi, cepte kalem */
          '<path d="M38 72 L40 104 L60 104 L62 72 L56 72 L56 86 L44 86 L44 72 Z" fill="#ea580c"/>',
          '<rect x="45" y="88" width="10" height="7" rx="1" fill="#c2410c"/><rect x="52" y="82" width="2" height="9" fill="#facc15"/>',
          /* sarı baret */
          '<path d="M25 27 C25 6 75 6 75 27 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>',
          '<rect x="21" y="25" width="58" height="5" rx="2.5" fill="#eab308"/>',
          '<path d="M50 9 V25" stroke="#ca8a04" stroke-width="2"/>'
        ],
        face: ["mustache"]
      })
    };
  }

  /* ---------- Yeni karakter: Fikret Bey (emlakçı; gri takım, kırmızı kravat, anahtarlık) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.fikret = {
      name: "Fikret Bey",
      color: "#b45309",
      bg: "#fef3c7",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "short", hairColor: "#9ca3af", outfit: "#475569",
        parts: [
          /* beyaz gömlek yakası ve kırmızı kravat */
          '<path d="M42 70 L50 80 L58 70 Z" fill="#ffffff"/>',
          '<path d="M48.5 73 L51.5 73 L53 92 L50 96 L47 92 Z" fill="#dc2626"/>',
          /* elinde anahtarlık */
          '<circle cx="74" cy="94" r="5" fill="none" stroke="#a16207" stroke-width="1.8"/>',
          '<rect x="76" y="96" width="3" height="10" rx="1" fill="#eab308"/><rect x="70" y="98" width="3" height="9" rx="1" fill="#cbd5e1"/>'
        ],
        face: ["glasses", "mustache"]
      })
    };
  }

  /* ---------- Yeni karakter: Leyla Hanım (Kerem'in sınıf öğretmeni; edebiyat öğretmeni) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.leyla = {
      name: "Leyla Hanım",
      color: "#7e22ce",
      bg: "#f3e8ff",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "curly", hairColor: "#3b2418", outfit: "#7e22ce",
        parts: [
          /* krem hırka yakası ve kolye */
          '<path d="M40 70 L50 92 L60 70 L56 70 L50 84 L44 70 Z" fill="#fef3c7"/>',
          '<circle cx="50" cy="80" r="2.2" fill="#fbbf24"/>',
          /* elinde not defteri ve kalem */
          '<rect x="64" y="86" width="15" height="19" rx="1.5" fill="#ffffff" stroke="#a855f7" stroke-width="1.2"/>',
          '<path d="M67 91 H76 M67 95 H76 M67 99 H73" stroke="#c4b5fd" stroke-width="1"/>',
          '<rect x="79" y="84" width="2.5" height="14" rx="1" fill="#0ea5e9" transform="rotate(15 80 91)"/>'
        ],
        face: ["glasses"]
      })
    };
  }

  /* ---------- Yeni karakter: Rüya Hanım (tango hocası; topuz saç, siyah elbise, kırmızı çiçek) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.ruya = {
      name: "Rüya Hanım",
      color: "#be123c",
      bg: "#ffe4e6",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "bun", hairColor: "#1f1b16", outfit: "#18181b",
        parts: [
          /* kırmızı kuşak ve saçta kırmızı çiçek */
          '<rect x="36" y="92" width="28" height="5" fill="#e11d48"/>',
          '<circle cx="66" cy="20" r="5" fill="#e11d48"/><circle cx="66" cy="20" r="2" fill="#fde047"/>'
        ]
      })
    };
  }

  /* ---------- Yeni karakterler: Okan Bey (spiker) ve Seda Tunç (muhabir) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.okan = {
      name: "Okan Bey",
      color: "#1d4ed8",
      bg: "#dbeafe",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "short", hairColor: "#1f1b16", outfit: "#1e3a8a",
        parts: [
          /* beyaz gömlek yakası ve mavi kravat */
          '<path d="M42 70 L50 80 L58 70 Z" fill="#ffffff"/>',
          '<path d="M48.5 73 L51.5 73 L53 92 L50 96 L47 92 Z" fill="#0ea5e9"/>',
          /* yaka mikrofonu */
          '<circle cx="38" cy="80" r="1.8" fill="#111827"/>'
        ],
        /* kulaklık */
        hat: '<path d="M71 42 q4 5 0 11" stroke="#e5e7eb" stroke-width="1.6" fill="none"/>'
      })
    };
    window.CHARACTERS.seda = {
      name: "Seda Tunç",
      color: "#dc2626",
      bg: "#fee2e2",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "long", hairColor: "#7c2d12", outfit: "#dc2626",
        parts: [
          /* sarı atkı */
          '<path d="M37 68 Q50 78 63 68 L63 75 Q50 85 37 75 Z" fill="#facc15"/>',
          '<rect x="54" y="78" width="6" height="16" rx="2" fill="#facc15"/>',
          /* elinde mikrofon */
          '<rect x="71" y="84" width="4" height="17" rx="2" fill="#1f2937"/>',
          '<rect x="68.5" y="84" width="9" height="6" rx="1" fill="#2563eb"/>',
          '<circle cx="73" cy="80" r="4.5" fill="#374151"/>'
        ],
        /* mavi bere */
        hat: '<path d="M31 37 Q31 18 50 18 Q69 18 69 37 Z" fill="#2563eb"/><rect x="30" y="33" width="40" height="6" rx="3" fill="#1d4ed8"/><circle cx="50" cy="16" r="4" fill="#e0e7ff"/>'
      })
    };
  }


  /* ---------- Yeni karakter: Duru (Kerem'in sınıf arkadaşı, münazara rakibi) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.duru = {
      name: "Duru",
      color: "#be123c",
      bg: "#ffe4e6",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "long", hairColor: "#1c1917", outfit: "#9f1239",
        /* sarı saç bandı */
        hat: '<path d="M32 33 Q50 15 68 33" stroke="#facc15" stroke-width="4" fill="none" stroke-linecap="round"/>',
        parts: [
          /* beyaz gömlek yakası ve okul rozeti */
          '<path d="M42 70 L50 80 L58 70 L54 70 L50 75 L46 70 Z" fill="#ffffff"/>',
          '<circle cx="40" cy="84" r="3" fill="#facc15"/><path d="M38.5 84 h3" stroke="#9f1239" stroke-width="1"/>',
          /* elinde not kartları */
          '<rect x="66" y="80" width="14" height="18" rx="1.5" fill="#ffffff" stroke="#fda4af" stroke-width="1.2" transform="rotate(-8 73 89)"/>',
          '<path d="M69 86 H78 M69 90 H78 M69 94 H75" stroke="#fb7185" stroke-width="1" transform="rotate(-8 73 89)"/>'
        ]
      })
    };
  }
  var BG = window.CHARACTER_ART && window.CHARACTER_ART.backgrounds;
  if (BG) {
    /* Çocuk odası: duvarda çocuk resmi, bayraklı süs, solda oyuncak kutusu, sağda oyuncak ayı ve şövale */
    BG.kidsroom =
      '<rect width="600" height="300" fill="#ecfeff"/>' +
      /* duvarda yıldızlar */
      '<g fill="#bae6fd">' +
      '<circle cx="130" cy="140" r="4"/><circle cx="470" cy="150" r="4"/><circle cx="160" cy="190" r="3"/><circle cx="440" cy="200" r="3"/>' +
      '</g>' +
      /* çocuk resmi (sol üst): güneş, ev, çiçek */
      '<g transform="translate(0 72)">' +
      '<rect x="8" y="34" width="76" height="62" fill="#ffffff" stroke="#fda4af" stroke-width="2"/>' +
      '<circle cx="24" cy="50" r="7" fill="#facc15"/>' +
      '<path d="M24 38 V42 M24 58 V62 M12 50 H16 M32 50 H36" stroke="#facc15" stroke-width="2"/>' +
      '<rect x="46" y="62" width="26" height="24" fill="#f87171"/><path d="M42 63 L59 48 L76 63 Z" fill="#60a5fa"/><rect x="55" y="72" width="7" height="14" fill="#7c2d12"/>' +
      '<path d="M20 86 V74" stroke="#16a34a" stroke-width="2"/><circle cx="20" cy="72" r="4" fill="#e879f9"/>' +
      '</g>' +
      /* oyuncak kutusu (sol alt) */
      '<rect x="6" y="196" width="78" height="50" rx="4" fill="#f97316"/><rect x="6" y="196" width="78" height="9" rx="3" fill="#ea580c"/>' +
      '<rect x="14" y="178" width="18" height="18" fill="#3b82f6"/><text x="23" y="192" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">A</text>' +
      '<rect x="34" y="182" width="16" height="14" fill="#22c55e"/><text x="42" y="193" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">B</text>' +
      '<circle cx="66" cy="184" r="12" fill="#ef4444"/><path d="M54 184 H78" stroke="#ffffff" stroke-width="3"/>' +
      /* şövale (sağ üst) */
      '<path d="M528 150 L548 60 L568 150 M548 60 V150" stroke="#92400e" stroke-width="4" fill="none"/>' +
      '<rect x="526" y="72" width="44" height="40" fill="#ffffff" stroke="#d6d3d1" stroke-width="2"/>' +
      '<path d="M532 104 C540 84 552 98 564 80" stroke="#8b5cf6" stroke-width="3" fill="none"/><circle cx="540" cy="84" r="4" fill="#f472b6"/>' +
      /* oyuncak ayı (sağ alt) */
      '<circle cx="556" cy="214" r="22" fill="#b45309"/><circle cx="556" cy="182" r="16" fill="#b45309"/>' +
      '<circle cx="543" cy="169" r="6" fill="#b45309"/><circle cx="569" cy="169" r="6" fill="#b45309"/>' +
      '<circle cx="543" cy="169" r="3" fill="#fbbf24"/><circle cx="569" cy="169" r="3" fill="#fbbf24"/>' +
      '<ellipse cx="556" cy="188" rx="7" ry="5" fill="#fde68a"/><circle cx="556" cy="186" r="2" fill="#1f2937"/>' +
      '<circle cx="550" cy="179" r="2" fill="#1f2937"/><circle cx="562" cy="179" r="2" fill="#1f2937"/>' +
      '<ellipse cx="556" cy="218" rx="12" ry="10" fill="#fde68a"/>' +
      /* zemin ve halı */
      '<rect y="246" width="600" height="54" fill="#d9f99d"/>' +
      '<ellipse cx="300" cy="276" rx="250" ry="18" fill="#a5f3fc"/>' +
      '<g fill="#ffffff" opacity="0.7"><circle cx="160" cy="276" r="5"/><circle cx="240" cy="280" r="5"/><circle cx="360" cy="272" r="5"/><circle cx="440" cy="278" r="5"/></g>' +
      '<rect y="246" width="600" height="5" fill="#84cc16"/>';

    /* Tadilattaki daire: yarısı boyanmış duvar, solda merdiven ve boya kovaları, sağda fayans yığını ve alet çantası, yerde naylon örtü */
    BG.renovation =
      '<rect width="600" height="300" fill="#f5f5f4"/>' +
      /* duvarın boyanmış yarısı (sağ) ve rulo izi */
      '<rect x="330" y="0" width="270" height="246" fill="#bfdbfe"/>' +
      '<path d="M330 0 C326 60 336 120 328 180 C334 210 326 230 330 246" stroke="#93c5fd" stroke-width="6" fill="none"/>' +
      /* sökülmüş fayans izleri (sol orta) */
      '<g fill="#e7e5e4" stroke="#d6d3d1" stroke-width="1">' +
      '<rect x="110" y="150" width="22" height="22"/><rect x="134" y="150" width="22" height="22"/><rect x="110" y="174" width="22" height="22"/><rect x="158" y="174" width="22" height="22"/>' +
      '</g>' +
      /* duvardaki çatlak */
      '<path d="M200 40 L206 62 L198 78 L208 100" stroke="#a8a29e" stroke-width="2" fill="none"/>' +
      /* merdiven (sol) */
      '<path d="M14 246 L40 110 M74 246 L52 110" stroke="#a16207" stroke-width="5"/>' +
      '<path d="M22 210 H66 M28 178 H62 M34 146 H58" stroke="#a16207" stroke-width="4"/>' +
      /* boya kovaları (sol alt) */
      '<rect x="6" y="216" width="26" height="30" rx="3" fill="#60a5fa"/><rect x="6" y="216" width="26" height="6" fill="#2563eb"/>' +
      '<rect x="54" y="222" width="24" height="24" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><path d="M54 230 H78" stroke="#93c5fd" stroke-width="4"/>' +
      /* boya rulosu */
      '<rect x="40" y="236" width="18" height="7" rx="3" fill="#93c5fd"/><path d="M49 236 V226 H62" stroke="#475569" stroke-width="2" fill="none"/>' +
      /* fayans yığını ve alet çantası (sağ alt) */
      '<g fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"><rect x="520" y="230" width="40" height="8"/><rect x="522" y="222" width="40" height="8"/><rect x="519" y="214" width="40" height="8"/><rect x="523" y="206" width="40" height="8"/></g>' +
      '<rect x="566" y="222" width="30" height="24" rx="3" fill="#dc2626"/><path d="M574 222 V214 H588 V222" stroke="#7f1d1d" stroke-width="3" fill="none"/>' +
      /* sökülmüş kalorifer peteği duvara dayalı (sağ) */
      '<g fill="#e5e7eb" stroke="#9ca3af" stroke-width="1.5"><rect x="530" y="140" width="10" height="56" rx="3"/><rect x="542" y="140" width="10" height="56" rx="3"/><rect x="554" y="140" width="10" height="56" rx="3"/><rect x="566" y="140" width="10" height="56" rx="3"/></g>' +
      /* zemin: naylon örtü ve toz */
      '<rect y="246" width="600" height="54" fill="#d6d3d1"/>' +
      '<path d="M0 252 L600 248 L600 300 L0 300 Z" fill="#e0f2fe" opacity="0.6"/>' +
      '<g fill="#a8a29e" opacity="0.5"><circle cx="150" cy="270" r="3"/><circle cx="168" cy="282" r="2"/><circle cx="420" cy="276" r="3"/><circle cx="440" cy="268" r="2"/></g>' +
      '<rect y="246" width="600" height="4" fill="#a8a29e"/>';

    /* Okul bahçesi: solda okul binası, sağda kazılmış çukur, kürek ve zaman kapsülü, arkada ağaç */
    BG.schoolyard =
      '<rect width="600" height="300" fill="#e0f2fe"/>' +
      /* uzakta tepeler */
      '<path d="M0 200 C120 170 220 190 300 180 C400 168 500 190 600 176 V246 H0 Z" fill="#bbf7d0"/>' +
      /* okul binası (sol) */
      '<rect x="0" y="96" width="88" height="150" fill="#fca5a5"/><rect x="0" y="88" width="92" height="10" fill="#b91c1c"/>' +
      '<g fill="#e0f2fe" stroke="#ffffff" stroke-width="2"><rect x="10" y="108" width="24" height="22"/><rect x="50" y="108" width="24" height="22"/><rect x="10" y="146" width="24" height="22"/><rect x="50" y="146" width="24" height="22"/></g>' +
      '<rect x="30" y="196" width="30" height="50" fill="#7c2d12"/><circle cx="54" cy="222" r="2" fill="#fde68a"/>' +
      /* Türk bayrağı direği */
      '<path d="M100 246 V120" stroke="#6b7280" stroke-width="3"/><rect x="101" y="120" width="30" height="20" fill="#dc2626"/>' +
      '<circle cx="112" cy="130" r="6" fill="#ffffff"/><circle cx="114" cy="130" r="5" fill="#dc2626"/><path d="M121 126 L122.2 129 L125.4 129.2 L122.9 131.2 L123.8 134.3 L121 132.5 L118.2 134.3 L119.1 131.2 L116.6 129.2 L119.8 129 Z" fill="#ffffff"/>' +
      /* ağaç (sağ arka) */
      '<rect x="552" y="140" width="14" height="70" fill="#92400e"/><circle cx="559" cy="122" r="34" fill="#22c55e"/><circle cx="538" cy="138" r="20" fill="#16a34a"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#a3a3a3"/><rect y="246" width="600" height="4" fill="#737373"/>' +
      /* toprak yığını, çukur, kürek ve gümüş kapsül (sağ alt) */
      '<ellipse cx="560" cy="258" rx="34" ry="8" fill="#78350f"/><path d="M520 248 C530 232 548 230 556 246 Z" fill="#92400e"/>' +
      '<path d="M586 250 L572 204" stroke="#a16207" stroke-width="4"/><path d="M586 250 L594 262 L582 268 L576 256 Z" fill="#9ca3af"/>' +
      '<rect x="522" y="206" width="40" height="22" rx="11" fill="#e5e7eb" stroke="#6b7280" stroke-width="2"/>' +
      '<path d="M532 206 V228 M552 206 V228" stroke="#9ca3af" stroke-width="1.5"/>' +
      '<text x="542" y="221" text-anchor="middle" font-size="8" font-weight="800" font-family="system-ui, sans-serif" fill="#374151">2051</text>';

    /* Havalimanı: solda kalkış panosu (KAPANDI), sağda büyük cam ve kalkan uçak, bavul arabası */
    BG.airport =
      '<rect width="600" height="300" fill="#f1f5f9"/>' +
      /* tavan şeritleri */
      '<g fill="#e2e8f0"><rect x="0" y="0" width="600" height="14"/><rect x="0" y="30" width="600" height="6"/></g>' +
      /* kalkış panosu (sol) */
      '<rect x="4" y="100" width="86" height="84" rx="4" fill="#0f172a"/>' +
      '<text x="47" y="116" text-anchor="middle" font-size="9" font-weight="800" font-family="system-ui, sans-serif" fill="#facc15">KALKIŞ</text>' +
      '<g font-size="7" font-weight="700" font-family="system-ui, sans-serif">' +
      '<text x="9" y="134" fill="#e2e8f0">07:00 LONDRA</text><text x="9" y="143" fill="#ef4444">KAPANDI</text>' +
      '<text x="9" y="158" fill="#e2e8f0">10:00 LONDRA</text><text x="9" y="167" fill="#22c55e">ZAMANINDA</text>' +
      '<text x="9" y="180" fill="#94a3b8">10:15 BERLİN</text>' +
      '</g>' +
      /* büyük cam ve kalkan uçak (sağ) */
      '<rect x="514" y="90" width="84" height="120" fill="#bae6fd" stroke="#94a3b8" stroke-width="4"/>' +
      '<path d="M556 90 V210" stroke="#94a3b8" stroke-width="3"/>' +
      '<g transform="rotate(-18 556 150)"><rect x="526" y="146" width="56" height="9" rx="4.5" fill="#ffffff"/><path d="M548 150 L540 132 L548 132 L560 150 Z" fill="#e2e8f0"/><path d="M548 151 L540 168 L548 168 L560 151 Z" fill="#e2e8f0"/><path d="M578 148 L586 138 L588 138 L584 150 Z" fill="#dc2626"/></g>' +
      /* bavul arabası (sağ alt) */
      '<rect x="526" y="214" width="56" height="8" fill="#94a3b8"/><path d="M582 218 L594 190" stroke="#64748b" stroke-width="3"/>' +
      '<rect x="530" y="186" width="24" height="28" rx="3" fill="#7c3aed"/><rect x="556" y="194" width="22" height="20" rx="3" fill="#f97316"/>' +
      '<circle cx="534" cy="232" r="6" fill="#334155"/><circle cx="574" cy="232" r="6" fill="#334155"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#cbd5e1"/>' +
      '<g stroke="#94a3b8" stroke-width="1">' + (function () { var t = ""; for (var x = 0; x <= 600; x += 50) t += '<path d="M' + x + ' 246 L' + (x - 30) + ' 300"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="4" fill="#94a3b8"/>';

    /* Emlak ofisi: solda ilan panosu (KİRALIK / SATILIK), sağda anahtar panosu ve saksı, ortada dosya dolabı ve masa */
    BG.realestate =
      '<rect width="600" height="300" fill="#fef9ef"/>' +
      '<rect y="200" width="600" height="46" fill="#f5ead7"/><rect y="198" width="600" height="3" fill="#e7d3b1"/>' +
      /* ilan panosu (sol) */
      '<rect x="4" y="96" width="84" height="100" rx="3" fill="#b45309"/><rect x="8" y="100" width="76" height="92" fill="#fde68a"/>' +
      '<g font-family="system-ui, sans-serif" font-weight="800" text-anchor="middle">' +
      '<rect x="12" y="104" width="68" height="40" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>' +
      '<text x="46" y="117" font-size="9" fill="#dc2626">KİRALIK</text><text x="46" y="129" font-size="7" fill="#334155">2+1 · 18.000 TL</text>' +
      '<path d="M36 140 L46 133 L56 140 Z" fill="#94a3b8"/>' +
      '<rect x="12" y="148" width="68" height="40" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="46" y="161" font-size="9" fill="#2563eb">SATILIK</text><text x="46" y="173" font-size="7" fill="#334155">3+1 · BAHÇELİ</text>' +
      '<path d="M36 184 L46 177 L56 184 Z" fill="#94a3b8"/>' +
      '</g>' +
      /* anahtar panosu (sağ) */
      '<rect x="514" y="100" width="80" height="62" rx="3" fill="#78350f"/><rect x="518" y="104" width="72" height="54" fill="#a16207"/>' +
      (function () { var s = ""; for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) { var x = 528 + c * 17, y = 112 + r * 24; s += '<circle cx="' + x + '" cy="' + y + '" r="1.8" fill="#fde68a"/><rect x="' + (x - 1.5) + '" y="' + (y + 2) + '" width="3" height="9" rx="1" fill="' + (["#eab308", "#cbd5e1", "#f97316", "#22c55e"][(r + c) % 4]) + '"/>'; } return s; })() +
      /* saksı (sağ alt) */
      '<path d="M536 246 L540 214 L572 214 L576 246 Z" fill="#c2410c"/>' +
      '<g fill="#16a34a"><ellipse cx="548" cy="196" rx="8" ry="20" transform="rotate(-20 548 196)"/><ellipse cx="564" cy="194" rx="8" ry="22" transform="rotate(18 564 194)"/><ellipse cx="556" cy="188" rx="7" ry="24"/></g>' +
      /* dosya dolabı (sol alt) */
      '<rect x="14" y="204" width="56" height="42" rx="2" fill="#94a3b8"/><rect x="18" y="208" width="48" height="16" fill="#cbd5e1"/><rect x="18" y="227" width="48" height="16" fill="#cbd5e1"/>' +
      '<rect x="36" y="214" width="12" height="3" rx="1.5" fill="#475569"/><rect x="36" y="233" width="12" height="3" rx="1.5" fill="#475569"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#d6c3a5"/>' +
      '<g stroke="#c4ad8a" stroke-width="1">' + (function () { var t = ""; for (var y = 258; y < 300; y += 14) t += '<path d="M0 ' + y + ' H600"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="4" fill="#b89a74"/>';

    /* Sınıf (veli toplantısı): solda yeşil tahta ve dünya küresi, sağda pencere ve öğrenci sırası */
    BG.classroom =
      '<rect width="600" height="300" fill="#f0fdf4"/>' +
      '<rect y="196" width="600" height="50" fill="#dcfce7"/><rect y="194" width="600" height="3" fill="#bbf7d0"/>' +
      /* yeşil tahta (sol) */
      '<rect x="0" y="96" width="90" height="84" fill="#78350f"/><rect x="0" y="100" width="86" height="76" fill="#166534"/>' +
      '<g font-family="system-ui, sans-serif" font-weight="700" fill="#f0fdf4" text-anchor="middle">' +
      '<text x="43" y="120" font-size="9">VELİ</text><text x="43" y="132" font-size="9">TOPLANTISI</text>' +
      '<text x="43" y="150" font-size="8" fill="#fde68a">18.00</text></g>' +
      '<path d="M10 164 Q26 156 42 164 T76 162" stroke="#f0fdf4" stroke-width="1.2" fill="none" opacity=".7"/>' +
      '<rect x="0" y="180" width="90" height="5" fill="#a16207"/><rect x="58" y="177" width="12" height="3" rx="1" fill="#ffffff"/>' +
      /* dünya küresi (sol alt) */
      '<rect x="22" y="236" width="30" height="10" rx="2" fill="#78350f"/><path d="M37 236 V226" stroke="#78350f" stroke-width="3"/>' +
      '<circle cx="37" cy="208" r="18" fill="#38bdf8"/><path d="M26 200 Q32 194 38 200 T48 204 Q44 214 36 212 Q28 216 26 200 Z" fill="#22c55e"/>' +
      '<path d="M37 188 A20 20 0 0 1 37 228" stroke="#a16207" stroke-width="2" fill="none"/>' +
      /* pencere (sağ) */
      '<rect x="514" y="92" width="80" height="96" fill="#bae6fd" stroke="#e5e7eb" stroke-width="5"/>' +
      '<path d="M554 92 V188 M514 140 H594" stroke="#e5e7eb" stroke-width="4"/>' +
      '<circle cx="574" cy="128" r="14" fill="#4ade80"/><rect x="572" y="138" width="4" height="22" fill="#92400e"/>' +
      /* öğrenci sırası (sağ alt) */
      '<rect x="516" y="206" width="78" height="8" rx="2" fill="#d97706"/><rect x="522" y="214" width="5" height="32" fill="#64748b"/><rect x="583" y="214" width="5" height="32" fill="#64748b"/>' +
      '<rect x="534" y="196" width="22" height="10" rx="1" fill="#ef4444"/><rect x="560" y="199" width="18" height="7" rx="1" fill="#3b82f6"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#d6d3d1"/>' +
      '<g stroke="#a8a29e" stroke-width="1">' + (function () { var t = ""; for (var x = 0; x <= 600; x += 40) t += '<path d="M' + x + ' 246 V300"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="4" fill="#a8a29e"/>';

    /* Yılbaşı gecesi: solda havai fişekli pencere, üstte ışık zinciri, sağda süslü yılbaşı ağacı ve hediyeler */
    BG.newyear =
      '<rect width="600" height="300" fill="#fff7ed"/>' +
      '<rect y="200" width="600" height="46" fill="#fde7cf"/><rect y="198" width="600" height="3" fill="#f5c99b"/>' +
      /* pencere: gece göğü ve havai fişekler (sol) */
      '<rect x="4" y="96" width="84" height="92" fill="#1e1b4b" stroke="#e7e5e4" stroke-width="5"/>' +
      '<path d="M46 96 V188" stroke="#e7e5e4" stroke-width="4"/>' +
      (function () { var s = "", b = [[25, 122, "#facc15"], [66, 116, "#f472b6"], [64, 160, "#38bdf8"]]; b.forEach(function (f) { for (var a = 0; a < 360; a += 30) { var r = a * Math.PI / 180; s += '<path d="M' + (f[0] + Math.cos(r) * 4).toFixed(1) + ' ' + (f[1] + Math.sin(r) * 4).toFixed(1) + ' L' + (f[0] + Math.cos(r) * 12).toFixed(1) + ' ' + (f[1] + Math.sin(r) * 12).toFixed(1) + '" stroke="' + f[2] + '" stroke-width="2" stroke-linecap="round"/>'; } }); return s; })() +
      '<g fill="#ffffff"><circle cx="20" cy="170" r="1.2"/><circle cx="36" cy="150" r="1"/><circle cx="78" cy="140" r="1.2"/></g>' +
      /* ışık zinciri */
      '<path d="M100 96 Q200 112 300 96 T500 96" stroke="#57534e" stroke-width="1.2" fill="none"/>' +
      (function () { var s = "", c = ["#ef4444", "#facc15", "#22c55e", "#3b82f6"]; for (var i = 0; i <= 16; i++) { var x = 100 + i * 25, y = 96 + 8 * Math.sin(i * Math.PI / 4) + 4; s += '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="3" fill="' + c[i % 4] + '"/>'; } return s; })() +
      /* yılbaşı ağacı (sağ) */
      '<rect x="550" y="224" width="12" height="16" fill="#92400e"/>' +
      '<path d="M556 100 L586 154 L572 154 L594 196 L578 196 L598 228 L514 228 L534 196 L518 196 L540 154 L526 154 Z" fill="#15803d"/>' +
      '<path d="M556 92 L559 99 L566 99 L560 103 L562 110 L556 106 L550 110 L552 103 L546 99 L553 99 Z" fill="#facc15"/>' +
      '<g><circle cx="548" cy="140" r="3.5" fill="#ef4444"/><circle cx="566" cy="150" r="3.5" fill="#facc15"/><circle cx="540" cy="182" r="3.5" fill="#3b82f6"/><circle cx="572" cy="188" r="3.5" fill="#ef4444"/><circle cx="556" cy="172" r="3.5" fill="#f472b6"/><circle cx="530" cy="216" r="3.5" fill="#facc15"/><circle cx="582" cy="218" r="3.5" fill="#3b82f6"/><circle cx="556" cy="208" r="3.5" fill="#ef4444"/></g>' +
      /* hediye paketleri */
      '<rect x="516" y="230" width="22" height="16" fill="#dc2626"/><rect x="525" y="230" width="4" height="16" fill="#fde68a"/>' +
      '<rect x="568" y="234" width="20" height="12" fill="#2563eb"/><rect x="576" y="234" width="4" height="12" fill="#fde68a"/>' +
      /* sehpada tombala torbası ve mandalina (sol alt) */
      '<rect x="12" y="218" width="68" height="6" rx="2" fill="#a16207"/><rect x="18" y="224" width="5" height="22" fill="#a16207"/><rect x="69" y="224" width="5" height="22" fill="#a16207"/>' +
      '<path d="M26 218 C24 204 42 204 40 218 Z" fill="#7c3aed"/><path d="M28 206 L38 206" stroke="#fde68a" stroke-width="2"/>' +
      '<circle cx="56" cy="213" r="5" fill="#f97316"/><circle cx="66" cy="214" r="4.5" fill="#fb923c"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#c08457"/>' +
      '<g stroke="#a16d45" stroke-width="1">' + (function () { var t = ""; for (var y = 258; y < 300; y += 14) t += '<path d="M0 ' + y + ' H600"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="4" fill="#a16d45"/>';

    /* Oto galeri: solda kırmızı arabanın ön yarısı, sağda fiyat panosu ve şarj istasyonu */
    BG.showroom =
      '<rect width="600" height="300" fill="#f8fafc"/>' +
      '<rect y="190" width="600" height="56" fill="#e2e8f0"/><rect y="188" width="600" height="3" fill="#cbd5e1"/>' +
      /* büyük vitrin camı çizgileri */
      '<g stroke="#e2e8f0" stroke-width="3"><path d="M150 92 V188 M300 92 V188 M450 92 V188"/></g>' +
      /* kırmızı araba (sol, yarısı görünüyor) */
      '<g transform="translate(0 21)">' +
      '<path d="M0 206 L0 176 L22 172 L44 150 L76 146 L92 168 L106 174 L110 206 Z" fill="#dc2626"/>' +
      '<path d="M26 172 L46 154 L72 151 L84 170 Z" fill="#bae6fd"/><path d="M56 152 L58 171" stroke="#dc2626" stroke-width="3"/>' +
      '<rect x="98" y="182" width="12" height="6" rx="2" fill="#fde68a"/>' +
      '<circle cx="74" cy="208" r="17" fill="#1f2937"/><circle cx="74" cy="208" r="8" fill="#9ca3af"/>' +
      '<circle cx="8" cy="208" r="17" fill="#1f2937"/><circle cx="8" cy="208" r="8" fill="#9ca3af"/>' +
      '</g>' +
      /* fiyat panosu (sağ) */
      '<rect x="512" y="96" width="84" height="64" rx="4" fill="#0f172a"/>' +
      '<g font-family="system-ui, sans-serif" font-weight="800">' +
      '<text x="518" y="112" font-size="7" fill="#22c55e">ELEKTRİKLİ</text><text x="518" y="123" font-size="8" fill="#ffffff">1.950.000 TL</text>' +
      '<text x="518" y="139" font-size="7" fill="#f97316">BENZİNLİ</text><text x="518" y="150" font-size="8" fill="#ffffff">1.350.000 TL</text></g>' +
      /* şarj istasyonu (sağ alt) */
      '<rect x="548" y="176" width="30" height="70" rx="5" fill="#16a34a"/><rect x="553" y="184" width="20" height="14" rx="2" fill="#dcfce7"/>' +
      '<path d="M565 186 L559 192 L564 192 L561 197 L568 190 L563 190 Z" fill="#16a34a"/>' +
      '<path d="M578 214 C592 214 592 236 576 238" stroke="#1f2937" stroke-width="3" fill="none"/>' +
      /* parlak zemin */
      '<rect y="246" width="600" height="54" fill="#cbd5e1"/>' +
      '<g stroke="#e2e8f0" stroke-width="1.5">' + (function () { var t = ""; for (var x = 0; x <= 600; x += 60) t += '<path d="M' + x + ' 246 L' + (x - 20) + ' 300"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="4" fill="#94a3b8"/>';

    /* Sahil koşu yolu: sabah gökyüzü, deniz, sağda köprü ayağı ve kablolar, solda kilometre tabelası ve martı */
    BG.seaside =
      '<rect width="600" height="300" fill="#fef3c7"/>' +
      '<rect y="0" width="600" height="150" fill="#fde68a" opacity=".45"/>' +
      /* deniz */
      '<rect y="150" width="600" height="56" fill="#38bdf8"/>' +
      '<g stroke="#e0f2fe" stroke-width="2" stroke-linecap="round" opacity=".8"><path d="M110 166 h16 M200 178 h20 M330 170 h14 M420 184 h18 M260 194 h16"/></g>' +
      /* karşı kıyı */
      '<path d="M0 150 Q80 138 160 146 T320 144 T480 146 T600 142 V150 H0 Z" fill="#94a3b8"/>' +
      /* köprü (sağ) */
      '<rect x="548" y="96" width="8" height="110" fill="#64748b"/><rect x="580" y="96" width="8" height="110" fill="#64748b"/>' +
      '<rect x="544" y="104" width="48" height="5" fill="#64748b"/>' +
      '<path d="M552 98 Q520 150 470 152 M584 98 Q600 120 600 126" stroke="#475569" stroke-width="2" fill="none"/>' +
      '<rect x="440" y="150" width="160" height="5" fill="#475569"/>' +
      '<g stroke="#475569" stroke-width="1"><path d="M510 150 V140 M530 150 V122 M490 150 V148"/></g>' +
      /* martı (sol) */
      '<path d="M22 112 Q30 104 38 112 Q46 104 54 112" stroke="#334155" stroke-width="2" fill="none"/>' +
      '<path d="M58 128 Q63 123 68 128 Q73 123 78 128" stroke="#334155" stroke-width="1.6" fill="none"/>' +
      /* korkuluk */
      '<rect y="204" width="600" height="4" fill="#78716c"/><g fill="#78716c">' + (function () { var s = ""; for (var x = 10; x < 600; x += 40) s += '<rect x="' + x + '" y="206" width="3" height="18"/>'; return s; })() + '</g>' +
      '<rect y="222" width="600" height="3" fill="#78716c"/>' +
      /* kilometre tabelası (sol) */
      '<rect x="30" y="186" width="5" height="60" fill="#334155"/>' +
      '<rect x="12" y="160" width="42" height="28" rx="3" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>' +
      '<text x="33" y="179" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">5 KM</text>' +
      /* koşu yolu */
      '<rect y="246" width="600" height="54" fill="#f87171"/>' +
      '<g stroke="#ffffff" stroke-width="2" stroke-dasharray="18 14"><path d="M0 272 H600"/></g>' +
      '<rect y="246" width="600" height="4" fill="#dc2626"/>';

    /* Dans stüdyosu: ayna duvar, bale barı, solda hoparlör, sağda saksı ve askıda havlu */
    BG.dancestudio =
      '<rect width="600" height="300" fill="#fdf2f8"/>' +
      /* ayna duvar */
      '<rect x="96" y="96" width="408" height="150" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="3"/>' +
      '<g stroke="#cbd5e1" stroke-width="2"><path d="M198 96 V246 M300 96 V246 M402 96 V246"/></g>' +
      '<g stroke="#ffffff" stroke-width="4" opacity=".7" stroke-linecap="round"><path d="M120 120 L140 100 M220 126 L250 100 M330 140 L370 104 M430 118 L452 100"/></g>' +
      /* bale barı */
      '<rect x="0" y="176" width="600" height="5" rx="2.5" fill="#a16207"/>' +
      '<g fill="#a16207"><rect x="40" y="181" width="3" height="16"/><rect x="560" y="181" width="3" height="16"/></g>' +
      /* hoparlör (sol) */
      '<rect x="16" y="198" width="44" height="48" rx="4" fill="#27272a"/>' +
      '<circle cx="38" cy="213" r="7" fill="#52525b"/><circle cx="38" cy="213" r="3" fill="#18181b"/>' +
      '<circle cx="38" cy="234" r="9" fill="#52525b"/><circle cx="38" cy="234" r="4" fill="#18181b"/>' +
      '<path d="M66 204 q6 6 0 12 M72 200 q10 10 0 20" stroke="#be123c" stroke-width="2" fill="none"/>' +
      /* müzik notası */
      '<path d="M30 150 V132 L44 128 V146" stroke="#be123c" stroke-width="2" fill="none"/><circle cx="27" cy="151" r="4" fill="#be123c"/><circle cx="41" cy="147" r="4" fill="#be123c"/>' +
      /* saksı ve havlu (sağ) */
      '<path d="M532 246 L536 216 L568 216 L572 246 Z" fill="#be123c"/>' +
      '<g fill="#16a34a"><ellipse cx="544" cy="198" rx="7" ry="18" transform="rotate(-18 544 198)"/><ellipse cx="560" cy="196" rx="7" ry="20" transform="rotate(16 560 196)"/><ellipse cx="552" cy="190" rx="6" ry="22"/></g>' +
      '<rect x="580" y="140" width="16" height="34" rx="2" fill="#f9a8d4"/><rect x="578" y="138" width="20" height="4" fill="#a16207"/>' +
      /* parke zemin */
      '<rect y="246" width="600" height="54" fill="#d6a46c"/>' +
      '<g stroke="#b98550" stroke-width="1">' + (function () { var t = ""; for (var y = 256; y < 300; y += 11) t += '<path d="M0 ' + y + ' H600"/>'; for (var x = 30; x < 600; x += 90) t += '<path d="M' + x + ' 246 V256 M' + (x + 45) + ' 256 V267"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="4" fill="#b98550"/>';

    /* Haber ekranı: solda stüdyo, sağda karlı köprü (bölünmüş ekran), altta "SON DAKİKA" ve saat */
    BG.newssplit =
      /* stüdyo (sol) */
      '<rect width="300" height="300" fill="#1e3a8a"/>' +
      '<g fill="#3b82f6" opacity=".35"><rect x="20" y="100" width="70" height="40" rx="4"/><rect x="210" y="100" width="70" height="40" rx="4"/></g>' +
      '<circle cx="150" cy="150" r="70" fill="none" stroke="#60a5fa" stroke-width="2" opacity=".35"/>' +
      '<path d="M80 150 H220 M150 80 V220" stroke="#60a5fa" stroke-width="1.5" opacity=".3"/>' +
      '<rect x="0" y="214" width="300" height="32" fill="#0f172a"/><rect x="0" y="214" width="300" height="4" fill="#38bdf8"/>' +
      /* karlı köprü (sağ) */
      '<rect x="300" width="300" height="300" fill="#334155"/>' +
      '<g stroke="#94a3b8" stroke-width="3"><path d="M330 246 V120 M570 246 V120"/></g>' +
      '<path d="M330 122 Q450 210 570 122" stroke="#94a3b8" stroke-width="2" fill="none"/>' +
      '<g stroke="#64748b" stroke-width="1"><path d="M360 141 V200 M390 156 V200 M420 165 V200 M480 165 V200 M510 156 V200 M540 141 V200"/></g>' +
      '<rect x="300" y="200" width="300" height="6" fill="#64748b"/>' +
      /* sağda karlı araba ve sokak lambası */
      '<path d="M520 246 L526 226 Q530 216 542 216 L578 216 Q588 216 592 226 L598 246 Z" fill="#b91c1c"/>' +
      '<path d="M526 222 Q530 210 548 210 L572 210 Q588 210 592 222 Z" fill="#f8fafc"/>' +
      '<circle cx="536" cy="246" r="7" fill="#111827"/><circle cx="584" cy="246" r="7" fill="#111827"/>' +
      '<rect x="318" y="150" width="4" height="96" fill="#475569"/><path d="M320 150 q10 -8 20 0" stroke="#475569" stroke-width="4" fill="none"/><circle cx="340" cy="154" r="5" fill="#fde68a"/>' +
      /* kar taneleri */
      '<g fill="#ffffff">' + (function () { var t = ""; for (var i = 0; i < 46; i++) { var x = 306 + (i * 67) % 290, y = 96 + (i * 41) % 148; t += '<circle cx="' + x + '" cy="' + y + '" r="' + (1.5 + (i % 3) * 0.8) + '"/>'; } return t; })() + '</g>' +
      '<rect x="300" y="240" width="300" height="8" fill="#f8fafc"/>' +
      /* ayırıcı çizgi ve CANLI etiketi */
      '<rect x="297" y="0" width="6" height="246" fill="#f8fafc"/>' +
      '<rect x="522" y="98" width="60" height="20" rx="3" fill="#dc2626"/><circle cx="533" cy="108" r="3.5" fill="#ffffff"/>' +
      '<text x="541" y="113" font-family="sans-serif" font-size="12" font-weight="700" fill="#ffffff">CANLI</text>' +
      /* alt bant */
      '<rect y="246" width="600" height="54" fill="#0f172a"/>' +
      '<rect x="8" y="256" width="118" height="32" rx="3" fill="#dc2626"/>' +
      '<text x="67" y="277" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#ffffff">SON DAKİKA</text>' +
      '<rect x="520" y="256" width="72" height="32" rx="3" fill="#f8fafc"/>' +
      '<text x="556" y="277" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#0f172a">21:04</text>';

    /* Bilim fuarı: ortada pano ve afiş, solda grafikli poster, sağda masada dizüstü bilgisayar ve kupa */
    BG.sciencefair =
      '<rect width="600" height="300" fill="#ecfeff"/>' +
      '<rect y="200" width="600" height="46" fill="#cffafe"/>' +
      /* afiş */
      '<rect x="228" y="98" width="144" height="26" rx="4" fill="#0e7490"/>' +
      '<text x="300" y="116" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#ffffff">BİLİM FUARI</text>' +
      /* ortadaki üç kanatlı pano */
      '<path d="M240 136 L262 132 V236 L240 240 Z" fill="#fde68a"/><rect x="262" y="132" width="76" height="104" fill="#fef9c3"/><path d="M338 132 L360 136 V240 L338 236 Z" fill="#fde68a"/>' +
      '<g fill="#0891b2"><rect x="272" y="196" width="10" height="30"/><rect x="288" y="180" width="10" height="46"/><rect x="304" y="168" width="10" height="58"/><rect x="320" y="186" width="10" height="40"/></g>' +
      '<rect x="270" y="142" width="60" height="6" rx="2" fill="#94a3b8"/><rect x="270" y="154" width="44" height="4" rx="2" fill="#cbd5e1"/>' +
      /* solda poster: pasta grafik */
      '<rect x="10" y="120" width="72" height="96" rx="3" fill="#ffffff" stroke="#a5f3fc" stroke-width="2"/>' +
      '<circle cx="46" cy="156" r="20" fill="#f97316"/><path d="M46 156 L46 136 A20 20 0 0 1 64 164 Z" fill="#0891b2"/>' +
      '<g fill="#cbd5e1"><rect x="20" y="186" width="52" height="4" rx="2"/><rect x="20" y="196" width="40" height="4" rx="2"/><rect x="20" y="206" width="46" height="4" rx="2"/></g>' +
      '<rect x="44" y="216" width="4" height="30" fill="#64748b"/>' +
      /* sağda masa, dizüstü bilgisayar ve kupa */
      '<rect x="514" y="200" width="84" height="8" fill="#92400e"/><rect x="520" y="208" width="6" height="38" fill="#92400e"/><rect x="586" y="208" width="6" height="38" fill="#92400e"/>' +
      '<path d="M524 200 L530 178 H566 L572 200 Z" fill="#334155"/><rect x="533" y="181" width="30" height="16" fill="#67e8f9"/>' +
      '<path d="M578 172 H594 Q594 186 586 188 Q578 186 578 172 Z" fill="#facc15"/><rect x="584" y="188" width="4" height="6" fill="#ca8a04"/><rect x="579" y="194" width="14" height="6" rx="1" fill="#ca8a04"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#94a3b8"/>' +
      '<g stroke="#64748b" stroke-width="1">' + (function () { var t = ""; for (var x = 0; x < 600; x += 50) t += '<path d="M' + x + ' 246 V300"/>'; return t; })() + '</g>';

    /* Temizlik günü: köşede örümcek ağı, eğri tablo, solda süpürge ve kovada paspas, sağda açık pencere ve perde */
    BG.cleaningday =
      '<rect width="600" height="300" fill="#fef3c7"/>' +
      '<rect y="196" width="600" height="50" fill="#fde68a"/>' +
      /* örümcek ağı (sol üst köşe) */
      '<g stroke="#94a3b8" stroke-width="1" fill="none"><path d="M0 92 L56 148 M0 120 L40 148 M28 92 L56 148"/><path d="M0 108 Q14 116 20 128 M0 126 Q8 130 12 138 M10 92 Q16 104 30 112 M24 92 Q30 108 44 128"/></g>' +
      '<circle cx="34" cy="122" r="3" fill="#334155"/>' +
      /* duvarda tablolar (biri eğri) */
      '<rect x="230" y="104" width="54" height="40" fill="#ffffff" stroke="#a16207" stroke-width="4" transform="rotate(-8 257 124)"/>' +
      '<path d="M240 136 L254 118 L266 130 L274 122 L280 136 Z" fill="#86efac" transform="rotate(-8 257 124)"/>' +
      '<rect x="318" y="104" width="44" height="40" fill="#ffffff" stroke="#a16207" stroke-width="4"/><circle cx="340" cy="122" r="8" fill="#fca5a5"/>' +
      /* kanepe */
      '<rect x="200" y="176" width="200" height="50" rx="10" fill="#0d9488"/><rect x="190" y="196" width="22" height="40" rx="6" fill="#0f766e"/><rect x="388" y="196" width="22" height="40" rx="6" fill="#0f766e"/>' +
      '<rect x="214" y="226" width="172" height="14" fill="#0f766e"/>' +
      /* solda kova, paspas ve elektrikli süpürge */
      '<path d="M14 246 L10 214 H48 L44 246 Z" fill="#3b82f6"/><path d="M10 214 Q29 200 48 214" stroke="#1e40af" stroke-width="2" fill="none"/>' +
      '<rect x="36" y="140" width="4" height="80" fill="#a16207" transform="rotate(12 38 180)"/><path d="M30 210 q14 10 28 0 l2 8 q-16 10 -32 0 Z" fill="#e5e7eb"/>' +
      '<rect x="56" y="222" width="30" height="24" rx="8" fill="#dc2626"/><path d="M80 222 Q92 170 70 150" stroke="#374151" stroke-width="3" fill="none"/>' +
      '<circle cx="62" cy="247" r="4" fill="#111827"/><circle cx="82" cy="247" r="4" fill="#111827"/>' +
      /* sağda açık pencere, perde ve saksı */
      '<rect x="522" y="100" width="70" height="90" fill="#bae6fd" stroke="#ffffff" stroke-width="5"/>' +
      '<path d="M528 108 q10 -6 18 0 M554 120 q8 -5 16 0" stroke="#ffffff" stroke-width="3" fill="none"/>' +
      '<path d="M516 94 Q530 150 518 196 L534 196 Q526 150 540 94 Z" fill="#fef9c3" stroke="#fcd34d" stroke-width="1"/>' +
      '<path d="M514 94 H598" stroke="#a16207" stroke-width="4"/>' +
      '<rect x="550" y="168" width="22" height="18" fill="#c2410c"/><ellipse cx="556" cy="160" rx="5" ry="10" fill="#16a34a"/><ellipse cx="566" cy="158" rx="5" ry="12" fill="#22c55e"/>' +
      /* zemin ve halı */
      '<rect y="246" width="600" height="54" fill="#d6a46c"/>' +
      '<ellipse cx="300" cy="272" rx="180" ry="20" fill="#be123c" opacity=".85"/><ellipse cx="300" cy="272" rx="150" ry="13" fill="none" stroke="#fde68a" stroke-width="2"/>' +
      '<ellipse cx="372" cy="270" rx="16" ry="6" fill="#78350f" opacity=".7"/>';

    /* Pazar sabahı bulmaca: duvarda çerçeveli bulmaca, solda kitaplık, sağda Boğaz manzaralı pencere */
    BG.crossword =
      '<rect width="600" height="300" fill="#f0fdf4"/>' +
      '<rect y="200" width="600" height="46" fill="#dcfce7"/>' +
      /* çerçeveli dev bulmaca */
      '<rect x="252" y="96" width="96" height="74" fill="#a16207"/><rect x="258" y="102" width="84" height="62" fill="#ffffff"/>' +
      '<g fill="#111827">' + (function () { var t = "", black = [6, 8, 13, 15, 19, 22, 26]; for (var i = 0; i < 28; i++) { if (black.indexOf(i) < 0) continue; t += '<rect x="' + (258 + (i % 7) * 12) + '" y="' + (102 + Math.floor(i / 7) * 15.5) + '" width="12" height="15.5"/>'; } return t; })() + '</g>' +
      '<g stroke="#cbd5e1" stroke-width=".8">' + (function () { var t = ""; for (var x = 270; x < 342; x += 12) t += '<path d="M' + x + ' 102 V164"/>'; for (var y = 117.5; y < 164; y += 15.5) t += '<path d="M258 ' + y + ' H342"/>'; return t; })() + '</g>' +
      '<g font-family="sans-serif" font-size="10" font-weight="700" fill="#15803d"><text x="261" y="113">B</text><text x="274" y="113">İ</text><text x="285" y="113">L</text><text x="298" y="113">İ</text><text x="309" y="113">N</text><text x="321" y="113">Ç</text></g>' +
      /* solda kitaplık */
      '<rect x="8" y="96" width="78" height="150" fill="#92400e"/>' +
      '<g fill="#fef3c7"><rect x="14" y="102" width="66" height="42"/><rect x="14" y="150" width="66" height="42"/><rect x="14" y="198" width="66" height="42"/></g>' +
      '<g>' + (function () { var t = "", c = ["#dc2626", "#2563eb", "#16a34a", "#f59e0b", "#7c3aed", "#0891b2"]; [104, 152, 200].forEach(function (y, r) { for (var i = 0; i < 6; i++) t += '<rect x="' + (16 + i * 10 + (r % 2) * 2) + '" y="' + (y + 4 + (i % 3) * 3) + '" width="8" height="' + (34 - (i % 3) * 3) + '" fill="' + c[(i + r) % 6] + '"/>'; }); return t; })() + '</g>' +
      /* sağda pencere ve Boğaz */
      '<rect x="514" y="96" width="80" height="100" fill="#bae6fd" stroke="#ffffff" stroke-width="5"/>' +
      '<rect x="516" y="156" width="76" height="38" fill="#0ea5e9"/>' +
      '<path d="M516 156 L530 146 L544 152 L560 140 L578 150 L592 144 V156 Z" fill="#16a34a"/>' +
      '<path d="M540 170 h22 l-4 6 h-14 Z" fill="#ffffff"/><rect x="549" y="164" width="3" height="6" fill="#dc2626"/>' +
      '<path d="M554 96 V196 M514 146 H594" stroke="#ffffff" stroke-width="3"/>' +
      /* sehpada çay ve kalem (pencere altı) */
      '<rect x="520" y="210" width="70" height="6" fill="#a16207"/><rect x="530" y="216" width="5" height="30" fill="#a16207"/><rect x="576" y="216" width="5" height="30" fill="#a16207"/>' +
      '<path d="M540 196 h10 l-2 14 h-6 Z" fill="#b45309" opacity=".85"/><path d="M558 204 L582 198" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#a3a3a3"/>' +
      '<rect x="150" y="256" width="300" height="34" rx="6" fill="#15803d" opacity=".55"/>';
    /* Marie'nin evi: duvarda mantar pano (özgeçmiş + iş ilanı), solda Kuzguncuk penceresi, sağda dizüstü bilgisayarlı masa */
    BG.jobapp =
      '<rect width="600" height="300" fill="#fff7ed"/>' +
      '<rect y="206" width="600" height="40" fill="#fed7aa"/>' +
      /* mantar pano */
      '<rect x="232" y="94" width="136" height="80" rx="3" fill="#92400e"/><rect x="237" y="99" width="126" height="70" fill="#d6a76c"/>' +
      /* özgeçmiş kâğıdı */
      '<rect x="243" y="103" width="54" height="62" fill="#ffffff"/>' +
      '<text x="270" y="112" text-anchor="middle" font-family="sans-serif" font-size="7" font-weight="800" fill="#1e3a8a">ÖZGEÇMİŞ</text>' +
      '<rect x="247" y="116" width="12" height="14" fill="#bfdbfe"/><circle cx="253" cy="121" r="3" fill="#f5d0a9"/><path d="M248 130 Q253 124 258 130 Z" fill="#7c3aed"/>' +
      '<g stroke="#94a3b8" stroke-width="1.6"><path d="M263 119 H292 M263 124 H288 M263 129 H292 M247 137 H292 M247 142 H286 M247 147 H292 M247 152 H280 M247 157 H290"/></g>' +
      /* iş ilanı kâğıdı */
      '<rect x="304" y="103" width="54" height="50" fill="#fef08a"/>' +
      '<text x="331" y="113" text-anchor="middle" font-family="sans-serif" font-size="7" font-weight="800" fill="#b91c1c">İŞ İLANI</text>' +
      '<g stroke="#a16207" stroke-width="1.6"><path d="M309 120 H353 M309 126 H349 M309 132 H353 M309 138 H343 M309 144 H351"/></g>' +
      '<path d="M341 150 l4 6 l8 -12" stroke="#16a34a" stroke-width="2.4" fill="none"/>' +
      /* raptiyeler */
      '<circle cx="270" cy="104" r="2.6" fill="#dc2626"/><circle cx="331" cy="104" r="2.6" fill="#2563eb"/>' +
      /* solda pencere: Kuzguncuk evleri */
      '<rect x="8" y="96" width="78" height="104" fill="#bae6fd" stroke="#ffffff" stroke-width="5"/>' +
      '<g><rect x="12" y="150" width="18" height="48" fill="#f472b6"/><rect x="31" y="142" width="20" height="56" fill="#facc15"/><rect x="52" y="154" width="30" height="44" fill="#60a5fa"/></g>' +
      '<g fill="#7c2d12"><path d="M10 150 L21 140 L32 150 Z"/><path d="M29 142 L41 131 L53 142 Z"/><path d="M50 154 L67 142 L84 154 Z"/></g>' +
      '<g fill="#ffffff"><rect x="17" y="158" width="6" height="8"/><rect x="37" y="152" width="7" height="8"/><rect x="58" y="162" width="7" height="8"/><rect x="70" y="162" width="7" height="8"/></g>' +
      '<path d="M47 96 V200 M8 148 H86" stroke="#ffffff" stroke-width="3"/>' +
      /* sağda masa ve dizüstü */
      '<rect x="512" y="206" width="84" height="7" fill="#78350f"/><rect x="518" y="213" width="6" height="33" fill="#78350f"/><rect x="584" y="213" width="6" height="33" fill="#78350f"/>' +
      '<rect x="522" y="168" width="54" height="36" rx="3" fill="#334155"/><rect x="526" y="172" width="46" height="28" fill="#e0f2fe"/>' +
      '<rect x="534" y="178" width="30" height="18" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><path d="M534 178 L549 189 L564 178" stroke="#2563eb" stroke-width="1.5" fill="none"/>' +
      '<path d="M516 204 H582 L586 207 H512 Z" fill="#94a3b8"/>' +
      '<path d="M584 190 h10 l-1.5 15 h-7 Z" fill="#ffffff" stroke="#b45309" stroke-width="1.2"/><path d="M594 194 q5 3 0 7" stroke="#b45309" stroke-width="1.2" fill="none"/>' +
      /* sağ üstte saksı bitkisi (rafta) */
      '<rect x="520" y="118" width="70" height="5" fill="#78350f"/><path d="M540 118 h14 l-2 -14 h-10 Z" fill="#c2410c"/>' +
      '<path d="M547 104 Q536 90 530 96 M547 104 Q548 86 556 88 M547 104 Q560 94 566 100" stroke="#16a34a" stroke-width="3" fill="none"/>' +
      '<rect x="566" y="100" width="8" height="18" fill="#2563eb"/><rect x="575" y="104" width="7" height="14" fill="#f59e0b"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#a8a29e"/>' +
      '<rect x="160" y="256" width="280" height="34" rx="6" fill="#9a3412" opacity=".45"/>';
    /* Komşu Teknoloji toplantı odası: duvarda Yardımlaş logosu, solda cam bölme ve bitki, sağda ekran ve su sürahisi */
    BG.meetingroom =
      '<rect width="600" height="300" fill="#f0f9ff"/>' +
      '<rect y="196" width="600" height="50" fill="#e0f2fe"/>' +
      /* duvarda logo: iç içe iki el (kalp) ve yazı */
      '<rect x="236" y="98" width="128" height="70" rx="10" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>' +
      '<path d="M300 140 C284 128 278 118 286 111 C292 106 298 110 300 115 C302 110 308 106 314 111 C322 118 316 128 300 140 Z" fill="#f97316"/>' +
      '<path d="M288 124 Q300 132 312 124" stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<text x="300" y="159" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#0369a1">Yardımlaş</text>' +
      /* solda cam bölme ve bitki */
      '<rect x="6" y="80" width="80" height="166" fill="#bae6fd" opacity=".55" stroke="#94a3b8" stroke-width="3"/>' +
      '<path d="M18 96 L36 84 M18 120 L58 92" stroke="#ffffff" stroke-width="3" opacity=".8"/>' +
      '<path d="M46 80 V246" stroke="#94a3b8" stroke-width="3"/>' +
      '<path d="M30 246 h28 l-4 -26 h-20 Z" fill="#334155"/>' +
      '<path d="M44 220 Q26 196 20 204 M44 220 Q40 186 50 184 M44 220 Q62 194 70 200 M44 220 Q58 208 72 214" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      /* sağda duvar ekranı */
      '<rect x="514" y="92" width="80" height="54" rx="3" fill="#1e293b"/><rect x="518" y="96" width="72" height="46" fill="#e0f2fe"/>' +
      '<g fill="#0ea5e9"><rect x="526" y="122" width="10" height="14"/><rect x="540" y="114" width="10" height="22"/><rect x="554" y="106" width="10" height="30"/><rect x="568" y="100" width="10" height="36"/></g>' +
      '<path d="M552 146 V156 M540 156 H564" stroke="#1e293b" stroke-width="3"/>' +
      /* sağda konsol, su sürahisi ve bardaklar */
      '<rect x="514" y="200" width="82" height="8" fill="#475569"/><rect x="520" y="208" width="6" height="38" fill="#475569"/><rect x="584" y="208" width="6" height="38" fill="#475569"/>' +
      '<path d="M532 200 V178 Q532 172 538 172 H546 Q552 172 552 178 V200 Z" fill="#bae6fd" stroke="#0ea5e9" stroke-width="1.5"/><path d="M533 186 H551" stroke="#38bdf8" stroke-width="7" opacity=".6"/>' +
      '<path d="M562 200 l-2 -16 h12 l-2 16 Z" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.2"/><path d="M578 200 l-2 -16 h12 l-2 16 Z" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.2"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#94a3b8"/>' +
      '<rect x="140" y="252" width="320" height="40" rx="8" fill="#ffffff" opacity=".7"/><rect x="140" y="252" width="320" height="6" rx="3" fill="#cbd5e1"/>';
    /* Okul salonunda münazara: ortada önerge pankartı, solda LEHTE, sağda ALEYHTE kürsüsü, sağ üstte süre ekranı */
    BG.debate =
      '<rect width="600" height="300" fill="#fefce8"/>' +
      '<rect y="190" width="600" height="56" fill="#fef3c7"/>' +
      /* yan perdeler */
      '<path d="M0 0 H34 Q26 120 40 246 H0 Z" fill="#b91c1c"/><path d="M600 0 H566 Q574 120 560 246 H600 Z" fill="#b91c1c"/>' +
      /* önerge pankartı */
      '<rect x="180" y="93" width="240" height="34" rx="6" fill="#1e3a8a"/>' +
      '<text x="300" y="108" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#fde047">MÜNAZARA</text>' +
      '<text x="300" y="121" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#ffffff">Önerge: Ödevlerde yapay zekâ kullanılabilmeli.</text>' +
      /* sol kürsü: LEHTE */
      '<path d="M40 246 L46 176 H84 L90 246 Z" fill="#15803d"/><rect x="40" y="168" width="52" height="10" rx="2" fill="#166534"/>' +
      '<text x="65" y="206" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="800" fill="#ffffff">LEHTE</text>' +
      '<path d="M66 168 L72 150" stroke="#111827" stroke-width="2"/><circle cx="73" cy="148" r="3" fill="#111827"/>' +
      /* sağ kürsü: ALEYHTE */
      '<path d="M510 246 L516 176 H554 L560 246 Z" fill="#b91c1c"/><rect x="508" y="168" width="52" height="10" rx="2" fill="#991b1b"/>' +
      '<text x="535" y="206" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#ffffff">ALEYHTE</text>' +
      '<path d="M534 168 L528 150" stroke="#111827" stroke-width="2"/><circle cx="527" cy="148" r="3" fill="#111827"/>' +
      /* süre ekranı */
      '<rect x="508" y="98" width="52" height="30" rx="4" fill="#111827"/><text x="534" y="119" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="#4ade80">3:00</text>' +
      /* sol üstte zil */
      '<circle cx="66" cy="118" r="12" fill="#facc15"/><rect x="62" y="102" width="8" height="5" rx="1.5" fill="#a16207"/><circle cx="66" cy="131" r="3" fill="#a16207"/>' +
      /* zemin: sahne */
      '<rect y="246" width="600" height="54" fill="#92400e"/>' +
      '<path d="M0 252 H600 M0 268 H600 M0 284 H600" stroke="#78350f" stroke-width="2"/>';
    /* İki kuşak: ortada mesajlaşma ekranı, solda Nine'nin eski radyosu ve fotoğrafı, sağda Kerem'in kaykayı ve kulaklığı */
    BG.generations =
      '<rect width="600" height="300" fill="#fdf4ff"/>' +
      '<rect y="200" width="600" height="46" fill="#fae8ff"/>' +
      /* ortada büyük telefon ekranı */
      '<rect x="244" y="92" width="112" height="80" rx="10" fill="#1f2937"/><rect x="250" y="98" width="100" height="68" rx="6" fill="#f8fafc"/>' +
      '<rect x="256" y="104" width="52" height="15" rx="7" fill="#e5e7eb"/><text x="282" y="115" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#374151">slm nbr?</text>' +
      '<rect x="288" y="123" width="56" height="15" rx="7" fill="#3b82f6"/><text x="316" y="134" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#ffffff">aynen kanka</text>' +
      '<rect x="256" y="142" width="48" height="15" rx="7" fill="#e5e7eb"/><text x="280" y="153" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#374151">efsane!!</text>' +
      /* solda büfe, eski radyo ve çerçeveli fotoğraf */
      '<rect x="6" y="190" width="82" height="56" fill="#78350f"/><rect x="12" y="198" width="32" height="40" fill="#92400e"/><rect x="50" y="198" width="32" height="40" fill="#92400e"/>' +
      '<rect x="14" y="160" width="62" height="30" rx="5" fill="#b45309"/><rect x="18" y="165" width="30" height="20" rx="3" fill="#fde68a"/>' +
      '<g stroke="#92400e" stroke-width="1"><path d="M21 168 V182 M25 168 V182 M29 168 V182 M33 168 V182 M37 168 V182 M41 168 V182 M45 168 V182"/></g>' +
      '<circle cx="58" cy="172" r="4" fill="#fef3c7"/><circle cx="68" cy="172" r="4" fill="#fef3c7"/><rect x="54" y="180" width="18" height="3" fill="#fef3c7"/>' +
      '<rect x="22" y="104" width="50" height="40" fill="#a16207"/><rect x="26" y="108" width="42" height="32" fill="#e7e5e4"/>' +
      '<circle cx="40" cy="120" r="5" fill="#78716c"/><path d="M33 140 Q40 126 47 140 Z" fill="#78716c"/><circle cx="55" cy="122" r="5" fill="#a8a29e"/><path d="M48 140 Q55 128 62 140 Z" fill="#a8a29e"/>' +
      /* sağda kaykay ve kulaklık */
      '<rect x="548" y="150" width="16" height="92" rx="8" fill="#16a34a" transform="rotate(8 556 196)"/>' +
      '<circle cx="550" cy="156" r="4" fill="#111827"/><circle cx="563" cy="158" r="4" fill="#111827"/><circle cx="547" cy="234" r="4" fill="#111827"/><circle cx="560" cy="236" r="4" fill="#111827"/>' +
      '<path d="M528 124 C528 100 568 100 568 124" stroke="#ec4899" stroke-width="5" fill="none"/><rect x="522" y="118" width="11" height="16" rx="4" fill="#ec4899"/><rect x="563" y="118" width="11" height="16" rx="4" fill="#ec4899"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#a8a29e"/>' +
      '<rect x="150" y="256" width="300" height="34" rx="6" fill="#a21caf" opacity=".35"/>';
    /* Ortopedi polikliniği: ortada ışıklı panoda diz röntgeni, solda iskelet maketi ve lavabo, sağda muayene sedyesi */
    BG.clinic =
      '<rect width="600" height="300" fill="#f0fdfa"/>' +
      '<rect y="196" width="600" height="50" fill="#ccfbf1"/>' +
      /* ışıklı pano ve diz röntgeni */
      '<rect x="252" y="92" width="96" height="78" rx="4" fill="#475569"/><rect x="257" y="97" width="86" height="68" fill="#0f172a"/>' +
      '<g fill="#e2e8f0" opacity=".9">' +
      '<path d="M290 99 Q300 96 310 99 L308 124 Q300 130 292 124 Z"/>' +
      '<path d="M291 138 Q300 132 309 138 L307 163 H293 Z"/>' +
      '<ellipse cx="300" cy="131" rx="7" ry="4"/>' +
      '<path d="M313 140 L318 140 L317 163 H314 Z" opacity=".7"/>' +
      '</g>' +
      '<circle cx="318" cy="128" r="9" fill="none" stroke="#f87171" stroke-width="2"/>' +
      /* solda iskelet maketi */
      '<path d="M30 236 V150" stroke="#94a3b8" stroke-width="3"/><rect x="18" y="236" width="24" height="6" fill="#64748b"/>' +
      '<g stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round">' +
      '<circle cx="30" cy="112" r="9" fill="#e2e8f0"/><path d="M30 121 V170 M22 132 H38 M22 140 H38 M22 148 H38 M30 128 L16 158 M30 128 L44 158 M30 170 L22 210 M30 170 L38 210"/>' +
      '</g>' +
      '<g fill="#1e293b"><circle cx="27" cy="111" r="1.6"/><circle cx="33" cy="111" r="1.6"/></g>' +
      /* lavabo */
      '<rect x="56" y="176" width="34" height="8" rx="2" fill="#e2e8f0"/><rect x="62" y="184" width="22" height="12" fill="#cbd5e1"/><path d="M73 176 V166 H80" stroke="#94a3b8" stroke-width="3" fill="none"/>' +
      /* sağda muayene sedyesi */
      '<rect x="514" y="186" width="84" height="14" rx="3" fill="#0d9488"/><rect x="514" y="176" width="22" height="12" rx="4" fill="#5eead4"/>' +
      '<rect x="520" y="200" width="5" height="46" fill="#64748b"/><rect x="588" y="200" width="5" height="46" fill="#64748b"/>' +
      '<rect x="514" y="184" width="84" height="4" fill="#f8fafc"/>' +
      /* duvarda “Ortopedi” tabelası */
      '<rect x="520" y="104" width="72" height="22" rx="4" fill="#0f766e"/><text x="556" y="119" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#ffffff">Ortopedi</text>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#cbd5e1"/>' +
      '<path d="M0 262 H600 M0 280 H600" stroke="#94a3b8" stroke-width="1.5"/>';
    /* Deprem hazırlığı: ortada “ÇÖK · KAPAN · TUTUN” afişi, solda duvara sabitlenmiş kitaplık, sağda deprem çantası */
    BG.quakeprep =
      '<rect width="600" height="300" fill="#fff7ed"/>' +
      '<rect y="200" width="600" height="46" fill="#ffedd5"/>' +
      /* afiş */
      '<rect x="216" y="92" width="168" height="74" rx="6" fill="#ffffff" stroke="#ea580c" stroke-width="3"/>' +
      '<g font-family="sans-serif" font-weight="800" text-anchor="middle" fill="#c2410c" font-size="10"><text x="244" y="156">ÇÖK</text><text x="300" y="156">KAPAN</text><text x="356" y="156">TUTUN</text></g>' +
      /* 1: çömelmiş kişi */
      '<g fill="#334155"><circle cx="244" cy="110" r="5"/><path d="M236 138 Q236 118 246 117 Q254 120 252 132 L254 140 H236 Z"/></g>' +
      /* 2: başını koruyan kişi */
      '<g fill="#334155"><circle cx="300" cy="118" r="5"/><path d="M290 140 Q290 124 300 124 Q310 124 310 140 Z"/><path d="M293 116 Q300 106 307 116" stroke="#334155" stroke-width="3" fill="none"/></g>' +
      /* 3: masa altında tutunan kişi */
      '<rect x="338" y="112" width="36" height="4" fill="#92400e"/><path d="M341 116 V140 M371 116 V140" stroke="#92400e" stroke-width="3"/>' +
      '<g fill="#334155"><circle cx="352" cy="124" r="4.5"/><path d="M346 140 Q346 129 354 129 Q361 131 360 140 Z"/><path d="M357 130 L370 120" stroke="#334155" stroke-width="2.5"/></g>' +
      /* solda duvara sabitlenmiş kitaplık */
      '<rect x="10" y="100" width="70" height="146" fill="#a16207"/>' +
      '<g fill="#fef3c7"><rect x="16" y="106" width="58" height="40"/><rect x="16" y="152" width="58" height="40"/><rect x="16" y="198" width="58" height="42"/></g>' +
      '<g>' + (function () { var t = "", c = ["#dc2626", "#2563eb", "#16a34a", "#7c3aed", "#f59e0b"]; [108, 154].forEach(function (y) { for (var i = 0; i < 5; i++) t += '<rect x="' + (18 + i * 11) + '" y="' + (y + 6) + '" width="9" height="32" fill="' + c[i] + '"/>'; }); return t; })() + '</g>' +
      '<path d="M80 104 H90 V116" stroke="#475569" stroke-width="3" fill="none"/><path d="M80 150 H90 V162" stroke="#475569" stroke-width="3" fill="none"/>' +
      '<circle cx="90" cy="118" r="2" fill="#475569"/><circle cx="90" cy="164" r="2" fill="#475569"/>' +
      /* sağda deprem çantası, su şişeleri, el feneri, düdük */
      '<rect x="522" y="170" width="52" height="68" rx="10" fill="#ea580c"/><rect x="530" y="196" width="36" height="24" rx="4" fill="#c2410c"/>' +
      '<path d="M532 172 Q548 152 564 172" stroke="#9a3412" stroke-width="4" fill="none"/>' +
      '<rect x="536" y="182" width="24" height="5" rx="2" fill="#fde68a"/>' +
      '<g fill="#7dd3fc" stroke="#0284c7" stroke-width="1"><rect x="578" y="206" width="10" height="32" rx="3"/><rect x="590" y="210" width="8" height="28" rx="3"/></g>' +
      '<rect x="508" y="230" width="20" height="8" rx="2" fill="#1f2937"/><path d="M528 229 l6 -3 v14 l-6 -3 Z" fill="#facc15"/>' +
      '<path d="M548 110 h16 a5 5 0 0 1 0 10 h-16 Z" fill="#f59e0b"/><circle cx="551" cy="115" r="2" fill="#78350f"/><path d="M548 115 Q536 115 532 128" stroke="#9a3412" stroke-width="1.5" fill="none"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#a8a29e"/>' +
      '<rect x="160" y="256" width="280" height="34" rx="6" fill="#ea580c" opacity=".3"/>';
    /* Ada vapuru: güverte korkuluğu, ufukta adalar, martılar, solda can simidi, sağda çay bardakları */
    BG.ferry =
      '<defs><linearGradient id="ferrySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs>' +
      '<rect width="600" height="300" fill="url(#ferrySky)"/>' +
      /* deniz */
      '<rect y="150" width="600" height="96" fill="#0ea5e9"/>' +
      '<path d="M0 170 Q30 165 60 170 T120 170 T180 170 T240 170 T300 170 T360 170 T420 170 T480 170 T540 170 T600 170" stroke="#7dd3fc" stroke-width="2" fill="none"/>' +
      '<path d="M0 196 Q40 190 80 196 T160 196 T240 196 T320 196 T400 196 T480 196 T560 196 T640 196" stroke="#7dd3fc" stroke-width="2" fill="none"/>' +
      /* ufukta adalar */
      '<path d="M96 150 Q130 126 170 138 Q200 120 236 150 Z" fill="#4d7c0f"/>' +
      '<path d="M380 150 Q410 132 440 140 Q470 118 512 150 Z" fill="#3f6212"/>' +
      '<g fill="#f8fafc"><rect x="150" y="138" width="6" height="8"/><rect x="160" y="140" width="5" height="7"/><rect x="452" y="134" width="6" height="9"/><rect x="462" y="137" width="5" height="7"/></g>' +
      /* martılar (ortada, kafaların üstünde) */
      '<g stroke="#334155" stroke-width="2.2" fill="none" stroke-linecap="round">' +
      '<path d="M266 104 Q273 96 280 104 Q287 96 294 104"/>' +
      '<path d="M308 116 Q313 110 318 116 Q323 110 328 116"/>' +
      '<path d="M240 120 Q244 115 248 120 Q252 115 256 120"/>' +
      '</g>' +
      /* güverte korkuluğu */
      '<rect y="214" width="600" height="6" fill="#f8fafc"/>' +
      '<g fill="#f8fafc">' + (function () { var s = ""; for (var x = 10; x < 600; x += 40) s += '<rect x="' + x + '" y="214" width="4" height="32"/>'; return s; })() + '</g>' +
      '<rect y="230" width="600" height="3" fill="#e2e8f0"/>' +
      /* solda can simidi */
      '<circle cx="44" cy="186" r="22" fill="none" stroke="#ef4444" stroke-width="10"/>' +
      '<circle cx="44" cy="186" r="22" fill="none" stroke="#f8fafc" stroke-width="10" stroke-dasharray="17.3 17.3"/>' +
      '<path d="M44 150 V164" stroke="#64748b" stroke-width="2"/>' +
      /* sağda bank ve çay bardakları */
      '<rect x="520" y="200" width="76" height="8" rx="2" fill="#a16207"/>' +
      '<rect x="526" y="208" width="5" height="38" fill="#78350f"/><rect x="586" y="208" width="5" height="38" fill="#78350f"/>' +
      '<g fill="#fde68a" stroke="#b45309" stroke-width="1"><path d="M534 186 h8 l-1 14 h-6 Z"/><path d="M552 186 h8 l-1 14 h-6 Z"/></g>' +
      '<g fill="#b45309"><rect x="535" y="192" width="6" height="7"/><rect x="553" y="192" width="6" height="7"/></g>' +
      '<circle cx="580" cy="196" r="9" fill="none" stroke="#c2410c" stroke-width="4"/>' +
      /* güverte zemini */
      '<rect y="246" width="600" height="54" fill="#d6d3d1"/>' +
      '<path d="M0 262 H600 M0 280 H600" stroke="#a8a29e" stroke-width="1.5"/>';
    /* Okul salonu, 21 Mart Dünya Şiir Günü: ortada pankart, solda mikrofon, sağda şiir panosu, kenarlarda perde */
    BG.poetry =
      '<rect width="600" height="300" fill="#ede9fe"/>' +
      '<rect y="200" width="600" height="46" fill="#ddd6fe"/>' +
      /* perdeler */
      '<path d="M0 0 H34 Q26 120 40 246 H0 Z" fill="#7c3aed"/><path d="M600 0 H566 Q574 120 560 246 H600 Z" fill="#7c3aed"/>' +
      '<rect width="600" height="16" fill="#6d28d9"/>' +
      /* pankart */
      '<rect x="196" y="92" width="208" height="36" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>' +
      '<text x="300" y="108" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#6d28d9">21 MART</text>' +
      '<text x="300" y="122" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#4c1d95">DÜNYA ŞİİR GÜNÜ</text>' +
      '<path d="M206 92 L200 80 M394 92 L400 80" stroke="#a78bfa" stroke-width="2"/>' +
      /* solda mikrofon */
      '<path d="M66 246 V172" stroke="#334155" stroke-width="4"/><path d="M52 246 H80" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M66 176 L80 160" stroke="#334155" stroke-width="3"/><rect x="76" y="146" width="10" height="18" rx="5" fill="#1f2937" transform="rotate(40 81 155)"/>' +
      /* sağda şiir panosu */
      '<rect x="506" y="120" width="52" height="70" fill="#fef3c7" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M520 190 L512 246 M544 190 L552 246" stroke="#a16207" stroke-width="3"/>' +
      '<g stroke="#a78bfa" stroke-width="2"><path d="M514 134 H550 M514 142 H544 M514 150 H548 M514 158 H540"/><path d="M514 170 H550 M514 178 H542"/></g>' +
      /* uçuşan notalar / tüy kalem */
      '<path d="M128 64 Q150 40 168 30 Q160 56 132 70 Z" fill="#c4b5fd"/><path d="M130 70 L122 82" stroke="#7c3aed" stroke-width="2"/>' +
      '<path d="M440 60 Q462 36 480 28 Q472 52 444 66 Z" fill="#c4b5fd"/><path d="M442 66 L434 78" stroke="#7c3aed" stroke-width="2"/>' +
      /* sahne zemini */
      '<rect y="246" width="600" height="54" fill="#a16207"/>' +
      '<path d="M0 262 H600 M0 280 H600" stroke="#854d0e" stroke-width="1.5"/>';
    /* Nine'nin evinde eski sandık: ortada 1928 alfabe afişi, solda açık sandık ve mektuplar, sağda sözlük rafı */
    BG.oldletters =
      '<rect width="600" height="300" fill="#fef9ef"/>' +
      '<rect y="196" width="600" height="50" fill="#fdf0d5"/>' +
      '<path d="M0 60 H600" stroke="#e7d7b8" stroke-width="2"/>' +
      /* alfabe afişi */
      '<rect x="210" y="90" width="180" height="40" rx="4" fill="#fffdf7" stroke="#92400e" stroke-width="2.5"/>' +
      '<text x="300" y="106" text-anchor="middle" font-family="serif" font-size="12" font-weight="700" fill="#7c2d12" letter-spacing="2">A B C Ç D E F G Ğ</text>' +
      '<text x="300" y="123" text-anchor="middle" font-family="serif" font-size="10" fill="#92400e">Yeni Türk Harfleri · 1928</text>' +
      /* solda açık sandık */
      '<rect x="8" y="196" width="78" height="50" rx="4" fill="#92400e"/><rect x="8" y="206" width="78" height="5" fill="#b45309"/><rect x="8" y="230" width="78" height="5" fill="#b45309"/>' +
      '<path d="M8 196 L18 150 H96 L86 196 Z" fill="#a16207"/><path d="M14 190 L22 156 H90" stroke="#78350f" stroke-width="2" fill="none"/>' +
      '<rect x="40" y="192" width="14" height="10" rx="2" fill="#facc15"/>' +
      /* mektuplar */
      '<g transform="rotate(-12 40 186)"><rect x="22" y="176" width="34" height="22" fill="#fef3c7" stroke="#d6b77a"/><path d="M26 182 q4 -3 8 0 t8 0 t8 0 M26 188 q4 -3 8 0 t8 0 M26 194 q4 -3 8 0 t8 0 t8 0" stroke="#57534e" stroke-width="1" fill="none"/></g>' +
      '<rect x="56" y="180" width="30" height="20" fill="#fef3c7" stroke="#d6b77a" transform="rotate(8 70 190)"/>' +
      /* sağda sözlük rafı */
      '<rect x="512" y="118" width="80" height="6" fill="#78350f"/><rect x="512" y="176" width="80" height="6" fill="#78350f"/>' +
      '<g>' + (function () { var s = "", c = ["#7f1d1d", "#1e3a8a", "#14532d", "#78350f", "#581c87", "#0f766e"]; for (var i = 0; i < 6; i++) s += '<rect x="' + (516 + i * 12) + '" y="' + (128 + (i % 2) * 4) + '" width="10" height="' + (48 - (i % 2) * 4) + '" fill="' + c[i] + '"/>'; return s; })() + '</g>' +
      '<text x="552" y="112" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#78350f">SÖZLÜK</text>' +
      '<g>' + (function () { var s = "", c = ["#b45309", "#334155", "#9f1239", "#4d7c0f"]; for (var i = 0; i < 4; i++) s += '<rect x="' + (518 + i * 16) + '" y="' + (184 + i % 2 * 3) + '" width="13" height="' + (36 - i % 2 * 3) + '" fill="' + c[i] + '" transform="rotate(' + (i === 3 ? 12 : 0) + ' ' + (524 + i * 16) + ' 220)"/>'; return s; })() + '</g>' +
      '<rect x="512" y="220" width="80" height="26" fill="#a16207"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#d6b77a"/>' +
      '<path d="M0 262 H600 M0 280 H600" stroke="#b9975b" stroke-width="1.5"/>';
    /* Semt pazarı: çizgili tente, ortada fiyat tabelası, solda domates kasası, sağda terazi ve limonlar */
    BG.pazar =
      '<rect width="600" height="300" fill="#f0f9ff"/>' +
      /* tente */
      '<g>' + (function () { var s = ""; for (var i = 0; i < 15; i++) s += '<rect x="' + (i * 40) + '" y="0" width="40" height="70" fill="' + (i % 2 ? "#fef2f2" : "#dc2626") + '"/>'; return s; })() + '</g>' +
      '<path d="M0 70 ' + (function () { var s = ""; for (var i = 0; i < 15; i++) s += 'Q' + (i * 40 + 20) + ' 86 ' + (i * 40 + 40) + ' 70 '; return s; })() + 'Z" fill="#b91c1c"/>' +
      '<path d="M6 70 V246 M594 70 V246" stroke="#78716c" stroke-width="5"/>' +
      /* ortada fiyat tabelası */
      '<rect x="232" y="94" width="136" height="32" rx="4" fill="#1f2937"/>' +
      '<text x="300" y="108" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#fde68a">Domates 45 ₺ / kg</text>' +
      '<text x="300" y="121" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#e5e7eb">geçen yıl: 30 ₺ (+%50)</text>' +
      /* tezgâh */
      '<rect x="0" y="196" width="600" height="50" fill="#a16207"/><rect x="0" y="196" width="600" height="6" fill="#ca8a04"/>' +
      /* solda domates kasası */
      '<rect x="14" y="166" width="70" height="32" fill="#d97706"/><path d="M14 176 H84 M14 186 H84" stroke="#b45309" stroke-width="2"/>' +
      '<g fill="#ef4444">' + (function () { var s = ""; for (var i = 0; i < 6; i++) s += '<circle cx="' + (22 + i * 11) + '" cy="' + (162 + (i % 2) * 3) + '" r="7"/>'; for (var j = 0; j < 4; j++) s += '<circle cx="' + (28 + j * 12) + '" cy="152" r="6.5"/>'; return s; })() + '</g>' +
      '<g fill="#15803d">' + (function () { var s = ""; for (var i = 0; i < 6; i++) s += '<rect x="' + (21 + i * 11) + '" y="' + (154 + (i % 2) * 3) + '" width="3" height="3"/>'; return s; })() + '</g>' +
      '<rect x="28" y="128" width="40" height="18" rx="2" fill="#ffffff" stroke="#9ca3af"/><text x="48" y="141" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#b91c1c">45 ₺</text>' +
      /* sağda terazi ve limonlar */
      '<rect x="520" y="178" width="56" height="18" rx="3" fill="#e5e7eb" stroke="#6b7280"/><rect x="530" y="168" width="36" height="10" rx="2" fill="#9ca3af"/>' +
      '<rect x="534" y="183" width="28" height="8" fill="#064e3b"/><text x="548" y="190" text-anchor="middle" font-family="monospace" font-size="7" fill="#6ee7b7">1,250</text>' +
      '<g fill="#facc15">' + (function () { var s = ""; for (var i = 0; i < 4; i++) s += '<ellipse cx="' + (528 + i * 13) + '" cy="160" rx="7" ry="5.5"/>'; return s; })() + '</g>' +
      '<rect x="530" y="128" width="40" height="18" rx="2" fill="#ffffff" stroke="#9ca3af"/><text x="550" y="141" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#b91c1c">60 ₺</text>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#d6d3d1"/>' +
      '<path d="M0 262 H600 M0 280 H600" stroke="#a8a29e" stroke-width="1.5"/>';
    /* Sinema fuayesi: ortada "Lodos Dinince" pankartı, solda patlamış mısır makinesi, sağda yıldızlı afiş */
    BG.cinemalobby =
      '<rect width="600" height="300" fill="#1e1b4b"/>' +
      '<rect y="196" width="600" height="50" fill="#312e81"/>' +
      /* tavan ışıkları */
      '<g fill="#fde68a" opacity=".85">' + (function () { var s = ""; for (var i = 0; i < 8; i++) s += '<circle cx="' + (40 + i * 74) + '" cy="16" r="5"/>'; return s; })() + '</g>' +
      /* ortada pankart */
      '<rect x="200" y="90" width="200" height="38" rx="4" fill="#0f172a" stroke="#facc15" stroke-width="3"/>' +
      '<g fill="#facc15">' + (function () { var s = ""; for (var i = 0; i < 11; i++) s += '<circle cx="' + (208 + i * 18.4) + '" cy="94" r="1.8"/><circle cx="' + (208 + i * 18.4) + '" cy="124" r="1.8"/>'; return s; })() + '</g>' +
      '<text x="300" y="110" text-anchor="middle" font-family="serif" font-size="14" font-weight="700" fill="#f8fafc" letter-spacing="1">LODOS DİNİNCE</text>' +
      '<text x="300" y="121" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#fde68a">Şimdi vizyonda</text>' +
      /* solda patlamış mısır makinesi */
      '<rect x="14" y="196" width="64" height="50" fill="#b91c1c"/><rect x="14" y="196" width="64" height="6" fill="#fca5a5"/>' +
      '<rect x="18" y="132" width="56" height="64" fill="#fef3c7" opacity=".35" stroke="#fca5a5" stroke-width="3"/>' +
      '<rect x="14" y="122" width="64" height="12" rx="3" fill="#dc2626"/><text x="46" y="131" text-anchor="middle" font-family="sans-serif" font-size="7" font-weight="700" fill="#ffffff">MISIR</text>' +
      '<g fill="#fffbeb">' + (function () { var s = ""; for (var i = 0; i < 16; i++) s += '<circle cx="' + (24 + (i * 13) % 46) + '" cy="' + (190 - Math.floor(i / 4) * 7) + '" r="4"/>'; return s; })() + '</g>' +
      /* sağda afiş */
      '<rect x="514" y="110" width="68" height="96" fill="#0ea5e9" stroke="#e5e7eb" stroke-width="4"/>' +
      '<path d="M514 180 Q548 160 582 180 V206 H514 Z" fill="#0369a1"/>' +
      '<path d="M528 170 h22 l-4 8 h-16 Z" fill="#f8fafc"/><rect x="536" y="160" width="3" height="10" fill="#f8fafc"/>' +
      '<g fill="#facc15">' + (function () { var s = ""; for (var i = 0; i < 5; i++) { var x = 524 + i * 12; s += '<path d="M' + x + ' 120 l2.4 5 5.4 .6 -4 3.6 1.2 5.3 -5 -2.8 -5 2.8 1.2 -5.3 -4 -3.6 5.4 -.6 Z" opacity="' + (i < 4 ? 1 : .35) + '"/>'; } return s; })() + '</g>' +
      '<text x="548" y="150" text-anchor="middle" font-family="serif" font-size="9" font-weight="700" fill="#f8fafc">LODOS</text>' +
      '<rect x="545" y="206" width="6" height="40" fill="#9ca3af"/>' +
      /* halı */
      '<rect y="246" width="600" height="54" fill="#7f1d1d"/>' +
      '<path d="M0 262 H600 M0 280 H600" stroke="#991b1b" stroke-width="1.5"/>';
    /* Yardımlaş "Yeni Gelenler" atölyesi: dünya haritası, çok dilli pankart, solda bitki, sağda terlik dolabı */
    BG.newcomers =
      '<rect width="600" height="300" fill="#fef9ec"/>' +
      '<rect y="196" width="600" height="50" fill="#f3e3c3"/>' +
      /* pankart */
      '<rect x="150" y="6" width="300" height="20" rx="4" fill="#0d9488"/>' +
      '<text x="300" y="20" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#ffffff">Hoş geldiniz · Welcome · Bienvenue · Willkommen</text>' +
      /* dünya haritası */
      '<rect x="205" y="92" width="190" height="96" rx="4" fill="#bae6fd" stroke="#a16207" stroke-width="4"/>' +
      '<g fill="#86c98b">' +
      '<path d="M222 104 q14 -6 30 2 q6 10 -4 18 q-6 4 -4 12 q-8 6 -14 -2 q-10 -8 -12 -18 Z"/>' +
      '<path d="M248 142 q10 2 10 14 q-2 14 -8 22 q-6 -6 -6 -18 q0 -12 4 -18 Z"/>' +
      '<path d="M290 104 q12 -4 18 2 q-2 8 -10 10 q-8 0 -8 -12 Z"/>' +
      '<path d="M292 122 q14 -2 20 8 q2 16 -8 30 q-10 -4 -12 -20 q-2 -12 0 -18 Z"/>' +
      '<path d="M312 100 q30 -6 54 4 q8 10 -4 18 q-12 4 -20 14 q-10 -2 -14 -10 q-14 -6 -16 -26 Z"/>' +
      '<path d="M350 154 q14 -4 22 4 q0 10 -12 12 q-10 -4 -10 -16 Z"/>' +
      '</g>' +
      /* raptiyeler ve ipler (Londra, Paris, İstanbul) */
      '<path d="M296 108 L318 114 M300 112 L318 114" stroke="#dc2626" stroke-width="1.2" fill="none"/>' +
      '<circle cx="296" cy="108" r="3" fill="#2563eb"/><circle cx="300" cy="113" r="3" fill="#7c3aed"/><circle cx="318" cy="114" r="3.5" fill="#dc2626"/>' +
      /* solda bitki */
      '<rect x="22" y="206" width="44" height="40" rx="4" fill="#c2410c"/>' +
      '<g fill="#16a34a"><ellipse cx="44" cy="186" rx="10" ry="24"/><ellipse cx="30" cy="194" rx="8" ry="18" transform="rotate(-25 30 194)"/><ellipse cx="58" cy="194" rx="8" ry="18" transform="rotate(25 58 194)"/></g>' +
      /* sağda ayakkabılık ve terlikler */
      '<rect x="518" y="176" width="70" height="70" rx="3" fill="#a16207"/>' +
      '<rect x="522" y="182" width="62" height="26" fill="#854d0e"/><rect x="522" y="214" width="62" height="26" fill="#854d0e"/>' +
      '<g fill="#f472b6"><ellipse cx="535" cy="202" rx="9" ry="4"/><ellipse cx="553" cy="202" rx="9" ry="4"/></g>' +
      '<g fill="#60a5fa"><ellipse cx="535" cy="234" rx="9" ry="4"/><ellipse cx="553" cy="234" rx="9" ry="4"/><ellipse cx="572" cy="234" rx="8" ry="4"/></g>' +
      '<rect x="518" y="148" width="70" height="22" rx="3" fill="#ffffff" stroke="#a16207" stroke-width="2"/>' +
      '<text x="553" y="162" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#a16207">Terlikler</text>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#d6b98c"/>';
    /* Nine'nin terası, yaz akşamı: Boğaz ve köprü, ışık zinciri, "Tebrikler Tom" afişi, solda sardunyalar, sağda pasta ve çay */
    BG.terrace =
      '<rect width="600" height="300" fill="#312e81"/>' +
      '<rect y="120" width="600" height="60" fill="#4338ca"/>' +
      '<g fill="#fef3c7">' + (function () { var s = ""; var pts = [[60,40],[140,22],[230,48],[380,30],[470,52],[560,26],[300,14]]; for (var i = 0; i < pts.length; i++) s += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="1.4"/>'; return s; })() + '</g>' +
      /* deniz ve köprü */
      '<rect y="150" width="600" height="46" fill="#1e3a8a"/>' +
      '<path d="M0 158 Q150 152 300 158 T600 158" stroke="#60a5fa" stroke-width="1" fill="none" opacity=".6"/>' +
      '<path d="M90 150 Q300 110 510 150" stroke="#c7d2fe" stroke-width="2" fill="none"/>' +
      '<rect x="176" y="118" width="5" height="34" fill="#c7d2fe"/><rect x="419" y="118" width="5" height="34" fill="#c7d2fe"/>' +
      '<path d="M90 150 H510" stroke="#c7d2fe" stroke-width="3"/>' +
      '<g fill="#fde047">' + (function () { var s = ""; for (var i = 0; i < 14; i++) s += '<circle cx="' + (104 + i * 30) + '" cy="149" r="1.6"/>'; return s; })() + '</g>' +
      /* ışık zinciri */
      '<path d="M0 8 Q150 40 300 10 Q450 40 600 8" stroke="#1f2937" stroke-width="1.5" fill="none"/>' +
      '<g fill="#fde68a">' + (function () { var s = ""; for (var i = 0; i < 13; i++) { var x = 20 + i * 47; var y = 8 + 22 * Math.sin((x % 300) / 300 * Math.PI) + 4; s += '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="4"/>'; } return s; })() + '</g>' +
      /* afiş */
      '<path d="M200 96 L400 96" stroke="#78350f" stroke-width="1.5"/>' +
      '<g>' + (function () { var s = ""; var letters = "TEBRİKLER TOM"; var cols = ["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6"]; for (var i = 0; i < letters.length; i++) { var x = 206 + i * 15.2; if (letters[i] === " ") continue; s += '<path d="M' + x + ' 96 h13 l-6.5 22 Z" fill="' + cols[i % 5] + '"/><text x="' + (x + 6.5) + '" y="106" text-anchor="middle" font-family="sans-serif" font-size="7" font-weight="700" fill="#ffffff">' + letters[i] + '</text>'; } return s; })() + '</g>' +
      /* korkuluk */
      '<rect y="196" width="600" height="6" fill="#e5e7eb"/>' +
      '<g fill="#e5e7eb">' + (function () { var s = ""; for (var i = 0; i < 30; i++) s += '<rect x="' + (6 + i * 20) + '" y="202" width="4" height="44"/>'; return s; })() + '</g>' +
      /* solda sardunyalar */
      '<rect x="14" y="214" width="34" height="32" rx="3" fill="#c2410c"/><rect x="52" y="220" width="30" height="26" rx="3" fill="#c2410c"/>' +
      '<g fill="#15803d"><circle cx="24" cy="208" r="8"/><circle cx="38" cy="206" r="8"/><circle cx="60" cy="214" r="7"/><circle cx="74" cy="213" r="7"/></g>' +
      '<g fill="#ef4444"><circle cx="26" cy="198" r="5"/><circle cx="40" cy="196" r="5"/><circle cx="66" cy="205" r="5"/></g>' +
      /* sağda masa, pasta, çay */
      '<rect x="516" y="206" width="78" height="6" fill="#92400e"/><rect x="524" y="212" width="5" height="34" fill="#92400e"/><rect x="582" y="212" width="5" height="34" fill="#92400e"/>' +
      '<rect x="526" y="182" width="40" height="24" rx="3" fill="#fbcfe8"/><rect x="526" y="182" width="40" height="7" rx="3" fill="#f9a8d4"/>' +
      '<text x="546" y="201" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#9d174d">B2</text>' +
      '<rect x="545" y="172" width="2" height="10" fill="#60a5fa"/><ellipse cx="546" cy="170" rx="2" ry="3" fill="#fbbf24"/>' +
      '<path d="M574 192 h8 l-1.5 14 h-5 Z" fill="#fecaca" opacity=".8"/><path d="M575 196 h6 l-1 10 h-4 Z" fill="#b91c1c"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#a8a29e"/>' +
      '<path d="M0 266 H600 M0 284 H600" stroke="#78716c" stroke-width="1"/>';
  }
})();
