/* "Bir tane daha okutsam mı": şimdi yayınla / bir tane daha okut sonra yayınla. Sonuç 16 hafta sonra, 8 gelecek ortalaması. */
const {temel,oynaDevam,M}=require('./bot.js'),bas=+process.argv[2]||0,N=+process.argv[3]||4;
const deger=s=>s.bitti==='iflas'?0:s.kul+25*Math.max(0,s.kasa)**.75,kop=(s,i)=>{const c=structuredClone(s);c.rs=s.rs+i*7919|0;return c};
const O={};const ek=(n,a,b)=>{const o=O[n]=O[n]||{n:0,iyi:0,ayni:0,kotu:0,top:0,cok:0,qd:0};o.n++;const r=b/a-1;o.top+=r;r>.08?o.iyi++:r<-.08?o.kotu++:o.ayni++;if(r<-.25)o.cok++};
for(let g=bas;g<bas+N;g++){const s=M.yeniOyun(g*13+5);s.tit={};let el=0;while(!s.bitti&&s.w<62){const t=s.taslak;
 if(!t.su&&!s.dava&&s.canli&&t.yeni>=2&&t.yeni<=6){const L=s.acik.filter(k=>M.kazanc(s,k)>.12&&!(M.OKU[k].para>s.kasa));
  if(L.length){const W=s.w+16,son=f=>{let v=0;for(let i=0;i<8;i++){const c=kop(s,i);f(c);oynaDevam(c,temel,W);v+=deger(c)/8}return v};
   const a=son(c=>M.yayinla(c)),V=L.map(k=>son(c=>{M.okut(c,k);let j=0;while(c.taslak.su&&!c.bitti&&j++<60){if(c.dava)M.davaBitir(c,temel.ode(c))||M.davaBitir(c,false);M.adim(c)}if(!c.bitti&&!c.dava)M.yayinla(c)}));
   if(a>0){ek(t.yeni+' okumadan sonra, en iyi kart',a,Math.max(...V));for(const v of V)ek(t.yeni+' okumadan sonra, rastgele kart',a,v)}}}
 /* 2'den 6'ya kadar tart, sonra yayınla */
 if(!t.su&&!s.dava&&t.yeni>=(s.canli?5:2)){M.yayinla(s);continue}oynaDevam(s,Object.assign({},temel,{cik:()=>false}),s.w+.25)}}
console.log(JSON.stringify(O));
