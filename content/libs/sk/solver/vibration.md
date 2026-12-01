---
title: Vlastné kmitanie
description: "Vlastné frekvencie a vlastné tvary pomocou ModalSolver z @edubeam/fem: uzlové hmoty a hmoty na prvkoch, vlastné tvary, ktoré vracia, a ako tvar odčítať a vykresliť."
order: 11.5
source: site
---

# Vlastné kmitanie {#natural-vibration}

`ModalSolver` nájde vlastné frekvencie a vlastné tvary voľného netlmeného kmitania konštrukcie, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Pracuje s rovnakým modelom ako `LinearStaticSolver`, teda s uzlami, prvkami, podperami a kĺbmi zostavenými rovnakým spôsobom. Navyše pridáva hmotu, ktorú zadáte rovnako ako zaťaženie. K dispozícii od verzie 0.4.0.

## Hmota na konzole {#a-mass-on-a-cantilever}

Hmota 500 kg na konci konzoly dĺžky 3 m z IPE 300, ktorá sama nemá žiadnu hmotnosť:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, tuhý v šmyku
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // votknutie
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg na voľnom konci
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Výstup]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Ručne: naprieč nosníka je hmota na pružine s tuhosťou $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, takže $\omega = \sqrt{k/m} = 62{,}45$ rad/s a $f = \omega/2\pi = 9{,}939$ Hz. Druhý vlastný tvar pohybuje hmotou pozdĺž nosníka proti tuhosti $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Hmoty {#masses}

Hmoty patria do prvého zaťažovacieho stavu, `modal.loadCases[0]`, a zadávajú sa rovnako ako zaťaženie:

| Metóda | Jednotka | Zadá |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | sústredenú hmotu, ktorá sa s uzlom pohybuje v smere x aj z rovnako |
| `createBeamMass(member, mass)` | kg/m | hmotu rovnomerne rozloženú po prvku: jeho vlastnú hmotnosť alebo to, čo nesie |

Obe vracajú hmotu, `NodalMass` alebo `BeamMass`; tie sa uchovávajú v `lc.nodalMassList` a `lc.elementMassList`, s označením v `target` a hodnotou v `mass`, ktorú môžete pred ďalším výpočtom zmeniť.

- **Z materiálu sa nič neberie.** Hustota materiálu `d` sa nepoužíva: prvok nemá žiadnu hmotnosť, kým mu ju nezadáte pomocou `createBeamMass`, pre vlastnú hmotnosť $\rho A$.
- **Hmota nemá smer** a gravitácia neexistuje: sústredená hmota kladie odpor zrýchleniu v smere x aj z rovnako a nemá rotačnú zotrvačnosť.
- **Počítajú sa iba hmoty.** Sily, teplotné zaťaženia a predpísané posunutia v zaťažovacom stave sa ignorujú a podpery držia svoje stupne voľnosti na nule.

`LinearStaticSolver` hmoty tiež prijme a ignoruje ich, takže jeden model môže slúžiť obom výpočtom; číta ich iba `ModalSolver`.

## Vlastné tvary {#modes}

Po `solve()` obsahuje `modal.modes` vlastné tvary, od najnižšieho:

| Člen | Jednotka | Popis |
| --- | --- | --- |
| `omega` | rad/s | kruhová frekvencia $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` pri mechanizme |
| `shape` | | vlastný tvar, jedna hodnota na každé číslo rovnice ako `lc.r` (podopreté stupne voľnosti 0) |

Tvar je normovaný tak, aby $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, s kladnou najväčšou zložkou; iný význam jeho veľkosť nemá. Odčítate ho z uzla alebo z prvku:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B sa posunie nadol, 1/√500, a pootočí sa

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: tvar v 4 bodoch po dĺžke prvku, globálna os z
```

`getModeDisplacements(mode, dofs)` vracia posunutia uzla v jeho vlastných osiach, rovnako ako `getUnknowns` v statike. `computeGlobalModeShape(mode, n)` vracia `{ u, w }` v globálnych osiach x a z v n + 1 bodoch po dĺžke prvku, aj s kĺbmi. [@edubeam/plot](/sk/plot/functions#a-standalone-svg-file) vlastný tvar vykreslí pomocou `modelFromSolver(modal, { mode: 0 })`.

## Koľko je vlastných tvarov {#how-many-modes}

Na každý voľný stupeň voľnosti, ktorý nesie hmotu, pripadá jeden vlastný tvar. Sústredená hmota vo voľnom uzle dáva dva, v smere x a z; hmota na prvku dodá hmotu aj pootočeniam jeho koncov. Stupne voľnosti bez hmoty, napríklad pootočenie pod sústredenou hmotou, nemajú zotrvačnosť: vylúčia sa statickou kondenzáciou a ich hodnoty v `shape` sú to, čo im hmoty vnútia. Model bez akejkoľvek hmoty nemá po výpočte žiadne vlastné tvary: `modes` je `[]`.

## Prvky s hmotou po dĺžke rozdeľte {#divide-members-with-mass-along-them}

Sústredená hmota na prvku bez hmotnosti je presná. Hmota po dĺžke prvku používa konzistentnú maticu hmotnosti prvku: veľmi dobrú pre prvý vlastný tvar, čoraz horšiu pre vyššie tvary, ktorých vlny sú kratšie ako prvok. Aby ste ich opísali, prvok rozdeľte. Prostý nosník IPE 300 dĺžky 6 m s vlastnou hmotnosťou 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Prostý nosník IPE 300 dĺžky 6 m s vlastnou hmotnosťou 42,2 kg/m, rozdelený na n prvkov */
const beamModes = (n: number) => {
  const modal = new ModalSolver()
  const { domain } = modal
  domain.createMaterial(1, { e: 210e9, g: 81e9 })
  domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 })
  for (let i = 0; i <= n; i++) {
    const bcs = i === 0 ? [DofID.Dx, DofID.Dz] : i === n ? [DofID.Dz] : []
    domain.createNode(i, [(6 * i) / n, 0, 0], bcs)
  }
  for (let i = 1; i <= n; i++) {
    domain.createBeam2D(i, [i - 1, i], 1, 1)
    modal.loadCases[0].createBeamMass(i, 42.2)
  }
  modal.solve()
  return modal.modes.slice(0, 3).map((mode) => mode.frequency.toFixed(2))
}

console.log(beamModes(1))
console.log(beamModes(3))
console.log(beamModes(12))
```

```text [Výstup]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Ohybové vlastné tvary majú $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz a 112,55 Hz, ktoré dvanásť prvkov vystihne vo všetkých zobrazených čísliciach, zatiaľ čo jeden prvok sa mýli o 11 % a 27 %. Tretí tvar tu nie je ohybový: nosník kmitá pozdĺž svojej dĺžky, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, ako mu to posuvný kĺb dovolí.

## Keď výpočet zlyhá {#when-solving-fails}

Mechanizmus, ktorý nesie hmotu, nie je chyba: jeho voľný pohyb vyjde ako vlastný tvar s `omega` 0 (alebo nepatrne nad nulou) a `period` `Infinity`. Mechanizmus, v ktorom nič nenesie hmotu, kondenzáciou vylúčiť nemožno a `solve()` vyhodí chybu:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Teóriu, vypočítanú ručne, nájdete na stránke [Ako EduBeam rieši model](/sk/elements/analysis#modal-analysis); [modálna analýza](/sk/essentials/modal-analysis) v aplikácii používa tento riešič.
