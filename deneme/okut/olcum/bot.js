/* Botlar yalnız ekranda görüneni kullanır: son kazançlar, bilinen çiftler, titreme, izler, kasa. */
const M=require('../motor.js'),N=+process.argv[2]||300;
const bos=t=>Math.max(0,t.kafa-t.q);
const tah=(s,k)=>{const t=s.taslak,O=M.OKU[k];let g=k==='rakip'?M.kazanc(s,k):O.q*bos(t)*Math.pow(O.doy,t.oku[k]||0);
 const kom=komboBul([...t.sira,k]);if(kom&&s.bilinen[kom]&&!s.kor){const K=KOMBO[kom],h=s.hdf;if(!t.olan[kom])g+=K.q*Math.max(0,bos(t)-g);g+=.1*t.kafa*fayda(K,h)*M.bikma(s,kom)-.09*t.kafa*(1-M.bikma(s,kom))-(K.kotu?.1*t.kafa:0)}
 else if(!kom&&t.huy&&!s.kor)g-=0;
 else if(s.ip&&KOMBO[s.ip.k]&&!s.kor&&!t.su){const r=[...KOMBO[s.ip.k].a];for(const o of s.ip.var_)r.splice(r.indexOf(o),1);if(r[0]===k)g+=.12*bos(t)}
 return g};
/* komboyu duruma göre tart: büyüme mi lazım, para mı, elde tutmak mı */
const fayda=(K,h)=>{const e=K.et,a=(e.buyu||1)-1,p=(e.ucret||1)-1,y=1-(e.kayip||1),k=-((K.iz&&K.iz.kaba)||0)*.05;return (h==='forum'?1.6:.7)*a+(h==='kitap'?2:.9)*p+(h==='dizi'?1.8:.6)*y+k};
const olur=(s,k)=>M.kazanc(s,k)>=.12&&!(M.OKU[k].para&&s.kasa<M.OKU[k].para+.6);
/* duruma göre kişilik: fırtına yaklaşırken ya da geride kalmışken vefalı, para sıkışınca hoca, ilgi varken laf sokan */
const hedef=s=>{const n=M.gelir(s).net;if(!s.canli)return 'forum';if(s.kasa<3||n<.1&&s.kasa<8)return 'kitap';if(s.firt.some(f=>f.d===1))return 'dizi';if(s.ilgi>0)return 'forum';return s.kul<260+s.w*3?'forum':'kitap'};
const deger=(s,k,h)=>{const O=M.OKU[k],t=s.taslak,b=.03*t.kafa,p=M.kisilik(t);
 return(tah(s,k)*(k===h?1.7:p===h&&t.yeni?.8:.9)-(O.iz==='kaba'?b*(1+t.iz.kaba*.4):O.iz==='dava'?b*1.2:O.iz==='kopya'?b*2.5:0)+(k==='elle'&&t.iz.kaba>=4?b*4:0))/O.hf};
const kur=H=>({
 sec(s){const h=H?H(s):null;s.hdf=h;let b=null,v=-9;for(const k of s.acik)if(olur(s,k)){const x=deger(s,k,h);if(x>v){v=x;b=k}}return b},
 cik(s){const t=s.taslak,C=s.canli,h=H?H(s):null;if(!C)return t.yeni>=2;const m=t.q-C.q,k=this.sec(s),e=k?deger(s,k,h)/t.kafa:0,uy=!h||M.kisilik(t)===h;if(m<.05*t.kafa)return e<.004;return e<((C.eski?.05:.03)+(uy?.012:0))*KES.k||s.kasa<1},
 ode(s){return s.kasa>s.dava.ceza*1.6}});
const KES={k:.75};
const temel=kur(hedef),L4=['viki','forum','kitap','dizi'];
const B={'duruma göre':{},'kişiliğe bakmaz':kur(null),'hep forum':kur(()=>'forum'),'hep dizi':kur(()=>'dizi'),'hep kitap':kur(()=>'kitap'),'hep viki':kur(()=>'viki'),
 'kombo bilmez':{sec:s=>{s.kor=1;const r=temel.sec(s);s.kor=0;return r}},
 'dördü sırayla':{sec:s=>{const L=L4.filter(k=>s.acik.includes(k));return L[s.taslak.yeni%L.length]},cik:s=>s.taslak.yeni>=(s.canli?4:2)},
 '2 okuyunca çıkar':{cik:s=>s.taslak.yeni>=2},'4 okuyunca çıkar':{cik:s=>s.taslak.yeni>=(s.canli?4:2)},
 'hep öder':{ode:s=>s.kasa>s.dava.ceza},'hep siler':{ode:()=>false},
 'rakipsiz':{sec:s=>{const a=s.acik;s.acik=a.filter(k=>k!=='rakip');const r=temel.sec(s);s.acik=a;return r}},
 'rastgele':{sec:s=>s.acik[Math.floor(Math.random()*s.acik.length)],cik:s=>s.taslak.yeni>0&&Math.random()<.28,ode:s=>s.kasa>s.dava.ceza&&Math.random()<.5}};
function oynaDevam(s,b,son){let g=0;while(!s.bitti&&s.w<son&&g++<9000){
 if(s.dava){M.davaBitir(s,b.ode(s))||M.davaBitir(s,false);continue}
 if(!s.taslak.su){if(s.taslak.yeni&&b.cik(s)){M.yayinla(s);continue}const k=b.sec(s);if(!k&&s.taslak.yeni){M.yayinla(s);continue}if(k)M.okut(s,k)}
 M.adim(s);for(const o of s.olay)if(o.tur==='okudu'){if(s.say)s.say[o.k]=(s.say[o.k]||0)+1;s.ip=o.ip}s.olay=[];s.en=Math.max(s.en||0,s.kul)}}
function oyna(seed,b,bil){const s=M.yeniOyun(seed);if(bil)for(const k of KIDS)s.bilinen[k]=1;s.tit={};s.say={};oynaDevam(s,Object.assign({},temel,b),999);return{s,en:s.en,oku:s.say,bul:Object.keys(s.bilinen).length}}
module.exports={KES,oyna,oynaDevam,temel,B,M};
const BIL=process.argv[3]==='bilen';if(require.main===module)for(const n in B){let a=0,k=[],e=0,y=0,rz=0,dv=0,c=0,ok={};for(let i=0;i<N;i++){const {s,en,oku}=oyna(i*7+1,B[n],BIL);if(s.bitti==='ayakta')a++;k.push(s.kul);e+=en;c+=s.kasa;for(const o of s.gun){if(o.tur==='yayin')y++;if(o.tur==='rezalet')rz++;if(o.tur==='dava')dv++}for(const q in oku)ok[q]=(ok[q]||0)+oku[q]}
 k.sort((a,b)=>a-b);console.log(n.padEnd(18),'ayakta %'+String(Math.round(a/N*100)).padStart(3),'| 👥',String(Math.round(k.reduce((a,b)=>a+b,0)/N)).padStart(5),'ort',String(Math.round(k[N>>1])).padStart(5),'| kasa',(c/N).toFixed(0).padStart(4),'| yayın',(y/N).toFixed(1),'rez',(rz/N).toFixed(1),'dava',(dv/N).toFixed(1),n==='duruma göre'?Object.entries(ok).map(([a,b])=>a+(b/N).toFixed(1)).join(' '):'')}
