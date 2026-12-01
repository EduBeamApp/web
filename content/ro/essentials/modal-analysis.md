---
description: "Frecvențele proprii și formele proprii de vibrație în EduBeam: treci la analiza modală, introdu mase concentrate și mase în lungul elementelor și citește modurile, frecvențele și perioadele lor."
source: site
---

# Analiză modală

O structură împinsă și apoi lăsată liberă oscilează în felul ei: cu anumite **frecvențe proprii**, fiecare cu propria **formă proprie de vibrație**. Analiza modală le găsește. Folosește același model ca analiza statică, cu nodurile, elementele, reazemele și articulațiile lui, dar în locul încărcărilor are nevoie de **mase**: oscilează ceea ce are masă.

::model-figure{caption="O masă de 500 kg pe o consolă de 3 m: primul ei mod, f = 9,939 Hz"}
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

## Trecerea la analiza modală {#switch}

Selectorul din dreapta sus a zonei de desen, lângă butoanele de încadrare, centrare și ⚙, comută între **Static liniar** și **Modală**. În model nu se schimbă nimic: forțele rămân în analiza statică, iar masele în cea modală, și fiecare analiză le arată doar pe ale ei. Poți comuta între ele ori de câte ori vrei.

Un [link de partajare](/ro/essentials/import-export) creat în analiza modală se deschide în analiza modală. Se termină cu `&analysis=modal`; un link fără acest parametru, inclusiv toate linkurile create înainte să existe analiza modală, se deschide în calculul static liniar.

## Mase {#masses}

| Masă | Unitate | Acționează pe |
| --- | --- | --- |
| **Masă nodală** | kg | un nod: o masă concentrată, de exemplu o mașină sau masa unui planșeu concentrată într-un nod |
| **Masă pe element** | kg/m | un element întreg: o masă distribuită uniform în lungul lui, de exemplu masa proprie a barei sau un planșeu pe care îl poartă |

Există trei moduri de a introduce o masă, toate în analiza modală:

- **instrumentul de încărcare** din bara de instrumente din stânga, care în analiza modală arată o greutate: meniul lui oferă **Masă nodală** și **Masă pe element**. Introdu valoarea, apoi dă clic pe nodurile sau elementele pe care vrei s-o pui;
- clic, clic dreapta sau atingere pe un nod ori pe un element → **Adaugă masă nodală** sau **Adaugă masă pe element**;
- butonul **+** din rândul unui nod sau al unui element din filele *Noduri* și *Elemente*.

În analiza modală, fila *Încărcări* enumeră masele. Nodul sau elementul unei mase și valoarea ei se modifică direct în tabel, ca la încărcările statice; coșul o șterge. Masele sunt desenate cu portocaliu, fiecare cu valoarea ei. Comutatorul **Mase** din opțiunile de afișare le ascunde.

### Ce înseamnă o masă {#what-a-mass-means}

O masă este inerție, nu o încărcare. Nu are direcție: o masă nodală se opune accelerației la fel pe x și pe z, iar gravitația nu trebuie setată și nimic nu trebuie îndreptat în jos. O masă negativă sau nulă nu este acceptată.

Nimic nu vine din materiale. Densitatea unui material nu se folosește, așa că o bară nu are masă proprie până nu i-o dai tu. Pentru un profil IPE 200 din oțel, aceasta este $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m, ca masă pe element. Un planșeu de 40 kN purtat de un cadru înseamnă $40\,000 / 9{,}81 = 4077$ kg de masă, oriunde l-ai pune.

O masă concentrată nu are inerție la rotire: se mișcă odată cu nodul ei, dar nu se opune rotirii nodului.

## Citirea modurilor {#modes}

Imediat ce există o masă acolo unde structura se poate mișca, desenul arată prima formă proprie, iar **bara modurilor** de sub el spune ce mod este și cât de repede oscilează:

![Cadrul cu două niveluri în analiza modală: masele, prima formă proprie și bara modurilor](/screenshots/ro/modal-frame.webp)

| În bara modurilor | Înseamnă |
| --- | --- |
| ‹ **Modul 1 din 8** › | modul afișat, cel mai jos primul; săgețile trec de la un mod la altul |
| *f* [Hz] | frecvența proprie: oscilații pe secundă |
| *T* [s] | perioada, durata unei oscilații: $T = 1/f$ |
| *ω* [rad/s] | pulsația proprie, $\omega = 2\pi f$, cea folosită în ecuații |
| ▶ | face forma proprie să oscileze înainte și înapoi; la început stă pe loc |

O formă proprie **nu are o mărime a ei**: spune cum se mișcă părțile una față de alta, nu cât de mult. EduBeam desenează toate modurile la aceeași mărime și nu scrie pe ele nicio deplasare. Comutatorul **Formă proprie** din opțiunile de afișare o ascunde. N, V, M și reacțiunile țin de analiza statică și nu sunt desenate în analiza modală.

Fila *Rezultate* are două tabele, ca în analiza statică:

- **Moduri** enumeră toate modurile cu *f*, *T* și *ω*. Dă clic pe un rând ca să afișezi acel mod în desen.
- **Rezultate în noduri** dă modul afișat în fiecare nod: $D_x$, $D_z$ și $R_y$, scalate astfel încât cea mai mare deplasare să fie 1. Rotirile sunt scalate cu același factor. Doar rapoartele dintre numere au sens.

![Fila Rezultate în analiza modală: tabelul Moduri, câte un rând pentru fiecare mod](/screenshots/ro/modal-results.webp)

Există câte un mod pentru fiecare direcție în care se poate mișca o masă. O masă nodală într-un nod liber se mișcă pe x și pe z, deci dă două moduri; cadrul de mai sus are patru mase și deci opt moduri. Pentru o clădire sau un pod sunt interesante doar cele mai joase: aici cele două de la 6 și 16 Hz, în care planșeele se deplasează lateral. Celelalte, de sute de Hz și mai mult, întind și comprimă stâlpii și planșeele în lungul axelor lor.

### Verificare de mână {#check-by-hand}

Consola din partea de sus a paginii are o singură masă, la capăt. Transversal pe grindă, ea este o masă pe un resort cu rigiditatea $k = 3EI/L^3$, forța care deplasează capătul cu un metru. Cu $EI = 17\,548$ kNm² al oțelului din exemple, $L = 3$ m și $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

deci $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz și $T = 0{,}1006$ s: valorile modului 1 din bara modurilor. Modul 2, la 1883 Hz, este aceeași masă care se mișcă în lungul grinzii, împotriva rigidității axiale $EA/L$. În [Exemple](/ro/examples/#exercise-mass-on-a-cantilever) găsești acest model și încă două de verificat de mână.

## Sfaturi {#tips}

### Împarte barele pentru modurile superioare {#divide-members}

O masă concentrată pe o bară care nu are masă proprie este exactă: bara este doar un resort. O masă **în lungul** unui element nu este. Fiecare element primește o matrice a maselor consistentă, foarte bună pentru modul cel mai jos, dar din ce în ce mai puțin precisă pentru cele superioare, ale căror unde sunt mai scurte decât elementul. Împarte o bară în mai multe elemente ca să le descrii. O grindă simplu rezemată de 6 m cu 50 kg/m, din oțelul din exemple:

| Elemente | Modul 1 | Modul 2 | Modul 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| exact, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

O regulă practică: două sau trei elemente pentru fiecare semiundă a celui mai înalt mod de care ai nevoie. Ca să împarți un element, dă clic pe el → **Împarte în două**: ambele jumătăți își păstrează masa pe element.

### Părțile fără masă urmează masele {#massless-parts}

Un nod sau un element fără masă nu este o problemă: nu are inerție proprie, așa că în fiecare moment ia poziția pe care i-o impun masele. EduBeam îl condensează din problemă. Ai nevoie de mase doar acolo unde structura le are; un cadru ale cărui planșee poartă toată masa nu are nevoie de masă pe stâlpi.

### Reazeme, articulații și noduri blocate {#supports-and-hinges}

Reazemele și articulațiile funcționează ca în analiza statică. Forțele, deplasările impuse și variațiile de temperatură nu contează: analiza modală studiază vibrațiile libere.

Un nod blocat **atât** pe x, cât și pe z nu se poate mișca, așa că o masă nodală acolo nu ar oscila niciodată. Instrumentul de încărcare nu o oferă.

### Mecanisme {#mechanisms}

O structură care se poate mișca fără să se încovoaie, de exemplu o grindă pe două reazeme simple, nu are rigiditate care s-o readucă înapoi. EduBeam o semnalează exact ca în analiza statică și nu arată niciun mod până nu adaugi reazemul care lipsește sau nu elimini articulația care îi permite mișcarea.

## Raport și export {#report-and-export}

În analiza modală, [raportul](/ro/essentials/results#results-in-a-report) arată modelul cu masele lui, apoi fiecare mod, până la șase, cu *f* și *T* în titlu. [Exportul imaginii](/ro/essentials/import-export) desenează masele și modul afișat pe ecran.

## Ce nu este disponibil {#what-is-not-available}

::div{.limits}
- **Doar vibrații libere, neamortizate.** Fără amortizare, fără răspuns la o încărcare variabilă în timp, fără spectru de răspuns.
- **Fără masă din material.** Adaugă masa proprie a unei bare ca masă pe element, $\rho A$.
- **Fără inerție la rotire** a unei mase concentrate.
- **Fără efectul forței axiale** asupra frecvențelor: un stâlp comprimat oscilează ca și cum n-ar fi încărcat.
::
