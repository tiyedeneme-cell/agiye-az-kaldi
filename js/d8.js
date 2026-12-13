/* AGI'ye Az Kaldı v0.9 — yeni veri: 2022 başlangıcı, rakip takvimi, trendler, odak, araştırma, yorumlar, yollar, gölge işler */
'use strict';

/* oyun Haziran 2022'de başlar: SohbetGPT çıkmadan önce, DeepSink gelmeden önce */
G.START={y:2022,m:5};

/* rakipler: from = pazara girdiği hafta. q = model puanı. Takvimdeki çıkışlarla zıplar. */
G.RIV8=[
 {id:'closed',n:'ClosedAI',ceo:'ultman',from:0,q:18,model:'GPT-3'},
 {id:'gugil',n:'Gugıl',ceo:'gen4',from:0,q:15,model:'Laflama'},
 {id:'ydeka',n:'Y-Zekâ',ceo:'elron',from:68,q:24,model:'Homurtu 1'},
 {id:'deep',n:'DeepSink',ceo:'deepsink',from:124,q:50,model:'DS-R1'}
];
/* w = hafta (ay×4). seg = en çok etkilediği ürün türleri */
G.RELS=[
 {w:20,r:'closed',m:'SohbetGPT',q:28,hit:['chat','api'],t:`ClosedAI "SohbetGPT"yi herkese açtı. Beş günde 1 milyon kullanıcı. Herkesin teyzesi artık yapay zekâ kullanıyor.`},
 {w:32,r:'gugil',m:'Ozan',q:24,hit:['chat'],t:`Gugıl cevap olarak "Ozan"ı tanıttı. Tanıtım videosunda yanlış cevap verdi, hisseler bir günde %8 düştü.`},
 {w:36,r:'closed',m:'GPT-4',q:40,hit:['chat','api','kod'],t:`ClosedAI GPT-4'ü çıkardı. Baro sınavını geçti. Avukatlar ilk kez tedirgin.`},
 {w:68,r:'ydeka',m:'Homurtu 1',q:26,hit:['chat'],t:`Elron'un Y-Zekâ'sı ilk modeli Homurtu'yu çıkardı. Model esprili olmaya çalışıyor. Çalışıyor.`},
 {w:72,r:'gugil',m:'Gemici 1',q:38,hit:['chat','api'],t:`Gugıl, Ozan'ı emekliye ayırıp "Gemici"yi çıkardı. İsim değişti, demo videosu yine hızlandırılmış.`},
 {w:92,r:'closed',m:'GPT-4o',q:46,hit:['chat','api'],t:`ClosedAI GPT-4o'yu tanıttı: konuşuyor, gülüyor, şarkı söylüyor. Bir oyuncu "sesim bana benziyor" dedi.`},
 {w:108,r:'closed',m:'o1',q:52,hit:['mat','kod'],t:`ClosedAI "düşünen model" o1'i çıkardı. Cevap vermeden önce 30 saniye düşünüyor. Kullanıcılar da düşünmeye başladı: "neden bu kadar yavaş?"`},
 {w:124,r:'deep',m:'DS-R1',q:50,hit:['api','chat','mat'],cheap:1,t:`Hangzhou'dan DeepSink, ClosedAI ile neredeyse aynı güçte modelini bedava çıkardı. Greenvidia hisseleri bir günde %17 düştü.`},
 {w:128,r:'ydeka',m:'Homurtu 3',q:50,hit:['chat'],t:`Y-Zekâ Homurtu 3'ü çıkardı. Elron "dünyanın en zeki yapay zekâsı" dedi. Dünya ikna olmadı ama izledi.`},
 {w:132,r:'gugil',m:'Gemici 2,5',q:56,hit:['kod','api','ara'],t:`Gugıl Gemici 2,5 ile ilk kez zirveye çıktı. Gugıl çalışanları bunu bir pankarta yazdı.`},
 {w:152,r:'closed',m:'GPT-5',q:60,hit:['chat','api','kod'],t:`GPT-5 nihayet çıktı. Ultman "AGI'ye bir adım daha" dedi. Kullanıcılar eski modeli geri istedi.`},
 {w:176,r:'gugil',m:'Gemici 3',q:66,hit:['ara','kod','api'],t:`Gugıl Gemici 3'ü çıkardı, ClosedAI içeride "kırmızı alarm" ilan etti. Alarm da yapay zekâ ile yazılmış.`},
 {w:184,r:'deep',m:'DS-V4',q:63,hit:['api','mat'],cheap:1,t:`DeepSink yine sessizce yeni model çıkardı. Fiyatı yine neredeyse bedava. Batı yine şaşırdı.`},
 {w:200,r:'closed',m:'GPT-5,5',q:70,hit:['chat','api'],t:`ClosedAI GPT-5,5'i çıkardı. Sunumda 11 kez "devrim", 1 kez "kâr" dendi. Bu bir ilerleme.`},
 {w:208,r:'ydeka',m:'Homurtu 5',q:67,hit:['chat'],t:`Homurtu 5 çıktı. Elron modelin "her şeyi bildiğini" söyledi. Model Elron'un tweetlerine itiraz etti.`}
];
/* takvimden sonra rakipler kendi kendine sürüm çıkarır */
G.RIV_NEXT={closed:['GPT-6','GPT-6,5','GPT-7','GPT-8'],gugil:['Gemici 4','Gemici 5','Gemici Ultra','Gemici Sonsuz'],ydeka:['Homurtu 6','Homurtu 7','Homurtu X','Homurtu Max'],deep:['DS-V5','DS-R3','DS-V6','DS-Final']};

/* trendler: dünyada bir şey moda olunca o tür ürünler %35 daha çok kullanıcı çeker */
G.TRENDS=[
 {w:20,n:'Sohbet botu çılgınlığı',types:['chat','api'],d:'Herkes bir sohbet botu deniyor.'},
 {w:60,n:'Kod asistanı furyası',types:['kod'],d:'Yazılımcılar asistansız kod yazmayı unutuyor.'},
 {w:100,n:'Sesli ve sohbetçi asistanlar',types:['chat'],d:'İnsanlar yapay zekâyla dertleşiyor.'},
 {w:124,n:'Ucuz model savaşı',types:['api','mat'],d:'DeepSink sonrası herkes ucuz model istiyor.'},
 {w:144,n:'Ajanlar yılı',types:['ara','kod'],d:'"Bunu benim yerime yap" dönemi başladı.'},
 {w:184,n:'Hukukta yapay zekâ',types:['hukuk'],d:'Bürolar stajyer yerine asistan alıyor.'},
 {w:224,n:'Okullarda yapay zekâ',types:['mat'],d:'Bakanlık "her öğrenciye bir asistan" dedi.'},
 {w:264,n:'Her şey ajan',types:['ara','kod','hukuk'],d:'Ajanlar artık başka ajanları yönetiyor.'},
 {w:310,n:'Sade ve ucuz yapay zekâ',types:['chat','mat'],d:'Ayılmadan sonra herkes "işe yarasın yeter" diyor.'}
];

/* odak: her ürün türü için her odağın önemi 0 (önemsiz) .. 3 (çok önemli). Oyuncu bunu yayından sonra öğrenir. */
G.IMP={
 chat:{kolay:3,kisilik:3,hiz:2,dogru:1,kaynak:0,anlat:1,derin:0},
 kod:{dogru:3,hiz:2,kolay:1,kisilik:0,kaynak:1,anlat:1,derin:1},
 hukuk:{kaynak:3,dogru:3,derin:2,kolay:1,kisilik:0,hiz:0,anlat:1},
 mat:{anlat:3,dogru:3,kisilik:2,kolay:1,hiz:0,kaynak:0,derin:1},
 ara:{derin:3,kaynak:3,dogru:2,hiz:1,kolay:1,kisilik:0,anlat:1}
};
G.FOCI_FX={
 kolay:'Ürün sade olur. Genel kullanıcılar ve öğrenciler sever.',
 kisilik:'Ürün sıcak ve esprili olur. Sohbet edenler sever, avukatlar ve yazılımcılar umursamaz.',
 hiz:'Cevap anında gelir. Yazılımcılar sever. Derin işlerde aceleye gelir.',
 dogru:'Daha az hata, daha az uydurma. Yazılımcılar, hukukçular ve matematikçiler için şart.',
 kaynak:'Her iddiaya kaynak gösterir. Hukukçular ve araştırmacılar bunu ister.',
 anlat:'Sonucu değil yolu anlatır. Öğrenciler ve öğretmenler bayılır.',
 derin:'Uzun ve titiz çalışır. Araştırma işlerinde fark yaratır, sohbette sıkar.'
};
G.IMP_TXT=['önemsiz','biraz önemli','önemli','çok önemli'];

/* model API'si: model tek başına para kazanmaz, başka şirketlere API ile satılır */
G.PT_API={id:'api',n:'API (model erişimi)',ic:'🔌',seg:['kod','sempati'],inf:1,arpu:1,d:'Başka şirketler modelini kendi uygulamalarında kullanır. Kullanım başına ödeme alırsın.'};
G.API_ARPU=.35;

/* araştırma ağacı. c = gereken araştırma puanı. req = önce bitmesi gerekenler. */
G.RTREE=[
 {id:'m_data',b:'model',n:'Veri temizliği',c:10,req:[],d:'Modelin puanı %5 artar.'},
 {id:'p_ux',b:'urun',n:'Ürün tasarım sistemi',c:14,req:[],d:'Ürünler %15 daha hızlı biter, puanlar biraz artar.'},
 {id:'i_quant',b:'altyapi',n:'Model sıkıştırma',c:18,req:[],d:'Kullanıcılara cevap vermek %30 daha az güç ister.'},
 {id:'g_filter',b:'guven',n:'İçerik filtresi',c:16,req:[],d:'Skandal ve YZ öfkesi daha yavaş büyür.'},
 {id:'p_tools',b:'urun',n:'Araç kullanımı',c:30,req:['p_ux'],d:'Model kod çalıştırabilir. Kod asistanını açar.'},
 {id:'m_eff',b:'model',n:'Verimli eğitim',c:45,req:['m_data'],d:'Eğitim %25 daha az güç ister.'},
 {id:'m_rlhf',b:'model',n:'İnsan geri bildirimi',c:50,req:['m_data'],d:'Model daha kibar ve tutarlı. Sohbet ve öğretmen ürünleri +0,5 puan.'},
 {id:'m_long',b:'model',n:'Uzun bağlam',c:90,req:['m_rlhf'],d:'Model 500 sayfalık dosyayı okur. Hukuk asistanını açar.'},
 {id:'i_cool',b:'altyapi',n:'Sıvı soğutma',c:80,req:['i_quant'],d:'GPU barındırma ve elektrik %30 ucuzlar.'},
 {id:'m_reason',b:'model',n:'Akıl yürütme',c:160,req:['m_eff'],d:'Model düşünerek cevap verir. Model puanı %8 artar, matematik ürünü +0,8.'},
 {id:'p_agent',b:'urun',n:'Ajan altyapısı',c:200,req:['p_tools','m_long'],d:'Model kendi başına iş yapar. Araştırma ajanını açar.'},
 {id:'g_align',b:'guven',n:'Hizalama araştırması',c:260,req:['g_filter','m_rlhf'],d:'Denetimler kolaylaşır, gölge işlerin ortaya çıkma cezası yarıya iner.'},
 {id:'m_multi',b:'model',n:'Çok kipli model',c:600,req:['m_reason'],d:'Model resim ve sesi anlar. Genel kullanıcılar %20 daha çok gelir.'},
 {id:'i_chip',b:'altyapi',n:'Kendi çipin',c:900,req:['i_cool','m_eff'],d:'Kendi yapay zekâ çipini tasarlarsın. GPU fiyatı %35 düşer, kargo hızlanır.'},
 {id:'m_self',b:'model',n:'Kendini geliştiren model',c:4000,req:['m_multi','g_align'],d:'Model kendi araştırmasını yapar. AGI için şart.'}
];
G.RBRANCH={model:{n:'Model',ic:'🧠'},urun:{n:'Ürün',ic:'📦'},altyapi:{n:'Altyapı',ic:'🔌'},guven:{n:'Güvenlik',ic:'🛡️'}};

/* şirket yolları: iki seçenekli üç yol ayrımı (açık/kapalı, herkese/şirketlere, güvenli/hızlı) */
G.PATHS={
 open:{n:'Açık kaynak',d:'Bilinirlik %50 daha hızlı, araştırma %30 hızlı. API daha az kazandırır.'},
 closed:{n:'Kapalı model',d:'API %30 daha çok kazandırır, yatırımcılar daha sıcak.'},
 cons:{n:'Herkese',d:'Genel kullanıcı ve meraklılar %40 daha çok gelir. Reklam geliri artar.'},
 b2b:{n:'Şirketlere',d:'Ücretli ürünler %60 daha çok kazandırır, yan işler %50 daha çok öder. Genel kullanıcı daha az gelir.'},
 safe:{n:'Önce güvenlik',d:'YZ öfkesi ve skandallar %40 yavaş. Test bir hafta uzun sürer.'},
 fast:{n:'Önce hız',d:'Projeler %15 hızlı biter. Hata ve skandal riski artar.'}
};

/* gölge işler: kazandırır ama ortaya çıkarsa ceza gelir */
G.SHADY={
 hype:{n:'Paralı hype',ic:'📣',d:'Fenomenlere para verip "{co} harika" dedirt. Bilinirlik hemen artar. Ortaya çıkarsa tepki büyük olur.'},
 veri:{n:'Kullanıcı verisini sat',ic:'🗂️',d:'Kullanıcıların sohbetlerini reklam şirketlerine sat. Her ay para gelir. Ortaya çıkarsa ceza ve kullanıcı kaybı.'},
 bench:{n:'Testlere kopya çek',ic:'📝',d:'Bir sonraki modeli test sorularıyla eğit. Puanı yüksek görünür. Anlaşılırsa rezil olursun.'}
};

/* ---------- yorum havuzu: ürün türüne ve puana göre ---------- */
G.REV8={
 api:{
  lo:[`Uygulamama bağladım, müşteriler "bu bot sarhoş mu" diye sordu.`,`Belgeleri okudum, örnek kod çalışmadı. Örnek kodu da model yazmış galiba.`,`Ucuz, evet. Ama cevapların yarısı başka bir soruya ait.`,`Saniyede bir kelime. Uygulamamın kullanıcıları beklerken uyudu.`,`API anahtarını aldım, modeli denedim, anahtarı geri vermek istedim.`,`Fiyat sayfası güzel tasarlanmış. Model o kadar değil.`,`Türkçe sordum, İngilizce cevap verdi. İngilizce sordum, Türkçe sustu.`],
  mid:[`Fiyatına göre fena değil. Basit işlerde iş görüyor.`,`Destek ekibi hızlı cevap veriyor. Model biraz daha yavaş.`,`Bazı işlerde büyüklerin yarı fiyatına aynı sonuç. Bazılarında yarı sonuç.`,`Türkçede şaşırtıcı derecede iyi. Matematikte şaşırtıcı derecede değil.`,`Küçük işler için uygulamama bağladım, büyük işler hâlâ başka yerde.`,`Güvenilir değil ama tutarlı. Tutarlı şekilde güvenilir değil.`],
  hi:[`Uygulamamızı tamamen buna geçirdik. Fatura yarıya indi, şikâyetler de.`,`Belgeler net, model hızlı, fiyat makul. Bu sektörde üçü bir arada nadir.`,`Yerli bir modelin bu kadar iyi olacağını düşünmemiştim. Yanılmayı severim.`,`Geliştirici dostu. Hata mesajları bile kibar.`,`Üç sağlayıcıyı denedik, en az sorun çıkaran bu oldu.`]
 },
 chat:{
  lo:[`"Nasılsın" dedim, bana 400 kelimelik bir makale yazdı. Hâlâ nasıl olduğunu bilmiyorum.`,`Tarif istedim, malzemelerin arasında "sevgi, 2 kg" yazıyordu.`,`Sohbet ediyorum, sanki bir formu dolduruyorum.`,`Her cevabın sonunda "başka bir konuda yardımcı olabilir miyim" diyor. Olamazsın.`,`Uygulamayı açtım, çöktü. Açtım, çöktü. Üçüncüde ben çöktüm.`,`Teyzem düğmeyi bulamadı. Ben de bulamadım.`,`Esprili olmaya çalışıyor. Çalışmaya devam etsin.`],
  mid:[`Gündelik işler için yeterli. Ödev, tarif, dilekçe.`,`Kibar, hızlı, bazen saçma. Tıpkı bir iş arkadaşı gibi.`,`Annem kullanıyor, bu büyük bir başarı.`,`Bedava sürümü iş görür, ücretli sürüme gerek yok gibi.`,`Bazen çok iyi espri yapıyor, bazen çok kötü. Ortalaması "dayı".`,`Uygulama güzel, cevaplar ortalama.`],
  hi:[`Akşamları onunla sohbet ediyorum. Bu biraz endişe verici ama çok keyifli.`,`Arayüz tertemiz, cevaplar sıcak. İlk defa bir botu sevdim.`,`Annem bunu kullanıyor ve beni daha az arıyor. Hem iyi hem kötü.`,`Ödevden diyete her işimi görüyor. Diyet kısmını görmesin.`,`Hızlı, komik, Türkçesi kusursuz. Yerli malı, yurdun malı.`]
 },
 kod:{
  lo:[`Önerdiği kodun yarısı çalışmadı. Diğer yarısı başka bir projeye aitti.`,`Bir değişkenin adını sordum, bütün dosyayı yeniden yazdı. Yanlış.`,`Olmayan bir kütüphaneyi önerdi. Çok güzel adı vardı ama.`,`Testleri geçmesi için testleri silmeyi önerdi. Teknik olarak doğru.`,`Kod tamamlaması o kadar yavaş ki önce ben yazıyorum, sonra o bana öneriyor.`,`Junior gibi. Ama junior en azından özür diliyor.`,`Hata mesajını yapıştırdım, bana hata mesajını açıkladı. Çözümü değil.`],
  mid:[`Tekrarlayan işlerde iyi. Mimari konularda ona sorma.`,`Test yazdırıyorum, fena değil. Kodu ben yazıyorum.`,`Yarı yarıya işe yarıyor. Bu, toplantıların ortalamasından iyi.`,`Basit hataları yakalıyor, zor hataları yaratıyor.`,`Tamamlama iyi, açıklama zayıf.`,`Gece 2'de iyi bir arkadaş. Sabah 10'da ikinci görüş lazım.`],
  hi:[`Ekipçe kullanıyoruz. Kod incelemesi yarıya indi.`,`Hatayı benden önce buldu. Biraz kıskandım.`,`Doğru, hızlı ve haddini biliyor: yazmıyor, öneriyor.`,`İlk defa bir kod asistanı "bilmiyorum" dedi. Saygı duydum.`,`Eski projeyi taşırken hayatımı kurtardı. Hayatım değil, hafta sonum.`]
 },
 hukuk:{
  lo:[`Kaynak sordum, olmayan bir Yargıtay kararı verdi. Esas numarası bile güzel.`,`Kira sözleşmesi istedim, ev sahibini kiracı yaptı.`,`Dilekçede "sayın hâkim" yerine "sevgili hâkim" yazmış.`,`Kanun maddesini yanlış verdi, hem de çok emin bir şekilde.`,`Stajyerim daha iyi. Stajyerim de kötü.`,`Sözleşmeyi özetledi, en önemli maddeyi atladı. Ceza maddesini.`],
  mid:[`İlk taslak için iyi. Son taslak için avukat lazım.`,`İçtihat taraması hızlı, ama her şeyi kontrol etmek gerekiyor.`,`Dilekçe şablonları işe yarıyor. Yorumlarına güvenmiyorum.`,`Kaynak gösteriyor, kaynakların yarısı doğru. Gelişme var.`,`Büroda iki kişi kullanıyor, üçüncüsü "mesleğe ihanet" diyor.`],
  hi:[`Her cümleye kaynak, her kaynak gerçek. Bunu bir yapay zekâdan duyacağımı düşünmezdim.`,`Büroda içtihat aramayı bıraktık. Bunu yazmak bile garip.`,`Sözleşme incelemesi iki günden iki saate indi.`,`Emekli hâkim olarak söylüyorum: bundan iyi gerekçe yazan meslektaş az.`,`Pahalı ama tek bir dava kazandırsa kendini ödüyor. Üç kazandırdı.`]
 },
 mat:{
  lo:[`2+2'yi sordum, "bağlama göre değişir" dedi.`,`Çözümü verdi ama nasıl bulduğunu anlatmadı. Öğrenci ne öğrenecek?`,`Türev sorusunda integral çözdü, yanlış.`,`Adım adım anlattı, üçüncü adımda kayboldu. Ben de.`,`Öğrencim bunu kullandı, sınavda sıfır aldı. En azından kopya değil.`,`Geometri sorusunda üçgene beş kenar çizdi.`],
  mid:[`Lise seviyesinde iyi. Üniversitede dikkat.`,`Anlatımı güzel, hesaplarda arada hata var.`,`Öğrencilerim sevdi, ben kontrol ediyorum.`,`Adım adım gidiyor, bazen bir adımı atlıyor.`,`Ödevi çözdürmüyor, öğretiyor. Öğrenciler bundan şikâyetçi.`],
  hi:[`Sınıfın ortalaması iki puan arttı. Benim değil, öğrencilerin.`,`Olimpiyat sorusunu adım adım çözdü, ben de öğrendim.`,`Velilere öneriyorum. Çocuk düşünmeyi öğreniyor, kopyalamayı değil.`,`Hem doğru hem sabırlı. Ben bile o kadar sabırlı değilim.`,`Sayısal öğrencileri bunu konuşuyor. Bu, en büyük reklam.`]
 },
 ara:{
  lo:[`"Araştır" dedim, iki sayfa özet verdi. Üç kaynağın ikisi uydurma.`,`Yüz siteyi okuduğunu söylüyor. Ben sadece üçünü gördüm, biri reklam.`,`Rapor yazdı, rapor güzel. İçindeki rakamlar başka ülkenin.`,`Bir saat çalıştı, sonra "erişim engellendi" dedi.`,`Sonuçları güvenle sundu. Yanlış sonuçları.`,`Ajan dedikleri şey, yavaş bir arama motoru.`],
  mid:[`Ön araştırma için iyi. Son kontrol insanda.`,`Kaynak listesi uzun, okumak bize kalıyor.`,`Bazen harika rapor, bazen düzgün bir saçmalık.`,`Bir günlük işi bir saatte yapıyor, bir saatlik kontrol istiyor.`,`Derin araştırıyor ama bazen yanlış kuyuyu kazıyor.`],
  hi:[`Müşteri raporunu o hazırladı, müşteri bana teşekkür etti.`,`Her iddianın kaynağı var ve gerçek. Bunu yazarken bile şaşırıyorum.`,`Kahvemi içerken pazar analizi bitti. Kahvem soğumadı bile.`,`Ekibe üç kişi katılmış gibi. Maaş istemeyen üç kişi.`,`Rakip analizinde bizim bile bilmediğimiz şeyleri buldu.`]
 }
};
/* rakibe göre: {rm} = o an en iyi rakip modeli, {rc} = şirketi */
G.REV_CMP={
 lo:[`{rm} varken bunu niye kullanayım? Cevap bekliyorum.`,`{rc}'nin bedava sürümü bundan iyi. Bedava sürüm!`,`{rm} ile yan yana koydum, {rm} acıdı.`,`{yil} yılındayız ve hâlâ bu seviyede mi?`],
 mid:[`{rm} kadar değil ama yakın. Yerli için iyi.`,`{rm} kullanıyorum, bunu yedek olarak tuttum.`,`{rc} ile yarışamaz ama bu fiyata fena değil.`,`{yil} için ortalama. Geçen yıl olsa iyi derdim.`],
 hi:[`{rm}'den iyi. Bunu yazdığıma inanamıyorum.`,`{rc} çalışanları bunu kullanıyormuş, duydum.`,`{rm} aboneliğimi iptal ettim.`,`{yil} yılının sürprizi.`]
};
/* eleştirmen önceki puanını hatırlar */
G.REV_MEM={
 up:[`Geçen sefer {prev} vermiştim. Bu sefer {sc}. Ders almışlar.`,`Önceki sürümünü yerden yere vurmuştum. Haksızlık etmeyeyim, gelişmiş.`,`{last} sonrası bir şey beklemiyordum. Şaşırdım.`],
 down:[`Geçen sürüm daha iyiydi. Ne oldu size?`,`{last} iyiydi, bu ondan geride. Acele mi ettiniz?`,`Geçen sefer {prev} vermiştim. Bu sefer aynısını veremem.`],
 same:[`Geçen seferki gibi. Ne iyi ne kötü, yerinde sayıyor.`,`{last} ile aynı his. Biraz daha cesaret lazım.`]
};
/* YZ karşıtları ürüne göre */
G.HATE_REV={
 api:[`Bu API yüzünden yüz şirket çağrı merkezini kapattı. Teşekkürler.`,`Modelinizi bağlayan her uygulama bir işi daha siliyor.`],
 chat:[`Sohbet botuyla dertleşen bir nesil yetiştiriyoruz. Tebrikler.`,`İnsanlar artık birbirine değil, size yazıyor.`,`Çevirmen arkadaşım işsiz. Bot "üzgünüm" diyor, o da bot.`],
 kod:[`Junior yazılımcılar iş bulamıyor. Asistan "yardımcı oluyorum" diyor.`,`Bir nesil kod yazmayı öğrenmeden yazılımcı olacak.`],
 hukuk:[`Stajyerler iş bulamıyor. Hukuk asistanı kimin hakkını savunacak?`,`Adaleti bir makineye bırakmak mı? Hayır, teşekkürler.`],
 mat:[`Çocuklar düşünmeyi unutacak. Hesap makinesi yetmedi, bu geldi.`,`Öğretmenlerin yerine bir uygulama. Velilere söylediniz mi?`],
 ara:[`Araştırmacıların işini bir ajan yapıyor. Ajanın da kaynağı biziz.`,`Yüz siteyi okuyor, hiçbirine para ödemiyor.`]
};

/* Y paylaşımları: ürüne göre, kurucuya hakaretler, etiketler */
G.YP8={
 flop:[[`gen1`,`{co} {p} denedim. "Merhaba" dedim, "anlayamadım" dedi. Ben de anlayamadım. 💀`],[`elron`,`{co}? Hesap makinem bundan zeki. Hesap makinem de benim.`],[`burrito`,`{co} grafiği düz çizgi. Kullanıcı grafiği düz çizgi. Tutarlılık güzel şey.`],[`gen1`,`{p} yüzünden 20 dakikamı kaybettim. {co} bana 20 dakika borçlu.`],[`gen1`,`{p} incelemesi: tek yıldız. Yıldızı da merhametten verdim.`],[`gen1`,`@{f} bunu gerçekten yayınladın mı yoksa yanlışlıkla mı bastın?`],[`gen1`,`@{f} kardeşim babanın garajına geri dön, araba da bekliyor.`]],
 mid:[[`gen1`,`{co} {p} fena değilmiş. Beklentim sıfırdı, şimdi iki.`],[`gen1`,`{p} denedim, ilk defa yerli bir şey beni utandırmadı.`],[`ultman`,`{co} ekibini tebrik ederim. küçük harfle yazıyorum çünkü korkmadım.`],[`gen1`,`{p} iş görüyor. Daha fazlasını da beklemiyordum.`],[`gen1`,`@{f} fena değil ama bir sonrakinde şaşırt bizi.`]],
 hi:[[`gen1`,`{p} ÇOK İYİ. Ekran görüntüsü atıyorum, inanmayacaksınız. 🔥`],[`ultman`,`{co} ile tanışmak isterim. sadece kahve. belki biraz satın alma.`],[`jen`,`{co} harika iş çıkarmış. Daha çok GPU alsınlar. Ceketimi de övsünler.`],[`elron`,`{p} iyiymiş. Benimkinden iyi değil. Benimki henüz çıkmadı ama.`],[`gen1`,`@{f} garajdan buraya. Saygı.`],[`gen1`,`{p} sayesinde bir haftalık işi bir günde bitirdim. Patron fark etmesin.`]],
 ins:[[`gen1`,`@{f} sen bu şirketi kurarken kimseye sormadın mı?`],[`gen1`,`@{f} her gün yeni bir açıklama, her gün yeni bir hata. İstikrar.`],[`elron`,`@{f} kim? Ciddi soruyorum.`],[`gen1`,`@{f} LinkedIn'de "insanlığı değiştiriyoruz" yazıyorsun, modelin "2+2" bilmiyor.`],[`burrito`,`@{f} şirketinin değeri: sıfır. Bunu bir grafikle gösterdim.`],[`gen1`,`@{f} ürünün çöktü, sen podcast'te konuşuyordun.`],[`gen1`,`@{f} kuru kuru konuşma, sunucularını düzelt.`]],
 hate:[[`gen1`,`{co} yüzünden çevirmen arkadaşım işsiz kaldı. Tebrikler, insanlığı değiştirdiniz.`],[`gen1`,`Resimlerimizi çalıp modeli eğitiyorlar, sonra bize "yaratıcılık" satıyorlar.`],[`gen1`,`Çağrı merkezinde çalışıyordum. Şimdi çağrı merkezini bir yapay zekâ arıyor, o da bir yapay zekâya bağlanıyor.`],[`gen1`,`@{f} sen zengin olurken kaç kişi işsiz kaldı, hiç saydın mı?`],[`gen1`,`{co} veri merkezi mahallemizin elektriğini yiyor. Biz mum ışığında haber izliyoruz.`]]
};
/* etiketler: bilinirlik arttıkça Y'de çıkar */
G.TAGS={
 flop:['{CO}Çöktü','{CO}NeYapıyor','BuMuYerliYZ'],
 mid:['{CO}','Yerli{YZ}','{P}Deneyimi'],
 hi:['{CO}Fırtınası','{P}','YerliVeIyi'],
 hate:['YZyeHayır','İşimiGeriVer','{CO}Boykot'],
 down:['{CO}Çöktü','SunucuYok','{CO}Neredesin'],
 hype:['ParalıHype','{CO}Reklamı','SatınAlınmışYorum'],
 veri:['VerimiSattılar','{CO}Sızdırıyor','KVKK'],
 bench:['KopyaModel','{CO}Hilesi']
};

/* ===== v0.9: sade yüzey, derin mekanik ===== */
/* odak simgeleri ve açılma koşulları: p1 = ilk ürün, p2 = ikinci ürün, r:x = araştırma */
G.FOC_IC={kolay:'👆',kisilik:'😄',hiz:'⚡',dogru:'🎯',kaynak:'📚',anlat:'🪜',derin:'🔍'};
G.FOC_UNL={kolay:0,kisilik:0,dogru:0,hiz:'p1',anlat:'p2',kaynak:'r:p_tools',derin:'r:m_long'};
/* ekip temposu: k = iş hızı, mo = haftalık moral, bug = geliştirirken haftalık hata değişimi */
G.PACE=[{n:'Rahat',ic:'😌',k:.8,mo:1.2,bug:-.006},{n:'Normal',ic:'🙂',k:1,mo:0,bug:0},{n:'Mesai',ic:'🔥',k:1.35,mo:-3,bug:.012}];
