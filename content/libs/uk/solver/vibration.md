---
title: Власні коливання
description: "Власні частоти й форми коливань за допомогою ModalSolver з @edubeam/fem: зосереджені маси й маси вздовж стрижнів, форми, які він повертає, і як прочитати й намалювати форму коливань."
order: 11.5
source: site
---

# Власні коливання {#natural-vibration}

`ModalSolver` знаходить власні частоти й форми вільних незгасних коливань конструкції, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Він працює з тією самою моделлю, що й `LinearStaticSolver`, тобто з вузлами, стрижнями, опорами й шарнірами, побудованими так само. Додає він масу, яку задають так само, як навантаження. Доступний з версії 0.4.0.

## Маса на консолі {#a-mass-on-a-cantilever}

Маса 500 kg на кінці консолі завдовжки 3 m з IPE 300, який власної маси не має:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, без деформацій зсуву
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // защемлення
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg на кінці
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Вивід]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Вручну: поперек балки маса стоїть на пружині $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, тож $\omega = \sqrt{k/m} = 62{,}45$ rad/s і $f = \omega/2\pi = 9{,}939$ Hz. Друга форма рухає масу вздовж балки проти $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Маси {#masses}

Маси належать до першого випадку навантаження, `modal.loadCases[0]`, і задаються як навантаження:

| Метод | Одиниця | Задає |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | зосереджену масу, що рухається разом із вузлом однаково в x і z |
| `createBeamMass(member, mass)` | kg/m | масу, рівномірно розподілену вздовж стрижня: його власну або ту, яку він несе |

Кожен метод повертає масу, `NodalMass` або `BeamMass`; вони зберігаються в `lc.nodalMassList` і `lc.elementMassList`, з позначкою в `target` і значенням у `mass`, яке можна змінити перед повторним розрахунком.

- **Від матеріалу нічого не береться.** Густина матеріалу `d` не використовується: стрижень не має маси, доки ви не задасте її через `createBeamMass`, для власної маси це $\rho A$.
- **Маса не має напрямку**, і сили тяжіння немає: зосереджена маса однаково чинить опір прискоренню в x і z і не має інерції обертання.
- **Враховуються лише маси.** Сили, температурні навантаження й задані переміщення у випадку навантаження ігноруються, а опори утримують свої ступені вільності нульовими.

`LinearStaticSolver` теж приймає маси й ігнорує їх, тож одна модель може слугувати для обох розрахунків; зчитує їх лише `ModalSolver`.

## Форми коливань {#modes}

Після `solve()` масив `modal.modes` містить форми коливань від найнижчої:

| Властивість | Одиниця | Опис |
| --- | --- | --- |
| `omega` | rad/s | колова частота $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` для механізму |
| `shape` | | форма коливань, одне значення на номер рівняння, як `lc.r` (закріплені ступені вільності 0) |

Форму масштабовано так, що $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, а її найбільша складова додатна; більше її розмір нічого не означає. Читайте її через вузол або стрижень:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B рухається вниз, 1/√500, і повертається

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: форма в 4 точках уздовж стрижня, глобальна z
```

`getModeDisplacements(mode, dofs)` дає переміщення вузла в його власних осях, як `getUnknowns` у статиці. `computeGlobalModeShape(mode, n)` дає `{ u, w }` у глобальних x і z в n + 1 точках уздовж стрижня, з урахуванням шарнірів. [@edubeam/plot](/uk/plot/functions#a-standalone-svg-file) малює форму коливань через `modelFromSolver(modal, { mode: 0 })`.

## Скільки форм коливань {#how-many-modes}

На кожен вільний ступінь вільності, що несе масу, припадає одна форма. Зосереджена маса у вільному вузлі дає дві, її x і z; маса стрижня дає масу також поворотам його кінців. Ступені вільності без маси, як-от поворот під зосередженою масою, не мають інерції: їх вилучають статичною конденсацією, а їхні значення в `shape` — це те, що їм нав’язують маси. Модель зовсім без маси не дає жодної форми: `modes` дорівнює `[]`.

## Поділ стрижнів із масою вздовж них {#divide-members-with-mass-along-them}

Зосереджена маса на стрижні без маси дає точний результат. Маса вздовж стрижня використовує узгоджену матрицю мас стрижня: дуже добру для першої форми, але дедалі менш точну для вищих, хвилі яких коротші за стрижень. Щоб їх описати, поділіть стрижень. Шарнірно оперта балка IPE 300 прольотом 6 m з власною масою 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Шарнірно оперта балка IPE 300 прольотом 6 m з власною масою 42,2 kg/m, з n стрижнів */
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

```text [Вивід]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Згинальні форми мають $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz і 112,55 Hz, з якими дванадцять стрижнів збігаються до останньої показаної цифри, а один стрижень відхиляється на 11 % і 27 %. Третя форма тут не згинальна: балка коливається вздовж своєї довжини, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, бо шарнірно-рухома опора це дозволяє.

## Коли розрахунок не вдається {#when-solving-fails}

Механізм, що несе масу, не є помилкою: його вільний рух виходить як форма з `omega` 0 (або ледь більше) і `period` `Infinity`. Механізм, у якому маси немає, неможливо сконденсувати, і `solve()` викидає виняток:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Теорію, розібрану вручну, наведено на сторінці [Як EduBeam розраховує модель](/uk/elements/analysis#modal-analysis); [модальний розрахунок](/uk/essentials/modal-analysis) у застосунку використовує саме цей розв’язувач.
