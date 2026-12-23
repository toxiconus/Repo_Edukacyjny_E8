# PRZEKAZANIE — całe repo · 2026-10-21 (stan po sesji z 20.10, gałąź `main`)

## ⚑ 2026-12-22 wieczór — AKTUALNY STAN, czytaj najpierw
- **Wszystko w `main`.** Priorytet użytkownika: „idź w E8” (konkurs chemiczny odłożony). Dziennik: `chemia/che-modular/PROGRESS.md`, wpisy 20–31.
- **Polski, przebudowane od zera:** POL-D01–D06, D09–D13 (D13 = własny arkusz ćwiczeniowy z kartą punktów), nowe POL-P01 (ortografia, zasady 2026; obejmuje też kanon P02) i POL-P03 (przecinek). Stare v3.0 i szkice w `polski/niewykorzystane/`.
- **Matematyka E8:** komplet działów, 19 lekcji. **Chemia:** LKO-ORG09, ORG10.
- **Klocki polskiego:** `pol_wypracowanie.js` (`pis-model`, `pis-ocena` z zestawami, `pis-warsztat`), `pol_przecinek.js`, `pol_formy.js`, `pol_korekta.js`, `pol_czytanie.js`, `pol_dane.js`, `pol_wynik.js`; opis w `engine/src/klocki/README.md`.
- **Kryteria CKE** użyte w lekcjach: informator od 2024/2025 (wypracowanie 20 pkt, zaproszenie 3 pkt) i OPOP-800-2412. CKE uznaje dawną i nową ortografię w latach 2026–2030.
- **Następne:** angielski według `angielski/plany/ZAKRES_CKE_2025.md` (L009, L013, L014, L023 zrobione 2026-12-23, dalej L010, L012, L025…), POL-D07, D08, P04, testy w G01, G10, G11, G13–G17, S01–S06, L007–L011. Później LKO-SYM-A3 i biologia L002, L004–L009, L011, L012, L014, L015, L032, L044, L050.
- **Czeka na użytkownika:** odpowiedzi Perplexity do paczek z `eksport/paczki_W1/` (kopie w repo; nowe paczki robi `eksport/w1_lekcje.py` w `eksport/out/`).
- **Kurs na telefon:** artefakt „Lekcje: ósma klasa” (slug w `CLAUDE.md`), wersja 1797963235-1c2f; wysyłać tylko pliki, które wypisze `eksport/kurs_telefon.py`.
- **Dysk użytkownika:** `J:\Repo_Edukacyjny_E8\_nowe_lekcje` (kurs, md, paczki W1, całe repo w zip). Klon git na J: jest stary (listopad), potrzebuje `git pull`; nie nadpisywać w nim plików pojedynczo.
- **Testy:** `narzedzia/testy/README.md`. Zasięg: 315 stron, 0 złych; 1928 odnośników, 0 złych.

## ⚑ 2026-12-22 (sesja „przegląd narzędzi i wyglądu”)
- **Naprawione we wszystkich przedmiotach:** surowy LaTeX (→ `narzedzia/wzory.py`), wyjaśnienia i wynik testów były ukryte przez CSS, plakietka za `{#id}` psuła kotwice, powtórzone id, front matter bez `---` w 10 lekcjach, notatki robocze widoczne dla ucznia (→ szuflada na końcu, opis w `szablon/README.md`).
- **Wróciły do spisu chemii:** C1c kwasy/zasady/sole, masy i skład procentowy, wodorki oraz REV03 pułapki (ginęły przez wspólny kod). Nowe klocki: `skala-ph`, `elektroliza-wody`, `czastki_sim.js`.
- **Duble:** 28 lekcji `PL_*` → `polski/niewykorzystane/`; REV03 fundamenty i REV04 → `chemia/plany/niewykorzystane/` (zostaje REV05). Do zrobienia: przejrzeć stare wersje i dopisać do nowych to, czego w nich brakuje (najwięcej: G01–G03, G08, G12–G17).
- **Nowe dla ucznia:** spis przedmiotu z wyszukiwarką i postępem, przejścia między lekcjami, „wróć tam, gdzie skończyłeś”, powtórka błędnych pytań, panel „Spis”.
- **Kontrola:** `narzedzia/audyt_html.js`.

## ⚑ 2026-12-22 — wszystko w `main`
- Nowy przedmiot `mat`: `matematyka/lekcje_md/` → `python3 narzedzia/zbuduj_wszystkie.py mat`; lekcje MAT-G01 Pitagoras, MAT-P01 Procenty, MAT-R01 Równania, MAT-A01 Mnożenie nawiasów, MAT-E01 Próbny E8 XII 2026, MAT-G02 Pola i bryły, MAT-L01 Potęgi i pierwiastki, MAT-P02 Proporcje i jednostki, MAT-S01 Średnia i prawdopodobieństwo, MAT-R02 Tłumacz zadań, MAT-G03 Kąty i wielokąty, MAT-L02 Podzielność i ułamki, MAT-G04 Układ współrzędnych. Angielski: ANG-E01 Próbny E8 XII 2026, L026 Pisanie (e-mail i blog), L028 wzory e-maili, L029 wzory wpisów. Polski: POL-E01 Próbny E8 XII 2026, POL-K00 karty lektur VII–VIII POL-K07 Balladyna, POL-K13 Kamienie na szaniec , POL-K04 Dziady cz. II, POL-K06 Zemsta, POL-K08 Opowieść wigilijna, POL-K09 Mały Książę, POL-K05 Pan Tadeusz, POL-K10 Latarnik i Quo vadis, POL-K03 Świtezianka i Reduta Ordona, POL-K11 Syzyfowe prace, POL-K12 Artysta, POL-K02 Kochanowski, POL-K14 Jak czytać wiersz (lektury VII–VIII komplet, czekają na W1). LKO-KRZYWE, LKO-METALE i LKO-ORG08 rozbudowane (interaktywne rysunki, zadania olimpijskie). Szczegóły: `chemia/che-modular/PROGRESS.md` (wpis 2026-12-22).
- **„Narysuj sam” (pomysł użytkownika, 2026-12-22):** gdy wzór lub zadanie da się wyprowadzić z rysunku, który uczeń zrobi na kartce w kratkę, lekcja daje najpierw kartę „Narysuj sam” z odpowiedzią, a dopiero potem model z krokami. Wzorce: MAT-A01, R03A §2.1.
- Czeka: odpowiedzi W1 do `eksport/out/W1_PITAGORAS_KRZYWE.md` i `W1_PROCENTY_METALE.md` (odtworzenie: `python3 eksport/w1_lekcje.py PITAGORAS_KRZYWE <oba pliki md>`).

## ⚑ PRZEKAZANIE DLA NOWEGO WĄTKU (2026-10-21) — AKTUALNE, czytaj najpierw
- **Gałąź:** `main` (ostatni commit: „Ujednolicenie wartości … + decyzje w WERYFIKACJA”). Przed pracą: `git pull --rebase`. Push: `git push origin HEAD:main` (komunikat „repository moved” jest nieszkodliwy). Trailery commitów: `Co-Authored-By: Claude …` + `Claude-Session: …`.
- **Terminy LKO biologia 2026/27:** etap szkolny **21.10.2026**, rejonowy **24.11.2026**. Zakres: `olimpiada/zrodla/LKO_2026_27_Czesc_II_zakres_wymagan.txt` §9.2.
- **Build biologii:** `python3 narzedzia/zbuduj_wszystkie.py bio` z korzenia repo (>120 s — uruchamiać w tle z logiem), potem `node biologia/bio/narzedzia/sprawdz_bio.js` (0 FAIL; „OK 55 lekcji”, build podaje 58 — sprawdzacz liczy inaczej). `python3 narzedzia/odswiez_wszystko.py --szybko` odświeża spisy/mapy. Bez `sleep` w poleceniach (zablokowane) — czytać log.
- **Zrobione 2026-10-20 (biologia):**
  - Haiku: wszystkie zadania H-* zamknięte (mapa ZPE: `biologia/plany/MAPA_ZPE.md`, `chemia/plany/MAPA_ZPE.md`; weryfikacja: `WERYFIKACJA.md`; 13 rysunków `lab()` + zadania do nich).
  - **Grafiki przerysowane po uwadze „słabe grafiki”** (`biologia/bio/szablon/bio-rysunki.js`): szkielet, mózg, ząb (+ części 8 szyjka, 9 korzeń), kariotyp, replikacja DNA, drzewo filogenetyczne, układ limfatyczny, obieg węgla, piramida energii; nowy `staw-czaszka`. Numeracja części zachowana (zadania w lekcjach pasują). Nieruszane (wyglądają dobrze): układ oddechowy, organelle, rodowód, odpowiedź immunologiczna. Do dopracowania: kształt kości czaszki w `staw-czaszka`, marker 2 (kręgosłup) na szkielecie leży na styku mostka i obojczyka.
  - **B2j** — arkusz próbny etapu rejonowego (40 pkt, 16 zadań, klucz): `biologia/bio/md/BIO.02.B2j.arkusz_probny_etap_rejonowy.md`. Zadania autorskie, dane w zad. 6 przykładowe; porównać poziom z arkuszami rejonowymi 22/23 i 23/24.
  - **S-D:** mapa zgodności `biologia/plany/ZGODNOSC_ETAP_II.md`; B2d §9.5–9.8 (węch, dotyk, akomodacja, wady wzroku, higiena zmysłów).
  - **S-F:** B2h i B2i nie są potrzebne (pokryte przez BIO.07.U04); zapisano w `PLAN_BRAKUJACE_LEKCJE.md`.
  - **Rozbieżności z ZPE rozstrzygnięte** (sekcja „S-decyzje” w `WERYFIKACJA.md`): pęcherzyki płucne, prędkość przewodzenia, warstwy skóry, implantacja, „80% naprawy DNA”.
- **Otwarte (kolejność):**
  1. **S-A — REV02: tury 2–4 odpowiedzi Perplexity** (w repo jest tylko tura 1: `biologia/plany/audyty/W1_perplexity_REV02_tura1_2026-10-20.md`). Wymaga odpowiedzi od użytkownika; wprowadzać WSZYSTKIE uwagi, odrzucone z powodem do `WERYFIKACJA.md`. Otwarte pozycje audytu REV02: P4, T7, D4, rzeżucha, D1–D3, CW1, T3, R1, D5, bakteriofag T4, protisty/gąbki/cykle n/2n, sprawdzenie animacji.
  2. **S-E — gałęzie zdalne** z niepowiązaną historią: czeka na „scal” użytkownika.
  3. Porównanie arkusza B2j z archiwalnymi arkuszami rejonowymi; ewentualne poprawki trudności.
  4. Hierarchia „skóra: 2 czy 3 warstwy”, trzustka 95/5%, potencjały neuronu — zostawione jako wiedza podręcznikowa (opis w WERYFIKACJA.md).
  5. Wiersz „tlenki” w `chemia/plany/MAPA_ZPE.md` bez pliku lekcji (N02 tlenki jest w `chemia/che-modular`) — powiązać.
  6. Dług: 9 starych wizualizacji bez `@opis` (`narzedzia/opis_dlug.json`).
- **Zasady użytkownika (skrót; pełne w pamięci):** odpowiedzi po polsku, zwięźle; „dalej” = rób bez pytania o następny krok; grafiki tylko gdy potrzebne, jedna najlepsza wersja, `@opis` przy każdej; spójny styl jak od jednego autora; animacje autostart, doświadczenia na klik; ZIP przekazania pełny (md + html + małe silniki + przekazanie + olimpiada z datami) — wysyłać na prośbę; Claude może sam commitować i pushować; duble usuwać po porównaniu; Haiku i inne modele mapują lekcje na ZPE.
- **Paczka HTML biologii:** `biologia/html/` (58 lekcji + `index.html`), zip wysłano użytkownikowi 2026-10-20.
- **Pełny ZIP przekazania:** `python3 narzedzia/zipuj_przekazanie.py /tmp/przekazanie_e8.zip` (wysłany użytkownikowi 2026-10-21).

---

Jeden punkt startu dla każdej sesji. Szczegóły są w przekazaniach obszarów (niżej) — czytaj tylko ten, którego dotyczy zadanie.

## ⚑ PRZEKAZANIE — ANGIELSKI (2026-10-17, gałąź `claude/olimpiada-8-sprint`) — AKTUALNE

- **Stan kursu:** `angielski/lekcje_md/` — L001–L027 (wszystkie z md + HTML). Numeracja po przenumerowaniu wg kolejności audytu; mapowanie stara→nowa: `angielski/plany/AUDYT_EN_kurs_2026-10-15.md`, sekcja 6. Kolejność: L001 operatory · L002 czasy teraźniejsze/przeszłe · L003 present perfect · L004 past simple/continuous · L005 future · L006 modalne · L007 tryb rozkazujący/stative/phrasal (10 zwrotów) · L008 rzeczownik · L009 przedimki · L010 przymiotniki · L011 przysłówek · L012 zaimki · L013 strona bierna · L014 warunkowe (+ wish) · L015 względne · L016 question tags · L017 used to/would · L018 spójniki · L019 mowa zależna · L020 słowotwórstwo · L021 inwersja (olimpijska) · L022 as/like/so/such/too/enough · L023 przyimki czasu i miejsca · L024 zdania czasowe · L025 there is/are · L026 pisanie (e-mail, list) · L027 słownictwo tematyczne.
- **Stan weryfikacji:** W1 własny (przegląd błędów + poprawki) → `angielski/plany/audyty/W1_SAM_2026-10-15.md`. W2 (zakres) → `angielski/plany/audyty/W2_ZAKRES_2026-10-15.md` — braki z W2 uzupełnione (L023–L027, wish w L014). Paczki W1 dla zewnętrznej AI: `eksport/out/W1_ANG_A…I.md` (wysłane użytkownikowi, odpowiedzi jeszcze nie wczytane). **Żadna lekcja nie ma jeszcze stanu „W1 FULL”.**
- **Otwarte:** (1) wczytać odpowiedzi zewnętrznego W1 (`narzedzia/wczytaj_odpowiedz.py`) i wprowadzić wszystkie uwagi; (2) fakty wykładów i ciekawostek L001–L027 — nie sprawdzone źródłami; (3) w L026 liczba słów i kryteria arkusza — do sprawdzenia z CKE; (4) stare numery w dokumentach historycznych (`L001-EN-Wszystkie-lekcje.md`, `eksport/out/`, ZIP-y) — celowo zostawione.
- **Gdzie co jest:** ZIP przekazania (`narzedzia/zipuj_przekazanie.py`) → cały kurs i olimpiada; HTML-y osobno per przedmiot (ZIP-y w `scratchpad` sesji 2026-10-15).
- **Uwaga:** lekcje z uploadu (18–36) — duplikaty odrzucone, unikalne przeniesione do R-serii (teraz L018–L027). Pliki uploadu nie są w repo.

## ⚑ PRZEKAZANIE DLA NOWEGO WĄTKU (2026-10-11 06:30, wątek „W1 polski + grafiki BIO + silnik”) — AKTUALNE
- **Gałąź `claude/che-lekcje`** (ostatni commit przed wpisem: 4b73b76). Start: `git pull --rebase --autostash`.
- **Zrobione 2026-10-10:**
  - W1 FULL polski: G10–G17, S01–S06 (wykłady, mini-wykłady, ciekawostki); BIO W1: L007–L010, L013 (FULL częściowo do §10), L031, REV01/REV02. Prompt `eksport/W1_PROMPT.md` pełny (zakres, horyzont, Khan i inne, wykład + mini + ciekawostki + własne przykłady, tryb tur), paczki do ~100 KB. Kontrola: `python3 narzedzia/sprawdz_wyklady.py <katalogi>`.
  - Silnik CHE: martwe reguły CSS przycinane przy budowie profilu (`tools/css_martwe.py`), kontrola wyglądu `node tools/styl_odcisk.cjs --zapisz=/--porownaj=` (identyczny 390/1280); lekcje 20,96 → 20,31 MB. Dalej tylko ręcznie (arkusz 02_box-sizing ~47 KB/lekcję, użyte ~4 KB; bank widżetów 46 KB).
  - BIO grafiki (bio-viz.js, katalog `biologia/bio/BIO_KATALOG.md`): relacje-ekologiczne (L042, quiz w L044), konczyny-homologiczne (L030, L032), energia-materia (L040, L044), zrodla-zmiennosci (L016A), kontrola-podzialow (L016), eutrofizacja (L043), homeostaza (L002), endosymbioza (L001A), hardy-weinberg (L090); istniejące w powtórkach L021, L032, L044, L050, L090; poprawiona siec-troficzna. Każda lekcja BIO w `biologia/md` ma grafikę (poza L003 diagnoza). Nowe grafiki w 3. IIFE bio-viz.js — używać `BIO.fx`, helpery S/H/T/svg/btn/fmt.
- **Czeka na użytkownika:** odpowiedzi Perplexity do paczek `eksport/out/W1_POL_G01_G02_G03.md`, `…G04_G05_G06.md`, `…G07_G08_G09.md` (wysłane 2026-10-10 18:20; odtworzenie: `python3 eksport/w1_lekcje.py POL_G01_G02_G03 polski/podstawy/POL.02.G01*.md …`). Po odpowiedzi: wszystkie uwagi + wykład/mini/ciekawostki, odrzucone z powodem w „AUDYT W1”, surowa odpowiedź do `polski/plany/audyty/`, W1 FULL w `stan:` i `WERYFIKACJA.md`.
- **2026-10-11:** C3 (F17 równania + obliczenia) gotowa, W1 FULL. Następne pod konkurs: C4 doświadczenia (obserwacja → wniosek → równanie), C1c, B2.
- **Kolejka (propozycja z 2026-10-10):** (1) wprowadzić W1 G01–G09; (2) BIO: wykład/mini/ciekawostki — `sprawdz_wyklady.py biologia/md` zgłasza braki w 33 lekcjach; najpierw te z nowymi grafikami (L002, L016, L016A, L030, L040, L042, L043, L090) → paczki W1; (3) L013 W1 od §10, REV01/REV02/L010 wykłady; (4) olimpiada etap rejonowy: człowiek i homeostaza (grafiki: nefron, krążenie, odruch); (5) grafiki CHE/POL tylko gdy potrzebne; (6) scalić `claude/polski-spis`; (7) silnik CHE ręcznie (CSS 02_box-sizing, bank widżetów) z `styl_odcisk.cjs`.

## ⚑ PRZEKAZANIE DLA NOWEGO WĄTKU (2026-10-10 06:45, wątek „grafiki + polski G12”)
- **Wszystko na `claude/che-lekcje`** (ostatni commit przed tym wpisem: 7398123). Przed pracą: `git pull --rebase --autostash`.
- **Zasady użytkownika:** grafiki tylko gdy pomagają zrozumieć (proces, zależność, ćwiczenie) — w polskim wyjątkowo; każda z `@opis`; oszczędzanie tokenów, krótki czat po polsku.
- **Gdzie co jest:** chemia — `chemia/che-modular/engine/src/lekcja/rozszerzenia.js` (§P probówka/parownica, §R R03, §A F04, §M F02, §G magnes), build `python3 tools/che.py lekcje <md>`, test `node tools/test_lekcje.cjs [--szer=1280]`; biologia — `biologia/bio/szablon/bio-viz.js` (blok REV na końcu), katalog `biologia/bio/BIO_KATALOG.md`, build `python3 narzedzia/lekcja_html.py -p bio <md>` lub `biologia/bio/narzedzia/md2html_bio.py`; polski — `polski/szablon/pol-viz.js`, G12 v3.0 wzorcowa.
- **Kolejka:** (1) polski G13–G17 wzorem G12 (G14 może użyć `wykres-zdania`); (2) BIO L040 piramida/przepływ energii, L016, L030; (3) scalić gałąź `claude/polski-spis` (kanon v2, `narzedzia/spis_polski.py`, wstępne P01–P04, J01–J06) do nowego nazewnictwa POL.NN.KOD; (4) W1 dla G12 v3.0 i nowych grafik BIO (ATP ok. 38 — orientacyjne).

## Grafiki BIO/CHE — stan 2026-10-10 rano
- **Zasada:** grafika tylko gdy pomaga zrozumieć (proces, zależność, ćwiczenie) — przed nową sprawdź, czy istniejąca z katalogu nie wystarczy.
- **Nowe:** CHE F02 `f02-magnes-fes-v01` (mieszanina Fe+S vs FeS); BIO `przeobrazenie-owadow` (REV02), `podzial-komorki` (mitoza/mejoza, L009, L014, L015), `dobor-naturalny` (L031).
- **Wstawione istniejące:** L004 (lancuch), L006 i L007 (fotosynteza-oddychanie, energia-glukozy), L008 (mikroskop-model), L010 genetyka (od-organizmu-do-genu), L012 (poziomy-dna), L013 (trener-nici).
- **Bez grafik i w porządku (tabela wystarcza):** porównanie roślin REV02, relacje L042. **Do rozważenia:** L040 ekosystem (obieg materii, przepływ energii — piramida), L016 (zaburzenia podziałów), L030 (dowody ewolucji), chemia — kanon 45 lekcji `chemia/lekcje_md` (modele przy budowie lekcji gotowych).

## Polski — lekcje wzorcowe (2026-10-10, wątek „wizualizacje/polski”)
- **G12 Części zdania v3.0** (`polski/podstawy/POL.02.G12.czesci_zdania.md` → `polski/html/`): pełny dialekt (minimum E8, warstwy, rdzeń, diagnoza, procedura, 5 części zdania z tabelami, klinika, ćwiczenia A/B/C z kluczami, zadania E8 z punktacją, test, fiszki, słownik, ściąga). Zachowane treści v2.1 po W1. Nowa biblioteka `polski/szablon/pol-viz.js` (katalog `POL_KATALOG_GRAFIK.md`), podpięta w `narzedzia/lekcja_html.py` (VIZ['pol']): `rozbior-zdania`, `wykres-zdania`.
- **Decyzja użytkownika (2026-10-10):** w polskim grafiki to **wyjątek** — tylko w niektórych lekcjach, gdy pomagają zrozumieć (np. zależności w zdaniu, wykres); bez ozdób. Domyślnie lekcja polskiego = sam tekst, tabele, ćwiczenia.
- **Uwaga:** gałąź `claude/polski-spis` (kanon v2, `narzedzia/spis_polski.py`, wstępne G12–G20, P01–P04, J01–J06 z Perplexity) **nie jest scalona** z tą gałęzią — tu jest inna organizacja plików (POL.NN.KOD). Do scalenia: kanon v2 + P/J jako nowe pliki w nowym nazewnictwie.
- **Następne:** G13–G17 tym samym wzorem (G13 i G14 mogą użyć `wykres-zdania`).

## Wizualizacje CHE — plan i stan (2026-10-09 17:30, wątek „wizualizacje”)
- **Ranking użycia:** karty doświadczeń GFX.rx (122 reakcje, 65 wstawek @zlewka w 11 lekcjach) ≫ tabela rozpuszczalności, układ okresowy (po 4) ≫ wskaźniki, równania jonowe, cząsteczki 3D, przewodnictwo (po 3). Luki: R03 (stężenia, rozpuszczalność) — 0 modeli; F02, F04, F05 — po 1.
- **Zrobione** (`engine/src/lekcja/rozszerzenia.js` §P i §R, silnik che-viz.js nietknięty): (1) karty doświadczeń w probówce w łapie statywu (`stand`), ogrzewanie — probówka ~45° w uchwycie nad palnikiem (`burner`), parownica na trójnogu z siatką (`burner`+`tripod`+`evapDish`), duże doświadczenia w zlewce, przełącznik zlewka/probówka; aliasy `testTube/tube/evapDish`; (2) pracownia `odparowanie-v01` (NaCl, CuSO₄) → F03; (3) R03: `r03-krzywe-v01` (krzywe rozpuszczalności, nasycenie, krystalizacja) i `r03-stezenie-v01` (zlewka 500 mL + pasek mas, rozcieńczanie/zatężanie, nadmiar); (4) stara `testTube` silnika z brzegiem i refleksem (spójny wygląd scen). Test 15/15 przy 1280 i 390 px.
- **18:15:** F04 — trening `f04-nuklid-v01` (zapis nuklidu → p, n, e; model `atomBohr` po sprawdzeniu), wstawiony do lekcji. Sprawdzone bez zmian: `molecule3d-merged` CH₃COOH ma wszystkie 4 H (wcześniej zasłonięte przy obrocie); `kw-reszty-v01` i `tabela-rozpuszczalnosci-v01` biorą R/T/N z tej samej tabeli `CHE.IONIC` — zgodne.
- **18:50 — 5 nowych wizualizacji:** CHE F02 `f02-czastki-v01` (model cząsteczkowy: pierwiastek / związek / mieszanina jednorodna / niejednorodna, 8 próbek, m.in. woda z lodem); BIO (`biologia/bio/szablon/bio-viz.js`, osobny blok na końcu, `BIO_KATALOG.md`): REV01 `fotosynteza-oddychanie`, `energia-glukozy`, `proba-kontrolna`; REV02 `klucz-kregowce`. Test CHE F02 OK (1280/390), BIO 3/3 OK.
- **19:15:** REV01 ma 7 grafik — wstawione `mikroskop-model`, `komorka-nakladki`, `transport-blona` (z @opis); poprawki: tekst panelu `.bv-info` (zlepione zdania, pogrubienia łamały wiersz), etykieta ATP→ADP ucięta, tabela transportu przewijana na telefonie, większe napisy i układ słupków pod telefon (`energia-glukozy`, `fotosynteza-oddychanie`). ATP ok. 38 — szkolne/orientacyjne (do W1).
- **19:40:** REV02 — `wirus-bakteria` (§3) i `przeobrazenie-plaza` (§8.2); panel informacji w nowych grafikach: tytuł w osobnym wierszu, zdania w osobnych liniach.
- **Następne:** REV02 — porównanie roślin (mszaki → paprotniki → nagonasienne → okrytonasienne: tkanki przewodzące, korzeń, nasiona, kwiat, owoc); przeobrażenie zupełne i niezupełne owadów (§7).

## ⚑ KONIEC WĄTKU „silnik/atlas” (2026-10-09 17:00) — równolegle pracuje drugi wątek
- **Drugi wątek nadal działa** na tej samej gałęzi (`claude/che-lekcje`): zawsze `git pull --rebase --autostash` przed pracą i przed push; nie nadpisywać jego plików bez sprawdzenia `git log`.
- **Zrobione w tym wątku (12:28–17:00):** wgrane paczki LLM (BIO L004–L021, CHE 35 lekcji Groka + K02–K11, A01; J00–J06 scalone z W22); dług `@opis` = 0; paczka W1 dla 42 lekcji Groka (`eksport/w1_paczka.py`, wysłana — czeka na odpowiedź Perplexity); spisy `SPIS_WSZYSTKICH.md` + `polski/SPIS_LEKCJI_POLSKI.md`; F05 na wspólnym `atomBohr` (powłoki + lupa), `atomSVG` usunięty; **odchudzanie silnika zakończone** — 15/15 profili, lekcje 1,19–1,45 MB (razem 19,4 MB, było ~45), test 15/15, atlas 89/18 bez zmian; pomiar CSS (`test_lekcje.cjs --css= --szer=`): działa ~120 KB z 355 KB arkuszy.
- **Następne kroki silnik/atlas:** (1) N02 przy 1280 px — 3 modele puste (`n02-zobojetnianie-v01`, `n02-reaktor-v01`, `n02-stracanie-v01`), na 390 px OK; (2) bank widżetów DOM (46 KB) tylko z widżetami lekcji; (3) cięcie CSS po plikach/regułach z porównaniem zrzutów (wzorzec jak w atlasie); (4) dublowanie z §6 `chemia/che-modular/PRZEKAZANIE.md` — konfiguracja elektronowa liczona w kilku miejscach (do jednego źródła); (5) po każdej zmianie silnika: `che.py silnik` → `lekcje` → `test` (+ `atlas --sprawdz`).

## ⚑ PRZEKAZANIE DLA NOWEGO WĄTKU (2026-10-09 15:07)
- Odchudzanie silnika zakończone 16:55 (15/15 profili, lekcje 1,19–1,45 MB, test 15/15) — `chemia/che-modular/` znów wolne. Przed push: `git pull --rebase`.
- Po klonie (płytki klon pobiera tylko `main`): `git config --add remote.origin.fetch '+refs/heads/claude/che-lekcje:refs/remotes/origin/claude/che-lekcje' && git fetch origin && git branch -u origin/claude/che-lekcje`.
- Start: `CLAUDE.md`, ten plik (sekcje 2026-10-09), `SPIS_WSZYSTKICH.md` (podsumowanie + „Tematy planowane”).
- Stan: spisy `SPIS_WSZYSTKICH.md` (`narzedzia/spis_wszystkich.py`), `polski/SPIS_LEKCJI_POLSKI.md` (`narzedzia/polski_paczka.py` + zip). Polski: 47 lekcji, brak planu kursu (tylko mapa POL-01…39 w `olimpiada/OLIMPIADA_8_MASTER.md`); luki bez lekcji: lektury VII–VIII, słowotwórstwo, frazeologia, semantyka, gatunki, interpretacja wiersza, esej; do porównania pisownia „nie” przy przeciwstawieniu (master vs G06/L001, RJP 2026: zawsze łącznie). Biologia: 36 lekcji bez niezależnego W1 (tylko audyty GPT-6 w plikach). Chemia kanon: 42 lekcje Groka czekają na W1 (`eksport/w1_paczka.py` → odpowiedź `narzedzia/audyt_do_kanonu.py`). Angielski: z 13 lekcji mastera tylko 6 w osobnym md; moduły do dodania w `angielski/plany/audyty/W1_ANGIELSKI_ocena_2026-10-09.md`.
- Chemia F05: rysunek atomu przez wspólny `atomBohr` (powłoki K, L, M + lupa jądra), `atomSVG` usunięty; atlas 89/18 bez zmian.

## Gałęzie
- **`claude/che-lekcje` = gałąź zbiorcza.** 2026-10-08 scalone do niej: `claude/wizualizacje-projekty` (folder `wizualizacje-projekty/`), `claude/bio-lekcje` (`biologia/`), wcześniej `claude/chemia-podzial` i `claude/project-thread-71s81b` (zawarte w całości).
- Pozostałe gałęzie są już w `claude/che-lekcje` — nowe prace zaczynać od niej. Wyjątek: `claude/che-lab-archiwum-v0_57` (osobna historia, archiwum źródeł v0_57; nie scalać).
- `main` (@ae82cb8) — aktualizuje użytkownik przez PR `claude/che-lekcje` → `main` na github.com (push na `main` = 403).
- Płytki klon: hook fałszywie zgłasza „unpushed commits”, bo klon pobiera tylko `main`. Raz po sklonowaniu: `git config --add remote.origin.fetch '+refs/heads/claude/che-lekcje:refs/remotes/origin/claude/che-lekcje' && git fetch origin && git branch -u origin/claude/che-lekcje`. Repo przeniesione: `https://github.com/toxiconus/Repo_Edukacyjny_E8.git`.

## Obszary
| Obszar | Przekazanie | Stan w skrócie |
|---|---|---|
| Chemia — silnik, lekcje F/N, atlas | `chemia/che-modular/PRZEKAZANIE.md` (+ `PROGRESS.md`) | 12 lekcji (F01–F06, N01–N05, FIZ01), test 12/12. Dane CHE.DATA w `engine/src/dane/` (krok 1a–1b), profil per lekcja (F04 1,13 MB; reszta do zrobienia), warstwa `engine/src/dodatki/` (atlas-gfx: `atomBohr`, `orbitalCloud`; atlas rysuje chmurę komponentem), spis dublowania §6. |
| Wizualizacje dla lekcji bez grafik | `wizualizacje-projekty/PRZEKAZANIE.md` | `PROJEKT.md` (CHE F06–F21, BIO, FIZ) + `wzorcownia.html` (9 prototypów). Czeka na akceptację użytkownika. |
| Biologia | `biologia/bio/PRZEKAZANIE.md` | L010 gotowa (bio-viz.js, build `md2html_bio.py`, test `sprawdz_bio.js`); następna L011. |
| Olimpiada 8 / klasa 8 (projekt przełączany: chemia, biologia, polski, matematyka + OLI) | `olimpiada/PRZEKAZANIE.md` | **Priorytety i terminy konkursów LKO: `olimpiada/PRIORYTETY.md`.** Etapy szkolne chemii i biologii pokryte lekcjami (2026-10-08); następne: audyt REV01/REV02/N01/R03 na arkuszach (w toku), szkielety do uzupełnienia danymi w `olimpiada/do_uzupelnienia/` i `polski/do_uzupelnienia/`. |

## Decyzje użytkownika (wspólne)
- Zero utraty danych starego silnika — dzielić i ulepszać, nie wyrzucać; nowe rzeczy jako komponenty wielokrotnego użytku + wpis w katalogu.
- Lekcje F tylko na polecenie, po jednej (ostatnio F06, 2026-10-08 17:36).
- Dane niepewne oznaczać „do weryfikacji”.
- (2026-10-09) Każda wizualizacja/obraz ma opis `@opis` w md → ukryty komentarz w HTML; build egzekwuje (`narzedzia/opis_wizualizacji.py`). Eksport do Perplexity: `python3 eksport/zbierz_lekcje.py`.

## Spisy (2026-10-09 15:00) — jeden punkt wejścia
- `SPIS_WSZYSTKICH.md` (`python3 narzedzia/spis_wszystkich.py`): podsumowanie per przedmiot (tematy w planie, pliki lekcji, KB, weryfikacja W1+ / tylko audyt w pliku / brak), tabele lekcji z kolumnami rozmiar i weryfikacja (stan/status lekcji, a gdy brak — rejestr `WERYFIKACJA.md`), osobno **„Tematy planowane — to nie są lekcje”**: CHE kanon + mapa OLI, BIO kanon + mapa OLI, POL mapa OLI z ręcznym pokryciem (brak planu kursu; luki: lektury VII–VIII, słowotwórstwo, frazeologia, semantyka, gatunki, interpretacja wiersza, esej), ANG master L001–L012 + D2 + moduły z W1, MAT i OLI.
- Polski szczegółowo: `polski/SPIS_LEKCJI_POLSKI.md` + paczka `python3 narzedzia/polski_paczka.py` (zakres, stan, KB, luki).

## Sesja 2026-10-09 (12:28–12:40) — wyniki paczki braków wgrane — STAN AKTUALNY
- **Wgrane (commity f20b55d, 8ed4b0f):** 5 paczek BRAKI (L004, L005–L007, L008–L010, GENETYKA; L004 przyszła 3× identycznie) + 2 paczki Grok. Pliki bazowe paczek nie zmieniły się w repo od 504ac8d, więc kopia nowszej wersji = wynik scalenia trójstronnego. Pliki identyczne z repo pominięte (polski G/S, angielski, olimpiada, audyty Perplexity, F18–F21, O08+O11+O12, CHE_SPIS — paczki ich nie zmieniły, więc A3/B część/C/D/E z `ZADANIA.md` dalej otwarte).
- **BIO:** L004–L010, L013, L016A, L018–L021 pogłębione (GPT-6, ostatnia paczka = nadzbiór poprzednich). L013: replikacja przed mitozą i przed mejozą I, nie między I i II. L004: zachowany stary blok „AUDYT W1”.
- **CHE nowe (Grok W23/W24):** N07–N08, R01/R02/R06, J07–J12, O09/O10/O14/O21/O24/O25, E01–E06, K01–K11 (K01 W24 ~22 KB, reszta krótsze W23), A01. Wartości Ka/Ksp/E°/Vₘ u Groka oznaczone jako orientacyjne — **bez niezależnej recenzji (W1 do zrobienia)**.
- **J00–J06 — kolizja:** Grok napisał od nowa i nie zachował materiału W1–W22 (wbrew swojemu RAPORT). Scalenie: lekcja Groka jako treść główna + sekcja „MATERIAŁ ŹRÓDŁOWY I HISTORIA AUDYTÓW (W1–W22)” bez skracania + notka „SCALENIE — Claude”. Do zrobienia: sprawdzić, czy uwagi W22 są w treści głównej, potem odchudzić.
- **Spis CHE:** 113 kodów, ○○○ (brak materiału) 18 → 11: zostały A02–A06, P01–P06; RT00–RT10 (A4) też nie ruszone.
- **Testy:** odwołanie w CLAUDE.md poprawione (testy: `che.py test`, `sprawdz_bio.js`); chemia 15/15 OK. BIO: `md2html_bio.py` + `sprawdz_bio.js` OK.
- **13:00–14:19:** J00–J06 przegląd — brakujące uwagi W22 dopisane (J00, J01, J03). Paczka W1 dla 42 lekcji Groka: `python3 eksport/w1_paczka.py` → `eksport/out/W1_CHEMIA_1..3.md` (wysłana użytkownikowi jako zip; odpowiedź wgrać `narzedzia/audyt_do_kanonu.py`). Odchudzanie silnika per lekcja — stan w `chemia/che-modular/PRZEKAZANIE.md` §5 pkt 2 (wstrzymane, zostało 7 lekcji).
- **Następne kroki:** (a) W1 nowych lekcji chemii Groka; (b) przegląd J00–J06 po scaleniu; (c) A02–A06, P01–P06, RT00–RT10; (d) angielski moduły, polski W2, olimpiada OLI.* (z `ZADANIA.md` — LLM ich nie zrobił); (e) ~~dług `@opis`~~ — wyzerowany 12:55 (BIO L010, REV01, CHE N05, FIZ01; `opis_dlug.json` pusty). Zrobione też: odwołania testów w CLAUDE.md, `stan:` „W1 nieprzeprowadzony” w 42 lekcjach Groka.

## Sesja 2026-10-09 (08:25–09:15) — paczka W23, grafiki L001, audyty BIO, kolizje CHE
- **Paczka W23 (GPT-6) scalona trójstronnie** pod nazwy `PRZ.NN.KOD` (119 plików, 13 nowych audytów); raport i odrzucenia: `paczki/W23_2026-10-09/AUDYT_SCALENIA_Claude.md`. Zasada: paczek z zewnątrz nigdy nie kopiować na repo — scalać (`git merge-file` z bazą z historii), bo budowane są na starszym stanie.
- **Pisownia „nie” (RJP od 1.01.2026):** z przymiotnikami, imiesłowami przymiotnikowymi i przysłówkami odprzymiotnikowymi zawsze łącznie, także przy przeciwstawieniu; CKE 2026–2030 uznaje też zapis dawny. Klucze w G06/G07 według tego.
- **BIO:** grafiki `komorka-nakladki` i `mikroskop-model` (bio-viz, L001); zalecenia audytów W15/W16/W18 wprowadzone do treści L014–L044 (L018 najszerzej).
- **CHE:** znaczniki „✔ wprowadzone” w kanonach → jedna notka na sekcję; decyzje noty kolizji: kolumna `status` w spisie (`spis_tresci.py` naprawiony), treść ponad E8 → `[[extra:ZAAWANSOWANY]]` w lekcji, powtórki tematyczne = RT00–RT10.
- **Paczka braków dla LLM:** `PACZKA_BRAKI_2026-10-09.zip` (wysłana użytkownikowi; instrukcja `ZADANIA.md` w środku). Wyniki wgrywać scalaniem jak W23.
- **Spis wszystkich przedmiotów:** `SPIS_WSZYSTKICH.md` (kod, tytuł, notka o treści, plik) — generator `python3 narzedzia/spis_wszystkich.py`; uruchamiać po zmianach lekcji. Spis chemii z kolumną status: `cd chemia && python3 plany/narzedzia/spis_tresci.py`.
- **Następne kroki:** (a) wgrać wyniki paczki braków; (b) modele silnika w kanonie chemii; (c) dług `@opis` (42); (d) korekta scalająca kursu polskiego (decyzja użytkownika).

## Sesja 2026-10-09 (rano, 07:20–09:00) — szablon wspólny, porządek, nazwy — STAN AKTUALNY
- **Wspólny szablon HTML dla wszystkich przedmiotów:** `szablon/` (baza z CHE + `ulepszenia.css` + `motywy/che|bio|pol|ang|oli.css` + `lekcja.js`), opis `szablon/README.md`, podgląd `szablon/podglad/`. Pasek z postępem czytania, spis z aktywną sekcją (na telefonie zwinięty), tryb ciemny, druk; komponenty: mity, drzewo, cytat, dialog, słówka, klinika; przedmiotowe: `div.rownanie` (che), podkreślenia części zdania `z-pod/z-orz/z-prz/z-dop/z-oko` (pol), `wzor`/`en`/`ipa` (ang), `poz-2..4`/`zad-konk` (oli), grafiki `@viz` z bio-viz (bio).
- **Build:** jedna lekcja `python3 narzedzia/lekcja_html.py -p <przedmiot> plik.md`; wszystkie `python3 narzedzia/zbuduj_wszystkie.py` → `polski/html/` (47), `biologia/html/` (36), `chemia/html/` (45 kanon), `angielski/html/` (6), `olimpiada/html/` (10); każdy z `index.html`. BIO `dist/` też przez szablon. Test 144 lekcji w 390 px: 0 problemów. **Gotowe lekcje chemii z modelami (15) nadal buduje `chemia/che-modular/tools/md2html.py`** (silnik che-viz).
- **Nazwy plików:** `PRZ.NN.KOD.slug.md` (zasada w `CLAUDE.md` → „Nazwy plików lekcji”). Narzędzia zaktualizowane (zbuduj_wszystkie, zbierz_lekcje, szkielety_polski).
- **Dawne ręczne HTML → md** (`narzedzia/html_do_md.py`): polski L001–L006 → `polski/lekcje_md/`, angielski L002–L006, L012 → `angielski/lekcje_md/`, biologia L001, L003, L015 (pełne lekcje; dawne zarysy dołączone na końcu jako „do scalenia”, oryginały w `biologia/md/archiwum/`). Stare HTML: `<przedmiot>/archiwum/lekcje_html_stare/`. Odpowiedzi z dawnych skryptów (pola, listy, testy JS) odzyskane.
- **GFX:** biologia — 26 grafik bio-viz w lekcjach (dodane w L001, L005, L011, L015, L017–L020, L041); „komorka-nakladki” i „mikroskop-model” w bio-viz (L001, 2026-10-09). Chemia: kanon (45) bez grafik — dodać modele przy budowie lekcji gotowych. Polski/angielski/olimpiada: bez grafik.
- **Polski:** paczka v3 i v4 wgrane (G01–G17, S01–S06 rozbudowane; L007–L011, blok D; audyty L001–L011, G, S, D). Audyt Claude paczki v4: `polski/plany/audyty/AUDYT_Claude_paczka_v4_2026-10-09.md`. Przywrócona informacja o okresie przejściowym CKE 2026–2030 (pisownia „nie”) w L004 i G03 (źródła prasowe, [do weryfikacji w komunikacie CKE]); L006 — narracja wspomnieniowa. Układ: `lekcje_md/`, `podstawy/`, `do_uzupelnienia/`, `blok_D/`, `archiwum/`.
- **Chemia:** surowe audyty W1 Perplexity X/E/K/A/P/LAB/REV + audyt końcowy w `chemia/plany/audyty/`, nota kolizji numeracji `W1_perplexity_NOTA_kolizje_2026-10-09.md` — **nie scalone; decyzje użytkownika:** (1) rejestr statusów, (2) treść ponad E8 → OLIMPIADA czy rozszerzenie, (3) nowa numeracja REV.
- **Paczka zadań dla LLM:** `PACZKA_do_poprawy_2026-10-09_v2.zip` (wysłana użytkownikowi; 137 md + `ZADANIA.md`, grupy A–K). Odpowiedzi wgrywać tak jak paczki polskiego: porównać z poprzednią wersją, wgrać tylko zmienione pliki, ścieżki dopasować do nowych nazw.
- **Następne kroki:** (a) wgrać wyniki paczki zadań; (b) decyzje do noty kolizji chemii; (d) modele silnika w kanonie chemii; (e) oczyścić notatki robocze w starszych md biologii (np. „WARSTWA WIZUALNA — specyfikacja”), które w HTML widać jak treść; (f) W1 dla polskiego G/S/L007–L011/D i biologii (nigdy nie audytowana).

## Sesja 2026-10-09 (noc) — eksport, weryfikacja W1, polski
- **Eksport do LLM:** `python3 eksport/zbierz_lekcje.py` → `eksport/out/PERPLEXITY_<PRZEDMIOT>.md` (prompt + wszystkie lekcje, znacznik [W1] przy zweryfikowanych). Rejestr weryfikacji: `WERYFIKACJA.md` (W1 = treść zapisu, W2 = zakres — jeszcze nie robiony; na końcu „Wnioski przekrojowe”).
- **Zasada @opis** (każda wizualizacja ma opis w md → komentarz w HTML) egzekwowana w buildach CHE i BIO (`narzedzia/opis_wizualizacji.py`, dług `narzedzia/opis_dlug.json`, zostało 42 — N05, FIZ01, R03?, BIO).
- **Chemia W1:** F01–F06, N01 powietrze, N01–N04, R03, REV01 — wprowadzone do lekcji gotowych (+@opis); F07–F21, R04–R09, O, REV02, LAB, X04/J03/R07 — sekcje „AUDYT W1” w kanonie (`chemia/lekcje_md/`, `olimpiada/do_uzupelnienia/`); J01–J06 i alkohole/kwasy/estry — materiał wstępny od Perplexity (czeka na W1). Narzędzia: `narzedzia/audyt_do_kanonu.py`, `narzedzia/latex2uni.py`.
- **Polski W1:** poprawione potwierdzone błędy L002–L005; ocena `polski/plany/audyty/W1_POLSKI_ocena_2026-10-09.md` (odrzucone nieaktualne zasady „nie” — reforma 2026). **Decyzja użytkownika otwarta:** korekta scalająca kursu polskiego (moduły wspólne + odsyłacze).
- **Angielski W1:** poprawki D1/D2/L008/L010; ocena `angielski/plany/audyty/W1_ANGIELSKI_ocena_2026-10-09.md`.
- **Polski — priorytet:** szkielety lekcji podstawowych `polski/podstawy/` (G01–G17 części mowy i składnia, S01–S06 środki stylistyczne), generator `narzedzia/szkielety_polski.py`, paczka dla LLM `eksport/out/DO_WYPELNIENIA_PL_podstawy.md` (zawiera tylko puste). G01–G03 wypełnione przez Grok i przejrzane (poprawki opisane na końcu plików). G04–G17 i S01–S06: od Grok przyszły tylko zwarte zarysy (bez ćwiczeń i kluczy) — wstawione jako sekcja „Zarys” (stan CZĘŚCIOWY), paczka nadal je zawiera do pełnego rozwinięcia. **Następny krok:** wypełnić G04–G17 i S01–S06 w innym LLM (po 2–4 lekcje), przejrzeć jak G01–G03, potem W1; potem ewentualnie build HTML dla polskiego (nowy skrypt musi wołać `OPIS.egzekwuj()`).
- ~~Znany błąd: sporadyczny FAIL `N01_powietrze_i_gazy` (canvas `arc`)~~ — naprawione osłoną w `engine/src/lekcja/rozszerzenia.js` (§12); test 15/15 OK 2026-10-09 12:45.

### Plan na następną sesję (ustalony z użytkownikiem 2026-10-09 04:20)
**Decyzja użytkownika: nowe lekcje pisać tylko w MD — HTML na razie nie.**
1. **Polski (priorytet):** Claude sam rozwija `polski/podstawy/` G04–G11 (części mowy), G12–G17 (składnia), S01–S06 (środki stylistyczne) do pełnych sekcji 0–12 jak w G01–G03: konkretne zadania z treścią, kluczem i punktacją CKE, przykłady z lektur obowiązkowych (bez Froda i postaci spoza lektur), pisownia wg reformy 2026, przecinek przed każdym zdaniem podrzędnym, `@opis` pod każdą wizualizacją. Zarys Groka jest w każdym pliku (sekcja „Zarys od Grok”) i surowo w `polski/plany/wypelnienia/`. Po napisaniu: `stan: WYPEŁNIONY — Claude, data; czeka na W1`, wiersz w `WERYFIKACJA.md`.
2. **Po polskim — md brakujących lekcji innych przedmiotów** (tylko md): angielski — moduły z oceny audytu (`angielski/plany/audyty/W1_ANGIELSKI_ocena_2026-10-09.md`: słuchanie, czytanie, funkcje językowe, przetwarzanie, wpis na blogu, used to/would, been/gone itd.); chemia — materiały wstępne J01–J06 i alkohole/kwasy/estry do weryfikacji.
3. ~~Chemia: FAIL `N01_powietrze_i_gazy`~~ — naprawione (osłona `arc`).
4. Dług `@opis` (42): N05, FIZ01, R03 itd., biologia L010/REV01.
5. Otwarte decyzje użytkownika: korekta scalająca kursu polskiego (moduły wspólne + odsyłacze).

### Stan na 2026-10-09 07:20 (po pracy równoległej sesji)
- **Polski:** G01–G11 wypełnione w pełni (G04–G11 napisane przez Claude w osobnej sesji, commity f504cdf, c8c3dd4) — czekają na W1. **Do zrobienia:** G12–G17 (składnia) i S01–S06 (środki stylistyczne) — mają tylko zarys Groka (stan CZĘŚCIOWY). Tylko MD, bez HTML.
- **Chemia:** sporadyczny FAIL `N01_powietrze_i_gazy` naprawiony w commicie 7353649 (osłona canvas `arc`) — punkt 3 planu wyżej jest nieaktualny; potwierdzić testem `python3 tools/che.py test`.
- Pozostałe kroki planu bez zmian: md braków innych przedmiotów (angielski — moduły egzaminacyjne, chemia — weryfikacja J01–J06), dług `@opis`, decyzja o korekcie scalającej polskiego.
- `WERYFIKACJA.md` nie ma jeszcze wierszy dla G04–G11 — dopisać przy następnym kroku.

