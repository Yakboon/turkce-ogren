/* Ev çizimi (odalar) ve ev eşyaları */
(function () {
  "use strict";

  var FONT = 'font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"';

  function label(x, y, text) {
    var w = Math.round(text.length * 7.8 + 20);
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#ffffff" opacity=".95"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="13" font-weight="800" ' + FONT + ' fill="#1f1b16">' + text + "</text>"
    );
  }

  function windowPane(x, y, w, h) {
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#bae6fd" stroke="#ffffff" stroke-width="4"/>' +
      '<path d="M' + (x + w / 2) + " " + y + " L" + (x + w / 2) + " " + (y + h) + " M" + x + " " + (y + h / 2) + " L" + (x + w) + " " + (y + h / 2) + '" stroke="#ffffff" stroke-width="3"/>'
    );
  }

  /* Kesit hâlinde iki katlı ev: yatak odası, banyo, salon, mutfak */
  function house(caption) {
    var o = "";
    o += '<rect width="600" height="380" fill="#e0f2fe"/>';
    o += '<circle cx="545" cy="48" r="24" fill="#fde68a"/>';
    o += '<rect y="358" width="600" height="22" fill="#86efac"/>';
    /* çatı ve baca */
    o += '<rect x="410" y="45" width="30" height="60" fill="#7f1d1d"/>';
    o += '<path d="M40 124 L300 28 L560 124 Z" fill="#dc2626" stroke="#991b1b" stroke-width="6" stroke-linejoin="round"/>';
    o += '<circle cx="300" cy="88" r="16" fill="#bae6fd" stroke="#ffffff" stroke-width="4"/>';
    /* oda duvarları */
    o += '<rect x="60" y="120" width="240" height="120" fill="#ede9fe"/>';
    o += '<rect x="300" y="120" width="240" height="120" fill="#e0f2fe"/>';
    o += '<rect x="60" y="240" width="240" height="120" fill="#fff7ed"/>';
    o += '<rect x="300" y="240" width="240" height="120" fill="#dcfce7"/>';
    for (var i = 0; i < 5; i++) {
      o += '<line x1="304" y1="' + (144 + i * 20) + '" x2="536" y2="' + (144 + i * 20) + '" stroke="#bae6fd" stroke-width="1.5"/>';
    }

    /* --- Yatak odası --- */
    o += windowPane(176, 156, 44, 36);
    o += '<rect x="230" y="160" width="56" height="76" rx="3" fill="#a16207"/>' +
      '<path d="M258 162 L258 234" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="253" cy="198" r="2.2" fill="#fde68a"/><circle cx="263" cy="198" r="2.2" fill="#fde68a"/>';
    o += '<rect x="74" y="180" width="12" height="56" rx="2" fill="#92400e"/>' +
      '<rect x="74" y="208" width="132" height="18" rx="4" fill="#ffffff" stroke="#e5e7eb"/>' +
      '<rect x="110" y="203" width="96" height="23" rx="4" fill="#8b5cf6"/>' +
      '<ellipse cx="98" cy="206" rx="13" ry="7" fill="#ffffff" stroke="#e5e7eb"/>' +
      '<rect x="78" y="226" width="6" height="10" fill="#92400e"/><rect x="198" y="226" width="6" height="10" fill="#92400e"/>';

    /* --- Banyo --- */
    o += '<path d="M440 202 L440 186 L454 186" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<g fill="#ffffff" stroke="#bae6fd"><circle cx="345" cy="198" r="7"/><circle cx="360" cy="194" r="9"/><circle cx="377" cy="198" r="7"/></g>' +
      '<rect x="320" y="200" width="128" height="32" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="330" y="230" width="8" height="6" fill="#94a3b8"/><rect x="428" y="230" width="8" height="6" fill="#94a3b8"/>';
    o += '<ellipse cx="496" cy="168" rx="18" ry="22" fill="#bae6fd" stroke="#94a3b8" stroke-width="3"/>' +
      '<rect x="472" y="198" width="48" height="10" rx="4" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<rect x="490" y="208" width="12" height="28" fill="#ffffff" stroke="#cbd5e1"/>';

    /* --- Salon --- */
    o += '<rect x="70" y="276" width="34" height="80" fill="#2563eb"/>' +
      '<rect x="70" y="300" width="34" height="4" fill="#1e3a8a"/><rect x="70" y="326" width="34" height="4" fill="#1e3a8a"/>' +
      '<g><rect x="74" y="282" width="6" height="18" fill="#fde68a"/><rect x="81" y="285" width="6" height="15" fill="#f87171"/><rect x="88" y="281" width="7" height="19" fill="#86efac"/>' +
      '<rect x="74" y="308" width="7" height="18" fill="#fca5a5"/><rect x="83" y="310" width="6" height="16" fill="#ffffff"/><rect x="91" y="307" width="7" height="19" fill="#fcd34d"/>' +
      '<rect x="74" y="334" width="8" height="18" fill="#c4b5fd"/><rect x="84" y="336" width="6" height="16" fill="#fdba74"/></g>';
    o += '<rect x="140" y="262" width="52" height="32" fill="#fde68a" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M143 291 L158 274 L168 284 L176 276 L189 291 Z" fill="#22c55e"/>';
    o += '<ellipse cx="165" cy="356" rx="74" ry="6" fill="#f59e0b"/>' +
      '<rect x="115" y="306" width="102" height="28" rx="8" fill="#b91c1c"/>' +
      '<rect x="115" y="326" width="102" height="20" rx="6" fill="#dc2626"/>' +
      '<rect x="108" y="318" width="15" height="30" rx="6" fill="#991b1b"/><rect x="209" y="318" width="15" height="30" rx="6" fill="#991b1b"/>' +
      '<rect x="119" y="346" width="5" height="9" fill="#57534e"/><rect x="208" y="346" width="5" height="9" fill="#57534e"/>';
    o += '<rect x="232" y="326" width="60" height="30" rx="2" fill="#a16207"/>' +
      '<rect x="258" y="316" width="8" height="10" fill="#374151"/>' +
      '<rect x="236" y="284" width="52" height="34" rx="3" fill="#1f2937"/><rect x="240" y="288" width="44" height="26" fill="#38bdf8"/>';

    /* --- Mutfak --- */
    o += windowPane(392, 262, 50, 34);
    o += '<rect x="478" y="254" width="50" height="102" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<path d="M478 290 L528 290" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="518" y="264" width="3.5" height="16" rx="1.5" fill="#94a3b8"/><rect x="518" y="298" width="3.5" height="24" rx="1.5" fill="#94a3b8"/>';
    o += '<rect x="318" y="296" width="6" height="60" fill="#92400e"/><rect x="318" y="326" width="26" height="6" fill="#92400e"/><rect x="338" y="332" width="5" height="24" fill="#92400e"/>' +
      '<rect x="456" y="296" width="6" height="60" fill="#92400e"/><rect x="436" y="326" width="26" height="6" fill="#92400e"/><rect x="437" y="332" width="5" height="24" fill="#92400e"/>' +
      '<rect x="348" y="316" width="84" height="8" rx="2" fill="#a16207"/>' +
      '<rect x="356" y="324" width="6" height="32" fill="#854d0e"/><rect x="418" y="324" width="6" height="32" fill="#854d0e"/>' +
      '<path d="M376 316 Q390 302 404 316 Z" fill="#fde68a"/><circle cx="385" cy="308" r="5" fill="#ef4444"/><circle cx="395" cy="309" r="5" fill="#22c55e"/>';

    /* duvarlar ve katlar */
    o += '<rect x="60" y="120" width="480" height="240" fill="none" stroke="#78350f" stroke-width="8"/>';
    o += '<line x1="60" y1="240" x2="540" y2="240" stroke="#78350f" stroke-width="8"/>';
    o += '<line x1="300" y1="120" x2="300" y2="360" stroke="#78350f" stroke-width="6"/>';

    /* oda adları */
    o += label(72, 130, "yatak odası") + label(312, 130, "banyo") + label(72, 250, "salon") + label(312, 250, "mutfak");

    return '<svg class="scene-svg" viewBox="0 0 600 380" role="img" aria-label="' + (caption || "Ev") + '">' + o + "</svg>";
  }

  /* ---------- Ev eşyaları (100x100) ---------- */
  var ITEMS = {
    koltuk:
      '<rect x="16" y="40" width="68" height="28" rx="9" fill="#b91c1c"/>' +
      '<rect x="18" y="58" width="64" height="18" rx="6" fill="#dc2626"/>' +
      '<rect x="8" y="50" width="16" height="28" rx="7" fill="#991b1b"/><rect x="76" y="50" width="16" height="28" rx="7" fill="#991b1b"/>' +
      '<rect x="18" y="78" width="5" height="9" fill="#57534e"/><rect x="77" y="78" width="5" height="9" fill="#57534e"/>',
    masa:
      '<rect x="40" y="26" width="12" height="16" rx="4" fill="#60a5fa"/><circle cx="46" cy="22" r="6" fill="#f472b6"/><circle cx="52" cy="25" r="4" fill="#facc15"/>' +
      '<rect x="12" y="42" width="76" height="9" rx="2" fill="#a16207"/>' +
      '<rect x="18" y="51" width="7" height="36" fill="#854d0e"/><rect x="75" y="51" width="7" height="36" fill="#854d0e"/>',
    sandalye:
      '<rect x="31" y="12" width="38" height="36" rx="5" fill="#a16207"/>' +
      '<rect x="37" y="18" width="5" height="26" rx="2" fill="#78350f"/><rect x="47.5" y="18" width="5" height="26" rx="2" fill="#78350f"/><rect x="58" y="18" width="5" height="26" rx="2" fill="#78350f"/>' +
      '<rect x="26" y="48" width="48" height="9" rx="2" fill="#854d0e"/>' +
      '<rect x="29" y="57" width="6" height="32" fill="#78350f"/><rect x="65" y="57" width="6" height="32" fill="#78350f"/>',
    yatak:
      '<rect x="10" y="32" width="11" height="50" rx="2" fill="#92400e"/>' +
      '<rect x="10" y="58" width="80" height="16" rx="3" fill="#ffffff" stroke="#e5e7eb" stroke-width="1.5"/>' +
      '<rect x="36" y="53" width="54" height="21" rx="3" fill="#8b5cf6"/>' +
      '<ellipse cx="30" cy="56" rx="11" ry="6" fill="#ffffff" stroke="#e5e7eb" stroke-width="1.5"/>' +
      '<rect x="13" y="74" width="6" height="10" fill="#92400e"/><rect x="82" y="74" width="6" height="10" fill="#92400e"/>',
    dolap:
      '<rect x="24" y="10" width="52" height="78" rx="4" fill="#a16207"/>' +
      '<path d="M50 12 L50 86" stroke="#78350f" stroke-width="2"/>' +
      '<circle cx="45" cy="50" r="2.4" fill="#fde68a"/><circle cx="55" cy="50" r="2.4" fill="#fde68a"/>' +
      '<rect x="27" y="88" width="7" height="5" fill="#78350f"/><rect x="66" y="88" width="7" height="5" fill="#78350f"/>',
    televizyon:
      '<rect x="12" y="20" width="76" height="48" rx="4" fill="#1f2937"/>' +
      '<rect x="17" y="25" width="66" height="38" fill="#38bdf8"/>' +
      '<path d="M22 30 L36 30" stroke="#ffffff" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '<rect x="45" y="68" width="10" height="9" fill="#374151"/><rect x="32" y="77" width="36" height="5" rx="2" fill="#374151"/>',
    buzdolabi:
      '<rect x="28" y="8" width="44" height="86" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<path d="M28 38 L72 38" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="63" y="18" width="3.5" height="14" rx="1.5" fill="#94a3b8"/><rect x="63" y="46" width="3.5" height="22" rx="1.5" fill="#94a3b8"/>',
    lamba:
      '<circle cx="50" cy="40" r="22" fill="#fef9c3" opacity=".8"/>' +
      '<path d="M34 18 L66 18 L74 42 L26 42 Z" fill="#facc15"/>' +
      '<rect x="48" y="42" width="4" height="40" fill="#57534e"/>' +
      '<ellipse cx="50" cy="84" rx="16" ry="4.5" fill="#57534e"/>',
    hali:
      '<ellipse cx="50" cy="58" rx="42" ry="22" fill="#f59e0b"/>' +
      '<ellipse cx="50" cy="58" rx="31" ry="15" fill="#dc2626"/>' +
      '<ellipse cx="50" cy="58" rx="18" ry="8" fill="#fde68a"/>' +
      '<g stroke="#b45309" stroke-width="1.5"><path d="M8 58 L3 58"/><path d="M92 58 L97 58"/><path d="M10 50 L5 49"/><path d="M90 50 L95 49"/><path d="M10 66 L5 67"/><path d="M90 66 L95 67"/></g>',
    kitaplik:
      '<rect x="24" y="8" width="52" height="84" rx="3" fill="#1d4ed8"/>' +
      '<rect x="24" y="34" width="52" height="4" fill="#1e3a8a"/><rect x="24" y="61" width="52" height="4" fill="#1e3a8a"/>' +
      '<rect x="29" y="14" width="7" height="20" fill="#fde68a"/><rect x="37" y="17" width="6" height="17" fill="#f87171"/><rect x="44" y="13" width="8" height="21" fill="#86efac"/><rect x="58" y="16" width="7" height="18" fill="#ffffff"/>' +
      '<rect x="29" y="42" width="8" height="19" fill="#fca5a5"/><rect x="39" y="44" width="6" height="17" fill="#ffffff"/><rect x="47" y="41" width="7" height="20" fill="#fcd34d"/><rect x="62" y="44" width="7" height="17" fill="#c4b5fd"/>' +
      '<rect x="30" y="70" width="8" height="20" fill="#c4b5fd"/><rect x="40" y="72" width="6" height="18" fill="#fdba74"/><rect x="54" y="69" width="8" height="21" fill="#86efac"/>',
    ayna:
      '<ellipse cx="50" cy="48" rx="25" ry="34" fill="#bae6fd" stroke="#a16207" stroke-width="5"/>' +
      '<path d="M38 30 Q36 42 40 52" stroke="#ffffff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>',
    pencere:
      '<rect x="16" y="12" width="68" height="70" rx="3" fill="#bae6fd" stroke="#a16207" stroke-width="4"/>' +
      '<path d="M50 12 L50 82 M16 47 L84 47" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M18 14 Q32 40 22 80 L18 80 Z" fill="#f472b6"/><path d="M82 14 Q68 40 78 80 L82 80 Z" fill="#f472b6"/>' +
      '<rect x="10" y="82" width="80" height="6" rx="2" fill="#a16207"/>',
    kapi:
      '<rect x="26" y="8" width="48" height="86" rx="3" fill="#92400e"/>' +
      '<rect x="32" y="15" width="36" height="30" rx="2" fill="#a16207"/><rect x="32" y="52" width="36" height="36" rx="2" fill="#a16207"/>' +
      '<circle cx="64" cy="52" r="3.2" fill="#fbbf24"/>'
  };

  function icon(key, bg) {
    return (
      '<svg class="job-svg" viewBox="0 0 100 100" aria-hidden="true">' +
      '<rect width="100" height="100" fill="' + (bg || "#f8fafc") + '"/>' + ITEMS[key] + "</svg>"
    );
  }

  window.HOME_ART = { house: house, icon: icon, has: function (k) { return !!ITEMS[k]; } };
})();
