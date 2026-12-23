# Ne okursa o olur: model geliştirme prototipi

**Yeni bir oyun değil, atılabilir bir prototip.** Asıl oyunun dosyalarını değiştirmez. `deneme/firtina` beğenildikten sonra yapıldı.

**Neden:** Üç fırtına'da kararlar makine ve çalışan paylaştırmaktı. İkisi de asıl oyunun başka mekanikleri (Sunucu, Ekip), burada tekrar edemez. Bu ekranın kararı modelin kendisiyle ilgili olmalı.

**Soru:** "Sıradakini mi okutayım, yayınlayayım mı?" 5–10 dakika tutan bir karar mı?

## Kurallar

- Model sırayla okur. Her okuma kafasının boş yerinin bir kısmını doldurur; doldukça az işler, aynısı tekrar okununca daha az işler.
- **İz kalır:** forum → rezalet, korsan kitap → dava, rakip cevabı → taklitçilik. Okunan geri alınmaz.
- **Kişilik:** aklının en az %42'si nereden geldiyse modelin kişiliği odur ve yayındayken kuralı değiştirir (memur, laf sokan, duygusal, hoca, taklitçi).
- **Kombolar (`kombo.js`):** peş peşe okunan iki ya da üç şey kafada birleşir. 19 kombo sabittir ve anlamlıdır (forum + elle düzelt = Terbiye gördü). Kombolar modelde birikir. İkilinin tek ödülü vardır, üçlünün iki: gelen kişi, gitmeyen kişi, para, akıl ya da silinen risk.
- **Ödül dili:** "×1,4" yazmaz, "10 yerine 14 kişi gelir" yazar. Yayında önce akıl, sonra her kombo kendi payını sırayla öder (`+132`, `+480 $/hf`); fırtınada kalkanın tuttuğu kişi yazar. Dökümün toplamı sonuca eşittir (`olcum/dokum.js`).
- **İpucu:** eksik kombo varsa Kaan modelin derdini söyler ("Laf sokuyor ama dayanağı yok"), cevabı söylemez. İpuçları ve bulunanlar Kaan'ın defterinde oyunlar arasında kalır (`okut-defter-1`).
- **Alışma:** kişilik ya da kombo son üç yayında kaç kez çıktıysa ödülü o kadar kez yarılanır. Cezası yarılanmaz.
- **Bir daha oynatan şeyler:** döküm, kişisel rekor, defterde boş kareler, "Yarım kaldı" ipucu. Hepsi doğru bilgidir. Sahte "az kaldı", geri sayım, seri bozma cezası ve gizli şans ikramiyesi bilerek yok; sonuncusu komboların mantığını da bulandırırdı.
- **Dava** olunca ya ödersin ya kitapları unutturursun, model akıl kaybeder.
- Üç fırtına durur. Okuma seçilmemişse zaman bekler.

## Asıl oyundaki karşılığı

Okuma = veri seti işi (🕐 saat, ekip hızlandırır). Okuma hızı = ⚙️ makineler. Kafanın büyüklüğü = model boyu. Fırtına = SohbetGPT günü ve sonraki rakipler. Yeni kategori ya da çubuk yok.

## Ölçüm

`node olcum/bot.js` (`node olcum/bot.js 120 bilen`: bütün komboları bilen) · `node olcum/tarif.js` · `node olcum/dokum.js` · `node olcum/catal.js` · `node olcum/durum.js`

**Kombolar birikince:** sabit 1512 tariften en iyisi 773 kullanıcı (motorun birimi; ekranda 10 katı görünür, 6 oyun ortalaması). En iyi bot komboları bilirse 1086, bilmeden başlarsa 919. Modele hep aynı sayıda okutan bot: 2 okuma %16 ayakta, 4–6 okuma en iyi, 7 okuma %49 (kira son kez yumuşatılmadan ölçüldü). Rastgele okutan acemi %41 ayakta kalır, ilk oyunda 8 kadar kombo bulur. `durum.js` sayıları kombolardan öncedir.

- Aynı an kopyalanıp dört okuma ayrı ayrı oynatıldı (723 an, seçim ve tartma ayrı geleceklerde): hep aynısını seçmek 991–1036 puan, duruma göre seçmek 1109, en kötüyü seçmek 927. Ezber seçenek yok.
- **Bilinen zayıf yerler:** oyun boyunca tek kişiliğe bağlı kalan bot da ayakta kalıyor; para 50. haftadan sonra bollaşıyor. Eğlenceli olup olmadığını bot ölçemez.
