# İş modeli

Durum: kararlar sohbette verildi, `deneme/is-modeli/` altındaki tahtada deneniyor. Ana oyuna (`js/hafta.js`) henüz taşınmadı. Sayılar deneme sayısıdır.

## Oyuncunun bildiği beş kural

1. Haftada 🕐 40 saatin var.
2. Her işin bir büyüklüğü var. Saatlerin o an çalıştığın işi doldurur.
3. Olaylar saat alır ya da verir, karşılığında çubuklar oynar.
4. Makine senden ayrı çalışır (⚙️).
5. Makine modeli eğitirken modele koyduğun araştırma saati kaliteyi belirler.

## İş

- **İş**, belli miktarda emek isteyen bir kalemdir: "Veri seti 🛠️ 240".
- **Bir kişi aynı anda tek işte çalışır. Bir işte istediğin kadar kişi çalışabilir.** Haftalık işleri toplanır. Kişi sınırı ve azalan verim yok (oynayarak denenecek).
- İki tip iş var:
  - **Sipariş** (veri seti, yan iş, ürün, kurucu işleri): barı dolunca biter. Yan işte son tarih geçerse ödeme düşer.
  - **Proje** (model): süresini makine belirler. O sürede biriken araştırma kaliteyi belirler. Yayın oyuncunun kararıdır.

## Saat ve çalışanlar

- Kurucunun enerji çubuğu yok; onun kıt kaynağı zamandır. Üç çubuk: 🏠 ev, 🗣️ dünya, 🔥 sen. Para çubuk değildir.
- **Tempo** kurucunun saatiyle evi arasındaki takastır: Rahat 🕐 32 · 🏠 +3, Normal 🕐 40 · 🏠 −1, Mesai 🕐 50 · 🏠 −8 her hafta.
- **Çalışanların enerjisi var** (Game Dev Tycoon'daki gibi). Avatarın altında küçük bir çubuk: yeşil, sarı, kırmızı. Çalıştığı hafta ⚡ −7, boştayken +10. ⚡ 25'in altında yorgun: katkısı %60'a düşer (avatarda 😮‍💨, sayı kırmızı, kişi kartında `160 → 96/hf`). **Tatil** 1 hafta: o hafta çalışmaz, dönünce ⚡ 100.
- Bir çalışanın üç özelliği var: dalı (🛠️ mühendislik, 🔬 araştırma), haftalık işi (tek sayı) ve maaşı. Herkes yalnızca kendi dalındaki işe girer: araştırmacı modele, mühendis veri, ürün ve yan işe. Kurucu her işe girer. ("Başka dalda yarı sayılır" kuralı denendi, anlaşılmadığı için kalktı.)
- Yetenek o sayının kendisidir ve o dalda çalıştıkça büyür (40 olur 42). Siparişte işi hızlandırır, projede kaliteyi artırır.
- Ekranda yalnızca sonuç görünür: `Veri seti 240 · haftada 60 · 4 hafta`. Her seçim sonucunu aynı birimle önceden gösterir.

## Olaylar

- İş dışındaki her şey o haftanın saatinden yer: `Podcast: 🕐 −8 · 🗣️ +10`.
- Mesai saat ekler, bedeli evdir: `Bir gece daha: 🕐 +10 · 🏠 −8`.
- Bir olay yalnızca şunları yapabilir: bu haftanın saatini değiştirir, bir bara sayıyla ekler ya da çıkarır, iş ekler ya da kaldırır, çubukları ve parayı oynatır.

## Diğer mekanikler işe dört kapıdan dokunur

| Kapı | Kim dokunur |
|---|---|
| Üretim | Saat (olaylar, mesai), çalışanlar, makine |
| Gereken miktar | Model boyutu, veri kaynağı |
| Ödül | 🗣️ İtibar (yan iş ödemesi), araştırma (model puanı), rakibin puanı (gelir) |
| Erişim | 🗣️ İtibar (hangi işler gelir), 💰 para (makine, maaş), model puanı |

## Uzun vade (yön notları)

- Şirket büyüyünce de yalnız kurucunun yapabileceği işler vardır (yatırım turu, işe alım, savunma). Kural aynıdır: 40 saat, iş büyüklüğü, tek iş. Saatin değeri bu işlerin ödülünden gelir; ödüller şirketle büyür.
- Zenginleştikçe saatini parayla geri alırsın (avukat, yönetici).
- Atama şirketle kabalaşır: önce kişi kişi, sonra ekip ekip.
- 🏠 hep aynı 40 saatle takas edilir.

## Bilinen açık sorular

- İki zaman birimi (saat ve hafta) oynarken karışıyor mu?
- "Herkesi tek işe yığ" tek doğru strateji oluyor mu? Olursa kişi sınırı düşünülecek.
- Dal sayısı: iki mi, üç mü (🎤 iletişim)?
