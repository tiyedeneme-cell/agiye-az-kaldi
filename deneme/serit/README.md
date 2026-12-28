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
           20 kişilik havuz, renklerin huyu ve taban değer geldi. 4. tur henüz oynanmadı.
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
| Mavi, vikipedi | Her okutuluşta değeri kalıcı artar | Birikim |
| Pembe, dizi | Her beşincisi sezon finali, ×4 | Bulaşma ve final |

## Havuz: 20 kişi
Oyun, her renkten birinin geldiği dört kişiden birini seçerek başlar. Her modelden sonra üç kişi gelir: biri senin renginden, biri başka renkten, biri kim denk gelirse. Az görünen önce gelir. Masa doluysa birinin yerine alınır. Senin rengini isteyen bir müşteri hep vardır.

| Renk | Kişiler | Köprü |
|---|---|---|
| Turuncu | Nuri: 4.sü ×5 · Tülay: ilk yarıda ×2 · Berk: üçte bir çoğaltır | Ozan: 3 turuncu → mor |
| Mor | Defne: mordan sonrası ×3 · Sabri: bekleyen mor büyür · Peri: üçte bir, sıradaki üçü ×2 | Hikmet: 3 mor → mavi |
| Mavi | Elif: sıradaki üç mavi büyür · Suat: beşte bir kalıcı artı · Tarık: dörtte bir, sıradaki sekiz boncuk büyür | Sevim: 3 mavi → pembe |
| Pembe | Zeynep: pembe bulaşır ×2 · Melis: son boncuğu büyütür · Gönül: dörtte bir boyar | Caner: 3 pembe → turuncu |
| Renksiz | Bora, Hans, Lin, Selma (dört renk de geçince ×5) | |

Köprüler bir halka kurar: turuncu → mor → mavi → pembe → turuncu.

## His (`his.js`)
Üç kademe: boncuk yendi (küçük), biri zıpladı (orta), sayı patladı ya da puan indi (büyük). Etki, boncuğun toplam içindeki payıyla büyür. Zincir uzadıkça nota yükselir, sayı ısınır. Çalışanın kuralı doldukça boncukları yanar, geri sayımı azalır; zıplamadan önce belli olur. Ses kapatılabilir; "hareketi azalt" ayarında sarsıntı ve parçacık yoktur.

## Mekanikler (açılıp kapanır)
Oyunun başında ya da modeller arasında sağ üstteki elden seçilir. Biri açıkken **elin şerittedir**: eğitim başında ve iki durakta iki boncuğu tutup başka yere koyarsın (teklifli durak üçten ikiye iner).

| Mekanik | Kural |
|---|---|
| Kaynaşma | Yan yana üç ya da daha çok aynı renk tek boncuk olur, toplamı ikiye katlanır. Bora kaynaşanı daha çok katlar |
| Damak tadı | Model kendi huyunun rengini iki kat yer, tersini tükürür (turuncu ↔ mor, mavi ↔ pembe) |
| Gözü olan | SohbetGPT gördüğü en büyük boncuğa göz koyar, 5 boncukta bir uzanır. Önce sen yersen ıskalar |

Bu üçünün eski ölçümleri havuzdan önceydi, artık geçerli değil. Kaynaşma açıkken ölçülenler aşağıda.

## Puan
Puan yalnız toplam akla bakar: seninki rakibinkine eşitse 5. Rakip her modelde 1,8 kat büyür, sayısı ancak yayından sonra görünür. Renk puanı değil parayı belirler.

## Bir model
1. **Kim için?** Her müşteri tek rengin parasını verir ve bütçesi vardır; bütçe dolunca altın halkalar söner, gerisi yalnız akıldır. Büyük bütçeyi doldurmak daha zor.
2. **Ne okusun?** İki kaynak.
3. **Eğit:** şerit akar, üç kez durur. Üç teklif gelir, hepsi şirketten (o renkten biri ekipteyse o rengin teklifi çıkar). Dokununca şeride ne olacağı görünür.
4. **Yayın:** müşterinin rengi paraya, bütün akıl yorumlara ve itibara döner. İtibar sonraki bütçeleri ve fiyatları yükseltir.
5. **Kapı:** havuzdan üç aday.
6. **Şirket:** sunucu, boncuk değeri, zam. Akıl her modelde ucuzlar, gider artar. Kasa iki model üst üste ekside kalırsa oyun biter.

## Geçmiş
- **Bayram:** köye gidersen babaannenin defteri tekliflere girer (sarı boncuk her müşteriye yarar). Çalışırsan para.
- **Korsan arşiv:** Kaan'ın linki hep senin rengindendir. İndirirsen o renk büyür, arşiv teklifi açılır, onu iki kez kullanınca avukat bir durağı yer. Silersen itibar.
- **Eski model:** satarsan para, tutarsan ekipte yer.

## Ölçüm
Bot insandan çok iyi hesaplar: her teklifi sonuna kadar oynatıp bakar. Kaynaşma açık, en çok 16 model.

Bütçeden önce eli iyi bir oyuncu 7. modelde yüz milyonlarca dolar kazanıyordu, çünkü müşteri boncuk başına sınırsız ödüyordu ve yalnız elini kullanmayan bot ölçülmüştü. Şimdi 7. modelde alınabilecek en büyük ödeme formülle sınırlı (itibar 100 iken 227 bin $).

| Oyuncu | Oyun | Ortalama model | 7. modelde gelir (ortanca) | gelir / gider |
|---|---|---|---|---|
| Elini kullanır, hepsini tartar | 8 | 12,6 | 98 bin $ | 2,1 |
| El yok, hepsini tartar | 24 | 10,3 | 35 bin $ | 0,8 |
| El yok, hep en büyük sayı | 24 | 10,0 | 47 bin $ | 1,1 |
| Teklifleri rastgele seçer | 24 | 7,5 | 17 bin $ | 0,6 |
| Hiçbir şey almaz | 24 | 8,6 | 2 bin $ | 0,1 |

Renge kuran ve elini kullanan oyuncu (5'er oyun, en çok 14 model): turuncu 14,0 · mavi 13,0 · pembe 12,8 · mor 12,4.

`node olcum/kasa.js 6 "el,tartar,sayi,rastgele"` (gelir, gider, bütçe doluluğu; ekonomiye dokununca bunu koş) · `node olcum/bot.js 24` · `node olcum/bot.js karar 16` · `node olcum/bot.js kisi 40` (her çalışan tek başına ne katıyor) · `node olcum/gecmis.js 16`

## Bilinen zayıf yerler
- "Hep en büyük sayı" ezberi, tartan bot kadar yaşıyor.
- Eli iyi oyuncu ilk modellerde bütçeyi hep dolduruyor; orada para kararı zayıf.
- Köprüler (Ozan, Hikmet, Sevim, Caner) tek başına zayıf, ikisi bir araya gelince anlam kazanıyor.
- Hiçbir şey almayan 8–9 model yaşıyor, teklifleri rastgele seçenden uzun.
- Haftalar, yan iş, aile ve ofis yok.
