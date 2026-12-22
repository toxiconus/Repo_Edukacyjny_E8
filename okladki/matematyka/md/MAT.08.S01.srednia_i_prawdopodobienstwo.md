---
kod: MAT-S01
tytul: Średnia, diagramy i prawdopodobieństwo
lead: Średnia to wyrównany poziom, a prawdopodobieństwo to liczenie pól w tabeli. Oba tematy to pewne punkty, jeśli wypisujesz, zamiast zgadywać.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: średnia arytmetyczna, odczytywanie diagramów, proste doświadczenia losowe; konkurs: mediana, dwa losowania, reguła mnożenia
powiazania: procenty (MAT-P01), próbny egzamin (MAT-E01, zadania 1, 8 i 16)
poziom: E8 + konkurs
wymaga: ułamki, dzielenie
opis: Średnia arytmetyczna i mediana, zadania odwrotne na średnią, diagramy, prawdopodobieństwo jednej i dwóch kostek, wypisywanie możliwości, zadania
zrodla: ZPE, próbny egzamin CKE z grudnia 2026
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja S01
---

::: minimum | Muszę umieć — 7 punktów
1. Średnia = suma wszystkich liczb : ile ich jest.
2. **Suma = średnia · liczba danych.** To klucz do zadań odwrotnych.
3. Liczba równa średniej nie zmienia średniej, gdy ją dodam lub usunę.
4. Na diagramie najpierw sprawdzam **skalę osi** i jednostki.
5. Prawdopodobieństwo = wyniki pasujące : wszystkie wyniki.
6. Wynik jest zawsze między 0 a 1.
7. Możliwości **wypisuję po kolei**, według jednej zasady.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **średnia arytmetyczna** | suma podzielona przez liczbę danych | dla 2, 4, 9: 15 : 3 = 5 |
| **mediana** | środkowa liczba po uporządkowaniu | dla 2, 4, 9: 4 |
| **doświadczenie losowe** | doświadczenie, którego wyniku nie da się przewidzieć | rzut kostką |
| **zdarzenie** | to, co nas interesuje | wypadnie parzysta |
| **wynik sprzyjający** | wynik, który pasuje do zdarzenia | 2, 4, 6 |
| P | prawdopodobieństwo | P = 3/6 = 1/2 |

## Przypomnienie {#przypomnienie}

1) Ile to 45 : 6? 2) Skróć 8/36. 3) Które liczby od 1 do 10 są pierwsze?

::: odp | Sprawdź
1) 7,5. 2) 2/9. 3) 2, 3, 5, 7.
:::

## 1 | Wykład — średnia to wyrównany poziom {#wyklad}

Pięcioro dzieci ma 3, 5, 2, 4 i 6 cukierków. Wysypują je na stół i dzielą po równo. Każde dostaje 4. To właśnie średnia: tyle miałby każdy, gdyby **wszyscy mieli tyle samo**, a suma się nie zmieniła.

Z tego obrazu wynikają trzy rzeczy. Średnia leży zawsze między najmniejszą a największą liczbą. Nie musi być żadną z tych liczb. I najważniejsze: skoro przy dzieleniu nic nie ginie, **suma to średnia razy liczba osób**.

@klocek sred-poziom | Wyrównaj słupki, a potem ustaw jedną liczbę na 10
@opis Pięć niebieskich słupków o wysokościach 3, 5, 2, 4 i 6, ustawianych suwakami od 1 do 10, i czerwona przerywana linia średniej na wysokości 4. Przycisk wyrównuje słupki do linii, a przerywane obrysy pokazują dawne wysokości. Tekst liczy średnią 20 : 5 = 4 i wskazuje medianę, czyli środkową liczbę po uporządkowaniu: 2, 3, 4, 5, 6. Po ustawieniu jednej liczby na 10 średnia wyraźnie rośnie, a mediana zmienia się mało. Wniosek: średnia to poziom po wyrównaniu, a jedna bardzo duża liczba potrafi ją mocno przesunąć.

### Przykład 1 — zadanie odwrotne

Średnia z czterech sprawdzianów to 3,5. Jaką ocenę trzeba dostać z piątego, żeby średnia wyniosła 3,8?

1. Suma czterech: 4 · 3,5 = 14.
2. Suma pięciu: 5 · 3,8 = 19.
3. Piąta ocena: 19 − 14 = **5**.

### Przykład 2 — dwie grupy

W klasie jest 10 dziewcząt o średnim wzroście 160 cm i 15 chłopców o średnim wzroście 170 cm. Średni wzrost klasy to nie 165 cm.

Suma: 10 · 160 + 15 · 170 = 1600 + 2550 = 4150. 4150 : 25 = **166 cm**. Bliżej średniej chłopców, bo jest ich więcej.

::: karta understand | W skrócie — średnia czy mediana
Gdy jedna osoba w firmie zarabia dziesięć razy więcej niż inni, średnia pensja rośnie, choć nikomu innemu się nie poprawiło. Mediana lepiej pokazuje „zwykłego” pracownika.
:::

## 2 | Diagramy bez pułapek {#diagramy}

1. Przeczytaj **tytuł i osie**: co, w jakich jednostkach?
2. Sprawdź, ile wynosi **jedna kratka**.
3. Zapisz odczytane liczby na boku i licz na nich, a nie „na oko”.

„Magnezu jest siedem razy mniej niż tytanu” sprawdzasz dzieleniem: 220 : 40 = 5,5. Zdanie jest fałszywe, choć słupki mogą wyglądać podobnie.

::: karta warning | Pułapka: ucięta oś
Jeśli oś zaczyna się od 90, a nie od zera, słupek 100 wygląda na dwa razy wyższy niż słupek 95. W gazetach i reklamach to częsty chwyt.
:::

Na diagramie kołowym całe koło to 100%, czyli 360°. 25% to kąt prosty, 1% to 3,6°.

## 3 | Wykład — prawdopodobieństwo to liczenie {#prawdopodobienstwo}

Rzucasz kostką. Możliwych wyników jest sześć i każdy jest tak samo prawdopodobny. Pytanie „jakie jest prawdopodobieństwo, że wypadnie więcej niż 4?” znaczy: **ile z tych sześciu wyników pasuje?** Pasują 5 i 6, czyli 2 z 6. P = 2/6 = 1/3.

To cała teoria. Trudność leży gdzie indziej: w **wypisaniu wszystkich** możliwości. Ludzie pomijają wyniki albo liczą je podwójnie. Pomaga porządek: tabela, lista od najmniejszej, drzewko.

Przy dwóch kostkach wyników jest 6 · 6 = 36. Para (2, 5) i para (5, 2) to **dwa różne** wyniki, bo pierwsza i druga kostka to różne kostki.

@klocek losuj-kostki {e="suma7"} | Wybierz zdarzenie, policz zielone pola i sprawdź w doświadczeniu
@opis Tabela 6 na 6 ze wszystkimi wynikami rzutu dwiema kostkami. Zielone pola pasują do wybranego zdarzenia: suma 7 (6 pól, 1/6), suma co najmniej 10 (6 pól, 1/6), dwa razy to samo (6 pól, 1/6), co najmniej jedna szóstka (11 pól, 11/36) i iloczyn nieparzysty (9 pól, 1/4). Przyciski wykonują jeden rzut lub sto rzutów, czerwona ramka pokazuje ostatni wynik, a tekst porównuje odsetek trafień z prawdopodobieństwem. Wniosek: przy małej liczbie rzutów wynik mocno się waha, a przy dużej zwykle zbliża się do obliczonego.

### Przykład 3 — wypisywanie liczb

Z cyfr 1, 2, 3 tworzymy liczby dwucyfrowe, cyfry mogą się powtarzać. Jakie jest prawdopodobieństwo wylosowania liczby parzystej?

Wypisuję według cyfry dziesiątek: 11, 12, 13, 21, 22, 23, 31, 32, 33. Razem 9. Parzyste: 12, 22, 32. P = 3/9 = **1/3**.

::: karta understand | W skrócie — „co najmniej” liczymy od tyłu
Zamiast liczyć pola z co najmniej jedną szóstką, policz te **bez** szóstki: 5 · 5 = 25. Pasujących jest 36 − 25 = 11. P = 11/36.
:::

## 4 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| Średnia klas 160 i 170 to zawsze 165 | zależy od liczebności | Trzeba policzyć sumę wszystkich. |
| Suma 7 na dwóch kostkach: 3 wyniki | 6 wyników | (1, 6) i (6, 1) to różne wyniki. |
| Wypadło pięć orłów, więc teraz musi reszka | nadal 1/2 | Moneta nie pamięta poprzednich rzutów. |
| P = 6/2 = 3 | 2/6 | Prawdopodobieństwo nigdy nie przekracza 1. |
| Mediana liczb 7, 1, 4 to 1 | 4 | Najpierw trzeba uporządkować. |
| Suma od 2 do 12: 11 wyników, każdy po 1/11 | różne szanse | Sumę 7 daje 6 pól, a sumę 12 tylko jedno. |
:::

::: mity | Mity
Skoro szóstka dawno nie wypadła, jej szansa rośnie. || Każdy rzut jest od nowa: 1/6.
Średnia to najczęstszy wynik. || Najczęstszy wynik to dominanta. Średnia może w ogóle nie występować wśród danych.
:::

## 5 | Mapa pojęć {#mapa}

::: drzewo
- Dane
  - średnia: wyrównany poziom
    - suma = średnia · liczba danych
    - dwie grupy: licz sumy
  - mediana: środkowa
  - diagram: skala, jednostka, liczby na boku
- Losowanie
  - wypisz wszystkie wyniki
  - policz pasujące
  - dwie kostki: tabela 36 pól
  - co najmniej: od tyłu
:::

## 6 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Średnia trzech liczb to 12. Dwie z nich to 9 i 14. Trzecia liczba to

- A. 11,5
- B. 12
- C. 13
- D. 36
:::
::: odp | Rozwiązanie
**C.** Suma 36, 36 − 23 = 13.
:::

::: karta exam | Zadanie 2 (0–1), prawda czy fałsz
Na kole fortuny jest 12 jednakowych pól: 5 niebieskich, 4 żółte i 3 czerwone.

1. Prawdopodobieństwo wylosowania pola żółtego to 1/3.
2. Wylosowanie pola, które nie jest niebieskie, jest bardziej prawdopodobne niż niebieskiego.
:::
::: odp | Rozwiązanie
**1. Prawda:** 4/12. **2. Prawda:** 7 pól przeciw 5.
:::

::: karta exam | Zadanie 3 (0–2)
Na kartkach zapisano liczby od 1 do 30. Losujemy jedną. Jakie jest prawdopodobieństwo, że dzieli się przez 4 lub przez 6?
:::
::: odp | Rozwiązanie i punktacja
Przez 4: 4, 8, 12, 16, 20, 24, 28. Przez 6: 6, 12, 18, 24, 30. Liczby 12 i 24 są na obu listach, więc razem 7 + 5 − 2 = 10. P = 10/30 = **1/3**.
**1 pkt** za wypisanie liczb bez powtórzeń, **1 pkt** za wynik.
:::

::: karta exam | Zadanie 4 (0–3)
Średni wiek sześciu osób w drużynie to 14 lat. Gdy doszedł trener, średnia wzrosła do 17 lat. Ile lat ma trener?
:::
::: odp | Rozwiązanie i punktacja
6 · 14 = 84, 7 · 17 = 119. Trener: 119 − 84 = **35 lat**.
**1 pkt** za pierwszą sumę, **1 pkt** za drugą, **1 pkt** za wynik.
:::

::: karta exam | Zadanie 5 (0–2)
W pudełku jest 6 kul białych i kilka czarnych. Prawdopodobieństwo wylosowania białej to 2/5. Ile jest kul czarnych?
:::
::: odp | Rozwiązanie i punktacja
6 to 2/5 wszystkich, więc wszystkich jest 6 : 2 · 5 = 15. Czarnych: **9**.
**1 pkt** za liczbę wszystkich kul, **1 pkt** za wynik.
:::

## 7 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Rzucamy trzy razy monetą. Jakie jest prawdopodobieństwo, że wypadną dokładnie dwa orły?

**Rozwiązanie.** Wszystkich wyników jest 2 · 2 · 2 = 8. Pasują: OOR, ORO, ROO. P = **3/8**.

**Punktacja:** 1 pkt za 8 wyników, 1 pkt za wypisanie, 1 pkt za wynik. **Pułapka:** wyniki „2 orły” i „3 orły” nie są tak samo prawdopodobne.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
W szufladzie są 4 czarne i 6 białych skarpetek. Wyjmujemy dwie bez patrzenia. Jakie jest prawdopodobieństwo, że będą tego samego koloru?

**Rozwiązanie.** Pierwszą wybieramy na 10 sposobów, drugą na 9: razem 90. Dwie czarne: 4 · 3 = 12, dwie białe: 6 · 5 = 30. P = 42/90 = **7/15**.

**Punktacja:** 1 pkt za 90, 2 pkt za 42, 1 pkt za skrócenie. **Pułapka:** po wyjęciu pierwszej skarpetki zostaje ich 9, a nie 10.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Średnia pięciu różnych liczb naturalnych dodatnich to 6. Jaka może być największa z nich?

**Rozwiązanie.** Suma to 30. Żeby jedna była jak największa, pozostałe muszą być najmniejsze: 1 + 2 + 3 + 4 = 10. Zostaje **20**.

**Punktacja:** 1 pkt za sumę, 1 pkt za pomysł, 1 pkt za wynik. **Pułapka:** liczby mają być różne, więc nie 1, 1, 1, 1.
:::

## 8 | Test {#test}

::: test
? Średnia liczb 4, 8, 9 i 11 to
+ 8
- 8,5
- 9
- 32
! 32 : 4. Mediana wynosi 8,5, ale pytanie dotyczy średniej.
? Rzucamy kostką. Prawdopodobieństwo liczby pierwszej to
+ 1/2
- 1/3
- 2/3
- 1/6
! Pierwsze to 2, 3 i 5. Jedynka nie jest liczbą pierwszą.
? Z liczb 5, 7, 9, 11, 13 usunięto 9. Średnia
+ nie zmieniła się
- wzrosła
- zmalała
- zmalała o 9
! Średnia wynosi 9, więc usunięcie dziewiątki jej nie zmienia.
? Dwie kostki: prawdopodobieństwo sumy 12 to
+ 1/36
- 1/12
- 1/11
- 2/36
! Tylko para (6, 6).
? Średnia 5 liczb to 7, a średnia 3 innych to 15. Średnia wszystkich ośmiu to
+ 10
- 11
- 22
- 8
! (35 + 45) : 8 = 10.
:::

## 9 | Słownik {#slownik}

::: slownik
Średnia arytmetyczna :: suma danych podzielona przez ich liczbę
Mediana :: środkowa wartość uporządkowanych danych; przy parzystej liczbie danych średnia dwóch środkowych
Dominanta :: wartość, która występuje najczęściej
Doświadczenie losowe :: doświadczenie, którego wyniku nie da się przewidzieć i które można powtarzać
Zdarzenie losowe :: zbiór wyników, które nas interesują
Wynik sprzyjający :: wynik pasujący do zdarzenia
Prawdopodobieństwo :: liczba wyników sprzyjających podzielona przez liczbę wszystkich, gdy wszystkie są jednakowo możliwe
:::

## 10 | Fiszki {#fiszki}

::: fiszki
Suma, gdy znam średnią | średnia · liczba danych | exam:egzamin
Mediana | środkowa po uporządkowaniu | basic:podstawa
Dodaję liczbę równą średniej | średnia bez zmian | understand:rozumienie
P zdarzenia pewnego | 1 | basic:podstawa
P zdarzenia niemożliwego | 0 | basic:podstawa
Wyniki dwóch kostek | 36 | exam:egzamin
Wyniki trzech monet | 8 | exam:egzamin
Najczęstsza suma dwóch kostek | 7 | understand:rozumienie
Co najmniej jeden raz | wszystkie minus ani razu | extra:konkurs
25% na diagramie kołowym | 90° | exam:egzamin
Karty króli w talii 52 kart | 4, więc P = 1/13 | basic:podstawa
:::

## 11 | Mosty i ciekawostki {#ciekawostki}

**Biologia:** krzyżówka genetyczna to tabela 2 na 2, w której liczysz pasujące pola. **Chemia:** masa atomowa w układzie okresowym to średnia z uwzględnieniem ilości izotopów, tak jak w przykładzie z dwiema grupami.

::: karta extra | Urodziny w klasie
W grupie 23 osób szansa, że dwie mają urodziny tego samego dnia, przekracza połowę. Zaskakuje, bo liczą się wszystkie pary, a jest ich aż 253.
:::

::: karta extra | List dwóch matematyków
Rachunek prawdopodobieństwa rozwinął się między innymi z listów Pascala i Fermata z 1654 roku. Zastanawiali się, jak sprawiedliwie podzielić stawkę w przerwanej grze.
:::

::: karta extra | Średnia rodzina
Gdy statystyka podaje, że w rodzinie jest 1,4 dziecka, nikt nie ma czterech dziesiątych dziecka. Średnia nie musi być możliwym wynikiem.
:::

## 12 | Źródła {#zrodla}

- ZPE: „Prawdopodobieństwo zdarzenia losowego” (DuzPBrfYG), „Obliczanie prawdopodobieństwa w prostych sytuacjach losowych” (D1GRvvSK1), „Proste doświadczenia losowe” (Dq0iXGwN9). Wyniki wyszukiwania 2026-12-22.
- Przykład z diagramem i usuwaniem liczby: typy zadań 1 i 8 z próbnego egzaminu CKE, grudzień 2026.

## LOG ZMIAN — 2026-12-22

Nowa lekcja. Klocki `sred-poziom`, `losuj-kostki` (plik `mat_liczby.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
