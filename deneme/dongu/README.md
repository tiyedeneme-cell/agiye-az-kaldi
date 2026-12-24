# Bir hafta daha: çekirdek döngü denemesi

Atılabilir prototip, asıl oyunun hiçbir dosyasını kullanmaz ve değiştirmez.

```text
SORU:      Oyuncu her hafta "bir hafta daha mı, yeter mi" diye gerçekten tartıyor mu?
FİİL:      Okut.
KALIR:     Açıklama yapılmadan ilk dakikada okutuyor, "kafayı yedi" anında ses çıkarıyor, bitince kendiliğinden yeniden başlıyor.
ÇÖPE:      Kararı düşünmeden veriyor ya da eğlenmesi için yeni bir sistem eklemek gerekiyor.
SONUÇ:     Henüz bir insan oynamadı.
```

## Döngü
- **Hafta (saniyeler):** masadaki üç şeyden birini okut · yan iş yap · yayınla. Okutmak akıl verir, bazısı zara kırmızı yüz ekler. Her okumada zar atılır; kırmızı gelirse model kafayı yer, yayınlanmamış akıl ve kombolar gider. Yan iş para getirir, bir kırmızı siler ama akıl vermez.
- **Model (dakikalar):** yayınladığın akıl senindir. Yorumlar tek tek gelir, puan en son. Kullanıcı gelir, dünya ilerledikçe gider.
- **Şirket (oyunun tamamı):** kazandığın parayla aldığın her şey haftalık kararı değiştirir.

| Alım | Kararı nasıl değiştirir | Asıl oyundaki yeri |
|---|---|---|
| Sunucu | her okuma daha değerli, kaybetmek de | Sunucu |
| Defne | haftada bir kırmızı siler | Ekip |
| Kuzen Ozan | masaya dördüncü seçenek | Ekip |
| Eski modelin | her hafta kendi seçtiği bir şeyi de okutur | Sunucu (agent) |
| Yedek disk | kafayı yerse yarısı kalır | Sunucu |

## Nereden geldi
- Uma Musume'nin antrenmanı: her tur değişen seçenekler, yorgunlukla artan görünür hata ihtimali. Burada yorgunluk = kırmızı yüz.
- `deneme/okut`: kartlar, 19 kombo, ipuçları, yüzler. Orada iki okumadan sonra doğru kartı bir daha okutmak anların yüzde 82'sinde kazandırıyor, 9'unda kaybettiriyordu (`deneme/okut/olcum/gerilim.js`, 16 hafta sonrası). Elindekini kaybedemiyordun.
- Yayın sahnesi: Game Dev Tycoon'daki tek tek gelen eleştiriler.

## Ölçüm
Bot insan değildir; yalnız ezber taktik olup olmadığını söyler.

| Oyuncu | 64 hafta ayakta | Ortalama kullanıcı |
|---|---|---|
| Hiç riske girmez | %0 | 4.600 |
| En çok 1 kırmızı | %81 | 29.000 |
| En çok 2 kırmızı | %65 | 24.500 |
| En çok 3 kırmızı | %48 | 20.600 |
| Duruma göre tartar | %78 | 33.500 |
| Gözü kapalı (üç okut, yayınla) | %0 | 4.100 |

561 anda en iyi hamle: %62 okut, %25 yan iş, %13 yayınla. Anların %56'sında en iyi iki hamlenin farkı yüzde 7'den az.
Dönem dönem (`olcum/donem.js`): zarlı okuma başta %80, sonda %69; ortalama kırmızı 1,2 → 1,6. Zar oyunun sonuna kadar sürüyor.

`node olcum/bot.js 150` · `node olcum/bot.js karar 0 4` · `node olcum/donem.js 80`

## Bilinen zayıf yerler
- "En çok 1 kırmızı" ezberi, tartan bota yakın ayakta kalıyor (daha küçük kalarak).
- 40. haftadan sonra botlar yan işe hiç gitmiyor; o dönemde seçim ikiye iniyor.
- Aile, itibar, inanç, ofis ve olaylar yok.
