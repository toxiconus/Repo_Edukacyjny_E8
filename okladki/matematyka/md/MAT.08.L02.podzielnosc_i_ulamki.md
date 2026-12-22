---
kod: MAT-L02
tytul: Podzielność, NWD, NWW i ułamki
lead: Największa płytka na podłodze to NWD, a wspólny odjazd autobusów to NWW. Do tego ułamki, które widać na rysunku.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: cechy podzielności, liczby pierwsze, rozkład na czynniki, NWD i NWW, działania na ułamkach zwykłych i dziesiętnych, rozwinięcia okresowe; konkurs: reszty, cyfra jedności, dowody podzielności
powiazania: potęgi (MAT-L01), procenty (MAT-P01), równania (MAT-R01)
poziom: E8 + konkurs
wymaga: tabliczka mnożenia, dzielenie z resztą
opis: Cechy podzielności z uzasadnieniem, liczby pierwsze, NWD i NWW, działania na ułamkach, ułamki okresowe, reszty, zadania
zrodla: ZPE (mapa ZPE), zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja L02
---

::: minimum | Muszę umieć — 8 punktów
1. Cechy podzielności przez 2, 3, 4, 5, 9 i 10.
2. **Liczba pierwsza** ma dokładnie dwa dzielniki. Jedynka nie jest pierwsza.
3. Rozkład na czynniki pierwsze, np. 84 = 2 · 2 · 3 · 7.
4. **NWD**: największa liczba, która dzieli obie. **NWW**: najmniejsza, która dzieli się przez obie.
5. Dodawanie ułamków wymaga **wspólnego mianownika**, mnożenie nie.
6. Dzielenie przez ułamek to mnożenie przez jego **odwrotność**.
7. „Ułamek z czegoś” to mnożenie.
8. Zamiana ułamka na dziesiętny: licznik podzielić przez mianownik.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **dzielnik** | liczba, która dzieli bez reszty | 6 jest dzielnikiem 18 |
| **wielokrotność** | liczba z tabliczki tej liczby | 18 jest wielokrotnością 6 |
| **NWD(a, b)** | największy wspólny dzielnik | NWD(18, 12) = 6 |
| **NWW(a, b)** | najmniejsza wspólna wielokrotność | NWW(18, 12) = 36 |
| **odwrotność** | zamieniony licznik z mianownikiem | 2/3 i 3/2 |
| **okres** | powtarzająca się grupa cyfr | 0,(45) = 0,454545… |

## Przypomnienie {#przypomnienie}

1) Podaj wszystkie dzielniki liczby 12. 2) Jaka jest reszta z dzielenia 29 przez 6? 3) Skróć 15/20.

::: odp | Sprawdź
1) 1, 2, 3, 4, 6, 12. 2) 5. 3) 3/4.
:::

## 1 | Wykład — cechy podzielności i skąd się biorą {#wyklad}

Czy 5 274 dzieli się przez 9? Nie musisz dzielić. Dodaj cyfry: 5 + 2 + 7 + 4 = 18, a 18 dzieli się przez 9, więc cała liczba też. Wygląda jak sztuczka, ale ma prosty powód.

Weź 200. To 2 setki, a każda setka to 99 i jeszcze **1**. Liczba 99 dzieli się przez 9, więc z każdej setki zostaje tylko jedynka. Z dwóch setek zostaje 2. Tak samo dziesiątka to 9 i 1. Po „wyrzuceniu dziewiątek” z każdej cyfry zostaje dokładnie ona sama. Dlatego wystarczy **suma cyfr**.

Dla 4 działa inny pomysł: 100 = 25 · 4, więc wszystkie setki dzielą się przez 4 same z siebie. Liczy się tylko **końcówka dwóch cyfr**.

| Przez | Sprawdzam | Przykład |
|---|---|---|
| 2 | ostatnia cyfra 0, 2, 4, 6, 8 | 738 |
| 5 | ostatnia cyfra 0 albo 5 | 1 265 |
| 10 | ostatnia cyfra 0 | 470 |
| 4 | dwie ostatnie cyfry tworzą liczbę podzielną przez 4 | 5 3**16** |
| 3 | suma cyfr dzieli się przez 3 | 1 479: 21 |
| 9 | suma cyfr dzieli się przez 9 | 5 274: 18 |

::: karta understand | W skrócie — podzielność przez 6, 12, 15
Liczba dzieli się przez 6, gdy dzieli się przez **2 i 3**. Przez 15, gdy przez 3 i 5. Przez 12, gdy przez **3 i 4**, a nie przez 2 i 6: liczba 18 dzieli się przez 2 i 6, a przez 12 nie. Czynniki nie mogą mieć wspólnego dzielnika.
:::

## 2 | Liczby pierwsze i rozkład {#pierwsze}

**Liczba pierwsza** ma dokładnie dwa dzielniki: 1 i samą siebie. Pierwsze do 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Liczba 2 jest jedyną parzystą. Jedynka ma tylko jeden dzielnik, więc nie jest ani pierwsza, ani złożona.

Każdą liczbę złożoną da się rozłożyć na czynniki pierwsze i to tylko w jeden sposób (poza kolejnością). Dziel po kolei przez 2, 3, 5, 7…

- 84 = 2 · 42 = 2 · 2 · 21 = **2 · 2 · 3 · 7**
- 90 = 2 · 45 = 2 · 3 · 15 = **2 · 3 · 3 · 5**

::: karta basic | Jak sprawdzić, czy 97 jest pierwsza?
Dziel tylko przez liczby pierwsze, których kwadrat nie przekracza 97: 2, 3, 5, 7. Żadna nie dzieli 97, więc jest **pierwsza**. Dalej nie trzeba, bo 11 · 11 = 121 to już za dużo.
:::

## 3 | Wykład — NWD, czyli największa płytka {#nwd}

**Narysuj sam.** Podłoga ma 18 na 12 kratek. Chcesz ją wyłożyć jednakowymi kwadratowymi płytkami bez cięcia. Spróbuj płytki o boku 2, potem 3, potem 4. Która największa pasuje?

@klocek nwd-plytki {a="18" b="12"} | Dobierz największą płytkę bez cięcia
@opis Prostokątna podłoga o wymiarach ustawianych suwakami (18 na 12) wyłożona kwadratowymi płytkami o wybranym boku. Gdy płytka pasuje w obu kierunkach, płytki są zielone; gdy nie, zostaje czerwonawy pasek i opis podaje resztę. Dla 18 na 12 pasują boki 1, 2, 3 i 6; bok 4 nie pasuje, bo 18 : 4 daje resztę 2. Największa płytka ma bok 6, czyli NWD(18, 12) = 6. Pod spodem rozkłady 18 = 2 · 3 · 3 i 12 = 2 · 2 · 3. Wniosek: bok płytki musi dzielić obie długości, a największy taki bok to NWD.

Gdy liczby są duże, rysunek zastępuje rozkład. **NWD to iloczyn czynników wspólnych.** Dla 84 = 2 · 2 · 3 · 7 i 90 = 2 · 3 · 3 · 5 wspólne są 2 i 3, więc NWD = **6**.

**NWW** odpowiada na inne pytanie: kiedy dwie rzeczy znów się spotkają? Weź pierwszą liczbę i dopisz to, czego brakuje do drugiej: 84 · 3 · 5 = **1260**.

| Pytanie w zadaniu | Szukam |
|---|---|
| na ile **najwięcej** równych części, paczek, płytek | NWD |
| po ilu minutach, dniach, metrach **znów razem** | NWW |

::: karta understand | W skrócie — kontrola jednym mnożeniem
Zawsze NWD · NWW = a · b. Tutaj 6 · 1260 = 7560 i 84 · 90 = 7560. Zgadza się.
:::

## 4 | Ułamki: dodawanie i odejmowanie {#dodawanie}

Trzech ósmych i jednej szóstej nie dodasz od razu, tak jak nie dodasz 3 jabłek i 1 metra. Najpierw potnij wszystko na **takie same kawałki**. Wspólny mianownik to NWW(8, 6) = 24.

3/8 + 1/6 = 9/24 + 4/24 = **13/24**

### Przykład 1 — liczby mieszane

3 1/4 − 1 5/6. Mianownik 12: 3 3/12 − 1 10/12. Trzech dwunastych jest za mało, więc rozmieniam jedną całość: 2 15/12 − 1 10/12 = **1 5/12**.

## 5 | Wykład — mnożenie i dzielenie ułamków {#mnozenie}

„Trzy czwarte **z** dwóch trzecich” to część z części. **Narysuj sam:** prostokąt podzielony na 3 pionowe paski, dwa pokolorowane. Potem podziel go w poprzek na 4 i zakreskuj trzy rzędy. Ile kratek ma oba oznaczenia?

@klocek ulam-pole {a="2" b="3" c="3" d="4"} | Ułamek z ułamka jako kratki
@opis Prostokąt podzielony pionowo na 3 części, z których 2 są niebieskie, i poziomo na 4 części, z których 3 są pomarańczowe. Część wspólna jest fioletowa: 2 · 3 = 6 kratek z 3 · 4 = 12. Wynik 2/3 · 3/4 = 6/12 = 1/2. Suwaki zmieniają liczniki i mianowniki. Wniosek: liczniki mnożymy, bo liczą fioletowe kratki, a mianowniki, bo liczą wszystkie kratki.

**Dzielenie** pyta: ile razy się mieści? Ile razy 1/8 pizzy mieści się w 3/4 pizzy? Trzy czwarte to 6/8, więc **6 razy**. To samo daje mnożenie przez odwrotność: 3/4 · 8/1 = 24/4 = 6.

::: karta understand | W skrócie — dlaczego wynik dzielenia rośnie
Dzieląc przez liczbę mniejszą od 1, pytasz, ile małych kawałków mieści się w całości. Małych kawałków jest dużo, więc wynik jest **większy** niż liczba dzielona.
:::

::: karta warning | Pułapka: liczby mieszane
2 1/2 · 1 1/3 to nie 2 1/6. Zamień najpierw na ułamki niewłaściwe: 5/2 · 4/3 = 20/6 = **3 1/3**.
:::

## 6 | Ułamki dziesiętne i okresowe {#okresowe}

Ułamek zwykły to dzielenie: 3/8 = 3 : 8 = 0,375. Czasem dzielenie się nie kończy: 5/11 = 0,454545… = **0,(45)**, a 1/6 = 0,1666… = **0,1(6)**.

**Kiedy się kończy?** Gdy po skróceniu mianownik ma tylko czynniki 2 i 5, bo tylko z nich zbudujesz 10, 100, 1000. Mianownik 40 = 2 · 2 · 2 · 5: skończy się. Mianownik 12 = 2 · 2 · 3: nie skończy się.

::: karta warning | Pułapka: 0,(3) to nie 0,3
1/3 = 0,333…, a 0,3 = 3/10. W obliczeniach zostaw ułamek zwykły. Zaokrąglaj tylko wynik, i to gdy o to proszą.
:::

## 7 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| 1/2 + 1/3 = 2/5 | 5/6 | Kawałki są różnej wielkości. Wynik mniejszy niż 1/2 jest niemożliwy. |
| 1 jest liczbą pierwszą | nie jest | Ma jeden dzielnik, a potrzeba dwóch. |
| Podzielna przez 3, bo kończy się na 3 | liczę sumę cyfr | 13 kończy się na 3 i nie dzieli się przez 3. |
| 6 : 1/2 = 3 | 12 | Połówek w sześciu jest dwanaście. |
| NWW zawsze a · b | często mniej | NWW(6, 8) = 24, a nie 48. |
| 0,25 > 0,3, bo 25 > 3 | 0,30 > 0,25 | Dopisz zero i porównaj setne. |
:::

::: mity | Mity
Mnożenie zawsze powiększa. || 1/2 · 1/3 = 1/6. Część części jest mniejsza.
Każda nieparzysta liczba jest pierwsza. || 9 = 3 · 3, 15 = 3 · 5, 91 = 7 · 13.
:::

## 8 | Mapa pojęć {#mapa}

::: drzewo
- Podzielność
  - cechy: końcówka (2, 4, 5, 10) albo suma cyfr (3, 9)
  - liczby pierwsze
    - rozkład na czynniki
      - NWD: wspólne czynniki, największe części
      - NWW: wszystkie potrzebne, spotkanie
        - wspólny mianownik
- Ułamki
  - dodawanie: wspólny mianownik
  - mnożenie: część części
  - dzielenie: ile razy się mieści
  - dziesiętne: skończone albo okresowe
:::

## 9 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Która liczba dzieli się i przez 3, i przez 4?

- A. 134
- B. 146
- C. 156
- D. 202
:::
::: odp | Rozwiązanie
**C.** 1 + 5 + 6 = 12 dzieli się przez 3, a 56 dzieli się przez 4.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. NWW(6, 8) = 48.
2. Każda liczba podzielna przez 6 jest podzielna przez 3.
:::
::: odp | Rozwiązanie
1. **Fałsz**, NWW to 24.
2. **Prawda**, bo 6 = 2 · 3.
:::

::: karta exam | Zadanie 3 (0–2)
Autobus A odjeżdża co 12 minut, a B co 18 minut. O 7:30 odjechały razem. O której znów odjadą razem?
:::
::: odp | Rozwiązanie i punktacja
NWW(12, 18) = 36. 7:30 + 36 minut = **8:06**.
**1 pkt** za NWW, **1 pkt** za godzinę.
:::

::: karta exam | Zadanie 4 (0–3)
Z 48 jabłek i 60 gruszek przygotowano jednakowe paczki i wykorzystano wszystkie owoce. Ile najwięcej paczek mogło powstać i co było w każdej?
:::
::: odp | Rozwiązanie i punktacja
NWD(48, 60) = 12, więc **12 paczek**. W każdej 48 : 12 = **4 jabłka** i 60 : 12 = **5 gruszek**.
**1 pkt** za wybór NWD, **1 pkt** za 12, **1 pkt** za zawartość.
:::

::: karta exam | Zadanie 5 (0–3)
Beczka napełniona w trzech czwartych zawiera 18 litrów wody. Wylano jedną trzecią tej wody. Jaka część beczki jest teraz pełna?
:::
::: odp | Rozwiązanie i punktacja
Wylano 6 l, zostało 12 l. Beczka mieści 18 : 3 · 4 = 24 l. 12/24 = **1/2**. Krócej: 3/4 · 2/3 = 1/2.
**1 pkt** za wodę po wylaniu, **1 pkt** za pojemność lub mnożenie ułamków, **1 pkt** za wynik.
:::

## 10 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Jaka jest ostatnia cyfra liczby 7²⁰²⁶?

**Rozwiązanie.** Ostatnie cyfry kolejnych potęg siódemki to 7, 9, 3, 1 i znów 7, 9, 3, 1. Cykl ma długość 4. 2026 = 4 · 506 + 2, więc druga w cyklu: **9**.

**Punktacja:** 1 pkt za cykl, 1 pkt za resztę, 1 pkt za wynik. **Pułapka:** przy reszcie 0 bierze się ostatnią cyfrę cyklu, a nie pierwszą.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
W liczbie czterocyfrowej 4a7b zastąp litery cyframi tak, aby dzieliła się przez 36. Znajdź wszystkie możliwości.

**Rozwiązanie.** Potrzebna jest podzielność przez 4 i 9. Przez 4: końcówka 72 albo 76. Dla b = 2 suma cyfr to 13 + a, więc a = 5. Dla b = 6 suma to 17 + a, więc a = 1. Liczby: **4572 i 4176**.

**Punktacja:** 1 pkt za rozbicie na 4 i 9, 1 pkt za b, po 1 pkt za każdą liczbę. **Pułapka:** podzielność przez 6 i 6 nie daje podzielności przez 36.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Znajdź najmniejszą liczbę większą od 3, która przy dzieleniu przez 4, przez 5 i przez 6 daje resztę 3.

**Rozwiązanie.** Po odjęciu 3 liczba dzieli się przez 4, 5 i 6, czyli przez NWW = 60. Szukana to 60 + 3 = **63**.

**Punktacja:** 1 pkt za odjęcie reszty, 1 pkt za NWW, 1 pkt za wynik. **Pułapka:** 4 · 5 · 6 = 120 to wielokrotność, ale nie najmniejsza.
:::

## 11 | Test {#test}

::: test
? Która liczba jest pierwsza?
+ 53
- 51
- 57
- 91
! 51 = 3 · 17, 57 = 3 · 19, 91 = 7 · 13.
? NWD(24, 36) to
+ 12
- 6
- 72
- 4
! 24 = 12 · 2, 36 = 12 · 3.
? 2 : 1/4 równa się
+ 8
- 1/2
- 2/4
- 6
! W dwóch całościach jest osiem ćwiartek.
? Który ułamek ma rozwinięcie nieskończone?
+ 5/12
- 7/20
- 3/8
- 9/25
! W mianowniku 12 jest trójka.
? Dwie lampki migają co 6 i co 10 sekund. Razem błysną co
+ 30 sekund
- 60 sekund
- 16 sekund
- 2 sekundy
! NWW(6, 10) = 30.
:::

## 12 | Słownik {#slownik}

::: slownik
Dzielnik :: liczba, przez którą dana liczba dzieli się bez reszty
Wielokrotność :: iloczyn danej liczby i liczby naturalnej
Liczba pierwsza :: liczba naturalna mająca dokładnie dwa dzielniki
Liczba złożona :: liczba naturalna mająca więcej niż dwa dzielniki
NWD :: największa liczba dzieląca obie podane liczby
NWW :: najmniejsza dodatnia liczba podzielna przez obie podane liczby
Odwrotność :: liczba, która pomnożona przez daną daje 1
Ułamek okresowy :: ułamek dziesiętny, w którym grupa cyfr powtarza się bez końca
:::

## 13 | Fiszki {#fiszki}

::: fiszki
Podzielność przez 3 | suma cyfr dzieli się przez 3 | basic:podstawa
Podzielność przez 4 | dwie ostatnie cyfry | basic:podstawa
Podzielność przez 9 | suma cyfr dzieli się przez 9 | basic:podstawa
Najmniejsza liczba pierwsza | 2 | basic:podstawa
„Znów razem” | NWW | exam:egzamin
„Najwięcej równych paczek” | NWD | exam:egzamin
NWD · NWW | a · b | extra:konkurs
Dzielenie przez 2/3 | mnożenie przez 3/2 | basic:podstawa
1/3 dziesiętnie | 0,(3) | basic:podstawa
3/8 dziesiętnie | 0,375 | exam:egzamin
Ułamek ma skończone rozwinięcie, gdy | w mianowniku po skróceniu są tylko 2 i 5 | understand:rozumienie
Podzielność przez 12 | przez 3 i przez 4 | exam:pułapka
:::

## 14 | Mosty i ciekawostki {#ciekawostki}

**Chemia:** dobieranie współczynników w równaniu reakcji często sprowadza się do NWW. **Muzyka:** ćwierćnuty i ósemki to ułamki taktu. **Informatyka:** duże liczby pierwsze chronią płatności w internecie.

::: karta extra | Cykady liczą liczbami pierwszymi
Niektóre cykady w Ameryce Północnej wychodzą z ziemi co 13 albo co 17 lat. Oba okresy to liczby pierwsze, więc dwa takie roje spotykają się dopiero co 221 lat.
:::

::: karta extra | Liczba na 41 milionów cyfr
W 2024 roku znaleziono liczbę pierwszą 2¹³⁶²⁷⁹⁸⁴¹ − 1. Ma ponad 41 milionów cyfr. Liczb pierwszych jest nieskończenie wiele, co udowodnił już Euklides.
:::

::: karta extra | Egipskie ułamki
Starożytni Egipcjanie zapisywali prawie wszystko ułamkami z jedynką w liczniku. Zamiast 3/4 pisali 1/2 + 1/4. Tak łatwiej podzielić 3 chleby na 4 osoby: każdy dostaje połówkę i ćwiartkę.
:::

## 15 | Źródła {#zrodla}

- ZPE: podzielność, NWD i NWW, ułamki; podstawa programowa matematyki dla szkoły podstawowej (adresy w `matematyka/plany/MAPA_ZPE.md`; wyniki wyszukiwania, nie pobrano).
- Ciekawostki z wiedzy ogólnej, do potwierdzenia w W1.

## LOG ZMIAN — 2026-12-22

Nowa lekcja, brakujący dział liczb. Klocki `nwd-plytki` i `ulam-pole` (plik `mat_ulamki.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
