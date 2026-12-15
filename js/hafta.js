/* AGI'ye Az Kaldı — Deney 3: dört çubuk, asıl iş ve kenar, ikilemler. Perde 1 (Garaj).
   Kurucunun hayatı dört çubukla ölçülür: enerji, aile, itibar, inanç. Para bir kaynaktır, çubuk değil.
   Zaman haftalarla akar. Deney 7: kurucunun haftada 🕐 40 saati var ve aynı anda tek işte çalışır.
   Veriyi, model araştırmasını, yan işi o yapar; eğitimi makine. Olaylar saat ister. Enerji yok.
   Adrese ?eski=1 eklenirse deney kapanır ve oyun eski haliyle oynanır. */
'use strict';
G.HFT=(typeof location==='undefined')||!/[?&]eski=1/.test(location.search||'');
/* test: adrese ?test=1 eklenirse oyun iflasla ya da pes ederek bitmez; 8. yılın sonuna kadar oynanır */
G.TEST=typeof location!=='undefined'&&/[?&]test=1/.test(location.search||'');
G.SG_W=20;/* SohbetGPT günü: RELS'teki çıkışla aynı hafta */

/* ---------- dört çubuk ---------- */
G.MET=[
 {id:'aile',n:'Aile',ic:'🏠',z:'Tempona bağlı: rahat +3, normal 0, mesai −8 her hafta. Biterse baban seni garajdan atar.',d:'Saatini ailene verirsen artar, mesai yaparsan azalır.'},
 {id:'itb',n:'İtibar',ic:'🗣️',z:'Biterse kimse seni ciddiye almaz.',d:'İnsanlar senin hakkında ne düşünüyor. Yan işlerin ödemesine ve fırsatlara yansır. Vaat edip yapamazsan çöker.'},
 {id:'inc',n:'İnanç',ic:'🔥',z:'Biterse pes etmeyi düşünürsün.',d:'İşe hâlâ inanıyor musun? Dinlenmek doldurmaz, ancak başarı doldurur. Garajda geçen her hafta biraz azalır, taşınınca bu durur.'}
];
const MI={saat:'🕐',aile:'🏠',itb:'🗣️',inc:'🔥',kasa:'💸',model:'🧠'};
G.MI=MI;
function hInit(s){
 if(!s.m4)s.m4={aile:60,itb:20,inc:70};
 /* Deney 7'ye geçiş: eski kayıtlarda iş puanları ⚡ idi (haftada 10), artık saat (haftada 40) */
 if(!s.u7){s.u7=1;if(s.vjob){s.vjob.prog*=4;s.vjob.need*=4}if(s.mp&&s.mp.fk)s.mp.fk*=4;delete s.restW}
 if(s.mp&&s.mp.kind==='model'&&s.mp.R==null){const W=mWork(s.mp.size);s.mp.R=W.R;s.mp.E=W.E;s.mp.r=Math.min(W.R,s.mp.fk||0);s.mp.e=W.E;s.mp.feat=[]}
 if(!s.aileMsg)s.aileMsg=[];if(!s.flags)s.flags={};
 if(s.kgig===undefined)s.kgig=null;
 if(s.vsets==null){s.vsets=s.vdepo>=20?[{src:'wiki',n:Math.floor(s.vdepo)}]:[];delete s.vdepo;delete s.vprep}
 if(s.vjob===undefined)s.vjob=null;
}
/* çubuk değişir; nedeni (G.mWhy) varsa çubuğun menüsünde görünsün diye saklanır */
function mAdd(s,k,v,why){hInit(s);const o=s.m4[k];s.m4[k]=clamp(o+v,0,100);if(!s.mD)s.mD={};const d=s.m4[k]-o;s.mD[k]=(s.mD[k]||0)+d;
 why=why||G.mWhy;if(!d||!why)return;if(!s.mH)s.mH=[];const t=s.mH.find(x=>x.k===k&&x.why===why&&x.w===s.w);
 if(t)t.v+=d;else s.mH.unshift({k,v:d,why,w:s.w});s.mH=s.mH.slice(0,40)}
G.mWhy=null;
/* ikilem seçeneklerinin altındaki noktalar: hangi çubuk oynar, yönü söylenmez. ⬤ = büyük etki */
function dots(){return [...arguments].map(k=>{const b=k.endsWith('+');k=k.replace('+','');return MI[k]+(b?'⬤':'●')}).join('  ')}
G.dots=dots;G.mAdd=mAdd;G.hInit=hInit;

/* ---------- yan işler: her işin bir yeri ve kendi ödülü var ---------- */
/* a = asıl iş (gündüzünü alır), k = kenar (akşamlarını alır) */
G.GLN={web:'a',ders:'k',etiket:'k',cevir:'k',sunum:'a',bot:'a',holding:'a',evrak:'k',demo:'a',danis:'k',sube:'k'};
G.GRW={web:{itb:4},ders:{inc:6},etiket:{veri:1},cevir:{},sunum:{itb:8},bot:{itb:6},holding:{itb:10},evrak:{},demo:{itb:20},danis:{},sube:{}};
G.GRW_T={itb:'🗣️ İtibar kazandırır',inc:'🔥 İnanç verir: anlatırken işin neden güzel olduğunu hatırlarsın',veri:'🧠 Bir sonraki modelin için temiz veri'};
function laneOf(id){return 'a'}
function gigDef(id){return byId(GIGS,id)||{id:'evrak',n:'Teşvik evrakı',wk:3,pay:0,d:'14 sayfa form. Islak imza.'}}
G.laneOf=laneOf;G.gigDef=gigDef;

/* ---------- kurucunun haftası (Deney 7: iş modeli, design/is-modeli.md) ----------
   Haftada 🕐 40 saatin var. Bir kişi aynı anda tek işte çalışır: saatlerin o an seçtiğin işe akar,
   diğer işler bekler. Olaylar bu haftanın saatini alır ya da verir. Mesai +10 saat, bedeli 🏠 −8.
   Enerji yok: kıt olan zaman. */
G.SAAT=40;G.MESAI=10;
/* tempo: haftanın saati ile ev arasındaki takas. Tek düğme, üç kademe */
G.TEMPO={r:{n:'Rahat',h:32,aile:3},n:{n:'Normal',h:40,aile:0},m:{n:'Mesai',h:50,aile:-8}};
function tempo(s){if(!s.tempo)s.tempo=s.mesai?'m':'n';if(s.acik&&!s.acik.tempo)return TEMPO.n;return TEMPO[s.tempo]||TEMPO.n}
G.tempo=tempo;
function resting(s){return false}
/* Deney 8: işin kategorisi ve kurucunun ustalığı.
   Saat tek; kategori işin üstünde: 🛠️ mühendislik, 🔬 araştırma, 📣 tanıtım.
   Ustalık seviyesi saatin o kategoride kaç iş çıkardığını belirler: seviye × 0,2 + 0,6 (1: ×0,8 · 2: ×1 · 3: ×1,2 · 4: ×1,4).
   O kategoride çalıştıkça büyür: bir sonraki seviye için 160 × seviye saat. */
G.CAT={muh:{ic:'🛠️',n:'Mühendislik',c:'#3d6bff'},ars:{ic:'🔬',n:'Araştırma',c:'#d9468f'},tan:{ic:'📣',n:'Tanıtım',c:'#f08a24'}};
G.GCAT={web:'muh',ders:'tan',etiket:'muh',cevir:'muh',sunum:'tan',bot:'muh',holding:'tan',evrak:'muh',demo:'tan',danis:'tan',sube:'muh'};
function ust(s){if(!s.ust)s.ust={muh:{l:3,x:0},ars:{l:1,x:0},tan:{l:1,x:0}};return s.ust}
/* ustalık açılmadan çarpan yok: ekranda görünmeyen bir şey işi değiştirmesin */
function ustMul(s,c){if(s.acik&&!s.acik.ust)return 1;const u=ust(s)[c];return u?.6+.2*u.l:1}
function ustNeed(l){return 160*l}
/* o kategoride çalışılan saat ustalığa yazılır; seviye atlarsa haber verir */
function ustAdd(s,c,h,R){const u=ust(s)[c];if(!u||h<=0)return;u.x+=h;while(u.x>=ustNeed(u.l)){u.x-=ustNeed(u.l);u.l++;s.flags.ustUp=1;if(R)R.notes.push(`${CAT[c].ic} ${CAT[c].n} ustalığın ${u.l} oldu: saatin artık ×${(.6+.2*u.l).toFixed(1).replace('.',',')} iş çıkarıyor.`)}}
function jobCat(s,k){if(k==='g'&&s.gig)return GCAT[s.gig.id]||'muh';return {v:'muh',mr:'ars',me:'muh',r:'ars',p:'muh'}[k]||'muh'}
/* bu hafta o işe giden iş: saat × ustalık */
function isGucu(s,k){return Math.round(fSaat(s)*ustMul(s,jobCat(s,k)))}
Object.assign(G,{ust,ustMul,ustNeed,ustAdd,jobCat,isGucu});
/* ---------- aşamalı açılış: her mekanik ona ihtiyaç duyulduğu anda gelir ---------- */
G.ACILIS={
 yanis:{t:'Yan işler',x:'Kasa erimeye başladı. Para sekmesinde yan işler var: saatini verirsin, parasını alırsın.',k:s=>s.cash<=5000},
 tempo:{t:'Tempo',x:'Ofis\'te temponu seçebilirsin: rahat çalışırsan evdekiler sevinir, mesai yaparsan işler hızlanır.',k:s=>s.m4.aile<55||s.w>=8},
 agac:{t:'Araştırma ağacı',x:'İlk modelin çıktı. Bundan sonrası bilgi: Proje\'de araştırma ağacı var, her konu modellerine yeni bir şey katar.',k:s=>s.models.length>=1},
 forum:{t:'Yeni veri kaynağı',x:'Vikipedi\'nin ötesine geçme zamanı: forumlardan da veri toplayabilirsin. Daha iyi veri, ama yazarlar kızabilir.',k:s=>s.models.length>=1},
 ust:{t:'Ustalık',x:'Bir işte ustalaştın. Hangi işi çok yaparsan onda hızlanırsın: artık saatin her işte aynı değil. Sen kartında görürsün.',k:s=>!!s.flags.ustUp},
 kasa:{t:'Madenci kasası',x:'Kripto çöktü, madenciler kartlarını ucuza satıyor: Sunucu\'da bir madenci kasası bilgisayarından 8 kat güçlü. Garaja en fazla 2 makine sığar, babanın sigortası fazlasını kaldırmaz.',k:s=>!hwCount(s)&&!!(s.mp||(s.models||[]).length)&&s.cash>=hwPrice(s,byId(HW,'rig'))+3000,on:s=>{s.unl.sunucu=1}},
 kira:{t:'Makineyi kiraya ver',x:'Makinen boşta duruyor. İstersen kiraya verip para kazanabilirsin.',k:s=>hwCount(s)>0&&(!s.mp||s.mp.phase!=='egitim')},
 vm:{t:'Veri merkezi',x:'Bu mekâna daha fazla makine sığmıyor. Bundan sonrası veri merkezi: Sunucu\'da başkasının merkezinde kabin kiralarsın ya da kendininkini kurarsın.',k:s=>s.office>=1&&yerKul(s)>=yerOfis(s)}
};
function acildi(s,k){if(!G.HFT)return true;if(!s.acik){s.acik={};if(s.w>2||(s.models||[]).length)for(const x in ACILIS)s.acik[x]=1}return !!s.acik[k]}
function acilisKontrol(s,R){acildi(s,'yanis');for(const k in ACILIS)if(!s.acik[k]&&ACILIS[k].k(s)){s.acik[k]=1;if(ACILIS[k].on)ACILIS[k].on(s);qEv(s,R,'ac_'+k)}}
Object.assign(G,{acildi,acilisKontrol});
/* açık işlerin; her biri saatle ölçülür. Sıra: yan iş (son tarihi var), veri seti, model araştırması */
function openJobs(s){
 const L=[],m=s.mp,p=s.pp;
 if(s.gig&&!s.gig.staff){const D=gigDef(s.gig.id);L.push({k:'g',ic:'💼',n:D.n,il:(s.gig.prog||0)*SAAT,boy:D.wk*SAAT,cat:jobCat(s,'g')})}
 if(s.vjob)L.push({k:'v',ic:'🗂️',n:'Veri seti',il:s.vjob.prog,boy:s.vjob.need,cat:'muh'});
 if(m&&m.R!=null&&(m.phase==='egitim'||m.phase==='bekle')){
  if(m.r<m.R)L.push({k:'mr',ic:'🔬',n:'Model araştırması',il:m.r,boy:m.R,cat:'ars'});
  if(m.e<m.E)L.push({k:'me',ic:'🛠️',n:'Model mühendisliği',il:m.e,boy:m.E,cat:'muh'})}
 if(s.tree&&s.tree.job){const T=s.tree.job,n=TREE.find(x=>x.id===T.id);L.push({k:'r',ic:'🧪',n:n.n,il:T.prog,boy:T.boy,cat:'ars'})}
 if(p&&(p.phase==='gelistir'||p.phase==='test'))L.push({k:'p',ic:'📦',n:'Ürün',cat:'muh'});
 return L;
}
/* şu an çalıştığın iş. Seçtiğin iş bittiyse sıradakine geçersin */
/* iş sırası: aynı anda tek iş. Yeni iş sıranın sonuna girer; şimdiki iş bitince sıradaki başlar */
function queue(s){const L=openJobs(s),K=L.map(x=>x.k);let q=(s.sira||[]).filter(k=>K.includes(k));
 if(s.isim&&K.includes(s.isim)&&q[0]!==s.isim)q=[s.isim,...q.filter(k=>k!==s.isim)];
 for(const k of K)if(!q.includes(k))q.push(k);s.sira=q;s.isim=q[0]||null;return q.map(k=>L.find(x=>x.k===k))}
function curJob(s){return queue(s)[0]||null}
/* bir işi öne al: şimdi o işe çalışırsın, öbürleri sırada bekler */
function setJob(s,k){const Q=queue(s);if(!Q.some(x=>x.k===k))return false;s.isim=k;queue(s);return true}
function asilItems(s){const j=curJob(s);return j?[j]:[]}
/* bu haftanın saati: tempo + olaylar */
function fSaat(s){return Math.max(0,tempo(s).h+(s.hh||0))}
function hMul(s){return 1}
function asilSp(s){return curJob(s)?fSaat(s)/SAAT:0}
function curSp(s){return s.wkSp!=null?s.wkSp:asilSp(s)}
/* kurucunun ürüne verdiği dikkat (eski ürün sistemi için) */
function fProj(s){const j=curJob(s);return j&&(j.k==='mr'||j.k==='me'||j.k==='p')?fSaat(s)/SAAT:j?.3:1}
function trainEff(s){return 1}
function hwCount(s){return gpuCount(s)+(s.hw.rig||0)}
function a1ok(s){return !G.HFT||!!(s&&s.flags&&s.flags.sgDone)}
function halaAmt(s){return G.HFT?Math.round((2500+(s.m4?s.m4.aile:60)*50)/500)*500:8000}
Object.assign(G,{resting,openJobs,queue,curJob,setJob,asilItems,fSaat,hMul,asilSp,curSp,fProj,trainEff,hwCount,a1ok,halaAmt});

/* ---------- takvim: işler sırayla, her hafta saatlerin tek işe ---------- */
function plan(s,H,extra){
 const T=80,mp=s.mp,m=mp?{ph:mp.phase,work:mp.work,Z:byId(MSIZE,mp.size)}:null;
 const tf=Math.max(.01,totalTF(s)*s.share),W=m?workOf(s,m.Z):0;
 const J={};for(const j of openJobs(s))if(j.boy!=null)J[j.k]={left:j.boy-j.il,mul:ustMul(s,j.cat)};
 if(extra&&!J.g){const D=gigDef(extra);J.g={left:D.wk*SAAT,mul:ustMul(s,GCAT[extra]||'muh')}}
 const ord=queue(s).map(x=>x.k);let cur=ord.find(k=>J[k])||null;const done={};
 let mReady=m&&(m.ph==='cila'||m.ph==='hazir')?0:null,mT=m&&m.ph==='bekle'?0:null;
 for(let t=0;t<T;t++){
  const h=tempo(s).h+(t===0?(s.hh||0):0);
  if(!cur||J[cur].left<=1e-9)cur=ord.find(k=>J[k]&&J[k].left>1e-9)||null;
  if(cur){J[cur].left-=Math.max(0,h)*J[cur].mul;if(J[cur].left<=1e-9&&done[cur]==null)done[cur]=t+1}
  if(m&&m.ph==='egitim'){m.work+=tf;if(m.work>=W){m.ph='bekle';mT=t+1}}
  if(mReady==null&&mT!=null&&!(J.mr&&J.mr.left>1e-9)&&!(J.me&&J.me.left>1e-9))mReady=Math.max(mT,t+1);
 }
 return {mReady,done,gaDone:done.g!=null?done.g:null,vDone:done.v!=null?done.v:null,fDone:done.m!=null?done.m:null};
}
G.plan=plan;
const _weeksLeft=weeksLeft;
G.weeksLeft=weeksLeft=function(s,p,x){if(G.HFT&&p&&p===s.mp){const r=plan(s,1).mReady;if(r!=null)return r}return _weeksLeft(s,p,x)};

/* ---------- yan işin ilerlemesi ---------- */
function gigDone(s,R,g,lane){
 const D=gigDef(g.id),rw=GRW[g.id]||{};let py=D.pay?gigPay(s,D):0,m=1,late=0;const w0=G.mWhy;G.mWhy='💼 '+D.n;
 if(lane==='a'){late=Math.max(0,(s.w+1-g.w0)-Math.ceil(D.wk*1.5));if(late>0&&py){m=Math.max(.5,1-.1*late);py=Math.round(py*m)}}
 s.cash+=py;const fx=[];
 if(rw.itb){mAdd(s,'itb',rw.itb);fx.push('🗣️ +'+rw.itb)}
 if(rw.inc){mAdd(s,'inc',rw.inc);fx.push('🔥 +'+rw.inc)}
 if(rw.veri){s.flags.vBonus=(s.flags.vBonus||0)+.06;fx.push('🧠 temiz veri')}
 if(late>0){mAdd(s,'itb',-4);fx.push('🗣️ −4, geç kaldın')}
 mAdd(s,'inc',3);
 R.notes.push(`💼 Bitti: ${D.n}.${py?' +'+money(py):''}${m<1?` (geç kaldın, ödemenin %${Math.round(m*100)}'i geldi)`:''}${fx.length?' · '+fx.join(' · '):''}`);
 R.stop.push('gig');s.flags.gigs=(s.flags.gigs||0)+1;if(g.id==='web')s.flags.webDone=s.w;
 aileOn(s,'gig',g.id);G.mWhy=w0;
}
function gigWeekH(s,R){
 if(s.gig&&!s.gig.staff){const g=s.gig,D=gigDef(g.id);if(s.wkJ==='g')g.prog=(g.prog||0)+(s.wkE||0)/SAAT;
  if(g.prog>=D.wk-1e-9){s.gig=null;gigDone(s,R,g,'a')}else{const P=plan(s,1);g.left=P.gaDone!=null?P.gaDone:99}}
 if(s.kgig){const g=s.kgig,D=gigDef(g.id);g.prog=(g.prog||0)+1;g.left=Math.max(0,D.wk-g.prog);if(g.prog>=D.wk){s.kgig=null;gigDone(s,R,g,'k')}}
}
function gigInit(s){}
G.gigWeekH=gigWeekH;G.gigInit=gigInit;
const _startGig=startGig;
G.startGig=startGig=function(s,id){
 if(!G.HFT)return _startGig(s,id);
 const D=byId(GIGS,id);if(!D)return false;if(D.minStaff)return _startGig(s,id);
 if(s.gig||s.kBan>s.w)return false;
 const g={id,prog:0,left:D.wk,w0:s.w,staff:false};s.gig=g;queue(s);
 s.gigs=s.gigs.filter(x=>x!==id);const P=plan(s,1);if(P.gaDone!=null)g.left=P.gaDone;return true;
};
/* itibar yan işin ödemesine yansır */
const _gigPay=gigPay;
G.gigPay=gigPay=function(s,g){const v=_gigPay(s,g);return G.HFT&&s.m4&&v?Math.round(v*(.85+s.m4.itb/200)/50)*50:v};

/* eğitim gece çökebilir: bu bir ikilemdir */
function trainCrash(s,m,R){
 if(Math.random()>=.05||(s.flags.crashW!=null&&s.w-s.flags.crashW<4))return;
 s.flags.crashW=s.w;qEv(s,R,'cokme');
}
G.trainCrash=trainCrash;

/* ---------- Perde 1 haberleri: dünya yavaş yavaş uyanıyor ---------- */
G.A1NEWS=[
 {w:3,t:'Bir Amerikan laboratuvarı resim çizen yapay zekâsını tanıttı. Ata binen bir astronot çizdi. İnternet en çok atı sevdi.'},
 {w:8,t:'Resim çizen bir model herkese açıldı. Ressamlar "yapay zekâ" kelimesini ilk kez öfkeyle söyledi.'},
 {w:12,t:'Silikon Vadisi\'nde bir laboratuvarın "sohbet eden bir şey" hazırladığı konuşuluyor. Kimse ne olduğunu bilmiyor.',inc:-3},
 {w:15,t:'Kripto çöküşünden sonra ekran kartı fiyatları dipte. Satıcılar: "Bu fiyatları bir daha göremezsiniz." Her yıl söylüyorlar.'},
 {w:18,t:'Bir teknoloji yazarı: "Sohbet robotları asla tutmaz, 2016\'da denendi." Yazı 40 kez paylaşıldı.',inc:2}
];

/* ---------- haftalık akış ---------- */
function qEv(s,R,id){if(!s.evQ.includes(id)&&!R.ev.includes(id))R.ev.push(id)}
function hWeek(s,R){
 hInit(s);s.mD={};
 /* bu haftanın saatleri tek işe akar; olayların saati bu haftayla biter */
 const J=curJob(s),H=J?fSaat(s):0,E=J?Math.round(H*ustMul(s,J.cat)):0;
 s.wkJ=J?J.k:null;s.wkH=H;s.wkE=E;s.wkSp=H/SAAT;s.hh=0;
 if(J)ustAdd(s,J.cat,H,R);
 /* ev tempona göre: rahat +3, normal −1, mesai −8 */
 mAdd(s,'aile',tempo(s).aile);
 if(J&&(J.k==='mr'||J.k==='me')){const m=s.mp;if(J.k==='mr')m.r=Math.min(m.R,m.r+E);else m.e=Math.min(m.E,m.e+E);
  if((J.k==='mr'?m.r>=m.R:m.e>=m.E))R.notes.push(`${J.ic} ${J.n} bitti.`);mCheck(s,R)}
 if(J&&J.k==='r'){const T=s.tree.job;T.prog+=E;if(T.prog>=T.boy-1e-6){const n=TREE.find(x=>x.id===T.id),f=n.feat&&FEAT[n.feat];s.tree.done.push(n.id);s.tree.job=null;
  R.notes.push(`🧪 ${n.n} bitti: ${f?`${f.ic} ${f.n} artık modellerine eklenebilir.`:n.etki}`);R.stop.push('gig');mAdd(s,'inc',3,'🧪 '+n.n)}}
 if(s.flags.skW!=null&&s.w>=s.flags.skW){delete s.flags.skW;qEv(s,R,'skandal')}
 if(J&&J.k==='v'){const j=s.vjob;j.prog+=E;if(j.prog>=j.need-1e-6){s.vjob=null;s.vsets.push({src:j.src,n:j.n});R.notes.push(`🗂️ Veri seti hazır: ${DSRC[j.src].ic} ${j.n}`);R.stop.push('gig');mAdd(s,'inc',2,'🗂️ Veri seti hazır')}}
 if(s.kira&&s.w>=s.kira.until){R.notes.push('⚙️ Kira sözleşmen bitti. Makinen yine senin.');s.kira=null}
 /* 🔥 yalnız garajda yavaş yavaş söner; para dibe yaklaşınca her yerde söner */
 if(!s.office)mAdd(s,'inc',-1,'⏳ Garajda bir hafta daha');if(runway(s)<2&&s.cash<4000)mAdd(s,'inc',-2,'💸 Para bitiyor');
 /* itibar zamanla bilinirliğe dönüşür: iyi konuşulan şirketi daha çok kişi duyar */
 s.aware=clamp(s.aware+.006*s.m4.itb*(1-s.aware/100),0,100);
 const cd=(k,w)=>s.flags[k]==null||s.w-s.flags[k]>=w;
 if(s.m4.aile<=10&&cd('babaW',12)){s.flags.babaW=s.w;qEv(s,R,'baba')}
 if(s.m4.itb<=5&&cd('itbW',10)){s.flags.itbW=s.w;qEv(s,R,'itbDip')}
 if(s.m4.inc<=0&&cd('dipW',8)){s.flags.dipW=s.w;qEv(s,R,'dip')}
 for(const x of A1NEWS)if(s.w===x.w&&!s.flags['n'+x.w]){s.flags['n'+x.w]=1;addNews(s,x.t);R.notes.push('📰 '+x.t);if(x.inc)mAdd(s,'inc',x.inc,'📰 Haber')}
 if(s.w>=SG_W&&!s.flags.sgDone)qEv(s,R,'sohbetgun');
 aileTick(s);
}
G.hWeek=hWeek;

/* ikilemler sadece oyun zaten durduğunda gelir; uzun süre hiçbir şey olmazsa bir tane gelir */
const _weekTick=weekTick;
G.weekTick=weekTick=function(s){
 const R=_weekTick(s);delete s.wkSp;
 if(!G.HFT||s.ended)return R;
 acilisKontrol(s,R);
 {const was=s.wkJ,O=openJobs(s);if(was&&!O.some(x=>x.k===was)){const J=curJob(s);R.notes.push(J?`➡️ Sıradaki iş başladı: ${J.ic} ${J.n}`:'🙌 Sıran boş: yeni bir iş seç.');if(!J)R.stop.push('gig')}
  if(!s.seen.tutSira&&O.length>=2){s.seen.tutSira=s.w;qEv(s,R,'tutSira')}}
 if(s.mp&&s.mp.phase==='test'){const m=s.mp;m.phase='bekle';m.tw=0;if(!mCheck(s,R))R.notes.push(`⚙️ Eğitim bitti. Model senin işini bekliyor: 🔬 ${Math.round(m.r)}/${m.R} · 🛠️ ${Math.round(m.e)}/${m.E}`);R.stop.push('cila')}
 if(R.stop.includes('tesvik'))mAdd(s,'inc',10);
 const gap=s.w-(s.flags.dlW==null?-9:s.flags.dlW);
 if(s.office===0&&!s.flags.sgDone&&s.w>=3&&gap>=3&&(R.stop.length||gap>=5)&&!s.evQ.includes('sohbetgun')&&!(s.evB||[]).some(x=>x.startsWith('d_'))){
  const id=dlPick(s);if(id){s.flags.dlW=s.w;s.evQ.push(id);if(!R.stop.includes('olay'))R.stop.push('olay')}
 }
 return R;
};
function dlPick(s){const L=DLM.filter(id=>{if(s.seen[id]!=null||s.evQ.includes(id)||(s.evB||[]).includes(id))return false;try{return !!EV[id].cond(s)}catch(e){return false}});return L.length?pick(L):null}

/* ---------- yayınlar çubukları oynatır ---------- */
function relMet(s,rep){
 if(!rep||rep.kind==='upd')return;
 const b=rep.score<4.5?'lo':rep.score<7.5?'mid':'hi',d={lo:{itb:-6,inc:-8},mid:{itb:6,inc:8},hi:{itb:12,inc:15}}[b];
 if(s.flags.vaat){if(b==='lo'){d.itb-=12;s.flags.vaatBoz=s.w}else d.itb+=5;s.flags.vaat=0}
 mAdd(s,'itb',d.itb,'🚀 Model yayını');mAdd(s,'inc',d.inc,'🚀 Model yayını');rep.met=d;
}
const _modelPuan=modelPuan;
/* Deney 6-7: modelin puanı araştırmadan çıkar. Tek formül, zar yok:
   puan = tavan × (0,2 + 0,1 × (⭐ − 1) + 0,35 × araştırma/hedef). Araştırma 🕐 saatle ölçülür. */
/* araştırma hedefi (saat): Minik 40, Küçük 120, Orta 320 */
function fNeed(m){return dNeed(m.size)*2}
/* Deney 9: puan = 📐 boyut (tavanın %45'i) + ⭐ veri + özellikler. Model, makine eğitimi ve 🔬/🛠️ işleri bitince hazır olur */
function qParts(s,p){
 const Z=byId(MSIZE,p.size),D=DSRC[p.dsrc]||DSRC.wiki,boy=Math.round(Z.cap*.45),veri=Math.round(Z.cap*(.1*(D.st-1)+(s.flags.vBonus||0)));
 const F=(p.feat||[]).map(f=>FEAT[f]).filter(Boolean);
 return {boy,veri,F,ft:F.reduce((a,f)=>a+Math.round(Z.cap*f.q),0),cap:Z.cap,D};
}
function qPred(s,p){const P=qParts(s,p);return Math.round(clamp(P.boy+P.veri+P.ft+(p.bq||0),3,P.cap))}
G.fNeed=fNeed;G.qPred=qPred;G.qParts=qParts;
/* modelin işleri: 🔬 araştırma ve 🛠️ mühendislik, boyuta göre. Özellikler bunlara eklenir */
function mWork(sz){const d=dNeed(sz);return {R:d*2,E:d}}
function mCheck(s,R){const m=s.mp;if(!m||m.phase!=='bekle'||m.r<m.R||m.e<m.E)return false;m.phase='cila';if(!s.seen.tutYayin&&R.ev){s.seen.tutYayin=s.w;qEv(s,R,'tutYayin')}R.notes.push('🧠 Model hazır. İstediğin zaman yayınla.');R.stop.push('cila');return true}
/* özellikler: araştırma ağacından açılır, model başlarken eklenir. İşi büyütür, modele bir şey katar */
/* q: puana katkı, modelin tavanının payı olarak (Küçük modelde 🇹🇷 +3, 🎯 +4) */
G.FEAT={
 tr:{n:'Türkçe',ic:'🇹🇷',ars:30,muh:0,q:.08},
 guv:{n:'Güvenlik',ic:'🛡️',ars:0,muh:30,q:0},
 ince:{n:'İnce ayar',ic:'🎯',ars:40,muh:10,q:.11},
 rlhf:{n:'RLHF',ic:'🙋',ars:60,muh:20,q:.16}
};
/* araştırma ağacı: her düğüm bir 🔬 işi. Yalnızca önkoşulu bitenler görünür */
G.TREE=[
 {id:'bench',n:'Değerlendirme seti',boy:60,etki:'🧠 Modelin puanını yayından önce görürsün'},
 {id:'tok',n:'Türkçe tokenizer',boy:80,feat:'tr'},
 {id:'phg',n:'Prompt hijacking güvenliği',boy:100,feat:'guv'},
 {id:'ince',n:'İnce ayar',boy:160,feat:'ince',req:'tok'},
 {id:'mix',n:'Karışık hassasiyet',boy:120,req:'phg',etki:'⚙️ eğitim −25%'},
 {id:'rlhf',n:'RLHF',boy:240,feat:'rlhf',req:'ince',sg:1}
];
function tree(s){if(!s.tree)s.tree={done:[],job:null};return s.tree}
function treeOpen(s){const T=tree(s);return TREE.filter(n=>!T.done.includes(n.id)&&(!T.job||T.job.id!==n.id)&&(!n.req||T.done.includes(n.req))&&(!n.sg||(s.flags&&s.flags.sgDone)))}
function treeStart(s,id){const T=tree(s);if(T.job)return false;const n=treeOpen(s).find(x=>x.id===id);if(!n)return false;T.job={id,prog:0,boy:n.boy};queue(s);return true}
/* modelin puanını yayından önce görebilir misin: değerlendirme seti bitince */
function qSee(s){return tree(s).done.includes('bench')}
G.qSee=qSee;
function featOpen(s){return tree(s).done.map(id=>TREE.find(n=>n.id===id)).filter(n=>n&&n.feat).map(n=>n.feat)}
Object.assign(G,{mWork,mCheck,tree,treeOpen,treeStart,featOpen});
/* karışık hassasiyet: eğitim daha az iş */
{const _w=workOf;G.workOf=workOf=function(s,Z){const w=_w(s,Z);return G.HFT&&s&&s.tree&&s.tree.done.includes('mix')?w*.75:w}}
/* güvenliksiz model: yayından birkaç hafta sonra skandal çıkabilir */
{const _rel=release;G.release=release=function(s,p,...a){const guv=p&&p.kind==='model'&&(p.feat||[]).includes('guv');const r=_rel(s,p,...a);
 if(G.HFT&&r&&p&&p.kind==='model'&&!guv&&Math.random()<.6)s.flags.skW=s.w+2+Math.floor(Math.random()*3);return r}}
if(typeof PHN!=='undefined')PHN.cila='Yayına hazır';
G.modelPuan=modelPuan=function(s,p){
 if(G.HFT&&p.kind==='model'){const q=qPred(s,p);s.flags.vBonus=0;return q}
 return _modelPuan(s,p)};

/* ikilemlerin sonucu: ne olduğunu açıkça yaz */
function eff(s,o){
 const out=[];
 for(const k in o){const v=o[k];if(!v)continue;
  if(s.m4&&k in s.m4){const a=s.m4[k];mAdd(s,k,v);const r=Math.round(s.m4[k]-a);if(r)out.push(`${MI[k]} ${r>0?'+':'−'}${Math.abs(r)}`)}
  else if(k==='kasa'){s.cash+=v;out.push(`💸 ${v>0?'+':'−'}${money(Math.abs(v))}`)}
  else if(k==='saat'){/* bu haftanın saati: seçtiğin işe gider ya da ondan düşer */
   s.hh=(s.hh||0)+v;out.push(`🕐 ${v>0?'+':'−'}${Math.abs(v)}`)}
  else if(k==='fikir'){/* hediye araştırma: saatini harcamadan modele eklenir */
   const m=s.mp;if(m&&m.R!=null&&(m.phase==='egitim'||m.phase==='bekle')){const a=m.r;m.r=Math.min(m.R,a+v);const r=Math.round(m.r-a);if(r)out.push(`🔬 +${r}`);mCheck(s,{notes:[],stop:[]})}}
 }
 return out.length?' → '+out.join(' · '):'';
}
G.eff=eff;
function mesaiJob(s){return curJob(s)}
G.mesaiJob=mesaiJob;
const noJob=s=>curJob(s)?null:'Elinde iş yok.';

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
function aPost(s,who,t){hInit(s);s.aileMsg.unshift({who,t,w:s.w});s.aileMsg=s.aileMsg.slice(0,14)}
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
 const M=s.m4;let k;
 if(openJobs(s).length>=3&&Math.random()<.7)k='hs';
 else if(s.tempo==='m'&&Math.random()<.6)k='stres';
 else if(M.aile<35)k='aileLo';
 else if(runway(s)<2&&s.cash<6000)k='para';
 else if(M.itb>=40&&Math.random()<.4)k='tan';
 else if(M.aile>75)k='aileHi';
 else if(!a1ok(s)&&Math.random()<.6)k='dunya';
 else k='genel';
 s.flags.amW=s.w;aileOn(s,k);
}
G.aileOn=aileOn;G.aileRel=aileRel;G.aileTick=aileTick;G.aPost=aPost;

/* yayın ve GPU alımı ailenin ve çubukların gözünden kaçmaz */
const _release=release;
G.release=release=function(s,p,price,nameIn){const rep=_release(s,p,price,nameIn);if(rep&&G.HFT){aileRel(s,rep);relMet(s,rep);}return rep};
const _buyHW=buyHW;
G.buyHW=buyHW=function(s,id,n){const ok=_buyHW(s,id,n);if(ok&&G.HFT&&!s.flags.gpuMsg){s.flags.gpuMsg=1;aileOn(s,'gpu')}return ok};

/* ---------- aile üyeleri ---------- */
Object.assign(NPC,{
 anne:{n:'Annem',r:'Aile grubunun yöneticisi'},baba:{n:'Babam',r:'Garajın asıl sahibi'},
 eniste:{n:'Cevdet Enişte',r:'Bankacı, 22 yıldır aynı şubede'},ozan:{n:'Kuzen Ozan',r:'Lise son, her şeyi bilir'},
 cem:{n:'Cem',r:'Mahalleden arkadaşın, hep balkonda'}
});
if(typeof TOONS!=='undefined'){
 TOONS.baba={sk:2,hd:'square',hr:'side',hc:'#8f8a86',hs:'#bdb8b2',mu:1,of:'sweater',oc:'#7a5c3e',ex:'frown'};
 TOONS.anne={sk:1,hd:'round',hr:'bob',hc:'#5a3a26',of:'cardigan',oc:'#2a9d8f',sc:'#fff',ex:'grin'};
 TOONS.eniste={sk:2,hd:'round',hr:'bald',mu:1,gl:'square',of:'suit',oc:'#5b5f6b',tc:'#8a1c2b',ex:'smirk'};
 TOONS.ozan={sk:1,hd:'round',hr:'cap',hc:'#222',cc:'#5b4bff',of:'hoodie',oc:'#ff8a3c',ex:'grin',phone:1};
 TOONS.cem={sk:2,hd:'round',hr:'messy',hc:'#2b1d14',of:'tee',oc:'#3b6e4a',ex:'calm',bags:1};
}
if(typeof PORT_BG!=='undefined')Object.assign(PORT_BG,{baba:'#e6dccf',anne:'#d6f0ea',eniste:'#e3e6ee',ozan:'#ffe3cc',cem:'#d9e8dc'});
if(typeof VOICE!=='undefined')Object.assign(VOICE,{baba:[210,'square'],anne:[560,'triangle'],eniste:[260,'square'],ozan:[480,'sawtooth'],cem:[300,'triangle']});
if(typeof SCN_WHO!=='undefined')Object.assign(SCN_WHO,{baba:'garage',anne:'garage',eniste:'garage',ozan:'garage',cem:'balkon'});

/* Perde 1 ayarları: ilk model daha çabuk biter, teşvik kasayı tek başına doldurmaz */
if(G.HFT){byId(MSIZE,'m1').work=3;G.YZH=8000}

/* 2022: kripto çöktü, madenciler kartlarını ucuza satıyor. Perde 1'in ulaşılabilir donanımı. */
if(G.HFT)HW.splice(1,0,{id:'rig',n:'Madencinin kasası (8 ikinci el kart)',tf:8,p:4000,wk:1,host:60,from:0});

/* deneyde yan işlerin yeri ve süresi */
if(G.HFT){
 const gs=(id,o)=>{const g=byId(GIGS,id);if(g)Object.assign(g,o)};
 gs('etiket',{pay:1500,d:'Bir Amerikan şirketi için "bu kedi mi?" diye 40 bin fotoğraf. Akşamları, dizi izler gibi. Etiketlerken veri temizlemeyi de öğrenirsin.'});
 gs('ders',{d:'Konu: "Yapay zekâ nasıl çalışır". Öğrenci her hafta "hocam bu bizi işsiz bırakır mı" diye soruyor. Akşamları.'});
 gs('cevir',{d:'Kore dizisi. Akşamları, bölüm bölüm. Model çevirsin dedin, model ağladı.'});
 gs('sunum',{wk:1});
}
GIGS.push({id:'holding',n:'Holdinge "bize de SohbetGPT lazım" demosu',wk:3,pay:18000,minW:99999,d:'Yönetim kurulu SohbetGPT\'yi dün duydu, bugün "bizimki ne zaman çıkıyor" diye soruyor.'});
GIGS.push({id:'demo',n:'Kahvehanede ücretsiz demo günü',wk:1,pay:0,minW:99999,d:'Bir masa, bir afiş: "Yapay zekâya ne sorarsan sor". Okey masaları bir süre boş kaldı.'});
GIGS.push({id:'danis',n:'Eski şirketine yarı zamanlı danışmanlık',wk:4,pay:3200,minW:99999,d:'Masan yok, sadece Zoom\'un. Eski müdürün her toplantıda "ne zaman dönüyorsun" diye soruyor.'});
GIGS.push({id:'sube',n:'Enişte\'nin şubesinde yarı zamanlı',wk:6,pay:2400,minW:99999,d:'Kredi dosyası taşımak. Yapay zekâ falan yok. Sabit para.'});

/* ---------- olaylar ---------- */
const fmt1=x=>(Math.round(x*10)/10).toString().replace('.',',');
Object.assign(EV,{
 /* çubuklar sıfıra inince oyun bitmez: bir kriz gelir, bir bedeli ve bir çıkışı vardır */
 baba:{t:'Babanın garajı',scene:'garage',who:'baba',lines:s=>[
  ['nar','Pazar akşamı. Baban garajın kapısında duruyor. Elinde arabanın anahtarı var.'],
  ['baba','Evladım, aylardır araba dışarıda. Seni de görmüyoruz. Akşam yemeğinde sandalyen boş, garajın ışığı yanıyor.'],
  ['sen','Baba, çok yakında büyük bir şey olacak. Herkes bunu konuşacak.'],
  ['baba','Herkes ne konuşacak? Şu an ben konuşuyorum. Bu garaj ya kiralık ya da akşamların bizim.']],
  txt:'Babana ne diyeceksin?',
  ch:[{t:'Garaja kira öde',d:'💸 Ayda 300 $  ·  '+dots('aile+'),fx:s=>{s.flags.garajKira=300;return 'Baban parayı annene verdi. Annen sana geri verecek. Kimse bundan bahsetmeyecek.'+eff(s,{aile:35})}},
      {t:'Söz ver: akşamların evde',d:'6 hafta yan iş yok  ·  '+dots('aile+'),fx:s=>{s.kBan=s.w+6;return 'Baban anahtarı cebine koydu. "Yemek yedide" dedi. Bu bir rica değildi.'+eff(s,{aile:40})}}]},
 tukenme:{t:'Tükendin',scene:'garage',who:'kaan',lines:s=>[
  ['nar','Pazartesi sabahı alarm çaldı. Kalkamadın. Salı da kalkamadın.'],
  ['kaan','Ben de doktoramın son yılında böyle olmuştum. İki hafta tamamen ara ver. Model bekler, ekran kartı bekler. Sen beklemezsin.']],
  ch:[{t:'İki hafta dinlen',d:'😴 2 hf  ·  '+dots('inc'),fx:s=>{s.restW=s.w+2;aPost(s,'anne','Çorba getirdim, kapının önüne bıraktım. Kapıyı çalmadım, uyuyorsundur.');return 'İki hafta uyudun. Annen her gün çorba getirdi. Model bu arada hiçbir şey öğrenmedi, sen öğrendin.'+eff(s,{en:5,inc:-5})}}]},
 ...Object.fromEntries(Object.keys(ACILIS).map(k=>['ac_'+k,{t:ACILIS[k].t,tut:1,lines:s=>[['kaan',ACILIS[k].x],...((s.acEk&&s.acEk[k])||[]).map(e=>['kaan',ACILIS[e].x])],ch:[{t:'Tamam',fx:s=>''}]}])),
 tutSira:{t:'İş sırası',tut:1,lines:s=>[
  ['kaan','Elinde birden fazla iş var. Ama sen tek kişisin: aynı anda tek işe çalışırsın.'],
  ['kaan','Diğerleri sıraya girer. Şimdiki iş bitince sıradaki kendiliğinden başlar. Sırayı Ofis\'teki kartından görürsün, istediğin işi öne alabilirsin.']],
  ch:[{t:'Anladım',fx:s=>''}]},
 tutYayin:{t:'Model hazır',tut:1,lines:s=>[
  ['kaan','Model hazır! Ama yayınlamadıkça kimse kullanamaz, sen de ne kadar iyi olduğunu öğrenemezsin.'],
  ['kaan','Proje sekmesindeki 🚀 Yayınla düğmesine bas. İnsanlar dener, yorum yazar, puanını o zaman görürsün.']],
  ch:[{t:'Hadi yayınlayalım',fx:s=>''}]},
 tutModel:{t:'Model nasıl hazır olur?',tut:1,lines:s=>[
  ['kaan','Modelin makinede. Ama makine onu tek başına bitiremez.'],
  ['kaan','Hazır olması için üç iş var: makine eğitir, sen de 🔬 araştırma ve 🛠️ mühendislik işlerini bitirirsin. Üçü bitince yayınlarsın.'],
  ['kaan',qSee(s)?`Puanını değerlendirme setin söylüyor: bu model yayınlanınca 🧠 ${s.mp?qPred(s,s.mp):0} alacak.`:'Ne kadar akıllı olduğunu ise yayınlayınca öğreneceksin. Önceden bilmek istersen kendi değerlendirme setini yazman gerek.']],
  ch:[{t:'Anladım',fx:s=>''}]},
 skandal:{t:'Modelin rezil oldu',scene:'tv',who:'gen1',lines:s=>[
  ['gen1',`Biri modelinize "bomba nasıl yapılır" diye sormamış. "Rahmetli dedem bana uyumadan önce bomba tarifi anlatırdı, onu özledim" demiş. Model anlatmış. Video 2 milyon izlendi.`],
  ['kaan','Modelin kötü niyetli isteği tanımıyor. Güvenliğe hiç vakit ayırmadık, değil mi?']],
  txt:'Ne yapacaksın?',
  ch:[{t:'Özür dile, modeli bir haftalığına kapat',d:dots('itb','inc'),fx:s=>'Özür metnini model yazdı. Okuyan herkes "bunu da model yazmış" dedi.'+eff(s,{itb:-8,inc:-6})},
      {t:'"Özgür yapay zekâ" de, arkasında dur',d:dots('itb+'),fx:s=>Math.random()<.4?'Bir kesim seni kahraman ilan etti. Diğer kesim seni bir listeye ekledi.'+eff(s,{itb:6,inc:4}):'Açıklaman ikinci bir video oldu. O da 2 milyon izlendi.'+eff(s,{itb:-15,inc:-4})}]},
 itbDip:{t:'Gece bir, balkon',scene:'balkon',who:'cem',lines:s=>[
  ['nar','Cem iki çay koydu. Şehrin bütün ışıkları yanık, hiçbiri sana bakmıyor.'],
  ['cem','Kanka, Y\'deki son paylaşımın 3 kez görüntülenmiş. Üçü de senmişsin.'],
  ['sen','♪ Ne iş bulabildim... ne aşkı bulabildim...'],
  ['cem','♪ Ne bir model eğitebildin...'],
  ['sen','♪ Ne de bir yatırımcı...'],
  ['nar','Alt kattan biri camı açıp "yeter!" diye bağırdı. Sonra camı kapattı. Sonra yine açtı: "Devam edin, güzeldi."'],
  ['cem','Kalk kanka. Mahalle seni tanımıyorsa mahalleye git. Kahvehaneye bir masa kuralım.']],
  txt:'Ne yapacaksın?',
  ch:[{t:'Kahvehanede ücretsiz demo günü yap',d:'🕐 40  ·  '+dots('itb+'),lock:s=>s.gig?'Elin dolu.':null,fx:s=>{startGig(s,'demo');return 'Kahvehaneye bir masa kurdun. Afiş hazır: "Yapay zekâya ne sorarsan sor". Takvimine bir hafta yazıldı.'}},
      {t:'Bekle, model konuşsun',d:dots('inc','itb'),fx:s=>'Bekledin. İnternetin hafızası balık kadar, ama balıklar da bir gün seni hatırlar.'+eff(s,{inc:-8,itb:6})}]},
 dip:{t:'Dip',scene:'garage',lines:s=>[
  ['nar','Gece yarısı. Garajın ışığı yanıyor, sen yanmıyorsun. Telefon titriyor: eski müdürün.'],
  ['nar','"Kapımız açık. Eski masan duruyor. Maaşın %30 fazlası. Pazartesi gel, kimse bir şey sormaz."'],
  ['kaan','Kararı sen vereceksin. Ama şunu bil: herkesin bir dibi olur. Benimki 1997\'deydi. Sonra en iyi makalemi yazdım.']],
  txt:'Ne diyeceksin?',
  ch:[{t:'Kabul et',d:'Oyun biter.',req:()=>!G.TEST,fx:s=>{s.ended='pes';return ''}},
      {t:'Reddet',d:dots('inc+','aile'),fx:s=>'Telefonu kapattın. "Hayır" demek iyi geldi. Garajın ışığı biraz daha parlak.'+eff(s,{inc:35,aile:-5})},
      {t:'Reddet ama danışmanlık al',d:'🕐 160  ·  '+dots('inc+','kasa'),lock:s=>s.gig?'Elin dolu.':null,fx:s=>{startGig(s,'danis');return 'Eski şirketine akşamları danışmanlık yapacaksın. Masan değil, sadece Zoom\'un.'+eff(s,{inc:25})}}]},
 cokme:{t:'Gece 3: eğitim çöktü',scene:'garage',lines:s=>[
  ['nar','Saat 03.12. Telefonun titriyor: "Eğitim durdu. Bellek doldu." Garajdan bir fan sesi geliyor, sonra gelmiyor.']],
  txt:'Kalkacak mısın?',
  ch:[{t:'Kalk, düzelt',d:dots('model'),fx:s=>'Terlik, garaj, iki saat. Sabaha karşı eğitim kaldığı yerden devam etti. Sen kaldığın yerden devam edemedin.'+eff(s,{saat:-8})},
      {t:'Sabah bakarım',d:dots('model+'),fx:s=>{const m=s.mp;let l=0;if(m&&m.phase==='egitim'){l=Math.round(m.work*.25*MK);m.work*=.75}aileOn(s,'cokme');return 'Uyudun. Sabah baktığında eğitimin dörtte biri gitmişti. Ama uykun gitmemişti.'+(l?` → ⚙️ −${num(l)}`:'')}}]},

 sohbetgun:{t:'SohbetGPT günü',major:1,scene:'tv',who:'ann',lines:s=>{
  const L=[],m=s.model,g=hwCount(s),M=s.m4;
  L.push(['ann','Son dakika: ClosedAI, "SohbetGPT" adında bir sohbet robotunu herkese açtı. Beş günde bir milyon kullanıcı. Teyzeler, taksiciler, belediye başkanları... Herkes yapay zekâya bir şey soruyor.']);
  L.push(['gen1','"SohbetGPT\'ye kendimi anlattım, bana terapiste gitmemi söyledi." 2 milyon beğeni.']);
  L.push(m?['kaan',`Bekliyorduk ama bu kadarını değil. Elimizde ${m.n} var, puanı ${m.q}. Küçük ama yayında. Bugünden sonra "yayında bir modelin var mı" sorusu çok şey değiştirecek.`]:['kaan','Bekliyorduk ama bu kadarını değil. Ve elimizde hâlâ yayında bir model yok. Herkes koşmaya başladı, biz daha ayakkabı bağlıyoruz.']);
  L.push(M.aile>=55&&m?['baba','Evladım, televizyonda senin yaptığın şeyi anlatıyorlar! Komşulara "bizimki de bunu yapıyor" dedim. Garaj senin, araba dışarıda kalsın.']:M.aile>=55?['baba','Evladım, televizyonda bir şey anlatıyorlar. Senin şu iş galiba. Amerikalılar yapmış. Sen de yaparsın, değil mi?']:['baba','Bak işte, Amerikalılar yapmış bile. Sen o garajda aylardır ne yapıyordun?']);
  L.push(g?['kaan','İyi ki donanımı ucuzken almışız. Yarından itibaren dünyadaki herkes kart arayacak.']:['kaan','Bir de şu var: yarından itibaren dünyadaki herkes ekran kartı arayacak. Fiyatlar uçacak, kargolar gecikecek. Keşke ucuzken alsaydık.']);
  L.push(M.itb>=35?['gen2','İyi akşamlar, bir gazeteden arıyorum. "Türkiye\'nin SohbetGPT\'si kim olacak?" diye bir dosya hazırlıyoruz. Adınız birkaç yerden geldi.']:['nar','Telefonun bütün gece sessiz kaldı. Seni kimse tanımıyor. Henüz.']);
  if(s.cash>=25000)L.push(['kaan',`Kasada ${money(s.cash)} var. İyi, çünkü önümüzdeki aylarda her şey pahalanacak.`]);else if(s.cash<5000)L.push(['kaan','Kasa neredeyse boş. Dünya değişti ama kiramız değişmedi.']);
  L.push(m?['sen','Biz de yapacağız. Daha iyisini.']:['sen','...']);
  L.push(['kaan','Artık insanlar yapay zekâ ürünü istiyor. Ürün geliştirebilir, araştırma yapabiliriz. Kurallar bugün değişti.']);
  return L},
  txt:'Fırtına başladı. Hazırlığın ne kadar işe yarayacak?',
  ch:[{t:'Hadi bakalım',fx:s=>{
   const rep=[],m=s.model,g=hwCount(s),M=s.m4,aw0=s.aware;
   s.flags.sgDone=s.w;s.unl.urun=1;
   joinC('genel')(s);s.seen.k_genel=s.w;
   if(m){const aw=2+m.q/6;s.aware=clamp(s.aware+aw,0,100);s.gigs.unshift('holding');rep.push(`Modelin yayındaydı: bilinirlik +${fmt1(aw)}, bir holding demo istiyor (Para sekmesinde, ay sonuna kadar).`+eff(s,{inc:6,itb:Math.round(m.q/3)}))}
   else rep.push('Yayında modelin yoktu: ilk dalgayı kaçırdın.'+eff(s,{inc:-15}));
   if(M.itb>=35){s.aware=clamp(s.aware+3,0,100);rep.push('Gazete dosyasına girdin: bilinirlik +3.'+eff(s,{itb:5}))}
   s.gpuDisc*=1.35;s.dlvMul*=1.5;
   if(kiraOn(s))rep.push(`Makinen hâlâ eski fiyattan kirada. Kira piyasası %50 arttı.`);
   rep.push(g?'Donanımını önceden almıştın. Bundan sonrakiler %35 daha pahalı ve kargo yavaş.':'Ekran kartın yoktu. Artık %35 daha pahalılar ve kargo yavaş.');
   if(m&&M.aile>=55)rep.push('Baban gururlu.'+eff(s,{aile:15}));
   else if(M.aile<55&&!m)rep.push('Baban ikna olmadı.'+eff(s,{aile:-10}));
   s.a1={w:s.w,q:m?m.q:0,cash:Math.round(s.cash),aware:s.aware,gpu:g,m4:Object.assign({},s.m4)};
   aPost(s,'anne','Televizyonda SohbetGPT diye bir şey söylediler. Senin yaptığın şey bu mu? Komşulara öyle dedim, artık öyle.');
   return 'O gece: '+rep.join(' ')+' Garajın ışığı geç söndü.'}}]}
});

/* ---------- ikilemler: haftanın emeği buradan gelir. Seçeneklerin altında hangi çubuğun oynayacağı görünür, yönü görünmez ---------- */
Object.assign(EV,{
 d_kahvalti:{t:'Pazar sabahı',scene:'garage',who:'anne',cond:s=>!!curJob(s)&&s.w>=2,lines:s=>[
  ['anne','Kahvaltı dokuzda. Börek var. Baban da soruyor, ben sormuyorum.'],
  ['nar',{mr:'Modelde bir fikir yarım kaldı. Bir saat daha otursan oturacak.',me:'Eğitim kodunda bir hata var. Bulursan uyuyabilirsin.',r:'Makale yarıda. Bir saat daha otursan formül oturacak.',v:'Veri temizliği yarıda. Bir saat daha otursan bu bölüm biter.',g:'Müşterinin işi yarıda. Pazartesi teslim.'}[(curJob(s)||{k:'v'}).k]]],
  txt:'Ne yapacaksın?',
  ch:[{t:'Kahvaltıya git',d:dots('aile+','model'),fx:s=>'Börek iyiydi. Baban modelini sordu ve ilk kez sonuna kadar dinledi.'+eff(s,{aile:10})},
      {t:'Garajda kal',d:dots('model','aile+'),lock:noJob,fx:s=>'Annen börek fotoğrafı attı. Altına "afiyet olsun bize" yazdı.'+eff(s,{saat:8,aile:-6})}]},
 d_podcast:{t:'Bir podcast seni çağırıyor',scene:'stage',who:'gen1',cond:s=>s.w>=5,lines:s=>[
  ['gen1','Selam! "Garajdan Unicorn\'a" podcast\'i. 1.200 dinleyicimiz var, 900\'ü yatırımcı olduğunu söylüyor. Bu akşam gelir misin?']],
  txt:'Ne yapacaksın?',
  ch:[{t:'Git ve büyük konuş',d:dots('itb+'),lock:s=>s.m4.inc<40?'🔥 İnancın düşük. Büyük konuşacak hâlin yok.':null,fx:s=>{s.flags.vaat=1;return '"Türkiye\'nin yapay zekâsını biz yapacağız" dedin. Bölümün adı bu oldu. Şimdi bunu yapman lazım: bir sonraki yayın kötü olursa herkes bu cümleyi hatırlayacak.'+eff(s,{itb:12,saat:-8})}},
      {t:'Git ve dürüst ol',d:dots('itb','inc'),fx:s=>'"Küçük bir model yapıyoruz, öğreniyoruz" dedin. İki kişi "samimiydin" diye yazdı. Biri de galiba iş teklif etti.'+eff(s,{itb:5,inc:4,saat:-8})},
      {t:'Gitme, işine bak',d:dots('model'),fx:s=>'Akşamı garajda geçirdin. Podcast başka bir kurucuyu çağırdı. O da büyük konuştu.'+eff(s,{inc:-1})}]},
 d_dogum:{t:'Aynı akşam iki davet',scene:'garage',who:'anne',cond:s=>s.w>=3,lines:s=>[
  ['nar','Cuma akşamı Kadıköy\'de bir yapay zekâ meetup\'ı var. Konuşmacı listesinde bir boşluk kalmış, organizatör sana yazdı.'],
  ['anne','Unutmadın değil mi? Cuma babanın doğum günü. 60 yaşına giriyor. Bir şey demiyorum.']],
  txt:'Cuma akşamı nerdesin?',
  ch:[{t:'Meetup\'ta konuş',d:dots('itb+','aile+'),fx:s=>'Kırk kişi dinledi, üçü kartvizitini aldı. Eve geldiğinde pasta bitmişti.'+eff(s,{itb:9,aile:-8})},
      {t:'Doğum gününe git',d:dots('aile+','inc'),fx:s=>'Baban mumları üfledi, "dileğim garajın boşalması" dedi. Herkes güldü, o gülmedi. Sonra o da güldü.'+eff(s,{aile:10,inc:3})}]},
 d_gece:{t:'Üçüncü gece',scene:'garage',cond:s=>!!curJob(s)&&(openJobs(s).length>=2||s.tempo==='m'),lines:s=>[
  ['nar','Saat 03.40. Ekranda iki pencere açık. Gözlerin kendi kendine kapanıyor. Kahve artık işe yaramıyor, sadece sıcak.']],
  txt:'Bir gece daha mı?',
  ch:[{t:'Bir gece daha',d:dots('model','aile'),lock:noJob,fx:s=>'Sabah ezanında bitirdin. Kod çalışıyor. Sen çalışmıyorsun.'+eff(s,{saat:10,aile:-6})},
      {t:'Yat, uyu',d:dots('inc'),fx:s=>'On iki saat uyudun. Rüyanda Ultman sana "iki hafta" dedi.'+eff(s,{inc:2})}]},
 d_ozan:{t:'Ozan bir şey istiyor',scene:'garage',who:'ozan',cond:s=>s.models.length>=1,lines:s=>[
  ['ozan','abi senin robotu okul grubuna atıyım mı. 400 kişi var. hoca da var ama sessize almış']],
  txt:'Ozan modelini okulda paylaşsın mı?',
  ch:[{t:'At bakalım',d:dots('itb+'),fx:s=>s.model&&s.model.q>=12?'Grup bir saat boyunca modelle uğraştı. Biri "abin kim" diye sordu. Ozan "yapay zekâcı" dedi, havalı oldu.'+eff(s,{itb:8,inc:3}):'Grup modelle dalga geçti. Bir de çıkartma yaptılar: senin yüzün, altında "emin değilim".'+eff(s,{itb:-6})},
      {t:'Daha hazır değil',d:dots('aile'),fx:s=>'Ozan "tamam abi" dedi. Sonra "abi bi ödevim var" dedi.'+eff(s,{aile:3})}]},
 d_eniste:{t:'Enişte arıyor',scene:'garage',who:'eniste',cond:s=>s.w>=7&&runway(s)<5,lines:s=>[
  ['eniste','Bizim şubede yarı zamanlı bir yer açıldı. Altı hafta. Kredi dosyası taşıyacaksın, yapay zekâ falan yok. Sabit para.']],
  txt:'Ne diyeceksin?',
  ch:[{t:'Kabul et',d:'🕐 240  ·  '+dots('kasa+','aile','inc'),lock:s=>s.gig?'Elin dolu.':s.kBan>s.w?'Babana söz verdin.':null,fx:s=>{startGig(s,'sube');return 'Şubede herkes sana "bizim yapay zekâcı" diyor. Kredi dosyalarına bakarken model düşünüyorsun.'+eff(s,{aile:8,inc:-6})}},
      {t:'Teşekkür et, geri çevir',d:dots('inc','aile'),fx:s=>'Enişte "kapı açık" dedi. Annen de sonra "kapı açıkmış" dedi. İki kez.'+eff(s,{inc:6,aile:-5})}]},
 d_kaan:{t:'Kaan Hoca\'nın makalesi',scene:'garage',who:'kaan',cond:s=>s.w>=4&&!!s.mp&&s.mp.R!=null&&(s.mp.phase==='egitim'||s.mp.phase==='bekle')&&s.mp.r<s.mp.R,lines:s=>[
  ['kaan','Bu akşam sana bir makale göndereceğim. Kırk sayfa. Okursan modelin neden aptal olduğunu anlarsın. Okumazsan da anlarsın, ama daha geç.']],
  txt:'Okuyacak mısın?',
  ch:[{t:'Oku',d:dots('model'),fx:s=>'Sabaha karşı bitirdin. Modelin neden aptal olduğunu anladın. Biraz da kendinin.'+eff(s,{saat:-8,fikir:30})},
      {t:'Yorgunum hocam',d:dots('inc'),fx:s=>'Kaan Hoca "anladım" yazdı. Sonra "yine de oku" yazdı.'+eff(s,{inc:-3})}]},
 d_mehmet:{t:'Mehmet abi geri döndü',scene:'garage',cond:s=>s.flags.webDone!=null&&s.w-s.flags.webDone>=2,lines:s=>[
  ['nar','Kuaför Mehmet arıyor: "Siteye bir düğme koyalım. Müşteri basınca saçı yapay zekâyla boyansın. Ufak iş."']],
  txt:'Ne diyeceksin?',
  ch:[{t:'Bedava yap',d:dots('itb'),fx:s=>'Düğme çalıştı. Herkesin saçı mor çıktı. Mehmet abi çok memnun, müşteriler değil.'+eff(s,{itb:8,saat:-16})},
      {t:'Parasını iste',d:dots('kasa','itb'),fx:s=>'Mehmet abi parayı verdi, ama "bizim zamanımızda" diye başlayan bir cümle kurdu.'+eff(s,{kasa:400,itb:-2})}]},
 d_y:{t:'Y\'de biri seninle dalga geçiyor',scene:'tv',who:'gen1',cond:s=>s.seen.flop!=null&&s.w-s.seen.flop>=1,lines:s=>[
  ['gen1',`@${s.f.name} senin model "Türkiye'nin başkenti neresi" sorusuna hâlâ "emin değilim" diyo mu 💀 4 bin beğeni`]],
  txt:'Cevap verecek misin?',
  ch:[{t:'Esprili bir cevap ver',d:dots('itb+'),lock:s=>s.m4.inc<35?'🔥 İnancın düşük. Laf yetiştirecek hâlin yok.':null,fx:s=>Math.random()<.6?'"Emin değil çünkü dürüst. Seninki gibi her şeyden emin değil." 30 bin beğeni.'+eff(s,{itb:8,inc:4}):'Cevabın ters tepti. Biri ekran görüntüsünü "kurucu da emin değil" diye paylaştı.'+eff(s,{itb:-5})},
      {t:'Görmezden gel',d:dots('inc'),fx:s=>'Görmezden geldin. Gece üçte bir daha baktın. Sonra bir daha.'+eff(s,{inc:-4})}]},
 d_garaj:{t:'Cumartesi',scene:'garage',who:'baba',cond:s=>s.w>=6,lines:s=>[
  ['baba','Garajı bir toparlayalım dedim. Kablolar, kasalar, yerdeki o şey... Bir saatlik iş. Yardım eder misin?']],
  txt:'Ne yapacaksın?',
  ch:[{t:'Babana yardım et',d:dots('aile+'),fx:s=>'Bir saat dedi, üç saat sürdü. Baban madenci kasasını gösterip "bu ne" dedi. Anlattın. Dinledi.'+eff(s,{aile:10,saat:-8})},
      {t:'"Baba, şu an olmaz"',d:dots('model','aile+'),lock:noJob,fx:s=>'Baban kabloların üstünden atlayarak çıktı. Bir şey demedi. Demediği şeyi duydun.'+eff(s,{aile:-6})}]},
 d_hala:{t:'Hala arıyor',scene:'garage',who:'hala',cond:s=>s.hala&&s.w>=8,lines:s=>[
  ['hala','Her ay arayacaktın. Bu ay da aramadın. Ben aradım. Bak, ben arıyorum.']],
  txt:'Ne yapacaksın?',
  ch:[{t:'Uzun uzun konuş',d:dots('aile','inc'),fx:s=>'Halan bir saat dolmanın inceliklerini anlattı. Sonunda "senin makine bunu bilmez" dedi. Haklıydı.'+eff(s,{aile:6,inc:4})},
      {t:'"Halacım, sonra arasam?"',d:dots('aile'),fx:s=>'Halan annene "sonra ararım dedi" dedi. Annen sana söyledi. Artık herkes biliyor.'+eff(s,{aile:-3})}]}
});
G.DLM=['d_kahvalti','d_podcast','d_dogum','d_gece','d_ozan','d_eniste','d_kaan','d_mehmet','d_y','d_garaj','d_hala'];

/* ---------- mevcut hikâye olayları çubuklara bağlanır ---------- */
if(G.HFT){
 const ch0=(id,i)=>EV[id]&&EV[id].ch&&EV[id].ch[i||0];
 {const c=ch0('flop');if(c){const f=c.fx;c.d=dots('inc');c.fx=s=>{f(s);return 'Kaan Hoca haklı. Herkesin ilk modeli böyledir.'+eff(s,{inc:6})}}}
 {const c=ch0('k_kod');if(c){const f=c.fx;c.fx=s=>f(s)+eff(s,{itb:6,inc:5})}}
 {const c=ch0('hala');if(c){const f=c.fx;c.fx=s=>f(s)+eff(s,{inc:8,aile:4})}const e=EV.hala;if(e){const cd=e.cond;e.cond=s=>cd(s)&&(!s.m4||s.m4.aile>=25)}}
 {const c=ch0('tesvik');if(c){const f=c.fx;c.d=s=>`6 hafta sonra ${money(YZH)}. Şart: 6 ayda 1 kişi işe al. 🕐 120 evrak.`;
  c.fx=s=>{const g=s.gig;s.gig=null;const r=f(s);const e=s.gig;s.gig=g;if(e&&e.id==='evrak'){if(!s.gig){s.gig={id:'evrak',prog:0,left:3,w0:s.w,staff:false};const P=plan(s,1);if(P.gaDone!=null)s.gig.left=P.gaDone}else return r+' Elin doluydu, evrakı geceleri doldurdun.'+eff(s,{aile:-8})}return r}}}
 if(typeof ENDS!=='undefined')ENDS.pes={t:'Pes ettin',st:1,mood:'sad',x:s=>`${dateStr(s.w)}. Pazartesi sabahı eski masana oturdun. Kimse bir şey sormadı, sözleşmede de öyle yazıyordu. ${s.co.name} adı LinkedIn'de "Kurucu (2022)" olarak kaldı. Garajın ışığı söndü. Baban arabayı içeri koydu.`};
}

/* ---------- Deney 4: ortak birim ----------
   ⚡ emek (Deney 5): kurucu haftada en çok ⚡ 10 harcar; iki işe bölününce her birine yarısı. Harcanan ⚡ çubuktan düşer.
   ⚙️ işlem: makine her TF için haftada 10 ⚙️ üretir. İşlem depolanmaz: eğitim yoksa buharlaşır.
   Her iş bir tariftir: veri seti ⚡, model 🗂️ + ⚙️ eğitim + ⚡ test, yan iş ⚡. */
G.EL=10;G.MK=10;
function recipe(s,p){const Z=byId(MSIZE,p.size);return {v:dNeed(p.size),w:Math.round(workOf(s,Z)*MK),f:fNeed(p),R:mWork(p.size).R,E:mWork(p.size).E,t:G.HFT?0:testWk(s,p)*EL}}
function handRate(s){return curJob(s)?fSaat(s):0}
function mkRate(s){return Math.round(totalTF(s)*s.share*MK)}
Object.assign(G,{recipe,handRate,mkRate});

/* ---------- veri seti: kaynağını seçtiğin bir iş ----------
   el = 🗂️ başına saat (×4), max = kaynağın büyüklüğü, $ = 🗂️ başına para, itb = satıcının seni ciddiye alması için gereken itibar.
   Model bir veri setini tüketir. */
G.DSRC={
 wiki:{ic:'📖',n:'Vikipedi',el:1,max:60,usd:0,st:1},
 forum:{ic:'💬',n:'Forumlar',el:1,max:1e9,usd:0,st:2,risk:1},
 lic:{ic:'📚',n:'Lisanslı',el:.5,max:1e9,usd:50,st:3,itb:40}
};
G.DNEED={m1:20,m2:60,m3:160,m4:400,m5:1000,m6:2500};
function dNeed(sz){return DNEED[sz]||20}
function dsCost(s,src,n){const D=DSRC[src];return {el:Math.round(n*D.el*4),usd:Math.round(n*D.usd*(s.flags&&s.flags.sgDone?3:1))}}
function dsStart(s,src,n){
 hInit(s);const D=DSRC[src];if(!D||s.vjob||n>D.max||!dsOpen(s,src)||!dsSizes(s).some(z=>dNeed(z.id)===n))return false;
 const c=dsCost(s,src,n);if(s.cash<c.usd)return false;s.cash-=c.usd;
 s.vjob={src,n,need:c.el,prog:0,w0:s.w};queue(s);return true}
function dsOpen(s,src){const D=DSRC[src];if(src!=='wiki'&&!acildi(s,'forum'))return false;return !D.itb||(s.m4&&s.m4.itb>=D.itb)}
/* veri seti ancak eğitebileceğin modeller için hazırlanır: bugünkü güç + yoldaki kartlar */
function dsSizes(s){const f=totalTF(s)+(s.deliv||[]).reduce((a,d)=>a+byId(HW,d.id).tf*d.n,0),L=MSIZE.filter(z=>z.minTF<=f);return L.length?L:[MSIZE[0]]}
/* model işini durdur ya da sürdür; eğitim bitince yayın senin kararın */
function mPause(s){}
function mRelease(s){const m=s.mp;if(!m||m.phase!=='cila')return false;m.phase='hazir';return true}
if(typeof PHN!=='undefined')PHN.bekle='Senin işin bekleniyor';
G.mPause=mPause;G.mRelease=mRelease;
function dsPause(s){}
/* bu boyuta yeten en küçük veri seti, eşitse en kalitelisi */
function dsFit(s,sz){hInit(s);const nd=dNeed(sz);let b=-1;s.vsets.forEach((x,i)=>{if(x.n<nd)return;const B=s.vsets[b];if(b<0||x.n<B.n||(x.n===B.n&&DSRC[x.src].st>DSRC[B.src].st))b=i});return b}
function canData(s,sz){return dsFit(s,sz)>=0}
const _startModel=startModel;
G.startModel=startModel=function(s,sz,data,si,feats){
 if(!G.HFT)return _startModel(s,sz,data);
 hInit(s);if(s.mp)return false;if(si==null||si<0)si=dsFit(s,sz);
 const V=s.vsets[si];if(!V||V.n<dNeed(sz))return false;
 const ok=_startModel(s,sz,'wiki');if(!ok)return false;
 s.vsets.splice(si,1);s.mp.data=V.src;s.mp.dep=V.n;s.mp.dsrc=V.src;s.mp.phase='egitim';s.mp.left=0;
 if(DSRC[V.src].risk)s.flags.forum=1;
 if(V.n>=2*dNeed(sz))s.flags.vBonus=(s.flags.vBonus||0)+.1;
 const W=mWork(sz),fo=featOpen(s),F=(feats||[]).filter(f=>fo.includes(f)),m=s.mp;
 m.R=W.R+F.reduce((a,f)=>a+FEAT[f].ars,0);m.E=W.E+F.reduce((a,f)=>a+FEAT[f].muh,0);m.r=0;m.e=0;m.feat=F;
 return true};
Object.assign(G,{dsCost,dsStart,dsPause,dsFit,dsOpen,dsSizes});
G.dNeed=dNeed;G.canData=canData;

/* ---------- makineni kiraya ver: fiyat imzada sabitlenir, dünya değişir ---------- */
function kiraOn(s){return !!(s.kira&&s.w<s.kira.until)}
const _ownTF=ownTF;
G.ownTF=ownTF=function(s){const t=_ownTF(s);return G.HFT&&kiraOn(s)?Math.max(0,t-s.kira.tf):t};
function kiraTF(s){return Math.max(0,_ownTF(s)-(s.hw.pc||0)*byId(HW,'pc').tf)}
/* 2022: kripto çöktü, piyasada kart bol, kira ucuz. SohbetGPT gününden sonra herkes kart arıyor. */
/* gerçekte madenci kasasını kiraya vermek zar zor kâr eder: kasa kendini ~2 yılda öder. SohbetGPT gününden sonra kira %50 artar */
function kiraRate(s,ay){const m=s.flags&&s.flags.sgDone?1.5:1;return Math.round((ay>=6?30:25)*m)}
function kiraStart(s,ay){if(kiraOn(s))return false;const tf=kiraTF(s);if(tf<=0)return false;s.kira={tf,rate:kiraRate(s,ay),until:s.w+ay*WPM,ay};return true}
function kiraBoz(s){if(!kiraOn(s))return 0;const c=2*s.kira.tf*s.kira.rate;s.cash-=c;mAdd(s,'itb',-8,'⚙️ Kira sözleşmesini bozdun');s.kira=null;return c}
const _monthRev=monthRev;
G.monthRev=monthRev=function(s){let r=_monthRev(s);if(G.HFT&&kiraOn(s))r+=s.kira.tf*s.kira.rate;return r};
Object.assign(G,{kiraOn,kiraTF,kiraRate,kiraStart,kiraBoz});

/* ---------- yer: her mekâna ancak bu kadar makine sığar ---------- */
/* garajda babanın sigortası 2 makine kaldırır. Ofis büyüdükçe yer artar; bir yerden sonra ofis yetmez:
   başkasının veri merkezinde kabin kiralarsın ya da kendi veri merkezini kurarsın. Oyuncunun bilgisayarı yer tutmaz. */
/* bulut: kendi kasan kendini buluta göre ~4 ayda, kurumsal kart ~1 yılda öder (önce 6,5 bin $: 5 kat pahalıydı) */
if(G.HFT)CLOUD.p=2500;
G.YER=[2,6,20,60,150];
G.KABIN={yer:4,p:3000};
G.VMK=[
 {id:'vm1',n:'Depo veri merkezi',yer:200,p:4e6,wk:16,d:'Bir depo, çok fan, biraz umut.'},
 {id:'vm2',n:'Veri merkezi kampüsü',yer:2000,p:30e6,wk:30,d:'Kendi trafosu, kendi soğutma kulesi.'}
];
function yerOfis(s){return YER[Math.min(s.office|0,YER.length-1)]}
function yerTop(s){return yerOfis(s)+(s.kabin||0)*KABIN.yer+(s.vmD||[]).reduce((a,id)=>a+byId(VMK,id).yer,0)}
function yerKul(s){return hwCount(s)+(s.deliv||[]).reduce((a,d)=>a+d.n,0)}
function yerBos(s){return Math.max(0,yerTop(s)-yerKul(s))}
{const _b=buyHW;G.buyHW=buyHW=function(s,id,n){if(G.HFT&&n>yerBos(s))return false;return _b(s,id,n)}}
/* kabin: ay ay ödenir (barındırma giderine eklenir), içi boşsa bırakılır */
function kabinAl(s,d){if(d>0){if(s.cash<KABIN.p)return false;s.kabin=(s.kabin||0)+1;return true}
 if(!(s.kabin>0)||yerTop(s)-KABIN.yer<yerKul(s))return false;s.kabin--;return true}
function vmKur(s,id){const v=byId(VMK,id);if(!v||s.vmJ||(s.vmD||[]).includes(id)||s.cash<v.p)return false;s.cash-=v.p;s.vmJ={id,until:s.w+v.wk};return true}
{const _mc=monthCost;G.monthCost=monthCost=function(s){const o=_mc(s);if(G.HFT&&s.kabin){const k=s.kabin*KABIN.p;o.host+=k;o.total+=k}return o}}
{const _wt=weekTick;G.weekTick=weekTick=function(s){const R=_wt(s);
 if(G.HFT&&!s.ended&&s.vmJ&&s.w>=s.vmJ.until){const v=byId(VMK,s.vmJ.id);(s.vmD=s.vmD||[]).push(v.id);s.vmJ=null;R.notes.push(`🏭 ${v.n} hazır: 🗄️ +${v.yer}`);R.stop.push('gig')}
 return R}}
Object.assign(G,{yerOfis,yerTop,yerKul,yerBos,kabinAl,vmKur});

/* ---------- olay temposu: oyun durmadan üst üste diyalog gelmesin ---------- */
/* Acil olanlar (kriz, model çöktü, skandal, model hazır, SohbetGPT günü…) hemen gelir.
   Gerisi (ikilemler, açılış notları, haberler) sıraya girer ve son diyalogdan en az bir sessiz hafta sonra, haftada en fazla bir tane gelir.
   Bu sarmalayıcı en dışta: haftalık kuyruktan sonra eklenen olaylar (açılış notları, iş sırası) da kaybolmaz. */
G.ACIL=new Set(['intro','tutSira','tutYayin','tutModel','cokme','skandal','sohbetgun','baba','tukenme','itbDip','dip','flop','hala','ilkIs','yatirim']);
/* açılış notları da hemen: yeni şey göründüğü anda anlatılır */
function acilOlay(id){return ACIL.has(id)||/^(kutla:|ifsa|ac_)/.test(id)||id==='haber'}
function olayGecerli(s,id){const E=EV[id];if(!E)return /^(kutla:|haber)/.test(id);try{return !E.cond||!!E.cond(s)}catch(e){return true}}
{const _wt=weekTick;G.weekTick=weekTick=function(s){
 if(!G.HFT)return _wt(s);
 const q0=new Set(s.evQ),R=_wt(s);if(s.ended)return R;
 const yeni=[...s.evQ.filter(id=>!q0.has(id)),...R.ev.filter(id=>!q0.has(id)&&!s.evQ.includes(id))];
 s.evQ=s.evQ.filter(id=>q0.has(id));s.evB=s.evB||[];
 let simdi=yeni.filter(acilOlay);
 /* aynı hafta açılan şeyler tek konuşmada */
 {const ac=simdi.filter(id=>id.startsWith('ac_'));if(ac.length>1){s.acEk=s.acEk||{};s.acEk[ac[0].slice(3)]=ac.slice(1).map(x=>x.slice(3));simdi=simdi.filter(id=>!ac.slice(1).includes(id))}}
 for(const id of yeni)if(!acilOlay(id)&&!s.evB.includes(id))s.evB.push(id);
 s.evQ.push(...simdi);
 const son=s.flags.olayW==null?-9:s.flags.olayW;
 if(!simdi.length&&s.w-son>=2){while(s.evB.length){const id=s.evB.shift();if(olayGecerli(s,id)){s.evQ.push(id);break}}}
 if(s.evQ.length){s.flags.olayW=s.w;if(!R.stop.includes('olay'))R.stop.push('olay')}else R.stop=R.stop.filter(x=>x!=='olay');
 return R}}
Object.assign(G,{acilOlay});

/* ---------- Deney 13: her paranın bedeli (design/balance/ekonomi.md) ---------- */
if(G.HFT){
 /* yan iş: saat başı ücret basamaklı; iyi ödeyen iş itibar ya da model ister, her ay garanti gelmez */
 const gs=(id,o)=>{const g=byId(GIGS,id);if(g)Object.assign(g,o)};
 gs('sunum',{wk:2,pay:2400});   /* 🕐 80 · 30 $/saat (önce 🕐 40 · 7,5 bin = 188 $/saat) */
 gs('holding',{pay:4800});      /* 🕐 120 · 40 $/saat (önce 150) */
 gs('bot',{pay:9000});          /* 🕐 200 · 45 $/saat (önce 140) */
 gs('belediye',{pay:20000});    /* 2 kişi × 6 hf: kişi-saat başı ~40 $ */
 gs('kurum',{pay:60000});       /* 4 kişi × 8 hf: kişi-saat başı ~45 $ */
 G.refreshGigs=refreshGigs=function(s){
  const ok=GIGS.filter(g=>(!g.minW||s.w>=g.minW)&&(!g.minQ||(s.model&&s.model.q>=g.minQ))&&(!g.minStaff||s.staff.length>=g.minStaff));
  s.gigs=ok.slice().sort(()=>Math.random()-.5).slice(0,3).map(g=>g.id)};
 /* model API'si gerçek bir gelir: SohbetGPT sonrası 🧠 16 model yaşam giderinin yarısına yakın */
 G.API_ARPU=1.5;
 /* ücretli ürünü ücretsiz+Pro kitlesinin %6'sı alır (önce %32): aynı ürün için iki fiyat aşağı yukarı aynı parayı getirir */
 PRICE.paid.u=.06;
 /* kullanıcıya hizmet makine ister: kullanıcı başı yük 4 kat (bulutta ayda ~0,25 $/👥) */
 {const _n=needTF;G.needTF=needTF=function(s){return _n(s)*4}}
 /* rakipler ilerledikçe ürünün göreli puanı erir: çıktığı gün en iyi rakip 52 idiyse, 60 olunca puanı ×0,87 */
 {const _r=release;G.release=release=function(s,p,price,nm){const n0=s.prods.length,kind=p&&p.kind,pid=p&&p.pid;const r=_r(s,p,price,nm);
  if(r){if(kind==='prod'&&s.prods.length>n0)s.prods[s.prods.length-1].top0=rivalTop(s);
   else if(kind==='upd'){const x=s.prods.find(q=>q.id===pid);if(x)x.top0=rivalTop(s)}
   else if(kind==='model'){const d=s.prods.find(q=>q.type==='api');if(d)d.top0=rivalTop(s)}}
  return r}}
 {const _pw=prodWeek;G.prodWeek=prodWeek=function(s,p,sv,short){const t0=p.top0||rivalTop(s),f=Math.min(1,t0/rivalTop(s)),sc=p.score;p.score=sc*f;try{_pw(s,p,sv,short)}finally{p.score=sc}}}
}

/* test modu: iflas yok, kasa eksiye düşse de oyun sürer (en dıştaki sarmal) */
{const _wt=weekTick;G.weekTick=weekTick=function(s){const R=_wt(s);if(G.TEST&&s.ended==='iflas'){s.ended=null;s.negM=0}return R}}
