---
description: "Nueve vigas, pórticos y celosías resueltos, seis estáticos y tres que vibran, que se abren en EduBeam con un clic, con ejercicios, qué observar y soluciones para comprobar tu cálculo a mano."
source: site
---

# Ejemplos

Cada tarjeta de abajo es un modelo interactivo ya resuelto. Haz clic en una para abrir el modelo en [EduBeam]{.edubeam}, listo para editar: arrastra un nodo, cambia una carga o marca una rótula y observa cómo se actualizan los diagramas. Los ejercicios de más abajo convierten cada modelo en un pequeño estudio, con soluciones para comprobar tu cálculo a mano.

::feature-structures
::

Los mismos modelos están en la aplicación en **☰ → Ejemplos**, y [run.edubeam.app/?panel=examples&lang=es](https://run.edubeam.app/?panel=examples&lang=es){target="_blank"} abre directamente esa galería.

::callout{type="info" title="La misma barra en todos los ejemplos"}
Todos los ejemplos usan la misma barra de acero: $E = 210$ GPa, $I_y = 8356\ \text{cm}^4$ (es decir, $EI = 17\,548$ kNm²), un área de $1\ \text{m}^2$ y una rigidez a cortante tan grande que las deformaciones por axil y por cortante son despreciables. Por eso las fórmulas de los libros de texto para vigas esbeltas coinciden con la aplicación en todas las cifras que muestra. El canto de la sección es $1$ m, que solo importa en la carga térmica. Solo los forjados del pórtico de dos plantas son cien veces más rígidos a flexión, y los ejemplos de vibración obtienen su masa únicamente de las masas colocadas en ellos: la densidad del material no se usa.
::

## Ejercicios propuestos {#suggested-exercises}

Resuelve primero a mano y comprueba después en la aplicación: abre el modelo desde su tarjeta de arriba o con **Abrir en EduBeam** bajo su figura. Al abrir un modelo se sustituye el que tienes; <kbd>Ctrl</kbd>+<kbd>Z</kbd> te lo devuelve, y además se guarda en **☰ → Estructuras recientes**.

### Viga hiperestática {#exercise-indeterminate-beam}

Una viga de 3 m, empotrada en A y sobre un rodillo en B, con 10 kN/m.

::model-figure{caption="Empotramiento en A, rodillo en B, 10 kN/m"}
---
nodes: { A: [0, 0], B: [3, 0] }
supports: { A: fixed, B: roller }
members: [[A, B]]
loads:
  - { member: 1, qz: 10 }
results: []
show: [nodeLabels, dimensions]
---
::

1. Determinar a mano las reacciones y el momento en el empotramiento, por el método de las fuerzas o con una tabla de momentos de empotramiento perfecto.
2. Desmarcar `Ry` en A para que la viga quede biapoyada. ¿Cómo cambia el momento máximo?
3. Volver a marcar `Ry` en A, y marcarlo también en B, para empotrar los dos extremos.

**Observa** dónde cambia de signo el diagrama de momentos y cómo el empotramiento recibe más carga que el rodillo.

::callout{type="details" title="Soluciones"}
- Empotrada y apoyada: $R_A = 5qL/8 = 18{,}75$ kN, $R_B = 3qL/8 = 11{,}25$ kN, $M_A = qL^2/8 = 11{,}25$ kNm, negativo. El mayor momento positivo es $9qL^2/128 = 6{,}33$ kNm, a 1,125 m de B, donde el cortante se anula.
- Biapoyada: $qL^2/8 = 11{,}25$ kNm en el centro del vano, el mismo valor que antes tenía el empotramiento.
- Biempotrada: $qL^2/12 = 7{,}5$ kNm negativo en los extremos y $qL^2/24 = 3{,}75$ kNm positivo en el centro del vano.
::

### Voladizo {#exercise-cantilever}

Un voladizo de 4 m, empotrado en A, con 18 kN hacia abajo en el extremo libre B.

::model-figure{caption="Voladizo con 18 kN en el extremo libre"}
---
nodes: { A: [0, 0], B: [4, 0] }
supports: { A: fixed }
members: [[A, B]]
loads:
  - { node: B, fz: 18 }
results: []
show: [nodeLabels, dimensions]
---
::

1. Determinar el momento en el empotramiento, la flecha y el giro en el extremo libre. Compararlos con el nodo B en **Resultados → Resultados nodales**.
2. Reducir $I_y$ a la mitad en la pestaña **Secciones**. ¿Qué cambia y qué no?
3. Sustituir la carga puntual por una carga uniforme de 4,5 kN/m, con los mismos 18 kN en total: eliminar la carga nodal en la pestaña **Cargas** y después usar **Añadir carga de elemento**.

**Observa** la forma del diagrama de momentos: una recta con la carga puntual y una parábola con la carga uniforme.

::callout{type="details" title="Soluciones"}
- $M_A = FL = 72$ kNm, $w_B = FL^3/(3EI) = 21{,}88$ mm, $\varphi_B = FL^2/(2EI) = 8{,}21$ mrad.
- Con la mitad de $I_y$, la flecha se duplica hasta 43,77 mm. El momento sigue siendo 72 kNm: el voladizo es isostático, así que sus esfuerzos no dependen de la rigidez.
- Carga uniforme: $M_A = qL^2/2 = 36$ kNm y $w_B = qL^4/(8EI) = 8{,}21$ mm. La misma carga total da la mitad de momento y tres octavos de la flecha.
::

### Celosía Warren {#exercise-pratt-truss}

Una celosía de 9 m de luz y 1,8 m de canto, con 8 kN en cada uno de los tres nudos superiores E, F y G. Marca **N(x)** en las opciones de visualización para ver los esfuerzos axiles. (Con diagonales alternas y sin montantes, su disposición es la que la mayoría de los libros de texto llama celosía Warren).

::model-figure{caption="Nudos de A a G, 8 kN en E, F y G"}
---
nodes: { A: [0, 0], B: [3, 0], C: [6, 0], D: [9, 0], E: [1.5, -1.8], F: [4.5, -1.8], G: [7.5, -1.8] }
supports: { A: pin, D: roller }
members: [[A, B], [B, C], [C, D], [E, F], [F, G], [A, E], [E, B], [B, F], [F, C], [C, G], [G, D]]
loads:
  - { node: E, fz: 8 }
  - { node: F, fz: 8 }
  - { node: G, fz: 8 }
results: []
show: [nodeLabels]
---
::

1. Determinar las reacciones y, por el método de los nudos, los esfuerzos en la diagonal extrema A–E y en el cordón inferior A–B.
2. Determinar, por el método de las secciones, el esfuerzo en el cordón superior del módulo central y en el cordón inferior B–C.
3. Los nudos de este modelo son rígidos. Marcar las dos rótulas de extremo de todas las barras en la pestaña **Elementos** para obtener una celosía de nudos articulados, y comparar los esfuerzos axiles.
4. Eliminar la diagonal B–F, primero con nudos rígidos y después con rótulas. ¿Sigue en pie la celosía?

**Observa** el patrón de signos: el cordón superior comprimido, el inferior traccionado y las diagonales con signos alternos.

::callout{type="details" title="Soluciones"}
- Reacciones: 12 kN en A y en D.
- Diagonales extremas: 15,62 kN de compresión. Cordones inferiores A–B y C–D: 10,00 kN de tracción.
- Cordones superiores E–F y F–G: 13,33 kN de compresión (momentos respecto a B: $(12 \cdot 3 - 8 \cdot 1{,}5)/1{,}8$). Cordón inferior B–C: 16,67 kN de tracción (momentos respecto a F: $(12 \cdot 4{,}5 - 8 \cdot 3)/1{,}8$). Diagonales interiores: 5,21 kN, a tracción las que bajan de E y G al cordón inferior, a compresión las que suben hacia F.
- Los nudos rígidos y los articulados dan los mismos esfuerzos axiles con una diferencia menor del 0,1 %. La flexión en una celosía triangulada es despreciable, y por eso funciona el modelo de nudos articulados.
- Sin B–F, la celosía de nudos rígidos sigue en pie trabajando como pórtico, con momentos flectores de unos 3 kNm. Con rótulas le falta una barra: se convierte en un mecanismo, y EduBeam muestra cómo puede moverse.
::

### Viga continua de tres vanos {#exercise-three-span-continuous-beam}

Una viga de 16 m con vanos de 5 + 6 + 5 m: 8 kN/m en el primer vano, 20 kN en C y 6 kN/m en el último vano. Al abrirla, solo están apoyados A y D.

::model-figure{caption="Tal como se abre: apoyada solo en A y D"}
---
nodes: { A: [0, 0], B: [5, 0], C: [11, 0], D: [16, 0] }
supports: { A: pin, D: roller }
members: [[A, B], [B, C], [C, D]]
loads:
  - { member: 1, qz: 8 }
  - { node: C, fz: 20 }
  - { member: 3, qz: 6 }
results: []
show: [nodeLabels, dimensions]
---
::

1. Tal como se abre, es una única viga biapoyada de 16 m. Determinar las reacciones y los momentos en B y C.
2. Marcar `Dz` en B y en C para convertirla en una viga continua sobre cuatro apoyos.
3. Determinar los momentos sobre B y C con la ecuación de los tres momentos y, después, las reacciones.

**Observa** los momentos negativos que aparecen sobre los apoyos interiores, cuánto menores se hacen todos los momentos y qué ocurre con la carga de 20 kN cuando C pasa a ser un apoyo.

::callout{type="details" title="Soluciones"}
- Biapoyada: $R_A = 44{,}69$ kN, $R_D = 45{,}31$ kN, $M_B = 123{,}4$ kNm y $M_C = 151{,}6$ kNm, ambos positivos.
- Continua, con $M_A = M_D = 0$:
  $$22 M_B + 6 M_C = -\tfrac{8 \cdot 5^3}{4}$$
  $$6 M_B + 22 M_C = -\tfrac{6 \cdot 5^3}{4}$$
  dan $M_B = -9{,}766$ kNm y $M_C = -5{,}859$ kNm, negativos. Los 20 kN en C van directamente al apoyo y no producen flexión.
- Reacciones: A 18,05 kN, B 22,60 kN, C 35,52 kN (incluidos los 20 kN), D 13,83 kN. Suman los 90 kN de carga.

::model-figure{caption="La viga continua sobre cuatro apoyos"}
---
nodes: { A: [0, 0], B: [5, 0], C: [11, 0], D: [16, 0] }
supports: { A: pin, B: roller, C: roller, D: roller }
members: [[A, B], [B, C], [C, D]]
loads:
  - { member: 1, qz: 8 }
  - { node: C, fz: 20 }
  - { member: 3, qz: 6 }
results: [M, V]
---
::
::

### Pórtico {#exercise-portal-frame}

Un pórtico con un dintel de 8 m sobre dos pilares de 6 m, empotrado en A y apoyado sobre un rodillo en D. El dintel tiene una carga de 10 kN/m, y la esquina superior C recibe 8 kN hacia la izquierda y 10 kN hacia abajo.

::model-figure{caption="Empotramiento en A, rodillo en D: 10 kN/m en el dintel, 8 kN y 10 kN en C"}
---
nodes: { A: [0, 0], B: [0, -6], C: [8, -6], D: [8, 0] }
supports: { A: fixed, D: roller }
members: [[A, B], [B, C], [C, D]]
loads:
  - { member: 2, qz: 10 }
  - { node: C, fx: -8 }
  - { node: C, fz: 10 }
results: []
show: [nodeLabels, dimensions]
---
::

1. ¿Cuántas veces es hiperestático el pórtico?
2. Desmarcar `Ry` en A para convertir el apoyo en una articulación. El pórtico pasa a ser isostático: determinar a mano las reacciones y los momentos en las esquinas B y C.
3. Volver a marcar `Ry` en A y marcar después `Dx` en D para convertir también ese apoyo en una articulación. Observar el desplome del dintel en la deformada.

**Observa** hacia dónde se mueve la parte superior del pórtico. En el pórtico tal como se abre, se mueve hacia la derecha, en contra de la carga de 8 kN. ¿Por qué?

::callout{type="details" title="Soluciones"}
- Cuatro reacciones (tres en el empotramiento y una en el rodillo) y tres ecuaciones de equilibrio: una vez hiperestático. Con D también articulado, dos veces.
- Articulación en A: $V_D = (10 \cdot 8 \cdot 4 + 10 \cdot 8 - 8 \cdot 6)/8 = 44$ kN, $V_A = 46$ kN, $H_A = 8$ kN hacia la derecha. El momento en la esquina B es $8 \cdot 6 = 48$ kNm. En C es nulo: sin reacción horizontal en D, el pilar derecho solo tiene un axil de 44 kN.
- Tal como se abre, la parte superior se desplaza 9,5 mm hacia la derecha: el momento que transmite el dintel cargado flecta el pilar empotrado más de lo que lo hacen los 8 kN. Con D articulado, D toma 4,9 kN en horizontal y la parte superior se desplaza 4,8 mm hacia la izquierda.
::

### Carga térmica {#exercise-temperature-load}

Una viga biapoyada de 8 m, calentada $\Delta T_c = 20$ K en su eje, con la cara inferior 10 K más fría que la superior ($\Delta T_b - \Delta T_t = -10$ K).

::model-figure{caption="Viga biapoyada de 8 m, calentada 20 K, con la cara inferior 10 K más fría que la superior"}
---
nodes: { A: [0, 0], B: [8, 0] }
supports: { A: pin, B: roller }
members: [[A, B]]
loads:
  - { member: 1, temperature: { centre: 20, bottom: -10, top: 0 } }
results: []
show: [nodeLabels, dimensions]
---
::

1. Antes de mirar: ¿qué esfuerzos produce la temperatura y cómo se mueve la viga?
2. Marcar `Dx` en B para impedir que la viga se alargue.
3. Marcar también `Ry` en los dos extremos.

**Observa** la deformada y los números de **Resultados → Resultados nodales**: la viga se mueve sin ningún esfuerzo hasta que la coaccionas.

::callout{type="details" title="Soluciones"}
- Una viga isostática puede dilatarse y curvarse libremente, así que no aparecen esfuerzos. B se desplaza hacia fuera $\alpha \Delta T_c L = 12 \cdot 10^{-6} \cdot 20 \cdot 8 = 1{,}92$ mm. La cara inferior, más fría, se acorta, de modo que la viga se arquea hacia arriba con curvatura $\kappa = \alpha (\Delta T_b - \Delta T_t)/h = -1{,}2 \cdot 10^{-4}$ 1/m: los extremos giran $\kappa L/2 = 0{,}48$ mrad y el centro del vano sube $\kappa L^2/8 = 0{,}96$ mm.
- Con los dos extremos sujetos en x: $N = -EA\alpha\Delta T_c = -50\,400$ kN, de compresión. El valor tan grande se debe al área ficticia de 1 m²; en un IPE 200, con 28,48 cm², el axil sería de 143,5 kN.
- Con los dos extremos empotrados: un momento constante $EI\alpha(\Delta T_b - \Delta T_t)/h = 2{,}11$ kNm en toda la viga.
::

## Vibración {#vibration}

Los tres últimos ejemplos se abren en el [análisis modal](/es/essentials/modal-analysis): en lugar de cargas llevan masas, y la barra de modos bajo el dibujo da para cada modo su frecuencia $f$, su periodo $T$ y su frecuencia circular $\omega$. Sus soluciones son frecuencias, así que compruébalas en la barra de modos o en la pestaña *Resultados*.

### Masa en un voladizo {#exercise-mass-on-a-cantilever}

Un voladizo de 3 m, empotrado en A, con una masa de 500 kg en su extremo libre B. La viga en sí no tiene masa.

::model-figure{caption="Empotramiento en A, 500 kg en B: el primer modo"}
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

1. Determinar la rigidez del extremo, la fuerza que lo desplaza 1 m, y después $\omega$, $f$ y $T$ de la masa oscilando arriba y abajo. Compararlos con el modo 1.
2. Duplicar la masa a 1000 kg. ¿Cuánto cambia la frecuencia?
3. De nuevo con 500 kg, alargar el voladizo a 6 m: arrastrar B o cambiar su x en la pestaña *Nodos*.

**Observa** el modo 2, con una frecuencia mucho mayor: ¿qué hace ahí la masa y qué rigidez la sujeta?

::callout{type="details" title="Soluciones"}
- $k = 3EI/L^3 = 3 \cdot 17\,548/3^3 = 1950$ kN/m, así que $\omega = \sqrt{k/m} = \sqrt{1\,949\,800/500} = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz y $T = 1/f = 0{,}1006$ s.
- $f \propto 1/\sqrt{m}$: el doble de masa da $9{,}939/\sqrt{2} = 7{,}028$ Hz.
- $f \propto L^{-3/2}$: el doble de longitud da $9{,}939/2^{3/2} = 3{,}514$ Hz.
- El modo 2 mueve la masa a lo largo de la viga, y a eso solo se opone la rigidez axil $EA/L = 7 \cdot 10^7$ kN/m: $f = \sqrt{EA/(mL)}/2\pi = 1883$ Hz, muy por encima del modo de flexión.
::

### Pórtico de dos plantas {#exercise-two-storey-shear-frame}

Dos plantas, cada una de 3 m de altura y 5 m de ancho, sobre pilares empotrados en A y B. Los forjados son cien veces más rígidos a flexión que los pilares, y cada uno lleva 4 t, 2000 kg en cada extremo.

::model-figure{caption="Forjados de 4 t sobre pilares flexibles: el primer modo, las dos plantas oscilan en el mismo sentido"}
---
nodes: { A: [0, 0], B: [5, 0], C: [0, -3], D: [5, -3], E: [0, -6], F: [5, -6] }
supports: { A: fixed, B: fixed }
members: [[A, C], [B, D], [C, E], [D, F], { nodes: [C, D], iy: 8.356e-3 }, { nodes: [E, F], iy: 8.356e-3 }]
loads:
  - { node: C, mass: 2000 }
  - { node: D, mass: 2000 }
  - { node: E, mass: 2000 }
  - { node: F, mass: 2000 }
mode: 1
show: [nodeLabels]
---
::

1. Considerar los forjados rígidos: cada planta es entonces un resorte de rigidez $k = 2 \cdot 12EI/h^3$, con sus dos pilares biempotrados, y cada forjado una masa $m$. Plantear las dos ecuaciones del movimiento y hallar $f_1$ y $f_2$.
2. Hallar las formas modales: ¿cuánto se mueve el forjado superior por cada metro que se mueve el primero, en cada modo? Compararlas con los modos 1 y 2.
3. Hacer los forjados tan flexibles como los pilares: en la pestaña *Secciones*, dar a la sección 2 la misma $I_y$ que a la sección 1.

**Observa** los dos modos: en el primero los dos forjados oscilan en el mismo sentido, en el segundo en sentidos opuestos. Los seis modos superiores, de cientos de hercios, estiran los pilares y los forjados según su eje.

::callout{type="details" title="Soluciones"}
- $k = 24 \cdot 17\,548/3^3 = 15\,598$ kN/m y $m = 4000$ kg. Las ecuaciones $m\ddot{x}_1 + 2kx_1 - kx_2 = 0$ y $m\ddot{x}_2 - kx_1 + kx_2 = 0$ dan $\omega^2 = \frac{k}{m}\cdot\frac{3 \mp \sqrt{5}}{2}$, así que $f_1 = 6{,}142$ Hz y $f_2 = 16{,}08$ Hz. La aplicación da 6,087 y 16,03 Hz, algo menos, porque los forjados son rígidos pero no infinitamente.
- El forjado superior se mueve $x_2/x_1 = 1{,}618$ veces lo que el primero en el modo 1 (la aplicación, 1,630) y $-0{,}618$ veces en el modo 2 (la aplicación, $-0{,}613$).
- Con forjados flexibles las cabezas de los pilares giran y las plantas son mucho más blandas: 3,922 Hz y 13,66 Hz. El modelo de pórtico de cortante deja de valer.
::

### Viga con masa propia {#exercise-beam-with-its-own-mass}

Una viga biapoyada de 6 m cuya masa es la suya propia, 50 kg/m, repartida en tres elementos de 2 m.

::model-figure{caption="Biapoyada, 50 kg/m: el primer modo, una semionda senoidal"}
---
nodes: { 1: [0, 0], 2: [2, 0], 3: [4, 0], 4: [6, 0] }
supports: { 1: pin, 4: roller }
members: [[1, 2], [2, 3], [3, 4]]
loads:
  - { member: 1, mass: 50 }
  - { member: 2, mass: 50 }
  - { member: 3, mass: 50 }
mode: 1
show: [nodeLabels]
---
::

1. Hallar a mano las tres primeras frecuencias naturales, $\omega_n = \left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$.
2. Compararlas con los modos 1 a 3. ¿Qué modo describe bien el modelo y cuál no?
3. Dividir cada elemento en dos: hacer clic en él → **Dividir por la mitad**. Las dos mitades conservan los 50 kg/m. Comparar de nuevo.

**Observa** las formas modales: una, dos y tres semiondas senoidales, las superiores dibujadas con cada vez menos elementos por onda.

::callout{type="details" title="Soluciones"}
- $\sqrt{EI/\mu} = \sqrt{17\,548\,000/50} = 592{,}4$ m²/s, así que $\omega_1 = (\pi/6)^2 \cdot 592{,}4 = 162{,}4$ rad/s: $f_1 = 25{,}85$ Hz, $f_2 = 4f_1 = 103{,}4$ Hz y $f_3 = 9f_1 = 232{,}6$ Hz.
- Tres elementos: 25,87 Hz, 104,6 Hz y 258,2 Hz. El primer modo difiere menos de un 0,1 %, el segundo es un 1 % alto y el tercero un 11 %: con tres elementos para tres semiondas, una forma cúbica por elemento no puede seguirlo.
- Seis elementos: 25,85 Hz, 103,5 Hz y 233,6 Hz, y el tercero difiere ya menos de un 0,4 %. Una masa a lo largo de un elemento no es exacta, a diferencia de todo lo del análisis estático, así que dividir las barras compensa; consulta [Divide las barras para los modos altos](/es/essentials/modal-analysis#divide-members).
::

## Tutoriales resueltos {#worked-tutorials}

Modelos más largos, construidos paso a paso y comprobados a mano:

::card-grid{cols="2"}
:::card{title="Viga inclinada" icon="lucide:move-diagonal" to="/es/tutorials/inclined-beam"}
Una viga de cubierta con nieve: cargas por metro en planta, axiles y cortantes según la pendiente y un rodillo girado.
:::
:::card{title="Pórtico triarticulado" icon="lucide:triangle" to="/es/tutorials/three-hinged-frame"}
Reacciones, N, V y M de un pórtico con una rótula interior.
:::
:::card{title="Celosía plana" icon="lucide:git-fork" to="/es/tutorials/truss"}
El método de los nudos, el método de las secciones, una barra de esfuerzo nulo y una flecha por trabajos virtuales.
:::
:::card{title="Viga continua y asiento de apoyo" icon="lucide:spline" to="/es/tutorials/continuous-beam"}
Una viga de dos vanos resuelta por el método de las fuerzas y, después, con un asiento de 10 mm en el apoyo central.
:::
::

Para más comprobaciones con solución analítica, consulta [Comprobar resultados a mano](/es/guide/verification).

## Más problemas {#more-problems}

[Problemas para practicar](/es/practice) te da una viga, un pórtico o una celosía nuevos, con otros números, cada vez que lo pides, y comprueba al momento tus reacciones y el momento máximo o el mayor esfuerzo en barra. Para una clase, el [generador de exámenes](/es/exam) imprime un examen distinto para cada estudiante, con la hoja de soluciones, y [@edubeam/plot](/es/guide/teaching#exercise-sheets-tests-and-slides-from-code) crea hojas de ejercicios a partir de código.

## Aportar un ejemplo {#contribute-an-example}

¿Tienes un buen modelo docente? Comparte su enlace en [GitHub Discussions](https://github.com/janvorisek/edubeam/discussions) y quizá lo añadamos a la galería.
