---
kod: MAT-G01
tytul: Twierdzenie Pitagorasa
lead: Po tej lekcji obliczysz brakujący bok trójkąta prostokątnego i znajdziesz taki trójkąt tam, gdzie zadanie go nie pokazuje: w rombie, na ekranie, w układzie współrzędnych i w ostrosłupie.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa kl. VII–VIII, dział VIII pkt 7 (twierdzenie Pitagorasa bez odwrotnego); warstwa konkursowa: twierdzenie odwrotne
powiazania: pierwiastki, pola figur, układ współrzędnych, ostrosłupy
poziom: E8 + konkurs (LKO etap II i III)
wymaga: potęgi, pierwiastek kwadratowy, pole kwadratu i trójkąta
opis: Twierdzenie Pitagorasa od zera, z dowodem przez przesuwanie, sześcioma sytuacjami zadaniowymi, zadaniami E8 i konkursowymi
zrodla: ZPE, OKE Poznań (zasady oceniania E8 2025), MacTutor, Missouri S&T
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja pokazowa G01
---

::: minimum | Muszę umieć — 7 punktów
1. Wskazuję w trójkącie prostokątnym **przyprostokątne** (tworzą kąt prosty) i **przeciwprostokątną** (leży naprzeciw kąta prostego).
2. Zapisuję: a² + b² = c², gdzie c to przeciwprostokątna.
3. Szukam przeciwprostokątnej: **dodaję** kwadraty i pierwiastkuję.
4. Szukam przyprostokątnej: od kwadratu przeciwprostokątnej **odejmuję** kwadrat drugiego boku i pierwiastkuję.
5. Znajduję trójkąt prostokątny w prostokącie, rombie, trójkącie równoramiennym, trapezie, układzie współrzędnych i ostrosłupie.
6. Znam przekątną kwadratu a√2 i wysokość trójkąta równobocznego a√3/2 i umiem je wyprowadzić.
7. Sprawdzam wynik: przeciwprostokątna jest najdłuższa, ale krótsza niż suma przyprostokątnych.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo lub znak | Co znaczy | Przykład |
|---|---|---|
| **kąt prosty** | kąt 90°, na rysunku kwadracik albo łuk z kropką | róg kartki |
| **trójkąt prostokątny** | trójkąt, który ma jeden kąt prosty | połowa kartki przeciętej po przekątnej |
| **przyprostokątne** (<span class="ka">a</span>, <span class="kb">b</span>) | dwa boki, które tworzą kąt prosty | krawędzie kartki |
| **przeciwprostokątna** (<span class="kc">c</span>) | bok naprzeciw kąta prostego, zawsze najdłuższy | linia cięcia |
| a² („a kwadrat”) | a · a, czyli pole kwadratu o boku a | 3² = 9 |
| √ (**pierwiastek kwadratowy**) | liczba nieujemna, która podniesiona do kwadratu daje liczbę pod znakiem | √25 = 5, bo 5² = 25 |
| ≈ | w przybliżeniu | √2 ≈ 1,4 |

Kolory są w całej lekcji te same: <span class="ka">a niebieski</span>, <span class="kb">b pomarańczowy</span>, <span class="kc">c fioletowy</span>.

## Przypomnienie {#przypomnienie}

Odpowiedz, zanim odsłonisz klucz. 1) Ile to 7²? 2) Ile to √81? 3) Między jakimi liczbami całkowitymi leży √50?

::: odp | Sprawdź
1) 49. 2) 9. 3) Między 7 a 8, bo 49 < 50 < 64. Na egzaminie ósmoklasisty nie ma kalkulatora, więc takie szacowanie służy do kontroli wyniku.
:::

## 1 | Wykład — skąd się bierze a² + b² = c² {#wyklad}

Wyobraź sobie boisko, przez które można pójść na skos. Idziesz 3 kroki wzdłuż jednego boku i 4 kroki wzdłuż drugiego, razem 7. Na skos wychodzi mniej niż 7, ale więcej niż 4. Ile dokładnie? Twierdzenie Pitagorasa odpowiada na to pytanie dla każdego trójkąta, który ma kąt prosty.

Kluczem jest **pole**. Zapis 3² czytamy jak liczbę, ale to też pole kwadratu o boku 3: dziewięć kratek. Na każdym boku trójkąta prostokątnego zbudujmy więc kwadrat. Na boku <span class="ka">a = 3</span> mieści się 9 kratek, na boku <span class="kb">b = 4</span> mieści się 16. Kwadrat na skośnym boku ma pole dokładnie 9 + 16 = 25 kratek. A kwadrat o polu 25 ma bok 5. Na skos jest więc 5 kroków.

@klocek pit-kwadraty {a="3" b="4"} | Zmieniaj boki a i b. Kiedy c wychodzi całkowite?
@opis Trójkąt prostokątny z kwadratami zbudowanymi na bokach: niebieski na boku a, pomarańczowy na boku b (oba w kratkę), fioletowy ukośny na przeciwprostokątnej c. Suwaki zmieniają a i b od 1 do 8, podpisy podają pola a², b² i c², a pod rysunkiem jest działanie, np. 9 + 16 = 25, więc c = 5. Wniosek: suma pól dwóch mniejszych kwadratów zawsze równa się polu największego.

<div class="wzor-m"><span class="ka">a²</span> + <span class="kb">b²</span> = <span class="kc">c²</span><small>W trójkącie prostokątnym suma kwadratów przyprostokątnych jest równa kwadratowi przeciwprostokątnej.</small></div>

Czy to działa zawsze, czy tylko dla 3 i 4? Potrzebny jest **dowód**, czyli rozumowanie, które obejmuje wszystkie trójkąty prostokątne naraz. Weź cztery takie same trójkąty i włóż je do dużego kwadratu o boku a + b.

- **Ułożenie 1.** Trójkąty stoją w czterech rogach. W środku zostaje ukośny kwadrat o boku c. Jego pole to c².
- **Ułożenie 2.** Te same trójkąty przesuwasz tak, by utworzyły dwa prostokąty. Zostają dwa kwadraty: a² i b².

Duży kwadrat się nie zmienił i trójkąty się nie zmieniły. Puste miejsce ma więc w obu ułożeniach to samo pole: c² = a² + b². Nigdzie nie użyliśmy konkretnych liczb, dlatego dowód działa dla każdego trójkąta prostokątnego.

@klocek pit-dowod | Dowód przez przesuwanie: ile miejsca zostaje?
@opis Duży kwadrat o boku a + b i cztery przystające trójkąty prostokątne. W ułożeniu 1 trójkąty stoją w rogach, a w środku widać ukośny fioletowy kwadrat c². Animacja przesuwa trzy trójkąty bez obracania, aż powstaną dwa prostokąty i odsłonią się dwa kwadraty: niebieski a² i pomarańczowy b². Wniosek: pole pustego miejsca się nie zmienia, więc c² = a² + b².

::: karta understand | Dlaczego środek w ułożeniu 1 jest kwadratem
Ma cztery boki równe c. Przy każdym jego rogu spotykają się dwa kąty ostre trójkąta, które razem dają 90° (bo suma kątów trójkąta to 180°, a jeden ma 90°). Na kąt czworokąta zostaje 180° − 90° = 90°. Cztery równe boki i kąty proste, czyli kwadrat.
:::

::: karta warning | Warunek: musi być kąt prosty
Zanim napiszesz a² + b² = c², powiedz, gdzie jest kąt prosty. W trójkącie równobocznym o boku 2 byłoby 4 + 4 = 4, a to nieprawda.
:::

## 2 | Wykład — dwa przypadki: dodawać czy odejmować {#dwa-przypadki}

Wszystkie zadania sprowadzają się do dwóch sytuacji. Decyduje jedno pytanie: **czy szukany bok leży naprzeciw kąta prostego?**

<div class="wzor-m"><span class="kc">c²</span> = <span class="ka">a²</span> + <span class="kb">b²</span><small>Szukam przeciwprostokątnej: <b>dodaję</b>. Wynik jest większy od obu danych boków.</small></div>

<div class="wzor-m"><span class="ka">a²</span> = <span class="kc">c²</span> − <span class="kb">b²</span><small>Szukam przyprostokątnej: <b>odejmuję</b> od kwadratu najdłuższego boku. Wynik jest mniejszy od c.</small></div>

### Przykład 1 — szukam przeciwprostokątnej

Przyprostokątne mają 6 cm i 8 cm. Oblicz trzeci bok.

1. **Gdzie jest kąt prosty?** Między bokami 6 i 8. Szukany bok leży naprzeciw, więc to c.
2. **Co robię?** Dodaję: c² = 6² + 8² = 36 + 64 = 100.
3. **Kończę pierwiastkiem:** c = √100 = 10 cm.
4. **Kontrola:** 10 > 8 i 10 < 6 + 8. Zgadza się.

### Przykład 2 — szukam przyprostokątnej

Przeciwprostokątna ma 17 cm, jedna z przyprostokątnych 8 cm. Oblicz drugą.

1. **Który bok jest największy?** 17, bo to przeciwprostokątna. Od jej kwadratu odejmuję.
2. a² = 17² − 8² = 289 − 64 = 225.
3. a = √225 = 15 cm.
4. **Kontrola:** 15 < 17. Gdybyś dodał, wyszłoby √353 ≈ 18,8, czyli przyprostokątna dłuższa od przeciwprostokątnej. To niemożliwe.

### Przykład 3 — wynik z pierwiastkiem

Przyprostokątne mają 2 cm i 4 cm. c² = 4 + 16 = 20, więc c = √20 cm.

Liczba 20 nie jest kwadratem liczby całkowitej, ale ma w sobie kwadrat: 20 = 4 · 5. Dlatego √20 = √4 · √5 = 2√5. Wynik zostaw w tej postaci, chyba że zadanie prosi o przybliżenie (2√5 ≈ 4,5).

Wyjaśnij własnymi słowami, po czym poznajesz, że w przykładzie 2 trzeba było odjąć.

::: karta understand | W skrócie — trzy pytania przed rachunkiem
Gdzie jest kąt prosty? Który bok leży naprzeciw niego? Czy to jego szukam? Jeśli tak, dodaję kwadraty, a jeśli nie, odejmuję.
:::

## 3 | Wykład — znajdź trójkąt prostokątny {#znajdz}

Na egzaminie rzadko zobaczysz goły trójkąt z podpisem „a, b, c”. Zwykle dostajesz romb, trapez, drabinę albo bryłę, a trójkąt prostokątny trzeba zobaczyć samemu. Szukaj miejsc, w których na pewno jest kąt prosty.

| Figura | Skąd kąt prosty | Co jest bokami trójkąta |
|---|---|---|
| prostokąt | róg prostokąta | dwa boki i przekątna |
| trójkąt równoramienny | wysokość opuszczona na podstawę | wysokość, **połowa** podstawy, ramię |
| romb | przekątne są prostopadłe | **połowa** jednej i **połowa** drugiej przekątnej, bok |
| trapez równoramienny | wysokość | wysokość, **połowa różnicy** podstaw, ramię |
| dwa punkty w układzie | linie poziome i pionowe | różnica x, różnica y, odcinek |
| ściana ostrosłupa prawidłowego | wysokość ściany | wysokość ściany, **połowa** krawędzi podstawy, krawędź boczna |

W czterech wierszach pojawia się słowo „połowa”. Tam najłatwiej stracić punkty.

@klocek pit-znajdz {scena="drabina"} | Sześć zadań: najpierw wskaż trójkąt sam, potem odsłoń
@opis Sześć rysunków do wyboru: drabina oparta o ścianę (5 m i 3 m), ekran 80 na 60 cm, trójkąt równoramienny (ramiona 13, podstawa 10), romb o przekątnych 16 i 12, odcinek AB w układzie współrzędnych od (1, 1) do (5, 4) oraz ostrosłup prawidłowy czworokątny (krawędź podstawy 10, wysokość ściany 12). Pierwszy przycisk zaznacza trójkąt prostokątny z kątem prostym i bokami w kolorach a, b, c, drugi pokazuje rachunek. Wyniki: 4 m, 100 cm, 60 cm², 40 cm, 5 i 13 cm. Wniosek: rachunek jest prosty, trudność polega na znalezieniu trójkąta i pamiętaniu o połówkach.

### Przykład 4 — trapez, którego nie ma na rysunku

Trapez równoramienny ma podstawy 20 cm i 8 cm oraz ramiona po 10 cm. Oblicz jego wysokość.

1. **Skąd wezmę kąt prosty?** Z końców krótszej podstawy opuszczam dwie wysokości. W środku powstaje prostokąt o boku 8, a po bokach dwa jednakowe trójkąty prostokątne.
2. **Ile zostało na trójkąty?** 20 − 8 = 12 cm na oba, czyli 6 cm na jeden.
3. **Który bok jest przeciwprostokątną?** Ramię, 10 cm.
4. h² = 10² − 6² = 100 − 36 = 64, więc h = 8 cm.

## 4 | Połówki, które warto znać: a√2 i a√3/2 {#polowki}

Dwa wzory wracają tak często, że opłaca się je pamiętać. Nie trzeba ich jednak wkuwać w ciemno, bo oba są twierdzeniem Pitagorasa dla połowy figury.

@klocek pit-polowki {a="6"} | Kwadrat przecięty przekątną i trójkąt równoboczny przecięty wysokością
@opis Po lewej kwadrat o boku a z zaznaczoną fioletową przekątną d; połowa kwadratu to żółty trójkąt prostokątny o bokach a, a, d. Po prawej trójkąt równoboczny o boku a z niebieską wysokością h; jego połowa ma boki a : 2, h oraz a jako przeciwprostokątną. Suwak zmienia a od 2 do 12, a pod rysunkiem widać rachunek, np. dla a = 6: d = 6√2 ≈ 8,5 oraz h = 3√3 ≈ 5,2. Wniosek: oba wzory wynikają z twierdzenia Pitagorasa.

**Przekątna kwadratu.** d² = a² + a² = 2a², więc **d = a√2**.

**Wysokość trójkąta równobocznego.** Wysokość dzieli podstawę na połowy, a bok a jest przeciwprostokątną: h² = a² − (a/2)² = a² − a²/4 = 3a²/4, więc **h = a√3/2**.

::: karta warning | Pułapka: który bok jest którym
W połówce kwadratu a jest przyprostokątną, a w połówce trójkąta równobocznego a jest przeciwprostokątną. Dlatego przekątna jest dłuższa od a, a wysokość krótsza od a. Tak najszybciej sprawdzisz, czy nie pomyliłeś wzorów.
:::

## 5 | Trójki pitagorejskie: szybkie rozpoznawanie {#trojki}

**Trójka pitagorejska** to trzy liczby całkowite dodatnie, które spełniają a² + b² = c². Gdy je rozpoznasz, nie musisz liczyć pierwiastka.

| Trójka | Sprawdzenie | Wielokrotności w zadaniach |
|---|---|---|
| 3, 4, 5 | 9 + 16 = 25 | 6, 8, 10 · 9, 12, 15 · 30, 40, 50 |
| 5, 12, 13 | 25 + 144 = 169 | 10, 24, 26 |
| 8, 15, 17 | 64 + 225 = 289 | 16, 30, 34 |
| 7, 24, 25 | 49 + 576 = 625 | 14, 48, 50 |

Wielokrotności działają, bo powiększenie trójkąta w skali 2 podwaja wszystkie boki, a kąt prosty zostaje prosty.

::: karta understand | W skrócie — trójka to nie zawsze 3, 4, 5
Boki 4 i 5 nie oznaczają od razu trzeciego boku 3. Jeśli 4 i 5 to przyprostokątne, trzeci bok ma √41. Najpierw sprawdź, czy największa liczba leży naprzeciw kąta prostego.
:::

## 6 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| √(9 + 16) = 3 + 4 = 7 | √(9 + 16) = √25 = 5 | Pierwiastek z sumy to nie suma pierwiastków. Droga na skos musi być krótsza niż 3 + 4. |
| Szukam przyprostokątnej: a² = 10² + 6² | a² = 10² − 6² = 64 | Największy kwadrat ma przeciwprostokątna, więc od niego odejmujesz. |
| Trójkąt równoramienny, podstawa 10: h² = 13² − 10² | h² = 13² − 5² = 144 | Wysokość dzieli podstawę na połowy. |
| Romb: x² = 16² + 12² | x² = 8² + 6² = 100 | Do trójkąta wchodzą połówki przekątnych. |
| c² = 25, więc c = 25 | c = √25 = 5 | Po obliczeniu c² trzeba jeszcze wyciągnąć pierwiastek. |
| 6² = 12 | 6² = 6 · 6 = 36 | Kwadrat to mnożenie liczby przez siebie, nie przez 2. |
:::

::: mity | Mity
Twierdzenie Pitagorasa działa w każdym trójkącie. || Tylko w prostokątnym. W innych trójkątach a² + b² jest większe albo mniejsze od c².
Przeciwprostokątna to ten bok, który leży na dole albo jest skośny. || To bok naprzeciw kąta prostego, niezależnie od obrócenia rysunku.
Pitagoras pierwszy odkrył tę zależność. || Znali ją już Babilończycy, ponad tysiąc lat przed nim. Grecy przypisywali mu dowód.
:::

::: karta basic | Jak zapamiętać
**Naprzeciw kąta prostego stoi samotnik.** W równaniu a² + b² = c² po jednej stronie są dwa boki, które się stykają pod kątem prostym, a po drugiej samotna przeciwprostokątna.
:::

## 7 | Mapa pojęć {#mapa}

::: drzewo
- Trójkąt prostokątny
  - a² + b² = c²
    - szukam c: dodaję
    - szukam a: odejmuję od c²
  - gdzie go znaleźć
    - prostokąt i kwadrat: przekątna, a√2
    - trójkąt równoramienny i równoboczny: wysokość, a√3/2
    - romb: połówki przekątnych
    - trapez: połowa różnicy podstaw
    - układ współrzędnych: różnice x i y
    - ostrosłup: wysokość ściany i połowa krawędzi
  - konkurs: twierdzenie odwrotne
:::

## 8 | Zadania w stylu egzaminu {#zadania}

Zadania i punktacja są autorskie. Licz bez kalkulatora.

::: karta exam | Zadanie 1 (0–1)
Przyprostokątne trójkąta prostokątnego mają 5 cm i 12 cm. Obwód tego trójkąta jest równy

- A. 17 cm
- B. 25 cm
- C. 30 cm
- D. 34 cm
:::
::: odp | Rozwiązanie
**C.** c² = 25 + 144 = 169, c = 13 cm. Obwód: 5 + 12 + 13 = 30 cm. Kto wybrał A, dodał tylko dwa dane boki.
:::

::: karta exam | Zadanie 2 (0–1), prawda czy fałsz
Prostokąt ma boki 9 cm i 12 cm. Oceń zdania.

1. Przekątna tego prostokąta ma 15 cm.
2. Obwód trójkąta, który powstał po przecięciu prostokąta wzdłuż przekątnej, jest równy połowie obwodu prostokąta.
:::
::: odp | Rozwiązanie
**1. Prawda:** 81 + 144 = 225, √225 = 15. **2. Fałsz:** obwód trójkąta to 9 + 12 + 15 = 36 cm, a połowa obwodu prostokąta to 21 cm. Na pół dzieli się pole, a obwód nie.
:::

::: karta exam | Zadanie 3 (0–2)
Pole kwadratu jest równe 50 cm². Oblicz długość jego przekątnej.
:::
::: odp | Rozwiązanie i punktacja
a² = 50, więc d² = a² + a² = 50 + 50 = 100 i **d = 10 cm**. Nie trzeba liczyć a.
**1 pkt** za poprawne równanie na d² (albo a = 5√2 cm), **1 pkt** za wynik z jednostką.
:::

::: karta exam | Zadanie 4 (0–3)
Trapez równoramienny ma podstawy 22 cm i 10 cm, a jego ramię ma 10 cm. Oblicz pole trapezu.
:::
::: odp | Rozwiązanie i punktacja
Połowa różnicy podstaw: (22 − 10) : 2 = 6 cm. h² = 10² − 6² = 64, h = 8 cm. P = (22 + 10) · 8 : 2 = **128 cm²**.
**1 pkt** za odcinek 6 cm, **1 pkt** za wysokość 8 cm, **1 pkt** za pole z jednostką.
:::

::: karta exam | Zadanie 5 (0–3)
Ostrosłup prawidłowy czworokątny ma krawędź podstawy 12 cm i krawędź boczną 10 cm. Oblicz jego pole powierzchni całkowitej.
:::
::: odp | Rozwiązanie i punktacja
Wysokość ściany bocznej: h² = 10² − 6² = 64, h = 8 cm (6 to połowa krawędzi podstawy). Jedna ściana: 12 · 8 : 2 = 48 cm², cztery: 192 cm². Podstawa: 12² = 144 cm². Razem **336 cm²**.
**1 pkt** za wysokość ściany, **1 pkt** za pole ścian bocznych, **1 pkt** za wynik z jednostką. Pułapka: podstawienie 12 zamiast 6 daje pod pierwiastkiem liczbę ujemną.
:::

::: karta exam | Zadanie 6 (0–3), sytuacja praktyczna
Trawnik jest prostokątem 30 m na 40 m. Ola przechodzi na skos, a Jan idzie dwoma bokami. O ile metrów krótsza jest droga Oli? Jaki to procent drogi Jana? Wynik zaokrąglij do 1%.
:::
::: odp | Rozwiązanie i punktacja
Ola: √(900 + 1600) = √2500 = 50 m. Jan: 30 + 40 = 70 m. Różnica **20 m**. 20 : 70 ≈ 0,2857, czyli **około 29%**.
**1 pkt** za 50 m, **1 pkt** za różnicę, **1 pkt** za procent liczony od drogi Jana. Pułapka: 20 : 50 = 40% to procent drogi Oli.
:::

## 9 | Poziom konkursowy: twierdzenie odwrotne i zadania z pomysłem {#konkurs}

Na egzaminie ósmoklasisty **twierdzenie odwrotne** nie obowiązuje. W Lubelskim Konkursie Matematycznym jest w zakresie etapu rejonowego (2026/27).

::: karta extra | Twierdzenie odwrotne
Jeżeli w trójkącie suma kwadratów dwóch krótszych boków jest równa kwadratowi najdłuższego, to ten trójkąt **jest prostokątny**. Zwykłe twierdzenie mówi: „jest kąt prosty, więc równość”. Odwrotne mówi: „jest równość, więc kąt prosty”. Gdy a² + b² > c² (c najdłuższy), trójkąt jest ostrokątny, a gdy a² + b² < c², rozwartokątny.
:::

::: adv | Zadanie K1 (2 pkt) | konkurs
Boki trójkąta mają długości 2√3, √13 i 5. Czy ten trójkąt jest prostokątny? Uzasadnij.

**Rozwiązanie.** Kwadraty boków: (2√3)² = 4 · 3 = 12, (√13)² = 13, 5² = 25. Najdłuższy jest bok 5, bo 25 to największy kwadrat. 12 + 13 = 25, więc na mocy twierdzenia odwrotnego trójkąt jest prostokątny.

**Punktacja:** 1 pkt za trzy kwadraty, 1 pkt za wniosek z powołaniem się na twierdzenie odwrotne. **Pułapka:** (2√3)² to nie 6 ani 4√3.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
Prostokątną kartkę ABCD o bokach |AB| = 8 cm i |BC| = 4 cm zgięto tak, że wierzchołek C znalazł się w punkcie A. Linia zgięcia przecina bok CD w punkcie E. Oblicz |CE|.

**Rozwiązanie.** Zgięcie nie zmienia długości, więc |AE| = |CE| = x. Wtedy |DE| = 8 − x, a |AD| = 4. W trójkącie ADE kąt przy D jest prosty, a AE leży naprzeciw niego:
x² = 4² + (8 − x)² = 16 + 64 − 16x + x². Po odjęciu x² zostaje 16x = 80, czyli **x = 5 cm**.
Sprawdzenie: 4² + 3² = 5².

**Punktacja:** 1 pkt za |AE| = |CE|, 1 pkt za równanie, 1 pkt za poprawny kwadrat różnicy, 1 pkt za wynik. **Pułapka:** (8 − x)² to 64 − 16x + x², a nie 64 − x².
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Pudełko w kształcie prostopadłościanu ma krawędzie 3 dm, 4 dm i 12 dm. Czy zmieści się w nim cienki prosty pręt o długości 13 dm?

**Rozwiązanie.** Najdłuższy odcinek w pudełku to przekątna prostopadłościanu. Przekątna dna: √(9 + 16) = 5 dm. Przekątna dna jest prostopadła do krawędzi pionowej, więc d = √(5² + 12²) = √169 = 13 dm. Pręt **zmieści się dokładnie** (jeśli pominiemy jego grubość).

**Punktacja:** 1 pkt za przekątną dna, 1 pkt za drugi trójkąt prostokątny, 1 pkt za wniosek. Ogólnie: d² = a² + b² + c².
:::

::: adv | Zadanie K4 (3 pkt) | konkurs
Uzasadnij, że dla każdej liczby całkowitej n > 1 liczby 2n, n² − 1, n² + 1 są bokami trójkąta prostokątnego.

**Rozwiązanie.** (2n)² + (n² − 1)² = 4n² + n⁴ − 2n² + 1 = n⁴ + 2n² + 1 = (n² + 1)². Liczby są dodatnie, bo n > 1, a równość pozwala użyć twierdzenia odwrotnego. Dla n = 2 dostajemy 4, 3, 5, dla n = 4: 8, 15, 17.

**Punktacja:** 1 pkt za rozpisanie kwadratów, 1 pkt za zwinięcie do (n² + 1)², 1 pkt za wniosek. **Pułapka:** sprawdzenie kilku wartości n nie jest uzasadnieniem dla wszystkich.
:::

## 10 | Test {#test}

::: test
? Trójkąt prostokątny ma boki 6 i 10, przy czym 10 to przeciwprostokątna. Trzeci bok ma długość
+ 8
- √136
- 4
- 16
! 10² − 6² = 64. Wynik √136 wychodzi, gdy dodasz zamiast odjąć.
? W trójkącie równoramiennym podstawa ma 16, ramię 10. Wysokość opuszczona na podstawę ma długość
+ 6
- 8
- √356
- 12
! Połowa podstawy to 8, więc h² = 100 − 64 = 36.
? Kwadrat ma bok 5. Jego przekątna ma długość
+ 5√2
- 10
- 25
- 5√3/2
! d = a√2 ≈ 7,1. Wzór z √3 dotyczy wysokości trójkąta równobocznego.
? Odcinek łączy punkty (−2, 1) i (4, 9). Jego długość to
+ 10
- 14
- √68
- 100
! Różnica x: 4 − (−2) = 6, różnica y: 8. √68 wychodzi przy pomyłce ze znakiem: 4 − 2 = 2.
? Przyprostokątne mają 4 i 5. Trzeci bok ma długość
+ √41
- 3
- 9
- 6
! Tu 5 jest przyprostokątną, więc trójka 3, 4, 5 nie pasuje. 16 + 25 = 41.
:::

## 11 | Słownik {#slownik}

::: slownik
Przyprostokątna :: każdy z dwóch boków trójkąta prostokątnego, które tworzą kąt prosty
Przeciwprostokątna :: bok leżący naprzeciw kąta prostego, najdłuższy w trójkącie prostokątnym
Twierdzenie Pitagorasa :: w trójkącie prostokątnym suma kwadratów długości przyprostokątnych jest równa kwadratowi długości przeciwprostokątnej
Twierdzenie odwrotne :: jeśli a² + b² = c² dla boków trójkąta, to trójkąt jest prostokątny (zakres konkursowy)
Trójka pitagorejska :: trzy liczby całkowite dodatnie spełniające a² + b² = c²
Dowód :: rozumowanie, które pokazuje, że zdanie jest prawdziwe w każdym przypadku
Wysokość trójkąta :: odcinek z wierzchołka na przeciwległy bok lub jego przedłużenie, prostopadły do tego boku
Ostrosłup prawidłowy :: ostrosłup, którego podstawa jest wielokątem foremnym, a spodek wysokości leży w jej środku
:::

## 12 | Fiszki {#fiszki}

::: fiszki
Szukam przeciwprostokątnej | dodaję kwadraty: c² = a² + b² | basic:podstawa
Szukam przyprostokątnej | odejmuję: a² = c² − b² | basic:podstawa
Przekątna kwadratu o boku a | a√2 | basic:podstawa
Wysokość trójkąta równobocznego o boku a | a√3/2 | basic:podstawa
Romb: boki trójkąta prostokątnego | połówki obu przekątnych i bok rombu | basic:podstawa
Trapez równoramienny: krótka przyprostokątna | połowa różnicy podstaw | exam:egzamin
Ściana boczna ostrosłupa prawidłowego | krawędź boczna jest przeciwprostokątną, przyprostokątne to wysokość ściany i połowa krawędzi podstawy | exam:egzamin
Długość odcinka w układzie | różnica x i różnica y to przyprostokątne | exam:egzamin
Kontrola wyniku | c większe od a i b, ale mniejsze niż a + b | understand:rozumienie
√(a² + b²) a a + b | to nie to samo: √(9 + 16) = 5, a 3 + 4 = 7 | error:pułapka
Przekątna prostopadłościanu | d² = a² + b² + c² | extra:konkurs
a² + b² < c² | trójkąt rozwartokątny (c najdłuższy) | extra:konkurs
:::

## 13 | Mosty i ciekawostki {#ciekawostki}

**Fizyka:** gdy idziesz 3 m na wschód i 4 m na północ, przemieszczenie ma 5 m, a droga 7 m. **Geografia:** odległość w terenie liczy się z odległości poziomej i różnicy wysokości. **Informatyka:** długość między dwoma punktami na ekranie gry to ten sam wzór.

::: karta extra | Starsze niż Pitagoras
Babilońska tabliczka sprzed około 3800 lat pokazuje, że tę regułę znano ponad tysiąc lat przed Pitagorasem. Dowodu na niej nie ma. Pomysł, by coś udowodnić raz na zawsze, pojawił się dopiero później.
:::

::: karta extra | 370 dowodów w jednej książce
Elisha Loomis zebrał 370 dowodów tego twierdzenia. To prawdopodobnie najczęściej dowodzone twierdzenie w matematyce.
:::

::: karta extra | Dowód prezydenta
Własny dowód podał w 1876 roku James Garfield, wtedy kongresmen, późniejszy 20. prezydent USA. Użył trapezu, czyli połowy dużego kwadratu z naszego dowodu.
:::

## 14 | Źródła {#zrodla}

- ZPE, „Twierdzenie Pitagorasa” (zpe.gov.pl/a/twierdzenie-pitagorasa/D1GY9IA10), pobrano: sformułowanie, dowód z kwadratem a + b, historia.
- OKE Poznań, zasady oceniania E8 z matematyki 2025 (omap_100_2505), pobrano: zakres „bez twierdzenia odwrotnego”, ostrosłup z krawędzią boczną liczoną ze ściany (zad. 21, 0–3 pkt). Widziany był klucz, bez treści arkusza.
- Zakres LKO 2026/27 (repo: `olimpiada/plany/LKO_2026_27/`): twierdzenie odwrotne w etapie II, geometria przestrzenna w etapie III.
- Missouri S&T, „The Pythagorean Theorem” oraz Physics World, „Pythagoras”: 370 dowodów, Garfield, tabliczka babilońska (wyniki wyszukiwania, nie pobrano całości).

## LOG ZMIAN — 2026-12-22

Nowa lekcja, pierwsza z matematyki w repo. Nowe klocki: `pit-kwadraty`, `pit-dowod`, `pit-znajdz`, `pit-polowki` (plik `mat_pitagoras.js`), nowy motyw `szablon/motywy/mat.css`. Wyniki zadań przeliczone skryptem. Do zrobienia: zewnętrzny audyt W1.
