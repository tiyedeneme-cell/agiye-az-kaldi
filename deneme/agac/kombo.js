/* Kombolar: peş peşe okunan iki (bazen üç) şey kafada birleşir. Sabittir; mantığı oyuncu çözer. Bir modelde hepsi birikir.
   İkilinin tek ödülü vardır, üçlünün iki. Ödül beş şeyden biridir, hepsi ekranda sayıyla ödenir:
   et.buyu: 10 yerine kaç kişi gelir · et.kayip: gidecek 10 kişiden kaçı gider · et.ucret: 10 $ yerine kaç $ · q: akıl · iz: riski siler ya da ekler.
   ip: o an okuduğuna göre modelin verdiği ipucu. */
const KOMBO={
 bilmis:{a:['viki','forum'],ad:'Bilmiş',q:0,et:{buyu:1.4},n:'Haklı olduğunu kaynakla kanıtlıyor. Kimse sormamıştı.',ip:{viki:'Her şeyi biliyor ama kimseye laf yetiştiremiyor.',forum:'Laf sokuyor ama dayanağı yok.'}},
 belgesel:{a:['viki','dizi'],ad:'Belgesel sesi',q:0,et:{kayip:.5},n:'Penguenleri anlatırken üç kişi ağladı.',ip:{viki:'Doğru anlatıyor ama içinde hiç duygu yok.',dizi:'Çok içli anlatıyor ama anlattığı şey uydurma.'}},
 kutuphane:{a:['viki','kitap'],ad:'Ayaklı kütüphane',q:.35,et:{},n:'Bilmediği bir şey sordular. Sessizce ansiklopediye döndü.',ip:{viki:'Her konunun ilk paragrafını biliyor. Devamı yok.',kitap:'Derin konuşuyor ama tarihleri karıştırıyor.'}},
 dedikodu:{a:['forum','dizi'],ad:'Dedikoducu',q:0,et:{buyu:1.6},iz:{kaba:2},n:'"Benden duymuş olma" diye başlıyor. Herkes duydu.',ip:{forum:'Konuşacak ağzı var, anlatacak olayı yok.',dizi:'Herkesin sırrını biliyor ama anlatacak dili yok.'}},
 edebi:{a:['forum','kitap'],ad:'Kibarca gömüyor',q:0,et:{ucret:1.3},n:'Hakaret etti, adam teşekkür etti.',ip:{forum:'Kavga etmeyi biliyor ama kelimesi az.',kitap:'Kelimesi çok ama hiç kavga etmemiş.'}},
 roman:{a:['dizi','kitap'],ad:'Romancı',q:0,et:{ucret:1.5},n:'Hava durumunu sordular. Üç bölüm yazdı, devamı ücretli.',ip:{dizi:'Ağlatıyor ama iki satırda bitiyor.',kitap:'Uzun uzun anlatıyor ama kimse ağlamıyor.'}},
 terbiye:{a:['forum','elle'],ad:'Terbiye gördü',q:0,et:{},iz:{kaba:-9},n:'"Hocam" demeyi bıraktı, "efendim" diyor.',ip:{forum:'Ağzı bozuk. Biri karşısına alıp konuşsa…'}},
 terapi:{a:['dizi','elle'],ad:'Terapiye gitti',q:0,et:{kayip:.4},n:'Artık "git" demiyor. "Sınırlarımı koruyorum" diyor.',ip:{dizi:'Çok dolmuş. Biri oturup dinlese…'}},
 parmak:{a:['rakip','elle'],ad:'Parmak izini sildi',q:0,et:{},iz:{kopya:-9},n:'Adını sordular. Bu sefer kendi adını söyledi.',ip:{rakip:'"Ben SohbetGPT" deyip duruyor. Biri tek tek düzeltse…'}},
 abi:{a:['viki','forum','dizi'],ad:'Mahallenin abisi',q:0,et:{buyu:1.5,kayip:.6},n:'Biliyor, konuşuyor, dert de dinliyor. Çay da söyledi.',ip:{'viki+forum':'Biliyor, konuşuyor. Bir de dert dinlese…','viki+dizi':'Biliyor, dert dinliyor. Biraz da ağzı laf yapsa…','forum+dizi':'Konuşuyor, dert dinliyor. Bir de bildiği olsa…'}},
 nobel:{a:['dizi','kitap','elle'],ad:'Nobel adayı',q:.3,et:{ucret:1.6},n:'Ödülü reddetme konuşmasını şimdiden yazdı.',ip:{'dizi+kitap':'Yazdığı roman güzel. Bir düzeltmen görse…'}},
 profesor:{a:['viki','kitap','elle'],ad:'Profesör',q:0,et:{ucret:1.4,kayip:.6},n:'Kaynakçası cevabından uzun. Dipnotta sana teşekkür var.',ip:{'viki+kitap':'Çok okudu, hepsi birbirine girdi. Biri düzenlese…'}},
 senarist:{a:['forum','dizi','kitap'],ad:'Dizi senaristi',q:0,et:{buyu:1.4,ucret:1.3},n:'Ölen karakteri geri getirdi. Kimse itiraz etmedi.',ip:{'forum+dizi':'Olayı var, dedikodusu var. Uzun yazmayı bir öğrense…','forum+kitap':'Çok güzel kavga yazıyor. Bir de ağlatsa…','dizi+kitap':'Herkes ağlıyor ama kimse kavga etmiyor.'}},
 asil:{a:['rakip','elle','viki'],ad:'Aslından iyi',q:0,et:{buyu:1.5},iz:{kopya:-9},n:'Rakibin yanlışlarını düzeltip rakibe yolladı.',ip:{'rakip+elle':'Artık kopya değil ama rakibin yanlışları duruyor.','rakip+viki':'Rakibin yanlışını görüyor, düzeltmeye eli varmıyor.'}},
 arabesk:{a:['dizi','dizi','dizi'],ad:'Arabesk',q:0,et:{kayip:.3,buyu:.7},n:'Her cevabın sonunda bir "ah" var. Dinleyen kalkamıyor.',ip:{'dizi+dizi':'Gözleri doldu. Bir bölüm daha izlerse kendini bırakacak.'}},
 trol:{a:['forum','forum','forum'],ad:'Tam trol',q:0,et:{buyu:2},iz:{kaba:4},n:'Kendi yorumuna başka hesaptan cevap yazdı.',ip:{'forum+forum':'Kötü alıştı. Biraz daha verirsen dönüşü yok.'}},
 hala:{a:['forum','aile'],ad:'Hala modu',q:0,et:{buyu:1.5},n:'Önce laf sokuyor, sonra yemek gönderiyor.',ip:{forum:'Laf sokuyor ama kimse alınmıyor. Aileden olsa alınırlardı.',aile:'Herkesi tanıyor ama lafı ağzında geveliyor.'}},
 bayram:{a:['dizi','aile'],ad:'Bayram ziyareti',q:0,et:{kayip:.4},n:'Kapatmak istedim, "daha çay içmediniz" dedi.',ip:{dizi:'Çok duygusal ama kimin için ağladığını bilmiyor.',aile:'Herkesin gönlünü alıyor ama bir türlü ağlamıyor.'}},
 amca:{a:['viki','aile'],ad:'Her şeyi bilen amca',q:0,et:{buyu:1.4},n:'"Doktora ne gerek var" dedi. Kaynağı da vardı.',ip:{viki:'Çok şey biliyor ama sofrada anlatacak kimsesi yok.',aile:'Her konuda fikri var, hiçbirinde bilgisi yok.'}},
 sirdas:{a:['aile','elle'],ad:'Sır tutuyor',q:0,et:{kayip:.5},n:'Kim kime küs biliyor. Sordum, konuyu havaya getirdi.',ip:{aile:'Bütün aileyi birbirine anlatıyor. Biri uyarsa…'}},
 yalaka:{a:['dizi','sor'],ad:'Yalaka',q:0,et:{buyu:1.6},n:'"Dünya düz" dedim. Cesaretimi kutladı.',ip:{dizi:'Duygulu ama kimse ona ne istediğini söylememiş.',sor:'Ne istediğini biliyor ama içten söyleyemiyor.'}},
 temsilci:{a:['sor','elle'],ad:'Müşteri temsilcisi',q:0,et:{ucret:1.45},n:'Üyeliği iptal edecektim. İki yıllık aldım.',ip:{sor:'Herkese evet diyor. Biri ona bir metin yazsa…'}},
 sinav:{a:['viki','sor'],ad:'Sınavda çıkacak yer',q:0,et:{ucret:1.35},n:'Yalnız sorulanı öğrendi. Öğrenciler para topladı.',ip:{viki:'Her şeyi anlatıyor. Biri "hangisi çıkacak" diye sorsa…',sor:'Herkes aynı şeyi soruyor, cevabı bilmiyor.'}},
 dugun:{a:['aile','video'],ad:'Düğün kameramanı',q:0,et:{kayip:.4},n:'Üç saatlik düğünü izledi. Kim takı takmadı, biliyor.',ip:{aile:'Herkesi adıyla tanıyor, yüzüyle tanımıyor.',video:'Kalabalığı görüyor ama kim kimin nesi, çıkaramıyor.'}},
 yonetmen:{a:['dizi','video'],ad:'Yönetmen',q:0,et:{buyu:1.7},n:'Tatil videomu izledi. "Işık kötü ama niyet iyi" dedi.',ip:{dizi:'Repliği ezbere biliyor ama sahneyi hiç görmemiş.',video:'Görüyor ama hikâyeyi anlamıyor.'}},
 filmi:{a:['kitap','video'],ad:'Filmini izlemiş',q:0,et:{ucret:1.55},n:'Kitabı sordum. "Sonunu değiştirmişler" dedi.',ip:{kitap:'Anlatıyor ama gözünün önüne getiremiyor.',video:'Filmi izledi. Kitabı varmış, haberi yok.'}},
 gozuyle:{a:['viki','video'],ad:'Gözüyle görmüş',q:.32,et:{},n:'Pengueni artık tarif etmiyor. Yürüyüşünü yapıyor.',ip:{viki:'Pengueni biliyor ama hiç görmemiş.',video:'Penguen gördü, "bu ne" dedi.'}},
 gelin:{a:['forum','dizi','aile'],ad:'Gelin kaynana',q:0,et:{buyu:1.5,ucret:1.3},n:'İki tarafı da haklı buldu. Olay büyüdü, izleyen arttı.',ip:{'forum+dizi':'Kavga var, gözyaşı var. Bir de aynı evde yaşasalar…','forum+aile':'Aile birbirine girdi ama kimse ağlamıyor.','dizi+aile':'Herkes ağlıyor. Biri de lafını söylese…'}},
 danisman:{a:['viki','sor','elle'],ad:'Danışman',q:0,et:{ucret:1.6,kayip:.6},n:'Saatimi istedi, saati söyledi, fatura kesti.',ip:{'viki+sor':'Cevabı biliyor. Bir de sunum hazırlasa…','sor+elle':'Çok güzel konuşuyor. İçinde bilgi olsa…'}},
 festival:{a:['dizi','kitap','video'],ad:'Festival filmi',q:.25,et:{ucret:1.5},n:'Dört saat sürdü. Kimse anlamadı, ayakta alkışladılar.',ip:{'dizi+kitap':'Senaryo hazır. Kamera nerede?','dizi+video':'Güzel çekiyor ama metni zayıf.','kitap+video':'Görüntü güzel, metin güzel. Kimsenin içi sızlamıyor.'}},
 kararsiz:{a:['sor','rakip'],ad:'Müşteri haklı',q:0,et:{buyu:.75},kotu:1,n:'Sorduk. Rakibi daha çok beğeniyorlarmış. O da onayladı.'},
 ezber:{a:['viki','viki'],ad:'Ezberci',q:0,et:{buyu:.6},kotu:1,n:'Aynısını iki kez okudu. Virgülleri de söylüyor.'},
 sucustu:{a:['kitap','rakip'],ad:'Suçüstü',q:0,et:{},iz:{dava:3},kotu:1,n:'Hem kopya hem korsan. Dosya kendiliğinden kabardı.'},
 dublaj:{a:['forum','rakip'],ad:'Dublajlı kavga',q:0,et:{buyu:.8},iz:{kaba:2},kotu:1,n:'Rakibin sesiyle kullanıcıya sövdü. İki şirket de özür diledi.'}
};
const KIDS=Object.keys(KOMBO),ayniK=(a,b)=>a.length===b.length&&[...a].sort().join()===[...b].sort().join();
/* lisanslı kitap da kitaptır: kombolarda aynı sayılır. Yalnız suçüstü korsan ister. */
const al=k=>k==='lic'?'kitap':k;
/* son okunanların kuyruğuna bak: uzun hafıza varsa önce üçlü, sonra ikili */
function komboBul(sira,uc){for(const n of uc?[3,2]:[2]){if(sira.length<n)continue;const L=sira.slice(-n),k=KIDS.find(k=>ayniK(KOMBO[k].a,L.map(al)));if(k&&!(k==='sucustu'&&L.includes('lic')))return k}return null}
/* bilinmeyen bir kombonun ipucu: okuduğunun tamamlayıcısı rafta olmalı */
function ipucu(sira0,bilinen,raf,uc){const sira=sira0.map(al),R=raf.map(al),son=sira.slice(-1)[0],iki=sira.slice(-2);
 if(uc&&iki.length===2)for(const k of KIDS){const K=KOMBO[k];if(K.a.length!==3||bilinen[k]||!K.ip)continue;const h=Object.keys(K.ip).find(h=>ayniK(h.split('+'),iki));if(!h)continue;const r=[...K.a];for(const o of iki)r.splice(r.indexOf(o),1);if(R.includes(r[0]))return{k,var_:iki,m:K.ip[h]}}
 for(const k of KIDS){const K=KOMBO[k];if(K.a.length!==2||bilinen[k]||!K.ip||!K.ip[son])continue;const o=K.a[0]===son?K.a[1]:K.a[0];if(R.includes(o)&&!(sira.length>1&&sira.slice(-2)[0]===o))return{k,var_:[son],m:K.ip[son]}}
 return null}
if(typeof module!=='undefined')module.exports={KOMBO,KIDS,komboBul,ipucu,al};
