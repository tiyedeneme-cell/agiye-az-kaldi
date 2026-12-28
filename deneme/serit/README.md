# Şerit: şirketi kurmak, şeridi kurmaktır

Atılabilir prototip, asıl oyunun hiçbir dosyasını kullanmaz ve değiştirmez.

```text
SORU:      Eğitimi izlemek ve üç kez araya girmek heyecan veriyor mu, şirketin her parçası bu eğitimde hissediliyor mu?
KALIR:     Ekip arka arkaya zıplayınca gülümsetiyor, oyuncu duraklarda düşünüyor, bitince öbür seçimlerle yeniden başlıyor.
ÇÖPE:      Durakta hep ilk göze çarpana basılıyor ya da iki farklı geçmiş aynı oyun gibi geliyor.
SONUÇ:     1. tur: "tam anlamadım mantığını, başta tam göstermiyor, yeterince juicy değil".
           Öğretici ve his baştan yapıldı.
           2. tur: "oyunun core eğlenceli bence artık. bunun üstüne mekanik inşa etmek daha keyifli olabilir".
           Puan anlaşılmamıştı, rakiple yan yana gösterildi. 3. tur (mekanikler) henüz oynanmadı.
```

## Tek kural
Eğitim, modelin soldan sağa yediği bir boncuk dizisidir. Boncuğun **değeri** akla, **rengi** karaktere gider. Şirketteki her şey yalnız bu diziye dokunur.

| Şirkette | Şeritte |
|---|---|
| Veri (iki kaynak seçilir) | Boncukların rengi; forum şeridi uzatır |
| Sunucu | Şerit 6 boncuk uzar, arada masa açılır |
| Çalışan | Tek bir kuralı var: şu geçince şunu yapar. Zam kuralı büyütür |
| Eski model | Kendi renginden boncuk katar |
| Olaylardaki seçim | Kimin gelebileceği, hangi tekliflerin çıkacağı |

## İlk model: elinle öğren
İlk oyunda ekran boş açılır, her şey tek tek gelir (mekanik penceresindeki "Her şeyi sıfırla" ya da adresteki `?ogren` yeniden oynatır):
1. Boncuğa dokunup beş tanesini kendin yedirirsin: sayı akıl, renk karakter.
2. Bayram olayından gelen kişi kuralını tek boncuk dizisinde gösterir.
3. İlk müşteri gelir; altın halkalı boncuk para demektir.
4. İki teklif: biri sayıyı, biri parayı büyütür.

Müşteri ve veri seçimi 2. modelde, korsan kitap 3., eski modelin satışı 4. modelde açılır.

## His (`his.js`)
Üç kademe: boncuk yendi (küçük), biri zıpladı (orta), sayı patladı ya da puan indi (büyük). Etki, boncuğun toplam içindeki payıyla büyür. Zincir uzadıkça nota yükselir, sayı ısınır. Çalışanın kuralı doldukça boncukları yanar, geri sayımı azalır; zıplamadan önce belli olur. Ses kapatılabilir; "hareketi azalt" ayarında sarsıntı ve parçacık yoktur.

## Mekanikler (açılıp kapanır)
Oyunun başında ya da modeller arasında sağ üstteki elden seçilir. Biri açıkken **elin şerittedir**: eğitim başında ve iki durakta iki boncuğu tutup başka yere koyarsın (teklifli durak üçten ikiye iner).

| Mekanik | Kural |
|---|---|
| Kaynaşma | Yan yana üç ya da daha çok aynı renk tek boncuk olur, toplamı ikiye katlanır. Bora kaynaşanı daha çok katlar |
| Damak tadı | Model kendi huyunun rengini iki kat yer, tersini tükürür (turuncu ↔ mor, mavi ↔ pembe) |
| Gözü olan | SohbetGPT gördüğü en büyük boncuğa göz koyar, 5 boncukta bir uzanır. Önce sen yersen ıskalar |

Ölçüm (14 oyun, el kullanan 4 oyun; kaç model yaşadı):

| | elini kullanan | teklifi tartan | hep büyük sayı | rastgele teklif |
|---|---|---|---|---|
| Kaynaşma | 14,3 | 11,4 | 10,1 | 6,8 |
| Damak | 10,8 | 11,7 | 9,3 | 7,7 |
| Gözü olan | 10,5 | 11,3 | 9,6 | 7,5 |
| Üçü birden | 16,0 | 14,1 | 13,0 | 7,2 |

El en çok kaynaşmada iş görüyor; damak ve rakip tek başına açıkken elin farkı ölçülemedi. Az oyun olduğu için sayılar kabadır.

## Puan
Puan yalnız toplam akla bakar: seninki rakibinkine eşitse 5. Rakip her modelde 1,75 kat büyür, sayısı ancak yayından sonra görünür. Renk puanı değil parayı belirler.

## Bir model
1. **Kim için?** Her müşteri tek rengin parasını verir.
2. **Ne okusun?** İki kaynak.
3. **Eğit:** şerit akar, üç kez durur. Üç teklif gelir, hepsi şirketten. Dokununca şeride ne olacağı görünür.
4. **Yayın:** müşterinin rengi paraya, bütün akıl yorumlara ve itibara döner. İtibar sonraki fiyatları yükseltir.
5. **Şirket:** sunucu, işe alma, zam. Akıl her modelde ucuzlar, gider artar. Kasa iki model üst üste ekside kalırsa oyun biter.

## Geçmiş
- **Bayram:** köye gidersen Ozan ekibe, babaannenin defteri tekliflere girer. Çalışırsan Defne gelir, Ozan hiç gelmez.
- **Korsan kitap:** indirirsen morlar büyür, arşiv teklifi açılır, onu iki kez kullanınca avukat bir durağı yer. Silersen Elif iş arar, yoksa hiç gelmez.
- **Eski model:** satarsan para, tutarsan ekipte yer.

## Ölçüm
Bot insandan çok iyi hesaplar: her teklifi sonuna kadar oynatıp bakar. Yalnız ezber taktik olup olmadığını söyler. 24'er oyun, en çok 16 model.

| Oyuncu | Ortalama model |
|---|---|
| Hepsini tartar | 13,6 |
| Hep en büyük sayıyı seçer | 13,1 |
| Şirketine hiçbir şey almaz | 9,2 |
| Teklifleri rastgele seçer | 8,1 |
| Müşteri ve veriyi rastgele seçer | 6,9 |
| Her şeyi rastgele yapar | 3,9 |

- 432 durakta en büyük sayıyı veren teklif, anların %28'inde en çok parayı vermiyor; o anlarda ortalama kayıp %33. İlk kurguda bu oran %3'tü.
- Aynı oyuncu, aynı şans, yalnız üç olaydaki seçim farklı: köy + korsan + satış yolunda modellerin %85'i ukala; çalışma + silme + tutma yolunda %58'i efendi, %27'si alıngan. Uzunlukları yakın (15,9 ve 15,4 model).

`node olcum/bot.js 24` · `node olcum/bot.js karar 16` · `node olcum/gecmis.js 16`

## Bilinen zayıf yerler
- "Hep en büyük sayı" ezberi, tartan bota çok yakın yaşıyor.
- Ağzı bozuk (turuncu) karakter botlarda nadiren kazandırıyor; turuncu daha çok yakıt oluyor.
- Babaannenin defteri para getirmiyor, yalnız itibar; bot neredeyse hiç seçmiyor.
- Teklif havuzu ilk modelde küçük, iki durakta aynı kişi çıkabiliyor.
- Hiçbir şey almadan da uzun süre yaşanabiliyor.
- Haftalar, yan iş, aile ve ofis yok.
