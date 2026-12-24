const {bot,oyna,M}=require('./bot.js');
// Dalgın insan: birkaç haftada bir bakar, bazen makineyi/kişiyi yanlış yerde unutur, yayında acele eder ya da geç kalır.
const insan=(ara,hata)=>{return s=>{s._n=(s._n??0)+1;const R=s._r||(s._r=(()=>{let k=s.seed*7+3;return()=>{k=(k*48271)%2147483647;return k/2147483647}})());if(s._n<(s._s||0))return;s._s=s._n+Math.round(4*ara*(.4+1.2*R()));
 if(s.canli===null&&s.taslak.has<3)return;
 const y=R()<hata,no=s.surum;if(!y)bot(R()<.4?{firt:false,titrek:false,fark:.3,yedek:1}:{yedek:2})(s);else{s.mak.forEach(m=>{if(R()<.3)m.y=R()<.5?'egit':'hiz'});if(R()<.3)M.makineAl(s);if(R()<.2)s.kisi.forEach(p=>p.y=R()<.5?'temiz':'is')}}};
for(const [ad,a,h] of [['dikkatli',.5,.05],['orta',2,.2],['dalgın',4,.35],['çok dalgın',6,.5]]){const R=[];for(let i=1;i<=300;i++)R.push(oyna(i,insan(a,h)));const med=f=>R.map(f).sort((x,y)=>x-y)[150];const c=e=>(R.reduce((q,s)=>q+s.gun.filter(x=>x.tur===e).length,0)/300).toFixed(1);const B=R.filter(s=>s.bitti==='iflas').map(s=>s.w).sort((a,b)=>a-b);
console.log(ad.padEnd(11),'ayakta %'+Math.round(R.filter(s=>s.bitti==='ayakta').length/3),'👥',Math.round(med(s=>s.kul)),'⚙️',med(s=>s.mak.length),'💰',med(s=>s.kasa).toFixed(0),'yayın',c('yayin'),'patladı',c('patladi'),'dip',c('dip'),'| batış haftaları',B.filter((_,i)=>i%Math.ceil(B.length/8||1)===0).map(x=>x.toFixed(0)).join(' '))}
