/* AGI'ye Az Kaldı v0.9 — oyun çekirdeği: haftalık akış, aynı anda model ve ürün, araştırma, rakip takvimi, para */
'use strict';
G.S=null;

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const byId=(arr,id)=>arr.find(x=>x.id===id);
G.clamp=clamp;G.rnd=rnd;G.pick=pick;G.byId=byId;
function num(n){n=+n||0;const a=Math.abs(n);const U=[[1e12,' Tn'],[1e9,' Mr'],[1e6,' Mn'],[1e3,' bin']];for(const [v,u] of U)if(a>=v){const x=n/v;return (Math.abs(x)>=100?Math.round(x):x.toFixed(Math.abs(x)>=10?0:1)).toString().replace('.',',').replace(',0','')+u}return Math.round(n).toString()}
function money(n){return (n<0?'-':'')+num(Math.abs(n))+' $'}
function pct(x,d=0){return '%'+(x*100).toFixed(d).replace('.',',')}
G.num=num;G.money=money;G.pct=pct;
function mon(w){return Math.floor(w/WPM)}
function mAbs(w){return mon(w)+START.m}
function dateStr(w){const m=mAbs(w);return AYLAR[m%12]+' '+(START.y+Math.floor(m/12))}
function monName(m){m+=START.m;return AYLAR[m%12]+' '+(START.y+Math.floor(m/12))}
function yearOf(w){return START.y+Math.floor(mAbs(w)/12)}
function weekStr(w){return (w%WPM+1)+'. hafta · '+dateStr(w)}
G.mon=mon;G.dateStr=dateStr;G.weekStr=weekStr;G.monName=monName;G.yearOf=yearOf;

/* ofis sanatının istediği yardımcılar */
function heads(s){return s.staff?s.staff.length:0}
function gpuCount(s){return (s.hw.g1||0)+(s.hw.g2||0)+(s.hw.g3||0)}
function tierOf(s){return clamp(s.office|0,0,4)}
G.heads=heads;G.gpuCount=gpuCount;G.tierOf=tierOf;
function cofW(){return 'kaan'}
G.cofW=cofW;
const hasR=(s,id)=>!!(s.res&&s.res.done[id]);
const path=(s,k)=>!!(s.path&&(s.path.a===k||s.path.b===k||s.path.c===k));
G.hasR=hasR;G.hasPath=path;

/* ---------- yeni oyun ---------- */
function newGame(o){
 const s={v:9,w:0,cash:6000,run:false,inbox:[],lq:{recent:[],last:{},mem:{},next:0,pend:[],hist:[],person:null,tone:null},era:0,acc:{rev:0,br:{}},exec:{},hrPol:'denge',
  f:{name:o.fname,look:o.look},co:{name:o.cname,logo:o.logo,slogan:pick(SLOGANS)},
  office:0,staff:[],nid:1,cands:[],gigs:[],gig:null,
  hw:{pc:1,g1:0,g2:0,g3:0},deliv:[],cloud:0,share:.8,rentOut:false,gpuDisc:1,dlvMul:1,
  models:[],model:null,mp:null,pp:null,prods:[],
  aware:0,impact:0,morale:75,pace:1,comm:{sempati:0},commW:-99,
  rivals:RIV8.map(r=>Object.assign({},r)),relI:0,rrel:[],
  news:[],newsUsed:{},yp:[],tags:[],
  seen:{},storyW:-99,evQ:[],
  unl:{ofis:1,proje:1},tabSeen:{},tut:1,
  rounds:{},own:1,loan:0,grants:{},hala:0,
  res:{done:{},cur:null,acc:0,bank:0},know:{},revMem:{},revUsed:{},
  path:{},shady:{hype:[],veri:0,bench:0,veriBan:0,cnt:0},
  lastRev:0,lastCost:0,lastBr:null,hist:[],reps:[],ms:{},flags:{},negM:0,pitchW:-99,prW:-99,mAw:0,mU:0,mNotes:[],
  log:[],ended:null,tokens:20
 };
 refreshCands(s);refreshGigs(s);
 if(G.HFT)hInit(s);
 return s;
}
G.newGame=newGame;

/* ---------- güç ---------- */
function ownTF(s){let t=0;for(const h of HW)t+=(s.hw[h.id]||0)*h.tf;return t}
function totalTF(s){return ownTF(s)+s.cloud*CLOUD.tf}
function training(s){return !!(s.mp&&s.mp.phase==='egitim')}
function trainTF(s){return training(s)?totalTF(s)*s.share:0}
function serveTF(s){return totalTF(s)-trainTF(s)}
function users(s){let u=0;for(const p of s.prods)u+=p.users;return Math.round(u)}
function ptOf(p){return p.type==='api'?PT_API:byId(PTYPES,p.type)}G.ptOf=ptOf;
function needTF(s){let n=0;for(const p of s.prods)n+=p.users*ptOf(p).inf/2000;return n*(hasR(s,'i_quant')?.7:1)}
function svc(s){const n=needTF(s);return n<=0?1:clamp(serveTF(s)/n,0,1)}
function idleTF(s){return Math.max(0,serveTF(s)-needTF(s)*1.1)}
G.ownTF=ownTF;G.totalTF=totalTF;G.trainTF=trainTF;G.serveTF=serveTF;G.users=users;G.needTF=needTF;G.svc=svc;G.idleTF=idleTF;G.training=training;

/* ---------- rakipler, dünya, trendler ---------- */
function liveRivals(s){return s.rivals.filter(r=>s.w>=r.from)}
function topRival(s){return liveRivals(s).sort((a,b)=>b.q-a.q)[0]}
function rivalTop(s){const r=topRival(s);return r?Math.max(10,r.q):10}
G.liveRivals=liveRivals;G.topRival=topRival;G.rivalTop=rivalTop;
function bestScore(s){return Math.max(0,...s.prods.filter(p=>p.type!=='api').map(p=>p.score))}
G.bestScore=bestScore;
/* dünyada yapay zekâ kullanan kişi sayısı (SohbetGPT'den sonra patlar) */
function worldAI(w){if(w<20)return 2e6+w*8e4;return 2e6+2.5e9/(1+Math.exp(-(w-160)/50))}
G.worldAI=worldAI;
function trendNow(s){let t=null;for(const x of TRENDS)if(x.w<=s.w)t=x;return t}
function trendMul(s,type){const t=trendNow(s);return t&&t.types.includes(type)?1.35:1}
G.trendNow=trendNow;G.trendMul=trendMul;
function rivalRelease(s,rv,m,q,hit,txt,cheap,R){
 rv.q=Math.max(rv.q,q);rv.model=m;
 s.rrel.unshift({w:s.w,r:rv.id,m,q:rv.q});s.rrel=s.rrel.slice(0,12);
 addNews(s,txt);R.notes.push(`📰 ${rv.n}: ${m} çıktı (puan ${Math.round(rv.q)}).`);
 if(cheap)s.flags.cheap=1;
 /* rakibin yeni modeli seninkinden iyiyse aynı alandaki ürünlerin biraz eskir */
 let hitN=0;for(const p of s.prods)if(hit.includes(p.type)&&(!s.model||s.model.q<rv.q)){p.appeal*=.88;hitN++}
 if(hitN)R.notes.push(`📉 ${m} yüzünden ${hitN} ürünün biraz kullanıcı kaybedecek.`);
 if(s.aware>=6)addTag(s,'mid',m.replace(/[^\wçğıöşüÇĞİÖŞÜ]/g,''));
 R.rel=1;
}
function rivalWeek(s,R){
 while(s.relI<RELS.length&&RELS[s.relI].w<=s.w){const x=RELS[s.relI++];const rv=byId(s.rivals,x.r);if(rv)rivalRelease(s,rv,x.m,x.q,x.hit,x.t,x.cheap,R)}
 if(s.relI>=RELS.length){/* takvim bitti: herkes kendi hızında */
  for(const rv of liveRivals(s)){rv.nx=rv.nx||(s.w+Math.round(rnd(30,50)));if(s.w>=rv.nx){const L=RIV_NEXT[rv.id];rv.ni=(rv.ni||0);const m=L[Math.min(rv.ni,L.length-1)]+(rv.ni>=L.length?' '+(rv.ni-L.length+2):'');rv.ni++;
   rivalRelease(s,rv,m,Math.min(97,rv.q+rnd(4,7)),['chat','api','kod'],`${rv.n} ${m} modelini çıkardı. Sunumda yine "devrim" dendi.`,rv.id==='deep',R);rv.nx=s.w+Math.round(rnd(34,52))}}
 }
 const t=trendNow(s);if(t&&s.flags.trendW!==t.w){s.flags.trendW=t.w;addNews(s,`Yeni trend: ${t.n}. ${t.d}`);R.notes.push(`📈 Trend: ${t.n}`)}
}

/* ---------- topluluklar ---------- */
function hasC(s,id){return !!s.comm&&s.comm[id]!=null}
G.hasC=hasC;
function segSize(s,id){if(!hasC(s,id))return 0;const g=byId(SEGS,id);return Math.min(g.max,g.base*Math.exp(g.gr*s.w/52))}
function haters(s){if(!hasC(s,'nefret'))return 0;return Math.round(segSize(s,'genel')*s.impact/100*.25+users(s)*s.impact/400)}
function segUsers(s){const o={};for(const g of SEGS)o[g.id]=0;for(const p of s.prods)for(const k in p.seg)o[k]+=p.seg[k];return o}
G.segSize=segSize;G.haters=haters;G.segUsers=segUsers;

/* ---------- ekip ve iş yükü ---------- */
/* ham haftalık üretim */
function out(s){
 let T=0,D=0,R=0,M=0;const fg=s.gig&&!s.gig.staff?.5:1;
 const sg=s.gig&&s.gig.staff?.7:1,mo=.7+.5*s.morale/100;
 /* deney: kurucunun katkısı, asıl işinde projeye ne kadar yer kaldığına bağlı */
 const fT=G.HFT?2*fProj(s):2*fg,fR=G.HFT?1.6*fProj(s):fg;
 T+=fT*mo;D+=fT*mo;R+=fR*mo;
 for(const p of s.staff){const k=p.sk*.8*mo*sg;
  if(p.role==='muh'){T+=k;}else if(p.role==='tas'){D+=k}else if(p.role==='ars'){R+=k*.6;T+=k*.25}else if(p.role==='paz'){M+=k;D+=k*.2}}
 const pk=(PACE[s.pace]||PACE[1]).k;T*=pk;D*=pk;R*=pk;M*=pk;
 if(s.exec){if(s.exec.cto){T*=1.15;R*=1.15}if(s.exec.cpo)D*=1.15;if(s.exec.cmo)M*=1.25}
 if(path(s,'open'))R*=1.3;
 return {T,D,R,M};
}
G.out=out;
/* yayındaki ürünlerin bakımı ekibin bir kısmını yer */
const UPK={s:[.5,.3],m:[1.2,.8],l:[2.6,1.6]};
function upkeep(s){let T=0,D=0;const m=s.exec&&s.exec.cpo?.8:1;for(const p of s.prods)if(p.type!=='api'){const u=UPK[p.size]||UPK.s;T+=u[0]*m;D+=u[1]*m}return {T,D}}
/* bu hafta ürün projesine kalan güç */
function load(s){
 const o=out(s),u=upkeep(s);
 const T=Math.max(0,o.T-u.T),D=Math.max(0,o.D-u.D);
 return {o,u,T,D,short:o.T<u.T||o.D<u.D};
}
G.upkeep=upkeep;G.load=load;
function salaries(s){let e=0;if(s.exec)for(const k in s.exec)e+=s.exec[k].sal;return s.staff.reduce((a,p)=>a+p.sal,0)+e}
G.salaries=salaries;
function refreshCands(s){
 const L=[],roles=['muh','tas','ars','paz','muh','ars'];
 const top=Math.min(10,6+s.w/60);
 for(let i=0;i<3;i++){const role=pick(roles),sk=Math.round(rnd(2,top));
  L.push({id:s.nid++,n:pick(FNAMES),role,sk,sal:Math.round((850+sk*sk*45+sk*180)*(1+s.w/260)/50)*50,q:pick(QUIRKS),look:Math.floor(Math.random()*9999)})}
 s.cands=L;
}
G.refreshCands=refreshCands;
function hire(s,id){const c=s.cands.find(x=>x.id===id);if(!c)return 'yok';if(s.staff.length>=OFFICES[s.office].cap)return 'dolu';
 s.staff.push(c);s.cands=s.cands.filter(x=>x!==c);s.morale=clamp(s.morale+2,0,100);return 'ok'}
function fire(s,id){s.staff=s.staff.filter(x=>x.id!==id);s.morale=clamp(s.morale-8,0,100)}
function moveOffice(s){const n=OFFICES[s.office+1];if(!n||s.cash<n.move)return false;s.cash-=n.move;s.office++;s.morale=clamp(s.morale+8,0,100);return true}
G.hire=hire;G.fire=fire;G.moveOffice=moveOffice;

/* ---------- yan işler ---------- */
function gigPay(s,g){return Math.round(g.pay*(path(s,'b2b')?1.5:1))}
G.gigPay=gigPay;
function refreshGigs(s){
 const ok=GIGS.filter(g=>(!g.minW||s.w>=g.minW)&&(!g.minQ||(s.model&&s.model.q>=g.minQ))&&(!g.minStaff||s.staff.length>=g.minStaff));
 const L=ok.slice().sort(()=>Math.random()-.5).slice(0,3);
 const best=ok[ok.length-1];if(best&&!L.includes(best))L[0]=best;
 s.gigs=L.map(g=>g.id);
}
function startGig(s,id){if(s.gig)return false;const g=byId(GIGS,id);if(!g)return false;s.gig={id,left:g.wk,staff:!!g.minStaff};s.gigs=s.gigs.filter(x=>x!==id);return true}
G.refreshGigs=refreshGigs;G.startGig=startGig;

/* ---------- donanım ---------- */
function hwAvail(s){return HW.filter(h=>h.p&&s.w>=h.from)}
function hwPrice(s,h){return Math.round(h.p*s.gpuDisc*(hasR(s,'i_chip')?.65:1))}
function buyHW(s,id,n){const h=byId(HW,id),c=hwPrice(s,h)*n;if(!h||s.cash<c)return false;s.cash-=c;
 s.deliv.push({id,n,left:dlvWk(s,h,n),w:s.w});return true}
/* v0.10: kargo süresi tek yerden hesaplanır; ekranda yazan ile gelen aynı */
function dlvWk(s,h,n){return Math.max(1,Math.round((h.wk+Math.log2(n||1)*.6)*s.dlvMul*(hasR(s,'i_chip')?.7:1)))}
G.dlvWk=dlvWk;
function hostCost(s){let c=0;for(const h of HW)if(h.host)c+=(s.hw[h.id]||0)*h.host;return c*(hasR(s,'i_cool')?.7:1)}
G.hwAvail=hwAvail;G.hwPrice=hwPrice;G.buyHW=buyHW;G.hostCost=hostCost;

/* ---------- para ---------- */
function prodRev(s,p){
 if(p.type==='api')return p.users*API_ARPU*(path(s,'closed')?1.3:path(s,'open')?.5:1)*(s.flags.cheap?.6:1);
 const pr=PRICE[p.price]||PRICE.free,t=ptOf(p);let r=p.users*pr.arpu*(p.price==='free'?1:t.arpu);
 if(p.price==='paid'&&path(s,'b2b'))r*=1.6;if(p.price==='free'&&path(s,'cons'))r*=1.5;return r}
function veriIncome(s){return s.shady.veri?Math.max(500,users(s)*.03):0}
function monthRev(s){let r=0;const sv=svc(s);for(const p of s.prods)r+=prodRev(s,p)*sv;if(s.rentOut)r+=idleTF(s)*RENT_TF;if(s.grants.tf&&s.grants.tf.left>0&&s.grants.tf.on)r+=4000;r+=veriIncome(s);return r}
function monthCost(s){
 const o={sal:salaries(s),live:1200,rent:OFFICES[s.office].rent+(G.HFT&&s.office===0&&s.flags.garajKira?s.flags.garajKira:0),host:hostCost(s),cloud:s.cloud*CLOUD.p,loan:s.loan*.03};
 o.total=o.sal+o.live+o.rent+o.host+o.cloud+o.loan;return o;
}
function runway(s){const net=monthRev(s)-monthCost(s).total;if(net>=0)return 99;return Math.max(0,s.cash/(-net))}
function loanCap(s){return Math.max(0,Math.round(Math.max(8000,s.lastRev*5)/1000)*1000-s.loan)}
G.prodRev=prodRev;G.monthRev=monthRev;G.monthCost=monthCost;G.runway=runway;G.loanCap=loanCap;G.veriIncome=veriIncome;
function valuation(s){return Math.max(s.cash,s.lastRev*12*12+users(s)*40+(s.model?s.model.q*s.model.q*300:0))}
G.valuation=valuation;

/* ---------- projeler: bir model ve bir ürün aynı anda ---------- */
function canModel(s,sz){return totalTF(s)>=sz.minTF}
function workOf(s,Z){return Z.work*(hasR(s,'m_eff')?.75:1)}
function startModel(s,sz,data){
 const S2=byId(MSIZE,sz),D=byId(DATA,data);if(!S2||!D||s.mp)return false;
 const cost=data==='lic'?S2.lic:0;if(s.cash<cost)return false;s.cash-=cost;
 s.mp={kind:'model',size:sz,data,phase:'veri',left:S2.dw,work:0,rp:0,bugs:.3,tw:0,v:s.models.length+1,w0:s.w,bench:s.shady.bench?1:0};
 s.shady.bench=0;
 if(data==='forum')s.flags.forum=1;
 return true;
}
function ptLock(s,T){/* ürün türü açık mı? null = açık, yoksa sebep */
 if(!s.model)return 'model';
 const need={kod:'p_tools',hukuk:'m_long',ara:'p_agent'}[T.id];
 if(need&&!hasR(s,need))return 'res:'+need;
 if(!T.seg.some(g=>hasC(s,g)))return 'comm';
 if(s.model.q<T.minQ)return 'q';
 return null;
}
G.ptLock=ptLock;
function prodNeed(s,Z){return Z.exp*(1+s.w/130)*(hasR(s,'p_ux')?.85:1)*(path(s,'fast')?.85:1)}
function startProd(s,type,size,f1,f2){
 const T=byId(PTYPES,type),Z=byId(PSIZE,size);if(!T||!Z||s.pp||!s.model)return false;
 if(ptLock(s,T)||s.staff.length<Z.minStaff||!f1||f1===f2||!focOpen(s,f1)||(f2&&(!focOpen(s,f2)||!f2Open(s))))return false;
 s.pp={kind:'prod',type,size,f1,f2:f2||null,phase:'gelistir',T:0,D:0,need:prodNeed(s,Z),wk:0,bugs:.3,tw:0,w0:s.w};
 return true;
}
function startUpd(s,pid){const p=s.prods.find(x=>x.id===pid);if(!p||s.pp||!s.model||p.type==='api')return false;
 s.pp={kind:'upd',pid,phase:'gelistir',T:0,D:0,need:prodNeed(s,byId(PSIZE,p.size)||PSIZE[0])*.4,wk:0,bugs:.15,tw:0,w0:s.w};return true}
G.canModel=canModel;G.startModel=startModel;G.startProd=startProd;G.startUpd=startUpd;G.workOf=workOf;
const PHN={veri:'Veri hazırlığı',egitim:'Eğitim',test:'Test',gelistir:'Geliştirme',hazir:'Yayına hazır'};
G.PHN=PHN;
function projs(s){return [s.mp,s.pp].filter(Boolean)}
function readyP(s){return projs(s).find(p=>p.phase==='hazir')}
G.projs=projs;G.readyP=readyP;
function projName(s,p){if(!p)return '';
 if(p.kind==='model')return `${s.co.name} v${p.v} (${byId(MSIZE,p.size).n} model)`;
 if(p.kind==='prod')return `${s.co.name} ${byId(PTYPES,p.type).n}`;
 const x=s.prods.find(q=>q.id===p.pid);return (x?x.n:'Ürün')+' güncellemesi'}
G.projName=projName;
function testWk(s,p){return (p&&p.kind==='model'?2+MSIZE.findIndex(z=>z.id===p.size):2)+(path(s,'safe')?1:0)}
G.testWk=testWk;
/* aşama ilerlemesi 0..1 */
function projProg(s,p){if(!p)return 0;
 if(p.kind==='model'){const Z=byId(MSIZE,p.size);if(p.phase==='veri')return G.HFT?clamp((p.vp||0)/Z.dw,0,1):(Z.dw-p.left)/Z.dw;if(p.phase==='egitim')return clamp(p.work/workOf(s,Z),0,1);if(p.phase==='test')return clamp(p.tw/testWk(s,p),0,1);return 1}
 if(p.phase==='gelistir')return clamp((p.T+p.D)/p.need,0,1);
 if(p.phase==='test')return clamp(p.tw/testWk(s,p),0,1);return 1}
G.projProg=projProg;
function prodRate(s,extraT){const l=load(s);return Math.max(.5,l.T+l.D+(extraT||0))}
function weeksLeft(s,p,extraT){if(!p)return 0;
 if(p.kind==='model'){const Z=byId(MSIZE,p.size),tt=Math.max(.01,totalTF(s)*s.share),W=workOf(s,Z);
  if(p.phase==='veri')return p.left+Math.ceil(W/tt)+testWk(s,p);if(p.phase==='egitim')return Math.ceil((W-p.work)/tt)+testWk(s,p);if(p.phase==='test')return Math.max(0,testWk(s,p)-p.tw);return 0}
 if(p.phase==='gelistir')return Math.ceil(Math.max(0,p.need-p.T-p.D)/prodRate(s,extraT))+testWk(s,p);if(p.phase==='test')return Math.max(0,testWk(s,p)-p.tw);return 0}
G.weeksLeft=weeksLeft;G.prodRate=prodRate;
function testStep(s,p){const eng=s.staff.filter(x=>x.role==='muh').reduce((a,x)=>a+x.sk,0);
 p.bugs=Math.max(.002,p.bugs*(1-.17*(1+eng/15)*(path(s,'fast')?.85:1)*(G.HFT&&p.kind==='model'?curSp(s):1)))}
function projWeek(s,R){
 const o=out(s);
 const m=s.mp;
 if(m&&m.phase!=='hazir'){
  if(m.phase!=='test')m.rp+=o.R;
  if(m.phase==='veri'){if(G.HFT){/* veriyi kurucu hazırlar: asıl işinde başka iş varsa yarı hızda */const Z=byId(MSIZE,m.size),v=curSp(s);m.vp=(m.vp||0)+v;m.left=m.vp>=Z.dw-1e-9?0:Math.ceil((Z.dw-m.vp)/Math.max(.1,v))}else m.left--;if(m.left<=0){m.phase='egitim';R.phase=1;if(s.seen.tutShare==null)R.ev.push('tutShare')}}
  else if(m.phase==='egitim'){m.work+=trainTF(s);if(G.HFT)trainCrash(s,m,R);if(m.work>=workOf(s,byId(MSIZE,m.size))){m.phase='test';m.tw=0;R.phase=1}}
  else if(m.phase==='test'){m.tw+=G.HFT?curSp(s):1;testStep(s,m);if(m.tw>=testWk(s,m)-1e-9){m.phase='hazir';R.stop.push('hazir')}}
 }
 const p=s.pp;
 if(p&&p.phase!=='hazir'){
  if(p.phase==='gelistir'){const l=load(s);let t=l.T,d=l.D;if(t+d<.5){t+=.25;d+=.25}p.T+=t;p.D+=d;p.wk++;p.bugs=clamp(p.bugs+(PACE[s.pace]||PACE[1]).bug,.12,.6);if(p.T+p.D>=p.need){p.phase='test';p.tw=0;R.phase=1}}
  else if(p.phase==='test'){p.tw++;testStep(s,p);if(p.tw>=testWk(s,p)){p.phase='hazir';R.stop.push('hazir')}}
 }
}
/* yayından önce biraz daha test: hata oranı her hafta düşer, %2'de takılmaz */
function moreTest(s,p){if(!p||p.phase!=='hazir')return;p.phase='test';p.tw=Math.max(0,testWk(s,p)-2)}
G.moreTest=moreTest;

/* ---------- araştırma ağacı ---------- */
function rNode(id){return byId(RTREE,id)}
function rAvail(s,n){return !s.res.done[n.id]&&n.req.every(r=>s.res.done[r])}
function rVisible(s,n){return s.res.done[n.id]||n.req.every(r=>s.res.done[r])}
function setResearch(s,id){const n=rNode(id);if(!n||!rAvail(s,n))return false;if(s.res.cur&&s.res.cur!==id){s.res.bank+=s.res.acc}s.res.cur=id;s.res.acc=Math.min(n.c,s.res.bank);s.res.bank-=s.res.acc;return true}
function resWeek(s,R){
 const pts=out(s).R*.6;const r=s.res;
 if(!r.cur){r.bank=Math.min(400,r.bank+pts);return}
 const n=rNode(r.cur);r.acc+=pts;
 if(r.acc>=n.c){r.done[n.id]=s.w;r.bank+=r.acc-n.c;r.cur=null;r.acc=0;R.notes.push(`🔬 Araştırma bitti: ${n.n}. ${n.d}`);R.stop.push('arastirma');R.resDone=n.id}
}
G.rNode=rNode;G.rAvail=rAvail;G.rVisible=rVisible;G.setResearch=setResearch;

/* ---------- puanlama ---------- */
function modelPuan(s,p){
 const Z=byId(MSIZE,p.size),D=byId(DATA,p.data);
 const res=clamp(p.rp/(Z.cap*1.6),0,1);
 const rb=.2*res+(hasR(s,'m_data')?.05:0)+(hasR(s,'m_reason')?.08:0)+(hasR(s,'m_rlhf')?.03:0)+(hasR(s,'m_multi')?.04:0);
 let q=Z.cap*(.6+D.q*.6+rb)-p.bugs*Z.cap*.25+rnd(-1.5,1.5);
 return Math.round(clamp(q,3,Z.cap));
}
G.modelPuan=modelPuan;
function bestPair(type){const I=IMP[type];const v=Object.values(I).sort((a,b)=>b-a);return 2*v[0]+v[1]}
function focScore(type,f1,f2){const I=IMP[type];return (2*(I[f1]||0)+(f2?(I[f2]||0):0))/bestPair(type)}
function bestFocus(type){const I=IMP[type];return Object.keys(I).sort((a,b)=>I[b]-I[a])[0]}
G.focScore=focScore;G.bestFocus=bestFocus;
function learn(s,type,f,v){s.know[type]=s.know[type]||{};s.know[type][f]=v}
/* odaklar zamanla açılır: başta üç odak, ikinci odak ilk üründen sonra */
function nProd(s){return s.prods.filter(p=>p.type!=='api').length}
function focOpen(s,f){const u=FOC_UNL[f];if(!u)return true;if(u==='p1')return nProd(s)>=1;if(u==='p2')return nProd(s)>=2;if(u.startsWith('r:'))return hasR(s,u.slice(2));return true}
function focList(s){return Object.keys(FOCI).filter(f=>focOpen(s,f))}
function f2Open(s){return nProd(s)>=1}
G.focOpen=focOpen;G.focList=focList;G.f2Open=f2Open;G.nProd=nProd;
/* tekrar etmeyen seçim: aynı yorum bir daha çıkmaz, havuz bitince sıfırlanır */
function pickU(s,arr,tag){const k=x=>tag+':'+x;let L=arr.filter(x=>!s.revUsed[k(x)]);if(!L.length){for(const x of arr)delete s.revUsed[k(x)];L=arr}const x=pick(L);s.revUsed[k(x)]=s.w;return x}
G.pickU=pickU;
function fillT(s,t,o){const tr=topRival(s);return t.replace(/\{rm\}/g,tr?tr.model:'büyük modeller').replace(/\{rc\}/g,tr?tr.n:'büyükler').replace(/\{yil\}/g,yearOf(s.w)).replace(/\{prev\}/g,o.prev!=null?String(o.prev).replace('.',','):'').replace(/\{sc\}/g,o.sc).replace(/\{last\}/g,o.last||'önceki sürüm').replace(/\{co\}/g,s.co.name).replace(/\{f\}/g,s.f.name).replace(/\{p\}/g,o.p||'')}
function mkReviews(s,type,score,miss){
 const T=type==='api'?PT_API:byId(PTYPES,type);
 let SG=T.seg.filter(g=>hasC(s,g));if(!SG.length)SG=['sempati'];
 const pool=[];for(const g of SG)for(const c of CRITICS[g]||[])pool.push([g,c]);
 pool.sort(()=>Math.random()-.5);const rv=pool.slice(0,3);
 if(hasC(s,'nefret')&&s.impact>18&&(s.prods.length>1||s.models.length>1))rv.push(['nefret',pick(CRITICS.nefret)]);else{const g=pick(SG.concat(['sempati']));rv.push([g,pick(CRITICS[g])])}
 const mem=s.revMem[type];const band=score<4.5?'lo':score<7.5?'mid':'hi';
 let usedCmp=false,usedMem=false;
 const usedW=new Set();
 return rv.filter(x=>!usedW.has(x[1])&&usedW.add(x[1])).slice(0,4).map(([g,who],i)=>{
  let sc=score+rnd(-1,1)+(g==='nefret'?-2.5:g==='sempati'?.5:0);sc=clamp(Math.round(sc),1,10);
  const b=sc<=4?'lo':sc<=7?'mid':'hi';let t;
  if(g==='nefret')t=pickU(s,HATE_REV[type]||HATE_REV.chat,'h');
  else if(miss&&i===0)t=FOCUS_HINT[miss];
  else if(mem&&!usedMem&&Math.random()<.55){usedMem=true;const d=score-mem.sc;t=fillT(s,pickU(s,REV_MEM[d>.6?'up':d<-.6?'down':'same'],'m'),{prev:Math.round(mem.sc),sc,last:mem.n})}
  else if(!usedCmp&&liveRivals(s).length&&Math.random()<.4){usedCmp=true;t=fillT(s,pickU(s,REV_CMP[b],'c'),{})}
  else t=pickU(s,REV8[type][b],type);
  return {g,who,sc,t}});
}
function bonusFor(s,type){let b=hasR(s,'p_ux')?.3:0;if((type==='chat'||type==='mat')&&hasR(s,'m_rlhf'))b+=.5;if(type==='mat'&&hasR(s,'m_reason'))b+=.8;return b}
function modelScore(s,q){const r=clamp(q/rivalTop(s),0,1.2);return 10*Math.pow(r,1.4)/Math.pow(1.2,1.4)}
function release(s,p,price,nameIn){
 if(!p||p.phase!=='hazir')return null;
 const top=rivalTop(s);let rep;const fo0=focList(s),f20=f2Open(s);
 if(p.kind==='model'){
  let q=modelPuan(s,p);const Z=byId(MSIZE,p.size);
  if(p.bench)q=Math.min(Z.cap+6,q+5);
  const m={v:p.v,q,size:p.size,w:s.w,n:`${s.co.name} v${p.v}`,bench:p.bench};s.models.push(m);
  const prev=s.model;if(!prev||q>=prev.q)s.model=m;
  let score=modelScore(s,q)+rnd(-.4,.4);if(s.models.length===1&&q<10)score=Math.min(score,3.8);/* P1-06: ilk modelde tavan yalnız zayıf modelde */
  score=clamp(Math.round(score*10)/10,1,10);
  /* model kendi başına para kazanmaz: API ile başka şirketlere satılır */
  let d=s.prods.find(x=>x.type==='api');
  if(!d){d={id:'api',type:'api',n:`${s.co.name} API`,price:'api',users:0,seg:{},w:s.w,peak:0};s.prods.push(d)}
  Object.assign(d,{score,appeal:1,relW:s.w,mv:p.v,v:p.v});
  rep={kind:'model',type:'api',n:m.n,q,score,prevQ:prev?prev.q:0,top,topN:topRival(s),reviews:mkReviews(s,'api',score,null),first:s.models.length===1};
  s.aware=clamp(s.aware+score*score/100*(1-s.aware/100)*(path(s,'open')?1.5:1),0,100);
  if(p.bench){s.shady.benchW=s.w+8;s.shady.benchM=m.v}
 }else if(p.kind==='prod'){
  const T=byId(PTYPES,p.type),Z=byId(PSIZE,p.size),Pp=p.T+p.D;
  const ideal=Z.exp/Z.wk,rate=Pp/Math.max(1,p.wk),pr=clamp(rate/ideal,0,1.3)/1.3;
  const mix=clamp(1-Math.abs(p.T/Math.max(1,Pp)-T.mix)*2.2,0,1);
  const fit=clamp(s.model.q/(top*.8),0,1.1)/1.1,foc=focScore(p.type,p.f1,p.f2);
  const rep2=s.prods.filter(x=>x.type===p.type&&s.w-x.relW<40).length;
  let score=10*(.4*pr+.2*mix+.4*foc)*(.35+.65*fit)-p.bugs*3+rnd(-.5,.5)-rep2*.8+bonusFor(s,p.type);
  score=clamp(Math.round(score*10)/10,1,10);
  const nm=(nameIn&&String(nameIn).trim().slice(0,24))||`${s.co.name} ${T.n.split(' ')[0]}`;
  const x={id:'p'+(s.nid++),type:p.type,size:p.size,f1:p.f1,f2:p.f2,n:nm,price:price||'frem',users:0,seg:{},score,peak:0,appeal:1,relW:s.w,w:s.w,mv:s.model.v};
  s.prods.push(x);
  const best=bestFocus(p.type);
  learn(s,p.type,p.f1,IMP[p.type][p.f1]);if(p.f2)learn(s,p.type,p.f2,IMP[p.type][p.f2]);
  rep={kind:'prod',n:nm,score,type:p.type,pr,mix,fit,foc,f1:p.f1,f2:p.f2,best,reviews:mkReviews(s,p.type,score,p.f1!==best?best:null),hint:hintFor(s,p,T,pr,mix,fit,foc,rep2,best)};
  rep.unl=focList(s).filter(f=>!fo0.includes(f));rep.f2new=!f20&&f2Open(s);
  s.aware=clamp(s.aware+score*score/75*(1-s.aware/100)*Z.uMul*.6*(path(s,'open')?1.5:1),0,100);
 }else{
  const x=s.prods.find(q=>q.id===p.pid);const old=x.score;
  const fit=clamp(s.model.q/(top*.8),0,1.1)/1.1;
  let score=Math.min(10,Math.max(old,old*.7+10*fit*.3)+.4+rnd(0,.5)-p.bugs*2);
  x.score=clamp(Math.round(score*10)/10,1,10);x.appeal=Math.min(1,x.appeal+.45);x.upd=(x.upd||0)+1;x.mv=s.model.v;
  rep={kind:'upd',type:x.type,n:x.n,score:x.score,old,reviews:mkReviews(s,x.type,x.score,null)};
 }
 if(p.kind==='model')s.mp=null;else s.pp=null;
 s.revMem[rep.type]={sc:rep.score,n:rep.n,w:s.w};
 s.last=rep;
 rep.ys=reactY(s,rep);
 return rep;
}
G.release=release;
function hintFor(s,p,T,pr,mix,fit,foc,rep2,best){
 if(rep2>=2)return 'Son zamanlarda aynı türde çok ürün çıkardın, kullanıcılar sıkıldı. Başka bir ürün türü dene ya da eskisini güncelle.';
 if(fit<.5)return 'Model zayıf. Ürün ne kadar iyi olursa olsun, altındaki model kötüyse kullanıcı fark ediyor. Daha büyük bir model eğit.';
 if(foc<.75)return IMP[p.type][p.f1]<=1?`"${FOCI[p.f1].n}" bu ürünün kullanıcılarını pek ilgilendirmedi. Eleştirmenlerin ne istediğine bak.`:'Odak fena değil ama tam isabet değil. Yorumlarda ipucu var.';
 if(pr<.6)return 'Ekip bu ürün için küçük kaldı, ürün yarım hissettiriyor. Daha çok mühendis ve tasarımcı al ya da daha küçük ürün yap.';
 if(mix<.6)return T.mix>.5?'Bu ürün daha çok teknik iş istiyor. Mühendis al.':'Bu ürün daha çok tasarım istiyor. Tasarımcı al.';
 return foc>=.95?'Tam isabet. Kullanıcılar tam bunu istiyordu.':'İyi iş. Böyle devam et.';
}
/* ---------- Y paylaşımları ve etiketler ---------- */
function tagTxt(s,t,pn){const c=s.co.name.replace(/\s+/g,'').replace(/[^\wçğıöşüÇĞİÖŞÜ]/g,'');return t.replace('{CO}',c).replace('{P}',(pn||'').replace(/\s+/g,'').replace(/[^\wçğıöşüÇĞİÖŞÜ]/g,'')).replace('{YZ}','YZ')}
function addTag(s,key,raw){
 if(s.aware<6&&key!=='hype'&&key!=='veri'&&key!=='bench')return null;
 const t='#'+(raw||tagTxt(s,pick(TAGS[key]||TAGS.mid),s.last&&s.last.n));
 const ex=s.tags.find(x=>x.t===t);const n=Math.round((200+s.aware*s.aware*40+users(s)*.02)*rnd(.6,1.4));
 if(ex){ex.n+=n;ex.w=s.w}else s.tags.unshift({t,n,w:s.w,k:key});
 s.tags=s.tags.slice(0,12);return t;
}
G.addTag=addTag;
function postY(s,who,t,tag){const y={who,t:fillT(s,t,{p:s.last&&s.last.n})+(tag?' '+tag:''),w:s.w};s.yp.unshift(y);s.yp=s.yp.slice(0,30);return y}
G.postY=postY;
function reactY(s,rep){
 const k=rep.score<4.5?'flop':rep.score<7.5?'mid':'hi';const L=[];
 const pool=YP8[k].filter(x=>s.aware>=3||!x[1].includes('@{f}'));
 const two=pool.slice().sort(()=>Math.random()-.5).slice(0,2);
 for(const [who,t] of two){const tag=Math.random()<.6?addTag(s,k):null;L.push(postY(s,who,t.replace(/\{p\}/g,rep.n),tag))}
 if(k==='flop'&&s.aware>=3&&Math.random()<.6){const x=pick(YP8.ins);L.push(postY(s,x[0],x[1],null))}
 addNews(s,(rep.kind==='model'&&rep.first?NEWS_ME.flop:NEWS_ME[k==='flop'?'mid':k]).replace('{co}',s.co.name).replace('{p}',rep.n));
 return L;
}
function addNews(s,t){s.news.unshift({t,w:s.w});s.news=s.news.slice(0,24)}
G.addNews=addNews;

/* ---------- kullanıcılar ---------- */
function prodWeek(s,p,sv,short){
 const T=ptOf(p);
 const pr=p.type==='api'?{u:1}:(PRICE[p.price]||PRICE.free),Z=p.size?byId(PSIZE,p.size):{uMul:.7};
 const age=s.w-p.relW;if(age>10)p.appeal=Math.max(.3,p.appeal*.988);
 if(short&&p.type!=='api')p.appeal=Math.max(.3,p.appeal*.995);
 const aw=.1+s.aware/100*.9,tm=trendMul(s,p.type);let tot=0;
 for(const g of T.seg){
  let sh=Math.pow(p.score/10,2.4)*aw*pr.u*Z.uMul*.45*tm;if(p.type==='chat'||p.type==='api')sh*=.5;
  if((g==='genel'||g==='sempati')&&path(s,'cons'))sh*=1.4;if(g==='genel'&&path(s,'b2b'))sh*=.7;
  if(g==='genel'&&hasR(s,'m_multi'))sh*=1.2;
  const tgt=segSize(s,g)*Math.min(.5,sh)*p.appeal;
  const cur=p.seg[g]||0;let nx=cur+(tgt-cur)*.15;
  if(sv<1)nx-=cur*(1-sv)*.18;
  p.seg[g]=Math.max(0,nx);tot+=p.seg[g];
 }
 p.users=tot;
}

/* ---------- gölge işler ---------- */
function hypeCost(s){return Math.max(3000,Math.round((3000+s.aware*400+users(s)*.03)/500)*500)}
G.hypeCost=hypeCost;
function buyHype(s){const c=hypeCost(s);if(s.cash<c)return 0;s.cash-=c;const g=rnd(2.5,4)*(1-s.aware/100);s.aware=clamp(s.aware+g,0,100);s.shady.hype.push(s.w);s.shady.cnt++;return g}
G.buyHype=buyHype;
function riskMul(s){return (path(s,'safe')?.6:1)*(hasR(s,'g_filter')?.8:1)*(path(s,'fast')?1.3:1)}
G.riskMul=riskMul;
function shadyMonth(s,R){
 const sh=s.shady;
 sh.hype=sh.hype.filter(w=>s.w-w<26);
 if(sh.hype.length&&Math.random()<.08*sh.hype.length*riskMul(s)){R.ev.push('ifsaHype');return}
 if(sh.veri&&Math.random()<(.04+s.impact/1000)*riskMul(s)){R.ev.push('ifsaVeri');return}
 if(sh.benchW&&s.w>=sh.benchW){sh.benchW=0;if(Math.random()<.4*riskMul(s))R.ev.push('ifsaBench')}
}

/* ---------- haftalık tur ---------- */
function weekTick(s){
 const R={stop:[],ev:[],notes:[],phase:0,mon:false};
 if(s.ended)return R;
 /* teslimatlar */
 for(const d of s.deliv){d.left--;if(d.left<=0){s.hw[d.id]=(s.hw[d.id]||0)+d.n;R.notes.push(`🚚 Teslimat geldi: ${d.n} × ${byId(HW,d.id).n} kuruldu.`);R.stop.push('teslimat')}}
 s.deliv=s.deliv.filter(d=>d.left>0);
 if(G.HFT)hWeek(s,R);
 projWeek(s,R);
 resWeek(s,R);
 /* ekip temposu: mesai hızlandırır ama moral düşer, moral bitince insanlar gider */
 {const pc=PACE[s.pace]||PACE[1];const busy=!!(s.pp&&s.pp.phase!=='hazir')||!!(s.mp&&s.mp.phase!=='hazir');
  let dm=pc.mo;if(s.pace===1)dm=(70-s.morale)*.04;if(!busy&&s.pace===2)dm=-1;
  s.morale=clamp(s.morale+dm,0,100);
  if(s.staff.length&&s.morale<25&&Math.random()<(s.pace===2?.07:.025)){const q=pick(s.staff);s.staff=s.staff.filter(x=>x!==q);R.notes.push(`😫 ${q.n} tükendi ve istifa etti.`);R.stop.push('istifa');s.morale=clamp(s.morale+6,0,100)}}
 /* yan iş */
 if(G.HFT)gigWeekH(s,R);
 if(s.gig&&(!G.HFT||s.gig.staff)){s.gig.left--;if(s.gig.left<=0){const g=byId(GIGS,s.gig.id)||{n:'Teşvik evrakı',pay:0};const py=g.pay?gigPay(s,g):0;s.cash+=py;R.notes.push(`💼 Yan iş bitti: ${g.n}.${py?' +'+money(py):''}`);s.gig=null;R.stop.push('gig');s.flags.gigs=(s.flags.gigs||0)+1}}
 /* teşvik evrakı */
 for(const k in s.grants){const g=s.grants[k];if(g.wait>0){if(g.wait===1&&s.gig&&s.gig.id==='evrak'){if(!g.held){g.held=1;R.notes.push('🏛️ Teşvik evrak bitince ödenecek.')}continue}g.wait--;if(g.wait===0){if(k==='yzh'){s.cash+=YZH;R.notes.push('🏛️ Yerli YZ Hamlesi teşviki hesaba geçti: +'+money(YZH));R.stop.push('tesvik');g.due=s.w+26}else if(k==='tf'){g.on=1;g.left=12;R.notes.push('🏛️ TEKNOFON desteği onaylandı: 12 ay boyunca ayda 4 bin $.');R.stop.push('tesvik')}}}}
 /* kullanıcılar */
 const sv=svc(s),ld=load(s);
 for(const p of s.prods)prodWeek(s,p,sv,ld.short);
 if(sv<.9&&users(s)>300&&!s.flags.svcWarn){s.flags.svcWarn=1;R.stop.push('sunucu');if(s.aware>=6)addTag(s,'down')}
 if(sv>=.97)s.flags.svcWarn=0;
 /* bilinirlik, etki */
 const o=ld.o;
 s.aware=clamp(s.aware+o.M*.02*(1-s.aware/100)-s.aware*.002,0,100);
 const ig=(.04+Math.min(.06,users(s)/2e7))*(path(s,'safe')?.6:1)*(hasR(s,'g_filter')?.7:1)*(path(s,'fast')?1.2:1);
 if(hasC(s,'nefret'))s.impact=clamp(s.impact+ig,0,100);
 rivalWeek(s,R);
 /* kilometre taşları */
 const u=users(s);
 for(const m of KUTLA)if(u>=m&&!s.ms['u'+m]){s.ms['u'+m]=1;R.ev.push('kutla:'+m);addNews(s,NEWS_ME.users.replace('{co}',s.co.name).replace('{n}',num(m)))}
 if(R.notes.length)s.mNotes=s.mNotes.concat(R.notes).slice(-12);
 /* v0.10: gelir ve gider haftalık işler (kira, bulut, maaş). Ay sonunda biriken tutar kesilir. */
 {const a=s.acc||(s.acc={rev:0,br:{}}),c=monthCost(s);a.rev+=monthRev(s)/WPM;for(const k in c)a.br[k]=(a.br[k]||0)+c[k]/WPM}
 s.w++;
 /* ay sonu */
 if(s.w%WPM===0)monthEnd(s,R);
 /* hikâye */
 storyCheck(s,R);
 if(G.execWeek)G.execWeek(s,R);
 if(G.lifeWeek)G.lifeWeek(s,R);
 if(R.ev.length){for(const e of R.ev)s.evQ.push(e);R.stop.push('olay')}
 return R;
}
G.weekTick=weekTick;
function monthEnd(s,R){
 R.mon=true;
 const a=s.acc||{rev:monthRev(s),br:monthCost(s)},rev=Math.round(a.rev),c={};for(const k in a.br)c[k]=Math.round(a.br[k]);s.acc={rev:0,br:{}};
 s.cash+=rev-c.total;s.lastRev=rev;s.lastCost=c.total;s.lastBr=c;
 if(s.grants.tf&&s.grants.tf.on){s.grants.tf.left--;if(s.grants.tf.left<=0)s.grants.tf.on=0}
 const u=users(s);
 s.hist.push({m:mon(s.w)-1,rev,cost:c.total,cash:s.cash,u});if(s.hist.length>36)s.hist.shift();
 /* ay raporu */
 const svR=svc(s),revL=s.prods.filter(p=>prodRev(s,p)>0).map(p=>[p.n,prodRev(s,p)*svR]).sort((a,b)=>b[1]-a[1]).slice(0,3);
 if(s.shady.veri)revL.push(['Veri satışı',veriIncome(s)]);
 const rep={m:mon(s.w)-1,rev,cost:c.total,br:Object.assign({},c),net:rev-c.total,cash:s.cash,u,du:u-s.mU,aw:s.aware,da:s.aware-s.mAw,revL,notes:s.mNotes.slice(-4)};
 s.reps.unshift(rep);s.reps=s.reps.slice(0,36);R.rep=rep;s.mU=u;s.mAw=s.aware;s.mNotes=[];
 refreshCands(s);refreshGigs(s);
 if(G.execMonth)G.execMonth(s,R);
 if(s.cash<0){s.negM++;s.morale=clamp(s.morale-10,0,100);if(s.negM===1)R.ev.push('kasa');else if(s.negM>=3){if((s.era||0)<1&&EV.yeniden){s.negM=0;R.ev.push('yeniden')}else s.ended='iflas'}}
 else s.negM=0;
 /* teşvik şartı */
 const y=s.grants.yzh;if(y&&y.due&&s.w>=y.due&&!y.done){y.done=1;if(s.staff.length<1){s.cash-=YZH/2;R.notes.push('🏛️ Teşvik şartı (1 kişi istihdam) tutmadı: '+money(YZH/2)+' geri ödendi.')}}
 shadyMonth(s,R);
 /* haber */
 const tier=s.impact<22?0:s.impact<55?1:2;
 const pool=NEWS7.map((x,i)=>[x,i]).filter(([x,i])=>x[0]<=tier&&!s.newsUsed[i]&&(tier<2||x[0]>=1)&&!s.news.slice(0,8).some(n=>n.t===x[2]));
 const pref=pool.filter(([x])=>x[0]===tier&&(x[1]==='is'||x[1]==='nefret'));
 const pk=(tier>0&&pref.length&&Math.random()<.35+tier*.2)?pick(pref):pool.length?pick(pool):null;
 if(pk){s.newsUsed[pk[1]]=1;addNews(s,pk[0][2])}else s.newsUsed={};
 if(Math.random()<.6){const hate=hasC(s,'nefret')&&s.impact>30&&Math.random()<.4;const y2=hate?pick(YP8.hate):pick(YP.rnd);postY(s,y2[0],y2[1],hate?addTag(s,'hate'):null)}
 if(s.aware>=4&&s.impact>20&&Math.random()<.3){const x=pick(YP8.ins);postY(s,x[0],x[1],null)}
 for(const t of s.tags)t.n=Math.round(t.n*.7);s.tags=s.tags.filter(t=>t.n>50||s.w-t.w<8);
 if(mon(s.w)%3===0&&s.w>=12)R.stop.push('haber');
 if(s.w>=WPM*12*8&&!s.ended)s.ended=s.lastRev>s.lastCost?'gercek':'zombi';
}

/* ---------- yatırım ---------- */
function nextRound(s){return ROUNDS.find(r=>!s.rounds[r.id])}
function pitchOk(s,r){return r&&r.req(s)&&!s.flags.bubble&&!(s.flags.pitchBan>s.w)}
function pitchChance(s,r){return clamp(.45+s.aware/200+bestScore(s)/40+(path(s,'closed')?.1:0),0,.92)}
G.nextRound=nextRound;G.pitchOk=pitchOk;G.pitchChance=pitchChance;
function takeRound(s,r){s.rounds[r.id]=s.w;s.cash+=r.cash;s.own*=(1-r.eq);s.morale=clamp(s.morale+10,0,100);addNews(s,NEWS_ME.round.replace('{co}',s.co.name).replace('{r}',r.n).replace('{m}',money(r.cash)))}
G.takeRound=takeRound;
