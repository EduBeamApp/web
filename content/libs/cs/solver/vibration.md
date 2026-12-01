---
title: Vlastní kmitání
description: "Vlastní frekvence a vlastní tvary pomocí ModalSolver z @edubeam/fem: uzlové hmoty a hmoty na prutech, vlastní tvary, které vrací, a jak tvar odečíst a vykreslit."
order: 11.5
---

# Vlastní kmitání {#natural-vibration}

`ModalSolver` najde vlastní frekvence a vlastní tvary volného netlumeného kmitání konstrukce, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Pracuje se stejným modelem jako `LinearStaticSolver`, tedy s uzly, pruty, podporami a klouby sestavenými stejným způsobem. Navíc přidává hmotu, kterou zadáte stejně jako zatížení. K dispozici od verze 0.4.0.

## Hmota na konzole {#a-mass-on-a-cantilever}

Hmota 500 kg na konci konzoly délky 3 m z IPE 300, která sama žádnou hmotnost nemá:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, tuhý ve smyku
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // vetknutí
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg na volném konci
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Výstup]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Ručně: napříč nosníku je hmota na pružině o tuhosti $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, takže $\omega = \sqrt{k/m} = 62{,}45$ rad/s a $f = \omega/2\pi = 9{,}939$ Hz. Druhý vlastní tvar pohybuje hmotou podél nosníku proti tuhosti $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Hmoty {#masses}

Hmoty patří do prvního zatěžovacího stavu, `modal.loadCases[0]`, a zadávají se stejně jako zatížení:

| Metoda | Jednotka | Zadá |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | soustředěnou hmotu, která se s uzlem pohybuje ve směru x i z stejně |
| `createBeamMass(member, mass)` | kg/m | hmotu rovnoměrně rozloženou po prutu: jeho vlastní hmotnost nebo to, co nese |

Obě vracejí hmotu, `NodalMass` nebo `BeamMass`; ty se uchovávají v `lc.nodalMassList` a `lc.elementMassList`, s označením v `target` a hodnotou v `mass`, kterou můžete před dalším výpočtem změnit.

- **Z materiálu se nic nebere.** Hustota materiálu `d` se nepoužívá: prut nemá žádnou hmotnost, dokud mu ji nezadáte pomocí `createBeamMass`, pro vlastní hmotnost $\rho A$.
- **Hmota nemá směr** a gravitace neexistuje: soustředěná hmota klade odpor zrychlení ve směru x i z stejně a nemá rotační setrvačnost.
- **Počítají se jen hmoty.** Síly, teplotní zatížení a předepsaná posunutí v zatěžovacím stavu se ignorují a podpory drží své stupně volnosti na nule.

`LinearStaticSolver` hmoty také přijme a ignoruje je, takže jeden model může sloužit oběma výpočtům; čte je jen `ModalSolver`.

## Vlastní tvary {#modes}

Po `solve()` obsahuje `modal.modes` vlastní tvary, od nejnižšího:

| Člen | Jednotka | Popis |
| --- | --- | --- |
| `omega` | rad/s | kruhová frekvence $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` u mechanismu |
| `shape` | | vlastní tvar, jedna hodnota na každé číslo rovnice jako `lc.r` (podepřené stupně volnosti 0) |

Tvar je normovaný tak, aby $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, s kladnou největší složkou; jiný význam jeho velikost nemá. Odečtete ho z uzlu nebo z prutu:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B se posune dolů, 1/√500, a pootočí se

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: tvar ve 4 bodech po délce prutu, globální z
```

`getModeDisplacements(mode, dofs)` vrací posuny uzlu v jeho vlastních osách, stejně jako `getUnknowns` ve statice. `computeGlobalModeShape(mode, n)` vrací `{ u, w }` v globálních osách x a z v n + 1 bodech po délce prutu, i s klouby. [@edubeam/plot](/cs/plot/functions#a-standalone-svg-file) vlastní tvar vykreslí pomocí `modelFromSolver(modal, { mode: 0 })`.

## Kolik je vlastních tvarů {#how-many-modes}

Na každý volný stupeň volnosti, který nese hmotu, připadá jeden vlastní tvar. Soustředěná hmota ve volném uzlu dává dva, ve směru x a z; hmota na prutu dodá hmotu i pootočením jeho konců. Stupně volnosti bez hmoty, například pootočení pod soustředěnou hmotou, nemají setrvačnost: vyloučí se statickou kondenzací a jejich hodnoty v `shape` jsou to, co jim hmoty vnutí. Model bez jakékoli hmoty nemá po výpočtu žádné vlastní tvary: `modes` je `[]`.

## Pruty s hmotou po délce rozdělte {#divide-members-with-mass-along-them}

Soustředěná hmota na prutu bez hmotnosti je přesná. Hmota po délce prutu používá konzistentní matici hmotnosti prutu: velmi dobrou pro první vlastní tvar, čím dál horší pro vyšší tvary, jejichž vlny jsou kratší než prut. Abyste je popsali, prut rozdělte. Prostý nosník IPE 300 délky 6 m s vlastní hmotností 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Prostý nosník IPE 300 délky 6 m s vlastní hmotností 42,2 kg/m, rozdělený na n prutů */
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

Ohybové vlastní tvary mají $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz a 112,55 Hz, které dvanáct prutů vystihne ve všech zobrazených číslicích, zatímco jeden prut se mýlí o 11 % a 27 %. Třetí tvar tu není ohybový: nosník kmitá podél své délky, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, jak mu to posuvný kloub dovolí.

## Když výpočet selže {#when-solving-fails}

Mechanismus, který nese hmotu, není chyba: jeho volný pohyb vyjde jako vlastní tvar s `omega` 0 (nebo nepatrně nad nulou) a `period` `Infinity`. Mechanismus, ve kterém nic nenese hmotu, kondenzací vyloučit nelze a `solve()` vyhodí chybu:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Teorii, spočítanou ručně, najdete na stránce [Jak EduBeam řeší model](/cs/elements/analysis#modal-analysis); [modální analýza](/cs/essentials/modal-analysis) v aplikaci používá tento řešič.
