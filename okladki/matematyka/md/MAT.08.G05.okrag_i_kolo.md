---
kod: MAT-G05
tytul: Okrąg i koło: obwód, pole i figury z kół
lead: Okrąg to trzy średnice i jeszcze kawałek, a koło pocięte jak pizza daje się ułożyć w prostokąt. Z tych dwóch obrazków odtworzysz oba wzory.
plakietki: [[basic:E8]] [[understand:ROZUMIENIE]] [[exam:KONKURS]]
zakres: podstawa programowa: klasy IV–VI dział IX (promień, średnica, cięciwa), klasy VII–VIII dział XIV (długość okręgu i pole koła); konkurs: pierścienie i księżyce
powiazania: pola figur (MAT-G02), twierdzenie Pitagorasa (MAT-G01), próbny egzamin zad. 14 (MAT-E01)
poziom: E8 + konkurs
wymaga: pole prostokąta i trójkąta, potęga druga, pierwiastek
opis: Promień i średnica, liczba pi, długość okręgu, pole koła, półkole, pierścień, figury złożone, zadania
zrodla: podstawa programowa i ZPE (mapa ZPE), informator CKE, zadania autorskie
stan: NOWA — Claude Opus 5.6, 2026-12-22; W1 zewnętrzny do zrobienia
stopka: Matematyka · lekcja G05
---

::: minimum | Muszę umieć — 7 punktów
1. **Okrąg** to sama linia, **koło** to linia razem z wnętrzem.
2. Średnica to dwa promienie: **d = 2r**.
3. Długość okręgu, czyli obwód koła: **O = 2πr = πd**.
4. Pole koła: **P = πr²**.
5. **π ≈ 3,14**. W wyniku zostawiam π, chyba że w zadaniu proszą o przybliżenie.
6. Z obwodu albo z pola umiem wrócić do promienia.
7. Figurę złożoną dzielę na znane kawałki albo odejmuję to, czego brakuje.
:::

## Pojęcia i oznaczenia {#pojecia}

| Słowo | Co znaczy | Przykład |
|---|---|---|
| **promień r** | odcinek od środka do okręgu | wskazówka zegara |
| **średnica d** | odcinek przez środek, od brzegu do brzegu | d = 2r |
| **cięciwa** | odcinek łączący dwa punkty okręgu | najdłuższą cięciwą jest średnica |
| **π** | czytaj „pi”: ile razy obwód jest dłuższy od średnicy | około 3,14 |
| **półkole** | połowa koła odcięta średnicą | górna część okna |
| **pierścień** | obszar między dwoma okręgami o wspólnym środku | podkładka pod śrubę |

## Przypomnienie {#przypomnienie}

1) Ile to 6²? 2) Pole kwadratu to 49 cm². Jaki ma bok? 3) Trójkąt prostokątny ma przyprostokątne 6 i 8. Jaka jest przeciwprostokątna?

::: odp | Sprawdź
1) 36, a nie 12. 2) 7 cm. 3) 10, bo 36 + 64 = 100.
:::

## 1 | Wykład — skąd się bierze liczba π {#obwod}

Weź kubek, talerz i koło od roweru. Zmierz sznurkiem obwód każdego z nich i podziel przez średnicę. Za każdym razem wyjdzie trochę więcej niż 3. Duże czy małe, każde koło ma tę samą proporcję: obwód jest **około 3,14 raza** dłuższy od średnicy. Ta liczba dostała własną literę: **π**.

Powód jest prosty. Wszystkie koła mają ten sam kształt, różnią się tylko skalą. Gdy powiększysz rysunek dwa razy, średnica rośnie dwa razy i obwód też rośnie dwa razy. Ich iloraz się nie zmienia.

Skoro obwód dzielony przez średnicę daje π, to obwód = π razy średnica:

**O = π · d**, a ponieważ d = 2r, to **O = 2πr**.

@klocek kolo-toczenie {} | Jeden obrót koła: ile to średnic?
@opis Koło toczy się w prawo po linii i wraca, w pętli. Fioletowy brzeg koła zostaje na prostej jako coraz dłuższy odcinek. Pod linią odmierzono trzy średnice, na przemian niebieskie i pomarańczowe, oraz czerwony kawałek 0,14 średnicy. Po pełnym obrocie fioletowy odcinek kończy się dokładnie tam, gdzie czerwony kawałek. Wniosek: obwód to około 3,14 średnicy, czyli π razy d.

**Liczba π nie ma końca.** Zaczyna się 3,14159… i jej cyfry nigdy nie układają się w okres. Dlatego dokładny wynik zapisujesz **z literą π**, na przykład 10π cm. Zapis 31,4 cm to już przybliżenie.

::: karta warning | Czytaj polecenie: π czy przybliżenie
Gdy w zadaniu nie ma słowa o przybliżeniu, odpowiedź brzmi „10π cm”. Gdy piszą „przyjmij π = 3,14” albo „π = 22/7”, podstaw dokładnie to, co podali.
:::

## 2 | Wykład — dlaczego pole to πr² {#pole}

Potnij koło jak pizzę na wiele równych kawałków. Połowę ułóż czubkami w dół, a drugą połowę wsuń między nie czubkami w górę. Powstaje coś podobnego do prostokąta. Im cieńsze kawałki, tym prostszy brzeg.

Ile ma boków i jakie? Wysokość to długość kawałka, czyli **promień r**. Górny i dolny brzeg powstał ze skórki pizzy, a cała skórka to 2πr. Na górę trafiła połowa, czyli **πr**. Pole prostokąta to πr · r:

**P = πr²**

@klocek kolo-kawalki {n="16"} | Pizza zamienia się w prostokąt
@opis Koło podzielone na równe wycinki: górna połowa niebieska, dolna pomarańczowa. W pętli wycinki rozsuwają się i układają na przemian czubkami w górę i w dół w figurę podobną do prostokąta, podpisaną πr u dołu i r z boku, po czym wracają. Przyciskami wybiera się 8, 16 lub 32 kawałki. Wniosek: pole koła jest takie jak pole prostokąta o bokach πr i r, czyli πr².

::: karta understand | W skrócie — który wzór jest który
Pole mierzymy w **kwadratach**, więc we wzorze na pole musi być promień **do kwadratu**: πr². Obwód mierzymy w zwykłych centymetrach, więc promień jest bez kwadratu: 2πr.
:::

::: karta warning | Najpierw potęga, potem π
Dla r = 5 pole to π · 25 = 25π. Zapis π · 5 · 2 = 10π to obwód, a nie pole. Zapis (π · 5)² też jest zły, bo do kwadratu podnosisz tylko promień.
:::

## 3 | Od wyniku do promienia {#odwrotnie}

Na egzaminie często znasz obwód albo pole, a szukasz promienia. Cofasz się wtedy krok po kroku.

| Dane | Droga | Promień |
|---|---|---|
| O = 18π cm | 2πr = 18π, dzielę przez 2π | r = 9 cm |
| P = 49π cm² | πr² = 49π, dzielę przez π: r² = 49 | r = 7 cm |
| d = 12 cm | dzielę przez 2 | r = 6 cm |

::: karta understand | W skrócie — co się dzieje przy powiększaniu
Promień 2 razy większy: obwód rośnie **2 razy**, a pole **4 razy**, bo 2² = 4. Promień 3 razy większy: obwód 3 razy, pole 9 razy. Dlatego jedna duża pizza bywa większa niż dwie małe.
:::

## 4 | Figury zbudowane z kół {#figury}

Prawie każde zadanie z kołem to układanka. Zapytaj: **dodaję kawałki czy odejmuję dziurę?**

- **Pierścień:** duże koło minus małe koło. P = πR² − πr².
- **Okno, brama, bieżnia:** prostokąt plus półkole albo dwa półkola.
- **Kwadrat z wyciętym kołem:** kwadrat minus koło. Bok kwadratu to średnica.
- **Ćwiartki w rogach:** cztery ćwiartki o tym samym promieniu to jedno całe koło.

@klocek kolo-figury {f="okno" r="3"} | Zmień promień i przeczytaj rachunek
@opis Cztery figury do wyboru: pierścień (duże fioletowe koło z pustym środkiem, promień większy o 2), okno (niebieski prostokąt z pomarańczowym półkolem na górze), kwadrat z wyciętym kołem i kwadrat z czterema pomarańczowymi ćwiartkami w rogach. Suwak zmienia promień od 1 do 8. Pod rysunkiem zdanie, z czego składa się figura, działanie, wynik z literą π i przybliżenie. Wniosek: każdą figurę rozkłada się na koła i prostokąty, a wynik ma część zwykłą i część z π.

### Przykład krok po kroku

Okno ma kształt prostokąta o szerokości 6 dm i wysokości 4 dm, a nad nim jest półkole. Oblicz pole szyby.

1. **Podziel figurę.** Prostokąt i pół koła.
2. **Znajdź promień.** Szerokość okna to średnica półkola: d = 6, więc r = 3.
3. **Prostokąt:** 6 · 4 = 24.
4. **Pół koła:** π · 3² : 2 = 9π : 2 = 4,5π.
5. **Razem:** 24 + 4,5π dm². Liczby 24 i 4,5π nie da się skleić w jedną, tak jak 24 + 4,5x.

::: karta warning | Obwód półkola ma dwie części
Brzeg półkola to **łuk i średnica**: πr + 2r. Dla r = 3 to 3π + 6. Sam łuk 3π wystarczy tylko wtedy, gdy średnica jest sklejona z inną figurą, jak w oknie.
:::

## 5 | Klinika błędów {#klinika}

::: klinika | Błąd | Poprawnie | Dlaczego?
| Średnica 10, pole 100π | r = 5, pole 25π | We wzorze jest promień, a nie średnica. |
| 6² π = 12π | 36π | Kwadrat to 6 · 6. |
| 24 + 4,5π = 28,5π | 24 + 4,5π | Liczby z π nie dodaje się do liczby bez π. |
| Pierścień: π(5 − 3)² = 4π | 25π − 9π = 16π | Odejmuje się pola, a nie promienie. |
| Pół koła o r = 4: 8π i obwód 4π | pole 8π, obwód 4π + 8 | Do łuku dochodzi średnica. |
| π = 3,14 dokładnie | π ≈ 3,14 | Rozwinięcie π nie ma końca. |
:::

::: mity
Większe koła mają większe π. || π jest takie samo dla każdego koła.
Dwa razy szersza pizza to dwa razy więcej pizzy. || Cztery razy więcej, bo pole zależy od kwadratu promienia.
:::

## 6 | Mapa pojęć {#mapa}

::: drzewo
- Koło
  - promień r
    - średnica d = 2r
  - brzeg: okrąg
    - O = πd = 2πr
  - wnętrze
    - P = πr²
  - figury złożone
    - dodaję: okno, bieżnia
    - odejmuję: pierścień, wycięte koło
:::

## 7 | Zadania w stylu egzaminu {#zadania}

::: karta exam | Zadanie 1 (0–1)
Pole koła jest równe 36π cm². Obwód tego koła to

- A. 6π cm
- B. 12π cm
- C. 18π cm
- D. 72π cm
:::
::: odp | Rozwiązanie
**B.** r² = 36, więc r = 6, a obwód 2π · 6 = 12π. Odpowiedź A to πr, a C to połowa pola.
:::

::: karta exam | Zadanie 2 (0–2), prawda czy fałsz
1. Koło o trzykrotnie większym promieniu ma dziewięć razy większe pole.
2. Okrąg o średnicy 10 cm ma długość 20π cm.
:::
::: odp | Rozwiązanie
1. **Prawda**, bo 3² = 9.
2. **Fałsz.** O = π · 10 = 10π cm.
:::

::: karta exam | Zadanie 3 (0–2)
Koło roweru ma średnicę 70 cm. Ile pełnych obrotów wykona na drodze 1,1 km? Przyjmij π = 22/7.
:::
::: odp | Rozwiązanie i punktacja
Obwód: 22/7 · 70 = 220 cm. Droga: 1,1 km = 110 000 cm. Obroty: 110 000 : 220 = **500**.
**1 pkt** za obwód, **1 pkt** za wynik. Pułapka: zamiana kilometrów na centymetry.
:::

::: karta exam | Zadanie 4 (0–3)
Na przeciwprostokątnej trójkąta prostokątnego o przyprostokątnych 6 cm i 8 cm zbudowano na zewnątrz półkole. Oblicz pole całej figury.
:::
::: odp | Rozwiązanie i punktacja
Przeciwprostokątna: √(36 + 64) = 10 cm, więc r = 5 cm. Trójkąt: 6 · 8 : 2 = 24 cm². Półkole: 25π : 2 = 12,5π cm². Razem **(24 + 12,5π) cm²**.
**1 pkt** za przeciwprostokątną, **1 pkt** za jedno z pól, **1 pkt** za wynik z jednostką.
:::

::: karta exam | Zadanie 5 (0–3)
Wysepka ronda jest kołem o promieniu 10 m. Otacza ją jezdnia o szerokości 6 m. Ile metrów kwadratowych ma jezdnia? Przyjmij π = 3,14 i zaokrąglij wynik do pełnych metrów kwadratowych.
:::
::: odp | Rozwiązanie i punktacja
Duży promień: 10 + 6 = 16 m. Pole jezdni: 256π − 100π = 156π ≈ 156 · 3,14 = 489,84, czyli około **490 m²**.
**1 pkt** za promień 16, **1 pkt** za różnicę pól, **1 pkt** za przybliżenie.
:::

## 8 | Poziom konkursowy {#konkurs}

::: adv | Zadanie K1 (4 pkt) | konkurs
Na bokach trójkąta prostokątnego o bokach 6, 8 i 10 zbudowano półkola: na przyprostokątnych na zewnątrz, a na przeciwprostokątnej po stronie trójkąta. Dwa małe półkola wystają poza duże i tworzą dwa „księżyce”. Oblicz sumę pól księżyców.

**Rozwiązanie.** Małe półkola: 9π : 2 = 4,5π i 16π : 2 = 8π. Dodaj trójkąt: 24 + 12,5π to cała figura. Duże półkole zajmuje 25π : 2 = 12,5π. Księżyce to reszta: 24 + 12,5π − 12,5π = **24**, dokładnie tyle, ile ma trójkąt.

**Punktacja:** 1 pkt za małe półkola, 1 pkt za duże, 1 pkt za sposób odejmowania, 1 pkt za wynik. **Pułapka:** w wyniku π znika, i to nie jest błąd.
:::

::: adv | Zadanie K2 (4 pkt) | konkurs
Cięciwa większego okręgu pierścienia ma długość 12 cm i dotyka mniejszego okręgu w jednym punkcie. Oblicz pole pierścienia.

**Rozwiązanie.** Promień małego okręgu poprowadzony do punktu styczności jest prostopadły do cięciwy i dzieli ją na połowy po 6. Powstaje trójkąt prostokątny: r² + 6² = R², więc R² − r² = 36. Pole pierścienia: π(R² − r²) = **36π cm²**.

**Punktacja:** 1 pkt za połowę cięciwy, 1 pkt za trójkąt, 1 pkt za różnicę kwadratów, 1 pkt za wynik. **Pułapka:** promieni nie da się wyznaczyć i wcale nie są potrzebne.
:::

::: adv | Zadanie K3 (3 pkt) | konkurs
Wyobraź sobie linę ciasno opasującą kulę ziemską wzdłuż równika. Linę wydłużono o 1 metr i ułożono równo dookoła. Jak wysoko nad ziemią będzie lina? Czy zmieści się pod nią kot?

**Rozwiązanie.** Obwód 2πr urósł o 1 m, czyli 2π(r + h) − 2πr = 1. Stąd 2πh = 1 i h = 1 : (2π) ≈ **0,16 m**. To około 16 cm, więc kot się przeciśnie. Promień Ziemi skrócił się w rachunku.

**Punktacja:** 1 pkt za równanie, 1 pkt za h, 1 pkt za wniosek. **Pułapka:** wynik jest taki sam dla Ziemi i dla piłki.
:::

## 9 | Test {#test}

::: test
? Koło ma średnicę 8 cm. Jego pole to
+ 16π cm²
- 64π cm²
- 8π cm²
- 4π cm²
! Promień to 4, a 4² = 16. Wynik 64π wychodzi z pomylenia średnicy z promieniem.
? Kwadrat o boku 10 cm ma wycięte największe możliwe koło. Zostało
+ 100 − 25π cm²
- 100 − 100π cm²
- 75π cm²
- 100 − 10π cm²
! Średnica koła to 10, więc r = 5.
? Obwód półkola o promieniu 2 cm to
+ 2π + 4 cm
- 2π cm
- 4π cm
- 2π + 2 cm
! Łuk ma πr = 2π, a średnica 4.
? Pierścień ma promienie 7 cm i 5 cm. Jego pole to
+ 24π cm²
- 4π cm²
- 2π cm²
- 74π cm²
! 49π − 25π = 24π.
? Który zapis jest dokładny?
+ 6π cm
- 18,84 cm
- 18,8 cm
- 19 cm
! Pozostałe to przybliżenia liczby 6π.
:::

## 10 | Słownik {#slownik}

::: slownik
Okrąg :: linia, której wszystkie punkty są tak samo daleko od środka
Koło :: okrąg razem z wnętrzem
Promień :: odcinek od środka do punktu okręgu
Średnica :: cięciwa przechodząca przez środek, równa dwóm promieniom
Cięciwa :: odcinek łączący dwa punkty okręgu
Liczba π :: iloraz długości okręgu i jego średnicy, około 3,14
Łuk :: część okręgu między dwoma jego punktami
Półkole :: połowa koła odcięta średnicą
Pierścień kołowy :: obszar między dwoma okręgami o wspólnym środku
:::

## 11 | Fiszki {#fiszki}

::: fiszki
Obwód koła | 2πr albo πd | basic:podstawa
Pole koła | πr² | basic:podstawa
Średnica i promień | d = 2r | basic:podstawa
Czym jest π | obwód podzielony przez średnicę | understand:rozumienie
O = 14π, promień | 7 | basic:podstawa
P = 81π, promień | 9 | exam:egzamin
Promień 2 razy większy: pole | 4 razy większe | understand:rozumienie
Pole półkola | πr² : 2 | exam:egzamin
Obwód półkola | πr + 2r | exam:pułapka
Pole pierścienia | πR² − πr² | exam:egzamin
Cztery ćwiartki o tym samym r | jedno całe koło | exam:egzamin
Czy 24 + 4,5π da się uprościć | nie | exam:pułapka
:::

## 12 | Mosty i ciekawostki {#ciekawostki}

**Fizyka:** prędkość samochodu liczy się z obrotów koła i jego obwodu. **Geografia:** równik ma około 40 000 km, więc promień Ziemi to około 40 000 : (2π), czyli prawie 6400 km. **Biologia:** słoje drzewa to pierścienie, a z obwodu pnia oblicza się jego średnicę.

::: karta extra | Dlaczego biegacze startują po skosie
Na bieżni tor zewnętrzny ma większy promień zakrętów, więc jest dłuższy. Dwa półkola tworzą cały okrąg. Tor szerszy o 1,22 m wydłuża go o 2π · 1,22, czyli o ponad 7,6 m. Dlatego linie startu na kolejnych torach są przesunięte.
:::

::: karta extra | Archimedes i 96 boków
Archimedes nie miał kalkulatora. Rysował wielokąty wewnątrz i na zewnątrz okręgu, aż doszedł do 96 boków. Wykazał, że π leży między 3 i 10/71 a 3 i 1/7. Ułamek 22/7, używany w zadaniach do dziś, to właśnie jego górna granica.
:::

::: karta extra | Pokrywa studzienki
Okrągła pokrywa nie wpadnie do studzienki, bo koło w każdym kierunku ma tę samą szerokość. Kwadratową dałoby się obrócić na sztorc i wrzucić po przekątnej.
:::

## 13 | Źródła {#zrodla}

- Podstawa programowa matematyki dla szkoły podstawowej, klasy VII–VIII, dział XIV: zpe.gov.pl (pobrano streszczenie działów).
- ZPE: „Pole koła, pole pierścienia kołowego”, „Długość okręgu” (adresy w `matematyka/plany/MAPA_ZPE.md`; wyniki wyszukiwania, nie pobrano).
- Informator CKE o egzaminie z matematyki od 2024/2025, zadanie 37: pole figury z kołem.
- Ciekawostki: tor 1,22 m, Archimedes i pokrywa z wiedzy ogólnej, do potwierdzenia w W1.

## LOG ZMIAN — 2026-12-22

Nowa lekcja. Powód: koło jest w podstawie i było w próbnym egzaminie (zad. 14), a kurs nie miał o nim lekcji. Klocki `kolo-toczenie`, `kolo-kawalki`, `kolo-figury` (plik `mat_kolo.js`). Wyniki przeliczone skryptem. Do zrobienia: audyt W1.
