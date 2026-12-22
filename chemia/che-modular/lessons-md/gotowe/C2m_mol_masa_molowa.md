---
kod: C2m
uid: CHE.01.C2m.mol_masa_molowa
tytul: Mol i masa molowa
opis: mol jako liczność · stała Avogadra · masa molowa · przeliczenia masa–mole–liczba cząstek–objętość gazu · obliczenia z równania reakcji · porównanie z metodą bez mola
kicker: C2m · OLIMPIADA · ETAP WOJEWÓDZKI
lead: Mol to wygodna miara liczby cząstek. Dzięki niemu masę substancji zamienisz na liczbę cząstek, a z równania reakcji odczytasz, ile moli produktu powstanie.
plakietki: [[basic:E8]][[understand:ROZUMIENIE]][[exam:OLIMPIADA WOJEWÓDZKA]]
uwaga: Poziom 2 (wojewódzki). Nawiązuje do C1c (metoda bez mola). Warunki normalne: 0 °C, 1013 hPa; V_m = 22,4 dm³/mol (dokładnie 22,414 dm³/mol przy 101,325 kPa).
stopka: **CHEMIA C2m · Mol i masa molowa · wersja robocza po audycie W1 (2026-10-18)**
---

::: minimum | Muszę umieć na etap wojewódzki — 10 punktów
1. Zdefiniować mol: 1 mol to 6,02·10²³ cząstek.
2. Zdefiniować stałą Avogadra: N_A = 6,02·10²³ mol⁻¹.
3. Zdefiniować masę molową M w g/mol; jej wartość liczbowa jest równa masie cząsteczkowej.
4. Zapisać i przekształcić wzór n = m / M.
5. Zapisać wzór N = n · N_A.
6. Zapisać wzór V = n · 22,4 dm³/mol dla gazu w warunkach normalnych.
7. Przeliczyć 12 g Mg na mole (n = 0,5 mol) i pokazać, że wynik z proporcją mas jest ten sam.
8. Rozwiązać zadania z równania reakcji z użyciem moli.
9. Rozróżnić masę (g), liczbę moli (mol), liczbę cząstek i objętość gazu (dm³).
10. Unikać typowych błędów: mylenia m z n, pominięcia indeksu w M, mieszania g z kg.
:::

---

## Cel lekcji

W tej lekcji poznasz **mol** — jednostkę liczności. Nauczysz się liczyć masę molową, przeliczać masę na liczbę moli i liczbę cząstek oraz wykorzystywać mole w obliczeniach z równań reakcji. Po lekcji rozwiążesz zadania typu: „Ile moli magnezu jest w 48 g?” (odpowiedź: 2 mole) i „Ile cząstek wody jest w 3 molach?” (odpowiedź: 1,806·10²⁴).

**Nawiązanie do C1c.** Na etapie rejonowym liczy się proporcją mas (np. 12 g Mg → 20 g MgO). Mol jest narzędziem tej samej logiki w bardziej ogólnej postaci. Obie metody dają ten sam wynik — pokażemy to w przykładach.

---

## Wyjaśnienie krok po kroku

### 1. Dlaczego potrzebujemy mola?

Atomy są tak małe, że nie liczy się ich pojedynczo. Nawet 1 g wodoru zawiera ok. 6·10²³ atomów. Chemicy potrzebują więc jednostki, która pozwala operować ogromnymi liczbami tak jak tuzin (12 sztuk) czy gros (144 sztuki). Tą jednostką jest **mol**.

**Skąd liczba 6,02·10²³?** Przyjęto, że 1 mol atomów węgla-12 ma masę dokładnie 12 g. Liczba atomów w tym molu to właśnie 6,02·10²³. Stąd masa jednego atomu ¹²C wynosi 12 u, a 1 u odpowiada 1/12 masy atomu ¹²C.

::: ciekawostka
**Amedeo Avogadro** (1776–1856) w 1811 r. postawił hipotezę, że równe objętości różnych gazów w tej samej temperaturze i ciśnieniu zawierają tę samą liczbę cząsteczek. Jego hipoteza nie była za życia powszechnie przyjęta. Liczbę 6,02·10²³ nazwano stałą Avogadra później, na jego cześć — sam Avogadro jej nie wyznaczył.
:::

### 2. Definicje

**Mol (1 mol)** — liczność zbioru zawierającego tyle cząstek, ile atomów jest w 12 g węgla-12: **6,02·10²³ cząstek**.

**Stała Avogadra** — liczba cząstek w 1 molu:

$$N_A = 6{,}02 \cdot 10^{23}\ \text{mol}^{-1}$$

**Masa molowa** (M) — masa 1 mola substancji w g/mol. Jej wartość liczbowa jest równa masie cząsteczkowej wyrażonej w u.

| Substancja | Masa cząsteczkowa (u) | Masa molowa (g/mol) |
|---|---|---|
| H₂ | 2 | 2 |
| Mg | 24 | 24 |
| MgO | 40 | 40 |
| H₂O | 18 | 18 |
| O₂ | 32 | 32 |
| CO₂ | 44 | 44 |
| CaCO₃ | 100 | 100 |
| H₂SO₄ | 98 | 98 |
| Fe₂O₃ | 160 | 160 |

::: mnemonik
**Masa molowa = masa cząsteczkowa, ale w g/mol.** H₂O ma 18 u, czyli 18 g/mol.
:::

### 3. Wzory podstawowe

**Liczba moli z masy:**

$$n = \frac{m}{M}$$

gdzie n — liczba moli (mol), m — masa (g), M — masa molowa (g/mol).

Przekształcenia: m = n · M oraz M = m / n.

**Liczba cząstek:**

$$N = n \cdot N_A$$

**Objętość gazu w warunkach normalnych** (0 °C, 1013 hPa):

$$V = n \cdot 22{,}4\ \text{dm}^3/\text{mol}$$

@klocek trojkat-przeliczen {wzor="mol"} | Droga m → n → N: wybierz „mam” i „szukam”
@opis Droga przeliczeń: masa m (g) po lewej, liczba moli n (mol) pośrodku, liczba cząstek N po prawej. Strzałki górne: dzielenie przez M i mnożenie przez liczbę Avogadra; dolne: działania odwrotne. Po wybraniu „Mam” i „Szukam” droga się podświetla, a pod spodem są kroki z przykładem: 36 g wody to 2 mol, czyli 12,04 · 10²³ cząsteczek. Wniosek: każda droga prowadzi przez mole.

### 4. Przykłady przeliczeń

**Przykład 1 — masa na mole.** Ile moli magnezu jest w 48 g?
M(Mg) = 24 g/mol. n = 48 / 24 = **2 mol**.

**Przykład 2 — mole na masę.** Ile gramów ma 0,5 mola H₂O?
M(H₂O) = 18 g/mol. m = 0,5 · 18 = **9 g**.

**Przykład 3 — mole na cząstki.** Ile cząstek H₂O jest w 3 molach?
N = 3 · 6,02·10²³ = **1,806·10²⁴ cząsteczek**.

**Przykład 4 — masa na cząstki.** Ile cząsteczek CO₂ jest w 22 g?
M(CO₂) = 44 g/mol. n = 22 / 44 = 0,5 mol. N = 0,5 · 6,02·10²³ = **3,01·10²³ cząsteczek**.

**Przykład 5 — mole na objętość gazu.** Ile dm³ zajmuje 2 mole O₂ w warunkach normalnych?
V = 2 · 22,4 = **44,8 dm³**.

**Przykład 6 — masa na objętość gazu.** Ile dm³ zajmuje 8 g O₂ w warunkach normalnych?
M(O₂) = 32 g/mol. n = 8 / 32 = 0,25 mol. V = 0,25 · 22,4 = **5,6 dm³**.

@klocek kalkulator-mola {subst="0"} | Kalkulator mola: m, n, M, N, V
@opis Pola masy molowej, masy, liczby moli i objętości gazu dla wybranej substancji (H₂O, CO₂, O₂, CH₄, NaCl): zmiana jednej wartości przelicza pozostałe, a pod polami stoją wzory n = m/M, N = n·N_A i V = n·22,4 dm³/mol z podstawionymi liczbami; objętość dotyczy tylko gazów w warunkach normalnych (0 °C, 1013 hPa).

### 5. Obliczenia z równania reakcji

Współczynniki w równaniu reakcji określają **stosunek liczby moli** substratów i produktów. Dla równania 2 Mg + O₂ → 2 MgO stosunek moli Mg : O₂ : MgO wynosi 2 : 1 : 2.

**Zadanie:** Ile gramów MgO powstanie z 12 g Mg?

**Metoda z molem:**
1. M(Mg) = 24 g/mol, M(MgO) = 40 g/mol.
2. n(Mg) = 12 / 24 = 0,5 mol.
3. Z równania 2 mol Mg daje 2 mol MgO, czyli stosunek 1 : 1. Stąd n(MgO) = 0,5 mol.
4. m(MgO) = 0,5 · 40 = **20 g**.

**Metoda bez mola (C1c):** z równania 48 g Mg → 80 g MgO. Dla 12 g Mg: 12 / 48 · 80 = **20 g**.

**Wniosek:** obie metody dają ten sam wynik. Metoda z molem jest ogólniejsza — szczególnie gdy występują gazy, objętości i więcej niż dwa substraty.

@klocek stechiometria {} | Kalkulator stechiometryczny: masa, mole, objętość gazu | Silnik CHE · otwiera się w oknie
@opis Dla wybranej reakcji wpisujesz masę, liczbę moli lub objętość gazu jednej substancji, a model pokazuje tabelę wszystkich substancji (współczynnik, masa molowa, mole, masa, objętość gazu) i tok rozumowania: n = m/M, stosunek współczynników, m = n·M. Objętość gazu liczona jest przy 22,4 dm³/mol (0 °C, 1013 hPa), a masy atomowe są dokładne, więc wynik może różnić się od zadania z masami zaokrąglonymi w drugim miejscu po przecinku. Tryb „limitujący” pokazuje odczynnik w niedomiarze. Wniosek: ilości substancji w reakcji wynikają ze współczynników równania.

### 6. Porównanie metod

| Cecha | Bez mola (C1c) | Z molem (C2m) |
|---|---|---|
| Etap | rejonowy | wojewódzki |
| Podstawa | proporcja mas | liczba moli |
| Zalety | prosta dla jednego substratu | uniwersalna; obejmuje gazy i objętości |
| Wady | trudniejsza przy wielu substratach | wymaga znajomości M i moli |
| Wynik | ten sam | ten sam |

::: mnemonik
**Bez mola — proporcja. Z molem — mole z równania.** Liczysz mole substratu, przenosisz je współczynnikami na produkt i zamieniasz z powrotem na masę.
:::

### 7. Prawo Avogadra i objętość molowa

Z prawa Avogadra wynika, że 1 mol dowolnego gazu w warunkach normalnych zajmuje **22,4 dm³** — niezależnie od tego, czy to H₂, O₂, CO₂ czy N₂.

@klocek trojkat-przeliczen {wzor="gaz"} | Droga m → n → V dla gazu
@opis Droga przeliczeń dla gazu w warunkach normalnych (0 °C, 1013 hPa): masa m po lewej, liczba moli n pośrodku, objętość V (dm³) po prawej; strzałki: dzielenie przez M, mnożenie przez 22,4 dm³/mol i działania odwrotne. Przykład: 88 g CO₂ to 2 mol, czyli 44,8 dm³. Wniosek: od masy do objętości idzie się dwoma krokami, przez mole.

::: ciekawostka
W warunkach standardowych (25 °C, 1000 hPa) objętość molowa wynosi ok. 24,8 dm³/mol. Według IUPAC z 1982 r. (0 °C, 1 bar) jest to 22,71 dm³/mol, a w tej lekcji stosujemy klasyczne warunki normalne 0 °C, 1013 hPa i wartość 22,4 dm³/mol.
:::

### 8. Mol w wyobraźni

Opis porównania: trzy wiersze. Pierwszy: 1 tuzin = 12 sztuk. Drugi: 1 gros = 144 sztuki. Trzeci: 1 mol = 6,02·10²³ cząstek. Pod trzecim wierszem trzy przykłady mas molowych: 1 mol Mg = 24 g, 1 mol H₂O = 18 g, 1 mol CO₂ = 44 g.

Wniosek dla ucznia: mol jest jednostką liczności, a każda substancja ma inną masę jednego mola.

---

## Ciekawostki i mnemotechniki

::: ciekawostka
Liczba 6,02·10²³ jest tak duża, że gdyby liczyć jej atomy w tempie miliarda na sekundę, zajęłoby to ok. 19 milionów lat (obliczenie: 6,02·10¹⁴ s ≈ 1,9·10⁷ lat).
:::

::: ciekawostka
Mol jest łącznikiem między światem atomów a światem laboratorium. Atomów nie da się zważyć, ale 1 mol atomów ma masę w gramach, którą waży się zwykłą wagą.
:::

::: mnemonik
**n = m / M** — liczba moli równa się masie podzielonej przez masę molową. Jednostki: g ÷ g/mol = mol.
:::

::: mnemonik
**22,4 dm³/mol** — objętość jednego mola dowolnego gazu w warunkach normalnych.
:::

---

## Ćwiczenia z kluczem i punktacją

### Ćwiczenie 1 (4 pkt) — masa na mole
Ile moli to 60 g CaCO₃?

**Rozwiązanie:** M(CaCO₃) = 40 + 12 + 48 = 100 g/mol (1 pkt). n = 60 / 100 = **0,6 mol** (3 pkt).

### Ćwiczenie 2 (4 pkt) — mole na masę
Ile gramów ma 2,5 mola H₂SO₄?

**Rozwiązanie:** M(H₂SO₄) = 98 g/mol (1 pkt). m = 2,5 · 98 = **245 g** (3 pkt).

### Ćwiczenie 3 (5 pkt) — mole na cząstki
Ile cząstek H₂O jest w 0,5 mola?

**Rozwiązanie:** N = 0,5 · 6,02·10²³ = **3,01·10²³ cząsteczek** (5 pkt: wzór, podstawienie, rachunek, wynik, jednostka).

### Ćwiczenie 4 (5 pkt) — masa na cząstki
Ile cząsteczek O₂ jest w 16 g tlenu?

**Rozwiązanie:** M(O₂) = 32 g/mol (1 pkt). n = 16 / 32 = 0,5 mol (2 pkt). N = 0,5 · 6,02·10²³ = **3,01·10²³** (2 pkt).

### Ćwiczenie 5 (5 pkt) — mole na objętość gazu
Ile dm³ zajmuje 5 moli CO₂ w warunkach normalnych?

**Rozwiązanie:** V = 5 · 22,4 = **112 dm³** (wzór 1 pkt, podstawienie 1 pkt, wynik z jednostką 3 pkt).

### Ćwiczenie 6 (6 pkt) — masa na objętość gazu
Ile dm³ zajmuje 11 g CO₂ w warunkach normalnych?

**Rozwiązanie:** M(CO₂) = 44 g/mol (1 pkt). n = 11 / 44 = 0,25 mol (2 pkt). V = 0,25 · 22,4 = **5,6 dm³** (3 pkt).

### Ćwiczenie 7 (6 pkt) — reakcja z molem
Z 13 g cynku i HCl powstaje ZnCl₂. Ile gramów ZnCl₂? (M(Zn) = 65, M(ZnCl₂) = 136.)

**Rozwiązanie:**
- równanie: Zn + 2 HCl → ZnCl₂ + H₂↑ (1 pkt),
- n(Zn) = 13 / 65 = 0,2 mol (2 pkt),
- z równania 1 mol Zn → 1 mol ZnCl₂, więc n(ZnCl₂) = 0,2 mol (1,5 pkt),
- m(ZnCl₂) = 0,2 · 136 = **27,2 g** (1,5 pkt).

### Ćwiczenie 8 (7 pkt) — wieloetapowe: masa → mole → objętość gazu
Z 6,5 g Zn i H₂SO₄ powstaje H₂. Ile dm³ H₂ w warunkach normalnych? (M(Zn) = 65.)

**Rozwiązanie:**
- równanie: Zn + H₂SO₄ → ZnSO₄ + H₂↑ (1 pkt),
- n(Zn) = 6,5 / 65 = 0,1 mol (2 pkt),
- stosunek 1 : 1, więc n(H₂) = 0,1 mol (1,5 pkt),
- V(H₂) = 0,1 · 22,4 = **2,24 dm³** (2,5 pkt).

### Ćwiczenie 9 (7 pkt) — wieloetapowe: dwa substraty w stosunku
Z 5,4 g Al i HCl powstaje H₂. Ile dm³ H₂ w warunkach normalnych? (M(Al) = 27.)

**Rozwiązanie:**
- równanie: 2 Al + 6 HCl → 2 AlCl₃ + 3 H₂↑ (1,5 pkt),
- n(Al) = 5,4 / 27 = 0,2 mol (1,5 pkt),
- stosunek 2 Al : 3 H₂, więc n(H₂) = 0,2 · 3/2 = 0,3 mol (2 pkt),
- V(H₂) = 0,3 · 22,4 = **6,72 dm³** (2 pkt).

### Ćwiczenie 10 (4 pkt) — porównanie metod
Ile g MgO powstanie z 12 g Mg? Rozwiąż dwiema metodami.

**Rozwiązanie:**
- bez mola: 12 / 48 · 80 = **20 g** (2 pkt),
- z molem: n(Mg) = 0,5 mol, n(MgO) = 0,5 mol, m = 0,5 · 40 = **20 g** (2 pkt).

---

## Pułapki i typowe błędy

**Pułapka 1. Mylenie masy z liczbą moli.** Zapis „n = 48” jest błędny. Poprawnie: n = 48 / 24 = 2 mol.

**Pułapka 2. Pominięty indeks w M.** M(H₂O) = 1 + 16 = 17 jest błędne. Poprawnie: 2 · 1 + 16 = 18.

**Pułapka 3. Mieszanie g z kg.** Masa molowa podawana jest w g/mol. Zamień kilogramy na gramy przed obliczeniem.

**Pułapka 4. Masa pierwiastka zamiast cząsteczki.** Dla H₂SO₄ używamy M = 98, nie M = 32 (samo S).

**Pułapka 5. Różne objętości różnych gazów.** Uczeń sądzi, że 1 mol H₂ zajmuje mniej niż 1 mol O₂. Błąd: w warunkach normalnych każdy gaz zajmuje 22,4 dm³/mol.

**Pułapka 6. Jednostka N_A.** N_A = 6,02·10²³ mol⁻¹, nie g ani „na cząstkę”.

**Pułapka 7. Warunki normalne.** Wzór V = n · 22,4 obowiązuje tylko w warunkach normalnych.

**Pułapka 8. Brak jednostek.** Odpowiedź „n = 2” jest niepełna. Zapisz: n = 2 mol.

**Pułapka 9. Mol to masa.** Mol to liczność. 1 mol H₂ = 2 g, 1 mol O₂ = 32 g — ta sama liczność, różne masy.

**Pułapka 10. Ignorowanie współczynników.** W 2 Al + 6 HCl → 2 AlCl₃ + 3 H₂ stosunek moli Al : H₂ wynosi 2 : 3, a nie 1 : 1.

---

## Mini-test (8 pytań z odpowiedziami)

**1. 1 mol to:** a) 12 sztuk; b) 100 sztuk; c) 6,02·10²³ cząstek; d) 22,4 sztuki.
Odpowiedź: **c)**.

**2. Masa molowa Mg wynosi:** a) 24 g; b) 24 g/mol; c) 24 mol; d) 24 u.
Odpowiedź: **b)** (u to masa cząsteczkowa, nie molowa).

**3. Ile moli jest w 36 g H₂O?** a) 0,5; b) 1; c) 2; d) 18.
Odpowiedź: **c)** (36 / 18 = 2).

**4. Ile cząstek jest w 1 molu dowolnej substancji?** a) 12; b) 100; c) 6,02·10²³; d) 22,4.
Odpowiedź: **c)**.

**5. Ile dm³ zajmuje 1 mol O₂ w warunkach normalnych?** a) 1; b) 22,4; c) 32; d) 6,02.
Odpowiedź: **b)**.

**6. Z 24 g Mg powstaje ile moli MgO?** a) 0,5; b) 1; c) 2; d) 24.
Odpowiedź: **b)** (n(Mg) = 1 mol, stosunek 1 : 1).

**7. Ile gramów ma 0,25 mola NaCl (M = 58,5)?** a) 14,625 g; b) 58,5 g; c) 234 g; d) 0,25 g.
Odpowiedź: **a)**.

**8. W reakcji 2 H₂ + O₂ → 2 H₂O stosunek moli H₂ : O₂ : H₂O wynosi:** a) 1 : 1 : 1; b) 2 : 1 : 2; c) 1 : 2 : 1; d) 2 : 2 : 2.
Odpowiedź: **b)**.

---

## Podsumowanie

Przed zawodami sprawdź, czy umiesz:

- [ ] zdefiniować mol i stałą Avogadra,
- [ ] obliczyć masę molową i zapisać n = m / M,
- [ ] przeliczyć mole na cząstki i objętość gazu,
- [ ] rozwiązać zadanie wieloetapowe z równania reakcji,
- [ ] porównać metodę z molem i bez mola na tym samym przykładzie.

---

## Do potwierdzenia przed publikacją

1. Czy etap wojewódzki używa warunków normalnych (0 °C, 1013 hPa) i objętości molowej 22,4 dm³/mol?
2. Czy stała Avogadra ma być podawana jako 6,02·10²³ czy 6,022·10²³?
3. Czy prawa gazowe (Boyle'a–Mariotte'a, Gay-Lussaca, równanie Clapeyrona) są poza zakresem? Lekcja ich nie omawia.
4. Czy zadania z trzema lub więcej substratami są w zakresie? Lekcja podaje jeden taki przykład (ćw. 9).
5. Wartości w ciekawostkach: 19 mln lat (obliczenie), 22,71 dm³/mol (IUPAC, 1 bar) i 24,8 dm³/mol (25 °C, 1 bar; obliczenie z V_m = RT/p) — sprawdzone.
