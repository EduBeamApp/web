---
title: Dao động riêng
description: "Tần số dao động riêng và dạng dao động với ModalSolver của @edubeam/fem: khối lượng tập trung và khối lượng dọc thanh, các dạng dao động mà nó trả về, và cách đọc và vẽ một dạng dao động."
order: 11.5
source: site
---

# Dao động riêng {#natural-vibration}

`ModalSolver` tìm tần số dao động riêng và dạng dao động của dao động tự do, không cản của kết cấu, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Nó dùng cùng mô hình với `LinearStaticSolver`, gồm nút, thanh, gối tựa và khớp, dựng theo cùng một cách. Thứ nó thêm vào là khối lượng, được đặt giống như tải trọng. Có từ bản 0.4.0.

## Khối lượng trên dầm công xôn {#a-mass-on-a-cantilever}

Khối lượng 500 kg ở đầu tự do của dầm công xôn dài 3 m, một thanh IPE 300 không có khối lượng bản thân:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, không biến dạng trượt
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // ngàm
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg tại đầu tự do
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Đầu ra]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Tính tay: theo phương vuông góc với dầm, khối lượng nằm trên một lò xo $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, nên $\omega = \sqrt{k/m} = 62{,}45$ rad/s và $f = \omega/2\pi = 9{,}939$ Hz. Dạng thứ hai làm khối lượng chuyển động dọc theo dầm, chống lại $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Khối lượng {#masses}

Khối lượng thuộc về trường hợp tải đầu tiên, `modal.loadCases[0]`, và được đặt giống như tải trọng:

| Phương thức | Đơn vị | Đặt |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | một khối lượng tập trung, chuyển động cùng nút theo x và z như nhau |
| `createBeamMass(member, mass)` | kg/m | một khối lượng phân bố đều dọc theo thanh: khối lượng bản thân của thanh, hoặc thứ mà thanh mang |

Mỗi phương thức trả về khối lượng đó, một `NodalMass` hoặc một `BeamMass`; chúng được lưu trong `lc.nodalMassList` và `lc.elementMassList`, với nhãn trong `target` và giá trị trong `mass`, mà bạn có thể đổi trước khi giải lại.

- **Vật liệu không đóng góp gì.** Khối lượng riêng `d` của vật liệu không được dùng: thanh không có khối lượng cho đến khi bạn gán cho nó bằng `createBeamMass`, $\rho A$ cho khối lượng bản thân.
- **Khối lượng không có phương** và không có trọng lực: khối lượng tập trung cản gia tốc theo x và z như nhau, và không có quán tính xoay.
- **Chỉ khối lượng được tính.** Lực, tải nhiệt độ và chuyển vị cưỡng bức trong trường hợp tải bị bỏ qua, còn gối tựa giữ các bậc tự do của chúng bằng không.

`LinearStaticSolver` cũng chấp nhận khối lượng và bỏ qua chúng, nên một mô hình có thể dùng cho cả hai phân tích; chỉ `ModalSolver` đọc chúng.

## Các dạng dao động {#modes}

Sau `solve()`, `modal.modes` liệt kê các dạng dao động, xếp từ thấp nhất:

| Thành viên | Đơn vị | Mô tả |
| --- | --- | --- |
| `omega` | rad/s | tần số vòng $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` với hệ biến hình |
| `shape` | | dạng dao động, mỗi số hiệu phương trình một giá trị, như `lc.r` (bậc tự do bị chặn bằng 0) |

Hình dạng được chuẩn hóa sao cho $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, thành phần lớn nhất dương; độ lớn của nó không mang ý nghĩa nào khác. Đọc nó qua nút hoặc qua thanh:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B đi xuống, 1/√500, và xoay

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: hình dạng tại 4 điểm dọc theo thanh, theo z tổng thể
```

`getModeDisplacements(mode, dofs)` cho chuyển vị của nút theo hệ trục riêng của nút, như `getUnknowns` trong bài toán tĩnh. `computeGlobalModeShape(mode, n)` cho `{ u, w }` theo x và z tổng thể tại n + 1 điểm dọc theo thanh, kể cả khi có khớp. [@edubeam/plot](/vi/plot/functions#a-standalone-svg-file) vẽ một dạng dao động bằng `modelFromSolver(modal, { mode: 0 })`.

## Có bao nhiêu dạng dao động {#how-many-modes}

Mỗi bậc tự do tự do mang khối lượng cho một dạng dao động. Khối lượng tập trung trên một nút tự do cho hai dạng, theo x và z; khối lượng dọc thanh còn gán khối lượng cho góc xoay ở hai đầu thanh. Các bậc tự do không có khối lượng, chẳng hạn góc xoay dưới một khối lượng tập trung, không có quán tính: chúng được khử bằng ngưng tụ tĩnh, và giá trị của chúng trong `shape` là những gì các khối lượng buộc chúng phải theo. Mô hình hoàn toàn không có khối lượng thì giải ra không có dạng dao động nào: `modes` là `[]`.

## Chia thanh có khối lượng dọc theo nó {#divide-members-with-mass-along-them}

Khối lượng tập trung trên thanh không có khối lượng là chính xác. Khối lượng dọc theo thanh dùng ma trận khối lượng nhất quán của thanh: rất tốt cho dạng thứ nhất, kém dần với các dạng cao hơn, có bước sóng ngắn hơn thanh. Hãy chia thanh để mô tả chúng. Dầm đơn giản IPE 300 dài 6 m với khối lượng bản thân, 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Dầm đơn giản IPE 300 dài 6 m với khối lượng bản thân 42,2 kg/m, chia thành n thanh */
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

```text [Đầu ra]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Các dạng uốn là $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz và 112,55 Hz, mười hai thanh cho đúng đến từng chữ số hiển thị, còn một thanh sai 11 % và 27 %. Dạng thứ ba ở đây không phải dạng uốn: dầm dao động dọc theo chiều dài của nó, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, vì gối di động cho phép như vậy.

## Khi giải thất bại {#when-solving-fails}

Hệ biến hình mang khối lượng không phải là lỗi: chuyển động tự do của nó xuất hiện thành một dạng dao động với `omega` bằng 0 (hoặc nhỉnh hơn 0 một chút) và `period` bằng `Infinity`. Hệ biến hình mà không có gì mang khối lượng thì không thể ngưng tụ được, và `solve()` ném lỗi:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Lý thuyết, kèm tính tay, có trong trang [EduBeam giải mô hình như thế nào](/vi/elements/analysis#modal-analysis); [phân tích dao động riêng](/vi/essentials/modal-analysis) của ứng dụng dùng chính bộ giải này.
