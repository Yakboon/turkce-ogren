/* 16–20. dersler için çizimler: bayraklar, apartman katları, soy ağacı, hobiler, Marie */
(function () {
  "use strict";

  var FONT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-weight="800" text-anchor="middle"';

  /* ---------- Yeni karakter: Marie (Fransız öğrenci) ---------- */
  if (window.CHARACTERS && window.PERSON_ART) {
    window.CHARACTERS.marie = {
      name: "Marie",
      color: "#0369a1",
      bg: "#e0f2fe",
      person: window.PERSON_ART.draw({
        skin: "pale", hair: "long", hairColor: "#c2410c", outfit: "#0ea5e9",
        parts: ['<path d="M42 70 L50 79 L58 70" stroke="#ffffff" stroke-width="2.5" fill="none"/>'],
        hat: '<ellipse cx="44" cy="23" rx="16" ry="5" fill="#1f2937" transform="rotate(-10 44 23)"/><rect x="41" y="15" width="3" height="5" rx="1.5" fill="#1f2937"/>'
      })
    };
  }

  /* ---------- Bayraklar (90x60) ---------- */
  function star(cx, cy, R, r, rot) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = (rot + i * 36) * Math.PI / 180, rad = i % 2 === 0 ? R : r;
      pts.push((cx + rad * Math.cos(a)).toFixed(2) + "," + (cy + rad * Math.sin(a)).toFixed(2));
    }
    return pts.join(" ");
  }
  function hStripes(colors) {
    var h = 60 / colors.length;
    return colors.map(function (c, i) { return '<rect x="0" y="' + i * h + '" width="90" height="' + (h + 0.5) + '" fill="' + c + '"/>'; }).join("");
  }
  function vStripes(colors) {
    var w = 90 / colors.length;
    return colors.map(function (c, i) { return '<rect x="' + i * w + '" y="0" width="' + (w + 0.5) + '" height="60" fill="' + c + '"/>'; }).join("");
  }
  var FLAGS = {
    turkiye:
      '<rect width="90" height="60" fill="#E30A17"/>' +
      '<circle cx="30" cy="30" r="15" fill="#ffffff"/><circle cx="33.75" cy="30" r="12" fill="#E30A17"/>' +
      '<polygon points="' + star(47.5, 30, 7.5, 3, 180) + '" fill="#ffffff"/>',
    almanya: hStripes(["#000000", "#DD0000", "#FFCE00"]),
    ingiltere:
      '<rect width="90" height="60" fill="#012169"/>' +
      '<path d="M0 0 L90 60 M90 0 L0 60" stroke="#ffffff" stroke-width="12"/>' +
      '<path d="M0 0 L90 60 M90 0 L0 60" stroke="#C8102E" stroke-width="4"/>' +
      '<path d="M45 0 L45 60 M0 30 L90 30" stroke="#ffffff" stroke-width="18"/>' +
      '<path d="M45 0 L45 60 M0 30 L90 30" stroke="#C8102E" stroke-width="10"/>',
    fransa: vStripes(["#0055A4", "#ffffff", "#EF4135"]),
    italya: vStripes(["#009246", "#ffffff", "#CE2B37"]),
    ispanya: '<rect width="90" height="60" fill="#AA151B"/><rect y="15" width="90" height="30" fill="#F1BF00"/>',
    rusya: hStripes(["#ffffff", "#0039A6", "#D52B1E"]),
    yunanistan:
      hStripes(["#0D5EAF", "#ffffff", "#0D5EAF", "#ffffff", "#0D5EAF", "#ffffff", "#0D5EAF", "#ffffff", "#0D5EAF"]) +
      '<rect width="33.3" height="33.3" fill="#0D5EAF"/>' +
      '<rect x="13.3" y="0" width="6.7" height="33.3" fill="#ffffff"/><rect x="0" y="13.3" width="33.3" height="6.7" fill="#ffffff"/>',
    japonya: '<rect width="90" height="60" fill="#ffffff"/><circle cx="45" cy="30" r="18" fill="#BC002D"/>',
    cin:
      '<rect width="90" height="60" fill="#DE2910"/>' +
      '<polygon points="' + star(15, 15, 9, 3.6, -90) + '" fill="#FFDE00"/>' +
      [[30, 6], [36, 12], [36, 21], [30, 27]].map(function (p) {
        return '<polygon points="' + star(p[0], p[1], 3, 1.2, -90) + '" fill="#FFDE00"/>';
      }).join(""),
    amerika: (function () {
      var o = '<rect width="90" height="60" fill="#ffffff"/>';
      for (var i = 0; i < 13; i += 2) o += '<rect y="' + (i * 60 / 13) + '" width="90" height="' + (60 / 13) + '" fill="#B22234"/>';
      o += '<rect width="38" height="32.3" fill="#3C3B6E"/><g fill="#ffffff">';
      for (var r = 0; r < 5; r++) for (var c = 0; c < 6; c++) o += '<circle cx="' + (4 + c * 6) + '" cy="' + (4 + r * 6) + '" r="1.2"/>';
      return o + "</g>";
    })(),
    hollanda: hStripes(["#AE1C28", "#ffffff", "#21468B"])
  };
  function flag(key) {
    return '<svg class="flag-svg" viewBox="0 0 90 60" aria-hidden="true">' + FLAGS[key] + "</svg>";
  }

  /* ---------- Apartman katları (sıra sayıları) ---------- */
  function building() {
    var floors = [
      ["4. kat", "dördüncü kat"], ["3. kat", "üçüncü kat"], ["2. kat", "ikinci kat"],
      ["1. kat", "birinci kat"], ["zemin kat", "giriş katı"]
    ];
    var o = '<rect width="600" height="340" fill="#e0f2fe"/><rect y="318" width="600" height="22" fill="#86efac"/>';
    o += '<rect x="130" y="34" width="220" height="286" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
    o += '<rect x="120" y="22" width="240" height="16" rx="3" fill="#b45309"/>';
    floors.forEach(function (f, i) {
      var y = 40 + i * 56;
      if (i < 4) o += '<line x1="130" y1="' + (y + 56) + '" x2="350" y2="' + (y + 56) + '" stroke="#d97706" stroke-width="2"/>';
      if (i < 4) {
        [150, 205, 260, 305].forEach(function (x) {
          o += '<rect x="' + x + '" y="' + (y + 12) + '" width="30" height="30" rx="2" fill="#bae6fd" stroke="#ffffff" stroke-width="3"/>';
        });
      } else {
        o += '<rect x="220" y="' + (y + 8) + '" width="40" height="48" rx="3" fill="#92400e"/><circle cx="252" cy="' + (y + 34) + '" r="2.5" fill="#fde68a"/>';
        o += '<rect x="150" y="' + (y + 12) + '" width="30" height="30" rx="2" fill="#bae6fd" stroke="#ffffff" stroke-width="3"/>';
        o += '<rect x="300" y="' + (y + 12) + '" width="30" height="30" rx="2" fill="#bae6fd" stroke="#ffffff" stroke-width="3"/>';
      }
      var cy = y + 28;
      o += '<path d="M352 ' + cy + ' L392 ' + cy + '" stroke="#0369a1" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<rect x="396" y="' + (cy - 15) + '" width="190" height="30" rx="15" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>' +
        '<text x="491" y="' + (cy + 5) + '" font-size="14" ' + FONT + ' fill="#0c4a6e">' + f[0] + ' · <tspan font-weight="600">' + f[1] + "</tspan></text>";
    });
    /* 3. kattaki pencerede Marie */
    o += '<g transform="translate(298 98) scale(0.44)">' + (window.CHARACTERS && window.CHARACTERS.marie ? window.CHARACTERS.marie.person : "") + "</g>";
    return '<svg class="scene-svg" viewBox="0 0 600 340" role="img" aria-label="Apartmanın katları">' + o + "</svg>";
  }

  /* ---------- Ayşe'nin soy ağacı ---------- */
  function familyTree() {
    function box(x, y, name, role, color, me) {
      return (
        '<rect x="' + x + '" y="' + y + '" width="120" height="56" rx="12" fill="' + (me ? color : "#ffffff") + '" stroke="' + color + '" stroke-width="3"/>' +
        '<text x="' + (x + 60) + '" y="' + (y + 25) + '" font-size="16" ' + FONT + ' fill="' + (me ? "#ffffff" : "#1f1b16") + '">' + name + "</text>" +
        '<text x="' + (x + 60) + '" y="' + (y + 44) + '" font-size="12" ' + FONT + ' font-weight="600" fill="' + (me ? "#ffffff" : color) + '">' + role + "</text>"
      );
    }
    var L = '<g stroke="#a8a29e" stroke-width="2.5" fill="none">' +
      /* evlilik çizgileri */
      '<path d="M150 58 L160 58 M440 58 L450 58 M280 188 L320 188"/>' +
      /* baba tarafı çocukları */
      '<path d="M155 58 L155 142 M90 142 L220 142 M90 142 L90 160 M220 142 L220 160"/>' +
      /* anne tarafı çocukları */
      '<path d="M445 58 L445 142 M380 142 L510 142 M380 142 L380 160 M510 142 L510 160"/>' +
      /* Ahmet + Melisa çocukları */
      '<path d="M300 188 L300 272 M240 272 L380 272 M240 272 L240 290 M380 272 L380 290"/>' +
      /* Kemal → Can */
      '<path d="M90 216 L90 290"/></g>';
    var B = "#2563eb", A = "#db2777", M = "#16a34a";
    var o = '<rect width="600" height="360" fill="#fafaf9"/>' + L +
      '<text x="155" y="20" font-size="12" ' + FONT + ' fill="' + B + '">baba tarafı</text>' +
      '<text x="445" y="20" font-size="12" ' + FONT + ' fill="' + A + '">anne tarafı</text>' +
      box(30, 30, "Hasan", "dedesi", B) + box(160, 30, "Fatma", "babaannesi", B) +
      box(320, 30, "Mustafa", "dedesi", A) + box(450, 30, "Emine", "anneannesi", A) +
      box(30, 160, "Kemal", "amcası", B) + box(160, 160, "Ahmet", "babası", B) +
      box(320, 160, "Melisa", "annesi", A) + box(450, 160, "Selin", "teyzesi", A) +
      box(30, 290, "Can", "kuzeni", B) + box(180, 290, "Ayşe", "kendisi", M, true) + box(320, 290, "Zeynep", "kız kardeşi", M);
    return '<svg class="scene-svg" viewBox="0 0 600 360" role="img" aria-label="Ayşe\'nin soy ağacı">' + o + "</svg>";
  }

  /* ---------- Hobiler (100x100) ---------- */
  function stick(body) {
    return '<g stroke="#1f2937" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none">' + body + "</g>";
  }
  var HOBBIES = {
    yuzmek:
      '<circle cx="46" cy="44" r="11" fill="#f3cfb0"/><path d="M35 42 Q46 26 57 42 Z" fill="#dc2626"/>' +
      '<rect x="38" y="42" width="16" height="5" rx="2.5" fill="#0ea5e9"/>' +
      '<path d="M58 50 Q70 30 80 40" stroke="#f3cfb0" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M4 58 Q16 50 28 58 T52 58 T76 58 T100 58 L100 100 L0 100 Z" fill="#38bdf8"/>' +
      '<path d="M0 74 Q12 66 24 74 T48 74 T72 74 T96 74 L100 100 L0 100 Z" fill="#0ea5e9"/>',
    dans:
      '<circle cx="50" cy="22" r="9" fill="#f472b6"/>' +
      stick('<path d="M50 32 L50 58 M50 40 L32 26 M50 40 L70 30 M50 58 L36 80 M50 58 L66 72 L74 84"/>') +
      '<g fill="#a855f7"><circle cx="20" cy="54" r="4"/><rect x="23" y="36" width="2.5" height="18"/><circle cx="80" cy="52" r="4"/><rect x="83" y="34" width="2.5" height="18"/></g>',
    resim:
      '<path d="M30 90 L44 20 M70 90 L56 20 M50 18 L50 90" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="24" y="22" width="52" height="42" rx="2" fill="#ffffff" stroke="#d6d3d1" stroke-width="2"/>' +
      '<circle cx="62" cy="34" r="6" fill="#facc15"/><path d="M28 60 L42 42 L52 52 L58 46 L72 60 Z" fill="#22c55e"/>' +
      '<path d="M78 62 L90 44" stroke="#a16207" stroke-width="4" stroke-linecap="round"/><path d="M90 44 L94 38" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>',
    fotograf:
      '<rect x="14" y="34" width="72" height="46" rx="8" fill="#334155"/>' +
      '<rect x="30" y="26" width="20" height="10" rx="3" fill="#334155"/>' +
      '<circle cx="50" cy="57" r="16" fill="#93c5fd" stroke="#e2e8f0" stroke-width="5"/><circle cx="50" cy="57" r="6" fill="#1e3a8a"/>' +
      '<circle cx="74" cy="44" r="3.5" fill="#facc15"/>',
    gitar:
      '<path d="M58 40 L84 14" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="80" y="8" width="10" height="12" rx="2" fill="#451a03" transform="rotate(45 85 14)"/>' +
      '<circle cx="40" cy="64" r="22" fill="#d97706"/><circle cx="56" cy="48" r="15" fill="#d97706"/>' +
      '<circle cx="46" cy="58" r="6" fill="#451a03"/>' +
      '<path d="M30 74 L36 80" stroke="#451a03" stroke-width="4"/>',
    futbol:
      '<rect x="10" y="20" width="80" height="44" fill="none" stroke="#e5e7eb" stroke-width="4"/>' +
      '<path d="M10 20 L90 20 M10 30 L90 30 M10 40 L90 40 M10 50 L90 50 M30 20 L30 64 M50 20 L50 64 M70 20 L70 64" stroke="#e5e7eb" stroke-width="1"/>' +
      '<circle cx="56" cy="72" r="15" fill="#ffffff" stroke="#111827" stroke-width="2"/>' +
      '<path d="M56 64 l6 4.5 l-2.4 7 h-7.2 l-2.4 -7 Z" fill="#111827"/>' +
      '<rect y="86" width="100" height="14" fill="#86efac"/>',
    satranc:
      '<g>' + (function () {
        var o = "";
        for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) o += '<rect x="' + (18 + c * 16) + '" y="' + (54 + r * 9) + '" width="16" height="9" fill="' + ((r + c) % 2 ? "#78350f" : "#fde68a") + '"/>';
        return o;
      })() + "</g>" +
      '<path d="M40 54 L42 44 Q34 40 38 30 Q42 18 54 22 Q62 26 60 34 L56 36 L58 44 L60 54 Z" fill="#1f2937"/>' +
      '<circle cx="50" cy="28" r="1.8" fill="#ffffff"/>',
    balik:
      '<path d="M14 88 L72 14" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M72 14 L72 50" stroke="#64748b" stroke-width="1.5"/>' +
      '<path d="M60 58 Q72 46 84 58 Q72 70 60 58 Z" fill="#38bdf8"/><path d="M84 58 L92 52 L92 64 Z" fill="#0ea5e9"/>' +
      '<circle cx="66" cy="56" r="1.8" fill="#1f2937"/>' +
      '<path d="M0 86 Q12 80 24 86 T48 86 T72 86 T96 86 L100 100 L0 100 Z" fill="#7dd3fc"/>',
    kamp:
      '<path d="M14 80 L46 24 L78 80 Z" fill="#16a34a"/>' +
      '<path d="M46 24 L46 80 L36 80 Z" fill="#15803d"/><path d="M46 46 L40 80 L52 80 Z" fill="#1f2937"/>' +
      '<path d="M76 82 L92 82 M78 86 L90 78" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M84 78 Q78 70 84 60 Q90 70 84 78 Z" fill="#f97316"/><path d="M84 78 Q81 72 84 67 Q87 72 84 78 Z" fill="#facc15"/>' +
      '<rect y="84" width="100" height="16" fill="#bbf7d0"/>',
    yoga:
      '<rect x="14" y="84" width="72" height="6" rx="3" fill="#a78bfa"/>' +
      stick('<path d="M50 31 L50 58 M50 58 L50 84 M50 58 L40 66 L50 70 M50 38 L36 26 L46 8 M50 38 L64 26 L54 8"/>') +
      '<circle cx="50" cy="22" r="8" fill="#f3cfb0" stroke="#1f2937" stroke-width="2"/>',
    orgu:
      '<circle cx="46" cy="58" r="26" fill="#f43f5e"/>' +
      '<path d="M24 46 Q46 60 68 46 M22 60 Q46 74 70 60 M30 76 Q46 84 62 76 M34 36 Q46 46 58 36" stroke="#be123c" stroke-width="2.5" fill="none"/>' +
      '<path d="M58 12 L86 72 M80 12 L62 74" stroke="#a16207" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="58" cy="12" r="3.5" fill="#a16207"/><circle cx="80" cy="12" r="3.5" fill="#a16207"/>' +
      '<path d="M70 66 Q80 80 92 84" stroke="#f43f5e" stroke-width="2.5" fill="none"/>'
  };
  function hobby(key, bg) {
    return '<svg class="job-svg" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' + (bg || "#f8fafc") + '"/>' + HOBBIES[key] + "</svg>";
  }

  window.EXTRA_ART = {
    flag: flag, hasFlag: function (k) { return !!FLAGS[k]; },
    building: building, familyTree: familyTree,
    hobby: hobby, hasHobby: function (k) { return !!HOBBIES[k]; }
  };
})();
