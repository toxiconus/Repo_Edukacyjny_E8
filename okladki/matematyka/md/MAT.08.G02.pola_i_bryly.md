---
kod: MAT-G02
tytul: Pola figur, graniastosłupy i ostrosłupy
lead: Po tej lekcji będziesz wiedzieć, skąd biorą się wzory na pola i objętości, i znajdziesz właściwą podstawę nawet wtedy, gdy bryła leży na boku.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: pola wielokątów, graniastosłupy proste, ostrosłupy prawidłowe, jednostki pola i objętości
powiazania: twierdzenie Pitagorasa (MAT-G01), równania (MAT-R01), próbny egzamin (MAT-E01)
poziom: E8 + konkurs
wymaga: pole prostokąta, twierdzenie Pitagorasa
opis: Pola z przekładania kawałków, część zacieniowana, siatka i objętość graniastosłupa, ostrosłup, jednostki, zadania E8 i konkursowe
zrodla: ZPE, próbny egzamin CKE z grudnia 2026
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja G02
---

::: minimum | Muszę umieć — 8 punktów
1. Równoległobok: P = a · h. Trójkąt: P = a · h : 2. Trapez: P = (a + b) · h : 2.
2. Romb i deltoid: połowa iloczynu przekątnych, P = d₁ · d₂ : 2.
3. **Wysokość jest prostopadła** do boku, na który opada.
4. Dziwna figura: podziel ją na proste kawałki albo odejmij resztę od całości.
5. Graniastosłup: **V = Pp · H**, pole boczne = obwód podstawy · H, do tego dwie podstawy.
6. Ostrosłup: **V = Pp · H : 3**, a do ścian bocznych potrzebna jest wysokość ściany h.
7. Podstawa to jedna z dwóch jednakowych, równoległych ścian, niekoniecznie ta na dole.
8. 1 dm³ = 1 litr = 1000 cm³; 1 m² = 10 000 cm².
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo lub znak | Co znaczy |
|---|---|
| **wysokość figury** h | odcinek prostopadły do podstawy, od niej do przeciwległego boku lub wierzchołka |
| **graniastosłup prosty** | bryła o dwóch jednakowych, równoległych podstawach i prostokątnych ścianach bocznych |
| **ostrosłup** | bryła o jednej podstawie i trójkątnych ścianach schodzących się w wierzchołku |
| **prawidłowy** | w podstawie jest wielokąt foremny, np. kwadrat lub trójkąt równoboczny |
| Pp, Pb, Pc | pole podstawy, pole boczne, pole całkowite |
| H | wysokość bryły |
| h ściany | wysokość trójkąta, który jest ścianą boczną ostrosłupa |
| V | objętość, ile miejsca zajmuje bryła |

## Przypomnienie {#przypomnienie}

1) Pole prostokąta 7 cm na 4 cm? 2) Przeciwprostokątna w trójkącie o przyprostokątnych 6 i 8? 3) Obwód kwadratu o boku 5 cm?

::: odp | Sprawdź
1) 28 cm². 2) 10. 3) 20 cm.
:::

## 1 | Wykład — wszystkie pola z jednego prostokąta {#pola}

Pole prostokąta łatwo zrozumieć: liczysz, ile kratek się w nim mieści. Rząd ma a kratek, rzędów jest h, więc razem a · h. A co z figurami, których boki są pochyłe?

**Przełóż kawałek.** Z równoległoboku odetnij trójkąt wzdłuż wysokości i przesuń go na drugą stronę. Powstanie prostokąt. Niczego nie dodałeś ani nie zabrałeś, więc pole jest to samo: a · h.

**Dołóż kopię.** Weź dwa jednakowe trójkąty i jeden obróć o pół obrotu. Złożą się w równoległobok. Jeden trójkąt to połowa, dlatego we wzorze jest dzielenie przez 2. To samo działa z trapezem: dwa trapezy dają równoległobok o podstawie a + b.

::: karta basic | Zrób sam z papieru
Wytnij dwa jednakowe trójkąty o dowolnym kształcie. Spróbuj ułożyć z nich równoległobok. Ile różnych równoległoboków da się ułożyć?

::: odp | Odpowiedź
Trzy, po jednym dla każdego boku, wzdłuż którego złożysz trójkąty. Wszystkie mają to samo pole.
:::
:::

@klocek pole-wzory {w="rownoleglobok"} | Przełóż albo dołóż kawałek i zobacz, skąd bierze się wzór
@opis Trzy figury do wyboru. Równoległobok o podstawie 8 i wysokości 5: suwak przesuwa pomarańczowy trójkąt z lewej strony na prawą i powstaje prostokąt 8 na 5 o polu 40. Trójkąt o podstawie 8 i wysokości 5: suwak dokłada obróconą kopię, razem tworzą równoległobok, więc pole trójkąta to 40 : 2 = 20. Trapez o podstawach 8 i 4 i wysokości 5: dwa trapezy tworzą równoległobok o podstawie 12, więc pole trapezu to 12 · 5 : 2 = 30. Wniosek: w równoległoboku nic nie dzielimy, a w trójkącie i trapezie dzielimy przez 2, bo to połowa równoległoboku.

**Romb.** Przekątne rombu są prostopadłe i dzielą się na połowy. Romb mieści się w prostokącie o bokach równych przekątnym i zajmuje dokładnie jego połowę: P = d₁ · d₂ : 2.

::: karta warning | Pułapka: bok to nie wysokość
W równoległoboku o bokach 8 i 6 pole nie jest równe 48, chyba że to prostokąt. Do pola potrzebna jest odległość między bokami, a nie długość pochyłego boku.
:::

## 2 | Figury złożone i część zacieniowana {#zlozone}

Masz dwie drogi. Wybierz tę, w której powstają prostsze figury.

- **Kawałki:** dzielisz figurę na prostokąty i trójkąty, liczysz i dodajesz.
- **Całość bez reszty:** liczysz dużą prostą figurę i odejmujesz to, co nie należy.

@klocek fig-reszta {s="8" d="2"} | Białe trójkąty są prostsze niż część niebieska
@opis Kwadrat ABCD o boku 8 cm z przekątną AC i odcinkiem EF równoległym do boku, DF = 2 cm. Część niebieska składa się z dwóch nieregularnych kawałków, a białe są dwa trójkąty prostokątne równoramienne o przyprostokątnych 2 i 2 oraz 6 i 6. Kroki: 64 − 2 − 18 = 44 cm², a potem sprawdzenie dwoma trapezami 14 + 30 = 44. Do wyboru także bok 5 z DF = 1 (zadanie z próbnego egzaminu, wynik 16,5) i bok 6 z DF = 3. Wniosek: gdy reszta jest prosta, odejmij ją od całości.

### Przykład 1 — figura na siatce punktów

Trójkąt ma wierzchołki A(0, 0), B(6, 1), C(4, 5). Jakie ma pole?

1. **Otocz go prostokątem** 6 na 5. Pole 30.
2. **Odejmij trzy trójkąty prostokątne w rogach:** 6 · 1 : 2 = 3, 2 · 4 : 2 = 4, 4 · 5 : 2 = 10.
3. 30 − 3 − 4 − 10 = **13**.

Nie trzeba było liczyć żadnego boku ani wysokości trójkąta.

## 3 | Wykład — graniastosłup i jego siatka {#graniastoslup}

Weź pudełko i rozetnij je tak, żeby leżało płasko. Zobaczysz pas ścian bocznych i dwie podstawy. Cały pas to **jeden prostokąt**: jego wysokość to H, a długość to obwód podstawy, bo ściany stoją dookoła niej.

Z objętością jest inaczej. Wyobraź sobie, że na podstawie układasz warstwę sześcianików o krawędzi 1 cm. W jednej warstwie jest ich tyle, ile wynosi pole podstawy. Warstw jest H. Stąd V = Pp · H, niezależnie od kształtu podstawy.

@klocek bryla-siatka {p="trojkat"} | Rozłóż pudełko i policz, co ile razy występuje
@opis Siatka graniastosłupa prostego. Trzy niebieskie prostokąty to ściany boczne o szerokościach 3, 4 i 5, a dwa pomarańczowe trójkąty 3, 4, 5 to podstawy. Kroki: pas ścian jako jeden prostokąt o długości równej obwodowi 12 i wysokości H = 5, czyli Pb = 60; dwie podstawy po 6, razem Pc = 72; objętość 6 · 5 = 30. Drugi wariant ma w podstawie prostokąt 4 na 3 i cztery ściany o obwodzie 14. Suwak zmienia H od 2 do 5. Wniosek: pole boczne to obwód podstawy razy wysokość, a objętość to pole podstawy razy wysokość.

### Podstawa, której nie widać

Bryła może leżeć na ścianie bocznej. Wtedy to, co na dole, nie jest podstawą. Szukaj dwóch jednakowych, równoległych ścian.

@klocek fig-graniastoslup | Postaw bryłę na trapezie
@opis Graniastosłup leżący na ścianie bocznej. Dwa niebieskie trapezy są jednakowe i równoległe, więc to one są podstawami. Suwak obraca bryłę o 90°, aż stanie na trapezie, a czerwona krawędź ze znakiem zapytania staje się wysokością. Pierwszy zestaw: trapez o podstawach 2,5 i 3,5 i wysokości 4, objętość 66, wynik 5,5 cm. Drugi: trapez 2 i 4, wysokość 5, objętość 90, wynik 6 cm. Wniosek: najpierw znajdź podstawę, potem użyj wzoru od tyłu.

::: karta understand | W skrócie — wzór od tyłu
Znasz V i Pp, szukasz H: H = V : Pp. Znasz V i H, szukasz Pp: Pp = V : H. Nie ucz się tych wzorów osobno, wystarczy V = Pp · H i jedno dzielenie.
:::

## 4 | Wykład — ostrosłup i dwie różne wysokości {#ostroslup}

W ostrosłupie są dwie wysokości i to na nich najłatwiej się pomylić. **H** to wysokość całej bryły: pionowa linia od wierzchołka do środka podstawy, schowana w środku. **h** to wysokość ściany bocznej: biegnie po powierzchni, od wierzchołka do środka krawędzi podstawy.

Łączy je ukryty trójkąt prostokątny. Jego przyprostokątne to H i połowa boku podstawy, a przeciwprostokątna to h. Dlatego h jest zawsze dłuższe niż H.

@klocek bryla-ostroslup {o="a"} | Znajdź ukryty trójkąt, potem policz pole i objętość
@opis Ostrosłup prawidłowy czworokątny o boku podstawy 6 i wysokości H = 4. Krok pierwszy: czerwony trójkąt prostokątny wewnątrz bryły o bokach 4, 3 (połowa boku podstawy) i h = 5. Krok drugi: podstawa 36 i cztery trójkąty po 6 · 5 : 2, razem 60, więc pole całkowite 96. Krok trzeci: przerywany graniastosłup o tej samej podstawie i wysokości, w którym mieszczą się trzy takie ostrosłupy, więc V = 36 · 4 : 3 = 48. Drugi zestaw: a = 10, H = 12, h = 13, pole 360, objętość 400. Wniosek: do pola ścian używa się h, do objętości H.

::: karta basic | Sprawdź w kuchni
Zrób z kartonu ostrosłup i graniastosłup o tej samej podstawie i wysokości. Napełnij ostrosłup ryżem i przesyp do graniastosłupa. Po ilu razach będzie pełny?

::: odp | Odpowiedź
Po trzech. Stąd dzielenie przez 3 we wzorze na objętość ostrosłupa.
:::
:::

## 5 | Jednostki pola i objętości {#jednostki}

Metr to 100 cm. Metr **kwadratowy** to kwadrat 100 na 100 cm, a więc 10 000 cm². Metr **sześcienny** to 100 · 100 · 100 = 1 000 000 cm³.

| Zamiana | Ile |
|---|---|
| 1 dm² | 100 cm² |
| 1 m² | 10 000 cm² |
| 1 dm³ = 1 litr | 1000 cm³ |
| 1 m³ | 1000 litrów |
| 1 ha | 10 000 m² |

::: karta understand | W skrócie — zamieniaj długości
Najbezpieczniej zamienić najpierw wszystkie długości na tę samą jednostkę, a dopiero potem mnożyć. Akwarium 50 cm na 30 cm na 40 cm to 5 · 3 · 4 = 60 dm³, czyli 60 litrów.
:::

## 6 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| Pole trójkąta: 8 · 5 = 40 | 8 · 5 : 2 = 20 | Trójkąt to połowa równoległoboku. |
| Trapez: 8 + 4 · 5 : 2 | (8 + 4) · 5 : 2 | Najpierw suma podstaw, stąd nawias. |
| 1 m² = 100 cm² | 10 000 cm² | Kwadrat ma 100 rzędów po 100 cm². |
| Objętość ostrosłupa: Pp · H | Pp · H : 3 | Trzy ostrosłupy mieszczą się w graniastosłupie. |
| Ściana ostrosłupa: a · H : 2 | a · h : 2 | H jest wewnątrz bryły, ściana ma swoją wysokość h. |
| Pole całkowite = Pp + Pb w graniastosłupie | 2 · Pp + Pb | Graniastosłup ma dwie podstawy. |
| W trójkącie z H i h: H² = h² + (a : 2)² | h² = H² + (a : 2)² | Najdłuższy bok, przeciwprostokątna, to h. |
:::

::: mity | Mity
Podstawą bryły jest zawsze ściana, na której stoi. || Podstawy graniastosłupa to dwie jednakowe, równoległe ściany, także gdy bryła leży.
Dwa razy dłuższe krawędzie to dwa razy większa objętość. || Objętość rośnie wtedy 2 · 2 · 2 = 8 razy, a pole powierzchni 4 razy.
:::

::: karta basic | Jak zapamiętać
**Płaskie z czubkiem dziel przez 2, bryłę z czubkiem dziel przez 3.** Trójkąt to połowa równoległoboku, ostrosłup to jedna trzecia graniastosłupa.
:::

## 7 | Mapa pojęć {#mapa}

::: drzewo
- Pole figury
  - prostokąt: a · h
    - równoległobok: przełóż kawałek
    - trójkąt i trapez: połowa równoległoboku
    - romb: połowa prostokąta z przekątnych
  - figura złożona: kawałki albo całość bez reszty
- Bryła
  - graniastosłup: dwie podstawy
    - Pb = obwód · H
    - V = Pp · H
  - ostrosłup: jedna podstawa
    - ukryty trójkąt: H, a : 2, h
    - V = Pp · H : 3
- Jednostki: najpierw zamień długości
:::

## 8 | Zadania w stylu egzaminu {#zadania}

Zadania i punktacja są autorskie.

::: karta exam | Zadanie 1 (0–1)
Romb ma przekątne 10 cm i 24 cm. Jego pole i bok to

- A. 240 cm² i 13 cm
- B. 120 cm² i 13 cm
- C. 120 cm² i 17 cm
- D. 240 cm² i 26 cm
:::
::: odp | Rozwiązanie
**B.** 10 · 24 : 2 = 120. Połówki przekątnych 5 i 12 dają bok 13 (Pitagoras).
:::

::: karta exam | Zadanie 2 (0–1), prawda czy fałsz
1. Graniastosłup o podstawie sześciokąta ma 18 krawędzi.
2. Ostrosłup o podstawie sześciokąta ma 12 wierzchołków.
:::
::: odp | Rozwiązanie
**1. Prawda:** 6 na dole, 6 na górze, 6 bocznych. **2. Fałsz:** 6 w podstawie i jeden na górze, razem 7.
:::

::: karta exam | Zadanie 3 (0–2)
Z prostokąta 10 cm na 6 cm odcięto dwa przeciwległe rogi w kształcie trójkątów prostokątnych o przyprostokątnych 3 cm i 4 cm. Oblicz pole pozostałej figury.
:::
::: odp | Rozwiązanie i punktacja
60 − 2 · (3 · 4 : 2) = 60 − 12 = **48 cm²**.
**1 pkt** za sposób, **1 pkt** za wynik z jednostką.
:::

::: karta exam | Zadanie 4 (0–3), sytuacja praktyczna
Akwarium ma podstawę 50 cm na 30 cm i wysokość 40 cm. Wlano do niego 36 litrów wody. Na jaką wysokość sięga woda? Ile centymetrów brakuje do pełna?
:::
::: odp | Rozwiązanie i punktacja
36 l = 36 000 cm³. Pp = 1500 cm². H = 36 000 : 1500 = **24 cm**. Brakuje **16 cm**.
**1 pkt** za zamianę jednostek, **1 pkt** za wysokość, **1 pkt** za odpowiedź na drugie pytanie.
:::

::: karta exam | Zadanie 5 (0–3)
Podstawą graniastosłupa prostego jest romb o przekątnych 6 cm i 8 cm. Objętość wynosi 120 cm³. Oblicz pole powierzchni bocznej.
:::
::: odp | Rozwiązanie i punktacja
Pp = 24 cm², H = 120 : 24 = 5 cm. Bok rombu: 3² + 4² = 5², czyli 5 cm, obwód 20 cm. Pb = 20 · 5 = **100 cm²**.
**1 pkt** za wysokość, **1 pkt** za bok rombu, **1 pkt** za pole boczne.
:::

::: karta exam | Zadanie 6 (0–3)
Ostrosłup prawidłowy czworokątny ma krawędź podstawy 12 cm i wysokość 8 cm. Oblicz objętość i pole powierzchni całkowitej.
:::
::: odp | Rozwiązanie i punktacja
V = 144 · 8 : 3 = **384 cm³**. h² = 8² + 6² = 100, h = 10 cm. Pb = 4 · 12 · 10 : 2 = 240. Pc = 144 + 240 = **384 cm²**. Liczby wyszły takie same, ale jednostki są różne.
**1 pkt** za objętość, **1 pkt** za h, **1 pkt** za pole.
:::

## 9 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (3 pkt) | konkurs
Każdą krawędź sześcianu wydłużono o 10%. O ile procent wzrosło pole powierzchni, a o ile objętość?

**Rozwiązanie.** Długości mnożą się przez 1,1. Pole: 1,1² = 1,21, wzrost o **21%**. Objętość: 1,1³ = 1,331, wzrost o **33,1%**.

**Punktacja:** 1 pkt za mnożnik długości, po 1 pkt za wyniki. **Pułapka:** to nie 20% i 30%.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
Od sześcianu o krawędzi 6 cm odcięto naroże płaszczyzną przechodzącą przez środki trzech krawędzi wychodzących z jednego wierzchołka. Oblicz objętość pozostałej bryły.

**Rozwiązanie.** Odcięto ostrosłup. Połóż go na ścianie sześcianu: podstawą jest trójkąt prostokątny 3 na 3 o polu 4,5, a wysokością trzecia krawędź, 3 cm. V = 4,5 · 3 : 3 = 4,5 cm³. Zostaje 216 − 4,5 = **211,5 cm³**.

**Punktacja:** 1 pkt za rozpoznanie ostrosłupa, 1 pkt za wygodną podstawę, 1 pkt za jego objętość, 1 pkt za wynik. **Pułapka:** licząc od strony cięcia (trójkąt równoboczny), trzeba by szukać trudnej wysokości.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Prostokątną kartkę 12 cm na 20 cm zwinięto w pobocznicę graniastosłupa prawidłowego czworokątnego. Można to zrobić na dwa sposoby. Który daje większą objętość?

**Rozwiązanie.** Obwód 12, wysokość 20: bok podstawy 3, V = 9 · 20 = 180 cm³. Obwód 20, wysokość 12: bok 5, V = 25 · 12 = 300 cm³. Większa jest objętość **niższej i szerszej** bryły.

**Punktacja:** po 1 pkt za objętości, 1 pkt za wniosek. **Pułapka:** pole boczne jest w obu przypadkach takie samo, ale objętość nie.
:::

## 10 | Test {#test}

::: test
? Trapez ma podstawy 7 cm i 5 cm oraz wysokość 4 cm. Jego pole to
+ 24 cm²
- 48 cm²
- 17 cm²
- 140 cm²
! (7 + 5) · 4 : 2 = 24.
? Ile razy wzrośnie objętość sześcianu, gdy krawędź wydłużysz 3 razy?
+ 27
- 3
- 9
- 6
! 3 · 3 · 3 = 27. Dziewięć razy wzrośnie pole powierzchni.
? Pole boczne graniastosłupa o podstawie trójkąta równobocznego o boku 4 cm i wysokości 10 cm to
+ 120 cm²
- 40 cm²
- 160 cm²
- 12 cm²
! Obwód 12 razy wysokość 10.
? Do obliczenia pola ściany bocznej ostrosłupa potrzebujesz krawędzi podstawy i
+ wysokości ściany h
- wysokości ostrosłupa H
- objętości
- przekątnej podstawy
! Ściana jest trójkątem, więc liczy się jej własna wysokość.
? 2,5 litra to
+ 2500 cm³
- 250 cm³
- 25 dm³
- 0,25 m³
! 1 litr to 1 dm³, czyli 1000 cm³.
:::

## 11 | Słownik {#slownik}

::: slownik
Wysokość figury :: odcinek prostopadły do podstawy, łączący ją z przeciwległym bokiem lub wierzchołkiem
Graniastosłup prosty :: bryła o dwóch jednakowych, równoległych podstawach i ścianach bocznych prostopadłych do nich
Ostrosłup :: bryła o jednej podstawie i trójkątnych ścianach bocznych o wspólnym wierzchołku
Bryła prawidłowa :: graniastosłup prosty lub ostrosłup o podstawie foremnej; w ostrosłupie wysokość trafia w środek podstawy
Siatka bryły :: powierzchnia bryły rozłożona na płasko
Pole boczne :: suma pól ścian bocznych, bez podstaw
Objętość :: miara miejsca, które zajmuje bryła, np. w cm³
:::

## 12 | Fiszki {#fiszki}

::: fiszki
Pole trapezu | (a + b) · h : 2 | basic:podstawa
Pole rombu z przekątnych | d₁ · d₂ : 2 | basic:podstawa
Dlaczego pole trójkąta dzielimy przez 2? | dwa trójkąty tworzą równoległobok | understand:rozumienie
Pole boczne graniastosłupa | obwód podstawy · H | basic:podstawa
Objętość graniastosłupa | Pp · H | basic:podstawa
Objętość ostrosłupa | Pp · H : 3 | basic:podstawa
Ukryty trójkąt w ostrosłupie | H, połowa boku podstawy, h | understand:rozumienie
1 m² | 10 000 cm² | exam:egzamin
1 litr | 1 dm³ = 1000 cm³ | exam:egzamin
Krawędzie graniastosłupa n-kątnego | 3n | exam:egzamin
Krawędzie ostrosłupa n-kątnego | 2n | exam:egzamin
Krawędź 2 razy dłuższa | pole 4 razy, objętość 8 razy większa | extra:konkurs
:::

## 13 | Mosty i ciekawostki {#ciekawostki}

**Chemia:** gęstość to masa podzielona przez objętość, więc objętość bryły pozwala rozpoznać metal. **Biologia:** małe komórki mają dużo powierzchni w stosunku do objętości, dzięki czemu łatwiej wymieniają substancje z otoczeniem.

::: karta extra | Dlaczego mysz marznie szybciej niż słoń
Gdy zwierzę jest 2 razy większe w każdym wymiarze, jego powierzchnia rośnie 4 razy, a objętość 8 razy. Duże zwierzę ma więc mniej skóry na każdy kilogram i wolniej traci ciepło.
:::

::: karta extra | Pudełko, które mieści najwięcej
Spośród prostopadłościanów o tym samym polu powierzchni największą objętość ma sześcian. Dlatego zwarte opakowania zużywają mniej kartonu niż płaskie.
:::

::: karta extra | Jedna trzecia bez ryżu
Sześcian da się rozciąć na trzy jednakowe ostrosłupy o kwadratowych podstawach, które spotykają się w jednym wierzchołku sześcianu. Każdy ma objętość 1/3 sześcianu.
:::

## 14 | Źródła {#zrodla}

- ZPE: „Przed egzaminem – stereometria” (zpe.gov.pl/a/przed-egzaminem---stereometria/DudnZfvp1): wzory na pole i objętość; „Pole powierzchni ostrosłupa” (DvzbdRncU); „Graniastosłupy i ostrosłupy – zadania” (DMCn39tKP); „Ostrosłup i jego własności” (DjoGmsfLY). Wyniki wyszukiwania 2026-12-22.
- Typy zadań 20 i 21 z próbnego egzaminu CKE z 15 grudnia 2026 (lekcja MAT-E01).

## LOG ZMIAN — 2026-12-22

Nowa lekcja. Nowe klocki `pole-wzory`, `bryla-siatka`, `bryla-ostroslup` (plik `mat_bryly.js`), użyte `fig-reszta` i `fig-graniastoslup`. Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
