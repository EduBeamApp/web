---
title: การสั่นอิสระ
description: "ความถี่ธรรมชาติและรูปร่างโหมดด้วย ModalSolver ของ @edubeam/fem: มวลเป็นจุดและมวลตามชิ้นส่วน โหมดที่คืนค่า และวิธีอ่านและวาดรูปร่างโหมด"
order: 11.5
source: site
---

# การสั่นอิสระ {#natural-vibration}

`ModalSolver` หาความถี่ธรรมชาติและรูปร่างโหมดของการสั่นอิสระโดยไม่มีความหน่วงของโครงสร้าง $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$ ใช้โมเดลแบบเดียวกับ `LinearStaticSolver` ทั้งโหนด ชิ้นส่วน จุดรองรับ และจุดหมุน สร้างด้วยวิธีเดียวกัน สิ่งที่เพิ่มเข้ามาคือมวล ซึ่งวางแบบเดียวกับแรงกระทำ ใช้ได้ตั้งแต่ 0.4.0

## มวลบนคานยื่น {#a-mass-on-a-cantilever}

มวล 500 kg ที่ปลายคานยื่นยาว 3 m เป็น IPE 300 ที่ไม่มีมวลของตัวเอง

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300 แข็งเกร็งต่อแรงเฉือน
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // ยึดแน่น
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg ที่ปลาย
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [เอาต์พุต]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

ตรวจด้วยมือ: ในทิศตั้งฉากกับคาน มวลอยู่บนสปริง $k = 3EI/L^3 = 3 \cdot 17{,}548 / 27 = 1950$ kN/m จึงได้ $\omega = \sqrt{k/m} = 62.45$ rad/s และ $f = \omega/2\pi = 9.939$ Hz โหมดที่สองทำให้มวลเคลื่อนที่ตามแนวคาน ต้านด้วย $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138.1$ Hz

## มวล {#masses}

มวลอยู่ในกรณีแรงกระทำแรก `modal.loadCases[0]` และวางแบบเดียวกับแรงกระทำ

| เมธอด | หน่วย | สิ่งที่วาง |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | มวลเป็นจุด ซึ่งเคลื่อนที่ไปกับโหนดทั้งในทิศ x และ z เท่ากัน |
| `createBeamMass(member, mass)` | kg/m | มวลที่กระจายสม่ำเสมอตามชิ้นส่วน: มวลของชิ้นส่วนเอง หรือสิ่งที่ชิ้นส่วนรับไว้ |

แต่ละเมธอดคืนมวลเป็น `NodalMass` หรือ `BeamMass` ซึ่งเก็บไว้ใน `lc.nodalMassList` และ `lc.elementMassList` โดยมีชื่อใน `target` และค่าใน `mass` ซึ่งเปลี่ยนได้ก่อนคำนวณใหม่

- **ไม่มีมวลใดมาจากวัสดุ** ความหนาแน่น `d` ของวัสดุไม่ถูกใช้: ชิ้นส่วนไม่มีมวลจนกว่าคุณจะใส่ให้ด้วย `createBeamMass` คือ $\rho A$ สำหรับมวลของชิ้นส่วนเอง
- **มวลไม่มีทิศทาง** และไม่มีแรงโน้มถ่วง: มวลเป็นจุดต้านความเร่งในทิศ x และ z เท่ากัน และไม่มีความเฉื่อยต่อการหมุน
- **นับเฉพาะมวล** แรง แรงกระทำเนื่องจากอุณหภูมิ และการกระจัดที่กำหนดในกรณีแรงกระทำจะถูกละเลย และจุดรองรับยึด DOF ของตัวเองไว้ที่ศูนย์

`LinearStaticSolver` รับมวลได้เช่นกันแต่ไม่สนใจ โมเดลเดียวจึงใช้ได้กับทั้งสองการวิเคราะห์ มีเพียง `ModalSolver` ที่อ่านมวล

## โหมด {#modes}

หลัง `solve()` แล้ว `modal.modes` จะมีรายการโหมด เรียงจากต่ำสุด

| สมาชิก | หน่วย | คำอธิบาย |
| --- | --- | --- |
| `omega` | rad/s | ความถี่เชิงมุม $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$ เป็น `Infinity` สำหรับกลไก |
| `shape` | | รูปร่างโหมด หนึ่งค่าต่อหมายเลขสมการแบบเดียวกับ `lc.r` (DOF ที่ถูกยึดเป็น 0) |

รูปร่างโหมดปรับมาตราส่วนให้ $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$ และองค์ประกอบที่มากที่สุดเป็นบวก ขนาดของมันไม่มีความหมายอื่น อ่านค่าผ่านโหนดหรือชิ้นส่วน:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B เคลื่อนที่ลง 1/√500 และหมุน

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: รูปร่างที่ 4 จุดตามชิ้นส่วน ในแกน z รวม
```

`getModeDisplacements(mode, dofs)` ให้การกระจัดของโหนดในแกนของโหนดเอง เหมือนที่ `getUnknowns` ให้ในการวิเคราะห์สถิต `computeGlobalModeShape(mode, n)` ให้ `{ u, w }` ในแกน x และ z รวม ที่ n + 1 จุดตามชิ้นส่วน รวมถึงที่จุดหมุน [@edubeam/plot](/th/plot/functions#a-standalone-svg-file) วาดโหมดด้วย `modelFromSolver(modal, { mode: 0 })`

## จำนวนโหมด {#how-many-modes}

DOF อิสระที่มีมวลแต่ละตัวให้หนึ่งโหมด มวลเป็นจุดบนโหนดอิสระให้สองโหมด คือ x และ z ของมัน มวลตามชิ้นส่วนยังให้มวลแก่มุมหมุนที่ปลายของชิ้นส่วนด้วย DOF ที่ไม่มีมวล เช่น มุมหมุนใต้มวลเป็นจุด ไม่มีความเฉื่อย จึงถูกลดรูปแบบสถิตออก และค่าของ DOF เหล่านั้นใน `shape` คือค่าที่มวลบังคับให้ โมเดลที่ไม่มีมวลเลยคำนวณได้โดยไม่มีโหมด: `modes` เป็น `[]`

## แบ่งชิ้นส่วนที่มีมวลตามแนว {#divide-members-with-mass-along-them}

มวลเป็นจุดบนชิ้นส่วนที่ไม่มีมวลให้ผลแม่นตรง มวลตามชิ้นส่วนใช้เมทริกซ์มวลแบบสอดคล้องของชิ้นส่วน: ดีมากสำหรับโหมดแรก แต่แย่ลงเรื่อย ๆ สำหรับโหมดที่สูงขึ้นซึ่งมีคลื่นสั้นกว่าชิ้นส่วน ให้แบ่งชิ้นส่วนเพื่ออธิบายโหมดเหล่านั้น ตัวอย่างคือ IPE 300 รองรับธรรมดายาว 6 m ที่มีมวลของตัวเอง 42.2 kg/m

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** IPE 300 รองรับธรรมดายาว 6 m มวลของตัวเอง 42.2 kg/m แบ่งเป็น n ชิ้นส่วน */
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

```text [เอาต์พุต]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

โหมดการดัดคือ $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28.14 Hz และ 112.55 Hz ซึ่งสิบสองชิ้นส่วนให้ตรงทุกหลักที่แสดง ส่วนชิ้นส่วนเดียวคลาดไป 11 % และ 27 % โหมดที่สามในที่นี้ไม่ใช่การดัด: คานสั่นตามความยาวของตัวเอง $\frac{\pi}{2L}\sqrt{EA/\mu} = 215.6$ Hz เพราะล้อเลื่อนยอมให้เคลื่อนที่ได้

## เมื่อคำนวณไม่สำเร็จ {#when-solving-fails}

กลไกที่มีมวลไม่ถือเป็นข้อผิดพลาด: การเคลื่อนที่อิสระของมันออกมาเป็นโหมดที่มี `omega` เป็น 0 (หรือมากกว่าเพียงเล็กน้อย) และ `period` เป็น `Infinity` ส่วนกลไกที่ไม่มีส่วนใดมีมวลจะลดรูปออกไม่ได้ และ `solve()` จะ throw

```text
RangeError: The structure is a mechanism where it carries no mass
```

ทฤษฎีพร้อมการคำนวณด้วยมืออยู่ในหน้า [EduBeam คำนวณโมเดลอย่างไร](/th/elements/analysis#modal-analysis) และ [การวิเคราะห์โหมด](/th/essentials/modal-analysis) ของแอปใช้ตัวคำนวณนี้
