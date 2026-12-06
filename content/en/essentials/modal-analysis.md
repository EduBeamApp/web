---
description: "Natural frequencies and mode shapes in EduBeam: switch to the modal analysis, place point masses and masses along elements, and read the modes, their frequencies and periods."
source: site
---

# Modal analysis

A structure that is pushed and let go swings in its own way: at certain **natural frequencies**, each with its own **mode shape**. The modal analysis finds them. It uses the same model as the static analysis, its nodes, elements, supports and hinges, but instead of loads it needs **masses**: what swings is what has mass.

::model-figure{caption="A 500 kg mass on a 3 m cantilever: its first mode, f = 9.939 Hz"}
---
nodes: { A: [0, 0], B: [3, 0] }
supports: { A: fixed }
members: [[A, B]]
loads:
  - { node: B, mass: 500 }
mode: 1
show: [nodeLabels, dimensions]
---
::

## Switch to Modal {#switch}

The picker at the top right of the viewer, next to the fit, center and ⚙ buttons, switches between **Linear static** and **Modal**. Nothing in the model changes: the forces stay in the static analysis and the masses in the modal one, and each analysis shows only its own. Switch back and forth as often as you like.

A [share link](/essentials/import-export) made in Modal opens in Modal. It ends in `&analysis=modal`; a link without it, every link made before the modal analysis existed among them, opens in Linear static.

## Masses {#masses}

| Mass | Unit | Acts on |
| --- | --- | --- |
| **Nodal mass** | kg | a node: a point mass, such as a machine or a floor's mass gathered at a node |
| **Element mass** | kg/m | a whole element: a mass spread evenly along it, such as the member's own mass or a floor it carries |

There are three ways to place one, all in Modal:

- the **load tool** in the toolbar on the left, which shows a weight in Modal: its flyout offers **Nodal mass** and **Element mass**. Type the value, then click the nodes or elements to place it on;
- click or right-click a node, or tap it, → **Add nodal mass**, or an element → **Add element mass**;
- the **+** in a node's or an element's row of the *Nodes* and *Elements* tabs.

In Modal the *Loads* tab lists the masses. Change a mass's node or element and its value right in the table, as with the static loads; the bin deletes it. Masses are drawn in orange, each with its value. The **Masses** switch in the display options hides them.

### What a mass means {#what-a-mass-means}

A mass is inertia, not a load. It has no direction: a nodal mass resists acceleration in x and in z alike, and there is no gravity to set and nothing to point down. A negative or zero mass is not accepted.

Nothing comes from the materials. The density of a material is not used, so a member has no mass of its own until you give it one. For a steel IPE 200, that is $\rho A = 7850 \cdot 28.48 \cdot 10^{-4} = 22.4$ kg/m as an element mass. A floor of 40 kN carried by a frame is $40\,000 / 9.81 = 4077$ kg of mass, wherever you put it.

A point mass has no rotational inertia: it moves with its node, but does not resist the node turning.

## Reading the modes {#modes}

Once there is a mass where the structure can move, the drawing shows the first mode shape, and the **mode bar** under it says which mode it is and how fast it swings:

![The two-storey shear frame in Modal: the masses, the first mode shape and the mode bar](/screenshots/modal-frame.webp)

| In the mode bar | Means |
| --- | --- |
| ‹ **Mode 1 of 8** › | the mode shown, lowest first; the arrows step through the modes |
| *f* [Hz] | natural frequency: swings per second |
| *T* [s] | period, the time of one swing: $T = 1/f$ |
| *ω* [rad/s] | circular frequency, $\omega = 2\pi f$, the one the equations use |
| ▶ | swings the mode shape back and forth; it stands still at first |

A mode shape has **no size of its own**: it says how the parts move relative to each other, not how far. EduBeam draws every mode at the same size and writes no displacement on it. The **Mode shape** switch in the display options hides it. N, V, M and the reactions belong to the static analysis and are not drawn in Modal.

The *Results* tab has two tables, as in the static analysis:

- **Modes** lists every mode with its *f*, *T* and *ω*. Click a row to show that mode in the drawing.
- **Nodal results** gives the mode on show at each node: $D_x$, $D_z$ and $R_y$, scaled so the largest displacement is 1. The rotations are scaled by the same factor. Only the ratios between the numbers mean anything.

![The Results tab in Modal: the Modes table, one row per mode](/screenshots/modal-results.webp)

There is one mode for every direction a mass can move in. A nodal mass on a free node moves in x and z, so it gives two modes; the frame above has four masses and so eight modes. Only the lowest ones are interesting for a building or a bridge: here the two at 6 and 16 Hz, where the floors sway sideways. The others, at hundreds of Hz and more, stretch the columns and floors along their axes.

### Check it by hand {#check-by-hand}

The cantilever at the top of the page has one mass at its tip. Across the beam it is a mass on a spring of stiffness $k = 3EI/L^3$, the force that bends the tip by one metre. With the example steel's $EI = 17\,548$ kNm², $L = 3$ m and $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

so $\omega = 62.45$ rad/s, $f = \omega/2\pi = 9.939$ Hz and $T = 0.1006$ s: the numbers of mode 1 in the mode bar. Mode 2, at 1883 Hz, is the same mass moving along the beam, against its axial stiffness $EA/L$. [Examples](/examples/#exercise-mass-on-a-cantilever) has this model and two more to check by hand.

## Tips {#tips}

### Divide members for higher modes {#divide-members}

A point mass on a member that has no mass of its own is exact: the member is only a spring. A mass **along** an element is not. Each element is given a consistent mass matrix, which is very good for the lowest mode but grows less accurate for higher ones, whose waves are shorter than the element. Divide a member into several elements to describe them. A simply supported 6 m beam of 50 kg/m, in the example steel:

| Elements | Mode 1 | Mode 2 | Mode 3 |
| --- | --- | --- | --- |
| 1 | 28.69 Hz | 131.5 Hz | |
| 2 | 25.95 Hz | 114.8 Hz | 288.5 Hz |
| 3 | 25.87 Hz | 104.6 Hz | 258.2 Hz |
| 6 | 25.85 Hz | 103.5 Hz | 233.6 Hz |
| exact, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25.85 Hz | 103.4 Hz | 232.6 Hz |

A rule of thumb: two or three elements for every half wave of the highest mode you want. To divide an element, click it → **Split in half**: both halves keep its element mass.

### Massless parts follow the masses {#massless-parts}

A node or an element without mass is fine: it has no inertia of its own, so at every instant it takes the position the masses force on it. EduBeam condenses it out of the problem. You need masses only where the structure has them; a frame whose floors carry all the mass needs no mass on its columns.

### Supports, hinges and fixed nodes {#supports-and-hinges}

Supports and hinges work as in the static analysis. Forces, prescribed displacements and temperature loads play no part: a modal analysis is free vibration.

A node held in **both** x and z cannot move, so a nodal mass there would never swing. The load tool does not offer it.

### Mechanisms {#mechanisms}

A structure free to move without bending, a beam on two rollers say, has no stiffness to swing it back. EduBeam reports it exactly as in the static analysis and shows no modes until you add the missing support or remove the hinge that lets it move.

## Report and export {#report-and-export}

In Modal, the [report](/essentials/results#results-in-a-report) shows the model with its masses, then each mode, up to six, with its *f* and *T* in its title. [Image export](/essentials/import-export) draws the masses and the mode on screen.

## What is not available {#what-is-not-available}

::div{.limits}
- **Free, undamped vibration only.** No damping, no response to a load that changes in time, no response spectrum.
- **No mass from the material.** Add a member's own mass as an element mass, $\rho A$.
- **No rotational inertia** of a point mass.
- **No effect of axial force** on the frequencies: a column under compression swings as if unloaded.
::
