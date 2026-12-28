/* "Şerit" — kural burada, ekran yok.
   Eğitim = modelin soldan sağa yediği boncuk dizisi. Boncuk: {k:renk, v:değer}. Şirketteki her şey yalnız bu diziye dokunur. */
'use strict';
const AYAR={kasa:7,boy:12,boyB:6,od:2.1,es:10,iseB:1.2,gider:1.8,giderS:.5,giderK:.45,giderB:1.34,mus:[[.7,.5],[1,1],[1.5,2]],renk:{f:.75,v:.5,d:1.8,k:1.8},satK:3,itb:.012,sunF:2.6,sunB:2.2,zamF:2.2,zamB:2.4,dunya:44,dunyaB:1.48,dunyaA:1.012,ist:400,tabF:3,tabB:1.9,sez:5,sezK:3,yuk:1,melis:.25,
 /* mekanikler: el = durak başına hamle, pen = rakibin gördüğü yer, rs = kaç boncukta bir uzanır, enf = mekanik açıkken akıl ne kadar şişer (rakip o kadar büyük, boncuk o kadar ucuz) */
 el:2,pen:8,rs:5,enf:{huy:1,kay:1,rak:1}};
const RENKLER=['f','v','d','k']; /* forum, vikipedi, dizi, kitap; s = sarı, renksiz */
const DEG={f:1,v:1,d:1,k:2,s:3};
/* Havuz: her birinin tek kuralı var. r = rengi, sv = kaçıncı zam, f = işe alma bedeli, ilk = garaja ilk gelenlerden olabilir.
   Her renkte bir köprü var (3 taneden sonra başka renk ekler): turuncu → mor → mavi → pembe → turuncu. */
const EKIP={
 nuri:{r:'f',f:4,mx:4,ilk:1},   /* her üç turuncuda bir, sıradaki ×(2+sv) */
 tulay:{r:'f',f:5,mx:3,ilk:1},  /* şeridin ilk yarısında turuncular ×(1+sv) */
 berk:{r:'f',f:5,mx:3,ilk:1},   /* her üç turuncuda (1+sv) turuncu daha */
 ozan:{r:'f',f:5,mx:3,ko:'k'},
 defne:{r:'k',f:4,mx:4,ilk:1},  /* mordan sonra gelen ×(1+sv) */
 sabri:{r:'k',f:5,mx:4,ilk:1},  /* mor, araya giren her boncuk için bir kat büyür, en çok ×(1+sv) */
 peri:{r:'k',f:5,mx:4,ilk:1},   /* her üçüncü mordan sonra (2+sv) boncuk ×2 */
 hikmet:{r:'k',f:5,mx:3,ko:'v'},
 elif:{r:'v',f:4,mx:4,ilk:1},   /* mavinin yükü ×(1+sv) */
 suat:{r:'v',f:6,mx:3,ilk:1},   /* her beş mavide sv sarı ekler */
 tarik:{r:'v',f:6,mx:4,ilk:1},  /* her dört mavide sıradaki sekiz boncuk büyür */
 sevim:{r:'v',f:5,mx:3,ko:'d'},
 zeynep:{r:'d',f:4,mx:3,ilk:1}, /* pembeden sonra gelen başka renk pembeye döner ve ×(1+sv) */
 melis:{r:'d',f:5,mx:4,ilk:1},  /* her pembe son boncuğu büyütür */
 gonul:{r:'d',f:5,mx:3,ilk:1},  /* her dördüncü pembe sıradaki (1+sv) boncuğu pembeye boyar */
 caner:{r:'d',f:5,mx:3,ko:'f'},
 bora:{f:6,mx:4},   /* aynı renkten üst üste üçüncü ×(1+sv) */
 hans:{f:6,mx:4},   /* her sekizinci ×(2+2sv) */
 lin:{f:7,mx:3},    /* her (7−sv)inci boncuk bir daha gelir */
 selma:{f:6,mx:4},  /* dört rengin dördü de geçince sıradaki ×(3+2sv) */
 usta:{f:3,mx:4}    /* eski modelin: her sekizinciden sonra kendi renginden bir boncuk */
};
const EKS=Object.keys(EKIP),HAVUZ=EKS.filter(k=>k!=='usta');
const koltuk=s=>[3,3,4,4,5,5,6,6][Math.min(7,s.sunucu)];
const zar=s=>{s.t=(s.t+0x6D2B79F5)|0;let x=Math.imul(s.t^s.t>>>15,1|s.t);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
const sec=(s,L)=>L[Math.floor(zar(s)*L.length)],kar=(s,L)=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=Math.floor(zar(s)*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};

function yeniOyun(t){const s={mk:{},t:t|0,no:0,kasa:AYAR.kasa,itb:0,sunucu:0,ekip:{},iz:{},tab:{f:0,v:0,d:0,k:0},tl:{f:0,v:0,d:0,k:0},gr:{},modeller:[],aday:[],mus:[],T:null,bitti:null,kac:0};s.bas=RENKLER.map(r=>sec(s,HAVUZ.filter(k=>EKIP[k].ilk&&EKIP[k].r===r)));musteri(s);return s}
/* garaja ilk gelen: her renkten bir kişi kapıda, biri oturur */
function basSec(s,k){s.ekip[k]=1;s.ana=EKIP[k].r;musteri(s)}
/* tekliflerin gücü şirketle büyür */
const guc=s=>Math.floor((s.sunucu+Object.values(s.ekip).reduce((a,b)=>a+b,0))/3);
/* boncuk değeri: tab = olaydan gelen artı, tl = satın alınan kademe. Her kademe aynı miktarı ekler. */
const kdeg=(s,k,l)=>(DEG[k]+s.tab[k])*(1+l);
const deger=(s,k)=>k==='s'?Math.round(4*(1+guc(s)*.2)*RENKLER.reduce((a,r)=>a+deger(s,r),0)/5):kdeg(s,k,s.tl[k]);
/* teklifle gelen boncuğun değeri ve küçük artı */
const bv=(s,k)=>Math.max(deger(s,k)+1,Math.round(deger(s,k)*(1.5+guc(s)*.2))),art=(s,k,x=.5)=>Math.max(1,Math.round(deger(s,k)*x));
const bedV=(s,k)=>bv(s,k)+deger(s,k);
const boy=s=>AYAR.boy+AYAR.boyB*s.sunucu;
/* Üç müşteri: her biri tek rengin parasını verir. Bütün akıl ise yorumlara, oradan itibara gider. Akıl her modelde ucuzlar. */
const enf=s=>Object.keys(AYAR.enf).reduce((a,k)=>a*(s.mk[k]?AYAR.enf[k]:1),1);
/* Sipariş: müşteri kendi renginden ilk eşiği görünce bir kere öder, sayı her katlandığında bir daha. Üstü açık.
   Akıl katlanarak, para adım adım büyür: dev kombo her zaman para, ama bir dev kombo oyunu bitirmez.
   b = bir adımın parası, h = ilk eşik çarpanı (büyük müşteri çok öder, geç başlar) */
const kat=s=>1+AYAR.itb*s.itb,taban=s=>AYAR.od*Math.pow(AYAR.giderB,s.no)*kat(s);
const zor=s=>Math.pow(AYAR.dunyaB,s.no)*Math.pow(AYAR.dunyaA,s.no*s.no);
const adimF=(s,m)=>taban(s)*m.b,yuv=v=>{const o=Math.pow(10,Math.max(0,Math.floor(Math.log10(v))-1));return Math.max(1,Math.round(v/o)*o)},esik=(s,m)=>yuv(AYAR.es*zor(s)*m.h*AYAR.renk[m.k]);
const adim=(s,m,x)=>{const e=esik(s,m);return x<e?0:Math.floor(Math.log2(x/e)+1e-9)+1};
/* senin rengini isteyen bir müşteri hep vardır */
function musteri(s){let R=kar(s,RENKLER).slice(0,3);if(s.ana&&!R.includes(s.ana))R[Math.floor(zar(s)*3)]=s.ana;{const B=kar(s,AYAR.mus);s.mus=R.map((k,i)=>({k,b:B[i][0],h:B[i][1],ad:Math.floor(zar(s)*3)}))}}

function serit(s,a,b){const L=boy(s),D=RENKLER.filter(k=>k!==a&&k!==b),B=[];for(let i=0;i<L;i++){const k=i<Math.round(L*.38)?a:i<Math.round(L*.72)?b:D[i%2];B.push({k,v:deger(s,k)})}
 /* forum boldur: seçilirse şerit uzar */
 if(a==='f'||b==='f')for(let i=0;i<Math.round(L*(a==='f'?.3:.2));i++)B.push({k:'f',v:deger(s,'f')});return kar(s,B)}
/* m: anlaşılan müşteri. Baştan seçilir, sonra dönülmez. */
function basla(s,a,b,m){const kalan=serit(s,a,b);s.T={a,b,m,kalan,akil:0,renk:{f:0,v:0,d:0,k:0},n:0,sari:0,c:{},ara:0,w:0,gor:{},sonK:0,sonD:0,seri:0,sr:null,gecen:0,durak:0,dm:elVar(s)?2:3,ilk:kalan.length,ek:{},katki:{},sonraki:Math.round(kalan.length/(elVar(s)?3:4)),son:0};return s.T}
const lider=T=>RENKLER.reduce((a,b)=>T.renk[b]>T.renk[a]?b:a);

/* rengin karındaki payı; sarı renksizdir, payı bozmaz */
const pay=(T,k)=>{const t=RENKLER.reduce((a,r)=>a+T.renk[r],0);return t?T.renk[k]/t:0};

/* Bir boncuk ye. Dönen liste, zıplayanları ve ne yaptıklarını söyler. */
const KAC={nuri:3,berk:3,ozan:3,peri:3,hikmet:3,suat:5,tarik:4,sevim:3,gonul:4,caner:3};
function ye(s){const T=s.T,E=s.ekip,b=T.kalan.shift(),ham=b.v,z=[],sv=k=>(E[k]||0)+(E[k]&&T.ek[k]||0),taze=b.n!=null?b.n:b.ek?0:1,say1=taze?1:0;T.n++;T.gecen+=taze;const kt=(k,v)=>T.katki[k]=(T.katki[k]||0)+v;if(b.kim)kt(b.kim,b.v); /* katkı: kim ne kadar akıl getirdi */
 const x=(k,m)=>{if(m<=1)return;kt(k,b.v*(m-1));b.v*=m;z.push([k,'×'+m])};
 /* rengi sayan: kaçıncı kez doldu */
 const dol=(k,n=1)=>{const c=T.c[k]||0;T.c[k]=c+n;return Math.floor((c+n)/KAC[k])-Math.floor(c/KAC[k])};
 const ozk=b.k;if(E.zeynep&&T.sonD&&b.k!=='d'&&b.k!=='s'){b.k='d';x('zeynep',1+sv('zeynep'))}
 if(E.defne&&T.sonK)x('defne',1+sv('defne'));
 if(E.peri&&T.w>0){T.w--;x('peri',2)}
 if(T.nu){T.nu=0;x('nuri',2+sv('nuri'))}
 if(b.k==='f'){if(E.nuri&&dol('nuri'))T.nu=1;if(E.tulay&&T.gecen<=T.ilk/2)x('tulay',1+sv('tulay'))}
 if(b.k==='k'){if(E.sabri)x('sabri',1+Math.min(T.ara,sv('sabri')));T.ara=0}else T.ara++;
 if(b.k==='d'){const c=T.c.sez||0;T.c.sez=c+1;if((c+1)%AYAR.sez===0)x('final',AYAR.sezK)}
 if(E.selma){if(RENKLER.every(r=>T.gor[r])){T.gor={};x('selma',3+2*sv('selma'))}T.gor[b.k]=1}
 T.seri=b.k===T.sr?T.seri+1:1;T.sr=b.k;
 if(E.bora&&!s.mk.kay&&T.seri%3===0)x('bora',1+sv('bora'));
 if(E.hans&&T.n%8===0)x('hans',2+2*sv('hans'));
 /* damak: kendi huyunun rengi iki kat, tersi tükürülür */
 const tad=damak(s,b.k);if(tad>0)b.v*=2;if(tad<0){T.tuk=(T.tuk||0)+b.v}else{T.akil+=b.v;if(b.k!=='s')T.renk[b.k]+=b.v;else T.sari+=b.v}T.sonK=b.k==='k';T.sonD=ozk==='d';
 const ekle=(k,v,kim,n=1)=>{if(T.n+T.kalan.length>AYAR.ist)return;for(let i=0;i<n;i++)T.kalan.unshift({k,v,ek:1,kim});z.push([kim,'+'+n,k])};
 const buyut=(kim,L,v)=>{if(!L.length)return;L.forEach(q=>q.v+=v);kt(kim,L.length*v);z.push([kim,'+'+v,b.k])};
 /* Vikipedi yüklenir: her mavi, değerini sıradaki başka renge de verir. Hep mavi giden şeritte verecek kimse yoktur. */
 if(b.k==='v'){const q=T.kalan.find(y=>y.k!=='v');if(q){const v=Math.max(1,Math.round(b.v*AYAR.yuk)),n=sv('elif');q.v+=v*(1+n);if(n){kt('elif',v*n);z.push(['elif','+'+v*n,'v'])}else z.push(['yuk','+'+v,'v'])}
  if(E.tarik){const q=dol('tarik');if(q)buyut('tarik',T.kalan.slice(0,8),art(s,'v')*sv('tarik')*q)}
  if(E.suat){const q=dol('suat',say1);if(q)ekle('s',deger(s,'s'),'suat',q*sv('suat'))}}
 if(b.k==='d'){if(E.melis&&T.kalan.length){const v=Math.max(1,Math.round(b.v*AYAR.melis*sv('melis')));T.kalan.at(-1).v+=v;T.fin=(T.fin||0)+v;kt('melis',v);z.push(['melis','+'+v,'d'])}
  if(E.gonul&&dol('gonul')){const L=T.kalan.filter(q=>q.k!=='s').slice(0,1+sv('gonul')).filter(q=>q.k!=='d');L.forEach(q=>q.k='d');if(L.length)z.push(['gonul','+'+L.length,'d'])}}
 if(E.peri&&b.k==='k'&&dol('peri'))T.w=2+sv('peri');
 if(E.berk&&b.k==='f'){const q=dol('berk',say1);if(q)ekle('f',deger(s,'f'),'berk',q*(1+sv('berk')))}
 for(const k of ['ozan','hikmet','sevim','caner'])if(E[k]&&b.k===EKIP[k].r){const q=dol(k),n=sv(k),y=EKIP[k].ko;if(q)ekle(y,deger(s,y)*(1+n),k,q*Math.min(2,n))}
 if(E.lin&&T.n%(7-sv('lin'))===0)ekle(b.k,ham,'lin');
 if(E.usta&&T.n%8===0&&s.usta)ekle(s.usta.k,ustaV(s,sv('usta')),'usta');
 return{b,z,tad}}
const ustaV=(s,n)=>deger(s,s.usta.k)*(2+n);
/* şeritte görünen pembelerden hangisi sezon finali olacak */
function finaller(s){const T=s.T,R=new Set();let c=T.c&&T.c.sez||0;for(const b of T.kalan)if(b.k==='d'&&++c%AYAR.sez===0)R.add(b);return R}
const TERS={f:'k',k:'f',v:'d',d:'v'};
/* 1 sever, −1 tükürür, 0 fark etmez */
const damak=(s,k)=>{const T=s.T;if(!s.mk.huy||k==='s'||!RENKLER.some(r=>T.renk[r]))return 0;const l=lider(T);return k===l?1:TERS[l]===k?-1:0};

/* Kaynaşma: yan yana üç ya da daha çok aynı renk tek boncuk olur; toplamın üstüne her biri için bir taban değer daha eklenir (2+2+2 → 12). Dev boncuk kendi kendini katlamaz. Bir adım yapar, yaptığını söyler. */
function kaynas(s){const T=s.T,L=T.kalan;if(!s.mk.kay)return null;for(let i=0;i<L.length;){let j=i;while(j<L.length&&L[j].k===L[i].k)j++;if(j-i>2){const B=L.slice(i,j),sv=s.ekip.bora||0,top=B.reduce((a,b)=>a+b.v,0),taz=B.length*deger(s,B[0].k),art_=taz*(1+sv),b={k:B[0].k,v:top+art_,n:B.reduce((a,b)=>a+(b.n!=null?b.n:b.ek?0:1),0),kay:1};if(B[0].id)b.id=B[0].id;if(B.some(x=>x.hd))b.hd=1;L.splice(i,j-i,b);if(sv)T.katki.bora=(T.katki.bora||0)+taz*sv;T.kay=(T.kay||0)+1;return{i,n:j-i,b,sv:taz*sv}}i=j}return null}
/* Rakip: gördüğü yerdeki en büyük boncuğa göz koyar, sayacı bitince kapar. Önce sen yersen ıskalar. */
function hedefBak(s){const T=s.T,L=T.kalan;if(!s.mk.rak||!L.length)return;let v=0;for(const b of L)if(b.hd){if(v)delete b.hd;v=1}if(v)return;let i=0;L.slice(0,AYAR.pen).forEach((b,j)=>{if(b.v>=L[i].v)i=j});L[i].hd=1;T.rs=AYAR.rs}
function rakipAdim(s,b){const T=s.T;if(!s.mk.rak)return null;if(b.hd){hedefBak(s);return{iska:1}}if(!T.kalan.length||--T.rs>0)return null;const i=T.kalan.findIndex(x=>x.hd);let c=null;if(i>=0){c=T.kalan.splice(i,1)[0];T.cal=(T.cal||0)+c.v}hedefBak(s);return c?{cal:c,i}:null}
const otur=s=>{while(kaynas(s));hedefBak(s)};
/* bir boncuğun bütün sonucu (ekran bunu parça parça oynatır) */
function tam(s){const y=ye(s);while(kaynas(s));rakipAdim(s,y.b);otur(s);return y}
const elVar=s=>!!(s.mk.kay||s.mk.huy||s.mk.rak);
/* elini sür: i'deki boncuğu j'ye koy */
function tasi(s,i,j){const L=s.T.kalan;L.splice(j,0,L.splice(i,1)[0])}
const durakMi=T=>T.durak<T.dm&&T.kalan.length&&T.gecen>=T.sonraki;

/* ---- Teklifler: hepsi şirketten gelir ---- */
const say=(T,k)=>T.kalan.filter(b=>b.k===k).length;
const TEK={
 /* r: o renkten biri ekipteyse gelir. kir = büyütür ama rengi bozar */
 bedava:{kim:'kaan',kir:1,u:T=>1,y:(s,T)=>serp(T,T.bed,cok(T),bedV(s,T.bed))},
 fikile:{r:'f',kir:1,rn:'f',u:T=>say(T,'f')>1,y:(s,T)=>{T.kalan=T.kalan.flatMap(b=>b.k==='f'?[b,{...b,ek:1}]:[b])}},
 pembe:{r:'d',kir:1,rn:'d',u:T=>1,y:(s,T)=>serp(T,'d',cok(T),bv(s,'d'))},
 mavi:{r:'v',kir:1,rn:'v',u:T=>1,y:(s,T)=>serp(T,'v',cok(T),bv(s,'v'))},
 mor:{r:'k',kir:1,rn:'k',u:T=>1,y:(s,T)=>serp(T,'k',cok(T),bv(s,'k'))},
 arsiv:{kim:'korsan',iz:'korsan',kir:1,u:T=>1,y:(s,T)=>{const k=s.iz.korsan;serp(T,k,cok(T)+3,bv(s,k));s.iz.dava=(s.iz.dava||0)+1}},
 benzet:{kim:'usta',kir:1,u:(T,s)=>s.usta,y:(s,T)=>T.kalan.slice(0,cok(T)+3).forEach(b=>{if(b.k!=='s')b.k=s.usta.k,b.v+=bv(s,s.usta.k)})},
 /* temiz: renkleri ayıklar */
 temiz:{kim:'kaan',u:T=>T.kalan.some(b=>b.k!==T.a&&b.k!==T.b&&b.k!=='s'),y:(s,T)=>{T.kalan=T.kalan.filter(b=>b.k===T.a||b.k===T.b||b.k==='s');T.kalan.forEach(b=>b.v+=art(s,T.a,.7))}},
 fsil:{r:'k',u:T=>say(T,'f')>1&&say(T,'k')>0,y:(s,T)=>{T.kalan=T.kalan.filter(b=>b.k!=='f');T.kalan.forEach(b=>{if(b.k==='k')b.v+=bv(s,'k')})}},
 maviye:{r:'v',u:T=>say(T,'f')+say(T,'d')>1,y:(s,T)=>T.kalan.forEach(b=>{if(b.k==='f'||b.k==='d'){b.k='v';b.v+=deger(s,'v')}})},
 pembeye:{r:'d',u:T=>say(T,'v')+say(T,'k')>1,y:(s,T)=>T.kalan.forEach(b=>{if(b.k==='v'||b.k==='k'){b.k='d';b.v+=deger(s,'d')}})},
 turuncuya:{r:'f',u:T=>say(T,'v')+say(T,'d')>1,y:(s,T)=>T.kalan.forEach(b=>{if(b.k==='v'||b.k==='d'){b.k='f';b.v+=deger(s,'f')}})},
 tekrenk:{kim:'bora',u:T=>T.kalan.length>4,y:(s,T)=>{const k=T.kalan[0].k==='s'?lider(T):T.kalan[0].k;T.kalan.slice(0,cok(T)+3).forEach(b=>{if(b.k!=='s')b.k=k})}},
 /* güç */
 fgaz:{r:'f',u:T=>say(T,'f')>2,y:(s,T)=>T.kalan.forEach(b=>{if(b.k==='f')b.v*=2})},
 dgaz:{r:'k',u:T=>say(T,'k')>1,y:(s,T)=>T.kalan.forEach((b,i)=>{if(i&&T.kalan[i-1].k==='k')b.v*=2})},
 vgaz:{r:'v',u:T=>say(T,'v')>1,y:(s,T)=>T.kalan.forEach(b=>{if(b.k==='v')b.v=Math.round(b.v*2.5)})},
 fin:{r:'d',u:T=>say(T,'d')>1,y:(s,T)=>T.kalan.filter(b=>b.k==='d').slice(0,3).forEach(b=>b.v*=5)},
 on:{kim:'kaan',u:T=>1,y:(s,T)=>T.kalan.slice(0,5).forEach(b=>b.v*=3)},
 son:{kim:'kaan',u:T=>T.kalan.length>5,y:(s,T)=>T.kalan.slice(-4).forEach(b=>b.v*=4)},
 diz:{kim:'bora',u:T=>T.kalan.length>6,y:(s,T)=>{const N={};RENKLER.concat('s').forEach(k=>N[k]=say(T,k));T.kalan.sort((a,b)=>N[b.k]-N[a.k]||(a.k<b.k?-1:a.k>b.k?1:0))}},
 yari:{kim:'selma',u:T=>T.kalan.length>5,y:(s,T)=>{T.kalan=T.kalan.filter((b,i)=>i%2===0);T.kalan.forEach(b=>b.v*=3)}},
 cesit:{kim:'selma',kir:1,u:T=>1,y:(s,T)=>{const L=T.kalan.length;for(let i=0;i<8;i++){const k=RENKLER[i%4];T.kalan.splice(Math.round((i+.5)*L/8)+i,0,{k,v:bv(s,k),ek:1})}}},
 hgaz:{kim:'hans',u:T=>T.kalan.length>8,y:(s,T)=>{T.ek.hans=(T.ek.hans||0)+2}},
 uzat:{kim:'hans',u:T=>1,y:(s,T)=>{const n=cok(T)+2;for(let i=0;i<n;i++){const k=i%2?T.a:T.b;T.kalan.push({k,v:deger(s,k),ek:1})}}},
 ucle:{kim:'lin',u:T=>T.kalan.length>3,y:(s,T)=>{const B=T.kalan.splice(0,4);T.kalan.unshift(...B.flatMap(b=>[b,{...b,ek:1},{...b,ek:1}]))}},
 defter:{kim:'hala',iz:'koy',u:T=>1,y:(s,T)=>serp(T,'s',4,deger(s,'s'))}
};
/* teklifi kim getiriyor (renkli tekliflerde o renkten ekipte kim varsa) */
const kimi=(s,k)=>{const t=TEK[k];if(t.kim)return t.kim==='kaan'||t.kim==='avukat'||t.iz&&s.iz[t.iz]||s.ekip[t.kim]?t.kim:null;const L=HAVUZ.filter(x=>s.ekip[x]&&EKIP[x].r===t.r);return L.length?L[(s.T.durak+k.length)%L.length]:null};
const cok=T=>Math.max(5,Math.round(T.ilk*.3));
function serp(T,k,n,v){const L=T.kalan.length;for(let i=0;i<n;i++)T.kalan.splice(Math.round((i+.5)*(L/n))+i,0,{k,v,ek:1})}
function teklif(s){const T=s.T;T.durak++;T.sonraki=Math.round(T.ilk*(T.durak+1)/(T.dm+1));
 if(s.iz.dava>=2&&!s.iz.davaBitti){s.iz.davaBitti=1;return T.tek=['davasil','davaode']}
 const H=kar(s,Object.keys(TEK).filter(k=>{return kimi(s,k)&&TEK[k].u(T,s)})).sort((a,b)=>(T.cik||[]).includes(a)-(T.cik||[]).includes(b)),C=[],kim=new Set();
 const al=f=>{const k=H.find(k=>!C.includes(k)&&!kim.has(kimi(s,k))&&f(TEK[k],k))||H.find(k=>!C.includes(k)&&f(TEK[k],k));if(k){C.push(k);kim.add(kimi(s,k))}};
 const L=lider(T),rn={arsiv:s.iz.korsan,benzet:s.usta&&s.usta.k};al((t,k)=>t.kir&&(t.rn||rn[k])!==L);al(t=>!t.kir);al(t=>1);
 T.cik=[...(T.cik||[]),...C];/* Kaan'ın bedavası hep müşterinin istemediği renktir: sayı büyür, para değil */
 T.bed=sec(s,RENKLER.filter(k=>k!==lider(T)&&(T.m==null||k!==s.mus[T.m].k)));return T.tek=C}
const davaF=s=>Math.max(3,Math.round(s.kasa*.35));
TEK.davasil={kim:'avukat',u:()=>0,y:(s,T)=>{T.kalan=T.kalan.filter(b=>b.k!==s.iz.korsan)}};
TEK.davaode={kim:'avukat',u:()=>0,y:(s,T)=>{s.kasa-=davaF(s)}};
/* Şeridi bozmadan ne olacağına bak */
const kopya=s=>JSON.parse(JSON.stringify(s));
const dene=(s,k)=>{const c=kopya(s);TEK[k].y(c,c.T);otur(c);return c};

/* ---- Yayın ---- */
const odeme=(s,m=s.T.m)=>{const T=s.T,c=s.mus[m];return adimF(s,c)*adim(s,c,T.renk[c.k]+T.sari)};
const itbFark=s=>{const p=puan(s);return Math.max(-s.itb,Math.round((p-5)*3))};
/* puan: senin aklın rakibin aklına karşı. Eşitse 5. */
const rakip=s=>Math.round(AYAR.dunya*zor(s)*enf(s)+(s.T.cal||0));
const puan=s=>{const x=Math.pow(s.T.akil/rakip(s),1.2);return Math.round(Math.max(1,10*x/(x+1))*10)/10};
const gider=s=>(AYAR.gider+AYAR.giderS*s.sunucu+AYAR.giderK*Object.values(s.ekip).reduce((a,b)=>a+b,0))*Math.pow(AYAR.giderB,s.no);
function yayinla(s){const T=s.T,m=T.m,c=s.mus[m],p=odeme(s,m),ad=adim(s,c,T.renk[c.k]+T.sari),g=gider(s),k=lider(T),d=itbFark(s);s.kasa+=p-g;const pu=puan(s),rk=rakip(s);s.itb=Math.min(100,s.itb+d);s.modeller.push({k,q:Math.round(T.akil),renk:T.renk,m,p,g,ad,mb:c.b,rk,n:T.n,puan:pu,itb:d});if(s.iz.usta)s.usta={k,q:T.akil};
 s.no++;s.T=null;s.ana=anaRenk(s);if(s.kasa<0){s.eksi=(s.eksi||0)+1;if(s.eksi>1)s.bitti='iflas'}else s.eksi=0;musteri(s);adaylar(s);return{p,g,d,puan:pu,rk,ad}}

/* ---- Şirket ---- */
/* şirketin rengi: ekipte en çok emeği olan renk, eşitse son modelin huyu */
const anaRenk=s=>{const N={};for(const k in s.ekip)if(EKIP[k].r)N[EKIP[k].r]=(N[EKIP[k].r]||0)+s.ekip[k];const l=s.modeller.length?s.modeller.at(-1).k:null;return RENKLER.reduce((a,b)=>(N[b]||0)+(b===l?.5:0)>(N[a]||0)+(a===l?.5:0)?b:a)};
/* Her modelden sonra havuzdan üç kişi: biri senin renginden, biri başka renkten, biri kim gelirse. Az görünen önce gelir. */
function adaylar(s){const O=kar(s,HAVUZ.filter(k=>!s.ekip[k])).sort((a,b)=>(s.gr[a]||0)-(s.gr[b]||0)),A=[],al=f=>{const k=O.find(k=>!A.includes(k)&&f(EKIP[k]));if(k)A.push(k)};al(e=>e.r===s.ana);al(e=>e.r&&e.r!==s.ana);while(A.length<3&&A.length<O.length)al(()=>1);A.forEach(k=>s.gr[k]=(s.gr[k]||0)+1);s.aday=kar(s,A)}
const tabF=(s,k)=>AYAR.tabF*(k==='k'?1.7:1)*Math.pow(AYAR.tabB,s.tl[k]);
function tabAl(s,k){const f=tabF(s,k);if(s.kasa<f)return 0;s.kasa-=f;s.tl[k]++;return 1}
/* masa doluysa birinin yerine */
function yerine(s,k,eski){if(s.kasa<alF(s,k)||!s.aday.includes(k)||!s.ekip[eski])return 0;cikar(s,eski);return iseAl(s,k)}
const sunF=s=>AYAR.sunF*Math.pow(AYAR.sunB,s.sunucu),zamF=(s,k)=>AYAR.zamF*Math.pow(AYAR.zamB,s.ekip[k]-1)*(EKIP[k].f/4);
const alF=(s,k)=>EKIP[k].f*Math.pow(AYAR.iseB,s.no),dolu=s=>Object.keys(s.ekip).filter(k=>k!=='usta').length>=koltuk(s);
function sunucuAl(s){const f=sunF(s);if(s.kasa<f)return 0;s.kasa-=f;s.sunucu++;return 1}
function iseAl(s,k){const f=alF(s,k);if(dolu(s)||s.kasa<f||!s.aday.includes(k))return 0;s.kasa-=f;s.ekip[k]=1;s.aday=s.aday.filter(x=>x!==k);return 1}
function zam(s,k){const f=zamF(s,k);if(!s.ekip[k]||s.ekip[k]>=EKIP[k].mx||s.kasa<f)return 0;s.kasa-=f;s.ekip[k]++;return 1}
function cikar(s,k){delete s.ekip[k];if(k==='usta')s.iz.usta=0}

/* ---- Olaylar: iki seçenek, ikisi de şirkette kalır ---- */
const satF=s=>Math.round(taban(s)*AYAR.satK);
const OLAY=[
 {id:'bayram',no:1,a:s=>{s.iz.koy=1},b:s=>{s.iz.koy=0;s.kasa+=5}},
 {id:'torrent',no:2,a:s=>{s.iz.korsan=s.ana;s.tab[s.ana]++},b:s=>{s.iz.korsan=0;s.itb=Math.min(100,s.itb+8)}},
 {id:'sat',no:3,a:s=>{s.kasa+=satF(s)},b:s=>{s.iz.usta=1;const m=s.modeller.reduce((x,y)=>y.q>x.q?y:x);s.usta={k:m.k,q:m.q};s.ekip.usta=1}}];
const olay=s=>OLAY.find(o=>o.no===s.no&&!s.iz['o_'+o.id]);
function olaySec(s,o,y){s.iz['o_'+o.id]=y;o[y](s)}
if(typeof module!=='undefined')module.exports={bedV,HAVUZ,KAC,basSec,anaRenk,finaller,kimi,deger,kdeg,bv,art,guc,ustaV,tabF,tabAl,yerine,rakip,kaynas,hedefBak,rakipAdim,otur,tam,tasi,elVar,damak,TERS,enf,AYAR,RENKLER,EKIP,EKS,TEK,OLAY,yeniOyun,basla,ye,durakMi,teklif,dene,kopya,lider,odeme,puan,gider,pay,kat,itbFark,yayinla,adaylar,sunF,zamF,alF,dolu,koltuk,sunucuAl,iseAl,zam,cikar,olay,olaySec,boy,adimF,esik,adim,zor,taban,satF,say,sec,zar};
