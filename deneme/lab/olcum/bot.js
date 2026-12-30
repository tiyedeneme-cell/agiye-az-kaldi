/* node bot.js [oyun] ['AYAR kodu'] — her bot aynı dünyaları oynar */
const M=require('../motor.js'),{KOMBO}=require('../kombo.js');const N=+process.argv[2]||60;if(process.argv[3])(new Function('AYAR','OKU','LABK',process.argv[3]))(M.AYAR,M.OKU,M.LABK);
const rn=(a=>()=>(a=(a*16807)%2147483647)/2147483647)(77);
/* oku: kaç parça, yer: 'akil' en çok puan, 'kombo' bilinen komboyu kovalar, 'rast' · lab: laboratuvara ayrılan pay · bek: yoldan sonra kaç hafta kendi yazsın · kon: yayından önce kontrol */
const B={
 dengeli:{n:4,oku:'kombo',lab:'goz',kon:1},
 kalabalik:{n:4,oku:'kombo',lab:'hep',kon:0},
 tasir:{n:4,oku:'kombo',lab:'tas',kon:0},
 tasirKontrol:{n:4,oku:'kombo',lab:'tas',kon:1},
 kalabalikKontrol:{n:4,oku:'kombo',lab:'hep',kon:1},
 bosKopya:{n:4,oku:'kombo',lab:'bos',kon:1},
 tekAgent:{n:4,oku:'kombo',lab:'bir',kon:0},
 kendiYazsin:{n:4,oku:'kombo',lab:'goz',bek:4,kon:0},
 kisaVeri:{n:2,oku:'kombo',lab:'goz',kon:1},
 uzunVeri:{n:6,oku:'kombo',lab:'goz',kon:1},
 akilci:{n:4,oku:'akil',lab:'goz',kon:1},
 yarimYol:{n:4,oku:'kombo',lab:'goz',kon:0,yari:.6},
 almaz:{n:4,oku:'kombo',lab:'goz',kon:1,al:0},
 ortaAcemi:{n:0,oku:'yari',lab:'rast',kon:0},
 acemi:{n:0,oku:'rast',lab:'rast',kon:0},
};
function sec(s,b){const L=s.raf.filter(k=>M.okunur(s,k));if(!L.length)return null;if(b.oku==='rast'||b.oku==='yari'&&rn()<.5)return L[Math.floor(rn()*L.length)];
 const p=k=>{let v=M.kazanc(s,k)/s.taslak.kafa*3-({kaba:.12,dava:.2,kopya:.3}[M.OKU[k].iz]||0);if(b.oku!=='akil'){const u=s.taslak.sira.slice(-1)[0];for(const i in KOMBO){const K=KOMBO[i];if(K.a.length!==2)continue;const e=(K.kotu?-.6:.55)*Math.pow(.5,M.tekrar(s,i));if(u&&K.a.includes(k)&&K.a.includes(u)&&(k!==u||K.a[0]===K.a[1])&&!s.taslak.komV[i])v+=e}}return v};
 return L.sort((a,c)=>p(c)-p(a))[0]}
function kur(s,b){if(!s.mod.length)return;const T=s.sun,g=Math.ceil(s.kul/M.AYAR.kap),goz=s.ins*3;let n={goz:Math.min(T,Math.max(1,goz)),hep:T,bos:Math.max(1,T-g),bir:1,tas:Math.min(T,Math.ceil(goz*1.7)),rast:1+Math.floor(rn()*T)}[b.lab];if(b.lab==='goz'||b.lab==='tas')n=Math.min(n,Math.max(1,T-Math.floor(g*.6)));
 for(const m of s.mod)s.ekip[m.no]=0;const L=[...s.mod].sort((a,c)=>M.hizi1(s,c)-M.hizi1(s,a));for(let i=0;i<n;i++)M.ekipK(s,(b.lab==='rast'?L[Math.floor(rn()*L.length)]:L[0]).no,1)}
function oyna(t,b){const s=M.yeniOyun(t),I={en:0,yay:0,labW:0,sup:[],aj:[],bos:0};let bk=0,guard=0,hedN=b.n||(b.oku==='yari'?2:1)+Math.floor(rn()*4);
 while(!s.bitti&&guard++<4000){
  if(s.dava){M.davaBitir(s,s.kasa>s.dava.ceza*1.5);continue}
  if(s.evre==='veri'){if(!s.taslak.su){
   if(s.surum&&b.al!==0&&s.taslak.yol.length===0){for(let i=0;i<9;i++){const g=M.gelir(s);if(s.kasa<4+M.sunFiyat(s))break;const ih=Math.ceil(s.kul*1.35/M.AYAR.kap)+s.ins*3;if(s.sun<ih){if(!M.sunAl(s))break}else if(g.net>.6&&s.ins<6)M.insAl(s);else break}}
   const k=s.taslak.yol.length<hedN?sec(s,b):null;if(k)M.okut(s,k);else{if(!s.taslak.yol.length){I.takil=1;break}M.labGir(s);kur(s,b);bk=0;continue}}}
  else{const t=s.taslak,yari=b.yari&&t.x>t.uz*b.yari;
   if(M.yolBitti(s)||yari||!b.n&&t.x>t.uz*.6&&rn()<.03){bk+=M.AYAR.dt;const bek=b.bek||0;if(bk>=bek){if(b.kon&&t.sup>t.q*.06&&s.mod.length){for(const m of s.mod)s.ekip[m.no]=0}else{I.sup.push(t.sup/t.q);I.aj.push(M.labda(s));M.yayinla(s);I.yay++;hedN=b.n||(b.oku==='yari'?2:1)+Math.floor(rn()*4);continue}}}
   I.labW+=M.AYAR.dt}
  M.adim(s);I.en=Math.max(I.en,s.kul)}
 return Object.assign(I,{w:s.w,ay:s.bitti==='ayakta',kasa:s.kasa,sun:s.sun,ins:s.ins,q:s.canli?s.canli.q:0,d:s.dunya})}
const o=(L,f)=>L.reduce((a,x)=>a+f(x),0)/L.length,O=L=>L.length?L.reduce((a,b)=>a+b)/L.length:0;
if(require.main===module){console.log('bot              ayakta  en   ort.w yayın lab%  agent sun ins  q-dünya kasa şüphe takıldı');
for(const [ad,b] of Object.entries(B)){const L=[];for(let i=0;i<N;i++)L.push(oyna(1000+i*17,b));console.log(ad.padEnd(17),(o(L,x=>x.ay)*100).toFixed(0).padStart(4)+'%',o(L,x=>x.en).toFixed(0).padStart(5),o(L,x=>x.w).toFixed(0).padStart(5),o(L,x=>x.yay).toFixed(1).padStart(6),(o(L,x=>x.labW/x.w)*100).toFixed(0).padStart(4),o(L,x=>O(x.aj)).toFixed(1).padStart(6),o(L,x=>x.sun).toFixed(1).padStart(5),o(L,x=>x.ins).toFixed(1).padStart(4),o(L,x=>x.q-x.d).toFixed(1).padStart(6),o(L,x=>x.kasa).toFixed(0).padStart(6),(o(L,x=>O(x.sup))*100).toFixed(0).padStart(5),L.filter(x=>x.takil).length)}}
module.exports={B,oyna};
