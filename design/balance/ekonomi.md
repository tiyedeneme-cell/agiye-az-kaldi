# Ekonomi hedefleri (Deney 13)

Ölçüm: `node tools/sim_ekonomi.js ozet 104` (2 yıl) ve `F=Odaklı node tools/sim_ekonomi.js ozet 208` (4 yıl), 12 tohum.

## Hedefler

| # | Hedef | Ölçü |
|---|---|---|
| E1 | Garajda yaşam gideri 1.260 $/ay (~290 $/hf). Tam zamanlı başlangıç yan işi bunun ~2 katı verir: hayatta tutar, büyütmez. | Başlangıç işleri 11–16 $/saat |
| E2 | Hiçbir yan iş aynı basamaktakilerin 3 katından fazla saat ücreti vermez. İyi ödeyen iş 🗣️ ya da 🧠 ister ve her ay garanti gelmez. | 11–16 → 30 → 40–45 $/saat |
| E3 | Fiyatta baskın seçenek yok: aynı ürün için ücretli ile ücretsiz+Pro'nun haftalık geliri ±%30 içinde. Fark kullanıcı sayısı (yatırımcı şartı) ve sunucu yükünde. | Mart 2027, puan 9,5, büyük: 70 bin / 84 bin $/hf |
| E4 | Kullanıcı makine ister: 👥 başına yük bulutta ayda ~0,25 $. Büyüyen gelirin gideri de büyür. | `needTF` ×4 |
| E5 | Rakip ilerledikçe ürünün göreli puanı erir; güncellemeyen ürün geriler. | puan × (çıkış günü en iyi rakip / bugünkü en iyi rakip) |
| E6 | Kararlar fark yaratır: 4 yılda odaklı oyuncu rastgele oyuncunun en az 10 katı kasa yapar; rastgele oyuncu çoğunlukla ayakta kalamaz. | aşağıdaki tablo |
| E7 | Tek başına para basan yol yok: 4 yılda odaklı oyuncu milyonlara emeksiz çıkmaz. | önce 13,8–22,6 Mn $, şimdi 61–222 bin $ |

## Ölçüm (4 yıl, 12 oyun)

| Strateji | Önce | Deney 13 |
|---|---|---|
| Odaklı: sohbet, doğru odak, ücretli, yatırımcı | 13,8 Mn $, iflas 1/12 | 61 bin $, iflas 0/12 |
| Odaklı, ücretsiz+Pro | 22,6 Mn $, iflas 7/12 | 222 bin $, iflas 3/12 |
| Rastgele her şey | 66 bin $, iflas 1/12 | 4 bin $, iflas 6/12 |
| Rastgele, hep ücretli | 166 bin $, iflas 0/12 | 7 bin $, iflas 5/12 |
| Rastgele, yan iş yok | iflas 12/12 (8. ay) | iflas 12/12 (8. ay) |

## Açık kalanlar

- Ücretsiz (reklamlı) fiyat hep kötü: kullanıcı başı 0,04 $ gelir, ~0,25 $ sunucu yükü. Bir amacı olmalı (bilinirlik?) ya da kalkmalı.
- Erken makine yatırımı (garajda 2 kasa) 12 oyunun 8'inde 5. ayda batırıyor; makine kendini ancak kirayla ve yavaş ödüyor.
- Model API'si Perde 1'de az kazandırır (🧠 16 ile ~35–100 👥 × 1,5 $). Bu bilerek: Perde 1'in hedefi para değil, SohbetGPT gününe iyi bir modelle gelmek.
