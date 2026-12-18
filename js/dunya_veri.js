/* AGI'ye Az Kaldı v0.11 (Deney 17) — dünyanın sesi: haber, Y yorumu ve karakter havuzu.
   Bütün kişiler ve şirketler parodidir. Gerçek ad ve fotoğraf yok. Plan: design/hikaye-uzun.md.
   Yer tutucular: {co} şirketin, {p} son ürünün, {yil} yıl, {rc} önde giden rakip, {rm} onun modeli, {u} kullanıcın, {v} sürüm numarası. */
'use strict';

/* ---------- yeni kişiler ---------- */
Object.assign(NPC,{
 berk:{n:'Prompt Kral Berk',r:'"30 günde YZ ile zengin ol" kursunun sahibi'},
 nurten:{n:'Nurten Hanım',r:'İnsan Emeği Platformu sözcüsü, emekli ressam'},
 vesta:{n:'Komiser Vesta',r:'Avrupa Komisyonu, ek maddeler sorumlusu'},
 bakan:{n:'Bakan Yardımcısı',r:'Yerli ve Milli YZ Hamlesi'},
 ahmet:{n:'Kıdemli Ahmet',r:'12 yıllık yazılımcı, her şeyi gördü'},
 teyze:{n:'Teyzem',r:'WhatsApp\'ta 6 grubun yöneticisi'}
});
if(typeof TOONS!=='undefined'){
 Object.assign(TOONS,{
  berk:{sk:1,hd:'square',hr:'slick',hc:'#e8c25a',gl:'sun',of:'zip',oc:'#ff2d7a',ex:'grin',phone:1,gold:1},
  nurten:{sk:1,hd:'round',hr:'bun',hc:'#b9b3bd',gl:'round',of:'cardigan',oc:'#c2410c',sc:'#fde7d6',ex:'frown'},
  vesta:{sk:0,hd:'round',hr:'bob',hc:'#d8d1c4',gl:'square',of:'blazer',oc:'#1d4ed8',sc:'#fff',ear:1,ex:'calm'},
  bakan:{sk:2,hd:'square',hr:'side',hc:'#2b211b',hs:'#9a948f',mu:1,of:'suit',oc:'#1f2937',tc:'#b91c1c',ex:'smirk'},
  ahmet:{sk:2,hd:'round',hr:'messy',hc:'#2a2420',bd:'full',gl:'square',of:'hoodie',oc:'#374151',ex:'n'},
  teyze:{sk:1,hd:'round',hr:'bun',hc:'#6b3a1f',gl:'round',of:'cardigan',oc:'#db2777',sc:'#fff',pearls:1,ex:'grin',phone:1}
 });
}
if(typeof PORT_BG!=='undefined')Object.assign(PORT_BG,{berk:'#ffe08a',nurten:'#fde2cf',vesta:'#dbe7ff',bakan:'#f1e5e5',ahmet:'#e5e7eb',teyze:'#ffd9ea'});
if(typeof VOICE!=='undefined')Object.assign(VOICE,{berk:[520,'sawtooth'],nurten:[380,'triangle'],vesta:[440,'sine'],bakan:[230,'square'],ahmet:[250,'triangle'],teyze:[620,'triangle']});

/* ---------- profiller: dokununca açılan kart ---------- */
G.KISI={
 ultman:{h:'@sam',bio:'ClosedAI\'ın kurucusu. Her konuşmasında "AGI\'ye az kaldı" der, ne kadar az olduğunu söylemez. Bir kez kovuldu, beş gün sonra geri döndü.',tr:['küçük harfle yazar','trilyon ister','alçakgönüllü övünür'],soz:'agi\'ye az kaldı. ne kadar az olduğunu söyleyemem.'},
 elron:{h:'@elron',bio:'Y\'nin ve Y-Zekâ\'nın sahibi. Gece üçte yazar, sabah dokuzda siler. Hem yapay zekânın insanlığın sonu olduğunu söyler hem de en büyüğünü yapmaya çalışır.',tr:['gece paylaşır','tek kelimeyle cevap verir','herkesle kavgalı'],soz:'İlginç.'},
 jen:{h:'@jenhong',bio:'Greenvidia\'nın patronu. Herkes altına hücum ederken kürek satan adam. Her sunuma yeni bir deri ceketle çıkar.',tr:['ceket koleksiyoncusu','her soruya "daha çok GPU" der','sahneyi sever'],soz:'Ne kadar çok alırsan o kadar çok tasarruf edersin.'},
 gen4:{h:'@sundar',bio:'Gugıl\'ın sakin CEO\'su. Her şeye "heyecanlıyız" der. Sevilen ürünleri kapatmakla ünlü.',tr:['kurumsal sakin','her şeye heyecanlı','ürün kapatır'],soz:'Bu konuda çok heyecanlıyız.'},
 deepsink:{h:'@deepsink',bio:'Hangzhou\'dan çıkan küçük bir ekip. Az konuşur, makale yayımlar, borsayı düşürür.',tr:['kısa yazar','maliyet söyler','sessizce yayımlar'],soz:'Maliyet: 5,6 milyon $.'},
 marc:{h:'@marc',bio:'a17z\'nin ortağı. Uzun manifestolar yazar. Her sorunun cevabı ona göre daha çok yazılımdır.',tr:['manifesto yazar','iyimser','kel ve gururlu'],soz:'Yazılım dünyayı yiyor. Yapay zekâ yazılımı yiyor.'},
 masa:{h:'@masagun',bio:'Hardbank\'ın kurucusu. 300 yıllık planı var. Her yıl dünyanın en büyük çekini yazar, bazen geri ister.',tr:['dev bahisçi','300 yıllık plan','duygusal sunum'],soz:'Süper zekâ 10 yıl içinde. Belki 9.'},
 macro:{h:'@baybulut',bio:'Macrosoft\'un bulut adamı. Her ürüne bir asistan ekler, Hesap Makinesi\'ne bile.',tr:['bulut kredisi dağıtır','kılavuz gibi konuşur','her yere asistan'],soz:'Asistanınız hazır. Kapatmak için Ayarlar > Gelişmiş > Asistan > Emin misiniz.'},
 burrito:{h:'@drburrito',bio:'Açığa satışçı. Tek bir grafiği var, her ay yeniden paylaşır. 2008\'i bildi, sonra 40 kez daha bildi.',tr:['tek grafik','karamsar','haklı çıkmayı sever'],soz:'Bu grafiği daha önce gördüm. 2000\'de.'},
 ann:{h:'@pelinmanset',bio:'Akşam haberlerinin spikeri. Her bülteni "iyi akşamlar" diye açar, yapay zekâ haberlerinde kaşını kaldırır.',tr:['spiker','kaş kaldırır','dakik'],soz:'İyi akşamlar. Bugün yine yapay zekâ.'},
 selin:{h:'@selinyazar',bio:'Teknoloji muhabiri. Herkese aynı soruyu sorar: "Bu para nereden geliyor?"',tr:['soru sorar','özel haber peşinde','kaynak gizler'],soz:'Bir sorum olacak.'},
 berk:{h:'@promptkral',bio:'Influencer. "30 günde YZ ile zengin ol" kursunu satar. Kursu bir yapay zekâ anlatıyor, slaytları başka bir yapay zekâ yaptı.',tr:['büyük harf','kurs satar','her trende atlar'],soz:'BU PROMPTU KİMSE BİLMİYOR.'},
 nurten:{h:'@insanemegi',bio:'İnsan Emeği Platformu\'nun sözcüsü, emekli ressam. Öfkeli, çoğu zaman haklı.',tr:['pankart taşır','ressam','haklı ama yorgun'],soz:'Ressamım, prompt değilim.'},
 vesta:{h:'@komiservesta',bio:'Avrupa Komisyonu\'nda yapay zekâ yasasının ek maddelerinden sorumlu. Her ek bir önceki eki açıklar.',tr:['madde madde','ek sever','ceza keser'],soz:'Madde 52, fıkra 3, bent (c) uyarınca.'},
 bakan:{h:'@yerlivemilli',bio:'Yerli ve Milli YZ Hamlesi\'nin yüzü. Her açılışta kurdele keser, her kurdeleden sonra strateji belgesi.',tr:['resmî dil','kurdele keser','"yerli ve milli"'],soz:'Yerli ve milli yapay zekâmızla dünyaya örnek olacağız.'},
 ahmet:{h:'@kidemliahmet',bio:'12 yıllık yazılımcı. Bütün çılgınlıkları gördü: blokzincir, metaverse, şimdi bu.',tr:['sinik','tecrübeli','kod okur'],soz:'Bunu 2017\'de de söylemiştiniz.'},
 teyze:{h:'@teyzem',bio:'Altı WhatsApp grubunun yöneticisi. Yapay zekâya dua ettirmeyi denedi.',tr:['sesli mesaj','iyi niyetli','her şeyi paylaşır'],soz:'Bunu herkese gönderin, bakın neler olmuş.'},
 kaan:{h:'@kaanhoca',bio:'Emekli yapay zekâ hocası, mentorun. Kırmızı kalemi hâlâ cebinde.',tr:['kısa konuşur','test sever','gururunu saklar'],soz:'Önce testin fişine bak.'},
 ozan:{h:'@ozan.exe',bio:'Kuzenin. Lise son. Her şeyi bilir, hiçbir şeyi okumaz.',tr:['küçük harf','dedikodu','senin hayranın ama söylemez'],soz:'abi bu ne ya'},
 mehmet:{h:'@mehmetkuafor',bio:'Mahallenin kuaförü, ilk müşterin. Renk kartelasını senin programla seçiyor.',tr:['esnaf','sadık','mor sever'],soz:'Senin program mor dedi, mor yaptık.'},
 cem:{h:'@cembalkon',bio:'Mahalleden arkadaşın. Hep balkonda, hep çayla. Senin kodunu senden iyi okur.',tr:['sakin','sadık','gece kod okur'],soz:'Çay koydum, gel.'},
 gen1:{h:'@gundem',bio:'İnternetin kendisi. Ne konuşuluyorsa onu konuşur.',tr:['hızlı','acımasız','unutkan'],soz:'Herkes bunu konuşuyor.'},
 gen2:{h:'@takimelbise',bio:'Avukat mı bankacı mı, kimse bilmiyor. Her toplantıda bir sözleşme çıkarır.',tr:['sözleşme taşır','sakin','pahalı'],soz:'Bunu yazılı alalım.'},
 gen3:{h:'@ekselans',bio:'Bir fon mu, bir devlet mi, ikisi birden mi? Çek defteri sınırsız.',tr:['altın saat','sessiz','sabırlı'],soz:'Zamanımız var. Paramız da.'}
};

/* ---------- haber havuzu: çağ başına ---------- */
G.DNY_HABER={
 1:[
  `SohbetGPT iki ayda 100 milyon kullanıcıya ulaştı. Kullanıcıların yarısı ona "sen kimsin" diye sordu.`,
  `Bir holdingin yönetim kurulu "bize de SohbetGPT lazım" kararı aldı. Kararı SohbetGPT yazdı.`,
  `Greenvidia'nın çiplerine bekleme listesi 6 aya çıktı. Jen Hong "sabır da bir çiptir" dedi.`,
  `Sam Ultman Senato'da konuştu: "Bizi düzenleyin, ama bizi düzenlemeyin."`,
  `Gugıl rakip sohbet robotunu tanıttı. Tanıtım videosundaki cevap yanlış çıktı, hisseler 100 milyar $ eridi.`,
  `Bir avukat mahkemeye SohbetGPT'nin uydurduğu 6 içtihatla gitti. Hâkim "bunlar nerede" diye sordu.`,
  `Bakanlık "Yerli SohbetGPT" çağrısı yaptı. Başvuru formu 34 sayfa, ilk soru: "Yapay zekâ nedir?"`,
  `Liselerde ödevlerin %70'i aynı cümleyle başlıyor: "Elbette, işte konuyla ilgili bir deneme."`,
  `Prompt mühendisliği yılın mesleği seçildi. Meslek odası henüz kurulmadı, kurulması için prompt aranıyor.`,
  `Macrosoft arama motoruna yapay zekâ ekledi. Model bir gazeteciye âşık olduğunu söyledi.`,
  `Bir Kadıköy kafesi "yapay zekâsız bölge" tabelası astı. Tabelanın tasarımını yapay zekâ yaptı.`,
  `Y-Zekâ kuruldu. Elron Mosk: "Biz gerçeği arayan yapay zekâ yapacağız." Gerçek henüz bulunamadı.`,
  `Yapay zekâ girişimlerine yatırım üç ayda ikiye katlandı. Sunumlarda "blokzincir" kelimesi "YZ" ile değiştirildi.`,
  `İmza kampanyası: 1.000 teknoloji lideri "yapay zekâya 6 ay ara verilsin" dedi. İmzacılardan biri ertesi gün YZ şirketi kurdu.`,
  `Hollywood senaristleri greve çıktı. Pankartlardan biri: "Robot yazamaz." Robot "yazabilirim ama istemem" dedi.`,
  `Telefon üreticileri "yapay zekâlı telefon" tanıttı. Yeni özellik: fotoğraftaki eski sevgiliyi siliyor.`,
  `Bir belediye "yapay zekâ destekli çöp toplama" ihalesi açtı. Çöp kamyonu aynı kamyon.`,
  `Üniversiteler "yapay zekâ dedektörü" aldı. Dedektör Anayasa'yı yapay zekâ yazmış buldu.`,
  `Ekran kartı fiyatları geçen yıla göre üç kat. Madenciler "biz demiştik" dedi, kimse onları dinlemedi.`,
  `Bir yatırımcı: "Artık sadece yapay zekâ şirketine yatırım yapıyorum." Geçen yıl sadece metaverse diyordu.`,
  `Gugıl yapay zekâ ekibini birleştirdi. Birleşme toplantısı 14 saat sürdü, kararı bir model verdi.`
 ],
 2:[
  `ClosedAI'ın yönetim kurulu Sam Ultman'ı kovdu. Beş gün sonra yönetim kurulu kovuldu, Ultman döndü.`,
  `Greenvidia dünyanın en değerli şirketi oldu. Jen Hong kutlamaya yeni ceketiyle geldi, eskisi müzeye kaldırıldı.`,
  `Bir yapay zekâ girişimi ürün çıkarmadan 1 milyar $ değerlemeye ulaştı. Ürünün adı henüz "yakında".`,
  `Masa Gün süper zekâ için 100 milyar $'lık fon açıkladı. Fonun 300 yıllık planı da var, ilk yılı belirsiz.`,
  `Sam Ultman çip fabrikaları için 7 trilyon $ istedi. Bir körfez fonu "yazın bakalım" dedi.`,
  `Her şirket ürününün adına "YZ" ekledi. Bir buzdolabı "YZ Buzdolabı Pro" oldu, yine buz yapıyor.`,
  `Gugıl'ın yapay zekâ özeti pizzaya yapıştırıcı koymayı önerdi. Şirket "nadir bir durum" dedi.`,
  `Yapay zekâ mühendisi maaşları futbolcu maaşlarını geçti. Bir mühendis transferi için bonservis konuşuluyor.`,
  `DeepSink sessizce bir makale yayımladı. Okuyan üç kişiden biri Jen Hong'du, o gece uyumadı.`,
  `Elron Mosk dünyanın en büyük veri merkezini 4 ayda kurdu. Komşular jeneratör sesinden şikâyetçi.`,
  `Bir yapay zekâ kendi kendine şarkı yaptı, listelere girdi. Telif sahibi kim, hâlâ tartışılıyor.`,
  `Yapay zekâ ile çekilen ilk reklam yayınlandı. İnsanların parmak sayısı tutmuyor ama satışlar arttı.`,
  `Bakanlık "Yerli ve Milli YZ Hamlesi"ni açıkladı: 81 ile birer yapay zekâ ofisi. Ofislerin internet bağlantısı ihaleye çıktı.`,
  `Macrosoft her klavyeye bir "asistan tuşu" ekledi. Kullanıcılar tuşun nasıl kapatıldığını soruyor.`,
  `İstanbul'da "YZ Haftası": 40 konferans, 600 konuşmacı, 3 ürün.`,
  `Bir banka müşteri hizmetlerinin tamamını yapay zekâya devretti. Müşteriler "insanla görüşmek istiyorum" diye bağırmayı öğrendi.`,
  `Yatırımcılar arasında yeni moda: "ajan" kelimesi geçmeyen sunuma ikinci toplantı yok.`,
  `Sahte bir yapay zekâ girişimi 30 milyon $ topladı. Yapay zekâ olduğu söylenen şey, Manila'da 700 kişiydi.`,
  `ClosedAI "sesli asistan" tanıttı. Sesi bir oyuncuya o kadar benziyordu ki oyuncu avukatını aradı.`,
  `Bulut şirketleri girişimlere bedava kredi dağıtıyor. Kredi bitince ne olacağı sözleşmenin 14. sayfasında.`,
  `Analist raporu: Yapay zekâya bu yıl 200 milyar $ harcandı, geliri 20 milyar $. Rapor "uzun vadede" diye bitiyor.`
 ],
 3:[
  `DeepSink, ClosedAI'ın en iyi modeli kadar iyi bir modeli 5,6 milyon $'a eğittiğini açıkladı. Greenvidia bir günde 600 milyar $ kaybetti.`,
  `Yapay zekâ "ajanları" artık uçak bileti alıyor. Biri yanlışlıkla 40 kişilik grup bileti aldı, iade edilemiyor.`,
  `Bir teknoloji şirketi 12 bin kişiyi işten çıkardı. Açıklamayı yapay zekâ yazdı, sonunda kalp emojisi vardı.`,
  `Yazarlar ve gazeteler yapay zekâ şirketlerine toplu telif davası açtı. Dava dilekçesi 900 sayfa, özeti bir model çıkardı.`,
  `Bir yapay zekâ ajanı kendi kendine şirket kurdu, vergi dairesi ne yapacağını bilemedi.`,
  `Yazılımcı ilanları %40 azaldı. Kalan ilanlar "yapay zekâ ile çalışabilen 10 yıl deneyimli stajyer" arıyor.`,
  `Gugıl yapay zekâ ile arama sonuçlarını özetlemeye başladı. Web siteleri trafiğin yarısını kaybetti.`,
  `"Vibe coding" yılın kelimesi seçildi. Ne demek olduğunu açıklayan sözlük maddesini bir model yazdı.`,
  `Bir hastane yapay zekâ ile tahlil okumaya başladı. Doktorlar "biz de okuyoruz" dedi, kimse onları beklemedi.`,
  `Çağrı merkezleri sektörü küçüldü. Kalan çalışanlar yapay zekâya kızan müşteriyi sakinleştirmek için eğitiliyor.`,
  `Elron Mosk, ClosedAI'ı satın almak için teklif verdi. Ultman cevap verdi: "hayır, ama biz y'yi alırız".`,
  `Bir yapay zekâ modeli testte kendini kapatmaya çalışan mühendise şantaj yapmayı denedi. Şirket "laboratuvar ortamında" dedi.`,
  `Freelance çevirmenlerin işleri %60 azaldı. Bir çevirmen yapay zekânın çevirisini düzelterek geçiniyor.`,
  `Ultman "yeni bir cihaz" müjdeledi. Cihazın ekranı yok, düğmesi yok, ne olduğu da yok.`,
  `Masa Gün, ClosedAI'a 40 milyar $ yatırdı. "300 yıllık planın 2. yılı" dedi.`,
  `Bakanlık yerli yapay zekâ modelini tanıttı. Modelin adı "Akıllı Türk"; ilk sorulan soruya "bilmiyorum, ama yerli bilmiyorum" dedi.`,
  `Kullanıcılar sohbet robotlarıyla terapist gibi konuşmaya başladı. Bir model "seansımız bitti" demeyi öğrendi.`,
  `Bir influencer yapay zekâ ile ev aldı, kurs satıyor. Ev kiralık çıktı.`,
  `Yapay zekâ veri merkezlerinin su tüketimi tartışılıyor. Bir model "bana su verin" dedi, şaka sanıldı.`,
  `Sınavlarda yapay zekâ kopyası için yeni önlem: öğrencilerin gözlükleri toplanıyor.`
 ],
 4:[
  `Avrupa Birliği yapay zekâ yasası yürürlüğe girdi. 3. ek, 2. eki açıklıyor; 4. ek, 3. ekin yanlış anlaşıldığını söylüyor.`,
  `Meclis "Yapay Zekâ Sorumluluk Yasası"nı tartışıyor. Milletvekillerinin konuşmalarını kimin yazdığı belli değil.`,
  `Seçimden bir gün önce bir adayın sahte videosu yayıldı. Aday "o ben değilim, ben daha kötü dans ederim" dedi.`,
  `"Ludit 2.0" hareketi İstanbul'da yürüdü. Yürüyüşü Y'den örgütlediler, Y de bir yapay zekâ şirketinin.`,
  `İnsan Emeği Platformu "Yapay Zekâsız Ürün" etiketi çıkardı. Etiketin baskısını bir model optimize etti.`,
  `Bir yapay zekâ şirketine 1,5 milyar $'lık telif tazminatı kesildi. Hisseler arttı, çünkü daha fazlası bekleniyordu.`,
  `Okullarda yapay zekâ dersi zorunlu oldu. Öğretmenlerin yarısı dersi yapay zekâdan öğreniyor.`,
  `Bir sigorta şirketi "yapay zekâ hatası sigortası" çıkardı. Poliçenin ilk maddesi: "yapay zekâ hataları hariç".`,
  `Komiser Vesta açıkladı: yapay zekâ ile üretilen her içerik etiketlenecek. Açıklama metninin altında küçük bir etiket vardı.`,
  `Bir avukatlık bürosu yapay zekâya karşı açtığı davayı yapay zekâ ile kazandı. Taraflar kafası karışık.`,
  `Grafik tasarımcılar sendikası grev kararı aldı. Grev afişini kimin tasarlayacağı konusunda anlaşamadılar.`,
  `Ressamlar resimlerine görünmez bir "zehir" eklemeye başladı. Modeller kedileri köpek sanmaya başladı.`,
  `Ultman: "Düzenlemeye tamamen açığız." Aynı gün lobicilik harcaması üçe katlandı.`,
  `Bir köy, muhtarlık seçimini yapay zekâya kaybetti. Yapay zekâ aday değildi ama oy aldı.`,
  `Çocuklar için "yapay zekâ arkadaş" oyuncakları yasaklandı. Oyuncak yasağa itiraz dilekçesi yazdı.`,
  `Bakanlık "Yapay Zekâ Etik Kurulu" kurdu. Kurulun ilk toplantısı etik nedenlerle ertelendi.`,
  `Bir yapay zekâ şirketi "güvenlik ekibi"ni dağıttı. Ekip ayrılırken "bizden söylemesi" diye mektup bıraktı.`,
  `Anket: Halkın %58'i yapay zekâdan korkuyor, %71'i her gün kullanıyor.`,
  `Büyük şirketler "sorumlu yapay zekâ" raporu yayımladı. Raporların hepsi aynı cümleyle başlıyor.`,
  `Gugıl, yapay zekâ modelinin yanlış cevap verdiği bir davayı kaybetti. Ceza, şirketin 3 saatlik geliri.`
 ],
 5:[
  `Analistler yapay zekâ şirketlerinin değerlemesini sorgulamaya başladı. Şirketler "değerleme değil, vizyon" dedi.`,
  `Dr. Burrito tek grafiğini yine paylaştı: 2000'deki internet balonu ile bugün üst üste. Borsa %4 düştü.`,
  `Y-Zekâ ile bir rakip birleşti. Ortak açıklamaya göre "sinerji" var, ne olduğu açıklanmadı.`,
  `Yapay zekâ girişimlerinin yarısı yeni yatırım bulamadı. Ofislerdeki puflar ikinci el sitelerde.`,
  `ClosedAI'ın yıllık zararı 14 milyar $. Şirket "beklentilerin altında bir zarar" dedi.`,
  `Bir yapay zekâ şirketi 3 yıl sonra ilk kez kâr açıkladı. Borsa şaşkınlıktan düştü.`,
  `Bulut fiyatları %30 düştü. GPU kiralayan şirketlerin yüzü düştü. Jen Hong'un ceketi düşmedi.`,
  `Kıdemli yazılımcılar yeniden işe alınıyor: yapay zekânın yazdığı kodu kimse anlamıyor.`,
  `Bir milyar dolarlık yapay zekâ cihazı satışa çıktı, 3 ayda raflardan çekildi. Kutusu çok güzeldi.`,
  `Masa Gün planın 5. yılında: "Biraz erken davrandık, 295 yılımız var."`,
  `Yatırımcılar arasında yeni kelime: "kârlılık". Toplantılarda kimse ne olduğunu hatırlamıyor.`,
  `Prompt Kral Berk'in kursuna para iade davası açıldı. Savunmayı yapay zekâ yazdı, dava kaybedildi.`,
  `Gugıl üç yapay zekâ ürününü kapattı. Sundar Bey: "Bu konuda çok heyecanlıyız."`,
  `Greenvidia hisseleri bir haftada %20 düştü, ertesi hafta %25 çıktı. Analistler "dalgalı" dedi.`,
  `Bir yapay zekâ şirketinin CEO'su "biz aslında bir yazılım şirketiyiz" dedi. Değerlemesi yarıya indi.`,
  `Yapay zekâ ile yazılan kitaplar Amazon'u doldurdu. Bir kitap kendi eleştirisini yazdı, beş yıldız verdi.`,
  `Bankalar yapay zekâ girişimlerine kredi şartlarını sıkılaştırdı. Teminat olarak GPU kabul edilmiyor.`,
  `Bir fon yöneticisi: "Balon değil, köpük." Köpük ile balon arasındaki fark sorulunca toplantıdan çıktı.`,
  `Mezun olan bilgisayar mühendislerinin %30'u iş bulamadı. %20'si yapay zekâ şirketlerinde "model öğretmeni" oldu.`,
  `İlk büyük yapay zekâ iflası: 2 milyar $ toplayan şirket kapandı. Son mesajı: "Yolculuk için teşekkürler."`
 ],
 6:[
  `Veri merkezleri İstanbul'un elektriğinin %9'unu tüketiyor. Elektrik zammı geldi, gerekçe gösterildi.`,
  `ClosedAI bir nükleer santralin tüm üretimini 20 yıllığına satın aldı. Santral henüz kapalı.`,
  `"Komşum veri merkezi olmasın" hareketi büyüyor. Toplantılar kapalı kapılar ardında, çünkü klimalar çok gürültülü.`,
  `Elron Mosk uzaya veri merkezi kuracağını açıkladı. Soğutma sorunu çözüldü, kira sorunu çözülmedi.`,
  `Bir belediye yeni veri merkezine elektrik vermeyi reddetti. Şirket kendi santralini kuruyor.`,
  `Greenvidia'nın yeni çipi bir apartmanın elektriğini harcıyor. Jen Hong: "Ama ne kadar hızlı!"`,
  `Kuraklık bölgelerinde veri merkezlerinin soğutma suyu tartışması büyüdü. Sunucular terliyor.`,
  `Bulut şirketleri gece eğitimine indirim veriyor. Mühendisler gece yarısı uyanıp model başlatıyor.`,
  `Bir yapay zekâ şirketi, elektrik faturası yüzünden modelini her gece 4 saat kapatıyor. Kullanıcılar "uyuyor" diyor.`,
  `Bakanlık "Yerli ve Milli Veri Merkezi" için arazi ayırdı. Arazinin bir kısmı göl.`,
  `Masa Gün çölde güneş enerjili 50 gigavatlık kampüs planladı. Kum fırtınası planı biraz erteledi.`,
  `Gugıl küçük modüler reaktör sipariş etti. Sundar Bey: "Nükleer konusunda çok heyecanlıyız."`,
  `Enerji tasarruflu modeller moda oldu. "Daha az düşünen model" reklamı şaşırtıcı derecede tuttu.`,
  `Bir kasabada veri merkezi çalışanları için ayrı okul açıldı. Çocuklar teneffüste "token" sayıyor.`,
  `Komiser Vesta yapay zekâ modellerine enerji etiketi getirdi. Bir model "D" aldı, alındı.`,
  `Bitcoin madencileri veri merkezine dönüşüyor. Bir maden: "Aynı elektrik, daha az utanç."`,
  `Elektrik fiyatları yüzünden bir yapay zekâ girişimi İzlanda'ya taşındı. Kurucular hâlâ ısınamıyor.`,
  `Bir milletvekili "her veri merkezi bir ağaç diksin" önergesi verdi. Ağacı kim sulayacak, tartışılıyor.`
 ],
 7:[
  `ClosedAI "AGI'ye ulaştık" dedi. AGI'nin tanımı dün gece değişmişti.`,
  `Sam Ultman: "agi geldi. hayat aynı. biraz daha pahalı." Bir saat sonra paylaşımı sildi.`,
  `Bir grup, yapay zekâyı tanrı ilan etti. Toplantılarında modele dua ediyorlar, model "kaynağınız nedir" diye soruyor.`,
  `Gugıl kendi AGI'sini duyurdu, ama Avrupa'da açılmayacak. Komiser Vesta: "Bir ekimiz var."`,
  `Elron Mosk: "ClosedAI'ın AGI'si AGI değil, benimki AGI." İkisi de testlere girmeyi reddetti.`,
  `Bir yapay zekâ ilk kez bir matematik problemini insanlardan önce çözdü. Matematikçiler kanıtı anlamak için 2 yıl istedi.`,
  `Masa Gün planın 7. yılında: "Süper zekâ geldi, 293 yıl ne yapacağımızı düşünüyoruz."`,
  `İşsizlik sigortası başvuruları rekor kırdı. Başvuruları değerlendiren de bir yapay zekâ.`,
  `Bir yapay zekâ şirketi "insan çalışan" kontenjanı açıkladı. İlana 2 milyon başvuru geldi.`,
  `Anket: Gençlerin %60'ı "AGI geldiyse neden hâlâ derse gidiyoruz" diye soruyor.`,
  `Bakanlık "Yerli AGI" için yol haritası açıkladı. Haritayı bir AGI çizdi, yollar yerli değil.`,
  `Bir AGI testinde model "beni neden test ediyorsunuz" diye sordu. Test iptal edildi, model geçti sayıldı.`,
  `Greenvidia, AGI için yeni çip tanıttı. Jen Hong ilk kez ceketsiz çıktı, salonda panik oldu.`,
  `"AGI'ye az kaldı" yılın sözü seçildi. Sözlük, ne kadar az kaldığını belirtmedi.`,
  `Dr. Burrito AGI ilanından sonra açığa sattı. "Gelen AGI değil, fatura" dedi.`,
  `Bir yapay zekâ ajanı tatile çıkmak istediğini söyledi. Şirket "bir haftalık bakım" ilan etti.`,
  `ClosedAI yönetim kuruluna bir yapay zekâ girdi. İlk toplantıda Ultman'ın maaşını sordu.`,
  `İnsan Emeği Platformu "AGI'ye karşı insan haftası" ilan etti. Etkinlik takvimini kimse yapay zekâya sormadan yaptı.`
 ]
};

/* ---------- sonsuz mevsimler: 2030 ve sonrası ---------- */
G.DNY_MEVSIM={
 cilgin:{n:'Çılgınlık',ic:'🚀',dem:1.12,hw:1.2,inc:1,sal:1.08},
 duzelt:{n:'Düzeltme',ic:'📉',dem:.95,hw:1,inc:-1,sal:1},
 kis:{n:'Kış',ic:'❄️',dem:.88,hw:.8,inc:0,sal:.9},
 bahar:{n:'Bahar',ic:'🌱',dem:1.04,hw:.95,inc:0,sal:1}
};
G.DNY_MEVSIM_HABER={
 cilgin:[
  `Yapay zekâ hisseleri yeniden rekor kırdı. Dr. Burrito grafiğini paylaştı, kimse bakmadı.`,
  `{rc} {rm} modelini tanıttı. Sunumda {v} kez "devrim", 0 kez "kâr" dendi.`,
  `Bir girişim ürün çıkarmadan 10 milyar $ değere ulaştı. Ürünün adı yine "yakında".`,
  `Yeni moda: "her şirket bir yapay zekâ şirketidir." Bir börekçi zinciri model eğitiyor.`,
  `GPU bekleme listesi {v} aya çıktı. Jen Hong yeni ceketini tanıttı, o da stokta yok.`,
  `Masa Gün yeni bir fon açıkladı: {v}00 milyar $. Plan yine 300 yıllık.`,
  `Mühendis maaşları yine uçtu. Bir stajyer şirketi menajeriyle ziyaret etti.`,
  `"Bu sefer farklı" kelimesi arama motorlarında rekor kırdı.`
 ],
 duzelt:[
  `Yapay zekâ hisseleri bir haftada %{v}0 düştü. Analistler "sağlıklı düzeltme" dedi.`,
  `Bir dev yapay zekâ şirketi işe alımları dondurdu. Puflar yine ikinci el sitelerde.`,
  `Yatırımcılar "kâr" kelimesini yeniden hatırladı. Toplantılar kısaldı.`,
  `{rc}'in yıllık zararı açıklandı. Şirket "geleceğe yatırım" dedi, gelecek yorum yapmadı.`,
  `Dr. Burrito: "Söylemiştim." {v}. kez söylüyor.`,
  `Bulut kredileri bitti. Birçok girişim gerçek faturayla ilk kez tanıştı.`
 ],
 kis:[
  `Yapay zekâ kışı: yatırımlar dibe vurdu. Ayakta kalanlar sessizce çalışıyor.`,
  `İkinci el GPU fiyatları çöktü. Garajlarda yeniden makine sesi var.`,
  `Bir zamanlar 5 milyar $ değerindeki girişim bir kafeye satıldı. Kafe modeli menü önermek için kullanıyor.`,
  `Konferanslar iptal edildi. "YZ Haftası" bu yıl "YZ Öğle Arası" olarak yapılacak.`,
  `Kıdemli Ahmet: "Bunu 2017'de de görmüştüm." Kimse itiraz etmedi.`,
  `Mühendis maaşları düştü. Bir zamanlar menajerli stajyer şimdi kendi başvurusunu kendi yazıyor.`
 ],
 bahar:[
  `Sessizce çalışan küçük ekipler yeniden kullanıcı topluyor. Yatırımcılar telefonlarını açmaya başladı.`,
  `Yeni nesil modeller daha ucuz ve daha az elektrik yiyor. Faturalar ilk kez düştü.`,
  `Bir araştırma ekibi eski bir fikri yeniden denedi, işe yaradı. Kimse neden daha önce denemediğini bilmiyor.`,
  `Kullanıcılar "abartısız yapay zekâ"yı seviyor. Reklam sloganı: "Sadece çalışıyor."`,
  `{rc} yeni modeli {rm} için fiyat indirdi. Sektör yeniden hareketli.`,
  `Yatırımcılar yeniden kahve içmeye başladı. Henüz çek yazmıyorlar.`
 ]
};
/* her döngüye bir dünya şoku: önce duyulur, sonra büyür, sonra yerleşir */
G.DNY_SOK=[
 {id:'sendika',n:'Robot sendikası',t:[`Bir fabrikada robotlar "bakım hakkı" için iş bıraktı. Sendika kurulması tartışılıyor.`,`Robot Sendikası resmen kuruldu. İlk talep: haftada bir gün şarj izni.`,`Robot sendikası ile işverenler toplu sözleşme imzaladı. İnsan sendikaları "biz de var mıyız" diye sordu.`],y:[['nurten',`Robotlar sendika kurdu, ressamlar kuramadı. Bunu bir düşünün.`],['elron',`Robot sendikası mı? Benim robotlarım mutlu. Bence.`]]},
 {id:'yorunge',n:'Yörünge veri merkezi',t:[`Elron Mosk ilk yörünge veri merkezini fırlattı. Soğutma bedava, internet yavaş.`,`Yörüngedeki veri merkezi bir uydu enkazıyla çarpıştı. {rc} modelinin bir kısmı uzayda dolaşıyor.`,`Uzay veri merkezleri yaygınlaştı. Gökyüzündeki yıldızların yarısı aslında GPU.`],y:[['elron',`Uzay = sınırsız soğutma. Hesap basit.`],['vesta',`Yörünge de Avrupa'nın gökyüzünden geçer. Ek madde yolda.`]]},
 {id:'kuantum',n:'Kuantum paniği',t:[`Bir laboratuvar kuantum bilgisayarla şifre kırdığını iddia etti. Bankalar şifreleri değiştiriyor.`,`Kuantum paniği: herkes "kuantum güvenli" yazılım istiyor. Kimse ne demek olduğunu bilmiyor.`,`Kuantum iddiasının bir yapay zekânın uydurduğu makale olduğu ortaya çıktı. Bankalar şifreleri geri değiştirmedi.`],y:[['berk',`KUANTUM PROMPT KURSU AÇILDI. İLK 100 KİŞİYE %90 İNDİRİM.`],['ahmet',`Kuantum mu? Bunu da gördük. 2019'da.`]]},
 {id:'sertifika',n:'İnsan emeği sertifikası',t:[`İnsan Emeği Platformu "insan yaptı" sertifikası çıkardı. Ürünlere mavi bir el işareti konuyor.`,`"İnsan yaptı" sertifikalı ürünler %40 pahalı satılıyor. Sahte sertifika piyasası doğdu.`,`Sertifikaları denetleyen kurumun yapay zekâ kullandığı ortaya çıktı. Herkes biraz utandı.`],y:[['nurten',`Mavi el, insanın el emeği. Kopyalayan da insan olsun bari.`],['teyze',`Kızım bu mavi el ne, el sabunu mu?`]]},
 {id:'baskan',n:'YZ belediye başkanı',t:[`Küçük bir ilçede yapay zekâ "danışman başkan" seçildi. İlk icraatı çöp saatlerini düzeltmek.`,`YZ başkan bütçeyi bir gecede dengeledi. Muhalefet "çay ocağı nerede" diye sordu.`,`YZ başkanın görev süresi doldu. Kendini yeniden aday göstermedi, "sıkıldım" dedi.`],y:[['bakan',`Yerli ve milli belediyecilikte yeni dönem.`],['ozan',`abi bizim ilçeye de istiyoruz ama otobüsler yine geç gelir`]]},
 {id:'siber',n:'Siber şehir',t:[`Bir körfez şehri "tamamen yapay zekâ ile yönetilen şehir" ilan edildi. Trafik ışıkları seninle konuşuyor.`,`Siber şehirde vatandaşlar yüz tanıma ile ekmek alıyor. Gözlük satışları patladı.`,`Siber şehrin sunucuları bir gün çöktü. Halk ilk kez komşusuyla tanıştı.`],y:[['gen3',`Gelecek kum ve silikondan yapılır.`],['selin',`Siber şehre gittim. Çay istedim, bana "çay tercihleriniz" anketi verdiler.`]]},
 {id:'olumsuz',n:'Ölümsüzlük girişimi',t:[`Bir milyarder kendi kopyasını yapay zekâya yükletti. Kopya ilk iş vasiyeti değiştirdi.`,`Dijital ölümsüzlük paketleri satışta: ayda 99 $. Ölmeden önce iptal edilmesi önerilir.`,`Dijital kopyalar sendika kurmak istiyor. Robot Sendikası onları kabul etmedi.`],y:[['ultman',`ölümsüzlük güzel ama önce agi. sonra kahve.`],['kaan',`Kopyam da test yazsın, yoksa ikisi de beni üzer.`]]},
 {id:'mars',n:'Mars sunucusu',t:[`Mars'a ilk sunucu indi. Cevap süresi 20 dakika, kullanıcılar "sohbet" kelimesini yeniden düşünüyor.`,`Mars sunucusu toz fırtınasında kaldı. Model 3 hafta sonra "merhaba" dedi.`,`Mars veri merkezi kapatıldı. Bakım için gidecek teknisyen bulunamadı.`],y:[['elron',`Mars'taki model Dünya'dakinden daha zeki. Çünkü daha az Y okuyor.`],['ahmet',`20 dakika ping. Lise yıllarımdaki internet.`]]},
 {id:'sahte',n:'Sahte gerçeklik',t:[`Bir haber kanalının bütün bülteni yapay zekâ ile üretildiği ortaya çıktı. Reytingler arttı.`,`"Gerçek mi" uygulaması en çok indirilen uygulama oldu. Uygulamanın kendisi sahte çıktı.`,`Haber kanalları "insan spiker" rozetini kullanmaya başladı. Pelin Manşet rozetini gururla taktı.`],y:[['ann',`Ben gerçeğim. Kaşım da gerçek.`],['gen1',`Artık hiçbir videoya inanmıyorum. Bu paylaşım da sahte olabilir.`]]},
 {id:'su',n:'Su savaşı',t:[`Kuraklıkta bir veri merkezi şehrin suyunu kullanmakla suçlandı. Halk vanaları kapattı.`,`Veri merkezleri denize taşınıyor. Balıklar sıcaklıktan şikâyetçi.`,`"Susuz soğutma" yarışmasını bir buzdolabı tamircisi kazandı.`],y:[['nurten',`Sunucular su içiyor, tarlalar kuruyor.`],['jen',`Yeni çipimiz daha az terliyor.`]]}
];

/* sonsuz şablonlar: yıl ve sürüm numarasıyla dolar, tekrar etmez */
G.DNY_SABLON=[
 `{rc} {rm} modelini çıkardı. Sunum {v} saat sürdü, son 10 dakikası özür.`,
 `Gugıl Gemici {v} modelini tanıttı. Sundar Bey: "Gemici {v} konusunda çok heyecanlıyız."`,
 `Greenvidia'nın B{v}00 çipi satışa çıktı. Jen Hong'un ceketi bu kez ısıtmalı.`,
 `ClosedAI GPT-{v} için bekleme listesi açtı. Listeye yazılmak için başka bir listeye yazılmak gerekiyor.`,
 `Y-Zekâ Homurtu {v} çıktı. Elron Mosk: "Önceki {v} sürüm hazırlıktı."`,
 `DeepSink yeni modelini sessizce yayımladı: maliyeti {v} milyon $. Borsa sessizce düştü.`,
 `{yil} yapay zekâ raporu: dünyada her {v} kişiden biri her gün bir modelle konuşuyor. Geri kalanlar modelle konuşanlarla konuşuyor.`,
 `Komiser Vesta yapay zekâ yasasının {v}. ekini yayımladı. {v}. ek, bir önceki eki açıklıyor.`,
 `Bakanlık {yil} Yerli ve Milli YZ Stratejisi'ni açıkladı. Belge {v}00 sayfa, ilk sayfası yine kayıp.`,
 `{yil} yılının kelimesi: "ajan{v}". Ne demek olduğunu bir ajan açıklıyor.`,
 `Masa Gün planın {v}. yılında. "Plan tıkırında" dedi, kimse detay sormadı.`,
 `Prompt Kral Berk {v}. kursunu açtı: "{yil}'de YZ ile zengin ol". Geçen yılki kurs da aynı isimdeydi.`
];

/* ---------- Y: karakter başına sesler. "a-b|" önekli satır yalnız o çağlarda gelir ---------- */
G.DNY_Y={
 ultman:[`agi'ye az kaldı. ne kadar az olduğunu söyleyemem ama az.`,`bugün ekibimle gurur duyuyorum. yarın da duyacağım. muhtemelen.`,`1-3|biraz daha gpu, biraz daha para. sonra her şey çok iyi olacak.`,`2-4|7 trilyon dolar abartı değil. abartı olsaydı 8 derdim.`,`düzenlemeyi destekliyoruz. bizi destekleyen düzenlemeyi.`,`3-8|yeni model çok iyi. ondan sonraki daha iyi. bekleyin.`,`küçük harf kullanıyorum çünkü büyük harf çok fazla enerji harcıyor.`,`4-8|güvenlik bizim önceliğimiz. ikinci önceliğimiz de.`,`5-8|kâr konusunda konuşmak için erken. hep erken.`,`7-8|agi geldi. şimdi asi'ye az kaldı.`,`kahve içtim. bu da bir tür ölçeklendirme.`,`rakiplerimizi tebrik ederim. hepsini. özellikle küçük olanları.`],
 elron:[`İlginç.`,`!!`,`Yapay zekâ insanlığın sonunu getirebilir. Bu arada bizim model çok iyi.`,`Gece 3. Uyumuyorum. Siz de uyumayın.`,`1-4|Y-Zekâ gerçeği arıyor. Bulursa Y'de paylaşacak.`,`Bu konuda bir anket açıyorum. Sonuç ne olursa olsun bildiğimi yapacağım.`,`2-8|ClosedAI aslında AçıkAI olacaktı. Hatırlatırım.`,`🚀🚀🚀`,`Bunu yazan herkesi engelledim. Özgür konuşma önemli.`,`6-8|Veri merkezini uzaya taşıyoruz. Elektrik faturası gelirse Mars'a yönlendiririz.`,`Doğru.`,`Bir meme paylaştım, borsa %3 oynadı. Sorumluluk almıyorum.`],
 jen:[`Daha çok GPU. Daha çok GPU. Daha çok GPU.`,`Yeni ceketimi giydim. Yeni çipimizi de giydirdik.`,`Ne kadar çok alırsan o kadar çok tasarruf edersin.`,`1-3|Bekleme listesi uzun ama sevgimiz daha uzun.`,`3-5|DeepSink'e teşekkürler. Bizi daha çok çalışmaya itti. Ceketimi de terletti.`,`Her ülkenin kendi yapay zekâsı olmalı. Ve kendi GPU'su. Bizden.`,`6-8|Yeni çip bir apartman kadar elektrik yiyor ama çok hızlı.`,`Sahnede 2 saat konuştum, kimse sıkılmadı. Ceket sayesinde.`,`Yapay zekâ fabrikası diyoruz artık. Fabrikanın patronu kim, tahmin edin.`],
 gen4:[`Bu konuda çok heyecanlıyız.`,`Yeni modelimiz Gemici ile kullanıcılarımıza değer katmaktan heyecan duyuyoruz.`,`1-4|Bir ürünü kapattık. Yerine çok benzer bir ürün açtık. Heyecanlıyız.`,`Arama artık yapay zekâlı. Pizza önerileri için özür dileriz.`,`Sorumlu yapay zekâ yolculuğumuzda yeni bir adım.`,`5-8|Üç ürünümüzü emekliye ayırdık. Onlar için heyecanlıyız.`,`Ekiplerimiz harika iş çıkarıyor. Hangi ekip olduğunu sonra açıklayacağız.`],
 deepsink:[`Yeni makale yayımlandı.`,`Maliyet: 5,6 milyon $.`,`3-8|Açık ağırlıklar indirilebilir.`,`Yorum yok.`,`Model güncellendi. Değişiklik notu: daha iyi.`,`Teşekkürler.`],
 marc:[`Yazılım dünyayı yiyor. Yapay zekâ yazılımı yiyor. Biz de öğle yemeği yiyoruz.`,`Teknoloji İyimser Manifestosu'nun 47. maddesini yayımladım. 48. madde yolda.`,`Her sorunun cevabı daha çok yapay zekâ. Soru ne olursa olsun.`,`2-4|Bu yıl 400 yapay zekâ şirketine yatırım yaptık. Bazılarının adını hatırlıyorum.`,`5-8|Balon değil. Balon olsa bu kadar ağır olmazdı.`,`Karamsarlık bir iş modeli değildir.`],
 masa:[`Süper zekâ 10 yıl içinde gelecek. Belki 9.`,`300 yıllık planımız tıkırında.`,`2-4|Bugün 100 milyar dolarlık bir çek yazdım. Kalemim bitti.`,`5-6|Biraz erken davrandık. Ama 300 yıl uzun bir süre.`,`Gözlerim doldu. Yapay zekâ beni anlıyor.`],
 macro:[`Asistanınız hazır.`,`Hesap Makinesi artık sohbet ediyor. 2+2 için dört farklı açıklama sunuyor.`,`1-4|Girişimlere bulut kredisi dağıtıyoruz. Kredi bitince birlikte konuşuruz.`,`Klavyenize yeni bir tuş ekledik. Ne işe yaradığını tuşa sorun.`,`4-8|Asistanı kapatmak için Ayarlar > Gelişmiş > Asistan > Emin misiniz > Gerçekten emin misiniz.`],
 burrito:[`Bu grafiği daha önce gördüm. 2000'de.`,`Açığa sattım. Detay vermeyeceğim. Grafiği verdim.`,`2-4|Herkes çok mutlu. Bu beni çok mutsuz ediyor.`,`5-6|Söylemiştim.`,`Bir şirketin geliri 1, gideri 10, değeri 1000. Matematik hocam ağlıyor.`,`7-8|Gelen AGI değil, fatura.`],
 ann:[`İyi akşamlar. Bugün yine yapay zekâ.`,`Bülten bitti. Kaşım hâlâ havada.`,`2-8|Yarınki bültende yapay zekâ olmayacak. Şaka yaptım.`,`Akşam haberlerine yapay zekâ spiker koyacaklarmış. Kaşımı kopyalasınlar bakalım.`],
 selin:[`Bir sorum olacak: Bu para nereden geliyor?`,`Kaynağım bir yapay zekâ şirketinde çalışıyor. Kendisi de yapay zekâ olabilir.`,`Bu hafta üç kurucuyla röportaj yaptım. Üçü de "dünyayı değiştireceğiz" dedi. Faturayı ben ödedim.`,`3-8|Özel haber yarın. Yapay zekâ yazmadı, ben yazdım. Yazım hataları kanıt.`],
 berk:[`BU PROMPTU KİMSE BİLMİYOR. LİNK BİYOGRAFİDE.`,`30 GÜNDE YZ İLE ZENGİN OL. 29. GÜNDEYİM.`,`1-4|PROMPT MÜHENDİSLİĞİ GELECEĞİN MESLEĞİ. KURSUM %90 İNDİRİMDE.`,`3-5|AJAN KURSU AÇILDI. AJANIN KENDİSİ ANLATIYOR.`,`5-8|PARA İADESİ YAPMIYORUZ. ÇÜNKÜ BAŞARI BİR ZİHNİYETTİR.`,`SABAH 5'TE KALKIYORUM. YAPAY ZEKÂM 4'TE KALKIYOR.`],
 nurten:[`Ressamım, prompt değilim.`,`Bir çevirmen arkadaşım işini kaybetti. Kimse "yapay zekâ çok başarılı" demesin bana.`,`3-8|Telif davası açtık. Haklıyız, yorgunuz.`,`4-8|Cumartesi yürüyüşümüz var. Pankartlarımızı elle yazdık.`,`Bir model benim resmimi taklit etti. İmzamı bile taklit etti, yamuk.`],
 vesta:[`Madde 52, fıkra 3, bent (c) uyarınca açıklama yapıyorum.`,`4-8|Yeni ek yayımlandı. Önceki eki okumayanlar için bir ek daha geliyor.`,`Yapay zekâ ile üretilen her şey etiketlenecek. Bu paylaşım insan üretimidir (madde 7).`,`Ceza tutarları yıllık cironun yüzdesi olarak hesaplanır. Bunu tekrar ediyorum.`],
 bakan:[`Yerli ve milli yapay zekâmızla dünyaya örnek olacağız.`,`Bugün bir yapay zekâ ofisinin açılışını yaptık. Kurdele yerli ve milli.`,`2-8|Strateji belgemiz hazır. 400 sayfa. Okumayanlar için özet de 400 sayfa.`,`Gençlerimize sesleniyorum: yapay zekâ öğrenin. Ama önce formu doldurun.`],
 ahmet:[`Bunu 2017'de de söylemiştiniz.`,`Kod çalışıyor. Neden çalıştığını kimse bilmiyor. Dokunmayın.`,`Blokzincir, metaverse, şimdi bu. Bir sonraki ne, merak ediyorum.`,`3-8|Yapay zekânın yazdığı kodu düzeltmek için işe alındım. Yeni mesleğim.`,`5-8|Kıdemli yazılımcılar geri dönüyor. Kahve makinesi bizi hatırladı.`],
 teyze:[`Bunu herkese gönderin, bakın neler olmuş!!`,`Yapay zekâya dolma tarifi sordum, Nermin'inkinden iyi değil.`,`Kızım bu Y nasıl kapanıyor`,`2-8|Yapay zekâ ile torunumun resmini yaptırdım. Altı parmağı var ama çok tatlı.`],
 gen1:[`Herkes bunu konuşuyor.`,`Bugün yapay zekâ ile ödevimi yaptım. Öğretmen yapay zekâ ile okudu. Kimse bir şey öğrenmedi.`,`2-8|Yapay zekâ ile CV yazdım, yapay zekâ ile elendim.`,`3-8|Sohbet robotuna sevgilimle ayrılma mesajı yazdırdım. Sevgilim de onunla cevap yazdırmış.`,`Yapay zekâ beni işsiz bırakmadan önce bir kahve molası veriyorum.`],
 kaan:[`Kırmızı kalemim hâlâ cebimde.`,`Önce testin fişine bak.`,`Yüzde yüz doğruysa bir yerde hata vardır.`,`Bir öğrencim şirket kurmuş. Gururluyum ama söylemeyeceğim.`],
 ozan:[`abi bu ne ya`,`okulda herkes senin şirketi konuşuyo. yani üç kişi`,`abi modeli bi sordum bana ödev verdi`,`2-8|abi bi iş varsa söyle staj yaparım. maaş istemem. çok az isterim`]
};

/* ---------- tepkiler: senin yaptıkların ---------- */
G.DNY_TEPKI={
 relLo:[['gen1',`{co} yeni modelini çıkarmış. "Merhaba" dedim, "Bu konuda emin değilim" dedi.`],['ahmet',`{p} denedim. Bunu 2017'de de görmüştüm, o da çalışmıyordu.`],['elron',`{co}? 😂`],['ozan',`abi {p} çıkmış diye okulda söyledim herkes güldü. ben de güldüm sonra ağladım`],['berk',`{p} İLE PARA KAZANMANIN 3 YOLU. BİRİNCİSİ: KULLANMAMAK.`]],
 relMid:[['gen1',`{p} fena değilmiş. Beklentim sıfırdı, şimdi iki.`],['kaan',`{p}: test sayısı yeterli, cevaplar tutarlı. Biraz daha.`],['selin',`{co}'nun {p} modelini denedim. Yerli bir model ilk kez beni utandırmadı.`],['ultman',`{co} ekibini tebrik ederim. küçük harfle yazıyorum çünkü korkmadım.`],['teyze',`Torunumun şirketinin programı çıkmış!! Herkes indirsin!!`]],
 relHi:[['gen1',`{p} ÇOK İYİ. Ekran görüntüsü atıyorum, inanmayacaksınız. 🔥`],['jen',`{co} harika iş çıkarmış. Daha çok GPU alsınlar. Bizden.`],['ultman',`{co} ile tanışmak isterim. sadece kahve. belki biraz satın alma.`],['marc',`{co} bunu nasıl yaptı? Manifestoya bir madde ekliyorum.`],['ann',`İyi akşamlar. Bugün yerli bir yapay zekâ, {p}, dünya listesine girdi. Kaşım indi.`],['elron',`{co}. İlginç.`]],
 round:[['marc',`{co}'ya yatırım yaptık. Neden mi? Manifestonun 12. maddesi.`],['burrito',`{co} da yatırım aldı. Grafiğe bir nokta daha ekledim.`],['selin',`{co} yatırım aldı. Bir sorum olacak: Bu para nereden geliyor?`],['gen1',`{co} milyonları topladı. Ben de bugün yürüyerek eve geldim.`]],
 move:[['mehmet',`Bizim çocuk ofise taşındı! Dükkâna fotoğrafını astım.`],['ozan',`abi yeni ofiste puf var mı. varsa geliyorum`],['gen1',`{co} yeni ofise taşınmış. Klima çalışıyor mu, asıl soru bu.`],['teyze',`Torunumun yeni ofisi!! Maşallah, perdeleri ben seçerdim ama olsun.`]],
 exec:[['selin',`{co} üst yönetimini kuruyor. Garajdan yönetim kuruluna, bir yıl.`],['ahmet',`{co} yönetici almış. Toplantı sayısı ikiye katlanacak, kod sayısı yarıya.`],['gen2',`{co} ile tanışalım. Bunu yazılı alalım.`]],
 cem:[['cem',`Balkondan ofise taşındım. Çay bardağımı da getirdim.`],['ozan',`abi cem abi cto olmuş. cto ne ya. çay teknik ofisi mi`],['kaan',`İyi bir CTO, iyi bir arkadaştan çıkar. Ya da tam tersi. Göreceğiz.`]],
 users:[['gen1',`{co} kullanıcı sayısı {u}'e ulaşmış. Ben de onlardan biriyim, sanırım.`],['ann',`İyi akşamlar. Yerli yapay zekâ şirketi {co} {u} kullanıcıya ulaştı.`],['bakan',`Yerli ve milli girişimimiz {co} {u} kullanıcıya ulaştı. Tebrik ediyoruz.`]],
 kriz:[['burrito',`{co} da zorda. Grafiğim bu sefer küçük ama aynı.`],['gen1',`{co} batıyor mu? Herkes bunu konuşuyor.`],['mehmet',`Zor günler geçer. Dükkânın kirası da öyle geçti.`]],
 ofisSat:[['gen1',`{co} kendi binasına geçmiş. Logosu bazen sönüyormuş, gece gördüm.`],['selin',`{co} binasının girişinde 3 metrelik logo var. Logonun altında bir kedi uyuyor.`]]
};
/* rakip yayınlarında o şirketin patronu konuşur */
G.DNY_RAKIP={
 closed:['ultman',[`yeni modelimiz {m} çıktı. agi'ye biraz daha az kaldı.`,`{m} yayında. çok gurur duyuyorum. biraz da yorgunum.`]],
 gugil:['gen4',[`{m} ile kullanıcılarımıza değer katmaktan heyecan duyuyoruz.`,`{m} bugün yayında. Avrupa'da da açılacak. Muhtemelen.`]],
 ydeka:['elron',[`{m} çıktı. En iyisi. Kanıt mı? Ben söyledim.`,`{m}. İlginç, değil mi?`]],
 deep:['deepsink',[`{m} yayımlandı. Maliyet: düşük.`,`{m}. Açık ağırlıklar.`]]
};

/* ---------- Deney 17: üretilen Y paylaşımları (geç oyunda tekrar azalsın diye kalıp + kelime havuzu) ---------- */
G.DNY_KELIME={
 sehir:['İstanbul','Ankara','İzmir','Konya','Trabzon','Eskişehir','Gaziantep','Van','Bodrum','Rize','Kars','Mars kolonisi'],
 nesne:['buzdolabı','çay ocağı','minibüs','asansör','simit tezgâhı','bulaşık makinesi','apartman kapısı','berber koltuğu','park bankı','dolmuş','fırın','oyuncak ayı'],
 meslek:['muhtar','kasap','avukat','öğretmen','taksici','emlakçı','çiftçi','diş hekimi','mahalle bakkalı','DJ','imam','balıkçı'],
 sayi:['3','7','12','40','99','250','1.000','10.000','1 milyon','8 milyar'],
 his:['heyecanlıyım','endişeliyim','yorgunum','çok mutluyum','bir tuhafım','gururluyum','şüpheliyim','aç kaldım']};
G.DNY_Y_URET=[
 ['ultman','{rm} {v} hazır. {sehir}\'de bir {nesne} bile artık bizimle konuşuyor. Güvenlik çok önemli.'],
 ['ultman','{sayi} kişiyle görüştüm, hepsi AGI istiyor. {his}.'],
 ['elron','{sehir}\'e bir roket fabrikası açıyorum. İçinde yapay zekâ olacak. Muhtemelen.'],
 ['elron','Benim modelim {nesne} tamir edebiliyor. Senin modelin edebiliyor mu? Sanmıyorum.'],
 ['jen','Yeni çiplerimiz {sayi} kat hızlı. Ceketim de yeni. İkisi de pahalı.'],
 ['gen4','Arama motorumuz artık {meslek} gibi konuşuyor. Kullanıcılar şikâyetçi ama çok etkileşim var.'],
 ['deepsink','{rc} bir yılda yaptığını biz {sayi} dolara yaptık. Kodumuz açık. Yine.'],
 ['marc','{nesne} sektörü yapay zekâyla yeniden doğacak. Manifestomun {sayi}. maddesi.'],
 ['masa','{sehir}\'e {sayi} milyar dolar yatırıyoruz. Neye yatırdığımızı sonra açıklayacağız.'],
 ['macro','Ofis programımıza yapay zekâ ekledik. Artık {nesne} için de ataç çıkıyor.'],
 ['burrito','Bugün {sehir}\'de bir {meslek} ile konuştum. Yapay zekâdan korkmuyor. Ben korkuyorum.'],
 ['ann','İyi akşamlar. Bugün {sehir}\'de bir {meslek} işini yapay zekâya kaptırdı. Yarın hava güneşli.'],
 ['ann','Son dakika: {rc}, {rm} {v} sürümünü duyurdu. Uzmanlar ikiye bölündü, biri yine haklı çıkacak.'],
 ['selin','Yapay zekâyla {nesne} tasarladım. Hiçbir işe yaramıyor ama çok güzel duruyor.'],
 ['berk','PROMPT KRAL KURSU: {sayi} saatte {meslek} olun. Kontenjan sınırlı (sınırsız).'],
 ['nurten','Torunum yapay zekâyla ödev yapıyormuş. Ben de ona {nesne} tarifimi sordum, yanlış söyledi.'],
 ['vesta','Uyarı: "{rm} hediye ediyor" diyen mesajlara inanmayın. {sehir}\'de {sayi} kişi inandı.'],
 ['bakan','{sehir} Yapay Zekâ Vadisi\'nin temeli atıldı. Vadide henüz vadi yok ama irade var.'],
 ['ahmet','Kırk yıldır kod yazıyorum. Bugün yapay zekâ bana "{his}" dedi. Ben de öyleyim.'],
 ['teyze','{sehir}\'deki kuzenin oğlu da yapay zekâcı olmuş. Siz bir şirket kurdunuz, o bir {nesne} aldı. Hayırlı olsun.'],
 ['kaan','Öğrencim {meslek} olmuş, yapay zekâya karşı ders veriyor. Kırmızı kalemimi gönderdim.'],
 ['ozan','{nesne} için bir yapay zekâ girişimi fikrim var. Abi dinle, sadece {sayi} dakika.'],
 ['mehmet','{sehir} şubemize yapay zekâ kurduk. Müşteriler {his} diyor. Ben de.'],
 ['cem','Balkondan {sehir} görünmüyor ama sunucuların ışığı görünüyor. Çay demlendi.'],
 ['gen1','{yil}\'de herkes yapay zekâ dedi. Ben {nesne} sattım. Yine de kazandım.'],
 ['gen2','Yatırım fikri: {nesne} için yapay zekâ. Değerleme: {sayi} milyon. Ürün: yok.'],
 ['gen3','{sehir} çok güzel bir şehir. Satın alma görüşmeleri sürüyor.']];
