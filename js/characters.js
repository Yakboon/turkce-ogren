/* Derslerde kullanılan karakterler (çizimler SVG olarak) */
(function () {
  "use strict";

  /* Ortak yüz parçaları: gözler, yanaklar, gülümseme */
  var FACE =
    '<circle cx="43" cy="46" r="2.3" fill="#1f1b16"/>' +
    '<circle cx="57" cy="46" r="2.3" fill="#1f1b16"/>' +
    '<circle cx="38" cy="52" r="3" fill="#f87171" opacity=".35"/>' +
    '<circle cx="62" cy="52" r="3" fill="#f87171" opacity=".35"/>' +
    '<path d="M44 54 Q50 59 56 54" stroke="#1f1b16" stroke-width="2.2" fill="none" stroke-linecap="round"/>';

  var CHARACTERS = {
    tom: {
      name: "Tom",
      color: "#1d4ed8",
      bg: "#dbeafe",
      /* 100x100 alana çizilmiş kişi */
      person:
        '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="#2563eb"/>' +
        '<path d="M42 70 L50 80 L58 70 Z" fill="#ffffff"/>' +
        '<rect x="44" y="58" width="12" height="14" rx="5" fill="#e8bb96"/>' +
        '<circle cx="32" cy="46" r="4.5" fill="#f3cfb0"/>' +
        '<circle cx="68" cy="46" r="4.5" fill="#f3cfb0"/>' +
        '<ellipse cx="50" cy="44" rx="18" ry="20" fill="#f3cfb0"/>' +
        '<path d="M31 42 C29 25 41 19 51 20 C63 19 72 27 69 42 C66 34 60 30 52 31 C44 31 36 35 31 42 Z" fill="#8b5a2b"/>' +
        FACE
    },
    ayse: {
      name: "Ayşe",
      color: "#be123c",
      bg: "#ffe4e6",
      person:
        '<path d="M29 48 C27 24 39 15 50 15 C62 15 73 24 71 48 L73 76 C62 80 38 80 27 76 Z" fill="#3b2418"/>' +
        '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="#e11d48"/>' +
        '<rect x="44" y="58" width="12" height="14" rx="5" fill="#c98e66"/>' +
        '<ellipse cx="50" cy="44" rx="18" ry="20" fill="#dca37c"/>' +
        '<path d="M32 42 C32 26 42 21 52 22 C62 22 69 29 68 42 C62 36 56 30 48 31 C41 32 35 37 32 42 Z" fill="#3b2418"/>' +
        '<circle cx="33.5" cy="55" r="1.8" fill="#fbbf24"/>' +
        '<circle cx="66.5" cy="55" r="1.8" fill="#fbbf24"/>' +
        FACE
    },
    mehmet: {
      name: "Mehmet Bey",
      color: "#15803d",
      bg: "#dcfce7",
      /* Market satıcısı: beyaz gömlek, yeşil önlük, bıyık */
      person:
        '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="#ffffff" stroke="#d6d3d1" stroke-width="1"/>' +
        '<path d="M33 80 L67 80 L71 100 L29 100 Z" fill="#16a34a"/>' +
        '<path d="M36 81 L41 72 M64 81 L59 72" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>' +
        '<rect x="44" y="88" width="12" height="7" rx="1.5" fill="#15803d"/>' +
        '<rect x="44" y="58" width="12" height="14" rx="5" fill="#c98e66"/>' +
        '<circle cx="32" cy="46" r="4.5" fill="#dca37c"/>' +
        '<circle cx="68" cy="46" r="4.5" fill="#dca37c"/>' +
        '<ellipse cx="50" cy="44" rx="18" ry="20" fill="#dca37c"/>' +
        '<path d="M31 42 C30 26 40 21 50 21 C60 21 70 26 69 42 C67 33 62 30 56 29 C50 31 42 30 36 33 C34 36 32 39 31 42 Z" fill="#9ca3af"/>' +
        FACE +
        '<path d="M41.5 52.5 Q50 48 58.5 52.5 Q50 55 41.5 52.5 Z" fill="#57534e"/>'
    },
    emre: {
      name: "Garson Emre",
      color: "#9333ea",
      bg: "#f3e8ff",
      /* Kafe garsonu: beyaz gömlek, siyah önlük, papyon */
      person:
        '<path d="M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z" fill="#ffffff" stroke="#d6d3d1" stroke-width="1"/>' +
        '<path d="M32 82 L68 82 L72 100 L28 100 Z" fill="#1f2937"/>' +
        '<path d="M43 74 L50 77 L43 80 Z M57 74 L50 77 L57 80 Z" fill="#9333ea"/><circle cx="50" cy="77" r="1.8" fill="#7e22ce"/>' +
        '<rect x="44" y="58" width="12" height="14" rx="5" fill="#e0b08c"/>' +
        '<circle cx="32" cy="46" r="4.5" fill="#efc7a4"/>' +
        '<circle cx="68" cy="46" r="4.5" fill="#efc7a4"/>' +
        '<ellipse cx="50" cy="44" rx="18" ry="20" fill="#efc7a4"/>' +
        '<path d="M31 40 C29 22 44 16 54 19 C64 21 71 28 69 40 C64 30 56 27 49 29 C42 28 35 33 31 40 Z" fill="#111827"/>' +
        FACE
    }
  };

  /* Yuvarlak profil resmi */
  function avatar(key) {
    var c = CHARACTERS[key];
    return (
      '<span class="avatar" title="' + c.name + '">' +
      '<svg viewBox="16 14 68 68" aria-hidden="true">' +
      '<rect width="100" height="100" fill="' + c.bg + '"/>' +
      c.person +
      "</svg></span>"
    );
  }

  /* Konuşma balonu: (cx) ortası, metin ve renk */
  /* Uzun yazılarda yazı küçülür, balon genişler */
  function bubbleSize(text) {
    var fs = text.length > 10 ? 20 : 24;
    return { fs: fs, w: Math.max(150, Math.round(text.length * fs * 0.58 + 32)) };
  }

  /* cx: balonun kuyruğu (konuşan kişinin üstü), bx: balonun ortası */
  function bubble(cx, text, color, bx) {
    var size = bubbleSize(text), fs = size.fs, w = size.w;
    if (bx === undefined) bx = cx;
    var x = bx - w / 2;
    return (
      '<rect x="' + x + '" y="22" width="' + w + '" height="54" rx="16" fill="#ffffff"/>' +
      '<path d="M' + (cx - 12) + ' 74 L' + (cx - 4) + ' 98 L' + (cx + 10) + ' 74 Z" fill="#ffffff"/>' +
      '<text x="' + bx + '" y="' + (fs === 24 ? 57 : 56) + '" text-anchor="middle" font-size="' + fs + '" font-weight="800" ' +
      'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" fill="' + color + '">' + text + "</text>"
    );
  }

  /* Arka planlar */
  var BACKGROUNDS = {
    /* Park: gökyüzü, güneş, bulut, çimen, ağaçlar */
    park:
      '<rect width="600" height="300" fill="#e0f2fe"/>' +
      '<circle cx="540" cy="58" r="28" fill="#fde68a"/>' +
      '<g fill="#ffffff"><ellipse cx="70" cy="58" rx="36" ry="13"/><ellipse cx="94" cy="48" rx="22" ry="13"/></g>' +
      '<rect y="238" width="600" height="62" fill="#bbf7d0"/>' +
      '<rect x="34" y="170" width="12" height="80" rx="3" fill="#92400e"/>' +
      '<circle cx="40" cy="160" r="34" fill="#4ade80"/>' +
      '<rect x="554" y="180" width="12" height="70" rx="3" fill="#92400e"/>' +
      '<circle cx="560" cy="170" r="30" fill="#22c55e"/>',
    /* Market: duvar, ürün dolu raflar, zemin */
    market: (function () {
      var colors = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#f97316", "#14b8a6", "#eab308"];
      var out = '<rect width="600" height="300" fill="#fef3c7"/>';
      [128, 192].forEach(function (shelfY, row) {
        for (var i = 0; i < 16; i++) {
          var x = 8 + i * 37, c = colors[(i + row * 3) % colors.length];
          if ((i + row) % 3 === 0) {
            out += '<rect x="' + x + '" y="' + (shelfY - 30) + '" width="24" height="30" rx="3" fill="' + c + '"/>' +
              '<rect x="' + (x + 4) + '" y="' + (shelfY - 22) + '" width="16" height="8" rx="1" fill="#ffffff" opacity=".7"/>';
          } else if ((i + row) % 3 === 1) {
            out += '<rect x="' + (x + 2) + '" y="' + (shelfY - 22) + '" width="20" height="22" rx="6" fill="' + c + '"/>' +
              '<rect x="' + (x + 5) + '" y="' + (shelfY - 27) + '" width="14" height="6" rx="2" fill="#78350f"/>';
          } else {
            out += '<circle cx="' + (x + 12) + '" cy="' + (shelfY - 11) + '" r="11" fill="' + c + '"/>';
          }
        }
        out += '<rect x="0" y="' + shelfY + '" width="600" height="8" fill="#b45309"/>';
      });
      out += '<rect y="244" width="600" height="56" fill="#e7e5e4"/>';
      return out;
    })(),
    /* Muayenehane: duvar, göz tablosu, bitki, dolap */
    clinic:
      '<rect width="600" height="300" fill="#ecfeff"/>' +
      '<rect y="244" width="600" height="56" fill="#cbd5e1"/>' +
      '<rect x="26" y="104" width="82" height="112" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<g font-family="system-ui, sans-serif" font-weight="800" text-anchor="middle" fill="#1f2937">' +
      '<text x="67" y="136" font-size="22">E</text><text x="67" y="160" font-size="16">F P</text>' +
      '<text x="67" y="180" font-size="12">T O Z</text><text x="67" y="196" font-size="9">L P E D</text></g>' +
      '<rect x="490" y="150" width="90" height="96" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="526" y="170" width="18" height="6" fill="#ef4444"/><rect x="532" y="164" width="6" height="18" fill="#ef4444"/>' +
      '<path d="M535 196 L535 240" stroke="#94a3b8" stroke-width="2"/><circle cx="528" cy="218" r="2" fill="#94a3b8"/><circle cx="542" cy="218" r="2" fill="#94a3b8"/>',
    /* Kafe: duvar, pencere, raf, fincanlar, masa */
    cafe:
      '<rect width="600" height="300" fill="#fdf2f8"/>' +
      '<rect y="0" width="600" height="14" fill="#9d174d"/>' +
      '<path d="M0 14 ' + (function () { var p = ""; for (var i = 0; i <= 600; i += 30) p += "L" + i + " 14 Q" + (i + 15) + " 34 " + (i + 30) + " 14 "; return p; })() + 'Z" fill="#be185d"/>' +
      '<rect x="20" y="110" width="130" height="100" rx="6" fill="#bae6fd" stroke="#ffffff" stroke-width="6"/>' +
      '<path d="M85 110 L85 210 M20 160 L150 160" stroke="#ffffff" stroke-width="5"/>' +
      '<rect x="455" y="128" width="130" height="6" fill="#92400e"/>' +
      '<g fill="#ffffff" stroke="#e5e7eb"><path d="M468 112 L488 112 L486 128 L470 128 Z"/><path d="M498 112 L518 112 L516 128 L500 128 Z"/><path d="M528 112 L548 112 L546 128 L530 128 Z"/></g>' +
      '<g fill="#f472b6"><circle cx="562" cy="120" r="8"/></g><rect x="557" y="120" width="10" height="9" fill="#16a34a"/>' +
      '<rect x="455" y="190" width="130" height="6" fill="#92400e"/>' +
      '<g fill="#fde68a"><rect x="466" y="168" width="14" height="22" rx="2"/><rect x="486" y="172" width="14" height="18" rx="2"/></g><g fill="#a7f3d0"><rect x="512" y="166" width="14" height="24" rx="2"/></g>' +
      '<rect y="246" width="600" height="54" fill="#e7e5e4"/>' +
      '<rect x="200" y="236" width="200" height="12" rx="3" fill="#92400e"/>' +
      '<path d="M282 236 L286 226 L302 226 L306 236 Z" fill="#ffffff"/><ellipse cx="294" cy="226" rx="8" ry="2" fill="#78350f"/>'
  };

  /* İki balon üst üste binerse ikisini de kenarlara doğru kaydır */
  function bubbles(leftText, rightText, leftColor, rightColor) {
    var wl = bubbleSize(leftText).w, wr = bubbleSize(rightText).w;
    var bl = 190, br = 410;
    var overlap = (bl + wl / 2) + 14 - (br - wr / 2);
    if (overlap > 0) {
      bl = Math.max(wl / 2 + 8, bl - overlap / 2);
      br = Math.min(600 - wr / 2 - 8, br + overlap / 2);
      overlap = (bl + wl / 2) + 14 - (br - wr / 2);
      if (overlap > 0) { bl = Math.max(wl / 2 + 8, bl - overlap); br = Math.min(600 - wr / 2 - 8, br + overlap); }
    }
    return bubble(190, leftText, leftColor, bl) + bubble(410, rightText, rightColor, br);
  }

  /* İki kişinin konuştuğu sahne (park ya da market) */
  function scene(leftKey, rightKey, leftText, rightText, label, setting) {
    var L = CHARACTERS[leftKey], R = CHARACTERS[rightKey];
    return (
      '<svg class="scene-svg" viewBox="0 0 600 300" role="img" aria-label="' + label + '">' +
      (BACKGROUNDS[setting] || BACKGROUNDS.park) +
      /* kişiler */
      '<g transform="translate(90 100) scale(2)">' + L.person + "</g>" +
      '<g transform="translate(310 100) scale(2)">' + R.person + "</g>" +
      /* balonlar */
      bubbles(leftText, rightText, L.color, R.color) +
      "</svg>"
    );
  }

  window.CHARACTERS = CHARACTERS;
  window.CHARACTER_ART = { avatar: avatar, scene: scene, backgrounds: BACKGROUNDS };
})();
