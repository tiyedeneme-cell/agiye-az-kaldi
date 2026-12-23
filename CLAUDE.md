# AGI'ye Az Kaldı

Türkçe, mizahi bir yapay zekâ şirketi tycoon'u. Statik site: `index.html` kökte, kod `js/` altında. GitHub Pages `main`'i değil `gh-pages` dalını yayınlar: yayına almak için `gh-pages`'i `main`'e ileri sar (`git push origin origin/main:gh-pages`, yalnız kullanıcı isteyince).

## Her oturumda önce oku

1. `design/game-brief.md`: oyunun bir sayfalık özeti. **Avoid** bölümü bağlayıcıdır; oradaki bir şeyi yapma. **Keep** bölümünü sormadan değiştirme.
2. `DENEYLER.md`: hangi deney denendi, ne kaldı, ne gitti.

## Tasarım kuralları (kullanıcının sözlerinden)

- Oyun kendini cümleyle değil, **sembol ve sayıyla** anlatır: `💰 1,3 bin $ · 🕐 −8 · 🗣️ +4`. Yazı yalnızca gerekirse.
- **İş modeli (Deney 7, ayrıntı `design/is-modeli.md`):** haftada 🕐 40 saatin var. Her işin bir büyüklüğü var: insan işi 🕐 saatle (veri seti 🕐 80), makine işi ⚙️ ile. Bir kişi aynı anda tek işte çalışır; bir işte istediğin kadar kişi çalışabilir, haftalık işleri toplanır. Kişileri **işin kartından** işe atarsın.
- **Kategoriler ve ustalık (Deney 8–9):** tek set: 🛠️ Mühendislik, 🔬 Araştırma, 📣 Tanıtım; hem işin hem kurucunun ustalığının kategorisi. Saat × ustalık işe gider. İlk oyunda herkes Yazılımcı; oyunu bir kez bitirince yeni oyunda karakter seçilir (Yazılımcı, Akademisyen, Satışçı). Model: ⚙️ eğitim + 🔬 ve 🛠️ işleri bitince hazır. Araştırma ağacından açılan özellikler model başlarken eklenir, işi büyütür. Modelin puanı başta gizli (🧠 ?); "Değerlendirme seti" araştırılınca yayından önce görünür. İşler sıraya girer: şimdiki iş bitince sıradaki başlar. Mekanikler aşamalı açılır (Deney 10): açılmamış şey hiç görünmez, açılınca Kaan tek cümleyle söyler. Yeni kategori seti icat etme; her şey bu üçe bağlanır.
- **Olaylar saat alır ya da verir:** `🕐 −8 · 🗣️ +10`. Olayda saat en az 🕐 8 (bir gün); 3–4 saatlik ceza anlamsız. **Olay temposu (Deney 12):** acil olaylar (kriz, kurtarma, yayın, açılış) hemen gelir, gerisi sıraya girer; arka arkaya iki hafta sessiz olmadan sıradaki gelmez. Aynı hafta açılanlar Kaan'ın tek konuşmasında. İkilemler 3. haftadan, en az 3 hafta arayla. Tempo ve "Bir gece daha" gibi olaylar saat ekler, bedeli 🏠. Saatin hangi işe gideceği olayda yazılmaz. "İş biraz ilerledi" gibi formülsüz sonuç yasak; her sonuç birim ve sayıyla.
- Yavaşlama işe giden saatten görünür; işe özel gecikme etiketi yok ("🧠 +2 hf" yasak).
- Üç çubuk: 🏠 Aile, 🗣️ İtibar, 🔥 İnanç. Kurucunun enerjisi yok (kıt olan zaman); saatiyle evi arasındaki takas **tempo**dur: Rahat 🕐 32 · 🏠 +3, Normal 🕐 40 · 🏠 0, Mesai 🕐 50 · 🏠 −8. **Çalışanların** enerjisi var: avatarın altında küçük çubuk, ⚡ 25'in altında verim %60, tatille dolar. 🔥 yalnız garajda haftada −1 söner, taşınınca durur; para dibe yaklaşınca her yerde −2. Para bir çubuk değildir. Oyun zamanla bitmez (8. yıl sınırı kalktı); iflas, pes ve satış bitirir. Çubuk bitince oyun bitmez, bedeli olan bir kriz gelir.
- **Üst şerit:** 🕐 saat ve 💰 para kaynaktır, çubuk değildir; para kutusunun yanında aynı biçimde durur (`🕐 40/hf` · `6 bin $ −300 $/hf`). Çubuklara dokununca yalnızca o çubuğu şu an neyin etkilediği açılır (her hafta olanlar, son değişenler). Birimler sembolle yazılır: `/hf`, "haftada" değil.
- **Hedef ayakta kalıp büyümek.** Bir sonraki adımda ne olacağı gösterilmez: puan eşiği, açılacak kapı, rakip çizgisi yok; oyuncu oynarken keşfeder.
- **Kaan anlatır, oynamaz (Deney 10b):** parmak yalnız ilk turda (veri seti → zaman → makine → yayın), her adım bir kez. Sonra Kaan yalnız yeni açılan şeyi bir kez anlatır. Kalıcı öneri kutusu, uyarı kartı, tekrar eden öneri yok.
- **Yer ve veri merkezi (Deney 11):** her mekâna ancak bu kadar makine sığar (🗄️ garaj 2, Kadıköy 6, Maslak 20, Teknopark 60, Kampüs 150; oyuncunun bilgisayarı sayılmaz). Fazlası için kolokasyon kabini (🗄️ +4, ayda 3 bin $) ya da kendi veri merkezin. Makine kirası pasif para makinesi değildir: kasa kendini ~2 yılda öder.
- Perde oyuncuya görünmez; oyuncu yalnızca kırılım anlarını hisseder.
- Olaylarda her seçenek sonucunu sembolle gösterir (`🕐 −8 · 🏠 +10`). Şansa bağlıysa **zar**: her sonuç bir satır, `⚄⚅ → 🗣️ +6` · `⚀–⚃ → 🗣️ −15`; seçince gerçekten d6 atılır, gelen yüz sonucu belirler (ihtimaller altıda bir katları). İlk zarlı seçimde Kaan bir kez söyler. Karar penceresinin başlığı altında 🏠 🗣️ 🔥 şeridi durur (ikinci bölümde 🛡️ 🏛️ 👥 de), kaydırınca üstte kalır; seçince sayılar orada oynar, zarlıysa zar durunca. **His:** kazançta simgeler sonuçtaki `+10`'dan çubuğa uçar, her varışta sayı artar ve ses incelir; kayıpta tek darbe, titreme ve kırmızı iz. Etki büyüdükçe his büyür (−1 fısıldar, 10 ve üstü sarsar). Duygusal sahnede ses ve uçuşan simge yok. Pencerede çipler ve şerit Ofis'tekiyle aynı simgeyi kullanır; para için üst şerit açık kalır.
- Bir şeyin ne zaman açıldığı mantıklı olmalı: oyunun başında garajdaki birinin yapamayacağı şey kilitlidir (ör. lisanslı veri 🔒 🗣️ 40).
- **Ekonomi (Deney 13, hedefler `design/balance/ekonomi.md`):** her paranın bedeli var. Yan iş saat ücreti basamaklı (11–16 → 30 → 40–45 $/saat), iyi ödeyen iş 🗣️/🧠 ister ve garanti gelmez. Fiyatta baskın seçenek yok. Kullanıcı makine ister. Ürün rakip ilerledikçe erir. Ekonomiye dokunan değişiklikten sonra `node tools/sim_ekonomi.js ozet 104` ve `F=Odaklı node tools/sim_ekonomi.js ozet 208`.
- Yeni bir mekanik eklemeden önce mevcut birimle (🕐/⚙️/🗂️) ifade edilebiliyor mu diye bak.

## Çalışma şekli

- Küçük "Deney"ler yapılır; kullanıcı oynar ve karar verir. Deney kodu `js/hafta.js` (motor) ve `js/hafta_ui.js` (arayüz). Eski oyun için adrese `?eski=1`.
- Her değişiklikten sonra: `node --check`, simülasyon (`node tools/sim_perde1.js`, tek oyunu izlemek için `node tools/sim_perde1.js iz <tohum> '<strateji>'`), tarayıcıda ekran görüntüsü.
- Oyun tasarımı skilleri `.claude/skills/` altında (Claude Code Game Studios): ör. `/design-review`, `/balance-check`, `/map-systems`, `/reverse-document`. Özet değişince `design/game-brief.md` güncellenir.
