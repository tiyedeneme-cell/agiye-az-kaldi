/* AGI'ye Az Kaldı v0.12 (Deney 18) — yeniden test raporuna (19.12.2026) göre motor düzeltmeleri. Ekran kodu yok, simülasyon da yükler.
   - Tempo (sayfa 06, P1): ilk 20 haftada zamanın durduğu hafta sayısı 9'a insin. Öğretici notlar zamanı durdurmaz, "Yeni açılanlar" kartına gider.
     Zaman para tükenince, ilk yayında, geri dönüşsüz seçimlerde ve gerçek kararlarda durur. Sıradaki iş kendiliğinden başlıyorsa iş bitişi durdurmaz.
   - Yeniden başlama (sayfa 12, P0): yeni girişim eski yerleşkenin faturasını taşımaz; eski yerleşke bağımsız bir komşu olur.
     İkinci iflastan sonra da devam yolu açık: eski şirket arşive yazılır (ad, üç ilişki, çözülmemiş bir söz), yeni şirket sıfırdan kurulur.
   - Kısa metin (sayfa 07): Kaan'ın ilk konuşması iki replik; ilk model, ilk kötü yorum ve heyet metinleri kısaldı.
   meclis.js'ten sonra yüklenir. */
'use strict';
{
const D=G;
/* ---------- kısa metinler ---------- */
if(EV.intro){const ch=EV.intro.ch;EV.intro.lines=s=>[['nar',`Babanın garajı, eski bir bilgisayar ve ${money(s.cash)}.`],['kaan','Ben Kaan. İlk işin bir veri seti. Gerisini yolda anlatırım.']];if(ch&&ch[0])ch[0].t='Başlayalım'}
if(EV.tutModel)EV.tutModel.lines=s=>[['kaan','Bilgisayar eğitimi üstlendi. Araştırma ve mühendislik sende.']];
if(EV.flop){const _l=EV.flop.lines;EV.flop.lines=s=>{const L=_l(s);return L.map(x=>x[0]==='gen1'?['gen1','“Başkent neresi?” dedim. “Sen nereli olmasını isterdin?” dedi.']:x).filter(x=>!(x[0]==='sen'&&x[1]==='...'))}}
if(EV.p2ilkSaldiri){const _l=EV.p2ilkSaldiri.lines;EV.p2ilkSaldiri.lines=s=>_l(s).map(x=>x[0]==='vesta'&&/^Siber Suçlar/.test(x[1])?['vesta','Komiser Vesta. Komisyondaki işimi bıraktım, yerleşkenin güvenliği artık bende. Bu hafta 4.000 giriş denemesi oldu.']:x)}

/* ---------- tempo ---------- */
const ogretici=id=>/^ac_/.test(id)||!!(EV[id]&&EV[id].tut);
D.ogretici=ogretici;
function gorevEkle(s,id){s.gorev=s.gorev||[];if(!s.gorev.some(g=>g.id===id)){s.gorev.unshift({id,w:s.w,t:(EV[id]&&EV[id].t)||id});s.gorev=s.gorev.slice(0,6)}}
D.gorevEkle=gorevEkle;
{const _wt=weekTick;D.weekTick=weekTick=function(s){
 const R=_wt(s);if(!G.HFT||s.ended)return R;
 /* hizmet ölçüsü için haftalık kullanıcı ve hizmet (sayfa 13) */
 {const u=users(s),sv=svc(s);s.uHaft=[(s.uHaft&&s.uHaft[1])||u,u,Math.round(u*sv)]}
 /* öğretici notlar: kuyruktan çıkar, karta yaz */
 const q=s.evQ.filter(ogretici);if(q.length){for(const id of q){gorevEkle(s,id);s.seen[id]=s.w}s.evQ=s.evQ.filter(id=>!ogretici(id))}
 /* ilk 20 haftada sıradan olaylar en az 4 hafta arayla gelir */
 if(s.w<=20&&s.evQ.length){const acil=id=>typeof acilOlay==='function'?acilOlay(id):true;const sira=s.evQ.filter(id=>!acil(id));
  if(sira.length&&s.w-(s.flags.sonSira==null?-9:s.flags.sonSira)<4){s.evB=s.evB||[];for(const id of sira.reverse())if(!s.evB.includes(id))s.evB.unshift(id);s.evQ=s.evQ.filter(id=>acil(id))}
  else if(sira.length)s.flags.sonSira=s.w}
 if(!s.evQ.length)R.stop=R.stop.filter(x=>x!=='olay');
 /* ilk 20 haftada çeyrek haber bülteni zamanı durdurmaz (haberler Dünya akışında) */
 if(s.w<=20)R.stop=R.stop.filter(x=>x!=='haber');
 /* iş bitişi: sıradaki iş kendiliğinden başladıysa durma (ilk seferinde öğretmek için durur) */
 if(R.stop.includes('gig')&&(s.flags.gigDur=(s.flags.gigDur||0)+1)>1&&typeof curJob==='function'&&(curJob(s)||(s.mp&&s.mp.phase==='egitim')))R.stop=R.stop.filter(x=>x!=='gig');  /* sıran boşsa ama makine eğitiyorsa zaman akar */
 /* araştırma bitişi ve teslimat: not olarak kalır, zaman akar */
 R.stop=R.stop.filter(x=>x!=='teslimat'&&!(x==='arastirma'&&typeof curJob==='function'&&curJob(s)));
 /* model eğitimi bitti / model hazır: yalnız ilk modelde durur */
 if(R.stop.includes('cila')&&((s.models||[]).length>0||!(s.mp&&s.mp.phase==='cila')))R.stop=R.stop.filter(x=>x!=='cila');
 return R}}

/* ---------- yeniden başlama ---------- */
const FAMR=['aile','itb','inc'];
function arsivle(s){s.arsiv=s.arsiv||[];
 const soz=(s.lq&&s.lq.pend&&s.lq.pend[0]&&s.lq.pend[0].t)||(s.gorev&&s.gorev[0]&&s.gorev[0].t)||'Babana verdiğin söz: garajı boş bırakmamak.';
 s.arsiv.unshift({ad:s.co.name,w:s.w,yil:yearOf(s.w),m:FAMR.map(k=>Math.round((s.m4&&s.m4[k])||0)),soz,agi:!!s.a2,yer:s.a2&&s.a2.site?P2_SITE[s.a2.site].n:null,ozerk:!!(s.a2&&s.a2.ozerk)});s.arsiv=s.arsiv.slice(0,6)}
D.arsivle=arsivle;
function yerlesketenAyril(s){const A=s.a2;if(!A)return;
 if(A.site){s.komsu={ad:s.co.name+' Yerleşkesi',site:A.site,ozerk:!!A.ozerk,w:s.w};addNews(s,`🏳️ ${s.komsu.ad} artık bağımsız. Kurucusu yeni bir girişimle garaja döndü.`)}
 delete s.a2;if(s.flags){s.flags.agiP2=0;s.flags.perde2=0}
 /* AGI'ye ulaşmış model sende kalır; yeniden yayınlarsan ikinci bölüm yeni şirketle, temiz sicille açılır */
}
if(G.restartEra){const _r=restartEra;D.restartEra=restartEra=function(s){yerlesketenAyril(s);_r(s);s.acc={rev:0,br:{}};s.loan=0;s.cloud=0;
 if(s.lq&&s.lq.pend)s.lq.pend.push({at:s.w+3,who:'baba',t:'Arabayı nereye park edeyim? Şaka. Kapı açık.',fx:{}});
 if(s.komsu)s.flags.komsuW=s.w+8}}
if(EV.yeniden&&EV.yeniden.ch&&EV.yeniden.ch[0]){const c=EV.yeniden.ch[0];c.fx=s=>{restartEra(s);return 'Garaja döndün. Baban kapının önüne bir sandalye daha koydu.'}}
/* ikinci ve sonraki iflaslar: oyun bitmesin, yeni şirket kurulabilsin */
{const _wt=weekTick;D.weekTick=weekTick=function(s){const R=_wt(s);
 if(G.HFT&&s.ended==='iflas'&&(s.era||0)>=1&&EV.yeniden2&&s.negM>=3){s.ended=null;s.negM=0;if(!s.evQ.includes('yeniden2'))s.evQ.unshift('yeniden2');if(!R.stop.includes('olay'))R.stop.push('olay')}
 if(s.komsu&&s.flags.komsuW&&s.w>=s.flags.komsuW&&!s.komsuK){s.flags.komsuW=0;s.evB=s.evB||[];if(!s.evB.includes('komsuIs'))s.evB.push('komsuIs')}
 if(s.komsuK&&s.w>=s.komsuK.until){s.komsuK=null;R.notes.push('🤝 Komşu yerleşkeyle hizmet sözleşmesi bitti.')}
 return R}}
const YENI_AD=['Kıvılcım','Çıra','Fener','Pusula','Yıldız','Kandil','Meşale','Şafak'];
EV.yeniden2={t:'Bir kez daha',scene:'garage',who:'baba',major:1,lines:s=>[
 ['nar','Kasa üç aydır ekside. Bu sefer banka aramadı, mektup yazdı.'],
 ['baba','Garajın anahtarı yine paspasın altında. Arabayı zaten sattım.']],
 txt:'Ne yaparsın?',ch:[
 {t:'Yeni şirket kur',d:s=>`Eski şirket arşive · 💰 4.800 $ · borç 0 · yeni ad`,fx:s=>{const eski=s.co.name;arsivle(s);restartEra(s);
   const ad=(YENI_AD.find(x=>!(s.arsiv||[]).some(a=>a.ad.startsWith(x)))||'Yeni')+' '+(['AI','Labs','Zekâ'][Math.floor(Math.random()*3)]);s.co.name=ad;s.own=1;
   addNews(s,`🌱 ${eski} kapandı. Kurucusu aynı garajda ${ad} adıyla yeniden başladı.`);
   return `${eski} artık arşivde. Kapının üstüne yeni bir kâğıt yapıştırdın: ${ad}.`}},
 {t:'Şirketi kapat',d:'Oyun biter',fx:s=>{s.ended='iflas';return ''}}]};
if(G.ACIL)ACIL.add('yeniden2');
EV.komsuIs={t:'Eski yerleşkeden bir telefon',scene:'board',who:'kaan',cond:s=>!!s.komsu&&!s.komsuK,lines:s=>[
 ['nar',`${s.komsu.ad} aradı. Bir zamanlar senin olan yerleşke, şimdi müşteri olmak istiyor.`],
 ['kaan','Kendi kurduğun yere hizmet satmak garip. Ama faturayı onlar ödüyor.']],
 txt:'Ne dersin?',ch:[
 {t:'Bir yıllık sözleşme',d:s=>`💰 ayda +${money(komsuAy(s))} · 12 ay`,fx:s=>{s.komsuK={amt:komsuAy(s),until:s.w+52};return 'Sözleşmeyi eski odanda imzaladın. Masada hâlâ senin kupan duruyordu.'}},
 {t:'Teşekkür et, geç',d:'',fx:s=>'Telefonu kapattın. Kaan Hoca "geçmişe hizmet etmek de bir iş" dedi, sonra sustu.'}]};
function komsuAy(s){return Math.round(Math.max(3000,monthRev(s)*.08)/100)*100}
{const _mr=monthRev;D.monthRev=monthRev=function(s){const v=_mr(s);return s.komsuK?v+s.komsuK.amt:v}}
}
