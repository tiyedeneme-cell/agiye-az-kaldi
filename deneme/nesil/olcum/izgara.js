/* A='{}' node izgara.js [n] : eğitim payı × yayın eşiği ızgarası; hücre: AGI% / iflas% */
const {N,kos,pol,akil,oz}=require('./bot.js');const n=+process.argv[2]||80,T=[...Array(n)].map((_,i)=>1000+i*7717),Y=[.7,1,1.4,1.8,2.3];
console.log(process.env.A||'temel');console.log('         '+Y.map(y=>('çıkar '+y).padStart(12)).join(''));
for(const x of [.2,.3,.4,.5,.6])console.log(('%'+Math.round(x*100)).padEnd(9)+Y.map(y=>{const L=T.map(t=>kos(pol(x,y),t)),p=f=>Math.round(L.filter(f).length/n*100);return (p(s=>s.son==='agi')+'/'+p(s=>s.son==='iflas')).padStart(12)}).join(''));
oz('duruma bakan',T.map(t=>kos(akil,t)));
