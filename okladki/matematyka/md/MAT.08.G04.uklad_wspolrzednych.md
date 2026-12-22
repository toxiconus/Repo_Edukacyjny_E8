---
kod: MAT-G04
tytul: Układ współrzędnych: odcinki, środek i pola
lead: Dwa kroki, w poziomie i w pionie, wystarczą, by policzyć długość, środek i pole. Wzorów prawie nie trzeba pamiętać.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: punkty w układzie współrzędnych, środek odcinka, drugi koniec, długość odcinka, pola na kratce, punkty na prostej; konkurs: równoległobok, współliniowość, trójkąt prostokątny
powiazania: twierdzenie Pitagorasa (MAT-G01), pola (MAT-G02), kąty (MAT-G03)
poziom: E8 + konkurs
wymaga: liczby ujemne, twierdzenie Pitagorasa
opis: Odczytywanie punktów, długość odcinka z Pitagorasa, środek i drugi koniec, symetrie, pola metodą prostokąta, zadania
zrodla: ZPE (mapa ZPE), zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja G04
---

::: minimum | Muszę umieć — 7 punktów
1. Punkt zapisuję (x, y): **najpierw w poziomie, potem w pionie**.
2. Punkt (0, 0) to początek układu.
3. Długość odcinka poziomego lub pionowego: różnica współrzędnych.
4. Długość odcinka ukośnego: **twierdzenie Pitagorasa**.
5. Środek odcinka: **średnia** współrzędnych końców.
6. Drugi koniec: ze środka idę **taki sam krok** jeszcze raz.
7. Pole ukośnej figury: prostokąt dookoła bez narożnych trójkątów.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **oś x** | pozioma oś liczbowa | w prawo plus, w lewo minus |
| **oś y** | pionowa oś liczbowa | w górę plus, w dół minus |
| **współrzędne** | para liczb opisująca położenie | A = (−3, 2) |
| **ćwiartka** | jedna z czterech części układu | I, II, III, IV |
| **\|AB\|** | długość odcinka AB | \|AB\| = 5 |
| **punkt kratowy** | ma obie współrzędne całkowite | (4, −1) |

## Przypomnienie {#przypomnienie}

1) Oblicz 5 − (−3). 2) Przyprostokątne mają 6 i 8. Ile ma przeciwprostokątna? 3) Jaka jest średnia liczb −4 i 2?

::: odp | Sprawdź
1) 8. 2) 10. 3) −1.
:::

## 1 | Wykład — adres punktu {#wyklad}

W kinie bilet podaje rząd i miejsce. Układ współrzędnych działa tak samo, tylko liczy się od środka i w obie strony. Dwie osie przecinają się w punkcie (0, 0). Pierwsza liczba mówi, ile kroków w prawo albo w lewo, druga ile w górę albo w dół.

Punkt (−3, 2): trzy kroki w lewo, dwa w górę. Punkt (2, −3) leży zupełnie gdzie indziej. **Kolejność ma znaczenie.**

Osie dzielą płaszczyznę na cztery **ćwiartki**, numerowane przeciwnie do ruchu wskazówek zegara.

| Ćwiartka | x | y |
|---|---|---|
| I, prawa górna | + | + |
| II, lewa górna | − | + |
| III, lewa dolna | − | − |
| IV, prawa dolna | + | − |

::: karta understand | W skrócie — zanim wejdziesz na schody
Najpierw idziesz korytarzem (x), potem schodami (y). Punkt na osi x ma y = 0, bo nie wszedł na schody.
:::

## 2 | Wykład — długość odcinka {#dlugosc}

**Narysuj sam.** Zaznacz A = (−3, −1) i B = (5, 5). Dojdź z A do B, idąc tylko wzdłuż kratek: najpierw poziomo, potem pionowo. Co powstało?

Powstał trójkąt prostokątny. W poziomie jest 5 − (−3) = 8, w pionie 5 − (−1) = 6. Odcinek AB to przeciwprostokątna: 8² + 6² = 100, więc |AB| = **10**.

@klocek wsp-odcinek {} | Przesuwaj końce i patrz na trójkąt
@opis Układ współrzędnych z kratką. Cztery suwaki ustawiają punkty A i B. Czarny odcinek AB, niebieski przerywany odcinek poziomy i pomarańczowy pionowy tworzą trójkąt prostokątny z podpisanymi długościami. Fioletowy punkt S to środek. Dla A = (−3, −1) i B = (5, 5): w poziomie 8, w pionie 6, długość 10, środek (1, 2). Gdy odcinek jest poziomy lub pionowy, trójkąt znika. Wniosek: długość to zawsze Pitagoras z kroku w poziomie i kroku w pionie.

::: karta warning | Pułapka: krok przez zero
Od −3 do 5 jest **8** kroków, a nie 2. Odejmowanie liczby ujemnej to dodawanie: 5 − (−3) = 8. W razie wątpliwości policz kratki.
:::

### Przykład 1 — wynik z pierwiastkiem

A = (1, 2), B = (4, 4). W poziomie 3, w pionie 2. |AB|² = 9 + 4 = 13, więc |AB| = **√13**, trochę więcej niż 3,6.

## 3 | Środek odcinka i drugi koniec {#srodek}

Środek leży w połowie drogi w poziomie i w połowie w pionie. Połowa drogi między dwiema liczbami to ich **średnia**.

A = (−4, 3), B = (2, −5). Środek: x = (−4 + 2) : 2 = −1, y = (3 + (−5)) : 2 = −1. S = **(−1, −1)**.

### Przykład 2 — brakuje końca

S = (2, 1) jest środkiem odcinka AB, a A = (−1, 4). Znajdź B.

Z A do S: 3 w prawo i 3 w dół. Powtarzam ten sam krok z S: B = (2 + 3, 1 − 3) = **(5, −2)**. Sprawdzenie: średnia −1 i 5 to 2, średnia 4 i −2 to 1.

::: karta understand | W skrócie — krok zamiast wzoru
Zapisz drogę z punktu do punktu jako krok, np. „3 w prawo, 3 w dół”. Krokiem znajdziesz drugi koniec, czwarty wierzchołek równoległoboku i kolejny punkt na prostej.
:::

## 4 | Punkty na jednej prostej {#prosta}

Prosta przechodzi przez A = (0, 1) i B = (2, 4). Krok: 2 w prawo, 3 w górę. Powtarzam: (4, 7), (6, 10). Cofam: (−2, −2). Wszystkie te punkty leżą na tej samej prostej.

Czy leży na niej (10, 16)? Od A jest 10 w prawo, czyli 5 kroków. W górę powinno być 5 · 3 = 15, a 1 + 15 = 16. **Tak.**

## 5 | Odbicia {#odbicia}

| Odbicie punktu (3, −2) | Wynik | Co się zmienia |
|---|---|---|
| względem osi x | (3, 2) | znak y |
| względem osi y | (−3, −2) | znak x |
| względem punktu (0, 0) | (−3, 2) | oba znaki |

::: karta warning | Pułapka: zmienia się ta druga
Oś x działa jak tafla wody: punkt zostaje w tym samym miejscu w poziomie, a zamienia się góra z dołem. Dlatego przy osi x zmienia się **y**.
:::

## 6 | Wykład — pole na kratce {#pole}

Gdy bok figury leży na kratce, licz normalnie: podstawa i wysokość. Kłopot zaczyna się, gdy wszystkie boki są ukośne.

**Sposób prostokąta.** Trójkąt ma wierzchołki (0, 0), (6, 2) i (2, 5).

1. Obrysuj go najmniejszym prostokątem: 6 na 5, pole 30.
2. W narożnikach zostały trzy trójkąty prostokątne: 6 · 2 : 2 = 6, 4 · 3 : 2 = 6 oraz 2 · 5 : 2 = 5.
3. Odejmij: 30 − 6 − 6 − 5 = **13**.

To znana zasada „całość bez reszty” z zadania 20 próbnego egzaminu. W zadaniu 10 działał drugi sposób: czworokąt podzielony poziomą przekątną na dwa trójkąty.

::: karta basic | Który sposób wybrać
Jeśli choć jeden bok albo przekątna leży na linii kratki, dziel na trójkąty. Jeśli nic nie leży na kratce, obrysuj prostokątem.
:::

## 7 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| (2, −3) to 2 w dół | 2 w prawo, 3 w dół | Pierwsza liczba jest pozioma. |
| Od −3 do 5 są 2 kroki | 8 kroków | Przechodzę przez zero. |
| \|AB\| = 8 + 6 = 14 | 10 | Idę na ukos: Pitagoras, nie suma. |
| Środek: (5 − (−3)) : 2 = 4 | (−3 + 5) : 2 = 1 | Do środka dodaję, do długości odejmuję. |
| Odbicie względem osi x zmienia x | zmienia y | Oś zostaje na miejscu. |
| √13 = 6,5 | około 3,6 | Pierwiastek to nie połowa. |
:::

::: mity | Mity
Długość odcinka może być ujemna, gdy idę w lewo. || Krok może być ujemny, długość nigdy. Kwadrat usuwa minus.
Do pola trójkąta zawsze trzeba znać wysokość. || Na kratce wystarczy prostokąt dookoła i odejmowanie.
:::

## 8 | Mapa pojęć {#mapa}

::: drzewo
- Dwa punkty
  - krok w poziomie i w pionie
    - długość: Pitagoras
    - połowa kroku: środek
    - powtórzony krok: drugi koniec, punkty prostej
- Odbicia
  - oś x: zmiana y
  - oś y: zmiana x
- Pole
  - bok na kratce: podstawa razy wysokość
  - boki ukośne: prostokąt bez narożników
:::

## 9 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Punkt S jest środkiem odcinka o końcach (−6, 1) i (2, 7). Współrzędne S to

- A. (−2, 4)
- B. (−4, 4)
- C. (4, 3)
- D. (−2, 3)
:::
::: odp | Rozwiązanie
**A.** (−6 + 2) : 2 = −2, (1 + 7) : 2 = 4.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. Odległość punktów (1, 2) i (4, 6) wynosi 5.
2. Punkt (−3, 5) leży w trzeciej ćwiartce.
:::
::: odp | Rozwiązanie
1. **Prawda**, 3² + 4² = 25.
2. **Fałsz**, to druga ćwiartka.
:::

::: karta exam | Zadanie 3 (0–2)
Punkt S = (3, −1) jest środkiem odcinka KL. K = (−2, 4). Oblicz współrzędne L.
:::
::: odp | Rozwiązanie i punktacja
Z K do S: 5 w prawo i 5 w dół. L = (3 + 5, −1 − 5) = **(8, −6)**.
**1 pkt** za krok lub równanie, **1 pkt** za obie współrzędne.
:::

::: karta exam | Zadanie 4 (0–3)
Trzy wierzchołki prostokąta to A = (−3, −2), B = (5, −2), C = (5, 4). Podaj D, obwód i długość przekątnej.
:::
::: odp | Rozwiązanie i punktacja
**D = (−3, 4)**. Boki: 8 i 6, obwód **28**. Przekątna: √(64 + 36) = **10**.
Po **1 pkt** za każdą odpowiedź.
:::

::: karta exam | Zadanie 5 (0–3)
Trójkąt ma wierzchołki A = (−2, −1), B = (4, −1), C = (1, 3). Oblicz jego pole i obwód.
:::
::: odp | Rozwiązanie i punktacja
AB = 6, wysokość 4, pole **12**. AC: 3² + 4² = 25, więc 5; BC tak samo 5. Obwód **16**.
**1 pkt** za pole, **1 pkt** za ramiona, **1 pkt** za obwód.
:::

## 10 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Punkty A = (−2, 1), B = (3, 2), C = (5, 6) są kolejnymi wierzchołkami równoległoboku ABCD. Znajdź D.

**Rozwiązanie.** Krok z B do A: 5 w lewo, 1 w dół. Ten sam krok z C prowadzi do D = **(0, 5)**. Sprawdzenie: środki przekątnych. AC: (1,5; 3,5), BD: (1,5; 3,5).

**Punktacja:** 2 pkt za krok, 1 pkt za punkt. **Pułapka:** krok z A do B daje inny równoległobok, z wierzchołkami w złej kolejności.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
Uzasadnij, że trójkąt o wierzchołkach A = (1, 1), B = (5, 3), C = (3, 7) jest prostokątny i równoramienny. Oblicz jego pole.

**Rozwiązanie.** AB² = 16 + 4 = 20, BC² = 4 + 16 = 20, AC² = 4 + 36 = 40. AB = BC, a 20 + 20 = 40, więc kąt przy B jest prosty (twierdzenie odwrotne do twierdzenia Pitagorasa). Pole: √20 · √20 : 2 = **10**.

**Punktacja:** 2 pkt za kwadraty boków, 1 pkt za uzasadnienie, 1 pkt za pole. **Pułapka:** nie zaokrąglaj √20, zostań przy kwadratach.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Ile punktów kratowych leży na odcinku o końcach (−3, −5) i (9, 13), licząc końce?

**Rozwiązanie.** Krok: 12 w prawo, 18 w górę. NWD(12, 18) = 6, więc odcinek składa się z 6 jednakowych kroków (2, 3). Punktów jest o jeden więcej: **7**.

**Punktacja:** 1 pkt za krok, 1 pkt za NWD, 1 pkt za wynik. **Pułapka:** odstępów jest 6, ale punktów 7.
:::

## 11 | Test {#test}

::: test
? Punkt (4, −2) leży w ćwiartce
+ IV
- I
- II
- III
! W prawo i w dół.
? Odległość punktów (−2, 3) i (4, 3) to
+ 6
- 2
- 7
- 12
! Odcinek poziomy: 4 − (−2) = 6.
? Długość odcinka od (0, 0) do (5, 12) to
+ 13
- 17
- 7
- 60
! 25 + 144 = 169 = 13².
? Obrazem punktu (−1, 6) w odbiciu względem osi y jest
+ (1, 6)
- (−1, −6)
- (1, −6)
- (6, −1)
! Zmienia się tylko znak x.
? Środek odcinka to (0, 0), a jeden koniec (7, −3). Drugi koniec to
+ (−7, 3)
- (7, 3)
- (3,5; −1,5)
- (−3, 7)
! Ten sam krok w przeciwną stronę.
:::

## 12 | Słownik {#slownik}

::: slownik
Układ współrzędnych :: dwie prostopadłe osie liczbowe o wspólnym zerze
Współrzędne punktu :: para liczb (x, y) opisująca położenie punktu
Początek układu :: punkt (0, 0), w którym przecinają się osie
Ćwiartka :: jedna z czterech części płaszczyzny rozdzielonych osiami
Środek odcinka :: punkt odcinka jednakowo odległy od obu końców
Punkt kratowy :: punkt o obu współrzędnych całkowitych
Punkty współliniowe :: punkty leżące na jednej prostej
:::

## 13 | Fiszki {#fiszki}

::: fiszki
Pierwsza współrzędna | w poziomie, x | basic:podstawa
Druga współrzędna | w pionie, y | basic:podstawa
Długość odcinka ukośnego | Pitagoras z kroku w poziomie i w pionie | exam:egzamin
Środek odcinka | średnia x i średnia y | exam:egzamin
Drugi koniec odcinka | powtórz krok z końca do środka | exam:egzamin
Odbicie względem osi x | zmienia się znak y | basic:podstawa
Odbicie względem osi y | zmienia się znak x | basic:podstawa
Punkt na osi y ma | x = 0 | basic:podstawa
Pole ukośnej figury na kratce | prostokąt bez narożnych trójkątów | exam:egzamin
Czwarty wierzchołek równoległoboku | ten sam krok z sąsiedniego wierzchołka | extra:konkurs
Punkty kratowe na odcinku | NWD kroków i jeszcze 1 | extra:konkurs
:::

## 14 | Mosty i ciekawostki {#ciekawostki}

**Fizyka:** wykres drogi od czasu to układ współrzędnych. **Geografia:** długość i szerokość geograficzna to współrzędne na kuli. **Informatyka:** na ekranie oś y zwykle rośnie w dół.

::: karta extra | Kartezjusz i mucha
Układ nazywamy kartezjańskim od René Descartes’a, który opublikował swoją geometrię w 1637 roku. Legenda mówi, że wpadł na pomysł, obserwując muchę na suficie. To raczej ładna opowieść niż fakt.
:::

::: karta extra | Odległość taksówkarza
W mieście o prostopadłych ulicach taksówka nie pojedzie na ukos. Z (0, 0) do (3, 4) przejedzie 7, a ptak przeleci 5. Matematycy naprawdę badają taką „geometrię taksówkową”.
:::

::: karta extra | Szachownica
Zapis pola e4 to też współrzędne: litera mówi o kolumnie, cyfra o rzędzie. Partię sprzed stu lat można dzięki temu odtworzyć ruch po ruchu.
:::

## 15 | Źródła {#zrodla}

- ZPE: „Układ współrzędnych”, https://zpe.gov.pl/b/PunqqeZAP; „Długość odcinka, środek odcinka”, https://zpe.gov.pl/a/dlugosc-odcinka-srodek-odcinka/DKW85YFr9 (wyniki wyszukiwania).
- Typ zadań 10 i 20 z próbnego egzaminu CKE, grudzień 2026 (lekcja MAT-E01).
- Ciekawostki z wiedzy ogólnej, do potwierdzenia w W1.

## LOG ZMIAN — 2026-12-22

Nowa lekcja, brakujący dział geometrii analitycznej w zakresie szkoły podstawowej. Klocek `wsp-odcinek` (plik `mat_plaszczyzna.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
