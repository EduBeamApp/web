---
description: "Neun berechnete Träger, Rahmen und Fachwerke, sechs statische und drei schwingende, die sich mit einem Klick in EduBeam öffnen, jeweils mit Übungen, Hinweisen und Lösungen für Ihre Handrechnung."
source: site
---

# Beispiele

Jede Kachel unten ist ein interaktives, fertig berechnetes Modell. Ein Klick öffnet es in [EduBeam]{.edubeam}, bereit zum Bearbeiten: Ziehen Sie einen Knoten, ändern Sie eine Last oder haken Sie ein Gelenk an, und sehen Sie zu, wie sich die Verläufe mitändern. Die Übungen weiter unten machen aus jedem Modell eine kurze Aufgabe, mit Lösungen, an denen Sie Ihre Handrechnung prüfen können.

::feature-structures
::

Dieselben Modelle finden Sie in der App unter **☰ → Beispiele**, und [run.edubeam.app/?panel=examples&lang=de](https://run.edubeam.app/?panel=examples&lang=de){target="_blank"} öffnet diese Galerie direkt.

::callout{type="info" title="Ein Stabtyp für alle"}
Alle Beispiele verwenden denselben Stahlstab: $E = 210$ GPa, $I_y = 8356\ \text{cm}^4$ (also $EI = 17\,548$ kNm²), eine Querschnittsfläche von $1\ \text{m}^2$ und eine so große Schubsteifigkeit, dass Längs- und Schubverformung vernachlässigbar sind. Die Lehrbuchformeln für schlanke Träger stimmen deshalb in jeder angezeigten Stelle mit der App überein. Die Querschnittshöhe beträgt $1$ m; sie spielt nur bei der Temperaturlast eine Rolle. Nur die Decken des zweigeschossigen Rahmens sind hundertmal biegesteifer, und die Schwingungsbeispiele erhalten ihre Masse allein aus den Massen, die auf ihnen sitzen: Die Dichte des Materials wird nicht verwendet.
::

## Übungsvorschläge {#suggested-exercises}

Rechnen Sie das Ergebnis zuerst von Hand und prüfen Sie es dann in der App: Öffnen Sie das Modell über seine Kachel oben oder mit **In EduBeam öffnen** unter seiner Abbildung. Ein geöffnetes Modell ersetzt Ihr aktuelles; <kbd>Strg</kbd>+<kbd>Z</kbd> holt Ihres zurück, und es bleibt außerdem unter **☰ → Zuletzt verwendete Modelle** erhalten.

### Statisch unbestimmter Träger {#exercise-indeterminate-beam}

Ein Träger von 3 m Länge, bei A eingespannt und bei B auf einem Loslager, unter 10 kN/m.

::model-figure{caption="Eingespannt bei A, Loslager bei B, 10 kN/m"}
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

1. Bestimmen Sie die Auflagerreaktionen und das Einspannmoment von Hand, mit dem Kraftgrößenverfahren oder einer Tabelle der Volleinspannmomente.
2. Entfernen Sie den Haken bei `Ry` in A, sodass ein Einfeldträger entsteht. Wie ändert sich das größte Moment?
3. Haken Sie `Ry` in A wieder an und zusätzlich in B, um beide Enden einzuspannen.

**Achten Sie darauf,** wo der Momentenverlauf sein Vorzeichen wechselt und wie die Einspannung mehr Last aufnimmt als das Loslager.

::callout{type="details" title="Lösungen"}
- Einseitig eingespannt: $R_A = 5qL/8 = 18{,}75$ kN, $R_B = 3qL/8 = 11{,}25$ kN, $M_A = qL^2/8 = 11{,}25$ kNm als negatives Moment (Zug oben). Das größte positive Moment beträgt $9qL^2/128 = 6{,}33$ kNm, 1,125 m von B entfernt, wo die Querkraft null ist.
- Einfeldträger: $qL^2/8 = 11{,}25$ kNm in Feldmitte, derselbe Wert, den vorher die Einspannung aufgenommen hat.
- Beidseitig eingespannt: $qL^2/12 = 7{,}5$ kNm negatives Moment an den Enden, $qL^2/24 = 3{,}75$ kNm positives Moment in Feldmitte.
::

### Kragträger {#exercise-cantilever}

Ein Kragträger von 4 m Länge, bei A eingespannt, mit 18 kN nach unten am freien Ende B.

::model-figure{caption="Kragträger, 18 kN am freien Ende"}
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

1. Bestimmen Sie das Einspannmoment sowie die Durchbiegung und die Verdrehung am Kragende. Vergleichen Sie sie mit Knoten B unter **Ergebnisse → Knotenergebnisse**.
2. Halbieren Sie $I_y$ im Reiter **Querschnitte**. Was ändert sich, was nicht?
3. Ersetzen Sie die Einzellast durch eine Gleichlast von 4,5 kN/m, also ebenfalls 18 kN insgesamt: Löschen Sie die Knotenlast im Reiter **Lasten**, dann **Elementlast hinzufügen**.

**Achten Sie auf** die Form des Momentenverlaufs: eine Gerade unter der Einzellast, eine Parabel unter der Gleichlast.

::callout{type="details" title="Lösungen"}
- $M_A = FL = 72$ kNm, $w_B = FL^3/(3EI) = 21{,}88$ mm, $\varphi_B = FL^2/(2EI) = 8{,}21$ mrad.
- Mit halbem $I_y$ verdoppelt sich die Durchbiegung auf 43,77 mm. Das Moment bleibt bei 72 kNm: Der Kragträger ist statisch bestimmt, seine Schnittgrößen hängen also nicht von der Steifigkeit ab.
- Gleichlast: $M_A = qL^2/2 = 36$ kNm und $w_B = qL^4/(8EI) = 8{,}21$ mm. Dieselbe Gesamtlast ergibt das halbe Moment und drei Achtel der Durchbiegung.
::

### Warren-Fachwerk {#exercise-pratt-truss}

Ein Fachwerk mit 9 m Spannweite und 1,8 m Höhe, mit 8 kN an jedem der drei oberen Knoten E, F und G. Haken Sie **N(x)** in den Anzeigeoptionen an, um die Normalkräfte zu sehen. (Mit wechselnd geneigten Diagonalen und ohne Pfosten entspricht es dem, was die meisten Lehrbücher ein Warren-Fachwerk oder Strebenfachwerk nennen.)

::model-figure{caption="Knoten A bis G, 8 kN in E, F und G"}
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

1. Bestimmen Sie die Auflagerreaktionen und dann mit dem Knotenpunktverfahren die Kräfte in der Enddiagonale A–E und im Untergurt A–B.
2. Bestimmen Sie mit dem Ritterschnitt die Obergurtkraft im mittleren Feld und die Untergurtkraft B–C.
3. Die Knoten in diesem Modell sind biegesteif. Haken Sie im Reiter **Elemente** bei jedem Stab beide Endgelenke an, um ein gelenkiges Fachwerk zu erhalten, und vergleichen Sie die Normalkräfte.
4. Löschen Sie die Diagonale B–F, zuerst mit biegesteifen Knoten, dann mit Gelenken. Steht das Fachwerk noch?

**Achten Sie auf** das Muster der Vorzeichen: Obergurt auf Druck, Untergurt auf Zug, und die Diagonalen wechseln sich ab.

::callout{type="details" title="Lösungen"}
- Auflagerreaktionen: 12 kN in A und in D.
- Enddiagonalen: 15,62 kN Druck. Untergurte A–B und C–D: 10,00 kN Zug.
- Obergurte E–F und F–G: 13,33 kN Druck (Momente um B: $(12 \cdot 3 - 8 \cdot 1{,}5)/1{,}8$). Untergurt B–C: 16,67 kN Zug (Momente um F: $(12 \cdot 4{,}5 - 8 \cdot 3)/1{,}8$). Innere Diagonalen: 5,21 kN, auf Zug von E und G hinunter zum Untergurt, auf Druck hinauf zu F.
- Biegesteife und gelenkige Knoten ergeben bis auf 0,1 % dieselben Normalkräfte. Die Biegung in einem aus Dreiecken aufgebauten Fachwerk ist vernachlässigbar; deshalb funktioniert das gelenkige Modell.
- Ohne B–F steht das Fachwerk mit biegesteifen Knoten dank der Rahmenwirkung noch, mit Biegemomenten von etwa 3 kNm. Mit Gelenken fehlt ihm ein Stab: Es wird zum Mechanismus, und EduBeam zeigt, wie es sich bewegen kann.
::

### Durchlaufträger über drei Felder {#exercise-three-span-continuous-beam}

Ein Träger von 16 m Länge mit den Feldern 5 + 6 + 5 m: 8 kN/m im ersten Feld, 20 kN in C und 6 kN/m im letzten Feld. Beim Öffnen ist er nur in A und D gelagert.

::model-figure{caption="Beim Öffnen: nur in A und D gelagert"}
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

1. Im geöffneten Zustand ist er ein einziger Einfeldträger mit 16 m Spannweite. Bestimmen Sie die Auflagerreaktionen und die Momente in B und C.
2. Haken Sie `Dz` in B und in C an, um einen Durchlaufträger über vier Lager zu erhalten.
3. Bestimmen Sie die Stützmomente über B und C mit der Dreimomentengleichung und danach die Auflagerreaktionen.

**Achten Sie auf** die negativen Stützmomente, die über den Innenstützen entstehen, darauf, wie viel kleiner alle Momente werden, und darauf, was mit der Last von 20 kN geschieht, sobald C ein Lager ist.

::callout{type="details" title="Lösungen"}
- Einfeldträger: $R_A = 44{,}69$ kN, $R_D = 45{,}31$ kN, $M_B = 123{,}4$ kNm und $M_C = 151{,}6$ kNm, beide positiv.
- Durchlaufträger, mit $M_A = M_D = 0$:
  $$22 M_B + 6 M_C = -\tfrac{8 \cdot 5^3}{4}$$
  $$6 M_B + 22 M_C = -\tfrac{6 \cdot 5^3}{4}$$
  ergeben $M_B = -9{,}766$ kNm und $M_C = -5{,}859$ kNm, beide negativ. Die 20 kN in C gehen direkt ins Lager und erzeugen keine Biegung.
- Auflagerreaktionen: A 18,05 kN, B 22,60 kN, C 35,52 kN (einschließlich der 20 kN), D 13,83 kN. Zusammen ergeben sie die 90 kN Gesamtlast.

::model-figure{caption="Der Durchlaufträger über vier Lager"}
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

### Portalrahmen {#exercise-portal-frame}

Ein Riegel von 8 m Länge auf zwei 6 m hohen Stützen, bei A eingespannt und bei D auf einem Loslager. Der Riegel trägt 10 kN/m, und an der oberen Ecke C greifen 8 kN nach links und 10 kN nach unten an.

::model-figure{caption="Eingespannt bei A, Loslager bei D: 10 kN/m auf dem Riegel, 8 kN und 10 kN in C"}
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

1. Wie oft ist der Rahmen statisch unbestimmt?
2. Entfernen Sie den Haken bei `Ry` in A, sodass A ein Festlager wird. Der Rahmen ist jetzt statisch bestimmt: Bestimmen Sie die Auflagerreaktionen und die Momente in den Ecken B und C von Hand.
3. Haken Sie `Ry` in A wieder an und dann `Dx` in D, sodass D ein Festlager wird. Beobachten Sie in der Verformungsfigur die Seitenverschiebung des Riegels.

**Achten Sie darauf,** in welche Richtung sich der Riegel verschiebt. Im Ausgangsmodell verschiebt er sich nach rechts, entgegen der Last von 8 kN. Warum?

::callout{type="details" title="Lösungen"}
- Vier Auflagerreaktionen (drei an der Einspannung, eine am Loslager) und drei Gleichgewichtsbedingungen: einfach statisch unbestimmt. Ist auch D ein Festlager, zweifach.
- Festlager in A: $V_D = (10 \cdot 8 \cdot 4 + 10 \cdot 8 - 8 \cdot 6)/8 = 44$ kN, $V_A = 46$ kN, $H_A = 8$ kN nach rechts. Das Eckmoment in B beträgt $8 \cdot 6 = 48$ kNm. In C ist es null: Ohne horizontale Auflagerreaktion in D trägt die rechte Stütze nur eine Normalkraft von 44 kN.
- Im Ausgangsmodell verschiebt sich der Riegel um 9,5 mm nach rechts: Das Moment aus dem belasteten Riegel biegt die eingespannte Stütze stärker als die 8 kN. Mit einem Festlager in D nimmt D horizontal 4,9 kN auf, und der Riegel verschiebt sich um 4,8 mm nach links.
::

### Temperaturlast {#exercise-temperature-load}

Ein Einfeldträger mit 8 m Spannweite, dessen Achse um $\Delta T_c = 20$ K erwärmt wird und dessen Unterseite 10 K kälter ist als seine Oberseite ($\Delta T_b - \Delta T_t = -10$ K).

::model-figure{caption="Einfeldträger mit 8 m Spannweite, um 20 K erwärmt, die Unterseite 10 K kälter als die Oberseite"}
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

1. Bevor Sie hinsehen: Welche Schnittgrößen ruft die Temperatur hervor, und wie bewegt sich der Träger?
2. Haken Sie `Dx` in B an, damit sich der Träger nicht verlängern kann.
3. Haken Sie zusätzlich `Ry` an beiden Enden an.

**Achten Sie auf** die Verformungsfigur und die Zahlen unter **Ergebnisse → Knotenergebnisse**: Der Träger bewegt sich ganz ohne Schnittgrößen, bis Sie ihn festhalten.

::callout{type="details" title="Lösungen"}
- Ein statisch bestimmter Träger kann sich frei ausdehnen und verbiegen, es entstehen also keine Schnittgrößen. B gleitet um $\alpha \Delta T_c L = 12 \cdot 10^{-6} \cdot 20 \cdot 8 = 1{,}92$ mm nach außen. Die kältere Unterseite verkürzt sich, deshalb wölbt sich der Träger mit der Krümmung $\kappa = \alpha (\Delta T_b - \Delta T_t)/h = -1{,}2 \cdot 10^{-4}$ 1/m nach oben: Die Enden verdrehen sich um $\kappa L/2 = 0{,}48$ mrad, und die Feldmitte hebt sich um $\kappa L^2/8 = 0{,}96$ mm.
- Mit beiden Enden in x-Richtung gehalten: $N = -EA\alpha\Delta T_c = -50\,400$ kN, Druck. Der große Betrag rührt von der Platzhalterfläche von 1 m² her; ein IPE 200 mit 28,48 cm² hätte 143,5 kN aufzunehmen.
- Mit beiden Enden eingespannt: ein konstantes Moment $EI\alpha(\Delta T_b - \Delta T_t)/h = 2{,}11$ kNm über den ganzen Träger.
::

## Schwingungen {#vibration}

Die letzten drei Beispiele öffnen sich in der [Modalanalyse](/de/essentials/modal-analysis): Statt Lasten tragen sie Massen, und die Leiste der Eigenformen unter der Zeichnung gibt für jede Eigenform die Frequenz $f$, die Periode $T$ und die Kreisfrequenz $\omega$ an. Ihre Lösungen sind Frequenzen; prüfen Sie sie also in der Leiste der Eigenformen oder im Reiter *Ergebnisse*.

### Masse am Kragträger {#exercise-mass-on-a-cantilever}

Ein Kragträger von 3 m Länge, bei A eingespannt, mit einer Masse von 500 kg an seinem freien Ende B. Der Träger selbst hat keine Masse.

::model-figure{caption="Eingespannt bei A, 500 kg in B: die 1. Eigenform"}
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

1. Bestimmen Sie die Steifigkeit am Trägerende, also die Kraft, die es um 1 m durchbiegt, und dann $\omega$, $f$ und $T$ der auf und ab schwingenden Masse. Vergleichen Sie sie mit Eigenform 1.
2. Verdoppeln Sie die Masse auf 1000 kg. Wie stark ändert sich die Frequenz?
3. Wieder mit 500 kg: Machen Sie den Kragträger 6 m lang, indem Sie B ziehen oder sein x im Reiter *Knoten* ändern.

**Achten Sie auf** Eigenform 2 bei einer viel höheren Frequenz: Was tut die Masse dort, und welche Steifigkeit hält sie?

::callout{type="details" title="Lösungen"}
- $k = 3EI/L^3 = 3 \cdot 17\,548/3^3 = 1950$ kN/m, also $\omega = \sqrt{k/m} = \sqrt{1\,949\,800/500} = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz und $T = 1/f = 0{,}1006$ s.
- $f \propto 1/\sqrt{m}$: Die doppelte Masse ergibt $9{,}939/\sqrt{2} = 7{,}028$ Hz.
- $f \propto L^{-3/2}$: Die doppelte Länge ergibt $9{,}939/2^{3/2} = 3{,}514$ Hz.
- Eigenform 2 bewegt die Masse entlang des Trägers, wogegen nur die Dehnsteifigkeit $EA/L = 7 \cdot 10^7$ kN/m wirkt: $f = \sqrt{EA/(mL)}/2\pi = 1883$ Hz, weit über der Biegeeigenform.
::

### Zweigeschossiger Rahmen {#exercise-two-storey-shear-frame}

Zwei Geschosse, jedes 3 m hoch und 5 m breit, auf Stützen, die bei A und B eingespannt sind. Die Decken sind hundertmal biegesteifer als die Stützen und tragen je 4 t, 2000 kg an jedem Ende.

::model-figure{caption="Decken von 4 t auf nachgiebigen Stützen: die 1. Eigenform, beide Geschosse schwingen in dieselbe Richtung"}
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

1. Betrachten Sie die Decken als starr: Jedes Geschoss ist dann eine Feder der Steifigkeit $k = 2 \cdot 12EI/h^3$, mit zwei beidseitig eingespannten Stützen, und jede Decke eine Masse $m$. Stellen Sie die beiden Bewegungsgleichungen auf und bestimmen Sie $f_1$ und $f_2$.
2. Bestimmen Sie die Eigenformen: Um wie viel bewegt sich die obere Decke je Meter Bewegung der ersten Decke, in jeder Eigenform? Vergleichen Sie sie mit den Eigenformen 1 und 2.
3. Machen Sie die Decken so nachgiebig wie die Stützen: Geben Sie im Reiter *Querschnitte* dem Querschnitt 2 dasselbe $I_y$ wie dem Querschnitt 1.

**Achten Sie auf** die beiden Eigenformen: In der ersten schwingen beide Decken in dieselbe Richtung, in der zweiten gegeneinander. Die sechs Eigenformen darüber, bei Hunderten von Hertz, dehnen die Stützen und Decken in Längsrichtung.

::callout{type="details" title="Lösungen"}
- $k = 24 \cdot 17\,548/3^3 = 15\,598$ kN/m und $m = 4000$ kg. Die Gleichungen $m\ddot{x}_1 + 2kx_1 - kx_2 = 0$ und $m\ddot{x}_2 - kx_1 + kx_2 = 0$ ergeben $\omega^2 = \frac{k}{m}\cdot\frac{3 \mp \sqrt{5}}{2}$, also $f_1 = 6{,}142$ Hz und $f_2 = 16{,}08$ Hz. Die App liefert 6,087 und 16,03 Hz, etwas weniger, weil die Decken steif, aber nicht starr sind.
- Die obere Decke bewegt sich in Eigenform 1 um das $x_2/x_1 = 1{,}618$-Fache der ersten Decke (die App 1,630) und in Eigenform 2 um das $-0{,}618$-Fache (die App $-0{,}613$).
- Mit nachgiebigen Decken verdrehen sich die Stützenköpfe, und die Geschosse sind viel weicher: 3,922 Hz und 13,66 Hz. Das Modell des Schubrahmens gilt nicht mehr.
::

### Träger mit Eigenmasse {#exercise-beam-with-its-own-mass}

Ein Einfeldträger von 6 m, dessen Masse seine eigene ist, 50 kg/m, verteilt auf drei Elemente von 2 m.

::model-figure{caption="Einfeldträger, 50 kg/m: die 1. Eigenform, eine Sinushalbwelle"}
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

1. Bestimmen Sie die ersten drei Eigenfrequenzen von Hand, $\omega_n = \left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$.
2. Vergleichen Sie sie mit den Eigenformen 1 bis 3. Welche Eigenform beschreibt das Modell gut, welche nicht?
3. Teilen Sie jedes Element in zwei: Klick darauf → **In der Mitte teilen**. Beide Hälften behalten die 50 kg/m. Vergleichen Sie erneut.

**Achten Sie auf** die Eigenformen: eine, zwei und drei Sinushalbwellen, die höheren mit immer weniger Elementen je Welle gezeichnet.

::callout{type="details" title="Lösungen"}
- $\sqrt{EI/\mu} = \sqrt{17\,548\,000/50} = 592{,}4$ m²/s, also $\omega_1 = (\pi/6)^2 \cdot 592{,}4 = 162{,}4$ rad/s: $f_1 = 25{,}85$ Hz, $f_2 = 4f_1 = 103{,}4$ Hz und $f_3 = 9f_1 = 232{,}6$ Hz.
- Drei Elemente: 25,87 Hz, 104,6 Hz und 258,2 Hz. Die erste Eigenform liegt innerhalb von 0,1 %, die zweite 1 % zu hoch, die dritte 11 %: Mit drei Elementen für drei Halbwellen kann eine kubische Form je Element ihr nicht folgen.
- Sechs Elemente: 25,85 Hz, 103,5 Hz und 233,6 Hz, die dritte jetzt innerhalb von 0,4 %. Eine Masse entlang eines Elements ist, anders als alles in der statischen Berechnung, nicht exakt; das Unterteilen von Stäben lohnt sich also, siehe [Stäbe für höhere Eigenformen unterteilen](/de/essentials/modal-analysis#divide-members).
::

## Durchgerechnete Tutorials {#worked-tutorials}

Größere Modelle, Schritt für Schritt aufgebaut und von Hand geprüft:

::card-grid{cols="2"}
:::card{title="Geneigter Träger" icon="lucide:move-diagonal" to="/de/tutorials/inclined-beam"}
Ein Sparren unter Schnee: Lasten je Meter Grundrisslänge, Normal- und Querkräfte entlang der Neigung und ein gedrehtes Loslager.
:::
:::card{title="Dreigelenkrahmen" icon="lucide:triangle" to="/de/tutorials/three-hinged-frame"}
Auflagerreaktionen, N, V und M eines Rahmens mit Zwischengelenk.
:::
:::card{title="Ebenes Fachwerk" icon="lucide:git-fork" to="/de/tutorials/truss"}
Knotenpunktverfahren, Ritterschnitt, ein Nullstab und eine Durchbiegung mit dem Prinzip der virtuellen Kräfte.
:::
:::card{title="Durchlaufträger & Auflagersenkung" icon="lucide:spline" to="/de/tutorials/continuous-beam"}
Ein Zweifeldträger, mit dem Kraftgrößenverfahren berechnet, dann mit einer Senkung des Mittellagers um 10 mm.
:::
::

Weitere geschlossene Lösungen zum Vergleichen finden Sie unter [Ergebnisse von Hand prüfen](/de/guide/verification).

## Weitere Aufgaben {#more-problems}

Die Seite [Übungsaufgaben](/de/practice) erzeugt auf Wunsch jederzeit einen neuen Träger, einen neuen Rahmen oder ein neues Fachwerk mit neuen Zahlen und prüft Ihre Auflagerreaktionen und das größte Moment oder die größte Stabkraft sofort. Für eine Lehrveranstaltung druckt der [Klausurgenerator](/de/exam) Klausuren, für jede Studentin und jeden Studenten eine eigene Variante, mit Lösungsblatt, und die Zeichenbibliothek [@edubeam/plot](/de/guide/teaching#exercise-sheets-tests-and-slides-from-code) erstellt Übungsblätter aus Code.

## Ein Beispiel beisteuern {#contribute-an-example}

Sie haben ein gutes Lehrmodell? Teilen Sie seinen Link in den [GitHub Discussions](https://github.com/janvorisek/edubeam/discussions), und vielleicht nehmen wir es in die Galerie auf.
