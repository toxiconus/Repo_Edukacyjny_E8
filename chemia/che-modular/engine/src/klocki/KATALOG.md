# Katalog klocków (generowany: `python3 narzedzia/katalog_klockow.py`, wołany z `odswiez_wszystko.py`)

Przed napisaniem nowego klocka sprawdź tu rodzinę i użycia — nie twórz dubla, rozbuduj istniejący. Nazwa → `@klocek nazwa {opcje} | podpis` + obowiązkowy `@opis`.

## Rodziny o podobnej funkcji (kandydaci do uwspólnienia)

| Rodzina | Klocki | Uwaga |
|---|---|---|
| Skala pH i wskaźniki | `ph-indicators-v03` | scalone 2026-11-04: ph-skala usunięta, substancje z życia są zakładką „Z życia” w panelu |
| Miareczkowanie | `titration-merged` | jedna wersja (moja miareczkowanie usunięta) |
| Kwaśne deszcze | `acid-rain-v01` | scalone 2026-11-04: kwasne-deszcze usunięty, marmur dodany do acid-rain-v01 |
| Bufor | `bufor` | oryginał kw-bufor-v01 (GFX, pH-metry) jeszcze nieprzeniesiony |
| Przewodnictwo / elektroliza | `przewodnictwo` | scalone 2026-11-04: tester-przewodnictwa usunięty, N04 i FIZ01 używają przewodnictwo (N05 nadal @model gfx-scene-conductivity) |
| Probówki / zlewki z reakcją | `probowki`, `probowki-odczyn`, `probowki-wybor`, `zlewka-rx`, `zlewki-rx` | pięć klocków „naczynie + reakcja”: probówki (odczyn/wybór) i zlewki z silniczkiem rx-lite; litowce+woda = zestaw zlewki-rx |
| Wzory cząsteczek 2D | `wzor-2d` | jeden klocek (SMILES, grupy, kwaśny H, kulki, kąty); dawny molekula-2d scalony i usunięty |
| Reszty kwasowe / właściwości kwasów | `kwasy-reszty`, `kwasy-rozcienczanie` | odpowiedniki kw-reszty-v01, kw-wlasciwosci-v01 z dużego silnika (nieprzeniesione) |

## Wszystkie klocki (162)

| Klocek | Plik | Opis | Domyślne | Użycia (lekcja×liczba) |
|---|---|---|---|---|
| `acid-rain-v01` | acid_rain.js | Kwaśne deszcze — obieg SO₂/NOₓ → opad → skutki · v0.01 | (port; opcje z widoku) | N04×1 |
| `ang-apostrof` | ang_slowa.js | Apostrof po jednym albo po kilku właścicielach. | {} | — |
| `ang-bierna` | ang_gramatyka.js | Zamiana zdania czynnego na bierne: czas, liczba i wykonawca. | {} | — |
| `ang-czestosc` | ang_slowa.js | Jak często i w którym miejscu zdania. | {} | — |
| `ang-email` | ang_egzamin.js | E-mail albo wpis na blogu składany z trzech podpunktów: każdy trzeba wspomnieć i rozwinąć; licznik wyrazów 50–120, także dla własnego tekstu. | {f: 'mail'} | — |
| `ang-lodowka` | ang_zdania.js | Ile jest w lodówce: there is, there are i słowa ilości. | {} | — |
| `ang-mnoga` | ang_slowa.js | Tworzenie liczby mnogiej rzeczownika. | {} | — |
| `ang-osoby` | ang_porownania.js | Pięć zaimków jednej osoby w krótkiej historii. | {} | — |
| `ang-porownanie` | ang_porownania.js | Porównywanie dwóch rzeczy: ten sam fakt trzema sposobami. | {} | — |
| `ang-przedimek` | ang_male_slowa.js | Wybór przedimka przez trzy pytania. | {} | — |
| `ang-przyimki` | ang_male_slowa.js | Przyimki miejsca na rysunku piłki i pudełka albo przyimki czasu w trzech ramkach. | {m: 'miejsce'} | — |
| `ang-punkty` | ang_egzamin.js | Punkty za treść wypowiedzi pisemnej według tabeli CKE: każdy podpunkt pominięty, wspomniany albo rozwinięty; skutki dla pozostałych kryteriów i zasada 40 wyrazów. | {} | — |
| `ang-sklejanie` | ang_zdania.js | Łączenie dwóch zdań w jedno zdanie względne. | {} | — |
| `ang-stopnie` | ang_porownania.js | Budowanie stopnia wyższego i najwyższego. | {} | — |
| `ang-strzalki` | ang_porownania.js | Polskie „się” i „siebie” na trzy sposoby. | {} | — |
| `ang-transformacje` | ang_egzamin.js | Transformacje zdań: znaczenie, wzór dla wyrazu-klucza, złożenie odpowiedzi z klocków i policzenie wyrazów. | {} | — |
| `ang-warunki` | ang_gramatyka.js | Zdanie warunkowe z dwóch części: typ, przykład, kolejność i przecinek. | {} | — |
| `ang-wersje` | ang_egzamin.js | Ten sam temat w trzech wersjach: słaba, średnia i pełna; kolory podpunktów, podkreślone dopiski, liczba wyrazów i punkty za treść według CKE. | {f: 'mail'} | — |
| `ang-wybor` | ang_gramatyka.js | Luka w zdaniu, trzy odpowiedzi i wyjaśnienie. | {t: 'warunki'} | — |
| `bilans-rownania` | bilans_rownania.js | Dobieranie współczynników w równaniu reakcji z tabelą bilansu atomów. | {rownanie: 'H2 + O2 -> H2O', przyklady: 'H2 + O2 -> H2O; Mg + O2 -> Mg | C1c×1, C3×1, F17×1, LKO×2 |
| `bilans-spalania` | bilans_spalania.js | Bilans spalania całkowitego alkanu: współczynniki z n i liczba atomów C, H, O po obu stronach równania. | {n: 3, szer: 560, wys: 330} | LKO×1 |
| `bryla-ostroslup` | mat_bryly.js | Ostrosłup prawidłowy czworokątny: ukryty trójkąt prostokątny z wysokością bryły i wysokością ściany, pole powierzchni i objętość jako jedna trzecia graniastosłupa. | {o: 'a'} | — |
| `bryla-siatka` | mat_bryly.js | Siatka graniastosłupa prostego: ściany boczne tworzą jeden prostokąt o wymiarach obwód podstawy × wysokość. | {p: 'trojkat'} | — |
| `bufor` | kwasy_modele.js | Bufor octanowy (CH₃COOH + CH₃COONa) kontra czysta woda: dodawanie kropli HCl lub NaOH, dwa pehametry z barwą wskaźnika uniwersalnego, wykres pH oraz pozostała pojemność b | {} | N04×1 |
| `cykl-miedzi` | szereg_metali.js | Obieg miedzi: Cu → CuO → CuCl₂ → Cu(OH)₂ → CuO → Cu; barwy substancji, kolejne kroki na przycisk. | {} | LKO×1 |
| `czasteczki-3d` | chemia_wstep.js | Obrotowy model kulkowy cząsteczki (przeciągnij, aby obrócić): O₂, O₃, H₂O, CO₂, SO₂, SO₃, NH₃, CH₄ z kątami między wiązaniami. | {mol: 'O₂,O₃,H₂O,CO₂'} | F02×1, N02×1 |
| `czyt-dane` | pol_dane.js | Wykres z przełączaną osią i sposobem liczenia: kiedy dane mylą. | {} | — |
| `czyt-dowod` | pol_czytanie.js | Tekst i pytania: dotknij zdania, które jest dowodem. | {} | — |
| `czyt-luki` | pol_czytanie.js | Streszczenie z lukami: wybór słowa i wyjaśnienie. | {} | — |
| `czyt-skrot` | pol_czytanie.js | Wykreślanie szczegółów z tekstu przed napisaniem streszczenia. | {} | — |
| `destylacja` | chemia_wstep.js | Zestaw do destylacji: kolba z cieczą ogrzewana palnikiem, chłodnica Liebiga (para się skrapla) i odbieralnik; destylat zbiera się w odbieralniku. | {} | F03×1 |
| `detektor-tlenku` | okresowy_tlenki.js | Detektor tlenku: dla wybranego tlenku z bazy 38 tlenków odpowiada na trzy pytania — charakter, reakcja z wodą, reakcja z kwasem i z zasadą — i pokazuje zlewkę ze wskaźnik | {tlenek: 'SO2'} | N02×1 |
| `diagram-bohra` | diagram_bohra.js | Model Bohra atomu i jonu: jądro z liczbą protonów i powłoki K–N z elektronami; suwak Z i ładunek jonu. | {z: 11, ladunek: 0, max: 36} | C1c×1, F04×1, F06×1, REV03×2 |
| `doswiadczenie` | doswiadczenie.js | Opis doświadczenia: cel, sprzęt, BHP, scena z probówkami, równanie, miejsce na obserwacje. | {} | C1c×1, C4×2, X04×1 |
| `dysocjacja-vs-jonizacja` | jony_w_wodzie.js | Porównanie: kryształ NaCl dysocjuje (jony Na⁺ i Cl⁻ już istnieją), a cząsteczka HCl ulega jonizacji (jony H₃O⁺ i Cl⁻ powstają w reakcji z wodą). | {} | J03×1, N04×1 |
| `dzial-klik` | mat_praktyka.js | Kolejność działań: kliknij znak działania, które wykonasz jako następne. | {} | — |
| `elektroliza-wody` | elektroliza_wody.js | Elektroliza wody: na katodzie wodór, na anodzie tlen, objętości 2 : 1, masy 1 : 8. | {} | REV03×1 |
| `elektroskop` | fizyka_elektrostatyka.js | Elektroskop z listkami: naładowanie przez dotyk i przez indukcję w pięciu krokach; kąt listków zależy od wielkości ładunku, nie od jego znaku. | {tryb: 'indukcja'} | FIZ01×3 |
| `elektryzowanie` | fizyka_elektrostatyka.js | Pocieranie dwóch materiałów z szeregu tryboelektrycznego: elektrony przechodzą z materiału wyższego w szeregu do niższego; naładowany pręt przyciąga obojętne wahadełko, a | {a: 'szkło', b: 'jedwab'} | FIZ01×3 |
| `estryfikacja` | estryfikacja.js | Animacja estryfikacji: z grupy –OH kwasu i atomu H alkoholu powstaje woda, a reszty łączą się w ester. | {ester: 'octan-etylu', szer: 560, wys: 270} | LKO×1 |
| `fig-graniastoslup` | mat_figury.js | Graniastosłup, który leży na ścianie bocznej; suwak stawia go na trapezowej podstawie, kroki prowadzą od pola podstawy do szukanej krawędzi. | {} | — |
| `fig-reszta` | mat_figury.js | Pole zacieniowanej części kwadratu przeciętego odcinkiem i przekątną: całość minus dwa białe trójkąty, sprawdzenie dwoma trapezami. | {s: 5, d: 1} | — |
| `gra-klasyfikacja` | gra_klasyfikacja.js | Gra: pojawia się wzór substancji, a uczeń wybiera, czy to kwas, zasada, sól czy tlenek; po odpowiedzi widać uzasadnienie. | {rund: 10} | C1c×1, N04×1 |
| `haworth` | haworth.js | Wzór Hawortha cukrów: formy α i β glukozy oraz fruktoza w pierścieniu. | {cukier: 'alfa-glukoza'} | LKO×1 |
| `izotopy` | izotopy.js | Konstruktor atomu: protony, neutrony i elektrony zmieniane przyciskami; wskazuje zmianę pierwiastka, izotopu lub ładunku oraz liczy masę atomową jako średnią ważoną. | {z: 17} | C1c×1, F05×1 |
| `kalkulator-mola` | kalkulator_mola.js | Kalkulator mola: z masy, liczby moli, masy molowej lub objętości gazu oblicza pozostałe wielkości. | {subst: 0} | C2m×1, LKO×1 |
| `karta-bhp` | karta_bhp.js | Karta BHP: zasady pracy w pracowni i pierwsza pomoc. | {otwarte: 0} | C1c×1, C2w×1, C4×1, F01×1, F02×1, F03×1, F06×1, J03×1, LKO×8, N01×1, N04×1, X04×1 |
| `kat-rownolegle` | mat_plaszczyzna.js | Dwie proste równoległe przecięte trzecią: pary kątów i ich miary. | {p: 'od'} | — |
| `kat-trojkat` | mat_plaszczyzna.js | Trzy rogi trójkąta oderwane i złożone przy jednej prostej: suma kątów 180°. | {} | — |
| `kat-wielokat` | mat_plaszczyzna.js | Wielokąt foremny podzielony przekątnymi z jednego wierzchołka na trójkąty: suma kątów. | {n: '5'} | — |
| `kolo-figury` | mat_kolo.js | Pola figur zbudowanych z kół: pierścień, okno z półkolem, kwadrat bez koła, cztery ćwiartki. | {f: 'pierscien', r: '3'} | — |
| `kolo-kawalki` | mat_kolo.js | Koło pocięte na jednakowe wycinki układa się prawie w prostokąt o bokach πr i r. | {n: '16'} | — |
| `kolo-toczenie` | mat_kolo.js | Koło toczy się po prostej i odwija swój obwód: 3 średnice i jeszcze kawałek. | {} | — |
| `konfiguracje` | konfiguracje.js | Konfiguracja elektronowa pierwiastków Z ≤ 36: kolejność podpowłok, pudełka orbitali, powłoki K–N. | {z: 19, max: 36} | C1c×1 |
| `konstruktor-tlenku` | okresowy_tlenki.js | Konstruktor wzoru tlenku metodą W–K–S–K: wartościowość pierwiastka i tlenu, krzyżowanie, skracanie, kontrola sumy stopni utlenienia; można też sprawdzić własny wzór. | {el: 'Al'} | N02×1 |
| `krzywe-rozpuszczalnosci` | krzywe_rozpuszczalnosci.js | Krzywe rozpuszczalności z ruchomym punktem i zlewką; tryby: odczyt, chłodzenie (masa osadu), oczyszczanie KNO₃ z NaCl, stężenie roztworu nasyconego. | {tryb: 'odczyt', subst: 'KNO3,NaCl,NH4Cl', T: 60, m: null, strefy: 1} | LKO×4, REV03×1 |
| `krzyzowka-mendla` | krzyzowka_mendla.js | Szachownica Punnetta: gamety rodziców, genotypy potomstwa i stosunek fenotypów. | {krzyzowki: 'AA×aa,Aa×Aa,Aa×aa,AA×Aa', start: 1, cechy: 'gładkie:pomar | — |
| `kule-ladunek` | fizyka_elektrostatyka.js | Dwie przewodzące kule z ładunkami: po zetknięciu ładunek dzieli się proporcjonalnie do promieni (po równo dla jednakowych kul); uziemienie odprowadza ładunek; liczba elek | {q1: 8, q2: -2, r1: 1, r2: 1} | FIZ01×3 |
| `kwasy-reszty` | kwasy_modele.js | Tabela interaktywna: wybierasz wzór kwasu i widzisz jego nazwę, typ, resztę kwasową z ładunkiem, równanie dysocjacji, moc, sól sodową i zastosowanie. | {} | N04×1, N05×1 |
| `kwasy-rozcienczanie` | kwasy_modele.js | Rozcieńczanie stężonego kwasu: kwas wlewany do wody nagrzewa roztwór bezpiecznie, a woda wlewana do kwasu powoduje lokalne wrzenie i pryskanie. | {} | N04×1 |
| `lancuch-poziomow` | chemia_wstep.js | Cztery poziomy opisu tego samego obiektu: atom, cząsteczka, próbka substancji, reakcja — przełączane przyciskami lub automatycznie. | {} | F01×1 |
| `lancuch-przemian` | lancuch_przemian.js | Schemat przemian: wzory substancji z podpisaną klasą (metal, tlenek, wodorotlenek, kwas, sól) połączone strzałkami z literami reakcji; układ liniowy albo obieg. | {wezly: 'Ca,CaO,Ca(OH)2,CaCO3', etyk: 'A,B,C', zamkniety: 0} | N02×3, N05×1 |
| `lek-motyw` | pol_lektury.js | Wybierasz motyw z tematu wypracowania i widzisz pasujące lektury z klas VII–VIII: bohatera, sytuację i wniosek odsłaniany po namyśle. | {m: 'przemiana'} | — |
| `lek-os` | pol_lektury.js | Przebieg lektury krok po kroku: linia władzy albo ryzyka, znikające osoby i pytanie z odsłanianym komentarzem. | {l: 'balladyna'} | — |
| `lek-scena` | pol_korekta.js | Jedna scena z lektury i trzy tematy: ten sam fakt, inne wyjaśnienie. | {} | — |
| `linie-pola` | fizyka_elektrostatyka.js | Linie pola dwóch ładunków: wychodzą z ładunku dodatniego i wchodzą do ujemnego; gęstość linii pokazuje siłę pola. Znaki ładunków można zmieniać. | {q1: 1, q2: -1} | FIZ01×1 |
| `losuj-kostki` | mat_liczby.js | Tabela 36 wyników rzutu dwiema kostkami: zaznaczone wyniki sprzyjające, prawdopodobieństwo i symulacja wielu rzutów. | {e: 'suma7'} | — |
| `losuj-potomstwo` | bio_potomstwo.js | Losowanie potomstwa krzyżówki jednogenowej i porównanie z przewidywaniem szachownicy. | {k: 'AaAa'} | — |
| `mapa-jonow` | tabela_rozpuszczalnosci.js | Mapa jonów: wybierasz kation lub anion i widzisz jego ładunek, pochodzenie (z jakiego kwasu lub wodorotlenku), sposób wykrywania oraz jony, z którymi tworzy osad (z tabel | {} | N05×1 |
| `mapa-mysli` | chemia_wstep.js | Mapa myśli: centralne hasło i gałęzie; kliknięcie gałęzi odsłania jej pojęcia (do samodzielnego uzupełniania w pamięci przed odsłonięciem). | {centrum: 'CHEMIA', galezie: 'skład:pierwiastki,wzory;budowa:atomy,wią | F01×1 |
| `miareczkowanie-biureta` | miareczkowanie_biureta.js | Miareczkowanie 25 cm³ HCl o stężeniu 0,1 mol/dm³ roztworem NaOH z biurety: spadają krople, kolba zmienia barwę wskaźnika, pH-metr pokazuje pH i objętość titrantu; w punkc | {wskaznik: 'phph'} | N04×1 |
| `mol-gazu` | mol_gazy.js | Trzy gazy w jednakowych sześcianach: ta sama liczba cząsteczek i ta sama objętość, ale różna masa; suwak zmienia liczbę moli, przełącznik temperaturę. | {n: 1} | LKO×1 |
| `nadmiar-substratu` | nadmiar_substratu.js | Dwa substraty o podanych masach: który jest ograniczający, ile powstaje produktu i ile nadmiaru zostaje. | {reakcja: 'mg-hcl', mA: 0, mB: 0} | R07×1 |
| `naw-dopelnij` | mat_nawiasy.js | Dopełnianie do kwadratu: x² i pasek px podzielony na dwie połowy, brakujący róg (p/2)²; w drugim przykładzie rozwiązuje równanie x² + 10x = 39. | {p: 6} | — |
| `naw-kwadrat` | mat_nawiasy.js | Kwadrat o boku a + b podzielony na a², dwa prostokąty ab i b² albo kwadrat a − b wycięty z kwadratu a; suwaki i kroki do odrysowania. | {w: 'suma'} | — |
| `naw-prostokat` | mat_nawiasy.js | Mnożenie dwóch sum jako pole prostokąta pociętego na cztery części; pola odsłaniają się po kolei razem z wyrazami. | {p: 'liczby'} | — |
| `naw-roznica` | mat_nawiasy.js | Z kwadratu a² wycięto b²; suwak przekłada dolny pasek na bok i powstaje prostokąt (a + b)(a − b). | {} | — |
| `nwd-plytki` | mat_ulamki.js | Prostokątna podłoga a na b i kwadratowe płytki: największa pasująca płytka to NWD. | {a: '18', b: '12'} | — |
| `objetosci-gazow` | mol_gazy.js | Objętości gazów w reakcji: kostki po 1 dm³ przed i po, z nadmiarem jednego substratu; suwaki zmieniają objętości substratów. | {r: 'NH3'} | LKO×1 |
| `os-skok` | mat_praktyka.js | Dodawanie i odejmowanie jako skok po osi liczbowej, także przez zero. | {a: '-3', b: '5', d: '+'} | — |
| `os-zaokr` | mat_praktyka.js | Zaokrąglanie: do której kreski jest bliżej; w połowie w górę. | {k: '10', c: '7'} | — |
| `osady-dwie-sole` | osady_dwie_sole.js | Dwie probówki z rozpuszczalnymi solami: model łączy jony na krzyż i sprawdza w tabeli, czy powstaje osad i jakiej barwy. | {} | J03×1 |
| `palenie` | palenie.js | Palenie metalu: płomień i iskry w barwie zależnej od metalu. | {metal: 'Mg', szer: 480, wys: 300} | N02×1 |
| `palnik-gazowy` | palnik_gazowy.js | Palnik gazowy (metan): płomień pod zlewką odwróconą z kroplami H₂O, zlewka kontrolna i woda wapienna mętniejąca od CO₂. | {etap: 2, szer: 560, wys: 340, anim: 1} | LKO×1, N01×1, N02×1 |
| `palniki` | palniki.js |  | {seria: 'plomien'} | F07×1, P01×1 |
| `peptyd` | zwiazki_zycia.js | Łączenie aminokwasów wiązaniem peptydowym: za każdym razem odchodzi woda; hydroliza cofa proces. | {start: 'G', ala: 1} | LKO×1 |
| `petla-regulacji` | petla_regulacji.js | Pętla regulacji z pięciu elementów (bodziec, receptor, ośrodek, efektor, efekt) z krążącym impulsem. | {zestaw: 'temperatura', szer: 560, wys: 340} | — |
| `ph-indicators-v03` | ph_panel.js | Panel pH — wskaźniki, roztwory, drabinka · v0.05 | (port; opcje z widoku) | N03×1, N04×1 |
| `pier-kwadrat` | mat_liczby.js | Pierwiastek kwadratowy jako bok kwadratu o danym polu: między jakimi liczbami całkowitymi leży i jak wyłączyć czynnik. | {n: 40} | — |
| `pis-elementy` | pol_formy.js | Kontrola krótkiej formy: zaznaczasz obecne elementy i sprawdzasz punktację. | {} | — |
| `pis-korekta` | pol_korekta.js | Szukanie błędów w tekście ucznia: poprawka, rodzaj błędu i reguła. | {t: 'rozprawka'} | — |
| `pis-model` | pol_wypracowanie.js | Wzorcowe wypracowanie z podświetlaniem funkcji fragmentów i komentarzami. | {t: 'rozprawka'} | — |
| `pis-ocena` | pol_wypracowanie.js | Ocena krótkich fragmentów prac z natychmiastowym wyjaśnieniem. | {t: 'rozprawka'} | — |
| `pis-przecinek` | pol_przecinek.js | Stawianie przecinków dotknięciem i sprawdzenie z regułą. | {t: 'spojniki'} | — |
| `pis-warsztat` | pol_wypracowanie.js | Miejsce do pisania: licznik wyrazów i akapitów, progi egzaminacyjne i lista kontrolna. | {t: 'rozprawka'} | — |
| `pis-wynik` | pol_wynik.js | Karta punktów po arkuszu: suma, wynik w grupach i co powtórzyć. | {} | — |
| `pit-dowod` | mat_pitagoras.js | Dowód bez rachunków: cztery takie same trójkąty w kwadracie o boku a + b przesuwają się; puste miejsce raz jest kwadratem c², raz kwadratami a² i b². | {} | — |
| `pit-kwadraty` | mat_pitagoras.js | Trójkąt prostokątny z kwadratami zbudowanymi na bokach; suwakami zmieniasz przyprostokątne, a pola przeliczają się same. | {a: 3, b: 4} | — |
| `pit-polowki` | mat_pitagoras.js | Przekątna kwadratu i wysokość trójkąta równobocznego: obie figury są przecięte na dwa trójkąty prostokątne; suwak zmienia bok a. | {a: 6} | — |
| `pit-znajdz` | mat_pitagoras.js | Sześć sytuacji zadaniowych (drabina, ekran, trójkąt równoramienny, romb, punkty w układzie, ostrosłup): znajdź trójkąt prostokątny, odsłoń go, potem odsłoń rachunek. | {scena: 'drabina'} | — |
| `plomien` | plomien.js | Płomień palnika: barwa powoli zmienia się z pomarańczowej w barwę metalu. | {metal: 'Na', barwa: '#f59e0b', nazwa: 'Na — żółty', szer: 480, wys: 3 | — |
| `plytka-masa` | szereg_metali.js | Masa płytki metalu w roztworze soli: atomy płytki przechodzą do roztworu, atomy z soli osiadają; suwak liczy ubytek, przyrost i zmianę masy. | {para: 'Fe-Cu'} | LKO×1 |
| `pol-budowa` | pol_pisanie.js | Akapit, ogłoszenie, odpowiedź lub plan opowiadania z części: wyłączasz element i widzisz, czego zabrakło. | {t: 'argument'} | — |
| `pole-wzory` | mat_bryly.js | Skąd wzory na pola: suwak przekłada trójkąt w równoległoboku albo dokłada obróconą kopię trójkąta lub trapezu. | {w: 'rownoleglobok'} | — |
| `pot-dzialania` | mat_liczby.js | Mnożenie, dzielenie i potęgowanie potęg rozpisane na czynniki; reguła wynika z policzenia czynników. | {d: 'mn'} | — |
| `prawo-coulomba` | fizyka_elektrostatyka.js | Siła Coulomba F = k·q₁·q₂/(εr·r²): suwaki zmieniają ładunki, odległość i ośrodek; wykres F(r) z zaznaczonym punktem. | {q1: 2, q2: 3, r: 10} | FIZ01×2 |
| `probowki` | probowki.js |  | {metale: 'Li,K,Ca', wskaznik: 1} | N04×1, P01×1 |
| `probowki-odczyn` | probowki_odczyn.js | Probówki przed i po dodaniu odczynnika: zmiana barwy, opadający osad lub pęcherzyki gazu. | {tuby: 'Kontrola:bezbarwny:bezbarwny:brak,Woda wapienna + CO₂:bezbarwn | C2w×1, C4×3, LKO×4, N04×2 |
| `probowki-wybor` | probowki_wybor.js | Kilka probówek naraz; uczeń wybiera metale lub odczynniki, a pod spodem widzi równanie jonowe skrócone. | {zestaw: 'metale-hcl', wybrane: '', kat: 0, max: 4, szer: 480, wys: 30 | C1c×1, J03×1, LKO×3, N01×1, N02×1, N04×2, N05×1, X04×1 |
| `proc-punkty` | mat_procenty.js | Punkty procentowe a procenty: dwa słupki z udziałami przed i po; różnica w punktach i zmiana względna. | {a: 20, b: 25} | — |
| `proc-setka` | mat_procenty.js | Sto kratek jako całość i podwójny pasek liczby–procenty; trzy tryby: procent z liczby, jaki to procent, szukam całości. | {tryb: 'czesc', w: 240, p: 15} | — |
| `proc-zmiany` | mat_procenty.js | Cena po dwóch zmianach procentowych: trzy słupki, mnożniki i wynik końcowy w procentach ceny początkowej. | {start: 200, z1: 20, z2: -20} | — |
| `profil-energii` | profil_energii.js | Profil energii reakcji: krzywa od substratów przez energię aktywacji do produktów; różnica poziomów to ΔH; katalizator obniża Eₐ. | {typ: 'egzo'} | C1c×1 |
| `prop-test` | mat_liczby.js | Test podwojenia: dla trzech zależności porównuje wartość dla x i 2x na wykresie i nazywa typ zależności. | {z: 'prosta'} | — |
| `przeniesienie-protonu` | jony_w_wodzie.js | Kwas w wodzie: jon H⁺ (proton) przeskakuje z cząsteczki kwasu na cząsteczkę wody, tworząc H₃O⁺ i resztę kwasową. | {kwas: 'HCl'} | FIZ01×1 |
| `przewodnictwo` | przewodnictwo.js | Tester przewodnictwa i elektroliza: wybierasz roztwór, włączasz prąd; żarówka świeci tylko dla elektrolitów, na elektrodach pojawiają się gazy, a w modelu jony wędrują do | {roztwor: 'HCl'} | FIZ01×1, N04×1, N05×1 |
| `przewodnik-izolator` | fizyka_elektrostatyka.js | Pręt z naładowanym końcem: w przewodniku ładunek rozpływa się po całej długości, w izolatorze pozostaje w miejscu dotyku. | {} | FIZ01×1 |
| `reakcje-przewidz` | zlewka_rx.js | Przewidź i sprawdź: wybierasz reakcję kwasu (metal, węglan, tlenek, zasada, sól) i przewidywaną obserwację, a zlewka pokazuje, co naprawdę się dzieje, wraz z równaniem i  | {dur: 6} | N04×1 |
| `reaktor-tlenku` | okresowy_tlenki.js | Reaktor przewidywania: wybierasz tlenek i odczynnik (woda, kwas, zasada), zapisujesz przewidywanie, a model pokazuje, czy reakcja zachodzi, wraz z uzasadnieniem z charakt | {tlenek: 'CaO'} | N02×1 |
| `regula-krzyzowa` | regula_krzyzowa.js | Reguła krzyżowa i huśtawka mas: dla dwóch roztworów i stężenia docelowego pokazuje różnice po przekątnych, stosunek mas, masy w gramach i kontrolę bilansem. | {} | R03A×1 |
| `row-brak` | mat_rownania.js | Zadanie „jeśli każdy da po tyle, zabraknie, a jeśli po tyle, zostanie”: dwa paski na tle tej samej ceny; dopłata wszystkich podzielona przez dopłatę jednej osoby daje lic | {z: 'a'} | — |
| `row-pasek` | mat_rownania.js | Zadanie tekstowe rozrysowane paskami: długość x jest wszędzie taka sama; kroki: oznaczenie, równanie, rozwiązanie, sprawdzenie. | {scena: 'osoby'} | — |
| `row-ruch` | mat_rownania.js | Dwa pojazdy ruszają naprzeciw siebie; suwak czasu przesuwa je po drodze, a równanie v₁t + v₂t = s daje chwilę spotkania. | {s: 210, v1: 80, v2: 60} | — |
| `row-waga` | mat_rownania.js | Równanie jako waga szalkowa: paczki x i odważniki; zdejmujesz to samo z obu szalek albo psujesz równowagę, zdejmując z jednej. | {r: 0} | — |
| `rownania-jonowe` | rownania_jonowe.js | Równania jonowe: po wyborze reakcji pokazuje zapis cząsteczkowy, jonowy pełny z jonami obserwatorowymi i jonowy skrócony. | {reakcja: 0} | C1c×1, J03×2, LKO×1, N03×1, N04×1, N05×1 |
| `roztwor-prostokat` | roztwor_prostokat.js | Roztwór jako prostokąt: szerokość to masa roztworu, wysokość to stężenie, pole to masa substancji; przycisk wyrównuje poziom i pokazuje stężenie po zmieszaniu. | {t: 'dwa'} | R03A×1 |
| `rzym-buduj` | mat_praktyka.js | Liczba rzymska składana osobno z tysięcy, setek, dziesiątek i jedności. | {n: '1944'} | — |
| `schemat-przemian` | schemat_przemian.js | Schemat dróg: kilka sposobów otrzymania tego samego typu substancji, każdy jako substraty → strzałka → produkty. | {} | C1c×1 |
| `skala-ph` | skala_ph.js | Skala pH od 0 do 14 z suwakiem: barwy wskaźników, przykłady substancji i odczyn roztworu. | {ph: 2} | REV03×1 |
| `sklad-procentowy` | sklad_procentowy.js | Masa cząsteczkowa i skład procentowy związku wg wzoru; pasek proporcjonalny do mas pierwiastków. | {wzor: 'H2SO4', przyklady: 'H2O,CO2,H2SO4,Fe2O3,Ca(OH)2'} | C1c×1 |
| `sred-poziom` | mat_liczby.js | Średnia arytmetyczna jako wyrównany poziom pięciu słupków; mediana jako środkowa liczba po uporządkowaniu. | {} | — |
| `stechiometria` | stechiometria.js | Kalkulator stechiometryczny: dla wybranej reakcji podajesz masę, liczbę moli lub objętość gazu jednej substancji, a tabela pokazuje mole, masy i objętości wszystkich reag | {reakcja: 0} | C2m×1, C3×1, F17×1, N02×1, N05×1, R07×1 |
| `sym-odbicie` | mat_symetrie.js | Odbicie trójkąta względem osi układu i względem początku układu: co dzieje się ze współrzędnymi. | {o: 'y'} | — |
| `sym-osie` | mat_symetrie.js | Ile osi symetrii ma figura i czy ma środek symetrii: najpierw zgadnij, potem odkryj. | {f: 'prostokat'} | — |
| `sym-rowno` | mat_symetrie.js | Punkt symetralnej jest tak samo daleko od końców odcinka, punkt dwusiecznej tak samo daleko od ramion kąta. | {t: 'symetralna', p: '5'} | — |
| `szereg-metali` | szereg_metali.js | Szereg aktywności z wyborem metalu i roztworu: przewidujesz, zanurzasz blaszkę i widzisz wynik, równania i obserwacje. | {metal: 'Fe', roztwor: 'CuSO4'} | LKO×1 |
| `szybkosc-reakcji` | szybkosc_reakcji.js | Szybkość reakcji metalu z kwasem solnym: wybierasz metal, postać, stężenie HCl, temperaturę, masę i katalizator, klikasz „zmierz” — w kolbie wydzielają się bąbelki H₂, ga | {metal: 'Zn'} | K06×1, K07×1 |
| `tabela-rozpuszczalnosci` | tabela_rozpuszczalnosci.js | Tabela rozpuszczalności soli i wodorotlenków w 20 °C; kliknięcie komórki pokazuje wzór, nazwę i rozpuszczalność. | {} | C1c×1, J03×2, N03×1, N04×1, N05×1 |
| `titration-merged` | miareczkowanie_tm.js | Titracja — scalony model: typ + wskaźnik + krzywa + kolba | (port; opcje z widoku) | N04×1 |
| `tluszcz-budowa` | zwiazki_zycia.js | Cząsteczka tłuszczu: glicerol i trzy reszty kwasów do wyboru, liczba wiązań C=C, masa molowa, uwodornienie. | {kwasy: 'S,O,P'} | LKO×1 |
| `trend-tlenkow` | okresowy_tlenki.js | Trend charakteru tlenków: w 3. okresie od zasadowych przez amfoteryczny do kwasowych oraz dla Cr i Mn — rosnący stopień utlenienia zwiększa charakter kwasowy. | {seria: 'okres 3'} | N02×1 |
| `trojkat-przeliczen` | trojkat_przeliczen.js | Droga przeliczeń: masa, liczba moli i cząstki (lub objętość gazu); wybierasz „mam” i „szukam”, a rysunek podświetla działania. | {wzor: 'mol'} | C2m×2, LKO×2, REV03×1 |
| `uklad-okresowy` | uklad_okresowy.js | Tablica Mendelejewa: kafelki litowców i berylowców z opisem i przyciskami prób; pełny układ z przełącznikiem grup. | {grupa: 'oba', wybrany: 'Na'} | P01×1 |
| `uklad-okresowy-54` | okresowy_tlenki.js | Układ okresowy pierwiastków 1–54: komórki kolorowane wg okresu i grupy, bloku, elektronów walencyjnych, promienia, elektroujemności, energii jonizacji lub charakteru tlen | {tryb: 'adres', wybrany: 'Na', tryby: 'adres,blok,wal,r,en,ie,tlenki'} | F04×1, F06×1, N02×1 |
| `ulam-pole` | mat_ulamki.js | Mnożenie ułamków jako część prostokąta: ułamek z ułamka. | {a: '2', b: '3', c: '3', d: '4'} | — |
| `uz-kolumny` | mat_uzasadnij.js | Dowód na kropkach: przełożenie jednej kropki pokazuje, dlaczego własność działa dla każdej liczby. | {t: 'trzy', n: '4'} | — |
| `uz-ocen` | mat_uzasadnij.js | Oceń rozwiązanie jak egzaminator: 0, 1 czy 2 punkty, z wyjaśnieniem. | {} | — |
| `wskazniki-statyw` | kwasy_modele.js | Statyw siedmiu probówek (HCl, ocet, woda, NaCl, soda oczyszczona, woda amoniakalna, NaOH) i wybór wskaźnika (uniwersalny, fenoloftaleina, oranż metylowy); najpierw przewi | {wskaznik: 'uni'} | N03×1, N04×1 |
| `wsp-odcinek` | mat_plaszczyzna.js | Dwa punkty w układzie współrzędnych: przesunięcie, długość z Pitagorasa i środek odcinka. | {} | — |
| `wyr-plytki` | mat_wyrazenia.js | Wyrazy podobne jako płytki: x do x, jedynki do jedynek. | {z: 'a', x: '4'} | — |
| `wyr-wzorek` | mat_wyrazenia.js | Rosnący wzorek: stała część i część dokładana za każdym razem dają wyrażenie z n. | {w: 'kwadraty', n: '3'} | — |
| `wzor-2d` | c2d_klocek.js | Wzór strukturalny 2D z SMILES: wiązania (pojedyncze, podwójne, potrójne), zaznaczone grupy funkcyjne; opcjonalnie model kulkowy, kąty, wolne pary, znaczniki walencji i kl | {smiles: 'CC(=O)O', grupa: 'all', kulki: 0, kat: 0, pary: 0, kwas: 1,  | C1c×5, LKO×12, N04×6 |
| `wzor-z-procentow` | mol_gazy.js | Od procentów masowych do wzoru: masa w 100 g, mole atomów, stosunek liczb, wzór elementarny i wzór rzeczywisty z masy molowej; kroki na przycisk. | {z: 'CH2O'} | LKO×1 |
| `zad-tlumacz` | mat_tekstowe.js | Tłumacz zadań tekstowych: pytanie, dane, model paskowy, rachunek i sprawdzenie odsłaniane po kolei. | {z: 'ceny'} | — |
| `zbieranie-gazu` | zbieranie_gazu.js | Zbieranie gazu: kolba z reakcją, rurka i naczynie ustawione wylotem do góry, do dołu albo nad wodą; werdykt zależy od gęstości i rozpuszczalności gazu. | {gaz: 'H2', metoda: 'auto', gazy: 'H2,O2,CO2,NH3,HCl'} | LKO×1, N01×2, N04×1 |
| `zl-drzewo` | mat_zliczanie.js | Drzewko możliwości: każda gałąź rozdziela się na kolejne wybory. | {a: '3', b: '2', c: '2'} | — |
| `zl-kod` | mat_zliczanie.js | Wszystkie liczby lub kody z wybranych cyfr: lista i rachunek obok siebie. | {c: '1234', d: '2', p: '0', w: 'nic'} | — |
| `zl-pary` | mat_zliczanie.js | Każdy z każdym: każda linia to jeden uścisk dłoni albo mecz. | {n: '5'} | — |
| `zlewka-predykcja` | chemia_wstep.js | Najpierw wybierasz, czego spodziewasz się w zlewce, potem animacja pokazuje wynik i porównuje go z przewidywaniem. | {tryb: 'oba'} | F01×1 |
| `zlewka-rx` | zlewka_rx.js | Doświadczenie w zlewce lub probówce: ciało stałe, bąbelki gazu, piana, opary, ogrzewanie i zmiana barwy cieczy; przycisk „powtórz” odtwarza animację. | {k: 'znHcl', dur: 6} | C2w×1, F01×6, F02×3, F03×2, F17×1, N01×1, N02×4, N03×7, N04×4, N05×12 |
| `zlewki-rx` | zlewka_rx.js | Kilka zlewek naraz (np. Mg, Zn i Cu w HCl); przycisk „wrzuć” uruchamia wszystkie animacje jednocześnie, pod każdą równanie. | {zestaw: 'metale-hcl', k: '', dur: 6} | F06×2, N04×18 |
| `zobojetnianie-jony` | zobojetnianie_jony.js | Zobojętnianie w skali jonów: do roztworu NaOH dodajesz porcje kwasu solnego; H₃O⁺ łączy się z OH⁻ w wodę, a Na⁺ i Cl⁻ zostają w roztworze. | {n: 5} | N04×1 |
