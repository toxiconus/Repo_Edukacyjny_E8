---
kod: MAT-G06
tytul: Symetrie, symetralna i dwusieczna
lead: Złóż kartkę albo obróć ją do góry nogami. Te dwa ruchy to cała symetria, a symetralna i dwusieczna to linie zgięcia odcinka i kąta.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: klasy IV–VI dział IX (figury osiowosymetryczne), klasy VII–VIII dział XV (symetralna, dwusieczna, symetria osiowa i środkowa); konkurs: najkrótsza droga i odbicia
powiazania: kąty i wielokąty (MAT-G03), układ współrzędnych (MAT-G04), okrąg i koło (MAT-G05), uzasadnij (MAT-R03)
poziom: E8 + konkurs
wymaga: rodzaje czworokątów, punkty w układzie współrzędnych
opis: Oś i środek symetrii, figury osiowosymetryczne i środkowosymetryczne, odbicia w układzie współrzędnych, symetralna odcinka, dwusieczna kąta, zadania
zrodla: podstawa programowa i ZPE (mapa ZPE), zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja G06
---

::: minimum | Muszę umieć — 7 punktów
1. **Oś symetrii** to linia zgięcia: obie części figury się pokrywają.
2. **Środek symetrii** to punkt obrotu: po obrocie o 180° figura wygląda tak samo.
3. Liczba osi: kwadrat 4, prostokąt 2, romb 2, trójkąt równoboczny 3, równoległobok 0.
4. Odbicie względem **osi x** zmienia znak y, względem **osi y** zmienia znak x, względem punktu **(0, 0)** oba znaki.
5. **Symetralna** jest prostopadła do odcinka i przechodzi przez jego środek.
6. Każdy punkt symetralnej jest **tak samo daleko od obu końców** odcinka.
7. **Dwusieczna** dzieli kąt na dwa równe, a jej punkty są tak samo daleko od ramion.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **symetria osiowa** | odbicie jak w lustrze, względem prostej | odbicie w jeziorze |
| **symetria środkowa** | obrót o 180° wokół punktu | karta do gry |
| **figura osiowosymetryczna** | ma co najmniej jedną oś symetrii | motyl, litera A |
| **figura środkowosymetryczna** | ma środek symetrii | litera S, równoległobok |
| **A′** | czytaj „A prim”: obraz punktu A | A = (2, 3), A′ = (−2, 3) |
| **symetralna** | oś odcinka | linia zgięcia, gdy końce się spotkają |
| **dwusieczna** | półprosta dzieląca kąt na połowy | przekątna kwadratu |

## Przypomnienie {#przypomnienie}

1) Ile stopni ma półobrót? 2) W którą stronę od środka układu leży punkt (−3, 0)? 3) Jak mierzy się odległość punktu od prostej?

::: odp | Sprawdź
1) 180°. 2) W lewo. 3) Pod kątem prostym do tej prostej.
:::

## 1 | Wykład — dwa ruchy {#wyklad}

**Ruch pierwszy: złożenie.** Weź kartkę w kształcie serca i zegnij ją wzdłuż środka. Obie połowy nakładają się idealnie. Linia zgięcia to **oś symetrii**. Tak samo działa lustro: twój nos i nos w odbiciu są tak samo daleko od szyby, po przeciwnych stronach.

**Ruch drugi: obrót o pół obrotu.** Weź kartę do gry i odwróć ją do góry nogami. Wygląda tak samo. Punkt, wokół którego ją obróciłeś, to **środek symetrii**. Litera S nie ma żadnej osi, a po półobrocie znowu jest literą S.

To są różne ruchy. Figura może mieć tylko oś (serce), tylko środek (S), jedno i drugie (prostokąt) albo nic.

Obraz punktu znajdziesz tak:

- **względem prostej:** poprowadź od punktu linię prostopadłą do osi i idź **tyle samo** po drugiej stronie,
- **względem punktu:** poprowadź linię prostą przez środek i idź **tyle samo** dalej.

::: karta understand | W skrócie — co się nie zmienia
Odbicie i obrót niczego nie rozciągają. Długości, kąty, obwód i pole pozostają takie same, więc figura i jej obraz są przystające. Punkt leżący na osi zostaje na swoim miejscu.
:::

## 2 | Ile osi ma figura {#osie}

Najpewniejszy sposób to wyobrazić sobie zginanie. Czy rogi trafią na rogi?

@klocek sym-osie {f="prostokat"} | Zgadnij, potem odkryj
@opis Siedem figur do wyboru: kwadrat, prostokąt, romb, równoległobok, trapez równoramienny, trójkąt równoboczny i sześciokąt foremny. Najpierw widać samą niebieską figurę z pytaniem. Po naciśnięciu „Pokaż osie” pojawiają się czerwone przerywane osie i fioletowy punkt, jeśli figura ma środek symetrii, oraz liczba osi i wyjaśnienie. Wniosek: przekątna prostokąta i równoległoboku nie jest osią, a wielokąt foremny ma tyle osi, ile boków.

| Figura | Osie | Środek symetrii |
|---|---|---|
| kwadrat | 4 | tak |
| prostokąt (nie kwadrat) | 2 | tak |
| romb (nie kwadrat) | 2 | tak |
| równoległobok (zwykły) | 0 | tak |
| trapez równoramienny | 1 | nie |
| trójkąt równoramienny | 1 | nie |
| trójkąt równoboczny | 3 | nie |
| koło | nieskończenie wiele | tak |

::: karta warning | Przekątna prostokąta to nie oś
Dzieli prostokąt na dwa jednakowe trójkąty, a mimo to nie jest osią. Zegnij kartkę A4 po przekątnej: rogi się nie spotkają. Jednakowe połówki to za mało, muszą się jeszcze **nałożyć przez zgięcie**.
:::

## 3 | Odbicia w układzie współrzędnych {#uklad}

@klocek sym-odbicie {o="y"} | Co dzieje się ze znakami?
@opis Układ współrzędnych z niebieskim trójkątem A(1, 1), B(5, 2), C(2, 4). W pętli jego pomarańczowa kopia przechodzi na drugą stronę osi y, osi x albo obraca się o 180° wokół początku układu; wybiera się to przyciskiem, a oś lub punkt są fioletowe. Na końcu przerywane linie łączą punkty z obrazami i pojawiają się współrzędne A′, B′, C′. Wniosek: odbicie względem osi y zmienia znak x, względem osi x zmienia znak y, a względem punktu (0, 0) oba znaki.

| Symetria względem | Punkt (x, y) przechodzi na | Przykład dla (2, 3) |
|---|---|---|
| osi x | (x, −y) | (2, −3) |
| osi y | (−x, y) | (−2, 3) |
| początku układu | (−x, −y) | (−2, −3) |

::: karta understand | W skrócie — jak nie pomylić osi
Oś, względem której odbijasz, **zachowuje swoją literę**. Oś x: x zostaje, zmienia się y. Oś y: y zostaje, zmienia się x. Najszybciej sprawdzisz to małym szkicem.
:::

## 4 | Wykład — symetralna i dwusieczna {#symetralna}

Dwie wioski, A i B, chcą wspólnego przystanku, do którego obie będą miały **tak samo daleko**. Środek drogi między nimi jest dobrym miejscem, ale nie jedynym. Pasuje każdy punkt prostej, która przecina odcinek AB w połowie i pod kątem prostym. To **symetralna**.

Dlaczego? Bo jest osią symetrii odcinka. Po zgięciu wzdłuż niej A trafia na B, więc odcinek PA nakłada się na PB. Muszą być równe.

**Dwusieczna** robi to samo z kątem. Jest linią zgięcia, przy której jedno ramię trafia na drugie. Dlatego dzieli kąt na dwa równe, a każdy jej punkt jest tak samo daleko od obu ramion.

@klocek sym-rowno {t="symetralna" p="5"} | Przesuń punkt P
@opis Tryb pierwszy: poziomy odcinek AB i fioletowa przerywana symetralna z kątem prostym; punkt P przesuwany suwakiem łączą z A i B niebieski i pomarańczowy odcinek, zawsze równe, a długość jest podana pod spodem. Tryb drugi: kąt 50° z dwusieczną dzielącą go na dwa po 25°; z punktu P prowadzą dwa równe odcinki prostopadłe do ramion. Wniosek: punkt symetralnej jest równo oddalony od końców odcinka, a punkt dwusiecznej od ramion kąta.

::: karta warning | Symetralna to nie wysokość
W trójkącie **symetralna boku** przechodzi przez jego środek, ale nie musi trafić w wierzchołek. **Wysokość** wychodzi z wierzchołka, ale nie musi trafić w środek boku. Pokrywają się tylko przy podstawie trójkąta równoramiennego.
:::

### Przykład krok po kroku

W trójkącie ABC symetralna boku AC przecina bok BC w punkcie D. AB = 7 cm, BC = 11 cm. Oblicz obwód trójkąta ABD.

1. **Co wiem o D?** Leży na symetralnej AC, więc DA = DC.
2. **Czego szukam?** Obwód ABD = AB + BD + DA.
3. **Zamieniam DA na DC:** AB + BD + DC.
4. **Zauważam:** BD + DC to cały bok BC.
5. **Liczę:** 7 + 11 = **18 cm**.

## 5 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| Prostokąt ma 4 osie symetrii | 2 | Przekątne nie są osiami. |
| Równoległobok ma 2 osie | nie ma żadnej | Ma tylko środek symetrii. |
| (2, 3) względem osi x to (−2, 3) | (2, −3) | Przy osi x zostaje x. |
| Trójkąt równoboczny ma środek symetrii | nie ma | Po półobrocie czubek jest na dole. |
| Symetralna to każda prosta przez środek odcinka | musi być też prostopadła | Inaczej końce się nie pokryją. |
| Odległość od ramienia mierzona „na skos” | pod kątem prostym | Najkrótsza droga jest prostopadła. |
:::

::: mity
Jeśli prosta dzieli figurę na dwie równe części, to jest osią symetrii. || Części muszą się jeszcze pokryć po zgięciu.
Każda figura ze środkiem symetrii ma też oś. || Równoległobok i litera S mają tylko środek.
:::

## 6 | Mapa pojęć {#mapa}

::: drzewo
- Symetrie
  - osiowa: zgięcie
    - osie figur
    - odcinek: symetralna
      - PA = PB
    - kąt: dwusieczna
      - równe odległości od ramion
    - układ: oś x zmienia y, oś y zmienia x
  - środkowa: obrót o 180°
    - układ: zmieniają się oba znaki
  - zachowują długości, kąty i pola
:::

## 7 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Która figura ma środek symetrii, ale nie ma osi symetrii?

- A. romb o kątach 60° i 120°
- B. trójkąt równoboczny
- C. równoległobok o bokach 5 cm i 8 cm i kącie 50°
- D. trapez równoramienny
:::
::: odp | Rozwiązanie
**C.** Romb ma dwie osie, trójkąt równoboczny trzy, a trapez równoramienny jedną.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. Punkt symetryczny do (−4, 1) względem osi y to (4, 1).
2. Pole figury odbitej względem prostej może być większe niż przed odbiciem.
:::
::: odp | Rozwiązanie
1. **Prawda.** Zmienia się znak x.
2. **Fałsz.** Odbicie zachowuje pole.
:::

::: karta exam | Zadanie 3 (0–2)
Punkt P leży na symetralnej odcinka AB. Odcinek AB ma 10 cm, a obwód trójkąta ABP wynosi 34 cm. Oblicz długość odcinka AP i odległość punktu P od odcinka AB.
:::
::: odp | Rozwiązanie i punktacja
AP = BP = (34 − 10) : 2 = **12 cm**. Symetralna dzieli AB na połowy po 5 cm, więc odległość h spełnia h² = 12² − 5² = 119, czyli **h = √119 cm**.
**1 pkt** za AP, **1 pkt** za odległość.
:::

::: karta exam | Zadanie 4 (0–3)
Punkt A ma współrzędne (−3, 2). Punkt B jest symetryczny do A względem osi y, a punkt C jest symetryczny do A względem początku układu. Podaj współrzędne B i C oraz oblicz pole trójkąta ABC.
:::
::: odp | Rozwiązanie i punktacja
B = (3, 2), C = (3, −2). AB jest poziomy i ma 6, BC jest pionowy i ma 4, więc kąt B jest prosty. Pole: 6 · 4 : 2 = **12**.
**1 pkt** za B, **1 pkt** za C, **1 pkt** za pole.
:::

::: karta exam | Zadanie 5 (0–2)
Uzasadnij, że dwusieczne dwóch kątów przyległych są prostopadłe.
:::
::: odp | Rozwiązanie i punktacja
Kąty przyległe: α i β, przy czym α + β = 180°. Dwusieczne tworzą kąt α : 2 + β : 2 = (α + β) : 2 = 180° : 2 = 90°, więc są prostopadłe.
**1 pkt** za oznaczenia i α + β = 180°, **1 pkt** za rachunek z wnioskiem.
:::

## 8 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (4 pkt) | konkurs
Koń stoi w punkcie A, 3 km od prostej rzeki. Stajnia B jest po tej samej stronie, 5 km od rzeki. Punkty na brzegu leżące najbliżej A i B dzieli 6 km. Koń chce się napić i wrócić do stajni najkrótszą drogą. Ile kilometrów przejdzie?

**Rozwiązanie.** Odbij stajnię względem rzeki. Droga od brzegu do B jest tak samo długa jak do B′, więc szukamy najkrótszej drogi z A do B′, a to odcinek prosty. Przyprostokątne: 6 km i 3 + 5 = 8 km. Droga: √(36 + 64) = **10 km**.

**Punktacja:** 1 pkt za odbicie, 1 pkt za równość dróg, 1 pkt za 8 km, 1 pkt za wynik. **Pułapka:** droga najpierw prosto do rzeki ma 3 + √(36 + 25), czyli prawie 10,8 km.
:::

::: adv | Zadanie K2 (3 pkt) | konkurs
Dwie sąsiednie osie symetrii wielokąta foremnego przecinają się pod kątem 15°. Ile boków ma ten wielokąt?

**Rozwiązanie.** Wielokąt foremny o n bokach ma n osi. Dzielą one półobrót na n równych części, więc sąsiednie tworzą kąt 180° : n. 180 : 15 = **12** boków.

**Punktacja:** 1 pkt za liczbę osi, 1 pkt za 180° : n, 1 pkt za wynik. **Pułapka:** 360° : 15° = 24 to liczba półprostych, a nie osi.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Punkt P odbito względem osi x, a otrzymany punkt odbito względem osi y. Uzasadnij, że wynik jest taki sam jak w symetrii względem początku układu.

**Rozwiązanie.** P = (x, y). Po pierwszym odbiciu: (x, −y). Po drugim: (−x, −y). To dokładnie obraz P w symetrii względem (0, 0).

**Punktacja:** po 1 pkt za każde odbicie, 1 pkt za wniosek. **Pułapka:** dowód na jednym punkcie z liczbami to tylko przykład.
:::

## 9 | Test {#test}

::: test
? Ile osi symetrii ma romb, który nie jest kwadratem?
+ 2
- 4
- 0
- 1
! Osiami są jego przekątne.
? Punkt (5, −2) odbito względem początku układu. Otrzymano
+ (−5, 2)
- (5, 2)
- (−5, −2)
- (−2, 5)
! Zmieniają się oba znaki.
? Punkt P jest tak samo daleko od A i od B. Na pewno leży
+ na symetralnej odcinka AB
- na odcinku AB
- na dwusiecznej kąta
- na prostej AB
! Odległość jest liczona od końców odcinka, więc chodzi o symetralną.
? Dwusieczna podzieliła kąt na dwa kąty po 34°. Cały kąt miał
+ 68°
- 17°
- 34°
- 146°
! 2 · 34° = 68°.
? Która wielka litera ma środek symetrii, a nie ma osi?
+ N
- H
- A
- E
! H ma i osie, i środek. A i E mają tylko oś.
:::

## 10 | Słownik {#slownik}

::: slownik
Oś symetrii :: prosta, wzdłuż której można zgiąć figurę tak, że części się pokryją
Środek symetrii :: punkt, wokół którego obrót o 180° nakłada figurę na siebie
Symetria osiowa :: odbicie względem prostej
Symetria środkowa :: odbicie względem punktu, czyli obrót o 180°
Obraz punktu :: punkt otrzymany po odbiciu, oznaczany znakiem prim
Symetralna odcinka :: prosta prostopadła do odcinka, przechodząca przez jego środek
Dwusieczna kąta :: półprosta dzieląca kąt na dwa równe
Wielokąt foremny :: wielokąt o równych bokach i równych kątach
:::

## 11 | Fiszki {#fiszki}

::: fiszki
Osie symetrii kwadratu | 4 | basic:podstawa
Osie symetrii prostokąta | 2 | exam:pułapka
Osie symetrii równoległoboku | 0 | exam:pułapka
Osie symetrii trójkąta równobocznego | 3 | basic:podstawa
Osie n-kąta foremnego | n | extra:konkurs
(x, y) względem osi x | (x, −y) | exam:egzamin
(x, y) względem osi y | (−x, y) | exam:egzamin
(x, y) względem (0, 0) | (−x, −y) | exam:egzamin
Punkt P na symetralnej AB | PA = PB | basic:podstawa
Punkt na dwusiecznej | tak samo daleko od ramion | basic:podstawa
Symetralna: dwa warunki | przez środek i prostopadle | exam:egzamin
Co zachowuje odbicie | długości, kąty, pola | understand:rozumienie
:::

## 12 | Mosty i ciekawostki {#ciekawostki}

**Fizyka:** obraz w lustrze płaskim leży tak samo daleko za szybą, jak przedmiot przed nią. **Biologia:** motyl i człowiek mają z zewnątrz symetrię dwuboczną, a rozgwiazda promienistą. **Chemia:** cząsteczka wody ma oś symetrii przechodzącą przez atom tlenu.

::: karta extra | Dlaczego karetka ma napis od tyłu
Na masce niektórych karetek słowo „AMBULANS” jest zapisane w odbiciu lustrzanym. Kierowca jadący przed nią widzi je w lusterku wstecznym już poprawnie.
:::

::: karta extra | W środku nie jesteśmy symetryczni
Z zewnątrz lewa i prawa strona ciała są podobne, ale serce leży bardziej po lewej, a wątroba po prawej. U niewielu ludzi narządy są ułożone odwrotnie, jak w lustrze.
:::

::: karta extra | Słowa z osią symetrii
Słowo KOD napisane wielkimi literami ma poziomą oś symetrii: przyłóż lusterko pod napis i przeczytasz to samo. Podobnie działa BOK i DECH.
:::

## 13 | Źródła {#zrodla}

- ZPE: „Symetralna odcinka”, „Dwusieczna kąta”, „Symetrie: podsumowanie” (adresy w `matematyka/plany/MAPA_ZPE.md`; wyniki wyszukiwania, nie pobrano całości).
- Podstawa programowa matematyki, klasy VII–VIII, dział XV: zpe.gov.pl (pobrano streszczenie działów).
- Ciekawostki z wiedzy ogólnej, do potwierdzenia w W1.

## LOG ZMIAN — 2026-12-22

Nowa lekcja, brakujący dział XV podstawy. Klocki `sym-odbicie`, `sym-osie`, `sym-rowno` (plik `mat_symetrie.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
