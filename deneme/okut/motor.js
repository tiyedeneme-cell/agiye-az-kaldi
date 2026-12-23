/* "Ne okutalım?" denemesi — motor. Ekrandan bağımsız: botlar da aynı motoru oynar.
   Tek karar var: sıradakini okut ya da yayınla. Model ne okuduysa odur; okuduğu geri alınmaz.
   Makine ve çalışan burada yok: onlar asıl oyunun başka mekanikleri. Para birimi: bin $. */
const AYAR={
 dt:.25,kasa:6,kira:.12,kiraArt:.036,ucret:.011,
 isi:500,pazar:90,kovala:.03,kafa:6.5,kafaArt:.3,                    // sıfırdan başlanan modelin kafası, dünya ilerledikçe büyür
 sicra:.3,                    // birbirini tamamlayan iki okuma buluşunca
 firtina:[[20,24],[44,50],[70,76]],guc:[[1.6,2.5],[2.6,3.8],[3.6,5.4]],vur:.22,eri:.05,sus:4
};
/* hf: süre, q: boş kafanın ne kadarını doldurduğu, doy: aynısı tekrar okununca kalan pay, iz: bıraktığı iz */
const OKU={
 viki:{hf:3,q:.32,doy:.25},
 forum:{hf:2,q:.32,doy:.62,iz:'kaba',n:2},
 dizi:{hf:2,q:.22,doy:.6},
 kitap:{hf:3,q:.34,doy:.55,iz:'dava',n:2.2},
 rakip:{hf:1,q:0,doy:1,iz:'kopya',n:1},
 elle:{hf:2,q:.06,doy:.6,para:.5}
};
const IDS=Object.keys(OKU);
/* Kişilik: aklının en az %42'si nereden geldiyse o. Yayındaki modelin kişiliği kuralları değiştirir. */
const KISI={viki:{isi:.15},forum:{buyu:2.2},dizi:{kayip:.15},kitap:{ucret:1.8,buyu:.55},rakip:{buyu:.8}};
function kisilik(m){let top=0,b=null;for(const k in m.kat){top+=m.kat[k];if(k!=='elle'&&(!b||m.kat[k]>m.kat[b]))b=k}return b&&top>0&&m.kat[b]/top>=.42?b:null}
const et=(m,k)=>{const p=m&&KISI[m.kisi];return p&&p[k]!=null?p[k]:1};
function rnd(s){s.rs=s.rs+0x6D2B79F5|0;const a=s.rs;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296} // durum s içinde: oyun kopyalanabilir
const ar=(r,a,b)=>a+r()*(b-a),kis=(x,a,b)=>Math.max(a,Math.min(b,x));
const cift=(a,b)=>[a,b].sort().join('+');
function yeniOyun(seed){
 const R={rs:seed|0},r=()=>rnd(R),s={seed,rs:0,w:0,kasa:AYAR.kasa,dunya:3,canli:null,kul:0,surum:0,ilgi:0,eksi:0,kapali:0,bitti:null,olay:[],gun:[],isi:{kaba:0,dava:0},esik:{kaba:ar(r,.8,1.3),dava:ar(r,.8,1.3)},carp:{},es:{},bilinen:{},son:{},acik:['viki','forum','dizi'],dava:null,
  firt:AYAR.firtina.map((f,i)=>{const v=ar(r,f[0],f[1]);return{v,soz:v-ar(r,6,11),g:ar(r,...AYAR.guc[i]),d:0}})};
 for(const k of IDS)s.carp[k]=ar(r,.75,1.3);
 /* her oyunda birbirini tamamlayan üç çift; biri baştaki üç okumanın içinde */
 const ilk=[['viki','forum'],['viki','dizi'],['forum','dizi']][Math.floor(r()*3)],ust=[['viki','kitap'],['forum','kitap'],['dizi','kitap']][Math.floor(r()*3)],el=['viki','forum','dizi','kitap'][Math.floor(r()*4)];
 for(const [a,b] of [ilk,ust,[el,'elle']])s.es[cift(a,b)]=1;
 s.rs=R.rs;ac(s);return s;
}
const esler=(s,k)=>IDS.filter(o=>o!==k&&s.es[cift(o,k)]);
function ac(s){s.taslak={q:0,kafa:AYAR.kafa+AYAR.kafaArt*s.w,oku:{},iz:{kaba:0,dava:0,kopya:0},kat:{},sic:{},has:0,cizgi:[[0,0,null]],su:null,yeni:0,tit:0}}
function kazanc(s,k){const t=s.taslak,O=OKU[k];
 if(k==='rakip')return t.oku.rakip?0:Math.max(0,s.dunya*.9-t.q);
 return O.q*s.carp[k]*Math.max(0,t.kafa-t.q)*Math.pow(O.doy,t.oku[k]||0)}
function okut(s,k){
 const t=s.taslak,O=OKU[k];if(s.bitti||t.su||s.dava||!s.acik.includes(k)||(O.para&&s.kasa<O.para)||kazanc(s,k)<.12)return false;
 if(O.para)s.kasa-=O.para;
 const g=kazanc(s,k);let sic=0,es=null;
 for(const o of esler(s,k))if(t.oku[o]&&!t.sic[cift(o,k)]){t.sic[cift(o,k)]=1;sic+=AYAR.sicra*Math.max(0,t.kafa-t.q-g-sic);es=o}
 /* titreme: okuduğunun bir eşi var ama henüz okunmadı */
 const eksik=esler(s,k).some(o=>!t.oku[o]);
 t.su={k,x:0,hf:O.hf,q0:t.q,g,sic,es,eksik};return true;
}
function gelir(s){const kul=s.kapali>0?0:s.kul*AYAR.ucret*et(s.canli,'ucret'),gid=AYAR.kira+AYAR.kiraArt*s.w;return{kul,gid,net:kul-gid}}
function olay(s,tur,v){const o=Object.assign({tur,w:s.w},v);s.olay.push(o);s.gun.push(o);return o}
function adim(s){
 if(s.bitti||s.dava)return;const d=AYAR.dt,t=s.taslak;s.w+=d;
 s.dunya+=d*(.055+.0007*s.w+(s.canli?AYAR.kovala*Math.max(0,s.canli.q-s.dunya-1):0));
 for(const f of s.firt){const n=s.firt.indexOf(f);
  if(!f.d&&s.w>=f.soz){f.d=1;olay(s,'soylenti',{n})}
  if(f.d===1&&s.w>=f.v){f.d=2;s.dunya+=f.g;s.ilgi=5;let kay=0,kop=0;
   if(s.canli){kop=s.canli.iz.kopya;const fark=s.dunya-s.canli.q;if(fark>0||kop){kay=Math.round(s.kul*Math.min(.7,((fark>0?AYAR.vur+AYAR.vur*.5*fark:0)+(kop?.22:0))*et(s.canli,'kayip')));s.kul-=kay}}
   if(n===0&&!s.acik.includes('rakip')){s.acik.push('rakip')}
   olay(s,'firtina',{n,kayip:kay,kopya:kop>0})}}
 s.ilgi=Math.max(0,s.ilgi-d);
 const u=t.su;t.has+=d;t.tit=0;
 if(u){u.x+=d;const k=Math.min(1,u.x/u.hf),e=k*k*(3-2*k),z=u.sic?Math.max(0,(k-.7)/.3):0;
  t.q=u.q0+u.g*e+u.sic*z*z;
  if(u.eksik&&k>.45)t.tit=1;
  if(k>=1){t.q=u.q0+u.g+u.sic;t.oku[u.k]=(t.oku[u.k]||0)+1;t.kat[u.k]=(t.kat[u.k]||0)+u.g+u.sic;t.yeni++;t.tit=0;const O=OKU[u.k];
   if(O.iz)t.iz[O.iz]+=O.n;if(u.k==='elle'){t.iz.kaba*=.35;if(s.canli)s.canli.iz.kaba*=.6}
   s.son[u.k]=u.g;if(u.es)s.bilinen[cift(u.es,u.k)]=1;
   t.su=null;olay(s,'okudu',{k:u.k,g:u.g,sic:u.sic,es:u.es,eksik:u.eksik&&!u.sic})}}
 t.cizgi.push([t.has,t.q+(t.tit?(.1+.016*t.q)*(Math.sin(s.w*9.6)+.6*Math.sin(s.w*20.4+1)):0),u?u.k:null]);
 const c=s.canli;
 if(c){const f=c.q-s.dunya,doy=1/(1+s.kul/(AYAR.pazar+s.w*AYAR.pazar/30)),B=et(c,'buyu');
  const h=f>0?Math.min(.13,.032*f+.02)*doy*1.3*B:Math.max(-AYAR.eri*4.2,AYAR.eri*f)*et(c,'kayip');
  s.kul=Math.max(0,s.kul+d*(s.kul*h+(f>0?1.2:0)));
  if(f<-.4&&!c.eski){c.eski=1;olay(s,'eskidi')}
  const U=Math.pow(s.kul,.62)/AYAR.isi;
  for(const z of ['kaba','dava'])s.isi[z]+=d*c.iz[z]*et(c,'isi')*U*(z==='dava'?.62:1);
  if(s.isi.kaba>=s.esik.kaba){const n=Math.round(s.kul*kis(.1+.035*c.iz.kaba,.12,.45)*et(c,'kayip'));olay(s,'rezalet',{iz:c.iz.kaba,kul:s.kul,n});s.kul-=n;s.isi.kaba=0;s.esik.kaba=ar(()=>rnd(s),.8,1.3)}
  else if(s.isi.dava>=s.esik.dava){s.isi.dava=0;s.esik.dava=ar(()=>rnd(s),.8,1.3);
   s.dava={ceza:Math.max(.8,s.kul*AYAR.ucret*(2.5+1.3*c.iz.dava)),akil:Math.min(c.kat.kitap||0,c.q*.6)};olay(s,'dava',s.dava)}}
 s.kapali=Math.max(0,s.kapali-d);
 s.kasa+=d*gelir(s).net;
 if(s.kasa<0){if(!s.eksi)olay(s,'dip');s.eksi+=d;if(s.eksi>=AYAR.sus)s.bitti='iflas'}else s.eksi=0;
 const L=s.firt[2];if(L.d===2&&s.w>=L.v+6)s.bitti='ayakta';
 if(s.bitti)olay(s,s.bitti);
}
/* Dava: ya ödersin ve kitaplar modelde kalır, ya kitapları unutturursun. */
function davaBitir(s,ode){const D=s.dava;if(!D||(ode&&s.kasa<D.ceza))return false;s.dava=null;
 if(ode){s.kasa-=D.ceza;return true}
 for(const m of [s.canli,s.taslak]){if(!m.kat.kitap)continue;const a=Math.min(m.kat.kitap,m.q*.6);m.q-=a;m.kat.kitap=0;m.iz.dava=0;if(m===s.taslak){if(m.su)m.su.q0=Math.max(0,m.su.q0-a);m.cizgi.push([m.has,m.q,null])}}
 return true}
function yayinla(s){
 const t=s.taslak,q=t.q,once=s.kul,C=s.canli?s.canli.q:0,cita=Math.max(s.dunya,C?C+.4:0),m=q-cita,ilk=!s.canli;
 if(t.su){t.q=q;const O=OKU[t.su.k];if(O.iz)t.iz[O.iz]+=O.n*Math.min(1,t.su.x/t.su.hf);t.oku[t.su.k]=(t.oku[t.su.k]||0)+1;t.kat[t.su.k]=(t.kat[t.su.k]||0)+q-t.su.q0}
 const doy=1/(1+s.kul/(AYAR.pazar+s.w*AYAR.pazar/30)),il=s.ilgi>0?2.2:1,kisi=kisilik(t),B=et({kisi},'buyu'),onceki=s.canli&&s.canli.kisi;let tur;
 if(ilk){s.kul=14+Math.max(0,m)*10*B+Math.max(0,q-2.5)*5;tur=m>-.6?'iyi':'eh'}
 else if(m<-.9){tur='kotu';s.kul*=1-(1-kis(1+m*.07,.6,.93))*et({kisi},'kayip')}
 else if(m<.6){tur='eh';s.kul*=1.03}
 else{tur=m>2.6?'bomba':'iyi';s.kul=s.kul*(1+Math.min(1.9,.05+.05*m+.034*m*m)*doy*il*B)+m*9*il}
 s.surum++;s.canli={q,kisi,kafa:t.kafa,oku:t.oku,iz:t.iz,kat:t.kat,sic:t.sic,eski:0,w:s.w,no:s.surum};s.isi.kaba*=.4;s.isi.dava*=.6;
 if(ilk)s.acik.push('kitap');if(s.surum===2)s.acik.push('elle');
 const o=olay(s,'yayin',{sonuc:tur,q,cita,m,once,kul:s.kul,cizgi:t.cizgi,no:s.surum,iz:Object.assign({},t.iz),oku:Object.assign({},t.oku),kisi,kat:Object.assign({},t.kat),kafa:t.kafa,onceki,ilgi:il>1,kendi:C&&C+.4>s.dunya});
 ac(s);return o;
}
if(typeof module!=='undefined')module.exports={AYAR,OKU,IDS,yeniOyun,adim,okut,yayinla,davaBitir,gelir,kazanc,cift,esler,kisilik,KISI};
