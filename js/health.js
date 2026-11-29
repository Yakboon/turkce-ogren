/* Vücut şeması: etiketli insan çizimi */
(function () {
  "use strict";

  var FONT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" text-anchor="middle"';
  var SKIN = "#f3cfb0", SHIRT = "#14b8a6", PANTS = "#1e3a8a";

  /* [etiket, etiket y, nokta x, nokta y, taraf] */
  var LABELS = [
    ["saç", 34, 272, 50, "L"],
    ["göz", 78, 285, 86, "L"],
    ["kulak", 122, 256, 92, "L"],
    ["boyun", 166, 290, 140, "L"],
    ["kol", 230, 228, 230, "L"],
    ["el", 318, 206, 322, "L"],
    ["diz", 380, 276, 380, "L"],
    ["baş", 34, 330, 56, "R"],
    ["burun", 92, 300, 100, "R"],
    ["ağız", 134, 300, 114, "R"],
    ["omuz", 178, 360, 168, "R"],
    ["karın", 250, 300, 250, "R"],
    ["bacak", 340, 326, 340, "R"],
    ["ayak", 446, 336, 450, "R"]
  ];

  function body() {
    var o = '<rect width="600" height="480" fill="#f0fdfa"/>';

    /* bacaklar ve ayaklar */
    o += '<rect x="252" y="290" width="44" height="150" rx="10" fill="' + PANTS + '"/>' +
      '<rect x="304" y="290" width="44" height="150" rx="10" fill="' + PANTS + '"/>' +
      '<ellipse cx="270" cy="450" rx="28" ry="11" fill="#1f2937"/><ellipse cx="330" cy="450" rx="28" ry="11" fill="#1f2937"/>';
    /* kollar */
    o += '<path d="M246 168 L222 290" stroke="' + SHIRT + '" stroke-width="30" stroke-linecap="round"/>' +
      '<path d="M354 168 L378 290" stroke="' + SHIRT + '" stroke-width="30" stroke-linecap="round"/>' +
      '<path d="M221 290 L212 312" stroke="' + SKIN + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M379 290 L388 312" stroke="' + SKIN + '" stroke-width="22" stroke-linecap="round"/>' +
      '<circle cx="208" cy="322" r="15" fill="' + SKIN + '"/><circle cx="392" cy="322" r="15" fill="' + SKIN + '"/>';
    /* gövde ve boyun */
    o += '<rect x="288" y="120" width="24" height="34" rx="8" fill="#e8bb96"/>' +
      '<path d="M236 168 Q240 150 270 148 L330 148 Q360 150 364 168 L354 300 L246 300 Z" fill="' + SHIRT + '"/>' +
      '<path d="M286 148 Q300 164 314 148" stroke="#0f766e" stroke-width="3" fill="none"/>';
    /* baş */
    o += '<circle cx="256" cy="92" r="9" fill="' + SKIN + '"/><circle cx="344" cy="92" r="9" fill="' + SKIN + '"/>' +
      '<ellipse cx="300" cy="88" rx="44" ry="48" fill="' + SKIN + '"/>' +
      '<path d="M256 82 C252 44 280 36 302 38 C328 38 350 52 344 82 C336 64 318 58 300 60 C282 58 264 66 256 82 Z" fill="#8b5a2b"/>' +
      '<circle cx="285" cy="86" r="4.5" fill="#1f1b16"/><circle cx="315" cy="86" r="4.5" fill="#1f1b16"/>' +
      '<path d="M300 92 L296 104 L303 104" stroke="#c98e66" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M288 114 Q300 124 312 114" stroke="#1f1b16" stroke-width="3" fill="none" stroke-linecap="round"/>';

    /* etiketler ve çizgiler */
    LABELS.forEach(function (l) {
      var left = l[4] === "L";
      var lx = left ? 110 : 490, anchor = left ? 158 : 442;
      o += '<path d="M' + anchor + " " + (l[1] - 5) + " L" + l[2] + " " + l[3] + '" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<circle cx="' + l[2] + '" cy="' + l[3] + '" r="4" fill="#0f766e" stroke="#ffffff" stroke-width="1.5"/>' +
        '<rect x="' + (lx - 48) + '" y="' + (l[1] - 19) + '" width="96" height="28" rx="14" fill="#ffffff" stroke="#99f6e4" stroke-width="2"/>' +
        '<text x="' + lx + '" y="' + l[1] + '" font-size="15" ' + FONT + ' fill="#134e4a">' + l[0] + "</text>";
    });

    return '<svg class="scene-svg" viewBox="0 0 600 480" role="img" aria-label="Vücudun bölümleri">' + o + "</svg>";
  }

  window.HEALTH_ART = { body: body };
})();
