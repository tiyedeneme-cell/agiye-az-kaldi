// Oyun kodu değil: "yeni nesil eskiyi siler" kuralını sınayan küçük hesap modeli. node design/arastirma/nesil-olcum.js
// v2: ⚙️ yavaş büyür (kira, aylık), hizmet/eğitim aynı havuzdan; model bitince "çıkar / beklet" kararı; hedef: +1 ya da atla
let sd=1;const R=()=>{sd=(sd*48271)%2147483647;return sd/2147483647};const U=(a,b)=>a+R()*(b-a);
const P=Object.assign({W0:70,wg:2.4,rev:11,rg:1.9,q:[1,.4,.0,0],tek:1.7,need:7,ng:1.8,up:.5,upd:.8,fix:3.5,fg:1.8,int:[24,48],yet:[8,18],kasa:70,C:8,bagla:12},JSON.parse(process.env.P||'{}'));
const S0=()=>({w:0,cash:P.kasa,C:P.C,m:1,f:1,l:0,next:U(...P.int),tek:0,t:0,p:0,x:.5,dead:0});
const work=t=>P.W0*P.wg**(t-2),need=s=>P.need*P.ng**(s.m-1),birim=s=>P.up*P.upd**(s.f-1);
const q=s=>{const g=s.f-s.m;return g<0?1:s.tek>s.w?P.tek:(P.q[g]??0)};
const rev=s=>P.rev*P.rg**(s.f-1)*q(s)*Math.min(1,s.C*(1-(s.t?s.x:0))/need(s));
const cost=s=>P.fix*P.fg**(s.f-1)+s.C*birim(s);
function hafta(s){s.cash+=rev(s)-cost(s);if(s.t){s.p+=s.C*s.x;if(s.p>=work(s.t)){s.m=Math.max(s.m,s.t);s.t=0;s.p=0;if(s.m>s.f){s.f=s.m;s.l=s.w;s.tek=s.w+U(...P.yet);s.next=s.w+U(...P.int)}}}
 s.w++;if(s.w>=s.next){s.f++;s.l=s.w;s.next=s.w+U(...P.int)}if(s.cash<0)s.dead=s.w}
const deger=s=>s.dead?0:Math.max(0,s.cash/(P.rev*P.rg**(s.f-1))+4*Math.max(0,2-(s.f-s.m)));
// karar: her 4 haftada x ve ⚙️ boyu; hedef eğitim başlarken seçilir ve bağlar
const XS=[.15,.5,.85],CS=[.8,1,1.3],TS=['bir','atla'];
const uygula=(s,k)=>{s.x=k.x;s.C=Math.max(4,s.C*k.c);if(!s.t){s.t=Math.max(s.m+1,k.t==='atla'?s.f+2:Math.min(s.f+1,Math.max(s.m+1,s.f)));s.p=0;s.tt=k.t}};
const kural=(x,t)=>s=>({x,t,c:s.C<need(s)*1.5&&s.cash>cost(s)*8?1.3:s.cash<cost(s)*4&&s.C>need(s)?.8:1});
const oran=t=>s=>{const g=s.f-s.m;return Object.assign(kural(0,t)(s),{x:g>=1?.85:s.cash<cost(s)*4?.15:.5})};
function koş(s,pol,W){while(s.w<W&&!s.dead){if(s.w%4===0)uygula(s,pol(s));hafta(s)}return s}
const HOR=60,NR=+(process.env.NR||24);
function dusun(s,log){let best=null,bv=-1,all=[];const save=sd;const opts=[];for(const x of XS)for(const c of CS)for(const t of (s.t?['']:TS))opts.push({x,c,t});
 for(const k of opts){let v=0;for(let i=0;i<NR;i++){sd=save+i*9973+1;const z={...s};const lo=Math.max(z.w,z.l+P.int[0]);z.next=U(lo+.5,Math.max(lo+1.5,z.l+P.int[1]));uygula(z,k);for(let j=0;j<4&&!z.dead;j++)hafta(z);koş(z,oran('bir'),s.w+HOR);v+=deger(z)}all.push([v/NR,k]);if(v>bv){bv=v;best=k}}
 sd=save;log&&log.push({s:{...s},all,best});return best}
module.exports={P,koş,dusun,oran,kural,S0,deger,cost,rev,need,seed:v=>{sd=v;R()},hafta,uygula,R};
if(require.main===module){const N=+(process.env.N||300),W=208;const rap=(ad,f,n)=>{let d=0,v=0,ne=0;for(let i=0;i<n;i++){sd=1000+i*7717;R();const s=koş(S0(),f,W);d+=!!s.dead;v+=deger(s);ne+=s.m}console.log(ad.padEnd(26),'ölüm %'+String(Math.round(d/n*100)).padStart(3),' değer',(v/n).toFixed(1).padStart(5),' nesil',(ne/n).toFixed(1))};
 for(const t of TS)for(const x of XS.concat([.3,.7]).sort())rap(`sabit %${x*100} ${t}`,kural(x,t),N);
 for(const t of TS)rap('duruma bakan '+t,oran(t),N);
 const log=[];const n=+(process.env.ND||24);rap('düşünen',s=>dusun(s,log),n);
 const say=k=>{const c={};for(const l of log)if(l.best[k]!=='')c[l.best[k]]=(c[l.best[k]]||0)+1;return JSON.stringify(c)};console.log('düşünenin seçimleri: x',say('x'),'⚙️',say('c'),'hedef',say('t'))}
