---
title: Vibrații proprii
description: "Frecvențele proprii și formele proprii de vibrație cu ModalSolver din @edubeam/fem: mase concentrate și mase în lungul barelor, modurile pe care le întoarce și cum citești și desenezi o formă proprie."
order: 11.5
source: site
---

# Vibrații proprii {#natural-vibration}

`ModalSolver` găsește frecvențele proprii și formele proprii ale vibrațiilor libere, neamortizate, ale unei structuri, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Folosește același model ca `LinearStaticSolver`: noduri, bare, reazeme și articulații, construite la fel. Ce adaugă este masa, pe care o introduci la fel ca o încărcare. Disponibil începând cu 0.4.0.

## O masă pe o consolă {#a-mass-on-a-cantilever}

O masă de 500 kg la capătul unei console de 3 m, un IPE 300 care nu are masă proprie:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, rigid la forfecare
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // încastrare
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg la capăt
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Rezultat]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

De mână: transversal pe grindă, masa stă pe un resort $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, deci $\omega = \sqrt{k/m} = 62{,}45$ rad/s și $f = \omega/2\pi = 9{,}939$ Hz. Al doilea mod deplasează masa în lungul grinzii, împotriva lui $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Mase {#masses}

Masele aparțin primului caz de încărcare, `modal.loadCases[0]`, și se introduc la fel ca încărcările:

| Metodă | Unitate | Introduce |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | o masă concentrată, care se mișcă odată cu nodul, la fel pe x și pe z |
| `createBeamMass(member, mass)` | kg/m | o masă distribuită uniform în lungul barei: masa ei proprie sau ce poartă |

Fiecare întoarce masa, un `NodalMass` sau un `BeamMass`; ele sunt păstrate în `lc.nodalMassList` și `lc.elementMassList`, cu eticheta în `target` și valoarea în `mass`, pe care o poți modifica înainte de a calcula din nou.

- **Nimic nu vine din material.** Densitatea `d` a unui material nu se folosește: o bară nu are masă până nu i-o dai cu `createBeamMass`, $\rho A$ pentru masa ei proprie.
- **O masă nu are direcție** și nu există gravitație: o masă concentrată se opune accelerației la fel pe x și pe z și nu are inerție la rotire.
- **Contează doar masele.** Forțele, variațiile de temperatură și deplasările impuse din cazul de încărcare sunt ignorate, iar reazemele își țin gradele de libertate la zero.

Și un `LinearStaticSolver` acceptă mase, dar le ignoră, așa că un singur model poate servi ambelor tipuri de calcul; doar `ModalSolver` le citește.

## Moduri {#modes}

După `solve()`, `modal.modes` enumeră modurile, cel mai jos primul:

| Membru | Unitate | Descriere |
| --- | --- | --- |
| `omega` | rad/s | pulsația proprie $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` la un mecanism |
| `shape` | | forma proprie, o valoare pentru fiecare număr de ecuație, ca `lc.r` (gradele de libertate blocate 0) |

O formă este scalată astfel încât $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, cu cea mai mare componentă pozitivă; mărimea ei nu înseamnă nimic altceva. O citești prin nod sau prin bară:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B coboară, 1/√500, și se rotește

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: forma în 4 puncte în lungul barei, z global
```

`getModeDisplacements(mode, dofs)` dă deplasările unui nod în axele lui proprii, ca `getUnknowns` în calculul static. `computeGlobalModeShape(mode, n)` dă `{ u, w }` în x și z globale, în n + 1 puncte în lungul barei, inclusiv articulațiile. [@edubeam/plot](/ro/plot/functions#a-standalone-svg-file) desenează un mod cu `modelFromSolver(modal, { mode: 0 })`.

## Câte moduri {#how-many-modes}

Există câte un mod pentru fiecare grad de libertate liber care are masă. O masă concentrată într-un nod liber dă două, pe x și pe z; o masă pe bară dă masă și rotirilor capetelor ei. Gradele de libertate fără masă, cum este rotirea de sub o masă concentrată, nu au inerție: ele sunt condensate static, iar valorile lor din `shape` sunt cele pe care li le impun masele. Un model fără nicio masă nu are moduri: `modes` este `[]`.

## Împarte barele care au masă în lungul lor {#divide-members-with-mass-along-them}

O masă concentrată pe o bară fără masă este exactă. O masă în lungul unei bare folosește matricea maselor consistentă a barei: foarte bună pentru primul mod, din ce în ce mai puțin pentru cele superioare, ale căror unde sunt mai scurte decât bara. Împarte bara ca să le descrii. O grindă IPE 300 simplu rezemată de 6 m, cu masa ei proprie, 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** O grindă IPE 300 simplu rezemată de 6 m, cu masa ei proprie, 42,2 kg/m, din n bare */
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

```text [Rezultat]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Modurile de încovoiere sunt $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz și 112,55 Hz, pe care douăsprezece bare le reproduc la fiecare cifră afișată, iar o singură bară le ratează cu 11 % și 27 %. Al treilea mod de aici nu este de încovoiere: grinda vibrează în lungul ei, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, așa cum îi permite reazemul simplu.

## Când calculul eșuează {#when-solving-fails}

Un mecanism care are masă nu este o eroare: mișcarea lui liberă apare ca un mod cu `omega` 0 (sau foarte puțin peste) și `period` `Infinity`. Un mecanism în care nimic nu are masă nu poate fi condensat, iar `solve()` aruncă o excepție:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Teoria, rezolvată de mână, se află în [Cum calculează EduBeam modelul](/ro/elements/analysis#modal-analysis); [calculul modal](/ro/essentials/modal-analysis) din aplicație folosește acest program de calcul.
