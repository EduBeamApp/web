---
title: 고유진동
description: "@edubeam/fem의 ModalSolver로 구하는 고유진동수와 모드 형상: 절점의 집중 질량과 부재를 따른 질량, 반환되는 모드, 모드 형상을 읽고 그리는 방법."
order: 11.5
source: site
---

# 고유진동 {#natural-vibration}

`ModalSolver`는 구조물의 감쇠 없는 자유진동에 대한 고유진동수와 모드 형상 $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$를 구합니다. `LinearStaticSolver`와 같은 모델, 즉 같은 방법으로 만든 절점, 부재, 지점, 힌지를 씁니다. 추가되는 것은 질량이며, 하중처럼 배치합니다. 0.4.0부터 쓸 수 있습니다.

## 캔틸레버 위의 질량 {#a-mass-on-a-cantilever}

길이 3 m 캔틸레버 끝의 500 kg 질량입니다. 캔틸레버는 자기 질량이 없는 IPE 300입니다.

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, 전단 변형 없음
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // 고정
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 끝에 500 kg
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [출력]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

손으로 계산하면, 보에 수직인 방향으로 질량은 스프링 $k = 3EI/L^3 = 3 \cdot 17{,}548 / 27 = 1950$ kN/m 위에 있으므로 $\omega = \sqrt{k/m} = 62.45$ rad/s, $f = \omega/2\pi = 9.939$ Hz입니다. 2차 모드는 질량이 $EA/L$에 맞서 보의 축 방향으로 움직이는 모드로, $\sqrt{EA/(mL)}/2\pi = 138.1$ Hz입니다.

## 질량 {#masses}

질량은 첫 번째 하중조건 `modal.loadCases[0]`에 속하며, 하중처럼 배치합니다.

| 메서드 | 단위 | 배치하는 것 |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | 절점과 함께 x와 z 방향으로 똑같이 움직이는 집중 질량 |
| `createBeamMass(member, mass)` | kg/m | 부재를 따라 고르게 분포하는 질량: 부재의 자중 질량, 또는 부재가 받치는 것 |

각 메서드는 질량 `NodalMass` 또는 `BeamMass`를 반환합니다. 질량은 `lc.nodalMassList`와 `lc.elementMassList`에 보관되며, 레이블은 `target`에, 값은 `mass`에 있고 다시 풀기 전에 바꿀 수 있습니다.

- **재료에서 오는 질량은 없습니다.** 재료의 밀도 `d`는 쓰이지 않습니다. `createBeamMass`로 질량을 주기 전까지 부재에는 질량이 없으며, 자중 질량은 $\rho A$입니다.
- **질량에는 방향이 없고** 중력도 없습니다. 집중 질량은 x와 z 방향의 가속도에 똑같이 저항하며, 회전 관성은 없습니다.
- **질량만 고려합니다.** 하중조건의 힘, 온도하중, 강제변위는 무시되고, 지점은 해당 자유도를 0으로 고정합니다.

`LinearStaticSolver`도 질량을 받아들이지만 무시하므로, 모델 하나를 두 해석에 쓸 수 있습니다. 질량을 읽는 것은 `ModalSolver`뿐입니다.

## 모드 {#modes}

`solve()` 후 `modal.modes`에 모드가 낮은 것부터 나열됩니다.

| 멤버 | 단위 | 설명 |
| --- | --- | --- |
| `omega` | rad/s | 원진동수 $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$. 메커니즘이면 `Infinity` |
| `shape` | | 모드 형상, `lc.r`처럼 방정식 번호마다 값 하나(구속된 자유도는 0) |

모드 형상은 $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$이 되도록, 최대 성분이 양수가 되도록 정규화됩니다. 그 크기에는 다른 의미가 없습니다. 절점이나 부재를 통해 읽습니다.

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B는 1/√500만큼 아래로 움직이고 회전함

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: 부재를 따른 4개 점의 형상, 전체 좌표계 z
```

`getModeDisplacements(mode, dofs)`는 정적 해석의 `getUnknowns`처럼 절점의 좌표축 기준 변위를 줍니다. `computeGlobalModeShape(mode, n)`은 부재를 따른 n + 1개 점에서 전체 좌표계 x, z 방향의 `{ u, w }`를 힌지를 포함해 줍니다. [@edubeam/plot](/ko/plot/functions#a-standalone-svg-file)은 `modelFromSolver(modal, { mode: 0 })`으로 모드를 그립니다.

## 모드의 수 {#how-many-modes}

질량이 있는 자유 자유도마다 모드가 하나 있습니다. 자유 절점의 집중 질량은 x와 z 방향의 두 모드를 주고, 부재 질량은 양 끝의 회전에도 질량을 줍니다. 집중 질량 아래의 회전처럼 질량이 없는 자유도에는 관성이 없습니다. 이런 자유도는 정적 축약으로 소거되며, `shape`에 담긴 값은 질량이 그 자유도에 강제하는 값입니다. 질량이 전혀 없는 모델을 풀면 모드가 없습니다. `modes`는 `[]`입니다.

## 질량이 분포하는 부재는 나누기 {#divide-members-with-mass-along-them}

질량 없는 부재 위의 집중 질량은 정확합니다. 부재를 따라 분포하는 질량에는 부재의 일관 질량 행렬을 씁니다. 1차 모드에는 매우 정확하지만, 파장이 부재보다 짧은 고차 모드일수록 정확도가 떨어집니다. 고차 모드를 나타내려면 부재를 나누세요. 자중 질량 42.2 kg/m인 경간 6 m의 IPE 300 단순보는 다음과 같습니다.

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** 자중 질량 42.2 kg/m인 경간 6 m의 IPE 300 단순보, 부재 n개 */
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

```text [출력]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

휨 모드는 $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$로 28.14 Hz와 112.55 Hz입니다. 부재 12개는 표시된 자릿수까지 일치하고, 부재 1개는 11 %와 27 % 어긋납니다. 여기서 3차 모드는 휨 모드가 아닙니다. 롤러가 허용하므로 보가 길이 방향으로 진동하는 모드로, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215.6$ Hz입니다.

## 해석이 실패할 때 {#when-solving-fails}

질량을 가진 메커니즘은 오류가 아닙니다. 그 자유로운 움직임은 `omega`가 0(또는 0보다 아주 조금 큰 값)이고 `period`가 `Infinity`인 모드로 나옵니다. 질량이 전혀 없는 메커니즘은 축약해서 소거할 수 없으므로 `solve()`가 예외를 던집니다.

```text
RangeError: The structure is a mechanism where it carries no mass
```

손으로 풀어 본 이론은 [EduBeam의 해석 과정](/ko/elements/analysis#modal-analysis)에 있고, 앱의 [고유치 해석](/ko/essentials/modal-analysis)이 이 솔버를 씁니다.
