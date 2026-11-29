/* Ayşe'nin ailesi: çizimler ve aile fotoğrafı */
(function () {
  "use strict";

  var draw = window.PERSON_ART.draw;

  var MEMBERS = {
    anne: {
      name: "Melisa",
      bg: "#ede9fe",
      spec: {
        skin: "tan", hair: "bun", hairColor: "#3b2418", outfit: "#7c3aed",
        parts: ['<path d="M42 71 Q50 79 58 71" stroke="#fbbf24" stroke-width="1.8" fill="none"/><circle cx="50" cy="77" r="2" fill="#fbbf24"/>']
      }
    },
    baba: {
      name: "Ahmet",
      bg: "#dbeafe",
      spec: {
        skin: "tan", hair: "short", hairColor: "#292524", outfit: "#2563eb",
        parts: ['<path d="M42 70 L50 80 L58 70 Z" fill="#ffffff"/>'],
        face: ["mustache"]
      }
    },
    kizkardes: {
      name: "Zeynep",
      bg: "#fce7f3",
      spec: {
        skin: "tan", hair: "long", hairColor: "#3b2418", outfit: "#f472b6",
        parts: ['<g fill="#ffffff"><circle cx="40" cy="86" r="2"/><circle cx="58" cy="92" r="2"/><circle cx="50" cy="82" r="1.6"/></g>'],
        hat: '<path d="M60 22 L68 17 L68 27 Z M76 22 L68 17 L68 27 Z" fill="#f43f5e"/><circle cx="68" cy="22" r="2.4" fill="#e11d48"/>'
      }
    }
  };

  function person(key) {
    if (key === "ayse") return window.CHARACTERS.ayse.person;
    return draw(MEMBERS[key].spec);
  }

  /* Tek kişilik resim (kartlarda) */
  function picture(key) {
    var m = MEMBERS[key];
    return (
      '<svg class="job-svg" viewBox="0 0 100 100" role="img" aria-label="' + m.name + '">' +
      '<rect width="100" height="100" fill="' + m.bg + '"/>' +
      '<g transform="translate(0 8)">' + person(key) + "</g>" +
      "</svg>"
    );
  }

  /* Çerçeveli aile fotoğrafı: baba, anne, Ayşe, kız kardeş */
  function photo(label) {
    var people = [
      { key: "baba", s: 2.3, cx: 108 },
      { key: "anne", s: 2.15, cx: 245 },
      { key: "ayse", s: 2.1, cx: 382 },
      { key: "kizkardes", s: 1.7, cx: 506 }
    ];
    return (
      '<svg class="scene-svg family-photo" viewBox="0 0 600 300" role="img" aria-label="' + label + '">' +
      '<rect width="600" height="300" fill="#fef9c3"/>' +
      '<circle cx="530" cy="62" r="34" fill="#fde68a"/>' +
      '<g fill="#ffffff"><ellipse cx="90" cy="56" rx="34" ry="12"/><ellipse cx="112" cy="47" rx="20" ry="12"/></g>' +
      '<path d="M0 220 Q150 190 300 215 T600 205 L600 300 L0 300 Z" fill="#bbf7d0"/>' +
      people.map(function (p) {
        var x = p.cx - 50 * p.s, y = 300 - 100 * p.s;
        return '<g transform="translate(' + x + " " + y + ") scale(" + p.s + ')">' + person(p.key) + "</g>";
      }).join("") +
      /* fotoğraf çerçevesi */
      '<rect x="7" y="7" width="586" height="286" rx="10" fill="none" stroke="#92400e" stroke-width="14"/>' +
      '<rect x="15" y="15" width="570" height="270" rx="4" fill="none" stroke="#fbbf24" stroke-width="2"/>' +
      "</svg>"
    );
  }

  window.FAMILY = MEMBERS;
  window.FAMILY_ART = { picture: picture, photo: photo };
})();
