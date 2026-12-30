# Deney günlüğü

Her deney tek bir fikri dener. Oynarız, nasıl hissettirdiğini yazarız, sonra kalır ya da gider.

Eski haliyle oynamak için adresin sonuna `?eski=1` ekleyin. Deney kodu `js/hafta.js` ve `js/hafta_ui.js` dosyalarında.

---

## Deney 1: Kurucunun haftası ve Perde 1 (Garaj)

**Soru:** Kurucunun zamanı kıt bir kaynak olunca garaj dönemi bir strateji oyununa dönüşüyor mu?

**Neden:** Eski halde model eğitmek, yan iş yapmak ve tanınmak birbirini dışlamıyordu. Hepsi aynı anda ve bedelsiz yapılabiliyordu, bu yüzden seçim yoktu.

### Ne değişti

- **Haftan:** Haftada 5 blok, hafta sonu çalışırsan 7. Dört iş var: Geliştirme, Yan iş, Tanıtım, Aile ve dinlenme. Aynı işe verilen her yeni blok bir öncekinden %25 az getirir (1, 1,75, 2,31, 2,73...). Plan her hafta tekrar eder.
- **Geliştirme:** Veriyi kurucu hazırlar. Kurucu eğitimin başında durmazsa GPU verimi düşer (0 blokta %70) ve eğitim çökebilir. Ürün ve test de hızlanır.
- **Yan iş:** İş artık bloklarla ilerler. Teslim tarihini geçirirsen ödeme düşer. Yan iş yoksa ufak tefek işlerden az para gelir.
- **Tanıtım:** Bilinirlik yavaşça artar.
- **Stres ve ailenin sabrı:** Çok çalışmak stresi artırır. 60'ın üstünde bütün işler yavaşlar, 90'da tükenirsin ve bir hafta hiçbir şey yapamazsın. Aileyi ihmal etmek, özellikle hafta sonu çalışmak, babanın sabrını tüketir. Sabır 25'in altına inerse **Babanın garajı** olayı gelir. Nermin Hala'nın zarfı da ailenin gözündeki yerine göre değişir.
- **Aile grubu:** Ailenin WhatsApp grubu. Yayınlarına, hafta sonu çalışmana, stresine, paranın azalmasına ve dünyadaki gelişmelere tepki verir. Yazılmış bir sahne değil, durumuna verilen cevap.
- **Perde 1 kısıtları:** SohbetGPT gününe (20. hafta, Kasım 2022) kadar ürün geliştirme ve araştırma ağacı kapalı. Dünya yavaş yavaş uyanıyor: 5 yeni haber.
- **Madencinin kasası:** 2022'de kripto çöküşünden sonra madenciler kartlarını ucuza satıyordu. Perde 1'de ulaşılabilir donanım bu: 8 TF, 6 bin $.
- **SohbetGPT günü:** Perde 1'in doruğu. Sahne hazırlığına göre değişir: yayında bir modelin var mı, donanımın var mı, seni tanıyan var mı, kasa dolu mu, baban ne düşünüyor. Sonunda bir "fırtına raporu" çıkar. Bundan sonra ekran kartları %35 pahalanır ve kargolar yavaşlar.
- **Denge:** İlk (Minik) modelin eğitimi yarıya indi, Yerli YZ Hamlesi teşviki 40 binden 20 bine düştü. Bunlar sadece deneyde geçerli.
- Perde 1'den sonra oyun eski haliyle sürer, ama haftan ve ailen yanında kalır.

### Simülasyon: SohbetGPT gününde elde ne var?

`node tools/sim_perde1.js`. Her strateji 8 farklı rastgele tohumla oynandı. Değerler ortalama.

| Strateji | Model puanı | Kasa | Bilinirlik | Ailenin sabrı | Not |
|---|---|---|---|---|---|
| Hala'nın parası + 2 madenci kasası, her şey modele | **23** | 2 bin $ | %5,9 | 39 | SohbetGPT 28 puan. Neredeyse yetişiyorsun, ama kasa boş. |
| Para ağırlıklı (3 blok yan iş) | 13 | **40 bin $** | %4,5 | 39 | |
| Tanıtım (2 blok) | 13 | 26 bin $ | **%11,7** | 39 | |
| Dengeli | 13 | 34 bin $ | %7,9 | 39 | |
| Hepsi + hafta sonu | 13 | 31 bin $ | %11,3 | **6** | Tükenme ve baba olayı |
| Hiç dokunmadan | 13 | 22 bin $ | %7,0 | 39 | |

Tek bir doğru strateji yok. Her yol SohbetGPT gününe farklı bir elle varıyor.

### Oynarken dikkat edilecekler

- Blokları dağıtırken düşündün mü, yoksa bir kez ayarlayıp unuttun mu?
- Bir şeyden vazgeçmek zorunda kaldığını hissettin mi?
- Aile grubu güldürdü mü, yoksa gürültü mü oldu?
- SohbetGPT günü geldiğinde "keşke şunu yapsaydım" dedin mi?
- 20 hafta kısa mı, uzun mu, yerinde mi geldi?

### Bilinen eksikler

- Perde sonu kararı ("Yerli SohbetGPT mi, belli bir kesim mi?") henüz yok.
- Babanın garajı olayı bir kez gelir.
- Simülasyondaki botlar gerçek bir oyuncudan daha düzenli oynar.

### Sonuç

Blok dağıtma ekranı beğenilmedi: hiçbir oyunda böyle bir şey yok, mantık iyi ama uygulama kötü.
Asıl eksik net ana metriklerin olmaması. Seçimlerin neyi etkilediği belli değil.


## Deney 2: dört çubuk, asıl iş ve kenar (oynanmadan bırakıldı)

Dört çubuk (⚡ Enerji, 🏠 Aile, 🗣️ İtibar, 🔥 İnanç), "asıl iş" ve "kenar" şeritleri, 8 haftalık takvim,
teklif penceresi, ikilemler.

### Sonuç

Beğenilmedi. En ufak bir iş için çok yazı okunuyordu, "asıl iş" ve "kenar" ne demek belli değildi.
Mekanikler kendini anlatmıyordu, onları açıklamak için yazı eklendi. Ders: kuralı yazıyla değil,
oynanışla ve görüntüyle anlatmak. Kod `4a8b7f3` commit'inde.

## Deney 3: kurucunun bir çift eli var

Tek kural. Veriyi ve testi sen hazırlarsın, eğitimi makine yapar. Yan iş de ellerini ister.
İki iş üst üste gelirse ikisi de yarı hızda gider. Boş hafta dinlendirir, dolu hafta yorar.

- Ekranda "Ellerin" kartı var: elinde ne olduğu, iki iş varsa ikisi de çizgili ve ½.
  Eğitimde makine döner, eller boş görünür.
- Yan iş tek dokunuşla alınır. Teklif penceresi, takvim ve akşam şeridi yok.
- Model kartındaki süre, eller bölününce hemen uzar. Oyuncu bedeli orada görür.
- Dört çubuk duruyor:
  - ⚡ boş haftada +8, tek işte −1, iki işte −6.
  - 🏠 boş haftada +4, dolu haftada −1, üst üste 6 dolu haftadan sonra −3.
- Para baskısı: teşvik 8 bin $, madenci kasası 4 bin $. Hala ailenle aran iyiyse daha çok verir
  (2.500 $ + aile × 50).

### Simülasyon (12 tohum, SohbetGPT gününde)

| Strateji | Model | Kasa | Not |
|---|---|---|---|
| Hala + 2 kasa + büyük model, eğitimde yan iş | **18** | 4 bin $ | En iyi model. Aile ve enerji düşük. |
| Aynısı, yan iş yok | 15 | 3 bin $ | 12'de 4 iflas |
| Her işi al | 12 | 12 bin $ | Tükenme |
| Hiç dokunmadan | 13 | 15 bin $ | Rahat ama model küçük |

### Oynarken dikkat edilecekler

- "Eğitimdeyken iş alınır" kuralını kendin buldun mu?
- Boş hafta geldiğinde "para mı, dinlenmek mi" diye düşündün mü?
- Ellerin bölündüğünü fark ettin mi, yoksa açıklama aradın mı?

### Sonuç

_Oynadıktan sonra buraya yazılacak._


## Deney 4: iki hat (ellerin ve makinen), ortak birim

Deney 3'ten sonra konuşulan eksik: işlerin ortak bir ölçüsü yoktu. Artık iki birim var:
- ✋ emek: elin haftada 10 ✋ üretir. Yorgunken daha az, birden çok işe bölünürse her birine payı düşer.
- ⚙️ işlem: makine her TF için haftada 10 ⚙️ üretir. İşlem depolanmaz: eğitim yoksa boşa gider.

Her iş bir tarif:
- Model: 🗂️ veri + ⚙️ eğitim + ✋ test.
- Yan iş: ✋.

### Ana döngü

- Mikro (her hafta, kendiliğinden): ✋ ve ⚙️ üretilir, çubuklar dolar, ⚡ 🏠 🗣️ 🔥 kayar.
- Orta (5–10 hafta, bir model): veri biriktir → makineye ver → test et → yayınla → tepki → daha büyük model.
- Büyük (dönemler): dünya değişir, fiyatlar ve oranlar kayar. SohbetGPT günü kira piyasası üç katına çıkar.

Haftada en fazla iki karar var: ellerin ne yapıyor, makinen ne yapıyor. Kararlar kalıcıdır,
oyun yalnızca bir şey bitince ya da gelince durur.

### Kurallar

- **Veri hattı modelden ayrı.** Ellerin ham veriyi işler, 🗂️ veri deposu dolar ve depo kalıcıdır.
  - Model eğitime başlarken tarifteki veriyi depodan çeker: Minik 20, Küçük 60, Orta 160.
  - "Bol veri" tarifin iki katını harcar, model daha akıllı olur.
  - Yayından sonra kullanılan verinin %30'u depoya geri döner.
  - Oyun 20 🗂️ ile başlar.
- **Ellerin her işe eşit bölünür:** veri işleme, test ve yan iş. İki iş varsa her biri yarı hızda gider ve enerji hızla düşer.
- **Haftalık çubuklar:**

  | Hafta | ⚡ Enerji | 🏠 Aile |
  |---|---|---|
  | Boş | +8 | +4 |
  | Tek iş | −1,5 | 8 hafta dinlenmezsen −1,5 |
  | İki iş | −6 | −2 |

- **Kira sözleşmesi:**
  - Garaj bilgisayarı dışındaki bütün kartlar 1 ya da 6 aylığına kiralanır.
  - Fiyat imzada sabitlenir: 1 ay için TF başına 50 $/ay, 6 ay için 65 $/ay.
  - SohbetGPT gününden sonra fiyatlar üç katına çıkar.
  - Sözleşmeyi bozmak 2 aylık kira ve itibar −8 tutar.
  - Kiradaki güç eğitime de gitmez.

### Simülasyon (12 tohum, botlar akıllı oynamıyor, sadece yön gösterir)

- Hala + 2 kasa + büyük model: en iyi model (bir sürümde ~16), ama kasa ve inanç dipte.
- 6 ay kira: kasa ~10–17 bin $, model küçük.
- Her işi al: tükenme ve aile düşüşü.

### Oynarken dikkat edilecekler

- "Makine eğitirken ben bir sonrakinin verisini hazırlarım" düzenini kendin buldun mu?
- Makinenin boşta "⚙️ boşa gidiyor" yazısı seni kiralamaya itti mi?
- Kira sözleşmesi imzalarken düşündün mü, SohbetGPT gününde pişman oldun mu?

### Sonuç

_Oynadıktan sonra buraya yazılacak._

## Deney 4b: veri seti bir iş

Deney 4'teki sürekli dolan veri deposu ("Veri 8") kaldırıldı. Veri seti artık yan iş gibi bir iş.

- **Bir iş:** Kaynak ve boyut seçersin. İşin ✋ puanı vardır, ellerin bu puanı eritir, bitince elinde bir veri seti kalır.
- **Kaynaklar:**

  | Kaynak | Kalite | ✋ (🗂️ başına) | Bedel |
  |---|---|---|---|
  | 📖 Vikipedi | ⭐ | 1 | En çok 🗂️ 60 |
  | 💬 Forumlar | ⭐⭐ | 1,25 | ⚖️ dava riski |
  | 📚 Lisanslı | ⭐⭐⭐ | 0,5 | 50 $/🗂️ (SohbetGPT gününden sonra ×3), 🔒 🗣️ İtibar 40 |

- **Boyut:** Model boyutuna bağlı: Minik 🗂️ 20, Küçük 🗂️ 60, Orta 🗂️ 160.
- **Model:** Bir veri setini tüketir. Veri seti modelin iki katıysa model biraz daha akıllı olur.
- **Ortak kapasite:** Veri seti, yan iş ve test aynı ellerin payını paylaşır. Veri seti ⏸ ile durdurulabilir.
- **Başlangıç:** Hiç veri seti yok. İlk iş bir veri seti hazırlamak.

### Simülasyon

- Hemen 🗂️ 60 hazırlayıp Küçük modele gitmek: q ~17,6.
- Lisanslı veri 🗣️ 40 ile açılıyor. Botlar ilk Küçük modelden önce 40'a ulaşamıyor, kilit ancak sonraki modellerde işe yarıyor. Kilitsizken lisanslı yol q ~19,6 veriyordu.
- Forum verisi Perde 1'de yavaş kalıyor: q ~7,8. Model çoğu tohumda SohbetGPT gününe yetişmiyor.
- Önce Minik, sonra Küçük: q ~8,6. Makine boş kalmasın diye küçük model yapmak büyük modeli geciktiriyor.

### Oynarken dikkat edilecekler

- Kaynak seçerken düşündün mü, yoksa hep Vikipedi mi?
- Makine eğitirken bir sonraki veri setini hazırlamak aklına geldi mi?

## Deney 5: emek enerjidir (✋ kalktı)

Soru: "el ve enerji nerde ayrışıyor? … 25 el istiyor yetiyor mu yetmiyor mu anlamıyorum". ✋ 25, "25 tane el" gibi okunuyordu. Elinde kaç ✋ olduğu da hiçbir yerde görünmüyordu. ✋ ile ⚡ oyuncu için aynı şeydi, o yüzden birleştirildi.

- **Tek birim ⚡:** Veri seti, test, yan iş ⚡ puanlı. Haftada en çok ⚡ 10 harcarsın, harcanan ⚡ çubuktan düşer. İki iş varsa her biri ⚡ 5 alır.
- **Dolum:** Boş hafta ⚡ +20 · 🏠 +4. Makine eğitirken sen boşsan dinlenirsin.
- **Yetiyor mu:** Veri seti penceresinde `⚡ 80 → ⚡ 20`. Yetmezse `😵 · N hf 😴 lazım`. Yan iş listesinde, elindekinden büyük bedel kırmızı.
- **Sen kartı (Ofis):** `SEN ⚡ 10/hf`, işler `⚡ 5`, altında `🔋 ⚡ 62 · 😵 ~6 hf` (bu gidişle kaç hafta sonra tükenirsin) ve **😴 Dinlen** düğmesi (bir hafta hiçbir iş ilerlemez, ⚡ +20).
- **Tükenme:** ⚡ 0 olunca 2 hafta zorunlu dinlenme, 🔥 −5. Kendi isteğinle dinlenmek daha ucuz.
- **Kalkanlar:** Yorgunken %30 yavaşlama kalktı (yavaşlama artık ⚡ bitince görünür). Forum verisi ⚡ ×1,25'ten ×1'e indi: ⭐⭐ ama ⚖️ dava riski.

### Simülasyon (12 tohum, SohbetGPT günü)

| Strateji | Önce q | Sonra q | Tükenme |
|---|---|---|---|
| Vikipedi, iş yok | 12,1 | 12,3 | 0 |
| Vikipedi + eğitimde iş | 11,8 | 11,0 | 0 |
| Hala + 2 kasa → Küçük | 17,6 | 15,8 | 0 |
| → Küçük, forum | 7,8 | 17,5 | 0 |
| Beklerken 1 ay kira | 17,6 | 18,8 | 0 |
| Hiç dinlenmeden, eğitimde iş | – | 11,6 | 3,0 |

Botlar ⚡ 15'in altında dinleniyor, ⚡ 60'ta dönüyor. Dinlenmeyen bot 24 haftada 3 kez tükeniyor.

### Oynarken dikkat edilecekler

- İşe başlamadan "yetiyor mu" belli oldu mu?
- Makine eğitirken dinlenmek mi, yan iş almak mı? Bu bir karar gibi hissettirdi mi?
- 😴 Dinlen düğmesini kullandın mı, yoksa tükenene kadar mı çalıştın?

### Deney 5b: emek denklemi, "biraz ilerledi" kalktı

Olaylarda "iş biraz ilerledi / model biraz geride" gibi formülsüz sonuçlar vardı. Hepsi tek bir denkleme bağlandı:

- **1 ⚡ = 1 iş puanı.** Bir işin puanı yalnızca harcanan ⚡ ile erir. Makinenin işi ⚙️ ile erir.
- **Normal tempo:** haftada en çok ⚡ 10. **Fazla mesai** (olaylar): ⚡ −X harcarsın, elindeki ilk işe +X puan eklenir. Seçenekte görünür: `⚡ −12 · 🗂️ +12` (🧪 test, 🗂️ veri seti, 💼 yan iş).
- **Tek havuz:** ⚡ ile beslenen bütün işler (🧪 test, 🗂️ veri seti, 💼 yan iş) aynı havuzdan beslenir. Haftalık ⚡ 10 da, mesainin fazladan ⚡'si de aynı kuralla eşit bölünür. Üç iş varken "Bir gece daha": `⚡ −12 · 🧪 +4 · 🗂️ +4 · 💼 +4`. Eğitim ⚙️ havuzundan beslenir, mesai onu hızlandırmaz.
- Elinde iş yoksa mesai seçeneği kilitli: "Elinde iş yok."
- **Dolum:** boş ya da dinlenme haftası ⚡ +20. Sürdürülebilir tempo: 2 hafta çalış, 1 hafta dinlen, yani ortalama ⚡ 6,7/hf.
- **Bütçe (SohbetGPT gününe kadar, 20 hafta):** 80 + 20 × boş hafta ≥ 10 × dolu hafta, yani en çok 16 dolu hafta, ⚡ ~160 iş. Küçük model yolu ⚡ 90 (🗂️ 60 + 🧪 30), Minik ⚡ 40 (🗂️ 20 + 🧪 20). Kalan ⚡ ~60 yan işe ve olaylara: 2-3 yan iş.
- Olaylardaki değişiklikler:

  | Olay | Seçenek | Önce | Sonra |
  |---|---|---|---|
  | Üçüncü gece | Bir gece daha | ⚡ −12, "biraz ilerledi" | ⚡ −12 · iş +12 |
  | Pazar sabahı | Garajda kal | "biraz ilerledi" | ⚡ −8 · iş +8 |
  | Pazar sabahı | Kahvaltıya git | "biraz geride" | iş kaybı yok |
  | Podcast | Gitme, işine bak | "biraz ilerledi" | ⚡ −6 · iş +6 |
  | Cumartesi | Baba, şu an olmaz | "biraz ilerledi" | ⚡ −5 · iş +5 |
  | Kaan'ın makalesi | Oku | "modelin biraz daha akıllı olacak" | ⚡ −6 · 🧠 +2 puan |
  | Eğitim çöktü | Sabah bakarım | "eğitim geriledi" | ⚙️ −(yapılanın ¼'ü) |
  | Eğitim çöktü | Kalk, düzelt | yorgunsan ⚡ −25 | ⚡ −12 |

## Deney 6: 💡 Fikir, üretilen kaynak

Soru: "işleri ilerletmeyi sağlayan bir mekanik yok". Eksik olan, çalıştıkça biriken ve modelin kalitesini belirleyen bir kaynaktı. Modelin puanına gizli bir araştırma puanı ve zar karar veriyordu.

- **Kural:** Modelin üstünde çalıştığın her ⚡, modele 💡 +1 olarak birikir. Puanı 💡 belirler.
- **Formül (zar yok):** puan = tavan × (0,25 + 0,1 × (⭐ − 1) + 0,5 × 💡/hedef). 💡 hedefi veri setinin yarısı: Minik 10, Küçük 30, Orta 80. Vikipedi verisiyle 💡 dolu Küçük model 27/36. Daha iyi veri (⭐⭐, ⭐⭐⭐) tavana yaklaştırır.
- **Model kartı:** `⚙️ 40/110` (makine), `💡 12/30` (sen), `🧠 17/36` (bugün yayınlasan alacağın puan).
- **Test aşaması kalktı.** Eğitim bitince model hazır. "🚀 Yayınla" senin kararın: hemen ya da biraz daha 💡 biriktirip. Yayın ekranında hata oranı yok, yalnızca `🧠 27/36 · 💡 30/30`.
- **Kaan'ın makalesi:** ⚡ −6 · 💡 +10. **Bir gece daha:** `⚡ −12 · 💡 +12` (başka iş varsa eşit bölünür).
- Modelin 💡 işi ⏸ ile durdurulabilir (ör. önce yan işi bitirmek için).

### Simülasyon (12 tohum, SohbetGPT günü, q)

| Strateji | Deney 5b | Deney 6 |
|---|---|---|
| Vikipedi, iş yok (Minik) | 12,4 | 15,0 |
| Vikipedi + eğitimde iş | 11,0 | 13,7 |
| Hala + 2 kasa → Küçük | 15,8 | 19,8 |
| Beklerken 1 ay kira | 17,6 | 26,5 |
| Küçük, hemen yayınla | – | 19,0 |

Bütün parayı kasaya yatıran yol 12 oyunun 3'ünde iflas ediyor (Deney 5b'de 2). Enerji veriye ve 💡'ye gidince yan işe az kalıyor. Kira yolu iflassız.

## Deney 7: iş modeli oyunda (saat, tek iş, enerji yok)

Kararlar `design/is-modeli.md` dosyasında; önce `deneme/is-modeli/` tahtasında denendi.

- **Saat:** haftada 🕐 40. Veri seti 🗂️ 20 = 🕐 80, Küçük model verisi 🕐 240, model araştırması hedefi Minik 🕐 40, Küçük 🕐 120. Yan iş 🕐 = hafta × 40.
- **Tek iş:** saatlerin o an çalıştığın işe akar, diğerleri bekler. İşin kartında "👤 Sen çalış" düğmesi var; Ofis'teki Sen kartı da bekleyenleri gösterir. Yeni başlattığın iş (veri seti, yan iş) seni üstüne alır. Çalıştığın iş biterse sıradakine geçersin.
- **Mesai:** Sen kartında açılıp kapanır: 🕐 +10, 🏠 −8/hf. Normal hafta 🏠 +1.
- **Olaylar:** enerji yerine saat. `Bir gece daha: 🕐 +10 · 🏠 −8`, `Podcast: 🕐 −6 · 🗣️ +12`, `Kaan'ın makalesi: 🕐 −6 · 🔬 +24`. Saatin hangi işe gideceği yazılmaz.
- **Kalkanlar:** ⚡ Enerji çubuğu, tükenme, dinlen düğmesi, pay bölme, ⏸ düğmeleri, umutsuzken gizli %15 yavaşlama.

### Simülasyon (12 tohum, SohbetGPT günü)

| Strateji | q | 🏠 |
|---|---|---|
| Vikipedi, iş yok (Minik) | 15,0 | 92 |
| Vikipedi + her iş | 0 | 80 |
| Hala + 2 kasa → Küçük | 26,5 | 92 |
| → Küçük, forum | 30,5 | 92 |
| Vikipedi + mesai | 15,0 | 35 |

- Tek iş kuralı yan işle modeli birbirine rakip yapıyor: her yan işi alan bot hiç model çıkaramıyor.
- Enerji gidince 🏠 yalnız mesai ve olaylarla düşüyor; mesaisiz oyunda 🏠 90'ın üstünde kalıyor. Aile baskısı zayıf, denge geçişi gerekecek.
- Model puanları yükseldi (Küçük 26–30). Rakiplerle karşılaştırma yapılınca ayarlanmalı.

### Deney 7b: denge, tempo, çalışan enerjisi

- **Model puanı:** formül `tavan × (0,2 + 0,1 × (⭐ − 1) + 0,35 × araştırma/hedef)`. Garajdaki Küçük model SohbetGPT'yi (28) yakalıyordu (26–30). Şimdi araştırması tam Küçük model 18,6, forum verisiyle 21,7; hemen yayınlanan 13,6.
- **Tempo (oyunda):** mesai düğmesi üç kademe oldu. Rahat 🕐 32 · 🏠 +3, Normal 🕐 40 · 🏠 −1, Mesai 🕐 50 · 🏠 −8. Normal tempoda 🏠 SohbetGPT gününe 40–55 arasında geliyor; hep mesai yapan bot babayla krize giriyor (0,8 kez).
- **Çalışan enerjisi (tahtada):** çalıştığı hafta ⚡ −7, boşta +10, ⚡ 25'in altında verim %60, tatil 1 hafta ve dönünce ⚡ 100. Avatarın altında küçük çubuk; yorgunken 😮‍💨 ve kırmızı sayı. Hackathon ekibe ⚡ +20 verir. Defne oyuna yorgun başlıyor (⚡ 30), ilk karar o.

## Deney 8–9: kategoriler, ustalık, model işleri, araştırma ağacı, karakter

- **Kategoriler** (tek set, hem iş hem ustalık): 🛠️ Mühendislik, 🔬 Araştırma, 📣 Tanıtım. Saat tek; kategori işin üstünde. Kart kenarı ve saat kutusunun alt çizgisi kategorinin renginde.
- **Ustalık:** saat × (0,6 + 0,2 × seviye) işe gider (1: ×0,8 · 3: ×1,2). O kategoride çalıştıkça büyür (sonraki seviye 160 × seviye saat).
- **Karakter:** ilk oyunda herkes Yazılımcı. Oyunu bir kez bitirince (herhangi bir son) yeni oyunda geçmişini seçersin. 💻 Yazılımcı 🛠️3 · 🔬1 · 📣1, 🎓 Akademisyen 🔬3, 🤝 Satışçı 📣3.
- **Model:** makine eğitimi (⚙️) ve modelin iki işi (🔬 araştırma, 🛠️ mühendislik) bitince hazır olur. Makine biterse model senin işini bekler. Puan = 📐 boyut (tavanın %45'i) + ⭐ veri + özellikler. Rakip çizgisi ve eşik yok.
- **Araştırma ağacı:** her düğüm bir 🔬 işi; yalnızca önkoşulu biten görünür. Türkçe tokenizer → 🇹🇷, Prompt hijacking güvenliği → 🛡️, İnce ayar → 🎯, Karışık hassasiyet → ⚙️ −25%, RLHF (SohbetGPT gününden sonra) → 🙋.
- **Özellikler:** model başlarken eklenir, işi büyütür: 🇹🇷 🔬 +30 · 🧠 +, 🛡️ 🛠️ +30, 🎯 🔬 +40 🛠️ +10 · 🧠 +. Güvenliksiz model yayından 2–4 hafta sonra %60 ihtimalle skandal çıkarır.

### Simülasyon
- Küçük model, modeli öne alan bot: model 14. haftada hazır, SohbetGPT gününde ortalama 🧠 12 (forumla 15); 12 oyunun 3'ü iflas.
- Aynı yol, yan işi öne alan bot: 🧠 12, iflas yok. Önce ağaç: iflas. Tek iş kuralı para ile model arasında gerçek bir seçim yaratıyor.

### Deney 9b: iş sırası, yayın uyarısı, gizli puan
- **İş sırası:** aynı anda tek iş; yeni iş sıranın sonuna girer, elindeki işi bölmez. Sen kartında "Şimdi" ve numaralı "Sırada" listesi, her işin bitiş haftası ve "↑ Şimdi" düğmesi. İş bitince "➡️ Sıradaki iş başladı". Kaan sırada ilk kez iki iş olunca anlatır.
- **Yayın:** model hazır olunca Kaan ilk seferde anlatır ("yayınlamadıkça kimse kullanamaz") ve her seferinde parmağıyla 🚀 Yayınla'yı gösterir.
- **Gizli puan:** modelin puanı ve boyutun tavanı başta görünmez (🧠 ?); yayınlayınca öğrenirsin. Ağaçta "Değerlendirme seti" (🔬 60) bitince puan yayından önce görünür.

### Deney 10: aşamalı açılış
İlk haftada yalnızca saat, iş sırası, veri seti (yalnız Vikipedi) ve model var. Gerisi ihtiyaç duyulduğu anda açılır ve Kaan tek cümleyle söyler (`ACILIS` / `acildi()` / `acilisKontrol()`):

| Ne | Ne zaman |
|---|---|
| 💼 Yan işler | Kasa 5 bin $'ın altına inince (~4. hafta) |
| Tempo | 🏠 55'in altına inince (~6. hafta) |
| 🔬 Araştırma ağacı ve 💬 forum verisi | İlk model yayınlanınca |
| Ustalık şeridi | İlk ustalık seviyesi atlanınca |
| Makine kirası | Kart alıp makine ilk kez boşta kalınca |

Açılmamış şey hiç görünmez (kilitli düğme olarak bile). Eski kayıtlarda 2. haftadan sonrası hepsi açık sayılır.

### Deney 10b: Kaan anlatır, oynamaz
Önce: 24 haftalık bir oyunda Kaan'ın parmağı 18 kez çıkıyordu; aynı öneriyi her modelde yineliyordu, bir kısmı eski oyundan kalmaydı ("Ürün geliştir"). Ofis'te kalıcı öneri kutusu ve uyarı kartları vardı.
- Parmak yalnız ilk turda: 🗂️ veri seti → ▶ zaman → ⚙️ makineye ver → 🚀 yayınla. Her adım oyunda bir kez; ilk model yayınlanınca parmak biter.
- Sonrasında Kaan yalnız yeni bir şey açılınca bir kez anlatır (`ACILIS`). Madenci kasası önerisi de buraya taşındı (Sunucu açık, kasa yok, para yetiyor).
- Ofis'teki Kaan kutusu ve uyarı kartları kaldırıldı: çubuklar ve para üst şeritte, krizler olay olarak gelir.
- Sonuç: aynı oyunda parmak 3 kez.
- Ayrıca: ustalık açılmadan çarpan yok, 🕐 40 = +40/hf.

### Deney 11: yer, veri merkezi, kira hesabı
**Sorun:** bir oyuncu SohbetGPT gününden sonra yalnız "kasa al → 6 ay kirala → yine kasa al" yaparak 20 bin $'dan 1,5 yılda 321 TF'ye çıktı (garajda 40 kasa) ve büyüme katlanarak sürüyordu. Kasa kendini ~3 ayda ödüyordu; yer sınırı yoktu.

**Gerçek hesap (2022, yaklaşık):** 8 kartlı ikinci el kasa ~4–5 bin $, ~2,5 kW çeker. Türkiye'de konut elektriği ~2,6 TL/kWh (Eylül 2022) ≈ 0,14 $ → ~250 $/ay. RTX 3080/3090 kirası ~0,10–0,30 $/saat, doluluk ~%50, pazar yeri payı ~%15 → kasa başına ~350 $/ay. Net ~100 $/ay: kasa kendini 3 yılda zor öder.

**Değişenler:**
- **🗄️ Yer:** garaj 2 makine (babanın sigortası), Kadıköy 6, Maslak 20, Teknopark 60, Kampüs 150. Yer yetmeyen sipariş düğmesi kapalı. Sunucu sekmesinde `🗄️ 1/2 · Babanın garajı 2`.
- **🏭 Veri merkezi** (ofis dolunca açılır, Kaan bir kez söyler): kolokasyon kabini 🗄️ +4 · 3 bin $/ay (barındırma giderine eklenir); Depo veri merkezi 🗄️ +200 · 4 Mn $ · 16 hf; Veri merkezi kampüsü 🗄️ +2000 · 30 Mn $ · 30 hf.
- **Kira:** 1 ay 25, 6 ay 30 $/TF/ay (önce 50/65). SohbetGPT gününden sonra ×1,5 (önce ×3). Kasa kendini önce ~22, sonra ~18 ayda öder.
- **Madenci kasası notu** Sunucu sekmesini de açar. Deney 10b parmağı kaldırınca ilk yayından önce Sunucu'ya giden yol kapanmıştı.

**Sonuç:** aynı strateji garajda 2 kasayla sınırlı kalıyor ve başka gelir yoksa batıyor. Normal simülasyon değişmedi; yalnız "beklerken 1 ay kira" yolu 0'dan 4/12 iflasa çıktı.

**Deney 11b:**
- Sunucu sekmesi baştan yazıldı. Güç her yerde ⚙️/hf (1 TF = haftada ⚙️ 10); ekranda TF kalmadı.
- Sunucu payı 🧠 % / 👥 % olarak gösteriliyor, yalnız ilk yayından sonra.
- Bulut 2,5 bin $/ay (önce 6,5). Kendi kasan kendini buluta göre ~4 ayda, kurumsal kart ~1 yılda öder.
- Kurumsal kartlar (G100) TF başına kasadan 3 kat pahalı. Tek avantajları dar yere çok güç sığdırmak.


### Deney 12: aile, olay temposu, zar
**Sorun (oyuncu):** "Aile çok darlıyor. Olaylar oyunun başında üst üste geliyor ve çok kesiyor. 3–4 saatlik cezalar bir şey katmıyor. Zar atma kısmı anlaşılmıyor." Ayrıca "garajdan taşındık, 🔥 neden hâlâ −1?"

**Değişenler:**
- **🏠 Aile:** Normal tempo 🏠 −1 → 0 (yalnız mesai yorar). Ret seçenekleri daha az acıtır (ör. "Baba, şu an olmaz" −9 → −6, "Sonra arasam" −6 → −3). Garajda 24 haftada en düşük 🏠 26–35 → 51–57.
- **Saat:** olaylarda 🕐 8'den küçük etki kalmadı. Ya bir gün alır (🕐 −8) ya hiç almaz (kahvaltı, doğum günü artık yalnız 🏠).
- **Olay temposu:** en dışta yeni bir `weekTick` sarmalı. Kriz, kurtarma, yayın ve açılış olayları hemen gelir. Gerisi sıraya (`evB`) girer ve ancak iki hafta sessiz geçince biri gelir. Aynı hafta açılan şeyler Kaan'ın tek konuşmasında. İkilemler 3. haftadan başlar, en az 3 hafta arayla. Önceden kaybolan açılış notları (iş sırası, tempo) artık görünüyor. Sonuç: 24 haftada ~14–16 konuşma, haftada en çok bir.
- **Zar:** şansa bağlı seçenekte her sonuç bir satır: `⚄⚅ → 🗣️ +6 🔥 +4`, `⚀–⚃ → 🗣️ −15 🔥 −4`. Seçince gerçekten bir d6 atılır ve sonucu gelen yüz belirler (önizleme altı yüzü tek tek dener). İhtimaller altıda birin katlarına yuvarlandı (%60 → 4/6, %40 → 2/6). Animasyon: zar takla atar, ışık satırlar arasında gezip yavaşlar ve gelen yüzün satırında durur, sonra hikâye gelir (~2 sn, dokununca atlanır). İlk zarlı seçimde Kaan bir kez söyler.
- **🔥:** haftalık −1 yalnız garajda ("⏳ Garajda bir hafta daha"); taşınınca durur. Para bitmek üzereyken −2 her yerde.

**Yan etki:** ikilem azaldığı için garajda 🔥 daha düşük bitiyor; "1 kasa" ve "önce Minik" stratejilerinde iflas 1→3 ve 0→3 / 12.

### Deney 13: her paranın bedeli (ekonomi)
**Sorun (oyuncu):** "Rastgele bütün işleri yaparak, hiçbir karar vermeye gerek kalmadan inanılmaz para kasılıyor." Kuzen Mart 2027'de haftada 524 bin $ kazanıyordu: ücretli ürün, bütün araştırmalar, bir yayın.

**Ölçüm:** `tools/sim_ekonomi.js` (yeni): botlar 2–4 yıl oynar, para kaynakları ayrı sayılır. Dört bedelsiz kazanç vardı:
- Holdinge sunum 🕐 40 · 7,5 bin $ = 188 $/saat; öbür işler 11–16 $/saat. Ayrıca yan iş listesi her ay en iyi ödeyen işi zorla koyuyordu: sunum 2 yılda 16 kez, 108 bin $.
- Ücretli fiyat her durumda en iyisiydi: ücretsiz+Pro kitlesinin %32'si 6 $ ödüyordu. Aynı ürünün geliri ücretsiz+Pro'nun 4,4 katı.
- Kullanıcı başı sunucu yükü neredeyse sıfırdı; gelir büyürken gider büyümüyordu.
- Pazar kendiliğinden ×45–147 büyüyor, ürün çıktığı günkü puanıyla para basmaya devam ediyordu.

**Değişenler** (hedefler `design/balance/ekonomi.md`):
- Yan iş: sunum 🕐 80 · 2,4 bin $, holding 4,8 bin $, banka botu 9 bin $, belediye 20 bin $, telekom 60 bin $. Saat başı 11–16 → 30 → 40–45 $. En iyi iş artık her ay garanti gelmez.
- Ücretli ürünü ücretsiz+Pro kitlesinin %6'sı alır: iki fiyat aşağı yukarı aynı parayı getirir (Mart 2027: 70 / 84 bin $/hf). Ücretsiz+Pro 13 kat kullanıcı getirir ama 13 kat makine ister.
- Kullanıcı başı makine yükü ×4 (bulutta ~0,25 $/👥/ay).
- Ürünün puanı rakip ilerledikçe erir: çıktığı gün en iyi rakip 52, bugün 60 ise ×0,87. Güncelleme yeniden hizalar.
- Model API'si kullanıcı başı 0,35 → 1,5 $.

**Sonuç (4 yıl, 12 oyun):** odaklı oyuncu 13,8–22,6 Mn $ yerine 61–222 bin $; rastgele oyuncunun yarısı batıyor (önce 0–1/12). Perde 1 (ilk 24 hafta) iflasları aşağı yukarı aynı; sunum 16. haftadan sonra geldiği için SohbetGPT gününe yan işle gelenlerin kasası biraz düştü.

**Simülasyon hatası:** botlar seçeneğin `req` şartına bakmıyordu ("Hala'yı ara +8 bin $" dört kez seçiliyordu). `sim_perde1.js` de düzeltildi.

### Deney 14: tasarım raporu, yönetim kademesi, mevsim sahneleri (v0.10.1, 18.12.2026)
Deney 13'ün üstüne eklendi. Deney 12'nin aile, olay temposu ve zarı, Deney 13'ün ekonomisi, iPhone şakası, çubuklar, haftalık kasa metni ve 40 saat düzeni olduğu gibi kaldı.

**Tasarım ve test raporundan düzeltilenler:**
- Kredi ve her eylemden sonra kayıt; sekme kapanırken de kayıt. Yarım kalan olay yeniden yüklemede geri gelir. Çift dokunma bir kez sayılır.
- `d_kahvalti` artık hiçbir işte boş satır göstermez.
- Olay seçeneklerinde sayıya dökülmeyen etki "—" yerine seçeneğin kısa açıklamasını gösterir.
- Hala sorusu 0. haftada gelmez. Yorumlarda aynı isim iki kez çıkmaz, puan kutusunun adı "Oyun puanı".
- Ürün geliri yalnız hizmet verilen kullanıcıdan gelir. Gelir ve gider haftalık birikir, ay sonunda kesilir: 8. haftadaki kira ve 4. haftada kapatılan bulut eksik hesaplanmaz.
- Teşvik, evrak işi bitmeden ödenmez.
- 320–419 px telefonda saat ve kasa kutuları ikinci satıra iner.
- Aylık rapor ile kısa not üst üste binmez (bildirim sırası).
- Sunucu sekmesindeki teslim süresi, siparişin gerçek süresini gösterir (SohbetGPT gününden sonra ×1,5 dahil).
- Yardım, ilk üründen önce tek odak ister.
- Cumartesi sahnesinde madenci kasası yoksa baba uzatma kablosunu sorar.

**Arayüz taslağından:** Inter ve Space Grotesk yazı tipleri, yeni renkler, 620–899 px arası iki sütun, kasa kutusuna dokununca 📅 ödeme takvimi (önümüzdeki dört hafta, ay sonu faturası, kaç hafta yeteceği). Üst şerit Deney'deki gibi `±$/hf` gösterir; "kaç hafta yeter" yalnız takvimde.

**Yönetim kademesi (Tiyee: "işe almayla uğraşmayım"):** sen CEO'sun. Ekip sekmesinde 5 koltuk: İK (2 çalışan), CTO (3), COO (3 + model), CPO (4), CMO (4). İK her ay plana göre 1–2 kişi alır, para 6 ay yetmeyecekse almaz. CTO kendi ekibine %15 güç verir ve araştırma boşsa en ucuzunu başlatır (SohbetGPT gününden sonra). COO bulut kiralar ya da bırakır. CPO tasarım +%15, bakım −%20. CMO tanıtım +%25. Maaşlar zamanla artar.

**Mevsim sahneleri:** SohbetGPT gününden sonra, ikilemler bittiğinde 16 kısa sahne. Deney 12'nin olay sırasına girer: sırada bekleyen olay varken yenisi seçilmez. Aynı kişi ya da iki duygusal sahne art arda gelmez, aralarında en az 3 hafta var. Etkiler `eff()` ile çubuklara işler. 3–6 hafta sonra yanıt gelir: aileden gelen aile grubuna, diğerleri 💬 Mesajlar'a. Yeni kişiler: Mehmet Abi, Selin (muhabir).

**İlk iflasta garaja dönüş:** 3 ay eksi kasadan sonra bir kez (acil olay, sıra beklemez): kasa 4,8 bin $, borç 0, pay %40, ekip, kira ve ek makineler gider, modeller ve ürünler kalır. İkinci iflasta oyun biter.

**Kayıt:** anahtar `agi_v9` kaldı; eski kayıtlar yeni alanlar eklenerek açılır.

**Sonuç:** `tools/sim_perde1.js` ve `tools/sim_ekonomi.js` önceki sürümle aynı aralıkta (rastgelelik farkı kadar). life.js ve mgmt.js yüklü ek simülasyonda iflas sayısı garaja dönüş yüzünden azaldı.

**Yapılmayanlar:** raporun P2-14 önerisi (iPhone şakasını "Banka uygulaması bakımda" gibi geri alınabilir bir şakayla değiştirmek) uygulanmadı; Siyabend'in şakası kaldı. Gerçek tarayıcı ve cihazda görsel kontrol yapılmadı.

### Deney 15: arayüz taslağı oyunun görünümü oldu (v0.10.2, 18.12.2026)

Tiyee: "Ama görünümü vs hiç değişmemiş", "Belgedeki şeyleri tamamen yap". AGI-Arayuz.html'in görünümü oyuna taşındı, mekanik ve hikâye Deney'in aynısı.

- Yeni dosya `js/taslak.js`, en son yüklenir. `?eski=1` eski görünümü açar. Siyabend'in dosyalarından hiçbiri silinmedi.
- Üst çubuk: mor eğik logo, şirket adı ve tarih, kasa ve aylık fark (`/ay`, raporun 5. sayfası), zil (gelen kutusu ve aile grubu tek pencerede).
- Aile, İtibar, İnanç tek beyaz şeritte, kalp, yıldız, ateş simgeleriyle.
- Beş sekme, çizgi simgeler: Ofis, Proje, Ekip, Kasa, Dünya. Sunucu kartları Proje'nin içinde (raporun 10. sayfası).
- Kartlar taslaktaki beyaz kutular, başlıklar küçük büyük harf etiket. Mor ana düğme. Kararlar alttan açılan sayfa.
- Garajdayken ofis sahnesi taslağın gün batımı çizimi, "Babanın garajı" etiketiyle.
- Yerleşim: telefonda tek sütun, 620 px üstünde iki sütun (1,15 / 1), 1000 px üstünde menü solda, yatay telefonda menü solda ve hafta düğmesi sağ üstte.
- Kasa sekmesinde "Kullanılabilir para", son ayların kasası ve sonraki hesap kesimi. Proje'de talep, hizmet alan ve kapasite.
- Doğum günü sahnesi raporun 22. sayfasındaki metinle, dört hafta sonra babadan mesaj, yedek anahtar sahnesi o kararı hatırlar.
- iPhone şakası (P2-14): sahte iflas yerine "Banka uygulaması bakımda", geri alınabilir.
- P1-06: ilk model tavanı yalnız kalite 10'un altındaysa, 3,8. Yayın ekranında "Yorum ortalaması" ayrı satır.
- P1-12: ay raporu çıkarken haftalık not ayrı bildirim olarak gösterilmez.
- index.html'deki bütün js ve css bağlantılarına `?v=0.10.2`: tarayıcı eski dosyayı tutmaz.

### Deney 16: arayüz taslağı birebir (v0.10.3, 18.12.2026)

Tiyee: "Benim belgedeki ilettiklerim daha farklı ve orada garaj veya ofis görünümü vs. Ve daha açık renkler", "sunucu kısmının bulunduğu ekranı da getir". AGI-Arayuz.html'in CSS'i, renkleri, yazı tipleri, kutu yapısı ve garaj çizimi ekran ekran oyuna kondu. Mekanik Deney'in aynısı.

- Yeni dosya `js/arayuz.js`, taslak.js'ten sonra yüklenir. `?eski=1` eski görünümü açar. Siyabend'in dosyalarından hiçbiri silinmedi.
- Her zaman açık renk: cihaz koyu modda olsa da taslağın kâğıt beyazı (#f6f5fa), mor (#5543d6), mürekkep (#252039).
- Ofis taslaktaki gibi: solda garaj sahnesi (sonraki ofislerde oyunun ofis çizimi aynı çerçevede), altında Aile, İtibar, İnanç; proje kutusu ("İlk modelin", makine eğitimi x / y işlem, ✓ Araştırma ✓ Mühendislik, Ayrıntı); kurucunun saati; önündeki dört hafta. Sağda ana düğme, aile mesajı, çalışma tempon, nakit planı, Kaan Hoca'nın notu.
- Sunucu yine kendi sekmesinde (altı sekme). Başında taslağın sunucu kutusu: eğitim hızı, talep, hizmet alan, kapasite.
- Proje "Atölye · Projeler", Ekip "Kurucu ve ekip · Kim ne yapıyor?" (kurucu kutusu ve tempo), Kasa "Aylık görünüm · Kasa" (kullanılabilir para, gider kalemleri, sonraki hesap kesimi), Dünya "Kararlar ve haberler · Dünya" (sağda gelen kutusu).
- Yüz çizimleri taslağın portreleri (aile, Kaan, kurucu). Oyunun diğer kartları taslağın beyaz kutularıyla aynı görünümde altta duruyor.
- Kendi dosyam js/tema.js (tema seçici denemesi) silindi, hiç yayına çıkmadı.

**Taslaktan farklar:** altı sekme (Sunucu Tiyee isteğiyle ayrı); ana düğme oyunda zamanı başlatır ve durdurur, taslaktaki gibi haftayı tek tek ilerletmez; "Haftanın sorusu" kutusu yok, oyunda kararlar olay olarak gelir; ölçüler yalnız Ofis'te görünür (taslaktaki gibi).

**Sonuç:** qc12 (qc11'in 6 sekmeli hali) 37/37 geçti, jsdom'da altı sekme 360, 800, 1200 px'te hatasız çizildi. Gerçek tarayıcı ve cihazda görsel kontrol yapılmadı.

### Deney 17: sonsuz oyun, dünya akışı, Cem CTO, ikinci bölüm (v0.11.0, 18.12.2026)

Tiyee: "karakterlerin yorumları, haberler … yorum haber havuzunu yap", "oyun çok uzun sürsün sonsuz gibi", "cem cto yeni ofis ona göre görünüm", "oyun hiçbir türlü bitmesin … güvenlik, vergiler, özerklik … 2. parkında AGI'yi geliştirdikten sonra menü UI tamamen değişsin". Hikaye planı: `design/hikaye-uzun.md`. Görünüm v0.10.3'ün aynısı; Siyabend'in dosyalarından hiçbiri silinmedi.

- Yeni dosyalar: `js/dunya_veri.js` (havuz), `js/dunya.js` (motor), `js/perde2.js` (ikinci bölüm motoru) mgmt.js'ten sonra; `js/ofis_ciz.js`, `js/akis.js`, `js/perde2_ui.js`, `js/erisim.js` arayuz.js'ten sonra.
- Çağlar 2022–2029, sonra sonsuz mevsimler (çılgınlık, düzeltme, kış, bahar; her turda bir şok). Çağa göre haber havuzu, 117 sabit ve 27 üretilen Y paylaşımı, 10 şok, 12 haber şablonu, oyuncunun hamlelerine tepki (tur, taşınma, yönetici, kullanıcı eşikleri, kriz, rakip sürümü).
- Yeni parodi kişiler (Berk, Nurten, Vesta, Bakan, Ahmet, Teyze) ve herkese profil: kısa biyografi, üç özellik, söz. Gerçek ad ve fotoğraf yok.
- Dünya sekmesi akış oldu: akşam bülteni (Pelin Manşet), süzgeçler (Hepsi, Haberler, Y, Aile, Mesajlar, Sen), beğeni ve paylaşım sayıları, "Kim kimdir" şeridi, kişi kartı. Zil sayıyı gösterir; Gelen kutusu aile, mesaj, senden bahsedenler ve önemli haberler.
- Cem CTO: ofise geçince ya da ekip büyüyünce "Balkonda bir teklif" sahnesi. Kabul edersen Cem CTO koltuğunda, kendi yüzüyle.
- Ofis çizimleri: Kadıköy (tuğla duvar, vapur), Maslak (cam cephe), Teknopark (sunucu odası), Kampüs (avlu, asma kat, LED duvar). Masalar çalışan sayısıyla dolar, sunucu ışıkları makine sayısıyla yanar, tahtadaki yazı çağa göre değişir. Sahnenin altında yönetim koltukları: CEO sen, CTO, COO, CPO, CMO, İK.
- İkinci bölüm: model 2029'dan sonra 55, ya da 65 puana gelince AGI ilanı. Menü tamamen değişir (Merkez, Güvenlik, Devlet, Yerleşke, Şirket, Dünya), renkler buz beyazı ve camgöbeği. Güvenlik bütçesi ve saldırılar, %24 vergi (öde, pazarlık, ertele; borç, faiz, haciz), bağış ve halkla ilişkiler, yerleşke (Karadeniz, Konya, yörünge; 4 aşama), özerklik (ambargo, tanınma), bitmeyen büyüme (12 tesis, sonra evreler), AGI'nin istekleri. `?perde2=1` doğrudan ikinci bölümü açar.
- Ekonomi: geç oyunda bulut tek seferde ihtiyaç kadar alınır (COO da öyle), fiyat endeksi 2029'dan sonra düşer, 20 milyon kullanıcıdan sonra pazar doyar, destek ve altyapı gideri, düzenleme harcı, yatırımcı payı, ikinci bölümde güvenlik, vergi, faiz ve yerleşke hizmetleri. Kasa sekmesi bu kalemleri gösterir.
- Belgeden: duygusal sahnede puan sesi ve kutlama yok; pencere kapanınca odak açan düğmeye döner; Esc pencereyi kapatır; boşluk tuşu haftayı yalnız pencere ve konuşma kapalıyken ilerletir.

**Sonuç:** `tools/sim_uzun.js yil 1040` ile 22 yıllık oyunlar (tohum 1, 7, 99, 5) hatasız, NaN yok, ikinci bölüm 2032–2035 arası açılıyor, oyun 2044'e kadar sürüyor. 22 yılda 735 haberin 490'ı, 1300 Y paylaşımının 560'ı farklı. İflas oranı Deney 16'yla yakın. jsdom'da qc17 (yeni) ve qc12 hatasız. Gerçek tarayıcı ve cihazda görsel kontrol yapılmadı.

**Yapılmadı:** belgedeki ilk ekranda üç hedef, Kaan'ın tek ipucu kuralı ve sayfa 27 önerileri.

### Deney 18: yeniden test raporu, meclis ve yeni kurulum (v0.12.0, 19.12.2026)

Tiyee üç dosya gönderdi: AGI-Yeniden-Test.pdf (17 sayfa), AGI-Meclis.html, AGI-Kurulum.html. "Bunlara göre düzenle, detaylıca bak." Görünüm v0.11'in aynısı; Siyabend'in dosyalarından hiçbiri silinmedi.

- Yeni dosyalar: `js/meclis.js`, `js/deney18.js` (perde2.js'ten sonra), `js/deney18_ui.js`, `js/kurulum.js` (erisim.js'ten sonra).
- P0 Kurulum (sayfa 01–05): AGI-Kurulum.html'deki kurulum oyuna alındı. Açılış ekranında baba "Arabayı nereye park edeyim?". İki adım: kurucu (6 karakter, 6 ten, ad) ve şirket (8 logo, 8 renk 4 × 2 ızgarada, canlı önizleme). Geri dönünce seçimler korunur. Oyunu bir kez bitirene geçmiş seçimi de orada.
- P0 Vergi (sayfa 10): vergi her hafta aynı matrahla birikir. Ertelenen pay haftalık birikip ay kapanışında bir kez borca yazılır; ay içinde politika değişse de toplam anapara aynı (ÖÖÖÖ, EEEÖ, ÖEEE, EEEE hepsi aynı). Güvenlik matrahı düşürmez.
- P0 Yeniden başlama (sayfa 12): garaja dönüşte ikinci bölüm kapanır, eski yerleşke bağımsız komşu olur, yeni şirket eski faturayı taşımaz. İkinci ve sonraki iflasta oyun bitmez: eski şirket arşive yazılır (ad, aile/itibar/inanç, çözülmemiş bir söz), yeni adla sıfırdan kurulur. 8 hafta sonra eski yerleşke hizmet almak ister.
- P1 Tempo (sayfa 06): öğretici notlar zamanı durdurmaz, Ofis'te "Yeni açılanlar" kartında bekler. İlk 20 haftada sıradan olaylar en az 4 hafta arayla gelir, çeyrek bülten durdurmaz. İş bitişi, araştırma ve teslimat sıradaki iş başladıysa durdurmaz; model hazır yalnız ilk modelde durdurur. 100 başlangıçta duran hafta ortalaması 16,0'dan 8,0'a indi (rastgele oyuncu), odaklı oyuncuda 4,2.
- Metin (sayfa 07): Kaan'ın ilk konuşması 2 replik, 106 karakter. İlk model, ilk kötü yorum ve heyet metinleri rapordaki gibi.
- Bildirim (sayfa 07): aynı konudaki not 4 hafta içinde yeniden açılır pencere olmaz; karar penceresi açılırken sıradan notlar bekler, sonra tek özet gelir.
- Ses (sayfa 08): yazı tek seferde, harf başına bip yok. Seçim 494 Hz, sahne girişi 587 ve 880 Hz, uyarı 330 ve 247 Hz. Duygusal sahnede müzik kısılır, kapanınca geri gelir.
- AGI sonrası (sayfa 09, 11, 12): Devlet'te "Bu ay beklenen nakit" kartı (güvenlik, vergi, diğer gider). Güvenlik seçimlerinde "Bu ay bütçen X azalır"; iki ay kalede kalınca kademe düşürme önerisi. Özerklikte üç aylık tahmin (bugünkü gibi, özerk, özerk ve ambargolu). Özerklik vergi borcunu silmez, 6 aylık ayrılık taksiti olur. İnşaat ve büyüme haftalık biter (14 hafta 14 haftada). Ambargo "ay" olarak yazar. Bakanın portresi 54 px.
- AGI açıklaması gerçek bir tercih: "AGI'ye ulaştık" ilk müşteri sözleşmesi getirir; "Henüz değil" 4 hafta bağımsız test, bir hata bulunur, puan +1.
- Meclis (AGI-Meclis.html, sayfa 14–16): ikinci bölümde 8 haftada bir yerleşke meclisi. Altı sahne (Bakan Yardımcısı, Vesta, Anne, AGI, Baba, Belediye), üçer seçenek, bedel önceden görünür, sonuç 8 hafta sonra mesaj olarak gelir. İlk iki sahne tanışma sırası, torba bitmeden aynı sahne gelmez, son iki sahne yeni turda dışarıda. Halk 35 altında Belediye, güvenlik 35 altında Vesta öncelikli. Olağanüstü yetki 4 hafta sonra geri gelir (devret, tazmin et, hesap ver). Merkez'de meclis tutanakları. Yeni kişiler: AGI (ışıklı çekirdek yüzü), Belediye temsilcisi.
- Karakter rehberi (sayfa 15): Baba "Giriş kartı almışsın. Benim anahtar artık neyi açıyor?" yerleşke bitince. Kaan AGI'de "Kırk yıl bekledim. Şimdi kırmızı kalemi kime vereceğiz?". Bakan'ın denetimini kabul edersen 4 hafta sonra kartviziti yan masada. AGI önce adını, sonra söz hakkını, en son kendi kaydını silme hakkını sorar.
- Seçenek önizlemesi ikinci bölümde 👥 🛡️ 🏛️ çiplerini de gösterir (hafta_ui.js fxDiff/fxOne).
- Sunucu sekmesinde dört cümle: talep, "her 100 isteğin kaçına yetiştik", ayrılan, işletme.

**Sonuç:** qc18 (yeni, 27 madde), qc17 ve qc12 jsdom'da hatasız. sim_uzun yil 1040 tohum 1, 7, 99 hatasız, NaN yok. Gerçek tarayıcı ve cihazda görsel kontrol yapılmadı.

**Yapılmadı:** bekleme listesi büyüme kuralı (rapor da "test etmeden ekleme" diyor), markalar için çizgi simgeler, video ve WAV ses paketi (raporla gelmedi), uzun vadede dönem kişilerinin değişmesi.

**Sonradan (23.12.2026):** iPhone iflas şakası kaldırıldı. Tek seferlik bir şakaydı; Deney 18 hafta ilerlemesini yeniden yazınca zaten çalışmıyordu.

### Karar penceresinde çubuklar (v0.12.1, 23.12.2026)

Siyabend: "eventler çıktığında aile itibar inanç gibi metrikleri göremiyoruz". Deney 16'da çubuklar Ofis kartının içine girince olay penceresi üstlerini örtüyordu.

- Pencerenin başlığı altında üç çubuk (ikinci bölümde altı). Yalnız seçim olan ya da çubuk değiştiren olayda görünür. Sayı eskisinden yenisine sayar, artan yeşil, azalan kırmızı. Zarlı seçimde sonuç zar durmadan belli olmaz.
- Penceredeki çipler Ofis'teki kalp, yıldız, ateş simgeleriyle yazılır.
- Karartma üst şeridin hemen altından başlar. Seçeneklerdeki mini zarların dağılan noktaları ve okunmayan unvan yazısı düzeldi. Yatay telefonda sahne kısaldı.

### Çubuklara his (v0.12.2, 23.12.2026)

Siyabend: "aile itibar falan değişince hiç bi juice yok belli olmuyor o".

- **Kazanç:** simgeler sonuçtaki `+10`'dan kopup çubuğa uçar. Her varışta sayı ve çubuk artar, nota yükselir; sonunda büyük `+10`, halka ve kısa akor.
- **Kayıp:** tek darbe. Çubuk titrer, simgeler dökülür, kaybedilen kısım kırmızı iz bırakıp erir; Android'de telefon titrer. 25'in altına düşerse çubuk üç kez kırmızı yanar.
- **Ölçek:** simge sayısı, ses ve sarsıntı etkiyle büyür; 10 ve üstü kayıpta pencere sarsılır. Birden çok çubuk sırayla oynar, en uzunu iki saniyeyi biraz geçer, beklemeden Tamam'a basılabilir.
- **Ofis şeridi:** haftalık değişimler de oynar (sessiz). Başka sekmedeyken olan değişim Ofis'e dönünce görünür.
- Duygusal sahnede ses ve uçuşan simge yok. "Hareketi azalt" açıksa sayı doğrudan değişir. Net kayıpta kurucu artık gülmez.

---

## Prototip: Üç fırtına (`deneme/firtina/`)

**Soru:** Çekirdek döngü "iş seç, bekle" yerine "kaynağı nereye koyayım, ne zaman çıkarayım" olursa tutar mı?

Asıl oyundan ayrı, atılabilir bir prototip. Yazılmış olay yok: çökme, sıra, eskime ve kullanıcı kaybı üç mekanikten doğar. Ayrıntı ve ölçümler `deneme/firtina/README.md` içinde.

**Sonuç:** İkisi de beğendi. Ama makine almak ve işe almak asıl oyunun başka mekanikleri, burada kullanılamaz.

## Prototip: Ne okursa o olur (`deneme/okut/`)

**Soru:** Model geliştirirken tek karar "sıradakini okut ya da yayınla" olursa tutar mı?

Makine ve çalışan yok. Model ne okuduysa ona dönüşür: aklı, kişiliği ve başına gelecekler okuduklarından doğar. Ayrıntı ve ölçümler `deneme/okut/README.md` içinde.

**Sonuç (1. sürüm):** Eğlenceli bulundu. Ama "böyle kombolar falan bir şeyler yok, arkasındaki mantık tam anlaşılmıyor". Gizli çiftler vardı fakat her oyunda rastgele değişiyordu; çözülecek mantık yoktu.

**2. sürüm:** 19 sabit ve anlamlı kombo, bilmece gibi ipuçları, oyunlar arasında kalan Kaan'ın defteri. Aynı tipi tekrar çıkarınca insanlar bıkar.

**Sonuç (2. sürüm):** "komboların verdiği ödüller pek anlaşılmıyor. bir de bu kısımda hiç dark pattern kullanmıyoruz". Ödüller "büyüme ×1,35" gibi çarpanlardı, ödendikleri an görünmüyordu ve yeni kombo eskisini siliyordu.

**3. sürüm:** Kombolar birikir, ödül "10 yerine 14 kişi" diye gösterilir, yayında her kombo payını sırayla öder. Bir daha oynatan dürüst kancalar: rekor, boş kareler, yarım kalan ipucu.

**Sonuç (3. sürüm):** Henüz oynanmadı.

## Prototip: Ağaç ve kombolar (`deneme/agac/`)

**Soru:** Araştırma ağacı puan yerine yeni kart ve yeni hamle verirse, "bugünkü modeli mi beslesem, yarınki hamleyi mi açsam" sorusu eğlenceli olur mu?

`deneme/okut` üstüne kurulu. Haftan tek işe gider: okut, ağaca çalış ya da yan iş yap. 11 konu, 34 kombo, altı kartlık raf. Üst üste okutulan şey bayatlar. Ayrıntı ve ölçümler `deneme/agac/README.md` içinde.

**Ölçüm:** Üç daldan her biri ağaçsız oyundan daha yükseğe çıkıyor. Önce bütün ağacı açmaya çalışan geriliyor.

**Sonuç:** Henüz oynanmadı. Asıl oyunun kodu değişmedi.

**Sonuç (oynanmadan, storyboard üstünden):** "Şu an hazırladığım kısmı beğendik. Burası veri hazırlama kısmı için." Okuma ve kombolar oyunun ilk evresi oldu; eğitim ayrı bir evre olacak.

## Prototip: Veri ve laboratuvar (`deneme/lab/`)

**Soru:** Veriyi hazırlamak ile modeli eğitmek iki ayrı ama bağlı karar olabilir mi? İlk modelden sonra yenisini kendi modellerin agent olarak geliştirirse sunucu kararı eğlenceli olur mu?

Veri evresi bir yol çizer, laboratuvarda model o yolu yürür. Her sunucuda modelinin bir kopyası çalışır: ya müşteriye bakar ya yenisini geliştirir. Bir insan üç agent gözetir, başıboş kalanın yaptığı şüphelidir. Agent'ın karakteri çalışmasını belirler. Ayrıntı ve ölçümler `deneme/lab/README.md` içinde.

**Ölçüm:** Aynı an dört farklı ekiple denendiğinde (420 karar) en iyisi yüzde 64 gözetilebilen kadar, yüzde 28 daha az, yüzde 7 daha çok agent. Kararların yarısında eski bir model yenisinden daha iyi agent. Orta acemi bot yüzde 46 ayakta kalıyor.

**Sonuç:** "tamam fikir güzel ama uygulamada çok karışık olmuyor mu". Laboratuvarda sekiz şey birden takip ediliyordu. Kaldırıldı; eski modelin çalışması fikri kaldı.

## Prototip: Bir hafta daha (`deneme/dongu/`)

**Soru:** Oyuncu her hafta "bir hafta daha mı, yeter mi" diye gerçekten tartıyor mu? ("bir tane daha okutsam'ın şu an bir gerilimi yok")

Her hafta tek karar: masadaki üç şeyden birini okut, yan iş yap ya da yayınla. Okutmak akıl verir, bazısı zara kırmızı yüz ekler. Kırmızı gelirse model kafayı yer ve yayınlanmamış her şey gider. Şirketin aldığı her şey bu kararı değiştirir. Ayrıntı ve ölçümler `deneme/dongu/README.md` içinde.

**Ölçüm:** Hiç riske girmeyen ve gözü kapalı oynayan bot hiç ayakta kalamıyor, duruma göre tartan yüzde 78. Eski prototipte bir tane daha okutmak anların yüzde 82'sinde kazandırıyordu; burada en iyi hamle yüzde 62 okut, 25 yan iş, 13 yayınla.

**Sonuç:** Henüz oynanmadı. Asıl oyunun kodu değişmedi.

**Oyuncunun sözü:** "Bu oyun benim istediğim gibi olmuyor." Zarlı döngü tycoon'dan uzaklaşmıştı. Kaldırıldı.

## Prototip: Şerit (`deneme/serit/`)

**Soru:** Oyunun bütün parçaları tek bir yerde buluşabilir mi? ("bu mekaniklerin hepsi ortak noktada nasıl buluşacak")

Eğitim, modelin yediği bir boncuk dizisi. Boncuğun değeri akıl, rengi karakter. Veri rengi, sunucu uzunluğu, çalışan kuralı, olaylardaki seçimler de gelen teklifleri belirler. Şerit üç kez durur, şirketten gelen üç tekliften biri seçilir. Müşteri tek rengin parasını verir, bütün akıl itibara gider.

**Ölçüm:** İlk kurguda en büyük sayı neredeyse hep en çok parayı veriyordu (anların yüzde 97'si), ikilem yoktu. Müşteri baştan seçilince bu oran yüzde 72'ye indi. Üç olaydaki seçim değişince ortaya başka bir şirket çıkıyor: bir yolda modellerin yüzde 85'i ukala, öbüründe yüzde 58'i efendi. Ayrıntı ve zayıf yerler `deneme/serit/README.md` içinde.

**Sonuç:** "tam anlamadım kral mantığını. oyun başta tam göstermiyor da gibi. bir de yeterince juicy değil". İlk model elle oynanan bir öğreticiye çevrildi, his baştan yapıldı. İkinci tur: "oyunun core eğlenceli bence artık. bunun üstüne mekanik inşa etmek daha keyifli olabilir". Puan anlaşılmıyordu, rakiple yan yana gösterildi. Üstüne açılıp kapanan üç mekanik kondu: kaynaşma, damak tadı, göz koyan rakip; hepsinde boncuklar elle taşınıyor. Üçüncü tur: "hep bizi turuncu morla başlatıyor. bu sebeple oyunda turuncu veya mor gitmek zorunda kalıyoruz", "mavi ve pembenin hiçbir olayı yok neredeyse", "tokenlerin base değerlerini çok arttıramadığımız için bir yerden sonra çok takılıyoruz". Oyun artık dört renkten birini seçerek başlıyor, 20 kişilik havuzdan her modelden sonra üç aday geliyor, her rengin kendi huyu var (mavi kalıcı büyür, pembenin beşincisi final), boncuğun değeri satın alınıyor. Oynandı: "oyunun bütün ekonomisini bozmuşsun, 7. modelde 200-300 milyon dolar kazanıyoruz". Haklı: müşteri boncuk başına sınırsız ödüyordu, ölçen bot da elini kullanmıyordu. Müşterilere bütçe geldi (dolunca gerisi yalnız akıl), ölçüme elini kullanan oyuncu eklendi. Bütçe de tutmadı: "hangi oyunda böyle bir tasarım gördün", "maviyi ve Suat'ı alıyoruz oyun bitiyor", "kafa yormalık bir şey kalmamış", "ilk hali bayağı eğlenceliydi". Ders: sorun paranın büyüklüğü değil, akılla paranın aynı sayı olması ve çalışanların hep kendi rengini büyütmesiydi. Tavan kalktı, müşteri sayı her katlandığında bir kez daha ödüyor; çalışanlar yeniden başka boncuğa iş yapıyor (mavi yükler, mor katlar, pembe patlatır); kalıcı kendini büyütme kalktı. Katlandıkça ödeme de tutmadı: "batch yaptın para kazanma olayını". Para ilk sürümdeki gibi boncuk boncuk akıyor. Ders: denge için oyuncunun kazancına dokunma, büyümenin bedeline dokun; patlamanın kaynağı aynı boncukta çarpışan çarpanlardı, artık toplanıyorlar. Bu hali henüz oynanmadı. Asıl oyunun kodu değişmedi.

---

## Deneme: Nesil (ana oyunun yeni çekirdeği için)

**Soru:** Ana oyunda bir kez iyi oynayan sonsuza kadar kazanıyordu, seçimlerin ağırlığı yoktu. Çözülen durumun her nesilde bozulduğu bir çekirdek düşündürür mü?

Makineler ya müşteriye ya eğitime çalışır. Yeni nesli kim çıkarırsa çıkarsın eski modeller ölür, rakibin tarihi bilinmez. Kod ve kurallar `deneme/nesil/` altında, ana oyuna dokunmaz. Araştırma dayanağı: `reports/Tycoon oyunlarının çekirdek mekanikleri.md`.

**Botlar:** gelişigüzel oynayan %0–1, en iyi tek formül %10–27, duruma bakan %59–82 kazanıyor.

**Karar:** Bekliyor, kullanıcı oynayacak.
