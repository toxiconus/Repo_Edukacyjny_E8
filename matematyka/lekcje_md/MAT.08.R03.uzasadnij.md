---
kod: MAT-R03
tytul: Uzasadnij: jak napisać dowód na dwa punkty
lead: Zadanie „uzasadnij” nie pyta o wynik, bo wynik już znasz. Pyta, dlaczego jest tak zawsze. Wystarczą trzy ruchy: oznacz, przekształć, napisz wniosek.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: klasy VII–VIII dział III i IV (wyrażenia algebraiczne), dział VIII (własności figur, cechy przystawania, proste dowody); zadania otwarte egzaminu
powiazania: mnożenie nawiasów (MAT-A01), podzielność (MAT-L02), kąty i wielokąty (MAT-G03), próbny egzamin zad. 19 (MAT-E01)
poziom: E8 + konkurs
wymaga: wyrażenia algebraiczne, suma kątów trójkąta, pola figur
opis: Różnica między przykładem a dowodem, zapis liczb literami, dowody o podzielności, kątach, polach i przystawaniu, uzasadnienie w zadaniu tekstowym, ocenianie rozwiązań
zrodla: informator i zasady oceniania CKE, podstawa programowa, ZPE, zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja R03
---

::: minimum | Muszę umieć — 7 punktów
1. Przykład pokazuje, że coś działa **raz**. Uzasadnienie pokazuje, że działa **zawsze**.
2. Trzy ruchy: **oznacz** literami, **przekształć**, napisz **wniosek**.
3. Zapisuję liczby: parzysta 2n, nieparzysta 2n + 1, kolejne n, n + 1, n + 2, dwucyfrowa 10a + b.
4. „Dzieli się przez 5” znaczy: da się zapisać jako 5 · (liczba całkowita).
5. W geometrii zaczynam od tego, co **pewne**: suma kątów, przystawanie, wzór na pole.
6. Nie używam tego, co mam dopiero uzasadnić.
7. Żeby **obalić** zdanie, wystarczy jeden kontrprzykład.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **uzasadnij**, wykaż, udowodnij | pokaż, dlaczego to prawda w każdym przypadku | trzy nazwy tego samego polecenia |
| **założenie** | to, co jest dane i wolno tego użyć | „ABCD jest prostokątem” |
| **teza** | to, co masz uzasadnić | „pole jest dwa razy mniejsze” |
| **wniosek** | ostatnie zdanie, które wraca do tezy | „więc suma dzieli się przez 3” |
| **kontrprzykład** | jeden przypadek, w którym zdanie jest fałszywe | 2 + 3 = 5 |
| **wyłączyć przed nawias** | zapisać sumę jako iloczyn | 3n + 3 = 3(n + 1) |

## Przypomnienie {#przypomnienie}

1) Uprość: n + n + 1 + n + 2. 2) Wyłącz 4 przed nawias: 4n + 8. 3) Ile stopni mają razem kąty trójkąta?

::: odp | Sprawdź
1) 3n + 3. 2) 4(n + 2). 3) 180°.
:::

## 1 | Wykład — dlaczego przykłady nie wystarczą {#wyklad}

Sprawdzasz: 4 + 5 + 6 = 15 dzieli się przez 3. Próbujesz 10 + 11 + 12 = 33, też się dzieli. Sto prób, sto sukcesów. Czy to dowód? Nie. Liczb jest nieskończenie wiele, a ty sprawdziłeś sto. Może sto pierwsza się nie zgodzi.

Potrzebny jest powód, który nie zależy od wybranych liczb. Popatrz na trzy kolumny kropek: pierwsza ma n, druga o jedną więcej, trzecia o dwie więcej. Przełóż ostatnią kropkę z trzeciej kolumny na pierwszą. Teraz wszystkie mają po tyle samo. Trzy równe kolumny to liczba podzielna przez 3. Nie musisz wiedzieć, ile wynosi n, bo kropkę przełożysz **zawsze**.

@klocek uz-kolumny {t="trzy" n="4"} | Przełóż jedną kropkę
@opis W pętli, tam i z powrotem. Tryb „Trzy kolejne liczby”: trzy kolumny niebieskich kropek o wysokościach n, n + 1, n + 2, nadwyżki są pomarańczowe; ostatnia kropka przechodzi z trzeciej kolumny na pierwszą i wszystkie mają n + 1. Tryb „Dwie nieparzyste”: niebieskie i fioletowe pary oraz dwie pomarańczowe kropki bez pary, które łączą się w nową parę. Suwak zmienia n od 1 do 7. Wniosek: przełożenie działa dla każdego n, więc to dowód, a nie przykład.

To samo zapisane literami:

n + (n + 1) + (n + 2) = 3n + 3 = **3(n + 1)**

Liczba 3(n + 1) to trójka razy liczba naturalna, więc dzieli się przez 3. Koniec dowodu. Rysunek i litery mówią to samo, ale na egzaminie najłatwiej o komplet punktów z literami i zdaniem na końcu.

::: karta understand | W skrócie — po co wyłączać przed nawias
Z zapisu 3n + 3 egzaminator domyśla się podzielności, ale to ty masz ją pokazać. Zapis **3 · (n + 1)** mówi wprost: „to jest trójka razy coś”.
:::

## 2 | Trzy ruchy {#ruchy}

1. **Oznacz.** Napisz, co znaczy litera: „n — liczba naturalna”, „a, b — boki prostokąta”.
2. **Przekształć.** Zapisz to, o czym mowa w zadaniu, i upraszczaj.
3. **Napisz wniosek.** Jedno zdanie, które powtarza tezę: „więc … dzieli się przez 3”.

### Słownik zapisu liczb

| W zadaniu | Zapis | Dlaczego |
|---|---|---|
| liczba parzysta | 2n | dwójka razy coś |
| liczba nieparzysta | 2n + 1 | same pary i jedna bez pary |
| dwie kolejne nieparzyste | 2n + 1, 2n + 3 | różnią się o 2 |
| wielokrotność 5 | 5n | piątka razy coś |
| daje resztę 2 z dzielenia przez 7 | 7n + 2 | siódemki i jeszcze 2 |
| dwucyfrowa o cyfrach a i b | 10a + b | a dziesiątek i b jedności |
| ta sama z zamienionymi cyframi | 10b + a | cyfry zamieniły miejsca |

::: karta warning | ab to nie jest liczba dwucyfrowa
Zapis ab w algebrze znaczy a razy b. Dla cyfr 3 i 7 daje 21, a nie 37. Liczba dwucyfrowa to 10a + b.
:::

::: karta warning | Dwie różne liczby, dwie różne litery
„Suma dwóch liczb nieparzystych” to (2a + 1) + (2b + 1). Jeśli napiszesz dwa razy 2n + 1, uzasadnisz to tylko dla dwóch **równych** liczb.
:::

## 3 | Wykład — uzasadnianie w geometrii {#geometria}

W geometrii nie wolno napisać „widać na rysunku”. Rysunek pomaga znaleźć pomysł, ale mógł zostać narysowany niedokładnie. Opierasz się na faktach, które znasz na pewno. Najczęściej wystarcza jeden z trzech.

**Kąty.** Suma kątów trójkąta to 180°, kąty przy podstawie trójkąta równoramiennego są równe, kąty naprzemianległe przy prostych równoległych są równe.

*Przykład.* Kąty trójkąta mają miary α, 2α i 3α. Uzasadnij, że trójkąt jest prostokątny. Suma: 6α = 180°, więc α = 30°. Największy kąt ma 3 · 30° = 90°, więc trójkąt jest prostokątny.

**Pola.** Oznacz boki literami, zapisz oba pola tymi samymi literami i porównaj.

*Przykład.* Bok kwadratu zwiększono dwa razy. Uzasadnij, że pole wzrosło czterokrotnie. Bok a, pole a². Nowy bok 2a, pole (2a)² = 4a². To cztery razy a².

**Przystawanie.** Gdy masz wykazać, że dwa odcinki albo kąty są równe, poszukaj dwóch trójkątów, w których leżą. Jeśli trójkąty są przystające, to ich odpowiednie boki i kąty są równe. Cechy: **BBB**, **BKB**, **KBK**.

*Przykład.* W kwadracie ABCD punkt E leży na boku BC, a punkt F na boku CD, przy czym BE = CF. Uzasadnij, że AE = BF.

1. Trójkąt ABE ma kąt prosty przy B, a trójkąt BCF przy C.
2. AB = BC, bo to boki kwadratu. BE = CF z treści zadania.
3. Trójkąty są przystające z cechy BKB: bok, kąt prosty między bokami, bok.
4. AE i BF leżą w nich naprzeciw kąta prostego, więc AE = BF.

::: karta understand | W skrócie — kolejność szukania
Teza mówi o kątach: licz sumy kątów. Teza mówi o polach: oznacz boki literami. Teza mówi, że odcinki są równe: szukaj przystających trójkątów.
:::

## 4 | „Uzasadnij” w zadaniu tekstowym {#tekstowe}

Czasem za słowem „uzasadnij” kryje się zwykłe zadanie z liczbami. Wtedy litery nie są potrzebne: liczysz, **porównujesz** i piszesz wniosek.

*Przykład.* Ola ma do szkoły 9 km. Wyjechała rowerem o 7:20 i jedzie ze średnią prędkością 15 km/h. Uzasadnij, że zdąży na 8:00.

1. Czas jazdy: 9 : 15 = 0,6 h = 36 minut.
2. Przyjazd: 7:20 + 36 min = 7:56.
3. 7:56 jest przed 8:00, więc Ola zdąży.

Bez trzeciej linijki to tylko obliczenia. Zdanie z porównaniem zamienia je w uzasadnienie.

::: karta understand | Kiedy litery, a kiedy liczby
W treści są konkretne dane, jak 9 km i 15 km/h? Licz na nich. W treści są słowa „dowolny”, „każdy”, „kolejne liczby” albo figura bez wymiarów? Potrzebne są litery.
:::

## 5 | Jak obalić zdanie {#obalanie}

„Suma dwóch liczb pierwszych jest zawsze parzysta”. Wystarczy znaleźć jeden przypadek, w którym to się nie udaje: 2 + 3 = 5. Zdanie jest fałszywe i nic więcej nie trzeba pisać.

To przydaje się w zadaniach prawda czy fałsz. Zdanie ze słowem **każdy** obalisz jednym kontrprzykładem. Zdania prawdziwego przykładem nie udowodnisz, ale szybka próba na dwóch liczbach pozwala wychwycić fałsz.

::: karta warning | Zaczynaj sprawdzanie od „dziwnych” liczb
0, 1, 2, ułamek, liczba ujemna. „Kwadrat liczby jest większy od tej liczby” działa dla 5, a nie działa dla 1 ani dla 1/2.
:::

## 6 | Zostań egzaminatorem {#egzaminator}

W zadaniu za 2 punkty **2 pkt** daje pełne uzasadnienie, **1 pkt** istotny postęp, na przykład poprawny zapis literami, a **0 pkt** same przykłady albo błędne koło.

@klocek uz-ocen {} | Ile punktów dasz temu rozwiązaniu?
@opis Kolejno sześć rozwiązań uczniów do trzech zadań: suma trzech kolejnych liczb, trójkąt o kątach α, 2α, 3α i kwadrat o podwojonym boku. Pod każdym trzy przyciski: 0, 1 lub 2 punkty. Po wyborze pojawia się właściwa ocena z wyjaśnieniem, a na końcu liczba trafnych ocen. Wniosek: same przykłady i błędne koło to 0 punktów, brak wniosku kosztuje punkt.

::: karta basic | Cztery zdania, które ratują punkty
1. „Niech n oznacza liczbę naturalną.”
2. „a i b to długości boków prostokąta.”
3. „Trójkąty są przystające z cechy BKB, ponieważ…”
4. „Zatem … , co należało uzasadnić.”
:::

## 7 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| 4 + 5 + 6 = 15, więc zawsze | n + (n + 1) + (n + 2) = 3(n + 1) | Przykład nie obejmuje pozostałych liczb. |
| „Na rysunku widać, że kąt jest prosty” | suma kątów daje 90° | Rysunek jest tylko pomocą. |
| 3α = 90°, bo trójkąt jest prostokątny | 6α = 180°, więc α = 30° | Nie wolno używać tezy. |
| Suma to 4n + 4. | 4(n + 1) dzieli się przez 4 | Brakuje wyłączenia i wniosku. |
| Dwie dowolne parzyste: 2n i 2n | 2a i 2b | Liczby mogą być różne. |
| Cecha „KKK” | BBB, BKB, KBK | Równe kąty mają też trójkąty różnej wielkości. |
:::

::: mity
Dowód musi być długi. || Najlepsze mają trzy linijki.
Bez pomysłu nie ma po co zaczynać. || Samo poprawne oznaczenie literami często prowadzi do punktu.
:::

## 8 | Mapa pojęć {#mapa}

::: drzewo
- Uzasadnij
  - oznacz
    - liczby: 2n, 2n + 1, 10a + b
    - boki i kąty: a, b, α
  - przekształć
    - liczby: wyłącz przed nawias
    - pola: te same litery
    - odcinki: przystawanie
  - wniosek
    - wraca do tezy
- Obal
  - jeden kontrprzykład
:::

## 9 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–2)
Uzasadnij, że suma dwóch kolejnych liczb nieparzystych jest podzielna przez 4.
:::
::: odp | Rozwiązanie i punktacja
n — liczba całkowita. Kolejne liczby nieparzyste: 2n + 1 i 2n + 3. Suma: 4n + 4 = 4(n + 1). To czwórka razy liczba całkowita, więc suma dzieli się przez 4.
**1 pkt** za zapis liczb i sumę, **1 pkt** za wyłączenie i wniosek.
:::

::: karta exam | Zadanie 2 (0–2)
Do liczby dwucyfrowej dodano liczbę powstałą przez zamianę jej cyfr. Uzasadnij, że wynik jest podzielny przez 11.
:::
::: odp | Rozwiązanie i punktacja
a — cyfra dziesiątek, b — cyfra jedności. (10a + b) + (10b + a) = 11a + 11b = 11(a + b), więc suma dzieli się przez 11.
**1 pkt** za zapis obu liczb, **1 pkt** za przekształcenie z wnioskiem.
:::

::: karta exam | Zadanie 3 (0–2)
Trójkąt równoramienny ABC ma podstawę AB, a kąt przy wierzchołku C ma 36°. Dwusieczna kąta A przecina bok BC w punkcie D. Uzasadnij, że trójkąty ACD i ABD są równoramienne.
:::
::: odp | Rozwiązanie i punktacja
Kąty przy podstawie: (180° − 36°) : 2 = 72°. Dwusieczna dzieli kąt A na dwa kąty po 36°.
Trójkąt ACD ma kąty 36° przy A i 36° przy C, więc jest równoramienny.
Trójkąt ABD ma kąt 36° przy A i 72° przy B, zatem przy D ma 180° − 36° − 72° = 72°. Dwa kąty są równe, więc też jest równoramienny.
**1 pkt** za jeden trójkąt, **2 pkt** za oba.
:::

::: karta exam | Zadanie 4 (0–2)
Długość prostokąta zwiększono o 20%, a szerokość zmniejszono o 20%. Uzasadnij, że pole prostokąta się zmniejszyło.
:::
::: odp | Rozwiązanie i punktacja
a, b — boki prostokąta. Nowe boki: 1,2a i 0,8b. Nowe pole: 1,2 · 0,8 · ab = 0,96ab. To mniej niż ab, więc pole się zmniejszyło (o 4%).
**1 pkt** za nowe boki, **1 pkt** za pole i porównanie.
:::

::: karta exam | Zadanie 5 (0–2), prawda czy fałsz
Podaj uzasadnienie albo kontrprzykład.

1. Suma trzech liczb nieparzystych jest zawsze nieparzysta.
2. Jeśli liczba dzieli się przez 2 i przez 6, to dzieli się przez 12.
:::
::: odp | Rozwiązanie
1. **Prawda.** (2a + 1) + (2b + 1) + (2c + 1) = 2(a + b + c + 1) + 1: same pary i jedna bez pary.
2. **Fałsz.** Kontrprzykład: 18 dzieli się przez 2 i 6, a przez 12 nie.
:::

## 10 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Uzasadnij, że dla każdej liczby naturalnej n liczba n² + n jest parzysta.

**Rozwiązanie.** n² + n = n(n + 1). To iloczyn dwóch kolejnych liczb naturalnych. Jedna z nich jest parzysta, więc iloczyn też jest parzysty.

**Punktacja:** 1 pkt za rozkład na czynniki, 1 pkt za zauważenie kolejnych liczb, 1 pkt za wniosek. **Pułapka:** samo „n² i n są tej samej parzystości” też wystarcza, ale trzeba napisać, dlaczego.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
Uzasadnij, że kwadrat liczby nieparzystej pomniejszony o 1 dzieli się przez 8.

**Rozwiązanie.** (2n + 1)² − 1 = 4n² + 4n + 1 − 1 = 4n(n + 1). Z dwóch kolejnych liczb n i n + 1 jedna jest parzysta, więc n(n + 1) = 2k. Stąd 4 · 2k = 8k.

**Punktacja:** 1 pkt za zapis, 1 pkt za 4n(n + 1), 1 pkt za parzystość iloczynu, 1 pkt za wniosek. **Pułapka:** zatrzymanie się na „dzieli się przez 4”.
:::

::: adv | Zadanie K3 (4 pkt) | konkurs
Punkt P leży wewnątrz prostokąta ABCD. Uzasadnij, że trójkąty ABP i CDP mają razem pole równe połowie pola prostokąta.

**Rozwiązanie.** AB = CD = a, BC = b. Wysokości trójkątów opuszczone z P na AB i na CD leżą na jednej prostej i razem dają odległość między tymi bokami: h₁ + h₂ = b. Suma pól: ah₁ : 2 + ah₂ : 2 = a(h₁ + h₂) : 2 = ab : 2.

**Punktacja:** 1 pkt za oznaczenia, 1 pkt za h₁ + h₂ = b, 1 pkt za sumę pól, 1 pkt za wniosek. **Pułapka:** punkt P nie musi być środkiem prostokąta.
:::

## 11 | Test {#test}

::: test
? Które rozwiązanie jest uzasadnieniem, że suma dwóch liczb parzystych jest parzysta?
+ 2a + 2b = 2(a + b)
- 4 + 6 = 10 i 8 + 12 = 20
- 2n + 2n = 4n
- Wszystkie liczby parzyste kończą się parzystą cyfrą.
! Zapis 2n + 2n dotyczy tylko dwóch takich samych liczb.
? Liczba dwucyfrowa o cyfrze dziesiątek x i cyfrze jedności y to
+ 10x + y
- xy
- x + y
- 10y + x
! Dla x = 3, y = 7 wychodzi 37.
? Jak obalić zdanie „każda liczba podzielna przez 3 jest nieparzysta”?
+ podać liczbę 6
- podać liczby 9 i 15
- zapisać liczbę jako 3n
- sprawdzić sto liczb
! Jeden kontrprzykład wystarcza.
? Masz uzasadnić, że dwa odcinki są równe. Od czego najlepiej zacząć?
+ od znalezienia przystających trójkątów
- od zmierzenia ich linijką
- od założenia, że są równe
- od obliczenia obwodu
! Mierzenie rysunku nie jest dowodem, a założenie tezy to błędne koło.
? Uczeń otrzymał sumę 5n + 10. Czego brakuje, żeby uzasadnić podzielność przez 5?
+ zapisu 5(n + 2) i wniosku
- podstawienia n = 1
- rozwiązania równania 5n + 10 = 0
- niczego
! Trzeba pokazać piątkę razy liczbę całkowitą i napisać zdanie końcowe.
:::

## 12 | Słownik {#slownik}

::: slownik
Uzasadnienie :: rozumowanie, które pokazuje, że zdanie jest prawdziwe w każdym przypadku
Założenie :: informacja dana w zadaniu, której wolno użyć
Teza :: zdanie, które trzeba uzasadnić
Wniosek :: zdanie wynikające z rozumowania
Kontrprzykład :: przypadek pokazujący, że zdanie jest fałszywe
Błędne koło :: użycie w dowodzie tego, co dopiero ma być uzasadnione
Trójkąty przystające :: trójkąty o takich samych bokach i kątach
Cecha BKB :: dwa boki i kąt między nimi są takie same
:::

## 13 | Fiszki {#fiszki}

::: fiszki
Trzy ruchy uzasadnienia | oznacz, przekształć, wniosek | basic:podstawa
Liczba parzysta | 2n | basic:podstawa
Liczba nieparzysta | 2n + 1 | basic:podstawa
Dwie dowolne nieparzyste | 2a + 1 i 2b + 1 | exam:pułapka
Liczba dwucyfrowa | 10a + b | basic:podstawa
Reszta 3 z dzielenia przez 5 | 5n + 3 | exam:egzamin
Jak pokazać podzielność przez 7 | wyłączyć 7 przed nawias | exam:egzamin
Czy przykład jest dowodem | nie | understand:rozumienie
Czy kontrprzykład obala zdanie | tak, wystarczy jeden | understand:rozumienie
Cechy przystawania trójkątów | BBB, BKB, KBK | basic:podstawa
Równe odcinki w tezie | szukaj przystających trójkątów | exam:egzamin
Same przykłady na egzaminie | 0 punktów | exam:pułapka
:::

## 14 | Mosty i ciekawostki {#ciekawostki}

**Język polski:** rozprawka ma tę samą budowę: teza, argumenty, wniosek. **Informatyka:** program sprawdza przypadki po kolei, ale nieskończenie wielu nie sprawdzi, dlatego i tam potrzebne są dowody. **Biologia i chemia:** doświadczenie potwierdza hipotezę, ale nie dowodzi jej na zawsze.

::: karta extra | Zagadka, która czekała ponad 350 lat
Pierre de Fermat zanotował na marginesie książki, że zna dowód pewnego zdania o potęgach, ale margines jest za wąski. Kolejne pokolenia sprawdzały coraz większe liczby. Pełny dowód podał dopiero Andrew Wiles w latach dziewięćdziesiątych XX wieku.
:::

::: karta extra | Wzór, który działa 40 razy
Wstaw do n² + n + 41 kolejno n = 0, 1, 2 i tak dalej. Dla n od 0 do 39 zawsze wychodzi liczba pierwsza. Dla n = 40 już nie: 40² + 40 + 41 = 1681 = 41 · 41. Czterdzieści przykładów to wciąż nie dowód.
:::

::: karta extra | Małe pudełko na końcu
Matematycy często kończą dowód kwadracikiem albo literami c.n.d., czyli „co należało dowieść”. Na egzaminie wystarczy zwykłe zdanie z wnioskiem.
:::

## 15 | Źródła {#zrodla}

- Informator CKE o egzaminie z matematyki od 2024/2025: skala 2-punktowa i zadania z uzasadnieniem (pobrano streszczenie).
- Zasady oceniania arkusza próbnego z 15 grudnia 2026, zadanie 19 (opisane w MAT-E01).
- Podstawa programowa, klasy VII–VIII, dział VIII: dowody geometryczne; zpe.gov.pl (pobrano streszczenie działów).
- Ciekawostki z wiedzy ogólnej; wzór n² + n + 41 sprawdzony skryptem dla n od 0 do 40.

## LOG ZMIAN — 2026-12-22

Nowa lekcja. Powód: zadanie „uzasadnij” pojawia się w arkuszach, a kurs miał tylko pojedyncze przykłady w MAT-E01, A01 i G03. Klocki `uz-kolumny` i `uz-ocen` (plik `mat_uzasadnij.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
