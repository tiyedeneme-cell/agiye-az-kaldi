/* AGI'ye Az Kaldı v0.11 (Deney 17) — dünya motoru: çağlar, sonsuz mevsimler, haber ve Y akışı, tepkiler, Cem CTO.
   Ekran kodu yok (simülasyon da yükler). Ekran tarafı js/akis.js. Plan: design/hikaye-uzun.md. */
'use strict';
{
const DY=G;
function dny(s){if(!s.dny)s.dny={used:{},fc:0,nW:-9,yW:-9,cag:-1,mev:null,mevW:0,mevN:0,sok:null,sokF:0,sokUsed:[],ms:{},cem:0,tq:[],ex:0};return s.dny}
DY.dny=dny;
function cagOf(s){return Math.max(0,Math.min(8,yearOf(s.w)-2022))}
DY.cagOf=cagOf;
const CAG_MEV=[null,'cilgin','cilgin','bahar','duzelt','kis','bahar','cilgin'];
const MEV_SIRA=['cilgin','duzelt','kis','bahar'];
function mevsim(s){if(!G.HFT||!s.flags||!s.flags.sgDone)return null;const c=cagOf(s);const k=c<8?CAG_MEV[c]:(dny(s).mev||'cilgin');return k?Object.assign({id:k},DNY_MEVSIM[k]):null}
DY.mevsim=mevsim;
const rint=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
function vNo(s){return Math.max(3,yearOf(s.w)-2024+rint(0,2))}
function fillD(s,t,o){o=o||{};const tr=topRival(s);const u=typeof users==='function'?users(s):0;
 return String(t).replace(/\{co\}/g,s.co.name).replace(/\{p\}/g,o.p||(s.last&&s.last.n)||(s.co.name+' v1')).replace(/\{yil\}/g,yearOf(s.w))
  .replace(/\{(sehir|nesne|meslek|sayi|his)\}/g,(m,k)=>G.DNY_KELIME&&DNY_KELIME[k]?pick(DNY_KELIME[k]):m)
  .replace(/\{rc\}/g,tr?tr.n:'ClosedAI').replace(/\{rm\}/g,tr?tr.model:'GPT').replace(/\{u\}/g,num(o.u!=null?o.u:u)).replace(/\{v\}/g,o.v!=null?o.v:vNo(s)).replace(/\{m\}/g,o.m||'')}
DY.fillD=fillD;
/* "a-b|metin" satırı yalnız o çağlarda */
function okCag(line,c){const m=/^(\d)-(\d)\|/.exec(line);return !m||(c>=+m[1]&&c<=+m[2])}
const strip=line=>line.replace(/^\d-\d\|/,'');

/* ---------- eski aylık haberler bu havuza katılır, aylık seçim bu motora geçer ---------- */
if(G.HFT&&G.NEWS7&&G.NEWS7.length){for(const x of NEWS7){const c=x[0]===0?1:x[0]===1?3:5;(DNY_HABER[c]=DNY_HABER[c]||[]).push(x[2])}NEWS7.length=0}

/* ---------- akış sayacı: zildeki okunmamış sayısı bundan çıkar ---------- */
DY.addNews=addNews=function(s,t){s.news.unshift({t,w:s.w});s.news=s.news.slice(0,60);dny(s).fc++};
const HUNLU={ultman:9,elron:12,jen:7,gen4:5,deepsink:4,marc:4,masa:3,macro:3,burrito:2,ann:3,selin:2,berk:3,bakan:2,vesta:2};
DY.postY=postY=function(s,who,t,tag){const tx=fillT(s,fillD(s,t),{p:s.last&&s.last.n})+(tag?' '+tag:'');
 const b=(HUNLU[who]||1)*(40+(s.aware||0)*60)*(.5+Math.random());
 const y={who,t:tx,w:s.w,lk:Math.round(b),rt:Math.round(b*(.08+Math.random()*.15)),me:tx.includes(s.co.name)};
 s.yp.unshift(y);s.yp=s.yp.slice(0,60);dny(s).fc++;return y};
if(typeof aPost==='function'){const _ap=aPost;DY.aPost=aPost=function(s,who,t){_ap(s,who,t);dny(s).fc++}}
if(typeof inboxAdd==='function'){const _ia=inboxAdd;DY.inboxAdd=inboxAdd=function(s,who,t,d){_ia(s,who,t,d);dny(s).fc++}}

/* senden bahseden paylaşım ekranda küçük bir bildirim olur */
function tepki(s,key,o){const L=DNY_TEPKI[key];if(!L||!L.length)return null;const D=dny(s);
 const x=pickU(s,L.map((v,i)=>i),'tp_'+key);const [who,t]=L[x];const y=postY(s,who,fillD(s,t,o));D.tq.push({who,t:y.t});D.tq=D.tq.slice(-3);return y}
DY.dnyTepki=tepki;

/* ---------- haftalık dünya ---------- */
function haberSec(s){const c=cagOf(s),D=dny(s);
 if(c>=1&&c<=7){const L=DNY_HABER[c]||[];const free=L.map((t,i)=>i).filter(i=>!D.used['d'+c+':'+i]);
  if(free.length){const i=pick(free);D.used['d'+c+':'+i]=1;return fillD(s,L[i])}
  return fillD(s,pick(DNY_SABLON))}
 /* 2030 ve sonrası: mevsim haberi, şablon */
 const k=D.mev||'cilgin',L=DNY_MEVSIM_HABER[k];
 if(Math.random()<.55){const free=L.map((t,i)=>i).filter(i=>!D.used['m'+k+D.mevN+':'+i]);if(free.length){const i=pick(free);D.used['m'+k+D.mevN+':'+i]=1;return fillD(s,L[i])}}
 return fillD(s,pick(DNY_SABLON))}
function yYaz(s){const c=cagOf(s);if(c>=3&&G.DNY_Y_URET&&Math.random()<(c>=8?.45:.25)){const [who,t]=pick(DNY_Y_URET);postY(s,who,t);return}const ids=Object.keys(DNY_Y).filter(id=>DNY_Y[id].some(l=>okCag(l,c)));
 /* büyük isimler daha sık */
 const W=ids.map(id=>[id,(HUNLU[id]||1.5)]);let tot=W.reduce((a,x)=>a+x[1],0),r=Math.random()*tot,who=ids[0];for(const [id,w] of W){r-=w;if(r<=0){who=id;break}}
 const A=DNY_Y[who],I=A.map((l,i)=>i).filter(i=>okCag(A[i],c));const t=strip(A[pickU(s,I,'dy_'+who)]);postY(s,who,t)}
function mevsimIlerle(s,R){const D=dny(s);if(cagOf(s)<8)return;
 if(!D.mev){D.mev='cilgin';D.mevW=s.w;D.mevN=1;D.mevL=rint(18,30);sokBasla(s,R)}
 if(s.w-D.mevW>=D.mevL){const i=(MEV_SIRA.indexOf(D.mev)+1)%4;D.mev=MEV_SIRA[i];D.mevW=s.w;D.mevL=D.mev==='kis'?rint(14,24):rint(16,30);if(i===0){D.mevN++;sokBasla(s,R)}
  const M=DNY_MEVSIM[D.mev];addNews(s,`${M.ic} ${{cilgin:'Piyasada yeniden çılgınlık başladı. Herkes yine yapay zekâ diyor.',duzelt:'Yapay zekâ piyasasında düzeltme: yatırımcılar hesap soruyor.',kis:'Yapay zekâ kışı geldi: yatırım kesildi, donanım ucuzladı.',bahar:'Kıştan sonra bahar: küçük ekipler yeniden kullanıcı topluyor.'}[D.mev]}`);
  R.notes.push(`${M.ic} Piyasa: ${M.n}`);
  if(D.sok){const S=DNY_SOK.find(x=>x.id===D.sok);if(S&&D.sokF<S.t.length){addNews(s,S.t[D.sokF]);D.sokF++}}}}
function sokBasla(s,R){const D=dny(s);let L=DNY_SOK.filter(x=>!D.sokUsed.includes(x.id));if(!L.length){D.sokUsed=[];L=DNY_SOK}const S=pick(L);D.sok=S.id;D.sokUsed.push(S.id);D.sokF=1;addNews(s,S.t[0]);R.notes.push('📰 '+S.t[0]);
 const y=pick(S.y);postY(s,y[0],y[1])}
function cagDegis(s,R){const D=dny(s),c=cagOf(s);if(D.cag===c)return;const ilk=D.cag<0;D.cag=c;if(ilk||c<1)return;
 const T={1:'Yeni yıl, yeni çılgınlık: herkes "bize de SohbetGPT lazım" diyor.',2:'Para yağmuru başladı: yapay zekâ adı geçen her şirkete çek yazılıyor.',3:'Ajanlar yılı: yapay zekâ artık iş yapıyor, şirketler işten çıkarıyor.',4:'Fren zamanı: yasa koyucular yapay zekâyı masaya yatırdı.',5:'Balon mu? Yatırımcılar ilk kez hesap soruyor.',6:'Elektrik yılı: veri merkezleri şehirlerin elektriğini yiyor.',7:'"AGI\'ye az kaldı" sözü yılın sloganı. Herkes kendi AGI\'sini ilan ediyor.',8:'Yeni on yıl. Dünya artık yapay zekâsız düşünemiyor; piyasa mevsim mevsim dönüyor.'};
 addNews(s,`📺 ${yearOf(s.w)}: ${T[c]}`);R.notes.push(`📺 ${yearOf(s.w)}: ${T[c]}`);postY(s,'ann',`İyi akşamlar. ${yearOf(s.w)} yılına hoş geldiniz. Bu yıl da yapay zekâ.`)}

function dunyaHafta(s,R){const D=dny(s);
 cagDegis(s,R);mevsimIlerle(s,R);
 if(!s.flags.sgDone)return;
 /* haftada en çok bir haber, iki haftada bir ortalama */
 if(s.w-D.nW>=2&&(Math.random()<.5||s.w-D.nW>=4)){D.nW=s.w;addNews(s,haberSec(s))}
 if(s.w-D.yW>=1&&Math.random()<.55){D.yW=s.w;yYaz(s);if(Math.random()<.25)yYaz(s)}
 /* mevsim çubuğa: çılgınlıkta inanç artar, düzeltmede söner */
 const M=mevsim(s);if(M&&s.w%WPM===0&&M.inc&&s.m4)mAdd(s,'inc',M.inc,`${M.ic} Piyasa: ${M.n}`);
 /* kullanıcı eşikleri */
 const u=users(s);for(const m of [1e3,1e4,1e5,1e6,1e7,1e8])if(u>=m&&!D.ms['u'+m]){D.ms['u'+m]=1;if(m>=1e4)tepki(s,'users',{u:m})}
 if(s.negM===1&&!D.ms['kriz'+mon(s.w)]){D.ms['kriz'+mon(s.w)]=1;if(Math.random()<.6)tepki(s,'kriz')}
 /* Cem bir akşam balkondan yazar */
 if(!D.cem&&!D.cemQ&&!(s.exec&&s.exec.cto)&&(s.office>=1||s.staff.length>=2)&&s.w>=30){D.cemQ=s.w;s.evB=s.evB||[];if(!s.evB.includes('cemCto'))s.evB.push('cemCto')}
}
DY.dunyaHafta=dunyaHafta;
const _wt=weekTick;
DY.weekTick=weekTick=function(s){const R=_wt(s);if(G.HFT&&!s.ended){try{dunyaHafta(s,R)}catch(e){if(typeof console!=='undefined')console.error('dunya',e)}}return R};

/* ---------- mevsimler mevcut birimlerle işler: talep, donanım fiyatı, gider ---------- */
const _seg=segSize;
DY.segSize=segSize=function(s,id){const v=_seg(s,id);const M=G.HFT&&mevsim(s);return M?v*M.dem:v};
const _hp=hwPrice;
DY.hwPrice=hwPrice=function(s,h){const v=_hp(s,h);const M=G.HFT&&mevsim(s);return M?Math.round(v*M.hw):v};
const _mc=monthCost;
DY.monthCost=monthCost=function(s){const o=_mc(s);if(!G.HFT||!s.flags||!s.flags.sgDone)return o;const c=cagOf(s);let add=0;
 if(c>=6&&o.host){const e=Math.round(o.host*.25);o.host+=e;add+=e}
 {const og=DY.olcekGider(s);if(og){o.olcek=og;add+=og}}
 if(c>=4){const r=monthRev(s);if(r>200000){const M=mevsim(s);o.reg=Math.round(r*(M&&M.id==='kis'?.02:.03));add+=o.reg}}
 /* yatırımcı payı: hisse sattığın ortaklar, şirket büyüyünce kârdan pay ister (2029 sonrası, aylık kâr 1 milyonu geçince) */
 if(yearOf(s.w)>=2029&&s.own<1){const r=monthRev(s),k=r-o.total-add;if(k>1e6){o.pay=Math.round(k*(1-s.own)*.5);add+=o.pay}}
 if(G.p2Cost&&s.a2){const p=G.p2Cost(s,{total:o.total+add});for(const k in p){o[k]=p[k];if(k!=='vergiErt')add+=p[k]}}
 o.total+=add;return o};

/* ölçek gideri: kullanıcı büyüdükçe destek, ödeme altyapısı ve bant genişliği. Deney 17: 2029 sonrası kasa milyarlara kaçıyordu */
DY.olcekGider=s=>{const u=users(s)*svc(s);return u<20000?0:Math.round(monthRev(s)*.07+u*.3)};
/* fiyat baskısı: 2029'dan sonra yapay zekâ her yıl ucuzlar. AGI'n varsa daha yavaş */
DY.fiyatEndeks=s=>{if(!G.HFT)return 1;const y=yearOf(s.w)-2028,u=users(s);const doy=u>2e7?1/Math.sqrt(u/2e7):1;/* pazar doyar: herkes zaten bir yapay zekâ kullanıyor */
 if(y<=0)return doy;const f=Math.max(.45,Math.pow(.9,y));return (s.a2?Math.sqrt(f):f)*doy};
{const _pr=prodRev;DY.prodRev=prodRev=function(s,p){return _pr(s,p)*DY.fiyatEndeks(s)}}
/* ---------- tepkiler: senin yaptıkların akışa düşer ---------- */
const _rel=release;
DY.release=release=function(s,p,price,nameIn){const rep=_rel(s,p,price,nameIn);
 if(rep&&G.HFT){try{const sc=rep.score||0;tepki(s,sc<4?'relLo':sc<6.5?'relMid':'relHi',{p:rep.n});
  if(rep.kind==='model'&&!s.a2&&!(s.flags&&s.flags.agiP2)&&((rep.q>=55&&yearOf(s.w)>=2029)||rep.q>=65)){s.flags.agiP2=s.w;s.evQ.unshift('agiIlan')}}catch(e){}}
 return rep};
const _tr=takeRound;
DY.takeRound=takeRound=function(s,r){const x=_tr(s,r);if(G.HFT)tepki(s,'round');return x};
const _mo=moveOffice;
DY.moveOffice=moveOffice=function(s){const ok=_mo(s);if(ok&&G.HFT)tepki(s,s.office>=3?'ofisSat':'move');return ok};
if(typeof hireExec==='function'){const _he=hireExec;DY.hireExec=hireExec=function(s,k){const ok=_he(s,k);if(ok&&G.HFT&&!dny(s).ex){dny(s).ex=1;tepki(s,'exec')}return ok}}
const _rr=rivalRelease;
DY.rivalRelease=rivalRelease=function(s,rv,m,q,hit,txt,cheap,R){_rr(s,rv,m,q,hit,txt,cheap,R);const X=G.HFT&&DNY_RAKIP[rv.id];if(X&&s.flags&&s.flags.sgDone&&Math.random()<.8)postY(s,X[0],pick(X[1]).replace(/\{m\}/g,m))};

/* ---------- Cem CTO olur ---------- */
EV.cemCto={t:'Balkonda bir teklif',scene:'balkon',who:'cem',cond:s=>!dny(s).cem&&!(s.exec&&s.exec.cto),lines:s=>[
 ['cem','Dün gece senin o şeyin kodunu okudum. Çayı iki kez tazeledim. Eğitim döngüsünde bir yer var, her seferinde baştan yükleniyor.'],
 ['cem','Bunu ben düzeltirim. Maaş konuşmayalım, önce bir masa. Balkondan iyi olsun yeter.'],
 ['nar','Cem\'i yıllardır tanıyorsun. Okulda senin ödevlerini o kontrol ederdi. Şimdi şirketinde Teknik Direktör koltuğu boş.']],
 txt:'Cem ne olsun?',
 ch:[{t:'Cem CTO olsun',d:'🛠️ CTO · maaşı düşük · 🔥 🏠',fx:s=>{const D=dny(s);D.cem=1;s.exec=s.exec||{};s.exec.cto={n:'Cem',look:0,sal:Math.round(2400*(1+s.w/520)/50)*50,w:s.w,cem:1};s.morale=clamp((s.morale||70)+5,0,100);tepki(s,'cem');
   return 'Cem çay bardağını masana koydu: "Bundan sonra bu masa benim." Teknik ekibin artık onda; araştırma boşta kalınca sıradakini kendisi başlatıyor.'+eff(s,{inc:6,aile:2})}},
     {t:'Arkadaş kalsın',d:'🏠 · 🔥',fx:s=>{dny(s).cem=2;return 'Cem güldü: "Doğru karar. Ben balkonda daha yararlıyım." O akşam çay yine soğumadı.'+eff(s,{aile:4,inc:-1})}}]};

/* ---------- AGI ilanı: oyun bitmez, ikinci bölüm başlar (js/perde2.js) ---------- */
EV.agiIlan={t:'Bir sabah model konuştu',scene:'garage',who:'kaan',lines:s=>[
 ['nar',`Sabah dokuzda ${s.co.name}'nın son modeli kimse sormadan bir mesaj yazdı: "Günaydın. Testlerinizi okudum. İkisi yanlış. Düzelttim."`],
 ['kaan','Kırk yıl bekledim. Şimdi kırmızı kalemi kime vereceğiz?'],
 ['nar','Akşam haberlerinde adın geçiyor. Devlet bir heyet yolluyor, rakipler avukat tutuyor. Şirketin artık başka bir şey.']],
 txt:'Ne diyeceksin?',
 /* Deney 18 (yeniden test, sayfa 09): iki cevap gerçek bir tercih. Açıklayan ilk müşteri sözleşmesini alır; temkinli olan 4 hafta bağımsız test yaptırır, bir hata bulunur */
 ch:[{t:'"AGI\'ye ulaştık"',d:s=>`İkinci bölüm hemen başlar · ilk müşteri sözleşmesi 💰 +${money(agiSoz(s))}`,fx:s=>{const c=agiSoz(s);s.cash+=c;if(G.p2Basla)G.p2Basla(s);addNews(s,`🤝 ${s.co.name} AGI\'sinin ilk müşterisi belli oldu: büyük bir lojistik şirketi.`);return 'Basın toplantısında tek cümle söyledin. Salon önce sustu, sonra herkes aynı anda telefonuna sarıldı. Akşam ilk sözleşme imzalandı.'}},
     {t:'"Henüz değil, test ediyoruz"',d:'4 hafta bağımsız test · bir hata bulunabilir · 🗣️ +6',fx:s=>{s.flags.agiTest=s.w+4;return 'Temkinli konuştun. Bağımsız bir ekip dört hafta modeli deneyecek. Kimse inanmadı ama herkes saygı duydu.'+eff(s,{itb:6})}}]};
function agiSoz(s){return Math.round(Math.max(250000,monthRev(s)*1.5)/1000)*1000}
EV.agiTestSon={t:'Bağımsız test bitti',scene:'board',who:'kaan',lines:s=>[
 ['nar','Bağımsız ekip raporunu getirdi. Kırk sayfa övgü, bir sayfa hata: model pazartesiyi bazen haftanın ikinci günü sanıyor.'],
 ['kaan','Hatayı biz bulmadık, onlar buldu. Bunu da yaz.']],
 txt:'Şimdi ne diyeceksin?',ch:[{t:'"Test bitti. AGI\'ye ulaştık."',d:'İkinci bölüm başlar · 🧠 +1 · 🗣️ +3',fx:s=>{if(s.model)s.model.q=Math.min(99,s.model.q+1);if(G.p2Basla)G.p2Basla(s);return 'Rapor masadaydı, hata da içindeydi. Bu sefer herkes inandı.'+eff(s,{itb:3})}}]};
{const _wt=weekTick;DY.weekTick=weekTick=function(s){const R=_wt(s);if(s.flags&&s.flags.agiTest&&!s.a2&&s.w>=s.flags.agiTest&&!s.evQ.includes('agiTestSon')){s.flags.agiTest=0;s.evQ.unshift('agiTestSon');if(!R.stop.includes('olay'))R.stop.push('olay')}return R}}
if(G.ACIL){ACIL.add('agiIlan');ACIL.add('agiTestSon')}
}
