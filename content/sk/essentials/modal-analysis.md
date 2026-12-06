---
description: "Vlastné frekvencie a vlastné tvary v EduBeame: prepnutie na modálnu analýzu, uzlové hmoty a hmoty na prvkoch, odčítanie vlastných tvarov, ich frekvencií a periód."
source: site
---

# Modálna analýza

Konštrukcia, ktorú vychýlite a pustíte, kmitá po svojom: s určitými **vlastnými frekvenciami**, z ktorých každá má svoj **vlastný tvar**. Tie nájde modálna analýza. Používa ten istý model ako statický výpočet, teda jeho uzly, prvky, podpery a kĺby, ale namiesto zaťaženia potrebuje **hmoty**: kmitá to, čo má hmotnosť.

::model-figure{caption="Hmota 500 kg na konzole dĺžky 3 m: jej 1. vlastný tvar, f = 9,939 Hz"}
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

## Prepnutie na modálnu analýzu {#switch}

Výber vpravo hore v zobrazení, vedľa tlačidiel prispôsobenia, vycentrovania a ⚙, prepína medzi **Lineárnou statikou** a **Modálnou analýzou**. V modeli sa tým nič nezmení: sily zostanú v statickom výpočte a hmoty v modálnej analýze a každý výpočet ukazuje iba tie svoje. Prepínať môžete, koľkokrát chcete.

[Odkaz na zdieľanie](/sk/essentials/import-export) vytvorený v modálnej analýze sa v nej aj otvorí. Končí sa na `&analysis=modal`; odkaz bez tohto parametra, vrátane všetkých odkazov vytvorených skôr, ako modálna analýza existovala, sa otvorí v lineárnej statike.

## Hmoty {#masses}

| Hmota | Jednotka | Pôsobí na |
| --- | --- | --- |
| **Uzlová hmota** | kg | uzol: sústredená hmota, napríklad stroj alebo hmota stropu sústredená do uzla |
| **Hmota na prvku** | kg/m | celý prvok: hmota rovnomerne rozložená po jeho dĺžke, napríklad vlastná hmotnosť prúta alebo strop, ktorý nesie |

Hmotu zadáte tromi spôsobmi, všetkými v modálnej analýze:

- **nástrojom zaťaženia** v paneli nástrojov vľavo, ktorý v modálnej analýze ukazuje závažie: jeho ponuka obsahuje **Uzlovú hmotu** a **Hmotu na prvku**. Zadajte hodnotu a potom kliknite na uzly alebo prvky, na ktoré ju chcete umiestniť;
- kliknutím alebo ťuknutím na uzol, prípadne pravým tlačidlom, → **Pridať uzlovú hmotu**, alebo na prvok → **Pridať hmotu na prvok**;
- tlačidlom **+** v riadku uzla alebo prvku na kartách *Uzly* a *Prvky*.

V modálnej analýze vypisuje karta *Zaťaženie* hmoty. Uzol alebo prvok hmoty aj jej hodnotu zmeníte priamo v tabuľke, rovnako ako pri statickom zaťažení; ikonou koša hmotu zmažete. Hmoty sa kreslia oranžovou farbou, každá so svojou hodnotou. Prepínač **Hmoty** v možnostiach zobrazenia ich skryje.

### Čo hmota znamená {#what-a-mass-means}

Hmota je zotrvačnosť, nie zaťaženie. Nemá smer: uzlová hmota kladie odpor zrýchleniu v smere x aj z rovnako, gravitácia sa nezadáva a nič nesmeruje nadol. Zápornú ani nulovú hmotnosť aplikácia neprijme.

Z materiálu sa nič neberie. Hustota materiálu sa nepoužíva, takže prút nemá žiadnu vlastnú hmotnosť, kým mu ju nezadáte. Pre oceľový IPE 200 je to hmota na prvku $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m. Strop s tiažou 40 kN nesený rámom predstavuje hmotu $40\,000 / 9{,}81 = 4077$ kg, nech ju umiestnite kamkoľvek.

Uzlová hmota nemá rotačnú zotrvačnosť: pohybuje sa s uzlom, ale jeho pootočeniu nebráni.

## Odčítanie vlastných tvarov {#modes}

Len čo je hmota tam, kde sa konštrukcia môže pohybovať, výkres ukáže 1. vlastný tvar a **lišta vlastných tvarov** pod ním uvedie, o ktorý tvar ide a ako rýchlo konštrukcia kmitá:

![Dvojpodlažný rám v modálnej analýze: hmoty, 1. vlastný tvar a lišta vlastných tvarov](/screenshots/sk/modal-frame.webp)

| V lište | Význam |
| --- | --- |
| ‹ **Vlastný tvar 1 z 8** › | zobrazený tvar, od najnižšieho; šípkami tvary prechádzate |
| *f* [Hz] | vlastná frekvencia: počet kmitov za sekundu |
| *T* [s] | perióda, čas jedného kmitu: $T = 1/f$ |
| *ω* [rad/s] | kruhová frekvencia, $\omega = 2\pi f$, s ktorou pracujú rovnice |
| ▶ | rozkmitá vlastný tvar tam a späť; na začiatku stojí |

Vlastný tvar **nemá vlastnú veľkosť**: hovorí, ako sa časti konštrukcie pohybujú voči sebe, nie o koľko. EduBeam kreslí všetky tvary rovnako veľké a nepíše k nim žiadne posunutie. Prepínač **Vlastný tvar** v možnostiach zobrazenia tvar skryje. N, V, M a reakcie patria k statickému výpočtu a v modálnej analýze sa nekreslia.

Karta *Výsledky* má rovnako ako v statickom výpočte dve tabuľky:

- **Vlastné tvary** vypisujú všetky tvary s ich *f*, *T* a *ω*. Kliknutím na riadok tvar zobrazíte vo výkrese.
- **Výsledky v uzloch** uvádzajú zobrazený tvar v každom uzle: $D_x$, $D_z$ a $R_y$, škálované tak, aby najväčšie posunutie bolo 1. Pootočenia sa škálujú rovnakým pomerom. Význam majú iba pomery medzi číslami.

![Karta Výsledky v modálnej analýze: tabuľka Vlastné tvary, jeden riadok pre každý tvar](/screenshots/sk/modal-results.webp)

Vlastných tvarov je toľko, koľkými smermi sa hmoty môžu pohybovať. Uzlová hmota vo voľnom uzle sa pohybuje v smere x aj z, takže dáva dva tvary; rám hore má štyri hmoty, a teda osem tvarov. Pri budove alebo moste sú zaujímavé iba tie najnižšie: tu dva tvary so 6 a 16 Hz, v ktorých sa stropy kývajú do strany. Ostatné, so stovkami Hz a viac, naťahujú a stláčajú stĺpy a stropy v ich osiach.

### Ručná kontrola {#check-by-hand}

Konzola na začiatku stránky má na konci jednu hmotu. Naprieč nosníka ide o hmotu na pružine s tuhosťou $k = 3EI/L^3$, teda sile, ktorá koniec prehne o jeden meter. S $EI = 17\,548$ kNm² ocele z príkladov, $L = 3$ m a $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

takže $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz a $T = 0{,}1006$ s: presne čísla 1. vlastného tvaru v lište. Druhý tvar, s 1883 Hz, je tá istá hmota kmitajúca pozdĺž nosníka proti jeho osovej tuhosti $EA/L$. V [Príkladoch](/sk/examples/#exercise-mass-on-a-cantilever) nájdete tento model a ďalšie dva na ručnú kontrolu.

## Tipy {#tips}

### Pre vyššie tvary rozdeľte prúty {#divide-members}

Uzlová hmota na prúte bez vlastnej hmotnosti je presná: prút je iba pružina. Hmota **po dĺžke** prvku presná nie je. Každý prvok dostane konzistentnú maticu hmotnosti, ktorá veľmi dobre opíše najnižší tvar, ale pri vyšších tvaroch, ktorých vlny sú kratšie ako prvok, je čoraz menej presná. Aby ste ich opísali, rozdeľte prút na niekoľko prvkov. Prostý nosník dĺžky 6 m s hmotou 50 kg/m, z ocele z príkladov:

| Prvkov | 1. tvar | 2. tvar | 3. tvar |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| presne, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Orientačné pravidlo: dva alebo tri prvky na každú polvlnu najvyššieho tvaru, ktorý potrebujete. Prvok rozdelíte kliknutím naň → **Rozdeliť na polovice**: obe polovice si ponechajú jeho hmotu na prvku.

### Časti bez hmoty sa pohybujú s hmotami {#massless-parts}

Uzol alebo prvok bez hmoty neprekáža: nemá vlastnú zotrvačnosť, takže v každom okamihu zaujme polohu, ktorú mu vnútia hmoty. EduBeam ho z úlohy vylúči kondenzáciou. Hmoty stačí zadať tam, kde ich konštrukcia skutočne má; rám, ktorého celú hmotu nesú stropy, nepotrebuje žiadnu hmotu na stĺpoch.

### Podpery, kĺby a nepohyblivé uzly {#supports-and-hinges}

Podpery a kĺby fungujú rovnako ako v statickom výpočte. Sily, predpísané posunutia a teplotné zaťaženia nehrajú žiadnu úlohu: modálna analýza rieši voľné kmitanie.

Uzol podopretý v smere x **aj** z sa nemôže pohnúť, takže hmota v ňom by nikdy nekmitala. Nástroj zaťaženia ju do takého uzla neponúka.

### Mechanizmy {#mechanisms}

Konštrukcia, ktorá sa môže pohybovať bez ohybu, napríklad nosník na dvoch posuvných kĺboch, nemá tuhosť, ktorá by ju vracala späť. EduBeam to hlási presne ako v statickom výpočte a neukáže žiadne vlastné tvary, kým nepridáte chýbajúcu podperu alebo neodstránite kĺb, ktorý pohyb umožňuje.

## Protokol a export {#report-and-export}

V modálnej analýze ukáže [protokol](/sk/essentials/results#results-in-a-report) model s jeho hmotami a potom jednotlivé vlastné tvary, najviac šesť, každý s *f* a *T* v nadpise. [Export obrázka](/sk/essentials/import-export#export-an-image) nakreslí hmoty a vlastný tvar, ktorý je práve zobrazený.

## Čo modálna analýza nedokáže {#what-is-not-available}

::div{.limits}
- **Iba voľné netlmené kmitanie.** Žiadne tlmenie, žiadna odozva na zaťaženie premenné v čase, žiadne spektrum odozvy.
- **Žiadna hmotnosť z materiálu.** Vlastnú hmotnosť prúta zadajte ako hmotu na prvku, $\rho A$.
- **Žiadna rotačná zotrvačnosť** uzlovej hmoty.
- **Žiadny vplyv normálovej sily** na frekvencie: tlačený stĺp kmitá, akoby nebol zaťažený.
::
