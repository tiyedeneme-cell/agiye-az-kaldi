/* AGI'ye Az Kaldı v0.10.1 — Deney'in üstüne: SohbetGPT gününden sonra mevsim sahneleri ve garaja dönüş.
   Siyabend'in çubukları (❤️ 🗣️ 🔥), aile grubu ve ikilemleri olduğu gibi kalır. Bu dosya onları kullanır:
   etkiler eff() ile işler, aileden gelen yanıt aile grubuna düşer, diğerleri mesaj kutusuna.
   Bütün kişiler kurgudur. */
'use strict';
/* Deney'de olmayan iki kişi. Aile üyelerine (baba, anne, enişte, Ozan, Cem) dokunulmaz. */
if(!NPC.mehmet)NPC.mehmet={n:'Mehmet Abi',r:'Mahallenin kuaförü, ilk müşterin'};
if(!NPC.selin)NPC.selin={n:'Selin',r:'Teknoloji muhabiri'};
if(typeof TOONS!=='undefined'){
 if(!TOONS.mehmet)TOONS.mehmet={sk:2,hd:'round',hr:'slick',hc:'#382432',mu:1,of:'vest',oc:'#445779',sc:'#f3e6d6',ex:'grin'};
 if(!TOONS.selin)TOONS.selin={sk:1,hd:'round',hr:'long',hc:'#804435',gl:'round',of:'blazer',oc:'#4f7867',sc:'#fff',ear:1,ex:'n'};
}
if(typeof PORT_BG!=='undefined'){if(!PORT_BG.mehmet)PORT_BG.mehmet='#f8d5a4';if(!PORT_BG.selin)PORT_BG.selin='#fed8ab'}
if(typeof VOICE!=='undefined'){if(!VOICE.mehmet)VOICE.mehmet=[270,'triangle'];if(!VOICE.selin)VOICE.selin=[600,'sine']}

/* eski kayıtlar (agi_v9) bu alanları bilmez */
function lifeInit(s){
 if(!s.inbox)s.inbox=[];if(s.era==null)s.era=0;if(!s.exec)s.exec={};if(!s.hrPol)s.hrPol='denge';
 if(!s.lq)s.lq={recent:[],last:{},mem:{},next:0,pend:[],hist:[],person:null,tone:null};
 if(!s.acc)s.acc={rev:0,br:{}};
}
G.lifeInit=lifeInit;
function inboxAdd(s,who,t,d){lifeInit(s);s.inbox.unshift({w:s.w,who,t,d:d||''});s.inbox=s.inbox.slice(0,20)}
G.inboxAdd=inboxAdd;
const FAM=['baba','anne','hala','eniste','ozan'];
/* yanıt kimden geliyorsa oraya: aile grubu ya da mesaj kutusu */
function lifeMsg(s,who,t){if(FAM.includes(who)&&G.aPost)aPost(s,who,t);else inboxAdd(s,who,t)}

/* kimlik, konuşan, ton, başlık, iki açılış, iki seçenek [yazı, etki], iki gecikmiş yanıt */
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
function lifeChoose(s,id,i){
 lifeInit(s);const q=s.lq,r=LROWS.find(x=>x[0]===id),fx=r[5+i][1];
 const d=eff(s,fx);q.mem[id]=i;
 q.pend.push({at:s.w+3+Math.floor(Math.random()*4),who:r[1],t:r[7][i],fx:i===0?{inc:2}:{itb:1}});
 q.hist=q.hist.concat([{w:s.w,id,i}]).slice(-20);q.next=s.w+6+Math.floor(Math.random()*5);q.active=null;
 return `${r[5+i][0]}.${d}`;
}
for(const r of LROWS){const [id,who,tone,title,op,b0,b1,res]=r;
 EV['ms_'+id]={t:title,scene:'garage',who,minor:1,
  lines:s=>{lifeInit(s);const q=s.lq,ln=q.active&&q.active.id===id?q.active.line:0,L=[],prev=q.mem[id];
   if(prev!=null)L.push(['nar','Geçen sefer: '+res[prev]]);L.push([who,op[ln]]);return L},
  txt:'Ne yaparsın?',
  ch:[b0,b1].map(([t,fx],i)=>({t,lock:s=>fx.kasa<0&&s.cash+fx.kasa<0?'Kasa yetersiz':null,fx:s=>lifeChoose(s,id,i)}))};
}

/* iflas yerine bir kez garaja dönüş */
EV.yeniden={t:'Işık hâlâ yanıyor',scene:'garage',who:'baba',major:1,lines:s=>[
 ['nar','Üç aydır kasa ekside. Banka aradı, ev sahibi aradı, Kaan Hoca bile aradı.'],
 ['baba','Garajın anahtarı hâlâ paspasın altında. Arabayı dışarıda bırakırım, dert etme.'],
 ['kaan','Garaja dönersen modellerin ve ürünlerin sende kalır. Ekip, kiralık makineler ve ek sunucular gider. Yeni ortak borcu kapatır, payının çoğunu alır.']],
 txt:'Ne yaparsın?',
 ch:[{t:'Garaja dön',d:'💰 4.800 $ · borç 0 · pay %40',fx:s=>{restart(s);return 'Garaja döndün. Baban kapının önüne bir sandalye daha koydu.'}},
  {t:'Şirketi kapat',d:'Oyun biter',fx:s=>{s.ended='iflas';return ''}}]};
function restart(s){
 lifeInit(s);s.era++;s.cash=4800;s.loan=0;s.negM=0;s.own*=.4;s.staff=[];s.exec={};s.office=0;
 for(const k in s.hw)s.hw[k]=k==='pc'?1:0;
 s.deliv=[];s.cloud=0;s.rentOut=false;s.morale=60;s.pace=1;s.kira=null;
 if(s.flags)delete s.flags.kiraOn;
 if(s.m4)s.m4.inc=Math.max(s.m4.inc,55);
 for(const p of s.prods)p.appeal=Math.max(.3,p.appeal*.8);
 s.acc={rev:0,br:{}};lifeMsg(s,'baba','Anahtar yerinde.');addNews(s,`${s.co.name} küçüldü, garaja geri döndü. Kurucu: “Işık hâlâ yanıyor.”`);
}
G.restartEra=restart;
/* Deney 15: tasarım raporu sayfa 22, "Pasta, anahtar ve boş garaj". Doğum günü sahnesi rapordaki metinle, dört hafta sonra babadan mesaj */
if(EV.d_dogum){const D=EV.d_dogum,BF=['Pastadan bir dilim sakladım. Sunumu dinledim. Sondaki alkışta ben de vardım.','O fotoğrafı çerçevelettim. Annen “sen hep garaja bakmışsın” diyor.'];
 const pick=(s,i)=>{lifeInit(s);s.flags.bday=i;s.lq.pend.push({at:s.w+4,who:'baba',t:BF[i],fx:{}})};
 D.t='İki davet, bir akşam';D.who='anne';
 D.lines=s=>[['anne','Baban altmış oluyor. Mumları tek tek saydı. Seni saymadı, kesin gelir dedi.'],['nar','Kadıköy’deki etkinlikte boş bir konuşma yeri var. Aynı akşam, aynı saat.']];
 D.txt='Cuma akşamı nerdesin?';
 D.ch=[{t:'Kadıköy’de konuş',fx:s=>{pick(s,0);return 'Sahneden inince üç kartvizit ve annenden bir fotoğraf geldi. Pastanın kenarında hâlâ senin adın yazıyor.'+eff(s,{itb:9,aile:-8})}},
  {t:'Doğum gününe git',fx:s=>{pick(s,1);return 'Baban pastayı kesti. “Şirketin ilk kârı bu,” dedi. En büyük dilimi sana verdi.'+eff(s,{aile:10,inc:3})}}];}
/* yedek anahtar sahnesi doğum günü kararını hatırlar (rapor: "ilk anahtar sahnesini ona bağlar") */
if(EV.ms_anahtar){const _l=EV.ms_anahtar.lines;EV.ms_anahtar.lines=s=>{const L=_l(s);lifeInit(s);const b=s.flags&&s.flags.bday;
 if(b!=null&&s.lq.mem.anahtar==null){const t=b===1?'Doğum günümde garaj boşalsın diye dilek tuttum. Şimdi boşalır diye yedek anahtar yaptırıyorum.':'Pasta bitti sanmışsın. Bir dilimini buzluğa koydum. Şu anahtarı al, gelince çıkarırsın.';const i=L.findIndex(x=>x[0]==='baba');if(i>=0)L[i]=['baba',t]}
 return L}}
/* Deney 12 olay temposu: garaja dönüş beklemez, hemen gelir */
if(G.ACIL)ACIL.add('yeniden');

/* haftalık: gelen yanıtlar ve mevsim sahnesi. Deney'in ikilemleri SohbetGPT gününe kadar sürer, bunlar ondan sonra başlar. */
function lifeWeek(s,R){
 lifeInit(s);if(!G.HFT)return;
 const q=s.lq,M=s.m4||{aile:60,itb:20,inc:60};
 const due=q.pend.filter(x=>x.at<=s.w);q.pend=q.pend.filter(x=>x.at>s.w);
 for(const x of due){const d=x.fx?eff(s,x.fx):'';lifeMsg(s,x.who,x.t);R.notes.push(`💬 ${nm(x.who)}: ${x.t}${d}`)}
 if(!s.flags||!s.flags.sgDone||R.ev.length||s.evQ.length||(s.evB||[]).length||(R.stop||[]).includes('haber')||s.ended)return;
 const lastAny=Math.max(-99,...Object.values(s.seen).filter(v=>typeof v==='number'));
 if(s.w-lastAny<3||s.w<q.next||!s.models.length)return;
 const sv=typeof svc==='function'?svc(s):1,allowed=LROWS.filter(r=>!q.recent.includes(r[0])&&r[1]!==q.person&&!(r[2]==='duygu'&&q.tone==='duygu'));
 if(!allowed.length)return;
 const W=allowed.map(r=>{const need=(r[2]==='is'&&s.cash<4800)||(r[2]==='duygu'&&(M.aile<45||M.inc<35))||(r[0]==='sira'&&sv<.85);return [r,(need?3:1)*(q.last[r[0]]===undefined?2:1)]});
 let v=Math.random()*W.reduce((a,e)=>a+e[1],0);const r=(W.find(e=>(v-=e[1])<0)||W[W.length-1])[0],id=r[0];
 const line=q.last[id]===undefined?(Math.random()<.5?1:0):1-q.last[id];
 q.last[id]=line;q.active={id,line};q.person=r[1];q.tone=r[2];q.recent=q.recent.concat([id]).slice(-8);
 R.ev.push('ms_'+id);
}
G.lifeWeek=lifeWeek;
