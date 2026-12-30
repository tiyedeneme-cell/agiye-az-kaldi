# Veri ve laboratuvar (prototip)

`deneme/okut` ve `deneme/agac` üstüne kurulu, ana oyunun hiçbir dosyasını kullanmaz. Sınadığı soru: **veriyi hazırlamak ile modeli eğitmek iki ayrı ama bağlı karar olabilir mi, eğitimi kendi eski modellerin yaparsa eğlenceli mi?**

Oynamak için `deneme/lab/index.html` (adres sonuna `?t=5` aynı dünyayı verir).

## İki evre, tek yol
1. **Veri.** Okuttuğun her şey yola bir parça ekler. Yolun yüksekliği verinin puanıdır, birleşen iki parça yolda bir düğümdür (kombo). Sunucu ve insan yalnız burada alınır.
2. **Laboratuvar.** Model o yolu yürür. Verinin puanı çıkabileceği yerdir, düğüme varmadan yayınlarsan kombo işlemez.

## Laboratuvar kuralları
- İlk modeli sunucular ve sen eğitirsiniz. Sonrakileri son üç modelinin kopyaları (agent) geliştirir.
- Her sunucuda bir kopya çalışır: ya müşteriye bakar ya laboratuvardadır. Laboratuvara verdikçe sırada bekleyen müşteri gider.
- Bir insan üç agent gözetir. Başıboş agent'ın yaptığı şüphelidir (taralı). Boşta kalan insan kontrol ederse yaklaşık beşte biri, yayında ise yüzde 0–60'ı boş çıkar.
- Veri bitince agent'lar kendi yazdıklarını okur: biraz daha akıl, hepsi şüpheli.
- Agent'ın karakteri çalışmasını belirler, karakteri de o modele ne okuttuğundan gelir. Bugün okuttuğun, bir sonraki modelin işçisidir. Yeni model ustasına biraz çeker.

| Karakter | Laboratuvarda |
|---|---|
| Memur gibi | yavaş, göz istemez |
| Laf sokuyor | hızlı, başıboşken çok uydurur |
| Çok duygusal | ötekileri hızlandırır |
| Hoca kesildi | yavaş, aynı veriden daha çok öğretir |
| Taklitçi | dünyanın gerisindeyken hızlanır |
| Aileden biri | yavaş, iki agent daha gözetir |
| Herkese hak veriyor | yarım gün müşteriye bakar |

Araştırma ağacı, yan iş ve video kartı bu prototipte yok: yeni evre tek başına sınansın diye. Kartlar yayınlardan sonra gelir.

## Ölçüm
`node olcum/bot.js 50 ['AYAR kodu']` · `node olcum/catal.js` (aynı anda farklı ekip kurulsa hangisi kazanırdı)
