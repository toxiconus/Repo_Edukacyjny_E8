---
kod: MAT-L01
tytul: Potęgi i pierwiastki
lead: Potęga to skrót mnożenia, a pierwiastek to bok kwadratu. Gdy to widzisz, reguł nie trzeba wkuwać.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa kl. VII–VIII: potęgi o podstawach wymiernych, notacja wykładnicza, pierwiastki kwadratowe i sześcienne
powiazania: Pitagoras (MAT-G01), wzory skróconego mnożenia (MAT-A01), próbny egzamin (MAT-E01, zadania 2 i 3)
poziom: E8 + konkurs
wymaga: mnożenie i dzielenie liczb, liczby ujemne
opis: Działania na potęgach z rozpisania na czynniki, notacja wykładnicza, pierwiastek jako bok kwadratu, szacowanie, wyłączanie czynnika, zadania
zrodla: ZPE, próbny egzamin CKE z grudnia 2026
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja L01
---

::: minimum | Muszę umieć — 8 punktów
1. 2⁵ = 2 · 2 · 2 · 2 · 2, a nie 2 · 5.
2. Ta sama podstawa: przy mnożeniu wykładniki **dodaję**, przy dzieleniu **odejmuję**.
3. Potęga potęgi: wykładniki **mnożę**.
4. Ten sam wykładnik: działam na podstawach, np. 2³ · 5³ = 10³.
5. a⁰ = 1 dla każdego a różnego od zera.
6. Notacja wykładnicza: liczba od 1 do 10 (bez 10) razy potęga dziesięciu.
7. √49 = 7, bo 7² = 49. ∛8 = 2, bo 2³ = 8.
8. **√(a + b) to nie √a + √b.** Najpierw liczę pod pierwiastkiem.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo lub znak | Co znaczy | Przykład |
|---|---|---|
| **podstawa potęgi** | liczba, którą mnożymy | w 5³ to 5 |
| **wykładnik** | ile razy występuje w iloczynie | w 5³ to 3 |
| **pierwiastek kwadratowy** √ | nieujemna liczba, która podniesiona do kwadratu daje liczbę pod znakiem | √36 = 6 |
| **pierwiastek sześcienny** ∛ | liczba, która podniesiona do sześcianu daje liczbę pod znakiem | ∛27 = 3 |
| **notacja wykładnicza** | skrócony zapis bardzo dużych i małych liczb | 3 · 10⁵ = 300 000 |
| **niewymierna** | liczba, której nie da się zapisać ułamkiem zwykłym | √2 |

## Przypomnienie {#przypomnienie}

1) Ile to 3⁴? 2) Ile to (−2)³? 3) Jaki bok ma kwadrat o polu 81?

::: odp | Sprawdź
1) 3 · 3 · 3 · 3 = 81. 2) −8, bo trzy minusy dają minus. 3) 9.
:::

## 1 | Wykład — policz czynniki, reguła przyjdzie sama {#wyklad}

Ktoś każe Ci zapamiętać: przy mnożeniu dodaj, przy dzieleniu odejmij, przy potęgowaniu pomnóż. Po tygodniu wszystko się miesza. Jest prostszy sposób: **rozpisz potęgi na czynniki i policz je**.

2³ · 2⁴ to trzy dwójki i cztery dwójki obok siebie. Razem siedem, więc 2⁷. Nic nie trzeba pamiętać. 2⁷ : 2³ to siedem dwójek u góry i trzy na dole. Trzy pary się skracają, zostają cztery. A (2³)² to dwie grupy po trzy dwójki, czyli sześć.

Gdy zapomnisz reguły na egzaminie, rozpisz mały przykład z boku kartki. Zajmie to kilka sekund.

@klocek pot-dzialania {d="mn"} | Rozpisz, policz i dopiero wtedy odsłoń regułę
@opis Cztery przykłady do wyboru. 2³ · 2⁴: trzy niebieskie i cztery pomarańczowe dwójki obok siebie, razem siedem, wynik 2⁷ = 128. 2⁷ : 2³: siedem dwójek nad kreską i trzy pod kreską, trzy pary przekreślone, zostają cztery, wynik 2⁴ = 16. (2³)²: dwie grupy po trzy dwójki, wynik 2⁶ = 64. 2³ · 5³: trzy pary 2 · 5, wynik 10³ = 1000. Przycisk odsłania najpierw czynniki, potem regułę. Wniosek: reguły działań na potęgach to zwykłe liczenie czynników.

**Dlaczego a⁰ = 1?** 2³ : 2³ to liczba podzielona przez siebie, czyli 1. Z reguły odejmowania wychodzi 2³⁻³ = 2⁰. Skoro to ten sam wynik, 2⁰ = 1.

### Przykład 1

Oblicz 25⁴ · 5¹² : 125⁶.

1. **Zamień wszystko na tę samą podstawę.** 25 = 5², 125 = 5³.
2. 25⁴ = 5⁸, 125⁶ = 5¹⁸.
3. 5⁸ · 5¹² : 5¹⁸ = 5² = **25**.

::: karta warning | Pułapka: minus i nawias
(−3)² = 9, bo minus jest w nawiasie. Ale −3² = −9: najpierw potęga, potem minus. Znak wyniku zależy od parzystości: parzysta liczba minusów daje plus.
:::

## 2 | Notacja wykładnicza {#notacja}

Odległość Ziemi od Słońca to około 150 000 000 km. Zamiast liczyć zera, piszemy 1,5 · 10⁸ km. Pierwsza liczba musi być **co najmniej 1 i mniejsza od 10**.

- 47 000 = 4,7 · 10⁴ (przecinek przesunięty o 4 miejsca)
- 0,003 = 3 · 10⁻³ (przesunięcie w drugą stronę)
- 25 · 10⁶ to jeszcze nie notacja wykładnicza. Poprawnie: 2,5 · 10⁷.

Mnożenie: (3 · 10⁵) · (4 · 10³) = 12 · 10⁸ = **1,2 · 10⁹**.

::: karta understand | W skrócie — co większe?
Najpierw porównaj wykładniki dziesiątki, dopiero przy równych porównuj liczby z przodu. 2 · 10⁷ jest większe niż 9 · 10⁶.
:::

## 3 | Wykład — pierwiastek to bok kwadratu {#pierwiastek}

Kwadrat ma pole 49. Jaki ma bok? 7, bo 7 · 7 = 49. Pytanie „ile to √49?” to dokładnie to samo pytanie.

A kwadrat o polu 40? Bok 6 to za mało (36), bok 7 to za dużo (49). Szukany bok leży **między 6 i 7**, bliżej 6. Na egzaminie takie oszacowanie zwykle wystarcza. Dokładną wartość zapisujemy po prostu jako √40.

@klocek pier-kwadrat {n="40"} | Zmieniaj pole i patrz, między jakimi liczbami leży bok
@opis Niebieski kwadrat o polu ustawianym suwakiem od 2 do 80, na starcie 40. W środku narysowane są pełne kratki największego kwadratu z całkowitym bokiem (6 na 6, czyli 36), a dookoła przerywany pomarańczowy obrys następnego (7 na 7, czyli 49). Tekst zapisuje nierówność 6 < √40 < 7 i przybliżenie 6,3 oraz wyłącza czynnik: 40 = 4 · 10, więc √40 = 2√10. Dla pól takich jak 49 bok jest liczbą całkowitą i obrys znika. Wniosek: pierwiastek szacuje się, szukając sąsiednich kwadratów.

### Wyłączanie czynnika przed pierwiastek

√72: szukam największego kwadratu, przez który dzieli się 72. To 36. √72 = √(36 · 2) = √36 · √2 = **6√2**.

W drugą stronę: 5√3 = √25 · √3 = √75.

**Dodawanie:** 3√2 + 5√2 = 8√2, tak jak 3 jabłka i 5 jabłek. Ale √2 + √3 nie da się uprościć.

::: karta warning | Pułapka: √ nie rozdziela się na dodawanie i odejmowanie
√(25 − 16) = √9 = **3**, a nie 5 − 4 = 1. √(9 + 16) = √25 = **5**, a nie 3 + 4 = 7. Rozdzielać wolno tylko mnożenie i dzielenie.
:::

::: karta understand | W skrócie — pierwiastek sześcienny
∛ to krawędź sześcianu o danej objętości: ∛64 = 4, bo 4 · 4 · 4 = 64. Tu liczba może być ujemna: ∛(−8) = −2.
:::

## 4 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| 2⁵ = 10 | 32 | Wykładnik mówi, ile razy mnożyć, a nie przez ile. |
| 3² · 3⁴ = 9⁶ | 3⁶ | Podstawa się nie zmienia. |
| 2³ + 2⁴ = 2⁷ | 8 + 16 = 24 | Reguła dotyczy mnożenia, nie dodawania. |
| (5²)³ = 5⁵ | 5⁶ | Trzy grupy po dwie piątki. |
| √50 = 25 | 5√2, około 7,1 | Pierwiastek to nie połowa. |
| 12 · 10⁴ jako notacja wykładnicza | 1,2 · 10⁵ | Pierwsza liczba musi być mniejsza od 10. |
| √16 = 8 | 4 | 4 · 4 = 16. |
:::

::: mity | Mity
Pierwiastek zawsze jest mniejszy od liczby. || Dla liczb między 0 i 1 jest większy: √0,25 = 0,5.
Każda potęga powiększa liczbę. || (1/2)³ = 1/8, czyli mniej niż 1/2.
:::

::: karta basic | Kwadraty i sześciany, które warto znać
Kwadraty: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225. Sześciany: 1, 8, 27, 64, 125, 216, 1000.
:::

## 5 | Mapa pojęć {#mapa}

::: drzewo
- Potęga: ile czynników
  - ta sama podstawa: dodaj lub odejmij wykładniki
  - potęga potęgi: pomnóż
  - ten sam wykładnik: działaj na podstawach
  - notacja wykładnicza
- Pierwiastek: bok kwadratu
  - szacowanie między kwadratami
  - wyłączanie czynnika
  - nie dzieli się na dodawanie
  - sześcienny: krawędź sześcianu
:::

## 6 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Wyrażenie 8² · 2³ : 4³ jest równe

- A. 2
- B. 8
- C. 16
- D. 64
:::
::: odp | Rozwiązanie
**B.** 2⁶ · 2³ : 2⁶ = 2³ = 8.
:::

::: karta exam | Zadanie 2 (0–1), prawda czy fałsz
1. √50 jest większe od 7.
2. √(36 + 64) = 14.
:::
::: odp | Rozwiązanie
**1. Prawda:** 7² = 49. **2. Fałsz:** √100 = 10.
:::

::: karta exam | Zadanie 3 (0–2)
Zapisz w postaci a√b: √12 + √27.
:::
::: odp | Rozwiązanie i punktacja
2√3 + 3√3 = **5√3**.
**1 pkt** za wyłączenie czynników, **1 pkt** za wynik.
:::

::: karta exam | Zadanie 4 (0–2)
Bakterii jest 5 · 10³, a ich liczba podwaja się co godzinę. Ile ich będzie po 6 godzinach? Zapisz w notacji wykładniczej.
:::
::: odp | Rozwiązanie i punktacja
5 · 10³ · 2⁶ = 5 · 64 · 10³ = 320 · 10³ = **3,2 · 10⁵**.
**1 pkt** za 2⁶, **1 pkt** za poprawny zapis.
:::

::: karta exam | Zadanie 5 (0–3)
Kwadrat ma pole 72 cm². Oblicz jego obwód. Czy zmieści się w kwadratowej ramce o boku 8,5 cm?
:::
::: odp | Rozwiązanie i punktacja
Bok √72 = 6√2 cm, obwód **24√2 cm**. 8,5² = 72,25, więcej niż 72, więc bok jest krótszy od 8,5 cm: **zmieści się**.
**1 pkt** za bok, **1 pkt** za obwód, **1 pkt** za porównanie z uzasadnieniem.
:::

## 7 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Która liczba jest większa: 2³⁰ czy 3²⁰?

**Rozwiązanie.** 2³⁰ = (2³)¹⁰ = 8¹⁰, a 3²⁰ = (3²)¹⁰ = 9¹⁰. Większa jest **3²⁰**.

**Punktacja:** 2 pkt za wspólny wykładnik, 1 pkt za wniosek. **Pułapka:** większy wykładnik nie oznacza większej liczby.
:::

::: adv | Zadanie K2 (3 pkt) | konkurs
Jaka jest ostatnia cyfra liczby 7²⁰²⁷?

**Rozwiązanie.** Ostatnie cyfry potęg siódemki: 7, 9, 3, 1 i od nowa, okres 4. 2027 = 4 · 506 + 3, więc bierzemy trzecią cyfrę: **3**.

**Punktacja:** 1 pkt za okres, 1 pkt za resztę, 1 pkt za wynik. **Pułapka:** reszta 0 oznaczałaby czwartą cyfrę, czyli 1.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Usuń niewymierność z mianownika: 6/√3.

**Rozwiązanie.** Mnożę licznik i mianownik przez √3: 6√3/3 = **2√3**.

**Punktacja:** 1 pkt za pomysł, 2 pkt za wynik. **Pułapka:** pomnożenie tylko mianownika zmienia wartość liczby.
:::

## 8 | Test {#test}

::: test
? 3⁵ · 3² jest równe
+ 3⁷
- 3¹⁰
- 9⁷
- 6⁷
! Pięć i dwie trójki to siedem trójek.
? √90 leży między
+ 9 i 10
- 8 i 9
- 44 i 46
- 10 i 11
! 81 < 90 < 100.
? 0,00052 w notacji wykładniczej to
+ 5,2 · 10⁻⁴
- 52 · 10⁻⁵
- 5,2 · 10⁴
- 0,52 · 10⁻³
! Przecinek przesuwasz o 4 miejsca w prawo, więc wykładnik to −4.
? √(100 − 36) to
+ 8
- 4
- 64
- 16
! Najpierw 64, potem pierwiastek.
? √48 jest równe
+ 4√3
- 3√4
- 24
- 16√3
! 48 = 16 · 3.
:::

## 9 | Słownik {#slownik}

::: slownik
Potęga :: skrócony zapis iloczynu jednakowych czynników
Podstawa potęgi :: liczba, która powtarza się w iloczynie
Wykładnik potęgi :: liczba czynników w iloczynie
Notacja wykładnicza :: zapis liczby jako iloczynu liczby z przedziału od 1 do 10 (bez 10) i potęgi dziesięciu
Pierwiastek kwadratowy :: nieujemna liczba, której kwadrat jest równy liczbie podpierwiastkowej
Pierwiastek sześcienny :: liczba, której sześcian jest równy liczbie podpierwiastkowej
Liczba niewymierna :: liczba, której nie da się zapisać w postaci ułamka zwykłego
:::

## 10 | Fiszki {#fiszki}

::: fiszki
aᵐ · aⁿ | wykładniki dodaję | basic:potęgi
aᵐ : aⁿ | wykładniki odejmuję | basic:potęgi
(aᵐ)ⁿ | wykładniki mnożę | basic:potęgi
a⁰ (a ≠ 0) | 1 | basic:potęgi
2¹⁰ | 1024 | basic:potęgi
√(a + b) | najpierw suma, potem pierwiastek | exam:pułapka
√75 | 5√3 | exam:pierwiastki
√2 w przybliżeniu | 1,41 | basic:pierwiastki
√3 w przybliżeniu | 1,73 | basic:pierwiastki
∛125 | 5 | basic:pierwiastki
(−2)⁴ i −2⁴ | 16 i −16 | exam:pułapka
350 000 | 3,5 · 10⁵ | exam:notacja
:::

## 11 | Mosty i ciekawostki {#ciekawostki}

**Chemia:** liczba Avogadra 6,02 · 10²³ i pH to potęgi dziesięciu. **Informatyka:** kilobajt to według starszej umowy 2¹⁰ = 1024 bajty.

::: karta extra | Ryż na szachownicy
Według legendy wynalazca szachów poprosił o jedno ziarno na pierwszym polu i dwa razy więcej na każdym następnym. Na ostatnim polu byłoby 2⁶³ ziaren, czyli ponad 9 · 10¹⁸.
:::

::: karta extra | Kartka złożona 42 razy
Kartka o grubości 0,1 mm złożona 42 razy miałaby grubość 2⁴² · 0,1 mm, czyli około 440 000 km. To więcej niż średnia odległość do Księżyca (384 000 km).
:::

::: karta extra | Format A4 i √2
Boki kartki A4 mają stosunek √2. Tylko wtedy po złożeniu na pół mniejszy arkusz (A5) ma ten sam kształt.
:::

## 12 | Źródła {#zrodla}

- ZPE: „Potęga o wykładniku naturalnym” (DF788QE7O), „Pierwiastki kwadratowe i sześcienne” (P15ykN4iS), „Potęgi. Notacja wykładnicza – zadania” (PZo37h5jU). Wyniki wyszukiwania 2026-12-22.
- Przykład 1 to typ zadania 3 z próbnego egzaminu CKE, grudzień 2026.

## LOG ZMIAN — 2026-12-22

Nowa lekcja. Klocki `pot-dzialania`, `pier-kwadrat` (plik `mat_liczby.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
