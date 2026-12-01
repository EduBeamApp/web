---
description: "EduBeam'de doğal frekanslar ve mod şekilleri: modal analize geçin, düğümlere tekil kütle ve elemanlar boyunca yayılı kütle yerleştirin, modları, frekanslarını ve periyotlarını okuyun."
source: site
---

# Modal analiz

İtilip bırakılan bir yapı kendine özgü biçimde salınır: belirli **doğal frekanslarda**, her biri kendi **mod şekliyle**. Modal analiz bunları bulur. Statik analizle aynı modeli, yani aynı düğümleri, elemanları, mesnetleri ve mafsalları kullanır; ancak yükler yerine **kütlelere** ihtiyaç duyar: salınan, kütlesi olandır.

::model-figure{caption="3 m'lik konsolda 500 kg kütle: birinci modu, f = 9,939 Hz"}
---
nodes: { A: [0, 0], B: [3, 0] }
supports: { A: fixed }
members: [[A, B]]
loads:
  - { node: B, mass: 500 }
mode: 1
show: [nodeLabels, dimensions]
---
::

## Modal analize geçme {#switch}

Görüntüleyicinin sağ üstünde, ekrana sığdırma, ortalama ve ⚙ düğmelerinin yanındaki seçici **Doğrusal statik** ile **Modal** arasında geçiş yapar. Modelde hiçbir şey değişmez: kuvvetler statik analizde, kütleler modal analizde kalır ve her analiz yalnızca kendisininkileri gösterir. İstediğiniz kadar ileri geri geçebilirsiniz.

Modal analizdeyken oluşturulan bir [paylaşım bağlantısı](/tr/essentials/import-export) Modal olarak açılır. Bu bağlantı `&analysis=modal` ile biter; bu eki taşımayan bir bağlantı, modal analizden önce oluşturulmuş bütün bağlantılar dahil, Doğrusal statik olarak açılır.

## Kütleler {#masses}

| Kütle | Birim | Etkidiği yer |
| --- | --- | --- |
| **Düğüm kütlesi** | kg | düğüm: tekil bir kütle, örneğin bir makine veya bir düğümde toplanmış döşeme kütlesi |
| **Eleman kütlesi** | kg/m | elemanın tamamı: eleman boyunca düzgün yayılı bir kütle, örneğin çubuğun kendi kütlesi veya taşıdığı döşeme |

Kütle üç yoldan yerleştirilir, hepsi Modal analizde:

- soldaki araç çubuğunda, Modal analizde bir ağırlık simgesi gösteren **yük aracı**: açılır menüsünde **Düğüm kütlesi** ve **Eleman kütlesi** bulunur. Değeri yazın, ardından kütleyi yerleştirmek istediğiniz düğümlere veya elemanlara tıklayın;
- bir düğüme veya elemana tıklayın, sağ tıklayın ya da dokunun → **Düğüm kütlesi ekle** veya **Eleman kütlesi ekle**;
- *Düğümler* ve *Elemanlar* sekmelerinde düğümün veya elemanın satırındaki **+** düğmesi.

Modal analizde *Yükler* sekmesi kütleleri listeler. Bir kütlenin düğümünü veya elemanını ve değerini, statik yüklerde olduğu gibi doğrudan tabloda değiştirin; çöp kutusu simgesi kütleyi siler. Kütleler turuncu renkte, her biri değeriyle birlikte çizilir. Görünüm seçeneklerindeki **Kütleler** anahtarı onları gizler.

### Kütle ne anlama gelir {#what-a-mass-means}

Kütle bir yük değil, atalettir. Yönü yoktur: bir düğüm kütlesi x ve z doğrultusundaki ivmeye aynı şekilde direnç gösterir; ayarlanacak bir yerçekimi ve aşağıyı gösteren bir şey yoktur. Negatif veya sıfır kütle kabul edilmez.

Malzemelerden hiçbir şey gelmez. Malzemenin yoğunluğu kullanılmaz; bu yüzden siz bir kütle verene kadar çubuğun kendi kütlesi yoktur. Çelik bir IPE 200 için bu, eleman kütlesi olarak $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m'dir. Bir çerçevenin taşıdığı 40 kN'luk bir döşeme, nereye koyarsanız koyun, $40\,000 / 9{,}81 = 4077$ kg kütledir.

Tekil bir kütlenin dönme ataleti yoktur: düğümüyle birlikte hareket eder, ancak düğümün dönmesine direnç göstermez.

## Modların okunması {#modes}

Yapının hareket edebildiği bir yerde kütle olduğunda çizim birinci mod şeklini gösterir; altındaki **mod çubuğu** bunun hangi mod olduğunu ve ne kadar hızlı salındığını söyler:

![Modal analizde iki katlı kayma çerçevesi: kütleler, birinci mod şekli ve mod çubuğu](/screenshots/tr/modal-frame.webp)

| Mod çubuğunda | Anlamı |
| --- | --- |
| ‹ **Mod 1 / 8** › | gösterilen mod, en düşükten başlayarak; oklar modlar arasında geçiş yapar |
| *f* [Hz] | doğal frekans: saniyedeki salınım sayısı |
| *T* [s] | periyot, bir salınımın süresi: $T = 1/f$ |
| *ω* [rad/s] | açısal frekans, $\omega = 2\pi f$; denklemlerde kullanılan budur |
| ▶ | mod şeklini ileri geri salındırır; başlangıçta hareketsizdir |

Bir mod şeklinin **kendine ait bir büyüklüğü yoktur**: parçaların ne kadar uzağa değil, birbirlerine göre nasıl hareket ettiğini söyler. EduBeam her modu aynı büyüklükte çizer ve üzerine yer değiştirme değeri yazmaz. Görünüm seçeneklerindeki **Mod şekli** anahtarı onu gizler. N, V, M ve mesnet tepkileri statik analize aittir; Modal analizde çizilmez.

*Sonuçlar* sekmesinde, statik analizde olduğu gibi iki tablo vardır:

- **Modlar** her modu *f*, *T* ve *ω* değerleriyle listeler. Bir satıra tıklayarak o modu çizimde gösterin.
- **Düğüm sonuçları** gösterilen modu her düğümde verir: $D_x$, $D_z$ ve $R_y$; en büyük yer değiştirme 1 olacak şekilde ölçeklenmiştir. Dönmeler aynı katsayıyla ölçeklenir. Yalnızca sayılar arasındaki oranların anlamı vardır.

![Modal analizde Sonuçlar sekmesi: Modlar tablosu, her mod için bir satır](/screenshots/tr/modal-results.webp)

Bir kütlenin hareket edebildiği her doğrultu için bir mod vardır. Serbest bir düğümdeki düğüm kütlesi x ve z doğrultusunda hareket eder, bu yüzden iki mod verir; yukarıdaki çerçevede dört kütle, dolayısıyla sekiz mod vardır. Bir bina veya köprü için yalnızca en düşük modlar ilginçtir: burada döşemelerin yatayda salındığı 6 ve 16 Hz'deki iki mod. Yüzlerce Hz ve üzerindeki diğerleri, kolonları ve döşemeleri eksenleri boyunca uzatıp kısaltır.

### Elle kontrol edin {#check-by-hand}

Sayfanın başındaki konsolun ucunda tek bir kütle vardır. Kirişe dik doğrultuda bu, rijitliği $k = 3EI/L^3$ olan, yani ucu bir metre eğen kuvvete eşit bir yay üzerindeki kütledir. Örnek çeliğin $EI = 17\,548$ kNm², $L = 3$ m ve $m = 500$ kg değerleriyle:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

dolayısıyla $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz ve $T = 0{,}1006$ s: mod çubuğundaki 1. modun değerleri. 1883 Hz'deki 2. mod, aynı kütlenin kiriş boyunca, eksenel rijitlik $EA/L$'ye karşı hareketidir. [Örnekler](/tr/examples/#exercise-mass-on-a-cantilever) sayfasında bu model ve elle kontrol edilecek iki model daha vardır.

## İpuçları {#tips}

### Yüksek modlar için çubukları bölün {#divide-members}

Kendi kütlesi olmayan bir çubuk üzerindeki tekil kütle kesindir: çubuk yalnızca bir yaydır. Eleman **boyunca** yayılı bir kütle ise kesin değildir. Her elemana tutarlı bir kütle matrisi verilir; bu matris en düşük mod için çok iyidir, ancak dalgaları elemandan kısa olan yüksek modlarda giderek daha az doğru olur. Bu modları tanımlamak için çubuğu birkaç elemana bölün. Örnek çelikten, 50 kg/m'lik, 6 m'lik basit mesnetli bir kiriş:

| Eleman | 1. mod | 2. mod | 3. mod |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| kesin, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Pratik bir kural: istediğiniz en yüksek modun her yarım dalgası için iki veya üç eleman. Bir elemanı bölmek için ona tıklayın → **Ortadan böl**: iki yarı da eleman kütlesini korur.

### Kütlesiz parçalar kütleleri izler {#massless-parts}

Kütlesi olmayan bir düğüm veya eleman sorun değildir: kendi ataleti yoktur, bu yüzden her an kütlelerin ona dayattığı konumu alır. EduBeam onu problemden statik yoğunlaştırmayla çıkarır. Kütleyi yalnızca yapının kütlesinin bulunduğu yerlere koymanız yeterlidir; bütün kütlesi döşemelerde olan bir çerçevenin kolonlarına kütle gerekmez.

### Mesnetler, mafsallar ve tutulu düğümler {#supports-and-hinges}

Mesnetler ve mafsallar statik analizdeki gibi çalışır. Kuvvetler, öngörülen yer değiştirmeler ve sıcaklık yüklemeleri hiçbir rol oynamaz: modal analiz serbest titreşimdir.

x ve z doğrultularının **ikisinde de** tutulan bir düğüm hareket edemez; dolayısıyla oradaki bir düğüm kütlesi hiç salınmaz. Yük aracı bu düğümü sunmaz.

### Mekanizmalar {#mechanisms}

Eğilmeden hareket edebilen bir yapının, örneğin iki kayıcı mesnet üzerindeki bir kirişin, onu geri getirecek rijitliği yoktur. EduBeam bunu statik analizdekiyle tamamen aynı şekilde bildirir ve eksik mesnedi ekleyene ya da harekete izin veren mafsalı kaldırana kadar hiçbir mod göstermez.

## Rapor ve dışa aktarma {#report-and-export}

Modal analizde [rapor](/tr/essentials/results#results-in-a-report) önce modeli kütleleriyle, ardından her modu, en fazla altı tane, başlığında *f* ve *T* değerleriyle gösterir. [Görüntü dışa aktarma](/tr/essentials/import-export) kütleleri ve ekrandaki modu çizer.

## Neler yok {#what-is-not-available}

::div{.limits}
- **Yalnızca serbest, sönümsüz titreşim.** Sönüm, zamanla değişen bir yüke karşı davranış ve tepki spektrumu yok.
- **Malzemeden gelen kütle yok.** Çubuğun kendi kütlesini eleman kütlesi olarak, $\rho A$ değerinde ekleyin.
- **Tekil kütlenin dönme ataleti yok.**
- **Eksenel kuvvetin frekanslara etkisi yok:** basınç altındaki bir kolon, yüksüz gibi salınır.
::
