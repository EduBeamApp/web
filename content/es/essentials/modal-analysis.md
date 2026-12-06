---
description: "Frecuencias naturales y formas modales en EduBeam: cambia al análisis modal, coloca masas puntuales y masas a lo largo de los elementos, y lee los modos, sus frecuencias y sus periodos."
source: site
---

# Análisis modal

Una estructura que se desplaza y se suelta oscila a su manera: con ciertas **frecuencias naturales**, cada una con su propia **forma modal**. El análisis modal las calcula. Usa el mismo modelo que el análisis estático, con sus nodos, elementos, apoyos y rótulas, pero en lugar de cargas necesita **masas**: lo que oscila es lo que tiene masa.

::model-figure{caption="Una masa de 500 kg en un voladizo de 3 m: su primer modo, f = 9,939 Hz"}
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

## Cambiar a Modal {#switch}

El selector de arriba a la derecha del visor, junto a los botones de ajustar, centrar y ⚙, cambia entre **Estático lineal** y **Modal**. El modelo no cambia: las fuerzas se quedan en el análisis estático y las masas en el modal, y cada análisis muestra solo lo suyo. Puedes cambiar de uno a otro tantas veces como quieras.

Un [enlace para compartir](/es/essentials/import-export) creado en Modal se abre en Modal. Termina en `&analysis=modal`; un enlace sin él, entre ellos todos los creados antes de que existiera el análisis modal, se abre en Estático lineal.

## Masas {#masses}

| Masa | Unidad | Actúa sobre |
| --- | --- | --- |
| **Masa nodal** | kg | un nodo: una masa puntual, como una máquina o la masa de un forjado concentrada en un nodo |
| **Masa de elemento** | kg/m | un elemento entero: una masa repartida uniformemente a lo largo de él, como la masa propia de la barra o la de un forjado que soporta |

Hay tres formas de colocar una, todas en Modal:

- la **herramienta de cargas** de la barra de herramientas de la izquierda, que en Modal muestra una pesa: su menú ofrece **Masa nodal** y **Masa de elemento**. Escribe el valor y haz clic en los nodos o elementos donde quieras colocarla;
- haz clic, clic derecho o toca un nodo → **Añadir masa nodal**, o un elemento → **Añadir masa de elemento**;
- el **+** de la fila de un nodo o de un elemento en las pestañas *Nodos* y *Elementos*.

En Modal, la pestaña *Cargas* lista las masas. Cambia el nodo o el elemento de una masa y su valor directamente en la tabla, como con las cargas estáticas; la papelera la elimina. Las masas se dibujan en naranja, cada una con su valor. El interruptor **Masas** de las opciones de visualización las oculta.

### Qué es una masa {#what-a-mass-means}

Una masa es inercia, no una carga. No tiene dirección: una masa nodal se opone a la aceleración tanto en x como en z, y no hay gravedad que definir ni nada que apunte hacia abajo. No se admite una masa negativa ni nula.

Nada procede de los materiales. La densidad del material no se usa, así que una barra no tiene masa propia hasta que se la das. Para un IPE 200 de acero, es $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m como masa de elemento. Un forjado de 40 kN que soporta un pórtico son $40\,000 / 9{,}81 = 4077$ kg de masa, la pongas donde la pongas.

Una masa puntual no tiene inercia rotacional: se mueve con su nodo, pero no se opone a que el nodo gire.

## Leer los modos {#modes}

En cuanto hay una masa donde la estructura se puede mover, el dibujo muestra la primera forma modal, y la **barra de modos** de debajo indica qué modo es y a qué ritmo oscila:

![El pórtico de dos plantas en Modal: las masas, la primera forma modal y la barra de modos](/screenshots/es/modal-frame.webp)

| En la barra de modos | Significa |
| --- | --- |
| ‹ **Modo 1 de 8** › | el modo mostrado, empezando por el más bajo; las flechas recorren los modos |
| *f* [Hz] | frecuencia natural: oscilaciones por segundo |
| *T* [s] | periodo, el tiempo de una oscilación: $T = 1/f$ |
| *ω* [rad/s] | frecuencia circular, $\omega = 2\pi f$, la que usan las ecuaciones |
| ▶ | hace oscilar la forma modal; al principio está quieta |

Una forma modal **no tiene tamaño propio**: indica cómo se mueven las partes unas respecto a otras, no cuánto. EduBeam dibuja todos los modos al mismo tamaño y no escribe ningún desplazamiento sobre ellos. El interruptor **Forma modal** de las opciones de visualización la oculta. N, V, M y las reacciones pertenecen al análisis estático y no se dibujan en Modal.

La pestaña *Resultados* tiene dos tablas, como en el análisis estático:

- **Modos** lista todos los modos con su *f*, *T* y *ω*. Haz clic en una fila para mostrar ese modo en el dibujo.
- **Resultados nodales** da el modo mostrado en cada nodo: $D_x$, $D_z$ y $R_y$, escalados para que el mayor desplazamiento sea 1. Los giros se escalan con el mismo factor. Solo tienen sentido las proporciones entre los números.

![La pestaña Resultados en Modal: la tabla Modos, una fila por modo](/screenshots/es/modal-results.webp)

Hay un modo por cada dirección en la que se puede mover una masa. Una masa nodal en un nodo libre se mueve en x y en z, así que da dos modos; el pórtico de arriba tiene cuatro masas y, por tanto, ocho modos. En un edificio o un puente solo interesan los más bajos: aquí los dos de 6 y 16 Hz, en los que los forjados oscilan lateralmente. Los demás, de cientos de Hz o más, estiran los pilares y los forjados según su eje.

### Comprobarlo a mano {#check-by-hand}

El voladizo del principio de la página tiene una masa en su extremo. En dirección transversal a la viga es una masa sobre un resorte de rigidez $k = 3EI/L^3$, la fuerza que flecta el extremo un metro. Con el acero de los ejemplos, $EI = 17\,548$ kNm², $L = 3$ m y $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

así que $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz y $T = 0{,}1006$ s: los valores del modo 1 en la barra de modos. El modo 2, de 1883 Hz, es la misma masa moviéndose a lo largo de la viga, contra su rigidez axil $EA/L$. En [Ejemplos](/es/examples/#exercise-mass-on-a-cantilever) están este modelo y dos más para comprobar a mano.

## Consejos {#tips}

### Divide las barras para los modos altos {#divide-members}

Una masa puntual sobre una barra sin masa propia es exacta: la barra es solo un resorte. Una masa **a lo largo** de un elemento no lo es. Cada elemento recibe una matriz de masas consistente, muy buena para el modo más bajo pero cada vez menos precisa para los modos altos, cuyas ondas son más cortas que el elemento. Divide la barra en varios elementos para describirlos. Una viga biapoyada de 6 m con 50 kg/m, con el acero de los ejemplos:

| Elementos | Modo 1 | Modo 2 | Modo 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| exacto, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Una regla práctica: dos o tres elementos por cada semionda del modo más alto que te interese. Para dividir un elemento, haz clic en él → **Dividir por la mitad**: las dos mitades conservan su masa de elemento.

### Las partes sin masa siguen a las masas {#massless-parts}

Un nodo o un elemento sin masa no es un problema: no tiene inercia propia, así que en cada instante adopta la posición que le imponen las masas. EduBeam lo condensa fuera del problema. Solo necesitas masas donde la estructura las tiene; un pórtico cuyos forjados llevan toda la masa no necesita masa en los pilares.

### Apoyos, rótulas y nodos fijos {#supports-and-hinges}

Los apoyos y las rótulas funcionan como en el análisis estático. Las fuerzas, los desplazamientos impuestos y las cargas térmicas no intervienen: un análisis modal es vibración libre.

Un nodo restringido **a la vez** en x y en z no se puede mover, así que una masa nodal en él nunca oscilaría. La herramienta de cargas no lo ofrece.

### Mecanismos {#mechanisms}

Una estructura que puede moverse sin flectar, por ejemplo una viga sobre dos rodillos, no tiene rigidez que la haga volver. EduBeam lo indica exactamente igual que en el análisis estático y no muestra ningún modo hasta que añades el apoyo que falta o quitas la rótula que permite el movimiento.

## Informe y exportación {#report-and-export}

En Modal, el [informe](/es/essentials/results#results-in-a-report) muestra el modelo con sus masas y después cada modo, hasta seis, con su *f* y su *T* en el título. La [exportación de imagen](/es/essentials/import-export) dibuja las masas y el modo que hay en pantalla.

## Qué no está disponible {#what-is-not-available}

::div{.limits}
- **Solo vibración libre no amortiguada.** Sin amortiguamiento, sin respuesta a cargas que varían en el tiempo, sin espectro de respuesta.
- **Sin masa del material.** Introduce la masa propia de una barra como masa de elemento, $\rho A$.
- **Sin inercia rotacional** de una masa puntual.
- **Sin efecto del axil** en las frecuencias: un pilar comprimido oscila como si no estuviera cargado.
::
