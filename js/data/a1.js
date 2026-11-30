/* A1 – Başlangıç seviyesi dersleri */
window.COURSE = window.COURSE || {};

(function () {
  /* Türk alfabesinin 29 harfi: [büyük, küçük] */
  var LETTERS = [
    ["A", "a"], ["B", "b"], ["C", "c"], ["Ç", "ç"], ["D", "d"], ["E", "e"],
    ["F", "f"], ["G", "g"], ["Ğ", "ğ"], ["H", "h"], ["I", "ı"], ["İ", "i"],
    ["J", "j"], ["K", "k"], ["L", "l"], ["M", "m"], ["N", "n"], ["O", "o"],
    ["Ö", "ö"], ["P", "p"], ["R", "r"], ["S", "s"], ["Ş", "ş"], ["T", "t"],
    ["U", "u"], ["Ü", "ü"], ["V", "v"], ["Y", "y"], ["Z", "z"]
  ];

  var VOWELS = ["a", "e", "ı", "i", "o", "ö", "u", "ü"];

  var vowelLetters = LETTERS.filter(function (p) { return VOWELS.indexOf(p[1]) !== -1; });
  var consonantLetters = LETTERS.filter(function (p) { return VOWELS.indexOf(p[1]) === -1; });

  window.COURSE.a1 = {
    lessons: [
      {
        title: "Türk Alfabesi",
        summary: "29 harf: 8 ünlü ve 21 ünsüz",
        intro: "Türk alfabesinde <strong>29 harf</strong> vardır. Aşağıda her harfin büyük ve küçük hâlini görebilirsin.",
        blocks: [
          { type: "alphabet", letters: LETTERS, vowels: VOWELS },
          {
            type: "groups",
            groups: [
              {
                kind: "vowel",
                title: "Ünlü harfler",
                letters: vowelLetters,
                text: "Türkçede 8 ünlü (sesli) harf vardır."
              },
              {
                kind: "consonant",
                title: "Ünsüz harfler",
                letters: consonantLetters,
                text: "Türkçede 21 ünsüz (sessiz) harf vardır."
              }
            ]
          },
          {
            type: "note",
            title: "Önemli",
            text: "Bu ünlü ve ünsüz harfleri dilbilgisi (gramer) konularında çok sık kullanacağız. Türkçedeki birçok kural, bir kelimenin hangi ünlü ya da ünsüz harfle bittiğine göre değişir. Bu yüzden hangi harfin ünlü, hangisinin ünsüz olduğunu iyi öğrenmek çok önemli."
          }
        ]
      },

      /* ---------------- 2. Ders: Tanışma ---------------- */
      {
        title: "Tanışma",
        summary: "Merhaba demek, isim, memleket ve yaşanan şehir",
        intro: "Tom ve Ayşe birbirini tanımıyor. Bugün ilk kez karşılaşıyorlar. Onların konuşmasını oku ve tanışırken neler söylendiğini öğren.",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Merhaba!",
            rightText: "Merhaba!",
            caption: "Tom ve Ayşe parkta karşılaşıyor."
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "tom",  tr: "Merhaba!", en: "Hello!" },
              { who: "ayse", tr: "Merhaba!", en: "Hello!" },
              { who: "tom",  tr: "Benim adım Tom. Senin adın ne?", en: "My name is Tom. What is your name?" },
              { who: "ayse", tr: "Benim adım Ayşe. Memnun oldum.", en: "My name is Ayşe. Nice to meet you." },
              { who: "tom",  tr: "Ben de memnun oldum.", en: "Nice to meet you too." },
              { who: "ayse", tr: "Nerelisin, Tom?", en: "Where are you from, Tom?" },
              { who: "tom",  tr: "Ben İngiltereliyim. Sen nerelisin?", en: "I am from England. Where are you from?" },
              { who: "ayse", tr: "Ben İzmirliyim.", en: "I am from İzmir." },
              { who: "tom",  tr: "Hangi şehirde yaşıyorsun?", en: "Which city do you live in?" },
              { who: "ayse", tr: "İstanbul'da yaşıyorum. Sen nerede yaşıyorsun?", en: "I live in Istanbul. Where do you live?" },
              { who: "tom",  tr: "Ben Ankara'da yaşıyorum.", en: "I live in Ankara." },
              { who: "ayse", tr: "Görüşürüz, Tom!", en: "See you, Tom!" },
              { who: "tom",  tr: "Görüşürüz, Ayşe!", en: "See you, Ayşe!" }
            ]
          },
          {
            type: "phrases",
            title: "Tanışırken kullandığımız kalıplar",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Selamlaşma", q: "Merhaba!", a: "Merhaba!", en: "Hello! – Hello!" },
              { label: "İsim sormak", q: "Senin adın ne?", a: "Benim adım <b>Ayşe</b>.", en: "What is your name? – My name is Ayşe." },
              { label: "Tanıştığına sevinmek", q: "Memnun oldum.", a: "Ben de memnun oldum.", en: "Nice to meet you. – Nice to meet you too." },
              { label: "Nereli olduğunu sormak", q: "Nerelisin?", a: "Ben <b>İzmir</b>liyim.", en: "Where are you from? – I am from İzmir." },
              { label: "Yaşadığı şehri sormak", q: "Hangi şehirde yaşıyorsun?", a: "<b>İstanbul</b>'da yaşıyorum.", en: "Which city do you live in? – I live in Istanbul." },
              { label: "Vedalaşma", q: "Görüşürüz!", a: "Görüşürüz!", en: "See you! – See you!" }
            ]
          },
          {
            type: "table",
            title: "Nerelisin? → Ben … -lıyım",
            intro: "Nereli olduğumuzu söylerken şehir ya da ülke adına <b>-lı, -li, -lu, -lü</b> ekini getiririz. Hangisinin geleceğini kelimedeki <b>son ünlü harf</b> belirler.",
            head: ["Son ünlü", "Ek", "Örnek", "Ben …"],
            rows: [
              ["a, ı", "-lı", "Ankara → Ankara<b>lı</b>", "Ankara<b>lıyım</b>"],
              ["e, i", "-li", "İzmir → İzmir<b>li</b>", "İzmir<b>liyim</b>"],
              ["o, u", "-lu", "İstanbul → İstanbul<b>lu</b>", "İstanbul<b>luyum</b>"],
              ["ö, ü", "-lü", "Ürgüp → Ürgüp<b>lü</b>", "Ürgüp<b>lüyüm</b>"]
            ]
          },
          {
            type: "table",
            title: "Nerede yaşıyorsun? → … 'da / 'de yaşıyorum",
            intro: "Yaşadığımız şehri söylerken şehir adından sonra kesme işareti (') koyar ve <b>-da</b> ya da <b>-de</b> ekleriz. Yine son ünlü harfe bakarız.",
            head: ["Son ünlü", "Ek", "Örnek"],
            rows: [
              ["a, ı, o, u", "-da", "Ankara<b>'da</b> yaşıyorum. · İstanbul<b>'da</b> yaşıyorum."],
              ["e, i, ö, ü", "-de", "İzmir<b>'de</b> yaşıyorum. · Berlin<b>'de</b> yaşıyorum."]
            ]
          },
          {
            type: "note",
            title: "Hatırla",
            text: "1. dersteki <b>ünlü harfleri</b> burada kullandık! Bir kelimeye ek getirirken önce kelimedeki son ünlü harfe bakarız. Bu kurala <b>ünlü uyumu</b> denir ve ileride bunu çok daha ayrıntılı öğreneceğiz."
          }
        ]
      },

      /* ---------------- 3. Ders: Meslekler ---------------- */
      {
        title: "Meslekler",
        summary: "Ne iş yapıyorsun? · 20 meslek",
        intro: "Birine mesleğini sormak için <b>“Ne iş yapıyorsun?”</b> deriz. Cevap verirken meslek adının sonuna bir ek getiririz: <b>Ben öğretmenim.</b>",
        blocks: [
          {
            type: "jobsQA",
            title: "Ne iş yapıyorsun?",
            ask: "tom",
            question: "Ne iş yapıyorsun?",
            questionEn: "What do you do (for a living)?",
            items: [
              { job: "ogretmen", answer: "Ben öğretmen<b>im</b>.", en: "I am a teacher." },
              { job: "asci", answer: "Ben aşçı<b>yım</b>.", en: "I am a cook." },
              { job: "pilot", answer: "Ben pilot<b>um</b>.", en: "I am a pilot." },
              { job: "sofor", answer: "Ben şoför<b>üm</b>.", en: "I am a driver." },
              { job: "hemsire", answer: "Ben hemşire<b>yim</b>.", en: "I am a nurse." }
            ]
          },
          {
            type: "note",
            title: "Dikkat",
            text: "Ek, meslek adındaki <b>son ünlü harfe</b> göre değişir: öğretmen<b>im</b>, pilot<b>um</b>, şoför<b>üm</b>. Meslek adı ünlü harfle bitiyorsa araya <b>y</b> harfi girer: aşçı → aşçı<b>y</b>ım, hemşire → hemşire<b>y</b>im."
          },
          {
            type: "jobsGrid",
            title: "Diğer meslekler",
            jobs: [
              "doktor", "avukat", "muhendis", "polis", "itfaiyeci",
              "ciftci", "ressam", "sarkici", "garson", "kuafor",
              "tamirci", "yazilimci", "postaci", "fotografci", "futbolcu"
            ]
          }
        ]
      },

      /* ---------------- 4. Ders: Kaç yaşındasın? ve Sayılar ---------------- */
      {
        title: "Kaç Yaşındasın? · Sayılar",
        summary: "Yaş sormak ve söylemek, 0'dan 100'e sayılar",
        intro: "Birinin yaşını sormak için <b>“Kaç yaşındasın?”</b> deriz. Cevap vermek için de sayıları bilmemiz gerekir. Bu derste ikisini birlikte öğreneceğiz.",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Kaç yaşındasın?",
            rightText: "25 yaşındayım!",
            caption: "Tom, Ayşe'ye yaşını soruyor."
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "tom", tr: "Ayşe, kaç yaşındasın?", en: "Ayşe, how old are you?" },
              { who: "ayse", tr: "Yirmi beş yaşındayım. Sen kaç yaşındasın?", en: "I am twenty-five (25). How old are you?" },
              { who: "tom", tr: "Ben otuz yaşındayım.", en: "I am thirty (30)." }
            ]
          },
          {
            type: "table",
            title: "Yaş sormak ve söylemek",
            head: ["Kime?", "Soru", "Cevap"],
            rows: [
              ["Sen", "Kaç yaşındasın?", "Yirmi <b>yaşındayım</b>."],
              ["O", "Kaç yaşında?", "Yedi <b>yaşında</b>."],
              ["Siz (kibar)", "Kaç yaşındasınız?", "Kırk beş <b>yaşındayım</b>."]
            ]
          },
          {
            type: "note",
            title: "Kolay kısım",
            text: "Sayı ne olursa olsun cevap hep aynı kalıptadır: <b>[sayı] + yaşındayım</b>. Bir yaşındayım, on yaşındayım, otuz üç yaşındayım. Ek, sayıya değil <b>yaşında</b> kelimesine gelir, bu yüzden hiç değişmez."
          },
          {
            type: "numbers",
            title: "0'dan 10'a",
            numbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
          },
          {
            type: "numbers",
            title: "Onlar",
            intro: "Bu on kelimeyi öğrenirsen 100'e kadar bütün sayıları söyleyebilirsin.",
            numbers: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
          },
          {
            type: "table",
            title: "Sayıları birleştirmek",
            intro: "Önce <b>onlar</b> basamağını, sonra <b>birler</b> basamağını söyleriz. İki kelime ayrı yazılır.",
            head: ["Sayı", "Onlar", "Birler", "Okunuşu"],
            rows: [
              ["11", "on", "bir", "<b>on bir</b>"],
              ["23", "yirmi", "üç", "<b>yirmi üç</b>"],
              ["47", "kırk", "yedi", "<b>kırk yedi</b>"],
              ["68", "altmış", "sekiz", "<b>altmış sekiz</b>"],
              ["99", "doksan", "dokuz", "<b>doksan dokuz</b>"]
            ]
          },
          {
            type: "numberGrid",
            title: "1'den 100'e kadar bütün sayılar",
            intro: "Renkli kutular onlar basamağını gösterir.",
            from: 1,
            to: 100
          },
          {
            type: "numbers",
            title: "100'den sonra",
            intro: "Hepsini ezberlemene gerek yok. Bu örneklere bakarak büyük sayıların nasıl kurulduğunu görebilirsin.",
            wide: true,
            numbers: [101, 150, 200, 300, 500, 999, 1000, 1001, 2000, 2026, 10000, 100000, 1000000]
          },
          {
            type: "note",
            title: "Dikkat",
            text: "100'e <b>yüz</b>, 1000'e <b>bin</b> deriz; “bir yüz” ya da “bir bin” demeyiz. Ama 1.000.000'a <b>bir milyon</b> deriz. Türkçede büyük sayılarda binler <b>nokta</b> ile ayrılır: 10.000, 1.000.000."
          }
        ]
      },

      /* ---------------- 5. Ders: Markette Alışveriş ---------------- */
      {
        title: "Markette Alışveriş",
        summary: "Fiyat sormak, kahvaltılıklar ve fiyatlar",
        intro: "Ayşe kahvaltı için markete gidiyor. Peynir, zeytin ve ekmek alacak. Bu derste <b>fiyat sormayı</b> ve 4. dersteki <b>sayılarla</b> fiyat söylemeyi öğreneceğiz.",
        blocks: [
          {
            type: "scene",
            setting: "market",
            left: "ayse",
            right: "mehmet",
            leftText: "Peynir ne kadar?",
            rightText: "1 kilo 400 lira.",
            caption: "Ayşe markette Mehmet Bey'e fiyat soruyor."
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "ayse",
            lines: [
              { who: "mehmet", tr: "Günaydın, hoş geldiniz!", en: "Good morning, welcome!" },
              { who: "ayse", tr: "Günaydın! Peynir ne kadar?", en: "Good morning! How much is the cheese?" },
              { who: "mehmet", tr: "Bir kilo peynir dört yüz lira.", en: "A kilo of cheese is four hundred (400) lira." },
              { who: "ayse", tr: "Yarım kilo peynir istiyorum, lütfen.", en: "I would like half a kilo of cheese, please." },
              { who: "mehmet", tr: "Tabii. Başka bir şey?", en: "Of course. Anything else?" },
              { who: "ayse", tr: "Zeytin kaç lira?", en: "How much are the olives?" },
              { who: "mehmet", tr: "Bir kilo zeytin üç yüz lira.", en: "A kilo of olives is three hundred (300) lira." },
              { who: "ayse", tr: "Yarım kilo zeytin ve iki ekmek, lütfen.", en: "Half a kilo of olives and two loaves of bread, please." },
              { who: "mehmet", tr: "Buyurun. Hepsi üç yüz seksen lira.", en: "Here you are. That is three hundred and eighty (380) lira altogether." },
              { who: "ayse", tr: "Buyurun, dört yüz lira.", en: "Here you go, four hundred (400) lira." },
              { who: "mehmet", tr: "Teşekkürler. Para üstünüz yirmi lira.", en: "Thank you. Your change is twenty (20) lira." },
              { who: "ayse", tr: "Teşekkür ederim. İyi günler!", en: "Thank you. Have a nice day!" },
              { who: "mehmet", tr: "İyi günler!", en: "Have a nice day!" }
            ]
          },
          {
            type: "receipt",
            title: "Ayşe'nin fişi",
            lines: [
              ["Yarım kilo peynir", 200],
              ["Yarım kilo zeytin", 150],
              ["2 ekmek", 30]
            ],
            paid: 400
          },
          {
            type: "phrases",
            title: "Markette kullandığımız kalıplar",
            ask: "ayse",
            answer: "mehmet",
            items: [
              { label: "Fiyat sormak", q: "Peynir <b>ne kadar</b>?", a: "Bir kilo peynir 400 lira.", en: "How much is the cheese? – A kilo of cheese is 400 lira." },
              { label: "Fiyat sormak", q: "Ekmek <b>kaç lira</b>?", a: "Ekmek 15 lira.", en: "How much is the bread? – The bread is 15 lira." },
              { label: "Bir şey istemek", q: "İki ekmek <b>istiyorum</b>, lütfen.", a: "Tabii, buyurun.", en: "I would like two loaves of bread, please. – Of course, here you are." },
              { label: "Başka bir şey?", ask: "mehmet", answer: "ayse", q: "Başka bir şey?", a: "Hayır, teşekkür ederim.", en: "Anything else? – No, thank you." },
              { label: "Toplamı sormak", q: "<b>Hepsi</b> ne kadar?", a: "Toplam 380 lira.", en: "How much is it altogether? – 380 lira in total." },
              { label: "Para üstü", ask: "mehmet", answer: "ayse", q: "<b>Para üstünüz</b> 20 lira.", a: "Teşekkür ederim.", en: "Your change is 20 lira. – Thank you." }
            ]
          },
          {
            type: "products",
            title: "Kahvaltılıklar ve fiyatları",
            intro: "Markette kahvaltı için alabileceğin ürünler. Fiyatları hem rakamla hem de yazıyla okumaya çalış.",
            items: [
              { icon: "peynir", name: "peynir", en: "cheese", unit: "1 kilo", price: 400, bg: "#fefce8" },
              { icon: "zeytin", name: "zeytin", en: "olives", unit: "1 kilo", price: 300, bg: "#f0f9ff" },
              { icon: "ekmek", name: "ekmek", en: "bread", unit: "1 tane", price: 15, bg: "#fff7ed" },
              { icon: "yumurta", name: "yumurta", en: "eggs", unit: "10 tane", price: 90, bg: "#fefce8" },
              { icon: "domates", name: "domates", en: "tomatoes", unit: "1 kilo", price: 40, bg: "#fef2f2" },
              { icon: "salatalik", name: "salatalık", en: "cucumbers", unit: "1 kilo", price: 35, bg: "#f0fdf4" },
              { icon: "bal", name: "bal", en: "honey", unit: "1 kavanoz", price: 350, bg: "#fffbeb" },
              { icon: "recel", name: "reçel", en: "jam", unit: "1 kavanoz", price: 120, bg: "#fff1f2" },
              { icon: "tereyagi", name: "tereyağı", en: "butter", unit: "1 paket", price: 250, bg: "#eff6ff" },
              { icon: "cay", name: "çay", en: "tea", unit: "1 paket", price: 200, bg: "#fef2f2" },
              { icon: "sut", name: "süt", en: "milk", unit: "1 litre", price: 45, bg: "#eff6ff" },
              { icon: "sucuk", name: "sucuk", en: "Turkish sausage", unit: "1 paket", price: 280, bg: "#fff1f2" }
            ]
          },
          {
            type: "table",
            title: "Ne kadar alıyoruz?",
            intro: "Markette miktarı söylerken bu kelimeleri kullanırız.",
            head: ["Kelime", "Örnek"],
            rows: [
              ["kilo", "<b>1 kilo</b> peynir"],
              ["yarım kilo", "<b>yarım kilo</b> zeytin"],
              ["tane", "<b>10 tane</b> yumurta"],
              ["paket", "<b>1 paket</b> çay"],
              ["kavanoz", "<b>1 kavanoz</b> bal"],
              ["litre", "<b>1 litre</b> süt"]
            ]
          },
          {
            type: "note",
            title: "Dikkat",
            text: "Sayıdan sonra kelime <b>çoğul olmaz</b>: <b>iki ekmek</b> deriz, “iki ekmekler” demeyiz. Aynı şekilde <b>beş domates</b>, <b>on yumurta</b>. Fiyatlarda <b>TL</b> “Türk lirası” demektir: 400 TL = dört yüz lira."
          }
        ]
      },

      /* ---------------- 6. Ders: Aile ---------------- */
      {
        title: "Aile",
        summary: "Ailede kaç kişisiniz? · Aile fertleri",
        intro: "Tom, Ayşe'nin aile fotoğrafına bakıyor. Ayşe ona ailesini tanıtıyor. Bu derste ailemizi anlatmayı ve aile fertlerinin adlarını öğreneceğiz.",
        blocks: [
          {
            type: "familyPhoto",
            caption: [
              ["Babam", "Ahmet"],
              ["Annem", "Melisa"],
              ["Ben", "Ayşe"],
              ["Kız kardeşim", "Zeynep"]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "tom", tr: "Ayşe, ailede kaç kişisiniz?", en: "Ayşe, how many people are there in your family?" },
              { who: "ayse", tr: "Dört kişiyiz: annem, babam, kız kardeşim ve ben.", en: "We are four: my mother, my father, my sister and me." },
              { who: "tom", tr: "Bu kim?", en: "Who is this?" },
              { who: "ayse", tr: "Bu annem. Adı Melisa.", en: "This is my mother. Her name is Melisa." },
              { who: "tom", tr: "Peki bu kim?", en: "And who is this?" },
              { who: "ayse", tr: "Bu babam. Adı Ahmet.", en: "This is my father. His name is Ahmet." },
              { who: "tom", tr: "Bu küçük kız kim?", en: "Who is this little girl?" },
              { who: "ayse", tr: "Bu kız kardeşim. Adı Zeynep. On yaşında.", en: "This is my sister. Her name is Zeynep. She is ten years old." },
              { who: "tom", tr: "Çok güzel bir aile!", en: "What a lovely family!" },
              { who: "ayse", tr: "Teşekkür ederim!", en: "Thank you!" }
            ]
          },
          {
            type: "phrases",
            title: "Aileyi sormak",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Kaç kişi?", q: "Ailede <b>kaç kişisiniz</b>?", a: "Dört <b>kişiyiz</b>.", en: "How many are you in your family? – We are four." },
              { label: "Kaç kardeş?", q: "<b>Kaç kardeşsiniz</b>?", a: "İki <b>kardeşiz</b>.", en: "How many siblings are you? – We are two siblings." }
            ]
          },
          {
            type: "familyQA",
            title: "Bu kim?",
            ask: "tom",
            answer: "ayse",
            question: "Bu kim?",
            questionEn: "Who is this?",
            items: [
              { member: "anne", label: "anne", answer: "Bu anne<b>m</b>. Adı Melisa.", en: "This is my mother. Her name is Melisa." },
              { member: "baba", label: "baba", answer: "Bu baba<b>m</b>. Adı Ahmet.", en: "This is my father. His name is Ahmet." },
              { member: "kizkardes", label: "kız kardeş", answer: "Bu kız kardeş<b>im</b>. Adı Zeynep.", en: "This is my sister. Her name is Zeynep." }
            ]
          },
          {
            type: "note",
            title: "Benim …",
            text: "“Benim” demek için kelimenin sonuna ek getiririz. Kelime ünlü harfle bitiyorsa sadece <b>-m</b> gelir: anne<b>m</b>, baba<b>m</b>, dede<b>m</b>, amca<b>m</b>. Ünsüz harfle bitiyorsa son ünlüye göre <b>-ım, -im, -um, -üm</b> gelir: kardeş<b>im</b>, kuzen<b>im</b>."
          },
          {
            type: "wordGroups",
            title: "Diğer aile fertleri",
            groups: [
              {
                title: "Yakın aile",
                words: [
                  { tr: "erkek kardeş", en: "brother (younger)" },
                  { tr: "abla", desc: "senden büyük kız kardeş", en: "older sister" },
                  { tr: "ağabey (abi)", desc: "senden büyük erkek kardeş", en: "older brother" },
                  { tr: "eş", en: "wife / husband" },
                  { tr: "oğul", en: "son" },
                  { tr: "kız", en: "daughter" },
                  { tr: "çocuk", en: "child" }
                ]
              },
              {
                title: "Büyükanne ve büyükbaba",
                words: [
                  { tr: "anneanne", desc: "annenin annesi", en: "grandmother (mother's side)" },
                  { tr: "babaanne", desc: "babanın annesi", en: "grandmother (father's side)" },
                  { tr: "dede", desc: "büyükbaba", en: "grandfather" },
                  { tr: "torun", desc: "çocuğunun çocuğu", en: "grandchild" }
                ]
              },
              {
                title: "Akrabalar",
                words: [
                  { tr: "teyze", desc: "annenin kız kardeşi", en: "aunt (mother's sister)" },
                  { tr: "dayı", desc: "annenin erkek kardeşi", en: "uncle (mother's brother)" },
                  { tr: "hala", desc: "babanın kız kardeşi", en: "aunt (father's sister)" },
                  { tr: "amca", desc: "babanın erkek kardeşi", en: "uncle (father's brother)" },
                  { tr: "kuzen", en: "cousin" },
                  { tr: "yeğen", desc: "kardeşinin çocuğu", en: "niece / nephew" }
                ]
              },
              {
                title: "Evlilikle gelen akrabalar",
                words: [
                  { tr: "enişte", desc: "ablanın, teyzenin ya da halanın eşi", en: "brother-in-law / uncle by marriage" },
                  { tr: "yenge", desc: "ağabeyin, dayının ya da amcanın eşi", en: "sister-in-law / aunt by marriage" },
                  { tr: "kayınvalide", desc: "eşinin annesi", en: "mother-in-law" },
                  { tr: "kayınpeder", desc: "eşinin babası", en: "father-in-law" },
                  { tr: "gelin", desc: "oğlunun eşi", en: "daughter-in-law" },
                  { tr: "damat", desc: "kızının eşi", en: "son-in-law" }
                ]
              }
            ]
          }
        ]
      },

      /* ---------------- 7. Ders: Ben, Sen, O… ---------------- */
      {
        title: "Ben, Sen, O…",
        summary: "Kişi zamirleri, değil ve mi",
        intro: "Şimdiye kadar hep <b>ben</b> hâlini kullandık: <b>Ben öğretmenim.</b> Bu derste <b>sen, o, biz, siz, onlar</b> için de konuşmayı, ayrıca <b>değil</b> ile olumsuz cümle ve <b>mi</b> ile soru kurmayı öğreneceğiz.",
        blocks: [
          {
            type: "pronouns",
            title: "Kişi zamirleri",
            intro: "Renkli kişi, zamirin kimi gösterdiğini anlatıyor. Konuşma balonu olan kişi konuşan kişidir.",
            items: [
              { p: "ben", desc: "konuşan kişi", en: "I" },
              { p: "sen", desc: "konuştuğum kişi", en: "you (one person)" },
              { p: "o", desc: "başka bir kişi", en: "he / she / it" },
              { p: "biz", desc: "ben + başkaları", en: "we" },
              { p: "siz", desc: "sen + başkaları · kibar “sen”", en: "you (plural / polite)" },
              { p: "onlar", desc: "başka kişiler", en: "they" }
            ]
          },
          {
            type: "table",
            title: "Ben öğretmenim, sen öğretmensin…",
            intro: "Her kişi için kelimenin sonuna farklı bir ek gelir. Üç meslekle örnek:",
            head: ["Kişi", "öğretmen", "doktor", "aşçı"],
            rows: [
              ["ben", "öğretmen<b>im</b>", "doktor<b>um</b>", "aşçı<b>yım</b>"],
              ["sen", "öğretmen<b>sin</b>", "doktor<b>sun</b>", "aşçı<b>sın</b>"],
              ["o", "öğretmen", "doktor", "aşçı"],
              ["biz", "öğretmen<b>iz</b>", "doktor<b>uz</b>", "aşçı<b>yız</b>"],
              ["siz", "öğretmen<b>siniz</b>", "doktor<b>sunuz</b>", "aşçı<b>sınız</b>"],
              ["onlar", "öğretmen<b>ler</b>", "doktor<b>lar</b>", "aşçı<b>lar</b>"]
            ]
          },
          {
            type: "note",
            title: "Kolay kural",
            text: "Ekteki ünlü, kelimenin <b>son ünlüsüne</b> göre değişir (3. dersteki gibi): öğretmen<b>im</b>, doktor<b>um</b>. Kelime ünlüyle bitiyorsa <b>ben</b> ve <b>biz</b>'de araya <b>y</b> girer: aşçı<b>y</b>ım, aşçı<b>y</b>ız. <b>O</b> için hiç ek gerekmez: <b>O doktor.</b>"
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "tom", tr: "Ayşe, sen öğretmen misin?", en: "Ayşe, are you a teacher?" },
              { who: "ayse", tr: "Evet, öğretmenim. Peki sen?", en: "Yes, I am a teacher. And you?" },
              { who: "tom", tr: "Ben öğretmen değilim. Ben mühendisim.", en: "I am not a teacher. I am an engineer." },
              { who: "tom", tr: "Zeynep öğrenci mi?", en: "Is Zeynep a student?" },
              { who: "ayse", tr: "Evet, o öğrenci.", en: "Yes, she is a student." },
              { who: "tom", tr: "Melisa Hanım ve Ahmet Bey öğretmen mi?", en: "Are Mrs Melisa and Mr Ahmet teachers?" },
              { who: "ayse", tr: "Hayır, onlar öğretmen değil. Onlar doktor.", en: "No, they are not teachers. They are doctors." },
              { who: "tom", tr: "Siz İzmirli misiniz?", en: "Are you (your family) from İzmir?" },
              { who: "ayse", tr: "Evet, biz İzmirliyiz. Sen Amerikalı mısın?", en: "Yes, we are from İzmir. Are you American?" },
              { who: "tom", tr: "Hayır, Amerikalı değilim. İngiltereliyim.", en: "No, I am not American. I am from England." }
            ]
          },
          {
            type: "table",
            title: "Olumsuz: değil",
            intro: "“Değilim, değilsin…” demek için kelimeden sonra <b>değil</b> yazar, eki <b>değil</b>'e getiririz.",
            head: ["Kişi", "Olumsuz cümle"],
            rows: [
              ["ben", "Ben doktor <b>değilim</b>."],
              ["sen", "Sen doktor <b>değilsin</b>."],
              ["o", "O doktor <b>değil</b>."],
              ["biz", "Biz doktor <b>değiliz</b>."],
              ["siz", "Siz doktor <b>değilsiniz</b>."],
              ["onlar", "Onlar doktor <b>değiller</b>."]
            ]
          },
          {
            type: "table",
            title: "Soru: mi?",
            intro: "Soru sormak için kelimeden sonra <b>mi</b> yazar, eki <b>mi</b>'ye getiririz.",
            head: ["Kişi", "öğretmen", "doktor"],
            rows: [
              ["ben", "Öğretmen <b>miyim</b>?", "Doktor <b>muyum</b>?"],
              ["sen", "Öğretmen <b>misin</b>?", "Doktor <b>musun</b>?"],
              ["o", "Öğretmen <b>mi</b>?", "Doktor <b>mu</b>?"],
              ["biz", "Öğretmen <b>miyiz</b>?", "Doktor <b>muyuz</b>?"],
              ["siz", "Öğretmen <b>misiniz</b>?", "Doktor <b>musunuz</b>?"],
              ["onlar", "Öğretmenler <b>mi</b>?", "Doktorlar <b>mı</b>?"]
            ]
          },
          {
            type: "note",
            title: "Dikkat",
            text: "<b>mi</b> her zaman ayrı yazılır. Ünlüsü, önündeki kelimenin son ünlüsüne göre değişir: öğretmen <b>mi</b>, doktor <b>mu</b>, aşçı <b>mı</b>, şoför <b>mü</b>."
          },
          {
            type: "phrases",
            title: "Kısa cevaplar",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Evet", q: "Öğrenci <b>misin</b>?", a: "Evet, öğrenci<b>yim</b>.", en: "Are you a student? – Yes, I am a student." },
              { label: "Hayır", q: "Doktor <b>musun</b>?", a: "Hayır, doktor <b>değilim</b>.", en: "Are you a doctor? – No, I am not a doctor." },
              { label: "O", q: "Zeynep öğrenci <b>mi</b>?", a: "Evet, o öğrenci.", en: "Is Zeynep a student? – Yes, she is a student." },
              { label: "Siz", q: "Siz İzmirli <b>misiniz</b>?", a: "Evet, İzmirli<b>yiz</b>.", en: "Are you from İzmir? – Yes, we are from İzmir." }
            ]
          }
        ]
      },

      /* ---------------- 8. Ders: Ünlü Uyumu ve Çoğul ---------------- */
      {
        title: "Ünlü Uyumu ve Çoğul",
        summary: "Kalın ve ince ünlüler, -lar / -ler",
        intro: "Önceki derslerde eklerin <b>son ünlüye</b> göre değiştiğini gördük. Bu kurala <b>ünlü uyumu</b> denir. Bu derste kuralı baştan sona öğrenecek ve çoğul eki <b>-lar / -ler</b> ile kullanacağız.",
        blocks: [
          {
            type: "groups",
            groups: [
              {
                kind: "back",
                title: "Kalın ünlüler",
                letters: [["A", "a"], ["I", "ı"], ["O", "o"], ["U", "u"]],
                text: "Ağzın arka tarafında çıkan ünlüler."
              },
              {
                kind: "front",
                title: "İnce ünlüler",
                letters: [["E", "e"], ["İ", "i"], ["Ö", "ö"], ["Ü", "ü"]],
                text: "Ağzın ön tarafında çıkan ünlüler."
              }
            ]
          },
          {
            type: "table",
            title: "Kural 1: İki seçenek (a / e)",
            intro: "Bazı eklerde sadece iki seçenek vardır. Son ünlü <b>kalınsa a</b>, <b>inceyse e</b> gelir. Çoğul eki <b>-lar / -ler</b> böyledir.",
            head: ["Son ünlü", "Ek", "Örnekler"],
            rows: [
              ["a, ı, o, u", "-lar", "kitap<b>lar</b> · kapı<b>lar</b> · okul<b>lar</b> · çocuk<b>lar</b>"],
              ["e, i, ö, ü", "-ler", "ev<b>ler</b> · kedi<b>ler</b> · göz<b>ler</b> · gün<b>ler</b>"]
            ]
          },
          {
            type: "pluralCards",
            title: "Bir tane → çok",
            items: [
              { icon: "domates", sg: "domates", pl: "domates<b>ler</b>", en: "tomato → tomatoes", bg: "#fef2f2" },
              { icon: "yumurta", sg: "yumurta", pl: "yumurta<b>lar</b>", en: "egg → eggs", bg: "#fefce8" },
              { icon: "ekmek", sg: "ekmek", pl: "ekmek<b>ler</b>", en: "bread → breads", bg: "#fff7ed" },
              { icon: "salatalik", sg: "salatalık", pl: "salatalık<b>lar</b>", en: "cucumber → cucumbers", bg: "#f0fdf4" }
            ]
          },
          {
            type: "table",
            title: "Kural 2: Dört seçenek (ı / i / u / ü)",
            intro: "Bazı eklerde dört seçenek vardır. Bu kuralı aslında çoktan kullandık! Aşağıda önceki derslerden örnekler var.",
            head: ["Son ünlü", "Ekteki ünlü", "Daha önce gördüğümüz örnekler"],
            rows: [
              ["a, ı", "ı", "Ankara<b>lı</b> · aşçı<b>yım</b> · doktorlar <b>mı</b>?"],
              ["e, i", "i", "İzmir<b>li</b> · öğretmen<b>im</b> · kardeş<b>im</b>"],
              ["o, u", "u", "İstanbul<b>lu</b> · pilot<b>um</b> · doktor <b>mu</b>?"],
              ["ö, ü", "ü", "Ürgüp<b>lü</b> · şoför<b>üm</b>"]
            ]
          },
          {
            type: "note",
            title: "Dikkat",
            text: "Ek her zaman kelimenin <b>son</b> ünlüsüne bakar. Bazı kelimelerin içinde kalın ve ince ünlü birlikte vardır; o zaman da sadece son ünlüye bakarız: an<b>ne</b> → anne<b>ler</b>, ka<b>lem</b> → kalem<b>ler</b>, oto<b>büs</b> → otobüs<b>ler</b>."
          },
          {
            type: "note",
            title: "Hatırla",
            text: "Sayıdan sonra çoğul eki gelmez: <b>üç kitap</b> deriz, “üç kitaplar” demeyiz (5. ders)."
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma: -lar mı, -ler mi?",
            intro: "Her kelime için doğru eki seç. Önce son ünlüyü bul!",
            options: ["-lar", "-ler"],
            items: [
              { word: "masa", answer: "-lar" },
              { word: "kalem", answer: "-ler" },
              { word: "araba", answer: "-lar" },
              { word: "kedi", answer: "-ler" },
              { word: "okul", answer: "-lar" },
              { word: "göz", answer: "-ler" },
              { word: "kapı", answer: "-lar" },
              { word: "çiçek", answer: "-ler" },
              { word: "telefon", answer: "-lar" },
              { word: "köpek", answer: "-ler" },
              { word: "oda", answer: "-lar" },
              { word: "gün", answer: "-ler" }
            ]
          }
        ]
      },

      /* ---------------- 9. Ders: Evim ---------------- */
      {
        title: "Evim",
        summary: "Odalar, eşyalar, bu / şu / o, var / yok, renkler",
        intro: "Ayşe, Tom'u evine davet ediyor ve ona evini gezdiriyor. Bu derste evdeki odaları ve eşyaları, <b>bu / şu / o</b> kelimelerini, <b>var / yok</b> demeyi ve renkleri öğreneceğiz.",
        blocks: [
          { type: "houseScene", caption: "Ayşe'nin evi" },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "ayse", tr: "Hoş geldin, Tom! Bu benim evim.", en: "Welcome, Tom! This is my home." },
              { who: "tom", tr: "Hoş bulduk! Ev çok güzel. Kaç oda var?", en: "Thank you! (reply to “welcome”) The house is very nice. How many rooms are there?" },
              { who: "ayse", tr: "Bir salon, iki yatak odası, bir mutfak ve bir banyo var.", en: "There is a living room, two bedrooms, a kitchen and a bathroom." },
              { who: "tom", tr: "Burası salon mu?", en: "Is this the living room?" },
              { who: "ayse", tr: "Evet, burası salon. Şu kırmızı koltuk çok rahat.", en: "Yes, this is the living room. That red armchair is very comfortable." },
              { who: "tom", tr: "Salonda televizyon var mı?", en: "Is there a TV in the living room?" },
              { who: "ayse", tr: "Evet, var. Televizyon orada.", en: "Yes, there is. The TV is over there." },
              { who: "tom", tr: "Mutfakta ne var?", en: "What is there in the kitchen?" },
              { who: "ayse", tr: "Mutfakta bir buzdolabı, bir masa ve iki sandalye var.", en: "In the kitchen there is a fridge, a table and two chairs." },
              { who: "tom", tr: "Bahçe var mı?", en: "Is there a garden?" },
              { who: "ayse", tr: "Hayır, bahçe yok. Ama balkon var.", en: "No, there is no garden. But there is a balcony." }
            ]
          },
          {
            type: "note",
            title: "Hoş geldin! – Hoş bulduk!",
            text: "Birisi evimize geldiğinde <b>“Hoş geldin!”</b> (kibar: <b>“Hoş geldiniz!”</b>) deriz. Gelen kişi de <b>“Hoş bulduk!”</b> diye cevap verir."
          },
          {
            type: "wordGroups",
            title: "Evin bölümleri",
            groups: [
              {
                title: "Odalar",
                words: [
                  { tr: "salon", desc: "oturma odası da denir", en: "living room" },
                  { tr: "yatak odası", en: "bedroom" },
                  { tr: "çocuk odası", en: "children's room" },
                  { tr: "mutfak", en: "kitchen" },
                  { tr: "banyo", en: "bathroom" },
                  { tr: "tuvalet", en: "toilet" },
                  { tr: "koridor", en: "hallway" },
                  { tr: "balkon", en: "balcony" },
                  { tr: "bahçe", en: "garden" }
                ]
              }
            ]
          },
          {
            type: "objects",
            title: "Evdeki eşyalar",
            items: [
              { icon: "koltuk", name: "koltuk", en: "armchair / sofa", bg: "#fef2f2" },
              { icon: "masa", name: "masa", en: "table", bg: "#fff7ed" },
              { icon: "sandalye", name: "sandalye", en: "chair", bg: "#fefce8" },
              { icon: "yatak", name: "yatak", en: "bed", bg: "#f5f3ff" },
              { icon: "dolap", name: "dolap", en: "wardrobe / cupboard", bg: "#fff7ed" },
              { icon: "televizyon", name: "televizyon", en: "television", bg: "#f0f9ff" },
              { icon: "buzdolabi", name: "buzdolabı", en: "fridge", bg: "#f0fdf4" },
              { icon: "lamba", name: "lamba", en: "lamp", bg: "#fefce8" },
              { icon: "hali", name: "halı", en: "carpet", bg: "#fff7ed" },
              { icon: "kitaplik", name: "kitaplık", en: "bookcase", bg: "#eff6ff" },
              { icon: "ayna", name: "ayna", en: "mirror", bg: "#f0f9ff" },
              { icon: "pencere", name: "pencere", en: "window", bg: "#fdf2f8" },
              { icon: "kapi", name: "kapı", en: "door", bg: "#fff7ed" }
            ]
          },
          {
            type: "distance",
            title: "Bu, şu, o",
            intro: "Bir şeyi gösterirken ne kadar uzakta olduğuna göre <b>bu</b>, <b>şu</b> ya da <b>o</b> deriz."
          },
          {
            type: "table",
            head: ["", "Yakın", "Biraz uzak", "Uzak"],
            title: "Bu / şu / o ve burada / şurada / orada",
            rows: [
              ["Gösterme", "<b>bu</b>", "<b>şu</b>", "<b>o</b>"],
              ["Yer", "<b>burada</b>", "<b>şurada</b>", "<b>orada</b>"],
              ["Örnek", "<b>Bu</b> koltuk kırmızı.", "<b>Şu</b> lamba yeni.", "<b>O</b> ev büyük."]
            ]
          },
          {
            type: "note",
            title: "Dikkat",
            text: "<b>o</b> kelimesinin iki anlamı vardır: <b>O</b> öğretmen. (he/she) · <b>O</b> ev büyük. (that)"
          },
          {
            type: "table",
            title: "Var / yok",
            intro: "Bir şeyin bir yerde olup olmadığını <b>var</b> ve <b>yok</b> ile söyleriz.",
            head: ["Kalıp", "Örnek"],
            rows: [
              ["var", "Salonda televizyon <b>var</b>."],
              ["yok", "Banyoda televizyon <b>yok</b>."],
              ["var mı?", "Bahçe <b>var mı</b>? — Hayır, <b>yok</b>."],
              ["Benim … var", "Bir kedi<b>m</b> <b>var</b>."],
              ["Benim … yok", "Araba<b>m</b> <b>yok</b>."]
            ]
          },
          {
            type: "note",
            title: "Fıstıkçı Şahap",
            text: "mutfak + da = mutfak<b>ta</b>! Kelime <b>ç, f, h, k, p, s, ş, t</b> harflerinden biriyle bitiyorsa <b>-da / -de</b> yerine <b>-ta / -te</b> gelir: mutfak<b>ta</b>, sokak<b>ta</b>, Paris<b>'te</b>. Bu harfleri hatırlamak için şu cümleyi ezberle: <b>FıSTıKÇı ŞaHaP</b>."
          },
          {
            type: "colors",
            title: "Renkler",
            items: [
              { name: "kırmızı", hex: "#dc2626", en: "red" },
              { name: "turuncu", hex: "#f97316", en: "orange" },
              { name: "sarı", hex: "#facc15", en: "yellow" },
              { name: "yeşil", hex: "#16a34a", en: "green" },
              { name: "mavi", hex: "#2563eb", en: "blue" },
              { name: "lacivert", hex: "#1e3a8a", en: "navy blue" },
              { name: "mor", hex: "#7c3aed", en: "purple" },
              { name: "pembe", hex: "#ec4899", en: "pink" },
              { name: "kahverengi", hex: "#92400e", en: "brown" },
              { name: "gri", hex: "#6b7280", en: "grey" },
              { name: "siyah", hex: "#111827", en: "black" },
              { name: "beyaz", hex: "#ffffff", en: "white" }
            ]
          },
          {
            type: "note",
            title: "Renk nereye gelir?",
            text: "Renk, isimden <b>önce</b> gelir: <b>kırmızı</b> koltuk, <b>mavi</b> kitaplık, <b>beyaz</b> buzdolabı. Cümlenin sonunda da kullanabiliriz: Koltuk <b>kırmızı</b>. Kitaplık <b>mavi</b>."
          }
        ]
      },

      /* ---------------- 10. Ders: Saat ve Takvim ---------------- */
      {
        title: "Saat ve Takvim",
        summary: "Saat kaç? · Günler, aylar, mevsimler",
        intro: "Bu derste saati sormayı ve söylemeyi, haftanın günlerini, ayları ve mevsimleri öğreneceğiz. 4. dersteki sayıları burada çok kullanacağız.",
        blocks: [
          {
            type: "clocks",
            title: "Saat kaç?",
            /* Okunuşlar kodda otomatik üretilir: önce saat, sonra dakika */
            items: [
              { h: 1, m: 0 },
              { h: 2, m: 30 },
              { h: 12, m: 30 },
              { h: 12, m: 45 },
              { h: 3, m: 15 },
              { h: 5, m: 10 },
              { h: 8, m: 5 },
              { h: 10, m: 50 },
              { h: 14, m: 20 }
            ]
          },
          {
            type: "note",
            title: "Çok kolay: önce saat, sonra dakika",
            text: "Saati söylemek için sadece iki sayıyı okuruz: <b>12.30</b> → saat on iki <b>otuz</b>, <b>12.45</b> → saat on iki <b>kırk beş</b>. Tam saatte sadece saati söyleriz: <b>1.00</b> → saat bir. Dakika 10'dan küçükse önüne <b>sıfır</b> deriz: <b>8.05</b> → saat sekiz sıfır beş."
          },
          {
            type: "note",
            title: "Öğleden sonra",
            text: "Öğleden sonraki saatler için 13, 14, 15… da kullanılır: <b>14.20</b> → saat on dört yirmi. Günlük konuşmada <b>öğleden sonra iki yirmi</b> de diyebiliriz. Türkçede saat yazarken genellikle <b>nokta</b> kullanılır: 14.20."
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "tom", tr: "Ayşe, saat kaç?", en: "Ayşe, what time is it?" },
              { who: "ayse", tr: "Saat dokuz on beş.", en: "It's nine fifteen." },
              { who: "tom", tr: "Eyvah! Toplantım saat onda.", en: "Oh no! My meeting is at ten." },
              { who: "ayse", tr: "Merak etme, daha kırk beş dakika var.", en: "Don't worry, there are still forty-five minutes." },
              { who: "tom", tr: "Bugün hangi gün?", en: "What day is it today?" },
              { who: "ayse", tr: "Bugün perşembe. Yarın cuma.", en: "Today is Thursday. Tomorrow is Friday." },
              { who: "tom", tr: "Cumartesi akşam boş musun? Benim doğum günüm.", en: "Are you free on Saturday evening? It's my birthday." },
              { who: "ayse", tr: "Evet, boşum. Parti saat kaçta?", en: "Yes, I'm free. What time is the party?" },
              { who: "tom", tr: "Saat sekizde.", en: "At eight o'clock." },
              { who: "ayse", tr: "Harika! Cumartesi görüşürüz.", en: "Great! See you on Saturday." }
            ]
          },
          {
            type: "note",
            title: "Saat kaçta?",
            text: "Bir şeyin hangi saatte olduğunu sorarken <b>“Saat kaçta?”</b> deriz. Cevapta <b>son sayıya</b> -da / -de / -ta / -te gelir: saat sekiz<b>de</b>, saat on<b>da</b>, saat yedi otuz<b>da</b>, saat üç kırk beş<b>te</b>. (Fıstıkçı Şahap kuralını hatırla!)"
          },
          {
            type: "phrases",
            title: "Zamanı sormak",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Saat", q: "Saat kaç?", a: "Saat üç.", en: "What time is it? – It's three o'clock." },
              { label: "Hangi saatte?", q: "Film saat kaçta?", a: "Saat dokuzda.", en: "What time is the film? – At nine." },
              { label: "Gün", q: "Bugün hangi gün?", a: "Bugün salı.", en: "What day is it today? – Today is Tuesday." },
              { label: "Tarih", q: "Bugün ayın kaçı?", a: "Bugün ayın on beşi.", en: "What's the date today? – Today is the fifteenth." },
              { label: "Doğum günü", q: "Doğum günün ne zaman?", a: "5 Mayısta.", en: "When is your birthday? – On the 5th of May." },
              { label: "Kutlama", ask: "ayse", answer: "tom", q: "Doğum günün kutlu olsun!", a: "Çok teşekkür ederim!", en: "Happy birthday! – Thank you very much!" }
            ]
          },
          {
            type: "wordGroups",
            title: "Haftanın günleri",
            groups: [
              {
                title: "Hafta içi",
                words: [
                  { tr: "pazartesi", desc: "haftanın ilk günü", en: "Monday" },
                  { tr: "salı", en: "Tuesday" },
                  { tr: "çarşamba", en: "Wednesday" },
                  { tr: "perşembe", en: "Thursday" },
                  { tr: "cuma", en: "Friday" }
                ]
              },
              {
                title: "Hafta sonu",
                words: [
                  { tr: "cumartesi", en: "Saturday" },
                  { tr: "pazar", desc: "haftanın son günü", en: "Sunday" }
                ]
              }
            ]
          },
          {
            type: "wordGroups",
            title: "Zaman kelimeleri",
            groups: [
              {
                title: "Günün bölümleri",
                words: [
                  { tr: "sabah", en: "morning" },
                  { tr: "öğle", desc: "günün ortası, saat 12 civarı", en: "noon" },
                  { tr: "öğleden sonra", en: "afternoon" },
                  { tr: "akşam", en: "evening" },
                  { tr: "gece", en: "night" },
                  { tr: "gece yarısı", desc: "saat 00.00", en: "midnight" }
                ]
              },
              {
                title: "Dün, bugün, yarın",
                words: [
                  { tr: "dün", en: "yesterday" },
                  { tr: "bugün", en: "today" },
                  { tr: "yarın", en: "tomorrow" },
                  { tr: "hafta", desc: "7 gün", en: "week" },
                  { tr: "ay", desc: "30 gün civarı", en: "month" },
                  { tr: "yıl", desc: "12 ay · “sene” de denir", en: "year" }
                ]
              },
              {
                title: "Saatin parçaları",
                words: [
                  { tr: "saat", desc: "60 dakika", en: "hour / clock" },
                  { tr: "dakika", desc: "60 saniye", en: "minute" },
                  { tr: "saniye", en: "second" }
                ]
              }
            ]
          },
          {
            type: "seasons",
            title: "Mevsimler ve aylar",
            items: [
              { key: "ilkbahar", name: "ilkbahar", en: "spring", months: [[3, "mart", "March"], [4, "nisan", "April"], [5, "mayıs", "May"]] },
              { key: "yaz", name: "yaz", en: "summer", months: [[6, "haziran", "June"], [7, "temmuz", "July"], [8, "ağustos", "August"]] },
              { key: "sonbahar", name: "sonbahar", en: "autumn", months: [[9, "eylül", "September"], [10, "ekim", "October"], [11, "kasım", "November"]] },
              { key: "kis", name: "kış", en: "winter", months: [[12, "aralık", "December"], [1, "ocak", "January"], [2, "şubat", "February"]] }
            ]
          },
          {
            type: "note",
            title: "Büyük harf mi, küçük harf mi?",
            text: "Gün ve ay adları cümle içinde <b>küçük harfle</b> yazılır: Bugün <b>perşembe</b>. Her yıl <b>temmuzda</b> tatile gidiyoruz. Ama belli bir tarih yazarken <b>büyük harfle</b> başlar: <b>29 Ekim 1923 Pazartesi</b> (Cumhuriyet'in ilan edildiği gün)."
          }
        ]
      },

      /* ---------------- 11. Ders: Bir Günüm (şimdiki zaman -iyor) ---------------- */
      {
        title: "Bir Günüm",
        summary: "20 fiil · Şimdiki zaman -iyor",
        intro: "Bu derste önce 20 önemli fiil öğreneceğiz. Sonra bu fiillerle <b>şimdiki zamanı (-iyor)</b> kuracağız. Bu zamanla hem şu anda ne yaptığımızı hem de her gün ne yaptığımızı anlatabiliriz.",
        blocks: [
          {
            type: "verbs",
            title: "Önce fiiller",
            intro: "Sözlükte fiiller <b>-mak</b> ya da <b>-mek</b> ile biter: yap<b>mak</b>, gel<b>mek</b>. Bu eki atınca fiilin <b>kökü</b> kalır: yap, gel. Her kartın altında fiilin “ben” ile şimdiki zamanı da var.",
            items: [
              { stem: "yap", mak: "mak", en: "to do / to make", prog: ["yap", "ıyorum"] },
              { stem: "git", mak: "mek", en: "to go", prog: ["gid", "iyorum"], tip: "t → d" },
              { stem: "gel", mak: "mek", en: "to come", prog: ["gel", "iyorum"] },
              { stem: "söyle", mak: "mek", en: "to say / to tell", prog: ["söyl", "üyorum"] },
              { stem: "oku", mak: "mak", en: "to read", prog: ["oku", "yorum"] },
              { stem: "yaz", mak: "mak", en: "to write", prog: ["yaz", "ıyorum"] },
              { stem: "iç", mak: "mek", en: "to drink", prog: ["iç", "iyorum"] },
              { stem: "ye", mak: "mek", en: "to eat", prog: ["y", "iyorum"], tip: "özel fiil" },
              { stem: "uyu", mak: "mak", en: "to sleep", prog: ["uyu", "yorum"] },
              { stem: "kalk", mak: "mak", en: "to get up", prog: ["kalk", "ıyorum"] },
              { stem: "çalış", mak: "mak", en: "to work / to study", prog: ["çalış", "ıyorum"] },
              { stem: "izle", mak: "mek", en: "to watch", prog: ["izl", "iyorum"] },
              { stem: "dinle", mak: "mek", en: "to listen", prog: ["dinl", "iyorum"] },
              { stem: "konuş", mak: "mak", en: "to speak / to talk", prog: ["konuş", "uyorum"] },
              { stem: "başla", mak: "mak", en: "to start", prog: ["başl", "ıyorum"] },
              { stem: "al", mak: "mak", en: "to take / to buy", prog: ["al", "ıyorum"] },
              { stem: "bekle", mak: "mek", en: "to wait", prog: ["bekl", "iyorum"] },
              { stem: "yürü", mak: "mek", en: "to walk", prog: ["yürü", "yorum"] },
              { stem: "öğren", mak: "mek", en: "to learn", prog: ["öğren", "iyorum"] },
              { stem: "pişir", mak: "mek", en: "to cook", prog: ["pişir", "iyorum"] }
            ]
          },
          {
            type: "table",
            title: "Şimdiki zaman: kök + -iyor + kişi eki",
            intro: "Fiil köküne <b>-iyor</b> ekini, sonra da kişi ekini getiririz. Üç fiille örnek:",
            head: ["Kişi", "gelmek", "yapmak", "okumak"],
            rows: [
              ["ben", "gel<b>iyorum</b>", "yap<b>ıyorum</b>", "oku<b>yorum</b>"],
              ["sen", "gel<b>iyorsun</b>", "yap<b>ıyorsun</b>", "oku<b>yorsun</b>"],
              ["o", "gel<b>iyor</b>", "yap<b>ıyor</b>", "oku<b>yor</b>"],
              ["biz", "gel<b>iyoruz</b>", "yap<b>ıyoruz</b>", "oku<b>yoruz</b>"],
              ["siz", "gel<b>iyorsunuz</b>", "yap<b>ıyorsunuz</b>", "oku<b>yorsunuz</b>"],
              ["onlar", "gel<b>iyorlar</b>", "yap<b>ıyorlar</b>", "oku<b>yorlar</b>"]
            ]
          },
          {
            type: "note",
            title: "İyi haber",
            text: "<b>-yor</b> kısmı hiç değişmez. Bu yüzden arkasından gelen kişi ekleri de hep aynıdır: <b>-um, -sun, —, -uz, -sunuz, -lar</b>. Sadece kökten sonraki ilk ünlü (ı / i / u / ü) değişir."
          },
          {
            type: "table",
            title: "Kök nasıl değişir?",
            wrap: true,
            head: ["Fiil kökü", "Örnekler"],
            rows: [
              ["<b>Ünsüzle biterse</b><br>son ünlüye göre -ıyor / -iyor / -uyor / -üyor", "yap<b>ıyor</b> · gel<b>iyor</b> · konuş<b>uyor</b> · gül<b>üyor</b>"],
              ["<b>a ya da e ile biterse</b><br>a / e düşer, yerine ı / i / u / ü gelir", "başla → başl<b>ıyor</b> · izle → izl<b>iyor</b> · söyle → söyl<b>üyor</b>"],
              ["<b>ı, i, u, ü ile biterse</b><br>sadece -yor gelir", "oku<b>yor</b> · uyu<b>yor</b> · yürü<b>yor</b>"],
              ["<b>Özel fiiller</b><br>ezberlemek gerekir", "git → gid<b>iyor</b> · ye → y<b>iyor</b> · de → d<b>iyor</b>"]
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma: Hangi ek?",
            intro: "Fiil köküne doğru eki seç. Bu alıştırmada birkaç yeni fiil de var: <b>görmek</b> (to see), <b>oturmak</b> (to sit), <b>gülmek</b> (to laugh), <b>bakmak</b> (to look), <b>sevmek</b> (to love).",
            options: ["-ıyor", "-iyor", "-uyor", "-üyor"],
            items: [
              { word: "yap", answer: "-ıyor" },
              { word: "gel", answer: "-iyor" },
              { word: "konuş", answer: "-uyor" },
              { word: "gör", answer: "-üyor" },
              { word: "al", answer: "-ıyor" },
              { word: "iç", answer: "-iyor" },
              { word: "otur", answer: "-uyor" },
              { word: "gül", answer: "-üyor" },
              { word: "bak", answer: "-ıyor" },
              { word: "sev", answer: "-iyor" }
            ]
          },
          {
            type: "routine",
            title: "Ayşe'nin bir günü",
            intro: "Ayşe her gün ne yapıyor? Saatleri 10. dersteki gibi oku.",
            items: [
              { h: 7, m: 0, tr: "Kalkıyorum.", en: "I get up." },
              { h: 7, m: 15, tr: "Duş alıyorum.", en: "I take a shower." },
              { h: 7, m: 45, tr: "Kahvaltı yapıyorum.", en: "I have breakfast." },
              { h: 8, m: 30, tr: "İşe gidiyorum.", en: "I go to work." },
              { h: 9, m: 0, tr: "İşe başlıyorum.", en: "I start work." },
              { h: 12, m: 30, tr: "Öğle yemeği yiyorum.", en: "I eat lunch." },
              { h: 18, m: 0, tr: "Eve geliyorum.", en: "I come home." },
              { h: 19, m: 0, tr: "Akşam yemeği pişiriyorum.", en: "I cook dinner." },
              { h: 20, m: 30, tr: "Dizi izliyorum.", en: "I watch a TV series." },
              { h: 22, m: 0, tr: "Kitap okuyorum.", en: "I read a book." },
              { h: 23, m: 0, tr: "Uyuyorum.", en: "I sleep." }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Telefonda",
            left: "tom",
            lines: [
              { who: "tom", tr: "Alo, Ayşe! Ne yapıyorsun?", en: "Hello, Ayşe! What are you doing?" },
              { who: "ayse", tr: "Merhaba Tom! Yemek pişiriyorum. Sen ne yapıyorsun?", en: "Hi Tom! I'm cooking. What are you doing?" },
              { who: "tom", tr: "Müzik dinliyorum. Zeynep ne yapıyor?", en: "I'm listening to music. What is Zeynep doing?" },
              { who: "ayse", tr: "Zeynep ders çalışıyor.", en: "Zeynep is studying." },
              { who: "tom", tr: "Bu akşam sinemaya gidiyoruz. Geliyor musun?", en: "We are going to the cinema this evening. Are you coming?" },
              { who: "ayse", tr: "Hayır, gelmiyorum. Bugün çok yorgunum.", en: "No, I'm not coming. I'm very tired today." },
              { who: "tom", tr: "Tamam, o zaman yarın görüşürüz!", en: "OK, see you tomorrow then!" },
              { who: "ayse", tr: "Görüşürüz, iyi akşamlar!", en: "See you, have a nice evening!" }
            ]
          },
          {
            type: "note",
            title: "Alo!",
            text: "Telefonu açınca <b>“Alo?”</b> deriz. Sadece telefonda kullanılır."
          },
          {
            type: "table",
            title: "Olumsuz: -mıyor / -miyor / -muyor / -müyor",
            intro: "Olumsuz yapmak için kök ile -yor arasına <b>-mı, -mi, -mu, -mü</b> gelir: yap<b>mı</b>yorum, gel<b>mi</b>yorum, oku<b>mu</b>yorum, yürü<b>mü</b>yorum.",
            head: ["Kişi", "Olumsuz"],
            rows: [
              ["ben", "gel<b>miyorum</b>"],
              ["sen", "gel<b>miyorsun</b>"],
              ["o", "gel<b>miyor</b>"],
              ["biz", "gel<b>miyoruz</b>"],
              ["siz", "gel<b>miyorsunuz</b>"],
              ["onlar", "gel<b>miyorlar</b>"]
            ]
          },
          {
            type: "table",
            title: "Soru: … mu?",
            intro: "-yor'dan sonra soru eki her zaman <b>mu</b> olur, çünkü son ünlü hep <b>o</b>'dur.",
            head: ["Kişi", "Soru"],
            rows: [
              ["sen", "Geliyor <b>musun</b>?"],
              ["o", "Geliyor <b>mu</b>?"],
              ["biz", "Geliyor <b>muyuz</b>?"],
              ["siz", "Geliyor <b>musunuz</b>?"],
              ["onlar", "Geliyorlar <b>mı</b>?"]
            ]
          },
          {
            type: "phrases",
            title: "Sık kullanılan sorular",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Ne yapıyorsun?", q: "Şu anda ne yapıyorsun?", a: "Mektup yazıyorum.", en: "What are you doing right now? – I'm writing a letter." },
              { label: "Nereye?", q: "Nereye gidiyorsun?", a: "Spor salonuna gidiyorum.", en: "Where are you going? – I'm going to the gym." },
              { label: "Evet / hayır", q: "Kahve içiyor musun?", a: "Hayır, çay içiyorum.", en: "Are you drinking coffee? – No, I'm drinking tea." },
              { label: "Her gün", q: "Her gün yürüyor musun?", a: "Evet, her sabah yürüyorum.", en: "Do you walk every day? – Yes, I walk every morning." }
            ]
          },
          {
            type: "wordGroups",
            title: "Ne zaman?",
            groups: [
              {
                title: "Bu kelimeler -iyor ile çok kullanılır",
                words: [
                  { tr: "şu anda", en: "right now" },
                  { tr: "şimdi", en: "now" },
                  { tr: "her gün", en: "every day" },
                  { tr: "her sabah", en: "every morning" },
                  { tr: "genellikle", en: "usually" },
                  { tr: "bazen", en: "sometimes" },
                  { tr: "hiç", desc: "olumsuz cümlede: Hiç kahve içmiyorum.", en: "never / not at all" },
                  { tr: "önce", en: "first / before" },
                  { tr: "sonra", en: "then / after" }
                ]
              }
            ]
          },
          {
            type: "note",
            title: "Şimdi mi, her gün mü?",
            text: "Günlük konuşmada <b>-iyor</b> ile hem şu anda olanı hem de her gün yaptığımız şeyleri anlatırız: <b>Şu anda</b> kitap okuyorum. · <b>Her sabah</b> yedide kalkıyorum. Hangisi olduğunu yanındaki zaman kelimesinden anlarız."
          }
        ]
      },

      /* ---------------- 12. Ders: Şehirde ---------------- */
      {
        title: "Şehirde",
        summary: "Nerede, nereye, nereden? · Yol tarifi · Ulaşım",
        intro: "Tom İstanbul'u geziyor ve müzeye gitmek istiyor. Bu derste şehirdeki yerleri, <b>nerede / nereye / nereden</b> eklerini, yol tarif etmeyi ve ulaşım araçlarını öğreneceğiz.",
        blocks: [
          {
            type: "cityMap",
            caption: "Turuncu yol: Düz git, ikinci sokaktan sağa dön. Müze orada!"
          },
          {
            type: "wordGroups",
            title: "Şehirdeki yerler",
            groups: [
              {
                title: "Binalar ve yerler",
                words: [
                  { tr: "müze", en: "museum" },
                  { tr: "cami", en: "mosque" },
                  { tr: "hastane", en: "hospital" },
                  { tr: "eczane", en: "pharmacy" },
                  { tr: "otel", en: "hotel" },
                  { tr: "postane", en: "post office" },
                  { tr: "banka", en: "bank" },
                  { tr: "kütüphane", en: "library" },
                  { tr: "meydan", en: "square" },
                  { tr: "metro istasyonu", en: "metro station" },
                  { tr: "otobüs durağı", en: "bus stop" },
                  { tr: "havalimanı", en: "airport" }
                ]
              },
              {
                title: "Yollar",
                words: [
                  { tr: "cadde", desc: "büyük ve geniş yol", en: "avenue / main street" },
                  { tr: "sokak", en: "street" },
                  { tr: "köşe", en: "corner" },
                  { tr: "köprü", en: "bridge" },
                  { tr: "trafik ışığı", en: "traffic light" },
                  { tr: "yaya geçidi", en: "pedestrian crossing" }
                ]
              }
            ]
          },
          {
            type: "cases",
            title: "Nerede? Nereye? Nereden?",
            intro: "Yer söylerken kelimenin sonuna üç farklı ek gelebilir. Resimlere bak: kişi binanın içinde mi, binaya mı gidiyor, binadan mı geliyor?",
            items: [
              { icon: "nerede", q: "Nerede?", suffix: "-da / -de / -ta / -te", ex: "Ayşe müze<b>de</b>.", en: "Ayşe is at the museum." },
              { icon: "nereye", q: "Nereye?", suffix: "-a / -e · -ya / -ye", ex: "Ayşe müze<b>ye</b> gidiyor.", en: "Ayşe is going to the museum." },
              { icon: "nereden", q: "Nereden?", suffix: "-dan / -den / -tan / -ten", ex: "Ayşe müze<b>den</b> geliyor.", en: "Ayşe is coming from the museum." }
            ]
          },
          {
            type: "table",
            title: "Üç ek, birçok örnek",
            wrap: true,
            head: ["Soru ve ek", "Örnekler"],
            rows: [
              ["<b>Nerede?</b><br>-da / -de / -ta / -te", "banka<b>da</b> · otel<b>de</b> · hastane<b>de</b> · park<b>ta</b>"],
              ["<b>Nereye?</b><br>-a / -e · ünlüden sonra -ya / -ye", "banka<b>ya</b> · otel<b>e</b> · hastane<b>ye</b> · meydan<b>a</b>"],
              ["<b>Nereden?</b><br>-dan / -den / -tan / -ten", "banka<b>dan</b> · otel<b>den</b> · hastane<b>den</b> · park<b>tan</b>"]
            ]
          },
          {
            type: "note",
            title: "Şehir adları ve “bura”",
            text: "Şehir adlarında ekten önce kesme işareti (') koyarız: İstanbul<b>'da</b>, İstanbul<b>'a</b>, İstanbul<b>'dan</b>, Ankara<b>'ya</b>, Paris<b>'ten</b>. “Bu yer” için de: bura<b>da</b> (here), bura<b>ya</b> (to here), bura<b>dan</b> (from here)."
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma: Nerede, nereye, nereden?",
            intro: "Cümleye uygun eki seç. Yeni fiiller: <b>kalmak</b> (to stay), <b>çıkmak</b> (to leave / to go out), <b>koşmak</b> (to run).",
            options: ["-de", "-ye", "-den"],
            items: [
              { word: "Otel", after: "kalıyorum.", options: ["-de", "-e", "-den"], answer: "-de" },
              { word: "Müze", after: "geliyorum.", answer: "-den" },
              { word: "Hastane", after: "gidiyorum.", answer: "-ye" },
              { word: "Banka", after: "çalışıyorum.", options: ["-da", "-ya", "-dan"], answer: "-da" },
              { word: "Kütüphane", after: "çıkıyorum.", answer: "-den" },
              { word: "Meydan", after: "yürüyoruz.", options: ["-da", "-a", "-dan"], answer: "-a" },
              { word: "Park", after: "koşuyorum.", options: ["-ta", "-a", "-tan"], answer: "-ta" },
              { word: "İstanbul'", after: "yaşıyorum.", options: ["-da", "-a", "-dan"], answer: "-da" }
            ]
          },
          {
            type: "directions",
            title: "Yol tarifi",
            intro: "Yol tarif ederken fiilin <b>kökünü</b> kullanırız: git, dön, geç. Tanımadığımız birine kibar konuşur, köke <b>-in / -ın / -un / -ün</b> ekleriz.",
            items: [
              { icon: "duz", sen: "Düz git.", siz: "Düz gidin.", en: "Go straight." },
              { icon: "sag", sen: "Sağa dön.", siz: "Sağa dönün.", en: "Turn right." },
              { icon: "sol", sen: "Sola dön.", siz: "Sola dönün.", en: "Turn left." },
              { icon: "geri", sen: "Geri dön.", siz: "Geri dönün.", en: "Go back." },
              { icon: "karsi", sen: "Karşıya geç.", siz: "Karşıya geçin.", en: "Cross the street." }
            ]
          },
          {
            type: "wordGroups",
            title: "Nerede duruyor?",
            groups: [
              {
                title: "Yer bildiren kelimeler",
                words: [
                  { tr: "sağda", en: "on the right" },
                  { tr: "solda", en: "on the left" },
                  { tr: "köşede", en: "on the corner" },
                  { tr: "karşıda", desc: "yolun öbür tarafında", en: "across / opposite" },
                  { tr: "ileride", en: "further ahead" },
                  { tr: "yakın", en: "near / close" },
                  { tr: "uzak", en: "far" }
                ]
              }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Müze nerede?",
            left: "tom",
            lines: [
              { who: "tom", tr: "Afedersiniz, müze nerede?", en: "Excuse me, where is the museum?" },
              { who: "mehmet", tr: "Müze buraya çok yakın. Düz gidin, ikinci sokaktan sağa dönün.", en: "The museum is very close to here. Go straight and turn right at the second street." },
              { who: "tom", tr: "Yürüyerek kaç dakika?", en: "How many minutes on foot?" },
              { who: "mehmet", tr: "Beş dakika.", en: "Five minutes." },
              { who: "tom", tr: "Peki, buradan Taksim'e otobüs var mı?", en: "And is there a bus from here to Taksim?" },
              { who: "mehmet", tr: "Var, ama metro daha hızlı. Metro istasyonu meydanda.", en: "There is, but the metro is faster. The metro station is on the square." },
              { who: "tom", tr: "Meydan nerede?", en: "Where is the square?" },
              { who: "mehmet", tr: "Müzeden iki dakika. Karşıya geçin, metro sağda.", en: "Two minutes from the museum. Cross the street, the metro is on the right." },
              { who: "tom", tr: "Çok teşekkür ederim!", en: "Thank you very much!" },
              { who: "mehmet", tr: "Rica ederim. İyi gezmeler!", en: "You're welcome. Enjoy your trip!" }
            ]
          },
          {
            type: "note",
            title: "Afedersiniz!",
            text: "Tanımadığımız birine bir şey sormadan önce <b>“Afedersiniz”</b> deriz. Teşekküre cevap olarak <b>“Rica ederim”</b> deriz. Gezen birine de <b>“İyi gezmeler!”</b> deriz."
          },
          {
            type: "transport",
            title: "Ulaşım: Neyle gidiyorsun?",
            intro: "Bir araçla gittiğimizi söylemek için araca <b>-la / -le</b> getiririz. Araç adı ünlüyle bitiyorsa <b>-yla / -yle</b> olur.",
            items: [
              { icon: "otobus", name: "otobüs", with: "otobüs<b>le</b>", en: "bus", bg: "#eff6ff" },
              { icon: "metro", name: "metro", with: "metro<b>yla</b>", en: "metro / underground", bg: "#f8fafc" },
              { icon: "tramvay", name: "tramvay", with: "tramvay<b>la</b>", en: "tram", bg: "#fef2f2" },
              { icon: "taksi", name: "taksi", with: "taksi<b>yle</b>", en: "taxi", bg: "#fefce8" },
              { icon: "dolmus", name: "dolmuş", with: "dolmuş<b>la</b>", en: "shared minibus", bg: "#fffbeb" },
              { icon: "vapur", name: "vapur", with: "vapur<b>la</b>", en: "ferry", bg: "#f0f9ff" },
              { icon: "araba", name: "araba", with: "araba<b>yla</b>", en: "car", bg: "#fef2f2" },
              { icon: "bisiklet", name: "bisiklet", with: "bisiklet<b>le</b>", en: "bicycle", bg: "#f0fdf4" },
              { icon: "tren", name: "tren", with: "tren<b>le</b>", en: "train", bg: "#f8fafc" },
              { icon: "ucak", name: "uçak", with: "uçak<b>la</b>", en: "plane", bg: "#eff6ff" }
            ]
          },
          {
            type: "note",
            title: "Neyle gidiyorsun?",
            text: "İşe <b>metroyla</b> gidiyorum. Kadıköy'e <b>vapurla</b> gidiyoruz. Araç kullanmıyorsak <b>yürüyerek</b> deriz: Okula yürüyerek gidiyorum. <b>Dolmuş</b>, belli bir yolda giden ve yolcuların yolda inip bindiği küçük bir otobüstür."
          },
          {
            type: "phrases",
            title: "Yol sorarken",
            ask: "tom",
            answer: "mehmet",
            items: [
              { label: "Yer sormak", q: "Afedersiniz, eczane nerede?", a: "Köşede, sağda.", en: "Excuse me, where is the pharmacy? – On the corner, on the right." },
              { label: "Uzak mı?", q: "Hastane buraya uzak mı?", a: "Hayır, çok yakın. Yürüyerek beş dakika.", en: "Is the hospital far from here? – No, very close. Five minutes on foot." },
              { label: "Nasıl giderim?", q: "Kadıköy'e nasıl giderim?", a: "Vapurla gidin, çok güzel.", en: "How do I get to Kadıköy? – Take the ferry, it's lovely." },
              { label: "Hangi otobüs?", q: "Bu otobüs Taksim'e gidiyor mu?", a: "Evet, gidiyor.", en: "Does this bus go to Taksim? – Yes, it does." }
            ]
          }
        ]
      },

      /* ---------------- 13. Ders: Kafede ---------------- */
      {
        title: "Kafede",
        summary: "Sipariş vermek · Menü · Sevmek",
        intro: "Tom ve Ayşe kahvaltı için bir kafeye gidiyor. Garson Emre onlara yardım ediyor. Bu derste <b>sipariş vermeyi</b>, menüdeki yiyecek ve içecekleri ve <b>sevdiğimiz şeyleri</b> söylemeyi öğreneceğiz.",
        blocks: [
          {
            type: "scene",
            setting: "cafe",
            left: "emre",
            right: "ayse",
            leftText: "Ne alırsınız?",
            rightText: "Limonata, lütfen!",
            caption: "Garson Emre siparişi alıyor."
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "emre",
            lines: [
              { who: "emre", tr: "Hoş geldiniz! Buyurun, menü.", en: "Welcome! Here is the menu." },
              { who: "tom", tr: "Teşekkürler. Ne önerirsiniz?", en: "Thanks. What do you recommend?" },
              { who: "emre", tr: "Menemen çok güzel. Börek de çok taze.", en: "The menemen is very good. The börek is very fresh too." },
              { who: "ayse", tr: "Ben bir menemen alayım. Bir de ayran, lütfen.", en: "I'll have a menemen. And an ayran, please." },
              { who: "tom", tr: "Ben de bir tost alayım. Bir de Türk kahvesi, lütfen.", en: "I'll have a toasted sandwich. And a Turkish coffee, please." },
              { who: "emre", tr: "Kahveniz nasıl olsun? Sade mi, şekerli mi?", en: "How would you like your coffee? Plain or with sugar?" },
              { who: "tom", tr: "Orta şekerli, lütfen.", en: "Medium sweet, please." },
              { who: "emre", tr: "Hemen geliyor!", en: "Coming right up!" },
              { who: "emre", tr: "Buyurun. Afiyet olsun!", en: "Here you are. Enjoy your meal!" },
              { who: "ayse", tr: "Teşekkürler. Menemen çok lezzetli!", en: "Thanks. The menemen is delicious!" },
              { who: "tom", tr: "Hesap, lütfen. Kartla ödeyebilir miyim?", en: "The bill, please. Can I pay by card?" },
              { who: "emre", tr: "Tabii. Toplam dört yüz lira.", en: "Of course. Four hundred lira in total." },
              { who: "tom", tr: "Buyurun. Kolay gelsin!", en: "Here you go. Have an easy day! (said to someone working)" }
            ]
          },
          {
            type: "menu",
            title: "Menü",
            intro: "Kafede neler var? Fiyatları rakamla ve yazıyla oku.",
            groups: [
              {
                title: "İçecekler",
                items: [
                  { icon: "turkkahvesi", name: "Türk kahvesi", en: "Turkish coffee", price: 90, bg: "#fdf2f8" },
                  { icon: "limonata", name: "limonata", en: "lemonade", price: 80, bg: "#fefce8" },
                  { icon: "ayran", name: "ayran", en: "ayran (salty yogurt drink)", price: 40, bg: "#f0f9ff" },
                  { icon: "portakalsuyu", name: "portakal suyu", en: "orange juice", price: 100, bg: "#fff7ed" },
                  { icon: "su", name: "su", en: "water", price: 15, bg: "#f0f9ff" },
                  { icon: "sicakcikolata", name: "sıcak çikolata", en: "hot chocolate", price: 110, bg: "#fef2f2" }
                ]
              },
              {
                title: "Yiyecekler",
                items: [
                  { icon: "simit", name: "simit", en: "simit (sesame bread ring)", price: 20, bg: "#fffbeb" },
                  { icon: "pogaca", name: "poğaça", en: "poğaça (soft savoury pastry)", price: 30, bg: "#fefce8" },
                  { icon: "tost", name: "tost", en: "toasted sandwich", price: 120, bg: "#fff7ed" },
                  { icon: "menemen", name: "menemen", en: "menemen (eggs with tomato and pepper)", price: 150, bg: "#fef2f2" },
                  { icon: "borek", name: "börek", en: "börek (filled pastry)", price: 110, bg: "#fefce8" },
                  { icon: "corba", name: "çorba", en: "soup", price: 100, bg: "#fff7ed" }
                ]
              },
              {
                title: "Tatlılar",
                items: [
                  { icon: "baklava", name: "baklava", en: "baklava", price: 180, bg: "#fffbeb" },
                  { icon: "sutlac", name: "sütlaç", en: "rice pudding", price: 90, bg: "#fefce8" },
                  { icon: "dondurma", name: "dondurma", en: "ice cream", price: 70, bg: "#fdf2f8" }
                ]
              }
            ]
          },
          {
            type: "phrases",
            title: "Sipariş verirken",
            ask: "tom",
            answer: "emre",
            items: [
              { label: "Garson sorar", ask: "emre", answer: "tom", q: "Ne alırsınız?", a: "Bir simit ve bir su, lütfen.", en: "What would you like? – A simit and a water, please." },
              { label: "Kibar istek", q: "Bir limonata <b>alabilir miyim</b>?", a: "Tabii, hemen getiriyorum.", en: "Can I have a lemonade? – Of course, I'll bring it right away." },
              { label: "Seçmek", q: "Ben bir çorba <b>alayım</b>.", a: "Tamam, hemen geliyor.", en: "I'll have a soup. – OK, coming right up." },
              { label: "Hesap", q: "<b>Hesap</b>, lütfen.", a: "Hemen getiriyorum.", en: "The bill, please. – I'll bring it right away." },
              { label: "Ödemek", q: "<b>Kartla</b> ödeyebilir miyim?", a: "Tabii, buyurun.", en: "Can I pay by card? – Of course, here you are." }
            ]
          },
          {
            type: "note",
            title: "Kalıp olarak öğren",
            text: "<b>alayım</b> (I'll have), <b>alabilir miyim?</b> (can I have?) ve <b>Ne alırsınız?</b> (what would you like?) kafede en çok duyacağın kalıplardır. Bunların dilbilgisini ileride öğreneceğiz; şimdilik bütün olarak ezberle."
          },
          {
            type: "note",
            title: "Türk kahvesi",
            text: "Türk kahvesi sipariş ederken şekeri hemen söyleriz: <b>sade</b> (şekersiz), <b>az şekerli</b>, <b>orta şekerli</b> ya da <b>şekerli</b>. Kahvenin yanında genellikle bir bardak su ve bir lokum gelir."
          },
          {
            type: "table",
            title: "Ne kadar seviyorsun?",
            intro: "Sevdiğimiz şeyleri <b>sevmek</b> fiiliyle söyleriz. Bu fiille isim <b>-ı / -i / -u / -ü</b> alır, ünlüden sonra <b>-yı / -yi / -yu / -yü</b> olur.",
            head: ["Ne kadar?", "Örnek"],
            rows: [
              ["bayılıyorum", "Dondurma<b>ya</b> bayılıyorum! <span class=\"muted-inline\">(bayılmak ile -a / -e gelir)</span>"],
              ["çok seviyorum", "Baklava<b>yı</b> çok seviyorum."],
              ["seviyorum", "Limonata<b>yı</b> seviyorum."],
              ["pek sevmiyorum", "Acı biber<b>i</b> pek sevmiyorum."],
              ["hiç sevmiyorum", "Brokoli<b>yi</b> hiç sevmiyorum."]
            ]
          },
          {
            type: "phrases",
            title: "Seviyor musun?",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Evet", q: "Tatlı seviyor musun?", a: "Evet, çok seviyorum!", en: "Do you like sweets? – Yes, I love them!" },
              { label: "Hayır", q: "Acı seviyor musun?", a: "Hayır, hiç sevmiyorum.", en: "Do you like spicy food? – No, not at all." }
            ]
          },
          {
            type: "wordGroups",
            title: "Yeni kelimeler",
            groups: [
              {
                title: "Tatlar",
                words: [
                  { tr: "tatlı", desc: "ayrıca: yemekten sonra yenen şey", en: "sweet / dessert" },
                  { tr: "tuzlu", en: "salty" },
                  { tr: "acı", en: "spicy / bitter" },
                  { tr: "ekşi", en: "sour" },
                  { tr: "sıcak", en: "hot" },
                  { tr: "soğuk", en: "cold" },
                  { tr: "taze", en: "fresh" },
                  { tr: "lezzetli", en: "delicious" },
                  { tr: "sade", desc: "Türk kahvesi için: şekersiz", en: "plain" },
                  { tr: "şekerli", en: "with sugar" }
                ]
              },
              {
                title: "Kafede ve sofrada",
                words: [
                  { tr: "afiyet olsun", desc: "yemek yiyen birine", en: "enjoy your meal" },
                  { tr: "ellerinize sağlık", desc: "yemeği yapan kişiye", en: "thanks for the meal (to the cook)" },
                  { tr: "kolay gelsin", desc: "çalışan birine", en: "said to someone at work" },
                  { tr: "hesap", en: "the bill" },
                  { tr: "bahşiş", en: "tip" },
                  { tr: "menü", en: "menu" },
                  { tr: "sipariş", en: "order" }
                ]
              }
            ]
          }
        ]
      },

      /* ---------------- 14. Ders: Hava Durumu ve Kıyafetler ---------------- */
      {
        title: "Hava Durumu ve Kıyafetler",
        summary: "Hava nasıl? · Kaç derece? · Ne giyiyorsun?",
        intro: "Bu derste havayı anlatmayı, sıcaklığı söylemeyi ve havaya göre ne giydiğimizi anlatmayı öğreneceğiz.",
        blocks: [
          {
            type: "weather",
            title: "Hava nasıl?",
            items: [
              { icon: "gunesli", name: "güneşli", sentence: "Hava güneşli.", en: "sunny" },
              { icon: "parcalibulutlu", name: "parçalı bulutlu", sentence: "Hava parçalı bulutlu.", en: "partly cloudy" },
              { icon: "bulutlu", name: "bulutlu", sentence: "Hava bulutlu.", en: "cloudy" },
              { icon: "yagmurlu", name: "yağmurlu", sentence: "Yağmur yağıyor.", en: "rainy · it's raining" },
              { icon: "karli", name: "karlı", sentence: "Kar yağıyor.", en: "snowy · it's snowing" },
              { icon: "ruzgarli", name: "rüzgârlı", sentence: "Rüzgâr esiyor.", en: "windy · the wind is blowing" },
              { icon: "sisli", name: "sisli", sentence: "Hava sisli.", en: "foggy" },
              { icon: "firtinali", name: "fırtınalı", sentence: "Fırtına var.", en: "stormy · there's a storm" }
            ]
          },
          {
            type: "note",
            title: "-lı / -li / -lu / -lü yine karşımızda!",
            text: "Hava kelimelerinin çoğu 2. dersteki ekle yapılır: güneş → güneş<b>li</b>, bulut → bulut<b>lu</b>, yağmur → yağmur<b>lu</b>, kar → kar<b>lı</b>, rüzgâr → rüzgâr<b>lı</b>, sis → sis<b>li</b>, fırtına → fırtına<b>lı</b>. Burada ek “… olan” anlamı verir."
          },
          {
            type: "wordGroups",
            title: "Sıcaklık",
            groups: [
              {
                title: "Kaç derece?",
                words: [
                  { tr: "sıcak", desc: "30 derece", en: "hot" },
                  { tr: "ılık", desc: "20 derece", en: "mild / warm" },
                  { tr: "serin", desc: "12 derece", en: "cool" },
                  { tr: "soğuk", desc: "2 derece", en: "cold" },
                  { tr: "derece", en: "degree" },
                  { tr: "eksi", desc: "sıfırın altında: eksi beş (−5°)", en: "minus" }
                ]
              }
            ]
          },
          {
            type: "forecast",
            title: "Haftalık hava durumu",
            intro: "Telefondaki hava durumu uygulaması gibi. Her gün için havayı ve en yüksek / en düşük sıcaklığı oku: <b>Pazartesi hava güneşli, yirmi iki derece.</b>",
            city: "İstanbul · bu hafta",
            days: [
              { day: "pazartesi", icon: "gunesli", hi: 22, lo: 14, word: "güneşli" },
              { day: "salı", icon: "parcalibulutlu", hi: 20, lo: 13, word: "parçalı bulutlu" },
              { day: "çarşamba", icon: "bulutlu", hi: 17, lo: 12, word: "bulutlu" },
              { day: "perşembe", icon: "yagmurlu", hi: 15, lo: 10, word: "yağmurlu" },
              { day: "cuma", icon: "firtinali", hi: 13, lo: 8, word: "fırtınalı" },
              { day: "cumartesi", icon: "ruzgarli", hi: 14, lo: 7, word: "rüzgârlı" },
              { day: "pazar", icon: "gunesli", hi: 18, lo: 9, word: "güneşli" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "tom", tr: "Bugün hava nasıl?", en: "What's the weather like today?" },
              { who: "ayse", tr: "Bulutlu ve soğuk. Sadece beş derece.", en: "Cloudy and cold. Only five degrees." },
              { who: "tom", tr: "Yağmur yağıyor mu?", en: "Is it raining?" },
              { who: "ayse", tr: "Şu anda yağmıyor ama öğleden sonra yağmurlu.", en: "It isn't raining right now, but it'll be rainy in the afternoon." },
              { who: "tom", tr: "O zaman şemsiye alıyorum. Sen ne giyiyorsun?", en: "Then I'm taking an umbrella. What are you wearing?" },
              { who: "ayse", tr: "Kalın bir mont giyiyorum. Atkı ve bere de takıyorum.", en: "I'm wearing a thick coat. I'm also putting on a scarf and a beanie." },
              { who: "tom", tr: "Ben de kazak giyiyorum. Ama eldivenim yok!", en: "I'm wearing a jumper too. But I don't have gloves!" },
              { who: "ayse", tr: "Sorun değil. Benim iki çift eldivenim var.", en: "No problem. I have two pairs of gloves." },
              { who: "tom", tr: "Harika, teşekkürler! Kışın burada hava hep böyle mi?", en: "Great, thanks! Is the weather always like this here in winter?" },
              { who: "ayse", tr: "Evet, kışın soğuk ve yağmurlu. Ama yazın çok sıcak!", en: "Yes, in winter it's cold and rainy. But in summer it's very hot!" }
            ]
          },
          {
            type: "note",
            title: "Yazın, kışın",
            text: "“Yaz mevsiminde” demek için kısaca <b>yazın</b>, “kış mevsiminde” için <b>kışın</b> deriz. Diğer mevsimler: <b>ilkbaharda</b>, <b>sonbaharda</b>."
          },
          {
            type: "clothes",
            title: "Kıyafetler",
            intro: "Her kartın altında bu kıyafetle hangi fiili kullandığımız yazıyor.",
            items: [
              { icon: "tisort", name: "tişört", verb: "giymek", en: "T-shirt", bg: "#fef2f2" },
              { icon: "gomlek", name: "gömlek", verb: "giymek", en: "shirt", bg: "#eff6ff" },
              { icon: "kazak", name: "kazak", verb: "giymek", en: "jumper / sweater", bg: "#f0fdf4" },
              { icon: "mont", name: "mont", verb: "giymek", en: "coat / jacket", bg: "#eff6ff" },
              { icon: "pantolon", name: "pantolon", verb: "giymek", en: "trousers", bg: "#f8fafc" },
              { icon: "etek", name: "etek", verb: "giymek", en: "skirt", bg: "#fdf2f8" },
              { icon: "elbise", name: "elbise", verb: "giymek", en: "dress", bg: "#fffbeb" },
              { icon: "sort", name: "şort", verb: "giymek", en: "shorts", bg: "#f0fdfa" },
              { icon: "ayakkabi", name: "ayakkabı", verb: "giymek", en: "shoes", bg: "#f8fafc" },
              { icon: "bot", name: "bot", verb: "giymek", en: "boots", bg: "#fff7ed" },
              { icon: "corap", name: "çorap", verb: "giymek", en: "socks", bg: "#f5f3ff" },
              { icon: "sapka", name: "şapka", verb: "takmak", en: "hat", bg: "#fefce8" },
              { icon: "bere", name: "bere", verb: "takmak", en: "beanie", bg: "#fef2f2" },
              { icon: "atki", name: "atkı", verb: "takmak", en: "scarf", bg: "#fff7ed" },
              { icon: "eldiven", name: "eldiven", verb: "takmak", en: "gloves", bg: "#f0f9ff" },
              { icon: "gozluk", name: "güneş gözlüğü", verb: "takmak", en: "sunglasses", bg: "#fefce8" },
              { icon: "semsiye", name: "şemsiye", verb: "almak", en: "umbrella", bg: "#f5f3ff" },
              { icon: "canta", name: "çanta", verb: "almak", en: "bag", bg: "#fff7ed" }
            ]
          },
          {
            type: "note",
            title: "Giymek mi, takmak mı?",
            text: "Üstümüze ve ayağımıza giydiğimiz şeyler için <b>giymek</b> deriz: Tişört giyiyorum. Ayakkabı giyiyorum. Atkı, bere, gözlük gibi aksesuarlar için <b>takmak</b> deriz: Atkı takıyorum. Gözlük takıyorum. Şemsiye ve çanta için <b>almak</b> deriz: Şemsiye alıyorum."
          },
          {
            type: "table",
            title: "Havaya göre ne giyiyoruz?",
            wrap: true,
            head: ["Hava", "Ne giyiyorsun?"],
            rows: [
              ["<b>Hava sıcak ve güneşli.</b>", "Tişört ve şort <b>giyiyorum</b>. Güneş gözlüğü <b>takıyorum</b>."],
              ["<b>Hava serin.</b>", "Gömlek ve ince bir ceket <b>giyiyorum</b>."],
              ["<b>Hava soğuk ve karlı.</b>", "Mont ve bot <b>giyiyorum</b>. Atkı, bere ve eldiven <b>takıyorum</b>."],
              ["<b>Yağmur yağıyor.</b>", "Şemsiye <b>alıyorum</b>."]
            ]
          },
          {
            type: "phrases",
            title: "Sık kullanılan sorular",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Hava", q: "Hava nasıl?", a: "Çok güzel, güneşli.", en: "What's the weather like? – Very nice, sunny." },
              { label: "Sıcaklık", q: "Hava kaç derece?", a: "Otuz derece. Çok sıcak!", en: "What's the temperature? – Thirty degrees. Very hot!" },
              { label: "Kıyafet", q: "Ne giyiyorsun?", a: "Mavi bir gömlek giyiyorum.", en: "What are you wearing? – I'm wearing a blue shirt." },
              { label: "Yağmur mu, kar mı?", q: "Kar yağıyor mu?", a: "Hayır, yağmur yağıyor.", en: "Is it snowing? – No, it's raining." }
            ]
          }
        ]
      },

      /* ---------------- 15. Ders: Sağlık ve Vücut ---------------- */
      {
        title: "Sağlık ve Vücut",
        summary: "Vücudun bölümleri · Başım ağrıyor · Doktorda",
        intro: "Tom hasta ve doktora gidiyor. Bu derste vücudun bölümlerini, nerenin ağrıdığını söylemeyi ve doktorda konuşmayı öğreneceğiz.",
        blocks: [
          {
            type: "scene",
            setting: "clinic",
            left: "doktor",
            right: "tom",
            leftText: "Şikâyetiniz ne?",
            rightText: "Başım ağrıyor.",
            caption: "Tom doktorda."
          },
          { type: "bodyDiagram", caption: "Vücudun bölümleri" },
          {
            type: "wordGroups",
            title: "Daha fazla kelime",
            groups: [
              {
                title: "Yüz",
                words: [
                  { tr: "yüz", desc: "aynı zamanda 100 sayısı!", en: "face" },
                  { tr: "kaş", en: "eyebrow" },
                  { tr: "yanak", en: "cheek" },
                  { tr: "dudak", en: "lip" },
                  { tr: "diş", en: "tooth" },
                  { tr: "dil", desc: "aynı zamanda “Türk dili”", en: "tongue / language" }
                ]
              },
              {
                title: "Vücut",
                words: [
                  { tr: "parmak", en: "finger" },
                  { tr: "sırt", en: "back" },
                  { tr: "göğüs", en: "chest" },
                  { tr: "boğaz", en: "throat" },
                  { tr: "mide", en: "stomach" },
                  { tr: "kalp", en: "heart" }
                ]
              }
            ]
          },
          {
            type: "table",
            title: "Nereniz ağrıyor?",
            intro: "<b>ağrımak</b> (to ache) fiiliyle vücudumuzun bölümüne “benim” eki gelir: baş<b>ım</b> ağrıyor. Bu ek 6. dersteki anne<b>m</b>, kardeş<b>im</b> ile aynı.",
            head: ["Bölüm", "Cümle"],
            rows: [
              ["baş", "Baş<b>ım</b> ağrıyor."],
              ["diş", "Diş<b>im</b> ağrıyor."],
              ["boğaz", "Boğaz<b>ım</b> ağrıyor."],
              ["sırt", "Sırt<b>ım</b> ağrıyor."],
              ["kulak", "Kula<b>ğım</b> ağrıyor. <span class=\"muted-inline\">(k → ğ)</span>"],
              ["bacak", "Baca<b>ğım</b> ağrıyor. <span class=\"muted-inline\">(k → ğ)</span>"],
              ["karın", "Karn<b>ım</b> ağrıyor. <span class=\"muted-inline\">(karın → karnım)</span>"]
            ]
          },
          {
            type: "note",
            title: "Küçük değişiklikler",
            text: "Kelime <b>k</b> ile bitiyorsa ekten önce <b>ğ</b> olur: kulak → kula<b>ğ</b>ım, bacak → baca<b>ğ</b>ım. Bazı kelimelerde son ünlü düşer: kar<b>ı</b>n → karnım, ağ<b>ı</b>z → ağzım."
          },
          {
            type: "wordGroups",
            title: "Nasıl hissediyorsun?",
            groups: [
              {
                title: "Hastalık belirtileri",
                words: [
                  { tr: "Ateşim var.", en: "I have a fever." },
                  { tr: "Öksürüyorum.", en: "I'm coughing." },
                  { tr: "Hapşırıyorum.", en: "I'm sneezing." },
                  { tr: "Burnum akıyor.", en: "I have a runny nose." },
                  { tr: "Başım dönüyor.", en: "I feel dizzy." },
                  { tr: "Midem bulanıyor.", en: "I feel sick (nauseous)." },
                  { tr: "Üşüyorum.", en: "I feel cold." }
                ]
              },
              {
                title: "Doktorda ve eczanede",
                words: [
                  { tr: "grip", en: "flu" },
                  { tr: "nezle", desc: "hafif bir soğuk algınlığı", en: "a (common) cold" },
                  { tr: "ilaç", en: "medicine" },
                  { tr: "reçete", desc: "doktorun yazdığı ilaç kâğıdı", en: "prescription" },
                  { tr: "randevu", en: "appointment" },
                  { tr: "ambulans", en: "ambulance" }
                ]
              }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Doktorda",
            left: "doktor",
            lines: [
              { who: "doktor", tr: "Buyurun, oturun. Şikâyetiniz ne?", en: "Please, have a seat. What's the problem?" },
              { who: "tom", tr: "Başım ve boğazım çok ağrıyor. Biraz da ateşim var.", en: "My head and my throat hurt a lot. I also have a slight fever." },
              { who: "doktor", tr: "Ne zamandan beri?", en: "Since when?" },
              { who: "tom", tr: "İki günden beri.", en: "For two days." },
              { who: "doktor", tr: "Öksürüyor musunuz?", en: "Are you coughing?" },
              { who: "tom", tr: "Evet, biraz öksürüyorum. Burnum da akıyor.", en: "Yes, I'm coughing a little. My nose is running too." },
              { who: "doktor", tr: "Ağzınızı açın, lütfen. Boğazınız kırmızı. Bu grip.", en: "Open your mouth, please. Your throat is red. This is the flu." },
              { who: "tom", tr: "Ciddi mi?", en: "Is it serious?" },
              { who: "doktor", tr: "Hayır, merak etmeyin. Size ilaç yazıyorum. Bol su için ve dinlenin.", en: "No, don't worry. I'm prescribing you some medicine. Drink plenty of water and rest." },
              { who: "tom", tr: "Teşekkür ederim.", en: "Thank you." },
              { who: "doktor", tr: "Geçmiş olsun!", en: "Get well soon!" }
            ]
          },
          {
            type: "note",
            title: "Geçmiş olsun!",
            text: "Hasta olan ya da kötü bir şey yaşayan birine <b>“Geçmiş olsun!”</b> deriz. Cevap olarak <b>“Teşekkür ederim”</b> ya da <b>“Sağ ol”</b> deriz."
          },
          {
            type: "phrases",
            title: "Faydalı cümleler",
            ask: "tom",
            answer: "doktor",
            items: [
              { label: "Arkadaşa", ask: "ayse", answer: "tom", q: "Geçmiş olsun! Nasılsın?", a: "Sağ ol, biraz daha iyiyim.", en: "Get well soon! How are you? – Thanks, I'm a bit better." },
              { label: "Eczanede", q: "Baş ağrısı için bir ilaç var mı?", a: "Var. Günde iki tane için.", en: "Is there any medicine for a headache? – Yes. Take two a day." },
              { label: "Randevu", q: "Yarın için randevu alabilir miyim?", a: "Tabii. Saat on bir uygun mu?", en: "Can I make an appointment for tomorrow? – Of course. Is eleven o'clock OK?" },
              { label: "Acil", q: "İyi değilim, başım dönüyor.", a: "Hemen oturun. Ambulans çağırıyorum.", en: "I'm not well, I feel dizzy. – Sit down right away. I'm calling an ambulance." }
            ]
          },
          {
            type: "note",
            title: "Acil durumda: 112",
            text: "Türkiye'de ambulans, polis ve itfaiye için tek bir acil numara vardır: <b>112</b>. Acil bir durumda 112'yi arayın."
          }
        ]
      },

      /* ---------------- 16. Ders: Ülkeler, Diller ve Milliyetler ---------------- */
      {
        title: "Ülkeler ve Diller",
        summary: "Nerelisin? · Hangi dilleri konuşuyorsun? · Sıra sayıları",
        intro: "Tom bir Türkçe kursunda yeni bir arkadaşla tanışıyor: Fransız öğrenci <b>Marie</b>. Bu derste ülkeleri, dilleri ve milliyetleri, sınıfta işe yarayan cümleleri ve <b>birinci, ikinci, üçüncü</b> gibi sıra sayılarını öğreneceğiz.",
        blocks: [
          {
            type: "countries",
            title: "Ülkeler, kişiler, diller",
            items: [
              { flag: "turkiye", country: "Türkiye", person: "Türk", lang: "Türkçe", en: "Turkey" },
              { flag: "almanya", country: "Almanya", person: "Alman", lang: "Almanca", en: "Germany" },
              { flag: "ingiltere", country: "İngiltere", person: "İngiliz", lang: "İngilizce", en: "England / UK" },
              { flag: "fransa", country: "Fransa", person: "Fransız", lang: "Fransızca", en: "France" },
              { flag: "italya", country: "İtalya", person: "İtalyan", lang: "İtalyanca", en: "Italy" },
              { flag: "ispanya", country: "İspanya", person: "İspanyol", lang: "İspanyolca", en: "Spain" },
              { flag: "rusya", country: "Rusya", person: "Rus", lang: "Rusça", en: "Russia" },
              { flag: "yunanistan", country: "Yunanistan", person: "Yunan", lang: "Yunanca", en: "Greece" },
              { flag: "japonya", country: "Japonya", person: "Japon", lang: "Japonca", en: "Japan" },
              { flag: "cin", country: "Çin", person: "Çinli", lang: "Çince", en: "China" },
              { flag: "amerika", country: "Amerika", person: "Amerikalı", lang: "İngilizce", en: "USA" },
              { flag: "hollanda", country: "Hollanda", person: "Hollandalı", lang: "Felemenkçe", en: "the Netherlands" }
            ]
          },
          {
            type: "note",
            title: "Dil adları nasıl yapılır?",
            text: "Dil adlarının çoğu, kişiye <b>-ca / -ce / -ça / -çe</b> eklenerek yapılır: Türk → Türk<b>çe</b>, Alman → Alman<b>ca</b>, Rus → Rus<b>ça</b>, İngiliz → İngiliz<b>ce</b>. Bazı ülkelerde kişi için ülke adına <b>-lı / -li</b> gelir: Amerika<b>lı</b>, Çin<b>li</b>, Hollanda<b>lı</b>."
          },
          {
            type: "dialogue",
            title: "Diyalog: Türkçe kursunda",
            left: "marie",
            lines: [
              { who: "marie", tr: "Merhaba! Ben Marie. Sen de bu kursta mısın?", en: "Hi! I'm Marie. Are you in this course too?" },
              { who: "tom", tr: "Evet! Ben Tom. Nerelisin, Marie?", en: "Yes! I'm Tom. Where are you from, Marie?" },
              { who: "marie", tr: "Fransa'dan geliyorum. Sen?", en: "I come from France. And you?" },
              { who: "tom", tr: "İngiltere'den geliyorum. Kaç dil konuşuyorsun?", en: "I come from England. How many languages do you speak?" },
              { who: "marie", tr: "Üç dil: Fransızca, İngilizce ve biraz İspanyolca.", en: "Three languages: French, English and a little Spanish." },
              { who: "tom", tr: "Harika! Ben İngilizce ve biraz Almanca biliyorum.", en: "Great! I know English and a little German." },
              { who: "marie", tr: "Sence Türkçe zor mu?", en: "Do you think Turkish is difficult?" },
              { who: "tom", tr: "Biraz zor ama çok güzel!", en: "A little difficult, but very beautiful!" },
              { who: "marie", tr: "Sınıf kaçıncı katta?", en: "Which floor is the classroom on?" },
              { who: "tom", tr: "Dördüncü katta. Asansör orada.", en: "On the fourth floor. The lift is over there." }
            ]
          },
          {
            type: "table",
            title: "Nerelisin? Hangi dili konuşuyorsun?",
            wrap: true,
            head: ["Soru", "Cevap"],
            rows: [
              ["<b>Nerelisin?</b>", "Fransa<b>'dan</b> geliyorum. · Marie Fransız."],
              ["<b>Hangi dilleri konuşuyorsun?</b>", "İngilizce ve biraz Türkçe konuşuyorum."],
              ["<b>Türkçe biliyor musun?</b>", "Evet, biraz biliyorum. · Hayır, bilmiyorum."],
              ["<b>Ana dilin ne?</b>", "Ana dilim Almanca."]
            ]
          },
          {
            type: "note",
            title: "Fransa'dan geliyorum",
            text: "Nereli olduğumuzu söylemenin en kolay yolu, 12. dersteki <b>-dan / -den</b> ekini kullanmaktır: Almanya<b>'dan</b> geliyorum, Japonya<b>'dan</b> geliyorum, İtalya<b>'dan</b> geliyorum."
          },
          {
            type: "wordGroups",
            title: "Sınıfta işe yarayan cümleler",
            groups: [
              {
                title: "Öğretmenine söyleyebilirsin",
                words: [
                  { tr: "Anlamadım.", en: "I didn't understand." },
                  { tr: "Tekrar eder misiniz?", en: "Could you repeat that?" },
                  { tr: "Daha yavaş, lütfen.", en: "More slowly, please." },
                  { tr: "Bu kelime ne demek?", en: "What does this word mean?" },
                  { tr: "Türkçede nasıl denir?", en: "How do you say it in Turkish?" },
                  { tr: "Bilmiyorum.", en: "I don't know." },
                  { tr: "Bir sorum var.", en: "I have a question." }
                ]
              }
            ]
          },
          {
            type: "table",
            title: "Sıra sayıları",
            intro: "Sıralamayı söylemek için sayıya <b>-ıncı / -inci / -uncu / -üncü</b> ekleriz. Sayı ünlüyle bitiyorsa sadece <b>-ncı / -nci</b> gelir. Dikkat: dört → <b>dörd</b>üncü.",
            head: ["Sayı", "Sıra sayısı"],
            rows: [
              ["1.", "bir<b>inci</b>"], ["2.", "iki<b>nci</b>"], ["3.", "üç<b>üncü</b>"], ["4.", "dörd<b>üncü</b>"],
              ["5.", "beş<b>inci</b>"], ["6.", "altı<b>ncı</b>"], ["7.", "yedi<b>nci</b>"], ["8.", "sekiz<b>inci</b>"],
              ["9.", "dokuz<b>uncu</b>"], ["10.", "on<b>uncu</b>"], ["20.", "yirmi<b>nci</b>"], ["100.", "yüz<b>üncü</b>"]
            ]
          },
          {
            type: "building",
            title: "Kaçıncı kattasın?",
            intro: "Apartmanlarda kat söylerken sıra sayısı kullanırız. En alttaki kata <b>zemin kat</b> deriz.",
            caption: "Marie üçüncü katta oturuyor."
          },
          {
            type: "note",
            title: "Rakamla yazarken",
            text: "Sıra sayılarını rakamla yazarken sayıdan sonra <b>nokta</b> koyarız: <b>1.</b> kat (birinci kat), <b>2.</b> sokak (ikinci sokak), <b>16.</b> ders (on altıncı ders)."
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma: Hangi ek?",
            intro: "Sayıya doğru eki seç.",
            options: ["-ıncı", "-inci", "-uncu", "-üncü"],
            items: [
              { word: "üç", answer: "-üncü" },
              { word: "beş", answer: "-inci" },
              { word: "on", answer: "-uncu" },
              { word: "sekiz", answer: "-inci" },
              { word: "dokuz", answer: "-uncu" },
              { word: "yüz", answer: "-üncü" },
              { word: "kırk", answer: "-ıncı" },
              { word: "otuz", answer: "-uncu" }
            ]
          }
        ]
      },

      /* ---------------- 17. Ders: İyelik ekleri ve isim tamlaması ---------------- */
      {
        title: "Benim, Senin, Onun…",
        summary: "İyelik ekleri · Kimin? · Ayşe'nin annesi",
        intro: "6. derste sadece “benim” demeyi öğrendik: anne<b>m</b>, kardeş<b>im</b>. Bu derste <b>senin, onun, bizim, sizin, onların</b> eklerini ve <b>Ayşe'nin annesi</b> gibi yapıları öğreneceğiz.",
        blocks: [
          {
            type: "table",
            title: "Benim arabam, senin araban…",
            intro: "Her kişi için ismin sonuna farklı bir ek gelir. Üç yeni kelimeyle örnek: <b>araba</b>, <b>cüzdan</b> (wallet), <b>köpek</b> (dog).",
            head: ["Kimin?", "araba", "cüzdan", "köpek"],
            rows: [
              ["benim", "araba<b>m</b>", "cüzdan<b>ım</b>", "köpe<b>ğim</b>"],
              ["senin", "araba<b>n</b>", "cüzdan<b>ın</b>", "köpe<b>ğin</b>"],
              ["onun", "araba<b>sı</b>", "cüzdan<b>ı</b>", "köpe<b>ği</b>"],
              ["bizim", "araba<b>mız</b>", "cüzdan<b>ımız</b>", "köpe<b>ğimiz</b>"],
              ["sizin", "araba<b>nız</b>", "cüzdan<b>ınız</b>", "köpe<b>ğiniz</b>"],
              ["onların", "araba<b>ları</b>", "cüzdan<b>ları</b>", "köpek<b>leri</b>"]
            ]
          },
          {
            type: "note",
            title: "Kolay kural",
            text: "“benim, senin…” kelimelerini söylemesek de olur, çünkü ek zaten kimin olduğunu gösterir: <b>Arabam</b> kırmızı. = Benim arabam kırmızı. Kelime ünlüyle bitiyorsa “onun” için <b>-sı / -si</b> gelir: araba<b>sı</b>, anne<b>si</b>. Kelime <b>k</b> ile bitiyorsa ünlüden önce <b>ğ</b> olur: köpek → köpe<b>ğ</b>im."
          },
          {
            type: "whose",
            title: "Bu kimin?",
            ask: "tom",
            answer: "ayse",
            items: [
              { icon: "clothes:semsiye", bg: "#f5f3ff", q: "Bu kimin şemsiyesi?", a: "Tom<b>'un</b> şemsiye<b>si</b>.", en: "Whose umbrella is this? – It's Tom's umbrella." },
              { icon: "clothes:canta", bg: "#fff7ed", q: "Bu kimin çantası?", a: "Anne<b>min</b> çanta<b>sı</b>.", en: "Whose bag is this? – It's my mother's bag." },
              { icon: "city:bisiklet", bg: "#f0fdf4", q: "Bu kimin bisikleti?", a: "Zeynep<b>'in</b> bisiklet<b>i</b>.", en: "Whose bicycle is this? – It's Zeynep's bicycle." },
              { icon: "clothes:gozluk", bg: "#fefce8", q: "Bu kimin gözlüğü?", a: "Benim gözlüğ<b>üm</b>.", en: "Whose glasses are these? – They're my glasses." },
              { icon: "city:araba", bg: "#fef2f2", q: "Bu kimin arabası?", a: "Baba<b>mın</b> araba<b>sı</b>.", en: "Whose car is this? – It's my father's car." }
            ]
          },
          {
            type: "table",
            title: "Kimin? → -ın / -in / -un / -ün",
            intro: "Bir şeyin sahibini söylerken sahibin adına <b>-ın / -in / -un / -ün</b> gelir. Ad ünlüyle bitiyorsa araya <b>n</b> girer.",
            wrap: true,
            head: ["Kelimenin sonu", "Örnekler"],
            rows: [
              ["<b>Ünsüz</b><br>-ın / -in / -un / -ün", "Tom<b>'un</b> · Mehmet<b>'in</b> · ev<b>in</b> · okul<b>un</b> · göz<b>ün</b>"],
              ["<b>Ünlü</b><br>-nın / -nin / -nun / -nün", "Ayşe<b>'nin</b> · Emre<b>'nin</b> · kapı<b>nın</b> · köprü<b>nün</b>"],
              ["<b>Özel</b>", "ben → <b>benim</b> · biz → <b>bizim</b>"]
            ]
          },
          {
            type: "table",
            title: "Bu yapıyı zaten biliyorsun!",
            intro: "İki ismi bağlarken ikinci isme <b>-ı / -i / -u / -ü</b> (ünlüden sonra <b>-sı / -si</b>) gelir. Belli bir sahip varsa birinci isim de <b>-ın / -in</b> alır.",
            wrap: true,
            head: ["Yapı", "Örnekler"],
            rows: [
              ["<b>Belli bir sahip</b><br>Ayşe'nin anne<b>si</b>", "Tom'un araba<b>sı</b> · evin kapı<b>sı</b> · Zeynep'in okul<b>u</b>"],
              ["<b>Genel bir tür</b><br>Türk kahve<b>si</b>", "yatak oda<b>sı</b> · otobüs durağ<b>ı</b> · portakal su<b>yu</b> · doğum gün<b>ü</b> · metro istasyon<b>u</b>"]
            ]
          },
          {
            type: "familyTree",
            title: "Ayşe'nin ailesi",
            intro: "Kutulardaki küçük kelimeler Ayşe'ye göre: <b>Kemal, Ayşe'nin amcası.</b> <b>Emine, Ayşe'nin anneannesi.</b>"
          },
          {
            type: "mcq",
            title: "Soy ağacına bak",
            items: [
              { q: "Ayşe'nin amcası kim?", options: ["Mustafa", "Kemal", "Can"], answer: "Kemal" },
              { q: "Zeynep'in ablası kim?", options: ["Ayşe", "Selin", "Melisa"], answer: "Ayşe" },
              { q: "Melisa'nın annesi kim?", options: ["Fatma", "Selin", "Emine"], answer: "Emine" },
              { q: "Can'ın babası kim?", options: ["Kemal", "Ahmet", "Hasan"], answer: "Kemal" },
              { q: "Selin, Ayşe'nin nesi?", options: ["halası", "teyzesi", "yengesi"], answer: "teyzesi" },
              { q: "Hasan, Zeynep'in nesi?", options: ["dedesi", "amcası", "babası"], answer: "dedesi" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog",
            left: "tom",
            lines: [
              { who: "tom", tr: "Ayşe, bu senin anahtarın mı?", en: "Ayşe, is this your key?" },
              { who: "ayse", tr: "Hayır, benim değil. Belki Zeynep'in anahtarı.", en: "No, it's not mine. Maybe it's Zeynep's key." },
              { who: "tom", tr: "Peki bu kırmızı çanta kimin?", en: "And whose is this red bag?" },
              { who: "ayse", tr: "O annemin çantası.", en: "That's my mother's bag." },
              { who: "tom", tr: "Senin kuzenin var mı?", en: "Do you have a cousin?" },
              { who: "ayse", tr: "Evet, bir kuzenim var. Adı Can. Amcamın oğlu.", en: "Yes, I have a cousin. His name is Can. He's my uncle's son." },
              { who: "tom", tr: "Can'ın köpeği var mı?", en: "Does Can have a dog?" },
              { who: "ayse", tr: "Evet! Köpeğinin adı Pamuk. Çok tatlı!", en: "Yes! His dog's name is Pamuk. It's so cute!" },
              { who: "tom", tr: "Bizim köpeğimiz yok ama iki kedimiz var.", en: "We don't have a dog, but we have two cats." },
              { who: "ayse", tr: "Kedilerinizin adı ne?", en: "What are your cats' names?" },
              { who: "tom", tr: "Tarçın ve Fıstık!", en: "Tarçın (Cinnamon) and Fıstık (Peanut)!" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma: Kimin?",
            intro: "Doğru eki seç.",
            options: ["-in", "-un", "-nin"],
            items: [
              { word: "Tom'", after: "arabası", options: ["-un", "-in", "-nin"], answer: "-un" },
              { word: "Mehmet'", after: "dükkânı", options: ["-in", "-un", "-nin"], answer: "-in" },
              { word: "Ayşe'", after: "telefonu", options: ["-in", "-nin", "-ın"], answer: "-nin" },
              { word: "kapı", after: "rengi", options: ["-ın", "-nın", "-nin"], answer: "-nın" },
              { word: "otel", after: "adı", options: ["-in", "-ın", "-nin"], answer: "-in" },
              { word: "okul", after: "bahçesi", options: ["-un", "-ın", "-nun"], answer: "-un" },
              { word: "Zeynep'", after: "okulu", options: ["-in", "-nin", "-ün"], answer: "-in" },
              { word: "köprü", after: "adı", options: ["-nün", "-ün", "-nin"], answer: "-nün" }
            ]
          }
        ]
      },

      /* ---------------- 18. Ders: -mak istiyorum, belirtme eki, hobiler ---------------- */
      {
        title: "Ne Yapmak İstiyorsun?",
        summary: "-mak istiyorum · Hobiler · Bu kitabı okuyorum",
        intro: "Bu derste ne yapmak istediğimizi söylemeyi, hobilerimizi anlatmayı ve <b>bu kitabı</b>, <b>o filmi</b> gibi belli şeylerden bahsederken kullandığımız eki öğreneceğiz.",
        blocks: [
          {
            type: "table",
            title: "Ne yapmak istiyorsun?",
            intro: "Bir şey yapmak istediğimizi söylerken fiilin sözlük hâlini (<b>-mak / -mek</b>) ve <b>istemek</b> fiilini kullanırız.",
            wrap: true,
            head: ["Kişi", "Cümle"],
            rows: [
              ["ben", "Türkçe öğren<b>mek istiyorum</b>."],
              ["sen", "Ne yap<b>mak istiyorsun</b>?"],
              ["o", "Zeynep dondurma ye<b>mek istiyor</b>."],
              ["biz", "Tatile git<b>mek istiyoruz</b>."],
              ["siz", "Kahve iç<b>mek istiyor musunuz</b>?"],
              ["onlar", "Çocuklar oyun oyna<b>mak istiyor</b>."]
            ]
          },
          {
            type: "note",
            title: "İstemiyorum",
            text: "Olumsuz için <b>istemiyorum</b> deriz: Bugün çalışmak <b>istemiyorum</b>. Sadece bir şey istiyorsak fiil gerekmez: Bir çay <b>istiyorum</b>."
          },
          {
            type: "hobbies",
            title: "Hobiler",
            intro: "Sevdiğimiz bir etkinliği söylerken fiilin sözlük hâli <b>-mayı / -meyi</b> olur: yüzmek → yüzme<b>yi</b> seviyorum.",
            items: [
              { icon: "hobby:yuzmek", name: "yüzmek", like: "Yüzme<b>yi</b> seviyorum.", en: "to swim", bg: "#f0f9ff" },
              { icon: "hobby:dans", name: "dans etmek", like: "Dans etme<b>yi</b> seviyorum.", en: "to dance", bg: "#fdf2f8" },
              { icon: "hobby:resim", name: "resim yapmak", like: "Resim yapma<b>yı</b> seviyorum.", en: "to paint", bg: "#fefce8" },
              { icon: "hobby:fotograf", name: "fotoğraf çekmek", like: "Fotoğraf çekme<b>yi</b> seviyorum.", en: "to take photos", bg: "#f8fafc" },
              { icon: "hobby:gitar", name: "gitar çalmak", like: "Gitar çalma<b>yı</b> seviyorum.", en: "to play the guitar", bg: "#fff7ed" },
              { icon: "hobby:futbol", name: "futbol oynamak", like: "Futbol oynama<b>yı</b> seviyorum.", en: "to play football", bg: "#f0fdf4" },
              { icon: "hobby:satranc", name: "satranç oynamak", like: "Satranç oynama<b>yı</b> seviyorum.", en: "to play chess", bg: "#fafaf9" },
              { icon: "hobby:balik", name: "balık tutmak", like: "Balık tutma<b>yı</b> seviyorum.", en: "to go fishing", bg: "#f0f9ff" },
              { icon: "hobby:kamp", name: "kamp yapmak", like: "Kamp yapma<b>yı</b> seviyorum.", en: "to go camping", bg: "#ecfdf5" },
              { icon: "hobby:yoga", name: "yoga yapmak", like: "Yoga yapma<b>yı</b> seviyorum.", en: "to do yoga", bg: "#f5f3ff" },
              { icon: "hobby:orgu", name: "örgü örmek", like: "Örgü örme<b>yi</b> seviyorum.", en: "to knit", bg: "#fff1f2" },
              { icon: "city:bisiklet", name: "bisiklete binmek", like: "Bisiklete binme<b>yi</b> seviyorum.", en: "to ride a bike", bg: "#f0fdf4" }
            ]
          },
          {
            type: "table",
            title: "Genel mi, belli bir şey mi?",
            intro: "<b>Belli bir şeyden</b> (bu kitap, o film, Ayşe'nin çantası) bahsediyorsak isme <b>-ı / -i / -u / -ü</b> gelir. Ünlüden sonra <b>-yı / -yi / -yu / -yü</b> olur. Genel konuşuyorsak ek gelmez.",
            wrap: true,
            head: ["Genel", "Belli bir şey"],
            rows: [
              ["Kitap okuyorum.", "Bu kitab<b>ı</b> okuyorum."],
              ["Film izliyoruz.", "O film<b>i</b> izliyoruz."],
              ["Müzik dinliyorum.", "Bu şarkı<b>yı</b> dinliyorum."],
              ["Bir araba istiyorum.", "Şu araba<b>yı</b> istiyorum."],
              ["Otobüs bekliyoruz.", "Bu otobüs<b>ü</b> bekliyoruz."]
            ]
          },
          {
            type: "note",
            title: "Küçük değişiklikler",
            text: "Kelime <b>p, ç, t, k</b> ile bitiyorsa ünlüden önce yumuşar: kitap → kita<b>b</b>ı, ağaç → ağa<b>c</b>ı, renk → ren<b>g</b>i. 13. dersteki <b>Baklavayı çok seviyorum</b> cümlesinde de bu eki kullandık."
          },
          {
            type: "dialogue",
            title: "Diyalog: Hafta sonu planı",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Tom, hafta sonu ne yapmak istiyorsun?", en: "Tom, what do you want to do at the weekend?" },
              { who: "tom", tr: "Boğaz'da vapura binmek istiyorum. Sen?", en: "I want to take a ferry on the Bosphorus. You?" },
              { who: "ayse", tr: "Ben ormanda yürüyüş yapmak istiyorum. Doğayı çok seviyorum.", en: "I want to go hiking in the forest. I love nature." },
              { who: "tom", tr: "Harika fikir! Ben de gelmek istiyorum. Fotoğraf çekmeyi çok seviyorum.", en: "Great idea! I want to come too. I love taking photos." },
              { who: "ayse", tr: "Tamam! Cumartesi sabah dokuzda buluşalım mı?", en: "OK! Shall we meet on Saturday at nine in the morning?" },
              { who: "tom", tr: "Olur! Peki pazar günü ne yapıyoruz?", en: "Sure! And what are we doing on Sunday?" },
              { who: "ayse", tr: "Pazar günü hiçbir şey yapmak istemiyorum. Sadece dinlenmek istiyorum.", en: "I don't want to do anything on Sunday. I just want to rest." },
              { who: "tom", tr: "Haklısın. Ben de o yeni diziyi izlemek istiyorum.", en: "You're right. I want to watch that new series too." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma: Hangi ek?",
            intro: "Belli bir şeyden bahsediyoruz. Doğru eki seç.",
            options: ["-ı", "-i", "-yi"],
            items: [
              { word: "Bu film", after: "izliyorum.", options: ["-i", "-ı", "-yi"], answer: "-i" },
              { word: "Şu çanta", after: "istiyorum.", options: ["-yı", "-ı", "-yi"], answer: "-yı" },
              { word: "Kahve", after: "çok seviyorum.", options: ["-yi", "-i", "-yı"], answer: "-yi" },
              { word: "Yüzme", after: "seviyorum.", options: ["-yi", "-i", "-yü"], answer: "-yi" },
              { word: "Bu şarkı", after: "dinliyorum.", options: ["-yı", "-ı", "-yi"], answer: "-yı" },
              { word: "O kitab", after: "okuyorum.", options: ["-ı", "-i", "-u"], answer: "-ı" },
              { word: "Türkçe", after: "öğreniyorum.", options: ["-yi", "-i", "-yı"], answer: "-yi" },
              { word: "Bu otobüs", after: "bekliyoruz.", options: ["-ü", "-u", "-i"], answer: "-ü" }
            ]
          },
          {
            type: "phrases",
            title: "Sık kullanılan sorular",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "İstek", q: "Bu akşam ne yapmak istiyorsun?", a: "Sinemaya gitmek istiyorum.", en: "What do you want to do this evening? – I want to go to the cinema." },
              { label: "Boş zaman", q: "Boş zamanlarında ne yapıyorsun?", a: "Gitar çalıyorum ve resim yapıyorum.", en: "What do you do in your free time? – I play the guitar and paint." },
              { label: "Sevmek", q: "Satranç oynamayı seviyor musun?", a: "Evet, ama iyi oynamıyorum!", en: "Do you like playing chess? – Yes, but I don't play well!" },
              { label: "Davet", q: "Benimle gelmek istiyor musun?", a: "Tabii, çok isterim!", en: "Do you want to come with me? – Of course, I'd love to!" }
            ]
          }
        ]
      },

      /* ---------------- 19. Ders: Kişisel bilgiler ---------------- */
      {
        title: "Kişisel Bilgiler",
        summary: "Adres · Telefon · E-posta · Form doldurmak",
        intro: "Marie Türkçe kursuna kayıt oluyor. Kursta çalışan Ayşe ona sorular soruyor. Bu derste adres, telefon numarası ve e-posta söylemeyi ve <b>form doldurmayı</b> öğreneceğiz.",
        blocks: [
          {
            type: "dialogue",
            title: "Diyalog: Kursa kayıt",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Hoş geldiniz! Kayıt için birkaç bilgi alabilir miyim?", en: "Welcome! Could I take some information for the registration?" },
              { who: "marie", tr: "Tabii, buyurun.", en: "Of course, go ahead." },
              { who: "ayse", tr: "Adınız ve soyadınız?", en: "Your first name and surname?" },
              { who: "marie", tr: "Marie Dubois.", en: "Marie Dubois." },
              { who: "ayse", tr: "Soyadınızı harf harf söyler misiniz?", en: "Could you spell your surname?" },
              { who: "marie", tr: "D, U, B, O, İ, S.", en: "D-U-B-O-I-S." },
              { who: "ayse", tr: "Teşekkürler. Doğum tarihiniz?", en: "Thank you. Your date of birth?" },
              { who: "marie", tr: "On iki Mart iki bin bir.", en: "The twelfth of March, 2001." },
              { who: "ayse", tr: "Nerede oturuyorsunuz?", en: "Where do you live?" },
              { who: "marie", tr: "Kadıköy'de oturuyorum. Moda Mahallesi, Gül Sokak, numara on iki, daire yedi.", en: "I live in Kadıköy. Moda neighbourhood, Gül Street, number 12, flat 7." },
              { who: "ayse", tr: "Telefon numaranız kaç?", en: "What's your phone number?" },
              { who: "marie", tr: "Sıfır beş yüz otuz iki, dört yüz elli altı, yetmiş sekiz, doksan.", en: "0532 456 78 90." },
              { who: "ayse", tr: "E-posta adresiniz?", en: "Your email address?" },
              { who: "marie", tr: "marie nokta dubois et ornek nokta com.", en: "marie.dubois@ornek.com" },
              { who: "ayse", tr: "Çok teşekkürler. Şurayı imzalar mısınız?", en: "Thank you very much. Could you sign here?" },
              { who: "marie", tr: "Tabii, buyurun.", en: "Of course, here you are." }
            ]
          },
          {
            type: "note",
            title: "Nerede oturuyorsunuz?",
            text: "Günlük konuşmada <b>oturmak</b> hem “to sit” hem de “to live (somewhere)” anlamına gelir: <b>Nerede oturuyorsunuz?</b> = Nerede yaşıyorsunuz? Ayşe'nin sorularındaki <b>-ınız / -iniz</b> ekleri “sizin” demektir (17. ders): ad<b>ınız</b>, telefon numara<b>nız</b>."
          },
          {
            type: "wordGroups",
            title: "Formdaki kelimeler",
            groups: [
              {
                title: "Kişisel bilgiler",
                words: [
                  { tr: "ad", en: "first name" },
                  { tr: "soyadı", en: "surname" },
                  { tr: "doğum tarihi", en: "date of birth" },
                  { tr: "doğum yeri", en: "place of birth" },
                  { tr: "uyruk", desc: "hangi ülkenin vatandaşı", en: "nationality" },
                  { tr: "medeni hâl", desc: "bekâr ya da evli", en: "marital status" },
                  { tr: "adres", en: "address" },
                  { tr: "cep telefonu", en: "mobile phone" },
                  { tr: "e-posta", en: "email" },
                  { tr: "imza", en: "signature" },
                  { tr: "pasaport", en: "passport" },
                  { tr: "kimlik", en: "ID card" }
                ]
              }
            ]
          },
          {
            type: "table",
            title: "Telefon numarası nasıl okunur?",
            intro: "Türkiye'de cep telefonu numaraları <b>0</b> ile başlar ve 11 rakamdır. Rakamlar tek tek değil, gruplar hâlinde okunur.",
            wrap: true,
            head: ["Yazılışı", "Okunuşu"],
            rows: [
              ["<b>0532 456 78 90</b>", "sıfır beş yüz otuz iki · dört yüz elli altı · yetmiş sekiz · doksan"],
              ["<b>0216 345 12 08</b>", "sıfır iki yüz on altı · üç yüz kırk beş · on iki · sıfır sekiz"]
            ]
          },
          {
            type: "table",
            title: "E-posta nasıl okunur?",
            intro: "Örnek: <b>marie.dubois@ornek.com</b> → marie nokta dubois et ornek nokta com. E-posta adreslerinde Türkçe harfler (ç, ğ, ı, ö, ş, ü) kullanılmaz.",
            head: ["İşaret", "Okunuşu"],
            rows: [
              ["@", "et"],
              [".", "nokta"],
              ["_", "alt çizgi"],
              ["-", "tire"]
            ]
          },
          {
            type: "table",
            title: "Türkiye'de adres",
            intro: "Türkçe adreste önce mahalle, sonra cadde ya da sokak, sonra bina, kat ve daire, en son posta kodu, ilçe ve il yazılır. Örnek: <b>Moda Mah. Gül Sk. No: 12 Kat: 3 D: 7, 34710 Kadıköy / İstanbul</b>",
            head: ["Kısaltma", "Açık hâli", "Örnek"],
            rows: [
              ["Mah.", "mahalle", "Moda Mah."],
              ["Cad.", "cadde", "Bahariye Cad."],
              ["Sk.", "sokak", "Gül Sk."],
              ["No:", "numara (bina)", "No: 12"],
              ["Kat:", "kat", "Kat: 3"],
              ["D:", "daire", "D: 7"]
            ]
          },
          {
            type: "form",
            title: "Örnek: Marie'nin kayıt formu",
            heading: "KAYIT FORMU · Türkçe Kursu",
            fields: [
              ["Adı", "Marie", "first name"],
              ["Soyadı", "Dubois", "surname"],
              ["Doğum tarihi", "12.03.2001", "date of birth"],
              ["Doğum yeri", "Lyon", "place of birth"],
              ["Uyruğu", "Fransa", "nationality"],
              ["Mesleği", "öğrenci", "occupation"],
              ["Adresi", "Moda Mah. Gül Sk. No: 12 Kat: 3 D: 7, 34710 Kadıköy / İstanbul", "address"],
              ["Cep telefonu", "0532 456 78 90", "mobile phone"],
              ["E-posta", "marie.dubois@ornek.com", "email"]
            ]
          },
          {
            type: "form",
            title: "Şimdi sen doldur",
            intro: "Formu öğretmeninle birlikte kendi bilgilerinle doldur. Yazdıkların hiçbir yere gönderilmez ve sayfayı kapatınca silinir.",
            heading: "KAYIT FORMU · Türkçe Kursu",
            blank: true,
            fields: [
              ["Adı", "", "first name"],
              ["Soyadı", "", "surname"],
              ["Doğum tarihi", "gg.aa.yyyy", "date of birth"],
              ["Doğum yeri", "", "place of birth"],
              ["Uyruğu", "", "nationality"],
              ["Mesleği", "", "occupation"],
              ["Adresi", "", "address"],
              ["Cep telefonu", "", "mobile phone"],
              ["E-posta", "", "email"]
            ]
          },
          {
            type: "note",
            title: "Harf harf söylemek",
            text: "Adını harf harf söylerken Türkçe harf adlarını kullanırız: <b>a, be, ce, çe, de, e, fe, ge, yumuşak ge, he, ı, i, je, ke, le, me, ne, o, ö, pe, re, se, şe, te, u, ü, ve, ye, ze</b>."
          },
          {
            type: "phrases",
            title: "Resmî sorular",
            ask: "ayse",
            answer: "marie",
            items: [
              { label: "Ad", q: "Adınız ne?", a: "Adım Marie.", en: "What's your name? – My name is Marie." },
              { label: "Soyadı", q: "Soyadınız ne?", a: "Soyadım Dubois.", en: "What's your surname? – My surname is Dubois." },
              { label: "Adres", q: "Nerede oturuyorsunuz?", a: "Kadıköy'de oturuyorum.", en: "Where do you live? – I live in Kadıköy." },
              { label: "Telefon", q: "Telefon numaranız kaç?", a: "0532 456 78 90.", en: "What's your phone number? – 0532 456 78 90." },
              { label: "Doğum tarihi", q: "Doğum tarihiniz ne?", a: "12 Mart 2001.", en: "What's your date of birth? – 12 March 2001." }
            ]
          }
        ]
      },

      /* ---------------- 20. Ders: Geçmiş zaman -dı ---------------- */
      {
        title: "Dün Ne Yaptın?",
        summary: "Geçmiş zaman -dı · Dün, geçen hafta",
        intro: "Pazartesi sabahı. Ayşe, Tom'a hafta sonunu soruyor. Bu derste geçmişte olan şeyleri anlatmayı öğreneceğiz: <b>Dün sinemaya gittim.</b>",
        blocks: [
          {
            type: "table",
            title: "Geçmiş zaman: kök + -dı + kişi eki",
            intro: "Fiil köküne <b>-dı / -di / -du / -dü</b> gelir. Kök <b>ç, f, h, k, p, s, ş, t</b> ile bitiyorsa <b>-tı / -ti / -tu / -tü</b> olur (Fıstıkçı Şahap!).",
            head: ["Kişi", "gelmek", "yapmak", "okumak", "görmek"],
            rows: [
              ["ben", "gel<b>dim</b>", "yap<b>tım</b>", "oku<b>dum</b>", "gör<b>düm</b>"],
              ["sen", "gel<b>din</b>", "yap<b>tın</b>", "oku<b>dun</b>", "gör<b>dün</b>"],
              ["o", "gel<b>di</b>", "yap<b>tı</b>", "oku<b>du</b>", "gör<b>dü</b>"],
              ["biz", "gel<b>dik</b>", "yap<b>tık</b>", "oku<b>duk</b>", "gör<b>dük</b>"],
              ["siz", "gel<b>diniz</b>", "yap<b>tınız</b>", "oku<b>dunuz</b>", "gör<b>dünüz</b>"],
              ["onlar", "gel<b>diler</b>", "yap<b>tılar</b>", "oku<b>dular</b>", "gör<b>düler</b>"]
            ]
          },
          {
            type: "note",
            title: "Dikkat: kişi ekleri farklı",
            text: "Geçmiş zamanda kişi ekleri <b>-m, -n, —, -k, -nız, -lar</b> olur: geldi<b>m</b>, geldi<b>n</b>, geldi, geldi<b>k</b>, geldi<b>niz</b>, geldi<b>ler</b>. Şimdiki zamandaki -um, -sun, -uz ile karıştırma!"
          },
          {
            type: "verbs",
            title: "Yeni fiiller",
            intro: "Her kartın altında fiilin “ben” ile geçmiş zamanı var.",
            items: [
              { stem: "gez", mak: "mek", en: "to travel / to wander", prog: ["gez", "dim"] },
              { stem: "dolaş", mak: "mak", en: "to stroll around", prog: ["dolaş", "tım"] },
              { stem: "bin", mak: "mek", en: "to get on (a vehicle)", prog: ["bin", "dim"] },
              { stem: "ziyaret et", mak: "mek", en: "to visit", prog: ["ziyaret et", "tim"] },
              { stem: "dinlen", mak: "mek", en: "to rest", prog: ["dinlen", "dim"] },
              { stem: "uyan", mak: "mak", en: "to wake up", prog: ["uyan", "dım"] },
              { stem: "unut", mak: "mak", en: "to forget", prog: ["unut", "tum"] },
              { stem: "kaybet", mak: "mek", en: "to lose", prog: ["kaybet", "tim"] },
              { stem: "bul", mak: "mak", en: "to find", prog: ["bul", "dum"] },
              { stem: "kazan", mak: "mak", en: "to win / to earn", prog: ["kazan", "dım"] },
              { stem: "taşın", mak: "mak", en: "to move (house)", prog: ["taşın", "dım"] },
              { stem: "doğ", mak: "mak", en: "to be born", prog: ["doğ", "dum"] }
            ]
          },
          {
            type: "diary",
            title: "Tom'un hafta sonu",
            items: [
              { icon: "city:vapur", bg: "#f0f9ff", when: "Cumartesi sabah", tr: "Vapura bindim ve Kadıköy'e gittim.", en: "I took the ferry and went to Kadıköy." },
              { icon: "cafe:simit", bg: "#fffbeb", when: "Cumartesi sabah", tr: "Vapurda simit yedim ve çay içtim.", en: "I ate a simit and drank tea on the ferry." },
              { icon: "hobby:fotograf", bg: "#f8fafc", when: "Cumartesi öğleden sonra", tr: "Çarşıda dolaştım ve fotoğraf çektim.", en: "I strolled around the market and took photos." },
              { icon: "hobby:balik", bg: "#f0f9ff", when: "Cumartesi akşam", tr: "Bir restoranda balık yedim.", en: "I ate fish in a restaurant." },
              { icon: "home:yatak", bg: "#f5f3ff", when: "Pazar sabah", tr: "Geç uyandım. Çok yorgundum.", en: "I woke up late. I was very tired." },
              { icon: "home:televizyon", bg: "#f0f9ff", when: "Pazar akşam", tr: "Evde dinlendim ve dizi izledim.", en: "I rested at home and watched a series." }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Pazartesi sabahı",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Günaydın Tom! Hafta sonu ne yaptın?", en: "Good morning Tom! What did you do at the weekend?" },
              { who: "tom", tr: "Cumartesi vapura bindim ve Kadıköy'e gittim.", en: "On Saturday I took the ferry and went to Kadıköy." },
              { who: "ayse", tr: "Ne güzel! Orada ne yaptın?", en: "How nice! What did you do there?" },
              { who: "tom", tr: "Çarşıda dolaştım, fotoğraf çektim ve balık yedim.", en: "I strolled around the market, took photos and ate fish." },
              { who: "ayse", tr: "Pazar günü ne yaptın?", en: "What did you do on Sunday?" },
              { who: "tom", tr: "Hiçbir şey yapmadım. Evde dinlendim. Sen ne yaptın?", en: "I didn't do anything. I rested at home. What did you do?" },
              { who: "ayse", tr: "Cumartesi annemi ziyaret ettim. Pazar günü arkadaşlarımla sinemaya gittik.", en: "On Saturday I visited my mother. On Sunday I went to the cinema with my friends." },
              { who: "tom", tr: "Hangi filmi izlediniz?", en: "Which film did you watch?" },
              { who: "ayse", tr: "Bir Türk komedisi. Çok güldük!", en: "A Turkish comedy. We laughed a lot!" },
              { who: "tom", tr: "Güzel miydi?", en: "Was it good?" },
              { who: "ayse", tr: "Evet, çok güzeldi!", en: "Yes, it was very good!" }
            ]
          },
          {
            type: "table",
            title: "Olumsuz ve soru",
            intro: "Olumsuzda kök ile ek arasına <b>-ma / -me</b> gelir: gel<b>me</b>dim. Soruda <b>mi</b> ayrı yazılır ve kişi eki fiilde kalır: Geldi<b>n</b> mi?",
            head: ["Kişi", "Olumsuz", "Soru"],
            rows: [
              ["ben", "gel<b>medim</b>", "Geldim <b>mi</b>?"],
              ["sen", "gel<b>medin</b>", "Geldin <b>mi</b>?"],
              ["o", "gel<b>medi</b>", "Geldi <b>mi</b>?"],
              ["biz", "gel<b>medik</b>", "Geldik <b>mi</b>?"],
              ["siz", "gel<b>mediniz</b>", "Geldiniz <b>mi</b>?"],
              ["onlar", "gel<b>mediler</b>", "Geldiler <b>mi</b>?"]
            ]
          },
          {
            type: "table",
            title: "İsimlerle: evdeydim, yorgundum",
            intro: "İsim ve sıfatlarla da geçmiş zaman kullanırız: hasta<b>ydım</b>, yorgun<b>dum</b>, güzel<b>di</b>. Ünlüden sonra araya <b>y</b> girer.",
            head: ["Bugün", "Dün"],
            rows: [
              ["Evdeyim.", "Evde<b>ydim</b>."],
              ["Hastayım.", "Hasta<b>ydım</b>."],
              ["Yorgunum.", "Yorgun<b>dum</b>."],
              ["Hava güzel.", "Hava güzel<b>di</b>."],
              ["Film çok komik.", "Film çok komik<b>ti</b>."]
            ]
          },
          {
            type: "wordGroups",
            title: "Geçmişi anlatan kelimeler",
            groups: [
              {
                title: "Ne zaman?",
                words: [
                  { tr: "dün", en: "yesterday" },
                  { tr: "dün akşam", en: "yesterday evening / last night" },
                  { tr: "önceki gün", en: "the day before yesterday" },
                  { tr: "geçen hafta", en: "last week" },
                  { tr: "geçen ay", en: "last month" },
                  { tr: "geçen yıl", en: "last year" },
                  { tr: "iki gün önce", en: "two days ago" },
                  { tr: "2020'de", desc: "iki bin yirmide", en: "in 2020" }
                ]
              }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma: Dün ne oldu? (o)",
            intro: "Fiil köküne doğru eki seç. Fıstıkçı Şahap harflerini unutma!",
            options: ["-dı", "-di", "-tı"],
            items: [
              { word: "gel", options: ["-di", "-dı", "-ti"], answer: "-di" },
              { word: "yap", options: ["-dı", "-tı", "-ti"], answer: "-tı" },
              { word: "oku", options: ["-du", "-tu", "-dı"], answer: "-du" },
              { word: "gör", options: ["-dü", "-tü", "-di"], answer: "-dü" },
              { word: "iç", options: ["-di", "-ti", "-tı"], answer: "-ti" },
              { word: "konuş", options: ["-du", "-tu", "-tı"], answer: "-tu" },
              { word: "al", options: ["-dı", "-tı", "-di"], answer: "-dı" },
              { word: "dinle", options: ["-di", "-ti", "-dı"], answer: "-di" },
              { word: "bul", options: ["-du", "-tu", "-dü"], answer: "-du" },
              { word: "gül", options: ["-dü", "-tü", "-du"], answer: "-dü" }
            ]
          },
          {
            type: "phrases",
            title: "Sık kullanılan sorular",
            ask: "ayse",
            answer: "tom",
            items: [
              { label: "Dün", q: "Dün ne yaptın?", a: "Evde ders çalıştım.", en: "What did you do yesterday? – I studied at home." },
              { label: "Tatil", q: "Geçen yaz nereye gittin?", a: "Antalya'ya gittim. Çok güzeldi!", en: "Where did you go last summer? – I went to Antalya. It was lovely!" },
              { label: "Evet / hayır", q: "Kahvaltı yaptın mı?", a: "Hayır, yapmadım. Çok açım!", en: "Did you have breakfast? – No, I didn't. I'm very hungry!" },
              { label: "Doğum", q: "Nerede doğdun?", a: "Londra'da doğdum.", en: "Where were you born? – I was born in London." }
            ]
          }
        ]
      },

      /* ---------------- 21. Ders: A1 Tekrar ---------------- */
      {
        title: "A1 Tekrar",
        summary: "Bütün A1 konularını tekrar et ve kendini dene",
        intro: "Tebrikler, A1'in sonuna geldin! Bu derste önce öğrendiklerimize kısaca bakalım, sonra dört küçük testle kendini dene. Takıldığın bir konu olursa ilgili derse tıklayıp tekrar edebilirsin.",
        blocks: [
          { type: "lessonSummary", title: "A1'de neler öğrendik?", level: "a1" },
          {
            type: "mcq",
            title: "Test 1: Kelimeler",
            items: [
              { q: "Annenin annesine ne deriz?", options: ["babaanne", "anneanne", "teyze"], answer: "anneanne" },
              { q: "Hangisi bir kış ayı?", options: ["mayıs", "temmuz", "ocak"], answer: "ocak" },
              { q: "Hangisi bir içecek?", options: ["ayran", "simit", "börek"], answer: "ayran" },
              { q: "Hangisi bir ulaşım aracı?", options: ["eczane", "vapur", "köprü"], answer: "vapur" },
              { q: "Haftanın ilk günü hangisi?", options: ["pazar", "cuma", "pazartesi"], answer: "pazartesi" },
              { q: "Hava çok soğuk. Ne giyiyorsun?", options: ["mont", "şort", "tişört"], answer: "mont" },
              { q: "Mutfakta ne var?", options: ["yatak", "buzdolabı", "ayna"], answer: "buzdolabı" },
              { q: "Hastayız. Nereye gidiyoruz?", options: ["kütüphaneye", "müzeye", "hastaneye"], answer: "hastaneye" },
              { q: "Japonya'da hangi dili konuşuyorlar?", options: ["Japonyaca", "Japonca", "Japonça"], answer: "Japonca" },
              { q: "Babanın erkek kardeşine ne deriz?", options: ["dayı", "amca", "enişte"], answer: "amca" },
              { q: "Hangisi bir hobi?", options: ["imza", "daire", "satranç oynamak"], answer: "satranç oynamak" }
            ]
          },
          {
            type: "mcq",
            title: "Test 2: Sayılar, saat ve fiyat",
            items: [
              { q: "47", options: ["yetmiş dört", "kırk yedi", "dört yedi"], answer: "kırk yedi" },
              { q: "1.000", options: ["bin", "bir bin", "yüz"], answer: "bin" },
              { q: "Saat 08.15", options: ["on beş sekiz", "sekiz elli bir", "sekiz on beş"], answer: "sekiz on beş" },
              { q: "Saat 14.30", options: ["on dört otuz", "dört otuz", "on dört üç"], answer: "on dört otuz" },
              { q: "250 TL", options: ["iki elli lira", "iki yüz elli lira", "yirmi beş lira"], answer: "iki yüz elli lira" },
              { q: "1.000.000", options: ["bin bin", "yüz bin", "bir milyon"], answer: "bir milyon" },
              { q: "3. kat", options: ["üç kat", "üçüncü kat", "üçinci kat"], answer: "üçüncü kat" },
              { q: "ayse@ornek.com: “@” nasıl okunur?", options: ["et", "nokta", "tire"], answer: "et" }
            ]
          },
          {
            type: "mcq",
            title: "Test 3: Dilbilgisi",
            intro: "Boşluğa (___) ne gelir?",
            items: [
              { q: "Ben öğretmen___.", options: ["-sin", "-im", "-iz"], answer: "-im" },
              { q: "Siz doktor ___?", options: ["misiniz", "mısınız", "musunuz"], answer: "musunuz" },
              { q: "kitap → çok kitap?", options: ["kitaplar", "kitapler", "kitaplır"], answer: "kitaplar" },
              { q: "Biz şimdi yemek ___.", options: ["yeyoruz", "yiyoruz", "yiyorum"], answer: "yiyoruz" },
              { q: "Ankara___ gidiyorum.", options: ["-da", "-dan", "-ya"], answer: "-ya" },
              { q: "Bir kedi___ var.", options: ["-m", "-im", "-ım"], answer: "-m" },
              { q: "Mutfak___ bir masa var.", options: ["-da", "-ta", "-te"], answer: "-ta" },
              { q: "Çocuklar parkta ___.", options: ["oynuyoruz", "oynuyorsun", "oynuyorlar"], answer: "oynuyorlar" },
              { q: "İşe otobüs___ gidiyorum.", options: ["-le", "-la", "-yle"], answer: "-le" },
              { q: "Ben kahve ___. (olumsuz)", options: ["içmeyorum", "içmiyorum", "içmıyorum"], answer: "içmiyorum" },
              { q: "Tom___ arabası", options: ["'in", "'un", "'nin"], answer: "'un" },
              { q: "Bu kitab___ okuyorum.", options: ["-ı", "-a", "-da"], answer: "-ı" },
              { q: "Yüzme___ çok seviyorum.", options: ["-ye", "-de", "-yi"], answer: "-yi" },
              { q: "Türkçe öğrenmek ___.", options: ["istiyorum", "istiyor musun", "istemek"], answer: "istiyorum" },
              { q: "Dün sinemaya ___. (ben)", options: ["gidiyorum", "gittim", "gitti"], answer: "gittim" },
              { q: "Geçen hafta çok hasta___. (ben)", options: ["-yım", "-ydım", "-dım"], answer: "-ydım" }
            ]
          },
          {
            type: "mcq",
            title: "Test 4: Ne dersin?",
            intro: "Bu durumda ne söylersin?",
            items: [
              { q: "Arkadaşın hasta.", options: ["Afiyet olsun!", "Geçmiş olsun!", "Kolay gelsin!"], answer: "Geçmiş olsun!" },
              { q: "Arkadaşın yemek yiyor.", options: ["Afiyet olsun!", "Geçmiş olsun!", "Hoş bulduk!"], answer: "Afiyet olsun!" },
              { q: "Biri evine geliyor.", options: ["Hoş bulduk!", "Güle güle!", "Hoş geldin!"], answer: "Hoş geldin!" },
              { q: "Biri sana “Hoş geldin!” diyor.", options: ["Hoş geldin!", "Hoş bulduk!", "Rica ederim!"], answer: "Hoş bulduk!" },
              { q: "Çalışan birini görüyorsun.", options: ["Çok yaşa!", "Afiyet olsun!", "Kolay gelsin!"], answer: "Kolay gelsin!" },
              { q: "Biri sana “Teşekkür ederim” diyor.", options: ["Rica ederim!", "Teşekkür ederim!", "Geçmiş olsun!"], answer: "Rica ederim!" },
              { q: "Arkadaşın hapşırıyor.", options: ["Kolay gelsin!", "Çok yaşa!", "Hoş geldin!"], answer: "Çok yaşa!" },
              { q: "Öğretmenin çok hızlı konuşuyor.", options: ["Afiyet olsun!", "Daha yavaş, lütfen.", "Hoş bulduk!"], answer: "Daha yavaş, lütfen." }
            ]
          },
          {
            type: "note",
            title: "Yeni bir kalıp: Çok yaşa!",
            text: "Biri hapşırınca <b>“Çok yaşa!”</b> deriz. Hapşıran kişi de <b>“Sen de gör!”</b> diye cevap verir."
          },
          {
            type: "note",
            title: "Tebrikler!",
            text: "A1 seviyesini bitirdin! Artık kendini ve aileni tanıtabilir, hangi dilleri konuştuğunu söyleyebilir, alışveriş yapabilir, kafede sipariş verebilir, yol sorabilir, saati söyleyebilir, gününü ve hobilerini anlatabilir, form doldurabilir, doktora derdini anlatabilir ve dün ne yaptığını söyleyebilirsin. Sıradaki seviye: <b>A2</b>."
          }
        ]
      }
    ]
  };
})();
