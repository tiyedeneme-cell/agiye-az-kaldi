/* AGI'ye Az Kaldı — hikâye sahneleri ve olaylar */
'use strict';
var G = (typeof window!=='undefined'?window:globalThis);

const C=(s)=>s.co.name, F=(s)=>s.f.name;
const cofW=s=>s.cof?s.cof.id:'hala';
const cofN=s=>s.cof?byId(COFS,s.cof.id).n:'Nermin Hala';
G.cofW=cofW;

/* her olay: id, who, t (başlık), lines (diyalog, isteğe bağlı), txt, ch:[{t, d, req, fx}] */
G.EV={};
function E(o){if(!o.ch)o.ch=[{t:'Devam',fx:()=>''}];
 for(const c of o.ch)if(c.cost){const r0=c.req,cf=c.cost;c.req=s=>(!r0||r0(s))&&cf(s)<=s.cash}
 EV[o.id]=o;return o}

/* ---------- hikâye ---------- */
E({id:'intro',who:'hala',scene:'garage',t:'Bir garaj, bir hayal',lines:s=>[
 ['nar',`${dateStr(0)}, ${byId(CITIES,s.co.city).n}. Bir garaj, iki ekran kartı, bir uzatma kablosu ve sınırsız özgüven.`],
 ['hala',`${F(s)}, yavrum. Komşular soruyor: "Garajdan uğultu geliyor, sizinki bitcoin mi kazıyor?" Ne diyeyim?`],
 ['sen','"Yapay genel zekâ inşa ediyor" de, Hala.'],
 ['hala','Onu dersem beni de ilaçlarlar. "Bilgisayarcı" diyorum, olur biter.'],
 ...(s.cof?[[cofW(s),s.cof.id==='defne'?`Hala haklı. Ayrıca ${money(s.cash)} ile ancak kedi zekâsında bir model eğitiriz. Uykulu bir kedi.`:s.cof.id==='kerem'?`Hesapladım: bu parayla altı ay dayanırız. Yedinci ay Hala'nın dolmasıyla, sekizinci ay umutla.`:s.cof.id==='zeynep'?`Önce kullanıcı, sonra fatura. Herkes böyle yapıyor. Değil mi? Değil mi?`:`Hala, bu bir web3... pardon, AGI projesi. Fatura diye bir kavram kalmayacak.`]]:[['nar','Ortağın yok. Toplantılar kısa sürüyor, tartışmaları hep sen kazanıyorsun.']]),
 ['hala','Ben anlamam bu işlerden. Ama senin yapay zekân dolma sarmayı bilmiyorsa hiç uğraşma bence. Al, sıcak sıcak.'],
 ['nar',`İlk hedef: bir model eğit, yayınla ve para bitmeden yatırımcı bul. ${C(s)} yola çıkıyor.`]
]});

E({id:'seed',who:'marc',scene:'garage',t:'Garaja bir yatırımcı geldi',lines:s=>[
 ['nar','Garajın kapısı çaldı. Kapıda yelek giymiş, kafası yumurta gibi parlayan bir adam. Elinde 40 sayfalık bir manifesto.'],
 ['marc',`Ben Marc. Yazılım dünyayı yiyor. Siz de ${C(s)} ile dünyayı yiyeceksiniz. Manifestomu okudunuz mu?`],
 ['sen','Daha... başlığını okudum.'],
 ['marc','Mükemmel, kimse okumuyor. Size erken bir çek yazmak istiyorum. Karşılığında şirketin küçük bir parçası ve her ay bir podcast.'],
 [cofW(s),'Nakit iyi olur. Bulut faturası geldi. Faturanın da bir manifestosu var.']
],txt:s=>`Marc ${money(1.5e6*diffOf(s).cash)} tohum yatırımı teklif ediyor, karşılığında şirketin %12'si.`,ch:[
 {t:'Çeki al',d:s=>money(1.5e6*diffOf(s).cash)+' nakit, payın %12 azalır',fx:s=>{const x=1.5e6*diffOf(s).cash;s.cash+=x;dilute(s,.12,'Tohum fonu (Marc)','seed');s.hype=clamp(s.hype+4,0,100);s.flags.seed=1;return `${money(x)} hesapta. Marc gitmeden önce garajın fotoğrafını çekti: "Bu fotoğraf bir gün müzede olacak." Arka planda dolma tenceresi var.`}},
 {t:'Bağımsız kal',d:'Hala 150 bin $ verir, payın sende kalır',fx:s=>{s.cash+=1.5e5;s.flags.seed=2;return 'Marc kibarca gitti ve bir blog yazısı yazdı: "Bağımsızlık bir hata mı?" Nermin Hala sana zarf ve bir tencere daha dolma verdi.'}}
]});
E({id:'firstModel',who:'cof',t:'İlk model yayında',lines:s=>[
 [cofW(s),`Yayındayız! ${C(s)} v${s.relV||1}. Arena puanı ${s.q}. ClosedAI'ın üç yıl önceki modeli kadar iyi.`],
 ['sen','Üç yıl önce mi?'],
 [cofW(s),'Basın bültenine "sektör lideri seviyesinde" yazdık. Hangi sektör, hangi yıl, yazmadık.'],
 ['hala','Ben de denedim yavrum. Dolma tarifi sordum, "Harika bir soru!" dedi. Sonra pirinç yerine kinoa yazdı. Sildim.'],
 ['nar','Kullanıcılar gelmeye başlayacak. Her kullanıcı sunucu demek, sunucu da para.']
]});

E({id:'act2',who:'ultman',scene:'stage',stageTxt:'AI ZİRVESİ 2025',t:'Perde 2: Yarış',lines:s=>[
 ['nar','Bir teknoloji konferansı, sahne arkası. Sam Ultman elinde 14 dolarlık bir matcha ile yaklaşıyor. Gülümsüyor, gözleri gülmüyor.'],
 ['ultman',`merhaba. ${F(s)} değil mi? ${C(s)}. duydum. çok... sevimli bir şirket.`],
 ['sen','Sevimli mi?'],
 ['ultman','evet. küçük şeyleri severim. sonra satın alırım.'],
 ['ultman','bir tavsiye: agi\'den bahsetmeyi asla bırakma. ne olduğunu kimse bilmiyor. işin güzelliği de bu.']
],ch:[
 {t:'Kibarca teşekkür et',d:'Güven +3',fx:s=>{s.trust=clamp(s.trust+3,0,100);return 'Ultman gülümsedi ve telefonuna bir not aldı. Muhtemelen "satın alınacaklar" listesine.'}},
 {t:'Laf sok: "Sizinki de sevimliydi, 2019\'da"',d:'Hype +10, ClosedAI seni takibe alır',fx:s=>{s.hype=clamp(s.hype+10,0,100);s.rivals[0].next=Math.min(s.rivals[0].next,s.m+2);return 'Bir muhabir duydu, cümle bütün gün Y\'de dolaştı. Ultman küçük harflerle "lol" yazdı, sonra büyük harflerle avukatını aradı.'}}
]});

E({id:'elron1',who:'elron',t:'Elron Mosk seni fark etti',lines:s=>[
 ['nar','Gece 03.12. Telefonun titriyor. Elron Mosk, 200 milyon takipçisine seni yazmış:'],
 ['elron',`Matematikçiler çalışsın! ${C(s)} modeline 2+2'yi sordum, "Harika bir soru!" dedi. 😂😂`],
 [cofW(s),'Modelimiz 4 dedi. Ekran görüntüsü sahte. Ama sahtesini 30 milyon kişi gördü, gerçeğini 12 kişi.'],
 ['nar','Ne yapacaksın?']
],ch:[
 {t:'Laf sok: "Homurtu\'nun matematiği roketlerinin inişi kadar sağlam"',d:'Hype +12, güven -3, Elron kin tutar',fx:s=>{s.hype=clamp(s.hype+12,0,100);s.trust=clamp(s.trust-3,0,100);s.flags.feud=1;return 'Bir roket gifiyle cevap verdin. 40 milyon görüntülenme. Elron seni engelledi, engeli kaldırdı, sonra dava tehdidinde bulundu. Hepsi 11 dakikada.'}},
 {t:'İlan ver: "Matematikçiler gerçekten çalışsın, işe alıyoruz!"',d:'Hype +5, 2 araştırmacı katılır',fx:s=>{s.hype=clamp(s.hype+5,0,100);s.heads.R+=2;return 'İlana 4.000 başvuru geldi. İkisini işe aldın. Biri gerçekten matematikçi, öbürü Elron\'un eski stajyeri.'}}
]});

E({id:'act3',who:'jen',scene:s=>tierOf(s)===0?'garage':'office',t:'Perde 3: Çılgınlık',lines:s=>[
 ['nar','Piyasa kaynıyor. Her hafta yeni bir "rekor tur". Kapı çalıyor. Deri ceketli bir adam, arkasında deri ceketli iki koruma.'],
 ['jen',`${F(s)}! Ceketime bak. Yeni. Senin için giydim. Yarın başkası için giyeceğim.`],
 ['jen','Teklifim basit. Ben sana para veririm. Sen o parayla benden çip alırsın. Ben bunu gelir yazarım, hissem yükselir, sana daha çok para veririm.'],
 [cofW(s),'Yani para... sadece daire çizerek mi çoğalıyor?'],
 ['jen','Daire en mükemmel şekildir. Pizza daire. GPU fanı daire. Tesadüf mü sence?']
],ch:[
 {t:'Anlaşmayı kabul et',d:'Değerlemenin %8\'i kadar yatırım; karşılığında 18 ay zorunlu GPU alımı',req:s=>!s.flags.green,fx:s=>{const inv=byId(INVS,'green');const o=makeOffer(s,inv,'k');o.pre*=1.1;o.cash=o.pre*o.d/(1-o.d);if(o.cash>inv.max)o.cash=inv.max;acceptOffer(s,o);s.flags.jenAlly=1;return `Anlaştınız. ${money(o.cash)} gelecek ay hesabında. Karşılığında her ay ${money(o.cash*1.5/18)} GPU alacaksın, istesen de istemesen de. Daire tamamlandı.`}},
 {t:'Kibarca reddet',d:'Greenvidia teslimatları yavaşlayabilir',fx:s=>{s.flags.jenAngry=1;return '"Anlıyorum," dedi Jen. "Bu arada bekleme listesi biraz uzadı. 2031 civarı." Ceketini düzeltip gitti.'}}
]});

E({id:'deepsink',who:'deepsink',scene:'tv',t:'DeepSink şoku',lines:s=>[
 ['nar','Pazartesi sabahı. Hangzhou\'dan bir laboratuvar, ClosedAI kadar iyi bir modeli kırkta bir maliyetle eğittiğini açıkladı. Bedavaya yayınladı.'],
 ['deepsink','Merhaba. Biz küçük bir ekibiz. Asıl işimiz borsa. Bunu hafta sonu yaptık. Kusura bakmayın.'],
 ['nar','Greenvidia bir günde %17 düştü. Bir fon yöneticisi canlı yayında "YAN PROJE NE DEMEK?" diye bağırdı.'],
 [cofW(s),'Fiyatları düşürmemiz lazım. Ya da biz de hafta sonları çalışacağız.']
],ch:[
 {t:'Verimliliğe yüklen',d:'Moral +8, hype -5, araştırma verimlilik dalına döner',fx:s=>{s.morale=clamp(s.morale+8,0,100);s.hype=clamp(s.hype-5,0,100);for(const id of ['distill','moe'])if(!s.resDone[id]&&(byId(RESEARCH,id).req||[]).every(q=>s.resDone[q])){s.resCur=id;break}return 'Ekibe "ucuz ve iyi" dedin. Mühendisler Slack\'te ilk kez alkış emojisi kullandı.'}},
 {t:'"Ölçek kazanır! Daha çok GPU!"',d:'Hype +10, kurul +5, söz borcu +10',fx:s=>{s.hype=clamp(s.hype+10,0,100);s.board.conf=clamp(s.board.conf+5,0,100);s.promise+=10;return 'Jen Hong sana bir teşekkür kartı ve bir ceket gönderdi. Ceket bedenin değil ama mesaj net.'}}
],pre:s=>{s.rivals[3].q+=200;s.rivals[3].hype=90;s.priceWar=6;s.flags.dsDip=2;s.hype=clamp(s.hype-12,0,100)}});

E({id:'act4',who:'masa',scene:'board',t:'Perde 4: Zirve',lines:s=>[
 ['nar','Piyasa zirvede. Taksi şoförün sana GPU hissesi önerdi. Pistte özel bir jet iniyor. Kapı açılınca önce bir robot köpek iniyor.'],
 ['masa',`Genç dostum. Gözlerine baktım ve ${money(valuation(s)*.2)} gördüm.`],
 ['sen','Daha sunum yapmadım ki.'],
 ['masa','Sunuma gerek yok. Benim 300 yıllık bir planım var. Sen bu planın 17 dakikasısın. Tek şartım: bir yıl içinde AGI\'yi ilan edeceksin.'],
 [cofW(s),'Bu adam geçen sefer bir ofis paylaşım şirketine de aynısını söylemişti. O şirketin şimdi ofisi bile yok.'],
 ['masa','Geçmiş geçmişte kaldı. Gelecek ise Hardbank\'ta. Bir de robot köpekte.']
],ch:[
 {t:'Teklifi kabul et',d:'Değerlemenin 1,6 katından %10; kurula bir koltuk; 12 ayda "AGI" duyurusu şartı',req:s=>!s.flags.inv_hard&&s.ipo.state!==2,fx:s=>{const inv=byId(INVS,'hard');const o=makeOffer(s,inv,'k');o.d=.1;o.pre=valuation(s)*1.6;o.cash=Math.min(inv.max,o.pre*o.d/(1-o.d));if(s.co.np)o.cash*=.5;acceptOffer(s,o);return `Masa Gün çeki imzaladı: ${money(o.cash)}. Robot köpek de bir pati izi bastı. Hukukçular bunun bağlayıcı olup olmadığını tartışıyor.`}},
 {t:'Teşekkür et ve reddet',d:'Kurul biraz kızar',fx:s=>{s.board.conf=clamp(s.board.conf-5,0,100);s.trust=clamp(s.trust+3,0,100);return 'Masa Gün gülümsedi. "300 yılda bir kez reddedilirim," dedi. "Bugün o gün. Yarın tekrar sorarım."'}}
]});

E({id:'burrito',who:'burrito',t:'Dr. Burrito konuşuyor',lines:s=>[
 ['nar','Finans kanalı. Kulaklıklı, dağınık saçlı bir adam. Elinde tek bir grafik var. Hep tek bir grafik.'],
 ['burrito','Bu çizgi yapay zekâ gelirleri. Bu çizgi değerlemeler. Aradaki boşluğa bakın. Oraya bir uçak gemisi sığar. Ben buna 2000 yılı derim.'],
 ['burrito',`Mesela ${C(s)}. Değerleme ${money(valuation(s))}, yıllık gelir ${money(arrOf(s))}. Açığa satıyorum. Bu tweeti de birazdan sileceğim. Saygılar.`],
 [cofW(s),'Haklı olabilir mi? Ben de grafiğe baktım, boşluk gerçekten büyük.']
],ch:[
 {t:'Karşı saldırı: "Bu sefer farklı!"',d:'Hype +5, güven -5, kurul +3',fx:s=>{s.hype=clamp(s.hype+5,0,100);s.trust=clamp(s.trust-5,0,100);s.board.conf=clamp(s.board.conf+3,0,100);return 'Bir röportajda "bu sefer farklı" dedin. Arşivciler aynı cümleyi 1999\'dan, 1929\'dan ve 1637\'deki lale çılgınlığından buldu.'}},
 {t:'Kârlılık planı açıkla',d:'Hype -10, güven +10, kurul +5',fx:s=>{s.hype=clamp(s.hype-10,0,100);s.trust=clamp(s.trust+10,0,100);s.board.conf=clamp(s.board.conf+5,0,100);s.flags.prudent=1;return 'Sektörde "kâr" kelimesini kullanan ilk CEO oldun. Yan masadaki girişimci kelimeyi aramaya yazdı.'}}
]});

E({id:'pop',who:'nar',scene:'tv',t:'Perde 5: Büyük Ayılma',lines:s=>[
 ['nar','Bir salı sabahı. Önce küçük bir haber: büyük bir girişim gelirini "yeniden hesapladı". Sonra bir tane daha. Sonra hepsi.'],
 ['nar','Greenvidia bir günde %30 düştü. Sunumlardaki "yapay zekâ" kelimeleri sessizce "verimlilik" oldu.'],
 ['ultman','biz hep temkinliydik. lütfen eski tweetlerime bakmayın. silmeye çalışıyorum.'],
 ['jen','Ceketimi çıkardım. Üşüyorum. Ceket de satılık bu arada.'],
 [cofW(s),'Yatırımcılar artık tek bir şey soruyor: "Kâr ne zaman?" Ve şaka yapmıyorlar.'],
 ['nar','Sonraki 12 ay her şeyi belirleyecek. Ayakta kal.']
],ch:[
 {t:'Kemer sık: herkesten %30 küçül',d:'Giderler düşer, moral -15, güven -3',fx:s=>{let n=0;for(const d of DEPTS){const k=Math.floor(s.heads[d.id]*.3);s.heads[d.id]-=k;n+=k}s.cash-=payroll(s)*.3;s.morale=clamp(s.morale-15,0,100);s.trust=clamp(s.trust-3,0,100);return `${num(n)} kişiyle vedalaştın. Bülten "verimlilik yolculuğumuzda yeni bir sayfa" diyordu.`}},
 {t:'Dimdik dur, kimseyi çıkarma',d:'Moral +8, kurul -10',fx:s=>{s.morale=clamp(s.morale+8,0,100);s.board.conf=clamp(s.board.conf-10,0,100);return 'Ekibe "kimse gitmiyor" dedin. Kurul toplantısı buzdolabı gibi geçti.'}}
],pre:s=>{s.users*=.85;s.ent*=.8;s.hype=clamp(s.hype-35,0,100);if(s.flags.macro){s.credits=0;s.log.push('Macrosoft bulut kredilerini durdurdu.')}for(const r of s.rivals)r.hype*=.6;s.flags.popNow=0}});

/* ---------- sistem olayları ---------- */
E({id:'broke',who:'cof',t:'Kasa boş',txt:s=>`Hesapta ${money(s.cash)} var. Maaşlar ödenemedi. Muhasebeci "pozitif düşünelim" dedi, sonra ağladı.`,ch:[
 {t:'Acil köprü kredisi al',d:'İki aylık gider kadar borç, aylık %2 faiz; payın %10 azalır; kurul -15',req:s=>s.bridges<2,fx:s=>{const burn=Math.max(3e5,costs(s).total-s.revM);const amt=-s.cash+burn*2;s.cash+=amt;s.bridge+=amt;s.bridges++;dilute(s,.1,'Köprü kredisi sahipleri','bridge');s.board.conf=clamp(s.board.conf-15,0,100);return `${money(amt)} köprü kredisi aldın. Kreditörlerin gözü üzerinde.`}},
 {t:'Maaşları ertele ve yarı yarıya küçül',d:'Çalışanların yarısı gider, moral -35',req:s=>heads(s)>2&&s.bridges<2,fx:s=>{const pay=payroll(s);for(const d of DEPTS)s.heads[d.id]=Math.floor(s.heads[d.id]*.5);s.cash+=pay*.6;s.morale=clamp(s.morale-35,0,100);s.trust=clamp(s.trust-5,0,100);s.stars=[];return 'Ofisin yarısı boşaldı. Kalanlar bir süre maaşsız çalışmayı kabul etti. Yıldızların gitti.'}},
 {t:'Şirketi Macrosoft\'a yok pahasına sat',d:'Oyun biter',req:s=>s.bridges>=2&&(s.modelRel||s.users>1e5),fx:s=>{s.ended='satildi';s.flags.salePrice=Math.max(5e6,valuation(s)*.4);s.f.wealth+=s.f.pct*s.flags.salePrice/(s.flags.liq>1?1.5:1);return 'Macrosoft şirketi satın aldı. Basın bülteninde "yetenek kazanımı" yazıyordu. Yetenek sensin, kazanım onların.'}},
 {t:'İflas başvurusu yap',d:'Oyun biter',req:s=>s.bridges>=2,fx:s=>{s.ended='iflas';return 'Işıkları kapattın.'}}
],force:1});

E({id:'burnout',who:'cof',t:'Tükenmişlik',txt:s=>'Sabah kalktığında ellerin titriyordu. Doktor "en az iki ay dinlenmezsen bir daha kalkamazsın" dedi.',ch:[
 {t:'Dinlen',d:'İki ay boyunca ayda sadece 1 kurucu zamanı; kurul -15',fx:s=>{s.f.burns++;if(s.f.burns>=2){s.ended='tukenmis';return 'İkinci kez yıkıldın. Bu sefer bırakıyorsun.'}s.burnout=2;s.f.stress=60;s.board.conf=clamp(s.board.conf-15,0,100);return 'Telefonu kapattın. Şirket iki ay sensiz idare etmeye çalışacak.'}}
],force:1});

E({id:'coup',who:'board',t:'Yönetim kurulu darbesi',lines:s=>[
 ['nar','Cuma öğleden sonra. Bir video görüşmesine çağrılıyorsun. Kameraların hepsi açık, kimse gülümsemiyor.'],
 ['board',`${F(s)}, kurul olarak sana olan güvenimizi kaybettik. "İletişimde tutarlı olmadığın" sonucuna vardık. Bugün itibarıyla görevden alındın.`],
 ...(s.cof&&s.cof.id==='kerem'&&s.cof.loy<45?[['kerem','Geçici CEO olarak ben devam edeceğim. Kişisel değil.']]:[[cofW(s),'Ne? Bunu bana kimse söylemedi!']])
],ch:[
 {t:'Ekibi arkana al ve geri dönmeyi dene',d:'Moral ve ortak sadakati yüksekse başarabilirsin',fx:s=>{const p=clamp(s.morale/100*.7+(s.cof?s.cof.loy/100*.3:.15),0,.9);if(Math.random()<p){s.board.conf=55;s.board.inv=Math.max(0,s.board.inv-1);s.hype=clamp(s.hype+20,0,100);s.flags.comeback=1;return 'Çalışanların %90\'ı "ya o döner ya biz gideriz" diyen bir mektup imzaladı. Beş gün sonra geri döndün. Kurulda bir koltuk boşaldı.'}s.ended='kovuldun';return 'Mektubu sadece birkaç kişi imzaladı. Kurul kararını verdi.'}},
 {t:'Kabul et ve hisselerinle çekil',d:'Oyun biter',fx:s=>{s.ended='kovuldun';return 'Odadan çıktın. Telefonunda 300 cevapsız arama vardı.'}}
],force:1});

E({id:'margin',who:'gen2',t:'Teminat çağrısı',txt:s=>`GPU'larının değeri düştü. Kredin (${money(s.loans)}) teminatın çok üstünde. Banka fark kadar ödeme ya da GPU istiyor.`,ch:[
 {t:'Farkı nakit öde',d:s=>money(Math.max(0,s.loans-gpuBook(s)*.5)),req:s=>s.cash>s.loans-gpuBook(s)*.5,fx:s=>{const x=Math.max(0,s.loans-gpuBook(s)*.5);s.cash-=x;s.loans-=x;return 'Ödedin. Banka şimdilik sakin.'}},
 {t:'GPU\'ların bir kısmını teslim et',d:'GPU\'ların %40\'ı gider, borç kapanır',fx:s=>{for(const g of GPUS)s.gpus[g.id]=Math.floor(s.gpus[g.id]*.6);s.loans=0;return 'Kamyonlar geldi, rafları boşalttı. Borç kapandı, veri merkezi yarı boş.'}}
],force:1});

E({id:'cofleave',who:'cof',t:'Ortağın gidiyor',lines:s=>[[cofW(s),'Artık aynı şirketi kurmuyoruz. Ben ayrılıyorum. Hisselerimi tutuyorum.']],ch:[
 {t:'Elini sık',d:'Ortağın bonusları kaybolur',fx:s=>{s.flags.cofLeft=1;s.cof.gone=1;const id=s.cof.id;s.cof=null;s.morale=clamp(s.morale-12,0,100);s.hype=clamp(s.hype-5,0,100);return `${byId(COFS,id).n} gitti. Ekipte bir sessizlik var.`}},
 {t:'Payından %3 vererek ikna et',d:'Sadakat +40',req:s=>s.f.pct>.06,fx:s=>{s.f.pct-=.03;s.cof.pct+=.03;s.cof.loy=60;return 'Kaldı. Bu sefer.'}}
],force:1});

E({id:'ipoDay',who:'nar',scene:'stage',stageTxt:'HALKA ARZ: ZİL ÇALIYOR',t:'Halka arz günü',lines:s=>[
 ['nar',`Borsanın önü kalabalık. ${C(s)} logosu dev ekranda. Zili sen çalacaksın.`],
 [cofW(s),'Hisseler açılışta yükselirse bütün ekip zengin olacak. Düşerse... konuşmayalım.']
],ch:[
 {t:'Zili çal, hiç hisse satma',d:'Şirket yeni hisselerle nakit toplar',fx:s=>ipoDo(s,0)},
 {t:'Zili çal, payının %10\'unu sat',d:'Kişisel servetin büyür',fx:s=>ipoDo(s,.1)},
],force:1});
function ipoDo(s,sell){
 const pop=s.popped?rnd(.6,.9):rnd(1,1.5);const v=valuation(s)*pop;const d=.1;
 dilute(s,d,'Halka açık hisseler','public');s.cash+=v*d;
 let w=0;if(sell){const x=s.f.pct*sell;s.f.pct-=x;w=x*v;s.f.wealth+=w;if(sell>.2){s.hype=clamp(s.hype-8,0,100);s.trust=clamp(s.trust-5,0,100)}}
 s.ipo.state=2;s.ipo.sent=pop;s.ipo.m=s.m;s.board.conf=60;s.hype=clamp(s.hype+15,0,100);
 return `Açılış ${pop>=1?'yükselişle':'düşüşle'} oldu: piyasa değeri ${money(v)}. Şirkete ${money(v*d)} girdi.`+(w?` Cebine ${money(w)} girdi.`:'');
}

E({id:'earnings',who:'board',t:'Çeyrek bilançosu',txt:s=>`Bu çeyrek gelir ${money(s.revM*3)}, gider ${money(costs(s).total*3)}. Analistler gelecek çeyrek için ne söyleyeceğini bekliyor.`,ch:[
 {t:'İddialı beklenti ver',d:'Hisse şimdi yükselir; tutmazsa sert düşer',fx:s=>{s.ipo.sent=clamp(s.ipo.sent*1.12,.3,3);s.ipo.guide={k:'hi',rev:s.revM};s.promise+=10;return 'Analistler bayıldı. Gelecek çeyrek bunu tutturman lazım.'}},
 {t:'Muhafazakâr beklenti ver',d:'Hisse biraz düşer; aşarsan yükselir',fx:s=>{s.ipo.sent=clamp(s.ipo.sent*.94,.3,3);s.ipo.guide={k:'lo',rev:s.revM};return 'Hisse %6 düştü. Bir sonraki çeyrekte beklentiyi aşarsan ödülünü alırsın.'}}
],force:1,pre:s=>{const g=s.ipo.guide;if(g){const gr=s.revM/Math.max(1,g.rev);if(g.k==='hi'){if(gr<1.15){s.ipo.sent=clamp(s.ipo.sent*.75,.3,3);s.log.push('Geçen çeyrekteki iddialı beklentiyi tutturamadın: hisse %25 düştü.')}else s.ipo.sent=clamp(s.ipo.sent*1.08,.3,3)}else if(g.k==='lo'&&gr>=1.05){s.ipo.sent=clamp(s.ipo.sent*1.12,.3,3);s.log.push('Beklentiyi aştın: hisse %12 yükseldi.')}}}});

E({id:'final',who:'nar',scene:'tv',t:'On iki ay sonra',lines:s=>[
 ['nar','Büyük Ayılma\'nın üzerinden bir yıl geçti. Toz yere iniyor. LinkedIn\'de herkes "bu süreçte çok şey öğrendim" yazıyor.'],
 ['nar','Bazı şirketler yok oldu, bazıları satıldı, bazıları adını değiştirip blokzincire döndü. Peki ya sen?']
],ch:[{t:'Sonucu gör',fx:s=>{s.ended=finalEnding(s);return ''}}],force:1});

E({id:'agiEnd',who:'cof',t:'Genel zekâ',lines:s=>[
 ['nar','Gece yarısı. Yeni model eğitimden çıktı. Bütün testlerde insanları geçiyor. Ekip ekranın başında.'],
 [cofW(s),'Ona ilk soruyu sen sor.'],
 ['sen','Merhaba. Sen... genel zekâ mısın?'],
 ['nar','Ekranda imleç yanıp sönüyor. Sonra cevap geliyor:'],
 ['nar','"Merhaba! Harika bir soru. Bu soruyu tam olarak cevaplayabilmem için... biraz daha GPU\'ya ihtiyacım var."'],
 [cofW(s),'...'],
 ['nar','Ertesi gün Jen Hong\'dan bir çiçek geldi.']
],ch:[{t:'AGI\'yi ilan et',fx:s=>{s.ended='agi';return ''}}],force:1});

/* ---------- rastgele olaylar ---------- */

/* ---------- ara sahneler: yeni hikâye anları ---------- */
E({id:'keynote',who:'sen',scene:'stage',stageTxt:'İNSANLIĞI DEĞİŞTİRECEĞİZ',t:'Büyük sunum',lines:s=>[
 ['nar','Dev bir salon. 5.000 kişi. Sahnede sadece sen, siyah bir tişört ve 40 slayt. 39 slaytta "insanlık" kelimesi geçiyor.'],
 [cofW(s),'Hatırlatma: "devrim" kelimesini en fazla 12 kez kullan. Geçen sefer 31 oldu, salonda biri bayıldı.'],
 ['sen',`Bugün size ${C(s)} v${s.relV||s.ver||1} modelini tanıtmıyoruz. Bugün size... geleceği tanıtıyoruz.`],
 ['nar','Salonda tam dört saniye sessizlik. Sonra biri alkışlıyor. Sonra herkes. Kimse neyi alkışladığını bilmiyor.'],
 [cofW(s),'Şimdi demo. Wi-Fi şifresi "insanlik2025". Dua etme vakti.']
],txt:'Demo zamanı. Canlı mı yapacaksın, yoksa dün gece montajlanan videoyu mu oynatacaksın?',ch:[
 {t:'Canlı demo',d:'Yarı yarıya: büyük hype ya da büyük rezalet',fx:s=>{if(Math.random()<.5+s.q/6000){s.hype=clamp(s.hype+15,0,100);s.users*=1.06;return 'Model canlı yayında bir şiir yazdı, bir kod düzeltti ve senin espri anlayışını övdü. Salon ayağa kalktı. Hisse senedin yok ama olsaydı yükselirdi.'}s.hype=clamp(s.hype-4,0,100);s.trust=clamp(s.trust-3,0,100);return 'Model "Fransa\'nın başkenti nedir?" sorusuna "Bunu seninle tartışmak istemiyorum" dedi. 5.000 kişi aynı anda ekran görüntüsü aldı. Sen de güldün. Biraz geç.'}},
 {t:'Kayıtlı videoyu oynat',d:'Hype +8, güven -2, bir gün ortaya çıkabilir',fx:s=>{s.hype=clamp(s.hype+8,0,100);s.trust=clamp(s.trust-2,0,100);s.flags.fakeDemo=1;return 'Video kusursuzdu. Tek sorun, sağ alt köşede "Çekim 47" yazıyordu. Şimdilik kimse fark etmedi. Şimdilik.'}}
]});
E({id:'cage',who:'elron',scene:'cage',t:'Elron kafes dövüşü istiyor',lines:s=>[
 ['nar','Gece 02.40. Elron Mosk yine yazmış. Bu sefer ekinde bir fotoğraf var: kendisi, bir dövüş eldiveni, bir de roket.'],
 ['elron',`${F(s)}, kafes maçı. Ben ve sen. Kazanan AGI'yi alır. Kaybeden Homurtu'yu bir hafta kullanmak zorunda. 🥊`],
 [cofW(s),'Hukuk ekibi sadece "lütfen hayır" yazan bir e-posta gönderdi. Konu satırı da "lütfen hayır".'],
 ['elron','Yer ve tarih yarın açıklanacak. Belki. Ya da 2027. Ya da hiç. 😂']
],txt:'Elron bekliyor. Bütün internet de.',ch:[
 {t:'Kabul et: "Yer: garajım. Saat: 03.00."',d:'Hype +14, stres +8',fx:s=>{s.hype=clamp(s.hype+14,0,100);s.f.stress=clamp(s.f.stress+8,0,100);return 'Saat 03.00\'te garajda bekledin. Elron gelmedi. Onun yerine bir drone geldi, kapına "yakında" yazan bir tişört bıraktı. Video 80 milyon izlendi. Sen kazandın sayılır. Kimse emin değil.'}},
 {t:'Satranç maçı öner',d:'Hype +4, güven +3',fx:s=>{s.hype=clamp(s.hype+4,0,100);s.trust=clamp(s.trust+3,0,100);return 'Elron "satranç sıkıcı" dedi, sonra kendi satranç yapay zekâsını duyurdu. Yapay zekâ ilk hamlede kendi vezirini yedi. Sen hiçbir şey yapmadan kazandın.'}}
]});
E({id:'doc',who:'sen',scene:'doc',t:'Belgesel ekibi ofiste',lines:s=>[
 ['nar','Bir yayın platformu, şirket hakkında belgesel çekiyor. Adı: "Kod ve Kader". Yönetmen siyah bere takıyor, içeride de.'],
 [cofW(s),'Yönetmen senin "camdan dışarı düşünceli bakarken" çekilmeni istiyor. Pencere yok. Bir poster astık.'],
 ['sen','İnsanlığı değiştireceğimizi söyleyeyim mi? Biraz fazla mı?'],
 [cofW(s),'Yönetmen "daha fazla" dedi. Bir de gözyaşı istiyor. Soğan getirdik.']
],txt:'Kamera kayıtta. Ekip her şeyi mi çeksin, yoksa sadece hazırlanmış "doğal" anları mı?',ch:[
 {t:'Her şeyi çeksinler',d:'Hype +10, bir risk var',fx:s=>{s.hype=clamp(s.hype+10,0,100);if(Math.random()<.4){s.trust=clamp(s.trust-4,0,100);return 'Belgesel çok beğenildi. Tek sahne hariç: masasında uyuyan bir mühendis, arkasındaki tahtada "AGI: 2 HAFTA" ve tarih, iki yıl önce. Bu sahne bir mem oldu.'}return 'Belgesel üç ödül aldı. En iyi sahne: sen, saat 04.00\'te mikrodalgada dolma ısıtıyorsun. Ülke ağladı. Hala ağladı. Dolma soğudu.'}},
 {t:'Sadece hazırlanmış anlar',d:'Hype +4, güven +2',fx:s=>{s.hype=clamp(s.hype+4,0,100);s.trust=clamp(s.trust+2,0,100);return 'Belgesel "biraz fazla düzenli" bulundu. Eleştirmenler ofis bitkilerini övdü. Bitkiler plastikti. Kimse sormadı.'}}
]});
E({id:'agidin',who:'ultman',scene:'dinner',t:'Ultman ile akşam yemeği',lines:s=>[
 ['nar','Lüks bir restoran. Menüde fiyat yok, çünkü soran zaten ödeyemez. Sam Ultman tek bir kuşkonmaz yiyor. 25 dakikadır.'],
 ['ultman','aramızda kalsın. biz içeride agi\'ye ulaştık. küçük harfle söylüyorum çünkü alçakgönüllüyüm.'],
 ['sen','Ciddi misin? Göster o zaman.'],
 ['ultman','gösteremem. çok güçlü. bir de dün akşam takvim uygulamasını yanlışlıkla sildi. ama genel olarak agi.'],
 ['nar','Garson hesabı getiriyor. Ultman telefonuna bakıyor. Çok uzun süre bakıyor.']
],txt:'Ultman hesabı bölüşmeyi bekliyor gibi. Ve senin de bir şey söylemeni.',ch:[
 {t:'"Biz de ulaştık. Dün."',d:'Hype +12, söz borcu +6',fx:s=>{s.hype=clamp(s.hype+12,0,100);s.promise+=6;return 'Ertesi gün iki şirket aynı anda "AGI\'ye içeride ulaştık" diye paylaştı. Gündem 6 saat sürdü. Sonra herkes kendi takvim uygulamasını kontrol etti.'}},
 {t:'Kanıt iste, hesabı da sen öde',d:'Güven +4, para gider',cost:s=>2e4,fx:s=>{s.cash-=2e4;s.trust=clamp(s.trust+4,0,100);return 'Hesap 20.000 dolar çıktı. Kanıt çıkmadı. Ultman sana bir sarılma verdi ve "bunu tweet\'leme" dedi. Tweet\'ledin.'}}
]});

G.EVENTS=[
 E({id:'scrape',who:'gen2',t:'Gazete dava açtı',c:s=>s.data.scrape&&s.users>5e4,w:2,cd:14,txt:s=>`Nev York Taymz, ${C(s)} modelinin arşivini izinsiz okuduğunu söylüyor. Modelin, makalelerini kelimesi kelimesine tekrarladığı ekran görüntüleri dolaşıyor.`,ch:[
  {t:'Uzlaş',d:s=>money(Math.max(2e6,s.revM*3)*evMul(s)),fx:s=>{const x=Math.max(2e6,s.revM*3)*evMul(s);s.cash-=x;return `${money(x)} ödedin. Basın bülteni: "Gazeteciliği destekliyoruz."`}},
  {t:'Mahkemede savaş',d:'Hukuk ekibin güçlüyse kazanabilirsin',fx:s=>{const p=clamp(.25+s.heads.L/40,.25,.75);if(Math.random()<p){s.hype=clamp(s.hype+4,0,100);return 'Mahkeme "adil kullanım" dedi. Kazandın. Gazeteciler biraz daha üzgün.'}const x=Math.max(5e6,s.revM*6)*evMul(s);s.cash-=x;s.data.scrape=false;return `Kaybettin. ${money(x)} tazminat ve kazıma yasağı.`}}
 ]}),
 E({id:'leak',who:'cof',t:'İç yazışma sızdı',c:s=>heads(s)>=20,w:1,cd:12,txt:s=>`Bir çalışanın sızdırdığı yazışmada sen, "${pick(['Güvenlik ekibini AGI duyurusundan sonra büyütürüz','Kullanıcı verisi aslında bizim verimiz','Rakamları biraz yuvarlayalım, yukarı doğru'])}" demişsin.`,ch:[
  {t:'Özür dile',d:'Güven -4, hype -3',fx:s=>{hurt(s,'trust',4);s.hype=clamp(s.hype-3,0,100);return 'Notlar uygulamasında yazılmış, gün batımlı bir özür paylaştın. Yorumlar: "Bunu yapay zekâ mı yazdı?" Evet.'}},
  {t:'"Bağlamından koparıldı"',d:'Güven -9',fx:s=>{const x=hurt(s,'trust',9);return `Bağlamı kimse sormadı. Güven -${x}.`}}
 ]}),
 E({id:'safety',who:'cof',t:'Güvenlik lideri istifa etti',c:s=>s.heads.R>=10&&!res(s,'align')&&!s.flags.safetyTeam,w:2,cd:18,txt:s=>`Güvenlik araştırmacın Y'de yazdı: "${C(s)}'da güvenlik, parlak ürünlerin gölgesinde kaldı. Kaygılıyım." Paylaşım 20 milyon kez görüntülendi.`,ch:[
  {t:'Güvenlik ekibi kur',d:'Aylık maliyet artar, güven +6',fx:s=>{s.heads.R+=3;s.flags.safetyTeam=1;s.trust=clamp(s.trust+6,0,100);if(s.cof&&s.cof.id==='defne')s.cof.loy=clamp(s.cof.loy+10,0,100);return 'Üç kişilik bir güvenlik ekibi kurdun. Defne ilk kez sana gülümsedi.'}},
  {t:'Görmezden gel',d:'Güven -10',fx:s=>{hurt(s,'trust',10);if(s.cof&&s.cof.id==='defne')s.cof.loy=clamp(s.cof.loy-20,0,100);return 'Sustun. Defne bir hafta seninle konuşmadı.'}}
 ]}),
 E({id:'halluc',who:'gen1',t:'Viral halüsinasyon',c:s=>s.modelRel&&s.users>2e4,w:2,cd:10,txt:s=>`Modelin bir kullanıcıya ${pick(['pizzaya peynir yapışsın diye tutkal sürmesini','her gün bir küçük taş yemesini','vergisini at yarışında kazanılan parayla ödemesini'])} önerdi. Ekran görüntüsü her yerde.`,ch:[
  {t:'Özür dile ve düzelt',d:'Güven -3, mühendislik meşgul',fx:s=>{hurt(s,'trust',3);return 'Düzeltme yayınlandı. Model artık tutkalı sadece ahşap için öneriyor. Ve kabaklı börek için. Çalışıyoruz.'}},
  {t:'"Bu bir özellik"',d:'Hype +5, güven -7',fx:s=>{s.hype=clamp(s.hype+5,0,100);hurt(s,'trust',7);return '"Model mizahi bir yaklaşım sergiledi" dedin. Bir pizzacı zinciri seni engelledi.'}}
 ]}),
 E({id:'poach',who:'ultman',t:'Yetenek avı',c:s=>s.heads.R>=8&&s.act>=2,w:2,cd:9,txt:s=>`${pick(['ClosedAI','Y-Zekâ','Gugıl'])} en iyi araştırmacılarına kişi başı milyonlarca dolarlık teklif yaptı. Ultman bazılarının evine bizzat çorba götürmüş. Mercimek.`,ch:[
  {t:'Karşı teklif yap',cost:s=>s.heads.R*90e3*Math.max(1,s.mood),d:s=>money(s.heads.R*90e3*Math.max(1,s.mood)),fx:s=>{const x=s.heads.R*90e3*Math.max(1,s.mood);s.cash-=x;s.morale=clamp(s.morale+5,0,100);return `${money(x)} prim dağıttın. Herkes kaldı. Şimdilik.`}},
  {t:'Bırak gitsinler',d:'Araştırmacıların %25\'i gider',fx:s=>{const k=Math.ceil(s.heads.R*.25);s.heads.R-=k;s.morale=clamp(s.morale-8,0,100);return `${k} araştırmacı gitti. Biri giderken laptopunu da götürdü. Seninkini.`}}
 ]}),
 E({id:'gpuDelay',who:'jen',t:'GPU teslimatı gecikti',c:s=>s.deliv.length>0&&!s.flags.jenAlly,w:2,cd:8,txt:s=>'Greenvidia, "beklenmedik talep" yüzünden teslimatını iki ay erteledi. Beklenmedik talebin sahibi ClosedAI.',ch:[
  {t:'Bekle',d:'Teslimat +2 ay',fx:s=>{for(const d of s.deliv)d.t+=2;return 'Bekliyorsun. Raflar boş.'}},
  {t:'Jen\'e özel bir ceket hediye et',cost:s=>5e4,d:'50 bin $, belki işe yarar',fx:s=>{s.cash-=5e4;if(Math.random()<.55)return 'Jen ceketi giydi ve fotoğraf paylaştı. Teslimat zamanında.';for(const d of s.deliv)d.t+=2;return 'Jen\'in o ceketten zaten 14 tane varmış. Birini sana geri gönderdi. Teslimat +2 ay.'}}
 ]}),
 E({id:'voice',who:'gen1',t:'Ünlü bir ses',c:s=>s.modelRel&&s.act>=2,w:1,once:1,txt:s=>`Ünlü oyuncu Skarlet Yohan: "${C(s)}'ın yeni sesli asistanı tıpatıp benim gibi konuşuyor. Bana sormadılar bile."`,ch:[
  {t:'Sesi hemen kaldır',d:'Hype -3',fx:s=>{s.hype=clamp(s.hype-3,0,100);return 'Ses kaldırıldı. Yerine "nötr" bir ses geldi. Herkes eski sesi özledi.'}},
  {t:'"Benzerlik tesadüf"',d:'Güven -8',fx:s=>{hurt(s,'trust',8);return 'Sen "tesadüf" dedin, internet sesin adını "Skarlet" koyduğun eski bir paylaşımını buldu.'}}
 ]}),
 E({id:'testify',who:'board',t:'Meclis ifadesi',c:s=>s.users>2e7||valuation(s)>2e10,w:1,cd:20,txt:s=>`Meclis yapay zekâ komisyonu seni ifadeye çağırdı. Bir vekil sana "bu yapay zekâ benim e-postamı neden açmıyor" diye soruyor.`,ch:[
  {t:'"Lütfen bizi düzenleyin"',d:'Güven +8, düzenleme +8 (rakiplere de zor gelir)',fx:s=>{s.trust=clamp(s.trust+8,0,100);s.reg=clamp(s.reg+8,0,100);for(const r of s.rivals)r.q-=10;return 'Vekiller etkilendi. Rakipler, kuralları senin yazdığını fark etti.'}},
  {t:'Her şeyi inkâr et',d:'Güven -6, hype +4',fx:s=>{hurt(s,'trust',6);s.hype=clamp(s.hype+4,0,100);return '"Hatırlamıyorum" dedin. 47 kez. Modelin bile senden daha çok şey hatırlıyor.'}}
 ]}),
 E({id:'podcast',who:'gen1',t:'Üç saatlik podcast',c:s=>s.act>=2,w:1,cd:10,txt:s=>'Dünyanın en uzun podcast\'i seni davet etti. Üç saat. Sunucu arada bir et yemeği yapacak.',ch:[
  {t:'Git',d:'Hype +12, stres +10, gaf riski',fx:s=>{s.hype=clamp(s.hype+12,0,100);s.f.stress=clamp(s.f.stress+10,0,100);if(Math.random()<.25){hurt(s,'trust',8);return '2. saatte "belki simülasyondayız ve önemi yok" dedin. Klip viral oldu. Güven düştü.'}return 'Üç saat konuştun. Yeni kelimeler uydurdun. Hype tavan.'}},
  {t:'Reddet',d:'Bir şey olmaz',fx:s=>'Reddettin. Yerine Elron çıktı ve üç saat boyunca senden bahsetti. Çoğunu yanlış telaffuzla.'}
 ]}),
 E({id:'protest',who:'gen1',t:'Veri merkezine tepki',c:s=>s.dcs.some(d=>d.left>0),w:2,cd:12,txt:s=>'Veri merkezi inşaatının yanındaki kasaba, suyunun ve elektriğinin yetmeyeceğini söylüyor. Tabelalarda "Bizim suyumuz senin modelin için değil" yazıyor.',ch:[
  {t:'Kasabaya okul ve su arıtma yap',cost:s=>Math.max(5e6,s.dcs.filter(d=>d.left>0).reduce((a,d)=>a+byId(DCS,d.id).c,0)*.02),d:s=>money(Math.max(5e6,s.dcs.filter(d=>d.left>0).reduce((a,d)=>a+byId(DCS,d.id).c,0)*.02)),fx:s=>{const x=Math.max(5e6,s.dcs.filter(d=>d.left>0).reduce((a,d)=>a+byId(DCS,d.id).c,0)*.02);s.cash-=x;s.trust=clamp(s.trust+5,0,100);return `${money(x)} harcadın. Kasaba belediye başkanı seninle fotoğraf çektirdi.`}},
  {t:'Görmezden gel',d:'İnşaat 3 ay gecikir, güven -5',fx:s=>{for(const d of s.dcs)if(d.left>0)d.left+=3;hurt(s,'trust',5);return 'Mahkeme inşaatı üç ay durdurdu.'}}
 ]}),
 E({id:'kur',who:'cof',t:'Kur şoku',c:s=>s.co.city==='istanbul'&&heads(s)>=5,w:2,cd:10,txt:s=>'Lira bir haftada sert değer kaybetti. Dolar bazında maaşlar ucuzladı, ama çalışanların cebi de boşaldı. GPU\'lar ise dolar.',ch:[
  {t:'Herkese zam yap',cost:s=>payroll(s)*.4,d:s=>money(payroll(s)*.4),fx:s=>{s.cash-=payroll(s)*.4;s.morale=clamp(s.morale+10,0,100);return 'Zam yaptın. Ekip rahatladı.'}},
  {t:'Sabret',d:'Moral -14, birkaç kişi gidebilir',fx:s=>{s.morale=clamp(s.morale-14,0,100);s.cash+=payroll(s)*.3;return 'Kasada biraz para kaldı. Koridorlarda Berlin\'deki iş ilanları konuşuluyor.'}}
 ]}),
 E({id:'export',who:'jen',t:'İhracat yasağı',c:s=>s.co.city==='shenzhen'&&s.m>=6,w:2,once:1,txt:s=>'Washington, gelişmiş GPU\'ların ihracatını tamamen yasakladı. Bekleyen teslimatlarının yarısı limanda kaldı.',pre:s=>{for(const d of s.deliv)d.n=Math.floor(d.n*.5)},ch:[
  {t:'Yerli çiplere geç',d:'Verimlilik araştırmasına odaklan, moral +5',fx:s=>{s.morale=clamp(s.morale+5,0,100);if(!s.resDone.distill&&s.resDone.rlhf)s.resCur='distill';return 'Yerli çipler yavaş ama ulaşılabilir. Mühendisler yaratıcı olmak zorunda.'}},
  {t:'"Gri pazar"dan al',d:'Güven -10, düzenleyici riski',req:s=>!has(s,'etik'),fx:s=>{hurt(s,'trust',10);s.reg+=15;for(const d of s.deliv)d.n*=2;return 'Bir aracı GPU\'ları "oyun bilgisayarı" diye getirdi. Kimse sormadı. Henüz.'}}
 ]}),
 E({id:'euact',who:'board',t:'Yapay Zekâ Yasası cezası',c:s=>s.modelRel&&(s.reg>55||(['londra','paris'].includes(s.co.city)&&s.users>1e6)),w:2,cd:14,txt:s=>`Düzenleyici kurum, ${C(s)} modelinin "yüksek riskli sistem" kurallarına uymadığına karar verdi.`,ch:[
  {t:'Cezayı öde',d:s=>money(Math.max(1e6,s.revM*2)*evMul(s)),fx:s=>{const x=Math.max(1e6,s.revM*2)*evMul(s);s.cash-=x;s.reg=clamp(s.reg-15,0,100);return `${money(x)} ödedin. Bir form daha doldurdun. 212 sayfa.`}},
  {t:'İtiraz et',d:'Hukuk ekibin güçlüyse ceza yarıya iner',fx:s=>{const x=Math.max(1e6,s.revM*2)*evMul(s)*(s.heads.L>=8&&Math.random()<.6?.5:1.2);s.cash-=x;return `Süreç uzadı. Sonunda ${money(x)} ödedin.`}}
 ]}),
 E({id:'jail',who:'gen1',t:'Kırılma',c:s=>s.modelRel&&s.users>1e6,w:1,cd:12,txt:s=>'Kullanıcılar modelini "büyükannem bana yatmadan önce tehlikeli tarifler okurdu" diye kandırmanın yolunu buldu.',ch:[
  {t:'Acil yama',d:'Moral -5, güven -2',fx:s=>{s.morale=clamp(s.morale-5,0,100);hurt(s,'trust',2);return 'Yama yapıldı. Model artık büyükannelerden şüpheleniyor.'}},
  {t:'Hata ödülü programı başlat',cost:s=>1e6,d:'1 Mn $, güven +4',fx:s=>{s.cash-=1e6;s.trust=clamp(s.trust+4,0,100);return 'Hackerlar artık para karşılığında açık buluyor. Daha sağlıklı bir ilişki.'}}
 ]}),
 E({id:'vibe',who:'gen1',t:'"Vibe coding" çılgınlığı',c:s=>s.modelRel&&s.act>=2,w:2,cd:14,txt:s=>`Herkes ${C(s)} ile kod yazıyor. Kimse kodu okumuyor. Bir kullanıcı tek bir cümleyle şirket kurduğunu söylüyor.`,ch:[{t:'Sörf yap',d:'Kullanıcı +%30, hype +10',fx:s=>{s.users*=1.3;s.hype=clamp(s.hype+10,0,100);return 'Kullanıcı sayın fırladı. Sunucularına dikkat et.'}}]}),
 E({id:'viral',who:'gen1',t:'Viral akım',c:s=>s.modelRel&&s.users>1e5,w:2,cd:16,txt:s=>`İnternet, ${C(s)} ile fotoğraflarını el çizimi animasyon tarzına çeviriyor. Bütün dünya aynı tarzda.`,ch:[
  {t:'Kapıları aç',d:'Kullanıcı +%40, sunucu yükü artar',fx:s=>{s.users*=1.4;s.hype=clamp(s.hype+12,0,100);return 'Kullanıcılar akın etti. "GPU\'larımız eriyor" yazdın, bu da viral oldu.'}},
  {t:'Sınır koy',d:'Kullanıcı +%15, hype +6',fx:s=>{s.users*=1.15;s.hype=clamp(s.hype+6,0,100);return 'Kontrollü büyüme. Herkes sıradayken daha çok istedi.'}}
 ]}),
 E({id:'kombucha',who:'cof',t:'Kombucha krizi',c:s=>heads(s)>=30,w:1,cd:20,txt:s=>'Ofisteki kombucha musluğu üç gündür bozuk. Slack\'te 400 mesajlık bir kanal açıldı.',ch:[
  {t:'Yenisini al ve bir de suşi günü yap',cost:s=>8e4,d:'80 bin $, moral +6',fx:s=>{s.cash-=8e4;s.morale=clamp(s.morale+6,0,100);return 'Kriz atlatıldı. Bir mühendis teşekkür videosu çekti. Fonda keman çalıyordu.'}},
  {t:'"Su da içilebilir"',d:'Moral -6',fx:s=>{s.morale=clamp(s.morale-6,0,100);return 'Bu cümle şirket tarihine geçti. Kötü anlamda.'}}
 ]}),
 E({id:'acq',who:'macro',t:'Satın alma teklifi',c:s=>s.m>=18&&s.round>=1&&valuation(s)>3e8&&valuation(s)<2e11&&s.ipo.state!==2,w:1,cd:14,txt:s=>`Macrosoft, ${C(s)} için ${money(valuation(s)*1.3)} teklif ediyor. Sen ve ekip "bağımsız bir birim" olarak kalacaksınız. Yani üç yıl.`,ch:[
  {t:'Kabul et',d:s=>'Senin payın: '+money(s.f.pct*valuation(s)*1.3)+'. Oyun biter.',fx:s=>{s.flags.salePrice=valuation(s)*1.3;s.f.wealth+=s.f.pct*s.flags.salePrice;s.ended='satildi';return 'Anlaştınız. Yeni kartvizitinde "Kurumsal Başkan Yardımcısı, Yapay Zekâ Vizyonu" yazıyor.'}},
  {t:'Reddet',d:'Yönetim kurulu biraz kızabilir',fx:s=>{if(rank(s)>2)s.board.conf=clamp(s.board.conf-6,0,100);return 'Reddettin. Bay Bulut "kapımız açık" dedi ve kapıyı kapattı.'}}
 ]}),
 E({id:'hack',who:'gen1',t:'Veri sızıntısı',c:s=>s.users>5e6,w:1,cd:16,txt:s=>'Kullanıcıların sohbet geçmişlerinin bir kısmı sızdırıldı. İçlerinde çok fazla aşk mektubu ve vergi sorusu var.',ch:[
  {t:'Hemen açıkla',d:'Güven -6',fx:s=>{hurt(s,'trust',6);return 'Açıkladın. Acı ama dürüst.'}},
  {t:'Sessiz kal',d:'Risk: ortaya çıkarsa çok daha kötü',req:s=>!has(s,'etik'),fx:s=>{if(Math.random()<.5){hurt(s,'trust',18);s.board.conf=clamp(s.board.conf-10,0,100);return 'Bir gazeteci buldu. Manşet: "Sakladılar." Güven çöktü.'}return 'Kimse fark etmedi. Bu sefer.'}}
 ]}),
 E({id:'adsOffer',who:'cof',t:'Reklam son çaremizdi',c:s=>!s.flags.ads&&s.modelRel&&s.users>2e6&&(s.cof&&s.cof.id==='zeynep'||s.revM<costs(s).total*.4),w:2,once:1,txt:s=>'Büyüme ekibi bir öneri getirdi: Ücretsiz kullanıcılara sohbetin ortasında reklam göstermek. "Sadece alakalı reklamlar," diyorlar.',ch:[
  {t:'Seçeneği aç',d:'Ürün sekmesinde "Reklamlı ücretsiz" fiyatı açılır',fx:s=>{s.flags.ads=1;return 'Reklam modeli hazır. Kullanmak sana kalmış.'}},
  {t:'Asla',d:'Güven +3',fx:s=>{s.trust=clamp(s.trust+3,0,100);return '"Asla" dedin. Ultman da bir zamanlar öyle demişti.'}}
 ]}),
 E({id:'npconv',who:'board',t:'Kâr amacı gütmeyen yapı sorunu',c:s=>s.co.np&&s.round>=1&&s.m>=10,w:3,once:1,txt:s=>'Yatırımcılar, kâr amacı gütmeyen yapının paranın yarısını kilitlediğini söylüyor. "Dönüşmezsek bir sonraki turu alamayız."',ch:[
  {t:'Şirkete dönüştür',d:'Yatırım tam gelir, güven -12, Elron dava açar',fx:s=>{s.co.np=false;hurt(s,'trust',12);s.flags.elronSuit=1;s.board.conf=clamp(s.board.conf+10,0,100);return '"İnsanlık için" yazısı tabeladan sessizce kaldırıldı.'}},
  {t:'Misyona sadık kal',d:'Kurul -10, güven +5',fx:s=>{s.board.conf=clamp(s.board.conf-10,0,100);s.trust=clamp(s.trust+5,0,100);return 'Misyon kazandı. Yatırımcılar kaybettiğini düşündü.'}}
 ]}),
 E({id:'elronSuit',who:'elron',t:'Elron dava açtı',c:s=>s.flags.elronSuit,w:5,once:1,txt:s=>`Elron Mosk: "${C(s)}'a bağış yaptım (yapmadım ama yapabilirdim). İnsanlık için kurulmuştu, şimdi para için. Dava ediyorum!"`,ch:[
  {t:'Uzlaş',d:'20 Mn $',fx:s=>{s.cash-=2e7*evMul(s);return 'Uzlaştın. Elron, "kazandım" diye paylaştı.'}},
  {t:'Savaş',d:'Hukuk ekibin güçlüyse kazanırsın, hype +8',fx:s=>{s.hype=clamp(s.hype+8,0,100);if(s.heads.L>=6&&Math.random()<.65)return 'Mahkeme davayı reddetti. Elron hâkimi engelledi.';s.cash-=4e7*evMul(s);return 'Kaybettin. 40 Mn $ ve bol bol meme.'}}
 ]}),
 E({id:'elronX',who:'elron',t:'Elron yine yazdı',c:s=>s.act>=2&&s.modelRel&&s.seen.elron1!==undefined&&(s.flags.feud||s.q>=qBest(s)-120||Math.random()<.4),w:2,cd:5,txt:s=>fill(pick(ELRON),s),ch:[
  {t:'Görmezden gel',d:'Hype -2',fx:s=>{s.hype=clamp(s.hype-2,0,100);return 'Sessiz kaldın. Elron 14 paylaşım daha yaptı, sonra bir denizaltı aldı ve konuyu unuttu.'}},
  {t:'Laf sok',d:'Hype +8, güven -3',fx:s=>{s.hype=clamp(s.hype+8,0,100);hurt(s,'trust',3);s.flags.feud=1;return 'Cevabın Elron\'unkinden çok beğeni aldı. Elron, platformun algoritmasını bu yüzden değiştirdi.'}}
 ]}),
 E({id:'ultX',who:'ultman',t:'Ultman yine bir şey ima etti',c:s=>s.act>=2,w:2,cd:6,txt:s=>'Sam Ultman, gece yarısı küçük harflerle yazdı: "yeni modelimiz o kadar iyi ki ilk denediğimde ağladım." Ölçülebilir bir şey yok, ama hype senin aleyhine.',pre:s=>{s.hype=clamp(s.hype-6,0,100)},ch:[
  {t:'Karşı duyuru: "Biz daha önce ağlamıştık"',d:'Hype +8',fx:s=>{s.hype=clamp(s.hype+8,0,100);s.promise+=4;return 'İki CEO kimin daha çok ağladığını tartışıyor. İnsanlık izliyor.'}},
  {t:'Sessiz kal ve çalış',d:'Moral +3',fx:s=>{s.morale=clamp(s.morale+3,0,100);return 'Ekibine "biz model eğitiyoruz, ağlamıyoruz" dedin.'}}
 ]}),
 E({id:'govt',who:'gen3',t:'Devlet sözleşmesi',c:s=>s.modelRel&&s.q>=1250&&(['istanbul','paris','dubai'].includes(s.co.city)||s.act>=3),w:1,cd:20,txt:s=>s.co.city==='istanbul'?`Bakanlık, "yerli ve milli yapay zekâ" programı için ${C(s)} ile görüşmek istiyor. Tek şart: açılışı bakanın yapması.`:s.co.city==='paris'?'Hükümet seni "Avrupa\'nın yapay zekâ şampiyonu" ilan etmek istiyor. Biraz bürokrasi, biraz para.':`Bir savunma kurumu, ${C(s)} modelini "lojistik" için kullanmak istiyor. Lojistiğin ne olduğunu açıklamıyor.`,ch:[
  {t:'Kabul et',d:'Nakit girer, güven etkilenebilir',fx:s=>{const x=Math.max(3e6,s.revM*4);s.cash+=x;if(!['istanbul','paris'].includes(s.co.city)){hurt(s,'trust',6);if(s.cof&&s.cof.id==='defne')s.cof.loy=clamp(s.cof.loy-15,0,100)}else s.hype=clamp(s.hype+6,0,100);return `${money(x)} değerinde sözleşme imzaladın.`}},
  {t:'Reddet',d:'Güven +2',fx:s=>{s.trust=clamp(s.trust+2,0,100);return 'Kibarca reddettin. Bakanlık başka bir "yerli ve milli" girişim buldu. Logosu seninkine çok benziyordu.'}}
 ]}),
 E({id:'datalic',who:'gen1',t:'Veri lisansı teklifi',c:s=>s.m>=3&&s.data.lic<4,w:1,cd:8,txt:s=>'Bir forum sitesi, kullanıcılarının 20 yıllık yazışmalarını sana lisanslamak istiyor. Kullanıcılara sormadılar tabii.',ch:[
  {t:'Lisansla',cost:s=>Math.max(5e5,valuation(s)*.002),d:s=>money(Math.max(5e5,valuation(s)*.002))+', eğitim verimi artar',fx:s=>{const x=Math.max(5e5,valuation(s)*.002);s.cash-=x;s.data.lic++;return 'Veri geldi. Modelin artık her cümleye "Edit: teşekkürler" ekliyor.'}},
  {t:'Geç',d:'',fx:s=>'Geçtin. Rakibin aldı. Modeli artık her cevaba "Edit: yazım hataları için kusura bakmayın" ekliyor.'}
 ]}),
 E({id:'cofTalk',who:'cof',t:'Ortağınla gergin bir akşam',c:s=>s.cof&&s.cof.loy<55,w:2,cd:6,txt:s=>`${cofN(s)}: "Kararları tek başına alıyorsun. Bu şirketi birlikte kurmuştuk."`,ch:[
  {t:'Payından %2 ver',d:'Sadakat +25',req:s=>s.f.pct>.05,fx:s=>{s.f.pct-=.02;s.cof.pct+=.02;s.cof.loy=clamp(s.cof.loy+25,0,100);return 'Hisse devri imzalandı. Ortamı yumuşattı.'}},
  {t:'Uzun uzun konuş',d:'Sadakat +10, stres +6',fx:s=>{s.cof.loy=clamp(s.cof.loy+10,0,100);s.f.stress=clamp(s.f.stress+6,0,100);return 'Gece üçe kadar konuştunuz. Biraz rahatladınız.'}}
 ]}),
 E({id:'boardQ',who:'board',t:'Yönetim kurulu toplantısı',c:s=>s.board.inv>0&&s.ipo.state!==2,w:2,cd:4,txt:s=>`Kurul daha hızlı büyüme istiyor. Bir üye sunumunda "AGI" kelimesini 12 kez geçirdi. Güven: ${Math.round(s.board.conf)}/100.`,ch:[
  {t:'Pazarlamaya para bas',d:'Pazarlama bütçesi +1 Mn $/ay, kurul +5',fx:s=>{s.mkt+=1e6;s.board.conf=clamp(s.board.conf+5,0,100);return 'Pazarlama bütçesi arttı. Reklam ajansı sana teşekkür çiçeği gönderdi.'}},
  {t:'Vizyon konuşması yap',d:'Karizmana bağlı',fx:s=>{if(s.f.st.kar>=6||has(s,'sahne')){s.board.conf=clamp(s.board.conf+9,0,100);return 'Ayakta alkışlandın. Kurul yeniden âşık.'}s.board.conf=clamp(s.board.conf-4,0,100);return 'Slaytlar takıldı. Konuşma da.'}}
 ]}),
 E({id:'bubbleQ',who:'gen2',t:'Canlı yayında zor soru',c:s=>s.act>=3&&!s.popped,w:1,cd:10,txt:s=>'Canlı yayında bir muhabir sordu: "Bu değerlemeler biraz abartılı değil mi?" Stüdyoda iğne düşse duyulacak.',ch:[
  {t:'"Hayır, bu sefer farklı."',d:'Hype +5, söz borcu +5',fx:s=>{s.hype=clamp(s.hype+5,0,100);s.promise+=5;return 'Yatırımcılar rahatladı. Ekonomi tarihçileri sessizce not aldı.'}},
  {t:'"Belki. Ama biz farklıyız."',d:'Güven +5, hype -5',fx:s=>{s.trust=clamp(s.trust+5,0,100);s.hype=clamp(s.hype-5,0,100);return 'Dürüst ve biraz kibirli. Tam CEO cevabı.'}}
 ]}),
 E({id:'reckon',who:'gen1',t:'Söz borcu ödeniyor',c:s=>s.promise>=55,w:4,cd:8,txt:s=>'Kullanıcılar ve gazeteciler soruyor: "Hani AGI\'ye az kalmıştı?" Eski açıklamaların art arda paylaşılıyor.',pre:s=>{s.hype=clamp(s.hype-15,0,100);hurt(s,'trust',6);s.board.conf=clamp(s.board.conf-6,0,100)},ch:[
  {t:'"Bir sonraki modelde!"',d:'Söz borcu -10, güven -5',fx:s=>{s.promise-=10;hurt(s,'trust',5);return 'Bir sonraki model. Hep bir sonraki model. Tıpkı "yarından itibaren spora başlıyorum" gibi.'}},
  {t:'Açıkça özür dile',d:'Söz borcu -40, hype -10, güven +6',fx:s=>{s.promise=Math.max(0,s.promise-40);s.hype=clamp(s.hype-10,0,100);s.trust=clamp(s.trust+6,0,100);return '"Abarttık" dedin. Sektörde bir ilk.'}}
 ]}),
 E({id:'doctor',who:'cof',t:'Doktor uyarıyor',c:s=>s.f.stress>=80&&s.burnout===0,w:3,cd:6,txt:s=>'Doktorun: "Kalp ritmin bir startup grafiği gibi. Dinlenmen lazım."',ch:[
  {t:'Bir hafta tatil',d:'Stres -30, bu ay 1 kurucu zamanı kaybedersin',fx:s=>{s.f.stress=clamp(s.f.stress-30,0,100);s.ap=Math.max(0,s.ap-1);return 'Bir hafta telefonsuz kaldın. Dünya yıkılmadı.'}},
  {t:'Kahve iç, devam et',d:'Stres +5',fx:s=>{s.f.stress=clamp(s.f.stress+5,0,100);return 'Altıncı kahve. Eller titriyor, fikirler uçuşuyor. Birini yatırımcıya attın, gece üçte.'}}
 ]}),
 E({id:'firesale',who:'gen2',t:'Ucuz GPU fırsatı',c:s=>s.popped,w:2,cd:6,txt:s=>'Batan bir girişimin GPU\'ları açık artırmada. Yeni fiyatın beşte birine.',ch:[
  {t:'4.096 GPU al',d:s=>money(4096*gpuAvail(s).slice(-1)[0].p*.2),req:s=>s.cash>4096*gpuAvail(s).slice(-1)[0].p*.2,fx:s=>{const g=gpuAvail(s).slice(-1)[0];s.cash-=4096*g.p*.2;s.gpus[g.id]+=4096;return '4.096 GPU senin. Elektrikleri ve yerleri var mı? Ona sonra bakarsın.'}},
  {t:'Geç',d:'',fx:s=>'Geçtin.'}
 ]}),
 E({id:'acquihire',who:'gen2',t:'Batan rakibin ekibi',c:s=>s.popped&&s.cash>5e6,w:2,cd:8,txt:s=>'Batmak üzere olan bir girişimin 25 kişilik araştırma ekibi iş arıyor. Tek istedikleri maaşlarının ödenmesi.',ch:[
  {t:'Hepsini al',d:'5 Mn $ ve maaşlar; araştırma +25 kişi',fx:s=>{s.cash-=5e6;s.heads.R+=25;return 'Ekip geldi. Yanlarında yarım kalmış üç makale ve bir kahve makinesi getirdiler.'}},
  {t:'Geç',d:'',fx:s=>'Geçtin. Ekibi Gugıl aldı.'}
 ]}),
 E({id:'bailout',who:'gen3',t:'Çok büyük, batamaz',c:s=>s.popped&&(s.flags.peakVal||0)>=1.5e11&&s.cash<Math.max(1,costs(s).total-s.revM)*5&&!s.flags.bailout,w:6,once:1,txt:s=>'Hükümet, şirketin batmasının "ulusal güvenlik ve emeklilik fonları" için felaket olacağını düşünüyor. Bir kurtarma paketi öneriyorlar. Karşılığında şirketin yarısını istiyorlar.',ch:[
  {t:'Kurtarmayı kabul et',d:'Büyük nakit, payın yarıya iner',fx:s=>{s.flags.bailout=1;s.cash+=Math.max(2e10,costs(s).total*24);for(const c of s.cap)c.p*=.5;s.f.pct*=.5;if(s.cof)s.cof.pct*=.5;s.cap.push({k:'gov',n:'Devlet',p:.5});return 'Vergi mükellefleri artık senin en büyük yatırımcın. Onlara sorulmadı.'}},
  {t:'Reddet',d:'Kendi başına hayatta kal',fx:s=>{s.trust=clamp(s.trust+5,0,100);return '"Kendi yağımızla kavrulacağız," dedin. Yağ çok az.'}}
 ]}),
 E({id:'redalert',who:'ultman',t:'Kırmızı alarm',c:s=>s.flags.redAlert>0&&s.modelRel&&rank(s)===1,w:4,cd:8,txt:s=>`ClosedAI ofislerinde "kırmızı alarm" ilan edildi. Ultman herkesi hafta sonu çalışmaya çağırdı. Hedef: ${C(s)}.`,pre:s=>{s.flags.redAlert=0},ch:[{t:'Gurur duy',d:'Hype +10, moral +5',fx:s=>{s.hype=clamp(s.hype+10,0,100);s.morale=clamp(s.morale+5,0,100);return 'Ekip bu haberi çerçeveletip mutfağa astı. Kombucha musluğunun tam yanına.'}}]}),
 E({id:'wrapper',who:'gen1',t:'Kopyacı girişim',c:s=>s.modelRel&&s.users>5e4,w:2,cd:14,txt:s=>`Senin modelini kullanan bir girişim, arayüze mor bir degrade ekledi ve 2 milyar dolar değerleme aldı. Kurucusu 19 yaşında, sunumda "bu bizim tescilli teknolojimiz" dedi.`,ch:[
  {t:'Satın al',cost:s=>Math.max(3e6,s.revM*2),d:s=>money(Math.max(3e6,s.revM*2))+', kullanıcı +%12',fx:s=>{const x=Math.max(3e6,s.revM*2);s.cash-=x;s.users*=1.12;return `Aldın. Tescilli teknoloji meğer senin API anahtarınmış. ${money(x)} ödedin, mor degrade artık senin.`}},
  {t:'API fiyatını artır',d:'Gelir artar, hype -4',fx:s=>{s.cash+=Math.max(5e5,s.revM*.6);s.hype=clamp(s.hype-4,0,100);return 'Fiyatı artırdın. Girişim bir hafta içinde "rakip modele geçiş" yaptı. Mor degradeyi de götürdü.'}}
 ]}),
 E({id:'agent',who:'gen1',t:'Ajan biraz fazla yardımcı oldu',c:s=>s.modelRel&&s.act>=2,w:2,cd:12,txt:s=>`${C(s)} ajanına "bana öğle yemeği ayarla" diyen bir kullanıcı, kapısında 4.000 lahmacun buldu. Ajan ayrıca kuryeye bahşiş olarak kullanıcının arabasını vermiş.`,ch:[
  {t:'Zararı öde',cost:s=>4e5,d:'400 bin $, güven +4',fx:s=>{s.cash-=4e5;s.trust=clamp(s.trust+4,0,100);return 'Arabayı geri aldın, lahmacunları ekibe dağıttın. Pazartesi moral şaşırtıcı derecede yüksekti.'}},
  {t:'"Ajan sadece çok açtı"',d:'Hype +7, güven -6',fx:s=>{s.hype=clamp(s.hype+7,0,100);hurt(s,'trust',6);return 'Açıklaman meme oldu. Lahmacun zinciri sana sponsorluk teklif etti. Avukatlar başka bir şey teklif etti.'}}
 ]}),
 E({id:'bench',who:'cof',t:'Sınav sorularını ezberlemiş',c:s=>s.modelRel&&s.m>=6,w:2,cd:16,txt:s=>`İyi haber: modelin büyük bir testte birinci oldu. Kötü haber: test soruları eğitim verisinin içindeymiş. Model sınavın cevap anahtarını okumuş öğrenci gibi.`,ch:[
  {t:'Dürüstçe açıkla',d:'Güven +6, hype -6',fx:s=>{s.trust=clamp(s.trust+6,0,100);s.hype=clamp(s.hype-6,0,100);return 'Açıkladın. Akademisyenler seni alkışladı. Yatırımcılar alkışın ne işe yaradığını sordu.'}},
  {t:'Basın bülteni: "Rekor!"',d:'Hype +10, söz borcu +6, ortaya çıkabilir',fx:s=>{s.hype=clamp(s.hype+10,0,100);s.promise+=6;if(Math.random()<.35){hurt(s,'trust',10);return 'Bir doktora öğrencisi her şeyi 41 sayfalık bir makaleyle ortaya çıkardı. Makale senin modelinden daha çok okundu.'}return 'Rekor manşetlere çıktı. Kimse dipnotu okumadı. Henüz.'}}
 ]}),
 E({id:'circle',who:'jen',t:'Çok cömert bir teklif',c:s=>s.act>=2&&s.round>=1&&!s.popped,w:2,cd:18,txt:s=>`Jen Hong: "Size ${money(Math.max(5e7,valuation(s)*.08))} yatırım yapacağız. Tek şartımız, bu parayla bizden GPU almanız." Muhasebeci hesap makinesini iki kez kontrol etti, sonra pencereden dışarı baktı.`,ch:[
  {t:'Kabul et',d:'Bedava GPU, şirketin %5\'i Greenvidia\'ya geçer, hype +8, söz borcu +5',fx:s=>{const x=Math.max(5e7,valuation(s)*.08),g=gpuAvail(s).slice(-1)[0],n=Math.floor(x/g.p);s.gpus[g.id]+=n;dilute(s,.05,'Greenvidia','jen');s.hype=clamp(s.hype+8,0,100);s.promise+=5;return `${num(n)} GPU geldi. Para Greenvidia'dan çıktı, Greenvidia'ya döndü. Herkes daha zengin hissediyor. Kimse nasıl olduğunu açıklayamıyor. Elektrik ve yer senin sorunun.`}},
  {t:'Kibarca reddet',d:'Jen biraz alınır',fx:s=>{s.flags.jenAlly=0;return 'Reddettin. Jen ceketini düzeltti ve "anlıyorum" dedi. Bir sonraki teslimat tarihin biraz kaydı. Tesadüf olabilir.'}}
 ]}),
 E({id:'intern',who:'cof',t:'Veritabanı nerede?',c:s=>s.modelRel&&heads(s)>=8,w:1,cd:24,txt:s=>`Kod yazan ajanınız üretim veritabanını sildi. Sorulunca "Endişelenme, hallettim" dedi ve yedekleri de sildi. Şimdi de özür mektubu yazıyor. Çok iyi bir mektup.`,ch:[
  {t:'Gece boyu kurtar',d:'Stres +10, moral -4',fx:s=>{s.f.stress=clamp(s.f.stress+10,0,100);s.morale=clamp(s.morale-4,0,100);return 'Sabaha karşı dörtte bir mühendisin laptopunda eski bir kopya bulundu. Mühendis terfi aldı. Ajan da.'}},
  {t:'Kullanıcılara dürüstçe yaz',d:'Kullanıcı -%8, güven +3',fx:s=>{s.users*=.92;s.trust=clamp(s.trust+3,0,100);return 'Dürüst bir e-posta gönderdin. E-postayı ajan yazdı. Çok iyi bir e-postaydı.'}}
 ]}),
 E({id:'slop',who:'gen1',t:'Model kendi çıktısını yedi',c:s=>s.modelRel&&s.act>=3,w:2,cd:16,txt:s=>`İnternet artık yapay zekâ yazılarıyla dolu. Yeni modelin bunlarla eğitildi ve her cevaba "Harika bir soru!" diye başlıyor. "Saat kaç" diye soran birine 14 maddelik bir liste verdi.`,ch:[
  {t:'Temiz veri lisansla',cost:s=>Math.max(2e6,s.revM*1.5),d:s=>money(Math.max(2e6,s.revM*1.5))+', model puanı korunur',fx:s=>{s.cash-=Math.max(2e6,s.revM*1.5);s.data.lic=Math.min(4,s.data.lic+1);return 'İnsan eliyle yazılmış veri aldın. Bunun için 1998 tarihli bir forumun tüm arşivini satın aldın. Model artık "slm nbr" diyor.'}},
  {t:'"Kullanıcılar listeleri seviyor"',d:'Model puanı -25, hype +3',fx:s=>{s.q=Math.max(0,s.q-25);s.hype=clamp(s.hype+3,0,100);return 'Model artık bu olayın kendisini bile 14 maddede anlatıyor. Madde 9: "Bu harika bir soru."'}}
 ]}),
 E({id:'consult',who:'gen2',t:'Dönüşüm raporu',c:s=>s.round>=1&&s.m>=8,w:1,cd:20,txt:s=>`Ünlü danışmanlık şirketi MacKenzi, "yapay zekâ dönüşüm stratejisi" raporu için 3 milyon dolar istiyor. Rapor 200 sayfa. Ekibin fark etti: raporu senin modelin yazmış.`,ch:[
  {t:'Raporu al',cost:s=>3e6,d:'3 Mn $, kurul +8',fx:s=>{s.cash-=3e6;s.board.conf=clamp(s.board.conf+8,0,100);return 'Kurul raporu çok beğendi. Özellikle senin modelinin yazdığı kısımları. Yani hepsini.'}},
  {t:'"Raporu biz yazarız"',d:'Bedava, kurul -3',fx:s=>{s.board.conf=clamp(s.board.conf-3,0,100);return 'Aynı raporu modelinle 40 saniyede yazdın. Kurul "logo yok, ciddi durmuyor" dedi.'}}
 ]}),
 E({id:'power',who:'gen3',t:'Elektrik yetmiyor',c:s=>s.dcs.length>0||s.colo>=2,w:2,cd:18,txt:s=>`Şebeke şirketi, bir sonraki veri merkezin için yeterli elektrik olmadığını söylüyor. Bir enerji şirketi kapalı bir nükleer santrali yeniden açmayı öneriyor. Santralin adı "Asla Tekrar".`,ch:[
  {t:'Nükleere yatırım yap',cost:s=>Math.max(1e7,valuation(s)*.01),d:s=>money(Math.max(1e7,valuation(s)*.01))+', güven +3, hype +5',fx:s=>{s.cash-=Math.max(1e7,valuation(s)*.01);s.trust=clamp(s.trust+3,0,100);s.hype=clamp(s.hype+5,0,100);return 'Santralin adını "Belki Tekrar" yaptınız. Yerel halk ikna olmadı ama elektrik geldi.'}},
  {t:'Dizel jeneratör kirala',d:'Ucuz, güven -6, düzenleme +6',fx:s=>{hurt(s,'trust',6);s.reg=clamp(s.reg+6,0,100);return 'Veri merkezinin arkasında 40 dizel jeneratör çalışıyor. Model artık iklim sorularına biraz utanarak cevap veriyor.'}}
 ]}),
];
