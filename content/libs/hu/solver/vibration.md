---
title: Sajátrezgés
description: "Sajátfrekvenciák és rezgésalakok az @edubeam/fem ModalSolver osztályával: koncentrált tömegek és a rudak mentén megoszló tömegek, a visszaadott rezgésalakok, valamint egy rezgésalak kiolvasása és megrajzolása."
order: 11.5
source: site
---

# Sajátrezgés {#natural-vibration}

A `ModalSolver` egy szerkezet szabad, csillapítatlan rezgésének sajátfrekvenciáit és rezgésalakjait határozza meg, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Ugyanazt a modellt veszi át, mint a `LinearStaticSolver`: csomópontokat, rudakat, támaszokat és csuklókat, ugyanúgy felépítve. Amit hozzátesz, az a tömeg, amelyet terhekhez hasonlóan helyezel el. A 0.4.0-s verziótól érhető el.

## Tömeg a konzolon {#a-mass-on-a-cantilever}

500 kg tömeg egy 3 m-es konzol végén; a konzol egy IPE 300, amelynek nincs saját tömege:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, nyírásra merev
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // befogás
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg a konzol végén
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Kimenet]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Kézzel: a tartóra merőlegesen a tömeg egy $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m merevségű rugón ül, így $\omega = \sqrt{k/m} = 62{,}45$ rad/s és $f = \omega/2\pi = 9{,}939$ Hz. A második rezgésalakban a tömeg a tartó tengelye mentén mozdul el, az $EA/L$ merevséggel szemben: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Tömegek {#masses}

A tömegek az első terhelési esethez, a `modal.loadCases[0]`-hoz tartoznak, és terhekhez hasonlóan helyezed el őket:

| Metódus | Mértékegység | Mit helyez el |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | koncentrált tömeget, amely x és z irányban egyformán a csomóponttal együtt mozdul |
| `createBeamMass(member, mass)` | kg/m | a rúd mentén egyenletesen megoszló tömeget: a saját tömegét, vagy amit hord |

Mindkettő visszaadja a tömeget, egy `NodalMass` vagy egy `BeamMass` objektumot; ezek az `lc.nodalMassList` és az `lc.elementMassList` listában tárolódnak, a jelöléssel a `target`, az értékkel a `mass` tulajdonságban, amelyet újbóli megoldás előtt módosíthatsz.

- **Az anyagból semmi sem származik.** Az anyag `d` sűrűségét a számítómag nem használja: a rúdnak nincs tömege, amíg a `createBeamMass` hívással meg nem adod, a saját tömegére $\rho A$-t.
- **A tömegnek nincs iránya**, és gravitáció sincs: a koncentrált tömeg x és z irányban egyformán ellenáll a gyorsulásnak, és nincs forgási tehetetlensége.
- **Csak a tömegek számítanak.** A terhelési eset erőit, hőmérsékleti terheit és előírt elmozdulásait a számítómag figyelmen kívül hagyja, a támaszok pedig nullán tartják a szabadságfokaikat.

A `LinearStaticSolver` is elfogadja a tömegeket, de figyelmen kívül hagyja őket, így egy modell mindkét számításhoz használható; csak a `ModalSolver` olvassa őket.

## Rezgésalakok {#modes}

A `solve()` után a `modal.modes` sorolja fel a rezgésalakokat, a legalacsonyabbal kezdve:

| Tag | Mértékegység | Leírás |
| --- | --- | --- |
| `omega` | rad/s | $\omega$ körfrekvencia |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; mechanizmusnál `Infinity` |
| `shape` | | a rezgésalak, egyenletszámonként egy érték, mint az `lc.r` esetén (a gátolt szabadságfokokon 0) |

Az alak úgy van skálázva, hogy $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$ legyen, és a legnagyobb komponense pozitív; a nagyságának nincs más jelentése. A csomóponton vagy a rúdon keresztül olvashatod ki:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B lefelé mozdul, 1/√500, és elfordul

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: az alak 4 pontban a rúd mentén, globális z irányban
```

A `getModeDisplacements(mode, dofs)` egy csomópont elmozdulásait adja meg a saját tengelyeiben, ahogy statikában a `getUnknowns`. A `computeGlobalModeShape(mode, n)` `{ u, w }` alakban, globális x és z irányban adja meg az alakot a rúd mentén n + 1 pontban, a csuklókat is figyelembe véve. Az [@edubeam/plot](/hu/plot/functions#a-standalone-svg-file) a `modelFromSolver(modal, { mode: 0 })` hívással rajzol meg egy rezgésalakot.

## Hány rezgésalak van {#how-many-modes}

Minden tömeget hordozó szabad szabadságfokhoz egy rezgésalak tartozik. Egy szabad csomóponton lévő koncentrált tömeg kettőt ad, az x és a z irányút; a rúdtömeg a rúdvégek elfordulásainak is tömeget ad. A tömeg nélküli szabadságfokok, például a koncentrált tömeg alatti elfordulás, nem rendelkeznek tehetetlenséggel: statikus kondenzációval kiesnek, és a `shape` tömbben az az értékük, amelyet a tömegek rájuk kényszerítenek. Az egyáltalán tömeg nélküli modellnek nincs rezgésalakja: a `modes` értéke `[]`.

## A megoszló tömegű rudak felosztása {#divide-members-with-mass-along-them}

A tömeg nélküli rúdon lévő koncentrált tömeg pontos. A rúd mentén megoszló tömeg a rúd konzisztens tömegmátrixát használja: az első rezgésalakra nagyon jó, a magasabbakra, amelyeknek hullámai rövidebbek a rúdnál, egyre kevésbé. Ezek leírásához oszd fel a rudat. Egy 6 m-es kéttámaszú IPE 300 a saját, 42,2 kg/m-es tömegével:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** 6 m-es kéttámaszú IPE 300 a saját, 42,2 kg/m-es tömegével, n rúdra osztva */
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

```text [Kimenet]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

A hajlítási rezgésalakok $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz és 112,55 Hz, amelyeket tizenkét rúd minden kiírt számjegyig eltalál, egy rúd pedig 11 %-kal, illetve 27 %-kal téveszt el. A harmadik rezgésalak itt nem hajlítási: a tartó a hossza mentén rezeg, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, ahogy a görgős támasz engedi.

## Ha a megoldás nem sikerül {#when-solving-fails}

A tömeget hordozó mechanizmus nem hiba: a szabad mozgása egy `omega` = 0 (vagy épp csak fölötte lévő) és `period` = `Infinity` értékű rezgésalakként jelenik meg. Az a mechanizmus, amelyben semmi sem hordoz tömeget, nem kondenzálható, és a `solve()` kivételt dob:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Az elméletet, kézzel kidolgozva, a [Hogyan számít az EduBeam](/hu/elements/analysis#modal-analysis) oldal mutatja be; az alkalmazás [modális analízise](/hu/essentials/modal-analysis) ezt a számítómagot használja.
