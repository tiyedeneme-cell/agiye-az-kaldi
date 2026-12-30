/* node bot.js [oyun] : sabit oynayan, basit kurallı ve düşünen botlar. A='{"W0":30}' ayarı ezer */
const N=require('../motor.js');Object.assign(N.A,JSON.parse(process.env.A||'{}'));
const {hafta}=N;
/* eğitimdeki güç payını x'e yaklaştır; hafta başına en çok bir makine çevirir */
function pay(s,x){const T=s.mk.reduce((a,m)=>a+N.guc(s,m),0),t=s.mk.reduce((a,m)=>a+(m.is==='t'?N.guc(s,m):0),0),h=x*T;let b=null,d=Math.abs(t-h);for(const m of s.mk){const g=N.guc(s,m),y=Math.abs((m.is==='t'?t-g:t+g)-h);if(y<d-1e-9){d=y;b=m}}if(b)N.cevir(s,b)}
/* herkes aynı alışverişi yapar: y hafta gider kasada kalsın */
function alis(s,y){const c=N.giderT(s);const n=N.YER[s.yer+1];if(n&&N.dolu(s)&&N.zayif(s)<0&&s.kasa>n.p+c*(y+4)&&N.gelir(s)>c+n.kira-N.YER[s.yer].kira)N.tasin(s);if(N.alinir(s)&&s.kasa>N.mFiyat(s)+c*y)N.al(s,'t')}
const yolS=(s,f)=>{const L=N.teklif(s);s.yol.push(f?f(L,s):L[Math.floor(N.R()*3)])};
/* y: yayın eşiği (oran) */
const pol=(x,y,yb,yf)=>({x:typeof x==='function'?x:()=>x,y:typeof y==='function'?y:()=>y,yb,yf});
function adim(s,P){if(N.cikar(s)&&N.oran(s)>=P.y(s)){N.yayinla(s);if(s.son)return;yolS(s,P.yf)}
 alis(s,P.yb??8);pay(s,P.x(s));const O=hafta(s);for(const e of O)if(e.e==='dip')(N.yatirim(s)||N.sat(s))}
const deger=s=>s.son==='agi'?14+s.kasa/N.giderT(s)/60:s.son==='iflas'?s.f*.6:s.son==='gec'?7+Math.max(0,2-(s.f-s.m)-1)+Math.min(2,s.kasa/N.giderT(s)/40):0;
function kos(P,t,W=420){N.tohum(t);const s=N.yeni();while(!s.son&&s.w<W)adim(s,P);return s}
/* duruma bakan basit kural */
const akil=pol(s=>N.fark(s)>=1?.75:s.kasa<N.giderT(s)*5?.25:N.hedefK(s)<N.kap(s)*.9?.6:.4,s=>N.fark(s)>=1?.75:1.4);
/* düşünen: 3 haftada bir seçenekleri 20 kez ileri sarıp ortalamasına bakar; rakibin tarihini bilmez */
function ilerle(s,n){const z=JSON.parse(JSON.stringify(s));return z}
function dusunen(t,NR=14,log,H=70){N.tohum(t);const s=N.yeni();let x=.4;const ev=z=>{ /* ara değer */ if(z.son)return z.son==='agi'?30:z.son==='iflas'?0:12+4*(z.m>=z.f-1);return z.m*1.6-(z.f-z.m)*1.6+z.ilk*.5+Math.min(4,N.gelir(z)/N.giderT(z))*1.5+Math.min(6,Math.max(-1,z.kasa/N.giderT(z)/12))+z.mk.reduce((a,m)=>a+N.guc(z,m),0)/Math.pow(1.9,z.f-1)*.5+z.hisse*5};
 while(!s.son&&s.w<420){if(s.w%3===0||N.cikar(s)){const ops=[];for(const q of [.1,.35,.6,.85])for(const yy of N.cikar(s)?[0,1]:[0])for(const a of [0,1])ops.push({q,yy,a});let bv=-1e9,bo;const sv=N.rast();
   for(const o of ops){let v=0;for(let i=0;i<NR;i++){N.tohumla(sv+i*7919+1);N.R();const z=JSON.parse(JSON.stringify(s));
     {const lo=z.w+1,son=(z.gec.length?Math.max(...[0].concat(z.nz||0)):0);z.sira.w=Math.max(lo,Math.round((z.nz||0)+N.U(Math.max(N.A.ara[0],z.w-(z.nz||0)+1),Math.max(N.A.ara[1],z.w-(z.nz||0)+4))))}
     const P=pol(w=>w.w<s.w+3?o.q:akil.x(w),w=>w.w<s.w+3?99:akil.y(w),o.a?3:14);if(o.yy){N.yayinla(z);if(!z.son)yolS(z)}let n=0;while(!z.son&&n++<H)adim(z,P);v+=ev(z)}
    if(v>bv){bv=v;bo=o}}
   N.tohumla(sv);if(log)log.push({x:bo.q,yy:bo.yy,ck:N.cikar(s),f:N.fark(s),tek:s.tek,r:N.oran(s),kw:s.kasa/N.giderT(s)});x=bo.q;s._a=bo.a;if(bo.yy){N.yayinla(s);if(s.son)break;s.nz=s.w;yolS(s)}}
  alis(s,s._a?3:14);pay(s,x);const f0=s.f,O=hafta(s);if(s.f>f0)s.nz=s.w;for(const e of O)if(e.e==='dip')(N.yatirim(s)||N.sat(s))}
 return s}
module.exports={N,kos,pol,akil,deger,dusunen,adim,yolS,alis,pay};
const oz=(ad,L)=>{const n=L.length,o=f=>L.reduce((a,s)=>a+f(s),0)/n;console.log(ad.padEnd(30),'AGI %'+String(Math.round(o(s=>s.son==='agi')*100)).padStart(3),'geç %'+String(Math.round(o(s=>s.son==='gec')*100)).padStart(3),'iflas %'+String(Math.round(o(s=>s.son==='iflas')*100)).padStart(3),'hafta',o(s=>s.w).toFixed(0).padStart(4),'nesil',o(s=>s.m).toFixed(1),'ilk',o(s=>s.ilk).toFixed(1),'yatırım',o(s=>s.yat).toFixed(1),'yer',o(s=>s.yer).toFixed(1),'makine',o(s=>s.mk.length).toFixed(0),'kasa/gider',(L.map(s=>s.kasa/N.giderT(s)).sort((a,b)=>a-b)[n>>1]).toFixed(0),'puan',(o(s=>s.gec.reduce((a,g)=>a+g.q,0)/Math.max(1,s.gec.length))).toFixed(1))};
module.exports.oz=oz;
if(require.main===module){const n=+process.argv[2]||200,D=+(process.argv[3]??12);const T=[...Array(n)].map((_,i)=>1000+i*7717);
 for(const x of [.2,.35,.5,.65,.8])for(const y of [.7,1.2,1.8])oz(`eğitim %${x*100} çıkar ${y}`,T.map(t=>kos(pol(x,y),t)));
 oz('duruma bakan',T.map(t=>kos(akil,t)));
 if(D){const log=[];const t0=Date.now();oz('düşünen',T.slice(0,D).map(t=>dusunen(t,14,log)));const c={};for(const l of log){const q=(l.f>=1?'geride':l.tek?'tek':'başa baş');c[q]=c[q]||{};c[q][l.x]=(c[q][l.x]||0)+1}console.log(JSON.stringify(c),(Date.now()-t0)/1000+' sn')}}
