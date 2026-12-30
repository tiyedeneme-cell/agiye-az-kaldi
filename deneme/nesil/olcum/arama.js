/* Düşünmenin değeri: en iyi sabit oyuncu ile en iyi duruma bakan oyuncu. İkisi de aynı sayıda denemeyle aranır, ayrı oyunlarda ölçülür.
   A='{}' node arama.js [saniye] */
const {N,alis,pay,yolS,oz}=require('./bot.js');const SN=+process.argv[2]||22;
function kos(P,t){N.tohum(t);const s=N.yeni();let nz=0,duy=-99;while(!s.son&&s.w<420){
  const g=N.fark(s)>=1,teh=!P.sabit&&(s.w-nz>P.Wd||s.w-duy<11),fak=!P.sabit&&s.kasa<N.giderT(s)*P.fk;
  const y=P.sabit?P.y:g?P.yg:teh?P.yt:P.yb;if(N.cikar(s)&&N.oran(s)>=y){const o=N.yayinla(s);if(o.ilk){nz=s.w;duy=-99}if(s.son)break;yolS(s)}
  alis(s,P.sabit?P.k:g?P.k:s.w-s.mw<P.Wa?P.kt:P.k);pay(s,P.sabit?P.x:fak?.1:g?P.xg:s.w-s.mw<P.Wa?P.xt:teh?P.xh:P.xb);const f=s.f;for(const e of N.hafta(s)){if(e.e==='dip')(N.yatirim(s)||N.sat(s));if(e.e==='soz'&&e.kim!=='elron')duy=s.w}if(s.f>f){nz=s.w;duy=-99}}
 return s}
const u=(a,b)=>a+Math.random()*(b-a);
const sab=()=>({sabit:1,x:u(.15,.65),y:u(.6,2.2),k:u(2,14)}),dur=()=>({xg:u(.1,.9),xt:u(.05,.8),xh:u(.1,.95),xb:u(.1,.8),yg:u(.6,2),yt:u(.6,2),yb:u(.8,2.6),Wa:u(2,22),Wd:u(12,40),fk:u(0,8),k:u(2,14),kt:u(2,14)});
const oyna=(P)=>{const q={...P};for(const i in q)if(i!=='sabit'&&Math.random()<.5)q[i]*=u(.8,1.25);return q};
const v=s=>s.son==='agi'?1:s.son==='iflas'?-.4:0;const T=(a,n)=>[...Array(n)].map((_,i)=>a+i*7717);
function ara(yap){const t0=Date.now();let best=null,bv=-9,E=T(1000,40);while(Date.now()-t0<SN*500){const P=best&&Math.random()<.6?oyna(best):yap();let q=0;for(let i=0;i<40;i++){q+=v(kos(P,E[i]));if(i===11&&q/12<bv-.35)break;if(i===39){q/=40;if(q>bv){bv=q;best=P}}}}return best}
module.exports={kos,ara,sab,dur};
if(require.main===module){console.log(process.env.A||'temel');const X=T(900001,300);for(const [ad,y] of [['en iyi sabit',sab],['en iyi duruma bakan',dur]]){const P=ara(y);oz(ad,X.map(t=>kos(P,t)));console.log('   ',Object.entries(P).map(([a,b])=>a+' '+(+b).toFixed(2)).join('  '))}
 oz('beyinsiz (rastgele sabit)',X.map(t=>kos(sab(),t)))}
