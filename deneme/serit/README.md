# Şerit: şirketi kurmak, şeridi kurmaktır

Atılabilir prototip, asıl oyunun hiçbir dosyasını kullanmaz ve değiştirmez.

```text
SORU:      Eğitimi izlemek ve üç kez araya girmek heyecan veriyor mu, şirketin her parçası bu eğitimde hissediliyor mu?
KALIR:     Ekip arka arkaya zıplayınca gülümsetiyor, oyuncu duraklarda düşünüyor, bitince öbür seçimlerle yeniden başlıyor.
ÇÖPE:      Durakta hep ilk göze çarpana basılıyor ya da iki farklı geçmiş aynı oyun gibi geliyor.
SONUÇ:     1. tur: "tam anlamadım mantığını, başta tam göstermiyor, yeterince juicy değil".
           Öğretici ve his baştan yapıldı.
           2. tur: "oyunun core eğlenceli bence artık. bunun üstüne mekanik inşa etmek daha keyifli olabilir".
           Puan anlaşılmamıştı, rakiple yan yana gösterildi.
           3. tur: "hep bizi turuncu morla başlatıyor", "mavi ve pembenin hiçbir olayı yok",
           "tokenlerin base değerlerini çok arttıramadığımız için bir yerden sonra çok takılıyoruz".
           20 kişilik havuz, renklerin huyu ve taban değer geldi. 
           4. tur: "bütün ekonomisini bozmuşsun, 7. modelde 200-300 milyon". Müşteriye bütçe tavanı kondu.
           5. tur: "hangi oyunda böyle bir tasarım gördün", "maviyi ve arşivci Suat'ı alıyoruz, oyun bitiyor",
           "kafa yormalık bir şey kalmamış, ilk hali bayağı eğlenceliydi". Tavan kalktı, kurallar baştan yazıldı.
           6. tur: "batch yaptın para kazanma olayını, niye böyle bir mekanik getiriyorsun".
           Basamaklı ödeme kalktı, her boncuk yenince öder. 7. tur henüz oynanmadı.
```

## Tek kural
Eğitim, modelin soldan sağa yediği bir boncuk dizisidir. Boncuğun **değeri** akla, **rengi** karaktere gider. Şirketteki her şey yalnız bu diziye dokunur.

| Şirkette | Şeritte |
|---|---|
| Veri (iki kaynak seçilir) | Boncukların rengi; her kaynağın kendi huyu var |
| Boncuğun değeri | Şirket'te renk renk satın alınır, o renkten her boncuk büyür |
| Sunucu | Şerit 6 boncuk uzar, arada masa açılır |
| Çalışan | Tek bir kuralı var: şu geçince şunu yapar. Zam kuralı büyütür |
| Eski model | Kendi renginden boncuk katar |
| Olaylardaki seçim | Kimin gelebileceği, hangi tekliflerin çıkacağı |

## İlk model: elinle öğren
İlk oyunda ekran boş açılır, her şey tek tek gelir (mekanik penceresindeki "Her şeyi sıfırla" ya da adresteki `?ogren` yeniden oynatır):
1. Boncuğa dokunup beş tanesini kendin yedirirsin: sayı akıl, renk karakter.
2. Garajda bir sandalye boştur, dört renkten dört kişi gelir. Seçtiğin kuralını kısa bir dizide gösterir.
3. İlk müşteri gelir; altın halkalı boncuk para demektir.
4. İki teklif: biri sayıyı, biri parayı büyütür.

Müşteri ve veri seçimi 2. modelde, bayram 2., korsan arşiv 3., eski modelin satışı 4. modelde açılır.

## Renklerin huyu
| Renk | Kendi huyu | Fikri |
|---|---|---|
| Turuncu, forum | Şerit uzar | Çokluk |
| Mor, kitap | Baştan iki değerinde | Çarpan |
| Mavi, vikipedi | Değerini sıradaki **başka** renge de verir | Yükler |
| Pembe, dizi | Her beşincisi sezon finali, ×3 | Bulaşma ve final |

Asıl fikir: turuncu çoğaltır, mavi yükler, mor katlar, pembe patlatır. Çalışanlar etkisini **başka boncuğa** yazar; bu yüzden sıra ve karışım önemlidir. Dizisi tek renk olan şeritte mavinin yükünü alacak kimse yoktur.

## Havuz: 20 kişi
Oyun, her renkten birinin geldiği dört kişiden birini seçerek başlar. Her modelden sonra üç kişi gelir: biri senin renginden, biri başka renkten, biri kim denk gelirse. Az görünen önce gelir. Masa doluysa birinin yerine alınır. Senin rengini isteyen bir müşteri hep vardır.

| Renk | Kişiler | Köprü |
|---|---|---|
| Turuncu | Nuri: 3 turuncudan sonraki ×3 · Tülay: ilk yarıda ×2 · Berk: üçte bir çoğaltır | Ozan: 3 turuncu → mor |
| Mor | Defne: mordan sonrası ×2 · Sabri: bekleyen mor büyür · Peri: üçte bir, sıradaki üçü ×2 | Hikmet: 3 mor → mavi |
| Mavi | Elif: yük iki kat · Suat: 5 mavi → sarı (her müşteriye yarar) · Tarık: dörtte bir, sıradaki sekiz boncuk büyür | Sevim: 3 mavi → pembe |
| Pembe | Zeynep: pembe bulaşır ×2 · Melis: son boncuğu büyütür · Gönül: dörtte bir boyar | Caner: 3 pembe → turuncu |
| Renksiz | Bora, Hans, Lin, Selma (dört renk de geçince ×5) | |

Köprüler bir halka kurar: turuncu → mor → mavi → pembe → turuncu.

## His (`his.js`)
Üç kademe: boncuk yendi (küçük), biri zıpladı (orta), sayı patladı ya da puan indi (büyük). Etki, boncuğun toplam içindeki payıyla büyür. Zincir uzadıkça nota yükselir, sayı ısınır. Çalışanın kuralı doldukça boncukları yanar, geri sayımı azalır; zıplamadan önce belli olur. Ses kapatılabilir; "hareketi azalt" ayarında sarsıntı ve parçacık yoktur.

## Mekanikler (açılıp kapanır)
Kaynaşma ve el baştan açıktır; öbürleri modeller arasında sağ üstteki elden denenir. Biri açıkken **elin şerittedir**: eğitim başında ve iki durakta iki boncuğu tutup başka yere koyarsın (teklifli durak üçten ikiye iner).

| Mekanik | Kural |
|---|---|
| Kaynaşma | Yan yana üç ya da daha çok aynı renk tek boncuk olur; toplamın üstüne her biri için bir taban değer eklenir (2+2+2 → 12). Dev boncuk kendi kendini katlamaz. Bora daha çok ekler |
| Damak tadı | Model kendi huyunun rengini iki kat yer, tersini tükürür (turuncu ↔ mor, mavi ↔ pembe) |
| Gözü olan | SohbetGPT gördüğü en büyük boncuğa göz koyar, 5 boncukta bir uzanır. Önce sen yersen ıskalar |

Bu üçünün eski ölçümleri havuzdan önceydi, artık geçerli değil. Kaynaşma açıkken ölçülenler aşağıda.

## Puan
Puan yalnız toplam akla bakar: seninki rakibinkine eşitse 5. Rakip gittikçe hızlanarak büyür, sayısı ancak yayından sonra görünür. Renk puanı değil parayı belirler.

## Para: boncuk boncuk
Müşterinin renginden her boncuk yenir yenmez öder: değeri × birim fiyat (`● 1 = 200 $`). Eşik, basamak, tavan yok; kasa o an artar, yayında yalnız masraf düşer. Akıl her modelde ucuzlar (×0,66), çünkü rakipler çoğalır.

Dengeyi tutan üç şey, hepsi harcama ve büyüme tarafında:
- **Çarpanlar toplanır:** ×3 ile ×4 aynı boncukta ×6 eder (1+2+3). Çarpıştıklarında tek boncuk ×48 olup şirketi 3. modelde zengin ediyordu.
- **Zam pahalılaşır:** her kademe bir öncekinin 5 katı. Sunucu ×3,2, boncuk değeri ×2,6.
- **Rakip ve ucuzlama** her modelde sürer; büyümeyen geride kalır.

## Bir model
1. **Kim için?** Her müşteri tek rengin parasını verir: `● 200 $`.
2. **Ne okusun?** İki kaynak.
3. **Eğit:** şerit akar, üç kez durur. Üç teklif gelir, hepsi şirketten (o renkten biri ekipteyse o rengin teklifi çıkar). Dokununca şeride ne olacağı görünür.
4. **Yayın:** müşterinin rengi paraya, bütün akıl yorumlara ve itibara döner. İtibar sonraki siparişlerin parasını yükseltir.
5. **Kapı:** havuzdan üç aday.
6. **Şirket:** sunucu, boncuk değeri, zam. Akıl her modelde ucuzlar, gider artar. Kasa iki model üst üste ekside kalırsa oyun biter.

## Geçmiş
- **Bayram:** köye gidersen babaannenin defteri tekliflere girer (sarı boncuk her müşteriye yarar). Çalışırsan para.
- **Korsan arşiv:** Kaan'ın linki hep senin rengindendir. İndirirsen o renk büyür, arşiv teklifi açılır, onu iki kez kullanınca avukat bir durağı yer. Silersen itibar.
- **Eski model:** satarsan para, tutarsan ekipte yer.

## Ölçüm
Botlar dengeyi ölçer, eğlenceyi ölçmez. Kaynaşma açık, en çok 16 model.

| Oyuncu | Oyun | Ortalama model |
|---|---|---|
| Her alımı deneyip ekibini uyumlu kurar, elini kullanır | 16 | 15,2 (16'da durduruldu) |
| Aynısı, yalnız turuncu | 12 | 11,4 |
| Aynısı, yalnız mor | 12 | 11,3 |
| Aynısı, yalnız pembe | 12 | 10,8 |
| Aynısı, yalnız mavi | 12 | 8,6 |
| Elini kullanır, ucuz olanı alır | 24 | 10,1 |
| El yok, ucuz olanı alır | 40 | 8,9 |
| Hiçbir şey almaz | 40 | 8,4 |
| Teklifleri rastgele seçer | 40 | 6,5 |

- Uyumlu kuranın 7. modelde ortanca geliri yarım milyon $, 4 oyunun en iyisi 625 bin $.
- Suat'la başlayıp uyumlu kuran 12 oyunda ortalama 13,9.
- Durakların üçte birinde en büyük sayı en çok parayı vermiyor.

`node olcum/kasa.js 6 "el,tartar,sayi,rastgele"` (gelir, gider, akıl/rakip; ekonomiye dokununca bunu koş) · `node olcum/bot.js 24` · `node olcum/bot.js karar 16` · `node olcum/bot.js kisi 40` (her çalışan tek başına ne katıyor) · `node olcum/gecmis.js 16`

## Bilinen zayıf yerler
- Akıllı oyuncu çoğu oyunda 16. modele ulaşıyor; sonrası ölçülmedi.
- Hiçbir şey almamak, ucuzu gelişigüzel almak kadar yaşatıyor.
- Yalnız mavi öbür renklerden zayıf (yükleyecek başka renk ister).
- Eski modeli tutmak ile satmak bu ayarla yeniden ölçülmedi.
- Haftalar, yan iş, aile ve ofis yok.
