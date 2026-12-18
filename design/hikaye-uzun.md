# Uzun hikâye, dünya ve gündem (Deney 17, v0.11)

Tiyee (18.12.2026): "oyunda karakterlerin yorumları haberler vs detaylı düşün, yorum haber havuzunu yap, karakterler ve haberler ve bildirimler üzerine hem ui hem gerçek karakterlere benzeyen karakterlerin üzerine çalış, oyun çok uzun sürsün sonsuz gibi baya ilerlesin, hikâyesini detaylıca düşün, sonra geliştir yayına al, saatlerce hata var mı ekonomisine bak ve düzelt, Cem CTO, yeni ofis ona göre görünüm."

Bu belge önce düşünülen planı, sonra koddaki karşılığını yazar. Kural: perde ve çağ adları oyuncuya görünmez (game-brief **Avoid**). Oyuncu çağın değiştiğini haberlerden, yorumlardan ve fiyatlardan hisseder.

## 1. Hikâyenin omurgası

Oyun Mayıs 2022'de garajda başlar. Dünya her yıl bir adım ilerler. 2030'dan sonra dünya durmaz: mevsimler döner, her döngüde yeni bir şok gelir. Oyun iflas, pes ya da satışla biter; takvimle bitmez.

| Yıl | Çağ (iç ad) | Dünya ne yaşıyor | Oyuncu ne hisseder |
|---|---|---|---|
| 2022 | Sessizlik | Kimse sohbet robotunu bilmiyor. Ekran kartları ucuz. | Mevcut Perde 1: garaj, aile, SohbetGPT günü. |
| 2023 | Ateş | SohbetGPT patladı. Her holding "bize de lazım" diyor. GPU kuyrukları başlıyor. | Talep yükselir, kasa ve kart pahalanır. Yorumlar ilk kez senden bahseder. |
| 2024 | Para yağmuru | Değerlemeler uçuyor. Her ürünün adına "YZ" ekleniyor. Ultman kovulup beş günde geri dönüyor. | Yatırımcılar açık, maaşlar yükselir, Jen Hong ceketi her yerde. |
| 2025 | Ajanlar | Ajanlar iş yapıyor, şirketler işten çıkarıyor, telif davaları açılıyor. DeepSink ucuz modelle borsayı sarsıyor. | Nefret topluluğu büyür, ucuz rakip ürünleri eritir. |
| 2026 | Fren | Avrupa yasası, Meclis tartışması, seçimde sahte video skandalı, Ludit 2.0 yürüyüşleri. | Büyük şirkete düzenleme baskısı (gelirin bir payı). |
| 2027 | Balon mu? | Analistler soruyor, Dr. Burrito açığa satıyor, bir rakip birleşiyor. | Yatırım kışı: talep düşer, donanım ucuzlar. Ayakta kalan büyür. |
| 2028 | Elektrik | Veri merkezleri şehrin elektriğini yiyor, nükleer anlaşmalar, zamlar. | Barındırma ve elektrik pahalanır. |
| 2029 | AGI ilanı | ClosedAI tanımı değiştirip "AGI'ye ulaştık" der. Tarikat gibi topluluklar. | Slogan zirvede; talep çılgınca, ardından ayılma. |
| 2030+ | Sonsuz mevsimler | Çılgınlık → Düzeltme → Kış → Bahar döner. Her döngüye bir şok: robot sendikası, yörünge veri merkezi, kuantum paniği, insan emeği sertifikası, YZ belediye başkanı, siber şehir. | Her döngü yeni fırsat ve bedel getirir. Rakiplerin sürüm numaraları artar (GPT-9, Gemici 14). |

### Mevsim etkileri (mevcut birimlerle)

Etkiler yeni birim icat etmez. Kullanıcı talebi, donanım fiyatı, barındırma gideri ve çubuklar üzerinden işler. Rakamlar `js/dunya.js` içindeki `MEVSIM` tablosunda.

- **Çılgınlık:** talep ×1,12 · donanım ×1,2 · 🔥 her ay +1.
- **Düzeltme:** talep ×0,95 · 🔥 her ay −1.
- **Kış:** talep ×0,88 · donanım ×0,8 · maaş adayları ucuz.
- **Bahar:** talep ×1,04.
- **Büyüklüğe göre baskı (2026'dan sonra):** aylık geliri 200 bin $'ı geçen şirkete düzenleme payı (gelirin %3'ü, kışta %2), 2028'den sonra elektrik payı (barındırma ×1,25). Küçük şirket bunu hissetmez; büyüyen şirketin kâr marjı daralır. Böylece "ayakta kalıp büyümek" geç oyunda da karar ister.

## 2. Karakterler

Bütün kişiler parodidir: gerçek ad, gerçek fotoğraf yok. Her karakterin bir sesi, bir takıntısı ve bir ilişkisi var. Profil kartında biyografi, üç özellik, sözü ve son paylaşımları görünür.

| Kim | Şirket | Ses | Takıntı |
|---|---|---|---|
| Sam Ultman | ClosedAI | küçük harf, alçakgönüllü övünme | trilyonlar, "agi'ye az kaldı" |
| Elron Mosk | Y-Zekâ, Y | gece üç, tek kelime, kavga | roketler, "ilginç" |
| Jen Hong | Greenvidia | sahne sunumu | ceket, daha çok GPU |
| Sundar Bey | Gugıl | kurumsal sakinlik | "heyecanlıyız", ürün kapatma |
| DeepSink | Hangzhou | kısa, sayı | maliyet, sessiz makale |
| Marc | a17z | manifesto | "yazılım dünyayı yer" |
| Masa Gün | Hardbank | 300 yıllık plan | dev bahis |
| Bay Bulut | Macrosoft | ürün kılavuzu dili | bulut kredisi, her yere asistan |
| Dr. Burrito | açığa satışçı | tek grafik | çöküş |
| Pelin Manşet | akşam haberleri | spiker | "iyi akşamlar" |
| Selin | teknoloji muhabiri | soru soran | özel haber |
| Prompt Kral Berk | influencer | büyük harf, kurs | "30 günde zengin" |
| Nurten Hanım | İnsan Emeği Platformu | öfkeli ama haklı | ressamlar, çevirmenler |
| Komiser Vesta | Avrupa Komisyonu | madde madde | ek, ekin eki |
| Bakan Yardımcısı | Yerli YZ Hamlesi | resmî | "yerli ve milli" |
| Kaan Hoca, Ozan, Mehmet Abi, aile | — | mevcut | mevcut |
| **Cem** | mahalleden arkadaşın | sakin | balkonda çay; ilk ofiste CTO olabilir |

### Cem CTO olur

Kadıköy'e taşındıktan sonra (ya da garajda 3 çalışana ulaşınca) Cem bir akşam balkondan yazar: "Senin o şeyin kodunu okudum." Seçenek: Cem'i CTO yap (maaşı düşük, sadakati yüksek, 🔥 +6) ya da arkadaş kalsın (🏠 +4). CTO olursa yönetim kademesinde Teknik Direktör koltuğu Cem'in olur ve ofis çiziminde kendi masası, kendi çay bardağıyla görünür.

## 3. Haber, yorum ve bildirim havuzu

- **Haberler** çağa göre (her çağda 18–30 haber) ve türe göre (sektör, dünya, iş, nefret, tuhaf). Sonsuz mevsimlerde şablonlar yıl ve rakip sürümüyle dolar, böylece haber tekrar etmez.
- **Y yorumları** karakter başına havuz: dünya olayına, senin yayınına, yatırım turuna, taşınmana, işe alımına, krizine tepki. Her paylaşımın beğeni ve paylaşım sayısı bilinirliğinle ölçeklenir.
- **Tepkiler:** model yayını (puana göre üç ton), ilk kullanıcı eşikleri, yatırım turu, ofis taşıma, yönetici işe alma, Cem'in CTO olması, iflasın eşiği, rakip yayını.
- **Akış:** haberler, Y, aile ve mesajlar tek akışta. Zilde okunmamış sayısı. Dünya sekmesinde süzgeç: Hepsi, Haberler, Y, Aile, Mesajlar. Portreye dokununca profil.
- **Tempo:** haftada en çok bir haber ve iki Y paylaşımı. Seni anan paylaşım küçük bir bildirim (toast) olur, diğerleri sessizce akışa düşer. Oyun durmaz.

## 4. Ofis ve yönetim görünümü

Her ofis taslaktaki garaj çizimiyle aynı düz çizim dilinde: Kadıköy (iki oda, tek çalışan klima), Maslak (cam duvar, puflar), Teknopark (kendi bina, sönen logo), Kampüs (trafo, kafe, podcast stüdyosu). Çizim oyunun durumuna göre değişir:

- Çalışan sayısı kadar masa ve kişi (en çok sahneye sığan kadar, gerisi "+N").
- Yöneticiler kendi koltuklarında, rozetleriyle: CEO (sen), CTO (Cem ya da işe alınan), COO, CPO, CMO, İK.
- Makine sayısı kadar sunucu ışığı; tahtada çağa göre değişen yazı.

## 5. Kalite ve ekonomi denetimi

`tools/sim_uzun.js`: oyunun bütün motor dosyalarını (life, mgmt, dunya dahil) yükleyip botlarla 15–25 yıl oynar. Her hafta yakalanan hata, NaN, eksi kullanıcı, takılan iş, tekrar eden haber ve kasa eğrisi sayılır. Bulunanlar DENEYLER.md'de.

## 6. İkinci bölüm: AGI'den sonra (Tiyee, 16:19)

Tiyee: "oyun hiçbir türlü bitmesin … karşılarına karşı güvenlik, vergiler devlete vermek zorunda, özerklik ilan etme, ama oyunun 2. partında AGI geliştirdikten sonra orada menü UI tamamen değişsin, orası apayrı bir kısım."

"yeni eve teker falan atarız" cümlesini **yeni bir evreye/yeni bir yerleşkeye geçmek** diye okuyorum: AGI'den sonra şirket kendi yerleşkesini kurar ve oraya taşınır.

**Geçiş:** Puanı 55'i geçen bir model 2029'dan sonra (ya da puanı 65'i geçen bir model herhangi bir yıl) yayınlanınca oyun bitmez. "AGI ilanı" sahnesi gelir, model konuşmaya başlar ve oyun ikinci bölüme geçer. Eski "AGI sonu" bu oyunda kalktı. Denemek için adrese `?perde2=1`.

**Görünüm:** ayrı bir kontrol odası. Lavanta ve mor yerine buz beyazı zemin, camgöbeği vurgu, eşit genişlikte rakamlar. Menü baştan değişir: **Merkez · Güvenlik · Devlet · Yerleşke · Dünya**.

**Üç yeni çubuk:** 🛡️ Güvenlik, 🏛️ Devlet (devletle ilişkin), 👥 Halk. Para ve ürün gelirleri sürer.

**Döngü (her ay):**
- **Vergi:** devlet AGI gelir vergisi ister, oranı her yıl artar. Öde (🏛️ +), pazarlık et (zar), ertele (🏛️ −, sonra denetim).
- **Güvenlik:** rakipler ağırlık çalmaya, sızmaya, sabote etmeye çalışır. Güvenlik bütçesi (Düşük, Orta, Kale) her ay para yer, 🛡️'yi doldurur. Saldırı geldiğinde 🛡️ ne kadar yüksekse zar o kadar iyi.
- **AGI'nin kendisi** bir karakterdir: daha çok işlem gücü, bir gün izin, adının değişmesi, haklar ister. Her istek bir karar.
- **Yerleşke (yeni ev):** üç yer seçeneği (Karadeniz'de deniz platformu, Konya'da çöl kampüsü, yörünge istasyonu). Dört aşamada kurulur, her aşama para ve hafta ister.
- **Özerklik ilanı:** yerleşke bitmiş, 🛡️ 70 ve 👥 50 üstündeyse ilan edilebilir. Vergi biter, yerine ambargo, yaptırım ve müzakere olayları başlar. Oyun yine bitmez: rakip AGI'ler, ittifaklar, BM oylamaları, mevsimler sürer.
- Çubuk bitince oyun bitmez; bedeli olan kriz gelir (baskın, protesto, el koyma tehdidi). Yalnız iflas bitirir.
