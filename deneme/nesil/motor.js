/* "Nesil" — kural motoru. Ekran yok. Tek havuz: makineler ya müşteriye çalışır (bugün) ya eğitime (yarın).
   Biri yeni nesil çıkarınca eski modeller para etmez. Birim: bin $, hafta. */
'use strict';
{
const A={
 // pazar
 D:1.85,Rk:5.7,RkB:1.82,pay:[1,.4,.07,0],tek:1.5,cik:.35,in:.14,kus:.1,
 yeniT:3.2,yeniD:.25,yeniH:7, // ilgi: çıktığı hafta yeniT, sonra yeniD'ye söner (yeniH hafta)
 // makine
 kal:2.4,guc:1.55,mFi:11,mFiB:1.65,el:.22,elB:1.5,
 // eğitim
 W0:32,WB:2.03,kopya:.6,az:.7,puK:1.05,gur:.7,
 // gider
 ekip:.9,ekipB:1.78,
 // dünya
 ara:[21,42],yet:[12,26],SON:8,
 kasa:26,yatG:24,yatF:7,yatP:.08,yatMax:4,isin:1
};
const YER=[{n:'Garaj',yer:4,kira:.3,p:0},{n:'Kadıköy',yer:8,kira:3,p:30},{n:'Maslak',yer:13,kira:14,p:190},{n:'Kampüs',yer:20,kira:60,p:1100}];
const RAK={ultman:{n:'ClosedAI',m:'GPT',a:.4},elron:{n:'Y-Zekâ',m:'Homurtu',a:.27},deepsink:{n:'DeepSink',m:'DS',a:.33}};
/* yol kartları: model çıkınca üçünden biri seçilir, geri alınmaz. Her birinin bir bedeli var */
const YOL={
 acik:{n:'Açık kaynak',i:'acik',e:[['kisi','+%60'],['taht','½']]},
 kapali:{n:'Kapalı kutu',i:'kilit',e:[['taht','×1,6'],['kisi','−%20']]},
 gece:{n:'Gece vardiyası',i:'ay',e:[['egit','+%45'],['fis','+%40']]},
 reklam:{n:'Araya reklam',i:'reklam',e:[['para','+%10'],['yildiz','−1']]},
 kopyaci:{n:'Kopyacı',i:'kopya',e:[['yetis','½'],['yildiz','≤ 8']]},
 kurum:{n:'Kurumsal sözleşme',i:'bina',e:[['kacis','½'],['kisi','−%15']]},
 ikinci:{n:'İkinci el kart',i:'kart',e:[['makine','−%40'],['guc','−%15']]},
 beta:{n:'Beta diyelim geçsin',i:'beta',e:[['erken','½'],['yildiz','−0,5']]},
 titiz:{n:'Mükemmeliyetçi',i:'yildiz',e:[['yildiz','+1'],['erken','×1,5']]},
 su:{n:'Su soğutma',i:'su',e:[['fis','−%40'],['kira','+%30']]},
 cem:{n:'İçeriden biri',i:'kulak',e:[['haber','5 hf önce'],['maas','+%10']]},
 balon:{n:'Büyük lansman',i:'balon',e:[['ilk','×2,5'],['dusuk','−%25']]}
};
let sd=null;const R=()=>{if(sd==null)return Math.random();sd=(sd*48271)%2147483647;return sd/2147483647};
const U=(a,b)=>a+R()*(b-a);
const k=(s,id)=>s.yol.includes(id);
const guc=(s,m)=>Math.pow(A.guc,m.t-1)*(k(s,'ikinci')?.85:1);
const topla=(s,is)=>s.mk.reduce((a,m)=>a+(m.is===is&&!m.b?guc(s,m)*(is==='t'&&k(s,'gece')?1.45:1):0),0);
const talep=f=>100*Math.pow(A.D,f-1);
/* kişi başı güç: yeni nesil biraz daha yorar */
const yuk=m=>.0205*Math.pow(1.03,m-1);
const fark=s=>s.f-s.m;
const kalite=q=>Math.pow(q/7,A.kal);
const ilgi=s=>A.yeniD+(A.yeniT-A.yeniD)*Math.exp(-(s.w-s.mw)/A.yeniH);
const hedefK=s=>ilgi(s)*talep(s.f)*(A.pay[fark(s)]??0)*kalite(s.q)*(s.tek?A.tek:1)*(k(s,'acik')?1.6:1)*(k(s,'kapali')?.8:1)*(k(s,'kurum')?.85:1);
const kap=s=>topla(s,'h')/yuk(s.m);
const bakilan=s=>Math.min(s.K,kap(s));
const fiyat=s=>A.Rk*Math.pow(A.RkB/A.D,s.f-1)/100*(k(s,'reklam')?1.1:1);
const gelir=s=>bakilan(s)*fiyat(s)*s.hisse;
const gider=s=>({ekip:A.ekip*Math.pow(A.ekipB,s.f-1)*(k(s,'cem')?1.1:1),kira:YER[s.yer].kira*(k(s,'su')?1.3:1),el:s.mk.reduce((a,m)=>a+A.el*Math.pow(A.elB,m.t-1),0)*(k(s,'gece')?1.4:1)*(k(s,'su')?.6:1)});
const giderT=s=>{const g=gider(s);return g.ekip+g.kira+g.el};
/* eğitim: hedef nesil; başkası çıkardıysa kopyalamak ucuz */
const hedefN=s=>Math.max(s.m+1,s.f);
const is=(s,g=hedefN(s))=>A.W0*Math.pow(A.WB,g-2)*(g<=s.f?A.kopya*(k(s,'kopyaci')?.5:1):1);
const oran=s=>s.p/is(s);
const enAz=s=>A.az*(k(s,'beta')?.5:1)*(k(s,'titiz')?1.5:1);
const cikar=s=>!s.son&&oran(s)>=enAz(s);
const puanB=(s,r=oran(s))=>{let q=10*(1-Math.exp(-A.puK*r));if(k(s,'beta'))q-=.5;if(k(s,'reklam'))q-=1;if(k(s,'titiz'))q+=1;if(k(s,'kopyaci')&&hedefN(s)<=s.f)q=Math.min(8,q);return q};
const mFiyat=s=>A.mFi*Math.pow(A.mFiB,s.f-1)*(k(s,'ikinci')?.6:1);
const dolu=s=>s.mk.length>=YER[s.yer].yer;
const zayif=s=>s.mk.reduce((a,m,i)=>m.t<s.f&&(a<0||m.t<s.mk[a].t)?i:a,-1);
const alinir=s=>!dolu(s)||zayif(s)>=0;
function al(s,is_){const c=mFiyat(s);if(s.kasa<c||!alinir(s))return null;s.kasa-=c;let m;
 if(dolu(s)){const i=zayif(s);m=s.mk[i];m.t=s.f;m.b=A.isin;return {m,yeni:0}}
 m={id:s.nid++,t:s.f,is:is_||'h',b:A.isin};s.mk.push(m);return {m,yeni:1}}
const cevir=(s,m)=>{m.is=m.is==='h'?'t':'h';m.b=A.isin};
/* yatırımcı o anki gelire bakar: model parlarken satan çok, dipte satan az alır */
const yatT=s=>Math.max(A.yatG*gelir(s),A.yatF*giderT(s));
function yatirim(s){if(s.yat>=A.yatMax)return 0;const p=yatT(s);s.kasa+=p;s.yat++;s.hisse=1-A.yatP*s.yat;return p}
/* para bitince ikinci yol: en eski makineleri yarı fiyatına sat, kasa artıya geçene kadar. n: kaç makine gider */
const satF=(s,m)=>A.mFi*Math.pow(A.mFiB,m.t-1)*.5;
function satHes(s){const L=[...s.mk].sort((a,b)=>a.t-b.t);let k=s.kasa,n=0;while(k<giderT(s)*2&&n<L.length-1)k+=satF(s,L[n++]);return k>=0?{n,p:k-s.kasa,L:L.slice(0,n)}:null}
function sat(s){const h=satHes(s);if(!h)return 0;s.mk=s.mk.filter(m=>!h.L.includes(m));s.kasa+=h.p;return h.n}
function tasin(s){const y=YER[s.yer+1];if(!y||s.kasa<y.p)return false;s.kasa-=y.p;s.yer++;return true}
/* dünya: sıradaki nesli kim, ne zaman çıkarır; oyuncu bilmez, yalnız söylentiyi duyar */
function kimse(){let r=R();for(const x in RAK){r-=RAK[x].a;if(r<0)return x}return 'deepsink'}
function planla(s,w0=s.w){s.sira={k:kimse(),w:w0+Math.round(U(...A.ara))};s.sira.ip=s.sira.w-Math.round(U(4,9))}
function yeni(){const s={w:0,mw:-6,kasa:A.kasa,yer:0,mk:[{id:1,t:1,is:'h',b:0},{id:2,t:1,is:'h',b:0},{id:3,t:1,is:'t',b:0}],nid:4,m:1,q:6,f:1,kim:'ultman',K:62,p:0,tek:0,yet:0,hisse:1,yat:0,yol:[],gec:[],son:null,ilk:0,ist:[],rg:{ultman:1,elron:0,deepsink:0}};planla(s);return s}
function patla(s,R_,kim){s.f++;s.kim=kim;for(const x in s.rg)s.rg[x]=x===kim?s.f:Math.max(s.rg[x],s.f-1);s.tek=0;s.yet=0;R_.push({e:'nesil',kim,f:s.f});if(s.f>=A.SON){s.son='gec';R_.push({e:'son'});return}planla(s)}
function hafta(s){const O=[];if(s.son)return O;
 const g=gelir(s),c=giderT(s),b=bakilan(s);s.kasa+=g-c;s.sonG=g;s.sonC=c;
 s.p+=topla(s,'t');
 {const T=hedefK(s),d=T-s.K;s.K+=d*(d>0?A.cik:A.in*(k(s,'kurum')?.5:1));s.K-=Math.max(0,s.K-b)*A.kus;s.K=Math.max(0,s.K)}
 for(const m of s.mk)if(m.b)m.b--;
 s.w++;s.ist.push(s.kasa);
 if(s.tek&&s.w>=s.yet){s.tek=0;s.rg[s.yetK]=s.f;O.push({e:'yetisti',kim:s.yetK})}
 /* söylenti */
 const z=s.sira;if(!k(s,'cem')){
  if(z.k==='ultman'&&s.w===z.ip)O.push({e:'soz',kim:'ultman',d:1});else if(R()<.007)O.push({e:'soz',kim:'ultman',d:0});
  if(z.k==='elron'&&s.w===z.w-1)O.push({e:'soz',kim:'elron',d:1});else if(R()<.045)O.push({e:'soz',kim:'elron',d:0})}
 else if(s.w===z.w-5)O.push({e:'soz',kim:'cem',d:1,o:z.k});
 if(s.w>=z.w)patla(s,O,z.k);
 if(!s.son&&cikar(s)&&!s.hz){s.hz=1;O.push({e:'hazir'})}
 if(!s.son&&s.kasa<0){if(s.yat<A.yatMax||satHes(s))O.push({e:'dip'});else{s.son='iflas';O.push({e:'son'})}}
 return O}
function yayinla(s){if(!cikar(s))return null;const g=hedefN(s),r=oran(s),ilk=g>s.f,q0=puanB(s,r);const q=Math.max(1,Math.min(k(s,'kopyaci')&&!ilk?8:10,Math.round((q0+U(-A.gur,A.gur))*10)/10));
 s.m=g;s.q=q;s.mw=s.w;s.p=0;s.hz=0;const o={g,q,ilk};s.gec.push({g,q,ilk,w:s.w});
 if(k(s,'balon'))s.K*=q>=7?2.5:.75;
 if(ilk){s.f=g;s.kim='sen';s.ilk++;s.tek=1;const kl=Math.max(1,s.sira.w-s.w);s.yetK=s.sira.k;s.yet=s.w+Math.max(1,Math.round(Math.min(kl,U(...A.yet))*(k(s,'acik')?.5:1)*(k(s,'kapali')?1.6:1)));planla(s,s.yet);if(g>=A.SON){s.son='agi'}}
 return o}
function teklif(s){const L=Object.keys(YOL).filter(x=>!k(s,x)&&!(x==='acik'&&k(s,'kapali'))&&!(x==='kapali'&&k(s,'acik'))&&!(x==='beta'&&k(s,'titiz'))&&!(x==='titiz'&&k(s,'beta')));for(let i=L.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L.slice(0,3)}
const N={ilgi,A,YER,RAK,YOL,yeni,hafta,yayinla,cikar,oran,enAz,puanB,is,hedefN,topla,guc,kap,bakilan,gelir,gider,giderT,mFiyat,dolu,alinir,zayif,al,cevir,yatT,yatirim,tasin,satHes,sat,satF,talep,teklif,hedefK,fark,planla,tohum:v=>{sd=v;R();R()},rast:()=>sd,tohumla:v=>{sd=v},R,U};
if(typeof module!=='undefined')module.exports=N;else window.N=N;
}
