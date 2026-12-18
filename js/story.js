/* AGI'ye Az Kaldı v0.9 — hikâye: mentor, ilk rezalet, teşvik, uzun yaya yayılmış olaylar */
'use strict';
TOONS.memur={sk:2,hd:'square',hr:'side',hc:'#2b211b',hs:'#9a948f',bd:'stubble',gl:'square',of:'suit',oc:'#5b5f6b',tc:'#8a1c2b',ex:'calm'};
NPC.memur={n:'Teşvik memuru',r:'Yerli YZ Hamlesi masası, 3. kat'};
PORT_BG.kaan=PORT_BG.kaan||'#dfe8ff';PORT_BG.memur='#e9e2d6';
VOICE.kaan=[300,'triangle'];VOICE.memur=[230,'square'];VOICE.ann=VOICE.ann||[600,'triangle'];
SCN_WHO.kaan='garage';SCN_WHO.memur='doc';

const co=s=>s.co.name;
const EV={
 intro:{t:'Her şey bir garajda başlar',scene:'garage',lines:s=>[
  ['nar',`Pazartesi sabahı istifa ettin. Babanın garajında, eski oyuncu bilgisayarının başındasın. Kasada ${money(s.cash)} var.`],
  ['sen','Bir yapay zekâ şirketi kuracağım. Adı '+co(s)+'. Ultman\'ı geçeceğiz.'],
  ['kaan','Ben Kaan. Otuz yıl üniversitede yapay zekâ anlattım, şimdi emekliyim ve canım sıkılıyor. Sana yardım edeceğim.'],
  ['kaan','Önce şunu bil: yapay zekâ modeli, çok büyük bir metin yığınını okuyup bir sonraki kelimeyi tahmin etmeyi öğrenen bir programdır. Buna "eğitim" diyoruz.'],
  ['kaan','Eğitim için hesaplama gücü lazım. Senin elinde tek bir oyuncu ekran kartı var. Bununla ancak minik bir model çıkar. Ama başlamak lazım.'],
  ...(G.HFT?[['kaan','Bir de şunu bil: haftada 40 saatin var. Her iş saatle ölçülür; veri seti hazırlamak 80 saat, yani iki hafta. Aynı anda tek işe bakabilirsin. Saatini en üstte görürsün.']]:[]),
  ['kaan','Ben her adımda parmağımla göstereceğim. Hadi, ilk modelini eğitelim.']],
  ch:[{t:'Başlayalım',fx:s=>{s.unl.para=1;return ''}}]},
 tutShare:{t:'Sunucu payı nedir?',tut:1,lines:s=>[
  ['kaan','Veri hazır, eğitim başladı. Şimdi önemli bir şey öğreneceksin: sunucu payı.'],
  ['kaan','Bilgisayarının gücü iki işe yarar. Biri modeli eğitmek. Öbürü, model yayınlanınca kullanıcılara cevap vermek.'],
  ['kaan',`Eğitim sürerken gücün bir kısmını eğitime, kalanını kullanıcılara ayırırsın. Şu an ${pct(s.share)} eğitimde. Henüz kullanıcın yok, o yüzden sorun yok.`],
  ['kaan','Kullanıcın çoğalınca eğitimi kısıp kullanıcıya pay ayırman gerekecek. Yoksa site yavaşlar, insanlar gider. Bunu sonra Sunucu sekmesinden ayarlarsın.']],
  ch:[{t:'Anladım',fx:s=>''}]},
 flop:{t:'İnternet acımadı',scene:'tv',who:'gen1',lines:s=>[
  ['ann',`Son dakika: yerli girişim ${co(s)} ilk yapay zekâ modelini tanıttı. Sosyal medya pek nazik değil.`],
  ['gen1',`"${co(s)} modeline Türkiye'nin başkentini sordum, 'emin değilim, siz ne düşünüyorsunuz' dedi." 40 bin beğeni.`],
  ['elron',`${co(s)}? Hesap makinem bundan zeki. Hesap makinem de benim.`],
  ['sen','...'],
  ['kaan','Normal. Herkesin ilk modeli böyledir. Tek ekran kartıyla ClosedAI\'yi geçemezsin, kimse geçemez.'],
  ['kaan','İki yol var. Bir: daha çok donanım bul, daha büyük model eğit. İki: genel sohbette yarışma. Belli bir kesime iyi bir ürün yap. Avukatlar, yazılımcılar, öğrenciler.'],
  ['kaan','Bu arada modelin boşta durmuyor: API olarak satışta. Başka şirketler kullandıkça az da olsa para getirir. Model iyileştikçe API de iyileşir.'],
  ['kaan','Bir de devletin "Yerli YZ Hamlesi" diye bir teşviki var. Evrak çok ama para da var. Ona da bakalım.']],
  ch:[{t:'Pes etmek yok',d:'Moral +5',fx:s=>{s.morale=clamp(s.morale+5,0,100);return ''}}]},
 tesvik:{t:'Yerli YZ Hamlesi',scene:'doc',who:'memur',lines:s=>[
  ['nar','Bir devlet binası, 3. kat. Sırada 40 kişi var. 39\'u "yapay zekâ" kelimesini bugün öğrenmiş.'],
  ['memur','Yerli ve milli yapay zekâ teşviki için mi geldiniz? Formun 14 sayfası var. Islak imza, iki fotoğraf, bir de ikametgâh.'],
  ['sen','Yapay zekâ şirketi için ikametgâh mı?'],
  ['memur','Model nerede oturuyor, onu soruyoruz. Şaka şaka. Ama form öyle.'],
  ['memur',`Onaylanırsa ${money(YZH)} destek. Şartı var: 6 ay içinde en az bir kişiyi işe alacaksınız. Almazsanız yarısını geri ödersiniz.`]],
  txt:'Başvuracak mısın? Evrak işleri 3 hafta sürer, o sürede sen biraz yavaşlarsın.',
  ch:[{t:'Başvur',d:s=>`6 hafta sonra ${money(YZH)}. Şart: 6 ayda 1 kişi işe al.`,fx:s=>{s.grants.yzh={wait:6};if(!s.gig)s.gig={id:'evrak',left:3,staff:false};return 'Formu doldurdun. Memur dosyayı yığının en üstüne koydu. Sonra yığını çevirdi.'}},
      {t:'Uğraşamam',d:'Para yok, evrak da yok.',fx:s=>'Kapıdan çıkarken sıradaki adam "bana da ChatGPT yazsın formu" diyordu.'}]},
 hala:{t:'Hala geldi',scene:'garage',who:'hala',cond:s=>s.cash<2500&&!s.hala&&s.w>=6,lines:s=>[
  ['hala','Garajda ne yapıyorsun sen? Annen her şeyi anlattı. Şu yapay zekâ işi.'],
  ['hala',`Al bakalım, bir tencere dolma. Bir de bu zarf. ${money(halaAmt(s))}. Bana her ay yazacaksın.`],
  ['sen','Hala, bu çok...'],
  ['hala','Bir de şu yapay zekân bana dolma tarifi versin. Kendiminkinden iyi olursa hayır.']],
  ch:[{t:'Teşekkür et ve al',d:s=>'+'+money(halaAmt(s)),fx:s=>{s.hala=1;s.cash+=halaAmt(s);return 'Zarfı aldın. Dolma yarım saatte bitti.'}},
      {t:'Gururun izin vermiyor',d:'Moral -5',fx:s=>{s.hala=1;s.morale=clamp(s.morale-5,0,100);return 'Hala dolmaları bıraktı, zarfı geri götürdü. "Bilirsin nerede oturduğumu" dedi.'}}]},
 ilkIs:{t:'İlk çalışan',cond:s=>s.staff.length>=1,tut:1,lines:s=>{const p=s.staff[0];return [
  ['nar',`${p.n} bugün işe başladı. Garajda ikinci bir masa kuruldu. Masa, eski bir kapı ve iki kasadan oluşuyor.`],
  ['kaan',`Tebrikler. Artık bir şirketsin. ${p.n} her ay ${money(p.sal)} maaş alacak. Bunu unutma.`],
  ['kaan','Mühendisler ürünü sağlam yapar, tasarımcılar kolay yapar, araştırmacılar modeli akıllandırır, pazarlamacılar seni tanıtır. Kimi alacağın neyi yapacağına bağlı.']]},
  ch:[{t:'Hoş geldin!',fx:s=>{s.morale=clamp(s.morale+5,0,100);return ''}}]},
 yatirim:{t:'Bir yatırımcı arıyor',cond:s=>{const r=nextRound(s);return r&&r.id==='melek'&&pitchOk(s,r)},lines:s=>[
  ['gen2',`Merhaba, ben bir melek yatırımcıyım. Yani zengin bir dayıyım. ${co(s)} ürününü denedim, fena değil.`],
  ['kaan','Para sekmesinden sunum yapabilirsin. Şirketin bir kısmını verirsin, para alırsın. Her tur hisseni biraz küçültür.']],
  ch:[{t:'Tamam',fx:s=>{s.unl.para=1;return ''}}]},
 ultman:{t:'Sam Ultman kahve ısmarlıyor',major:1,cond:s=>s.w>=40&&bestScore(s)>=6.5,scene:'stage',lines:s=>[
  ['ultman',`selam. ${co(s).toLowerCase()} ürününü kullandım. küçük harfle yazıyorum ama büyük düşünüyorum.`],
  ['ultman','sizi satın almayacağım. henüz. sadece kahve. bir de AGI\'nin insanlığı nasıl değiştireceğini konuşalım.'],
  ['sen','AGI ne zaman gelecek sence?'],
  ['ultman','iki hafta. her zaman iki hafta.']],
  txt:'Ultman kahvenin parasını senin ödemeni bekliyor gibi.',
  ch:[{t:'Kahveyi sen öde, fotoğraf çek',d:'Bilinirlik +4, 30 $',fx:s=>{s.cash-=30;s.aware=clamp(s.aware+4,0,100);return 'Fotoğraf Y\'de yayıldı: "Ultman ile yerli girişim buluştu." Ultman fotoğrafta gözlerini kapatmış.'}},
      {t:'"Biz sizi geçeceğiz" de',d:'Moral +8, Ultman seni not etti',fx:s=>{s.morale=clamp(s.morale+8,0,100);s.flags.ultRival=1;return 'Ultman gülümsedi. Telefonuna bir şey yazdı. Muhtemelen "rakip" değil, "kahve: 1".'}}]},
 jen:{t:'Jen Hong ve deri ceket',major:1,cond:s=>gpuCount(s)>=4||s.w>=70,scene:'stage',lines:s=>[
  ['jen','Siz o Türk girişimisiniz! GPU aldınız, gördüm. Her GPU\'yu tek tek görürüm. Hepsi benim çocuğum.'],
  ['jen','Bu ceketi beğendiniz mi? Yeni. Çip gibi: her yıl yenisi çıkar ve eskisini utandırır.'],
  ['sen','Teslimatlar biraz geç geliyor ama...'],
  ['jen','Herkes için geç geliyor. Ama ceketimi öven için biraz daha erken gelebilir. Şaka. Belki.']],
  ch:[{t:'Ceketini öv',d:'Teslimatlar %30 hızlanır',fx:s=>{s.dlvMul=.7;return 'Jen ceketi bir tur daha döndü. "Görüyor musunuz, gerçek bir müşteri." Teslimatların hızlandı.'}},
      {t:'İndirim iste',d:'GPU fiyatları %10 iner, teslimat yavaşlar',fx:s=>{s.gpuDisc*=.9;s.dlvMul=1.25;return 'Jen indirimi kabul etti ama ceketini çıkarmadı. Teslimat listende üç sıra aşağı indin.'}}]},
 elron:{t:'Elron Mosk seni fark etti',major:1,cond:s=>s.aware>=12,scene:'stage',lines:s=>[
  ['elron',`Gece 3. ${co(s)} diye bir şirket görüyorum. Modelleri "uyanık". Benim modelim daha uyanık. Ben de uyanığım. Gece 3.`],
  ['gen1','Elron\'un paylaşımı 2 saatte 5 milyon görüntülenme aldı. Herkes senden bahsediyor.'],
  ['kaan','Bu bir fırsat da olabilir, tuzak da. Cevap verirsen tanınırsın ama kavga uzar.']],
  ch:[{t:'Esprili bir cevap ver',d:'Bilinirlik +6, YZ karşıtları artar',fx:s=>{s.aware=clamp(s.aware+6,0,100);s.impact=clamp(s.impact+3,0,100);return '"Gece 3\'te uyanık olan model değil, sensin Elron." 900 bin beğeni. Elron seni engelledi.'}},
      {t:'Görmezden gel',d:'Bir şey olmaz',fx:s=>'Elron iki gün sonra başka bir şirkete kızdı. İnternetin hafızası balık kadar.'}]},
 dava:{t:'Yazarlar dava açtı',major:1,cond:s=>s.flags.forum&&users(s)>=20000,scene:'doc',who:'gen2',lines:s=>[
  ['gen2',`Müvekkillerim, ${co(s)} modelinin forum yazılarıyla izinsiz eğitildiğini iddia ediyor. Bir yazar modelinize kendi cümlesini sordu, model aynen söyledi.`],
  ['sen','Ama o cümle... gerçekten iyi bir cümle.'],
  ['gen2','İltifat telif ödemez.']],
  ch:[{t:'Uzlaş',d:`Yüklü bir ödeme`,fx:s=>{const c=Math.max(15000,Math.round(s.lastRev*2));s.cash-=c;return `Uzlaştın: ${money(c)}. Yazarlar ödemeyi kendi aralarında paylaştı, kişi başı bir tost parası.`}},
      {t:'Mahkemede savaş',d:'%50 şans. Kaybedersen daha pahalı',fx:s=>{if(Math.random()<.5){s.aware=clamp(s.aware+3,0,100);return 'Kazandın! Hâkim "makine okudu, insan da okur" dedi. Hukukçular bunu tartışıyor.'}const c=Math.max(40000,Math.round(s.lastRev*5));s.cash-=c;s.impact=clamp(s.impact+4,0,100);return `Kaybettin: ${money(c)}. Bir de dava haberlere çıktı.`}}]},
 deepsink:{t:'DeepSink şoku',major:1,cond:s=>s.w>=125,scene:'tv',who:'ann',lines:s=>[
  ['ann','Son dakika: Hangzhou\'dan DeepSink, ClosedAI ile neredeyse aynı güçte bir modeli bedavaya çıkardı. Eğitim maliyeti: bir hafta sonu.'],
  ['deepsink','Biz sadece balık tutuyorduk. Bir model çıktı.'],
  ['ann','Greenvidia hisseleri bir günde %17 düştü. Jen Hong ceketini çıkarmadı ama fermuarı açtı.'],
  ['kaan','Pazar değişti. GPU ucuzlayacak ama modelden para kazanmak zorlaşacak. Ürünlerin önemli artık.']],
  ch:[{t:'Anladım',fx:s=>{s.gpuDisc*=.8;return 'GPU fiyatları %20 düştü. API fiyatları da düştü: artık herkes ucuz model bekliyor.'}}]},
 bulut:{t:'Bay Bulut\'tan teklif',major:1,cond:s=>!!s.rounds.a,scene:'board',lines:s=>[
  ['macro','Macrosoft olarak size 2 yıl boyunca bulut kredisi vermek istiyoruz. Her ay 5 paket bulut, bedava.'],
  ['macro','Karşılığında... küçük bir pay. %5. Bir de modelleriniz sadece bizim bulutumuzda çalışacak. Sonsuza kadar. Küçük bir detay.']],
  ch:[{t:'Kabul et',d:'5 bulut paketi bedava, hissen %5 azalır',fx:s=>{s.own*=.95;s.cloud+=5;s.flags.freeCloud=5;s.cash+=5*CLOUD.p*24;return 'İmzaladın. Bay Bulut gülümsedi. Gülümsemesi biraz bulut gibiydi: içi boş.'}},
      {t:'Reddet',d:'Bağımsız kal',fx:s=>'Bay Bulut "kapımız açık" dedi. Kapı otomatik, sen yaklaştıkça kapanıyor.'}]},
 regul:{t:'Yapay Zekâ Kurulu',major:1,cond:s=>users(s)>=1e6,scene:'doc',who:'memur',lines:s=>[
  ['memur','Yeni kurulan Yapay Zekâ Denetim Kurulu\'ndan geliyorum. 1 milyonu geçen her model denetlenecek.'],
  ['memur','Modelinizin "önyargısız, tarafsız ve milli değerlere uygun" olduğunu belgeleyin. Üç gün süreniz var.'],
  ['sen','Üç gün mü?'],
  ['memur','Belgeyi yapay zekânıza yazdırırsanız daha kısa sürer. Ama belgede bunu belirtmeyin.']],
  ch:[{t:'Hukuk bürosu tut',d:'Pahalı ama temiz',fx:s=>{const c=Math.max(60000,Math.round(s.lastRev*.8));s.cash-=c;return `Büro ${money(c)} aldı, 600 sayfa yazdı. Kurul ilk sayfayı okudu, onayladı.`}},
      {t:'Belgeyi kendin hazırla',d:'Bedava, risk var',fx:s=>{if(Math.random()<.55)return 'Kurul belgeni beğendi. Belgeyi modelin yazmıştı. Kimse fark etmedi.';for(const p of s.prods)p.appeal*=.8;return 'Kurul eksik buldu. Bir ay "denetim altında" yazısıyla çalıştın. Kullanıcıların bir kısmı gitti.'}}]},
 protesto:{t:'Kapının önünde protesto',major:1,cond:s=>s.impact>=60&&users(s)>=50000,scene:'tv',who:'gen1',lines:s=>[
  ['ann',`${co(s)} ofisinin önünde yüzlerce kişi toplandı. Pankartlarda "İşimizi geri verin" yazıyor.`],
  ['gen1','Ben çağrı merkezinde çalışıyordum. Şimdi çağrı merkezini sizin modeliniz yönetiyor. Bir de bana anket gönderiyor.'],
  ['kaan','Bu insanların öfkesi gerçek. Ne yapacağın, kim olduğunu gösterir.']],
  ch:[{t:'Yeniden eğitim fonu kur',d:'Para gider, YZ öfkesi azalır',fx:s=>{const c=Math.max(50000,Math.round(s.lastRev*1.5));s.cash-=c;s.impact=clamp(s.impact-12,0,100);s.aware=clamp(s.aware+3,0,100);return `${money(c)} ile kurs fonu kurdun. Protestocuların bir kısmı kursa yazıldı. Kursu senin modelin veriyor. Kimse bunu söylemedi.`}},
      {t:'Güvenlik çağır',d:'Bedava, öfke büyür',fx:s=>{s.impact=clamp(s.impact+8,0,100);s.morale=clamp(s.morale-6,0,100);return 'Güvenlik geldi. Görüntüler akşam haberlerine çıktı. Başlık: "Geleceği kuranlar, bugünü kovdu".'}}]},
 satin:{t:'Satın alma teklifi',major:1,cond:s=>!!s.rounds.b||users(s)>=5e6,scene:'board',who:'gen4',lines:s=>[
  ['gen4',`Gugıl adına konuşuyorum. ${co(s)} şirketini satın almak istiyoruz.`],
  ['gen4',`Teklifimiz ${money(valuation(s)*1.3)}. Senin payın %${Math.round(s.own*100)}. Hesap kolay.`],
  ['kaan','Bu, hayatının parası olabilir. Ama şirket artık senin olmaz. Model de, ekip de.']],
  ch:[{t:'Sat',d:'Oyun biter: Satıldın',fx:s=>{s.flags.salePrice=valuation(s)*1.3;s.ended='satildi';return ''}},
      {t:'Reddet',d:'Yola devam',fx:s=>{s.morale=clamp(s.morale+6,0,100);return 'Reddettin. Ekip alkışladı. Muhasebe ağladı.'}}]},
 ayilma:{t:'Büyük Ayılma',major:1,cond:s=>s.w>=270,scene:'tv',who:'ann',lines:s=>[
  ['ann','Son dakika: yapay zekâ hisseleri bir haftada %40 düştü. Analistler "abartı" kelimesini artık fısıldamıyor.'],
  ['burrito','Ben söylemiştim. Tek grafiğim vardı ve o grafik haklıydı.'],
  ['kaan','Yatırımcılar bir süre kimseye para vermeyecek. Bundan sonra ayakta kalan, kâr eden olur. Giderlerine bak.']],
  ch:[{t:'Kemerleri sık',fx:s=>{s.flags.bubble=1;s.gpuDisc*=.6;for(const p of s.prods)if(p.price==='free')p.appeal*=.85;return 'Yatırım turları kapandı. GPU fiyatları %40 düştü. Ücretsiz ürünlerinin kullanıcısı azaldı.'}}]},
 kasa:{t:'Kasa boş!',lines:s=>[
  ['nar',`Ay sonu geldi ve kasada ${money(s.cash)} var. Maaşları ödeyemezsen ekip gider. Üç ay böyle giderse şirket kapanır.`],
  ['kaan','Panik yok. Ama hemen bir şey yapmalısın.']],
  txt:'Ne yapacaksın?',
  ch:[{t:'Hala\'yı ara',d:'+8 bin $ (bir kez)',req:s=>!s.hala,fx:s=>{s.hala=1;s.cash+=8000;return 'Hala "biliyordum" dedi. Zarfı gönderdi. Yanında dolma yoktu, bu kötüye işaret.'}},
      {t:'Banka kredisi çek',d:s=>`${money(loanCap(s))}, aylık %3 faiz`,req:s=>s.hala&&loanCap(s)>0,fx:s=>{const c=loanCap(s);s.loan+=c;s.cash+=c;return `Banka ${money(c)} verdi. Faiz oranını okurken gözün seğirdi.`}},
      {t:'GPU\'ların yarısını sat',d:'Yarı fiyatına',req:s=>s.hala&&loanCap(s)<=0&&gpuCount(s)>=2,fx:s=>{let v=0;for(const h of HW)if(h.p&&s.hw[h.id]){const n=Math.floor(s.hw[h.id]/2);s.hw[h.id]-=n;v+=n*h.p*.5}s.cash+=v;return `${money(v)} geldi. Alıcı bir kripto madencisiydi.`}},
      {t:'Para sekmesine bak',d:'Yan iş, kredi ve yatırımcılar orada',fx:s=>{TAB='para';return ''}}]}
};
G.EV=EV;

/* hikâye zamanlayıcı: büyük olaylar en az 12 hafta arayla gelir */
function storyCheck(s,R){
 if(s.ended)return;
 const sirada=id=>s.evQ.includes(id)||R.ev.includes(id)||(s.evB||[]).includes(id);
 if(s.seen.flop!=null&&s.seen.tesvik==null&&s.w-s.seen.flop>=2&&!sirada('tesvik')){R.ev.push('tesvik');return}
 for(const id of ['hala','ilkIs','yatirim']){const e=EV[id];if(s.seen[id]==null&&!sirada(id)&&e.cond(s)){R.ev.push(id);return}}
 if(s.w-s.storyW<12)return;
 for(const id in EV){const e=EV[id];if(!e.major||s.seen[id]||sirada(id))continue;
  let ok=false;try{ok=e.cond(s)}catch(x){}
  if(ok){R.ev.push(id);s.storyW=s.w;return}}
}
G.storyCheck=storyCheck;

/* v0.8: şirket yolları (tekrar oynanabilirlik) ve gölge işlerin ortaya çıkması */
const pth=(k,v)=>s=>{s.path[k]=v;return PATHS[v].d};
Object.assign(EV,{
 yol1:{t:'Açık mı, kapalı mı?',scene:'garage',cond:s=>s.models.length>=1&&s.w-s.models[0].w>=6,lines:s=>[
  ['kaan','Bir karar vermen lazım, sonradan değiştiremezsin. Modelinin ağırlıklarını herkese açacak mısın?'],
  ['kaan','Açarsan topluluk seni sever, araştırmacılar yardım eder, ama başkaları modelini bedava kullanır. Kapatırsan API\'den daha çok para kazanırsın, yatırımcılar sever.']],
  txt:'Şirketin yolu ne olsun?',
  ch:[{t:'Açık kaynak',d:PATHS.open.d,fx:pth('a','open')},{t:'Kapalı model',d:PATHS.closed.d,fx:pth('a','closed')}]},
 yol2:{t:'Kime satacağız?',scene:'board',who:'gen2',cond:s=>{const p=s.prods.find(x=>x.type!=='api');return p&&s.w-p.relW>=4},lines:s=>[
  ['gen2','İlk ürünün çıktı. Şimdi soru şu: herkese mi satacaksın, şirketlere mi?'],
  ['kaan','Herkese satarsan kalabalık olursun ama kişi başı az kazanırsın. Şirketlere satarsan az ama sağlam müşterin olur.']],
  txt:'Müşterin kim?',
  ch:[{t:'Herkese',d:PATHS.cons.d,fx:pth('b','cons')},{t:'Şirketlere',d:PATHS.b2b.d,fx:pth('b','b2b')}]},
 yol3:{t:'Güvenlik mi, hız mı?',scene:'board',who:'board',cond:s=>s.seen.yol2!=null&&(users(s)>=10000||s.w>=100),lines:s=>[
  ['nar','Yönetim toplantısı. Masada iki dosya var. Birinin üstünde "güvenlik ekibi", ötekinde "3 ay erken çıkış" yazıyor.'],
  ['kaan','Rakipler hızlanıyor. Ama her hızlı çıkış bir skandal riski demek. Hangisini seçersen şirketin karakteri o olur.']],
  txt:'Önceliğin ne?',
  ch:[{t:'Önce güvenlik',d:PATHS.safe.d,fx:pth('c','safe')},{t:'Önce hız',d:PATHS.fast.d,fx:pth('c','fast')}]},
 ifsaHype:{t:'Paralı hype ortaya çıktı',scene:'tv',who:'gen1',lines:s=>[
  ['ann',`Son dakika: ${co(s)} için "harika" diyen fenomenlerin para aldığı ortaya çıktı. Sözleşmeler sızdı.`],
  ['gen1',`@${s.f.name} övgü satın almışsın, bari iyi bir ürün satın alsaydın.`],
  ['kaan','Bunu sana söylemiştim. Şimdi ne diyeceğin önemli.']],
  ch:[{t:'Özür dile',d:'Bilinirlik %25 düşer, öfke az artar',fx:s=>{s.aware*=.75;s.impact=clamp(s.impact+3,0,100);s.shady.hype=[];addTag(s,'hype');return 'Özür videosu çektin. Videonun altında da bir fenomen "sponsorlu değildir" yazdı.'}},
      {t:'İnkâr et',d:'Bilinirlik %40 düşer, öfke çok artar',fx:s=>{s.aware*=.6;s.impact=clamp(s.impact+8,0,100);s.shady.hype=[];addTag(s,'hype');addTag(s,'hype');const x=pick(YP8.ins);postY(s,x[0],x[1],null);return 'İnkâr ettin. Ertesi gün banka dekontları da sızdı.'}}]},
 ifsaVeri:{t:'Veri skandalı',scene:'doc',who:'memur',lines:s=>{const f=Math.max(25000,Math.round(s.lastRev*8));s.flags.veriFine=f;return [
  ['ann',`Son dakika: ${co(s)} kullanıcıların sohbetlerini reklam şirketlerine sattı. Bir kullanıcı, sevgilisine yazdığı şiiri bir mayonez reklamında gördü.`],
  ['memur',`Kişisel Verileri Koruma Kurulu adına geldim. Ceza: ${money(f)}. Bir yıl veri satışı yasak. Yatırımcılara da bildirdik.`],
  ['kaan','Kullanıcıların bir kısmı gidecek. Bu iş burada bitsin.']]},
  ch:[{t:'Cezayı öde',d:s=>`${money(s.flags.veriFine||25000)}, kullanıcıların %20'si gider`,fx:s=>{const g=hasR(s,'g_align')?.5:1;s.cash-=Math.round((s.flags.veriFine||25000)*g);s.shady.veri=0;s.shady.veriBan=s.w+52;s.flags.pitchBan=s.w+26;for(const p of s.prods){p.users*=.8;for(const k in p.seg)p.seg[k]*=.8}s.impact=clamp(s.impact+5,0,100);addTag(s,'veri');return 'Ceza ödendi. Gizlilik politikana "artık gerçekten" diye bir cümle eklendi.'}}]},
 ifsaBench:{t:'Kopya ortaya çıktı',scene:'tv',who:'gen1',lines:s=>[
  ['ann',`Bir araştırmacı, ${co(s)} modelinin test sorularını ezberlediğini gösterdi. Sorulardaki yazım hatasını bile aynen tekrarlıyor.`],
  ['burrito','Ezber yapan model mi, ezber yapan şirket mi? İkisi de.'],
  ['kaan','Puanın geri alınacak. Bir daha deneme.']],
  ch:[{t:'Kabul et',d:'Puan geri alınır, bilinirlik %25 düşer',fx:s=>{const m=s.models.find(x=>x.bench&&x.v===s.shady.benchM);if(m){m.q=Math.max(3,m.q-5);m.bench=0}const a=s.prods.find(x=>x.type==='api');if(a)a.score=Math.max(1,a.score-1.5);s.aware*=.75;addTag(s,'bench');return 'Modelin puanı düzeltildi. Test sorularını hazırlayanlar sana teşekkür kartı gönderdi, içinde sadece "neden?" yazıyor.'}}]}
});
const _sc=storyCheck;
G.storyCheck=storyCheck=function(s,R){
 if(s.ended)return;
 for(const id of ['yol1','yol2','yol3']){const e=EV[id];if(s.seen[id]==null&&!s.evQ.includes(id)&&!R.ev.includes(id)&&e.cond(s)){R.ev.push(id);return}}
 _sc(s,R);
};

/* v0.9: topluluklar baştan yoktur. Dünya değiştikçe olaylarla ortaya çıkarlar. */
const joinC=(id,extra)=>s=>{s.comm[id]=s.w;s.commW=s.w;const g=id==='nefret'?HATERS:byId(SEGS,id);if(extra)extra(s);return `Yeni topluluk: ${g.ic} ${g.n}`};
Object.assign(EV,{
 k_kod:{t:'Yazılımcılar seni buldu',scene:'tv',who:'gen1',cond:s=>s.seen.flop!=null&&s.w-s.seen.flop>=3,lines:s=>[
  ['gen1',`Bir yazılımcı forumunda yeni başlık: "${co(s)} API'si ucuz. Bozuk ama ucuz."`],
  ['kaan','Yazılımcılar artık seni takip ediyor. Onlar acımasızdır ama bir kez severlerse herkese anlatırlar.']],
  ch:[{t:'Hoş geldiniz',fx:joinC('kod')}]},
 k_genel:{t:'Herkes yapay zekâ konuşuyor',scene:'tv',who:'ann',cond:s=>s.w>=22,lines:s=>[
  ['ann','Son dakika: SohbetGPT beş günde bir milyon kişiye ulaştı. Teyzeler, taksiciler, belediye başkanları... herkes yapay zekâya bir şey soruyor.'],
  ['gen1','"Yapay zekâya kendimi anlattım, bana terapiste gitmemi söyledi." 2 milyon beğeni.'],
  ['kaan','İşte beklediğimiz an. Artık sıradan insanlar da yapay zekâ kullanıyor. Pasta büyüdü.']],
  ch:[{t:'Hadi bakalım',fx:joinC('genel')}]},
 k_mat:{t:'Okullarda ödev krizi',scene:'tv',who:'ann',cond:s=>hasC(s,'genel')&&s.w>=40,lines:s=>[
  ['ann','Öğretmenler isyanda: bir lisede aynı kompozisyon 31 kez teslim edildi. Kompozisyonun konusu "dürüstlük".'],
  ['kaan','Öğrenciler ve matematikçiler artık yapay zekâdan ders çalışıyor. Yeni bir kalabalık.']],
  ch:[{t:'Not aldım',fx:joinC('mat')}]},
 k_hukuk:{t:'Uydurma içtihat skandalı',scene:'tv',who:'gen2',cond:s=>hasC(s,'genel')&&s.w>=56,lines:s=>[
  ['ann','Bir avukat, yapay zekânın uydurduğu altı davayı mahkemeye sundu. Hâkim: "Bu davaların hiçbiri yok. Avukat bey de yakında olmayabilir."'],
  ['gen2','Hukukçular hem korktu hem meraklandı. Doğru çalışan bir asistana para öderiz. Uyduranına dava açarız.']],
  ch:[{t:'Anlaşıldı',fx:joinC('hukuk')}]},
 k_nefret:{t:'İlk işten çıkarma dalgası',scene:'tv',who:'gen1',cond:s=>hasC(s,'genel')&&s.w>=72&&(users(s)>=2000||s.w>=96),lines:s=>[
  ['ann','Büyük bir çağrı merkezi 3.000 kişiyi işten çıkardı. Yerine yapay zekâ geldi. Yapay zekâ ilk gün müşterilere "sizi çok iyi anlıyorum" dedi.'],
  ['gen1','#YZKarşıtları hareketi kuruldu. İlk toplantı bir kafede yapıldı. Kafenin kasası yapay zekâlıydı.'],
  ['kaan','Bu insanlar seni kullanmayacak ama her yaptığına yorum yapacaklar. Sayıları işsizlikle büyür.']],
  txt:'Ne yapacaksın?',
  ch:[{t:'Açıklama yap',d:'5 bin $, öfke yavaş başlar',fx:joinC('nefret',s=>{s.cash-=5000;s.impact=Math.max(2,s.impact*.6)})},
      {t:'Bizi ilgilendirmez',d:'Bedava, öfke hızlı başlar',fx:joinC('nefret',s=>{s.impact=Math.max(8,s.impact+6)})}]}
});
const COMM_EV=['k_kod','k_genel','k_mat','k_hukuk','k_nefret'];
const _sc2=storyCheck;
G.storyCheck=storyCheck=function(s,R){
 if(s.ended)return;
 if(s.w-(s.commW||-99)>=3)for(const id of COMM_EV){const e=EV[id];if(s.seen[id]==null&&!s.evQ.includes(id)&&!R.ev.includes(id)){let ok=false;try{ok=e.cond(s)}catch(x){}if(ok){R.ev.push(id);s.commW=s.w;return}}}
 _sc2(s,R);
};
