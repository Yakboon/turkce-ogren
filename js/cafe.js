/* Kafe menüsü çizimleri (SVG, 100x100) */
(function () {
  "use strict";

  var FONT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" text-anchor="middle"';

  function glass(fill, top) {
    return (
      '<path d="M34 28 L66 28 L62 84 L38 84 Z" fill="' + fill + '" stroke="#d1d5db" stroke-width="1.5"/>' +
      (top ? '<path d="M34.3 28 L65.7 28 L65.2 36 L34.8 36 Z" fill="' + top + '"/>' : "") +
      '<path d="M40 34 L42 78" stroke="#ffffff" stroke-width="3" opacity=".5" stroke-linecap="round"/>'
    );
  }
  function plate(cy) {
    return '<ellipse cx="50" cy="' + (cy || 76) + '" rx="38" ry="8" fill="#e5e7eb"/>';
  }

  var MENU = {
    turkkahvesi:
      '<ellipse cx="46" cy="74" rx="28" ry="7" fill="#e5e7eb"/>' +
      '<path d="M66 50 Q78 52 66 64" stroke="#d1d5db" stroke-width="3.5" fill="none"/>' +
      '<path d="M30 44 L66 44 L62 70 Q48 76 34 70 Z" fill="#ffffff" stroke="#d1d5db" stroke-width="1.5"/>' +
      '<path d="M32 56 L64 56" stroke="#dc2626" stroke-width="2.5"/>' +
      '<ellipse cx="48" cy="45" rx="18" ry="4" fill="#78350f"/><ellipse cx="48" cy="45" rx="12" ry="2.4" fill="#a16207"/>' +
      '<rect x="74" y="64" width="10" height="9" rx="2" fill="#f9a8d4"/><rect x="76" y="62" width="10" height="9" rx="2" fill="#fbcfe8"/>',
    limonata:
      glass("#fef9c3", null) +
      '<path d="M56 18 L50 70" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="66" cy="30" r="10" fill="#facc15"/><circle cx="66" cy="30" r="7" fill="#fef08a"/>' +
      '<path d="M66 23 L66 37 M59 30 L73 30 M61 25 L71 35 M71 25 L61 35" stroke="#facc15" stroke-width="1"/>' +
      '<g fill="#86efac"><ellipse cx="44" cy="25" rx="6" ry="3" transform="rotate(-25 44 25)"/><ellipse cx="38" cy="27" rx="5" ry="2.6" transform="rotate(20 38 27)"/></g>',
    ayran:
      glass("#ffffff", "#f8fafc") +
      '<g fill="#e5e7eb"><circle cx="42" cy="31" r="2.5"/><circle cx="50" cy="30" r="3"/><circle cx="58" cy="32" r="2"/></g>',
    portakalsuyu:
      glass("#fb923c", null) +
      '<path d="M56 74 C64 74 70 68 70 60" stroke="#ffffff" stroke-width="0" fill="none"/>' +
      '<circle cx="66" cy="29" r="10" fill="#f97316"/><circle cx="66" cy="29" r="7" fill="#fdba74"/>' +
      '<path d="M66 22 L66 36 M59 29 L73 29" stroke="#f97316" stroke-width="1"/>',
    su:
      '<path d="M40 26 L60 26 L60 34 L68 46 L68 84 Q68 88 64 88 L36 88 Q32 88 32 84 L32 46 L40 34 Z" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<rect x="39" y="20" width="22" height="8" rx="2" fill="#0284c7"/>' +
      '<rect x="32.8" y="56" width="34.4" height="16" fill="#38bdf8"/>' + '<text x="50" y="68" font-size="9" ' + FONT + ' fill="#ffffff">SU</text>',
    sicakcikolata:
      '<path d="M40 22 Q36 28 40 32 M50 18 Q46 25 50 30 M60 22 Q56 28 60 32" stroke="#cbd5e1" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M66 46 Q80 48 80 58 Q80 68 66 68" stroke="#dc2626" stroke-width="5" fill="none"/>' +
      '<rect x="30" y="38" width="38" height="44" rx="7" fill="#dc2626"/>' +
      '<ellipse cx="49" cy="39" rx="17" ry="4" fill="#78350f"/>' +
      '<circle cx="42" cy="36" r="5" fill="#ffffff"/><circle cx="50" cy="34" r="6" fill="#ffffff"/><circle cx="57" cy="36" r="5" fill="#ffffff"/>',
    simit:
      '<circle cx="50" cy="56" r="25" fill="none" stroke="#b45309" stroke-width="15"/>' +
      '<circle cx="50" cy="56" r="25" fill="none" stroke="#d97706" stroke-width="6" stroke-dasharray="12 6" opacity=".6"/>' +
      '<g fill="#fef3c7"><ellipse cx="34" cy="40" rx="2" ry="1.2"/><ellipse cx="50" cy="32" rx="2" ry="1.2"/><ellipse cx="66" cy="40" rx="2" ry="1.2"/><ellipse cx="74" cy="56" rx="2" ry="1.2"/><ellipse cx="66" cy="72" rx="2" ry="1.2"/><ellipse cx="50" cy="80" rx="2" ry="1.2"/><ellipse cx="34" cy="72" rx="2" ry="1.2"/><ellipse cx="26" cy="56" rx="2" ry="1.2"/><ellipse cx="42" cy="36" rx="1.6" ry="1"/><ellipse cx="60" cy="78" rx="1.6" ry="1"/></g>',
    pogaca:
      plate(74) +
      '<ellipse cx="50" cy="60" rx="30" ry="18" fill="#f59e0b"/>' +
      '<ellipse cx="46" cy="52" rx="18" ry="8" fill="#fbbf24"/>' +
      '<g fill="#1f2937"><circle cx="40" cy="52" r="1.2"/><circle cx="48" cy="49" r="1.2"/><circle cx="56" cy="53" r="1.2"/><circle cx="44" cy="57" r="1.2"/><circle cx="60" cy="58" r="1.2"/></g>',
    tost:
      plate(76) +
      '<path d="M16 70 L50 26 L84 70 Z" fill="#f59e0b"/>' +
      '<path d="M24 66 L50 32 L76 66 Z" fill="#fcd34d"/>' +
      '<path d="M30 70 Q36 78 40 70 Q46 80 52 70" fill="#facc15"/>' +
      '<g stroke="#b45309" stroke-width="2.5" stroke-linecap="round"><path d="M36 58 L50 40"/><path d="M46 64 L62 44"/><path d="M58 66 L70 52"/></g>',
    menemen:
      '<rect x="6" y="50" width="16" height="7" rx="3" fill="#78350f"/><rect x="78" y="50" width="16" height="7" rx="3" fill="#78350f"/>' +
      '<ellipse cx="50" cy="56" rx="34" ry="22" fill="#b45309"/>' +
      '<ellipse cx="50" cy="54" rx="28" ry="17" fill="#ef4444"/>' +
      '<g fill="#fde047"><ellipse cx="40" cy="50" rx="9" ry="6"/><ellipse cx="60" cy="56" rx="8" ry="5"/><ellipse cx="48" cy="62" rx="6" ry="4"/></g>' +
      '<g fill="#16a34a"><rect x="60" y="44" width="8" height="3" rx="1.5"/><rect x="34" y="60" width="7" height="3" rx="1.5"/><rect x="52" y="48" width="6" height="3" rx="1.5"/></g>',
    borek:
      plate(74) +
      '<rect x="18" y="46" width="64" height="26" rx="3" fill="#fcd34d"/>' +
      '<g stroke="#f59e0b" stroke-width="1.5"><path d="M18 54 L82 54"/><path d="M18 61 L82 61"/><path d="M18 67 L82 67"/></g>' +
      '<rect x="18" y="42" width="64" height="7" rx="3" fill="#d97706"/>' +
      '<path d="M50 42 L50 72" stroke="#ffffff" stroke-width="2"/>',
    corba:
      '<path d="M14 50 L86 50 Q84 82 50 82 Q16 82 14 50 Z" fill="#ffffff" stroke="#d1d5db" stroke-width="1.5"/>' +
      '<ellipse cx="50" cy="50" rx="36" ry="8" fill="#f97316"/>' +
      '<path d="M66 46 L76 50 L68 54 Z" fill="#fde047"/>' +
      '<g fill="#ea580c"><circle cx="40" cy="49" r="1.2"/><circle cx="52" cy="51" r="1.2"/><circle cx="58" cy="48" r="1.2"/></g>' +
      '<path d="M30 48 L18 22" stroke="#9ca3af" stroke-width="3.5" stroke-linecap="round"/>',
    baklava:
      plate(74) +
      '<g stroke="#b45309" stroke-width="1.5">' +
      '<path d="M18 62 L32 46 L46 62 L32 78 Z" fill="#d97706"/><path d="M42 58 L56 42 L70 58 L56 74 Z" fill="#f59e0b"/><path d="M60 64 L72 50 L84 64 L72 78 Z" fill="#d97706"/></g>' +
      '<g fill="#84cc16"><circle cx="32" cy="60" r="3"/><circle cx="56" cy="56" r="3"/><circle cx="72" cy="62" r="3"/></g>',
    sutlac:
      '<path d="M22 50 L78 50 L72 80 L28 80 Z" fill="#b45309"/>' +
      '<ellipse cx="50" cy="50" rx="28" ry="7" fill="#fef3c7"/>' +
      '<ellipse cx="50" cy="50" rx="20" ry="4.5" fill="#d97706" opacity=".55"/>' +
      '<path d="M66 44 L74 22" stroke="#9ca3af" stroke-width="3.5" stroke-linecap="round"/>',
    dondurma:
      '<path d="M36 52 L64 52 L50 90 Z" fill="#f59e0b"/>' +
      '<path d="M40 58 L56 78 M60 58 L44 78 M38 66 L62 66" stroke="#b45309" stroke-width="1.5"/>' +
      '<circle cx="42" cy="46" r="12" fill="#f9a8d4"/><circle cx="58" cy="46" r="12" fill="#ffffff" stroke="#e5e7eb"/><circle cx="50" cy="32" r="12" fill="#92400e"/>' +
      '<circle cx="52" cy="20" r="4" fill="#dc2626"/>'
  };

  function icon(key, bg) {
    return '<svg class="food-svg" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' + (bg || "#f8fafc") + '"/>' + MENU[key] + "</svg>";
  }

  window.CAFE_ART = { icon: icon, has: function (k) { return !!MENU[k]; } };
})();
