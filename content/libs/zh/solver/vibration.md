---
title: 自由振动
description: "用 @edubeam/fem 的 ModalSolver 求自振频率和振型：集中质量和沿杆件分布的质量、它返回的振型，以及如何读取和绘制振型。"
order: 11.5
source: site
---

# 自由振动 {#natural-vibration}

`ModalSolver` 求结构无阻尼自由振动的自振频率和振型，$\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$。它使用与 `LinearStaticSolver` 相同的模型，即节点、杆件、支座和铰，建立方法也相同。它增加的是质量，像荷载一样施加。从 0.4.0 版起提供。

## 悬臂梁上的质量 {#a-mass-on-a-cantilever}

3 m 长悬臂梁端部的 500 kg 质量，梁为本身没有质量的 IPE 300：

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300，不计剪切变形
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // 固定端
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 端部 500 kg
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [输出]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

手算：在垂直于梁的方向上，质量支承在刚度为 $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m 的弹簧上，所以 $\omega = \sqrt{k/m} = 62.45$ rad/s，$f = \omega/2\pi = 9.939$ Hz。第二阶振型中质量沿梁轴运动，由 $EA/L$ 抵抗：$\sqrt{EA/(mL)}/2\pi = 138.1$ Hz。

## 质量 {#masses}

质量属于第一个荷载工况 `modal.loadCases[0]`，像荷载一样施加：

| 方法 | 单位 | 施加 |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | 集中质量，随节点在 x 和 z 方向同样运动 |
| `createBeamMass(member, mass)` | kg/m | 沿杆件均匀分布的质量：杆件的自身质量，或它承载的质量 |

两者都返回所创建的质量，即 `NodalMass` 或 `BeamMass`；它们保存在 `lc.nodalMassList` 和 `lc.elementMassList` 中，标签在 `target` 中，数值在 `mass` 中，重新求解前可以修改。

- **质量不来自材料。** 材料的密度 `d` 不会被使用：在你用 `createBeamMass` 指定质量之前，杆件没有质量；其自身质量为 $\rho A$。
- **质量没有方向**，也没有重力：集中质量在 x 和 z 方向同样抵抗加速度，没有转动惯量。
- **只有质量起作用。** 荷载工况中的力、温度荷载和给定位移都被忽略，支座使其自由度保持为零。

`LinearStaticSolver` 也接受质量，但会忽略它们，因此同一个模型可以用于两种分析；只有 `ModalSolver` 读取质量。

## 振型 {#modes}

`solve()` 之后，`modal.modes` 按从低到高的顺序列出振型：

| 成员 | 单位 | 说明 |
| --- | --- | --- |
| `omega` | rad/s | 圆频率 $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$；机构为 `Infinity` |
| `shape` | | 振型，与 `lc.r` 一样每个方程编号一个值（受约束自由度为 0） |

振型归一化为 $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$，最大分量为正；除此之外，它的大小没有任何意义。通过节点或杆件读取它：

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]：B 向下移动 1/√500，并发生转动

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]：沿杆件 4 个点处的振型，整体坐标 z
```

`getModeDisplacements(mode, dofs)` 给出节点在其自身坐标系中的位移，与静力分析中的 `getUnknowns` 相同。`computeGlobalModeShape(mode, n)` 给出沿杆件 n + 1 个点处整体坐标 x 和 z 方向的 `{ u, w }`，包括铰的影响。[@edubeam/plot](/zh/plot/functions#a-standalone-svg-file) 用 `modelFromSolver(modal, { mode: 0 })` 绘制振型。

## 振型的数量 {#how-many-modes}

每个带有质量的未约束自由度对应一阶振型。自由节点上的集中质量给出两阶，即 x 和 z 方向；杆件质量还使杆端转角带有质量。没有质量的自由度，例如集中质量下方的转角，没有惯性：它们被静力凝聚掉，它们在 `shape` 中的值是质量迫使它们达到的值。完全没有质量的模型求解后没有振型：`modes` 为 `[]`。

## 为沿杆件分布的质量划分杆件 {#divide-members-with-mass-along-them}

无质量杆件上的集中质量是精确的。沿杆件分布的质量使用杆件的一致质量矩阵：对第一阶振型非常准确，对波长比杆件还短的高阶振型则越来越差。划分杆件，才能描述这些振型。以计入自身质量 42.2 kg/m 的 6 m 简支 IPE 300 梁为例：

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** 6 m 简支 IPE 300 梁，自身质量 42.2 kg/m，划分为 n 根杆件 */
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

```text [输出]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

弯曲振型为 $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$：28.14 Hz 和 112.55 Hz，十二根杆件时显示的每一位数字都吻合，一根杆件时分别偏差 11 % 和 27 %。这里的第三阶振型不是弯曲振型：梁沿长度方向振动，$\frac{\pi}{2L}\sqrt{EA/\mu} = 215.6$ Hz，这是滑动铰支座所允许的。

## 求解失败时 {#when-solving-fails}

带有质量的机构不算错误：它的自由运动表现为 `omega` 为 0（或略大于 0）、`period` 为 `Infinity` 的振型。没有任何质量的机构无法被凝聚掉，`solve()` 会抛出异常：

```text
RangeError: The structure is a mechanism where it carries no mass
```

手算推导的理论见[EduBeam 如何求解模型](/zh/elements/analysis#modal-analysis)；应用中的[模态分析](/zh/essentials/modal-analysis)使用的就是这个求解器。
