---
title: Getaran alami
description: "Frekuensi alami dan bentuk mode dengan ModalSolver dari @edubeam/fem: massa titik dan massa di sepanjang batang, mode yang dikembalikannya, serta cara membaca dan menggambar bentuk mode."
order: 11.5
source: site
---

# Getaran alami {#natural-vibration}

`ModalSolver` mencari frekuensi alami dan bentuk mode dari getaran bebas tanpa redaman sebuah struktur, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Solver ini menerima model yang sama dengan `LinearStaticSolver`, yaitu joint, batang, tumpuan, dan sendi, yang disusun dengan cara yang sama. Yang ditambahkannya adalah massa, yang diletakkan seperti beban. Tersedia sejak 0.4.0.

## Massa pada kantilever {#a-mass-on-a-cantilever}

Massa 500 kg di ujung kantilever 3 m, sebuah IPE 300 yang tidak bermassa sendiri:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, kaku geser
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // terjepit
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg di ujung
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Keluaran]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Secara manual: dalam arah tegak lurus balok, massa itu berada pada pegas $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, sehingga $\omega = \sqrt{k/m} = 62{,}45$ rad/s dan $f = \omega/2\pi = 9{,}939$ Hz. Mode kedua menggerakkan massa searah balok, melawan $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Massa {#masses}

Massa termasuk dalam kasus beban pertama, `modal.loadCases[0]`, dan diletakkan seperti beban:

| Metode | Satuan | Meletakkan |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | massa titik, yang bergerak bersama joint dalam arah x dan z secara sama |
| `createBeamMass(member, mass)` | kg/m | massa yang tersebar merata di sepanjang batang: massanya sendiri, atau yang dipikulnya |

Masing-masing mengembalikan massanya, sebuah `NodalMass` atau `BeamMass`; massa itu disimpan di `lc.nodalMassList` dan `lc.elementMassList`, dengan label di `target` dan nilainya di `mass`, yang dapat Anda ubah sebelum menghitung lagi.

- **Tidak ada yang berasal dari material.** Massa jenis `d` sebuah material tidak dipakai: batang tidak bermassa sampai Anda memberinya massa dengan `createBeamMass`, $\rho A$ untuk massanya sendiri.
- **Massa tidak memiliki arah** dan tidak ada gravitasi: massa titik menahan percepatan dalam arah x dan z secara sama, dan tidak memiliki inersia rotasi.
- **Hanya massa yang diperhitungkan.** Gaya, beban suhu, dan perpindahan yang ditetapkan dalam kasus beban diabaikan, dan tumpuan menahan DOF-nya pada nol.

`LinearStaticSolver` juga menerima massa dan mengabaikannya, sehingga satu model dapat dipakai untuk kedua analisis; hanya `ModalSolver` yang membacanya.

## Mode {#modes}

Setelah `solve()`, `modal.modes` mencantumkan mode-modenya, dari yang terendah:

| Properti | Satuan | Keterangan |
| --- | --- | --- |
| `omega` | rad/s | frekuensi sudut $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` untuk mekanisme |
| `shape` | | bentuk mode, satu nilai per nomor persamaan seperti `lc.r` (DOF yang ditahan 0) |

Bentuk mode diskalakan sehingga $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, dengan komponen terbesarnya positif; besarnya tidak memiliki arti lain. Bacalah melalui joint atau batang:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B bergerak ke bawah, 1/√500, dan berotasi

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: bentuknya di 4 titik di sepanjang batang, z global
```

`getModeDisplacements(mode, dofs)` memberikan perpindahan joint dalam sumbunya sendiri, seperti `getUnknowns` dalam statika. `computeGlobalModeShape(mode, n)` memberikan `{ u, w }` dalam x dan z global di n + 1 titik di sepanjang batang, termasuk sendi. [@edubeam/plot](/id/plot/functions#a-standalone-svg-file) menggambar mode dengan `modelFromSolver(modal, { mode: 0 })`.

## Berapa banyak mode {#how-many-modes}

Ada satu mode untuk setiap DOF bebas yang memikul massa. Massa titik pada joint bebas memberikan dua, x dan z-nya; massa batang juga memberi massa pada rotasi kedua ujungnya. DOF tanpa massa, misalnya rotasi di bawah massa titik, tidak memiliki inersia: DOF itu dikondensasi keluar secara statis, dan nilainya di `shape` adalah apa yang dipaksakan oleh massa padanya. Model tanpa massa sama sekali tidak menghasilkan mode: `modes` adalah `[]`.

## Bagi batang yang memikul massa di sepanjangnya {#divide-members-with-mass-along-them}

Massa titik pada batang tanpa massa bersifat eksak. Massa di sepanjang batang memakai matriks massa konsisten batang itu: sangat baik untuk mode pertama, makin kurang baik untuk mode yang lebih tinggi, yang gelombangnya lebih pendek daripada batangnya. Bagi batang untuk menggambarkannya. Balok sederhana IPE 300 sepanjang 6 m dengan massanya sendiri, 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Balok sederhana IPE 300 sepanjang 6 m dengan massanya sendiri, 42,2 kg/m, dalam n batang */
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

```text [Keluaran]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Mode lenturnya adalah $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz dan 112,55 Hz, yang dicapai dua belas batang sampai digit terakhir yang ditampilkan, sedangkan satu batang meleset 11 % dan 27 %. Mode ketiga di sini bukan mode lentur: balok bergetar searah panjangnya, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, karena rol memungkinkannya.

## Jika perhitungan gagal {#when-solving-fails}

Mekanisme yang memikul massa bukanlah galat: gerakan bebasnya muncul sebagai mode dengan `omega` 0 (atau sedikit di atasnya) dan `period` `Infinity`. Mekanisme yang tidak memikul massa sama sekali tidak dapat dikondensasi keluar, dan `solve()` memunculkan exception:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Teorinya, yang dihitung secara manual, ada di [Cara EduBeam menghitung model](/id/elements/analysis#modal-analysis); [analisis modal](/id/essentials/modal-analysis) di aplikasi memakai solver ini.
