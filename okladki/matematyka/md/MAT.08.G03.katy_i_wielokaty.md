---
kod: MAT-G03
tytul: Kąty, trójkąty i wielokąty
lead: Oderwij rogi trójkąta i złóż je razem, a zobaczysz, skąd bierze się 180°. Z tego jednego faktu wynikają prawie wszystkie zadania z kątami.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: kąty wierzchołkowe, przyległe, odpowiadające i naprzemianległe, suma kątów trójkąta, trójkąt równoramienny, wielokąty foremne, cechy przystawania, proste dowody; konkurs: kąt zewnętrzny, suma kątów wielokąta
powiazania: twierdzenie Pitagorasa (MAT-G01), pola i bryły (MAT-G02), równania (MAT-R01)
poziom: E8 + konkurs
wymaga: dodawanie i odejmowanie, proste równania
opis: Kąty przy prostych równoległych, suma kątów trójkąta z dowodem, trójkąt równoramienny, czworokąty, wielokąty foremne, przystawanie, dowody
zrodla: ZPE (mapa ZPE), zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja G03
---

::: minimum | Muszę umieć — 8 punktów
1. Kąty **przyległe** mają razem 180°, a **wierzchołkowe** są równe.
2. Przy prostych równoległych kąty **odpowiadające** są równe i **naprzemianległe** są równe.
3. Suma kątów trójkąta: **180°**, czworokąta: **360°**.
4. W trójkącie równoramiennym kąty **przy podstawie** są równe.
5. Trójkąt równoboczny ma trzy kąty po 60°.
6. W równoległoboku sąsiednie kąty mają razem 180°, a przeciwległe są równe.
7. Z trzech odcinków powstanie trójkąt, gdy najdłuższy jest **krótszy** niż suma dwóch pozostałych.
8. Suma kątów n-kąta: (n − 2) · 180°.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **α, β, γ** | greckie litery alfa, beta, gamma; nazwy kątów | α = 40° |
| **sieczna** | prosta, która przecina dwie inne | ukośna droga przez dwa tory |
| **kąt półpełny** | kąt o miarze 180°, linia prosta | otwarta na płasko książka |
| **dwusieczna** | półprosta dzieląca kąt na dwa równe | 80° na 40° i 40° |
| **wielokąt foremny** | ma równe boki i równe kąty | znak stop |
| **figury przystające** | takie same co do kształtu i wielkości | dwie kartki z jednego bloku |

## Przypomnienie {#przypomnienie}

1) Jaki kąt jest ostry, a jaki rozwarty? 2) Ile stopni ma kąt prosty? 3) Ile kątów prostych mieści się w kącie pełnym?

::: odp | Sprawdź
1) Ostry ma mniej niż 90°, rozwarty więcej niż 90° i mniej niż 180°. 2) 90°. 3) Cztery.
:::

## 1 | Wykład — dwie proste i sieczna {#wyklad}

Skrzyżuj dwa ołówki. Powstały cztery kąty, ale wystarczy zmierzyć **jeden**.

Kąt obok dopełnia go do linii prostej, czyli do 180°. To kąty **przyległe**. Kąt naprzeciwko też dopełnia tego samego sąsiada do 180°, więc musi być równy pierwszemu. To kąty **wierzchołkowe**.

Teraz dołóż drugą prostą, **równoległą** do pierwszej. Sieczna przecina obie pod tym samym nachyleniem. Górne przecięcie wygląda więc dokładnie jak dolne, tylko przesunięte. Kąty w tych samych miejscach nazywamy **odpowiadającymi**. A gdy połączysz to z kątami wierzchołkowymi, dostajesz **naprzemianległe**: leżą między prostymi, po dwóch stronach siecznej, jak w literze Z.

@klocek kat-rownolegle {p="od"} | Zmieniaj kąt i sprawdzaj cztery pary
@opis Dwie poziome proste równoległe i ukośna sieczna. Suwak zmienia kąt α od 30° do 150°. Przyciski wybierają parę. Wierzchołkowe: dwa równe kąty naprzeciw siebie przy górnym przecięciu. Przyległe: dwa kąty obok siebie, razem 180°, np. 60° i 120°. Odpowiadające: ten sam prawy górny kąt przy obu przecięciach, równe. Naprzemianległe: lewy dolny przy górnej prostej i prawy górny przy dolnej, równe. Wniosek: przy prostych równoległych z jednego kąta znamy wszystkie osiem.

::: karta understand | W skrócie — osiem kątów, dwie liczby
Przy dwóch równoległych i siecznej jest osiem kątów, ale tylko dwie różne miary: α i 180° − α. Kąty ostre są sobie równe i rozwarte są sobie równe. Wyjątkiem jest sieczna prostopadła, gdy wszystkie mają 90°.
:::

::: karta warning | Pułapka: proste muszą być równoległe
Jeśli w treści nie ma słowa „równoległe” ani figury, z której to wynika (prostokąt, trapez, równoległobok), nie wolno zakładać równości kątów.
:::

## 2 | Wykład — skąd się bierze 180° {#suma}

**Narysuj sam.** Wytnij z papieru dowolny trójkąt. Pokoloruj trzy rogi, oderwij je i ułóż wierzchołkami w jednym punkcie. Co powstało? Spróbuj z innym trójkątem: długim, płaskim, małym.

@klocek kat-trojkat {} | Oderwij rogi i złóż je przy linii
@opis Trójkąt z kątami α (niebieski), β (pomarańczowy) i γ (fioletowy); suwaki zmieniają α od 25° do 100° i β od 25° do 70°. Po naciśnięciu przycisku trzy wycinki układają się obok siebie na poziomej linii i dokładnie wypełniają kąt półpełny. Dla α = 70° i β = 50° kąt γ ma 60°. Wniosek: suma kątów każdego trójkąta wynosi 180°.

Składanie papieru przekonuje, ale nie jest dowodem, bo sprawdza jeden trójkąt. **Dowód** jest krótki. Przez górny wierzchołek poprowadź prostą równoległą do podstawy.

- Kąt po lewej stronie wierzchołka jest **naprzemianległy** do α, więc jest mu równy.
- Kąt po prawej jest naprzemianległy do β, więc jest mu równy.
- Między nimi leży γ. Wszystkie trzy tworzą linię prostą, czyli **α + γ + β = 180°**.

### Przykład 1 — brakujący kąt

Trójkąt ma kąty 35° i 72°. Trzeci: 180° − 35° − 72° = **73°**.

### Przykład 2 — trójkąt równoramienny

Kąt między równymi ramionami ma 40°. Na podstawę zostaje 140°, po równo: **70° i 70°**.

A jeśli 40° ma kąt **przy podstawie**? Drugi przy podstawie też ma 40°, a trzeci 180° − 80° = **100°**. Ta sama liczba, dwa różne trójkąty. Dlatego zawsze sprawdź, gdzie leży dany kąt.

::: karta basic | Kąt zewnętrzny
Przedłuż bok trójkąta. Kąt na zewnątrz jest przyległy do wewnętrznego, więc równa się **sumie dwóch pozostałych** kątów. Dla 35°, 72° i 73° kąt zewnętrzny przy 73° ma 107° = 35° + 72°.
:::

## 3 | Kiedy trójkąt istnieje i kiedy dwa są takie same {#przystawanie}

Z odcinków 3, 4 i 9 trójkąta nie zbudujesz: krótsze razem mają 7 i nie dosięgną końców dłuższego. **Najdłuższy bok musi być krótszy niż suma dwóch pozostałych.**

Dwa trójkąty są **przystające**, gdy można nałożyć jeden na drugi. Nie trzeba sprawdzać sześciu elementów, wystarczą trzy:

| Cecha | Co jest równe |
|---|---|
| **BBB** | trzy boki |
| **BKB** | dwa boki i kąt **między** nimi |
| **KBK** | bok i dwa kąty **przy nim** leżące |

::: karta warning | Pułapka: trzy kąty nie wystarczą
Dwa trójkąty równoboczne, mały i duży, mają te same kąty 60°, a nie są przystające. Nie ma cechy KKK.
:::

## 4 | Czworokąty {#czworokaty}

Przekątna dzieli czworokąt na dwa trójkąty, więc suma kątów to 2 · 180° = **360°**.

| Figura | Co wiem o kątach |
|---|---|
| **równoległobok, romb** | przeciwległe równe, sąsiednie razem 180° |
| **trapez** | dwa kąty przy jednym ramieniu razem 180° |
| **trapez równoramienny** | kąty przy każdej podstawie równe |
| **deltoid** | jedna para kątów przeciwległych równa |

### Przykład 3 — romb z przekątną

Kąt ostry rombu ma 50°. Przekątna wychodząca z tego kąta dzieli go na 25° i 25°, bo romb składa się wzdłuż niej na pół. Kąt rozwarty ma 180° − 50° = **130°**.

## 5 | Wykład — wielokąty {#wielokaty}

Skoro czworokąt to dwa trójkąty, to pięciokąt to trzy, a sześciokąt cztery. Wybierz jeden wierzchołek i poprowadź z niego wszystkie przekątne.

@klocek kat-wielokat {n="5"} | Ile trójkątów mieści się w wielokącie?
@opis Wielokąt foremny o liczbie boków od 3 do 10, podzielony przerywanymi przekątnymi z jednego zaznaczonego wierzchołka na ponumerowane trójkąty. Dla pięciokąta są dwie przekątne i trzy trójkąty, suma kątów 3 · 180° = 540°, a jeden kąt pięciokąta foremnego ma 108°. Dla sześciokąta: cztery trójkąty, 720°, kąt 120°. Dla ośmiokąta: sześć trójkątów, 1080°, kąt 135°. Wniosek: trójkątów jest o dwa mniej niż boków, stąd wzór (n − 2) · 180°.

| Wielokąt foremny | Suma kątów | Jeden kąt |
|---|---|---|
| trójkąt | 180° | 60° |
| kwadrat | 360° | 90° |
| pięciokąt | 540° | 108° |
| sześciokąt | 720° | 120° |
| ośmiokąt | 1080° | 135° |

::: karta understand | W skrócie — dlaczego minus dwa
Wierzchołek startowy nie łączy się przekątną sam ze sobą ani z dwoma sąsiadami. Pierwszy i ostatni trójkąt „zużywają” po dwa boki wielokąta, pozostałe po jednym. Dlatego trójkątów jest o dwa mniej niż boków.
:::

## 6 | Jak pisać dowód na egzaminie {#dowod}

Dowód to **łańcuch zdań**, w którym każde ma powód. Trzy zdania zwykle wystarczą.

**Zadanie.** Kąty α i β są przyległe. Uzasadnij, że ich dwusieczne są prostopadłe.

1. Kąty przyległe, więc α + β = 180°.
2. Dwusieczne dzielą kąty na pół, więc między nimi jest kąt α : 2 + β : 2.
3. To (α + β) : 2 = 180° : 2 = **90°**, czyli dwusieczne są prostopadłe.

::: karta warning | Pułapka: „widać na rysunku”
Zmierzenie kąta albo podanie przykładu z liczbami nie jest dowodem. Pisz literami i za każdym razem dodaj **dlaczego**.
:::

## 7 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| Wierzchołkowe dają razem 180° | są równe | 180° dają przyległe. |
| Równoramienny, dane 40°, zawsze 70° i 70° | zależy, gdzie leży 40° | Przy podstawie: 40°, 40°, 100°. |
| Suma kątów pięciokąta 5 · 180° | 3 · 180° | Trójkątów jest o dwa mniej niż boków. |
| Boki 2, 3, 5 tworzą trójkąt | nie | 2 + 3 = 5, odcinki się położą. |
| Kąt równoległoboku 70°, wszystkie 70° | 70° i 110° | Sąsiednie mają razem 180°. |
| Trzy równe kąty, więc przystające | tylko podobne | Potrzebny jest choć jeden bok. |
:::

::: mity | Mity
Większy trójkąt ma większą sumę kątów. || Każdy ma 180°, od znaczka po boisko.
Trójkąt może mieć dwa kąty rozwarte. || Dwa kąty większe od 90° dałyby razem więcej niż 180°.
:::

## 8 | Mapa pojęć {#mapa}

::: drzewo
- Kąty
  - przecięcie dwóch prostych
    - wierzchołkowe: równe
    - przyległe: razem 180°
  - proste równoległe i sieczna
    - odpowiadające: równe
    - naprzemianległe: równe
      - stąd suma kątów trójkąta 180°
        - czworokąt 360°
        - n-kąt (n − 2) · 180°
- Trójkąty
  - równoramienny: równe kąty przy podstawie
  - przystawanie: BBB, BKB, KBK
:::

## 9 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Jeden z kątów przyległych jest cztery razy większy od drugiego. Mniejszy ma miarę

- A. 36°
- B. 45°
- C. 72°
- D. 144°
:::
::: odp | Rozwiązanie
**A.** Razem 5 części to 180°, jedna to 36°.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. Trójkąt o kątach 35° i 55° jest prostokątny.
2. Trójkąt równoramienny może mieć przy podstawie kąt 100°.
:::
::: odp | Rozwiązanie
1. **Prawda**, trzeci kąt ma 90°.
2. **Fałsz**, dwa kąty po 100° to już 200°.
:::

::: karta exam | Zadanie 3 (0–2)
Jeden kąt równoległoboku jest o 40° większy od drugiego. Oblicz wszystkie kąty.
:::
::: odp | Rozwiązanie i punktacja
To kąty sąsiednie: x + (x + 40°) = 180°, x = 70°. Kąty: **70°, 110°, 70°, 110°**.
**1 pkt** za równanie, **1 pkt** za wynik.
:::

::: karta exam | Zadanie 4 (0–3)
W pięciokącie foremnym ABCDE poprowadzono przekątną AC. Oblicz kąty BAC i CAE.
:::
::: odp | Rozwiązanie i punktacja
Kąt pięciokąta foremnego: 540° : 5 = 108°. Trójkąt ABC ma AB = BC, więc kąt BAC = (180° − 108°) : 2 = **36°**. Kąt CAE = 108° − 36° = **72°**.
**1 pkt** za 108°, **1 pkt** za 36°, **1 pkt** za 72°.
:::

::: karta exam | Zadanie 5 (0–2), dowód
W trójkącie ABC kąt przy wierzchołku A jest równy sumie kątów przy B i C. Uzasadnij, że trójkąt jest prostokątny.
:::
::: odp | Rozwiązanie i punktacja
α = β + γ. Suma kątów: α + β + γ = 180°, więc α + α = 180° i α = **90°**.
**1 pkt** za wykorzystanie sumy kątów, **1 pkt** za pełny wniosek.
:::

## 10 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Kąt zewnętrzny wielokąta foremnego ma 24°. Ile boków ma wielokąt i jaka jest suma jego kątów wewnętrznych?

**Rozwiązanie.** Idąc dookoła, przy każdym wierzchołku skręcam o kąt zewnętrzny, a cały obrót to 360°. Boków jest 360 : 24 = **15**. Suma: 13 · 180° = **2340°**.

**Punktacja:** 1 pkt za sumę 360°, 1 pkt za 15, 1 pkt za 2340°. **Pułapka:** kąt wewnętrzny ma 156°, a nie 24°.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
W trójkącie ABC jest AB = AC. Na boku AC leży punkt D taki, że AD = BD = BC. Oblicz kąty trójkąta ABC.

**Rozwiązanie.** Niech kąt przy A ma x. AD = BD, więc kąt ABD też ma x. Kąt BDC jest zewnętrzny dla trójkąta ABD: ma 2x. BD = BC, więc kąt przy C też ma 2x. AB = AC, więc cały kąt przy B ma 2x. Razem 5x = 180°, x = **36°**. Kąty: **36°, 72°, 72°**.

**Punktacja:** po 1 pkt za kąt ABD, kąt BDC, równanie i wynik. **Pułapka:** kąt ABD to tylko część kąta przy B.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Jaki kąt (mniejszy od 180°) tworzą wskazówki zegara o 15:30?

**Rozwiązanie.** Od dwunastej: minutowa jest na 180°. Godzinowa w ciągu godziny przechodzi 30°, więc o 15:30 jest na 3,5 · 30° = 105°. Różnica: **75°**.

**Punktacja:** 1 pkt za minutową, 1 pkt za godzinową, 1 pkt za wynik. **Pułapka:** odpowiedź 90° pomija ruch wskazówki godzinowej.
:::

## 11 | Test {#test}

::: test
? Kąty naprzemianległe przy prostych równoległych
+ są równe
- mają razem 180°
- mają razem 90°
- mogą być dowolne
! Tworzą literę Z.
? Trójkąt ma kąty 48° i 62°. Trzeci ma
+ 70°
- 110°
- 80°
- 14°
! 180 − 48 − 62 = 70.
? Z których odcinków można zbudować trójkąt?
+ 4, 6, 9
- 2, 3, 6
- 5, 5, 10
- 1, 4, 7
! 4 + 6 = 10 i to więcej niż 9.
? Suma kątów sześciokąta to
+ 720°
- 1080°
- 540°
- 360°
! 4 trójkąty po 180°.
? Która informacja nie wystarczy, by trójkąty były przystające?
+ trzy równe kąty
- trzy równe boki
- dwa boki i kąt między nimi
- bok i dwa kąty przy nim
! Trójkąty o równych kątach mogą mieć różną wielkość.
:::

## 12 | Słownik {#slownik}

::: slownik
Kąty wierzchołkowe :: dwa kąty naprzeciw siebie przy przecięciu dwóch prostych; są równe
Kąty przyległe :: dwa kąty o wspólnym ramieniu, tworzące razem kąt półpełny
Kąty odpowiadające :: kąty w tym samym miejscu przy dwóch prostych przeciętych sieczną
Kąty naprzemianległe :: kąty między prostymi, po dwóch stronach siecznej
Sieczna :: prosta przecinająca dwie inne proste
Dwusieczna :: półprosta dzieląca kąt na dwa równe kąty
Kąt zewnętrzny trójkąta :: kąt przyległy do kąta wewnętrznego trójkąta
Wielokąt foremny :: wielokąt o równych bokach i równych kątach
Trójkąty przystające :: trójkąty, które można na siebie nałożyć
:::

## 13 | Fiszki {#fiszki}

::: fiszki
Suma kątów trójkąta | 180° | basic:podstawa
Suma kątów czworokąta | 360° | basic:podstawa
Kąty wierzchołkowe | równe | basic:podstawa
Kąty przyległe | razem 180° | basic:podstawa
Trójkąt równoramienny | równe kąty przy podstawie | basic:podstawa
Suma kątów n-kąta | (n − 2) · 180° | exam:egzamin
Kąt pięciokąta foremnego | 108° | exam:egzamin
Kąt sześciokąta foremnego | 120° | exam:egzamin
Cechy przystawania | BBB, BKB, KBK | exam:dowody
Warunek trójkąta | najdłuższy bok krótszy od sumy dwóch pozostałych | exam:egzamin
Kąt zewnętrzny trójkąta | suma dwóch wewnętrznych, które do niego nie przylegają | extra:konkurs
Suma kątów zewnętrznych wielokąta (po jednym) | 360° | extra:konkurs
:::

## 14 | Mosty i ciekawostki {#ciekawostki}

**Fizyka:** kąt odbicia światła jest równy kątowi padania. **Chemia:** cząsteczka metanu tworzy kąty około 109,5°. **Geografia:** wysokość Słońca nad horyzontem to też kąt.

::: karta extra | Dlaczego 360 stopni?
Podział koła na 360 części wiąże się ze starożytną Mezopotamią, gdzie liczono szóstkami i sześćdziesiątkami. Liczba 360 ma aż 24 dzielniki, więc wygodnie dzieli się ją na równe części.
:::

::: karta extra | Plaster miodu
Jednakowymi wielokątami foremnymi pokryjesz podłogę bez luk tylko na trzy sposoby: trójkątami, kwadratami i sześciokątami. Tylko ich kąty mieszczą się całkowitą liczbę razy w 360°.
:::

::: karta extra | Trójkąt o sumie 270°
Na kuli wszystko się zmienia. Idź z bieguna na równik, przejdź ćwierć równika i wróć na biegun. Powstał trójkąt z trzema kątami prostymi.
:::

## 15 | Źródła {#zrodla}

- ZPE: kąty i ich własności, suma kątów trójkąta, wielokąty (adresy w `matematyka/plany/MAPA_ZPE.md`; wyniki wyszukiwania, nie pobrano).
- Typ zadania 9 i 13 z próbnego egzaminu CKE, grudzień 2026 (lekcja MAT-E01).

## LOG ZMIAN — 2026-12-22

Nowa lekcja, brakujący dział geometrii. Klocki `kat-rownolegle`, `kat-trojkat`, `kat-wielokat` (plik `mat_plaszczyzna.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
