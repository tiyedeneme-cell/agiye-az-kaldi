/* AGI'ye Az Kaldı — oyun verisi (metinler ve sabitler) */
'use strict';
var G = (typeof window!=='undefined'?window:globalThis);

G.AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];

G.BGS=[
 {id:'dropout',n:'Okulu bırakan dâhi',d:'Boğaziçi\'ni ikinci sınıfta bıraktın, çünkü "üniversite seni yavaşlatıyordu". Annen komşulara hâlâ "staj yapıyor" diyor.',st:{tek:7,kar:6,bag:5,day:4},cash:150e3,hype:12,trust:0,perk:'Yatırımcılar bu hikâyeye bayılır: sunum şansı +%8.',traits:['vizyoner','sahne']},
 {id:'researcher',n:'Gugıl\'dan kaçan araştırmacı',d:'Altı yılda 40 makale, sıfır ürün. Makalelerinden biri hâlâ "yakında" etiketiyle bekliyor.',st:{tek:9,kar:3,bag:6,day:5},cash:400e3,hype:4,trust:5,perk:'Araştırma %25 hızlı. Sunumda slayt yerine denklem gösterirsin.',traits:['mukemmel','etik']},
 {id:'crypto',n:'Kriptodan dönme',d:'2021\'de $KÖPÜK diye bir coin çıkardın. Eski yatırımcılarını sokakta görünce karşıya geçiyorsun.',st:{tek:4,kar:8,bag:6,day:6},cash:1.2e6,hype:15,trust:-15,perk:'Duyurular %30 daha çok hype getirir. Güven düşük başlar.',traits:['ybagimli','uykusuz']},
 {id:'mba',n:'Eski danışman',d:'McKenzi\'de 400 slayt hazırladın. Yapay zekâyı bir 2x2 tabloya sığdırdın, sağ üst köşeye de kendini yazdın.',st:{tek:3,kar:7,bag:9,day:7},cash:500e3,hype:5,trust:0,perk:'Yatırımcı görüşmeleri kolay. Mühendis morali düşük başlar, arkandan gülerler.',traits:['satis','cimri']},
 {id:'prof',n:'Profesör',d:'Otuz yıldır sinir ağlarının işe yarayacağını söylüyordun. Sonunda herkes dinliyor.',st:{tek:9,kar:4,bag:4,day:6},cash:100e3,hype:3,trust:15,perk:'Güven yüksek başlar, araştırmacılar ucuz.',traits:['etik','mukemmel']},
 {id:'garage',n:'Anadolu\'dan garaj dâhisi',d:'Kendi kendine öğrendin. İlk modelini köyde, jeneratörle eğittin.',st:{tek:8,kar:5,bag:2,day:9},cash:60e3,hype:8,trust:5,perk:'Giderler düşük, bağlantın yok.',traits:['cimri','kriz']}
];
G.BG_PICK=['dropout','researcher','crypto','mba'];

G.TRAITS=[
 {id:'vizyoner',n:'Vizyoner',d:'Duyuruların daha çok ses getirir, verdiğin sözler de daha ağır basar.'},
 {id:'paranoyak',n:'Paranoyak',d:'Rakip hamlelerini önceden sezersin. Ekip biraz gergin.'},
 {id:'ybagimli',n:'Y bağımlısı',d:'Y\'de paylaşım bedava. Ara sıra gaf yaparsın.'},
 {id:'uykusuz',n:'Uykusuz',d:'Her ay bir kurucu zamanı fazla, stres daha hızlı birikir.'},
 {id:'etik',n:'Etik takıntılı',d:'Güven yüksek ve zor düşer. Bazı karanlık seçenekler kapalı.'},
 {id:'satis',n:'Satış canavarı',d:'Kurumsal gelir daha yüksek. Araştırmacılar seni pek sevmez.'},
 {id:'mukemmel',n:'Mükemmeliyetçi',d:'Eğitim daha az çöker, uzun eğitimler bir ay uzar.'},
 {id:'cimri',n:'Cimri',d:'Genel giderler düşük. Her ay bir kişi az işe alırsın.'},
 {id:'kriz',n:'Kriz yöneticisi',d:'Kötü olayların zararı daha az.'},
 {id:'sahne',n:'Sahne insanı',d:'Sunumların daha ikna edici. Egon yüzünden kurul her ay biraz soğur.'}
];

G.COFS=[
 {id:'defne',n:'Defne',r:'CTO, araştırmacı',d:'Senden iyi kod yazar ve bunu toplantılarda hissettirir. "Güvenlik" deyince gözleri parlar, "hype" deyince seğirir.',perk:'Araştırma +%20. Güvenliği ihmal edersen bavulunu toplar.',look:'defne'},
 {id:'kerem',n:'Kerem',r:'COO, operasyon',d:'Excel\'de rüya görür, rüyasında da pivot tablo yapar. CEO koltuğuna bakışlarını henüz fark etmedin.',perk:'Giderler -%10, veri merkezleri daha hızlı. Sadakati düşerse kurulla kahve içmeye başlar.',look:'kerem'},
 {id:'zeynep',n:'Zeynep',r:'Büyüme ve ürün',d:'Her şeye reklam koymak ister.',perk:'Kullanıcı büyümesi daha hızlı.',look:'zeynep'},
 {id:'bora',n:'Bora',r:'Kriptocu arkadaş',d:'Her cümlesine önce "web3", şimdi "AGI" diye başlıyor.',perk:'Daha çok hype, skandal riski.',look:'bora'},
 {id:'none',n:'Tek başına',r:'Ortak yok',d:'Hisse paylaşmak yok, dert paylaşmak da yok. Gece üçte fanlarla konuşursun.',perk:'Payın %100. Yatırımcılar "neden ortağın yok?" diye sorar.',look:null}
];
G.COF_PICK=['defne','kerem','none'];

G.CITIES=[
 {id:'sf',n:'San Francisco',d:'Yeleklerin ve 40 dolarlık tostun şehri. Kafede yan masada üç ayrı "ClosedAI katili" kuruluyor.',sal:1,en:95,inv:2,reg:1,tal:2,hype:6,tax:''},
 {id:'londra',n:'Londra',d:'Yağmur, çay ve "güvenlik enstitüsü".',sal:.72,en:140,inv:1,reg:1.15,tal:1,hype:2},
 {id:'paris',n:'Paris',d:'Nükleer elektrik ucuz, kurallar bol.',sal:.66,en:75,inv:0,reg:1.4,tal:1,hype:3},
 {id:'istanbul',n:'İstanbul',d:'Yetenek ucuz ve aç, çay bedava. Yatırımcı az, kur her sabah sürpriz yapıyor.',sal:.33,en:110,inv:-2,reg:.85,tal:1,hype:0},
 {id:'shenzhen',n:'Shenzhen',d:'Donanım bir taksi uzakta. Greenvidia çipleri ise bir okyanus ve bir ambargo uzakta.',sal:.45,en:70,inv:-1,reg:.9,tal:1,hype:2,chipBan:1},
 {id:'dubai',n:'Dubai',d:'Elektrik neredeyse bedava, fonlar dipsiz. Yazın sunucular da sen de terlersin.',sal:.82,en:40,inv:1,reg:.7,tal:-1,hype:3}
];
G.CITY_PICK=['istanbul','sf','shenzhen','dubai'];

G.FOCUS=[
 {id:'chat',n:'Genel sohbet asistanı',d:'Herkes için bir asistan. En büyük pazar, en sert rekabet.',mk:1,arpu:1,inf:1,hy:1,ent:.7,legal:1,val:1},
 {id:'code',n:'Kodlama ajanı',d:'Yazılımcılar için.',mk:.35,arpu:2.2,inf:1.3,hy:.9,ent:1.3,legal:.8,val:1.1},
 {id:'media',n:'Görsel ve video',d:'Bir cümleden film.',mk:.7,arpu:.85,inf:2,hy:1.4,ent:.6,legal:2.2,val:1.05},
 {id:'ent',n:'Kurumsal yapay zekâ',d:'Bankalara "dijital dönüşüm".',mk:.18,arpu:1.4,inf:1,hy:.6,ent:2.4,legal:.9,val:.9},
 {id:'robot',n:'İnsansı robotlar',d:'Demoda çamaşır katlayan robot.',mk:.06,arpu:3,inf:1.5,hy:1.7,ent:.8,legal:1,val:1.8}
];

G.DIFFS=[
 {id:'kolay',n:'Kolay',d:'Daha çok para, daha yumuşak olaylar. Hikâyeyi görmek için.',cash:1.7,ev:.7,inv:1.15,pop:[64,72]},
 {id:'normal',n:'Normal',d:'Gerçek bir girişim kadar zor. Çoğu kurucu ikinci yılı göremez.',cash:1,ev:1,inv:1,pop:[56,66]},
 {id:'zor',n:'Silikon Vadisi',d:'Para az, yatırımcı acımasız, ayılma erken gelir.',cash:.65,ev:1.35,inv:.85,pop:[48,58]}
];

/* haber şablonları: perde başına */
G.NAMEIDEA=['Kıvılcım','Derin Akıl','Sonsuz Labs','Nöron','Olasılık','Parametre','Gradyan','Uyanış','Tekillik','Mantık Fabrikası','Bilge','Öngörü','Sentez','Hafıza'];
G.SLOGANS=['İnsanlık için. Ve biraz da yatırımcılar için.','Geleceği inşa ediyoruz. Faturası sonra gelecek.','Güvenli, açık ve kesinlikle kârlı. İki tanesi doğru.','AGI\'ye az kaldı.','Sadece bir sonraki kelimeyi tahmin etmiyoruz. Yani, ediyoruz ama çok iyi.'];

/* departmanlar: kişi başı aylık maliyet = 16 bin $ * şehir * çarpan */
G.DEPTS=[
 {id:'R',n:'Araştırma',d:'Araştırma puanı üretir, eğitimi verimli kılar.',f:1.8,ic:'math'},
 {id:'E',n:'Mühendislik',d:'Sunucuları ayakta tutar, eğitim çökmesini azaltır, ürünü hızlandırır.',f:1.3,ic:'eng'},
 {id:'S',n:'Satış ve ürün',d:'Kurumsal müşteri ve API geliri getirir.',f:1,ic:'sales'},
 {id:'M',n:'Pazarlama',d:'Bilinirliği ve hype\'ı artırır.',f:.9,ic:'mkt'},
 {id:'L',n:'Hukuk ve politika',d:'Davaları, cezaları ve düzenleyicileri yönetir. Halka arz için şart.',f:1.4,ic:'law'}
];

G.GPUS=[
 {id:'g1',n:'Greenvidia G100',p:30e3,perf:1,kw:1.4,from:0},
 {id:'g2',n:'Greenvidia G200',p:45e3,perf:2.5,kw:1.9,from:14},
 {id:'g3',n:'Greenvidia Rubi',p:65e3,perf:6,kw:2.7,from:34}
];
G.BATCH=[8,64,512,4096,32768,262144];
G.DCS=[
 {id:'d10',n:'Küçük veri merkezi',mw:10,c:110e6,mo:6,d:'Bir depo, çok fan, biraz umut.'},
 {id:'d100',n:'Kampüs',mw:100,c:950e6,mo:10,d:'Logolu kapı, ücretsiz kombucha, kendi trafosu.'},
 {id:'d1g',n:'Gigawatt kampüs',mw:1000,c:8e9,mo:16,d:'Bir şehir kadar elektrik çeker. Şehir itiraz eder.',req:'energy'},
 {id:'d5g',n:'Yıldızgeçit',mw:5000,c:36e9,mo:22,d:'Çölde sonsuz raf. Su meselesine sonra bakılacak.',req:'energy'}
];

G.RESEARCH=[
 {id:'rlhf',n:'İnsan geri bildirimi',c:60,d:'Model kibar olmayı öğrenir. Verim ×1,2, güven +5.'},
 {id:'scale',n:'Ölçekleme yasaları',c:105,d:'Daha büyük = daha iyi. Şimdilik. Verim ×1,3.'},
 {id:'distill',n:'Damıtma',c:165,req:['rlhf'],d:'Büyük modeli küçültür. Sunucu kapasitesi ×1,6.'},
 {id:'multi',n:'Çok kiplilik',c:240,req:['scale'],d:'Model görür ve duyar. Pazar ×1,3, hype +10.'},
 {id:'synth',n:'Sentetik veri',c:285,req:['rlhf'],d:'Model kendi verisini üretir. Verim ×1,4, telif riski azalır.'},
 {id:'reason',n:'Akıl yürütme',c:360,req:['scale'],d:'Model cevap vermeden önce "düşünür". Sonraki model +80, kurumsal gelir ×1,3, sunucu yükü ×1,3.'},
 {id:'moe',n:'Uzman karışımı',c:450,req:['distill'],d:'Modelin sadece bir kısmı çalışır. Sunucu ×1,5, verim ×1,2.'},
 {id:'align',n:'Hizalama araştırması',c:480,req:['rlhf'],d:'Modelin ne yaptığını anlarsın. Güven +15, skandal riski az.'},
 {id:'agents',n:'Ajanlar',c:675,req:['reason'],d:'Model senin yerine iş yapar. Kurumsal gelir ×1,5, hype +15.'},
 {id:'chip',n:'Kendi çipin',c:975,req:['moe'],d:'Greenvidia\'ya bağımlılık biter. GPU fiyatı -%30. 300 Mn $ tasarım maliyeti.'},
 {id:'world',n:'Dünya modelleri',c:1350,req:['multi','agents'],d:'Model fiziği anlar (iddiaya göre). Sonraki model +100, değerleme ×1,2.'},
 {id:'agi',n:'"Genel zekâ"',c:2700,req:['world','align'],d:'Herkesin vaat ettiği şey. Kimse ne olduğunu bilmiyor.'}
];

G.TRAINS=[
 {mo:1,n:'Kısa deneme',fail:.06},
 {mo:2,n:'Normal eğitim',fail:.1},
 {mo:4,n:'Büyük eğitim',fail:.15},
 {mo:6,n:'Öncü model',fail:.22}
];

G.PRICES=[
 {id:'free',n:'Tamamen ücretsiz',d:'En hızlı büyüme, sıfır gelir. Yatırımcılar "kullanıcı" der, muhasebeci ağlar.',pf:1.3,conv:0,ad:0},
 {id:'freemium',n:'Ücretsiz + Pro (20 $)',d:'Klasik model. Kullanıcıların küçük bir kısmı öder.',pf:1,conv:.045,ad:0},
 {id:'premium',n:'Sadece ücretli (30 $)',d:'Az ama gerçek müşteri. Büyüme yavaş.',pf:.5,conv:.7,ad:0,price:30},
 {id:'ads',n:'Reklamlı ücretsiz',d:'Sohbetin ortasında deterjan reklamı. Gelir gelir, güven gider.',pf:1.2,conv:.02,ad:.7,unlock:'ads'}
];

/* yatırımcılar */
G.INVS=[
 {id:'hala',n:'Nermin Hala',who:'hala',d:'Kuzu dolması ve koşulsuz güven. Çek defteri küçük, kalbi büyük.',max:120e3,opt:.9,pick:-1,seat:0,req:s=>s.m<=6&&!s.flags.hala,txt:'Al yavrum, ama bana her ay yazacaksın.'},
 {id:'melek',n:'Melek yatırımcılar',who:'gen1',d:'Eski bir kripto zengini, emekli bir CEO ve bir podcast\'çi.',max:2.5e6,opt:.9,pick:.08,seat:0,req:s=>s.round<2&&(s.qReady>0||s.modelRel||s.m>=2)},
 {id:'a17z',n:'a17z (Marc)',who:'marc',d:'Manifesto yazan bir fon. Hikâyeye yatırım yapar, rakamdan sıkılır.',max:60e6,opt:1.2,pick:.1,seat:1,req:s=>s.modelRel&&(s.users>=2e4||s.q>=1150),target:'users'},
 {id:'sekoya',n:'Sekoya Ortakları',who:'gen2',d:'Elli yıllık fon. Gelir sorar, sabırlıdır, yönetim kurulunda sessiz oturur.',max:400e6,opt:1,pick:.2,seat:1,req:s=>arrOf(s)>=5e6,target:'arr'},
 {id:'macro',n:'Macrosoft (Bay Bulut)',who:'macro',d:'Paranın yarısını bulut kredisi olarak verir. Gelirinin %20\'sini ister.',max:12e9,opt:1.15,pick:.15,seat:0,req:s=>s.q>=1450,deal:'macro'},
 {id:'green',n:'Greenvidia (Jen Hong)',who:'jen',d:'Yatırdığı parayla ondan GPU alırsın. Döngü tamamlanır, herkes kazanır. Galiba.',max:8e9,opt:1.3,pick:.1,seat:0,req:s=>s.q>=1600||gpuCount(s)>=2000,deal:'green'},
 {id:'hard',n:'Hardbank Vizyon Fonu (Masa Gün)',who:'masa',d:'Değerleme onun için bir duygu. 300 yıllık planı var.',max:20e9,opt:1.5,pick:0,seat:1,req:s=>valuation(s)>=1e10&&s.act>=3,target:'agi'},
 {id:'col',n:'Çöl Egemen Fonu',who:'gen3',d:'Sınırsız petro-dolar, ucuz enerji. Washington biraz kaşlarını çatar.',max:25e9,opt:1.2,pick:.05,seat:0,req:s=>valuation(s)>=20e9&&s.act>=3,deal:'col'}
];

G.TARGETS={users:{n:'Kullanıcıyı 12 ayda 4 katına çıkar',k:'users',x:4},arr:{n:'Yıllık geliri 12 ayda 3 katına çıkar',k:'arr',x:3},agi:{n:'12 ay içinde "AGI" duyurusu yap',k:'agi',x:1}};

G.STARS=[
 {id:'kaan',n:'Dr. Kaan Tensör',r:'Ölçekleme gurusu',fx:'eff',v:.25,sal:180e3,bonus:4e6,d:'Doktora tezini bir GPU\'ya yazdırdı. GPU\'yu da o yazdı.',look:{skin:2,hair:'kel',hairC:0,face:'sakal',gl:'kare',out:'tisort',outC:0,bg:'#2f5bff'}},
 {id:'ayla',n:'Prof. Ayla Gradyan',r:'Hizalama araştırmacısı',fx:'trust',v:15,sal:150e3,bonus:3e6,d:'Modelin ne düşündüğünü bilen tek kişi. Bazen korkuyor.',look:{skin:4,hair:'uzun',hairC:0,face:'yok',gl:'yuvarlak',out:'balikci',outC:5,bg:'#36c26b'}},
 {id:'mert',n:'Mert "Prompt" Bey',r:'Ürün sihirbazı',fx:'users',v:.15,sal:120e3,bonus:2e6,d:'Bir buton rengini değiştirip kullanıcıları ikiye katladı. Öyle anlatıyor.',look:{skin:1,hair:'yan',hairC:3,face:'kirli',gl:'gunes',out:'yelek',outC:2,bg:'#ffc23c'}},
 {id:'lin',n:'Lin Wei',r:'Verimlilik ustası',fx:'inf',v:.35,sal:160e3,bonus:3.5e6,d:'DeepSink\'ten geldi. Her şeyi yarı fiyatına yapar, nasıl olduğunu sormayın.',look:{skin:1,hair:'kisa',hairC:0,face:'yok',gl:'kare',out:'kapsonlu',outC:3,bg:'#4d6bfe'}},
 {id:'priya',n:'Priya Raman',r:'Kurumsal satış efsanesi',fx:'ent',v:.3,sal:140e3,bonus:2.5e6,d:'Bir bankaya üç kez aynı yazılımı sattı. Banka memnun.',look:{skin:4,hair:'topuz',hairC:0,face:'yok',gl:'yok',out:'blazer',outC:0,bg:'#ff5a3c'}},
 {id:'hans',n:'Hans Dropout',r:'Altyapı ustası',fx:'fail',v:.5,sal:130e3,bonus:2e6,d:'On bin GPU\'luk kümede tek kablonun bozuk olduğunu sesinden anlar.',look:{skin:0,hair:'uzun',hairC:4,face:'sakal',gl:'yok',out:'tisort',outC:4,bg:'#9c9ca6'}},
 {id:'elif',n:'Elif Dikkat',r:'Model mimarı',fx:'q',v:60,sal:200e3,bonus:5e6,d:'"Dikkat" mekanizmasını geliştirdi. Adı tesadüf değil, öyle diyor.',look:{skin:2,hair:'kivircik',hairC:1,face:'yok',gl:'yuvarlak',out:'deri',outC:0,bg:'#ff8fa3'}}
];

G.RIVALS=[
 {id:'closed',n:'ClosedAI',ceo:'ultman',ceoN:'Sam Ultman',q:1330,slope:8,hype:70,col:'#9c9ca6',model:'GPT'},
 {id:'gugil',n:'Gugıl',ceo:'gen4',ceoN:'Sundar Bey',q:1290,slope:7,hype:45,col:'#36c26b',model:'Gemici'},
 {id:'ydeka',n:'Y-Zekâ',ceo:'elron',ceoN:'Elron Mosk',q:1120,slope:8,hype:65,col:'#2b2f36',model:'Homurtu'},
 {id:'deep',n:'DeepSink',ceo:'deepsink',ceoN:'DeepSink',q:1160,slope:6,hype:25,col:'#4d6bfe',model:'DS'}
];

G.NPC={
 hala:{n:'Nermin Hala',r:'İlk yatırımcın, dolma tedarikçin'},defne:{n:'Defne',r:'Kurucu ortak, CTO'},
 marc:{n:'Marc',r:'a17z ortağı, manifesto yazarı'},ultman:{n:'Sam Ultman',r:'ClosedAI CEO\'su, küçük harf ustası'},jen:{n:'Jen Hong',r:'Greenvidia CEO\'su, ceket koleksiyoncusu'},
 elron:{n:'Elron Mosk',r:'Y\'nin sahibi, gece üç paylaşımcısı'},masa:{n:'Masa Gün',r:'Hardbank, 300 yıllık planın sahibi'},macro:{n:'Bay Bulut',r:'Macrosoft, bulut kredisi dağıtıcısı'},
 burrito:{n:'Dr. Burrito',r:'Açığa satışçı, tek grafiğin adamı'},deepsink:{n:'DeepSink',r:'Hangzhou\'dan bir hafta sonu projesi'},
 gen1:{n:'Gündem',r:'İnternet ne konuşuyor'},gen2:{n:'Takım elbiseli adam',r:'Avukat mı bankacı mı, belli değil'},gen3:{n:'Ekselansları',r:'Fon mu devlet mi, ikisi birden'},gen4:{n:'Sundar Bey',r:'Gugıl CEO\'su'},
 kerem:{n:'Kerem',r:'Kurucu ortak, COO'},zeynep:{n:'Zeynep',r:'Kurucu ortak, büyüme'},bora:{n:'Bora',r:'Kurucu ortak, vizyon'},
 board:{n:'Yönetim kurulu',r:'Pazartesi 08.00, kameralar açık'},nar:{n:'',r:''},sen:{n:'Sen',r:'Kurucu, CEO'}
};

G.GEN_LOOKS={
 gen1:{skin:1,hair:'yan',hairC:5,face:'yok',gl:'gunes',out:'yelek',outC:2,bg:'#ffd36e'},
 gen2:{skin:0,hair:'kisa',hairC:5,face:'yok',gl:'kare',out:'blazer',outC:3,bg:'#36c26b'},
 gen3:{skin:3,hair:'kisa',hairC:0,face:'sakal',gl:'gunes',out:'blazer',outC:7,bg:'#ffc23c'},
 gen4:{skin:4,hair:'kisa',hairC:0,face:'yok',gl:'yok',out:'yelek',outC:0,bg:'#8fc7ff'},
 board:{skin:0,hair:'kel',hairC:5,face:'biyik',gl:'kare',out:'blazer',outC:0,bg:'#9c9ca6'}
};

/* haber şablonları: perde başına */
G.NEWS={
 1:['Sam Ultman: "Korkmayın, yapay zekâ insanlığı yok etmeyecek. Muhtemelen. Aylık abonelik 20 dolar."','Greenvidia hissesi yine rekor kırdı. Sebebi sorulan analist "içimden geldi" dedi.','LinkedIn\'de bir yönetici: "Bugün 4 yaşındaki kızım bana prompt mühendisliğini öğretti. 🧵"','Gugıl yeni modelinin demosunu yayınladı. Videonun 4 kat hızlandırıldığı anlaşıldı.','Elron Mosk, Homurtu\'nun evrenin anlamını bulacağını söyledi. Cevap 42 çıkarsa dava açacak.'],
 2:['Ultman: "AGI birkaç bin gün uzakta." Takvim firmalarının hisseleri uçtu.','Yapay zekâ araştırmacılarının maaşı futbolcuları geçti. Bir kulüp forvet yerine dil modeli transfer etti.','Jen Hong yeni deri ceketini tanıttı. Ceketin ön siparişleri 2029\'a kadar dolu.','Bir avukat dilekçesinde yapay zekânın uydurduğu 12 davaya atıf yaptı. Hâkim kararında 13\'üncüyü uydurdu.','"Vibe coding" furyası: herkes uygulama yazıyor, kimse ne yazdığını bilmiyor. Bankalar dahil.','Bir kahve dükkânı adını "Latte.ai" yaptı. Değerlemesi 40 kat arttı.'],
 3:['Greenvidia ClosedAI\'a 100 milyar yatırdı, ClosedAI o parayla Greenvidia\'dan çip aldı. Ekonomistler hesap makinelerini duvara fırlattı.','Masa Gün: "300 yıllık planımın daha ısınma turundayız."','Ultman 7 trilyon dolar istedi. "Hepsini değil," dedi, "şimdilik."','Kapanan nükleer santraller geri açılıyor. Yeni adları "veri merkezi kampüsü".','Her şirket bir "ajan" çıkardı. Ajanların yarısı şu an başka ajanlarla toplantıda.','Bir buzdolabı markası "AGI hazır" etiketi aldı. Buzdolabı hâlâ sadece soğutuyor.'],
 4:['Dr. Burrito tek bir grafik paylaştı. Grafik silindi. Dr. Burrito silinen grafiğin grafiğini paylaştı.','Kullanıcıların %95\'i ücretsiz. Kalan %5 de iade istiyor.','Elektrik faturaları gelirleri üçe katladı. Sektör: "Ölçeklenince düzelir."','Bir yatırımcı toplantıda "kâr" dedi. Odadaki herkes ona döndü. Kimse şampanya açmadı.','Anket: Şirketlerin %95\'i yapay zekâdan getiri görmedi. %100\'ü bütçeyi artırdı.','Taksi şoförü müşterisine GPU hissesi önerdi. Eski borsa tüyocuları emekliye ayrıldı.'],
 5:['Ekonomistler buna "düzeltme" diyor, yatırımcılar "kâbus", Ultman "yeni bir başlangıç".','Greenvidia bir günde %30 düştü. Jen Hong ceketini çıkarıp ikinci ele koydu.','Ultman: "Hep temkinli olduğumuzu söylemiştik." İnternet arşivi: "Söylemediniz."','İkinci el GPU fiyatları çöktü. Oyuncular yıllardır ilk kez gülümsüyor.','Yarım kalmış veri merkezleri düğün salonu olarak kiralanıyor. Klima harika.','Masa Gün: "300 yıllık planda küçük bir çay molası."']
};
G.SIGNS=['Analistler "döngüsel finansman" diye bir şey konuşmaya başladı. Kimse ne olduğunu sormuyor.','Bir veri merkezi inşaatı "geçici olarak" durdu. Vinç hâlâ orada.','GPU kiraları üç aydır sessizce düşüyor.','Bir girişim değerinin %90\'ını kaybederek satıldı. Bültende "stratejik birleşme" yazıyordu.','Greenvidia\'nın en büyük müşterilerinin, para verdiği şirketler olduğu anlaşıldı.','Kurumsal müşterilerin yarısı "pilot projeyi" sessizce kapattı.'];

G.ELRON=['Matematikçiler çalışsın! {co} modeline 2+2 sordum, "Harika bir soru!" dedi. 😂','{co} değerlemesi mi? Gece üçte tek tweetle düşürürüm. Kurulum bilir.','{co} "güvenli yapay zekâ" diyor. Güvenli olan tek şey benim engelleme listem.','Homurtu her şeyi biliyor. {co} modeli sadece özür diliyor. 🥱','{co} çalışanları haftada 40 saat çalışıyormuş. Ne tatlı. Biz hafta sonu da toplantı yapıyoruz. Mars\'ta.','{f} kim? Hiç duymadım. Yarın dava açarım, sonra tanışırız.','{co} matematikçilerini toplasan bir hesap makinesi etmez. Pilsiz hem de.','Teorim: {co} aslında 400 stajyer ve bir Excel dosyası.'];
G.ULT=['çok heyecanlıyım. yakında bir şey göstereceğiz. küçük harfle yazıyorum çünkü mütevazıyım.','yeni model o kadar iyi ki ilk denediğimde ağladım. fiyatını görünce ekip de ağladı.','{co} ekibini tebrik ederim. çok sevimliler. bizim 2022 stajyerlerini hatırlattılar.','agi\'yi tanımlamak zor. o yüzden her çeyrek yeniden tanımlıyoruz.','reklam son çaremizdi. son çare geldi.','biraz hesaplama gücü lazım. yaklaşık 7 trilyon dolarlık.'];
G.JEN=['Yeni çipimiz bir öncekinden 30 kat hızlı. Bir sonraki bundan 30 kat hızlı. Siz yine de bunu alın.','Ceket yeni, çip yeni, sipariş yeni. Sadece bekleme listesi eski.','Her ülkenin kendi yapay zekâsı olmalı. Ve her ülke bizden çip almalı.','Ne kadar çok alırsanız o kadar çok tasarruf edersiniz. Matematik bu. Elron\'a selamlar.'];
G.PLEB=['Yapay zekâ uzmanı (eski kripto uzmanı, eski NFT uzmanı)','Büyüme Hacker\'ı','Anonim VC','Teknoloji Gazetecisi','Kodlama Bootcamp\'ı'];
G.PLEBT=['10 yapay zekâ aracı ki hayatınızı değiştirecek (7\'si aynı)','Yapay zekâ işinizi almayacak. Yapay zekâ kullanan biri alacak. Kursum 49 dolar.','{co} yeni modeli kullandım. Kafam karıştı. Bu iyiye işaret.','Bu hafta 3 yeni "ClosedAI katili" çıktı. Üçü de ClosedAI\'ın API\'sini kullanıyor.','{co} değerlemesi = Portekiz\'in GSYİH\'sı. Portekiz ne üretiyor peki?','Modelime şiir yazdırdım, ağladım. Fiyatı görünce bir daha ağladım.'];
