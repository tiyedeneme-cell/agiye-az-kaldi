/* okut denemesinden: simgeler, yüzler, sözler */
const S={beyin:'<path d="M9 4a3 3 0 0 0-3 3 3.2 3.2 0 0 0-2 5 3.2 3.2 0 0 0 2 5 3 3 0 0 0 6 1V6a2.6 2.6 0 0 0-3-2Zm6 0a3 3 0 0 1 3 3 3.2 3.2 0 0 1 2 5 3.2 3.2 0 0 1-2 5 3 3 0 0 1-6 1V6a2.6 2.6 0 0 1 3-2Z"/>',
 kisi:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.6-4.5 3.6-6.5 7.5-6.5s6.9 2 7.5 6.5"/>',
 para:'<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.6-1-1.7-1.4-2.8-1.4-1.5 0-2.7.8-2.7 2.1 0 2.900 5.500 1.300 5.500 4.300 0 1.300-1.300 2.100-2.800 2.100-1.200 0-2.400-.5-3-1.500M12 6v12"/>',
 oyna:'<path d="M8 5v14l11-7Z" fill="currentColor"/>',dur:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',
 ses:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',sus:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/><path d="m16 9.500 5 5m0-5-5 5"/>',
 kaba:'<path d="M4 5h16v11h-8l-5 4v-4H4Z"/><path d="m8.500 8.500 2.500 1.500-2.500 1.500m7-3L13 10l2.500 1.500"/>',dava:'<path d="M12 4v16m-4 0h8M5 7h14M5 7l-2.500 6a3 3 0 0 0 5 0Zm14 0-2.500 6a3 3 0 0 0 5 0Z"/>',kopya:'<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 kalp:'<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 11.500 19 15 12 20Z"/>',
 defter:'<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6Zm0 0v18M3.500 7.500H8M3.500 12H8m-4.500 4.500H8M11.500 8h4m-4 4h4"/>',
 viki:'<path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13C17 4 14 4.500 12 6Zm0 0v13"/>',forum:'<path d="M3 5h13v9H9l-4 3.500V14H3Zm16 4h2v8h-2v3l-3.500-3H11"/>',dizi:'<rect x="3" y="6" width="18" height="12" rx="2.500"/><path d="M6.500 14.500h5m2 0h4M8 3l4 3 4-3"/>',kitap:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Zm0 13a3 3 0 0 1 3-3h11"/><path d="M9.500 8h5"/>',rakip:'<path d="M3 8c3-2 15-2 18 0 0 5-2 8-5 8-2 0-3-2-4-2s-2 2-4 2c-3 0-5-3-5-8Z"/><path d="M7.500 11h2m5 0h2"/>',elle:'<path d="m5 19 1-4L16 5l3 3L9 18Zm9-12 3 3"/>'};
const I=k=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S[k]}</svg>`;
const YUZ={
 viki:'<path d="M24 60h9m14 0h9" stroke-width="3.500"/><path d="M34 71h12"/><path d="m40 82-5 6 5 10 5-10Z" fill="#3b6ea8"/>',
 forum:'<path d="M20 55h40v4q-2 8-10 8t-10-7q-2 7-10 7t-10-8Z" fill="#2b2140"/><path d="M33 73q8 3 14-3"/>',
 dizi:'<circle cx="29" cy="60" r="4.500" fill="#2b2140"/><circle cx="51" cy="60" r="4.500" fill="#2b2140"/><path d="m22 53 9-3m27 3-9-3M35 74q5-4 10 0"/><path d="M54 66q5 7 0 9-5-2 0-9Z" fill="#7cc8ff" stroke-width="1.800"/>',
 kitap:'<circle cx="29" cy="60" r="7" fill="#fff"/><circle cx="51" cy="60" r="7" fill="#fff"/><path d="M36 60h8"/><circle cx="29" cy="60" r="2" fill="#2b2140"/><circle cx="51" cy="60" r="2" fill="#2b2140"/><path d="M29 72q5-4 11 0 6-4 11 0-5 5-11 2-6 3-11-2Z" fill="#2b2140"/>',
 rakip:'<path d="M20 55q20-6 40 0-1 11-10 11-6 0-10-6-4 6-10 6-9 0-10-11Z" fill="#2b2140"/><circle cx="30" cy="59" r="2" fill="#fff" stroke="none"/><circle cx="50" cy="59" r="2" fill="#fff" stroke="none"/><path d="M35 74h10"/>',
 yok:'<circle cx="29" cy="60" r="3.500" fill="#2b2140"/><circle cx="51" cy="60" r="3.500" fill="#2b2140"/><path d="M33 71q7 5 14 0"/>',
 bos:'<path d="M25 60h8m14 0h8"/><path d="M36 72h8"/>',
 deli:'<path d="M29 60m-7 0a7 7 0 1 0 7-7 5 5 0 1 0 3 8M51 60m-7 0a7 7 0 1 0 7-7 5 5 0 1 0 3 8"/><path d="m30 74 4-4 4 4 4-4 4 4 4-4"/>'};
/* Sözler. Hiçbiri olay değildir; motorda olan bir şeyin üstüne söylenir. */
const AD=['Zeki','Zeki 2','Zeki 2 Yeni','Zeki 2 Yeni (Son)','Zeki 3','Zeki 3 Son Hali','Zeki 3 Son Hali 2','Zeki Gerçekten Son','Zeki 4 Bu Sefer Oldu','Zeki 4 Kopyası','Zeki 5','Zeki 5 Dokunma'];
const adi=n=>AD[n-1]||'Zeki '+(n-6);
const RAKIP=['SohbetGPT','SohbetGPT 4','SohbetGPT 5 Hakiki'];
const RENK={viki:'#f3efe4',forum:'#ff8a4c',dizi:'#ff7fb2',kitap:'#a98bff',rakip:'#45d6a0',elle:'#ffd04f'};
const OAD={viki:'Vikipedi',forum:'Forumlar',dizi:'Dizi altyazısı',kitap:'Korsan kitap',rakip:'Rakip cevabı',elle:'Elle düzelt'};
const KAD={viki:'Memur gibi',forum:'Laf sokuyor',dizi:'Çok duygusal',kitap:'Hoca kesildi',rakip:'Taklitçi',yok:'Karışık bir tip'};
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
 yok:['Önce kaynak gösterdi, sonra ağladı.','Her telden çalıyor. Bazısı doğru telden.','Ne iş yaptığını anlamadım ama yapıyor.'],
 kotu:['Bunu beklerken askere gidip geldim.','İki artı iki sordum, "harika bir soru" dedi.'],
 eh:['Eskisinin aynısı ama logosu dönüyor.','Bir şey değişmiş. Bulamadık, ödülü var mı?']
};
