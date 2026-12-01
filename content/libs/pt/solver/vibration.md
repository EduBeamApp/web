---
title: Vibração livre
description: "Frequências naturais e formas modais com o ModalSolver do @edubeam/fem: massas concentradas e massas ao longo das barras, os modos que ele retorna e como ler e desenhar uma forma modal."
order: 11.5
source: site
---

# Vibração livre {#natural-vibration}

O `ModalSolver` encontra as frequências naturais e as formas modais da vibração livre, não amortecida, de uma estrutura, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Ele usa o mesmo modelo que o `LinearStaticSolver`, com nós, barras, apoios e rótulas montados da mesma forma. O que ele acrescenta é a massa, colocada como uma carga. Disponível a partir da 0.4.0.

## Uma massa numa viga em balanço {#a-mass-on-a-cantilever}

Uma massa de 500 kg na extremidade de uma viga em balanço de 3 m, um IPE 300 sem massa própria:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, rígido ao cisalhamento
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // engastado
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg na extremidade
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Saída]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

À mão: na direção transversal à viga, a massa está sobre uma mola $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, então $\omega = \sqrt{k/m} = 62{,}45$ rad/s e $f = \omega/2\pi = 9{,}939$ Hz. O segundo modo move a massa ao longo da viga, contra $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Massas {#masses}

As massas pertencem ao primeiro caso de carga, `modal.loadCases[0]`, e são colocadas como cargas:

| Método | Unidade | Coloca |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | uma massa concentrada, que se move com o nó em x e em z da mesma forma |
| `createBeamMass(member, mass)` | kg/m | uma massa distribuída uniformemente ao longo da barra: a sua massa própria, ou o que ela suporta |

Cada um retorna a massa, uma `NodalMass` ou uma `BeamMass`; elas ficam em `lc.nodalMassList` e `lc.elementMassList`, com o rótulo em `target` e o valor em `mass`, que você pode alterar antes de resolver de novo.

- **Nada vem do material.** A massa específica `d` de um material não é usada: uma barra não tem massa até que você lhe dê uma com `createBeamMass`, $\rho A$ para a sua massa própria.
- **Uma massa não tem sentido** e não há gravidade: uma massa concentrada resiste à aceleração em x e em z da mesma forma e não tem inércia à rotação.
- **Só as massas contam.** As forças, as cargas térmicas e os deslocamentos prescritos do caso de carga são ignorados, e os apoios mantêm os seus GLs nulos.

Um `LinearStaticSolver` também aceita massas e as ignora, de modo que um mesmo modelo pode servir às duas análises; só o `ModalSolver` as lê.

## Modos {#modes}

Depois de `solve()`, `modal.modes` lista os modos, do mais baixo para o mais alto:

| Membro | Unidade | Descrição |
| --- | --- | --- |
| `omega` | rad/s | frequência circular $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` para um mecanismo |
| `shape` | | a forma modal, um valor por número de equação, como `lc.r` (0 nos GLs restringidos) |

Uma forma é escalada para que $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, com a maior componente positiva; o seu tamanho não significa mais nada. Leia-a pelo nó ou pela barra:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B se desloca para baixo, 1/√500, e gira

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: a forma em 4 pontos ao longo da barra, z global
```

`getModeDisplacements(mode, dofs)` dá os deslocamentos de um nó nos seus próprios eixos, como `getUnknowns` na estática. `computeGlobalModeShape(mode, n)` dá `{ u, w }` em x e z globais em n + 1 pontos ao longo da barra, incluindo as rótulas. O [@edubeam/plot](/pt/plot/functions#a-standalone-svg-file) desenha um modo com `modelFromSolver(modal, { mode: 0 })`.

## Quantos modos {#how-many-modes}

Há um modo para cada GL livre que leva massa. Uma massa concentrada num nó livre dá dois, o seu x e o seu z; uma massa na barra também dá massa às rotações das suas extremidades. Os GLs sem massa, como a rotação sob uma massa concentrada, não têm inércia: eles são eliminados por condensação estática, e os seus valores em `shape` são o que as massas lhes impõem. Um modelo sem nenhuma massa resolve para nenhum modo: `modes` é `[]`.

## Divida as barras com massa ao longo delas {#divide-members-with-mass-along-them}

Uma massa concentrada numa barra sem massa é exata. Uma massa ao longo de uma barra usa a matriz de massa consistente da barra: muito boa para o primeiro modo, cada vez menos para os mais altos, cujas ondas são mais curtas que a barra. Divida a barra para descrevê-los. Um IPE 300 biapoiado de 6 m com a sua massa própria, 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Um IPE 300 biapoiado de 6 m com a sua massa própria, 42,2 kg/m, em n barras */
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

```text [Saída]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Os modos de flexão são $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz e 112,55 Hz, que doze barras reproduzem em todos os dígitos mostrados e uma barra erra por 11 % e 27 %. O terceiro modo aqui não é de flexão: a viga vibra ao longo do seu comprimento, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, como o apoio móvel permite.

## Quando o cálculo falha {#when-solving-fails}

Um mecanismo que leva massa não é um erro: o seu movimento livre aparece como um modo com `omega` 0 (ou um fio acima) e `period` `Infinity`. Um mecanismo em que nada leva massa não pode ser condensado, e `solve()` lança:

```text
RangeError: The structure is a mechanism where it carries no mass
```

A teoria, resolvida à mão, está em [Como o EduBeam resolve um modelo](/pt/elements/analysis#modal-analysis); a [análise modal](/pt/essentials/modal-analysis) do aplicativo usa este solver.
