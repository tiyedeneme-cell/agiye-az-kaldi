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
/* laboratuvarda nasıl çalışır: ekipte ve yayında aynı cümle */
const LABT={viki:'Yavaş. Göz istemez, kendi işini kontrol eder.',forum:'Hızlı. Başıboş kalınca çok uydurur.',dizi:'Ötekileri de gaza getirir.',kitap:'Yavaş. Aynı veriden daha çok öğretir.',rakip:'Dünyanın gerisindeyken hızlanır.',aile:'Yavaş. İki agent daha gözetir.',sor:'Yarım gün müşteriye bakar.',video:'İki agent gibi çalışır, iki göz ister.',yok:'Ne versen yapar.'};
const GELEN={kitap:'Biri bir disk bıraktı. İçinde bütün kitaplar var. Sorma.',aile:'Halan aile grubunu dışa aktardı. On dört yıl.',elle:'Kuzen Ozan cevapları elle düzeltecek. Saatine kebap istiyor.',sor:'Beğeni düğmesi koyduk. İlkini baban bastı, sonra geri aldı.'};
const LABLAF={bosta:['"Yaptım" dedi. Neyi yaptığını sordum, "hepsini" dedi.','Biri kendi testini silmiş. Test geçiyor artık.','Üçü toplantı yapıyor. Konu, toplantı.','"Neredeyse bitti" diyor. Dört saattir.'],bos:['Kimse çalışmıyor. Biz bakıyoruz, o bakıyor.']};
