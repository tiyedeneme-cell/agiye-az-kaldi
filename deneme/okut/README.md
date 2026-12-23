# Ne okursa o olur: model geliştirme prototipi

**Yeni bir oyun değil, atılabilir bir prototip.** Asıl oyunun dosyalarını değiştirmez. `deneme/firtina` beğenildikten sonra yapıldı.

**Neden:** Üç fırtına'da kararlar makine ve çalışan paylaştırmaktı. İkisi de asıl oyunun başka mekanikleri (Sunucu, Ekip), burada tekrar edemez. Bu ekranın kararı modelin kendisiyle ilgili olmalı.

**Soru:** "Sıradakini mi okutayım, yayınlayayım mı?" 5–10 dakika tutan bir karar mı?

## Kurallar

- Model sırayla okur. Her okuma kafasının boş yerinin bir kısmını doldurur; doldukça az işler, aynısı tekrar okununca daha az işler.
- **İz kalır:** forum → rezalet, korsan kitap → dava, rakip cevabı → taklitçilik. Okunan geri alınmaz.
- **Kişilik:** aklının en az %42'si nereden geldiyse modelin kişiliği odur ve yayındayken kuralı değiştirir (memur, laf sokan, duygusal, hoca, taklitçi).
- **Kombolar (`kombo.js`):** peş peşe okunan iki ya da üç şey kafada birleşir. 19 kombo sabittir ve anlamlıdır (forum + elle düzelt = Terbiye gördü). Bulununca adı çıkar, yayındaki kuralı değiştirir; bir modelde son kombo geçerlidir. Dördünün sonucu kötüdür ya da bedellidir.
- **İpucu:** eksik kombo varsa Kaan modelin derdini söyler ("Laf sokuyor ama dayanağı yok"), cevabı söylemez. İpuçları ve bulunanlar Kaan'ın defterinde oyunlar arasında kalır (`okut-defter-1`).
- **Bıkma:** aynı huy son üç yayında kaç kez çıktıysa büyüme o kadar kez ×0,45 olur. Tek tarife yapışmayı bu kırar.
- **Dava** olunca ya ödersin ya kitapları unutturursun, model akıl kaybeder.
- Üç fırtına durur. Okuma seçilmemişse zaman bekler.

## Asıl oyundaki karşılığı

Okuma = veri seti işi (🕐 saat, ekip hızlandırır). Okuma hızı = ⚙️ makineler. Kafanın büyüklüğü = model boyu. Fırtına = SohbetGPT günü ve sonraki rakipler. Yeni kategori ya da çubuk yok.

## Ölçüm

`node olcum/bot.js` (`node olcum/bot.js 120 bilen`: bütün komboları bilen) · `node olcum/tarif.js` · `node olcum/catal.js` · `node olcum/durum.js`

**Kombolardan sonra:** sabit 1512 tariften en iyisi 713 kullanıcı (6 oyun ortalaması), dört tarif dönüşümlü 1384 (40 oyun). Komboları bilen "duruma göre" botu 517, bilmeyen 250. Rastgele okutan, modele üç okuma veren acemi %60 ayakta kalır ve ilk oyunda 8 kadar kombo bulur (son dört üçlüden önce ölçüldü). Yukarıdaki `durum.js` sayıları kombolardan öncedir.

- Aynı an kopyalanıp dört okuma ayrı ayrı oynatıldı (723 an, seçim ve tartma ayrı geleceklerde): hep aynısını seçmek 991–1036 puan, duruma göre seçmek 1109, en kötüyü seçmek 927. Ezber seçenek yok.
- **Bilinen zayıf yerler:** oyun boyunca tek kişiliğe bağlı kalan bot da ayakta kalıyor; para 50. haftadan sonra bollaşıyor. Eğlenceli olup olmadığını bot ölçemez.
