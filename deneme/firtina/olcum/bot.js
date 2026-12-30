const M=require('../motor.js');const {AYAR:A}=M;
// Botlar yalnız ekranda görüneni okur: kendi eğrisi, eski model, 👥 yönü, 🐞, kasa, söylenti.
const son=(iz,h)=>iz[Math.max(0,iz.length-1-Math.round(h/A.dt))][1];
function oku(s){const t=s.taslak,iz=t.iz;const g3=t.q-son(iz,2.5),n=iz.slice(-9);let ters=0;for(let i=2;i<n.length;i++)if((n[i][1]-n[i-1][1])*(n[i-1][1]-n[i-2][1])<-1e-5)ters++;return{duz:t.has>2.5&&g3<.25,titrek:ters>=2,q:t.q,C:s.canli?s.canli.q:0,soz:s.firt.some(f=>f.d===1)}}
const set=(L,n,a,b)=>L.forEach((x,i)=>x.y=i<n?a:b);
function bot(o={}){return s=>{
 const k=oku(s),G=M.gelir(s),hafta=G.gid,yedek=s.kasa/Math.max(.1,-(G.net-0)||.01);
 // makine bölüşümü
 let S=s.canli?Math.ceil(s.kul*1.06/A.kisi):0;if(o.akil&&s.canli){const eski=s.canli.eski,f=eski?.7:1;S=Math.ceil(s.kul*1.06/A.kisi*f);if(!eski&&k.duz&&!k.titrek)S=Math.ceil(s.kul*1.1/A.kisi)}S=Math.min(S,s.mak.length-(o.en??Math.max(1,Math.round(s.mak.length*(o.pay??.22)))));if(o.oran!=null)S=s.canli?Math.round(s.mak.length*o.oran):0;
 s.mak.forEach((m,i)=>m.y=i<S?'hiz':'egit');
 // kişiler
 const kir=(s.canli?s.canli.bug:0),dar=s.kasa<hafta*3.2+.6;
 if(o.kisi)s.kisi.forEach(p=>p.y=o.kisi);else{
  const ist=Math.ceil(((s.canli?s.canli.bug*Math.pow(s.kul,.62)/90:0)+s.taslak.bug*.6-.3));
  const L=[...s.kisi].reverse();L.forEach((p,i)=>p.y=i<ist&&!(dar&&p.id==='sen')?'temiz':'is')}
 // hafta sonu
 s.hs=o.hs==='hep'?true:o.hs==='hic'?false:(s.ev>45||s.hs&&s.ev>34)&&(s.kasa<hafta*2.5||s.isi>.45||k.soz);
 // büyüme
 if(!o.buyume!==false){const pay=o.yedek??4;if(s.canli&&(s.kul>(s.mak.length-(o.eg??2))*A.kisi*.8||s.kasa>hafta*8+4)&&s.kasa>M.makFiyat(s)+hafta*pay*.5)M.makineAl(s);
  if(o.isci!==false&&s.canli&&s.canli.bug+s.taslak.bug>2.5&&s.isi>.2&&s.kisi.length<2+s.kul/220&&s.kasa>hafta*3)M.kisiAl(s)}
 if(s.kasa<0&&s.mak.length>2&&s.eksi>1)M.makineSat(s);
 // yayın
 let y;if(o.tut&&k.soz&&s.canli)y=false;else if(o.sabir)y=s.taslak.has>=o.sabir;else{
  const yeter=!s.canli?k.q>3.4:k.q>k.C+(o.fark??.9);y=yeter&&k.duz&&(o.titrek===false||!k.titrek);
  if(o.temiz!==false&&s.taslak.bug>(s.canli?2:3.5)&&s.kasa>hafta*3)y=false;
  if(o.firt!==false&&k.soz&&s.canli&&s.kasa>hafta*4&&k.q<k.C+3)y=false; // elinde tut
  if(o.firt!==false&&s.ilgi>0&&k.q>k.C+1.5)y=true;
  if(yeter&&s.kasa<hafta*1.2)y=true}
 if(y)M.yayinla(s);
}}
function oyna(seed,b){const s=M.yeniOyun(seed);while(!s.bitti){b(s);M.adim(s)}return s}
const P={
 'okuyan bot':bot(),'yan işi erken bırakır':s=>{const k=s.kisi.map(p=>p.y);bot()(s);if(s.kul>250)s.kisi.forEach(p=>p.y='temiz')},
 '-- tek karar ezbere':0,
 '6 haftada bir yayın':bot({sabir:6}),'10 haftada bir yayın':bot({sabir:10}),'16 haftada bir yayın':bot({sabir:16}),
 '⚙️ yarı yarıya':bot({oran:.5}),'⚙️ hizmete %75':bot({oran:.75}),'⚙️ hizmete 1/4':bot({oran:.25}),
 'hep temizlik':bot({kisi:'temiz'}),'hep yan iş':bot({kisi:'is'}),
 'hafta sonu hep iş':bot({hs:'hep'}),'hafta sonu hiç':bot({hs:'hic'}),
 'fırtınayı umursamaz':bot({firt:false}),'titreşimi umursamaz':bot({titrek:false}),'kirli çıkarır':bot({temiz:false}),
 'yedeksiz büyür':bot({yedek:0}),'çok yedek tutar':bot({yedek:14}),'her fırtınada elinde tutar':bot({tut:1}),'eskiyince ⚙️ eğitime kayar':bot({akil:1}),'en az 3 ⚙️ eğitimde':bot({en:3}),'⚙️ %60':bot({oran:.6}),'kimseyi almaz':bot({isci:false}),'rastgele':(()=>{const R=()=>Math.random();return s=>{if(R()<.12)s.mak.forEach(m=>m.y=R()<.5?'egit':'hiz');if(R()<.12)s.kisi.forEach(p=>p.y=R()<.5?'temiz':'is');if(R()<.05)s.hs=!s.hs;if(R()<.05)M.makineAl(s);if(R()<.02)M.kisiAl(s);if(s.taslak.has>2&&R()<.03)M.yayinla(s)}})(),'hırslı (parayı hep makineye)':s=>{bot({yedek:0,firt:false})(s);if(s.canli)while(M.makineAl(s));}};
module.exports={bot,oyna,M};
if(require.main===module){const N=+process.argv[2]||300;for(const k in P){if(!P[k]){console.log(k);continue}const R=[];for(let i=1;i<=N;i++)R.push(oyna(i,P[k]));const m=f=>{const v=R.map(f).sort((a,b)=>a-b);return v[N>>1]},c=e=>(R.reduce((a,s)=>a+s.gun.filter(x=>x.tur===e).length,0)/N).toFixed(1);
 console.log(k.padEnd(22),'ayakta %'+String(Math.round(R.filter(s=>s.bitti==='ayakta').length/N*100)).padStart(3),'| 👥',String(Math.round(m(s=>s.bitti==='iflas'?0:s.kul))).padStart(5),'| 💰',m(s=>s.kasa).toFixed(0).padStart(4),'⚙️',m(s=>s.mak.length),'🧑',m(s=>s.kisi.length),'q',m(s=>s.canli?s.canli.q:0).toFixed(1),'d',m(s=>s.dunya).toFixed(1),'| yayın',c('yayin'),'patladı',c('patladi'),'sıra',c('sira'),'dip',c('dip'),'gitti',c('gitti'))}}
