---
title: Doğal titreşim
description: "@edubeam/fem'in ModalSolver sınıfıyla doğal frekanslar ve mod şekilleri: tekil kütleler ve çubuklar boyunca kütleler, döndürdüğü modlar, bir mod şeklinin okunması ve çizilmesi."
order: 11.5
source: site
---

# Doğal titreşim {#natural-vibration}

`ModalSolver`, bir yapının serbest, sönümsüz titreşiminin doğal frekanslarını ve mod şekillerini bulur: $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. `LinearStaticSolver` ile aynı modeli, yani düğümleri, çubukları, mesnetleri ve mafsalları alır ve bunlar aynı şekilde kurulur. Eklediği şey kütledir; kütle de yük gibi yerleştirilir. 0.4.0'dan itibaren kullanılabilir.

## Konsolda bir kütle {#a-mass-on-a-cantilever}

3 m'lik bir konsolun ucunda 500 kg'lık bir kütle; konsol, kendi kütlesi olmayan bir IPE 300:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, kaymada rijit
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // ankastre
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // uçta 500 kg
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Çıktı]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Elle: kirişe dik doğrultuda kütle, $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m rijitliğinde bir yay üzerinde durur; dolayısıyla $\omega = \sqrt{k/m} = 62{,}45$ rad/s ve $f = \omega/2\pi = 9{,}939$ Hz. İkinci mod kütleyi kiriş boyunca, $EA/L$'ye karşı hareket ettirir: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Kütleler {#masses}

Kütleler birinci yükleme durumuna, `modal.loadCases[0]`'a aittir ve yükler gibi yerleştirilir:

| Metot | Birim | Yerleştirdiği |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | düğümle birlikte x ve z doğrultusunda aynı şekilde hareket eden tekil bir kütle |
| `createBeamMass(member, mass)` | kg/m | çubuk boyunca düzgün yayılı bir kütle: çubuğun kendi kütlesi veya taşıdığı şey |

Her biri kütleyi, bir `NodalMass` veya bir `BeamMass` nesnesini döndürür; bunlar `lc.nodalMassList` ve `lc.elementMassList` içinde tutulur. Etiket `target`, değer `mass` özelliğindedir ve yeniden çözmeden önce değiştirilebilir.

- **Malzemeden hiçbir şey gelmez.** Malzemenin `d` yoğunluğu kullanılmaz: siz `createBeamMass` ile kütle verene kadar çubuğun kütlesi yoktur; kendi kütlesi için $\rho A$ verin.
- **Kütlenin yönü yoktur** ve yerçekimi yoktur: tekil bir kütle x ve z doğrultusundaki ivmeye aynı şekilde direnç gösterir ve dönme ataleti yoktur.
- **Yalnızca kütleler hesaba katılır.** Yükleme durumundaki kuvvetler, sıcaklık yüklemeleri ve öngörülen yer değiştirmeler yok sayılır; mesnetler serbestlik derecelerini sıfırda tutar.

`LinearStaticSolver` da kütleleri kabul eder ve yok sayar; böylece tek bir model iki analize de hizmet edebilir. Kütleleri yalnızca `ModalSolver` okur.

## Modlar {#modes}

`solve()` çağrısından sonra `modal.modes` modları en düşükten başlayarak listeler:

| Üye | Birim | Açıklama |
| --- | --- | --- |
| `omega` | rad/s | açısal frekans $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; mekanizmada `Infinity` |
| `shape` | | mod şekli, `lc.r` gibi her denklem numarası için bir değer (tutulu serbestlik dereceleri 0) |

Şekil, $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$ olacak ve en büyük bileşeni pozitif olacak şekilde ölçeklenir; büyüklüğünün başka bir anlamı yoktur. Onu düğüm veya çubuk üzerinden okuyun:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B aşağı, 1/√500 kadar hareket eder ve döner

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: çubuk boyunca 4 noktada şekil, global z
```

`getModeDisplacements(mode, dofs)`, statikteki `getUnknowns` gibi, bir düğümün yer değiştirmelerini kendi eksenlerinde verir. `computeGlobalModeShape(mode, n)`, mafsallar dahil, çubuk boyunca n + 1 noktada global x ve z doğrultusunda `{ u, w }` verir. [@edubeam/plot](/tr/plot/functions#a-standalone-svg-file) bir modu `modelFromSolver(modal, { mode: 0 })` ile çizer.

## Kaç mod {#how-many-modes}

Kütle taşıyan her serbest serbestlik derecesi için bir mod vardır. Serbest bir düğümdeki tekil kütle iki mod verir, x ve z; çubuk kütlesi ise uçlarının dönmelerine de kütle verir. Kütlesiz serbestlik derecelerinin, örneğin tekil bir kütlenin altındaki dönmenin, ataleti yoktur: bunlar statik yoğunlaştırmayla çıkarılır ve `shape` içindeki değerleri, kütlelerin onlara dayattığı değerlerdir. Hiç kütlesi olmayan bir modelin çözümünde mod çıkmaz: `modes` `[]` olur.

## Boyunca kütle olan çubukları bölün {#divide-members-with-mass-along-them}

Kütlesiz bir çubuk üzerindeki tekil kütle kesindir. Çubuk boyunca yayılı bir kütle ise çubuğun tutarlı kütle matrisini kullanır: birinci mod için çok iyidir, dalgaları çubuktan kısa olan yüksek modlar için giderek daha az iyi. Bu modları tanımlamak için çubuğu bölün. Kendi kütlesiyle, 42,2 kg/m, 6 m'lik basit mesnetli bir IPE 300:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Kendi kütlesiyle, 42,2 kg/m, n çubuğa bölünmüş 6 m'lik basit mesnetli bir IPE 300 */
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

```text [Çıktı]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Eğilme modları $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$'dür: 28,14 Hz ve 112,55 Hz; on iki çubuk bunları gösterilen her basamakta tutturur, tek çubuk ise %11 ve %27 ıskalar. Buradaki üçüncü mod eğilme değildir: kayıcı mesnet izin verdiği için kiriş boyuna doğrultuda titreşir, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz.

## Çözüm başarısız olduğunda {#when-solving-fails}

Kütle taşıyan bir mekanizma hata değildir: serbest hareketi, `omega` değeri 0 (veya 0'ın hemen üstünde) ve `period` değeri `Infinity` olan bir mod olarak çıkar. Hiçbir yerinde kütle olmayan bir mekanizma statik yoğunlaştırmayla çıkarılamaz ve `solve()` hata fırlatır:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Elle çözülmüş teorisi [EduBeam modeli nasıl çözer](/tr/elements/analysis#modal-analysis) sayfasındadır; uygulamanın [modal analizi](/tr/essentials/modal-analysis) bu çözücüyü kullanır.
