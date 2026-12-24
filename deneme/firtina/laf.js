/* Sözler. Hiçbiri olay değildir; motorda olan bir şeyin üstüne söylenir. */
const AD=['Zeki','Zeki 2','Zeki 2 Yeni','Zeki 2 Yeni (Son)','Zeki 3','Zeki 3 Son Hali','Zeki 3 Son Hali 2','Zeki Gerçekten Son','Zeki 4 Bu Sefer Oldu','Zeki 4 Kopyası','Zeki 5','Zeki 5 Dokunma'];
const adi=n=>AD[n-1]||'Zeki '+(n-6);
const RAKIP=['SohbetGPT','SohbetGPT 4','SohbetGPT 5 Hakiki'];
const LAF={
 soylenti:[['kaan','Ultman bu aralar çok gülümsüyor. Hiç hoşuma gitmedi.'],['jen','Bütün kartları biri topladı. Kim, söyleyemem. Ceketim güzel mi?'],['hala','Televizyonda "çok büyük bir şey geliyor" dediler. Ben de ekmek aldım.']],
 patladi:[['kaan','Kullanıcı artınca böcekler de tanışmış.'],['hala','Fişini çekip taktın mı evladım?'],['kaan','Bir kullanıcıya "sen kimsin" demiş. Üç saat boyunca.'],['hala','Komşunun kızı "sizinki yine gitti" dedi. Ben de "gelir" dedim.']],
 sira:[['kaan','Kapıda sıra var. Biri çay istedi.'],['hala','Sıra apartmanın dışına taşmış. Düğün mü var?'],['kaan','Beklerken birbirleriyle arkadaş olmuşlar. Ayrılıp gidiyorlar.']],
 eskidi:[['kaan','Biri "öbür uygulamaya bakıp geleceğim" dedi. Gelmedi.'],['hala','Senin şeyi sildim, yerim dolmuştu. Darılma.']],
 yorgun:[['hala','Pazar kahvaltısında sandalyene kedi oturdu. Kimse kaldırmadı.']],
 dondu:[['hala','Kabına dolma koydum. Kabı geri getir.']],
 kira:[['kaan','Ev sahibi aradı. Garajın "konumu çok iyi"ymiş artık.']],
 sicrama:[['kaan','Çizgi zıplamadan önce titredi mi, bana mı öyle geldi?']],
 sahte:[['kaan','Titredi, titredi, hiçbir şey olmadı. Benim tez gibi.']],
 alinan:['"Stajyer değilim, kurucu mühendisim" dedi. Olur dedik.','İlk gün. Kendi sandalyesini getirmiş.','Özgeçmişinde "çok kahve içerim" yazıyor. Doğruymuş.']
};
const YORUM={
 ilk:['Garajdan çıkmış, belli. Ama çalışıyor.','Selam yazdım, selam yazdı. Etkilendim.'],
 bomba:['Annem kullanıyor. Annem televizyonu açamıyor.','Eski sevgilimin mesajını yorumlattım. Haklıymışım.','Patronuma benim yerime cevap verdi. Zam aldım.','Ödevimi yaptı, bir de "kolay gelsin" dedi.'],
 iyi:['Kuzenimden zeki. Kuzenim mühendis.','Fatura itirazı yazdırdım, 40 lira geri geldi.','Yemek tarifi istedim, yemek oldu.','Halı saha kadrosunu kurdu. Yine yenildik ama kadro iyiydi.'],
 eh:['Eskisinin aynısı ama logosu dönüyor.','Notlarda "iyileştirmeler" yazıyor. Nerede?','Bir şey değişmiş. Bulamadık, ödülü var mı?'],
 kotu:['Rakibine sordum, "silebilirsin" dedi.','Bunu beklerken askere gidip geldim.','İki artı iki sordum, "harika bir soru" dedi.'],
 kendi:['Önceki daha iyiydi. Öncekini geri verin.','Güncelledim, benimle küstü.'],
 kirli:['Bana sürekli Hüseyin diyor. Ben Hüseyin değilim.','Selam yazdım, Roma tarihini anlattı.','Başkenti sordum, "sence?" dedi.','İkinci kez sorunca alınıyor.']
};
