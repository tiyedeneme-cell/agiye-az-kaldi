/* "Şerit" — kural burada, ekran yok.
   Eğitim = modelin soldan sağa yediği boncuk dizisi. Boncuk: {k:renk, v:değer}. Şirketteki her şey yalnız bu diziye dokunur. */
'use strict';
const AYAR={kasa:7,boy:12,boyB:6,fiyat:.17,iseB:1.3,fiyatB:.72,gider:1.8,giderS:.5,giderK:.45,giderB:1.34,mus:[1.25,1,.8],renk:{f:1.7,v:1.3,d:.75,k:.95},satK:3,itb:.03,sunF:2.6,sunB:2,zamF:2.2,zamB:2.4,dunya:37.8,dunyaB:1.75,ist:400,
 /* mekanikler: el = durak başına hamle, pen = rakibin gördüğü yer, rs = kaç boncukta bir uzanır, enf = mekanik açıkken akıl ne kadar şişer (rakip o kadar büyük, boncuk o kadar ucuz) */
 el:2,pen:8,rs:5,enf:{huy:1,kay:1.2,rak:.55}};
const RENKLER=['f','v','d','k']; /* forum, vikipedi, dizi, kitap; s = sarı, renksiz */
const DEG={f:1,v:1,d:1,k:2,s:3};
/* Çalışanlar: her birinin tek kuralı var. sv = kaçıncı zam. f = işe alma bedeli */
const EKIP={
 ozan:{f:4,mx:3},   /* her üç turuncudan sonra sv mor ekler */
 defne:{f:4,mx:4},  /* mordan sonra gelen ×(2+sv) */
 elif:{f:6,mx:3},   /* her maviden sonra sıradaki beş mavi +sv */
 zeynep:{f:7,mx:3}, /* pembeden sonra gelen başka renk pembeye döner ve ×(1+sv) */
 bora:{f:6,mx:4},   /* aynı renkten üst üste üçüncü ×(1+sv) */
 hans:{f:7,mx:4},   /* her sekizinci ×(2+2sv) */
 lin:{f:9,mx:3},    /* her (7−sv)inci boncuk bir daha gelir */
 usta:{f:3,mx:4}    /* eski modelin: her sekizinciden sonra kendi renginden bir boncuk */
};
const EKS=Object.keys(EKIP);
const koltuk=s=>[2,3,3,4,4,5,5,6][Math.min(7,s.sunucu)];
const zar=s=>{s.t=(s.t+0x6D2B79F5)|0;let x=Math.imul(s.t^s.t>>>15,1|s.t);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
const sec=(s,L)=>L[Math.floor(zar(s)*L.length)],kar=(s,L)=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=Math.floor(zar(s)*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};

function yeniOyun(t){const s={mk:{},t:t|0,no:0,kasa:AYAR.kasa,itb:0,sunucu:0,ekip:{},iz:{},modeller:[],aday:[],mus:[],T:null,bitti:null,kac:0};musteri(s);return s}
/* tekliflerin gücü şirketle büyür */
const guc=s=>Math.floor((s.sunucu+Object.values(s.ekip).reduce((a,b)=>a+b,0))/3);
/* boncuk değeri: kitap korsan arşivle büyür */
const deger=(s,k)=>DEG[k]+(k==='k'&&s.iz.korsan?1:0)+(k==='s'?2*guc(s):0);
const boy=s=>AYAR.boy+AYAR.boyB*s.sunucu;
/* Üç müşteri: her biri tek rengin parasını verir. Bütün akıl ise yorumlara, oradan itibara gider. Akıl her modelde ucuzlar. */
const enf=s=>Object.keys(AYAR.enf).reduce((a,k)=>a*(s.mk[k]?AYAR.enf[k]:1),1);
const birim=s=>AYAR.fiyat*Math.pow(AYAR.fiyatB,s.no)/enf(s);
function musteri(s){const R=kar(s,RENKLER).slice(0,3);s.mus=R.map((k,i)=>({k,c:AYAR.mus[i]*AYAR.renk[k],ad:Math.floor(zar(s)*3)}))}

function serit(s,a,b){const L=boy(s),D=RENKLER.filter(k=>k!==a&&k!==b),B=[];for(let i=0;i<L;i++){const k=i<Math.round(L*.38)?a:i<Math.round(L*.72)?b:D[i%2];B.push({k,v:deger(s,k)})}
 /* forum boldur: seçilirse şerit uzar */
 if(a==='f'||b==='f')for(let i=0;i<Math.round(L*(a==='f'?.3:.2));i++)B.push({k:'f',v:deger(s,'f')});return kar(s,B)}
/* m: anlaşılan müşteri. Baştan seçilir, sonra dönülmez. */
function basla(s,a,b,m){const kalan=serit(s,a,b);s.T={a,b,m,kalan,akil:0,renk:{f:0,v:0,d:0,k:0},n:0,sonK:0,sonD:0,sf:0,sv:0,seri:0,sr:null,gecen:0,durak:0,dm:elVar(s)?2:3,ilk:kalan.length,ek:{},katki:{},sonraki:Math.round(kalan.length/(elVar(s)?3:4)),son:0};return s.T}
const lider=T=>RENKLER.reduce((a,b)=>T.renk[b]>T.renk[a]?b:a);

/* rengin karındaki payı; sarı renksizdir, payı bozmaz */
const pay=(T,k)=>{const t=RENKLER.reduce((a,r)=>a+T.renk[r],0);return t?T.renk[k]/t:0};

/* Bir boncuk ye. Dönen liste, zıplayanları ve ne yaptıklarını söyler. */
function ye(s){const T=s.T,E=s.ekip,b=T.kalan.shift(),ham=b.v,z=[],sv=k=>(E[k]||0)+(E[k]&&T.ek[k]||0);T.n++;T.gecen+=b.n!=null?b.n:b.ek?0:1;const kt=(k,v)=>T.katki[k]=(T.katki[k]||0)+v;let on=b.v;const cp=k=>{kt(k,b.v-on);on=b.v};if(b.kim)kt(b.kim,b.v); /* katkı: kim ne kadar akıl getirdi */
 const ozk=b.k;if(E.zeynep&&T.sonD&&b.k!=='d'&&b.k!=='s'){b.k='d';b.v*=1+sv('zeynep');cp('zeynep');z.push(['zeynep','×'+(1+sv('zeynep'))])}
 if(E.defne&&T.sonK){b.v*=2+sv('defne');cp('defne');z.push(['defne','×'+(2+sv('defne'))])}
 T.seri=b.k===T.sr?T.seri+1:1;T.sr=b.k;
 if(E.bora&&!s.mk.kay&&T.seri%3===0){b.v*=1+sv('bora');cp('bora');z.push(['bora','×'+(1+sv('bora'))])}
 if(E.hans&&T.n%8===0){b.v*=2+2*sv('hans');cp('hans');z.push(['hans','×'+(2+2*sv('hans'))])}
 /* damak: kendi huyunun rengi iki kat, tersi tükürülür */
 const tad=damak(s,b.k);if(tad>0)b.v*=2;if(tad<0){T.tuk=(T.tuk||0)+b.v}else{T.akil+=b.v;if(b.k!=='s')T.renk[b.k]+=b.v}T.sonK=b.k==='k';T.sonD=ozk==='d';
 const ekle=(k,v,kim,n=1)=>{if(T.n+T.kalan.length>AYAR.ist)return;for(let i=0;i<n;i++)T.kalan.unshift({k,v,ek:1,kim});z.push([kim,'+'+n,k])};
 if(E.elif&&b.k==='v'){const M=T.kalan.filter(x=>x.k==='v').slice(0,5);if(M.length){M.forEach(x=>x.v+=sv('elif'));kt('elif',M.length*sv('elif'));z.push(['elif','+'+sv('elif'),'v'])}}
 if(E.ozan&&b.k==='f'&&++T.sf%3===0)ekle('k',deger(s,'k'),'ozan',sv('ozan'));
 if(E.lin&&T.n%(7-sv('lin'))===0)ekle(b.k,ham,'lin');
 if(E.usta&&T.n%8===0&&s.usta)ekle(s.usta.k,Math.max(2,Math.round(Math.cbrt(s.usta.q)*.25*sv('usta'))),'usta');
 return{b,z,tad}}
const TERS={f:'k',k:'f',v:'d',d:'v'};
/* 1 sever, −1 tükürür, 0 fark etmez */
const damak=(s,k)=>{const T=s.T;if(!s.mk.huy||k==='s'||!RENKLER.some(r=>T.renk[r]))return 0;const l=lider(T);return k===l?1:TERS[l]===k?-1:0};

/* Kaynaşma: yan yana üç ya da daha çok aynı renk tek boncuk olur, toplamı ikiye katlanır. Bir adım yapar, yaptığını söyler. */
function kaynas(s){const T=s.T,L=T.kalan;if(!s.mk.kay)return null;for(let i=0;i<L.length;){let j=i;while(j<L.length&&L[j].k===L[i].k)j++;if(j-i>2){const B=L.slice(i,j),sv=s.ekip.bora||0,top=B.reduce((a,b)=>a+b.v,0),b={k:B[0].k,v:top*(2+sv),n:B.reduce((a,b)=>a+(b.n!=null?b.n:b.ek?0:1),0),kay:1};if(B[0].id)b.id=B[0].id;if(B.some(x=>x.hd))b.hd=1;L.splice(i,j-i,b);if(sv)T.katki.bora=(T.katki.bora||0)+top*sv;T.kay=(T.kay||0)+1;return{i,n:j-i,b,sv}}i=j}return null}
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
 /* kirli ve büyük: renk getirir */
 bedava:{kim:'kaan',kir:1,u:T=>1,y:(s,T)=>serp(T,T.bed,cok(T),deger(s,T.bed)+1+guc(s))},
 fikile:{kim:'ozan',kir:1,u:T=>say(T,'f')>1,y:(s,T)=>{T.kalan=T.kalan.flatMap(b=>b.k==='f'?[b,{...b,ek:1},{...b,ek:1}]:[b])}},
 pembe:{kim:'zeynep',kir:1,u:T=>1,y:(s,T)=>serp(T,'d',cok(T),2+guc(s))},
 mavi:{kim:'elif',kir:1,u:T=>1,y:(s,T)=>serp(T,'v',cok(T),2+guc(s))},
 arsiv:{kim:'korsan',iz:'korsan',kir:1,u:T=>1,y:(s,T)=>{serp(T,'k',cok(T),deger(s,'k')+1+guc(s));s.iz.dava=(s.iz.dava||0)+1}},
 benzet:{kim:'usta',kir:1,u:(T,s)=>s.usta,y:(s,T)=>T.kalan.slice(0,cok(T)+3).forEach(b=>{if(b.k!=='s')b.k=s.usta.k,b.v+=2+guc(s)})},
 /* temiz: renkleri ayıklar */
 temiz:{kim:'kaan',u:T=>T.kalan.some(b=>b.k!==T.a&&b.k!==T.b&&b.k!=='s'),y:(s,T)=>{T.kalan=T.kalan.filter(b=>b.k===T.a||b.k===T.b||b.k==='s');T.kalan.forEach(b=>b.v+=1)}},
 fsil:{kim:'defne',u:T=>say(T,'f')>1&&say(T,'k')>0,y:(s,T)=>{T.kalan=T.kalan.filter(b=>b.k!=='f');T.kalan.forEach(b=>{if(b.k==='k')b.v+=2+guc(s)})}},
 maviye:{kim:'elif',u:T=>say(T,'f')+say(T,'d')>1,y:(s,T)=>T.kalan.forEach(b=>{if(b.k==='f'||b.k==='d')b.k='v'})},
 pembeye:{kim:'zeynep',u:T=>say(T,'v')+say(T,'f')>1,y:(s,T)=>T.kalan.forEach(b=>{if(b.k==='v'||b.k==='f')b.k='d'})},
 tekrenk:{kim:'bora',u:T=>T.kalan.length>4,y:(s,T)=>{const k=T.kalan[0].k==='s'?lider(T):T.kalan[0].k;T.kalan.slice(0,cok(T)+3).forEach(b=>{if(b.k!=='s')b.k=k})}},
 /* renksiz güç */
 on:{kim:'kaan',u:T=>1,y:(s,T)=>T.kalan.slice(0,5).forEach(b=>b.v*=3)},
 son:{kim:'kaan',u:T=>T.kalan.length>5,y:(s,T)=>T.kalan.slice(-4).forEach(b=>b.v*=4)},
 diz:{kim:'bora',u:T=>T.kalan.length>6,y:(s,T)=>{const N={};RENKLER.concat('s').forEach(k=>N[k]=say(T,k));T.kalan.sort((a,b)=>N[b.k]-N[a.k]||(a.k<b.k?-1:a.k>b.k?1:0))}},
 yari:{kim:'ozan',u:T=>T.kalan.length>5,y:(s,T)=>{T.kalan=T.kalan.filter((b,i)=>i%2===0);T.kalan.forEach(b=>b.v*=3)}},
 dgaz:{kim:'defne',u:T=>say(T,'k')>1,y:(s,T)=>{T.ek.defne=(T.ek.defne||0)+3}},
 hgaz:{kim:'hans',u:T=>T.kalan.length>8,y:(s,T)=>{T.ek.hans=(T.ek.hans||0)+2}},
 uzat:{kim:'hans',u:T=>1,y:(s,T)=>{const n=cok(T)+2;for(let i=0;i<n;i++){const k=i%2?T.a:T.b;T.kalan.push({k,v:deger(s,k),ek:1})}}},
 ucle:{kim:'lin',u:T=>T.kalan.length>3,y:(s,T)=>{const B=T.kalan.splice(0,4);T.kalan.unshift(...B.flatMap(b=>[b,{...b,ek:1},{...b,ek:1}]))}},
 defter:{kim:'hala',iz:'koy',u:T=>1,y:(s,T)=>serp(T,'s',4,deger(s,'s'))}
};
const cok=T=>Math.max(5,Math.round(T.ilk*.3));
function serp(T,k,n,v){const L=T.kalan.length;for(let i=0;i<n;i++)T.kalan.splice(Math.round((i+.5)*(L/n))+i,0,{k,v,ek:1})}
function teklif(s){const T=s.T;T.durak++;T.sonraki=Math.round(T.ilk*(T.durak+1)/(T.dm+1));
 if(s.iz.dava>=2&&!s.iz.davaBitti){s.iz.davaBitti=1;return T.tek=['davasil','davaode']}
 const H=kar(s,Object.keys(TEK).filter(k=>{const t=TEK[k];return(t.kim==='kaan'||t.iz&&s.iz[t.iz]||s.ekip[t.kim])&&t.u(T,s)})).sort((a,b)=>(T.cik||[]).includes(a)-(T.cik||[]).includes(b)),C=[],kim=new Set();
 const al=f=>{const k=H.find(k=>!C.includes(k)&&!kim.has(TEK[k].kim)&&f(TEK[k],k))||H.find(k=>!C.includes(k)&&f(TEK[k],k));if(k){C.push(k);kim.add(TEK[k].kim)}};
 const L=lider(T),rn={fikile:'f',pembe:'d',mavi:'v',arsiv:'k',benzet:s.usta&&s.usta.k};al((t,k)=>t.kir&&rn[k]!==L);al(t=>!t.kir);al(t=>1);
 T.cik=[...(T.cik||[]),...C];T.bed=sec(s,RENKLER.filter(k=>k!==lider(T)));return T.tek=C}
const davaF=s=>Math.max(3,Math.round(s.kasa*.35));
TEK.davasil={kim:'avukat',u:()=>0,y:(s,T)=>{T.kalan=T.kalan.filter(b=>b.k!=='k')}};
TEK.davaode={kim:'avukat',u:()=>0,y:(s,T)=>{s.kasa-=davaF(s)}};
/* Şeridi bozmadan ne olacağına bak */
const kopya=s=>JSON.parse(JSON.stringify(s));
const dene=(s,k)=>{const c=kopya(s);TEK[k].y(c,c.T);otur(c);return c};

/* ---- Yayın ---- */
const kat=s=>1+AYAR.itb*s.itb;
const odeme=(s,m=s.T.m)=>{const T=s.T;return birim(s)*kat(s)*T.renk[s.mus[m].k]*s.mus[m].c};
const itbFark=s=>{const p=puan(s);return Math.max(-s.itb,Math.round((p-5)*3))};
/* puan: senin aklın rakibin aklına karşı. Eşitse 5. */
const rakip=s=>Math.round(AYAR.dunya*Math.pow(AYAR.dunyaB,s.no)*enf(s)+(s.T.cal||0));
const puan=s=>{const x=Math.pow(s.T.akil/rakip(s),1.2);return Math.round(Math.max(1,10*x/(x+1))*10)/10};
const gider=s=>(AYAR.gider+AYAR.giderS*s.sunucu+AYAR.giderK*Object.values(s.ekip).reduce((a,b)=>a+b,0))*Math.pow(AYAR.giderB,s.no);
function yayinla(s){const m=s.T.m,p=odeme(s,m),g=gider(s),k=lider(s.T),d=itbFark(s);s.kasa+=p-g;const pu=puan(s),rk=rakip(s);s.itb=Math.min(100,s.itb+d);s.modeller.push({k,q:Math.round(s.T.akil),renk:s.T.renk,m,p,puan:pu,itb:d});if(s.iz.usta)s.usta={k,q:s.T.akil};s.no++;s.T=null;if(s.kasa<0){s.eksi=(s.eksi||0)+1;if(s.eksi>1)s.bitti='iflas'}else s.eksi=0;musteri(s);adaylar(s);return{p,g,d,puan:pu,rk}}

/* ---- Şirket ---- */
function adaylar(s){const O=EKS.filter(k=>!s.ekip[k]&&k!=='usta'&&!(k==='ozan'&&!s.iz.koy)&&!(k==='elif'&&!s.iz.elif)&&!(k==='hans'&&s.no<2)&&!(k==='lin'&&s.no<3));s.aday=kar(s,O).slice(0,2)}
const sunF=s=>AYAR.sunF*Math.pow(AYAR.sunB,s.sunucu),zamF=(s,k)=>AYAR.zamF*Math.pow(AYAR.zamB,s.ekip[k]-1)*(EKIP[k].f/4);
const alF=(s,k)=>EKIP[k].f*Math.pow(AYAR.iseB,s.no),dolu=s=>Object.keys(s.ekip).filter(k=>k!=='usta').length>=koltuk(s);
function sunucuAl(s){const f=sunF(s);if(s.kasa<f)return 0;s.kasa-=f;s.sunucu++;return 1}
function iseAl(s,k){const f=alF(s,k);if(dolu(s)||s.kasa<f||!s.aday.includes(k))return 0;s.kasa-=f;s.ekip[k]=1;s.aday=s.aday.filter(x=>x!==k);return 1}
function zam(s,k){const f=zamF(s,k);if(!s.ekip[k]||s.ekip[k]>=EKIP[k].mx||s.kasa<f)return 0;s.kasa-=f;s.ekip[k]++;return 1}
function cikar(s,k){delete s.ekip[k];if(k==='usta')s.iz.usta=0}

/* ---- Olaylar: iki seçenek, ikisi de şirkette kalır ---- */
const OLAY=[
 {id:'bayram',no:0,a:s=>{s.iz.koy=1;s.ekip.ozan=1},b:s=>{s.iz.koy=0;s.ekip.defne=1;s.kasa+=3}},
 {id:'torrent',no:2,a:s=>{s.iz.korsan=1},b:s=>{s.iz.korsan=0;s.iz.elif=1}},
 {id:'sat',no:3,a:s=>{s.kasa+=Math.round(s.modeller.at(-1).q*birim(s)*AYAR.satK+6)},b:s=>{s.iz.usta=1;const m=s.modeller.reduce((x,y)=>y.q>x.q?y:x);s.usta={k:m.k,q:m.q};s.ekip.usta=1}}];
const olay=s=>OLAY.find(o=>o.no===s.no&&!s.iz['o_'+o.id]);
function olaySec(s,o,y){s.iz['o_'+o.id]=y;o[y](s);if(o.id==='torrent'&&y==='b'&&!s.ekip.elif)s.aday=['elif',...s.aday.filter(k=>k!=='elif')].slice(0,2)}
if(typeof module!=='undefined')module.exports={rakip,kaynas,hedefBak,rakipAdim,otur,tam,tasi,elVar,damak,TERS,enf,AYAR,RENKLER,EKIP,EKS,TEK,OLAY,yeniOyun,basla,ye,durakMi,teklif,dene,kopya,lider,odeme,puan,gider,pay,kat,itbFark,yayinla,adaylar,sunF,zamF,alF,dolu,koltuk,sunucuAl,iseAl,zam,cikar,olay,olaySec,boy,birim,say,sec,zar};
