# Türkçe Öğren

A1'den C2'ye Türkçe öğreten, resimli ve etkileşimli bir web sitesi.

Şu anda **A1 seviyesinin 21 dersi** hazır: alfabe, tanışma, meslekler, sayılar, market, aile, zamirler, ünlü uyumu, ev, saat ve takvim, şimdiki zaman, şehir, kafe, hava durumu ve kıyafetler, sağlık, ülkeler ve diller, iyelik ekleri, istek ve hobiler, kişisel bilgiler, geçmiş zaman ve bir tekrar dersi.

**A2 seviyesinin 24 dersi** de hazır: her derste 10 yeni kelime, diyalog, okuma metni ve konuşma soruları var (toplam 240 kelime ve deyim). Dersler: geniş zaman (olumlu), geniş zaman (olumsuz ve soru), gelecek zaman, -ebilmek, gereklilik (-malı, lazım, gerek), emir kipi, karşılaştırma (daha, en, kadar), -la / -le ve -lı / -sız, bağlaçlar, -iyordu, -ken ve -ınca, -madan önce / -dıktan sonra, -mış, bir ara tekrar, dış görünüş ve karakter, -dır / -dan beri, -ki, -mak için ve bayramlar, şart -sa ile mağazada iade, -ip ile teknoloji, ettirgen fiillerle kuaför ve berber, fikir bildirme ve çevre, keşke + -sa ile kartpostal ve resmî e-posta ve bir genel tekrar dersi.

**B1** tamamlandı (26 ders: 24 konu dersi ve 2 tekrar dersi): her derste 12 yeni kelime, diyalog, uzun okuma metni, alıştırmalar, konuşma soruları ve bir yazma görevi var. Öğrencinin yazdığı metin tarayıcıda saklanır ve kelime sayısı gösterilir. Hazır dersler: sıfat-fiil -an / -en (kitaplar), sıfat-fiil -dık / -acak (kayıp eşya), -ardı / -ırdı ile eski mahalle hayatı, -dığında ve -mıştı ile sinema, dolaylı anlatım (-dığını söyledi, -mesini istedi) ile iş hayatı, edilgen çatı ile Topkapı Sarayı ve Yerebatan Sarnıcı, -sa … -ardı ve -saydı … -ardı ile hayaller ve süper güçler, sebep bildirme (-dığı için, yüzünden, sayesinde) ile apartman toplantısı, -masına rağmen ve -dığı hâlde ile bir mezuniyet töreni, -arak / -erek ile dil öğrenme yöntemleri, -alı / -eli, -ana kadar, -ar -maz ve -dıkça ile barınaktan köpek sahiplenmek, tahmin bildiren -malı ve -dır ile gizemli bir komşu ve bir dedektif hikâyesi; 13. ders ara tekrar (12 deyim ve 6 test), -ma / -me + iyelik (-masını, -masına, -masından, -ması için) ile kuşak çatışması, -dığını / -acağını (bilmek, sanmak, fark etmek; ne yaptığını, nerede olduğunu) ile sürpriz bir doğum günü partisi, -mış gibi / -ıyormuş gibi ile bir tiyatro atölyesi, işteş (-ış: buluşmak, barışmak) ve dönüşlü (-ın: giyinmek, yıkanmak) fiiller ile bir lise buluşması, duyulan bilgi -ıyormuş / -acakmış / -ırmış ve haber dili (iddiaya göre, -dığı söyleniyor) ile apartmanda bir söylenti ve Van Gölü Canavarı, -acaktı (olmayan planlar, kibar “soracaktım”) ve -malıydı (pişmanlık) ile kötü geçen bir taşınma günü, resmî dil (-maktadır, -ması gerekmektedir, rica olunur) ve dilekçe yazma ile Göç İdaresi'nde ikamet izni yenileme, fıkra anlatma (-mış, -ıyormuş, diye, bunun üzerine, -sın diye) ile Nasreddin Hoca ve Akşehir, ileri bağlaçlar (üstelik, hatta, oysa, halbuki, dolayısıyla, ister … ister, -sa da, madem, o kadar … ki) ile İzmir'den gelen bir iş teklifi ve tersine göç, fikir yazısı (giriş-gelişme-sonuç, kanımca, öncelikle, sonuç olarak, karşı görüşe cevap) ile okullarda telefon yasağı üzerine bir kompozisyon, -madıkça, -dığı sürece, -mış sıfat ve tarif dili ile ninenin mutfağında yaprak sarma ve mercimek çorbası, atasözleri (geniş zaman, -an, emir, -a -a; “Ne demişler?”) ile Rıza Bey'in öğütleri ve “Sakla samanı, gelir zamanı” hikâyesi; 26. ders genel tekrar (12 yeni deyim, 7 test, Tom'un B1 sertifikası).

Canlı site: https://yakboon.github.io/turkce-ogren/ Derslerde çizimler, diyaloglar, tablolar, küçük alıştırmalar ve isteğe bağlı İngilizce çeviriler var.

## Çalıştırma

Site sade HTML, CSS ve JavaScript ile yazıldı; kurulum gerekmez. Proje klasöründe basit bir sunucu başlatman yeterli:

```bash
python3 -m http.server 8080
```

Sonra tarayıcıda `http://localhost:8080` adresini aç.

## Klasör yapısı

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfanın iskeleti |
| `css/style.css` | Bütün tasarım |
| `js/app.js` | Sayfalar arası geçiş ve ders bloklarının gösterilmesi |
| `js/data/a1.js` | A1 derslerinin içeriği |
| `js/data/a2.js` | A2 derslerinin içeriği |
| `js/data/b1.js` | B1 derslerinin içeriği |
| `js/characters.js` | Karakterler (Tom, Ayşe, Mehmet Bey, Garson Emre…) ve sahneler |
| `js/professions.js`, `food.js`, `family.js`, `home.js`, `time.js`, `city.js`, `cafe.js`, `weather.js`, `health.js`, `extras.js`, `a2-art.js`, `b1-art.js`, `pictograms.js` | Derslerdeki SVG çizimler |

## Yeni ders eklemek

Dersler `js/data/a1.js` dosyasında bir liste olarak durur. Her ders bir başlık, kısa özet, giriş metni ve bloklardan oluşur (`dialogue`, `table`, `note`, `phrases`, `wordGroups`, `suffixQuiz`, `mcq` …). Yeni bir ders eklemek için listeye yeni bir nesne eklemen yeterli; site onu A1 ders listesinde otomatik gösterir.
