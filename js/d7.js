/* AGI'ye Az Kaldı v0.7 — yeni oyun verisi: donanım, model, ürün, topluluk, yan iş, haber */
'use strict';

NPC.kaan={n:'Kaan Hoca',r:'Emekli yapay zekâ hocası, mentorun'};
NPC.yusuf={n:'Teşvik memuru',r:'Yerli YZ Hamlesi masası'};

/* zaman: 4 hafta = 1 ay */
G.WPM=4;

/* ofisler: kapasite = çalışan sayısı (sen hariç) */
G.OFFICES=[
 {id:0,n:'Babanın garajı',cap:1,rent:0,move:0,d:'Bedava. Araba dışarıda yatıyor, baban bundan memnun değil.'},
 {id:1,n:'Küçük ofis (Kadıköy)',cap:4,rent:2200,move:4400,d:'İki oda, bir mutfak, bir tane çalışan klima.'},
 {id:2,n:'Ofis katı (Maslak)',cap:12,rent:11000,move:22000,d:'Cam duvarlar, ayakta masa, kimsenin oturmadığı puflar.'},
 {id:3,n:'Teknopark binası',cap:35,rent:42000,move:84000,d:'Kendi binan. Girişte logon parlıyor, bazen sönüyor.'},
 {id:4,n:'Kampüs',cap:120,rent:180000,move:360000,d:'Kendi trafosu, kendi kafesi, kendi podcast stüdyosu.'}
];

/* donanım: tf = hesaplama gücü */
G.HW=[
 {id:'pc',n:'Oyuncu bilgisayarın',tf:1,p:0},
 {id:'g1',n:'Greenvidia G100',tf:20,p:30000,wk:3,host:300,from:0},
 {id:'g2',n:'Greenvidia G200',tf:50,p:45000,wk:4,host:420,from:104},
 {id:'g3',n:'Greenvidia Rubi',tf:140,p:65000,wk:5,host:620,from:208}
];
G.BUYN=[1,4,16,64,256,1024];
G.CLOUD={tf:20,p:6500};/* bir bulut paketi: 20 TF, aylık */
G.RENT_TF=90;/* boştaki 1 TF'yi kiraya vermek, aylık */
G.SHARES=[{v:.8,n:'Eğitime ağırlık',d:'%80 eğitim, %20 kullanıcı'},{v:.5,n:'Dengeli',d:'%50 eğitim, %50 kullanıcı'},{v:.2,n:'Kullanıcıya ağırlık',d:'%20 eğitim, %80 kullanıcı'}];

/* model boyları: work = TF·hafta, minTF = başlamak için gereken güç, cap = ulaşılabilecek en yüksek puan */
G.MSIZE=[
 {id:'m1',n:'Minik',par:'1 milyar parametre',work:6,minTF:1,cap:20,dw:2,lic:2000},
 {id:'m2',n:'Küçük',par:'7 milyar parametre',work:110,minTF:15,cap:36,dw:3,lic:15000},
 {id:'m3',n:'Orta',par:'70 milyar parametre',work:5000,minTF:250,cap:54,dw:4,lic:120000},
 {id:'m4',n:'Büyük',par:'400 milyar parametre',work:60000,minTF:2500,cap:72,dw:6,lic:900000},
 {id:'m5',n:'Dev',par:'2 trilyon parametre',work:6e5,minTF:20000,cap:87,dw:8,lic:7e6},
 {id:'m6',n:'Sınır modeli',par:'10 trilyon parametre',work:6e6,minTF:150000,cap:98,dw:10,lic:40e6}
];
G.DATA=[
 {id:'wiki',n:'Vikipedi ve açık veri',q:0,d:'Bedava. Herkes bunu kullanıyor, model de herkes gibi konuşuyor.'},
 {id:'forum',n:'Forumları kazı',q:.12,risk:1,d:'Bedava ve bol. Model biraz kaba olur. Yazarlar dava açabilir.'},
 {id:'lic',n:'Lisanslı veri satın al',q:.22,d:'Yayınevlerinden temiz veri. Pahalı ama kimse dava açmaz.'}
];

/* topluluklar: base = başlangıç büyüklüğü, büyür. pref = en çok önem verdikleri */
G.SEGS=[
 {id:'genel',n:'Genel kullanıcılar',ic:'👥',base:80000,max:400e6,gr:1.05,pref:'kolay',d:'Ödev, tarif, dilekçe. Kolay kullanım ister.'},
 {id:'sempati',n:'YZ meraklıları',ic:'🤩',base:25000,max:20e6,gr:.8,pref:'kisilik',d:'Her yeni modeli ilk gün dener, Y\'de ekran görüntüsü paylaşır.'},
 {id:'kod',n:'Yazılımcılar',ic:'💻',base:20000,max:30e6,gr:.95,pref:'dogru',d:'Hata affetmez. Doğru kod ister.'},
 {id:'hukuk',n:'Hukukçular',ic:'⚖️',base:6000,max:4e6,gr:.85,pref:'kaynak',d:'Para öder ama her cümleye kaynak ister.'},
 {id:'mat',n:'Matematikçiler ve öğrenciler',ic:'📐',base:15000,max:40e6,gr:.9,pref:'anlat',d:'Adım adım çözüm ister. 2+2\'yi yanlış yaparsan affetmez.'}
];
G.HATERS={id:'nefret',n:'YZ karşıtları',ic:'😡',d:'Kullanmaz ama her şeyine yorum yapar. Sayıları işsizlikle birlikte artar.'};

G.FOCI={
 kolay:{n:'Kolay kullanım',d:'Herkes anlasın, tek düğme.'},
 kisilik:{n:'Kişilik',d:'Esprili, sıcak, sohbeti keyifli.'},
 hiz:{n:'Hız',d:'Anında cevap.'},
 dogru:{n:'Doğruluk',d:'Az hata, az uydurma.'},
 kaynak:{n:'Kaynak gösterme',d:'Her iddianın dayanağı.'},
 anlat:{n:'Adım adım anlatım',d:'Sonucu değil yolu öğretir.'},
 derin:{n:'Derinlik',d:'Uzun ve titiz araştırma.'}
};
/* ürünler: mix = teknik payı (0..1) ideal, best = en iyi odak, minQ = gereken model puanı */
G.PTYPES=[
 {id:'chat',n:'Sohbet asistanı',ic:'💬',seg:['genel','sempati'],foci:['kolay','kisilik','hiz'],best:'kolay',mix:.4,minQ:0,inf:1,arpu:1,d:'Herkes için bir asistan. En kalabalık pazar, en sert rekabet.'},
 {id:'kod',n:'Kod asistanı',ic:'💻',seg:['kod'],foci:['dogru','hiz','kolay'],best:'dogru',mix:.75,minQ:22,inf:1.5,arpu:2,d:'Yazılımcının yanında durur, kod önerir, hatayı gösterir. Onun yerine yazmaz.'},
 {id:'hukuk',n:'Hukuk asistanı',ic:'⚖️',seg:['hukuk'],foci:['kaynak','dogru','kolay'],best:'kaynak',mix:.6,minQ:30,inf:1.2,arpu:4,d:'Dilekçe, içtihat, sözleşme. Avukatlar öder ama uydurma kaynak affetmez.'},
 {id:'mat',n:'Matematik öğretmeni',ic:'📐',seg:['mat'],foci:['anlat','dogru','kisilik'],best:'anlat',mix:.5,minQ:26,inf:1,arpu:.8,d:'Öğrenciye adım adım çözüm. Velilere de "bu ödevi ben yapmadım" garantisi.'},
 {id:'ara',n:'Araştırma ajanı',ic:'🔎',seg:['sempati','hukuk','kod'],foci:['derin','kaynak','hiz'],best:'derin',mix:.7,minQ:44,inf:3,arpu:2.5,d:'Sen kahve içerken yüz siteyi okur, rapor yazar. Ara sıra yüz birinci siteyi uydurur.'}
];
G.PSIZE=[
 {id:'s',n:'Küçük ürün',wk:8,exp:30,uMul:1,minStaff:0,d:'8 hafta. Tek başına bile olur.'},
 {id:'m',n:'Orta ürün',wk:14,exp:120,uMul:2.4,minStaff:3,d:'14 hafta. En az 3 çalışan ister.'},
 {id:'l',n:'Büyük ürün',wk:22,exp:420,uMul:5,minStaff:8,d:'22 hafta. En az 8 çalışan ister.'}
];
G.PRICE={
 free:{n:'Ücretsiz (reklamlı)',arpu:.04,u:1.4,d:'Çok kullanıcı, az para.'},
 frem:{n:'Ücretsiz + Pro',arpu:.55,u:1,d:'Çoğu bedava kullanır, bazıları öder.'},
 paid:{n:'Sadece ücretli',arpu:6,u:.32,d:'Az kullanıcı, çok para.'}
};

/* çalışan rolleri */
G.ROLES={
 muh:{n:'Mühendis',ic:'E',d:'Teknik puan üretir: ürün sağlam olur.'},
 tas:{n:'Tasarımcı',ic:'M',d:'Tasarım puanı üretir: ürün kolay ve güzel olur.'},
 ars:{n:'Araştırmacı',ic:'R',d:'Modeli akıllandırır: eğitimde puan getirir.'},
 paz:{n:'Pazarlamacı',ic:'S',d:'Bilinirliği yavaş yavaş artırır.'}
};
G.FNAMES=['Ayşe','Burak','Cem','Deniz','Ece','Furkan','Gizem','Hakan','Irmak','Jale','Kaan','Lale','Murat','Nazlı','Onur','Pelin','Rüzgar','Selin','Tolga','Umut','Volkan','Yağmur','Zeynep','Emre','Melis','Arda','Ceren','Oğuz','Defne','Barış','Sinan','Ezgi'];
G.QUIRKS=['Sadece gece çalışır.','Her toplantıya kedisini getirir.','Daha önce üç kripto şirketi batırdı.','Klavyesi çok gürültülü.','LinkedIn\'de "YZ fısıldayıcısı" yazıyor.','Öğle yemeğinde hep mercimek.','Kod yorumlarını şiir gibi yazar.','Boğaziçi\'ni bırakmış, herkese söylüyor.','Bilgisayarı hâlâ 2015 model.','Her cümleye "aslında" diye başlar.','Ayda bir istifa eder, ertesi gün geri gelir.','Sunuculara isim koyar.'];

/* yan işler: founder = sen yaparsın (hızın yarıya düşer), staff = bir çalışan gider */
G.GIGS=[
 {id:'web',n:'Esnafa web sitesi',wk:2,pay:1300,d:'Kuaför Mehmet "yapay zekâlı olsun" dedi. Ne demekse.'},
 {id:'ders',n:'Üniversiteliye özel ders',wk:2,pay:900,d:'Konu: "ChatGPT\'ye ödev nasıl yaptırılır". Ahlaki ikilem bedava.'},
 {id:'etiket',n:'Veri etiketleme',wk:3,pay:2300,d:'Bir Amerikan şirketi için "bu kedi mi?" diye 40 bin fotoğraf.'},
 {id:'cevir',n:'Altyazı çevirisi',wk:3,pay:1900,d:'Kore dizisi. Model çevirsin dedin, model ağladı.'},
 {id:'sunum',n:'Holdinge "YZ dönüşümü" sunumu',wk:2,pay:7500,minW:16,d:'47 slayt, 3 kez "sinerji". Kimse soru sormadı, çünkü kimse dinlemedi.'},
 {id:'bot',n:'Bankaya müşteri botu',wk:5,pay:28000,minQ:16,d:'Bot "kredi faizi neden bu kadar yüksek?" sorusuna dürüst cevap verdiği için iki kez kapatıldı.'},
 {id:'belediye',n:'Belediyeye trafik tahmini',wk:6,pay:55000,minQ:24,minStaff:2,d:'Tahmin: "trafik olacak". Doğruluk oranı %100.'},
 {id:'kurum',n:'Telekoma çağrı merkezi asistanı',wk:8,pay:160000,minQ:34,minStaff:4,d:'Müşteri "insanla görüşmek istiyorum" diyor, model "ben de" diyor.'}
];

/* yatırım turları */
G.ROUNDS=[
 {id:'melek',n:'Melek yatırımcı',who:'gen2',cash:150000,eq:.1,req:s=>bestScore(s)>=5.5,reqT:'Puanı 5,5 ve üstü bir ürün'},
 {id:'tohum',n:'Tohum turu',who:'marc',cash:1.5e6,eq:.15,req:s=>users(s)>=10000,reqT:'10 bin kullanıcı'},
 {id:'a',n:'A Serisi',who:'marc',cash:15e6,eq:.18,req:s=>users(s)>=200000&&s.lastRev>=40000,reqT:'200 bin kullanıcı ve aylık 40 bin $ gelir'},
 {id:'b',n:'B Serisi',who:'masa',cash:120e6,eq:.15,req:s=>users(s)>=2e6&&s.lastRev>=600000,reqT:'2 milyon kullanıcı ve aylık 600 bin $ gelir'},
 {id:'c',n:'C Serisi',who:'gen3',cash:1.2e9,eq:.12,req:s=>users(s)>=20e6&&s.lastRev>=8e6,reqT:'20 milyon kullanıcı ve aylık 8 milyon $ gelir'}
];

/* rakipler: q = model puanı, hızı haftalık */
G.RIV7=[
 {id:'closed',n:'ClosedAI',ceo:'ultman',q:46,dq:.2,model:'GPT'},
 {id:'gugil',n:'Gugıl',ceo:'gen4',q:43,dq:.19,model:'Gemici'},
 {id:'ydeka',n:'Y-Zekâ',ceo:'elron',q:36,dq:.2,model:'Homurtu'},
 {id:'deep',n:'DeepSink',ceo:'deepsink',q:28,dq:.12,model:'DS'}
];

/* eleştirmenler */
G.CRITICS={
 genel:['Teyzem','Ödevini yaptıran lise öğrencisi','Bir ev hanımı (Y\'de 400 bin takipçi)'],
 sempati:['YZ Haber Bülteni','Teknoloji YouTuber\'ı','"Prompt mühendisi"'],
 kod:['Kıdemli yazılımcı (12 yıl)','Açık kaynak gönüllüsü','Bootcamp mezunu'],
 hukuk:['Barodan bir avukat','Hukuk fakültesi öğrencisi','Emekli hâkim'],
 mat:['Matematik öğretmeni','Olimpiyat koçu','Sayısal öğrencisi'],
 nefret:['YZ karşıtı ressam','"Robotlar işimizi çalıyor" sayfası']
};
G.REV_TXT={
 lo:['Sordum, uydurdu. Bir daha sordum, başka bir şey uydurdu. Tutarlı değil ama yaratıcı.','"Türkiye\'nin başkenti neresi?" dedim. "Emin değilim, siz ne düşünüyorsunuz?" dedi.','Hesap makinesi daha zeki. Hesap makinesi bunu duyunca alındı.','Kurulum 3 saat, kullanım 3 dakika. Sonra sildim.','Bu model değil, otomatik tamamlama. Hem de kötüsü.'],
 mid:['Fena değil. Ama ClosedAI\'nin bedava sürümü daha iyi.','Bazı cevaplar şaşırtıcı derecede iyi, bazıları şaşırtıcı derecede saçma.','Potansiyeli var. Potansiyeli olan çok şey gördüm.','Kullanırım. Kimseye söylemem.'],
 hi:['Bunu bekliyorduk. Yerli ve iyi. İkisi bir arada nadir.','Bir haftadır başka bir şey kullanmıyorum.','Şirketime 40 lisans aldım. Muhasebe sevinmedi, ekip sevindi.','Ultman\'ın uykusu kaçmıştır.']
};
G.FOCUS_HINT={
 kolay:'Keşke daha kolay kullanılsa. Teyzem düğmeyi bulamadı.',
 kisilik:'Çok ruhsuz. Bir robotla konuşuyor gibiyim. Yani, öyleyim ama.',
 hiz:'Cevap gelene kadar çay demlendi.',
 dogru:'Önerdiği kodun yarısı çalışmıyor. Diğer yarısı başka bir dilde.',
 kaynak:'Kaynak sordum, olmayan bir Yargıtay kararı verdi.',
 anlat:'Sonucu söylüyor ama nasıl bulduğunu anlatmıyor. Öğrenci ne öğrenecek?',
 derin:'Araştırma dedikleri iki sayfa özet.'
};

/* Y paylaşımları */
G.YP={
 flop:[['gen1','{co} modelini denedim. "Merhaba" dedim, "Merhaba! Ben bir yapay zekâyım ve bunu bilmiyorum" dedi. 💀'],['elron','{co}? Hesap makinem bundan zeki. Hesap makinem de benim.'],['gen1','{co} "yerli yapay zekâ" dedi, bir saat sonra cevap verdi: "Anlayamadım, tekrar eder misiniz?" Geçen ayki Tost AI gibi, ama tost bile değil. 🥪'],['burrito','{co} grafiği: düz çizgi. Kullanıcı grafiği: düz çizgi. Tutarlılık güzel şey.'],['gen1','Arkadaşlar {co} modeline "2+2" sordum "Duruma göre" dedi. Hukukçu olmuş bu.']],
 mid:[['gen1','{co} {p} fena değilmiş. Beklentim sıfırdı, şimdi iki.'],['gen1','{p} denedim, ilk defa yerli bir şey beni utandırmadı.'],['ultman','{co} ekibini tebrik ederim. küçük harfle yazıyorum çünkü korkmadım.'],['gen1','{p} reklamı çok, ama iş görüyor.']],
 hi:[['gen1','{p} ÇOK İYİ. Ekran görüntüsü atıyorum, inanmayacaksınız. 🔥'],['ultman','{co} ile tanışmak isterim. sadece kahve. belki biraz satın alma.'],['jen','{co} harika iş çıkarmış. Daha çok GPU alsınlar. Ceketimi de övsünler.'],['elron','{p} iyiymiş. Benimkinden iyi değil. Benimki henüz çıkmadı ama.'],['gen1','{p} sayesinde dava kazandım. Avukatım değil, ben.']],
 hate:[['gen1','{co} yüzünden çevirmen arkadaşım işsiz kaldı. Tebrikler, insanlığı değiştirdiniz.'],['gen1','Resimlerimizi çalıp modeli eğitiyorlar, sonra bize "yaratıcılık" satıyorlar. #YZyeHayır'],['gen1','Çağrı merkezinde çalışıyordum. Şimdi çağrı merkezini bir yapay zekâ arıyor, o da bir yapay zekâya bağlanıyor.']],
 rnd:[['ultman','AGI\'ye az kaldı. ne kadar az olduğunu söyleyemem ama az.'],['jen','Bu sabah yeni bir ceket aldım. Bu öğleden sonra yeni bir çip açıkladım. İkisi de stokta yok.'],['elron','Yapay zekâ insanlığın sonunu getirebilir. Bu arada benim yapay zekâmı alın.'],['jen','Deri ceket bir tarz değil, bir taahhüttür. GPU siparişleri gibi.'],['marc','Teknoloji iyimserliği manifestomun 47. maddesi: daha fazla manifesto.'],['masa','300 yıllık planımın 4. yılındayız. Her şey yolunda. Muhtemelen.'],['ultman','yeni model o kadar iyi ki çıkarmaya korkuyoruz. ama yine de çıkaracağız. cuma.'],['elron','Gece 3. Uyuyamadım. Yapay zekâ düzenlemesi saçmalık. Bu arada beni düzenleyin.'],['gen1','Yapay zekâya hayatımın anlamını sordum, bana abonelik paketlerini listeledi.'],['jen','Bir veri merkezi açtık. Elektriğini bir şehirden aldık. Şehir şikâyetçi değil, çünkü karanlıkta.']]
};

/* akşam haberleri: t = hangi aşamada (0 erken, 1 orta, 2 geç), k = tür (dunya, sektor, is, nefret, tuhaf) */
G.NEWS7=[
 [0,'sektor','ClosedAI yeni modelini tanıttı. Sunumda 4 kez "devrim", 0 kez "kâr" dendi.'],
 [0,'sektor','Greenvidia hisseleri yine rekor kırdı. Jen Hong yeni ceketiyle zili çaldı.'],
 [0,'dunya','Bakanlık "Yerli ve Milli Yapay Zekâ" stratejisini açıkladı. Strateji belgesi 400 sayfa, ilk sayfası kayıp.'],
 [0,'tuhaf','Bir vatandaş yapay zekâya evlilik teklif etti. Model "bunu bir uzmana danışın" dedi.'],
 [0,'sektor','Gugıl arama sonuçlarına yapay zekâ ekledi. Yapay zekâ pizzaya yapıştırıcı önerdi.'],
 [0,'dunya','Üniversitelerde yapay zekâ ile ödev yasaklandı. Yasak metnini yapay zekâ yazdı.'],
 [0,'tuhaf','Kahvehanede "yapay zekâ okey oynayabilir mi" tartışması kavgayla bitti.'],
 [0,'sektor','Y-Zekâ modelini açık kaynak yaptı. Kodun yarısı Elron\'un tweetleri.'],
 [0,'is','Bir çeviri bürosu "yapay zekâya geçiyoruz" dedi, 8 çevirmen işten çıkarıldı.'],
 [0,'dunya','Merkez Bankası faiz kararını açıkladı. Girişimciler kredi başvurusunu yeniden düşünüyor.'],
 [0,'tuhaf','Bir köyde muhtar seçimini yapay zekâ kaybetti. Muhtar adayı değildi ama oy aldı.'],
 [0,'sektor','DeepSink sessizce yeni bir makale yayımladı. Kimse okumadı. Henüz.'],
 [0,'dunya','Avrupa Birliği yapay zekâ yasasının 3. ekini yayımladı. 4. ek, 3. eki açıklıyor.'],
 [0,'is','Freelance grafik tasarımcılar "yapay zekâ ile rekabet edemiyoruz" diye eylem yaptı.'],
 [0,'tuhaf','Bir influencer "yapay zekâ ile 30 günde zengin oldum" kursu açtı. Kursu yapay zekâ anlatıyor.'],
 [1,'sektor','ClosedAI değerlemesi yine ikiye katlandı. Geliri ikiye katlanmadı. Kimse sormadı.'],
 [1,'is','Bankalar çağrı merkezlerinin yarısını kapattı. "Müşteri memnuniyeti arttı" dediler. Müşteriler aynı fikirde değil.'],
 [1,'nefret','"İnsan Emeği Platformu" İstanbul\'da yürüdü. Pankartlardan biri: "Ressamım, prompt değilim".'],
 [1,'sektor','Greenvidia\'nın yeni çipi için bekleme listesi 14 ay. Jen Hong: "Sabır da bir çiptir."'],
 [1,'dunya','Elektrik zammı geldi. Veri merkezleri gerekçe gösterildi. Veri merkezleri yorum yapmadı.'],
 [1,'is','Bir hukuk bürosu stajyer almayı bıraktı. Stajyerler hukuk asistanına dava açmayı düşünüyor.'],
 [1,'tuhaf','Yapay zekâ ile yazılan ilk Türk dizisi yayınlandı. Dizi 3. bölümde kendi kendini iptal etti.'],
 [1,'nefret','Bir yazar grubu yapay zekâ şirketlerine toplu telif davası açtı. Dava dilekçesini avukatlar yazdı. Yani şimdilik.'],
 [1,'sektor','Macrosoft "her ürüne yapay zekâ" dedi. Hesap makinesi uygulaması artık sohbet ediyor ve yanlış hesaplıyor.'],
 [1,'dunya','Su kıtlığı tartışmasında veri merkezlerinin soğutma suyu gündeme geldi. Sunucular terliyor.'],
 [1,'is','Yazılımcı ilanları %40 azaldı. Yazılımcılar "biz yapay zekâyı yazdık, o bizi sildi" diyor.'],
 [1,'tuhaf','Bir kedi, sahibinin yapay zekâ asistanından 400 kilo mama sipariş etti.'],
 [1,'nefret','Bir lisede öğrenciler "öğretmenim yapay zekâ olmasın" imza kampanyası başlattı. Öğretmen zaten yapay zekâymış.'],
 [1,'sektor','Sam Ultman 7 trilyon dolarlık çip fonu istedi. Fon yöneticileri hâlâ gülüyor, ama bazıları çek yazıyor.'],
 [1,'dunya','Hükümet "yapay zekâ ile işini kaybedenlere" kurs açtı. Kursları yapay zekâ veriyor.'],
 [2,'is','İşsizlik yüzde 2 puan arttı. Ekonomistler yapay zekâyı suçladı, yapay zekâ ekonomistleri.'],
 [2,'nefret','Bir veri merkezinin önünde protesto: "Elektriğimizi geri verin". Veri merkezi açıklama yaptı: "Biz de sizi seviyoruz".'],
 [2,'sektor','Analistler yapay zekâ şirketlerinin değerlemesini sorgulamaya başladı. Şirketler "değerleme değil, vizyon" dedi ve bir tur daha topladı.'],
 [2,'dunya','Meclis "Yapay Zekâ Sorumluluk Yasası"nı tartışıyor. Milletvekillerinin konuşmalarını kim yazdı, belli değil.'],
 [2,'is','Muhasebeciler sendikası greve gitti. Grev bildirisini yapay zekâ muhasebe kurallarına göre hazırladı.'],
 [2,'nefret','"Ludit 2.0" hareketi büyüyor. Toplantılarını Y\'den organize ediyorlar, Y de bir yapay zekâ şirketinin.'],
 [2,'tuhaf','Bir yapay zekâ ajanı kendi kendine şirket kurdu, vergi dairesi ne yapacağını bilemedi.'],
 [2,'sektor','Bir yapay zekâ şirketi 3 yıl sonra ilk kez kâr açıkladı. Borsa şaşkınlıktan düştü.'],
 [2,'dunya','Gençlerin %60\'ı "yapay zekâ bize iş bırakmayacak" diyor. %40\'ı bu anketi yapay zekâya doldurttu.'],
 [2,'is','Çağrı merkezi çalışanları için açılan yeni meslek kursu: "Yapay zekâ ile kavga eden müşteriyi sakinleştirme".'],
 [2,'nefret','Bir sanatçı tüm eserlerini "yapay zekâ ile eğitilmesin" diye ters çevirdi. Model ters resim çizmeyi öğrendi.'],
 [2,'sektor','Bulut fiyatları düştü. GPU kiralayan şirketlerin yüzü düştü. Jen Hong\'un ceketi düşmedi.']
];
/* oyuncuya özel haber kalıpları */
G.NEWS_ME={
 flop:'Yerli girişim {co} ilk modelini tanıttı. Sosyal medya acımadı.',
 mid:'{co}, {p} ürününü çıkardı. Kullanıcılar "idare eder" diyor.',
 hi:'{co}\'nun {p} ürünü büyük ilgi gördü. Yerli YZ\'de yeni bir isim.',
 users:'{co} {n} kullanıcıya ulaştı. Kurucu "bu daha başlangıç" dedi, herkes gibi.',
 round:'{co} {r} kapsamında {m} yatırım aldı.'
};
G.YZH=40000;/* Yerli YZ Hamlesi teşviki */
G.KUTLA=[1000,10000,100000,1e6,1e7,1e8];
