/* Meslek çizimleri (SVG). Her meslek: ad, İngilizcesi, çizim ayarları. */
(function () {
  "use strict";

  var SKIN = { pale: "#f7dcc4", light: "#f3cfb0", tan: "#dca37c", brown: "#b07a52", dark: "#7a4a2e" };

  var FACE =
    '<circle cx="43" cy="46" r="2.3" fill="#1f1b16"/>' +
    '<circle cx="57" cy="46" r="2.3" fill="#1f1b16"/>' +
    '<circle cx="38" cy="52" r="3" fill="#f87171" opacity=".35"/>' +
    '<circle cx="62" cy="52" r="3" fill="#f87171" opacity=".35"/>' +
    '<path d="M44 54 Q50 59 56 54" stroke="#1f1b16" stroke-width="2.2" fill="none" stroke-linecap="round"/>';

  /* ---------- Saç ---------- */
  var HAIR_BACK = {
    long: function (c) { return '<path d="M29 48 C27 24 39 15 50 15 C62 15 73 24 71 48 L73 76 C62 80 38 80 27 76 Z" fill="' + c + '"/>'; },
    bun: function (c) { return '<circle cx="50" cy="20" r="9" fill="' + c + '"/>'; }
  };
  var HAIR_FRONT = {
    short: function (c) { return '<path d="M31 42 C29 25 41 19 51 20 C63 19 72 27 69 42 C66 34 60 30 52 31 C44 31 36 35 31 42 Z" fill="' + c + '"/>'; },
    long: function (c) { return '<path d="M32 42 C32 26 42 21 52 22 C62 22 69 29 68 42 C62 36 56 30 48 31 C41 32 35 37 32 42 Z" fill="' + c + '"/>'; },
    bun: function (c) { return '<path d="M32 42 C32 26 42 22 50 22 C58 22 68 26 68 42 C64 34 58 30 50 30 C42 30 36 34 32 42 Z" fill="' + c + '"/>'; },
    curly: function (c) {
      return '<g fill="' + c + '"><circle cx="36" cy="32" r="7"/><circle cx="44" cy="26" r="7"/><circle cx="53" cy="25" r="7"/>' +
        '<circle cx="62" cy="28" r="7"/><circle cx="66" cy="36" r="6"/><circle cx="33" cy="39" r="5"/></g>';
    }
  };

  /* ---------- Şapkalar ---------- */
  var HATS = {
    chef: '<path d="M35 31 L35 20 C26 20 25 7 35 8 C37 0 48 0 50 5 C54 0 65 1 65 9 C75 8 75 21 65 20 L65 31 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>' +
      '<rect x="35" y="26" width="30" height="5" fill="#f1f5f9"/>',
    police: function (crown, band) {
      return '<path d="M27 26 C29 11 71 11 73 26 Z" fill="' + crown + '"/>' +
        '<rect x="31" y="24" width="38" height="7" rx="2" fill="' + band + '"/>' +
        '<path d="M33 31 Q50 38 67 31 Z" fill="#111827"/>' +
        '<circle cx="50" cy="20" r="3.2" fill="#fbbf24"/>';
    },
    hardhat: '<path d="M30 32 C30 13 70 13 70 32 Z" fill="#facc15"/>' +
      '<rect x="26" y="30" width="48" height="5" rx="2.5" fill="#eab308"/>' +
      '<rect x="47" y="14" width="6" height="17" rx="3" fill="#eab308"/>',
    fire: '<path d="M31 31 C31 11 69 11 69 31 Z" fill="#dc2626"/>' +
      '<path d="M22 32 Q50 25 78 32 L78 36 Q50 30 22 36 Z" fill="#b91c1c"/>' +
      '<path d="M46 14 L54 14 L53 30 L47 30 Z" fill="#b91c1c"/>' +
      '<circle cx="50" cy="23" r="4" fill="#fbbf24"/>',
    straw: '<ellipse cx="50" cy="30" rx="31" ry="6" fill="#eab308"/>' +
      '<path d="M34 30 C34 13 66 13 66 30 Z" fill="#facc15"/>' +
      '<rect x="34" y="24" width="32" height="4" fill="#b45309"/>',
    beret: '<ellipse cx="45" cy="25" rx="22" ry="8" fill="#7c3aed" transform="rotate(-8 45 25)"/>' +
      '<rect x="44" y="14" width="3" height="5" rx="1.5" fill="#7c3aed"/>',
    cap: function (c, visor) {
      return '<path d="M31 31 C31 14 69 14 69 31 Z" fill="' + c + '"/>' +
        '<path d="M31 31 Q50 39 69 31 Z" fill="' + visor + '"/>' +
        '<circle cx="50" cy="16" r="2" fill="' + visor + '"/>';
    },
    nurse: '<path d="M36 25 L64 25 L60 15 L40 15 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
      '<rect x="46.5" y="17" width="7" height="2.4" fill="#ef4444"/><rect x="48.8" y="14.7" width="2.4" height="7" fill="#ef4444"/>'
  };

  /* ---------- Kıyafet parçaları ---------- */
  var BODY = "M16 100 C18 80 32 70 50 70 C68 70 82 80 84 100 Z";
  var PARTS = {
    vWhite: '<path d="M42 70 L50 80 L58 70 Z" fill="#ffffff"/>',
    tie: function (c) {
      return '<path d="M41 70 L50 82 L59 70 Z" fill="#ffffff"/>' +
        '<path d="M48.5 73 L51.5 73 L53 88 L50 92 L47 88 Z" fill="' + c + '"/>';
    },
    labCoat: '<path d="M41 70 L50 86 L59 70 Z" fill="#93c5fd"/>' +
      '<path d="M41 70 L46 100 M59 70 L54 100" stroke="#cbd5e1" stroke-width="1.5"/>',
    stethoscope: '<path d="M41 71 Q37 88 50 90 Q63 88 59 71" stroke="#334155" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="50" cy="91" r="3.2" fill="#94a3b8"/>',
    chefJacket: '<path d="M43 70 Q50 76 57 70 L56 75 Q50 80 44 75 Z" fill="#ef4444"/>' +
      '<g fill="#cbd5e1"><circle cx="44" cy="84" r="1.6"/><circle cx="56" cy="84" r="1.6"/><circle cx="44" cy="92" r="1.6"/><circle cx="56" cy="92" r="1.6"/></g>',
    cardigan: '<path d="M42 70 L50 84 L58 70 Z" fill="#ffffff"/>' +
      '<g fill="#ffffff"><circle cx="50" cy="89" r="1.4"/><circle cx="50" cy="95" r="1.4"/></g>',
    bowtie: '<path d="M39 70 L50 90 L61 70 Z" fill="#ffffff"/>' +
      '<path d="M43 74 L50 77 L43 80 Z M57 74 L50 77 L57 80 Z" fill="#111827"/><circle cx="50" cy="77" r="1.6" fill="#111827"/>',
    badge: '<path d="M60 80 l4 -2 l4 2 l-0.8 5 l-3.2 2.4 l-3.2 -2.4 Z" fill="#fbbf24"/>',
    epaulettes: '<rect x="22" y="80" width="13" height="4" rx="1" fill="#fbbf24" transform="rotate(-28 28 82)"/>' +
      '<rect x="65" y="80" width="13" height="4" rx="1" fill="#fbbf24" transform="rotate(28 72 82)"/>',
    hivis: '<path d="M33 76 L37 100 M67 76 L63 100" stroke="#fde047" stroke-width="5"/>' +
      '<rect x="19" y="90" width="62" height="4" fill="#fde047"/>',
    fireStripes: '<rect x="18" y="88" width="64" height="4" fill="#fde047"/><rect x="18" y="93" width="64" height="2" fill="#e5e7eb"/>',
    overalls: function (c) {
      return '<path d="M34 84 L66 84 L68 100 L32 100 Z" fill="' + c + '"/>' +
        '<path d="M38 85 L35 73 M62 85 L65 73" stroke="' + c + '" stroke-width="4"/>' +
        '<circle cx="38" cy="87" r="1.6" fill="#fbbf24"/><circle cx="62" cy="87" r="1.6" fill="#fbbf24"/>';
    },
    jersey: '<path d="M43 70 L50 76 L57 70" stroke="#ffffff" stroke-width="2.5" fill="none"/>' +
      '<text x="50" y="89" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff" font-family="system-ui, sans-serif">10</text>',
    hoodie: '<path d="M35 72 Q50 83 65 72" stroke="#374151" stroke-width="3" fill="none"/>' +
      '<path d="M46 78 L45 90 M54 78 L55 90" stroke="#e5e7eb" stroke-width="1.5"/>',
    paint: '<circle cx="34" cy="88" r="2.5" fill="#f59e0b"/><circle cx="64" cy="92" r="2" fill="#3b82f6"/><circle cx="58" cy="82" r="1.6" fill="#ef4444"/>',
    sparkle: '<g fill="#fde68a"><circle cx="36" cy="86" r="1.5"/><circle cx="62" cy="90" r="1.5"/><circle cx="52" cy="96" r="1.5"/><circle cx="44" cy="80" r="1.2"/></g>',
    bagStrap: '<path d="M33 75 L64 100" stroke="#92400e" stroke-width="4"/>',
    strap: '<path d="M36 74 L62 100" stroke="#111827" stroke-width="2.5"/>',
    collarScrubs: '<path d="M42 70 L50 79 L58 70" stroke="#0f766e" stroke-width="2" fill="none"/>'
  };

  /* ---------- Yüz aksesuarları ---------- */
  var FACE_EXTRAS = {
    glasses: '<g stroke="#1f1b16" stroke-width="1.6" fill="none"><circle cx="43" cy="46" r="5"/><circle cx="57" cy="46" r="5"/><path d="M48 46 L52 46"/></g>',
    mustache: function (c) { return '<path d="M42 52.5 Q50 48.5 58 52.5 Q50 54.5 42 52.5 Z" fill="' + c + '"/>'; },
    beard: function (c) { return '<path d="M33 49 C34 69 66 69 67 49 C64 60 58 63.5 50 63.5 C42 63.5 36 60 33 49 Z" fill="' + c + '"/>'; }
  };

  /* ---------- Yanındaki küçük eşya (sağ alttaki yuvarlak) ---------- */
  var PROPS = {
    book: '<rect x="72" y="73" width="16" height="13" rx="1.5" fill="#2563eb"/><path d="M80 73 L80 86" stroke="#ffffff" stroke-width="1.2"/>',
    plane: '<path d="M70 81 L90 79 L90 81.5 L70 83 Z" fill="#0ea5e9"/><path d="M78 80.5 L85 71 L88 71 L83 80.5 Z M78 81.5 L85 90 L88 90 L83 81.5 Z" fill="#0284c7"/><path d="M70 81 L68 76 L71 76 L73 81 Z" fill="#0284c7"/>',
    wheel: '<circle cx="80" cy="80" r="8.5" fill="none" stroke="#334155" stroke-width="2.6"/><circle cx="80" cy="80" r="2.2" fill="#334155"/><path d="M71.5 80 L88.5 80 M80 80 L80 88.5" stroke="#334155" stroke-width="2.2"/>',
    cross: '<rect x="77" y="71" width="6" height="18" rx="1" fill="#ef4444"/><rect x="71" y="77" width="18" height="6" rx="1" fill="#ef4444"/>',
    pan: '<path d="M84 76 L91 69" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/><circle cx="78" cy="82" r="7.5" fill="#334155"/><circle cx="78" cy="82" r="5" fill="#475569"/><ellipse cx="78" cy="82" rx="2.6" ry="2.2" fill="#fde68a"/><circle cx="78" cy="82" r="1.2" fill="#f59e0b"/>',
    scales: '<path d="M80 71 L80 88 M73 88.5 L87 88.5 M71 75 L89 75" stroke="#92400e" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M71 75 L69 82 M71 75 L74 82 M89 75 L86 82 M89 75 L91 82" stroke="#92400e" stroke-width="0.9"/>' +
      '<path d="M68 82 Q71.5 86 75 82 Z M85 82 Q88.5 86 92 82 Z" fill="#d97706"/>',
    gear: '<circle cx="80" cy="80" r="6.5" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="3 2.1"/><circle cx="80" cy="80" r="4.5" fill="none" stroke="#475569" stroke-width="2.4"/>',
    carrot: '<path d="M74 74 L87 86 Q84 90 80 87 Z" fill="#f97316"/><path d="M74 74 L70 70 M74 74 L72 68 M74 74 L76 69" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>',
    palette: '<ellipse cx="80" cy="80" rx="10.5" ry="8.5" fill="#fde68a"/><circle cx="75.5" cy="77" r="2.1" fill="#ef4444"/><circle cx="81" cy="75" r="2.1" fill="#2563eb"/><circle cx="86" cy="79" r="2.1" fill="#16a34a"/><circle cx="79" cy="84" r="2.3" fill="#ffffff"/>',
    mic: '<rect x="77" y="70" width="6" height="10" rx="3" fill="#334155"/><path d="M80 82 L80 90" stroke="#334155" stroke-width="2"/><path d="M74 77 Q74 84 80 84 Q86 84 86 77" stroke="#334155" stroke-width="1.6" fill="none"/>',
    tray: '<path d="M76 72 L84 72 L82.5 82 L77.5 82 Z" fill="#fca5a5"/><ellipse cx="80" cy="84" rx="10.5" ry="2.6" fill="#94a3b8"/>',
    scissors: '<circle cx="75" cy="86" r="3" fill="none" stroke="#475569" stroke-width="2"/><circle cx="85" cy="86" r="3" fill="none" stroke="#475569" stroke-width="2"/><path d="M77 84 L86 72 M83 84 L74 72" stroke="#475569" stroke-width="2" stroke-linecap="round"/>',
    wrench: '<path d="M73 88 L84 76" stroke="#64748b" stroke-width="4" stroke-linecap="round"/><circle cx="85" cy="75" r="5" fill="#64748b"/><circle cx="87" cy="73" r="2.2" fill="#ffffff"/>',
    laptop: '<rect x="71" y="72" width="18" height="12" rx="1.5" fill="#334155"/><rect x="73" y="74" width="14" height="8" fill="#38bdf8"/><rect x="68" y="84" width="24" height="3" rx="1.5" fill="#64748b"/>',
    envelope: '<rect x="70" y="74" width="20" height="13" rx="1.5" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/><path d="M70 75 L80 82 L90 75" stroke="#b45309" stroke-width="1.4" fill="none"/>',
    camera: '<rect x="70" y="75" width="20" height="13" rx="2.5" fill="#334155"/><rect x="74" y="72" width="6" height="4" rx="1" fill="#334155"/><circle cx="80" cy="81.5" r="4.3" fill="#93c5fd" stroke="#e2e8f0" stroke-width="1.5"/>',
    ball: '<circle cx="80" cy="80" r="8.5" fill="#ffffff" stroke="#111827" stroke-width="1.4"/><path d="M80 76 l3.6 2.6 l-1.4 4.2 h-4.4 l-1.4 -4.2 Z" fill="#111827"/>',
    extinguisher: '<rect x="76" y="74" width="8" height="15" rx="3" fill="#dc2626"/><path d="M78 74 L78 71 L84 71 M84 71 L88 75" stroke="#334155" stroke-width="1.8" fill="none"/>'
  };

  /* ---------- Meslekler ---------- */
  var JOBS = {
    ogretmen: { name: "öğretmen", en: "teacher", bg: "#dcfce7", skin: "light", hair: "bun", hairColor: "#7c2d12", outfit: "#16a34a", parts: [PARTS.cardigan], face: ["glasses"], prop: "book" },
    asci: { name: "aşçı", en: "cook / chef", bg: "#fee2e2", skin: "tan", hair: "short", hairColor: "#1f1b16", outfit: "#ffffff", outline: true, parts: [PARTS.chefJacket], face: ["mustache"], hat: HATS.chef, prop: "pan" },
    pilot: { name: "pilot", en: "pilot", bg: "#e0f2fe", skin: "pale", hair: "short", hairColor: "#a16207", outfit: "#1e293b", parts: [PARTS.tie("#111827"), PARTS.epaulettes], hat: HATS.police("#1e293b", "#fbbf24"), prop: "plane" },
    sofor: { name: "şoför", en: "driver", bg: "#f1f5f9", skin: "brown", hair: "short", hairColor: "#1f1b16", outfit: "#0d9488", parts: [PARTS.vWhite], face: ["mustache"], hat: HATS.cap("#334155", "#1e293b"), prop: "wheel" },
    hemsire: { name: "hemşire", en: "nurse", bg: "#ccfbf1", skin: "tan", hair: "long", hairColor: "#3b2418", outfit: "#2dd4bf", parts: [PARTS.collarScrubs], hat: HATS.nurse, prop: "cross" },

    doktor: { name: "doktor", en: "doctor", bg: "#dbeafe", skin: "light", hair: "short", hairColor: "#57534e", outfit: "#ffffff", outline: true, parts: [PARTS.labCoat, PARTS.stethoscope], face: ["glasses"] },
    avukat: { name: "avukat", en: "lawyer", bg: "#fef3c7", skin: "pale", hair: "long", hairColor: "#a16207", outfit: "#1f2937", parts: [PARTS.tie("#b91c1c")], prop: "scales" },
    muhendis: { name: "mühendis", en: "engineer", bg: "#ffedd5", skin: "brown", hair: "short", hairColor: "#1f1b16", outfit: "#f97316", parts: [PARTS.hivis], hat: HATS.hardhat, prop: "gear" },
    polis: { name: "polis", en: "police officer", bg: "#e0e7ff", skin: "light", hair: "short", hairColor: "#3b2418", outfit: "#1e3a8a", parts: [PARTS.tie("#0f172a"), PARTS.badge], hat: HATS.police("#1e3a8a", "#1e3a8a") },
    itfaiyeci: { name: "itfaiyeci", en: "firefighter", bg: "#fee2e2", skin: "tan", hair: "short", hairColor: "#1f1b16", outfit: "#374151", parts: [PARTS.fireStripes], face: ["mustache"], hat: HATS.fire, prop: "extinguisher" },
    ciftci: { name: "çiftçi", en: "farmer", bg: "#ecfccb", skin: "brown", hair: "short", hairColor: "#57534e", outfit: "#dc2626", parts: [PARTS.overalls("#2563eb")], face: ["beard"], hat: HATS.straw, prop: "carrot" },
    ressam: { name: "ressam", en: "painter (artist)", bg: "#f3e8ff", skin: "pale", hair: "long", hairColor: "#b45309", outfit: "#f472b6", parts: [PARTS.paint], hat: HATS.beret, prop: "palette" },
    sarkici: { name: "şarkıcı", en: "singer", bg: "#fae8ff", skin: "dark", hair: "curly", hairColor: "#1f1b16", outfit: "#9333ea", parts: [PARTS.sparkle], prop: "mic" },
    garson: { name: "garson", en: "waiter", bg: "#f5f5f4", skin: "light", hair: "short", hairColor: "#1f1b16", outfit: "#111827", parts: [PARTS.bowtie], prop: "tray" },
    kuafor: { name: "kuaför", en: "hairdresser", bg: "#fce7f3", skin: "tan", hair: "long", hairColor: "#831843", outfit: "#18181b", parts: [PARTS.vWhite], prop: "scissors" },
    tamirci: { name: "tamirci", en: "mechanic", bg: "#e2e8f0", skin: "light", hair: "short", hairColor: "#92400e", outfit: "#64748b", parts: [PARTS.overalls("#1d4ed8")], hat: HATS.cap("#dc2626", "#991b1b"), prop: "wrench" },
    yazilimci: { name: "yazılımcı", en: "software developer", bg: "#e0f2fe", skin: "dark", hair: "short", hairColor: "#1f1b16", outfit: "#6b7280", parts: [PARTS.hoodie], face: ["glasses"], prop: "laptop" },
    postaci: { name: "postacı", en: "postman / postwoman", bg: "#fef9c3", skin: "light", hair: "long", hairColor: "#3b2418", outfit: "#1d4ed8", parts: [PARTS.bagStrap], hat: HATS.cap("#1d4ed8", "#facc15"), prop: "envelope" },
    fotografci: { name: "fotoğrafçı", en: "photographer", bg: "#e7e5e4", skin: "tan", hair: "curly", hairColor: "#57534e", outfit: "#065f46", parts: [PARTS.strap], prop: "camera" },
    futbolcu: { name: "futbolcu", en: "football player", bg: "#dcfce7", skin: "brown", hair: "short", hairColor: "#1f1b16", outfit: "#dc2626", parts: [PARTS.jersey], prop: "ball" }
  };

  /* Kişiyi 100x100 alana çizer */
  function drawPerson(job) {
    var skin = SKIN[job.skin] || job.skin;
    var hc = job.hairColor;
    var out = "";

    if (HAIR_BACK[job.hair]) out += HAIR_BACK[job.hair](hc);
    out += '<path d="' + BODY + '" fill="' + job.outfit + '"' + (job.outline ? ' stroke="#cbd5e1" stroke-width="1.2"' : "") + "/>";
    out += '<rect x="44" y="58" width="12" height="14" rx="5" fill="' + skin + '"/>';
    out += '<rect x="44" y="58" width="12" height="14" rx="5" fill="#000000" opacity=".08"/>';
    (job.parts || []).forEach(function (p) { out += p; });
    if (job.hair !== "long") {
      out += '<circle cx="32" cy="46" r="4.5" fill="' + skin + '"/><circle cx="68" cy="46" r="4.5" fill="' + skin + '"/>';
    }
    out += '<ellipse cx="50" cy="44" rx="18" ry="20" fill="' + skin + '"/>';
    (job.face || []).forEach(function (f) {
      if (f === "beard") out += FACE_EXTRAS.beard(hc);
    });
    if (HAIR_FRONT[job.hair]) out += HAIR_FRONT[job.hair](hc);
    out += FACE;
    (job.face || []).forEach(function (f) {
      if (f === "glasses") out += FACE_EXTRAS.glasses;
      if (f === "mustache") out += FACE_EXTRAS.mustache(hc);
    });
    if (job.hat) out += job.hat;
    return out;
  }

  /* Büyük kart resmi: kişi + sağ altta eşyası */
  function picture(id) {
    var job = JOBS[id];
    return (
      '<svg class="job-svg" viewBox="0 0 100 100" role="img" aria-label="' + job.name + '">' +
      '<rect width="100" height="100" fill="' + job.bg + '"/>' +
      '<g transform="translate(0 8)">' + drawPerson(job) + "</g>" +
      (job.prop
        ? '<circle cx="80" cy="80" r="15" fill="#ffffff" stroke="#e5e7eb" stroke-width="1.2"/>' + PROPS[job.prop]
        : "") +
      "</svg>"
    );
  }

  /* Yuvarlak küçük resim (konuşma satırlarında) */
  function avatar(id) {
    var job = JOBS[id];
    return (
      '<span class="avatar" title="' + job.name + '">' +
      '<svg viewBox="16 12 68 68" aria-hidden="true">' +
      '<rect width="100" height="100" fill="' + job.bg + '"/>' + drawPerson(job) +
      "</svg></span>"
    );
  }

  window.JOBS = JOBS;
  window.JOB_ART = { picture: picture, avatar: avatar };
  /* Aynı çizim aracını başka derslerdeki kişiler için de kullanıyoruz */
  window.PERSON_ART = { draw: drawPerson };

  /* Sağlık dersindeki doktor, meslek çiziminden karakter olur */
  if (window.CHARACTERS) {
    window.CHARACTERS.doktor = { name: "Doktor Kaya", color: "#0369a1", bg: "#dbeafe", person: drawPerson(JOBS.doktor) };
  }
})();
