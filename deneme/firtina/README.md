# Üç fırtına: çekirdek döngü prototipi

**Bu yeni bir oyun değil, atılabilir bir prototip.** Asıl oyunun hiçbir dosyasını kullanmaz ve değiştirmez.

**Soru:** Kaynağı nereye koyacağın ve modeli ne zaman çıkaracağın, 5–10 dakika boyunca tutan bir karar mı?

**Bitiş kuralı:** Oynayınca sıkıcıysa üstüne bir şey eklenmez, silinir. Tutarsa döngü asıl oyuna sıfırdan yazılır.

## Üç mekanik, yazılmış olay yok

| Mekanik | Kural | Doğurduğu olay |
|---|---|---|
| Makine havuzu | Bir makine ya eğitir ya kullanıcıya bakar | Sıra uzar, gelir düşer, sıradaki model gecikir |
| Böcek | Eğitim ve büyüme böcek bırakır; böcek × kullanıcı birikince çöker | Çökme, bir hafta kapalı |
| Beklenti | Dünya ilerler, kendi rekorun da çıtayı yükseltir | Hayal kırıklığı, eskime, kullanıcı erimesi |

Üstlerinde bir baskı var: üç fırtına. Yaklaştığı bulutlardan hissedilir, ne zaman ve ne kadar sert olduğu gösterilmez. Hafta sonu, evden ödünç alınan zamandır.

Eğitim eğrisi yükselir, düzleşir, bazen sıçrar. Sıçramadan önce titrer, bazen boşuna titrer. Oyuna anlatılmaz, oyuncu öğrenir.

## Ölçüm

`node olcum/bot.js` · `node olcum/insan.js` · `node olcum/catal.js`

- Aynı anda "şimdi çıkar" ve "bekle": eğri düzken beklemek %57 iyi, %35 kötü; titrerken %82 iyi, %14 kötü.
- Oynayışa göre ayakta kalma: dikkatli %100, orta %92, dalgın %31, çok dalgın %2.
- Botlar kararın önemli olduğunu gösterir, eğlenceli olduğunu göstermez.

**Bilinen zayıf yer:** hafta sonu kararı ve fırtınayı bekleyip beklememek sonucu az değiştiriyor.
