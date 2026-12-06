---
description: "Frequenze proprie e forme modali in EduBeam: passa all’analisi modale, applica masse concentrate e masse distribuite lungo gli elementi, e leggi i modi, le loro frequenze e i loro periodi."
source: site
---

# Analisi modale

Una struttura spostata e poi lasciata libera oscilla a modo suo: a determinate **frequenze proprie**, ciascuna con la propria **forma modale**. L’analisi modale le trova. Usa lo stesso modello dell’analisi statica, con i suoi nodi, elementi, vincoli e cerniere, ma al posto dei carichi richiede **masse**: oscilla ciò che ha massa.

::model-figure{caption="Una massa di 500 kg su una mensola di 3 m: il suo primo modo, f = 9,939 Hz"}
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

## Passare a Modale {#switch}

Il selettore in alto a destra nella vista, accanto ai pulsanti per adattare, centrare e ⚙, passa da **Statica lineare** a **Modale** e viceversa. Nel modello non cambia nulla: le forze restano nell’analisi statica e le masse in quella modale, e ogni analisi mostra solo le proprie. Puoi passare dall’una all’altra tutte le volte che vuoi.

Un [link condiviso](/it/essentials/import-export) creato in Modale si apre in Modale. Termina con `&analysis=modal`; un link senza questo parametro, compresi tutti i link creati prima che esistesse l’analisi modale, si apre in Statica lineare.

## Masse {#masses}

| Massa | Unità | Agisce su |
| --- | --- | --- |
| **Massa nodale** | kg | un nodo: una massa concentrata, come una macchina o la massa di un solaio raccolta in un nodo |
| **Massa dell’elemento** | kg/m | un intero elemento: una massa distribuita uniformemente lungo di esso, come la massa propria dell’asta o un solaio che porta |

Ci sono tre modi per applicarne una, tutti in Modale:

- lo **strumento dei carichi** nella barra degli strumenti a sinistra, che in Modale mostra un peso: il suo menu offre **Massa nodale** e **Massa dell’elemento**. Digita il valore, poi fai clic sui nodi o sugli elementi a cui applicarla;
- fai clic o clic destro su un nodo, oppure toccalo, → **Aggiungi massa nodale**, oppure su un elemento → **Aggiungi massa dell’elemento**;
- il **+** nella riga di un nodo o di un elemento nelle schede *Nodi* ed *Elementi*.

In Modale la scheda *Carichi* elenca le masse. Il nodo o l’elemento di una massa e il suo valore si modificano direttamente nella tabella, come per i carichi statici; il cestino la elimina. Le masse sono disegnate in arancione, ciascuna con il suo valore. L’interruttore **Masse** nelle opzioni di visualizzazione le nasconde.

### Che cos’è una massa {#what-a-mass-means}

Una massa è inerzia, non un carico. Non ha una direzione: una massa nodale si oppone all’accelerazione in x come in z, e non c’è nessuna gravità da impostare né nulla da orientare verso il basso. Una massa negativa o nulla non viene accettata.

Nulla deriva dai materiali. La densità di un materiale non viene usata, quindi un’asta non ha massa propria finché non gliene assegni una. Per un IPE 200 in acciaio è $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m come massa dell’elemento. Un solaio di 40 kN portato da un telaio corrisponde a $40\,000 / 9{,}81 = 4077$ kg di massa, ovunque tu la metta.

Una massa concentrata non ha inerzia rotazionale: si muove con il suo nodo, ma non si oppone alla rotazione del nodo.

## Leggere i modi {#modes}

Appena c’è una massa in un punto in cui la struttura può muoversi, il disegno mostra la prima forma modale, e la **barra dei modi** sotto di esso indica di quale modo si tratta e quanto velocemente oscilla:

![Il telaio a due piani in Modale: le masse, la prima forma modale e la barra dei modi](/screenshots/it/modal-frame.webp)

| Nella barra dei modi | Significato |
| --- | --- |
| ‹ **Modo 1 di 8** › | il modo mostrato, dal più basso; le frecce scorrono i modi |
| *f* [Hz] | frequenza propria: oscillazioni al secondo |
| *T* [s] | periodo, la durata di un’oscillazione: $T = 1/f$ |
| *ω* [rad/s] | pulsazione, $\omega = 2\pi f$, quella usata nelle equazioni |
| ▶ | fa oscillare la forma modale avanti e indietro; all’inizio è ferma |

Una forma modale **non ha un’ampiezza propria**: dice come si muovono le parti l’una rispetto all’altra, non di quanto. EduBeam disegna ogni modo con la stessa ampiezza e non vi scrive alcuno spostamento. L’interruttore **Forma modale** nelle opzioni di visualizzazione la nasconde. N, V, M e le reazioni appartengono all’analisi statica e in Modale non vengono disegnati.

La scheda *Risultati* ha due tabelle, come nell’analisi statica:

- **Modi** elenca tutti i modi con i loro *f*, *T* e *ω*. Fai clic su una riga per mostrare quel modo nel disegno.
- **Risultati nodali** riporta il modo mostrato in ogni nodo: $D_x$, $D_z$ e $R_y$, scalati in modo che lo spostamento massimo sia 1. Le rotazioni sono scalate dello stesso fattore. Hanno significato solo i rapporti tra i numeri.

![La scheda Risultati in Modale: la tabella Modi, una riga per modo](/screenshots/it/modal-results.webp)

C’è un modo per ogni direzione in cui una massa può muoversi. Una massa nodale su un nodo libero si muove in x e in z, quindi dà due modi; il telaio qui sopra ha quattro masse e quindi otto modi. Per un edificio o un ponte interessano solo i più bassi: qui i due a 6 e 16 Hz, in cui i solai oscillano lateralmente. Gli altri, a centinaia di Hz e oltre, allungano e accorciano pilastri e solai lungo il loro asse.

### Verifica a mano {#check-by-hand}

La mensola in cima alla pagina ha una sola massa all’estremità. Trasversalmente alla trave è una massa su una molla di rigidezza $k = 3EI/L^3$, la forza che abbassa l’estremità di un metro. Con $EI = 17\,548$ kNm² dell’acciaio degli esempi, $L = 3$ m e $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

quindi $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz e $T = 0{,}1006$ s: i valori del modo 1 nella barra dei modi. Il modo 2, a 1883 Hz, è la stessa massa che si muove lungo la trave, contro la sua rigidezza assiale $EA/L$. Gli [Esempi](/it/examples/#exercise-mass-on-a-cantilever) contengono questo modello e altri due da verificare a mano.

## Consigli {#tips}

### Dividere le aste per i modi superiori {#divide-members}

Una massa concentrata su un’asta senza massa propria è esatta: l’asta è solo una molla. Una massa **lungo** un elemento non lo è. Ogni elemento riceve una matrice delle masse consistente, che è molto buona per il modo più basso ma diventa meno precisa per quelli superiori, le cui onde sono più corte dell’elemento. Per descriverli, dividi l’asta in più elementi. Una trave semplicemente appoggiata di 6 m da 50 kg/m, nell’acciaio degli esempi:

| Elementi | Modo 1 | Modo 2 | Modo 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| esatto, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Una regola pratica: due o tre elementi per ogni semionda del modo più alto che ti interessa. Per dividere un elemento, fai clic su di esso → **Dividi a metà**: entrambe le metà conservano la sua massa dell’elemento.

### Le parti senza massa seguono le masse {#massless-parts}

Un nodo o un elemento senza massa va bene: non ha inerzia propria, quindi in ogni istante assume la posizione che le masse gli impongono. EduBeam lo elimina dal problema per condensazione statica. Le masse servono solo dove la struttura le ha; un telaio i cui solai portano tutta la massa non ha bisogno di masse sui pilastri.

### Vincoli, cerniere e nodi bloccati {#supports-and-hinges}

Vincoli e cerniere funzionano come nell’analisi statica. Forze, spostamenti imposti e carichi termici non hanno alcun ruolo: un’analisi modale studia le vibrazioni libere.

Un nodo bloccato **sia** in x sia in z non può muoversi, quindi una massa nodale lì non oscillerebbe mai. Lo strumento dei carichi non lo propone.

### Meccanismi {#mechanisms}

Una struttura libera di muoversi senza inflettersi, per esempio una trave su due carrelli, non ha alcuna rigidezza che la riporti indietro. EduBeam la segnala esattamente come nell’analisi statica e non mostra alcun modo finché non aggiungi il vincolo mancante o rimuovi la cerniera che le permette di muoversi.

## Relazione ed esportazione {#report-and-export}

In Modale, la [relazione](/it/essentials/results#results-in-a-report) mostra il modello con le sue masse, poi ogni modo, fino a sei, con *f* e *T* nel titolo. L’[esportazione dell’immagine](/it/essentials/import-export) disegna le masse e il modo mostrati sullo schermo.

## Cosa non è disponibile {#what-is-not-available}

::div{.limits}
- **Solo vibrazioni libere non smorzate.** Niente smorzamento, nessuna risposta a un carico variabile nel tempo, nessuno spettro di risposta.
- **Nessuna massa dal materiale.** Aggiungi la massa propria di un’asta come massa dell’elemento, $\rho A$.
- **Nessuna inerzia rotazionale** di una massa concentrata.
- **Nessun effetto dello sforzo normale** sulle frequenze: un pilastro compresso oscilla come se fosse scarico.
::
