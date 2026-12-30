# Nesil

Ana oyunun yeni çekirdeği için oynanır deneme. Kendi başına açılır: `deneme/nesil/index.html`. Ana oyuna dokunmaz.

**Soru:** Tek bir makine havuzunu bugünün müşterisi ile yarının modeli arasında bölmek, rakibin ne zaman geleceğini bilmeden, düşündüren bir oyun oluyor mu?

## Kurallar

- Makine ya **müşteriye** bakar (para) ya **eğitime** çalışır (sıradaki nesil). Dokununca yer değiştirir. Müşterisi olmayan makine boş durur, müşteri çoksa bekleyen gider.
- Yeni model ilk haftalarda çok ilgi görür (×3,2), sonra söner (×0,25). Puan (GDT gibi üç yorumcu) modelin bütün ömrünün gelirini belirler.
- Eğitim en azı geçince istediğin an çıkarırsın. Beklersen puan artar, getirisi azalır. Puan yazmaz, modelin cevaplarından anlaşılır.
- **Yeni nesli kim çıkarırsa çıkarsın eskisi ölür** (müşteri ×0,4, iki nesil geri ×0,07). İlk çıkaran rakip yetişene kadar ×1,5 müşteri alır. Geride kalanın eğitim işi −%40.
- Rakibin tarihi gizli. Ultman çoğu zaman doğru söyler, Elron sürekli "haftaya" der, DeepSink hiç haber vermez.
- Her modelden sonra üç karttan biri: hep bir artı, bir eksi, geri alınmaz.
- Yatırımcı o anki gelire göre para verir, gelirin %8'ini kalıcı alır. Kasa boşalınca ya yatırımcı ya makine satışı.
- 8. nesil AGI. Oyuncuya önceden söylenmez.

## Ölçüm

`cd deneme/nesil`, sonra: `node olcum/arama.js` (sabit ile düşünen), `node olcum/kart.js 0..3` (kartlar), `node olcum/yatirim.js` (yatırım zamanı), `node olcum/izgara.js`, `node olcum/bot.js 200 0`.

| Oyuncu | AGI'yi ilk yapma |
|---|---|
| Gelişigüzel sabit oynayan | %0–1 (yarısı batar) |
| En iyi tek formül | %10–27 |
| Duruma bakan | %59–82 |

Aralıklar iki ayrı aramadan (her biri 300 yeni oyun). Kartların hiçbiri açık ara iyi değil. Yatırım: bir payı zirvede satmak iyi (%75, hiç satmayan %68), ilk fırsatta satmak kötü (%59), dördünü birden satmak batırıyor (%0).

## Bilinenler

- Botlar dengenin tek formülle çözülmediğini gösterir, eğlenceli olduğunu göstermez.
- Aile, itibar, çalışan, araştırma ve ürün bu denemede yok. Çekirdek sınansın diye bilerek dışarıda.
- Gerçek telefonda denenmedi.
