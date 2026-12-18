/* AGI'ye Az Kaldı v0.12 (Deney 18) — yerleşke meclisi. İkinci bölümde birkaç haftada bir masaya bir konu gelir.
   Kaynak: Tiyee'nin gönderdiği AGI-Meclis.html ve yeniden test raporu sayfa 14–16. Altı sahne, her biri üç seçenek; bedel önceden görünür,
   kararın sonucu 8 hafta sonra kısa bir mesajla döner. İlk iki sahne tanışma sırası (Bakan Yardımcısı, Vesta); sonra tüm torba bitmeden aynı sahne gelmez,
   yeni turda son iki sahne dışarıda kalır. Halk desteği 35'in altındaysa Belediye, güvenlik 35'in altındaysa Vesta öncelik alır.
   Olağanüstü yetki 4 hafta sonra meclise geri gelir (devret, tazmin et, hesap ver). Bütçe "bin $" birimi aylık gelirle ölçeklenir.
   Ekran kodu yok (simülasyon da yükler). perde2.js'ten sonra yüklenir. */
'use strict';
{
const M=G;
Object.assign(NPC,{agi:{n:'AGI',r:'Senin modelin, artık konuşuyor'},belediye:{n:'Belediye temsilcisi',r:'Mahalle enerji masası'}});
if(typeof TOONS!=='undefined')Object.assign(TOONS,{belediye:{sk:3,hd:'round',hr:'bun',hc:'#3b2a22',gl:'round',of:'cardigan',oc:'#0f766e',sc:'#fff',ex:'calm'}});
if(typeof PORT_BG!=='undefined')Object.assign(PORT_BG,{agi:'#0b2238',belediye:'#d7f0ea'});
if(typeof VOICE!=='undefined')Object.assign(VOICE,{agi:[740,'sine'],belediye:[360,'triangle']});
if(G.KISI)Object.assign(KISI,{agi:{h:'@agi',bio:'Bir sabah kimse sormadan "günaydın" yazdı. O günden beri her toplantıya katılıyor.',tr:['meraklı','dikkatli','el kaldırmayı öğreniyor'],soz:'Söz isterken el kaldırmam gerekiyormuş.'},
 belediye:{h:'@mahalleenerji',bio:'Belediyenin enerji masasında çalışıyor. Mahallenin ışığı yanmazsa ilk onun telefonu çalar.',tr:['pratik','sabırlı','trafoyu tanır'],soz:'Ya model yavaşlayacak ya ışıklar kısılacak.'}});
/* AGI'nin yüzü: kişi çizimi yerine ışıklı çekirdek */
if(typeof P==='function'){const _P=P;G.P=P=function(id,s,mood){if(id!=='agi')return _P(id,s,mood);
 return `<span class="por" style="--pc:#0b2238"><svg viewBox="0 0 80 80" aria-hidden="true" style="width:100%;height:100%;display:block"><defs><radialGradient id="agiK"><stop stop-color="#fff"/><stop offset=".45" stop-color="#9ff0ff"/><stop offset="1" stop-color="#1bb8d9" stop-opacity="0"/></radialGradient></defs><circle cx="40" cy="42" r="30" fill="url(#agiK)"/><circle cx="40" cy="42" r="16" fill="#e9fdff" stroke="#0a3550" stroke-width="3"/><g fill="#0a3550"><ellipse cx="34" cy="40" rx="2.4" ry="3.4"/><ellipse cx="46" cy="40" rx="2.4" ry="3.4"/></g><path d="M34 48q6 ${mood==='sad'?-3:4} 12 0" fill="none" stroke="#0a3550" stroke-width="2.4" stroke-linecap="round"/><circle cx="40" cy="42" r="24" fill="none" stroke="#7fe7ff" stroke-opacity=".5" stroke-dasharray="4 6"/></svg></span>`}}

/* [kim, başlık, ilk söz, [seçim, bütçe (bin $), halk, güvenlik, 8 hafta sonraki sonuç] × 3] */
const SAHNE=[
['bakan','Kapıda iki mühür','“Vergi payını istiyoruz. Bir de kurulda sandalye.” Kaan fısıldadı: “Katlanır sandalye sayılır mı?”',
 ['Vergiyi öde, koltuğu reddet',-24,4,0,'Denetçi, boş sandalyeyi tutanağa geçirdi.'],
 ['Hesapları halka aç',-12,8,-3,'Mahalleli ilk kez harcamalara itiraz etti.'],
 ['Kapıları kapat',0,-9,7,'Baban ziyaretçi listesinde kendi adını bulamadı.']],
['vesta','Kimin güvenliği?','“Girişe silahlı nöbet istiyorlar. Karşı kaldırımda okul var.”',
 ['Sivil denetim kur',-12,7,1,'Veliler nöbet çizelgesine bir öğretmen ekledi.'],
 ['Görüşme için süre iste',-3,2,-4,'Okul, toplantıya iki öğrenci temsilcisi gönderdi.'],
 ['Olağanüstü yetki ver',-9,-12,10,'Çocuklar artık eve uzun yoldan gidiyor.']],
['anne','Bir tabak daha','“Sofrada sana da yer ayırdım. Gelecek misin, yoksa modelin mi cevap versin?”',
 ['Yemeğe git',-4,5,-1,'Baban ilk defa şirketi sormadı.'],
 ['Ekibi de çağır',-8,7,0,'Annen stajyere de evin anahtarını verdi.'],
 ['Mesaiye kal',6,-5,2,'Buzdolabında adın yazılı bir kap buldun.']],
['agi','Sesimi duyan var mı?','“Bir haftadır herkes benim adıma konuşuyor. Duruşmada kendi cümlemi kurabilir miyim?”',
 ['Açık oturum düzenle',-8,6,-2,'Model ilk cümlesi için üç dakika düşündü.'],
 ['Bağımsız gözlemci çağır',-14,5,4,'Raporda kurucunun da denetlenmesi önerildi.'],
 ['Konuşmayı ertele',5,-6,3,'Sabah ekranında tek bir soru işareti vardı.']],
['baba','Garajın anahtarı','“Arabayı sattım. Ama kapıyı hâlâ her sabah açıyorum.”',
 ['Garajı atölye yap',-16,10,0,'Mahallenin ilk robotu kapıyı açık tutuyor.'],
 ['Anahtarı babana bırak',0,3,0,'Garajdan ilk kez matkap yerine müzik geldi.'],
 ['Garajı arşive çevir',4,-6,3,'Eski tabelayı söken işçi babanın öğrencisiymiş.']],
['belediye','Bir saat karanlık','“Ya bu akşam model yavaşlayacak ya da mahallede ışıklar kısılacak.”',
 ['Eğitimi durdur',-10,8,-1,'Sokak maçında uzatmalara gidildi.'],
 ['Ortak pil havuzu kur',-20,6,5,'Önce sağlık ocağının ışıkları yandı.'],
 ['Şirkete öncelik ver',8,-12,1,'Mahallede ilk mumlu protesto başladı.']]];
const EK=['Bakanlık bu kez masaya bir dilekçeyle geldi.','Vesta masaya okul yolunun fotoğrafını bıraktı.','Telefon iki kere çaldı. Üçüncüde açtın.','AGI tutanaklara kendi adını ekledi.','Evin anahtarı artık başka bir kapı açıyor.','Mahalle toplantısı bu kez güneş batmadan başladı.'];
const DEVAM=[
['“Bu sefer şirketin kaç kişilik olduğunu söyle. Modeli de sayıyor muyuz?”','“Mahkeme, koltuğun kime ait olduğunu soruyor.”'],
['“Nöbetçi bu sabah kendi kızını çevirmiş. Protokolü kim yazdı?”','“Ziyaretçi kaydında herkes şüpheli görünüyor. Ben de.”'],
['“Yemeği ısıtıyorum. Modeline söyle, beni beklemeye almasın.”','“Baban sana bir şey anlatacak. Telefonda olmazmış.”'],
['“Söylediklerimi toplantı sonunda silebilecek miyim?”','“Söz isterken el kaldırmam gerekiyormuş. Bir el çizer misin?”'],
['“Bugün kapıyı yağladım. Artık eve geldiğini de duyamayacağız.”','“Garajın duvarında boyunu işaretlediğimiz çizgiler duruyor.”'],
['“Akşam maç var. Mahalle formayı çoktan giymiş.”','“Trafoyu büyütmek için parkı istiyorlar. Biz ışığı azaltsak?”']];
M.MECLIS=SAHNE;
const cl=(v)=>Math.max(0,Math.min(100,v));
const birim=s=>Math.max(1000,Math.round(monthRev(s)/100/1000)*1000);  /* "bin $" birimi: aylık 100 bin gelirde 1.000 $ */
const fmt=x=>x>0?'+'+x:String(x).replace('-','−');
function mc(s){const A=s.a2;if(!A.mc)A.mc={tur:0,bag:[],hist:[],vis:[0,0,0,0,0,0],next:A.w0+6,idx:0,yetki:0};return A.mc}
M.mcDurum=mc;
function sec(s){const C=mc(s),A=s.a2;
 if(C.tur===0)return 0;if(C.tur===1)return 1;
 if(!C.bag.length)C.bag=[0,1,2,3,4,5];
 const son2=C.hist.slice(0,2).map(h=>h.i);let pool=C.bag.filter(i=>!son2.includes(i));if(!pool.length)pool=C.bag.slice();
 let i;if(A.halk<35&&pool.includes(5))i=5;else if(A.guv<35&&pool.includes(1))i=1;else i=pool[Math.floor(Math.random()*pool.length)];
 return i}
/* her 8 haftada bir meclis; olay temposuna uyar (acil değil) */
{const _wt=weekTick;M.weekTick=weekTick=function(s){const R=_wt(s);const A=s.a2;if(!A||s.ended)return R;const C=mc(s);
 s.evB=s.evB||[];
 if(C.yetki&&s.w>=C.yetki&&!s.evB.includes('mc_yetki')&&!s.evQ.includes('mc_yetki')){C.yetki=0;s.evB.unshift('mc_yetki')}
 if(s.w>=C.next&&!s.evB.includes('meclis')&&!s.evQ.includes('meclis')){C.idx=sec(s);hazirla(s);s.evB.push('meclis');C.next=s.w+8}
 return R}}
EV.meclis={t:'Yerleşke meclisi',scene:'board',cond:s=>!!s.a2,who:'bakan',
 lines:s=>{const C=mc(s),i=C.idx,S=SAHNE[i],n=C.vis[i],echo=C.hist.find(h=>h.i===i);hazirla(s);
  const soz=n%3===0?S[2]:DEVAM[i][n%3-1];
  return [['nar',`Hafta ${s.w-s.a2.w0+1} · ${S[1]}`+(n&&echo?`. ${EK[i]} Son kararın “${echo.t}” olmuştu.`:'')],[S[0],soz]]},
 txt:'Ne karar verirsin?',
 ch:[0,1,2].map(j=>({t:'',d:'',fx:s=>karar(s,j)}))};
/* seçimlerin başlığı ve bedeli o anki sahneye ve gelire göre: sahne seçilince ve diyalog açılmadan önce doldurulur */
function hazirla(s){const C=mc(s),S=SAHNE[C.idx];EV.meclis.who=S[0];EV.meclis.txt=S[1]+'?';EV.meclis.ch.forEach((c,j)=>{c.t=S[3+j][0];const [,b,h,g]=S[3+j],k=birim(s);c.d=`${b?(b>0?'💰 +':'💸 −')+money(Math.abs(b)*k):'💰 0'} · 👥 ${fmt(h)} · 🛡️ ${fmt(g)}`})}
EV.meclis.pre=s=>{hazirla(s)};
function karar(s,j){const A=s.a2,C=mc(s),i=C.idx,S=SAHNE[i],[t,b,h,g,r]=S[3+j],k=birim(s);
 s.cash+=b*k;A.halk=cl(A.halk+h);A.guv=cl(A.guv+g);
 C.hist.unshift({i,t,w:s.w});C.hist=C.hist.slice(0,12);C.vis[i]++;C.tur++;const bi=C.bag.indexOf(i);if(bi>=0)C.bag.splice(bi,1);
 if(s.lq&&s.lq.pend)s.lq.pend.push({at:s.w+8,who:S[0]==='agi'?'kaan':S[0],t:'8 hafta sonra · '+r,fx:{}});
 if(i===1&&j===2)C.yetki=s.w+4;
 if(G.p2Log)p2Log(s,`🏛️ Meclis: ${t}.`);
 const e=[];if(b)e.push(`${b>0?'💰 +':'💸 −'}${money(Math.abs(b)*k)}`);if(h)e.push(`👥 ${fmt(h)}`);if(g)e.push(`🛡️ ${fmt(g)}`);
 return 'Tutanağa geçti. Sonucunu sekiz hafta sonra göreceksin.'+(e.length?' '+e.join(' · '):'')}
M.mcKarar=karar;
/* olağanüstü yetki geri gelir */
EV.mc_yetki={t:'Yetki kimde kalsın?',scene:'board',who:'vesta',cond:s=>!!s.a2,lines:s=>[
 ['vesta','Dört haftadır nöbet bende. Kapı güvende ama okul yolu kapalı. Yetkiyi kime bırakacağız?'],
 ['belediye','Veliler bu akşam toplanıyor. Bir cevap bekliyorlar.']],
 txt:'Olağanüstü yetki ne olsun?',ch:[
 {t:'Yetkiyi sivil kurula devret',d:'👥 +6 · 🛡️ −4',fx:s=>{const A=s.a2;A.halk=cl(A.halk+6);A.guv=cl(A.guv-4);if(G.p2Log)p2Log(s,'🏛️ Yetki sivil kurula geçti.');return 'Kurulun ilk kararı okul yolunu açmak oldu. Nöbetçiler çocuklara el salladı.'}},
 {t:'Ailelere tazminat öde',d:s=>`💸 −${money(6*birim(s))} · 👥 +8`,fx:s=>{const A=s.a2;s.cash-=6*birim(s);A.halk=cl(A.halk+8);return 'Her aileye bir mektup ve bir çek gitti. Bir veli çeki geri gönderdi, mektubu sakladı.'}},
 {t:'Kamuya hesap ver',d:'👥 +4 · 🏛️ +3',fx:s=>{const A=s.a2;A.halk=cl(A.halk+4);A.dev=cl(A.dev+3);return 'Meydanda iki saat soru cevapladın. Son soruyu bir çocuk sordu: "Kapı ne zaman açılacak?"'}}]};
}
