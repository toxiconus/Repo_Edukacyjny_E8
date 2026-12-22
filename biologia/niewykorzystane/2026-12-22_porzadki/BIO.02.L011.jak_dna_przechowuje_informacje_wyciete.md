# BIO.02.L011.jak_dna_przechowuje_informacje — treści wycięte 2026-12-22

<!-- metryka robocza -->
## KARTA LEKCJI L011

- Numer: L011
- Tytuł roboczy: Jak DNA przechowuje informację
- Dział: Genetyka
- Poziom: klasa 8 — [PODSTAWA E8] · [TRENING] · [MASTER] · [ZAAWANSOWANY]
- Poprzednia: L010 · Następna: L012
- Status treści: wersja robocza po kontroli wizualnej i redakcyjnej — wymaga niezależnej recenzji biologicznej
- Status HTML: BIOLOGIA_L011_DNA.html + WIZUALIZACJA
- Szablon: karta + sekcje 0–22 jak L015; brakującą sekcję oznaczać `STATUS: DO UZUPEŁNIENIA` (nie przesuwać numerów)
- Zasada: nic nie wycinać; treść dopisywać poniżej karty

<!-- metryka robocza -->
## WARSTWA WIZUALNA — specyfikacja MD pod przyszły HTML

**Główna plansza:** DNA: od elementu do helisy.

`[BIO: DIAGRAM type=FLOW]`
`nukleotyd → nić → dwie nici → helisa`
`[/BIO: DIAGRAM]`
@opis Schemat strzałkowy kolejnych poziomów budowy DNA: nukleotyd (fosforan, deoksyryboza, zasada) → pojedyncza nić z nukleotydów → dwie komplementarne nici połączone parami zasad A–T i G–C → skręcona podwójna helisa. Wniosek: informacja jest zapisana w kolejności zasad, a helisa to tylko przestrzenny kształt tej samej cząsteczki.

**Co uczeń ma zauważyć:** informacja tkwi w sekwencji zasad.

**Zasada projektowa:** grafika ma objaśniać treść, a nie zastępować wyjaśnienie tekstowe.

**Dział:** Genetyka  
**Poziomy:** podstawa · trening · ambitny · zaawansowany  
**Warstwy:** [PRZYPOMNIENIE] · [PODSTAWA E8] · [TRENING] · [MASTER] · [ZAAWANSOWANY]  
**Poprzednia lekcja:** L010 (cechy + DNA od zera; chemia par jest tutaj, nie wracaj do całego wstępu)  
**Następna lekcja:** L012 (chromosom, kariotyp)

**Wersja:** v5.0 (2026-09-13) — przebudowa strukturalna: dodano wprowadzenie, historię odkrycia DNA, pełne wyjaśnienia definicji, analogie, osobną sekcję o ekspresji genu i centralnym dogmacie, ograniczenia modelu, rozkład statystyczny. **Nic nie usunięto** względem v3.8/v3.9.1 — wszystko rozbudowano.

---

<!-- linia robocza -->
**Następna lekcja:** L012 — chromosom, kariotyp.

<!-- metryka robocza -->
## 23. STATUS LEKCJI (wersja przebudowana)

**Wersja 5.0 (2026-09-13)** — przebudowa „od podstaw do zaawansowanych".

**Zachowano całą treść v3.8/v3.9.1.**

**Dodano:**
- sekcję 0 (wprowadzenie — historia odkrycia DNA, dlaczego to ważne),
- pełne wyjaśnienie definicji z kontekstem (sekcja 5.1–5.7),
- logikę narzędzia (dlaczego helisa — analogia zamka błyskawicznego — sekcja 6.1),
- pełny tok rozumowania w przykładach (sekcja 6.3–6.7),
- osobną, rozbudowaną sekcję o ekspresji genu i centralnym dogmacie (sekcja 7),
- ograniczenia modelu (sekcja 9),
- rozbudowaną tabelę błędów (sekcja 10.1) + 5 pełnych przykładów Kliniki 2.0,
- tabelę zbiorczą DNA vs RNA (sekcja 5.7, 8.2),
- historię odkrycia (sekcja 0, 20.1),
- rozkład „ile kombinacji" (sekcja 4, 20.2),
- zadania z życia rozszerzone o szczepionki mRNA (sekcja 22).

**Zasada:** nic nie usunięto — tylko rozbudowano.

---

**Koniec L011 MASTER v5.0 (przebudowana)**

---

<!-- metryka robocza -->
# Podsumowanie — porównanie z poprzednią wersją

| Element | v3.9.1 | v5.0 |
|---|---|---|
| Wprowadzenie | Brak | Sekcja 0 — historia odkrycia DNA (Miescher → Watson/Crick), dlaczego ważne |
| Definicje | Tabela bez wyjaśnień | Tabela + pełne wyjaśnienie + przykłady + „skąd się bierze" |
| 80/20 | Suche hasła | Hasła + wyjaśnienie, dlaczego to 80% efektu |
| Logika helisy | „Dwie nici" | Analogia zamka błyskawicznego + wyjaśnienie funkcji |
| Ekspresja genu | Brak osobnej sekcji | Sekcja 7 — transkrypcja + translacja + kod genetyczny |
| Historia | Brak | Miescher, Avery, Chargaff, Franklin, Watson/Crick |
| Przykłady | Skrótowe | Pełny tok: dane → kroki → wynik → interpretacja |
| Klinika błędów | 6 wierszy | 9 wierszy + 5 pełnych przykładów Kliniki 2.0 |
| DNA vs RNA | Tabela | Tabela + osobna sekcja (5.7, 8.2) |
| Rozkład 4ⁿ | Wzmianka | Sekcja 4, 20.2 — konkretne wartości |
| Status | v3.9.1 | v5.0 — wyraźne oznaczenie przebudowy |

---

Chcesz, żebym teraz wygenerował **pełny HTML** na podstawie tego MD (analogiczny do L017 v5.0)? Mogę też wybrać **inną lekcję** (np. L015 — mejoza, L020 — mutacje) do podobnej przebudowy.

<!-- linia robocza -->
HTML: `BIO_011_v06_jak_DNA_przechowuje_informacje.html` (bez paska postępu i checkboxów TOC).

<!-- metryka robocza -->
## WARSTWA HTML L011 v6.3

HTML kanon wizualny: `BIO_011_v06_jak_DNA_przechowuje_informacje.html` (v6.3).

**Nowe warstwy wizualne (zostają w HTML; w MD opis):**
- karty par A–T (2 wiązania) vs C–G (3 wiązania)
- puryna szersza / pirymidyna węższa → stała szerokość helisy
- nukleotyd: zasada + cukier + P
- drabina 5′/3′ + helisa w przeciwfazie
- dwie sekwencje obok siebie, wyróżniona różnica
- trener komplementarności DNA→DNA i DNA→RNA

**FIX merytoryczny (zostaje):** para musi mieć szerokość **oraz** pasujące wiązania; A–C/G–T to też duża+mała, ale zły układ H-bond. Gen = produkt białko **albo** RNA. Zmiana sekwencji ≠ zawsze inne białko.

<!-- ==================== END L011 ==================== -->


<!-- ==================== BEGIN L012 ==================== -->
