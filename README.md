# Türkçe Öğren

A1'den C2'ye Türkçe öğreten, resimli ve etkileşimli bir web sitesi.

Şu anda **A1 seviyesinin 21 dersi** hazır: alfabe, tanışma, meslekler, sayılar, market, aile, zamirler, ünlü uyumu, ev, saat ve takvim, şimdiki zaman, şehir, kafe, hava durumu ve kıyafetler, sağlık, ülkeler ve diller, iyelik ekleri, istek ve hobiler, kişisel bilgiler, geçmiş zaman ve bir tekrar dersi.

**A2 seviyesinin 24 dersi** de hazır: her derste 10 yeni kelime, diyalog, okuma metni ve konuşma soruları var (toplam 240 kelime ve deyim). Dersler: geniş zaman (olumlu), geniş zaman (olumsuz ve soru), gelecek zaman, -ebilmek, gereklilik (-malı, lazım, gerek), emir kipi, karşılaştırma (daha, en, kadar), -la / -le ve -lı / -sız, bağlaçlar, -iyordu, -ken ve -ınca, -madan önce / -dıktan sonra, -mış, bir ara tekrar, dış görünüş ve karakter, -dır / -dan beri, -ki, -mak için ve bayramlar, şart -sa ile mağazada iade, -ip ile teknoloji, ettirgen fiillerle kuaför ve berber, fikir bildirme ve çevre, keşke + -sa ile kartpostal ve resmî e-posta ve bir genel tekrar dersi.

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
| `js/characters.js` | Karakterler (Tom, Ayşe, Mehmet Bey, Garson Emre…) ve sahneler |
| `js/professions.js`, `food.js`, `family.js`, `home.js`, `time.js`, `city.js`, `cafe.js`, `weather.js`, `health.js`, `extras.js`, `a2-art.js`, `pictograms.js` | Derslerdeki SVG çizimler |

## Yeni ders eklemek

Dersler `js/data/a1.js` dosyasında bir liste olarak durur. Her ders bir başlık, kısa özet, giriş metni ve bloklardan oluşur (`dialogue`, `table`, `note`, `phrases`, `wordGroups`, `suffixQuiz`, `mcq` …). Yeni bir ders eklemek için listeye yeni bir nesne eklemen yeterli; site onu A1 ders listesinde otomatik gösterir.
