/* Saat ve mevsim çizimleri */
(function () {
  "use strict";

  var FONT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" text-anchor="middle"';

  /* Akrep ve yelkovanlı saat: clock(3, 15) → 3:15 */
  function clock(h, m) {
    var hourAngle = ((h % 12) + m / 60) * 30;
    var minuteAngle = m * 6;
    var ticks = "";
    for (var i = 0; i < 60; i++) {
      var big = i % 5 === 0;
      ticks += '<line x1="50" y1="' + (big ? 9 : 10) + '" x2="50" y2="' + (big ? 16 : 13) + '" stroke="' + (big ? "#1f1b16" : "#d6d3d1") +
        '" stroke-width="' + (big ? 2.4 : 1) + '" transform="rotate(' + i * 6 + ' 50 50)"/>';
    }
    var numbers = [[12, 50, 27], [3, 75, 53.5], [6, 50, 80], [9, 25, 53.5]].map(function (n) {
      return '<text x="' + n[1] + '" y="' + n[2] + '" font-size="10" ' + FONT + ' fill="#1f1b16">' + n[0] + "</text>";
    }).join("");
    return (
      '<svg class="clock-svg" viewBox="0 0 100 100" role="img" aria-label="' + h + ":" + (m < 10 ? "0" : "") + m + '">' +
      '<circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#1f1b16" stroke-width="4"/>' +
      ticks + numbers +
      /* akrep (kısa) */
      '<line x1="50" y1="50" x2="50" y2="29" stroke="#1f1b16" stroke-width="5" stroke-linecap="round" transform="rotate(' + hourAngle + ' 50 50)"/>' +
      /* yelkovan (uzun, renkli) */
      '<line x1="50" y1="54" x2="50" y2="17" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" transform="rotate(' + minuteAngle + ' 50 50)"/>' +
      '<circle cx="50" cy="50" r="3.5" fill="currentColor"/>' +
      "</svg>"
    );
  }

  /* Mevsim resimleri */
  var SEASONS = {
    ilkbahar:
      '<rect width="100" height="100" fill="#ecfdf5"/>' +
      '<rect y="78" width="100" height="22" fill="#86efac"/>' +
      '<path d="M50 80 L50 46" stroke="#16a34a" stroke-width="3"/>' +
      '<path d="M50 66 Q38 60 36 50 Q46 54 50 64 Z" fill="#22c55e"/>' +
      '<g fill="#f472b6"><circle cx="50" cy="30" r="8"/><circle cx="61" cy="38" r="8"/><circle cx="57" cy="50" r="8"/><circle cx="43" cy="50" r="8"/><circle cx="39" cy="38" r="8"/></g>' +
      '<circle cx="50" cy="41" r="6.5" fill="#facc15"/>' +
      '<g fill="#fbcfe8"><circle cx="18" cy="74" r="4"/><circle cx="82" cy="72" r="4"/></g>',
    yaz:
      '<rect width="100" height="100" fill="#e0f2fe"/>' +
      '<g stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round">' +
      '<path d="M50 12 L50 20"/><path d="M50 56 L50 64"/><path d="M24 38 L32 38"/><path d="M68 38 L76 38"/>' +
      '<path d="M32 20 L37 25"/><path d="M63 51 L68 56"/><path d="M68 20 L63 25"/><path d="M37 51 L32 56"/></g>' +
      '<circle cx="50" cy="38" r="13" fill="#facc15"/>' +
      '<path d="M0 74 Q12 68 25 74 T50 74 T75 74 T100 74 L100 100 L0 100 Z" fill="#38bdf8"/>' +
      '<path d="M0 84 Q12 78 25 84 T50 84 T75 84 T100 84 L100 100 L0 100 Z" fill="#0ea5e9"/>',
    sonbahar:
      '<rect width="100" height="100" fill="#fff7ed"/>' +
      '<path d="M50 18 C70 28 76 50 62 66 C56 72 50 74 50 74 C50 74 44 72 38 66 C24 50 30 28 50 18 Z" fill="#ea580c"/>' +
      '<path d="M50 22 L50 86 M50 40 L62 32 M50 52 L64 46 M50 40 L38 32 M50 52 L36 46" stroke="#9a3412" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M16 70 C24 66 30 72 26 80 C20 80 16 76 16 70 Z" fill="#f59e0b"/>' +
      '<path d="M78 76 C86 72 92 78 88 86 C82 86 78 82 78 76 Z" fill="#dc2626"/>',
    kis:
      '<rect width="100" height="100" fill="#eff6ff"/>' +
      '<rect y="80" width="100" height="20" fill="#ffffff"/>' +
      '<circle cx="50" cy="66" r="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<circle cx="50" cy="38" r="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<rect x="40" y="18" width="20" height="10" rx="1" fill="#1f2937"/><rect x="35" y="27" width="30" height="4" rx="1" fill="#1f2937"/>' +
      '<circle cx="46" cy="36" r="1.6" fill="#1f2937"/><circle cx="54" cy="36" r="1.6" fill="#1f2937"/>' +
      '<path d="M50 40 L60 42 L50 43 Z" fill="#f97316"/>' +
      '<path d="M38 48 Q50 54 62 48 L62 52 Q50 58 38 52 Z" fill="#dc2626"/>' +
      '<g fill="#93c5fd"><circle cx="14" cy="18" r="2.5"/><circle cx="84" cy="14" r="2.5"/><circle cx="22" cy="46" r="2"/><circle cx="80" cy="42" r="2"/><circle cx="12" cy="66" r="2"/><circle cx="88" cy="64" r="2.5"/></g>'
  };

  function season(key) {
    return '<svg class="job-svg" viewBox="0 0 100 100" aria-hidden="true">' + SEASONS[key] + "</svg>";
  }

  window.TIME_ART = { clock: clock, season: season };
})();
