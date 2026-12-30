/* Botlar yalnız ekranda görüneni kullanır: son kazançlar, bilinen çiftler, titreme, izler, kasa. */
const M=require('../motor.js'),N=+process.argv[2]||300;
const bos=t=>Math.max(0,t.kafa-t.q);
const tah=(s,k)=>{const t=s.taslak,O=M.OKU[k];let g=k==='rakip'?M.kazanc(s,k):(O.q+(O.kul?O.kul*Math.min(1,M.toplam(s)/320):0))*bos(t)*Math.pow(M.AYAR.bayat,s.bayat[k]||0)*Math.pow(O.doy,t.oku[k]||0);
 const kom=komboBul([...t.sira,k],s.ag.uzun);if(kom&&s.bilinen[kom]&&!s.kor){const K=KOMBO[kom],h=s.hdf;const y=Math.pow(M.AYAR.bik,M.tekrar(s,kom));if(!t.olan[kom])g+=K.q*y*Math.max(0,bos(t)-g)+.16*t.kafa*fayda(K,h)*y-(K.kotu?.12*t.kafa:0)}
 else if(s.ip&&KOMBO[s.ip.k]&&!s.kor&&!t.su){const r=[...KOMBO[s.ip.k].a];for(const o of s.ip.var_)r.splice(r.indexOf(o),1);if(r[0]===k)g+=.12*bos(t)}
 return g};
/* komboyu duruma göre tart: büyüme mi lazım, para mı, elde tutmak mı */
const fayda=(K,h)=>{const e=K.et,a=(e.buyu||1)-1,p=(e.ucret||1)-1,y=1-(e.kayip||1),k=-Math.max(-3,(K.iz&&K.iz.kaba)||0)*.07;return (h==='forum'?1.6:.7)*a+(h==='kitap'?2:.9)*p+(h==='dizi'?1.8:.6)*y+k};
const olur=(s,k)=>M.kazanc(s,k)>=.12&&!(M.OKU[k].para&&s.kasa<M.OKU[k].para+.6);
/* duruma göre kişilik: fırtına yaklaşırken ya da geride kalmışken vefalı, para sıkışınca hoca, ilgi varken laf sokan */
const hedef=s=>{const n=M.gelir(s).net;if(!s.canli)return 'forum';if(s.kasa<3||n<.1&&s.kasa<8)return 'kitap';if(s.firt.some(f=>f.d===1))return 'dizi';if(s.ilgi>0)return 'forum';return s.kul<260+s.w*3?'forum':'kitap'};
const deger=(s,k,h)=>{const O=M.OKU[k],t=s.taslak,b=.03*t.kafa,p=M.kisilik(t);
 return(tah(s,k)*(k===h?1.7:p===h&&t.yeni?.8:.9)-(O.iz==='kaba'?b*(1+t.iz.kaba*.4):O.iz==='dava'?b*1.2:O.iz==='kopya'?b*2.5:0)+(k==='elle'&&t.iz.kaba>=4?b*4:0))/O.hf};
const kur=H=>({
 sec(s){const h=H?H(s):null;s.hdf=h;let b=null,v=-9;for(const k of s.raf)if(olur(s,k)){const x=deger(s,k,h);if(x>v){v=x;b=k}}return b},
 cik(s){const t=s.taslak,C=s.canli,h=H?H(s):null;if(!C)return t.yeni>=2;const m=t.q-C.q,k=this.sec(s),e=k?deger(s,k,h)/t.kafa:0,uy=!h||M.kisilik(t)===h;if(m<.05*t.kafa)return e<.004;return e<((C.eski?.05:.03)+(uy?.012:0))*KES.k||s.kasa<1},
 ode(s){return s.kasa>s.dava.ceza*1.6}});
const KES={k:.75};
const temel=kur(hedef),L4=['viki','forum','kitap','dizi'];
const KB=kur(null);
const B={'duruma göre':{},'ağaç: okuma':{...KB,yol:'okuma'},'ağaç: kafa':{...KB,yol:'kafa'},'ağaç: hamle':{...KB,yol:'hamle'},'ağaç: karma':{...KB,yol:'karma'},'ağaç: hepsi':{...KB,yol:'hepsi'},'kendi seçsin':{...KB,yol:'kendi',izin:1},'kendi, izin yok':{...KB,yol:'kendi'},'okuma, zamanlı':{...KB,yol:'okuma',zam:.6},'kafa, zamanlı':{...KB,yol:'kafa',zam:.6},'hamle, zamanlı':{...KB,yol:'hamle',zam:.6},'karma, zamanlı':{...KB,yol:'karma',zam:.6},'hepsi, zamanlı':{...KB,yol:'hepsi',zam:.6},'kendi, zamanlı':{...KB,yol:'kendi',izin:1,zam:.6},'acemi':{sec:s=>{const L=s.raf.filter(k=>M.okunur(s,k));return L[Math.floor(Math.random()*L.length)]},cik:s=>s.taslak.yeni>=(s.canli?3+s.surum%3:2),ode:s=>s.kasa>s.dava.ceza*1.3},
 'acemi, ağaçlı':{sec:s=>{const L=s.raf.filter(k=>M.okunur(s,k));return L[Math.floor(Math.random()*L.length)]},cik:s=>s.taslak.yeni>=(s.canli?3+s.surum%3:2),ode:s=>s.kasa>s.dava.ceza*1.3,yol:'karma',gozu:1},
 'önce ağacı bitir':{once:1,izin:1},'karma, yan iş yok':{...KB,yol:'karma',yan:'yok'},'karma, hep yan iş':{...KB,yol:'karma',yan:'hep'},'kişiliğe bakmaz':kur(null),'hep forum':kur(()=>'forum'),'hep dizi':kur(()=>'dizi'),'hep kitap':kur(()=>'kitap'),'hep viki':kur(()=>'viki'),
 'kombo bilmez':{sec:s=>{s.kor=1;const r=temel.sec(s);s.kor=0;return r}},
 'dördü sırayla':{sec:s=>{const L=L4.filter(k=>s.raf.includes(k));return L[s.taslak.yeni%L.length]},cik:s=>s.taslak.yeni>=(s.canli?4:2)},
 '2 okuyunca çıkar':{cik:s=>s.taslak.yeni>=2},'4 okuyunca çıkar':{cik:s=>s.taslak.yeni>=(s.canli?4:2)},
 'hep öder':{ode:s=>s.kasa>s.dava.ceza},'hep siler':{ode:()=>false},
 'rakipsiz':{sec:s=>{const a=s.raf;s.raf=a.filter(k=>k!=='rakip');const r=temel.sec(s);s.raf=a;return r}},
 'rastgele':{sec:s=>{const L=s.raf.filter(k=>M.okunur(s,k));return L[Math.floor(Math.random()*L.length)]},cik:s=>s.taslak.yeni>0&&Math.random()<.28,ode:s=>s.kasa>s.dava.ceza&&Math.random()<.5}};
/* ağaç yolları: hangi konular, hangi sırayla. Konu yeni model başlarken çalışılır, her modelde en çok bir tane. */
const YOL={yok:[],okuma:['tok','ince','rlhf','multi'],kafa:['bench','uzun','akil'],kendi:['bench','uzun','akil','self'],kisa:['tok','uzun','yama','damit'],hamle:['yama','damit','cift'],karma:['tok','bench','uzun','yama','damit','ince'],hepsi:['tok','bench','yama','ince','uzun','damit','rlhf','akil','cift','multi','self']};
const dgr=(K,t)=>(K.q||0)*3+((K.et.buyu||1)-1)+((K.et.ucret||1)-1)*1.2+(1-(K.et.kayip||1))*.6;
const rafP=(s,k)=>(k==='rakip'?9:M.kazanc(s,k)/M.OKU[k].hf*(k==='kitap'?.8:1)*(M.OKU[k].para&&s.kasa<4?.3:1)+(k==='elle'?.6:0));
function oynaDevam(s,b,son){let g=0;const yol=YOL[b.yol||'yok'];while(!s.bitti&&s.w<son&&g++<9000){
 if(s.dava){M.davaBitir(s,b.ode(s))||M.davaBitir(s,false);continue}
 if(s.miras){M.mirasAl(s,[...s.miras].sort((x,y)=>dgr(KOMBO[y])-dgr(KOMBO[x]))[0]);continue}
 if(s.secim){M.kalsin(s,s.secim[0].kul>s.secim[1].kul?0:1);continue}
 if(!M.mesgul(s)){const t=s.taslak;
  if(s.ag.self&&b.izin&&!s.oto)M.izinVer(s);
  if(s.oto&&t.yeni>=(b.oto||5)){M.yayinla(s);continue}
  if(b.once&&s.agAcik){const k=M.konular(s)[0];if(k&&M.arastir(s,k))continue}
  if(!t.yeni&&s.acik.length>M.RAF&&!s.oto)M.rafKur(s,[...s.acik].sort((x,y)=>rafP(s,y)-rafP(s,x)).slice(0,M.RAF));
  if(!t.yeni&&s.canli&&s.arsN!==s.surum){const k=yol.find(k=>M.konular(s).includes(k));if(k&&(!b.zam||s.canli.q>s.dunya+b.zam&&s.surum>1&&!s.firt.some(f=>f.d===1))&&(b.gozu||s.kasa>-M.gelir(s).net*M.AGAC[k].hf+1)&&M.arastir(s,k)){s.arsN=s.surum;continue}}
  if(s.yanAcik&&(b.yan==='hep'?!t.yeni&&s.yanS!==s.surum:b.yan!=='yok'&&s.kasa<1.5&&M.gelir(s).net<.1&&s.yanS!==s.surum)&&M.yanIs(s)){s.yanS=s.surum;continue}
  if(s.ag.yama&&b.yama!=='yok'&&s.canli&&t.yeni===0&&s.yamN!==s.surum&&s.canli.q<s.dunya+.8){s.yamN=s.surum;const k=s.raf.filter(k=>M.okunur(s,k,s.canli)&&k!=='rakip'&&!M.OKU[k].iz).sort((x,y)=>M.kazanc(s,y,s.canli)-M.kazanc(s,x,s.canli))[0];if(k&&M.okut(s,k,s.canli))continue}
  if(!s.oto){if(t.yeni&&b.cik(s)){M.yayinla(s);continue}const k=b.sec(s);if(!k&&t.yeni){M.yayinla(s);continue}if(k)M.okut(s,k);
   if(!M.akiyor(s)&&!(s.yanAcik&&M.yanIs(s))){s.kilit=1;break}}}
 M.adim(s);for(const o of s.olay)if(o.tur==='okudu'){if(s.say)s.say[o.k]=(s.say[o.k]||0)+1;s.ip=o.ip}s.olay=[];s.en=Math.max(s.en||0,M.toplam(s))}}
function oyna(seed,b,bil){const s=M.yeniOyun(seed);if(bil)for(const k of KIDS)s.bilinen[k]=1;s.tit={};s.say={};oynaDevam(s,Object.assign({},temel,b),999);return{s,en:s.en,oku:s.say,bul:Object.keys(s.bilinen).length}}
module.exports={YOL,KES,oyna,oynaDevam,temel,B,M};
const BIL=process.argv[3]==='bilen';if(require.main===module)for(const n in B){let a=0,k=[],K={n:0,b:0,a:0,y:0},e=0,y=0,rz=0,dv=0,c=0,ok={};for(let i=0;i<N;i++){const {s,en,oku,bul}=oyna(i*7+1,B[n],BIL);if(s.bitti==='ayakta')a++;k.push(M.toplam(s));K.n+=s.kilit||0;K.b+=bul;K.a+=Object.keys(s.ag).length;K.y+=s.yanN;e+=en;c+=s.kasa;for(const o of s.gun){if(o.tur==='yayin')y++;if(o.tur==='rezalet')rz++;if(o.tur==='dava')dv++}for(const q in oku)ok[q]=(ok[q]||0)+oku[q]}
 k.sort((a,b)=>a-b);console.log(n.padEnd(18),'ayakta %'+String(Math.round(a/N*100)).padStart(3),'| 👥',String(Math.round(k.reduce((a,b)=>a+b,0)/N)).padStart(5),'ort',String(Math.round(k[N>>1])).padStart(5),'| kasa',(c/N).toFixed(0).padStart(4),'| yayın',(y/N).toFixed(1),'rez',(rz/N).toFixed(1),'dava',(dv/N).toFixed(1),'konu',(K.a/N).toFixed(1),'yan',(K.y/N).toFixed(1),'kombo',(K.b/N).toFixed(1),K.n?'KİLİT '+K.n:'',n==='duruma göre'?Object.entries(ok).map(([a,b])=>a+(b/N).toFixed(1)).join(' '):'')}
