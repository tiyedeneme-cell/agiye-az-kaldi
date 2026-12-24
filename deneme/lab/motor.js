/* "Veri ve laboratuvar" denemesi — motor. Ekrandan bağımsız: botlar da aynı motoru oynar. Para birimi: bin $.
   1. Veri: okuttuğun her şey yola bir parça ekler. Yolun boyu süre, yüksekliği akıl, birleşen iki parça kombodur.
   2. Laboratuvar: model o yolu yürür. İlk modeli sunucular yürütür; sonrakileri eski modellerinin kopyaları (agent) geliştirir.
      Her sunucuda bir kopya çalışır: ya müşteriye bakar ya laboratuvarda yenisini geliştirir. Sunucu yalnız veri evresinde alınır.
      Bir insan üç agent gözetir. Başıboş agent'ın "yaptım" dediği şüphelidir: sonradan kontrol edilir ya da yayında belli olur. */
if(typeof require!=='undefined'&&typeof KOMBO==='undefined')Object.assign(globalThis,require('./kombo.js'));
const AYAR={
 dt:.25,kasa:18,kira:.05,kiraArt:.004,kiraKare:.0002,ucret:.0125,
 sunucu:3,sunFiyat:1.6,sunArt:.3,sunKira:.04,maas:.4,kap:50,tas:.06,
 goz:3,kontrol:.055,bos:.22,uyd:.32,yalan:[0,.6],utanc:.45,                // bos: kontrol edilen şüphelinin boş çıkan payı
 hizS:.5,hizA:.6,us:.92,yolUs:1.1,
 isi:800,pazar:90,kovala:.03,kafa:6.5,kafaArt:.3,sus:4,bik:.5,bayat:.82,vur:.22,eri:.05,hiz:.0011,ivme:.045,
 firtina:[[20,24],[44,50],[70,76]],guc:[[1.6,2.5],[2.6,3.8],[3.6,5.4]]
};
/* hf: hazırlama süresi, yol: eğitimde yürünecek boy, q: boş kafanın ne kadarını doldurduğu, doy: tekrarında kalan pay, iz: bıraktığı iz */
const OKU={
 viki:{hf:1.5,yol:1.6,q:.32,doy:.25},
 forum:{hf:1,yol:1.1,q:.32,doy:.62,iz:'kaba',n:2},
 dizi:{hf:1,yol:1,q:.22,doy:.6},
 kitap:{hf:1.5,yol:1.7,q:.34,doy:.55,iz:'dava',n:2.2},
 rakip:{hf:.5,yol:.6,q:0,doy:1,iz:'kopya',n:1},
 elle:{hf:1.5,yol:.5,q:.06,doy:.6,para:.5},
 aile:{hf:1,yol:1,q:.2,doy:.6},
 sor:{hf:1,yol:.9,q:.14,doy:.7,kul:.2},
 video:{hf:1.5,yol:2,q:.42,doy:.45,para:.8},
 lic:{hf:1.5,yol:1.7,q:.34,doy:.55,para:1}
};
const IDS=Object.keys(OKU),GELIS={1:'kitap',2:'aile',3:'elle',4:'sor'}; // kaçıncı yayından sonra hangi okuma gelir
const KISI={viki:{isi:.2},forum:{buyu:1.5},dizi:{kayip:.3},kitap:{ucret:1.6,buyu:.7},rakip:{buyu:.8},aile:{kayip:.55,buyu:1.2},sor:{buyu:1.5,ucret:.8},video:{ucret:1.4}};
/* Karakteri laboratuvarda nasıl çalıştığını da belirler. h: hız, goz: istediği göz, bak: gözettiği agent, uy: başıboşken uydurma */
const LABK={viki:{h:.65,goz:0},forum:{h:1.5,uy:1.5},dizi:{h:.95,gaz:.12},kitap:{h:.75,ogret:.35},rakip:{h:.7,arka:1.5},aile:{h:.75,goz:0,bak:2},sor:{h:.9,yarim:.5},video:{h:2,goz:2},yok:{h:1.1}};
const labK=m=>LABK[m.kisi||'yok'],gozu=m=>labK(m).goz??1;
function kisilik(m){const K={};let top=0,b=null;for(const k in m.kat){top+=m.kat[k];K[al(k)]=(K[al(k)]||0)+m.kat[k]}for(const k in K)if(k!=='elle'&&(!b||K[k]>K[b]))b=k;return b&&top>0&&K[b]/top>=.42?b:null}
const pullar=m=>{const k=m.kisi!==undefined?m.kisi:kisilik(m);return[...(k?['@'+k]:[]),...Object.keys(m.olan)]};
const PUL=p=>p[0]==='@'?KISI[p.slice(1)]:KOMBO[p].et;
const tekrar=(s,p)=>s.gecmis.slice(-3).filter(x=>x.includes(p)).length;
const etP=(p,k,n)=>{const v=PUL(p)[k];return v==null?1:n&&(k==='buyu'||k==='ucret'?v>1:v<1)?1+(v-1)*Math.pow(AYAR.bik,n):v};
const et=(m,k,P)=>{let v=1;if(m)for(const p of P||m.pul)v*=etP(p,k,m.tk[p]);return v};
function rnd(s){s.rs=s.rs+0x6D2B79F5|0;const a=s.rs;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const ar=(r,a,b)=>a+r()*(b-a),kis=(x,a,b)=>Math.max(a,Math.min(b,x));
function yeniOyun(seed){
 const R={rs:seed|0},r=()=>rnd(R),s={seed,rs:0,w:0,kasa:AYAR.kasa,dunya:3,canli:null,kul:0,surum:0,ilgi:0,eksi:0,bitti:null,olay:[],gun:[],isi:{kaba:0,dava:0},esik:{kaba:ar(r,.8,1.3),dava:ar(r,.8,1.3)},carp:{},bilinen:{},gecmis:[],bayat:{},son:{},raf:['viki','forum','dizi'],dava:null,
  evre:'veri',sun:AYAR.sunucu,ins:1,mod:[],ekip:{},siraD:0,
  firt:AYAR.firtina.map((f,i)=>{const v=ar(r,f[0],f[1]);return{v,soz:v-ar(r,6,11),g:ar(r,...AYAR.guc[i]),d:0}})};
 for(const k of IDS)s.carp[k]=ar(r,.75,1.3);
 s.rs=R.rs;ac(s);return s;
}
/* t.tav: verinin puanı, çıkabileceği yer. t.q: agent'ların "çıktık" dediği yer. t.sup: onun şüpheli kısmı. t.x: yolda nerede */
function ac(s){const kf=AYAR.kafa+AYAR.kafaArt*s.w;s.evre='veri';s.ekip={};s.taslak={kafa:kf,boy:Math.pow(kf/AYAR.kafa,AYAR.yolUs),tav:0,yol:[],uz:0,sira:[],okuV:{},komV:{},su:null,q:0,sup:0,x:0,oku:{},iz:{kaba:0,dava:0,kopya:0},kat:{},olan:{},ver:{},uyd:0,has:0,bas:0,cizgi:[[0,0,0]]}}
const kartAc=(s,k)=>{if(!s.raf.includes(k))s.raf.push(k)};
/* ---- 1. veri ---- */
function kazanc(s,k){const O=OKU[k],t=s.taslak;
 if(k==='rakip')return t.okuV.rakip?0:Math.max(0,s.dunya*.9-t.tav);
 return(O.q+(O.kul?O.kul*Math.min(1,s.kul/320):0))*s.carp[k]*Math.pow(AYAR.bayat,s.bayat[k]||0)*Math.max(0,t.kafa-t.tav)*Math.pow(O.doy,t.okuV[k]||0)}
const serbest=s=>!s.bitti&&!s.dava;
function okunur(s,k){const O=OKU[k];return serbest(s)&&s.evre==='veri'&&!s.taslak.su&&s.raf.includes(k)&&!(O.para&&s.kasa<O.para)&&kazanc(s,k)>=.12}
function okut(s,k){if(!okunur(s,k))return false;const O=OKU[k],t=s.taslak;if(O.para)s.kasa-=O.para;
 const g=kazanc(s,k),kom=komboBul([...t.sira,k],0),ilk=kom&&!t.komV[kom],sic=ilk?KOMBO[kom].q*Math.pow(AYAR.bik,tekrar(s,kom))*Math.max(0,t.kafa-t.tav-g):0;
 t.su={k,x:0,hf:O.hf,g,sic,kom:ilk?kom:null};return true}
function veriBit(s){const t=s.taslak,u=t.su,L=OKU[u.k].yol*t.boy;t.su=null;t.yol.push({k:u.k,L,x0:t.uz,q0:t.tav,g:u.g,sic:u.sic,kom:u.kom});t.uz+=L;t.tav+=u.g+u.sic;t.okuV[u.k]=(t.okuV[u.k]||0)+1;t.sira.push(u.k);s.son[u.k]=u.g;
 const yeni=u.kom&&!s.bilinen[u.kom];if(u.kom){t.komV[u.kom]=1;s.bilinen[u.kom]=1}
 olay(s,'okudu',{k:u.k,g:u.g,sic:u.sic,kom:u.kom,yeni:!!yeni,tav:t.tav,ip:ipucu(t.sira,s.bilinen,s.raf,0)})}
/* yolun yüksekliği; parça içinde yavaş başlar, kombo sonda sıçratır */
const egri=(p,k)=>p.g*k*k*(3-2*k)+p.sic*(k>.7?((k-.7)/.3)**2:0);
/* ---- sunucu ve insan: yalnız veri evresinde ---- */
const sunFiyat=s=>AYAR.sunFiyat+AYAR.sunArt*Math.max(0,s.sun-3);
const alir=s=>serbest(s)&&s.evre==='veri'&&s.surum>0;
function sunAl(s){const f=sunFiyat(s);if(!alir(s)||s.kasa<f||s.sun>=36)return false;s.kasa-=f;s.sun++;return true}
function sunSat(s){if(!alir(s)||s.sun<2)return false;s.sun--;s.kasa+=sunFiyat(s)*.5;return true}
function insAl(s){if(!alir(s)||s.ins>=8||s.kasa<AYAR.maas*2)return false;s.ins++;return true}
function insCik(s){if(!alir(s)||s.ins<2)return false;s.ins--;return true}
/* ---- 2. laboratuvar ---- */
const labda=s=>s.mod.reduce((a,m)=>a+(s.ekip[m.no]||0),0);
const musteri=s=>s.mod.length?s.sun-(s.evre==='lab'?labda(s):0):0;
const kapasite=s=>musteri(s)*AYAR.kap+(s.evre==='lab'?s.mod.reduce((a,m)=>a+(s.ekip[m.no]||0)*(labK(m).yarim||0)*AYAR.kap,0):0);
const gozVar=s=>s.ins*AYAR.goz+s.mod.reduce((a,m)=>a+(s.ekip[m.no]||0)*(labK(m).bak||0),0);
const gozIs=s=>s.mod.reduce((a,m)=>a+(s.ekip[m.no]||0)*gozu(m),0);
const basibos=s=>Math.max(0,gozIs(s)-gozVar(s));
/* bir agent'ın hızı: ne kadar akıllıysa o kadar hızlı, karakteri de katılır */
const hizi1=(s,m)=>AYAR.hizA*Math.pow(m.q/AYAR.kafa,.9)*labK(m).h*(labK(m).arka&&s.taslak.q<s.dunya?labK(m).arka:1);
function hizLab(s){if(!s.mod.length)return AYAR.hizS*s.sun;let v=0,gaz=0;for(const m of s.mod){const n=s.ekip[m.no]||0;v+=n*hizi1(s,m);gaz+=n*(labK(m).gaz||0)}return Math.pow(v*(1+Math.min(.6,gaz)),AYAR.us)}
function labGir(s){const t=s.taslak;if(!serbest(s)||s.evre!=='veri'||t.su||!t.yol.length)return false;s.evre='lab';s.ekip={};
 if(s.mod.length){const ger=Math.ceil(s.kul/AYAR.kap),m=s.mod[s.mod.length-1];s.ekip[m.no]=kis(s.sun-ger,1,Math.max(1,s.ins*AYAR.goz))}
 olay(s,'lab',{no:s.surum+1});return true}
function ekipK(s,no,n){if(!serbest(s)||s.evre!=='lab')return false;const y=(s.ekip[no]||0)+n;if(y<0||n>0&&labda(s)+n>s.sun||!s.mod.some(m=>m.no===no))return false;s.ekip[no]=y;return true}
const yolBitti=s=>s.taslak.x>=s.taslak.uz-1e-6;
/* laboratuvarda zaman akar mı: çalışan ya da kontrol edilecek bir şey varsa */
const akiyor=s=>s.evre==='veri'?!!s.taslak.su:!s.mod.length?!yolBitti(s):labda(s)>0||s.taslak.sup>.02;
function labAdim(s,d){const t=s.taslak,V=hizLab(s);t.has+=d;let dq=0,ek=0;
 const n=labda(s),is=gozIs(s),bb=basibos(s);
 let pay=0,og=0,uy=0,W=0;for(const m of s.mod){const c=s.ekip[m.no]||0;if(!c)continue;const h=c*hizi1(s,m);W+=h;og+=h*(labK(m).ogret||0);if(gozu(m)){pay+=h;uy+=h*(labK(m).uy||1)}}
 const f=is>0&&W>0?bb/is*uy/W:0;                                   // o hafta kazanılanın başıboş payı
 if(!yolBitti(s)){let y=V*d;
  while(y>1e-9&&!yolBitti(s)){const p=t.yol.find(p=>t.x<p.x0+p.L-1e-6),k0=(t.x-p.x0)/p.L,g=Math.min(y,p.x0+p.L-t.x);t.x+=g;y-=g;const k1=Math.min(1,(t.x-p.x0)/p.L),a=egri(p,k1)-egri(p,k0);dq+=a;t.kat[p.k]=(t.kat[p.k]||0)+a;const O=OKU[p.k];
   if(O.iz)t.iz[O.iz]+=O.n*(k1-k0);if(p.k==='elle')t.iz.kaba*=Math.pow(.35,k1-k0);
   if(k1>=1-1e-6){t.x=p.x0+p.L;t.oku[p.k]=(t.oku[p.k]||0)+1;if(p.kom){const K=KOMBO[p.kom];t.olan[p.kom]=1;t.ver[p.kom]=p.sic;for(const z in K.iz||{})t.iz[z]=Math.max(0,t.iz[z]+K.iz[z]);olay(s,'dugum',{kom:p.kom})}}}
  if(W)dq*=1+(ek=og/W);
  t.sup+=dq*Math.min(1,f);
  if(yolBitti(s))olay(s,'yolBitti',{ajan:s.mod.length>0})}
 else if(n){const E=t.tav*AYAR.uyd,o=E*(1-Math.exp(-t.uyd/(t.uz*.7)));t.uyd+=V*d;dq=E*(1-Math.exp(-t.uyd/(t.uz*.7)))-o;t.sup+=dq}   // kendi yazdığını okuyor
 t.q+=dq;
 /* ustasına çeker: laboratuvarda kim çalıştıysa biraz ona benzer */
 if(W)for(const m of s.mod){const c=s.ekip[m.no]||0;if(c&&m.kisi)t.kat[m.kisi]=(t.kat[m.kisi]||0)+dq*.22*c*hizi1(s,m)/W}
 /* boşta kalan göz şüpheliyi kontrol eder; bir kısmı boş çıkar */
 const bosG=Math.max(0,gozVar(s)-is);if(s.mod.length&&bosG&&t.sup>0){const c=Math.min(t.sup,d*bosG*AYAR.kontrol*t.kafa/4);t.sup-=c;t.q-=c*AYAR.bos;t.konT=(t.konT||0)+c}
 t.cizgi.push([t.x+t.uyd*.5,t.q,t.sup]);
}
function gelir(s){const bak=Math.min(s.kul,kapasite(s)),kul=bak*AYAR.ucret*et(s.canli,'ucret'),gid=AYAR.kira+AYAR.kiraArt*s.w+AYAR.kiraKare*s.w*s.w+s.sun*AYAR.sunKira+(s.ins-1)*AYAR.maas;return{kul,gid,net:kul-gid,bak}}
function olay(s,tur,v){const o=Object.assign({tur,w:s.w},v);s.olay.push(o);s.gun.push(o);return o}
const kalkan=c=>c.pul.filter(p=>etP(p,'kayip',c.tk[p])<1);
function adim(s){
 if(!serbest(s))return;const d=AYAR.dt,t=s.taslak;s.w+=d;
 s.dunya+=d*(AYAR.ivme+AYAR.hiz*s.w+(s.canli?AYAR.kovala*Math.max(0,s.canli.q-s.dunya-1):0));
 for(const f of s.firt){const n=s.firt.indexOf(f);
  if(!f.d&&s.w>=f.soz){f.d=1;olay(s,'soylenti',{n})}
  if(f.d===1&&s.w>=f.v){f.d=2;s.dunya+=f.g;s.ilgi=5;let kay=0,kop=0,ham=0;
   if(s.canli){kop=s.canli.iz.kopya;const fark=s.dunya-s.canli.q;if(fark>0||kop){const v=Math.min(.7,(fark>0?AYAR.vur+AYAR.vur*.5*fark:0)+(kop?.22:0));ham=s.kul*v;kay=ham*et(s.canli,'kayip');s.kul-=kay}}
   if(n===0)kartAc(s,'rakip');
   olay(s,'firtina',{n,kayip:kay,ham,kalkan:ham?kalkan(s.canli):[],kopya:kop>0})}}
 s.ilgi=Math.max(0,s.ilgi-d);
 if(s.evre==='veri'){if(t.su){t.su.x+=d;if(t.su.x>=t.su.hf-1e-9)veriBit(s)}}else for(let i=0;i<3;i++)labAdim(s,d/3);
 const c=s.canli;
 if(c){const f=c.q-s.dunya,doy=1/(1+s.kul/(AYAR.pazar+s.w*AYAR.pazar/30)),h=f>0?Math.min(.13,.032*f+.02)*doy*1.3*et(c,'buyu'):Math.max(-AYAR.eri*4.2,AYAR.eri*f)*et(c,'kayip');
  const dis=Math.max(0,s.kul-kapasite(s));s.sira=dis;
  s.kul=Math.max(0,s.kul+d*(s.kul*h+(f>0?1.2:0)-dis*AYAR.tas*et(c,'kayip')));
  if(dis>3&&dis>s.kul*.06){if(!s.siraD){s.siraD=1;olay(s,'sira',{n:dis})}}else if(dis<=0)s.siraD=0;
  if(f<-.4&&!c.eski){c.eski=1;olay(s,'eskidi')}
  const U=Math.pow(s.kul,.62)/AYAR.isi;
  for(const z of ['kaba','dava'])s.isi[z]+=d*c.iz[z]*et(c,'isi')*U*(z==='dava'?.62:1);
  if(s.isi.kaba>=s.esik.kaba){const ham=s.kul*kis(.1+.035*c.iz.kaba,.12,.45),n=ham*et(c,'kayip');olay(s,'rezalet',{iz:c.iz.kaba,kul:s.kul,n,ham,kalkan:kalkan(c)});s.kul-=n;s.isi.kaba=0;s.esik.kaba=ar(()=>rnd(s),.8,1.3)}
  else if(s.isi.dava>=s.esik.dava){s.isi.dava=0;s.esik.dava=ar(()=>rnd(s),.8,1.3);
   s.dava={ceza:Math.max(.8,s.kul*AYAR.ucret*(2.5+1.3*c.iz.dava)),akil:Math.min(c.kat.kitap||0,c.q*.6)};olay(s,'dava',s.dava)}}
 s.kasa+=d*gelir(s).net;
 if(s.odedi&&s.raf.includes('kitap')){s.raf[s.raf.indexOf('kitap')]='lic';olay(s,'lisans',{})}
 if(s.kasa<0){if(!s.eksi)olay(s,'dip');s.eksi+=d;if(s.eksi>=AYAR.sus)s.bitti='iflas'}else s.eksi=0;
 const L=s.firt[2];if(L.d===2&&s.w>=L.v+6)s.bitti='ayakta';
 if(s.bitti)olay(s,s.bitti);
}
function davaBitir(s,ode){const D=s.dava;if(!D||(ode&&s.kasa<D.ceza))return false;s.dava=null;
 if(ode){s.kasa-=D.ceza;s.odedi=1;return true}
 const m=s.canli,a=Math.min(m.kat.kitap||0,m.q*.6);m.q-=a;m.kat.kitap=0;m.iz.dava=0;return true}
function sonucu(s,t,P){const m2={pul:P,tk:t.tk},ilk=!s.canli,C=s.canli?s.canli.q:0,cita=Math.max(s.dunya,C?C+.4:0),m=t.q-cita,doy=1/(1+s.kul/(AYAR.pazar+s.w*AYAR.pazar/30)),il=s.ilgi>0?2.2:1,B=et(m2,'buyu');
 if(ilk)return{tur:m>-.6?'iyi':'eh',cita,m,il,kul:24+(Math.max(0,m)*12+Math.max(0,t.q-2.5)*6)*B};
 if(m<-.9)return{tur:'kotu',cita,m,il,kul:s.kul*(1-Math.min(1,(1-kis(1+m*.07,.6,.93))*et(m2,'kayip')))};
 if(m<.6)return{tur:'eh',cita,m,il,kul:s.kul*1.03+(1.5+Math.max(0,m)*4)*B};
 return{tur:m>2.6?'bomba':'iyi',cita,m,il,kul:s.kul*(1+Math.min(1.9,.05+.05*m+.034*m*m)*doy*il*B)+m*9*il*B}}
const yayinOlur=s=>serbest(s)&&s.evre==='lab'&&s.taslak.x>=Math.min(s.taslak.uz,s.taslak.yol[0].L*.5);
function yayinla(s){if(!yayinOlur(s))return null;
 const t=s.taslak,once=s.kul,onceP=s.canli?gelir(s).kul:0,ilk=!s.canli,soz=t.q,sup=t.sup;
 /* şüpheli kısım şimdi belli olur: bir kısmı boş çıkar */
 const bos=sup*(sup>.02?ar(()=>rnd(s),...AYAR.yalan):0);t.q=Math.max(.3,t.q-bos);t.iz.kaba+=bos*AYAR.utanc;
 t.kisi=kisilik(t);t.pul=pullar(t);t.tk={};for(const p of t.pul)t.tk[p]=tekrar(s,p);
 const R=sonucu(s,t,t.pul),dok=[];let k0=sonucu(s,t,[]).kul,P=[];const akil=k0-once;
 for(const p of t.pul){P=[...P,p];const k=sonucu(s,t,P).kul;dok.push({p,n:t.tk[p],q:t.ver[p]||0,kul:k-k0,para:0});k0=k}
 let u0=1;const kp=R.kul*AYAR.ucret;P=[];for(const d of dok){P=[...P,d.p];const u=et({pul:P,tk:t.tk},'ucret');d.para=kp*(u-u0);u0=u}
 const usta=s.mod.filter(m=>s.ekip[m.no]&&m.kisi&&m.kisi===t.kisi&&!t.oku[m.kisi]).map(m=>m.no)[0];
 s.kul=R.kul;s.surum++;s.gecmis.push(t.pul);s.canli={q:t.q,kisi:t.kisi,pul:t.pul,tk:t.tk,kafa:t.kafa,oku:t.oku,iz:t.iz,kat:t.kat,olan:t.olan,eski:0,w:s.w,no:s.surum,ver:t.ver};s.isi.kaba*=.4;s.isi.dava*=.6;
 s.mod.push(s.canli);const emekli=s.mod.length>3?s.mod.shift():null,yk=GELIS[s.surum];if(yk)kartAc(s,yk);
 for(const k of IDS)if(k!=='rakip'&&k!=='elle')s.bayat[k]=t.oku[k]?(s.bayat[k]||0)+1:Math.max(0,(s.bayat[k]||0)-1);
 const o=olay(s,'yayin',{sonuc:R.tur,q:t.q,soz,sup,bos,cita:R.cita,m:R.m,once,kul:s.kul,akil,dok,para:s.kul*AYAR.ucret*et(s.canli,'ucret')-onceP,cizgi:t.cizgi,no:s.surum,iz:Object.assign({},t.iz),kisi:t.kisi,kat:Object.assign({},t.kat),kafa:t.kafa,ilgi:R.il>1,usta,emekli,yk,sira:Math.max(0,R.kul-s.sun*AYAR.kap),kalan:1-t.x/t.uz});
 ac(s);return o}
if(typeof module!=='undefined')module.exports={egri,AYAR,OKU,IDS,KISI,LABK,yeniOyun,adim,okunur,okut,kazanc,labGir,ekipK,labda,musteri,kapasite,gozVar,gozIs,basibos,hizLab,hizi1,akiyor,yolBitti,sunFiyat,sunAl,sunSat,insAl,insCik,yayinOlur,yayinla,davaBitir,gelir,kisilik,tekrar};
