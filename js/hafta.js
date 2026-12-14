/* AGI'ye Az Kaldı — deney: kurucunun haftası ve Perde 1 (Garaj).
   Kurucunun zamanı bloklara bölünür; her blok bir işe gider. SohbetGPT gününe kadar ürün ve araştırma yok.
   Adrese ?eski=1 eklenirse deney kapanır ve oyun eski haliyle oynanır. */
'use strict';
G.HFT=(typeof location==='undefined')||!/[?&]eski=1/.test(location.search||'');

G.BLK=[
 {id:'gel',n:'Geliştirme',ic:'🛠️',d:'Veriyi hazırlarsın, eğitimin başında durursun, ürüne kod yazarsın. Modelin ne kadar akıllı olacağı da buna bağlı.'},
 {id:'yan',n:'Yan iş',ic:'💼',d:'Kirayı ödeyen iş. Aldığın yan iş bu bloklarla ilerler. Yan iş yoksa ufak tefek işler yaparsın.'},
 {id:'tan',n:'Tanıtım',ic:'📣',d:'Meetup, Y, kahve, kartvizit. Seni tanıyan insan sayısı artar.'},
 {id:'aile',n:'Aile ve dinlenme',ic:'🫖',d:'Uyku, pazar kahvaltısı, annenin telefonları. Stres düşer, ailen sabreder.'}
];
G.BLK_BASE=5;G.BLK_HS=2;
G.SG_W=20;/* SohbetGPT günü: RELS'teki çıkışla aynı hafta */
G.UFAK=90;/* yan iş yokken ufak işlerin bir blok değeri, $/hafta */

/* azalan getiri: 1 blok = 1, 2 = 1,75, 3 = 2,31, 4 = 2,73, 5 = 3,05 */
function blkF(n){return (1-Math.pow(.75,n))/.25}
function hInit(s){
 if(!s.blk)s.blk={gel:3,yan:1,tan:1,aile:0};
 if(s.hs==null)s.hs=false;if(s.stres==null)s.stres=20;if(s.aile==null)s.aile=60;
 if(!s.aileMsg)s.aileMsg=[];if(!s.flags)s.flags={};
}
function blkTot(s){return BLK_BASE+(s.hs?BLK_HS:0)}
function blkUsed(s){hInit(s);return BLK.reduce((a,b)=>a+(s.blk[b.id]||0),0)}
function resting(s){return s.restW!=null&&s.w<s.restW}
function stresMul(s){return s.stres>60?Math.max(.5,1-(s.stres-60)/80):1}
/* bir işin bu haftaki etkin gücü */
function bv(s,k){hInit(s);if(resting(s))return k==='aile'?blkF(blkTot(s)):0;return blkF(s.blk[k]||0)*(k==='aile'?1:stresMul(s))}
function workBlk(s){return resting(s)?0:(s.blk.gel||0)+(s.blk.yan||0)+(s.blk.tan||0)}
/* haftalık değişimler: arayüz de bunları gösterir */
function stresD(s){return workBlk(s)*1-3.5-3*bv(s,'aile')}
function aileD(s){return 2*bv(s,'aile')-1-(s.hs&&!resting(s)?3:0)}
/* kurucu eğitimin başında durursa GPU'lar boşta beklemez: 0 blok %70, 2 blok %96, 4 blok %111 verim */
function trainEff(s){return G.HFT?Math.min(1.15,.7+.15*bv(s,'gel')):1}
function hwCount(s){return gpuCount(s)+(s.hw.rig||0)}
function tanD(s){return .12*bv(s,'tan')*(1-s.aware/100)}
function crashRisk(s){return .06*Math.pow(.5,bv(s,'gel'))}
function a1ok(s){return !G.HFT||!!(s&&s.flags&&s.flags.sgDone)}
function trimBlk(s){let over=blkUsed(s)-blkTot(s);for(const k of ['yan','tan','gel','aile']){while(over>0&&s.blk[k]>0){s.blk[k]--;over--}}}
function halaAmt(s){return G.HFT?Math.round((4000+(s.aile==null?60:s.aile)*80)/500)*500:8000}
Object.assign(G,{trainEff,hwCount,blkF,hInit,blkTot,blkUsed,resting,stresMul,bv,workBlk,stresD,aileD,tanD,crashRisk,a1ok,trimBlk,halaAmt});

/* yan iş artık bloklarla ilerler: iş = normal süre × 2 blok */
function gigInit(s){const g=s.gig;if(!g||g.need!=null)return;const G0=byId(GIGS,g.id);g.wk=G0?G0.wk:g.left;g.need=g.wk*blkF(2);g.prog=0;g.w0=s.w}
function gigWeekH(s,R){
 gigInit(s);const g=s.gig,y=bv(s,'yan');
 g.prog+=y;g.left=y>0?Math.ceil(Math.max(0,g.need-g.prog)/y):99;
 if(g.prog<g.need)return;
 const G0=byId(GIGS,g.id)||{n:'Teşvik evrakı',pay:0};
 const late=Math.max(0,(s.w+1-g.w0)-Math.ceil(g.wk*1.5));
 let py=G0.pay?gigPay(s,G0):0,m=1;if(late>0&&py){m=Math.max(.5,1-.1*late);py=Math.round(py*m)}
 s.cash+=py;
 R.notes.push(`💼 Yan iş bitti: ${G0.n}.${py?' +'+money(py):''}${m<1?` (${late} hafta gecikti, ödemenin %${Math.round(m*100)}'i geldi)`:''}`);
 s.gig=null;R.stop.push('gig');s.flags.gigs=(s.flags.gigs||0)+1;
 aileOn(s,'gig',G0.id);
}
G.gigInit=gigInit;G.gigWeekH=gigWeekH;

/* eğitim kimse başında durmazsa çökebilir */
function trainCrash(s,m,R){
 if(Math.random()>=crashRisk(s))return;
 const lost=m.work*.25;m.work-=lost;s.stres=clamp(s.stres+5,0,100);
 R.notes.push('💥 Eğitim çöktü! İlerlemenin dörtte biri gitti. Başında daha çok durursan daha az çöker.');R.stop.push('cokme');
 aileOn(s,'cokme');
}
G.trainCrash=trainCrash;

/* ---------- Perde 1 haberleri: dünya yavaş yavaş uyanıyor ---------- */
G.A1NEWS=[
 {w:3,t:'Bir Amerikan laboratuvarı resim çizen yapay zekâsını tanıttı. Ata binen bir astronot çizdi. İnternet en çok atı sevdi.'},
 {w:8,t:'Resim çizen bir model herkese açıldı. Ressamlar "yapay zekâ" kelimesini ilk kez öfkeyle söyledi.'},
 {w:12,t:'Silikon Vadisi\'nde bir laboratuvarın "sohbet eden bir şey" hazırladığı konuşuluyor. Kimse ne olduğunu bilmiyor.'},
 {w:15,t:'Kripto çöküşünden sonra ekran kartı fiyatları dipte. Satıcılar: "Bu fiyatları bir daha göremezsiniz." Her yıl söylüyorlar.'},
 {w:18,t:'Bir teknoloji yazarı: "Sohbet robotları asla tutmaz, 2016\'da denendi." Yazı 40 kez paylaşıldı.'}
];

/* ---------- haftalık akış ---------- */
function hWeek(s,R){
 hInit(s);
 const rest=resting(s);
 s.stres=clamp(s.stres+stresD(s),0,100);
 s.aile=clamp(s.aile+aileD(s),0,100);
 const t=tanD(s);if(t>0)s.aware=clamp(s.aware+t,0,100);
 if(!s.gig||s.gig.staff){const y=bv(s,'yan');if(y>0)s.cash+=Math.round(y*UFAK)}
 if(s.stres>=90&&!rest&&(s.flags.tukW==null||s.w-s.flags.tukW>=10)){s.flags.tukW=s.w;R.ev.push('tukenme')}
 if(s.aile<25&&!s.flags.babaEv){s.flags.babaEv=1;R.ev.push('baba')}
 for(const n of A1NEWS)if(s.w===n.w&&!s.flags['n'+n.w]){s.flags['n'+n.w]=1;addNews(s,n.t);R.notes.push('📰 '+n.t)}
 if(s.w>=SG_W&&!s.flags.sgDone&&!s.evQ.includes('sohbetgun')&&!R.ev.includes('sohbetgun'))R.ev.push('sohbetgun');
 aileTick(s);
}
G.hWeek=hWeek;

/* ---------- aile WhatsApp grubu: yazılmış sahne değil, duruma tepki ---------- */
G.AILE={
 model:{
  lo:[['anne','Yavrum bu senin robot mu? "Nasılsın" yazdım, bana Vikipedi\'deki "nasılsın" maddesini okudu. Çok bilgili maşallah.'],['baba','👍'],['eniste','Benim dilekçeyi yazar mı bu? Belediyeye. Kaldırım meselesi.'],['hala','Dolma tarifi sordum, içine muz koy dedi. Sen bu makineye ne öğretiyorsun?'],['ozan','abi bunu ben de yaparım ama üşeniyorum'],['anne','Teyzene gönderdim. Teyzen "bunu bilgisayar mı yazıyor, sen mi" dedi. Ben de bilmiyorum dedim.']],
  mid:[['anne','Komşu Gülten\'e gösterdim, çok beğendi. Gerçi Gülten her şeyi beğenir.'],['eniste','Dilekçeyi yazdı. Belediye cevap verdi. Kaldırım hâlâ yok ama dilekçe çok güzel.'],['baba','Fena değil.'],['ozan','abi bunu kaça satıyosun okuldakilere satarım. %20 bende'],['hala','Bana her ay yazacaktın. Makinen yazıyor, sen yazmıyorsun.']],
  hi:[['baba','Gurur duydum. Arabayı bir ay daha dışarıda tutabilirim.'],['anne','Herkese gönderdim. Eniştenin iş grubuna da. Çok tebrik ettiler, bir de iş istiyorlar.'],['eniste','Bizim bankaya da bundan yapar mısın? Bedava olursa müdür çok sever.'],['ozan','abi okulda herkes bunu kullanıyo. hoca da kullanıyo ama söylemiyo']]
 },
 hs:[['anne','Pazar kahvaltısına gelmeyecek misin? Börek yaptım. Fotoğrafını atıyorum, bak.'],['baba','Garajın ışığı gece üçte yanıyordu. Elektrik faturası da yanıyor.'],['anne','Bayramda da mı çalışacaksın? Amerikalılar bayram yapmıyor diye sen de mi yapmayacaksın?'],['ozan','abi pazar maçına gelmedin. babam "o artık bilim insanı" dedi gülerek']],
 stres:[['anne','Sesin yorgun geliyordu telefonda. Uyuyor musun?'],['ozan','abi story\'ne baktım gözlerin kıpkırmızı. filtre mi o'],['hala','Ihlamur gönderiyorum. Makinene değil, sana.'],['anne','Bir doktora görün. Ya da Kaan Bey\'e söyle, o da doktor değil mi?']],
 aileLo:[['baba','Arabayı ne zaman içeri koyacağız?'],['anne','Baban "staj ne zaman bitiyor" diye soruyor. Ne diyeyim?'],['eniste','Bizim şubede kredi masasında yer açıldı. Sabit maaş, yemek kartı. Düşün.'],['baba','Komşu Hüsnü\'nün oğlu bankaya girmiş.']],
 aileHi:[['anne','Bugün eve geldin, çok sevindim. Yemekte telefona bakmadın, gördüm.'],['baba','Pazar maça gidiyoruz. Gel. Yapay zekânı da getir, hakemi o yönetsin.'],['hala','Geçen hafta beni aradın. Komşulara söyledim. Bir daha ararsan dolma geliyor.'],['anne','Kaan Bey\'i de yemeğe çağır. Adam yalnız yaşıyor, belli.']],
 para:[['baba','Para lazımsa söyle. Söyleme ama, ben anlarım.'],['anne','Halana bir telefon et istersen. Ama ben söylemedim.'],['eniste','Faizsiz kredi diye bir şey yoktur. Bunu sana bir bankacı olarak söylüyorum.']],
 dunya:[['ozan','abi yapay zeka diye bişey var mı gerçekten? hoca yok dedi'],['eniste','Yapay zekâ mı? Bizim zamanımızda buna Excel derdik.'],['anne','Televizyonda resim çizen bir bilgisayar gösterdiler. Senin yaptığın bu mu? Değil mi? Neyse.'],['baba','Bu yapay zekâ işi ne zaman para kazandıracak? Soruyorum sadece.'],['hala','Komşunun oğlu da kripto yapıyordu. Sen kripto yapmıyorsun değil mi?']],
 genel:[['anne','Yemek yedin mi?'],['ozan','abi bi ödevim var 5 dakkalık iş. makinen yapar mı'],['eniste','Kuzenin tercih yapacak. Yapay zekâ bölümü var mı diye soruyor. Ben "makine mühendisliği" dedim, aynı şey.'],['anne','Teyzenin kızı nişanlandı. Bilgin olsun. Başka bir şey demiyorum.']],
 tan:[['ozan','abi seni bi meetup fotoğrafında gördüm. herkes kapşonluydu sen de kapşonluydun'],['anne','Seni internette gördüm! Konuşma yapmışsın. Ne dediğini anlamadım ama gömleğin çok güzeldi.']],
 gpu:[['baba','Kapıya bir kargo geldi. Üstünde 30 bin dolar yazıyor. Açıklama bekliyorum.'],['anne','Baban kargoyu gördü, iki saattir balkonda. Bir ara gel.']],
 gig:{web:[['eniste','Kuaför Mehmet\'in sitesini sen mi yaptın? Çok memnun. Bana da bir tane yap, ama bedava.']],ders:[['ozan','abi ders verdiğin çocuk benim okuldan. sana "hocam" diyo. ben de hocam diyim mi']],_:[['anne','Para geldi mi? Aferin. Sakın hepsini makineye yatırma.']]},
 cokme:[['ozan','abi garajdan bi ses geldi, babam "patlama mı" dedi'],['baba','Sigortalar attı. Yine.']]
};
function aPost(s,who,t){s.aileMsg.unshift({who,t,w:s.w});s.aileMsg=s.aileMsg.slice(0,14)}
function aPick(s,arr,tag){return pickU(s,arr,'am'+tag)}
function aileOn(s,key,x){
 hInit(s);if(!G.HFT)return;
 if(key==='gig'){const L=AILE.gig[x]||AILE.gig._;const m=aPick(s,L,'g'+(AILE.gig[x]?x:'_'));aPost(s,m[0],m[1]);return}
 const L=AILE[key];if(!L||!L.length)return;const m=aPick(s,L,key);aPost(s,m[0],m[1]);
}
function aileRel(s,rep){
 if(!G.HFT||!rep||rep.kind==='upd')return;
 const b=rep.score<4.5?'lo':rep.score<7.5?'mid':'hi',L=AILE.model[b];
 const n=s.models.length<=1&&rep.kind==='model'?3:2,used=new Set();
 for(let i=0;i<n;i++){let m=aPick(s,L,'m'+b),k=0;while(used.has(m[0])&&k++<6)m=aPick(s,L,'m'+b);used.add(m[0]);aPost(s,m[0],m[1])}
}
function aileTick(s){
 if(s.w-(s.flags.amW==null?-9:s.flags.amW)<3||Math.random()>=.45)return;
 let k;
 if(s.hs&&!resting(s)&&Math.random()<.7)k='hs';
 else if(s.stres>65)k='stres';
 else if(s.aile<35)k='aileLo';
 else if(runway(s)<2&&s.cash<6000)k='para';
 else if((s.blk.tan||0)>=2&&Math.random()<.4)k='tan';
 else if(s.aile>75)k='aileHi';
 else if(!a1ok(s)&&Math.random()<.6)k='dunya';
 else k='genel';
 s.flags.amW=s.w;aileOn(s,k);
}
G.aileOn=aileOn;G.aileRel=aileRel;G.aileTick=aileTick;

/* yayın ve GPU alımı ailenin gözünden kaçmaz */
const _release=release;
G.release=release=function(s,p,price,nameIn){const rep=_release(s,p,price,nameIn);if(rep)aileRel(s,rep);return rep};
const _buyHW=buyHW;
G.buyHW=buyHW=function(s,id,n){const ok=_buyHW(s,id,n);if(ok&&G.HFT&&!s.flags.gpuMsg){s.flags.gpuMsg=1;aileOn(s,'gpu')}return ok};

/* ---------- aile üyeleri ---------- */
Object.assign(NPC,{
 anne:{n:'Annem',r:'Aile grubunun yöneticisi'},baba:{n:'Babam',r:'Garajın asıl sahibi'},
 eniste:{n:'Cevdet Enişte',r:'Bankacı, 22 yıldır aynı şubede'},ozan:{n:'Kuzen Ozan',r:'Lise son, her şeyi bilir'}
});
if(typeof TOONS!=='undefined'){
 TOONS.baba={sk:2,hd:'square',hr:'side',hc:'#8f8a86',hs:'#bdb8b2',mu:1,of:'sweater',oc:'#7a5c3e',ex:'frown'};
 TOONS.anne={sk:1,hd:'round',hr:'bob',hc:'#5a3a26',of:'cardigan',oc:'#2a9d8f',sc:'#fff',ex:'grin'};
 TOONS.eniste={sk:2,hd:'round',hr:'bald',mu:1,gl:'square',of:'suit',oc:'#5b5f6b',tc:'#8a1c2b',ex:'smirk'};
 TOONS.ozan={sk:1,hd:'round',hr:'cap',hc:'#222',cc:'#5b4bff',of:'hoodie',oc:'#ff8a3c',ex:'grin',phone:1};
}
if(typeof PORT_BG!=='undefined')Object.assign(PORT_BG,{baba:'#e6dccf',anne:'#d6f0ea',eniste:'#e3e6ee',ozan:'#ffe3cc'});
if(typeof VOICE!=='undefined')Object.assign(VOICE,{baba:[210,'square'],anne:[560,'triangle'],eniste:[260,'square'],ozan:[480,'sawtooth']});
if(typeof SCN_WHO!=='undefined')Object.assign(SCN_WHO,{baba:'garage',anne:'garage',eniste:'garage',ozan:'garage'});

/* Perde 1 ayarları: ilk model daha çabuk biter, teşvik kasayı tek başına doldurmaz */
if(G.HFT){byId(MSIZE,'m1').work=3;G.YZH=20000}

/* 2022: kripto çöktü, madenciler kartlarını ucuza satıyor. Perde 1'in ulaşılabilir donanımı. */
if(G.HFT)HW.splice(1,0,{id:'rig',n:'Madencinin kasası (8 ikinci el kart)',tf:8,p:6000,wk:1,host:60,from:0});

/* SohbetGPT gününden sonra gelen tek seferlik iş */
GIGS.push({id:'holding',n:'Holdinge "bize de SohbetGPT lazım" demosu',wk:3,pay:18000,minW:99999,d:'Yönetim kurulu SohbetGPT\'yi dün duydu, bugün "bizimki ne zaman çıkıyor" diye soruyor.'});

/* ---------- olaylar ---------- */
const fmt1=x=>(Math.round(x*10)/10).toString().replace('.',',');
Object.assign(EV,{
 baba:{t:'Babanın garajı',scene:'garage',who:'baba',lines:s=>[
  ['nar','Pazar akşamı. Baban garajın kapısında duruyor. Elinde arabanın anahtarı var.'],
  ['baba','Evladım, aylardır araba dışarıda. Kış geliyor. Senin yapay zekân kar küremeyi de biliyor mu?'],
  ['sen','Baba, çok yakında büyük bir şey olacak. Herkes bunu konuşacak.'],
  ['baba','Herkes ne konuşacak? Şu an ben konuşuyorum.']],
  txt:'Babana ne diyeceksin?',
  ch:[{t:'Garaja kira öde',d:'Ayda 300 $. Ailenin sabrı +15.',fx:s=>{s.flags.garajKira=300;s.aile=clamp(s.aile+15,0,100);return 'Baban parayı annene verdi. Annen sana geri verecek. Kimse bundan bahsetmeyecek.'}},
      {t:'Söz ver: hafta sonları evdesin',d:'8 hafta boyunca hafta sonu çalışamazsın. Ailenin sabrı +30.',fx:s=>{s.hsBan=s.w+8;if(s.hs){s.hs=false;trimBlk(s)}s.aile=clamp(s.aile+30,0,100);return 'Baban anahtarı cebine koydu. "Pazar kahvaltısı dokuzda" dedi. Bu bir rica değildi.'}}]},
 tukenme:{t:'Tükendin',scene:'garage',who:'kaan',lines:s=>[
  ['nar','Pazartesi sabahı alarm çaldı. Kalkamadın. Salı da kalkamadın.'],
  ['kaan','Ben de doktoramın son yılında böyle olmuştum. Bir hafta tamamen ara ver. Model bekler, ekran kartı bekler. Sen beklemezsin.']],
  ch:[{t:'Bir hafta dinlen',d:'Bu hafta hiçbir iş yapamazsın. Stres çok düşer.',fx:s=>{s.restW=s.w+1;s.stres=clamp(s.stres-30,0,100);aPost(s,'anne','Çorba getirdim, kapının önüne bıraktım. Kapıyı çalmadım, uyuyorsundur.');return 'Bir hafta uyudun. Annen her gün çorba getirdi. Model bu arada hiçbir şey öğrenmedi, sen öğrendin.'}}]},
 sohbetgun:{t:'SohbetGPT günü',major:1,scene:'tv',who:'ann',lines:s=>{
  const L=[],m=s.model,g=hwCount(s);
  L.push(['ann','Son dakika: ClosedAI, "SohbetGPT" adında bir sohbet robotunu herkese açtı. Beş günde bir milyon kullanıcı. Teyzeler, taksiciler, belediye başkanları... Herkes yapay zekâya bir şey soruyor.']);
  L.push(['gen1','"SohbetGPT\'ye kendimi anlattım, bana terapiste gitmemi söyledi." 2 milyon beğeni.']);
  L.push(m?['kaan',`Bekliyorduk ama bu kadarını değil. Elimizde ${m.n} var, puanı ${m.q}. Küçük ama yayında. Bugünden sonra "yayında bir modelin var mı" sorusu çok şey değiştirecek.`]:['kaan','Bekliyorduk ama bu kadarını değil. Ve elimizde hâlâ yayında bir model yok. Herkes koşmaya başladı, biz daha ayakkabı bağlıyoruz.']);
  L.push(s.aile>=55&&m?['baba','Evladım, televizyonda senin yaptığın şeyi anlatıyorlar! Komşulara "bizimki de bunu yapıyor" dedim. Garaj senin, araba dışarıda kalsın.']:s.aile>=55?['baba','Evladım, televizyonda bir şey anlatıyorlar. Senin şu iş galiba. Amerikalılar yapmış. Sen de yaparsın, değil mi?']:['baba','Bak işte, Amerikalılar yapmış bile. Sen o garajda aylardır ne yapıyordun?']);
  L.push(g?['kaan',`İyi ki donanımı ucuzken almışız. Yarından itibaren dünyadaki herkes kart arayacak.`]:['kaan','Bir de şu var: yarından itibaren dünyadaki herkes ekran kartı arayacak. Fiyatlar uçacak, kargolar gecikecek. Keşke ucuzken alsaydık.']);
  L.push(s.aware>=3?['gen2','İyi akşamlar, bir gazeteden arıyorum. "Türkiye\'nin SohbetGPT\'si kim olacak?" diye bir dosya hazırlıyoruz. Adınızı meetup\'larda duymuşlar.']:['nar','Telefonun bütün gece sessiz kaldı. Seni kimse tanımıyor. Henüz.']);
  if(s.cash>=25000)L.push(['kaan',`Kasada ${money(s.cash)} var. İyi, çünkü önümüzdeki aylarda her şey pahalanacak.`]);else if(s.cash<5000)L.push(['kaan','Kasa neredeyse boş. Dünya değişti ama kiramız değişmedi.']);
  L.push(['kaan','Artık insanlar yapay zekâ ürünü istiyor. Ürün geliştirebilir, araştırma yapabiliriz. Oyun bugün değişti.']);
  return L},
  txt:'Fırtına başladı. Hazırlığın ne kadar işe yarayacak?',
  ch:[{t:'Hadi bakalım',fx:s=>{
   const rep=[],m=s.model,g=hwCount(s),aw0=s.aware;
   s.flags.sgDone=s.w;s.unl.urun=1;
   joinC('genel')(s);s.seen.k_genel=s.w;
   if(m){const aw=2+m.q/6;s.aware=clamp(s.aware+aw,0,100);s.gigs.unshift('holding');rep.push(`Modelin hazırdı: bilinirlik +${fmt1(aw)}, bir holding demo istiyor (Para sekmesinde, ay sonuna kadar).`)}
   else rep.push('Yayında modelin yoktu: ilk dalgayı kaçırdın.');
   if(aw0>=3){s.aware=clamp(s.aware+3,0,100);rep.push('Gazete dosyasına girdin: bilinirlik +3.')}
   s.gpuDisc*=1.35;s.dlvMul*=1.5;
   rep.push(g?`Donanımını önceden almıştın. Bundan sonrakiler %35 daha pahalı ve kargo yavaş.`:'Ekran kartın yoktu. Artık %35 daha pahalılar ve kargo yavaş.');
   if(m&&s.aile>=55){s.aile=clamp(s.aile+15,0,100);rep.push('Baban gururlu: ailenin sabrı +15.')}
   else if(s.aile<55&&!m){s.aile=clamp(s.aile-10,0,100);s.stres=clamp(s.stres+10,0,100);rep.push('Baban ikna olmadı: ailenin sabrı −10, stres +10.')}
   s.a1={w:s.w,q:m?m.q:0,cash:Math.round(s.cash),aware:s.aware,gpu:g,aile:Math.round(s.aile),stres:Math.round(s.stres)};
   aPost(s,'anne','Televizyonda SohbetGPT diye bir şey söylediler. Senin yaptığın şey bu mu? Komşulara öyle dedim, artık öyle.');
   return 'Fırtına raporu: '+rep.join(' ')+' Perde 1 burada bitiyor. Prototip buraya kadar: oyun bundan sonra eski haliyle sürüyor, haftan ve ailen yanında kalıyor.'}}]}
});
