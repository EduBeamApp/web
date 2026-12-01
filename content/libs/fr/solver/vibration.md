---
title: Vibrations propres
description: "Fréquences propres et déformées modales avec le ModalSolver de @edubeam/fem : masses ponctuelles et masses le long des barres, modes renvoyés, et comment lire et dessiner une déformée modale."
order: 11.5
source: site
---

# Vibrations propres {#natural-vibration}

`ModalSolver` détermine les fréquences propres et les déformées modales des vibrations libres non amorties d’une structure, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Il prend le même modèle que `LinearStaticSolver`, nœuds, barres, appuis et rotules, construit de la même façon. Il y ajoute la masse, placée comme une charge. Disponible depuis la 0.4.0.

## Une masse sur une console {#a-mass-on-a-cantilever}

Une masse de 500 kg à l’extrémité d’une console de 3 m, un IPE 300 sans masse propre :

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, rigide à l’effort tranchant
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // encastré
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg à l’extrémité
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Sortie]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

À la main : transversalement à la poutre, la masse repose sur un ressort $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, donc $\omega = \sqrt{k/m} = 62{,}45$ rad/s et $f = \omega/2\pi = 9{,}939$ Hz. Le second mode déplace la masse le long de la poutre, retenue par $EA/L$ : $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Masses {#masses}

Les masses appartiennent au premier cas de charge, `modal.loadCases[0]`, et se placent comme des charges :

| Méthode | Unité | Place |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | une masse ponctuelle, qui se déplace avec le nœud selon x comme selon z |
| `createBeamMass(member, mass)` | kg/m | une masse répartie uniformément le long de la barre : sa masse propre, ou ce qu’elle porte |

Chacune renvoie la masse, une `NodalMass` ou une `BeamMass` ; elles sont conservées dans `lc.nodalMassList` et `lc.elementMassList`, avec l’étiquette dans `target` et la valeur dans `mass`, que vous pouvez modifier avant de relancer le calcul.

- **Rien ne vient du matériau.** La masse volumique `d` d’un matériau n’est pas utilisée : une barre n’a aucune masse tant que vous ne lui en donnez pas une avec `createBeamMass`, $\rho A$ pour sa masse propre.
- **Une masse n’a pas de direction** et il n’y a pas de pesanteur : une masse ponctuelle résiste de la même façon à l’accélération selon x et selon z, et n’a pas d’inertie de rotation.
- **Seules les masses comptent.** Les forces, les charges thermiques et les déplacements imposés du cas de charge sont ignorés, et les appuis maintiennent leurs DDL à zéro.

Un `LinearStaticSolver` accepte aussi les masses et les ignore : un même modèle peut donc servir aux deux calculs ; seul `ModalSolver` les lit.

## Modes {#modes}

Après `solve()`, `modal.modes` liste les modes, du plus bas au plus haut :

| Membre | Unité | Description |
| --- | --- | --- |
| `omega` | rad/s | pulsation propre $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$ ; `Infinity` pour un mécanisme |
| `shape` | | la déformée modale, une valeur par numéro d’équation comme `lc.r` (0 aux DDL bloqués) |

Une déformée est normée de sorte que $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, sa plus grande composante positive ; sa grandeur n’a pas d’autre sens. Lisez-la par le nœud ou par la barre :

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236] : B descend, 1/√500, et tourne

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472] : la déformée en 4 points le long de la barre, z global
```

`getModeDisplacements(mode, dofs)` donne les déplacements d’un nœud dans ses propres axes, comme `getUnknowns` en statique. `computeGlobalModeShape(mode, n)` donne `{ u, w }` selon x et z globaux en n + 1 points le long de la barre, rotules comprises. [@edubeam/plot](/fr/plot/functions#a-standalone-svg-file) dessine un mode avec `modelFromSolver(modal, { mode: 0 })`.

## Nombre de modes {#how-many-modes}

Il y a un mode pour chaque DDL libre qui porte une masse. Une masse ponctuelle sur un nœud libre en donne deux, selon x et z ; une masse de barre donne aussi de la masse aux rotations de ses extrémités. Les DDL sans masse, comme la rotation sous une masse ponctuelle, n’ont pas d’inertie : ils sont éliminés par condensation statique, et leurs valeurs dans `shape` sont celles que leur imposent les masses. Un modèle sans aucune masse ne donne aucun mode : `modes` vaut `[]`.

## Diviser les barres qui portent une masse répartie {#divide-members-with-mass-along-them}

Une masse ponctuelle sur une barre sans masse est exacte. Une masse le long d’une barre utilise la matrice de masse cohérente de la barre : très bonne pour le premier mode, de moins en moins pour les modes supérieurs, dont les ondes sont plus courtes que la barre. Divisez la barre pour les décrire. Un IPE 300 de 6 m sur deux appuis, avec sa masse propre de 42,2 kg/m :

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Un IPE 300 de 6 m sur deux appuis, de masse propre 42,2 kg/m, en n barres */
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

```text [Sortie]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Les modes de flexion valent $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$ : 28,14 Hz et 112,55 Hz, que douze barres retrouvent sur tous les chiffres affichés et qu’une seule barre manque de 11 % et 27 %. Le troisième mode n’est pas ici un mode de flexion : la poutre vibre dans le sens de sa longueur, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, ce que l’appui simple lui permet.

## Quand le calcul échoue {#when-solving-fails}

Un mécanisme qui porte une masse n’est pas une erreur : son mouvement libre apparaît comme un mode d’`omega` 0 (ou à peine plus) et de `period` `Infinity`. Un mécanisme où rien ne porte de masse ne peut pas être condensé, et `solve()` lève une exception :

```text
RangeError: The structure is a mechanism where it carries no mass
```

La théorie, développée à la main, se trouve dans [Comment EduBeam résout un modèle](/fr/elements/analysis#modal-analysis) ; l’[analyse modale](/fr/essentials/modal-analysis) de l’application utilise ce solveur.
