/* Şehir: harita, nerede/nereye/nereden şemaları, yön okları, ulaşım araçları */
(function () {
  "use strict";

  var FONT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" text-anchor="middle"';

  function text(x, y, t, size, color) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" ' + FONT + ' fill="' + color + '">' + t + "</text>";
  }

  function pill(cx, y, t) {
    var w = Math.round(t.length * 7.4 + 16);
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="20" rx="10" fill="#ffffff" stroke="#e2e8f0"/>' +
      text(cx, y + 14.5, t, 12, "#1f1b16")
    );
  }

  /* Basit bina: gövde, çatı şeridi, pencereler, sembol, ad */
  function building(x, y, w, h, body, roof, symbol, name) {
    var o =
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + body + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="10" rx="5" fill="' + roof + '"/>';
    return o + symbol + pill(x + w / 2, y + h - 24, name);
  }

  /* ---------- Şehir haritası ---------- */
  function map() {
    var o = '<rect width="600" height="400" fill="#f1f5f9"/>';

    /* yollar */
    o += '<rect x="255" y="0" width="50" height="400" fill="#94a3b8"/>';
    o += '<rect x="0" y="265" width="600" height="40" fill="#94a3b8"/>';
    o += '<rect x="0" y="125" width="600" height="40" fill="#94a3b8"/>';
    o += '<g stroke="#ffffff" stroke-width="2" stroke-dasharray="10 10">' +
      '<path d="M280 0 L280 125 M280 165 L280 265 M280 305 L280 400"/>' +
      '<path d="M106 285 L255 285 M305 285 L600 285 M106 145 L255 145 M305 145 L600 145"/></g>';
    o += text(56, 289, "1. sokak", 12, "#ffffff") + text(56, 149, "2. sokak", 12, "#ffffff");
    o += '<text x="0" y="0" font-size="12" ' + FONT + ' fill="#ffffff" transform="translate(271 70) rotate(-90)">ana cadde</text>';

    /* cami */
    o += '<rect x="70" y="58" width="110" height="52" rx="4" fill="#e0f2fe"/>' +
      '<path d="M88 58 Q125 8 162 58 Z" fill="#38bdf8"/>' +
      '<rect x="190" y="18" width="10" height="92" fill="#e0f2fe"/><path d="M188 20 L195 4 L202 20 Z" fill="#38bdf8"/>' +
      '<g fill="#0284c7"><rect x="90" y="74" width="10" height="16" rx="5"/><rect x="120" y="74" width="10" height="16" rx="5"/><rect x="150" y="74" width="10" height="16" rx="5"/></g>' +
      pill(130, 92, "cami");

    /* müze: sütunlu bina */
    o += '<path d="M372 46 L465 14 L558 46 Z" fill="#a8a29e"/>' +
      '<rect x="378" y="46" width="174" height="64" fill="#f5f5f4"/>' +
      '<g fill="#d6d3d1"><rect x="392" y="52" width="12" height="44"/><rect x="420" y="52" width="12" height="44"/><rect x="498" y="52" width="12" height="44"/><rect x="526" y="52" width="12" height="44"/></g>' +
      '<rect x="447" y="70" width="36" height="40" rx="3" fill="#78716c"/>' +
      pill(465, 26, "müze");

    /* hastane, eczane */
    o += building(18, 175, 124, 82, "#dbeafe", "#2563eb",
      '<rect x="66" y="193" width="28" height="28" rx="5" fill="#2563eb"/>' + text(80, 214, "H", 20, "#ffffff"), "hastane");
    o += building(152, 178, 92, 79, "#fef2f2", "#dc2626",
      '<rect x="185" y="194" width="26" height="26" rx="5" fill="#dc2626"/>' + text(198, 214, "E", 19, "#ffffff"), "eczane");

    /* meydan ve metro */
    o += '<rect x="316" y="175" width="274" height="82" rx="8" fill="#bbf7d0"/>' +
      '<circle cx="452" cy="212" r="20" fill="#7dd3fc" stroke="#e2e8f0" stroke-width="5"/>' +
      '<g fill="#22c55e"><circle cx="345" cy="198" r="13"/><circle cx="378" cy="232" r="11"/><circle cx="530" cy="232" r="12"/></g>' +
      '<rect x="552" y="186" width="26" height="26" rx="5" fill="#1d4ed8"/>' + text(565, 205, "M", 17, "#ffffff") +
      pill(452, 238, "meydan") + text(565, 226, "metro", 10, "#1d4ed8");

    /* otel, postane, banka, kütüphane */
    o += building(18, 314, 124, 58, "#fef9c3", "#ca8a04", text(80, 340, "★★★", 14, "#ca8a04"), "otel");
    o += building(152, 314, 92, 58, "#fef3c7", "#d97706",
      '<rect x="185" y="327" width="26" height="17" rx="2" fill="#ffffff" stroke="#d97706" stroke-width="2"/><path d="M185 328 L198 337 L211 328" stroke="#d97706" stroke-width="2" fill="none"/>', "postane");
    o += building(318, 314, 124, 58, "#dcfce7", "#16a34a", text(380, 343, "₺", 22, "#16a34a"), "banka");
    o += building(452, 314, 132, 58, "#f3e8ff", "#7c3aed",
      '<rect x="505" y="326" width="12" height="18" fill="#7c3aed"/><rect x="519" y="326" width="12" height="18" fill="#a78bfa"/>', "kütüphane");

    /* rota: buradan düz git, 2. sokaktan sağa dön, müze */
    o += '<path d="M280 352 L280 145 L465 145 L465 116" stroke="#f97316" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 11"/>' +
      '<path d="M454 120 L465 104 L476 120 Z" fill="#f97316"/>';

    /* buradasınız */
    o += '<circle cx="280" cy="360" r="10" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>' +
      '<rect x="228" y="376" width="104" height="20" rx="10" fill="#dc2626"/>' + text(280, 390.5, "Buradasınız", 12, "#ffffff");

    return '<svg class="scene-svg" viewBox="0 0 600 400" role="img" aria-label="Şehir haritası">' + o + "</svg>";
  }

  /* ---------- Nerede / nereye / nereden ---------- */
  function person(x) {
    return '<circle cx="' + x + '" cy="36" r="5" fill="currentColor"/><path d="M' + (x - 7) + " 60 Q" + (x - 7) + " 44 " + x + " 44 Q" + (x + 7) + " 44 " + (x + 7) + ' 60 Z" fill="currentColor"/>';
  }
  function caseIcon(kind) {
    var b =
      '<path d="M54 24 L76 10 L98 24 Z" fill="#a8a29e"/>' +
      '<rect x="57" y="24" width="38" height="38" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2"/>';
    var o = "";
    if (kind === "nerede") o = b + person(76);
    if (kind === "nereye") o = b + person(12) +
      '<path d="M24 50 L54 50" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><path d="M50 43 L60 50 L50 57 Z" fill="#f97316"/>';
    if (kind === "nereden") o = b + person(12) +
      '<path d="M30 50 L58 50" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><path d="M32 43 L22 50 L32 57 Z" fill="#f97316"/>';
    return '<svg class="case-svg" viewBox="0 0 100 66" aria-hidden="true">' + o + "</svg>";
  }

  /* ---------- Yön okları ---------- */
  var ARROWS = {
    duz: '<path d="M50 84 L50 36" /><polygon points="35,40 50,18 65,40"/>',
    sag: '<path d="M38 84 L38 52 Q38 38 52 38 L64 38"/><polygon points="62,23 84,38 62,53"/>',
    sol: '<path d="M62 84 L62 52 Q62 38 48 38 L36 38"/><polygon points="38,23 16,38 38,53"/>',
    geri: '<path d="M32 84 L32 46 Q32 24 50 24 Q68 24 68 46 L68 58"/><polygon points="53,56 68,78 83,56"/>',
    karsi: '<g stroke="none" fill="#ffffff"><rect x="18" y="58" width="8" height="30"/><rect x="32" y="58" width="8" height="30"/><rect x="46" y="58" width="8" height="30"/><rect x="60" y="58" width="8" height="30"/><rect x="74" y="58" width="8" height="30"/></g>' +
      '<path d="M14 36 L70 36"/><polygon points="66,21 88,36 66,51"/>'
  };
  function arrow(kind) {
    var bg = kind === "karsi" ? '<rect x="8" y="54" width="84" height="38" rx="4" fill="#94a3b8"/>' : "";
    return (
      '<svg class="dir-svg" viewBox="0 0 100 100" aria-hidden="true">' +
      '<rect width="100" height="100" rx="18" fill="#f8fafc"/>' + bg +
      '<g stroke="currentColor" stroke-width="9" fill="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
      ARROWS[kind].replace(/<path /g, '<path fill="none" ') + "</g></svg>"
    );
  }

  /* ---------- Ulaşım araçları ---------- */
  function wheel(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#1f2937"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.4 + '" fill="#9ca3af"/>';
  }
  function car(color, sign) {
    return (
      (sign ? '<rect x="42" y="24" width="24" height="9" rx="2" fill="#1f2937"/>' + text(54, 31, "TAKSİ", 6.5, "#facc15") : "") +
      '<path d="M8 66 L10 52 Q12 45 20 44 L30 43 L40 33 L68 33 L78 43 L86 45 Q92 47 92 54 L92 66 Z" fill="' + color + '"/>' +
      '<path d="M42 37 L52 37 L52 44 L34 44 Z M56 37 L66 37 L73 44 L56 44 Z" fill="#bfdbfe"/>' +
      wheel(26, 67, 9) + wheel(74, 67, 9)
    );
  }
  var RAILS = '<rect x="4" y="80" width="92" height="3" fill="#6b7280"/>';
  var VEHICLES = {
    otobus:
      '<rect x="6" y="28" width="88" height="40" rx="8" fill="#2563eb"/>' +
      '<g fill="#bfdbfe"><rect x="12" y="34" width="13" height="14" rx="2"/><rect x="29" y="34" width="13" height="14" rx="2"/><rect x="46" y="34" width="13" height="14" rx="2"/><rect x="63" y="34" width="13" height="14" rx="2"/><rect x="80" y="34" width="10" height="22" rx="2"/></g>' +
      '<rect x="6" y="56" width="74" height="4" fill="#facc15"/>' + wheel(24, 70, 8) + wheel(74, 70, 8),
    metro:
      '<rect x="6" y="30" width="88" height="42" rx="10" fill="#e5e7eb" stroke="#9ca3af" stroke-width="1.5"/>' +
      '<g fill="#1e3a8a"><rect x="14" y="38" width="16" height="14" rx="2"/><rect x="36" y="38" width="16" height="14" rx="2"/><rect x="58" y="38" width="16" height="14" rx="2"/></g>' +
      '<rect x="6" y="58" width="88" height="5" fill="#dc2626"/>' +
      '<rect x="78" y="36" width="12" height="12" rx="2" fill="#1d4ed8"/>' + text(84, 46, "M", 9, "#ffffff") +
      '<circle cx="24" cy="76" r="4" fill="#374151"/><circle cx="76" cy="76" r="4" fill="#374151"/>' + RAILS,
    tramvay:
      '<path d="M2 14 L98 14" stroke="#374151" stroke-width="1.5"/><path d="M40 34 L50 16 L60 34" stroke="#374151" stroke-width="2" fill="none"/>' +
      '<rect x="8" y="34" width="84" height="38" rx="8" fill="#dc2626"/>' +
      '<g fill="#fee2e2"><rect x="15" y="41" width="16" height="15" rx="2"/><rect x="36" y="41" width="12" height="26" rx="2"/><rect x="53" y="41" width="16" height="15" rx="2"/><rect x="74" y="41" width="12" height="15" rx="2"/></g>' +
      '<circle cx="24" cy="76" r="4" fill="#374151"/><circle cx="76" cy="76" r="4" fill="#374151"/>' + RAILS,
    taksi: car("#facc15", true),
    araba: car("#ef4444", false),
    dolmus:
      '<path d="M6 70 L6 34 Q6 26 14 26 L74 26 Q82 26 86 34 L94 50 L94 70 Z" fill="#facc15"/>' +
      '<g fill="#bfdbfe"><rect x="12" y="32" width="15" height="14" rx="2"/><rect x="31" y="32" width="15" height="14" rx="2"/><rect x="50" y="32" width="15" height="14" rx="2"/><path d="M70 32 L80 32 L86 46 L70 46 Z"/></g>' +
      '<rect x="6" y="52" width="88" height="6" fill="#1f2937"/>' + text(42, 57.5, "DOLMUŞ", 6, "#facc15") +
      wheel(24, 70, 8) + wheel(76, 70, 8),
    vapur:
      '<rect x="55" y="22" width="10" height="16" fill="#dc2626"/><rect x="55" y="20" width="10" height="4" fill="#1f2937"/>' +
      '<rect x="22" y="38" width="56" height="18" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<g fill="#1e3a8a"><circle cx="32" cy="47" r="3"/><circle cx="44" cy="47" r="3"/><circle cx="56" cy="47" r="3"/><circle cx="68" cy="47" r="3"/></g>' +
      '<path d="M6 56 L94 56 L84 74 L16 74 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="2"/>' +
      '<rect x="12" y="62" width="76" height="4" fill="#dc2626"/>' +
      '<path d="M0 78 Q12 72 25 78 T50 78 T75 78 T100 78 L100 100 L0 100 Z" fill="#38bdf8"/>',
    bisiklet:
      '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="26" cy="64" r="16" stroke="#1f2937" stroke-width="4"/><circle cx="74" cy="64" r="16" stroke="#1f2937" stroke-width="4"/>' +
      '<path d="M26 64 L42 40 L66 40 L74 64 M42 40 L50 64 L26 64 M50 64 L66 40" stroke="#16a34a" stroke-width="4"/>' +
      '<path d="M66 40 L62 28 L72 28 M42 40 L40 32 M34 32 L46 32" stroke="#1f2937" stroke-width="4"/></g>',
    tren:
      '<path d="M6 72 L6 44 Q6 36 14 36 L66 36 Q88 40 94 64 L94 72 Z" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>' +
      '<rect x="6" y="58" width="88" height="5" fill="#dc2626"/>' +
      '<g fill="#1e3a8a"><rect x="14" y="43" width="14" height="10" rx="2"/><rect x="32" y="43" width="14" height="10" rx="2"/><rect x="50" y="43" width="14" height="10" rx="2"/><path d="M70 42 L80 44 Q86 48 88 54 L70 54 Z"/></g>' +
      '<circle cx="22" cy="76" r="4" fill="#374151"/><circle cx="74" cy="76" r="4" fill="#374151"/>' + RAILS,
    ucak:
      '<path d="M14 50 L6 30 L18 30 L30 46 Z" fill="#2563eb"/>' +
      '<ellipse cx="50" cy="52" rx="42" ry="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<path d="M44 54 L28 78 L40 78 L62 54 Z" fill="#cbd5e1"/>' +
      '<g fill="#1e3a8a"><circle cx="36" cy="49" r="2"/><circle cx="44" cy="49" r="2"/><circle cx="52" cy="49" r="2"/><circle cx="60" cy="49" r="2"/><circle cx="68" cy="49" r="2"/></g>' +
      '<path d="M82 46 Q90 48 92 52 L82 52 Z" fill="#1e3a8a"/>'
  };
  function vehicle(key, bg) {
    return '<svg class="job-svg" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' + (bg || "#f8fafc") + '"/>' + VEHICLES[key] + "</svg>";
  }

  window.CITY_ART = {
    map: map, caseIcon: caseIcon, arrow: arrow, vehicle: vehicle,
    hasVehicle: function (k) { return !!VEHICLES[k]; }
  };
})();
