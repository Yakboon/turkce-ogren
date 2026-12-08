/* B1 dersleri için çizimler: yeni karakterler ve arka planlar */
(function () {
  "use strict";

  /* ---------- Yeni karakter: Nihat Bey (sahaf) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.nihat = {
      name: "Nihat Bey",
      color: "#78350f",
      bg: "#fef3c7",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "short", hairColor: "#d1d5db", outfit: "#92400e",
        parts: [
          '<path d="M42 70 L50 82 L58 70 Z" fill="#fef3c7"/>',
          '<path d="M36 74 L44 100 M64 74 L56 100" stroke="#78350f" stroke-width="4"/>',
          '<circle cx="50" cy="88" r="1.8" fill="#fde68a"/><circle cx="50" cy="95" r="1.8" fill="#fde68a"/>'
        ],
        face: ["glasses", "mustache"]
      })
    };
  }

  /* ---------- Yeni karakter: Gül Hanım (kayıp eşya görevlisi) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.gul = {
      name: "Gül Hanım",
      color: "#0e7490",
      bg: "#cffafe",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "curly", hairColor: "#292524", outfit: "#155e75",
        parts: [
          '<path d="M42 70 L50 80 L58 70" stroke="#ffffff" stroke-width="2.5" fill="none"/>',
          '<rect x="57" y="80" width="13" height="8" rx="1.5" fill="#fbbf24"/><rect x="59" y="83" width="9" height="2" fill="#155e75"/>'
        ]
      })
    };
  }

  /* ---------- Yeni karakter: Zeynep (Tom'un iş arkadaşı) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.zeynep = {
      name: "Zeynep",
      color: "#be185d",
      bg: "#fce7f3",
      person: window.PERSON_ART.draw({
        skin: "pale", hair: "long", hairColor: "#1f1b16", outfit: "#be185d",
        parts: [
          '<path d="M42 70 L50 84 L58 70" stroke="#3b82f6" stroke-width="2" fill="none"/>',
          '<rect x="45" y="84" width="10" height="13" rx="1.5" fill="#ffffff" stroke="#3b82f6" stroke-width="1.2"/><rect x="47" y="87" width="6" height="2" fill="#3b82f6"/>'
        ]
      })
    };
  }

  /* ---------- Yeni karakter: Kemal Bey (müze rehberi) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.kemal = {
      name: "Rehber Kemal Bey",
      color: "#166534",
      bg: "#dcfce7",
      person: window.PERSON_ART.draw({
        skin: "brown", hair: "short", hairColor: "#6b7280", outfit: "#166534",
        parts: [
          '<path d="M42 70 L50 82 L58 70 Z" fill="#f0fdf4"/>',
          '<rect x="27" y="80" width="12" height="9" rx="1.5" fill="#fbbf24"/><rect x="29" y="83" width="8" height="2" fill="#166534"/>',
          '<path d="M76 100 L76 62" stroke="#78350f" stroke-width="2.5"/><path d="M76 62 L92 67 L76 73 Z" fill="#dc2626"/>'
        ],
        face: ["beard"]
      })
    };
  }

  /* ---------- Yeni karakter: Rıza Bey (apartman yöneticisi) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.riza = {
      name: "Rıza Bey",
      color: "#9a3412",
      bg: "#ffedd5",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "short", hairColor: "#9ca3af", outfit: "#78716c",
        parts: [
          '<path d="M42 70 L50 82 L58 70 Z" fill="#f5f5f4"/>',
          '<path d="M36 74 L44 100 M64 74 L56 100" stroke="#57534e" stroke-width="4"/>',
          '<rect x="58" y="78" width="17" height="21" rx="2" fill="#a16207"/><rect x="60" y="82" width="13" height="15" fill="#ffffff"/>',
          '<path d="M62 86 L71 86 M62 90 L71 90 M62 94 L68 94" stroke="#94a3b8" stroke-width="1.3"/>'
        ],
        face: ["glasses", "mustache"]
      })
    };
  }

  /* ---------- Yeni karakter: Orhan Bey (sihirbaz, yeni komşu) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.orhan = {
      name: "Sihirbaz Orhan Bey",
      color: "#6d28d9",
      bg: "#ede9fe",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "short", hairColor: "#1f1b16", outfit: "#111827",
        parts: [
          /* pelerinin kırmızı yakası */
          '<path d="M36 70 L44 70 L50 84 Z M64 70 L56 70 L50 84 Z" fill="#b91c1c"/>',
          /* silindir şapka */
          '<ellipse cx="50" cy="24" rx="23" ry="4.5" fill="#111827"/>',
          '<rect x="38" y="2" width="24" height="22" rx="2" fill="#111827"/>',
          '<rect x="38" y="16" width="24" height="4" fill="#7c3aed"/>',
          /* elinde beyaz tavşan */
          '<ellipse cx="74" cy="62" rx="3" ry="9" fill="#ffffff" stroke="#d1d5db" stroke-width="1"/>',
          '<ellipse cx="82" cy="62" rx="3" ry="9" fill="#ffffff" stroke="#d1d5db" stroke-width="1"/>',
          '<circle cx="78" cy="76" r="9" fill="#ffffff" stroke="#d1d5db" stroke-width="1"/>',
          '<circle cx="75" cy="75" r="1.3" fill="#111827"/><circle cx="81" cy="75" r="1.3" fill="#111827"/><circle cx="78" cy="78.5" r="1.3" fill="#f472b6"/>'
        ],
        face: ["mustache"]
      })
    };
  }

  /* ---------- Yeni karakter: Sevda Hanım (Göç İdaresi memuru) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.sevda = {
      name: "Memur Sevda Hanım",
      color: "#334155",
      bg: "#e2e8f0",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "bun", hairColor: "#57534e", outfit: "#475569",
        parts: [
          /* beyaz gömlek yakası */
          '<path d="M42 70 L50 80 L58 70 L54 70 L50 76 L46 70 Z" fill="#ffffff"/>',
          /* boynunda kimlik kartı */
          '<path d="M42 71 L48 88 M58 71 L52 88" stroke="#dc2626" stroke-width="1.5"/>',
          '<rect x="44" y="87" width="12" height="15" rx="1.5" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/><rect x="46.5" y="89.5" width="7" height="5" fill="#93c5fd"/><rect x="46.5" y="96.5" width="7" height="1.5" fill="#64748b"/>',
          /* elinde damga */
          '<rect x="72" y="80" width="10" height="5" rx="1" fill="#1e293b"/><rect x="75" y="70" width="4" height="10" fill="#b45309"/><circle cx="77" cy="69" r="3.5" fill="#b45309"/>'
        ],
        face: ["glasses"]
      })
    };
  }

  /* ---------- Yeni karakter: Nasreddin Hoca (büyük beyaz kavuk, sakal, yeşil cübbe) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.hoca = {
      name: "Nasreddin Hoca",
      color: "#15803d",
      bg: "#dcfce7",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "none", hairColor: "#e5e7eb", outfit: "#15803d",
        parts: [
          /* cübbenin açık renk iç kısmı ve kuşak */
          '<path d="M44 70 L50 104 L56 70 Z" fill="#fef3c7"/>',
          '<rect x="30" y="92" width="40" height="6" fill="#a16207"/>',
          /* büyük kavuk */
          '<ellipse cx="50" cy="20" rx="27" ry="15" fill="#ffffff" stroke="#d1d5db" stroke-width="1.5"/>',
          '<path d="M25 22 C38 30 62 30 75 22 M27 15 C40 22 60 22 73 15" stroke="#e5e7eb" stroke-width="2" fill="none"/>',
          '<ellipse cx="50" cy="7" rx="9" ry="5" fill="#16a34a"/>',
          /* uzun beyaz sakal */
          '<path d="M32 50 C32 78 44 86 50 88 C56 86 68 78 68 50 C64 62 58 64.5 50 64.5 C42 64.5 36 62 32 50 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>',
          '<path d="M44 59 C47 61 53 61 56 59" stroke="#cbd5e1" stroke-width="1.5" fill="none"/>'
        ]
      })
    };
  }

  /* ---------- Yeni karakter: Kerem (Fatma Nine'nin 16 yaşındaki torunu) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.kerem = {
      name: "Kerem",
      color: "#0369a1",
      bg: "#e0f2fe",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "curly", hairColor: "#3b2418", outfit: "#0ea5e9",
        parts: [
          /* kapüşonlu sweatshirt ipleri */
          '<path d="M45 74 L44 88 M55 74 L56 88" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round"/>',
          /* boynunda kulaklık */
          '<path d="M37 70 C37 80 63 80 63 70" stroke="#111827" stroke-width="3" fill="none"/>',
          '<circle cx="37" cy="71" r="4.5" fill="#111827"/><circle cx="63" cy="71" r="4.5" fill="#111827"/>',
          /* elinde telefon */
          '<rect x="71" y="72" width="11" height="18" rx="2" fill="#111827"/><rect x="72.5" y="74" width="8" height="13" rx="1" fill="#38bdf8"/>'
        ]
      })
    };
  }

  /* ---------- Yeni arka plan: sahaf dükkânı ---------- */
  var BG = window.CHARACTER_ART && window.CHARACTER_ART.backgrounds;
  if (BG) {
    var colors = ["#b91c1c", "#1d4ed8", "#15803d", "#a16207", "#7c3aed", "#0f766e", "#be185d", "#475569"];
    function shelf(x, w) {
      var out = '<rect x="' + x + '" y="88" width="' + w + '" height="160" fill="#92400e"/>';
      [100, 152, 204].forEach(function (y, row) {
        out += '<rect x="' + (x + 4) + '" y="' + y + '" width="' + (w - 8) + '" height="44" fill="#78350f"/>';
        var bx = x + 7, i = row * 3;
        while (bx < x + w - 12) {
          var bw = 6 + ((i * 7) % 5), bh = 30 + ((i * 11) % 12);
          out += '<rect x="' + bx + '" y="' + (y + 44 - bh) + '" width="' + bw + '" height="' + bh + '" rx="1" fill="' + colors[i % colors.length] + '"/>';
          bx += bw + 1; i++;
        }
      });
      return out;
    }
    BG.bookshop =
      '<rect width="600" height="300" fill="#fdf6e3"/>' +
      shelf(6, 84) + shelf(510, 84) +
      '<rect y="248" width="600" height="52" fill="#d6b48c"/>' +
      /* tezgâhta üst üste kitaplar */
      '<rect x="270" y="236" width="44" height="7" rx="1" fill="#1d4ed8"/><rect x="274" y="229" width="38" height="7" rx="1" fill="#b91c1c"/><rect x="278" y="222" width="32" height="7" rx="1" fill="#15803d"/>';

    /* Kayıp eşya bürosu: rafta şemsiye, çanta, şapka; tabela */
    BG.lostoffice =
      '<rect width="600" height="300" fill="#ecfeff"/>' +
      /* sol raf: şemsiyeler ve çantalar */
      '<rect x="8" y="96" width="82" height="150" fill="#cbd5e1"/>' +
      '<rect x="8" y="150" width="82" height="5" fill="#64748b"/><rect x="8" y="200" width="82" height="5" fill="#64748b"/>' +
      '<path d="M18 148 L18 112 M18 112 C18 104 30 104 30 112" stroke="#be123c" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M40 148 L40 116 M40 116 C40 108 52 108 52 116" stroke="#1d4ed8" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<rect x="60" y="124" width="24" height="24" rx="4" fill="#2563eb"/><path d="M64 124 C64 116 80 116 80 124" stroke="#1e3a8a" stroke-width="3" fill="none"/>' +
      '<rect x="16" y="174" width="30" height="24" rx="3" fill="#92400e"/><rect x="28" y="170" width="6" height="5" fill="#78350f"/>' +
      '<ellipse cx="68" cy="194" rx="16" ry="5" fill="#15803d"/><path d="M57 194 C57 180 79 180 79 194 Z" fill="#16a34a"/>' +
      '<rect x="18" y="222" width="20" height="26" rx="3" fill="#111827"/><rect x="48" y="226" width="34" height="22" rx="4" fill="#f59e0b"/>' +
      /* sağda tabela ve kutular */
      '<rect x="508" y="96" width="86" height="40" rx="6" fill="#0e7490"/>' +
      '<text x="551" y="113" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">KAYIP</text>' +
      '<text x="551" y="128" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">EŞYA</text>' +
      '<rect x="514" y="176" width="34" height="30" fill="#d6b48c"/><rect x="552" y="186" width="38" height="20" fill="#c69c6d"/><rect x="530" y="206" width="44" height="40" fill="#d6b48c"/>' +
      '<rect y="246" width="600" height="54" fill="#94a3b8"/>' +
      '<rect y="246" width="600" height="8" fill="#64748b"/>';

    /* Sinema fuayesi: afişler, tabela, patlamış mısır */
    BG.cinema =
      '<rect width="600" height="300" fill="#1e1b4b"/>' +
      '<g fill="#fde68a"><circle cx="20" cy="74" r="3"/><circle cx="44" cy="74" r="3"/><circle cx="68" cy="74" r="3"/><circle cx="532" cy="74" r="3"/><circle cx="556" cy="74" r="3"/><circle cx="580" cy="74" r="3"/></g>' +
      /* afiş 1 */
      '<rect x="12" y="92" width="74" height="104" rx="4" fill="#fbbf24"/>' +
      '<rect x="18" y="98" width="62" height="70" fill="#7c2d12"/><circle cx="49" cy="124" r="14" fill="#fca5a5"/><path d="M30 168 C30 146 68 146 68 168 Z" fill="#fca5a5"/>' +
      '<rect x="20" y="176" width="58" height="6" rx="2" fill="#7c2d12"/><rect x="28" y="186" width="42" height="4" rx="2" fill="#7c2d12"/>' +
      /* tabela */
      '<rect x="510" y="92" width="80" height="30" rx="6" fill="#dc2626"/>' +
      '<text x="550" y="113" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui, sans-serif" fill="#fde68a">SİNEMA</text>' +
      /* patlamış mısır */
      '<path d="M528 170 L572 170 L566 236 L534 236 Z" fill="#ffffff"/>' +
      '<path d="M533 170 L537 236 M545 170 L546 236 M556 170 L555 236 M567 170 L563 236" stroke="#dc2626" stroke-width="4"/>' +
      '<g fill="#fef3c7"><circle cx="534" cy="166" r="7"/><circle cx="546" cy="160" r="8"/><circle cx="558" cy="163" r="7"/><circle cx="568" cy="167" r="6"/><circle cx="551" cy="152" r="6"/></g>' +
      '<rect y="244" width="600" height="56" fill="#7f1d1d"/>' +
      '<rect y="244" width="600" height="6" fill="#991b1b"/>';

    /* Ofis: pencere, beyaz tahta, masa ve bilgisayar, su sebili, saksı */
    BG.office =
      '<rect width="600" height="300" fill="#f1f5f9"/>' +
      /* sol: pencere ve masada bilgisayar */
      '<rect x="10" y="40" width="74" height="70" rx="3" fill="#bae6fd" stroke="#94a3b8" stroke-width="4"/>' +
      '<path d="M47 40 L47 110 M10 75 L84 75" stroke="#94a3b8" stroke-width="3"/>' +
      '<rect x="4" y="190" width="86" height="8" fill="#a16207"/><rect x="10" y="198" width="6" height="50" fill="#854d0e"/><rect x="78" y="198" width="6" height="50" fill="#854d0e"/>' +
      '<rect x="22" y="150" width="50" height="34" rx="3" fill="#1e293b"/><rect x="26" y="154" width="42" height="26" fill="#38bdf8"/>' +
      '<rect x="44" y="184" width="6" height="6" fill="#475569"/><rect x="36" y="188" width="22" height="3" rx="1" fill="#475569"/>' +
      '<rect x="68" y="178" width="10" height="12" rx="2" fill="#ffffff" stroke="#be185d" stroke-width="1.5"/>' +
      /* sağ: duvar saati, su sebili, saksı */
      '<circle cx="575" cy="120" r="15" fill="#ffffff" stroke="#334155" stroke-width="3"/>' +
      '<path d="M575 120 L575 110 M575 120 L582 124" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="522" y="176" width="34" height="70" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M526 176 L526 150 C526 136 552 136 552 150 L552 176 Z" fill="#7dd3fc" opacity=".85"/>' +
      '<rect x="534" y="190" width="10" height="6" rx="1" fill="#2563eb"/>' +
      '<path d="M568 246 L566 222 L590 222 L588 246 Z" fill="#c2410c"/>' +
      '<path d="M578 222 C570 206 562 200 560 186 M578 222 C580 200 586 192 592 182 M578 222 C576 206 576 196 574 178" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<rect y="246" width="600" height="54" fill="#cbd5e1"/>' +
      '<rect y="246" width="600" height="6" fill="#94a3b8"/>';

    /* Saray bahçesi: uzakta kubbeler ve minareler, solda iki kuleli kapı, sağda çınar */
    var dome = function (cx, r, y) {
      return '<path d="M' + (cx - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + y + ' Z"/>' +
        '<rect x="' + (cx - 1.5) + '" y="' + (y - r - 10) + '" width="3" height="10"/>';
    };
    var minaret = function (x, top) {
      return '<rect x="' + x + '" y="' + top + '" width="8" height="' + (246 - top) + '"/>' +
        '<path d="M' + (x - 1) + ' ' + top + ' L' + (x + 4) + ' ' + (top - 22) + ' L' + (x + 9) + ' ' + top + ' Z"/>' +
        '<rect x="' + (x - 3) + '" y="' + (top + 24) + '" width="14" height="4"/>';
    };
    BG.palace =
      '<rect width="600" height="300" fill="#e0f2fe"/>' +
      '<g fill="#cbd5e1">' +
        '<rect x="150" y="196" width="300" height="50"/>' +
        dome(300, 46, 196) + dome(230, 24, 196) + dome(370, 24, 196) + dome(186, 14, 196) + dome(414, 14, 196) +
        minaret(132, 128) + minaret(460, 128) +
      '</g>' +
      /* solda iki kuleli kapı */
      '<g fill="#f8fafc" stroke="#94a3b8" stroke-width="2">' +
        '<rect x="10" y="150" width="24" height="96"/><rect x="58" y="150" width="24" height="96"/>' +
        '<rect x="30" y="182" width="32" height="64"/>' +
      '</g>' +
      '<path d="M8 150 L22 112 L36 150 Z M56 150 L70 112 L84 150 Z" fill="#475569"/>' +
      '<path d="M36 246 L36 212 C36 196 56 196 56 212 L56 246 Z" fill="#78350f"/>' +
      '<rect x="30" y="176" width="32" height="8" fill="#475569"/>' +
      /* sağda çınar ağacı */
      '<rect x="548" y="160" width="14" height="86" fill="#92400e"/>' +
      '<g fill="#16a34a"><circle cx="555" cy="132" r="30"/><circle cx="530" cy="150" r="20"/><circle cx="580" cy="150" r="20"/><circle cx="555" cy="104" r="20"/></g>' +
      '<g fill="#15803d"><circle cx="540" cy="124" r="10"/><circle cx="572" cy="138" r="9"/></g>' +
      '<rect y="246" width="600" height="54" fill="#d6c7a1"/>' +
      '<rect y="246" width="600" height="6" fill="#a8a29e"/>';

    /* Apartman girişi: posta kutuları, arızalı asansör */
    var boxes = "";
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 3; c++) {
        boxes += '<rect x="' + (12 + c * 26) + '" y="' + (140 + r * 22) + '" width="22" height="18" rx="2" fill="#a8a29e" stroke="#78716c" stroke-width="1.5"/>' +
          '<rect x="' + (16 + c * 26) + '" y="' + (145 + r * 22) + '" width="14" height="3" fill="#57534e"/>';
      }
    }
    BG.apartment =
      '<rect width="600" height="300" fill="#fef3c7"/>' +
      '<rect y="200" width="600" height="46" fill="#fde68a" opacity=".5"/>' +
      /* posta kutuları */
      boxes +
      /* asansör */
      '<rect x="514" y="96" width="80" height="150" fill="#94a3b8"/>' +
      '<rect x="520" y="104" width="33" height="142" fill="#cbd5e1"/><rect x="555" y="104" width="33" height="142" fill="#cbd5e1"/>' +
      '<rect x="526" y="78" width="56" height="14" rx="3" fill="#1e293b"/><text x="554" y="89" text-anchor="middle" font-size="10" font-weight="800" font-family="system-ui, sans-serif" fill="#f87171">— —</text>' +
      '<rect x="526" y="148" width="56" height="26" fill="#ffffff" stroke="#dc2626" stroke-width="2" transform="rotate(-6 554 161)"/>' +
      '<text x="554" y="166" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui, sans-serif" fill="#dc2626" transform="rotate(-6 554 161)">ARIZALI</text>' +
      /* yer karoları */
      '<rect y="246" width="600" height="54" fill="#e7e5e4"/>' +
      '<g fill="#d6d3d1">' + (function () { var t = ""; for (var x = 0; x < 600; x += 40) t += '<rect x="' + x + '" y="' + (((x / 40) % 2) ? 246 : 273) + '" width="20" height="27"/>' + '<rect x="' + (x + 20) + '" y="' + (((x / 40) % 2) ? 273 : 246) + '" width="20" height="27"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="5" fill="#a8a29e"/>';

    /* Mezuniyet töreni: perde, kürsü, balonlar, tabela, havaya atılan kepler */
    var cap = function (x, y, rot) {
      return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - 14) + ' ' + y + ' L' + x + ' ' + (y - 7) + ' L' + (x + 14) + ' ' + y + ' L' + x + ' ' + (y + 7) + ' Z" fill="#111827"/>' +
        '<rect x="' + (x - 6) + '" y="' + (y + 2) + '" width="12" height="7" fill="#1f2937"/><path d="M' + (x + 1) + ' ' + y + ' L' + (x + 10) + ' ' + (y + 10) + '" stroke="#facc15" stroke-width="2"/></g>';
    };
    BG.ceremony =
      '<rect width="600" height="300" fill="#1e3a8a"/>' +
      '<g fill="#1d4ed8">' + (function () { var t = ""; for (var x = 10; x < 600; x += 40) t += '<rect x="' + x + '" y="0" width="16" height="246"/>'; return t; })() + '</g>' +
      /* balonlar */
      '<path d="M30 112 C28 140 40 150 46 170 M58 108 C58 140 50 150 46 170" stroke="#e5e7eb" stroke-width="1.2" fill="none"/>' +
      '<ellipse cx="30" cy="100" rx="13" ry="16" fill="#f87171"/><ellipse cx="58" cy="96" rx="13" ry="16" fill="#facc15"/><ellipse cx="44" cy="76" rx="13" ry="16" fill="#34d399"/>' +
      /* kürsü ve mikrofon */
      '<path d="M16 246 L22 184 L76 184 L82 246 Z" fill="#92400e"/><rect x="14" y="178" width="70" height="8" rx="2" fill="#78350f"/>' +
      '<circle cx="49" cy="210" r="11" fill="#facc15"/><path d="M45 210 L49 202 L53 210" stroke="#92400e" stroke-width="2" fill="none"/>' +
      '<path d="M64 178 L70 160" stroke="#111827" stroke-width="2.5"/><ellipse cx="71" cy="157" rx="4" ry="5" fill="#374151"/>' +
      /* tabela */
      '<rect x="508" y="96" width="86" height="40" rx="6" fill="#facc15"/>' +
      '<text x="551" y="121" text-anchor="middle" font-size="12" font-weight="800" font-family="system-ui, sans-serif" fill="#1e3a8a">TEBRİKLER</text>' +
      /* kepler ve konfeti */
      cap(530, 168, -20) + cap(574, 190, 15) +
      '<g fill="#fde68a"><rect x="520" y="200" width="4" height="7" transform="rotate(30 522 203)"/><rect x="560" y="156" width="4" height="7" transform="rotate(-30 562 160)"/></g>' +
      '<g fill="#f9a8d4"><rect x="586" y="160" width="4" height="7" transform="rotate(20 588 163)"/><rect x="540" y="222" width="4" height="7" transform="rotate(-15 542 225)"/></g>' +
      '<rect y="246" width="600" height="54" fill="#7f1d1d"/>' +
      '<rect y="246" width="600" height="6" fill="#991b1b"/>';

    /* Köpek parkı: gökyüzü, çimen, solda ağaç, mama kabı ve top; sağda beyaz köpek Pamuk (kırmızı tasmalı) */
    BG.dogpark =
      '<rect width="600" height="300" fill="#e0f2fe"/>' +
      '<circle cx="560" cy="50" r="24" fill="#fde68a"/>' +
      '<g fill="#ffffff"><ellipse cx="70" cy="58" rx="36" ry="13"/><ellipse cx="94" cy="48" rx="22" ry="13"/></g>' +
      '<rect y="238" width="600" height="62" fill="#bbf7d0"/>' +
      '<rect x="34" y="170" width="12" height="80" rx="3" fill="#92400e"/>' +
      '<circle cx="40" cy="160" r="34" fill="#4ade80"/>' +
      /* mama kabı ve top */
      '<path d="M54 250 L58 238 L86 238 L90 250 Z" fill="#2563eb"/><ellipse cx="72" cy="238" rx="14" ry="3" fill="#a16207"/>' +
      '<circle cx="16" cy="248" r="8" fill="#f97316"/><path d="M9 245 C14 249 19 249 23 245" stroke="#ffffff" stroke-width="1.5" fill="none"/>' +
      /* Pamuk: kuyruk, gövde, ayaklar, baş, kulaklar, yüz, tasma */
      '<path d="M582 226 C596 214 596 200 588 194" stroke="#f8fafc" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="562" cy="224" rx="26" ry="23" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="537" y="226" width="9" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="551" y="228" width="9" height="20" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<circle cx="542" cy="190" r="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<ellipse cx="527" cy="190" rx="6" ry="12" fill="#e2e8f0"/><ellipse cx="557" cy="190" rx="6" ry="12" fill="#e2e8f0"/>' +
      '<ellipse cx="533" cy="198" rx="9" ry="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<circle cx="526" cy="196" r="3" fill="#111827"/>' +
      '<circle cx="537" cy="186" r="2.3" fill="#111827"/><circle cx="548" cy="186" r="2.3" fill="#111827"/>' +
      '<rect x="529" y="205" width="27" height="5" rx="2" fill="#dc2626"/><circle cx="542" cy="213" r="3" fill="#facc15"/>';

    /* Doğum günü partisi: üstte bayraklar, solda balonlar ve hediyeler, sağda masada pasta */
    BG.party =
      '<rect width="600" height="300" fill="#fdf2f8"/>' +
      '<path d="M0 6 Q150 26 300 8 Q450 26 600 6" stroke="#9d174d" stroke-width="1.5" fill="none"/>' +
      (function () {
        var cols = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7"], t = "";
        for (var i = 0; i < 20; i++) {
          var x = 8 + i * 30, y = 8 + 10 * Math.sin((x / 300) * Math.PI);
          t += '<path d="M' + x + ' ' + y + ' L' + (x + 16) + ' ' + y + ' L' + (x + 8) + ' ' + (y + 15) + ' Z" fill="' + cols[i % 5] + '"/>';
        }
        return t;
      })() +
      /* balonlar */
      '<path d="M30 132 C28 160 40 175 46 196 M58 128 C58 160 50 175 46 196" stroke="#9ca3af" stroke-width="1.2" fill="none"/>' +
      '<ellipse cx="30" cy="118" rx="14" ry="17" fill="#f43f5e"/><ellipse cx="58" cy="114" rx="14" ry="17" fill="#3b82f6"/><ellipse cx="44" cy="92" rx="14" ry="17" fill="#f59e0b"/>' +
      /* hediye kutuları */
      '<rect x="14" y="214" width="34" height="32" fill="#a855f7"/><rect x="28" y="214" width="6" height="32" fill="#fde68a"/><rect x="12" y="208" width="38" height="8" fill="#9333ea"/>' +
      '<rect x="52" y="226" width="26" height="20" fill="#10b981"/><rect x="62" y="226" width="6" height="20" fill="#fde68a"/>' +
      /* masa ve pasta */
      '<rect x="514" y="200" width="82" height="7" fill="#92400e"/><rect x="520" y="207" width="6" height="40" fill="#78350f"/><rect x="584" y="207" width="6" height="40" fill="#78350f"/>' +
      '<rect x="528" y="172" width="56" height="28" rx="4" fill="#78350f"/><rect x="528" y="172" width="56" height="8" rx="4" fill="#fbcfe8"/>' +
      '<g fill="#fde68a"><rect x="540" y="158" width="4" height="14"/><rect x="554" y="158" width="4" height="14"/><rect x="568" y="158" width="4" height="14"/></g>' +
      '<g fill="#f97316"><ellipse cx="542" cy="154" rx="2.5" ry="4"/><ellipse cx="556" cy="154" rx="2.5" ry="4"/><ellipse cx="570" cy="154" rx="2.5" ry="4"/></g>' +
      '<rect y="246" width="600" height="54" fill="#e9d5ff"/>' +
      '<rect y="246" width="600" height="6" fill="#c4b5fd"/>';

    /* Tiyatro sahnesi: iki yanda kırmızı perde, üstte spot ışıkları, ahşap sahne, solda sandalye, sağda kostüm askısı */
    BG.stage =
      '<rect width="600" height="300" fill="#1f2937"/>' +
      '<path d="M190 0 L120 246 L480 246 L410 0 Z" fill="#fef3c7" opacity=".12"/>' +
      /* perdeler */
      '<path d="M0 0 L96 0 C84 60 92 120 78 180 C72 210 80 230 74 246 L0 246 Z" fill="#b91c1c"/>' +
      '<path d="M22 0 L22 246 M48 0 C46 80 50 160 44 246" stroke="#7f1d1d" stroke-width="4" fill="none"/>' +
      '<path d="M600 0 L504 0 C516 60 508 120 522 180 C528 210 520 230 526 246 L600 246 Z" fill="#b91c1c"/>' +
      '<path d="M578 0 L578 246 M552 0 C554 80 550 160 556 246" stroke="#7f1d1d" stroke-width="4" fill="none"/>' +
      '<rect width="600" height="16" fill="#991b1b"/>' +
      /* spot ışıkları */
      '<rect x="182" y="14" width="18" height="12" rx="3" fill="#111827"/><rect x="400" y="14" width="18" height="12" rx="3" fill="#111827"/>' +
      /* solda sandalye */
      '<path d="M88 246 L88 206 L112 206 L112 246 M88 222 L112 222" stroke="#facc15" stroke-width="3" fill="none"/>' +
      '<path d="M88 206 L88 176" stroke="#facc15" stroke-width="3"/>' +
      /* sağda kostüm askısı ve şapka */
      '<path d="M540 246 L540 150 M528 150 L552 150" stroke="#9ca3af" stroke-width="3"/>' +
      '<path d="M530 152 L526 200 L554 200 L550 152 Z" fill="#7c3aed"/>' +
      '<ellipse cx="540" cy="146" rx="13" ry="3" fill="#111827"/><rect x="533" y="132" width="14" height="14" fill="#111827"/>' +
      /* sahne zemini */
      '<rect y="246" width="600" height="54" fill="#92400e"/>' +
      '<path d="M0 262 L600 262 M0 280 L600 280" stroke="#78350f" stroke-width="2"/>' +
      '<rect y="246" width="600" height="5" fill="#b45309"/>';

    /* Taşınma günü: boş yeni daire, solda üst üste koliler, sağda çatlak bir ayna ve devrilmiş bir lamba */
    BG.moving =
      '<rect width="600" height="300" fill="#f1f5f9"/>' +
      /* pencere (perdesiz) */
      '<rect x="250" y="24" width="100" height="64" fill="#bae6fd" stroke="#94a3b8" stroke-width="4"/><path d="M300 24 L300 88" stroke="#94a3b8" stroke-width="3"/>' +
      /* duvarda çizik */
      '<path d="M140 150 L180 142 L210 156" stroke="#64748b" stroke-width="1.5" fill="none"/>' +
      /* koliler (sol) */
      '<rect x="6" y="190" width="46" height="56" fill="#d4a373" stroke="#a16207" stroke-width="1.5"/><rect x="6" y="215" width="46" height="6" fill="#fde68a" opacity=".8"/><rect x="54" y="204" width="34" height="42" fill="#d4a373" stroke="#a16207" stroke-width="1.5"/><rect x="54" y="222" width="34" height="6" fill="#fde68a" opacity=".8"/><rect x="14" y="144" width="38" height="46" fill="#d4a373" stroke="#a16207" stroke-width="1.5"/><rect x="14" y="164" width="38" height="6" fill="#fde68a" opacity=".8"/>' +
      '<text x="33" y="172" text-anchor="middle" font-size="7" font-weight="800" font-family="system-ui, sans-serif" fill="#7c2d12">MUTFAK</text>' +
      /* ayna (sağ, çatlak) */
      '<rect x="530" y="120" width="46" height="126" rx="4" fill="#cbd5e1" stroke="#92400e" stroke-width="4" transform="rotate(6 553 183)"/>' +
      '<path d="M548 140 L558 170 L546 190 L560 222" stroke="#ffffff" stroke-width="2" fill="none" transform="rotate(6 553 183)"/>' +
      /* devrilmiş lamba */
      '<path d="M516 240 L586 232" stroke="#334155" stroke-width="3"/><path d="M584 222 L598 220 L600 246 L582 246 Z" fill="#f59e0b"/>' +
      '<rect x="520" y="214" width="30" height="32" fill="#d4a373" stroke="#a16207" stroke-width="1.5"/><rect x="520" y="227" width="30" height="6" fill="#fde68a" opacity=".8"/>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#d6d3d1"/>' +
      '<path d="M0 268 L600 268 M0 288 L600 288" stroke="#a8a29e" stroke-width="1.5"/>' +
      '<rect y="246" width="600" height="5" fill="#a8a29e"/>';

    /* Resmî daire: gişe camı, sıra numarası ekranı, bekleme sandalyeleri, duvarda tabela */
    BG.govoffice =
      '<rect width="600" height="300" fill="#e0f2fe"/>' +
      /* sıra numarası ekranı (sol üst) */
      '<rect x="6" y="12" width="78" height="44" rx="4" fill="#0f172a"/>' +
      '<text x="45" y="27" text-anchor="middle" font-size="8" font-weight="700" font-family="system-ui, sans-serif" fill="#94a3b8">SIRA NO</text>' +
      '<text x="45" y="48" text-anchor="middle" font-size="17" font-weight="800" font-family="ui-monospace, monospace" fill="#f87171">147</text>' +
      /* tabela (sol) */
      '<rect x="6" y="64" width="78" height="46" rx="3" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>' +
      '<text x="45" y="80" text-anchor="middle" font-size="8" font-weight="800" font-family="system-ui, sans-serif" fill="#0369a1">LÜTFEN</text>' +
      '<text x="45" y="92" text-anchor="middle" font-size="8" font-weight="800" font-family="system-ui, sans-serif" fill="#0369a1">SIRANIZI</text>' +
      '<text x="45" y="104" text-anchor="middle" font-size="8" font-weight="800" font-family="system-ui, sans-serif" fill="#0369a1">BEKLEYİNİZ</text>' +
      /* bekleme sandalyeleri (sol) */
      '<g fill="#f97316"><rect x="8" y="196" width="34" height="26" rx="3"/><rect x="48" y="196" width="34" height="26" rx="3"/><rect x="6" y="220" width="78" height="7" rx="2"/></g>' +
      '<path d="M14 227 L14 246 M76 227 L76 246" stroke="#475569" stroke-width="3"/>' +
      /* gişe (sağ): tezgâh, cam, evrak yığını */
      '<rect x="512" y="86" width="88" height="104" fill="#bae6fd" opacity=".7" stroke="#64748b" stroke-width="3"/>' +
      '<text x="556" y="104" text-anchor="middle" font-size="9" font-weight="800" font-family="system-ui, sans-serif" fill="#1e3a8a">GİŞE 3</text>' +
      '<rect x="508" y="190" width="92" height="56" fill="#94a3b8"/><rect x="504" y="186" width="96" height="8" fill="#64748b"/>' +
      '<g fill="#ffffff" stroke="#cbd5e1" stroke-width=".8"><rect x="540" y="160" width="36" height="6"/><rect x="542" y="166" width="36" height="6"/><rect x="538" y="172" width="36" height="6"/><rect x="541" y="178" width="36" height="8"/></g>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#cbd5e1"/>' +
      '<g fill="#b6c2d1">' + (function () { var t = ""; for (var x = 0; x < 600; x += 50) t += '<rect x="' + x + '" y="246" width="25" height="54"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="5" fill="#94a3b8"/>';

    /* Göl kenarı: gökyüzü, uzakta tepeler, göl, solda sazlar ve maya kabı, sağda eşek */
    BG.lake =
      '<rect width="600" height="300" fill="#e0f2fe"/>' +
      '<circle cx="300" cy="40" r="20" fill="#fde68a"/>' +
      '<path d="M0 150 L80 110 L170 145 L260 105 L360 140 L460 100 L600 140 L600 160 L0 160 Z" fill="#a7c4a0"/>' +
      '<rect y="156" width="600" height="72" fill="#60a5fa"/>' +
      '<path d="M120 180 L160 180 M300 196 L350 196 M430 176 L470 176 M200 212 L240 212" stroke="#bfdbfe" stroke-width="3" stroke-linecap="round"/>' +
      '<rect y="226" width="600" height="74" fill="#d9c79a"/>' +
      /* sazlar ve yoğurt kabı (sol) */
      '<g stroke="#4d7c0f" stroke-width="3" stroke-linecap="round"><path d="M14 246 L10 196 M22 246 L24 190 M30 246 L36 200 M70 246 L74 204"/></g>' +
      '<g fill="#78350f"><ellipse cx="24" cy="192" rx="3" ry="8"/><ellipse cx="74" cy="202" rx="3" ry="8"/></g>' +
      '<path d="M38 246 L42 222 L64 222 L68 246 Z" fill="#c2410c"/><ellipse cx="53" cy="222" rx="11" ry="3" fill="#fff7ed"/>' +
      /* eşek (sağ) */
      '<path d="M594 206 C600 214 598 226 592 230" stroke="#6b7280" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="562" cy="212" rx="32" ry="17" fill="#9ca3af"/>' +
      '<g fill="#6b7280"><rect x="538" y="222" width="7" height="26" rx="2"/><rect x="550" y="224" width="7" height="24" rx="2"/><rect x="570" y="224" width="7" height="24" rx="2"/><rect x="582" y="222" width="7" height="26" rx="2"/></g>' +
      '<path d="M540 204 L524 184 L536 178 L550 198 Z" fill="#9ca3af"/>' +
      '<ellipse cx="520" cy="182" rx="15" ry="10" fill="#9ca3af" transform="rotate(-20 520 182)"/>' +
      '<ellipse cx="508" cy="188" rx="7" ry="5" fill="#d1d5db"/>' +
      '<ellipse cx="524" cy="164" rx="3.5" ry="12" fill="#6b7280" transform="rotate(-10 524 164)"/><ellipse cx="533" cy="166" rx="3.5" ry="12" fill="#6b7280" transform="rotate(12 533 166)"/>' +
      '<circle cx="519" cy="178" r="2" fill="#111827"/>' +
      '<path d="M536 182 L548 200" stroke="#4b5563" stroke-width="4"/>';

    /* Ninenin mutfağı: fayans duvar, solda ocakta buharı tüten tencere, sağda tezgâhta asma yaprakları ve bir tabak sarma */
    BG.kitchen =
      '<rect width="600" height="300" fill="#fefce8"/>' +
      '<g fill="#e0f2fe" stroke="#bae6fd" stroke-width="1">' + (function () { var t = ""; for (var y = 120; y < 200; y += 20) for (var x = 0; x < 600; x += 20) t += '<rect x="' + x + '" y="' + y + '" width="20" height="20"/>'; return t; })() + '</g>' +
      /* raf ve kavanozlar */
      '<rect x="230" y="60" width="140" height="6" fill="#92400e"/>' +
      '<g><rect x="240" y="38" width="16" height="22" rx="3" fill="#fca5a5"/><rect x="262" y="42" width="16" height="18" rx="3" fill="#fde68a"/><rect x="284" y="36" width="16" height="24" rx="3" fill="#bbf7d0"/><rect x="306" y="40" width="16" height="20" rx="3" fill="#fdba74"/><rect x="328" y="38" width="16" height="22" rx="3" fill="#ddd6fe"/></g>' +
      /* ocak ve tencere (sol) */
      '<rect x="4" y="200" width="86" height="46" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/><rect x="4" y="194" width="86" height="8" fill="#374151"/>' +
      '<circle cx="24" cy="222" r="5" fill="#9ca3af"/><circle cx="42" cy="222" r="5" fill="#9ca3af"/>' +
      '<rect x="16" y="166" width="58" height="28" rx="4" fill="#b91c1c"/><rect x="12" y="164" width="66" height="6" rx="3" fill="#991b1b"/><rect x="40" y="156" width="10" height="8" rx="2" fill="#7f1d1d"/>' +
      '<path d="M30 150 C24 140 36 132 30 122 M46 148 C40 136 52 128 46 116 M62 150 C56 140 68 132 62 122" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      /* tezgâh, yaprak kâsesi ve sarma tabağı (sağ) */
      '<rect x="510" y="204" width="90" height="42" fill="#d6d3d1"/><rect x="506" y="198" width="94" height="8" fill="#a8a29e"/>' +
      '<path d="M516 198 C516 180 556 180 556 198 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<g fill="#4d7c0f"><ellipse cx="528" cy="186" rx="9" ry="5" transform="rotate(-25 528 186)"/><ellipse cx="542" cy="184" rx="9" ry="5" transform="rotate(20 542 184)"/></g>' +
      '<ellipse cx="578" cy="196" rx="20" ry="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<g fill="#65a30d" stroke="#3f6212" stroke-width="1"><rect x="563" y="186" width="10" height="8" rx="4"/><rect x="574" y="186" width="10" height="8" rx="4"/><rect x="585" y="186" width="10" height="8" rx="4"/><rect x="568" y="179" width="10" height="8" rx="4"/><rect x="580" y="179" width="10" height="8" rx="4"/></g>' +
      /* zemin */
      '<rect y="246" width="600" height="54" fill="#fcd34d"/>' +
      '<g fill="#fbbf24">' + (function () { var t = ""; for (var x = 0; x < 600; x += 60) t += '<rect x="' + x + '" y="246" width="30" height="27"/><rect x="' + (x + 30) + '" y="273" width="30" height="27"/>'; return t; })() + '</g>' +
      '<rect y="246" width="600" height="5" fill="#d97706"/>';
  }
})();
