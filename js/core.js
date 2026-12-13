/* AGI'ye Az Kaldı v0.7 — oyun çekirdeği: haftalık akış, eğitim, ürün, kullanıcı, para */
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
function dateStr(w){const m=mon(w);return AYLAR[m%12]+' '+(2027+Math.floor(m/12))}
function weekStr(w){return (w%WPM+1)+'. hafta · '+dateStr(w)}
G.mon=mon;G.dateStr=dateStr;G.weekStr=weekStr;

/* ofis sanatının istediği yardımcılar */
function heads(s){return s.staff?s.staff.length:0}
function gpuCount(s){return (s.hw.g1||0)+(s.hw.g2||0)+(s.hw.g3||0)}
function tierOf(s){return clamp(s.office|0,0,4)}
G.heads=heads;G.gpuCount=gpuCount;G.tierOf=tierOf;
function cofW(){return 'kaan'}
G.cofW=cofW;

/* ---------- yeni oyun ---------- */
function newGame(o){
 const s={v:7,w:0,cash:6000,run:false,
  f:{name:o.fname,look:o.look},co:{name:o.cname,logo:o.logo,slogan:pick(SLOGANS)},
  office:0,staff:[],nid:1,cands:[],gigs:[],gig:null,
  hw:{pc:1,g1:0,g2:0,g3:0},deliv:[],cloud:0,share:.8,rentOut:false,gpuDisc:1,dlvMul:1,
  models:[],model:null,proj:null,prods:[],
  aware:0,impact:0,morale:75,
  rivals:RIV7.map(r=>Object.assign({hype:r.q},r)),
  news:[],newsUsed:{},yp:[],
  seen:{},storyW:-99,evQ:[],
  unl:{ofis:1,proje:1},tabSeen:{},tut:1,
  rounds:{},own:1,loan:0,grants:{},hala:0,
  lastRev:0,lastCost:0,lastBr:null,hist:[],ms:{},flags:{},negM:0,pitchW:-99,prW:-99,
  log:[],ended:null,tokens:20
 };
 refreshCands(s);refreshGigs(s);
 return s;
}
G.newGame=newGame;

/* ---------- güç ---------- */
function ownTF(s){let t=0;for(const h of HW)t+=(s.hw[h.id]||0)*h.tf;return t}
function totalTF(s){return ownTF(s)+s.cloud*CLOUD.tf}
function training(s){return !!(s.proj&&s.proj.kind==='model'&&s.proj.phase==='egitim')}
function trainTF(s){return training(s)?totalTF(s)*s.share:0}
function serveTF(s){return totalTF(s)-trainTF(s)}
function users(s){let u=0;for(const p of s.prods)u+=p.users;return Math.round(u)}
const DEMO_T={id:'demo',n:'Açık demo',ic:'💬',seg:['sempati','genel'],inf:1,arpu:1};G.DEMO_T=DEMO_T;
function ptOf(p){return p.type==='demo'?DEMO_T:byId(PTYPES,p.type)}G.ptOf=ptOf;
function needTF(s){let n=0;for(const p of s.prods)n+=p.users*ptOf(p).inf/2000;return n}
function svc(s){const n=needTF(s);return n<=0?1:clamp(serveTF(s)/n,0,1)}
function idleTF(s){return Math.max(0,serveTF(s)-needTF(s)*1.1)}
G.ownTF=ownTF;G.totalTF=totalTF;G.trainTF=trainTF;G.serveTF=serveTF;G.users=users;G.needTF=needTF;G.svc=svc;G.idleTF=idleTF;G.training=training;
function rivalTop(s){return Math.max(...s.rivals.map(r=>r.q))}
G.rivalTop=rivalTop;
function bestScore(s){return Math.max(0,...s.prods.filter(p=>p.type!=='demo').map(p=>p.score))}
G.bestScore=bestScore;

/* ---------- topluluklar ---------- */
function segSize(s,id){const g=byId(SEGS,id);return Math.min(g.max,g.base*Math.exp(g.gr*s.w/52))}
function haters(s){return Math.round(segSize(s,'genel')*s.impact/100*.25+users(s)*s.impact/400)}
function segUsers(s){const o={};for(const g of SEGS)o[g.id]=0;for(const p of s.prods)for(const k in p.seg)o[k]+=p.seg[k];return o}
G.segSize=segSize;G.haters=haters;G.segUsers=segUsers;

/* ---------- ekip ---------- */
function out(s){/* haftalık puan üretimi */
 let T=0,D=0,R=0,M=0;const fg=s.gig&&!s.gig.staff?.5:1;
 T+=2*fg;D+=2*fg;R+=1*fg;
 const sg=s.gig&&s.gig.staff?.7:1,mo=.7+.5*s.morale/100;
 for(const p of s.staff){const k=p.sk*.8*mo*sg;
  if(p.role==='muh'){T+=k;}else if(p.role==='tas'){D+=k}else if(p.role==='ars'){R+=k*.6;T+=k*.25}else if(p.role==='paz'){M+=k;D+=k*.2}}
 return {T,D,R,M};
}
G.out=out;
function salaries(s){return s.staff.reduce((a,p)=>a+p.sal,0)}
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
function refreshGigs(s){
 const ok=GIGS.filter(g=>(!g.minW||s.w>=g.minW)&&(!g.minQ||(s.model&&s.model.q>=g.minQ))&&(!g.minStaff||s.staff.length>=g.minStaff));
 const L=ok.slice().sort(()=>Math.random()-.5).slice(0,3);
 /* en iyi işi hep göster */
 const best=ok[ok.length-1];if(best&&!L.includes(best))L[0]=best;
 s.gigs=L.map(g=>g.id);
}
function startGig(s,id){if(s.gig)return false;const g=byId(GIGS,id);if(!g)return false;s.gig={id,left:g.wk,staff:!!g.minStaff};s.gigs=s.gigs.filter(x=>x!==id);return true}
G.refreshGigs=refreshGigs;G.startGig=startGig;

/* ---------- donanım ---------- */
function hwAvail(s){return HW.filter(h=>h.p&&s.w>=h.from)}
function hwPrice(s,h){return Math.round(h.p*s.gpuDisc)}
function buyHW(s,id,n){const h=byId(HW,id),c=hwPrice(s,h)*n;if(!h||s.cash<c)return false;s.cash-=c;
 s.deliv.push({id,n,left:Math.max(1,Math.round((h.wk+Math.log2(n)*.6)*s.dlvMul))});return true}
function hostCost(s){let c=0;for(const h of HW)if(h.host)c+=(s.hw[h.id]||0)*h.host;return c}
G.hwAvail=hwAvail;G.hwPrice=hwPrice;G.buyHW=buyHW;G.hostCost=hostCost;

/* ---------- para ---------- */
function prodRev(s,p){const pr=PRICE[p.price]||PRICE.free,t=ptOf(p);return p.users*pr.arpu*(p.price==='free'?1:t.arpu)}
function monthRev(s){let r=0;for(const p of s.prods)r+=prodRev(s,p);if(s.rentOut)r+=idleTF(s)*RENT_TF;if(s.grants.tf&&s.grants.tf.left>0&&s.grants.tf.on)r+=4000;return r}
function monthCost(s){
 const o={sal:salaries(s),live:1200,rent:OFFICES[s.office].rent,host:hostCost(s),cloud:s.cloud*CLOUD.p,loan:s.loan*.03};
 o.total=o.sal+o.live+o.rent+o.host+o.cloud+o.loan;return o;
}
function runway(s){const net=monthRev(s)-monthCost(s).total;if(net>=0)return 99;return Math.max(0,s.cash/(-net))}
function loanCap(s){return Math.max(0,Math.round(Math.max(8000,s.lastRev*5)/1000)*1000-s.loan)}
G.prodRev=prodRev;G.monthRev=monthRev;G.monthCost=monthCost;G.runway=runway;G.loanCap=loanCap;
function valuation(s){return Math.max(s.cash,s.lastRev*12*12+users(s)*40+(s.model?s.model.q*s.model.q*300:0))}
G.valuation=valuation;

/* ---------- projeler ---------- */
function canModel(s,sz){return totalTF(s)>=sz.minTF}
function startModel(s,sz,data){
 const S2=byId(MSIZE,sz),D=byId(DATA,data);if(!S2||!D||s.proj)return false;
 const cost=data==='lic'?S2.lic:0;if(s.cash<cost)return false;s.cash-=cost;
 s.proj={kind:'model',size:sz,data,phase:'veri',left:S2.dw,work:0,rp:0,bugs:.3,tw:0,v:s.models.length+1,w0:s.w};
 if(data==='forum')s.flags.forum=1;
 return true;
}
function startProd(s,type,size,focus){
 const T=byId(PTYPES,type),Z=byId(PSIZE,size);if(!T||!Z||s.proj||!s.model)return false;
 if(s.model.q<T.minQ||s.staff.length<Z.minStaff)return false;
 s.proj={kind:'prod',type,size,focus,phase:'gelistir',left:Z.wk,T:0,D:0,bugs:.3,tw:0,w0:s.w};
 return true;
}
function startUpd(s,pid){const p=s.prods.find(x=>x.id===pid);if(!p||s.proj||!s.model)return false;
 s.proj={kind:'upd',pid,phase:'gelistir',left:5,T:0,D:0,bugs:.15,tw:0,w0:s.w};return true}
G.canModel=canModel;G.startModel=startModel;G.startProd=startProd;G.startUpd=startUpd;
const PHN={veri:'Veri hazırlığı',egitim:'Eğitim',test:'Test',gelistir:'Geliştirme',hazir:'Yayına hazır'};
G.PHN=PHN;
function projName(s,p){p=p||s.proj;if(!p)return '';
 if(p.kind==='model')return `${s.co.name} v${p.v} (${byId(MSIZE,p.size).n} model)`;
 if(p.kind==='prod')return `${s.co.name} ${byId(PTYPES,p.type).n}`;
 const x=s.prods.find(q=>q.id===p.pid);return (x?x.n:'Ürün')+' güncellemesi'}
G.projName=projName;
/* aşama ilerlemesi 0..1 */
function projProg(s){const p=s.proj;if(!p)return 0;
 if(p.kind==='model'){const Z=byId(MSIZE,p.size);if(p.phase==='veri')return (Z.dw-p.left)/Z.dw;if(p.phase==='egitim')return clamp(p.work/Z.work,0,1);if(p.phase==='test')return clamp(p.tw/testWk(s),0,1);return 1}
 if(p.phase==='gelistir'){const tot=p.kind==='upd'?5:byId(PSIZE,p.size).wk;return (tot-p.left)/tot}
 if(p.phase==='test')return clamp(p.tw/2,0,1);return 1}
G.projProg=projProg;
function testWk(s){const p=s.proj;return p&&p.kind==='model'?2+MSIZE.findIndex(z=>z.id===p.size):2}
function weeksLeft(s){const p=s.proj;if(!p)return 0;
 if(p.kind==='model'){const Z=byId(MSIZE,p.size),tt=Math.max(.01,totalTF(s)*s.share);
  if(p.phase==='veri')return p.left+Math.ceil(Z.work/tt)+testWk(s);if(p.phase==='egitim')return Math.ceil((Z.work-p.work)/tt)+testWk(s);if(p.phase==='test')return Math.max(0,testWk(s)-p.tw);return 0}
 if(p.phase==='gelistir')return p.left+2;if(p.phase==='test')return Math.max(0,2-p.tw);return 0}
G.weeksLeft=weeksLeft;

function projWeek(s,R){
 const p=s.proj;if(!p||p.phase==='hazir')return;
 const o=out(s),eng=s.staff.filter(x=>x.role==='muh').reduce((a,x)=>a+x.sk,0);
 if(p.kind==='model'){
  p.rp+=o.R;
  if(p.phase==='veri'){p.left--;if(p.left<=0){p.phase='egitim';R.phase=1;if(!s.seen.tutShare)R.ev.push('tutShare')}}
  else if(p.phase==='egitim'){p.work+=trainTF(s);if(p.work>=byId(MSIZE,p.size).work){p.phase='test';p.tw=0;R.phase=1}}
  else if(p.phase==='test'){p.tw++;p.bugs=Math.max(.02,p.bugs-.05*(1+eng/15));if(p.tw>=testWk(s)){p.phase='hazir';R.stop.push('hazir')}}
  return;
 }
 if(p.phase==='gelistir'){p.T+=o.T;p.D+=o.D;p.left--;if(p.left<=0){p.phase='test';p.tw=0;R.phase=1}}
 else if(p.phase==='test'){p.tw++;p.bugs=Math.max(.02,p.bugs-.05*(1+eng/12));if(p.tw>=2){p.phase='hazir';R.stop.push('hazir')}}
}
/* yayından önce biraz daha test */
function moreTest(s){const p=s.proj;if(!p||p.phase!=='hazir')return;p.phase='test';p.tw=Math.max(0,(p.kind==='model'?testWk(s):2)-2)}
G.moreTest=moreTest;

/* ---------- puanlama ---------- */
function modelPuan(s,p){
 const Z=byId(MSIZE,p.size),D=byId(DATA,p.data);
 const res=clamp(p.rp/(Z.cap*1.6),0,1);
 let q=Z.cap*(.6+D.q*.6+res*.28)-p.bugs*Z.cap*.25+rnd(-1.5,1.5);
 return Math.round(clamp(q,3,Z.cap));
}
function reviewers(segs,n){const L=[];const pool=[];for(const g of segs)for(const c of CRITICS[g]||[])pool.push([g,c]);
 pool.sort(()=>Math.random()-.5);for(let i=0;i<n&&i<pool.length;i++)L.push(pool[i]);return L}
function mkReviews(s,score,segs,focusMiss){
 const n=4,rv=reviewers(segs,3);if(s.impact>15||s.prods.length>1)rv.push(['nefret',pick(CRITICS.nefret)]);else rv.push(['sempati',pick(CRITICS.sempati)]);
 return rv.slice(0,n).map(([g,who],i)=>{let sc=score+rnd(-1,1)+(g==='nefret'?-2.5:g==='sempati'?.6:0);sc=clamp(Math.round(sc),1,10);
  let t=pick(REV_TXT[sc<=4?'lo':sc<=7?'mid':'hi']);if(focusMiss&&i===0&&g!=='nefret')t=FOCUS_HINT[focusMiss];
  if(g==='nefret')t=pick(['Puanım düşük, çünkü ilkesel olarak düşük.','İşe yarıyor olması daha kötü. Çevirmen arkadaşım işsiz.','Bunu yapan şirket insan emeğini çalıyor. Ama arayüz güzelmiş.']);
  return {g,who,sc,t}});
}
function release(s,price,nameIn){
 const p=s.proj;if(!p||p.phase!=='hazir')return null;
 const top=rivalTop(s);let rep;
 if(p.kind==='model'){
  const q=modelPuan(s,p),Z=byId(MSIZE,p.size);
  const m={v:p.v,q,size:p.size,w:s.w,n:`${s.co.name} v${p.v}`};s.models.push(m);
  const prev=s.model;if(!prev||q>=prev.q)s.model=m;
  let score=10*clamp(q/top,0,1.1)/1.1+rnd(-.4,.4);if(s.models.length===1)score=Math.min(score,2.8);
  score=clamp(Math.round(score*10)/10,1,10);
  /* açık demo: modeli herkes dener */
  let d=s.prods.find(x=>x.type==='demo');
  if(!d){d={id:'demo',type:'demo',n:`${s.co.name} Sohbet (demo)`,price:'free',users:0,seg:{},w:s.w};s.prods.push(d)}
  Object.assign(d,{score,peak:0,appeal:1,relW:s.w,v:p.v,n:`${s.co.name} v${p.v} (demo)`});
  rep={kind:'model',n:m.n,q,score,prevQ:prev?prev.q:0,top,reviews:mkReviews(s,score,['sempati','kod','genel'],null),first:s.models.length===1};
  s.aware=clamp(s.aware+score*score/60*(1-s.aware/100),0,100);
 }else if(p.kind==='prod'){
  const T=byId(PTYPES,p.type),Z=byId(PSIZE,p.size),Pp=p.T+p.D,E=Z.exp*(1+s.w/130);
  const pr=clamp(Pp/E,0,1.3)/1.3,mix=clamp(1-Math.abs(p.T/Math.max(1,Pp)-T.mix)*2.2,0,1);
  const fit=clamp(s.model.q/(top*.8),0,1.1)/1.1,foc=p.focus===T.best?1:p.focus===T.foci[1]?.55:.2;
  const rep2=s.prods.filter(x=>x.type===p.type&&s.w-x.relW<40).length;
  let score=10*(.45*pr+.2*mix+.35*foc)*(.35+.65*fit)-p.bugs*3+rnd(-.5,.5)-rep2*.8;
  score=clamp(Math.round(score*10)/10,1,10);
  const nm=(nameIn&&String(nameIn).trim().slice(0,24))||`${s.co.name} ${T.n.split(' ')[0]}`;
  const x={id:'p'+(s.nid++),type:p.type,size:p.size,focus:p.focus,n:nm,price:price||'frem',users:0,seg:{},score,peak:0,appeal:1,relW:s.w,w:s.w,mv:s.model.v};
  s.prods.push(x);
  rep={kind:'prod',n:nm,score,type:p.type,pr,mix,fit,foc,reviews:mkReviews(s,score,T.seg,p.focus!==T.best?T.best:null),hint:hintFor(p,T,pr,mix,fit,foc,rep2)};
  s.aware=clamp(s.aware+score*score/45*(1-s.aware/100)*Z.uMul*.6,0,100);
 }else{
  const x=s.prods.find(q=>q.id===p.pid);const old=x.score;
  const fit=clamp(s.model.q/(top*.8),0,1.1)/1.1;
  let score=x.type==='demo'?x.score:Math.min(10,Math.max(old,old*.7+10*fit*.3)+.4+rnd(0,.5)-p.bugs*2);
  x.score=clamp(Math.round(score*10)/10,1,10);x.appeal=Math.min(1,x.appeal+.45);x.upd=(x.upd||0)+1;x.mv=s.model.v;
  rep={kind:'upd',n:x.n,score:x.score,old,reviews:mkReviews(s,x.score,(byId(PTYPES,x.type)||{seg:['genel']}).seg,null)};
 }
 s.proj=null;s.last=rep;
 rep.ys=reactY(s,rep);
 return rep;
}
G.release=release;
function hintFor(p,T,pr,mix,fit,foc,rep2){
 if(rep2>=2)return 'Son zamanlarda aynı türde çok ürün çıkardın, kullanıcılar sıkıldı. Başka bir ürün türü dene ya da eskisini güncelle.';
 if(fit<.5)return 'Model zayıf. Ürün ne kadar iyi olursa olsun, altındaki model kötüyse kullanıcı fark ediyor. Daha büyük bir model eğit.';
 if(foc<1)return `${T.n} için en önemli şey "${FOCI[T.best].n}". Bir dahaki sefere odağı ona ver.`;
 if(pr<.6)return 'Ekip küçük kaldı, ürün yarım hissettiriyor. Daha çok mühendis ve tasarımcı al.';
 if(mix<.6)return T.mix>.5?'Bu ürün daha çok teknik iş istiyor. Mühendis al.':'Bu ürün daha çok tasarım istiyor. Tasarımcı al.';
 return 'İyi iş. Böyle devam et.';
}
function reactY(s,rep){
 const k=rep.score<4.5?'flop':rep.score<7.5?'mid':'hi';const L=[];
 const pool=YP[k].slice().sort(()=>Math.random()-.5).slice(0,2);
 for(const [who,t] of pool){const y={who,t:t.replace(/\{co\}/g,s.co.name).replace(/\{p\}/g,rep.n),w:s.w};L.push(y);s.yp.unshift(y)}
 s.yp=s.yp.slice(0,30);
 addNews(s,(rep.kind==='model'&&rep.first?NEWS_ME.flop:NEWS_ME[k==='flop'?'mid':k]).replace('{co}',s.co.name).replace('{p}',rep.n));
 return L;
}
function addNews(s,t){s.news.unshift({t,w:s.w});s.news=s.news.slice(0,20)}
G.addNews=addNews;

/* ---------- kullanıcılar ---------- */
function prodWeek(s,p,sv){
 const T=ptOf(p);
 const pr=PRICE[p.price]||PRICE.free,Z=p.size?byId(PSIZE,p.size):{uMul:.6};
 const age=s.w-p.relW;if(age>10)p.appeal=Math.max(.3,p.appeal*.988);
 const aw=.1+s.aware/100*.9;let tot=0;
 for(const g of T.seg){
  let sh=Math.pow(p.score/10,2.4)*aw*pr.u*Z.uMul*.45;if(p.type==='chat'||p.type==='demo')sh*=.5;
  if(g==='genel'&&p.type==='demo')sh*=.4;
  const tgt=segSize(s,g)*Math.min(.5,sh)*p.appeal;
  const cur=p.seg[g]||0;let nx=cur+(tgt-cur)*.15;
  if(sv<1)nx-=cur*(1-sv)*.18;
  p.seg[g]=Math.max(0,nx);tot+=p.seg[g];
 }
 p.users=tot;
}

/* ---------- haftalık tur ---------- */
function weekTick(s){
 const R={stop:[],ev:[],notes:[],phase:0,mon:false};
 if(s.ended)return R;
 /* teslimatlar */
 for(const d of s.deliv){d.left--;if(d.left<=0){s.hw[d.id]=(s.hw[d.id]||0)+d.n;R.notes.push(`🚚 Teslimat geldi: ${d.n} × ${byId(HW,d.id).n} kuruldu.`);R.stop.push('teslimat')}}
 s.deliv=s.deliv.filter(d=>d.left>0);
 projWeek(s,R);
 /* yan iş */
 if(s.gig){s.gig.left--;if(s.gig.left<=0){const g=byId(GIGS,s.gig.id)||{n:'Teşvik evrakı',pay:0};s.cash+=g.pay;R.notes.push(`💼 Yan iş bitti: ${g.n}. +${money(g.pay)}`);s.gig=null;R.stop.push('gig');s.flags.gigs=(s.flags.gigs||0)+1}}
 /* teşvik evrakı */
 for(const k in s.grants){const g=s.grants[k];if(g.wait>0){g.wait--;if(g.wait===0){if(k==='yzh'){s.cash+=40000;R.notes.push('🏛️ Yerli YZ Hamlesi teşviki hesaba geçti: +40 bin $');R.stop.push('tesvik');g.due=s.w+26}else if(k==='tf'){g.on=1;g.left=12;R.notes.push('🏛️ TEKNOFON desteği onaylandı: 12 ay boyunca ayda 4 bin $.');R.stop.push('tesvik')}}}}
 /* kullanıcılar */
 const sv=svc(s);
 for(const p of s.prods)prodWeek(s,p,sv);
 if(sv<.9&&users(s)>300&&!s.flags.svcWarn){s.flags.svcWarn=1;R.stop.push('sunucu')}
 if(sv>=.97)s.flags.svcWarn=0;
 /* bilinirlik, etki, rakipler */
 const o=out(s);
 s.aware=clamp(s.aware+o.M*.03*(1-s.aware/100)-s.aware*.002,0,100);
 s.impact=clamp(s.impact+.04+Math.min(.06,users(s)/2e7),0,100);
 for(const r of s.rivals){r.q=Math.min(99,r.q+r.dq*(1-r.q/100)*rnd(.5,1.5));r.hype=r.q}
 /* kilometre taşları */
 const u=users(s);
 for(const m of KUTLA)if(u>=m&&!s.ms['u'+m]){s.ms['u'+m]=1;R.ev.push('kutla:'+m);addNews(s,NEWS_ME.users.replace('{co}',s.co.name).replace('{n}',num(m)))}
 s.w++;
 /* ay sonu */
 if(s.w%WPM===0)monthEnd(s,R);
 /* hikâye */
 storyCheck(s,R);
 if(R.ev.length){for(const e of R.ev)s.evQ.push(e);R.stop.push('olay')}
 return R;
}
G.weekTick=weekTick;
function monthEnd(s,R){
 R.mon=true;
 const rev=monthRev(s),c=monthCost(s);
 s.cash+=rev-c.total;s.lastRev=rev;s.lastCost=c.total;s.lastBr=c;
 if(s.grants.tf&&s.grants.tf.on){s.grants.tf.left--;if(s.grants.tf.left<=0)s.grants.tf.on=0}
 s.hist.push({m:mon(s.w)-1,rev,cost:c.total,cash:s.cash,u:users(s)});if(s.hist.length>36)s.hist.shift();
 refreshCands(s);refreshGigs(s);
 if(s.cash<0){s.negM++;s.morale=clamp(s.morale-10,0,100);if(s.negM===1)R.ev.push('kasa');else if(s.negM>=3){s.ended='iflas'}}
 else s.negM=0;
 /* teşvik şartı */
 const y=s.grants.yzh;if(y&&y.due&&s.w>=y.due&&!y.done){y.done=1;if(s.staff.length<1){s.cash-=20000;R.notes.push('🏛️ Teşvik şartı (1 kişi istihdam) tutmadı: 20 bin $ geri ödendi.')}}
 /* haber */
 const tier=s.impact<22?0:s.impact<55?1:2;
 const pool=NEWS7.map((x,i)=>[x,i]).filter(([x,i])=>x[0]<=tier&&!s.newsUsed[i]&&(tier<2||x[0]>=1)&&!s.news.slice(0,8).some(n=>n.t===x[2]));
 const pref=pool.filter(([x])=>x[0]===tier&&(x[1]==='is'||x[1]==='nefret'));
 const pk=(tier>0&&pref.length&&Math.random()<.35+tier*.2)?pick(pref):pool.length?pick(pool):null;
 if(pk){s.newsUsed[pk[1]]=1;addNews(s,pk[0][2])}else s.newsUsed={};
 if(Math.random()<.6){const y2=pick(s.impact>30&&Math.random()<.4?YP.hate:YP.rnd);s.yp.unshift({who:y2[0],t:y2[1].replace(/\{co\}/g,s.co.name),w:s.w});s.yp=s.yp.slice(0,30)}
 if(mon(s.w)%3===0&&s.w>=12)R.stop.push('haber');
 if(s.w>=WPM*12*8&&!s.ended)s.ended=s.lastRev>s.lastCost?'gercek':'zombi';
}

/* ---------- yatırım ---------- */
function nextRound(s){return ROUNDS.find(r=>!s.rounds[r.id])}
function pitchOk(s,r){return r&&r.req(s)&&!s.flags.bubble}
function pitchChance(s,r){return clamp(.45+s.aware/200+bestScore(s)/40,0,.9)}
G.nextRound=nextRound;G.pitchOk=pitchOk;G.pitchChance=pitchChance;
function takeRound(s,r){s.rounds[r.id]=s.w;s.cash+=r.cash;s.own*=(1-r.eq);s.morale=clamp(s.morale+10,0,100);addNews(s,NEWS_ME.round.replace('{co}',s.co.name).replace('{r}',r.n).replace('{m}',money(r.cash)))}
G.takeRound=takeRound;
