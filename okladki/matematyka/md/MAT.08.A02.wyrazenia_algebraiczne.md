---
kod: MAT-A02
tytul: Wyrażenia algebraiczne od zera
lead: Litera to pudełko na liczbę, której jeszcze nie znasz. Zobaczysz, jak zapisać nią zdanie z zadania, jak skrócić długi zapis i jak nie zgubić minusa przed nawiasem.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: klasy VII–VIII dział III (tworzenie wyrażeń) i IV (przekształcanie, mnożenie sumy przez jednomian), dział VI (przekształcanie prostych wzorów); konkurs: wzorki i sztuczki z liczbami
powiazania: mnożenie nawiasów (MAT-A01), równania (MAT-R01), tłumacz zadań (MAT-R02), uzasadnij (MAT-R03)
poziom: E8 + konkurs
wymaga: działania na liczbach ujemnych i ułamkach, kolejność działań
opis: Zapisywanie zależności literami, wartość liczbowa, wyrazy podobne, minus przed nawiasem, mnożenie przez liczbę i jednomian, wyłączanie przed nawias, przekształcanie wzorów
zrodla: podstawa programowa i ZPE (mapa ZPE), zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja A02
---

::: minimum | Muszę umieć — 8 punktów
1. Zapisać zdanie literami: „o 5 mniej niż x” to x − 5, „5 razy mniej niż x” to x : 5.
2. 3x znaczy 3 · x, a x² znaczy x · x.
3. Obliczyć **wartość**: wstawić liczbę za literę, ujemną w nawiasie.
4. Dodawać tylko **wyrazy podobne**: 2x + 3x = 5x, ale 2x + 3 zostaje.
5. Minus przed nawiasem zmienia **wszystkie** znaki w środku.
6. Liczba przed nawiasem mnoży **każdy** wyraz w środku.
7. Wyłączyć wspólny czynnik przed nawias: 6x + 9 = 3(2x + 3).
8. Wyznaczyć ze wzoru wskazaną literę, np. a z P = a · h.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **wyrażenie algebraiczne** | liczby i litery połączone działaniami | 4x + 7 |
| **jednomian** | jeden kawałek: liczba, litera albo ich iloczyn | 5x, −2ab, 7 |
| **współczynnik** | liczba stojąca przy literach | w −2ab to −2 |
| **suma algebraiczna** | kilka jednomianów dodanych do siebie | 3x − 2y + 1 |
| **wyrazy podobne** | mają dokładnie te same litery w tych samych potęgach | 2x i −7x |
| **redukcja** | połączenie wyrazów podobnych w jeden | 2x − 7x = −5x |

Umowa: znak mnożenia przed literą i nawiasem pomijamy. Zamiast 1x piszemy x, zamiast −1x piszemy −x.

## Przypomnienie {#przypomnienie}

1) Ile to 5 − 8? 2) Ile to −3 · (−4)? 3) Ile to 2 + 3 · 4?

::: odp | Sprawdź
1) −3. 2) 12. 3) 14, bo mnożenie jest pierwsze.
:::

## 1 | Wykład — litera zamiast liczby {#wyklad}

Bilet do kina kosztuje 24 zł. Za 2 osoby zapłacisz 2 · 24, za 5 osób 5 · 24. Zamiast pisać osobny rachunek dla każdej liczby osób, wystarczy jeden zapis: **24 · n**, gdzie n to liczba osób. Litera jest jak puste pudełko z etykietą. Gdy się dowiesz, ile osób idzie, włożysz do pudełka liczbę i policzysz.

Wyrażenie algebraiczne to więc **przepis na rachunek**. 24n + 10 mówi: weź liczbę osób, pomnóż przez 24, dodaj 10 za popcorn. Nie jest równaniem, nie ma w nim znaku „=” i niczego się z niego nie „rozwiązuje”. Można je zapisać krócej albo obliczyć jego wartość.

### Zdania i zapisy

| Zdanie | Zapis | Pułapka |
|---|---|---|
| o 5 więcej niż x | x + 5 | |
| o 5 mniej niż x | x − 5 | nie 5 − x |
| 5 razy mniej niż x | x : 5 | „razy” to nie „o” |
| połowa sumy x i 6 | (x + 6) : 2 | nawias, bo najpierw suma |
| suma połowy x i liczby 6 | x : 2 + 6 | bez nawiasu |
| kwadrat sumy x i 3 | (x + 3)² | |
| suma kwadratów x i 3 | x² + 3² | |
| cena x po obniżce o 20% | 0,8x | nie x − 20 |

::: karta understand | W skrócie — ostatnie działanie nadaje nazwę
„Połowa sumy” to **połowa**, więc dzielenie wykonuje się na końcu. „Suma połowy i szóstki” to **suma**, więc na końcu jest dodawanie. Pierwsze słowo w zdaniu mówi, co robisz jako ostatnie.
:::

## 2 | Wzorek, który rośnie {#wzorek}

Z zapałek układasz rząd kwadratów. Na pierwszy potrzeba 4, na każdy następny tylko 3, bo jeden bok jest wspólny. Ile zapałek zużyjesz na 50 kwadratów? Nie musisz ich układać.

@klocek wyr-wzorek {w="kwadraty" n="3"} | Co się powtarza, a co jest na początku?
@opis Rząd kwadratów z zapałek: pierwsza zapałka pomarańczowa, dalej po trzy niebieskie na każdy kwadrat. Drugi wzorek to rząd trójkątów (pierwsza zapałka i po dwie), trzeci to złączone stoliki z krzesłami (po dwa niebieskie przy stoliku i dwa pomarańczowe na końcach). Suwak zmienia liczbę części od 1 do 8. Pod rysunkiem wyrażenie 3n + 1, 2n + 1 lub 2n + 2 i wynik dla ustawionego n. Wniosek: część powtarzana mnoży się przez n, a początek dodaje się raz.

Część niebieska powtarza się n razy: 3n. Pomarańczowa zapałka jest jedna. Razem **3n + 1**. Dla 50 kwadratów: 3 · 50 + 1 = **151**.

## 3 | Wartość wyrażenia {#wartosc}

Oblicz x² − 4x dla x = −3.

1. Wstaw liczbę **w nawiasie**: (−3)² − 4 · (−3).
2. Najpierw potęga: 9.
3. Potem mnożenie: 4 · (−3) = −12.
4. Na końcu odejmowanie: 9 − (−12) = 9 + 12 = **21**.

::: karta warning | Bez nawiasu wychodzi inny wynik
Zapis −3² to −9, bo kwadrat dotyczy samej trójki. Zapis (−3)² to 9. Dlatego liczbę ujemną zawsze wstawiaj w nawiasie.
:::

## 4 | Wykład — wyrazy podobne {#podobne}

Masz 2 jabłka i 3 gruszki, dokładasz jabłko i gruszkę. Powiesz „3 jabłka i 4 gruszki”, a nie „7 jabłkogruszek”. Z literami jest tak samo. Długa płytka to x, mała to 1. Długie zbierasz z długimi, małe z małymi. Nie da się ich pomieszać, bo mają różne rozmiary, a rozmiaru x jeszcze nawet nie znasz.

@klocek wyr-plytki {z="a" x="4"} | Posegreguj płytki
@opis W pętli, tam i z powrotem: długie niebieskie płytki oznaczają x, małe pomarańczowe kwadraty oznaczają 1. Na początku stoją w kolejności z zapisu, na przykład 2x + 3 + x + 1, potem przesuwają się: wszystkie x na lewo, wszystkie jedynki na prawo, i pojawia się 3x + 4. Trzy zapisy do wyboru; suwak zmienia długość płytki x od 1 do 6. Pod rysunkiem wartość przed i po, zawsze taka sama. Wniosek: redukcja skraca zapis, a nie zmienia wartości.

2x + 3 + x + 1 = **3x + 4**

Znak stojący **przed** wyrazem należy do tego wyrazu i wędruje razem z nim:

5a − 2b − 3a + 6b = 5a − 3a − 2b + 6b = **2a + 4b**

| Podobne | Niepodobne |
|---|---|
| 4x i −x | 4x i 4 |
| 2ab i 5ba | 2ab i 2a |
| x² i 3x² | x² i x |

::: karta warning | 3x + 4 to już koniec
Nie zamieniaj 3x + 4 na 7x. Sprawdź dla x = 1: 3 + 4 = 7 i 7 · 1 = 7, zgadza się przypadkiem. Dla x = 2: 6 + 4 = 10, a 7 · 2 = 14. Nie zgadza się.
:::

## 5 | Wykład — minus przed nawiasem {#minus}

Masz x złotych w portfelu. Kupujesz rzecz za 8 zł, ale dostajesz 3 zł zniżki. Wydasz więc 8 − 3, a zostanie ci x − (8 − 3). Policz inaczej: najpierw oddajesz 8, potem odzyskujesz 3. Zostaje x − 8 **+ 3**. Oba sposoby opisują te same zakupy:

x − (8 − 3) = x − 8 + 3

Odejmowanie zniżki działa jak dodawanie. Dlatego **minus przed nawiasem odwraca każdy znak w środku**. Plus przed nawiasem niczego nie zmienia.

- 7x − (2x − 5) = 7x − 2x + 5 = **5x + 5**
- 7x + (2x − 5) = 7x + 2x − 5 = **9x − 5**

**Liczba przed nawiasem** mnoży każdy wyraz. Trzy zestawy „zeszyt i dwa długopisy” to trzy zeszyty i **sześć** długopisów:

3(z + 2d) = 3z + 6d

Gdy liczba jest ujemna, zmienia też znaki:

−2(x − 4) = −2x + 8

Tak samo działa jednomian: 3x(x + 5) = 3x² + 15x. Mnożenie dwóch nawiasów pokazuje na rysunkach lekcja A01.

### Przykład krok po kroku

Uprość 3(2x − 1) − 2(x − 5).

1. Pierwszy nawias: 3 · 2x − 3 · 1 = 6x − 3.
2. Drugi nawias, razem z minusem: −2 · x = −2x oraz −2 · (−5) = **+10**.
3. Całość: 6x − 3 − 2x + 10.
4. Wyrazy podobne: **4x + 7**.
5. Kontrola dla x = 1: początek 3 · 1 − 2 · (−4) = 3 + 8 = 11, koniec 4 + 7 = 11 ✓.

::: karta understand | W skrócie — kontrola jedną liczbą
Po każdym uproszczeniu wstaw małą liczbę, na przykład 2, do początku i do końca. Różne wyniki oznaczają błąd. Unikaj 0 i 1, bo przy nich pomyłki czasem się ukrywają.
:::

## 6 | W drugą stronę: przed nawias {#przed-nawias}

Wyłączanie to mnożenie od tyłu. Szukasz największej liczby i liter, które dzielą każdy wyraz.

- 6x + 9 = 3 · 2x + 3 · 3 = **3(2x + 3)**
- 10x² − 5x = 5x · 2x − 5x · 1 = **5x(2x − 1)**

W drugim przykładzie po wyłączeniu 5x z wyrazu 5x zostaje **1**, a nie puste miejsce. To przydaje się w zadaniach „uzasadnij, że liczba dzieli się przez…”.

## 7 | Przekształcanie wzorów {#wzory}

Wzór to też wyrażenie. Czasem trzeba wyliczyć z niego inną literę. Robisz to samo z obu stron, tak jak w równaniu, aż szukana litera zostanie sama.

- P = a · h, szukam h: dzielę obie strony przez a, więc **h = P : a**.
- O = 2a + 2b, szukam a: odejmuję 2b, potem dzielę przez 2, więc **a = (O − 2b) : 2**.
- v = s : t, szukam s: mnożę przez t, więc **s = v · t**.

::: karta understand | Gdy litery przeszkadzają
Wstaw na chwilę liczby. Skoro z 20 = 5 · h dostajesz h = 20 : 5, to z P = a · h dostajesz h = P : a. Droga jest identyczna.
:::

## 8 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| 3x + 4 = 7x | 3x + 4 | To nie są wyrazy podobne. |
| x + x = x² | 2x | Dwa razy x, a nie x razy x. |
| 7x − (2x − 5) = 5x − 5 | 5x + 5 | Minus zmienia też drugi znak. |
| 3(x + 2) = 3x + 2 | 3x + 6 | Trójka mnoży każdy wyraz. |
| 2x · 3x = 6x | 6x² | Litery też się mnożą. |
| „o 5 mniej niż x” to 5 − x | x − 5 | Odejmujesz od x. |
| dla x = −2: x² = −4 | 4 | (−2)² = (−2) · (−2). |
:::

::: mity
Każde wyrażenie trzeba rozwiązać i znaleźć x. || Rozwiązuje się równania. Wyrażenie się upraszcza albo oblicza.
Litera oznacza przedmiot, np. d to długopis. || Litera oznacza liczbę: cenę długopisu albo liczbę długopisów.
:::

## 9 | Mapa pojęć {#mapa}

::: drzewo
- Wyrażenie algebraiczne
  - zapisz
    - o ile: + i −
    - ile razy: · i :
    - ostatnie działanie nadaje nazwę
  - oblicz wartość
    - ujemną w nawiasie
  - uprość
    - minus przed nawiasem zmienia znaki
    - liczba mnoży każdy wyraz
    - zbierz wyrazy podobne
  - odwróć
    - wyłącz przed nawias
    - wyznacz literę ze wzoru
:::

## 10 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Bilet normalny kosztuje n zł, a ulgowy jest o 8 zł tańszy. Ile złotych kosztują 3 bilety normalne i 2 ulgowe?

- A. 5n − 8
- B. 5n − 16
- C. 5n + 16
- D. n − 16
:::
::: odp | Rozwiązanie
**B.** 3n + 2(n − 8) = 3n + 2n − 16 = 5n − 16. W odpowiedzi A zniżkę policzono tylko raz.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. Wyrażenie −(x − 4) jest równe −x + 4.
2. Wyrażenie 3x · 2x jest równe 6x.
:::
::: odp | Rozwiązanie
1. **Prawda.** Minus zmienia oba znaki.
2. **Fałsz.** 3x · 2x = 6x².
:::

::: karta exam | Zadanie 3 (0–2)
Uprość wyrażenie 2(3x − 1) − (4x − 5) i oblicz jego wartość dla x = −1,5.
:::
::: odp | Rozwiązanie i punktacja
6x − 2 − 4x + 5 = 2x + 3. Dla x = −1,5: 2 · (−1,5) + 3 = **0**.
**1 pkt** za uproszczenie, **1 pkt** za wartość.
:::

::: karta exam | Zadanie 4 (0–2)
Jeden bok prostokąta ma x cm, a drugi jest o 4 cm dłuższy niż podwojony pierwszy. Zapisz obwód w najprostszej postaci i oblicz pole, gdy obwód wynosi 50 cm.
:::
::: odp | Rozwiązanie i punktacja
Drugi bok: 2x + 4. Obwód: 2(x + 2x + 4) = **6x + 8**. 6x + 8 = 50, więc x = 7. Boki 7 cm i 18 cm, pole **126 cm²**.
**1 pkt** za obwód, **1 pkt** za pole.
:::

::: karta exam | Zadanie 5 (0–2)
Z zapałek ułożono rząd kwadratów stykających się bokami (na n kwadratów potrzeba 3n + 1 zapałek). Ile najwięcej kwadratów ułożysz ze 100 zapałek, a ile z 90?
:::
::: odp | Rozwiązanie i punktacja
3n + 1 = 100, więc n = **33**, bez reszty. Dla 90: 3n + 1 = 90 daje 3n = 89, więc n = **29** i zostają 2 zapałki (3 · 29 + 1 = 88).
**1 pkt** za każdą odpowiedź z rachunkiem.
:::

## 11 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Pomyśl liczbę. Dodaj 3, pomnóż przez 2, dodaj 4, podziel przez 2 i odejmij pomyślaną liczbę. Dlaczego zawsze wychodzi 5?

**Rozwiązanie.** n → n + 3 → 2n + 6 → 2n + 10 → n + 5 → **5**. Pomyślana liczba znika.

**Punktacja:** 1 pkt za oznaczenie, 1 pkt za kolejne kroki, 1 pkt za wniosek. **Pułapka:** 2(n + 3) to 2n + 6, a nie 2n + 3.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
Kwadratowy basen o boku n kafelków otoczono ramką szerokości jednego kafelka. Ola policzyła kafelki ramki jako 4(n + 1), a Jan jako (n + 2)² − n². Czy oboje mają rację? Jak każde z nich liczyło?

**Rozwiązanie.** (n + 2)² − n² = n² + 4n + 4 − n² = 4n + 4 = 4(n + 1). **Oboje mają rację.** Jan odjął basen od dużego kwadratu. Ola podzieliła ramkę na 4 jednakowe paski po n + 1 kafelków, każdy z jednym rogiem.

**Punktacja:** 2 pkt za równość, po 1 pkt za opis metody. **Pułapka:** 4(n + 2) liczy rogi dwa razy.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Ze wzoru na pole trapezu P = (a + b) · h : 2 wyznacz a. Oblicz a dla P = 36, h = 6, b = 7.

**Rozwiązanie.** 2P = (a + b) · h, więc a + b = 2P : h, czyli **a = 2P : h − b**. Dla danych: 72 : 6 − 7 = **5**.

**Punktacja:** 1 pkt za usunięcie dzielenia przez 2, 1 pkt za wzór, 1 pkt za wynik. **Pułapka:** odejmowanie b przed podzieleniem przez h.
:::

## 12 | Test {#test}

::: test
? Połowa różnicy liczb a i 4 to
+ (a − 4) : 2
- a : 2 − 4
- a − 4 : 2
- 2(a − 4)
! Najpierw różnica, więc potrzebny jest nawias.
? 5x − (3 − 2x) równa się
+ 7x − 3
- 3x − 3
- 7x + 3
- 3x + 3
! Minus zmienia 3 na −3, a −2x na +2x.
? Wartość 2a² dla a = −3 to
+ 18
- 36
- −18
- −12
! Najpierw potęga: 9, potem razy 2.
? Które wyrazy są podobne do 4xy?
+ −yx
- 4x
- 4x²y
- 4
! Kolejność liter w mnożeniu nie ma znaczenia.
? 12a + 8 po wyłączeniu największego wspólnego czynnika to
+ 4(3a + 2)
- 2(6a + 4)
- 4(3a + 8)
- 20a
! 2(6a + 4) jest równe, ale czynnik nie jest największy.
:::

## 13 | Słownik {#slownik}

::: slownik
Wyrażenie algebraiczne :: liczby i litery połączone znakami działań
Zmienna :: litera, za którą można wstawić liczbę
Jednomian :: liczba, litera albo iloczyn liczb i liter
Współczynnik :: liczba stojąca przy literach w jednomianie
Suma algebraiczna :: suma jednomianów
Wyrazy podobne :: wyrazy z tymi samymi literami w tych samych potęgach
Redukcja wyrazów podobnych :: zastąpienie wyrazów podobnych jednym
Wartość wyrażenia :: wynik po wstawieniu liczb za litery
Wyłączanie przed nawias :: zapisanie sumy jako iloczynu ze wspólnym czynnikiem
:::

## 14 | Fiszki {#fiszki}

::: fiszki
o 7 mniej niż x | x − 7 | basic:podstawa
7 razy mniej niż x | x : 7 | basic:podstawa
x + x | 2x | basic:podstawa
x · x | x² | basic:podstawa
4x − x | 3x | exam:pułapka
−(a − b) | −a + b | exam:egzamin
2(x + 5) | 2x + 10 | basic:podstawa
−3(x − 2) | −3x + 6 | exam:egzamin
2x · 5x | 10x² | exam:egzamin
Cena x po podwyżce o 10% | 1,1x | exam:egzamin
Jak sprawdzić uproszczenie | wstawić liczbę do początku i końca | understand:rozumienie
Czy 3x + 4 da się skrócić | nie | exam:pułapka
:::

## 15 | Mosty i ciekawostki {#ciekawostki}

**Fizyka:** v = s : t, F = m · g to wyrażenia, w których litery mają jednostki. **Informatyka:** arkusz kalkulacyjny liczy wartość wyrażenia, a litera to adres komórki. **Chemia:** masa cząsteczkowa CₙH₂ₙ₊₂ to 12n + 2n + 2 = 14n + 2.

::: karta extra | Skąd słowo „algebra”
Pochodzi od arabskiego *al-dżabr* z tytułu książki, którą około 820 roku napisał w Bagdadzie Al-Chuwarizmi. Od jego nazwiska pochodzi słowo „algorytm”. On sam nie używał liter: wszystko opisywał zdaniami.
:::

::: karta extra | Litery przyszły późno
Systematycznie zaczął ich używać François Viète pod koniec XVI wieku. Zwyczaj, by niewiadomą oznaczać przez x, upowszechnił Kartezjusz w XVII wieku.
:::

::: karta extra | Dlaczego działa „sztuczka z urodzinami”
Pomnóż miesiąc urodzenia przez 100 i dodaj dzień. Dla 14 lipca wychodzi 700 + 14 = 714 i od razu widać siódmy miesiąc i czternasty dzień. Zapis 100m + d trzyma miesiąc i dzień w osobnych cyfrach. Tak samo 10a + b zapisuje liczbę dwucyfrową.
:::

## 16 | Źródła {#zrodla}

- ZPE: „Jednomiany i sumy algebraiczne”, „Przed egzaminem: wyrażenia algebraiczne” (adresy w `matematyka/plany/MAPA_ZPE.md`; wyniki wyszukiwania, nie pobrano całości).
- Podstawa programowa matematyki, klasy VII–VIII, działy III, IV i VI: zpe.gov.pl (pobrano streszczenie działów).
- Ciekawostki z wiedzy ogólnej, do potwierdzenia w W1.

## LOG ZMIAN — 2026-12-22

Nowa lekcja: kurs zaczynał algebrę od mnożenia nawiasów (A01) bez wyrażeń od zera. Klocki `wyr-plytki` i `wyr-wzorek` (plik `mat_wyrazenia.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
