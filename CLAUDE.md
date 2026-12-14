# AGI'ye Az Kaldı

Türkçe, mizahi bir yapay zekâ şirketi tycoon'u. Statik site: `index.html` kökte, kod `js/` altında. `main`'e her push GitHub Pages'i günceller.

## Her oturumda önce oku

1. `design/game-brief.md`: oyunun bir sayfalık özeti. **Avoid** bölümü bağlayıcıdır; oradaki bir şeyi yapma. **Keep** bölümünü sormadan değiştirme.
2. `DENEYLER.md`: hangi deney denendi, ne kaldı, ne gitti.

## Tasarım kuralları (kullanıcının sözlerinden)

- Oyun kendini cümleyle değil, **sembol ve sayıyla** anlatır: `💰 1,3 bin $ · ⚡ 20 · 🗣️ +4`. Yazı yalnızca gerekirse.
- **Her iş bir iştir:** veri seti, yan iş, test, ürün, güncelleme. Her işin bir ⚡ (senin emeğin) ya da ⚙️ (makine) puanı vardır ve puan çalıştıkça erir.
- **Emek enerjidir (Deney 5):** ayrı bir ✋ birimi yok. Sen haftada en çok ⚡ 10 harcarsın, harcanan ⚡ çubuktan düşer; boş ya da dinlenme haftası ⚡ +20. İş seçerken "yetiyor mu" görünür: `⚡ 80 → ⚡ 20`.
- **Emek denklemi:** 1 ⚡ = 1 iş puanı. İnsan işleri tek bir ⚡ havuzundan beslenir, makine işleri ⚙️ havuzundan. Olaylar da bu denkleme uyar: fazla mesainin ⚡'si havuza girer ve haftalık pay gibi bütün ⚡ işlerine eşit bölünür (`⚡ −12 · 🧪 +4 · 🗂️ +4 · 💼 +4`). Bir işi besleyen havuzu belli olmayan iş eklenmez. "İş biraz ilerledi", "model biraz geride" gibi formülsüz sonuç yasak; her sonuç bir birimle ve sayıyla yazılır.
- **Model puanı 💡'den çıkar (Deney 6):** modelin üstünde çalıştığın her ⚡ modele 💡 +1 olur. Puan = tavan × (0,25 + 0,1 × (⭐ − 1) + 0,5 × 💡/hedef), zar yok. Test aşaması yok; eğitim bitince yayın oyuncunun kararı.
- **Ortak kapasite:** sen haftada ⚡ 10, makine TF başına ⚙️ 10. Aynı anda yapılan işler payı bölüşür. Yavaşlama paydan görünür; işe özel gecikme etiketi yok ("🧠 +2 hf" yasak).
- Dört çubuk: ⚡ Enerji, 🏠 Aile, 🗣️ İtibar, 🔥 İnanç. Para bir çubuk değildir. Çubuk bitince oyun bitmez, bedeli olan bir kriz gelir.
- Perde oyuncuya görünmez; oyuncu yalnızca kırılım anlarını hisseder.
- Olaylarda her seçenek sonucunu sembolle gösterir (`⚡ −12 · 🏠 +14`, şansa bağlıysa 🎲). Seçince çubuklar görünür biçimde oynar; karar verirken üst şerit açık kalır.
- Bir şeyin ne zaman açıldığı mantıklı olmalı: oyunun başında garajdaki birinin yapamayacağı şey kilitlidir (ör. lisanslı veri 🔒 🗣️ 40).
- Yeni bir mekanik eklemeden önce mevcut birimle (⚡/⚙️/🗂️) ifade edilebiliyor mu diye bak.

## Çalışma şekli

- Küçük "Deney"ler yapılır; kullanıcı oynar ve karar verir. Deney kodu `js/hafta.js` (motor) ve `js/hafta_ui.js` (arayüz). Eski oyun için adrese `?eski=1`.
- Her değişiklikten sonra: `node --check`, simülasyon (`node tools/sim_perde1.js`, tek oyunu izlemek için `node tools/sim_perde1.js iz <tohum> '<strateji>'`), tarayıcıda ekran görüntüsü.
- Oyun tasarımı skilleri `.claude/skills/` altında (Claude Code Game Studios): ör. `/design-review`, `/balance-check`, `/map-systems`, `/reverse-document`. Özet değişince `design/game-brief.md` güncellenir.
