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
 ezber:{a:['viki','viki'],ad:'Ezberci',q:0,et:{buyu:.6},kotu:1,n:'Aynısını iki kez okudu. Virgülleri de söylüyor.'},
 sucustu:{a:['kitap','rakip'],ad:'Suçüstü',q:0,et:{},iz:{dava:3},kotu:1,n:'Hem kopya hem korsan. Dosya kendiliğinden kabardı.'},
 dublaj:{a:['forum','rakip'],ad:'Dublajlı kavga',q:0,et:{buyu:.8},iz:{kaba:2},kotu:1,n:'Rakibin sesiyle kullanıcıya sövdü. İki şirket de özür diledi.'}
};
const KIDS=Object.keys(KOMBO),ayniK=(a,b)=>a.length===b.length&&[...a].sort().join()===[...b].sort().join();
/* son okunanların kuyruğuna bak: önce üçlü, sonra ikili */
function komboBul(sira){for(const n of [3,2]){if(sira.length<n)continue;const k=KIDS.find(k=>ayniK(KOMBO[k].a,sira.slice(-n)));if(k)return k}return null}
/* bilinmeyen bir kombonun ipucu: okuduğunun tamamlayıcısı rafta olmalı */
function ipucu(sira,bilinen,acik){const son=sira.slice(-1)[0],iki=sira.slice(-2);
 if(iki.length===2)for(const k of KIDS){const K=KOMBO[k];if(K.a.length!==3||bilinen[k]||!K.ip)continue;const h=Object.keys(K.ip).find(h=>ayniK(h.split('+'),iki));if(!h)continue;const r=[...K.a];for(const o of iki)r.splice(r.indexOf(o),1);if(acik.includes(r[0]))return{k,var_:iki,m:K.ip[h]}}
 for(const k of KIDS){const K=KOMBO[k];if(K.a.length!==2||bilinen[k]||!K.ip||!K.ip[son])continue;const o=K.a[0]===son?K.a[1]:K.a[0];if(acik.includes(o)&&!(sira.length>1&&sira.slice(-2)[0]===o))return{k,var_:[son],m:K.ip[son]}}
 return null}
if(typeof module!=='undefined')module.exports={KOMBO,KIDS,komboBul,ipucu};
