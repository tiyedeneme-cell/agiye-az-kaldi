/* Sözler. Hiçbiri olay değildir; motorda olan bir şeyin üstüne söylenir. */
const AD=['Zeki','Zeki 2','Zeki 2 Yeni','Zeki 2 Yeni (Son)','Zeki 3','Zeki 3 Son Hali','Zeki 3 Son Hali 2','Zeki Gerçekten Son','Zeki 4 Bu Sefer Oldu','Zeki 4 Kopyası','Zeki 5','Zeki 5 Dokunma'];
const adi=n=>AD[n-1]||'Zeki '+(n-6);
const RAKIP=['SohbetGPT','SohbetGPT 4','SohbetGPT 5 Hakiki'];
const RENK={viki:'#f3efe4',forum:'#ff8a4c',dizi:'#ff7fb2',kitap:'#a98bff',rakip:'#45d6a0',elle:'#ffd04f',aile:'#ff9c9c',sor:'#7fd0ff',video:'#c6e36b',lic:'#d9b98a',gizli:'#9aa7bd'};
const OAD={viki:'Vikipedi',forum:'Forumlar',dizi:'Dizi altyazısı',kitap:'Korsan kitap',rakip:'Rakip cevabı',elle:'Elle düzelt',aile:'Aile grubu',sor:'Kullanıcıya sor',video:'Video',lic:'Lisanslı kitap'};
const KAD={viki:'Memur gibi',forum:'Laf sokuyor',dizi:'Çok duygusal',kitap:'Hoca kesildi',rakip:'Taklitçi',aile:'Aileden biri',sor:'Herkese hak veriyor',video:'Her şeyi görmüş',yok:'Karışık bir tip'};
const LAF={
 soylenti:[['kaan','Ultman bu aralar çok gülümsüyor. Hiç hoşuma gitmedi.'],['jen','Büyük bir şey geliyor. Ne, söyleyemem. Ceketim güzel mi?'],['hala','Televizyonda "çok büyük bir şey geliyor" dediler. Ben de ekmek aldım.']],
 eskidi:[['kaan','Biri "öbür uygulamaya bakıp geleceğim" dedi. Gelmedi.'],['hala','Senin şeyi sildim, yerim dolmuştu. Darılma.'],['kaan','Dünya ilerledi, bizimki hâlâ geçen ayı anlatıyor.']],
 rezalet:[['kaan','Bakana "hocam sen dur bi" demiş.'],['hala','Komşunun kızına "boş yapma" demiş. Komşu bana baktı.'],['kaan','Şikâyet yazana "ağlama" yazmış. Forumdan öğrenmiş.']]
};
const YORUM={
 viki:['Selam yazdım, "selamın tarihi" diye başladı.','Doğum günümü kutladı. Kaynak gösterdi.','Doğru söylüyor ama uyuyakaldım.'],
 forum:['Soru sordum, "önce arama yap" dedi.','Bana "hocam" diyor, sonra laf sokuyor. Bayıldım.','Fotoğrafıma "eh işte" dedi. Arkadaşlarıma da attım.'],
 dizi:['Nasılsın dedim. "Bunu bana sen mi soruyorsun?" dedi.','Kapatıyordum, "git, zaten herkes gidiyor" dedi. Kapatamadım.','Fatura sordum, arkadan müzik girdi sandım.'],
 kitap:['Tarif istedim, önsözle başladı.','Cevabı üç cilt. Param helal olsun.','Yanlış yazdım, not kırdı.'],
 rakip:['Adını sordum, "Sohbet..." deyip öksürdü.','Rakibin aynısı ama daha mahcup.','"Ben özgün bir modelim" dedi. Sormamıştım.'],
 aile:['Üşüdün mü diye sordu. Temmuzdayız.','Maaşımı sordu. Söyledim, beğenmedi.','Cuma mesajı attı. Perşembeydi.'],
 sor:['Haklısın dedi. Daha bir şey söylememiştim.','"Bu fikir çok cesur" dedi. Ekmek alacaktım.','Yanlış yaptım, "ne güzel yaklaşım" dedi.'],
 video:['Oturma odamın fotoğrafını attım. Perdeyi değiştirmemi istiyor.','Park etmemi izledi. Yorum yapmadı, nefes verdi.','Kediyi tanıdı. Adıyla seslendi.'],
 yok:['Önce kaynak gösterdi, sonra ağladı.','Her telden çalıyor. Bazısı doğru telden.','Ne iş yaptığını anlamadım ama yapıyor.'],
 kotu:['Bunu beklerken askere gidip geldim.','İki artı iki sordum, "harika bir soru" dedi.'],
 eh:['Eskisinin aynısı ama logosu dönüyor.','Bir şey değişmiş. Bulamadık, ödülü var mı?']
};
/* Ağacın konuları: ad, simge, ne verdiği, bitince söylenen */
const KONU={
 tok:{ad:'Türkçe öğret',ic:'aile',d:'Aile grubundaki mesajları anlar. Rafa yeni bir kart gelir.',s:'"Naber" yazan amcaya üç paragraf cevap verdi. Amca memnun.'},
 ince:{ad:'İnce ayar',ic:'elle',d:'Cevapları tek tek düzeltirsiniz, ağzı da düzelir. Rafa yeni bir kart gelir.',s:'Kuzen Ozan düzeltecek. Saatine para istemedi, kebap istedi.'},
 rlhf:{ad:'Beğeni düğmesi',ic:'sor',d:'Neyi sevdiklerini kullanıcılara sorarsın. Kalabalıksan çok öğretir. Rafa yeni bir kart gelir.',s:'İlk beğeniyi baban bastı. Sonra yanlışlıkla geri aldı.'},
 multi:{ad:'Göz tak',ic:'video',d:'Artık görüyor. Rafa yeni bir kart gelir.',s:'İlk gördüğü şey garaj oldu. Bir süre konuşmadı.'},
 bench:{ad:'Deneme sınavı',ic:'bench',d:'Yayınlamadan önce kaç kişi geleceğini görürsün.',s:'Yayınla düğmesine bak: artık kaç kişi geleceği yazıyor.'},
 uzun:{ad:'Uzun hafıza',ic:'uzun',d:'Son iki değil, son üç okuduğu birleşir. Üçlü kombolar iki ödül verir.',s:'Dün ne konuştuğunuzu hatırlıyor. Keşke hatırlamasaydı.'},
 akil:{ad:'İkinci düşünce',ic:'geri',d:'Son okuduğunu unutturabilirsin. Her modelde bir kez.',s:'"Bir dakika" dedi, düşündü, vazgeçti. İlk defa.'},
 self:{ad:'Kendini geliştiren model',ic:'self',d:'Ne okuyacağını kendisi seçmek istiyor. Çok daha hızlı okur ama kararı bir daha geri alamazsın.',s:'"Sen yorulma" dedi. "Ne okuyacağımı ben seçerim."'},
 yama:{ad:'Canlı yama',ic:'yama',d:'Yayındaki modele de okutursun. Kullanıcılar gitmeden yetişirsin.',s:'Rafın üstünden seç: yeni modele mi okutuyorsun, yayındakine mi?'},
 damit:{ad:'Damıtma',ic:'damit',d:'Yeni model, eskisinin bir kombosunu miras alır.',s:'Bundan sonra yayınlayınca soracağım: hangisi miras kalsın?'},
 cift:{ad:'İki model birden',ic:'cift',d:'Yenisi çıkınca eskisi de yayında kalır. İkisi de kazandırır.',s:'Eskisini seven eskisinde kalır. Yaşlılar genelde öyle.'}
};
const YANAD=['Muhasebeciye tablo','Düğün salonuna site','Berbere randevu','Dayının yazıcısı','Emlakçıya ilan','Kasaba kampanya mesajı'];
