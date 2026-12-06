---
description: "Vlastní frekvence a vlastní tvary v EduBeamu: přepnutí na modální analýzu, uzlové hmoty a hmoty na prvcích, odečtení vlastních tvarů, jejich frekvencí a period."
source: site
---

# Modální analýza

Konstrukce, kterou vychýlíte a pustíte, kmitá po svém: s určitými **vlastními frekvencemi**, z nichž každá má svůj **vlastní tvar**. Ty najde modální analýza. Používá stejný model jako statický výpočet, tedy jeho uzly, prvky, podpory a klouby, ale místo zatížení potřebuje **hmoty**: kmitá to, co má hmotnost.

::model-figure{caption="Hmota 500 kg na konzole délky 3 m: její 1. vlastní tvar, f = 9,939 Hz"}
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

## Přepnutí na modální analýzu {#switch}

Výběr vpravo nahoře v zobrazení, vedle tlačítek přizpůsobení, vystředění a ⚙, přepíná mezi **Lineární statikou** a **Modální analýzou**. V modelu se tím nic nezmění: síly zůstanou ve statickém výpočtu a hmoty v modální analýze a každý výpočet ukazuje jen ty své. Přepínat můžete, kolikrát chcete.

[Sdílený odkaz](/cs/essentials/import-export) vytvořený v modální analýze se v ní i otevře. Končí na `&analysis=modal`; odkaz bez tohoto parametru, včetně všech odkazů vytvořených dřív, než modální analýza existovala, se otevře v lineární statice.

## Hmoty {#masses}

| Hmota | Jednotka | Působí na |
| --- | --- | --- |
| **Uzlová hmota** | kg | uzel: soustředěná hmota, například stroj nebo hmota stropu soustředěná do uzlu |
| **Hmota na prvku** | kg/m | celý prvek: hmota rovnoměrně rozložená po jeho délce, například vlastní hmotnost prutu nebo strop, který nese |

Hmotu zadáte třemi způsoby, všemi v modální analýze:

- **nástrojem zatížení** v liště nástrojů vlevo, který v modální analýze ukazuje závaží: jeho nabídka obsahuje **Uzlovou hmotu** a **Hmotu na prvku**. Zadejte hodnotu a pak klikněte na uzly nebo prvky, na které ji chcete umístit;
- kliknutím nebo klepnutím na uzel, případně pravým tlačítkem, → **Přidat uzlovou hmotu**, nebo na prvek → **Přidat hmotu na prvek**;
- tlačítkem **+** v řádku uzlu nebo prvku na záložkách *Uzly* a *Prvky*.

V modální analýze vypisuje záložka *Zatížení* hmoty. Uzel nebo prvek hmoty i její hodnotu změníte přímo v tabulce, stejně jako u statického zatížení; ikonou koše hmotu smažete. Hmoty se kreslí oranžově, každá se svou hodnotou. Přepínač **Hmoty** v možnostech zobrazení je skryje.

### Co hmota znamená {#what-a-mass-means}

Hmota je setrvačnost, ne zatížení. Nemá směr: uzlová hmota klade odpor zrychlení ve směru x i z stejně, gravitace se nezadává a nic nemíří dolů. Zápornou ani nulovou hmotnost aplikace nepřijme.

Z materiálu se nic nebere. Hustota materiálu se nepoužívá, takže prut nemá žádnou vlastní hmotnost, dokud mu ji nezadáte. Pro ocelový IPE 200 je to hmota na prvku $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m. Strop o tíze 40 kN nesený rámem představuje hmotu $40\,000 / 9{,}81 = 4077$ kg, ať ji umístíte kamkoli.

Uzlová hmota nemá rotační setrvačnost: pohybuje se s uzlem, ale jeho pootočení nebrání.

## Odečtení vlastních tvarů {#modes}

Jakmile je hmota tam, kde se konstrukce může pohybovat, výkres ukáže 1. vlastní tvar a **lišta vlastních tvarů** pod ním uvede, o který tvar jde a jak rychle konstrukce kmitá:

![Dvoupodlažní rám v modální analýze: hmoty, 1. vlastní tvar a lišta vlastních tvarů](/screenshots/cs/modal-frame.webp)

| V liště | Význam |
| --- | --- |
| ‹ **Vlastní tvar 1 z 8** › | zobrazený tvar, od nejnižšího; šipkami tvary procházíte |
| *f* [Hz] | vlastní frekvence: počet kmitů za sekundu |
| *T* [s] | perioda, doba jednoho kmitu: $T = 1/f$ |
| *ω* [rad/s] | kruhová frekvence, $\omega = 2\pi f$, se kterou pracují rovnice |
| ▶ | rozkmitá vlastní tvar tam a zpět; na začátku stojí |

Vlastní tvar **nemá vlastní velikost**: říká, jak se části konstrukce pohybují vůči sobě, ne o kolik. EduBeam kreslí všechny tvary stejně velké a žádný posun k nim nepíše. Přepínač **Vlastní tvar** v možnostech zobrazení tvar skryje. N, V, M a reakce patří ke statickému výpočtu a v modální analýze se nekreslí.

Záložka *Výsledky* má stejně jako ve statickém výpočtu dvě tabulky:

- **Vlastní tvary** vypisují všechny tvary s jejich *f*, *T* a *ω*. Kliknutím na řádek tvar zobrazíte ve výkresu.
- **Výsledky v uzlech** uvádějí zobrazený tvar v každém uzlu: $D_x$, $D_z$ a $R_y$, škálované tak, aby největší posun byl 1. Pootočení se škálují stejným poměrem. Význam mají jen poměry mezi čísly.

![Záložka Výsledky v modální analýze: tabulka Vlastní tvary, jeden řádek pro každý tvar](/screenshots/cs/modal-results.webp)

Vlastních tvarů je tolik, kolika směry se hmoty mohou pohybovat. Uzlová hmota ve volném uzlu se pohybuje ve směru x i z, takže dává dva tvary; rám nahoře má čtyři hmoty, a tedy osm tvarů. U budovy nebo mostu jsou zajímavé jen ty nejnižší: tady dva tvary s 6 a 16 Hz, ve kterých se stropy kývají do strany. Ostatní, se stovkami Hz a více, protahují a stlačují sloupy a stropy v jejich osách.

### Ruční kontrola {#check-by-hand}

Konzola na začátku stránky má na konci jednu hmotu. Napříč nosníku jde o hmotu na pružině o tuhosti $k = 3EI/L^3$, tedy síle, která konec prohne o jeden metr. S $EI = 17\,548$ kNm² oceli z příkladů, $L = 3$ m a $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

takže $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz a $T = 0{,}1006$ s: přesně čísla 1. vlastního tvaru v liště. Druhý tvar, s 1883 Hz, je tatáž hmota kmitající podél nosníku proti jeho osové tuhosti $EA/L$. V [Příkladech](/cs/examples/#exercise-mass-on-a-cantilever) najdete tento model a další dva k ruční kontrole.

## Tipy {#tips}

### Pro vyšší tvary rozdělte pruty {#divide-members}

Uzlová hmota na prutu bez vlastní hmotnosti je přesná: prut je jen pružina. Hmota **po délce** prvku přesná není. Každý prvek dostane konzistentní matici hmotnosti, která velmi dobře popíše nejnižší tvar, ale u vyšších tvarů, jejichž vlny jsou kratší než prvek, je čím dál méně přesná. Abyste je popsali, rozdělte prut na několik prvků. Prostý nosník délky 6 m s hmotou 50 kg/m, z oceli z příkladů:

| Prvků | 1. tvar | 2. tvar | 3. tvar |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| přesně, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Orientační pravidlo: dva nebo tři prvky na každou půlvlnu nejvyššího tvaru, který potřebujete. Prvek rozdělíte kliknutím na něj → **Rozdělit na poloviny**: obě poloviny si ponechají jeho hmotu na prvku.

### Části bez hmoty se pohybují s hmotami {#massless-parts}

Uzel nebo prvek bez hmoty nevadí: nemá vlastní setrvačnost, takže v každém okamžiku zaujme polohu, kterou mu vnutí hmoty. EduBeam ho z úlohy vyloučí kondenzací. Hmoty stačí zadat tam, kde je konstrukce skutečně má; rám, jehož veškerou hmotu nesou stropy, žádnou hmotu na sloupech nepotřebuje.

### Podpory, klouby a nepohyblivé uzly {#supports-and-hinges}

Podpory a klouby fungují stejně jako ve statickém výpočtu. Síly, předepsaná posunutí a teplotní zatížení nehrají žádnou roli: modální analýza řeší volné kmitání.

Uzel podepřený ve směru x **i** z se nemůže pohnout, takže hmota v něm by nikdy nekmitala. Nástroj zatížení ji do takového uzlu nenabízí.

### Mechanismy {#mechanisms}

Konstrukce, která se může pohybovat bez ohybu, třeba nosník na dvou posuvných kloubech, nemá tuhost, která by ji vracela zpět. EduBeam to hlásí přesně jako ve statickém výpočtu a žádné vlastní tvary neukáže, dokud nepřidáte chybějící podporu nebo neodstraníte kloub, který pohyb umožňuje.

## Protokol a export {#report-and-export}

V modální analýze ukáže [protokol](/cs/essentials/results#results-in-a-report) model s jeho hmotami a pak jednotlivé vlastní tvary, nejvýše šest, každý s *f* a *T* v nadpisu. [Export obrázku](/cs/essentials/import-export#export-an-image) nakreslí hmoty a vlastní tvar, který je právě zobrazený.

## Co modální analýza neumí {#what-is-not-available}

::div{.limits}
- **Jen volné netlumené kmitání.** Žádné tlumení, žádná odezva na zatížení proměnné v čase, žádné spektrum odezvy.
- **Žádná hmotnost z materiálu.** Vlastní hmotnost prutu zadejte jako hmotu na prvku, $\rho A$.
- **Žádná rotační setrvačnost** uzlové hmoty.
- **Žádný vliv normálové síly** na frekvence: tlačený sloup kmitá, jako by nebyl zatížený.
::
