---
title: Vibración libre
description: "Frecuencias naturales y formas modales con el ModalSolver de @edubeam/fem: masas puntuales y masas a lo largo de las barras, los modos que devuelve y cómo leer y dibujar una forma modal."
order: 11.5
source: site
---

# Vibración libre {#natural-vibration}

`ModalSolver` calcula las frecuencias naturales y las formas modales de la vibración libre no amortiguada de una estructura, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Usa el mismo modelo que `LinearStaticSolver`, con nodos, barras, apoyos y rótulas, construido de la misma forma. Lo que añade es la masa, que se coloca como una carga. Disponible desde la 0.4.0.

## Una masa en un voladizo {#a-mass-on-a-cantilever}

Una masa de 500 kg en el extremo de un voladizo de 3 m, un IPE 300 sin masa propia:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, rígido a cortante
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // empotramiento
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg en el extremo
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Salida]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

A mano: en dirección transversal a la viga, la masa está sobre un resorte $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, así que $\omega = \sqrt{k/m} = 62{,}45$ rad/s y $f = \omega/2\pi = 9{,}939$ Hz. El segundo modo mueve la masa a lo largo de la viga, contra $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Masas {#masses}

Las masas pertenecen al primer caso de carga, `modal.loadCases[0]`, y se colocan como las cargas:

| Método | Unidad | Coloca |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | una masa puntual, que se mueve con el nodo igual en x que en z |
| `createBeamMass(member, mass)` | kg/m | una masa repartida uniformemente a lo largo de la barra: su masa propia o lo que soporta |

Cada uno devuelve la masa, un `NodalMass` o un `BeamMass`; se guardan en `lc.nodalMassList` y `lc.elementMassList`, con la etiqueta en `target` y el valor en `mass`, que puedes cambiar antes de volver a resolver.

- **Nada procede del material.** La densidad `d` de un material no se usa: una barra no tiene masa hasta que se la das con `createBeamMass`, $\rho A$ para su masa propia.
- **Una masa no tiene dirección** y no hay gravedad: una masa puntual se opone a la aceleración igual en x que en z, y no tiene inercia rotacional.
- **Solo cuentan las masas.** Las fuerzas, las cargas térmicas y los desplazamientos impuestos del caso de carga se ignoran, y los apoyos mantienen sus GDL en cero.

Un `LinearStaticSolver` también acepta masas y las ignora, así que un mismo modelo sirve para los dos análisis; solo `ModalSolver` las lee.

## Modos {#modes}

Después de `solve()`, `modal.modes` lista los modos, del más bajo al más alto:

| Miembro | Unidad | Descripción |
| --- | --- | --- |
| `omega` | rad/s | frecuencia circular $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` en un mecanismo |
| `shape` | | la forma modal, un valor por número de ecuación, como `lc.r` (0 en los GDL impedidos) |

Una forma se escala de modo que $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, con su mayor componente positiva; su tamaño no significa nada más. Se lee a través del nodo o de la barra:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B baja, 1/√500, y gira

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: la forma en 4 puntos a lo largo de la barra, z global
```

`getModeDisplacements(mode, dofs)` da los desplazamientos de un nodo en sus propios ejes, como `getUnknowns` en estática. `computeGlobalModeShape(mode, n)` da `{ u, w }` en x y z globales en n + 1 puntos a lo largo de la barra, incluidas las rótulas. [@edubeam/plot](/es/plot/functions#a-standalone-svg-file) dibuja un modo con `modelFromSolver(modal, { mode: 0 })`.

## Cuántos modos {#how-many-modes}

Hay un modo por cada GDL libre que lleva masa. Una masa puntual en un nodo libre da dos, su x y su z; una masa de barra da masa también a los giros de sus extremos. Los GDL sin masa, como el giro bajo una masa puntual, no tienen inercia: se eliminan por condensación estática, y sus valores en `shape` son los que les imponen las masas. Un modelo sin ninguna masa no tiene modos: `modes` es `[]`.

## Divide las barras con masa a lo largo {#divide-members-with-mass-along-them}

Una masa puntual sobre una barra sin masa es exacta. Una masa a lo largo de una barra usa la matriz de masas consistente de la barra: muy buena para el primer modo, cada vez menos para los superiores, cuyas ondas son más cortas que la barra. Divide la barra para describirlos. Un IPE 300 biapoyado de 6 m con su masa propia, 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Un IPE 300 biapoyado de 6 m con su masa propia, 42,2 kg/m, en n barras */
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

```text [Salida]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Los modos de flexión son $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz y 112,55 Hz, que doce barras reproducen en todas las cifras mostradas y una sola barra falla en un 11 % y un 27 %. Aquí el tercer modo no es de flexión: la viga vibra a lo largo de su eje, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, como le permite el rodillo.

## Cuando el cálculo falla {#when-solving-fails}

Un mecanismo que lleva masa no es un error: su movimiento libre aparece como un modo con `omega` 0 (o apenas por encima) y `period` `Infinity`. Un mecanismo en el que nada lleva masa no se puede condensar, y `solve()` lanza:

```text
RangeError: The structure is a mechanism where it carries no mass
```

La teoría, resuelta a mano, está en [Cómo resuelve EduBeam un modelo](/es/elements/analysis#modal-analysis); el [análisis modal](/es/essentials/modal-analysis) de la aplicación usa este solver.
