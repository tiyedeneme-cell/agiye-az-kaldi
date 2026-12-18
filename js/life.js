/* AGI'ye Az Kaldı v0.10 — kurucunun hayatı: Aile, İtibar, İnanç.
   Ailenin ve çevrenin küçük sahneleri, olay seçici, birkaç hafta sonra gelen mesajlar, doğum günü kararı, iflastan sonra garaja dönüş.
   Sahne metinleri tasarım dosyasındaki taslaktan uyarlandı. Bütün kişiler kurgudur. */
'use strict';
Object.assign(TOONS,{
 baba:{sk:2,hd:'round',hr:'bald',side:'#9a969c',mu:1,hc:'#6a666c',gl:'square',of:'sweater',oc:'#b5653c',ex:'calm'},
 anne:{sk:1,hd:'round',hr:'bun',hc:'#613636',of:'cardigan',oc:'#248375',sc:'#fff',ex:'grin'},
 eniste:{sk:2,hd:'square',hr:'side',hc:'#514055',hs:'#9a94a0',mu:1,of:'suit',oc:'#49587d',tc:'#d4a017',ex:'n'},
 ozan:{sk:1,hd:'round',hr:'cap',hc:'#3d293e',cc:'#5852d8',of:'hoodie',oc:'#fa733f',ex:'grin',phone:1},
 cem:{sk:1,hd:'round',hr:'curly',hc:'#3d2537',bd:'stubble',of:'tee',oc:'#306966',ex:'calm'},
 mehmet:{sk:2,hd:'round',hr:'slick',hc:'#382432',mu:1,of:'vest',oc:'#445779',sc:'#f3e6d6',ex:'grin'},
 selin:{sk:1,hd:'round',hr:'long',hc:'#804435',gl:'round',of:'blazer',oc:'#4f7867',sc:'#fff',ear:1,ex:'n'}
});
Object.assign(PORT_BG,{baba:'#ffd294',anne:'#ffcfcf',eniste:'#ffdfae',ozan:'#addec6',cem:'#baeadf',mehmet:'#f8d5a4',selin:'#fed8ab'});
Object.assign(NPC,{baba:{n:'Baba',r:'Garajın asıl sahibi'},anne:{n:'Anne',r:'Mutfaktaki yönetim kurulu'},eniste:{n:'Cevdet Enişte',r:'Banka şubesinde müdür yardımcısı'},
 ozan:{n:'Kuzen Ozan',r:'Lise öğrencisi, ilk kullanıcın'},cem:{n:'Cem',r:'Eski ev arkadaşın'},mehmet:{n:'Mehmet Abi',r:'Mahallenin kuaförü, ilk müşterin'},selin:{n:'Selin',r:'Teknoloji muhabiri'}});
Object.assign(VOICE,{baba:[220,'triangle'],anne:[480,'triangle'],eniste:[250,'square'],ozan:[560,'sine'],cem:[300,'triangle'],mehmet:[270,'triangle'],selin:[600,'sine']});

const LIFE_K={aile:['❤️','Aile'],itb:['⭐','İtibar'],inc:['🔥','İnanç']};
G.LIFE_K=LIFE_K;
function fxTxt(fx){return Object.entries(fx).map(([k,v])=>k==='kasa'?`Kasa ${v>0?'+':'−'}${money(Math.abs(v))}`:k==='saat'?`Zaman ${v>0?'+':'−'}${Math.abs(v)} saat`:`${LIFE_K[k][1]} ${v>0?'+':'−'}${Math.abs(v)}`).join(' · ')}
/* saat: kurucunun bu haftaki zamanı. Ürün geliştiriyorsan proje biraz gecikir, yan iş varsa yan iş gecikir. */
function lifeFx(s,fx){
 const L=s.life;let extra='';
 for(const k in fx){const v=fx[k];
  if(k==='kasa')s.cash+=v;
  else if(k==='saat'){if(v<0){if(s.pp&&s.pp.phase==='gelistir'){s.pp.need+=(-v)/24;extra=' Ürün projesi biraz gecikti.'}else if(s.gig&&v<=-8){s.gig.left++;extra=' Yan iş bir hafta gecikti.'}}}
  else L[k]=clamp(L[k]+v,0,100);
 }
 return fxTxt(fx)+'.'+extra;
}
G.fxTxt=fxTxt;G.lifeFx=lifeFx;
function inboxAdd(s,who,t,d){s.inbox.unshift({w:s.w,who,t,d:d||''});s.inbox=s.inbox.slice(0,20)}
G.inboxAdd=inboxAdd;

/* kimlik, konuşan, ton, başlık, iki açılış, iki seçenek [yazı, etki], iki gecikmiş sonuç */
const LROWS=[
['anahtar','baba','duygu','Yedek anahtar',
 ['Şu anahtara etiket yapacağım. Garaj mı yazayım, şirket mi?','Arabanın yedeği hâlâ sende mi? Bir ara senin de yedeğin var sandım.'],
 ['Birlikte etiket yaz',{saat:-6,aile:7}],['Bu hafta kalsın',{itb:2,aile:-4}],
 ['Anahtarcı üç tane yapmış. Birini kendi cebime koydum. Belki çay isterler.','Anahtarı paspasın altına bıraktım. Yeri değişmedi.']],
['mor','mehmet','komik','Mehmet Abi’nin renk kartelası',
 ['Senin programa bastım, yine mor çıktı. Bu sefer müşteri özellikle istedi.','Saçı boyamadan önce bir fotoğraf göstersek? Geçen müşteri aynayı kapattı.'],
 ['Önizleme yap',{saat:-8,itb:5}],['Mor paketini sat',{kasa:550,itb:-3}],
 ['Müşteri önce kendi seçti. Bu sefer mor çıkınca beni suçlamadı.','Dükkânın tabelası değişmiş: “Mor konusunda uzmanız.”']],
['sessiz','anne','duygu','Mutfaktan bir ses',
 ['Bir ses kaydın vardı, gülüyordun. Aradım bulamadım. Bir daha gülsene.','Sesini duymayalı çok oldu. Arada evin telefonunu da eğitsen.'],
 ['Görüntülü ara',{saat:-5,inc:4,aile:4}],['Yazılı cevap ver',{aile:-3}],
 ['Arayınca telefonun karşısına geçip saçımı düzelttim. Kamera kapalıymış.','“İyiyim” yazmışsın. Ben de iyiyim. Bak, aynı cümle.']],
['sunum','eniste','is','Şubede son prova',
 ['Müdür “bunu bana beş dakikada anlat” dedi. Dört dakikası gitti.','Sistem sıramatik fişini kredi notu sanmış. Birini gönder.'],
 ['Şubeye git',{saat:-12,kasa:700,aile:2}],['Kılavuz yolla',{itb:3,aile:-2}],
 ['Beni toplantıya çağırdılar. Bu sefer çayları başkasına söylediler.','Kılavuzu renkli bastık. Bizim için bu onay demek.']],
['sinav','ozan','komik','Yanlış cevap kulübü',
 ['abi model yanlış yaptı diye hocaya söyledim. hoca “neresi” dedi. şimdi ders çalışıyorum','bütün sınıf senin robota aynı soruyu sordu. bi tek ben farklı yanlış yaptım'],
 ['Hatayı birlikte bul',{saat:-8,itb:4,inc:3}],['Cevap anahtarını yolla',{aile:3,inc:-2}],
 ['abi itiraz ettik. hoca cevabı değiştirdi. benim notum hâlâ aynı','abi artık yanlışı doğru işaretliyorum. senin sayende']],
['kalem','kaan','is','Kırmızı kalem',
 ['Kırk testten birini susturmuşsun. Hangisi olduğunu söylemem, ben de bulamadım.','Her şey yüzde yüz doğruysa ilk iş testin fişini kontrol et.'],
 ['Testi yeniden yaz',{saat:-10,itb:6}],['Kusuru yayımla',{itb:-2,inc:5}],
 ['Kırmızı kalemin mürekkebi bitti. Bu iyi haber.','Bir öğrenci hatanın çözümünü yollamış. Adını sürüm notuna koy.']],
['cay','cem','duygu','Balkonda iki bardak',
 ['Bir gece sana anlatacak bir şeyim vardı. “Sürüm bitsin” dedin. Hangi sürümdü o?','Ben sana çay koyunca telefonunu ters çevirirdin. Hatırlıyor musun?'],
 ['Telefonu kapat',{saat:-8,inc:7}],['Şimdi beş dakika ayır',{saat:-2,inc:1}],
 ['O akşam söylediklerimi hatırladın. Aradım, sadece onu söyleyecektim.','Çayı küçük bardakta içiyoruz artık. Soğumuyor.']],
['dolma','hala','komik','Telif sahibi Nermin',
 ['Tarifi makineye veren kim? Ben “göz kararı” dedim, bu 17 gram yazmış.','Yeni sürüm iki yaprağa bir tencere pirinç demiş. Beni kaynak gösterme.'],
 ['Birlikte ölç',{saat:-6,aile:6}],['Tarifi yayından al',{itb:3,aile:-3}],
 ['Tencereyi tartmayı unutmuşuz. İkinci sürümü yarın sararız.','Tarifi kaldırmışsın. İyi. Zaten son adımı kimseye söylemedim.']],
['taslak','selin','is','Bir gazetecinin sorusu',
 ['Kaç kullanıcı diyorsunuz? Aynı kişinin sekmelerini birleştirince kaç kalıyor?','Bugün sizi yazacağım. Rakibinize hangi soruyu sormamı isterdiniz?'],
 ['Veriyi doğrula',{saat:-12,itb:7}],['Yorum yok de',{inc:2,itb:-3}],
 ['Başlık değişti. Rakam küçüldü, röportaj büyüdü.','“Yorum yok” kısmını aynen bastık. Sayfada biraz boşluk kaldı.']],
['fan','baba','komik','Vantilatör meselesi',
 ['Şu kutunun pervanesini emekli etsek? Gece komşu madencilik yapıyoruz sanıyor.','Makinen dönüyor, elektrik sayacı dönüyor. Bu işte dönmeyen bir tek benim araba.'],
 ['Sessiz fan tak',{kasa:-300,aile:7}],['Beraber temizle',{saat:-8,aile:4,inc:3}],
 ['Şimdi ses gelmiyor diye gidip bakıyorum. Beni bir masrafa daha soktun.','Fanı açtık. Geçen seneki çekirdek kabukları çıktı. İyi seneydi.']],
['musteri','anne','is','İlk müşteri',
 ['Komşunun bakkalı için veresiye defteri istiyorlar. İlk satır benim, sakın silme.','Apartman toplantısının tutanağını tutar mı? Katılanların yarısı “ben öyle demedim” diyor.'],
 ['Bir deneme yap',{saat:-12,kasa:650}],['Mahalleye ders ver',{saat:-8,itb:4,aile:4}],
 ['Deftere bir satır daha ekledik: “Yazılımcı alacağı.”','Bu akşam kapıcı da katıldı. En iyi soruyu o sordu.']],
['ekran','ozan','duygu','Eski bir ekran görüntüsü',
 ['abi ilk modelin cevabını sakladım. o zaman herkes gülmüştü. ben cidden sormuştum','abi sana ilk attığım soruyu hatırlıyor musun? cevabını hâlâ merak ediyorum'],
 ['Bu kez kendin cevapla',{saat:-4,aile:5,inc:3}],['Yeni sürümü göster',{itb:3,aile:-2}],
 ['yazdığını duvarıma astım. yazı tipi kötü ama','artık cevap veriyor. senin cevabın nasıl olurdu acaba']],
['tebesir','kaan','duygu','Tebeşir tozu',
 ['İlk dersimde tahtayı sildim, sınıf sustu. Meğer herkes not alıyormuş.','Geçen yıl bir öğrenci beni tanımadı. Yazdığım örneği ezbere biliyordu.'],
 ['Derslerini kaydet',{saat:-10,inc:8}],['Onu derse çağır',{kasa:-200,itb:5}],
 ['O kaydı anneme dinlettim. “Hep böyle hızlı mı konuşuyorsun?” dedi.','İlk sıraya sen oturmuşsun. En zor soruyu yine sen sordun.']],
['evrak','eniste','komik','Gelen evrak',
 ['Yapay zekâya imza yetkisi istiyorlar. İmza örneği getirecekmiş.','Robotun için sicil açtık. Anne kızlık soyadına ne yazalım?'],
 ['Formu düzelt',{saat:-4,itb:3}],['İşi geri çevir',{inc:4,aile:-2}],
 ['Form kabul oldu. Şimdi bu forma niye ihtiyaç olduğunu soruyorlar.','Şubede yeni bir şey icat ettik: insan onayı.']],
['sira','mehmet','is','Sıradaki müşteri',
 ['Üç dakika bekledim, cevabı buldum. Sistem şimdi bana teşekkür ediyor.','Müşteri “sizi bekliyorum” yazmış. Sistem “ben de” demiş.'],
 ['Sırayı sadeleştir',{saat:-8,itb:4}],['Telafi öde',{kasa:-400,itb:6}],
 ['Bekleme süresi düşünce çaycı şikâyet etti.','Küsen müşteri geri geldi. Arkadaşını da getirdi.']],
['isim','cem','komik','İsim toplantısı',
 ['Marka adı aklıma geldi. Alan adını başkası almış. O da benim.','Logo yamuk durmuş. Dokunma, daha akılda kalıyor.'],
 ['Birlikte çiz',{saat:-6,inc:5}],['Küçük baskı yaptır',{kasa:-200,itb:4}],
 ['İlk taslak hâlâ peçetede. Peçete yatırım istiyor.','Yüz tane bastırdık. Doksan dokuzu bende.']]
];
G.LROWS=LROWS;
function bdayTxt(s,id){const q=s.lq;if(id!=='anahtar'||q.mem.anahtar!=null||q.bday==null)return '';
 return q.bday===1?'Doğum günümde garaj boşalsın diye dilek tuttum. Şimdi boşalır diye yedek anahtar yaptırıyorum.':'Pasta bitti sandın. Bir dilimini buzluğa koydum. Şu anahtarı al, gelince çıkarırsın.'}
function lifeChoose(s,id,i){
 const q=s.lq,r=LROWS.find(x=>x[0]===id),[t,fx]=r[5+i];
 const d=lifeFx(s,fx);q.mem[id]=i;
 q.pend.push({at:s.w+3+Math.floor(Math.random()*4),who:r[1],t:r[7][i],fx:i===0?{inc:2}:{itb:1}});
 q.hist=q.hist.concat([{w:s.w,id,i}]).slice(-20);q.next=s.w+6+Math.floor(Math.random()*5);q.active=null;
 return `${d} Birkaç hafta içinde ${nm(r[1])} sana yeniden yazacak.`;
}
for(const r of LROWS){const [id,who,tone,title,op,b0,b1,res]=r;
 EV['ms_'+id]={t:title,scene:'garage',who,minor:1,
  lines:s=>{const q=s.lq,ln=q.active&&q.active.id===id?q.active.line:0,L=[],prev=q.mem[id];
   if(prev!=null)L.push(['nar','Geçen sefer: '+res[prev]]);L.push([who,bdayTxt(s,id)||op[ln]]);return L},
  txt:'Ne yaparsın?',
  ch:[b0,b1].map(([t,fx],i)=>({t,d:fxTxt(fx),lock:s=>fx.kasa<0&&s.cash+fx.kasa<0?'Kasa yetersiz':null,fx:s=>lifeChoose(s,id,i)}))};
}

/* doğum günü: aynı cuma akşamı iki davet */
EV.dogum={t:'İki davet, bir akşam',scene:'garage',who:'anne',minor:1,lines:s=>[
 ['anne','Baban altmış oluyor. Mumları tek tek saydı. Seni saymadı, “kesin gelir” dedi.'],
 ['nar','Aynı cuma akşamı Kadıköy’deki yapay zekâ buluşmasında boş bir konuşma yeri var. Aynı saat.']],
 txt:'Hangisine gidersin? Bu karar birkaç hafta sonra yeniden karşına çıkacak.',
 ch:[{t:'Kadıköy’de konuş',d:fxTxt({itb:9,aile:-8})+' · Bilinirlik biraz artar',fx:s=>{lifeFx(s,{itb:9,aile:-8});s.aware=clamp(s.aware+1.5,0,100);s.lq.bday=0;
   s.lq.pend.push({at:s.w+4,who:'baba',t:'Pastadan bir dilim sakladım. Sunumu internetten dinledim. Sondaki alkışta ben de vardım.'});
   const m='Sahneden inince üç kartvizit ve annenden bir fotoğraf geldi. Pastanın kenarında hâlâ senin adın yazıyor.';inboxAdd(s,'anne',m);return m}},
  {t:'Doğum gününe git',d:fxTxt({aile:10,inc:3}),fx:s=>{lifeFx(s,{aile:10,inc:3});s.lq.bday=1;
   s.lq.pend.push({at:s.w+4,who:'baba',t:'O fotoğrafı çerçevelettim. Annen “sen hep garaja bakmışsın” diyor.'});
   const m='Baban pastayı kesti. “Şirketin ilk kârı bu,” dedi. En büyük dilimi sana verdi.';inboxAdd(s,'anne',m);return m}}]};

/* iflas yerine bir kez garaja dönüş: yeni dönem */
EV.yeniden={t:'Işık hâlâ yanıyor',scene:'garage',who:'baba',major:1,lines:s=>[
 ['nar','Üç aydır kasa ekside. Banka aradı, ev sahibi aradı, Kaan Hoca bile aradı.'],
 ['baba','Garajın anahtarı hâlâ paspasın altında. Arabayı dışarıda bırakırım, dert etme.'],
 ['kaan','Masrafı küçültüp garaja dönersen modellerin ve ürünlerin sende kalır. Ekip ve ek sunucular gider. Yeni bir ortak borcu kapatır ama payının çoğunu alır.']],
 txt:'Ne yaparsın?',
 ch:[{t:'Garaja dön, yeniden yapılandır',d:'Kasa 4.800 $ olur · Borç kapanır · Payının %40’ı sende kalır · Ekip ve ek GPU’lar gider',fx:s=>{restart(s);return 'Garaja döndün. Kasada 4.800 $ var. Modellerin, ürünlerin ve ailenin hatıraları sende. Baban kapının önüne bir sandalye daha koydu.'}},
  {t:'Şirketi kapat',d:'Oyun biter',fx:s=>{s.ended='iflas';return ''}}]};
function restart(s){
 s.era=(s.era||0)+1;s.cash=4800;s.loan=0;s.negM=0;s.own*=.4;s.staff=[];s.exec={};s.office=0;
 s.hw={pc:1,g1:0,g2:0,g3:0};s.deliv=[];s.cloud=0;s.rentOut=false;s.morale=60;s.pace=1;s.life.inc=Math.max(s.life.inc,55);
 for(const p of s.prods)p.appeal=Math.max(.3,p.appeal*.8);
 s.acc={rev:0,br:{}};inboxAdd(s,'baba','Anahtar yerinde.');addNews(s,`${s.co.name} küçüldü, garaja geri döndü. Kurucu: “Işık hâlâ yanıyor.”`);
}
G.restartEra=restart;

/* haftalık: hayat değerleri, gelen mesajlar, olay seçici */
function lifeWeek(s,R){
 const L=s.life,q=s.lq;
 L.aile=clamp(L.aile+(s.pace===2?-.8:s.pace===0?.4:(55-L.aile)*.02),0,100);
 if(L.inc<30)s.morale=clamp(s.morale-(30-L.inc)*.03,0,100);
 if(L.itb>20)s.aware=clamp(s.aware+(L.itb-20)*.0008,0,100);
 const due=q.pend.filter(x=>x.at<=s.w);q.pend=q.pend.filter(x=>x.at>s.w);
 for(const x of due){const d=x.fx?fxTxt(x.fx):'';if(x.fx)lifeFx(s,x.fx);inboxAdd(s,x.who,x.t,d);R.notes.push(`💬 ${nm(x.who)}: ${x.t}`)}
 if(R.ev.length||s.evQ.length||(R.stop||[]).includes('haber')||s.ended)return;
 const lastAny=Math.max(-99,...Object.values(s.seen).filter(v=>typeof v==='number'));
 if(s.w-lastAny<3)return;
 if(s.seen.dogum==null&&s.w>=12&&(s.models.length||(s.mp&&s.mp.phase!=='veri'))){R.ev.push('dogum');return}
 if(s.w<26||!s.models.length||s.w<q.next)return;
 const sv=svc(s),allowed=LROWS.filter(r=>!q.recent.includes(r[0])&&r[1]!==q.person&&!(r[2]==='duygu'&&q.tone==='duygu'));
 if(!allowed.length)return;
 const W=allowed.map(r=>{const need=(r[2]==='is'&&s.cash<4800)||(r[2]==='duygu'&&(L.aile<45||L.inc<35))||(r[0]==='sira'&&sv<.85);return [r,(need?3:1)*(q.last[r[0]]===undefined?2:1)]});
 let v=Math.random()*W.reduce((a,e)=>a+e[1],0);const r=(W.find(e=>(v-=e[1])<0)||W[W.length-1])[0],id=r[0];
 const line=q.last[id]===undefined?(Math.random()<.5?1:0):1-q.last[id];
 q.last[id]=line;q.active={id,line};q.person=r[1];q.tone=r[2];q.recent=q.recent.concat([id]).slice(-8);
 R.ev.push('ms_'+id);
}
G.lifeWeek=lifeWeek;
