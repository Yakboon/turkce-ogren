/* Basit şemalar: kişi zamirleri ve bu / şu / o */
(function () {
  "use strict";

  var HL = "currentColor";   // vurgulanan kişi (CSS ile seviye rengi)
  var GR = "#d6d3d1";        // diğer kişiler

  /* Piyon biçiminde basit insan */
  function pawn(x, fill) {
    /* beyaz kenar: grup hâlinde kişiler birbirinden ayrılsın */
    var edge = ' stroke="#ffffff" stroke-width="2.5"';
    return (
      '<circle cx="' + x + '" cy="34" r="10" fill="' + fill + '"' + edge + "/>" +
      '<path d="M' + (x - 15) + " 84 Q" + (x - 15) + " 52 " + x + " 52 Q" + (x + 15) + " 52 " + (x + 15) + ' 84 Z" fill="' + fill + '"' + edge + "/>"
    );
  }

  /* v: 1 = gri, 2 = tek kişi vurgulu, 3 = grup vurgulu */
  function group(x, v) {
    if (v === 3) return pawn(x + 24, HL) + pawn(x, HL);
    return pawn(x, v === 2 ? HL : GR);
  }

  /* Konuşan (sol), dinleyen (orta), başkası (sağ) */
  var SPEC = {
    ben:   { s: 2, l: 1, o: 1 },
    sen:   { s: 1, l: 2, o: 1 },
    o:     { s: 1, l: 1, o: 2 },
    biz:   { s: 3, l: 1, o: 1 },
    siz:   { s: 1, l: 3, o: 1 },
    onlar: { s: 1, l: 1, o: 3 }
  };

  function pronoun(p) {
    var sp = SPEC[p];
    return (
      '<svg class="pronoun-svg" viewBox="0 0 230 90" aria-hidden="true">' +
      /* konuşanın konuşma balonu */
      '<rect x="36" y="2" width="30" height="16" rx="7" fill="#ffffff" stroke="#a8a29e" stroke-width="1.5"/>' +
      '<path d="M40 17 L37 24 L46 17" fill="#ffffff" stroke="#a8a29e" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<g fill="#a8a29e"><circle cx="44" cy="10" r="1.8"/><circle cx="51" cy="10" r="1.8"/><circle cx="58" cy="10" r="1.8"/></g>' +
      group(30, sp.s) + group(112, sp.l) + group(186, sp.o) +
      "</svg>"
    );
  }

  /* Tom ve ona yakın, biraz uzak ve uzak üç top */
  function distance() {
    var balls = [
      { x: 200, r: 26, c: "#ef4444", t: "bu", d: "yakın" },
      { x: 365, r: 19, c: "#f59e0b", t: "şu", d: "biraz uzak" },
      { x: 535, r: 13, c: "#3b82f6", t: "o", d: "uzak" }
    ];
    var font = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" text-anchor="middle"';
    return (
      '<svg class="scene-svg" viewBox="0 0 600 190" role="img" aria-label="bu yakın, şu biraz uzak, o uzak">' +
      '<rect width="600" height="190" fill="#f0f9ff"/>' +
      '<rect y="150" width="600" height="40" fill="#e7e5e4"/>' +
      '<g transform="translate(0 60) scale(1.3)">' + window.CHARACTERS.tom.person + "</g>" +
      '<path d="M140 120 L560 120" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
      balls.map(function (b) {
        return (
          '<circle cx="' + b.x + '" cy="' + (150 - b.r) + '" r="' + b.r + '" fill="' + b.c + '"/>' +
          '<ellipse cx="' + (b.x - b.r * 0.35) + '" cy="' + (150 - b.r * 1.35) + '" rx="' + b.r * 0.25 + '" ry="' + b.r * 0.18 + '" fill="#ffffff" opacity=".5"/>' +
          '<text x="' + b.x + '" y="' + (150 - 2 * b.r - 16) + '" font-size="30" font-weight="800" fill="#1f1b16" ' + font + ">" + b.t + "</text>" +
          '<text x="' + b.x + '" y="175" font-size="15" font-weight="700" fill="#6b6258" ' + font + ">" + b.d + "</text>"
        );
      }).join("") +
      "</svg>"
    );
  }

  window.PICTO = { pronoun: pronoun, distance: distance };
})();
