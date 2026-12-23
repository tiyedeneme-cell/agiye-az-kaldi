/* Fırtına denemesi — motor. Ekrandan bağımsız: botlar da aynı motoru oynar.
   Yazılmış olay yok. Her olay, bir eşiğin aşılmasıdır; olay('patladi', …) diye duyurulur. Para birimi: bin $. */
const AYAR={
 dt:.25,                       // bir adım = çeyrek hafta
 kira:.22, kiraArt:.007, bakim:.18, maas:.45,// haftalık giderler: garaj, makine başı, çalışan başı
 isSen:.7, isEl:.42,            // yan iş: kurucu / çalışan
 kisi:50, ucret:.0125,          // bir makinenin baktığı kullanıcı, kullanıcının haftalık parası
 fiyat:2.6, fiyatArt:.45,      // makine fiyatı, her makineyle biraz artar
 temizSen:.9, temizEl:.75,      // haftada temizlenen pürüz
 haftaSonu:1.5, evGider:6, evGelir:3, evYorgun:30, evUzak:4,
 firtina:[[20,24],[44,50],[70,76]], sicra:[[1.6,2.5],[2.6,3.8],[3.6,5.4]],
 sus:4                         // kasa eksideyken dayanılan hafta
};
function tohum(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ar=(r,a,b)=>a+r()*(b-a), kis=(x,a,b)=>Math.max(a,Math.min(b,x));

function yeniOyun(seed){
 const r=tohum(seed),s={seed,r,w:0,kasa:4,
  mak:[{y:'egit'},{y:'egit'},{y:'egit'}],
  kisi:[{id:'sen',y:'temiz'}],hs:false,ev:70,uzak:0,
  dunya:3,canli:null,kul:0,isi:0,esik:ar(r,.8,1.25),kapali:0,
  taslak:null,surum:0,cita:[],
  firt:AYAR.firtina.map((f,i)=>{const v=ar(r,f[0],f[1]);return{v,soz:v-ar(r,6,11),g:ar(r,...AYAR.sicra[i]),d:0}}),
  ilgi:0,eksi:0,bitti:null,olay:[],gun:[]};
 taslakAc(s);return s;
}
/* Eğitim eğrisi: yükseliş, düzlük, yükseliş… Düzlüğün boyu gizlidir. Sıçramadan önce eğri titrer; bazen boşuna da titrer. */
function taslakAc(s){
 const Q=s.canli?s.canli.q:0,r=s.r;
 s.taslak={x:0,q:Q*.5,bug:0,has:0,evre:[],iz:[[0,Q*.5]],ham:Q*.5};
 evreEkle(s,Q?Q*.93+ar(r,.2,1.1):4+ar(r,0,.8),true);
}
function evreEkle(s,hedef,ilk){
 const t=s.taslak,r=s.r,son=t.evre[t.evre.length-1],bas=son?son.b1:0,q0=son?son.q1:t.ham,q1=hedef;
 const L=6.5*Math.pow(q1/5,1.45)*(ilk?(s.canli?.62:1):.42),P=L/(ilk?1:.42)*(s.surum===0&&ilk?.55:ar(r,.2,1.5));
 const sahte=r()<.25&&P>L*.7?ar(r,.15,.4):0;
 t.evre.push({a:bas,a1:bas+L,b1:bas+L+P,q0,q1,sahte});
}
function egriOku(s){
 const t=s.taslak;let e=t.evre[t.evre.length-1];
 if(t.x>=e.b1){evreEkle(s,e.q1+ar(s.r,1.4,3.8)*(1+e.q1*.035),false);e=t.evre[t.evre.length-1]}
 let h,tit=0;
 if(t.x<e.a1){const k=(t.x-e.a)/(e.a1-e.a);h=e.q0+(e.q1-e.q0)*k*k*(3-2*k)}
 else{const k=(t.x-e.a1)/(e.b1-e.a1);h=e.q1;
  const kal=(e.b1-t.x)/Math.max(.6,hizEgit(s));if(kal<2.2)tit=Math.min(1,(2.2-kal)*1.6);
  else if(e.sahte&&k>e.sahte&&k<e.sahte+.2)tit=.8}
 t.ham=h;const g=s.w/AYAR.dt;t.q=Math.max(0,h+(tit?(.12+.02*h)*tit*(Math.sin(g*2.4)+.6*Math.sin(g*5.1+1)):0));t.tit=tit;
}
const hizEgit=s=>Math.pow(say(s.mak,'egit'),.72)*1.05;
const say=(L,y)=>L.reduce((a,x)=>a+(x.y===y?1:0),0);
const guc=(s,p)=>p.id!=='sen'?1:s.uzak>0?0:(s.hs?AYAR.haftaSonu:1)*(s.ev<AYAR.evYorgun?.5:1);
const makFiyat=s=>AYAR.fiyat+AYAR.fiyatArt*Math.max(0,s.mak.length-3);
const makSatis=s=>makFiyat(s)*.5;
function gelir(s){ // haftalık döküm; ekrandaki sayı da buradan
 const sv=say(s.mak,'hiz'),bak=s.kapali>0?0:Math.min(s.kul,sv*AYAR.kisi);
 let is=0;for(const p of s.kisi)if(p.y==='is')is+=guc(s,p)*(p.id==='sen'?AYAR.isSen:AYAR.isEl);
 const kul=bak*AYAR.ucret,gid=AYAR.kira+AYAR.kiraArt*s.w+s.mak.length*AYAR.bakim+(s.kisi.length-1)*AYAR.maas;
 return{kul,is,gid,net:kul+is-gid,bak,sv};
}
function olay(s,tur,v){const o=Object.assign({tur,w:s.w},v);s.olay.push(o);s.gun.push(o);return o}

function adim(s){
 if(s.bitti)return;
 const d=AYAR.dt,t=s.taslak;s.w+=d;
 /* dünya kendi hızıyla ilerler, öne geçeni kovalar */
 s.dunya+=d*(.055+.0007*s.w+(s.canli?.024*Math.max(0,s.canli.q-s.dunya-1):0));
 for(const f of s.firt){
  if(!f.d&&s.w>=f.soz){f.d=1;olay(s,'soylenti',{n:s.firt.indexOf(f)})}
  if(f.d===1&&s.w>=f.v){f.d=2;s.dunya+=f.g;s.ilgi=5;if(s.canli&&s.canli.q<s.dunya){const n=Math.round(s.kul*Math.min(.35,.08+.06*(s.dunya-s.canli.q)));s.kul-=n;f.kayip=n}olay(s,'firtina',{g:f.g,kayip:f.kayip||0,n:s.firt.indexOf(f),fark:s.canli?s.canli.q-s.dunya:null})}
 }
 s.ilgi=Math.max(0,s.ilgi-d);
 /* 1. ⚙️ havuzu: eğitim */
 const T=say(s.mak,'egit');
 if(T){const once=t.ham;t.x+=d*hizEgit(s);egriOku(s);t.bug+=d*.12+Math.max(0,t.ham-once)*.7;t.has+=d}
 t.iz.push([t.has,t.q]);
 /* 2. 🐞: önce yayındakini, kalan güçle taslağı temizler */
 let g=0;for(const p of s.kisi)if(p.y==='temiz')g+=guc(s,p)*(p.id==='sen'?AYAR.temizSen:AYAR.temizEl);g*=d;
 if(s.canli){const a=Math.min(g,s.canli.bug);s.canli.bug-=a;g-=a}
 t.bug=Math.max(0,t.bug-g);
 /* kullanıcılar */
 if(s.canli){
  const G=gelir(s),disari=s.kul-Math.min(s.kul,G.sv*AYAR.kisi),f=s.canli.q-s.dunya,once=s.kul;
  const doy=1/(1+s.kul/(700+s.w*22));
  let hiz=f>0?Math.min(.13,.032*f+.02)*doy*1.3:Math.max(-.17,.04*f);
  s.kul+=d*(s.kul*hiz+(f>0?1.2:0)-disari*.22);
  s.kul=Math.max(0,s.kul);
  s.sira=disari;
  if(s.kul>once)s.canli.bug+=(s.kul-once)*.011;
  s.canli.bug+=d*.03;
  /* 🐞 × 👥 ısınır, eşikte patlar */
  s.isi+=d*s.canli.bug*Math.pow(s.kul,.62)/150;if(s.canli.bug<.4)s.isi=Math.max(0,s.isi-d*.12);
  if(s.isi>=s.esik){const k=kis(.12+.028*s.canli.bug,.12,.42),n=Math.round(s.kul*k);olay(s,'patladi',{bug:s.canli.bug,kul:s.kul,n});
   s.kul-=n;s.canli.bug*=.45;s.isi=0;s.esik=ar(s.r,.8,1.25);s.kapali=1}
  if(disari>s.kul*.12&&disari>8){if(!s.siraD){s.siraD=1;olay(s,'sira',{n:Math.round(disari)})}}else if(disari<1)s.siraD=0;
  if(f<-.4&&!s.canli.eski){s.canli.eski=1;olay(s,'eskidi',{})}
 }
 s.kapali=Math.max(0,s.kapali-d);
 /* ev */
 if(s.uzak>0){s.uzak-=d;s.ev=Math.min(100,s.ev+d*11);if(s.uzak<=0){s.uzak=0;olay(s,'dondu',{})}}
 else{const y=s.ev<AYAR.evYorgun;s.ev=kis(s.ev+d*(s.hs?-AYAR.evGider:AYAR.evGelir),0,100);
  if(!y&&s.ev<AYAR.evYorgun)olay(s,'yorgun',{});
  if(s.ev<=0){s.uzak=AYAR.evUzak;s.hs=false;olay(s,'gitti',{})}}
 /* kasa */
 s.kasa+=d*gelir(s).net;
 if(s.kasa<0){if(!s.eksi)olay(s,'dip',{});s.eksi+=d;if(s.eksi>=AYAR.sus)s.bitti='iflas'}else s.eksi=0;
 const L=s.firt[s.firt.length-1];if(L.d===2&&s.w>=L.v+6)s.bitti='ayakta';
 if(s.bitti)olay(s,s.bitti,{});
}
/* 3. 📢 beklenti: çıta, dünyanın yeri ile kendi rekorundan yüksek olanı */
function yayinla(s){
 const t=s.taslak,q=t.q,once=s.kul,C=s.canli?s.canli.q:0,cita=Math.max(s.dunya,C?C+.4:0),m=q-cita,ilk=!s.canli;
 const doy=1/(1+s.kul/(500+s.w*30)),il=s.ilgi>0?2.2:1;let tur;
 if(ilk)s.kul=12+Math.max(0,m)*10+Math.max(0,q-3)*4,tur=m>-.6?'iyi':'eh';
 else if(m<-.9){tur='kotu';s.kul*=kis(1+m*.07,.6,.93)}
 else if(m<.6){tur='eh';s.kul*=1.03}
 else{tur=m>2.6?'bomba':'iyi';s.kul=s.kul*(1+Math.min(1.9,.05+.05*m+.034*m*m)*doy*il)+m*9*il}
 const kir=t.bug;s.surum++;
 s.canli={q:Math.max(q,0),bug:t.bug+(s.canli?s.canli.bug*.3:0),eski:0,w:s.w,no:s.surum};
 s.isi*=.4;const has=t.has,iz=t.iz;s.cita.push({w:s.w,q,cita});
 const o=olay(s,'yayin',{sonuc:tur,q,cita,m,kir,once,kul:s.kul,has,iz,no:s.surum,kendi:C&&C+.4>s.dunya,ilgi:il>1});
 taslakAc(s);return o;
}
function makineAl(s){const f=makFiyat(s);if(s.kasa<f||s.bitti)return false;s.kasa-=f;s.mak.push({y:'egit'});return true}
function makineSat(s){if(s.mak.length<2||s.bitti)return false;s.kasa+=makSatis(s);const i=s.mak.map(m=>m.y).lastIndexOf('egit');s.mak.splice(i>=0&&say(s.mak,'egit')>1?i:s.mak.length-1,1);return true}
function kisiAl(s){if(s.kasa<AYAR.maas*2||s.bitti||s.kisi.length>=7)return false;s.kisi.push({id:'e'+(s.sayac=(s.sayac||0)+1),y:'temiz'});return true}
function kisiCikar(s){if(s.kisi.length<2||s.bitti)return false;s.kasa-=AYAR.maas*2;s.kisi.pop();return true}
if(typeof module!=='undefined')module.exports={AYAR,yeniOyun,adim,yayinla,makineAl,makineSat,kisiAl,kisiCikar,gelir,say,makFiyat,makSatis};
