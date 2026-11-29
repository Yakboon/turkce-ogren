/* Hava durumu simgeleri ve kıyafet çizimleri (SVG, 100x100) */
(function () {
  "use strict";

  function cloud(cx, cy, s, fill, stroke) {
    return (
      '<g transform="translate(' + cx + " " + cy + ") scale(" + s + ')" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : "") + ">" +
      '<circle cx="-14" cy="2" r="13"/><circle cx="4" cy="-6" r="17"/><circle cx="21" cy="3" r="12"/>' +
      '<rect x="-27" y="2" width="60" height="14" rx="7"/></g>' +
      /* iç çizgileri kapatmak için ikinci katman */
      (stroke ? '<g transform="translate(' + cx + " " + cy + ") scale(" + s + ')" fill="' + fill + '"><circle cx="-14" cy="2" r="12"/><circle cx="4" cy="-6" r="16"/><circle cx="21" cy="3" r="11"/><rect x="-26" y="3" width="58" height="12" rx="6"/></g>' : "")
    );
  }

  function sun(cx, cy, r) {
    var rays = "";
    for (var i = 0; i < 8; i++) {
      rays += '<line x1="' + cx + '" y1="' + (cy - r - 6) + '" x2="' + cx + '" y2="' + (cy - r - 13) + '" transform="rotate(' + i * 45 + " " + cx + " " + cy + ')"/>';
    }
    return '<g stroke="#f59e0b" stroke-width="4" stroke-linecap="round">' + rays + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#facc15"/>';
  }

  var WEATHER = {
    gunesli: sun(50, 50, 18),
    parcalibulutlu: sun(38, 38, 14) + cloud(56, 60, 0.95, "#ffffff", "#cbd5e1"),
    bulutlu: cloud(38, 40, 0.75, "#cbd5e1") + cloud(56, 58, 1, "#94a3b8"),
    yagmurlu:
      cloud(50, 38, 1, "#94a3b8") +
      '<g stroke="#3b82f6" stroke-width="4" stroke-linecap="round"><path d="M32 66 L28 76"/><path d="M46 66 L42 76"/><path d="M60 66 L56 76"/><path d="M39 80 L35 90"/><path d="M53 80 L49 90"/></g>',
    karli:
      cloud(50, 38, 1, "#cbd5e1") +
      '<g fill="#60a5fa"><circle cx="32" cy="70" r="3.5"/><circle cx="48" cy="72" r="3.5"/><circle cx="64" cy="70" r="3.5"/><circle cx="40" cy="86" r="3.5"/><circle cx="56" cy="86" r="3.5"/></g>',
    ruzgarli:
      '<g stroke="#64748b" stroke-width="5" fill="none" stroke-linecap="round">' +
      '<path d="M14 38 L62 38 Q74 38 74 28 Q74 18 64 20"/>' +
      '<path d="M14 54 L78 54 Q90 54 90 64 Q90 74 80 72"/>' +
      '<path d="M22 70 L50 70 Q60 70 60 80 Q60 88 52 86"/></g>',
    sisli:
      cloud(50, 32, 0.85, "#cbd5e1") +
      '<g stroke="#94a3b8" stroke-width="5" stroke-linecap="round"><path d="M16 60 L84 60"/><path d="M24 72 L76 72"/><path d="M16 84 L70 84"/></g>',
    firtinali:
      cloud(50, 36, 1, "#475569") +
      '<path d="M52 52 L40 72 L50 72 L44 92 L64 64 L54 64 L60 52 Z" fill="#facc15"/>' +
      '<g stroke="#3b82f6" stroke-width="4" stroke-linecap="round"><path d="M28 64 L24 74"/><path d="M74 64 L70 74"/></g>'
  };

  /* ---------- Kıyafetler ---------- */
  var CLOTHES = {
    tisort:
      '<path d="M30 22 L42 18 Q50 26 58 18 L70 22 L86 38 L75 48 L68 41 L68 84 L32 84 L32 41 L25 48 L14 38 Z" fill="#ef4444"/>' +
      '<path d="M42 18 Q50 26 58 18" stroke="#b91c1c" stroke-width="2.5" fill="none"/>',
    gomlek:
      '<path d="M30 20 L42 16 L50 24 L58 16 L70 20 L88 70 L78 74 L68 44 L68 86 L32 86 L32 44 L22 74 L12 70 Z" fill="#93c5fd"/>' +
      '<path d="M42 16 L50 30 L44 34 Z M58 16 L50 30 L56 34 Z" fill="#ffffff"/>' +
      '<path d="M50 28 L50 86" stroke="#60a5fa" stroke-width="1.5"/>' +
      '<g fill="#ffffff"><circle cx="50" cy="42" r="1.8"/><circle cx="50" cy="54" r="1.8"/><circle cx="50" cy="66" r="1.8"/><circle cx="50" cy="78" r="1.8"/></g>',
    kazak:
      '<path d="M30 20 L42 16 Q50 22 58 16 L70 20 L88 72 L76 76 L68 46 L68 86 L32 86 L32 46 L24 76 L12 72 Z" fill="#16a34a"/>' +
      '<rect x="32" y="78" width="36" height="8" fill="#15803d"/>' +
      '<path d="M32 50 L68 50 M32 58 L68 58" stroke="#bbf7d0" stroke-width="3" stroke-dasharray="4 3"/>' +
      '<path d="M42 16 Q50 22 58 16 L58 20 Q50 26 42 20 Z" fill="#15803d"/>',
    mont:
      '<path d="M28 22 Q50 8 72 22 L88 74 L76 78 L68 48 L68 88 L32 88 L32 48 L24 78 L12 74 Z" fill="#1e3a8a"/>' +
      '<g stroke="#3b82f6" stroke-width="2"><path d="M32 42 L68 42"/><path d="M32 56 L68 56"/><path d="M32 70 L68 70"/></g>' +
      '<path d="M50 20 L50 88" stroke="#e5e7eb" stroke-width="2.5"/>' +
      '<path d="M36 22 Q50 30 64 22 Q60 12 50 12 Q40 12 36 22 Z" fill="#9ca3af"/>',
    pantolon:
      '<path d="M30 14 L70 14 L76 88 L56 88 L50 36 L44 88 L24 88 Z" fill="#1d4ed8"/>' +
      '<rect x="30" y="14" width="40" height="7" fill="#1e3a8a"/>' +
      '<path d="M50 21 L50 34" stroke="#1e3a8a" stroke-width="2"/>',
    etek:
      '<path d="M36 24 L64 24 L80 80 L20 80 Z" fill="#db2777"/>' +
      '<rect x="36" y="20" width="28" height="7" rx="2" fill="#9d174d"/>' +
      '<g stroke="#9d174d" stroke-width="1.5"><path d="M42 27 L34 80"/><path d="M50 27 L50 80"/><path d="M58 27 L66 80"/></g>',
    elbise:
      '<path d="M40 14 L44 14 L46 26 L54 26 L56 14 L60 14 L62 34 L76 86 L24 86 L38 34 Z" fill="#f59e0b"/>' +
      '<rect x="38" y="34" width="24" height="5" fill="#b45309"/>' +
      '<g fill="#ffffff" opacity=".7"><circle cx="40" cy="56" r="2.5"/><circle cx="56" cy="62" r="2.5"/><circle cx="46" cy="74" r="2.5"/><circle cx="62" cy="78" r="2.5"/></g>',
    sort:
      '<path d="M26 32 L74 32 L78 70 L56 70 L50 48 L44 70 L22 70 Z" fill="#0d9488"/>' +
      '<rect x="26" y="28" width="48" height="7" fill="#115e59"/>',
    ayakkabi:
      '<path d="M12 70 L12 52 Q12 44 20 44 L38 44 Q48 54 64 56 L80 58 Q90 60 90 70 Z" fill="#ffffff" stroke="#9ca3af" stroke-width="2"/>' +
      '<path d="M12 70 L90 70 L90 76 Q90 80 86 80 L16 80 Q12 80 12 76 Z" fill="#ef4444"/>' +
      '<g stroke="#9ca3af" stroke-width="2"><path d="M40 50 L48 46"/><path d="M44 54 L52 50"/><path d="M48 58 L56 54"/></g>',
    bot:
      '<path d="M30 16 L54 16 L54 56 L78 62 Q88 64 88 74 L88 80 L30 80 Z" fill="#92400e"/>' +
      '<rect x="30" y="80" width="58" height="7" rx="2" fill="#451a03"/>' +
      '<rect x="30" y="16" width="24" height="8" fill="#78350f"/>',
    corap:
      '<path d="M38 12 L60 12 L60 56 L76 64 Q86 72 78 82 L56 84 Q40 84 38 70 Z" fill="#a78bfa"/>' +
      '<g fill="#ffffff"><rect x="38" y="18" width="22" height="4"/><rect x="38" y="26" width="22" height="4"/></g>' +
      '<path d="M66 70 Q80 70 80 80" stroke="#7c3aed" stroke-width="3" fill="none"/>',
    sapka:
      '<ellipse cx="50" cy="64" rx="40" ry="10" fill="#a16207"/>' +
      '<path d="M28 62 Q28 30 50 30 Q72 30 72 62 Z" fill="#ca8a04"/>' +
      '<path d="M29 54 L71 54 L72 60 L28 60 Z" fill="#1f2937"/>',
    bere:
      '<path d="M22 64 Q22 26 50 26 Q78 26 78 64 Z" fill="#dc2626"/>' +
      '<rect x="20" y="60" width="60" height="14" rx="4" fill="#b91c1c"/>' +
      '<g stroke="#fecaca" stroke-width="2"><path d="M30 62 L30 72"/><path d="M40 62 L40 72"/><path d="M50 62 L50 72"/><path d="M60 62 L60 72"/><path d="M70 62 L70 72"/></g>' +
      '<circle cx="50" cy="22" r="8" fill="#ffffff"/>',
    atki:
      '<path d="M20 24 Q50 40 80 24 L80 36 Q50 52 20 36 Z" fill="#f97316"/>' +
      '<path d="M58 40 L66 40 L70 82 L60 82 Z" fill="#f97316"/>' +
      '<g stroke="#ffffff" stroke-width="2.5"><path d="M60 52 L67 52"/><path d="M61 64 L68 64"/></g>' +
      '<g stroke="#ea580c" stroke-width="2"><path d="M61 82 L60 90"/><path d="M65 82 L65 90"/><path d="M69 82 L70 90"/></g>',
    eldiven:
      '<path d="M32 86 L32 46 Q32 28 46 28 Q60 28 60 44 L60 50 Q66 44 72 50 Q76 56 66 66 L66 86 Z" fill="#0ea5e9"/>' +
      '<rect x="30" y="76" width="38" height="12" rx="3" fill="#0369a1"/>',
    semsiye:
      '<path d="M50 52 L50 82 Q50 90 42 90 Q36 90 36 84" stroke="#374151" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M10 52 Q12 14 50 12 Q88 14 90 52 Q80 44 70 52 Q60 44 50 52 Q40 44 30 52 Q20 44 10 52 Z" fill="#7c3aed"/>' +
      '<path d="M50 12 Q40 30 30 52 M50 12 Q60 30 70 52" stroke="#a78bfa" stroke-width="2" fill="none"/>',
    gozluk:
      '<path d="M8 40 L18 42 M92 40 L82 42" stroke="#1f2937" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M16 42 L46 42 Q46 64 31 64 Q16 64 16 42 Z" fill="#1f2937"/>' +
      '<path d="M54 42 L84 42 Q84 64 69 64 Q54 64 54 42 Z" fill="#1f2937"/>' +
      '<path d="M46 44 Q50 40 54 44" stroke="#1f2937" stroke-width="3" fill="none"/>' +
      '<path d="M22 47 L30 47 M60 47 L68 47" stroke="#ffffff" stroke-width="2.5" opacity=".5" stroke-linecap="round"/>',
    canta:
      '<path d="M36 34 Q36 18 50 18 Q64 18 64 34" stroke="#92400e" stroke-width="5" fill="none"/>' +
      '<rect x="22" y="34" width="56" height="48" rx="8" fill="#b45309"/>' +
      '<rect x="44" y="44" width="12" height="8" rx="2" fill="#fde68a"/>'
  };

  function svg(content, bg) {
    return '<svg class="job-svg" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' + (bg || "#f8fafc") + '"/>' + content + "</svg>";
  }

  window.WEATHER_ART = {
    weather: function (k, bg) { return svg(WEATHER[k], bg || "#f0f9ff"); },
    weatherSmall: function (k) { return '<svg class="weather-small" viewBox="0 0 100 100" aria-hidden="true">' + WEATHER[k] + "</svg>"; },
    clothes: function (k, bg) { return svg(CLOTHES[k], bg); },
    hasWeather: function (k) { return !!WEATHER[k]; },
    hasClothes: function (k) { return !!CLOTHES[k]; }
  };
})();
