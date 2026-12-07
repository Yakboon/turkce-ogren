/* B1 – Orta seviye dersleri */
window.COURSE = window.COURSE || {};

(function () {
  window.COURSE.b1 = {
    lessons: [
      /* ---------------- 1. Ders: Sıfat-fiil -an / -en ---------------- */
      {
        title: "Hayatımı Değiştiren Kitap",
        summary: "Sıfat-fiil -an / -en · okuyan, gelen, olan · Kitaplar ve okumak",
        intro: "Tom artık Türkçe kitap okumak istiyor. Marie onu İstanbul'un eski sahaflarından birine, Nihat Bey'in dükkânına götürüyor. B1'in ilk dersinde Türkçenin en önemli yapılarından birini öğreneceğiz: <b>sıfat-fiil</b>. İngilizcede “the man <i>who reads</i>” deriz. Türkçede tek bir ek yeter: <b>kitap okuyan adam</b>.",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "nihat",
            leftText: "Türkçe öğrenen biri için…",
            rightText: "Bu romanı al!",
            caption: "Tom ve Marie, Nihat Bey'in sahaf dükkânında.",
            setting: "bookshop"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Kitap ve okuma kelimeleri. Örneklerde <b>-an / -en</b> ile biten sıfat-fiilleri bul.",
            items: [
              { tr: "roman", kind: "isim", en: "novel", ex: "Bu romanı okuyan herkes sonunda ağlıyor.", exEn: "Everyone who reads this novel cries at the end." },
              { tr: "öykü", kind: "isim", en: "short story", ex: "Sait Faik, İstanbul'u anlatan öyküleriyle ünlü bir yazar.", exEn: "Sait Faik is a writer famous for his stories about Istanbul." },
              { tr: "şiir", kind: "isim", en: "poem; poetry", ex: "Nazım Hikmet'in şiirlerini çok seviyorum.", exEn: "I love Nazım Hikmet's poems." },
              { tr: "yazar", kind: "isim", en: "writer, author", ex: "Orhan Pamuk, Nobel ödülü kazanan ilk Türk yazar.", exEn: "Orhan Pamuk is the first Turkish writer to win the Nobel Prize." },
              { tr: "okur", kind: "isim", en: "reader", ex: "Bu kitabın dünyada milyonlarca okuru var.", exEn: "This book has millions of readers around the world." },
              { tr: "sahaf", kind: "isim", en: "second-hand bookseller / bookshop", ex: "Beyazıt'ta eski kitap satan onlarca sahaf var.", exEn: "There are dozens of second-hand booksellers selling old books in Beyazıt." },
              { tr: "eser", kind: "isim", en: "work (of art or literature)", ex: "Müzede ünlü ressamların eserlerini gördük.", exEn: "We saw works by famous painters at the museum." },
              { tr: "kahraman", kind: "isim", en: "hero; main character", ex: "Romanın kahramanı, köyden İstanbul'a gelen genç bir adam.", exEn: "The novel's main character is a young man who comes to Istanbul from a village." },
              { tr: "ödünç almak", kind: "fiil", en: "to borrow (ödünç vermek = to lend)", ex: "Kütüphaneden üç kitap ödünç aldım.", exEn: "I borrowed three books from the library." },
              { tr: "etkilemek", kind: "fiil", en: "to affect, to impress", ex: "Beni en çok etkileyen film bu.", exEn: "This is the film that has affected me most." },
              { tr: "çevirmek", kind: "fiil", en: "to translate; to turn", ex: "Bu romanı İngilizceye çeviren kişi çok başarılı.", exEn: "The person who translated this novel into English is very skilled." },
              { tr: "sürükleyici", kind: "sıfat", en: "gripping, page-turning", ex: "Çok sürükleyici bir roman, bir gecede bitirdim.", exEn: "It's a really gripping novel, I finished it in one night." }
            ]
          },
          {
            type: "table",
            title: "Sıfat-fiil nedir?",
            intro: "Bir cümleyi alıp bir ismin <b>önüne</b> koyarız. Böylece o isim hakkında bilgi veririz. Bunun için fiil köküne <b>-an / -en</b> ekleriz. İngilizcedeki <i>who / which / that</i> gibi bir kelimeye gerek yok!",
            head: ["Cümle", "Sıfat-fiil + isim", "İngilizce"],
            rows: [
              ["Adam kitap okuyor.", "kitap oku<b>yan</b> adam", "the man who is reading a book"],
              ["Kitap hayatımı değiştirdi.", "hayatımı değiştir<b>en</b> kitap", "the book that changed my life"],
              ["Kız Paris'te yaşıyor.", "Paris'te yaşa<b>yan</b> kız", "the girl who lives in Paris"],
              ["Otobüs Kadıköy'e gidiyor.", "Kadıköy'e gid<b>en</b> otobüs", "the bus that goes to Kadıköy"],
              ["Yazar Nobel ödülü kazandı.", "Nobel ödülü kazan<b>an</b> yazar", "the writer who won the Nobel Prize"],
              ["Öğrenciler Türkçe öğreniyor.", "Türkçe öğren<b>en</b> öğrenciler", "students who are learning Turkish"]
            ]
          },
          {
            type: "note",
            title: "Dikkat: Sıra İngilizcenin tersi!",
            text: "İngilizce: the man <b>who reads</b> → önce isim, sonra açıklama.<br>Türkçe: <b>okuyan</b> adam → önce açıklama, sonra isim.<br>Açıklama çok uzun olabilir ama her zaman ismin önünde durur:<br><b>Her sabah vapurda gazete okuyan</b> yaşlı adam = the old man <i>who reads the paper on the ferry every morning</i>."
          },
          {
            type: "table",
            title: "Ek nasıl seçilir?",
            head: ["Kural", "Ek", "Örnekler"],
            rows: [
              ["Son ünlü a, ı, o, u", "<b>-an</b>", "yaz → yaz<b>an</b> · çalış → çalış<b>an</b> · otur → otur<b>an</b> · kazan → kazan<b>an</b>"],
              ["Son ünlü e, i, ö, ü", "<b>-en</b>", "gel → gel<b>en</b> · bil → bil<b>en</b> · gör → gör<b>en</b> · öğren → öğren<b>en</b>"],
              ["Ünlüyle biten fiiller", "<b>-yan / -yen</b>", "oku → oku<b>yan</b> · bekle → bekle<b>yen</b> · uyu → uyu<b>yan</b> · ye → <b>yiyen</b> · de → <b>diyen</b>"],
              ["t → d", "", "git → gi<b>den</b> · et → e<b>den</b> · seyret → seyre<b>den</b>"]
            ]
          },
          {
            type: "table",
            title: "Zaman ve olumsuz",
            intro: "<b>-an</b>'ın kendi zamanı yok: şimdi, geçmiş ya da her zaman olabilir. Zamanı cümleden anlarız. Olumsuz: <b>-mayan / -meyen</b>.",
            head: ["Örnek", "İngilizce"],
            rows: [
              ["<b>Şimdi gelen</b> otobüs Kadıköy'e gidiyor.", "The bus that is coming now…"],
              ["<b>Dün gelen</b> mektubu okudun mu?", "Did you read the letter that came yesterday?"],
              ["<b>Her gün gelen</b> postacı çok güler yüzlü.", "The postman who comes every day…"],
              ["Hiç kitap <b>okumayan</b> bir çocuk", "a child who never reads books"],
              ["Türkçe <b>bilmeyen</b> turistler", "tourists who don't speak Turkish"],
              ["Gelecek için: <b>-acak</b> → yarın <b>gelecek</b> misafirler (2. derste!)", "the guests who will come tomorrow"]
            ]
          },
          {
            type: "table",
            title: "Tek başına: okuyanlar, bilen var mı?",
            intro: "Bazen ismi söylemeyiz. O zaman sıfat-fiil <b>isim gibi</b> çalışır: çoğul eki ve hâl eki alabilir.",
            head: ["Örnek", "İngilizce"],
            rows: [
              ["Bu kelimeyi <b>bilen</b> var mı?", "Does anyone know this word?"],
              ["Kapı çalıyor. <b>Gelen</b> kim?", "Someone's at the door. Who is it?"],
              ["Bu kitabı <b>okuyanlar</b> çok beğeniyor.", "Those who read this book love it."],
              ["Yarışmayı <b>kazanana</b> bir kitap hediye!", "A book as a prize for the winner!"],
              ["Geç <b>gelenleri</b> bekleyemeyiz.", "We can't wait for those who are late."],
              ["Herkes <b>gülene</b> bakıyordu.", "Everyone was looking at the one who was laughing."]
            ]
          },
          {
            type: "table",
            title: "olan / olmayan: isim ve sıfatlarla",
            intro: "Fiil yoksa <b>olmak</b> fiilini kullanırız: <b>olan</b>. <b>var / yok</b> yerine de <b>olan / olmayan</b> deriz.",
            head: ["Örnek", "İngilizce"],
            rows: [
              ["<b>Kırmızı olan</b> kitap benim.", "The red book (the one that is red) is mine."],
              ["Çocuğu <b>olan</b> aileler", "families who have children"],
              ["Arabası <b>olmayan</b> öğrenciler", "students who don't have a car"],
              ["İstanbul'da <b>olan</b> arkadaşlarım", "my friends who are in Istanbul"],
              ["– Hangisi? – Masada <b>olan</b>. (= Masadaki)", "– Which one? – The one on the table."]
            ]
          },
          {
            type: "phrases",
            title: "Hangi…? sorusuna cevap",
            ask: "tom",
            answer: "nihat",
            items: [
              { label: "Kitap", q: "Hangi kitabı tavsiye edersiniz?", a: "Bu yıl en çok satan romanı.", en: "Which book do you recommend? – The novel that's selling best this year." },
              { label: "Yazar", q: "Bu yazar kim?", a: "İstanbul'u anlatan kitaplarıyla ünlü bir yazar.", en: "Who is this writer? – A writer famous for his books about Istanbul." },
              { label: "Kişi", q: "Köşede oturan beyefendi kim?", a: "Kırk yıldır buraya gelen bir müşterim.", en: "Who's the gentleman sitting in the corner? – A customer who has been coming here for forty years." },
              { label: "Otobüs", q: "Hangi otobüs Beyazıt'a gidiyor?", a: "Şu duraktan kalkan otobüslerin hepsi.", en: "Which bus goes to Beyazıt? – All the buses that leave from that stop." },
              { label: "Kelime", q: "“Sürükleyici” kelimesini bilen var mı?", a: "Ben biliyorum: çok heyecanlı ve ilginç demek.", en: "Does anyone know the word “sürükleyici”? – I do: it means very exciting and interesting." }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Sahafta",
            left: "nihat",
            lines: [
              { who: "nihat", tr: "Hoş geldiniz gençler! Buyurun, rahatça bakın. Bir kitap mı arıyorsunuz?", en: "Welcome, young people! Come in, take your time. Are you looking for a book?" },
              { who: "marie", tr: "Merhaba Nihat Bey! Arkadaşım Tom Türkçe öğreniyor. Türkçe öğrenen biri için iyi bir kitap arıyoruz.", en: "Hello, Nihat Bey! My friend Tom is learning Turkish. We're looking for a good book for someone who's learning Turkish." },
              { who: "nihat", tr: "Ne güzel! Türkçe okuyan yabancıları çok severim. Kaç yıldır öğreniyorsun evladım?", en: "How lovely! I love foreigners who read in Turkish. How many years have you been learning, son?" },
              { who: "tom", tr: "İki yıldır öğreniyorum. A2'yi bitirdim, şimdi B1'deyim. Ama çok zor olmayan bir kitap istiyorum.", en: "I've been learning for two years. I finished A2, now I'm at B1. But I'd like a book that isn't too difficult." },
              { who: "nihat", tr: "Anladım. O zaman öykülerle başla. Bak, bunlar Sait Faik'in öyküleri. İstanbul'da yaşayan sıradan insanları anlatıyor: balıkçıları, garsonları, çocukları…", en: "I see. Then start with short stories. Look, these are Sait Faik's stories. They're about ordinary people who live in Istanbul: fishermen, waiters, children…" },
              { who: "tom", tr: "Öyküler kısa mı?", en: "Are the stories short?" },
              { who: "nihat", tr: "Kısa ve çok sürükleyici. Her gece bir öykü okuyan biri, kitabı bir ayda bitirir.", en: "Short and very gripping. Someone who reads one story a night finishes the book in a month." },
              { who: "marie", tr: "Ben de bir roman istiyorum. Bu aralar çok satan bir şey var mı?", en: "I'd like a novel. Is there something that's selling well at the moment?" },
              { who: "nihat", tr: "Tabii! Şu rafta duran mavi kitaba bak. Kahramanı, Anadolu'dan İstanbul'a gelen genç bir kadın. Okuyan herkes çok beğeniyor.", en: "Of course! Look at the blue book on that shelf. Its main character is a young woman who comes to Istanbul from Anatolia. Everyone who reads it loves it." },
              { who: "marie", tr: "Yazarı kim?", en: "Who's the author?" },
              { who: "nihat", tr: "Genç bir yazar, bu onun ilk romanı. Ama beni en çok etkileyen yazar hâlâ Orhan Pamuk. Nobel ödülü kazanan ilk Türk yazar.", en: "A young writer, it's her first novel. But the writer who has impressed me most is still Orhan Pamuk. The first Turkish writer to win the Nobel Prize." },
              { who: "tom", tr: "Onun kitaplarını İngilizce okudum. İstanbul'u anlatan kitabını çok sevdim.", en: "I've read his books in English. I loved his book about Istanbul." },
              { who: "nihat", tr: "O zaman bir gün onu Türkçe oku! Çeviri güzel ama bir eseri kendi dilinde okumak başka bir şey.", en: "Then read it in Turkish one day! Translations are nice, but reading a work in its own language is something else." },
              { who: "tom", tr: "Haklısınız. Peki, bu kitaplar kaç lira?", en: "You're right. So how much are these books?" },
              { who: "nihat", tr: "Öyküler yüz elli, roman iki yüz lira. Ama Türkçe öğrenen öğrencilere indirim yapıyorum!", en: "The stories are a hundred and fifty, the novel two hundred lira. But I give a discount to students who are learning Turkish!" },
              { who: "marie", tr: "Çok naziksiniz! Şu köşede oturan beyefendi de kitap mı alıyor?", en: "That's very kind! Is the gentleman sitting in the corner buying a book too?" },
              { who: "nihat", tr: "Yok, o kırk yıldır her cumartesi gelen bir müşterim. Kitap almıyor, burada okuyor. Çayımı içen herkes buranın misafiri!", en: "No, he's a customer who has come every Saturday for forty years. He doesn't buy books, he reads here. Everyone who drinks my tea is a guest here!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Hayatımı değiştiren kitap",
            intro: "Bir dergi, okurlarından “Hayatımı değiştiren kitap” konulu yazılar istedi. Ayşe de bir yazı gönderdi. Bütün <b>-an / -en</b>'leri bul!",
            paragraphs: [
              { tr: "On iki yaşındaydım. Dedem bir gün eve küçük, eski bir kitapla geldi: <i>Küçük Prens</i>. “Bu kitabı okuyan herkes biraz değişir” dedi. Ona inanmadım, çünkü kitap çok inceydi ve resimliydi. Bence resimli kitaplar küçük çocuklar içindi.", en: "I was twelve. One day my grandfather came home with a small, old book: The Little Prince. “Everyone who reads this book changes a little,” he said. I didn't believe him, because the book was very thin and had pictures. I thought picture books were for little children." },
              { tr: "Ama o gece kitabı bir oturuşta bitirdim. Kitabın kahramanı, küçük gezegeninden ayrılıp başka gezegenleri gezen bir çocuk. Yolculuğunda tuhaf insanlarla tanışıyor: sadece emir veren bir kral, yıldızları sayan bir iş insanı, hep kendini düşünen bir adam…", en: "But that night I finished the book in one sitting. Its main character is a boy who leaves his little planet and travels to other planets. On his journey he meets strange people: a king who only gives orders, a businessman who counts the stars, a man who always thinks about himself…" },
              { tr: "Sonra bir tilkiyle tanışıyor. Tilki ona çok önemli bir şey öğretiyor: En önemli şeyleri gözle değil, kalple görürüz. O gece bu cümleyi defterime yazdım ve yatağımda uzun süre düşündüm.", en: "Then he meets a fox. The fox teaches him something very important: we see the most important things not with our eyes but with our heart. That night I wrote this sentence in my notebook and lay in bed thinking about it for a long time." },
              { tr: "Şimdi yirmi sekiz yaşındayım ve evimde kitap olmayan bir oda yok. Her yıl doğum günümde <i>Küçük Prens</i>'i yeniden okurum ve her seferinde farklı bir şey görürüm. Sizce bir kitap bir insanın hayatını değiştirebilir mi? Bence evet, ama sadece o kitabı doğru zamanda okuyan biri için.", en: "Now I'm twenty-eight and there's no room in my home without books. Every year on my birthday I read The Little Prince again, and every time I see something different. Do you think a book can change a person's life? I think so, but only for someone who reads it at the right time." }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Ayşe'ye kitabı kim verdi?", options: ["Dedesi", "Annesi", "Öğretmeni"], answer: "Dedesi" },
              { q: "Ayşe başta kitap hakkında ne düşündü?", options: ["Küçük çocuklar için bir kitap.", "Çok uzun ve zor bir kitap.", "İngilizce bir kitap."], answer: "Küçük çocuklar için bir kitap." },
              { q: "Yıldızları sayan kim?", options: ["Bir iş insanı", "Bir kral", "Bir tilki"], answer: "Bir iş insanı" },
              { q: "Ayşe'ye göre bir kitap kimin hayatını değiştirebilir?", options: ["Onu doğru zamanda okuyan birinin", "Bütün çocukların", "Hiç kimsenin"], answer: "Onu doğru zamanda okuyan birinin" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Hangi ek?",
            intro: "Son ünlüye bak. Fiil ünlüyle bitiyorsa -y- unutma!",
            items: [
              { word: "yaz", options: ["-an", "-en", "-yan"], answer: "-an" },
              { word: "gel", options: ["-an", "-en", "-yen"], answer: "-en" },
              { word: "oku", options: ["-an", "-yan", "-yen"], answer: "-yan" },
              { word: "bekle", options: ["-en", "-yan", "-yen"], answer: "-yen" },
              { word: "otur", options: ["-an", "-en", "-un"], answer: "-an" },
              { word: "gör", options: ["-an", "-en", "-ün"], answer: "-en" },
              { word: "kazan", options: ["-an", "-en", "-yan"], answer: "-an" },
              { word: "öğren", options: ["-an", "-en", "-yen"], answer: "-en" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: İki cümleyi birleştir",
            intro: "Doğru sıfat-fiili seç.",
            items: [
              { q: "Adam kitap okuyor. Adam benim dedem. → Kitap ___ adam benim dedem.", options: ["okuyan", "okuyor", "okuyen"], answer: "okuyan" },
              { q: "Otobüs Kadıköy'e gidiyor. → Kadıköy'e ___ otobüs kaçta kalkıyor?", options: ["giden", "gitan", "gidiyor"], answer: "giden" },
              { q: "Kız Paris'te yaşıyor. → Paris'te ___ kız benim kuzenim.", options: ["yaşayan", "yaşıyan", "yaşayen"], answer: "yaşayan" },
              { q: "Yazar ödül kazandı. → Ödül ___ yazar bugün imza günü yapıyor.", options: ["kazanan", "kazanen", "kazandı"], answer: "kazanan" },
              { q: "Bazı çocuklar kitap okumuyor. → Kitap ___ çocuklar daha az kelime biliyor.", options: ["okumayan", "okumayen", "okumuyor"], answer: "okumayan" },
              { q: "– Hangi adam? – Köşede ___ adam.", options: ["oturan", "oturen", "oturuyor"], answer: "oturan" },
              { q: "Bu kelimeyi ___ var mı?", options: ["bilen", "bilir", "bilmek"], answer: "bilen" },
              { q: "___ kitap benim, mavi olan senin.", options: ["Kırmızı olan", "Kırmızı olen", "Kırmızıyan"], answer: "Kırmızı olan" },
              { q: "Arabası ___ öğrenciler otobüsle geliyor.", options: ["olmayan", "yok olan", "olmayen"], answer: "olmayan" },
              { q: "Bu kitabı ___ çok beğeniyor.", options: ["okuyanlar", "okuyanı", "okuyorlar"], answer: "okuyanlar" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Kısa bir hikâye: ___", options: ["öykü", "roman", "şiir"], answer: "öykü" },
              { q: "Kitabı yazan kişi: ___", options: ["yazar", "okur", "sahaf"], answer: "yazar" },
              { q: "Kitabı okuyan kişi: ___", options: ["okur", "yazar", "kahraman"], answer: "okur" },
              { q: "Eski kitap satan kişi ya da dükkân: ___", options: ["sahaf", "kahraman", "eser"], answer: "sahaf" },
              { q: "Bir romandaki en önemli kişi: ___", options: ["kahraman", "okur", "sahaf"], answer: "kahraman" },
              { q: "Kitabı geri vereceğim. Kütüphaneden ___.", options: ["ödünç aldım", "çevirdim", "etkiledim"], answer: "ödünç aldım" },
              { q: "Çok heyecanlı, elinden bırakamıyorsun: ___ bir kitap.", options: ["sürükleyici", "sıkıcı", "eski"], answer: "sürükleyici" },
              { q: "Bu kitabı İngilizceye ___ kişi kim?", options: ["çeviren", "etkileyen", "okuyan"], answer: "çeviren" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Sen ve kitaplar",
            intro: "Her cevapta en az bir sıfat-fiil kullan. Öğretmenin “Hangi…?” diye sorarsa sıfat-fiille cevap ver!",
            items: [
              { q: "Seni en çok etkileyen kitap ya da film hangisi?", sample: "Beni en çok etkileyen kitap, savaşı bir çocuğun gözünden anlatan bir roman.", en: "Which book or film has affected you most?" },
              { q: "En sevdiğin yazar kim? Nasıl kitaplar yazıyor?", sample: "En sevdiğim yazar, polisiye romanlar yazan bir İngiliz kadın.", en: "Who's your favourite writer? What kind of books does he or she write?" },
              { q: "Ailende ya da arkadaşlarında çok kitap okuyan biri var mı?", sample: "Evet, kız kardeşim her hafta iki kitap okuyan biri.", en: "Is there someone in your family or among your friends who reads a lot?" },
              { q: "Kitapları satın mı alırsın, ödünç mü alırsın?", sample: "Genellikle kütüphaneden ödünç alırım ama çok güzel kitapları satın alırım.", en: "Do you buy books or borrow them?" },
              { q: "Sınıfı ya da çevreni anlat: Kim ne yapıyor?", sample: "Pencerenin yanında oturan kişi öğretmenim. Kahve içen kişi benim.", en: "Describe the room or your surroundings: who's doing what?" },
              { q: "Hiç Türkçe bir şey okudun mu? Ne okudun?", sample: "Evet, çocuklar için kısa masallar okudum.", en: "Have you ever read something in Turkish? What did you read?" },
              { q: "Sürükleyici bir kitabın özellikleri neler?", sample: "Bence merak uyandıran bir başlangıcı ve ilginç bir kahramanı olan kitap sürükleyicidir.", en: "What makes a book gripping?" },
              { q: "Şehrinde kitap seven biri nereye gitmeli?", sample: "Eski kitap satan sahaflara ve sessiz kafeleri olan kütüphaneye gitmeli.", en: "Where should someone who loves books go in your city?" },
              { q: "Hiç kitap okumayan insanlar hakkında ne düşünüyorsun?", sample: "Bence kitap okumayan insanlar çok şey kaçırıyor.", en: "What do you think about people who never read?" },
              { q: "Oyun: Bir kişiyi ya da eşyayı sıfat-fiillerle tarif et, öğretmenin bulsun!", sample: "Sabahları beni uyandıran, cebimde duran ve sürekli bildirim gönderen şey… Telefonum!", en: "Game: describe a person or thing with participles and let your teacher guess!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "B1'de her dersin sonunda kısa bir yazı yazacağız. Yazını buraya yaz. Bu tarayıcıda saklanır, sonra öğretmeninle birlikte kontrol edin.",
            items: [
              {
                task: "1. Seni çok etkileyen bir kitabı, filmi ya da kişiyi anlat. En az beş sıfat-fiil kullan.",
                en: "Write about a book, film or person that has affected you a lot. Use at least five participles.",
                words: ["etkilemek", "kahraman", "sürükleyici", "bence", "-an / -en"],
                min: 80,
                sample: "Beni en çok etkileyen film, küçük bir köyde yaşayan yaşlı bir adamı anlatan bir film. Kahramanı, karısını kaybeden ve yalnız yaşayan bir öğretmen. Bir gün köye şehirden gelen küçük bir kız geliyor ve ikisi arkadaş oluyor. Filmi izleyen herkes sonunda ağlıyor, ben de ağladım! Filmde çok güzel bir sahne var: Kız ve yaşlı adam sabah erkenden göle gidip birlikte balık tutuyor. Hiç konuşmuyorlar ama birbirlerini çok iyi anlıyorlar. Bence bu filmi yalnız yaşayan insanları anlamak isteyen herkes izlemeli. Çok sürükleyici ve hiç sıkıcı olmayan bir film. Bu filmden sonra yalnız yaşayan komşumu daha sık ziyaret etmeye başladım."
              },
              {
                task: "2. Bir arkadaşına kitap tavsiye eden kısa bir mesaj yaz.",
                en: "Write a short message to a friend recommending a book.",
                words: ["roman", "yazar", "okuyan herkes", "ödünç vermek"],
                min: 40,
                sample: "Selam Can! Geçen hafta çok güzel bir roman okudum. Yazarı, İzmir'de yaşayan genç bir kadın. Kitap, denizi çok seven bir balıkçının hikâyesini anlatıyor. Okuyan herkes çok beğeniyor, ben de bir haftada bitirdim. Çok sürükleyici! Hafta sonu buluşursak sana ödünç verebilirim. Okuduktan sonra bana fikrini söyle!"
              }
            ]
          }
        ]
      },
      /* ---------------- 2. Ders: Sıfat-fiil -dık / -acak + iyelik ---------------- */
      {
        title: "Taksiye Unuttuğum Çanta",
        summary: "Sıfat-fiil -dık / -acak + iyelik · okuduğum, gideceğim · Kayıp eşya",
        intro: "Marie dün akşam bindiği taksiye sırt çantasını unuttu! Bugün kayıp eşya bürosunda. Çantasını anlatmak için bu dersin yapısına ihtiyacı var: <b>Dün bindiğim taksi… Çantada okuduğum kitap ve yarın teslim edeceğim ödev vardı.</b> 1. derste <b>okuyan</b> (who reads) öğrendik. Şimdi <b>okuduğum</b> (that I read) ve <b>okuyacağım</b> (that I will read) zamanı!",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "gul",
            leftText: "Unuttuğum çanta mavi!",
            rightText: "Tarif eder misiniz?",
            caption: "Marie kayıp eşya bürosunda. Görevli Gül Hanım ona yardım ediyor.",
            setting: "lostoffice"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Kayıp eşya kelimeleri. Örneklerde <b>-dık / -acak</b> sıfat-fiillerini bul.",
            items: [
              { tr: "kayıp eşya", kind: "isim", en: "lost property", ex: "Metroda unuttuğum şemsiyeyi kayıp eşya bürosunda buldum.", exEn: "I found the umbrella I'd left on the metro at the lost property office." },
              { tr: "sırt çantası", kind: "isim", en: "backpack", ex: "Her gün taşıdığım sırt çantası çok ağır.", exEn: "The backpack I carry every day is very heavy." },
              { tr: "anahtarlık", kind: "isim", en: "keyring", ex: "Anahtarlarımı, annemin hediye ettiği anahtarlıktan tanıyabilirsin.", exEn: "You can recognise my keys by the keyring my mother gave me." },
              { tr: "deri", kind: "isim", en: "leather; skin", ex: "Babamın taşıdığı cüzdan kahverengi deriden.", exEn: "The wallet my father carries is made of brown leather." },
              { tr: "fermuar", kind: "isim", en: "zip, zipper", ex: "Çantanın fermuarı bozuk, her şey düşüyor!", exEn: "The bag's zip is broken, everything keeps falling out!" },
              { tr: "kılıf", kind: "isim", en: "case, cover", ex: "Telefonumun kılıfı kırmızı, üstünde bir kedi resmi var.", exEn: "My phone case is red, with a picture of a cat on it." },
              { tr: "değerli", kind: "sıfat", en: "valuable; precious", ex: "Çantada değerli bir şey yok ama içindeki defter benim için çok önemli.", exEn: "There's nothing valuable in the bag, but the notebook in it is very important to me." },
              { tr: "düşürmek", kind: "fiil", en: "to drop", ex: "Otobüsten inerken cüzdanımı düşürmüşüm.", exEn: "It seems I dropped my wallet getting off the bus." },
              { tr: "fark etmek", kind: "fiil", en: "to notice, to realise", ex: "Eve gelince fark ettim: Çantam yok!", exEn: "When I got home I realised: my bag was gone!" },
              { tr: "teslim etmek", kind: "fiil", en: "to hand in, to hand over", ex: "Bulduğum cüzdanı hemen polise teslim ettim.", exEn: "I handed the wallet I found to the police right away." },
              { tr: "unutkan", kind: "sıfat", en: "forgetful", ex: "Çok unutkan biriyim, aldığım şemsiyeleri hep bir yerde unutuyorum.", exEn: "I'm very forgetful; I always leave the umbrellas I buy somewhere." },
              { tr: "ödül", kind: "isim", en: "reward; prize", ex: "Kaybettiğim kediyi bulana ödül vereceğim!", exEn: "I'll give a reward to whoever finds the cat I lost!" }
            ]
          },
          {
            type: "table",
            title: "-an mı, -dık mı?",
            intro: "1. derste <b>-an</b> öğrendik: İsim, işi <b>yapan</b> kişi ya da şey. Ama isim işi yapmıyorsa (cümlenin nesnesi, yeri ya da zamanıysa) <b>-dık + iyelik</b> kullanırız. İyelik eki bize işi <b>yapan kişiyi</b> gösterir.",
            head: ["Cümle", "-an (işi yapan)", "-dık (işi yapmayan)"],
            rows: [
              ["Kız kitabı okudu.", "kitabı oku<b>yan</b> kız<br><i>the girl who read the book</i>", "kızın oku<b>duğu</b> kitap<br><i>the book the girl read</i>"],
              ["Adam taksiyi kullanıyor.", "taksiyi kullan<b>an</b> adam<br><i>the man who drives the taxi</i>", "adamın kullan<b>dığı</b> taksi<br><i>the taxi the man drives</i>"],
              ["Öğretmen ödev verdi.", "ödev ver<b>en</b> öğretmen<br><i>the teacher who gave homework</i>", "öğretmenin ver<b>diği</b> ödev<br><i>the homework the teacher gave</i>"],
              ["Marie çantayı unuttu.", "çantayı unut<b>an</b> Marie<br><i>Marie, who forgot the bag</i>", "Marie'nin unut<b>tuğu</b> çanta<br><i>the bag Marie forgot</i>"]
            ]
          },
          {
            type: "table",
            title: "-dık + iyelik: Kim yaptı?",
            intro: "İşi yapan kişiyi iyelik eki söyler. İstersen önüne tamlayan da koyabilirsin: <b>(benim)</b> okuduğum, <b>Ayşe'nin</b> okuduğu.",
            head: ["Kim?", "okumak", "gitmek"],
            rows: [
              ["ben", "oku<b>duğum</b> kitap", "git<b>tiğim</b> yer"],
              ["sen", "oku<b>duğun</b> kitap", "git<b>tiğin</b> yer"],
              ["o", "oku<b>duğu</b> kitap", "git<b>tiği</b> yer"],
              ["biz", "oku<b>duğumuz</b> kitap", "git<b>tiğimiz</b> yer"],
              ["siz", "oku<b>duğunuz</b> kitap", "git<b>tiğiniz</b> yer"],
              ["onlar", "oku<b>dukları</b> kitap", "git<b>tikleri</b> yer"]
            ]
          },
          {
            type: "table",
            title: "Ek nasıl seçilir?",
            intro: "Ek <b>-dık</b>. Arkasından ünlü gelince <b>k → ğ</b> olur: -dık + -ım = <b>-dığım</b>. Sadece “onlar”da ğ yok: -dık<b>ları</b>.",
            head: ["Son ünlü", "Ek", "Örnekler"],
            rows: [
              ["a, ı", "<b>-dığ- / -tığ-</b>", "al → al<b>dığım</b> · yap → yap<b>tığım</b> · tanış → tanış<b>tığım</b>"],
              ["e, i", "<b>-diğ- / -tiğ-</b>", "gel → gel<b>diğim</b> · iç → iç<b>tiğim</b> · git → git<b>tiğim</b>"],
              ["o, u", "<b>-duğ- / -tuğ-</b>", "otur → otur<b>duğum</b> · oku → oku<b>duğum</b> · unut → unut<b>tuğum</b>"],
              ["ö, ü", "<b>-düğ- / -tüğ-</b>", "gör → gör<b>düğüm</b> · düşür → düşür<b>düğüm</b> · öp → öp<b>tüğüm</b>"]
            ]
          },
          {
            type: "note",
            title: "Hâl eki kaybolur!",
            text: "Fiilin istediği hâl eki sıfat-fiilde görünmez:<br>Taksi<b>ye</b> bindim. → bindiğim taksi<br>Bu ev<b>de</b> oturuyorum. → oturduğum ev<br>Bu adam<b>la</b> konuştum. → konuştuğum adam<br>Bu kafe<b>de</b> buluştuk. → buluştuğumuz kafe<br>Bu yüzden yer ve zaman için de çok kullanırız: <b>doğduğum şehir</b> (the city where I was born), <b>tanıştığımız gün</b> (the day we met), <b>çalıştığım şirket</b>, <b>Türkiye'ye geldiğim yıl</b>."
          },
          {
            type: "table",
            title: "-acak + iyelik: gelecek için",
            intro: "Gelecekte olacak bir şey için <b>-acak / -ecek + iyelik</b>. Yine k → ğ: okuyacağım, gideceğin… İşi yapan isimse iyelik yok: <b>yarın gelecek misafirler</b>.",
            head: ["Örnek", "İngilizce"],
            rows: [
              ["Yarın oku<b>yacağım</b> kitap", "the book I'm going to read tomorrow"],
              ["Gelecek yaz gid<b>eceğimiz</b> yer", "the place we'll go to next summer"],
              ["Akşam buluş<b>acağımız</b> kafe", "the café where we'll meet this evening"],
              ["Yarın teslim ed<b>eceğim</b> ödev", "the homework I'll hand in tomorrow"],
              ["Bu akşam gel<b>ecek</b> misafirler", "the guests who will come this evening"]
            ]
          },
          {
            type: "note",
            title: "Aynı şekil, iki anlam",
            text: "<b>Okuyacağım.</b> = I will read. (cümle)<br><b>Okuyacağım kitap</b> = the book I will read. (isimden önce)<br>Farkı nasıl anlarız? Arkasında bir isim varsa sıfat-fiildir. Olumsuzlar da aynı mantıkla: <b>anlamadığım</b> kelime, <b>beğenmediğim</b> film, <b>gitmeyeceğim</b> yer, <b>unutamayacağım</b> gün."
          },
          {
            type: "table",
            title: "Günlük konuşmada çok sık",
            wrap: true,
            head: ["Kalıp", "İngilizce"],
            rows: [
              ["<b>Dediğim gibi</b>, yarın çok yoğunum.", "As I said, I'm very busy tomorrow."],
              ["<b>Gördüğün gibi</b>, çok unutkan biriyim.", "As you can see, I'm very forgetful."],
              ["<b>İstediğin zaman</b> gel!", "Come whenever you want!"],
              ["<b>Bildiğim kadarıyla</b> büro beşte kapanıyor.", "As far as I know, the office closes at five."],
              ["<b>Yapacak</b> çok işim var.", "I've got a lot to do."],
              ["<b>Yiyecek</b> bir şey var mı?", "Is there anything to eat?"],
              ["<b>Söyleyecek</b> bir şey bulamadım.", "I couldn't think of anything to say."]
            ]
          },
          {
            type: "phrases",
            title: "Kayıp eşyayı tarif etmek",
            ask: "gul",
            answer: "marie",
            items: [
              { label: "Nerede?", q: "Çantayı nerede kaybettiniz?", a: "Dün akşam bindiğim taksiye unuttum.", en: "Where did you lose the bag? – I left it in the taxi I took last night." },
              { label: "Ne zaman?", q: "Saat kaçtı?", a: "İşten çıktığım saatte, dokuz civarı.", en: "What time was it? – When I left work, around nine." },
              { label: "Nasıl?", q: "Nasıl bir çanta?", a: "Mavi bir sırt çantası. Fermuarı biraz bozuk.", en: "What kind of bag? – A blue backpack. The zip is a bit broken." },
              { label: "İçinde ne var?", q: "İçinde neler vardı?", a: "Okuduğum bir roman, şarj aletim ve yarın teslim edeceğim ödevim.", en: "What was in it? – A novel I'm reading, my charger and the homework I'll hand in tomorrow." },
              { label: "Değerli mi?", q: "Değerli bir şey var mıydı?", a: "Annemin hediye ettiği deri bir cüzdan.", en: "Was there anything valuable? – A leather wallet my mother gave me." }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Kayıp eşya bürosunda",
            left: "gul",
            lines: [
              { who: "gul", tr: "Buyurun, kayıp eşya bürosu. Nasıl yardımcı olabilirim?", en: "Hello, lost property office. How can I help you?" },
              { who: "marie", tr: "Merhaba. Dün akşam bindiğim taksiye sırt çantamı unuttum. Burada olabilir mi?", en: "Hello. I left my backpack in the taxi I took last night. Could it be here?" },
              { who: "gul", tr: "Bakalım. Taksiye bindiğiniz yer ve saat neydi?", en: "Let's see. Where and when did you get into the taxi?" },
              { who: "marie", tr: "Kadıköy'den bindim, saat dokuz civarıydı. İndiğim yer Beşiktaş'tı.", en: "I got in at Kadıköy, around nine. I got out at Beşiktaş." },
              { who: "gul", tr: "Taksi şoförleri buldukları eşyaları bize getiriyor. Çantanızı tarif eder misiniz?", en: "Taxi drivers bring us the things they find. Could you describe your bag?" },
              { who: "marie", tr: "Mavi bir sırt çantası. Fermuarında küçük bir kedi anahtarlığı var, kardeşimin hediye ettiği anahtarlık.", en: "A blue backpack. There's a little cat keyring on the zip, a keyring my sister gave me." },
              { who: "gul", tr: "İçinde neler vardı?", en: "What was in it?" },
              { who: "marie", tr: "Okuduğum bir roman, şarj aletim ve deri bir cüzdan. Bir de çok önemli bir şey: yarın teslim edeceğim ödevim!", en: "A novel I'm reading, my charger and a leather wallet. And something very important: the homework I have to hand in tomorrow!" },
              { who: "gul", tr: "Bir dakika… Bu sabah gelen çantalara bakıyorum. Mavi, kedi anahtarlıklı… Bu mu?", en: "One moment… I'm looking at the bags that came in this morning. Blue, with a cat keyring… Is this it?" },
              { who: "marie", tr: "Evet, bu! Aradığım çanta bu! Çok teşekkür ederim!", en: "Yes, that's it! That's the bag I'm looking for! Thank you so much!" },
              { who: "gul", tr: "Lütfen içine bakın. Eksik bir şey var mı?", en: "Please look inside. Is anything missing?" },
              { who: "marie", tr: "Roman burada, ödevim burada… Ama cüzdanım yok!", en: "The novel's here, my homework's here… But my wallet's gone!" },
              { who: "tom", tr: "Marie, cüzdan elinde! Az önce kimliğini göstermek için çıkardığın cüzdan bu değil mi?", en: "Marie, the wallet's in your hand! Isn't that the wallet you took out a minute ago to show your ID?" },
              { who: "marie", tr: "Aaa! Gördüğünüz gibi çok unutkan biriyim.", en: "Oh! As you can see, I'm very forgetful." },
              { who: "gul", tr: "Merak etmeyin, buraya gelen herkes biraz unutkan! Şu formu imzalayın lütfen. Çantayı getiren şoförün telefonu da burada.", en: "Don't worry, everyone who comes here is a bit forgetful! Please sign this form. The phone number of the driver who brought the bag is here too." },
              { who: "marie", tr: "Harika! Onu arayıp teşekkür edeceğim. Hatta ona küçük bir ödül vermek istiyorum.", en: "Great! I'll call him and thank him. In fact, I'd like to give him a small reward." },
              { who: "gul", tr: "Çok güzel bir düşünce. Dürüst insanlar ödülü hak ediyor!", en: "That's a lovely thought. Honest people deserve a reward!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Kayıp eşya bürosundan hikâyeler",
            intro: "Bir gazetenin hafta sonu ekinde çıkan bir haber. <b>-dık</b> ve <b>-acak</b> ile kurulan sıfat-fiilleri bul!",
            paragraphs: [
              { tr: "Gül Hanım yirmi yıldır kayıp eşya bürosunda çalışıyor. Her gün büroya yüzlerce eşya geliyor: telefonlar, cüzdanlar, anahtarlar… En çok gelen eşya ise şemsiye. Gül Hanım gülüyor: “Yağmurlu günlerde insanların unuttuğu şemsiyeleri saymak imkânsız!”", en: "Gül Hanım has worked at the lost property office for twenty years. Hundreds of items come to the office every day: phones, wallets, keys… But the most common item is the umbrella. Gül Hanım laughs: “On rainy days it's impossible to count the umbrellas people forget!”" },
              { tr: "Ama büroya gelen eşyalar her zaman sıradan değil. Gül Hanım'ın hiç unutamayacağı eşyalardan biri bir gelinlik. “Düğününe giden bir kadın, gelinliğini metroda unutmuş. Düğünden üç saat önce nefes nefese buraya geldi. Gelinliği görünce ağladı, biz de ağladık!”", en: "But the items that come to the office aren't always ordinary. One of the items Gül Hanım will never forget is a wedding dress. “A woman on her way to her wedding left her wedding dress on the metro. She arrived here out of breath three hours before the wedding. When she saw the dress she cried, and so did we!”" },
              { tr: "Bir gün de bir yolcunun otobüste unuttuğu bir kafes geldi. İçinde konuşan bir papağan vardı! “Papağan bütün gün ‘Hoş geldiniz!’ dedi. Sahibi iki gün sonra geldi. O iki gün, büroda geçirdiğim en neşeli günlerdi.”", en: "Another day a cage that a passenger had left on the bus arrived. Inside there was a talking parrot! “The parrot said ‘Welcome!’ all day. Its owner came two days later. Those two days were the happiest I've spent at the office.”" },
              { tr: "Gül Hanım'ın büroya gelecek olanlara tavsiyesi şu: “Kaybettiğiniz eşyayı iyi tarif edin. Rengi, markası, içindeki her şey önemli. Ve sabırlı olun! Bazı eşyalar birkaç gün sonra geliyor.” Peki, kimsenin almaya gelmediği eşyalar ne oluyor? Bir yıl sonra onları ihtiyacı olan insanlara veriyorlar.", en: "Gül Hanım's advice for those who will come to the office is this: “Describe the item you lost well. The colour, the brand, everything inside it matters. And be patient! Some items arrive a few days later.” So what happens to the items nobody comes to collect? After a year they give them to people who need them." }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Büroya en çok gelen eşya ne?", options: ["Şemsiye", "Telefon", "Gelinlik"], answer: "Şemsiye" },
              { q: "Gelinliğini metroda unutan kadın ne zaman geldi?", options: ["Düğünden üç saat önce", "Düğünden sonra", "İki gün sonra"], answer: "Düğünden üç saat önce" },
              { q: "Papağanın sahibi ne zaman geldi?", options: ["İki gün sonra", "Aynı gün", "Bir yıl sonra"], answer: "İki gün sonra" },
              { q: "Kimsenin almaya gelmediği eşyalara ne oluyor?", options: ["İhtiyacı olan insanlara veriyorlar.", "Satıyorlar.", "Çöpe atıyorlar."], answer: "İhtiyacı olan insanlara veriyorlar." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru eki seç",
            intro: "Parantezdeki kişiye bak. Fıstıkçı Şahap'tan sonra -tığ / -tiğ… olur.",
            items: [
              { word: "oku", after: "kitap (ben)", options: ["-duğum", "-dığım", "-duğun"], answer: "-duğum" },
              { word: "gel", after: "yer (sen)", options: ["-diğim", "-diğin", "-dığın"], answer: "-diğin" },
              { word: "gör", after: "film (biz)", options: ["-düğümüz", "-duğumuz", "-düğünüz"], answer: "-düğümüz" },
              { word: "yap", after: "yemek (o)", options: ["-dığı", "-tığı", "-tuğu"], answer: "-tığı" },
              { word: "otur", after: "ev (siz)", options: ["-duğunuz", "-dığınız", "-duğumuz"], answer: "-duğunuz" },
              { word: "git", after: "şehir (ben)", options: ["-diğim", "-tiğim", "-tığım"], answer: "-tiğim" },
              { word: "unut", after: "çanta (ben)", options: ["-duğum", "-tuğum", "-tığım"], answer: "-tuğum" },
              { word: "iç", after: "kahve (onlar)", options: ["-tikleri", "-tiğleri", "-dikleri"], answer: "-tikleri" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: -an mı, -dık mı, -acak mı?",
            items: [
              { q: "Kitabı ___ kız benim kardeşim.", options: ["okuyan", "okuduğu", "okuduğum"], answer: "okuyan" },
              { q: "Kızın ___ kitap çok sürükleyici.", options: ["okuduğu", "okuyan", "okuduğum"], answer: "okuduğu" },
              { q: "Dün ___ taksiye çantamı unuttum.", options: ["bindiğim", "binen", "bineceğim"], answer: "bindiğim" },
              { q: "Yarın ___ toplantı çok önemli. (ben, gitmek)", options: ["gideceğim", "gittiğim", "giden"], answer: "gideceğim" },
              { q: "___ bir kelime var: “sürükleyici”.", options: ["Anlamadığım", "Anlamayan", "Anlayacağım"], answer: "Anlamadığım" },
              { q: "Tanış___ gün yağmur yağıyordu. (biz)", options: ["tığımız", "dığımız", "an"], answer: "tığımız" },
              { q: "Doğ___ şehir İzmir. (ben)", options: ["duğum", "dığım", "an"], answer: "duğum" },
              { q: "Bu ___ en güzel film! (ben, görmek)", options: ["gördüğüm", "gören", "göreceğim"], answer: "gördüğüm" },
              { q: "Gördüğün ___, çok unutkan biriyim.", options: ["gibi", "kadar", "için"], answer: "gibi" },
              { q: "Yapacak çok ___ var, bu akşam çıkamam.", options: ["işim", "iş", "işin"], answer: "işim" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Sırtında taşıdığın çanta: ___", options: ["sırt çantası", "kılıf", "cüzdan"], answer: "sırt çantası" },
              { q: "Anahtarları bir arada tutan küçük şey: ___", options: ["anahtarlık", "fermuar", "kılıf"], answer: "anahtarlık" },
              { q: "Çantayı açıp kapatmak için: ___", options: ["fermuar", "deri", "ödül"], answer: "fermuar" },
              { q: "Telefonu korumak için: ___", options: ["kılıf", "fermuar", "anahtarlık"], answer: "kılıf" },
              { q: "Hep bir şeyleri unutan biri: ___", options: ["unutkan", "değerli", "inatçı"], answer: "unutkan" },
              { q: "Bulduğun cüzdanı polise ___.", options: ["teslim et", "düşür", "fark et"], answer: "teslim et" },
              { q: "Cüzdanımı ___, ama eve gelince fark ettim.", options: ["düşürmüşüm", "teslim etmişim", "ödül vermişim"], answer: "düşürmüşüm" },
              { q: "Kaybettiğim kediyi bulana bir ___ vereceğim.", options: ["ödül", "kılıf", "deri"], answer: "ödül" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Unutulmaz şeyler",
            intro: "Her cevapta en az bir <b>-dık</b> ya da <b>-acak</b> sıfat-fiili kullan.",
            items: [
              { q: "Doğduğun şehir neresi? Orayı anlat.", sample: "Doğduğum şehir Lyon. Çok sevdiğim, iki nehri olan güzel bir şehir.", en: "Where were you born? Describe the place." },
              { q: "Hiç bir şey kaybettin mi? Kaybettiğin şeyi tarif et.", sample: "Geçen yıl annemin verdiği gümüş bir yüzüğü kaybettim.", en: "Have you ever lost something? Describe it." },
              { q: "Şu an okuduğun ya da izlediğin bir şey var mı?", sample: "Şu an izlediğim dizi bir Türk dizisi. Çok sürükleyici!", en: "Are you reading or watching anything at the moment?" },
              { q: "Bu yıl gittiğin en güzel yer neresiydi?", sample: "Bu yıl gittiğim en güzel yer Kapadokya'ydı.", en: "What was the most beautiful place you went to this year?" },
              { q: "En iyi arkadaşınla tanıştığınız günü hatırlıyor musun?", sample: "Evet! Tanıştığımız gün üniversitenin ilk günüydü.", en: "Do you remember the day you met your best friend?" },
              { q: "Bu hafta sonu yapacağın şeyler neler?", sample: "Bu hafta sonu yapacağım ilk şey uzun bir kahvaltı!", en: "What are you going to do this weekend?" },
              { q: "Hiç anlamadığın bir Türkçe kelime var mı?", sample: "Evet, hâlâ anlamadığım kelime “nazar”. Tam anlamı ne?", en: "Is there a Turkish word you still don't understand?" },
              { q: "Çantanda her zaman taşıdığın şeyler neler?", sample: "Her zaman taşıdığım şeyler: telefon, anahtar ve bir kitap.", en: "What do you always carry in your bag?" },
              { q: "Unutamayacağın bir hediye var mı? Kim verdi?", sample: "Dedemin bana verdiği eski saati hiç unutamayacağım.", en: "Is there a present you'll never forget? Who gave it to you?" },
              { q: "Rol oyunu: Öğretmenin kayıp eşya görevlisi. Kaybettiğin bir eşyayı tarif et!", sample: "Merhaba, dün bindiğim otobüste siyah bir şemsiye unuttum. Sapı ahşap…", en: "Role play: your teacher is the lost property clerk. Describe something you lost!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "Bu derste öğrendiğin -dık ve -acak'ları kullanarak yaz.",
            items: [
              {
                task: "1. Kayıp eşya bürosuna resmî bir e-posta yaz. Kaybettiğin eşyayı tarif et: Nerede ve ne zaman kaybettin? İçinde neler vardı?",
                en: "Write a formal e-mail to a lost property office describing what you lost, where, when and what was in it.",
                words: ["Sayın Yetkili", "bindiğim", "içinde", "değerli", "Saygılarımla"],
                min: 60,
                sample: "Sayın Yetkili, dün akşam saat sekiz civarında Taksim'den bindiğim 42 numaralı otobüste siyah deri bir çanta unuttum. Çantanın fermuarında küçük, kırmızı bir anahtarlık var. İçinde okuduğum bir kitap, gözlüğüm ve iş için kullandığım bir defter var. Defter benim için çok değerli, çünkü içinde yarın teslim edeceğim bir proje var. Çantayı bulursanız beni arayabilir misiniz? Telefon numaram aşağıda. Saygılarımla, Marie Dubois"
              },
              {
                task: "2. Unutamayacağın bir günü anlat. O gün nereye gittin, kimlerle tanıştın, ne yaptın?",
                en: "Describe a day you'll never forget. Where did you go, who did you meet, what did you do?",
                words: ["unutamayacağım", "gittiğim", "tanıştığım", "gördüğüm"],
                min: 60,
                sample: "Unutamayacağım gün, İstanbul'a geldiğim ilk gün. Havalimanından bindiğim taksinin şoförü bana bütün yol boyunca şarkı söyledi. Kaldığım otel Kadıköy'deydi. Akşam otelin yanındaki küçük bir restoranda yemek yedim. Orada tanıştığım yaşlı bir adam bana ilk Türkçe kelimelerimi öğretti: merhaba, teşekkürler, afiyet olsun. Ertesi gün o adamın tavsiye ettiği yerleri gezdim: Galata Kulesi, Kapalıçarşı ve küçük bir sahaf. O gece otelin balkonundan gördüğüm deniz manzarasını hiç unutamayacağım."
              }
            ]
          }
        ]
      },
      /* ---------------- 3. Ders: -ardı / -ırdı (geçmişteki alışkanlıklar) ---------------- */
      {
        title: "Eskiden Her Yaz Köye Giderdik",
        summary: "-ardı / -ırdı: geçmişteki alışkanlıklar · isterdim · artık, hâlâ · Eski mahalle hayatı",
        intro: "Tom yine Fatma Nine'yi ziyaret ediyor. Duvarda eski, siyah-beyaz fotoğraflar var. Fatma Nine çocukluğunu anlatıyor: <b>Eskiden sokakta oynardık, bakkala veresiye giderdik…</b> Bu derste geçmişteki alışkanlıkları anlatan <b>-ardı / -ırdı</b> yapısını öğreneceğiz. İngilizcedeki <i>used to</i> ve <i>would</i>'a benzer.",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "nine",
            leftText: "Eskiden ne yapardınız?",
            rightText: "Sokakta oynardık!",
            caption: "Tom, Fatma Nine'nin evinde eski fotoğraflara bakıyor.",
            setting: "home"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Eski günlerin kelimeleri. Örneklerde <b>-ardı / -ırdı</b>'yı bul.",
            items: [
              { tr: "eskiden", kind: "zarf", en: "in the past, formerly", ex: "Eskiden herkes mektup yazardı, şimdi mesaj atıyoruz.", exEn: "In the past everyone wrote letters; now we send messages." },
              { tr: "o zamanlar", kind: "zarf", en: "back then, in those days", ex: "O zamanlar evlerde televizyon yoktu, radyo dinlerdik.", exEn: "Back then there was no TV at home; we used to listen to the radio." },
              { tr: "komşuluk", kind: "isim", en: "neighbourliness, being neighbours", ex: "Eskiden komşuluk çok güçlüydü, kimse kapısını kilitlemezdi.", exEn: "In the past neighbourly ties were very strong; nobody locked their door." },
              { tr: "bakkal", kind: "isim", en: "corner shop; grocer", ex: "Her sabah mahalledeki bakkaldan ekmek alırdık.", exEn: "Every morning we used to buy bread from the corner shop in the neighbourhood." },
              { tr: "veresiye", kind: "zarf", en: "on credit (pay later)", ex: "Bakkal annemize veresiye verirdi, ay sonunda öderdik.", exEn: "The grocer used to let my mother buy on credit; we'd pay at the end of the month." },
              { tr: "sepet", kind: "isim", en: "basket", ex: "Ninem her sabah elinde bir sepetle pazara giderdi.", exEn: "Every morning my grandma would go to the market with a basket in her hand." },
              { tr: "sarkıtmak", kind: "fiil", en: "to lower (on a rope), to let hang down", ex: "Teyzeler sepeti pencereden aşağı sarkıtırdı.", exEn: "The ladies would lower the basket down from the window." },
              { tr: "uçurtma", kind: "isim", en: "kite", ex: "Babamla bahar günlerinde uçurtma uçururduk.", exEn: "My dad and I used to fly kites on spring days." },
              { tr: "misket", kind: "isim", en: "marble (toy)", ex: "Çocukken cebimde hep misket taşırdım.", exEn: "As a child I always carried marbles in my pocket." },
              { tr: "ip atlamak", kind: "fiil", en: "to skip (rope)", ex: "Kızlar okulun bahçesinde ip atlardı.", exEn: "The girls used to skip rope in the schoolyard." },
              { tr: "soba", kind: "isim", en: "(wood or coal) stove", ex: "Kışın bütün aile sobanın etrafında otururdu.", exEn: "In winter the whole family used to sit around the stove." },
              { tr: "plak", kind: "isim", en: "(vinyl) record", ex: "Dedem akşamları eski plaklarını dinlerdi.", exEn: "My grandfather used to listen to his old records in the evenings." }
            ]
          },
          {
            type: "table",
            title: "Yapı: geniş zaman + -dı",
            intro: "A2'de öğrendiğimiz geniş zamana (gid<b>er</b>, oyn<b>ar</b>) geçmiş zaman eki <b>-dı</b> ekleriz. Ünlü uyumuna dikkat: oynar<b>dı</b>, gider<b>di</b>, okur<b>du</b>, görür<b>dü</b>.",
            head: ["Geniş zaman", "+ -dı", "İngilizce"],
            rows: [
              ["gider", "gider<b>di</b>", "used to go / would go"],
              ["oynar", "oynar<b>dı</b>", "used to play"],
              ["okur", "okur<b>du</b>", "used to read"],
              ["görür", "görür<b>dü</b>", "used to see"],
              ["yer · içer", "yer<b>di</b> · içer<b>di</b>", "used to eat · used to drink"],
              ["olur", "olur<b>du</b>", "used to be / happen"]
            ]
          },
          {
            type: "table",
            title: "Kişilere göre",
            head: ["Kişi", "gitmek", "oynamak"],
            rows: [
              ["ben", "gider<b>dim</b>", "oynar<b>dım</b>"],
              ["sen", "gider<b>din</b>", "oynar<b>dın</b>"],
              ["o", "gider<b>di</b>", "oynar<b>dı</b>"],
              ["biz", "gider<b>dik</b>", "oynar<b>dık</b>"],
              ["siz", "gider<b>diniz</b>", "oynar<b>dınız</b>"],
              ["onlar", "gider<b>lerdi</b>", "oynar<b>lardı</b>"]
            ]
          },
          {
            type: "table",
            title: "Olumsuz ve soru",
            intro: "Olumsuz: geniş zamanın olumsuzu <b>-maz / -mez</b> + <b>-dı</b>. Soru: <b>mı</b> araya girer ve -dı ona eklenir: gider <b>miydin</b>?",
            head: ["Kişi", "Olumsuz", "Soru"],
            rows: [
              ["ben", "gitme<b>zdim</b>", "gider <b>miydim</b>?"],
              ["sen", "gitme<b>zdin</b>", "gider <b>miydin</b>?"],
              ["o", "gitme<b>zdi</b>", "gider <b>miydi</b>?"],
              ["biz", "gitme<b>zdik</b>", "gider <b>miydik</b>?"],
              ["siz", "gitme<b>zdiniz</b>", "gider <b>miydiniz</b>?"],
              ["onlar", "gitme<b>zlerdi</b>", "giderler <b>miydi</b>?"]
            ]
          },
          {
            type: "note",
            title: "Ne zaman kullanırız?",
            text: "1. Geçmişte <b>tekrar tekrar</b> olan şeyler için: Her yaz köye gid<b>erdik</b>. Akşamları masal dinl<b>erdik</b>.<br>2. Bir insanı anlatmak için. <b>Eskiden nasıl biriydi?</b> Dedem çok sakin bir adamdı, hiç bağır<b>mazdı</b>.<br>Bu kelimelerle çok sık kullanılır: <b>eskiden, o zamanlar, çocukken, her yaz, her akşam, genellikle, hiç</b>."
          },
          {
            type: "table",
            title: "-dı mı, -ardı mı, -iyordu mu?",
            wrap: true,
            head: ["Yapı", "Ne zaman?", "Örnek"],
            rows: [
              ["<b>-dı</b>", "Bir kez olan olay", "Geçen yaz köye <b>gittik</b>."],
              ["<b>-ardı</b>", "Geçmişte alışkanlık; anı, hikâye", "Çocukken her yaz köye <b>giderdik</b>."],
              ["<b>-iyordu</b>", "Alışkanlık için de olur ama özellikle <b>o anda devam eden</b> olay", "Ben ödev <b>yapıyordum</b>, telefon çaldı. (Burada -ardı olmaz!)"]
            ]
          },
          {
            type: "note",
            title: "İpucu",
            text: "Alışkanlıklar için <b>-iyordu</b> da doğru: Her yaz köye gid<b>iyorduk</b>. Ama anı anlatırken, özellikle yaşlılar <b>-ardı</b>'yı çok sever. Kulağa daha sıcak ve daha “hikâye gibi” gelir: <i>Ah, o zamanlar ne güzel günlerdi! Sabah erkenden kalkardık…</i>"
          },
          {
            type: "table",
            title: "Kibar istek: isterdim",
            intro: "<b>-ardı</b>'nın ikinci bir kullanımı da var: istek ve hayal. (7. derste daha çok öğreneceğiz.) En sık şekli: <b>isterdim</b> = I'd like / I would love to.",
            head: ["Örnek", "İngilizce"],
            rows: [
              ["Bir kahve <b>isterdim</b>, lütfen.", "I'd like a coffee, please."],
              ["Gelmek <b>isterdim</b> ama işim var.", "I'd love to come, but I have work."],
              ["Onunla tanışmak <b>isterdim</b>.", "I would have liked to meet him."],
              ["Size yardım etmek <b>isterdim</b> ama bilmiyorum.", "I'd like to help you, but I don't know."]
            ]
          },
          {
            type: "table",
            title: "Eskiden ve şimdi: artık, hâlâ",
            intro: "<b>artık</b> = now, anymore (bir şey değişti) · <b>hâlâ</b> = still (bir şey değişmedi)",
            wrap: true,
            head: ["Eskiden", "Şimdi"],
            rows: [
              ["Herkes mektup yaz<b>ardı</b>.", "<b>Artık</b> herkes mesaj atıyor."],
              ["Çocuklar sokakta oyn<b>ardı</b>.", "<b>Artık</b> çoğu çocuk evde tablet oynuyor."],
              ["Bakkal veresiye ver<b>irdi</b>.", "<b>Artık</b> herkes kartla ödüyor."],
              ["Kışın soba yak<b>ardık</b>.", "<b>Artık</b> evlerde kombi var."],
              ["Ben hiç kahve iç<b>mezdim</b>.", "<b>Artık</b> günde üç kahve içiyorum!"],
              ["Dedem her akşam plak dinl<b>erdi</b>.", "Doksan yaşında ama <b>hâlâ</b> dinliyor."]
            ]
          },
          {
            type: "note",
            title: "Kültür: sepet sarkıtmak",
            text: "Eski İstanbul'da apartmanlarda oturan teyzeler bakkala inmek yerine pencereden ipe bağlı bir <b>sepet sarkıtırdı</b>. Sepete para ve küçük bir not koyarlardı. Bakkal da sepete ekmek, süt ya da yumurta koyardı. Teyze sepeti yukarı çekerdi. Bu gelenek bazı mahallelerde hâlâ yaşıyor!"
          },
          {
            type: "phrases",
            title: "Eskiden nasıldı?",
            ask: "tom",
            answer: "nine",
            items: [
              { label: "Okul", q: "Çocukken okula nasıl giderdiniz?", a: "Yürürdük! Okul yarım saat uzaktaydı ama hiç şikâyet etmezdik.", en: "How did you use to get to school as a child? – We walked! The school was half an hour away, but we never complained." },
              { label: "Oyunlar", q: "Hangi oyunları oynardınız?", a: "Misket, saklambaç, ip atlama… Akşam ezanına kadar sokakta oynardık.", en: "What games did you use to play? – Marbles, hide-and-seek, skipping… We'd play in the street until the evening call to prayer." },
              { label: "Televizyon", q: "Televizyon izler miydiniz?", a: "Mahallede sadece bir evde televizyon vardı. Herkes oraya giderdi!", en: "Did you use to watch TV? – Only one house in the neighbourhood had a TV. Everyone would go there!" },
              { label: "Yemek", q: "En çok ne yerdiniz?", a: "Annemin yaptığı tarhana çorbasını. Her kış yapardı.", en: "What did you use to eat most? – The tarhana soup my mother made. She made it every winter." },
              { label: "Bayram", q: "Bayramlar nasıl geçerdi?", a: "Yeni ayakkabılarımızı yastığımızın yanına koyup uyurduk!", en: "What were holidays like? – We'd put our new shoes next to our pillows and go to sleep!" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Eski fotoğraflar",
            left: "nine",
            lines: [
              { who: "tom", tr: "Fatma Nine, duvardaki bu siyah-beyaz fotoğraf kimin?", en: "Fatma Nine, whose is this black-and-white photo on the wall?" },
              { who: "nine", tr: "Benim, evladım! Sekiz yaşındaydım. Arkadaki ev, çocukluğumu geçirdiğim ev. Üsküdar'da küçük bir mahallede.", en: "It's me, my son! I was eight. The house behind is the house where I spent my childhood. In a small neighbourhood in Üsküdar." },
              { who: "tom", tr: "Çok güzel! O zamanlar hayat nasıldı?", en: "It's lovely! What was life like back then?" },
              { who: "nine", tr: "Çok farklıydı. Sabah erkenden kalkardık. Annem sobayı yakardı, biz de sobanın üstünde ekmek kızartırdık.", en: "Very different. We'd get up early in the morning. My mother would light the stove and we'd toast bread on top of it." },
              { who: "ayse", tr: "Nineciğim, sobanın üstünde kestane de pişirirdiniz, değil mi?", en: "Grandma, you used to roast chestnuts on the stove too, didn't you?" },
              { who: "nine", tr: "Evet! Kış akşamları bütün aile sobanın etrafında otururdu. Babam plak dinlerdi, annem örgü örerdi, biz de masal dinlerdik.", en: "Yes! On winter evenings the whole family would sit around the stove. My father would listen to records, my mother would knit, and we'd listen to stories." },
              { who: "tom", tr: "Televizyon yok muydu?", en: "Wasn't there a TV?" },
              { who: "nine", tr: "Mahallede sadece bir komşumuzun televizyonu vardı. Cumartesi akşamları bütün mahalle onun evine giderdi. Kapılar hep açıktı, kimse kapıyı çalmazdı!", en: "Only one of our neighbours had a TV. On Saturday evenings the whole neighbourhood would go to their house. Doors were always open; nobody knocked!" },
              { who: "tom", tr: "İnanılmaz! Peki alışverişi nasıl yapardınız?", en: "Incredible! So how did you use to do the shopping?" },
              { who: "nine", tr: "Köşede bir bakkal vardı, Hüseyin Amca. Annem pencereden ipe bağlı bir sepet sarkıtırdı. İçine para ve bir kâğıt koyardı. Hüseyin Amca da sepete ekmek ve süt koyardı.", en: "There was a corner shop, Uncle Hüseyin's. My mother would lower a basket on a rope from the window. She'd put money and a note in it. And Uncle Hüseyin would put bread and milk in the basket." },
              { who: "tom", tr: "Paranız olmayınca ne yapardınız?", en: "And what did you do when you had no money?" },
              { who: "nine", tr: "Veresiye alırdık! Hüseyin Amca bir deftere yazardı, ay sonunda öderdik. Kimse kimseyi kandırmazdı.", en: "We'd buy on credit! Uncle Hüseyin would write it in a notebook and we'd pay at the end of the month. Nobody cheated anybody." },
              { who: "ayse", tr: "Şimdi ise çoğu insan komşusunun adını bile bilmiyor. Eski komşuluk artık yok.", en: "Now most people don't even know their neighbour's name. The old neighbourliness is gone." },
              { who: "nine", tr: "Haklısın kızım. Ama bazı şeyleri hiç özlemiyorum! Kışın evler çok soğuktu, sıcak su yoktu…", en: "You're right, my girl. But there are some things I don't miss at all! In winter the houses were very cold, there was no hot water…" },
              { who: "tom", tr: "Ben de o günleri görmek isterdim!", en: "I'd have loved to see those days!" },
              { who: "nine", tr: "Gel o zaman, sana çocukken oynadığımız oyunları öğreteyim. Misket oynamayı bilir misin?", en: "Come on then, let me teach you the games we played as children. Do you know how to play marbles?" },
              { who: "tom", tr: "Hayır ama çok öğrenmek isterim!", en: "No, but I'd really like to learn!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Mehmet Bey anlatıyor – Bizim mahalle",
            intro: "Manav Mehmet Bey'i A2'den tanıyorsun. Kırk yıldır aynı mahallede çalışıyor. Bir dergiye mahallesini anlattı.",
            paragraphs: [
              { tr: "Bu mahallede doğdum, burada büyüdüm. Çocukken sokağımız bir oyun parkı gibiydi. Okuldan gelince çantamızı eve atar, hemen sokağa çıkardık. Erkekler misket ve futbol oynardı, kızlar ip atlardı. Akşam ezanını duyunca hepimiz evlere koşardık.", en: "I was born in this neighbourhood and grew up here. When I was a child our street was like a playground. When we came home from school we'd throw our bags into the house and go straight out into the street. The boys played marbles and football, the girls skipped. When we heard the evening call to prayer, we'd all run home." },
              { tr: "Babam da manavdı. Dükkânımız bugünkü dükkânın tam karşısındaydı. Babam sabah dörtte kalkar, hale giderdi. Ben de yazları ona yardım ederdim. Müşterilerin çoğu veresiye alırdı. Babamın kalın, siyah bir defteri vardı. Bütün mahallenin borcu o defterde yazılıydı.", en: "My father was a greengrocer too. Our shop was right across from today's shop. My father would get up at four in the morning and go to the wholesale market. In summer I would help him. Most customers bought on credit. My father had a thick black notebook. The whole neighbourhood's debts were written in that notebook." },
              { tr: "Bahar gelince bütün çocuklar tepeye çıkıp uçurtma uçururdu. Uçurtmalarımızı kendimiz yapardık: biraz renkli kâğıt, iki ince çubuk ve annemizden aldığımız ip. Kimin uçurtması en yükseğe çıkardı? Tabii ki benimki!", en: "When spring came, all the children would climb the hill and fly kites. We made our kites ourselves: some coloured paper, two thin sticks and string we got from our mothers. Whose kite went highest? Mine, of course!" },
              { tr: "Şimdi mahalle çok değişti. Eski ahşap evlerin yerinde artık yüksek apartmanlar var. Çocuklar sokakta oynamıyor. Ama ben hâlâ bazı müşterilerime veresiye veriyorum. Defterim hâlâ tezgâhta duruyor, tıpkı babamın defteri gibi. Bazı gelenekler değişmemeli, değil mi?", en: "Now the neighbourhood has changed a lot. Where the old wooden houses stood there are now tall apartment blocks. Children don't play in the street. But I still give some of my customers credit. My notebook is still on the counter, just like my father's. Some traditions shouldn't change, should they?" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Mehmet Bey çocukken okuldan gelince ne yapardı?", options: ["Hemen sokağa çıkardı.", "Babasıyla hale giderdi.", "Ödevlerini yapardı."], answer: "Hemen sokağa çıkardı." },
              { q: "Babası sabah kaçta kalkardı?", options: ["Dörtte", "Altıda", "Sekizde"], answer: "Dörtte" },
              { q: "Uçurtmalarını nasıl bulurlardı?", options: ["Kendileri yaparlardı.", "Bakkaldan alırlardı.", "Babaları alırdı."], answer: "Kendileri yaparlardı." },
              { q: "Mehmet Bey hâlâ ne yapıyor?", options: ["Bazı müşterilerine veresiye veriyor.", "Uçurtma uçuruyor.", "Sokakta misket oynuyor."], answer: "Bazı müşterilerine veresiye veriyor." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru eki seç",
            intro: "Parantezdeki kişiye göre -dı ekini seç. Ünlü uyumuna dikkat!",
            items: [
              { word: "gider", after: "(ben)", options: ["-dim", "-dım", "-dik"], answer: "-dim" },
              { word: "oynar", after: "(biz)", options: ["-dik", "-dık", "-dınız"], answer: "-dık" },
              { word: "okur", after: "(sen)", options: ["-dun", "-dın", "-dum"], answer: "-dun" },
              { word: "görür", after: "(o)", options: ["-du", "-dü", "-di"], answer: "-dü" },
              { word: "gitmez", after: "(biz)", options: ["-dik", "-dık", "-diniz"], answer: "-dik" },
              { word: "yer", after: "(siz)", options: ["-diniz", "-dınız", "-dik"], answer: "-diniz" },
              { word: "oynamaz", after: "(ben)", options: ["-dım", "-dim", "-dı"], answer: "-dım" },
              { word: "dinler", after: "(onlar)", options: ["-lerdi", "-lardı", "-diler"], answer: "-lerdi" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Çocukken her yaz köye ___.", options: ["giderdik", "gittik", "gideceğiz"], answer: "giderdik" },
              { q: "Geçen yaz bir kez köye ___.", options: ["gittik", "giderdik", "gidiyorduk"], answer: "gittik" },
              { q: "Ben ödev ___, telefon çaldı.", options: ["yapıyordum", "yapardım", "yaparım"], answer: "yapıyordum" },
              { q: "Dedem çok sakin bir adamdı, hiç ___.", options: ["bağırmazdı", "bağırdı", "bağırmıyor"], answer: "bağırmazdı" },
              { q: "Eskiden insanlar mektup ___, şimdi mesaj atıyorlar.", options: ["yazardı", "yazıyor", "yazacak"], answer: "yazardı" },
              { q: "Çocukken sebze sever ___?", options: ["miydin", "mıydın", "miydi"], answer: "miydin" },
              { q: "Bir kahve ___, lütfen. (kibar istek)", options: ["isterdim", "istedim", "isteyeceğim"], answer: "isterdim" },
              { q: "Eskiden çok kahve içerdim ama ___ içmiyorum.", options: ["artık", "hâlâ", "eskiden"], answer: "artık" },
              { q: "Dedem doksan yaşında ama ___ her sabah yürüyüş yapıyor.", options: ["hâlâ", "artık", "o zamanlar"], answer: "hâlâ" },
              { q: "Onlar her akşam plak ___.", options: ["dinlerlerdi", "dinlerdiler", "dinlediler mi"], answer: "dinlerlerdi" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Mahalledeki küçük market: ___", options: ["bakkal", "soba", "plak"], answer: "bakkal" },
              { q: "Şimdi almak, sonra ödemek: ___ almak", options: ["veresiye", "eskiden", "sepet"], answer: "veresiye" },
              { q: "Rüzgârlı günlerde gökyüzünde uçurduğumuz şey: ___", options: ["uçurtma", "misket", "plak"], answer: "uçurtma" },
              { q: "Çocukların oynadığı küçük cam toplar: ___", options: ["misket", "sepet", "soba"], answer: "misket" },
              { q: "Eski evleri ısıtan şey: ___", options: ["soba", "plak", "bakkal"], answer: "soba" },
              { q: "Eskiden müzik dinlemek için: ___", options: ["plak", "sepet", "misket"], answer: "plak" },
              { q: "Teyze sepeti pencereden aşağı ___.", options: ["sarkıttı", "atladı", "uçurdu"], answer: "sarkıttı" },
              { q: "Komşularla iyi ilişkiler: ___", options: ["komşuluk", "veresiye", "o zamanlar"], answer: "komşuluk" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Senin çocukluğun",
            intro: "Bütün cevaplarda <b>-ardı / -ırdı</b> kullan. Öğretmenin de kendi çocukluğunu anlatsın, sonra karşılaştırın!",
            items: [
              { q: "Çocukken nerede yaşardın? Evini anlat.", sample: "Küçük bir kasabada yaşardık. Evimizin büyük bir bahçesi vardı.", en: "Where did you use to live as a child? Describe your home." },
              { q: "Hangi oyunları oynardın?", sample: "Arkadaşlarımla saklambaç oynardık, bisiklete binerdik.", en: "What games did you use to play?" },
              { q: "Okula nasıl giderdin? Okulu sever miydin?", sample: "Okula otobüsle giderdim. Matematiği hiç sevmezdim!", en: "How did you use to get to school? Did you like school?" },
              { q: "Yazları ne yapardınız?", sample: "Her yaz büyükannemin köyüne giderdik.", en: "What did you use to do in the summer?" },
              { q: "Çocukken neyi hiç yemezdin? Şimdi yiyor musun?", sample: "Eskiden ıspanak hiç yemezdim ama artık çok seviyorum.", en: "What did you never eat as a child? Do you eat it now?" },
              { q: "Ailende eskiden kim sana masal anlatırdı?", sample: "Dedem her akşam bana masal anlatırdı.", en: "Who used to tell you stories in your family?" },
              { q: "Eskiden yapardın ama artık yapmadığın bir şey var mı?", sample: "Eskiden her gün koşardım ama artık hiç vaktim yok.", en: "Is there something you used to do but don't anymore?" },
              { q: "Hâlâ yaptığın bir çocukluk alışkanlığın var mı?", sample: "Hâlâ uyumadan önce kitap okuyorum, tıpkı çocukken gibi.", en: "Do you still have a childhood habit?" },
              { q: "Senin ülkende eskiden ve şimdi komşuluk nasıl?", sample: "Eskiden komşular birbirine yemek götürürdü, şimdi pek görüşmüyorlar.", en: "What was and is neighbourliness like in your country?" },
              { q: "Hangi dönemde yaşamak isterdin? Neden?", sample: "Altmışlı yıllarda yaşamak isterdim çünkü müzik harikaydı!", en: "Which period would you have liked to live in? Why?" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "Bu derste öğrendiğin <b>-ardı / -ırdı</b>, <b>artık</b> ve <b>hâlâ</b>'yı kullan.",
            items: [
              {
                task: "1. Çocukluğunu anlat: Nerede yaşardın? Neler yapardın? Ne yemeyi severdin? Kimlerle oynardın?",
                en: "Describe your childhood: where did you use to live, what did you use to do, what did you like eating, who did you play with?",
                words: ["çocukken", "her yaz", "-ardı / -ırdı", "o zamanlar", "hiç"],
                min: 80,
                sample: "Çocukken Fransa'nın güneyinde, denize yakın küçük bir kasabada yaşardık. Babam öğretmendi, annem bir fırında çalışırdı. Her sabah annemin getirdiği sıcak ekmekle kahvaltı yapardık. Okuldan sonra arkadaşlarımla sahile gider, akşama kadar yüzerdik. O zamanlar cep telefonu yoktu, annem akşam olunca balkondan adımı bağırırdı. Her yaz büyükannemin köyüne giderdik. Orada tavukları beslerdim, ağaçlardan kiraz toplardım. Akşamları büyükannem bize eski masallar anlatırdı, biz de onun yanında uyurduk. En çok onun yaptığı elmalı turtayı yemeyi severdim. Hiç televizyon izlemezdik ama hiç sıkılmazdık. Bence çok mutlu bir çocukluktu."
              },
              {
                task: "2. Eskiden ve şimdi: Senin hayatın ya da şehrin nasıl değişti?",
                en: "Then and now: how has your life or your city changed?",
                words: ["eskiden", "artık", "hâlâ", "-mazdı"],
                min: 60,
                sample: "Eskiden şehrimde çok az araba vardı, herkes bisiklete binerdi. Artık sokaklar arabalarla dolu ve trafik çok kötü. Eskiden mahallemizde küçük dükkânlar vardı, sahipleri herkesi tanırdı. Artık büyük marketlerden alışveriş yapıyoruz. Ben de değiştim: Eskiden hiç kahve içmezdim, artık her sabah iki fincan içiyorum. Ama hâlâ çocukluk arkadaşlarımla her yaz buluşuyoruz ve eskisi gibi sahilde uzun yürüyüşler yapıyoruz. Bazı şeyler hiç değişmiyor!"
              }
            ]
          }
        ]
      },
      /* ---------------- 4. Ders: -dığında, -mıştı ---------------- */
      {
        title: "Ben Geldiğimde Film Başlamıştı",
        summary: "-dığında / -dığı zaman · -mıştı · çoktan, henüz · Sinema",
        intro: "Ayşe biletleri bir hafta önce almıştı. Seans saat sekizdeydi. Ama Tom yine geç kaldı! <b>Tom sinemaya geldiğinde film çoktan başlamıştı.</b> Bu derste iki yapı öğreneceğiz: <b>-dığında</b> (when) ve geçmişteki bir andan <b>daha önce</b> olan olaylar için <b>-mıştı</b> (had done).",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Film başladı mı?",
            rightText: "Sana söylemiştim!",
            caption: "Tom sinemaya geç geldi. Ayşe onu kapıda bekliyor.",
            setting: "cinema"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Sinema kelimeleri. Örneklerde <b>-dığında</b> ve <b>-mıştı</b>'yı bul.",
            items: [
              { tr: "seans", kind: "isim", en: "showing, screening (time)", ex: "Sinemaya geldiğimizde son seans çoktan başlamıştı.", exEn: "When we got to the cinema, the last showing had already started." },
              { tr: "fragman", kind: "isim", en: "trailer (of a film)", ex: "Fragmanı izlediğimde hemen bilet almak istedim.", exEn: "When I watched the trailer, I immediately wanted to buy a ticket." },
              { tr: "yönetmen", kind: "isim", en: "(film) director", ex: "Yönetmen bu filmi çekmeden önce on yıl beklemişti.", exEn: "The director had waited ten years before making this film." },
              { tr: "oyuncu", kind: "isim", en: "actor, actress; player", ex: "Filmdeki oyuncuların çoğu tiyatrodan geliyor.", exEn: "Most of the actors in the film come from the theatre." },
              { tr: "başrol", kind: "isim", en: "leading role", ex: "Başrolü oynayan oyuncu daha önce hiç film çekmemişti.", exEn: "The actor playing the lead had never made a film before." },
              { tr: "altyazı", kind: "isim", en: "subtitles", ex: "Türkçe altyazıyla izlediğimde daha çok kelime öğreniyorum.", exEn: "When I watch with Turkish subtitles, I learn more words." },
              { tr: "dublaj", kind: "isim", en: "dubbing", ex: "Çocuklar için filmin dublajlı seansını seçtik.", exEn: "We chose the dubbed showing of the film for the children." },
              { tr: "patlamış mısır", kind: "isim", en: "popcorn", ex: "Ben geldiğimde patlamış mısırın yarısı bitmişti!", exEn: "When I arrived, half the popcorn had already gone!" },
              { tr: "sahne", kind: "isim", en: "scene; stage", ex: "Filmin en güzel sahnesini kaçırdım.", exEn: "I missed the best scene of the film." },
              { tr: "izleyici", kind: "isim", en: "viewer; audience", ex: "Film bittiğinde bütün izleyiciler ayağa kalktı.", exEn: "When the film ended, the whole audience stood up." },
              { tr: "gerilim", kind: "isim", en: "suspense, tension (gerilim filmi = thriller)", ex: "Gerilim filmlerini izlediğimde gece uyuyamıyorum.", exEn: "When I watch thrillers, I can't sleep at night." },
              { tr: "henüz", kind: "zarf", en: "yet; just", ex: "Vardığımızda film henüz başlamamıştı.", exEn: "When we arrived, the film hadn't started yet." }
            ]
          },
          {
            type: "table",
            title: "-dığında: ... yaptığım zaman",
            intro: "2. dersteki <b>-dık + iyelik</b>'e <b>-da / -de</b> ekleriz: geldiğim + de = geldiğim<b>de</b>. Anlamı: <i>when I came / when I come</i>. Uzun şekli de var: <b>geldiğim zaman</b>.",
            head: ["Kişi", "gelmek", "bakmak"],
            rows: [
              ["ben", "geldiğim<b>de</b>", "baktığım<b>da</b>"],
              ["sen", "geldiğin<b>de</b>", "baktığın<b>da</b>"],
              ["o", "geldiğin<b>de</b>", "baktığın<b>da</b>"],
              ["biz", "geldiğimiz<b>de</b>", "baktığımız<b>da</b>"],
              ["siz", "geldiğiniz<b>de</b>", "baktığınız<b>da</b>"],
              ["onlar", "geldikleri<b>nde</b>", "baktıkları<b>nda</b>"]
            ]
          },
          {
            type: "note",
            title: "-ınca mı, -dığında mı?",
            text: "A2'de <b>-ınca</b> öğrendik: Eve gel<b>ince</b> yemek yedim. Kişi eki yok.<br><b>-dığında</b> kişiyi açıkça söyler. Bu yüzden iki cümlenin öznesi farklı olunca çok kullanışlı:<br><b>Ben</b> eve geldiğimde <b>annem</b> yemek yapıyordu.<br>Gelecek için de kullanırız: İstanbul'a geldiğin<b>de</b> beni ara! (when you come)<br>İsim ve sıfatlarla: çocuk <b>olduğumda</b>, hasta <b>olduğunda</b>, Türkiye'de <b>olduğumuzda</b>."
          },
          {
            type: "table",
            title: "-mıştı: geçmişin geçmişi",
            intro: "Geçmişte iki olay var. <b>Daha önce</b> olana <b>-mış + -tı</b> ekleriz.<br>1. Film saat <b>8.00</b>'de başladı. 2. Tom <b>8.20</b>'de geldi.<br>→ Tom geldiğinde film <b>başlamıştı</b>. (The film <i>had started</i>.)",
            head: ["Kişi", "Olumlu", "Olumsuz"],
            rows: [
              ["ben", "gelmiş<b>tim</b>", "gelmemiş<b>tim</b>"],
              ["sen", "gelmiş<b>tin</b>", "gelmemiş<b>tin</b>"],
              ["o", "gelmiş<b>ti</b>", "gelmemiş<b>ti</b>"],
              ["biz", "gelmiş<b>tik</b>", "gelmemiş<b>tik</b>"],
              ["siz", "gelmiş<b>tiniz</b>", "gelmemiş<b>tiniz</b>"],
              ["onlar", "gelmiş<b>lerdi</b>", "gelmemiş<b>lerdi</b>"]
            ]
          },
          {
            type: "note",
            title: "Soru",
            text: "Soruda <b>mı</b> araya girer: gelmiş <b>miydin</b>? başlamış <b>mıydı</b>?<br>– Sen geldiğinde film başlamış mıydı? – Evet, başlamıştı. / Hayır, henüz başlamamıştı."
          },
          {
            type: "table",
            title: "Fark nerede?",
            wrap: true,
            head: ["Cümle", "Ne oldu?"],
            rows: [
              ["Ben geldiğimde film <b>başladı</b>.", "Ben geldim ve <b>o anda</b> film başladı."],
              ["Ben geldiğimde film <b>başlamıştı</b>.", "Film <b>daha önce</b> başladı. Ben geldiğimde devam ediyordu."],
              ["Ben geldiğimde film <b>başlıyordu</b>.", "Tam o sırada ilk dakikalar oynuyordu; film başlıyordu."]
            ]
          },
          {
            type: "table",
            title: "çoktan, henüz, daha önce hiç",
            head: ["Kalıp", "Örnek", "İngilizce"],
            rows: [
              ["<b>çoktan</b> + -mıştı", "Geldiğimde film <b>çoktan</b> başlamıştı.", "had <b>already</b> started"],
              ["<b>henüz</b> + -mamıştı", "Geldiğimde film <b>henüz</b> başlamamıştı.", "hadn't started <b>yet</b>"],
              ["<b>daha önce hiç</b> + -mamıştı", "O güne kadar <b>hiç</b> Türk filmi izlememiştim.", "I had <b>never</b> watched a Turkish film <b>before</b>"],
              ["<b>zaten</b> + -mıştı", "Bilet alma, ben <b>zaten</b> almıştım.", "I had <b>already</b> bought it anyway"]
            ]
          },
          {
            type: "table",
            title: "Günlük konuşmada -mıştı",
            intro: "Konuşmada <b>-mıştı</b>'yı “hatırlatma” için de çok kullanırız.",
            wrap: true,
            head: ["Kalıp", "İngilizce"],
            rows: [
              ["<b>Sana söylemiştim!</b> · <b>Ben demiştim!</b>", "I told you (so)!"],
              ["Geçen hafta <b>nerede kalmıştık</b>?", "Where were we (last week)?"],
              ["Aaa, <b>unutmuştum</b>!", "Oh, I'd forgotten!"],
              ["Adın neydi? Bana <b>söylemiştin</b> ama…", "What was your name? You told me, but…"],
              ["Bu filmi daha önce <b>izlemiş miydik</b>?", "Had we seen this film before?"]
            ]
          },
          {
            type: "table",
            title: "Sinemada",
            wrap: true,
            head: ["Soru", "Cevap"],
            rows: [
              ["Bu filmin kaçta seansı var?", "Altıda, sekizde ve on buçukta."],
              ["Altyazılı mı, dublajlı mı?", "Sekiz seansı altyazılı, diğerleri dublajlı."],
              ["Başrolde kim var?", "Çok ünlü bir tiyatro oyuncusu."],
              ["Fragmanı izledin mi?", "Evet, çok etkileyiciydi!"],
              ["Ön sıra mı, arka sıra mı?", "Ortalar en iyisi."],
              ["Film nasıldı?", "Harika! Ama sonunu söylemeyeceğim!"]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Geç kalan Tom",
            left: "ayse",
            lines: [
              { who: "tom", tr: "Özür dilerim, çok geç kaldım! Film başladı mı?", en: "I'm sorry, I'm really late! Has the film started?" },
              { who: "ayse", tr: "Sana söylemiştim: Seans saat sekizde! Şimdi sekizi yirmi geçiyor.", en: "I told you: the showing is at eight! It's twenty past eight now." },
              { who: "tom", tr: "Biliyorum ama istasyona geldiğimde metro çoktan gitmişti. Bir sonrakini yirmi dakika bekledim.", en: "I know, but when I got to the station the metro had already left. I waited twenty minutes for the next one." },
              { who: "ayse", tr: "Neyse, hadi sessizce girelim.", en: "Anyway, let's go in quietly." },
              { who: "tom", tr: "Ayşe, ben hiçbir şey anlamadım! Kadın neden ağlıyordu? O adam kimdi?", en: "Ayşe, I didn't understand anything! Why was the woman crying? Who was that man?" },
              { who: "ayse", tr: "Çünkü sen geldiğinde en önemli sahne çoktan bitmişti! Filmin başında adam kadına bir mektup yazmıştı. Ama mektup hiç gelmemişti.", en: "Because when you arrived, the most important scene had already finished! At the beginning the man had written the woman a letter. But the letter had never arrived." },
              { who: "tom", tr: "Ah, o yüzden! Peki sonra?", en: "Ah, that's why! And then?" },
              { who: "ayse", tr: "Kadın yıllarca beklemiş. Sonunda başka biriyle evlendiğinde mektup geldi!", en: "The woman waited for years. In the end, when she married someone else, the letter arrived!" },
              { who: "tom", tr: "Ne kadar hüzünlü! Yönetmen kim?", en: "How sad! Who's the director?" },
              { who: "ayse", tr: "Genç bir kadın yönetmen, bu onun ilk filmi. Fragmanı izlediğimde hemen bilet almıştım.", en: "A young woman director, it's her first film. When I watched the trailer, I bought tickets right away." },
              { who: "tom", tr: "Oyuncular da çok iyiydi. Başroldeki kadını daha önce hiç görmemiştim.", en: "The actors were great too. I'd never seen the woman in the lead before." },
              { who: "ayse", tr: "O aslında bir tiyatro oyuncusu. Onu ilk kez sahnede gördüğümde on beş yaşındaydım!", en: "She's actually a stage actress. When I first saw her on stage, I was fifteen!" },
              { who: "tom", tr: "Neyse ki Türkçe altyazı vardı. Anlamadığım kelimeleri okuyabildim.", en: "Luckily there were Turkish subtitles. I could read the words I didn't understand." },
              { who: "ayse", tr: "Bir dahaki sefere zamanında gel, lütfen!", en: "Next time please come on time!" },
              { who: "tom", tr: "Söz! Ama sen de beni beklemedin: Ben geldiğimde patlamış mısırın yarısı bitmişti!", en: "Promise! But you didn't wait for me either: when I arrived, half the popcorn was already gone!" },
              { who: "ayse", tr: "Ne yapayım, seni beklerken çok acıkmıştım!", en: "What can I do, I'd got really hungry waiting for you!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Yazlık sinemada bir gece",
            intro: "Marie blogunda Türkiye'deki ilk yazlık sinema deneyimini anlatıyor. Bütün <b>-mıştı</b>'ları ve <b>-dığında</b>'ları bul!",
            paragraphs: [
              { tr: "Geçen yaz Bodrum'da ilk kez bir yazlık sinemaya gittim. Yazlık sinema, açık havada, bir bahçede film izlediğiniz bir sinema. O güne kadar hiç açık havada film izlememiştim.", en: "Last summer in Bodrum I went to an open-air cinema for the first time. A ‘yazlık sinema’ is a cinema where you watch films outdoors in a garden. Until that day I had never watched a film in the open air." },
              { tr: "Sinemaya vardığımızda güneş henüz batmamıştı. Bahçede tahta sandalyeler vardı, ağaçların arasında büyük beyaz bir perde duruyordu. Küçük bir çocuk elinde bir tepsiyle dolaşıyor, çekirdek ve gazoz satıyordu.", en: "When we arrived at the cinema, the sun hadn't set yet. There were wooden chairs in the garden and a big white screen stood between the trees. A little boy was walking around with a tray, selling sunflower seeds and fizzy drinks." },
              { tr: "Film başladığında herkes sustu. Eski bir Türk komedisiydi. Ben her şeyi anlamadım ama izleyiciler çok gülüyordu, ben de onlarla güldüm. Yanımdaki yaşlı teyze bu filmi daha önce en az on kez izlemişti, bütün cümleleri ezbere biliyordu!", en: "When the film started, everyone went quiet. It was an old Turkish comedy. I didn't understand everything, but the audience was laughing a lot, and I laughed with them. The old lady next to me had seen the film at least ten times before; she knew every line by heart!" },
              { tr: "Filmin ortasında elektrikler kesildi! Kimse kızmadı. Herkes çekirdek yemeye devam etti, bir genç gitarını çıkarıp şarkı söylemeye başladı. Elektrik yarım saat sonra geldiğinde bütün sinema hep birlikte şarkı söylüyordu. Eve döndüğümde saat gece ikiydi. Filmin sonunu hâlâ bilmiyorum ama o geceyi hiç unutmayacağım.", en: "In the middle of the film the power went out! Nobody got angry. Everyone kept eating sunflower seeds, and a young man took out his guitar and started singing. When the power came back half an hour later, the whole cinema was singing together. When I got home it was two in the morning. I still don't know how the film ends, but I'll never forget that night." }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Marie daha önce açık havada film izlemiş miydi?", options: ["Hayır, hiç izlememişti.", "Evet, birkaç kez izlemişti.", "Evet, Fransa'da izlemişti."], answer: "Hayır, hiç izlememişti." },
              { q: "Sinemaya vardıklarında güneş batmış mıydı?", options: ["Hayır, henüz batmamıştı.", "Evet, çoktan batmıştı.", "Metinde yazmıyor."], answer: "Hayır, henüz batmamıştı." },
              { q: "Yanındaki teyze filmi kaç kez izlemişti?", options: ["En az on kez", "Bir kez", "Hiç"], answer: "En az on kez" },
              { q: "Elektrik geldiğinde izleyiciler ne yapıyordu?", options: ["Hep birlikte şarkı söylüyordu.", "Eve gidiyordu.", "Kızıyordu."], answer: "Hep birlikte şarkı söylüyordu." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: -dığında",
            intro: "Parantezdeki kişiye göre doğru eki seç.",
            items: [
              { word: "gel", after: "(ben)", options: ["-diğimde", "-dığımda", "-diğinde"], answer: "-diğimde" },
              { word: "ara", after: "(sen)", options: ["-dığında", "-diğinde", "-dığımda"], answer: "-dığında" },
              { word: "gör", after: "(o)", options: ["-düğünde", "-duğunda", "-diğinde"], answer: "-düğünde" },
              { word: "otur", after: "(biz)", options: ["-duğumuzda", "-dığımızda", "-duğunuzda"], answer: "-duğumuzda" },
              { word: "git", after: "(siz)", options: ["-diğinizde", "-tiğinizde", "-tığınızda"], answer: "-tiğinizde" },
              { word: "bak", after: "(onlar)", options: ["-tıklarında", "-dıklarında", "-tıkları"], answer: "-tıklarında" },
              { word: "iç", after: "(ben)", options: ["-tiğimde", "-diğimde", "-tığımda"], answer: "-tiğimde" },
              { word: "başla", after: "(film)", options: ["-dığında", "-tığında", "-dığımda"], answer: "-dığında" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Ben geldiğimde film çoktan ___.", options: ["başlamıştı", "başlayacak", "başlıyor"], answer: "başlamıştı" },
              { q: "Sinemaya vardığımızda film henüz ___.", options: ["başlamamıştı", "başlamıştı", "başlamaz"], answer: "başlamamıştı" },
              { q: "O güne kadar hiç Türk filmi ___.", options: ["izlememiştim", "izlemiyorum", "izlemeyeceğim"], answer: "izlememiştim" },
              { q: "Sana ___! Seans sekizde!", options: ["söylemiştim", "söyleyeceğim", "söylüyorum"], answer: "söylemiştim" },
              { q: "Ben eve ___ annem yemek yapıyordu.", options: ["geldiğimde", "geldiğinde", "geldiğim"], answer: "geldiğimde" },
              { q: "Tom ___, film başlamıştı.", options: ["geldiğinde", "geldiğimde", "geldiklerinde"], answer: "geldiğinde" },
              { q: "İstanbul'a geldiğinde beni ___!", options: ["ara", "aradın", "aramıştın"], answer: "ara" },
              { q: "İstasyona vardığımızda tren çoktan ___.", options: ["gitmişti", "gidiyor", "gider"], answer: "gitmişti" },
              { q: "Öğretmen: “Geçen hafta nerede ___?”", options: ["kalmıştık", "kalacağız", "kalıyoruz"], answer: "kalmıştık" },
              { q: "Küçük ___ çok utangaçtım.", options: ["olduğumda", "olduğunda", "oldum"], answer: "olduğumda" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Filmin kısa tanıtım videosu: ___", options: ["fragman", "seans", "dublaj"], answer: "fragman" },
              { q: "Filmi yöneten kişi: ___", options: ["yönetmen", "oyuncu", "izleyici"], answer: "yönetmen" },
              { q: "Filmdeki en önemli rol: ___", options: ["başrol", "sahne", "seans"], answer: "başrol" },
              { q: "Ekranın altındaki yazılar: ___", options: ["altyazı", "dublaj", "fragman"], answer: "altyazı" },
              { q: "Yabancı filmde oyuncular Türkçe konuşuyor: ___", options: ["dublaj", "altyazı", "gerilim"], answer: "dublaj" },
              { q: "Filmi izleyen kişiler: ___", options: ["izleyiciler", "yönetmenler", "oyuncular"], answer: "izleyiciler" },
              { q: "Film saatlerinden biri: ___", options: ["seans", "sahne", "başrol"], answer: "seans" },
              { q: "Çok heyecanlı, korkutucu bir film: ___ filmi", options: ["gerilim", "dublaj", "fragman"], answer: "gerilim" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Filmler ve anılar",
            intro: "Cevaplarında <b>-dığında</b> ve <b>-mıştı</b> kullan.",
            items: [
              { q: "En son ne zaman sinemaya gittin? Ne izledin?", sample: "Geçen ay gittim. Bir gerilim filmi izledim, çok korkmuştum!", en: "When did you last go to the cinema? What did you see?" },
              { q: "Filmleri altyazılı mı, dublajlı mı izlersin? Neden?", sample: "Altyazılı izlerim çünkü oyuncuların gerçek sesini duymak istiyorum.", en: "Do you watch films with subtitles or dubbed? Why?" },
              { q: "Bir yere geç kaldığın bir günü anlat. Oraya vardığında ne olmuştu?", sample: "Havalimanına vardığımda uçağım çoktan kalkmıştı!", en: "Tell about a day you were late. When you got there, what had happened?" },
              { q: "Türkiye'ye ilk geldiğinde Türkçe biliyor muydun?", sample: "Hayır! Türkiye'ye ilk geldiğimde sadece merhaba demeyi öğrenmiştim.", en: "When you first came to Turkey, did you know Turkish?" },
              { q: "Bu yıl ilk kez yaptığın bir şey var mı? Daha önce hiç yapmamış mıydın?", sample: "Bu yıl ilk kez kayak yaptım. Daha önce hiç denememiştim.", en: "Is there something you did for the first time this year?" },
              { q: "Küçük olduğunda en sevdiğin film hangisiydi?", sample: "Küçük olduğumda en sevdiğim film bir çizgi filmdi.", en: "What was your favourite film when you were little?" },
              { q: "Bu sabah evden çıktığında hava nasıldı?", sample: "Evden çıktığımda yağmur henüz başlamamıştı.", en: "What was the weather like when you left home this morning?" },
              { q: "Hiç bir filmin sonunu kaçırdın mı? Ne olmuştu?", sample: "Evet, uçakta film izlerken uçak inmişti ve ekran kapanmıştı!", en: "Have you ever missed the end of a film? What had happened?" },
              { q: "Seni çok etkileyen bir sahneyi anlat.", sample: "Kahramanın yıllar sonra annesini bulduğu sahnede çok ağlamıştım.", en: "Describe a scene that affected you a lot." },
              { q: "Oyun: Öğretmenin bir film anlatsın, sen hangi film olduğunu bul!", sample: "Bir adam bir adaya düşmüştü ve yıllarca yalnız yaşamıştı… Bu film hangisi?", en: "Game: your teacher describes a film and you guess which one!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-dığında</b>, <b>-mıştı</b>, <b>çoktan</b> ve <b>henüz</b> kullan.",
            items: [
              {
                task: "1. Geç kaldığın ya da kötü giden bir günü anlat. Oraya vardığında neler olmuştu?",
                en: "Describe a day you were late or a day that went badly. When you got there, what had happened?",
                words: ["vardığımda", "çoktan", "henüz", "-mıştı", "sana söylemiştim"],
                min: 70,
                sample: "Geçen yıl en iyi arkadaşımın düğünü vardı. O sabah alarmım çalmamıştı, uyandığımda saat on biri geçiyordu! Hemen giyindim ve bir taksiye bindim. Ama yolda büyük bir trafik vardı. Düğün salonuna vardığımda nikâh çoktan bitmişti. Arkadaşım beni görünce güldü: “Sana söylemiştim, iki alarm kur!” Neyse ki gelin ve damat pastayı henüz kesmemişti. Ben de en azından pastayı ve halayı kaçırmadım. O günden sonra önemli günlerden önce her zaman iki alarm kuruyorum ve bir saat erken çıkıyorum."
              },
              {
                task: "2. Son izlediğin bir film hakkında kısa bir yorum yaz. Yönetmen, oyuncular, en sevdiğin sahne…",
                en: "Write a short review of the last film you watched: director, actors, your favourite scene…",
                words: ["yönetmen", "başrol", "sahne", "izleyici", "bence"],
                min: 70,
                sample: "Geçen hafta genç bir yönetmenin ilk filmini izledim. Film, İstanbul'da yaşayan yaşlı bir kadının hikâyesini anlatıyor. Başroldeki oyuncu daha önce hiç film çekmemişti ama çok başarılıydı. En sevdiğim sahne, kadının eski bir mektubu bulduğu sahneydi. Ben izlediğimde bütün izleyiciler ağlıyordu. Fragmanını izlediğimde biraz sıkıcı olacak sandım ama çok sürükleyiciydi. Tek bir sorunu var: Film biraz uzun, tam iki buçuk saat! Ama yine de bence herkes bu filmi izlemeli, özellikle altyazılı seansta. Türkçe öğrenenler için de çok iyi bir film çünkü oyuncular yavaş ve net konuşuyor."
              }
            ]
          }
        ]
      },
      /* ---------------- 5. Ders: Dolaylı anlatım ---------------- */
      {
        title: "Müdür Toplantıda Ne Dedi?",
        summary: "Dolaylı anlatım: -dığını / -acağını söyledi · -mesini istedi · diye sordu · İş hayatı",
        intro: "Pazartesi sabahı ofiste önemli bir toplantı vardı ama Tom dişçideydi. Şimdi iş arkadaşı Zeynep ona her şeyi anlatıyor: <b>Müdür emekli olacağını söyledi!</b> Bu derste başkalarının sözlerini aktarmayı öğreneceğiz. Bunun adı <b>dolaylı anlatım</b> (reported speech).",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "zeynep",
            leftText: "Müdür ne dedi?",
            rightText: "Emekli olacağını söyledi!",
            caption: "Tom toplantıyı kaçırdı. Zeynep ona müdürün sözlerini anlatıyor.",
            setting: "office"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "İş hayatı ve “söz” kelimeleri. Örneklerde birinin sözlerini nasıl aktardığımıza dikkat et.",
            items: [
              { tr: "müdür", kind: "isim", en: "manager, director, head", ex: "Müdür bize çok önemli bir haberi olduğunu söyledi.", exEn: "The manager told us she had some very important news." },
              { tr: "iş arkadaşı", kind: "isim", en: "colleague, co-worker", ex: "İş arkadaşım Zeynep, toplantıda müdürün ne dediğini bana anlattı.", exEn: "My colleague Zeynep told me what the manager said in the meeting." },
              { tr: "sunum", kind: "isim", en: "presentation (sunum yapmak = to give a presentation)", ex: "Müdür cuma günü bir sunum yapmamı istedi.", exEn: "The manager asked me to give a presentation on Friday." },
              { tr: "mesai", kind: "isim", en: "working hours (fazla mesai = overtime)", ex: "Zeynep bu hafta her gün fazla mesai yapacağını söyledi.", exEn: "Zeynep said she would do overtime every day this week." },
              { tr: "zam", kind: "isim", en: "pay rise; price increase", ex: "Müdür yılbaşında herkese zam yapacağını söyledi. Ama ekmeğe de zam geldi!", exEn: "The manager said she'd give everyone a pay rise at New Year. But bread has gone up too!" },
              { tr: "mazeret", kind: "isim", en: "excuse, (valid) reason", ex: "Tom'un mazereti vardı: Dişçiye gideceğini bir hafta önce söylemişti.", exEn: "Tom had an excuse: he had said a week earlier that he'd be going to the dentist." },
              { tr: "emekli", kind: "sıfat / isim", en: "retired; pensioner (emekli olmak = to retire)", ex: "Müdürümüz yaz sonunda emekli olacağını söyledi.", exEn: "Our manager said she would retire at the end of the summer." },
              { tr: "söz vermek", kind: "fiil", en: "to promise (+ -a)", ex: "Babam bu yaz beni denize götüreceğine söz verdi.", exEn: "My dad promised he'd take me to the seaside this summer." },
              { tr: "bahsetmek", kind: "fiil", en: "to mention, talk about (+ -dan)", ex: "Ayşe dün bana yeni işinden bahsetti.", exEn: "Yesterday Ayşe told me about her new job." },
              { tr: "iddia etmek", kind: "fiil", en: "to claim", ex: "Komşum dün gece gökyüzünde bir UFO gördüğünü iddia ediyor!", exEn: "My neighbour claims he saw a UFO in the sky last night!" },
              { tr: "istifa etmek", kind: "fiil", en: "to resign, quit (a job)", ex: "Herkes Kerem'in istifa edeceğini söylüyor ama bu sadece bir dedikodu.", exEn: "Everyone says Kerem is going to resign, but it's just gossip." },
              { tr: "duyurmak", kind: "fiil", en: "to announce", ex: "Müdür toplantıda yeni bir ofise taşınacağımızı duyurdu.", exEn: "The manager announced at the meeting that we would move to a new office." }
            ]
          },
          {
            type: "note",
            title: "İki yol: dedi ve söyledi",
            text: "Birinin sözünü iki şekilde aktarırız:<br>1. <b>Doğrudan:</b> Sözü olduğu gibi söyleriz ve sonuna <b>dedi</b> ekleriz.<br>Müdür: “Emekli olacağım.” → Müdür “<b>Emekli olacağım</b>” <b>dedi</b>.<br>2. <b>Dolaylı:</b> Fiili isim gibi yaparız ve <b>söyledi</b> deriz.<br>Müdür <b>emekli olacağını söyledi</b>. (She said she would retire.)<br>Konuşmada ikisini de çok kullanırız. Yazıda ve resmî dilde dolaylı anlatım daha yaygın."
          },
          {
            type: "table",
            title: "-dığını / -acağını söyledi",
            intro: "2. derste <b>-dık / -acak + iyelik</b> öğrendik (geldiği, geleceği). Şimdi sonuna <b>-ı</b> (belirtme eki) ekliyoruz: geldiği + n + <b>i</b> = geldiğ<b>ini</b>.",
            wrap: true,
            head: ["Doğrudan", "Dolaylı"],
            rows: [
              ["“Dün çok çalıştım.” dedi.", "Dün çok çalıştı<b>ğını</b> söyledi."],
              ["“Her gün spor yapıyorum.” dedi.", "Her gün spor yaptı<b>ğını</b> söyledi."],
              ["“Yarın geleceğim.” dedi.", "Yarın gele<b>ceğini</b> söyledi."],
              ["“Gelmeyeceğim.” dedi.", "Gelme<b>yeceğini</b> söyledi."],
              ["“Yorgunum.” dedi.", "Yorgun <b>olduğunu</b> söyledi."],
              ["“Arabam yok.” dedi.", "Arabası <b>olmadığını</b> söyledi."]
            ]
          },
          {
            type: "note",
            title: "Dikkat: Zaman kaymaz!",
            text: "İngilizcede <i>He said he <b>was</b> tired</i> deriz; zaman değişir. Türkçede böyle bir değişiklik yok.<br><b>-dık</b> = şimdi ve geçmiş: yaptığını (he does / did), çalıştığını (he works / worked).<br><b>-acak</b> = gelecek: geleceğini (he will come).<br>İsim ve sıfatlarla <b>olmak</b> kullanırız: yorgun <b>olduğunu</b>, öğretmen <b>olduğunu</b>, evde <b>olduğunu</b>."
          },
          {
            type: "table",
            title: "Kim yaptı? Kişiye göre",
            intro: "Sözü kimin hakkında söylüyorsak iyelik eki ona göre değişir.<br>Ben ona <b>geleceğimi</b> söyledim. · O bana <b>geleceğini</b> söyledi.",
            head: ["Kişi", "-dık + ı", "-acak + ı"],
            rows: [
              ["ben", "geldiğ<b>imi</b>", "geleceğ<b>imi</b>"],
              ["sen", "geldiğ<b>ini</b>", "geleceğ<b>ini</b>"],
              ["o", "geldiğ<b>ini</b>", "geleceğ<b>ini</b>"],
              ["biz", "geldiğ<b>imizi</b>", "geleceğ<b>imizi</b>"],
              ["siz", "geldiğ<b>inizi</b>", "geleceğ<b>inizi</b>"],
              ["onlar", "geldik<b>lerini</b>", "gelecek<b>lerini</b>"]
            ]
          },
          {
            type: "table",
            title: "Hangi fiil, hangi ek?",
            intro: "Çoğu fiil <b>-ı</b> ister. Ama bazı fiiller başka bir ek ister!",
            wrap: true,
            head: ["Fiil", "Ek", "Örnek"],
            rows: [
              ["söylemek, anlatmak, duyurmak, iddia etmek", "<b>-ı</b>", "Taşınacağımız<b>ı</b> duyurdu."],
              ["söz vermek", "<b>-a</b>", "Yardım edeceğin<b>e</b> söz verdi."],
              ["bahsetmek", "<b>-dan</b>", "Yeni bir iş bulduğun<b>dan</b> bahsetti."],
              ["sormak", "<b>-ı</b>", "Nerede oturduğumu sordu."]
            ]
          },
          {
            type: "table",
            title: "İstekler ve emirler: -mesini istedi",
            intro: "Emir ve ricaları aktarırken fiile <b>-ma / -me + iyelik + -ı</b> ekleriz ve <b>istedi</b> ya da <b>söyledi</b> deriz. (Bu eki 14. derste daha ayrıntılı göreceğiz.)<br>Müdür: “Sunum hazırla!” → Müdür sunum <b>hazırlamamı istedi</b>.",
            head: ["Kişi", "gelmek", "beklemek"],
            rows: [
              ["ben", "gel<b>memi</b>", "bekle<b>memi</b>"],
              ["sen", "gel<b>meni</b>", "bekle<b>meni</b>"],
              ["o", "gel<b>mesini</b>", "bekle<b>mesini</b>"],
              ["biz", "gel<b>memizi</b>", "bekle<b>memizi</b>"],
              ["siz", "gel<b>menizi</b>", "bekle<b>menizi</b>"],
              ["onlar", "gel<b>melerini</b>", "bekle<b>melerini</b>"]
            ]
          },
          {
            type: "table",
            title: "Emirden isteğe",
            wrap: true,
            head: ["Doğrudan", "Dolaylı"],
            rows: [
              ["Müdür bana: “Sunumu cuma günü yap.”", "Müdür sunumu cuma günü <b>yapmamı istedi</b>."],
              ["Doktor Tom'a: “Az kahve için.”", "Doktor Tom'a az kahve <b>içmesini söyledi</b>."],
              ["Öğretmen bize: “Kitabı okuyun.”", "Öğretmen kitabı <b>okumamızı istedi</b>."],
              ["Annem bana: “Geç kalma!”", "Annem geç <b>kalmamamı</b> söyledi. (kal + <b>ma</b> + <b>ma</b> + m + ı)"]
            ]
          },
          {
            type: "table",
            title: "Soruları aktarmak",
            intro: "Soru kelimesi varsa: <b>-dığını / -acağını sordu</b>.<br>Evet/hayır sorusuysa: <b>-ıp -madığını sordu</b> (A2'deki -ıp ekiyle).",
            wrap: true,
            head: ["Doğrudan", "Dolaylı"],
            rows: [
              ["“Nerede oturuyorsun?”", "Nerede <b>oturduğumu</b> sordu."],
              ["“Ne zaman geleceksin?”", "Ne zaman <b>geleceğimi</b> sordu."],
              ["“Kahve içtin mi?”", "Kahve <b>içip içmediğimi</b> sordu."],
              ["“Yarın gelecek misin?”", "Yarın <b>gelip gelmeyeceğimi</b> sordu."]
            ]
          },
          {
            type: "note",
            title: "Konuşmada en kolay yol: diye",
            text: "Günlük konuşmada sorular ve emirler için çoğu zaman <b>diye</b> kullanırız. Cümle hiç değişmez!<br>“Saat kaç?” <b>diye sordu</b>. · “Dikkat et!” <b>diye bağırdı</b>. · “Yarın gelir misin?” <b>diye</b> bir mesaj attı.<br>Arkadaşlar arasında <b>dedi ki</b> da çok yaygın: Bana <b>dedi ki</b> “Yarın gelmiyorum.”"
          },
          {
            type: "table",
            title: "Konuşmada sık duyacakların",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["<b>Ne dedi?</b> · <b>Ne diyor?</b>", "What did he say? · What is she saying?"],
              ["Bana <b>dedi ki</b>…", "He told me that…"],
              ["<b>Duyduğuma göre</b> Kerem istifa ediyor.", "From what I've heard, Kerem is quitting."],
              ["<b>Kim söyledi</b> bunu?", "Who said that?"],
              ["– <b>Söz mü?</b> – <b>Söz!</b>", "– Promise? – Promise!"],
              ["<b>Aramızda kalsın</b> ama…", "Between you and me…"]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Toplantıda neler oldu?",
            left: "tom",
            lines: [
              { who: "zeynep", tr: "Günaydın Tom! Dişin nasıl?", en: "Good morning, Tom! How's your tooth?" },
              { who: "tom", tr: "Daha iyi, teşekkürler. Ama dünkü toplantıyı kaçırdım. Müdür ne dedi?", en: "Better, thanks. But I missed yesterday's meeting. What did the manager say?" },
              { who: "zeynep", tr: "Çok şey oldu! Önce Leyla Hanım yaz sonunda emekli olacağını duyurdu.", en: "A lot happened! First, Leyla Hanım announced that she'll retire at the end of the summer." },
              { who: "tom", tr: "Ciddi misin? Neden?", en: "Are you serious? Why?" },
              { who: "zeynep", tr: "Otuz yıldır çalıştığını ve artık torunlarıyla daha çok vakit geçirmek istediğini söyledi.", en: "She said she has been working for thirty years and now wants to spend more time with her grandchildren." },
              { who: "tom", tr: "Peki, yeni müdür kim olacak?", en: "So who's going to be the new manager?" },
              { who: "zeynep", tr: "Bunu söylemedi. Sadece yeni müdürün şirketin içinden olacağını söyledi.", en: "She didn't say. She only said the new manager would be someone from inside the company." },
              { who: "tom", tr: "Başka ne dedi?", en: "What else did she say?" },
              { who: "zeynep", tr: "İyi bir haber var: Ocak ayında herkese zam yapacağına söz verdi!", en: "There's good news: she promised to give everyone a pay rise in January!" },
              { who: "tom", tr: "Harika! Ya kötü haber?", en: "Great! And the bad news?" },
              { who: "zeynep", tr: "Bu ay çok iş var. Herkesin cumartesi günleri de fazla mesai yapmasını istedi.", en: "There's a lot of work this month. She asked everyone to do overtime on Saturdays too." },
              { who: "tom", tr: "Eyvah! Benden de bahsetti mi?", en: "Oh no! Did she mention me too?" },
              { who: "zeynep", tr: "Evet. Neden toplantıda olmadığını sordu. Ben de dişçide olduğunu söyledim. Merak etme, mazeretin vardı.", en: "Yes. She asked why you weren't at the meeting. I told her you were at the dentist. Don't worry, you had an excuse." },
              { who: "tom", tr: "Oh, iyi.", en: "Oh, good." },
              { who: "zeynep", tr: "Ama… cuma günü yeni proje hakkında bir sunum yapmanı istedi.", en: "But… she asked you to give a presentation about the new project on Friday." },
              { who: "tom", tr: "Cuma mı? Sadece üç günüm var!", en: "Friday? I've only got three days!" },
              { who: "zeynep", tr: "Merak etme, sana yardım edeceğim. Söz! Bir de… aramızda kalsın ama Kerem istifa edeceğini söylüyor.", en: "Don't worry, I'll help you. Promise! And also… between you and me, Kerem says he's going to resign." },
              { who: "tom", tr: "Kerem mi? O her ay istifa edeceğini söylüyor!", en: "Kerem? He says he's going to resign every month!" },
              { who: "zeynep", tr: "Haklısın. Geçen ay da başka bir şirketten çok iyi bir teklif aldığını iddia etmişti.", en: "You're right. Last month he had also claimed he got a really good offer from another company." },
              { who: "tom", tr: "Sonra ne oldu?", en: "And then what happened?" },
              { who: "zeynep", tr: "Hiçbir şey! Hâlâ burada, hâlâ yanımdaki masada oturuyor!", en: "Nothing! He's still here, still sitting at the desk next to me!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Kulaktan kulağa",
            intro: "Zeynep, ofiste geçen hafta olan komik bir olayı anlatıyor. Bütün dolaylı anlatımları bul!",
            paragraphs: [
              { tr: "Çocukken hepimiz kulaktan kulağa oyununu oynadık. Birinci kişi yanındakinin kulağına bir cümle fısıldar, o da duyduğu cümleyi bir sonraki kişiye söyler. Son kişi cümleyi yüksek sesle söylediğinde herkes güler, çünkü cümle çoğu zaman tamamen değişir.", en: "As children we all played the telephone game. The first person whispers a sentence into the ear of the person next to them, and that person tells what they heard to the next person. When the last person says the sentence out loud, everyone laughs, because the sentence has usually changed completely." },
              { tr: "Geçen hafta bizim ofiste de böyle bir şey oldu. Pazartesi sabahı müdürümüz Leyla Hanım, sekreteri Aslı'ya o gün dişçiye gideceğini ve öğleden sonra ofise gelmeyeceğini söyledi.", en: "Last week something like this happened in our office too. On Monday morning our manager Leyla Hanım told her secretary Aslı that she was going to the dentist that day and wouldn't come to the office in the afternoon." },
              { tr: "Aslı bunu Kerem'e anlattı. Ama Kerem onu iyi dinlememişti. Öğle yemeğinde herkese Leyla Hanım'ın hasta olduğunu ve uzun bir süre gelmeyeceğini söyledi.", en: "Aslı told Kerem. But Kerem hadn't listened to her properly. At lunch he told everyone that Leyla Hanım was ill and wouldn't be coming in for a long time." },
              { tr: "Akşama kadar bütün binada herkes bu haberi konuşuyordu. Biri Leyla Hanım'ın erken emekli olacağını iddia etti. Başka biri onun istifa ettiğini ve başka bir şirkette çalışmaya başlayacağını söyledi. Hatta biri yeni müdürün kim olacağını bildiğini söyledi!", en: "By the evening everyone in the whole building was talking about the news. Someone claimed Leyla Hanım was going to retire early. Someone else said she had resigned and would start working at another company. Someone even said they knew who the new manager would be!" },
              { tr: "Ertesi sabah Leyla Hanım ofise geldiğinde herkes ona üzgün üzgün baktı. Bir iş arkadaşımız ona neden istifa ettiğini sordu. Leyla Hanım çok şaşırdı ve sadece dişçiye gittiğini söyledi. Sonra hepimizi toplantı odasına çağırdı ve bundan sonra dedikodu yapmamamızı istedi. Ama bence en çok o güldü!", en: "The next morning, when Leyla Hanım came to the office, everyone looked at her sadly. One of our colleagues asked her why she had resigned. Leyla Hanım was very surprised and said she had only gone to the dentist. Then she called us all into the meeting room and asked us not to gossip from then on. But I think she laughed the most!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Leyla Hanım pazartesi sabahı Aslı'ya ne söyledi?", options: ["Dişçiye gideceğini söyledi.", "İstifa edeceğini söyledi.", "Emekli olacağını söyledi."], answer: "Dişçiye gideceğini söyledi." },
              { q: "Kerem öğle yemeğinde herkese ne söyledi?", options: ["Leyla Hanım'ın hasta olduğunu söyledi.", "Dişçiye gideceğini söyledi.", "Yeni müdürün kim olacağını söyledi."], answer: "Leyla Hanım'ın hasta olduğunu söyledi." },
              { q: "Ertesi sabah bir iş arkadaşı Leyla Hanım'a ne sordu?", options: ["Neden istifa ettiğini sordu.", "Dişinin nasıl olduğunu sordu.", "Ne zaman emekli olacağını sordu."], answer: "Neden istifa ettiğini sordu." },
              { q: "Leyla Hanım toplantı odasında ne istedi?", options: ["Dedikodu yapmamalarını istedi.", "Fazla mesai yapmalarını istedi.", "Bir sunum hazırlamalarını istedi."], answer: "Dedikodu yapmamalarını istedi." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "Parantezdeki kişiye ve fiile göre doğru eki seç.",
            items: [
              { word: "gel", after: "(ben, dün) … söyledim.", options: ["-diğimi", "-diğini", "-eceğimi"], answer: "-diğimi" },
              { word: "gel", after: "(o, yarın) … söyledi.", options: ["-eceğini", "-diğini", "-eceğimi"], answer: "-eceğini" },
              { word: "çalış", after: "(onlar, dün) … söylediler.", options: ["-tıklarını", "-dıklarını", "-acaklarını"], answer: "-tıklarını" },
              { word: "otur", after: "(sen) Nerede … sordu.", options: ["-duğunu", "-duğumu", "-dığını"], answer: "-duğunu" },
              { word: "dön", after: "(siz, yarın) … söylediniz.", options: ["-eceğinizi", "-eceğimizi", "-acağınızı"], answer: "-eceğinizi" },
              { word: "bekle", after: "(ben) Müdür … istedi.", options: ["-memi", "-meni", "-mesini"], answer: "-memi" },
              { word: "ara", after: "(o) Annesi onun … istedi.", options: ["-masını", "-mesini", "-dığını"], answer: "-masını" },
              { word: "yaz", after: "(biz) Öğretmen … istedi.", options: ["-mamızı", "-manızı", "-malarını"], answer: "-mamızı" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Dolaylı anlatıma çevir",
            items: [
              { q: "Ayşe: “Yorgunum.” → Ayşe ___ söyledi.", options: ["yorgun olduğunu", "yorgun olacağımı", "yorgun olmasını"], answer: "yorgun olduğunu" },
              { q: "Tom: “Yarın gelmeyeceğim.” → Tom yarın ___ söyledi.", options: ["gelmeyeceğini", "gelmediğimi", "gelmeyeceğimi"], answer: "gelmeyeceğini" },
              { q: "Müdür bana: “Sunumu hazırla!” → Müdür sunumu ___ istedi.", options: ["hazırlamamı", "hazırladığımı", "hazırlamasını"], answer: "hazırlamamı" },
              { q: "Annem bana: “Geç kalma!” → Annem geç ___ söyledi.", options: ["kalmamamı", "kalmamı", "kalmadığımı"], answer: "kalmamamı" },
              { q: "Zeynep: “Sana yardım edeceğim.” → Zeynep bana yardım ___ söz verdi.", options: ["edeceğine", "edeceğini", "ettiğinden"], answer: "edeceğine" },
              { q: "Doktor: “Nerede çalışıyorsunuz?” → Doktor nerede ___ sordu.", options: ["çalıştığımı", "çalışmamı", "çalışacağına"], answer: "çalıştığımı" },
              { q: "Marie: “Kahve içtin mi?” → Marie kahve içip ___ sordu.", options: ["içmediğimi", "içmememi", "içmediğime"], answer: "içmediğimi" },
              { q: "Leyla Hanım: “Emekli olacağım.” → Leyla Hanım emekli ___ duyurdu.", options: ["olacağını", "olmasını", "olacağına"], answer: "olacağını" },
              { q: "Kerem dün yeni işinden ___.", options: ["bahsetti", "söz verdi", "istedi"], answer: "bahsetti" },
              { q: "“Saat kaç?” ___ sordu.", options: ["diye", "dedi", "söyledi"], answer: "diye" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Bir şirkette ya da okulda en sorumlu kişi: ___", options: ["müdür", "emekli", "iş arkadaşı"], answer: "müdür" },
              { q: "Seninle aynı yerde çalışan kişi: ___", options: ["iş arkadaşı", "müdür", "emekli"], answer: "iş arkadaşı" },
              { q: "Normal çalışma saatinden sonra çalışmak: fazla ___", options: ["mesai", "zam", "sunum"], answer: "mesai" },
              { q: "Maaşın ya da fiyatların artması: ___", options: ["zam", "mazeret", "mesai"], answer: "zam" },
              { q: "İşini kendi isteğinle bırakmak: ___", options: ["istifa etmek", "söz vermek", "bahsetmek"], answer: "istifa etmek" },
              { q: "Yaşlı ve artık çalışmayan kişi: ___", options: ["emekli", "müdür", "izleyici"], answer: "emekli" },
              { q: "Bir şeyi yapamadığında söylediğin neden: ___", options: ["mazeret", "zam", "sunum"], answer: "mazeret" },
              { q: "Bir haberi herkese resmî bir şekilde söylemek: ___", options: ["duyurmak", "iddia etmek", "bahsetmek"], answer: "duyurmak" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Kim ne dedi?",
            intro: "Cevaplarında <b>-dığını / -acağını söyledi</b>, <b>-mesini istedi</b> ve <b>diye sordu</b> kullan.",
            items: [
              { q: "Bugün ya da dün biri sana ne söyledi? Aktar.", sample: "Annem bu akşam bize geleceğini söyledi.", en: "What did someone tell you today or yesterday? Report it." },
              { q: "Çocukken annen ya da baban sana en çok ne yapmanı söylerdi?", sample: "Annem her zaman sebze yememi ve erken yatmamı söylerdi.", en: "As a child, what did your parents most often tell you to do?" },
              { q: "Öğretmenin bu hafta senden ne istedi?", sample: "Öğretmenim kelimeleri tekrar etmemi ve yazı ödevini yapmamı istedi.", en: "What did your teacher ask you to do this week?" },
              { q: "Son zamanlarda birine bir söz verdin mi?", sample: "Kardeşime bu yaz onu ziyaret edeceğime söz verdim.", en: "Have you promised someone something recently?" },
              { q: "Hiç fazla mesai yaptın mı? Ne zaman?", sample: "Evet, geçen ay her cumartesi fazla mesai yaptım.", en: "Have you ever done overtime? When?" },
              { q: "Emekli olduğunda ne yapmak istersin?", sample: "Emekli olduğumda bahçeli bir köy evinde yaşamak istiyorum.", en: "What would you like to do when you retire?" },
              { q: "En son hangi mazereti söyledin? Doğru muydu?", sample: "Geç kaldığımda otobüsün gelmediğini söyledim. Aslında geç uyanmıştım!", en: "What was the last excuse you gave? Was it true?" },
              { q: "Bir arkadaşın son buluşmanızda neden bahsetti?", sample: "Yeni işinden ve iş arkadaşlarından bahsetti.", en: "What did a friend talk about the last time you met?" },
              { q: "Haberlerde ya da internette ilginç bir iddia duydun mu?", sample: "Biri kedilerin insanların düşüncelerini okuyabildiğini iddia ediyordu!", en: "Have you heard an interesting claim in the news or online?" },
              { q: "Oyun: Kulaktan kulağa! Öğretmenin sana bir cümle fısıldasın, sen de onu dolaylı anlatımla aktar.", sample: "Öğretmenim yarın havanın çok güzel olacağını söyledi.", en: "Game: telephone! Your teacher whispers a sentence and you report it." }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "Başkalarının sözlerini aktar: <b>-dığını / -acağını söyledi</b>, <b>-mesini istedi</b>, <b>sordu</b>, <b>söz verdi</b>.",
            items: [
              {
                task: "1. Bir telefon konuşmasını aktar: Dün biri seni aradı (annen, bir arkadaşın…). Ne dedi, ne sordu, ne istedi?",
                en: "Report a phone call: someone called you yesterday. What did they say, ask and want?",
                words: ["-dığını söyledi", "-acağını", "-mesini istedi", "sordu", "söz verdim"],
                min: 70,
                sample: "Dün akşam annem beni aradı. Önce nasıl olduğumu ve akşam yemeği yiyip yemediğimi sordu. Ben iyi olduğumu ama bu hafta çok çalıştığımı söyledim. Annem babamın geçen hafta hasta olduğunu ama şimdi daha iyi olduğunu anlattı. Sonra kardeşimin yeni bir işe başladığından bahsetti. Bayramda eve gelip gelmeyeceğimi sordu. Ben de bu yıl kesinlikle geleceğime söz verdim. Annem bana kalın giyinmemi ve geç yatmamamı söyledi. Telefonu kapatmadan önce “Seni çok özledim” dedi. Ben de onu çok özlediğimi söyledim."
              },
              {
                task: "2. İş yerinde ya da okulda bir toplantıyı veya dersi anlat. Müdür ya da öğretmen ne duyurdu, ne istedi?",
                en: "Describe a meeting at work or a class at school. What did the manager or teacher announce and ask for?",
                words: ["müdür / öğretmen", "duyurdu", "bahsetti", "-mamızı istedi", "iş arkadaşım"],
                min: 70,
                sample: "Bugün okulda müdürümüz bütün öğretmenlerle bir toplantı yaptı. Önce gelecek ay okulda bir bilim festivali olacağını duyurdu. Her sınıfın küçük bir proje hazırlamasını istedi. Sonra yeni kütüphaneden bahsetti ve kütüphanenin ocak ayında hazır olacağını söyledi. İş arkadaşım Selin, öğrencilerin festival için çok heyecanlı olduğunu söyledi. Müdür bizden öğrencilere yardım etmemizi ve her hafta ona bilgi vermemizi istedi. Toplantının sonunda ben de müdüre ne zaman zam alacağımızı sordum. Herkes güldü! Müdür gülümsedi ve bu konuyu gelecek toplantıda konuşacağımıza söz verdi."
              }
            ]
          }
        ]
      },
      /* ---------------- 6. Ders: Edilgen çatı ---------------- */
      {
        title: "Bu Saray Ne Zaman Yapıldı?",
        summary: "Edilgen çatı -ıl / -ın / -n · tarafından · girilmez, içilmez · Tarih ve müzeler",
        intro: "Tom ve Marie, İstanbul'da Topkapı Sarayı'nı geziyor. Rehber Kemal Bey onlara sarayın tarihini anlatıyor: <b>Bu saray 15. yüzyılda yapıldı.</b> Sarayı yapan kişiler değil, saray önemli! Bu derste işi <b>yapanı</b> değil, <b>yapılan işi</b> öne çıkaran yapıyı öğreneceğiz: <b>edilgen çatı</b> (passive).",
        blocks: [
          {
            type: "scene",
            left: "kemal",
            right: "marie",
            leftText: "Saray 15. yüzyılda yapıldı.",
            rightText: "Çok güzel!",
            caption: "Rehber Kemal Bey, Topkapı Sarayı'nın bahçesinde Marie'ye sarayın tarihini anlatıyor.",
            setting: "palace"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Tarih ve müze kelimeleri. Örneklerdeki edilgen fiilleri bul: <b>yapıldı, kuruldu, sergileniyor</b>…",
            items: [
              { tr: "saray", kind: "isim", en: "palace", ex: "Topkapı Sarayı 15. yüzyılda yapıldı.", exEn: "Topkapı Palace was built in the 15th century." },
              { tr: "yüzyıl", kind: "isim", en: "century", ex: "Yerebatan Sarnıcı 6. yüzyılda yapıldı. Yani yaklaşık 1500 yıllık!", exEn: "The Basilica Cistern was built in the 6th century. So it's about 1500 years old!" },
              { tr: "padişah", kind: "isim", en: "sultan (Ottoman ruler)", ex: "Padişahın önemli kararları bu odada verilirdi.", exEn: "The sultan's important decisions used to be made in this room." },
              { tr: "imparatorluk", kind: "isim", en: "empire", ex: "Osmanlı İmparatorluğu 1299'da kuruldu ve 1922'de sona erdi.", exEn: "The Ottoman Empire was founded in 1299 and came to an end in 1922." },
              { tr: "mimar", kind: "isim", en: "architect", ex: "Süleymaniye Camii, Mimar Sinan tarafından yapıldı.", exEn: "The Süleymaniye Mosque was built by the architect Sinan." },
              { tr: "kubbe", kind: "isim", en: "dome", ex: "Ayasofya'nın dev kubbesi şehrin birçok yerinden görülüyor.", exEn: "Hagia Sophia's huge dome can be seen from many parts of the city." },
              { tr: "hazine", kind: "isim", en: "treasure; treasury", ex: "Sarayın hazinesinde altınlar ve değerli taşlar saklanırdı.", exEn: "Gold and precious stones used to be kept in the palace treasury." },
              { tr: "ziyaretçi", kind: "isim", en: "visitor", ex: "Müze her yıl milyonlarca ziyaretçi tarafından geziliyor.", exEn: "The museum is visited by millions of visitors every year." },
              { tr: "inşa etmek", kind: "fiil", en: "to build, construct", ex: "Boğaz'daki ilk köprü 1973'te inşa edildi.", exEn: "The first bridge over the Bosphorus was built in 1973." },
              { tr: "onarmak", kind: "fiil", en: "to repair, restore", ex: "Depremden sonra caminin minaresi onarıldı.", exEn: "After the earthquake the mosque's minaret was repaired." },
              { tr: "sergilemek", kind: "fiil", en: "to exhibit, display", ex: "Kaşıkçı Elması bugün sarayın hazine bölümünde sergileniyor.", exEn: "The Spoonmaker's Diamond is displayed today in the palace's treasury section." },
              { tr: "keşfetmek", kind: "fiil", en: "to discover", ex: "Yerebatan Sarnıcı 16. yüzyılda Fransız bir gezgin tarafından yeniden keşfedildi.", exEn: "The Basilica Cistern was rediscovered in the 16th century by a French traveller." }
            ]
          },
          {
            type: "note",
            title: "Etken mi, edilgen mi?",
            text: "<b>Etken:</b> Mimar Sinan bu camiyi yaptı. → Önemli olan: <b>kim</b> yaptı? (Sinan)<br><b>Edilgen:</b> Bu cami 16. yüzyılda yapıldı. → Önemli olan: <b>ne</b> yapıldı? (cami)<br>Edilgen çatıyı yapan kişi önemli değilse, bilinmiyorsa ya da herkes biliyorsa kullanırız. İngilizcedeki <i>was built, is sold</i> gibi.<br>Haberlerde, tarih kitaplarında, tarifelerde ve tabelalarda çok sık göreceksin."
          },
          {
            type: "table",
            title: "Ek nasıl seçilir?",
            intro: "Edilgen eki fiil köküne gelir. Sonra bütün zaman ekleri normal şekilde eklenir.",
            wrap: true,
            head: ["Fiilin sonu", "Ek", "Örnekler"],
            rows: [
              ["ünsüz (l hariç)", "<b>-ıl / -il / -ul / -ül</b>", "yap → yap<b>ıl</b>mak · kes → kes<b>il</b>mek · gör → gör<b>ül</b>mek"],
              ["ünlü", "<b>-n</b>", "oku → oku<b>n</b>mak · bekle → bekle<b>n</b>mek · söyle → söyle<b>n</b>mek"],
              ["l", "<b>-ın / -in / -un / -ün</b>", "al → al<b>ın</b>mak · bil → bil<b>in</b>mek · bul → bul<b>un</b>mak"],
              ["etmek", "<b>edilmek</b>", "inşa et → inşa <b>edil</b>mek · keşfet → keşfe<b>dil</b>mek"]
            ]
          },
          {
            type: "note",
            title: "Dikkat: iki özel fiil",
            text: "<b>yemek → yenmek</b>: Bu meyve kabuğuyla <b>yenir</b>.<br><b>demek → denmek</b>: Türkçede buna ne <b>denir</b>?"
          },
          {
            type: "table",
            title: "Bütün zamanlarda edilgen",
            wrap: true,
            head: ["Zaman", "Etken", "Edilgen"],
            rows: [
              ["geniş zaman", "yapar", "yap<b>ıl</b>ır"],
              ["geçmiş", "yaptı", "yap<b>ıl</b>dı"],
              ["şimdiki", "yapıyor", "yap<b>ıl</b>ıyor"],
              ["gelecek", "yapacak", "yap<b>ıl</b>acak"],
              ["-mış", "yapmış", "yap<b>ıl</b>mış"],
              ["-ardı (eskiden)", "yapardı", "yap<b>ıl</b>ırdı"],
              ["olumsuz", "yapmadı · yapmaz", "yap<b>ıl</b>madı · yap<b>ıl</b>maz"],
              ["-an (sıfat-fiil)", "yapan", "yap<b>ıl</b>an: Sinan tarafından yap<b>ıl</b>an cami"]
            ]
          },
          {
            type: "note",
            title: "Kim tarafından?",
            text: "Edilgen cümlede işi yapanı da söylemek istersek <b>tarafından</b> kullanırız.<br>Süleymaniye Camii Mimar Sinan <b>tarafından</b> yapıldı. (by Sinan)<br>Zamirlerle: benim <b>tarafımdan</b>, onun <b>tarafından</b>, bizim <b>tarafımızdan</b>.<br>Ama konuşmada yapanı söyleyeceksek genellikle etken cümleyi seçeriz: <b>Sinan yaptı.</b> Bu daha doğal."
          },
          {
            type: "table",
            title: "Tabelalarda: girilmez, içilmez",
            intro: "Kuralları ve yasakları yazarken geniş zamanın edilgen hâlini kullanırız. Türkçede <b>girmek, gitmek, oturmak</b> gibi nesnesiz fiiller de edilgen olabilir. İngilizcede bu mümkün değil!",
            wrap: true,
            head: ["Tabela", "İngilizce"],
            rows: [
              ["Sigara <b>içilmez</b>.", "No smoking."],
              ["Flaşlı fotoğraf <b>çekilmez</b>.", "No flash photography."],
              ["Eserlere <b>dokunulmaz</b>.", "Do not touch the exhibits."],
              ["Müzeye köpekle <b>girilmez</b>.", "No dogs in the museum."],
              ["Çimlere <b>basılmaz</b>.", "Keep off the grass."],
              ["Saraya bu kapıdan <b>girilir</b>.", "The entrance to the palace is through this gate."]
            ]
          },
          {
            type: "table",
            title: "Sınıfta çok işe yarar",
            wrap: true,
            head: ["Soru", "İngilizce"],
            rows: [
              ["Bu kelime nasıl <b>yazılır</b>?", "How do you spell this word?"],
              ["Bu kelime nasıl <b>okunur</b>?", "How do you pronounce this word?"],
              ["Türkçede buna ne <b>denir</b>?", "What's this called in Turkish?"],
              ["Bu kelime ne zaman <b>kullanılır</b>?", "When is this word used?"],
              ["Bu yemek nasıl <b>yenir</b>?", "How do you eat this dish?"],
              ["Müzeye nasıl <b>gidilir</b>?", "How do you get to the museum?"]
            ]
          },
          {
            type: "note",
            title: "Konuşmada: yapıyorlar",
            text: "Günlük konuşmada edilgen yerine sık sık <b>onlar</b> kişisini kullanırız. Kim olduğu önemli değil:<br>Sokağımızda yeni bir otel <b>yapıyorlar</b>. = Sokağımızda yeni bir otel <b>yapılıyor</b>.<br>Köprüyü yine <b>kapatmışlar</b>! = Köprü yine <b>kapatılmış</b>!"
          },
          {
            type: "dialogue",
            title: "Diyalog: Topkapı Sarayı'nda",
            left: "kemal",
            lines: [
              { who: "kemal", tr: "Hoş geldiniz! Şu an Topkapı Sarayı'nın bahçesindeyiz. Bu saray 15. yüzyılda, Fatih Sultan Mehmet zamanında yapıldı.", en: "Welcome! We're now in the gardens of Topkapı Palace. This palace was built in the 15th century, in the time of Sultan Mehmed the Conqueror." },
              { who: "marie", tr: "Padişahlar hep burada mı yaşadı?", en: "Did the sultans always live here?" },
              { who: "kemal", tr: "Yaklaşık 400 yıl boyunca evet. Sonra Dolmabahçe Sarayı'na taşındılar. 1924'te de saray ziyaretçilere açıldı.", en: "For about 400 years, yes. Then they moved to Dolmabahçe Palace. And in 1924 the palace was opened to visitors." },
              { who: "tom", tr: "Şu büyük bacalar ne?", en: "What are those big chimneys?" },
              { who: "kemal", tr: "Onlar saray mutfaklarının bacaları. Burada her gün binlerce kişi için yemek pişirilirdi.", en: "Those are the chimneys of the palace kitchens. Food used to be cooked here for thousands of people every day." },
              { who: "marie", tr: "Binlerce kişi mi? İnanılmaz!", en: "Thousands of people? Unbelievable!" },
              { who: "kemal", tr: "Şimdi Hazine bölümüne geçelim. Burada padişahların altınları ve değerli taşları sergileniyor.", en: "Now let's go into the Treasury. The sultans' gold and precious stones are displayed here." },
              { who: "tom", tr: "Kaşıkçı Elması da burada mı?", en: "Is the Spoonmaker's Diamond here too?" },
              { who: "kemal", tr: "Evet! Bir hikâyeye göre bu elmas bir çöplükte bulundu. Onu bulan fakir adam elması üç kaşık karşılığında bir kaşıkçıya verdi. Adı da buradan geliyor.", en: "Yes! According to a story, this diamond was found on a rubbish heap. The poor man who found it gave it to a spoonmaker in exchange for three spoons. That's where its name comes from." },
              { who: "marie", tr: "Üç kaşık mı? Zavallı adam!", en: "Three spoons? Poor man!" },
              { who: "tom", tr: "Burada fotoğraf çekebilir miyiz?", en: "Can we take photos here?" },
              { who: "kemal", tr: "Maalesef Hazine'de fotoğraf çekilmiyor. Ama bahçede çekebilirsiniz.", en: "Unfortunately, photography isn't allowed in the Treasury. But you can take photos in the garden." },
              { who: "tom", tr: "Sarayın mimarı kim? Adı biliniyor mu?", en: "Who was the palace's architect? Is his name known?" },
              { who: "kemal", tr: "Güzel soru. İlk mimarlar hakkında çok az şey biliniyor. Ama 1574'teki büyük yangından sonra mutfaklar Mimar Sinan tarafından yeniden yapıldı.", en: "Good question. Very little is known about the first architects. But after the great fire of 1574, the kitchens were rebuilt by Mimar Sinan." },
              { who: "marie", tr: "Mimar Sinan'ı biliyorum! Süleymaniye Camii de onun eseri, değil mi?", en: "I know Mimar Sinan! The Süleymaniye Mosque is his work too, isn't it?" },
              { who: "kemal", tr: "Evet. Ama Sinan Süleymaniye'ye “kalfalık eserim” dedi. Ustalık eseri ise Edirne'deki Selimiye Camii.", en: "Yes. But Sinan called Süleymaniye “my journeyman's work”. His masterpiece is the Selimiye Mosque in Edirne." },
              { who: "tom", tr: "Kalfalık ne demek?", en: "What does ‘kalfalık’ mean?" },
              { who: "kemal", tr: "Eskiden bir meslekte önce çırak, sonra kalfa, en sonunda usta olunurdu. Yani Sinan, Süleymaniye'yi bile yeterince iyi bulmadı!", en: "In the old days, in a trade you were first an apprentice, then a journeyman, and finally a master. So Sinan didn't even think Süleymaniye was good enough!" },
              { who: "marie", tr: "Biz de Türkçede kalfayız, değil mi Tom?", en: "We're journeymen in Turkish too, aren't we, Tom?" },
              { who: "tom", tr: "Sen kalfasın belki. Ben hâlâ çırağım!", en: "Maybe you're a journeyman. I'm still an apprentice!" }
            ]
          },
          {
            type: "reading",
            variant: "ad",
            title: "Sarayın girişindeki tabela",
            paragraphs: [
              { tr: "<b>MÜZE KURALLARI</b>", en: "MUSEUM RULES" },
              { tr: "Müzeye yiyecek ve içecekle girilmez.", en: "Food and drink may not be brought into the museum." },
              { tr: "Hazine bölümünde fotoğraf çekilmez.", en: "No photography in the Treasury section." },
              { tr: "Eserlere dokunulmaz.", en: "Do not touch the exhibits." },
              { tr: "Büyük çantalar girişteki dolaplara bırakılır.", en: "Large bags are left in the lockers at the entrance." },
              { tr: "Biletler internetten de alınabilir. Müze salı günleri kapalı.", en: "Tickets can also be bought online. The museum is closed on Tuesdays." }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Yerin altındaki saray",
            intro: "Topkapı'dan sonra Tom ve Marie, Yerebatan Sarnıcı'na gidiyor. Girişteki bilgi panosunda şunlar yazıyor. Bütün edilgen fiilleri bul!",
            paragraphs: [
              { tr: "İstanbul'un en ilginç yerlerinden biri yerin altında: Yerebatan Sarnıcı. Bu dev su deposu 6. yüzyılda, Bizans İmparatorluğu zamanında inşa edildi. Şehrin suyu buraya getirilirdi ve burada saklanırdı.", en: "One of Istanbul's most interesting places is underground: the Basilica Cistern. This huge water reservoir was built in the 6th century, in the time of the Byzantine Empire. The city's water used to be brought here and stored." },
              { tr: "Sarnıcın içinde 336 sütun var. Sütunların çoğu daha eski yapılardan getirildi. Bu yüzden hepsi birbirinden farklı. Sarnıcın yüksek tavanı bu sütunların üstünde duruyor.", en: "There are 336 columns inside the cistern. Most of the columns were brought from older buildings. That's why they are all different from each other. The cistern's high ceiling rests on these columns." },
              { tr: "Osmanlılar zamanında sarnıç yavaş yavaş unutuldu. 16. yüzyılda Petrus Gyllius adlı Fransız bir gezgin İstanbul'a geldi. Gyllius bazı evlerin bodrumunda, yerde büyük delikler gördü. İnsanlar bu deliklerden kovalarla su çekiyordu, hatta balık bile tutuyordu! Böylece sarnıç yeniden keşfedildi.", en: "In Ottoman times the cistern was slowly forgotten. In the 16th century a French traveller called Petrus Gyllius came to Istanbul. In the basements of some houses, Gyllius saw large holes in the floor. People were drawing water through these holes with buckets, and even catching fish! That's how the cistern was rediscovered." },
              { tr: "Sarnıç 1980'lerde temizlendi ve onarıldı. 1987'de de ziyaretçilere açıldı. Son yıllarda bir kez daha onarıldı. Bugün içeride hafif bir müzik çalınıyor ve sütunlar renkli ışıklarla aydınlatılıyor.", en: "The cistern was cleaned and restored in the 1980s, and in 1987 it was opened to visitors. In recent years it was restored once again. Today soft music is played inside and the columns are lit with coloured lights." },
              { tr: "Sarnıcın en ünlü köşesinde iki büyük Medusa başı bulunuyor. Biri ters, diğeri yan duruyor. Bir efsaneye göre başlar, sarnıcı kötülüklerden korumak için buraya konuldu. Ama gerçek sebep hâlâ bilinmiyor.", en: "In the most famous corner of the cistern there are two large Medusa heads. One is upside down, the other on its side. According to a legend, the heads were put here to protect the cistern from evil. But the real reason is still unknown." }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Yerebatan Sarnıcı ne zaman inşa edildi?", options: ["6. yüzyılda", "16. yüzyılda", "1987'de"], answer: "6. yüzyılda" },
              { q: "Sarnıç kim tarafından yeniden keşfedildi?", options: ["Fransız bir gezgin tarafından", "Bir padişah tarafından", "Mimar Sinan tarafından"], answer: "Fransız bir gezgin tarafından" },
              { q: "İnsanlar evlerinin bodrumundaki deliklerden ne yapıyordu?", options: ["Su çekiyor ve balık tutuyordu.", "Sütun getiriyordu.", "Müzik dinliyordu."], answer: "Su çekiyor ve balık tutuyordu." },
              { q: "Medusa başları buraya neden konuldu?", options: ["Gerçek sebep bilinmiyor.", "Sütunları onarmak için.", "Ziyaretçiler için."], answer: "Gerçek sebep bilinmiyor." },
              { q: "Tabelaya göre müzede ne yapılmaz?", options: ["Eserlere dokunulmaz.", "Bilet alınmaz.", "Bahçede yürünmez."], answer: "Eserlere dokunulmaz." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Edilgen eki",
            intro: "Parantezdeki zamana dikkat et ve doğru edilgen ekini seç.",
            items: [
              { word: "yap", after: "(geçmiş) Bu cami 1557'de …", options: ["-ıldı", "-ındı", "-ildi"], answer: "-ıldı" },
              { word: "oku", after: "(geniş) Bu kelime nasıl …?", options: ["-nur", "-lur", "-unur"], answer: "-nur" },
              { word: "bul", after: "(geçmiş) Elmas bir çöplükte …", options: ["-undu", "-uldu", "-ndu"], answer: "-undu" },
              { word: "gör", after: "(şimdiki) Kubbe uzaktan …", options: ["-ülüyor", "-ünüyor", "-lüyor"], answer: "-ülüyor" },
              { word: "bekle", after: "(geniş) Misafirler saat sekizde …", options: ["-nir", "-lir", "-ilir"], answer: "-nir" },
              { word: "al", after: "(geçmiş) Biletler bir hafta önce …", options: ["-ındı", "-ıldı", "-ndı"], answer: "-ındı" },
              { word: "iç", after: "(geniş, olumsuz) Burada sigara …", options: ["-ilmez", "-inmez", "-nmez"], answer: "-ilmez" },
              { word: "söyle", after: "(geçmiş) Bu şarkı ilk kez 1950'de …", options: ["-ndi", "-ildi", "-indi"], answer: "-ndi" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "İşçiler köprüyü 1973'te bitirdi. → Köprü 1973'te ___.", options: ["bitirildi", "bitirdi", "bitirilir"], answer: "bitirildi" },
              { q: "Müze her gün binlerce kişi tarafından ___.", options: ["geziliyor", "geziyor", "gezecek"], answer: "geziliyor" },
              { q: "Süleymaniye Camii Mimar Sinan ___ yapıldı.", options: ["tarafından", "için", "ile"], answer: "tarafından" },
              { q: "Tabela: Burada sigara ___.", options: ["içilmez", "içmez", "içilmedi"], answer: "içilmez" },
              { q: "Yeni müze gelecek ay ___.", options: ["açılacak", "açacak", "açıldı"], answer: "açılacak" },
              { q: "Eskiden saray mutfaklarında her gün binlerce kişi için yemek ___.", options: ["pişirilirdi", "pişirilecek", "pişirdi"], answer: "pişirilirdi" },
              { q: "Türkçede buna ne ___? – Kubbe.", options: ["denir", "der", "dedi"], answer: "denir" },
              { q: "Bu kelime nasıl ___? – K-U-B-B-E.", options: ["yazılır", "yazar", "yazdı"], answer: "yazılır" },
              { q: "Saraya bu kapıdan ___.", options: ["girilir", "girer", "giriyor"], answer: "girilir" },
              { q: "Sokağımızda yeni bir otel ___. (= yapılıyor)", options: ["yapıyorlar", "yapıyoruz", "yapıldı"], answer: "yapıyorlar" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Padişahların ya da kralların yaşadığı büyük yapı: ___", options: ["saray", "kubbe", "hazine"], answer: "saray" },
              { q: "Yüz yıllık zaman: ___", options: ["yüzyıl", "imparatorluk", "eser"], answer: "yüzyıl" },
              { q: "Binaları tasarlayan kişi: ___", options: ["mimar", "padişah", "ziyaretçi"], answer: "mimar" },
              { q: "Camilerin üstündeki yuvarlak çatı: ___", options: ["kubbe", "saray", "hazine"], answer: "kubbe" },
              { q: "Altınlar ve değerli taşlar: ___", options: ["hazine", "yüzyıl", "kubbe"], answer: "hazine" },
              { q: "Bir müzeyi ya da bir yeri gezmeye gelen kişi: ___", options: ["ziyaretçi", "mimar", "rehber"], answer: "ziyaretçi" },
              { q: "Bozuk ya da eski bir şeyi tekrar iyi hâle getirmek: ___", options: ["onarmak", "sergilemek", "keşfetmek"], answer: "onarmak" },
              { q: "Daha önce bilinmeyen bir şeyi bulmak: ___", options: ["keşfetmek", "inşa etmek", "onarmak"], answer: "keşfetmek" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Tarih ve kurallar",
            intro: "Cevaplarında edilgen fiiller kullan: <b>yapıldı, sergileniyor, girilmez</b>…",
            items: [
              { q: "Senin şehrinde en eski yapı hangisi? Ne zaman yapıldı?", sample: "Şehrimdeki en eski yapı bir kilise. 12. yüzyılda yapıldı.", en: "What's the oldest building in your city? When was it built?" },
              { q: "Hiç bir sarayı ya da müzeyi gezdin mi? Orada neler sergileniyordu?", sample: "Evet, Paris'te Louvre'u gezdim. Orada Mona Lisa sergileniyor.", en: "Have you ever visited a palace or museum? What was on display?" },
              { q: "Ülkende bayramlarda hangi yemekler yapılır?", sample: "Noel'de hindi pişirilir ve kurabiye yapılır.", en: "What dishes are made in your country on holidays?" },
              { q: "Senin dilinde “merhaba” nasıl denir? Nasıl yazılır?", sample: "İngilizcede “hello” denir. H-E-L-L-O diye yazılır.", en: "How do you say ‘merhaba’ in your language? How is it spelled?" },
              { q: "Okulunda ya da iş yerinde neler yapılmaz?", sample: "Ofiste yüksek sesle konuşulmaz ve masada yemek yenmez.", en: "What isn't done at your school or workplace?" },
              { q: "Evinde en son ne onarıldı? Kim tarafından?", sample: "Geçen ay mutfaktaki musluk onarıldı. Bir tamirci tarafından.", en: "What was last repaired in your home? By whom?" },
              { q: "Sence en önemli keşif hangisi? Ne zaman, kim tarafından keşfedildi?", sample: "Bence penisilin. 1928'de Alexander Fleming tarafından keşfedildi.", en: "What's the most important discovery in your opinion? When and by whom?" },
              { q: "Bir imparatorluk hakkında bildiğin bir şeyi anlat.", sample: "Roma İmparatorluğu çok büyüktü. İstanbul o zamanlar Konstantinopolis diye bilinirdi.", en: "Tell something you know about an empire." },
              { q: "Ünlü bir mimarı tanıyor musun? Onun tarafından hangi yapılar yapıldı?", sample: "Gaudí'yi tanıyorum. Barselona'daki Sagrada Familia onun tarafından tasarlandı.", en: "Do you know a famous architect? Which buildings did they make?" },
              { q: "Oyun: Öğretmenin ünlü bir yapı düşünsün. Edilgen sorularla bul!", sample: "Bu yapı 19. yüzyılda mı yapıldı? Paris'te mi bulunuyor? – Eyfel Kulesi!", en: "Game: your teacher thinks of a famous building. Find it with passive questions!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "Edilgen çatıyı kullan: <b>yapıldı, inşa edildi, tarafından, sergileniyor, girilmez</b>…",
            items: [
              {
                task: "1. Şehrindeki ya da ülkendeki tarihî bir yeri tanıt. Ne zaman, kim tarafından yapıldı? Bugün orada neler yapılıyor?",
                en: "Introduce a historic place in your city or country. When and by whom was it built? What happens there today?",
                words: ["inşa edildi", "tarafından", "yüzyıl", "onarıldı", "ziyaretçi"],
                min: 70,
                sample: "Galata Kulesi İstanbul'un en ünlü yapılarından biri. Kule 14. yüzyılda, 1348 yılında Cenevizliler tarafından inşa edildi. Osmanlılar zamanında şehirdeki yangınlar bu kuleden gözlenirdi. Kule yüzyıllar boyunca birkaç kez yandı ve onarıldı. Bir efsaneye göre 17. yüzyılda Hezarfen Ahmet Çelebi buradan uçtu ve Üsküdar'a indi! 2020'de kule yeniden onarıldı ve bir müzeye dönüştürüldü. Bugün kule her gün binlerce ziyaretçi tarafından geziliyor. İçeride kulenin tarihiyle ilgili eski eşyalar sergileniyor. En üstten bütün İstanbul görülüyor. Gün batımında manzara inanılmaz!"
              },
              {
                task: "2. Senin ülkende hangi kurallar var? Toplu taşımada, müzede, okulda ya da evde neler yapılır, neler yapılmaz?",
                en: "What rules are there in your country? What is and isn't done on public transport, in museums, at school or at home?",
                words: ["-ılır", "-ılmaz", "girilmez", "yenmez"],
                min: 60,
                sample: "Benim ülkemde metroda yemek yenmez ve yüksek sesle telefonla konuşulmaz. Otobüse ön kapıdan binilir, arka kapıdan inilir. Yaşlılara ve hamile kadınlara yer verilir. Müzelerde eserlere dokunulmaz ve flaşla fotoğraf çekilmez. Okulda derse geç kalınmaz, sınıfta telefon kullanılmaz. Türkiye'de de bazı kurallar var. Mesela evlere genellikle ayakkabıyla girilmez, misafirlere terlik verilir. Camilere de ayakkabıyla girilmez. Bence bunlar çok güzel ve önemli kurallar!"
              }
            ]
          }
        ]
      },
      /* ---------------- 7. Ders: -sa … -ardı ---------------- */
      {
        title: "Zengin Olsan Ne Yapardın?",
        summary: "-sa … -ardı (hayal) · -saydı … -ardı (geçmiş) · Senin yerinde olsam · Süper güçler ve dilekler",
        intro: "Pazar günü Tom ve Ayşe parkta oturuyor. Ayşe bir oyun öneriyor: <b>Ne yapardın?</b> Görünmez olsan, bir zaman makinen olsa, ıssız bir adada kalsan… Bu derste gerçek olmayan durumları, hayalleri ve tavsiyeleri anlatmayı öğreneceğiz: <b>Zengin olsam dünyayı gezerdim.</b>",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Zengin olsan ne yapardın?",
            rightText: "Dünyayı gezerdim!",
            caption: "Tom ve Ayşe parkta “Ne yapardın?” oyunu oynuyor.",
            setting: "park"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Hayaller ve dilekler. Bütün örnekler gerçek değil, hayal: <b>-sa … -ardı</b>.",
            items: [
              { tr: "süper güç", kind: "isim", en: "superpower", ex: "Bir süper gücüm olsa insanların düşüncelerini okurdum.", exEn: "If I had a superpower, I'd read people's minds." },
              { tr: "görünmez", kind: "sıfat", en: "invisible", ex: "Görünmez olsam müzelere bilet almadan girerdim.", exEn: "If I were invisible, I'd get into museums without buying a ticket." },
              { tr: "ışınlanmak", kind: "fiil", en: "to teleport", ex: "Işınlanabilsem her hafta sonu ailemi ziyaret ederdim.", exEn: "If I could teleport, I'd visit my family every weekend." },
              { tr: "zaman makinesi", kind: "isim", en: "time machine", ex: "Bir zaman makinem olsa dinozorları görmeye giderdim.", exEn: "If I had a time machine, I'd go and see the dinosaurs." },
              { tr: "sihirli", kind: "sıfat", en: "magic(al) (sihirli değnek = magic wand)", ex: "Sihirli bir değneğim olsa bütün savaşları bitirirdim.", exEn: "If I had a magic wand, I'd end all wars." },
              { tr: "ıssız", kind: "sıfat", en: "deserted, uninhabited (ıssız ada = desert island)", ex: "Issız bir adada kalsam önce kendime bir kulübe yapardım.", exEn: "If I were stuck on a desert island, I'd first build myself a hut." },
              { tr: "ölümsüz", kind: "sıfat", en: "immortal", ex: "İnsanlar ölümsüz olsa dünya çok kalabalık olurdu.", exEn: "If people were immortal, the world would be very crowded." },
              { tr: "uzay", kind: "isim", en: "(outer) space", ex: "Fırsatım olsa uzaya gitmek isterdim.", exEn: "If I had the chance, I'd like to go to space." },
              { tr: "servet", kind: "isim", en: "fortune, great wealth", ex: "Büyük bir servetim olsa bir hayvan barınağı açardım.", exEn: "If I had a great fortune, I'd open an animal shelter." },
              { tr: "bağışlamak", kind: "fiil", en: "to donate; to forgive", ex: "Piyango bana çıksa paranın yarısını bağışlardım.", exEn: "If I won the lottery, I'd donate half the money." },
              { tr: "fırsat", kind: "isim", en: "opportunity, chance", ex: "Bu fırsatı kaçırma! Senin yerinde olsam hemen kabul ederdim.", exEn: "Don't miss this opportunity! If I were you, I'd accept right away." },
              { tr: "cesaret", kind: "isim", en: "courage (cesaret etmek = to dare)", ex: "Cesaretim olsa paraşütle atlardım.", exEn: "If I had the courage, I'd go skydiving." }
            ]
          },
          {
            type: "table",
            title: "Gerçek mi, hayal mi?",
            intro: "A2'de <b>-sa</b> ile gerçek şartları öğrendik. Şimdi aynı ekle <b>hayalleri</b> anlatıyoruz. Fark, ikinci fiilde!",
            wrap: true,
            head: ["Cümle", "Anlamı"],
            rows: [
              ["Param <b>olursa</b> araba <b>alacağım</b>.", "Mümkün. Belki param olacak. (A2)"],
              ["Param <b>olsa</b> araba <b>alırdım</b>.", "Hayal. Şu an param yok. (If I had money, I would buy…)"],
              ["Param <b>olsaydı</b> araba <b>alırdım</b>.", "Geçmiş. O zaman param yoktu, almadım. (If I had had…)"]
            ]
          },
          {
            type: "note",
            title: "-ardı'yı zaten biliyorsun!",
            text: "Sonuç kısmındaki fiil, 3. dersteki <b>-ardı / -ırdı</b> ile aynı: gelirdim, yapardım, gitmezdim.<br>3. derste anlamı: <i>used to</i> → Eskiden her yaz köye <b>giderdik</b>.<br>Bu derste anlamı: <i>would</i> → Zamanımız olsa köye <b>giderdik</b>.<br>Hangisi? Cümleye bak: <b>eskiden</b> varsa alışkanlık, <b>-sa</b> varsa hayal."
          },
          {
            type: "table",
            title: "Kişilere göre",
            head: ["Kişi", "-sa (şart)", "-ardı (sonuç)"],
            rows: [
              ["ben", "zengin ol<b>sam</b>", "gez<b>erdim</b>"],
              ["sen", "zengin ol<b>san</b>", "gez<b>erdin</b>"],
              ["o", "zengin ol<b>sa</b>", "gez<b>erdi</b>"],
              ["biz", "zengin ol<b>sak</b>", "gez<b>erdik</b>"],
              ["siz", "zengin ol<b>sanız</b>", "gez<b>erdiniz</b>"],
              ["onlar", "zengin ol<b>salar</b>", "gez<b>erlerdi</b>"]
            ]
          },
          {
            type: "table",
            title: "Soru, olumsuz ve -abil",
            wrap: true,
            head: ["Yapı", "Örnek"],
            rows: [
              ["Soru kelimesiyle", "Zengin olsan <b>ne yapardın</b>?"],
              ["Evet / hayır sorusu", "Ölümsüz olsan mutlu <b>olur muydun</b>? · Uzaya <b>gider miydin</b>?"],
              ["Olumsuz sonuç", "Hayır, ölümsüz olmak <b>istemezdim</b>."],
              ["Olumsuz şart", "Bu kadar çok <b>çalışmasam</b> daha mutlu olurdum."],
              ["-abil + -se", "<b>Uçabilsem</b> her gün denizin üstünde uçardım."],
              ["İsimle: var / yok", "Zaman<b>ım olsa</b> · Ara<b>bam olmasa</b>"]
            ]
          },
          {
            type: "note",
            title: "Tavsiye: Senin yerinde olsam…",
            text: "Birine tavsiye verirken çok kullanırız:<br><b>Senin yerinde olsam</b> bu işi kabul ederdim. (If I were you…)<br>Konuşmada daha kısası: <b>Ben olsam</b> o ceketi almazdım, çok pahalı.<br>Soru: <b>Benim yerimde olsan</b> ne yapardın?"
          },
          {
            type: "table",
            title: "-saydı … -ardı: Geçmiş için hayal",
            intro: "A2'de <b>keşke + -saydı</b> öğrendik: Keşke erken kalksaydım. Şimdi sonucunu da söylüyoruz. Geçmiş değişmez; bu cümleler hep tersini anlatır.",
            wrap: true,
            head: ["Cümle", "Gerçekte ne oldu?"],
            rows: [
              ["Erken <b>kalksaydım</b> otobüsü <b>kaçırmazdım</b>.", "Erken kalkmadım, otobüsü kaçırdım."],
              ["Seni <b>görseydim</b> selam <b>verirdim</b>.", "Seni görmedim, selam vermedim."],
              ["<b>Bilseydim</b> sana <b>söylerdim</b>.", "Bilmiyordum, söylemedim."],
              ["Bu kadar çok <b>yemeseydin</b> karnın <b>ağrımazdı</b>.", "Çok yedin, karnın ağrıdı."]
            ]
          },
          {
            type: "note",
            title: "Günlük konuşmada",
            text: "Konuşmada <b>-sa</b> ve <b>-saydı</b> çoğu zaman karışır: <b>Bilsem</b> söylerdim = <b>Bilseydim</b> söylerdim. Zamanı bağlamdan anlarız.<br>Kısa cevaplar da çok doğal: – Uzaya gider miydin? – <b>Tabii giderdim!</b> / – <b>Valla bilmem, gitmezdim herhalde.</b>"
          },
          {
            type: "dialogue",
            title: "Diyalog: Ne yapardın?",
            left: "ayse",
            lines: [
              { who: "ayse", tr: "Hadi bir oyun oynayalım: “Ne yapardın?” Ben soruyorum, sen cevap veriyorsun.", en: "Let's play a game: “What would you do?” I ask, you answer." },
              { who: "tom", tr: "Tamam, sor bakalım.", en: "OK, go on, ask." },
              { who: "ayse", tr: "Bir süper gücün olsa hangisini seçerdin?", en: "If you had a superpower, which one would you choose?" },
              { who: "tom", tr: "Kolay! Işınlanmayı seçerdim. Işınlanabilsem her sabah trafikte bir saat beklemezdim. Bir saniyede ofiste olurdum!", en: "Easy! I'd choose teleporting. If I could teleport, I wouldn't wait in traffic for an hour every morning. I'd be at the office in a second!" },
              { who: "ayse", tr: "Ben olsam görünmez olmayı seçerdim.", en: "If it were me, I'd choose being invisible." },
              { who: "tom", tr: "Görünmez olsan ne yapardın?", en: "What would you do if you were invisible?" },
              { who: "ayse", tr: "Konserlere bilet almadan girerdim! Bir de müdürümün toplantılarını gizlice dinlerdim.", en: "I'd get into concerts without buying a ticket! And I'd secretly listen in on my manager's meetings." },
              { who: "tom", tr: "Ayşe! Bu hiç doğru değil!", en: "Ayşe! That's not right at all!" },
              { who: "ayse", tr: "Şaka, şaka! Sıra sende.", en: "Just kidding! Your turn." },
              { who: "tom", tr: "Bir zaman makinen olsa hangi yüzyıla giderdin?", en: "If you had a time machine, which century would you go to?" },
              { who: "ayse", tr: "Ben geleceğe giderdim. 2200 yılında insanlar uzayda mı yaşıyor, çok merak ediyorum. Sen?", en: "I'd go to the future. I really wonder whether people live in space in 2200. You?" },
              { who: "tom", tr: "Ben 16. yüzyıla, İstanbul'a giderdim. Mimar Sinan'la tanışırdım!", en: "I'd go to 16th-century Istanbul. I'd meet Mimar Sinan!" },
              { who: "ayse", tr: "Güzel cevap. Peki, ölümsüz olsan mutlu olur muydun?", en: "Nice answer. And if you were immortal, would you be happy?" },
              { who: "tom", tr: "Bilmiyorum… Bütün arkadaşlarım ölse ben yalnız kalırdım. Hayır, ölümsüz olmak istemezdim.", en: "I don't know… If all my friends died, I'd be alone. No, I wouldn't want to be immortal." },
              { who: "ayse", tr: "Ben de istemezdim. Son soru: Issız bir adada kalsan yanına kimi alırdın?", en: "Me neither. Last question: if you were stuck on a desert island, who would you take with you?" },
              { who: "tom", tr: "Seni tabii ki! Sen balık tutardın, ateş yakardın, ben de yemek pişirirdim.", en: "You, of course! You'd catch fish and light the fire, and I'd cook." },
              { who: "ayse", tr: "Neden ben balık tutuyorum? Senin yerinde olsam ben de yemek pişirmeyi seçerdim!", en: "Why am I the one catching fish? If I were you, I'd choose cooking too!" },
              { who: "tom", tr: "Ha ha! Bu arada, dün akşam beni aradın mı? Telefonum sessizdeydi.", en: "Ha ha! By the way, did you call me last night? My phone was on silent." },
              { who: "ayse", tr: "Evet! Kadıköy'de ücretsiz bir konser vardı. Gelseydin çok eğlenirdin.", en: "Yes! There was a free concert in Kadıköy. If you'd come, you'd have had a lot of fun." },
              { who: "tom", tr: "Eyvah! Bilseydim kesinlikle gelirdim!", en: "Oh no! If I'd known, I'd definitely have come!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Büyük ikramiye size çıksa?",
            intro: "Yılbaşından önce bir gazeteci İstanbul sokaklarında insanlara aynı soruyu sordu. Cevaplardaki <b>-ardı</b>'ları bul!",
            paragraphs: [
              { tr: "Yılbaşı yaklaşıyor ve herkes piyango bileti alıyor. Biz de sokaklarda insanlara sorduk: “Büyük ikramiye size çıksa ne yapardınız?” İşte cevaplar:", en: "New Year is approaching and everyone is buying lottery tickets. So we asked people on the street: “If you won the jackpot, what would you do?” Here are the answers:" },
              { tr: "<b>Zehra (22, üniversite öğrencisi):</b> “Önce okulumu bitirirdim, yoksa annem çok üzülürdü! Sonra bir dünya turuna çıkardım. Bir yıl boyunca bütün kıtaları gezerdim. Japonya'da kiraz çiçeklerini görürdüm, Arjantin'de tango öğrenirdim.”", en: "Zehra (22, university student): “First I'd finish my degree, otherwise my mum would be very upset! Then I'd go on a world tour. For a year I'd travel around every continent. I'd see the cherry blossoms in Japan and learn tango in Argentina.”" },
              { tr: "<b>Hasan Bey (47, taksi şoförü):</b> “Ben bu taksiyi bırakmazdım, işimi seviyorum. Ama kendime yeni bir taksi alırdım. Çocuklarıma da birer ev alırdım. Paranın bir kısmını köyümdeki okula bağışlardım. Ben o okulda okudum ama okulun hâlâ bir kütüphanesi yok.”", en: "Hasan Bey (47, taxi driver): “I wouldn't give up this taxi, I love my job. But I'd buy myself a new taxi. And I'd buy each of my children a house. I'd donate part of the money to the school in my village. I went to that school, but it still doesn't have a library.”" },
              { tr: "<b>Nermin Hanım (71, emekli öğretmen):</b> “Bu yaşta servet ne işime yarar? Ama yine de hayır demezdim! Torunlarıma yardım ederdim ve bir hayvan barınağı açardım. Sokaktaki kedilerin ve köpeklerin sıcak bir evi olurdu. Aslında gençken cesaretim olsaydı veteriner olurdum. Ama annem izin vermedi, ben de öğretmen oldum.”", en: "Nermin Hanım (71, retired teacher): “What use is a fortune to me at this age? But I still wouldn't say no! I'd help my grandchildren and open an animal shelter. The cats and dogs on the street would have a warm home. Actually, if I'd had the courage when I was young, I'd have become a vet. But my mother didn't allow it, so I became a teacher.”" },
              { tr: "<b>Efe (9, ilkokul öğrencisi):</b> “Bütün parayla dondurma alırdım! Sonra bir zaman makinesi yapardım. Ama ödevlerimi yapmazdım. Zengin olsam ödeve ne ihtiyacım olurdu ki?”", en: "Efe (9, primary school pupil): “I'd buy ice cream with all the money! Then I'd build a time machine. But I wouldn't do my homework. If I were rich, why would I need homework?”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Zehra önce ne yapardı?", options: ["Okulunu bitirirdi.", "Bir dünya turuna çıkardı.", "Bir ev alırdı."], answer: "Okulunu bitirirdi." },
              { q: "Hasan Bey taksiyi bırakır mıydı?", options: ["Hayır, bırakmazdı.", "Evet, hemen bırakırdı.", "Metinde yazmıyor."], answer: "Hayır, bırakmazdı." },
              { q: "Hasan Bey paranın bir kısmını nereye bağışlardı?", options: ["Köyündeki okula", "Bir hayvan barınağına", "Bir hastaneye"], answer: "Köyündeki okula" },
              { q: "Nermin Hanım gençken neden veteriner olmadı?", options: ["Cesareti yoktu ve annesi izin vermedi.", "Parası yoktu.", "Hayvanları sevmiyordu."], answer: "Cesareti yoktu ve annesi izin vermedi." },
              { q: "Efe neden ödevlerini yapmazdı?", options: ["Zengin olsa ödeve ihtiyacı olmazdı.", "Ödevleri çok zordu.", "Öğretmeni izin vermezdi."], answer: "Zengin olsa ödeve ihtiyacı olmazdı." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "Parantezdeki kişiye dikkat et ve doğru eki seç.",
            items: [
              { word: "ol", after: "(ben) Zengin … dünyayı gezerdim.", options: ["-sam", "-ursam", "-urdum"], answer: "-sam" },
              { word: "gel", after: "(ben) Zamanım olsa size …", options: ["-irdim", "-erdim", "-sem"], answer: "-irdim" },
              { word: "al", after: "(sen) Param olsa bu evi … mıydın?", options: ["-ır", "-sa", "-dı"], answer: "-ır" },
              { word: "yap", after: "(biz) Vaktimiz olsa bir pasta …", options: ["-ardık", "-ardınız", "-sak"], answer: "-ardık" },
              { word: "iste", after: "(ben, olumsuz) Ölümsüz olmak …", options: ["-mezdim", "-mazdım", "-meseydim"], answer: "-mezdim" },
              { word: "başvur", after: "(ben) Senin yerinde olsam o işe …", options: ["-urdum", "-urdun", "-sam"], answer: "-urdum" },
              { word: "kalk", after: "(onlar, geçmiş) Erken … otobüsü kaçırmazlardı.", options: ["-salardı", "-saydık", "-saydım"], answer: "-salardı" },
              { word: "ol", after: "(siz) Bahçeli bir eviniz …, ne yapardınız?", options: ["-sa", "-sanız", "-urdunuz"], answer: "-sa" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Param olsa yeni bir araba ___. (Ama param yok.)", options: ["alırdım", "alacağım", "aldım"], answer: "alırdım" },
              { q: "Param olursa yeni bir araba ___. (Belki olacak.)", options: ["alacağım", "alırdım", "alsaydım"], answer: "alacağım" },
              { q: "Senin yerinde ___ doktora giderdim.", options: ["olsam", "olursam", "olsaydın"], answer: "olsam" },
              { q: "Dün erken ___ otobüsü kaçırmazdım.", options: ["kalksaydım", "kalkarsam", "kalkardım"], answer: "kalksaydım" },
              { q: "Zengin olsan ne ___?", options: ["yapardın", "yapardım", "yaparsın"], answer: "yapardın" },
              { q: "Ölümsüz olsan mutlu olur ___?", options: ["muydun", "musun", "muydum"], answer: "muydun" },
              { q: "Bilseydim sana ___.", options: ["söylerdim", "söyleyeceğim", "söylüyorum"], answer: "söylerdim" },
              { q: "Bu kadar çok ___ karnın ağrımazdı.", options: ["yemeseydin", "yeseydin", "yemezdin"], answer: "yemeseydin" },
              { q: "– Bu ceketi alayım mı? – Ben ___ almazdım, çok pahalı.", options: ["olsam", "olursam", "olsaydı"], answer: "olsam" },
              { q: "Kuş ___ her gün denizin üstünde uçardım.", options: ["olsam", "olursam", "olacağım"], answer: "olsam" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Kimsenin seni göremediği hâl: ___", options: ["görünmez", "ölümsüz", "ıssız"], answer: "görünmez" },
              { q: "Hiç ölmeyen: ___", options: ["ölümsüz", "görünmez", "sihirli"], answer: "ölümsüz" },
              { q: "Bir saniyede başka bir yere gitmek: ___", options: ["ışınlanmak", "bağışlamak", "keşfetmek"], answer: "ışınlanmak" },
              { q: "İnsanların yaşamadığı, boş bir yer: ___", options: ["ıssız", "sihirli", "görünmez"], answer: "ıssız" },
              { q: "Dünyanın dışı, yıldızlar ve gezegenler: ___", options: ["uzay", "servet", "fırsat"], answer: "uzay" },
              { q: "Çok büyük bir para, zenginlik: ___", options: ["servet", "cesaret", "fırsat"], answer: "servet" },
              { q: "Parayı ya da eşyayı ihtiyacı olanlara karşılıksız vermek: ___", options: ["bağışlamak", "ışınlanmak", "sergilemek"], answer: "bağışlamak" },
              { q: "Korkmadan zor bir şeyi yapabilme gücü: ___", options: ["cesaret", "fırsat", "süper güç"], answer: "cesaret" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne yapardın?",
            intro: "Cevaplarında <b>-sa … -ardı</b> kullan. Geçmiş için <b>-saydı … -ardı</b>.",
            items: [
              { q: "Bir süper gücün olsa hangisini seçerdin? Neden?", sample: "Görünmez olmayı seçerdim, çünkü çok meraklıyım!", en: "If you had a superpower, which would you choose? Why?" },
              { q: "Bir zaman makinen olsa hangi yüzyıla giderdin?", sample: "15. yüzyıla giderdim ve Topkapı Sarayı'nın yapımını izlerdim.", en: "If you had a time machine, which century would you go to?" },
              { q: "Issız bir adada kalsan yanına hangi üç şeyi alırdın?", sample: "Bir bıçak, bir kitap ve bir şapka alırdım.", en: "If you were stuck on a desert island, which three things would you take?" },
              { q: "Büyük bir servetin olsa paranın bir kısmını nereye bağışlardın?", sample: "Çocuk hastanelerine bağışlardım.", en: "If you had a fortune, where would you donate part of it?" },
              { q: "Fırsatın olsa uzaya gider miydin?", sample: "Hayır, gitmezdim! Çok korkardım.", en: "If you had the chance, would you go to space?" },
              { q: "Sihirli bir değneğin olsa ilk ne yapardın?", sample: "Bütün dilleri bir günde öğrenirdim!", en: "If you had a magic wand, what would you do first?" },
              { q: "Arkadaşın başka bir şehirde iyi bir iş buldu ama gitmeye korkuyor. Ona ne dersin?", sample: "Senin yerinde olsam giderdim. Böyle bir fırsat her zaman gelmez.", en: "Your friend found a good job in another city but is scared to go. What do you say?" },
              { q: "Cesaretin olsa ne yapmak isterdin?", sample: "Cesaretim olsa paraşütle atlardım.", en: "If you had the courage, what would you like to do?" },
              { q: "Dün farklı ne yapsaydın bugün daha mutlu olurdun?", sample: "Erken yatsaydım bugün bu kadar yorgun olmazdım.", en: "What could you have done differently yesterday to be happier today?" },
              { q: "Oyun: Zincir! Öğretmenin başlasın, sen devam et: “Zengin olsam ev alırdım. Ev alsam…”", sample: "Ev alsam bir köpek alırdım. Köpeğim olsa her sabah parkta yürürdüm…", en: "Chain game: your teacher starts and you continue!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-sa … -ardı</b> ve <b>-saydı … -ardı</b> kullan.",
            items: [
              {
                task: "1. Bir süper gücün olsa hangisini seçerdin? Onunla neler yapardın, neler yapmazdın?",
                en: "If you had a superpower, which would you choose? What would and wouldn't you do with it?",
                words: ["süper güç", "-sam", "-ardım", "-mazdım", "bence"],
                min: 70,
                sample: "Bir süper gücüm olsa ışınlanmayı seçerdim. Çünkü ailem başka bir ülkede yaşıyor ve onları çok özlüyorum. Işınlanabilsem her pazar annemin evinde kahvaltı ederdim. Hafta içi de işe ışınlanırdım, böylece trafikte hiç vakit kaybetmezdim. Tatillerde bir saniyede Japonya'ya ya da Brezilya'ya giderdim. Uçak bileti almazdım, valiz hazırlamazdım. Ama bu gücü kötü bir şey için kullanmazdım. Belki doktorları ve ilaçları uzak köylere ışınlardım. Bence bu, dünyanın en kullanışlı süper gücü olurdu. Ne güzel olurdu!"
              },
              {
                task: "2. Hayatında önemli bir kararı anlat. Başka bir karar verseydin hayatın nasıl olurdu?",
                en: "Describe an important decision in your life. If you had decided differently, what would your life be like?",
                words: ["-saydım", "-ardım", "-mazdım", "belki", "fırsat"],
                min: 70,
                sample: "Beş yıl önce bir şirket bana Kanada'da bir iş teklif etti. Çok iyi bir fırsattı ama ben kabul etmedim, çünkü İstanbul'daki hayatımı çok seviyordum. Bazen düşünüyorum: Bu işi kabul etseydim hayatım nasıl olurdu? Belki şimdi Toronto'da yaşardım ve daha çok para kazanırdım. Belki kışın her gün kayak yapardım. Ama İstanbul'da kalmasaydım eşimle tanışmazdım ve Türkçe öğrenmeye hiç başlamazdım! Yani o gün başka bir karar verseydim bugün çok farklı biri olurdum. Ama aslında hayatımdan çok memnunum."
              }
            ]
          }
        ]
      },
      /* ---------------- 8. Ders: Sebep ---------------- */
      {
        title: "Asansör Bozuk Olduğu İçin…",
        summary: "-dığı için · yüzünden / sayesinde · -dan dolayı, nedeniyle · -mak için mi, -dığı için mi? · Apartman toplantısı",
        intro: "Ayşe ve Marie'nin apartmanında aylık toplantı var. Asansör bozuk, banyoda su kaçağı var, üst katta tadilat yapılıyor… Yönetici Rıza Bey herkesi dinliyor. Bu derste <b>sebep</b> bildirmeyi öğreneceğiz: <b>Asansör bozuk olduğu için merdivenleri kullanıyoruz. Gürültü yüzünden uyuyamıyorum.</b>",
        blocks: [
          {
            type: "scene",
            left: "riza",
            right: "ayse",
            leftText: "Asansör neden bozuldu?",
            rightText: "Çok eski olduğu için!",
            caption: "Apartman toplantısı. Yönetici Rıza Bey, Ayşe'yle asansörü konuşuyor.",
            setting: "apartment"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Apartman hayatı. Örneklerde sebebi bul: <b>-dığı için, yüzünden, sayesinde</b>.",
            items: [
              { tr: "yönetici", kind: "isim", en: "(building) manager, administrator", ex: "Yönetici, asansör bozulduğu için bütün komşulardan özür diledi.", exEn: "The building manager apologised to all the neighbours because the lift broke down." },
              { tr: "aidat", kind: "isim", en: "monthly service charge (in a building), membership fee", ex: "Doğalgaz pahalandığı için bu ay aidat da arttı.", exEn: "Because gas became more expensive, the service charge went up this month too." },
              { tr: "tadilat", kind: "isim", en: "renovation", ex: "Üst kattaki tadilat yüzünden üç haftadır sabah erken uyanıyoruz.", exEn: "Because of the renovation upstairs, we've been waking up early for three weeks." },
              { tr: "tesisatçı", kind: "isim", en: "plumber", ex: "Tesisatçı sayesinde su kaçağını bir saatte bulduk.", exEn: "Thanks to the plumber, we found the leak in an hour." },
              { tr: "kombi", kind: "isim", en: "combi boiler", ex: "Kombi bozulduğu için iki gün sıcak su yoktu.", exEn: "Because the boiler broke down, there was no hot water for two days." },
              { tr: "su kaçağı", kind: "isim", en: "water leak", ex: "Üst kattaki su kaçağı yüzünden banyonun tavanı ıslandı.", exEn: "Because of the leak upstairs, the bathroom ceiling got wet." },
              { tr: "küf", kind: "isim", en: "mould", ex: "Ev çok nemli olduğu için duvarlarda küf var.", exEn: "Because the house is very damp, there's mould on the walls." },
              { tr: "rahatsız etmek", kind: "fiil", en: "to disturb, bother", ex: "Gece yüksek sesle müzik dinlediğimiz için komşuları rahatsız ettik.", exEn: "We disturbed the neighbours because we listened to loud music at night." },
              { tr: "gecikmek", kind: "fiil", en: "to be late, be delayed", ex: "Parça yurt dışından geldiği için tamir bir hafta gecikti.", exEn: "Because the part came from abroad, the repair was delayed by a week." },
              { tr: "sebep olmak", kind: "fiil", en: "to cause (+ -a)", ex: "Su kaçağı duvarlarda küfe sebep oldu.", exEn: "The leak caused mould on the walls." },
              { tr: "oy vermek", kind: "fiil", en: "to vote", ex: "Bahçeye bank koymak için herkes evet oyu verdi.", exEn: "Everyone voted yes to putting a bench in the garden." },
              { tr: "karar almak", kind: "fiil", en: "to make / reach a decision (formal)", ex: "Toplantıda asansörü değiştirme kararı aldık.", exEn: "At the meeting we decided to replace the lift." }
            ]
          },
          {
            type: "note",
            title: "Hatırla: çünkü ve bu yüzden",
            text: "Sebebi zaten iki yolla söyleyebiliyoruz:<br>Merdivenleri kullanıyoruz, <b>çünkü</b> asansör bozuk.<br>Asansör bozuk, <b>bu yüzden</b> merdivenleri kullanıyoruz.<br>Bu derste sebebi <b>tek bir cümlenin içinde</b> söylemeyi öğreneceğiz: Asansör bozuk <b>olduğu için</b> merdivenleri kullanıyoruz."
          },
          {
            type: "table",
            title: "-dığı için: because",
            intro: "2. dersteki <b>-dık + iyelik</b>'in arkasına <b>için</b> ekleriz. Gelecek için <b>-acağı için</b>.",
            head: ["Kişi", "-dık + için", "-acak + için"],
            rows: [
              ["ben", "geldiğ<b>im için</b>", "geleceğ<b>im için</b>"],
              ["sen", "geldiğ<b>in için</b>", "geleceğ<b>in için</b>"],
              ["o", "geldiğ<b>i için</b>", "geleceğ<b>i için</b>"],
              ["biz", "geldiğ<b>imiz için</b>", "geleceğ<b>imiz için</b>"],
              ["siz", "geldiğ<b>iniz için</b>", "geleceğ<b>iniz için</b>"],
              ["onlar", "geldik<b>leri için</b>", "gelecek<b>leri için</b>"]
            ]
          },
          {
            type: "table",
            title: "Örnekler",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Asansör <b>bozuk olduğu için</b> merdivenleri kullanıyoruz.", "Because the lift is broken, we're using the stairs."],
              ["Dün çok <b>yorgun olduğum için</b> erken yattım.", "Because I was very tired yesterday, I went to bed early."],
              ["Yarın sular <b>kesileceği için</b> bugün su aldık.", "Because the water will be cut off tomorrow, we bought water today."],
              ["Türkçe <b>bilmediği için</b> çok zorlanıyor.", "Because she doesn't know Turkish, she's struggling a lot."],
              ["Evde kimse <b>olmadığı için</b> kargo geri gitti.", "Because nobody was home, the parcel went back."]
            ]
          },
          {
            type: "note",
            title: "Yazı dilinde: -dığından",
            text: "Resmî metinlerde <b>-dığı için</b> yerine <b>-dığından</b> da görürsün. Anlam aynı:<br>Asansör arızalı <b>olduğundan</b> merdivenleri kullanınız.<br>Konuşmada <b>-dığı için</b> çok daha yaygın."
          },
          {
            type: "table",
            title: "-mak için mi, -dığı için mi?",
            intro: "İkisinde de <b>için</b> var ama anlamları çok farklı! A2'deki <b>-mak için</b> amaç, <b>-dığı için</b> sebep bildirir.",
            wrap: true,
            head: ["Yapı", "Soru", "Örnek"],
            rows: [
              ["<b>-mak için</b> (amaç)", "Ne için? (in order to)", "Türkçe <b>öğrenmek için</b> kursa gidiyorum."],
              ["<b>-dığı için</b> (sebep)", "Neden? (because)", "Türkiye'de <b>yaşadığım için</b> Türkçe öğreniyorum."]
            ]
          },
          {
            type: "table",
            title: "İsimlerle: yüzünden, sayesinde, -dan dolayı",
            intro: "Sebep bir <b>isimse</b> bu kelimeleri kullanırız.",
            wrap: true,
            head: ["Kelime", "Ne zaman?", "Örnek"],
            rows: [
              ["<b>yüzünden</b>", "Kötü bir sonuç. Biraz suçlama var.", "Gürültü <b>yüzünden</b> uyuyamadım. · Senin <b>yüzünden</b> geç kaldık!"],
              ["<b>sayesinde</b>", "İyi bir sonuç. Teşekkür var.", "Kapıcı Hasan Efendi <b>sayesinde</b> bina tertemiz. · Senin <b>sayende</b> başardım!"],
              ["<b>-dan dolayı</b>", "Nötr, biraz daha resmî.", "Kardan <b>dolayı</b> okullar tatil."],
              ["<b>nedeniyle</b>", "Resmî: duyurular, haberler.", "Arıza <b>nedeniyle</b> asansör çalışmıyor."]
            ]
          },
          {
            type: "table",
            title: "Zamirlerle",
            head: ["Kişi", "yüzünden", "sayesinde"],
            rows: [
              ["ben", "benim yüz<b>ümden</b>", "benim saye<b>mde</b>"],
              ["sen", "senin yüz<b>ünden</b>", "senin saye<b>nde</b>"],
              ["o", "onun yüz<b>ünden</b>", "onun saye<b>sinde</b>"],
              ["biz", "bizim yüz<b>ümüzden</b>", "bizim saye<b>mizde</b>"],
              ["siz", "sizin yüz<b>ünüzden</b>", "sizin saye<b>nizde</b>"],
              ["onlar", "onlar<b>ın yüzünden</b>", "onlar<b>ın sayesinde</b>"]
            ]
          },
          {
            type: "note",
            title: "Konuşmada: sıcaktan, yorgunluktan, heyecandan",
            text: "Günlük konuşmada sebebi sadece <b>-dan</b> ekiyle de söyleriz. Özellikle duygular ve hava için çok doğal:<br><b>Sıcaktan</b> uyuyamadım. · <b>Yorgunluktan</b> ölüyorum! · <b>Heyecandan</b> hiçbir şey yiyemedim. · <b>Gülmekten</b> karnım ağrıdı!<br>Sorular: <b>Neden?</b> · <b>Niye?</b> (konuşmada çok yaygın) · <b>Ne diye?</b> (biraz kızgın: Ne diye bağırıyorsun?)"
          },
          {
            type: "dialogue",
            title: "Diyalog: Apartman toplantısı",
            left: "riza",
            lines: [
              { who: "riza", tr: "Komşular, hoş geldiniz. Toplantıya başlıyoruz. İlk konu: asansör. Asansör geçen hafta bozulduğu için iki gün çalışmadı. Hepinizden özür dilerim.", en: "Welcome, neighbours. We're starting the meeting. First topic: the lift. Because the lift broke down last week, it didn't work for two days. I apologise to you all." },
              { who: "ayse", tr: "Rıza Bey, biz beşinci katta oturuyoruz. Asansör bozuk olduğu için her gün beş kat merdiven çıktık!", en: "Rıza Bey, we live on the fifth floor. Because the lift was broken, we climbed five floors of stairs every day!" },
              { who: "marie", tr: "Ama bir faydası da oldu: Merdivenler sayesinde iki kilo verdim!", en: "But it had one benefit: thanks to the stairs I lost two kilos!" },
              { who: "riza", tr: "Ha ha! Tamirci yarın gelecek. Parça yurt dışından geldiği için tamir biraz gecikti.", en: "Ha ha! The repairman is coming tomorrow. Because the part is coming from abroad, the repair was delayed a bit." },
              { who: "ayse", tr: "Bir sorun daha var. Üst kattaki su kaçağı yüzünden banyomuzun tavanında küf oluştu.", en: "There's another problem. Because of the leak upstairs, mould has formed on our bathroom ceiling." },
              { who: "riza", tr: "Biliyorum. Tesisatçıyı aradım ama çok meşgul olduğu için ancak gelecek hafta gelebilecek.", en: "I know. I called the plumber, but because he's very busy, he can only come next week." },
              { who: "marie", tr: "Gelecek hafta mı? Küften dolayı Ayşe sürekli hapşırıyor!", en: "Next week? Ayşe keeps sneezing because of the mould!" },
              { who: "riza", tr: "Peki, o zaman bu hafta başka bir tesisatçı bulacağım. İkinci konu: Üçüncü kattaki komşumuz evinde tadilat yaptırıyor.", en: "All right, then I'll find another plumber this week. Second topic: our neighbour on the third floor is having renovation work done." },
              { who: "ayse", tr: "Evet, biliyoruz! Matkap sesleri yüzünden cumartesi bile sabah sekizde uyanıyoruz.", en: "Yes, we know! Because of the drilling we wake up at eight even on Saturdays." },
              { who: "riza", tr: "Sizi rahatsız ettikleri için ben de üzgünüm. Kurallara göre hafta sonu tadilat yapılmaz. Onlarla konuşacağım.", en: "I'm sorry too that they're disturbing you. According to the rules, no renovation work is done at weekends. I'll talk to them." },
              { who: "marie", tr: "Teşekkürler. Bir sorum daha var: Bu ay aidat neden arttı?", en: "Thank you. I have one more question: why did the service charge go up this month?" },
              { who: "riza", tr: "Doğalgaz pahalandığı için. Bir de kapıcımız Hasan Efendi'nin maaşı arttı. Ama onun sayesinde binamız tertemiz, değil mi?", en: "Because gas became more expensive. Also, the wages of our caretaker Hasan Efendi went up. But thanks to him our building is spotless, isn't it?" },
              { who: "ayse", tr: "Orası doğru. Hasan Efendi olmasa ne yapardık?", en: "That's true. What would we do without Hasan Efendi?" },
              { who: "riza", tr: "Son konu: Bahçeye iki bank koymak istiyoruz. Oy verelim. Kim evet diyor? … Herkes! Karar aldık.", en: "Last topic: we want to put two benches in the garden. Let's vote. Who says yes? … Everyone! The decision is made." },
              { who: "marie", tr: "Bu toplantı ne kadar kısa sürdü! Geçen ay iki saat sürmüştü.", en: "This meeting was so short! Last month it went on for two hours." },
              { who: "ayse", tr: "Çünkü Rıza Bey bu sefer börek getirdi. Herkesin ağzı dolu olduğu için kimse tartışmadı!", en: "Because Rıza Bey brought börek this time. Everyone's mouth was full, so nobody argued!" }
            ]
          },
          {
            type: "reading",
            variant: "ad",
            title: "Asansörün yanındaki duyuru",
            paragraphs: [
              { tr: "<b>APARTMAN YÖNETİMİNDEN DUYURU</b>", en: "NOTICE FROM THE BUILDING MANAGEMENT" },
              { tr: "Sayın komşularımız,", en: "Dear neighbours," },
              { tr: "Asansör arızası nedeniyle asansör çarşamba gününe kadar kullanılamayacak.", en: "Due to a fault, the lift cannot be used until Wednesday." },
              { tr: "Su tesisatındaki tadilat nedeniyle salı günü 10.00–16.00 arasında sular kesilecek.", en: "Due to work on the plumbing, the water will be cut off on Tuesday between 10:00 and 16:00." },
              { tr: "Anlayışınız için teşekkür ederiz. · Yönetici Rıza Akın", en: "Thank you for your understanding. · Building manager Rıza Akın" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Neden İstanbul'dan ayrıldım?",
            intro: "Serkan Bey, ailesiyle birlikte büyük şehirden küçük bir kasabaya taşındı. Bir dergiye sebeplerini anlatıyor. Bütün sebep ifadelerini bul!",
            paragraphs: [
              { tr: "Ben İstanbul'da doğdum ve otuz beş yıl orada yaşadım. Geçen yıl ailemle birlikte Ege'de küçük bir kasabaya taşındık. Arkadaşlarım hâlâ soruyor: “Neden İstanbul'dan ayrıldın?” İşte sebeplerim.", en: "I was born in Istanbul and lived there for thirty-five years. Last year my family and I moved to a small town in the Aegean. My friends still ask: “Why did you leave Istanbul?” Here are my reasons." },
              { tr: "Birincisi trafik. İşim şehrin öbür ucunda olduğu için her gün yolda üç saat geçiriyordum. Trafik yüzünden çocuklarımı akşamları sadece uyurken görüyordum.", en: "The first is traffic. Because my job was on the other side of the city, I spent three hours on the road every day. Because of the traffic I only saw my children asleep in the evenings." },
              { tr: "İkincisi fiyatlar. Kiralar çok yükseldiği için maaşımın yarısı eve gidiyordu. Bir de her ay aidat, faturalar… Bu yüzden hiç para biriktiremiyorduk.", en: "The second is prices. Because rents had gone up so much, half my salary went on the flat. And then every month the service charge, the bills… So we could never save any money." },
              { tr: "Üçüncüsü gürültü. Apartmanımızda kırk daire vardı. Sürekli tadilat ve inşaat seslerinden dolayı evde hiç sessizlik yoktu.", en: "The third is noise. There were forty flats in our building. Because of constant renovation and construction noise, there was never any quiet at home." },
              { tr: "Peki şimdi? İnternet sayesinde evden çalışabiliyorum. Kasabada kiralar düşük olduğu için küçük, bahçeli bir ev tuttuk. Çocuklar her gün bahçede oynuyor. Tabii burada da sorunlar var: Kasabada büyük bir hastane olmadığı için doktora gitmek zor. Kışın da her yer çok sessiz. Ama taşındığımız için çok mutluyuz. Sadece bazen İstanbul'un simidini ve Boğaz'ı özlüyorum!", en: "And now? Thanks to the internet I can work from home. Because rents in the town are low, we rented a small house with a garden. The children play in the garden every day. Of course there are problems here too: because there's no big hospital in the town, going to the doctor is difficult. And in winter everywhere is very quiet. But we're very happy that we moved. It's just that sometimes I miss Istanbul's simit and the Bosphorus!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Serkan Bey neden her gün yolda üç saat geçiriyordu?", options: ["İşi şehrin öbür ucunda olduğu için", "Çocuklarını okula götürdüğü için", "Arabası olmadığı için"], answer: "İşi şehrin öbür ucunda olduğu için" },
              { q: "Neden para biriktiremiyorlardı?", options: ["Kiralar çok yükseldiği için", "Serkan Bey işsiz olduğu için", "Çok tatile gittikleri için"], answer: "Kiralar çok yükseldiği için" },
              { q: "Serkan Bey şimdi ne sayesinde evden çalışabiliyor?", options: ["İnternet sayesinde", "Komşuları sayesinde", "Patronu sayesinde"], answer: "İnternet sayesinde" },
              { q: "Kasabada doktora gitmek neden zor?", options: ["Büyük bir hastane olmadığı için", "Yollar kötü olduğu için", "Doktorlar tatilde olduğu için"], answer: "Büyük bir hastane olmadığı için" },
              { q: "Duyuruya göre salı günü ne olacak?", options: ["Sular kesilecek.", "Asansör tamir edilecek.", "Toplantı yapılacak."], answer: "Sular kesilecek." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: -dığı için",
            intro: "Parantezdeki kişiye göre doğru eki seç.",
            items: [
              { word: "gel", after: "(ben) Geç … için özür dilerim.", options: ["-diğim", "-diğin", "-diği"], answer: "-diğim" },
              { word: "ol", after: "(o) Asansör bozuk … için merdivenden çıktık.", options: ["-duğu", "-duğum", "-duğumuz"], answer: "-duğu" },
              { word: "yağ", after: "(o) Kar … için okullar tatil.", options: ["-dığı", "-diği", "-dığım"], answer: "-dığı" },
              { word: "çalış", after: "(biz) Çok … için yorgunuz.", options: ["-tığımız", "-dığımız", "-tığınız"], answer: "-tığımız" },
              { word: "bil", after: "(sen) Türkçe … için sana soruyorum.", options: ["-diğin", "-diğim", "-dığın"], answer: "-diğin" },
              { word: "taşın", after: "(onlar, yarın) … için bugün kutu topluyorlar.", options: ["-acakları", "-dıkları", "-acağımız"], answer: "-acakları" },
              { word: "otur", after: "(siz) Beşinci katta … için asansörü en çok siz kullanıyorsunuz.", options: ["-duğunuz", "-duğumuz", "-dığınız"], answer: "-duğunuz" },
              { word: "iç", after: "(ben) Çok kahve … için uyuyamadım.", options: ["-tiğim", "-diğim", "-tığım"], answer: "-tiğim" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Gürültü ___ dün gece uyuyamadım.", options: ["yüzünden", "sayesinde", "için"], answer: "yüzünden" },
              { q: "Komşumuzun yardımı ___ kombiyi hemen onardık.", options: ["sayesinde", "yüzünden", "için"], answer: "sayesinde" },
              { q: "Senin ___ otobüsü kaçırdık!", options: ["yüzünden", "sayende", "için"], answer: "yüzünden" },
              { q: "Hasta ___ işe gitmedim.", options: ["olduğum için", "olmak için", "olduğu için"], answer: "olduğum için" },
              { q: "Türkçe ___ kursa gidiyorum. (amaç)", options: ["öğrenmek için", "öğrendiğim için", "öğreneceği için"], answer: "öğrenmek için" },
              { q: "___ uyuyamadım. (Hava çok sıcaktı.)", options: ["Sıcaktan", "Sıcakta", "Sıcağa"], answer: "Sıcaktan" },
              { q: "Duyuru: Arıza ___ asansör çalışmıyor.", options: ["nedeniyle", "sayesinde", "için"], answer: "nedeniyle" },
              { q: "– ___ geç kaldın? – Trafik vardı.", options: ["Niye", "Nasıl", "Nerede"], answer: "Niye" },
              { q: "Su kaçağı tavanda küfe ___.", options: ["sebep oldu", "karar aldı", "oy verdi"], answer: "sebep oldu" },
              { q: "Yarın sular ___ için bugün su aldık.", options: ["kesileceği", "kesildiğim", "kesilmek"], answer: "kesileceği" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Apartmanın işlerine bakan kişi: ___", options: ["yönetici", "tesisatçı", "kapıcı"], answer: "yönetici" },
              { q: "Apartmanda her ay ödenen ortak para: ___", options: ["aidat", "kira", "tadilat"], answer: "aidat" },
              { q: "Evi yenilemek için yapılan çalışma: ___", options: ["tadilat", "küf", "aidat"], answer: "tadilat" },
              { q: "Su borularını tamir eden kişi: ___", options: ["tesisatçı", "yönetici", "mimar"], answer: "tesisatçı" },
              { q: "Evi ısıtan ve sıcak su veren cihaz: ___", options: ["kombi", "asansör", "küf"], answer: "kombi" },
              { q: "Nemli duvarlarda çıkan yeşil ya da siyah lekeler: ___", options: ["küf", "su kaçağı", "tadilat"], answer: "küf" },
              { q: "Bir şey zamanında olmamak, geç olmak: ___", options: ["gecikmek", "rahatsız etmek", "oy vermek"], answer: "gecikmek" },
              { q: "Bir toplantıda “evet” ya da “hayır” demek: ___", options: ["oy vermek", "karar almak", "sebep olmak"], answer: "oy vermek" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Neden?",
            intro: "Cevaplarında <b>-dığı için</b>, <b>yüzünden</b>, <b>sayesinde</b> ve <b>-dan</b> kullan.",
            items: [
              { q: "Türkçeyi neden öğreniyorsun?", sample: "Türkiye'de yaşadığım için ve Türk arkadaşlarımla konuşmak için öğreniyorum.", en: "Why are you learning Turkish?" },
              { q: "En son ne yüzünden geç kaldın?", sample: "Geçen salı trafik yüzünden derse yirmi dakika geç kaldım.", en: "What made you late the last time?" },
              { q: "Kimin sayesinde bir şey başardın?", sample: "Öğretmenim sayesinde Türkçem çok gelişti.", en: "Thanks to whom did you achieve something?" },
              { q: "Evinde ya da apartmanında seni rahatsız eden bir şey var mı?", sample: "Üst kattaki komşunun köpeği yüzünden gece uyuyamıyorum.", en: "Is there anything that bothers you in your home or building?" },
              { q: "Senin ülkende apartmanlarda aidat var mı? Neler için ödenir?", sample: "Evet, var. Temizlik, asansör ve bahçe için ödenir.", en: "Is there a service charge in buildings in your country? What is it paid for?" },
              { q: "Hiç evinde tadilat yaptırdın mı? Neden?", sample: "Evet, mutfak çok eski olduğu için geçen yıl yeniledik.", en: "Have you ever had renovation work done? Why?" },
              { q: "Son zamanlarda bir şey gecikti mi? Neden?", sample: "Kargom kar yüzünden üç gün gecikti.", en: "Has anything been delayed recently? Why?" },
              { q: "Başka bir şehre taşınsan neden taşınırdın?", sample: "Denizi çok sevdiğim için İzmir'e taşınırdım.", en: "If you moved to another city, why would you move?" },
              { q: "Hiç heyecandan, korkudan ya da gülmekten bir şey yapamadın mı?", sample: "Sınavdan önce heyecandan hiçbir şey yiyemedim.", en: "Have you ever been unable to do something from excitement, fear or laughing?" },
              { q: "Oyun: “Niye?” zinciri! Öğretmenin bir cümle söylesin, sen hep “Niye?” diye sor.", sample: "– Bugün yorgunum. – Niye? – Gece uyumadığım için. – Niye? – Komşunun köpeği havladığı için!", en: "Game: the “Why?” chain! Your teacher says a sentence and you keep asking “Why?”." }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "Sebep bildir: <b>-dığı için</b>, <b>yüzünden</b>, <b>sayesinde</b>, <b>-dan dolayı</b>.",
            items: [
              {
                task: "1. Yöneticiye ya da ev sahibine kısa bir şikâyet e-postası yaz. Sorun ne? Neden oldu? Ne istiyorsun?",
                en: "Write a short complaint email to the building manager or landlord. What's the problem? Why did it happen? What do you want?",
                words: ["-dığı için", "yüzünden", "rahatsız", "rica ediyorum", "-manızı"],
                min: 70,
                sample: "Sayın Rıza Bey, ben 8 numaralı dairede oturan Marie. Size bir sorun için yazıyorum. Üst kattaki daireden gelen su kaçağı yüzünden banyomuzun tavanında küf oluştu. Küf yüzünden ev arkadaşımın alerjisi başladı ve ikimiz de çok rahatsızız. Geçen hafta tesisatçının çok meşgul olduğunu ve ancak gelecek hafta geleceğini söylediniz. Ama sorun her gün büyüyor. Bu yüzden bu hafta başka bir tesisatçı çağırmanızı rica ediyorum. Ayrıca tavanı da boyatmanızı istiyoruz. Yardımınız için şimdiden teşekkür ederim. Saygılarımla, Marie"
              },
              {
                task: "2. Neden şimdi yaşadığın şehirde yaşıyorsun? Bu şehrin iyi ve kötü yanları neler?",
                en: "Why do you live in the city you live in now? What are its good and bad sides?",
                words: ["-dığım için", "sayesinde", "yüzünden", "-dan dolayı", "bu yüzden"],
                min: 70,
                sample: "Ben üç yıldır İzmir'de yaşıyorum. Buraya iş bulduğum için taşındım. İzmir'i çok seviyorum, çünkü deniz her yerde! Kışlar ılık olduğu için ocak ayında bile sahilde yürüyebiliyorum. İzmirliler çok rahat ve güler yüzlü insanlar. Onlar sayesinde burada hiç yalnız hissetmedim. Tabii kötü yanları da var. Yazın sıcaktan dolayı öğleden sonra dışarı çıkamıyorum. Trafik yüzünden de işe bazen geç kalıyorum. Kiralar da son yıllarda çok arttı. Bu yüzden belki bir gün daha küçük bir şehre taşınırım. Ama şimdilik buradan ayrılmayı hiç düşünmüyorum."
              }
            ]
          }
        ]
      },
      /* ---------------- 9. Ders: rağmen, -dığı hâlde ---------------- */
      {
        title: "Her Şeye Rağmen Mezun Oldu!",
        summary: "-a rağmen · -masına rağmen · -dığı hâlde · yine de, buna rağmen · Hayallerinden vazgeçmeyenler",
        intro: "Kafenin sahibi Mehmet Bey bugün altmış bir yaşında üniversiteden mezun oluyor! Her gün on iki saat çalışmasına rağmen hiç pes etmedi. Tom ve Ayşe de mezuniyet törenine geldi. Bu derste beklenmeyen sonuçları anlatmayı öğreneceğiz: <b>Yorgun olmasına rağmen her gece ders çalıştı.</b>",
        blocks: [
          {
            type: "scene",
            left: "mehmet",
            right: "ayse",
            leftText: "Sonunda mezun oldum!",
            rightText: "Tebrikler!",
            caption: "Mezuniyet töreni. Ayşe, Mehmet Bey'i tebrik ediyor.",
            setting: "ceremony"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Başarı ve azim kelimeleri. Örneklerde <b>rağmen</b> ve <b>-dığı hâlde</b>'yi bul.",
            items: [
              { tr: "mezun olmak", kind: "fiil", en: "to graduate (+ -dan)", ex: "Mehmet Bey altmış bir yaşında olmasına rağmen üniversiteden mezun oldu.", exEn: "Although he's sixty-one, Mehmet Bey graduated from university." },
              { tr: "diploma", kind: "isim", en: "diploma, degree certificate", ex: "Diplomasını eline aldığında gözleri doldu.", exEn: "When he took his diploma in his hand, his eyes filled with tears." },
              { tr: "tören", kind: "isim", en: "ceremony", ex: "Yağmura rağmen mezuniyet töreni bahçede yapıldı.", exEn: "Despite the rain, the graduation ceremony was held in the garden." },
              { tr: "okuma yazma", kind: "isim", en: "reading and writing, literacy", ex: "Hatice Teyze yetmiş yaşında okuma yazma öğrendi.", exEn: "Auntie Hatice learned to read and write at seventy." },
              { tr: "engel", kind: "isim", en: "obstacle (engelli = disabled)", ex: "Hayatında birçok engel olmasına rağmen hiç pes etmedi.", exEn: "Although there were many obstacles in her life, she never gave up." },
              { tr: "azim", kind: "isim", en: "determination, perseverance", ex: "Büyük bir azimle çalıştı ve sonunda başardı.", exEn: "He worked with great determination and finally succeeded." },
              { tr: "pes etmek", kind: "fiil", en: "to give up (in a difficult situation)", ex: "Sınavı iki kez geçemediği hâlde pes etmedi.", exEn: "Even though he failed the exam twice, he didn't give up." },
              { tr: "vazgeçmek", kind: "fiil", en: "to give up (+ -dan), abandon (a plan, wish)", ex: "Herkes “Bu yaşta okul mu?” dediği hâlde hayalinden vazgeçmedi.", exEn: "Even though everyone said “School, at this age?”, he didn't give up his dream." },
              { tr: "hedef", kind: "isim", en: "goal, target", ex: "Mehmet Bey'in yeni hedefi yüksek lisans!", exEn: "Mehmet Bey's new goal is a master's degree!" },
              { tr: "zorluk", kind: "isim", en: "difficulty, hardship", ex: "Bütün zorluklara rağmen bir gün bile ders kaçırmadı.", exEn: "Despite all the difficulties, he didn't miss a single class." },
              { tr: "gurur duymak", kind: "fiil", en: "to be proud (+ -la / -dan)", ex: "Çocukları babalarıyla çok gurur duyuyor.", exEn: "His children are very proud of their father." },
              { tr: "desteklemek", kind: "fiil", en: "to support", ex: "Eşi onu her zaman destekledi.", exEn: "His wife always supported him." }
            ]
          },
          {
            type: "note",
            title: "Sebep mi, zıtlık mı?",
            text: "8. derste <b>sebep</b> öğrendik. Bu derste <b>beklenmeyen sonuç</b> var:<br>Hasta <b>olduğu için</b> işe gitmedi. → Normal sonuç.<br>Hasta <b>olmasına rağmen</b> işe gitti. → Beklenmeyen sonuç! (although, despite)<br>Aynı fikri iki cümleyle de söyleyebiliriz: Hastaydı. <b>Yine de</b> işe gitti."
          },
          {
            type: "table",
            title: "İsimle: -a rağmen",
            intro: "<b>rağmen</b> kendinden önceki isme <b>-a / -e</b> ekini ister.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Yağmur<b>a rağmen</b> tören bahçede yapıldı.", "Despite the rain, the ceremony was held in the garden."],
              ["Yaşı<b>na rağmen</b> çok enerjik.", "Despite her age, she's very energetic."],
              ["Bütün zorluklar<b>a rağmen</b> pes etmedi.", "Despite all the difficulties, he didn't give up."],
              ["<b>Her şeye rağmen</b> hayat güzel!", "Life is beautiful in spite of everything!"],
              ["Hava soğuktu. <b>Buna rağmen</b> denize girdik.", "It was cold. Even so, we went into the sea."]
            ]
          },
          {
            type: "table",
            title: "Fiille: -masına rağmen",
            intro: "Fiil kökü + <b>-ma / -me</b> + iyelik + <b>-a</b> + <b>rağmen</b>. 5. dersteki <b>-mesini istedi</b> yapısına benziyor, sadece son ek farklı. Tablodaki her kelimeden sonra <b>rağmen</b> gelir: çalışmama <b>rağmen</b>.",
            head: ["Kişi", "çalışmak", "olmak"],
            rows: [
              ["ben", "çalış<b>mama</b>", "ol<b>mama</b>"],
              ["sen", "çalış<b>mana</b>", "ol<b>mana</b>"],
              ["o", "çalış<b>masına</b>", "ol<b>masına</b>"],
              ["biz", "çalış<b>mamıza</b>", "ol<b>mamıza</b>"],
              ["siz", "çalış<b>manıza</b>", "ol<b>manıza</b>"],
              ["onlar", "çalış<b>malarına</b>", "ol<b>malarına</b>"]
            ]
          },
          {
            type: "note",
            title: "Dikkat: zaman yok!",
            text: "<b>-masına rağmen</b> geçmiş, şimdi ve gelecek için aynı kalır. Zamanı ana fiil gösterir:<br>Çok çalış<b>mama rağmen</b> sınavı geçe<b>medim</b>. (geçmiş)<br>Çok çalış<b>mama rağmen</b> hiç para biriktire<b>miyorum</b>. (şimdi)<br>İsim ve sıfatlarla <b>olmak</b>: yaşlı <b>olmasına</b> rağmen, öğrenci <b>olmama</b> rağmen.<br>Olumsuz: Hiç çalış<b>ma</b>ma<b>sına</b> rağmen sınavı geçti!"
          },
          {
            type: "table",
            title: "-dığı hâlde: Aynı anlam, başka yapı",
            intro: "2. dersteki <b>-dık + iyelik</b> + <b>hâlde</b>. Anlamı <b>-masına rağmen</b> ile aynı. Konuşmada genellikle şaşkınlık ya da biraz sitem var.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Çok çalış<b>tığım hâlde</b> sınavı geçemedim.", "Even though I studied a lot, I couldn't pass the exam."],
              ["Erken yat<b>tığı hâlde</b> sabah çok yorgundu.", "Even though she went to bed early, she was very tired in the morning."],
              ["Söz ver<b>diğin hâlde</b> gelmedin!", "Even though you promised, you didn't come!"],
              ["Herkes karşı <b>olduğu hâlde</b> hayalinden vazgeçmedi.", "Even though everyone was against it, he didn't give up his dream."]
            ]
          },
          {
            type: "table",
            title: "İki cümleyle: ama, yine de, buna rağmen",
            intro: "Konuşmada sık sık iki ayrı cümle kurarız. Bu daha kolay ve çok doğal!",
            wrap: true,
            head: ["Bağlaç", "Örnek"],
            rows: [
              ["<b>ama / fakat</b>", "Çok yorgundu <b>ama</b> ders çalıştı."],
              ["<b>yine de</b> (konuşmada: gene de)", "Çok yorgundu. <b>Yine de</b> ders çalıştı."],
              ["<b>buna rağmen</b>", "Sınavdan iki kez kaldı. <b>Buna rağmen</b> pes etmedi."],
              ["<b>her şeye rağmen</b>", "Zor bir yıldı ama <b>her şeye rağmen</b> mutluyum."]
            ]
          },
          {
            type: "table",
            title: "Konuşmada sık duyacakların",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["<b>Pes etmek yok!</b>", "Don't give up! / No giving up!"],
              ["<b>Vazgeçtim!</b>", "Forget it! / I've changed my mind!"],
              ["Seninle <b>gurur duyuyorum</b>.", "I'm proud of you."],
              ["<b>Emeğine sağlık!</b>", "Well done! (lit. health to your effort)"],
              ["<b>Öğrenmenin yaşı yok.</b>", "You're never too old to learn."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Mezuniyet töreninde",
            left: "mehmet",
            lines: [
              { who: "ayse", tr: "Tom, acele et! Tören başlıyor.", en: "Tom, hurry up! The ceremony is starting." },
              { who: "tom", tr: "Geldim, geldim! Trafik yüzünden geç kaldım. Aaa, Mehmet Bey orada! Mehmet Bey, tebrikler!", en: "I'm here, I'm here! I'm late because of the traffic. Oh, there's Mehmet Bey! Mehmet Bey, congratulations!" },
              { who: "mehmet", tr: "Teşekkürler çocuklar! Geldiğiniz için çok mutluyum.", en: "Thank you, kids! I'm very happy that you came." },
              { who: "ayse", tr: "Altı yılda bitirdiniz, değil mi? Ama kafede her gün on iki saat çalışıyorsunuz. Nasıl başardınız?", en: "You finished in six years, didn't you? But you work twelve hours a day at the café. How did you manage it?" },
              { who: "mehmet", tr: "Kolay olmadı. Gündüz kafede çalıştım, geceleri ders çalıştım. Çok yorgun olmama rağmen her gece en az iki saat kitap okudum.", en: "It wasn't easy. I worked at the café by day and studied at night. Even though I was very tired, I read for at least two hours every night." },
              { who: "tom", tr: "Hangi bölümden mezun oldunuz?", en: "Which department did you graduate from?" },
              { who: "mehmet", tr: "Tarih. Çocukken okumayı çok istememe rağmen ortaokuldan sonra okula devam edemedim. On dört yaşında babamın yanında, bu kafede çalışmaya başladım.", en: "History. Although I really wanted to study as a child, I couldn't continue school after middle school. At fourteen I started working with my father, in this café." },
              { who: "ayse", tr: "Hiç pes etmek istediniz mi?", en: "Did you ever want to give up?" },
              { who: "mehmet", tr: "Tabii! İkinci yıl bir sınavdan iki kez kaldım. Çok çalıştığım hâlde geçemedim. O zaman “Bu yaşta okulda ne işim var?” dedim.", en: "Of course! In the second year I failed an exam twice. Even though I studied hard, I couldn't pass. Then I said, “What am I doing at school at this age?”" },
              { who: "tom", tr: "Ama vazgeçmediniz!", en: "But you didn't give up!" },
              { who: "mehmet", tr: "Vazgeçmedim, çünkü ailem beni hep destekledi. Kızım her hafta bana sınav yapıyordu, tıpkı bir öğretmen gibi!", en: "I didn't, because my family always supported me. My daughter tested me every week, just like a teacher!" },
              { who: "ayse", tr: "Ne güzel! Kızınız da sizinle çok gurur duyuyor, değil mi?", en: "How lovely! Your daughter is very proud of you too, isn't she?" },
              { who: "mehmet", tr: "Ben de onunla gurur duyuyorum. Diplomayı bugün ondan almak istedim, ama kurallara göre diplomayı rektör veriyor.", en: "And I'm proud of her. I wanted to receive my diploma from her today, but according to the rules the rector hands it over." },
              { who: "tom", tr: "Peki şimdi diplomanızla ne yapacaksınız?", en: "So what will you do with your diploma now?" },
              { who: "mehmet", tr: "Kafede çalışmaya devam edeceğim tabii. Ama artık müşterilerime çayla birlikte bir de tarih dersi vereceğim!", en: "I'll carry on working at the café of course. But from now on I'll give my customers a history lesson along with their tea!" },
              { who: "ayse", tr: "Yeni hedefiniz ne?", en: "What's your new goal?" },
              { who: "mehmet", tr: "Yüksek lisans! Öğrenmenin yaşı yok.", en: "A master's degree! You're never too old to learn." },
              { who: "tom", tr: "Emeğinize sağlık, Mehmet Bey! Ben de bir gün Türkçeden mezun olacağım!", en: "Well done, Mehmet Bey! One day I'll graduate in Turkish too!" },
              { who: "ayse", tr: "Önce derse zamanında gelmeyi öğren, Tom!", en: "First learn to come to class on time, Tom!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Yetmiş yaşında ilk mektup",
            intro: "Bir gazetenin “İlham veren insanlar” köşesinden. Bütün <b>rağmen</b> ve <b>-dığı hâlde</b>'leri bul!",
            paragraphs: [
              { tr: "Hatice Teyze, Sivas'ın küçük bir köyünde doğdu. Okul köyden çok uzak olduğu için babası onu okula göndermedi. Hatice küçük yaşta tarlada çalışmaya başladı ve on yedi yaşında evlendi.", en: "Auntie Hatice was born in a small village in Sivas. Because the school was very far from the village, her father didn't send her to school. Hatice started working in the fields at a young age and married at seventeen." },
              { tr: "Yıllar geçti. Hatice Teyze'nin dört çocuğu ve on bir torunu oldu. Okuma yazma bilmediği hâlde hayatını çok iyi idare etti: Pazarda alışveriş yaptı, parasını hesapladı, bütün çocuklarını okuttu. Ama bir şey onu hep üzdü: Torunlarının telefon mesajlarını okuyamıyordu.", en: "The years went by. Auntie Hatice had four children and eleven grandchildren. Even though she couldn't read or write, she managed her life very well: she shopped at the market, counted her money and put all her children through school. But one thing always made her sad: she couldn't read her grandchildren's text messages." },
              { tr: "Yetmiş yaşındayken köyde bir okuma yazma kursu açıldı. Hatice Teyze ilk gün sınıfa girdiğinde çok utandı, çünkü sınıftaki en yaşlı öğrenci oydu. Gözleri iyi görmemesine rağmen her gün kursa gitti. Akşamları da torunlarıyla birlikte ödev yaptı.", en: "When she was seventy, a literacy course opened in the village. On the first day, when Auntie Hatice walked into the classroom, she felt very embarrassed, because she was the oldest student in the class. Although her eyesight was poor, she went to the course every day. In the evenings she did homework together with her grandchildren." },
              { tr: "Altı ay sonra Hatice Teyze hayatının ilk mektubunu yazdı. Mektup en küçük torunu Defne'ye gidiyordu: “Canım torunum, artık senin mesajlarını kendim okuyabiliyorum.” Defne mektubu okuduğunda ağladı.", en: "Six months later Auntie Hatice wrote the first letter of her life. It was to her youngest granddaughter, Defne: “My dear granddaughter, now I can read your messages myself.” When Defne read the letter, she cried." },
              { tr: "Bugün Hatice Teyze seksen yaşında ve bütün zorluklara rağmen yazmayı hiç bırakmadı. Her akşam köyünün eski hikâyelerini bir deftere yazıyor. Geçen yıl torunları bu hikâyelerden küçük bir kitap yaptı. Hatice Teyze'ye göre öğrenmenin yaşı yok: “İnsan isterse her şeyi başarır.”", en: "Today Auntie Hatice is eighty and, despite all the difficulties, she has never stopped writing. Every evening she writes the old stories of her village in a notebook. Last year her grandchildren made a little book of these stories. According to Auntie Hatice, you're never too old to learn: “If you really want something, you can achieve anything.”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Hatice Teyze neden okula gitmedi?", options: ["Okul köyden çok uzak olduğu için", "Okumayı sevmediği için", "Hasta olduğu için"], answer: "Okul köyden çok uzak olduğu için" },
              { q: "Okuma yazma bilmediği hâlde neler yaptı?", options: ["Alışveriş yaptı ve çocuklarını okuttu.", "Öğretmen oldu.", "Kitap yazdı."], answer: "Alışveriş yaptı ve çocuklarını okuttu." },
              { q: "Hatice Teyze'yi en çok ne üzüyordu?", options: ["Torunlarının mesajlarını okuyamaması", "Köyden ayrılması", "Gözlerinin iyi görmemesi"], answer: "Torunlarının mesajlarını okuyamaması" },
              { q: "Gözleri iyi görmemesine rağmen ne yaptı?", options: ["Her gün kursa gitti.", "Kurstan vazgeçti.", "Gözlük almadı."], answer: "Her gün kursa gitti." },
              { q: "Mehmet Bey diplomasıyla ne yapacak?", options: ["Kafede çalışmaya devam edecek.", "Öğretmen olacak.", "Kafeyi satacak."], answer: "Kafede çalışmaya devam edecek." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "<b>-masına rağmen</b> ya da <b>-dığı hâlde</b> için doğru eki seç.",
            items: [
              { word: "çalış", after: "(ben) Çok … rağmen sınavı geçemedim.", options: ["-mama", "-mana", "-masına"], answer: "-mama" },
              { word: "ol", after: "(o) Yaşlı … rağmen çok enerjik.", options: ["-masına", "-mamıza", "-duğu için"], answer: "-masına" },
              { word: "iste", after: "(sen) Çok … rağmen gidemedin.", options: ["-mene", "-meme", "-mesine"], answer: "-mene" },
              { word: "yağ", after: "(o) Kar … rağmen okullar açık.", options: ["-masına", "-dığı için", "-mana"], answer: "-masına" },
              { word: "bil", after: "(biz) Cevabı … hâlde söylemedik.", options: ["-diğimiz", "-diğiniz", "-memize"], answer: "-diğimiz" },
              { word: "uyu", after: "(onlar) Erken … hâlde çok yorgunlar.", options: ["-dukları", "-duğu", "-yacakları"], answer: "-dukları" },
              { word: "ye", after: "(siz) Çok … hâlde hâlâ açsınız!", options: ["-diğiniz", "-diğimiz", "-mesine"], answer: "-diğiniz" },
              { word: "Yağmur", after: "… rağmen tören bahçede yapıldı.", options: ["-a", "-dan", "-ı"], answer: "-a" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Hasta ___ işe gitti.", options: ["olmasına rağmen", "olduğu için", "olmak için"], answer: "olmasına rağmen" },
              { q: "Hasta ___ işe gitmedi.", options: ["olduğu için", "olmasına rağmen", "olduğu hâlde"], answer: "olduğu için" },
              { q: "Kar ___ uçak zamanında kalktı.", options: ["yağmasına rağmen", "yağdığı için", "yağmak için"], answer: "yağmasına rağmen" },
              { q: "___ rağmen denize girdik. (Hava çok soğuktu.)", options: ["Soğuğa", "Soğuktan", "Soğuğu"], answer: "Soğuğa" },
              { q: "Çok çalıştığım ___ sınavı geçemedim.", options: ["hâlde", "için", "rağmen"], answer: "hâlde" },
              { q: "Bütün zorluklara ___ pes etmedi.", options: ["rağmen", "sayesinde", "için"], answer: "rağmen" },
              { q: "Çok pahalıydı. ___ aldım, çünkü çok beğendim.", options: ["Yine de", "Bu yüzden", "Çünkü"], answer: "Yine de" },
              { q: "Çok yorgundu. ___ yürümeye devam etti.", options: ["Buna rağmen", "Bu yüzden", "Bunun için"], answer: "Buna rağmen" },
              { q: "Mehmet Bey altmış yaşında ___ mezun oldu.", options: ["olmasına rağmen", "olduğu için", "olsa"], answer: "olmasına rağmen" },
              { q: "Herkes karşı olduğu hâlde hayalinden ___.", options: ["vazgeçmedi", "vazgeçti", "vazgeçerdi"], answer: "vazgeçmedi" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Okulu ya da üniversiteyi bitirmek: ___", options: ["mezun olmak", "vazgeçmek", "desteklemek"], answer: "mezun olmak" },
              { q: "Okulu bitirince aldığın belge: ___", options: ["diploma", "tören", "hedef"], answer: "diploma" },
              { q: "Önemli bir gün için yapılan resmî kutlama: ___", options: ["tören", "engel", "azim"], answer: "tören" },
              { q: "Önüne çıkan ve seni durduran şey: ___", options: ["engel", "hedef", "diploma"], answer: "engel" },
              { q: "Zorluklara rağmen çalışmaya devam etme gücü: ___", options: ["azim", "zorluk", "tören"], answer: "azim" },
              { q: "Zor bir durumda “Artık yapamam” deyip bırakmak: ___", options: ["pes etmek", "gurur duymak", "mezun olmak"], answer: "pes etmek" },
              { q: "Ulaşmak istediğin sonuç: ___", options: ["hedef", "engel", "zorluk"], answer: "hedef" },
              { q: "Birine yardım edip yanında olmak: ___", options: ["desteklemek", "vazgeçmek", "pes etmek"], answer: "desteklemek" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Pes etmek yok!",
            intro: "Cevaplarında <b>-a rağmen</b>, <b>-masına rağmen</b>, <b>-dığı hâlde</b> ve <b>yine de</b> kullan.",
            items: [
              { q: "Çok istemene rağmen yapamadığın bir şey var mı?", sample: "Çocukken çok istememe rağmen piyano dersi alamadım.", en: "Is there something you couldn't do even though you really wanted to?" },
              { q: "Çok yorgun olmana rağmen bir şey yaptığın bir günü anlat.", sample: "Çok yorgun olmama rağmen arkadaşımın doğum günü partisine gittim.", en: "Describe a day you did something even though you were very tired." },
              { q: "Hiç bir şeyden vazgeçtin mi? Neden?", sample: "Evet, gitar çalmaktan vazgeçtim, çünkü hiç vaktim yoktu.", en: "Have you ever given something up? Why?" },
              { q: "Hayatında en çok neyle gurur duyuyorsun?", sample: "Başka bir ülkede tek başıma yaşadığım için kendimle gurur duyuyorum.", en: "What are you most proud of in your life?" },
              { q: "Türkçe öğrenirken en büyük zorluk ne?", sample: "Bence ekler! Ama bütün zorluklara rağmen devam ediyorum.", en: "What's the biggest difficulty in learning Turkish?" },
              { q: "Bu yılki hedefin ne?", sample: "Bu yılki hedefim B1 sınavını geçmek.", en: "What's your goal this year?" },
              { q: "Seni en çok kim destekliyor?", sample: "Annem beni her zaman destekliyor.", en: "Who supports you the most?" },
              { q: "Hiç bir mezuniyet törenine katıldın mı? Nasıldı?", sample: "Evet, kendi törenim çok güzeldi. Yağmura rağmen bütün ailem geldi.", en: "Have you ever been to a graduation ceremony? What was it like?" },
              { q: "Tanıdığın biri engellere rağmen bir şey başardı mı?", sample: "Kuzenim görme engelli olmasına rağmen avukat oldu.", en: "Has someone you know achieved something despite obstacles?" },
              { q: "Oyun: Öğretmenin bir durum söylesin, sen “rağmen” ile bitir!", sample: "– Hava çok soğuk. – Soğuğa rağmen denize girdim!", en: "Game: your teacher gives a situation and you finish it with “rağmen”!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-masına rağmen</b>, <b>-dığı hâlde</b>, <b>buna rağmen</b> ve <b>yine de</b> kullan.",
            items: [
              {
                task: "1. Zorluklara rağmen bir şeyi başardığın bir zamanı anlat.",
                en: "Describe a time you achieved something despite difficulties.",
                words: ["-masına rağmen", "-dığım hâlde", "pes etmek", "desteklemek", "gurur duymak"],
                min: 70,
                sample: "Üç yıl önce ehliyet almaya karar verdim. Çok heyecanlı biri olmama rağmen sürücü kursuna yazıldım. İlk sınavda çok heyecanlandım ve arabayı çalıştırmayı unuttum! Tabii sınavı geçemedim. İkinci sınava çok çalıştığım hâlde yine geçemedim. Arkadaşlarım “Belki araba sürmek sana göre değil” dedi. Ama ben pes etmedim. Hocam beni her zaman destekledi ve bana sakin olmayı öğretti. Üçüncü sınavda bütün heyecanıma rağmen her şeyi doğru yaptım ve ehliyetimi aldım! O gün kendimle çok gurur duydum. Şimdi her hafta sonu arabamla deniz kenarına gidiyorum."
              },
              {
                task: "2. Engellere rağmen başarılı olan birini anlat. Tanıdığın biri ya da ünlü biri olabilir.",
                en: "Describe someone who succeeded despite obstacles. It can be someone you know or someone famous.",
                words: ["engel", "-masına rağmen", "azim", "mezun olmak", "hedef"],
                min: 70,
                sample: "Helen Keller 1880'de Amerika'da doğdu. Bir buçuk yaşındayken ağır bir hastalık geçirdi ve hem görme hem de işitme yeteneğini kaybetti. Görmemesine ve duymamasına rağmen öğretmeni Anne Sullivan sayesinde elle yapılan işaretlerle konuşmayı öğrendi. Daha sonra okumayı ve yazmayı da öğrendi. Büyük bir azimle çalıştı ve 1904'te üniversiteden mezun oldu. Görme ve işitme engelli olduğu hâlde üniversiteyi bitiren ilk insandı. Sonra kitaplar yazdı ve birçok ülkede konuşmalar yaptı. Engelli insanlara yardım etmeyi hayatının en büyük hedefi yaptı. Onun hayatı bana şunu öğretiyor: Azmin varsa hiçbir engel seni durduramaz."
              }
            ]
          }
        ]
      },
      /* ---------------- 10. Ders: -arak / -erek ---------------- */
      {
        title: "Türkçeyi Dizi İzleyerek Öğrendim",
        summary: "-arak / -erek · olarak · -ıp mı, -arak mı? · koşa koşa, seve seve · Dil öğrenme yöntemleri",
        intro: "Marie'nin Türkçesi son aylarda çok gelişti. Tom çok merak ediyor: Nasıl? Marie sırrını anlatıyor: <b>Dizi izleyerek, şarkı söyleyerek ve Ayşe'yle konuşarak!</b> Bu derste bir işi <b>nasıl</b> yaptığımızı anlatmayı öğreneceğiz: <b>-arak / -erek</b>.",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "marie",
            leftText: "Nasıl bu kadar akıcısın?",
            rightText: "Dizi izleyerek!",
            caption: "Tom ve Marie kafede dil öğrenme yöntemlerini konuşuyor.",
            setting: "cafe"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Dil öğrenme kelimeleri. Örneklerde <b>-arak / -erek</b>'i bul.",
            items: [
              { tr: "telaffuz", kind: "isim", en: "pronunciation", ex: "Telaffuzumu Türk dizilerini izleyerek geliştirdim.", exEn: "I improved my pronunciation by watching Turkish TV series." },
              { tr: "aksan", kind: "isim", en: "accent", ex: "Marie'nin Türkçesinde hafif bir Fransız aksanı var.", exEn: "There's a slight French accent in Marie's Turkish." },
              { tr: "akıcı", kind: "sıfat", en: "fluent", ex: "Her gün konuşarak pratik yaparsan bir yılda akıcı konuşabilirsin.", exEn: "If you practise by speaking every day, you can speak fluently within a year." },
              { tr: "anadil", kind: "isim", en: "mother tongue, native language", ex: "Marie'nin anadili Fransızca ama İngilizce ve Türkçe de konuşuyor.", exEn: "Marie's mother tongue is French, but she also speaks English and Turkish." },
              { tr: "yöntem", kind: "isim", en: "method", ex: "Herkesin farklı bir öğrenme yöntemi var.", exEn: "Everyone has a different way of learning." },
              { tr: "not almak", kind: "fiil", en: "to take notes", ex: "Derste not alarak dinlersen daha çok hatırlarsın.", exEn: "If you listen in class while taking notes, you'll remember more." },
              { tr: "taklit etmek", kind: "fiil", en: "to imitate", ex: "Oyuncuları taklit ederek cümleleri yüksek sesle tekrarlıyorum.", exEn: "I repeat sentences out loud, imitating the actors." },
              { tr: "tahmin etmek", kind: "fiil", en: "to guess", ex: "Bilmediğim kelimelerin anlamını cümleye bakarak tahmin ediyorum.", exEn: "I guess the meaning of words I don't know by looking at the sentence." },
              { tr: "özgüven", kind: "isim", en: "self-confidence", ex: "Türklerle konuşarak pratik yapınca özgüvenim arttı.", exEn: "When I practised by talking to Turkish people, my confidence grew." },
              { tr: "ilerlemek", kind: "fiil", en: "to make progress, advance", ex: "Her gün biraz çalışarak çok hızlı ilerledim.", exEn: "By studying a little every day, I made very fast progress." },
              { tr: "tekrarlamak", kind: "fiil", en: "to repeat, revise", ex: "Yeni kelimeleri yüksek sesle tekrarlayarak ezberliyorum.", exEn: "I memorise new words by repeating them out loud." },
              { tr: "şarkı sözü", kind: "isim", en: "song lyrics", ex: "Şarkı sözlerini okuyarak dinlemek çok faydalı.", exEn: "Listening to songs while reading the lyrics is very useful." }
            ]
          },
          {
            type: "table",
            title: "-arak / -erek nasıl eklenir?",
            intro: "Büyük ünlü uyumu: <b>a, ı, o, u</b> → <b>-arak</b> · <b>e, i, ö, ü</b> → <b>-erek</b>. Fiil ünlüyle bitiyorsa araya <b>y</b> girer.",
            wrap: true,
            head: ["Fiil", "-arak / -erek"],
            rows: [
              ["konuşmak", "konuş<b>arak</b>"],
              ["gülmek", "gül<b>erek</b>"],
              ["okumak", "oku<b>yarak</b>"],
              ["izlemek", "izle<b>yerek</b>"],
              ["etmek", "ed<b>erek</b> (t → d): taklit ederek, tahmin ederek"],
              ["gitmek", "gid<b>erek</b>"]
            ]
          },
          {
            type: "table",
            title: "Ne anlama gelir?",
            intro: "Soru hep aynı: <b>Nasıl?</b>",
            wrap: true,
            head: ["Anlam", "Örnek", "İngilizce"],
            rows: [
              ["yöntem (by …ing)", "Türkçeyi dizi <b>izleyerek</b> öğrendim.", "I learned Turkish by watching series."],
              ["aynı anda (while …ing)", "Bana <b>gülerek</b> baktı.", "She looked at me smiling."],
              ["ulaşım", "Okula <b>yürüyerek</b> gidiyorum.", "I walk to school. (on foot)"],
              ["olumsuz: -madan (A2)", "Sözlük <b>kullanmadan</b> okudum.", "I read it without using a dictionary."]
            ]
          },
          {
            type: "note",
            title: "olarak: as, in the role of",
            text: "<b>olmak</b> fiilinin bu hâli çok yaygın ve isimlerle kullanılır:<br>Öğretmen <b>olarak</b> çalışıyorum. (as a teacher)<br>Doğum günümde hediye <b>olarak</b> bir kitap aldım. (as a present)<br><b>İlk olarak</b> … (first of all) · <b>Genel olarak</b> … (in general) · <b>Kişisel olarak</b> … (personally)"
          },
          {
            type: "table",
            title: "-ıp mı, -arak mı?",
            intro: "A2'de <b>-ıp</b> öğrendik. İkisi de iki fiili bağlar ama anlamları farklı!",
            wrap: true,
            head: ["Yapı", "Anlam", "Örnek"],
            rows: [
              ["<b>-ıp</b>", "önce bu, sonra o (and then)", "Kahvaltı yap<b>ıp</b> evden çıktım."],
              ["<b>-arak</b>", "nasıl? / aynı anda", "Kahve iç<b>erek</b> ders çalıştım."]
            ]
          },
          {
            type: "note",
            title: "-arak mı, -ken mi?",
            text: "<b>-arak</b>: Ana fiil <b>nasıl</b> yapıldı? İki fiilin öznesi aynı kişi olmalı.<br>Müzik dinle<b>yerek</b> yemek yaptım. (Ben dinledim, ben yaptım.)<br><b>-ken</b>: <b>Ne zaman</b>? Özneler farklı olabilir.<br>Ben yemek yapar<b>ken</b> telefon çaldı. (Ben yaptım, telefon çaldı.)"
          },
          {
            type: "table",
            title: "Konuşmada: koşa koşa, seve seve",
            intro: "Günlük konuşmada fiil kökü + <b>-a / -e</b> iki kez tekrar edilir. Anlam -arak'a yakın ama daha canlı!",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Çocuklar okuldan eve <b>koşa koşa</b> geldi.", "The children came home from school running."],
              ["<b>Güle güle</b> kullan!", "Enjoy it! (said about a new thing)"],
              ["– Yardım eder misin? – <b>Seve seve!</b>", "– Will you help me? – With pleasure!"],
              ["Bunu <b>bile bile</b> yaptın!", "You did it on purpose! (knowing full well)"],
              ["Türkçe <b>konuşa konuşa</b> öğrenilir.", "You learn Turkish by speaking it (again and again)."],
              ["<b>Yavaş yavaş</b> ilerliyorum.", "I'm making progress little by little."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Marie'nin sırrı",
            left: "tom",
            lines: [
              { who: "tom", tr: "Marie, Türkçen son aylarda çok gelişti! Nasıl bu kadar akıcı konuşuyorsun?", en: "Marie, your Turkish has improved so much in recent months! How do you speak so fluently?" },
              { who: "marie", tr: "Teşekkürler! Aslında büyük bir sırrım yok. Her gün biraz dinleyerek ve konuşarak çalışıyorum.", en: "Thanks! Actually I don't have any big secret. I study a little every day by listening and speaking." },
              { who: "tom", tr: "Ben de her gün çalışıyorum ama telaffuzum hâlâ kötü.", en: "I study every day too, but my pronunciation is still bad." },
              { who: "marie", tr: "Ben telaffuzumu Türk dizilerini izleyerek geliştirdim. Oyuncuları taklit ederek cümleleri yüksek sesle tekrarlıyorum.", en: "I improved my pronunciation by watching Turkish series. I repeat the sentences out loud, imitating the actors." },
              { who: "tom", tr: "Yüksek sesle mi? Evde tek başına mı?", en: "Out loud? On your own at home?" },
              { who: "marie", tr: "Evet! Komşular beni deli sanıyor herhalde.", en: "Yes! The neighbours probably think I'm crazy." },
              { who: "tom", tr: "Peki kelimeleri nasıl öğreniyorsun? Ben liste yaparak ezberliyorum ama hemen unutuyorum.", en: "And how do you learn words? I memorise them by making lists, but I forget them straight away." },
              { who: "marie", tr: "Ben liste yapmak yerine şarkı sözlerini kullanıyorum. Sözleri defterime yazıp bilmediğim kelimelerin anlamını tahmin etmeye çalışıyorum. Sonra sözlüğe bakıyorum.", en: "Instead of making lists, I use song lyrics. I write the lyrics in my notebook and try to guess the meaning of the words I don't know. Then I look in the dictionary." },
              { who: "tom", tr: "Akıllıca bir yöntem!", en: "That's a clever method!" },
              { who: "marie", tr: "Bir de Ayşe'yle dil değişimi yapıyoruz. Haftada iki kez buluşup bir saat Türkçe, bir saat Fransızca konuşuyoruz.", en: "And Ayşe and I do a language exchange. We meet twice a week and speak Turkish for an hour and French for an hour." },
              { who: "tom", tr: "Ama ben konuşurken hata yapmaktan korkuyorum. Hiç özgüvenim yok.", en: "But I'm afraid of making mistakes when I speak. I have no confidence at all." },
              { who: "marie", tr: "Ben de başta çok utanıyordum. Ama Ayşe bana “Hata yaparak öğrenirsin” dedi. Artık hiç utanmıyorum.", en: "I used to be very embarrassed at first too. But Ayşe told me, “You learn by making mistakes.” Now I'm not embarrassed at all." },
              { who: "emre", tr: "Buyurun, çaylarınız! Marie Hanım, Türkçeniz harika olmuş! Aksanınız neredeyse hiç yok.", en: "Here you are, your teas! Marie Hanım, your Turkish has become great! You hardly have an accent at all." },
              { who: "marie", tr: "Sağ olun, Emre Bey! Görüyor musun Tom? Türkçe konuşa konuşa öğrenilir!", en: "Thank you, Emre Bey! See, Tom? You learn Turkish by speaking it!" },
              { who: "tom", tr: "Tamam, ikna oldum. Bugünden itibaren yavaş yavaş, ama sadece Türkçe! Emre Bey, bir çay daha lütfen.", en: "OK, I'm convinced. From today on, little by little, but only Turkish! Emre Bey, another tea please." },
              { who: "emre", tr: "Seve seve! Hem de Türk çayı!", en: "With pleasure! And Turkish tea, too!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Japoncayı anime izleyerek öğrendim",
            intro: "Ankaralı Kaan (24), bir dil öğrenme blogunda hikâyesini anlatıyor. Bütün <b>-arak / -erek</b>'leri bul!",
            paragraphs: [
              { tr: "On dört yaşındayken bir arkadaşım bana bir Japon animesi önerdi. İlk bölümü İngilizce altyazıyla izledim ve hemen bağımlı oldum! Birkaç ay boyunca her akşam anime izleyerek Japonca kelimeler duydum. Bir gün fark ettim: Altyazıya bakmadan bazı cümleleri anlıyordum.", en: "When I was fourteen, a friend recommended a Japanese anime to me. I watched the first episode with English subtitles and was instantly hooked! For a few months, every evening, I heard Japanese words by watching anime. One day I noticed that I understood some sentences without looking at the subtitles." },
              { tr: "Sonra ciddi olarak çalışmaya başladım. Japon alfabelerini internetteki videolardan öğrendim. Her gün yeni kelimeleri bir deftere yazarak ve yüksek sesle tekrarlayarak ezberledim. En sevdiğim karakterleri taklit ederek konuşmaya çalıştım. Annem odamdan gelen sesleri duyunca çok şaşırıyordu!", en: "Then I started studying seriously. I learned the Japanese alphabets from videos online. Every day I memorised new words by writing them in a notebook and repeating them out loud. I tried to speak by imitating my favourite characters. When my mum heard the voices coming from my room, she'd be very surprised!" },
              { tr: "On sekiz yaşında internette Japon bir arkadaş buldum: Yuki. O Türkçe öğrenmek istiyordu, ben de Japonca. Haftada iki kez görüntülü konuşarak birbirimize yardım ettik. Yuki benim hatalarımı gülerek düzeltiyordu. Ama hata yaparak öğrendiğim için özgüvenim her ay biraz daha arttı.", en: "At eighteen I found a Japanese friend online: Yuki. She wanted to learn Turkish, and I wanted to learn Japanese. We helped each other by video-calling twice a week. Yuki would correct my mistakes, laughing. But because I was learning by making mistakes, my confidence grew a little more every month." },
              { tr: "Geçen yıl ilk kez Japonya'ya gittim. Tokyo'da üç hafta boyunca hiç İngilizce kullanmadan dolaştım. Bir restoranda garson bana “Japoncanız çok akıcı!” dedi. O an hayatımın en mutlu anlarından biriydi.", en: "Last year I went to Japan for the first time. I got around Tokyo for three weeks without using any English. In a restaurant a waiter said to me, “Your Japanese is very fluent!” That moment was one of the happiest of my life." },
              { tr: "Size tavsiyem şu: Sevdiğiniz bir şeyi yaparak öğrenin. Ben anime izleyerek başladım; siz belki futbol izleyerek ya da yemek tarifleri okuyarak başlarsınız. Ve hata yapmaktan korkmayın. Bir dil konuşa konuşa öğrenilir!", en: "My advice to you is this: learn by doing something you love. I started by watching anime; maybe you'll start by watching football or reading recipes. And don't be afraid of making mistakes. You learn a language by speaking it!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Kaan Japonca kelimeleri ilk olarak nasıl duydu?", options: ["Anime izleyerek", "Kursa giderek", "Japonya'ya giderek"], answer: "Anime izleyerek" },
              { q: "Kelimeleri nasıl ezberledi?", options: ["Deftere yazarak ve yüksek sesle tekrarlayarak", "Sadece dinleyerek", "Uygulama kullanarak"], answer: "Deftere yazarak ve yüksek sesle tekrarlayarak" },
              { q: "Kaan ve Yuki birbirlerine nasıl yardım etti?", options: ["Görüntülü konuşarak", "Mektup yazarak", "Aynı okula giderek"], answer: "Görüntülü konuşarak" },
              { q: "Kaan Tokyo'da nasıl dolaştı?", options: ["Hiç İngilizce kullanmadan", "Bir rehberle", "Sadece İngilizce konuşarak"], answer: "Hiç İngilizce kullanmadan" },
              { q: "Kaan'ın en önemli tavsiyesi ne?", options: ["Sevdiğiniz bir şeyi yaparak öğrenin.", "Kelime listeleri yapın.", "Önce gramer öğrenin."], answer: "Sevdiğiniz bir şeyi yaparak öğrenin." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "Doğru eki seç. Ünlü uyumuna ve <b>y</b> harfine dikkat!",
            items: [
              { word: "izle", after: "Türkçeyi dizi … öğrendim.", options: ["-yerek", "-yarak", "-erek"], answer: "-yerek" },
              { word: "konuş", after: "Ayşe'yle … pratik yapıyorum.", options: ["-arak", "-erek", "-yarak"], answer: "-arak" },
              { word: "yürü", after: "Okula … gidiyorum.", options: ["-yerek", "-erek", "-arak"], answer: "-yerek" },
              { word: "gül", after: "Bana … baktı.", options: ["-erek", "-arak", "-yerek"], answer: "-erek" },
              { word: "oku", after: "Kitabı sesli … çalışıyorum.", options: ["-yarak", "-arak", "-yerek"], answer: "-yarak" },
              { word: "dinle", after: "Müzik … ders çalışıyorum.", options: ["-yerek", "-yarak", "-erek"], answer: "-yerek" },
              { word: "bak", after: "Haritaya … yolu bulduk.", options: ["-arak", "-erek", "-yarak"], answer: "-arak" },
              { word: "kullan", after: "Hiç sözlük … okudum. (sözlüksüz)", options: ["-madan", "-arak", "-ıp"], answer: "-madan" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Türkçeyi dizi ___ öğrendim.", options: ["izleyerek", "izlemek için", "izlediği için"], answer: "izleyerek" },
              { q: "Eve ___ yemek yaptım. (Önce geldim, sonra yaptım.)", options: ["gelip", "gelerek", "gelmeden"], answer: "gelip" },
              { q: "Hiç sözlük ___ bu kitabı okudum!", options: ["kullanmadan", "kullanarak", "kullanıp"], answer: "kullanmadan" },
              { q: "Ben yemek ___ telefon çaldı.", options: ["yaparken", "yaparak", "yapıp"], answer: "yaparken" },
              { q: "Bir okulda öğretmen ___ çalışıyorum.", options: ["olarak", "olup", "olarken"], answer: "olarak" },
              { q: "Çocuklar okuldan eve ___ geldi. (çok hızlı)", options: ["koşa koşa", "güle güle", "seve seve"], answer: "koşa koşa" },
              { q: "– Bana yardım eder misin? – ___!", options: ["Seve seve", "Bile bile", "Koşa koşa"], answer: "Seve seve" },
              { q: "Okula otobüsle değil, ___ gidiyorum.", options: ["yürüyerek", "yürüyüp", "yürümeden"], answer: "yürüyerek" },
              { q: "Bunu ___ yaptın! (Biliyordun ama yine de yaptın.)", options: ["bile bile", "güle güle", "seve seve"], answer: "bile bile" },
              { q: "Korkma! Hata ___ öğrenirsin.", options: ["yaparak", "yapmadan", "yapmak için"], answer: "yaparak" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Bir kelimeyi söyleme şeklin: ___", options: ["telaffuz", "yöntem", "özgüven"], answer: "telaffuz" },
              { q: "Başka bir dili konuşurken anadilinden gelen ses: ___", options: ["aksan", "anadil", "şarkı sözü"], answer: "aksan" },
              { q: "Hiç durmadan, rahatça konuşan: ___", options: ["akıcı", "yöntem", "aksan"], answer: "akıcı" },
              { q: "Bir insanın çocukken ailesinden öğrendiği ilk dil: ___", options: ["anadil", "aksan", "telaffuz"], answer: "anadil" },
              { q: "Bir işi yapma yolu: ___", options: ["yöntem", "özgüven", "aksan"], answer: "yöntem" },
              { q: "Birinin konuşmasını ya da hareketlerini aynen yapmak: ___", options: ["taklit etmek", "tahmin etmek", "not almak"], answer: "taklit etmek" },
              { q: "Kendine ve yapabileceklerine inanmak: ___", options: ["özgüven", "telaffuz", "yöntem"], answer: "özgüven" },
              { q: "Daha iyiye doğru gitmek, gelişmek: ___", options: ["ilerlemek", "tekrarlamak", "tahmin etmek"], answer: "ilerlemek" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Sen nasıl öğreniyorsun?",
            intro: "Cevaplarında <b>-arak / -erek</b>, <b>-madan</b> ve <b>olarak</b> kullan.",
            items: [
              { q: "Türkçeyi nasıl öğreniyorsun? En iyi yöntemin ne?", sample: "Dizi izleyerek ve her gün kelime tekrarlayarak öğreniyorum.", en: "How are you learning Turkish? What's your best method?" },
              { q: "Anadilin ne? Başka hangi dilleri konuşuyorsun?", sample: "Anadilim İngilizce. Biraz da İspanyolca konuşuyorum.", en: "What's your mother tongue? What other languages do you speak?" },
              { q: "Türkçede telaffuzu senin için en zor kelime hangisi?", sample: "Bence “ağaç” ve “değil” gibi ğ harfi olan kelimeler çok zor.", en: "Which Turkish word is the hardest for you to pronounce?" },
              { q: "İşe ya da okula nasıl gidiyorsun?", sample: "Genellikle yürüyerek gidiyorum, yağmurlu günlerde metroyla.", en: "How do you get to work or school?" },
              { q: "Derste not alarak mı dinlersin, sadece dinleyerek mi?", sample: "Not alarak dinlerim, yoksa her şeyi unuturum.", en: "Do you listen in class taking notes or just listening?" },
              { q: "Hangi şarkıcıyı ya da oyuncuyu taklit edebilirsin?", sample: "Sevdiğim bir Türk şarkıcıyı taklit ederek şarkı söyleyebilirim!", en: "Which singer or actor can you imitate?" },
              { q: "Ne zaman özgüvenin artıyor?", sample: "Bir Türk'le hiç İngilizce kullanmadan konuştuğumda özgüvenim artıyor.", en: "When does your confidence grow?" },
              { q: "Bir kelimenin anlamını bilmediğinde ne yaparsın?", sample: "Önce cümleye bakarak tahmin ederim, sonra sözlüğe bakarım.", en: "What do you do when you don't know the meaning of a word?" },
              { q: "Hangi şarkının sözlerini ezbere biliyorsun?", sample: "Çocukken en sevdiğim şarkının bütün sözlerini hâlâ ezbere biliyorum!", en: "Which song do you know the lyrics of by heart?" },
              { q: "Oyun: Pandomim! Bir hareketi yap, arkadaşın ya da öğretmenin “-arak” ile tahmin etsin.", sample: "Şarkı söyleyerek yemek yapıyorsun! · Gülerek yürüyorsun!", en: "Mime game: act something out and the others guess using “-arak”." }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-arak / -erek</b>, <b>-ıp</b>, <b>-madan</b> ve <b>olarak</b> kullan.",
            items: [
              {
                task: "1. Türkçe öğrenme yöntemlerini anlat. Neler yaparak öğreniyorsun? Ne işe yarıyor, ne yaramıyor?",
                en: "Describe your methods for learning Turkish. What do you do to learn? What works and what doesn't?",
                words: ["-arak / -erek", "-madan", "yöntem", "telaffuz", "ilerlemek"],
                min: 70,
                sample: "Ben Türkçeyi birkaç farklı yöntemle öğreniyorum. Her sabah işe giderken Türkçe podcast dinliyorum. Akşamları Türk dizilerini Türkçe altyazıyla izleyerek yeni kelimeler öğreniyorum. Bilmediğim kelimelerin anlamına hemen sözlükte bakmadan, önce tahmin etmeye çalışıyorum. Telaffuzumu geliştirmek için oyuncuları taklit ederek cümleleri yüksek sesle tekrarlıyorum. Bir de haftada bir Türk bir arkadaşımla buluşup sadece Türkçe konuşuyorum. Bu yöntemler sayesinde çok hızlı ilerledim. Ama kelime listeleri benim için işe yaramıyor. Listeleri ezberleyerek öğrendiğim kelimeleri hemen unutuyorum!"
              },
              {
                task: "2. Bir arkadaşına şehrini gezmesi için tavsiye ver. Şehrini en iyi nasıl gezer?",
                en: "Give a friend advice on visiting your city. What's the best way to see it?",
                words: ["-arak", "-ıp", "yürüyerek", "ilk olarak"],
                min: 60,
                sample: "İstanbul'u gezmek istiyorsan bence en iyi yol yürüyerek gezmek. İlk olarak sabah erkenden Sultanahmet'e gidip Ayasofya'yı ve Topkapı Sarayı'nı gez. Öğleden sonra Galata Köprüsü'nden yürüyerek Karaköy'e geç. Orada balık ekmek yiyerek Haliç'i izleyebilirsin. Akşamüstü vapura binip Kadıköy'e git. Vapurda çay içerek martılara simit atabilirsin. Kadıköy'de çarşıda dolaşarak akşam yemeği için güzel bir yer bul. Bu planı dene, sonra kendi yöntemini bulursun!"
              }
            ]
          }
        ]
      },
      /* ---------------- 11. Ders: -alı / -eli, -ana kadar, -ar -maz, -dıkça ---------------- */
      {
        title: "Pamuk Geleli Hayatım Değişti",
        summary: "-alı / -eli · -dığından beri · -ana / -ene kadar · -ar -maz · -dıkça · Hayvan sahiplenmek",
        intro: "Ayşe iki ay önce barınaktan bir köpek sahiplendi: <b>Pamuk</b>! Tom onları parkta görüyor. Ayşe anlatıyor: <b>Pamuk geleli hayatım değişti. Eve gelir gelmez üstüme atlıyor…</b> Bu derste zaman bildiren dört yeni yapı öğreneceğiz: <b>-alı / -eli</b> (since), <b>-ana / -ene kadar</b> (until), <b>-ar -maz</b> (as soon as) ve <b>-dıkça / -dikçe</b> (the more…, whenever…).",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Bu tatlı köpek kimin?",
            rightText: "Benim! Adı Pamuk.",
            caption: "Tom parkta Ayşe'yi ve yeni köpeği Pamuk'u görüyor.",
            setting: "dogpark"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Hayvanlar ve sorumluluk. Örneklerdeki yeni zaman yapılarına dikkat et!",
            items: [
              { tr: "sahiplenmek", kind: "fiil", en: "to adopt (an animal)", ex: "Pamuk'u iki ay önce barınaktan sahiplendim.", exEn: "I adopted Pamuk from the shelter two months ago." },
              { tr: "barınak", kind: "isim", en: "animal shelter", ex: "Barınakta Pamuk'u görür görmez ona âşık oldum.", exEn: "As soon as I saw Pamuk at the shelter, I fell in love with her." },
              { tr: "sokak hayvanı", kind: "isim", en: "stray animal", ex: "Sokak hayvanlarını gördükçe çok üzülüyorum.", exEn: "Every time I see stray animals, I feel very sad." },
              { tr: "veteriner", kind: "isim", en: "vet, veterinarian", ex: "Pamuk iyileşene kadar her hafta veterinere gittik.", exEn: "We went to the vet every week until Pamuk got better." },
              { tr: "aşı", kind: "isim", en: "vaccine, vaccination", ex: "Bütün aşıları bitene kadar Pamuk'u parka çıkaramadım.", exEn: "I couldn't take Pamuk to the park until all her vaccinations were done." },
              { tr: "tasma", kind: "isim", en: "collar; leash", ex: "Parka girer girmez Pamuk'un tasmasını çıkarıyorum.", exEn: "As soon as we enter the park, I take off Pamuk's leash." },
              { tr: "mama", kind: "isim", en: "pet food", ex: "Mama kabının sesini duyar duymaz koşarak geliyor.", exEn: "As soon as she hears the sound of the food bowl, she comes running." },
              { tr: "havlamak", kind: "fiil", en: "to bark", ex: "Kapı çaldıkça Pamuk havlıyor.", exEn: "Every time the doorbell rings, Pamuk barks." },
              { tr: "yavru", kind: "isim", en: "baby animal; puppy, kitten", ex: "Pamuk barınağa geldiğinde daha üç aylık bir yavruydu.", exEn: "When Pamuk came to the shelter, she was just a three-month-old puppy." },
              { tr: "alışmak", kind: "fiil", en: "to get used to (+ -a)", ex: "Pamuk yeni evine alışana kadar çok korktu.", exEn: "Pamuk was very scared until she got used to her new home." },
              { tr: "sadık", kind: "sıfat", en: "loyal, faithful", ex: "Köpekler çok sadık hayvanlar; sahiplerini hiç unutmuyorlar.", exEn: "Dogs are very loyal animals; they never forget their owners." },
              { tr: "sorumluluk", kind: "isim", en: "responsibility", ex: "Bir hayvan sahiplenmek büyük bir sorumluluk.", exEn: "Adopting an animal is a big responsibility." }
            ]
          },
          {
            type: "table",
            title: "1. -alı / -eli: since",
            intro: "Fiil + <b>-alı / -eli</b> = o olaydan bu yana. Arkasından çoğunlukla <b>… oldu</b> ya da <b>beri</b> gelir. Fiil ünlüyle bitiyorsa araya <b>y</b> girer.",
            wrap: true,
            head: ["Fiil → -alı / -eli", "Örnek"],
            rows: [
              ["gelmek → gel<b>eli</b>", "Pamuk gel<b>eli</b> evimiz çok neşeli."],
              ["taşınmak → taşın<b>alı</b>", "Bu eve taşın<b>alı</b> üç yıl oldu."],
              ["başlamak → başla<b>yalı</b>", "Türkçeye başla<b>yalı</b> çok ilerledim."],
              ["görüşmemek → görüşme<b>yeli</b>", "Görüşme<b>yeli</b> çok oldu!"]
            ]
          },
          {
            type: "note",
            title: "-alı mı, -dığından beri mi?",
            text: "2. derste öğrendiğin <b>-dık</b> ile de “since” diyebiliriz: <b>-dığından beri</b>. Bu yapı kişi eki alır, bu yüzden kimin yaptığı çok açık:<br>Pamuk'u sahiplen<b>diğimden beri</b> her sabah erken kalkıyorum.<br>Sen git<b>tiğinden beri</b> çok sıkılıyorum.<br>A2'deki <b>-dan beri</b>'yi hatırla: iki aydan beri, pazartesiden beri. Konuşmada üçü de çok sık: <b>Pamuk geleli</b> = <b>Pamuk geldiğinden beri</b>."
          },
          {
            type: "table",
            title: "2. -ana / -ene kadar: until",
            intro: "Fiil + <b>-ana / -ene kadar</b> = o an gelinceye kadar. İsimlerle zaten biliyorsun: akşama kadar, saat beşe kadar. Fiil ünlüyle bitiyorsa: <b>-yana / -yene</b>.",
            wrap: true,
            head: ["Fiil", "-ana / -ene kadar", "Örnek"],
            rows: [
              ["gelmek", "gel<b>ene kadar</b>", "Ben eve gel<b>ene kadar</b> Pamuk kapıda bekliyor."],
              ["alışmak", "alış<b>ana kadar</b>", "Yeni evine alış<b>ana kadar</b> çok korktu."],
              ["bitmek", "bit<b>ene kadar</b>", "Aşılar bit<b>ene kadar</b> parka çıkamadı."],
              ["uyumak", "uyu<b>yana kadar</b>", "Çocuk uyu<b>yana kadar</b> masal okudum."]
            ]
          },
          {
            type: "note",
            title: "Bilgi: -ıncaya kadar",
            text: "Kitaplarda ve resmî dilde aynı anlamda <b>-ıncaya / -inceye kadar</b> da görürsün: gel<b>inceye kadar</b>, iyileş<b>inceye kadar</b>. Günlük konuşmada <b>-ana / -ene kadar</b> çok daha yaygın."
          },
          {
            type: "table",
            title: "3. -ar -maz: as soon as",
            intro: "Aynı fiil iki kez: <b>geniş zaman</b> + <b>olumsuz geniş zaman</b>. İki olay hemen arka arkaya olur. A2'deki <b>-ınca</b>'ya benzer ama daha hızlı!",
            wrap: true,
            head: ["Fiil", "-ar -maz", "Örnek"],
            rows: [
              ["gelmek", "gel<b>ir</b> gel<b>mez</b>", "Eve gel<b>ir</b> gel<b>mez</b> üstüme atlıyor."],
              ["açmak", "aç<b>ar</b> aç<b>maz</b>", "Kapıyı aç<b>ar</b> aç<b>maz</b> dışarı koştu."],
              ["görmek", "gör<b>ür</b> gör<b>mez</b>", "Onu gör<b>ür</b> gör<b>mez</b> sevdim."],
              ["uyanmak", "uyan<b>ır</b> uyan<b>maz</b>", "Uyan<b>ır</b> uyan<b>maz</b> onu gezdiriyorum."]
            ]
          },
          {
            type: "table",
            title: "4. -dıkça / -dikçe: the more…, whenever…",
            intro: "<b>-dık</b> + <b>-ça</b>. Dikkat: sert ünsüzden sonra <b>t</b> olur: git<b>tikçe</b>, konuş<b>tukça</b>, yap<b>tıkça</b>. İki anlamı var:",
            wrap: true,
            head: ["Anlam", "Örnek", "İngilizce"],
            rows: [
              ["the more … the more", "Pamuk büyü<b>dükçe</b> sakinleşiyor.", "The bigger Pamuk gets, the calmer she becomes."],
              ["the more … the more", "Türkçe konuş<b>tukça</b> daha akıcı oluyorum.", "The more I speak Turkish, the more fluent I get."],
              ["whenever, every time", "Kapı çal<b>dıkça</b> havlıyor.", "She barks every time the doorbell rings."],
              ["gittikçe = giderek", "Hava git<b>tikçe</b> soğuyor.", "The weather is getting colder and colder."]
            ]
          },
          {
            type: "note",
            title: "Kişi eki yok!",
            text: "<b>-alı</b>, <b>-ana kadar</b>, <b>-ar -maz</b> ve <b>-dıkça</b> kişi eki almaz. Kimin yaptığını özne söyler:<br><b>Ben</b> gelene kadar · <b>Sen</b> gelir gelmez · <b>Biz</b> konuştukça · <b>Siz</b> gideli<br>Sadece <b>-dığından beri</b> kişi eki alır: geldi<b>ğimden</b> beri, geldi<b>ğinden</b> beri."
          },
          {
            type: "table",
            title: "Günlük konuşmada çok sık",
            intro: "Bu cümleleri Türkler her gün kullanır.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["<b>Görüşmeyeli</b> çok oldu! Nasılsın?", "Long time no see! How are you?"],
              ["Eve <b>varır varmaz</b> haber ver!", "Let me know as soon as you get home!"],
              ["Ben <b>dönene kadar</b> burada bekle.", "Wait here until I get back."],
              ["<b>Gittikçe</b> güzelleşiyorsun!", "You're getting more and more beautiful!"],
              ["Seni <b>gördükçe</b> mutlu oluyorum.", "Every time I see you, I'm happy."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Parkta yeni bir arkadaş",
            left: "tom",
            lines: [
              { who: "tom", tr: "Ayşe! Merhaba! Bu tatlı köpek kimin?", en: "Ayşe! Hi! Whose is this sweet dog?" },
              { who: "ayse", tr: "Merhaba Tom! Benim! Adı Pamuk. İki ay önce barınaktan sahiplendim.", en: "Hi Tom! Mine! Her name is Pamuk. I adopted her from the shelter two months ago." },
              { who: "tom", tr: "Pamuk mu? Bembeyaz, adı çok yakışmış! Ama bana hiç bahsetmedin.", en: "Pamuk? She's snow-white, the name really suits her! But you never mentioned it to me." },
              { who: "ayse", tr: "Benim için de sürpriz oldu. Bir gün barınağa mama götürmek için gittim. Pamuk'u görür görmez ona âşık oldum!", en: "It was a surprise for me too. One day I went to the shelter to take some pet food. As soon as I saw Pamuk, I fell in love with her!" },
              { who: "tom", tr: "Peki yeni evine hemen alıştı mı?", en: "So did she get used to her new home straight away?" },
              { who: "ayse", tr: "Hayır, ilk günler çok korkuyordu. Alışana kadar hep yatağın altında saklandı. Ama artık evin patronu o!", en: "No, she was very scared the first few days. She hid under the bed the whole time until she got used to it. But now she's the boss of the house!" },
              { who: "tom", tr: "Hayatın çok değişti mi?", en: "Has your life changed a lot?" },
              { who: "ayse", tr: "Çok! Pamuk geleli her sabah altıda kalkıyorum. Uyanır uyanmaz onu gezdiriyorum. Tasmayı elime alır almaz kapıya koşuyor!", en: "A lot! Since Pamuk arrived, I get up at six every morning. As soon as I wake up, I take her for a walk. The moment I pick up the leash, she runs to the door!" },
              { who: "tom", tr: "Sen mi? Altıda mı? Sen sabahları hiç kalkamazdın!", en: "You? At six? You could never get up in the mornings!" },
              { who: "ayse", tr: "Haklısın. Ama bir hayvan sahiplenmek büyük bir sorumluluk. Mamasını vereceksin, onu gezdireceksin, veterinere götüreceksin…", en: "You're right. But adopting an animal is a big responsibility. You have to feed her, walk her, take her to the vet…" },
              { who: "tom", tr: "Veteriner pahalı değil mi?", en: "Isn't the vet expensive?" },
              { who: "ayse", tr: "Biraz. Aşıları bitene kadar her ay gittik. Bir de Pamuk yavruyken hastalandı. İyileşene kadar çok korktum.", en: "A bit. We went every month until her vaccinations were finished. And Pamuk got ill when she was a puppy. I was very scared until she got better." },
              { who: "tom", tr: "Sen işteyken ne yapıyor? Yalnız mı kalıyor?", en: "What does she do while you're at work? Does she stay alone?" },
              { who: "ayse", tr: "Evet. Komşum söyledi: Ben eve gelene kadar kapının önünde bekliyor. Kapıyı açar açmaz da üstüme atlıyor!", en: "Yes. My neighbour told me: she waits by the door until I get home. And as soon as I open the door, she jumps on me!" },
              { who: "tom", tr: "Ne kadar sadık! Peki çok havlıyor mu? Komşular şikâyet etmiyor mu?", en: "How loyal! Does she bark a lot, though? Don't the neighbours complain?" },
              { who: "ayse", tr: "Sadece kapı çaldıkça havlıyor. Veteriner de söyledi: Büyüdükçe daha sakin olacak.", en: "She only barks when the doorbell rings. The vet said it too: the older she gets, the calmer she'll be." },
              { who: "tom", tr: "Çocukken hep bir köpek isterdim ama annem izin vermezdi. Pamuk'a baktıkça ben de bir köpek istiyorum!", en: "I always wanted a dog as a child, but my mum wouldn't allow it. The more I look at Pamuk, the more I want a dog too!" },
              { who: "ayse", tr: "O zaman cumartesi barınağa birlikte gidelim! Ama söz ver, sadece bakacağız!", en: "Then let's go to the shelter together on Saturday! But promise me, we're only going to look!" },
              { who: "tom", tr: "Söz! Ama bir köpeği görür görmez âşık olursam?", en: "Promise! But what if I fall in love with a dog the moment I see it?" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Mahallenin köpeği Karabaş",
            intro: "İzmir'de küçük bir mahallenin hikâyesi. <b>-alı</b>, <b>-ana kadar</b>, <b>-ar -maz</b> ve <b>-dıkça</b>'ları bul!",
            paragraphs: [
              { tr: "Karabaş bu mahalleye geleli on yıl oldu. Kimin köpeği? Herkesin! Bakkal ona her sabah mama veriyor, eczacı su kabını dolduruyor. Çocuklar okuldan çıkar çıkmaz onunla top oynuyor. Mahalle her yıl para toplayıp Karabaş'ın aşılarını yaptırıyor.", en: "It's been ten years since Karabaş came to this neighbourhood. Whose dog is he? Everyone's! The grocer gives him food every morning, the pharmacist fills his water bowl. The children play ball with him as soon as they get out of school. Every year the neighbourhood collects money and has Karabaş vaccinated." },
              { tr: "Ama Karabaş'ın en sevdiği kişi Hüsnü Amca. Hüsnü Amca emekli bir balıkçı. On yıl önce sokakta küçük, aç bir yavru bulmuştu. O günden beri ikisi hiç ayrılmıyor. Her akşam güneş batana kadar birlikte sahilde oturuyorlar.", en: "But Karabaş's favourite person is Hüsnü Amca. Hüsnü Amca is a retired fisherman. Ten years ago he had found a small, hungry puppy in the street. Since that day, the two have never been apart. Every evening they sit together on the seafront until the sun goes down." },
              { tr: "Geçen kış Hüsnü Amca hastalandı ve iki hafta hastanede kaldı. Karabaş onun kapısının önüne yattı ve oradan hiç ayrılmadı. Komşular mama getirdikçe sadece biraz yedi. Gece gündüz kapıyı bekledi.", en: "Last winter Hüsnü Amca fell ill and stayed in hospital for two weeks. Karabaş lay down in front of his door and never left. Whenever the neighbours brought food, he ate only a little. He watched the door day and night." },
              { tr: "Sonunda bir sabah bir taksi geldi. Hüsnü Amca taksiden iner inmez Karabaş havlayarak ona koştu. Bütün mahalle pencerelerden bu anı izledi ve herkes ağladı. Hüsnü Amca gülerek: “Bu köpek benim ailem. Onu tanıyalı hiç yalnız değilim.” dedi.", en: "Finally one morning a taxi arrived. As soon as Hüsnü Amca got out of the taxi, Karabaş ran to him, barking. The whole neighbourhood watched the moment from their windows and everyone cried. Hüsnü Amca said, laughing: “This dog is my family. Since I met him, I've never been alone.”" },
              { tr: "Türkiye'de binlerce sokak hayvanı var. Barınaklarda da yüzlerce köpek ve kedi yeni bir aile bekliyor. Bir hayvan büyük bir sorumluluk ama ona sevgi verdikçe o da size sevgi verir. Unutmayın: Satın almayın, sahiplenin!", en: "There are thousands of stray animals in Türkiye. In the shelters, too, hundreds of dogs and cats are waiting for a new family. An animal is a big responsibility, but the more love you give it, the more love it gives you. Remember: don't buy, adopt!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Karabaş bu mahallede ne zamandan beri yaşıyor?", options: ["On yıldır", "İki haftadır", "Geçen kıştan beri"], answer: "On yıldır" },
              { q: "Çocuklar Karabaş'la ne zaman oynuyor?", options: ["Okuldan çıkar çıkmaz", "Güneş batana kadar", "Sabah erkenden"], answer: "Okuldan çıkar çıkmaz" },
              { q: "Hüsnü Amca ve Karabaş her akşam ne yapıyor?", options: ["Güneş batana kadar sahilde oturuyorlar.", "Balık tutuyorlar.", "Veterinere gidiyorlar."], answer: "Güneş batana kadar sahilde oturuyorlar." },
              { q: "Hüsnü Amca hastanedeyken Karabaş ne yaptı?", options: ["Kapının önünden hiç ayrılmadı.", "Hastaneye gitti.", "Bakkalın evinde kaldı."], answer: "Kapının önünden hiç ayrılmadı." },
              { q: "Metnin son cümlesi ne söylüyor?", options: ["Hayvan satın almak yerine sahiplenin.", "Hayvanlara mama vermeyin.", "Barınaklar çok pahalı."], answer: "Hayvan satın almak yerine sahiplenin." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "Doğru eki seç. Ünlü uyumuna, <b>y</b> harfine ve <b>d / t</b>'ye dikkat!",
            items: [
              { word: "gel", after: "Pamuk … evimiz çok neşeli.", options: ["-eli", "-alı", "-yeli"], answer: "-eli" },
              { word: "başla", after: "Türkçe öğrenmeye … iki yıl oldu.", options: ["-yalı", "-alı", "-yeli"], answer: "-yalı" },
              { word: "görüş", after: "… çok oldu! Nasılsın?", options: ["-meyeli", "-eli", "-meden"], answer: "-meyeli" },
              { word: "iyileş", after: "… kadar evde dinlen.", options: ["-ene", "-ana", "-yene"], answer: "-ene" },
              { word: "uyu", after: "Bebek … kadar şarkı söyledim.", options: ["-yana", "-ana", "-yene"], answer: "-yana" },
              { word: "git", after: "Hava … soğuyor.", options: ["-tikçe", "-dikçe", "-tıkça"], answer: "-tikçe" },
              { word: "konuş", after: "Türkçe … daha akıcı oluyorum.", options: ["-tukça", "-dukça", "-tıkça"], answer: "-tukça" },
              { word: "büyü", after: "Pamuk … sakinleşiyor.", options: ["-dükçe", "-tükçe", "-dıkça"], answer: "-dükçe" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Eve ___ Pamuk üstüme atlıyor. (hemen)", options: ["gelir gelmez", "gelene kadar", "geleli"], answer: "gelir gelmez" },
              { q: "Ben işten ___ Pamuk kapıda bekliyor.", options: ["gelene kadar", "gelir gelmez", "geldikçe"], answer: "gelene kadar" },
              { q: "Bu eve ___ üç yıl oldu.", options: ["taşınalı", "taşınana kadar", "taşındıkça"], answer: "taşınalı" },
              { q: "Kapı ___ Pamuk havlıyor. (her seferinde)", options: ["çaldıkça", "çalalı", "çalana kadar"], answer: "çaldıkça" },
              { q: "Pratik ___ daha akıcı konuşuyorum.", options: ["yaptıkça", "yapalı", "yapar yapmaz"], answer: "yaptıkça" },
              { q: "Pamuk'u ___ her sabah erken kalkıyorum.", options: ["sahiplendiğimden beri", "sahiplenene kadar", "sahiplendikçe"], answer: "sahiplendiğimden beri" },
              { q: "Hava ___ ısınıyor. Yaz geliyor!", options: ["gittikçe", "gidene kadar", "gideli"], answer: "gittikçe" },
              { q: "___ çok oldu! Nasılsın?", options: ["Görüşmeyeli", "Görüşene kadar", "Görüşür görüşmez"], answer: "Görüşmeyeli" },
              { q: "Yağmur ___ kafede bekleyelim.", options: ["bitene kadar", "biteli", "bitip"], answer: "bitene kadar" },
              { q: "Haberi ___ annemi aradım.", options: ["duyar duymaz", "duyalı", "duyana kadar"], answer: "duyar duymaz" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Barınaktan ya da sokaktan bir hayvanı alıp ona bakmak: ___", options: ["sahiplenmek", "alışmak", "havlamak"], answer: "sahiplenmek" },
              { q: "Sahibi olmayan, sokakta yaşayan kedi ve köpekler: ___", options: ["sokak hayvanları", "yavrular", "barınaklar"], answer: "sokak hayvanları" },
              { q: "Hayvanların doktoru: ___", options: ["veteriner", "barınak", "tasma"], answer: "veteriner" },
              { q: "Hasta olmamak için doktorda ya da veterinerde yapılan iğne: ___", options: ["aşı", "mama", "tasma"], answer: "aşı" },
              { q: "Köpeği gezdirirken onun boynuna taktığımız şey: ___", options: ["tasma", "mama", "aşı"], answer: "tasma" },
              { q: "Hav hav! Köpek ___", options: ["havlıyor", "alışıyor", "sahipleniyor"], answer: "havlıyor" },
              { q: "Hayvanın çok küçük, yeni doğmuş hâli: ___", options: ["yavru", "sokak hayvanı", "veteriner"], answer: "yavru" },
              { q: "Her zaman yanında olan, seni hiç bırakmayan: ___", options: ["sadık", "akıcı", "ıssız"], answer: "sadık" },
              { q: "Senden beklenen ve yapmak zorunda olduğun işler: ___", options: ["sorumluluk", "özgüven", "yöntem"], answer: "sorumluluk" },
              { q: "Yeni bir eve, işe ya da şehre zamanla rahat olmak: ___", options: ["alışmak", "havlamak", "sahiplenmek"], answer: "alışmak" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne zamandan beri? Ne zamana kadar?",
            intro: "Cevaplarında <b>-alı</b>, <b>-dığından beri</b>, <b>-ana kadar</b>, <b>-ar -maz</b> ve <b>-dıkça</b> kullan.",
            items: [
              { q: "Evcil hayvanın var mı? Ne zamandan beri?", sample: "Evet, bir kedim var. Onu sahiplendiğimden beri evde hiç yalnız hissetmiyorum.", en: "Do you have a pet? Since when?" },
              { q: "Bu şehre ya da bu eve taşınalı ne kadar oldu?", sample: "Bu şehre taşınalı üç yıl oldu.", en: "How long has it been since you moved to this city or this house?" },
              { q: "Sabah uyanır uyanmaz ne yaparsın?", sample: "Uyanır uyanmaz telefonuma bakarım, sonra kahve yaparım.", en: "What do you do as soon as you wake up?" },
              { q: "Eve gelir gelmez ilk ne yaparsın?", sample: "Eve gelir gelmez ayakkabılarımı çıkarıp çay koyarım.", en: "What's the first thing you do as soon as you get home?" },
              { q: "Türkçe öğrenmeye başlayalı ne kadar oldu? Neler değişti?", sample: "Başlayalı bir yıl oldu. Artık Türk dizilerini altyazısız anlıyorum.", en: "How long has it been since you started learning Turkish? What has changed?" },
              { q: "Kaç yaşına gelene kadar ailenle yaşadın?", sample: "On sekiz yaşına gelene kadar ailemle yaşadım, sonra üniversite için taşındım.", en: "Until what age did you live with your family?" },
              { q: "Neyi yaptıkça mutlu oluyorsun?", sample: "Denizi gördükçe mutlu oluyorum.", en: "What makes you happy every time you do it?" },
              { q: "Türkçe öğrendikçe neyi daha iyi anlıyorsun?", sample: "Türkçe öğrendikçe Türk kültürünü ve Türk esprilerini daha iyi anlıyorum.", en: "The more Turkish you learn, what do you understand better?" },
              { q: "Sence bir hayvan sahiplenmek nasıl bir sorumluluk?", sample: "Büyük bir sorumluluk. Mamasını, aşılarını, veterinerini düşünmen gerekiyor.", en: "What kind of responsibility do you think adopting an animal is?" },
              { q: "Oyun: Zincir! Öğretmenin başlasın, sen -ar -maz ile devam et: “Eve gelir gelmez…”", sample: "– Eve gelir gelmez duş alırım. – Duş alır almaz yemek yaparım. – Yemek yapar yapmaz…", en: "Chain game: the teacher starts, you continue with -ar -maz." }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-alı / -eli</b>, <b>-dığından beri</b>, <b>-ana kadar</b>, <b>-ar -maz</b> ve <b>-dıkça</b> kullan.",
            items: [
              {
                task: "1. Hayatına giren bir hayvanı ya da önemli bir değişikliği (yeni bir ev, şehir, iş…) anlat. O geleli neler değişti?",
                en: "Write about an animal or an important change (a new home, city, job…) that came into your life. What has changed since then?",
                words: ["-alı / -eli", "-ar -maz", "-ana kadar", "-dıkça", "alışmak"],
                min: 70,
                sample: "Geçen kış sokakta küçük bir kedi yavrusu buldum. Hava çok soğuktu ve yavru çok açtı. Onu görür görmez eve götürdüm ve adını Fıstık koydum. Önce veterinere gittik, aşılarını yaptırdık. Fıstık yeni evine alışana kadar bir hafta koltuğun altından hiç çıkmadı. Ama şimdi evin patronu o! Fıstık geleli hayatım çok değişti. Eve gelir gelmez kapıda beni karşılıyor. Akşamları ben uyuyana kadar yanımda yatıyor. Onu tanıdıkça hayvanları daha çok seviyorum. Bir hayvan sahiplenmek büyük bir sorumluluk ama dünyanın en güzel duygusu!"
              },
              {
                task: "2. Bir barınak için ilan yaz. Bir hayvanı tanıt ve insanları onu sahiplenmeye davet et.",
                en: "Write an ad for a shelter. Introduce an animal and invite people to adopt it.",
                words: ["sahiplenmek", "sadık", "yavru", "-dıkça", "-ar -maz"],
                min: 50,
                sample: "YENİ BİR AİLE ARIYORUM! Merhaba, benim adım Zeytin. Altı aylık, siyah bir köpek yavrusuyum. Barınağa geleli üç ay oldu. Buradaki herkes beni çok seviyor ama benim kendi ailem yok. Çok sadık ve oyuncu bir köpeğim. Topu görür görmez koşuyorum! Büyüdükçe daha sakin olacağım, söz veriyorum. Bütün aşılarım tamam. Beni sahiplenmek için hemen barınağa gel. Satın alma, sahiplen!"
              }
            ]
          }
        ]
      },
      /* ---------------- 12. Ders: Tahmin (-malı, -dır) ---------------- */
      {
        title: "Yeni Komşu Kimdir Acaba?",
        summary: "Tahmin: -malı / -meli · -mış olmalı · -dır / -dir · -mış olabilir · herhalde, muhtemelen, galiba · Gizemli komşu",
        intro: "Apartmana yeni bir komşu taşındı ama kimse onu tanımıyor. Yönetici Rıza Bey çok meraklı! Ayşe'yle birlikte ipuçlarına bakıp tahmin yürütüyorlar: <b>Gece çalışıyor olmalı. Doktordur herhalde…</b> Bu derste tahmin etmeyi ve ne kadar emin olduğumuzu söylemeyi öğreneceğiz.",
        blocks: [
          {
            type: "scene",
            left: "riza",
            right: "ayse",
            leftText: "Yeni komşu kimdir acaba?",
            rightText: "Doktor olmalı!",
            caption: "Rıza Bey ve Ayşe apartmanın girişinde yeni komşuyu konuşuyor.",
            setting: "apartment"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Gizemler ve dedektifler! Örneklerde tahmin yapılarını bul.",
            items: [
              { tr: "ipucu", kind: "isim", en: "clue", ex: "Kapının önündeki beyaz tüyler önemli bir ipucu olabilir.", exEn: "The white feathers in front of the door could be an important clue." },
              { tr: "kanıt", kind: "isim", en: "evidence, proof", ex: "Polis hırsızı tanıyor ama hiç kanıtı yok.", exEn: "The police know the thief, but they have no evidence." },
              { tr: "şüphelenmek", kind: "fiil", en: "to suspect (+ -dan)", ex: "Rıza Bey yeni komşudan şüpheleniyor.", exEn: "Rıza Bey is suspicious of the new neighbour." },
              { tr: "gizemli", kind: "sıfat", en: "mysterious", ex: "Yeni komşu çok gizemli; kimseyle konuşmuyor.", exEn: "The new neighbour is very mysterious; he doesn't talk to anyone." },
              { tr: "tuhaf", kind: "sıfat", en: "strange, odd", ex: "Gece yarısı tuhaf sesler geliyor. Ne olabilir?", exEn: "Strange noises are coming at midnight. What could it be?" },
              { tr: "muhtemelen", kind: "zarf", en: "probably", ex: "Işıklar kapalı. Muhtemelen evde değiller.", exEn: "The lights are off. They're probably not at home." },
              { tr: "ihtimal", kind: "isim", en: "possibility, chance", ex: "Bir ihtimal daha var: Belki tatildedir.", exEn: "There's one more possibility: maybe she's on holiday." },
              { tr: "çözmek", kind: "fiil", en: "to solve", ex: "Dedektif bu gizemi üç günde çözdü.", exEn: "The detective solved this mystery in three days." },
              { tr: "tanık", kind: "isim", en: "witness", ex: "Olayın tek tanığı bakkaldı; o her şeyi gördü.", exEn: "The only witness to the incident was the grocer; he saw everything." },
              { tr: "hırsız", kind: "isim", en: "thief, burglar", ex: "Kapı kilitli. Hırsız pencereden girmiş olmalı.", exEn: "The door is locked. The burglar must have come in through the window." },
              { tr: "ayak izi", kind: "isim", en: "footprint", ex: "Yerdeki ayak izleri çok büyük. Bir adamın olmalı.", exEn: "The footprints on the floor are very big. They must be a man's." },
              { tr: "sonuç çıkarmak", kind: "fiil", en: "to draw a conclusion, deduce", ex: "Dedektif ayak izlerine bakarak bir sonuç çıkardı.", exEn: "The detective drew a conclusion by looking at the footprints." }
            ]
          },
          {
            type: "table",
            title: "-malı / -meli: iki anlam",
            intro: "A2'de <b>-malı</b>'yı zorunluluk için öğrendik. Ama <b>-malı</b> tahmin için de kullanılır: Bir ipucu görürüz ve bir sonuç çıkarırız.",
            wrap: true,
            head: ["Anlam", "Örnek"],
            rows: [
              ["A2: zorunluluk (must, should)", "Yarın sınav var. Çalış<b>malısın</b>."],
              ["B1: tahmin (must be)", "Işıklar kapalı. Evde yok <b>olmalı</b>."]
            ]
          },
          {
            type: "table",
            title: "Tahmin için -malı nasıl kullanılır?",
            intro: "Tahminde çoğunlukla <b>olmalı</b> kullanırız.",
            wrap: true,
            head: ["Ne zaman?", "Yapı", "Örnek"],
            rows: [
              ["şimdi (durum)", "isim / sıfat + <b>olmalı</b>", "Çok yorgun <b>olmalı</b>."],
              ["şimdi (eylem)", "-ıyor + <b>olmalı</b>", "Gece çalış<b>ıyor olmalı</b>."],
              ["geçmiş", "-mış + <b>olmalı</b>", "Hırsız pencereden gir<b>miş olmalı</b>."]
            ]
          },
          {
            type: "note",
            title: "Kişi ekleriyle",
            text: "Siz sihirbaz <b>olmalısınız</b>! (You must be a magician!)<br>Ben yanlış anla<b>mış olmalıyım</b>. (I must have misunderstood.)<br>Sen çok yorul<b>muş olmalısın</b>. (You must be exhausted.)"
          },
          {
            type: "table",
            title: "-dır / -dir: konuşmada tahmin",
            intro: "Cümlenin sonuna <b>-dır / -dir / -dur / -dür</b> eklenir (sert ünsüzden sonra <b>-tır / -tir / -tur / -tür</b>). Çoğu zaman <b>herhalde</b> ile birlikte kullanılır.",
            wrap: true,
            head: ["Yapı", "Örnek", "İngilizce"],
            rows: [
              ["isim / sıfat + -dır", "Şimdi evde<b>dir</b>. · Yorgun<b>dur</b>.", "She's probably at home. · He's probably tired."],
              ["-ıyordur", "Herhalde uyu<b>yordur</b>.", "He's probably sleeping."],
              ["-mıştır", "Çoktan git<b>miştir</b>.", "She's probably already gone."],
              ["olumsuz", "Bilmi<b>yordur</b>. · Gelme<b>miştir</b>.", "He probably doesn't know. · She probably hasn't come."]
            ]
          },
          {
            type: "note",
            title: "Dikkat: -dır'ın üç işi",
            text: "1. <b>Süre</b> (A2): İki yıl<b>dır</b> burada yaşıyorum.<br>2. <b>Tahmin</b> (konuşmada): Herhalde evde<b>dir</b>.<br>3. <b>Kesin bilgi</b> (resmî yazı, tabela, kitap): Ankara Türkiye'nin başkenti<b>dir</b>. · Sigara içmek yasak<b>tır</b>.<br>Günlük konuşmada kesin bir bilgi verirken <b>-dır</b> kullanmayız: ✓ Ben öğretmenim. ✗ Ben öğretmenimdir."
          },
          {
            type: "table",
            title: "Ne kadar eminsin?",
            intro: "Aynı soru: <b>Ayşe evde mi?</b> Cevaplar en emin olandan en az emin olana doğru:",
            wrap: true,
            head: ["%", "Cevap"],
            rows: [
              ["100", "<b>Kesin</b> evde. · Evde, <b>eminim</b>."],
              ["90", "Evde <b>olmalı</b>. (Işıkları yanıyor.)"],
              ["75", "<b>Herhalde</b> / <b>Muhtemelen</b> evde<b>dir</b>."],
              ["60", "<b>Galiba</b> evde. · <b>Sanırım</b> evde."],
              ["50", "<b>Belki</b> evdedir. · Evde <b>olabilir</b>."],
              ["0", "Evde <b>olamaz</b>! (Az önce onu sokakta gördüm.)"]
            ]
          },
          {
            type: "note",
            title: "Geçmiş için: -mış olabilir, -mış olamaz",
            text: "A2'de <b>-abilir</b>'i öğrendik. <b>-mış</b> ile geçmiş için tahmin yaparız:<br>Marie hâlâ gelmedi. Trafikte kal<b>mış olabilir</b>. Telefonunun şarjı bit<b>miş olabilir</b>.<br>Tom unut<b>muş olamaz</b>, ona üç kez söyledim! (He can't have forgotten.)"
          },
          {
            type: "dialogue",
            title: "Diyalog: Dördüncü kattaki gizem",
            left: "riza",
            lines: [
              { who: "riza", tr: "Ayşe Hanım, günaydın! Bir dakika… Dördüncü kattaki yeni komşuyu gördünüz mü?", en: "Good morning, Ayşe Hanım! Just a minute… Have you seen the new neighbour on the fourth floor?" },
              { who: "ayse", tr: "Günaydın Rıza Bey. Hayır, görmedim. Taşınalı bir hafta oldu, değil mi?", en: "Good morning, Rıza Bey. No, I haven't. It's been a week since he moved in, hasn't it?" },
              { who: "riza", tr: "Evet ama hâlâ kimse onu tanımıyor! Çok gizemli bir adam. Öğleden sonra çıkıyor, gece yarısı geliyor.", en: "Yes, but still nobody knows him! He's a very mysterious man. He goes out in the afternoon and comes back at midnight." },
              { who: "ayse", tr: "Gece çalışıyor olmalı. Doktordur herhalde.", en: "He must work at night. He's probably a doctor." },
              { who: "riza", tr: "Doktor olamaz. Doktorlar beyaz önlük giyer, bu adam hep siyah giyiyor. Siyah bir pelerin!", en: "He can't be a doctor. Doctors wear white coats; this man always wears black. A black cape!" },
              { who: "ayse", tr: "Pelerin mi? Tuhaf… Belki müzisyendir. Geceleri konser veriyordur.", en: "A cape? Strange… Maybe he's a musician. He probably gives concerts at night." },
              { who: "riza", tr: "Bir ihtimal. Ama dün gece saat ikide dairesinden tuhaf sesler geldi. Önce alkış, sonra bir kuş sesi!", en: "It's a possibility. But last night at two o'clock strange noises came from his flat. First applause, then a bird!" },
              { who: "ayse", tr: "Herhalde bir kuşu vardır. Ya da televizyon izliyordur.", en: "He probably has a bird. Or he's probably watching TV." },
              { who: "riza", tr: "Bir de şuna bakın: Kapısının önünde beyaz tüyler var. Ve dün kargoyla büyük bir kutu geldi. Üstünde “Dikkat! Canlı hayvan” yazıyordu.", en: "And look at this: there are white feathers in front of his door. And yesterday a big box came by courier. It said “Caution! Live animal” on it." },
              { who: "ayse", tr: "Canlı hayvan mı? O zaman veteriner olmalı!", en: "A live animal? Then he must be a vet!" },
              { who: "riza", tr: "Bilmiyorum, Ayşe Hanım. Ben ondan şüpheleniyorum. Belki hırsızdır! Gece yarısı ne yapıyor?", en: "I don't know, Ayşe Hanım. I'm suspicious of him. Maybe he's a thief! What's he doing at midnight?" },
              { who: "ayse", tr: "Rıza Bey, lütfen! Hiç kanıtınız yok ki. Gece çalışan herkes hırsız mı?", en: "Rıza Bey, please! You don't have any evidence. Is everyone who works at night a thief?" },
              { who: "riza", tr: "Haklısınız ama… Bir de dün çöpte bir tavşan maması kutusu gördüm!", en: "You're right, but… And yesterday I saw a box of rabbit food in the bin!" },
              { who: "ayse", tr: "Çöpe mi baktınız?! Dedektif gibisiniz!", en: "You looked in the bin?! You're like a detective!" },
              { who: "riza", tr: "Ben yöneticiyim, her şeyi bilmeliyim! Bu gizemi mutlaka çözeceğim.", en: "I'm the building manager; I have to know everything! I'll definitely solve this mystery." },
              { who: "orhan", tr: "Günaydın komşular! Ben Orhan, dördüncü kattan. Sonunda tanıştık!", en: "Good morning, neighbours! I'm Orhan, from the fourth floor. We finally meet!" },
              { who: "ayse", tr: "Günaydın, hoş geldiniz! Biz de tam sizden bahsediyorduk…", en: "Good morning, welcome! We were just talking about you…" },
              { who: "orhan", tr: "Öyle mi? Pelerin, kuş sesleri, gece yarısı alkışlar… Bir sonuç çıkardınız mı? (Şapkasından beyaz bir tavşan çıkarıyor.)", en: "Is that so? The cape, the bird noises, the applause at midnight… Have you drawn a conclusion? (He pulls a white rabbit out of his hat.)" },
              { who: "riza", tr: "Bir dakika… Şapkadan bir tavşan! Siz… sihirbaz olmalısınız!", en: "Wait a minute… A rabbit out of a hat! You… you must be a magician!" },
              { who: "orhan", tr: "Doğru tahmin! Her gece Kadıköy'de bir tiyatroda gösterim var. Bunlar da size hediye: iki bilet!", en: "Correct guess! I have a show at a theatre in Kadıköy every night. And these are a present for you: two tickets!" },
              { who: "ayse", tr: "Çok teşekkürler! Gördünüz mü, Rıza Bey? Hırsız değil, sihirbaz!", en: "Thank you so much! See, Rıza Bey? Not a thief, a magician!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Dedektif Leyla ve kayıp kolye",
            intro: "Kısa bir dedektif hikâyesi. Leyla Hanım'ın tahminlerini bul: <b>olmalı</b>, <b>-mış olmalı</b>, <b>-dır</b>…",
            paragraphs: [
              { tr: "Soğuk bir kış günü, Ankara–İstanbul hızlı treni. Ünlü şarkıcı Selin Yıldız birden bağırdı: “Kolyem! Elmas kolyem yok!” Kolye bir saat önce çantasındaydı. Neyse ki trende ünlü dedektif Leyla Hanım da vardı.", en: "A cold winter's day on the Ankara–İstanbul high-speed train. The famous singer Selin Yıldız suddenly shouted: “My necklace! My diamond necklace is gone!” An hour earlier the necklace had been in her bag. Luckily, the famous detective Leyla Hanım was on the train too." },
              { tr: "Vagonda üç şüpheli vardı: genç bir öğrenci, yaşlı bir profesör ve bir garson. Leyla Hanım hepsine sorular sordu. Öğrenci: “Bütün yolculuk boyunca uyudum.” Profesör: “Ben kitap okuyordum, hiçbir şey görmedim.” Garson: “Ben mutfaktaydım, oradan hiç çıkmadım.”", en: "There were three suspects in the carriage: a young student, an elderly professor and a waiter. Leyla Hanım asked them all questions. The student: “I slept the whole journey.” The professor: “I was reading a book; I didn't see anything.” The waiter: “I was in the kitchen; I never left it.”" },
              { tr: "Leyla Hanım ipuçlarına dikkatle baktı. Öğrencinin yanağında yastığın izi vardı. “Gerçekten uyumuş olmalı,” dedi. Profesörün kitabı açıktı ama ters duruyordu! “Bu adam kitap okumuyordu. Muhtemelen birini izliyordu,” diye düşündü. Garsonun ayakkabıları ise ıslaktı ve üstlerinde kar vardı.", en: "Leyla Hanım looked carefully at the clues. There was a pillow mark on the student's cheek. “He must really have been asleep,” she said. The professor's book was open, but it was upside down! “This man wasn't reading. He was probably watching someone,” she thought. The waiter's shoes, on the other hand, were wet and had snow on them." },
              { tr: "Leyla Hanım garsona döndü: “Mutfakta kar yok. Siz trenin kapısına gitmiş olmalısınız. Tren Eskişehir'de durdu. Kolyeyi orada bir arkadaşınıza verdiniz, değil mi?” Garson cevap vermedi ama yüzü bembeyaz oldu. O zaman profesör konuştu: “Ben tanığım. Garson kapıya gitti, ben gördüm. Ama korktum ve söylemedim.”", en: "Leyla Hanım turned to the waiter: “There's no snow in the kitchen. You must have gone to the train door. The train stopped in Eskişehir. You gave the necklace to a friend of yours there, didn't you?” The waiter didn't answer, but his face went white. Then the professor spoke: “I'm a witness. The waiter went to the door; I saw him. But I was scared and didn't say anything.”" },
              { tr: "Polis kolyeyi iki saat sonra Eskişehir'de buldu. Selin Yıldız Leyla Hanım'a teşekkür etti: “Bu gizemi nasıl bu kadar hızlı çözdünüz?” Leyla Hanım gülümsedi: “İyi bir dedektif sadece tahmin etmez. Küçük ipuçlarına bakar ve kanıtlardan sonuç çıkarır.”", en: "The police found the necklace in Eskişehir two hours later. Selin Yıldız thanked Leyla Hanım: “How did you solve this mystery so quickly?” Leyla Hanım smiled: “A good detective doesn't just guess. She looks at the small clues and draws conclusions from the evidence.”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Kolye en son nerede ve ne zaman vardı?", options: ["Bir saat önce Selin'in çantasında", "Eskişehir'de bir mağazada", "Garsonun mutfağında"], answer: "Bir saat önce Selin'in çantasında" },
              { q: "Leyla Hanım neden “Öğrenci gerçekten uyumuş olmalı” dedi?", options: ["Yanağında yastığın izi vardı.", "Gözleri kapalıydı.", "Profesör söyledi."], answer: "Yanağında yastığın izi vardı." },
              { q: "Profesörün kitabında tuhaf olan neydi?", options: ["Ters duruyordu.", "Kapalıydı.", "Islaktı."], answer: "Ters duruyordu." },
              { q: "Garsonun ayakkabılarındaki ipucu neydi?", options: ["Kar", "Çamur", "Kahve"], answer: "Kar" },
              { q: "Olayın tanığı kimdi?", options: ["Profesör", "Öğrenci", "Selin Yıldız"], answer: "Profesör" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 1: Zorunluluk mu, tahmin mi?",
            intro: "Cümledeki <b>-malı / -meli</b> ne anlatıyor?",
            items: [
              { q: "Işıklar kapalı. Evde yok olmalı.", options: ["zorunluluk", "tahmin"], answer: "tahmin" },
              { q: "Yarın sınav var. Bu akşam çalışmalısın.", options: ["zorunluluk", "tahmin"], answer: "zorunluluk" },
              { q: "Çok güzel kokuyor. Annem börek yapıyor olmalı.", options: ["zorunluluk", "tahmin"], answer: "tahmin" },
              { q: "Hastaysan evde dinlenmelisin.", options: ["zorunluluk", "tahmin"], answer: "zorunluluk" },
              { q: "Yer ıslak. Gece yağmur yağmış olmalı.", options: ["zorunluluk", "tahmin"], answer: "tahmin" },
              { q: "Bu çok önemli bir haber. Herkes bilmeli.", options: ["zorunluluk", "tahmin"], answer: "zorunluluk" },
              { q: "Pamuk havlıyor. Kapıda biri olmalı.", options: ["zorunluluk", "tahmin"], answer: "tahmin" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 2: -dır, -dir, -tır…?",
            intro: "Tahmin ekini seç. Ünlü uyumuna ve sert ünsüzlere (<b>ç, f, h, k, p, s, ş, t</b>) dikkat!",
            items: [
              { word: "evde", after: "Ayşe şimdi … herhalde.", options: ["-dir", "-dır", "-tir"], answer: "-dir" },
              { word: "yorgun", after: "Marie çok … .", options: ["-dur", "-dır", "-tur"], answer: "-dur" },
              { word: "uyuyor", after: "Bebek herhalde … .", options: ["-dur", "-dür", "-tur"], answer: "-dur" },
              { word: "gitmiş", after: "Tom çoktan … .", options: ["-tir", "-dir", "-tır"], answer: "-tir" },
              { word: "sıcak", after: "Antalya'da hava şimdi … .", options: ["-tır", "-dır", "-tir"], answer: "-tır" },
              { word: "bilmiyor", after: "O bu haberi … .", options: ["-dur", "-dir", "-tur"], answer: "-dur" },
              { word: "gelmemiş", after: "Mektup daha … .", options: ["-tir", "-dir", "-tır"], answer: "-tir" },
              { word: "büyük", after: "Onların evi … .", options: ["-tür", "-dür", "-tur"], answer: "-tür" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: En iyi tahmin",
            items: [
              { q: "Saat gece iki ve Ayşe telefonu açmıyor. Herhalde ___.", options: ["uyuyordur", "uyumalı", "uyusun"], answer: "uyuyordur" },
              { q: "Yer ıslak. Gece yağmur ___.", options: ["yağmış olmalı", "yağmalı", "yağsın"], answer: "yağmış olmalı" },
              { q: "Tom çok mutlu görünüyor. İyi bir haber ___.", options: ["almış olmalı", "almalı", "alsın"], answer: "almış olmalı" },
              { q: "– Mehmet Bey nerede? – Bilmiyorum, dükkânda ___.", options: ["olabilir", "olmalısın", "olsun"], answer: "olabilir" },
              { q: "Kapı kilitli. Hırsız pencereden ___.", options: ["girmiş olmalı", "girmeli", "girsin"], answer: "girmiş olmalı" },
              { q: "Marie üç saattir ders çalışıyor. Çok ___.", options: ["yorgun olmalı", "yorgun olmalısın", "yorulmalı"], answer: "yorgun olmalı" },
              { q: "– Emre nerede? – Bilmiyorum. ___ kafededir.", options: ["Muhtemelen", "Kesin değil", "Hiç"], answer: "Muhtemelen" },
              { q: "Tom bunu ___, ona üç kez söyledim!", options: ["unutmuş olamaz", "unutmuş olmalı", "unutmuştur"], answer: "unutmuş olamaz" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 4: Kelimeler",
            items: [
              { q: "Bir gizemi çözmeye yardım eden küçük bilgi: ___", options: ["ipucu", "tanık", "ihtimal"], answer: "ipucu" },
              { q: "Bir şey doğru mu, yanlış mı? Bunu gösteren şey: ___", options: ["kanıt", "ihtimal", "ayak izi"], answer: "kanıt" },
              { q: "Biri için “Kötü bir şey yaptı!” diye düşünmek: ___", options: ["şüphelenmek", "çözmek", "sonuç çıkarmak"], answer: "şüphelenmek" },
              { q: "Hakkında çok az şey bildiğimiz, merak ettiğimiz: ___", options: ["gizemli", "sadık", "akıcı"], answer: "gizemli" },
              { q: "Normal olmayan, garip: ___", options: ["tuhaf", "sadık", "ıssız"], answer: "tuhaf" },
              { q: "“Herhalde” ile aynı anlamda: ___", options: ["muhtemelen", "mutlaka", "hiç"], answer: "muhtemelen" },
              { q: "Olabilecek bir şey: ___", options: ["ihtimal", "kanıt", "tanık"], answer: "ihtimal" },
              { q: "Bir sorunun ya da gizemin cevabını bulmak: ___", options: ["çözmek", "şüphelenmek", "havlamak"], answer: "çözmek" },
              { q: "Bir olayı kendi gözüyle gören kişi: ___", options: ["tanık", "hırsız", "dedektif"], answer: "tanık" },
              { q: "Başkasının eşyasını gizlice alan kişi: ___", options: ["hırsız", "tanık", "veteriner"], answer: "hırsız" },
              { q: "Yerde ayakkabının bıraktığı şekil: ___", options: ["ayak izi", "ipucu", "kanıt"], answer: "ayak izi" },
              { q: "Bilgilere bakıp bir karara varmak: ___", options: ["sonuç çıkarmak", "şüphelenmek", "alışmak"], answer: "sonuç çıkarmak" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Tahmin et!",
            intro: "Cevaplarında <b>olmalı</b>, <b>-mış olmalı</b>, <b>-dır</b>, <b>-abilir</b>, <b>herhalde</b> ve <b>muhtemelen</b> kullan.",
            items: [
              { q: "Şu an annen ya da en iyi arkadaşın ne yapıyordur? Tahmin et.", sample: "Annem şu an herhalde mutfaktadır. Muhtemelen yemek yapıyordur.", en: "What is your mother or best friend probably doing right now? Guess." },
              { q: "Bir arkadaşın derse gelmedi. Ne olmuş olabilir? Üç ihtimal söyle.", sample: "Hastalanmış olabilir. Ya da trafikte kalmıştır. Belki de unutmuştur!", en: "A friend didn't come to class. What might have happened? Give three possibilities." },
              { q: "Yolda çok mutlu bir adam görüyorsun. Neden bu kadar mutlu olmalı?", sample: "Ona piyango çıkmış olmalı! Ya da yeni baba olmuştur.", en: "You see a very happy man in the street. Why must he be so happy?" },
              { q: "Öğretmenin hangi şehirden olabilir? Neden öyle düşünüyorsun?", sample: "İzmirli olmalı, çünkü “boyoz” ve “gevrek” kelimelerini çok kullanıyor!", en: "Which city might your teacher be from? Why do you think so?" },
              { q: "Hiç birinden şüphelendin mi? Ne oldu?", sample: "Evet, bir keresinde ev arkadaşım sütümü içti. Ondan şüphelendim ama kanıtım yoktu!", en: "Have you ever suspected someone? What happened?" },
              { q: "En sevdiğin dedektif hikâyesi, filmi ya da dizisi hangisi?", sample: "Sherlock Holmes'u çok seviyorum. Küçük ipuçlarından harika sonuçlar çıkarıyor.", en: "What's your favourite detective story, film or series?" },
              { q: "Hayatında çözemediğin bir gizem var mı?", sample: "Evet! Çoraplarımın teki hep kayboluyor. Çamaşır makinesi yiyor olmalı!", en: "Is there a mystery in your life you haven't been able to solve?" },
              { q: "Hiç evinde tuhaf bir ses duydun mu? Ne olabilir?", sample: "Geceleri tavanda küçük ayak sesleri duyuyorum. Bir kedi olmalı. Ya da bir fare!", en: "Have you ever heard a strange noise in your home? What could it be?" },
              { q: "Fotoğraf oyunu: Öğretmenin bir fotoğraf göstersin. Bu kişi kim olabilir? Ne iş yapıyordur?", sample: "Bu kadın öğretmen olmalı, elinde kitaplar var. Herhalde büyük bir şehirde yaşıyordur.", en: "Photo game: your teacher shows a photo. Who could this person be? What do they probably do?" },
              { q: "Oyun: Ben kimim? Biri bir meslek düşünsün ve ipucu versin, sen tahmin et.", sample: "– Gece çalışıyorum. – Doktor olabilirsin! – Hayır, beyaz bir şapkam var. – O zaman aşçı olmalısın!", en: "Game: Who am I? Someone thinks of a job and gives clues; you guess." }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-malı / -mış olmalı</b>, <b>-dır</b>, <b>-abilir</b>, <b>herhalde</b> ve <b>muhtemelen</b> kullan.",
            items: [
              {
                task: "1. Bir gizem hikâyesi yaz: Evde, okulda ya da ofiste bir şey kayboldu. İpuçlarını anlat. Kim aldı? Tahmin et!",
                en: "Write a mystery story: something has gone missing at home, at school or at the office. Describe the clues and guess who took it.",
                words: ["-mış olmalı", "-dır", "-abilir", "ipucu", "şüphelenmek"],
                min: 80,
                sample: "Pazartesi sabahı ofise geldiğimde masamdaki çikolata kutusu yoktu! Kim yemiş olabilir? Hemen dedektif gibi ipuçlarına baktım. Masanın üstünde küçük çikolata parçaları vardı. Hırsız çikolataları burada yemiş olmalı. Önce yan masadaki Zeynep'ten şüphelendim, çünkü o çikolatayı çok seviyor. Ama Zeynep bütün hafta sonu Ankara'daydı. O olamaz. Sonra Hasan Bey'i düşündüm. Ama o şeker hastası, çikolata yemez. Herhalde başka biridir. Belki de temizlikçi almıştır. Sonunda en önemli kanıtı buldum: Müdürümüzün dişlerinde çikolata vardı! Muhtemelen bütün kutuyu tek başına yedi. Hırsız müdür olmalı! Yarın ona yeni bir kutu aldıracağım."
              },
              {
                task: "2. Bir fotoğraf düşün ya da öğretmenin bir fotoğraf göstersin. İçindeki kişi kim olabilir? Ne iş yapıyordur? Şu an ne düşünüyordur?",
                en: "Think of a photo, or your teacher shows you one. Who could the person in it be? What do they probably do? What are they probably thinking right now?",
                words: ["olmalı", "-ıyordur", "herhalde", "muhtemelen", "olabilir"],
                min: 60,
                sample: "Fotoğrafta yaşlı bir adam var. Bir bankta oturuyor ve denize bakıyor. Yetmiş yaşında olmalı. Elleri çok büyük ve güçlü. Herhalde gençken balıkçıydı ya da bir fabrikada çalışıyordu. Yanında bir poşet simit var. Muhtemelen martılara simit veriyordur. Yüzü biraz üzgün. Belki eşini kaybetmiştir, belki de sadece eski günleri düşünüyordur. Bence İstanbul'da yaşıyor olmalı, çünkü arkada Galata Kulesi ve vapurlar var. Çok güzel bir fotoğraf!"
              }
            ]
          }
        ]
      },
      /* ---------------- 13. Ders: Ara tekrar ---------------- */
      {
        title: "Ara Tekrar",
        summary: "1–12. derslerin tekrarı · 12 deyim · 6 test · Tom'un İstanbul'daki ilk yılı",
        intro: "B1'in yarısını bitirdin! Bu derste şimdiye kadar öğrendiğimiz yapıları tekrar ediyoruz. Yeni kelime yerine bu sefer Türklerin her gün kullandığı <b>12 deyim</b> öğreneceğiz. Tom da İstanbul'daki ilk yılını anlatıyor; metinde bütün B1 yapılarını bulabilirsin!",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "marie",
            leftText: "Çok şey öğrendik!",
            rightText: "Hadi tekrar edelim!",
            caption: "Tom ve Marie kafede B1'in ilk yarısını tekrar ediyor.",
            setting: "cafe"
          },
          { type: "lessonSummary", title: "Şimdiye kadar neler öğrendik?", level: "b1", upTo: 12 },
          {
            type: "table",
            title: "Hatırla: Her dersten bir örnek",
            intro: "Bir yapıyı unuttuysan yukarıdaki listeden o derse dön.",
            wrap: true,
            head: ["Yapı", "Örnek"],
            rows: [
              ["1. -an / -en", "Kitap okuy<b>an</b> adam"],
              ["2. -dık / -acak", "Oku<b>duğum</b> kitap · oku<b>yacağım</b> kitap"],
              ["3. -ardı", "Her yaz köye gid<b>erdik</b>."],
              ["4. -dığında, -mıştı", "Gel<b>diğimde</b> film başla<b>mıştı</b>."],
              ["5. dolaylı anlatım", "Gel<b>eceğini</b> söyledi. · Gel<b>mesini</b> istedi."],
              ["6. edilgen", "Saray 15. yüzyılda yap<b>ıldı</b>."],
              ["7. -sa … -ardı", "Zengin ol<b>sam</b> dünyayı gez<b>erdim</b>."],
              ["8. sebep", "Bozuk ol<b>duğu için</b> · gürültü <b>yüzünden</b>"],
              ["9. rağmen", "Yorgun ol<b>masına rağmen</b> · bil<b>diği hâlde</b>"],
              ["10. -arak", "Dizi izle<b>yerek</b> öğrendim."],
              ["11. zaman", "gel<b>eli</b> · gel<b>ene kadar</b> · gel<b>ir</b> gel<b>mez</b> · gel<b>dikçe</b>"],
              ["12. tahmin", "Evde <b>olmalı</b>. · Herhalde uyu<b>yordur</b>."]
            ]
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni deyimi",
            intro: "Deyimler kelime kelime çevrilmez; anlamlarını bütün olarak öğrenmeliyiz. Örneklerde B1 yapılarını da tekrar et!",
            items: [
              { tr: "ağzı açık kalmak", kind: "deyim", en: "to be amazed, gape (lit. one's mouth stays open)", ex: "Orhan Bey şapkasından tavşan çıkarınca hepimizin ağzı açık kaldı.", exEn: "When Orhan Bey pulled a rabbit out of his hat, we were all amazed." },
              { tr: "kulak misafiri olmak", kind: "deyim", en: "to overhear (lit. to be an ear guest)", ex: "Koridorda kulak misafiri oldum: Müdür emekli olacağını söylüyordu.", exEn: "I overheard in the corridor: the director was saying he would retire." },
              { tr: "ağzından kaçırmak", kind: "deyim", en: "to let slip (a secret)", ex: "Doğum günü sürprizini yanlışlıkla ağzımdan kaçırdım!", exEn: "I accidentally let the birthday surprise slip!" },
              { tr: "dilinin ucunda olmak", kind: "deyim", en: "to be on the tip of one's tongue", ex: "O oyuncunun adı dilimin ucunda ama hatırlayamıyorum.", exEn: "That actor's name is on the tip of my tongue, but I can't remember it." },
              { tr: "gözden kaçırmak", kind: "deyim", en: "to overlook, miss", ex: "İyi bir dedektif hiçbir ipucunu gözden kaçırmaz.", exEn: "A good detective never overlooks a clue." },
              { tr: "kafa yormak", kind: "deyim", en: "to rack one's brains, think hard", ex: "Bu gizemi çözmek için günlerce kafa yordum.", exEn: "I racked my brains for days to solve this mystery." },
              { tr: "ipe un sermek", kind: "deyim", en: "to make excuses (lit. to spread flour on the rope)", ex: "Ne zaman yardım istesem ipe un seriyor: Ya hasta ya çok meşgul!", exEn: "Whenever I ask for help, he makes excuses: he's either ill or very busy!" },
              { tr: "etekleri zil çalmak", kind: "deyim", en: "to be overjoyed (lit. one's skirts ring bells)", ex: "Mehmet Bey diplomasını alınca etekleri zil çalıyordu.", exEn: "Mehmet Bey was overjoyed when he received his diploma." },
              { tr: "içi içine sığmamak", kind: "deyim", en: "to be bursting with excitement", ex: "Yarın Kapadokya'ya gidiyoruz, içim içime sığmıyor!", exEn: "We're going to Cappadocia tomorrow; I'm so excited I can hardly stand it!" },
              { tr: "burnunun dikine gitmek", kind: "deyim", en: "to be headstrong, do as one pleases", ex: "Kardeşim kimseyi dinlemez, hep burnunun dikine gider.", exEn: "My brother never listens to anyone; he always does as he pleases." },
              { tr: "gözünden uyku akmak", kind: "deyim", en: "to be extremely sleepy", ex: "Gece üçe kadar dizi izledim, şimdi gözümden uyku akıyor.", exEn: "I watched a series until three last night; now I can barely keep my eyes open." },
              { tr: "dört dörtlük", kind: "deyim", en: "perfect, flawless", ex: "Yeni evimiz dört dörtlük: geniş, aydınlık ve metroya yakın!", exEn: "Our new home is perfect: spacious, bright and close to the metro!" }
            ]
          },
          {
            type: "note",
            title: "Deyimlerde kişi değişir",
            text: "Birçok deyimde iyelik eki kişiye göre değişir:<br>Ağz<b>ım</b> açık kaldı. · Ağz<b>ın</b> açık kaldı. · Hepimizin ağz<b>ı</b> açık kaldı.<br>İç<b>im</b> iç<b>ime</b> sığmıyor. · Göz<b>ümden</b> uyku akıyor. · Adı dil<b>imin</b> ucunda.<br>Bir deyimi öğrenirken bütün cümleyi ezberle!"
          },
          {
            type: "reading",
            title: "Okuma: İstanbul'daki ilk yılım",
            intro: "Tom blogunda İstanbul'daki ilk yılını anlatıyor. Bütün dersleri hatırla: Hangi cümle hangi derste?",
            paragraphs: [
              { tr: "İstanbul'a geleli tam bir yıl oldu. İlk geldiğimde “merhaba” ve “teşekkürler” dışında hiçbir şey bilmiyordum. Havalimanında taksiye binmiştim ama şoförün sorduğu hiçbir soruyu anlamamıştım. Şimdi bu blogu Türkçe yazıyorum. Kendime inanamıyorum!", en: "It's been exactly a year since I came to İstanbul. When I first arrived, I didn't know anything except “merhaba” and “teşekkürler”. I had got into a taxi at the airport, but I hadn't understood a single question the driver asked. Now I'm writing this blog in Turkish. I can't believe it!" },
              { tr: "İlk aylarda ofisteki toplantılarda hiçbir şey anlamazdım. Toplantıdan sonra iş arkadaşım Zeynep'e “Müdür ne dedi?” diye sorardım. O da sabırla anlatırdı: “Müdür sunumu cumaya kadar bitirmemizi istedi.” Zeynep olmasaydı o ilk ayları zor geçirirdim!", en: "In the first few months I didn't use to understand anything in the office meetings. After the meeting I'd ask my colleague Zeynep, “What did the director say?” And she'd patiently explain: “The director asked us to finish the presentation by Friday.” If it hadn't been for Zeynep, I'd have had a hard time in those first months!" },
              { tr: "Türkçemi geliştirmek için Marie'nin yöntemini denedim: Dizi izleyerek, şarkı sözlerini tekrarlayarak ve bol bol hata yaparak öğrendim. Her cumartesi Nihat Bey'in sahafına giderdim. Onun önerdiği ilk Türkçe roman hayatımı değiştirdi. Okudukça daha çok okumak istedim.", en: "To improve my Turkish, I tried Marie's method: I learned by watching series, repeating song lyrics and making lots of mistakes. Every Saturday I'd go to Nihat Bey's second-hand bookshop. The first Turkish novel he recommended changed my life. The more I read, the more I wanted to read." },
              { tr: "Bu yıl çok şey gördüm. 15. yüzyılda yapılan Topkapı Sarayı'nı gezerken ağzım açık kaldı. Kafenin sahibi Mehmet Bey, her gün on iki saat çalışmasına rağmen altmış bir yaşında üniversiteden mezun oldu. Törende etekleri zil çalıyordu! Ayşe barınaktan bir köpek sahiplendi. Pamuk geleli Ayşe hiç yalnız değil. Ayşe'nin apartmanına taşınan gizemli komşu ise hırsız değil, sihirbaz çıktı!", en: "I saw so much this year. While I was visiting Topkapı Palace, built in the 15th century, I was amazed. Mehmet Bey, the café owner, graduated from university at sixty-one, even though he worked twelve hours every day. He was overjoyed at the ceremony! Ayşe adopted a dog from the shelter. Since Pamuk arrived, Ayşe is never lonely. And the mysterious neighbour who moved into Ayşe's building turned out to be a magician, not a thief!" },
              { tr: "Bir zaman makinem olsa bir yıl önceki Tom'a gider ve ona şunu söylerdim: “Korkma! Hata yaparak öğrenirsin.” Gelecek yıl bu zaman herhalde B2'deyimdir. Belki de bu blogu okuyan Türk arkadaşlarım hatalarımı bulamaz! Şimdiden içim içime sığmıyor.", en: "If I had a time machine, I'd go to the Tom of a year ago and tell him this: “Don't be afraid! You learn by making mistakes.” This time next year I'll probably be at B2. Maybe my Turkish friends who read this blog won't be able to find my mistakes! I'm already bursting with excitement." }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Tom İstanbul'a ne zaman geldi?", options: ["Bir yıl önce", "İki ay önce", "On yıl önce"], answer: "Bir yıl önce" },
              { q: "İlk aylarda toplantılardan sonra ne yapardı?", options: ["Zeynep'e müdürün ne dediğini sorardı.", "Müdürle konuşurdu.", "Eve erken giderdi."], answer: "Zeynep'e müdürün ne dediğini sorardı." },
              { q: "Tom her cumartesi nereye giderdi?", options: ["Nihat Bey'in sahafına", "Topkapı Sarayı'na", "Mehmet Bey'in kafesine"], answer: "Nihat Bey'in sahafına" },
              { q: "Ayşe'nin yeni komşusu ne çıktı?", options: ["Sihirbaz", "Hırsız", "Doktor"], answer: "Sihirbaz" },
              { q: "Tom'un bir yıl önceki kendine tavsiyesi ne?", options: ["Hata yapmaktan korkma.", "Daha çok gramer çalış.", "Taksiye binme."], answer: "Hata yapmaktan korkma." }
            ]
          },
          {
            type: "mcq",
            title: "Test 1: Sıfat-fiil (1–2. dersler)",
            items: [
              { q: "Kitap ___ adam benim dedem.", options: ["okuyan", "okuduğu", "okuyacak"], answer: "okuyan" },
              { q: "Dün ___ film çok güzeldi.", options: ["izlediğim", "izleyen", "izleyeceğim"], answer: "izlediğim" },
              { q: "Yarın ___ otel denize çok yakın.", options: ["kalacağımız", "kalan", "kaldığımız"], answer: "kalacağımız" },
              { q: "Sınıfta bu kitabı ___ var mı?", options: ["okuyan", "okuduğu", "okuyacağı"], answer: "okuyan" },
              { q: "___ taksinin plakasını hatırlıyor musun?", options: ["Bindiğin", "Binen", "Bineceğin"], answer: "Bindiğin" },
              { q: "Türkiye'ye ___ yıl 2023'tü.", options: ["geldiğim", "gelen", "geleceğim"], answer: "geldiğim" },
              { q: "Sınıfta Türkçe ___ kimse yok.", options: ["bilmeyen", "bilmediği", "bilmeyecek"], answer: "bilmeyen" },
              { q: "Bu, annemin bana ___ en güzel hediye.", options: ["verdiği", "veren", "verecek"], answer: "verdiği" }
            ]
          },
          {
            type: "mcq",
            title: "Test 2: Geçmiş ve hayaller (3, 4 ve 7. dersler)",
            items: [
              { q: "Çocukken her yaz köye ___.", options: ["giderdik", "gidiyoruz", "gitmiştik"], answer: "giderdik" },
              { q: "Ben sinemaya ___ film çoktan başlamıştı.", options: ["geldiğimde", "gelmeden", "gelecek"], answer: "geldiğimde" },
              { q: "İstasyona vardığımızda tren çoktan ___.", options: ["kalkmıştı", "kalkardı", "kalkacak"], answer: "kalkmıştı" },
              { q: "Eskiden çok kahve içerdim ama ___ içmiyorum.", options: ["artık", "hâlâ", "henüz"], answer: "artık" },
              { q: "– Film başladı mı? – Hayır, henüz ___.", options: ["başlamadı", "başlamıştı", "başlardı"], answer: "başlamadı" },
              { q: "Zengin olsam dünyayı ___.", options: ["gezerdim", "gezdim", "gezmiştim"], answer: "gezerdim" },
              { q: "Dün erken ___ trene yetişirdim.", options: ["kalksaydım", "kalksam", "kalkardım"], answer: "kalksaydım" },
              { q: "Senin yerinde ___ o işi kabul ederdim.", options: ["olsam", "olsaydı", "olurdum"], answer: "olsam" }
            ]
          },
          {
            type: "mcq",
            title: "Test 3: Dolaylı anlatım ve edilgen (5–6. dersler)",
            items: [
              { q: "Müdür: “Yarın gelmeyeceğim.” → Müdür yarın ___ söyledi.", options: ["gelmeyeceğini", "gelmediğini", "gelmesini"], answer: "gelmeyeceğini" },
              { q: "Annem: “Odanı topla!” → Annem odamı ___ istedi.", options: ["toplamamı", "topladığımı", "toplayacağımı"], answer: "toplamamı" },
              { q: "Tom: “Toplantı bitti mi?” → Tom toplantının ___ sordu.", options: ["bitip bitmediğini", "bittiğini", "bitmesini"], answer: "bitip bitmediğini" },
              { q: "Zeynep “Çok yorgunum” ___ eve gitti.", options: ["diye", "dedi", "söyledi"], answer: "diye" },
              { q: "Bu saray 15. yüzyılda ___.", options: ["yapıldı", "yaptı", "yapılıyor"], answer: "yapıldı" },
              { q: "Tabela: Müzeye yiyecekle ___.", options: ["girilmez", "girmez", "girdi"], answer: "girilmez" },
              { q: "Kaşıkçı Elması bugün Topkapı Sarayı'nda ___.", options: ["sergileniyor", "sergiliyor", "sergiledi"], answer: "sergileniyor" },
              { q: "Süleymaniye Camii Mimar Sinan ___ yapıldı.", options: ["tarafından", "için", "ile"], answer: "tarafından" }
            ]
          },
          {
            type: "mcq",
            title: "Test 4: Cümleleri bağlamak (8–12. dersler)",
            items: [
              { q: "Asansör bozuk ___ merdivenleri kullanıyoruz.", options: ["olduğu için", "olmasına rağmen", "olarak"], answer: "olduğu için" },
              { q: "Gürültü ___ bütün gece uyuyamadım.", options: ["yüzünden", "sayesinde", "rağmen"], answer: "yüzünden" },
              { q: "Yağmura ___ maratonu koştu.", options: ["rağmen", "için", "yüzünden"], answer: "rağmen" },
              { q: "Çok ___ hiç kilo almıyor.", options: ["yemesine rağmen", "yediği için", "yiyerek"], answer: "yemesine rağmen" },
              { q: "Türkçeyi dizi ___ öğrendim.", options: ["izleyerek", "izlediği için", "izleyene kadar"], answer: "izleyerek" },
              { q: "Pamuk ___ hayatım değişti.", options: ["geleli", "gelene kadar", "gelir gelmez"], answer: "geleli" },
              { q: "Ben ___ burada bekle.", options: ["dönene kadar", "döneli", "dönerek"], answer: "dönene kadar" },
              { q: "Eve ___ beni ara.", options: ["varır varmaz", "varalı", "vardıkça"], answer: "varır varmaz" },
              { q: "Türkçe ___ daha akıcı oluyorum.", options: ["konuştukça", "konuşalı", "konuşana kadar"], answer: "konuştukça" },
              { q: "Işıklar kapalı. Evde yok ___.", options: ["olmalı", "olmalısın", "olmadan"], answer: "olmalı" }
            ]
          },
          {
            type: "mcq",
            title: "Test 5: Kelimeler (1–12. dersler)",
            items: [
              { q: "Eski ve kullanılmış kitaplar satan dükkân:", options: ["sahaf", "bakkal", "barınak"], answer: "sahaf" },
              { q: "Kaybettiğin eşyaları orada arayabilirsin:", options: ["kayıp eşya bürosu", "hazine", "saray"], answer: "kayıp eşya bürosu" },
              { q: "Eskiden evleri bununla ısıtırdık:", options: ["soba", "kombi", "kubbe"], answer: "soba" },
              { q: "Yabancı bir filmde oyuncular Türkçe konuşuyor:", options: ["dublaj", "altyazı", "fragman"], answer: "dublaj" },
              { q: "Çalıştığın işten kendi isteğinle ayrılmak:", options: ["istifa etmek", "emekli olmak", "mezun olmak"], answer: "istifa etmek" },
              { q: "Osmanlı İmparatorluğu'nu yöneten kişi:", options: ["padişah", "mimar", "yönetici"], answer: "padişah" },
              { q: "Apartmanda herkesin her ay ödediği ortak para:", options: ["aidat", "zam", "servet"], answer: "aidat" },
              { q: "Hiç vazgeçmeden çalışma gücü:", options: ["azim", "engel", "zorluk"], answer: "azim" },
              { q: "Bir dili rahatça, durmadan konuşan:", options: ["akıcı", "ıssız", "sadık"], answer: "akıcı" },
              { q: "Sahibi olmayan kedi ve köpeklerin kaldığı yer:", options: ["barınak", "sahaf", "saray"], answer: "barınak" }
            ]
          },
          {
            type: "mcq",
            title: "Test 6: Deyimler",
            items: [
              { q: "Sihirbaz şapkasından tavşan çıkarınca hepimizin ___.", options: ["ağzı açık kaldı", "içi içine sığmadı", "gözünden uyku aktı"], answer: "ağzı açık kaldı" },
              { q: "Sürpriz partiyi yanlışlıkla Ayşe'ye söyledim. Ağzımdan ___!", options: ["kaçırdım", "kaldım", "aktım"], answer: "kaçırdım" },
              { q: "Adı ___ ama hatırlayamıyorum.", options: ["dilimin ucunda", "gözümden kaçtı", "dört dörtlük"], answer: "dilimin ucunda" },
              { q: "Ali hiç yardım etmiyor, hep bir mazeret buluyor. Hep ___.", options: ["ipe un seriyor", "ağzı açık kalıyor", "etekleri zil çalıyor"], answer: "ipe un seriyor" },
              { q: "Sınavı geçince ___.", options: ["etekleri zil çaldı", "gözünden uyku aktı", "ipe un serdi"], answer: "etekleri zil çaldı" },
              { q: "Gece hiç uyumadım, şimdi gözümden uyku ___.", options: ["akıyor", "kaçıyor", "kalıyor"], answer: "akıyor" },
              { q: "Otel ___: temiz, sessiz ve denizin hemen yanında!", options: ["dört dörtlüktü", "dilimin ucundaydı", "burnu havadaydı"], answer: "dört dörtlüktü" },
              { q: "Komşuların konuşmasını istemeden duydum. ___ oldum.", options: ["Kulak misafiri", "Göz kulak", "Kafa dengi"], answer: "Kulak misafiri" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: B1'in ilk yarısı",
            intro: "Uzun cevaplar ver. Her cevapta parantezdeki yapıyı kullanmaya çalış.",
            items: [
              { q: "Hayatını değiştiren bir kitap ya da film var mı? (-an, -dık)", sample: "Evet, on beş yaşında okuduğum bir roman hayatımı değiştirdi. Kahramanı hiç vazgeçmeyen bir kızdı.", en: "Is there a book or film that changed your life?" },
              { q: "Çocukken neler yapardın? (-ardı)", sample: "Çocukken her gün sokakta arkadaşlarımla top oynardık ve akşam olunca eve dönerdik.", en: "What did you use to do as a child?" },
              { q: "Geçen hafta biri sana ne söyledi? Aktar. (dolaylı anlatım)", sample: "Annem beni çok özlediğini söyledi ve hafta sonu onu ziyaret etmemi istedi.", en: "What did someone tell you last week? Report it." },
              { q: "Şehrindeki en eski yapı hangisi? Ne zaman yapıldı? (edilgen)", sample: "Şehrimdeki en eski yapı bir kilise. 12. yüzyılda yapıldı ve geçen yıl onarıldı.", en: "What's the oldest building in your city? When was it built?" },
              { q: "Bir süper gücün olsa hangisini seçerdin? (-sa … -ardı)", sample: "Işınlanabilsem her hafta sonu ailemi ziyaret ederdim.", en: "If you had a superpower, which one would you choose?" },
              { q: "Zorluklara rağmen başardığın bir şey var mı? (-masına rağmen)", sample: "Çok korkmama rağmen geçen yıl ehliyet sınavını geçtim.", en: "Is there something you achieved despite difficulties?" },
              { q: "Türkçe öğrenmeye başlayalı neler değişti? (-alı, -dıkça)", sample: "Başlayalı bir yıl oldu. Türkçe konuştukça özgüvenim artıyor.", en: "What has changed since you started learning Turkish?" },
              { q: "Öğretmenin şu an ne düşünüyordur? Tahmin et! (-dır, olmalı)", sample: "Herhalde “Bu öğrenciler çok çalışkan!” diye düşünüyordur. Çok mutlu olmalı!", en: "What is your teacher probably thinking right now? Guess!" },
              { q: "En son ne zaman için içine sığmadı? Neden?", sample: "Geçen ay Türkiye'ye uçak biletimi aldığımda içim içime sığmıyordu!", en: "When were you last bursting with excitement? Why?" },
              { q: "Bu dersteki deyimlerden üçünü kullanarak kısa bir hikâye anlat.", sample: "Dün arkadaşımın sürpriz partisini ağzımdan kaçırdım. Herkesin ağzı açık kaldı. Ama arkadaşımın yine de etekleri zil çaldı!", en: "Tell a short story using three of the idioms from this lesson." }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "Bu sefer yazılar biraz daha uzun. Öğrendiğin yapıları ne kadar çok kullanırsan o kadar iyi!",
            items: [
              {
                task: "1. Tom gibi bir blog yazısı yaz: Türkçe öğrenmeye başlayalı neler değişti? İlk günlerini, yöntemlerini ve hayallerini anlat.",
                en: "Write a blog post like Tom's: what has changed since you started learning Turkish? Describe your first days, your methods and your dreams.",
                words: ["-alı / -eli", "-dığında", "-ardı", "-arak", "-masına rağmen", "-sa … -ardı"],
                min: 100,
                sample: "Türkçe öğrenmeye başlayalı tam bir yıl oldu. İlk derse geldiğimde sadece “merhaba” diyebiliyordum. İlk aylarda ekler beni çok korkuturdu. Her akşam kelime listelerine bakar ama ertesi gün hepsini unuturdum. Derste konuşurken hep dilim dolaşırdı ve bazen yüzüm kıpkırmızı olurdu. Sonra yöntemimi değiştirdim: Türk dizileri izleyerek ve sevdiğim şarkıların sözlerini tekrarlayarak öğrenmeye başladım. Bir de haftada bir Türk bir arkadaşımla buluşup sadece Türkçe konuşuyorum. Çok çalışmama rağmen hâlâ hata yapıyorum ama artık utanmıyorum. Türkçe konuştukça özgüvenim artıyor. Daha çok zamanım olsa her gün Türkçe kitap okurdum. Hayalim Türkiye'de yaşamak ve Türk arkadaşlarımla hiç zorlanmadan sohbet etmek. Gelecek yıl bu zaman herhalde Ankara'dayımdır!"
              },
              {
                task: "2. Unutamadığın bir günü anlat. En az dört deyim kullan.",
                en: "Describe a day you'll never forget. Use at least four idioms.",
                words: ["ağzı açık kalmak", "içi içine sığmamak", "etekleri zil çalmak", "gözünden uyku akmak", "-dığı için"],
                min: 70,
                sample: "Unutamadığım gün, ilk kez Kapadokya'ya gittiğimiz gün. Bir gece önce heyecandan içim içime sığmıyordu, hiç uyuyamadım. Sabah dörtte kalktığımız için arabada gözümden uyku akıyordu. Ama balona bindiğimizde uykum hemen kaçtı. Gökyüzünde yüzlerce renkli balon vardı. Manzarayı görünce ağzım açık kaldı! Ablam ise burnunun dikine gitti ve hiç dinlemeden balonun kenarından fotoğraf çekti. İndiğimizde pilot bize küçük bir hediye verdi. Ablamın etekleri zil çaldı! O gün benim için gerçekten dört dörtlüktü."
              }
            ]
          },
          {
            type: "note",
            title: "Tebrikler!",
            text: "B1'in yarısını bitirdin! Artık insanları ve eşyaları sıfat-fiillerle tarif edebiliyor, geçmişi ve hayallerini anlatabiliyor, başkalarının sözlerini aktarabiliyorsun. Sebep, zıtlık, zaman ve tahmin bildiren cümleler kurabiliyorsun. İkinci yarıda daha uzun metinler, daha resmî bir dil ve Türkçenin en sevilen hikâyeleri seni bekliyor!"
          }
        ]
      },
      /* ---------------- 14. Ders: -ma / -me + iyelik ---------------- */
      {
        title: "Ninemin Her Şeye Karışmasına Kızıyorum!",
        summary: "-ma / -me + iyelik: gelmem, gelmen, gelmesi · -masını, -masına, -masından · -ması lazım · -ması için · Kuşak çatışması",
        intro: "Tom yine Fatma Nine'yi ziyaret ediyor. Ama bugün evde bir tartışma var: Fatma Nine'nin 16 yaşındaki torunu Kerem bütün gün telefona bakıyor. Nine: <b>Onun telefonla oynamasından hoşlanmıyorum!</b> Kerem: <b>Ninemin her şeye karışmasına kızıyorum!</b> 5. derste <b>-mesini istedi</b>, 9. derste <b>-masına rağmen</b> gördük. Şimdi bu yapıyı bütün hâlleriyle öğreniyoruz: Bir işi <b>başka biri</b> yapıyorsa <b>-ma / -me + iyelik</b> kullanırız.",
        blocks: [
          {
            type: "scene",
            left: "nine",
            right: "kerem",
            leftText: "Telefonu bırakmanı istiyorum!",
            rightText: "Ödev yapıyorum!",
            caption: "Fatma Nine ve torunu Kerem yine tartışıyor.",
            setting: "home"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Gençler, aileler ve kuşaklar. Örneklerdeki <b>-ma / -me + iyelik</b> eklerini bul.",
            items: [
              { tr: "ergen", kind: "isim", en: "teenager, adolescent", ex: "Ergenlerin biraz yalnız kalmaya ihtiyacı var.", exEn: "Teenagers need to be alone a little." },
              { tr: "kuşak", kind: "isim", en: "generation (kuşak çatışması = generation gap)", ex: "Ninemle benim aramda iki kuşak var.", exEn: "There are two generations between my grandmother and me." },
              { tr: "özgürlük", kind: "isim", en: "freedom", ex: "Kerem biraz daha özgürlük istiyor.", exEn: "Kerem wants a bit more freedom." },
              { tr: "bağımsız", kind: "sıfat", en: "independent", ex: "Gençlerin bağımsız olması çok önemli.", exEn: "It's very important for young people to be independent." },
              { tr: "hoşgörü", kind: "isim", en: "tolerance (hoşgörülü = tolerant)", ex: "Aile içinde biraz hoşgörü herkese iyi gelir.", exEn: "A little tolerance within the family does everyone good." },
              { tr: "anlayışlı", kind: "sıfat", en: "understanding, sympathetic", ex: "Babamın bu kadar anlayışlı olmasına şaşırdım.", exEn: "I was surprised that my father was so understanding." },
              { tr: "endişelenmek", kind: "fiil", en: "to worry (+ -dan)", ex: "Ninem gece geç gelmemden endişeleniyor.", exEn: "My grandmother worries about me coming home late." },
              { tr: "nefret etmek", kind: "fiil", en: "to hate (+ -dan)", ex: "Annemin odama habersiz girmesinden nefret ediyorum.", exEn: "I hate it when my mother comes into my room without warning." },
              { tr: "şımarık", kind: "sıfat", en: "spoilt", ex: "Her istediğini alan çocuklar şımarık olabilir.", exEn: "Children who get everything they want can be spoilt." },
              { tr: "söz dinlemek", kind: "fiil", en: "to do as one is told, obey", ex: "Kerem'in hiç söz dinlememesine çok kızıyorum.", exEn: "It makes me very angry that Kerem never does as he's told." },
              { tr: "eleştirmek", kind: "fiil", en: "to criticise", ex: "Babamın kıyafetlerimi hep eleştirmesinden sıkıldım.", exEn: "I'm fed up with my father always criticising my clothes." },
              { tr: "karışmak", kind: "fiil", en: "to interfere, meddle (+ -a)", ex: "Ninemin her şeye karışmasına kızıyorum!", exEn: "It makes me angry that my grandmother interferes in everything!" }
            ]
          },
          {
            type: "table",
            title: "Yapı: fiil + -ma / -me + iyelik",
            intro: "Fiilden isim yaparız ve <b>kimin</b> yaptığını iyelik ekiyle söyleriz. Ünlüden sonra <b>-sı / -si</b> olur.",
            wrap: true,
            head: ["Kişi", "gelmek", "okumak"],
            rows: [
              ["(benim)", "gel<b>mem</b>", "oku<b>mam</b>"],
              ["(senin)", "gel<b>men</b>", "oku<b>man</b>"],
              ["(onun)", "gel<b>mesi</b>", "oku<b>ması</b>"],
              ["(bizim)", "gel<b>memiz</b>", "oku<b>mamız</b>"],
              ["(sizin)", "gel<b>meniz</b>", "oku<b>manız</b>"],
              ["(onların)", "gel<b>meleri</b>", "oku<b>maları</b>"]
            ]
          },
          {
            type: "note",
            title: "Dikkat: gelmem = gelmem?",
            text: "<b>gelmem</b> iki şey olabilir:<br>1. Geniş zaman olumsuz: Yarın <b>gelmem</b>. (I won't come.)<br>2. -ma + iyelik: Benim <b>gelmem</b> lazım. (I need to come.)<br>Hangisi? Cümleye bakarak anlarız. A2'den biliyorsun: Bankaya git<b>mem</b> lazım!"
          },
          {
            type: "table",
            title: "-mak mı, -ma + iyelik mi?",
            intro: "Soru: <b>Kim yapıyor?</b> İki fiilin öznesi aynıysa <b>-mak</b> (A2), farklıysa <b>-ma + iyelik</b>.",
            wrap: true,
            head: ["Kim?", "Örnek"],
            rows: [
              ["ben → ben", "Şarkı söyle<b>meyi</b> seviyorum."],
              ["ben → annem", "Annemin şarkı söyle<b>mesini</b> seviyorum."],
              ["ben → ben", "Erken kalk<b>mak</b> istiyorum."],
              ["ben → Kerem", "Kerem'in erken kalk<b>masını</b> istiyorum."]
            ]
          },
          {
            type: "table",
            title: "Hangi fiil hangi hâl ekini ister?",
            intro: "Ek, ana fiile göre değişir. Bu fiilleri ekleriyle birlikte öğren!",
            wrap: true,
            head: ["Ek ve fiiller", "Örnek"],
            rows: [
              ["<b>-masını</b> (-ı)<br>istemek, sevmek, beklemek, unutmak", "Ninem telefonu bırak<b>mamı</b> istiyor."],
              ["<b>-masına</b> (-a)<br>kızmak, şaşırmak, sevinmek, izin vermek, yardım etmek", "Ninemin her şeye karış<b>masına</b> kızıyorum."],
              ["<b>-masından</b> (-dan)<br>korkmak, hoşlanmak, nefret etmek, endişelenmek, sıkılmak", "Gece geç gel<b>menden</b> endişeleniyorum."],
              ["<b>-ması</b> (yalın)<br>lazım, gerek, önemli, zor, mümkün", "Gençlerin bağımsız ol<b>ması</b> önemli."]
            ]
          },
          {
            type: "note",
            title: "-mak için mi, -ması için mi?",
            text: "A2'de <b>-mak için</b> öğrendik. Amaç başka birinin işiyse <b>-ması için</b> deriz:<br>Türkçe öğren<b>mek için</b> kursa gidiyorum. (ben → ben)<br>Kerem'in ders çalış<b>ması için</b> telefonu sakladım. (ben → Kerem)<br>Herkesin duy<b>ması için</b> yüksek sesle konuştum. (ben → herkes)"
          },
          {
            type: "table",
            title: "Olumsuz: -mama / -meme",
            intro: "Olumsuz eki <b>-ma</b>'dan önce gelir: gel<b>me</b>-<b>me</b>-si.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Geç kal<b>maman</b> lazım.", "You mustn't be late."],
              ["Kerem'in söz dinle<b>memesine</b> kızıyorum.", "It annoys me that Kerem doesn't do as he's told."],
              ["Babamın beni eleştir<b>memesine</b> şaşırdım.", "I was surprised that my father didn't criticise me."]
            ]
          },
          {
            type: "table",
            title: "Günlük konuşmada çok sık",
            intro: "Bu kalıpları Türkler her gün kullanır.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["<b>Gelmenize</b> çok sevindim!", "I'm so glad you came!"],
              ["Zahmet <b>etmenize</b> gerek yok.", "There's no need to trouble yourself."],
              ["<b>Aramanı</b> bekliyorum!", "I'm waiting for your call!"],
              ["<b>Söylemesi</b> kolay!", "Easier said than done!"],
              ["Senin <b>gelmen</b> lazım, biz <b>gitmemiz</b> lazım.", "You need to come, we need to go."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Bir evde iki kuşak",
            left: "nine",
            lines: [
              { who: "nine", tr: "Hoş geldin Tom oğlum! Gelmene çok sevindim.", en: "Welcome, Tom dear! I'm so glad you came." },
              { who: "tom", tr: "Hoş bulduk Fatma Nine! Kerem de burada mı?", en: "Thank you, Fatma Nine! Is Kerem here too?" },
              { who: "nine", tr: "Burada ama sanki yok! Bütün gün telefona bakıyor. Onun bu kadar çok telefonla oynamasından hiç hoşlanmıyorum.", en: "He's here, but it's as if he isn't! He looks at his phone all day. I don't like him playing on his phone so much at all." },
              { who: "kerem", tr: "Nine, oynamıyorum, ödev yapıyorum! Tom Abi, ninemin her şeye karışmasına çok kızıyorum.", en: "Gran, I'm not playing, I'm doing homework! Tom Abi, it really annoys me that Gran interferes in everything." },
              { who: "tom", tr: "Ha ha, bu tartışma bütün dünyada aynı! Benim annem de bilgisayar başında oturmamdan nefret ederdi.", en: "Ha ha, this argument is the same all over the world! My mum used to hate me sitting at the computer too." },
              { who: "nine", tr: "Bizim zamanımızda çocuklar büyüklerin sözünü dinlerdi. Kimse ninesine “Kızıyorum!” demezdi.", en: "In our day, children did as their elders told them. Nobody would say “It annoys me!” to their grandmother." },
              { who: "kerem", tr: "Ama nine, artık on altı yaşındayım. Biraz özgürlük istiyorum! Cumartesi akşamları arkadaşlarımla dışarı çıkmama da izin vermiyorsun.", en: "But Gran, I'm sixteen now. I want a bit of freedom! And you don't let me go out with my friends on Saturday evenings." },
              { who: "nine", tr: "Çünkü geç saatte dışarıda olmandan endişeleniyorum. İstanbul çok büyük bir şehir.", en: "Because I worry about you being out late. İstanbul is a very big city." },
              { who: "tom", tr: "Fatma Nine, sizi anlıyorum. Ama ergenlerin biraz bağımsız olması da önemli, değil mi?", en: "Fatma Nine, I understand you. But it's also important for teenagers to be a bit independent, isn't it?" },
              { who: "nine", tr: "Haklısın, haklısın… Ben de gençken annemin beni hep eleştirmesinden sıkılırdım.", en: "You're right, you're right… When I was young, I too used to get fed up with my mother always criticising me." },
              { who: "kerem", tr: "Gerçekten mi? Sen de mi şımarık bir gençtin, nine?", en: "Really? Were you a spoilt teenager too, Gran?" },
              { who: "nine", tr: "Şımarık değildim ama ben de pek söz dinlemezdim! Bir keresinde babamın yasakladığı bir sinemaya gittim.", en: "I wasn't spoilt, but I didn't always do as I was told either! Once I went to a cinema my father had forbidden." },
              { who: "kerem", tr: "Vay be, nine! Bunu hiç bilmiyordum!", en: "Wow, Gran! I never knew that!" },
              { who: "tom", tr: "Bence ortak bir karar almanız lazım. Kerem yemekte telefona bakmasın. Fatma Nine de cumartesi akşamları Kerem'in dışarı çıkmasına izin versin.", en: "I think you need to make a joint decision. Kerem shouldn't look at his phone during meals. And Fatma Nine should let Kerem go out on Saturday evenings." },
              { who: "nine", tr: "Tamam, kabul. Ama oraya varır varmaz beni araman lazım!", en: "All right, agreed. But you need to call me as soon as you get there!" },
              { who: "kerem", tr: "Söz, nine! Sen de benim müziğimi eleştirmeyeceksin.", en: "Promise, Gran! And you won't criticise my music." },
              { who: "nine", tr: "O kadar da değil! Senin o gürültüye “müzik” demene hâlâ şaşırıyorum!", en: "Let's not go that far! I'm still amazed that you call that noise “music”!" },
              { who: "tom", tr: "İşte kuşak çatışması! Ama birbirinize bu kadar hoşgörülü olmanıza çok sevindim.", en: "There's the generation gap! But I'm really glad you're so tolerant of each other." }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Evde bir ergen varsa…",
            intro: "Bir aile dergisinde psikolog Dr. Selin Aksoy'un yazısı. <b>-ma / -me + iyelik</b> eklerini bul!",
            paragraphs: [
              { tr: "Her hafta bana yüzlerce anne babadan e-posta geliyor. En sık sorulan soru şu: “Çocuğum on dört yaşına geldi ve birden değişti. Ne yapmamız lazım?” Önce şunu bilmeniz gerekiyor: Ergenlik normal bir dönem ve çocuğunuzun değişmesi çok doğal.", en: "Every week I receive hundreds of emails from parents. The most frequently asked question is this: “My child has turned fourteen and suddenly changed. What do we need to do?” First you need to know this: adolescence is a normal stage, and it's completely natural for your child to change." },
              { tr: "Ergenlerin kendi kararlarını vermesi ve bağımsız olmayı öğrenmesi gerekiyor. Bu yüzden her şeye karışmanız iyi bir fikir değil. Kıyafetlerini ya da müziklerini eleştirmeniz sadece tartışmaya sebep olur. Onların küçük hatalar yapmasına izin verin; hata yapmadan kimse büyüyemez.", en: "Teenagers need to make their own decisions and learn to be independent. So interfering in everything is not a good idea. Criticising their clothes or music only causes arguments. Let them make small mistakes; nobody can grow up without making mistakes." },
              { tr: "Telefon konusu en zor konu. Birçok anne baba çocuğunun bütün gün ekrana bakmasından endişeleniyor. Ama telefonu tamamen yasaklamanız işe yaramaz. Birlikte kurallar koymanız çok daha iyi. Örneğin herkesin yemekte telefonunu kapatması aile için harika bir kural. Bu kural anne babalar için de geçerli!", en: "The phone is the hardest topic. Many parents worry about their child looking at a screen all day. But banning the phone completely doesn't work. It's much better to set rules together. For example, everyone switching off their phone at meals is a great family rule. This rule applies to parents too!" },
              { tr: "Bir de gençlere sorduk: Ailenizin en çok neyi yapmasını istiyorsunuz? 15 yaşındaki Deniz: “Annemin beni dinlemesini ve hemen kızmamasını istiyorum.” 17 yaşındaki Emir: “Babamın bana güvenmesi benim için çok önemli. Ama arkadaşlarımın önünde bana ‘bebeğim’ demesinden nefret ediyorum!”", en: "We also asked young people: What do you most want your family to do? Deniz, 15: “I want my mum to listen to me and not to get angry straight away.” Emir, 17: “It's very important to me that my dad trusts me. But I hate it when he calls me ‘baby’ in front of my friends!”" },
              { tr: "Unutmayın: Siz de bir zamanlar ergendiniz. Biraz hoşgörü ve biraz mizah her evde mucizeler yaratır. Çocuğunuzun sizinle konuşmaya devam etmesi için önce siz onu dinleyin.", en: "Remember: you were a teenager once too. A little tolerance and a little humour work miracles in every home. So that your child keeps talking to you, listen to them first." }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Dr. Aksoy'a göre çocuğun ergenlikte değişmesi nasıl bir şey?", options: ["Çok doğal", "Çok tehlikeli", "Çok nadir"], answer: "Çok doğal" },
              { q: "Ergenlerin neyi öğrenmesi gerekiyor?", options: ["Bağımsız olmayı", "Telefon kullanmayı", "Söz dinlemeyi"], answer: "Bağımsız olmayı" },
              { q: "Dr. Aksoy telefon için ne öneriyor?", options: ["Birlikte kurallar koymayı", "Telefonu yasaklamayı", "Hiçbir şey yapmamayı"], answer: "Birlikte kurallar koymayı" },
              { q: "Emir babasının neyinden nefret ediyor?", options: ["Arkadaşlarının önünde ona bebeğim demesinden", "Ona güvenmemesinden", "Hemen kızmasından"], answer: "Arkadaşlarının önünde ona bebeğim demesinden" },
              { q: "Çocuğunuzun sizinle konuşması için önce ne yapmalısınız?", options: ["Onu dinlemelisiniz.", "Ona kızmalısınız.", "Telefonunu almalısınız."], answer: "Onu dinlemelisiniz." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "Parantezdeki kişiye ve ana fiile dikkat et: <b>-ı</b>, <b>-a</b>, <b>-dan</b> ya da yalın?",
            items: [
              { word: "gel", after: "(sen) … çok sevindim!", options: ["-mene", "-meni", "-menden"], answer: "-mene" },
              { word: "oku", after: "(o) Kerem'in daha çok kitap … istiyorum.", options: ["-masını", "-masına", "-masından"], answer: "-masını" },
              { word: "karış", after: "(o) Ninemin her şeye … kızıyorum.", options: ["-masına", "-masını", "-masından"], answer: "-masına" },
              { word: "ol", after: "(sen) Gece dışarıda … endişeleniyorum.", options: ["-mandan", "-mana", "-manı"], answer: "-mandan" },
              { word: "çalış", after: "(biz) Daha çok … lazım.", options: ["-mamız", "-mamızı", "-mamıza"], answer: "-mamız" },
              { word: "ara", after: "(siz) Beni … gerek yok.", options: ["-manıza", "-manız", "-manızı"], answer: "-manıza" },
              { word: "eleştir", after: "(o) Babamın beni hep … nefret ediyorum.", options: ["-mesinden", "-mesine", "-mesini"], answer: "-mesinden" },
              { word: "dinle", after: "(onlar) Çocukların hiç söz … şaşırdım.", options: ["-memelerine", "-memelerini", "-memelerinden"], answer: "-memelerine" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: -mak mı, -ma + iyelik mi?",
            items: [
              { q: "(ben) ___ çok seviyorum.", options: ["Yüzmeyi", "Yüzmesini", "Yüzmenden"], answer: "Yüzmeyi" },
              { q: "Annemin şarkı ___ seviyorum.", options: ["söylemesini", "söylemeyi", "söylemek"], answer: "söylemesini" },
              { q: "(ben) Türkçe ___ kursa gidiyorum.", options: ["öğrenmek için", "öğrenmesi için", "öğrenmesine"], answer: "öğrenmek için" },
              { q: "Kerem'in ders ___ telefonu sakladım.", options: ["çalışması için", "çalışmak için", "çalışmasına"], answer: "çalışması için" },
              { q: "Senin bu kadar erken ___ şaşırdım.", options: ["gelmene", "gelmeye", "gelmekten"], answer: "gelmene" },
              { q: "(ben) Karanlıkta yalnız ___ korkuyorum.", options: ["yürümekten", "yürümesinden", "yürümeye"], answer: "yürümekten" },
              { q: "Kızımın gece yalnız ___ korkuyorum.", options: ["yürümesinden", "yürümekten", "yürümesine"], answer: "yürümesinden" },
              { q: "(sen) Yarın erken ___ lazım.", options: ["kalkman", "kalkmanı", "kalkmana"], answer: "kalkman" },
              { q: "Ninem akşam dışarı ___ izin vermiyor. (ben)", options: ["çıkmama", "çıkmamı", "çıkmamdan"], answer: "çıkmama" },
              { q: "(sen) Bunu ___ gerek yok, ben yaparım.", options: ["yapmana", "yapmanı", "yapmandan"], answer: "yapmana" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "On üç ile on dokuz yaş arası genç: ___", options: ["ergen", "kuşak", "yavru"], answer: "ergen" },
              { q: "Aynı yıllarda doğan insanların hepsi: ___", options: ["kuşak", "ergen", "tören"], answer: "kuşak" },
              { q: "İstediğin gibi yaşama ve karar verme hakkı: ___", options: ["özgürlük", "hoşgörü", "sorumluluk"], answer: "özgürlük" },
              { q: "Başkasına ihtiyacı olmayan, kendi kararlarını veren: ___", options: ["bağımsız", "şımarık", "sadık"], answer: "bağımsız" },
              { q: "Farklı düşüncelere ve davranışlara saygı göstermek: ___", options: ["hoşgörü", "özgürlük", "özgüven"], answer: "hoşgörü" },
              { q: "Başkalarının duygularını anlayan, kolay kızmayan: ___", options: ["anlayışlı", "şımarık", "tuhaf"], answer: "anlayışlı" },
              { q: "Kötü bir şey olacak diye korkmak: ___", options: ["endişelenmek", "nefret etmek", "eleştirmek"], answer: "endişelenmek" },
              { q: "Bir şeyi hiç, ama hiç sevmemek: ___", options: ["nefret etmek", "endişelenmek", "karışmak"], answer: "nefret etmek" },
              { q: "Her istediğini alan, kuralları dinlemeyen çocuk: ___", options: ["şımarık", "anlayışlı", "bağımsız"], answer: "şımarık" },
              { q: "Büyüklerin söylediğini yapmak: ___", options: ["söz dinlemek", "söz vermek", "karışmak"], answer: "söz dinlemek" },
              { q: "Birinin hatalarını ve kötü yanlarını söylemek: ___", options: ["eleştirmek", "karışmak", "endişelenmek"], answer: "eleştirmek" },
              { q: "Başkasının işine, kararlarına girmek: ___", options: ["karışmak", "eleştirmek", "nefret etmek"], answer: "karışmak" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Aile ve kuşaklar",
            intro: "Cevaplarında <b>-masını</b>, <b>-masına</b>, <b>-masından</b>, <b>-ması lazım</b> ve <b>-ması için</b> kullan.",
            items: [
              { q: "Ailenin ya da arkadaşlarının neyi yapmasını seviyorsun?", sample: "Annemin pazar sabahları börek yapmasını çok seviyorum.", en: "What do you love your family or friends doing?" },
              { q: "İnsanların neyi yapmasına kızıyorsun?", sample: "İnsanların sinemada telefonla konuşmasına çok kızıyorum.", en: "What do you get angry about people doing?" },
              { q: "Neyi yapmaktan, neyi başkalarının yapmasından hoşlanmıyorsun?", sample: "Erken kalkmaktan hoşlanmıyorum. Komşumun gece geç saatte müzik dinlemesinden de hiç hoşlanmıyorum.", en: "What don't you like doing, and what don't you like others doing?" },
              { q: "Ergenken ailen neye izin vermezdi?", sample: "Babam gece arkadaşlarımla dışarı çıkmama izin vermezdi.", en: "What didn't your parents let you do when you were a teenager?" },
              { q: "Annen ya da baban en çok neden endişelenir?", sample: "Annem benim yalnız yaşamamdan endişeleniyor. Babam ise çok çalışmamdan endişeleniyor.", en: "What do your parents worry about most?" },
              { q: "Bu hafta ne yapman lazım? Ailenin ne yapması lazım?", sample: "Benim faturaları ödemem lazım. Kardeşimin de sınava çalışması lazım.", en: "What do you need to do this week? What does your family need to do?" },
              { q: "Sence iyi bir anne baba olmak için ne yapmak gerekiyor?", sample: "Bence çocuklarını dinlemeleri ve onlara güvenmeleri çok önemli.", en: "What do you think it takes to be a good parent?" },
              { q: "Senin kuşağınla annenin babanın kuşağı arasında ne fark var?", sample: "Bizim kuşağımız internetle büyüdü. Annemler ise sokakta oynayarak büyüdü.", en: "What's the difference between your generation and your parents' generation?" },
              { q: "Ailende kim en anlayışlı? Kim en çok her şeye karışır?", sample: "Dedem çok anlayışlı ama halam her şeye karışır!", en: "Who's the most understanding in your family? Who interferes the most?" },
              { q: "Rol oyunu: Sen ergensin, öğretmenin anne ya da baba. Bir kural için tartışın!", sample: "– Saat onda evde olmanı istiyorum. – Ama anne, bütün arkadaşlarımın on ikiye kadar dışarıda kalmasına izin veriyorlar!", en: "Role play: you're a teenager, your teacher is the parent. Argue about a rule!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-masını</b>, <b>-masına</b>, <b>-masından</b>, <b>-ması lazım / önemli</b> ve <b>-ması için</b> kullan.",
            items: [
              {
                task: "1. Ailenle ya da ev arkadaşınla yaşamayı anlat. Onların neyi yapmasını seviyorsun? Neyi yapmasına kızıyorsun?",
                en: "Describe living with your family or flatmate. What do you love them doing? What annoys you?",
                words: ["-masını seviyorum", "-masına kızıyorum", "-masından hoşlanmıyorum", "-ması lazım", "hoşgörü"],
                min: 80,
                sample: "İki yıldır Selin'le aynı evde yaşıyoruz. Genel olarak çok iyi anlaşıyoruz. Onun sabahları benim için de kahve yapmasını çok seviyorum. Akşamları birlikte dizi izlemesi de çok güzel. Ama bazı şeyler beni rahatsız ediyor. Selin'in bulaşıkları hep ertesi güne bırakmasına kızıyorum. Bir de telefonla çok yüksek sesle konuşmasından hiç hoşlanmıyorum. Gece yarısı annesiyle konuşuyor ve ben uyuyamıyorum! Bence ikimizin bir toplantı yapması lazım. Evde huzur olması için biraz hoşgörü ve birkaç kural gerekiyor. Belki o zaman ikimiz de daha mutlu oluruz!"
              },
              {
                task: "2. Ergen bir çocuğu olan bir arkadaşına mektup yaz ve tavsiye ver.",
                en: "Write a letter giving advice to a friend who has a teenage child.",
                words: ["-ması önemli", "-masına izin vermek", "-ması için", "endişelenmek", "özgürlük"],
                min: 70,
                sample: "Sevgili Ayla, mektubunu dikkatle okudum. Kızının artık seninle konuşmamasından endişeleniyorsun. Bence çok normal; o artık on beş yaşında bir ergen. Onun biraz özgürlük istemesi çok doğal. Kızının arkadaşlarıyla dışarı çıkmasına izin ver ama saat konusunda birlikte bir karar alın. Kıyafetlerini eleştirmemen de önemli. Seninle konuşması için önce sen onu dinle ve hemen kızma. Unutma, biz de bir zamanlar ergendik! Biz de annelerimizin her şeye karışmasına kızardık, değil mi? Sevgiler, Meltem"
              }
            ]
          }
        ]
      },
      /* ---------------- 15. Ders: -dığını / -acağını (isim cümlecikleri) ---------------- */
      {
        title: "Doğum Günümü Unuttuğunuzu Sanıyordum!",
        summary: "-dığını / -acağını: bilmek, görmek, duymak, sanmak, fark etmek · ne yaptığını, nerede olduğunu · -dığına sevinmek, -dığından emin olmak · -ma mı, -dık mı? · Sürpriz parti",
        intro: "Bugün Tom'un doğum günü ama bütün gün kimse aramadı. Tom çok kırgın: Herkesin doğum gününü unuttuğunu sanıyor. Akşam Ayşe onu kafeye çağırıyor ve… <b>Sürpriz!</b> 5. derste <b>-dığını söyledi</b> öğrendik. Şimdi bu yapıyı <b>bilmek, görmek, duymak, anlamak, sanmak</b> gibi birçok fiille ve soru kelimeleriyle kullanacağız.",
        blocks: [
          {
            type: "scene",
            left: "tom",
            right: "ayse",
            leftText: "Unuttuğunuzu sanıyordum!",
            rightText: "Sürpriz!",
            caption: "Mehmet Bey'in kafesinde Tom'a sürpriz doğum günü partisi.",
            setting: "party"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Sürprizler, sırlar ve duygular. Örneklerde <b>-dığını / -acağını</b> bul.",
            items: [
              { tr: "sır tutmak", kind: "fiil", en: "to keep a secret", ex: "Zeynep'in bu kadar iyi sır tutabildiğini bilmiyordum.", exEn: "I didn't know Zeynep could keep a secret so well." },
              { tr: "kırgın", kind: "sıfat", en: "hurt, offended", ex: "Kimsenin aramadığını görünce biraz kırgındım.", exEn: "When I saw that nobody had called, I was a bit hurt." },
              { tr: "duygulanmak", kind: "fiil", en: "to be moved, touched", ex: "Arkadaşlarımın her şeyi benim için hazırladığını görünce çok duygulandım.", exEn: "When I saw that my friends had prepared everything for me, I was very moved." },
              { tr: "davetli", kind: "isim", en: "guest, invitee", ex: "Partiye kaç davetlinin geleceğini bilmiyoruz.", exEn: "We don't know how many guests will come to the party." },
              { tr: "hazırlık", kind: "isim", en: "preparation", ex: "Bir aydır partinin hazırlığını yapıyoruz.", exEn: "We've been preparing the party for a month." },
              { tr: "süslemek", kind: "fiil", en: "to decorate", ex: "Kafeyi balonlarla süslediğimizi görmesin!", exEn: "He mustn't see that we've decorated the café with balloons!" },
              { tr: "tesadüf", kind: "isim", en: "coincidence", ex: "Bunun tesadüf olduğunu sanıyordum ama değilmiş!", exEn: "I thought it was a coincidence, but it wasn't!" },
              { tr: "farkında olmak", kind: "fiil", en: "to be aware of (+ -ın)", ex: "Herkesin bir şey sakladığının hiç farkında değildim.", exEn: "I wasn't at all aware that everyone was hiding something." },
              { tr: "numara yapmak", kind: "fiil", en: "to pretend, put on an act", ex: "Zeynep'e partiyi sordum ama o numara yaptı: “Hangi parti?” dedi.", exEn: "I asked Zeynep about the party, but she put on an act: “What party?” she said." },
              { tr: "belli etmek", kind: "fiil", en: "to show, let on", ex: "Kırgın olduğunu hiç belli etmedin.", exEn: "You didn't let on at all that you were hurt." },
              { tr: "mahcup", kind: "sıfat", en: "embarrassed, sheepish", ex: "Arkadaşlarıma kızdığım için şimdi çok mahcubum.", exEn: "I'm very embarrassed now because I was angry with my friends." },
              { tr: "itiraf etmek", kind: "fiil", en: "to confess, admit", ex: "İtiraf etmem lazım: Neredeyse ağzımdan kaçırıyordum!", exEn: "I have to confess: I almost let it slip!" }
            ]
          },
          {
            type: "table",
            title: "Hatırla: -dığını / -acağını + kişi",
            intro: "5. derste öğrendik. <b>-dık</b> hem geçmiş hem şimdi için, <b>-acak</b> gelecek için.",
            wrap: true,
            head: ["Kişi", "-dığını", "-acağını"],
            rows: [
              ["ben", "gel<b>diğimi</b>", "gel<b>eceğimi</b>"],
              ["sen", "gel<b>diğini</b>", "gel<b>eceğini</b>"],
              ["o", "gel<b>diğini</b>", "gel<b>eceğini</b>"],
              ["biz", "gel<b>diğimizi</b>", "gel<b>eceğimizi</b>"],
              ["siz", "gel<b>diğinizi</b>", "gel<b>eceğinizi</b>"],
              ["onlar", "gel<b>diklerini</b>", "gel<b>eceklerini</b>"]
            ]
          },
          {
            type: "table",
            title: "Sadece “söyledi” değil!",
            intro: "Bilgi, düşünce ve algı fiilleriyle de aynı yapıyı kullanırız.",
            wrap: true,
            head: ["Fiil", "Örnek"],
            rows: [
              ["bilmek", "Çikolatalı pastayı sev<b>diğimi</b> biliyordu."],
              ["görmek", "Kafeyi süsle<b>diklerini</b> görmedim."],
              ["duymak", "Tom'un İstanbul'dan taşın<b>acağını</b> duydum."],
              ["anlamak", "Bir şey sakla<b>dığınızı</b> anlamıştım!"],
              ["fark etmek", "Marie'nin telefonu açma<b>dığını</b> fark ettim."],
              ["sanmak", "Doğum günümü unut<b>tuğunuzu</b> sanıyordum."],
              ["hatırlamak / unutmak", "Ona ne söyle<b>diğimi</b> hatırlamıyorum."]
            ]
          },
          {
            type: "table",
            title: "Soru kelimeleriyle: ne, nerede, kim, ne zaman…",
            intro: "Bir soruyu cümlenin içine koyarız. Soru kelimesi yerinde kalır, fiil <b>-dığını / -acağını</b> alır.",
            wrap: true,
            head: ["Soru", "Cümle içinde"],
            rows: [
              ["Ne yapıyorsun?", "<b>Ne</b> yap<b>tığını</b> biliyorum!"],
              ["Marie nerede?", "Marie'nin <b>nerede</b> ol<b>duğunu</b> bilmiyorum."],
              ["Bu adam kim?", "Bu adamın <b>kim</b> ol<b>duğunu</b> hatırlamıyorum."],
              ["Ne zaman gelecek?", "<b>Ne zaman</b> gel<b>eceğini</b> söylemedi."],
              ["Gelecek mi?", "Gel<b>ip</b> gelme<b>yeceğini</b> bilmiyoruz."]
            ]
          },
          {
            type: "table",
            title: "Başka hâl ekleriyle",
            intro: "Ana fiil hangi eki isterse <b>-dık</b> da onu alır. 14. dersteki gibi!",
            wrap: true,
            head: ["Ek", "Örnek"],
            rows: [
              ["<b>-dığına</b><br>sevinmek, şaşırmak, inanmak, emin olmak", "Bu kadar güzel bir parti hazırla<b>dığınıza</b> inanamıyorum!"],
              ["<b>-dığından</b><br>emin olmak, haberi olmak, şüphelenmek", "Partiden hiç <b>haberim</b> yoktu. · Kapıyı kilitle<b>diğimden</b> emin değilim."],
              ["<b>-dığının</b><br>farkında olmak", "Herkesin bir şey sakla<b>dığının</b> farkında değildim."]
            ]
          },
          {
            type: "table",
            title: "-ma mı, -dık mı?",
            intro: "İkisi de fiili isim yapar ama anlamları farklı!",
            wrap: true,
            head: ["Yapı", "Ne zaman?", "Örnek"],
            rows: [
              ["<b>-ma</b> (14. ders)", "istek, emir, ihtiyaç: henüz olmadı", "Annem erken gel<b>memi</b> istiyor."],
              ["<b>-dık</b> (bu ders)", "bilgi, gerçek: oldu ya da oluyor", "Annem erken gel<b>diğimi</b> biliyor."]
            ]
          },
          {
            type: "note",
            title: "Hangi fiil hangisini ister?",
            text: "<b>-ma</b>: istemek, beklemek, izin vermek, lazım, gerek, önemli<br><b>-dık / -acak</b>: bilmek, görmek, duymak, anlamak, fark etmek, sanmak, düşünmek, söylemek, hatırlamak, unutmak<br>Bazı fiiller ikisiyle de olur: Geldiğine / Gelmene sevindim. (I'm glad you came.)"
          },
          {
            type: "table",
            title: "Günlük konuşmada çok sık",
            intro: "Bu cümleleri her gün duyarsın.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Ne demek iste<b>diğini</b> anlamadım.", "I didn't get what you mean."],
              ["Neden bahset<b>tiğini</b> bilmiyorum!", "I don't know what you're talking about!"],
              ["Ne kadar mutlu ol<b>duğumu</b> bilemezsin!", "You can't imagine how happy I am!"],
              ["Haklı ol<b>duğunu</b> biliyorum.", "I know you're right."],
              ["Kim ol<b>duğumu</b> biliyor musun sen?!", "Do you know who I am?! (angry)"]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Sürpriz!",
            left: "tom",
            lines: [
              { who: "tom", tr: "Sürpriz mi?! İnanamıyorum! Bütün gün hepinizin doğum günümü unuttuğunu sanıyordum.", en: "A surprise?! I can't believe it! All day I thought you'd all forgotten my birthday." },
              { who: "ayse", tr: "Unutmak mı? Bir aydır bu partinin hazırlığını yapıyoruz! Bak, yirmi davetli var. Hepsi senin için burada!", en: "Forget? We've been preparing this party for a month! Look, there are twenty guests. They're all here for you!" },
              { who: "tom", tr: "Bir aydır mı? Hiç farkında değildim! Sabah Zeynep'e “Bugün günlerden ne?” diye sordum. Bana sadece pazartesi olduğunu söyledi!", en: "For a month? I had no idea! This morning I asked Zeynep, “What day is it today?” She just told me it was Monday!" },
              { who: "zeynep", tr: "Numara yaptım! Ama gülmemek için çok zorlandım.", en: "I was pretending! But it was really hard not to laugh." },
              { who: "tom", tr: "Peki Marie? Öğlen seni üç kez aradım, açmadın.", en: "And Marie? I called you three times at lunchtime and you didn't answer." },
              { who: "marie", tr: "Çünkü o sırada pastayı alıyordum! Bir şey anladığını düşündüm ve çok korktum.", en: "Because I was picking up the cake at the time! I thought you'd realised something and I got really scared." },
              { who: "tom", tr: "Hiçbir şey anlamadım! Akşam Ayşe beni kafeye çağırınca da sadece çay içeceğimizi sandım.", en: "I didn't realise a thing! When Ayşe invited me to the café this evening, I thought we were just going to have tea." },
              { who: "ayse", tr: "Kafeyi süslediğimizi görmemen için perdeleri kapattık.", en: "We closed the curtains so you wouldn't see we'd decorated the café." },
              { who: "emre", tr: "Ben de iki saattir kapının arkasında saklanıyorum! Tom Bey, gelip gelmeyeceğinizi bilmiyorduk.", en: "And I've been hiding behind the door for two hours! Tom Bey, we didn't know whether you'd come or not." },
              { who: "tom", tr: "Hepiniz bu kadar iyi sır tutabiliyor musunuz? Ben her şeyi hemen ağzımdan kaçırırım!", en: "Can you all keep secrets this well? I always let everything slip straight away!" },
              { who: "marie", tr: "İtiraf etmem lazım: Dün az kalsın ağzımdan kaçırıyordum! Sana “Yarın akşam boş musun?” diye sordum, hatırlıyor musun?", en: "I have to confess: yesterday I nearly let it slip! I asked you, “Are you free tomorrow evening?”, remember?" },
              { who: "tom", tr: "Evet! Ne demek istediğini anlamamıştım. Tesadüf sanmıştım.", en: "Yes! I hadn't understood what you meant. I'd thought it was a coincidence." },
              { who: "ayse", tr: "Pastayı da Mehmet Bey yaptı. Senin en çok çikolatalı pastayı sevdiğini biliyordu.", en: "And Mehmet Bey made the cake. He knew you like chocolate cake best." },
              { who: "tom", tr: "Gerçekten mi? Çok duygulandım. Bu sabah kimsenin aramadığını görünce biraz kırgındım. Şimdi çok mahcubum!", en: "Really? I'm so touched. This morning, when I saw nobody had called, I was a bit hurt. Now I'm really embarrassed!" },
              { who: "zeynep", tr: "Kırgın olduğunu çok belli ettin ama! Bütün gün yüzün asıktı.", en: "You really let it show that you were hurt, though! You had a long face all day." },
              { who: "tom", tr: "Haklısın, özür dilerim. Ne kadar mutlu olduğumu bilemezsiniz!", en: "You're right, I'm sorry. You can't imagine how happy I am!" },
              { who: "ayse", tr: "Hadi, mumları üfle ve bir dilek tut!", en: "Come on, blow out the candles and make a wish!" },
              { who: "tom", tr: "Dileğimi söylemeyeceğim. Söylersem gerçekleşmez, bunu biliyorum!", en: "I'm not going to tell you my wish. If I say it, it won't come true — I know that!" },
              { who: "marie", tr: "İyi ki doğdun Tom! İyi ki varsın!", en: "Happy birthday, Tom! We're so glad you're here!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Bunları biliyor muydunuz?",
            intro: "Bir dergideki ilginç bilgiler sayfası. Her bilgide <b>-dığını</b> ya da <b>-acağını</b> bul!",
            paragraphs: [
              { tr: "<b>Kahve:</b> Bugün herkes kahvenin İtalya'dan geldiğini sanıyor. Ama kahvenin Avrupa'ya Osmanlı İmparatorluğu üzerinden gittiğini biliyor muydunuz? 17. yüzyılda Avrupalılar kahveyi ilk kez Osmanlı tüccarlarından tanıdı. Türk kahvesinin bugün UNESCO listesinde olduğunu da unutmayın!", en: "<b>Coffee:</b> Today everyone thinks coffee came from Italy. But did you know that coffee reached Europe via the Ottoman Empire? In the 17th century, Europeans first got to know coffee from Ottoman merchants. And don't forget that Turkish coffee is on the UNESCO list today!" },
              { tr: "<b>Lale:</b> Birçok insan lalenin Hollanda'nın çiçeği olduğunu düşünüyor. Ama laleler Avrupa'ya 16. yüzyılda Osmanlı topraklarından götürüldü. Osmanlılar laleyi o kadar çok seviyordu ki bir döneme “Lale Devri” adını verdiler.", en: "<b>Tulip:</b> Many people think the tulip is Holland's flower. But tulips were taken to Europe from Ottoman lands in the 16th century. The Ottomans loved the tulip so much that they named a period “the Tulip Era”." },
              { tr: "<b>Noel Baba:</b> Noel Baba'nın Kuzey Kutbu'nda yaşadığını herkes bilir. Ama gerçek hikâyenin Antalya'nın Demre ilçesinde başladığını kaç kişi biliyor? Aziz Nikolaos 4. yüzyılda orada yaşadı ve yoksul çocuklara gizlice hediyeler bıraktı.", en: "<b>Santa Claus:</b> Everyone knows that Santa Claus lives at the North Pole. But how many people know that the real story began in Demre, in Antalya province? Saint Nicholas lived there in the 4th century and secretly left presents for poor children." },
              { tr: "<b>Göbeklitepe:</b> Bilim insanları uzun yıllar ilk tapınakların yaklaşık beş bin yıl önce yapıldığını düşünüyordu. Sonra Şanlıurfa'da Göbeklitepe keşfedildi. Bu tapınağın on bir bin yıldan daha eski olduğunu öğrenince herkesin ağzı açık kaldı!", en: "<b>Göbeklitepe:</b> For many years scientists thought the first temples were built about five thousand years ago. Then Göbeklitepe was discovered in Şanlıurfa. When they learned that this temple is more than eleven thousand years old, everyone was amazed!" },
              { tr: "<b>Ahtapot:</b> Son olarak bir sır: Ahtapotların üç kalbi olduğunu biliyor muydunuz? Bu yazıyı okuduktan sonra artık bunu bildiğinizi biliyoruz. Arkadaşlarınıza da anlatacağınızdan eminiz!", en: "<b>Octopus:</b> Finally, a secret: did you know that octopuses have three hearts? Now that you've read this article, we know that you know this. And we're sure you'll tell your friends too!" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Avrupalılar kahveyi ilk kez kimden tanıdı?", options: ["Osmanlı tüccarlarından", "İtalyanlardan", "Hollandalılardan"], answer: "Osmanlı tüccarlarından" },
              { q: "Laleler Avrupa'ya nereden götürüldü?", options: ["Osmanlı topraklarından", "Hollanda'dan", "İtalya'dan"], answer: "Osmanlı topraklarından" },
              { q: "Noel Baba'nın gerçek hikâyesi nerede başladı?", options: ["Demre'de", "Kuzey Kutbu'nda", "Şanlıurfa'da"], answer: "Demre'de" },
              { q: "Göbeklitepe kaç yaşında?", options: ["On bir bin yıldan daha eski", "Beş bin yıllık", "Dört yüz yıllık"], answer: "On bir bin yıldan daha eski" },
              { q: "Ahtapotların kaç kalbi var?", options: ["Üç", "İki", "Bir"], answer: "Üç" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "Parantezdeki kişiye ve zamana dikkat et!",
            items: [
              { word: "gel", after: "(sen) Dün buraya … biliyorum.", options: ["-diğini", "-eceğini", "-mesini"], answer: "-diğini" },
              { word: "yap", after: "(o) Şu an ne … bilmiyorum.", options: ["-tığını", "-dığını", "-acağına"], answer: "-tığını" },
              { word: "ol", after: "(ben) Haklı … biliyorum.", options: ["-duğumu", "-duğunu", "-mamı"], answer: "-duğumu" },
              { word: "gel", after: "(onlar) Yarın … söylediler.", options: ["-eceklerini", "-diklerini", "-melerini"], answer: "-eceklerini" },
              { word: "kazan", after: "(biz) Maçı … duydun mu?", options: ["-dığımızı", "-dığınızı", "-mamızı"], answer: "-dığımızı" },
              { word: "ara", after: "(sen) Beni … fark etmedim.", options: ["-dığını", "-masını", "-dığına"], answer: "-dığını" },
              { word: "git", after: "(o) Yarın nereye … söylemedi.", options: ["-eceğini", "-tiğini", "-mesini"], answer: "-eceğini" },
              { word: "hazırla", after: "(siz) Bu partiyi … inanamıyorum!", options: ["-dığınıza", "-dığınızı", "-manızı"], answer: "-dığınıza" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Annem eve erken ___ istiyor.", options: ["gelmemi", "geldiğimi", "geleceğimi"], answer: "gelmemi" },
              { q: "Annem eve erken ___ biliyor.", options: ["geldiğimi", "gelmemi", "gelmeme"], answer: "geldiğimi" },
              { q: "(sen) Sınavı ___ çok sevindim!", options: ["geçtiğine", "geçtiğini", "geçmeni"], answer: "geçtiğine" },
              { q: "(ben) Kapıyı ___ emin değilim.", options: ["kilitlediğimden", "kilitlediğimi", "kilitlememi"], answer: "kilitlediğimden" },
              { q: "Partiden hiç ___ yoktu.", options: ["haberim", "farkım", "eminim"], answer: "haberim" },
              { q: "Ne demek ___ anlamadım.", options: ["istediğini", "istemeni", "isteyeceğine"], answer: "istediğini" },
              { q: "Tom'un yarın İzmir'e ___ duydun mu?", options: ["gideceğini", "gitmesini", "gittiğine"], answer: "gideceğini" },
              { q: "Toplantıya gelip ___ bilmiyorum.", options: ["gelmeyeceğini", "gelmemesini", "gelmeyeceğine"], answer: "gelmeyeceğini" },
              { q: "Marie'nin nerede ___ biliyor musun?", options: ["olduğunu", "olmasını", "olduğuna"], answer: "olduğunu" },
              { q: "(siz) Doğum günümü ___ sanıyordum.", options: ["unuttuğunuzu", "unutmanızı", "unuttuğunuza"], answer: "unuttuğunuzu" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Bir sırrı kimseye söylememek: ___", options: ["sır tutmak", "itiraf etmek", "belli etmek"], answer: "sır tutmak" },
              { q: "Biri seni üzdüğü için üzgün ve biraz kızgın: ___", options: ["kırgın", "mahcup", "davetli"], answer: "kırgın" },
              { q: "Güzel bir şey görüp gözleri dolmak: ___", options: ["duygulanmak", "süslemek", "numara yapmak"], answer: "duygulanmak" },
              { q: "Bir partiye ya da düğüne çağrılan kişi: ___", options: ["davetli", "tanık", "ergen"], answer: "davetli" },
              { q: "Bir şey için önceden yapılan işler: ___", options: ["hazırlık", "tesadüf", "hoşgörü"], answer: "hazırlık" },
              { q: "Bir yeri balon, çiçek ve ışıklarla güzelleştirmek: ___", options: ["süslemek", "saklamak", "belli etmek"], answer: "süslemek" },
              { q: "Planlamadan, bir anda olan şey: ___", options: ["tesadüf", "hazırlık", "sürpriz"], answer: "tesadüf" },
              { q: "Bir şeyi bilmek, görmek, anlamak: ___", options: ["farkında olmak", "numara yapmak", "sır tutmak"], answer: "farkında olmak" },
              { q: "Bir şeyi biliyorsun ama bilmiyor gibi davranıyorsun: ___", options: ["numara yapmak", "itiraf etmek", "duygulanmak"], answer: "numara yapmak" },
              { q: "Duygunu başkalarına göstermek: ___", options: ["belli etmek", "sır tutmak", "süslemek"], answer: "belli etmek" },
              { q: "Bir hata yaptığın için utanmış: ___", options: ["mahcup", "kırgın", "bağımsız"], answer: "mahcup" },
              { q: "Sakladığın bir şeyi sonunda söylemek: ___", options: ["itiraf etmek", "numara yapmak", "sır tutmak"], answer: "itiraf etmek" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Ne biliyorsun, ne sanıyordun?",
            intro: "Cevaplarında <b>-dığını / -acağını</b> ve <b>-dığına, -dığından</b> kullan.",
            items: [
              { q: "Hiç biri sana sürpriz yaptı mı? Neler olduğunu fark ettin mi?", sample: "Evet, geçen yıl arkadaşlarım bana sürpriz parti yaptı. Hiçbir şey fark etmedim!", en: "Has anyone ever surprised you? Did you notice what was going on?" },
              { q: "Sır tutabilir misin? En son kimin sırrını tuttun?", sample: "Evet, çok iyi sır tutarım. Kız kardeşimin hamile olduğunu iki ay kimseye söylemedim.", en: "Can you keep a secret? Whose secret did you keep last?" },
              { q: "Türkiye hakkında ilk ne öğrendiğini hatırlıyor musun?", sample: "Türklerin çok çay içtiğini öğrendim. Günde on bardak içtiklerini duyunca çok şaşırdım!", en: "Do you remember what you first learned about Türkiye?" },
              { q: "Çocukken neye inanıyordun? (Noel Baba, diş perisi…)", sample: "Noel Baba'nın bacadan girdiğini sanıyordum!", en: "What did you believe as a child?" },
              { q: "Bu hafta neyi duymaktan mutlu oldun?", sample: "Kuzenimin üniversiteyi kazandığını duydum ve çok sevindim.", en: "What were you happy to hear this week?" },
              { q: "Öğretmenin hakkında ne biliyorsun? Neyi bilmiyorsun?", sample: "Öğretmenimin İzmirli olduğunu biliyorum ama kaç yaşında olduğunu bilmiyorum.", en: "What do you know about your teacher? What don't you know?" },
              { q: "Hiç birinin numara yaptığını anladın mı?", sample: "Evet, kardeşim hasta olduğunu söyledi ama okula gitmemek için numara yaptığını hemen anladım.", en: "Have you ever realised someone was pretending?" },
              { q: "Gelecek yıl ne yapacağını biliyor musun?", sample: "Henüz ne yapacağımı bilmiyorum. Ama Türkiye'ye geleceğimden eminim!", en: "Do you know what you'll do next year?" },
              { q: "Neyi itiraf etmen lazım? (komik bir şey olsun!)", sample: "İtiraf etmem lazım: Ödevimi kedimin yediğini söyledim ama aslında hiç yapmamıştım!", en: "What do you need to confess? (Make it funny!)" },
              { q: "Oyun: “Biliyor muydun?” Bir arkadaşına ilginç bir bilgi söyle, o da şaşırsın!", sample: "– Ahtapotların üç kalbi olduğunu biliyor muydun? – Hayır! Buna inanamıyorum!", en: "Game: “Did you know?” Tell a friend an interesting fact and let them be surprised!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-dığını / -acağını</b>, soru kelimeleri ve <b>-dığına / -dığından</b> kullan.",
            items: [
              {
                task: "1. Bir sürpriz anlat: Sen birine sürpriz yaptın ya da biri sana sürpriz yaptı. Kim ne biliyordu? Kim ne sanıyordu?",
                en: "Describe a surprise: you surprised someone or someone surprised you. Who knew what? Who thought what?",
                words: ["-dığını sanmak", "-dığını fark etmek", "-acağını", "-dığına sevinmek", "sır tutmak"],
                min: 80,
                sample: "Geçen yıl annemle babamın otuzuncu evlilik yıl dönümüydü. Kardeşimle onlara sürpriz bir yemek hazırlamaya karar verdik. İki hafta boyunca bütün akrabaları gizlice aradık. Annem bir şey sakladığımızı fark etti ama ne olduğunu anlamadı. Kardeşim hiç sır tutamaz, bu yüzden çok korkuyordum! Akşam annemle babama sadece ailece yemeğe çıkacağımızı söyledik. Restorana girdiklerinde otuz kişinin onları beklediğini gördüler. Babam önce ne olduğunu anlamadı, sonra çok duygulandı. Annem ise ağladı. Bu kadar güzel bir gece geçirdiğimize hâlâ çok seviniyorum. Gelecek yıl ne yapacağımızı şimdiden düşünüyoruz!"
              },
              {
                task: "2. “Hakkımda bilmediğiniz 5 şey” başlıklı kısa bir yazı yaz.",
                en: "Write a short piece titled “5 things you don't know about me”.",
                words: ["-dığımı", "-acağımı", "bilmiyorsunuz", "kimse bilmiyor", "biliyor muydunuz?"],
                min: 70,
                sample: "Hakkımda bilmediğiniz beş şey var. Birincisi, çocukken bir televizyon reklamında oynadığımı kimse bilmiyor. Reklamda bir şişe süt içiyordum ve sütten hiç hoşlanmıyordum! İkincisi, üç yıl piyano çalıştığımı ama hiçbir şey hatırlamadığımı biliyor muydunuz? Üçüncüsü, örümceklerden çok korktuğumu sadece annem biliyor. Odamda bir örümcek görürsem hemen bağırırım. Dördüncüsü, gelecek yaz Kapadokya'da balona bineceğimi daha kimseye söylemedim. Yüksekten korktuğum için biraz endişeliyim ama çok heyecanlıyım. Beşincisi, bu yazıyı okuduğunuz için artık beni çok iyi tanıdığınızı düşünüyorum!"
              }
            ]
          }
        ]
      },
      /* ---------------- 16. Ders: -mış gibi ---------------- */
      {
        title: "Üşüyormuş Gibi Yürü!",
        summary: "-mış gibi · -ıyormuş gibi · -acakmış gibi · gibi yapmak, davranmak, görünmek · sanki · -dığı gibi · Tiyatro atölyesi",
        intro: "Sihirbaz Orhan Bey'i hatırlıyor musun? Orhan Bey her cumartesi tiyatrosunda bir atölye yapıyor. Tom ve Ayşe de bu hafta katıldı! Orhan Bey bağırıyor: <b>Çok üşüyormuş gibi yürüyün! Ünlü biriymiş gibi konuşun!</b> Bu derste gerçek olmayan bir durumu anlatmayı öğreneceğiz: <b>-mış gibi</b> (as if).",
        blocks: [
          {
            type: "scene",
            left: "orhan",
            right: "tom",
            leftText: "Üşüyormuş gibi yürü!",
            rightText: "Böyle mi?",
            caption: "Orhan Bey'in tiyatro atölyesinde ilk gün.",
            setting: "stage"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Tiyatro kelimeleri. Örneklerde <b>-mış gibi</b> yapısını bul.",
            items: [
              { tr: "atölye", kind: "isim", en: "workshop; studio", ex: "Her cumartesi bir tiyatro atölyesine gidiyorum.", exEn: "Every Saturday I go to a drama workshop." },
              { tr: "doğaçlama", kind: "isim", en: "improvisation", ex: "Doğaçlamada metin yok; her şeyi o anda uydurursun.", exEn: "In improvisation there's no script; you make everything up on the spot." },
              { tr: "prova", kind: "isim", en: "rehearsal (prova yapmak = to rehearse)", ex: "Oyundan önce iki ay prova yaptık.", exEn: "We rehearsed for two months before the play." },
              { tr: "kostüm", kind: "isim", en: "costume", ex: "Bu kostümle gerçekten bir padişahmış gibi görünüyorsun!", exEn: "In this costume you really look as if you were a sultan!" },
              { tr: "mimik", kind: "isim", en: "facial expression", ex: "Mimiklerin çok güçlü; konuşmadan her şeyi anlatıyorsun.", exEn: "Your facial expressions are very strong; you convey everything without speaking." },
              { tr: "beden dili", kind: "isim", en: "body language", ex: "Beden dilin korkuyormuş gibi; omuzlarını aç!", exEn: "Your body language looks scared; open your shoulders!" },
              { tr: "ses tonu", kind: "isim", en: "tone of voice", ex: "Ses tonun çok sert, kızgınmış gibi konuşuyorsun.", exEn: "Your tone is very harsh; you sound as if you were angry." },
              { tr: "sahne korkusu", kind: "isim", en: "stage fright", ex: "Sahne korkum var; sahneye çıkınca bacaklarım titriyor.", exEn: "I have stage fright; when I go on stage, my legs shake." },
              { tr: "seyirci", kind: "isim", en: "audience member, spectator (seyirciler = the audience)", ex: "Seyirciler sanki maçtaymış gibi bağırıyordu.", exEn: "The audience were shouting as if they were at a match." },
              { tr: "abartmak", kind: "fiil", en: "to exaggerate, overdo", ex: "Abartma! Sanki dünyanın sonu gelmiş gibi ağlıyorsun.", exEn: "Don't overdo it! You're crying as if the world had ended." },
              { tr: "inandırıcı", kind: "sıfat", en: "convincing, believable", ex: "Oyunun çok inandırıcıydı; gerçekten hastaymışsın gibi.", exEn: "Your acting was very convincing; just as if you were really ill." },
              { tr: "canlandırmak", kind: "fiil", en: "to play (a role), bring to life", ex: "Bu oyunda yaşlı bir balıkçıyı canlandırıyorum.", exEn: "In this play I'm playing an old fisherman." }
            ]
          },
          {
            type: "note",
            title: "Hatırla: isim + gibi (A2)",
            text: "A2'de <b>gibi</b>'yi isimlerle öğrendik: Kedi <b>gibi</b> sessiz. · Bir oyuncu <b>gibi</b> konuşuyorsun.<br>Şimdi <b>gibi</b>'yi fiillerle kullanacağız. Ama fiil önce <b>-mış</b> alır!"
          },
          {
            type: "table",
            title: "Üç zaman, bir yapı",
            intro: "<b>-mış gibi</b>: Gerçek değil ama öyle görünüyor. Ünlü uyumuna göre <b>-mış / -miş / -muş / -müş</b>.",
            wrap: true,
            head: ["Yapı", "Örnek", "İngilizce"],
            rows: [
              ["<b>-mış gibi</b> (olmuş)", "Hayalet gör<b>müş gibi</b> bakıyorsun.", "You look as if you'd seen a ghost."],
              ["<b>-ıyormuş gibi</b> (şimdi)", "Üşü<b>yormuş gibi</b> yürü!", "Walk as if you were cold!"],
              ["<b>-acakmış gibi</b> (gelecek)", "Yağmur yağ<b>acakmış gibi</b>.", "It looks as if it's going to rain."],
              ["isim / sıfat + <b>-(y)mış gibi</b>", "Hasta<b>ymış gibi</b> davrandı. · Yorgun<b>muş gibi</b>", "He acted as if he were ill. · As if tired"]
            ]
          },
          {
            type: "table",
            title: "Hangi fiillerle?",
            intro: "<b>-mış gibi</b> çoğu zaman bu fiillerle gelir:",
            wrap: true,
            head: ["Fiil", "Örnek"],
            rows: [
              ["<b>yapmak</b> (to pretend)", "Uyuyormuş gibi yaptım. (numara yaptım)"],
              ["<b>davranmak</b> (to act)", "Beni tanımıyormuş gibi davrandı."],
              ["<b>görünmek</b> (to look)", "Çok yorgunmuş gibi görünüyorsun."],
              ["<b>hissetmek</b> (to feel)", "Uçuyormuş gibi hissettim!"],
              ["<b>konuşmak, bakmak</b>", "Her şeyi biliyormuş gibi konuşuyor."]
            ]
          },
          {
            type: "note",
            title: "sanki … -mış gibi",
            text: "Konuşmada cümleye çoğu zaman <b>sanki</b> ile başlarız. Anlam güçlenir:<br><b>Sanki</b> hiçbir şey olmamış <b>gibi</b> güldü. (He laughed as if nothing had happened.)<br><b>Sanki</b> beni hiç tanımıyormuş <b>gibi</b> davrandı.<br>Kişi eki de ekleyebiliriz ama şart değil: Uçuyormuş<b>um</b> gibi hissettim = Uçuyormuş gibi hissettim."
          },
          {
            type: "table",
            title: "-dığı gibi: iki anlam",
            intro: "<b>-dık + iyelik + gibi</b> başka bir şey anlatır. Dikkat: <b>-mış gibi</b> ile karıştırma!",
            wrap: true,
            head: ["Anlam", "Örnek"],
            rows: [
              ["the way that, as", "Söyle<b>diğim gibi</b> yap. · Bil<b>diğiniz gibi</b>, prova yarın."],
              ["as soon as (= -ar -maz)", "Eve gel<b>diği gibi</b> uyudu. (= gelir gelmez)"]
            ]
          },
          {
            type: "table",
            title: "Günlük konuşmada çok sık",
            intro: "Bu kalıpları her gün duyarsın.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Hiçbir şey olmamış gibi davranma!", "Don't act as if nothing happened!"],
              ["Sanki dün<b>müş gibi</b> hatırlıyorum.", "I remember it as if it were yesterday."],
              ["Duymamış gibi yaptı.", "She pretended not to hear."],
              ["Bana öyle <b>geliyor</b>.", "That's how it seems to me."],
              ["Bu ses bana tanıdık <b>geliyor</b>.", "This voice sounds familiar to me."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog: Tiyatro atölyesinde",
            left: "orhan",
            lines: [
              { who: "orhan", tr: "Hoş geldiniz! Bugün doğaçlama yapacağız. Metin yok, kostüm yok, sadece beden diliniz ve mimikleriniz var.", en: "Welcome! Today we're going to improvise. No script, no costumes; just your body language and your facial expressions." },
              { who: "ayse", tr: "Orhan Bey, itiraf etmem lazım: Benim sahne korkum var.", en: "Orhan Bey, I have to confess: I have stage fright." },
              { who: "orhan", tr: "Merak etmeyin, burada seyirci yok. Hadi başlayalım! Tom, çok soğuk bir günde dışarıdaymışsın gibi yürü!", en: "Don't worry, there's no audience here. Let's start! Tom, walk as if you were outside on a very cold day!" },
              { who: "tom", tr: "Böyle mi? Brrr…", en: "Like this? Brrr…" },
              { who: "orhan", tr: "Hmm… Üşüyormuş gibi değil, dans ediyormuş gibi görünüyorsun! Ellerini cebine koy, omuzlarını kaldır.", en: "Hmm… You don't look as if you're cold; you look as if you're dancing! Put your hands in your pockets and raise your shoulders." },
              { who: "tom", tr: "Şimdi daha iyi mi?", en: "Is it better now?" },
              { who: "orhan", tr: "Çok daha inandırıcı! Ayşe, şimdi sen: Kapıda eski bir arkadaşını görmüşsün gibi şaşır!", en: "Much more convincing! Ayşe, now you: be surprised as if you'd just seen an old friend at the door!" },
              { who: "ayse", tr: "Aaa! Sen misin? Yıllardır görüşmüyoruz! Ne kadar değişmişsin!", en: "Oh! Is that you? We haven't seen each other for years! How you've changed!" },
              { who: "orhan", tr: "Harika! Ama biraz abarttın. Sanki bir hayalet görmüş gibi bağırdın. Ses tonun daha sıcak olmalı.", en: "Great! But you overdid it a bit. You shouted as if you'd seen a ghost. Your tone of voice should be warmer." },
              { who: "ayse", tr: "Haklısınız. Heyecandan sesim titredi.", en: "You're right. My voice shook with nerves." },
              { who: "orhan", tr: "Şimdi ikiniz birlikte: Tom ünlü bir oyuncuymuş gibi davransın, Ayşe de onu tanımıyormuş gibi yapsın.", en: "Now both of you together: Tom, act as if you were a famous actor, and Ayşe, pretend you don't know him." },
              { who: "tom", tr: "Merhaba! Beni tanıdınız, değil mi? Herkes beni tanır! Hadi, bir fotoğraf çekelim!", en: "Hello! You recognised me, didn't you? Everyone recognises me! Come on, let's take a photo!" },
              { who: "ayse", tr: "Pardon, siz kimsiniz? Hiç görmedim sizi. Garson musunuz?", en: "Sorry, who are you? I've never seen you. Are you a waiter?" },
              { who: "tom", tr: "Garson mu?! Ben… ben bu ülkenin en ünlü oyuncusuyum!", en: "A waiter?! I… I'm the most famous actor in this country!" },
              { who: "orhan", tr: "Bravo! İkiniz de çok doğaldınız. Ayşe Hanım, sahne korkunuz varmış gibi görünmüyor!", en: "Bravo! You were both very natural. Ayşe Hanım, it doesn't look as if you have stage fright!" },
              { who: "ayse", tr: "Gerçekten mi? Sanki başka biriymişim gibi hissettim. Çok eğlenceliydi!", en: "Really? I felt as if I were someone else. It was so much fun!" },
              { who: "orhan", tr: "Tiyatronun sihri bu! Söylediğim gibi her cumartesi gelirseniz, yıl sonunda bir oyunda sizi de sahneye çıkarırım.", en: "That's the magic of theatre! If you come every Saturday as I said, at the end of the year I'll put you on stage in a play too." },
              { who: "tom", tr: "Ben şimdiden ünlü bir oyuncuymuşum gibi hissediyorum!", en: "I already feel as if I were a famous actor!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: “Her gece ilk geceymiş gibi heyecanlanıyorum”",
            intro: "Bir gazete, otuz yıldır sahnede olan tiyatro oyuncusu Nilüfer Aydın ile konuştu.",
            paragraphs: [
              { tr: "<b>Otuz yıldır sahnedesiniz. Hâlâ heyecanlanıyor musunuz?</b><br>Tabii! Her gece sahneye çıkmadan önce ilk geceymiş gibi heyecanlanıyorum. Ellerim titriyor, kalbim çok hızlı atıyor. Ama perde açıldığı gibi korkum geçiyor ve sanki evimdeymişim gibi rahatlıyorum.", en: "<b>You've been on stage for thirty years. Do you still get nervous?</b><br>Of course! Every night before I go on stage, I get nervous as if it were opening night. My hands shake and my heart beats very fast. But as soon as the curtain opens, my fear goes away and I relax as if I were at home." },
              { tr: "<b>İyi bir oyuncu olmanın sırrı ne?</b><br>Gözlemlemek! Otobüste, pazarda, kafede insanlara bakıyorum. Mutlu olan biri nasıl yürür? Bir şey saklayan biri nasıl konuşur? Bir karakteri canlandırırken o insanı gerçekten tanıyormuş gibi oynamam lazım. Yoksa seyirci hemen anlar.", en: "<b>What's the secret of being a good actor?</b><br>Observing! On the bus, at the market, in cafés, I watch people. How does a happy person walk? How does someone who's hiding something talk? When I play a character, I need to act as if I really knew that person. Otherwise the audience notices straight away." },
              { tr: "<b>Genç oyunculara ne tavsiye edersiniz?</b><br>Abartmasınlar! Gençler bazen seyirci çok uzaktaymış gibi bağırarak oynuyor. Ama en güçlü sahneler en sessiz sahnelerdir. Bazen küçük bir mimik, uzun bir konuşmadan daha çok şey anlatır.", en: "<b>What would you advise young actors?</b><br>Don't overdo it! Young actors sometimes play by shouting as if the audience were very far away. But the most powerful scenes are the quietest ones. Sometimes a small facial expression says more than a long speech." },
              { tr: "<b>Hiç sahnede bir şey unuttunuz mu?</b><br>Elbette! Bir keresinde bütün metni unuttum. Hiçbir şey olmamış gibi doğaçlama yaptım. Karşımdaki oyuncu da sanki metinde öyle yazıyormuş gibi bana cevap verdi. Seyirciler hiçbir şey anlamadı. Oyundan sonra ikimiz de çok güldük!", en: "<b>Have you ever forgotten something on stage?</b><br>Of course! Once I forgot my whole script. I improvised as if nothing had happened. The actor opposite me answered me as if that's what the script said. The audience didn't notice a thing. After the play, we both laughed a lot!" },
              { tr: "<b>Son olarak, neden tiyatro?</b><br>Çünkü sinemada bir sahneyi tekrar tekrar çekebilirsiniz. Tiyatroda ise her gece tek bir şansınız var. Seyirciyle aynı havayı soluyorsunuz. Her oyun, sanki bir daha hiç oynanmayacakmış gibi özel.", en: "<b>Finally, why theatre?</b><br>Because in cinema you can shoot a scene again and again. In the theatre, you have only one chance every night. You breathe the same air as the audience. Every performance is special, as if it would never be performed again." }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Nilüfer Hanım'ın korkusu ne zaman geçiyor?", options: ["Perde açıldığı gibi", "Oyundan sonra", "Hiç geçmiyor"], answer: "Perde açıldığı gibi" },
              { q: "Ona göre iyi bir oyuncu olmanın sırrı ne?", options: ["İnsanları gözlemlemek", "Yüksek sesle konuşmak", "Çok kostüm denemek"], answer: "İnsanları gözlemlemek" },
              { q: "Genç oyuncular bazen nasıl oynuyor?", options: ["Seyirci çok uzaktaymış gibi bağırarak", "Çok sessiz", "Metinsiz"], answer: "Seyirci çok uzaktaymış gibi bağırarak" },
              { q: "Metni unuttuğunda ne yaptı?", options: ["Hiçbir şey olmamış gibi doğaçlama yaptı.", "Sahneden çıktı.", "Seyircilerden özür diledi."], answer: "Hiçbir şey olmamış gibi doğaçlama yaptı." },
              { q: "Tiyatroyu sinemadan farklı yapan ne?", options: ["Her gece tek bir şans olması", "Daha ucuz olması", "Daha uzun olması"], answer: "Her gece tek bir şans olması" }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "Ünlü uyumuna ve zamana dikkat: <b>-mış</b>, <b>-ıyormuş</b> ya da <b>-acakmış</b>?",
            items: [
              { word: "üşü", after: "Çok … gibi yürüyor. (şimdi)", options: ["-yormuş", "-müş", "-yecekmiş"], answer: "-yormuş" },
              { word: "gör", after: "Hayalet … gibi bakıyorsun. (olmuş)", options: ["-müş", "-muş", "-miş"], answer: "-müş" },
              { word: "yağ", after: "Hava kapalı, yağmur … gibi. (gelecek)", options: ["-acakmış", "-ıyormuş", "-mış"], answer: "-acakmış" },
              { word: "hasta", after: "Okula gitmemek için … gibi yaptı.", options: ["-ymış", "-mış", "-ymiş"], answer: "-ymış" },
              { word: "yorgun", after: "Çok … gibi görünüyorsun.", options: ["-muş", "-mış", "-ymuş"], answer: "-muş" },
              { word: "bil", after: "Her şeyi … gibi konuşuyor. (şimdi)", options: ["-iyormuş", "-ecekmiş", "-miş"], answer: "-iyormuş" },
              { word: "ağla", after: "Küçük çocuk … gibi bakıyor. (gelecek)", options: ["-yacakmış", "-yormuş", "-mış"], answer: "-yacakmış" },
              { word: "ol", after: "Hiçbir şey … gibi güldü. (olmuş)", options: ["-mamış", "-mıyormuş", "-mayacakmış"], answer: "-mamış" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Hangisi doğru?",
            items: [
              { q: "Beni duymadı mı? – Duydu ama ___ yaptı.", options: ["duymamış gibi", "duymadığı gibi", "duymadan"], answer: "duymamış gibi" },
              { q: "Bu sabah çok ___ görünüyorsun.", options: ["yorgunmuş gibi", "yorgun olduğu gibi", "yorgunmuş"], answer: "yorgunmuş gibi" },
              { q: "Söylediğim ___ yap, lütfen.", options: ["gibi", "miş gibi", "için"], answer: "gibi" },
              { q: "Eve geldiği ___ uyudu. (= gelir gelmez)", options: ["gibi", "için", "kadar"], answer: "gibi" },
              { q: "___ hiçbir şey olmamış gibi güldü.", options: ["Sanki", "Belki", "Herhalde"], answer: "Sanki" },
              { q: "Tom ünlü bir ___ davranıyor.", options: ["oyuncuymuş gibi", "oyuncu olduğu gibi", "oyuncu olduğu için"], answer: "oyuncuymuş gibi" },
              { q: "Hava çok kapalı. Kar ___ gibi.", options: ["yağacakmış", "yağmış", "yağdığı"], answer: "yağacakmış" },
              { q: "O günü sanki ___ gibi hatırlıyorum.", options: ["dünmüş", "dün olduğu", "dün olacak"], answer: "dünmüş" },
              { q: "– Neden kapıyı açmadın? – Evde ___ yaptım!", options: ["yokmuş gibi", "yok gibi", "olmadığı gibi"], answer: "yokmuş gibi" },
              { q: "Bu şarkı bana tanıdık ___.", options: ["geliyor", "görünüyor gibi", "yapıyor"], answer: "geliyor" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Kelimeler",
            items: [
              { q: "Bir şeyi pratik olarak öğrendiğimiz küçük grup çalışması: ___", options: ["atölye", "prova", "kostüm"], answer: "atölye" },
              { q: "Metin olmadan, o anda uydurarak oynamak: ___", options: ["doğaçlama", "prova", "mimik"], answer: "doğaçlama" },
              { q: "Bir oyunu seyirciden önce denemek: ___", options: ["prova", "atölye", "dekor"], answer: "prova" },
              { q: "Oyuncunun sahnede giydiği özel kıyafet: ___", options: ["kostüm", "mimik", "perde"], answer: "kostüm" },
              { q: "Yüzümüzle gösterdiğimiz duygular: ___", options: ["mimik", "ses tonu", "beden dili"], answer: "mimik" },
              { q: "Ellerimiz, omuzlarımız ve duruşumuzla anlattıklarımız: ___", options: ["beden dili", "mimik", "ses tonu"], answer: "beden dili" },
              { q: "Konuşurken sesimizin sıcak, sert ya da yumuşak olması: ___", options: ["ses tonu", "beden dili", "aksan"], answer: "ses tonu" },
              { q: "İnsanların önünde konuşmadan ya da oynamadan önce duyulan korku: ___", options: ["sahne korkusu", "özgüven", "heyecan"], answer: "sahne korkusu" },
              { q: "Bir oyunu izleyen kişi: ___", options: ["seyirci", "oyuncu", "yönetmen"], answer: "seyirci" },
              { q: "Bir şeyi olduğundan daha büyük, daha fazla göstermek: ___", options: ["abartmak", "canlandırmak", "itiraf etmek"], answer: "abartmak" },
              { q: "Gerçek gibi görünen, insanların inandığı: ___", options: ["inandırıcı", "gizemli", "şımarık"], answer: "inandırıcı" },
              { q: "Bir oyunda bir karakteri oynamak: ___", options: ["canlandırmak", "abartmak", "süslemek"], answer: "canlandırmak" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Sahne senin!",
            intro: "Cevaplarında <b>-mış gibi</b>, <b>-ıyormuş gibi</b>, <b>sanki</b> ve <b>-dığı gibi</b> kullan.",
            items: [
              { q: "Hiç hasta değilken hastaymış gibi yaptın mı? Neden?", sample: "Evet, çocukken sınavdan kaçmak için hastaymış gibi yaptım ama annem hemen anladı!", en: "Have you ever pretended to be ill when you weren't? Why?" },
              { q: "Hangi anı sanki dünmüş gibi hatırlıyorsun?", sample: "Türkiye'ye ilk geldiğim günü sanki dünmüş gibi hatırlıyorum.", en: "Which memory do you remember as if it were yesterday?" },
              { q: "Ne zaman uçuyormuş gibi hissedersin?", sample: "Denizde yüzerken uçuyormuş gibi hissediyorum.", en: "When do you feel as if you were flying?" },
              { q: "Sahne korkun var mı? Kalabalığın önünde konuşurken nasıl hissedersin?", sample: "Evet, kalabalığın önünde konuşurken sanki herkes bana gülüyormuş gibi hissediyorum.", en: "Do you have stage fright? How do you feel speaking in front of a crowd?" },
              { q: "Her şeyi biliyormuş gibi konuşan birini tanıyor musun?", sample: "Evet, kuzenim her konuda uzmanmış gibi konuşur ama aslında hiçbir şey bilmez!", en: "Do you know someone who talks as if they knew everything?" },
              { q: "Bugün nasıl görünüyorsun? Arkadaşın nasıl görünüyor?", sample: "Ben biraz uykusuzmuşum gibi görünüyorum. Arkadaşım ise çok mutluymuş gibi görünüyor.", en: "How do you look today? How does your friend look?" },
              { q: "Hiç birini görmemiş gibi yaptın mı?", sample: "Evet, sokakta eski bir öğretmenimi gördüm ama utandığım için görmemiş gibi yaptım.", en: "Have you ever pretended not to see someone?" },
              { q: "Hangi karakteri canlandırmak isterdin? Neden?", sample: "Bir dedektifi canlandırmak isterdim, çünkü gizemli hikâyeleri seviyorum.", en: "Which character would you like to play? Why?" },
              { q: "Bir film ya da dizide abartılı oynayan bir oyuncu var mı?", sample: "Bazı dizilerde oyuncular sanki dünyanın sonu gelmiş gibi ağlıyor. Çok abartıyorlar!", en: "Is there an actor who overacts in a film or series?" },
              { q: "Pandomim oyunu: Bir kâğıt çek ve konuşmadan canlandır. Diğerleri “-mış gibi” ile tahmin etsin!", sample: "Kâğıt: “Çok sıcak bir günde dondurma yiyorsun.” Tahmin: “Sanki dondurma yiyormuş gibi yapıyorsun!”", en: "Mime game: pick a card and act it out silently. The others guess with “-mış gibi”!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "<b>-mış gibi</b>, <b>-ıyormuş gibi</b>, <b>-acakmış gibi</b>, <b>sanki</b> ve <b>-dığı gibi</b> kullan.",
            items: [
              {
                task: "1. Bir sahne yaz: Bir karakter bir şey saklıyor ve hiçbir şey olmamış gibi davranıyor. Onu nasıl anlıyoruz? Mimiklerini, beden dilini ve ses tonunu anlat.",
                en: "Write a scene: a character is hiding something and acting as if nothing had happened. How do we realise? Describe their facial expressions, body language and tone of voice.",
                words: ["-mış gibi", "-ıyormuş gibi", "sanki", "beden dili", "ses tonu"],
                min: 80,
                sample: "Kerem eve geldiği gibi odasına gitti. Ninesi mutfaktan seslendi: “Okul nasıldı?” Kerem “Çok güzeldi!” dedi ama ses tonu biraz tuhaftı. Akşam yemeğinde hiçbir şey olmamış gibi davrandı. Sanki çok mutluymuş gibi gülüyordu ama gözleri hep tabağındaydı. Beden dili de onu ele veriyordu: Elleri titriyordu ve sürekli saatine bakıyordu, sanki bir yere gidecekmiş gibi. Ninesi her şeyi anlamıştı ama anlamamış gibi yaptı. Yemekten sonra gülümsedi: “Matematik sınavı nasıl geçti, Kerem?” Kerem'in yüzü kıpkırmızı oldu. Sonunda gülerek itiraf etti: “Sınav berbattı, nine!”"
              },
              {
                task: "2. Unutamadığın bir anı yaz: O gün nasıl hissettin? Sanki ne oluyormuş gibiydi?",
                en: "Write about a memory you'll never forget: how did you feel that day? What did it feel like?",
                words: ["sanki", "-mış gibi", "-ıyormuş gibi hissettim", "-dığı gibi"],
                min: 60,
                sample: "Üniversiteden mezun olduğum günü sanki dünmüş gibi hatırlıyorum. Sabah uyandığım gibi pencereye koştum. Hava çok güzeldi, sanki güneş sadece benim için doğmuş gibiydi. Törende adımı duyunca uçuyormuşum gibi hissettim. Annem ağlıyordu, babam ise hiç duygulanmamış gibi yapıyordu ama gözleri doluydu. Töreni bitirdiğimiz gibi hepimiz kepleri havaya attık ve sanki çocukmuşuz gibi bağırdık. O gün dünyanın en mutlu insanıymışım gibi hissettim. Hâlâ o fotoğraflara baktıkça gülümsüyorum."
              }
            ]
          }
        ]
      },
      /* ---------------- 17. Ders: İşteş ve dönüşlü fiiller ---------------- */
      {
        title: "On Beş Yıl Sonra Barıştık",
        summary: "İşteş fiiller -ış / -ş: buluşmak, kucaklaşmak · birbirimizi · Dönüşlü fiiller -ın / -n: giyinmek, yıkanmak · kendim, kendime · Lise buluşması",
        intro: "Bu akşam Ayşe'nin lise buluşması var! Önce hazırlanıyor: <b>yıkanıyor, giyiniyor, taranıyor</b>. Sonra eski arkadaşlarıyla <b>buluşuyor, kucaklaşıyor</b>, hatta on beş yıldır küs olduğu Burcu'yla <b>barışıyor</b>. Bu derste iki önemli fiil yapısını öğreneceğiz: <b>işteş</b> (birbirini, birlikte) ve <b>dönüşlü</b> (kendini).",
        blocks: [
          {
            type: "scene",
            left: "marie",
            right: "ayse",
            leftText: "Hâlâ hazırlanıyor musun?",
            rightText: "Giyiniyorum!",
            caption: "Ayşe lise buluşmasına hazırlanıyor, Marie ona yardım ediyor.",
            setting: "home"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Arkadaşlık, kavga ve barış. Kelimelerdeki <b>-ş</b> ve <b>-n / -l</b> eklerine dikkat et!",
            items: [
              { tr: "küsmek", kind: "fiil", en: "to stop speaking to someone, fall out (+ -a)", ex: "Lisede bir kavga yüzünden Burcu'ya küstüm.", exEn: "In high school I stopped speaking to Burcu because of a fight." },
              { tr: "barışmak", kind: "fiil", en: "to make up, make peace", ex: "On beş yıl sonra sonunda barıştık.", exEn: "After fifteen years we finally made up." },
              { tr: "kavga etmek", kind: "fiil", en: "to quarrel, fight", ex: "Çocukken kardeşimle her gün kavga ederdik.", exEn: "As children my brother and I used to fight every day." },
              { tr: "kucaklaşmak", kind: "fiil", en: "to hug each other", ex: "Eski arkadaşlar kapıda kucaklaştı.", exEn: "The old friends hugged each other at the door." },
              { tr: "sarılmak", kind: "fiil", en: "to hug, embrace (+ -a)", ex: "Annem beni görünce bana sıkıca sarıldı.", exEn: "When my mother saw me, she hugged me tightly." },
              { tr: "dertleşmek", kind: "fiil", en: "to pour one's hearts out to each other", ex: "Burcu'yla sabaha kadar dertleştik.", exEn: "Burcu and I poured our hearts out to each other until morning." },
              { tr: "şakalaşmak", kind: "fiil", en: "to joke around with each other", ex: "Eskiden sürekli kavga ederdik, şimdi şakalaşıyoruz.", exEn: "We used to fight all the time; now we joke around." },
              { tr: "haberleşmek", kind: "fiil", en: "to keep in touch", ex: "Bundan sonra her hafta haberleşeceğiz.", exEn: "From now on we'll keep in touch every week." },
              { tr: "övünmek", kind: "fiil", en: "to boast, brag (+ ile)", ex: "Selin bütün gece yeni arabasıyla övündü.", exEn: "Selin bragged about her new car all night." },
              { tr: "kendini beğenmiş", kind: "sıfat", en: "conceited, full of oneself", ex: "Sürekli kendini öven insanlar bana kendini beğenmiş geliyor.", exEn: "People who constantly praise themselves seem conceited to me." },
              { tr: "toparlanmak", kind: "fiil", en: "to pull oneself together, recover", ex: "Dün gece çok geç yattım, biraz toparlanmam lazım.", exEn: "I went to bed very late last night; I need to pull myself together a bit." },
              { tr: "yaşıt", kind: "isim", en: "person of the same age (yaşıt olmak = to be the same age)", ex: "Burcu'yla yaşıtız; aynı yıl doğduk.", exEn: "Burcu and I are the same age; we were born in the same year." }
            ]
          },
          {
            type: "note",
            title: "Bunu zaten biliyorsun!",
            text: "A1'in ilk derslerinden beri “<b>Görüşürüz!</b>” diyorsun. İçinde bir <b>-ş</b> var: gör + <b>üş</b> = birbirimizi görmek.<br><b>tanışmak, buluşmak, anlaşmak</b> da aynı yapıda. Bu fiillere <b>işteş fiil</b> denir."
          },
          {
            type: "table",
            title: "1. İşteş fiiller: -ış / -iş / -uş / -üş",
            intro: "İki ya da daha çok kişi bir işi <b>birbirine</b> yapar. Kök ünlüyle bitiyorsa sadece <b>-ş</b>.",
            wrap: true,
            head: ["Fiil → İşteş", "Örnek"],
            rows: [
              ["görmek → gör<b>üş</b>mek", "On yıldır görüşmüyoruz."],
              ["bakmak → bak<b>ış</b>mak", "Bir an bakıştık."],
              ["yazmak → yaz<b>ış</b>mak", "Her gün yazışıyoruz."],
              ["anlamak → anla<b>ş</b>mak", "Çok iyi anlaşıyoruz."],
              ["kucaklamak →<br>kucakla<b>ş</b>mak", "Kapıda kucaklaştık."],
              ["İsimden (-<b>laş</b> / -<b>leş</b>):<br>dert<b>leş</b>mek, şaka<b>laş</b>mak, haber<b>leş</b>mek", "Sabaha kadar dertleştik."]
            ]
          },
          {
            type: "table",
            title: "birbiri: each other",
            intro: "İşteş fiillerle sık sık <b>birbiri</b> kullanırız. Kişiye ve hâl ekine göre değişir.",
            wrap: true,
            head: ["Kişi", "Örnek"],
            rows: [
              ["biz", "<b>Birbirimizi</b> çok özledik. · <b>Birbirimize</b> sarıldık."],
              ["siz", "<b>Birbirinizi</b> nereden tanıyorsunuz?"],
              ["onlar", "<b>Birbirleriyle</b> hiç konuşmuyorlar."]
            ]
          },
          {
            type: "note",
            title: "İşteşin ikinci anlamı: hep birlikte",
            text: "Bazen <b>-ış</b> “birbirine” değil, “hep birlikte, aynı anda” demektir:<br>Çocuklar <b>gülüştü</b>. (laughed together) · Herkes <b>koşuştu</b>. (everyone ran around) · Seyirciler <b>bağrıştı</b>. (shouted all at once)<br>Dikkat: <b>-la</b> ile kullan: Burcu'<b>yla</b> barıştım. (= Burcu ve ben barıştık.)"
          },
          {
            type: "table",
            title: "2. Dönüşlü fiiller: -ın / -n (bazen -l)",
            intro: "Kişi işi <b>kendine</b> yapar.",
            wrap: true,
            head: ["Fiil → Dönüşlü", "Örnek"],
            rows: [
              ["yıkamak → yıka<b>n</b>mak", "Duşta yıkandım."],
              ["giymek → giy<b>in</b>mek", "Hadi, çabuk giyin!"],
              ["taramak → tara<b>n</b>mak", "Aynanın önünde tarandı."],
              ["hazırlamak →<br>hazırla<b>n</b>mak", "Buluşmaya hazırlanıyorum."],
              ["övmek → öv<b>ün</b>mek", "Hep arabasıyla övünüyor."],
              ["sarmak → sar<b>ıl</b>mak", "Bana sıkıca sarıldı."]
            ]
          },
          {
            type: "note",
            title: "Dikkat: Dönüşlü mü, edilgen mi?",
            text: "6. dersteki edilgen ekleri de <b>-ın / -n / -ıl</b>! Aynı fiil iki anlama gelebilir:<br>Ayşe duşta <b>yıkandı</b>. (dönüşlü: She washed herself.)<br>Arabalar dün <b>yıkandı</b>. (edilgen: The cars were washed.)<br>Cümleye bak: Özne işi kendine mi yapıyor, yoksa iş birine mi yapılıyor?"
          },
          {
            type: "table",
            title: "kendi: myself, yourself…",
            intro: "Dönüşlü fiil olmayan fiillerle <b>kendi</b> kullanırız.",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Aynada <b>kendimi</b> gördüm.", "I saw myself in the mirror."],
              ["<b>Kendine</b> iyi bak!", "Take care of yourself!"],
              ["Bu pastayı <b>kendim</b> yaptım.", "I made this cake myself."],
              ["<b>Kendi kendine</b> konuşuyor.", "He's talking to himself."],
              ["Herkes <b>kendi</b> bardağını getirsin.", "Everyone should bring their own glass."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog 1: Hazırlık",
            left: "marie",
            lines: [
              { who: "ayse", tr: "Marie, yardım et! Bir saat sonra lise buluşmamız var ve ben hâlâ hazır değilim!", en: "Marie, help! My high-school reunion is in an hour and I'm still not ready!" },
              { who: "marie", tr: "Sakin ol. Duş aldın mı?", en: "Calm down. Have you had a shower?" },
              { who: "ayse", tr: "Yıkandım bile! Şimdi giyiniyorum ama hangi elbiseyi giyeceğime karar veremiyorum.", en: "I've already washed! Now I'm getting dressed, but I can't decide which dress to wear." },
              { who: "marie", tr: "Mavi elbise çok güzel. Hadi giyin, sonra seni ben tararım. Otur şuraya.", en: "The blue dress is lovely. Go on, get dressed, and then I'll do your hair. Sit there." },
              { who: "ayse", tr: "Tamam… Vay! Aynada kendime inanamıyorum. Sanki on yaş gençleşmişim gibi!", en: "OK… Wow! I can't believe myself in the mirror. It's as if I'd got ten years younger!" },
              { who: "marie", tr: "Çok güzel olmuşsun. Ama kendini beğenmiş olma! Hadi, geç kalacaksın. Kendine iyi bak!", en: "You look lovely. But don't get full of yourself! Go on, you'll be late. Take care of yourself!" }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog 2: Ertesi sabah",
            left: "marie",
            lines: [
              { who: "marie", tr: "Günaydın! Eee, anlat! Buluşma nasıldı?", en: "Good morning! Well, tell me! How was the reunion?" },
              { who: "ayse", tr: "Harikaydı! Otuz kişi geldi. Kapıda herkes birbiriyle kucaklaştı. Bazılarıyla on beş yıldır görüşmüyorduk!", en: "It was great! Thirty people came. At the door everyone hugged each other. Some of us hadn't seen each other for fifteen years!" },
              { who: "marie", tr: "Herkesi tanıdın mı?", en: "Did you recognise everyone?" },
              { who: "ayse", tr: "Çoğunu tanıdım ama bazıları çok değişmiş. Sınıfın en yaramaz çocuğu Kaan şimdi doktor! Lisede hiç anlaşamazdık, sürekli kavga ederdik. Dün gece ise saatlerce şakalaştık.", en: "I recognised most of them, but some had changed a lot. Kaan, the naughtiest boy in the class, is a doctor now! In high school we never got on; we used to fight all the time. But last night we joked around for hours." },
              { who: "marie", tr: "Ya Burcu? Hani küs olduğun arkadaşın?", en: "And Burcu? You know, the friend you'd fallen out with?" },
              { who: "ayse", tr: "Ah, Burcu! Biz yaşıtız, ilkokuldan beri arkadaştık. Lisenin son yılında bir çocuk yüzünden kavga ettik ve küstük. On beş yıl hiç konuşmadık.", en: "Ah, Burcu! We're the same age; we'd been friends since primary school. In our last year of high school we had a fight over a boy and stopped speaking. For fifteen years we didn't talk at all." },
              { who: "marie", tr: "On beş yıl mı?! Peki dün ne oldu?", en: "Fifteen years?! So what happened yesterday?" },
              { who: "ayse", tr: "Önce uzaktan bakıştık. Sonra o yanıma geldi ve “Hâlâ bana küs müsün?” dedi. İkimiz de gülmeye başladık ve barıştık. Birbirimize sarıldık, biraz da ağladık.", en: "First we looked at each other from a distance. Then she came over to me and said, “Are you still not speaking to me?” We both started laughing and made up. We hugged each other and cried a little too." },
              { who: "marie", tr: "Ne kadar duygusal! Peki o çocuk kimdi?", en: "How emotional! So who was the boy?" },
              { who: "ayse", tr: "İşte en komik kısmı: İkimiz de çocuğun adını hatırlamıyoruz!", en: "That's the funniest part: neither of us remembers the boy's name!" },
              { who: "marie", tr: "Ha ha! Başka neler oldu?", en: "Ha ha! What else happened?" },
              { who: "ayse", tr: "Bir de Selin vardı. Bütün gece arabasıyla, eviyle, tatilleriyle övündü. Çok kendini beğenmiş biri olmuş!", en: "And there was Selin. All night she bragged about her car, her house, her holidays. She's become really full of herself!" },
              { who: "marie", tr: "Her buluşmada böyle biri vardır.", en: "There's always someone like that at every reunion." },
              { who: "ayse", tr: "Ama gecenin en güzel kısmı Burcu'yla dertleşmekti. Sabaha kadar konuştuk. Artık her hafta haberleşeceğiz.", en: "But the best part of the night was pouring our hearts out with Burcu. We talked until morning. From now on we'll keep in touch every week." },
              { who: "marie", tr: "Ne güzel! Eski bir arkadaşla barışmak gibisi yok.", en: "How lovely! There's nothing like making up with an old friend." },
              { who: "ayse", tr: "Haklısın. Ama şimdi çok uykum var. Önce bir kahve içip toparlanmam lazım!", en: "You're right. But I'm very sleepy now. First I need to have a coffee and pull myself together!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Kırk yıl mektuplaştılar, sonunda buluştular",
            intro: "Bir gazetede iki mektup arkadaşının hikâyesi. İşteş ve dönüşlü fiilleri bul!",
            paragraphs: [
              { tr: "1984 yılında Ankaralı Gülsen ve Almanyalı Hannelore on iki yaşındaydı. Öğretmenleri bir okul projesi için öğrencilere yurt dışından mektup arkadaşları buldu. Gülsen ve Hannelore böyle tanıştı. İlk mektuplarını İngilizce yazdılar ama ikisinin de İngilizcesi çok kötüydü. Yine de birbirlerini anladılar.", en: "In 1984 Gülsen from Ankara and Hannelore from Germany were twelve years old. For a school project, their teachers found pen friends abroad for the students. That's how Gülsen and Hannelore met. They wrote their first letters in English, but both of their English was very bad. Even so, they understood each other." },
              { tr: "Kırk yıl boyunca hiç ara vermeden mektuplaştılar. Birbirlerine okulu, aileyi, ilk aşklarını anlattılar. Evlendiklerinde birbirlerine düğün fotoğrafları gönderdiler. Zor günlerde mektuplarla dertleştiler. Hannelore zamanla Türkçe, Gülsen de Almanca öğrendi.", en: "For forty years they wrote to each other without a break. They told each other about school, family and their first loves. When they got married, they sent each other wedding photos. On hard days they poured their hearts out in letters. Over time Hannelore learned Turkish and Gülsen learned German." },
              { tr: "Bir kere, yirmili yaşlarında, küçük bir şey yüzünden küstüler. Bir yıl hiç yazışmadılar. Sonra Gülsen bir kart gönderdi. Kartta sadece bir cümle vardı: “Seni çok özledim.” O gün barıştılar ve bir daha hiç kavga etmediler.", en: "Once, in their twenties, they fell out over something small. For a year they didn't write to each other at all. Then Gülsen sent a card. It said only one sentence: “I've missed you so much.” That day they made up and they never quarrelled again." },
              { tr: "İnternet çıkınca e-postayla haberleşmeye başladılar ama ikisi de mektupları daha çok seviyordu. Yine de kırk yıl boyunca hiç buluşmadılar. Para, iş, çocuklar… Her yıl “Gelecek yıl mutlaka görüşeceğiz!” diye söz verdiler.", en: "When the internet arrived, they started keeping in touch by email, but they both still preferred letters. Yet in forty years they never met. Money, work, children… Every year they promised, “Next year we'll definitely see each other!”" },
              { tr: "Sonunda geçen yaz Hannelore İstanbul'a geldi. Havalimanında birbirlerini görür görmez koşup kucaklaştılar. İkisi de ağlıyordu, etraftaki insanlar da duygulandı. Gülsen gülerek anlatıyor: “Saatlerce konuştuk ama hiç yabancı gibi değildik. Sanki her gün görüşüyormuşuz gibi!”", en: "Finally, last summer, Hannelore came to İstanbul. As soon as they saw each other at the airport, they ran and hugged. They were both crying, and the people around them were moved too. Gülsen laughs as she tells it: “We talked for hours, but we weren't like strangers at all. It was as if we saw each other every day!”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Gülsen ve Hannelore nasıl tanıştı?", options: ["Bir okul projesiyle", "Tatilde", "İnternette"], answer: "Bir okul projesiyle" },
              { q: "İlk mektuplarını hangi dilde yazdılar?", options: ["İngilizce", "Türkçe", "Almanca"], answer: "İngilizce" },
              { q: "Küs oldukları yıldan sonra nasıl barıştılar?", options: ["Gülsen bir kart gönderdi.", "Telefonda konuştular.", "Buluştular."], answer: "Gülsen bir kart gönderdi." },
              { q: "Kırk yıl boyunca kaç kez buluştular?", options: ["Hiç", "Bir kez", "Her yıl"], answer: "Hiç" },
              { q: "Havalimanında ne oldu?", options: ["Birbirlerini görür görmez kucaklaştılar.", "Birbirlerini tanımadılar.", "Kavga ettiler."], answer: "Birbirlerini görür görmez kucaklaştılar." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Doğru ek",
            intro: "İşteş mi (<b>-ış</b>), dönüşlü mü (<b>-ın / -n / -ıl</b>)?",
            items: [
              { word: "gör", after: "Ayşe'yle on yıldır … .", options: ["-üşmüyoruz", "-ünmüyoruz", "-ülmüyoruz"], answer: "-üşmüyoruz" },
              { word: "bak", after: "İkisi bir an … ve güldüler.", options: ["-ıştı", "-ındı", "-ıldı"], answer: "-ıştı" },
              { word: "yıka", after: "Duş aldım, … ve giyindim.", options: ["-ndım", "-ştım", "-ttım"], answer: "-ndım" },
              { word: "giy", after: "Hadi, çabuk … ! Geç kalıyoruz.", options: ["-in", "-iş", "-il"], answer: "-in" },
              { word: "sar", after: "Birbirimize sıkıca … .", options: ["-ıldık", "-ıştık", "-ındık"], answer: "-ıldık" },
              { word: "kucakla", after: "Havalimanında iki arkadaş … .", options: ["-ştı", "-ndı", "-ttı"], answer: "-ştı" },
              { word: "öv", after: "Selin bütün gece arabasıyla … .", options: ["-ündü", "-üştü", "-üldü"], answer: "-ündü" },
              { word: "dert", after: "Burcu'yla sabaha kadar … .", options: ["-leştik", "-lendik", "-ledik"], answer: "-leştik" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: İşteş mi, dönüşlü mü, edilgen mi?",
            items: [
              { q: "Eski arkadaşlar kapıda kucaklaştı.", options: ["işteş", "dönüşlü", "edilgen"], answer: "işteş" },
              { q: "Ayşe aynanın önünde tarandı.", options: ["işteş", "dönüşlü", "edilgen"], answer: "dönüşlü" },
              { q: "Burcu'yla on beş yıl sonra barıştık.", options: ["işteş", "dönüşlü", "edilgen"], answer: "işteş" },
              { q: "Bu köprü 1973'te yapıldı.", options: ["işteş", "dönüşlü", "edilgen"], answer: "edilgen" },
              { q: "Selin hep övünüyor.", options: ["işteş", "dönüşlü", "edilgen"], answer: "dönüşlü" },
              { q: "Tom ve Marie her gün yazışıyor.", options: ["işteş", "dönüşlü", "edilgen"], answer: "işteş" },
              { q: "Arabalar dün yıkandı.", options: ["işteş", "dönüşlü", "edilgen"], answer: "edilgen" },
              { q: "Sabah yıkanıp giyindim.", options: ["işteş", "dönüşlü", "edilgen"], answer: "dönüşlü" },
              { q: "Komşular sokakta selamlaştı.", options: ["işteş", "dönüşlü", "edilgen"], answer: "işteş" },
              { q: "Çocuklar soyunup denize girdi.", options: ["işteş", "dönüşlü", "edilgen"], answer: "dönüşlü" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: birbiri mi, kendi mi?",
            items: [
              { q: "Tom ve Marie ___ çok seviyor.", options: ["birbirlerini", "kendilerini", "birbirine"], answer: "birbirlerini" },
              { q: "Biz ___ her gün mesaj yazıyoruz.", options: ["birbirimize", "kendimize", "birbirimizi"], answer: "birbirimize" },
              { q: "Aynada ___ gördüm.", options: ["kendimi", "kendime", "birbirimi"], answer: "kendimi" },
              { q: "___ iyi bak!", options: ["Kendine", "Kendini", "Birbirine"], answer: "Kendine" },
              { q: "Yaşlı adam sokakta kendi ___ konuşuyordu.", options: ["kendine", "kendini", "birbirine"], answer: "kendine" },
              { q: "Siz ___ nereden tanıyorsunuz?", options: ["birbirinizi", "kendinizi", "birbirinize"], answer: "birbirinizi" },
              { q: "Bu pastayı ___ yaptım, kimse yardım etmedi.", options: ["kendim", "kendimi", "birbirimiz"], answer: "kendim" },
              { q: "İki kardeş ___ hiç benzemiyor.", options: ["birbirine", "birbirini", "kendine"], answer: "birbirine" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 4: Kelimeler",
            items: [
              { q: "Bir kavgadan sonra biriyle konuşmamak: ___", options: ["küsmek", "barışmak", "şakalaşmak"], answer: "küsmek" },
              { q: "Küs iki kişinin yeniden arkadaş olması: ___", options: ["barışmak", "küsmek", "övünmek"], answer: "barışmak" },
              { q: "Bağırarak tartışmak ya da dövüşmek: ___", options: ["kavga etmek", "dertleşmek", "haberleşmek"], answer: "kavga etmek" },
              { q: "İki kişinin birbirine kollarını açıp sarılması: ___", options: ["kucaklaşmak", "selamlaşmak", "bakışmak"], answer: "kucaklaşmak" },
              { q: "Kollarınla birini sıkıca tutmak: ___", options: ["sarılmak", "toparlanmak", "övünmek"], answer: "sarılmak" },
              { q: "Sorunlarını ve üzüntülerini birbirine anlatmak: ___", options: ["dertleşmek", "şakalaşmak", "övünmek"], answer: "dertleşmek" },
              { q: "Birbirine komik şeyler söyleyip gülmek: ___", options: ["şakalaşmak", "dertleşmek", "küsmek"], answer: "şakalaşmak" },
              { q: "Birbirinden haber almak, iletişimi kesmemek: ___", options: ["haberleşmek", "barışmak", "kavga etmek"], answer: "haberleşmek" },
              { q: "Kendi başarılarını, eşyalarını herkese anlatmak: ___", options: ["övünmek", "toparlanmak", "sarılmak"], answer: "övünmek" },
              { q: "Kendini herkesten daha iyi sanan: ___", options: ["kendini beğenmiş", "anlayışlı", "mahcup"], answer: "kendini beğenmiş" },
              { q: "Yorgunluktan ya da hastalıktan sonra kendine gelmek: ___", options: ["toparlanmak", "sarılmak", "küsmek"], answer: "toparlanmak" },
              { q: "Seninle aynı yaşta olan kişi: ___", options: ["yaşıt", "ergen", "davetli"], answer: "yaşıt" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Eski dostlar",
            intro: "Cevaplarında işteş fiiller, dönüşlü fiiller, <b>birbiri</b> ve <b>kendi</b> kullan.",
            items: [
              { q: "En eski arkadaşın kim? Nasıl tanıştınız?", sample: "En eski arkadaşım Elena. İlkokulda tanıştık, o zamandan beri hiç ayrılmadık.", en: "Who's your oldest friend? How did you meet?" },
              { q: "Onunla ne sıklıkla görüşüyorsunuz? Nasıl haberleşiyorsunuz?", sample: "Farklı şehirlerde yaşıyoruz ama her gün mesajlaşıyoruz ve ayda bir görüşüyoruz.", en: "How often do you see each other? How do you keep in touch?" },
              { q: "Hiç bir arkadaşına küstün mü? Barıştınız mı?", sample: "Evet, üniversitede bir arkadaşıma küstüm. Bir yıl sonra bir düğünde karşılaştık ve barıştık.", en: "Have you ever fallen out with a friend? Did you make up?" },
              { q: "Çocukken kardeşinle ya da arkadaşlarınla neden kavga ederdin?", sample: "Kardeşimle hep televizyon yüzünden kavga ederdik!", en: "What did you use to fight about with your sibling or friends as a child?" },
              { q: "Sabah evden çıkmadan önce nasıl hazırlanıyorsun?", sample: "Önce yıkanıyorum, sonra giyiniyorum ve taranıyorum. Kahvaltıyı genellikle yolda yapıyorum.", en: "How do you get ready in the morning before leaving home?" },
              { q: "Türkiye'de insanlar nasıl selamlaşıyor? Senin ülkende nasıl?", sample: "Türkiye'de yakın arkadaşlar yanaktan öpüşüyor. Benim ülkemde genellikle el sıkışıyoruz.", en: "How do people greet each other in Türkiye? How about in your country?" },
              { q: "Kiminle en çok dertleşirsin?", sample: "En çok annemle dertleşirim. O beni her zaman anlıyor.", en: "Who do you pour your heart out to most?" },
              { q: "Kendini beğenmiş birini tanıyor musun? Neyle övünüyor?", sample: "Bir iş arkadaşım sürekli maaşıyla ve arabasıyla övünüyor. Çok sıkıcı!", en: "Do you know someone conceited? What do they boast about?" },
              { q: "Hiç kendi kendine konuşur musun?", sample: "Evet! Türkçe çalışırken kendi kendime konuşuyorum, telaffuzum için iyi oluyor.", en: "Do you ever talk to yourself?" },
              { q: "Rol oyunu: Yirmi yıl sonra eski bir sınıf arkadaşınla karşılaşıyorsun. Selamlaşın ve konuşun!", sample: "– Aaa, Burak! Sen misin? Yirmi yıldır görüşmüyoruz! – Ayşe! Gel, kucaklaşalım! Hiç değişmemişsin!", en: "Role play: you meet an old classmate after twenty years. Greet each other and talk!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "İşteş ve dönüşlü fiiller, <b>birbirimizi</b> ve <b>kendime</b> gibi kelimeler kullan.",
            items: [
              {
                task: "1. Eski bir arkadaşınla buluşmanı anlat (gerçek ya da hayal). Nasıl tanışmıştınız? Buluşunca ne yaptınız?",
                en: "Describe meeting up with an old friend (real or imaginary). How had you met? What did you do when you met?",
                words: ["buluşmak", "kucaklaşmak", "birbirimizi", "dertleşmek", "haberleşmek"],
                min: 80,
                sample: "Geçen ay en eski arkadaşım Deniz'le on yıl sonra buluştuk. Biz ilkokulda tanışmıştık ve yaşıtız. Lisede çok iyi anlaşırdık ama üniversite için farklı şehirlere gittik ve zamanla haberleşmeyi bıraktık. Bir gün Deniz bana sosyal medyadan yazdı. Hemen bir kafede buluşmaya karar verdik. Birbirimizi görür görmez kucaklaştık. Deniz hiç değişmemişti! Saatlerce dertleştik, eski öğretmenlerimizi hatırlayıp şakalaştık. Deniz bana işini, ailesini ve yeni evini anlattı; ben de ona Türkçe derslerimi anlattım. Kafeden çıkarken birbirimize sıkıca sarıldık ve söz verdik: Artık her hafta haberleşeceğiz, her ay da mutlaka görüşeceğiz."
              },
              {
                task: "2. Önemli bir güne nasıl hazırlandığını anlat (bir düğün, iş görüşmesi, sınav…).",
                en: "Describe how you got ready for an important day (a wedding, a job interview, an exam…).",
                words: ["hazırlanmak", "yıkanmak", "giyinmek", "taranmak", "kendime"],
                min: 60,
                sample: "Geçen yıl en yakın arkadaşımın düğünü vardı. Bütün hafta o güne hazırlandım. Düğün sabahı erken kalktım, uzun bir duş alıp yıkandım. Sonra kuaföre gittim, orada tarandım. Eve dönünce yeni elbisemi giyindim ve aynada kendime baktım. Kendimi çok güzel buldum! Biraz da makyaj yaptım ve evden çıktım. Düğünde arkadaşım beni görür görmez koşup bana sarıldı. Birbirimize sarılıp biraz ağladık. Çok duygusal ama çok güzel bir gündü."
              }
            ]
          }
        ]
      },
      /* ---------------- 18. Ders: Haber kipi -ıyormuş, -acakmış, -ırmış ---------------- */
      {
        title: "Tom İngiltere'ye Dönüyormuş!",
        summary: "Duyulan bilgi: -ıyormuş, -acakmış, -ırmış, -abilirmiş, -malıymış · Haber dili: -dığı söyleniyor, iddiaya göre, sözde · Kulaktan kulağa bir söylenti",
        intro: "Apartmanda yeni bir söylenti var: <b>Tom İngiltere'ye dönüyormuş, orada nişanlanmış bile!</b> Ama bu doğru mu? A2'de <b>-mış</b> ile başkasından duyduğumuz şeyleri anlatmayı öğrendik. Bu derste bu eki bütün zamanlarla kullanacağız: <b>dönüyormuş, dönecekmiş, dönermiş, dönebilirmiş</b>. Bir de gazetelerin ve haber sitelerinin dilini öğreneceğiz.",
        blocks: [
          {
            type: "scene",
            left: "riza",
            right: "ayse",
            leftText: "Tom taşınıyormuş!",
            rightText: "Kim söylemiş?",
            caption: "Yönetici Rıza Bey, Ayşe'ye apartmanın son söylentisini anlatıyor.",
            setting: "apartment"
          },
          {
            type: "vocab",
            title: "Bu dersin 12 yeni kelimesi",
            intro: "Söylentiler, haberler ve gerçekler.",
            items: [
              { tr: "yaymak", kind: "fiil", en: "to spread (a rumour, news)", ex: "Bu söylentiyi kim yaydı?", exEn: "Who spread this rumour?" },
              { tr: "kulaktan kulağa", kind: "deyim", en: "by word of mouth, from ear to ear", ex: "Haber kulaktan kulağa bütün mahalleye yayıldı.", exEn: "The news spread by word of mouth through the whole neighbourhood." },
              { tr: "uydurmak", kind: "fiil", en: "to make up, invent (a story)", ex: "Bu hikâyeyi sen uydurdun, değil mi?", exEn: "You made this story up, didn't you?" },
              { tr: "ağzı gevşek", kind: "sıfat", en: "blabbermouth, can't keep a secret", ex: "Ona sır verme, çok ağzı gevşektir.", exEn: "Don't tell him secrets, he's a real blabbermouth." },
              { tr: "meraklı", kind: "sıfat", en: "curious, nosy", ex: "Komşumuz çok meraklı; her şeyi bilmek istiyor.", exEn: "Our neighbour is very nosy; she wants to know everything." },
              { tr: "nişanlanmak", kind: "fiil", en: "to get engaged", ex: "Ablam geçen ay nişanlandı, düğün yazın olacak.", exEn: "My sister got engaged last month; the wedding will be in the summer." },
              { tr: "kaynak", kind: "isim", en: "source (of information)", ex: "Bu haberin kaynağı ne? Kimden duydun?", exEn: "What's the source of this news? Who did you hear it from?" },
              { tr: "güvenilir", kind: "sıfat", en: "reliable, trustworthy", ex: "Haberleri sadece güvenilir sitelerden okuyorum.", exEn: "I only read news on reliable websites." },
              { tr: "doğrulamak", kind: "fiil", en: "to confirm, verify", ex: "Paylaşmadan önce haberi doğrula!", exEn: "Verify the news before you share it!" },
              { tr: "yalanlamak", kind: "fiil", en: "to deny (officially)", ex: "Ünlü şarkıcı, boşanma haberlerini yalanladı.", exEn: "The famous singer denied the divorce reports." },
              { tr: "açıklama yapmak", kind: "fiil", en: "to make a statement", ex: "Belediye bu konuda henüz açıklama yapmadı.", exEn: "The municipality hasn't made a statement on this yet." },
              { tr: "sözde", kind: "zarf", en: "supposedly, so-called (shows doubt)", ex: "Sözde bu çay her hastalığa iyi geliyormuş. Ben inanmıyorum.", exEn: "Supposedly this tea is good for every illness. I don't believe it." }
            ]
          },
          {
            type: "note",
            title: "Hatırlayalım: -mış (A2, 13. ders)",
            text: "Ayşe hasta<b>ydı</b>. → Onu gördüm, biliyorum.<br>Ayşe hasta<b>ymış</b>. → Başkasından duydum.<br>Şimdi <b>-mış</b>'ı bütün zamanların sonuna ekleyeceğiz. Böylece “Biri söyledi, ben görmedim” anlamı her zamana gelir."
          },
          {
            type: "table",
            title: "1. Her zamanla -mış",
            intro: "Zaman ekinden sonra <b>-mış / -miş / -muş / -müş</b> gelir.",
            wrap: true,
            head: ["Zaman → Duyulan", "Örnek"],
            rows: [
              ["geliyor → geliyor<b>muş</b>", "Tom taşınıyor<b>muş</b>. (şimdiki)"],
              ["gelecek → gelecek<b>miş</b>", "Yarın kar yağacak<b>mış</b>. (gelecek)"],
              ["gelir → gelir<b>miş</b>", "Rıza Bey her sabah beşte kalkar<b>mış</b>. (geniş)"],
              ["gelmez → gelmez<b>miş</b>", "Kediler suyu sevmez<b>miş</b>."],
              ["geldi → gel<b>miş</b>", "Tom nişanlan<b>mış</b>. (geçmiş)"],
              ["gelebilir →<br>gelebilir<b>miş</b>", "Hafta sonu yağmur yağabilir<b>miş</b>."],
              ["gelmeli → gelmeli<b>ymiş</b>", "Doktora göre daha çok uyumalı<b>ymışım</b>."],
              ["evde → evde<b>ymiş</b>", "Tom bütün gün evde<b>ymiş</b>."],
              ["var / yok / değil →<br>var<b>mış</b> / yok<b>muş</b> / değil<b>miş</b>", "Bu haber doğru değil<b>miş</b>!"]
            ]
          },
          {
            type: "table",
            title: "Kişi ekleri: -mış'tan sonra",
            intro: "Kişi eki <b>-mış</b>'tan sonra gelir. Sadece <b>onlar</b>'da <b>-lar</b> genellikle önce gelir.",
            wrap: true,
            head: ["Kişi", "Örnek"],
            rows: [
              ["ben", "İngiltere'ye dönüyor<b>muşum</b>!"],
              ["sen", "Nişanlan<b>mışsın</b>, öyle mi?"],
              ["o", "Yeni bir eve taşınıyor<b>muş</b>."],
              ["biz", "Yarın erken başlayacak<b>mışız</b>."],
              ["siz", "Çok iyi dans eder<b>mişsiniz</b>!"],
              ["onlar", "Yazın evleniyor<b>larmış</b>."]
            ]
          },
          {
            type: "note",
            title: "Kendin hakkında -mış: Şaşırma!",
            text: "Bir söylentiyi <b>kendin hakkında</b> duyduğunda <b>-mışım</b> dersin. Bu, “Ben de şimdi duyuyorum!” demektir, genellikle şaşırarak ya da gülerek:<br><b>Ben İngiltere'ye dönüyormuşum? Nişanlanmışım? Haberim yok!</b><br>(So I'm going back to England, am I? I'm engaged? That's news to me!)"
          },
          {
            type: "table",
            title: "Soru: miymiş?",
            intro: "Soru eki <b>mi</b> ortaya gelir: <b>-iyor mu + -ymuş</b>. Soru kelimeleriyle daha kolay: <b>Ne diyormuş? Kim söylemiş?</b>",
            wrap: true,
            head: ["Türkçe", "İngilizce"],
            rows: [
              ["Tom gerçekten gidiyor <b>muymuş</b>?", "Is Tom really leaving (did they say)?"],
              ["Düğün yazın <b>mıymış</b>?", "Is the wedding in summer (did you hear)?"],
              ["Kim söyle<b>miş</b>?", "Who said so?"],
              ["Ne zaman taşınıyor<b>muş</b>?", "When is he moving (supposedly)?"],
              ["Ne di<b>yormuş</b>?", "What is he saying?"]
            ]
          },
          {
            type: "note",
            title: "Dikkat: -ıyormuş mu, -ıyormuş gibi mi?",
            text: "16. derste <b>-ıyormuş gibi</b> öğrendik. <b>gibi</b> anlamı tamamen değiştirir:<br>Tom üşü<b>yormuş</b>. → Biri söyledi: Tom üşüyor. (gerçek)<br>Tom üşü<b>yormuş gibi</b> yürüdü. → Aslında üşümüyor, rol yapıyor. (as if)<br>Bir de <b>-ıyordu</b> ile karşılaştır: Tom taşını<b>yordu</b>. (Gördüm, biliyorum.) · Tom taşını<b>yormuş</b>. (Duydum.)"
          },
          {
            type: "table",
            title: "2. Günlük konuşmada: diye duydum, diyorlar",
            intro: "Duyduğumuz bir şeyi anlatmanın başka yolları da var.",
            wrap: true,
            head: ["Kalıp", "Örnek"],
            rows: [
              ["… diye duydum", "Tom taşınıyor <b>diye duydum</b>."],
              ["… diyorlar / derler", "Bu kafenin kahvesi çok güzel<b>miş</b>, <b>diyorlar</b>."],
              ["-a göre", "Rıza Bey'<b>e göre</b> Tom nişanlanmış."],
              ["sözde", "<b>Sözde</b> Tom İngiltere'ye dönüyormuş. (Ben inanmıyorum.)"],
              ["-dığını duydum (15. ders)", "Tom'un taşındığını duydum."]
            ]
          },
          {
            type: "table",
            title: "3. Haber dili: gazeteler nasıl yazar?",
            intro: "Gazeteler ve haber siteleri, kesin olmayan bilgiler için <b>-mış</b> ve <b>edilgen</b> kalıplar kullanır (6. ve 15. dersler).",
            wrap: true,
            head: ["Kalıp", "Örnek"],
            rows: [
              ["iddiaya göre", "<b>İddiaya göre</b> ünlü oyuncu nişanlanmış."],
              ["-dığı söyleniyor", "Şarkıcının yeni bir albüm hazırla<b>dığı söyleniyor</b>."],
              ["-dığı iddia ediliyor", "Fotoğrafın sahte ol<b>duğu iddia ediliyor</b>."],
              ["-dığı öğrenildi", "Yangının bir sigaradan çık<b>tığı öğrenildi</b>."],
              ["-acağı açıklandı", "Köprünün yazın açıl<b>acağı açıklandı</b>."],
              ["… haberi yalanladı", "Bakanlık bu <b>haberi yalanladı</b>."]
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog 1: Apartmanın girişinde",
            left: "riza",
            lines: [
              { who: "riza", tr: "Ayşe Hanım, günaydın! Duydunuz mu? Büyük haber var!", en: "Good morning, Ayşe Hanım! Have you heard? There's big news!" },
              { who: "ayse", tr: "Günaydın Rıza Bey. Hayırdır, ne oldu?", en: "Good morning, Rıza Bey. What's up, what happened?" },
              { who: "riza", tr: "Sizin arkadaşınız Tom var ya, İngiliz olan… Türkiye'den gidiyormuş! İngiltere'ye dönüyormuş!", en: "You know your friend Tom, the English one… He's leaving Türkiye, apparently! He's going back to England!" },
              { who: "ayse", tr: "Ne? Olamaz! Bana hiçbir şey söylemedi. Kim söylemiş?", en: "What? It can't be! He didn't tell me anything. Who said so?" },
              { who: "riza", tr: "Bakkal Hüseyin söyledi. O da Tom'un iş arkadaşından duymuş. Tom bütün eşyalarını kutulara koyuyormuş.", en: "Hüseyin the grocer told me. He heard it from Tom's colleague. Apparently Tom is putting all his things in boxes." },
              { who: "ayse", tr: "Kutulara mı? Gerçekten mi?", en: "In boxes? Really?" },
              { who: "riza", tr: "Evet. Hatta İngiltere'de nişanlanmış bile! Düğün yazın olacakmış. Kız da çok zenginmiş, büyük bir şirketi varmış.", en: "Yes. In fact, he's already got engaged in England! The wedding will apparently be in the summer. And the girl is very rich, they say; she has a big company." },
              { who: "ayse", tr: "Rıza Bey, bu biraz fazla değil mi? Geçen hafta Tom'la kahve içtik, nişanlıdan hiç bahsetmedi.", en: "Rıza Bey, isn't that a bit much? Last week Tom and I had coffee; he never mentioned a fiancée." },
              { who: "riza", tr: "Bilmiyorum, ben duyduğumu söylüyorum. Hüseyin'e göre kaynak çok güvenilir.", en: "I don't know, I'm telling you what I heard. According to Hüseyin, the source is very reliable." },
              { who: "ayse", tr: "Hüseyin Bey'in kaynakları her zaman güvenilir oluyor zaten! Geçen ay da “Yeni komşu sihirbazmış!” dedi, herkes güldü.", en: "Hüseyin Bey's sources are always reliable, of course! Last month he said, “The new neighbour is a magician!”, and everyone laughed." },
              { who: "riza", tr: "Ama o doğru çıktı, Ayşe Hanım. Orhan Bey gerçekten sihirbaz!", en: "But that turned out to be true, Ayşe Hanım. Orhan Bey really is a magician!" },
              { who: "ayse", tr: "Hmm… Haklısınız. Ben en iyisi Tom'u arayıp doğrulayayım.", en: "Hmm… You're right. I'd better call Tom and check." }
            ]
          },
          {
            type: "dialogue",
            title: "Diyalog 2: Telefonda",
            left: "tom",
            lines: [
              { who: "ayse", tr: "Tom! Sana bir şey soracağım. İngiltere'ye mi dönüyorsun?", en: "Tom! I want to ask you something. Are you going back to England?" },
              { who: "tom", tr: "Ne? Ben İngiltere'ye dönüyormuşum? Bunu kim uydurdu?", en: "What? I'm going back to England, am I? Who made that up?" },
              { who: "ayse", tr: "Bütün mahalle konuşuyor. Bir de nişanlanmışsın, düğünün yazın olacakmış!", en: "The whole neighbourhood is talking about it. And apparently you've got engaged and your wedding will be in the summer!" },
              { who: "tom", tr: "Ha ha ha! Nişanlanmışım? Benim bile haberim yok! Peki nişanlım kimmiş?", en: "Ha ha ha! I'm engaged? Even I didn't know! So who is my fiancée, supposedly?" },
              { who: "ayse", tr: "Çok zengin bir kızmış. Büyük bir şirketi varmış.", en: "A very rich girl, apparently. She has a big company, they say." },
              { who: "tom", tr: "Vay! Keşke doğru olsa! Ama bu söylentiyi kim yaydı?", en: "Wow! I wish it were true! But who spread this rumour?" },
              { who: "ayse", tr: "Rıza Bey'e göre bakkal Hüseyin. O da senin iş arkadaşından duymuş.", en: "According to Rıza Bey, Hüseyin the grocer. And he heard it from your colleague." },
              { who: "tom", tr: "Zeynep! Tabii ki! Ona geçen hafta “Evimden çıkıyorum, eşyalarımı kutulara koyuyorum” dedim. Ama nereye taşındığımı söylemedim.", en: "Zeynep! Of course! Last week I told her, “I'm moving out of my flat, I'm packing my things into boxes.” But I didn't say where I was moving to." },
              { who: "ayse", tr: "Peki nereye taşınıyorsun?", en: "So where are you moving?" },
              { who: "tom", tr: "İşte sürpriz bu! Sizin apartmana! Beşinci kattaki boş daireyi kiraladım. Sana cumartesi söylemek istiyordum.", en: "That's the surprise! To your building! I've rented the empty flat on the fifth floor. I wanted to tell you on Saturday." },
              { who: "ayse", tr: "Gerçekten mi? Harika! Komşu olacağız!", en: "Really? Wonderful! We'll be neighbours!" },
              { who: "tom", tr: "Evet. Ama lütfen Rıza Bey'e henüz söyleme. Çok ağzı gevşek!", en: "Yes. But please don't tell Rıza Bey yet. He can't keep a secret!" },
              { who: "ayse", tr: "Merak etme. Ama acele et; bu meraklı mahallede hiçbir sır uzun süre saklanmaz!", en: "Don't worry. But hurry up; in this nosy neighbourhood no secret stays hidden for long!" }
            ]
          },
          {
            type: "reading",
            title: "Okuma: Van Gölü Canavarı yine mi görülmüş?",
            intro: "Bir doğrulama sitesinden bir yazı. -mış ve haber dili kalıplarını bul!",
            paragraphs: [
              { tr: "Geçen hafta sosyal medyada bir fotoğraf çok hızlı yayıldı. Fotoğrafta, gölün ortasında suyun üstünde büyük, siyah bir hayvan görülüyor. Paylaşımda şöyle yazıyor: “Van Gölü Canavarı yeniden ortaya çıkmış! Balıkçılar onu sabah erken saatlerde görmüş. Hayvan on beş metre uzunluğundaymış ve çok hızlı yüzüyormuş.” Fotoğraf iki günde iki milyondan fazla kişiye ulaştı.", en: "Last week a photo spread very fast on social media. In the photo, a large black animal can be seen on the water in the middle of the lake. The post says: “The Lake Van Monster has reappeared! Fishermen apparently saw it early in the morning. The animal was supposedly fifteen metres long and swam very fast.” In two days the photo reached more than two million people." },
              { tr: "Van Gölü Canavarı, Türkiye'nin en ünlü şehir efsanelerinden biridir. 1990'larda bir kişinin çektiği kısa bir video yüzünden bütün Türkiye bu canavarı konuşmaya başladı. Söylentiye göre canavar gölün derin sularında yaşarmış ve sadece sabahları yüzeye çıkarmış. Bazıları onu gördüğünü iddia etti, bazıları da videonun sahte olduğunu söyledi. Canavar hiçbir zaman bulunamadı.", en: "The Lake Van Monster is one of Türkiye's most famous urban legends. In the 1990s, because of a short video someone filmed, the whole of Türkiye started talking about this monster. According to the rumour, the monster lived in the deep waters of the lake and only came to the surface in the mornings. Some people claimed they had seen it, others said the video was fake. The monster was never found." },
              { tr: "Biz de yeni fotoğrafın kaynağını araştırdık. Önce fotoğrafı internette arattık ve aynı fotoğrafı üç yıl önceki bir haberde bulduk. Fotoğraf Van'da değil, başka bir ülkede çekilmiş. Siyah “canavar” da aslında bir festival için yapılmış, şişme bir oyuncakmış! Bir de fotoğrafta görülen dağların Van Gölü'nün çevresindeki dağlara hiç benzemediği anlaşıldı.", en: "We researched the source of the new photo. First we searched for the photo online and found the same photo in a news story from three years ago. The photo was not taken in Van but in another country. And the black “monster” was actually an inflatable toy made for a festival! It also became clear that the mountains in the photo look nothing like the mountains around Lake Van." },
              { tr: "Van'daki balıkçılar da haberi yalanladı. Balıkçı Mehmet Usta bize şunları söyledi: “Kırk yıldır bu gölde balık tutuyorum. Canavar hiç görmedim. Ama her yıl biri bir fotoğraf uyduruyor, telefonlarımız susmuyor!” Kısacası: Bu haber doğru değil. Bir haberi paylaşmadan önce kaynağına bakın ve güvenilir sitelerden doğrulayın. Ama Mehmet Usta'ya göre bir iyi tarafı da var: “Canavar haberi çıkınca turist sayısı artıyor!”", en: "The fishermen in Van also denied the story. Fisherman Mehmet Usta told us: “I've been fishing on this lake for forty years. I've never seen a monster. But every year someone makes up a photo, and our phones don't stop ringing!” In short: this news is not true. Before sharing a story, check its source and verify it on reliable sites. But according to Mehmet Usta, there's a good side too: “When monster news comes out, the number of tourists goes up!”" }
            ]
          },
          {
            type: "mcq",
            title: "Okuduğunu anladın mı?",
            items: [
              { q: "Paylaşıma göre canavarı kim görmüş?", options: ["Balıkçılar", "Turistler", "Öğrenciler"], answer: "Balıkçılar" },
              { q: "Söylentiye göre canavar ne zaman yüzeye çıkarmış?", options: ["Sabahları", "Geceleri", "Kışın"], answer: "Sabahları" },
              { q: "Fotoğraf nerede çekilmiş?", options: ["Başka bir ülkede", "Van'da", "İstanbul'da"], answer: "Başka bir ülkede" },
              { q: "Fotoğraftaki “canavar” aslında neymiş?", options: ["Şişme bir oyuncak", "Büyük bir balık", "Bir tekne"], answer: "Şişme bir oyuncak" },
              { q: "Mehmet Usta'ya göre canavar haberlerinin iyi tarafı ne?", options: ["Turist sayısı artıyor.", "Balıkçılar zengin oluyor.", "Göl daha temiz oluyor."], answer: "Turist sayısı artıyor." }
            ]
          },
          {
            type: "suffixQuiz",
            title: "Alıştırma 1: Duyduğunu anlat",
            intro: "Doğru eki seç.",
            items: [
              { word: "taşınıyor", after: "Tom … . (Rıza Bey söyledi.)", options: ["-muş", "-du", "-sa"], answer: "-muş" },
              { word: "yağacak", after: "Yarın kar … . (Hava durumunda duydum.)", options: ["-mış", "-tı", "-sa"], answer: "-mış" },
              { word: "dönüyor", after: "Ben İngiltere'ye … ? Haberim yok!", options: ["-muşum", "-dum", "-muşsun"], answer: "-muşum" },
              { word: "nişanlan", after: "Sen … , öyle mi? Tebrikler!", options: ["-mışsın", "-mışım", "-dın mı"], answer: "-mışsın" },
              { word: "gitmez", after: "Rıza Bey hiç tatile … . (Karısı söyledi.)", options: ["-miş", "-di", "-se"], answer: "-miş" },
              { word: "değil", after: "Bu haber doğru … ! Bakanlık yalanladı.", options: ["-miş", "-di", "-se"], answer: "-miş" },
              { word: "uyumalı", after: "Doktora göre daha çok … .", options: ["-ymışım", "-yım", "-ydım"], answer: "-ymışım" },
              { word: "evleniyor", after: "Yazın … . (onlar)", options: ["-larmış", "-muşlar", "-lardı"], answer: "-larmış" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 2: Rıza Bey'in söylediklerini aktar",
            items: [
              { q: "Rıza Bey: “Tom Türkiye'den gidiyor.” → Rıza Bey'e göre Tom Türkiye'den ___.", options: ["gidiyormuş", "gidiyordu", "gitmiş gibi"], answer: "gidiyormuş" },
              { q: "Rıza Bey: “Düğün yazın olacak.” → Rıza Bey'e göre düğün yazın ___.", options: ["olacakmış", "olacak mı", "oldu"], answer: "olacakmış" },
              { q: "Rıza Bey: “Kız çok zengin.” → Rıza Bey'e göre kız çok ___.", options: ["zenginmiş", "zengindi", "zengin olmuş gibi"], answer: "zenginmiş" },
              { q: "Rıza Bey: “Tom her gün spor yapar.” → Rıza Bey'e göre Tom her gün spor ___.", options: ["yaparmış", "yapıyordu", "yaptı"], answer: "yaparmış" },
              { q: "Rıza Bey: “Kızın büyük bir şirketi var.” → Rıza Bey'e göre kızın büyük bir şirketi ___.", options: ["varmış", "vardı", "olsa"], answer: "varmış" },
              { q: "Rıza Bey: “Tom yarın gelebilir.” → Rıza Bey'e göre Tom yarın ___.", options: ["gelebilirmiş", "gelebilirdi", "gelsin"], answer: "gelebilirmiş" },
              { q: "Rıza Bey: “Tom'un arabası yok.” → Rıza Bey'e göre Tom'un arabası ___.", options: ["yokmuş", "yoktu", "yok mu"], answer: "yokmuş" },
              { q: "Rıza Bey: “Tom nişanlandı.” → Rıza Bey'e göre Tom ___.", options: ["nişanlanmış", "nişanlanıyordu", "nişanlansa"], answer: "nişanlanmış" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 3: Gördüm mü, duydum mu?",
            items: [
              { q: "Dün Ayşe çok yorgundu.", options: ["Gördüm, biliyorum.", "Biri söyledi."], answer: "Gördüm, biliyorum." },
              { q: "Yeni komşu çok iyi piyano çalıyormuş.", options: ["Biri söyledi.", "Gördüm, biliyorum."], answer: "Biri söyledi." },
              { q: "Tom'un yeni dairesi çok büyükmüş.", options: ["Biri söyledi.", "Gördüm, biliyorum."], answer: "Biri söyledi." },
              { q: "Marie dün akşam kek yaptı, ben de yedim.", options: ["Gördüm, biliyorum.", "Biri söyledi."], answer: "Gördüm, biliyorum." },
              { q: "Kerem bu yıl üniversite sınavına girecekmiş.", options: ["Biri söyledi.", "Gördüm, biliyorum."], answer: "Biri söyledi." },
              { q: "Orhan Bey sahnede tavşanı şapkadan çıkardı.", options: ["Gördüm, biliyorum.", "Biri söyledi."], answer: "Gördüm, biliyorum." }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 4: Haber dili",
            items: [
              { q: "___ göre ünlü oyuncu Paris'e taşınmış.", options: ["İddiaya", "İddia", "İddiadan"], answer: "İddiaya" },
              { q: "Yeni müzenin eylülde açılacağı ___.", options: ["açıklandı", "açıkladı", "açıklanıyormuş gibi"], answer: "açıklandı" },
              { q: "Şarkıcının yeni bir albüm hazırladığı ___.", options: ["söyleniyor", "söylüyor", "söyleyecek"], answer: "söyleniyor" },
              { q: "Bakanlık, okulların kapanacağı haberini ___.", options: ["yalanladı", "yalanlandı", "yalanlanmış"], answer: "yalanladı" },
              { q: "Yangının bir sigaradan çıktığı ___.", options: ["öğrenildi", "öğrendi", "öğretti"], answer: "öğrenildi" },
              { q: "___ Tom zengin bir kızla nişanlanmış. Ben hiç inanmıyorum!", options: ["Sözde", "Kesinlikle", "Gerçekten"], answer: "Sözde" }
            ]
          },
          {
            type: "mcq",
            title: "Alıştırma 5: Kelimeler",
            items: [
              { q: "Bir haberi ya da söylentiyi birçok insana ulaştırmak: ___", options: ["yaymak", "doğrulamak", "yalanlamak"], answer: "yaymak" },
              { q: "Bir kişiden diğerine, ağızdan ağıza: ___", options: ["kulaktan kulağa", "sözde", "güvenilir"], answer: "kulaktan kulağa" },
              { q: "Gerçek olmayan bir hikâyeyi kafadan yaratmak: ___", options: ["uydurmak", "doğrulamak", "nişanlanmak"], answer: "uydurmak" },
              { q: "Sır tutamayan, her şeyi anlatan kişi: ___", options: ["ağzı gevşek", "güvenilir", "anlayışlı"], answer: "ağzı gevşek" },
              { q: "Başkalarının hayatını hep öğrenmek isteyen: ___", options: ["meraklı", "mahcup", "sadık"], answer: "meraklı" },
              { q: "Evlenmeden önce yüzük takıp söz vermek: ___", options: ["nişanlanmak", "barışmak", "küsmek"], answer: "nişanlanmak" },
              { q: "Bir bilginin nereden geldiği: ___", options: ["kaynak", "kanıt", "ipucu"], answer: "kaynak" },
              { q: "Güvenebileceğimiz, doğru bilgi veren: ___", options: ["güvenilir", "gizemli", "tuhaf"], answer: "güvenilir" },
              { q: "Bir bilginin doğru olduğunu kontrol etmek: ___", options: ["doğrulamak", "yaymak", "uydurmak"], answer: "doğrulamak" },
              { q: "Resmî olarak “Bu haber doğru değil” demek: ___", options: ["yalanlamak", "doğrulamak", "itiraf etmek"], answer: "yalanlamak" },
              { q: "Bir kurumun ya da ünlü birinin halka bilgi vermesi: ___", options: ["açıklama yapmak", "numara yapmak", "kavga etmek"], answer: "açıklama yapmak" },
              { q: "“Öyle söylüyorlar ama ben inanmıyorum” anlamında: ___", options: ["sözde", "muhtemelen", "kesinlikle"], answer: "sözde" }
            ]
          },
          {
            type: "speak",
            title: "Konuşalım: Söylentiler ve haberler",
            intro: "Cevaplarında <b>-ıyormuş, -acakmış, -mış, diye duydum, -a göre</b> kullan.",
            items: [
              { q: "Bu hafta ilginç bir haber duydun mu? Ne olmuş?", sample: "Evet, bir arkadaşım söyledi: Şehrimize yeni bir metro hattı yapılacakmış.", en: "Did you hear any interesting news this week? What happened?" },
              { q: "Arkadaşların senin hakkında hiç yanlış bir şey söyledi mi?", sample: "Evet! Bir gün iş yerinde “Elif istifa ediyormuş” diye bir söylenti çıktı. Ben şaşırdım: “İstifa ediyormuşum? Haberim yok!”", en: "Have your friends ever said something wrong about you?" },
              { q: "Hava durumuna göre bu hafta sonu hava nasıl olacakmış?", sample: "Hava durumuna göre cumartesi güneşli olacakmış ama pazar günü yağmur yağabilirmiş.", en: "According to the forecast, what will the weather be like this weekend?" },
              { q: "Ailende ya da çevrende ağzı gevşek biri var mı?", sample: "Evet, teyzem! Ona bir sır söylersen, akşama kadar bütün aile duyar.", en: "Is there a blabbermouth in your family or circle?" },
              { q: "Haberleri nereden okuyorsun? Sence hangi kaynaklar güvenilir?", sample: "Genellikle internetten okuyorum. Bir haberi en az iki güvenilir siteden doğrulamaya çalışıyorum.", en: "Where do you read the news? Which sources do you think are reliable?" },
              { q: "Sosyal medyada yalan bir haber gördün mü? Ne diyormuş?", sample: "Bir paylaşımda, limon suyu her hastalığı tedavi edermiş diyordu. Tabii ki doğru değil!", en: "Have you seen a fake story on social media? What did it say?" },
              { q: "Ülkende ünlü bir efsane var mı? Ne anlatıyormuş?", sample: "Bizim ülkemizde bir gölde dev bir balık yaşarmış. Görenler çok büyük olduğunu söylüyor.", en: "Is there a famous legend in your country? What does it tell?" },
              { q: "Çocukken büyüklerinden hangi ilginç bilgileri duydun?", sample: "Büyükannem, sakız yutarsan midende yedi yıl kalırmış derdi. Ben çok korkardım!", en: "What interesting things did you hear from older people as a child?" },
              { q: "Sence insanlar neden dedikodu yapıyor?", sample: "Bence insanlar meraklı. Bir de sıkılınca başkalarının hayatını konuşmak onlara eğlenceli geliyor.", en: "Why do you think people gossip?" },
              { q: "Rol oyunu: Bir arkadaşın senin hakkında bir söylenti duymuş. Ona gerçeği anlat!", sample: "– Japonya'ya taşınıyormuşsun, duydum! – Ben mi? Japonya'ya mı taşınıyormuşum? Hayır, sadece Japonca kursuna başladım!", en: "Role play: a friend has heard a rumour about you. Tell them the truth!" }
            ]
          },
          {
            type: "write",
            title: "Yazalım",
            intro: "Duyduğun şeyler için <b>-mış</b>'lı zamanları, haberler için <b>haber dili</b> kalıplarını kullan.",
            items: [
              {
                task: "1. Kulaktan kulağa büyüyen bir söylenti anlat (gerçek ya da hayal). İlk kim ne demiş, sonra söylenti nasıl değişmiş, gerçek neymiş?",
                en: "Tell the story of a rumour that grew by word of mouth (real or imaginary). Who said what first, how did the rumour change, and what was the truth?",
                words: ["söylenti", "-ıyormuş", "-acakmış", "kulaktan kulağa", "uydurmak"],
                min: 80,
                sample: "Geçen yıl ofisimizde komik bir söylenti yayıldı. Müdürümüz bir gün telefonda “Haftaya İtalya'ya gidiyorum” dedi. Sekreter bunu duymuş ve bir arkadaşına “Müdür İtalya'ya gidiyormuş” demiş. Söylenti kulaktan kulağa yayıldı ve her seferinde büyüdü. Önce “Müdür İtalya'da yeni bir ofis açacakmış” dendi. Sonra “Hepimizi İtalya'ya gönderecekmiş” dendi. Ben bile İtalyanca kursuna bakmaya başladım! Sonunda gerçeği öğrendik: Müdür sadece bir haftalık tatile gidiyormuş. Kimse bir şey uydurmak istememişti ama küçük bir cümle büyük bir hikâyeye dönüşmüştü. O günden beri ofiste bir haber duyunca önce kaynağını soruyoruz."
              },
              {
                task: "2. Kısa bir gazete haberi yaz. Gerçek olmayan, komik bir olayı anlat (örneğin: “Galata Kulesi'nde bir penguen görülmüş!”).",
                en: "Write a short newspaper story about a funny, made-up event (for example: “A penguin has been seen at Galata Tower!”).",
                words: ["iddiaya göre", "-dığı söyleniyor", "açıklama yapmak", "yalanlamak", "-mış"],
                min: 60,
                sample: "Dün sabah sosyal medyada çok şaşırtıcı bir fotoğraf paylaşıldı ve hızla yayıldı. İddiaya göre Galata Kulesi'nin önünde bir penguen görülmüş. Turistlere göre penguen saatlerce kulenin önünde yürümüş ve simit yemiş. Pengueni bir hayvanat bahçesinden kaçtığı söyleniyor. Akşam belediye bir açıklama yaptı ve haberi yalanladı. Açıklamaya göre fotoğraftaki penguen aslında penguen kostümü giymiş bir sokak sanatçısıymış. Sanatçı da gülerek şöyle dedi: “Simit yediğim doğru!”"
              }
            ]
          }
        ]
      }
    ]
  };
})();
