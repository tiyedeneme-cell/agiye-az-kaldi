# Ağaç ve kombolar (prototip)

`deneme/okut` üstüne kurulu. Sınadığı soru: **bugünkü modeli mi beslersin, yarınki hamleyi mi açarsın?**

Oynamak için `deneme/agac/index.html` (adres sonuna `?t=5` aynı dünyayı verir).

## Kurallar
- Haftan tek işe gider: modele okut, ağaçta bir konu çalış ya da yan iş yap. Zaman yalnız iş varken akar.
- Ağaç puan vermez. Her konu ya rafa kart koyar ya da yeni bir hamle açar. Çalışılamayacak konu görünmez.
- Raf altı kart alır. Fazlası depoda durur, yeni model başlarken seçilir.
- Bir şey üst üste modellerde okutulursa bayatlar (×0,82), bir model dinlenince toparlar.

| Yeni okuma | Yeni kafa | Yeni hamle |
|---|---|---|
| Türkçe öğret → Aile grubu | Deneme sınavı → yayından önce kaç kişi geleceği | Canlı yama → yayındaki modele okut |
| İnce ayar → Elle düzelt | Uzun hafıza → üçlü kombolar | Damıtma → bir kombo miras kalır |
| Beğeni düğmesi → Kullanıcıya sor | İkinci düşünce → son okuduğunu unuttur | İki model birden → eskisi de yayında kalır |
| Göz tak → Video | Kendini geliştiren model → kendisi seçer, geri dönüşü yok | |

Ağaç dışından gelenler: Korsan kitap (ilk yayın), Rakip cevabı (SohbetGPT günü), Lisanslı kitap (dava ödenince ya da ünlenince).

## Dosyalar
`kombo.js` 34 kombo · `motor.js` kurallar · `laf.js` sözler ve konular · `oyun.js` ekran · `gok.js` gökyüzü · `toon.js` portreler

## Ölçüm
`node olcum/bot.js 100` · `node olcum/ayar.js '<ayar kodu>' 60 '<bot, bot>'` · `node olcum/dokum.js`

100'er oyun, en yüksek kullanıcı (ekranda ×10): ağaçsız 668 · kafa 708 · hamle 777 · karma 828 · okuma 869 · kendi seçsin 558 · önce bütün ağaç 487. Rastgele okutan acemi yüzde 41–46 ayakta kalıyor. Botlar deneme sınavını ve unutturmayı kullanmaz; bu iki konunun değeri ölçülmedi.
