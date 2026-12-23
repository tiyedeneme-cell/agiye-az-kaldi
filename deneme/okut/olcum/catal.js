/* Aynı anı kopyalar, her seçeneği ayrı ayrı oynatır: doğru cevap duruma göre değişiyor mu? */
const {temel,B,M}=require('./bot.js'),{oynaDevam}=require('./bot.js');
const T={},Y={bekle:0,cik:0,ayni:0};let n=0,fark=0,enk=0;const N=+process.argv[2]||60;
const deger=s=>s.bitti==='iflas'?0:s.kul+25*Math.max(0,s.kasa)**.75;
const kop=(s,i)=>{const c=structuredClone(s);c.rs=s.rs+i*7919|0;return c};
const son=(s,ilk,h)=>{let t=0;for(let i=0;i<6;i++){const c=kop(s,i);ilk(c);const w=c.w+h;oynaDevam(c,temel,w);t+=deger(c)}return t/6};
const durum=s=>s.firt.some(f=>f.d===1)?'fırtına geliyor':s.ilgi>0?'herkes bakıyor':s.kasa<4?'kasa az':'sakin';
for(let g=0;g<N;g++){const s=M.yeniOyun(g*13+5);s.tit={};
 while(!s.bitti){if(s.taslak.su||s.dava||!s.canli||s.w>62){oynaDevam(s,temel,s.w+.25);continue}
  const t=s.taslak;
  if(t.yeni===0){const L=s.acik.filter(k=>M.kazanc(s,k)>.12&&!(M.OKU[k].para>s.kasa));const v=L.map(k=>[k,son(s,c=>{c.kilit=k;M.okut(c,k)},16)]).sort((a,b)=>b[1]-a[1]);const d=durum(s);T[d]=T[d]||{};T[d][v[0][0]]=(T[d][v[0][0]]||0)+1;n++;const o=v.reduce((a,b)=>a+b[1],0)/v.length;fark+=v[0][1]/Math.max(1,v[v.length-1][1]);enk+=v[0][1]/Math.max(1,o)}
  else if(t.yeni>=2){const L=s.acik.filter(k=>M.kazanc(s,k)>.12&&!(M.OKU[k].para>s.kasa));if(L.length){const a=son(s,c=>M.yayinla(c),16),b=Math.max(...L.map(k=>son(s,c=>M.okut(c,k),16)));Y[b>a*1.08?'bekle':a>b*1.08?'cik':'ayni']++}}
  if(t.yeni&&temel.cik(s))M.yayinla(s);else oynaDevam(s,temel,s.w+.25)}}
console.log('ilk okuma, en iyi seçenek kaç kez hangisi çıktı:');for(const d in T){const p=Object.values(T[d]).reduce((a,b)=>a+b,0);console.log(' ',d.padEnd(16),Object.entries(T[d]).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' %'+Math.round(v/p*100)).join(' · '),'n',p)}
console.log('en iyi / ortalama',(enk/n).toFixed(2),'en iyi / en kötü',(fark/n).toFixed(2));console.log('yayınla mı, bir tane daha mı:',Y);
