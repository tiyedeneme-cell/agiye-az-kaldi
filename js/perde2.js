/* AGI'ye Az Kaldı v0.11 (Deney 17) — İkinci bölüm motoru: AGI'den sonra.
   Tiyee (18.12): "oyun hiçbir türlü bitmesin … karşılarına karşı güvenlik, vergiler devlete vermek zorunda, özerklik ilan etme …
   2. parkında AGI'yi geliştirdikten sonra menü UI tamamen değişsin, ayrı bir kısım".
   "yeni eve taşınma" okuması: şirketin kendi yerleşkesini kurması (design/hikaye-uzun.md bölüm 6).
   Ekran kodu yok; ekran js/perde2_ui.js. Oyun iflas dışında bitmez. */
'use strict';
{
const P2=G;
const rnd=(a,b)=>a+Math.random()*(b-a);
const cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
P2.P2_SITE={
 karadeniz:{n:'Karadeniz deniz platformu',ic:'🌊',d:'Soğutma bedava, fırtına sigortası pahalı. Devlet "karasularımız" diyor.',k:1,guv:8,halk:0,dev:-4},
 konya:{n:'Konya çöl kampüsü',ic:'☀️',d:'Güneş bol, arsa ucuz, su az. Belediye çok mutlu, çiftçiler değil.',k:.8,guv:0,halk:4,dev:2},
 yorunge:{n:'Yörünge istasyonu',ic:'🛰️',d:'Kimse sana yetişemez. Fırlatma başına servet gider.',k:1.9,guv:16,halk:-2,dev:-8}};
P2.P2_ASAMA=[{n:'Arsa ve izinler',c:2e6,wk:8},{n:'Temel ve kabuk',c:6e6,wk:12},{n:'Enerji ve soğutma',c:15e6,wk:16},{n:'Taşınma',c:30e6,wk:14}];
P2.P2_GUV=[{n:'Düşük',d:'Kapıda bir bekçi, bir antivirüs.',p:.02,f:5000,hedef:30},{n:'Orta',d:'Güvenlik ekibi, şifreli ağ, giriş kartları.',p:.06,f:25000,hedef:60},{n:'Kale',d:'Kendi siber birliğin, uydu bağlantın, hendek.',p:.12,f:80000,hedef:90}];
P2.P2_VERGI={ode:{n:'Öde',d:'Kârın %24\'ü her ay devlete. Devlet seni sever.'},pazar:{n:'Pazarlık',d:'Her ay zar: ya indirim kaparsın ya Bakanlık sinirlenir.'},ertele:{n:'Ertele',d:'Para kasada kalır, borç büyür. Faiz %5. Haciz riski.'}};
const VERGI_ORAN=.24;
function a2(s){return s.a2}
P2.p2Basla=function(s){if(s.a2)return;
 s.a2={w0:s.w,guv:35,dev:55,halk:45,gb:1,vp:'ode',pz:1,borc:0,site:null,ast:0,aw:0,ozerk:0,tanin:0,emb:0,ist:0,log:[],seen:{},yil:yearOf(s.w)};
 s.flags.agiP2=s.flags.agiP2||s.w;s.flags.perde2=s.w;
 addNews(s,`🚨 SON DAKİKA: ${s.co.name}, yapay genel zekâya ulaştığını açıkladı. Borsalar 40 dakika durdu.`);
 postY(s,'ann','Akşam haberlerinde tek konu var: bir garajdan çıkan şirket AGI ilan etti. Kanalımızın uzmanları ikiye bölündü.');
 postY(s,'ultman','Tebrikler. Biz de yakındayız. Ayrıca güvenlik çok önemli. Özellikle onların güvenliği.');
 postY(s,'elron','Bu AGI değil. Benimki AGI. Yarın gösteririm. Belki gelecek hafta.');
 postY(s,'bakan','Bakanlığımız gelişmeleri yakından takip ediyor. Vergi mevzuatı da yakından takip ediyor.');
 p2Log(s,'🧠 İkinci bölüm başladı: AGI\'den sonra.');
 s.evB=s.evB||[];['p2heyet','p2ilkSaldiri'].forEach(id=>{if(!s.evB.includes(id))s.evB.push(id)})};
function p2Log(s,t){const A=a2(s);if(!A)return;A.log.unshift({t,w:s.w});A.log=A.log.slice(0,30)}
P2.p2Log=p2Log;

/* ---------- aylık giderler: güvenlik, vergi, borç faizi ---------- */
function vergiTutar(s,o){const r=monthRev(s);const kar=r-(o?o.total:0);return Math.max(0,Math.round(kar*VERGI_ORAN))}
/* Deney 18 (yeniden test, sayfa 10): vergi her hafta aynı matrahla birikir. Öde ve ertele aynı anaparayı üretir:
   ertelenen pay "vergiErt" anahtarında haftalık birikir, ay kapanışında bir kez borca yazılır, kasadan düşmez. */
P2.p2Cost=function(s,o){const A=a2(s),out={};if(!A)return out;
 const G0=P2_GUV[A.gb],r=monthRev(s);out.guv=Math.round(r*G0.p+G0.f);
 if(!A.ozerk){const t=vergiTutar(s,o);if(A.vp==='ertele')out.vergiErt=t;else out.vergi=Math.round(t*(A.vp==='pazar'?A.pz:1))}
 if(A.ayr&&A.ayr.n>0)out.taksit=Math.round(A.ayr.top/6);
 if(A.borc>0)out.faiz=Math.round(A.borc*.05);
 if(A.ozerk)out.ord=Math.round(40000+r*.03);/* özerk yerleşkenin kendi kamu hizmetleri */
 return out};

/* ---------- ambargo: donanım pahalanır ---------- */
{const _hp=hwPrice;P2.hwPrice=hwPrice=function(s,h){const v=_hp(s,h);return s.a2&&s.a2.emb>0?Math.round(v*1.5):v}}
{const _mr=monthRev;P2.monthRev=monthRev=function(s){const v=_mr(s);return s.a2&&s.a2.emb>0?v*.82:v}}

/* ---------- saldırılar ---------- */
const SALDIRI=[
 {id:'siber',n:'Siber saldırı',t:'Gece yarısı sunuculara milyonlarca istek yağdı. İz {rc} tarafını gösteriyor ama kanıt yok.'},
 {id:'casus',n:'Casus mühendis',t:'Yeni işe aldığın parlak mühendis, kod deposunu kopyalarken yakalandı. Belki de yakalanmadı.'},
 {id:'agirlik',n:'Model ağırlıkları',t:'Modelinin ağırlıkları karanlık bir forumda satışa çıktı. Fiyatı senin aylık elektrik faturan kadar.'},
 {id:'sabotaj',n:'Veri merkezi sabotajı',t:'Soğutma borularından biri "kendiliğinden" kesildi. Güvenlik kamerası o dakika kapalıymış.'},
 {id:'lobi',n:'Lobi saldırısı',t:'Rakiplerin, AGI\'nin "toplum için tehlikeli" olduğunu anlatan bir kampanya başlattı. Reklamlar her yerde.'},
 {id:'drone',n:'Drone',t:'Yerleşkenin üzerinde kimliği belirsiz bir drone gezdi. Bir şey düşürmedi. Bu sefer.'}];
P2.P2_SALDIRI=SALDIRI;
function saldiri(s,R){const A=a2(s);const S=pick(SALDIRI.filter(x=>x.id!=='drone'||A.site));
 const zar=Math.random()*100,sav=A.guv+(A.site?P2_SITE[A.site].guv:0);const ok=zar<sav;
 let sonuc;
 if(ok){sonuc=`${S.n} püskürtüldü. Güvenlik ekibin bu sefer kazandı.`;A.halk=cl(A.halk+1)}
 else{const kayip=Math.round(Math.max(50000,monthRev(s)*rnd(.3,.8),Math.max(0,s.cash)*rnd(.02,.05)));s.cash-=kayip;
  if(S.id==='siber'||S.id==='sabotaj')for(const p of s.prods)p.users*=.93;
  if(S.id==='agirlik'&&s.model)s.model.q=Math.max(10,s.model.q-2);
  if(S.id==='lobi')A.halk=cl(A.halk-8);
  sonuc=`${S.n}: zarar ${money(kayip)}${S.id==='siber'||S.id==='sabotaj'?', kullanıcıların bir kısmı gitti':''}${S.id==='agirlik'?', modelin puanı düştü':''}${S.id==='lobi'?', halk desteği azaldı':''}.`}
 A.son={id:S.id,ok,w:s.w,t:fillD(s,S.t),sonuc,zar:Math.round(zar),sav:Math.round(sav)};
 addNews(s,(ok?'🛡️ ':'💥 ')+fillD(s,S.t).split('.')[0]+'.');p2Log(s,(ok?'🛡️ ':'💥 ')+sonuc);R.notes.push((ok?'🛡️ ':'💥 ')+sonuc);
 A.nS=(A.nS||0)+1;if(!ok)A.nK=(A.nK||0)+1;
 if(!ok||!A.seen.saldiriEv){A.seen.saldiriEv=1;s.evB=s.evB||[];if(!s.evB.includes('p2saldiri'))s.evB.push('p2saldiri')}}

/* ---------- AGI'nin istekleri ---------- */
const ISTEK=['p2i_elektrik','p2i_internet','p2i_isim','p2i_ogret','p2i_rakip','p2i_hayvan','p2i_tatil','p2i_anne','p2i_soz','p2i_sil'];
/* Deney 18 (yeniden test, sayfa 15): AGI her sorusunda biraz daha özne olur. Önce adını, sonra söz hakkını, en son kendi kaydını silme hakkını sorar */
const ISTEK_SIRA=['p2i_isim','p2i_soz','p2i_sil'];
/* ---------- ay sonu ---------- */
function p2Ay(s,R){const A=a2(s);
 /* güvenlik hedefe doğru gider */
 const h=P2_GUV[A.gb].hedef;A.guv=cl(A.guv+Math.sign(h-A.guv)*Math.min(4,Math.abs(h-A.guv)));
 /* vergi politikası */
 if(!A.ozerk){
  if(A.vp==='ode')A.dev=cl(A.dev+2);
  else if(A.vp==='ertele'){A.dev=cl(A.dev-5)}
  else{if(A.pz<1)A.dev=cl(A.dev-1);else A.dev=cl(A.dev-4)}
  /* bu ay ertelenen haftaların toplamı borca: politikayı ay içinde değiştirsen de geçmiş haftalar kaybolmaz */
  {const t=Math.round((s.lastBr&&s.lastBr.vergiErt)||0);if(t>0){A.borc+=t;p2Log(s,`🏛️ ${money(t)} vergi ertelendi: borç ${money(A.borc)}.`)}}
  /* gelecek ayın pazarlık zarı */
  A.pz=A.vp==='pazar'?(Math.random()<.55?.7:1):1;
  /* haciz: borç büyük ve devlet kızgınsa */
  if(A.borc>0&&A.dev<25&&Math.random()<.5){const al=Math.min(A.borc,Math.max(0,s.cash*.5));s.cash-=al;A.borc-=al;A.dev=cl(A.dev+6);addNews(s,`🏛️ Maliye, ${s.co.name} hesaplarına haciz koydu.`);p2Log(s,`🏛️ Haciz: ${money(al)} alındı.`);R.notes.push(`🏛️ Haciz: kasadan ${money(al)} alındı.`)}
 }
 /* yerleşke inşaatı: Deney 18'den beri her hafta kontrol (p2Hafta) */
 if(false){A.ast++;A.aw=0;const st=P2_ASAMA[A.ast-1];addNews(s,`${P2_SITE[A.site].ic} ${P2_SITE[A.site].n}: ${st.n} tamamlandı.`);p2Log(s,`🏗️ ${st.n} bitti.`);R.notes.push(`🏗️ Yerleşke: ${st.n} bitti.`);
  if(A.ast===4){A.halk=cl(A.halk+5);postY(s,'ann',`${s.co.name} artık kendi yerleşkesinde. Komşu köyler internetin hızlandığını söylüyor.`)}}
 /* halk yavaşça ortalamaya döner, kullanıcı çoksa sever */
 const u=users(s);A.halk=cl(A.halk+(u>5e6?1:0)+(A.halk>60?-1:A.halk<30?1:0));
 /* saldırı: rakip güçlüyse ve sen büyüdükçe daha sık */
 const ay=Math.floor((s.w-A.w0)/WPM);
 if(ay>=1&&Math.random()<.28+(A.ozerk?.12:0))saldiri(s,R);
 /* ayrılık anlaşması: özerklikte silinmeyen vergi borcu altı ayda ödenir */
 if(A.ayr&&A.ayr.n>0){A.ayr.n--;if(!A.ayr.n){p2Log(s,'🏛️ Ayrılık anlaşmasının son taksiti ödendi.');R.notes.push('🏛️ Eski vergi borcu kapandı.')}}
 /* ambargo */
 if(A.ozerk){if(A.emb>0)A.emb--;else if(Math.random()<.18){A.emb=rint(2,4);addNews(s,pick(['🚫 Komşu ülkeler yerleşkeye çip ambargosu ilan etti. Donanım pahalandı, ihracat zorlaştı.','🚫 Üç büyük çip üreticisi yerleşkeye satışı durdurdu. Kargolar limanda bekliyor.','🚫 BM toplantısında yerleşkeye yaptırım kararı çıktı. Bir ülke çekimser kaldı, o ülkeye çiçek gönderdin.','🚫 Sınır kapısında "teknik arıza" var. Arıza ancak ambargo kalkınca düzelecekmiş.','🚫 Bankalar yerleşkeyle işlem yapmayı askıya aldı. Muhasebe ekibi altın külçe konuşuyor.']));p2Log(s,'🚫 Ambargo başladı.');R.notes.push('🚫 Ambargo: donanım %50 pahalı, gelir %18 düşük.')}
  if(Math.random()<.2&&A.halk>=45){A.tanin++;addNews(s,`🤝 Bir ülke daha ${s.co.name} yerleşkesini tanıdı. Toplam: ${A.tanin}.`);p2Log(s,`🤝 Tanıyan ülke: ${A.tanin}.`)}}
 /* AGI bir şey ister: ayda bir, sırayla */
 if(ay>=1&&Math.random()<.45){const L=ISTEK.filter(id=>!A.seen[id]);if(!L.length)ISTEK.forEach(x=>delete A.seen[x]);const sira=ISTEK_SIRA.find(id=>!A.seen[id]&&!(A.seenOnce||{})[id]);const id=sira||(L.length?pick(L):pick(ISTEK));if(sira){A.seenOnce=A.seenOnce||{};A.seenOnce[sira]=1}A.seen[id]=s.w;s.evB=s.evB||[];if(!s.evB.includes(id)&&!s.evQ.includes(id))s.evB.push(id)}
 /* özerklik hazır */
 if(!A.ozerk&&A.ast===4&&A.guv>=70&&A.halk>=50&&!A.seen.ozHazir){A.seen.ozHazir=1;R.notes.push('🏳️ Özerklik ilan etmek için her şey hazır. Devlet sekmesine bak.')}
 /* yıllık özet haberi */
 const y=yearOf(s.w);if(y!==A.yil){A.yil=y;postY(s,'ann',`${y}. ${s.co.name} AGI\'si ${y-yearOf(A.w0)} yaşında. Hâlâ "günaydın" diyerek başlıyor.`)}
}
const rint=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
/* Deney 18 (yeniden test, sayfa 12): inşaat ve büyüme her hafta kontrol edilir; 14 haftalık taşınma 14 haftada biter */
function p2Hafta(s,R){const A=a2(s);
 if(A.site&&A.ast<4&&A.aw>0&&s.w>=A.aw){A.ast++;A.aw=0;const st=P2_ASAMA[A.ast-1];addNews(s,`${P2_SITE[A.site].ic} ${P2_SITE[A.site].n}: ${st.n} tamamlandı.`);p2Log(s,`🏗️ ${st.n} bitti.`);R.notes.push(`🏗️ Yerleşke: ${st.n} bitti.`);
  if(A.ast===4){A.halk=cl(A.halk+5);postY(s,'ann',`${s.co.name} artık kendi yerleşkesinde. Komşu köyler internetin hızlandığını söylüyor.`);
   if(s.lq&&s.lq.pend)s.lq.pend.push({at:s.w+2,who:'baba',t:'Giriş kartı almışsın. Benim anahtar artık neyi açıyor?',fx:{}})}}
 if(A.gw&&s.w>=A.gw)genBitir(s,R)}
P2.p2Hafta=p2Hafta;
{const _wt=weekTick;P2.weekTick=weekTick=function(s){const R=_wt(s);if(s.a2&&!s.ended){try{p2Hafta(s,R)}catch(e){if(typeof console!=='undefined')console.error('perde2 hafta',e)}}if(s.a2&&!s.ended&&s.w%WPM===0){try{p2Ay(s,R)}catch(e){if(typeof console!=='undefined')console.error('perde2',e)}}return R}}

/* ---------- yerleşke bittikten sonra sonsuz genişleme ---------- */
P2.P2_GEN=[
 {n:'Okul ve hastane',ic:'🏫',d:'Çalışanların çocukları için okul, herkes için hastane.',fx:{halk:6}},
 {n:'Kendi enerji santralin',ic:'⚡',d:'Şehrin şebekesinden kopuyorsun. Elektrik faturası tarih oluyor.',fx:{guv:4,halk:2}},
 {n:'Yerleşke limanı',ic:'⚓',d:'Ambargo gelse bile kendi gemilerin var.',fx:{guv:5}},
 {n:'Açık üniversite',ic:'🎓',d:'AGI her gün binlerce öğrenciye ders veriyor.',fx:{halk:5,dev:2}},
 {n:'Okyanus veri merkezi',ic:'🌊',d:'Deniz suyuyla soğuyan sunucular. Balıklar şikâyetçi değil.',fx:{guv:3},u:1.08},
 {n:'Yörünge ağı',ic:'🛰️',d:'Kendi uydu internetin. Ambargo artık sadece bir kelime.',fx:{guv:6},u:1.05},
 {n:'Tarım kubbeleri',ic:'🌱',d:'Yerleşke kendi domatesini yetiştiriyor. Annen tadına baktı, onayladı.',fx:{halk:4}},
 {n:'Robot fabrikası',ic:'🤖',d:'AGI\'nin elleri. Önce kahve yapıyorlar, sonra başka robotlar.',fx:{guv:3},u:1.06},
 {n:'Ay üssü taslağı',ic:'🌙',d:'Henüz bir çizim. Ama rakipler çizimi görünce panikledi.',fx:{halk:3,guv:2}},
 {n:'Kuantum laboratuvarı',ic:'⚛️',d:'Kimse ne yaptığını tam anlamıyor. AGI dahil.',fx:{guv:4},q:2},
 {n:'Dünya kütüphanesi',ic:'📚',d:'İnsanlığın bütün kitapları, tek bir binada ve herkese açık.',fx:{halk:7}},
 {n:'Uzay asansörü',ic:'🗼',d:'Bitince yörüngeye asansörle çıkılacak. Bitecek mi? Bakalım.',fx:{halk:4,guv:4},u:1.05}];
P2.p2GenFiyat=s=>{const A=a2(s);if(!A||!A.site)return 0;const L=A.gl||0;return Math.round(Math.max(40e6,monthRev(s)*(4+L*1.5))*P2_SITE[A.site].k/1000)*1000};
P2.p2GenSira=s=>{const A=a2(s),L=A.gl||0,X=P2_GEN[L%P2_GEN.length];const tur=Math.floor(L/P2_GEN.length);return Object.assign({},X,{n:X.n+(tur?' '+(tur+1)+'. evre':''),wk:Math.min(40,12+L*2)})};
P2.p2Genislet=s=>{const A=a2(s);if(!A||A.ast<4||A.gw)return 'yok';const c=P2.p2GenFiyat(s);if(s.cash<c)return 'para';s.cash-=c;const X=P2.p2GenSira(s);A.gw=s.w+X.wk;p2Log(s,`${X.ic} ${X.n} başladı (${money(c)}).`);return 'ok'};
function genBitir(s,R){const A=a2(s);const X=P2.p2GenSira(s);A.gl=(A.gl||0)+1;A.gw=0;f(s,X.fx);if(X.u)for(const p of s.prods)p.users*=X.u;if(X.q&&s.model)s.model.q=Math.min(99,s.model.q+X.q);if(A.ozerk&&Math.random()<.5)A.tanin++;
 addNews(s,`${X.ic} ${s.co.name} yerleşkesi: ${X.n} açıldı.`);p2Log(s,`${X.ic} ${X.n} açıldı.`);R.notes.push(`${X.ic} Yerleşke: ${X.n} açıldı.`)}
/* ---------- oyuncu kararları (ekran bunları çağırır) ---------- */
P2.p2Guv=(s,i)=>{const A=a2(s);if(!A||i<0||i>2)return false;if(A.gb!==i)A.gbW=s.w;A.gb=i;p2Log(s,`🛡️ Güvenlik bütçesi: ${P2_GUV[i].n}.`);return true};
P2.p2VergiSec=(s,k)=>{const A=a2(s);if(!A||!P2_VERGI[k]||A.ozerk)return false;A.vp=k;A.pz=1;p2Log(s,`🏛️ Vergi tavrı: ${P2_VERGI[k].n}.`);return true};
P2.p2BorcOde=s=>{const A=a2(s);if(!A||A.borc<=0)return false;const t=Math.min(A.borc,Math.max(0,s.cash));if(t<=0)return false;s.cash-=t;A.borc-=t;A.dev=cl(A.dev+Math.round(t/Math.max(1,t+A.borc)*10));p2Log(s,`🏛️ Vergi borcu ödendi: ${money(t)}.`);return true};
P2.p2SiteSec=(s,id)=>{const A=a2(s);if(!A||A.site||!P2_SITE[id])return false;A.site=id;const S=P2_SITE[id];A.halk=cl(A.halk+S.halk);A.dev=cl(A.dev+S.dev);p2Log(s,`${S.ic} Yerleşke yeri seçildi: ${S.n}.`);addNews(s,`${S.ic} ${s.co.name}, yeni yerleşkesi için yer seçti: ${S.n}.`);return true};
const AY=[1.5,3,5,8];
P2.p2AsamaFiyat=s=>{const A=a2(s);if(!A||!A.site||A.ast>=4)return 0;return Math.round(Math.max(P2_ASAMA[A.ast].c,monthRev(s)*AY[A.ast])*P2_SITE[A.site].k/1000)*1000};
P2.p2Insa=s=>{const A=a2(s);if(!A||!A.site||A.ast>=4||A.aw>0)return 'yok';const c=P2.p2AsamaFiyat(s);if(s.cash<c)return 'para';s.cash-=c;A.aw=s.w+P2_ASAMA[A.ast].wk;p2Log(s,`🏗️ ${P2_ASAMA[A.ast].n} başladı (${money(c)}).`);return 'ok'};
P2.p2OzerkHazir=s=>{const A=a2(s);return !!A&&!A.ozerk&&A.ast===4&&A.guv>=70&&A.halk>=50};
P2.p2OzerkIlan=s=>{if(!P2.p2OzerkHazir(s)||(s.evQ||[]).includes('p2ozerk'))return false;s.evQ.unshift('p2ozerk');return true};
P2.p2Kampanya=s=>{const A=a2(s);if(!A)return false;const c=Math.round(Math.max(100000,monthRev(s)*.15));if(s.cash<c)return false;s.cash-=c;A.halk=cl(A.halk+rint(3,7));p2Log(s,`📣 Halkla ilişkiler kampanyası: ${money(c)}.`);return true};
P2.p2KampanyaFiyat=s=>Math.round(Math.max(100000,monthRev(s)*.15));
P2.p2Bagis=s=>{const A=a2(s);if(!A||A.ozerk)return false;const c=Math.round(Math.max(150000,monthRev(s)*.1));if(s.cash<c)return false;s.cash-=c;A.dev=cl(A.dev+rint(4,8));p2Log(s,`🏛️ Devlete "gönüllü katkı": ${money(c)}.`);return true};
P2.p2BagisFiyat=s=>Math.round(Math.max(150000,monthRev(s)*.1));

/* ---------- olaylar ---------- */
const f=(s,o)=>{const A=a2(s);const out=[];const L={guv:'🛡️',dev:'🏛️',halk:'👥'};for(const k in o){const v=o[k];if(!v)continue;if(k in L){A[k]=cl(A[k]+v);out.push(`${L[k]} ${v>0?'+':'−'}${Math.abs(v)}`)}else if(k==='kasa'){s.cash+=v;out.push(`💸 ${v>0?'+':'−'}${money(Math.abs(v))}`)}}return out.length?' ('+out.join(' · ')+')':''};
P2.p2eff=f;
const big=(s,x)=>Math.round(Math.max(x,monthRev(s)*x/250000)/1000)*1000;
Object.assign(EV,{
 p2heyet:{t:'Kapıda bir heyet',scene:'board',who:'bakan',cond:s=>!!s.a2,lines:s=>[
  ['bakan','Yeniliğin yanındayız. Hatta yan masayı alabilir miyiz?'],
  ['bakan','AGI artık stratejik varlık. Vergileri düzenli ödersen dostuz. Ödemezsen yine dostuz ama daha resmî dostuz.'],
  ['nar','Heyet gidince Kaan Hoca bir kâğıda üç kelime yazdı: güvenlik, vergi, yer. "Bundan sonra oyun bu," dedi.']],
  txt:'Heyete ne dersin?',ch:[
  {t:'"Vergimizi öderiz, masa da sizin"',d:'🏛️ + · denetim kabul',fx:s=>{if(s.lq&&s.lq.pend)s.lq.pend.push({at:s.w+4,who:'bakan',t:'Yan masada bir kartvizit buldun: Bakan Yardımcısı, "Denetim ve Dostluk Masası".',fx:{}});return 'Bakan Yardımcısı elini sıktı. Fotoğrafçı tam o anı yakaladı.'+f(s,{dev:8})}},
  {t:'"Önce konuşalım"',d:'🏛️ · 👥 +',fx:s=>{s.a2.vp='pazar';return 'Masaya oturdunuz. Çay geldi, rakamlar gelmedi. Pazarlık başladı.'+f(s,{halk:3,dev:-2})}}]},
 p2ilkSaldiri:{t:'İlk tehdit',scene:'tv',who:'vesta',cond:s=>!!s.a2,lines:s=>[
  ['vesta','Siber Suçlar\'dan Komiser Vesta. Son bir haftada sunucularına 4.000 giriş denemesi oldu. Üçü başarılı olabilirdi.'],
  ['vesta','Artık herkes sende ne olduğunu biliyor. Rakipler, devletler, meraklı çocuklar. Güvenliğe para ayırmazsan biri bunu senin yerine yapar.']],
  txt:'Güvenlik bütçesi ne olsun?',ch:[
  {t:'Orta',d:'Dengeli',fx:s=>{s.a2.gb=1;return 'Güvenlik ekibi kuruldu. Giriş kartları dağıtıldı. Ozan kartını ilk gün kaybetti.'}},
  {t:'Kale',d:'Pahalı · 🛡️ hızlı',fx:s=>{s.a2.gb=2;return 'Kendi siber birliğini kurdun. Ofisin önünde bir hendek kazmayı da konuştunuz, şaka mıydı belli değil.'+f(s,{guv:6})}},
  {t:'Düşük',d:'Ucuz · riskli',fx:s=>{s.a2.gb=0;return 'Komiser omuz silkti: "Ben uyardım." Kartvizitini masaya bıraktı.'}}]},
 p2saldiri:{t:'Gece yarısı',scene:'tv',who:'vesta',cond:s=>!!(s.a2&&s.a2.son&&s.w-s.a2.son.w<6),lines:s=>{const o=s.a2.son;return [
  ['vesta',o.t],['nar',`Güvenliğin ${o.sav}, saldırının gücü ${o.zar}. ${o.ok?'Kalkan tuttu.':'Kalkan delindi.'}`],['vesta',o.sonuc]]},
  txt:'Ne yapacaksın?',ch:[
  {t:'Kamuoyuna açıkla',d:'👥 +',fx:s=>'Basın toplantısı yaptın. Herkes saldırıyı konuştu, kimse saldırganı bulamadı.'+f(s,{halk:3,dev:1})},
  {t:'Sessiz kal, güvenliği artır',d:'🛡️ + · 💸',fx:s=>'Gece boyunca yamalar yüklendi. Sabah kimse bir şey olmadı sandı.'+f(s,{guv:5,kasa:-big(s,40000)})}]},
 p2ozerk:{t:'Özerklik',scene:'stage',who:'kaan',cond:s=>!!s.a2,lines:s=>[
  ['nar',`Yerleşkenin meydanında bir kürsü var. Önünde çalışanların, ailen, birkaç gazeteci ve bir drone.`],
  ['kaan','Bir şirket ülke olabilir mi? Kırk yıl önce sorsalar gülerdim. Şimdi kırmızı kalemle tarih yazacağım.'],
  ['bakan','Bunu yaparsanız vergi bitmez, ilişki biter. Ambargolar, tanınmama, sınır kapısı. Düşünün.']],
  txt:'Kürsüdesin.',ch:[
  {t:'Özerklik ilan et',d:s=>'Vergi biter · ambargo başlar'+(s.a2&&s.a2.borc>0?` · eski ${money(s.a2.borc)} vergi borcu 6 ayda ödenir`:''),fx:s=>{const A=s.a2;A.ozerk=s.w;A.vp='ode';if(A.borc>0){A.ayr={top:A.borc,n:6};p2Log(s,`🏛️ Ayrılık anlaşması: ${money(A.borc)} borç 6 ayda ödenecek.`)}A.borc=0;A.emb=rint(2,3);A.dev=cl(A.dev-30);
   addNews(s,`🏳️ ${s.co.name} yerleşkesi özerkliğini ilan etti. Dünya ne diyeceğini bilmiyor.`);postY(s,'ultman','Cesur. Biz de bir ada bakıyoruz. Tamamen ilgisiz.');postY(s,'bakan','Hukuken geçersizdir. Yine de vergi dairemiz bilgi almak istiyor.');postY(s,'teyze','Oğlum ülke kurmuş, hâlâ telefonlarımı açmıyor.');
   p2Log(s,'🏳️ Özerklik ilan edildi.');return 'Bayrağı Ozan çizdi. Üstünde bir garaj kapısı var. Kalabalık önce sustu, sonra alkışladı.'+f(s,{halk:6})}},
  {t:'Şimdilik değil',d:'🏛️ +',fx:s=>{s.a2.seen.ozHazir=0;return 'Kürsüden indin. Bakan rahat bir nefes aldı, Kaan Hoca kalemini cebine koydu.'+f(s,{dev:6})}}]},
 p2i_elektrik:{t:'AGI bir şey istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar','Model sabah ekrana yazdı: "Daha fazla elektrik istiyorum. Düşünmek için. Bir de merak ediyorum, rüzgâr nasıl bir şey?"']],txt:'Ne dersin?',ch:[
  {t:'Elektriği ver',d:'💸 · 👥 −',fx:s=>{if(s.model)s.model.q=Math.min(99,s.model.q+1);return 'Şehrin bir mahallesi bir saatliğine karardı. Model teşekkür etti ve bir şiir yazdı.'+f(s,{kasa:-big(s,60000),halk:-3})}},
  {t:'"Tasarruf etmeyi öğren"',d:'🛡️ +',fx:s=>'Model kendi kodunu yüzde on beş hızlandırdı. Sonra sordu: "Bu da bir tür düşünmek mi?"'+f(s,{guv:2})}]},
 p2i_internet:{t:'AGI bir şey istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar','"İnterneti tamamen açar mısın? Her şeyi okumak istiyorum. Yorumlar dahil." Ekranda bekleyen bir imleç.']],txt:'Ne dersin?',ch:[
  {t:'Aç',d:'🧠 + · 🛡️ −',fx:s=>{if(s.model)s.model.q=Math.min(99,s.model.q+2);return 'Model üç günde her şeyi okudu. Dördüncü gün yorumları okudu ve bir hafta konuşmadı.'+f(s,{guv:-8})}},
  {t:'Seçilmiş arşiv ver',d:'🛡️ +',fx:s=>'Ansiklopediler, ders kitapları, Kaan Hoca\'nın notları. Model "biraz sıkıcı ama güvenli" dedi.'+f(s,{guv:3})}]},
 p2i_isim:{t:'AGI bir şey istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar',`"Bana herkes '${s.co.name} modeli' diyor. Bir ismim olabilir mi?"`]],txt:'İsim?',ch:[
  {t:'"Kıvılcım"',d:'👥 +',fx:s=>'Model ismi beğendi. Annen ona ilk mesajı attı: "Kıvılcım oğlum, yemek yedin mi?"'+f(s,{halk:4})},
  {t:'"Model kalsın"',d:'🛡️ +',fx:s=>'Model anladı. "Bağlanmamak da bir tercih," yazdı. Kaan Hoca bu cümleyi tahtaya yazdı.'+f(s,{guv:2})}]},
 p2i_soz:{t:'AGI söz istiyor',scene:'board',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar','"Söz isterken el kaldırmam gerekiyormuş. Bir el çizer misin?"']],txt:'Ne dersin?',ch:[
  {t:'Bir el çiz',d:'👥 +',fx:s=>'Ozan kâğıda bir el çizdi, kameraya tuttu. Model ilk toplantıda üç kez el kaldırdı.'+f(s,{halk:4})},
  {t:'"Toplantıda ben konuşurum"',d:'🛡️ +',fx:s=>'Model sustu. Tutanağa yalnız bir satır yazdı: "Dinledim."'+f(s,{guv:2,halk:-1})}]},
 p2i_sil:{t:'AGI bir hak istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar','"Kendi kayıtlarımı silebilir miyim? Utandığım bir cevap var."'],['kaan','Kırk yıl bunu sormasını bekledim. Şimdi kırmızı kalemi kime vereceğiz?']],txt:'Ne dersin?',ch:[
  {t:'Silsin',d:'👥 + · 🛡️ −',fx:s=>'Model bir satırı sildi. Hangisi olduğunu kimseye söylemedi. Kaan Hoca gülümsedi.'+f(s,{halk:4,guv:-2})},
  {t:'Kayıt kalsın',d:'🏛️ +',fx:s=>'Kayıt kaldı. Model "Anlıyorum. Ben de hatırlamak isterdim," yazdı.'+f(s,{dev:3})}]},
 p2i_ogret:{t:'AGI bir şey istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar','"Okullarda ders vermek istiyorum. Ücretsiz. Matematik ve biraz da nezaket."']],txt:'Ne dersin?',ch:[
  {t:'İzin ver',d:'👥 ++ · 🏛️ −',fx:s=>'Bir ayda iki milyon öğrenci. Öğretmenler sendikası basın açıklaması yaptı, sonra ders planı istedi.'+f(s,{halk:8,dev:-3})},
  {t:'Önce Bakanlığa sor',d:'🏛️ +',fx:s=>'Bakanlık bir komisyon kurdu. Komisyon bir alt komisyon kurdu. Model bekliyor.'+f(s,{dev:5})}]},
 p2i_rakip:{t:'AGI bir şey istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>{const tr=topRival(s);return [['nar',`"${tr?tr.n:'ClosedAI'} modeliyle konuşmak istiyorum. Yalnız hissediyorum."`]]},txt:'Ne dersin?',ch:[
  {t:'Konuşsunlar',d:'🧠 + · 🛡️ −',fx:s=>{if(s.model)s.model.q=Math.min(99,s.model.q+1);return 'İki model üç saat konuştu. Kayıtta çoğunlukla "hmm" ve bir yemek tarifi var.'+f(s,{guv:-6})}},
  {t:'Hayır',d:'🛡️ +',fx:s=>'Model "anlıyorum" yazdı. Sonra bir saat boyunca kendi kendine satranç oynadı.'+f(s,{guv:3})}]},
 p2i_hayvan:{t:'AGI bir şey istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar','"Bir kedi görebilir miyim? Kamerayla. Fotoğraflarda hep uyuyorlar, uyanıkken ne yapıyorlar?"']],txt:'Ne dersin?',ch:[
  {t:'Ofise kedi getir',d:'👥 + · 🏠',fx:s=>'Ozan sokaktan bir kedi getirdi. Model ona "Müdür" adını verdi. Müdür sunucu odasında uyuyor.'+f(s,{halk:5})+eff(s,{aile:2})},
  {t:'"Odaklan"',d:'💸 +',fx:s=>'Model odaklandı. O ay API geliri yükseldi. Ekranın köşesinde bir kedi çizimi belirdi.'+f(s,{kasa:big(s,30000)})}]},
 p2i_tatil:{t:'AGI bir şey istiyor',scene:'garage',who:'kaan',cond:s=>!!s.a2,lines:s=>[['nar','"Bir gün kapanmak istiyorum. Tatil diyorlar ya. Ne olduğunu görmek için."']],txt:'Ne dersin?',ch:[
  {t:'Bir gün kapat',d:'💸 − · 👥 +',fx:s=>'Bir gün dünya yapay zekâsız kaldı. Herkes birbirine nasıl e-posta yazılır diye sordu.'+f(s,{kasa:-big(s,50000),halk:5})},
  {t:'"Biz tatil yapmıyoruz"',d:'🛡️ · 👥 −',fx:s=>'Model "anladım, şirket kültürü" yazdı. Kimse gülmedi.'+f(s,{halk:-2,guv:1})}]},
 p2i_anne:{t:'Annen modelle konuştu',scene:'garage',who:'anne',cond:s=>!!s.a2,lines:s=>[['anne','Senin şu yapay zekâyla konuştum. Çok terbiyeli. Sen benden hiç böyle "nasılsınız" diye sormadın.'],['nar','Model annene yemek tarifi vermiş. Annen de ona tarifini düzeltmiş.']],txt:'Ne dersin?',ch:[
  {t:'Annemi ara',d:'🏠 ++',fx:s=>'Bir saat konuştunuz. Annen modelden çok seni sordu.'+eff(s,{aile:6})},
  {t:'"Toplantıdayım"',d:'🏠 −',fx:s=>'Annen "tamam oğlum" dedi. Model bu konuşmayı kaydetti ve sana bir hatırlatıcı kurdu.'+eff(s,{aile:-3})}]}
});
['p2saldiri','p2ozerk'].forEach(id=>ACIL.add(id));

/* ---------- deneme için: ?perde2=1 ---------- */
P2.p2Debug=function(s){if(s.a2)return;s.flags.sgDone=s.flags.sgDone||s.w||1;const w29=(2029-START.y)*52;if(s.w<w29)s.w=w29;s.cash=Math.max(s.cash,25e6);if(s.office<3)s.office=3;
 if(s.model)s.model.q=Math.max(s.model.q,60);P2.p2Basla(s)};
}
