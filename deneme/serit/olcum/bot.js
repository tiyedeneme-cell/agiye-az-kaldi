/* node olcum/bot.js [N]        → oyuncu tipleri ne kadar yaşıyor
   MK=kay,huy,rak node olcum/bot.js 24 → mekanikler açıkken
   node olcum/bot.js karar [N]  → duraklarda en büyük sayı ile en çok para aynı teklif mi */
const M=require('../motor.js');if(process.env.A)Object.assign(M.AYAR,eval('('+process.env.A+')'));
const MK=Object.fromEntries((process.env.MK||'').split(',').filter(Boolean).map(k=>[k,1]));
const bitir=c=>{let g=0;while(c.T.kalan.length&&g++<900)M.tam(c);return c},MU=[0,1,2];
const dal=(s,k)=>{const c=bitir(M.dene(s,k));return{q:c.T.akil,p:M.odeme(c),i:M.itbFark(c),g:M.gider(c),l:M.lider(c.T)}};
const R=(s,L)=>L[Math.floor(M.zar(s)*L.length)];
const SECER={ /* teklif seçimi */
 rastgele:(s,C)=>R(s,C),ilk:(s,C)=>C[0],
 sayi:(s,C)=>C.map(k=>[k,dal(s,k).q]).sort((a,b)=>b[1]-a[1])[0][0],
 tartar:(s,C)=>C.map(k=>{const d=dal(s,k);return[k,d.p+d.i*d.g*(+process.env.L||.12)]}).sort((a,b)=>b[1]-a[1])[0][0],
 para:(s,C)=>C.map(k=>[k,dal(s,k).p]).sort((a,b)=>b[1]-a[1])[0][0]};
const veriEn=s=>{let en=null;for(const m of MU)for(const a of M.RENKLER)for(const b of M.RENKLER)if(a!==b){let p=0;for(let i=0;i<2;i++){const c=M.kopya(s);c.t+=i*77;M.basla(c,a,b,m);M.otur(c);bitir(c);p+=M.odeme(c)}if(!en||p>en[3])en=[a,b,m,p]}return en};
function sirketAl(s,tip){if(tip==='yok')return;let g=0;const tut=M.gider(s)*.8;while(g++<30){const O=[];
  if(s.kasa-M.sunF(s)>tut)O.push(['sun',M.sunF(s)]);for(const k of s.aday)if(!M.dolu(s)&&s.kasa-M.alF(s,k)>tut)O.push(['al',M.alF(s,k),k]);for(const k in s.ekip)if(s.ekip[k]<M.EKIP[k].mx&&s.kasa-M.zamF(s,k)>tut)O.push(['zam',M.zamF(s,k),k]);
  if(!O.length)return;const o=tip==='rastgele'?R(s,O):O.sort((a,b)=>a[1]-b[1])[0];if(o[0]==='sun')M.sunucuAl(s);if(o[0]==='al')M.iseAl(s,o[2]);if(o[0]==='zam')M.zam(s,o[2])}}
/* el: gördüğü sekiz boncukta bütün hamleleri dener, en iyisini yapar */
const deg=(c,tek)=>{bitir(c);return tek==='sayi'?c.T.akil:M.odeme(c)+(tek==='tartar'?M.itbFark(c)*M.gider(c)*.12:0)};
function elSur(s,b,izle){if(!M.elVar(s)||!b.el)return;for(let h=0;h<M.AYAR.el;h++){const n=Math.min(8,s.T.kalan.length);if(n<2)return;if(b.el==='rastgele'){M.tasi(s,Math.floor(M.zar(s)*n),Math.floor(M.zar(s)*n));M.otur(s);continue}
  const o=deg(M.kopya(s),b.tek);let en=[o];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&i!==j+1){const c=M.kopya(s);M.tasi(c,i,j);M.otur(c);const v=deg(c,b.tek);if(v>en[0])en=[v,i,j]}izle&&izle(en[0]/Math.max(1e-9,o));if(en.length<2)return;M.tasi(s,en[1],en[2]);M.otur(s)}}
function oyna(t,b,izle,mx=16){const s=M.yeniOyun(t);s.mk={...MK};while(!s.bitti&&s.no<mx){const o=M.olay(s);if(o)M.olaySec(s,o,b.olay||(M.zar(s)<.5?'a':'b'));sirketAl(s,b.al||'ucuz');
  if(b.veri==='rastgele'){const a=R(s,M.RENKLER);M.basla(s,a,R(s,M.RENKLER.filter(k=>k!==a)),R(s,MU))}else{const v=veriEn(s);M.basla(s,v[0],v[1],v[2])}M.otur(s);elSur(s,b,b.izEl);
  while(s.T.kalan.length){M.tam(s);if(M.durakMi(s.T)){const C=M.teklif(s),k=SECER[b.tek](s,C);izle&&izle(s,C);M.TEK[k].y(s,s.T);M.otur(s);elSur(s,b,b.izEl)}}
  s.nler=(s.nler||[]).concat(s.T.n);{const t=M.RENKLER.reduce((a,k)=>a+s.T.renk[k],0);const S=s.say=s.say||{tuk:0,cal:0,kay:0,n:0,q:0};S.n++;S.tuk+=(s.T.tuk||0)/(t+(s.T.tuk||0)+1);S.cal+=(s.T.cal||0)/(t+(s.T.cal||0)+1);S.kay+=s.T.kay||0}M.yayinla(s)}return s}
const B={'eliyle dizer':{tek:'tartar',el:1},'eli rastgele':{tek:'tartar',el:'rastgele'},'hepsini tartar':{tek:'tartar'},'yalnız para':{tek:'para'},'sayı kovalar':{tek:'sayi'},'teklifler rastgele':{tek:'rastgele'},'veri rastgele':{tek:'para',veri:'rastgele'},'gözü kapalı':{tek:'rastgele',veri:'rastgele',al:'rastgele'},'hiç almaz':{tek:'para',al:'yok'},'hep a (köy, korsan, sat)':{tek:'para',olay:'a'},'hep b (iş, dürüst, tut)':{tek:'para',olay:'b'}};
if(require.main===module){
if(process.argv[2]==='el'){const L=[],N=+process.argv[3]||6;for(let i=0;i<N;i++)oyna(i*31+7,{tek:'tartar',el:1,izEl:x=>L.push(x)},null,8);L.sort((a,b)=>a-b);console.log((process.env.MK||'yok').padEnd(12),'hamle',L.length,'kazandıran %'+Math.round(100*L.filter(x=>x>1.05).length/L.length),'ortanca ×'+L[L.length>>1].toFixed(2),'en iyi çeyrek ×'+L[Math.floor(L.length*.75)].toFixed(2));process.exit()}
if(process.argv[2]==='karar'){const N=+process.argv[3]||40,o={n:0,ayri:0,bozar:0,fark:0,yakin:0,kim:{}};
 for(let i=0;i<N;i++)oyna(i*31+7,B['hepsini tartar'],(s,C)=>{if(C.length<3)return;const D=C.map(k=>({k,...dal(s,k)})),q=[...D].sort((a,b)=>b.q-a.q)[0],P=[...D].sort((a,b)=>b.p-a.p),p=P[0];o.n++;if(q.k!==p.k&&q.p<p.p*.95){o.ayri++;if(q.l!==p.l)o.bozar++;o.fark+=1-q.p/p.p}if(P[1].p>p.p*.85)o.yakin++;C.forEach(k=>{const z=o.kim[k]=o.kim[k]||[0,0];z[0]++;if(k===p.k)z[1]++})},10);
 console.log('an',o.n,'en büyük sayı en çok parayı vermiyor %'+Math.round(100*o.ayri/o.n),'(ortalama kayıp %'+Math.round(100*o.fark/o.ayri)+')','ikinci teklif de yakın %'+Math.round(100*o.yakin/o.n));
 console.log(Object.entries(o.kim).map(([k,[a,b]])=>k+' '+a+'× en iyi %'+Math.round(100*b/a)).join(' · '))}
else{const N=+process.argv[2]||60;for(const k of (process.argv[3]?process.argv[3].split(','):Object.keys(B))){const S=Array.from({length:N},(_,i)=>oyna(i*31+7,B[k])),ort=f=>S.reduce((a,s)=>a+f(s),0)/N,md=i=>{const L=S.filter(s=>s.modeller[i]).map(s=>s.modeller[i].q).sort((a,b)=>a-b);return L[L.length>>1]||'-'};
 console.log(k.padEnd(26),'model',ort(s=>s.no).toFixed(1),'5.yi gören %'+Math.round(100*ort(s=>s.no>=5)),'16 %'+Math.round(100*ort(s=>s.no>=16)),'akıl',[0,1,2,3,4,5,6,7,9,11,15].map(md).join(' '),'kasa',ort(s=>s.kasa).toFixed(0),'boncuk',[0,4,9].map(i=>{const L=S.filter(s=>s.nler[i]).map(s=>s.nler[i]);return L.length?Math.round(L.reduce((a,b)=>a+b)/L.length):'-'}).join(' '),'itibar',ort(s=>s.itb).toFixed(0),'sunucu',ort(s=>s.sunucu).toFixed(1),'tüküren %'+Math.round(100*ort(s=>s.say.tuk/s.say.n)),'çalınan %'+Math.round(100*ort(s=>s.say.cal/s.say.n)),'kaynaşma',ort(s=>s.say.kay/s.say.n).toFixed(1),'puan',[0,2,5].map(i=>{const L=S.filter(s=>s.modeller[i]);return L.length?(L.reduce((a,s)=>a+s.modeller[i].puan,0)/L.length).toFixed(1):'-'}).join(' '))}}}
module.exports={M,B,oyna,dal,bitir};
