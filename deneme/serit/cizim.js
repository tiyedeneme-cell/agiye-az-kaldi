/* okut denemesinden: simgeler, yüzler, sözler */
const S={beyin:'<path d="M9 4a3 3 0 0 0-3 3 3.2 3.2 0 0 0-2 5 3.2 3.2 0 0 0 2 5 3 3 0 0 0 6 1V6a2.6 2.6 0 0 0-3-2Zm6 0a3 3 0 0 1 3 3 3.2 3.2 0 0 1 2 5 3.2 3.2 0 0 1-2 5 3 3 0 0 1-6 1V6a2.6 2.6 0 0 1 3-2Z"/>',
 el:'<path d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11m0-.5v-7a1.500 1.500 0 0 1 3 0V11m0-5.500a1.500 1.500 0 0 1 3 0V14c0 4-2 7-6 7-3 0-4.500-1.500-6-4l-2-3.500a1.500 1.500 0 0 1 2.600-1.500L8 14"/>',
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
const AN={f:'forum',v:'viki',d:'dizi',k:'kitap',s:'defter',r:'rakip'};
const RENK={f:'#ff8a4c',v:'#6fbcf5',d:'#ff7fb2',k:'#a98bff',s:'#ffcf4a',r:'#8d95a8'};
const OAD={f:'Forumlar',v:'Vikipedi',d:'Dizi altyazısı',k:'Kitaplar',s:'Tarif defteri'};
const KAD={f:'Ağzı bozuk',v:'Efendi',d:'Alıngan',k:'Ukala'};
const MAD={f:['Maç yorum kanalı','Taksi durağı','Oyun sohbeti'],v:['Kargo şirketi','Noter','Apartman yönetimi'],d:['Flört uygulaması','Dizi yapımcısı','Çiçekçi'],k:['Dershane','Köşe yazarı','Bilgi yarışması']};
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
/* havuzun yeni yüzleri */
Object.assign(TOONS,{
 nuri:{sk:2,hd:'square',hr:'side',hc:'#6d6a70',mu:1,of:'vest',oc:'#7a4a2b',sc:'#e9d9b8',ex:'smirk'},
 tulay:{sk:1,hd:'round',hr:'bob',hc:'#b5482a',gl:'round',of:'cardigan',oc:'#d9822b',sc:'#fff',ear:1,ex:'intense'},
 berk:{sk:2,hd:'round',hr:'cap',hc:'#24242c',cc:'#ff8a4c',of:'hoodie',oc:'#3b3f55',ex:'shock',mic:1},
 sabri:{sk:1,hd:'egg',hr:'bald',gl:'square',of:'vest',oc:'#5a3f8c',sc:'#efe9ff',mu:1,hc:'#3a3038',ex:'frown'},
 peri:{sk:0,hd:'round',hr:'wild',hc:'#4a2350',of:'turtle',oc:'#7d4bc4',ear:1,ex:'calm'},
 hikmet:{sk:1,hd:'round',hr:'bald',side:'#cfcfd6',hc:'#cfcfd6',gl:'round',bd:'full',of:'sweater',oc:'#8a6bd1',ex:'n'},
 suat:{sk:3,hd:'square',hr:'buzz',hc:'#2a2422',gl:'square',of:'cardigan',oc:'#3f7fb5',sc:'#e9f4ff',ex:'n'},
 tarik:{sk:1,hd:'egg',hr:'slick',hc:'#26303c',of:'suit',oc:'#2d6ea3',tc:'#ffcf4a',ex:'earnest'},
 sevim:{sk:4,hd:'round',hr:'pony',hc:'#1d1512',gl:'round',of:'blazer',oc:'#6fbcf5',sc:'#fff',ex:'grin'},
 melis:{sk:1,hd:'round',hr:'curly',hc:'#c2553a',gl:'square',of:'turtle',oc:'#2b2140',ex:'smirk'},
 gonul:{sk:2,hd:'round',hr:'long',hc:'#e0b45a',of:'cardigan',oc:'#e2497a',sc:'#ffe3ee',pearls:1,ex:'grin'},
 caner:{sk:0,hd:'round',hr:'spiky',hc:'#ff7fb2',of:'tee',oc:'#24304d',logo:'♥',ex:'shock',phone:1},
 selma:{sk:3,hd:'round',hr:'bun',hc:'#5a3a26',of:'zip',oc:'#2a9d8f',ear:1,ex:'earnest'}
});
