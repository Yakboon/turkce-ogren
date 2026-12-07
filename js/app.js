(function () {
  "use strict";

  var LEVELS = [
    { id: "a1", code: "A1", name: "Başlangıç" },
    { id: "a2", code: "A2", name: "Temel" },
    { id: "b1", code: "B1", name: "Orta" },
    { id: "b2", code: "B2", name: "Orta Üstü" },
    { id: "c1", code: "C1", name: "İleri" },
    { id: "c2", code: "C2", name: "Ustalık" }
  ];

  var COURSE = window.COURSE || {};
  var app = document.getElementById("app");

  function findLevel(id) {
    return LEVELS.filter(function (l) { return l.id === id; })[0];
  }

  function isReady(id) {
    return !!(COURSE[id] && COURSE[id].lessons && COURSE[id].lessons.length);
  }

  /* ---------- Yönlendirme: #/  ·  #/a1  ·  #/a1/1 ---------- */

  function route() {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (parts.length === 0) {
      renderHome();
    } else if (parts.length === 1) {
      renderLevel(parts[0]);
    } else {
      renderLesson(parts[0], parseInt(parts[1], 10));
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);

  /* ---------- Ana sayfa: seviye seçimi ---------- */

  function renderHome() {
    app.innerHTML =
      '<h1 class="question">Hangi seviyede Türkçe öğrenmek istiyorsun?</h1>' +
      '<div class="levels" role="group" aria-label="Seviye seç">' +
      LEVELS.map(function (l) {
        return (
          '<button class="level level-' + l.id + '" type="button" data-level="' + l.id + '">' +
          '<span class="level-code">' + l.code + "</span>" +
          '<span class="level-name">' + l.name + "</span>" +
          "</button>"
        );
      }).join("") +
      "</div>" +
      '<p class="selection" aria-live="polite"></p>';

    var levelsBox = app.querySelector(".levels");
    var buttons = levelsBox.querySelectorAll(".level");
    var selectionText = app.querySelector(".selection");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var level = findLevel(button.dataset.level);

        if (isReady(level.id)) {
          location.hash = "#/" + level.id;
          return;
        }

        buttons.forEach(function (b) { b.classList.remove("is-selected"); });
        button.classList.add("is-selected");
        levelsBox.classList.add("has-selection");
        selectionText.innerHTML =
          "<strong>" + level.code + " – " + level.name + "</strong> seviyesi yakında hazır olacak.";
      });
    });
  }

  /* ---------- Seviye sayfası: ders listesi ---------- */

  function renderLevel(id) {
    var level = findLevel(id);
    if (!level || !isReady(id)) return renderNotFound();

    var lessons = COURSE[id].lessons;

    app.innerHTML =
      '<div class="view level-' + id + '">' +
      '<a class="back" href="#/">← Seviyeler</a>' +
      '<header class="level-head">' +
      '<span class="badge">' + level.code + "</span>" +
      "<h1>" + level.code + " – " + level.name + "</h1>" +
      "</header>" +
      '<h2 class="section-title">Dersler</h2>' +
      '<ol class="lesson-list">' +
      lessons.map(function (lesson, i) {
        return (
          '<li><a class="lesson-card" href="#/' + id + "/" + (i + 1) + '">' +
          '<span class="lesson-num">' + (i + 1) + "</span>" +
          '<span class="lesson-text">' +
          "<strong>" + (i + 1) + ". Ders: " + lesson.title + "</strong>" +
          "<span>" + lesson.summary + "</span>" +
          "</span>" +
          '<span class="lesson-arrow" aria-hidden="true">→</span>' +
          "</a></li>"
        );
      }).join("") +
      "</ol>" +
      "</div>";
  }

  /* ---------- Ders sayfası ---------- */

  function renderLesson(id, number) {
    var level = findLevel(id);
    var lesson = isReady(id) ? COURSE[id].lessons[number - 1] : null;
    if (!level || !lesson) return renderNotFound();

    var lessons = COURSE[id].lessons;
    var hasTranslations = lesson.blocks.some(function (b) {
      return b.type === "dialogue" || b.type === "phrases" || b.type === "jobsQA" || b.type === "jobsGrid" || b.type === "products" ||
        b.type === "familyQA" || b.type === "wordGroups" || b.type === "pronouns" ||
        b.type === "pluralCards" || b.type === "objects" || b.type === "colors" ||
        b.type === "clocks" || b.type === "seasons" || b.type === "routine" ||
        b.type === "cases" || b.type === "directions" || b.type === "transport" || b.type === "menu" ||
        b.type === "weather" || b.type === "clothes" || b.type === "countries" || b.type === "whose" ||
        b.type === "form" || b.type === "diary" || b.type === "hobbies" ||
        b.type === "vocab" || b.type === "scale" || b.type === "reading" || b.type === "speak" || b.type === "portraits" || b.type === "write";
    });

    var prevLink = number > 1
      ? '<a class="btn" href="#/' + id + "/" + (number - 1) + '">← Önceki ders</a>'
      : "<span></span>";
    var nextLink = number < lessons.length
      ? '<a class="btn btn-primary" href="#/' + id + "/" + (number + 1) + '">Sonraki ders: ' + lessons[number].title + " →</a>"
      : '<a class="btn" href="#/' + id + '">' + level.code + " dersleri</a>";

    app.innerHTML =
      '<article class="view lesson level-' + id + '">' +
      '<a class="back" href="#/' + id + '">← ' + level.code + " dersleri</a>" +
      '<header class="lesson-head">' +
      '<p class="eyebrow"><span class="badge badge-sm">' + level.code + "</span> " + number + ". Ders</p>" +
      "<h1>" + lesson.title + "</h1>" +
      (lesson.intro ? '<p class="lead">' + lesson.intro + "</p>" : "") +
      (hasTranslations
        ? '<button class="toggle-en" type="button" aria-pressed="false">İngilizce çeviriyi göster</button>'
        : "") +
      "</header>" +
      lesson.blocks.map(renderBlock).join("") +
      '<nav class="lesson-nav">' + prevLink + nextLink + "</nav>" +
      "</article>";

    setupQuizzes();
    setupWriting(id, number);

    var toggle = app.querySelector(".toggle-en");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var article = app.querySelector(".lesson");
        var on = article.classList.toggle("show-en");
        toggle.setAttribute("aria-pressed", String(on));
        toggle.textContent = on ? "İngilizce çeviriyi gizle" : "İngilizce çeviriyi göster";
      });
    }
  }

  var ART = window.CHARACTER_ART;
  var PEOPLE = window.CHARACTERS || {};
  var JOBS = window.JOBS || {};
  var JOB_ART = window.JOB_ART;
  var FOOD_ART = window.FOOD_ART;
  var FAMILY_ART = window.FAMILY_ART;
  var PICTO = window.PICTO;
  var HOME_ART = window.HOME_ART;
  var TIME_ART = window.TIME_ART;
  var CITY_ART = window.CITY_ART;
  var CAFE_ART = window.CAFE_ART;
  var WEATHER_ART = window.WEATHER_ART;
  var HEALTH_ART = window.HEALTH_ART;
  var EXTRA_ART = window.EXTRA_ART;

  /* "küme:anahtar" biçimindeki resim adını çizime çevirir: "city:vapur", "hobby:kamp" */
  function iconFor(ref, bg) {
    var parts = ref.split(":"), set = parts[0], key = parts[1];
    if (set === "city") return CITY_ART.vehicle(key, bg);
    if (set === "cafe") return CAFE_ART.icon(key, bg);
    if (set === "food") return FOOD_ART.icon(key, bg);
    if (set === "clothes") return WEATHER_ART.clothes(key, bg);
    if (set === "weather") return WEATHER_ART.weather(key, bg);
    if (set === "home") return HOME_ART.icon(key, bg);
    if (set === "hobby") return EXTRA_ART.hobby(key, bg);
    if (set === "job") return JOB_ART.picture(key);
    return "";
  }

  /* Alıştırmaları çalıştır: seçeneğe tıklayınca doğru/yanlış göster */
  function setupQuizzes() {
    app.querySelectorAll("[data-quiz]").forEach(function (quiz) {
      var items = quiz.querySelectorAll(".quiz-item");
      var score = quiz.querySelector(".quiz-score");
      var reset = quiz.querySelector(".quiz-reset");
      var done = 0, right = 0;

      function updateScore() {
        score.textContent = done === items.length
          ? items.length + " sorudan " + right + " tanesini doğru bildin!"
          : right + " doğru · " + (items.length - done) + " soru kaldı";
        reset.hidden = done !== items.length;
      }

      quiz.addEventListener("click", function (e) {
        var btn = e.target.closest(".quiz-opt");
        if (!btn) return;
        var item = btn.closest(".quiz-item");
        if (item.classList.contains("is-done")) return;

        var answer = item.dataset.answer;
        var ok = btn.dataset.opt === answer;
        item.classList.add("is-done", ok ? "is-right" : "is-wrong");
        var suffix = item.querySelector(".quiz-suffix");
        if (suffix) suffix.textContent = answer.replace(/^-/, "");
        btn.classList.add(ok ? "picked-right" : "picked-wrong");
        if (!ok) item.querySelector('[data-opt="' + answer + '"]').classList.add("picked-right");

        done++;
        if (ok) right++;
        updateScore();
      });

      reset.addEventListener("click", function () {
        items.forEach(function (item) {
          item.classList.remove("is-done", "is-right", "is-wrong");
          var suffix = item.querySelector(".quiz-suffix");
          if (suffix) suffix.textContent = "___";
          item.querySelectorAll(".quiz-opt").forEach(function (b) { b.classList.remove("picked-right", "picked-wrong"); });
        });
        done = 0; right = 0;
        score.textContent = "";
        reset.hidden = true;
      });
    });
  }

  /* Yazma görevleri: kelime sayacı; yazılan metin bu tarayıcıda saklanır */
  function setupWriting(id, number) {
    app.querySelectorAll(".write-input").forEach(function (box, i) {
      var key = "turkce-yaz:" + id + "/" + number + ":" + i;
      var count = box.parentNode.querySelector(".write-count");
      var min = Number(box.dataset.min) || 0;

      function update() {
        var words = box.value.trim() ? box.value.trim().split(/\s+/).length : 0;
        count.textContent = words + " kelime" + (min ? " · hedef: en az " + min : "");
        count.classList.toggle("is-enough", min > 0 && words >= min);
      }

      try { box.value = localStorage.getItem(key) || ""; } catch (e) { /* depolama kapalı */ }
      update();
      box.addEventListener("input", function () {
        update();
        try { localStorage.setItem(key, box.value); } catch (e) { /* depolama kapalı */ }
      });
    });
  }

  /* ---------- Sayıyı Türkçe yazıya çevirme: 25 → "yirmi beş" ---------- */

  var ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
  var TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];

  function below1000(n) {
    var h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), o = n % 10, p = [];
    if (h) p.push(h === 1 ? "yüz" : ONES[h] + " yüz");   // 100 = "yüz" (bir yüz değil)
    if (t) p.push(TENS[t]);
    if (o) p.push(ONES[o]);
    return p.join(" ");
  }

  function numberToWords(n) {
    if (n === 0) return "sıfır";
    var parts = [];
    var millions = Math.floor(n / 1000000);
    if (millions) { parts.push(below1000(millions) + " milyon"); n %= 1000000; }
    var thousands = Math.floor(n / 1000);
    if (thousands) { parts.push(thousands === 1 ? "bin" : below1000(thousands) + " bin"); n %= 1000; }  // 1000 = "bin"
    if (n) parts.push(below1000(n));
    return parts.join(" ");
  }

  /* 10000 → "10.000" (Türkçede binler nokta ile ayrılır) */
  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  /* Ders içindeki bloklar: alfabe, harf grupları, not */
  function renderBlock(block) {
    if (block.type === "alphabet") {
      var vowels = block.vowels;
      return (
        '<section class="block">' +
        '<div class="legend">' +
        '<span><i class="dot dot-vowel"></i>Ünlü harf</span>' +
        '<span><i class="dot dot-consonant"></i>Ünsüz harf</span>' +
        "</div>" +
        '<div class="alphabet">' +
        block.letters.map(function (pair) {
          var kind = vowels.indexOf(pair[1]) !== -1 ? "vowel" : "consonant";
          return (
            '<div class="letter letter-' + kind + '">' +
            '<span class="letter-upper">' + pair[0] + "</span>" +
            '<span class="letter-lower">' + pair[1] + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div>" +
        "</section>"
      );
    }

    if (block.type === "groups") {
      return (
        '<section class="block groups">' +
        block.groups.map(function (g) {
          return (
            '<div class="group-card group-' + g.kind + '">' +
            '<h2>' + g.title + ' <span class="count">' + g.letters.length + " harf</span></h2>" +
            '<div class="chips">' +
            g.letters.map(function (pair) {
              return '<span class="chip">' + pair[0] + " " + pair[1] + "</span>";
            }).join("") +
            "</div>" +
            (g.text ? "<p>" + g.text + "</p>" : "") +
            "</div>"
          );
        }).join("") +
        "</section>"
      );
    }

    if (block.type === "scene") {
      return (
        '<figure class="block scene">' +
        ART.scene(block.left, block.right, block.leftText, block.rightText, block.caption || "", block.setting) +
        (block.caption ? "<figcaption>" + block.caption + "</figcaption>" : "") +
        "</figure>"
      );
    }

    if (block.type === "dialogue") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="dialogue">' +
        block.lines.map(function (line) {
          var who = PEOPLE[line.who];
          var side = line.who === block.left ? "left" : "right";
          return (
            '<div class="line line-' + side + '" style="--who:' + who.color + ";--who-bg:" + who.bg + '">' +
            ART.avatar(line.who) +
            '<div class="bubble">' +
            '<span class="who">' + who.name + "</span>" +
            '<p class="tr">' + line.tr + "</p>" +
            (line.en ? '<p class="en" lang="en">' + line.en + "</p>" : "") +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    if (block.type === "phrases") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="phrases">' +
        block.items.map(function (item) {
          return (
            '<div class="phrase">' +
            '<span class="phrase-label">' + item.label + "</span>" +
            '<p class="phrase-line">' + ART.avatar(item.ask || block.ask) + "<span>" + item.q + "</span></p>" +
            '<p class="phrase-line">' + ART.avatar(item.answer || block.answer) + "<span>" + item.a + "</span></p>" +
            (item.en ? '<p class="en" lang="en">' + item.en + "</p>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    if (block.type === "table") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="table-wrap"><table class="table' + (block.wrap ? " table-wrap-text" : "") + '">' +
        "<thead><tr>" + block.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead>" +
        "<tbody>" +
        block.rows.map(function (row) {
          return "<tr>" + row.map(function (cell) { return "<td>" + cell + "</td>"; }).join("") + "</tr>";
        }).join("") +
        "</tbody></table></div>" +
        "</section>"
      );
    }

    if (block.type === "jobsQA") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="job-qa-list">' +
        block.items.map(function (item) {
          var job = JOBS[item.job];
          return (
            '<div class="job-qa">' +
            '<div class="job-pic">' + JOB_ART.picture(item.job) + "</div>" +
            '<div class="job-qa-text">' +
            '<span class="job-name">' + job.name + '<span class="en" lang="en">' + job.en + "</span></span>" +
            '<p class="phrase-line">' + ART.avatar(block.ask) + "<span>" + block.question + "</span></p>" +
            (block.questionEn ? '<p class="en" lang="en">' + block.questionEn + "</p>" : "") +
            '<p class="phrase-line answer">' + JOB_ART.avatar(item.job) + "<span>" + item.answer + "</span></p>" +
            (item.en ? '<p class="en" lang="en">' + item.en + "</p>" : "") +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    if (block.type === "jobsGrid") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="job-grid">' +
        block.jobs.map(function (id) {
          var job = JOBS[id];
          return (
            '<figure class="job-card">' +
            JOB_ART.picture(id) +
            "<figcaption>" + job.name + '<span class="en" lang="en">' + job.en + "</span></figcaption>" +
            "</figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Büyük sayı kartları: rakam + okunuşu */
    if (block.type === "numbers") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="num-cards' + (block.wide ? " num-cards-wide" : "") + '">' +
        block.numbers.map(function (n) {
          return (
            '<div class="num-card">' +
            '<span class="num-digit">' + formatNumber(n) + "</span>" +
            '<span class="num-word">' + numberToWords(n) + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* 1'den 100'e tablo */
    if (block.type === "numberGrid") {
      var cells = "";
      for (var n = block.from; n <= block.to; n++) {
        cells +=
          '<div class="num-cell' + (n % 10 === 0 ? " is-ten" : "") + '">' +
          '<span class="num-digit">' + n + "</span>" +
          '<span class="num-word">' + numberToWords(n) + "</span>" +
          "</div>";
      }
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="num-grid">' + cells + "</div>" +
        "</section>"
      );
    }

    /* Ürün kartları: resim, ad, miktar, fiyat (rakam + yazı) */
    if (block.type === "products") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="product-grid">' +
        block.items.map(function (p) {
          return (
            '<figure class="product">' +
            '<div class="product-pic">' + FOOD_ART.icon(p.icon, p.bg) + "</div>" +
            "<figcaption>" +
            '<span class="product-name">' + p.name + "</span>" +
            (p.en ? '<span class="en" lang="en">' + p.en + "</span>" : "") +
            '<span class="product-unit">' + p.unit + "</span>" +
            '<span class="price-tag">' + formatNumber(p.price) + " TL</span>" +
            '<span class="price-word">' + numberToWords(p.price) + " lira</span>" +
            "</figcaption></figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Market fişi: satırlar, toplam, ödenen, para üstü */
    if (block.type === "receipt") {
      var total = block.lines.reduce(function (sum, l) { return sum + l[1]; }, 0);
      var change = block.paid - total;
      function row(label, amount, cls) {
        return (
          '<div class="receipt-row' + (cls ? " " + cls : "") + '">' +
          "<span>" + label + "</span>" +
          '<span class="receipt-amount">' + formatNumber(amount) + " TL" +
          '<small>' + numberToWords(amount) + " lira</small></span>" +
          "</div>"
        );
      }
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="receipt">' +
        '<p class="receipt-head">MARKET<br><small>Fiş</small></p>' +
        block.lines.map(function (l) { return row(l[0], l[1]); }).join("") +
        row("Toplam", total, "is-total") +
        row("Ödenen", block.paid) +
        row("Para üstü", change, "is-change") +
        '<p class="receipt-foot">Teşekkür ederiz!</p>' +
        "</div></section>"
      );
    }

    /* Çerçeveli aile fotoğrafı ve altında kim kimdir */
    if (block.type === "familyPhoto") {
      return (
        '<figure class="block scene">' +
        FAMILY_ART.photo("Ayşe'nin aile fotoğrafı") +
        '<figcaption class="photo-caption">' +
        block.caption.map(function (c) {
          return '<span class="photo-label"><small>' + c[0] + "</small>" + c[1] + "</span>";
        }).join("") +
        "</figcaption></figure>"
      );
    }

    /* "Bu kim?" kartları */
    if (block.type === "familyQA") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="job-qa-list">' +
        block.items.map(function (item) {
          return (
            '<div class="job-qa">' +
            '<div class="job-pic">' + FAMILY_ART.picture(item.member) + "</div>" +
            '<div class="job-qa-text">' +
            '<span class="job-name">' + item.label + "</span>" +
            '<p class="phrase-line">' + ART.avatar(block.ask) + "<span>" + block.question + "</span></p>" +
            (block.questionEn ? '<p class="en" lang="en">' + block.questionEn + "</p>" : "") +
            '<p class="phrase-line answer">' + ART.avatar(block.answer) + "<span>" + item.answer + "</span></p>" +
            (item.en ? '<p class="en" lang="en">' + item.en + "</p>" : "") +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Gruplanmış kelime listesi */
    if (block.type === "wordGroups") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        block.groups.map(function (g) {
          return (
            '<div class="word-group">' +
            "<h3>" + g.title + "</h3>" +
            '<div class="word-list">' +
            g.words.map(function (w) {
              return (
                '<div class="word">' +
                '<span class="word-tr">' + w.tr + "</span>" +
                (w.desc ? '<span class="word-desc">' + w.desc + "</span>" : "") +
                (w.en ? '<span class="en" lang="en">' + w.en + "</span>" : "") +
                "</div>"
              );
            }).join("") +
            "</div></div>"
          );
        }).join("") +
        "</section>"
      );
    }

    /* Kişi zamirleri kartları */
    if (block.type === "pronouns") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="pronoun-grid">' +
        block.items.map(function (it) {
          return (
            '<div class="pronoun-card">' +
            PICTO.pronoun(it.p) +
            '<span class="pronoun-word">' + it.p + "</span>" +
            '<span class="word-desc">' + it.desc + "</span>" +
            '<span class="en" lang="en">' + it.en + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Tekil → çoğul resimli kartlar */
    if (block.type === "pluralCards") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="plural-grid">' +
        block.items.map(function (it) {
          var pic = FOOD_ART.icon(it.icon, it.bg);
          return (
            '<div class="plural-card">' +
            '<div class="plural-side"><div class="plural-pics one">' + pic + "</div><span>bir " + it.sg + "</span></div>" +
            '<span class="plural-arrow" aria-hidden="true">→</span>' +
            '<div class="plural-side"><div class="plural-pics many">' + pic + pic + pic + "</div><span>" + it.pl + "</span></div>" +
            (it.en ? '<p class="en" lang="en">' + it.en + "</p>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Küçük alıştırma: doğru eki seç */
    if (block.type === "suffixQuiz") {
      return (
        '<section class="block quiz" data-quiz>' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="quiz-items">' +
        block.items.map(function (it) {
          return (
            '<div class="quiz-item" data-answer="' + it.answer + '">' +
            '<span class="quiz-word">' + it.word + '<span class="quiz-suffix">___</span>' +
            (it.after ? '<span class="quiz-after"> ' + it.after + "</span>" : "") + "</span>" +
            '<span class="quiz-opts">' +
            (it.options || block.options).map(function (o) {
              return '<button type="button" class="quiz-opt" data-opt="' + o + '">' + o + "</button>";
            }).join("") +
            "</span></div>"
          );
        }).join("") +
        "</div>" +
        '<div class="quiz-footer"><p class="quiz-score" aria-live="polite"></p>' +
        '<button type="button" class="btn quiz-reset" hidden>Tekrar dene</button></div>' +
        "</section>"
      );
    }

    /* Ev resmi */
    if (block.type === "houseScene") {
      return (
        '<figure class="block scene">' + HOME_ART.house(block.caption) +
        (block.caption ? "<figcaption>" + block.caption + "</figcaption>" : "") +
        "</figure>"
      );
    }

    /* bu / şu / o şeması */
    if (block.type === "distance") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<figure class="scene">' + PICTO.distance() + "</figure>" +
        "</section>"
      );
    }

    /* Resimli eşya kartları */
    if (block.type === "objects") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="job-grid">' +
        block.items.map(function (it) {
          return (
            '<figure class="job-card">' + HOME_ART.icon(it.icon, it.bg) +
            "<figcaption>" + it.name + '<span class="en" lang="en">' + it.en + "</span></figcaption>" +
            "</figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Renk örnekleri */
    if (block.type === "colors") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="color-grid">' +
        block.items.map(function (c) {
          return (
            '<div class="color-card">' +
            '<span class="swatch" style="background:' + c.hex + '"></span>' +
            '<span class="color-name">' + c.name + "</span>" +
            '<span class="en" lang="en">' + c.en + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Saat kartları: kadranlı saat, dijital saat, okunuşu */
    if (block.type === "clocks") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="clock-grid">' +
        block.items.map(function (c) {
          var digital = (c.h < 10 ? "0" : "") + c.h + "." + (c.m < 10 ? "0" : "") + c.m;
          /* Okunuş: önce saat, sonra dakika. 12.30 → "Saat on iki otuz." · 8.05 → "sekiz sıfır beş" */
          var minutes = c.m === 0 ? "" : " <b>" + (c.m < 10 ? "sıfır " : "") + numberToWords(c.m) + "</b>";
          var text = c.tr || "Saat " + numberToWords(c.h) + minutes + ".";
          var en = c.en || "It's " + c.h + ":" + (c.m < 10 ? "0" : "") + c.m + ".";
          return (
            '<div class="clock-card">' +
            TIME_ART.clock(c.h, c.m) +
            '<span class="clock-digital">' + digital + "</span>" +
            '<span class="clock-text">' + text + "</span>" +
            '<span class="en" lang="en">' + en + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Mevsim kartları ve ayları */
    if (block.type === "seasons") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="season-grid">' +
        block.items.map(function (s) {
          return (
            '<div class="season-card">' +
            TIME_ART.season(s.key) +
            '<div class="season-body">' +
            '<span class="season-name">' + s.name + '<span class="en" lang="en">' + s.en + "</span></span>" +
            '<ul class="month-list">' +
            s.months.map(function (m) {
              return '<li><span class="month-num">' + m[0] + "</span>" + m[1] + '<span class="en" lang="en">' + m[2] + "</span></li>";
            }).join("") +
            "</ul></div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Fiil kartları: mastar, anlamı, "ben" ile şimdiki zaman */
    if (block.type === "verbs") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="verb-grid">' +
        block.items.map(function (v, i) {
          return (
            '<div class="verb-card">' +
            '<span class="verb-num">' + (i + 1) + "</span>" +
            '<span class="verb-inf">' + v.stem + '<span class="verb-mak">' + v.mak + "</span></span>" +
            '<span class="verb-en" lang="en">' + v.en + "</span>" +
            '<span class="verb-prog">' + v.prog[0] + "<b>" + v.prog[1] + "</b></span>" +
            (v.tip ? '<span class="verb-tip">' + v.tip + "</span>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Bir günün akışı: saat + cümle */
    if (block.type === "routine") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<ol class="routine">' +
        block.items.map(function (r) {
          var digital = (r.h < 10 ? "0" : "") + r.h + "." + (r.m < 10 ? "0" : "") + r.m;
          return (
            '<li class="routine-item">' +
            '<span class="routine-clock">' + TIME_ART.clock(r.h, r.m) + "</span>" +
            '<span class="clock-digital">' + digital + "</span>" +
            '<span class="routine-text"><span class="tr">' + r.tr + '</span><span class="en" lang="en">' + r.en + "</span></span>" +
            "</li>"
          );
        }).join("") +
        "</ol></section>"
      );
    }

    /* Şehir haritası */
    if (block.type === "cityMap") {
      return (
        '<figure class="block scene">' + CITY_ART.map() +
        (block.caption ? "<figcaption>" + block.caption + "</figcaption>" : "") +
        "</figure>"
      );
    }

    /* Nerede / nereye / nereden kartları */
    if (block.type === "cases") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="case-grid">' +
        block.items.map(function (c) {
          return (
            '<div class="case-card">' +
            CITY_ART.caseIcon(c.icon) +
            '<span class="case-q">' + c.q + "</span>" +
            '<span class="case-suffix">' + c.suffix + "</span>" +
            '<span class="case-ex">' + c.ex + "</span>" +
            '<span class="en" lang="en">' + c.en + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Yön tarifi kartları */
    if (block.type === "directions") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="dir-grid">' +
        block.items.map(function (d) {
          return (
            '<div class="dir-card">' +
            CITY_ART.arrow(d.icon) +
            '<span class="dir-main">' + d.sen + "</span>" +
            '<span class="dir-polite">kibar: <b>' + d.siz + "</b></span>" +
            '<span class="en" lang="en">' + d.en + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Ulaşım araçları ve "ile" hâlleri */
    if (block.type === "transport") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="job-grid">' +
        block.items.map(function (v) {
          return (
            '<figure class="job-card">' + CITY_ART.vehicle(v.icon, v.bg) +
            "<figcaption>" + v.name +
            '<span class="with-form">' + v.with + "</span>" +
            '<span class="en" lang="en">' + v.en + "</span></figcaption>" +
            "</figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Kafe menüsü */
    if (block.type === "menu") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="menu-board">' +
        '<p class="menu-head">MENÜ</p>' +
        block.groups.map(function (g) {
          return (
            '<div class="menu-group"><h3>' + g.title + "</h3>" +
            '<div class="product-grid">' +
            g.items.map(function (p) {
              return (
                '<figure class="product">' +
                '<div class="product-pic">' + CAFE_ART.icon(p.icon, p.bg) + "</div>" +
                "<figcaption>" +
                '<span class="product-name">' + p.name + "</span>" +
                '<span class="en" lang="en">' + p.en + "</span>" +
                '<span class="price-tag">' + formatNumber(p.price) + " TL</span>" +
                '<span class="price-word">' + numberToWords(p.price) + " lira</span>" +
                "</figcaption></figure>"
              );
            }).join("") +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Hava durumu kartları */
    if (block.type === "weather") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="job-grid">' +
        block.items.map(function (w) {
          return (
            '<figure class="job-card">' + WEATHER_ART.weather(w.icon) +
            "<figcaption>" + w.name +
            '<span class="with-form">' + w.sentence + "</span>" +
            '<span class="en" lang="en">' + w.en + "</span></figcaption>" +
            "</figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Haftalık hava tahmini */
    if (block.type === "forecast") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="forecast">' +
        '<p class="forecast-city">' + block.city + "</p>" +
        '<div class="forecast-days">' +
        block.days.map(function (d) {
          return (
            '<div class="forecast-day">' +
            '<span class="forecast-name">' + d.day + "</span>" +
            WEATHER_ART.weatherSmall(d.icon) +
            '<span class="forecast-temp"><b>' + d.hi + "°</b> " + d.lo + "°</span>" +
            '<span class="forecast-word">' + d.word + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></div></section>"
      );
    }

    /* Kıyafet kartları */
    if (block.type === "clothes") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="job-grid">' +
        block.items.map(function (c) {
          return (
            '<figure class="job-card">' + WEATHER_ART.clothes(c.icon, c.bg) +
            "<figcaption>" + c.name +
            (c.verb ? '<span class="with-form">' + c.verb + "</span>" : "") +
            '<span class="en" lang="en">' + c.en + "</span></figcaption>" +
            "</figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Vücut şeması */
    if (block.type === "bodyDiagram") {
      return (
        '<figure class="block scene">' + HEALTH_ART.body() +
        (block.caption ? "<figcaption>" + block.caption + "</figcaption>" : "") +
        "</figure>"
      );
    }

    /* Çoktan seçmeli sorular (aynı alıştırma motorunu kullanır) */
    if (block.type === "mcq") {
      return (
        '<section class="block quiz" data-quiz>' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="quiz-items quiz-mcq-list">' +
        block.items.map(function (it, i) {
          return (
            '<div class="quiz-item quiz-mcq" data-answer="' + it.answer + '">' +
            '<span class="quiz-word"><span class="quiz-n">' + (i + 1) + ".</span> " + it.q + "</span>" +
            '<span class="quiz-opts">' +
            it.options.map(function (o) {
              return '<button type="button" class="quiz-opt" data-opt="' + o + '">' + o + "</button>";
            }).join("") +
            "</span></div>"
          );
        }).join("") +
        "</div>" +
        '<div class="quiz-footer"><p class="quiz-score" aria-live="polite"></p>' +
        '<button type="button" class="btn quiz-reset" hidden>Tekrar dene</button></div>' +
        "</section>"
      );
    }

    /* A1 özeti: bütün dersler, bağlantılarıyla */
    if (block.type === "lessonSummary") {
      var all = COURSE[block.level].lessons;
      var upTo = block.upTo || all.length - 1;
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        '<div class="summary-grid">' +
        all.slice(0, upTo).map(function (l, i) {
          return (
            '<a class="summary-card" href="#/' + block.level + "/" + (i + 1) + '">' +
            '<span class="lesson-num">' + (i + 1) + "</span>" +
            '<span class="lesson-text"><strong>' + l.title + "</strong><span>" + l.summary + "</span></span>" +
            "</a>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Ülke kartları: bayrak, ülke, kişi, dil */
    if (block.type === "countries") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="country-grid">' +
        block.items.map(function (c) {
          return (
            '<div class="country-card">' + EXTRA_ART.flag(c.flag) +
            '<span class="country-name">' + c.country + '<span class="en" lang="en">' + c.en + "</span></span>" +
            '<span class="country-row"><span>kişi</span><b>' + c.person + "</b></span>" +
            '<span class="country-row"><span>dil</span><b>' + c.lang + "</b></span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Büyük resimler: apartman, soy ağacı */
    if (block.type === "building" || block.type === "familyTree") {
      return (
        '<section class="block">' +
        (block.title ? '<h2 class="block-title">' + block.title + "</h2>" : "") +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<figure class="scene">' + (block.type === "building" ? EXTRA_ART.building() : EXTRA_ART.familyTree()) +
        (block.caption ? "<figcaption>" + block.caption + "</figcaption>" : "") +
        "</figure></section>"
      );
    }

    /* "Bu kimin?" kartları */
    if (block.type === "whose") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="job-qa-list">' +
        block.items.map(function (it) {
          return (
            '<div class="job-qa">' +
            '<div class="job-pic">' + iconFor(it.icon, it.bg) + "</div>" +
            '<div class="job-qa-text">' +
            '<p class="phrase-line">' + ART.avatar(block.ask) + "<span>" + it.q + "</span></p>" +
            '<p class="phrase-line answer">' + ART.avatar(block.answer) + "<span>" + it.a + "</span></p>" +
            (it.en ? '<p class="en" lang="en">' + it.en + "</p>" : "") +
            "</div></div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Form: doldurulmuş örnek ya da öğrencinin dolduracağı boş form */
    if (block.type === "form") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="form-card' + (block.blank ? " is-blank" : "") + '">' +
        '<p class="form-head">' + block.heading + "</p>" +
        block.fields.map(function (f) {
          return (
            '<label class="form-row"><span class="form-label">' + f[0] +
            (f[2] ? '<span class="en" lang="en">' + f[2] + "</span>" : "") + "</span>" +
            (block.blank
              ? '<input class="form-input" type="text" autocomplete="off" placeholder="' + (f[1] || "") + '">'
              : '<span class="form-value">' + f[1] + "</span>") +
            "</label>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Günlük: resim + ne zaman + cümle */
    if (block.type === "diary") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="diary">' +
        block.items.map(function (d) {
          return (
            '<div class="diary-item">' +
            '<div class="diary-pic">' + iconFor(d.icon, d.bg) + "</div>" +
            '<div class="diary-text"><span class="diary-when">' + d.when + "</span>" +
            '<span class="tr">' + d.tr + "</span>" +
            '<span class="en" lang="en">' + d.en + "</span></div>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Hobi kartları */
    if (block.type === "hobbies") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="job-grid">' +
        block.items.map(function (h) {
          return (
            '<figure class="job-card">' + iconFor(h.icon, h.bg) +
            "<figcaption>" + h.name +
            '<span class="with-form">' + h.like + "</span>" +
            '<span class="en" lang="en">' + h.en + "</span></figcaption>" +
            "</figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Dersin yeni kelimeleri: kelime, tür, anlam, örnek cümle */
    if (block.type === "vocab") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="vocab-grid">' +
        block.items.map(function (w, i) {
          return (
            '<div class="vocab-card">' +
            '<span class="verb-num">' + (i + 1) + "</span>" +
            '<span class="vocab-kind vocab-kind-' + w.kind + '">' + w.kind + "</span>" +
            '<span class="vocab-word">' + w.tr + "</span>" +
            '<span class="verb-en" lang="en">' + w.en + "</span>" +
            '<p class="vocab-ex">' + w.ex + "</p>" +
            (w.exEn ? '<p class="en" lang="en">' + w.exEn + "</p>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Portreler: dış görünüş kartları */
    if (block.type === "portraits") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="job-grid">' +
        block.items.map(function (p) {
          return (
            '<figure class="job-card">' + window.A2_ART.portrait(p.art, p.bg) +
            "<figcaption>" + p.name +
            '<span class="with-form">' + p.desc + "</span>" +
            '<span class="en" lang="en">' + p.en + "</span></figcaption>" +
            "</figure>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Sıklık ölçeği: her zaman → hiçbir zaman */
    if (block.type === "scale") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="scale">' +
        block.items.map(function (s) {
          return (
            '<div class="scale-row">' +
            '<span class="scale-word">' + s.tr + '<span class="en" lang="en">' + s.en + "</span></span>" +
            '<span class="scale-bar"><i style="width:' + s.pct + '%"></i></span>' +
            '<span class="scale-ex">' + s.ex + "</span>" +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    /* Okuma metni (variant: "ad" → ilan kâğıdı) */
    if (block.type === "reading") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="reading' + (block.variant ? " reading-" + block.variant : "") + '">' +
        block.paragraphs.map(function (p) {
          return '<p class="tr">' + p.tr + "</p>" + (p.en ? '<p class="en" lang="en">' + p.en + "</p>" : "");
        }).join("") +
        "</div></section>"
      );
    }

    /* Konuşma soruları: öğrenci kendi cevabını verir */
    if (block.type === "speak") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<ol class="speak">' +
        block.items.map(function (it) {
          return (
            "<li>" +
            '<p class="speak-q">' + it.q + "</p>" +
            (it.en ? '<p class="en" lang="en">' + it.en + "</p>" : "") +
            '<p class="speak-sample"><span>Örnek:</span> ' + it.sample + "</p>" +
            "</li>"
          );
        }).join("") +
        "</ol></section>"
      );
    }

    /* Yazma görevi: görev, kullanılacak kelimeler, yazı alanı, örnek metin */
    if (block.type === "write") {
      return (
        '<section class="block">' +
        '<h2 class="block-title">' + block.title + "</h2>" +
        (block.intro ? '<p class="block-intro">' + block.intro + "</p>" : "") +
        '<div class="write-list">' +
        block.items.map(function (it) {
          return (
            '<div class="write-task">' +
            '<p class="write-q">' + it.task + "</p>" +
            (it.en ? '<p class="en" lang="en">' + it.en + "</p>" : "") +
            (it.words ? '<p class="write-words"><span>Kullan:</span> ' + it.words.map(function (w) { return "<b>" + w + "</b>"; }).join(" · ") + "</p>" : "") +
            '<textarea class="write-input" rows="6" lang="tr" spellcheck="false" data-min="' + (it.min || 0) + '" placeholder="Buraya yaz…" aria-label="Yazma alanı"></textarea>' +
            '<p class="write-count" aria-live="polite"></p>' +
            (it.sample ? '<details class="write-sample"><summary>Örnek metni göster</summary><p>' + it.sample + "</p></details>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></section>"
      );
    }

    if (block.type === "note") {
      return (
        '<aside class="block note">' +
        '<p class="note-title">' + (block.title || "Not") + "</p>" +
        "<p>" + block.text + "</p>" +
        "</aside>"
      );
    }

    return "";
  }

  function renderNotFound() {
    app.innerHTML =
      '<div class="view">' +
      '<a class="back" href="#/">← Seviyeler</a>' +
      "<h1>Sayfa bulunamadı</h1>" +
      "<p>Bu sayfa henüz hazır değil.</p>" +
      "</div>";
  }

  route();
})();
