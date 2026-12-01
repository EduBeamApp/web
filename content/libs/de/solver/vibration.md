---
title: Eigenschwingungen
description: "Eigenfrequenzen und Eigenformen mit dem ModalSolver von @edubeam/fem: Punktmassen und Massen entlang von Stäben, die zurückgegebenen Eigenformen und wie man eine Eigenform ausliest und zeichnet."
order: 11.5
---

# Eigenschwingungen {#natural-vibration}

`ModalSolver` bestimmt die Eigenfrequenzen und Eigenformen der freien, ungedämpften Schwingung eines Tragwerks, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Er verwendet dasselbe Modell wie `LinearStaticSolver`, also Knoten, Stäbe, Lager und Gelenke, auf dieselbe Weise aufgebaut. Hinzu kommt die Masse, die wie eine Last angesetzt wird. Verfügbar ab 0.4.0.

## Eine Masse am Kragträger {#a-mass-on-a-cantilever}

Eine Masse von 500 kg am Ende eines 3 m langen Kragträgers, eines IPE 300 ohne eigene Masse:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, schubstarr
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // eingespannt
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg am Trägerende
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Ausgabe]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Von Hand: Quer zum Träger sitzt die Masse auf einer Feder $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, also $\omega = \sqrt{k/m} = 62{,}45$ rad/s und $f = \omega/2\pi = 9{,}939$ Hz. Die zweite Eigenform bewegt die Masse entlang des Trägers, gegen $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Massen {#masses}

Massen gehören zum ersten Lastfall, `modal.loadCases[0]`, und werden wie Lasten angesetzt:

| Methode | Einheit | Setzt |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | eine Punktmasse, die sich mit dem Knoten in x und z gleichermaßen bewegt |
| `createBeamMass(member, mass)` | kg/m | eine gleichmäßig entlang des Stabs verteilte Masse: seine Eigenmasse oder das, was er trägt |

Beide geben die Masse zurück, eine `NodalMass` bzw. eine `BeamMass`; sie werden in `lc.nodalMassList` und `lc.elementMassList` gehalten, mit der Bezeichnung in `target` und dem Wert in `mass`, den Sie vor einer erneuten Berechnung ändern können.

- **Aus dem Material kommt nichts.** Die Dichte `d` eines Materials wird nicht verwendet: Ein Stab hat keine Masse, bis Sie ihm mit `createBeamMass` eine geben, $\rho A$ für seine Eigenmasse.
- **Eine Masse hat keine Richtung,** und es gibt keine Schwerkraft: Eine Punktmasse widersetzt sich einer Beschleunigung in x und z gleich und hat keine Drehträgheit.
- **Nur Massen zählen.** Kräfte, Temperaturlasten und vorgegebene Verschiebungen im Lastfall werden ignoriert, und Lager halten ihre Freiheitsgrade auf null.

Auch ein `LinearStaticSolver` nimmt Massen an und ignoriert sie, sodass ein Modell beiden Berechnungen dienen kann; nur `ModalSolver` liest sie.

## Eigenformen {#modes}

Nach `solve()` listet `modal.modes` die Eigenformen auf, die niedrigste zuerst:

| Eigenschaft | Einheit | Beschreibung |
| --- | --- | --- |
| `omega` | rad/s | Kreisfrequenz $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` bei einem Mechanismus |
| `shape` | | die Eigenform, ein Wert je Gleichungsnummer wie `lc.r` (gelagerte Freiheitsgrade 0) |

Eine Form ist so skaliert, dass $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$ gilt und ihre größte Komponente positiv ist; darüber hinaus hat ihre Größe keine Bedeutung. Lesen Sie sie über den Knoten oder den Stab aus:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B bewegt sich nach unten, 1/√500, und verdreht sich

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: die Form an 4 Punkten entlang des Stabs, globales z
```

`getModeDisplacements(mode, dofs)` liefert die Verschiebungen eines Knotens in seinen eigenen Achsen, wie `getUnknowns` in der Statik. `computeGlobalModeShape(mode, n)` liefert `{ u, w }` in globalem x und z an n + 1 Punkten entlang des Stabs, Gelenke eingeschlossen. [@edubeam/plot](/de/plot/functions#a-standalone-svg-file) zeichnet eine Eigenform mit `modelFromSolver(modal, { mode: 0 })`.

## Wie viele Eigenformen {#how-many-modes}

Es gibt eine Eigenform für jeden freien Freiheitsgrad, der Masse trägt. Eine Punktmasse an einem freien Knoten ergibt zwei, ihr x und ihr z; eine Stabmasse gibt auch den Verdrehungen der Stabenden Masse. Freiheitsgrade ohne Masse, etwa die Verdrehung unter einer Punktmasse, haben keine Trägheit: Sie werden statisch herauskondensiert, und ihre Werte in `shape` sind das, was ihnen die Massen aufzwingen. Ein Modell ganz ohne Masse ergibt keine Eigenformen: `modes` ist `[]`.

## Stäbe mit Masse entlang ihrer Länge unterteilen {#divide-members-with-mass-along-them}

Eine Punktmasse auf einem masselosen Stab ist exakt. Eine Masse entlang eines Stabs verwendet die konsistente Massenmatrix des Stabs: sehr gut für die erste Eigenform, immer weniger genau für die höheren, deren Wellen kürzer sind als der Stab. Unterteilen Sie den Stab, um sie abzubilden. Ein Einfeldträger IPE 300 von 6 m mit seiner Eigenmasse, 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Ein Einfeldträger IPE 300 von 6 m mit seiner Eigenmasse, 42.2 kg/m, in n Stäben */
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

```text [Ausgabe]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Die Biegeeigenformen sind $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz und 112,55 Hz, die zwölf Stäbe in jeder angezeigten Stelle treffen und ein Stab um 11 % und 27 % verfehlt. Die dritte Eigenform ist hier keine Biegung: Der Träger schwingt in Längsrichtung, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, wie es das Loslager zulässt.

## Wenn die Berechnung scheitert {#when-solving-fails}

Ein Mechanismus, der Masse trägt, ist kein Fehler: Seine freie Bewegung erscheint als Eigenform mit `omega` 0 (oder knapp darüber) und `period` `Infinity`. Ein Mechanismus, in dem nichts Masse trägt, lässt sich nicht herauskondensieren, und `solve()` wirft:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Die Theorie, von Hand durchgerechnet, steht unter [Wie EduBeam ein Modell berechnet](/de/elements/analysis#modal-analysis); die [Modalanalyse](/de/essentials/modal-analysis) der App verwendet diesen Solver.
