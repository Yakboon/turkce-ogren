/* A2 – Temel seviye dersleri */
window.COURSE = window.COURSE || {};

(function () {
  window.COURSE.a2 = {
    lessons: [
      /* ---------------- 1. Ders: Geniş zaman (olumlu) ---------------- */
      {
        title: "Her Sabah Ne Yaparsın?",
        summary: "Geniş zaman -r / -ar / -ır · Alışkanlıklar · Ne sıklıkla?",
        intro: "Tom bir sabah insanı, Marie ise bir gece kuşu. Bu derste her gün, her zaman ya da genellikle yaptığımız şeyleri anlatmayı öğreneceğiz: <b>Her sabah kahve içerim.</b> Bu zamanın adı <b>geniş zaman</b>.",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "marie",
            leftText: "Ben sabah insanıyım!",
            rightText: "Ben gece kuşuyum!",
            caption: "Tom ve Marie kafede alışkanlıklarını konuşuyor.",
            setting: "cafe"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Önce kelimeleri öğrenelim. Bütün örnek cümleler geniş zamanla yazıldı.",
            items: [
              { tr: "alışkanlık", kind: "isim", en: "habit", ex: "Kötü bir alışkanlığım var: Gece çok geç yatarım.", exEn: "I have a bad habit: I go to bed very late." },
              { tr: "sabah insanı", kind: "isim", en: "morning person", ex: "Tom sabah insanı. Her gün erken kalkar.", exEn: "Tom is a morning person. He gets up early every day." },
              { tr: "gece kuşu", kind: "isim", en: "night owl", ex: "Marie gece kuşu. Genellikle gece ikide yatar.", exEn: "Marie is a night owl. She usually goes to bed at two a.m." },
              { tr: "çalar saat", kind: "isim", en: "alarm clock", ex: "Çalar saatim her sabah yedide çalar.", exEn: "My alarm clock rings at seven every morning." },
              { tr: "ertelemek", kind: "fiil", en: "to put off / to snooze", ex: "Marie çalar saati her zaman erteler.", exEn: "Marie always snoozes the alarm." },
              { tr: "kaçırmak", kind: "fiil", en: "to miss (a bus, a train…)", ex: "Marie otobüsü sık sık kaçırır.", exEn: "Marie often misses the bus." },
              { tr: "esnemek", kind: "fiil", en: "to yawn", ex: "Sabahları derste çok esnerim.", exEn: "In the mornings I yawn a lot in class." },
              { tr: "dinç", kind: "sıfat", en: "fresh, full of energy", ex: "Tom sabahları hep dinç.", exEn: "Tom is always full of energy in the mornings." },
              { tr: "uykucu", kind: "sıfat", en: "sleepy-head, loves sleeping", ex: "Kedim çok uykucu. Bütün gün uyur.", exEn: "My cat is a real sleepy-head. It sleeps all day." },
              { tr: "düzenli", kind: "sıfat", en: "regular, orderly", ex: "Dedem çok düzenli bir insan. Her gün aynı saatte yatar.", exEn: "My grandpa is a very orderly person. He goes to bed at the same time every day." }
            ]
          },
          {
            type: "note",
            title: "Geniş zamanı ne zaman kullanırız?",
            text: "<b>1. Alışkanlıklar</b>, yani düzenli yaptığımız şeyler: Her sabah kahve iç<b>erim</b>. Hafta sonu geç kalk<b>arım</b>.<br><b>2. Genel doğrular</b>, yani her zaman böyle olan şeyler: Kediler balık sev<b>er</b>. Su 100 derecede kayn<b>ar</b>.<br><b>3. Bir kişinin özellikleri</b>, yani ne yapabildiği ya da nasıl biri olduğu: Ayşe üç dil konuş<b>ur</b>. Tom çok güzel gitar çal<b>ar</b>."
          },
          {
            type: "table",
            title: "Şimdiki zaman mı, geniş zaman mı?",
            intro: "<b>-iyor</b> şu anda olanı anlatır. <b>Geniş zaman</b> her zaman, genellikle olanı anlatır.",
            head: ["Şimdiki zaman: şu an", "Geniş zaman: her zaman"],
            rows: [
              ["Şu an kahve iç<b>iyorum</b>.", "Her sabah kahve iç<b>erim</b>."],
              ["Tom şimdi kitap oku<b>yor</b>.", "Tom her akşam kitap oku<b>r</b>."],
              ["Bugün evde çalış<b>ıyorum</b>.", "Genellikle ofiste çalış<b>ırım</b>."],
              ["Bak, yağmur yağ<b>ıyor</b>!", "Londra'da çok yağmur yağ<b>ar</b>."]
            ]
          },
          {
            type: "note",
            title: "Günlük konuşmada",
            text: "Türkler alışkanlıkları anlatırken <b>-iyor</b> da çok kullanır: “Her sabah kahve içiyorum.” Bu da doğru! Geniş zaman biraz daha genel bir anlam verir ve kişinin özelliklerini, genel doğruları anlatırken mutlaka geniş zaman kullanırız: “Ayşe üç dil konuşur.”"
          },
          {
            type: "table",
            title: "Ek nasıl seçilir? Üç kural",
            intro: "Önce fiilin kökünü bul: oku<s>mak</s> → <b>oku</b>, yaz<s>mak</s> → <b>yaz</b>. Sonra kökün sonuna ve hece sayısına bak.",
            wrap: true,
            head: ["Fiilin kökü", "Ek", "Örnekler"],
            rows: [
              ["<b>1.</b> Ünlüyle biter", "<b>-r</b>", "oku<b>r</b>, uyu<b>r</b>, bekle<b>r</b>, anla<b>r</b>, söyle<b>r</b>, ye<b>r</b>"],
              ["<b>2.</b> Tek hecelidir ve ünsüzle biter", "<b>-ar / -er</b>", "yaz<b>ar</b>, yap<b>ar</b>, bak<b>ar</b>, iç<b>er</b>, sev<b>er</b>, giy<b>er</b>"],
              ["<b>3.</b> İki ya da daha çok hecelidir ve ünsüzle biter", "<b>-ır / -ir / -ur / -ür</b>", "çalış<b>ır</b>, öğren<b>ir</b>, otur<b>ur</b>, düşün<b>ür</b>, getir<b>ir</b>"]
            ]
          },
          {
            type: "note",
            title: "Ezberleyelim: 13 özel fiil",
            text: "Bu fiiller tek hecelidir ama <b>-ar / -er</b> değil, <b>-ır / -ir / -ur / -ür</b> alır:<br>al<b>ır</b>, bil<b>ir</b>, bul<b>ur</b>, dur<b>ur</b>, gel<b>ir</b>, gör<b>ür</b>, kal<b>ır</b>, ol<b>ur</b>, öl<b>ür</b>, san<b>ır</b>, var<b>ır</b>, ver<b>ir</b>, vur<b>ur</b>.<br>En çok kullandıklarımız: <b>al, bil, bul, gel, gör, kal, ol, ver</b>."
          },
          {
            type: "note",
            title: "Küçük bir değişiklik: t → d",
            text: "Bazı fiillerde kökün sonundaki <b>t</b>, <b>d</b> olur: git → gi<b>d</b>er, et → e<b>d</b>er (yardım eder, ziyaret eder), tat → ta<b>d</b>ar. Bunu şimdiki zamandan da hatırlıyoruz: gi<b>d</b>iyorum."
          },
          {
            type: "table",
            title: "Geniş zaman: kök + ek + kişi eki",
            intro: "Kişi ekleri şimdiki zamandakiyle aynı: <b>-ım, -sın, —, -ız, -sınız, -lar</b>. Ünlü uyumuna göre değişir.",
            head: ["Kişi", "okumak", "yazmak", "gelmek", "çalışmak"],
            rows: [
              ["ben", "oku<b>rum</b>", "yaz<b>arım</b>", "gel<b>irim</b>", "çalış<b>ırım</b>"],
              ["sen", "oku<b>rsun</b>", "yaz<b>arsın</b>", "gel<b>irsin</b>", "çalış<b>ırsın</b>"],
              ["o", "oku<b>r</b>", "yaz<b>ar</b>", "gel<b>ir</b>", "çalış<b>ır</b>"],
              ["biz", "oku<b>ruz</b>", "yaz<b>arız</b>", "gel<b>iriz</b>", "çalış<b>ırız</b>"],
              ["siz", "oku<b>rsunuz</b>", "yaz<b>arsınız</b>", "gel<b>irsiniz</b>", "çalış<b>ırsınız</b>"],
              ["onlar", "oku<b>rlar</b>", "yaz<b>arlar</b>", "gel<b>irler</b>", "çalış<b>ırlar</b>"]
            ]
          },
          {
            type: "scale",
            title: "Ne sıklıkla?",
            intro: "Geniş zamanla bu kelimeleri çok kullanırız. Çubuk ne kadar uzunsa o kadar sık.",
            items: [
              { tr: "her zaman / hep", en: "always", pct: 100, ex: "Tom her zaman erken kalkar." },
              { tr: "genellikle", en: "usually", pct: 80, ex: "Genellikle evde kahvaltı yaparım." },
              { tr: "sık sık", en: "often", pct: 60, ex: "Sık sık sinemaya gideriz." },
              { tr: "bazen", en: "sometimes", pct: 40, ex: "Bazen dışarıda yemek yeriz." },
              { tr: "nadiren", en: "rarely", pct: 15, ex: "Nadiren televizyon izlerim." },
              { tr: "hiçbir zaman / asla", en: "never", pct: 0, ex: "Marie asla erken kalk<b>maz</b>." }
            ]
          },
          {
            type: "note",
            title: "Dikkat: hiçbir zaman, asla",
            text: "<b>Hiçbir zaman</b> ve <b>asla</b> ile fiil her zaman olumsuz olur: Marie asla erken kalk<b>maz</b>. Olumsuz geniş zamanı bir sonraki derste ayrıntılı öğreneceğiz."
          },
          {
            type: "wordGroups",
            title: "Kaç kez?",
            groups: [
              {
                title: "Sayıyla söyleyelim",
                words: [
                  { tr: "günde üç kez", en: "three times a day" },
                  { tr: "haftada iki kez", en: "twice a week" },
                  { tr: "ayda bir", en: "once a month" },
                  { tr: "yılda bir", en: "once a year" },
                  { tr: "her gün", en: "every day" },
                  { tr: "sabahları / akşamları", desc: "her sabah / her akşam", en: "in the mornings / in the evenings" }
                ]
              }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Sabah insanı mısın?",
            left: "tom",
            lines: [
              { who: "marie", tr: "Günaydın Tom! Sen hep bu kadar dinç misin?", en: "Good morning Tom! Are you always this full of energy?" },
              { who: "tom", tr: "Evet, ben bir sabah insanıyım. Her sabah altıda kalkarım.", en: "Yes, I'm a morning person. I get up at six every morning." },
              { who: "marie", tr: "Altıda mı? Çok erken! Çalar saatin var mı?", en: "At six? That's very early! Do you have an alarm clock?" },
              { who: "tom", tr: "Var ama genellikle kendim uyanırım.", en: "I do, but I usually wake up by myself." },
              { who: "marie", tr: "Peki, sabahları ne yaparsın?", en: "So what do you do in the mornings?" },
              { who: "tom", tr: "Önce bir bardak su içerim, sonra parkta yürürüm. Kahvaltıyı evde yaparım ve sekizde işe giderim.", en: "First I drink a glass of water, then I walk in the park. I have breakfast at home and go to work at eight." },
              { who: "marie", tr: "Vay! Ben tam tersiyim, bir gece kuşuyum. Genellikle gece ikide yatarım.", en: "Wow! I'm the exact opposite, I'm a night owl. I usually go to bed at two a.m." },
              { who: "tom", tr: "O kadar geç saatte ne yaparsın?", en: "What do you do so late?" },
              { who: "marie", tr: "Kitap okurum, dizi izlerim, bazen resim yaparım. Gece her yer çok sessiz, bunu çok severim.", en: "I read books, watch series, sometimes I paint. At night everywhere is very quiet, I love that." },
              { who: "tom", tr: "Peki sabah nasıl uyanırsın?", en: "Then how do you wake up in the morning?" },
              { who: "marie", tr: "Zor! Çalar saatim yedide çalar ama ben hep ertelerim. Sonra da otobüsü kaçırırım.", en: "With difficulty! My alarm rings at seven but I always snooze it. Then I miss the bus." },
              { who: "tom", tr: "Sen çok uykucusun!", en: "You're such a sleepy-head!" },
              { who: "marie", tr: "Evet, öyle. Derste de sık sık esnerim. Öğretmenim bunu hiç sevmez!", en: "Yes, I am. I often yawn in class too. My teacher doesn't like that at all!" },
              { who: "tom", tr: "O zaman cumartesi benimle parka gel! Sabah yürüyüşü çok iyi bir alışkanlık.", en: "Then come to the park with me on Saturday! A morning walk is a very good habit." },
              { who: "marie", tr: "Belki… Ama saat altıda değil!", en: "Maybe… But not at six!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Dedemin alışkanlıkları",
            intro: "Ayşe dedesini anlatıyor. Metni oku, sonra soruları cevapla.",
            paragraphs: [
              { tr: "Dedemin adı Hasan. Yetmiş beş yaşında ve İzmir'de yaşıyor. Dedem çok düzenli bir insan. Her sabah saat beşte kalkar ve önce pencereyi açar. Kahvaltıda her zaman peynir, zeytin ve domates yer, iki bardak çay içer.", en: "My grandpa's name is Hasan. He is seventy-five and lives in İzmir. My grandpa is a very orderly person. Every morning he gets up at five and first opens the window. At breakfast he always eats cheese, olives and tomatoes and drinks two glasses of tea." },
              { tr: "Sonra gazetesini alır ve parka gider. Parkta arkadaşlarıyla tavla oynar. Dedem tavlada çok iyi, genellikle o kazanır! Öğle yemeğini evde yer ve öğleden sonra biraz uyur.", en: "Then he buys his newspaper and goes to the park. In the park he plays backgammon with his friends. My grandpa is very good at backgammon, he usually wins! He has lunch at home and sleeps a little in the afternoon." },
              { tr: "Akşamları televizyonda haberleri izler. Dedem nadiren cep telefonu kullanır ama bana ayda bir mektup yazar. Her akşam saat dokuzda yatar. Ben bir gece kuşuyum, bunu hiç anlamaz!", en: "In the evenings he watches the news on TV. My grandpa rarely uses a mobile phone, but he writes me a letter once a month. He goes to bed at nine every evening. I'm a night owl, he doesn't understand that at all!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Dede her sabah saat kaçta kalkar?", options: ["beşte", "altıda", "dokuzda"], answer: "beşte" },
              { q: "Kahvaltıda ne içer?", options: ["kahve", "çay", "süt"], answer: "çay" },
              { q: "Parkta ne yapar?", options: ["tavla oynar", "kitap okur", "koşar"], answer: "tavla oynar" },
              { q: "Ayşe'ye ne sıklıkla mektup yazar?", options: ["her gün", "haftada bir", "ayda bir"], answer: "ayda bir" },
              { q: "Akşamları ne izler?", options: ["film", "maç", "haberleri"], answer: "haberleri" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru eki seç (o)",
            intro: "Üç kuralı ve 13 özel fiili hatırla!",
            options: ["-r", "-ar", "-ır"],
            items: [
              { word: "oku", options: ["-r", "-ur", "-ar"], answer: "-r" },
              { word: "yaz", options: ["-ar", "-ır", "-r"], answer: "-ar" },
              { word: "gel", options: ["-er", "-ir", "-r"], answer: "-ir" },
              { word: "çalış", options: ["-ar", "-ır", "-r"], answer: "-ır" },
              { word: "iç", options: ["-er", "-ir", "-ür"], answer: "-er" },
              { word: "otur", options: ["-ar", "-ur", "-ır"], answer: "-ur" },
              { word: "bil", options: ["-er", "-ir", "-r"], answer: "-ir" },
              { word: "bekle", options: ["-r", "-er", "-ir"], answer: "-r" },
              { word: "sev", options: ["-er", "-ir", "-ar"], answer: "-er" },
              { word: "düşün", options: ["-ür", "-er", "-ün"], answer: "-ür" },
              { word: "al", options: ["-ar", "-ır", "-r"], answer: "-ır" },
              { word: "yap", options: ["-ar", "-ır", "-ur"], answer: "-ar" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Ben her sabah kahve ___.", options: ["içirim", "içerim", "içarım"], answer: "içerim" },
              { q: "Biz hafta sonu geç ___.", options: ["kalkarız", "kalkırız", "kalkeriz"], answer: "kalkarız" },
              { q: "Ayşe üç dil ___.", options: ["konuşar", "konuşer", "konuşur"], answer: "konuşur" },
              { q: "Siz nerede ___?", options: ["çalışırsınız", "çalışarsınız", "çalışursunuz"], answer: "çalışırsınız" },
              { q: "Onlar her yaz Bodrum'a ___.", options: ["gitirler", "giderler", "gitarlar"], answer: "giderler" },
              { q: "Sen çok güzel şarkı ___.", options: ["söylersin", "söyleyersin", "söylirsin"], answer: "söylersin" },
              { q: "Dedem her gün gazete ___.", options: ["alar", "alır", "alur"], answer: "alır" },
              { q: "Kediler balık ___.", options: ["sevir", "sever", "savar"], answer: "sever" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Senin alışkanlıkların",
            intro: "Öğretmenin soruyor, sen geniş zamanla cevap veriyorsun. Örnek cevaplar sadece yardım için; kendi cevabını söyle!",
            items: [
              { q: "Sabahları saat kaçta kalkarsın?", sample: "Genellikle yedide kalkarım.", en: "What time do you get up in the mornings?" },
              { q: "Sabah insanı mısın, gece kuşu musun?", sample: "Ben gece kuşuyum. Gece geç yatarım.", en: "Are you a morning person or a night owl?" },
              { q: "Kahvaltıda ne yersin, ne içersin?", sample: "Ekmek, peynir ve yumurta yerim, çay içerim.", en: "What do you eat and drink for breakfast?" },
              { q: "Çalar saatini erteler misin?", sample: "Evet, bazen iki kez ertelerim.", en: "Do you snooze your alarm?" },
              { q: "Hafta sonları ne yaparsın?", sample: "Genellikle arkadaşlarımla buluşurum.", en: "What do you do at weekends?" },
              { q: "Ne sıklıkla sinemaya gidersin?", sample: "Ayda bir sinemaya giderim.", en: "How often do you go to the cinema?" },
              { q: "Ailende kim çok uykucu?", sample: "Kardeşim. Hafta sonu öğlene kadar uyur.", en: "Who in your family is a real sleepy-head?" },
              { q: "İyi ya da kötü bir alışkanlığın var mı?", sample: "Evet, her gün yürürüm. Ama çok kahve içerim.", en: "Do you have a good or bad habit?" },
              { q: "Senin ülkende insanlar akşam yemeğini saat kaçta yer?", sample: "Genellikle saat yedide yeriz.", en: "What time do people eat dinner in your country?" },
              { q: "Hangi dilleri konuşursun?", sample: "İngilizce ve biraz Türkçe konuşurum.", en: "Which languages do you speak?" }
            ]
          }
        ]
      },

      /* ---------------- 2. Ders: Geniş zaman (olumsuz ve soru) ---------------- */
      {
        title: "Ev Arkadaşı Arıyorum",
        summary: "Geniş zaman olumsuz -maz · Soru: içer misin? · Kibar rica",
        intro: "Ayşe'nin ev arkadaşı başka bir şehre taşındı ve evde bir oda boş. Marie de yeni bir ev arıyor. Bu derste geniş zamanın olumsuzunu ve sorusunu öğreneceğiz: <b>Sigara içer misin? – Hayır, içmem.</b> Ayrıca kibarca rica etmeyi öğreneceğiz: <b>Pencereyi açar mısınız?</b>",
        blocks: [
          {
            type: "scene",
            left: "ayse",
            right: "marie",
            leftText: "Sigara içer misin?",
            rightText: "Hayır, içmem.",
            caption: "Ayşe, Marie'ye ev arkadaşı olmadan önce sorular soruyor.",
            setting: "cafe"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            items: [
              { tr: "ev arkadaşı", kind: "isim", en: "flatmate, housemate", ex: "Ev arkadaşım çok sessiz biri.", exEn: "My flatmate is a very quiet person." },
              { tr: "kira", kind: "isim", en: "rent", ex: "Kirayı her ayın başında öderim.", exEn: "I pay the rent at the beginning of every month." },
              { tr: "sigara", kind: "isim", en: "cigarette", ex: "Babam sigara içmez.", exEn: "My father doesn't smoke." },
              { tr: "evcil hayvan", kind: "isim", en: "pet", ex: "Evcil hayvanın var mı? – Evet, bir kedim var.", exEn: "Do you have a pet? – Yes, I have a cat." },
              { tr: "gürültü", kind: "isim", en: "noise", ex: "Üst kattaki komşular gece çok gürültü yapar.", exEn: "The upstairs neighbours make a lot of noise at night." },
              { tr: "temizlik", kind: "isim", en: "cleaning", ex: "Cumartesi günleri temizlik yaparız.", exEn: "We do the cleaning on Saturdays." },
              { tr: "bulaşık", kind: "isim", en: "dirty dishes", ex: "Akşam yemeğinden sonra bulaşıkları kim yıkar?", exEn: "Who washes the dishes after dinner?" },
              { tr: "paylaşmak", kind: "fiil", en: "to share", ex: "Mutfağı ve banyoyu paylaşırız.", exEn: "We share the kitchen and the bathroom." },
              { tr: "titiz", kind: "sıfat", en: "very tidy, fussy about cleanliness", ex: "Annem çok titiz. Her gün evi temizler.", exEn: "My mum is very fussy about cleanliness. She cleans the house every day." },
              { tr: "dağınık", kind: "sıfat", en: "messy, untidy", ex: "Odam biraz dağınık ama ben her şeyi bulurum!", exEn: "My room is a bit messy but I find everything!" }
            ]
          },
          {
            type: "reading",
            variant: "ad",
            title: "Ayşe'nin ilanı",
            paragraphs: [
              { tr: "<b>EV ARKADAŞI ARIYORUM</b>", en: "LOOKING FOR A FLATMATE" },
              { tr: "Kadıköy'de büyük bir evde boş bir oda var. Kira: ayda 9.000 TL. Mutfağı ve banyoyu paylaşırız.", en: "There is a free room in a big flat in Kadıköy. Rent: 9,000 TL a month. We share the kitchen and the bathroom." },
              { tr: "Ben sigara içmem ve gece gürültü yapmam. Sessiz ve titiz bir ev arkadaşı arıyorum. Evcil hayvanlar olur!", en: "I don't smoke and I don't make noise at night. I'm looking for a quiet and tidy flatmate. Pets are OK!" },
              { tr: "Ayşe · 0555 123 45 67", en: "Ayşe · 0555 123 45 67" }
            ]
          },
          {
            type: "table",
            title: "Olumsuz: -maz / -mez",
            intro: "Olumsuzda kural çok kolay: Bütün fiiller <b>-maz / -mez</b> alır. 13 özel fiil de! gel<b>mez</b>, al<b>maz</b>, oku<b>maz</b>, iç<b>mez</b>.",
            head: ["Kişi", "içmek", "yapmak", "okumak", "görmek"],
            rows: [
              ["ben", "iç<b>mem</b>", "yap<b>mam</b>", "oku<b>mam</b>", "gör<b>mem</b>"],
              ["sen", "iç<b>mezsin</b>", "yap<b>mazsın</b>", "oku<b>mazsın</b>", "gör<b>mezsin</b>"],
              ["o", "iç<b>mez</b>", "yap<b>maz</b>", "oku<b>maz</b>", "gör<b>mez</b>"],
              ["biz", "iç<b>meyiz</b>", "yap<b>mayız</b>", "oku<b>mayız</b>", "gör<b>meyiz</b>"],
              ["siz", "iç<b>mezsiniz</b>", "yap<b>mazsınız</b>", "oku<b>mazsınız</b>", "gör<b>mezsiniz</b>"],
              ["onlar", "iç<b>mezler</b>", "yap<b>mazlar</b>", "oku<b>mazlar</b>", "gör<b>mezler</b>"]
            ]
          },
          {
            type: "note",
            title: "Dikkat: ben ve biz",
            text: "<b>Ben</b> ve <b>biz</b> ile <b>z</b> düşer:<br>ben iç<b>mem</b> (içmezim değil!) · biz iç<b>meyiz</b> (içmeziz değil!).<br>Diğer kişilerde <b>z</b> kalır: içme<b>z</b>sin, içme<b>z</b>, içme<b>z</b>siniz, içme<b>z</b>ler."
          },
          {
            type: "table",
            title: "Soru: içer misin?",
            intro: "Soru eki <b>mi / mı / mu / mü</b> ayrı yazılır. Kişi eki soru ekine gelir: İçer <b>misin</b>? Sadece <b>onlar</b> farklı: İçer<b>ler</b> mi?",
            head: ["Kişi", "Olumlu soru", "Olumsuz soru"],
            rows: [
              ["ben", "İçer <b>miyim</b>?", "İçmez <b>miyim</b>?"],
              ["sen", "İçer <b>misin</b>?", "İçmez <b>misin</b>?"],
              ["o", "İçer <b>mi</b>?", "İçmez <b>mi</b>?"],
              ["biz", "İçer <b>miyiz</b>?", "İçmez <b>miyiz</b>?"],
              ["siz", "İçer <b>misiniz</b>?", "İçmez <b>misiniz</b>?"],
              ["onlar", "İçer<b>ler mi</b>?", "İçmez<b>ler mi</b>?"]
            ]
          },
          {
            type: "table",
            title: "Kısa cevaplar",
            intro: "Türkçede cevap verirken fiili tekrar ederiz. Sadece “Evet” ya da “Hayır” da olur ama fiille daha doğal.",
            head: ["Soru", "Evet", "Hayır"],
            rows: [
              ["Sigara içer misin?", "Evet, iç<b>erim</b>.", "Hayır, iç<b>mem</b>."],
              ["Yemek yapar mısın?", "Evet, yap<b>arım</b>.", "Hayır, yap<b>mam</b>."],
              ["Türkçe anlar mısın?", "Evet, anla<b>rım</b>.", "Hayır, anla<b>mam</b>."],
              ["Kedileri sever misin?", "Evet, sev<b>erim</b>.", "Hayır, sev<b>mem</b>."]
            ]
          },
          {
            type: "table",
            title: "Geniş zaman soruyla ne yaparız?",
            intro: "Geniş zaman soru hâli günlük konuşmada çok kullanılır, çünkü kibar ve sıcaktır.",
            wrap: true,
            head: ["Ne için?", "Örnekler"],
            rows: [
              ["<b>Kibar rica</b>", "Pencereyi açar <b>mısınız</b>? · Bana yardım eder <b>misin</b>?"],
              ["<b>Teklif</b>", "Bir çay içer <b>misiniz</b>? · Kurabiye alır <b>mısın</b>?"],
              ["<b>Daha sıcak teklif</b> (olumsuz soru)", "Bir çay daha içmez <b>misin</b>? · Bizimle gelmez <b>misin</b>?"],
              ["<b>Hiçbir zaman, asla, hiç</b> + olumsuz", "Ben <b>asla</b> sigara içmem. · Tom <b>hiçbir zaman</b> geç kalmaz. · Bulaşık yıkamayı <b>hiç</b> sevmem."]
            ]
          },
          {
            type: "note",
            title: "Ricaya nasıl cevap veririz?",
            text: "Evet için: <b>Tabii!</b> · <b>Tabii ki.</b> · <b>Elbette.</b> · <b>Hemen!</b><br>Hayır için: <b>Maalesef olmaz.</b> · <b>Kusura bakma, şu an çok meşgulüm.</b>"
          },
          {
            type: "dialogue",
            title: "Diyalog: İyi bir ev arkadaşı mı?",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Marie, yeni bir ev arıyorsun, değil mi? Benim ev arkadaşım Ankara'ya taşındı. Evde bir oda boş!", en: "Marie, you're looking for a new place, right? My flatmate moved to Ankara. There's a free room!" },
              { who: "marie", tr: "Gerçekten mi? Harika! Kira ne kadar?", en: "Really? Great! How much is the rent?" },
              { who: "ayse", tr: "Ayda dokuz bin lira. Faturaları da paylaşırız. Ama önce birkaç soru sorayım. Sigara içer misin?", en: "Nine thousand lira a month. We share the bills too. But let me ask a few questions first. Do you smoke?" },
              { who: "marie", tr: "Hayır, içmem. Sen?", en: "No, I don't. You?" },
              { who: "ayse", tr: "Ben de içmem. Evcil hayvanın var mı?", en: "I don't either. Do you have a pet?" },
              { who: "marie", tr: "Bir kedim var, adı Minnoş. Çok sessiz, hiç gürültü yapmaz. Kedileri sever misin?", en: "I have a cat, her name is Minnoş. She's very quiet, she never makes any noise. Do you like cats?" },
              { who: "ayse", tr: "Çok severim! Peki, gece geç saatte müzik dinler misin?", en: "I love them! And do you listen to music late at night?" },
              { who: "marie", tr: "Dinlerim ama kulaklıkla. Biliyorsun, ben bir gece kuşuyum.", en: "I do, but with headphones. You know I'm a night owl." },
              { who: "ayse", tr: "Sorun değil. Yemek yapar mısın?", en: "No problem. Do you cook?" },
              { who: "marie", tr: "Evet, çok yaparım! Fransız yemekleri yaparım. Ama bulaşık yıkamayı hiç sevmem…", en: "Yes, a lot! I cook French food. But I don't like washing the dishes at all…" },
              { who: "ayse", tr: "Ha ha! O zaman şöyle yaparız: Sen yemek yaparsın, ben bulaşıkları yıkarım.", en: "Ha ha! Then let's do this: you cook, I wash the dishes." },
              { who: "marie", tr: "Anlaştık! Benim de bir sorum var: Sen titiz misin? Benim odam biraz dağınık…", en: "Deal! I have a question too: are you very tidy? My room is a bit messy…" },
              { who: "ayse", tr: "Biraz titizim. Ama senin odan senin odan! Mutfakta ve banyoda temizliği birlikte yaparız, tamam mı?", en: "I'm a bit fussy. But your room is your room! We'll do the cleaning in the kitchen and bathroom together, OK?" },
              { who: "marie", tr: "Tamam! Cumartesi evi görmeye gelebilir miyim?", en: "OK! Can I come and see the flat on Saturday?" },
              { who: "ayse", tr: "Tabii! Gel, birlikte kahvaltı yaparız. Minnoş'un fotoğrafını da getirir misin?", en: "Of course! Come, we'll have breakfast together. Will you bring a photo of Minnoş too?" },
              { who: "marie", tr: "Getiririm! Çok teşekkürler Ayşe.", en: "I will! Thanks a lot, Ayşe." }
            ]
          },
          {
            type: "phrases",
            title: "Kibar rica ve teklifler",
            ask: "tom",
            answer: "marie",
            items: [
              { label: "Rica", q: "Pencereyi açar mısın? Çok sıcak.", a: "Tabii, hemen açarım.", en: "Could you open the window? It's very hot. – Sure, I'll open it right away." },
              { label: "Sınıfta", q: "Biraz daha yavaş konuşur musunuz?", a: "Tabii, kusura bakmayın.", en: "Could you speak a bit more slowly? – Of course, sorry." },
              { label: "Yardım", q: "Bana yardım eder misin? Bu çanta çok ağır.", a: "Elbette! Ver bakalım.", en: "Could you help me? This bag is very heavy. – Of course! Give it here." },
              { label: "Teklif", q: "Bir çay içer misin?", a: "Çok teşekkürler, içerim!", en: "Would you like a tea? – Thanks a lot, I'd love one!" },
              { label: "Sıcak teklif", q: "Bir dilim pasta daha almaz mısın?", a: "Yok, sağ ol. Çok doydum.", en: "Won't you have another slice of cake? – No, thanks. I'm really full." },
              { label: "Gürültü", q: "Müziğin sesini kısar mısın?", a: "Pardon, hemen kısarım.", en: "Could you turn the music down? – Sorry, I'll turn it down right away." }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 1: Hangisi doğru?",
            items: [
              { q: "Ben sigara ___.", options: ["içmezim", "içmem", "içmez"], answer: "içmem" },
              { q: "Biz hafta sonu ___.", options: ["çalışmazız", "çalışmazlar", "çalışmayız"], answer: "çalışmayız" },
              { q: "Kahve ___?", options: ["içer misin", "içersin mi", "içermisin"], answer: "içer misin" },
              { q: "Onlar Türkçe ___?", options: ["anlar mılar", "anlarlar mı", "anlar mı onlar"], answer: "anlarlar mı" },
              { q: "Tom asla geç ___.", options: ["kalmaz", "kalır", "kalmazsın"], answer: "kalmaz" },
              { q: "– Çay içer misin? – Hayır, ___.", options: ["içmez", "içmem", "içmezsin"], answer: "içmem" },
              { q: "Marie bulaşık yıkamayı hiç ___.", options: ["sevmez", "sever", "sevmezim"], answer: "sevmez" },
              { q: "Siz et ___?", options: ["yer misiniz", "yersiniz mi", "yer mi siz"], answer: "yer misiniz" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Ne dersin?",
            intro: "Durumu oku ve en uygun cümleyi seç.",
            items: [
              { q: "Sınıf çok sıcak. Öğretmenine ne dersin?", options: ["Pencereyi açar mısınız?", "Pencereyi açtınız mı?", "Pencere açık."], answer: "Pencereyi açar mısınız?" },
              { q: "Misafirin var. Ona çay teklif et.", options: ["Çay içtin mi?", "Bir çay içer misin?", "Çay içmem."], answer: "Bir çay içer misin?" },
              { q: "Öğretmen çok hızlı konuşuyor. Ne dersin?", options: ["Yavaş konuşmam.", "Daha yavaş konuşur musunuz?", "Hızlı konuşur."], answer: "Daha yavaş konuşur musunuz?" },
              { q: "Arkadaşın gitmek istiyor ama sen biraz daha kalmasını istiyorsun.", options: ["Bir çay daha içmez misin?", "Çay içmezsin.", "Git!"], answer: "Bir çay daha içmez misin?" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: İyi bir ev arkadaşı mısın?",
            intro: "Önce sen öğretmenine sor, sonra roller değişsin. Cevap verirken fiili tekrar et: <b>Evet, içerim. / Hayır, içmem.</b>",
            items: [
              { q: "Sigara içer misin?", sample: "Hayır, içmem.", en: "Do you smoke?" },
              { q: "Sabahları erken kalkar mısın?", sample: "Evet, genellikle erken kalkarım.", en: "Do you get up early in the mornings?" },
              { q: "Yemek yapar mısın? Ne yaparsın?", sample: "Evet, yaparım. En çok makarna yaparım.", en: "Do you cook? What do you make?" },
              { q: "Evde gürültü yapar mısın?", sample: "Hayır, hiç gürültü yapmam.", en: "Do you make noise at home?" },
              { q: "Bulaşıkları hemen yıkar mısın?", sample: "Hayır, genellikle akşam yıkarım.", en: "Do you wash the dishes right away?" },
              { q: "Evcil hayvanları sever misin?", sample: "Kedileri severim ama köpeklerden korkarım.", en: "Do you like pets?" },
              { q: "Titiz misin, dağınık mısın?", sample: "Biraz dağınığım.", en: "Are you tidy or messy?" },
              { q: "Arkadaşların sık sık sana gelir mi?", sample: "Evet, hafta sonları gelirler.", en: "Do your friends often come over?" },
              { q: "Hangi şeyi asla yapmazsın?", sample: "Asla geç kalmam.", en: "What do you never do?" },
              { q: "Nasıl bir ev arkadaşı istersin?", sample: "Sessiz ve temiz bir ev arkadaşı isterim.", en: "What kind of flatmate would you like?" }
            ]
          }
        ]
      },

      /* ---------------- 3. Ders: Gelecek zaman ---------------- */
      {
        title: "Bu Yaz Ne Yapacaksın?",
        summary: "Gelecek zaman -acak / -ecek · Tatil planları",
        intro: "Yaz geliyor! Ayşe ve Tom tatil planlarını konuşuyor. Bu derste gelecekte yapacağımız şeyleri anlatmayı öğreneceğiz: <b>Gelecek hafta Kapadokya'ya gideceğim.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Bu yaz ne yapacaksın?",
            rightText: "Kapadokya'ya gideceğim!",
            caption: "Ayşe ve Tom yaz tatili planlarını konuşuyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Bütün örnek cümleler gelecek zamanla yazıldı.",
            items: [
              { tr: "bavul", kind: "isim", en: "suitcase", ex: "Bu akşam bavulumu hazırlayacağım.", exEn: "I'll pack my suitcase this evening." },
              { tr: "rezervasyon", kind: "isim", en: "reservation, booking", ex: "Yarın otelde rezervasyon yapacağım.", exEn: "Tomorrow I'll make a hotel booking." },
              { tr: "plaj", kind: "isim", en: "beach", ex: "Bütün gün plajda yatacağız.", exEn: "We'll lie on the beach all day." },
              { tr: "güneş kremi", kind: "isim", en: "sun cream", ex: "Güneş kremini unutmayacağım!", exEn: "I won't forget the sun cream!" },
              { tr: "manzara", kind: "isim", en: "view, scenery", ex: "Otelin manzarası harika olacak.", exEn: "The hotel's view will be wonderful." },
              { tr: "gün batımı", kind: "isim", en: "sunset", ex: "Akşam denizde gün batımını izleyeceğiz.", exEn: "In the evening we'll watch the sunset over the sea." },
              { tr: "rehber", kind: "isim", en: "tour guide; guidebook", ex: "Bir rehber bize eski şehri gezdirecek.", exEn: "A guide will show us around the old town." },
              { tr: "hediyelik eşya", kind: "isim", en: "souvenir", ex: "Aileme hediyelik eşya alacağım.", exEn: "I'll buy souvenirs for my family." },
              { tr: "kiralamak", kind: "fiil", en: "to rent, to hire", ex: "Bodrum'da bir araba kiralayacağız.", exEn: "We'll rent a car in Bodrum." },
              { tr: "heyecanlı", kind: "sıfat", en: "excited; exciting", ex: "Yarın ilk kez uçağa bineceğim. Çok heyecanlıyım!", exEn: "Tomorrow I'll fly for the first time. I'm so excited!" }
            ]
          },
          {
            type: "table",
            title: "Gelecek zaman: kök + -acak / -ecek + kişi eki",
            intro: "Kökün son ünlüsü <b>a, ı, o, u</b> ise <b>-acak</b>; <b>e, i, ö, ü</b> ise <b>-ecek</b> gelir.",
            head: ["Kişi", "yapmak", "gelmek", "okumak", "görmek"],
            rows: [
              ["ben", "yap<b>acağım</b>", "gel<b>eceğim</b>", "oku<b>yacağım</b>", "gör<b>eceğim</b>"],
              ["sen", "yap<b>acaksın</b>", "gel<b>eceksin</b>", "oku<b>yacaksın</b>", "gör<b>eceksin</b>"],
              ["o", "yap<b>acak</b>", "gel<b>ecek</b>", "oku<b>yacak</b>", "gör<b>ecek</b>"],
              ["biz", "yap<b>acağız</b>", "gel<b>eceğiz</b>", "oku<b>yacağız</b>", "gör<b>eceğiz</b>"],
              ["siz", "yap<b>acaksınız</b>", "gel<b>eceksiniz</b>", "oku<b>yacaksınız</b>", "gör<b>eceksiniz</b>"],
              ["onlar", "yap<b>acaklar</b>", "gel<b>ecekler</b>", "oku<b>yacaklar</b>", "gör<b>ecekler</b>"]
            ]
          },
          {
            type: "note",
            title: "Üç küçük kural",
            text: "<b>1. Ünlüyle biten kök → araya y girer:</b> oku<b>y</b>acak, bekle<b>y</b>ecek, uyu<b>y</b>acak. Dikkat: ye → <b>yiy</b>ecek, de → <b>diy</b>ecek.<br><b>2. Ben ve biz → k, ğ olur:</b> yapaca<b>ğ</b>ım, yapaca<b>ğ</b>ız (yapacakım değil!).<br><b>3. t → d:</b> git → gi<b>d</b>eceğim, et → e<b>d</b>eceğim (yardım edeceğim)."
          },
          {
            type: "note",
            title: "Konuşurken böyle duyarsın",
            text: "Türkler hızlı konuşurken gelecek zamanı kısaltır: yapacağım → <i>yapıcam</i>, geleceğim → <i>gelicem</i>, ne yapacaksın? → <i>ne yapıcaksın?</i> Bunları sokakta, dizilerde çok duyarsın. Ama yazarken her zaman tam hâlini yaz: <b>yapacağım</b>."
          },
          {
            type: "table",
            title: "Olumsuz ve soru",
            intro: "Olumsuz: kök + <b>-ma / -me</b> + <b>y</b> + -acak / -ecek → git<b>meyeceğim</b>. Soru eki yine ayrı yazılır ve kişi eki ona gelir: Gidecek <b>misin</b>?",
            head: ["Kişi", "Olumsuz", "Soru"],
            rows: [
              ["ben", "git<b>meyeceğim</b>", "Gidecek <b>miyim</b>?"],
              ["sen", "git<b>meyeceksin</b>", "Gidecek <b>misin</b>?"],
              ["o", "git<b>meyecek</b>", "Gidecek <b>mi</b>?"],
              ["biz", "git<b>meyeceğiz</b>", "Gidecek <b>miyiz</b>?"],
              ["siz", "git<b>meyeceksiniz</b>", "Gidecek <b>misiniz</b>?"],
              ["onlar", "git<b>meyecekler</b>", "Gidecek<b>ler mi</b>?"]
            ]
          },
          {
            type: "table",
            title: "İsim ve sıfatlarla: olacağım",
            intro: "İsim ve sıfatlarla <b>olmak</b> fiilini kullanırız: ol<b>acağım</b>, ol<b>acaksın</b>, ol<b>acak</b>…",
            head: ["Bugün", "Yarın"],
            rows: [
              ["Evdeyim.", "Evde <b>olacağım</b>."],
              ["Çok yorgunum.", "Çok yorgun <b>olacağım</b>."],
              ["Hava güzel.", "Hava güzel <b>olacak</b>."],
              ["Tom yirmi beş yaşında.", "Tom yarın yirmi altı yaşında <b>olacak</b>."],
              ["Ofiste değilim.", "Ofiste <b>olmayacağım</b>."]
            ]
          },
          {
            type: "note",
            title: "Günlük konuşmada: -iyor ile gelecek",
            text: "Plan kesinse, yani bilet alındı, saat belli ise, Türkler çok sık <b>-iyor</b> kullanır: “Yarın İzmir'e gid<b>iyorum</b>.” Plan daha uzak ya da daha az kesinse gelecek zaman kullanırız: “Gelecek yaz belki İspanya'ya gid<b>eceğim</b>.” İkisi de doğru!"
          },
          {
            type: "wordGroups",
            title: "Gelecekle ilgili zaman kelimeleri",
            groups: [
              {
                title: "Ne zaman?",
                words: [
                  { tr: "bu akşam", en: "this evening" },
                  { tr: "yarın sabah", en: "tomorrow morning" },
                  { tr: "öbür gün", en: "the day after tomorrow" },
                  { tr: "haftaya", desc: "gelecek hafta", en: "next week" },
                  { tr: "gelecek ay", en: "next month" },
                  { tr: "seneye", desc: "gelecek yıl", en: "next year" },
                  { tr: "üç gün sonra", en: "in three days" },
                  { tr: "yakında", en: "soon" }
                ]
              }
            ]
          },
          {
            type: "table",
            title: "Ayşe'nin Kapadokya programı",
            intro: "Ayşe tatil programını yazdı. Bütün fiiller gelecek zamanda.",
            wrap: true,
            head: ["Ne zaman?", "Plan"],
            rows: [
              ["Cuma akşamı", "Bavulumu hazırla<b>yacağım</b>. Güneş kremini unut<b>mayacağım</b>!"],
              ["Cumartesi sabahı", "Uçakla Kayseri'ye gid<b>eceğim</b>. Oradan otobüsle Göreme'ye geç<b>eceğim</b>."],
              ["Cumartesi akşamı", "Bir mağara otelde kal<b>acağım</b>. Rezervasyonum hazır."],
              ["Pazar sabahı", "Saat beşte kalk<b>acağım</b> ve sıcak hava balonuna bin<b>eceğim</b>!"],
              ["Pazar öğleden sonra", "Bir rehberle eski kiliseleri gez<b>eceğim</b>."],
              ["Pazartesi", "Hediyelik eşya al<b>acağım</b> ve akşam gün batımını izle<b>yeceğim</b>."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Tatil planları",
            left: "ayse",
            lines: [
              { who: "tom", tr: "Ayşe, kurs bitiyor! Bu yaz ne yapacaksın?", en: "Ayşe, the course is ending! What are you going to do this summer?" },
              { who: "ayse", tr: "Haftaya Kapadokya'ya gideceğim. Çok heyecanlıyım!", en: "Next week I'm going to Cappadocia. I'm so excited!" },
              { who: "tom", tr: "Harika! Orada ne yapacaksın?", en: "Great! What will you do there?" },
              { who: "ayse", tr: "Sıcak hava balonuna bineceğim. Balonlar sabah çok erken uçar. Manzara harika olacak!", en: "I'll go on a hot-air balloon. The balloons fly very early in the morning. The view will be amazing!" },
              { who: "tom", tr: "Otel rezervasyonun var mı?", en: "Do you have a hotel booking?" },
              { who: "ayse", tr: "Evet, dün yaptım. Bir mağara otelde kalacağım!", en: "Yes, I made it yesterday. I'll stay in a cave hotel!" },
              { who: "tom", tr: "Mağara otel mi? Çok ilginç!", en: "A cave hotel? How interesting!" },
              { who: "ayse", tr: "Sen ne yapacaksın? Londra'ya dönecek misin?", en: "What will you do? Will you go back to London?" },
              { who: "tom", tr: "Hayır, bu yaz dönmeyeceğim. Ailem İstanbul'a gelecek. Birlikte Bodrum'a gideceğiz.", en: "No, I won't go back this summer. My family will come to Istanbul. We'll go to Bodrum together." },
              { who: "ayse", tr: "Ne güzel! Bodrum'da ne yapacaksınız?", en: "How lovely! What will you do in Bodrum?" },
              { who: "tom", tr: "Bir tekne kiralayacağız ve denizde yüzeceğiz. Babam balık tutacak, annem plajda kitap okuyacak.", en: "We'll rent a boat and swim in the sea. My dad will fish, my mum will read on the beach." },
              { who: "ayse", tr: "Güneş kremini unutma! Bodrum'da güneş çok güçlü.", en: "Don't forget the sun cream! The sun is very strong in Bodrum." },
              { who: "tom", tr: "Unutmayacağım, söz! Bana hediyelik eşya alacak mısın?", en: "I won't forget, I promise! Will you buy me a souvenir?" },
              { who: "ayse", tr: "Tabii alacağım! Sana küçük bir balon getireceğim.", en: "Of course I will! I'll bring you a little balloon." },
              { who: "tom", tr: "Süper! Ben de sana Bodrum'dan gün batımı fotoğrafları göndereceğim.", en: "Super! And I'll send you sunset photos from Bodrum." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Ben ne yapacağım?",
            intro: "Doğru eki seç. Ünlü uyumunu ve araya giren y'yi unutma!",
            options: ["-acağım", "-eceğim", "-yacağım"],
            items: [
              { word: "gel", options: ["-acağım", "-eceğim", "-yeceğim"], answer: "-eceğim" },
              { word: "yap", options: ["-acağım", "-eceğim", "-yacağım"], answer: "-acağım" },
              { word: "oku", options: ["-acağım", "-yacağım", "-yeceğim"], answer: "-yacağım" },
              { word: "bekle", options: ["-eceğim", "-yeceğim", "-yacağım"], answer: "-yeceğim" },
              { word: "iç", options: ["-acağım", "-eceğim", "-yeceğim"], answer: "-eceğim" },
              { word: "al", options: ["-acağım", "-eceğim", "-yacağım"], answer: "-acağım" },
              { word: "otur", options: ["-acağım", "-eceğim", "-yacağım"], answer: "-acağım" },
              { word: "uyu", options: ["-acağım", "-yacağım", "-yeceğim"], answer: "-yacağım" },
              { word: "gör", options: ["-acağım", "-eceğim", "-yeceğim"], answer: "-eceğim" },
              { word: "söyle", options: ["-eceğim", "-yeceğim", "-yacağım"], answer: "-yeceğim" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Yarın sinemaya ___.", options: ["gitaceğim", "gideceğim", "gidecekim"], answer: "gideceğim" },
              { q: "Biz akşam kitap ___.", options: ["okuyacağız", "okuacağız", "okuyacakız"], answer: "okuyacağız" },
              { q: "Ayşe yarın erken ___.", options: ["kalkecek", "kalkacak", "kalkıcak"], answer: "kalkacak" },
              { q: "Tom bu yaz Londra'ya ___.", options: ["dönmecek", "dönmeyacak", "dönmeyecek"], answer: "dönmeyecek" },
              { q: "Akşam bize ___?", options: ["gelecek misin", "gelecekmisin", "gelecek mısın"], answer: "gelecek misin" },
              { q: "Onlar Bodrum'a ___?", options: ["gidecek miler", "gidecekler mi", "gidecekmiler"], answer: "gidecekler mi" },
              { q: "Akşam yemekte balık ___.", options: ["yeyeceğim", "yeceğim", "yiyeceğim"], answer: "yiyeceğim" },
              { q: "Yarın hava çok sıcak ___.", options: ["olacak", "olecek", "olıcak"], answer: "olacak" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Senin planların",
            intro: "Öğretmenin soruyor, sen gelecek zamanla cevap veriyorsun. Sonra sen öğretmenine sor!",
            items: [
              { q: "Bu akşam ne yapacaksın?", sample: "Evde yemek yapacağım ve dizi izleyeceğim.", en: "What will you do this evening?" },
              { q: "Hafta sonu ne yapacaksın?", sample: "Arkadaşlarımla kahvaltı yapacağım.", en: "What will you do at the weekend?" },
              { q: "Bu yaz tatile gidecek misin? Nereye?", sample: "Evet, Antalya'ya gideceğim.", en: "Will you go on holiday this summer? Where?" },
              { q: "Tatilde nerede kalacaksın?", sample: "Bir arkadaşımın evinde kalacağım.", en: "Where will you stay on holiday?" },
              { q: "Bavuluna neler koyacaksın?", sample: "Güneş kremi, kitap ve fotoğraf makinesi koyacağım.", en: "What will you put in your suitcase?" },
              { q: "Ailene hediyelik eşya alacak mısın?", sample: "Evet, anneme Türk kahvesi alacağım.", en: "Will you buy souvenirs for your family?" },
              { q: "Haftaya hangi gün boş olacaksın?", sample: "Çarşamba boş olacağım.", en: "Which day will you be free next week?" },
              { q: "Seneye ne yapacaksın?", sample: "Türkçe öğrenmeye devam edeceğim.", en: "What will you do next year?" },
              { q: "On yıl sonra nerede yaşayacaksın?", sample: "Belki Türkiye'de yaşayacağım!", en: "Where will you live in ten years?" },
              { q: "Hangi yeni şeyi öğreneceksin?", sample: "Gitar çalmayı öğreneceğim.", en: "What new thing will you learn?" }
            ]
          }
        ]
      },

      /* ---------------- 4. Ders: Yeterlilik -ebilmek ---------------- */
      {
        title: "Türk Kahvesi Yapabilir misiniz?",
        summary: "-abilmek / -ebilmek: yapabilirim, yapamam · İş görüşmesi",
        intro: "Marie yaz için yarı zamanlı bir iş arıyor. Bugün bir kafede iş görüşmesi var. Bu derste bir şeyi yapabildiğimizi ya da yapamadığımızı söylemeyi, izin istemeyi ve olasılıkları anlatmayı öğreneceğiz: <b>İki dil konuşabilirim ama araba kullanamam.</b>",
        blocks: [
          {
            type: "scene",
            left: "mehmet",
            right: "marie",
            leftText: "Kahve yapabilir misiniz?",
            rightText: "Öğrenebilirim!",
            caption: "Mehmet Bey yeni kafesi için garson arıyor. Marie iş görüşmesinde.",
            setting: "cafe"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            items: [
              { tr: "iş görüşmesi", kind: "isim", en: "job interview", ex: "Yarın saat onda bir iş görüşmem var.", exEn: "I have a job interview at ten tomorrow." },
              { tr: "özgeçmiş", kind: "isim", en: "CV, résumé", ex: "Özgeçmişimi e-postayla gönderebilirim.", exEn: "I can send my CV by e-mail." },
              { tr: "deneyim", kind: "isim", en: "experience", ex: "Bu işte üç yıllık deneyimim var.", exEn: "I have three years' experience in this job." },
              { tr: "yetenek", kind: "isim", en: "talent, skill", ex: "Marie'nin müzik yeteneği var. Piyano çalabilir.", exEn: "Marie has a talent for music. She can play the piano." },
              { tr: "başvurmak", kind: "fiil", en: "to apply (for)", ex: "Bu işe başvurmak istiyorum.", exEn: "I want to apply for this job." },
              { tr: "maaş", kind: "isim", en: "salary, wage", ex: "Maaşımı her ayın sonunda alırım.", exEn: "I get my salary at the end of every month." },
              { tr: "vardiya", kind: "isim", en: "shift (at work)", ex: "Bu hafta akşam vardiyasında çalışıyorum.", exEn: "This week I'm working the evening shift." },
              { tr: "yarı zamanlı", kind: "sıfat", en: "part-time", ex: "Öğrenciyim, sadece yarı zamanlı çalışabilirim.", exEn: "I'm a student, I can only work part-time." },
              { tr: "ehliyet", kind: "isim", en: "driving licence", ex: "Ehliyetim var ama araba kullanmayı sevmem.", exEn: "I have a driving licence but I don't like driving." },
              { tr: "güler yüzlü", kind: "sıfat", en: "friendly, cheerful (lit. smiling-faced)", ex: "Bu kafenin garsonları çok güler yüzlü.", exEn: "The waiters in this café are very friendly." }
            ]
          },
          {
            type: "note",
            title: "-abilmek / -ebilmek'in üç anlamı",
            text: "<b>1. Yetenek:</b> Yüz<b>ebilirim</b>. Marie piyano çal<b>abilir</b>.<br><b>2. İzin:</b> Gir<b>ebilir miyim</b>? Burada fotoğraf çek<b>ebilirsiniz</b>.<br><b>3. Olasılık (belki):</b> Yarın yağmur yağ<b>abilir</b>. Tom biraz geç kal<b>abilir</b>."
          },
          {
            type: "table",
            title: "Olumlu: kök + -abil / -ebil + -ir + kişi eki",
            intro: "Son ünlü <b>a, ı, o, u</b> ise <b>-abil</b>, <b>e, i, ö, ü</b> ise <b>-ebil</b>. Sonra geniş zamanın <b>-ir</b> eki gelir. Ünlüyle biten köke <b>y</b> girer: oku<b>y</b>abilirim.",
            head: ["Kişi", "yapmak", "gelmek", "okumak"],
            rows: [
              ["ben", "yap<b>abilirim</b>", "gel<b>ebilirim</b>", "oku<b>yabilirim</b>"],
              ["sen", "yap<b>abilirsin</b>", "gel<b>ebilirsin</b>", "oku<b>yabilirsin</b>"],
              ["o", "yap<b>abilir</b>", "gel<b>ebilir</b>", "oku<b>yabilir</b>"],
              ["biz", "yap<b>abiliriz</b>", "gel<b>ebiliriz</b>", "oku<b>yabiliriz</b>"],
              ["siz", "yap<b>abilirsiniz</b>", "gel<b>ebilirsiniz</b>", "oku<b>yabilirsiniz</b>"],
              ["onlar", "yap<b>abilirler</b>", "gel<b>ebilirler</b>", "oku<b>yabilirler</b>"]
            ]
          },
          {
            type: "table",
            title: "Olumsuz: -ama / -eme + z",
            intro: "Olumsuzda <b>bil</b> kaybolur! yapabilmez değil, yap<b>amaz</b>. 2. dersteki gibi <b>ben</b> ve <b>biz</b> ile z düşer: yap<b>amam</b>, yap<b>amayız</b>.",
            head: ["Kişi", "yapmak", "gelmek", "okumak"],
            rows: [
              ["ben", "yap<b>amam</b>", "gel<b>emem</b>", "oku<b>yamam</b>"],
              ["sen", "yap<b>amazsın</b>", "gel<b>emezsin</b>", "oku<b>yamazsın</b>"],
              ["o", "yap<b>amaz</b>", "gel<b>emez</b>", "oku<b>yamaz</b>"],
              ["biz", "yap<b>amayız</b>", "gel<b>emeyiz</b>", "oku<b>yamayız</b>"],
              ["siz", "yap<b>amazsınız</b>", "gel<b>emezsiniz</b>", "oku<b>yamazsınız</b>"],
              ["onlar", "yap<b>amazlar</b>", "gel<b>emezler</b>", "oku<b>yamazlar</b>"]
            ]
          },
          {
            type: "table",
            title: "Soru",
            head: ["Kişi", "Soru", "Olumsuz soru"],
            rows: [
              ["ben", "Yapabilir <b>miyim</b>?", "Yapamaz <b>mıyım</b>?"],
              ["sen", "Yapabilir <b>misin</b>?", "Yapamaz <b>mısın</b>?"],
              ["o", "Yapabilir <b>mi</b>?", "Yapamaz <b>mı</b>?"],
              ["biz", "Yapabilir <b>miyiz</b>?", "Yapamaz <b>mıyız</b>?"],
              ["siz", "Yapabilir <b>misiniz</b>?", "Yapamaz <b>mısınız</b>?"],
              ["onlar", "Yapabilir<b>ler mi</b>?", "Yapamaz<b>lar mı</b>?"]
            ]
          },
          {
            type: "table",
            title: "Başka zamanlarla",
            intro: "-ebil'i öğrendiğimiz bütün zamanlarla kullanabiliriz.",
            head: ["Zaman", "Olumlu", "Olumsuz"],
            rows: [
              ["Geniş zaman", "yüz<b>ebilirim</b>", "yüz<b>emem</b>"],
              ["Şimdiki zaman", "yüz<b>ebiliyorum</b>", "yüz<b>emiyorum</b>"],
              ["Geçmiş zaman", "yüz<b>ebildim</b> (I managed to)", "yüz<b>emedim</b> (I couldn't)"],
              ["Gelecek zaman", "yüz<b>ebileceğim</b>", "yüz<b>emeyeceğim</b>"]
            ]
          },
          {
            type: "note",
            title: "Günlük konuşmada",
            text: "Yetenek için <b>-mayı biliyorum</b> da çok kullanılır: “Yüzmeyi biliyorum” = “Yüzebilirim”. Bir şeyi şu anda yapamıyorsak <b>-iyor</b> daha doğal: “Bu kutuyu açamıyorum, yardım eder misin?”<br>A1'de öğrendiğimiz <b>alabilir miyim?</b> de bu ekle yapılır: al + abil + ir + miyim?"
          },
          {
            type: "reading",
            variant: "ad",
            title: "Mehmet Bey'in ilanı",
            paragraphs: [
              { tr: "<b>GARSON ARIYORUZ</b>", en: "WE'RE LOOKING FOR A WAITER" },
              { tr: "Moda'daki küçük kafemiz için yarı zamanlı bir garson arıyoruz.", en: "We're looking for a part-time waiter for our little café in Moda." },
              { tr: "Hafta sonları çalışabilir misin? İngilizce konuşabilir misin? Güler yüzlü ve hızlı mısın?", en: "Can you work at weekends? Can you speak English? Are you friendly and quick?" },
              { tr: "O zaman hemen başvur! Özgeçmişini kafeye getirebilirsin.", en: "Then apply now! You can bring your CV to the café." },
              { tr: "Mehmet Bey · Kafe Moda", en: "Mehmet Bey · Café Moda" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: İş görüşmesi",
            left: "mehmet",
            lines: [
              { who: "mehmet", tr: "Hoş geldiniz Marie Hanım. Buyurun, oturun. Özgeçmişinizi okudum.", en: "Welcome, Ms Marie. Please, have a seat. I read your CV." },
              { who: "marie", tr: "Teşekkür ederim Mehmet Bey.", en: "Thank you, Mr Mehmet." },
              { who: "mehmet", tr: "Daha önce bir kafede çalıştınız mı? Deneyiminiz var mı?", en: "Have you worked in a café before? Do you have experience?" },
              { who: "marie", tr: "Evet, Paris'te iki yıl garson olarak çalıştım.", en: "Yes, I worked as a waitress in Paris for two years." },
              { who: "mehmet", tr: "Güzel. Türk kahvesi yapabilir misiniz?", en: "Good. Can you make Turkish coffee?" },
              { who: "marie", tr: "Maalesef yapamam ama öğrenebilirim! Çok hızlı öğrenirim.", en: "Unfortunately I can't, but I can learn! I learn very quickly." },
              { who: "mehmet", tr: "Ha ha, tamam. Hangi dilleri konuşabiliyorsunuz?", en: "Ha ha, OK. Which languages can you speak?" },
              { who: "marie", tr: "Fransızca ve İngilizce konuşabilirim. Türkçeyi de biraz konuşabiliyorum.", en: "I can speak French and English. I can also speak a little Turkish." },
              { who: "mehmet", tr: "Çok iyi, buraya çok turist gelir. Hafta sonları çalışabilir misiniz?", en: "Very good, a lot of tourists come here. Can you work at weekends?" },
              { who: "marie", tr: "Cumartesi çalışabilirim ama pazar sabahları çalışamam. Türkçe kursum var.", en: "I can work on Saturdays but I can't work on Sunday mornings. I have a Turkish course." },
              { who: "mehmet", tr: "Sorun değil, pazar günü akşam vardiyasında çalışabilirsiniz. Ehliyetiniz var mı? Bazen eve servis yapıyoruz.", en: "No problem, on Sundays you can work the evening shift. Do you have a driving licence? We sometimes deliver." },
              { who: "marie", tr: "Hayır, yok. Araba kullanamam ama bisiklete binebilirim!", en: "No, I don't. I can't drive, but I can ride a bike!" },
              { who: "mehmet", tr: "Ha ha, bisiklet de olur! Maaş ayda on beş bin lira, bir de bahşiş var.", en: "Ha ha, a bike is fine too! The salary is fifteen thousand lira a month, plus tips." },
              { who: "marie", tr: "Çok güzel. Ne zaman başlayabilirim?", en: "Very nice. When can I start?" },
              { who: "mehmet", tr: "Pazartesi başlayabilirsiniz. Çok güler yüzlüsünüz, müşteriler sizi sevecek!", en: "You can start on Monday. You're very friendly, the customers will love you!" },
              { who: "marie", tr: "Çok teşekkür ederim! Pazartesi görüşürüz.", en: "Thank you so much! See you on Monday." }
            ]
          },
          {
            type: "phrases",
            title: "Kibar istekler: -abilir misiniz?",
            ask: "tom",
            answer: "emre",
            items: [
              { label: "Menü", q: "Menüyü getirebilir misiniz?", a: "Tabii, hemen getiriyorum.", en: "Could you bring the menu? – Of course, I'll bring it right away." },
              { label: "İzin", q: "Buraya oturabilir miyiz?", a: "Buyurun, oturabilirsiniz.", en: "May we sit here? – Please, go ahead." },
              { label: "Ödeme", q: "Kartla ödeyebilir miyim?", a: "Evet, ödeyebilirsiniz.", en: "Can I pay by card? – Yes, you can." },
              { label: "İnternet", q: "İnternet şifresini söyleyebilir misiniz?", a: "Şifre menünün arkasında yazıyor.", en: "Could you tell me the Wi-Fi password? – It's written on the back of the menu." },
              { label: "Tekrar", q: "Tekrar edebilir misiniz? Anlayamadım.", a: "Tabii. Bugünün çorbası mercimek.", en: "Could you repeat that? I couldn't understand. – Sure. Today's soup is lentil." },
              { label: "Hesap", q: "Hesabı alabilir miyiz?", a: "Hemen getiriyorum.", en: "Could we have the bill? – I'll bring it right away." }
            ]
          },
          {
            type: "note",
            title: "Hangisi daha kibar?",
            text: "“Pencereyi açar mısınız?” (2. ders) ve “Pencereyi açabilir misiniz?” İkisi de kibar. <b>-abilir misiniz?</b> biraz daha resmî ve daha kibar duyulur. Garsona, doktora, bir yabancıya bunu kullanabilirsin."
          },
          {
            type: "mcq",
            title: "Alıştırma 1: Hangisi doğru?",
            items: [
              { q: "Ben üç dil ___.", options: ["konuşabilirim", "konuşebilirim", "konuşabilirım"], answer: "konuşabilirim" },
              { q: "Sen yarın ___?", options: ["gelabilir misin", "gelebilir misin", "gelebilirmisin"], answer: "gelebilir misin" },
              { q: "Maalesef araba ___.", options: ["kullanabilmem", "kullanamam", "kullanamazım"], answer: "kullanamam" },
              { q: "Biz bu akşam ___. Çok işimiz var.", options: ["gelemeyiz", "gelemezsiniz", "gelemeziz"], answer: "gelemeyiz" },
              { q: "Bu kitabı bir günde ___?", options: ["okuyabilir misin", "okuabilir misin", "okuyebilir misin"], answer: "okuyabilir misin" },
              { q: "Dün çok yorgundum, ders ___.", options: ["çalışamam", "çalışamadım", "çalışamayacağım"], answer: "çalışamadım" },
              { q: "Haftaya seninle sinemaya ___. Çok işim var.", options: ["gidemeyeceğim", "gidemedim", "gidemiyorum"], answer: "gidemeyeceğim" },
              { q: "Bebekler ___.", options: ["konuşamaz", "konuşamazlar mı", "konuşabilmez"], answer: "konuşamaz" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangi anlam?",
            intro: "Cümledeki -ebil ne anlatıyor: yetenek mi, izin mi, olasılık mı?",
            items: [
              { q: "Yarın yağmur yağabilir.", options: ["yetenek", "izin", "olasılık"], answer: "olasılık" },
              { q: "Marie piyano çalabilir.", options: ["yetenek", "izin", "olasılık"], answer: "yetenek" },
              { q: "İçeri girebilir miyim?", options: ["yetenek", "izin", "olasılık"], answer: "izin" },
              { q: "Tom biraz geç kalabilir.", options: ["yetenek", "izin", "olasılık"], answer: "olasılık" },
              { q: "Burada fotoğraf çekebilirsiniz.", options: ["yetenek", "izin", "olasılık"], answer: "izin" },
              { q: "Dedem hâlâ yüz metre koşabilir.", options: ["yetenek", "izin", "olasılık"], answer: "yetenek" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Neler yapabilirsin?",
            intro: "Öğretmeninle iş görüşmesi oyunu oynayın: Öğretmen patron, sen iş arıyorsun. Sonra roller değişsin!",
            items: [
              { q: "Hangi dilleri konuşabilirsin?", sample: "İngilizce ve biraz Türkçe konuşabilirim.", en: "Which languages can you speak?" },
              { q: "Yüzebilir misin?", sample: "Evet, çok iyi yüzebilirim.", en: "Can you swim?" },
              { q: "Araba kullanabilir misin? Ehliyetin var mı?", sample: "Ehliyetim var ama İstanbul'da araba kullanamam!", en: "Can you drive? Do you have a licence?" },
              { q: "Bir müzik aleti çalabilir misin?", sample: "Biraz gitar çalabilirim.", en: "Can you play a musical instrument?" },
              { q: "Türk yemeği yapabilir misin?", sample: "Mercimek çorbası yapabilirim.", en: "Can you cook Turkish food?" },
              { q: "Hangi yeteneğin var?", sample: "Güzel resim yapabilirim.", en: "What talent do you have?" },
              { q: "Neyi hiç yapamazsın?", sample: "Hiç şarkı söyleyemem!", en: "What can you not do at all?" },
              { q: "Hafta sonları çalışabilir misin?", sample: "Cumartesi çalışabilirim ama pazar çalışamam.", en: "Can you work at weekends?" },
              { q: "Geçen hafta neyi yapamadın?", sample: "Spora gidemedim, çok yorgundum.", en: "What couldn't you do last week?" },
              { q: "Bir yıl sonra Türkçe ne yapabileceksin?", sample: "Türk dizilerini altyazısız izleyebileceğim.", en: "What will you be able to do in Turkish in a year?" }
            ]
          }
        ]
      },

      /* ---------------- 5. Ders: Gereklilik ---------------- */
      {
        title: "Taşınmak İçin Ne Yapmalıyım?",
        summary: "-malı / -meli · lazım, gerek · Taşınma günü",
        intro: "Marie, Ayşe'nin evine taşınıyor! Ama yapacak çok iş var. Bu derste tavsiye vermeyi ve bir şeyin gerekli olduğunu söylemeyi öğreneceğiz: <b>Kolileri hazırlamalısın. Bir nakliyeci çağırmam lazım.</b>",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "ayse",
            leftText: "Ne yapmalıyım?",
            rightText: "Önce koli lazım!",
            caption: "Marie cumartesi taşınıyor ve Ayşe'den yardım istiyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            items: [
              { tr: "koli", kind: "isim", en: "cardboard box", ex: "Kitaplarımı üç koliye koydum.", exEn: "I put my books into three boxes." },
              { tr: "bant", kind: "isim", en: "tape", ex: "Kolileri bantla kapatmalısın.", exEn: "You should close the boxes with tape." },
              { tr: "kırılmak", kind: "fiil", en: "to break, to get broken", ex: "Dikkat et, bu bardaklar kolay kırılır!", exEn: "Be careful, these glasses break easily!" },
              { tr: "taşımak", kind: "fiil", en: "to carry", ex: "Bu dolabı iki kişi taşıyabilir.", exEn: "Two people can carry this wardrobe." },
              { tr: "boşaltmak", kind: "fiil", en: "to empty, to clear out", ex: "Eski evi cumaya kadar boşaltmalıyım.", exEn: "I must clear out the old flat by Friday." },
              { tr: "nakliyeci", kind: "isim", en: "removal company, movers", ex: "Nakliyeci eşyaları cumartesi sabah taşıyacak.", exEn: "The movers will carry the furniture on Saturday morning." },
              { tr: "sözleşme", kind: "isim", en: "contract", ex: "Ev sahibiyle kira sözleşmesi imzalamalısın.", exEn: "You must sign a rental contract with the landlord." },
              { tr: "depozito", kind: "isim", en: "deposit", ex: "Depozito genellikle bir aylık kiradır.", exEn: "The deposit is usually one month's rent." },
              { tr: "ikamet izni", kind: "isim", en: "residence permit", ex: "Türkiye'de uzun süre yaşamak için ikamet izni lazım.", exEn: "To live in Turkey for a long time you need a residence permit." },
              { tr: "kapıcı", kind: "isim", en: "building caretaker, doorman", ex: "Kapıcımız her sabah kapıya ekmek bırakır.", exEn: "Our caretaker leaves bread at the door every morning." }
            ]
          },
          {
            type: "note",
            title: "Dikkat: taşınmak ve taşımak",
            text: "<b>taşınmak</b> = başka bir eve gitmek (to move house): Cumartesi taşınıyorum.<br><b>taşımak</b> = bir şeyi bir yerden başka bir yere götürmek (to carry): Kolileri taşıyorum."
          },
          {
            type: "table",
            title: "-malı / -meli: tavsiye ve gereklilik",
            intro: "Kök + <b>-malı / -meli</b> + kişi eki. Anlamı: <i>should / must</i>. Burada t → d değişmez: git<b>meli</b>yim.",
            head: ["Kişi", "yapmak", "gitmek", "beklemek"],
            rows: [
              ["ben", "yap<b>malıyım</b>", "git<b>meliyim</b>", "bekle<b>meliyim</b>"],
              ["sen", "yap<b>malısın</b>", "git<b>melisin</b>", "bekle<b>melisin</b>"],
              ["o", "yap<b>malı</b>", "git<b>meli</b>", "bekle<b>meli</b>"],
              ["biz", "yap<b>malıyız</b>", "git<b>meliyiz</b>", "bekle<b>meliyiz</b>"],
              ["siz", "yap<b>malısınız</b>", "git<b>melisiniz</b>", "bekle<b>melisiniz</b>"],
              ["onlar", "yap<b>malılar</b>", "git<b>meliler</b>", "bekle<b>meliler</b>"]
            ]
          },
          {
            type: "table",
            title: "Olumsuz ve soru",
            intro: "Olumsuzda önce <b>-ma / -me</b>, sonra <b>-malı / -meli</b> gelir: unut<b>mamalı</b>sın (you shouldn't forget).",
            head: ["Kişi", "Olumsuz", "Soru"],
            rows: [
              ["ben", "unut<b>mamalıyım</b>", "Ne yap<b>malıyım</b>?"],
              ["sen", "unut<b>mamalısın</b>", "Gitmeli <b>misin</b>?"],
              ["o", "unut<b>mamalı</b>", "Beklemeli <b>mi</b>?"],
              ["biz", "unut<b>mamalıyız</b>", "Erken kalkmalı <b>mıyız</b>?"],
              ["siz", "unut<b>mamalısınız</b>", "Bunu imzalamalı <b>mısınız</b>?"],
              ["onlar", "unut<b>mamalılar</b>", "Gelmeliler <b>mi</b>?"]
            ]
          },
          {
            type: "table",
            title: "lazım ve gerekiyor",
            intro: "Fiilin <b>-mak / -mek</b> hâli bir isim gibidir: gitmek → <b>gitme</b>. Ona A1'deki iyelik eklerini ekleriz (arabam, araban, arabası gibi): gitme<b>m</b>, gitme<b>n</b>, gitme<b>si</b>… Sonra <b>lazım</b> ya da <b>gerekiyor</b> deriz.",
            head: ["Kişi", "lazım", "gerekiyor"],
            rows: [
              ["ben", "gitme<b>m</b> lazım", "gitme<b>m</b> gerekiyor"],
              ["sen", "gitme<b>n</b> lazım", "gitme<b>n</b> gerekiyor"],
              ["o", "gitme<b>si</b> lazım", "gitme<b>si</b> gerekiyor"],
              ["biz", "gitme<b>miz</b> lazım", "gitme<b>miz</b> gerekiyor"],
              ["siz", "gitme<b>niz</b> lazım", "gitme<b>niz</b> gerekiyor"],
              ["onlar", "gitme<b>leri</b> lazım", "gitme<b>leri</b> gerekiyor"]
            ]
          },
          {
            type: "note",
            title: "İsimlerle: Bana koli lazım",
            text: "Bir eşyaya ihtiyacımız varsa: kime (<b>-a / -e</b>) + ne + <b>lazım</b>.<br><b>Bana</b> bir koli lazım. · <b>Sana</b> ne lazım? · <b>Marie'ye</b> bant lazım. · Ekmek lazım mı?<br>Olumsuz: <b>Gerek yok.</b> · Teşekküre gerek yok! (No need to thank me!)"
          },
          {
            type: "table",
            title: "Hangisini kullanalım?",
            wrap: true,
            head: ["Yapı", "Ne anlatır?", "Örnek"],
            rows: [
              ["<b>-malı / -meli</b>", "Tavsiye, fikir: bence böyle yapmak doğru", "Bence bu evi tutmalısın. · Daha çok su içmelisin."],
              ["<b>lazım / gerekiyor</b>", "İhtiyaç, yapılması gereken iş", "Yarın bankaya gitmem lazım. · Depozito vermemiz gerekiyor."],
              ["<b>-mak zorunda</b>", "Başka seçenek yok", "Pazartesi işe gitmek zorundayım."]
            ]
          },
          {
            type: "note",
            title: "Günlük konuşmada",
            text: "Kendi işlerimizi anlatırken Türkler en çok <b>lazım</b> ve <b>gerekiyor</b> der: “Kusura bakma, gitmem lazım!” (Sorry, I've got to go!) Başkasına tavsiye verirken <b>-malısın</b> çok doğaldır: “Bu filmi mutlaka izlemelisin!”"
          },
          {
            type: "reading",
            variant: "ad",
            title: "Marie'nin yapılacaklar listesi",
            paragraphs: [
              { tr: "<b>CUMARTESİYE KADAR</b>", en: "BY SATURDAY" },
              { tr: "☐ Marketten koli ve bant almalıyım.", en: "☐ I must get boxes and tape from the supermarket." },
              { tr: "☐ Bardakları gazeteye sarmalıyım. Kolay kırılırlar!", en: "☐ I must wrap the glasses in newspaper. They break easily!" },
              { tr: "☐ Nakliyeciyi aramam lazım.", en: "☐ I need to call the movers." },
              { tr: "☐ Sözleşmeyi imzalamam ve depozito vermem gerekiyor.", en: "☐ I need to sign the contract and pay the deposit." },
              { tr: "☐ İkamet iznim için yeni adresimi bildirmeliyim.", en: "☐ I must report my new address for my residence permit." },
              { tr: "☐ Eski evi boşaltmalıyım ve anahtarı vermeliyim.", en: "☐ I must clear out the old flat and hand over the key." }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Taşınma planı",
            left: "marie",
            lines: [
              { who: "marie", tr: "Ayşe, cumartesi taşınıyorum ama çok işim var. Ne yapmalıyım?", en: "Ayşe, I'm moving on Saturday but I have so much to do. What should I do?" },
              { who: "ayse", tr: "Önce kolileri hazırlamalısın. Kaç koli lazım?", en: "First you should get the boxes ready. How many boxes do you need?" },
              { who: "marie", tr: "Bilmiyorum… Çok kitabım var. Belki on koli lazım.", en: "I don't know… I have a lot of books. Maybe I need ten boxes." },
              { who: "ayse", tr: "Marketten koli alabilirsin, genellikle bedava verirler. Bant da lazım.", en: "You can get boxes from the supermarket, they usually give them for free. You need tape too." },
              { who: "marie", tr: "Tamam. Bardaklarım ve tabaklarım da var. Kolay kırılırlar.", en: "OK. I also have glasses and plates. They break easily." },
              { who: "ayse", tr: "Onları gazeteye sarmalısın.", en: "You should wrap them in newspaper." },
              { who: "marie", tr: "İyi fikir! Peki eşyaları nasıl taşıyacağım? Dolabım çok ağır.", en: "Good idea! But how will I carry the furniture? My wardrobe is very heavy." },
              { who: "ayse", tr: "Bir nakliyeci çağırman lazım. Ben sana bir numara veririm.", en: "You need to call a removal company. I'll give you a number." },
              { who: "marie", tr: "Süper. Ev sahibiyle de konuşmam gerekiyor mu?", en: "Super. Do I need to talk to the landlord too?" },
              { who: "ayse", tr: "Evet, kira sözleşmesini imzalaman lazım. Depozito da vermen gerekiyor, bir aylık kira.", en: "Yes, you need to sign the rental contract. You also need to pay a deposit, one month's rent." },
              { who: "marie", tr: "Bir de ikamet iznim için yeni adresimi bildirmeliyim, değil mi?", en: "And I must report my new address for my residence permit, right?" },
              { who: "ayse", tr: "Evet, bunu hiç unutmamalısın! Çok önemli.", en: "Yes, you mustn't forget that! It's very important." },
              { who: "marie", tr: "Of, çok iş var!", en: "Oof, that's a lot of work!" },
              { who: "ayse", tr: "Merak etme, cumartesi ben de yardım ederim. Kapıcımız Ali Bey de yardım eder.", en: "Don't worry, I'll help on Saturday too. Our caretaker Ali Bey will help as well." },
              { who: "marie", tr: "Kapıcı mı? O ne iş yapar?", en: "A caretaker? What does he do?" },
              { who: "ayse", tr: "Binayı temizler, çöpleri toplar, bazen sabah ekmek getirir. Türkiye'de birçok apartmanda kapıcı var.", en: "He cleans the building, collects the rubbish, sometimes brings bread in the morning. Many apartment buildings in Turkey have a caretaker." },
              { who: "marie", tr: "Ne güzel! O zaman Ali Bey'e bir kutu çikolata almalıyım!", en: "How nice! Then I should buy Ali Bey a box of chocolates!" }
            ]
          },
          {
            type: "phrases",
            title: "Tavsiye ver",
            ask: "tom",
            answer: "ayse",
            items: [
              { label: "Yorgunluk", q: "Çok yorgunum.", a: "Bu akşam erken yatmalısın.", en: "I'm very tired. – You should go to bed early tonight." },
              { label: "Türkçe", q: "Türkçe dinlemek benim için çok zor.", a: "Her gün Türkçe dizi izlemelisin!", en: "Listening in Turkish is very hard for me. –You should watch a Turkish series every day!" },
              { label: "Kira", q: "Kiram çok yüksek.", a: "Bir ev arkadaşı bulmalısın.", en: "My rent is very high. – You should find a flatmate." },
              { label: "Sınav", q: "Yarın sınavım var.", a: "O zaman bu akşam çalışman lazım!", en: "I have an exam tomorrow. – Then you need to study tonight!" },
              { label: "Baş ağrısı", q: "Başım ağrıyor.", a: "Biraz dinlenmelisin. Çok bilgisayara bakmamalısın.", en: "I have a headache. – You should rest a bit. You shouldn't look at the computer so much." },
              { label: "Acele", q: "Saat kaç? Eyvah, gitmem lazım!", a: "Tamam, görüşürüz!", en: "What time is it? Oh no, I've got to go! – OK, see you!" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 1: Hangisi doğru?",
            items: [
              { q: "Sen daha çok su ___.", options: ["içmelisin", "içmalısın", "içmelsin"], answer: "içmelisin" },
              { q: "Biz yarın erken ___.", options: ["kalkmeliyiz", "kalkmalıyız", "kalkmalıyiz"], answer: "kalkmalıyız" },
              { q: "Pasaportunu ___!", options: ["unutmamalısın", "unutmalımasın", "unutmamelisin"], answer: "unutmamalısın" },
              { q: "Yarın bankaya ___ lazım.", options: ["gitmem", "gitmeli", "giderim"], answer: "gitmem" },
              { q: "Marie'nin sözleşmeyi ___ gerekiyor.", options: ["imzalaması", "imzalaman", "imzalamalı"], answer: "imzalaması" },
              { q: "___ bir koli lazım.", options: ["Ben", "Bana", "Benim"], answer: "Bana" },
              { q: "Siz doktora ___.", options: ["gitmelisiniz", "gitmelersiniz", "gidmelisiniz"], answer: "gitmelisiniz" },
              { q: "– Yardım edeyim mi? – Teşekkürler, ___.", options: ["gerek yok", "gerekiyor", "lazım"], answer: "gerek yok" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Ne dersin?",
            intro: "Durumu oku ve en uygun cümleyi seç.",
            items: [
              { q: "Arkadaşın çok öksürüyor. Ona tavsiye ver.", options: ["Doktora gitmelisin.", "Doktora gittin.", "Doktora gidebilirim."], answer: "Doktora gitmelisin." },
              { q: "Saat geç oldu, eve gitmek istiyorsun.", options: ["Gitmen lazım.", "Kusura bakma, gitmem lazım.", "Gitmeliler."], answer: "Kusura bakma, gitmem lazım." },
              { q: "Arkadaşın harika bir film izledi ve sana anlatıyor. O ne der?", options: ["Bu filmi mutlaka izlemelisin!", "Bu filmi izlememelisin.", "Bu filmi izlemem lazım."], answer: "Bu filmi mutlaka izlemelisin!" },
              { q: "Taşınıyorsun ve hiç kolin yok.", options: ["Bana koli lazım.", "Koliye gerek yok.", "Koli kırılır."], answer: "Bana koli lazım." }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne yapmalı?",
            intro: "Öğretmenin bir durum anlatıyor, sen tavsiye veriyorsun. Sonra kendi işlerini <b>lazım / gerekiyor</b> ile anlat.",
            items: [
              { q: "Bu hafta ne yapman lazım?", sample: "Faturaları ödemem ve alışveriş yapmam lazım.", en: "What do you need to do this week?" },
              { q: "Türkçeyi daha hızlı öğrenmek için ne yapmalıyım?", sample: "Her gün yeni kelimeler öğrenmelisin.", en: "What should I do to learn Turkish faster?" },
              { q: "Sağlıklı olmak için ne yapmalıyız?", sample: "Spor yapmalıyız ve çok şeker yememeliyiz.", en: "What should we do to stay healthy?" },
              { q: "Taşınmadan önce neler gerekiyor?", sample: "Koli, bant ve bir nakliyeci gerekiyor.", en: "What do you need before moving?" },
              { q: "Senin ülkende yabancılar için ne gerekiyor?", sample: "Vize ve ikamet izni almaları gerekiyor.", en: "What do foreigners need in your country?" },
              { q: "İstanbul'a gelen bir turist ne yapmalı?", sample: "Vapura binmeli ve balık ekmek yemeli!", en: "What should a tourist in Istanbul do?" },
              { q: "Bir iş görüşmesinde ne yapmamalıyız?", sample: "Geç kalmamalıyız.", en: "What shouldn't we do at a job interview?" },
              { q: "Yarın sabah kaçta kalkman gerekiyor?", sample: "Yedide kalkmam gerekiyor.", en: "What time do you need to get up tomorrow?" },
              { q: "Bugün evde ne lazım? Ne alman lazım?", sample: "Süt ve yumurta lazım.", en: "What's needed at home today? What do you need to buy?" },
              { q: "Hangi şeyi yapmak zorundasın ama hiç sevmezsin?", sample: "Bulaşık yıkamak zorundayım ama hiç sevmem!", en: "What do you have to do but don't like at all?" }
            ]
          }
        ]
      },

      /* ---------------- 6. Ders: Emir kipi ---------------- */
      {
        title: "Domatesleri Doğra!",
        summary: "Emir: gel!, gelin!, gelme!, gelsin! · Yemek tarifi",
        intro: "Ayşe, Marie'ye Türklerin en sevdiği kahvaltılardan birini öğretiyor: menemen! Bu derste birine ne yapacağını söylemeyi, yani emir ve talimat vermeyi öğreneceğiz: <b>Domatesleri doğra! Yumurtaları ekleyin!</b>",
        blocks: [
          {
            type: "scene",
            left: "ayse",
            right: "marie",
            leftText: "Domatesleri doğra!",
            rightText: "Tamam, şef!",
            caption: "Ayşe ve Marie birlikte menemen yapıyor.",
            setting: "cafe"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Mutfak kelimeleri. Örnek cümleler emir kipiyle yazıldı.",
            items: [
              { tr: "malzeme", kind: "isim", en: "ingredient; material", ex: "Önce bütün malzemeleri masaya koy.", exEn: "First put all the ingredients on the table." },
              { tr: "tencere", kind: "isim", en: "cooking pot, saucepan", ex: "Makarnayı büyük bir tencerede pişirin.", exEn: "Cook the pasta in a big pot." },
              { tr: "tava", kind: "isim", en: "frying pan", ex: "Tavaya biraz zeytinyağı koy.", exEn: "Put a little olive oil in the pan." },
              { tr: "doğramak", kind: "fiil", en: "to chop", ex: "Domatesleri küçük küçük doğra.", exEn: "Chop the tomatoes into small pieces." },
              { tr: "soymak", kind: "fiil", en: "to peel", ex: "Önce patatesleri soyun.", exEn: "First peel the potatoes." },
              { tr: "karıştırmak", kind: "fiil", en: "to stir, to mix", ex: "Çorbayı yavaş yavaş karıştır.", exEn: "Stir the soup slowly." },
              { tr: "çırpmak", kind: "fiil", en: "to whisk, to beat", ex: "Yumurtaları bir kasede çırpın.", exEn: "Beat the eggs in a bowl." },
              { tr: "eklemek", kind: "fiil", en: "to add", ex: "Biraz tuz ve karabiber ekle.", exEn: "Add a little salt and black pepper." },
              { tr: "dökmek", kind: "fiil", en: "to pour; to spill", ex: "Dikkat et, suyu yere dökme!", exEn: "Careful, don't spill the water on the floor!" },
              { tr: "kızartmak", kind: "fiil", en: "to fry", ex: "Patatesleri sıcak yağda kızartın.", exEn: "Fry the potatoes in hot oil." }
            ]
          },
          {
            type: "table",
            title: "Emir: sen ve siz",
            intro: "<b>sen</b> için fiilin kökü yeterli: gel<s>mek</s> → <b>Gel!</b><br><b>siz</b> için (kibar ya da birden çok kişi) kökten sonra <b>-ın / -in / -un / -ün</b> gelir. Ünlüyle biten köke <b>y</b> girer: oku<b>y</b>un.",
            head: ["Fiil", "sen (arkadaş, aile)", "siz (kibar / birden çok kişi)"],
            rows: [
              ["gelmek", "Gel!", "Gel<b>in</b>!"],
              ["oturmak", "Otur!", "Otur<b>un</b>!"],
              ["bakmak", "Bak!", "Bak<b>ın</b>!"],
              ["dönmek", "Dön!", "Dön<b>ün</b>!"],
              ["okumak", "Oku!", "Oku<b>yun</b>!"],
              ["beklemek", "Bekle!", "Bekle<b>yin</b>!"],
              ["yemek", "Ye!", "Ye<b>yin</b>!"],
              ["gitmek", "Git!", "Gi<b>d</b><b>in</b>! (t → d)"]
            ]
          },
          {
            type: "note",
            title: "Hatırlıyor musun?",
            text: "A1'de yol tarifi verirken emir kipini zaten kullandık: Düz <b>gidin</b>, sağa <b>dönün</b>! Şimdi kuralını öğreniyoruz."
          },
          {
            type: "table",
            title: "Olumsuz: Yapma!",
            intro: "Kök + <b>-ma / -me</b>. siz için <b>-mayın / -meyin</b>.",
            head: ["sen", "siz"],
            rows: [
              ["Gel<b>me</b>!", "Gel<b>meyin</b>!"],
              ["Yap<b>ma</b>!", "Yap<b>mayın</b>!"],
              ["Unut<b>ma</b>!", "Unut<b>mayın</b>!"],
              ["Çok karıştır<b>ma</b>!", "Çok karıştır<b>mayın</b>!"],
              ["Korkma!", "Kork<b>mayın</b>!"]
            ]
          },
          {
            type: "note",
            title: "Daha resmî: -ınız / -iniz",
            text: "Tabelalarda, formlarda ve yazılı talimatlarda <b>-ınız / -iniz</b> görürsün: Lütfen bekle<b>yiniz</b>. Kapıyı kapat<b>ınız</b>. Sigara içme<b>yiniz</b>. Konuşurken genellikle <b>-ın / -in</b> yeterli."
          },
          {
            type: "table",
            title: "O ve onlar için: -sın / -sınlar",
            intro: "Üçüncü kişiye emir: “Let him / her / them…” Kök + <b>-sın / -sin / -sun / -sün</b>, onlar için <b>-sınlar</b>.",
            head: ["Cümle", "Anlamı"],
            rows: [
              ["Ali Bey bekle<b>sin</b>, ben şimdi meşgulüm.", "Let Ali Bey wait, I'm busy now."],
              ["Menemen kısık ateşte piş<b>sin</b>.", "Let the menemen cook on low heat."],
              ["Çocuklar bahçede oyna<b>sınlar</b>.", "Let the children play in the garden."],
              ["Herkes otur<b>sun</b>, ders başlıyor!", "Everyone sit down, the lesson is starting!"]
            ]
          },
          {
            type: "note",
            title: "Emri yumuşatmak",
            text: "Emir bazen kaba duyulabilir. Yumuşatmak için şunları kullanırız:<br><b>lütfen</b>: Lütfen oturun. · <b>hadi</b>: Hadi gel! (Come on!) · <b>bir</b>: Şuna bir bak! (Just have a look!)<br>Ya da 2. dersteki gibi soru sorarız: Kapıyı kapatır mısın?<br>Arkadaşlar arasında <b>-sana / -sene</b> çok yaygın: Gel<b>sene</b>! (Come on, come!) · Bak<b>sana</b>! (Hey, look!)"
          },
          {
            type: "wordGroups",
            title: "Ayşe'nin menemeni: malzemeler",
            groups: [
              {
                title: "İki kişilik",
                words: [
                  { tr: "3 domates", en: "3 tomatoes" },
                  { tr: "2 sivri biber", en: "2 long green peppers" },
                  { tr: "3 yumurta", en: "3 eggs" },
                  { tr: "zeytinyağı", en: "olive oil" },
                  { tr: "tuz, karabiber", en: "salt, black pepper" },
                  { tr: "1 soğan", desc: "isterseniz!", en: "1 onion (if you like!)" }
                ]
              }
            ]
          },
          {
            type: "reading",
            title: "Tarif: Menemen nasıl yapılır?",
            intro: "Tariflerde genellikle <b>siz</b> ile emir kullanılır. Bütün emirleri bul!",
            paragraphs: [
              { tr: "<b>1.</b> Biberleri küçük küçük <b>doğrayın</b>. Domatesleri <b>soyun</b> ve onları da <b>doğrayın</b>.", en: "1. Chop the peppers into small pieces. Peel the tomatoes and chop them too." },
              { tr: "<b>2.</b> Tavaya biraz zeytinyağı <b>dökün</b>. Biberleri <b>ekleyin</b> ve beş dakika <b>pişirin</b>.", en: "2. Pour a little olive oil into the pan. Add the peppers and cook for five minutes." },
              { tr: "<b>3.</b> Domatesleri <b>ekleyin</b> ve <b>karıştırın</b>. Kısık ateşte on dakika pişsin.", en: "3. Add the tomatoes and stir. Let it cook on low heat for ten minutes." },
              { tr: "<b>4.</b> Yumurtaları bir kasede <b>çırpın</b>, sonra tavaya <b>ekleyin</b>. Çok <b>karıştırmayın</b>!", en: "4. Beat the eggs in a bowl, then add them to the pan. Don't stir too much!" },
              { tr: "<b>5.</b> İki dakika sonra tavayı ocaktan <b>alın</b>. Tuz ve karabiber <b>ekleyin</b>.", en: "5. After two minutes take the pan off the stove. Add salt and black pepper." },
              { tr: "<b>6.</b> Taze ekmekle hemen <b>yiyin</b>. Afiyet olsun!", en: "6. Eat it right away with fresh bread. Enjoy your meal!" }
            ]
          },
          {
            type: "note",
            title: "Büyük tartışma: Soğanlı mı, soğansız mı?",
            text: "Türkiye'de herkesin bir fikri var: Menemene soğan konur mu? Bazı insanlar her zaman soğanlı yapar, bazıları asla soğan koymaz. Sen hangisini seversin?<br><b>soğanlı</b> = with onion · <b>soğansız</b> = without onion. Bu ekleri 8. derste öğreneceğiz."
          },
          {
            type: "dialogue",
            title: "Diyalog: Mutfakta",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Marie, bugün sana menemen yapmayı öğreteceğim. Önce ellerini yıka!", en: "Marie, today I'll teach you how to make menemen. First wash your hands!" },
              { who: "marie", tr: "Yıkadım! Şimdi ne yapayım?", en: "Done! What shall I do now?" },
              { who: "ayse", tr: "Şu biberleri al ve küçük küçük doğra.", en: "Take those peppers and chop them into small pieces." },
              { who: "marie", tr: "Böyle mi?", en: "Like this?" },
              { who: "ayse", tr: "Evet, çok güzel. Dikkat et, bıçak çok keskin!", en: "Yes, very good. Careful, the knife is very sharp!" },
              { who: "marie", tr: "Domatesleri de doğrayayım mı?", en: "Shall I chop the tomatoes too?" },
              { who: "ayse", tr: "Önce soy, sonra doğra. Bak, böyle.", en: "Peel them first, then chop. Look, like this." },
              { who: "marie", tr: "Soğan yok mu? Fransa'da omlete soğan koyarız.", en: "No onion? In France we put onion in an omelette." },
              { who: "ayse", tr: "Ah, büyük soru! Bazı insanlar menemene soğan koyar, bazıları asla koymaz. Ben koymam!", en: "Ah, the big question! Some people put onion in menemen, some never do. I don't!" },
              { who: "marie", tr: "Ha ha, tamam. Soğansız yapalım.", en: "Ha ha, OK. Let's make it without onion." },
              { who: "ayse", tr: "Şimdi tavaya zeytinyağı dök. Çok dökme, biraz yeter.", en: "Now pour olive oil into the pan. Don't pour too much, a little is enough." },
              { who: "marie", tr: "Biberleri ekliyorum… Sonra?", en: "I'm adding the peppers… Then?" },
              { who: "ayse", tr: "Sonra domatesleri ekle ve karıştır. Kısık ateşte biraz pişsin.", en: "Then add the tomatoes and stir. Let it cook a bit on low heat." },
              { who: "marie", tr: "Yumurtaları ne zaman ekleyeceğim?", en: "When will I add the eggs?" },
              { who: "ayse", tr: "On dakika sonra. Şimdi yumurtaları çırp. Ama tavada çok karıştırma!", en: "In ten minutes. Now beat the eggs. But don't stir too much in the pan!" },
              { who: "marie", tr: "Mmm, çok güzel kokuyor!", en: "Mmm, it smells great!" },
              { who: "ayse", tr: "Hadi, ekmeği getir ve otur. Afiyet olsun!", en: "Come on, bring the bread and sit down. Enjoy!" },
              { who: "marie", tr: "Ellerine sağlık, Ayşe!", en: "Bless your hands, Ayşe! (said to the cook)" },
              { who: "ayse", tr: "Senin de ellerine sağlık, birlikte yaptık!", en: "Bless yours too, we made it together!" }
            ]
          },
          {
            type: "table",
            title: "Hayatta emir kipi",
            wrap: true,
            head: ["Kim söylüyor?", "Ne diyor?"],
            rows: [
              ["Öğretmen", "Kitaplarınızı <b>açın</b> ve on ikinci sayfaya <b>bakın</b>. <b>Dinleyin</b> ve <b>tekrar edin</b>."],
              ["Anne", "Montunu <b>giy</b>, dışarısı soğuk! Geç <b>kalma</b>!"],
              ["Doktor", "Bu ilacı günde iki kez <b>için</b>. Üç gün <b>dinlenin</b>."],
              ["Tabela", "Lütfen çimlere <b>basmayınız</b>. · <b>İtiniz</b> / <b>Çekiniz</b> (kapılarda)"],
              ["Arkadaş", "Hadi, bizimle <b>gelsene</b>! <b>Merak etme</b>, çok eğlenceli olacak."]
            ]
          },
          {
            type: "phrases",
            title: "Her gün duyacağın kalıplar",
            ask: "ayse",
            answer: "marie",
            items: [
              { label: "Yemekte", q: "Afiyet olsun!", a: "Teşekkürler, ellerine sağlık!", en: "Enjoy your meal! – Thanks, bless your hands! (to the cook)" },
              { label: "Çalışana", q: "Kolay gelsin!", a: "Sağ ol!", en: "May it be easy! (to someone working) – Thanks!" },
              { label: "Vedalaşırken", q: "Kendine iyi bak!", a: "Sen de!", en: "Take care of yourself! – You too!" },
              { label: "Yemek hazır", q: "Hadi gel, yemek hazır!", a: "Geliyorum!", en: "Come on, dinner's ready! – I'm coming!" },
              { label: "Acele", q: "Bekle, ben de geliyorum!", a: "Tamam, acele etme!", en: "Wait, I'm coming too! – OK, don't rush!" },
              { label: "Endişe", q: "Yarın sınavım var, çok korkuyorum.", a: "Korkma, sen çok iyisin!", en: "I have an exam tomorrow, I'm so scared. – Don't be scared, you're very good!" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: siz için emir",
            intro: "Doğru eki seç: <b>-ın, -in, -un, -ün</b> ya da ünlüden sonra <b>-yın, -yin…</b>",
            options: ["-in", "-ın", "-yin"],
            items: [
              { word: "gel", options: ["-ın", "-in", "-yin"], answer: "-in" },
              { word: "otur", options: ["-un", "-ın", "-yun"], answer: "-un" },
              { word: "oku", options: ["-un", "-yun", "-yın"], answer: "-yun" },
              { word: "bekle", options: ["-in", "-yin", "-yın"], answer: "-yin" },
              { word: "bak", options: ["-ın", "-in", "-un"], answer: "-ın" },
              { word: "dön", options: ["-ün", "-in", "-un"], answer: "-ün" },
              { word: "ye", options: ["-in", "-yin", "-yın"], answer: "-yin" },
              { word: "yaz", options: ["-ın", "-in", "-yın"], answer: "-ın" },
              { word: "iç", options: ["-ın", "-in", "-ün"], answer: "-in" },
              { word: "söyle", options: ["-in", "-yin", "-yün"], answer: "-yin" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Ne dersin?",
            items: [
              { q: "Arkadaşına: “Pencereyi ___, çok sıcak!”", options: ["aç", "açsın", "açınız"], answer: "aç" },
              { q: "Öğretmen sınıfa: “Kitaplarınızı ___.”", options: ["aç", "açın", "açsın"], answer: "açın" },
              { q: "Annen sana: “Çay çok sıcak, ___!”", options: ["dokunma", "dokunmasın", "dokunmayınız"], answer: "dokunma" },
              { q: "Doktor hastaya: “Bu ilacı günde iki kez ___.”", options: ["iç", "için", "içsin"], answer: "için" },
              { q: "“Ali Bey ___, ben şimdi meşgulüm.”", options: ["bekle", "beklesin", "bekleyin"], answer: "beklesin" },
              { q: "Tabelada: “Lütfen sigara ___.”", options: ["içmeyiniz", "içmiyiniz", "içmezsiniz"], answer: "içmeyiniz" },
              { q: "Arkadaşına: “Hadi, sen de bizimle ___!”", options: ["gelsene", "gelsinler", "gelmeyin"], answer: "gelsene" },
              { q: "Öğretmen: “Çocuklar, gürültü ___!”", options: ["yapma", "yapmayın", "yapmasın"], answer: "yapmayın" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Bana anlat!",
            intro: "Emir kipiyle cevap ver. Tarif ve tavsiyelerde öğretmenine adım adım anlat.",
            items: [
              { q: "Sabah kahveni nasıl yaparsın? Bana adım adım anlat.", sample: "Suyu kaynat, fincana bir kaşık kahve koy ve karıştır.", en: "How do you make your morning coffee? Tell me step by step." },
              { q: "Senin ülkenden bir yemeğin tarifini ver.", sample: "Patatesleri soyun, doğrayın ve kızartın…", en: "Give a recipe from your country." },
              { q: "Evine nasıl gelirim? Yol tarifi ver.", sample: "Metroya binin, Kadıköy'de inin ve sola dönün.", en: "How do I get to your home? Give directions." },
              { q: "Türkçe öğrenen bir arkadaşına üç tavsiye ver.", sample: "Her gün dizi izle! Kelimeleri yaz! Korkma, konuş!", en: "Give three tips to a friend learning Turkish." },
              { q: "Sınıfta öğretmen ne der?", sample: "Kitaplarınızı açın. Dinleyin. Tekrar edin.", en: "What does a teacher say in class?" },
              { q: "Annen sana sık sık ne der?", sample: "Montunu giy! Geç yatma!", en: "What does your mother often tell you?" },
              { q: "Kütüphanede hangi kurallar var?", sample: "Konuşmayın. Telefonla konuşmayın. Yemek yemeyin.", en: "What are the rules in a library?" },
              { q: "Arkadaşın çok stresli. Ona ne dersin?", sample: "Biraz dinlen! Yürüyüşe çık! Merak etme!", en: "Your friend is very stressed. What do you say?" },
              { q: "Sağlıklı yaşam için üç kural söyle.", sample: "Çok su için. Spor yapın. Geç yatmayın.", en: "Give three rules for a healthy life." },
              { q: "Biri yemek yaptı. Ne dersin? Biri çalışıyor. Ne dersin?", sample: "Ellerine sağlık! / Kolay gelsin!", en: "Someone cooked. What do you say? Someone is working. What do you say?" }
            ]
          }
        ]
      },

      /* ---------------- 7. Ders: Karşılaştırma ---------------- */
      {
        title: "İstanbul mu, İzmir mi?",
        summary: "Karşılaştırma: daha, en, kadar · Şehirler",
        intro: "Tom İstanbul'u, Ayşe ise İzmir'i çok seviyor. Hangisi daha güzel? Bu derste iki şeyi karşılaştırmayı ve bir şeyin “en” olduğunu söylemeyi öğreneceğiz: <b>İstanbul İzmir'den daha kalabalık. Türkiye'nin en büyük şehri İstanbul.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "İstanbul daha güzel!",
            rightText: "Hayır, İzmir daha güzel!",
            caption: "Tom ve Ayşe en güzel şehri tartışıyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            items: [
              { tr: "kalabalık", kind: "sıfat", en: "crowded; (isim) crowd", ex: "Akşam metro çok kalabalık olur.", exEn: "The metro gets very crowded in the evening." },
              { tr: "nüfus", kind: "isim", en: "population", ex: "İstanbul'un nüfusu yaklaşık on beş milyon.", exEn: "Istanbul's population is about fifteen million." },
              { tr: "tarihî", kind: "sıfat", en: "historic", ex: "Sultanahmet çok tarihî bir yer.", exEn: "Sultanahmet is a very historic place." },
              { tr: "sahil", kind: "isim", en: "seaside, coast, waterfront", ex: "İzmir'de akşamları sahilde yürürüz.", exEn: "In İzmir we walk by the sea in the evenings." },
              { tr: "semt", kind: "isim", en: "district, neighbourhood", ex: "Kadıköy çok canlı bir semt.", exEn: "Kadıköy is a very lively neighbourhood." },
              { tr: "köy", kind: "isim", en: "village", ex: "Dedem bir köyde yaşıyor. Köy şehirden daha sessiz.", exEn: "My grandpa lives in a village. The village is quieter than the city." },
              { tr: "kasaba", kind: "isim", en: "small town", ex: "Kasaba köyden büyük, şehirden küçük.", exEn: "A town is bigger than a village and smaller than a city." },
              { tr: "stresli", kind: "sıfat", en: "stressful; stressed", ex: "Büyük şehirde hayat daha stresli.", exEn: "Life in a big city is more stressful." },
              { tr: "huzurlu", kind: "sıfat", en: "peaceful, calm", ex: "Köyde hayat çok huzurlu.", exEn: "Life in the village is very peaceful." },
              { tr: "sıcakkanlı", kind: "sıfat", en: "warm, friendly (people)", ex: "İzmirliler çok sıcakkanlı insanlar.", exEn: "People from İzmir are very warm people." }
            ]
          },
          {
            type: "table",
            title: "İki şeyi karşılaştırmak: -dan / -den daha",
            intro: "Karşılaştırdığımız şeye A1'deki <b>-dan / -den</b> eki gelir (Fıstıkçı Şahap'tan sonra <b>-tan / -ten</b>). Sonra <b>daha</b> + sıfat.<br><b>X, Y-den daha + sıfat</b>",
            head: ["Cümle", "Anlamı"],
            rows: [
              ["İstanbul İzmir'<b>den daha</b> kalabalık.", "Istanbul is more crowded than İzmir."],
              ["Köy şehir<b>den daha</b> huzurlu.", "The village is more peaceful than the city."],
              ["Tom Ayşe'<b>den daha</b> uzun.", "Tom is taller than Ayşe."],
              ["Uçak tren<b>den daha</b> hızlı.", "A plane is faster than a train."],
              ["Londra Paris'<b>ten daha</b> pahalı.", "London is more expensive than Paris."]
            ]
          },
          {
            type: "note",
            title: "İki kolaylık",
            text: "<b>1.</b> Türkçede sıfat hiç değişmez: büyük → <b>daha</b> büyük (bigger), güzel → <b>daha</b> güzel (more beautiful). -er / more yok!<br><b>2.</b> Cümlede <b>-dan / -den</b> varsa <b>daha</b> kullanmasak da olur: İstanbul İzmir'den kalabalık. İkisi de doğru."
          },
          {
            type: "table",
            title: "En: en büyük, en güzel",
            intro: "<b>en</b> + sıfat = the most / the …-est. Genellikle A1'deki isim tamlamasıyla kullanırız: Türkiye'<b>nin</b> en büyük şehr<b>i</b>.",
            head: ["Cümle", "Anlamı"],
            rows: [
              ["Türkiye'nin <b>en</b> kalabalık şehri İstanbul.", "Turkey's most crowded city is Istanbul."],
              ["Sınıfın <b>en</b> uzun öğrencisi Tom.", "The tallest student in the class is Tom."],
              ["Bence <b>en</b> güzel mevsim sonbahar.", "I think the most beautiful season is autumn."],
              ["Ailemizin <b>en</b> küçüğü Zeynep.", "The youngest in our family is Zeynep."],
              ["Hangisi <b>en</b> ucuz?", "Which one is the cheapest?"]
            ]
          },
          {
            type: "table",
            title: "kadar: … kadar (as … as)",
            intro: "İki şey aynıysa <b>kadar</b> kullanırız. Zamirlerde tamlayan eki gelir: <b>benim</b> kadar, <b>senin</b> kadar, <b>onun</b> kadar.",
            head: ["Cümle", "Anlamı"],
            rows: [
              ["Ankara İstanbul <b>kadar</b> kalabalık değil.", "Ankara isn't as crowded as Istanbul."],
              ["Marie Ayşe <b>kadar</b> hızlı konuşamaz.", "Marie can't speak as fast as Ayşe."],
              ["Ben <b>senin kadar</b> uzun değilim.", "I'm not as tall as you."],
              ["Bu çanta <b>onun kadar</b> pahalı.", "This bag is as expensive as that one."]
            ]
          },
          {
            type: "table",
            title: "Biraz daha, çok daha, daha az, en çok",
            head: ["Cümle", "Anlamı"],
            rows: [
              ["İzmir <b>çok daha</b> sakin.", "İzmir is much calmer."],
              ["Bu ceket <b>biraz daha</b> ucuz.", "This jacket is a bit cheaper."],
              ["Köyde <b>daha az</b> trafik var.", "There's less traffic in the village."],
              ["<b>Daha çok</b> çalışmalısın.", "You should work more."],
              ["<b>En çok</b> kebap severim.", "I like kebab the most."],
              ["<b>Daha</b> yavaş konuşur musunuz?", "Could you speak more slowly?"]
            ]
          },
          {
            type: "table",
            title: "Rakamlarla üç büyük şehir",
            intro: "Tabloya bak, sonra soruları cevapla.",
            head: ["", "İstanbul", "Ankara", "İzmir"],
            rows: [
              ["Nüfus (yaklaşık)", "15,7 milyon", "5,8 milyon", "4,5 milyon"],
              ["Deniz var mı?", "Evet, iki deniz!", "Hayır", "Evet"],
              ["Başkent mi?", "Hayır", "Evet", "Hayır"],
              ["Ünlü bir yeri", "Ayasofya", "Anıtkabir", "Saat Kulesi"]
            ]
          },
          {
            type: "mcq",
            title: "Tabloya göre cevapla",
            items: [
              { q: "Hangi şehir en kalabalık?", options: ["İstanbul", "Ankara", "İzmir"], answer: "İstanbul" },
              { q: "Ankara İzmir'den daha ___.", options: ["kalabalık", "küçük", "tarihî"], answer: "kalabalık" },
              { q: "Hangi şehirde deniz yok?", options: ["İstanbul", "Ankara", "İzmir"], answer: "Ankara" },
              { q: "İzmir Ankara ___ kalabalık değil.", options: ["en", "daha", "kadar"], answer: "kadar" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Hangisi daha güzel?",
            left: "tom",
            lines: [
              { who: "tom", tr: "Ayşe, haftaya İzmir'e gidiyorsun, değil mi? Neden İzmir'i bu kadar çok seviyorsun?", en: "Ayşe, you're going to İzmir next week, right? Why do you love İzmir so much?" },
              { who: "ayse", tr: "Çünkü İzmir dünyanın en güzel şehri!", en: "Because İzmir is the most beautiful city in the world!" },
              { who: "tom", tr: "Ha ha! Bence İstanbul daha güzel. İstanbul'da her şey var.", en: "Ha ha! I think Istanbul is more beautiful. Istanbul has everything." },
              { who: "ayse", tr: "Evet ama İstanbul çok kalabalık ve trafik çok kötü. İzmir çok daha huzurlu.", en: "Yes, but Istanbul is very crowded and the traffic is terrible. İzmir is much more peaceful." },
              { who: "tom", tr: "Ama İstanbul daha tarihî. Ayasofya, Topkapı Sarayı, Galata Kulesi…", en: "But Istanbul is more historic. Hagia Sophia, Topkapı Palace, Galata Tower…" },
              { who: "ayse", tr: "İzmir de tarihî! Efes İzmir'e çok yakın. Ve İzmir'in sahili harika. Akşamları Kordon'da yürürüz, gün batımını izleriz.", en: "İzmir is historic too! Ephesus is very close to İzmir. And İzmir's waterfront is wonderful. In the evenings we walk along the Kordon and watch the sunset." },
              { who: "tom", tr: "İstanbul'da da sahil var. Hem de iki deniz var!", en: "Istanbul has a waterfront too. And two seas!" },
              { who: "ayse", tr: "Doğru… Peki, hangisi daha ucuz?", en: "True… Well, which one is cheaper?" },
              { who: "tom", tr: "Bence İstanbul daha pahalı.", en: "I think Istanbul is more expensive." },
              { who: "ayse", tr: "Evet, İstanbul Türkiye'nin en pahalı şehri. Ayrıca İzmirliler çok sıcakkanlı. İstanbul'da insanlar daha stresli.", en: "Yes, Istanbul is Turkey's most expensive city. Also, people from İzmir are very warm. In Istanbul people are more stressed." },
              { who: "tom", tr: "Belki… Ama İstanbul'da daha çok iş var.", en: "Maybe… But there are more jobs in Istanbul." },
              { who: "ayse", tr: "Tamam, İstanbul büyük ve heyecanlı. Ama on yıl sonra ben İzmir'de yaşayacağım. Orada hayat daha yavaş.", en: "OK, Istanbul is big and exciting. But in ten years I'll live in İzmir. Life is slower there." },
              { who: "tom", tr: "O zaman ben de seni ziyarete gelirim!", en: "Then I'll come and visit you!" },
              { who: "ayse", tr: "Gel tabii! Sana İzmir'in en güzel kahvaltı yerlerini gösteririm.", en: "Of course, come! I'll show you İzmir's best breakfast places." }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Marie'nin e-postası",
            intro: "Marie annesine Paris ile İstanbul'u anlatıyor. Karşılaştırmaları bul!",
            paragraphs: [
              { tr: "Sevgili anneciğim, İstanbul'da üç ayım bitti! Bu şehir Paris'ten çok farklı. İstanbul Paris'ten çok daha büyük ve daha kalabalık. Nüfusu yaklaşık on beş milyon!", en: "Dear Mum, I've finished three months in Istanbul! This city is very different from Paris. Istanbul is much bigger and more crowded than Paris. Its population is about fifteen million!" },
              { tr: "Burada yemekler Paris'ten daha ucuz ve bence daha lezzetli. En çok kahvaltıları seviyorum. Ama kiralar çok pahalı. Ayşe'yle aynı evde yaşıyorum, böylece daha az kira ödüyorum.", en: "Food here is cheaper than in Paris and I think tastier. I love the breakfasts most. But rents are very expensive. I live in the same flat as Ayşe, so I pay less rent." },
              { tr: "Benim semtim Kadıköy. Bence İstanbul'un en güzel semti: sahili, kafeleri ve kitapçıları var. İnsanlar çok sıcakkanlı. Hayat Paris kadar stresli değil… ama trafik daha kötü! Seni çok özledim. Öpüyorum, Marie", en: "My neighbourhood is Kadıköy. I think it's the most beautiful neighbourhood in Istanbul: it has a waterfront, cafés and bookshops. People are very warm. Life isn't as stressful as in Paris… but the traffic is worse! I miss you a lot. Kisses, Marie" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Hangi şehir daha kalabalık?", options: ["Paris", "İstanbul", "İkisi aynı"], answer: "İstanbul" },
              { q: "Marie'ye göre İstanbul'da yemekler nasıl?", options: ["daha pahalı", "daha ucuz", "Paris kadar pahalı"], answer: "daha ucuz" },
              { q: "Marie neden daha az kira ödüyor?", options: ["Ayşe'yle yaşıyor", "Kadıköy ucuz", "Çok çalışıyor"], answer: "Ayşe'yle yaşıyor" },
              { q: "Marie'ye göre İstanbul'da hangisi daha kötü?", options: ["yemekler", "trafik", "insanlar"], answer: "trafik" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma: Hangisi doğru?",
            items: [
              { q: "Ankara İzmir'___ daha büyük.", options: ["dan", "den", "ten"], answer: "den" },
              { q: "Londra Paris'___ daha pahalı.", options: ["ten", "den", "tan"], answer: "ten" },
              { q: "Türkiye'nin ___ kalabalık şehri İstanbul.", options: ["daha", "en", "kadar"], answer: "en" },
              { q: "Köy şehirden daha ___.", options: ["huzurlu", "en huzurlu", "huzurluca"], answer: "huzurlu" },
              { q: "Ben senin ___ uzun değilim.", options: ["daha", "en", "kadar"], answer: "kadar" },
              { q: "Bu ceket o ceketten ___ ucuz.", options: ["biraz daha", "en", "kadar"], answer: "biraz daha" },
              { q: "– Kedi mi daha büyük, fil mi? – Fil daha ___.", options: ["büyük", "en büyük", "büyükler"], answer: "büyük" },
              { q: "Sınıfın ___ çalışkan öğrencisi Marie.", options: ["daha", "en", "çok daha"], answer: "en" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Karşılaştır!",
            intro: "Cevap verirken <b>daha, en, kadar</b> kullan. Sonra aynı soruları öğretmenine sor.",
            items: [
              { q: "Senin şehrin mi daha kalabalık, İstanbul mu?", sample: "İstanbul çok daha kalabalık. Benim şehrim daha küçük.", en: "Which is more crowded, your city or Istanbul?" },
              { q: "Senin ülkende en büyük şehir hangisi?", sample: "En büyük şehir Londra. Nüfusu yaklaşık dokuz milyon.", en: "What's the biggest city in your country?" },
              { q: "Köyde mi yaşamak daha güzel, şehirde mi? Neden?", sample: "Bence köyde, çünkü daha huzurlu.", en: "Is it nicer to live in a village or a city? Why?" },
              { q: "Senin ülkende yemekler Türkiye'den daha mı pahalı?", sample: "Evet, bizde yemekler çok daha pahalı.", en: "Is food more expensive in your country than in Turkey?" },
              { q: "Ailende en uzun kim? En genç kim?", sample: "En uzun babam. En genç kız kardeşim.", en: "Who is the tallest in your family? Who is the youngest?" },
              { q: "Sence en güzel mevsim hangisi?", sample: "Bence en güzel mevsim ilkbahar.", en: "Which season do you think is the most beautiful?" },
              { q: "Hangisi daha zor: Türkçe mi, İngilizce mi?", sample: "Türkçe daha zor ama daha eğlenceli!", en: "Which is harder: Turkish or English?" },
              { q: "En çok hangi Türk yemeğini seversin?", sample: "En çok mantı severim.", en: "Which Turkish dish do you like the most?" },
              { q: "Hangi semtte yaşıyorsun? Orası huzurlu mu, kalabalık mı?", sample: "Kadıköy'de yaşıyorum. Biraz kalabalık ama çok güzel.", en: "Which neighbourhood do you live in? Is it peaceful or crowded?" },
              { q: "Hangi şehir senin şehrin kadar güzel?", sample: "Bence hiçbir şehir benim şehrim kadar güzel değil!", en: "Which city is as beautiful as your city?" }
            ]
          }
        ]
      },

      /* ---------------- 8. Ders: -la / -le (ile) ---------------- */
      {
        title: "Benimle Düğüne Gelir misin?",
        summary: "-la / -le (ile) · -lı / -sız · Bir Türk düğünü",
        intro: "Ayşe'nin kuzeni Elif evleniyor! Ayşe, Marie'yi de düğüne davet ediyor. Bu derste <b>ile</b> (-la / -le) ekini öğreneceğiz: <b>Arkadaşımla düğüne uçakla gideceğim.</b> Ayrıca bir Türk düğününde neler olduğunu göreceğiz.",
        blocks: [
          {
            type: "scene",
            left: "ayse",
            right: "marie",
            leftText: "Benimle gelir misin?",
            rightText: "Seninle mi? Tabii!",
            caption: "Ayşe, Marie'yi kuzeninin düğününe davet ediyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            items: [
              { tr: "düğün", kind: "isim", en: "wedding (party)", ex: "Kuzenimin düğünü cumartesi akşam.", exEn: "My cousin's wedding is on Saturday evening." },
              { tr: "nişanlı", kind: "isim", en: "fiancé(e); engaged", ex: "Elif'in nişanlısının adı Burak.", exEn: "Elif's fiancé's name is Burak." },
              { tr: "nikâh", kind: "isim", en: "marriage ceremony (official)", ex: "Nikâh saat altıda, sonra yemek var.", exEn: "The ceremony is at six, then there's dinner." },
              { tr: "davetiye", kind: "isim", en: "invitation card", ex: "Düğün davetiyesi bugün postayla geldi.", exEn: "The wedding invitation came by post today." },
              { tr: "gelinlik", kind: "isim", en: "wedding dress", ex: "Elif'in gelinliği çok güzel.", exEn: "Elif's wedding dress is very beautiful." },
              { tr: "kına gecesi", kind: "isim", en: "henna night (before the wedding)", ex: "Düğünden bir gün önce kına gecesi var.", exEn: "There's a henna night one day before the wedding." },
              { tr: "halay", kind: "isim", en: "halay (Turkish line dance)", ex: "Düğünde herkes halay çeker.", exEn: "At the wedding everyone dances the halay." },
              { tr: "çift", kind: "isim", en: "couple", ex: "Yeni evli çift çok mutlu.", exEn: "The newly-wed couple is very happy." },
              { tr: "şık", kind: "sıfat", en: "elegant, smart", ex: "Düğün için şık bir elbise alacağım.", exEn: "I'll buy an elegant dress for the wedding." },
              { tr: "alkışlamak", kind: "fiil", en: "to applaud, to clap", ex: "Nikâhtan sonra herkes çifti alkışlar.", exEn: "After the ceremony everyone applauds the couple." }
            ]
          },
          {
            type: "note",
            title: "-la / -le'nin üç anlamı",
            text: "<b>1. Kiminle? (with whom)</b> Arkadaşım<b>la</b> sinemaya gittim.<br><b>2. Neyle? (by / with what)</b> Otobüs<b>le</b> geldim. Kalem<b>le</b> yaz.<br><b>3. Nasıl? (how)</b> Dikkat<b>le</b> dinle. Mutluluk<b>la</b>, sevgi<b>yle</b>.<br>Bir de <b>ve</b> anlamında: Tom<b>'la</b> Ayşe = Tom ve Ayşe."
          },
          {
            type: "table",
            title: "-la / -le nasıl eklenir?",
            intro: "<b>ile</b> kelimesi kısalır ve kelimeye eklenir: otobüs ile → otobüs<b>le</b>. Kalın ünlüden sonra <b>-la</b>, ince ünlüden sonra <b>-le</b>. Ünlüyle biten kelimeye <b>y</b> girer: araba<b>yla</b>. Dikkat: Bu ekte ünsüz değişmez: uçak<b>la</b> (uçağla değil!).",
            head: ["ile", "-la / -le"],
            rows: [
              ["otobüs ile", "otobüs<b>le</b>"],
              ["tren ile", "tren<b>le</b>"],
              ["uçak ile", "uçak<b>la</b>"],
              ["araba ile", "araba<b>yla</b>"],
              ["Ayşe ile", "Ayşe'<b>yle</b>"],
              ["annem ile", "annem<b>le</b>"],
              ["arkadaşım ile", "arkadaşım<b>la</b>"]
            ]
          },
          {
            type: "table",
            title: "Zamirlerle: benimle, seninle…",
            intro: "Zamirlerde ek, A1'deki tamlayan ekinden sonra gelir: <b>benim</b>le (benle değil!). Sadece <b>onlar</b> farklı: onlar<b>la</b>.",
            head: ["Zamir", "-la / -le", "Örnek"],
            rows: [
              ["ben", "benim<b>le</b>", "Benimle gelir misin?"],
              ["sen", "senin<b>le</b>", "Seninle konuşmak istiyorum."],
              ["o", "onun<b>la</b>", "Onunla tanıştın mı?"],
              ["biz", "bizim<b>le</b>", "Bizimle yemeğe gel!"],
              ["siz", "sizin<b>le</b>", "Sizinle çalışmak çok güzel."],
              ["onlar", "onlar<b>la</b>", "Onlarla düğüne gideceğiz."],
              ["bu", "bunun<b>la</b>", "Bununla ne yapacaksın?"]
            ]
          },
          {
            type: "table",
            title: "Soru: Kiminle? Neyle?",
            head: ["Soru", "Cevap"],
            rows: [
              ["<b>Kiminle</b> gittin?", "Kuzenim<b>le</b>."],
              ["<b>Neyle</b> geldin?", "Metro<b>yla</b>."],
              ["<b>Kiminle</b> yaşıyorsun?", "Ev arkadaşım<b>la</b>."],
              ["Kartla mı, nakit mi ödeyeceksiniz?", "Kart<b>la</b>."]
            ]
          },
          {
            type: "table",
            title: "-lı ve -sız: with ve without",
            intro: "-la / -le “ile” demek. Bir de sıfat yapan iki ek var: <b>-lı / -li / -lu / -lü</b> (… olan, with) ve <b>-sız / -siz / -suz / -süz</b> (… olmayan, without). A1'de <b>şekerli</b> kahveyi görmüştük!",
            head: ["-lı / -li", "-sız / -siz"],
            rows: [
              ["şeker<b>li</b> kahve", "şeker<b>siz</b> kahve"],
              ["süt<b>lü</b> çay", "süt<b>süz</b> çay"],
              ["soğan<b>lı</b> menemen", "soğan<b>sız</b> menemen"],
              ["bahçe<b>li</b> ev", "bahçe<b>siz</b> ev"],
              ["tuz<b>lu</b> yemek", "tuz<b>suz</b> yemek"],
              ["renk<b>li</b> kalem", "renk<b>siz</b> su"]
            ]
          },
          {
            type: "note",
            title: "Karıştırma!",
            text: "Araba<b>yla</b> geldim. = I came <b>by</b> car.<br>Araba<b>lı</b> bir adam = a man <b>with</b> a car.<br>Zamirlerle de -sız kullanırız: Sen<b>siz</b> düğüne gitmem! (I won't go to the wedding without you!) · Kahve<b>siz</b> yaşayamam!"
          },
          {
            type: "reading",
            variant: "ad",
            title: "Elif'in düğün davetiyesi",
            paragraphs: [
              { tr: "<b>DÜĞÜNÜMÜZE DAVETLİSİNİZ</b>", en: "YOU ARE INVITED TO OUR WEDDING" },
              { tr: "Elif ile Burak evleniyor! Bu mutlu günümüzde sizi de aramızda görmek isteriz.", en: "Elif and Burak are getting married! We'd love to see you with us on our happy day." },
              { tr: "Kına gecesi: 13 Haziran Cuma, saat 20.00", en: "Henna night: Friday 13 June, 8 p.m." },
              { tr: "Nikâh ve düğün: 14 Haziran Cumartesi, saat 18.00", en: "Ceremony and wedding: Saturday 14 June, 6 p.m." },
              { tr: "Deniz Düğün Salonu · İzmir", en: "Deniz Wedding Hall · İzmir" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Bir davetiye geldi!",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Marie, bak! Kuzenim Elif'ten bir davetiye geldi. Elif evleniyor!", en: "Marie, look! An invitation came from my cousin Elif. Elif is getting married!" },
              { who: "marie", tr: "Ne güzel! Kiminle evleniyor?", en: "How lovely! Who is she marrying?" },
              { who: "ayse", tr: "Nişanlısı Burak'la. Üniversitede tanıştılar.", en: "Her fiancé Burak. They met at university." },
              { who: "marie", tr: "Düğün nerede?", en: "Where's the wedding?" },
              { who: "ayse", tr: "İzmir'de, haziranda. Benimle gelir misin? Sensiz gitmek istemiyorum!", en: "In İzmir, in June. Will you come with me? I don't want to go without you!" },
              { who: "marie", tr: "Gerçekten mi? Çok isterim! İzmir'e neyle gideceğiz?", en: "Really? I'd love to! How will we get to İzmir?" },
              { who: "ayse", tr: "Uçakla bir saat, otobüsle sekiz saat. Uçakla gidelim.", en: "One hour by plane, eight hours by bus. Let's fly." },
              { who: "marie", tr: "Tamam. Düğünde ne olur? Ben hiç Türk düğününe gitmedim.", en: "OK. What happens at the wedding? I've never been to a Turkish wedding." },
              { who: "ayse", tr: "Önce nikâh var. Gelin ve damat “Evet” der, herkes alkışlar. Sonra yemek yeriz ve müzikle dans ederiz.", en: "First there's the ceremony. The bride and groom say “Yes” and everyone claps. Then we eat and dance to music." },
              { who: "marie", tr: "Hangi dansları?", en: "Which dances?" },
              { who: "ayse", tr: "Halay! Herkes el ele halay çeker. Sana öğreteceğim, çok kolay.", en: "The halay! Everyone dances the halay hand in hand. I'll teach you, it's very easy." },
              { who: "marie", tr: "Peki, ne giymeliyim?", en: "And what should I wear?" },
              { who: "ayse", tr: "Şık bir elbise giy ama beyaz giyme! Beyaz sadece gelinin rengi.", en: "Wear an elegant dress, but don't wear white! White is only the bride's colour." },
              { who: "marie", tr: "Tabii! Bir de hediye almalı mıyım?", en: "Of course! Should I also buy a present?" },
              { who: "ayse", tr: "Türkiye'de genellikle çifte altın takarız ya da para veririz.", en: "In Turkey we usually pin gold on the couple or give money." },
              { who: "marie", tr: "Çok ilginç! Kına gecesine de gidecek miyiz?", en: "How interesting! Will we go to the henna night too?" },
              { who: "ayse", tr: "Evet, düğünden bir gün önce. Sadece kadınlarla, çok eğlenceli!", en: "Yes, one day before the wedding. Only with women, it's great fun!" },
              { who: "marie", tr: "Çok heyecanlıyım! Annemle de konuşacağım, ona bütün fotoğrafları göndereceğim.", en: "I'm so excited! I'll talk to my mum too, I'll send her all the photos." }
            ]
          },
          {
            type: "note",
            title: "Bir Türk düğünü",
            text: "<b>Kına gecesi:</b> Düğünden önceki akşam kadınlar şarkı söyler, gelinin eline kına yakar.<br><b>Nikâh:</b> Resmî tören. Gelin ve damat “Evet!” der, sonra nikâh şekeri dağıtılır.<br><b>Takı:</b> Misafirler çifte altın ya da para takar.<br><b>Halay:</b> Herkes el ele tutar ve birlikte dans eder."
          },
          {
            type: "phrases",
            title: "Kutlama kalıpları",
            ask: "marie",
            answer: "ayse",
            items: [
              { label: "Düğünde", q: "Mutluluklar dilerim!", a: "Çok teşekkür ederiz!", en: "I wish you happiness! – Thank you very much!" },
              { label: "Yeni evlilere", q: "Bir yastıkta kocayın!", a: "Sağ olun!", en: "Grow old together on one pillow! – Thank you!" },
              { label: "Misafire", q: "Tebrikler, çok güzel bir düğün!", a: "Teşekkürler, iyi ki geldiniz!", en: "Congratulations, a beautiful wedding! – Thanks, we're so glad you came!" },
              { label: "Yeni bir şey", q: "Yeni evin hayırlı olsun!", a: "Teşekkür ederim!", en: "Congratulations on your new home! – Thank you!" },
              { label: "Doğum günü", q: "Nice yıllara!", a: "Teşekkürler, sen de gör!", en: "Many happy returns! – Thanks, to you too!" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: -la, -le, -yla, -yle?",
            intro: "Doğru eki seç. Unutma: Bu ekte ünsüz değişmez!",
            options: ["-la", "-le", "-yla", "-yle"],
            items: [
              { word: "otobüs", answer: "-le" },
              { word: "uçak", answer: "-la" },
              { word: "araba", answer: "-yla" },
              { word: "tren", answer: "-le" },
              { word: "metro", answer: "-yla" },
              { word: "kalem", answer: "-le" },
              { word: "Ayşe'", answer: "-yle" },
              { word: "arkadaşım", answer: "-la" },
              { word: "taksi", answer: "-yle" },
              { word: "vapur", answer: "-la" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "___ sinemaya gelir misin?", options: ["Benle", "Benimle", "Bende"], answer: "Benimle" },
              { q: "Dün doktor___ konuştum.", options: ["la", "le", "yla"], answer: "la" },
              { q: "Çayı ___ içerim, şeker sevmem.", options: ["şekerli", "şekersiz", "şekerle"], answer: "şekersiz" },
              { q: "– Kiminle gittin? – ___", options: ["Kuzenimle.", "Otobüsle.", "Dikkatle."], answer: "Kuzenimle." },
              { q: "– Neyle geldin? – ___", options: ["Annemle.", "Metroyla.", "Mutlulukla."], answer: "Metroyla." },
              { q: "___ tanıştın mı? (onlar)", options: ["Onlarla", "Onlarınla", "Onlarle"], answer: "Onlarla" },
              { q: "“Sen olmadan” başka nasıl söylenir?", options: ["seninle", "sensiz", "senli"], answer: "sensiz" },
              { q: "İzmir'e ___ gideceğiz, bir saat sürer.", options: ["uçağla", "uçakle", "uçakla"], answer: "uçakla" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Kiminle, neyle?",
            intro: "Cevaplarında <b>-la / -le</b> ve <b>-lı / -sız</b> kullan.",
            items: [
              { q: "Bugün buraya neyle geldin?", sample: "Metroyla geldim.", en: "How did you get here today?" },
              { q: "Genellikle kiminle tatile gidersin?", sample: "Ailemle ya da arkadaşlarımla giderim.", en: "Who do you usually go on holiday with?" },
              { q: "Kahveni nasıl içersin? Şekerli mi, şekersiz mi?", sample: "Sütlü ve şekersiz içerim.", en: "How do you drink your coffee? With or without sugar?" },
              { q: "Senin ülkende düğünler nasıl?", sample: "Önce kilisede evlenirler, sonra yemek yeriz ve dans ederiz.", en: "What are weddings like in your country?" },
              { q: "Hiç bir düğüne gittin mi? Kiminle gittin?", sample: "Evet, geçen yıl annemle bir düğüne gittim.", en: "Have you ever been to a wedding? Who did you go with?" },
              { q: "Düğünde ne giyersin?", sample: "Şık bir elbise giyerim.", en: "What do you wear to a wedding?" },
              { q: "Senin ülkende yeni evli çifte ne hediye verirsiniz?", sample: "Genellikle para ya da ev eşyası veririz.", en: "What do you give a newly-wed couple in your country?" },
              { q: "Kiminle Türkçe konuşursun?", sample: "Öğretmenimle ve komşumla Türkçe konuşurum.", en: "Who do you speak Turkish with?" },
              { q: "Hangi şeysiz yaşayamazsın?", sample: "Kahvesiz yaşayamam!", en: "What can't you live without?" },
              { q: "Telefonla konuşmayı mı seversin, mesajla yazmayı mı?", sample: "Mesajla yazmayı daha çok severim.", en: "Do you prefer talking on the phone or texting?" }
            ]
          }
        ]
      },

      /* ---------------- 9. Ders: Bağlaçlar ---------------- */
      {
        title: "Hem Yüzerim Hem Koşarım",
        summary: "Bağlaçlar: çünkü, bu yüzden, ama, ya da, hem…hem, ne…ne · Spor",
        intro: "Ayşe spora başlamak istiyor ama karar veremiyor: Yüzme mi, koşu mu, yoga mı? Tom ise çok sporcu: hem yüzüyor hem koşuyor! Bu derste cümleleri birbirine bağlamayı öğreneceğiz. Böylece daha uzun ve daha doğal konuşacağız: <b>Spor yapıyorum çünkü sağlıklı olmak istiyorum.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Hem yüzerim hem koşarım!",
            rightText: "Ben hiç spor yapmam!",
            caption: "Tom çok sporcu, Ayşe ise spora yeni başlayacak."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Spor kelimeleri. Örnek cümlelerde bu dersin bağlaçlarını bul!",
            items: [
              { tr: "antrenör", kind: "isim", en: "coach, trainer", ex: "Antrenörüm çok sert ama çok iyi.", exEn: "My coach is very strict but very good." },
              { tr: "antrenman", kind: "isim", en: "training, workout", ex: "Haftada üç gün antrenman yapıyorum, bu yüzden çok yorgunum.", exEn: "I train three days a week, that's why I'm very tired." },
              { tr: "ısınmak", kind: "fiil", en: "to warm up", ex: "Önce ısın, sonra koş! Yoksa sakatlanabilirsin.", exEn: "Warm up first, then run! Otherwise you can get injured." },
              { tr: "terlemek", kind: "fiil", en: "to sweat", ex: "Hava çok sıcak, bu yüzden çok terliyorum.", exEn: "It's very hot, so I'm sweating a lot." },
              { tr: "nefes almak", kind: "fiil", en: "to breathe", ex: "Derin nefes al ve sakin ol.", exEn: "Take a deep breath and calm down." },
              { tr: "kilo vermek", kind: "fiil", en: "to lose weight", ex: "Hem spor yapıyorum hem sağlıklı yiyorum çünkü kilo vermek istiyorum.", exEn: "I both exercise and eat healthily because I want to lose weight." },
              { tr: "sakatlanmak", kind: "fiil", en: "to get injured", ex: "Tom geçen hafta sakatlandı, bu yüzden maça gelemedi.", exEn: "Tom got injured last week, so he couldn't come to the match." },
              { tr: "maraton", kind: "isim", en: "marathon", ex: "Tom kasımda İstanbul Maratonu'nda koşacak.", exEn: "Tom will run the Istanbul Marathon in November." },
              { tr: "takım", kind: "isim", en: "team", ex: "Hangi takımı tutuyorsun? – Ne Galatasaray'ı ne Fenerbahçe'yi!", exEn: "Which team do you support? – Neither Galatasaray nor Fenerbahçe!" },
              { tr: "kas", kind: "isim", en: "muscle", ex: "Yüzmek bütün kaslar için çok iyi.", exEn: "Swimming is very good for all the muscles." }
            ]
          },
          {
            type: "table",
            title: "Bağlaçlar",
            intro: "Bağlaçlar iki kelimeyi ya da iki cümleyi birbirine bağlar.",
            wrap: true,
            head: ["Bağlaç", "Anlamı", "Örnek"],
            rows: [
              ["<b>ve</b>", "and", "Yüzüyorum <b>ve</b> koşuyorum."],
              ["<b>ama / fakat</b>", "but", "Spor yapmak istiyorum <b>ama</b> zamanım yok. (<b>fakat</b> daha resmî)"],
              ["<b>çünkü</b>", "because", "Koşuyorum <b>çünkü</b> sağlıklı olmak istiyorum."],
              ["<b>bu yüzden</b>", "so, that's why", "Sağlıklı olmak istiyorum, <b>bu yüzden</b> koşuyorum."],
              ["<b>ya da / veya</b>", "or", "Hafta sonu yüzerim <b>ya da</b> koşarım."],
              ["<b>yoksa</b>", "or (in questions); otherwise", "Yüzme mi seversin <b>yoksa</b> koşu mu?"],
              ["<b>hem … hem (de)</b>", "both … and", "<b>Hem</b> yüzüyorum <b>hem de</b> koşuyorum."],
              ["<b>ne … ne (de)</b>", "neither … nor", "<b>Ne</b> yüzüyorum <b>ne de</b> koşuyorum."],
              ["<b>ya … ya da</b>", "either … or", "<b>Ya</b> yüzeceğim <b>ya da</b> yoga yapacağım."],
              ["<b>de / da</b>", "too, also", "Ben <b>de</b> koşuyorum. Ayşe <b>da</b> geliyor."]
            ]
          },
          {
            type: "note",
            title: "çünkü mü, bu yüzden mi?",
            text: "İkisi de sebep ve sonuç anlatır ama sıra farklı:<br><b>Sonuç + çünkü + sebep:</b> Yorgunum <b>çünkü</b> çok koştum.<br><b>Sebep + bu yüzden + sonuç:</b> Çok koştum, <b>bu yüzden</b> yorgunum."
          },
          {
            type: "note",
            title: "ne … ne: fiil olumlu!",
            text: "<b>ne … ne</b> zaten olumsuz bir anlam verir, bu yüzden fiil olumlu olur: <b>Ne</b> çay <b>ne</b> kahve iç<b>erim</b>. (içmem değil!)<br>Günlük konuşmada bazen olumsuz fiil de duyarsın ama doğrusu olumlu."
          },
          {
            type: "note",
            title: "de / da: ayrı mı, bitişik mi?",
            text: "“Also” anlamındaki <b>de / da</b> her zaman <b>ayrı</b> yazılır: Ben <b>de</b> geliyorum. Kitap <b>da</b> burada.<br>“in / at” anlamındaki <b>-de / -da</b> ise bir hal ekidir ve <b>bitişik</b> yazılır: Ev<b>de</b>yim. Kitap<b>ta</b> yazıyor.<br><b>Küçük test:</b> Kelimeyi cümleden çıkar. Cümle hâlâ anlamlıysa ayrı yaz: “Ben geliyorum.” ✔ → Ben <b>de</b> geliyorum.<br>Dikkat: Ayrı yazılan <b>de / da</b> hiçbir zaman <b>te / ta</b> olmaz: Kitap da (kitap ta değil!)."
          },
          {
            type: "dialogue",
            title: "Diyalog: Hangi spor?",
            left: "tom",
            lines: [
              { who: "ayse", tr: "Tom, sen çok sporcusun. Her sabah koşuyorsun, değil mi?", en: "Tom, you're very sporty. You run every morning, don't you?" },
              { who: "tom", tr: "Evet, hem koşuyorum hem yüzüyorum. Haftada iki kez de futbol oynuyorum.", en: "Yes, I both run and swim. I also play football twice a week." },
              { who: "ayse", tr: "Vay! Ben ne koşuyorum ne yüzüyorum. Ama spora başlamak istiyorum çünkü bütün gün bilgisayar başında oturuyorum.", en: "Wow! I neither run nor swim. But I want to start exercising because I sit at the computer all day." },
              { who: "tom", tr: "Çok iyi fikir! Ne yapmak istiyorsun? Yüzme mi, yoksa koşu mu?", en: "Great idea! What do you want to do? Swimming or running?" },
              { who: "ayse", tr: "Bilmiyorum. Koşmayı sevmem çünkü çok terlerim. Yüzmeyi seviyorum ama havuz çok uzak.", en: "I don't know. I don't like running because I sweat a lot. I like swimming but the pool is very far." },
              { who: "tom", tr: "O zaman spor salonuna git! Hem yakın hem ucuz. Benim salonumda çok iyi bir antrenör var.", en: "Then go to the gym! It's both close and cheap. There's a very good trainer at my gym." },
              { who: "ayse", tr: "Ama spor salonunda hiçbir şey bilmiyorum.", en: "But I don't know anything about the gym." },
              { who: "tom", tr: "Merak etme, antrenör sana bir program hazırlar. Önce ısınırsın, sonra antrenman yaparsın.", en: "Don't worry, the trainer will make you a programme. First you warm up, then you train." },
              { who: "ayse", tr: "Haftada kaç gün gitmeliyim?", en: "How many days a week should I go?" },
              { who: "tom", tr: "Başta haftada iki ya da üç gün yeter. Çok yapma, yoksa sakatlanırsın!", en: "At first two or three days a week is enough. Don't overdo it, otherwise you'll get injured!" },
              { who: "ayse", tr: "Tamam. Bir de kilo vermek istiyorum, bu yüzden tatlıyı bırakacağım.", en: "OK. I also want to lose weight, so I'm going to give up desserts." },
              { who: "tom", tr: "Ha ha! Ya tatlıyı bırakırsın ya da daha çok spor yaparsın!", en: "Ha ha! Either you give up desserts or you do more exercise!" },
              { who: "ayse", tr: "Seninle maratonda koşabilir miyim?", en: "Can I run the marathon with you?" },
              { who: "tom", tr: "Tabii! Ama önce beş kilometre koş, sonra maratonu konuşuruz!", en: "Of course! But first run five kilometres, then we'll talk about the marathon!" },
              { who: "ayse", tr: "Anlaştık! Bu arada, hangi takımı tutuyorsun?", en: "Deal! By the way, which team do you support?" },
              { who: "tom", tr: "Fenerbahçe'yi! Sen?", en: "Fenerbahçe! You?" },
              { who: "ayse", tr: "Ben ne Fenerbahçe'yi ne Galatasaray'ı tutuyorum. Ben Göztepeliyim, İzmir'in takımı!", en: "I support neither Fenerbahçe nor Galatasaray. I'm a Göztepe fan, İzmir's team!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Ayşe'nin spor günlüğü",
            intro: "Ayşe spor salonundaki ilk haftasını yazdı. Bütün bağlaçları bul!",
            paragraphs: [
              { tr: "Pazartesi ilk kez spor salonuna gittim. Antrenörüm Kerem Bey çok güler yüzlü ama çok sert. Önce on dakika ısındık, sonra antrenman başladı.", en: "On Monday I went to the gym for the first time. My trainer Kerem Bey is very friendly but very strict. First we warmed up for ten minutes, then the workout started." },
              { tr: "Hem koştum hem bisiklet sürdüm. Çok terledim ve nefes alamadım! Kerem Bey “Yavaş ol, yoksa sakatlanırsın” dedi.", en: "I both ran and cycled. I sweated a lot and couldn't breathe! Kerem Bey said: “Slow down, otherwise you'll get injured.”" },
              { tr: "Salı günü bütün kaslarım ağrıdı, bu yüzden spora gitmedim. Çarşamba günü ne koşabildim ne yürüyebildim! Ama cuma günü tekrar gittim çünkü kilo vermek istiyorum. Belki seneye Tom'la maratonda koşarım!", en: "On Tuesday all my muscles ached, so I didn't go to the gym. On Wednesday I could neither run nor walk! But on Friday I went again because I want to lose weight. Maybe next year I'll run the marathon with Tom!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Kerem Bey nasıl bir antrenör?", options: ["Güler yüzlü ama sert", "Sert ve kaba", "Tembel ama iyi"], answer: "Güler yüzlü ama sert" },
              { q: "Ayşe salı günü neden spora gitmedi?", options: ["Çok çalıştı", "Kasları ağrıdı", "Salon kapalıydı"], answer: "Kasları ağrıdı" },
              { q: "Ayşe neden cuma günü tekrar gitti?", options: ["Kilo vermek istiyor", "Antrenörü sevmiyor", "Tom'la buluştu"], answer: "Kilo vermek istiyor" },
              { q: "Ayşe'nin seneye planı ne olabilir?", options: ["Yüzmek", "Maratonda koşmak", "Futbol oynamak"], answer: "Maratonda koşmak" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma: Doğru bağlacı seç",
            items: [
              { q: "Spor yapıyorum ___ sağlıklı olmak istiyorum.", options: ["çünkü", "bu yüzden", "ya da"], answer: "çünkü" },
              { q: "Çok yorgunum, ___ bu akşam evde kalacağım.", options: ["çünkü", "bu yüzden", "ama"], answer: "bu yüzden" },
              { q: "Koşmak istiyorum ___ zamanım yok.", options: ["ama", "çünkü", "hem"], answer: "ama" },
              { q: "Çay mı istersin ___ kahve mi?", options: ["yoksa", "ama", "çünkü"], answer: "yoksa" },
              { q: "___ yüzüyorum ___ koşuyorum. Çok sporcuyum!", options: ["Hem … hem", "Ne … ne", "Ya … ya da"], answer: "Hem … hem" },
              { q: "Ne et ___ balık yerim. Vejetaryenim.", options: ["ne", "hem", "ya da"], answer: "ne" },
              { q: "Akşam ___ sinemaya gideceğiz ___ evde film izleyeceğiz. Henüz bilmiyoruz.", options: ["ya … ya da", "hem … hem", "ne … ne"], answer: "ya … ya da" },
              { q: "Tom koşuyor. Ben ___ koşuyorum.", options: ["de", "da", "te"], answer: "de" },
              { q: "Ayşe ___ geliyor mu?", options: ["de", "da", "ta"], answer: "da" },
              { q: "Ben ne çay ne kahve ___.", options: ["içerim", "içmezim", "içmeyerim"], answer: "içerim" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Neden?",
            intro: "Her cevapta en az bir bağlaç kullan. Uzun cevap ver!",
            items: [
              { q: "Spor yapar mısın? Neden?", sample: "Evet, yaparım çünkü sağlıklı olmak istiyorum.", en: "Do you do sport? Why?" },
              { q: "Hangi sporları seversin, hangilerini sevmezsin?", sample: "Hem yüzmeyi hem yogayı severim ama futbolu sevmem.", en: "Which sports do you like and which don't you like?" },
              { q: "Hangi takımı tutuyorsun?", sample: "Hiçbir takımı tutmam çünkü futboldan hiç anlamam!", en: "Which team do you support?" },
              { q: "Hafta sonu dinlenir misin yoksa spor mu yaparsın?", sample: "Ya yürüyüş yaparım ya da bisiklete binerim.", en: "At weekends do you rest or do sport?" },
              { q: "Bu hafta yoruldun mu? Neden?", sample: "Evet, çok çalıştım, bu yüzden çok yorgunum.", en: "Did you get tired this week? Why?" },
              { q: "Neyi ne yersin ne içersin?", sample: "Ne et ne balık yerim. Vejetaryenim.", en: "What do you neither eat nor drink?" },
              { q: "Hangi iki dili konuşursun?", sample: "Hem İngilizce hem Almanca konuşurum.", en: "Which two languages do you speak?" },
              { q: "Hiç sakatlandın mı?", sample: "Evet, geçen yıl futbolda sakatlandım, bu yüzden iki ay spor yapamadım.", en: "Have you ever been injured?" },
              { q: "Kilo vermek için ne yapmalı?", sample: "Hem sağlıklı yemeli hem de spor yapmalı.", en: "What should you do to lose weight?" },
              { q: "Türkçe öğrenmek kolay mı? Neden?", sample: "Kolay değil çünkü çok ek var, ama çok eğlenceli!", en: "Is learning Turkish easy? Why?" }
            ]
          }
        ]
      },

      /* ---------------- 10. Ders: -iyordu ---------------- */
      {
        title: "O Sırada Ne Yapıyordun?",
        summary: "-iyordu: geçmişte devam eden olay · Eski alışkanlıklar",
        intro: "Dün akşam saat dokuzda bütün semtte elektrikler gitti! Herkes o sırada ne yapıyordu? Bu derste geçmişte devam eden olayları ve eski alışkanlıkları anlatmayı öğreneceğiz: <b>Elektrikler gitti. O sırada yemek yapıyordum.</b>",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "tom",
            leftText: "Ne yapıyordun?",
            rightText: "Maç izliyordum!",
            caption: "Marie ve Tom dün akşamki elektrik kesintisini konuşuyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Örnek cümlelerde -iyordu'yu bul.",
            items: [
              { tr: "elektrik kesintisi", kind: "isim", en: "power cut", ex: "Dün akşam üç saat elektrik kesintisi vardı.", exEn: "Yesterday evening there was a three-hour power cut." },
              { tr: "karanlık", kind: "sıfat", en: "dark; (isim) darkness", ex: "Ev çok karanlıktı, hiçbir şey göremiyordum.", exEn: "The house was very dark, I couldn't see anything." },
              { tr: "mum", kind: "isim", en: "candle", ex: "Mumları yaktık ve masaya koyduk.", exEn: "We lit the candles and put them on the table." },
              { tr: "el feneri", kind: "isim", en: "torch, flashlight", ex: "El feneri nerede? Hiçbir şey görmüyorum!", exEn: "Where's the torch? I can't see anything!" },
              { tr: "pil", kind: "isim", en: "battery (AA etc.)", ex: "El fenerinde pil yoktu!", exEn: "There were no batteries in the torch!" },
              { tr: "şarj", kind: "isim", en: "(phone) charge", ex: "Telefonumun şarjı yüzde beşti.", exEn: "My phone's charge was five percent." },
              { tr: "sıkışmak", kind: "fiil", en: "to get stuck", ex: "Kapıcımız asansörde sıkıştı!", exEn: "Our caretaker got stuck in the lift!" },
              { tr: "bağırmak", kind: "fiil", en: "to shout", ex: "Çocuklar karanlıkta bağırıyordu.", exEn: "The children were shouting in the dark." },
              { tr: "çocukluk", kind: "isim", en: "childhood", ex: "Dedemin çocukluğu bir köyde geçti.", exEn: "My grandpa spent his childhood in a village." },
              { tr: "saklambaç", kind: "isim", en: "hide-and-seek", ex: "Akşamları sokakta saklambaç oynuyorduk.", exEn: "In the evenings we used to play hide-and-seek in the street." }
            ]
          },
          {
            type: "table",
            title: "-iyordu: kök + -iyor + -du + kişi eki",
            intro: "Şimdiki zamanı (-iyor) biliyoruz. Sonuna geçmiş zamanın <b>-du</b> ekini ekliyoruz. İyi haber: -iyor'un son ünlüsü hep <b>o</b>, bu yüzden ek hep <b>-du</b>! Sadece <b>onlar</b> farklı: yapıyor<b>lardı</b>.",
            head: ["Kişi", "yapmak", "gelmek", "okumak", "gülmek"],
            rows: [
              ["ben", "yapıyor<b>dum</b>", "geliyor<b>dum</b>", "okuyor<b>dum</b>", "gülüyor<b>dum</b>"],
              ["sen", "yapıyor<b>dun</b>", "geliyor<b>dun</b>", "okuyor<b>dun</b>", "gülüyor<b>dun</b>"],
              ["o", "yapıyor<b>du</b>", "geliyor<b>du</b>", "okuyor<b>du</b>", "gülüyor<b>du</b>"],
              ["biz", "yapıyor<b>duk</b>", "geliyor<b>duk</b>", "okuyor<b>duk</b>", "gülüyor<b>duk</b>"],
              ["siz", "yapıyor<b>dunuz</b>", "geliyor<b>dunuz</b>", "okuyor<b>dunuz</b>", "gülüyor<b>dunuz</b>"],
              ["onlar", "yapıyor<b>lardı</b>", "geliyor<b>lardı</b>", "okuyor<b>lardı</b>", "gülüyor<b>lardı</b>"]
            ]
          },
          {
            type: "note",
            title: "-iyordu'yu ne zaman kullanırız?",
            text: "<b>1. Geçmişte bir anda devam eden olay:</b> Dün saat dokuzda televizyon izl<b>iyordum</b>.<br><b>2. Uzun olay + kısa olay:</b> Ben duş al<b>ıyordum</b> (uzun), elektrikler git<b>ti</b> (kısa).<br><b>3. Eski alışkanlıklar (used to):</b> Çocukken her yaz köye gid<b>iyorduk</b>.<br><b>4. Hikâyede arka plan:</b> Hava soğuktu, kar yağ<b>ıyordu</b>, herkes evdeydi…"
          },
          {
            type: "table",
            title: "Uzun olay mı, kısa olay mı?",
            intro: "Devam eden, uzun olay için <b>-iyordu</b>; bir anda olan, biten olay için <b>-dı</b>.",
            head: ["-iyordu: devam ediyordu", "-dı: birden oldu"],
            rows: [
              ["Ayşe yemek yap<b>ıyordu</b>…", "…elektrikler git<b>ti</b>."],
              ["Marie duş al<b>ıyordu</b>…", "…su soğu<b>du</b>."],
              ["Biz film izl<b>iyorduk</b>…", "…telefon çal<b>dı</b>."],
              ["Ali Bey asansörde yukarı çık<b>ıyordu</b>…", "…asansör dur<b>du</b>!"]
            ]
          },
          {
            type: "table",
            title: "Olumsuz ve soru",
            intro: "Olumsuz: yap<b>mı</b>yordum. Soru: Yapıyor <b>muydun</b>? (mu + y + dun)",
            head: ["Kişi", "Olumsuz", "Soru"],
            rows: [
              ["ben", "yap<b>mıyordum</b>", "Yapıyor <b>muydum</b>?"],
              ["sen", "yap<b>mıyordun</b>", "Yapıyor <b>muydun</b>?"],
              ["o", "yap<b>mıyordu</b>", "Yapıyor <b>muydu</b>?"],
              ["biz", "yap<b>mıyorduk</b>", "Yapıyor <b>muyduk</b>?"],
              ["siz", "yap<b>mıyordunuz</b>", "Yapıyor <b>muydunuz</b>?"],
              ["onlar", "yap<b>mıyorlardı</b>", "Yapıyor<b>lar mıydı</b>?"]
            ]
          },
          {
            type: "wordGroups",
            title: "Geçmişi anlatırken",
            groups: [
              {
                title: "Bu kelimelerle -iyordu çok kullanılır",
                words: [
                  { tr: "o sırada", en: "at that moment, meanwhile" },
                  { tr: "birden", en: "suddenly" },
                  { tr: "eskiden", en: "in the past, formerly" },
                  { tr: "çocukken", desc: "çocuk + -ken", en: "when I was a child" },
                  { tr: "o zamanlar", en: "back then" },
                  { tr: "her yaz", en: "every summer" }
                ]
              }
            ]
          },
          {
            type: "note",
            title: "Küçük bir ipucu: çocukken",
            text: "<b>Çocukken</b> = çocuk + <b>-ken</b> (when I was a child). Bu eki 11. derste ayrıntılı öğreneceğiz. Şimdilik bu kalıbı ezberle: Çocuk<b>ken</b> çok saklambaç oynuyordum."
          },
          {
            type: "dialogue",
            title: "Diyalog: Elektrikler gitti!",
            left: "ayse",
            lines: [
              { who: "tom", tr: "Dün akşam elektrikler gitti, biliyor musunuz? Bütün semt karanlıktı!", en: "The power went off last night, did you know? The whole neighbourhood was dark!" },
              { who: "ayse", tr: "Evet! Saat tam dokuzdu. Ben o sırada yemek yapıyordum. Menemen yarım kaldı!", en: "Yes! It was exactly nine. I was cooking at that moment. The menemen was left half-done!" },
              { who: "marie", tr: "Ben de duş alıyordum! Birden her yer karanlık oldu ve su soğudu. Çok bağırdım!", en: "And I was having a shower! Suddenly everything went dark and the water got cold. I screamed a lot!" },
              { who: "tom", tr: "Ha ha! Ben televizyonda maç izliyordum. Fenerbahçe bir sıfır kazanıyordu ve elektrik gitti!", en: "Ha ha! I was watching the match on TV. Fenerbahçe were winning one-nil and the power went!" },
              { who: "ayse", tr: "Sen ne yaptın?", en: "What did you do?" },
              { who: "tom", tr: "Telefonla izlemek istedim ama şarjım yüzde beşti.", en: "I wanted to watch on my phone but my charge was five percent." },
              { who: "marie", tr: "Ayşe el fenerini buldu ama pil yoktu. Sonra mumları yaktık.", en: "Ayşe found the torch but there were no batteries. Then we lit candles." },
              { who: "ayse", tr: "Evet, mum ışığında menemen yedik. Çok romantikti!", en: "Yes, we ate menemen by candlelight. It was very romantic!" },
              { who: "tom", tr: "Peki, kapıcı Ali Bey o sırada ne yapıyordu?", en: "And what was the caretaker Ali Bey doing at that moment?" },
              { who: "ayse", tr: "Zavallı Ali Bey! Asansörle yukarı çıkıyordu ve asansörde sıkıştı. Yarım saat bekledi!", en: "Poor Ali Bey! He was going up in the lift and got stuck. He waited half an hour!" },
              { who: "marie", tr: "Biz merdivenden ona bağırıyorduk: “Ali Bey, iyi misiniz?” O da “İyiyim, iyiyim! Çay var mı?” diyordu!", en: "We were shouting to him from the stairs: “Ali Bey, are you OK?” And he kept saying: “I'm fine, I'm fine! Is there any tea?”" },
              { who: "tom", tr: "Ha ha! Elektrik ne zaman geldi?", en: "Ha ha! When did the power come back?" },
              { who: "ayse", tr: "Saat on bire doğru. Ben o sırada uyuyordum bile!", en: "Around eleven. I was already asleep by then!" },
              { who: "marie", tr: "Yarın hepimiz el feneri ve pil alalım!", en: "Tomorrow let's all buy torches and batteries!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Dedemin çocukluğu",
            intro: "Ayşe, dedesi Hasan'ın çocukluğunu anlatıyor. Eski alışkanlıklar için -iyordu kullanıyor.",
            paragraphs: [
              { tr: "Dedem Hasan'ın çocukluğu bir köyde geçti. O zamanlar köyde elektrik yoktu. Akşamları mum ışığında yemek yiyorlardı ve çok erken yatıyorlardı.", en: "My grandpa Hasan spent his childhood in a village. Back then there was no electricity in the village. In the evenings they ate by candlelight and went to bed very early." },
              { tr: "Dedem her sabah erkenden kalkıyordu ve babasıyla tarlaya gidiyordu. Okul köyden çok uzaktı, bu yüzden her gün bir saat yürüyordu. Kışın kar yağıyordu ve yollar çok soğuktu.", en: "Every morning my grandpa got up early and went to the field with his father. The school was very far from the village, so he walked an hour every day. In winter it snowed and the roads were very cold." },
              { tr: "Ama dedemin en güzel anıları oyunlar. Akşamları bütün çocuklar sokakta saklambaç oynuyordu. Televizyon yoktu ama kimse sıkılmıyordu. Dedem hep şöyle der: “Eskiden hayat daha zordu ama biz daha mutluyduk.”", en: "But my grandpa's best memories are the games. In the evenings all the children played hide-and-seek in the street. There was no TV but nobody got bored. My grandpa always says: “Life was harder in the past, but we were happier.”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Dedenin köyünde ne yoktu?", options: ["elektrik", "okul", "kar"], answer: "elektrik" },
              { q: "Dede okula her gün ne kadar yürüyordu?", options: ["on dakika", "bir saat", "üç saat"], answer: "bir saat" },
              { q: "Çocuklar akşamları ne oynuyordu?", options: ["futbol", "saklambaç", "satranç"], answer: "saklambaç" },
              { q: "Dedeye göre eskiden insanlar nasıldı?", options: ["daha mutlu", "daha zengin", "daha stresli"], answer: "daha mutlu" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma: Hangisi doğru?",
            items: [
              { q: "Dün saat sekizde ne ___?", options: ["yapıyordun", "yapıyordum", "yapıyorsun"], answer: "yapıyordun" },
              { q: "Ben televizyon ___, telefon çaldı.", options: ["izledim", "izliyordum", "izleyeceğim"], answer: "izliyordum" },
              { q: "Biz yemek yiyorduk, birden elektrikler ___.", options: ["gitti", "gidiyor", "gidecek"], answer: "gitti" },
              { q: "Çocukken her yaz köye ___.", options: ["gidiyoruz", "gidiyorduk", "gideceğiz"], answer: "gidiyorduk" },
              { q: "Onlar o sırada ___.", options: ["uyuyordular", "uyuyorlardı", "uyuyordılar"], answer: "uyuyorlardı" },
              { q: "Sen o sırada uyuyor ___?", options: ["muydun", "mıydın", "mudun"], answer: "muydun" },
              { q: "Eskiden hiç spor ___ ama şimdi her gün koşuyorum.", options: ["yapmıyorum", "yapmıyordum", "yapmayacağım"], answer: "yapmıyordum" },
              { q: "Hava çok soğuktu ve kar ___.", options: ["yağıyordu", "yağıyor", "yağacak"], answer: "yağıyordu" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Geçmişe yolculuk",
            intro: "-iyordu ile cevap ver. Çocukluğunu anlatırken öğretmenine de sor!",
            items: [
              { q: "Dün akşam saat dokuzda ne yapıyordun?", sample: "Evde kitap okuyordum.", en: "What were you doing at nine yesterday evening?" },
              { q: "Bu sabah saat yedide ne yapıyordun?", sample: "Uyuyordum!", en: "What were you doing at seven this morning?" },
              { q: "Çocukken nerede yaşıyordun?", sample: "Küçük bir kasabada yaşıyordum.", en: "Where did you live as a child?" },
              { q: "Çocukken hangi oyunları oynuyordun?", sample: "Saklambaç ve futbol oynuyordum.", en: "Which games did you play as a child?" },
              { q: "Çocukken ne olmak istiyordun?", sample: "Pilot olmak istiyordum.", en: "What did you want to be as a child?" },
              { q: "Eskiden ne yapıyordun ama şimdi yapmıyorsun?", sample: "Eskiden çok televizyon izliyordum, şimdi hiç izlemiyorum.", en: "What did you use to do that you don't do now?" },
              { q: "Hiç elektrik kesintisi oldu mu? O sırada ne yapıyordun?", sample: "Evet, o sırada bilgisayarda çalışıyordum.", en: "Have you had a power cut? What were you doing at the time?" },
              { q: "Bir yıl önce bu zamanlarda ne yapıyordun?", sample: "Londra'da çalışıyordum.", en: "What were you doing this time last year?" },
              { q: "Okulda hangi dersleri seviyordun?", sample: "Resim ve müziği seviyordum.", en: "Which subjects did you like at school?" },
              { q: "Deden ya da ninen çocukken nasıl yaşıyordu?", sample: "Dedem köyde yaşıyordu ve her gün tarlada çalışıyordu.", en: "How did your grandparents live as children?" }
            ]
          }
        ]
      },

      /* ---------------- 11. Ders: -ken ve -ınca ---------------- */
      {
        title: "Uçaktan İnince…",
        summary: "-ken (while) · -ınca (when) · Havalimanında",
        intro: "Tom Londra'dan İstanbul'a döndü ama bavulu gelmedi! Ayşe'ye her şeyi anlatıyor. Bu derste iki olayı zamanla birbirine bağlamayı öğreneceğiz: <b>Uçakta kitap okurken uyudum. Uçaktan inince bavulumu bekledim.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Bavulum gelmedi!",
            rightText: "Eyvah! Ne oldu?",
            caption: "Tom, Londra yolculuğunu Ayşe'ye anlatıyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Havalimanı ve uçak kelimeleri.",
            items: [
              { tr: "uçuş", kind: "isim", en: "flight", ex: "Uçuşum dört saat sürdü.", exEn: "My flight took four hours." },
              { tr: "kalkış", kind: "isim", en: "take-off; departure", ex: "Kalkıştan önce telefonlarınızı kapatın.", exEn: "Switch off your phones before take-off." },
              { tr: "iniş", kind: "isim", en: "landing", ex: "İnişte kulaklarım çok ağrıdı.", exEn: "My ears hurt a lot during landing." },
              { tr: "biniş kartı", kind: "isim", en: "boarding pass", ex: "Biniş kartınızı gösterir misiniz?", exEn: "Could you show your boarding pass?" },
              { tr: "bagaj", kind: "isim", en: "luggage, baggage", ex: "Bagajım yirmi üç kilo.", exEn: "My luggage is twenty-three kilos." },
              { tr: "rötar", kind: "isim", en: "delay (of a flight)", ex: "Uçağın iki saat rötarı var.", exEn: "The plane has a two-hour delay." },
              { tr: "aktarma", kind: "isim", en: "transfer, connection", ex: "Frankfurt'ta aktarma yaptım.", exEn: "I changed planes in Frankfurt." },
              { tr: "gümrük", kind: "isim", en: "customs", ex: "Gümrükte bavulumu açtılar.", exEn: "They opened my suitcase at customs." },
              { tr: "emniyet kemeri", kind: "isim", en: "seat belt", ex: "Uçak inerken emniyet kemerini tak.", exEn: "Fasten your seat belt while the plane is landing." },
              { tr: "anons", kind: "isim", en: "announcement", ex: "Anonsu dinlerken uçağımın numarasını duydum.", exEn: "While listening to the announcement I heard my flight number." }
            ]
          },
          {
            type: "table",
            title: "-ken: while (aynı anda)",
            intro: "Fiilin geniş zaman hâline (1. ders!) <b>-ken</b> ekleriz: uyu<b>r</b> + ken = uyur<b>ken</b> (while sleeping). <b>-ken</b> hiç değişmez, ünlü uyumu yok! Kişi eki de almaz; kimin yaptığını cümlenin sonundan anlarız.",
            head: ["Fiil", "-ken", "Örnek"],
            rows: [
              ["uyumak", "uyur<b>ken</b>", "Uçakta uyur<b>ken</b> rüya gördüm."],
              ["okumak", "okur<b>ken</b>", "Kitap okur<b>ken</b> uyudum."],
              ["yemek", "yer<b>ken</b>", "Yemek yer<b>ken</b> konuşma!"],
              ["gelmek", "gelir<b>ken</b>", "Eve gelir<b>ken</b> ekmek al."],
              ["beklemek", "bekler<b>ken</b>", "Bavulumu bekler<b>ken</b> kahve içtim."],
              ["çalışmak", "çalışır<b>ken</b>", "Çalışır<b>ken</b> müzik dinlerim."]
            ]
          },
          {
            type: "note",
            title: "İki farklı kişi",
            text: "-ken'li cümle ile ana cümlenin kişisi farklı olabilir: <b>Ben</b> bavulumu beklerken <b>Tom</b> kahve içiyordu.<br>Olumsuz da olur: Kimse bak<b>mazken</b> son kurabiyeyi yedim! (While nobody was looking…)"
          },
          {
            type: "table",
            title: "İsimlerle: çocukken, öğrenciyken",
            intro: "-ken isimlerle de kullanılır: when I was… Ünlüden sonra <b>y</b> girer.",
            head: ["İsim", "-ken", "Örnek"],
            rows: [
              ["çocuk", "çocuk<b>ken</b>", "Çocukken köyde yaşıyordum."],
              ["öğrenci", "öğrenci<b>yken</b>", "Öğrenciyken çok kitap okuyordum."],
              ["evde", "evde<b>yken</b>", "Evdeyken hep pijama giyerim."],
              ["hasta", "hasta<b>yken</b>", "Hastayken spor yapma!"],
              ["Londra'da", "Londra'da<b>yken</b>", "Londra'dayken ailemi ziyaret ettim."]
            ]
          },
          {
            type: "table",
            title: "-ınca / -ince: when, as soon as (önce biri, sonra diğeri)",
            intro: "Kök + <b>-ınca / -ince / -unca / -ünce</b>. Önce birinci olay olur, hemen sonra ikincisi. Ünlüden sonra <b>y</b> girer: oku<b>y</b>unca. Olumsuz: gel<b>meyince</b> (when … didn't).",
            head: ["Fiil", "-ınca", "Örnek"],
            rows: [
              ["gelmek", "gel<b>ince</b>", "Ayşe gel<b>ince</b> yemek yiyeceğiz."],
              ["inmek", "in<b>ince</b>", "Uçaktan in<b>ince</b> bavulumu bekledim."],
              ["bitmek", "bit<b>ince</b>", "Ders bit<b>ince</b> eve gideceğim."],
              ["görmek", "gör<b>ünce</b>", "Bavulumu gör<b>ünce</b> çok sevindim."],
              ["okumak", "oku<b>yunca</b>", "Mesajı oku<b>yunca</b> güldüm."],
              ["gitmek", "gid<b>ince</b>", "Eve gid<b>ince</b> beni ara. (t → d)"],
              ["gelmemek", "gel<b>meyince</b>", "Bavulum gel<b>meyince</b> bir form doldurdum."]
            ]
          },
          {
            type: "note",
            title: "-ken mi, -ınca mı?",
            text: "<b>-ken:</b> İki olay <b>aynı anda</b> oluyor. Yemek yap<b>arken</b> müzik dinlerim.<br><b>-ınca:</b> Bir olay <b>bitti</b>, sonra diğeri başladı. Yemek bit<b>ince</b> bulaşıkları yıkarım."
          },
          {
            type: "reading",
            variant: "ad",
            title: "Havalimanı ve uçak anonsları",
            intro: "Anonslarda 6. dersteki resmî emir kipini (-ınız) duyarsın.",
            paragraphs: [
              { tr: "<b>ANONS</b>", en: "ANNOUNCEMENT" },
              { tr: "Sayın yolcularımız! İstanbul – İzmir uçuşumuzun bir saat rötarı var. Lütfen bekleme salonunda bekleyiniz.", en: "Dear passengers! Our Istanbul – İzmir flight has a one-hour delay. Please wait in the waiting lounge." },
              { tr: "Biniş başlıyor. Lütfen biniş kartınızı ve pasaportunuzu hazırlayınız.", en: "Boarding is starting. Please have your boarding pass and passport ready." },
              { tr: "Uçağımız birazdan iniş yapacak. Lütfen emniyet kemerlerinizi takınız.", en: "Our plane will land shortly. Please fasten your seat belts." }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Felaket bir yolculuk",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Tom, hoş geldin! Londra nasıldı?", en: "Tom, welcome back! How was London?" },
              { who: "tom", tr: "Londra çok güzeldi ama yolculuk felaketti!", en: "London was lovely, but the journey was a disaster!" },
              { who: "ayse", tr: "Neden? Ne oldu?", en: "Why? What happened?" },
              { who: "tom", tr: "Önce uçağın iki saat rötarı vardı. Beklerken üç kahve içtim!", en: "First the plane had a two-hour delay. While waiting I drank three coffees!" },
              { who: "ayse", tr: "Of! Sonra?", en: "Ugh! Then?" },
              { who: "tom", tr: "Frankfurt'ta aktarma yaptım. Uçağa binerken biniş kartımı bulamadım!", en: "I changed planes in Frankfurt. While boarding I couldn't find my boarding pass!" },
              { who: "ayse", tr: "Eyvah! Nerede buldun?", en: "Oh no! Where did you find it?" },
              { who: "tom", tr: "Ceketimin cebindeydi. Neyse… Uçakta kitap okurken uyudum. İnişte bir anons beni uyandırdı.", en: "It was in my jacket pocket. Anyway… On the plane I fell asleep while reading. An announcement woke me up during landing." },
              { who: "ayse", tr: "Uçaktan inince ne oldu?", en: "What happened when you got off the plane?" },
              { who: "tom", tr: "Pasaport kontrolünden geçtim ve bagajları bekledim. Herkes bavulunu aldı ama benim bavulum gelmedi!", en: "I went through passport control and waited for the luggage. Everyone took their suitcase but mine didn't come!" },
              { who: "ayse", tr: "Olamaz! Ne yaptın?", en: "No way! What did you do?" },
              { who: "tom", tr: "Bavulum gelmeyince kayıp eşya bürosuna gittim ve bir form doldurdum.", en: "When my suitcase didn't come, I went to the lost luggage office and filled in a form." },
              { who: "ayse", tr: "Ne dediler?", en: "What did they say?" },
              { who: "tom", tr: "“Bavulunuz Frankfurt'ta kaldı. Yarın gelince size getireceğiz.” dediler.", en: "They said: “Your suitcase stayed in Frankfurt. When it arrives tomorrow, we'll bring it to you.”" },
              { who: "ayse", tr: "Peki, bu gece ne giyeceksin? Bütün kıyafetlerin bavulda!", en: "So what will you wear tonight? All your clothes are in the suitcase!" },
              { who: "tom", tr: "Bilmiyorum! Eve giderken bir mağazaya uğrayacağım.", en: "I don't know! I'll drop by a shop on my way home." },
              { who: "ayse", tr: "Ha ha! Bavulun gelince bana haber ver, tamam mı?", en: "Ha ha! Let me know when your suitcase arrives, OK?" },
              { who: "tom", tr: "Tamam! Bir dahaki sefere sadece el bagajıyla seyahat edeceğim!", en: "OK! Next time I'll travel with hand luggage only!" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: -ınca, -ince, -unca, -ünce",
            intro: "Doğru eki seç. Ünlüden sonra y gelir!",
            options: ["-ınca", "-ince", "-unca"],
            items: [
              { word: "gel", options: ["-ınca", "-ince", "-yince"], answer: "-ince" },
              { word: "al", options: ["-ınca", "-ince", "-unca"], answer: "-ınca" },
              { word: "gör", options: ["-ince", "-ünce", "-unca"], answer: "-ünce" },
              { word: "oku", options: ["-unca", "-yunca", "-yınca"], answer: "-yunca" },
              { word: "bit", options: ["-ınca", "-ince", "-yince"], answer: "-ince" },
              { word: "otur", options: ["-ınca", "-unca", "-ünce"], answer: "-unca" },
              { word: "bekle", options: ["-ince", "-yince", "-yınca"], answer: "-yince" },
              { word: "uyan", options: ["-ınca", "-ince", "-unca"], answer: "-ınca" },
              { word: "dön", options: ["-ince", "-ünce", "-unca"], answer: "-ünce" },
              { word: "söyle", options: ["-ince", "-yince", "-yünce"], answer: "-yince" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: -ken mi, -ınca mı?",
            items: [
              { q: "Uçakta ___ rüya gördüm.", options: ["uyurken", "uyuyunca", "uyuken"], answer: "uyurken" },
              { q: "Ders ___ eve gideceğim.", options: ["bitince", "biterken", "bitken"], answer: "bitince" },
              { q: "Ben ___ hep müzik dinlerim.", options: ["çalışırken", "çalışınca", "çalışken"], answer: "çalışırken" },
              { q: "Çocuk___ köyde yaşıyordum.", options: ["ken", "yken", "ince"], answer: "ken" },
              { q: "Öğrenci___ çok kitap okuyordum.", options: ["ken", "yken", "yince"], answer: "yken" },
              { q: "Ayşe ___ yemeğe başlarız.", options: ["gelirken", "gelince", "gelken"], answer: "gelince" },
              { q: "Mesajı ___ çok güldüm.", options: ["okuyunca", "okuyurken", "okunca"], answer: "okuyunca" },
              { q: "Bavulum ___ bir form doldurdum.", options: ["gelmeince", "gelmeyince", "gelmiyerken"], answer: "gelmeyince" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne zaman? Ne yaparken?",
            intro: "-ken ve -ınca ile cevap ver.",
            items: [
              { q: "Yemek yerken ne yaparsın?", sample: "Yemek yerken haberleri izlerim.", en: "What do you do while eating?" },
              { q: "Eve gelince ilk ne yaparsın?", sample: "Eve gelince ayakkabılarımı çıkarırım ve çay demlerim.", en: "What's the first thing you do when you get home?" },
              { q: "Çocukken ne yapmayı seviyordun?", sample: "Çocukken bisiklete binmeyi seviyordum.", en: "What did you love doing as a child?" },
              { q: "Ders bitince ne yapacaksın?", sample: "Ders bitince bir arkadaşımla buluşacağım.", en: "What will you do when the lesson ends?" },
              { q: "Yolculuk yaparken ne yaparsın?", sample: "Yolculuk yaparken müzik dinlerim ve uyurum.", en: "What do you do while travelling?" },
              { q: "Hiç bavulun kayboldu mu?", sample: "Evet, bir kez Roma'da kayboldu!", en: "Has your suitcase ever got lost?" },
              { q: "Uçakta pencere kenarını mı seversin, koridoru mu?", sample: "Pencere kenarını severim çünkü manzarayı izlerim.", en: "Do you prefer the window or the aisle on a plane?" },
              { q: "Türkiye'ye gelince ilk ne yapacaksın?", sample: "Türkiye'ye gelince hemen balık ekmek yiyeceğim!", en: "What will you do first when you come to Turkey?" },
              { q: "Ders çalışırken müzik dinler misin?", sample: "Hayır, çalışırken sessizlik isterim.", en: "Do you listen to music while studying?" },
              { q: "Öğrenciyken nerede yaşıyordun?", sample: "Öğrenciyken Manchester'da yaşıyordum.", en: "Where did you live when you were a student?" }
            ]
          }
        ]
      },

      /* ---------------- 12. Ders: -madan önce / -dıktan sonra ---------------- */
      {
        title: "Formu Doldurduktan Sonra…",
        summary: "-madan önce · -dıktan sonra · -madan (without) · Bankada",
        intro: "Marie yeni işinden maaş alacak, bu yüzden bir banka hesabı açması gerekiyor. Bankada her şeyin bir sırası var! Bu derste iki olayın sırasını anlatmayı öğreneceğiz: <b>Gişeye gitmeden önce sıra numarası alın. Formu doldurduktan sonra imzalayın.</b>",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "deniz",
            leftText: "Hesap açmak istiyorum.",
            rightText: "Buyurun, oturun!",
            caption: "Marie bankada. Banka görevlisi Deniz Hanım ona yardım ediyor.",
            setting: "bank"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Banka kelimeleri. Örnek cümlelerde -madan önce ve -dıktan sonra'yı bul.",
            items: [
              { tr: "şube", kind: "isim", en: "branch (of a bank)", ex: "Bankanın en yakın şubesi Kadıköy'de.", exEn: "The bank's nearest branch is in Kadıköy." },
              { tr: "gişe", kind: "isim", en: "counter, ticket window", ex: "Gişeye gitmeden önce sıra numarası alın.", exEn: "Take a queue number before going to the counter." },
              { tr: "sıra numarası", kind: "isim", en: "queue number", ex: "Sıra numaram A42. Önümde on kişi var!", exEn: "My queue number is A42. There are ten people in front of me!" },
              { tr: "para çekmek", kind: "fiil", en: "to withdraw money", ex: "Alışverişe çıkmadan önce bankamatikten para çektim.", exEn: "I withdrew money from the cash machine before going shopping." },
              { tr: "para yatırmak", kind: "fiil", en: "to deposit money", ex: "Maaşımı aldıktan sonra biraz para yatırırım.", exEn: "After I get my salary I deposit some money." },
              { tr: "havale", kind: "isim", en: "bank transfer", ex: "Kirayı her ay havaleyle ödüyorum.", exEn: "I pay the rent by bank transfer every month." },
              { tr: "döviz", kind: "isim", en: "foreign currency", ex: "Döviz bürosunda euro bozdurdum.", exEn: "I changed euros at the exchange office." },
              { tr: "bozdurmak", kind: "fiil", en: "to change (money); to break (a note)", ex: "Yüz lirayı bozdurabilir misiniz? Bozuk param yok.", exEn: "Could you break a hundred lira? I have no small change." },
              { tr: "bankamatik", kind: "isim", en: "cash machine, ATM", ex: "Eyvah! Bankamatik kartımı yuttu!", exEn: "Oh no! The ATM swallowed my card!" },
              { tr: "faiz", kind: "isim", en: "interest (on money)", ex: "Bu hesabın faizi çok yüksek.", exEn: "This account's interest is very high." }
            ]
          },
          {
            type: "table",
            title: "-madan / -meden önce: before doing",
            intro: "Kök + <b>-madan / -meden</b> + <b>önce</b>. Sadece iki şekli var (a / e) ve kişi eki almaz.",
            head: ["Fiil", "-madan önce", "Örnek"],
            rows: [
              ["yemek", "ye<b>meden önce</b>", "Yemek ye<b>meden önce</b> ellerini yıka."],
              ["gitmek", "git<b>meden önce</b>", "Bankaya git<b>meden önce</b> pasaportunu al."],
              ["çıkmak", "çık<b>madan önce</b>", "Evden çık<b>madan önce</b> ışıkları kapat."],
              ["imzalamak", "imzala<b>madan önce</b>", "İmzala<b>madan önce</b> sözleşmeyi oku."],
              ["uyumak", "uyu<b>madan önce</b>", "Uyu<b>madan önce</b> kitap okurum."]
            ]
          },
          {
            type: "note",
            title: "-madan tek başına: without",
            text: "<b>önce</b> olmadan <b>-madan / -meden</b> “without doing” demek:<br>Kahvaltı yap<b>madan</b> evden çıktım. (without having breakfast)<br>Hiç düşün<b>meden</b> evet dedim. (without thinking)<br>Sor<b>madan</b> alma! (Don't take it without asking!)"
          },
          {
            type: "table",
            title: "-dıktan / -dikten sonra: after doing",
            intro: "Kök + <b>-dıktan / -dikten / -duktan / -dükten</b> + <b>sonra</b>. Ünlü uyumuna göre dört şekli var. Fıstıkçı Şahap harflerinden sonra <b>d → t</b>: çık<b>tıktan</b>, iç<b>tikten</b>.",
            head: ["Fiil", "-dıktan sonra", "Örnek"],
            rows: [
              ["yemek", "ye<b>dikten sonra</b>", "Yemek ye<b>dikten sonra</b> çay içeriz."],
              ["almak", "al<b>dıktan sonra</b>", "Maaşımı al<b>dıktan sonra</b> kirayı öderim."],
              ["okumak", "oku<b>duktan sonra</b>", "Formu oku<b>duktan sonra</b> imzaladım."],
              ["görmek", "gör<b>dükten sonra</b>", "Filmi gör<b>dükten sonra</b> kitabını okudum."],
              ["çıkmak", "çık<b>tıktan sonra</b>", "İşten çık<b>tıktan sonra</b> bankaya gittim."],
              ["bitmek", "bit<b>tikten sonra</b>", "Ders bit<b>tikten sonra</b> kafeye gidelim."]
            ]
          },
          {
            type: "table",
            title: "Hatırla: isimlerle -dan önce / -dan sonra",
            intro: "İsimlerle de aynı mantık: isim + <b>-dan / -den</b> + önce / sonra.",
            head: ["Önce", "Sonra"],
            rows: [
              ["kahvaltı<b>dan</b> önce", "kahvaltı<b>dan</b> sonra"],
              ["ders<b>ten</b> önce", "ders<b>ten</b> sonra"],
              ["saat beş<b>ten</b> önce", "saat beş<b>ten</b> sonra"],
              ["bir hafta önce (a week ago)", "bir hafta sonra (a week later)"]
            ]
          },
          {
            type: "note",
            title: "-dıktan sonra mı, -ınca mı?",
            text: "İkisi de “önce biri, sonra diğeri” anlatır.<br><b>-ınca:</b> hemen sonra, bir anda. Eve gel<b>ince</b> seni ararım.<br><b>-dıktan sonra:</b> adım adım, sıra önemli. Talimatlarda çok kullanılır: Formu doldur<b>duktan sonra</b> imzalayın."
          },
          {
            type: "reading",
            title: "Hesap açmak: adım adım",
            intro: "Bankanın internet sitesindeki rehberi oku. Fiillerin sırasına dikkat et.",
            paragraphs: [
              { tr: "<b>1.</b> Bankaya gitmeden önce kimliğinizi ya da pasaportunuzu hazırlayın.", en: "1. Before going to the bank, get your ID card or passport ready." },
              { tr: "<b>2.</b> Şubeye girdikten sonra makineden sıra numarası alın.", en: "2. After entering the branch, take a queue number from the machine." },
              { tr: "<b>3.</b> Numaranız ekranda çıkınca gişeye gidin.", en: "3. When your number appears on the screen, go to the counter." },
              { tr: "<b>4.</b> Formu doldurduktan sonra okuyun ve imzalayın. Okumadan imzalamayın!", en: "4. After filling in the form, read it and sign. Don't sign without reading!" },
              { tr: "<b>5.</b> Kartınızı aldıktan sonra bankamatikten şifrenizi değiştirin. Şifrenizi kimseye söylemeyin!", en: "5. After receiving your card, change your PIN at a cash machine. Don't tell anyone your PIN!" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Bankada",
            left: "deniz",
            lines: [
              { who: "deniz", tr: "Buyurun, hoş geldiniz. Nasıl yardımcı olabilirim?", en: "Welcome. How can I help you?" },
              { who: "marie", tr: "Merhaba. Bir hesap açmak istiyorum. Yeni bir işe başladım, maaşım bu hesaba yatacak.", en: "Hello. I'd like to open an account. I've started a new job, my salary will be paid into this account." },
              { who: "deniz", tr: "Tabii. Pasaportunuz yanınızda mı?", en: "Of course. Do you have your passport with you?" },
              { who: "marie", tr: "Evet, burada. İkamet iznim de var.", en: "Yes, here it is. I have my residence permit too." },
              { who: "deniz", tr: "Çok güzel. Hesap açmadan önce bu formu doldurmanız gerekiyor.", en: "Very good. Before opening the account you need to fill in this form." },
              { who: "marie", tr: "Tamam… Adres, telefon, e-posta… Doldurdum!", en: "OK… Address, phone, e-mail… Done!" },
              { who: "deniz", tr: "Teşekkürler. İmzalamadan önce lütfen sözleşmeyi okuyun.", en: "Thank you. Please read the contract before signing." },
              { who: "marie", tr: "Okudum. Nereyi imzalayayım?", en: "I've read it. Where shall I sign?" },
              { who: "deniz", tr: "Burayı ve burayı… Tamam, hesabınız hazır! Kartınız bir hafta sonra şubeye gelecek.", en: "Here and here… OK, your account is ready! Your card will arrive at the branch in a week." },
              { who: "marie", tr: "Kartı aldıktan sonra ne yapmalıyım?", en: "What should I do after I get the card?" },
              { who: "deniz", tr: "Bankamatikte şifrenizi değiştirin. Şifrenizi kimseye söylemeyin!", en: "Change your PIN at a cash machine. Don't tell anyone your PIN!" },
              { who: "marie", tr: "Tabii. Bir sorum daha var: Fransa'ya anneme para göndermek istiyorum. Havale yapabilir miyim?", en: "Of course. I have one more question: I want to send money to my mum in France. Can I make a transfer?" },
              { who: "deniz", tr: "Evet ama yurt dışı havalesinde komisyon var. Mobil uygulamadan yapmak daha kolay.", en: "Yes, but there's a fee for international transfers. It's easier to do it in the mobile app." },
              { who: "marie", tr: "Anladım. Bir de elli euro bozdurmak istiyorum.", en: "I see. I'd also like to change fifty euros." },
              { who: "deniz", tr: "Döviz için iki numaralı gişeye gidin lütfen. Gitmeden önce yeni bir sıra numarası alın!", en: "For foreign currency please go to counter number two. Take a new queue number before you go!" },
              { who: "marie", tr: "Çok teşekkür ederim, iyi günler!", en: "Thank you very much, have a nice day!" },
              { who: "deniz", tr: "Rica ederim, iyi günler!", en: "You're welcome, have a nice day!" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: -dıktan sonra",
            intro: "Doğru eki seç. Ünlü uyumu ve Fıstıkçı Şahap!",
            options: ["-dıktan", "-dikten", "-tıktan"],
            items: [
              { word: "ye", options: ["-dıktan", "-dikten", "-tikten"], answer: "-dikten", after: "sonra" },
              { word: "al", options: ["-dıktan", "-dikten", "-tıktan"], answer: "-dıktan", after: "sonra" },
              { word: "oku", options: ["-dıktan", "-duktan", "-tuktan"], answer: "-duktan", after: "sonra" },
              { word: "gör", options: ["-dükten", "-dikten", "-tükten"], answer: "-dükten", after: "sonra" },
              { word: "çık", options: ["-dıktan", "-tıktan", "-tikten"], answer: "-tıktan", after: "sonra" },
              { word: "iç", options: ["-dikten", "-tikten", "-tıktan"], answer: "-tikten", after: "sonra" },
              { word: "gel", options: ["-dikten", "-dıktan", "-tikten"], answer: "-dikten", after: "sonra" },
              { word: "konuş", options: ["-duktan", "-tuktan", "-tıktan"], answer: "-tuktan", after: "sonra" },
              { word: "otur", options: ["-duktan", "-dıktan", "-tuktan"], answer: "-duktan", after: "sonra" },
              { word: "bitir", options: ["-dıktan", "-dikten", "-tikten"], answer: "-dikten", after: "sonra" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Yemek ___ önce ellerini yıka.", options: ["yemeden", "yedikten", "yiyince"], answer: "yemeden" },
              { q: "Formu ___ sonra imzalayın.", options: ["doldurmadan", "doldurduktan", "doldurdıktan"], answer: "doldurduktan" },
              { q: "Kahvaltı ___ evden çıktım, şimdi çok açım.", options: ["yapmadan", "yaptıktan", "yapınca"], answer: "yapmadan" },
              { q: "İşten ___ sonra spora gidiyorum.", options: ["çıkdıktan", "çıktıktan", "çıkmadan"], answer: "çıktıktan" },
              { q: "Uyumadan ___ kitap okurum.", options: ["önce", "sonra", "kadar"], answer: "önce" },
              { q: "Ders___ sonra kafeye gidelim.", options: ["den", "ten", "tan"], answer: "ten" },
              { q: "Sözleşmeyi ___ imzalama!", options: ["okumadan", "okuduktan", "okuyunca"], answer: "okumadan" },
              { q: "Bankamatikten para ___ sonra markete gittim.", options: ["çekmeden", "çekdikten", "çektikten"], answer: "çektikten" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Önce ne, sonra ne?",
            intro: "-madan önce, -dıktan sonra ve -madan ile cevap ver.",
            items: [
              { q: "Sabah evden çıkmadan önce ne yaparsın?", sample: "Evden çıkmadan önce kahvaltı yaparım ve haberleri okurum.", en: "What do you do before leaving home in the morning?" },
              { q: "İşten ya da okuldan çıktıktan sonra ne yaparsın?", sample: "İşten çıktıktan sonra spora giderim.", en: "What do you do after leaving work or school?" },
              { q: "Uyumadan önce ne yaparsın?", sample: "Uyumadan önce biraz kitap okurum.", en: "What do you do before going to sleep?" },
              { q: "Senin ülkende banka hesabı açmak için ne gerekiyor?", sample: "Pasaport ve adres belgesi gerekiyor.", en: "What do you need to open a bank account in your country?" },
              { q: "Nakit mi kullanırsın, kart mı?", sample: "Genellikle kartla öderim, nakit çok az kullanırım.", en: "Do you use cash or card?" },
              { q: "Türkiye'ye gelmeden önce ne yaptın?", sample: "Türkiye'ye gelmeden önce biraz Türkçe öğrendim.", en: "What did you do before coming to Turkey?" },
              { q: "Bu dersten sonra ne yapacaksın?", sample: "Dersten sonra alışverişe gideceğim.", en: "What will you do after this lesson?" },
              { q: "Hiç bankamatik kartını yuttu mu?", sample: "Evet, bir kez! Çok korktum.", en: "Has a cash machine ever swallowed your card?" },
              { q: "Hiç düşünmeden bir şey yaptın mı?", sample: "Evet, hiç düşünmeden bir köpek aldım!", en: "Have you ever done something without thinking?" },
              { q: "Yeni bir telefon aldıktan sonra ilk ne yaparsın?", sample: "Telefonu aldıktan sonra önce fotoğraflarımı aktarırım.", en: "What's the first thing you do after buying a new phone?" }
            ]
          }
        ]
      },

      /* ---------------- 13. Ders: -mış ---------------- */
      {
        title: "Duydun mu? Kafe Kapanmış!",
        summary: "-mış: duyduğumuz ve sonradan öğrendiğimiz şeyler · Dedikodu · Masal",
        intro: "Marie kötü bir haber duydu: Mehmet Bey'in kafesi kapanmış! Ama bu doğru mu, yoksa sadece bir dedikodu mu? Bu derste kendimiz görmediğimiz, başkasından duyduğumuz ya da sonradan fark ettiğimiz olayları anlatmayı öğreneceğiz: <b>Mehmet Bey'in kafesi kapanmış!</b>",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "ayse",
            leftText: "Kafe kapanmış!",
            rightText: "Kim söyledi?",
            caption: "Marie, Ayşe'ye duyduğu haberi anlatıyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Örnek cümlelerde -mış'ı bul.",
            items: [
              { tr: "dedikodu", kind: "isim", en: "gossip", ex: "Ali Bey dedikoduyu çok sever.", exEn: "Ali Bey loves gossip." },
              { tr: "söylenti", kind: "isim", en: "rumour", ex: "Bir söylentiye göre Elif hamileymiş.", exEn: "According to a rumour, Elif is pregnant." },
              { tr: "şaşırmak", kind: "fiil", en: "to be surprised", ex: "Haberi duyunca çok şaşırdım.", exEn: "I was very surprised when I heard the news." },
              { tr: "meğer", kind: "zarf", en: "it turns out (that)", ex: "Meğer Tom Türkçe biliyormuş!", exEn: "It turns out Tom knew Turkish!" },
              { tr: "galiba", kind: "zarf", en: "I think, probably", ex: "Galiba yağmur yağacak.", exEn: "I think it's going to rain." },
              { tr: "kapanmak", kind: "fiil", en: "to close (down)", ex: "Köşedeki fırın kapanmış.", exEn: "Apparently the bakery on the corner has closed down." },
              { tr: "terfi etmek", kind: "fiil", en: "to be promoted", ex: "Duydun mu? Ayşe terfi etmiş!", exEn: "Have you heard? Ayşe has been promoted!" },
              { tr: "piyango", kind: "isim", en: "lottery", ex: "Komşumuza piyango çıkmış!", exEn: "Apparently our neighbour won the lottery!" },
              { tr: "masal", kind: "isim", en: "fairy tale", ex: "Masallar hep “Bir varmış, bir yokmuş” diye başlar.", exEn: "Fairy tales always begin with “Once upon a time”." },
              { tr: "kürk", kind: "isim", en: "fur coat", ex: "Nasreddin Hoca kürkünü giymiş ve düğüne gitmiş.", exEn: "Nasreddin Hodja put on his fur coat and went to the wedding." }
            ]
          },
          {
            type: "table",
            title: "-mış: kök + -mış + kişi eki",
            intro: "Ek ünlü uyumuna göre <b>-mış / -miş / -muş / -müş</b> olur. Kişi ekleri: <b>-ım, -sın, —, -ız, -sınız, -lar</b>.",
            head: ["Kişi", "gelmek", "almak", "okumak", "görmek"],
            rows: [
              ["ben", "gel<b>mişim</b>", "al<b>mışım</b>", "oku<b>muşum</b>", "gör<b>müşüm</b>"],
              ["sen", "gel<b>mişsin</b>", "al<b>mışsın</b>", "oku<b>muşsun</b>", "gör<b>müşsün</b>"],
              ["o", "gel<b>miş</b>", "al<b>mış</b>", "oku<b>muş</b>", "gör<b>müş</b>"],
              ["biz", "gel<b>mişiz</b>", "al<b>mışız</b>", "oku<b>muşuz</b>", "gör<b>müşüz</b>"],
              ["siz", "gel<b>mişsiniz</b>", "al<b>mışsınız</b>", "oku<b>muşsunuz</b>", "gör<b>müşsünüz</b>"],
              ["onlar", "gel<b>mişler</b>", "al<b>mışlar</b>", "oku<b>muşlar</b>", "gör<b>müşler</b>"]
            ]
          },
          {
            type: "note",
            title: "-mış'ı ne zaman kullanırız?",
            text: "<b>1. Başkasından duyduğumuz şeyler:</b> Mehmet Bey'in kafesi kapan<b>mış</b>. (Ali Bey söyledi.)<br><b>2. Sonradan fark ettiğimiz şeyler:</b> Aa, gece kar yağ<b>mış</b>! (Yağarken görmedim, sabah gördüm.) · Eyvah, anahtarımı unut<b>muşum</b>!<br><b>3. Şaşırdığımız şeyler:</b> Ne kadar büyü<b>müşsün</b>! (You've grown so much!)<br><b>4. Masallar ve fıkralar:</b> Bir var<b>mış</b>, bir yok<b>muş</b>…"
          },
          {
            type: "table",
            title: "-dı mı, -mış mı?",
            intro: "<b>-dı:</b> Ben gördüm, eminim. <b>-mış:</b> Ben görmedim; duydum ya da sonradan anladım.",
            head: ["-dı: gördüm", "-mış: duydum / sonradan anladım"],
            rows: [
              ["Mehmet Bey kafeyi kapat<b>tı</b>. (Gözümle gördüm.)", "Mehmet Bey kafeyi kapat<b>mış</b>. (Biri söyledi.)"],
              ["Dün kar yağ<b>dı</b>. (Pencereden izledim.)", "Sabah baktım: Kar yağ<b>mış</b>!"],
              ["Ayşe hasta<b>ydı</b>. (Onu gördüm.)", "Ayşe hasta<b>ymış</b>. (Annesi söyledi.)"],
              ["Tom maratonu bitir<b>di</b>. (Oradaydım.)", "Tom maratonu bitir<b>miş</b>. (Instagram'da gördüm.)"]
            ]
          },
          {
            type: "table",
            title: "Olumsuz, soru ve isimlerle",
            intro: "Olumsuz: gel<b>me</b>miş. Soru: Gelmiş <b>mi</b>? İsimlerle: hasta<b>ymış</b>, evde<b>ymiş</b> (apparently). Bir de <b>-iyormuş</b> var: “apparently is doing”.",
            head: ["Yapı", "Örnek", "Anlamı"],
            rows: [
              ["Olumsuz", "Kafe kapan<b>mamış</b>.", "Apparently the café hasn't closed."],
              ["Soru", "Kafe kapanmış <b>mı</b>?", "Has the café (really) closed?"],
              ["İsimle", "Yeni kafe çok büyük<b>müş</b>.", "Apparently the new café is very big."],
              ["İsimle", "Marie dün evde<b>ymiş</b>.", "Apparently Marie was at home yesterday."],
              ["-iyormuş", "Yeni kafe denize bak<b>ıyormuş</b>.", "Apparently the new café looks out on the sea."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Duydun mu?",
            left: "marie",
            lines: [
              { who: "marie", tr: "Ayşe, duydun mu? Mehmet Bey'in kafesi kapanmış!", en: "Ayşe, have you heard? Mehmet Bey's café has closed down!" },
              { who: "ayse", tr: "Ne? Gerçekten mi? Kim söyledi?", en: "What? Really? Who said so?" },
              { who: "marie", tr: "Kapıcı Ali Bey söyledi. Mehmet Bey dün kafeyi kapatmış ve İzmir'e taşınmış.", en: "Ali Bey the caretaker told me. Apparently Mehmet Bey closed the café yesterday and moved to İzmir." },
              { who: "ayse", tr: "Olamaz! Peki sen ne yapacaksın? Orada çalışıyorsun!", en: "No way! So what will you do? You work there!" },
              { who: "marie", tr: "Bilmiyorum… Ama dur, bir şey daha duydum: Mehmet Bey'e piyango çıkmış!", en: "I don't know… But wait, I heard something else: apparently Mehmet Bey won the lottery!" },
              { who: "ayse", tr: "Ha ha! Galiba bu bir dedikodu. Ali Bey her şeyi büyütür.", en: "Ha ha! I think this is gossip. Ali Bey exaggerates everything." },
              { who: "marie", tr: "Belki… Ama Ali Bey'e göre İzmir'deki yeni kafe çok büyükmüş ve denize bakıyormuş.", en: "Maybe… But according to Ali Bey, the new café in İzmir is very big and looks out on the sea." },
              { who: "ayse", tr: "Mehmet Bey'i aradın mı?", en: "Did you call Mehmet Bey?" },
              { who: "marie", tr: "Hayır… Dur, telefonuma bakayım. Aa, Mehmet Bey bana bir mesaj yazmış!", en: "No… Wait, let me check my phone. Oh, Mehmet Bey has written me a message!" },
              { who: "ayse", tr: "Ne yazmış? Oku, oku!", en: "What did he write? Read it, read it!" },
              { who: "marie", tr: "“Marie Hanım, kafeyi bir hafta kapattık. İçeriyi boyuyoruz. Pazartesi açıyoruz, görüşürüz!”", en: "“Ms Marie, we've closed the café for a week. We're painting the inside. We open on Monday, see you!”" },
              { who: "ayse", tr: "Meğer kafe kapanmamış! Sadece boya yapıyorlarmış!", en: "So the café hasn't closed after all! They're just painting!" },
              { who: "marie", tr: "Meğer piyango da yalanmış! Ha ha!", en: "And the lottery was a lie too! Ha ha!" },
              { who: "ayse", tr: "Dedikodulara inanmamak lazım!", en: "You shouldn't believe gossip!" }
            ]
          },
          {
            type: "note",
            title: "Masal kalıbı",
            text: "Türk masalları hep şöyle başlar: <b>Bir varmış, bir yokmuş…</b> (Once upon a time, lit. “there was, there wasn't”)<br>Ve şöyle biter: <b>Gökten üç elma düşmüş…</b> (Three apples fell from the sky…)<br>Masallarda ve fıkralarda bütün fiiller <b>-mış</b> ile anlatılır, çünkü bu olayları biz görmedik!"
          },
          {
            type: "reading",
            title: "Fıkra: Ye kürküm ye!",
            intro: "Nasreddin Hoca, Türkiye'nin en ünlü komik karakteri. Bu fıkrayı oku ve bütün -mış'ları bul.",
            paragraphs: [
              { tr: "Bir gün Nasreddin Hoca bir düğüne gitmiş. Eski ve basit kıyafetler giymiş. Düğünde kimse onunla konuşmamış, kimse ona yemek vermemiş.", en: "One day Nasreddin Hodja went to a wedding. He was wearing old, simple clothes. At the wedding nobody talked to him and nobody gave him any food." },
              { tr: "Hoca hemen eve dönmüş ve en güzel kürkünü giymiş. Sonra tekrar düğüne gitmiş. Bu sefer herkes “Buyurun Hocam, hoş geldiniz!” demiş ve onu en güzel masaya oturtmuşlar.", en: "The Hodja went straight home and put on his finest fur coat. Then he went back to the wedding. This time everyone said “Welcome, Hodja, please come in!” and sat him at the best table." },
              { tr: "Yemek gelince Hoca kürkünün kolunu çorbaya sokmuş ve “Ye kürküm ye!” demiş. Herkes çok şaşırmış: “Hocam, ne yapıyorsunuz?” Hoca cevap vermiş: “Siz bu yemeği bana değil, kürküme veriyorsunuz. O zaman kürküm yesin!”", en: "When the food came, the Hodja dipped the sleeve of his fur coat into the soup and said “Eat, my fur coat, eat!” Everyone was very surprised: “Hodja, what are you doing?” The Hodja answered: “You're not giving this food to me, but to my fur coat. So let my fur coat eat!”" }
            ]
          },
          {
            type: "mcq",
            title: "Fıkrayı anladın mı?",
            items: [
              { q: "Hoca düğüne ilk gittiğinde ne giymiş?", options: ["Eski kıyafetler", "Kürk", "Takım elbise"], answer: "Eski kıyafetler" },
              { q: "İnsanlar Hoca'ya ilk gelişinde ne yapmış?", options: ["Ona yemek vermemiş", "Onu en iyi masaya oturtmuş", "Onunla dans etmiş"], answer: "Ona yemek vermemiş" },
              { q: "Hoca kürkünün kolunu nereye sokmuş?", options: ["Çaya", "Çorbaya", "Pastaya"], answer: "Çorbaya" },
              { q: "Bu fıkranın mesajı ne olabilir?", options: ["İnsanlara kıyafetlerine göre değer vermemeliyiz", "Kürk çok pahalı", "Düğünlere gitmemeliyiz"], answer: "İnsanlara kıyafetlerine göre değer vermemeliyiz" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: -mış, -miş, -muş, -müş",
            options: ["-mış", "-miş", "-muş", "-müş"],
            items: [
              { word: "gel", answer: "-miş" },
              { word: "al", answer: "-mış" },
              { word: "oku", answer: "-muş" },
              { word: "gör", answer: "-müş" },
              { word: "yap", answer: "-mış" },
              { word: "iç", answer: "-miş" },
              { word: "otur", answer: "-muş" },
              { word: "gül", answer: "-müş" },
              { word: "bitir", answer: "-miş" },
              { word: "uyu", answer: "-muş" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: -dı mı, -mış mı?",
            items: [
              { q: "Sabah pencereden baktım. Gece kar ___!", options: ["yağmış", "yağdı", "yağıyor"], answer: "yağmış" },
              { q: "Ayşe bana “Dün sinemaya gittim” dedi. Yani Ayşe dün sinemaya ___.", options: ["gitmiş", "gidecek", "gidiyor"], answer: "gitmiş" },
              { q: "Ben oradaydım, kendi gözlerimle gördüm: Tom maratonu ___!", options: ["bitirdi", "bitirmiş", "bitiriyormuş"], answer: "bitirdi" },
              { q: "Bir varmış, bir ___…", options: ["yoktu", "yokmuş", "yok"], answer: "yokmuş" },
              { q: "Sen ne kadar ___! Seni tanıyamadım.", options: ["büyüdün mü", "büyüyorsun", "büyümüşsün"], answer: "büyümüşsün" },
              { q: "Marie dün hasta___, bu yüzden derse gelmemiş.", options: ["ymış", "ydı", "ymiş"], answer: "ymış" },
              { q: "Duydun mu? Komşumuza piyango ___!", options: ["çıkmış", "çıktı mı", "çıkıyor"], answer: "çıkmış" },
              { q: "– Kafe kapanmış ___? – Hayır, kapanmamış.", options: ["mi", "mı", "mu"], answer: "mı" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne duydun?",
            intro: "-mış ile anlat. Unutma: Kendin görmediysen -mış!",
            items: [
              { q: "Bu hafta ne haber duydun?", sample: "Duydum ki şehirde büyük bir konser varmış.", en: "What news did you hear this week?" },
              { q: "Ailende ya da arkadaşlarında son zamanlarda ne olmuş?", sample: "Kuzenim nişanlanmış!", en: "What has happened recently in your family or among your friends?" },
              { q: "Hangi masalları biliyorsun? Birini -mış ile anlat.", sample: "Bir varmış, bir yokmuş. Küçük bir kız ormana gitmiş…", en: "Which fairy tales do you know? Tell one using -mış." },
              { q: "Hiç bir dedikoduya inandın mı?", sample: "Evet! Meğer hepsi yalanmış.", en: "Have you ever believed a piece of gossip?" },
              { q: "Bir arkadaşını uzun zaman sonra gördün. Ne dersin?", sample: "Ne kadar değişmişsin! Saçlarını kestirmişsin!", en: "You see a friend after a long time. What do you say?" },
              { q: "Sabah uyandın ve pencereden baktın. Ne görebilirsin?", sample: "Aa, gece yağmur yağmış!", en: "You wake up and look out of the window. What might you see?" },
              { q: "Evden çıktın ve bir şeyi unuttuğunu fark ettin. Ne dersin?", sample: "Eyvah, anahtarımı evde unutmuşum!", en: "You left home and realised you forgot something. What do you say?" },
              { q: "Nasreddin Hoca'yı tanıyor musun? Senin ülkende de böyle komik bir karakter var mı?", sample: "Evet, bizim ülkemizde de çok komik bir karakter varmış…", en: "Do you know Nasreddin Hodja? Is there a funny character like him in your country?" },
              { q: "Son izlediğin filmi -mış ile anlat.", sample: "Bir adam bir adada yalnız kalmış ve…", en: "Tell the story of the last film you watched using -mış." },
              { q: "-dı ile -mış arasındaki farkı kendi örneğinle anlat.", sample: "“Tom geldi” dersem onu gördüm. “Tom gelmiş” dersem duydum.", en: "Explain the difference between -dı and -mış with your own example." }
            ]
          }
        ]
      },

      /* ---------------- 14. Ders: Ara tekrar ---------------- */
      {
        title: "Ara Tekrar",
        summary: "1–13. derslerin tekrarı · 10 deyim · 5 test",
        intro: "A2'nin yarısını bitirdin! Bu derste şimdiye kadar öğrendiklerimizi tekrar ediyoruz. Yeni kelime yerine bu sefer Türklerin her gün kullandığı <b>10 deyim</b> öğreneceğiz.",
        blocks: [
          { type: "lessonSummary", title: "Şimdiye kadar neler öğrendik?", level: "a2", upTo: 13 },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni deyimi",
            intro: "Deyimler kelime kelime çevrilmez; anlamlarını bütün olarak öğrenmeliyiz. Örneklerde A2 dilbilgisini de tekrar et!",
            items: [
              { tr: "göz atmak", kind: "deyim", en: "to have a quick look (lit. to throw an eye)", ex: "Toplantıdan önce bu dosyaya bir göz atar mısın?", exEn: "Could you have a quick look at this file before the meeting?" },
              { tr: "kulak vermek", kind: "deyim", en: "to listen carefully (lit. to give an ear)", ex: "Bana kulak ver, sana önemli bir şey söyleyeceğim.", exEn: "Listen to me carefully, I'm going to tell you something important." },
              { tr: "ağzı kulaklarında", kind: "deyim", en: "grinning from ear to ear", ex: "Tom maratonu bitirdikten sonra ağzı kulaklarındaydı.", exEn: "After finishing the marathon Tom was grinning from ear to ear." },
              { tr: "eli açık", kind: "deyim", en: "generous (lit. open-handed)", ex: "Dedem çok eli açık biri. Herkese hediye alır.", exEn: "My grandpa is very generous. He buys everyone presents." },
              { tr: "burnu havada", kind: "deyim", en: "stuck-up, snobbish (lit. nose in the air)", ex: "Yeni komşumuz biraz burnu havada, kimseyle konuşmuyor.", exEn: "Our new neighbour is a bit stuck-up, she doesn't talk to anyone." },
              { tr: "çenesi düşük", kind: "deyim", en: "chatterbox (lit. his jaw has dropped)", ex: "Ali Bey çok çenesi düşük, bütün dedikoduları anlatıyor!", exEn: "Ali Bey is a real chatterbox, he tells all the gossip!" },
              { tr: "canı sıkılmak", kind: "deyim", en: "to be bored; to be upset", ex: "Elektrikler gidince çocukların canı çok sıkıldı.", exEn: "When the power went off the children got very bored." },
              { tr: "dili dolaşmak", kind: "deyim", en: "to get tongue-tied", ex: "İş görüşmesinde çok heyecanlıydım, dilim dolaştı.", exEn: "I was very nervous at the job interview, I got tongue-tied." },
              { tr: "başı dönmek", kind: "deyim", en: "to feel dizzy", ex: "Sabah kahvaltı yapmadan koştum, başım döndü.", exEn: "I ran in the morning without having breakfast and felt dizzy." },
              { tr: "kafa dengi", kind: "deyim", en: "like-minded, on the same wavelength (informal)", ex: "Marie ile çok kafa dengiyiz, hem kitapları hem dizileri seviyoruz.", exEn: "Marie and I are on the same wavelength, we both love books and series." }
            ]
          },
          {
            type: "mcq",
            title: "Test 1: Zamanlar",
            intro: "Geniş zaman, gelecek zaman, -iyordu ve -mış.",
            items: [
              { q: "Ayşe her sabah yedide ___.", options: ["kalkar", "kalkır", "kalkecek"], answer: "kalkar" },
              { q: "Ben sigara ___.", options: ["içmezim", "içmem", "içmez"], answer: "içmem" },
              { q: "Yarın sinemaya ___ misin?", options: ["gidecek", "gideceksin", "gitecek"], answer: "gidecek" },
              { q: "Biz haftaya Bodrum'a ___.", options: ["gideceğiz", "gidecekiz", "gideciğiz"], answer: "gideceğiz" },
              { q: "Dün saat dokuzda ne ___?", options: ["yapıyordun", "yapacaksın", "yaparsın"], answer: "yapıyordun" },
              { q: "Ben duş alıyordum, birden elektrikler ___.", options: ["gidiyordu", "gitti", "gider"], answer: "gitti" },
              { q: "Çocukken her yaz köye ___.", options: ["gidiyorduk", "gideceğiz", "gidiyoruz"], answer: "gidiyorduk" },
              { q: "Duydun mu? Komşumuz Selin ___!", options: ["evlenmiş", "evlenmişsin", "evlendim mi"], answer: "evlenmiş" },
              { q: "Sabah baktım: Gece kar ___!", options: ["yağdı", "yağmış", "yağar"], answer: "yağmış" },
              { q: "Kediler balık ___.", options: ["sever", "sevir", "severler mi"], answer: "sever" }
            ]
          },
          {
            type: "mcq",
            title: "Test 2: Ekler ve yapılar",
            intro: "-ebilmek, -malı, lazım, emir, -la / -le, -lı / -sız, daha / en, bağlaçlar.",
            items: [
              { q: "Maalesef araba ___.", options: ["kullanamam", "kullanabilmem", "kullanamazım"], answer: "kullanamam" },
              { q: "Pencereyi ___ misiniz?", options: ["açabilir", "açebilir", "açabilirsiniz"], answer: "açabilir" },
              { q: "Daha çok su ___. (tavsiye)", options: ["içmelisin", "içmalısın", "içmeli misin"], answer: "içmelisin" },
              { q: "Yarın bankaya ___ lazım.", options: ["gitmem", "giderim", "gitmeliyim"], answer: "gitmem" },
              { q: "Öğretmen sınıfa: “Lütfen ___!”", options: ["oturun", "otur", "otursun"], answer: "oturun" },
              { q: "İzmir'e ___ gideceğiz.", options: ["uçağla", "uçakla", "uçakle"], answer: "uçakla" },
              { q: "Kahvemi ___ içerim, şeker sevmem.", options: ["şekerli", "şekerle", "şekersiz"], answer: "şekersiz" },
              { q: "İstanbul Türkiye'nin ___ kalabalık şehri.", options: ["daha", "en", "kadar"], answer: "en" },
              { q: "Yorgunum ___ dün gece hiç uyumadım.", options: ["çünkü", "bu yüzden", "ya da"], answer: "çünkü" },
              { q: "Ne çay ne kahve ___.", options: ["içmem", "içerim", "içmezim"], answer: "içerim" }
            ]
          },
          {
            type: "mcq",
            title: "Test 3: Ne zaman? Hangi sırayla?",
            intro: "-ken, -ınca, -madan önce, -dıktan sonra.",
            items: [
              { q: "Kitap ___ uyudum.", options: ["okurken", "okuyunca", "okumadan"], answer: "okurken" },
              { q: "Ders ___ kafeye gidelim.", options: ["biterken", "bitince", "bitmeden"], answer: "bitince" },
              { q: "Evden ___ önce ışıkları kapat.", options: ["çıkmadan", "çıktıktan", "çıkınca"], answer: "çıkmadan" },
              { q: "Formu ___ sonra imzalayın.", options: ["doldurmadan", "doldururken", "doldurduktan"], answer: "doldurduktan" },
              { q: "Öğrenci___ çok kitap okuyordum.", options: ["ken", "yken", "yince"], answer: "yken" },
              { q: "Kahvaltı ___ evden çıktım, çok açım!", options: ["yapmadan", "yaptıktan", "yaparken"], answer: "yapmadan" },
              { q: "Bavulum ___ bir form doldurdum.", options: ["gelmeyince", "gelmeden", "gelirken"], answer: "gelmeyince" },
              { q: "Yemek ___ televizyon izleme!", options: ["yerken", "yiyince", "yedikten"], answer: "yerken" }
            ]
          },
          {
            type: "mcq",
            title: "Test 4: Kelimeler",
            intro: "1–13. derslerin kelimeleri.",
            items: [
              { q: "Her gün aynı saatte yatan ve kalkan biri:", options: ["düzenli", "dağınık", "uykucu"], answer: "düzenli" },
              { q: "Ev arkadaşları her ay bunu öder:", options: ["kira", "maaş", "faiz"], answer: "kira" },
              { q: "Tatile giderken kıyafetlerimizi buna koyarız:", options: ["koli", "bavul", "tava"], answer: "bavul" },
              { q: "İş görüşmesine bunu götürürüz:", options: ["davetiye", "özgeçmiş", "biniş kartı"], answer: "özgeçmiş" },
              { q: "Taşınırken eşyalarımızı bunlara koyarız:", options: ["koli", "tencere", "gişe"], answer: "koli" },
              { q: "Yumurtaları bir kasede ___.", options: ["çırparız", "soyarız", "dökeriz"], answer: "çırparız" },
              { q: "Düğünde herkes el ele bu dansı yapar:", options: ["yoga", "halay", "maraton"], answer: "halay" },
              { q: "Uçağın geç kalması:", options: ["aktarma", "rötar", "iniş"], answer: "rötar" },
              { q: "Bankamatikten ___.", options: ["para çekeriz", "kira öderiz", "döviz yatırırız"], answer: "para çekeriz" },
              { q: "Elektrik kesintisinde bunu yakarız:", options: ["pil", "mum", "şarj"], answer: "mum" }
            ]
          },
          {
            type: "mcq",
            title: "Test 5: Ne dersin?",
            intro: "Duruma uygun cümleyi seç.",
            items: [
              { q: "Arkadaşın yemek yaptı ve sen yedin.", options: ["Kolay gelsin!", "Ellerine sağlık!", "Geçmiş olsun!"], answer: "Ellerine sağlık!" },
              { q: "Biri çalışıyor, yanından geçiyorsun.", options: ["Kolay gelsin!", "Afiyet olsun!", "Nice yıllara!"], answer: "Kolay gelsin!" },
              { q: "Yeni evlenen bir çifte:", options: ["Hayırlı olsun!", "Bir yastıkta kocayın!", "Kendine iyi bak!"], answer: "Bir yastıkta kocayın!" },
              { q: "Öğretmen çok hızlı konuşuyor.", options: ["Daha yavaş konuşur musunuz?", "Yavaş konuşmalıyım.", "Yavaş konuşuyordunuz."], answer: "Daha yavaş konuşur musunuz?" },
              { q: "Arkadaşın çok yorgun.", options: ["Erken yatmalısın.", "Erken yattın.", "Erken yatacağım."], answer: "Erken yatmalısın." },
              { q: "Saat geç oldu, eve gitmek istiyorsun.", options: ["Gitmen lazım.", "Kusura bakma, gitmem lazım.", "Gidiyordum."], answer: "Kusura bakma, gitmem lazım." },
              { q: "Bir arkadaşın yeni bir eve taşındı.", options: ["Yeni evin hayırlı olsun!", "Mutluluklar dilerim!", "Geçmiş olsun!"], answer: "Yeni evin hayırlı olsun!" },
              { q: "Bir dedikodu duydun ve arkadaşına anlatıyorsun.", options: ["Duydun mu? Kafe kapanmış!", "Kafe kapandı mı?", "Kafe kapanacak mıydı?"], answer: "Duydun mu? Kafe kapanmış!" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Kendini anlat",
            intro: "Uzun cevaplar ver ve her cevapta farklı bir zaman ya da yapı kullanmaya çalış.",
            items: [
              { q: "Normal bir gününü anlat. (geniş zaman)", sample: "Genellikle yedide kalkarım. Kahvaltı yaptıktan sonra işe giderim…", en: "Describe a normal day." },
              { q: "Gelecek yaz ne yapacaksın? (gelecek zaman)", sample: "Ailemle Kapadokya'ya gideceğim ve balona bineceğim.", en: "What will you do next summer?" },
              { q: "Çocukken nasıl bir hayatın vardı? (-iyordu)", sample: "Küçük bir kasabada yaşıyordum, her gün bisiklete biniyordum.", en: "What was your life like as a child?" },
              { q: "Neler yapabilirsin, neler yapamazsın?", sample: "Üç dil konuşabilirim ama hiç yüzemem.", en: "What can and can't you do?" },
              { q: "Türkiye'ye gelen bir arkadaşına ne tavsiye edersin?", sample: "Mutlaka vapura binmelisin ve menemen yemelisin!", en: "What would you advise a friend coming to Turkey?" },
              { q: "Senin şehrini İstanbul ile karşılaştır.", sample: "Benim şehrim İstanbul'dan daha küçük ama daha huzurlu.", en: "Compare your city with Istanbul." },
              { q: "En sevdiğin yemeğin tarifini ver. (emir kipi)", sample: "Önce soğanı doğra, sonra tavaya zeytinyağı dök…", en: "Give the recipe of your favourite dish." },
              { q: "Son zamanlarda ne duydun? (-mış)", sample: "Duydum ki en sevdiğim kafe kapanmış!", en: "What have you heard recently?" },
              { q: "Hangi arkadaşınla kafa dengisin? Neden?", sample: "Marie ile kafa dengiyiz çünkü ikimiz de gece kuşuyuz.", en: "Which friend are you on the same wavelength with? Why?" },
              { q: "Türkçe öğrenirken en çok neyi seviyorsun, en çok neyi zor buluyorsun?", sample: "Türkçe öğrenirken en çok konuşmayı seviyorum ama ekler çok zor!", en: "What do you love most and find hardest while learning Turkish?" }
            ]
          },
          {
            type: "note",
            title: "Tebrikler!",
            text: "A2'nin yarısını bitirdin! Artık alışkanlıklarını, planlarını ve geçmişini anlatabiliyorsun. Rica edebiliyor, tavsiye verebiliyor, karşılaştırabiliyor ve duyduğun haberleri aktarabiliyorsun. Şimdi ikinci yarıya hazırsın!"
          }
        ]
      },

      /* ---------------- 15. Ders: Dış görünüş ve karakter ---------------- */
      {
        title: "Uzun Boylu, Kıvırcık Saçlı",
        summary: "Dış görünüş ve karakter · -lı sıfatlar · gibi, benzemek",
        intro: "Tom'un kız kardeşi Emma İstanbul'a geliyor! Tom işte olacak, bu yüzden Ayşe onu havalimanında karşılayacak. Ama Ayşe, Emma'yı hiç görmedi. Bu derste insanların dış görünüşünü ve karakterini anlatmayı öğreneceğiz: <b>Emma uzun boylu, kıvırcık saçlı ve çok konuşkan biri.</b>",
        blocks: [
          {
            type: "scene",
            left: "ayse",
            right: "tom",
            leftText: "Emma nasıl biri?",
            rightText: "Kıvırcık saçlı!",
            caption: "Tom, kız kardeşi Emma'yı Ayşe'ye anlatıyor."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            items: [
              { tr: "sarışın", kind: "sıfat", en: "blond, fair-haired", ex: "Selin sarışın ama annesi esmer.", exEn: "Selin is blond but her mother is dark-haired." },
              { tr: "esmer", kind: "sıfat", en: "dark-haired, dark-skinned", ex: "Kerem uzun boylu ve esmer bir adam.", exEn: "Kerem is a tall, dark man." },
              { tr: "kıvırcık", kind: "sıfat", en: "curly", ex: "Emma'nın saçları kıvırcık ve kızıl.", exEn: "Emma's hair is curly and red." },
              { tr: "kel", kind: "sıfat", en: "bald", ex: "Dedem kel ama uzun bir bıyığı var.", exEn: "My grandpa is bald but he has a long moustache." },
              { tr: "çilli", kind: "sıfat", en: "freckled", ex: "Emma çilli. Yüzünde çok çil var.", exEn: "Emma is freckled. She has lots of freckles on her face." },
              { tr: "yakışıklı", kind: "sıfat", en: "handsome", ex: "Elif'in nişanlısı Burak çok yakışıklı.", exEn: "Elif's fiancé Burak is very handsome." },
              { tr: "konuşkan", kind: "sıfat", en: "talkative, chatty", ex: "Emma çok konuşkan, herkesle hemen arkadaş olur.", exEn: "Emma is very chatty, she makes friends with everyone right away." },
              { tr: "utangaç", kind: "sıfat", en: "shy", ex: "Küçük kardeşim çok utangaç, misafirlerle konuşmaz.", exEn: "My little brother is very shy, he doesn't talk to guests." },
              { tr: "sabırlı", kind: "sıfat", en: "patient", ex: "İyi bir öğretmen sabırlı olmalı.", exEn: "A good teacher should be patient." },
              { tr: "inatçı", kind: "sıfat", en: "stubborn", ex: "Marie çok inatçı, fikrini hiç değiştirmez.", exEn: "Marie is very stubborn, she never changes her mind." }
            ]
          },
          {
            type: "table",
            title: "Boy, saç, göz, yüz: -lı ile tarif",
            intro: "8. dersteki <b>-lı / -li / -lu / -lü</b> ekiyle insanları tarif ederiz: sıfat + isim + -lı. uzun boy<b>lu</b> = tall (lit. with a long height).",
            wrap: true,
            head: ["Ne?", "Örnekler"],
            rows: [
              ["<b>boy</b>", "uzun boy<b>lu</b> · kısa boy<b>lu</b> · orta boy<b>lu</b>"],
              ["<b>saç</b>", "uzun saç<b>lı</b> · kısa saç<b>lı</b> · kıvırcık saç<b>lı</b> · düz saç<b>lı</b> · kızıl saç<b>lı</b> (red) · kır saç<b>lı</b> (grey)"],
              ["<b>göz</b>", "mavi göz<b>lü</b> · yeşil göz<b>lü</b> · kahverengi göz<b>lü</b> · ela göz<b>lü</b> (hazel)"],
              ["<b>yüz</b>", "sakal<b>lı</b> (bearded) · bıyık<b>lı</b> (with a moustache) · gözlük<b>lü</b> (with glasses) · çil<b>li</b>"]
            ]
          },
          {
            type: "note",
            title: "Aynı şeyi iki şekilde söyleyebiliriz",
            text: "Emma'nın saçları kıvırcık. = Emma kıvırcık saç<b>lı</b>.<br>Ali Bey'in bıyığı var. = Ali Bey bıyık<b>lı</b>.<br>Kerem'in gözleri yeşil. = Kerem yeşil göz<b>lü</b>."
          },
          {
            type: "table",
            title: "Nasıl biri? Karakter",
            intro: "Karakteri anlatırken genellikle zıt anlamlı kelimeleri birlikte öğrenmek kolaydır. 8. dersteki <b>-sız</b> ekini hatırla: sabır<b>sız</b>!",
            head: ["🙂", "🙁"],
            rows: [
              ["konuşkan (talkative)", "utangaç (shy)"],
              ["sabırlı (patient)", "sabırsız (impatient)"],
              ["çalışkan (hardworking)", "tembel (lazy)"],
              ["eli açık (generous)", "cimri (stingy)"],
              ["kibar (polite)", "kaba (rude)"],
              ["sakin (calm)", "sinirli (short-tempered)"]
            ]
          },
          {
            type: "table",
            title: "Sorular ve cevaplar",
            head: ["Soru", "Cevap"],
            rows: [
              ["Nasıl biri?", "Çok neşeli ve konuşkan biri."],
              ["Boyu nasıl?", "Uzun boylu, yaklaşık bir seksen."],
              ["Saçları ne renk?", "Kızıl. Kıvırcık ve uzun."],
              ["Gözleri ne renk?", "Yeşil."],
              ["Kaç yaşlarında?", "Yirmi beş yaşlarında. (about)"],
              ["Kime benziyor?", "Annesine benziyor."]
            ]
          },
          {
            type: "note",
            title: "gibi, benzemek, görünmek",
            text: "<b>gibi</b> = like: Emma da Tom <b>gibi</b> uzun boylu. Zamirlerle tamlayan eki gelir: <b>benim</b> gibi, <b>senin</b> gibi, <b>onun</b> gibi.<br><b>-a / -e benzemek</b> = to look like: Emma annesi<b>ne</b> benziyor. – Sen kime benziyorsun? – Baba<b>m</b>a benziyorum.<br><b>birbirine benzemek</b> = to look like each other: Tom ile Emma birbirine çok benziyor.<br><b>görünmek</b> = to look, to seem: Bugün çok yorgun görünüyorsun."
          },
          {
            type: "portraits",
            title: "Kim kim?",
            intro: "Resimlere bak ve tarifleri oku. Sonra aşağıdaki soruları cevapla.",
            items: [
              { name: "Emma", bg: "#dcfce7", art: { skin: "pale", hair: "curly", hairColor: "#ea580c", outfit: "#22c55e", face: ["glasses"], freckles: true }, desc: "Uzun boylu, kıvırcık kızıl saçlı, çilli ve gözlüklü.", en: "Tall, curly red hair, freckles and glasses." },
              { name: "Kerem", bg: "#fee2e2", art: { skin: "tan", hair: "short", hairColor: "#1f1b16", outfit: "#dc2626", face: ["beard"] }, desc: "Esmer, kısa saçlı ve sakallı.", en: "Dark-haired, short hair and a beard." },
              { name: "Hasan Dede", bg: "#fef3c7", art: { skin: "light", hair: "none", hairColor: "#9ca3af", outfit: "#92400e", face: ["mustache", "glasses"] }, desc: "Kel, bıyıklı ve gözlüklü.", en: "Bald, with a moustache and glasses." },
              { name: "Selin", bg: "#fce7f3", art: { skin: "light", hair: "long", hairColor: "#facc15", outfit: "#ec4899" }, desc: "Sarışın, uzun düz saçlı.", en: "Blond, with long straight hair." },
              { name: "Ali Bey", bg: "#e0e7ff", art: { skin: "brown", hair: "short", hairColor: "#9ca3af", outfit: "#1e3a8a", face: ["mustache"] }, desc: "Kır saçlı ve bıyıklı.", en: "Grey-haired, with a moustache." },
              { name: "Zeynep", bg: "#f3e8ff", art: { skin: "tan", hair: "bun", hairColor: "#3b2418", outfit: "#9333ea", face: ["glasses"] }, desc: "Esmer, gözlüklü, saçları topuz.", en: "Dark-haired, glasses, hair in a bun." }
            ]
          },
          {
            type: "mcq",
            title: "Kim bu?",
            items: [
              { q: "Kel, bıyıklı ve gözlüklü.", options: ["Ali Bey", "Hasan Dede", "Kerem"], answer: "Hasan Dede" },
              { q: "Sarışın, uzun düz saçlı.", options: ["Selin", "Emma", "Zeynep"], answer: "Selin" },
              { q: "Kıvırcık kızıl saçlı ve çilli.", options: ["Zeynep", "Selin", "Emma"], answer: "Emma" },
              { q: "Esmer, kısa saçlı ve sakallı.", options: ["Kerem", "Ali Bey", "Hasan Dede"], answer: "Kerem" },
              { q: "Kır saçlı ve bıyıklı.", options: ["Hasan Dede", "Ali Bey", "Kerem"], answer: "Ali Bey" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Emma'yı nasıl tanıyacağım?",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Tom, Emma'yı havalimanında nasıl bulacağım? Onu hiç görmedim!", en: "Tom, how will I find Emma at the airport? I've never seen her!" },
              { who: "tom", tr: "Merak etme, onu hemen tanırsın. Emma uzun boylu, benim gibi.", en: "Don't worry, you'll recognise her right away. Emma is tall, like me." },
              { who: "ayse", tr: "Saçları ne renk?", en: "What colour is her hair?" },
              { who: "tom", tr: "Kızıl ve çok kıvırcık. Bir de çilli. Annemize benziyor.", en: "Red and very curly. And she has freckles. She looks like our mum." },
              { who: "ayse", tr: "Gözleri ne renk?", en: "What colour are her eyes?" },
              { who: "tom", tr: "Yeşil. Ve büyük, yuvarlak gözlükleri var.", en: "Green. And she has big round glasses." },
              { who: "ayse", tr: "Tamam: uzun boylu, kıvırcık kızıl saçlı, çilli ve gözlüklü. Peki, nasıl biri? Ben biraz utangacım…", en: "OK: tall, curly red hair, freckles and glasses. And what's she like? I'm a bit shy…" },
              { who: "tom", tr: "Hiç sorun değil! Emma çok konuşkan ve neşeli biri. Herkesle hemen arkadaş olur.", en: "No problem at all! Emma is very chatty and cheerful. She makes friends with everyone straight away." },
              { who: "ayse", tr: "Ne güzel! Kaç yaşında?", en: "How lovely! How old is she?" },
              { who: "tom", tr: "Yirmi iki. Üniversitede okuyor. Ama biraz inatçı, dikkat et! Fikrini hiç değiştirmez.", en: "Twenty-two. She's at university. But she's a bit stubborn, be careful! She never changes her mind." },
              { who: "ayse", tr: "Ha ha, tam senin gibi!", en: "Ha ha, just like you!" },
              { who: "tom", tr: "Hey! Ben inatçı değilim! … Belki biraz.", en: "Hey! I'm not stubborn! … Maybe a little." },
              { who: "ayse", tr: "Bir fotoğrafı var mı?", en: "Do you have a photo of her?" },
              { who: "tom", tr: "Tabii, bak!", en: "Of course, look!" },
              { who: "ayse", tr: "Aa, gerçekten sana çok benziyor! Birbirinize çok benziyorsunuz.", en: "Oh, she really looks like you! You look very much alike." },
              { who: "tom", tr: "Herkes öyle söyler. Teşekkürler Ayşe, sen çok iyi bir arkadaşsın!", en: "Everyone says that. Thanks Ayşe, you're a very good friend!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Kapıcımız Ali Bey",
            intro: "Marie, apartmanın kapıcısı Ali Bey'i anlatıyor.",
            paragraphs: [
              { tr: "Kapıcımız Ali Bey elli beş yaşında. Kısa boylu, kır saçlı ve bıyıklı. Her zaman gülümser. Ali Bey çok konuşkan ve eli açık biri: Apartmandaki bütün çocuklara şeker verir.", en: "Our caretaker Ali Bey is fifty-five. He's short, grey-haired and has a moustache. He always smiles. Ali Bey is very chatty and generous: he gives sweets to all the children in the building." },
              { tr: "Ama biraz çenesi düşük; bütün dedikoduları o anlatır! Bir de çok sabırlı. Bir gün asansörde sıkıştı ve yarım saat bekledi ama hiç sinirlenmedi.", en: "But he's a bit of a chatterbox; he's the one who tells all the gossip! He's also very patient. One day he got stuck in the lift and waited half an hour, but he didn't get angry at all." },
              { tr: "Ali Bey'in Paşa adında bir kedisi var. Paşa da Ali Bey gibi bıyıklı ve kır renkli! Komşular “Paşa sahibine çok benziyor” diyor.", en: "Ali Bey has a cat called Paşa. Like Ali Bey, Paşa has whiskers and is grey! The neighbours say: “Paşa looks a lot like his owner.”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Ali Bey nasıl görünüyor?", options: ["Uzun boylu ve sarışın", "Kısa boylu, kır saçlı ve bıyıklı", "Kel ve gözlüklü"], answer: "Kısa boylu, kır saçlı ve bıyıklı" },
              { q: "Ali Bey neden eli açık biri?", options: ["Çocuklara şeker verir", "Çok konuşur", "Kedisi var"], answer: "Çocuklara şeker verir" },
              { q: "Ali Bey asansörde ne yaptı?", options: ["Sinirlendi", "Sabırla bekledi", "Bağırdı"], answer: "Sabırla bekledi" },
              { q: "Paşa kime benziyor?", options: ["Marie'ye", "Ali Bey'e", "Ayşe'ye"], answer: "Ali Bey'e" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma: Hangisi doğru?",
            items: [
              { q: "Emma uzun ___.", options: ["boy", "boylu", "boyda"], answer: "boylu" },
              { q: "Ahmet mavi göz___.", options: ["lu", "li", "lü"], answer: "lü" },
              { q: "Emma annesi___ benziyor.", options: ["ni", "ne", "nde"], answer: "ne" },
              { q: "Ben de ___ gibi Türkçe öğreniyorum.", options: ["sen", "sana", "senin"], answer: "senin" },
              { q: "Kimseyle konuşmuyor, çok ___.", options: ["utangaç", "konuşkan", "inatçı"], answer: "utangaç" },
              { q: "“Gözlüğü var” başka nasıl söylenir?", options: ["gözlüksüz", "gözlüklü", "gözlükle"], answer: "gözlüklü" },
              { q: "Hiç beklemek istemiyor. Çok ___.", options: ["sabırlı", "sakin", "sabırsız"], answer: "sabırsız" },
              { q: "Tom ile Emma birbiri___ çok benziyor.", options: ["ni", "ne", "nde"], answer: "ne" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Nasıl biri?",
            intro: "Tarif ederken -lı sıfatları, gibi ve benzemek kullan.",
            items: [
              { q: "Kendini anlat: Dış görünüşün nasıl?", sample: "Orta boyluyum, kısa siyah saçlıyım ve kahverengi gözlüyüm.", en: "Describe yourself: what do you look like?" },
              { q: "Karakterin nasıl?", sample: "Biraz utangacım ama çok sabırlıyım.", en: "What's your personality like?" },
              { q: "Annene mi benziyorsun, babana mı?", sample: "Babama benziyorum ama karakterim annem gibi.", en: "Do you look like your mother or your father?" },
              { q: "En iyi arkadaşın nasıl biri?", sample: "Uzun boylu, sarışın ve çok komik biri.", en: "What's your best friend like?" },
              { q: "Ünlü birini tarif et, öğretmenin kim olduğunu bulsun!", sample: "Kısa boylu, bıyıklı, çok komik bir İngiliz aktör. Siyah beyaz filmlerde oynuyordu.", en: "Describe a famous person and let your teacher guess who it is!" },
              { q: "İyi bir öğretmen nasıl olmalı?", sample: "Sabırlı, neşeli ve kibar olmalı.", en: "What should a good teacher be like?" },
              { q: "Hangi karakter özelliğini hiç sevmezsin?", sample: "Kaba insanları hiç sevmem.", en: "Which personality trait do you dislike?" },
              { q: "Çocukken nasıl görünüyordun?", sample: "Çocukken çok sarışındım ve çilliydim.", en: "What did you look like as a child?" },
              { q: "Bugün öğretmenin nasıl görünüyor?", sample: "Bugün çok mutlu görünüyorsun!", en: "How does your teacher look today?" },
              { q: "Ailende kim kime benziyor?", sample: "Kız kardeşim ve ben birbirimize çok benziyoruz.", en: "Who looks like whom in your family?" }
            ]
          }
        ]
      },

      /* ---------------- 16. Ders: -dır ve -dan beri ---------------- */
      {
        title: "İki Gündür İnternetim Yok!",
        summary: "-dır (süre) · -dan beri · Telefon konuşmaları",
        intro: "Marie'nin interneti iki gündür çalışmıyor ve bu akşam çok önemli bir online sınavı var! Müşteri hizmetlerini arıyor. Bu derste bir şeyin ne kadar zamandır devam ettiğini söylemeyi ve telefonda konuşmayı öğreneceğiz: <b>İki gündür internetim yok. Sabahtan beri bekliyorum!</b>",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "can",
            leftText: "İnternetim yok!",
            rightText: "Ne zamandır?",
            caption: "Marie telefonla müşteri hizmetlerini arıyor. Telefonun öbür ucunda Can Bey var."
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Telefon ve internet kelimeleri. Örneklerde -dır ve -dan beri'yi bul.",
            items: [
              { tr: "müşteri hizmetleri", kind: "isim", en: "customer service", ex: "Müşteri hizmetlerini aradım ama yarım saattir bekliyorum!", exEn: "I called customer service but I've been waiting for half an hour!" },
              { tr: "arıza", kind: "isim", en: "fault, breakdown", ex: "Bölgenizde bir arıza var.", exEn: "There's a fault in your area." },
              { tr: "hat", kind: "isim", en: "(phone) line", ex: "Hat çok kötü, sesiniz gelmiyor.", exEn: "The line is very bad, I can't hear you." },
              { tr: "şebeke", kind: "isim", en: "(mobile) network, signal", ex: "Metroda şebeke yok, telefonum çekmiyor.", exEn: "There's no signal in the metro, my phone has no reception." },
              { tr: "modem", kind: "isim", en: "modem, router", ex: "Önce modemi kapatın, sonra tekrar açın.", exEn: "First switch the router off, then on again." },
              { tr: "abonelik", kind: "isim", en: "subscription", ex: "Abonelik numaranızı söyler misiniz?", exEn: "Could you tell me your subscription number?" },
              { tr: "geri aramak", kind: "fiil", en: "to call back", ex: "Şu an toplantıdayım, seni geri arayabilir miyim?", exEn: "I'm in a meeting now, can I call you back?" },
              { tr: "bağlamak", kind: "fiil", en: "to connect, to put through", ex: "Bir dakika, sizi teknik servise bağlıyorum.", exEn: "One moment, I'm putting you through to technical support." },
              { tr: "teknisyen", kind: "isim", en: "technician", ex: "Teknisyen yarın saat onda gelecek.", exEn: "The technician will come tomorrow at ten." },
              { tr: "müsait", kind: "sıfat", en: "available, free", ex: "Yarın öğleden sonra müsait misiniz?", exEn: "Are you available tomorrow afternoon?" }
            ]
          },
          {
            type: "table",
            title: "-dır: ne kadar zamandır?",
            intro: "Süre + <b>-dır / -dir / -dur / -dür</b>. Fıstıkçı Şahap'tan sonra <b>-tır / -tir…</b>: bir saat<b>tir</b>. Fiil genellikle <b>-iyor</b> ile gelir, çünkü olay hâlâ devam ediyor.",
            head: ["Süre", "-dır", "Örnek"],
            rows: [
              ["iki gün", "iki gün<b>dür</b>", "İki gündür internetim çalışmıyor."],
              ["üç yıl", "üç yıl<b>dır</b>", "Üç yıldır İstanbul'da yaşıyorum."],
              ["bir saat", "bir saat<b>tir</b>", "Bir saattir bekliyorum!"],
              ["altı ay", "altı ay<b>dır</b>", "Altı aydır Türkçe öğreniyorum."],
              ["on dakika", "on dakika<b>dır</b>", "On dakikadır seni arıyorum."],
              ["uzun zaman", "uzun zaman<b>dır</b>", "Uzun zamandır görüşmüyoruz."]
            ]
          },
          {
            type: "note",
            title: "Dikkat: İngilizceden farklı!",
            text: "İngilizce: I <b>have been</b> living here for three years.<br>Türkçe: Üç yıldır burada yaşı<b>yorum</b>. (şimdiki zaman!)<br>Olay hâlâ devam ettiği için <b>-iyor</b> kullanırız. “Üç yıldır burada yaşadım” yanlış!<br>Olumsuz cümlelerde <b>-dı</b> da olur: İki yıldır tatile git<b>medim</b>. (I haven't been on holiday for two years.)"
          },
          {
            type: "table",
            title: "-dan beri: ne zamandan beri?",
            intro: "Başlangıç noktası + <b>-dan / -den beri</b> (since). Fıstıkçı Şahap'tan sonra <b>-tan / -ten</b>.",
            head: ["Başlangıç", "-dan beri", "Örnek"],
            rows: [
              ["sabah", "sabah<b>tan beri</b>", "Sabahtan beri bir şey yemedim."],
              ["pazartesi", "pazartesi<b>den beri</b>", "Pazartesiden beri hastayım."],
              ["2022", "2022'<b>den beri</b>", "2022'den beri burada çalışıyorum. (iki bin yirmi ikiden)"],
              ["çocukluğum", "çocukluğum<b>dan beri</b>", "Çocukluğumdan beri futbol oynuyorum."],
              ["geçen yaz", "geçen yaz<b>dan beri</b>", "Geçen yazdan beri onu görmedim."]
            ]
          },
          {
            type: "note",
            title: "-dır mı, -dan beri mi?",
            text: "<b>-dır:</b> süre (how long): iki gün<b>dür</b>, üç yıl<b>dır</b>. Soru: <b>Ne zamandır? Kaç yıldır?</b><br><b>-dan beri:</b> başlangıç (since when): pazartesi<b>den beri</b>, 2022'<b>den beri</b>. Soru: <b>Ne zamandan beri?</b><br>– Ne zamandır buradasın? – Üç yıldır. = 2022'den beri."
          },
          {
            type: "table",
            title: "Telefonda",
            wrap: true,
            head: ["Durum", "Ne deriz?"],
            rows: [
              ["Telefonu açınca", "Alo? · <b>Efendim?</b> (Türkiye'de çok yaygın!)"],
              ["Kendini tanıtınca", "Ben Marie, Ayşe'nin arkadaşıyım. · Marie Dubois ile mi görüşüyorum?"],
              ["Birini isteyince", "Ayşe orada mı? · Ayşe Hanım'la görüşebilir miyim?"],
              ["Bekletince", "Bir dakika, bağlıyorum. · Hatta kalın lütfen. (Please hold.)"],
              ["Sorun olunca", "Sesiniz gelmiyor. · Hat çok kötü. · Telefonum çekmiyor."],
              ["Müsait değilken", "Şu an müsait değilim, seni geri arayayım."],
              ["Bitirirken", "Görüşmek üzere! · Hoşça kal. · İyi günler."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Müşteri hizmetleri",
            left: "can",
            lines: [
              { who: "can", tr: "Müşteri hizmetlerine hoş geldiniz, ben Can. Size nasıl yardımcı olabilirim?", en: "Welcome to customer service, I'm Can. How can I help you?" },
              { who: "marie", tr: "Merhaba, iki gündür internetim çalışmıyor! Bir saattir sizi arıyorum, hat hep meşgul.", en: "Hello, my internet hasn't been working for two days! I've been calling you for an hour, the line is always busy." },
              { who: "can", tr: "Çok özür dilerim, bugün çok yoğunuz. Abonelik numaranızı söyler misiniz?", en: "I'm very sorry, we're very busy today. Could you tell me your subscription number?" },
              { who: "marie", tr: "Tabii: dört, sekiz, iki, dokuz, bir, yedi.", en: "Sure: four, eight, two, nine, one, seven." },
              { who: "can", tr: "Teşekkürler, Marie Hanım. Ne zamandan beri sorun var?", en: "Thank you, Ms Marie. Since when have you had the problem?" },
              { who: "marie", tr: "Pazar akşamından beri. Modemin ışığı kırmızı yanıyor.", en: "Since Sunday evening. The router's light is red." },
              { who: "can", tr: "Modemi kapattınız mı? Sonra tekrar açtınız mı?", en: "Did you switch the router off? And then on again?" },
              { who: "marie", tr: "Evet, on kere kapattım, on kere açtım! Hiçbir şey değişmedi.", en: "Yes, I switched it off ten times and on ten times! Nothing changed." },
              { who: "can", tr: "Bir dakika, kontrol ediyorum… Evet, bölgenizde bir arıza var. Teknisyenlerimiz sabahtan beri çalışıyor.", en: "One moment, I'm checking… Yes, there's a fault in your area. Our technicians have been working on it since this morning." },
              { who: "marie", tr: "Ne zaman düzelecek? Bu akşam çok önemli bir online sınavım var!", en: "When will it be fixed? I have a very important online exam this evening!" },
              { who: "can", tr: "Galiba öğleden sonra düzelir. Ama bir teknisyen de gönderebiliriz. Yarın sabah müsait misiniz?", en: "It'll probably be fixed this afternoon. But we can also send a technician. Are you available tomorrow morning?" },
              { who: "marie", tr: "Yarın dokuzdan sonra müsaitim.", en: "I'm available after nine tomorrow." },
              { who: "can", tr: "Tamam, teknisyen yarın saat onda gelecek. Arıza düzelince size bir mesaj da göndereceğiz.", en: "OK, the technician will come tomorrow at ten. We'll also send you a message when the fault is fixed." },
              { who: "marie", tr: "Çok teşekkürler. Bu arada sesiniz biraz kesik geliyor, hat kötü galiba.", en: "Thanks a lot. By the way, your voice is breaking up a bit, I think the line is bad." },
              { who: "can", tr: "Ben de sizi zor duyuyorum. Başka bir sorunuz var mı?", en: "I can hardly hear you too. Do you have any other questions?" },
              { who: "marie", tr: "Hayır, hepsi bu. İyi günler!", en: "No, that's all. Have a nice day!" },
              { who: "can", tr: "İyi günler, Marie Hanım. Sınavınızda başarılar!", en: "Have a nice day, Ms Marie. Good luck in your exam!" }
            ]
          },
          {
            type: "phrases",
            title: "Arkadaşlar arasında telefonda",
            ask: "ayse",
            answer: "tom",
            items: [
              { label: "Şebeke", q: "Alo, Tom? Sesin gelmiyor!", a: "Şimdi duyuyor musun? Metrodayım, şebeke yok.", en: "Hello, Tom? I can't hear you! – Can you hear me now? I'm in the metro, there's no signal." },
              { label: "Süre", q: "Ne zamandır Türkçe öğreniyorsun?", a: "Altı aydır öğreniyorum.", en: "How long have you been learning Turkish? – For six months." },
              { label: "Özlem", q: "Uzun zamandır görüşmüyoruz!", a: "Evet, haziran ayından beri!", en: "We haven't seen each other for ages! – Yes, since June!" },
              { label: "Meşgul", q: "Şu an müsait misin?", a: "Toplantıdayım, seni geri arayabilir miyim?", en: "Are you free now? – I'm in a meeting, can I call you back?" },
              { label: "İstanbul", q: "Kaç yıldır İstanbul'dasın?", a: "Üç yıldır. 2022'den beri buradayım.", en: "How many years have you been in Istanbul? – Three years. I've been here since 2022." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Ne kadar zamandır?",
            intro: "Doğru eki seç: -dır, -dir, -dur, -dür ya da Fıstıkçı Şahap'tan sonra -tır, -tir…",
            options: ["-dır", "-dir", "-tir"],
            items: [
              { word: "iki gün", options: ["-dür", "-dir", "-tür"], answer: "-dür" },
              { word: "üç yıl", options: ["-dır", "-dir", "-tır"], answer: "-dır" },
              { word: "bir saat", options: ["-dir", "-tir", "-dır"], answer: "-tir" },
              { word: "altı ay", options: ["-dır", "-dur", "-tır"], answer: "-dır" },
              { word: "on dakika", options: ["-dır", "-dir", "-tır"], answer: "-dır" },
              { word: "iki hafta", options: ["-dir", "-dır", "-tır"], answer: "-dır" },
              { word: "beş gece", options: ["-dir", "-dır", "-tir"], answer: "-dir" },
              { word: "yarım saat", options: ["-dır", "-tir", "-dir"], answer: "-tir" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Üç yıldır İstanbul'da ___.", options: ["yaşadım", "yaşıyorum", "yaşayacağım"], answer: "yaşıyorum" },
              { q: "Sabah___ beri bekliyorum.", options: ["dan", "tan", "ten"], answer: "tan" },
              { q: "Pazartesi___ beri hastayım.", options: ["dan", "den", "ten"], answer: "den" },
              { q: "– ___ Türkçe öğreniyorsun? – Altı aydır.", options: ["Ne zaman", "Kaçta", "Ne zamandır"], answer: "Ne zamandır" },
              { q: "– Ne zamandan beri buradasın? – ___", options: ["2022'den beri.", "İki yıldır.", "İki yıl önce."], answer: "2022'den beri." },
              { q: "Telefonu açınca Türkler çok sık ne der?", options: ["Efendim?", "Güle güle!", "Afiyet olsun!"], answer: "Efendim?" },
              { q: "Uzun ___ görüşmüyoruz!", options: ["zaman", "zamandan", "zamandır"], answer: "zamandır" },
              { q: "Toplantıdayım, seni ___ arayabilir miyim?", options: ["geri", "ileri", "önce"], answer: "geri" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne zamandır?",
            intro: "-dır ve -dan beri ile cevap ver. Son soruda telefon rol oyunu yapın!",
            items: [
              { q: "Ne zamandır Türkçe öğreniyorsun?", sample: "Sekiz aydır Türkçe öğreniyorum.", en: "How long have you been learning Turkish?" },
              { q: "Kaç yıldır bu şehirde yaşıyorsun?", sample: "Beş yıldır burada yaşıyorum.", en: "How many years have you lived in this city?" },
              { q: "Ne zamandan beri bu işte çalışıyorsun?", sample: "2021'den beri bu şirkette çalışıyorum.", en: "Since when have you been working in this job?" },
              { q: "Çocukluğundan beri hangi hobiyi yapıyorsun?", sample: "Çocukluğumdan beri piyano çalıyorum.", en: "Which hobby have you had since childhood?" },
              { q: "En iyi arkadaşını kaç yıldır tanıyorsun?", sample: "Onu on beş yıldır tanıyorum.", en: "How many years have you known your best friend?" },
              { q: "En son ne zaman müşteri hizmetlerini aradın? Ne oldu?", sample: "Geçen ay aradım çünkü telefonum çekmiyordu.", en: "When did you last call customer service? What happened?" },
              { q: "Türkçe telefonda konuşmak zor mu? Neden?", sample: "Evet, çünkü yüzü görmüyorum ve hat bazen kötü.", en: "Is talking on the phone in Turkish hard? Why?" },
              { q: "Kimi uzun zamandır görmüyorsun?", sample: "Kuzenimi iki yıldır görmüyorum.", en: "Who haven't you seen for a long time?" },
              { q: "Şu an bir şey bekliyor musun? Ne zamandır?", sample: "Evet, bir haftadır bir kargo bekliyorum.", en: "Are you waiting for something right now? Since when?" },
              { q: "Rol oyunu: Öğretmeninin interneti çalışmıyor, sen müşteri hizmetlerisin!", sample: "Müşteri hizmetlerine hoş geldiniz! Ne zamandan beri sorun var?", en: "Role play: your teacher's internet isn't working and you're customer service!" }
            ]
          }
        ]
      },

      /* ---------------- 17. Ders: -ki ---------------- */
      {
        title: "Odamdaki Klima Çalışmıyor!",
        summary: "-ki: odadaki, dünkü, benimki · Otelde şikâyet",
        intro: "Ayşe Kapadokya'da, mağara otelde. Manzara harika ama odada birçok sorun var! Resepsiyona gidiyor. Bu derste <b>-ki</b> ekini öğreneceğiz: <b>Odamdaki klima çalışmıyor. Yan odadaki misafirler çok gürültülü.</b>",
        blocks: [
          {
            type: "scene",
            left: "ayse",
            right: "selim",
            leftText: "Klima çalışmıyor!",
            rightText: "Çok özür dileriz!",
            caption: "Ayşe otelin resepsiyonunda. Resepsiyonist Selim Bey onu dinliyor.",
            setting: "hotel"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Otel kelimeleri. Örneklerde -ki'yi bul.",
            items: [
              { tr: "resepsiyon", kind: "isim", en: "reception (desk)", ex: "Anahtarınızı resepsiyondan alabilirsiniz.", exEn: "You can collect your key from reception." },
              { tr: "oda servisi", kind: "isim", en: "room service", ex: "Kahvaltıyı oda servisiyle istedim.", exEn: "I ordered breakfast through room service." },
              { tr: "klima", kind: "isim", en: "air conditioning", ex: "Odadaki klima çok gürültülü çalışıyor.", exEn: "The air conditioning in the room is very noisy." },
              { tr: "havlu", kind: "isim", en: "towel", ex: "Banyodaki havlular kirli, yenilerini getirebilir misiniz?", exEn: "The towels in the bathroom are dirty, could you bring new ones?" },
              { tr: "çarşaf", kind: "isim", en: "(bed) sheet", ex: "Çarşaflar her gün değişiyor mu?", exEn: "Are the sheets changed every day?" },
              { tr: "battaniye", kind: "isim", en: "blanket", ex: "Gece çok soğuktu, bir battaniye daha istedim.", exEn: "It was very cold at night, I asked for another blanket." },
              { tr: "musluk", kind: "isim", en: "tap", ex: "Lavabodaki musluk bozuk.", exEn: "The tap on the sink is broken." },
              { tr: "akmak", kind: "fiil", en: "to flow; to leak, to drip", ex: "Musluk sabahtan beri damla damla akıyor.", exEn: "The tap has been dripping since this morning." },
              { tr: "bozulmak", kind: "fiil", en: "to break down", ex: "Asansör yine bozulmuş!", exEn: "The lift has broken down again!" },
              { tr: "özür dilemek", kind: "fiil", en: "to apologise", ex: "Otel müdürü bizden özür diledi.", exEn: "The hotel manager apologised to us." }
            ]
          },
          {
            type: "table",
            title: "-ki ile yer: odadaki, masadaki",
            intro: "Bir şeyin <b>nerede</b> olduğunu isimden <b>önce</b> söylemek için: yer + <b>-da / -de</b> + <b>ki</b>. Fıstıkçı Şahap'tan sonra <b>-taki / -teki</b>. -ki kendisi hiç değişmez.",
            head: ["-daki / -deki", "Anlamı"],
            rows: [
              ["oda<b>daki</b> klima", "the air conditioning in the room"],
              ["masa<b>daki</b> anahtar", "the key on the table"],
              ["İstanbul'<b>daki</b> ev", "the house in Istanbul"],
              ["yan oda<b>daki</b> misafirler", "the guests in the next room"],
              ["dolap<b>taki</b> battaniye", "the blanket in the wardrobe"],
              ["banyo<b>daki</b> havlular", "the towels in the bathroom"]
            ]
          },
          {
            type: "note",
            title: "Fark nerede?",
            text: "Klima oda<b>da</b>. = The air conditioning is <b>in the room</b>. (tam cümle)<br>Oda<b>daki</b> klima… = <b>The air conditioning in the room</b>… (cümlenin bir parçası)<br>Oda<b>daki</b> klima çalışmıyor. = The air conditioning in the room isn't working."
          },
          {
            type: "table",
            title: "-ki ile zaman: dünkü, yarınki",
            intro: "Zaman kelimelerine doğrudan <b>-ki</b> ekleriz. Sadece <b>dün</b> ve <b>bugün</b> ile <b>-kü</b> olur.",
            head: ["Zaman", "-ki", "Örnek"],
            rows: [
              ["dün", "dün<b>kü</b>", "Dünkü yemek çok güzeldi."],
              ["bugün", "bugün<b>kü</b>", "Bugünkü toplantı iptal."],
              ["yarın", "yarın<b>ki</b>", "Yarınki tur saat kaçta?"],
              ["sabah", "sabah<b>ki</b>", "Sabahki kahvaltı harikaydı."],
              ["geçen hafta", "geçen hafta<b>ki</b>", "Geçen haftaki konser çok kalabalıktı."]
            ]
          },
          {
            type: "table",
            title: "-ki ile sahiplik: benimki, seninki",
            intro: "Tamlayan ekinden sonra <b>-ki</b> = mine, yours… İsmi tekrar etmeye gerek yok!",
            head: ["Kim?", "-ki", "Örnek"],
            rows: [
              ["benim", "benim<b>ki</b> (mine)", "Bu anahtar benimki değil."],
              ["senin", "senin<b>ki</b> (yours)", "Benim odam küçük, seninki büyük."],
              ["onun", "onun<b>ki</b> (his / hers)", "Onunki daha manzaralı."],
              ["bizim", "bizim<b>ki</b> (ours)", "Bizimki üçüncü katta."],
              ["sizin", "sizin<b>ki</b> (yours)", "Sizinki hangisi?"],
              ["Tom'un", "Tom'un<b>ki</b> (Tom's)", "Bu bavul Tom'unki."]
            ]
          },
          {
            type: "table",
            title: "Şikâyet ve özür",
            wrap: true,
            head: ["Misafir", "Resepsiyon"],
            rows: [
              ["Odamda bir sorun var.", "Ne oldu efendim?"],
              ["Klima çalışmıyor. / Klima bozuk.", "Hemen bir teknisyen gönderiyorum."],
              ["Havlular kirli.", "Çok özür dileriz, hemen değiştiriyoruz."],
              ["Yan odadaki misafirler çok gürültülü.", "Onlarla konuşacağım."],
              ["Odamı değiştirebilir misiniz?", "Tabii, size başka bir oda verelim."],
              ["Bu kabul edilemez!", "Haklısınız, kusura bakmayın."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Resepsiyonda",
            left: "selim",
            lines: [
              { who: "selim", tr: "İyi akşamlar Ayşe Hanım. Buyurun, nasıl yardımcı olabilirim?", en: "Good evening, Ms Ayşe. How can I help you?" },
              { who: "ayse", tr: "İyi akşamlar. Kusura bakmayın ama odamda birkaç sorun var.", en: "Good evening. I'm sorry, but there are a few problems in my room." },
              { who: "selim", tr: "Tabii, dinliyorum.", en: "Of course, I'm listening." },
              { who: "ayse", tr: "Önce, odadaki klima çalışmıyor. Galiba bozulmuş. Oda çok sıcak!", en: "First, the air conditioning in the room isn't working. I think it's broken. The room is very hot!" },
              { who: "selim", tr: "Çok özür dilerim. Hemen bir teknisyen gönderiyorum.", en: "I'm very sorry. I'm sending a technician right away." },
              { who: "ayse", tr: "Sonra, banyodaki musluk akıyor. Bütün gece damla damla akıyordu, hiç uyuyamadım.", en: "Then, the tap in the bathroom is dripping. It was dripping all night, I couldn't sleep at all." },
              { who: "selim", tr: "Çok üzüldüm. Başka bir sorun var mı?", en: "I'm very sorry to hear that. Is there another problem?" },
              { who: "ayse", tr: "Evet, havlular… Dünkü havlular hâlâ banyoda. Bugün kimse odayı temizlemedi mi?", en: "Yes, the towels… Yesterday's towels are still in the bathroom. Didn't anyone clean the room today?" },
              { who: "selim", tr: "Temizlikçi arkadaşımız bugün hasta, kusura bakmayın. Hemen yeni havlu ve çarşaf gönderiyorum.", en: "Our cleaner is ill today, I apologise. I'm sending new towels and sheets right away." },
              { who: "ayse", tr: "Teşekkürler. Bir de yan odadaki misafirler gece ikiye kadar müzik dinlediler!", en: "Thanks. Also, the guests in the next room listened to music until two in the morning!" },
              { who: "selim", tr: "Haklısınız, bu kabul edilemez. Size başka bir oda verelim mi? Üçüncü kattaki oda daha sessiz.", en: "You're right, that's unacceptable. Shall we give you another room? The room on the third floor is quieter." },
              { who: "ayse", tr: "Yeni oda benimkinden daha mı büyük?", en: "Is the new room bigger than mine?" },
              { who: "selim", tr: "Evet, sizinkinden daha büyük ve balkonlu. Sabah balonları balkondan izleyebilirsiniz!", en: "Yes, it's bigger than yours and has a balcony. You can watch the balloons from the balcony in the morning!" },
              { who: "ayse", tr: "Harika! O zaman hemen taşınayım.", en: "Wonderful! Then let me move right away." },
              { who: "selim", tr: "Tabii. Ayrıca özür dilemek için yarınki kahvaltınızı odanıza getireceğiz. Oda servisi bizden!", en: "Of course. And to apologise, we'll bring tomorrow's breakfast to your room. Room service is on us!" },
              { who: "ayse", tr: "Çok naziksiniz, teşekkür ederim!", en: "That's very kind of you, thank you!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Ayşe'nin otel yorumu",
            intro: "Ayşe tatilden sonra internete bir yorum yazdı. Bütün -ki'leri bul!",
            paragraphs: [
              { tr: "<b>★★★★☆ Mağara Otel, Göreme</b>", en: "★★★★☆ Cave Hotel, Göreme" },
              { tr: "Oteldeki ilk gecem kötüydü: Odadaki klima bozuktu ve banyodaki musluk bütün gece akıyordu. Yan odadaki misafirler de çok gürültülüydü.", en: "My first night at the hotel was bad: the air conditioning in the room was broken and the tap in the bathroom dripped all night. The guests in the next room were also very noisy." },
              { tr: "Ama resepsiyondaki Selim Bey çok kibar ve yardımseverdi. Özür diledi ve beni üçüncü kattaki manzaralı bir odaya taşıdı. Yeni oda eskisinden çok daha güzeldi!", en: "But Selim Bey at reception was very polite and helpful. He apologised and moved me to a room with a view on the third floor. The new room was much nicer than the old one!" },
              { tr: "Sabahki kahvaltı harikaydı, oda servisi de çok hızlıydı. Balkondaki manzarayı hiç unutmayacağım. Bu oteli tavsiye ederim ama klimaları kontrol etmeliler!", en: "The morning breakfast was wonderful, and room service was very fast. I'll never forget the view from the balcony. I recommend this hotel, but they should check the air conditioners!" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma: Hangisi doğru?",
            items: [
              { q: "Oda___ klima çalışmıyor.", options: ["deki", "daki", "taki"], answer: "daki" },
              { q: "Dolap___ battaniyeyi alabilir misin?", options: ["daki", "teki", "taki"], answer: "taki" },
              { q: "___ yemek çok güzeldi. (dün)", options: ["Dünki", "Dünkü", "Dündeki"], answer: "Dünkü" },
              { q: "___ tur saat kaçta? (yarın)", options: ["Yarınki", "Yarınkü", "Yarındaki"], answer: "Yarınki" },
              { q: "Benim odam küçük, ___ büyük. (sen)", options: ["senki", "sendeki", "seninki"], answer: "seninki" },
              { q: "Bu anahtar benim değil, Tom'___.", options: ["unki", "nunki", "inki"], answer: "unki" },
              { q: "Musluk sabahtan beri ___.", options: ["akıyor", "aktı", "akacak"], answer: "akıyor" },
              { q: "Havlular kirli. Resepsiyonist ne der?", options: ["Çok özür dileriz, hemen değiştiriyoruz.", "Afiyet olsun!", "Kolay gelsin!"], answer: "Çok özür dileriz, hemen değiştiriyoruz." }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Bir sorun var!",
            intro: "-ki ile cevap ver. 2. soruda öğretmenin resepsiyonist, sen misafirsin!",
            items: [
              { q: "Hiç bir otelde sorun yaşadın mı? Ne oldu?", sample: "Evet, odadaki duş çalışmıyordu.", en: "Have you ever had a problem in a hotel? What happened?" },
              { q: "Rol oyunu: Odanda üç sorun var. Resepsiyona şikâyet et!", sample: "Kusura bakmayın, odadaki klima bozuk, banyodaki havlular kirli ve…", en: "Role play: there are three problems in your room. Complain to reception!" },
              { q: "Evindeki en güzel eşya ne?", sample: "Salondaki eski koltuk. Dedemden kaldı.", en: "What's the nicest thing in your home?" },
              { q: "Dünkü günün nasıldı?", sample: "Dünkü gün çok yoğundu.", en: "How was your day yesterday?" },
              { q: "Yarınki planın ne?", sample: "Yarınki toplantıya hazırlanacağım.", en: "What's your plan for tomorrow?" },
              { q: "Senin telefonun mu daha yeni, öğretmeninki mi?", sample: "Benimki daha yeni ama seninki daha büyük.", en: "Is your phone newer, or your teacher's?" },
              { q: "Bir otelde en önemli şey ne?", sample: "Bence temizlik ve sessizlik.", en: "What's most important in a hotel?" },
              { q: "Türkiye'deki hangi şehre gitmek istiyorsun?", sample: "Kapadokya'ya gitmek istiyorum.", en: "Which city in Turkey would you like to go to?" },
              { q: "Restoranda yemeğin soğuk geldi. Garsona ne dersin?", sample: "Kusura bakmayın, yemeğim soğuk. Değiştirebilir misiniz?", en: "Your food came cold in a restaurant. What do you tell the waiter?" },
              { q: "Biri senden özür diledi. Ne dersin?", sample: "Önemli değil. / Sorun değil.", en: "Someone apologised to you. What do you say?" }
            ]
          }
        ]
      },
      /* ---------------- 18. Ders: -mak için, mastar + hâl eki ---------------- */
      {
        title: "Bayramı Kutlamak İçin Bursa'ya!",
        summary: "-mak için · benim için · -mayı / -maya / -maktan · Bayram gelenekleri",
        intro: "Şeker Bayramı geldi! Ayşe, Tom'u ninesinin evine, Bursa'ya davet ediyor. Bu derste bir şeyi <b>neden</b> yaptığımızı anlatmayı öğreneceğiz: <b>Ninemin elini öpmek için Bursa'ya gidiyoruz.</b> Bir de -mak'ın bazı fiillerle nasıl değiştiğini göreceğiz: <b>Bayramı kutlamayı seviyorum. Baklava yapmaya başladık.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "nine",
            leftText: "İyi bayramlar!",
            rightText: "Hoş geldin evladım!",
            caption: "Bayram sabahı. Tom, Ayşe'nin ninesi Fatma Nine'nin evinde.",
            setting: "home"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Bayram kelimeleri. Örneklerde <b>-mak için</b> ve <b>-mayı / -maya</b> kalıplarını bul.",
            items: [
              { tr: "bayram", kind: "isim", en: "religious or national holiday", ex: "Bayramda bütün aile bir araya gelir.", exEn: "The whole family gets together at bayram." },
              { tr: "gelenek", kind: "isim", en: "tradition", ex: "Büyüklerin elini öpmek eski bir gelenek.", exEn: "Kissing elders' hands is an old tradition." },
              { tr: "misafir", kind: "isim", en: "guest", ex: "Bayramda evimize çok misafir gelir.", exEn: "Lots of guests come to our house at bayram." },
              { tr: "el öpmek", kind: "fiil", en: "to kiss someone's hand (out of respect)", ex: "Çocuklar dedelerinin elini öptü ve alınlarına koydu.", exEn: "The children kissed their grandfather's hand and touched it to their foreheads." },
              { tr: "harçlık", kind: "isim", en: "pocket money (given to children at bayram)", ex: "Ninem bana her bayram harçlık verir.", exEn: "My grandma gives me pocket money every bayram." },
              { tr: "kolonya", kind: "isim", en: "cologne (offered to guests)", ex: "Misafirlerin ellerine kolonya döktük.", exEn: "We poured cologne on the guests' hands." },
              { tr: "ikram etmek", kind: "fiil", en: "to offer (food or drink to a guest)", ex: "Ev sahibi bize kahve ve şeker ikram etti.", exEn: "The host offered us coffee and sweets." },
              { tr: "bayramlaşmak", kind: "fiil", en: "to exchange bayram greetings", ex: "Bayram sabahı komşularla bayramlaştık.", exEn: "On the morning of bayram we exchanged greetings with the neighbours." },
              { tr: "oruç", kind: "isim", en: "fast (oruç tutmak = to fast)", ex: "Ramazan ayında birçok insan oruç tutar.", exEn: "Many people fast during the month of Ramadan." },
              { tr: "iftar", kind: "isim", en: "the evening meal that breaks the fast", ex: "İftarda bütün aile aynı sofrada yemek yer.", exEn: "At iftar the whole family eats at the same table." }
            ]
          },
          {
            type: "note",
            title: "Türkiye'de bayramlar",
            text: "<b>Ramazan Bayramı</b> (halk arasında <b>Şeker Bayramı</b>): Ramazan ayından sonra, 3 gün. Çocuklar kapı kapı dolaşır, şeker ve harçlık toplar.<br><b>Kurban Bayramı:</b> 4 gün. Aileler bir araya gelir, fakirlere yardım eder.<br><b>Ulusal bayramlar:</b> 23 Nisan Çocuk Bayramı, 29 Ekim Cumhuriyet Bayramı… Okullar tatil olur, sokaklar bayraklarla dolar.<br>Bayram sabahı gençler büyüklerin evine gider ve <b>ellerini öper</b>. Ev sahibi misafirlere <b>şeker, lokum, kahve ve kolonya</b> ikram eder."
          },
          {
            type: "table",
            title: "-mak için: neden? (in order to)",
            intro: "Bir şeyi <b>hangi amaçla</b> yaptığımızı söylemek için: fiil + <b>-mak / -mek</b> + <b>için</b>. Son ünlü <b>a, ı, o, u</b> ise -mak; <b>e, i, ö, ü</b> ise -mek.",
            head: ["Fiil", "-mak için", "Örnek"],
            rows: [
              ["öpmek", "öp<b>mek için</b>", "Ninemin elini öpmek için Bursa'ya gidiyoruz."],
              ["almak", "al<b>mak için</b>", "Yeni kıyafet almak için çarşıya gittik."],
              ["bayramlaşmak", "bayramlaş<b>mak için</b>", "Komşularla bayramlaşmak için erken kalktık."],
              ["toplamak", "topla<b>mak için</b>", "Çocuklar şeker toplamak için kapıya geldi."],
              ["ikram etmek", "ikram et<b>mek için</b>", "Misafirlere ikram etmek için baklava yaptık."],
              ["görmek", "gör<b>mek için</b>", "Kuzenlerimi görmek için bayramı bekliyorum."]
            ]
          },
          {
            type: "note",
            title: "Soru, olumsuz ve “çünkü”",
            text: "<b>Soru:</b> Ne için? · Niçin? · Neden? → <i>Bursa'ya niçin gidiyorsun?</i> – Ninemi ziyaret etmek için.<br><b>Olumsuz:</b> -mamak / -memek için → Geç kal<b>mamak için</b> erken çıktık. (so as not to be late)<br><b>Aynı anlam, iki yol:</b><br>Bursa'ya gidiyorum <b>çünkü</b> ninemi görmek istiyorum.<br>= Ninemi <b>görmek için</b> Bursa'ya gidiyorum. (daha kısa ve doğal)"
          },
          {
            type: "table",
            title: "İsim + için: benim için, bayram için",
            intro: "İsimlerle <b>için</b> = for. İsimde ek yok: <b>bayram için, Ayşe için</b>. Ama zamirlerde tamlayan eki var: <b>benim</b> için, <b>senin</b> için… Sadece <b>onlar için</b> eksiz.",
            head: ["Kim?", "için", "Örnek"],
            rows: [
              ["ben", "<b>benim</b> için", "Bu hediye benim için mi?"],
              ["sen", "<b>senin</b> için", "Senin için baklava yaptım."],
              ["o", "<b>onun</b> için", "Onun için bir kolonya aldık."],
              ["biz", "<b>bizim</b> için", "Bayram bizim için çok önemli."],
              ["siz", "<b>sizin</b> için", "Sizin için kahve yapayım mı?"],
              ["onlar", "<b>onlar</b> için", "Onlar için harçlık hazırladım."],
              ["kim?", "<b>kimin</b> için?", "Bu çiçekler kimin için?"]
            ]
          },
          {
            type: "table",
            title: "Fiil + -mayı / -maya / -maktan",
            intro: "Bazı fiiller -mak'ı eksiz kullanır, bazıları ek ister. Hangi ek? <b>İkinci fiile</b> bağlı. Bunları ezberleyelim!",
            head: ["Ek", "Fiiller", "Örnek"],
            rows: [
              ["-mak (eksiz)", "istemek", "Bayramda ninemi görmek istiyorum."],
              ["-mayı / -meyi", "sevmek, unutmak, öğrenmek, denemek", "Bayramı kutlamayı seviyorum. Harçlık vermeyi unutma!"],
              ["-maya / -meye", "başlamak, çalışmak, karar vermek, hazırlanmak", "Ninem sabah baklava yapmaya başladı."],
              ["-maktan / -mekten", "hoşlanmak, korkmak, vazgeçmek", "Kalabalık yerlerde olmaktan hoşlanmam."]
            ]
          },
          {
            type: "note",
            title: "Dikkat: çalışmak",
            text: "<b>çalışmak</b> = to work, to study. Ama <b>-maya çalışmak</b> = to try to:<br>Türkçe konuş<b>maya çalışıyorum</b>. (I'm trying to speak Turkish.)<br>Ninemin baklavasını yap<b>maya çalıştım</b> ama olmadı!"
          },
          {
            type: "table",
            title: "Bayramda ne deriz?",
            wrap: true,
            head: ["Durum", "Ne deriz?", "Cevap"],
            rows: [
              ["Bayramı kutlarken", "İyi bayramlar! · Bayramınız kutlu olsun!", "Size de! · Sizin de!"],
              ["Büyüklerin elini öperken", "Bayramınız mübarek olsun, elinizi öpeyim.", "Sağ ol evladım, sen de çok yaşa!"],
              ["Misafir gelince", "Hoş geldiniz, buyurun!", "Hoş bulduk!"],
              ["İkram ederken", "Bir şeker alın lütfen. · Kolonya ister misiniz?", "Teşekkür ederim, eksik olmayın."],
              ["Harçlık alınca", "Çok teşekkür ederim!", "Güle güle harca!"],
              ["Mesajla (resmî)", "Bayramınızı en içten dileklerimle kutlarım.", "Teşekkürler, sizin de bayramınız kutlu olsun."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Fatma Nine'nin evinde",
            left: "tom",
            lines: [
              { who: "ayse", tr: "Tom, hazır mısın? İçeri girince ninemin elini öpmeyi unutma!", en: "Tom, are you ready? Don't forget to kiss my grandma's hand when we go in!" },
              { who: "tom", tr: "Unutmam! Ama nasıl yapacağım? Hiç denemedim.", en: "I won't forget! But how do I do it? I've never tried." },
              { who: "ayse", tr: "Çok kolay: Önce elini öpersin, sonra alnına koyarsın.", en: "It's very easy: first you kiss her hand, then you touch it to your forehead." },
              { who: "nine", tr: "Hoş geldiniz çocuklar! İyi bayramlar!", en: "Welcome, children! Happy bayram!" },
              { who: "ayse", tr: "Hoş bulduk nineciğim! Bayramın mübarek olsun, elini öpeyim.", en: "Thank you, dear grandma! Blessed bayram, let me kiss your hand." },
              { who: "nine", tr: "Sağ ol kızım, sen de çok yaşa! Bu yakışıklı genç kim?", en: "Thank you, my girl, long may you live! Who's this handsome young man?" },
              { who: "tom", tr: "Ben Tom, Ayşe'nin arkadaşıyım. İyi bayramlar! Elinizi öpebilir miyim?", en: "I'm Tom, Ayşe's friend. Happy bayram! May I kiss your hand?" },
              { who: "nine", tr: "Tabii evladım! Aaa, ne kibar çocuk! Al bakalım, bu senin için.", en: "Of course, my son! Oh, what a polite boy! Here you are, this is for you." },
              { who: "tom", tr: "Bu ne? Harçlık mı? Ama ben çocuk değilim!", en: "What's this? Pocket money? But I'm not a child!" },
              { who: "ayse", tr: "Gelenek böyle Tom. Bayramda ninem herkese harçlık verir. Geri vermek ayıp!", en: "That's the tradition, Tom. At bayram my grandma gives everyone pocket money. It's rude to give it back!" },
              { who: "tom", tr: "Çok teşekkür ederim! O zaman bu parayla size çiçek almak için çarşıya gideceğim.", en: "Thank you so much! Then I'll go to the market to buy you flowers with this money." },
              { who: "nine", tr: "Gerek yok evladım. Hadi oturun! Size kahve ikram etmek için suyu ocağa koydum bile. Şeker alın, kolonya ister misiniz?", en: "No need, my son. Come, sit down! I've already put the water on to offer you coffee. Have a sweet; would you like some cologne?" },
              { who: "tom", tr: "Kolonya mı? İçmek için mi?", en: "Cologne? For drinking?" },
              { who: "ayse", tr: "Hayır Tom! İçmek için değil, ellerine dökmek için!", en: "No, Tom! Not for drinking, for pouring on your hands!" },
              { who: "nine", tr: "Bu akşam bütün akrabalar burada. Herkes bayramlaşmak için geliyor. Sabahtan beri yemek yapıyorum!", en: "All the relatives are here this evening. Everyone's coming to exchange bayram greetings. I've been cooking since this morning!" },
              { who: "tom", tr: "Ben de baklava yapmayı öğrenmek istiyorum. Bana öğretir misiniz?", en: "I want to learn to make baklava too. Will you teach me?" },
              { who: "nine", tr: "Tabii! Yarın sabah erkenden yapmaya başlarız. Erken kalkmaktan korkmuyorsun, değil mi?", en: "Of course! We'll start making it early tomorrow morning. You're not afraid of getting up early, are you?" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Tom'un ilk bayramı",
            intro: "Tom akşam günlüğüne yazdı. -mak için ve -mayı / -maya kalıplarını bul!",
            paragraphs: [
              { tr: "Bugün hayatımın ilk bayramıydı! Ayşe'nin ninesini ziyaret etmek için sabah erkenden Bursa'ya gittik. Kapıyı çalınca Fatma Nine bizi güler yüzle karşıladı. Elini öptüm ve alnıma koydum. Sonra bana harçlık verdi! Otuz yaşındayım ama harçlık almayı çok sevdim.", en: "Today was the first bayram of my life! We went to Bursa early in the morning to visit Ayşe's grandmother. When we knocked on the door, Fatma Nine welcomed us with a smile. I kissed her hand and touched it to my forehead. Then she gave me pocket money! I'm thirty years old, but I really loved getting pocket money." },
              { tr: "Gün boyunca evde çok misafir vardı: komşular, kuzenler, amcalar… Herkes bayramlaşmak için geldi. Fatma Nine her misafire kahve, lokum ve kolonya ikram etti. Kapıya küçük çocuklar da geliyordu. Şeker toplamak için kapı kapı dolaşıyorlardı.", en: "There were lots of guests in the house all day: neighbours, cousins, uncles… Everyone came to exchange bayram greetings. Fatma Nine offered every guest coffee, Turkish delight and cologne. Little children were also coming to the door. They were going door to door to collect sweets." },
              { tr: "Akşam büyük bir sofrada yemek yedik. Ayşe bana bayramın anlamını anlattı: Ramazan ayında birçok insan bir ay boyunca oruç tutar. Akşam iftarda aileyle birlikte yemek yerler. Ay bitince de üç gün bayram yaparlar.", en: "In the evening we ate at a big table. Ayşe explained the meaning of bayram to me: during the month of Ramadan many people fast for a month. In the evening they eat together with their family at iftar. When the month ends, they celebrate for three days." },
              { tr: "Yarın Fatma Nine'den baklava yapmayı öğreneceğim. Erken kalkmak için alarmı altıya kurdum. Bu güzel geleneği hiç unutmayacağım!", en: "Tomorrow I'll learn to make baklava from Fatma Nine. I set my alarm for six so I can get up early. I'll never forget this lovely tradition!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Tom ve Ayşe Bursa'ya niçin gittiler?", options: ["Ninesini ziyaret etmek için.", "Baklava almak için.", "Tatil yapmak için."], answer: "Ninesini ziyaret etmek için." },
              { q: "Misafirler neden geldi?", options: ["Bayramlaşmak için.", "Harçlık almak için.", "Yemek yapmak için."], answer: "Bayramlaşmak için." },
              { q: "Çocuklar kapı kapı ne topluyordu?", options: ["Şeker", "Kolonya", "Çiçek"], answer: "Şeker" },
              { q: "Tom yarın ne öğrenecek?", options: ["Baklava yapmayı.", "El öpmeyi.", "Oruç tutmayı."], answer: "Baklava yapmayı." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: -mak için mi, -mek için mi?",
            intro: "Son ünlüye bak: a, ı, o, u → -mak; e, i, ö, ü → -mek.",
            options: ["-mak için", "-mek için"],
            items: [
              { word: "öp", answer: "-mek için" },
              { word: "al", answer: "-mak için" },
              { word: "ziyaret et", answer: "-mek için" },
              { word: "bayramlaş", answer: "-mak için" },
              { word: "kutla", answer: "-mak için" },
              { word: "gör", answer: "-mek için" },
              { word: "ikram et", answer: "-mek için" },
              { word: "dinlen", answer: "-mek için" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Ninemi ziyaret ___ Bursa'ya gidiyorum.", options: ["etmek için", "etmeye", "etmeyi"], answer: "etmek için" },
              { q: "Bayramı kutlamayı çok ___.", options: ["seviyorum", "başlıyorum", "karar veriyorum"], answer: "seviyorum" },
              { q: "Ninem sabah baklava yapmaya ___.", options: ["sevdi", "başladı", "unuttu"], answer: "başladı" },
              { q: "Çocuklara harçlık ___ unutma!", options: ["vermek", "vermeyi", "vermeye"], answer: "vermeyi" },
              { q: "Bu hediye ___ için. (sen)", options: ["sen", "senin", "seni"], answer: "senin" },
              { q: "Geç ___ için erken çıktık.", options: ["kalmak", "kalmamak", "kalmamaya"], answer: "kalmamak" },
              { q: "Türkçe konuşmaya ___.", options: ["çalışıyorum", "seviyorum", "istiyorum"], answer: "çalışıyorum" },
              { q: "– İyi bayramlar! – ___", options: ["Size de!", "Hoş bulduk!", "Afiyet olsun!"], answer: "Size de!" },
              { q: "Ramazan'da insanlar akşam ne zaman yemek yer?", options: ["İftarda", "Kahvaltıda", "Öğlende"], answer: "İftarda" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Senin bayramların",
            intro: "-mak için ve -mayı / -maya ile cevap ver.",
            items: [
              { q: "Senin ülkende en önemli bayram hangisi? Nasıl kutlarsınız?", sample: "Bizde en önemli bayram Noel. Aileyle birlikte yemek yeriz.", en: "What's the most important holiday in your country? How do you celebrate it?" },
              { q: "Bayramda ya da tatilde kimi ziyaret etmek için yola çıkarsın?", sample: "Annemle babamı görmek için memleketime giderim.", en: "Who do you travel to visit at holidays?" },
              { q: "Türkçe niçin öğreniyorsun?", sample: "Türk arkadaşlarımla konuşmak için öğreniyorum.", en: "Why are you learning Turkish?" },
              { q: "Ne yapmayı seviyorsun? Ne yapmayı sevmiyorsun?", sample: "Yemek yapmayı seviyorum ama bulaşık yıkamayı sevmiyorum.", en: "What do you like doing? What don't you like doing?" },
              { q: "Son zamanlarda ne yapmaya başladın?", sample: "Geçen ay yüzmeye başladım.", en: "What have you started doing recently?" },
              { q: "Sık sık ne yapmayı unutursun?", sample: "Çiçekleri sulamayı unuturum.", en: "What do you often forget to do?" },
              { q: "Neden korkarsın? Ne yapmaktan hoşlanmazsın?", sample: "Uçakla yolculuk yapmaktan korkarım.", en: "What are you afraid of? What don't you enjoy doing?" },
              { q: "Evine misafir gelince ne ikram edersin?", sample: "Genellikle çay ve kurabiye ikram ederim.", en: "What do you offer guests who come to your home?" },
              { q: "Bu hafta kimin için ne yaptın?", sample: "Annem için bir pasta yaptım.", en: "What did you do for whom this week?" },
              { q: "Rol oyunu: Bayram sabahı öğretmenin ninesi, sen misafirsin. Kapıyı çal!", sample: "İyi bayramlar! Bayramınız mübarek olsun, elinizi öpeyim.", en: "Role play: on bayram morning your teacher is the grandma and you're the guest. Knock on the door!" }
            ]
          }
        ]
      },

      /* ---------------- 19. Ders: Şart -sa ---------------- */
      {
        title: "Dar Gelirse Değiştirebilir miyim?",
        summary: "Şart: -rsa / -mazsa · varsa, yoksa · Mağazada iade ve değişim",
        intro: "Tom dün yeni bir mont aldı. Ama evde denedi: Çok dar! Bugün mağazaya geri gidiyor. Bu derste <b>şart</b> cümlelerini öğreneceğiz, yani “if” cümlelerini: <b>Fişiniz varsa değiştirebiliriz. Beğenmezseniz iade edebilirsiniz.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "elif",
            leftText: "Bu mont dar geldi!",
            rightText: "Fişiniz var mı?",
            caption: "Tom giyim mağazasında. Satış danışmanı Elif Hanım ona yardım ediyor.",
            setting: "shop"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Mağaza kelimeleri. Örneklerde -sa / -se'yi bul.",
            items: [
              { tr: "beden", kind: "isim", en: "(clothing) size", ex: "Bu gömleğin bir büyük bedeni var mı?", exEn: "Is there a bigger size of this shirt?" },
              { tr: "dar", kind: "sıfat", en: "tight; narrow", ex: "Pantolon bana çok dar geldi.", exEn: "The trousers were too tight on me." },
              { tr: "bol", kind: "sıfat", en: "loose, baggy", ex: "Bu kazak biraz bol ama çok rahat.", exEn: "This jumper is a bit loose but very comfortable." },
              { tr: "deneme kabini", kind: "isim", en: "fitting room", ex: "Deneme kabini nerede? Bu eteği denemek istiyorum.", exEn: "Where's the fitting room? I'd like to try on this skirt." },
              { tr: "indirim", kind: "isim", en: "discount, sale", ex: "Bu hafta bütün montlarda yüzde elli indirim var.", exEn: "There's fifty percent off all coats this week." },
              { tr: "kasa", kind: "isim", en: "checkout, till", ex: "Kasada çok uzun bir kuyruk vardı.", exEn: "There was a very long queue at the checkout." },
              { tr: "etiket", kind: "isim", en: "label; price tag", ex: "Etiketi çıkarmayın, yoksa iade edemezsiniz.", exEn: "Don't remove the label, otherwise you can't return it." },
              { tr: "iade etmek", kind: "fiil", en: "to return (an item); to refund", ex: "Ayakkabıları beğenmedim, iade etmek istiyorum.", exEn: "I didn't like the shoes, I want to return them." },
              { tr: "yırtık", kind: "sıfat", en: "torn, ripped", ex: "Eve gelince baktım: Gömleğin kolu yırtık!", exEn: "When I got home I looked: the shirt's sleeve is torn!" },
              { tr: "nakit", kind: "isim", en: "cash", ex: "Nakit mi ödeyeceksiniz, kartla mı?", exEn: "Will you pay in cash or by card?" }
            ]
          },
          {
            type: "table",
            title: "Şart: geniş zaman + -sa / -se",
            intro: "“Bir şey olursa…” demek için en yaygın yol: <b>geniş zaman + -sa / -se + kişi eki</b>. Geniş zamanı biliyoruz: al<b>ır</b>, beğen<b>ir</b>, gel<b>ir</b>. Kişi ekleri geçmiş zamandaki gibi: -m, -n, -k, -nız.",
            head: ["Kişi", "almak → alır", "beğenmek → beğenir"],
            rows: [
              ["ben", "alır<b>sam</b>", "beğenir<b>sem</b>"],
              ["sen", "alır<b>san</b>", "beğenir<b>sen</b>"],
              ["o", "alır<b>sa</b>", "beğenir<b>se</b>"],
              ["biz", "alır<b>sak</b>", "beğenir<b>sek</b>"],
              ["siz", "alır<b>sanız</b>", "beğenir<b>seniz</b>"],
              ["onlar", "alır<b>larsa</b>", "beğenir<b>lerse</b>"]
            ]
          },
          {
            type: "table",
            title: "Olumsuz: -mazsa / -mezse",
            intro: "Geniş zamanın olumsuzu <b>-maz / -mez</b>. Ondan sonra yine -sa / -se gelir. (Dikkat: “ben” için de <b>-mazsam</b>.)",
            head: ["Kişi", "olmamak", "beğenmemek"],
            rows: [
              ["ben", "olmaz<b>sam</b>", "beğenmez<b>sem</b>"],
              ["sen", "olmaz<b>san</b>", "beğenmez<b>sen</b>"],
              ["o", "olmaz<b>sa</b>", "beğenmez<b>se</b>"],
              ["biz", "olmaz<b>sak</b>", "beğenmez<b>sek</b>"],
              ["siz", "olmaz<b>sanız</b>", "beğenmez<b>seniz</b>"],
              ["onlar", "olmaz<b>larsa</b>", "beğenmez<b>lerse</b>"]
            ]
          },
          {
            type: "note",
            title: "Cümle nasıl kurulur?",
            text: "Önce <b>şart</b> (if…), sonra <b>sonuç</b>. Sonuçta geniş zaman, gelecek zaman, -ebilmek ya da emir olabilir:<br>Dar gel<b>irse</b> değiştir<b>iriz</b>. (If it's tight, we'll exchange it.)<br>Yağmur yağ<b>arsa</b> evde kal<b>acağım</b>. (If it rains, I'll stay at home.)<br>Beğen<b>mezsen</b> iade <b>edebilirsin</b>. (If you don't like it, you can return it.)<br>Olmaz<b>sa</b> geri <b>getirin</b>! (If it doesn't fit, bring it back!)"
          },
          {
            type: "table",
            title: "İsim, sıfat, var / yok + -sa",
            intro: "Fiil olmayan kelimelere doğrudan <b>-sa / -se</b> ekleriz. Ünlüden sonra araya <b>-y-</b> girer: pahalı<b>y</b>sa.",
            head: ["Kelime", "-sa / -se", "Örnek"],
            rows: [
              ["var", "var<b>sa</b>", "Fişiniz varsa hemen değiştirebiliriz."],
              ["yok", "yok<b>sa</b>", "Nakit paranız yoksa kartla ödeyebilirsiniz."],
              ["pahalı", "pahalı<b>ysa</b>", "Çok pahalıysa almayalım."],
              ["dar", "dar<b>sa</b>", "Darsa bir büyük beden deneyin."],
              ["hasta", "hasta<b>ysan</b>", "Hastaysan bugün evde kal."],
              ["müsait", "müsait<b>seniz</b>", "Müsaitseniz yarın görüşelim."]
            ]
          },
          {
            type: "note",
            title: "yoksa: iki anlam daha",
            text: "1. Soruda <b>or</b>: Nakit mi ödeyeceksiniz, <b>yoksa</b> kartla mı?<br>2. <b>otherwise</b>: Acele et, <b>yoksa</b> geç kalacağız!<br>Bir de çok kullanılan kalıp: <b>İsterseniz</b>… (If you like…) → İsterseniz başka bir renk getireyim."
          },
          {
            type: "table",
            title: "Mağazada",
            wrap: true,
            head: ["Müşteri", "Çalışan"],
            rows: [
              ["Bunu deneyebilir miyim?", "Tabii, deneme kabini şurada."],
              ["Bunun bir büyük bedeni var mı?", "Bakayım… Evet, L beden var."],
              ["Bu bana dar geldi. / Bol geldi.", "Bir büyük / küçük beden getireyim."],
              ["Tam oldu! Sizce yakıştı mı?", "Çok yakıştı!"],
              ["Bu ayakkabının kırk iki numarası var mı?", "Kaç numara giyiyorsunuz? Kırk iki mi? Bakayım."],
              ["İndirim var mı?", "Evet, ikinci üründe yüzde elli indirim var."],
              ["Bunu iade etmek istiyorum.", "Fişiniz var mı?"],
              ["Başka bir renkle değiştirebilir miyim?", "Tabii, hangi rengi istersiniz?"],
              ["Kartla ödeyebilir miyim?", "Tabii. Buyurun, fişiniz. Güle güle giyin!"]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Değişim ve iade",
            left: "elif",
            lines: [
              { who: "elif", tr: "Hoş geldiniz! Size nasıl yardımcı olabilirim?", en: "Welcome! How can I help you?" },
              { who: "tom", tr: "Merhaba. Dün bu montu buradan aldım ama evde denedim, bana çok dar geldi.", en: "Hello. I bought this coat here yesterday, but I tried it on at home and it was too tight on me." },
              { who: "elif", tr: "Anladım. Fişiniz var mı? Fişiniz varsa hemen değiştirebiliriz.", en: "I see. Do you have your receipt? If you have your receipt, we can exchange it right away." },
              { who: "tom", tr: "Evet, burada. Bir büyük bedeni var mı?", en: "Yes, here it is. Is there a bigger size?" },
              { who: "elif", tr: "Bakayım… Bu renkte L beden kalmadı, maalesef. Ama isterseniz lacivert getirebilirim.", en: "Let me look… Unfortunately there's no L left in this colour. But if you like, I can bring navy." },
              { who: "tom", tr: "Lacivert de güzel. Deneyebilir miyim?", en: "Navy is nice too. Can I try it on?" },
              { who: "elif", tr: "Tabii, deneme kabini şurada, aynanın yanında.", en: "Of course, the fitting room is over there, next to the mirror." },
              { who: "tom", tr: "Bu tam oldu! Ama bakın, kolunda küçük bir yırtık var.", en: "This one fits perfectly! But look, there's a small tear on the sleeve." },
              { who: "elif", tr: "Aa, haklısınız, çok özür dilerim! Depodan yenisini getireyim. Yenisi de olmazsa paranızı iade ederiz.", en: "Oh, you're right, I'm very sorry! Let me bring a new one from the stockroom. If the new one doesn't work either, we'll refund your money." },
              { who: "tom", tr: "Teşekkürler. Bir de bu gömlekler… İndirim var mı?", en: "Thanks. And these shirts… Is there a discount?" },
              { who: "elif", tr: "Evet, bu hafta bütün gömleklerde yüzde otuz indirim var. İki tane alırsanız ikincisi yarı fiyatına!", en: "Yes, this week there's thirty percent off all shirts. If you buy two, the second one is half price!" },
              { who: "tom", tr: "Harika! O zaman iki tane alırım. Ama beğenmezsem iade edebilir miyim?", en: "Great! Then I'll take two. But if I don't like them, can I return them?" },
              { who: "elif", tr: "İndirimli ürünlerde sadece değişim var, iade yok. Ama on dört gün içinde fişle gelirseniz değiştirebiliriz.", en: "For discounted items there's only exchange, no refund. But if you come with the receipt within fourteen days, we can exchange them." },
              { who: "tom", tr: "Anladım. Tamam, alıyorum.", en: "I see. OK, I'll take them." },
              { who: "elif", tr: "Kasaya buyurun. Nakit mi ödeyeceksiniz, yoksa kartla mı?", en: "Please come to the till. Will you pay in cash or by card?" },
              { who: "tom", tr: "Kartla lütfen.", en: "By card, please." },
              { who: "elif", tr: "Buyurun, fişiniz. Kaybetmeyin, değişim için lazım. Güle güle giyin!", en: "Here's your receipt. Don't lose it, you need it for an exchange. Enjoy wearing them!" }
            ]
          },
          {
            type: "reading",
            variant: "ad",
            title: "Okuma: Mağazanın kuralları",
            intro: "Kasanın yanında bu kâğıt var. Bütün -sa / -se'leri bul!",
            paragraphs: [
              { tr: "<b>İADE VE DEĞİŞİM KOŞULLARI</b>", en: "RETURN AND EXCHANGE POLICY" },
              { tr: "Ürünü beğenmezseniz 14 gün içinde iade edebilir ya da değiştirebilirsiniz.", en: "If you don't like the product, you can return or exchange it within 14 days." },
              { tr: "Fişiniz yoksa iade ve değişim yapamıyoruz.", en: "If you don't have your receipt, we can't do returns or exchanges." },
              { tr: "İndirimli ürünlerde sadece değişim yapıyoruz.", en: "For discounted products we only do exchanges." },
              { tr: "Ürünün etiketi yoksa ya da ürün kirliyse iade kabul etmiyoruz.", en: "If the product has no label or is dirty, we don't accept returns." },
              { tr: "Nakit ödeme yaparsanız paranızı nakit, kartla ödeme yaparsanız kartınıza iade ederiz.", en: "If you pay in cash, we refund in cash; if you pay by card, we refund to your card." }
            ]
          },
          {
            type: "mcq",
            title: "Kuralları anladın mı?",
            items: [
              { q: "Tom indirimli bir gömlek aldı ama beğenmedi. Ne yapabilir?", options: ["Değiştirebilir.", "Parasını geri alabilir.", "Hiçbir şey yapamaz."], answer: "Değiştirebilir." },
              { q: "Marie fişini kaybetti. Ne olur?", options: ["İade ve değişim yapamaz.", "Sadece iade yapabilir.", "30 gün içinde gelebilir."], answer: "İade ve değişim yapamaz." },
              { q: "Ayşe montu 20 gün sonra geri getirdi. Ne olur?", options: ["İade yapamaz.", "Parasını nakit alır.", "Yeni bir mont alır."], answer: "İade yapamaz." },
              { q: "Emre kartla ödedi. Mağaza parasını nereye iade eder?", options: ["Kartına", "Nakit olarak", "Fişine"], answer: "Kartına" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru eki seç",
            intro: "Parantezdeki kişiye göre -sa / -se + kişi ekini seç.",
            items: [
              { word: "beğenir", after: "(ben)", options: ["-sem", "-sam", "-sen"], answer: "-sem" },
              { word: "alır", after: "(sen)", options: ["-sen", "-san", "-sam"], answer: "-san" },
              { word: "gelir", after: "(biz)", options: ["-sak", "-sek", "-seniz"], answer: "-sek" },
              { word: "iade eder", after: "(siz)", options: ["-sanız", "-seniz", "-sek"], answer: "-seniz" },
              { word: "bakar", after: "(o)", options: ["-sa", "-se", "-san"], answer: "-sa" },
              { word: "beğenmez", after: "(ben)", options: ["-sam", "-sem", "-sek"], answer: "-sem" },
              { word: "olmaz", after: "(o)", options: ["-se", "-sa", "-san"], answer: "-sa" },
              { word: "müsait", after: "(siz)", options: ["-sanız", "-seniz", "-sınız"], answer: "-seniz" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Fişiniz ___ değiştirebiliriz.", options: ["varsa", "yoksa", "vardı"], answer: "varsa" },
              { q: "Bu mont dar ___, bir büyük beden deneyin.", options: ["gelirse", "gelir", "geldi"], answer: "gelirse" },
              { q: "Beğen___ iade edebilirsin.", options: ["mezsen", "mezsem", "mezse"], answer: "mezsen" },
              { q: "Yarın yağmur yağ___ evde kalırız.", options: ["arsa", "ersa", "arsak"], answer: "arsa" },
              { q: "Çok pahalı___ almayalım.", options: ["sa", "ysa", "yse"], answer: "ysa" },
              { q: "Nakit mi ödeyeceksiniz, ___ kartla mı?", options: ["yoksa", "varsa", "ise"], answer: "yoksa" },
              { q: "Bu pantolon çok ___, bir küçük beden getirir misiniz?", options: ["bol", "dar", "yırtık"], answer: "bol" },
              { q: "Ayakkabı için ne sorarız?", options: ["Kaç numara giyiyorsunuz?", "Kaç beden giyiyorsunuz?", "Kaç yaşındasınız?"], answer: "Kaç numara giyiyorsunuz?" },
              { q: "Ödemeyi nerede yaparız?", options: ["Kasada", "Deneme kabininde", "Depoda"], answer: "Kasada" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne yaparsın?",
            intro: "-sa / -se ile cevap ver. Son soruda mağaza rol oyunu yapın!",
            items: [
              { q: "Yarın hava güzel olursa ne yaparsın?", sample: "Hava güzel olursa sahilde yürüyüş yaparım.", en: "What will you do if the weather is nice tomorrow?" },
              { q: "Bu akşam yorgun olursan ne yapacaksın?", sample: "Yorgun olursam erken yatacağım.", en: "What will you do if you're tired this evening?" },
              { q: "Bir kıyafeti beğenmezsen ne yaparsın?", sample: "Beğenmezsem fişle geri götürür, değiştiririm.", en: "What do you do if you don't like a piece of clothing?" },
              { q: "Çok paran olursa ne alırsın?", sample: "Çok param olursa denize yakın bir ev alırım.", en: "What would you buy if you had a lot of money?" },
              { q: "Kaç beden giyiyorsun? Kaç numara ayakkabı giyiyorsun?", sample: "M beden giyiyorum. Ayakkabıda otuz dokuz numara.", en: "What clothing size do you wear? What shoe size?" },
              { q: "İndirim varsa çok alışveriş yapar mısın?", sample: "Evet, indirim varsa kendimi tutamam!", en: "Do you shop a lot if there's a sale?" },
              { q: "Hiç bir şey iade ettin mi? Neden?", sample: "Evet, geçen ay bir ayakkabı iade ettim çünkü küçüktü.", en: "Have you ever returned something? Why?" },
              { q: "Nakit mi kullanırsın, yoksa kart mı?", sample: "Genellikle kart kullanırım, nakit çok az taşırım.", en: "Do you use cash or card?" },
              { q: "Öğretmenin hastaysa derste ne olur?", sample: "Öğretmenim hastaysa dersi başka bir güne alırız.", en: "What happens to the lesson if your teacher is ill?" },
              { q: "Rol oyunu: Yırtık bir kazak aldın. Mağazaya git. Öğretmenin satış danışmanı!", sample: "Merhaba, bu kazağı dün aldım ama kolu yırtık. Değiştirebilir misiniz?", en: "Role play: you bought a torn jumper. Go back to the shop. Your teacher is the sales assistant!" }
            ]
          }
        ]
      },

      /* ---------------- 20. Ders: -ıp / -ip ---------------- */
      {
        title: "Fotoğrafı Çekip Torunuma Gönderdim!",
        summary: "-ıp / -ip / -up / -üp · Telefon, internet, uygulamalar",
        intro: "Torunu, Mehmet Bey'e yeni bir akıllı telefon hediye etti. Ama Mehmet Bey teknolojiyle hiç arkadaş değil! Kafede Garson Emre ona yardım ediyor. Bu derste iki eylemi tek cümlede birleştirmeyi öğreneceğiz: <b>Fotoğrafı çekip torunuma gönderdim.</b> = Fotoğrafı çektim <b>ve</b> torunuma gönderdim.",
        blocks: [
          {
            type: "scene",
            left: "emre",
            right: "mehmet",
            leftText: "Kapatıp tekrar açın.",
            rightText: "Ekran dondu!",
            caption: "Mehmet Bey'in yeni telefonu çalışmıyor. Garson Emre ona yardım ediyor.",
            setting: "cafe"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Telefon ve internet kelimeleri. Örneklerde -ip'i bul.",
            items: [
              { tr: "şifre", kind: "isim", en: "password; PIN", ex: "Şifremi unuttum, yeni bir şifre almam lazım.", exEn: "I forgot my password, I need to get a new one." },
              { tr: "ekran", kind: "isim", en: "screen", ex: "Telefon elimden düştü ve ekranı kırıldı.", exEn: "The phone fell out of my hand and its screen broke." },
              { tr: "bildirim", kind: "isim", en: "notification", ex: "Gece bildirimleri kapatıyorum, yoksa uyuyamıyorum.", exEn: "I turn notifications off at night, otherwise I can't sleep." },
              { tr: "indirmek", kind: "fiil", en: "to download", ex: "Uygulamayı indirip hemen hesap açtım.", exEn: "I downloaded the app and opened an account straight away." },
              { tr: "yüklemek", kind: "fiil", en: "to upload; to install", ex: "Tatil fotoğraflarını seçip internete yükledim.", exEn: "I chose my holiday photos and uploaded them to the internet." },
              { tr: "kaydetmek", kind: "fiil", en: "to save; to record", ex: "Numaranı telefonuma kaydettim.", exEn: "I saved your number in my phone." },
              { tr: "silmek", kind: "fiil", en: "to delete; to wipe", ex: "Yanlışlıkla bütün fotoğrafları sildim!", exEn: "I accidentally deleted all the photos!" },
              { tr: "güncellemek", kind: "fiil", en: "to update", ex: "Telefonu güncelledim, şimdi daha hızlı çalışıyor.", exEn: "I updated the phone, now it works faster." },
              { tr: "takip etmek", kind: "fiil", en: "to follow", ex: "Ünlü bir aşçıyı takip ediyorum, her gün yeni tarif paylaşıyor.", exEn: "I follow a famous cook, he shares a new recipe every day." },
              { tr: "donmak", kind: "fiil", en: "to freeze (also: a screen or app)", ex: "Bilgisayarım yine dondu, hiçbir şey çalışmıyor.", exEn: "My computer froze again, nothing works." }
            ]
          },
          {
            type: "table",
            title: "-ıp / -ip / -up / -üp: “ve” yerine",
            intro: "<b>Aynı kişi</b> iki şeyi sırayla yapıyorsa, ilk fiile <b>-ıp / -ip / -up / -üp</b> ekleriz. Zaman ve kişi eki sadece <b>son fiilde</b> olur.",
            head: ["İki cümle", "-ip ile tek cümle"],
            rows: [
              ["Fotoğrafı çektim. Torunuma gönderdim.", "Fotoğrafı çek<b>ip</b> torunuma gönderdim."],
              ["Uygulamayı indirdim. Hesap açtım.", "Uygulamayı indir<b>ip</b> hesap açtım."],
              ["Ali kalktı. Pencereyi açtı.", "Ali kalk<b>ıp</b> pencereyi açtı."],
              ["Numaranı kaydedeceğim. Seni arayacağım.", "Numaranı kayded<b>ip</b> seni arayacağım."],
              ["Akşamları oturuyoruz. Konuşuyoruz.", "Akşamları otur<b>up</b> konuşuyoruz."],
              ["Telefonu kapat. Tekrar aç.", "Telefonu kapat<b>ıp</b> tekrar aç!"]
            ]
          },
          {
            type: "table",
            title: "Hangi ek? Dört seçenek",
            intro: "Son ünlüye bakarız, tıpkı -ı / -i / -u / -ü gibi. Kelime ünlüyle bitiyorsa araya <b>-y-</b> girer. <b>t → d</b> değişimine dikkat!",
            head: ["Son ünlü", "Ek", "Örnekler"],
            rows: [
              ["a, ı", "<b>-ıp</b>", "al → al<b>ıp</b> · çık → çık<b>ıp</b> · ara → ara<b>yıp</b>"],
              ["e, i", "<b>-ip</b>", "gel → gel<b>ip</b> · sil → sil<b>ip</b> · yükle → yükle<b>yip</b>"],
              ["o, u", "<b>-up</b>", "otur → otur<b>up</b> · kur → kur<b>up</b> · oku → oku<b>yup</b>"],
              ["ö, ü", "<b>-üp</b>", "gör → gör<b>üp</b> · öp → öp<b>üp</b> · yürü → yürü<b>yüp</b>"],
              ["t → d", "", "git → gi<b>dip</b> · et → e<b>dip</b> · kaydet → kayde<b>dip</b>"]
            ]
          },
          {
            type: "note",
            title: "Dikkat!",
            text: "1. İki eylem <b>aynı kişinin</b> olmalı. ✗ Ben arayıp o açtı. ✓ Ben aradım ve o açtı.<br>2. -ip'li fiil <b>zaman ve kişi eki almaz</b>. ✗ Gittim-ip… ✓ Gidip…<br>3. <b>Olumsuz</b> için -ip kullanmayız. 12. dersteki <b>-madan</b>'ı hatırla: Telefonu şarj et<b>meden</b> çıktım.<br>4. Çok sık kullanılan çiftler: <b>gidip gelmek</b> (to go and come back), <b>oturup dinlenmek</b>, <b>kalkıp gitmek</b>, <b>alıp getirmek</b>."
          },
          {
            type: "table",
            title: "Telefonda ve internette günlük dil",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Şarjım bitti. · Şarjım yüzde beş kaldı.", "My battery's dead. · My battery is at five percent."],
              ["Wi-Fi şifresi ne?", "What's the Wi-Fi password?"],
              ["Ekran dondu. · Telefon kapandı, açılmıyor.", "The screen froze. · The phone switched off and won't turn on."],
              ["Bana mesaj at. · Sesli mesaj at.", "Text me. · Send a voice message."],
              ["Bana konum at.", "Send me your location."],
              ["Ekran görüntüsü al.", "Take a screenshot."],
              ["Beni gruba ekler misin?", "Can you add me to the group?"],
              ["Fotoğrafı beğendim, yorum yaptım.", "I liked the photo and commented."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Mehmet Bey'in yeni telefonu",
            left: "emre",
            lines: [
              { who: "mehmet", tr: "Emre, oğlum, bir dakika gelir misin? Bu telefon beni çıldırtacak!", en: "Emre, son, could you come here a minute? This phone is going to drive me mad!" },
              { who: "emre", tr: "Tabii Mehmet Bey. Ne oldu?", en: "Of course, Mehmet Bey. What happened?" },
              { who: "mehmet", tr: "Torunum doğum günümde bu telefonu hediye etti. Ama ekran dondu, hiçbir şey çalışmıyor!", en: "My grandson gave me this phone for my birthday. But the screen froze, nothing works!" },
              { who: "emre", tr: "Merak etmeyin. Bu düğmeye basıp on saniye bekleyin… Bakın, kapandı. Şimdi tekrar açın.", en: "Don't worry. Press this button and wait ten seconds… Look, it switched off. Now turn it on again." },
              { who: "mehmet", tr: "Aaa, açıldı! Sen bir dahisin! Peki, torunum bana fotoğraf göndermiş ama göremiyorum.", en: "Oh, it's on! You're a genius! Well, my grandson apparently sent me photos, but I can't see them." },
              { who: "emre", tr: "Önce bu uygulamayı indirip bir hesap açmanız lazım. Bir şifre seçin.", en: "First you need to download this app and open an account. Choose a password." },
              { who: "mehmet", tr: "Şifre mi? Bankamatik şifremi biliyorum, o olur mu?", en: "A password? I know my cash machine PIN, will that do?" },
              { who: "emre", tr: "Hayır hayır! O şifreyi kimseye söylemeyin! Yeni bir şifre seçip bir kâğıda yazın.", en: "No, no! Don't tell that PIN to anyone! Choose a new password and write it on a piece of paper." },
              { who: "mehmet", tr: "Tamam, yazdım. Şimdi ne yapacağım?", en: "OK, I've written it. What do I do now?" },
              { who: "emre", tr: "Şimdi uygulamayı açıp torununuzun numarasını kaydedin… Bakın, fotoğraflar geldi!", en: "Now open the app and save your grandson's number… Look, the photos have arrived!" },
              { who: "mehmet", tr: "Vay, torunum ne kadar büyümüş! Ben de ona fotoğraf göndermek istiyorum.", en: "Wow, how my grandson has grown! I want to send him a photo too." },
              { who: "emre", tr: "Çok kolay. Kamerayı açıp fotoğraf çekin, sonra bu oka basıp gönderin.", en: "It's very easy. Open the camera and take a photo, then press this arrow and send it." },
              { who: "mehmet", tr: "Gönderdim! Ama bu telefon her dakika ses çıkarıyor. Bu ne?", en: "I sent it! But this phone makes a noise every minute. What's that?" },
              { who: "emre", tr: "Bunlar bildirim. İsterseniz kapatabilirim.", en: "Those are notifications. If you like, I can turn them off." },
              { who: "mehmet", tr: "Kapat oğlum, kapat! Bir de şu oyunları silebilir misin? Torunum indirmiş galiba.", en: "Turn them off, son, turn them off! And can you delete these games? My grandson must have downloaded them." },
              { who: "emre", tr: "Sildim bile. Telefonu da güncelledim, artık daha hızlı çalışır.", en: "Already deleted. I've updated the phone too, it'll run faster now." },
              { who: "mehmet", tr: "Sağ ol evladım! Hadi, gel oturup birlikte bir çay içelim. Çaylar benden!", en: "Thank you, my son! Come on, let's sit down and have a tea together. The tea's on me!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Mehmet Bey artık internette!",
            intro: "Bütün -ip'leri bul ve iki cümleye çevir.",
            paragraphs: [
              { tr: "Mehmet Bey altmış sekiz yaşında. Kırk yıldır aynı mahallede manavlık yapıyor. Yıllarca eski, tuşlu bir telefonu vardı. Onunla sadece arayıp konuşuyordu, o kadar.", en: "Mehmet Bey is sixty-eight. He has run a greengrocer's in the same neighbourhood for forty years. For years he had an old phone with buttons. He only used it to call people and talk, that's all." },
              { tr: "Geçen ay torunu ona bir akıllı telefon hediye etti. İlk hafta çok zordu: Ekran sık sık dondu, şifresini iki kez unuttu ve yanlışlıkla bütün numaraları sildi!", en: "Last month his grandson gave him a smartphone. The first week was very hard: the screen often froze, he forgot his password twice and accidentally deleted all his numbers!" },
              { tr: "Ama Mehmet Bey vazgeçmedi. Her sabah dükkânını açıp yarım saat telefonla çalıştı. Emre'den yardım alıp bütün numaraları tekrar kaydetti.", en: "But Mehmet Bey didn't give up. Every morning he opened his shop and practised with the phone for half an hour. He got help from Emre and saved all the numbers again." },
              { tr: "Şimdi her sabah taze meyve ve sebzelerin fotoğrafını çekip internete yüklüyor. Yüzlerce kişi onu takip ediyor! Müşteriler fotoğrafları görüp hemen dükkâna geliyor. Torunu gülüyor: “Dede, artık benden daha ünlüsün!”", en: "Now every morning he takes photos of the fresh fruit and vegetables and uploads them. Hundreds of people follow him! Customers see the photos and come to the shop straight away. His grandson laughs: “Grandpa, you're more famous than me now!”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Mehmet Bey eski telefonuyla ne yapıyordu?", options: ["Sadece arayıp konuşuyordu.", "Fotoğraf çekip yüklüyordu.", "Oyun oynuyordu."], answer: "Sadece arayıp konuşuyordu." },
              { q: "İlk hafta ne oldu?", options: ["Bütün numaraları sildi.", "Telefonu kaybetti.", "Telefonu iade etti."], answer: "Bütün numaraları sildi." },
              { q: "Şimdi her sabah ne yapıyor?", options: ["Meyvelerin fotoğrafını çekip yüklüyor.", "Torunuyla oyun oynuyor.", "Kafede çay içiyor."], answer: "Meyvelerin fotoğrafını çekip yüklüyor." },
              { q: "“Dükkânını açıp yarım saat çalıştı.” Bu cümlede kaç eylem var?", options: ["İki", "Bir", "Üç"], answer: "İki" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Hangi ek?",
            intro: "Son ünlüye bak. Ünlüyle biten fiillerde -y- unutma!",
            items: [
              { word: "al", options: ["-ıp", "-ip", "-up"], answer: "-ıp" },
              { word: "gel", options: ["-ıp", "-ip", "-üp"], answer: "-ip" },
              { word: "otur", options: ["-up", "-ıp", "-üp"], answer: "-up" },
              { word: "gör", options: ["-up", "-ip", "-üp"], answer: "-üp" },
              { word: "sil", options: ["-ip", "-ıp", "-yip"], answer: "-ip" },
              { word: "oku", options: ["-up", "-yup", "-yıp"], answer: "-yup" },
              { word: "yükle", options: ["-ip", "-yip", "-yıp"], answer: "-yip" },
              { word: "ara", options: ["-yıp", "-ıp", "-yip"], answer: "-yıp" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Fotoğrafı ___ torunuma gönderdim.", options: ["çekip", "çektim", "çekmek"], answer: "çekip" },
              { q: "Telefonu kapatıp tekrar ___!", options: ["aç", "açıp", "açmak"], answer: "aç" },
              { q: "Eve ___ yemek yedim.", options: ["gidip", "gitip", "gittip"], answer: "gidip" },
              { q: "Numaranı ___ seni arayacağım.", options: ["kaydedip", "kaydetip", "kaydedeceğim"], answer: "kaydedip" },
              { q: "Telefonu şarj ___ çıktım, şimdi şarjım yok!", options: ["etmeden", "edip", "etmeyip"], answer: "etmeden" },
              { q: "Ekran hareket etmiyor, hiçbir şey çalışmıyor. Telefon ___.", options: ["dondu", "yüklendi", "güncellendi"], answer: "dondu" },
              { q: "Yeni bir uygulamayı telefonuna almak için onu ___.", options: ["indirirsin", "silersin", "takip edersin"], answer: "indirirsin" },
              { q: "Banka şifreni ___ söyleme!", options: ["kimseye", "herkese", "bana"], answer: "kimseye" },
              { q: "Arkadaşın evini bulamıyor. Ona ne dersin?", options: ["Sana konum atayım.", "Şarjım bitti.", "Ekran dondu."], answer: "Sana konum atayım." }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Sen ve teknoloji",
            intro: "-ip ile cevap ver: iki eylemi tek cümlede söyle!",
            items: [
              { q: "Sabah kalkınca ilk ne yaparsın?", sample: "Kalkıp hemen telefonuma bakarım. Sonra kahve yaparım.", en: "What's the first thing you do when you get up?" },
              { q: "Dün akşam eve gelip ne yaptın?", sample: "Eve gelip yemek yaptım, sonra dizi izledim.", en: "What did you do after you got home yesterday evening?" },
              { q: "Telefonunda en çok hangi uygulamayı kullanıyorsun?", sample: "En çok mesajlaşma uygulamasını kullanıyorum.", en: "Which app do you use most on your phone?" },
              { q: "Güzel bir manzara görünce ne yaparsın?", sample: "Fotoğrafını çekip arkadaşlarıma gönderirim.", en: "What do you do when you see a beautiful view?" },
              { q: "Sosyal medyada kimi takip ediyorsun?", sample: "Birkaç aşçıyı ve gezginleri takip ediyorum.", en: "Who do you follow on social media?" },
              { q: "Bildirimlerini kapatır mısın? Neden?", sample: "Evet, akşamları kapatırım çünkü dinlenmek istiyorum.", en: "Do you turn off your notifications? Why?" },
              { q: "Hiç yanlışlıkla önemli bir şey sildin mi?", sample: "Evet, bir kez bütün tatil fotoğraflarımı sildim!", en: "Have you ever deleted something important by mistake?" },
              { q: "Şifrelerini nasıl hatırlarsın?", sample: "Bir deftere yazıp çekmecede saklarım.", en: "How do you remember your passwords?" },
              { q: "Hafta sonu genellikle ne yaparsın? İki eylemi -ip ile söyle.", sample: "Arkadaşlarımla buluşup kahve içeriz.", en: "What do you usually do at weekends? Say two actions with -ip." },
              { q: "Rol oyunu: Öğretmenin yeni bir uygulama kullanamıyor. Ona adım adım anlat!", sample: "Önce uygulamayı indirip açın. Sonra bir şifre seçip kaydedin.", en: "Role play: your teacher can't use a new app. Explain it to them step by step!" }
            ]
          }
        ]
      },
      /* ---------------- 21. Ders: Ettirgen ---------------- */
      {
        title: "Saçımı Kestirdim!",
        summary: "Ettirgen: kestirmek, yıkatmak, tamir ettirmek · Kuaför, berber, terzi",
        intro: "Tom'un yarın çok önemli bir toplantısı var. Saçı çok uzun, takımı kirli, pantolonu da biraz uzun. Ama Tom bunları kendisi yapmayacak, başkalarına <b>yaptıracak</b>! Bu derste <b>ettirgen</b> fiilleri öğreneceğiz: <b>Saçımı kestirdim. Takımımı temizlettim.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "nuri",
            leftText: "Biraz kısaltır mısınız?",
            rightText: "Başüstüne!",
            caption: "Tom berberde. Berber Nuri Usta makasını hazırlıyor.",
            setting: "barber"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Kuaför, berber ve terzi kelimeleri. Örneklerde ettirgen fiilleri bul: <b>kestirmek, ütületmek…</b>",
            items: [
              { tr: "kuaför", kind: "isim", en: "hairdresser('s)", ex: "Annem her ay kuaföre gidip saçını boyatır.", exEn: "My mother goes to the hairdresser's every month and has her hair dyed." },
              { tr: "berber", kind: "isim", en: "barber('s)", ex: "Babam yirmi yıldır aynı berbere gidiyor.", exEn: "My father has been going to the same barber for twenty years." },
              { tr: "makas", kind: "isim", en: "scissors", ex: "Berber makasla saçımın uçlarını kesti.", exEn: "The barber cut the ends of my hair with scissors." },
              { tr: "tarak", kind: "isim", en: "comb", ex: "Tarağımı evde unuttum, saçım çok dağınık.", exEn: "I left my comb at home, my hair is very messy." },
              { tr: "fön", kind: "isim", en: "blow-dry (fön çekmek = to blow-dry)", ex: "Kuaför saçımı yıkayıp fön çekti.", exEn: "The hairdresser washed my hair and blow-dried it." },
              { tr: "kâkül", kind: "isim", en: "fringe, bangs", ex: "Kâkülüm gözüme giriyor, kestirmem lazım.", exEn: "My fringe is getting in my eyes, I need to have it cut." },
              { tr: "tıraş olmak", kind: "fiil", en: "to shave; to have a shave", ex: "Dedem her sabah tıraş olur.", exEn: "My grandfather shaves every morning." },
              { tr: "terzi", kind: "isim", en: "tailor", ex: "Pantolonum uzun geldi, terziye kısalttırdım.", exEn: "My trousers were too long, I had them shortened at the tailor's." },
              { tr: "kuru temizleme", kind: "isim", en: "dry cleaning; dry cleaner's", ex: "Takımımı kuru temizlemeye verdim.", exEn: "I took my suit to the dry cleaner's." },
              { tr: "ütülemek", kind: "fiil", en: "to iron", ex: "Gömleklerimi hiç ütülemem, hep ütületirim!", exEn: "I never iron my shirts, I always have them ironed!" }
            ]
          },
          {
            type: "table",
            title: "Kendim mi yaptım, başkası mı?",
            intro: "Bir işi <b>kendimiz yapmıyoruz</b>, başkasına <b>yaptırıyoruz</b>. Bunun için fiil köküne <b>ettirgen eki</b> ekleriz. Sonra bildiğimiz bütün ekler gelir: kestir<b>dim</b>, kestir<b>eceğim</b>, kestir<b>mem lazım</b>…",
            head: ["Kendim yaptım", "Başkasına yaptırdım"],
            rows: [
              ["Saçımı kes<b>tim</b>.", "Saçımı kes<b>tir</b>dim."],
              ["Arabamı yıka<b>dım</b>.", "Arabamı yıka<b>t</b>tım."],
              ["Gömleğimi ütüle<b>dim</b>.", "Gömleğimi ütüle<b>t</b>tim."],
              ["Evi temizle<b>dim</b>.", "Evi temizle<b>t</b>tim."],
              ["Bilgisayarımı tamir et<b>tim</b>.", "Bilgisayarımı tamir et<b>tir</b>dim."],
              ["Pastayı yap<b>tım</b>.", "Pastayı yap<b>tır</b>dım."]
            ]
          },
          {
            type: "table",
            title: "Hangi ek?",
            intro: "Ettirgen ekinin birkaç şekli var. En sık kullanılanlar <b>-t</b> ve <b>-dır / -tır</b>.",
            head: ["Kural", "Ek", "Örnekler"],
            rows: [
              ["Ünlüyle biten fiiller", "<b>-t</b>", "yıka → yıka<b>t</b> · temizle → temizle<b>t</b> · ütüle → ütüle<b>t</b> · bekle → bekle<b>t</b> · oku → oku<b>t</b>"],
              ["Uzun fiiller, sonu -r / -l", "<b>-t</b>", "otur → otur<b>t</b> · düzel → düzel<b>t</b>"],
              ["Ünsüzle biten fiiller", "<b>-dır / -dir / -dur / -dür</b>", "giy → giy<b>dir</b> · yaz → yaz<b>dır</b> · dol → dol<b>dur</b> · gül → gül<b>dür</b>"],
              ["Fıstıkçı Şahap'tan sonra", "<b>-tır / -tir / -tur / -tür</b>", "yap → yap<b>tır</b> · kes → kes<b>tir</b> · aç → aç<b>tır</b> · tamir et → tamir et<b>tir</b>"],
              ["Düzensiz: ezberle!", "-ır, -ar…", "iç → iç<b>ir</b> · piş → piş<b>ir</b> · düş → düş<b>ür</b> · kalk → kal<b>dır</b> · gör → gös<b>ter</b>"]
            ]
          },
          {
            type: "note",
            title: "İşi kim yaptı?",
            text: "İşi yapan kişi <b>-a / -e</b> alır:<br>Saçımı Nuri Usta'<b>ya</b> kestirdim. (I had Nuri Usta cut my hair.)<br>Gömleklerimi anneme ütülettim.<br><b>-a vermek</b> de çok yaygın: Takımımı kuru temizleme<b>ye verdim</b>. Ayakkabılarımı tamir<b>e verdim</b>.<br>Dikkat: <b>kısaltmak</b> zaten “kısa yapmak” demek. Başkasına yaptırınca: kısalt<b>tır</b>mak → Pantolonumu terziye kısalttırdım."
          },
          {
            type: "table",
            title: "Kuaförde ve berberde",
            wrap: true,
            head: ["Müşteri", "Kuaför / berber"],
            rows: [
              ["Saçımı kestirmek istiyorum.", "Nasıl keselim? Ne kadar alayım?"],
              ["Sadece uçlarını alır mısınız?", "Tabii, iki parmak alıyorum."],
              ["Kısa olsun ama çok kısa olmasın.", "Ense ve yanlar da mı kısa?"],
              ["Kâkülümü de keser misiniz?", "Tabii, ne kadar kısa olsun?"],
              ["Saçımı boyatmak istiyorum.", "Hangi rengi düşünüyorsunuz?"],
              ["Fön de çeker misiniz?", "Tabii. Düz mü, dalgalı mı?"],
              ["Sakal tıraşı da olmak istiyorum.", "Buyurun, şöyle oturun."],
              ["Elinize sağlık, çok güzel olmuş!", "<b>Sıhhatler olsun!</b>"]
            ]
          },
          {
            type: "note",
            title: "Sıhhatler olsun!",
            text: "Berber ya da kuaför işini bitirince <b>Sıhhatler olsun!</b> der. Siz de <b>Sağ olun!</b> ya da <b>Elinize sağlık!</b> dersiniz.<br>Türk berberlerinde müşteriye genellikle çay ikram ederler. Tıraştan sonra yüzünüze <b>kolonya</b> dökerler. Bazı berberler kulaktaki tüyleri ateşle yakar. Korkmayın, hiç acımaz!"
          },
          {
            type: "dialogue",
            title: "Diyalog: Berberde",
            left: "nuri",
            lines: [
              { who: "nuri", tr: "Hoş geldin! Buyur, şöyle otur. Çay içer misin?", en: "Welcome! Come, sit here. Would you like some tea?" },
              { who: "tom", tr: "Hoş bulduk. Çay olur, teşekkürler. Yarın önemli bir toplantım var, saçımı kestirmek istiyorum.", en: "Thank you. Tea would be nice, thanks. I have an important meeting tomorrow, I'd like a haircut." },
              { who: "nuri", tr: "Tabii. Nasıl keselim?", en: "Of course. How shall we cut it?" },
              { who: "tom", tr: "Kısa olsun ama çok kısa olmasın. Yanlar biraz daha kısa olsun.", en: "Short, but not too short. A bit shorter at the sides." },
              { who: "nuri", tr: "Anladım. Kâkülü de keseyim mi? Gözüne giriyor.", en: "Got it. Shall I cut the fringe too? It's getting in your eyes." },
              { who: "tom", tr: "Evet, lütfen. Bir de sakal tıraşı olmak istiyorum.", en: "Yes, please. And I'd like a beard shave too." },
              { who: "nuri", tr: "Başüstüne! Sen Türk değilsin galiba. Nerelisin?", en: "Certainly! You're not Turkish, I think. Where are you from?" },
              { who: "tom", tr: "İngilizim ama üç yıldır İstanbul'da yaşıyorum.", en: "I'm English, but I've been living in Istanbul for three years." },
              { who: "nuri", tr: "Maşallah, Türkçen çok iyi! … Tamam, saç bitti. Şimdi kulaklarındaki tüyleri yakayım mı?", en: "Wow, your Turkish is very good! … OK, the hair's done. Now shall I burn the hairs on your ears?" },
              { who: "tom", tr: "Ne? Yakmak mı? Ateşle mi?!", en: "What? Burn? With fire?!" },
              { who: "nuri", tr: "Korkma, hiç acımaz. Türk berberlerinde bu bir gelenek!", en: "Don't be afraid, it doesn't hurt at all. It's a tradition at Turkish barbers!" },
              { who: "tom", tr: "Peki… Bir şey daha sorayım: Yakında iyi bir terzi var mı? Pantolonumu kısalttırmam lazım.", en: "Well… Let me ask one more thing: is there a good tailor nearby? I need to have my trousers shortened." },
              { who: "nuri", tr: "Var tabii, karşıdaki Hasan Usta çok iyidir. Takımın kirliyse yanında bir kuru temizleme var. Yarına kadar temizletebilirsin.", en: "Of course, Hasan Usta across the road is very good. If your suit is dirty, there's a dry cleaner's next door. You can have it cleaned by tomorrow." },
              { who: "tom", tr: "Harika! O zaman gömleklerimi de orada ütületirim.", en: "Great! Then I'll have my shirts ironed there too." },
              { who: "nuri", tr: "Tamam, her şey bitti. Biraz kolonya… Sıhhatler olsun!", en: "OK, all done. A bit of cologne… Enjoy your haircut!" },
              { who: "tom", tr: "Sağ olun, elinize sağlık! Çok güzel olmuş.", en: "Thank you, well done! It looks great." },
              { who: "nuri", tr: "Yarınki toplantında başarılar!", en: "Good luck in your meeting tomorrow!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Tom'un yoğun günü",
            intro: "Tom akşam Ayşe'ye gününü anlatıyor. Bütün ettirgen fiilleri bul!",
            paragraphs: [
              { tr: "Bugün hiçbir şeyi kendim yapmadım! Sabah berbere gittim. Nuri Usta saçımı kesti, ben de sakal tıraşı oldum. Ama en şaşırtıcı şey kulaklarımdı: Nuri Usta kulaklarımdaki tüyleri ateşle yaktı! Hiç acımadı ama çok korktum.", en: "Today I didn't do a single thing myself! In the morning I went to the barber's. Nuri Usta cut my hair, and I had a shave. But the most surprising thing was my ears: Nuri Usta burned the hairs on my ears with fire! It didn't hurt at all, but I was very scared." },
              { tr: "Sonra pantolonumu terziye kısalttırdım. Hasan Usta “Yarım saat bekle, çay iç” dedi. Çayımı içip pantolonumu aldım.", en: "Then I had my trousers shortened at the tailor's. Hasan Usta said: “Wait half an hour, have a tea.” I drank my tea and picked up my trousers." },
              { tr: "Takımımı kuru temizlemeye verdim ve gömleklerimi ütülettim. Ayakkabılarımı da boyattım. Akşam evi temizletmek için bir temizlikçi çağırdım.", en: "I took my suit to the dry cleaner's and had my shirts ironed. I had my shoes polished too. In the evening I called a cleaner to have the flat cleaned." },
              { tr: "Ayşe beni görünce güldü: “Bugün sen ne yaptın?” Ben de “Hiçbir şey! Her şeyi başkalarına yaptırdım!” dedim. Yarınki toplantıya hazırım!", en: "Ayşe laughed when she saw me: “What did you do today?” And I said: “Nothing! I had other people do everything!” I'm ready for tomorrow's meeting!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Tom'un saçını kim kesti?", options: ["Nuri Usta", "Hasan Usta", "Kendisi"], answer: "Nuri Usta" },
              { q: "Tom pantolonunu ne yaptırdı?", options: ["Kısalttırdı.", "Yıkattı.", "Boyattı."], answer: "Kısalttırdı." },
              { q: "Takımını nereye verdi?", options: ["Kuru temizlemeye", "Terziye", "Berbere"], answer: "Kuru temizlemeye" },
              { q: "“Ayakkabılarımı boyattım.” Ayakkabıları kim boyadı?", options: ["Başka biri", "Tom", "Ayşe"], answer: "Başka biri" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Hangi ek?",
            intro: "Ettirgen ekini seç: -t mi, -dır mı, -tır mı?",
            items: [
              { word: "yıka", options: ["-t", "-dır", "-tır"], answer: "-t" },
              { word: "kes", options: ["-dir", "-tir", "-t"], answer: "-tir" },
              { word: "yap", options: ["-tır", "-dır", "-t"], answer: "-tır" },
              { word: "temizle", options: ["-tir", "-dir", "-t"], answer: "-t" },
              { word: "giy", options: ["-dir", "-tir", "-t"], answer: "-dir" },
              { word: "yaz", options: ["-tır", "-dır", "-t"], answer: "-dır" },
              { word: "ütüle", options: ["-t", "-dir", "-tir"], answer: "-t" },
              { word: "tamir et", options: ["-dir", "-tir", "-t"], answer: "-tir" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Saçımı kendim kesmedim, berbere ___.", options: ["kestirdim", "kestim", "kesildim"], answer: "kestirdim" },
              { q: "Arabamı yıkamaya vaktim yoktu, ___.", options: ["yıkattım", "yıkadım", "yıkandım"], answer: "yıkattım" },
              { q: "Pantolonum uzun, terziye ___ lazım.", options: ["kısalttırmam", "kısaltmam", "kısalmam"], answer: "kısalttırmam" },
              { q: "Bilgisayarım bozuldu, teknisyene tamir ___.", options: ["ettirdim", "etdirdim", "etirdim"], answer: "ettirdim" },
              { q: "Saçımı Nuri Usta'___ kestirdim.", options: ["ya", "yı", "da"], answer: "ya" },
              { q: "Gömleklerimi hiç ütülemem, hep ___.", options: ["ütületirim", "ütülerim", "ütülenirim"], answer: "ütületirim" },
              { q: "Berber işini bitirince ne der?", options: ["Sıhhatler olsun!", "Kolay gelsin!", "Geçmiş olsun!"], answer: "Sıhhatler olsun!" },
              { q: "Saç kesmek için ne kullanırız?", options: ["Makas", "Tarak", "Fön"], answer: "Makas" },
              { q: "Alnının üstündeki kısa saç: ___", options: ["kâkül", "ense", "sakal"], answer: "kâkül" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Kendin mi yaparsın, yaptırır mısın?",
            intro: "Ettirgen fiillerle cevap ver.",
            items: [
              { q: "Saçını en son ne zaman kestirdin? Nerede?", sample: "İki hafta önce mahalledeki kuaförde kestirdim.", en: "When did you last have your hair cut? Where?" },
              { q: "Gömleklerini kendin mi ütülersin, yoksa ütületir misin?", sample: "Kendim ütülerim ama hiç sevmem.", en: "Do you iron your shirts yourself or have them ironed?" },
              { q: "Hangi işleri hep başkalarına yaptırırsın?", sample: "Arabamı hep yıkatırım, evi de bazen temizletirim.", en: "Which jobs do you always have others do?" },
              { q: "Evinde bozuk bir şey var mı? Tamir ettireceksin mi?", sample: "Evet, çamaşır makinesi bozuk. Yarın tamir ettireceğim.", en: "Is something broken at home? Will you have it repaired?" },
              { q: "Hiç terziye bir şey diktirdin mi?", sample: "Evet, düğün için bir takım diktirdim.", en: "Have you ever had a tailor make something for you?" },
              { q: "Kuaförde ya da berberde ne istersin?", sample: "Sadece uçlarını alın, kısa olmasın derim.", en: "What do you ask for at the hairdresser's or barber's?" },
              { q: "Senin ülkende berberlerde ne gelenekler var?", sample: "Bizde berber çay ikram etmez ama müzik çalar.", en: "What traditions are there at barbers in your country?" },
              { q: "Çocukken annen sana hangi işleri yaptırıyordu?", sample: "Annem bana her akşam bulaşık yıkatıyordu.", en: "What jobs did your mother make you do as a child?" },
              { q: "Çok paran olursa hangi işleri başkalarına yaptırırsın?", sample: "Çok param olursa yemekleri bir aşçıya yaptırırım!", en: "If you have a lot of money, which jobs will you have others do?" },
              { q: "Rol oyunu: Öğretmenin kuaför, sen müşterisin. Saçını tarif et!", sample: "Merhaba, saçımı kestirmek istiyorum. Kısa olsun ama kâkülüm kalsın.", en: "Role play: your teacher is the hairdresser and you're the customer. Describe your haircut!" }
            ]
          }
        ]
      },

      /* ---------------- 22. Ders: Fikir bildirme, -a göre, -mak yerine ---------------- */
      {
        title: "Poşet Yerine Bez Çanta!",
        summary: "Bence, sence, bana göre · Katılıyorum · -a göre · -mak yerine · Çevre",
        intro: "Marie pazarda. Mehmet Bey her şeyi ayrı ayrı plastik poşete koyuyor. Marie ise kendi bez çantasını getirdi! Bu derste <b>fikrimizi</b> söylemeyi ve kibarca tartışmayı öğreneceğiz: <b>Bence poşet yerine bez çanta kullanmalıyız. – Sana katılıyorum!</b>",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "mehmet",
            leftText: "Poşet istemem, çantam var!",
            rightText: "Aferin kızım!",
            caption: "Marie pazarda. Mehmet Bey domatesleri tartıyor.",
            setting: "market"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Çevre kelimeleri. Örneklerde <b>bence</b>, <b>-a göre</b> ve <b>yerine</b>'yi bul.",
            items: [
              { tr: "çevre", kind: "isim", en: "environment; surroundings", ex: "Bence herkes çevreyi korumalı.", exEn: "I think everyone should protect the environment." },
              { tr: "geri dönüşüm", kind: "isim", en: "recycling", ex: "Cam şişeleri geri dönüşüm kutusuna atıyorum.", exEn: "I throw glass bottles into the recycling bin." },
              { tr: "plastik", kind: "isim", en: "plastic", ex: "Denizlerde çok fazla plastik var.", exEn: "There's far too much plastic in the seas." },
              { tr: "poşet", kind: "isim", en: "(plastic) carrier bag", ex: "Poşet yerine bez çanta kullanıyorum.", exEn: "I use a cloth bag instead of a plastic bag." },
              { tr: "çöp", kind: "isim", en: "rubbish, trash", ex: "Lütfen çöpleri yere atmayın!", exEn: "Please don't throw rubbish on the ground!" },
              { tr: "israf", kind: "isim", en: "waste (israf etmek = to waste)", ex: "Bana göre ekmeği çöpe atmak büyük bir israf.", exEn: "In my opinion, throwing bread away is a huge waste." },
              { tr: "tasarruf", kind: "isim", en: "saving (tasarruf etmek = to save)", ex: "Su tasarrufu için dişlerimi fırçalarken musluğu kapatırım.", exEn: "To save water, I turn the tap off while brushing my teeth." },
              { tr: "iklim", kind: "isim", en: "climate", ex: "Bilim insanlarına göre iklim hızla değişiyor.", exEn: "According to scientists, the climate is changing fast." },
              { tr: "toplu taşıma", kind: "isim", en: "public transport", ex: "Araba yerine toplu taşıma kullanmalıyız.", exEn: "We should use public transport instead of cars." },
              { tr: "korumak", kind: "fiil", en: "to protect", ex: "Ormanları korumak hepimizin görevi.", exEn: "Protecting the forests is everyone's duty." }
            ]
          },
          {
            type: "table",
            title: "Fikrini söyle",
            intro: "Türkçede fikir söylerken en sık <b>bence</b> deriz. Arkasından çoğu zaman <b>-malı / -meli</b> gelir.",
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["<b>Bence</b> poşetler parayla olmalı.", "I think…"],
              ["<b>Sence</b> bu doğru mu? · <b>Sizce</b>…? (resmî)", "What do you think…?"],
              ["<b>Bana göre</b> en büyük sorun trafik.", "In my opinion…"],
              ["<b>Bana kalırsa</b> bu fikir işe yaramaz.", "If you ask me…"],
              ["<b>Emin değilim ama</b> galiba haklısın.", "I'm not sure, but…"],
              ["<b>Benim fikrim şu:</b> herkes geri dönüşüm yapmalı.", "My view is this:…"]
            ]
          },
          {
            type: "table",
            title: "Katılıyorum, katılmıyorum",
            intro: "<b>katılmak + -a / -e</b> = to agree with: Sana katılıyorum. Bu fikre katılmıyorum.",
            wrap: true,
            head: ["Katılıyorum 👍", "Katılmıyorum 👎"],
            rows: [
              ["Kesinlikle! · Tamamen katılıyorum.", "Hiç katılmıyorum."],
              ["Haklısın. · Haklısınız.", "Bence öyle değil."],
              ["Bence de! (I think so too)", "Haklısın ama…"],
              ["Ben de aynı şeyi düşünüyorum.", "Bir bakıma haklısın ama… (in a way)"],
              ["Çok iyi bir fikir!", "Emin değilim. Bence…"]
            ]
          },
          {
            type: "note",
            title: "Kibar tartışma",
            text: "Türkçede doğrudan “Yanlış!” demek kaba olabilir. Önce karşındakini dinle, sonra <b>Haklısın ama…</b> ya da <b>Bir bakıma haklısın ama…</b> diye başla.<br>– Bence arabalar yasak olmalı.<br>– Bir bakıma haklısın <b>ama</b> yaşlılar ne yapacak?"
          },
          {
            type: "table",
            title: "-a göre: according to",
            intro: "<b>göre</b> önündeki kelimeye <b>-a / -e</b> ister. Dikkat: <b>için</b>'den farklı! <b>benim</b> için ama <b>bana</b> göre.",
            head: ["Kelime", "-a göre", "Örnek"],
            rows: [
              ["ben", "<b>bana</b> göre", "Bana göre en güzel mevsim sonbahar."],
              ["sen", "<b>sana</b> göre", "Sana göre hangisi daha iyi?"],
              ["o", "<b>ona</b> göre", "Ona göre İstanbul çok kalabalık."],
              ["doktor", "doktor<b>a</b> göre", "Doktora göre her gün yürümeliyim."],
              ["haber", "haber<b>e</b> göre", "Habere göre yarın kar yağacak."],
              ["bilim insanları", "bilim insanların<b>a</b> göre", "Bilim insanlarına göre iklim değişiyor."]
            ]
          },
          {
            type: "table",
            title: "-mak yerine: instead of",
            intro: "Bir şeyi yapmıyoruz, onun <b>yerine</b> başka bir şey yapıyoruz: fiil + <b>-mak / -mek yerine</b>. İsimlerle ek yok: poşet <b>yerine</b>.",
            head: ["Örnek", "İngilizce"],
            rows: [
              ["Araba kullan<b>mak yerine</b> bisiklete bin!", "Ride a bike instead of driving!"],
              ["Su şişesi al<b>mak yerine</b> kendi şişemi taşıyorum.", "Instead of buying bottled water, I carry my own bottle."],
              ["Asansöre bin<b>mek yerine</b> merdivenleri kullanıyorum.", "I use the stairs instead of taking the lift."],
              ["Ekmeği at<b>mak yerine</b> kuşlara ver.", "Give the bread to the birds instead of throwing it away."],
              ["Poşet <b>yerine</b> bez çanta.", "A cloth bag instead of a plastic bag."],
              ["Kahve <b>yerine</b> çay içelim mi?", "Shall we drink tea instead of coffee?"]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Pazarda bir tartışma",
            left: "marie",
            lines: [
              { who: "mehmet", tr: "Buyur kızım, bir kilo domates. Poşete koyayım mı?", en: "Here you are, my girl, a kilo of tomatoes. Shall I put them in a bag?" },
              { who: "marie", tr: "Hayır, teşekkürler. Poşet istemem, bez çantam var.", en: "No, thank you. I don't want a bag, I have a cloth bag." },
              { who: "mehmet", tr: "Aferin sana! Bence herkes böyle yapmalı. Ama müşterilerin çoğu hâlâ poşet istiyor.", en: "Well done! I think everyone should do this. But most customers still want bags." },
              { who: "marie", tr: "Biliyorum. Bana göre poşetler çok daha pahalı olmalı.", en: "I know. In my opinion, bags should be much more expensive." },
              { who: "tom", tr: "Merhaba! Ne konuşuyorsunuz?", en: "Hello! What are you talking about?" },
              { who: "marie", tr: "Plastik poşetleri. Sence poşetleri tamamen yasaklamak lazım mı?", en: "Plastic bags. Do you think plastic bags should be banned completely?" },
              { who: "tom", tr: "Emin değilim. Haklısın ama bazen poşet gerçekten lazım. Mesela çöp için.", en: "I'm not sure. You're right, but sometimes you really need a bag. For rubbish, for example." },
              { who: "marie", tr: "Çöp için de geri dönüşümlü poşet kullanabilirsin!", en: "You can use recycled bags for rubbish too!" },
              { who: "tom", tr: "Bir bakıma haklısın. Ama bence asıl sorun arabalar. İstanbul'da herkes araba kullanıyor.", en: "In a way you're right. But I think the real problem is cars. Everyone in Istanbul drives." },
              { who: "mehmet", tr: "Sana katılıyorum! Ben kırk yıldır dükkâna arabayla gelmek yerine yürüyorum.", en: "I agree with you! For forty years I've walked to the shop instead of coming by car." },
              { who: "marie", tr: "Ben de her yere metroyla gidiyorum. Toplu taşıma hem ucuz hem de çevre için daha iyi.", en: "I go everywhere by metro too. Public transport is both cheap and better for the environment." },
              { who: "tom", tr: "Peki, sizce Türkiye'de en büyük israf ne?", en: "So what do you think is the biggest waste in Turkey?" },
              { who: "mehmet", tr: "Bana kalırsa ekmek israfı. Her gün milyonlarca ekmek çöpe gidiyor. Ekmeği atmak yerine askıda ekmek yapın!", en: "If you ask me, wasting bread. Millions of loaves go in the bin every day. Instead of throwing bread away, do askıda ekmek!" },
              { who: "tom", tr: "Askıda ekmek mi? O ne?", en: "Askıda ekmek? What's that?" },
              { who: "mehmet", tr: "Fırında iki ekmek parası ödersin ama bir ekmek alırsın. Öteki ekmek askıda bekler. Sonra fakir biri gelir ve onu ücretsiz alır.", en: "At the bakery you pay for two loaves but take one. The other loaf waits on the hook. Then someone poor comes and takes it for free." },
              { who: "marie", tr: "Ne güzel bir gelenek! Bence bütün dünya bunu öğrenmeli.", en: "What a lovely tradition! I think the whole world should learn this." },
              { who: "tom", tr: "Bence de! Yarından itibaren ben de yapacağım.", en: "I think so too! I'll do it too from tomorrow." }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Forum – Poşet yasağına evet mi, hayır mı?",
            intro: "Bir internet forumunda üç kişi fikrini yazdı. Kim katılıyor, kim katılmıyor?",
            paragraphs: [
              { tr: "<b>Soru:</b> Sizce marketlerde plastik poşet tamamen yasak olmalı mı?", en: "Question: Do you think plastic bags should be completely banned in supermarkets?" },
              { tr: "<b>deniz_35:</b> Kesinlikle evet! Bilim insanlarına göre bir poşet doğada yüzlerce yıl kalıyor. Poşet yerine bez çanta kullanmak çok kolay. Ben beş yıldır çantamda bez çanta taşıyorum.", en: "deniz_35: Definitely yes! According to scientists, a plastic bag stays in nature for hundreds of years. Using a cloth bag instead of a plastic bag is very easy. I've carried a cloth bag in my handbag for five years." },
              { tr: "<b>kerem.k:</b> Katılmıyorum. Bana kalırsa poşet asıl sorun değil. Fabrikalar ve arabalar iklimi daha çok değiştiriyor. Poşetleri yasaklamak yerine geri dönüşümü artırmalıyız.", en: "kerem.k: I disagree. If you ask me, bags aren't the real problem. Factories and cars change the climate much more. Instead of banning bags, we should increase recycling." },
              { tr: "<b>yesil_ada:</b> Bir bakıma ikiniz de haklısınız. Bence her şey evde başlıyor: suyu ve elektriği israf etmemeliyiz, çöpleri ayırmalıyız, kısa yollarda yürümeliyiz. Küçük şeyler ama hepimiz yaparsak çevreyi koruyabiliriz.", en: "yesil_ada: In a way you're both right. I think everything starts at home: we shouldn't waste water and electricity, we should sort our rubbish, we should walk short distances. They're small things, but if we all do them, we can protect the environment." }
            ]
          },
          {
            type: "mcq",
            title: "Kim ne düşünüyor?",
            items: [
              { q: "Kim poşet yasağına tamamen katılıyor?", options: ["deniz_35", "kerem.k", "yesil_ada"], answer: "deniz_35" },
              { q: "kerem.k'ye göre asıl sorun ne?", options: ["Fabrikalar ve arabalar", "Bez çantalar", "Ekmek israfı"], answer: "Fabrikalar ve arabalar" },
              { q: "kerem.k poşetleri yasaklamak yerine ne yapmak istiyor?", options: ["Geri dönüşümü artırmak", "Poşetleri ücretsiz yapmak", "Daha çok araba kullanmak"], answer: "Geri dönüşümü artırmak" },
              { q: "yesil_ada ne diyor?", options: ["İkisi de bir bakıma haklı.", "İkisi de yanlış.", "Poşetler sorun değil."], answer: "İkisi de bir bakıma haklı." }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 1: Dil bilgisi",
            items: [
              { q: "___ göre en büyük sorun trafik.", options: ["Bana", "Benim", "Ben"], answer: "Bana" },
              { q: "Bu hediye ___ için.", options: ["benim", "bana", "ben"], answer: "benim" },
              { q: "___ göre yarın kar yağacak.", options: ["Habere", "Haberin", "Haber"], answer: "Habere" },
              { q: "Sana ___. Çok iyi bir fikir!", options: ["katılıyorum", "katılmıyorum", "göre"], answer: "katılıyorum" },
              { q: "Araba kullanmak ___ bisiklete bin.", options: ["yerine", "için", "göre"], answer: "yerine" },
              { q: "Ekmeği at___ yerine kuşlara ver.", options: ["mak", "mek", "ma"], answer: "mak" },
              { q: "– Bence çevre çok önemli. – Bence ___!", options: ["de", "da", "ki"], answer: "de" },
              { q: "– Sence arabalar yasak olmalı mı? – Bir bakıma ___ ama yaşlılar ne yapacak?", options: ["haklısın", "katılmıyorum", "kesinlikle"], answer: "haklısın" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Kelimeler",
            items: [
              { q: "Metro, otobüs, vapur: hepsi ___.", options: ["toplu taşıma", "geri dönüşüm", "iklim"], answer: "toplu taşıma" },
              { q: "Ekmeği çöpe atmak büyük bir ___.", options: ["israf", "tasarruf", "çevre"], answer: "israf" },
              { q: "Cam şişeleri ___ kutusuna atarız.", options: ["geri dönüşüm", "toplu taşıma", "tasarruf"], answer: "geri dönüşüm" },
              { q: "Işıkları kapatırsan elektrik ___ edersin.", options: ["tasarruf", "israf", "geri dönüşüm"], answer: "tasarruf" },
              { q: "Ormanları ___ lazım.", options: ["korumak", "atmak", "israf etmek"], answer: "korumak" },
              { q: "Mehmet Bey domatesleri plastik bir ___ koydu.", options: ["poşete", "çöpe", "iklime"], answer: "poşete" }
            ]
          },
          {
            type: "speak",
            title: "Tartışalım: Katılıyor musun?",
            intro: "Her cümleyi oku. Katılıyor musun? Fikrini <b>bence, bana göre, katılıyorum / katılmıyorum</b> ile söyle ve nedenini açıkla. Öğretmenin hep karşı fikri savunsun!",
            items: [
              { q: "“Plastik poşetler tamamen yasak olmalı.”", sample: "Katılıyorum. Bence bez çanta kullanmak çok kolay.", en: "“Plastic bags should be completely banned.”" },
              { q: "“Şehir merkezlerinde araba olmamalı.”", sample: "Bir bakıma haklı ama bence yaşlılar ve hastalar için zor.", en: "“There should be no cars in city centres.”" },
              { q: "“Toplu taşıma ücretsiz olmalı.”", sample: "Kesinlikle! Böylece herkes araba yerine metroya biner.", en: "“Public transport should be free.”" },
              { q: "“Çöplerimizi ayırmazsak ceza ödemeliyiz.”", sample: "Katılmıyorum. Bana göre önce insanlara anlatmalıyız.", en: "“If we don't sort our rubbish, we should pay a fine.”" },
              { q: "“Et yemek yerine sebze yemeliyiz.”", sample: "Emin değilim. Bence az et yemek yeterli.", en: "“We should eat vegetables instead of meat.”" },
              { q: "Evde nasıl su ve elektrik tasarrufu yaparsın?", sample: "Odadan çıkınca ışığı kapatırım, kısa duş alırım.", en: "How do you save water and electricity at home?" },
              { q: "Sence senin ülkende en büyük israf ne?", sample: "Bana kalırsa yemek israfı. Restoranlar çok yemek atıyor.", en: "What do you think is the biggest waste in your country?" },
              { q: "Neyi yapmak yerine neyi yapıyorsun?", sample: "Asansöre binmek yerine merdivenleri kullanıyorum.", en: "What do you do instead of what?" },
              { q: "Doktoruna göre ne yapmalısın?", sample: "Doktoruma göre daha az kahve içmeliyim.", en: "According to your doctor, what should you do?" },
              { q: "Askıda ekmek geleneği hakkında ne düşünüyorsun?", sample: "Bence çok güzel bir gelenek. Bizim ülkemizde de olmalı.", en: "What do you think about the askıda ekmek tradition?" }
            ]
          }
        ]
      },

      /* ---------------- 23. Ders: Dilek kipi -sa, mektup ---------------- */
      {
        title: "Keşke Sen de Burada Olsan!",
        summary: "Keşke + -sa · -saydı · -sak mı? · -san iyi olur · Kartpostal ve resmî e-posta",
        intro: "Marie ve Ayşe Kapadokya'da tatilde. Manzara harika ama Tom İstanbul'da kaldı. Marie ona bir kartpostal yazıyor: <b>Keşke sen de burada olsan!</b> Bu derste dilek ve öneri cümleleri kuracağız. Bir de samimi kartpostal ve resmî e-posta yazmayı öğreneceğiz.",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "ayse",
            leftText: "Keşke Tom da olsa!",
            rightText: "Kartpostal yazsak mı?",
            caption: "Marie ve Ayşe Kapadokya'da, gün batımında balonları izliyorlar.",
            setting: "cappadocia"
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni kelimesi",
            intro: "Mektup ve dilek kelimeleri. Örneklerde <b>keşke</b>'yi ve <b>-sa / -se</b>'yi bul.",
            items: [
              { tr: "kartpostal", kind: "isim", en: "postcard", ex: "Her tatilde anneme bir kartpostal gönderirim.", exEn: "I send my mother a postcard every holiday." },
              { tr: "zarf", kind: "isim", en: "envelope", ex: "Mektubu zarfa koyup adresi yazdım.", exEn: "I put the letter in the envelope and wrote the address." },
              { tr: "pul", kind: "isim", en: "(postage) stamp", ex: "Zarfın üstüne pul yapıştırmayı unutma!", exEn: "Don't forget to stick a stamp on the envelope!" },
              { tr: "sayın", kind: "sıfat", en: "Dear (formal), esteemed", ex: "Sayın Yılmaz, size kurs hakkında yazıyorum.", exEn: "Dear Mr/Ms Yılmaz, I'm writing to you about the course." },
              { tr: "saygılarımla", kind: "deyim", en: "Yours sincerely / Kind regards", ex: "Resmî e-postanın sonuna “Saygılarımla” yazarız.", exEn: "We write “Kind regards” at the end of a formal e-mail." },
              { tr: "selam söylemek", kind: "fiil", en: "to send one's regards, to say hi (to)", ex: "Annene benden çok selam söyle!", exEn: "Say hi to your mother from me!" },
              { tr: "keşke", kind: "zarf", en: "if only, I wish", ex: "Keşke daha çok tatilim olsa!", exEn: "I wish I had more holiday!" },
              { tr: "dilek", kind: "isim", en: "wish", ex: "Doğum gününde bir dilek tut ve mumları üfle!", exEn: "Make a wish on your birthday and blow out the candles!" },
              { tr: "hatıra", kind: "isim", en: "memory; keepsake, souvenir", ex: "Bu fotoğraf bana güzel bir hatıra.", exEn: "This photo is a lovely memory for me." },
              { tr: "dört gözle beklemek", kind: "deyim", en: "to look forward to (very much)", ex: "Yaz tatilini dört gözle bekliyorum!", exEn: "I'm really looking forward to the summer holiday!" }
            ]
          },
          {
            type: "table",
            title: "Dilek kipi: kök + -sa / -se + kişi eki",
            intro: "19. derste <b>gelirsem</b> (if I come) öğrendik. Şimdi arada geniş zaman eki <b>yok</b>: doğrudan kök + <b>-sa / -se</b>. Bu şekli <b>dilek</b>, <b>hayal</b> ve <b>öneri</b> için kullanırız.",
            head: ["Kişi", "olmak", "gelmek"],
            rows: [
              ["ben", "ol<b>sam</b>", "gel<b>sem</b>"],
              ["sen", "ol<b>san</b>", "gel<b>sen</b>"],
              ["o", "ol<b>sa</b>", "gel<b>se</b>"],
              ["biz", "ol<b>sak</b>", "gel<b>sek</b>"],
              ["siz", "ol<b>sanız</b>", "gel<b>seniz</b>"],
              ["onlar", "ol<b>salar</b>", "gel<b>seler</b>"]
            ]
          },
          {
            type: "note",
            title: "olursa mı, olsa mı?",
            text: "<b>Param olursa</b> araba alırım. → Gerçek bir ihtimal (if I have money – maybe I will).<br><b>Keşke param olsa!</b> → Bir dilek, bir hayal (I wish I had money – but I don't).<br>Olumsuz: <b>-masa / -mese</b> → Keşke yağmur yağ<b>masa</b>! (I wish it weren't raining!)"
          },
          {
            type: "table",
            title: "Keşke: şimdi için dilekler",
            head: ["Durum", "Dilek"],
            rows: [
              ["Tom burada değil.", "Keşke Tom da burada <b>olsa</b>!"],
              ["Param yok.", "Keşke çok param <b>olsa</b>!"],
              ["Türkçeyi çok iyi konuşamıyorum.", "Keşke Türkçeyi çok iyi konuşa<b>bilsem</b>!"],
              ["Yarın dönüyoruz.", "Keşke bir hafta daha <b>kalsak</b>!"],
              ["Sen gelmiyorsun.", "Keşke sen de <b>gelsen</b>!"],
              ["Hava çok soğuk.", "Keşke hava biraz daha sıcak <b>olsa</b>!"]
            ]
          },
          {
            type: "note",
            title: "Geçmiş için: keşke + -saydı",
            text: "Olmuş bir şey için üzülüyorsak: kök + <b>-saydı / -seydi</b> + kişi eki.<br>Keşke daha erken kalk<b>saydım</b>! (I wish I had got up earlier!)<br>Keşke sen de gel<b>seydin</b>! (I wish you had come too!)<br>Keşke fotoğraf makinemi getir<b>seydim</b>."
          },
          {
            type: "table",
            title: "Öneri ve tavsiye",
            intro: "Bu kalıplar günlük konuşmada çok sık. Ezberleyelim!",
            head: ["Kalıp", "Anlamı", "Örnek"],
            rows: [
              ["<b>-sak mı?</b>", "Shall we…?", "Bu akşam balona binsek mi?"],
              ["<b>-sam mı?</b>", "Should I…?", "Annemi arasam mı? · Bu elbiseyi alsam mı?"],
              ["<b>-san iyi olur</b>", "You'd better…", "Erken yatsan iyi olur, tur sabah beşte."],
              ["<b>-sanız iyi olur</b>", "You'd better… (resmî)", "Biletleri erken alsanız iyi olur."],
              ["<b>Ne yapsam?</b>", "What should I do?", "Ne yazsam? Hiç bilmiyorum!"],
              ["<b>Ya … -sa?</b>", "What if…?", "Ya yağmur yağsa? · Ya otobüsü kaçırsak?"]
            ]
          },
          {
            type: "table",
            title: "Samimi mi, resmî mi?",
            wrap: true,
            head: ["", "Samimi (arkadaş, aile)", "Resmî (iş, okul)"],
            rows: [
              ["Başlangıç", "Sevgili Tom, · Canım annem,", "Sayın Yılmaz, · Sayın Yetkili,"],
              ["İlk cümle", "Nasılsın? Burada her şey harika!", "Size kurs kaydım hakkında yazıyorum."],
              ["Rica", "Bana bir şey getirir misin?", "Bilgi gönderebilir misiniz?"],
              ["Kapanış", "Seni çok özledim. Kendine iyi bak!", "Cevabınızı bekliyorum. İyi çalışmalar."],
              ["İmzadan önce", "Sevgiler, · Öpüyorum, · Kucaklar,", "Saygılarımla,"],
              ["E-posta", "Konu: Kapadokya'dan selamlar!", "Konu: Kayıt hakkında · Ek: özgeçmiş"]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Ne yazsam?",
            left: "marie",
            lines: [
              { who: "marie", tr: "Şu manzaraya bak! Keşke Tom da burada olsa.", en: "Look at that view! I wish Tom were here too." },
              { who: "ayse", tr: "Evet, çok yazık. Ona bir kartpostal yazsak mı?", en: "Yes, it's a shame. Shall we write him a postcard?" },
              { who: "marie", tr: "İyi fikir! Şu hediyelik eşya dükkânında güzel kartpostallar var.", en: "Good idea! There are nice postcards in that souvenir shop." },
              { who: "ayse", tr: "Bu balonlu kartpostalı alalım mı? Tom'a güzel bir hatıra olur.", en: "Shall we get this postcard with the balloons? It'll be a nice souvenir for Tom." },
              { who: "marie", tr: "Tamam. Ama ne yazsam? Hiç bilmiyorum.", en: "OK. But what should I write? I have no idea." },
              { who: "ayse", tr: "Önce “Sevgili Tom,” yaz. Sonra burayı anlat.", en: "First write “Dear Tom,”. Then describe this place." },
              { who: "marie", tr: "“Sevgili Tom, Kapadokya'dan selamlar! Keşke sen de burada olsan…” Sonra?", en: "“Dear Tom, greetings from Cappadocia! I wish you were here…” Then?" },
              { who: "ayse", tr: "Dünkü balon turunu yaz. Bir de benden ona selam söyle!", en: "Write about yesterday's balloon tour. And say hi to him from me!" },
              { who: "marie", tr: "Tamam: “Ayşe de sana çok selam söylüyor.” Ama keşke dün daha erken kalksaydık. Gün doğumunu kaçırdık!", en: "OK: “Ayşe says hi too.” But I wish we'd got up earlier yesterday. We missed the sunrise!" },
              { who: "ayse", tr: "Yarın sabah beşte kalksak mı? Balonları tekrar izleriz.", en: "Shall we get up at five tomorrow? We can watch the balloons again." },
              { who: "marie", tr: "Beşte mi? O zaman alarmı sen kursan iyi olur. Ben hep ertelerim!", en: "At five? Then you'd better set the alarm. I always hit snooze!" },
              { who: "ayse", tr: "Ha ha, tamam. Şimdi bir zarf ve pul lazım. Postane kapanmadan gidelim.", en: "Ha ha, OK. Now we need an envelope and a stamp. Let's go before the post office closes." },
              { who: "marie", tr: "Ya kart çok geç gitse? Biz Tom'dan önce İstanbul'a döneriz!", en: "What if the card arrives too late? We'll be back in Istanbul before it!" },
              { who: "ayse", tr: "Olsun! Tom kartı dört gözle bekler.", en: "Never mind! Tom will be looking forward to the card." },
              { who: "marie", tr: "Haklısın. Bir de kursa resmî bir e-posta yazmam lazım. Bana yardım eder misin?", en: "You're right. I also need to write a formal e-mail to the course. Will you help me?" },
              { who: "ayse", tr: "Tabii, çok kolay. Başa “Sayın Yetkili,” sona “Saygılarımla,” yazarsın.", en: "Of course, it's very easy. You write “To whom it may concern,” at the beginning and “Kind regards,” at the end." }
            ]
          },
          {
            type: "reading",
            variant: "ad",
            title: "Okuma 1: Marie'nin kartpostalı",
            intro: "Samimi bir kartpostal. Keşke'li cümleleri bul!",
            paragraphs: [
              { tr: "<b>Sevgili Tom,</b>", en: "Dear Tom," },
              { tr: "Kapadokya'dan selamlar! Burası bir masal gibi: peri bacaları, mağara oteller ve yüzlerce balon… Keşke sen de burada olsan!", en: "Greetings from Cappadocia! This place is like a fairy tale: fairy chimneys, cave hotels and hundreds of balloons… I wish you were here too!" },
              { tr: "Dün sabah balon turuna çıktık. Keşke fotoğraf makinemi getirseydim, telefonumun şarjı bitti! Yarın sabah beşte kalkıp gün doğumunu izleyeceğiz.", en: "Yesterday morning we went on a balloon tour. I wish I'd brought my camera, my phone's battery died! Tomorrow we'll get up at five and watch the sunrise." },
              { tr: "Ayşe sana çok selam söylüyor. Sana küçük bir hatıra da aldık. Pazartesi dönüyoruz. Seni görmeyi dört gözle bekliyorum!", en: "Ayşe says hi. We bought you a little souvenir too. We're back on Monday. I'm really looking forward to seeing you!" },
              { tr: "<b>Sevgiler,<br>Marie</b>", en: "Love, Marie" }
            ]
          },
          {
            type: "reading",
            title: "Okuma 2: Marie'nin resmî e-postası",
            intro: "Şimdi resmî bir e-posta. Samimi kartpostaldan farkları neler?",
            paragraphs: [
              { tr: "<b>Konu:</b> Kurs kaydım hakkında", en: "Subject: About my course registration" },
              { tr: "<b>Sayın Yetkili,</b>", en: "To whom it may concern," },
              { tr: "Ben Marie Dubois, kursunuzun A2 sınıfında öğrenciyim. Kaydımı üç ay daha uzatmak istiyorum.", en: "I'm Marie Dubois, a student in your A2 class. I would like to extend my registration for another three months." },
              { tr: "Yeni ders saatleri hakkında bilgi gönderebilir misiniz? Akşam sınıfı varsa onu tercih ederim. Ödemeyi kartla yapabilir miyim?", en: "Could you send me information about the new class times? If there's an evening class, I'd prefer that. Can I pay by card?" },
              { tr: "Cevabınızı bekliyorum. İyi çalışmalar dilerim.", en: "I look forward to your reply. Have a good day at work." },
              { tr: "<b>Saygılarımla,<br>Marie Dubois</b>", en: "Kind regards, Marie Dubois" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Marie neden fotoğraf çekemedi?", options: ["Telefonunun şarjı bitti.", "Balona binmedi.", "Hava çok karanlıktı."], answer: "Telefonunun şarjı bitti." },
              { q: "Marie ve Ayşe ne zaman dönüyor?", options: ["Pazartesi", "Yarın sabah", "Üç ay sonra"], answer: "Pazartesi" },
              { q: "Marie kursa niçin yazıyor?", options: ["Kaydını uzatmak için.", "Kaydını iptal etmek için.", "Şikâyet etmek için."], answer: "Kaydını uzatmak için." },
              { q: "Resmî e-posta nasıl bitiyor?", options: ["Saygılarımla", "Sevgiler", "Öpüyorum"], answer: "Saygılarımla" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru eki seç",
            intro: "Parantezdeki kişiye göre eki seç. Dikkat: burada geniş zaman eki yok!",
            items: [
              { word: "Keşke sen de burada ol", after: "(sen)", options: ["-san", "-sen", "-sam"], answer: "-san" },
              { word: "Keşke çok param ol", after: "(o)", options: ["-se", "-sa", "-san"], answer: "-sa" },
              { word: "Keşke bir hafta daha kal", after: "(biz)", options: ["-sak", "-sek", "-sanız"], answer: "-sak" },
              { word: "Keşke Türkçeyi iyi konuşabil", after: "(ben)", options: ["-sam", "-sem", "-sen"], answer: "-sem" },
              { word: "Bu akşam sinemaya git", after: "mi? (biz)", options: ["-sak", "-sek", "-seniz"], answer: "-sek" },
              { word: "Erken yat", after: "iyi olur. (sen)", options: ["-san", "-sen", "-sam"], answer: "-san" },
              { word: "Keşke siz de gel", after: "(siz)", options: ["-sanız", "-seniz", "-sek"], answer: "-seniz" },
              { word: "Keşke daha erken kalk", after: "(ben, dün)", options: ["-saydım", "-sam", "-sem"], answer: "-saydım" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Param yok. Keşke param ___!", options: ["olsa", "olursa", "oldu"], answer: "olsa" },
              { q: "Bu akşam balona ___ mı?", options: ["binsek", "binersek", "bindik"], answer: "binsek" },
              { q: "Hava çok soğuk, mont giysen ___.", options: ["iyi olur", "iyi olsa", "iyi oldu"], answer: "iyi olur" },
              { q: "Dün balon turunu kaçırdım. ___", options: ["Keşke erken kalksaydım!", "Keşke erken kalksam!", "Keşke erken kalkarsam!"], answer: "Keşke erken kalksaydım!" },
              { q: "Resmî bir e-postaya nasıl başlarız?", options: ["Sayın Yetkili,", "Canım Ayşe,", "Selam!"], answer: "Sayın Yetkili," },
              { q: "Resmî bir e-postayı nasıl bitiririz?", options: ["Saygılarımla", "Öpüyorum", "Kucaklar"], answer: "Saygılarımla" },
              { q: "Mektubu göndermek için zarfın üstüne ___ yapıştırırız.", options: ["pul", "etiket", "kartpostal"], answer: "pul" },
              { q: "Ayşe sana çok ___ söylüyor.", options: ["selam", "dilek", "hatıra"], answer: "selam" },
              { q: "Seni görmeyi dört gözle ___!", options: ["bekliyorum", "bakıyorum", "görüyorum"], answer: "bekliyorum" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım ve yazalım: Keşke…",
            intro: "Keşke, -sak mı, -san iyi olur ile cevap ver. Son iki soruda yaz!",
            items: [
              { q: "Şu an nerede olmak istiyorsun? Keşke ile söyle.", sample: "Keşke şu an bir sahilde olsam!", en: "Where do you want to be right now? Say it with keşke." },
              { q: "Hayatında neyi değiştirmek istersin?", sample: "Keşke daha çok boş zamanım olsa.", en: "What would you like to change in your life?" },
              { q: "Geçmişle ilgili bir pişmanlığın var mı? Keşke + -saydı ile söyle.", sample: "Keşke Türkçeyi daha önce öğrenmeye başlasaydım.", en: "Do you have a regret about the past? Say it with keşke + -saydı." },
              { q: "Hafta sonu için arkadaşına bir öneri yap.", sample: "Cumartesi Adalar'a gitsek mi?", en: "Make a suggestion to a friend for the weekend." },
              { q: "Arkadaşın çok yorgun. Ona ne tavsiye edersin?", sample: "Biraz dinlensen iyi olur. Erken yat!", en: "Your friend is very tired. What do you advise?" },
              { q: "Bir şey almak istiyorsun ama emin değilsin. Kendine ne sorarsın?", sample: "Bu ayakkabıyı alsam mı? Biraz pahalı…", en: "You want to buy something but aren't sure. What do you ask yourself?" },
              { q: "Neyi dört gözle bekliyorsun?", sample: "Yaz tatilini dört gözle bekliyorum.", en: "What are you really looking forward to?" },
              { q: "Doğum gününde hangi dileği tutarsın?", sample: "Ailemin hep sağlıklı olmasını dilerim.", en: "What wish do you make on your birthday?" },
              { q: "Yaz: Tatilden öğretmenine samimi bir kartpostal yaz!", sample: "Sevgili hocam, Bodrum'dan selamlar! Keşke siz de burada olsanız… Sevgiler,", en: "Write: a friendly postcard to your teacher from your holiday!" },
              { q: "Yaz: Bir dil okuluna resmî bir e-posta yaz ve ders saatlerini sor.", sample: "Sayın Yetkili, kursunuz hakkında bilgi almak istiyorum… Saygılarımla,", en: "Write: a formal e-mail to a language school asking about class times." }
            ]
          }
        ]
      },
      /* ---------------- 24. Ders: A2 genel tekrar ---------------- */
      {
        title: "A2 Genel Tekrar",
        summary: "1–23. derslerin tekrarı · 10 deyim · 6 test · A2 bitti!",
        intro: "Tebrikler, A2'nin son dersine geldin! Bu derste bütün A2'yi tekrar ediyoruz, özellikle de 15–23. dersleri. Yeni kelime yerine yine Türklerin her gün kullandığı <b>10 deyim</b> öğreneceğiz. Sonunda A2'yi bitireceksin!",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "A2 bitti!",
            rightText: "Tebrikler!",
            caption: "Tom, Ayşe ve Marie kursun bitişini kafede kutluyor.",
            setting: "cafe"
          },
          { type: "lessonSummary", title: "A2'de neler öğrendik?", level: "a2", upTo: 23 },
          {
            type: "table",
            title: "A2 dil bilgisi: hızlı bakış",
            wrap: true,
            intro: "A2'nin bütün yapıları tek tabloda. Her satırdaki örneği yüksek sesle oku ve kendi cümleni kur!",
            head: ["Yapı", "Örnek", "Ders"],
            rows: [
              ["Geniş zaman -r / -maz", "Her sabah kahve içerim. Sigara içmem.", "1–2"],
              ["Gelecek zaman -acak", "Bu yaz Kapadokya'ya gideceğim.", "3"],
              ["-ebilmek", "Türk kahvesi yapabilir misiniz?", "4"],
              ["-malı, lazım, gerek", "Erken yatmalısın. Gitmem lazım.", "5"],
              ["Emir kipi", "Domatesleri doğra! Lütfen oturun.", "6"],
              ["daha, en, kadar", "İzmir İstanbul kadar kalabalık değil.", "7"],
              ["-la / -le, -lı / -sız", "Arkadaşımla geldim. Şekersiz kahve.", "8"],
              ["Bağlaçlar", "Hem yüzerim hem koşarım. Ne çay ne kahve içerim.", "9"],
              ["-iyordu", "O sırada duş alıyordum.", "10"],
              ["-ken, -ınca", "Uçaktan inince seni arayacağım.", "11"],
              ["-madan önce, -dıktan sonra", "Formu doldurduktan sonra imzalayın.", "12"],
              ["-mış", "Duydun mu? Kafe kapanmış!", "13"],
              ["-lı, gibi, benzemek", "Kıvırcık saçlı. Annesine benziyor.", "15"],
              ["-dır, -dan beri", "İki gündür internetim yok. Pazartesiden beri hastayım.", "16"],
              ["-ki", "Odadaki klima. Dünkü yemek. Benimki.", "17"],
              ["-mak için, -mayı / -maya", "Ninemi görmek için gidiyorum. Yüzmeye başladım.", "18"],
              ["Şart -rsa / -mazsa", "Fişiniz varsa değiştirebiliriz. Beğenmezsen iade et.", "19"],
              ["-ıp / -ip", "Fotoğrafı çekip gönderdim.", "20"],
              ["Ettirgen", "Saçımı kestirdim. Gömleklerimi ütülettim.", "21"],
              ["bence, -a göre, -mak yerine", "Bana göre poşet yerine bez çanta kullanmalıyız.", "22"],
              ["Keşke + -sa, -sak mı?", "Keşke burada olsan! Sinemaya gitsek mi?", "23"]
            ]
          },
          {
            type: "vocab",
            title: "Bu dersin 10 yeni deyimi",
            intro: "Deyimler kelime kelime çevrilmez. Örneklerde A2 dil bilgisini de tekrar et!",
            items: [
              { tr: "gözü tutmak", kind: "deyim", en: "to take a fancy to (lit. one's eye holds it)", ex: "Vitrindeki ceketi gözüm tuttu, hemen denedim.", exEn: "I took a fancy to the jacket in the window and tried it on straight away." },
              { tr: "eli kulağında", kind: "deyim", en: "just around the corner, imminent (lit. its hand is at its ear)", ex: "Bayram eli kulağında, hediyeleri almayı unutma!", exEn: "The holiday is just around the corner, don't forget to buy the presents!" },
              { tr: "göz kulak olmak", kind: "deyim", en: "to keep an eye on (lit. to be eye and ear)", ex: "Ben markete gidip geleyim, sen çocuklara göz kulak ol.", exEn: "Let me pop to the shop, you keep an eye on the children." },
              { tr: "kafası karışmak", kind: "deyim", en: "to get confused (lit. one's head gets mixed up)", ex: "-sa ve -rsa'yı öğrenirken kafam çok karıştı.", exEn: "I got very confused while learning -sa and -rsa." },
              { tr: "içi rahat etmek", kind: "deyim", en: "to be relieved, to feel at ease (lit. one's inside is comfortable)", ex: "Kızım eve gelince içim rahat etti.", exEn: "I felt relieved when my daughter got home." },
              { tr: "yüreği ağzına gelmek", kind: "deyim", en: "to have one's heart in one's mouth", ex: "Balon birden yükselince yüreğim ağzıma geldi!", exEn: "When the balloon suddenly rose, my heart was in my mouth!" },
              { tr: "hava atmak", kind: "deyim", en: "to show off (lit. to throw air)", ex: "Yeni arabasıyla bütün mahalleye hava atıyor.", exEn: "He's showing off his new car to the whole neighbourhood." },
              { tr: "kulak asmamak", kind: "deyim", en: "to pay no attention to, to ignore (lit. not to hang an ear)", ex: "Doktora göre sigarayı bırakmalı ama o hiç kulak asmıyor.", exEn: "According to the doctor he should quit smoking, but he takes no notice." },
              { tr: "gözünü dört açmak", kind: "deyim", en: "to be very careful, to keep one's eyes peeled (lit. to open one's eyes fourfold)", ex: "Kalabalık yerlerde gözünü dört aç, çantana dikkat et!", exEn: "Keep your eyes peeled in crowded places, watch your bag!" },
              { tr: "elini çabuk tutmak", kind: "deyim", en: "to hurry up (lit. to hold one's hand quick)", ex: "Elini çabuk tut, yoksa vapuru kaçıracağız!", exEn: "Hurry up, otherwise we'll miss the ferry!" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Kafede kutlama",
            left: "tom",
            lines: [
              { who: "emre", tr: "Hoş geldiniz! Bugün çok mutlu görünüyorsunuz. Ne kutluyorsunuz?", en: "Welcome! You look very happy today. What are you celebrating?" },
              { who: "tom", tr: "A2 kursunu bitirdik! Altı ay boyunca her hafta ders yaptık.", en: "We finished the A2 course! We had lessons every week for six months." },
              { who: "emre", tr: "Tebrikler! O zaman çaylar benden. Ne içersiniz?", en: "Congratulations! Then the tea's on me. What will you have?" },
              { who: "marie", tr: "Ben bir Türk kahvesi alayım, az şekerli. Eğer tatlı varsa bir de baklava!", en: "I'll have a Turkish coffee, a little sugar. And if there's dessert, some baklava too!" },
              { who: "ayse", tr: "Tom, ilk derste ne dedin, hatırlıyor musun? “Ekler beni öldürecek!”", en: "Tom, do you remember what you said in the first lesson? “The suffixes will kill me!”" },
              { who: "tom", tr: "Ha ha, evet! Şart ve dilek kipini öğrenirken kafam çok karıştı. Ama artık berberde saçımı kestirebiliyorum, mağazada mont değiştirebiliyorum…", en: "Ha ha, yes! I got really confused learning the conditional and the wish mood. But now I can get my hair cut at the barber's and exchange a coat in a shop…" },
              { who: "marie", tr: "Ben de müşteri hizmetlerini arayıp şikâyet edebiliyorum. Bence en zor şey telefonda konuşmaktı.", en: "And I can call customer service and complain. I think the hardest thing was talking on the phone." },
              { who: "ayse", tr: "Sence şimdi B1'e hazır mısın?", en: "Do you think you're ready for B1 now?" },
              { who: "marie", tr: "Kesinlikle! B1'i dört gözle bekliyorum. Keşke yarın başlasa!", en: "Definitely! I'm really looking forward to B1. I wish it started tomorrow!" },
              { who: "tom", tr: "Ben önce biraz dinlensem iyi olur. Ama eli kulağında, biliyorum!", en: "I'd better rest a bit first. But it's just around the corner, I know!" },
              { who: "emre", tr: "Buyurun, çaylar ve baklavalar. Afiyet olsun! B1'de de başarılar!", en: "Here you are, teas and baklava. Enjoy! Good luck in B1 too!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Tom'un blogu – İstanbul'da bir yıl",
            intro: "Tom blogunda Türkiye'deki ilk yılını anlatıyor. Kaç farklı A2 yapısı bulabilirsin?",
            paragraphs: [
              { tr: "Bir yıldır İstanbul'da yaşıyorum. Türkiye'ye ilk gelince hiç Türkçe bilmiyordum. Havalimanından çıkınca bir taksiye bindim ama şoföre adresi bile söyleyemedim! Meğer ben yanlış adresi yazmışım.", en: "I've been living in Istanbul for a year. When I first came, I didn't know any Turkish. When I left the airport I got into a taxi, but I couldn't even tell the driver the address! It turns out I had written the wrong address." },
              { tr: "Şimdi her sabah erken kalkarım, simit alıp vapura binerim. Vapurdaki martılara simit atmayı çok seviyorum. Akşamları Türkçe ders yaptıktan sonra Ayşe ve Marie'yle buluşup kafeye gideriz.", en: "Now I get up early every morning, buy a simit and get on the ferry. I love throwing bits of simit to the seagulls on the ferry. In the evenings, after my Turkish lesson, I meet Ayşe and Marie and we go to a café." },
              { tr: "Bu yıl çok şey yaşadım: Fatma Nine'nin elini öpmek için Bursa'ya gittim, berberde kulak kıllarımı yaktırdım, ilk bayram harçlığımı aldım. Bence Türkiye'nin en güzel yanı insanları. Herkes çok sıcakkanlı ve misafirperver.", en: "I experienced a lot this year: I went to Bursa to kiss Fatma Nine's hand, I had the hair on my ears burnt at the barber's, I got my first bayram pocket money. I think the best thing about Turkey is its people. Everyone is very warm and hospitable." },
              { tr: "Keşke Türkçeyi daha önce öğrenmeye başlasaydım! Ama geç olsun, güç olmasın. Eğer siz de Türkçe öğrenmek istiyorsanız tavsiyem şu: Kitaplardan öğrenmek yerine insanlarla konuşun. Hata yaparsanız kimse gülmez, herkes yardım eder!", en: "I wish I'd started learning Turkish earlier! But better late than never. If you want to learn Turkish too, my advice is this: talk to people instead of learning from books. If you make mistakes nobody laughs, everyone helps!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Tom kaç yıldır İstanbul'da yaşıyor?", options: ["Bir yıldır", "İki yıldır", "Altı aydır"], answer: "Bir yıldır" },
              { q: "Taksiye binince ne oldu?", options: ["Adresi söyleyemedi.", "Taksiyi kaçırdı.", "Bavulunu unuttu."], answer: "Adresi söyleyemedi." },
              { q: "Tom'a göre Türkiye'nin en güzel yanı ne?", options: ["İnsanları", "Yemekleri", "Vapurları"], answer: "İnsanları" },
              { q: "Tom'un tavsiyesi ne?", options: ["Kitap yerine insanlarla konuşmak", "Sadece kitaptan öğrenmek", "Hiç hata yapmamak"], answer: "Kitap yerine insanlarla konuşmak" }
            ]
          },
          {
            type: "mcq",
            title: "Test 1: Görünüş, süre ve -ki",
            intro: "15–17. dersler: -lı, gibi, benzemek, -dır, -dan beri, -ki.",
            items: [
              { q: "Ali Bey uzun ___ ve gözlüklü.", options: ["boylu", "boyda", "boysuz"], answer: "boylu" },
              { q: "Kerem babasına çok ___.", options: ["benziyor", "benzer gibi", "benzeyen"], answer: "benziyor" },
              { q: "Bugün çok yorgun ___.", options: ["görünüyorsun", "görüyorsun", "gibisin mi"], answer: "görünüyorsun" },
              { q: "Üç yıl___ İstanbul'da yaşıyorum.", options: ["dır", "dan beri", "tır"], answer: "dır" },
              { q: "2022'___ beri bu şirkette çalışıyorum.", options: ["den", "dan", "ten"], answer: "den" },
              { q: "Oda___ klima çalışmıyor.", options: ["daki", "deki", "dan"], answer: "daki" },
              { q: "___ toplantı iptal oldu. (bugün)", options: ["Bugünkü", "Bugünki", "Bugündeki"], answer: "Bugünkü" },
              { q: "Benim telefonum eski, ___ daha yeni. (sen)", options: ["seninki", "senki", "sendeki"], answer: "seninki" }
            ]
          },
          {
            type: "mcq",
            title: "Test 2: Amaç ve şart",
            intro: "18–19. dersler: -mak için, -mayı / -maya, -rsa / -mazsa, varsa.",
            items: [
              { q: "Ninemi ziyaret ___ Bursa'ya gidiyorum.", options: ["etmek için", "etmeye", "ederse"], answer: "etmek için" },
              { q: "Geçen ay yüzmeye ___.", options: ["başladım", "sevdim", "unuttum"], answer: "başladım" },
              { q: "Çiçekleri sulamayı ___!", options: ["unutma", "başlama", "karar verme"], answer: "unutma" },
              { q: "Bu hediye ___ için.", options: ["senin", "sana", "sen"], answer: "senin" },
              { q: "Yarın hava güzel ___ pikniğe gideriz.", options: ["olursa", "olsa mı", "olunca mı"], answer: "olursa" },
              { q: "Beğen___ iade edebilirsiniz.", options: ["mezseniz", "mezsek", "mezsem"], answer: "mezseniz" },
              { q: "Fişiniz ___ değiştirebiliriz.", options: ["varsa", "vardı", "olsa"], answer: "varsa" },
              { q: "Nakit mi ödeyeceksiniz, ___ kartla mı?", options: ["yoksa", "varsa", "ise"], answer: "yoksa" }
            ]
          },
          {
            type: "mcq",
            title: "Test 3: -ip ve ettirgen",
            intro: "20–21. dersler.",
            items: [
              { q: "Fotoğrafı ___ torunuma gönderdim.", options: ["çekip", "çektip", "çekerip"], answer: "çekip" },
              { q: "Eve ___ yemek yaptım.", options: ["gidip", "gitip", "giderip"], answer: "gidip" },
              { q: "Kitabı ___ uyudum.", options: ["okuyup", "okup", "okuyıp"], answer: "okuyup" },
              { q: "Telefonu şarj ___ çıktım, şimdi şarjım yok!", options: ["etmeden", "edip", "etmeyip"], answer: "etmeden" },
              { q: "Saçımı kendim kesmedim, kuaförde ___.", options: ["kestirdim", "kestim", "kesildim"], answer: "kestirdim" },
              { q: "Arabamı ___. Şimdi tertemiz!", options: ["yıkattım", "yıkadırdım", "yıkatırdım"], answer: "yıkattım" },
              { q: "Bilgisayarımı teknisyene tamir ___.", options: ["ettirdim", "ettim", "etdirdim"], answer: "ettirdim" },
              { q: "Saçımı Nuri Usta'___ kestirdim.", options: ["ya", "yı", "da"], answer: "ya" }
            ]
          },
          {
            type: "mcq",
            title: "Test 4: Fikir, dilek ve öneri",
            intro: "22–23. dersler: bence, -a göre, -mak yerine, keşke, -sak mı, -san iyi olur.",
            items: [
              { q: "___ göre en büyük sorun trafik.", options: ["Bana", "Benim", "Ben"], answer: "Bana" },
              { q: "Doktor___ göre her gün yürümeliyim.", options: ["a", "un", "da"], answer: "a" },
              { q: "Araba kullanmak ___ bisiklete bin.", options: ["yerine", "için", "göre"], answer: "yerine" },
              { q: "– Bence çevre çok önemli. – Bence ___!", options: ["de", "da", "ki"], answer: "de" },
              { q: "Param yok. Keşke param ___!", options: ["olsa", "olursa", "olacak"], answer: "olsa" },
              { q: "Balon turunu kaçırdım. Keşke erken ___!", options: ["kalksaydım", "kalksam", "kalkarsam"], answer: "kalksaydım" },
              { q: "Bu akşam sinemaya ___ mı?", options: ["gitsek", "gidersek", "gittik"], answer: "gitsek" },
              { q: "Çok yorgunsun, biraz dinlensen ___.", options: ["iyi olur", "iyi olsa", "iyi oldu"], answer: "iyi olur" }
            ]
          },
          {
            type: "mcq",
            title: "Test 5: Kelimeler",
            intro: "15–23. derslerin kelimeleri.",
            items: [
              { q: "Hiç saçı yok:", options: ["kel", "kıvırcık", "sarışın"], answer: "kel" },
              { q: "Fikrini hiç değiştirmez:", options: ["inatçı", "utangaç", "konuşkan"], answer: "inatçı" },
              { q: "İnternet çalışmıyorsa kimi ararız?", options: ["Müşteri hizmetlerini", "Resepsiyonu", "Kuaförü"], answer: "Müşteri hizmetlerini" },
              { q: "Otelde soğuk bir gece. Ne isteriz?", options: ["battaniye", "musluk", "klima"], answer: "battaniye" },
              { q: "Bayramda büyükler çocuklara bunu verir:", options: ["harçlık", "indirim", "nakit"], answer: "harçlık" },
              { q: "Mağazada kıyafeti burada deneriz:", options: ["deneme kabini", "kasa", "resepsiyon"], answer: "deneme kabini" },
              { q: "Ekran hareket etmiyor, telefon ___.", options: ["dondu", "yüklendi", "güncellendi"], answer: "dondu" },
              { q: "Pantolonu kısaltmak için kime gideriz?", options: ["terziye", "berbere", "kuaföre"], answer: "terziye" },
              { q: "Metro, otobüs, vapur:", options: ["toplu taşıma", "geri dönüşüm", "iklim"], answer: "toplu taşıma" },
              { q: "Mektubu göndermek için zarfa ___ yapıştırırız.", options: ["pul", "etiket", "kartpostal"], answer: "pul" }
            ]
          },
          {
            type: "mcq",
            title: "Test 6: Ne dersin?",
            intro: "Duruma uygun cümleyi seç.",
            items: [
              { q: "Telefonun çaldı, açıyorsun.", options: ["Efendim?", "Buyurun, oturun.", "Hoş bulduk!"], answer: "Efendim?" },
              { q: "Bayram sabahı ninenin evine gittin.", options: ["Bayramın mübarek olsun, elini öpeyim.", "Geçmiş olsun!", "Kolay gelsin!"], answer: "Bayramın mübarek olsun, elini öpeyim." },
              { q: "Berber saçını kesti ve işini bitirdi. Berber ne der?", options: ["Sıhhatler olsun!", "Afiyet olsun!", "Güle güle!"], answer: "Sıhhatler olsun!" },
              { q: "Satıcı sana yeni gömleğini verdi. Ne der?", options: ["Güle güle giyin!", "Ellerinize sağlık!", "Hayırlı olsun!"], answer: "Güle güle giyin!" },
              { q: "Otel odanda havlular kirli. Resepsiyona ne dersin?", options: ["Kusura bakmayın, havlular kirli.", "Havlular çok güzel olmuş!", "Sıhhatler olsun!"], answer: "Kusura bakmayın, havlular kirli." },
              { q: "Arkadaşın bir fikir söyledi ve sen aynı fikirdesin.", options: ["Sana katılıyorum.", "Bence öyle değil.", "Emin değilim."], answer: "Sana katılıyorum." },
              { q: "Resmî bir e-postanın sonunda ne yazarsın?", options: ["Saygılarımla", "Öpüyorum", "Görüşürüz!"], answer: "Saygılarımla" },
              { q: "Arkadaşın çok yavaş hazırlanıyor ve geç kalacaksınız.", options: ["Elini çabuk tut!", "Göz kulak ol!", "Hava atma!"], answer: "Elini çabuk tut!" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: A2 ile kendini anlat",
            intro: "Uzun cevaplar ver ve her cevapta bu derste tekrar ettiğimiz yapılardan birini kullan. Öğretmenin seni dinleyip sorular soracak.",
            items: [
              { q: "En iyi arkadaşını anlat: Nasıl görünüyor, nasıl biri? (-lı, benzemek)", sample: "En iyi arkadaşım uzun boylu, kıvırcık saçlı. Çok konuşkan ve sabırlı biri.", en: "Describe your best friend: what do they look like, what are they like?" },
              { q: "Ne zamandır Türkçe öğreniyorsun? Neden? (-dır, -mak için)", sample: "Bir yıldır öğreniyorum. Türkiye'de çalışmak için öğreniyorum.", en: "How long have you been learning Turkish? Why?" },
              { q: "Evindeki en sevdiğin eşya ne? (-ki)", sample: "Salondaki büyük pencereyi çok seviyorum.", en: "What's your favourite thing in your home?" },
              { q: "Yarın hava güzel olursa ne yaparsın? Kötü olursa? (-rsa)", sample: "Güzel olursa sahilde yürürüm. Kötü olursa evde film izlerim.", en: "What will you do tomorrow if the weather is nice? If it's bad?" },
              { q: "Dün neler yaptın? İki eylemi -ip ile birleştir.", sample: "Dün sabah kalkıp koşuya gittim. Sonra eve gelip duş aldım.", en: "What did you do yesterday? Join two actions with -ip." },
              { q: "Hangi işleri kendin yaparsın, hangilerini yaptırırsın? (ettirgen)", sample: "Yemeği kendim yaparım ama arabamı yıkatırım.", en: "Which jobs do you do yourself and which do you have done?" },
              { q: "Senin şehrinde en büyük çevre sorunu ne? Ne yapmalıyız? (bence, -mak yerine)", sample: "Bence trafik. Araba kullanmak yerine toplu taşımaya binmeliyiz.", en: "What's the biggest environmental problem in your city? What should we do?" },
              { q: "Üç dileğin var. Ne istersin? (keşke + -sa)", sample: "Keşke bütün dilleri konuşabilsem, keşke dünyayı gezsem…", en: "You have three wishes. What would you wish for?" },
              { q: "Bu deyimlerden ikisini kullanarak bir şey anlat: kafası karışmak, yüreği ağzına gelmek, gözü tutmak.", sample: "Geçen hafta bir elbise gözümü tuttu ama fiyatını görünce yüreğim ağzıma geldi!", en: "Tell a story using two of these idioms." },
              { q: "A2'de en çok hangi dersi sevdin? Neden? Şimdi Türkçeyle neler yapabiliyorsun?", sample: "En çok bayram dersini sevdim. Artık mağazada değişim yapabiliyorum ve telefonda konuşabiliyorum.", en: "Which A2 lesson did you like most? Why? What can you do in Turkish now?" }
            ]
          },
          {
            type: "note",
            title: "Tebrikler, A2'yi bitirdin! 🎉",
            text: "Artık geçmişini, planlarını ve alışkanlıklarını anlatabiliyorsun. Kişileri tarif edebiliyor, telefonda konuşabiliyor, otelde ve mağazada sorunlarını çözebiliyorsun. Fikrini söyleyip tartışabiliyor, dilek ve önerilerini ifade edebiliyor, samimi ve resmî yazılar yazabiliyorsun.<br>A2'de <b>240 yeni kelime ve deyim</b> öğrendin. Şimdi <b>B1</b>'e hazırsın. Elini çabuk tut, B1 eli kulağında!"
          }
        ]
      }
    ]
  };
})();
