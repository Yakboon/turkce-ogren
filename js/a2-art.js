/* A2 dersleri için çizimler: yeni karakterler ve arka planlar */
(function () {
  "use strict";

  /* ---------- Yeni karakter: Deniz Hanım (banka görevlisi) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.deniz = {
      name: "Deniz Hanım",
      color: "#1e3a8a",
      bg: "#e0e7ff",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "bun", hairColor: "#1f1b16", outfit: "#1e3a8a",
        parts: [
          '<path d="M42 70 L50 84 L58 70 Z" fill="#ffffff"/>',
          '<rect x="59" y="80" width="11" height="7" rx="1.5" fill="#fbbf24"/>'
        ],
        face: ["glasses"]
      })
    };
  }

  /* ---------- Yeni karakter: Can Bey (müşteri hizmetleri) ---------- */
  var HEADSET =
    '<path d="M30 42 C30 16 70 16 70 42" stroke="#111827" stroke-width="3" fill="none"/>' +
    '<rect x="26" y="37" width="8" height="13" rx="3" fill="#111827"/><rect x="66" y="37" width="8" height="13" rx="3" fill="#111827"/>' +
    '<path d="M30 50 C31 60 39 63 45 61" stroke="#111827" stroke-width="2" fill="none"/><circle cx="46" cy="61" r="2.6" fill="#111827"/>';

  /* Çil: yüzün üstüne küçük noktalar */
  var FRECKLES =
    '<g fill="#b45309" opacity=".55"><circle cx="39" cy="50" r="1"/><circle cx="42" cy="52" r="1"/><circle cx="37" cy="53" r="1"/>' +
    '<circle cx="61" cy="50" r="1"/><circle cx="58" cy="52" r="1"/><circle cx="63" cy="53" r="1"/></g>';

  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.can = {
      name: "Can Bey",
      color: "#7c3aed",
      bg: "#ede9fe",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "short", hairColor: "#3b2418", outfit: "#7c3aed",
        parts: ['<path d="M42 70 L50 80 L58 70" stroke="#ffffff" stroke-width="2.5" fill="none"/>'],
        hat: HEADSET
      })
    };

    /* ---------- Yeni karakter: Selim Bey (otel resepsiyonisti) ---------- */
    window.CHARACTERS.selim = {
      name: "Selim Bey",
      color: "#9f1239",
      bg: "#ffe4e6",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "short", hairColor: "#1f1b16", outfit: "#881337",
        parts: [
          '<path d="M42 70 L50 82 L58 70 Z" fill="#ffffff"/>',
          '<path d="M44 72 L50 75 L44 78 Z M56 72 L50 75 L56 78 Z" fill="#111827"/>'
        ],
        face: ["mustache"]
      })
    };
  }

  if (window.CHARACTERS && window.PERSON_ART) {
    /* ---------- Yeni karakter: Fatma Nine (Ayşe'nin ninesi) ---------- */
    window.CHARACTERS.nine = {
      name: "Fatma Nine",
      color: "#6d28d9",
      bg: "#f5f3ff",
      person: window.PERSON_ART.draw({
        skin: "light", hair: "bun", hairColor: "#d1d5db", outfit: "#7c3aed",
        parts: [
          '<path d="M36 74 L44 100 M64 74 L56 100" stroke="#5b21b6" stroke-width="4"/>',
          '<circle cx="50" cy="86" r="2" fill="#ede9fe"/><circle cx="50" cy="94" r="2" fill="#ede9fe"/>'
        ],
        face: ["glasses"]
      })
    };

    /* ---------- Yeni karakter: Elif Hanım (mağaza çalışanı) ---------- */
    window.CHARACTERS.elif = {
      name: "Elif Hanım",
      color: "#0f766e",
      bg: "#ccfbf1",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "long", hairColor: "#7c2d12", outfit: "#0f766e",
        parts: [
          '<path d="M42 70 L50 79 L58 70" stroke="#ffffff" stroke-width="2.5" fill="none"/>',
          '<rect x="58" y="80" width="13" height="6" rx="1.5" fill="#ffffff"/><rect x="60" y="82" width="9" height="2" fill="#0f766e"/>'
        ]
      })
    };
  }

  /* ---------- Yeni karakter: Nuri Usta (berber) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.nuri = {
      name: "Nuri Usta",
      color: "#b91c1c",
      bg: "#fee2e2",
      person: window.PERSON_ART.draw({
        skin: "tan", hair: "none", hairColor: "#4b5563", outfit: "#f8fafc",
        parts: [
          '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>',
          '<rect x="58" y="82" width="13" height="11" rx="2" fill="#e2e8f0"/>',
          '<g stroke="#475569" stroke-width="1.6" fill="none"><circle cx="61" cy="79" r="2"/><circle cx="66" cy="79" r="2"/><path d="M62 81 L66 89 M65 81 L61 89"/></g>',
          '<rect x="31" y="80" width="2.5" height="12" rx="1" fill="#1f2937"/>'
        ],
        face: ["beard"]
      })
    };
  }

  /* ---------- Portre kartı: dış görünüş dersi için ---------- */
  function portrait(cfg, bg) {
    var art = {};
    for (var k in cfg) art[k] = cfg[k];
    if (cfg.freckles) art.hat = (cfg.hat || "") + FRECKLES;
    return (
      '<svg class="job-svg" viewBox="0 0 100 100" role="img" aria-hidden="true">' +
      '<rect width="100" height="100" fill="' + (bg || "#f1f5f9") + '"/>' +
      '<g transform="translate(0 8)">' + window.PERSON_ART.draw(art) + "</g>" +
      "</svg>"
    );
  }
  window.A2_ART = { portrait: portrait };

  /* ---------- Yeni arka plan: banka ---------- */
  var BG = window.CHARACTER_ART && window.CHARACTER_ART.backgrounds;
  if (BG) {
    BG.bank =
      '<rect width="600" height="300" fill="#eef2ff"/>' +
      /* sıra numarası ekranı */
      '<rect x="18" y="104" width="78" height="40" rx="6" fill="#111827"/>' +
      '<text x="57" y="132" text-anchor="middle" font-size="20" font-weight="800" font-family="ui-monospace, Menlo, monospace" fill="#f87171">A42</text>' +
      /* banka tabelası */
      '<rect x="508" y="104" width="78" height="34" rx="6" fill="#1e3a8a"/>' +
      '<text x="547" y="127" text-anchor="middle" font-size="15" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">BANKA</text>' +
      /* gişe camı ve tezgâh */
      '<rect x="0" y="160" width="600" height="6" fill="#c7d2fe"/>' +
      '<rect y="236" width="600" height="64" fill="#94a3b8"/>' +
      '<rect y="236" width="600" height="8" fill="#64748b"/>';

    /* Otel resepsiyonu: anahtar panosu, zil, tezgâh */
    BG.hotel =
      '<rect width="600" height="300" fill="#fef3c7"/>' +
      '<rect x="500" y="96" width="86" height="64" rx="6" fill="#92400e"/>' +
      '<g fill="#fbbf24"><circle cx="518" cy="114" r="4"/><circle cx="543" cy="114" r="4"/><circle cx="568" cy="114" r="4"/><circle cx="518" cy="140" r="4"/><circle cx="543" cy="140" r="4"/><circle cx="568" cy="140" r="4"/></g>' +
      '<rect x="16" y="104" width="80" height="30" rx="6" fill="#b45309"/>' +
      '<text x="56" y="125" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">OTEL</text>' +
      '<rect y="236" width="600" height="64" fill="#a16207"/>' +
      '<rect y="236" width="600" height="8" fill="#713f12"/>' +
      '<path d="M282 236 C282 222 306 222 306 236 Z" fill="#facc15"/><rect x="292" y="217" width="4" height="6" rx="2" fill="#facc15"/>';

    /* Bayram evi: pencere, duvarda çerçeve, sehpada şeker kâsesi ve kolonya */
    BG.home =
      '<rect width="600" height="300" fill="#fdf2f8"/>' +
      '<rect x="14" y="92" width="72" height="80" rx="4" fill="#bae6fd" stroke="#ffffff" stroke-width="5"/>' +
      '<path d="M50 92 V172 M14 132 H86" stroke="#ffffff" stroke-width="4"/>' +
      '<rect x="512" y="98" width="70" height="56" rx="3" fill="#fde68a" stroke="#92400e" stroke-width="5"/>' +
      '<path d="M522 146 L540 120 L554 136 L562 126 L574 146 Z" fill="#16a34a"/>' +
      '<rect y="250" width="600" height="50" fill="#e7c9a9"/>' +
      '<rect x="18" y="212" width="74" height="10" rx="3" fill="#92400e"/><rect x="26" y="222" width="6" height="30" fill="#92400e"/><rect x="78" y="222" width="6" height="30" fill="#92400e"/>' +
      '<path d="M30 212 C30 196 58 196 58 212 Z" fill="#e11d48"/>' +
      '<g fill="#fbbf24"><circle cx="38" cy="202" r="3.5"/><circle cx="46" cy="199" r="3.5"/></g><circle cx="52" cy="204" r="3.5" fill="#22c55e"/>' +
      '<rect x="66" y="190" width="12" height="22" rx="3" fill="#bfdbfe" stroke="#60a5fa" stroke-width="1.5"/><rect x="68" y="184" width="8" height="7" rx="1.5" fill="#1d4ed8"/>';

    /* Giyim mağazası: askılı elbiseler, indirim tabelası, ayna */
    var hangers = "";
    ["#f43f5e", "#0ea5e9", "#facc15", "#22c55e"].forEach(function (c, i) {
      var x = 520 + i * 17;
      hangers += '<path d="M' + (x + 6) + ' 112 l-6 6 h12 Z" stroke="#475569" stroke-width="1.5" fill="none"/>' +
        '<path d="M' + x + ' 118 h12 l3 44 h-18 Z" fill="' + c + '"/>';
    });
    BG.shop =
      '<rect width="600" height="300" fill="#f0fdfa"/>' +
      '<rect x="514" y="106" width="76" height="4" rx="2" fill="#475569"/>' + hangers +
      '<rect x="12" y="86" width="82" height="34" rx="6" fill="#dc2626"/>' +
      '<text x="53" y="102" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">İNDİRİM</text>' +
      '<text x="53" y="115" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui, sans-serif" fill="#fde68a">%50</text>' +
      '<rect x="24" y="132" width="56" height="104" rx="26" fill="#cbd5e1" stroke="#a16207" stroke-width="4"/>' +
      '<path d="M38 150 L52 140 M38 170 L62 152" stroke="#ffffff" stroke-width="3" opacity=".7"/>' +
      '<rect y="244" width="600" height="56" fill="#cbd5e1"/>';

    /* Berber: çizgili direk, tabela, ayna, raf */
    var stripes = "";
    for (var s = 0; s < 6; s++) {
      stripes += '<path d="M28 ' + (142 + s * 18) + ' L52 ' + (130 + s * 18) + ' L52 ' + (138 + s * 18) + ' L28 ' + (150 + s * 18) + ' Z" fill="' + (s % 2 ? "#2563eb" : "#dc2626") + '"/>';
    }
    BG.barber =
      '<rect width="600" height="300" fill="#f8fafc"/>' +
      '<rect x="512" y="210" width="80" height="26" rx="6" fill="#b91c1c"/>' +
      '<text x="552" y="228" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui, sans-serif" fill="#ffffff">BERBER</text>' +
      '<rect x="28" y="130" width="24" height="108" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + stripes +
      '<rect x="24" y="124" width="32" height="8" rx="3" fill="#475569"/><rect x="24" y="236" width="32" height="8" rx="3" fill="#475569"/>' +
      '<rect x="514" y="92" width="72" height="92" rx="8" fill="#e0f2fe" stroke="#64748b" stroke-width="4"/>' +
      '<path d="M528 112 L548 100 M528 136 L566 112" stroke="#ffffff" stroke-width="3" opacity=".8"/>' +
      '<rect x="508" y="196" width="84" height="6" rx="2" fill="#64748b"/>' +
      '<rect x="516" y="180" width="10" height="16" rx="3" fill="#bfdbfe"/><rect x="534" y="176" width="12" height="20" rx="3" fill="#fca5a5"/><rect x="556" y="184" width="22" height="12" rx="3" fill="#fde68a"/>' +
      '<rect y="244" width="600" height="56" fill="#e5e7eb"/>' +
      '<path d="M0 244 H600" stroke="#9ca3af" stroke-width="3"/>';

    /* Kapadokya: peri bacaları, gün batımı, balonlar */
    function chimney(x, h) {
      return '<path d="M' + (x - 20) + ' 250 L' + (x - 8) + ' ' + (250 - h) + ' L' + (x + 8) + ' ' + (250 - h) + ' L' + (x + 20) + ' 250 Z" fill="#e7b98a"/>' +
        '<ellipse cx="' + x + '" cy="' + (250 - h) + '" rx="14" ry="7" fill="#a16207"/>';
    }
    function balloon(x, y, c) {
      return '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="15" fill="' + c + '"/>' +
        '<path d="M' + (x - 8) + ' ' + (y + 12) + ' L' + (x - 3) + ' ' + (y + 22) + ' M' + (x + 8) + ' ' + (y + 12) + ' L' + (x + 3) + ' ' + (y + 22) + '" stroke="#78350f" stroke-width="1"/>' +
        '<rect x="' + (x - 4) + '" y="' + (y + 22) + '" width="8" height="6" rx="1" fill="#78350f"/>';
    }
    BG.cappadocia =
      '<rect width="600" height="300" fill="#fed7aa"/>' +
      '<circle cx="300" cy="250" r="60" fill="#fdba74"/>' +
      balloon(40, 116, "#ef4444") + balloon(80, 150, "#3b82f6") + balloon(560, 120, "#a855f7") + balloon(528, 160, "#facc15") +
      chimney(30, 50) + chimney(70, 34) + chimney(540, 46) + chimney(578, 30) +
      '<rect y="250" width="600" height="50" fill="#d6a06b"/>';
  }
})();
