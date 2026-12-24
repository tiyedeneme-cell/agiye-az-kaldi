/* "Ağaç ve kombolar" denemesi — motor. Ekrandan bağımsız: botlar da aynı motoru oynar.
   Tek kişisin, haftan tek işe gider: modele okut, ağaçta bir konu çalış ya da yan iş yap. Zaman yalnız iş varken akar.
   Ağaç puan vermez: her konu ya rafa kart koyar ya da daha önce yapamadığın bir hamleyi açar. Para birimi: bin $. */
if(typeof require!=='undefined'&&typeof KOMBO==='undefined')Object.assign(globalThis,require('./kombo.js'));
const AYAR={
 dt:.25,kasa:10,kira:.1,kiraArt:.012,kiraKare:.0002,ucret:.011,
 isi:650,pazar:90,kovala:.03,kafa:6.5,kafaArt:.3,                    // sıfırdan başlanan modelin kafası, dünya ilerledikçe büyür
 sicra:.3,                    // birbirini tamamlayan iki okuma buluşunca
 firtina:[[20,24],[44,50],[70,76]],guc:[[1.6,2.5],[2.6,3.8],[3.6,5.4]],vur:.22,eri:.05,bik:.5,sus:4,hiz:.0009,oto:.4,
 bayat:.82                    // her modelde okutulan şeyin değeri düşer, bir model dinlenince toparlar
};
/* hf: süre, q: boş kafanın ne kadarını doldurduğu, doy: aynısı tekrar okununca kalan pay, iz: bıraktığı iz */
const OKU={
 viki:{hf:3,q:.32,doy:.25},
 forum:{hf:2,q:.32,doy:.62,iz:'kaba',n:2},
 dizi:{hf:2,q:.22,doy:.6},
 kitap:{hf:3,q:.34,doy:.55,iz:'dava',n:2.2},
 rakip:{hf:1,q:0,doy:1,iz:'kopya',n:1},
 elle:{hf:2,q:.06,doy:.6,para:.5},
 aile:{hf:2,q:.2,doy:.6},
 sor:{hf:2,q:.14,doy:.7,kul:.2},                 // kullanıcı çoksa daha çok öğretir
 video:{hf:3,q:.42,doy:.45,para:.8},
 lic:{hf:3,q:.34,doy:.55,para:1}                 // korsan kitapla aynı kombolar, dava yok
};
/* Ağaç: üç dal. ver: rafa gelen kart. hf: kaç haftanı alır. */
const AGAC={
 tok:{dal:0,hf:2,ver:'aile'},ince:{dal:0,hf:3,on:'tok',ver:'elle'},rlhf:{dal:0,hf:3,on:'ince',ver:'sor'},multi:{dal:0,hf:4,on:'rlhf',ver:'video'},
 bench:{dal:1,hf:2},uzun:{dal:1,hf:3,on:'bench'},akil:{dal:1,hf:3,on:'uzun'},self:{dal:1,hf:4,on:'akil'},
 yama:{dal:2,hf:2},damit:{dal:2,hf:3,on:'yama'},cift:{dal:2,hf:4,on:'damit'}
};
const YAN={hf:3,para:1.8},RAF=6,KALAN=.55;
const IDS=Object.keys(OKU);
/* Kişilik: aklının en az %42'si nereden geldiyse o. Yayındaki modelin kişiliği kuralları değiştirir. */
const KISI={viki:{isi:.2},forum:{buyu:1.5},dizi:{kayip:.3},kitap:{ucret:1.6,buyu:.7},rakip:{buyu:.8},aile:{kayip:.55,buyu:1.2},sor:{buyu:1.5,ucret:.8},video:{ucret:1.4}};
function kisilik(m){const K={};let top=0,b=null;for(const k in m.kat){top+=m.kat[k];K[al(k)]=(K[al(k)]||0)+m.kat[k]}for(const k in K)if(k!=='elle'&&(!b||K[k]>K[b]))b=k;return b&&top>0&&K[b]/top>=.42?b:null}
/* Pul: modelin üstünde biriken her şey. Kişiliği bir pul ('@forum'), her kombosu bir pul. Etkileri çarpılır. */
const pullar=m=>{const k=m.kisi!==undefined?m.kisi:kisilik(m);return[...(k?['@'+k]:[]),...Object.keys(m.olan)]};
const PUL=p=>p[0]==='@'?KISI[p.slice(1)]:KOMBO[p].et;
/* insanlar alışır: pul son üç yayında kaç kez çıktıysa ödülü o kadar kez yarılanır. Cezası yarılanmaz. */
const tekrar=(s,p)=>s.gecmis.slice(-3).filter(x=>x.includes(p)).length;
const etP=(p,k,n)=>{const v=PUL(p)[k];return v==null?1:n&&(k==='buyu'||k==='ucret'?v>1:v<1)?1+(v-1)*Math.pow(AYAR.bik,n):v};
const et=(m,k,P)=>{let v=1;if(m)for(const p of P||m.pul)v*=etP(p,k,m.tk[p]);return v};
function rnd(s){s.rs=s.rs+0x6D2B79F5|0;const a=s.rs;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296} // durum s içinde: oyun kopyalanabilir
const ar=(r,a,b)=>a+r()*(b-a),kis=(x,a,b)=>Math.max(a,Math.min(b,x));
function yeniOyun(seed){
 const R={rs:seed|0},r=()=>rnd(R),s={seed,rs:0,w:0,kasa:AYAR.kasa,dunya:3,canli:null,kul:0,surum:0,ilgi:0,eksi:0,kapali:0,bitti:null,olay:[],gun:[],isi:{kaba:0,dava:0},esik:{kaba:ar(r,.8,1.3),dava:ar(r,.8,1.3)},carp:{},bilinen:{},gecmis:[],bayat:{},son:{},acik:['viki','forum','dizi'],raf:['viki','forum','dizi'],dava:null,ag:{},is:null,agAcik:0,yanAcik:0,yanN:0,iki:null,miras:null,secim:null,oto:0,
  firt:AYAR.firtina.map((f,i)=>{const v=ar(r,f[0],f[1]);return{v,soz:v-ar(r,6,11),g:ar(r,...AYAR.guc[i]),d:0}})};
 for(const k of IDS)s.carp[k]=ar(r,.75,1.3);
 s.rs=R.rs;ac(s);return s;
}
function ac(s){s.taslak={q:0,kafa:AYAR.kafa+AYAR.kafaArt*s.w,oku:{},iz:{kaba:0,dava:0,kopya:0},kat:{},olan:{},ver:{},sira:[],has:0,cizgi:[[0,0,null]],su:null,yeni:0,tit:0}}
const kartAc=(s,k)=>{if(s.acik.includes(k))return;s.acik.push(k);if(s.raf.length<RAF)s.raf.push(k)};
/* şu an bir iş var mı: benim işim ya da modelin kendi kendine okuması */
const canlilar=s=>[s.canli,s.iki&&s.iki.m].filter(Boolean),mesgul=s=>!!(s.is||canlilar(s).some(m=>m.su)||s.taslak.su&&!s.taslak.su.oto),akiyor=s=>mesgul(s)||!!s.oto;
function kazanc(s,k,t=s.taslak){const O=OKU[k];
 if(k==='rakip')return t.oku.rakip?0:Math.max(0,s.dunya*.9-t.q);
 return(O.q+(O.kul?O.kul*Math.min(1,toplam(s)/320):0))*s.carp[k]*Math.pow(AYAR.bayat,s.bayat[k]||0)*Math.max(0,t.kafa-t.q)*Math.pow(O.doy,t.oku[k]||0)}
const toplam=s=>s.kul+(s.iki?s.iki.kul:0);
function okunur(s,k,t=s.taslak){const O=OKU[k];return!s.bitti&&!s.dava&&!s.miras&&!s.secim&&!mesgul(s)&&!t.su&&!(t===s.taslak&&s.oto)&&s.raf.includes(k)&&!(O.para&&s.kasa<O.para)&&kazanc(s,k,t)>=.12}
function okut(s,k,t=s.taslak){if(!okunur(s,k,t))return false;const O=OKU[k];
 if(O.para)s.kasa-=O.para;
 if(t===s.taslak&&s.ag.akil&&!t.geriK){const{once,...x}=t;t.once=JSON.stringify(x)}
 basla_(s,k,t);return true}
function basla_(s,k,t,oto){const g=kazanc(s,k,t),kom=komboBul([...t.sira,k],s.ag.uzun),ilk=kom&&!t.olan[kom],sic=ilk?KOMBO[kom].q*Math.pow(AYAR.bik,tekrar(s,kom))*Math.max(0,t.kafa-t.q-g):0;
 /* üçlü yaparken bildiğin ikili de sayılır */
 const ek=kom&&KOMBO[kom].a.length===3&&komboBul([...t.sira,k],0);
 t.su={k,ek:ek&&s.bilinen[ek]&&!KOMBO[ek].kotu&&!t.olan[ek]?ek:null,x:0,hf:OKU[k].hf*(oto?AYAR.oto:1),q0:t.q,g,sic,kom,oto:!!oto,eksik:!oto&&!kom&&!!ipucu([...t.sira,k],s.bilinen,s.raf,s.ag.uzun)}}
/* ağaç ve yan iş */
const konular=s=>s.agAcik?Object.keys(AGAC).filter(k=>!s.ag[k]&&(!AGAC[k].on||s.ag[AGAC[k].on])):[];
const bosta=s=>!s.bitti&&!s.dava&&!s.miras&&!s.secim&&!mesgul(s);
function arastir(s,k){if(!bosta(s)||!konular(s).includes(k))return false;s.is={tur:'ars',k,x:0,hf:AGAC[k].hf};return true}
function yanIs(s){if(!bosta(s)||!s.yanAcik)return false;s.is={tur:'yan',x:0,hf:YAN.hf,n:s.yanN};return true}
/* ikinci düşünce: son okuduğunu unutur, modelde bir kez. Geçen hafta geri gelmez. */
const geriOlur=s=>!!(s.ag.akil&&s.taslak.once&&!s.taslak.geriK&&bosta(s)&&!s.taslak.su);
function geri(s){if(!geriOlur(s))return false;const e=s.taslak,t=JSON.parse(e.once);t.geriK=1;t.has=e.has;t.cizgi=[...e.cizgi,[e.has,t.q,null]];s.taslak=t;return true}
/* damıtma: eski modelin bir kombosu yenisine geçer, ona alışılmış sayılmaz. Aynısı iki kez üst üste geçmez. */
function mirasAl(s,k){if(!s.miras)return false;const L=s.miras;s.miras=null;if(!L.includes(k))return true;const t=s.taslak,K=KOMBO[k];t.mir=k;t.olan[k]=1;if(K.q){t.q=K.q*.4*t.kafa;t.ver[k]=t.q}for(const z in K.iz||{})t.iz[z]=Math.max(0,t.iz[z]+K.iz[z]);t.cizgi=[[0,t.q,null]];return true}
/* iki model birden: yenisi çıkınca eskilerden biri yayında kalır */
function kalsin(s,i){if(!s.secim)return false;s.iki=s.secim[i];s.secim=null;return true}
function izinVer(s){if(!s.ag.self||s.oto)return false;s.oto=1;s.taslak.gizli=1;return true}
function rafKur(s,L){if(s.taslak.yeni||s.taslak.su||L.length!==Math.min(RAF,s.acik.length)||L.some(k=>!s.acik.includes(k)))return false;s.raf=[...L];return true}
/* kombo yerleşir ve modelde kalır; izi bir kez işler */
function yerles(s,m,u){const K=KOMBO[u.kom];if(!K||m.olan[u.kom])return;m.olan[u.kom]=1;m.ver[u.kom]=u.sic;for(const z in K.iz||{})m.iz[z]=Math.max(0,m.iz[z]+K.iz[z])}
function gelir(s){const kul=s.kapali>0?0:s.kul*AYAR.ucret*et(s.canli,'ucret')+(s.iki?s.iki.kul*AYAR.ucret*et(s.iki.m,'ucret'):0),gid=AYAR.kira+AYAR.kiraArt*s.w+AYAR.kiraKare*s.w*s.w;return{kul,gid,net:kul-gid}}
function olay(s,tur,v){const o=Object.assign({tur,w:s.w},v);s.olay.push(o);s.gun.push(o);return o}
const kalkan=c=>c.pul.filter(p=>etP(p,'kayip',c.tk[p])<1);
function oku_(s,t,d){const u=t.su;if(!u)return;const yay=t!==s.taslak;u.x+=d;const k=Math.min(1,u.x/u.hf),e=k*k*(3-2*k),z=u.sic?Math.max(0,(k-.7)/.3):0;
 t.q=u.q0+u.g*e+u.sic*z*z;if(u.eksik&&k>.45)t.tit=1;
 if(k<1)return;t.q=u.q0+u.g+u.sic;t.oku[u.k]=(t.oku[u.k]||0)+1;t.kat[u.k]=(t.kat[u.k]||0)+u.g+u.sic;t.yeni++;t.tit=0;const O=OKU[u.k];
 if(O.iz)t.iz[O.iz]+=O.n;if(u.k==='elle'){t.iz.kaba*=.35;if(s.canli&&!yay)s.canli.iz.kaba*=.6}
 if(!u.oto)s.son[u.k]=u.g;t.sira.push(u.k);const yeni=u.kom&&!s.bilinen[u.kom],ilk=u.kom&&!t.olan[u.kom],izO=Object.assign({},t.iz);if(u.kom){yerles(s,t,u);if(u.ek)yerles(s,t,{kom:u.ek,sic:0});if(!u.oto)s.bilinen[u.kom]=1}t.su=null;
 if(yay){const eski=t.pul;t.kisi=kisilik(t);t.pul=pullar(t);for(const p of t.pul)if(t.tk[p]==null)t.tk[p]=tekrar(s,p);s.gecmis[t.no-1]=t.pul;if(t.q>s.dunya)t.eski=0}
 if(!u.oto)olay(s,'okudu',{k:u.k,g:u.g,sic:u.sic,kom:u.kom,yeni:!!yeni,ilk:!!ilk,izO,izS:Object.assign({},t.iz),yay:yay?t.no:0,q:t.q,ip:ipucu(t.sira,s.bilinen,s.raf,s.ag.uzun)})}
/* yayındaki bir modelin haftalık nüfusu */
const nufus=(s,c,kul,d)=>{const f=c.q-s.dunya,doy=1/(1+toplam(s)/(AYAR.pazar+s.w*AYAR.pazar/30)),h=f>0?Math.min(.13,.032*f+.02)*doy*1.3*et(c,'buyu'):Math.max(-AYAR.eri*4.2,AYAR.eri*f)*et(c,'kayip');return Math.max(0,kul+d*(kul*h+(f>0?1.2:0)))};
function adim(s){
 if(s.bitti||s.dava||s.miras||s.secim)return;const d=AYAR.dt,t=s.taslak;s.w+=d;
 s.dunya+=d*(.055+AYAR.hiz*s.w+(s.canli?AYAR.kovala*Math.max(0,s.canli.q-s.dunya-1):0));
 for(const f of s.firt){const n=s.firt.indexOf(f);
  if(!f.d&&s.w>=f.soz){f.d=1;olay(s,'soylenti',{n})}
  if(f.d===1&&s.w>=f.v){f.d=2;s.dunya+=f.g;s.ilgi=5;let kay=0,kop=0,ham=0;
   if(s.canli){kop=s.canli.iz.kopya;const fark=s.dunya-s.canli.q;if(fark>0||kop){const v=Math.min(.7,(fark>0?AYAR.vur+AYAR.vur*.5*fark:0)+(kop?.22:0));ham=s.kul*v;kay=ham*et(s.canli,'kayip');s.kul-=kay}}
   if(s.iki&&s.dunya>s.iki.m.q)s.iki.kul*=1-Math.min(.6,AYAR.vur+AYAR.vur*.5*(s.dunya-s.iki.m.q))*et(s.iki.m,'kayip');
   if(n===0)kartAc(s,'rakip');
   olay(s,'firtina',{n,kayip:kay,ham,kalkan:ham?kalkan(s.canli):[],kopya:kop>0})}}
 s.ilgi=Math.max(0,s.ilgi-d);
 if(s.is){const j=s.is;j.x+=d;if(j.tur==='yan')s.kasa+=d*YAN.para/YAN.hf;
  if(j.x>=j.hf){s.is=null;if(j.tur==='yan'){s.yanN++;olay(s,'yanBitti',{})}else{s.ag[j.k]=1;if(AGAC[j.k].ver)kartAc(s,AGAC[j.k].ver);olay(s,'konu',{k:j.k,raf:!AGAC[j.k].ver||s.raf.includes(AGAC[j.k].ver)})}}}
 /* model kendisi seçiyor: hiç durmaz, ne okuduğu yayında belli olur */
 if(s.oto&&!t.su){const L=s.raf.filter(k=>!OKU[k].para&&kazanc(s,k)>=.12);if(L.length)basla_(s,L[Math.floor(rnd(s)*L.length)],t,1)}
 const u=t.su;t.has+=d;t.tit=0;
 for(const m of [t,...canlilar(s)])oku_(s,m,d);
 t.cizgi.push([t.has,t.q+(t.tit?(.1+.016*t.q)*(Math.sin(s.w*9.6)+.6*Math.sin(s.w*20.4+1)):0),u?t.gizli?'gizli':u.k:null]);
 const c=s.canli;
 if(s.iki)s.iki.kul=nufus(s,s.iki.m,s.iki.kul,d);
 if(c){const f=c.q-s.dunya;s.kul=nufus(s,c,s.kul,d);
  if(f<-.4&&!c.eski){c.eski=1;olay(s,'eskidi')}
  const U=Math.pow(s.kul,.62)/AYAR.isi;
  for(const z of ['kaba','dava'])s.isi[z]+=d*c.iz[z]*et(c,'isi')*U*(z==='dava'?.62:1);
  if(s.isi.kaba>=s.esik.kaba){const ham=s.kul*kis(.1+.035*c.iz.kaba,.12,.45),n=ham*et(c,'kayip');olay(s,'rezalet',{iz:c.iz.kaba,kul:s.kul,n,ham,kalkan:kalkan(c)});s.kul-=n;s.isi.kaba=0;s.esik.kaba=ar(()=>rnd(s),.8,1.3)}
  else if(s.isi.dava>=s.esik.dava){s.isi.dava=0;s.esik.dava=ar(()=>rnd(s),.8,1.3);
   s.dava={ceza:Math.max(.8,s.kul*AYAR.ucret*(2.5+1.3*c.iz.dava)),akil:Math.min(c.kat.kitap||0,c.q*.6)};olay(s,'dava',s.dava)}}
 s.kapali=Math.max(0,s.kapali-d);
 s.kasa+=d*gelir(s).net;
 if(!s.yanAcik&&s.canli&&s.kasa<5){s.yanAcik=1;olay(s,'yanAcik',{})}
 if(!s.acik.includes('lic')&&s.acik.includes('kitap')&&(s.odedi||toplam(s)>=260)){kartAc(s,'lic');olay(s,'lisans',{odedi:!!s.odedi})}
 if(s.kasa<0){if(!s.eksi)olay(s,'dip');s.eksi+=d;if(s.eksi>=AYAR.sus)s.bitti='iflas'}else s.eksi=0;
 const L=s.firt[2];if(L.d===2&&s.w>=L.v+6)s.bitti='ayakta';
 if(s.bitti)olay(s,s.bitti);
}
/* Dava: ya ödersin ve kitaplar modelde kalır, ya kitapları unutturursun. */
function davaBitir(s,ode){const D=s.dava;if(!D||(ode&&s.kasa<D.ceza))return false;s.dava=null;
 if(ode){s.kasa-=D.ceza;s.odedi=1;return true}
 for(const m of [...canlilar(s),s.taslak]){if(!m.kat.kitap)continue;const a=Math.min(m.kat.kitap,m.q*.6);m.q-=a;m.kat.kitap=0;m.iz.dava=0;if(m===s.taslak){if(m.su)m.su.q0=Math.max(0,m.su.q0-a);m.cizgi.push([m.has,m.q,null])}}
 return true}
/* yayın sonucu: kaç kullanıcı olur. P verilirse yalnız o pullarla hesaplar (kimin ne kazandırdığını dökmek için) */
function sonucu(s,t,P){const m2={pul:P,tk:t.tk},ilk=!s.canli,C=s.canli?s.canli.q:0,cita=Math.max(s.dunya,C?C+.4:0),m=t.q-cita,doy=1/(1+s.kul/(AYAR.pazar+s.w*AYAR.pazar/30)),il=s.ilgi>0?2.2:1,B=et(m2,'buyu');
 if(ilk)return{tur:m>-.6?'iyi':'eh',cita,m,il,kul:14+(Math.max(0,m)*10+Math.max(0,t.q-2.5)*5)*B};
 if(m<-.9)return{tur:'kotu',cita,m,il,kul:s.kul*(1-Math.min(1,(1-kis(1+m*.07,.6,.93))*et(m2,'kayip')))};
 if(m<.6)return{tur:'eh',cita,m,il,kul:s.kul*1.03+(1.5+Math.max(0,m)*4)*B};
 return{tur:m>2.6?'bomba':'iyi',cita,m,il,kul:s.kul*(1+Math.min(1.9,.05+.05*m+.034*m*m)*doy*il*B)+m*9*il*B}}
function yayinOlur(s){return s.taslak.yeni>0&&!s.bitti&&!s.dava&&!s.miras&&!s.secim}
/* deneme sınavı: şimdi çıksa kaç kişi gelir */
function tahmin(s){const t=s.taslak,k=kisilik(t),P=pullar(Object.assign({},t,{kisi:k})),tk={};for(const p of P)tk[p]=p===t.mir?0:tekrar(s,p);return sonucu(s,{q:t.q,tk},P).kul-s.kul}
function yayinla(s){
 const eskiC=s.canli,t=s.taslak,once=s.kul,onceP=s.canli?gelir(s).kul:0,ilk=!s.canli,onceki=s.canli&&s.canli.kisi,kendi=!!s.canli&&s.canli.q+.4>s.dunya;
 if(t.su){const O=OKU[t.su.k];if(O.iz)t.iz[O.iz]+=O.n*Math.min(1,t.su.x/t.su.hf);t.oku[t.su.k]=(t.oku[t.su.k]||0)+1;t.kat[t.su.k]=(t.kat[t.su.k]||0)+t.q-t.su.q0}
 t.kisi=kisilik(t);t.pul=pullar(t);t.tk={};for(const p of t.pul)t.tk[p]=p===t.mir?0:tekrar(s,p);
 if(s.oto)for(const k in t.olan)s.bilinen[k]=1;
 /* döküm: önce yalnız akıl, sonra pullar birer birer eklenir; toplamı tam olarak sonuca eşittir */
 const R=sonucu(s,t,t.pul),dok=[];let k0=sonucu(s,t,[]).kul,P=[];const akil=k0-once;
 for(const p of t.pul){P=[...P,p];const k=sonucu(s,t,P).kul;dok.push({p,n:t.tk[p],q:t.ver[p]||0,kul:k-k0,para:0});k0=k}
 let u0=1;const kp=R.kul*AYAR.ucret;P=[];for(const d of dok){P=[...P,d.p];const u=et({pul:P,tk:t.tk},'ucret');d.para=kp*(u-u0);u0=u}
 s.kul=R.kul;s.surum++;s.gecmis.push(t.pul);s.canli={q:t.q,kisi:t.kisi,pul:t.pul,tk:t.tk,kafa:t.kafa,oku:t.oku,iz:t.iz,kat:t.kat,olan:t.olan,eski:0,w:s.w,no:s.surum,sira:t.sira,ver:t.ver,yeni:0,tit:0,su:null,mir:t.mir};s.isi.kaba*=.4;s.isi.dava*=.6;
 if(ilk)kartAc(s,'kitap');if(s.surum===2)s.agAcik=1;
 for(const k of IDS)if(k!=='rakip'&&k!=='elle')s.bayat[k]=t.oku[k]?(s.bayat[k]||0)+1:Math.max(0,(s.bayat[k]||0)-1);
 let kalan=0;if(s.ag.cift&&eskiC){eskiC.su=null;const y={m:eskiC,kul:once*KALAN};kalan=y.kul;if(s.iki)s.secim=[y,s.iki];else s.iki=y}
 const o=olay(s,'yayin',{sonuc:R.tur,q:t.q,cita:R.cita,m:R.m,once,kul:s.kul,akil,dok,para:s.kul*AYAR.ucret*et(s.canli,'ucret')-onceP,cizgi:t.cizgi,no:s.surum,iz:Object.assign({},t.iz),oku:Object.assign({},t.oku),kisi:t.kisi,pul:t.pul,kat:Object.assign({},t.kat),kafa:t.kafa,onceki,ilgi:R.il>1,kendi,kalan,mir:t.mir,gizli:t.gizli,sira:t.sira});
 ac(s);if(s.oto)s.taslak.gizli=1;
 if(s.ag.damit){const L=s.canli.pul.filter(p=>p[0]!=='@'&&p!==t.mir&&!KOMBO[p].kotu&&(KOMBO[p].q||Object.keys(KOMBO[p].et).length));if(L.length)s.miras=L}
 return o;
}
if(typeof module!=='undefined')module.exports={AGAC,YAN,RAF,toplam,okunur,konular,arastir,yanIs,geri,geriOlur,mirasAl,kalsin,izinVer,rafKur,yayinOlur,tahmin,mesgul,akiyor,canlilar,bosta,AYAR,OKU,IDS,yeniOyun,adim,okut,yayinla,davaBitir,gelir,kazanc,kisilik,KISI,PUL,etP,tekrar,pullar};
