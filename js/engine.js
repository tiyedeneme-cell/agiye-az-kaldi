/* AGI'ye Az Kaldı — oyun motoru (aylık simülasyon) */
'use strict';
var G = (typeof window!=='undefined'?window:globalThis);
G.S=null;

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const byId=(arr,id)=>arr.find(x=>x.id===id);
G.clamp=clamp;G.rnd=rnd;G.pick=pick;G.byId=byId;

function num(n){n=+n||0;const a=Math.abs(n);const U=[[1e12,' Tn'],[1e9,' Mr'],[1e6,' Mn'],[1e3,' bin']];for(const [v,s] of U)if(a>=v){const x=n/v;return (x>=100?x.toFixed(0):x.toFixed(1)).replace('.',',').replace(',0 ',' ')+s}return a<10&&a%1?n.toFixed(1).replace('.',','):String(Math.round(n))}
function money(n){return (n<0?'-':'')+num(Math.abs(n))+' $'}
function pct(x,d=0){return '%'+(x*100).toFixed(d).replace('.',',')}
G.num=num;G.money=money;G.pct=pct;

/* ---------- yardımcılar ---------- */
const cityOf=s=>byId(CITIES,s.co.city);
const focOf=s=>byId(FOCUS,s.co.focus);
const diffOf=s=>byId(DIFFS,s.diff);
const has=(s,t)=>s.f.traits.includes(t);
const res=(s,id)=>!!s.resDone[id];
const star=(s,id)=>s.stars.includes(id);
const cof=(s,id)=>s.cof&&s.cof.id===id;
G.cityOf=cityOf;G.focOf=focOf;G.has=has;G.res=res;G.star=star;G.cof=cof;

function dateStr(m){return AYLAR[m%12]+' '+(2027+Math.floor(m/12))}
G.dateStr=dateStr;

function heads(s){let t=0;for(const d of DEPTS)t+=s.heads[d.id];return t}
G.heads=heads;
function gpuCount(s){return s.gpus.g1+s.gpus.g2+s.gpus.g3}
G.gpuCount=gpuCount;
function gpuAvail(s){return GPUS.filter(g=>s.m>=g.from)}
G.gpuAvail=gpuAvail;
function gpuPrice(s,g){let p=g.p*(s.popped?.55:1)*(1+Math.max(0,s.mood-1)*.15);if(cityOf(s).chipBan)p*=1.5;if(res(s,'chip'))p*=.7;return p}
G.gpuPrice=gpuPrice;
function ownedMW(s){let k=0;for(const g of GPUS)k+=s.gpus[g.id]*g.kw;return k/1000}
function dcMW(s){let mw=0;for(const d of s.dcs)if(d.left<=0)mw+=byId(DCS,d.id).mw;return mw}
function hostMW(s){return .05+s.colo+dcMW(s)}
G.ownedMW=ownedMW;G.dcMW=dcMW;G.hostMW=hostMW;
function onlineFrac(s){const need=ownedMW(s);if(need<=0)return 1;return clamp(hostMW(s)/need,0,1)}
G.onlineFrac=onlineFrac;
function compute(s){let c=0;for(const g of GPUS)c+=s.gpus[g.id]*g.perf;c*=onlineFrac(s);return c+s.cloud}
G.compute=compute;
function cloudPrice(s){return 2300*Math.max(.45,1-.008*s.m)*(s.popped?.6:1)*(s.flags.cloudDeal?.65:1)}
G.cloudPrice=cloudPrice;
function infEff(s){let e=1;if(res(s,'distill'))e*=1.6;if(res(s,'moe'))e*=1.5;if(star(s,'lin'))e*=1.35;e*=1+.5*s.heads.E/(s.heads.E+40);return e}
function infNeed(s){const f=focOf(s);let n=s.users*f.inf/(600*infEff(s));if(res(s,'reason'))n*=1.3;n+=s.ent/30000/infEff(s);return n}
function infCap(s){return compute(s)*s.serve}
G.infNeed=infNeed;G.infCap=infCap;
function prodF(s){return .6+.8*s.morale/100}
function rpRate(s){let r=1.6*Math.pow(s.heads.R,.85)+s.f.st.tek*.4;if(cof(s,'defne'))r+=4;if(s.f.bg==='researcher')r*=1.25;if(cof(s,'defne'))r*=1.2;return r*prodF(s)}
G.rpRate=rpRate;
function trainEff(s){let e=1+.6*Math.log2(1+s.heads.R/2*prodF(s));if(res(s,'rlhf'))e*=1.2;if(res(s,'scale'))e*=1.3;if(res(s,'synth'))e*=1.4;if(res(s,'moe'))e*=1.2;e*=1+(s.data.scrape?.4:0)+Math.min(.6,s.data.lic*.15);if(star(s,'kaan'))e*=1.25;if(s.f.bg==='researcher')e*=1.1;if(cof(s,'defne'))e*=1.1;return e}
G.trainEff=trainEff;
function qFromT(s,T){let q=700+80*Math.log2(1+T*trainEff(s));if(q>1900)q=1900+(q-1900)*.45;if(res(s,'reason'))q+=60;if(res(s,'world'))q+=80;if(star(s,'elif'))q+=60;return q}
G.qFromT=qFromT;
function failChance(s,mode){let f=TRAINS[mode].fail;f*=1-.6*s.heads.E/(s.heads.E+30);if(has(s,'mukemmel'))f*=.5;if(star(s,'hans'))f*=.5;const g=gpuCount(s);if(g>0&&s.heads.E*600<g)f+=.08;return clamp(f,.02,.5)}
G.failChance=failChance;
function qBest(s){return Math.max(...s.rivals.map(r=>r.q))}
G.qBest=qBest;
function rank(s){if(!s.modelRel)return s.rivals.length+1;return 1+s.rivals.filter(r=>r.q>s.q).length}
G.rank=rank;

function market(s){const f=focOf(s);let M=f.mk*25e6*Math.exp(.05*s.m);M=Math.min(M,2.5e9*f.mk);if(res(s,'multi'))M*=1.3;M*=Math.pow(Math.max(.4,s.mood),.4);if(s.popped)M*=.8;return M}
function attract(s){if(!s.modelRel)return 0;const pr=byId(PRICES,s.price);let a=s.aware*Math.exp((s.q-qBest(s))/130)*pr.pf*(1+s.hype/70)*s.svc;if(star(s,'mert'))a*=1.15;if(cof(s,'zeynep'))a*=1.15;if(s.boostUsers>0)a*=1.25;return a}
G.market=market;G.attract=attract;
function rivalA(s){let t=0;const b=qBest(s);for(const r of s.rivals)t+=.9*Math.exp((r.q-b)/130)*(1+r.hype/70);return t}

function payroll(s){const c=cityOf(s);const inf=Math.max(.85,1+(s.mood-1)*.6);let p=0;for(const d of DEPTS){let f=d.f;if(d.id==='R'&&s.f.bg==='prof')f*=.8;p+=s.heads[d.id]*16000*c.sal*f*inf}for(const id of s.stars)p+=byId(STARS,id).sal;return p}
G.payroll=payroll;
function overhead(s){const c=cityOf(s);let o=s.heads.R+s.heads.E+s.heads.S+s.heads.M+s.heads.L>0?payroll(s)*.22+6000*c.sal:1500;if(has(s,'cimri'))o*=.8;if(cof(s,'kerem'))o*=.9;if(s.f.bg==='garage')o*=.85;return o}
function powerCost(s){const c=cityOf(s);const mw=ownedMW(s)*onlineFrac(s);return mw*730*c.en*(s.flags.energy?.5:1)}
function coloCost(s){return s.colo*160e3*(s.popped?.7:1)}
function cloudCost(s){return s.cloud*cloudPrice(s)}
function loanInt(s){return s.loans*.011+s.bridge*.02}
function commitCost(s){let c=0;for(const x of s.commit)if(x.left>0)c+=x.per;return c}
G.commitCost=commitCost;
function costs(s){
 const o={pay:payroll(s),ovh:overhead(s),cloud:cloudCost(s),pow:powerCost(s),colo:coloCost(s),mkt:s.mkt,int:loanInt(s),com:commitCost(s),share:s.revShare*s.revM,ipo:s.ipo.state===1?15e6:0};
 o.creditUsed=Math.min(s.credits,o.cloud);
 o.total=o.pay+o.ovh+o.cloud-o.creditUsed+o.pow+o.colo+o.mkt+o.int+o.com+o.share+o.ipo;
 return o;
}
G.costs=costs;
function subRev(s){const pr=byId(PRICES,s.price),f=focOf(s);const price=pr.price||20;let conv=pr.conv*(.6+.4*clamp((s.q-1000)/900,0,1.2));if(s.priceWar>0)conv*=.75;return s.users*(conv*price*f.arpu+pr.ad)}
function entTarget(s){if(!s.modelRel||s.q<1050)return 0;const f=focOf(s);let t=s.heads.S*26000*f.ent*clamp((s.q-950)/700,.1,2)*(s.trust/60)*Math.pow(Math.max(.5,s.mood),.5);if(res(s,'reason'))t*=1.3;if(res(s,'agents'))t*=1.5;if(star(s,'priya'))t*=1.3;if(has(s,'satis'))t*=1.25;if(s.priceWar>0)t*=.7;return t}
G.subRev=subRev;G.entTarget=entTarget;
function arrOf(s){return s.revM*12}
G.arrOf=arrOf;

function valuation(s){
 const f=focOf(s);
 let base=2e6+s.f.st.tek*.5e6+heads(s)*.3e6;
 const qp=s.modelRel||s.qReady?3e6*Math.pow(Math.max(0,(Math.max(s.q,s.qReady||0)-950)/100),2.6):0;
 let v=base+arrOf(s)*15+s.users*20+qp;
 if(s.modelRel&&rank(s)<=2)v*=1.4;
 v*=Math.pow(Math.max(.3,s.mood),1.3)*(1+s.hype/80)*f.val;
 if(s.co.np)v*=.7;
 if(res(s,'world'))v*=1.2;
 if(s.ipo.state===2)v*=s.ipo.sent;
 return v;
}
G.valuation=valuation;
function bubbleIdx(s){const v=valuation(s);const fund=arrOf(s)*6+s.users*8+1e6;return clamp(1-fund/v,0,1)}
G.bubbleIdx=bubbleIdx;
function gpuBook(s){let v=0;for(const g of GPUS)v+=s.gpus[g.id]*g.p;return v*s.gpuDep*(s.popped?.5:1)}
G.gpuBook=gpuBook;
function loanCap(s){return Math.max(0,gpuBook(s)*.5-s.loans)}
G.loanCap=loanCap;
function runway(s){const net=s.revM-costs(s).total;const pend=s.pending.reduce((a,p)=>a+p.cash,0);if(net>=0)return 99;return Math.max(0,(s.cash+pend)/(-net))}
G.runway=runway;
function founderSeats(s){return 1+(s.cof&&s.cof.id!=='none'?1:0)}
function invSeats(s){return s.board.inv}
G.founderSeats=founderSeats;
function apMax(s){let a=3;if(has(s,'uykusuz'))a++;if(s.burnout>0)a=1;return a}
G.apMax=apMax;
function hireCap(s){let c=3+Math.floor(s.f.st.kar/3)+cityOf(s).tal+Math.floor(s.hype/25);if(has(s,'cimri'))c--;c=Math.max(c,Math.round(heads(s)*.18));return Math.max(1,c)}
G.hireCap=hireCap;
function hiredThis(s){let t=0;for(const d of DEPTS)t+=s.hired[d.id]||0;return t}
G.hiredThis=hiredThis;
function deptCost(s,id){const d=byId(DEPTS,id);let f=d.f;if(id==='R'&&s.f.bg==='prof')f*=.8;return 16000*cityOf(s).sal*f*Math.max(.85,1+(s.mood-1)*.6)}
G.deptCost=deptCost;

/* ---------- yeni oyun ---------- */
function newGame(o){
 const bg=byId(BGS,o.bg),df=byId(DIFFS,o.diff),city=byId(CITIES,o.city);
 const P=Math.round(rnd(df.pop[0],df.pop[1]));
 const s={v:3,m:0,diff:o.diff,popM:P,popped:false,popAt:-1,mood:1,act:1,
  f:{name:o.fname,look:o.look,bg:o.bg,traits:o.traits.slice(),st:Object.assign({},bg.st),stress:15,wealth:0,pct:1,burns:0},
  co:{name:o.cname,logo:o.logo,slogan:o.slogan,city:o.city,focus:o.focus,np:!!o.np},
  cof:null,cash:Math.round(bg.cash*df.cash),ap:0,test:null,
  heads:{R:0,E:0,S:0,M:0,L:0},hired:{},morale:70,hype:clamp(10+bg.hype+city.hype,0,100),trust:clamp(50+bg.trust+(has({f:{traits:o.traits}},'etik')?10:0)+(o.np?15:0),5,95),aware:.01,reg:10,svc:1,
  users:0,revM:0,ent:0,sub:0,q:0,qReady:0,modelRel:false,models:[],ver:0,train:null,serve:.3,rp:0,resDone:{},resCur:'rlhf',
  data:{scrape:false,lic:0},price:'free',mkt:0,gpus:{g1:0,g2:0,g3:0},deliv:[],cloud:8,colo:0,dcs:[],
  loans:0,bridge:0,bridges:0,commit:[],cap:[],round:0,board:{inv:0,conf:65},targets:[],pending:[],credits:0,revShare:0,
  stars:[],rivals:RIVALS.map(r=>({id:r.id,q:r.q,hype:r.hype,next:Math.round(rnd(3,8))})),
  flags:{},hist:{cash:[],val:[],users:[],mood:[],rev:[],cost:[],q:[]},news:[],yfeed:[],log:[],rep:null,
  promise:0,priceWar:0,boostUsers:0,gpuDep:1,pitched:{},cool:{},burnout:0,
  ipo:{state:0,left:0,sent:1,qtr:0},tokens:30,noAds:false,adM:-1,cosm:false,ended:null,evQ:[],seen:{},unl:{merkez:1},gq:['ekip','model','end'],gi:0,gst:0,gdone:{},tabSeen:{merkez:1},lastNet:0,netHist:[]
 };
 if(o.cof&&o.cof!=='none'){const split=o.split||.6;s.cof={id:o.cof,loy:split<=.5?80:split>=.7?50:65,pct:1-split};s.f.pct=split}
 s.cap=[{k:'f',n:o.fname,p:s.f.pct}];if(s.cof)s.cap.push({k:'cof',n:byId(COFS,s.cof.id).n,p:s.cof.pct});
 if(s.f.bg==='mba')s.morale=60;if(has(s,'paranoyak'))s.morale-=5;
 s.ap=apMax(s);
 G.S=s;return s;
}
G.newGame=newGame;

/* ---------- hisse ---------- */
function dilute(s,d,name,inv){for(const c of s.cap)c.p*=(1-d);s.f.pct*=(1-d);if(s.cof)s.cof.pct*=(1-d);const ex=s.cap.find(c=>c.k===inv);if(ex)ex.p+=d;else s.cap.push({k:inv,n:name,p:d})}
G.dilute=dilute;
function esop(s){if(!s.cap.find(c=>c.k==='esop'))dilute(s,.1,'Çalışan opsiyon havuzu','esop')}

/* ---------- eylemler (kurucu zamanı) ---------- */
function spendAP(s,n=1){if(s.ap<n)return false;s.ap-=n;s.apUsed=(s.apUsed||0)+n;return true}
G.spendAP=spendAP;

function canPitch(s,inv){if(s.ended)return false;if(s.pitched[inv.id]===s.m)return false;if((s.cool[inv.id]||-1)>s.m)return false;if(s.ipo.state===2&&inv.id!=='hala')return false;if(s.pending.length)return false;if(inv.max>=8e9&&s.flags['got_'+inv.id])return false;try{return inv.req(s)}catch(e){return false}}
G.canPitch=canPitch;
function pitchChance(s,inv){if(inv.id==='hala')return 1;const c=cityOf(s);let p=.2+s.f.st.kar*.03+s.f.st.bag*.025+c.inv*.04+s.hype/300-inv.pick+clamp(Math.log10(s.users+1)/7,0,1)*.15+(s.revM>0?clamp(Math.log10(s.revM)/8,0,1)*.1:0);if(s.f.bg==='dropout')p+=.08;if(has(s,'sahne'))p+=.12;if(s.modelRel&&rank(s)<=2)p+=.1;if(!s.cof)p-=.05;if(s.popped)p-=.25;if((s.rejects||0)>0)p-=.04*s.rejects;if(s.trust<30)p-=.1;if(runway(s)<3)p-=.08;return clamp(p,.08,.93)}
G.pitchChance=pitchChance;
function makeOffer(s,inv,size){
 const dd=diffOf(s);let pre=valuation(s)*inv.opt*dd.inv*rnd(.85,1.15);
 if(s.popped&&inv.id!=='hala')pre*=.8;
 let d={k:.08,o:.15,b:.25}[size]||.15;
 if(inv.id==='hala'){pre=Math.max(4e5,valuation(s)*.6);d=Math.min(.08,inv.max/(pre+inv.max));}
 let cash=pre*d/(1-d);if(cash>inv.max){cash=inv.max;d=cash/(pre+cash)}
 if(s.co.np&&!['hala','melek'].includes(inv.id)){cash*=.5}
 const o={inv:inv.id,n:inv.n,pre,d,cash,seat:inv.seat,liq:inv.id==='hard'?1.5:1,target:inv.target||null,deal:inv.deal||null,neg:false};
 return o;
}
G.makeOffer=makeOffer;
function negotiate(s,o){const p=clamp(.3+s.f.st.kar*.04+s.hype/300+(rank(s)<=2&&s.modelRel?.1:0),.15,.8);o.neg=true;if(Math.random()<p){o.pre*=1.2;const inv=byId(INVS,o.inv);let c=o.pre*o.d/(1-o.d);if(c>inv.max){c=inv.max;o.d=c/(o.pre+c)}o.cash=c*(s.co.np&&!['hala','melek'].includes(o.inv)?.5:1);return 'ok'}if(Math.random()<.5){s.cool[o.inv]=s.m+4;return 'walk'}o.pre*=.92;o.cash*=.92;return 'worse'}
G.negotiate=negotiate;
function acceptOffer(s,o){
 const inv=byId(INVS,o.inv);
 if(s.round===0&&o.inv!=='hala'&&o.inv!=='melek')esop(s);
 const prevVal=s.lastPost||0;
 if(inv.max>=8e9)s.flags['got_'+inv.id]=1;
 dilute(s,o.d,inv.n,inv.id);
 let cash=o.cash;
 const p={cash:0,inv:o.inv,d:o.d};
 if(o.deal==='macro'){p.cash=cash*.5;p.credits=cash*.5;s.revShare=.2;s.flags.macro=1}
 else if(o.deal==='green'){p.cash=cash;s.flags.green=1;s.commit.push({n:'Greenvidia GPU alım taahhüdü',per:cash*1.5/18,left:18,gpu:1})}
 else if(o.deal==='col'){p.cash=cash;s.flags.energy=1;s.trust=clamp(s.trust-8,0,100);s.reg+=10}
 else p.cash=cash;
 s.pending.push(p);
 if(o.seat){s.board.inv++}
 if(o.target){const t=TARGETS[o.target];s.targets.push({k:o.target,base:o.target==='users'?Math.max(s.users,1e4):o.target==='arr'?Math.max(arrOf(s),1e6):0,due:s.m+12,inv:inv.n,n:t.n})}
 if(o.liq>1)s.flags.liq=Math.max(s.flags.liq||1,o.liq);
 if(o.inv!=='hala')s.round++;else s.flags.hala=1;
 const post=o.pre+o.cash;
 if(prevVal&&post<prevVal*.95){s.board.conf-=15;s.log.push('Bu tur bir öncekinden düşük değerlemeyle kapandı.')}
 s.lastPost=post;
 s.flags['inv_'+o.inv]=1;s.rejects=0;
}
G.acceptOffer=acceptOffer;

const ANNS=[
 {id:'demo',n:'Ürün demosu',d:'Yeni modelini sahnede göster. Model ne kadar iyiyse o kadar etki.',req:s=>s.modelRel},
 {id:'agi',n:'"AGI\'ye az kaldı" açıklaması',d:'Çok hype, biraz yalan. Verdiğin söz birikir ve bir gün hesabı sorulur.'},
 {id:'safety',n:'Güvenlik taahhüdü',d:'Sorumlu yapay zekâ manifestosu. Güven artar, yatırımcılar esner.'},
 {id:'open',n:'Açık ağırlıklı model',d:'Modelini herkese aç. Topluluk sever, rakipler de kopyalar.',req:s=>s.modelRel},
 {id:'cut',n:'Fiyat indirimi kampanyası',d:'İki ay boyunca kullanıcı çeker, geliri biraz düşürür.',req:s=>s.modelRel}
];
G.ANNS=ANNS;
function announce(s,id){
 const f=focOf(s);let hm=f.hy*(has(s,'vizyoner')?1.25:1)*(s.f.bg==='crypto'?1.3:1)*(cof(s,'bora')?1.25:1);
 let r='';
 if(id==='demo'){const lead=s.q-qBest(s);const h=clamp(10+lead/10,3,30)*hm;s.hype=clamp(s.hype+h,0,100);s.trust=clamp(s.trust+(lead>0?3:0),0,100);r=`Demo yapıldı. Hype +${Math.round(h)}.`+(lead<-100?' Salondakiler ClosedAI\'ın modelini hatırladı.':'')}
 else if(id==='agi'){const h=28*hm;s.hype=clamp(s.hype+h,0,100);s.promise+=25*(has(s,'vizyoner')?1.3:1);s.trust=clamp(s.trust-4*(has(s,'etik')?.7:1),0,100);s.flags.agiClaim=s.m;r=`"AGI'ye az kaldı" dedin. Hype +${Math.round(h)}. Söz borcun büyüdü.`}
 else if(id==='safety'){s.trust=clamp(s.trust+10,0,100);s.hype=clamp(s.hype+2,0,100);s.promise=Math.max(0,s.promise-8);r='Güvenlik taahhüdü yayınlandı. Güven +10.'}
 else if(id==='open'){s.hype=clamp(s.hype+15*hm,0,100);s.trust=clamp(s.trust+8,0,100);for(const x of s.rivals)x.q+=15;s.aware=clamp(s.aware+.08,0,1);s.flags.open=(s.flags.open||0)+1;r='Ağırlıkları açtın. Topluluk bayram etti, rakipler not aldı.'}
 else if(id==='cut'){s.boostUsers=2;s.priceCut=2;r='İki aylık indirim kampanyası başladı.'}
 return r;
}
G.announce=announce;

function lobbyCost(s){return Math.max(3e5,valuation(s)*.0004)}
G.lobbyCost=lobbyCost;
function starCost(s,st){return st.bonus*Math.max(.8,s.mood)}
G.starCost=starCost;
function starChance(s,st){return clamp(.35+s.f.st.kar*.03+s.hype/200+(s.modelRel&&rank(s)<=2?.15:0)-(s.popped?0:.05),.1,.9)}
G.starChance=starChance;

/* ---------- ayı bitir ---------- */
function endMonth(s){
 const R={m:s.m,notes:[],cash0:s.cash,users0:s.users,q0:s.q};
 const c0=cityOf(s),f=focOf(s);
 /* 1. teslimatlar ve inşaat */
 for(const d of s.deliv){d.t--;if(d.t<=0){s.gpus[d.g]+=d.n;R.notes.push(`${num(d.n)} adet ${byId(GPUS,d.g).n} teslim edildi.`)}}
 s.deliv=s.deliv.filter(d=>d.t>0);
 for(const d of s.dcs)if(d.left>0){d.left-=cof(s,'kerem')?1.25:1;if(d.left<=0)R.notes.push(`${byId(DCS,d.id).n} tamamlandı. +${byId(DCS,d.id).mw} MW.`)}
 if(onlineFrac(s)<.999)R.notes.push(`Elektrik ve alan yetmiyor: GPU'larının ${pct(1-onlineFrac(s))} kadarı kapalı.`);
 /* 2. eğitim */
 const C=compute(s);
 if(s.train){
  const tc=C*(1-s.serve),sp=trainSpeed(s);if(!s.train.G)s.train.G=Math.max(1,s.train.T+tc*s.train.left);
  s.train.T+=tc*sp;s.train.left=s.train.T>=s.train.G?0:Math.max(1,Math.ceil((s.train.G-s.train.T)/Math.max(1e-6,tc*sp)));
  if(s.train.left<=0){
   const fail=Math.random()<s.train.fail;let q=qFromT(s,s.train.G)+rnd(-25,25);
   const prev=Math.max(s.q,s.qReady||0);
   if(fail){q=prev+Math.max(0,(q-prev)*.25);R.notes.push('Eğitim çöktü: kayıp eğrisi tavana vurdu. Hesaplamanın çoğu boşa gitti.');s.morale=clamp(s.morale-6,0,100);R.fail=1}
   q=Math.round(q);
   if(q>prev&&(!s.test||q>s.test.q)){s.ver++;s.test={q,p:0,v:s.ver};R.notes.push(`Eğitim bitti: ${s.co.name} v${s.ver}, tahmini puan ${q}. Şimdi test aşamasında.`);R.newTest=q}
   else R.notes.push(`Eğitim bitti ama yeni model öncekinden iyi değil (${q}).`);
   s.train=null;
  }
 }
 if(s.test&&!R.newTest){s.test.p=Math.min(100,s.test.p+testRate(s));if(s.test.p>=100){if(s.test.q>s.q){s.qReady=s.test.q;s.readyV=s.test.v;R.notes.push(`Testler tamam: ${s.co.name} v${s.test.v} yayına hazır.`);R.newModel=s.test.q}s.test=null}}
 /* 3. araştırma */
 if(s.resCur&&!s.resDone[s.resCur]){const r=byId(RESEARCH,s.resCur);s.rp+=rpRate(s);if(s.rp>=r.c){s.rp-=r.c;s.resDone[r.id]=s.m;R.notes.push(`Araştırma tamamlandı: ${r.n}.`);onResearch(s,r.id);const nx=RESEARCH.find(x=>!s.resDone[x.id]&&(x.req||[]).every(q=>s.resDone[q]));s.resCur=nx?nx.id:null}}
 /* 4. kullanıcılar */
 const need=infNeed(s),cap=infCap(s);
 s.svc=need<=0?1:clamp(cap/need,0,1);
 if(s.modelRel){
  const M=market(s),a=attract(s),share=a/(a+rivalA(s));const target=M*share;
  s.users+=(target-s.users)*(target>s.users?.35:.2);
  if(s.svc<.97){const lost=s.users*(1-s.svc)*.18;s.users-=lost;s.trust=clamp(s.trust-(1-s.svc)*10*(has(s,'etik')?.7:1),0,100);R.notes.push(`Sunucular yetmedi: hizmet kalitesi ${pct(s.svc)}. ${num(lost)} kullanıcı kaçtı.`)}
  s.users=Math.max(0,s.users);
 }
 s.aware=clamp(s.aware+(.015+s.hype/100*.05+s.mkt/(s.mkt+3e6)*.2+s.heads.M/(s.heads.M+50)*.1)*(1-s.aware)-.015*s.aware,0,1);
 /* 5. gelir */
 s.sub=subRev(s);if(s.priceCut>0)s.sub*=.7;
 s.ent+=(entTarget(s)-s.ent)*.25;
 s.revM=s.sub+s.ent;
 /* 6. giderler */
 const co=costs(s);s.credits-=co.creditUsed;
 for(const x of s.commit)if(x.left>0){x.left--;if(x.gpu){const g=gpuAvail(s).slice(-1)[0];const n=Math.floor(x.per/gpuPrice(s,g));s.gpus[g.id]+=n}}
 s.commit=s.commit.filter(x=>x.left>0);
 const net=s.revM-co.total;s.cash+=net;
 R.rev={sub:s.sub,ent:s.ent,total:s.revM};R.cost=co;R.net=net;
 /* 7. fonlar */
 for(const p of s.pending){s.cash+=p.cash;s.credits+=(p.credits||0);R.notes.push(`${byId(INVS,p.inv).n} yatırımı hesaba geçti: ${money(p.cash)}`+(p.credits?` ve ${money(p.credits)} bulut kredisi.`:'.'))}
 s.pending=[];
 /* 8. ekip, moral, stres */
 const hiredN=hiredThis(s),tot=heads(s);
 let dm=(70-s.morale)*.12;if(tot>5&&hiredN/tot>.3)dm-=4;if(s.f.stress>75)dm-=2;if(has(s,'paranoyak'))dm-=.5;if(has(s,'satis'))dm-=.3;if(s.mood>1.5)dm+=1;if(s.popped)dm-=2;
 s.morale=clamp(s.morale+dm,0,100);
 if(s.morale<40&&tot>0){let lost=0;for(const d of DEPTS){const l=Math.ceil(s.heads[d.id]*(40-s.morale)/350);s.heads[d.id]=Math.max(0,s.heads[d.id]-l);lost+=l}if(lost)R.notes.push(`Moral düşük: ${lost} kişi istifa etti.`)}
 const used=s.apUsed||0;let ds=4+4*Math.max(0,used-2)+(runway(s)<4?6:0)-(used<=1?5:0);ds*=(1.3-s.f.st.day*.06);if(has(s,'uykusuz'))ds*=1.5;if(s.burnout>0){s.burnout--;ds=-12}
 s.f.stress=clamp(s.f.stress+ds,0,100);
 /* 9. hype, güven, düzenleme */
 s.hype=clamp(s.hype*.88+s.heads.M/(s.heads.M+60)*4+(s.mkt>0?Math.min(5,s.mkt/2e6):0),0,100);
 s.trust=clamp(s.trust+(55-s.trust)*.03+(s.heads.L>0?.3:0),0,100);
 s.reg=clamp(s.reg+c0.reg*(s.users/1.5e8)+(valuation(s)>2e10?1.5:0)+(s.trust<40?2:0)-s.heads.L/(s.heads.L+20)*3-1,0,100);
 if(s.promise>0)s.promise=Math.max(0,s.promise-(s.modelRel&&rank(s)===1?4:1));
 if(s.boostUsers>0)s.boostUsers--;if(s.priceCut>0)s.priceCut--;if(s.priceWar>0)s.priceWar--;
 s.gpuDep*=.985;
 /* 10. rakipler ve piyasa */
 for(const r of s.rivals){const def=byId(RIVALS,r.id);r.q+=def.slope*(s.mood>1?1+(s.mood-1)*.25:.6)*rnd(.6,1.3);r.hype=clamp(r.hype*.95+3,0,100);
  if(s.m>=r.next){const j=Math.round(rnd(30,85));r.q+=j;r.hype=clamp(r.hype+20,0,100);r.next=s.m+Math.round(rnd(5,9));s.news.unshift({m:s.m,t:`${def.n} yeni modelini yayınladı: ${def.model} (arena +${j}).`});R.notes.push(`${def.n} yeni bir model yayınladı.`)}}
 if(s.modelRel&&s.q>qBest(s)&&(s.flags.raM||-99)+8<=s.m){const cl=s.rivals[0];if(cl.next>s.m+2){cl.next=s.m+2;s.flags.redAlert=(s.flags.redAlert||0)+1;s.flags.raM=s.m}}
 updateMood(s,R);
 /* 11. yönetim kurulu */
 boardTick(s,R);
 if(s.ipo.state===1)s.ipo.left--;
 s.flags.peakVal=Math.max(s.flags.peakVal||0,valuation(s));
 /* 12. tarih */
 s.hist.cash.push(s.cash);s.hist.val.push(valuation(s));s.hist.users.push(s.users);s.hist.mood.push(s.mood);s.hist.rev.push(s.revM);s.hist.cost.push(co.total);s.hist.q.push(s.q);
 for(const k in s.hist)if(s.hist[k].length>120)s.hist[k].shift();
 s.netHist.push(net);if(s.netHist.length>6)s.netHist.shift();
 /* 13. haber */
 genNews(s);genY(s);
 /* 14. sonraki ay */
 s.m++;s.hired={};s.apUsed=0;s.ap=apMax(s);
 R.val=valuation(s);R.users=s.users;R.q=s.q;R.cash=s.cash;
 s.rep=R;
 queueEvents(s);
 return R;
}
G.endMonth=endMonth;

function onResearch(s,id){
 if(id==='rlhf')s.trust=clamp(s.trust+5,0,100);
 if(id==='multi')s.hype=clamp(s.hype+10,0,100);
 if(id==='align')s.trust=clamp(s.trust+15,0,100);
 if(id==='agents')s.hype=clamp(s.hype+15,0,100);
 if(id==='chip'){s.cash-=3e8;s.flags.chip=1}
 if(id==='agi')s.flags.agiRes=1;
}

function updateMood(s,R){
 const P=s.popM;
 if(!s.popped){
  let m=1+1.7*Math.pow(Math.min(1,s.m/P),1.6)+rnd(-.03,.03);
  if(s.flags.dsDip>0){m-=.25;s.flags.dsDip--}
  s.mood=m;
  if(s.m>=P){s.popped=true;s.popAt=s.m;s.act=5;s.flags.popNow=1}
 }else{
  const k=s.m-s.popAt;
  if(k<5)s.mood-=(s.mood-.55)*.45;else s.mood=Math.min(.85,s.mood+.02);
 }
 if(s.act<2&&(s.round>=1||s.m>=9))s.act=2,s.flags.act2=1;
 if(s.act<3&&s.mood>=1.6)s.act=3,s.flags.act3=1;
 if(s.act<4&&s.m>=P-10&&!s.popped)s.act=4,s.flags.act4=1;
}

function boardTick(s,R){
 const b=s.board;if(b.inv===0&&s.ipo.state!==2){b.conf=clamp(b.conf+(65-b.conf)*.1,0,100);return}
 let d=0;const h=s.hist;const n=h.users.length;
 if(n>=1){const u0=h.users[n-1]||0,r0=h.rev[n-1]||0;if(s.users>u0*1.08||s.revM>r0*1.08)d+=2;else d-=1}
 if(runway(s)<6)d-=3;if(has(s,'sahne'))d-=1;if(s.modelRel&&rank(s)===1)d+=2;if(s.f.stress>85)d-=1;
 if(s.ipo.state===2){d+=s.popped?-2:1}
 for(const t of s.targets)if(!t.done&&s.m>=t.due){t.done=1;let ok=false;if(t.k==='users')ok=s.users>=t.base*4;else if(t.k==='arr')ok=arrOf(s)>=t.base*3;else if(t.k==='agi')ok=s.flags.agiClaim!==undefined;if(ok){d+=12;R.notes.push(`Hedef tuttu: ${t.n}. Yönetim kurulu memnun.`)}else{d-=25;R.notes.push(`Hedef tutmadı: ${t.n}. ${t.inv} çok kızgın.`)}}
 b.conf=clamp(b.conf+d,0,100);
}

/* ---------- haber ve Y ---------- */
function fill(t,s){return t.replaceAll('{co}',s.co.name).replaceAll('{f}',s.f.name)}
G.fill=fill;
function genNews(s){
 const a=Math.min(5,s.act);const pool=NEWS[a].slice();
 if(s.act>=4&&!s.popped)pool.push(...SIGNS);
 const t=pick(pool);s.news.unshift({m:s.m,t:fill(t,s)});
 if(s.modelRel&&Math.random()<.5){const r=rank(s);s.news.unshift({m:s.m,t:r===1?`${s.co.name} arena sıralamasında zirvede. ClosedAI ofislerinde "kırmızı alarm".`:r===2?`${s.co.name} arenada ikinci sırada. Ultman konuyu değiştirdi.`:`${s.co.name} arenada ${r}. sırada. Yatırımcılar "potansiyel" kelimesini kullanıyor.`})}
 if(s.news.length>40)s.news.length=40;
}
function genY(s){
 const L=[];
 if(s.act>=2&&Math.random()<.5)L.push({who:'ultman',n:'sam ultman',h:'@sultman',t:fill(pick(ULT),s)});
 if(s.act>=2&&Math.random()<.4)L.push({who:'elron',n:'Elron Mosk',h:'@elronmosk',t:fill(pick(ELRON),s)});
 if(s.act>=3&&Math.random()<.35)L.push({who:'jen',n:'Jen Hong',h:'@jenhong',t:pick(JEN)});
 if(Math.random()<.6){const i=Math.floor(Math.random()*PLEB.length);L.push({who:'gen1',n:PLEB[i],h:'@ai_guru_'+(i+1),t:fill(pick(PLEBT),s)})}
 for(const y of L){y.m=s.m;s.yfeed.unshift(y)}
 if(s.yfeed.length>40)s.yfeed.length=40;
}

/* ---------- olay sırası ---------- */
function queueEvents(s){
 const q=[];
 const st=storyEvent(s);if(st)q.push(st);
 if(s.cash<0)q.push('broke');
 if(s.f.stress>=100)q.push('burnout');
 if(s.board.inv>0&&s.board.inv>=founderSeats(s)&&s.board.conf<=15&&s.ipo.state!==2)q.push('coup');
 if(s.loans>gpuBook(s)*.75&&s.loans>0)q.push('margin');
 if(s.cof&&s.cof.loy<20&&!s.flags.cofLeft)q.push('cofleave');
 if(s.ipo.state===1&&s.ipo.left<=0)q.push('ipoDay');
 if(s.ipo.state===2&&s.m>s.ipo.m&&(s.m-s.ipo.m)%3===0)q.push('earnings');
 if(!q.length){
  const ev=pickRandom(s);if(ev)q.push(ev);
 }
 s.evQ=q;
}
G.queueEvents=queueEvents;
function storyEvent(s){
 const f=s.flags,S0=s.seen,se=new Proxy({},{get:(t,k)=>S0[k]!==undefined});
 if(f.popNow&&!se.pop)return 'pop';
 if(f.act4&&!se.act4)return 'act4';
 if(f.act3&&!se.act3)return 'act3';
 if(s.act>=3&&!se.deepsink&&s.m>=Math.round(s.popM*.62))return 'deepsink';
 if(f.act2&&!se.act2)return 'act2';
 if(!se.seed&&s.m>=2&&s.m<=8&&s.round===0&&!s.flags.seed&&s.cash<1.2e6)return 'seed';
 if(!se.elron1&&s.act>=2&&s.modelRel&&(s.q>=qBest(s)-180||s.users>=3e6))return 'elron1';
 if(!se.firstModel&&s.modelRel)return 'firstModel';
 if(s.act>=4&&!se.burrito&&s.m>=s.popM-6)return 'burrito';
 if(s.popped&&s.m>=s.popAt+12)return 'final';
 if(s.flags.agiRes&&s.modelRel&&s.popped&&s.q>=2500&&s.q>=qBest(s)+150&&!se.agiEnd)return 'agiEnd';
 const last=Math.max(-99,...['firstModel','keynote','cage','doc','agidin','elron1','act2','act3','seed'].map(k=>S0[k]===undefined?-99:S0[k]));
 if(s.m-last<3||s.popped)return null;
 if(!se.keynote&&se.firstModel&&s.models.length>=2)return 'keynote';
 if(!se.doc&&s.act>=2&&heads(s)>=15)return 'doc';
 if(!se.cage&&se.elron1&&s.m-S0.elron1>=5)return 'cage';
 if(!se.agidin&&s.act>=3)return 'agidin';
 return null;
}
function pickRandom(s){
 const dd=diffOf(s);if(s.m<6)return null;
 if(Math.random()>.45*Math.min(1.3,dd.ev))return null;
 const L=EVENTS.filter(e=>{if(e.once&&s.seen[e.id])return false;if((s.seen[e.id]||-99)+(e.cd||8)>s.m)return false;try{return e.c(s)}catch(x){return false}});
 if(!L.length)return null;
 let tot=0;for(const e of L)tot+=e.w||1;let r=Math.random()*tot;for(const e of L){r-=e.w||1;if(r<=0)return e.id}
 return L[0].id;
}
function evMul(s){return diffOf(s).ev*(has(s,'kriz')?.7:1)}
G.evMul=evMul;
function hurt(s,k,v){v*=evMul(s);if(k==='trust'&&has(s,'etik'))v*=.7;if(k==='cash')s.cash-=v;else s[k]=clamp(s[k]-v,0,100);return Math.round(v)}
G.hurt=hurt;

/* ---------- sonlar ---------- */
function finalEnding(s){
 if(s.flags.bailout)return 'kurtarma';
 const avgNet=s.netHist.length?s.netHist.slice(-3).reduce((a,b)=>a+b,0)/Math.min(3,s.netHist.length):-1;
 if(avgNet>=0&&s.cash>0&&s.revM>0)return 'gercek';
 if(s.f.wealth>=5e8)return 'zamaninda';
 return 'zombi';
}
G.finalEnding=finalEnding;
function paperWorth(s){return s.f.pct*valuation(s)}
G.paperWorth=paperWorth;

/* ---------- yönetim eylemleri (kurucu zamanı gerektirmez) ---------- */
function hire(s,id,n){const cap=hireCap(s)-hiredThis(s);n=Math.min(n,cap);if(n<=0)return 0;s.heads[id]+=n;s.hired[id]=(s.hired[id]||0)+n;s.cash-=deptCost(s,id)*n*.5;return n}
function fire(s,id,n){n=Math.min(n,s.heads[id]);if(n<=0)return 0;const tot=heads(s);s.heads[id]-=n;s.cash-=deptCost(s,id)*n*2;s.morale=clamp(s.morale-n/Math.max(1,tot)*60,0,100);if(n>=10){s.hype=clamp(s.hype-3,0,100);s.trust=clamp(s.trust-2,0,100)}return n}
function gpuAlloc(s){let a=Math.floor(600*Math.exp(.075*s.m));if(s.flags.jenAlly)a*=2;if(s.flags.jenAngry)a=Math.floor(a*.5);if(s.popped)a*=3;return a}
function gpuOrdered(s){return (s.gpuOrd&&s.gpuOrd.m===s.m)?s.gpuOrd.n:0}
function buyGPU(s,gid,n){const g=byId(GPUS,gid);if(gpuOrdered(s)+n>gpuAlloc(s))return false;const cost=gpuPrice(s,g)*n;if(s.cash<cost)return false;s.gpuOrd={m:s.m,n:gpuOrdered(s)+n};s.cash-=cost;let t=2;if(s.flags.jenAlly)t=1;if(s.flags.jenAngry)t+=1;if(cityOf(s).chipBan)t+=1;if(s.popped)t=1;s.deliv.push({g:gid,n,t});return true}
function setCloud(s,v){s.cloud=Math.max(0,Math.round(v))}
function coloMax(s){return s.act>=3?250:s.act>=2?40:5}
function setColo(s,v){s.colo=clamp(Math.round(v*10)/10,0,coloMax(s))}
function buildDC(s,id){const d=byId(DCS,id);if(d.req==='energy'&&!s.flags.energy&&s.co.city!=='dubai')return false;if(s.cash<d.c)return false;s.cash-=d.c;s.dcs.push({id,left:d.mo});return true}
function startTrain(s,mode){if(s.train)return false;const tc=compute(s)*(1-s.serve);if(tc<=0)return false;const t=TRAINS[mode];let mo=t.mo;if(has(s,'mukemmel')&&mo>=4)mo++;s.train={mode,left:mo,T:0,G:tc*mo,fail:failChance(s,mode),mo,m0:s.m};return true}
/* eğitim hızı: araştırma, mühendis ve yıldızlar hızlandırır; yeni GPU'lar da işi erken bitirir */
function trainSpeed(s){let v=1+.35*s.heads.E/(s.heads.E+25);if(res(s,'distill'))v+=.15;if(res(s,'moe'))v+=.2;if(res(s,'chip'))v+=.25;if(star(s,'hans'))v+=.15;if(cof(s,'defne'))v+=.1;return v}
function trainSrc(s){const a=[];if(s.heads.E)a.push(s.heads.E+' mühendis');if(res(s,'distill'))a.push('Damıtma');if(res(s,'moe'))a.push('Uzman karışımı');if(res(s,'chip'))a.push('Kendi çipin');if(star(s,'hans'))a.push('Hans');if(cof(s,'defne'))a.push('Defne');return a}
/* test: model yayına çıkmadan önce %100'e ulaşmalı */
function testRate(s){let r=34+34*s.heads.E/(s.heads.E+15)+8*s.heads.L/(s.heads.L+10);if(res(s,'align'))r+=14;if(res(s,'rlhf'))r+=6;if(has(s,'mukemmel'))r-=8;if(has(s,'vizyoner'))r+=6;return clamp(r,20,100)}
G.trainSpeed=trainSpeed;G.trainSrc=trainSrc;G.testRate=testRate;
function release(s){if(!s.qReady||s.qReady<=s.q)return false;const prevRank=rank(s);const V=s.readyV||s.ver;s.q=s.qReady;s.qReady=0;s.relV=V;s.modelRel=true;s.models.push({v:V,q:s.q,m:s.m});const lead=s.q-qBest(s);const h=clamp(12+lead/8,4,35)*focOf(s).hy;s.hype=clamp(s.hype+h,0,100);s.aware=clamp(s.aware+.05,0,1);if(lead>0)s.news.unshift({m:s.m,t:`${s.co.name} v${V} arena sıralamasında birinci! Rakipler toplantıda.`});else s.news.unshift({m:s.m,t:`${s.co.name} v${V} yayınlandı. Arena puanı ${s.q}.`});return true}
function predictQ(s,mode){const t=TRAINS[mode];let mo=t.mo;if(has(s,'mukemmel')&&mo>=4)mo++;const T=compute(s)*(1-s.serve)*mo;return Math.round(qFromT(s,T))}
function borrow(s,x){x=Math.min(x,loanCap(s));if(x<=0)return 0;s.loans+=x;s.cash+=x;return x}
function repay(s,x){x=Math.min(x,s.loans,Math.max(0,s.cash));s.loans-=x;s.cash-=x;return x}
function repayBridge(s){const x=Math.min(s.bridge,Math.max(0,s.cash));s.bridge-=x;s.cash-=x;return x}
function secondary(s){const sell=s.f.pct*.1;const v=valuation(s)*(s.ipo.state===2?1:.85)*sell;s.f.pct-=sell;s.f.wealth+=v;if(s.ipo.state!==2){s.board.conf=clamp(s.board.conf-8,0,100);s.cap.find(c=>c.k==='f').p=s.f.pct;dilute(s,0,'İkincil alıcılar','sec');const e=s.cap.find(c=>c.k==='sec');e.p+=sell}else{s.ipo.sent*=.97;const e=s.cap.find(c=>c.k==='public');if(e)e.p+=sell}s.hype=clamp(s.hype-4,0,100);syncCap(s);return v}
function syncCap(s){const f=s.cap.find(c=>c.k==='f');if(f)f.p=s.f.pct;const c=s.cap.find(c=>c.k==='cof');if(c&&s.cof)c.p=s.cof.pct}
function ipoReady(s){return {arr:arrOf(s)>=1e9,L:s.heads.L>=12,mkt:s.act>=4||s.mood>=2.1||s.popped,state:s.ipo.state===0}}
function fileIPO(s){s.ipo.state=1;s.ipo.left=3;s.cash-=5e7}
function convertNP(s){s.co.np=false;s.trust=clamp(s.trust-12,0,100);s.flags.elronSuit=1}
Object.assign(G,{coloMax,gpuAlloc,gpuOrdered,hire,fire,buyGPU,setCloud,setColo,buildDC,startTrain,release,predictQ,borrow,repay,repayBridge,secondary,syncCap,ipoReady,fileIPO,convertNP});

function pitchFail(s,inv){s.rejects=(s.rejects||0)+1;s.cool[inv.id]=s.m+3}
G.pitchFail=pitchFail;
