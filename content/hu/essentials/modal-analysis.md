---
description: "Sajátfrekvenciák és rezgésalakok az EduBeamben: válts modális analízisre, helyezz el csomóponti tömegeket és rúdtömegeket, és olvasd le a rezgésalakokat, a frekvenciáikat és a periódusidőiket."
source: site
---

# Modális analízis

Ha egy szerkezetet kimozdítasz és elengedsz, a maga módján leng: meghatározott **sajátfrekvenciákon**, mindegyiken a saját **rezgésalakjával**. A modális analízis (rezgésvizsgálat) ezeket határozza meg. Ugyanazt a modellt használja, mint a statikai számítás, a csomópontokat, elemeket, támaszokat és csuklókat, de terhek helyett **tömegekre** van szüksége: az leng, aminek tömege van.

::model-figure{caption="500 kg tömeg egy 3 m-es konzolon: az 1. rezgésalak, f = 9,939 Hz"}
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

## Váltás modálisra {#switch}

A nézet jobb felső sarkában, a nagyítás, a középre igazítás és a ⚙ gomb mellett lévő választó a **Lineáris statika** és a **Modális** számítás között vált. A modellben semmi sem változik: az erők a statikai, a tömegek a modális számításhoz tartoznak, és mindkét számítás csak a sajátjait mutatja. Annyiszor válthatsz oda-vissza, ahányszor csak akarsz.

A Modális nézetben készített [megosztási link](/hu/essentials/import-export) Modális nézetben nyílik meg. A végén `&analysis=modal` áll; az e nélküli linkek, köztük minden link, amely a modális analízis megjelenése előtt készült, Lineáris statikában nyílnak meg.

## Tömegek {#masses}

| Tömeg | Mértékegység | Hol hat |
| --- | --- | --- |
| **Csomóponti tömeg** | kg | csomóponton: koncentrált tömeg, például egy gép vagy egy födém csomópontba gyűjtött tömege |
| **Rúdtömeg** | kg/m | a teljes elemen: az elem mentén egyenletesen megoszló tömeg, például a rúd saját tömege vagy az általa hordott födém |

Háromféleképpen helyezheted el, mindegyiket Modális nézetben:

- a bal oldali eszköztár **teher eszközével**, amely Modális nézetben súlyt mutat: a lenyíló menüje a **Csomóponti tömeg** és a **Rúdtömeg** lehetőséget kínálja. Írd be az értéket, majd kattints azokra a csomópontokra vagy elemekre, amelyekre el akarod helyezni;
- kattints egy csomópontra vagy elemre (jobb gombbal is), vagy koppints rá, → **Csomóponti tömeg hozzáadása**, illetve **Rúdtömeg hozzáadása**;
- a *Csomópontok* és az *Elemek* fül táblázatában a csomópont vagy az elem sorában lévő **+** gombbal.

Modális nézetben a *Terhek* fül a tömegeket sorolja fel. A tömeg csomópontját vagy elemét és az értékét közvetlenül a táblázatban módosíthatod, ahogy a statikai terhekét; a kuka ikon törli. A tömegek narancssárgák, mindegyik mellett ott az értéke. A megjelenítési beállítások **Tömegek** kapcsolója elrejti őket.

### Mit jelent a tömeg {#what-a-mass-means}

A tömeg tehetetlenség, nem teher. Nincs iránya: a csomóponti tömeg x és z irányban egyformán ellenáll a gyorsulásnak, nincs megadandó gravitáció, és semmit sem kell lefelé irányítani. Negatív vagy nulla tömeg nem adható meg.

Az anyagokból semmi sem származik. Az anyag sűrűségét a program nem használja, így a rúdnak nincs saját tömege, amíg meg nem adod. Egy IPE 200 acélszelvényre ez $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m rúdtömegként. Egy keret által hordott 40 kN-os födém $40\,000 / 9{,}81 = 4077$ kg tömeg, akárhová teszed.

A koncentrált tömegnek nincs forgási tehetetlensége: a csomóponttal együtt mozdul el, de nem áll ellen a csomópont elfordulásának.

## A rezgésalakok leolvasása {#modes}

Amint ott van tömeg, ahol a szerkezet elmozdulhat, a rajz az első rezgésalakot mutatja, az alatta lévő **rezgésalak-sáv** pedig megmondja, melyik rezgésalakról van szó, és milyen gyorsan leng:

![A kétszintes keret Modális nézetben: a tömegek, az első rezgésalak és a rezgésalak-sáv](/screenshots/hu/modal-frame.webp)

| A rezgésalak-sávban | Jelentése |
| --- | --- |
| ‹ **1. rezgésalak / 8** › | a megjelenített rezgésalak, a legalacsonyabbal kezdve; a nyilakkal lépkedhetsz a rezgésalakok között |
| *f* [Hz] | sajátfrekvencia: lengések száma másodpercenként |
| *T* [s] | periódusidő, egy lengés ideje: $T = 1/f$ |
| *ω* [rad/s] | körfrekvencia, $\omega = 2\pi f$, ezzel dolgoznak az egyenletek |
| ▶ | oda-vissza lengeti a rezgésalakot; kezdetben áll |

A rezgésalaknak **nincs saját nagysága**: azt mondja meg, hogyan mozdulnak el a részek egymáshoz képest, azt nem, hogy mennyire. Az EduBeam minden rezgésalakot azonos méretben rajzol, és nem ír rá elmozdulást. A megjelenítési beállítások **Rezgésalak** kapcsolója elrejti. Az N, V, M és a támaszerők a statikai számításhoz tartoznak, Modális nézetben nem jelennek meg.

Az *Eredmények* fülön két táblázat van, ahogy a statikai számításnál:

- A **Rezgésalakok** minden rezgésalakot felsorol az *f*, *T* és *ω* értékével. Ha egy sorra kattintasz, a rajz azt a rezgésalakot mutatja.
- A **Csomóponti eredmények** a megjelenített rezgésalakot adja meg minden csomópontban: $D_x$, $D_z$ és $R_y$, úgy skálázva, hogy a legnagyobb elmozdulás 1 legyen. Az elfordulások ugyanezzel a tényezővel skálázódnak. Csak a számok aránya jelent valamit.

![Az Eredmények fül Modális nézetben: a Rezgésalakok táblázata, rezgésalakonként egy sorral](/screenshots/hu/modal-results.webp)

Minden olyan irányhoz, amelyben egy tömeg elmozdulhat, tartozik egy rezgésalak. A szabad csomóponton lévő csomóponti tömeg x és z irányban mozdul el, így két rezgésalakot ad; a fenti keretnek négy tömege, és így nyolc rezgésalakja van. Egy épületnél vagy hídnál csak a legalacsonyabbak érdekesek: itt a 6 és 16 Hz-es kettő, amelyekben a födémek oldalirányban kilengenek. A többi, több száz Hz-en és afölött, a tengelyük mentén nyújtja meg az oszlopokat és a födémeket.

### Ellenőrizd kézzel {#check-by-hand}

Az oldal tetején lévő konzol végén egy tömeg van. A tartóra merőlegesen ez egy $k = 3EI/L^3$ merevségű rugón ülő tömeg, ahol $k$ az az erő, amely a konzol végét egy méterrel hajlítja le. A példák acéljával $EI = 17\,548$ kNm², $L = 3$ m és $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

tehát $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz és $T = 0{,}1006$ s: ezek az 1. rezgésalak számai a rezgésalak-sávban. A 2. rezgésalak, 1883 Hz-en, ugyanennek a tömegnek a tartó tengelye menti mozgása, az $EA/L$ normálmerevséggel szemben. A [Példák](/hu/examples/#exercise-mass-on-a-cantilever) oldalon megtalálod ezt a modellt és még kettőt, kézi ellenőrzésre.

## Tippek {#tips}

### Oszd fel a rudakat a magasabb rezgésalakokhoz {#divide-members}

Egy saját tömeg nélküli rúdon lévő koncentrált tömeg pontos: a rúd csak rugó. Az elem **mentén** megoszló tömeg nem az. Minden elem konzisztens tömegmátrixot kap, amely a legalacsonyabb rezgésalakra nagyon jó, a magasabbakra, amelyeknek hullámai rövidebbek az elemnél, egyre kevésbé pontos. Ezek leírásához oszd fel a rudat több elemre. Egy 6 m-es, 50 kg/m-es kéttámaszú tartó a példák acéljából:

| Elemek | 1. rezgésalak | 2. rezgésalak | 3. rezgésalak |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| pontos, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Ökölszabály: a legmagasabb kívánt rezgésalak minden félhullámára két-három elem. Egy elem felosztásához kattints rá → **Felezés**: mindkét fele megtartja a rúdtömegét.

### A tömeg nélküli részek követik a tömegeket {#massless-parts}

A tömeg nélküli csomópont vagy elem rendben van: nincs saját tehetetlensége, így minden pillanatban azt a helyzetet veszi fel, amelyet a tömegek rákényszerítenek. Az EduBeam statikus kondenzációval kiküszöböli a feladatból. Tömeg csak ott kell, ahol a szerkezetnek tömege van; ha egy keret teljes tömegét a födémek hordják, az oszlopokra nem kell tömeg.

### Támaszok, csuklók és rögzített csomópontok {#supports-and-hinges}

A támaszok és a csuklók ugyanúgy működnek, mint a statikai számításban. Az erőknek, az előírt elmozdulásoknak és a hőmérsékleti terheknek nincs szerepük: a modális analízis szabad rezgés.

Az x és z irányban **egyaránt** megtámasztott csomópont nem mozdulhat el, így egy ott lévő csomóponti tömeg sosem lengene. A teher eszköz nem is kínálja fel.

### Mechanizmusok {#mechanisms}

Az a szerkezet, amely hajlítás nélkül szabadon elmozdulhat, például egy két görgős támaszon álló tartó, nem rendelkezik olyan merevséggel, amely visszalendítené. Az EduBeam pontosan úgy jelzi, mint a statikai számításban, és addig nem mutat rezgésalakokat, amíg hozzá nem adod a hiányzó támaszt, vagy el nem távolítod a mozgást lehetővé tevő csuklót.

## Jegyzőkönyv és exportálás {#report-and-export}

Modális nézetben a [jegyzőkönyv](/hu/essentials/results#results-in-a-report) a modellt a tömegeivel mutatja, majd legfeljebb hat rezgésalakot, mindegyiket az *f* és *T* értékével a címében. A [képexportálás](/hu/essentials/import-export) a képernyőn lévő tömegeket és rezgésalakot rajzolja meg.

## Ami nem érhető el {#what-is-not-available}

::div{.limits}
- **Csak szabad, csillapítatlan rezgés.** Nincs csillapítás, nincs időben változó teherre adott válasz, és nincs válaszspektrum.
- **Nincs tömeg az anyagból.** A rúd saját tömegét rúdtömegként add meg: $\rho A$.
- **Nincs forgási tehetetlenség** a koncentrált tömegeknél.
- **A normálerő nem hat** a frekvenciákra: a nyomott oszlop úgy leng, mintha terheletlen volna.
::
