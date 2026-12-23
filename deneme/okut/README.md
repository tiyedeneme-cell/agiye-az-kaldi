# Ne okursa o olur: model geliştirme prototipi

**Yeni bir oyun değil, atılabilir bir prototip.** Asıl oyunun dosyalarını değiştirmez. `deneme/firtina` beğenildikten sonra yapıldı.

**Neden:** Üç fırtına'da kararlar makine ve çalışan paylaştırmaktı. İkisi de asıl oyunun başka mekanikleri (Sunucu, Ekip), burada tekrar edemez. Bu ekranın kararı modelin kendisiyle ilgili olmalı.

**Soru:** "Sıradakini mi okutayım, yayınlayayım mı?" 5–10 dakika tutan bir karar mı?

## Kurallar

- Model sırayla okur. Her okuma kafasının boş yerinin bir kısmını doldurur; doldukça az işler, aynısı tekrar okununca daha az işler.
- **İz kalır:** forum → rezalet, korsan kitap → dava, rakip cevabı → taklitçilik. Okunan geri alınmaz.
- **Kişilik:** aklının en az %42'si nereden geldiyse modelin kişiliği odur ve yayındayken kuralı değiştirir (memur, laf sokan, duygusal, hoca, taklitçi).
- **Eşler:** her oyunda birbirini tamamlayan üç okuma çifti vardır. Buluşunca çizgi sıçrar. Çizgi titriyorsa okuduğunun bir eşi eksiktir. Çiftler her oyunda değişir.
- **Dava** olunca ya ödersin ya kitapları unutturursun, model akıl kaybeder.
- Üç fırtına durur. Okuma seçilmemişse zaman bekler.

## Asıl oyundaki karşılığı

Okuma = veri seti işi (🕐 saat, ekip hızlandırır). Okuma hızı = ⚙️ makineler. Kafanın büyüklüğü = model boyu. Fırtına = SohbetGPT günü ve sonraki rakipler. Yeni kategori ya da çubuk yok.

## Ölçüm

`node olcum/bot.js` · `node olcum/catal.js` · `node olcum/durum.js`

- Aynı an kopyalanıp dört okuma ayrı ayrı oynatıldı (723 an, seçim ve tartma ayrı geleceklerde): hep aynısını seçmek 991–1036 puan, duruma göre seçmek 1109, en kötüyü seçmek 927. Ezber seçenek yok.
- **Bilinen zayıf yerler:** oyun boyunca tek kişiliğe bağlı kalan bot da ayakta kalıyor; para 50. haftadan sonra bollaşıyor. Eğlenceli olup olmadığını bot ölçemez.
