---
description: "Frequências naturais e modos de vibração no EduBeam: passe para a análise modal, coloque massas nodais e massas ao longo dos elementos e leia os modos, suas frequências e seus períodos."
source: site
---

# Análise modal

Uma estrutura que é deslocada e depois solta vibra de um jeito próprio: com certas **frequências naturais**, cada uma com a sua **forma modal**. A análise modal encontra essas frequências e formas. Ela usa o mesmo modelo da análise estática, com seus nós, elementos, apoios e rótulas, mas em vez de cargas precisa de **massas**: o que vibra é o que tem massa.

::model-figure{caption="Uma massa de 500 kg numa viga em balanço de 3 m: o primeiro modo, f = 9,939 Hz"}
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

## Passar para Modal {#switch}

O seletor no canto superior direito da visualização, ao lado dos botões de ajustar, centralizar e ⚙, alterna entre **Estática linear** e **Modal**. Nada muda no modelo: as forças ficam na análise estática e as massas na modal, e cada análise mostra apenas as suas. Alterne quantas vezes quiser.

Um [link de compartilhamento](/pt/essentials/import-export) criado em Modal abre em Modal. Ele termina em `&analysis=modal`; um link sem isso, entre eles todos os links criados antes de a análise modal existir, abre em Estática linear.

## Massas {#masses}

| Massa | Unidade | Atua em |
| --- | --- | --- |
| **Massa nodal** | kg | um nó: uma massa concentrada, como uma máquina ou a massa de um pavimento reunida num nó |
| **Massa do elemento** | kg/m | um elemento inteiro: uma massa distribuída uniformemente ao longo dele, como a massa própria da barra ou um pavimento que ela suporta |

Há três maneiras de colocar uma massa, todas em Modal:

- a **ferramenta de cargas** na barra de ferramentas à esquerda, que em Modal mostra um peso: o seu menu oferece **Massa nodal** e **Massa do elemento**. Digite o valor e depois clique nos nós ou elementos em que quer colocá-la;
- clique ou clique com o botão direito num nó, ou toque nele, → **Adicionar massa nodal**, ou num elemento → **Adicionar massa do elemento**;
- o **+** na linha de um nó ou de um elemento nas abas *Nós* e *Elementos*.

Em Modal, a aba *Cargas* lista as massas. Altere o nó ou o elemento de uma massa e o seu valor diretamente na tabela, como nas cargas estáticas; a lixeira a exclui. As massas são desenhadas em laranja, cada uma com o seu valor. A chave **Massas** nas opções de exibição as oculta.

### O que é uma massa {#what-a-mass-means}

Uma massa é inércia, não uma carga. Ela não tem sentido: uma massa nodal resiste à aceleração em x e em z da mesma forma, e não há gravidade a definir nem nada a apontar para baixo. Uma massa negativa ou nula não é aceita.

Nada vem dos materiais. A massa específica do material não é usada, então uma barra não tem massa própria até que você lhe dê uma. Para um IPE 200 de aço, isso é $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m como massa do elemento. Um pavimento de 40 kN suportado por um pórtico corresponde a $40\,000 / 9{,}81 = 4077$ kg de massa, onde quer que você a coloque.

Uma massa concentrada não tem inércia à rotação: ela se move com o seu nó, mas não resiste ao giro do nó.

## Leitura dos modos {#modes}

Assim que houver uma massa onde a estrutura pode se mover, o desenho mostra a primeira forma modal, e a **barra de modos** abaixo dele indica qual modo é e com que rapidez ele vibra:

![O pórtico de dois pavimentos em Modal: as massas, a primeira forma modal e a barra de modos](/screenshots/pt/modal-frame.webp)

| Na barra de modos | Significa |
| --- | --- |
| ‹ **Modo 1 de 8** › | o modo mostrado, do mais baixo para o mais alto; as setas percorrem os modos |
| *f* [Hz] | frequência natural: oscilações por segundo |
| *T* [s] | período, o tempo de uma oscilação: $T = 1/f$ |
| *ω* [rad/s] | frequência circular, $\omega = 2\pi f$, a que as equações usam |
| ▶ | faz a forma modal oscilar de um lado para o outro; de início ela fica parada |

Uma forma modal **não tem tamanho próprio**: ela diz como as partes se movem umas em relação às outras, e não quanto. O EduBeam desenha todos os modos do mesmo tamanho e não escreve nenhum deslocamento neles. A chave **Forma modal** nas opções de exibição a oculta. N, V, M e as reações pertencem à análise estática e não são desenhados em Modal.

A aba *Resultados* tem duas tabelas, como na análise estática:

- **Modos** lista todos os modos com seus *f*, *T* e *ω*. Clique numa linha para mostrar esse modo no desenho.
- **Resultados nodais** dá o modo mostrado em cada nó: $D_x$, $D_z$ e $R_y$, escalados para que o maior deslocamento seja 1. As rotações são escaladas pelo mesmo fator. Só as proporções entre os números têm significado.

![A aba Resultados em Modal: a tabela Modos, uma linha por modo](/screenshots/pt/modal-results.webp)

Há um modo para cada direção em que uma massa pode se mover. Uma massa nodal num nó livre se move em x e em z, então dá dois modos; o pórtico acima tem quatro massas e, portanto, oito modos. Num edifício ou numa ponte, só os mais baixos interessam: aqui os dois de 6 e 16 Hz, em que os pavimentos oscilam lateralmente. Os outros, de centenas de Hz ou mais, alongam os pilares e as vigas ao longo dos seus eixos.

### Confira à mão {#check-by-hand}

A viga em balanço no topo da página tem uma massa na extremidade. Na direção transversal à viga, ela é uma massa sobre uma mola de rigidez $k = 3EI/L^3$, a força que desloca a extremidade em um metro. Com o $EI = 17\,548$ kNm² do aço dos exemplos, $L = 3$ m e $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

portanto $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz e $T = 0{,}1006$ s: os números do modo 1 na barra de modos. O modo 2, de 1883 Hz, é a mesma massa se movendo ao longo da viga, contra a sua rigidez axial $EA/L$. Os [Exemplos](/pt/examples/#exercise-mass-on-a-cantilever) trazem este modelo e mais dois para conferir à mão.

## Dicas {#tips}

### Divida as barras para os modos mais altos {#divide-members}

Uma massa concentrada sobre uma barra sem massa própria é exata: a barra é apenas uma mola. Uma massa **ao longo** de um elemento não é. Cada elemento recebe uma matriz de massa consistente, que é muito boa para o modo mais baixo, mas perde precisão nos mais altos, cujas ondas são mais curtas que o elemento. Divida a barra em vários elementos para descrevê-los. Uma viga biapoiada de 6 m com 50 kg/m, no aço dos exemplos:

| Elementos | Modo 1 | Modo 2 | Modo 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| exato, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Uma regra prática: dois ou três elementos para cada meia onda do modo mais alto que você quer. Para dividir um elemento, clique nele → **Dividir ao meio**: as duas metades mantêm a sua massa do elemento.

### As partes sem massa seguem as massas {#massless-parts}

Um nó ou um elemento sem massa não é problema: ele não tem inércia própria, então a cada instante assume a posição que as massas lhe impõem. O EduBeam o elimina do problema por condensação estática. Você só precisa de massas onde a estrutura as tem; um pórtico cujos pavimentos levam toda a massa não precisa de massa nos pilares.

### Apoios, rótulas e nós fixos {#supports-and-hinges}

Apoios e rótulas funcionam como na análise estática. Forças, deslocamentos prescritos e cargas térmicas não têm papel nenhum: a análise modal é de vibração livre.

Um nó impedido **tanto** em x como em z não pode se mover, então uma massa nodal nele nunca vibraria. A ferramenta de cargas não a oferece.

### Mecanismos {#mechanisms}

Uma estrutura livre para se mover sem fletir, por exemplo uma viga sobre dois apoios móveis, não tem rigidez que a traga de volta. O EduBeam a indica exatamente como na análise estática e não mostra modos até que você acrescente o apoio que falta ou remova a rótula que permite o movimento.

## Relatório e exportação {#report-and-export}

Em Modal, o [relatório](/pt/essentials/results#results-in-a-report) mostra o modelo com as suas massas e depois cada modo, até seis, com *f* e *T* no título. A [exportação de imagem](/pt/essentials/import-export) desenha as massas e o modo que estão na tela.

## O que não está disponível {#what-is-not-available}

::div{.limits}
- **Somente vibração livre não amortecida.** Sem amortecimento, sem resposta a uma carga que varia no tempo, sem espectro de resposta.
- **Sem massa vinda do material.** Acrescente a massa própria de uma barra como massa do elemento, $\rho A$.
- **Sem inércia à rotação** de uma massa concentrada.
- **Sem efeito da força normal** sobre as frequências: um pilar comprimido vibra como se estivesse descarregado.
::
