const n=require('./nesil-modeli.js');const W=208;const say=(f,N,off)=>{let d=0,v=0;for(let i=0;i<N;i++){n.seed(off+i*6121);const s=n.koş(n.S0(),f,W);d+=!!s.dead;v+=n.deger(s)}return [Math.round(d/N*100),v/N]};
let b=[0,-1,0];for(let x=.2;x<=.75;x+=.05){const r=say(n.kural(x,'bir'),400,500001);if(r[1]>b[1])b=[x,r[1],r[0]]}
let bo=[0,-1,0];for(const y of [.15,.3,.5])for(const g of [2,4,8,12]){const f=s=>Object.assign(n.kural(0,'bir')(s),{x:s.f-s.m>=1?.85:s.cash<n.cost(s)*g?.15:y});const r=say(f,400,500001);if(r[1]>bo[1])bo=[`${y}/${g}`,r[1],r[0]]}
const log=[];const t=say(s=>n.dusun(s,log),40,500001);
const g={};for(const l of log){const k=(l.s.f-l.s.m>=1?'geride':l.s.tek>l.s.w?'tek başına önde':'başa baş')+' / '+(l.s.cash<n.cost(l.s)*8?'para az':'para çok');const o=g[k]=g[k]||{n:0};o.n++;o[l.best.x]=(o[l.best.x]||0)+1}
console.log(process.env.P||'temel','\n en iyi sabit %'+Math.round(b[0]*100),'değer',b[1].toFixed(1),'ölüm',b[2],'| en iyi basit kural',bo[0],bo[1].toFixed(1),'ölüm',bo[2],'| düşünen',t[1].toFixed(1),'ölüm',t[0]);
if(!process.env.P)for(const k in g)console.log('  ',k.padEnd(28),['0.15','0.5','0.85'].map(x=>`%${x*100}: ${Math.round((g[k][x]||0)/g[k].n*100)}`).join('  '),'n',g[k].n);
