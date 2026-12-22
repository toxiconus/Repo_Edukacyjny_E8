---
kod: MAT-L03
tytul: Liczby w praktyce: oś, minus, zaokrąglanie, rzymskie i zegar
lead: Pierwsze zadania w arkuszu są krótkie i łatwo w nich o pośpiech. Tu zbierzesz drobne umiejętności, które dają szybkie punkty.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: klasy IV–VI działy I, II, III, V i XII (zapis liczb, cyfry rzymskie, zaokrąglanie, liczby całkowite, kolejność działań, czas i kalendarz), klasy VII–VIII dział X (oś liczbowa)
powiazania: podzielność i ułamki (MAT-L02), proporcje i jednostki (MAT-P02), wyrażenia algebraiczne (MAT-A02), próbny egzamin (MAT-E01)
poziom: E8 + konkurs
wymaga: tabliczka mnożenia
opis: Oś liczbowa, liczby ujemne, wartość bezwzględna, kolejność działań, zaokrąglanie i szacowanie, cyfry rzymskie, obliczenia zegarowe i kalendarzowe
zrodla: podstawa programowa i ZPE (mapa ZPE), informator CKE, zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja L03
---

::: minimum | Muszę umieć — 8 punktów
1. Na osi większa liczba leży **po prawej**: −3 > −7.
2. Odległość dwóch liczb na osi to większa minus mniejsza.
3. **Odjąć liczbę ujemną** to dodać: 4 − (−6) = 10.
4. Minus razy minus daje plus, minus razy plus daje minus.
5. Kolejność: nawias, potęga, mnożenie i dzielenie, dodawanie i odejmowanie. Równe rangą: od lewej.
6. Zaokrąglam według **pierwszej odrzucanej cyfry**: 0–4 w dół, 5–9 w górę.
7. Cyfry rzymskie: I 1, V 5, X 10, L 50, C 100, D 500, M 1000.
8. Godzina ma 60 minut, więc 1,5 h to 1 h 30 min, a nie 1 h 50 min.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **liczby całkowite** | naturalne, przeciwne do nich i zero | −2, 0, 5 |
| **liczba przeciwna** | po drugiej stronie zera, tak samo daleko | −4 i 4 |
| **wartość bezwzględna** | odległość od zera | \|−7\| = 7 |
| **jednostka na osi** | wartość jednego odstępu | co 2, co 5, co 0,1 |
| **zaokrąglenie** | najbliższa „okrągła” liczba | 347 ≈ 350 |
| **≈** | „w przybliżeniu równa się” | π ≈ 3,14 |

## Przypomnienie {#przypomnienie}

1) Która liczba jest większa: −10 czy −1? 2) Ile minut to kwadrans? 3) Jaką wartość ma cyfra 7 w liczbie 3 745?

::: odp | Sprawdź
1) −1. 2) 15 minut. 3) 700.
:::

## 1 | Wykład — oś, na której widać minus {#os}

Termometr leżący na boku to oś liczbowa. Po prawej jest cieplej, po lewej zimniej. Mróz −10 jest silniejszy niż −1, więc −10 leży dalej w lewo i jest **mniejszą** liczbą, choć cyfry wyglądają na większe.

Dodawanie i odejmowanie to skoki. Stoisz na a. Dodajesz liczbę dodatnią: skok w prawo. Odejmujesz ją: skok w lewo. A co znaczy odjąć liczbę ujemną? Wyobraź sobie, że masz dług 6 zł i ktoś ci go **odejmuje**, czyli darowuje. Jesteś bogatszy o 6 zł. Dlatego 4 − (−6) = 4 + 6 = 10. Zabranie długu to zysk.

@klocek os-skok {a="-3" b="5" d="+"} | Skacz po osi
@opis Oś liczbowa od −12 do 12 z czerwonym zerem. Biała kropka stoi na liczbie a, fioletowa wykonuje w pętli skok po łuku o b: w prawo niebieski, w lewo pomarańczowy. Suwaki zmieniają a i b od −6 do 6, przyciski wybierają a + b lub a − b. Pod spodem działanie z wynikiem i zdanie o kierunku skoku. Wniosek: odjęcie liczby ujemnej to skok w prawo, a dodanie ujemnej to skok w lewo.

**Mnożenie i dzielenie.** Policz minusy. Jeden minus: wynik ujemny. Dwa minusy: wynik dodatni.

- −4 · 3 = −12
- −4 · (−3) = 12
- −20 : 5 = −4

### Odczytywanie osi

Na osi podpisane są tylko dwie liczby, na przykład −4 i 8, a między nimi jest 6 równych odstępów. Ile wart jest jeden?

1. Odległość: 8 − (−4) = 12.
2. Odstępów (nie kresek!) jest 6: 12 : 6 = **2**.
3. Trzecia kreska za −4 to −4 + 3 · 2 = **2**.

::: karta warning | Licz odstępy, nie kreski
Między 7 kreskami jest 6 odstępów. Tak samo na płocie: 7 słupków, 6 przęseł. To najczęstsza pomyłka przy osi.
:::

## 2 | Kolejność działań {#kolejnosc}

W 12 − 2 · 5 nie zaczynasz od lewej. Mnożenie jest skróconym dodawaniem: 2 · 5 to jeden pakiet wart 10. Od 12 odejmujesz cały pakiet i zostaje 2.

@klocek dzial-klik {} | Który znak teraz?
@opis Siedem przykładów działań. Znaki +, −, ·, : i mały kwadrat są przyciskami. Uczeń klika ten, który wykonuje się jako następny; poprawny wybór oblicza fragment i dopisuje nową linię, zły wyświetla przypomnienie kolejności. Wniosek: nawias, potęga, mnożenie i dzielenie, dodawanie i odejmowanie, a przy równej randze od lewej.

::: karta warning | 24 : 4 · 2 to 12, a nie 3
Mnożenie i dzielenie mają **równą rangę**. Idziesz od lewej: 24 : 4 = 6, potem 6 · 2 = 12. Tak samo 20 − 8 + 3 = 15, a nie 9.
:::

## 3 | Zaokrąglanie i szacowanie {#zaokraglanie}

Zaokrąglić do dziesiątek to znaczy: znaleźć najbliższą liczbę zakończoną zerem. Liczba 347 leży między 340 a 350, bliżej 350. Nie musisz rysować osi, bo o wszystkim decyduje **pierwsza cyfra, którą odrzucasz**.

@klocek os-zaokr {k="10" c="7"} | Do której kreski bliżej?
@opis Odcinek osi między dwiema grubymi niebieskimi kreskami, podzielony na 10 części, ze środkiem podpisanym „połowa”. Suwak zmienia odrzucaną cyfrę od 0 do 9, a pomarańczowa strzałka pokazuje kierunek. Przyciski: zaokrąglanie do dziesiątek, setek, jedności i części dziesiątych. Pod spodem wynik i reguła. Wniosek: cyfry 0–4 prowadzą w dół, 5–9 w górę.

| Liczba | Do czego | Patrzę na | Wynik |
|---|---|---|---|
| 2 846 | do setek | 4 | 2 800 |
| 2 856 | do setek | 5 | 2 900 |
| 3,14159 | do części setnych | 1 | 3,14 |
| 7,96 | do części dziesiątych | 6 | 8,0 |

::: karta warning | Jedno zaokrąglenie, nie dwa
2 846 do setek to 2 800. Kto najpierw zaokrągli do dziesiątek (2 850), a potem do setek, dostanie błędnie 2 900.
:::

::: karta understand | W skrócie — kiedy zaokrąglasz „wbrew” regule
Potrzeba 4,2 puszki farby? Kupujesz **5**. Starczy na 4,8 sukienki? Uszyjesz **4**. Gdy pytają o całe rzeczy, decyduje sens zadania, a nie cyfra po przecinku.
:::

**Szacowanie** to zaokrąglenie przed liczeniem. 398 · 21 to około 400 · 20 = 8 000. Jeśli kalkulator w głowie podał 835,8, wiesz od razu, że zgubiłeś zero.

## 4 | Cyfry rzymskie {#rzymskie}

Liczbę czytasz porcjami: tysiące, setki, dziesiątki, jedności. Każdą porcję zapisujesz osobno i ustawiasz obok siebie.

@klocek rzym-buduj {n="1944"} | Złóż datę
@opis Cztery suwaki: tysiące (0–2), setki, dziesiątki i jedności (0–9). Nad wynikiem widać osobne kolorowe grupy znaków rzymskich, każda z wartością pod spodem, na przykład M 1000, CM 900, XL 40, IV 4. Pod spodem cała liczba i wyjaśnienie, gdzie się odejmuje. Wniosek: liczbę rzymską składa się z porcji, a czwórki i dziewiątki powstają przez odejmowanie.

- Znaki stoją od największego, wartości się **dodają**: LXVI = 50 + 10 + 5 + 1 = 66.
- Mniejszy znak **przed** większym się odejmuje: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900. To jedyne sześć takich par.
- Ten sam znak powtarza się najwyżej **trzy razy**.

**Wiek.** Rok 1410 to wiek XV, bo do pierwszych dwóch cyfr dodajesz 1. Wyjątek to pełne setki: rok 1900 to jeszcze wiek XIX.

::: karta understand | Mnemotechnika
Kolejność od pięćdziesięciu: **L, C, D, M**. „**L**eniwy **C**hudy **D**uży **M**iś” to 50, 100, 500, 1000.
:::

## 5 | Wykład — zegar i kalendarz {#czas}

Zegar nie liczy dziesiątkami, tylko **sześćdziesiątkami**. Dlatego 2,25 h to nie 2 h 25 min. Ćwierć godziny ma 15 minut, więc 2,25 h = 2 h 15 min. Zamiana: część po przecinku razy 60.

**Ile trwało?** Najbezpieczniej iść do pełnej godziny, a potem dalej. Od 8:47 do 11:20:

- od 8:47 do 9:00 mija 13 min,
- od 9:00 do 11:00 mijają 2 h,
- od 11:00 do 11:20 mija 20 min. Razem **2 h 33 min**.

**Jaki to dzień tygodnia?** Tydzień powtarza się co 7 dni. Liczysz, ile dni minie, dzielisz przez 7 i patrzysz tylko na **resztę**. 1 września 2026 to wtorek. Jaki dzień wypada 24 grudnia?

1. Od 1.09 do 1.10 mija 30 dni, do 1.11 kolejne 31, do 1.12 kolejne 30, do 24.12 jeszcze 23. Razem 114.
2. 114 : 7 = 16 reszty **2**.
3. Wtorek i dwa dni dalej to **czwartek**.

::: karta understand | W skrócie — ile dni ma miesiąc
Zaciśnij pięść i licz po kostkach: kostka to 31 dni, dołek mniej. Styczeń kostka, luty dołek, i tak do lipca. Sierpień zaczyna od kostki od nowa, więc lipiec i sierpień mają po 31.
:::

::: karta warning | Rok przestępny
Dzieli się przez 4: 2028, 2032. Pełne setki muszą dzielić się przez 400: 2000 był przestępny, 2100 nie będzie.
:::

## 6 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| −8 > −3 | −8 < −3 | Na osi −8 leży dalej w lewo. |
| 5 − (−2) = 3 | 7 | Odejmowanie długu to zysk. |
| 2 + 3 · 4 = 20 | 14 | Najpierw mnożenie. |
| 24 : 4 · 2 = 3 | 12 | Równa ranga, więc od lewej. |
| 1,5 h = 1 h 50 min | 1 h 30 min | 0,5 · 60 = 30. |
| IIX = 8 | VIII | Odejmuje się tylko jeden znak, i tylko w sześciu parach. |
| 7 kresek, więc 7 odstępów | 6 | Odstępów jest o jeden mniej. |
:::

::: mity
Suma dwóch liczb zawsze jest większa od każdej z nich. || Nie, gdy dodajesz liczbę ujemną: 5 + (−2) = 3.
Rok 2000 należał do XXI wieku. || To ostatni rok wieku XX. XXI wiek zaczął się w 2001.
:::

## 7 | Mapa pojęć {#mapa}

::: drzewo
- Liczby w praktyce
  - oś
    - w prawo większe
    - licz odstępy
  - znaki
    - odjąć ujemną to dodać
    - dwa minusy w mnożeniu dają plus
  - kolejność
    - nawias, potęga, · i :, + i −
  - zaokrąglanie
    - pierwsza odrzucana cyfra
    - całe rzeczy: decyduje sens
  - rzymskie: porcje
  - czas: 60 minut, 7 dni
:::

## 8 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Na pomniku widnieje rok MCMXLIV. Który to rok?

- A. 1944
- B. 1946
- C. 1964
- D. 2144
:::
::: odp | Rozwiązanie
**A.** M 1000, CM 900, XL 40, IV 4.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. Wartość wyrażenia 18 − 6 : (−2) jest równa 21.
2. Liczba 5 649 zaokrąglona do setek to 5 700.
:::
::: odp | Rozwiązanie
1. **Prawda.** 6 : (−2) = −3, a 18 − (−3) = 21.
2. **Fałsz.** Cyfra dziesiątek to 4, więc 5 600.
:::

::: karta exam | Zadanie 3 (0–2)
Seans zaczyna się o 17:45. Najpierw jest 15 minut reklam, potem film, który trwa 2 h 38 min. O której skończy się film?
:::
::: odp | Rozwiązanie i punktacja
Koniec reklam: 18:00. 18:00 + 2 h 38 min = **20:38**.
**1 pkt** za poprawny sposób, **1 pkt** za wynik.
:::

::: karta exam | Zadanie 4 (0–2)
Na osi zaznaczono punkty A = −4 i B = 8. Odcinek AB podzielono na 6 równych części. Punkt K jest drugi, a L piąty, licząc od A. Podaj współrzędne K i L oraz odległość między nimi.
:::
::: odp | Rozwiązanie i punktacja
Jedna część: 12 : 6 = 2. K = −4 + 2 · 2 = **0**, L = −4 + 5 · 2 = **6**. Odległość **6**.
**1 pkt** za długość części, **1 pkt** za resztę.
:::

::: karta exam | Zadanie 5 (0–2)
W nocy temperatura spadła z 3°C do −8°C, a do południa wzrosła o 6°C. O ile stopni spadła w nocy i ile wynosiła w południe?
:::
::: odp | Rozwiązanie i punktacja
Spadek: 3 − (−8) = **11°C**. W południe: −8 + 6 = **−2°C**.
**1 pkt** za każdą odpowiedź.
:::

## 9 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Jaki kąt wypukły tworzą wskazówki zegara o 15:40?

**Rozwiązanie.** Minutowa: 40 · 6° = 240° od dwunastki. Godzinowa: 3 · 30° + 40 · 0,5° = 90° + 20° = 110°. Różnica: **130°**.

**Punktacja:** po 1 pkt za każdą wskazówkę, 1 pkt za różnicę. **Pułapka:** o 15:40 wskazówka godzinowa nie stoi na trójce.
:::

::: adv | Zadanie K2 (3 pkt) | konkurs
Oblicz 1 − 2 + 3 − 4 + 5 − 6 + … + 99 − 100.

**Rozwiązanie.** Połącz w pary: (1 − 2) + (3 − 4) + … + (99 − 100). Każda para daje −1, a par jest 50. Wynik **−50**.

**Punktacja:** 1 pkt za pary, 1 pkt za ich liczbę, 1 pkt za wynik. **Pułapka:** par jest 50, a nie 100.
:::

::: adv | Zadanie K3 (4 pkt) | konkurs
W działaniu 8 − 4 · 2 − 1 wstaw nawiasy tak, aby wynik był największy. Czy da się otrzymać 4?

**Rozwiązanie.** Bez nawiasów −1. (8 − 4) · 2 − 1 = **7** i to jest największy wynik. 8 − 4 · (2 − 1) = **4**, więc tak, da się. Inne: 8 − (4 · 2 − 1) = 1, (8 − 4) · (2 − 1) = 4.

**Punktacja:** 2 pkt za 7 ze sprawdzeniem innych ustawień, 2 pkt za 4. **Pułapka:** 8 − (4 · 2) − 1 niczego nie zmienia.
:::

## 10 | Test {#test}

::: test
? Która liczba jest najmniejsza?
+ −2,5
- −2,05
- −0,25
- 0
! Na osi leży najdalej w lewo.
? 6 − 2 · (1 − 4) równa się
+ 12
- 0
- −12
- 1
! 1 − 4 = −3, −2 · (−3) = 6, 6 + 6 = 12.
? 3,75 h to
+ 3 h 45 min
- 3 h 75 min
- 4 h 15 min
- 3 h 15 min
! 0,75 · 60 = 45.
? Liczba 49 zapisana cyframi rzymskimi to
+ XLIX
- IL
- XXXXIX
- LIX
! 40 to XL, a 9 to IX.
? Dziś jest poniedziałek. Za 100 dni będzie
+ środa
- wtorek
- poniedziałek
- czwartek
! 100 = 14 · 7 + 2.
:::

## 11 | Słownik {#slownik}

::: slownik
Oś liczbowa :: prosta z zaznaczonym zerem, jednostką i kierunkiem wzrostu
Liczby całkowite :: liczby naturalne, liczby do nich przeciwne i zero
Liczby przeciwne :: liczby po dwóch stronach zera, tak samo od niego odległe
Wartość bezwzględna :: odległość liczby od zera na osi
Zaokrąglanie :: zastąpienie liczby najbliższą liczbą o mniejszej dokładności
Szacowanie :: przybliżone obliczenie wyniku przed dokładnym rachunkiem
Rok przestępny :: rok mający 366 dni, z 29 lutego
Wiek :: sto lat; wiek XXI trwa od 2001 do 2100 roku
:::

## 12 | Fiszki {#fiszki}

::: fiszki
−3 czy −7: która większa | −3 | basic:podstawa
5 − (−4) | 9 | basic:podstawa
−6 · (−2) | 12 | basic:podstawa
Odległość −5 i 3 na osi | 8 | exam:egzamin
20 − 8 + 3 | 15 | exam:pułapka
Zaokrąglij 1 250 do setek | 1 300 | exam:egzamin
0,2 h w minutach | 12 min | exam:pułapka
XC | 90 | basic:podstawa
CD | 400 | basic:podstawa
Rok 1683: który wiek | XVII | exam:egzamin
Reszta z dzielenia przez 7 mówi | o ile dni tygodnia dalej | understand:rozumienie
4,1 puszki farby: ile kupić | 5 | exam:pułapka
:::

## 13 | Mosty i ciekawostki {#ciekawostki}

**Geografia:** depresja, na przykład Żuławy, leży poniżej 0 m n.p.m., a różnicę wysokości liczy się jak odległość na osi. **Fizyka:** 0 K to około −273°C. **Historia:** daty przed naszą erą zachowują się jak liczby ujemne, ale roku zerowego nie było.

::: karta extra | Dlaczego na zegarach bywa IIII
Na wielu tarczach czwórkę zapisano jako IIII zamiast IV. To stary zwyczaj zegarmistrzów, a jego przyczyna nie jest pewna. W zadaniach poprawny zapis to IV.
:::

::: karta extra | Dziesięć dni, które zniknęły
W 1582 roku papież Grzegorz XIII poprawił kalendarz. Po czwartku 4 października nastąpił od razu piątek 15 października. Polska przyjęła tę zmianę w tym samym roku.
:::

::: karta extra | Liczby ujemne długo budziły nieufność
W Chinach zapisywano je już około dwóch tysięcy lat temu pałeczkami w innym kolorze. W Europie jeszcze w XVI wieku nazywano je „fałszywymi”.
:::

## 14 | Źródła {#zrodla}

- Podstawa programowa matematyki, klasy IV–VI: zpe.gov.pl (pobrano streszczenie działów).
- ZPE: „Liczby całkowite: podsumowanie”, „Obliczanie wartości wyrażeń arytmetycznych” (adresy w `matematyka/plany/MAPA_ZPE.md`; wyniki wyszukiwania, nie pobrano).
- Informator CKE od 2024/2025: przykładowe zadania 1 (zegar), 2 (cyfry rzymskie), 6 (kolejność działań).
- Ciekawostki z wiedzy ogólnej, do potwierdzenia w W1.

## LOG ZMIAN — 2026-12-22

Nowa lekcja: brakujące drobne umiejętności z klas IV–VI, od których zaczynają się arkusze. Klocki `os-skok`, `os-zaokr`, `dzial-klik`, `rzym-buduj` (plik `mat_praktyka.js`). Wyniki i daty przeliczone skryptem. Do zrobienia: audyt W1.
