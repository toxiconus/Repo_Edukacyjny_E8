---
kod: MAT-S02
tytul: Zliczanie możliwości: wypisz, uporządkuj, policz
lead: Ile strojów, ile kodów, ile meczów? Nie zgaduj i nie szukaj wzoru. Zrób porządną listę, a wzór pojawi się sam.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: klasy VII–VIII dział XII (wyznaczanie zbiorów obiektów i zliczanie, proste doświadczenia losowe); konkurs: warunki, trasy, przekątne
powiazania: średnia i prawdopodobieństwo (MAT-S01), podzielność (MAT-L02), próbny egzamin zad. 16 (MAT-E01)
poziom: E8 + konkurs
wymaga: budowa liczby (cyfra jedności, dziesiątek)
opis: Systematyczne wypisywanie, drzewko możliwości, mnożenie możliwości, liczby i kody z warunkiem, każdy z każdym, związek z prawdopodobieństwem
zrodla: podstawa programowa i ZPE (mapa ZPE), zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja S02
---

::: minimum | Muszę umieć — 6 punktów
1. Wypisać wszystkie możliwości **po kolei**, bez pomijania i powtarzania.
2. Narysować drzewko i policzyć jego końce.
3. Kolejne wybory się **mnożą**: 3 koszulki i 2 pary spodni to 6 strojów.
4. Liczba nie zaczyna się od **zera**.
5. Sprawdzić, czy cyfry **mogą się powtarzać**.
6. „Każdy z każdym”: każdą parę liczę **raz**, a nie dwa razy.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **możliwość** | jeden konkretny przypadek | czerwona koszulka i dżinsy |
| **drzewko** | rysunek, w którym każdy wybór to rozgałęzienie | 3 gałęzie, z każdej po 2 |
| **bez powtórek** | użytej cyfry nie wolno wziąć drugi raz | 12, 21, ale nie 11 |
| **kolejność ważna** | zamiana miejsc daje coś innego | kod 12 i kod 21 |
| **kolejność nieważna** | zamiana niczego nie zmienia | para Ala i Ola |
| **warunek** | dodatkowe wymaganie | „liczba parzysta” |

## Przypomnienie {#przypomnienie}

1) Ile jest wszystkich cyfr? 2) Jaka jest najmniejsza liczba trzycyfrowa? 3) Po czym poznasz liczbę parzystą?

::: odp | Sprawdź
1) Dziesięć: od 0 do 9. 2) 100. 3) Po ostatniej cyfrze: 0, 2, 4, 6 albo 8.
:::

## 1 | Wykład — porządna lista {#lista}

Z cyfr 1, 2, 3 układasz liczby dwucyfrowe, a cyfry się nie powtarzają. Możesz pisać, co przyjdzie do głowy: 12, 31, 23… Czy to już wszystkie? Nie wiesz. Dlatego potrzebny jest **porządek**.

Ustal pierwszą cyfrę i nie ruszaj jej, dopóki nie skończysz z drugą:

- zaczynam od 1: 12, 13
- zaczynam od 2: 21, 23
- zaczynam od 3: 31, 32

Trzy wiersze po dwie liczby, razem **6**. Taka lista ma dwie zalety. Widzisz, że niczego nie brakuje. I widzisz **wzór**: każdy wiersz ma tyle samo, więc zamiast liczyć po jednej, mnożysz 3 · 2.

@klocek zl-kod {c="1234" d="2" p="0" w="nic"} | Zmień zasady i zobacz listę
@opis Cztery grupy przycisków: zestaw cyfr (1–4 albo 0–3), długość (dwu- lub trzycyfrowe), powtórki (bez albo z nimi) i warunek (wszystkie albo tylko parzyste). Pod spodem pełna lista liczb w grupach według pierwszej cyfry, i rachunek, np. 4 · 3 = 12. Wniosek: porządek w wierszach prowadzi do mnożenia; zero na początku odpada, a bez powtórek wybór maleje.

## 2 | Wykład — drzewko i mnożenie {#drzewko}

Masz 3 koszulki, 2 pary spodni i 2 pary butów. Wybierasz po jednej rzeczy z każdego rodzaju. Z każdej z trzech koszulek wychodzą 2 gałęzie ze spodniami, a z każdej z nich 2 gałęzie z butami.

@klocek zl-drzewo {a="3" b="2" c="2"} | Ile strojów?
@opis Drzewko rosnące w dół: od czarnego punktu odchodzą niebieskie gałęzie koszulek, z każdej pomarańczowe gałęzie spodni, z nich fioletowe gałęzie butów. Suwaki zmieniają liczbę koszulek i spodni (1–4) oraz butów (1–3). Pod rysunkiem iloczyn trzech liczb równy liczbie końców drzewka. Wniosek: każdy koniec to jeden strój, a liczba strojów to iloczyn liczb wyborów.

3 · 2 · 2 = **12** strojów. Mnożysz, bo **każda** możliwość z jednego poziomu łączy się z **każdą** z następnego.

::: karta understand | W skrócie — mnożyć czy dodawać
Wybierasz koszulkę **i** spodnie: mnożysz. Wybierasz na deser jedno ciastko z 4 rodzajów **albo** jedną z 3 gałek lodów: dodajesz, masz 7 możliwości. „I” mnoży, „albo” dodaje.
:::

## 3 | Liczby z warunkiem {#warunek}

Ustaw okienka na cyfry i w każdym zapisz, ile masz możliwości. Zacznij od okienka z **najostrzejszym warunkiem**.

*Przykład 1.* Ile jest wszystkich liczb trzycyfrowych? Setki: 9 możliwości (bez zera), dziesiątki: 10, jedności: 10. Razem 9 · 10 · 10 = **900**.

*Przykład 2.* Ile jest liczb dwucyfrowych parzystych? Dziesiątki: 9, jedności: 5 (0, 2, 4, 6, 8). Razem 9 · 5 = **45**.

*Przykład 3.* Ile jest liczb dwucyfrowych o sumie cyfr 5? Tu okienka nie pomagają, bo druga cyfra zależy od pierwszej. Wypisz: 14, 23, 32, 41, 50. Jest ich **5**.

::: karta warning | Mnożenie tylko przy równych wierszach
Gdy wiersze listy mają różną długość, nie mnożysz, tylko dodajesz długości wierszy. Dlatego najpierw zawsze wypisz dwa pierwsze wiersze i porównaj.
:::

## 4 | Każdy z każdym {#pary}

Pięć osób wita się uściskiem dłoni. Pierwsza podaje rękę czterem. Druga już wymieniła uścisk z pierwszą, więc zostają jej trzy osoby. Trzeciej dwie, czwartej jedna, a piąta zdążyła przywitać się ze wszystkimi. Razem 4 + 3 + 2 + 1 = **10**.

@klocek zl-pary {n="5"} | Dorysuj uściski
@opis Punkty na okręgu to osoby, od 3 do 9, ustawiane suwakiem. W pętli kolejne osoby dorysowują linie swoim kolorem tylko do tych, z którymi jeszcze nie są połączone. Pod spodem rośnie suma, na końcu 4 + 3 + 2 + 1 = 10 i krótszy rachunek 5 · 4 : 2. Wniosek: każda linia to jedna para, więc iloczyn dzieli się przez 2.

Krótsza droga: każda z 5 osób ma 4 partnerów, czyli 5 · 4 = 20. Ale każdy uścisk policzyliśmy **dwa razy**, raz u każdej z osób. Dlatego 20 : 2 = 10.

Tak samo liczysz mecze, gdy każda drużyna gra z każdą **jeden raz**, i odcinki łączące punkty. Gdy grają mecz i rewanż, nie dzielisz przez 2.

## 5 | Od zliczania do prawdopodobieństwa {#prawdopodobienstwo}

Prawdopodobieństwo to ułamek: **pasujące możliwości przez wszystkie**. Oba zliczenia robisz tą samą metodą.

*Przykład.* Losujemy jedną liczbę dwucyfrową. Jakie jest prawdopodobieństwo, że suma jej cyfr to 5? Pasuje 5 liczb, wszystkich jest 90 (od 10 do 99). Wynik: 5/90 = **1/18**.

::: karta warning | Ile jest liczb od 10 do 99
Nie 89, tylko **90**. Od ostatniej odejmujesz pierwszą i **dodajesz 1**: 99 − 10 + 1. Sprawdź na małych: od 3 do 5 są trzy liczby, a 5 − 3 = 2.
:::

## 6 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| 3 koszulki i 2 pary spodni: 5 strojów | 6 | Każda koszulka pasuje do każdych spodni. |
| Liczb dwucyfrowych jest 100 | 90 | Od 10 do 99. |
| Z cyfr 0, 1, 2 bez powtórek: 01 to liczba | nie | Liczba nie zaczyna się od zera. |
| 6 drużyn każda z każdą: 30 meczów | 15 | Parę policzono dwa razy. |
| Kod 12 i 21 to to samo | różne | W kodzie kolejność jest ważna. |
| Lista „z głowy”: 11 wyników | porządek według pierwszej cyfry | Bez porządku coś umyka. |
:::

::: mity
Do zliczania potrzebne są trudne wzory. || Na egzaminie wystarcza lista, drzewko i mnożenie.
Wypisywanie to rozwiązanie dla słabszych. || Kompletna, uporządkowana lista daje pełne punkty.
:::

## 7 | Mapa pojęć {#mapa}

::: drzewo
- Ile możliwości?
  - mało i z warunkiem
    - uporządkowana lista
  - wybór po wyborze
    - drzewko
    - „i”: mnożę
    - „albo”: dodaję
  - liczby i kody
    - czy zero może być pierwsze
    - czy cyfry się powtarzają
    - najostrzejszy warunek pierwszy
  - pary
    - kolejność nieważna: dzielę przez 2
  - prawdopodobieństwo
    - pasujące przez wszystkie
:::

## 8 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
W stołówce są 2 zupy, 4 drugie dania i 3 napoje. Ile różnych zestawów złożonych z zupy, drugiego dania i napoju można wybrać?

- A. 9
- B. 14
- C. 24
- D. 12
:::
::: odp | Rozwiązanie
**C.** 2 · 4 · 3 = 24. Odpowiedź A to dodawanie zamiast mnożenia.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. Wszystkich liczb trzycyfrowych jest 900.
2. Liczb dwucyfrowych podzielnych przez 5 jest 20.
:::
::: odp | Rozwiązanie
1. **Prawda.** 999 − 100 + 1 = 900.
2. **Fałsz.** Dziesiątki: 9 możliwości, jedności: 0 albo 5. Razem 18.
:::

::: karta exam | Zadanie 3 (0–2)
Ile jest liczb dwucyfrowych, w których cyfra dziesiątek jest większa od cyfry jedności? Zapisz sposób liczenia.
:::
::: odp | Rozwiązanie i punktacja
Na 1 zaczyna się jedna taka liczba (10), na 2 dwie (20, 21), …, na 9 dziewięć. 1 + 2 + … + 9 = **45**.
**1 pkt** za uporządkowany sposób, **1 pkt** za wynik.
:::

::: karta exam | Zadanie 4 (0–2)
W turnieju gra 6 drużyn, każda z każdą jeden raz. Za organizację jednego meczu płaci się 80 zł. Ile kosztuje cały turniej?
:::
::: odp | Rozwiązanie i punktacja
Mecze: 6 · 5 : 2 = 15. Koszt: 15 · 80 = **1200 zł**.
**1 pkt** za liczbę meczów, **1 pkt** za koszt.
:::

::: karta exam | Zadanie 5 (0–3)
Trzycyfrowy kod składa się z cyfr 0, 5 i 8, które mogą się powtarzać. Ile jest takich kodów? Ile z nich zawiera co najmniej jedną piątkę? Jakie jest prawdopodobieństwo, że losowy kod zawiera piątkę?
:::
::: odp | Rozwiązanie i punktacja
To **kod**, więc może zaczynać się od zera: 3 · 3 · 3 = 27. Bez piątki: 2 · 2 · 2 = 8, więc z piątką 27 − 8 = 19. Prawdopodobieństwo **19/27**.
**1 pkt** za 27, **1 pkt** za 19, **1 pkt** za ułamek.
:::

## 9 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (4 pkt) | konkurs
Ile jest liczb trzycyfrowych podzielnych przez 5 o trzech różnych cyfrach?

**Rozwiązanie.** Najostrzejszy warunek ma cyfra jedności. Kończy się na 0: setki 9, dziesiątki 8, razem 72. Kończy się na 5: setki 8 (bez 0 i 5), dziesiątki 8 (bez dwóch użytych, ale z zerem), razem 64. Suma: **136**.

**Punktacja:** 1 pkt za podział na przypadki, po 1 pkt za każdy, 1 pkt za sumę. **Pułapka:** jeden wspólny rachunek dla 0 i 5 daje zły wynik, bo zero nie może być na początku.
:::

::: adv | Zadanie K2 (3 pkt) | konkurs
Chodzisz po ulicach tworzących kratkę. Dom jest 3 przecznice na wschód i 2 na północ od szkoły. Idziesz tylko na wschód albo na północ. Ile jest różnych tras?

**Rozwiązanie.** Na każdym skrzyżowaniu wpisz, iloma drogami da się tam dojść: suma liczby z lewej i z dołu. W dolnym rzędzie same jedynki, w drugim 1, 2, 3, 4, w trzecim 1, 3, 6, **10**.

**Punktacja:** 2 pkt za metodę, 1 pkt za wynik. **Pułapka:** 3 · 2 = 6 liczy kratki, a nie trasy.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Ile przekątnych ma dwunastokąt wypukły?

**Rozwiązanie.** Wszystkich odcinków łączących 12 wierzchołków jest 12 · 11 : 2 = 66. Dwanaście z nich to boki. Zostaje 66 − 12 = **54**.

**Punktacja:** 1 pkt za odcinki, 1 pkt za odjęcie boków, 1 pkt za wynik. **Pułapka:** z jednego wierzchołka wychodzi 9 przekątnych, a 12 · 9 trzeba jeszcze podzielić przez 2.
:::

## 10 | Test {#test}

::: test
? Z cyfr 2, 5, 7 układamy liczby trzycyfrowe bez powtarzania cyfr. Ile ich jest?
+ 6
- 9
- 27
- 3
! 3 · 2 · 1 = 6.
? Z cyfr 0, 1, 2 układamy liczby dwucyfrowe, cyfry mogą się powtarzać. Ile ich jest?
+ 6
- 9
- 4
- 3
! Pierwsza cyfra: 1 albo 2, druga: dowolna z trzech.
? Ile liczb jest od 15 do 40 włącznie?
+ 26
- 25
- 24
- 40
! 40 − 15 + 1 = 26.
? Siedem osób wymienia uściski dłoni, każdy z każdym. Uścisków jest
+ 21
- 42
- 14
- 49
! 7 · 6 : 2 = 21.
? Masz 5 filmów i 2 seriale. Chcesz obejrzeć jedną rzecz: film albo serial. Ile masz możliwości?
+ 7
- 10
- 5
- 2
! „Albo” oznacza dodawanie.
:::

## 11 | Słownik {#slownik}

::: slownik
Drzewko możliwości :: rysunek, w którym każdy kolejny wybór to rozgałęzienie
Mnożenie możliwości :: liczba wyników kolejnych wyborów to iloczyn liczby możliwości w każdym z nich
Bez powtórzeń :: element użyty raz nie może wystąpić ponownie
Kod :: ciąg znaków, w którym kolejność ma znaczenie i zero może być pierwsze
Para :: dwa elementy, w których kolejność nie ma znaczenia
Przekątna wielokąta :: odcinek łączący dwa wierzchołki, które nie leżą obok siebie
Prawdopodobieństwo :: liczba możliwości pasujących podzielona przez liczbę wszystkich, gdy są jednakowo prawdopodobne
:::

## 12 | Fiszki {#fiszki}

::: fiszki
Liczb dwucyfrowych jest | 90 | basic:podstawa
Liczb trzycyfrowych jest | 900 | basic:podstawa
Ile liczb od a do b | b − a + 1 | exam:pułapka
„I” oznacza | mnożenie | understand:rozumienie
„Albo” oznacza | dodawanie | understand:rozumienie
Od którego okienka zacząć | od najostrzejszego warunku | exam:egzamin
Pierwsza cyfra liczby | nie może być zerem | exam:pułapka
Pierwsza cyfra kodu PIN | może być zerem | exam:pułapka
n osób, każdy z każdym | n(n − 1) : 2 | exam:egzamin
Mecz i rewanż | bez dzielenia przez 2 | exam:egzamin
Co najmniej jeden | wszystkie minus żaden | extra:konkurs
Wiersze listy różnej długości | dodaję, nie mnożę | understand:rozumienie
:::

## 13 | Mosty i ciekawostki {#ciekawostki}

**Biologia:** krzyżówka genetyczna to tabela możliwości: 2 gamety razy 2 gamety daje 4 pola. **Informatyka:** hasło z 8 małych liter ma 26⁸ możliwości, a każdy dodany znak mnoży je przez 26. **Chemia:** z 2 aminokwasów można ułożyć 4 różne dipeptydy.

::: karta extra | Dlaczego PIN ma blokadę
Czterocyfrowy PIN ma 10 · 10 · 10 · 10 = 10 000 możliwości. Komputer sprawdziłby je w mgnieniu oka. Dlatego karta blokuje się po kilku błędnych próbach.
:::

::: karta extra | Polskie tablice rejestracyjne
W zwykłym układzie pięciu cyfr mieści się prawie 100 000 aut z jednego powiatu. Gdy numery się kończą, urzędy wprowadzają układy z literami, które mają znacznie więcej możliwości.
:::

::: karta extra | Talia, jakiej nikt nie widział
Talię 52 kart można ułożyć na tyle sposobów, że wynik ma 68 cyfr. Dobrze potasowana talia prawie na pewno ma kolejność, która nie zdarzyła się nigdy wcześniej.
:::

## 14 | Źródła {#zrodla}

- Podstawa programowa matematyki, klasy VII–VIII, dział XII: zpe.gov.pl (pobrano streszczenie działów).
- ZPE: „Kombinatoryka” (szkoła podstawowa), „Reguła dodawania i reguła mnożenia” (adresy w `matematyka/plany/MAPA_ZPE.md`; wyniki wyszukiwania, nie pobrano).
- Ciekawostki z wiedzy ogólnej, do potwierdzenia w W1.

## LOG ZMIAN — 2026-12-22

Nowa lekcja, brakująca część działu XII. Klocki `zl-drzewo`, `zl-kod`, `zl-pary` (plik `mat_zliczanie.js`). Wszystkie wyniki sprawdzone wyliczeniem komputerowym. Do zrobienia: audyt W1.
