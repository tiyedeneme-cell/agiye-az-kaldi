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

_Oynadıktan sonra buraya yazılacak._
