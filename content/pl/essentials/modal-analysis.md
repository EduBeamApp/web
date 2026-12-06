---
description: "Częstotliwości i postacie drgań własnych w EduBeamie: przełącz się na analizę modalną, umieść masy w węzłach i wzdłuż elementów i odczytaj postacie, ich częstotliwości i okresy."
source: site
---

# Analiza modalna

Konstrukcja, którą popchniesz i puścisz, drga na swój własny sposób: z określonymi **częstotliwościami drgań własnych**, a każdej z nich odpowiada **postać drgań własnych**. Analiza modalna je wyznacza. Używa tego samego modelu co analiza statyczna, czyli jego węzłów, elementów, podpór i przegubów, ale zamiast obciążeń potrzebuje **mas**: drga to, co ma masę.

::model-figure{caption="Masa 500 kg na wsporniku o długości 3 m: pierwsza postać, f = 9,939 Hz"}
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

## Przełączenie na analizę modalną {#switch}

Przełącznik w prawym górnym rogu widoku, obok przycisków dopasowania, wyśrodkowania i ⚙, przełącza między **Statyka liniowa** i **Modalna**. W modelu nic się nie zmienia: siły zostają w analizie statycznej, a masy w modalnej, i każda analiza pokazuje tylko swoje. Przełączaj się tam i z powrotem, ile chcesz.

[Link do modelu](/pl/essentials/import-export) utworzony w analizie modalnej otwiera się w analizie modalnej. Kończy się na `&analysis=modal`; link bez tego parametru, w tym każdy link utworzony, zanim analiza modalna powstała, otwiera się w statyce liniowej.

## Masy {#masses}

| Masa | Jednostka | Działa na |
| --- | --- | --- |
| **Masa węzłowa** | kg | węzeł: masa skupiona, np. maszyna albo masa stropu zebrana w węźle |
| **Masa elementu** | kg/m | cały element: masa rozłożona równomiernie wzdłuż niego, np. masa własna pręta albo strop, który pręt niesie |

Masę można umieścić na trzy sposoby, wszystkie w analizie modalnej:

- **narzędziem obciążeń** na pasku narzędzi po lewej, które w analizie modalnej pokazuje odważnik: jego menu oferuje **Masa węzłowa** i **Masa elementu**. Wpisz wartość, a potem klikaj węzły lub elementy, na których ma się znaleźć;
- kliknij węzeł, kliknij go prawym przyciskiem albo stuknij → **Dodaj masę węzłową**, a w przypadku elementu → **Dodaj masę elementu**;
- przyciskiem **+** w wierszu węzła lub elementu w zakładkach *Węzły* i *Elementy*.

W analizie modalnej zakładka *Obciążenia* wyświetla masy. Węzeł lub element masy i jej wartość zmienisz bezpośrednio w tabeli, tak jak w przypadku obciążeń statycznych; kosz ją usuwa. Masy są rysowane na pomarańczowo, każda ze swoją wartością. Przełącznik **Masy** w opcjach wyświetlania je ukrywa.

### Czym jest masa {#what-a-mass-means}

Masa to bezwładność, a nie obciążenie. Nie ma kierunku: masa węzłowa stawia taki sam opór przyspieszeniu w x i w z, nie ma grawitacji do ustawienia ani niczego, co trzeba skierować w dół. Masa ujemna lub zerowa nie jest akceptowana.

Nic nie pochodzi z materiałów. Gęstość materiału nie jest używana, więc pręt nie ma masy własnej, dopóki mu jej nie nadasz. Dla stalowego IPE 200 to $\rho A = 7850 \cdot 28{,}48 \cdot 10^{-4} = 22{,}4$ kg/m jako masa elementu. Strop o ciężarze 40 kN niesiony przez ramę to $40\,000 / 9{,}81 = 4077$ kg masy, gdziekolwiek ją umieścisz.

Masa skupiona nie ma bezwładności obrotowej: porusza się razem ze swoim węzłem, ale nie stawia oporu jego obrotowi.

## Odczytywanie postaci {#modes}

Gdy tylko masa znajdzie się tam, gdzie konstrukcja może się poruszać, rysunek pokazuje pierwszą postać drgań, a **pasek postaci** pod nim mówi, która to postać i jak szybko drga:

![Dwukondygnacyjna rama w analizie modalnej: masy, pierwsza postać drgań i pasek postaci](/screenshots/pl/modal-frame.webp)

| Na pasku postaci | Oznacza |
| --- | --- |
| ‹ **Postać 1 z 8** › | pokazywaną postać, od najniższej; strzałki przechodzą między postaciami |
| *f* [Hz] | częstotliwość drgań własnych: liczba drgań na sekundę |
| *T* [s] | okres, czyli czas jednego drgnięcia: $T = 1/f$ |
| *ω* [rad/s] | częstość kołowa, $\omega = 2\pi f$, której używają równania |
| ▶ | wprawia postać drgań w ruch tam i z powrotem; na początku stoi w miejscu |

Postać drgań **nie ma własnej wielkości**: mówi, jak poszczególne części poruszają się względem siebie, a nie jak daleko. EduBeam rysuje każdą postać w tej samej wielkości i nie wypisuje na niej żadnych przemieszczeń. Przełącznik **Postać drgań własnych** w opcjach wyświetlania ją ukrywa. N, V, M i reakcje należą do analizy statycznej i w analizie modalnej nie są rysowane.

Zakładka *Wyniki* ma dwie tabele, tak jak w analizie statycznej:

- **Postacie** wymienia każdą postać z jej *f*, *T* i *ω*. Kliknij wiersz, aby pokazać tę postać na rysunku.
- **Wyniki węzłowe** podaje pokazywaną postać w każdym węźle: $D_x$, $D_z$ i $R_y$, przeskalowane tak, by największe przemieszczenie wynosiło 1. Obroty są skalowane tym samym współczynnikiem. Znaczenie mają tylko proporcje między liczbami.

![Zakładka Wyniki w analizie modalnej: tabela Postacie, jeden wiersz na postać](/screenshots/pl/modal-results.webp)

Na każdy kierunek, w którym może się poruszać masa, przypada jedna postać. Masa węzłowa w swobodnym węźle porusza się w x i z, więc daje dwie postacie; rama powyżej ma cztery masy, a więc osiem postaci. Dla budynku czy mostu interesujące są tylko te najniższe: tutaj dwie, przy 6 i 16 Hz, w których stropy kołyszą się na boki. Pozostałe, przy setkach Hz i więcej, rozciągają słupy i stropy wzdłuż ich osi.

### Sprawdzenie ręczne {#check-by-hand}

Wspornik na początku strony ma jedną masę na końcu. W poprzek belki to masa na sprężynie o sztywności $k = 3EI/L^3$, czyli sile, która ugina koniec wspornika o jeden metr. Dla stali z przykładów $EI = 17\,548$ kNm², $L = 3$ m i $m = 500$ kg:

$$
\omega^2 = \frac{k}{m} = \frac{3EI}{mL^3} = \frac{3 \cdot 17\,548\,000}{500 \cdot 3^3} = 3899\ \text{s}^{-2},
$$

więc $\omega = 62{,}45$ rad/s, $f = \omega/2\pi = 9{,}939$ Hz i $T = 0{,}1006$ s: to liczby postaci 1 na pasku postaci. Postać 2, przy 1883 Hz, to ta sama masa poruszająca się wzdłuż belki, przeciw jej sztywności osiowej $EA/L$. Na stronie [Przykłady](/pl/examples/#exercise-mass-on-a-cantilever) znajdziesz ten model i dwa kolejne do sprawdzenia ręcznie.

## Wskazówki {#tips}

### Podział prętów dla wyższych postaci {#divide-members}

Masa skupiona na pręcie, który sam nie ma masy, jest dokładna: pręt jest tylko sprężyną. Masa **wzdłuż** elementu dokładna nie jest. Każdy element dostaje konsystentną macierz mas, która jest bardzo dobra dla najniższej postaci, ale coraz mniej dokładna dla wyższych, których fale są krótsze od elementu. Aby je opisać, podziel pręt na kilka elementów. Belka swobodnie podparta o rozpiętości 6 m i masie 50 kg/m, ze stali z przykładów:

| Elementy | Postać 1 | Postać 2 | Postać 3 |
| --- | --- | --- | --- |
| 1 | 28,69 Hz | 131,5 Hz | |
| 2 | 25,95 Hz | 114,8 Hz | 288,5 Hz |
| 3 | 25,87 Hz | 104,6 Hz | 258,2 Hz |
| 6 | 25,85 Hz | 103,5 Hz | 233,6 Hz |
| dokładnie, $\frac{1}{2\pi}\left(\frac{n\pi}{L}\right)^2\sqrt{\frac{EI}{\mu}}$ | 25,85 Hz | 103,4 Hz | 232,6 Hz |

Praktyczna reguła: dwa lub trzy elementy na każdą półfalę najwyższej postaci, której potrzebujesz. Aby podzielić element, kliknij go → **Podziel na pół**: obie połowy zachowują jego masę elementu.

### Części bez masy podążają za masami {#massless-parts}

Węzeł lub element bez masy nie jest problemem: nie ma własnej bezwładności, więc w każdej chwili przyjmuje położenie, które wymuszają na nim masy. EduBeam kondensuje go z zagadnienia. Masy potrzebujesz tylko tam, gdzie konstrukcja je ma; rama, której stropy niosą całą masę, nie potrzebuje masy na słupach.

### Podpory, przeguby i unieruchomione węzły {#supports-and-hinges}

Podpory i przeguby działają tak jak w analizie statycznej. Siły, zadane przemieszczenia i obciążenia termiczne nie odgrywają żadnej roli: analiza modalna to drgania swobodne.

Węzeł zablokowany **jednocześnie** w x i z nie może się poruszać, więc masa węzłowa w nim nigdy by nie drgała. Narzędzie obciążeń jej tam nie oferuje.

### Mechanizmy {#mechanisms}

Konstrukcja, która może się poruszać bez zginania, np. belka na dwóch podporach przesuwnych, nie ma sztywności, która by ją przywróciła do położenia. EduBeam zgłasza to dokładnie tak jak w analizie statycznej i nie pokazuje żadnych postaci, dopóki nie dodasz brakującej podpory albo nie usuniesz przegubu, który pozwala na ruch.

## Sprawozdanie i eksport {#report-and-export}

W analizie modalnej [sprawozdanie](/pl/essentials/results#results-in-a-report) pokazuje model z masami, a potem każdą postać, najwyżej sześć, z jej *f* i *T* w tytule. [Eksport obrazu](/pl/essentials/import-export) rysuje masy i postać widoczną na ekranie.

## Czego nie ma {#what-is-not-available}

::div{.limits}
- **Tylko drgania swobodne, nietłumione.** Bez tłumienia, bez odpowiedzi na obciążenie zmienne w czasie i bez spektrum odpowiedzi.
- **Bez masy z materiału.** Masę własną pręta dodaj jako masę elementu, $\rho A$.
- **Bez bezwładności obrotowej** masy skupionej.
- **Bez wpływu siły osiowej** na częstotliwości: ściskany słup drga tak, jakby był nieobciążony.
::
