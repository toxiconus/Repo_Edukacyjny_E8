---
kod: MAT-A01
tytul: Mnożenie nawiasów i wzory skróconego mnożenia
lead: Po tej lekcji narysujesz każdy z tych wzorów na kartce w kratkę. Gdy zapomnisz wzoru, odtworzysz go z rysunku.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: mnożenie dwumianu przez dwumian i redukcja wyrazów podobnych (podstawa kl. VII–VIII); kwadrat sumy, kwadrat różnicy i różnica kwadratów (konkurs LKO, etap II)
powiazania: pole prostokąta, równania, twierdzenie Pitagorasa, stężenia
poziom: E8 + konkurs
wymaga: pole prostokąta, działania na liczbach ujemnych, wyrażenia algebraiczne
opis: Iloczyn jako pole prostokąta, kwadrat sumy i różnicy, różnica kwadratów, dopełnianie do kwadratu, rachunek pamięciowy, zadania E8 i konkursowe
zrodla: ZPE, Euklides (opis w opracowaniach), al-Chwarizmi, zakres LKO 2026/27
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja A01
---

::: minimum | Muszę umieć — 7 punktów
1. Iloczyn dwóch liczb to **pole prostokąta** o takich bokach.
2. **(a + b)(c + d) = ac + ad + bc + bd**: każdy składnik razy każdy.
3. Po wymnożeniu **dodaję wyrazy podobne**, np. 2x + 3x = 5x.
4. Pilnuję znaków: minus razy minus daje plus.
5. **(a + b)² to nie a² + b².** Brakuje 2ab, czyli dwóch prostokątów.
6. Konkurs: (a + b)² = a² + 2ab + b² oraz (a − b)² = a² − 2ab + b².
7. Konkurs: a² − b² = (a + b)(a − b).
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo lub znak | Co znaczy | Przykład |
|---|---|---|
| **składnik, wyraz** | jedna część sumy, razem ze swoim znakiem | w x − 3 są to x oraz −3 |
| **suma algebraiczna** | wyrazy połączone znakami + i − | x² + 5x + 6 |
| **dwumian** | suma o dwóch wyrazach | x + 3 |
| **wyrazy podobne** | różnią się tylko liczbą z przodu | 2x i 3x |
| **redukcja** | dodanie wyrazów podobnych | 2x + 3x = 5x |
| a² | a · a, czyli pole kwadratu o boku a | 5² = 25 |
| ab | a · b, pole prostokąta o bokach a i b | 5 · 2 = 10 |

## Przypomnienie {#przypomnienie}

Oblicz: 1) 3(x + 4), 2) −2(x − 5), 3) 4x + 7 − x + 2.

::: odp | Sprawdź
1) 3x + 12. 2) −2x + 10, bo −2 · (−5) = +10. 3) 3x + 9.
:::

## 1 | Wykład — mnożenie to pole {#wyklad}

Ile to 23 · 14? Możesz policzyć pisemnie, ale spróbuj inaczej: **narysuj prostokąt** o bokach 23 i 14. Jego pole to właśnie szukany wynik.

Trudno od razu podać pole takiego prostokąta. Łatwo za to go pociąć. Bok 23 dzielisz na 20 i 3, bok 14 na 10 i 4. Dwie linie dają cztery małe prostokąty, a każdy z nich liczysz w pamięci: 200, 80, 30 i 12. Razem 322.

Nic nie zgubiłeś i nic nie policzyłeś dwa razy, bo cztery kawałki dokładnie pokrywają cały prostokąt. Tak samo jest z literami. Nie musisz wiedzieć, ile wynosi x, żeby narysować bok x + 3 i podzielić go w miejscu plusa.

::: karta basic | Narysuj sam: 13 · 12
Na kartce w kratkę narysuj prostokąt 13 na 12 kratek. Podziel boki na 10 + 3 i 10 + 2. Zapisz pola czterech części i dodaj je.

::: odp | Odpowiedź
100 + 20 + 30 + 6 = **156**. Możesz to sprawdzić, licząc kratki.
:::
:::

@klocek naw-prostokat {p="liczby"} | Potnij prostokąt i zbierz cztery pola
@opis Prostokąt, którego boki to dwa nawiasy. Kolejne kroki: cały prostokąt, podział dwiema liniami, potem cztery pola odsłaniane po jednym: 20 · 10 = 200 (niebieskie), 20 · 4 = 80 i 3 · 10 = 30 (fioletowe), 3 · 4 = 12 (pomarańczowe), na końcu suma 322. Boki mnożone w danym kroku są czerwone. Drugi przykład (x + 3)(x + 2) daje pola x², 2x, 3x, 6 i wynik x² + 5x + 6, trzeci (a + b)(c + d) daje ac + ad + bc + bd. Wniosek: każdy składnik jednego nawiasu trzeba pomnożyć przez każdy składnik drugiego, bo inaczej brakuje kawałka prostokąta.

Zapis bez rysunku:

<div class="wzor-m">(a + b)(c + d) = ac + ad + bc + bd<small>każdy składnik pierwszego nawiasu razy każdy składnik drugiego</small></div>

::: karta understand | W skrócie — szybka kontrola
Dwa składniki razy dwa składniki to zawsze **cztery** iloczyny. Jeśli przed redukcją masz mniej, zgubiłeś pole. Wynik sprawdzisz, wstawiając dowolną liczbę, np. x = 1: (1 + 3)(1 + 2) = 12 oraz 1 + 5 + 6 = 12.
:::

## 2 | Gdy pojawia się minus {#minus}

Znak należy do wyrazu, który stoi za nim. W nawiasie x − 3 wyrazy to **x** i **−3**.

### Przykład 1

(x + 4)(x − 3)

1. x · x = x²
2. x · (−3) = −3x
3. 4 · x = 4x
4. 4 · (−3) = −12
5. Dodaję wyrazy podobne: x² − 3x + 4x − 12 = **x² + x − 12**.
6. Sprawdzam dla x = 5: (9)(2) = 18 oraz 25 + 5 − 12 = 18. Zgadza się.

### Przykład 2

(2x − 1)(x − 5) = 2x² − 10x − x + 5 = **2x² − 11x + 5**. Ostatni wyraz jest dodatni, bo (−1) · (−5) = 5.

## 3 | Wykład — kwadrat sumy, czyli zgubione prostokąty {#kwadrat-sumy}

Zapis (a + b)² oznacza (a + b)(a + b), a więc **pole kwadratu o boku a + b**. Wielu uczniów pisze a² + b². Zobacz na rysunku, co wtedy znika.

::: karta basic | Narysuj sam: kwadrat o boku a + b
1. Narysuj kwadrat o boku 7 kratek.
2. Na górnym i lewym boku odmierz 5 kratek (a) i 2 kratki (b).
3. Poprowadź dwie linie przez cały kwadrat.
4. Podpisz cztery części i policz ich pola.

::: odp | Co powinno wyjść
Duży kwadrat a² = 25, dwa jednakowe prostokąty ab = 10 i 10, mały kwadrat b² = 4. Razem 49 = 7².
:::
:::

@klocek naw-kwadrat {w="suma"} | Kwadrat o boku a + b krok po kroku. W ostatnim kroku zobaczysz typowy błąd
@opis Kwadrat o boku a + b, na starcie a = 5 i b = 2. Kolejne kroki: podział boków, niebieski kwadrat a² w lewym górnym rogu, dwa fioletowe prostokąty ab, pomarańczowy kwadrat b² w prawym dolnym rogu i wzór (a + b)² = a² + 2ab + b², sprawdzony liczbami 25 + 20 + 4 = 49. Ostatni krok pokazuje błąd: przy zapisie a² + b² dwa prostokąty są czerwone ze znakiem zapytania i brakuje 20, czyli 2ab. Suwaki zmieniają a od 4 do 8 i b od 1 do 3. Wniosek: w kwadracie sumy zawsze są dwa prostokąty ab, więc wzór musi mieć wyraz 2ab.

<div class="wzor-m">(<span class="ka">a</span> + <span class="kb">b</span>)² = <span class="ka">a²</span> + <span class="kc">2ab</span> + <span class="kb">b²</span><small>duży kwadrat + dwa prostokąty + mały kwadrat</small></div>

### Przykład 3

- (x + 5)² = x² + 2 · x · 5 + 5² = **x² + 10x + 25**
- (3x + 2)² = (3x)² + 2 · 3x · 2 + 2² = **9x² + 12x + 4**
- 52² = (50 + 2)² = 2500 + 200 + 4 = **2704**

::: karta warning | Pułapka: (3x)² to 9x²
Bok kwadratu ma długość 3x, więc jego pole to 3x · 3x = 9x², a nie 3x².
:::

## 4 | Wykład — kwadrat różnicy: odetnij i oddaj {#kwadrat-roznicy}

Teraz bok kwadratu jest **krótszy** o b. Zaczynasz od kwadratu a² i odcinasz dwa paski, każdy o polu ab. Tylko że paski nakładają się w rogu: ten kawałek odciąłeś dwa razy. Trzeba go raz oddać i stąd bierze się **+ b²**.

@klocek naw-kwadrat {w="roznica"} | Kwadrat a, dwa odcięte paski i róg, który trzeba oddać
@opis Kwadrat o boku a (na starcie a = 7, b = 2). Najpierw odcięty jest prawy fioletowy pasek o polu ab, potem dolny pasek także o polu ab; róg wspólny dla obu pasków jest czerwony i oznaczony „2×”, bo odjęto go dwa razy. W następnym kroku róg b² zostaje raz dodany, a na końcu widać kwadrat o boku a − b na tle przerywanego obrysu dawnego kwadratu. Liczby: 49 − 28 + 4 = 25 = 5². Wniosek: (a − b)² = a² − 2ab + b², a plus przy b² to oddanie rogu odciętego dwa razy.

<div class="wzor-m">(a − b)² = a² − <span class="kc">2ab</span> + b²<small>odejmuję dwa paski, oddaję róg</small></div>

Przykład: 49² = (50 − 1)² = 2500 − 100 + 1 = **2401**.

## 5 | Wykład — różnica kwadratów: przełóż pasek {#roznica-kwadratow}

Z kwadratu o boku a wytnij z rogu kwadrat o boku b. Zostaje kształt litery L o polu **a² − b²**. Rozetnij go jedną linią i przełóż mniejszy kawałek. Powstaje zwykły prostokąt.

::: karta basic | Zrób sam z papieru
Wytnij kwadrat 10 na 10 cm. Z rogu wytnij kwadrat 3 na 3 cm. Rozetnij resztę na prostokąty 10 na 7 i 7 na 3, a potem ułóż z nich jeden prostokąt. Jakie ma boki?

::: odp | Odpowiedź
13 na 7 cm, czyli (10 + 3) na (10 − 3). Pole: 91 = 100 − 9.
:::
:::

@klocek naw-roznica | Przesuń suwak i przełóż pasek
@opis Niebiesko-fioletowy kształt litery L: kwadrat o boku a bez rogu o boku b, który zaznacza czerwona przerywana linia. Suwak obraca fioletowy pasek o wymiarach a − b na b i dostawia go z prawej strony niebieskiego prostokąta. Na końcu powstaje prostokąt o szerokości a + b i wysokości a − b. Dla a = 5 i b = 2: 25 − 4 = 21 = 7 · 3. Do wyboru także 6 i 1 oraz 7 i 3. Wniosek: przekładanie nie zmienia pola, więc a² − b² = (a + b)(a − b).

<div class="wzor-m">a² − b² = (a + b)(a − b)<small>suma razy różnica</small></div>

Dzięki temu liczysz w pamięci: 19 · 21 = (20 − 1)(20 + 1) = 400 − 1 = **399**, a 51² − 49² = 100 · 2 = **200**.

::: karta understand | W skrócie — który wzór wybrać
Kwadrat nawiasu z plusem: dwa prostokąty dodajesz. Kwadrat nawiasu z minusem: dwa paski odejmujesz i oddajesz róg. Nawiasy różnią się tylko znakiem: prostokąty się znoszą i zostaje a² − b².
:::

## 6 | Dopełnianie do kwadratu {#dopelnianie}

Ten sam rysunek działa w drugą stronę. Masz x² i 6x. Paska 6x nie da się dostawić tak, żeby powstał kwadrat. Ale gdy przetniesz go na **dwie połowy** po 3x i dostawisz je do dwóch boków, brakuje już tylko rogu 3 na 3.

@klocek naw-dopelnij {p="6"} | Przetnij pasek na połowy i uzupełnij róg
@opis Niebieski kwadrat x² i fioletowy pasek 6x. W kolejnych krokach pasek dzieli się na dwie części 3x dostawione do prawego i dolnego boku, a w rogu zostaje puste miejsce ze znakiem zapytania; uzupełnia je pomarańczowy kwadrat 9 i powstaje kwadrat o boku x + 3. Drugi przykład to równanie x² + 10x = 39: dwa paski po 5x, róg 25, pole całości 64, bok 8, stąd x = 3 i sprawdzenie 9 + 30 = 39. Wniosek: brakujący róg ma pole równe kwadratowi połowy liczby stojącej przy x.

## 7 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| (a + b)² = a² + b² | a² + 2ab + b² | Zgubione dwa prostokąty ab. |
| (x + 3)(x + 2) = x² + 6 | x² + 5x + 6 | Policzone dwa pola z czterech. |
| (a − b)² = a² − b² | a² − 2ab + b² | To pole kwadratu, a nie figury L. |
| (a − b)² = a² − 2ab − b² | a² − 2ab + b² | Róg odcięto dwa razy, więc raz trzeba go oddać. |
| (3x)² = 3x² | 9x² | Kwadrat obejmuje także trójkę. |
| (2x − 1)(x − 5) = … − 5 | … + 5 | Minus razy minus daje plus. |
| x² + 5x = 5x³ | nie da się dodać | x² i 5x nie są podobne: jedno to kwadrat, drugie pasek. |
:::

::: mity | Mity
Wzorów skróconego mnożenia trzeba nauczyć się na pamięć, bo nie da się ich odtworzyć. || Każdy odtworzysz jednym rysunkiem kwadratu.
Rysunek jest dobry tylko dla liczb naturalnych. || Boki mogą mieć dowolną dodatnią długość, a zwykłe mnożenie nawiasów potwierdza wzór także dla liczb ujemnych.
:::

::: karta basic | Jak zapamiętać
**Duży kwadrat, mały kwadrat i dwa prostokąty między nimi.** Prostokąty zawsze są dwa, stąd dwójka w 2ab.
:::

## 8 | Mapa pojęć {#mapa}

::: drzewo
- Iloczyn = pole prostokąta
  - dwa różne nawiasy: cztery pola
    - liczby: 23 · 14
    - litery: x² + 5x + 6
  - dwa takie same nawiasy: kwadrat
    - (a + b)²: a² + 2ab + b²
    - (a − b)²: a² − 2ab + b²
  - suma razy różnica: a² − b²
  - w drugą stronę: dopełnianie do kwadratu
:::

## 9 | Zadania w stylu egzaminu {#zadania}

Zadania i punktacja są autorskie. Zacznij każde od rysunku. Wzory skróconego mnożenia nie są potrzebne, wystarczy mnożenie nawiasów.

::: karta exam | Zadanie 1 (0–1)
Wyrażenie (x − 2)(x + 6) jest równe

- A. x² − 12
- B. x² + 4x − 12
- C. x² − 4x − 12
- D. x² + 4x + 12
:::
::: odp | Rozwiązanie
**B.** x² + 6x − 2x − 12 = x² + 4x − 12.
:::

::: karta exam | Zadanie 2 (0–1), prawda czy fałsz
1. Pole kwadratu o boku 2x + 1 jest równe 4x² + 4x + 1.
2. Dla każdej liczby a zachodzi (a + 3)(a + 3) = a² + 9.
:::
::: odp | Rozwiązanie
**1. Prawda:** 4x² + 2x + 2x + 1. **2. Fałsz:** brakuje 6a; równość zachodzi tylko dla a = 0.
:::

::: karta exam | Zadanie 3 (0–3)
Kwadratową działkę o boku x metrów powiększono: jeden bok wydłużono o 3 m, a drugi o 5 m. a) Zapisz pole nowej działki w postaci sumy. b) O ile metrów kwadratowych wzrosło pole, gdy x = 10?
:::
::: odp | Rozwiązanie i punktacja
a) (x + 3)(x + 5) = **x² + 8x + 15**. b) Wzrost to 8x + 15 = 80 + 15 = **95 m²**. Sprawdzenie: 13 · 15 = 195, 195 − 100 = 95.
**1 pkt** za iloczyn, **1 pkt** za sumę, **1 pkt** za wynik z jednostką.
:::

::: karta exam | Zadanie 4 (0–3)
Zdjęcie o wymiarach 20 cm na 30 cm oprawiono w ramkę o jednakowej szerokości x cm. Zapisz pole samej ramki w najprostszej postaci i oblicz je dla x = 2.
:::
::: odp | Rozwiązanie i punktacja
Całość ma boki 20 + 2x i 30 + 2x. Pole ramki: (20 + 2x)(30 + 2x) − 600 = 600 + 40x + 60x + 4x² − 600 = **4x² + 100x**. Dla x = 2: 16 + 200 = **216 cm²**. Sprawdzenie: 24 · 34 − 600 = 216.
**1 pkt** za boki całości, **1 pkt** za wyrażenie, **1 pkt** za wynik. Pułapka: ramka jest z obu stron, więc bok rośnie o 2x.
:::

::: karta exam | Zadanie 5 (0–3)
Jeden bok kwadratu wydłużono o 4 cm, a drugi skrócono o 2 cm. Pole się nie zmieniło. Oblicz bok kwadratu.
:::
::: odp | Rozwiązanie i punktacja
(x + 4)(x − 2) = x², czyli x² + 2x − 8 = x², 2x = 8, **x = 4 cm**. Sprawdzenie: 8 · 2 = 16 = 4².
**1 pkt** za równanie, **1 pkt** za mnożenie, **1 pkt** za wynik.
:::

::: karta exam | Zadanie 6 (0–2), uzasadnij
Uzasadnij, że suma kwadratów dwóch kolejnych liczb naturalnych jest nieparzysta.
:::
::: odp | Rozwiązanie i punktacja
n² + (n + 1)(n + 1) = n² + n² + 2n + 1 = 2(n² + n) + 1. To liczba parzysta powiększona o 1, więc **nieparzysta**.
**1 pkt** za poprawną sumę, **1 pkt** za postać 2 · (liczba naturalna) + 1 z wnioskiem.
:::

## 10 | Poziom konkursowy {#konkurs}

Kwadrat sumy, kwadrat różnicy i różnica kwadratów są w zakresie etapu II konkursu z matematyki (LKO 2026/27).

::: adv | Zadanie K1 (3 pkt) | konkurs
Wiadomo, że a + b = 7 i ab = 10. Oblicz a² + b² oraz (a − b)², nie wyznaczając a i b.

**Rozwiązanie.** Z rysunku kwadratu o boku a + b: cały ma pole 49, dwa prostokąty razem 20, więc na dwa kwadraty zostaje a² + b² = **29**. Dalej (a − b)² = 29 − 20 = **9**.

**Punktacja:** 1 pkt za wzór, po 1 pkt za wyniki. **Pułapka:** a² + b² to nie 49.
:::

::: adv | Zadanie K2 (2 pkt) | konkurs
Oblicz bez kalkulatora 2027² − 2026².

**Rozwiązanie.** (2027 + 2026)(2027 − 2026) = 4053 · 1 = **4053**.

**Punktacja:** 1 pkt za rozkład, 1 pkt za wynik. **Pułapka:** różnica kwadratów to nie kwadrat różnicy, czyli nie 1.
:::

::: adv | Zadanie K3 (4 pkt) — dowód rysunkiem | konkurs
Oblicz 1 + 3 + 5 + … + 19 i uzasadnij wynik rysunkiem.

**Rozwiązanie.** Zacznij od jednej kratki. Dołóż dookoła niej z dwóch stron 3 kratki, potem 5, potem 7. Za każdym razem powstaje większy kwadrat, bo (n + 1)² − n² = 2n + 1, czyli kolejna liczba nieparzysta. Składników jest 10, więc powstaje kwadrat 10 na 10: **100**.

**Punktacja:** 1 pkt za liczbę składników, 1 pkt za wynik, 2 pkt za uzasadnienie. **Pułapka:** od 1 do 19 jest 10 liczb nieparzystych, a nie 19.
:::

::: adv | Zadanie K4 (4 pkt) | konkurs
Wykaż, że dla dowolnych liczb a i b zachodzi a² + b² ≥ 2ab. Kiedy zachodzi równość?

**Rozwiązanie.** a² + b² − 2ab = (a − b)². Kwadrat liczby nigdy nie jest ujemny, więc a² + b² − 2ab ≥ 0, czyli a² + b² ≥ 2ab. Równość zachodzi, gdy a − b = 0, a więc dla **a = b**.

**Punktacja:** 1 pkt za przeniesienie na jedną stronę, 1 pkt za kwadrat różnicy, 1 pkt za wniosek, 1 pkt za przypadek równości. **Pułapka:** sprawdzenie kilku liczb nie jest dowodem.
:::

## 11 | Test {#test}

::: test
? Prostokąt ma boki x + 4 i x + 1. Jego pole to
+ x² + 5x + 4
- x² + 4
- 2x + 5
- x² + 4x + 5
! Cztery pola: x², x, 4x i 4. Wyrażenie 2x + 5 to suma boków, a nie pole.
? Ile brakuje w zapisie (a + b)² = a² + b²?
+ 2ab
- ab
- a + b
- niczego
! Na rysunku kwadratu o boku a + b są dwa prostokąty ab.
? (x − 4)(x − 2) jest równe
+ x² − 6x + 8
- x² − 6x − 8
- x² + 8
- x² + 6x + 8
! −2x − 4x = −6x, a (−4) · (−2) = +8.
? Iloczyn 98 · 102 najszybciej policzysz jako
+ 100² − 2²
- 100² + 2²
- (100 − 2)²
- 100² − 2
! (100 − 2)(100 + 2) = 10 000 − 4 = 9996.
? Jaką liczbę trzeba dodać do x² + 8x, żeby otrzymać kwadrat sumy?
+ 16
- 8
- 64
- 4
! Połowa z 8 to 4, a róg ma pole 4² = 16.
:::

## 12 | Słownik {#slownik}

::: slownik
Suma algebraiczna :: wyrażenie złożone z wyrazów połączonych znakami plus i minus
Dwumian :: suma algebraiczna o dwóch wyrazach
Wyrazy podobne :: wyrazy, które różnią się tylko współczynnikiem liczbowym
Redukcja wyrazów podobnych :: dodanie współczynników wyrazów podobnych
Kwadrat sumy :: (a + b)², pole kwadratu o boku a + b
Kwadrat różnicy :: (a − b)², pole kwadratu o boku a − b
Różnica kwadratów :: a² − b², równa (a + b)(a − b)
Dopełnianie do kwadratu :: dodanie takiej liczby, żeby suma stała się kwadratem dwumianu
:::

## 13 | Fiszki {#fiszki}

::: fiszki
(a + b)(c + d) | ac + ad + bc + bd | basic:podstawa
Ile iloczynów daje dwumian razy dwumian? | cztery, przed redukcją | basic:podstawa
Minus razy minus | plus | basic:podstawa
(x + 3)(x + 2) | x² + 5x + 6 | basic:podstawa
Co przedstawia 2ab? | dwa jednakowe prostokąty w kwadracie o boku a + b | understand:rozumienie
Skąd + b² w (a − b)²? | róg odcięty dwa razy trzeba raz oddać | understand:rozumienie
Ramka szerokości x dookoła zdjęcia | każdy bok rośnie o 2x | exam:egzamin
(5x)² | 25x² | exam:egzamin
(a + b)² | a² + 2ab + b² | extra:konkurs
(a − b)² | a² − 2ab + b² | extra:konkurs
a² − b² | (a + b)(a − b) | extra:konkurs
Suma n początkowych liczb nieparzystych | n² | extra:konkurs
:::

## 14 | Mosty i ciekawostki {#ciekawostki}

**Pitagoras:** ten sam kwadrat o boku a + b służy do dowodu twierdzenia Pitagorasa (lekcja MAT-G01). **Chemia:** roztwór też da się narysować jako prostokąt: masa razy stężenie to masa substancji (lekcja R03A).

::: karta extra | Wzór starszy niż litery
Kwadrat o boku a + b opisał już Euklides w drugiej księdze „Elementów”, jako twierdzenie 4. Nie zapisywał go wzorem, tylko słowami: mówił o odcinkach, kwadratach i prostokątach.
:::

::: karta extra | Skąd słowo „algebra”
Pochodzi od arabskiego al-dżabr z tytułu dzieła al-Chwarizmiego (IX wiek). To on rozwiązywał równanie „kwadrat i dziesięć pierwiastków równa się 39”, rysując i uzupełniając kwadrat. Tak jak w §6.
:::

::: karta extra | Sztuczka: kwadraty liczb z piątką na końcu
35²: weź 3 · 4 = 12 i dopisz 25, czyli 1225. Dlaczego? (10n + 5)² = 100n² + 100n + 25 = 100 · n(n + 1) + 25.
:::

## 15 | Źródła {#zrodla}

- ZPE: „Mnożenie sum algebraicznych” (zpe.gov.pl/a/6-mnozenie-sum-algebraicznych/DUjKCSnWO), „Wyrażenia algebraiczne” z rysunkiem prostokąta (DfJniLIHo), „Kwadrat sumy” (DB3KPTRQE), „Różnica kwadratów” (D4VGKVRMU): wyniki wyszukiwania 2026-12-22.
- Euklides II.4: ETSU, notatki do Evesa, rozdz. 3.6; bookofproofs.github.io (wyniki wyszukiwania).
- Al-Chwarizmi, x² + 10x = 39: MacTutor (Uniwersytet St Andrews) i materiał University of Illinois (wyniki wyszukiwania).
- Zakres LKO 2026/27, matematyka, etap II (repo: `olimpiada/plany/LKO_2026_27/`).

## LOG ZMIAN — 2026-12-22

Nowa lekcja, czwarta z matematyki, zbudowana na „dowodach rysunkiem”: uczeń najpierw rysuje sam, potem sprawdza na modelu. Nowe klocki `naw-prostokat`, `naw-kwadrat`, `naw-roznica`, `naw-dopelnij` (plik `mat_nawiasy.js`). Wyniki przeliczone skryptem. Do sprawdzenia w W1: numer punktu podstawy programowej dla mnożenia dwumianów.
