/* "Bir hafta daha" — çekirdek döngü denemesi, motor. Ekrandan bağımsız, botlar da bunu oynar.
   Her hafta tek karar: masadaki üç şeyden birini okut · yan iş yap · yayınla.
   Okutmak zara kırmızı yüz ekler. Her okumada zar atılır: kırmızı gelirse model kafayı yer, biriken gider. Para: bin $. */
if(typeof require!=='undefined'&&typeof KOMBO==='undefined')Object.assign(globalThis,require('./kombo.js'));
const AYAR={kasa:7,kira:.6,kiraB:1.035,pazar:60,pazarB:1.032,dunya:4.5,dunyaB:1.035,ucret:.022,gel:.3,git:.34,is:1,isB:1.012,
 kalan:0,sog:1,guc:1.45,rakip:[[17,1.3],[36,1.35],[55,1.4]],son:64,sus:3,alis:.5,kovala:.05,sunB:1.95};
/* q: akıl, k: zara eklediği kırmızı yüz */
const OKU={viki:{q:1.6,k:0},dizi:{q:1.9,k:0},forum:{q:3.4,k:1},kitap:{q:4.2,k:1},rakip:{q:7,k:2},elle:{q:1,k:-2}};
const DESTE={viki:3,dizi:3,forum:3,kitap:3,rakip:2,elle:2};
/* büyüme: her alım okuma kararını değiştirir. Ana oyunda bunlar Sunucu, Ekip ve Ofis sekmeleri */
const AL={
 sunucu:{f:s=>3.2*Math.pow(AYAR.sunB,s.al.sunucu),mx:14,bak:s=>.12*Math.pow(1.35,s.al.sunucu)},
 defne:{f:()=>5,mx:1,bak:()=>.8},
 ozan:{f:()=>4,mx:1,bak:()=>.5},
 yedek:{f:()=>6,mx:1,bak:()=>.1},
 usta:{f:()=>8,mx:1,bak:()=>.6,ac:s=>s.no>=2}
};
const IDS=Object.keys(OKU),ALS=Object.keys(AL);
function rnd(s){s.rs=s.rs+0x6D2B79F5|0;const a=s.rs;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const gucu=s=>Math.pow(AYAR.guc,s.al.sunucu),kis=(x,a,b)=>Math.max(a,Math.min(b,x));
const bos=()=>({q:0,k:0,sira:[],olan:{},hf:0});
function yeniOyun(seed){const s={rs:seed|0,w:0,kasa:AYAR.kasa,kul:0,canli:null,t:bos(),no:0,al:{sunucu:0,defne:0,ozan:0,yedek:0,usta:0},dunya:AYAR.dunya,eksi:0,bitti:null,olay:[],gecmis:[],enq:0,deli:0,en:0,bul:{}};dagit(s);return s}
const varMi=(s,k)=>k==='rakip'?s.w>=AYAR.rakip[0][0]:k==='elle'?s.no>=1:k==='kitap'?s.no>=1:true;
function cek(s,L){let T=0;const D=IDS.filter(k=>varMi(s,k)&&!L.includes(k));for(const k of D)T+=DESTE[k];let r=rnd(s)*T;for(const k of D)if((r-=DESTE[k])<0)return k;return D[0]}
function dagit(s){s.masa=[];while(s.masa.length<3+s.al.ozan){const k=cek(s,s.masa);if(!k)break;s.masa.push(k)}}
const kirmizi=(s,k)=>kis(s.t.k+OKU[k].k,0,6);
const akil=(s,k)=>OKU[k].q*gucu(s);
function gelir(s){const g=s.kul*AYAR.ucret*et(s.canli,'ucret'),d=AYAR.kira*Math.pow(AYAR.kiraB,s.w)+ALS.reduce((a,k)=>a+(s.al[k]?AL[k].bak(s):0),0);return{g,d,net:g-d}}
/* komboların etkisi: son iki yayında da varsa ödülü yarılanır (insan alışır) */
const tekrar=(s,p)=>s.gecmis.slice(-2).filter(x=>x.includes(p)).length;
const et=(m,ne)=>{let v=1;if(m)for(const p in m.olan){const e=KOMBO[p].et[ne];if(e!=null){const iyi=ne==='kayip'?e<1:e>1;v*=iyi?1+(e-1)*Math.pow(AYAR.alis,m.olan[p]):e}}return v};
const ol=(s,tur,o)=>s.olay.push(Object.assign({tur,w:s.w},o));
function okuBir(s,k,kim){const t=s.t;t.sira.push(k);const c=komboBul(t.sira),K=c&&KOMBO[c];let q=akil(s,k),ek=0;
 t.k=kis(t.k+OKU[k].k,0,6);
 if(K&&t.olan[c]==null){t.olan[c]=tekrar(s,c);if(K.q)ek=(t.q+q)*K.q*Math.pow(AYAR.alis,t.olan[c]);s.bul[c]=1}
 t.q+=q+ek;ol(s,'oku',{k,q,ek,kom:K&&ek!==undefined?c:null,kim})}
function zar(s){const t=s.t;if(t.k<=0)return;const z=1+Math.floor(rnd(s)*6),deli=z<=t.k;ol(s,'zar',{z,k:t.k,deli});
 if(deli){s.deli++;const once=t.q;t.q=s.al.yedek?t.q*.5:t.q*AYAR.kalan;t.olan={};t.sira=[];t.k=0;ol(s,'deli',{once,kalan:t.q})}}
function hafta(s){const c=s.canli;s.w++;s.t.hf++;if(s.al.defne)s.t.k=kis(s.t.k-1,0,6);
 s.dunya*=AYAR.dunyaB;if(c)s.dunya+=AYAR.kovala*Math.max(0,c.q-s.dunya); /* rakipler öndekini kopyalar */AYAR.rakip.forEach(([w,g],i)=>{if(s.w===w){s.dunya*=g;ol(s,'rakip',{i})}});
 if(c){const r=c.q/s.dunya,P=AYAR.pazar*Math.pow(AYAR.pazarB,s.w),he=P*kis(r*r*.5,0,1.6)*et(c,'buyu'),f=he-s.kul;
  s.kul=Math.max(0,s.kul+f*(f>0?AYAR.gel:AYAR.git*et(c,'kayip')))}
 s.en=Math.max(s.en,s.kul);s.kasa+=gelir(s).net;
 if(s.kasa<0){s.eksi++;if(s.eksi===1)ol(s,'dip');if(s.eksi>=AYAR.sus)s.bitti='iflas'}else s.eksi=0;
 if(s.w>=AYAR.son&&!s.bitti)s.bitti='ayakta';if(s.bitti)ol(s,'bitti');dagit(s)}
function oku(s,i){const k=s.masa[i];if(s.bitti||!k)return false;okuBir(s,k);if(s.al.usta){const L=s.masa.filter((_,j)=>j!==i);okuBir(s,L[Math.floor(rnd(s)*L.length)],'usta')}zar(s);hafta(s);return true}
const isPara=s=>AYAR.is*Math.pow(AYAR.isB,s.w);
function yanIs(s){if(s.bitti)return false;const p=isPara(s);s.kasa+=p;s.t.k=kis(s.t.k-AYAR.sog,0,6);ol(s,'is',{p});hafta(s);return true}
function yayinla(s){const t=s.t;if(s.bitti||t.q<=0)return false;const r=t.q/s.dunya,on=s.canli?s.canli.q:0;s.gecmis.push(Object.keys(t.olan));s.no++;
 const puan=kis(Math.round((10*Math.pow(r,1.3)/(Math.pow(r,1.3)+.95)+(t.q>on?0:-.8))*10)/10,1,10);ol(s,'yayin',{q:t.q,on,puan,rekor:t.q>s.enq,olan:Object.assign({},t.olan),once:s.kul});
 s.enq=Math.max(s.enq,t.q);s.canli={q:t.q,olan:t.olan,no:s.no,w:s.w,puan};s.t=bos();dagit(s);return true}
const alinir=(s,k)=>s.al[k]<AL[k].mx&&s.kasa>=AL[k].f(s)&&(!AL[k].ac||AL[k].ac(s));
function al(s,k){if(!alinir(s,k))return false;s.kasa-=AL[k].f(s);s.al[k]++;if(k==='ozan')dagit(s);return true}
if(typeof module!=='undefined')module.exports={AYAR,OKU,IDS,AL,ALS,yeniOyun,oku,yanIs,yayinla,al,alinir,gelir,kirmizi,akil,isPara,gucu,et,tekrar,DESTE};
