---
description: "Fréquences propres et déformées modales dans EduBeam : passer à l’analyse modale, placer des masses nodales et des masses le long des éléments, lire les modes, leurs fréquences et leurs périodes."
source: site
---

# Analyse modale

Une structure que l’on écarte de sa position puis que l’on relâche vibre à sa manière : à certaines **fréquences propres**, chacune avec sa propre **déformée modale**. L’analyse modale les détermine. Elle utilise le même modèle que le calcul statique, ses nœuds, ses éléments, ses appuis et ses rotules, mais au lieu de charges il lui faut des **masses** : ce qui vibre, c’est ce qui a une masse.

::model-figure{caption="Une masse de 500 kg sur une console de 3 m : son premier mode, f = 9,939 Hz"}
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

## Passer en analyse modale {#switch}

Le sélecteur en haut à droite de la vue, à côté des boutons d’ajustement, de centrage et ⚙, bascule entre **Statique linéaire** et **Modale**. Rien ne change dans le modèle : les forces restent dans le calcul statique et les masses dans l’analyse modale, et chaque calcul n’affiche que les siennes. Passez de l’un à l’autre aussi souvent que vous le voulez.

Un [lien de partage](/fr/essentials/import-export) créé en analyse modale s’ouvre en analyse modale. Il se termine par `&analysis=modal` ; un lien sans ce paramètre, dont tous les liens créés avant l’arrivée de l’analyse modale, s’ouvre en statique linéaire.

## Masses {#masses}

| Masse | Unité | Agit sur |
| --- | --- | --- |
| **Masse nodale** | kg | un nœud : une masse ponctuelle, comme une machine ou la masse d’un plancher concentrée en un nœud |
| **Masse d’élément** | kg/m | tout un élément : une masse répartie uniformément sur sa longueur, comme la masse propre de la barre ou un plancher qu’elle porte |

Il y a trois façons d’en placer une, toutes en analyse modale :

- l’**outil de charge** de la barre d’outils à gauche, qui affiche un poids en analyse modale : son menu propose **Masse nodale** et **Masse d’élément**. Saisissez la valeur, puis cliquez sur les nœuds ou les éléments où la placer ;
- cliquez sur un nœud, faites un clic droit dessus ou touchez-le → **Ajouter une masse nodale**, ou faites de même sur un élément → **Ajouter une masse d’élément** ;
- le **+** sur la ligne d’un nœud ou d’un élément, dans les onglets *Nœuds* et *Éléments*.

En analyse modale, l’onglet *Charges* liste les masses. Modifiez le nœud ou l’élément d’une masse et sa valeur directement dans le tableau, comme pour les charges statiques ; la corbeille la supprime. Les masses sont dessinées en orange, chacune avec sa valeur. L’interrupteur **Masses** des options d’affichage les masque.

### Ce qu’est une masse {#what-a-mass-means}

Une masse est une inertie, pas une charge. Elle n’a pas de direction : une masse nodale résiste à l’accélération selon x comme selon z, il n’y a pas de pesanteur à définir et rien ne pointe vers le bas. Une masse négative ou nulle n’est pas acceptée.

Rien ne vient des matériaux. La masse volumique d’un matériau n’est pas utilisée : une barre n’a donc aucune masse propre tant que vous ne lui en donnez pas. Pour un IPE 200 en acier, c’est une masse d’élément $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m. Un plancher de 40 kN porté par un portique représente une masse de $40\,000 / 9{,}81 = 4077$ kg, où que vous la placiez.

Une masse ponctuelle n’a pas d’inertie de rotation : elle se déplace avec son nœud, mais ne s’oppose pas à sa rotation.

## Lire les modes {#modes}

Dès qu’une masse se trouve là où la structure peut bouger, le dessin montre la première déformée modale, et la **barre des modes** située dessous indique de quel mode il s’agit et à quelle vitesse il vibre :

![Le portique à deux niveaux en analyse modale : les masses, la première déformée modale et la barre des modes](/screenshots/fr/modal-frame.webp)

| Dans la barre des modes | Signification |
| --- | --- |
| ‹ **Mode 1 sur 8** › | le mode affiché, du plus bas au plus haut ; les flèches passent d’un mode à l’autre |
| *f* [Hz] | fréquence propre : nombre d’oscillations par seconde |
| *T* [s] | période, la durée d’une oscillation : $T = 1/f$ |
| *ω* [rad/s] | pulsation propre, $\omega = 2\pi f$, celle qu’utilisent les équations |
| ▶ | fait osciller la déformée modale ; elle est d’abord immobile |

Une déformée modale **n’a pas de grandeur propre** : elle indique comment les parties de la structure se déplacent les unes par rapport aux autres, pas de combien. EduBeam dessine tous les modes à la même taille et n’y inscrit aucun déplacement. L’interrupteur **Déformée modale** des options d’affichage la masque. N, V, M et les réactions appartiennent au calcul statique et ne sont pas dessinés en analyse modale.

L’onglet *Résultats* contient deux tableaux, comme en calcul statique :

- **Modes** liste tous les modes avec leurs *f*, *T* et *ω*. Cliquez sur une ligne pour afficher ce mode dans le dessin.
- **Résultats nodaux** donne le mode affiché en chaque nœud : $D_x$, $D_z$ et $R_y$, mis à l’échelle pour que le plus grand déplacement vaille 1. Les rotations sont mises à l’échelle du même facteur. Seuls les rapports entre les nombres ont un sens.

![L’onglet Résultats en analyse modale : le tableau Modes, une ligne par mode](/screenshots/fr/modal-results.webp)

Il y a un mode pour chaque direction dans laquelle une masse peut se déplacer. Une masse nodale sur un nœud libre se déplace selon x et z : elle donne donc deux modes ; le portique ci-dessus porte quatre masses et a donc huit modes. Pour un bâtiment ou un pont, seuls les plus bas sont intéressants : ici les deux modes à 6 et 16 Hz, où les planchers se déplacent latéralement. Les autres, à des centaines de Hz et plus, allongent et raccourcissent les poteaux et les planchers selon leur axe.

### Vérifier à la main {#check-by-hand}

La console en haut de la page porte une seule masse, à son extrémité. Transversalement à la poutre, c’est une masse sur un ressort de raideur $k = 3EI/L^3$, la force qui fait fléchir l’extrémité d’un mètre. Avec l’acier des exemples, $EI = 17\,548$ kNm², $L = 3$ m et $m = 500$ kg :

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

donc $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz et $T = 0{,}1006$ s : les valeurs du mode 1 dans la barre des modes. Le mode 2, à 1883 Hz, est la même masse qui se déplace le long de la poutre, retenue par sa rigidité axiale $EA/L$. La page [Exemples](/fr/examples/#exercise-mass-on-a-cantilever) contient ce modèle et deux autres à vérifier à la main.

## Conseils {#tips}

### Diviser les barres pour les modes supérieurs {#divide-members}

Une masse ponctuelle sur une barre sans masse propre est exacte : la barre n’est qu’un ressort. Une masse **le long** d’un élément ne l’est pas. Chaque élément reçoit une matrice de masse cohérente, très bonne pour le premier mode mais de moins en moins précise pour les modes supérieurs, dont les ondes sont plus courtes que l’élément. Divisez une barre en plusieurs éléments pour les décrire. Une poutre sur deux appuis de 6 m, de 50 kg/m, dans l’acier des exemples :

| Éléments | Mode 1 | Mode 2 | Mode 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| exact, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Règle pratique : deux ou trois éléments par demi-onde du mode le plus élevé qui vous intéresse. Pour diviser un élément, cliquez dessus → **Diviser en deux** : les deux moitiés conservent sa masse d’élément.

### Les parties sans masse suivent les masses {#massless-parts}

Un nœud ou un élément sans masse ne pose aucun problème : il n’a pas d’inertie propre et prend donc, à chaque instant, la position que les masses lui imposent. EduBeam l’élimine du problème par condensation. Il ne faut des masses que là où la structure en a ; un portique dont les planchers portent toute la masse n’a besoin d’aucune masse sur ses poteaux.

### Appuis, rotules et nœuds bloqués {#supports-and-hinges}

Les appuis et les rotules fonctionnent comme en calcul statique. Les forces, les déplacements imposés et les charges thermiques n’interviennent pas : une analyse modale étudie les vibrations libres.

Un nœud bloqué **à la fois** selon x et z ne peut pas bouger : une masse nodale placée là ne vibrerait jamais. L’outil de charge ne le propose pas.

### Mécanismes {#mechanisms}

Une structure libre de bouger sans fléchir, par exemple une poutre posée sur deux appuis simples, n’a aucune raideur qui la ramène. EduBeam le signale exactement comme en calcul statique et n’affiche aucun mode tant que vous n’avez pas ajouté l’appui manquant ou retiré la rotule qui permet le mouvement.

## Rapport et export {#report-and-export}

En analyse modale, le [rapport](/fr/essentials/results#results-in-a-report) montre le modèle avec ses masses, puis chaque mode, jusqu’à six, avec ses *f* et *T* dans son titre. L’[export d’image](/fr/essentials/import-export) dessine les masses et le mode affiché à l’écran.

## Ce qui n’est pas disponible {#what-is-not-available}

::div{.limits}
- **Vibrations libres non amorties uniquement.** Pas d’amortissement, pas de réponse à une charge variable dans le temps, pas de spectre de réponse.
- **Pas de masse issue du matériau.** Ajoutez la masse propre d’une barre comme masse d’élément, $\rho A$.
- **Pas d’inertie de rotation** pour une masse ponctuelle.
- **Pas d’effet de l’effort normal** sur les fréquences : un poteau comprimé vibre comme s’il n’était pas chargé.
::
