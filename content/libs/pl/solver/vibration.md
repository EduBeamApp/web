---
title: Drgania własne
description: "Częstotliwości i postacie drgań własnych z ModalSolver w @edubeam/fem: masy skupione i masy wzdłuż prętów, zwracane postacie oraz odczyt i rysowanie postaci drgań."
order: 11.5
source: site
---

# Drgania własne {#natural-vibration}

`ModalSolver` wyznacza częstotliwości i postacie swobodnych, nietłumionych drgań własnych konstrukcji, $\mathbf{K}\mathbf{x} = \omega^2\mathbf{M}\mathbf{x}$. Przyjmuje ten sam model co `LinearStaticSolver`, czyli węzły, pręty, podpory i przeguby, budowany w ten sam sposób. Dodaje do niego masę, którą umieszcza się jak obciążenie. Dostępny od wersji 0.4.0.

## Masa na wsporniku {#a-mass-on-a-cantilever}

Masa 500 kg na końcu wspornika o długości 3 m z IPE 300, który sam nie ma masy:

```ts [vibration.ts]
import { DofID, ModalSolver, type Beam2D } from '@edubeam/fem'

const modal = new ModalSolver()
const { domain } = modal
domain.createMaterial(1, { e: 210e9, g: 81e9 })
domain.createCrossSection(1, { a: 53.8e-4, iy: 8356e-8, k: 1e32 }) // IPE 300, sztywny na ścinanie
domain.createNode('A', [0, 0, 0], [DofID.Dx, DofID.Dz, DofID.Ry]) // utwierdzenie
domain.createNode('B', [3, 0, 0])
domain.createBeam2D(1, ['A', 'B'], 1, 1)

modal.loadCases[0].createNodalMass('B', 500) // 500 kg na końcu wspornika
modal.solve()

for (const mode of modal.modes) {
  console.log(mode.frequency.toFixed(3), 'Hz', mode.period.toFixed(4), 's', mode.omega.toFixed(2), 'rad/s')
}
```

```text [Wynik]
9.939 Hz 0.1006 s 62.45 rad/s
138.126 Hz 0.0072 s 867.87 rad/s
```

Ręcznie: w poprzek belki masa spoczywa na sprężynie $k = 3EI/L^3 = 3 \cdot 17\,548 / 27 = 1950$ kN/m, więc $\omega = \sqrt{k/m} = 62{,}45$ rad/s i $f = \omega/2\pi = 9{,}939$ Hz. Druga postać przesuwa masę wzdłuż belki, przeciw sztywności $EA/L$: $\sqrt{EA/(mL)}/2\pi = 138{,}1$ Hz.

## Masy {#masses}

Masy należą do pierwszego przypadku obciążenia, `modal.loadCases[0]`, i umieszcza się je jak obciążenia:

| Metoda | Jednostka | Umieszcza |
| --- | --- | --- |
| `createNodalMass(node, mass)` | kg | masę skupioną, która porusza się razem z węzłem, tak samo w x i z |
| `createBeamMass(member, mass)` | kg/m | masę rozłożoną równomiernie wzdłuż pręta: jego masę własną albo to, co pręt niesie |

Każda z metod zwraca masę, `NodalMass` albo `BeamMass`; są przechowywane w `lc.nodalMassList` i `lc.elementMassList`, z etykietą w `target` i wartością w `mass`, którą możesz zmienić przed ponownym rozwiązaniem.

- **Nic nie pochodzi z materiału.** Gęstość materiału `d` nie jest używana: pręt nie ma masy, dopóki nie nadasz mu jej przez `createBeamMass`, dla masy własnej $\rho A$.
- **Masa nie ma kierunku** i nie ma grawitacji: masa skupiona stawia taki sam opór przyspieszeniu w x i z i nie ma bezwładności obrotowej.
- **Liczą się tylko masy.** Siły, obciążenia termiczne i zadane przemieszczenia w przypadku obciążenia są ignorowane, a podpory utrzymują swoje stopnie swobody na zerze.

`LinearStaticSolver` również przyjmuje masy i je ignoruje, więc jeden model może służyć obu analizom; odczytuje je tylko `ModalSolver`.

## Postacie {#modes}

Po `solve()` lista `modal.modes` zawiera postacie, od najniższej:

| Składowa | Jednostka | Opis |
| --- | --- | --- |
| `omega` | rad/s | częstość kołowa $\omega$ |
| `frequency` | Hz | $f = \omega/2\pi$ |
| `period` | s | $T = 1/f$; `Infinity` dla mechanizmu |
| `shape` | | postać drgań, jedna wartość na każdy numer równania, jak w `lc.r` (w podpartych stopniach swobody 0) |

Postać jest przeskalowana tak, aby $\mathbf{x}^\mathsf{T}\mathbf{M}\mathbf{x} = 1$, z największą składową dodatnią; jej wielkość nic więcej nie znaczy. Odczytasz ją przez węzeł albo przez pręt:

```ts
const [first] = modal.modes
domain.getNode('B').getModeDisplacements(first, [DofID.Dx, DofID.Dz, DofID.Ry])
// [0, 0.04472, -0.02236]: B przemieszcza się w dół o 1/√500 i obraca się

const beam = domain.getElement(1) as Beam2D
beam.computeGlobalModeShape(first, 3).w
// [0, 0.006625, 0.02319, 0.04472]: kształt w 4 punktach wzdłuż pręta, globalne z
```

`getModeDisplacements(mode, dofs)` podaje przemieszczenia węzła w jego własnych osiach, tak jak `getUnknowns` w statyce. `computeGlobalModeShape(mode, n)` podaje `{ u, w }` w globalnych x i z w n + 1 punktach wzdłuż pręta, z uwzględnieniem przegubów. [@edubeam/plot](/pl/plot/functions#a-standalone-svg-file) rysuje postać przez `modelFromSolver(modal, { mode: 0 })`.

## Ile jest postaci {#how-many-modes}

Na każdy swobodny stopień swobody, który niesie masę, przypada jedna postać. Masa skupiona w swobodnym węźle daje dwie, w x i w z; masa pręta nadaje masę także obrotom jego końców. Stopnie swobody bez masy, np. obrót pod masą skupioną, nie mają bezwładności: są kondensowane statycznie, a ich wartości w `shape` to to, co wymuszają na nich masy. Model bez żadnej masy nie daje żadnych postaci: `modes` to `[]`.

## Podział prętów z masą rozłożoną {#divide-members-with-mass-along-them}

Masa skupiona na pręcie bez masy jest dokładna. Masa wzdłuż pręta korzysta z konsystentnej macierzy mas pręta: bardzo dobrej dla pierwszej postaci, coraz słabszej dla wyższych, których fale są krótsze od pręta. Aby je opisać, podziel pręt. Belka swobodnie podparta 6 m z IPE 300 z masą własną 42,2 kg/m:

```ts [divide.ts]
import { DofID, ModalSolver } from '@edubeam/fem'

/** Belka swobodnie podparta 6 m z IPE 300 z masą własną 42,2 kg/m, z n prętów */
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

```text [Wynik]
[ '31.23', '143.11', '237.72' ]
[ '28.16', '113.88', '218.06' ]
[ '28.14', '112.55', '215.75' ]
```

Postacie giętne to $f_n = \frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{EI/\mu}$: 28,14 Hz i 112,55 Hz, z którymi dwanaście prętów zgadza się we wszystkich wyświetlanych cyfrach, a jeden pręt rozmija się o 11 % i 27 %. Trzecia postać nie jest tu giętna: belka drga wzdłuż swojej długości, $\frac{\pi}{2L}\sqrt{EA/\mu} = 215{,}6$ Hz, na co pozwala podpora przesuwna.

## Gdy obliczenia się nie udają {#when-solving-fails}

Mechanizm, który niesie masę, nie jest błędem: jego swobodny ruch pojawia się jako postać z `omega` równym 0 (albo minimalnie większym) i `period` równym `Infinity`. Mechanizmu, w którym nic nie niesie masy, nie da się skondensować, więc `solve()` zgłasza wyjątek:

```text
RangeError: The structure is a mechanism where it carries no mass
```

Teorię, rozpisaną ręcznie, znajdziesz na stronie [Jak EduBeam rozwiązuje model](/pl/elements/analysis#modal-analysis); [analiza modalna](/pl/essentials/modal-analysis) w aplikacji używa tego solvera.
