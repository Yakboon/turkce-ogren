/* Kahvaltılık ürün çizimleri (SVG, 100x100) */
(function () {
  "use strict";

  var TEXT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" text-anchor="middle"';

  function jar(lid, body, label, word) {
    return (
      '<rect x="31" y="30" width="38" height="10" rx="3" fill="' + lid + '"/>' +
      '<rect x="27" y="39" width="46" height="44" rx="9" fill="' + body + '"/>' +
      '<rect x="32" y="52" width="36" height="18" rx="3" fill="' + label + '"/>' +
      '<text x="50" y="65" font-size="9" ' + TEXT + ' fill="' + lid + '">' + word + "</text>" +
      '<rect x="31" y="44" width="5" height="30" rx="2.5" fill="#ffffff" opacity=".35"/>'
    );
  }

  var FOOD = {
    peynir:
      '<ellipse cx="50" cy="74" rx="38" ry="8" fill="#e2e8f0"/>' +
      '<path d="M22 48 L64 41 L80 49 L38 56 Z" fill="#fffef7" stroke="#e7dfc0" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M22 48 L38 56 L38 74 L22 66 Z" fill="#f3edd6" stroke="#e7dfc0" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M38 56 L80 49 L80 67 L38 74 Z" fill="#fbf7e8" stroke="#e7dfc0" stroke-width="1.5" stroke-linejoin="round"/>',

    zeytin:
      '<path d="M17 56 L83 56 Q81 84 50 84 Q19 84 17 56 Z" fill="#7dd3fc"/>' +
      '<ellipse cx="50" cy="56" rx="33" ry="7" fill="#bae6fd"/>' +
      '<g fill="#27272a"><ellipse cx="35" cy="53" rx="6" ry="4.6"/><ellipse cx="47" cy="50" rx="6" ry="4.6"/>' +
      '<ellipse cx="60" cy="52" rx="6" ry="4.6"/><ellipse cx="41" cy="57" rx="6" ry="4.6"/><ellipse cx="55" cy="57" rx="6" ry="4.6"/></g>' +
      '<ellipse cx="68" cy="56" rx="6" ry="4.6" fill="#65a30d"/>' +
      '<g fill="#ffffff" opacity=".55"><circle cx="33" cy="51.5" r="1.3"/><circle cx="45" cy="48.5" r="1.3"/><circle cx="58" cy="50.5" r="1.3"/></g>',

    ekmek:
      '<path d="M14 64 C14 38 86 38 86 64 C86 74 14 74 14 64 Z" fill="#d97706"/>' +
      '<path d="M18 64 C18 46 82 46 82 64" stroke="#b45309" stroke-width="2" fill="none" opacity=".4"/>' +
      '<path d="M33 49 L39 60 M47 46 L53 58 M61 48 L66 59" stroke="#fcd34d" stroke-width="3.5" stroke-linecap="round"/>',

    yumurta:
      '<rect x="18" y="66" width="64" height="14" rx="4" fill="#d6c7a1"/>' +
      '<ellipse cx="38" cy="54" rx="14" ry="18" fill="#fde7c4" stroke="#e8cf9f" stroke-width="1.5"/>' +
      '<ellipse cx="62" cy="56" rx="14" ry="18" fill="#ffffff" stroke="#e5e7eb" stroke-width="1.5"/>' +
      '<ellipse cx="33" cy="47" rx="3" ry="5" fill="#ffffff" opacity=".6"/>',

    domates:
      '<circle cx="50" cy="58" r="25" fill="#ef4444"/>' +
      '<ellipse cx="40" cy="49" rx="6" ry="8" fill="#fca5a5" opacity=".55"/>' +
      '<path d="M50 36 L55 31 L56 38 L63 37 L58 42 L50 40 L42 42 L37 37 L44 38 L45 31 Z" fill="#16a34a"/>' +
      '<path d="M50 36 L51 28" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/>',

    salatalik:
      '<rect x="16" y="46" width="68" height="20" rx="10" fill="#15803d" transform="rotate(-22 50 56)"/>' +
      '<rect x="20" y="49" width="60" height="5" rx="2.5" fill="#4ade80" opacity=".6" transform="rotate(-22 50 56)"/>' +
      '<g fill="#bbf7d0" transform="rotate(-22 50 56)"><circle cx="30" cy="59" r="1.2"/><circle cx="42" cy="61" r="1.2"/><circle cx="55" cy="59" r="1.2"/><circle cx="68" cy="61" r="1.2"/></g>',

    bal: jar("#a16207", "#f59e0b", "#fef3c7", "BAL"),

    recel: jar("#dc2626", "#be123c", "#ffffff", "REÇEL"),

    tereyagi:
      '<path d="M16 62 L50 76 L86 60 L52 48 Z" fill="#dbeafe"/>' +
      '<path d="M26 52 L52 43 L76 52 L50 61 Z" fill="#fef9c3"/>' +
      '<path d="M26 52 L50 61 L50 72 L26 63 Z" fill="#facc15"/>' +
      '<path d="M50 61 L76 52 L76 63 L50 72 Z" fill="#fde047"/>',

    cay:
      '<ellipse cx="50" cy="80" rx="26" ry="6" fill="#dc2626"/>' +
      '<ellipse cx="50" cy="78.5" rx="17" ry="3.5" fill="#fecaca"/>' +
      '<path d="M37 27 L63 27 C63 38 56 44 56 51 C56 58 63 64 63 77 L37 77 C37 64 44 58 44 51 C44 44 37 38 37 27 Z" fill="#b91c1c"/>' +
      '<path d="M37 27 L63 27 L62.6 33 L37.4 33 Z" fill="#fde2e2"/>' +
      '<path d="M41 36 C41 42 46 46 46 51" stroke="#ffffff" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/>',

    sut:
      '<path d="M40 25 L60 25 L60 35 L68 47 L68 82 Q68 86 64 86 L36 86 Q32 86 32 82 L32 47 L40 35 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<rect x="38.5" y="19" width="23" height="8" rx="2" fill="#2563eb"/>' +
      '<rect x="32.8" y="55" width="34.4" height="17" fill="#bfdbfe"/>' +
      '<text x="50" y="67.5" font-size="10" ' + TEXT + ' fill="#1d4ed8">SÜT</text>',

    sucuk:
      '<path d="M30 30 Q50 20 70 30" stroke="#a8a29e" stroke-width="1.8" fill="none"/>' +
      '<path d="M30 32 C26 70 40 84 50 84 C60 84 74 70 70 32" stroke="#9f1239" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<g fill="#fecdd3"><circle cx="31" cy="50" r="1.5"/><circle cx="36" cy="66" r="1.5"/><circle cx="48" cy="78" r="1.5"/><circle cx="62" cy="74" r="1.5"/><circle cx="68" cy="56" r="1.5"/><circle cx="70" cy="40" r="1.5"/></g>'
  };

  function icon(key, bg) {
    return (
      '<svg class="food-svg" viewBox="0 0 100 100" aria-hidden="true">' +
      '<rect width="100" height="100" fill="' + (bg || "#f8fafc") + '"/>' +
      FOOD[key] +
      "</svg>"
    );
  }

  window.FOOD_ART = { icon: icon, has: function (k) { return !!FOOD[k]; } };
})();
