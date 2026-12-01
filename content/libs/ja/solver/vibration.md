---
title: 固有振動
description: "@edubeam/fem の ModalSolver による固有振動数とモード形：節点の点質量と部材に沿った質量、返されるモード、モード形の読み出し方と描き方。"
order: 11.5
source: site
---

# 固有振動 {#natural-vibration}

`ModalSolver` は、構造物の減衰のない自由振動の固有振動数とモード形 $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$ を求めます。モデルは `LinearStaticSolver` と同じで、節点、部材、支点、ヒンジを同じように作ります。加わるのは質量で、荷重と同じように配置します。0.4.0 から使えます。

## 片持ち梁の先端の質量 {#a-mass-on-a-cantilever}

長さ 3 m の片持ち梁の先端に 500 kg の質量を置きます。梁は IPE 300 で、それ自体の質量はありません。

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300、せん断変形なし
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // 固定
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 先端に 500 kg
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [出力]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

手計算では、梁に直交する方向について、質量はばね $k = 3EI/L^3 = 3 \cdot 17{,}548 / 27 = 1950$ kN/m の上にあるので、$\omega = \sqrt{k/m} = 62.45$ rad/s、$f = \omega/2\pi = 9.939$ Hz です。2 次モードでは質量が梁の材軸方向に、$EA/L$ に抗して動きます：$\sqrt{EA/(mL)}/2\pi = 138.1$ Hz。

## 質量 {#masses}

質量は最初の荷重ケース `modal.loadCases[0]` に属し、荷重と同じように配置します。

| メソッド | 単位 | 配置するもの |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | 点質量。節点とともに x 方向にも z 方向にも同じように動く |
| `createBeamMass(member, mass)` | kg/m | 部材に沿って一様に分布する質量：部材の自重、または部材が支えるもの |

どちらも質量オブジェクト（`NodalMass` または `BeamMass`）を返します。それらは `lc.nodalMassList` と `lc.elementMassList` に保持され、ラベルは `target`、値は `mass` にあり、解き直す前に変更できます。

- **材料から質量は生じません。** 材料の密度 `d` は使われません。部材は `createBeamMass` で質量を与えるまで質量をもちません。自重なら $\rho A$ です。
- **質量には向きがなく**、重力もありません。点質量は x 方向にも z 方向にも同じように加速度に抵抗し、回転慣性はありません。
- **使われるのは質量だけです。** 荷重ケースの力、温度荷重、強制変位は無視され、支点は自由度を 0 に保ちます。

`LinearStaticSolver` も質量を受け付けますが、無視します。そのため 1 つのモデルを両方の解析に使えます。質量を読むのは `ModalSolver` だけです。

## モード {#modes}

`solve()` の後、`modal.modes` に低次から順にモードが並びます。

| 名前 | 単位 | 説明 |
| --- | --- | --- |
| `omega` | rad/s | 円振動数 $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$。不安定構造では `Infinity` |
| `shape` | | モード形。`lc.r` と同じく方程式番号ごとに 1 つの値（拘束された自由度は 0） |

モード形は $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$ となるよう正規化され、最大の成分が正になります。その大きさにはそれ以外の意味はありません。節点または部材を通して読み出します。

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]：B は下に 1/√500 動き、回転する

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]：部材に沿った 4 点でのモード形、グローバル z
```

`getModeDisplacements(mode, dofs)` は、静的解析での `getUnknowns` と同じく、節点の変位を節点の座標軸で返します。`computeGlobalModeShape(mode, n)` は、部材に沿った n + 1 点での `{ u, w }` をグローバル座標系の x と z で返します。ヒンジも考慮されます。[@edubeam/plot](/ja/plot/functions#a-standalone-svg-file) では `modelFromSolver(modal, { mode: 0 })` でモードを描けます。

## モードの数 {#how-many-modes}

モードは、質量をもつ自由な自由度 1 つにつき 1 つあります。自由な節点の点質量は x と z の 2 つを生みます。部材の質量は、両端の回転にも質量を与えます。点質量の下の回転のように質量のない自由度には慣性がないので、静的に縮約され、`shape` でのその値は質量によって決まる値になります。質量がまったくないモデルを解くとモードは得られず、`modes` は `[]` です。

## 質量が分布する部材は分割する {#divide-members-with-mass-along-them}

質量のない部材の上の点質量は厳密です。部材に沿った質量には部材の整合質量マトリクスが使われ、1 次モードには非常に精度がよいものの、波長が部材より短い高次のモードほど精度が落ちます。それらを表すには部材を分割します。自重 42.2 kg/m の IPE 300 の、スパン 6 m の単純梁の場合：

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** 自重 42.2 kg/m、スパン 6 m の IPE 300 の単純梁を n 本の部材で */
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

```text [出力]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

曲げのモードは $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$ で、28.14 Hz と 112.55 Hz です。部材 12 本では表示された桁まで一致し、部材 1 本では 11 % と 27 % ずれます。ここでの 3 次モードは曲げではありません。ローラーが許すので、梁が材軸方向に振動するモード $\frac{\pi}{2L}\sqrt{EA/\mu} = 215.6$ Hz です。

## 解析に失敗するとき {#when-solving-fails}

質量をもつ不安定構造はエラーではありません。その自由な動きは、`omega` が 0（またはわずかに大きい値）、`period` が `Infinity` のモードとして現れます。どこにも質量のない不安定構造は縮約できないので、`solve()` が例外を投げます。

```text
RangeError: The structure is a mechanism where it carries no mass
```

理論の手計算による説明は [EduBeam がモデルを解く仕組み](/ja/elements/analysis#modal-analysis)にあり、アプリの[固有値解析](/ja/essentials/modal-analysis)はこのソルバーを使っています。
