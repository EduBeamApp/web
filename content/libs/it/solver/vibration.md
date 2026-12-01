---
title: Vibrazioni libere
description: "Frequenze proprie e forme modali con ModalSolver di @edubeam/fem: masse concentrate e masse distribuite lungo le aste, i modi che restituisce, e come leggere e disegnare una forma modale."
order: 11.5
source: site
---

# Vibrazioni libere {#natural-vibration}

`ModalSolver` trova le frequenze proprie e le forme modali delle vibrazioni libere non smorzate di una struttura, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Usa lo stesso modello di `LinearStaticSolver`, con nodi, aste, vincoli e cerniere costruiti allo stesso modo. In più aggiunge la massa, applicata come un carico. Disponibile dalla 0.4.0.

## Una massa su una mensola {#a-mass-on-a-cantilever}

Una massa di 500 kg all’estremità di una mensola di 3 m, un IPE 300 senza massa propria:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, indeformabile a taglio
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // incastro
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg all’estremità
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Output]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

A mano: trasversalmente alla trave la massa poggia su una molla $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, quindi $\omega = \sqrt{k/m} = 62{,}45$ rad/s e $f = \omega/2\pi = 9{,}939$ Hz. Il secondo modo sposta la massa lungo la trave, contro $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Masse {#masses}

Le masse appartengono al primo caso di carico, `modal.loadCases[0]`, e si applicano come i carichi:

| Metodo | Unità | Applica |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | una massa concentrata, che si muove con il nodo in x come in z |
| `createBeamMass(member, mass)` | kg/m | una massa distribuita uniformemente lungo l’asta: la sua massa propria, o ciò che porta |

Ognuno restituisce la massa, una `NodalMass` o una `BeamMass`; sono conservate in `lc.nodalMassList` e `lc.elementMassList`, con l’etichetta in `target` e il valore in `mass`, che puoi modificare prima di risolvere di nuovo.

- **Nulla deriva dal materiale.** La densità `d` di un materiale non viene usata: un’asta non ha massa finché non gliene assegni una con `createBeamMass`, $\rho A$ per la sua massa propria.
- **Una massa non ha direzione** e non c’è gravità: una massa concentrata si oppone all’accelerazione in x e in z allo stesso modo, e non ha inerzia rotazionale.
- **Contano solo le masse.** Forze, carichi termici e spostamenti imposti nel caso di carico vengono ignorati, e i vincoli tengono nulli i loro GdL.

Anche un `LinearStaticSolver` accetta le masse e le ignora, quindi un solo modello può servire a entrambe le analisi; solo `ModalSolver` le legge.

## Modi {#modes}

Dopo `solve()`, `modal.modes` elenca i modi, dal più basso:

| Nome | Unità | Descrizione |
| --- | --- | --- |
| `omega` | rad/s | pulsazione $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` per un meccanismo |
| `shape` | | la forma modale, un valore per numero di equazione, come `lc.r` (0 nei GdL vincolati) |

Una forma è scalata in modo che $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, con la componente maggiore positiva; la sua ampiezza non ha altro significato. Leggila tramite il nodo o l’asta:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B si abbassa, 1/√500, e ruota

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: la forma in 4 punti lungo l’asta, z globale
```

`getModeDisplacements(mode, dofs)` dà gli spostamenti di un nodo nei suoi assi, come `getUnknowns` in statica. `computeGlobalModeShape(mode, n)` dà `{ u, w }` in x e z globali in n + 1 punti lungo l’asta, cerniere comprese. [@edubeam/plot](/it/plot/functions#a-standalone-svg-file) disegna un modo con `modelFromSolver(modal, { mode: 0 })`.

## Quanti modi {#how-many-modes}

C’è un modo per ogni GdL libero che porta massa. Una massa concentrata su un nodo libero ne dà due, in x e in z; una massa sull’asta dà massa anche alle rotazioni delle sue estremità. I GdL senza massa, come la rotazione sotto una massa concentrata, non hanno inerzia: vengono eliminati per condensazione statica, e i loro valori in `shape` sono quelli che le masse impongono loro. Un modello senza alcuna massa non dà alcun modo: `modes` è `[]`.

## Dividere le aste con massa distribuita {#divide-members-with-mass-along-them}

Una massa concentrata su un’asta senza massa è esatta. Una massa lungo un’asta usa la matrice delle masse consistente dell’asta: molto buona per il primo modo, sempre meno per quelli superiori, le cui onde sono più corte dell’asta. Per descriverli, dividi l’asta. Un IPE 300 semplicemente appoggiato di 6 m con la sua massa propria, 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Un IPE 300 semplicemente appoggiato di 6 m, con la sua massa propria di 42,2 kg/m, in n aste */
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

```text [Output]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

I modi flessionali sono $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz e 112,55 Hz, che dodici aste riproducono in tutte le cifre mostrate e una sola asta manca dell’11 % e del 27 %. Il terzo modo qui non è flessionale: la trave vibra lungo il proprio asse, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, come le consente il carrello.

## Quando il calcolo non riesce {#when-solving-fails}

Un meccanismo che porta massa non è un errore: il suo moto libero risulta come un modo con `omega` 0 (o appena sopra) e `period` `Infinity`. Un meccanismo in cui nulla porta massa non si può eliminare per condensazione, e `solve()` lancia un errore:

```text
RangeError: The structure is a mechanism where it carries no mass
```

La teoria, svolta a mano, è in [Come EduBeam risolve un modello](/it/elements/analysis#modal-analysis); l’[analisi modale](/it/essentials/modal-analysis) dell’app usa questo solutore.
