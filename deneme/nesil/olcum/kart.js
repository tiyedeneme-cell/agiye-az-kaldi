/* node kart.js <parça 0-3> : her kart tek başına, ilk yayında zorla verilir; duruma bakan oyuncunun AGI oranı */
const {N,oz}=require('./bot.js');const {kos}=require('./arama.js');
const P={xg:.45,xt:.27,xh:.75,xb:.5,yg:1.1,yt:.8,yb:1.3,Wa:8,Wd:24,fk:4,k:5,kt:4};const T=[...Array(+process.argv[3]||300)].map((_,i)=>70001+i*7717);
const y0=N.teklif;let zor=null;N.teklif=s=>{if(!s.yol.length)return [zor,zor,zor];const L=y0(s);return L};
const K=[null,...Object.keys(N.YOL)].filter((_,i)=>i%4===+process.argv[2]);
for(const k of K){zor=k;if(k===null){N.teklif=y0;oz('rastgele kart',T.map(t=>kos(P,t)));N.teklif=s=>s.yol.length?y0(s):[zor,zor,zor]}else oz(k,T.map(t=>kos(P,t)))}
