---
description: "Eigenfrequenzen und Eigenformen in EduBeam: auf die Modalanalyse umschalten, Knotenmassen und Elementmassen setzen und die Eigenformen mit ihren Frequenzen und Perioden ablesen."
source: site
---

# Modalanalyse

Ein Tragwerk, das man auslenkt und loslässt, schwingt auf seine eigene Weise: mit bestimmten **Eigenfrequenzen**, jede mit ihrer eigenen **Eigenform**. Die Modalanalyse findet sie. Sie verwendet dasselbe Modell wie die statische Berechnung, also seine Knoten, Elemente, Lager und Gelenke, braucht aber statt Lasten **Massen**: Es schwingt, was Masse hat.

::model-figure{caption="Eine Masse von 500 kg an einem 3 m langen Kragträger: ihre 1. Eigenform, f = 9,939 Hz"}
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

## Auf Modalanalyse umschalten {#switch}

Die Auswahl oben rechts in der Ansicht, neben den Schaltflächen zum Anpassen und Zentrieren und ⚙, schaltet zwischen **Linear statisch** und **Modalanalyse** um. Am Modell ändert sich dabei nichts: Die Kräfte bleiben in der statischen Berechnung, die Massen in der Modalanalyse, und jede Berechnung zeigt nur ihre eigenen. Sie können beliebig oft hin- und herschalten.

Ein [Link zum Teilen](/de/essentials/import-export), der in der Modalanalyse erstellt wurde, öffnet sich in der Modalanalyse. Er endet auf `&analysis=modal`; ein Link ohne diesen Zusatz, darunter jeder Link aus der Zeit vor der Modalanalyse, öffnet sich in **Linear statisch**.

## Massen {#masses}

| Masse | Einheit | Wirkt auf |
| --- | --- | --- |
| **Knotenmasse** | kg | einen Knoten: eine Punktmasse, etwa eine Maschine oder die in einem Knoten zusammengefasste Masse einer Decke |
| **Elementmasse** | kg/m | ein ganzes Element: eine gleichmäßig darauf verteilte Masse, etwa die Eigenmasse des Stabs oder eine Decke, die er trägt |

Es gibt drei Wege, eine Masse zu setzen, alle in der Modalanalyse:

- das **Lastwerkzeug** in der Werkzeugleiste links, das in der Modalanalyse ein Gewicht zeigt: Sein Menü bietet **Knotenmasse** und **Elementmasse**. Geben Sie den Wert ein und klicken Sie dann auf die Knoten oder Elemente, auf die er gesetzt werden soll;
- Klick, Rechtsklick oder Tippen auf einen Knoten → **Knotenmasse hinzufügen** oder auf ein Element → **Elementmasse hinzufügen**;
- das **+** in der Zeile eines Knotens oder Elements in den Tabellen *Knoten* und *Elemente*.

In der Modalanalyse listet der Reiter *Lasten* die Massen auf. Knoten oder Element und Wert einer Masse ändern Sie direkt in der Tabelle, wie bei den statischen Lasten; der Papierkorb löscht sie. Massen werden orange mit ihrem Wert gezeichnet. Der Schalter **Massen** in den Anzeigeoptionen blendet sie aus.

### Was eine Masse bedeutet {#what-a-mass-means}

Eine Masse ist Trägheit, keine Last. Sie hat keine Richtung: Eine Knotenmasse widersetzt sich einer Beschleunigung in x und in z gleichermaßen, und es gibt weder eine Schwerkraft einzustellen noch etwas, das nach unten zeigen müsste. Eine negative Masse oder eine Masse von null wird nicht angenommen.

Aus den Materialien kommt nichts. Die Dichte eines Materials wird nicht verwendet, ein Stab hat also keine Eigenmasse, bis Sie ihm eine geben. Für einen Stahlträger IPE 200 sind das $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m als Elementmasse. Eine Decke von 40 kN, die ein Rahmen trägt, hat eine Masse von $40\,000 / 9{,}81 = 4077$ kg, wo immer Sie sie ansetzen.

Eine Punktmasse hat keine Drehträgheit: Sie bewegt sich mit ihrem Knoten, widersetzt sich aber nicht seiner Verdrehung.

## Die Eigenformen ablesen {#modes}

Sobald eine Masse dort sitzt, wo sich das Tragwerk bewegen kann, zeigt die Zeichnung die erste Eigenform, und die **Leiste der Eigenformen** darunter sagt, welche Eigenform es ist und wie schnell sie schwingt:

![Der zweigeschossige Rahmen in der Modalanalyse: die Massen, die 1. Eigenform und die Leiste der Eigenformen](/screenshots/de/modal-frame.webp)

| In der Leiste | Bedeutung |
| --- | --- |
| ‹ **Eigenform 1 von 8** › | die angezeigte Eigenform, die niedrigste zuerst; die Pfeile blättern durch die Eigenformen |
| *f* [Hz] | Eigenfrequenz: Schwingungen pro Sekunde |
| *T* [s] | Periode, die Dauer einer Schwingung: $T = 1/f$ |
| *ω* [rad/s] | Kreisfrequenz, $\omega = 2\pi f$, die in den Gleichungen verwendete |
| ▶ | lässt die Eigenform hin- und herschwingen; zunächst steht sie still |

Eine Eigenform hat **keine eigene Größe**: Sie sagt, wie sich die Teile zueinander bewegen, nicht wie weit. EduBeam zeichnet jede Eigenform gleich groß und schreibt keine Verschiebung daran. Der Schalter **Eigenform** in den Anzeigeoptionen blendet sie aus. N, V, M und die Auflagerreaktionen gehören zur statischen Berechnung und werden in der Modalanalyse nicht gezeichnet.

Der Reiter *Ergebnisse* hat wie in der statischen Berechnung zwei Tabellen:

- **Eigenformen** listet jede Eigenform mit ihren Werten *f*, *T* und *ω*. Ein Klick auf eine Zeile zeigt diese Eigenform in der Zeichnung.
- **Knotenergebnisse** gibt die angezeigte Eigenform an jedem Knoten an: $D_x$, $D_z$ und $R_y$, so skaliert, dass die größte Verschiebung 1 ist. Die Verdrehungen sind mit demselben Faktor skaliert. Aussagekräftig sind nur die Verhältnisse zwischen den Zahlen.

![Der Reiter Ergebnisse in der Modalanalyse: die Tabelle Eigenformen, eine Zeile je Eigenform](/screenshots/de/modal-results.webp)

Es gibt eine Eigenform für jede Richtung, in der sich eine Masse bewegen kann. Eine Knotenmasse an einem freien Knoten bewegt sich in x und z und ergibt daher zwei Eigenformen; der Rahmen oben hat vier Massen und damit acht Eigenformen. Für ein Gebäude oder eine Brücke sind nur die niedrigsten interessant: hier die beiden bei 6 und 16 Hz, in denen die Decken seitlich schwingen. Die übrigen, bei Hunderten von Hz und mehr, dehnen die Stützen und Decken in Längsrichtung.

### Von Hand prüfen {#check-by-hand}

Der Kragträger oben auf der Seite hat eine Masse an seinem Ende. Quer zum Träger ist sie eine Masse an einer Feder der Steifigkeit $k = 3EI/L^3$, der Kraft, die das Trägerende um einen Meter durchbiegt. Mit $EI = 17\,548$ kNm² des Beispielstahls, $L = 3$ m und $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

also $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz und $T = 0{,}1006$ s: die Werte der Eigenform 1 in der Leiste. Eigenform 2 bei 1883 Hz ist dieselbe Masse, die sich entlang des Trägers bewegt, gegen seine Dehnsteifigkeit $EA/L$. Unter [Beispiele](/de/examples/#exercise-mass-on-a-cantilever) finden Sie dieses Modell und zwei weitere zum Nachrechnen von Hand.

## Tipps {#tips}

### Stäbe für höhere Eigenformen unterteilen {#divide-members}

Eine Punktmasse auf einem Stab ohne eigene Masse ist exakt: Der Stab ist nur eine Feder. Eine Masse **entlang** eines Elements ist es nicht. Jedes Element erhält eine konsistente Massenmatrix, die für die niedrigste Eigenform sehr gut ist, für höhere aber ungenauer wird, deren Wellen kürzer sind als das Element. Unterteilen Sie einen Stab in mehrere Elemente, um sie abzubilden. Ein Einfeldträger von 6 m mit 50 kg/m aus dem Beispielstahl:

| Elemente | Eigenform 1 | Eigenform 2 | Eigenform 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| exakt, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Als Faustregel: zwei bis drei Elemente je Halbwelle der höchsten Eigenform, die Sie brauchen. Um ein Element zu unterteilen, klicken Sie darauf → **In der Mitte teilen**: Beide Hälften behalten seine Elementmasse.

### Masselose Teile folgen den Massen {#massless-parts}

Ein Knoten oder ein Element ohne Masse ist kein Problem: Es hat keine eigene Trägheit und nimmt daher in jedem Augenblick die Lage ein, die ihm die Massen aufzwingen. EduBeam kondensiert es aus dem Problem heraus. Massen brauchen Sie nur dort, wo das Tragwerk welche hat; ein Rahmen, dessen Decken die gesamte Masse tragen, braucht keine Masse an seinen Stützen.

### Lager, Gelenke und festgehaltene Knoten {#supports-and-hinges}

Lager und Gelenke wirken wie in der statischen Berechnung. Kräfte, vorgegebene Verschiebungen und Temperaturlasten spielen keine Rolle: Eine Modalanalyse beschreibt die freie Schwingung.

Ein Knoten, der in x **und** z gehalten ist, kann sich nicht bewegen; eine Knotenmasse dort würde nie schwingen. Das Lastwerkzeug bietet sie dort nicht an.

### Mechanismen {#mechanisms}

Ein Tragwerk, das sich ohne Verformung bewegen kann, etwa ein Träger auf zwei Loslagern, hat keine Steifigkeit, die es zurückschwingen lässt. EduBeam meldet es genau wie in der statischen Berechnung und zeigt keine Eigenformen, bis Sie das fehlende Lager ergänzen oder das Gelenk entfernen, das die Bewegung zulässt.

## Bericht und Export {#report-and-export}

In der Modalanalyse zeigt der [Bericht](/de/essentials/results#results-in-a-report) das Modell mit seinen Massen und dann jede Eigenform, bis zu sechs, mit *f* und *T* im Titel. Der [Bildexport](/de/essentials/import-export) zeichnet die Massen und die angezeigte Eigenform.

## Was nicht verfügbar ist {#what-is-not-available}

::div{.limits}
- **Nur freie, ungedämpfte Schwingungen.** Keine Dämpfung, keine Antwort auf eine zeitlich veränderliche Last, kein Antwortspektrum.
- **Keine Masse aus dem Material.** Setzen Sie die Eigenmasse eines Stabs als Elementmasse an, $\rho A$.
- **Keine Drehträgheit** einer Punktmasse.
- **Kein Einfluss der Normalkraft** auf die Frequenzen: Eine gedrückte Stütze schwingt wie eine unbelastete.
::
