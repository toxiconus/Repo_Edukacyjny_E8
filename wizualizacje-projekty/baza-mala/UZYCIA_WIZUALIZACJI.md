# Użycia wizualizacji — która grafika w której lekcji

Stan: 2026-12-23. Generowane przez `wizualizacje-projekty/narzedzia/uzycia_wizualizacji.py`. **Nie edytować ręcznie.**

Liczenie: każde wystąpienie dyrektywy `@model`, `@viz`, `@klocek`, `@zlewka` (druga część = klucz) oraz `$gfx scene=` w źródłach lekcji. Lekcje z różnych folderów liczone osobno.

## 1. Podsumowanie

| Liczba wizualizacji w bazie | Użyte 0 razy | Użyte 1 raz | Użyte 2 lub więcej razy |
|---|---|---|---|
| 484 | 296 | 101 | 87 |

Identyfikatory w lekcjach, których nie ma w bazie (do sprawdzenia, prawdopodobnie literówki lub klucze pracowni): **51**: `bezkregowce-sylwetki`, `cykl`, `drzewa-krzewy`, `drzewo-filogenetyczne`, `f02-czastki-v01`, `f04-nuklid-v01`, `fotosynteza-oddychanie-krazenie`, `jajo-porownanie`, `jajo-ptaka`, `kariotyp`, `komorki-porownanie`, `krazenie`, `krew-skladniki`, `kwiat-budowa`, `liscie-rodzaje`, `mapa-narzadow`, `miesnie-trzy`, `mikroskop-budowa`, `mozg-budowa`, `mutacje-punktowe`, `nablonki-rodzaje`, `nasiono-ziarniak`, `nefron-budowa`, `neuron-budowa`, `neurony-mielina`, `obieg-wegla`, `odpowiedz-immunologiczna`, `organelle-energetyczne`, `osmoza-komorka`, `owoce-rozsiewanie`, `piramida-ekologiczna`, `podzial-komorki-skrot`, `polip-meduza`, `preparat-mikroskopowy`, `przeksztalcenia-organow`, `przewod-pokarmowy`, `replikacja-dna`, `rodowod`, `ryba-budowa`, `serce-budowa`, `staw-czaszka`, `stawonogi-budowa`, `szkielet-czlowieka`, `szyszki-iglaste`, `tkanki-zwierzece`, `uklad-limfatyczny`, `uklad-oddechowy`, `wentylacja`, `wykres-dane`, `zab-budowa`, `zboza-klosy`

## 2. Najczęściej używane (kandydaci do ulepszenia w pierwszej kolejności)

| # | Identyfikator | Biblioteka | Użycia | Lekcje (liczba użyć) |
|---|---|---|---|---|
| 1 | `zlewka-rx` | klocek | **41** | N05 ×12, N03 ×7, F01 ×6, N02 ×4, N04 ×4, F02 ×3, F03 ×2, C2w_wzor_elementarny_rzeczywisty ×1, F17 ×1, N01 ×1 |
| 2 | `wzor-2d` | klocek | **23** | N04 ×6, C1c_wodorki_typy_reakcji ×3, C1c_kwasy_zasady_sole ×2, LKO_ORG01_alkany ×2, LKO_ORG02_alkeny ×2, LKO_ORG04_glicerol ×2, LKO_ORG06_estry ×2, LKO_ORG03_alkohole ×1, LKO_ORG05_kwasy ×1, LKO_ORG07_cukry ×1, LKO_ORG10_bialka ×1 |
| 3 | `ang-wybor` | klocek | **22** | ANG.01.L012.zaimki ×3, ANG.01.L023.przyimki_czasu_i_miejsca ×3, ANG.01.L008.rzeczownik ×2, ANG.01.L009.przedimki ×2, ANG.01.L010.przymiotniki ×2, ANG.01.L011.przyslowek ×2, ANG.01.L013.strona_bierna ×2, ANG.01.L014.zdania_warunkowe ×2, ANG.01.L015.zdania_wzgledne ×2, ANG.01.L025.there_is_are_some_any_no ×2 |
| 4 | `zlewki-rx` | klocek | **20** | N04 ×18, F06 ×2 |
| 5 | `karta-bhp` | klocek | **19** | C1c_kwasy_zasady_sole ×1, C2w_wzor_elementarny_rzeczywisty ×1, C4 ×1, F01 ×1, F02 ×1, F03 ×1, F06 ×1, J03 ×1, LKO_ORG01_alkany ×1, LKO_ORG02_alkeny ×1, LKO_ORG03_alkohole ×1, LKO_ORG04_glicerol ×1, LKO_ORG05_kwasy ×1, LKO_ORG06_estry ×1, LKO_ORG07_cukry ×1, LKO_ORG08_mol_gazy ×1, N01 ×1, N04 ×1, X04 ×1 |
| 6 | `lek-os` | klocek | **12** | POL.05.K03.switezianka_reduta_ordona ×2, POL.05.K10.latarnik_quo_vadis ×2, POL.05.K04.dziady_cz_ii ×1, POL.05.K05.pan_tadeusz ×1, POL.05.K06.zemsta ×1, POL.05.K07.balladyna ×1, POL.05.K08.opowiesc_wigilijna ×1, POL.05.K09.maly_ksiaze ×1, POL.05.K11.syzyfowe_prace ×1, POL.05.K13.kamienie_na_szaniec ×1 |
| 7 | `pis-ocena` | klocek | **12** | POL.04.D02.fakt_opinia_teza_argument_wniosek ×3, POL.08.P01.ortografia_nie_i_zasady_2026 ×2, POL.04.D01.czytanie_ze_zrozumieniem ×1, POL.04.D03.wnioskowanie_i_laczenie_informacji ×1, POL.04.D04.odpowiedz_pelna_i_uzasadnienie ×1, POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1, POL.04.D09.krotkie_formy_uzytkowe ×1, POL.04.D11.lektura_jako_dowod ×1 |
| 8 | `probowki-wybor` | klocek | **11** | LKO_ORG10_bialka ×2, N04 ×2, C1c_kwasy_zasady_sole ×1, J03 ×1, LKO_ORG09_tluszcze ×1, N01 ×1, N02 ×1, N05 ×1, X04 ×1 |
| 9 | `probowki-odczyn` | klocek | **10** | C4 ×3, N04 ×2, C2w_wzor_elementarny_rzeczywisty ×1, LKO_ORG02_alkeny ×1, LKO_ORG03_alkohole ×1, LKO_ORG04_glicerol ×1, LKO_ORG05_kwasy ×1 |
| 10 | `rownania-jonowe` | klocek | **7** | J03 ×2, C1c_kwasy_zasady_sole ×1, LKO_METALE_szereg_jonowe_otrzymywanie ×1, N03 ×1, N04 ×1, N05 ×1 |
| 11 | `pol-budowa` | klocek | **6** | POL.08.E01.probny_e8_2026_12 ×2, POL.04.D04.odpowiedz_pelna_i_uzasadnienie ×1, POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1, POL.04.D09.krotkie_formy_uzytkowe ×1 |
| 12 | `stechiometria` | klocek | **6** | C2m_mol_masa_molowa ×1, C3 ×1, F17 ×1, N02 ×1, N05 ×1, R07 ×1 |
| 13 | `tabela-rozpuszczalnosci` | klocek | **6** | J03 ×2, C1c_kwasy_zasady_sole ×1, N03 ×1, N04 ×1, N05 ×1 |
| 14 | `bilans-rownania` | klocek | **5** | C1c_wodorki_typy_reakcji ×1, C3 ×1, F17 ×1, LKO_ORG05_kwasy ×1, LKO_ORG06_estry ×1 |
| 15 | `diagram-bohra` | klocek | **5** | REV03 ×2, C1c_konfiguracje_elektronowe ×1, F04 ×1, F06 ×1 |
| 16 | `krzywe-rozpuszczalnosci` | klocek | **5** | LKO_KRZYWE_krzywe_rozpuszczalnosci ×4, REV03 ×1 |
| 17 | `lancuch` | BIO | **5** | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1, BIO.01.L004.organizacja_budowy_organizmu_od_komorki ×1, BIO.02.L010.dna_od_zera ×1, BIO.02.L015.mejoza ×1 |
| 18 | `pis-przecinek` | klocek | **5** | POL.08.P03.przecinek ×5 |
| 19 | `podzial-komorki` | BIO | **5** | BIO.01.L009.podzial_komorki_wzrost_regeneracja_i ×1, BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.02.L014.jak_komorki_ciala_powstaja_i ×1, BIO.02.L015.mejoza ×1, BIO.05.L050.powtorka_roczna ×1 |
| 20 | `trojkat-przeliczen` | klocek | **5** | C2m_mol_masa_molowa ×2, LKO_ORG08_mol_gazy ×2, REV03 ×1 |
| 21 | `doswiadczenie` | klocek | **4** | C4 ×2, C1c_kwasy_zasady_sole ×1, X04 ×1 |
| 22 | `fotosynteza-oddychanie` | BIO | **4** | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L006.fotosynteza_skad_roslina_bierze_materie ×1, BIO.01.L007.oddychanie_komorkowe_skad_komorka_bierze ×1, BIO.06.L091.atp_jak_komorka_magazynuje_energie ×1 |
| 23 | `glukoza-wykres` | BIO | **4** | BIO.02.B2e.uklad_dokrewny ×1, BIO.02.B2g.homeostaza ×1, BIO.07.H01.homeostaza ×1, BIO.07.U10.uklad_dokrewny ×1 |
| 24 | `kod-genetyczny` | BIO | **4** | BIO.02.L011.jak_dna_przechowuje_informacje ×1, BIO.02.L020.czym_sa_mutacje_i_jakie ×1, BIO.02.L021.powtorka_genetyki ×1, BIO.06.L090.extra_olimpijska ×1 |
| 25 | `lancuch-przemian` | klocek | **4** | N02 ×3, N05 ×1 |
| 26 | `punnett` | BIO | **4** | BIO.01.B1b.krzyzowki_mendel ×1, BIO.02.L018.jak_dziedziczy_sie_plec_i ×1, BIO.02.L019.dlaczego_grupy_krwi_nie_pasuja ×1, BIO.02.L021.powtorka_genetyki ×1 |
| 27 | `sprzezenie-zwrotne` | BIO | **4** | BIO.02.B2e.uklad_dokrewny ×1, BIO.02.B2g.homeostaza ×1, BIO.07.H01.homeostaza ×1, BIO.07.U10.uklad_dokrewny ×1 |
| 28 | `zbieranie-gazu` | klocek | **4** | N01 ×2, LKO_ORG08_mol_gazy ×1, N04 ×1 |
| 29 | `elektroskop` | klocek | **3** | FIZ01 ×3 |
| 30 | `elektryzowanie` | klocek | **3** | FIZ01 ×3 |
| 31 | `krzyzowka-mendla` | klocek | **3** | BIO.01.B1b.krzyzowki_mendel ×2, BIO.02.L017.jak_przewidywac_dziedziczenie_jednej_cechy ×1 |
| 32 | `kule-ladunek` | klocek | **3** | FIZ01 ×3 |
| 33 | `mikroskop-model` | BIO | **3** | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1, BIO.01.L008.mikroskop_jak_obserwowac_komorke_a ×1 |
| 34 | `palnik-gazowy` | klocek | **3** | LKO_ORG01_alkany ×1, N01 ×1, N02 ×1 |
| 35 | `petla-regulacji` | klocek | **3** | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.02.B2e.uklad_dokrewny ×1, BIO.02.B2g.homeostaza ×1 |
| 36 | `pis-korekta` | klocek | **3** | POL.04.D12.kontrola_jezyka_i_zapisu ×3 |
| 37 | `przewodnictwo` | klocek | **3** | FIZ01 ×1, N04 ×1, N05 ×1 |
| 38 | `transport-blona` | BIO | **3** | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1, BIO.01.L005.blona_komorkowa_i_transport_substancji ×1 |
| 39 | `uklad-okresowy-54` | klocek | **3** | F04 ×1, F06 ×1, N02 ×1 |
| 40 | `ang-email` | klocek | **2** | ANG.01.E01.probny_e8_2026_12 ×1, ANG.01.L026.pisanie_email_i_list ×1 |
| 41 | `ang-przyimki` | klocek | **2** | ANG.01.L023.przyimki_czasu_i_miejsca ×2 |
| 42 | `ang-wersje` | klocek | **2** | ANG.01.L028.wzory_e-maili ×1, ANG.01.L029.wzory_wpisow_na_blogu ×1 |
| 43 | `cykl-miesiaczkowy` | BIO | **2** | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| 44 | `czasteczki-3d` | klocek | **2** | F02 ×1, N02 ×1 |
| 45 | `dobor-naturalny` | BIO | **2** | BIO.03.L031.jak_dziala_dobor_naturalny_i ×1, BIO.03.L032.powtorka_ewolucji ×1 |
| 46 | `drabina` | BIO | **2** | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| 47 | `droga-pokarmu` | BIO | **2** | BIO.02.B2b.uklad_pokarmowy ×1, BIO.07.U03.uklad_pokarmowy_i_odzywianie ×1 |
| 48 | `droga-zarodka` | BIO | **2** | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| 49 | `dysocjacja-vs-jonizacja` | klocek | **2** | J03 ×1, N04 ×1 |
| 50 | `energia-glukozy` | BIO | **2** | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L007.oddychanie_komorkowe_skad_komorka_bierze ×1 |
| 51 | `energia-materia` | BIO | **2** | BIO.04.L040.czym_jest_ekosystem_i_jakie ×1, BIO.04.L044.powtorka_ekologii ×1 |
| 52 | `gra-klasyfikacja` | klocek | **2** | C1c_kwasy_zasady_sole ×1, N04 ×1 |
| 53 | `gruczoly-mapa` | BIO | **2** | BIO.02.B2e.uklad_dokrewny ×1, BIO.07.U10.uklad_dokrewny ×1 |
| 54 | `helisa` | BIO | **2** | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| 55 | `izotopy` | klocek | **2** | C1c_masy_sklad_procentowy ×1, F05 ×1 |
| 56 | `kalkulator-mola` | klocek | **2** | C2m_mol_masa_molowa ×1, LKO_ORG08_mol_gazy ×1 |
| 57 | `komorka-nakladki` | BIO | **2** | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1 |
| 58 | `konczyny-homologiczne` | BIO | **2** | BIO.03.L030.czym_jest_ewolucja_i_jakie ×1, BIO.03.L032.powtorka_ewolucji ×1 |
| 59 | `kontrola-podzialow` | BIO | **2** | BIO.01.L009.podzial_komorki_wzrost_regeneracja_i ×1, BIO.02.L016.co_sie_dzieje_gdy_podzialy ×1 |
| 60 | `kosmek-jelitowy` | BIO | **2** | BIO.02.B2b.uklad_pokarmowy ×1, BIO.07.U03.uklad_pokarmowy_i_odzywianie ×1 |
| 61 | `krazenie-obiegi` | BIO | **2** | BIO.02.B10.powtorka_uklady_czlowieka ×1, BIO.07.U04.krazenie_krew_odpornosc ×1 |
| 62 | `kwasy-reszty` | klocek | **2** | N04 ×1, N05 ×1 |
| 63 | `lek-motyw` | klocek | **2** | POL.04.D11.lektura_jako_dowod ×1, POL.05.K00.lektury_vii_viii_karty ×1 |
| 64 | `lozysko-wymiana` | BIO | **2** | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| 65 | `luk-odruchowy` | BIO | **2** | BIO.02.B2d.uklad_nerwowy_zmysly ×1, BIO.07.U08.uklad_nerwowy_i_zmysly ×1 |
| 66 | `nefron` | BIO | **2** | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.07.U06.oddychanie_i_wydalanie ×1 |
| 67 | `nukleotyd` | BIO | **2** | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| 68 | `palniki` | klocek | **2** | F07 ×1, P01 ×1 |
| 69 | `pary-zasad` | BIO | **2** | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| 70 | `ph-indicators-v03` | CHE model | **2** | N03 ×1, N04 ×1 |
| 71 | `pis-model` | klocek | **2** | POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1 |
| 72 | `pis-warsztat` | klocek | **2** | POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1 |
| 73 | `poziomy-dna` | BIO | **2** | BIO.02.L010.dna_od_zera ×1, BIO.02.L012.jak_dna_jest_upakowane_w ×1 |
| 74 | `prawo-coulomba` | klocek | **2** | FIZ01 ×2 |
| 75 | `probowki` | klocek | **2** | N04 ×1, P01 ×1 |
| 76 | `relacje-ekologiczne` | BIO | **2** | BIO.04.L042.jakie_relacje_panuja_miedzy_organizmami ×1, BIO.04.L044.powtorka_ekologii ×1 |
| 77 | `siec-troficzna` | BIO | **2** | BIO.04.L041.jak_zapisac_lancuchy_i_sieci ×1, BIO.05.L050.powtorka_roczna ×1 |
| 78 | `skora-przekroj` | BIO | **2** | BIO.02.B2a.skora_uklad_ruchu ×1, BIO.07.U01.skora_i_uklad_ruchu ×1 |
| 79 | `staw-antagonizm` | BIO | **2** | BIO.02.B2a.skora_uklad_ruchu ×1, BIO.07.U01.skora_i_uklad_ruchu ×1 |
| 80 | `synapsa` | BIO | **2** | BIO.02.B2d.uklad_nerwowy_zmysly ×1, BIO.07.U08.uklad_nerwowy_i_zmysly ×1 |
| 81 | `szybkosc-reakcji` | klocek | **2** | K06 ×1, K07 ×1 |
| 82 | `transfuzja` | BIO | **2** | BIO.02.L019.dlaczego_grupy_krwi_nie_pasuja ×1, BIO.07.U04.krazenie_krew_odpornosc ×1 |
| 83 | `trener-nici` | BIO | **2** | BIO.02.L010.dna_od_zera ×1, BIO.02.L013.jak_komorka_kopiuje_dna ×1 |
| 84 | `uklad-rozrodczy` | BIO | **2** | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| 85 | `wdech-wydech` | BIO | **2** | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.07.U06.oddychanie_i_wydalanie ×1 |
| 86 | `wskazniki-statyw` | klocek | **2** | N03 ×1, N04 ×1 |
| 87 | `wymiana-gazowa` | BIO | **2** | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.07.U06.oddychanie_i_wydalanie ×1 |

## 3. Użyte jeden raz

- `acid-rain-v01` (CHE model) → N04
- `ang-apostrof` (klocek) → ANG.01.L008.rzeczownik
- `ang-bierna` (klocek) → ANG.01.L013.strona_bierna
- `ang-czestosc` (klocek) → ANG.01.L011.przyslowek
- `ang-lodowka` (klocek) → ANG.01.L025.there_is_are_some_any_no
- `ang-mnoga` (klocek) → ANG.01.L008.rzeczownik
- `ang-osoby` (klocek) → ANG.01.L012.zaimki
- `ang-porownanie` (klocek) → ANG.01.L010.przymiotniki
- `ang-przedimek` (klocek) → ANG.01.L009.przedimki
- `ang-punkty` (klocek) → ANG.01.L026.pisanie_email_i_list
- `ang-sklejanie` (klocek) → ANG.01.L015.zdania_wzgledne
- `ang-stopnie` (klocek) → ANG.01.L010.przymiotniki
- `ang-strzalki` (klocek) → ANG.01.L012.zaimki
- `ang-transformacje` (klocek) → ANG.01.E01.probny_e8_2026_12
- `ang-warunki` (klocek) → ANG.01.L014.zdania_warunkowe
- `bilans-spalania` (klocek) → LKO_ORG01_alkany
- `bufor` (klocek) → N04
- `cykl-miedzi` (klocek) → LKO_METALE_szereg_jonowe_otrzymywanie
- `czyt-dane` (klocek) → POL.04.D03.wnioskowanie_i_laczenie_informacji
- `czyt-dowod` (klocek) → POL.04.D01.czytanie_ze_zrozumieniem
- `czyt-luki` (klocek) → POL.04.D10.streszczenie_i_przeksztalcanie
- `czyt-skrot` (klocek) → POL.04.D10.streszczenie_i_przeksztalcanie
- `destylacja` (klocek) → F03
- `detektor-tlenku` (klocek) → N02
- `elektroliza-wody` (klocek) → REV03
- `endosymbioza` (BIO) → BIO.01.L001A.dodatek_ambitny_od_komorki_do
- `enzym-warunki` (BIO) → BIO.07.U03.uklad_pokarmowy_i_odzywianie
- `estryfikacja` (klocek) → LKO_ORG06_estry
- `etapy-zycia` (BIO) → BIO.07.U11.rozmnazanie_i_rozwoj
- `eutrofizacja` (BIO) → BIO.04.L043.jak_czlowiek_wplywa_na_srodowisko
- `f01-doswiadczenia-v01` (CHE pracownia (lite)) → F01
- `f03-rozdzielanie-v01` (CHE pracownia (lite)) → F03
- `gdzie-dna` (BIO) → BIO.02.L010.dna_od_zera
- `hardy-weinberg` (BIO) → BIO.06.L090.extra_olimpijska
- `haworth` (klocek) → LKO_ORG07_cukry
- `homeostaza` (BIO) → BIO.01.L002.powtorka_czlowiek
- `klonowanie-genu` (BIO) → BIO.02.L022.biotechnologia_i_inzynieria_genetyczna
- `klucz-kregowce` (BIO) → BIO.00.REV02.roznorodnosc_zycia
- `konfiguracje` (klocek) → C1c_konfiguracje_elektronowe
- `konstruktor-tlenku` (klocek) → N02
- `kw-dysocjacja-v01` (CHE model) → N04
- `kwasy-rozcienczanie` (klocek) → N04
- `lancuch-poziomow` (klocek) → F01
- `lek-scena` (klocek) → POL.04.D11.lektura_jako_dowod
- `linie-pola` (klocek) → FIZ01
- `losuj-potomstwo` (klocek) → BIO.02.L017.jak_przewidywac_dziedziczenie_jednej_cechy
- `mapa-jonow` (klocek) → N05
- `mapa-mysli` (klocek) → F01
- `miareczkowanie-biureta` (klocek) → N04
- `mol-gazu` (klocek) → LKO_ORG08_mol_gazy
- `n02-doswiadczenia-v01` (CHE model) → N03
- `n02-dysocjacja-v01` (CHE model) → N03
- `n02-otrzymywanie-v01` (CHE model) → N03
- `n02-przeglad-v01` (CHE model) → N03
- `n02-reaktor-v01` (CHE model) → N03
- `n02-stracanie-v01` (CHE model) → N03
- `n02-wzory-v01` (CHE model) → N03
- `n02-zobojetnianie-v01` (CHE model) → N03
- `n05-trendy-v01` (CHE model) → C1c_wodorki_typy_reakcji
- `n05-wodorki-v01` (CHE model) → C1c_wodorki_typy_reakcji
- `nadmiar-substratu` (klocek) → R07
- `objetosci-gazow` (klocek) → LKO_ORG08_mol_gazy
- `od-organizmu-do-genu` (BIO) → BIO.02.L010.dna_od_zera
- `oko-akomodacja` (BIO) → BIO.07.U08.uklad_nerwowy_i_zmysly
- `osady-dwie-sole` (klocek) → J03
- `palenie` (klocek) → N02
- `peptyd` (klocek) → LKO_ORG10_bialka
- `pis-elementy` (klocek) → POL.04.D09.krotkie_formy_uzytkowe
- `pis-wynik` (klocek) → POL.04.D13.zadania_przekrojowe_i_pulapki
- `plytka-masa` (klocek) → LKO_METALE_szereg_jonowe_otrzymywanie
- `pojemnosc` (BIO) → BIO.02.L010.dna_od_zera
- `proba-kontrolna` (BIO) → BIO.00.REV01.organizacja_i_chemizm_zycia
- `profil-energii` (klocek) → C1c_wodorki_typy_reakcji
- `przeniesienie-protonu` (klocek) → FIZ01
- `przeobrazenie-owadow` (BIO) → BIO.00.REV02.roznorodnosc_zycia
- `przeobrazenie-plaza` (BIO) → BIO.00.REV02.roznorodnosc_zycia
- `przewodnik-izolator` (klocek) → FIZ01
- `reakcje-przewidz` (klocek) → N04
- `reaktor-tlenku` (klocek) → N02
- `regula-krzyzowa` (klocek) → R03A_mieszanie_roztworow_regula_krzyzowa
- `rozbior-zdania` (POL) → POL.02.G12.czesci_zdania
- `roztwor-prostokat` (klocek) → R03A_mieszanie_roztworow_regula_krzyzowa
- `schemat-przemian` (klocek) → C1c_kwasy_zasady_sole
- `sekwencje` (BIO) → BIO.02.L010.dna_od_zera
- `skala-ph` (klocek) → REV03
- `sklad-procentowy` (klocek) → C1c_masy_sklad_procentowy
- `sole-doswiadczenia-v01` (CHE model) → N05
- `szereg-metali` (klocek) → LKO_METALE_szereg_jonowe_otrzymywanie
- `szuflady-cech` (BIO) → BIO.02.L010.dna_od_zera
- `titration-merged` (CHE model) → N04
- `tluszcz-budowa` (klocek) → LKO_ORG09_tluszcze
- `trend-tlenkow` (klocek) → N02
- `ucho-droga` (BIO) → BIO.07.U08.uklad_nerwowy_i_zmysly
- `uklad-okresowy` (klocek) → P01
- `wirus-bakteria` (BIO) → BIO.00.REV02.roznorodnosc_zycia
- `wykres-zdania` (POL) → POL.02.G12.czesci_zdania
- `wykres-zlozonego` (POL) → POL.02.G15.zdania_wspolrzedne
- `wzor-z-procentow` (klocek) → LKO_ORG08_mol_gazy
- `zlewka-predykcja` (klocek) → F01
- `zobojetnianie-jony` (klocek) → N04
- `zrodla-zmiennosci` (BIO) → BIO.02.L016A.zmiennosc_dlaczego_potomstwo_nie_jest

## 4. Nieużywane (0 użyć) — do osadzenia albo do usunięcia z bazy

- `acid-calculator` (CHE model: Kalkulator kwasu — pH, dysocjacja, formy · wspólny silnik)
- `acid-game` (CHE model: Mini-gra: kwas, zasada, sól czy tlenek?)
- `acid-table` (CHE model: Tabela mocy kwasów)
- `acidMetal` (CHE gfx/sceny: chemia)
- `agno3Naoh` (CHE gfx/reakcje: chemia)
- `al2o3Hcl` (CHE gfx/reakcje: chemia)
- `al2o3NaohAq` (CHE gfx/reakcje: chemia)
- `alcl3Naoh` (CHE gfx/reakcje: chemia)
- `aloh3Naoh` (CHE gfx/reakcje: chemia)
- `anchor` (CHE gfx/naczynia: wspolne)
- `bacl2Na2so4` (CHE gfx/reakcje: chemia)
- `balance` (CHE gfx/naczynia: chemia)
- `baoH2o` (CHE gfx/reakcje: chemia)
- `baoh2Co2` (CHE gfx/reakcje: chemia)
- `baoh2H2so4` (CHE gfx/reakcje: chemia)
- `beaker` (CHE gfx/naczynia: chemia)
- `beaker-prediction-enhanced` (CHE model: Zlewka z predykcją — wybierz obserwację i sprawdź wynik)
- `bryla-ostroslup` (klocek: mat_bryly.js)
- `bryla-siatka` (klocek: mat_bryly.js)
- `bubbles` (CHE gfx/efekty: chemia)
- `burette` (CHE gfx/naczynia: chemia)
- `burner` (CHE gfx/naczynia: chemia)
- `caH2o` (CHE gfx/reakcje: chemia)
- `cacl2Na2co3` (CHE gfx/reakcje: chemia)
- `cacl2Naoh` (CHE gfx/reakcje: chemia)
- `cah2H2o` (CHE zlewka (lite): lab-dane.json)
- `caoH2o` (CHE gfx/reakcje: chemia)
- `caoHcl` (CHE gfx/reakcje: chemia)
- `caoh2Hcl` (CHE gfx/reakcje: chemia)
- `caoh2Na2co3` (CHE gfx/reakcje: chemia)
- `carbonate` (CHE gfx/sceny: chemia)
- `carboxyl` (CHE model: Grupa karboksylowa — który H jest kwaśny)
- `chain-scn` (CHE model: Łańcuch przemian: pierwiastek → tlenek → kwas → sól)
- `chargeBar` (CHE gfx/naczynia: fizyka)
- `chargedRod` (CHE gfx/naczynia: fizyka)
- `che-spojnosc-v01` (CHE model: Spójność danych: silnik ↔ Atlas ↔ lekcje ↔ GFX)
- `che-test-silnika-v01` (CHE model: Test silnika — audyty modułów, spójność i montowanie wszystkich widoków)
- `chem-profile10` (CHE model: Profil chemiczny — pierwiastek → substancja → reakcje)
- `co2H2o` (CHE gfx/reakcje: chemia)
- `compound-cards` (CHE model: Karty związków — HCl, H₂SO₄, CH₃COOH, H₂CO₃)
- `condensation` (CHE gfx/efekty: chemia)
- `conductivity` (CHE gfx/naczynia: chemia)
- `conj-pairs` (CHE model: Pary sprzężone i amfiprotyczność)
- `cooler` (CHE gfx/naczynia: chemia)
- `crucible` (CHE gfx/naczynia: chemia)
- `cucl2Naoh` (CHE gfx/reakcje: chemia)
- `cuoh2H2so4` (CHE gfx/reakcje: chemia)
- `cuoh2Hcl` (CHE gfx/reakcje: chemia)
- `cuoh2Heat` (CHE gfx/reakcje: chemia)
- `cuso4Hydrate` (CHE gfx/reakcje: chemia)
- `cylinder` (CHE gfx/naczynia: chemia)
- `dilution` (CHE gfx/sceny: chemia)
- `discharge` (CHE gfx/efekty: fizyka)
- `diss-three-levels` (CHE model: Trzy poziomy zapisu dysocjacji)
- `dropFunnel` (CHE gfx/naczynia: chemia)
- `dropMix` (CHE gfx/efekty: chemia)
- `dropper` (CHE gfx/naczynia: chemia)
- `dzial-klik` (klocek: mat_praktyka.js)
- `electroscope` (CHE gfx/naczynia: fizyka)
- `energy-profile` (CHE model: Termochemia — egzo i endo)
- `env-balance` (CHE model: Bilans mas — wapnowanie jeziora · wspólny model)
- `equilibrium` (CHE model: Równowaga HA ⇌ H⁺ + A⁻ — reguła przekory)
- `evapDish` (CHE gfx/naczynia: chemia)
- `explosion` (CHE gfx/efekty: chemia)
- `f01FeS` (CHE zlewka (lite): lab-dane.json)
- `f01Mg` (CHE zlewka (lite): lab-dane.json)
- `f01Odparowanie` (CHE zlewka (lite): lab-dane.json)
- `f01SodaOcet` (CHE zlewka (lite): lab-dane.json)
- `f01SolWoda` (CHE zlewka (lite): lab-dane.json)
- `f01WodaWapienna` (CHE zlewka (lite): lab-dane.json)
- `f03KredaWoda` (CHE zlewka (lite): lab-dane.json)
- `f03PiasekWoda` (CHE zlewka (lite): lab-dane.json)
- `f05-izotopy-v01` (CHE model: Konstruktor atomu: zmiana p/n/e → inny pierwiastek / izotop / jon + masa atomowa jako średnia ważona (rozszerzenia.js §8))
- `f06-doswiadczenia-v01` (CHE pracownia (lite): lab-dane.json)
- `f06Br2Ki` (CHE zlewka (lite): lab-dane.json)
- `f06Cl2Kbr` (CHE zlewka (lite): lab-dane.json)
- `f06Cl2Ki` (CHE zlewka (lite): lab-dane.json)
- `f06I2Kbr` (CHE zlewka (lite): lab-dane.json)
- `f09-trzy-liczby-v01` (CHE model: Ładunek, wartościowość, stopień utlenienia — ta sama drobina, trzy pytania)
- `f10-energia-h2-v01` (CHE model: Energia dwóch atomów wodoru — skąd się bierze wiązanie)
- `f15-dipol-v01` (CHE model: Wektory dipola — polarność wiązań a polarność cząsteczki)
- `f17-bilans-v01` (CHE model: Bilans równania reakcji — atomy i ładunek)
- `fe2o3H2so4` (CHE gfx/reakcje: chemia)
- `fe2o3Hcl` (CHE gfx/reakcje: chemia)
- `feoh2O2` (CHE gfx/reakcje: chemia)
- `feoh3Hcl` (CHE gfx/reakcje: chemia)
- `fesHcl` (CHE zlewka (lite): lab-dane.json)
- `feso4Naoh` (CHE gfx/reakcje: chemia)
- `fieldMap` (CHE gfx/naczynia: fizyka)
- `fig-graniastoslup` (klocek: mat_figury.js)
- `fig-reszta` (klocek: mat_figury.js)
- `fiz-coulomb-v01` (CHE model: Prawo Coulomba i linie pola elektrycznego)
- `fiz-elektroskop-v01` (CHE model: Elektroskop — dotyk, indukcja i uziemienie)
- `fiz-elektryzowanie-v01` (CHE model: Elektryzowanie przez tarcie — kto oddaje elektrony?)
- `fiz-ladunek-v01` (CHE model: Bilans ładunku: dotyk, uziemienie, zasada zachowania ładunku, liczba elektronów)
- `fiz-przewodniki-v01` (CHE model: Przewodnik czy izolator? Rozpływ ładunku wzdłuż pręta)
- `fiz02-obwod-v01` (CHE model: Obwód z dwiema żarówkami — szeregowo i równolegle)
- `flame` (CHE gfx/efekty: chemia)
- `flash` (CHE gfx/efekty: chemia)
- `flashcards-deck` (CHE model: Fiszki + ściąga — powtórka)
- `flask` (CHE gfx/naczynia: chemia)
- `flow-egzamin-enhanced` (CHE model: Algorytm egzaminacyjny — interaktywny schemat · v0.06 · 2026-10-01)
- `flow-naming` (CHE model: Jak nazwać kwas — algorytm)
- `foam` (CHE gfx/efekty: chemia)
- `fumes` (CHE gfx/efekty: chemia)
- `funnel` (CHE gfx/naczynia: chemia)
- `gasCollect` (CHE gfx/naczynia: chemia)
- `gasCollection` (CHE gfx/sceny: chemia)
- `gfx-scene-acidMetal` (CHE model: Metal + kwas solny → wodór (próba „pyk!"))
- `gfx-scene-carbonate` (CHE model: Węglan wapnia + kwas → CO₂ (woda wapienna))
- `gfx-scene-conductivity` (CHE model: Przewodzenie prądu: elektrolity i dysocjacja)
- `gfx-scene-dilution` (CHE model: Rozcieńczanie kwasu: „kwas do wody!")
- `gfx-scene-gasCollection` (CHE model: Zbieranie gazu nad wodą)
- `gfx-scene-heating` (CHE model: Ogrzewanie cieczy na trójnogu (palnik Bunsena))
- `gfx-scene-indicator` (CHE model: Wskaźnik kwasowo-zasadowy w roztworze)
- `gfx-scene-indicatorRack` (CHE model: Wskaźnik w siedmiu roztworach (statyw))
- `gfx-scene-metanSpalanie` (CHE model: Spalanie metanu — zlewka odwrócona (H₂O) i woda wapienna (CO₂))
- `gfx-scene-titration` (CHE model: Zobojętnianie: miareczkowanie HCl zasadą NaOH)
- `h2sCuso4` (CHE zlewka (lite): lab-dane.json)
- `h2sH2oUni` (CHE zlewka (lite): lab-dane.json)
- `h2sPbac` (CHE zlewka (lite): lab-dane.json)
- `hclH2oOranz` (CHE zlewka (lite): lab-dane.json)
- `heatConvection` (CHE gfx/efekty: chemia)
- `heatGlow` (CHE gfx/efekty: chemia)
- `heating` (CHE gfx/sceny: chemia)
- `hf-paradox` (CHE model: Paradoks HF — dlaczego słaby)
- `hotplate` (CHE gfx/naczynia: chemia)
- `hyd-cuso4` (CHE gfx/reakcje: chemia)
- `hyd-na2co3` (CHE gfx/reakcje: chemia)
- `hyd-nacl` (CHE gfx/reakcje: chemia)
- `hyd-nh4cl` (CHE gfx/reakcje: chemia)
- `id` (POL: pol-viz.js)
- `indicator` (CHE gfx/sceny: chemia)
- `indicatorRack` (CHE gfx/sceny: chemia)
- `ion-map-v02` (CHE model: Mapa jonów — ładunek, pochodzenie, wykrywanie, sole)
- `ion-vs-diss` (CHE model: Jonizacja vs dysocjacja — różnica)
- `j03-osady-v01` (CHE model: Dwie probówki, dwie sole — czy wytrąci się osad? (tabela R/T/N, barwa osadu, równanie jonowe))
- `k2oH2o` (CHE gfx/reakcje: chemia)
- `kH2o` (CHE gfx/reakcje: chemia)
- `ka-pka-table` (CHE model: Ka, pKa, moc — tabela)
- `kat-rownolegle` (klocek: mat_plaszczyzna.js)
- `kat-trojkat` (klocek: mat_plaszczyzna.js)
- `kat-wielokat` (klocek: mat_plaszczyzna.js)
- `kinetics-v01` (CHE model: Szybkość reakcji: metal + kwas solny (pomiar objętości H₂))
- `kohHcl` (CHE gfx/reakcje: chemia)
- `kohHno3` (CHE gfx/reakcje: chemia)
- `kolo-figury` (klocek: mat_kolo.js)
- `kolo-kawalki` (klocek: mat_kolo.js)
- `kolo-toczenie` (klocek: mat_kolo.js)
- `kw-bufor-v01` (CHE model: Bufor octanowy kontra czysta woda — dodawaj kwas i zasadę)
- `kw-doswiadczenia-v01` (CHE model: Pracownia: doświadczenia z kwasami)
- `kw-reszty-v01` (CHE model: Kwas → reszta kwasowa → sole)
- `kw-szereg-metali-v01` (CHE model: Szereg aktywności: Mg, Zn, Fe, Cu w kwasie solnym)
- `kw-wlasciwosci-v01` (CHE model: Właściwości stężonych kwasów — pokazy)
- `lab-beaker-v102` (CHE model: CHE.LAB — uniwersalna zlewka (pełny panel) · v1.02)
- `lab-library-v001` (CHE model: Biblioteka elementów laboratorium · v1.0)
- `lab-stations-v102` (CHE model: CHE.LAB — stanowiska (zlewka, gaz, chłodnica, palnik, miareczkowanie) · v1.02)
- `label` (CHE gfx/efekty: wspolne)
- `li2oH2o` (CHE gfx/reakcje: chemia)
- `liH2o` (CHE gfx/reakcje: chemia)
- `liquid` (CHE gfx/efekty: chemia)
- `live-cv` (CHE model: LIVE CV chemii — atom → cząsteczka → substancja → reakcja)
- `losuj-kostki` (klocek: mat_liczby.js)
- `meniscus` (CHE gfx/efekty: chemia)
- `metalBurn` (CHE gfx/efekty: chemia)
- `metanSpalanie` (CHE gfx/sceny: chemia)
- `mgH2oHot` (CHE gfx/reakcje: chemia)
- `mgcl2Naoh` (CHE gfx/reakcje: chemia)
- `mgoH2o` (CHE gfx/reakcje: chemia)
- `mgoHcl` (CHE gfx/reakcje: chemia)
- `mind-map` (CHE model: Mapy myśli — MASTER · wybierz temat)
- `mnso4Naoh` (CHE gfx/reakcje: chemia)
- `molTank` (CHE gfx/naczynia: chemia)
- `molecule-2d` (CHE model: Cząsteczka 2D — wiązania, kąty i wolne pary)
- `molecule-cv` (CHE model: CV cząsteczki — wspólny model CHE.MOLECULE)
- `molecule-electrons` (CHE model: Elektrony i podpowłoki — wspólny model CHE.MOLECULE)
- `molecule-orbitals` (CHE model: Orbitalne pudełka — obsada elektronowa)
- `molecule3d-merged` (CHE model: Model 3D cząsteczek — scalony model + geometria + klik atomu)
- `n01-doswiadczenia-v01` (CHE model: Pracownia: doświadczenia z tlenkami)
- `n01-konstruktor-v01` (CHE model: Konstruktor wzoru tlenku (W–K–S–K) i sprawdzanie wzoru)
- `n01-reaktor-v01` (CHE model: Co powstanie? Tlenek + woda / kwas / zasada — przewiduj, potem sprawdź)
- `n01-spalanie-v01` (CHE model: Otrzymywanie tlenków: spalanie pierwiastków i paliw)
- `n01-tlenki-v01` (CHE model: Tlenek — trzy pytania: charakter, woda, kwas / zasada)
- `n01-trend-v01` (CHE model: Trend charakteru tlenków: w okresie i wg stopnia utlenienia)
- `n05-doswiadczenia-v01` (CHE model: Pracownia: doświadczenia z wodorkami)
- `na2co3Hcl` (CHE gfx/reakcje: chemia)
- `na2oH2o` (CHE gfx/reakcje: chemia)
- `naclH2so4` (CHE zlewka (lite): lab-dane.json)
- `nahH2o` (CHE zlewka (lite): lab-dane.json)
- `naming-table` (CHE model: Wzór → nazwa → reszta → sól → moc)
- `naohCo2` (CHE gfx/reakcje: chemia)
- `naohHno3` (CHE gfx/reakcje: chemia)
- `naw-dopelnij` (klocek: mat_nawiasy.js)
- `naw-kwadrat` (klocek: mat_nawiasy.js)
- `naw-prostokat` (klocek: mat_nawiasy.js)
- `naw-roznica` (klocek: mat_nawiasy.js)
- `neutralization` (CHE model: Równania jonowe — cząsteczkowe, jonowe pełne, jonowe skrócone)
- `nh3H2oPhp` (CHE zlewka (lite): lab-dane.json)
- `nh3Hcl` (CHE zlewka (lite): lab-dane.json)
- `nh4clCaoh2` (CHE zlewka (lite): lab-dane.json)
- `nh4clNaoh` (CHE gfx/reakcje: chemia)
- `niso4Naoh` (CHE gfx/reakcje: chemia)
- `nwd-plytki` (klocek: mat_ulamki.js)
- `obtaining-hcl-steps` (CHE model: Otrzymywanie kwasu solnego — etapy)
- `obtaining-three` (CHE model: Trzy drogi otrzymywania kwasów)
- `os-skok` (klocek: mat_praktyka.js)
- `os-zaokr` (klocek: mat_praktyka.js)
- `p4o10H2o` (CHE gfx/reakcje: chemia)
- `pHmeter` (CHE gfx/naczynia: chemia)
- `pHscale` (CHE gfx/naczynia: chemia)
- `paper` (CHE gfx/naczynia: fizyka)
- `pbno32Naoh` (CHE gfx/reakcje: chemia)
- `pendulum` (CHE gfx/naczynia: fizyka)
- `periodic-54` (CHE model: Układ okresowy — pierwiastki 1–54, modele atomów, tlenki; **tryby F06** (rozszerzenia.js §9): okres i grupa, blok s/p/d, e⁻ walencyjne, promień kowalencyjny, I energia jonizacji, karta „adres → elektrony → przewidywanie”; stan testowy `host._st.set(symbol, tryb)`)
- `petri` (CHE gfx/naczynia: chemia)
- `ph-ladder` (CHE model: Obliczanie pH — od stężenia do pH)
- `pier-kwadrat` (klocek: mat_liczby.js)
- `pipette` (CHE gfx/naczynia: chemia)
- `pit-dowod` (klocek: mat_pitagoras.js)
- `pit-kwadraty` (klocek: mat_pitagoras.js)
- `pit-polowki` (klocek: mat_pitagoras.js)
- `pit-znajdz` (klocek: mat_pitagoras.js)
- `plomien` (klocek: plomien.js)
- `plume` (CHE gfx/efekty: chemia)
- `pole-wzory` (klocek: mat_bryly.js)
- `pop` (CHE gfx/efekty: chemia)
- `pot-dzialania` (klocek: mat_liczby.js)
- `precipitate` (CHE gfx/efekty: chemia)
- `proc-punkty` (klocek: mat_procenty.js)
- `proc-setka` (klocek: mat_procenty.js)
- `proc-zmiany` (klocek: mat_procenty.js)
- `prop-test` (klocek: mat_liczby.js)
- `r03-krzyz-v01` (CHE model: Reguła krzyżowa — mieszanie roztworów: krzyż, huśtawka mas, części → gramy, kontrola bilansem)
- `reaction` (CHE model: Reakcja)
- `reakcje-kwasu-v03` (CHE model: Reakcje kwasów — zlewka modułowa · CHE.LAB v1.02)
- `ringMark` (CHE gfx/efekty: chemia)
- `ripples` (CHE gfx/efekty: chemia)
- `roundFlask` (CHE gfx/naczynia: chemia)
- `row-brak` (klocek: mat_rownania.js)
- `row-pasek` (klocek: mat_rownania.js)
- `row-ruch` (klocek: mat_rownania.js)
- `row-waga` (klocek: mat_rownania.js)
- `rownania-jonowe-v01` (CHE model: Równania jonowe — wszystkie reakcje z silnika)
- `rzym-buduj` (klocek: mat_praktyka.js)
- `safety` (CHE model: Bezpieczeństwo — pierwsza pomoc i zasady)
- `scale` (CHE gfx/efekty: wspolne)
- `schlieren` (CHE gfx/efekty: chemia)
- `sio2Naoh` (CHE gfx/reakcje: chemia)
- `so2H2o` (CHE gfx/reakcje: chemia)
- `so2Naoh` (CHE gfx/reakcje: chemia)
- `so3H2o` (CHE gfx/reakcje: chemia)
- `so3Naoh` (CHE gfx/reakcje: chemia)
- `solids` (CHE gfx/efekty: chemia)
- `sparks` (CHE gfx/efekty: wspolne)
- `species-v01` (CHE model: Formy kwasu a pH — diagram rozkładu · v0.01)
- `spiritLamp` (CHE gfx/naczynia: chemia)
- `splash` (CHE gfx/efekty: chemia)
- `splint` (CHE gfx/efekty: chemia)
- `sred-poziom` (klocek: mat_liczby.js)
- `stage` (CHE gfx/naczynia: wspolne)
- `stand` (CHE gfx/naczynia: chemia)
- `steam` (CHE gfx/efekty: chemia)
- `stech-kalkulator-v01` (CHE model: Kalkulator stechiometryczny — masa, mole, objętość gazu, odczynnik limitujący)
- `stirBar` (CHE gfx/efekty: chemia)
- `stopper` (CHE gfx/efekty: wspolne)
- `substance` (CHE model: Substancja)
- `sym-odbicie` (klocek: mat_symetrie.js)
- `sym-osie` (klocek: mat_symetrie.js)
- `sym-rowno` (klocek: mat_symetrie.js)
- `tabela-rozpuszczalnosci-v01` (CHE model: Tabela rozpuszczalności (20 °C))
- `tap` (CHE gfx/efekty: wspolne)
- `testTube` (CHE gfx/naczynia: chemia)
- `thermometer` (CHE gfx/naczynia: chemia)
- `timeline` (CHE model: Historia pojęcia kwasu — 5 scen)
- `titration` (CHE gfx/sceny: chemia)
- `tripod` (CHE gfx/naczynia: chemia)
- `tubeRack` (CHE gfx/naczynia: chemia)
- `turbidity` (CHE gfx/efekty: chemia)
- `ulam-pole` (klocek: mat_ulamki.js)
- `uz-kolumny` (klocek: mat_uzasadnij.js)
- `uz-ocen` (klocek: mat_uzasadnij.js)
- `volFlask` (CHE gfx/naczynia: chemia)
- `watchGlass` (CHE gfx/naczynia: chemia)
- `wsp-odcinek` (klocek: mat_plaszczyzna.js)
- `wyr-plytki` (klocek: mat_wyrazenia.js)
- `wyr-wzorek` (klocek: mat_wyrazenia.js)
- `zad-tlumacz` (klocek: mat_tekstowe.js)
- `zl-drzewo` (klocek: mat_zliczanie.js)
- `zl-kod` (klocek: mat_zliczanie.js)
- `zl-pary` (klocek: mat_zliczanie.js)
- `zlewkaOdwrocona` (CHE gfx/naczynia: chemia)
- `znoHcl` (CHE gfx/reakcje: chemia)
- `znoNaohAq` (CHE gfx/reakcje: chemia)
- `znoh2Hcl` (CHE gfx/reakcje: chemia)
- `znoh2Naoh` (CHE gfx/reakcje: chemia)
- `znso4Naoh` (CHE gfx/reakcje: chemia)

## 5. Pełna tabela — wszystkie wizualizacje

| Identyfikator | Biblioteka | Użycia | Lekcje |
|---|---|---|---|
| `acid-calculator` | CHE model | 0 | — |
| `acid-game` | CHE model | 0 | — |
| `acid-rain-v01` | CHE model | 1 | N04 ×1 |
| `acid-table` | CHE model | 0 | — |
| `acidMetal` | CHE gfx/sceny | 0 | — |
| `agno3Naoh` | CHE gfx/reakcje | 0 | — |
| `al2o3Hcl` | CHE gfx/reakcje | 0 | — |
| `al2o3NaohAq` | CHE gfx/reakcje | 0 | — |
| `alcl3Naoh` | CHE gfx/reakcje | 0 | — |
| `aloh3Naoh` | CHE gfx/reakcje | 0 | — |
| `anchor` | CHE gfx/naczynia | 0 | — |
| `ang-apostrof` | klocek | 1 | ANG.01.L008.rzeczownik ×1 |
| `ang-bierna` | klocek | 1 | ANG.01.L013.strona_bierna ×1 |
| `ang-czestosc` | klocek | 1 | ANG.01.L011.przyslowek ×1 |
| `ang-email` | klocek | 2 | ANG.01.E01.probny_e8_2026_12 ×1, ANG.01.L026.pisanie_email_i_list ×1 |
| `ang-lodowka` | klocek | 1 | ANG.01.L025.there_is_are_some_any_no ×1 |
| `ang-mnoga` | klocek | 1 | ANG.01.L008.rzeczownik ×1 |
| `ang-osoby` | klocek | 1 | ANG.01.L012.zaimki ×1 |
| `ang-porownanie` | klocek | 1 | ANG.01.L010.przymiotniki ×1 |
| `ang-przedimek` | klocek | 1 | ANG.01.L009.przedimki ×1 |
| `ang-przyimki` | klocek | 2 | ANG.01.L023.przyimki_czasu_i_miejsca ×2 |
| `ang-punkty` | klocek | 1 | ANG.01.L026.pisanie_email_i_list ×1 |
| `ang-sklejanie` | klocek | 1 | ANG.01.L015.zdania_wzgledne ×1 |
| `ang-stopnie` | klocek | 1 | ANG.01.L010.przymiotniki ×1 |
| `ang-strzalki` | klocek | 1 | ANG.01.L012.zaimki ×1 |
| `ang-transformacje` | klocek | 1 | ANG.01.E01.probny_e8_2026_12 ×1 |
| `ang-warunki` | klocek | 1 | ANG.01.L014.zdania_warunkowe ×1 |
| `ang-wersje` | klocek | 2 | ANG.01.L028.wzory_e-maili ×1, ANG.01.L029.wzory_wpisow_na_blogu ×1 |
| `ang-wybor` | klocek | 22 | ANG.01.L008.rzeczownik ×2, ANG.01.L009.przedimki ×2, ANG.01.L010.przymiotniki ×2, ANG.01.L011.przyslowek ×2, ANG.01.L012.zaimki ×3, ANG.01.L013.strona_bierna ×2, ANG.01.L014.zdania_warunkowe ×2, ANG.01.L015.zdania_wzgledne ×2, ANG.01.L023.przyimki_czasu_i_miejsca ×3, ANG.01.L025.there_is_are_some_any_no ×2 |
| `bacl2Na2so4` | CHE gfx/reakcje | 0 | — |
| `balance` | CHE gfx/naczynia | 0 | — |
| `baoH2o` | CHE gfx/reakcje | 0 | — |
| `baoh2Co2` | CHE gfx/reakcje | 0 | — |
| `baoh2H2so4` | CHE gfx/reakcje | 0 | — |
| `beaker` | CHE gfx/naczynia | 0 | — |
| `beaker-prediction-enhanced` | CHE model | 0 | — |
| `bilans-rownania` | klocek | 5 | C1c_wodorki_typy_reakcji ×1, C3 ×1, F17 ×1, LKO_ORG05_kwasy ×1, LKO_ORG06_estry ×1 |
| `bilans-spalania` | klocek | 1 | LKO_ORG01_alkany ×1 |
| `bryla-ostroslup` | klocek | 0 | — |
| `bryla-siatka` | klocek | 0 | — |
| `bubbles` | CHE gfx/efekty | 0 | — |
| `bufor` | klocek | 1 | N04 ×1 |
| `burette` | CHE gfx/naczynia | 0 | — |
| `burner` | CHE gfx/naczynia | 0 | — |
| `caH2o` | CHE gfx/reakcje | 0 | — |
| `cacl2Na2co3` | CHE gfx/reakcje | 0 | — |
| `cacl2Naoh` | CHE gfx/reakcje | 0 | — |
| `cah2H2o` | CHE zlewka (lite) | 0 | — |
| `caoH2o` | CHE gfx/reakcje | 0 | — |
| `caoHcl` | CHE gfx/reakcje | 0 | — |
| `caoh2Hcl` | CHE gfx/reakcje | 0 | — |
| `caoh2Na2co3` | CHE gfx/reakcje | 0 | — |
| `carbonate` | CHE gfx/sceny | 0 | — |
| `carboxyl` | CHE model | 0 | — |
| `chain-scn` | CHE model | 0 | — |
| `chargeBar` | CHE gfx/naczynia | 0 | — |
| `chargedRod` | CHE gfx/naczynia | 0 | — |
| `che-spojnosc-v01` | CHE model | 0 | — |
| `che-test-silnika-v01` | CHE model | 0 | — |
| `chem-profile10` | CHE model | 0 | — |
| `co2H2o` | CHE gfx/reakcje | 0 | — |
| `compound-cards` | CHE model | 0 | — |
| `condensation` | CHE gfx/efekty | 0 | — |
| `conductivity` | CHE gfx/naczynia | 0 | — |
| `conj-pairs` | CHE model | 0 | — |
| `cooler` | CHE gfx/naczynia | 0 | — |
| `crucible` | CHE gfx/naczynia | 0 | — |
| `cucl2Naoh` | CHE gfx/reakcje | 0 | — |
| `cuoh2H2so4` | CHE gfx/reakcje | 0 | — |
| `cuoh2Hcl` | CHE gfx/reakcje | 0 | — |
| `cuoh2Heat` | CHE gfx/reakcje | 0 | — |
| `cuso4Hydrate` | CHE gfx/reakcje | 0 | — |
| `cykl-miedzi` | klocek | 1 | LKO_METALE_szereg_jonowe_otrzymywanie ×1 |
| `cykl-miesiaczkowy` | BIO | 2 | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| `cylinder` | CHE gfx/naczynia | 0 | — |
| `czasteczki-3d` | klocek | 2 | F02 ×1, N02 ×1 |
| `czyt-dane` | klocek | 1 | POL.04.D03.wnioskowanie_i_laczenie_informacji ×1 |
| `czyt-dowod` | klocek | 1 | POL.04.D01.czytanie_ze_zrozumieniem ×1 |
| `czyt-luki` | klocek | 1 | POL.04.D10.streszczenie_i_przeksztalcanie ×1 |
| `czyt-skrot` | klocek | 1 | POL.04.D10.streszczenie_i_przeksztalcanie ×1 |
| `destylacja` | klocek | 1 | F03 ×1 |
| `detektor-tlenku` | klocek | 1 | N02 ×1 |
| `diagram-bohra` | klocek | 5 | C1c_konfiguracje_elektronowe ×1, F04 ×1, F06 ×1, REV03 ×2 |
| `dilution` | CHE gfx/sceny | 0 | — |
| `discharge` | CHE gfx/efekty | 0 | — |
| `diss-three-levels` | CHE model | 0 | — |
| `dobor-naturalny` | BIO | 2 | BIO.03.L031.jak_dziala_dobor_naturalny_i ×1, BIO.03.L032.powtorka_ewolucji ×1 |
| `doswiadczenie` | klocek | 4 | C1c_kwasy_zasady_sole ×1, C4 ×2, X04 ×1 |
| `drabina` | BIO | 2 | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| `droga-pokarmu` | BIO | 2 | BIO.02.B2b.uklad_pokarmowy ×1, BIO.07.U03.uklad_pokarmowy_i_odzywianie ×1 |
| `droga-zarodka` | BIO | 2 | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| `dropFunnel` | CHE gfx/naczynia | 0 | — |
| `dropMix` | CHE gfx/efekty | 0 | — |
| `dropper` | CHE gfx/naczynia | 0 | — |
| `dysocjacja-vs-jonizacja` | klocek | 2 | J03 ×1, N04 ×1 |
| `dzial-klik` | klocek | 0 | — |
| `electroscope` | CHE gfx/naczynia | 0 | — |
| `elektroliza-wody` | klocek | 1 | REV03 ×1 |
| `elektroskop` | klocek | 3 | FIZ01 ×3 |
| `elektryzowanie` | klocek | 3 | FIZ01 ×3 |
| `endosymbioza` | BIO | 1 | BIO.01.L001A.dodatek_ambitny_od_komorki_do ×1 |
| `energia-glukozy` | BIO | 2 | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L007.oddychanie_komorkowe_skad_komorka_bierze ×1 |
| `energia-materia` | BIO | 2 | BIO.04.L040.czym_jest_ekosystem_i_jakie ×1, BIO.04.L044.powtorka_ekologii ×1 |
| `energy-profile` | CHE model | 0 | — |
| `env-balance` | CHE model | 0 | — |
| `enzym-warunki` | BIO | 1 | BIO.07.U03.uklad_pokarmowy_i_odzywianie ×1 |
| `equilibrium` | CHE model | 0 | — |
| `estryfikacja` | klocek | 1 | LKO_ORG06_estry ×1 |
| `etapy-zycia` | BIO | 1 | BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| `eutrofizacja` | BIO | 1 | BIO.04.L043.jak_czlowiek_wplywa_na_srodowisko ×1 |
| `evapDish` | CHE gfx/naczynia | 0 | — |
| `explosion` | CHE gfx/efekty | 0 | — |
| `f01-doswiadczenia-v01` | CHE pracownia (lite) | 1 | F01 ×1 |
| `f01FeS` | CHE zlewka (lite) | 0 | — |
| `f01Mg` | CHE zlewka (lite) | 0 | — |
| `f01Odparowanie` | CHE zlewka (lite) | 0 | — |
| `f01SodaOcet` | CHE zlewka (lite) | 0 | — |
| `f01SolWoda` | CHE zlewka (lite) | 0 | — |
| `f01WodaWapienna` | CHE zlewka (lite) | 0 | — |
| `f03-rozdzielanie-v01` | CHE pracownia (lite) | 1 | F03 ×1 |
| `f03KredaWoda` | CHE zlewka (lite) | 0 | — |
| `f03PiasekWoda` | CHE zlewka (lite) | 0 | — |
| `f05-izotopy-v01` | CHE model | 0 | — |
| `f06-doswiadczenia-v01` | CHE pracownia (lite) | 0 | — |
| `f06Br2Ki` | CHE zlewka (lite) | 0 | — |
| `f06Cl2Kbr` | CHE zlewka (lite) | 0 | — |
| `f06Cl2Ki` | CHE zlewka (lite) | 0 | — |
| `f06I2Kbr` | CHE zlewka (lite) | 0 | — |
| `f09-trzy-liczby-v01` | CHE model | 0 | — |
| `f10-energia-h2-v01` | CHE model | 0 | — |
| `f15-dipol-v01` | CHE model | 0 | — |
| `f17-bilans-v01` | CHE model | 0 | — |
| `fe2o3H2so4` | CHE gfx/reakcje | 0 | — |
| `fe2o3Hcl` | CHE gfx/reakcje | 0 | — |
| `feoh2O2` | CHE gfx/reakcje | 0 | — |
| `feoh3Hcl` | CHE gfx/reakcje | 0 | — |
| `fesHcl` | CHE zlewka (lite) | 0 | — |
| `feso4Naoh` | CHE gfx/reakcje | 0 | — |
| `fieldMap` | CHE gfx/naczynia | 0 | — |
| `fig-graniastoslup` | klocek | 0 | — |
| `fig-reszta` | klocek | 0 | — |
| `fiz-coulomb-v01` | CHE model | 0 | — |
| `fiz-elektroskop-v01` | CHE model | 0 | — |
| `fiz-elektryzowanie-v01` | CHE model | 0 | — |
| `fiz-ladunek-v01` | CHE model | 0 | — |
| `fiz-przewodniki-v01` | CHE model | 0 | — |
| `fiz02-obwod-v01` | CHE model | 0 | — |
| `flame` | CHE gfx/efekty | 0 | — |
| `flash` | CHE gfx/efekty | 0 | — |
| `flashcards-deck` | CHE model | 0 | — |
| `flask` | CHE gfx/naczynia | 0 | — |
| `flow-egzamin-enhanced` | CHE model | 0 | — |
| `flow-naming` | CHE model | 0 | — |
| `foam` | CHE gfx/efekty | 0 | — |
| `fotosynteza-oddychanie` | BIO | 4 | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L006.fotosynteza_skad_roslina_bierze_materie ×1, BIO.01.L007.oddychanie_komorkowe_skad_komorka_bierze ×1, BIO.06.L091.atp_jak_komorka_magazynuje_energie ×1 |
| `fumes` | CHE gfx/efekty | 0 | — |
| `funnel` | CHE gfx/naczynia | 0 | — |
| `gasCollect` | CHE gfx/naczynia | 0 | — |
| `gasCollection` | CHE gfx/sceny | 0 | — |
| `gdzie-dna` | BIO | 1 | BIO.02.L010.dna_od_zera ×1 |
| `gfx-scene-acidMetal` | CHE model | 0 | — |
| `gfx-scene-carbonate` | CHE model | 0 | — |
| `gfx-scene-conductivity` | CHE model | 0 | — |
| `gfx-scene-dilution` | CHE model | 0 | — |
| `gfx-scene-gasCollection` | CHE model | 0 | — |
| `gfx-scene-heating` | CHE model | 0 | — |
| `gfx-scene-indicator` | CHE model | 0 | — |
| `gfx-scene-indicatorRack` | CHE model | 0 | — |
| `gfx-scene-metanSpalanie` | CHE model | 0 | — |
| `gfx-scene-titration` | CHE model | 0 | — |
| `glukoza-wykres` | BIO | 4 | BIO.02.B2e.uklad_dokrewny ×1, BIO.02.B2g.homeostaza ×1, BIO.07.H01.homeostaza ×1, BIO.07.U10.uklad_dokrewny ×1 |
| `gra-klasyfikacja` | klocek | 2 | C1c_kwasy_zasady_sole ×1, N04 ×1 |
| `gruczoly-mapa` | BIO | 2 | BIO.02.B2e.uklad_dokrewny ×1, BIO.07.U10.uklad_dokrewny ×1 |
| `h2sCuso4` | CHE zlewka (lite) | 0 | — |
| `h2sH2oUni` | CHE zlewka (lite) | 0 | — |
| `h2sPbac` | CHE zlewka (lite) | 0 | — |
| `hardy-weinberg` | BIO | 1 | BIO.06.L090.extra_olimpijska ×1 |
| `haworth` | klocek | 1 | LKO_ORG07_cukry ×1 |
| `hclH2oOranz` | CHE zlewka (lite) | 0 | — |
| `heatConvection` | CHE gfx/efekty | 0 | — |
| `heatGlow` | CHE gfx/efekty | 0 | — |
| `heating` | CHE gfx/sceny | 0 | — |
| `helisa` | BIO | 2 | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| `hf-paradox` | CHE model | 0 | — |
| `homeostaza` | BIO | 1 | BIO.01.L002.powtorka_czlowiek ×1 |
| `hotplate` | CHE gfx/naczynia | 0 | — |
| `hyd-cuso4` | CHE gfx/reakcje | 0 | — |
| `hyd-na2co3` | CHE gfx/reakcje | 0 | — |
| `hyd-nacl` | CHE gfx/reakcje | 0 | — |
| `hyd-nh4cl` | CHE gfx/reakcje | 0 | — |
| `id` | POL | 0 | — |
| `indicator` | CHE gfx/sceny | 0 | — |
| `indicatorRack` | CHE gfx/sceny | 0 | — |
| `ion-map-v02` | CHE model | 0 | — |
| `ion-vs-diss` | CHE model | 0 | — |
| `izotopy` | klocek | 2 | C1c_masy_sklad_procentowy ×1, F05 ×1 |
| `j03-osady-v01` | CHE model | 0 | — |
| `k2oH2o` | CHE gfx/reakcje | 0 | — |
| `kH2o` | CHE gfx/reakcje | 0 | — |
| `ka-pka-table` | CHE model | 0 | — |
| `kalkulator-mola` | klocek | 2 | C2m_mol_masa_molowa ×1, LKO_ORG08_mol_gazy ×1 |
| `karta-bhp` | klocek | 19 | C1c_kwasy_zasady_sole ×1, C2w_wzor_elementarny_rzeczywisty ×1, C4 ×1, F01 ×1, F02 ×1, F03 ×1, F06 ×1, J03 ×1, LKO_ORG01_alkany ×1, LKO_ORG02_alkeny ×1, LKO_ORG03_alkohole ×1, LKO_ORG04_glicerol ×1, LKO_ORG05_kwasy ×1, LKO_ORG06_estry ×1, LKO_ORG07_cukry ×1, LKO_ORG08_mol_gazy ×1, N01 ×1, N04 ×1, X04 ×1 |
| `kat-rownolegle` | klocek | 0 | — |
| `kat-trojkat` | klocek | 0 | — |
| `kat-wielokat` | klocek | 0 | — |
| `kinetics-v01` | CHE model | 0 | — |
| `klonowanie-genu` | BIO | 1 | BIO.02.L022.biotechnologia_i_inzynieria_genetyczna ×1 |
| `klucz-kregowce` | BIO | 1 | BIO.00.REV02.roznorodnosc_zycia ×1 |
| `kod-genetyczny` | BIO | 4 | BIO.02.L011.jak_dna_przechowuje_informacje ×1, BIO.02.L020.czym_sa_mutacje_i_jakie ×1, BIO.02.L021.powtorka_genetyki ×1, BIO.06.L090.extra_olimpijska ×1 |
| `kohHcl` | CHE gfx/reakcje | 0 | — |
| `kohHno3` | CHE gfx/reakcje | 0 | — |
| `kolo-figury` | klocek | 0 | — |
| `kolo-kawalki` | klocek | 0 | — |
| `kolo-toczenie` | klocek | 0 | — |
| `komorka-nakladki` | BIO | 2 | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1 |
| `konczyny-homologiczne` | BIO | 2 | BIO.03.L030.czym_jest_ewolucja_i_jakie ×1, BIO.03.L032.powtorka_ewolucji ×1 |
| `konfiguracje` | klocek | 1 | C1c_konfiguracje_elektronowe ×1 |
| `konstruktor-tlenku` | klocek | 1 | N02 ×1 |
| `kontrola-podzialow` | BIO | 2 | BIO.01.L009.podzial_komorki_wzrost_regeneracja_i ×1, BIO.02.L016.co_sie_dzieje_gdy_podzialy ×1 |
| `kosmek-jelitowy` | BIO | 2 | BIO.02.B2b.uklad_pokarmowy ×1, BIO.07.U03.uklad_pokarmowy_i_odzywianie ×1 |
| `krazenie-obiegi` | BIO | 2 | BIO.02.B10.powtorka_uklady_czlowieka ×1, BIO.07.U04.krazenie_krew_odpornosc ×1 |
| `krzywe-rozpuszczalnosci` | klocek | 5 | LKO_KRZYWE_krzywe_rozpuszczalnosci ×4, REV03 ×1 |
| `krzyzowka-mendla` | klocek | 3 | BIO.01.B1b.krzyzowki_mendel ×2, BIO.02.L017.jak_przewidywac_dziedziczenie_jednej_cechy ×1 |
| `kule-ladunek` | klocek | 3 | FIZ01 ×3 |
| `kw-bufor-v01` | CHE model | 0 | — |
| `kw-doswiadczenia-v01` | CHE model | 0 | — |
| `kw-dysocjacja-v01` | CHE model | 1 | N04 ×1 |
| `kw-reszty-v01` | CHE model | 0 | — |
| `kw-szereg-metali-v01` | CHE model | 0 | — |
| `kw-wlasciwosci-v01` | CHE model | 0 | — |
| `kwasy-reszty` | klocek | 2 | N04 ×1, N05 ×1 |
| `kwasy-rozcienczanie` | klocek | 1 | N04 ×1 |
| `lab-beaker-v102` | CHE model | 0 | — |
| `lab-library-v001` | CHE model | 0 | — |
| `lab-stations-v102` | CHE model | 0 | — |
| `label` | CHE gfx/efekty | 0 | — |
| `lancuch` | BIO | 5 | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1, BIO.01.L004.organizacja_budowy_organizmu_od_komorki ×1, BIO.02.L010.dna_od_zera ×1, BIO.02.L015.mejoza ×1 |
| `lancuch-poziomow` | klocek | 1 | F01 ×1 |
| `lancuch-przemian` | klocek | 4 | N02 ×3, N05 ×1 |
| `lek-motyw` | klocek | 2 | POL.04.D11.lektura_jako_dowod ×1, POL.05.K00.lektury_vii_viii_karty ×1 |
| `lek-os` | klocek | 12 | POL.05.K03.switezianka_reduta_ordona ×2, POL.05.K04.dziady_cz_ii ×1, POL.05.K05.pan_tadeusz ×1, POL.05.K06.zemsta ×1, POL.05.K07.balladyna ×1, POL.05.K08.opowiesc_wigilijna ×1, POL.05.K09.maly_ksiaze ×1, POL.05.K10.latarnik_quo_vadis ×2, POL.05.K11.syzyfowe_prace ×1, POL.05.K13.kamienie_na_szaniec ×1 |
| `lek-scena` | klocek | 1 | POL.04.D11.lektura_jako_dowod ×1 |
| `li2oH2o` | CHE gfx/reakcje | 0 | — |
| `liH2o` | CHE gfx/reakcje | 0 | — |
| `linie-pola` | klocek | 1 | FIZ01 ×1 |
| `liquid` | CHE gfx/efekty | 0 | — |
| `live-cv` | CHE model | 0 | — |
| `losuj-kostki` | klocek | 0 | — |
| `losuj-potomstwo` | klocek | 1 | BIO.02.L017.jak_przewidywac_dziedziczenie_jednej_cechy ×1 |
| `lozysko-wymiana` | BIO | 2 | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| `luk-odruchowy` | BIO | 2 | BIO.02.B2d.uklad_nerwowy_zmysly ×1, BIO.07.U08.uklad_nerwowy_i_zmysly ×1 |
| `mapa-jonow` | klocek | 1 | N05 ×1 |
| `mapa-mysli` | klocek | 1 | F01 ×1 |
| `meniscus` | CHE gfx/efekty | 0 | — |
| `metalBurn` | CHE gfx/efekty | 0 | — |
| `metanSpalanie` | CHE gfx/sceny | 0 | — |
| `mgH2oHot` | CHE gfx/reakcje | 0 | — |
| `mgcl2Naoh` | CHE gfx/reakcje | 0 | — |
| `mgoH2o` | CHE gfx/reakcje | 0 | — |
| `mgoHcl` | CHE gfx/reakcje | 0 | — |
| `miareczkowanie-biureta` | klocek | 1 | N04 ×1 |
| `mikroskop-model` | BIO | 3 | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1, BIO.01.L008.mikroskop_jak_obserwowac_komorke_a ×1 |
| `mind-map` | CHE model | 0 | — |
| `mnso4Naoh` | CHE gfx/reakcje | 0 | — |
| `mol-gazu` | klocek | 1 | LKO_ORG08_mol_gazy ×1 |
| `molTank` | CHE gfx/naczynia | 0 | — |
| `molecule-2d` | CHE model | 0 | — |
| `molecule-cv` | CHE model | 0 | — |
| `molecule-electrons` | CHE model | 0 | — |
| `molecule-orbitals` | CHE model | 0 | — |
| `molecule3d-merged` | CHE model | 0 | — |
| `n01-doswiadczenia-v01` | CHE model | 0 | — |
| `n01-konstruktor-v01` | CHE model | 0 | — |
| `n01-reaktor-v01` | CHE model | 0 | — |
| `n01-spalanie-v01` | CHE model | 0 | — |
| `n01-tlenki-v01` | CHE model | 0 | — |
| `n01-trend-v01` | CHE model | 0 | — |
| `n02-doswiadczenia-v01` | CHE model | 1 | N03 ×1 |
| `n02-dysocjacja-v01` | CHE model | 1 | N03 ×1 |
| `n02-otrzymywanie-v01` | CHE model | 1 | N03 ×1 |
| `n02-przeglad-v01` | CHE model | 1 | N03 ×1 |
| `n02-reaktor-v01` | CHE model | 1 | N03 ×1 |
| `n02-stracanie-v01` | CHE model | 1 | N03 ×1 |
| `n02-wzory-v01` | CHE model | 1 | N03 ×1 |
| `n02-zobojetnianie-v01` | CHE model | 1 | N03 ×1 |
| `n05-doswiadczenia-v01` | CHE model | 0 | — |
| `n05-trendy-v01` | CHE model | 1 | C1c_wodorki_typy_reakcji ×1 |
| `n05-wodorki-v01` | CHE model | 1 | C1c_wodorki_typy_reakcji ×1 |
| `na2co3Hcl` | CHE gfx/reakcje | 0 | — |
| `na2oH2o` | CHE gfx/reakcje | 0 | — |
| `naclH2so4` | CHE zlewka (lite) | 0 | — |
| `nadmiar-substratu` | klocek | 1 | R07 ×1 |
| `nahH2o` | CHE zlewka (lite) | 0 | — |
| `naming-table` | CHE model | 0 | — |
| `naohCo2` | CHE gfx/reakcje | 0 | — |
| `naohHno3` | CHE gfx/reakcje | 0 | — |
| `naw-dopelnij` | klocek | 0 | — |
| `naw-kwadrat` | klocek | 0 | — |
| `naw-prostokat` | klocek | 0 | — |
| `naw-roznica` | klocek | 0 | — |
| `nefron` | BIO | 2 | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.07.U06.oddychanie_i_wydalanie ×1 |
| `neutralization` | CHE model | 0 | — |
| `nh3H2oPhp` | CHE zlewka (lite) | 0 | — |
| `nh3Hcl` | CHE zlewka (lite) | 0 | — |
| `nh4clCaoh2` | CHE zlewka (lite) | 0 | — |
| `nh4clNaoh` | CHE gfx/reakcje | 0 | — |
| `niso4Naoh` | CHE gfx/reakcje | 0 | — |
| `nukleotyd` | BIO | 2 | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| `nwd-plytki` | klocek | 0 | — |
| `objetosci-gazow` | klocek | 1 | LKO_ORG08_mol_gazy ×1 |
| `obtaining-hcl-steps` | CHE model | 0 | — |
| `obtaining-three` | CHE model | 0 | — |
| `od-organizmu-do-genu` | BIO | 1 | BIO.02.L010.dna_od_zera ×1 |
| `oko-akomodacja` | BIO | 1 | BIO.07.U08.uklad_nerwowy_i_zmysly ×1 |
| `os-skok` | klocek | 0 | — |
| `os-zaokr` | klocek | 0 | — |
| `osady-dwie-sole` | klocek | 1 | J03 ×1 |
| `p4o10H2o` | CHE gfx/reakcje | 0 | — |
| `pHmeter` | CHE gfx/naczynia | 0 | — |
| `pHscale` | CHE gfx/naczynia | 0 | — |
| `palenie` | klocek | 1 | N02 ×1 |
| `palnik-gazowy` | klocek | 3 | LKO_ORG01_alkany ×1, N01 ×1, N02 ×1 |
| `palniki` | klocek | 2 | F07 ×1, P01 ×1 |
| `paper` | CHE gfx/naczynia | 0 | — |
| `pary-zasad` | BIO | 2 | BIO.02.L010.dna_od_zera ×1, BIO.02.L011.jak_dna_przechowuje_informacje ×1 |
| `pbno32Naoh` | CHE gfx/reakcje | 0 | — |
| `pendulum` | CHE gfx/naczynia | 0 | — |
| `peptyd` | klocek | 1 | LKO_ORG10_bialka ×1 |
| `periodic-54` | CHE model | 0 | — |
| `petla-regulacji` | klocek | 3 | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.02.B2e.uklad_dokrewny ×1, BIO.02.B2g.homeostaza ×1 |
| `petri` | CHE gfx/naczynia | 0 | — |
| `ph-indicators-v03` | CHE model | 2 | N03 ×1, N04 ×1 |
| `ph-ladder` | CHE model | 0 | — |
| `pier-kwadrat` | klocek | 0 | — |
| `pipette` | CHE gfx/naczynia | 0 | — |
| `pis-elementy` | klocek | 1 | POL.04.D09.krotkie_formy_uzytkowe ×1 |
| `pis-korekta` | klocek | 3 | POL.04.D12.kontrola_jezyka_i_zapisu ×3 |
| `pis-model` | klocek | 2 | POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1 |
| `pis-ocena` | klocek | 12 | POL.04.D01.czytanie_ze_zrozumieniem ×1, POL.04.D02.fakt_opinia_teza_argument_wniosek ×3, POL.04.D03.wnioskowanie_i_laczenie_informacji ×1, POL.04.D04.odpowiedz_pelna_i_uzasadnienie ×1, POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1, POL.04.D09.krotkie_formy_uzytkowe ×1, POL.04.D11.lektura_jako_dowod ×1, POL.08.P01.ortografia_nie_i_zasady_2026 ×2 |
| `pis-przecinek` | klocek | 5 | POL.08.P03.przecinek ×5 |
| `pis-warsztat` | klocek | 2 | POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1 |
| `pis-wynik` | klocek | 1 | POL.04.D13.zadania_przekrojowe_i_pulapki ×1 |
| `pit-dowod` | klocek | 0 | — |
| `pit-kwadraty` | klocek | 0 | — |
| `pit-polowki` | klocek | 0 | — |
| `pit-znajdz` | klocek | 0 | — |
| `plomien` | klocek | 0 | — |
| `plume` | CHE gfx/efekty | 0 | — |
| `plytka-masa` | klocek | 1 | LKO_METALE_szereg_jonowe_otrzymywanie ×1 |
| `podzial-komorki` | BIO | 5 | BIO.01.L009.podzial_komorki_wzrost_regeneracja_i ×1, BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.02.L014.jak_komorki_ciala_powstaja_i ×1, BIO.02.L015.mejoza ×1, BIO.05.L050.powtorka_roczna ×1 |
| `pojemnosc` | BIO | 1 | BIO.02.L010.dna_od_zera ×1 |
| `pol-budowa` | klocek | 6 | POL.04.D04.odpowiedz_pelna_i_uzasadnienie ×1, POL.04.D05.rozprawka ×1, POL.04.D06.opowiadanie_tworcze ×1, POL.04.D09.krotkie_formy_uzytkowe ×1, POL.08.E01.probny_e8_2026_12 ×2 |
| `pole-wzory` | klocek | 0 | — |
| `pop` | CHE gfx/efekty | 0 | — |
| `pot-dzialania` | klocek | 0 | — |
| `poziomy-dna` | BIO | 2 | BIO.02.L010.dna_od_zera ×1, BIO.02.L012.jak_dna_jest_upakowane_w ×1 |
| `prawo-coulomba` | klocek | 2 | FIZ01 ×2 |
| `precipitate` | CHE gfx/efekty | 0 | — |
| `proba-kontrolna` | BIO | 1 | BIO.00.REV01.organizacja_i_chemizm_zycia ×1 |
| `probowki` | klocek | 2 | N04 ×1, P01 ×1 |
| `probowki-odczyn` | klocek | 10 | C2w_wzor_elementarny_rzeczywisty ×1, C4 ×3, LKO_ORG02_alkeny ×1, LKO_ORG03_alkohole ×1, LKO_ORG04_glicerol ×1, LKO_ORG05_kwasy ×1, N04 ×2 |
| `probowki-wybor` | klocek | 11 | C1c_kwasy_zasady_sole ×1, J03 ×1, LKO_ORG09_tluszcze ×1, LKO_ORG10_bialka ×2, N01 ×1, N02 ×1, N04 ×2, N05 ×1, X04 ×1 |
| `proc-punkty` | klocek | 0 | — |
| `proc-setka` | klocek | 0 | — |
| `proc-zmiany` | klocek | 0 | — |
| `profil-energii` | klocek | 1 | C1c_wodorki_typy_reakcji ×1 |
| `prop-test` | klocek | 0 | — |
| `przeniesienie-protonu` | klocek | 1 | FIZ01 ×1 |
| `przeobrazenie-owadow` | BIO | 1 | BIO.00.REV02.roznorodnosc_zycia ×1 |
| `przeobrazenie-plaza` | BIO | 1 | BIO.00.REV02.roznorodnosc_zycia ×1 |
| `przewodnictwo` | klocek | 3 | FIZ01 ×1, N04 ×1, N05 ×1 |
| `przewodnik-izolator` | klocek | 1 | FIZ01 ×1 |
| `punnett` | BIO | 4 | BIO.01.B1b.krzyzowki_mendel ×1, BIO.02.L018.jak_dziedziczy_sie_plec_i ×1, BIO.02.L019.dlaczego_grupy_krwi_nie_pasuja ×1, BIO.02.L021.powtorka_genetyki ×1 |
| `r03-krzyz-v01` | CHE model | 0 | — |
| `reaction` | CHE model | 0 | — |
| `reakcje-kwasu-v03` | CHE model | 0 | — |
| `reakcje-przewidz` | klocek | 1 | N04 ×1 |
| `reaktor-tlenku` | klocek | 1 | N02 ×1 |
| `regula-krzyzowa` | klocek | 1 | R03A_mieszanie_roztworow_regula_krzyzowa ×1 |
| `relacje-ekologiczne` | BIO | 2 | BIO.04.L042.jakie_relacje_panuja_miedzy_organizmami ×1, BIO.04.L044.powtorka_ekologii ×1 |
| `ringMark` | CHE gfx/efekty | 0 | — |
| `ripples` | CHE gfx/efekty | 0 | — |
| `roundFlask` | CHE gfx/naczynia | 0 | — |
| `row-brak` | klocek | 0 | — |
| `row-pasek` | klocek | 0 | — |
| `row-ruch` | klocek | 0 | — |
| `row-waga` | klocek | 0 | — |
| `rownania-jonowe` | klocek | 7 | C1c_kwasy_zasady_sole ×1, J03 ×2, LKO_METALE_szereg_jonowe_otrzymywanie ×1, N03 ×1, N04 ×1, N05 ×1 |
| `rownania-jonowe-v01` | CHE model | 0 | — |
| `rozbior-zdania` | POL | 1 | POL.02.G12.czesci_zdania ×1 |
| `roztwor-prostokat` | klocek | 1 | R03A_mieszanie_roztworow_regula_krzyzowa ×1 |
| `rzym-buduj` | klocek | 0 | — |
| `safety` | CHE model | 0 | — |
| `scale` | CHE gfx/efekty | 0 | — |
| `schemat-przemian` | klocek | 1 | C1c_kwasy_zasady_sole ×1 |
| `schlieren` | CHE gfx/efekty | 0 | — |
| `sekwencje` | BIO | 1 | BIO.02.L010.dna_od_zera ×1 |
| `siec-troficzna` | BIO | 2 | BIO.04.L041.jak_zapisac_lancuchy_i_sieci ×1, BIO.05.L050.powtorka_roczna ×1 |
| `sio2Naoh` | CHE gfx/reakcje | 0 | — |
| `skala-ph` | klocek | 1 | REV03 ×1 |
| `sklad-procentowy` | klocek | 1 | C1c_masy_sklad_procentowy ×1 |
| `skora-przekroj` | BIO | 2 | BIO.02.B2a.skora_uklad_ruchu ×1, BIO.07.U01.skora_i_uklad_ruchu ×1 |
| `so2H2o` | CHE gfx/reakcje | 0 | — |
| `so2Naoh` | CHE gfx/reakcje | 0 | — |
| `so3H2o` | CHE gfx/reakcje | 0 | — |
| `so3Naoh` | CHE gfx/reakcje | 0 | — |
| `sole-doswiadczenia-v01` | CHE model | 1 | N05 ×1 |
| `solids` | CHE gfx/efekty | 0 | — |
| `sparks` | CHE gfx/efekty | 0 | — |
| `species-v01` | CHE model | 0 | — |
| `spiritLamp` | CHE gfx/naczynia | 0 | — |
| `splash` | CHE gfx/efekty | 0 | — |
| `splint` | CHE gfx/efekty | 0 | — |
| `sprzezenie-zwrotne` | BIO | 4 | BIO.02.B2e.uklad_dokrewny ×1, BIO.02.B2g.homeostaza ×1, BIO.07.H01.homeostaza ×1, BIO.07.U10.uklad_dokrewny ×1 |
| `sred-poziom` | klocek | 0 | — |
| `stage` | CHE gfx/naczynia | 0 | — |
| `stand` | CHE gfx/naczynia | 0 | — |
| `staw-antagonizm` | BIO | 2 | BIO.02.B2a.skora_uklad_ruchu ×1, BIO.07.U01.skora_i_uklad_ruchu ×1 |
| `steam` | CHE gfx/efekty | 0 | — |
| `stech-kalkulator-v01` | CHE model | 0 | — |
| `stechiometria` | klocek | 6 | C2m_mol_masa_molowa ×1, C3 ×1, F17 ×1, N02 ×1, N05 ×1, R07 ×1 |
| `stirBar` | CHE gfx/efekty | 0 | — |
| `stopper` | CHE gfx/efekty | 0 | — |
| `substance` | CHE model | 0 | — |
| `sym-odbicie` | klocek | 0 | — |
| `sym-osie` | klocek | 0 | — |
| `sym-rowno` | klocek | 0 | — |
| `synapsa` | BIO | 2 | BIO.02.B2d.uklad_nerwowy_zmysly ×1, BIO.07.U08.uklad_nerwowy_i_zmysly ×1 |
| `szereg-metali` | klocek | 1 | LKO_METALE_szereg_jonowe_otrzymywanie ×1 |
| `szuflady-cech` | BIO | 1 | BIO.02.L010.dna_od_zera ×1 |
| `szybkosc-reakcji` | klocek | 2 | K06 ×1, K07 ×1 |
| `tabela-rozpuszczalnosci` | klocek | 6 | C1c_kwasy_zasady_sole ×1, J03 ×2, N03 ×1, N04 ×1, N05 ×1 |
| `tabela-rozpuszczalnosci-v01` | CHE model | 0 | — |
| `tap` | CHE gfx/efekty | 0 | — |
| `testTube` | CHE gfx/naczynia | 0 | — |
| `thermometer` | CHE gfx/naczynia | 0 | — |
| `timeline` | CHE model | 0 | — |
| `titration` | CHE gfx/sceny | 0 | — |
| `titration-merged` | CHE model | 1 | N04 ×1 |
| `tluszcz-budowa` | klocek | 1 | LKO_ORG09_tluszcze ×1 |
| `transfuzja` | BIO | 2 | BIO.02.L019.dlaczego_grupy_krwi_nie_pasuja ×1, BIO.07.U04.krazenie_krew_odpornosc ×1 |
| `transport-blona` | BIO | 3 | BIO.00.REV01.organizacja_i_chemizm_zycia ×1, BIO.01.L001.komorka ×1, BIO.01.L005.blona_komorkowa_i_transport_substancji ×1 |
| `trend-tlenkow` | klocek | 1 | N02 ×1 |
| `trener-nici` | BIO | 2 | BIO.02.L010.dna_od_zera ×1, BIO.02.L013.jak_komorka_kopiuje_dna ×1 |
| `tripod` | CHE gfx/naczynia | 0 | — |
| `trojkat-przeliczen` | klocek | 5 | C2m_mol_masa_molowa ×2, LKO_ORG08_mol_gazy ×2, REV03 ×1 |
| `tubeRack` | CHE gfx/naczynia | 0 | — |
| `turbidity` | CHE gfx/efekty | 0 | — |
| `ucho-droga` | BIO | 1 | BIO.07.U08.uklad_nerwowy_i_zmysly ×1 |
| `uklad-okresowy` | klocek | 1 | P01 ×1 |
| `uklad-okresowy-54` | klocek | 3 | F04 ×1, F06 ×1, N02 ×1 |
| `uklad-rozrodczy` | BIO | 2 | BIO.02.B2f.rozmnazanie_rozwoj ×1, BIO.07.U11.rozmnazanie_i_rozwoj ×1 |
| `ulam-pole` | klocek | 0 | — |
| `uz-kolumny` | klocek | 0 | — |
| `uz-ocen` | klocek | 0 | — |
| `volFlask` | CHE gfx/naczynia | 0 | — |
| `watchGlass` | CHE gfx/naczynia | 0 | — |
| `wdech-wydech` | BIO | 2 | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.07.U06.oddychanie_i_wydalanie ×1 |
| `wirus-bakteria` | BIO | 1 | BIO.00.REV02.roznorodnosc_zycia ×1 |
| `wskazniki-statyw` | klocek | 2 | N03 ×1, N04 ×1 |
| `wsp-odcinek` | klocek | 0 | — |
| `wykres-zdania` | POL | 1 | POL.02.G12.czesci_zdania ×1 |
| `wykres-zlozonego` | POL | 1 | POL.02.G15.zdania_wspolrzedne ×1 |
| `wymiana-gazowa` | BIO | 2 | BIO.02.B2c.oddychanie_wydalanie ×1, BIO.07.U06.oddychanie_i_wydalanie ×1 |
| `wyr-plytki` | klocek | 0 | — |
| `wyr-wzorek` | klocek | 0 | — |
| `wzor-2d` | klocek | 23 | C1c_kwasy_zasady_sole ×2, C1c_wodorki_typy_reakcji ×3, LKO_ORG01_alkany ×2, LKO_ORG02_alkeny ×2, LKO_ORG03_alkohole ×1, LKO_ORG04_glicerol ×2, LKO_ORG05_kwasy ×1, LKO_ORG06_estry ×2, LKO_ORG07_cukry ×1, LKO_ORG10_bialka ×1, N04 ×6 |
| `wzor-z-procentow` | klocek | 1 | LKO_ORG08_mol_gazy ×1 |
| `zad-tlumacz` | klocek | 0 | — |
| `zbieranie-gazu` | klocek | 4 | LKO_ORG08_mol_gazy ×1, N01 ×2, N04 ×1 |
| `zl-drzewo` | klocek | 0 | — |
| `zl-kod` | klocek | 0 | — |
| `zl-pary` | klocek | 0 | — |
| `zlewka-predykcja` | klocek | 1 | F01 ×1 |
| `zlewka-rx` | klocek | 41 | C2w_wzor_elementarny_rzeczywisty ×1, F01 ×6, F02 ×3, F03 ×2, F17 ×1, N01 ×1, N02 ×4, N03 ×7, N04 ×4, N05 ×12 |
| `zlewkaOdwrocona` | CHE gfx/naczynia | 0 | — |
| `zlewki-rx` | klocek | 20 | F06 ×2, N04 ×18 |
| `znoHcl` | CHE gfx/reakcje | 0 | — |
| `znoNaohAq` | CHE gfx/reakcje | 0 | — |
| `znoh2Hcl` | CHE gfx/reakcje | 0 | — |
| `znoh2Naoh` | CHE gfx/reakcje | 0 | — |
| `znso4Naoh` | CHE gfx/reakcje | 0 | — |
| `zobojetnianie-jony` | klocek | 1 | N04 ×1 |
| `zrodla-zmiennosci` | BIO | 1 | BIO.02.L016A.zmiennosc_dlaczego_potomstwo_nie_jest ×1 |

## 6. Lekcje — jakie wizualizacje zawierają

| Przedmiot | Lekcja | Wizualizacje (liczba użyć) |
|---|---|---|
| angielski | ANG.01.E01.probny_e8_2026_12 | `ang-email` ×1, `ang-transformacje` ×1 |
| angielski | ANG.01.L001.operatory_i_czasowniki_posilkowe | — |
| angielski | ANG.01.L002.czasy_terazniejsze_i_przeszle | — |
| angielski | ANG.01.L003.present_perfect | — |
| angielski | ANG.01.L004.past_simple_continuous | — |
| angielski | ANG.01.L005.future_simple | — |
| angielski | ANG.01.L006.czasowniki_modalne_i_have_to | — |
| angielski | ANG.01.L007.tryb_rozkazujacy_stative_phrasal_verbs | — |
| angielski | ANG.01.L008.rzeczownik | `ang-apostrof` ×1, `ang-mnoga` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L009.przedimki | `ang-przedimek` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L010.przymiotniki | `ang-porownanie` ×1, `ang-stopnie` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L011.przyslowek | `ang-czestosc` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L012.zaimki | `ang-osoby` ×1, `ang-strzalki` ×1, `ang-wybor` ×3 |
| angielski | ANG.01.L013.strona_bierna | `ang-bierna` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L014.zdania_warunkowe | `ang-warunki` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L015.zdania_wzgledne | `ang-sklejanie` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L016.question_tags | — |
| angielski | ANG.01.L017.used_to_would | — |
| angielski | ANG.01.L018.spojniki_i_laczniki | — |
| angielski | ANG.01.L019.mowa_zalezna | — |
| angielski | ANG.01.L020.slowotworstwo | — |
| angielski | ANG.01.L021.inwersja_i_zdania_rozlaczne | — |
| angielski | ANG.01.L022.as_like_so_such_too_enough | — |
| angielski | ANG.01.L023.przyimki_czasu_i_miejsca | `ang-przyimki` ×2, `ang-wybor` ×3 |
| angielski | ANG.01.L024.zdania_czasowe | — |
| angielski | ANG.01.L025.there_is_are_some_any_no | `ang-lodowka` ×1, `ang-wybor` ×2 |
| angielski | ANG.01.L026.pisanie_email_i_list | `ang-email` ×1, `ang-punkty` ×1 |
| angielski | ANG.01.L027.slownictwo_tematyczne | — |
| angielski | ANG.01.L028.wzory_e-maili | `ang-wersje` ×1 |
| angielski | ANG.01.L029.wzory_wpisow_na_blogu | `ang-wersje` ×1 |
| angielski | ANG.01.L030.zbior_cwiczen_gramatyka | — |
| angielski | ANG.01.L031.zbior_cwiczen_2 | — |
| angielski | ANG.01.L032.zbior_cwiczen_3 | — |
| biologia | BIO.00.REV01.organizacja_i_chemizm_zycia | `energia-glukozy` ×1, `fotosynteza-oddychanie` ×1, `fotosynteza-oddychanie-krazenie` ×1, `komorka-nakladki` ×1, `komorki-porownanie` ×1, `lancuch` ×1, `mikroskop-model` ×1, `proba-kontrolna` ×1, `transport-blona` ×1, `wykres-dane` ×1 |
| biologia | BIO.00.REV02.roznorodnosc_zycia | `bezkregowce-sylwetki` ×1, `cykl` ×6, `drzewa-krzewy` ×1, `jajo-porownanie` ×1, `jajo-ptaka` ×1, `klucz-kregowce` ×1, `krew-skladniki` ×1, `kwiat-budowa` ×1, `liscie-rodzaje` ×1, `miesnie-trzy` ×1, `mikroskop-budowa` ×1, `nablonki-rodzaje` ×1, `nasiono-ziarniak` ×1, `owoce-rozsiewanie` ×1, `polip-meduza` ×1, `preparat-mikroskopowy` ×1, `przeksztalcenia-organow` ×1, `przeobrazenie-owadow` ×1, `przeobrazenie-plaza` ×1, `ryba-budowa` ×1, `stawonogi-budowa` ×1, `szyszki-iglaste` ×1, `tkanki-zwierzece` ×1, `wirus-bakteria` ×1, `wykres-dane` ×1, `zboza-klosy` ×1 |
| biologia | BIO.00.REV03.organizm_czlowieka_i_homeostaza | — |
| biologia | BIO.00.REV04.genetyka_ewolucja_ekologia | — |
| biologia | BIO.00.TEST.proby_REV01_REV04 | — |
| biologia | BIO.01.B1b.krzyzowki_mendel | `krzyzowka-mendla` ×2, `punnett` ×1 |
| biologia | BIO.01.L001.komorka | `komorka-nakladki` ×1, `lancuch` ×1, `mikroskop-model` ×1, `transport-blona` ×1 |
| biologia | BIO.01.L001A.dodatek_ambitny_od_komorki_do | `endosymbioza` ×1 |
| biologia | BIO.01.L002.powtorka_czlowiek | `homeostaza` ×1, `mapa-narzadow` ×1 |
| biologia | BIO.01.L003.diagnoza | — |
| biologia | BIO.01.L004.organizacja_budowy_organizmu_od_komorki | `lancuch` ×1, `nablonki-rodzaje` ×1 |
| biologia | BIO.01.L005.blona_komorkowa_i_transport_substancji | `osmoza-komorka` ×1, `transport-blona` ×1 |
| biologia | BIO.01.L006.fotosynteza_skad_roslina_bierze_materie | `fotosynteza-oddychanie` ×1, `liscie-rodzaje` ×1, `organelle-energetyczne` ×1 |
| biologia | BIO.01.L007.oddychanie_komorkowe_skad_komorka_bierze | `energia-glukozy` ×1, `fotosynteza-oddychanie` ×1, `organelle-energetyczne` ×1 |
| biologia | BIO.01.L008.mikroskop_jak_obserwowac_komorke_a | `mikroskop-model` ×1, `preparat-mikroskopowy` ×1 |
| biologia | BIO.01.L009.podzial_komorki_wzrost_regeneracja_i | `kontrola-podzialow` ×1, `podzial-komorki` ×1 |
| biologia | BIO.02.B10.powtorka_uklady_czlowieka | `krazenie` ×1, `krazenie-obiegi` ×1, `mapa-narzadow` ×1, `serce-budowa` ×1 |
| biologia | BIO.02.B2a.skora_uklad_ruchu | `miesnie-trzy` ×1, `skora-przekroj` ×1, `staw-antagonizm` ×1, `szkielet-czlowieka` ×1, `tkanki-zwierzece` ×1 |
| biologia | BIO.02.B2b.uklad_pokarmowy | `droga-pokarmu` ×1, `kosmek-jelitowy` ×1, `zab-budowa` ×1 |
| biologia | BIO.02.B2c.oddychanie_wydalanie | `nefron` ×1, `nefron-budowa` ×1, `petla-regulacji` ×1, `uklad-oddechowy` ×1, `wdech-wydech` ×1, `wentylacja` ×1, `wymiana-gazowa` ×1 |
| biologia | BIO.02.B2d.uklad_nerwowy_zmysly | `cykl` ×1, `luk-odruchowy` ×1, `mozg-budowa` ×1, `neuron-budowa` ×1, `neurony-mielina` ×1, `synapsa` ×1, `tkanki-zwierzece` ×1 |
| biologia | BIO.02.B2e.uklad_dokrewny | `glukoza-wykres` ×1, `gruczoly-mapa` ×1, `petla-regulacji` ×1, `sprzezenie-zwrotne` ×1 |
| biologia | BIO.02.B2f.rozmnazanie_rozwoj | `cykl` ×1, `cykl-miesiaczkowy` ×1, `droga-zarodka` ×1, `jajo-porownanie` ×1, `jajo-ptaka` ×1, `lozysko-wymiana` ×1, `podzial-komorki` ×1, `podzial-komorki-skrot` ×1, `uklad-rozrodczy` ×1 |
| biologia | BIO.02.B2g.homeostaza | `glukoza-wykres` ×1, `petla-regulacji` ×1, `sprzezenie-zwrotne` ×1 |
| biologia | BIO.02.B2j.arkusz_probny_etap_rejonowy | `krew-skladniki` ×1, `nefron-budowa` ×1, `odpowiedz-immunologiczna` ×1, `przewod-pokarmowy` ×1, `serce-budowa` ×1, `staw-czaszka` ×1 |
| biologia | BIO.02.L010.dna_od_zera | `drabina` ×1, `gdzie-dna` ×1, `helisa` ×1, `komorki-porownanie` ×1, `lancuch` ×1, `nukleotyd` ×1, `od-organizmu-do-genu` ×1, `pary-zasad` ×1, `pojemnosc` ×1, `poziomy-dna` ×1, `sekwencje` ×1, `szuflady-cech` ×1, `trener-nici` ×1 |
| biologia | BIO.02.L011.jak_dna_przechowuje_informacje | `drabina` ×1, `helisa` ×1, `kod-genetyczny` ×1, `nukleotyd` ×1, `pary-zasad` ×1 |
| biologia | BIO.02.L012.jak_dna_jest_upakowane_w | `kariotyp` ×1, `poziomy-dna` ×1 |
| biologia | BIO.02.L013.jak_komorka_kopiuje_dna | `replikacja-dna` ×1, `trener-nici` ×1 |
| biologia | BIO.02.L014.jak_komorki_ciala_powstaja_i | `podzial-komorki` ×1, `replikacja-dna` ×1 |
| biologia | BIO.02.L015.mejoza | `lancuch` ×1, `podzial-komorki` ×1 |
| biologia | BIO.02.L016.co_sie_dzieje_gdy_podzialy | `kontrola-podzialow` ×1 |
| biologia | BIO.02.L016A.zmiennosc_dlaczego_potomstwo_nie_jest | `zrodla-zmiennosci` ×1 |
| biologia | BIO.02.L017.jak_przewidywac_dziedziczenie_jednej_cechy | `krzyzowka-mendla` ×1, `losuj-potomstwo` ×1, `rodowod` ×1 |
| biologia | BIO.02.L018.jak_dziedziczy_sie_plec_i | `punnett` ×1, `rodowod` ×1 |
| biologia | BIO.02.L019.dlaczego_grupy_krwi_nie_pasuja | `punnett` ×1, `transfuzja` ×1 |
| biologia | BIO.02.L020.czym_sa_mutacje_i_jakie | `kariotyp` ×1, `kod-genetyczny` ×1, `mutacje-punktowe` ×1 |
| biologia | BIO.02.L021.powtorka_genetyki | `kod-genetyczny` ×1, `punnett` ×1 |
| biologia | BIO.02.L022.biotechnologia_i_inzynieria_genetyczna | `klonowanie-genu` ×1 |
| biologia | BIO.03.L030.czym_jest_ewolucja_i_jakie | `drzewo-filogenetyczne` ×1, `konczyny-homologiczne` ×1 |
| biologia | BIO.03.L031.jak_dziala_dobor_naturalny_i | `dobor-naturalny` ×1 |
| biologia | BIO.03.L032.powtorka_ewolucji | `dobor-naturalny` ×1, `konczyny-homologiczne` ×1 |
| biologia | BIO.04.L040.czym_jest_ekosystem_i_jakie | `energia-materia` ×1, `obieg-wegla` ×1, `piramida-ekologiczna` ×1 |
| biologia | BIO.04.L041.jak_zapisac_lancuchy_i_sieci | `piramida-ekologiczna` ×1, `siec-troficzna` ×1 |
| biologia | BIO.04.L042.jakie_relacje_panuja_miedzy_organizmami | `relacje-ekologiczne` ×1 |
| biologia | BIO.04.L043.jak_czlowiek_wplywa_na_srodowisko | `eutrofizacja` ×1, `obieg-wegla` ×1 |
| biologia | BIO.04.L044.powtorka_ekologii | `energia-materia` ×1, `relacje-ekologiczne` ×1 |
| biologia | BIO.05.L050.powtorka_roczna | `podzial-komorki` ×1, `siec-troficzna` ×1 |
| biologia | BIO.06.L090.extra_olimpijska | `hardy-weinberg` ×1, `kod-genetyczny` ×1 |
| biologia | BIO.06.L091.atp_jak_komorka_magazynuje_energie | `fotosynteza-oddychanie` ×1 |
| biologia | BIO.07.H01.homeostaza | `glukoza-wykres` ×1, `sprzezenie-zwrotne` ×1 |
| biologia | BIO.07.U01.skora_i_uklad_ruchu | `miesnie-trzy` ×1, `skora-przekroj` ×1, `staw-antagonizm` ×1, `staw-czaszka` ×1, `szkielet-czlowieka` ×1 |
| biologia | BIO.07.U03.uklad_pokarmowy_i_odzywianie | `droga-pokarmu` ×1, `enzym-warunki` ×1, `kosmek-jelitowy` ×1, `zab-budowa` ×1 |
| biologia | BIO.07.U04.krazenie_krew_odpornosc | `krazenie-obiegi` ×1, `krew-skladniki` ×1, `odpowiedz-immunologiczna` ×1, `transfuzja` ×1, `uklad-limfatyczny` ×1 |
| biologia | BIO.07.U06.oddychanie_i_wydalanie | `nefron` ×1, `uklad-oddechowy` ×1, `wdech-wydech` ×1, `wymiana-gazowa` ×1 |
| biologia | BIO.07.U08.uklad_nerwowy_i_zmysly | `luk-odruchowy` ×1, `mozg-budowa` ×1, `neurony-mielina` ×1, `oko-akomodacja` ×1, `synapsa` ×1, `ucho-droga` ×1 |
| biologia | BIO.07.U10.uklad_dokrewny | `glukoza-wykres` ×1, `gruczoly-mapa` ×1, `sprzezenie-zwrotne` ×1 |
| biologia | BIO.07.U11.rozmnazanie_i_rozwoj | `cykl-miesiaczkowy` ×1, `droga-zarodka` ×1, `etapy-zycia` ×1, `lozysko-wymiana` ×1, `uklad-rozrodczy` ×1 |
| chemia | A01 | — |
| chemia | A02 | — |
| chemia | A03 | — |
| chemia | A04 | — |
| chemia | A05 | — |
| chemia | A06 | — |
| chemia | C1c_konfiguracje_elektronowe | `diagram-bohra` ×1, `konfiguracje` ×1 |
| chemia | C1c_kwasy_zasady_sole | `doswiadczenie` ×1, `gra-klasyfikacja` ×1, `karta-bhp` ×1, `probowki-wybor` ×1, `rownania-jonowe` ×1, `schemat-przemian` ×1, `tabela-rozpuszczalnosci` ×1, `wzor-2d` ×2 |
| chemia | C1c_masy_sklad_procentowy | `izotopy` ×1, `sklad-procentowy` ×1 |
| chemia | C1c_wodorki_typy_reakcji | `bilans-rownania` ×1, `n05-trendy-v01` ×1, `n05-wodorki-v01` ×1, `profil-energii` ×1, `wzor-2d` ×3 |
| chemia | C2m_mol_masa_molowa | `kalkulator-mola` ×1, `stechiometria` ×1, `trojkat-przeliczen` ×2 |
| chemia | C2w_wzor_elementarny_rzeczywisty | `karta-bhp` ×1, `probowki-odczyn` ×1, `zlewka-rx` ×1 |
| chemia | C3 | `bilans-rownania` ×1, `stechiometria` ×1 |
| chemia | C4 | `doswiadczenie` ×2, `karta-bhp` ×1, `probowki-odczyn` ×3 |
| chemia | CHE.00.LAB.doswiadczenia | — |
| chemia | E01 | — |
| chemia | E02 | — |
| chemia | E03 | — |
| chemia | E04 | — |
| chemia | E05 | — |
| chemia | E06 | — |
| chemia | F00 | — |
| chemia | F01 | `f01-doswiadczenia-v01` ×1, `karta-bhp` ×1, `lancuch-poziomow` ×1, `mapa-mysli` ×1, `zlewka-predykcja` ×1, `zlewka-rx` ×6 |
| chemia | F02 | `czasteczki-3d` ×1, `f02-czastki-v01` ×1, `karta-bhp` ×1, `zlewka-rx` ×3 |
| chemia | F03 | `destylacja` ×1, `f03-rozdzielanie-v01` ×1, `karta-bhp` ×1, `zlewka-rx` ×2 |
| chemia | F04 | `diagram-bohra` ×1, `f04-nuklid-v01` ×1, `uklad-okresowy-54` ×1 |
| chemia | F05 | `izotopy` ×1 |
| chemia | F06 | `diagram-bohra` ×1, `karta-bhp` ×1, `uklad-okresowy-54` ×1, `zlewki-rx` ×2 |
| chemia | F07 | `palniki` ×1 |
| chemia | F08 | — |
| chemia | F09 | — |
| chemia | F10 | — |
| chemia | F11 | — |
| chemia | F12 | — |
| chemia | F13 | — |
| chemia | F14 | — |
| chemia | F15 | — |
| chemia | F16 | — |
| chemia | F17 | `bilans-rownania` ×1, `stechiometria` ×1, `zlewka-rx` ×1 |
| chemia | F18 | — |
| chemia | F19 | — |
| chemia | F20 | — |
| chemia | F21 | — |
| chemia | FIZ01 | `elektroskop` ×3, `elektryzowanie` ×3, `kule-ladunek` ×3, `linie-pola` ×1, `prawo-coulomba` ×2, `przeniesienie-protonu` ×1, `przewodnictwo` ×1, `przewodnik-izolator` ×1 |
| chemia | J00 | — |
| chemia | J01 | — |
| chemia | J02 | — |
| chemia | J03 | `dysocjacja-vs-jonizacja` ×1, `karta-bhp` ×1, `osady-dwie-sole` ×1, `probowki-wybor` ×1, `rownania-jonowe` ×2, `tabela-rozpuszczalnosci` ×2 |
| chemia | J04 | — |
| chemia | J05 | — |
| chemia | J06 | — |
| chemia | J07 | — |
| chemia | J08 | — |
| chemia | J09 | — |
| chemia | J10 | — |
| chemia | J11 | — |
| chemia | J12 | — |
| chemia | K01 | — |
| chemia | K02 | — |
| chemia | K03 | — |
| chemia | K04 | — |
| chemia | K05 | — |
| chemia | K06 | `szybkosc-reakcji` ×1 |
| chemia | K07 | `szybkosc-reakcji` ×1 |
| chemia | K08 | — |
| chemia | K09 | — |
| chemia | K10 | — |
| chemia | K11 | — |
| chemia | K12 | — |
| chemia | LAB01 | — |
| chemia | LKO_A1_symulacja_etap_I | — |
| chemia | LKO_B1B2_zestawy_treningowe | — |
| chemia | LKO_DIAG_diagnoza_wejsciowa | — |
| chemia | LKO_DOSW_katalog_doswiadczen | — |
| chemia | LKO_KRZYWE_krzywe_rozpuszczalnosci | `krzywe-rozpuszczalnosci` ×4 |
| chemia | LKO_METALE_szereg_jonowe_otrzymywanie | `cykl-miedzi` ×1, `plytka-masa` ×1, `rownania-jonowe` ×1, `szereg-metali` ×1 |
| chemia | LKO_ORG01_alkany | `bilans-spalania` ×1, `karta-bhp` ×1, `palnik-gazowy` ×1, `wzor-2d` ×2 |
| chemia | LKO_ORG02_alkeny | `karta-bhp` ×1, `probowki-odczyn` ×1, `wzor-2d` ×2 |
| chemia | LKO_ORG03_alkohole | `karta-bhp` ×1, `probowki-odczyn` ×1, `wzor-2d` ×1 |
| chemia | LKO_ORG04_glicerol | `karta-bhp` ×1, `probowki-odczyn` ×1, `wzor-2d` ×2 |
| chemia | LKO_ORG05_kwasy | `bilans-rownania` ×1, `karta-bhp` ×1, `probowki-odczyn` ×1, `wzor-2d` ×1 |
| chemia | LKO_ORG06_estry | `bilans-rownania` ×1, `estryfikacja` ×1, `karta-bhp` ×1, `wzor-2d` ×2 |
| chemia | LKO_ORG07_cukry | `haworth` ×1, `karta-bhp` ×1, `wzor-2d` ×1 |
| chemia | LKO_ORG08_mol_gazy | `kalkulator-mola` ×1, `karta-bhp` ×1, `mol-gazu` ×1, `objetosci-gazow` ×1, `trojkat-przeliczen` ×2, `wzor-z-procentow` ×1, `zbieranie-gazu` ×1 |
| chemia | LKO_ORG09_tluszcze | `probowki-wybor` ×1, `tluszcz-budowa` ×1 |
| chemia | LKO_ORG10_bialka | `peptyd` ×1, `probowki-wybor` ×2, `wzor-2d` ×1 |
| chemia | LKO_STECH_masy_stechiometria | — |
| chemia | LKO_SYM-A2_symulacja_etap_II | — |
| chemia | LKO_Z36_konfiguracje_do_z36 | — |
| chemia | LKO_pulapki_wapno_woda_wapienna | — |
| chemia | N01 | `karta-bhp` ×1, `palnik-gazowy` ×1, `probowki-wybor` ×1, `zbieranie-gazu` ×2, `zlewka-rx` ×1 |
| chemia | N02 | `czasteczki-3d` ×1, `detektor-tlenku` ×1, `konstruktor-tlenku` ×1, `lancuch-przemian` ×3, `palenie` ×1, `palnik-gazowy` ×1, `probowki-wybor` ×1, `reaktor-tlenku` ×1, `stechiometria` ×1, `trend-tlenkow` ×1, `uklad-okresowy-54` ×1, `zlewka-rx` ×4 |
| chemia | N03 | `n02-doswiadczenia-v01` ×1, `n02-dysocjacja-v01` ×1, `n02-otrzymywanie-v01` ×1, `n02-przeglad-v01` ×1, `n02-reaktor-v01` ×1, `n02-stracanie-v01` ×1, `n02-wzory-v01` ×1, `n02-zobojetnianie-v01` ×1, `ph-indicators-v03` ×1, `rownania-jonowe` ×1, `tabela-rozpuszczalnosci` ×1, `wskazniki-statyw` ×1, `zlewka-rx` ×7 |
| chemia | N04 | `acid-rain-v01` ×1, `bufor` ×1, `dysocjacja-vs-jonizacja` ×1, `gra-klasyfikacja` ×1, `karta-bhp` ×1, `kw-dysocjacja-v01` ×1, `kwasy-reszty` ×1, `kwasy-rozcienczanie` ×1, `miareczkowanie-biureta` ×1, `ph-indicators-v03` ×1, `probowki` ×1, `probowki-odczyn` ×2, `probowki-wybor` ×2, `przewodnictwo` ×1, `reakcje-przewidz` ×1, `rownania-jonowe` ×1, `tabela-rozpuszczalnosci` ×1, `titration-merged` ×1, `wskazniki-statyw` ×1, `wzor-2d` ×6, `zbieranie-gazu` ×1, `zlewka-rx` ×4, `zlewki-rx` ×18, `zobojetnianie-jony` ×1 |
| chemia | N05 | `kwasy-reszty` ×1, `lancuch-przemian` ×1, `mapa-jonow` ×1, `probowki-wybor` ×1, `przewodnictwo` ×1, `rownania-jonowe` ×1, `sole-doswiadczenia-v01` ×1, `stechiometria` ×1, `tabela-rozpuszczalnosci` ×1, `zlewka-rx` ×12 |
| chemia | N06 | — |
| chemia | N07 | — |
| chemia | N08 | — |
| chemia | O01 | — |
| chemia | O08 | — |
| chemia | O09 | — |
| chemia | O10 | — |
| chemia | O13 | — |
| chemia | O14 | — |
| chemia | O21 | — |
| chemia | O24 | — |
| chemia | O25 | — |
| chemia | P01 | `palniki` ×1, `probowki` ×1, `uklad-okresowy` ×1 |
| chemia | P02 | — |
| chemia | P03 | — |
| chemia | P04 | — |
| chemia | P05 | — |
| chemia | P06 | — |
| chemia | R01 | — |
| chemia | R02 | — |
| chemia | R03 | — |
| chemia | R03A_mieszanie_roztworow_regula_krzyzowa | `regula-krzyzowa` ×1, `roztwor-prostokat` ×1 |
| chemia | R04 | — |
| chemia | R06 | — |
| chemia | R07 | `nadmiar-substratu` ×1, `stechiometria` ×1 |
| chemia | R08 | — |
| chemia | R09 | — |
| chemia | REV01 | — |
| chemia | REV02 | — |
| chemia | REV03 | `diagram-bohra` ×2, `elektroliza-wody` ×1, `krzywe-rozpuszczalnosci` ×1, `skala-ph` ×1, `trojkat-przeliczen` ×1 |
| chemia | REV05 | — |
| chemia | REV06 | — |
| chemia | S00 | — |
| chemia | W00 | — |
| chemia | X01 | — |
| chemia | X04 | `doswiadczenie` ×1, `karta-bhp` ×1, `probowki-wybor` ×1 |
| olimpiada | OLI.BIO.B2.homeostaza | — |
| olimpiada | OLI.BIO.B2a.skora_i_uklad_ruchu | — |
| olimpiada | OLI.BIO.B2b.uklad_pokarmowy_i_odzywianie | — |
| olimpiada | OLI.BIO.B2c.oddychanie_i_wydalanie | — |
| olimpiada | OLI.BIO.B2d.uklad_nerwowy_i_zmysly | — |
| olimpiada | OLI.BIO.B2e.uklad_dokrewny | — |
| olimpiada | OLI.BIO.B2f.rozmnazanie_i_rozwoj | — |
| olimpiada | OLI.CHE.R07.stechiometria_z_nadmiarem | — |
| olimpiada | OLI.CHE.X04.szereg_aktywnosci_metali | — |
| polski | POL.01.L001.lektury_iv_vi_imieslowy | — |
| polski | POL.01.L002.hobbit_nieodmienne_czesci_mowy | — |
| polski | POL.01.L003.narnia_zaimek | — |
| polski | POL.01.L004.chlopcy_z_placu_broni_przymiotnik_liczebnik | — |
| polski | POL.01.L005.kajko_i_kokosz_rzeczownik | — |
| polski | POL.01.L006.akademia_pana_kleksa_czasownik | — |
| polski | POL.01.L007.przeglad_czesci_mowy | — |
| polski | POL.01.L008.czesci_zdania | — |
| polski | POL.01.L009.zdania_zlozone | — |
| polski | POL.01.L010.srodki_stylistyczne | — |
| polski | POL.01.L011.elementy_utworu_moral_puenta | — |
| polski | POL.02.G01.rzeczownik | — |
| polski | POL.02.G02.czasownik | — |
| polski | POL.02.G03.przymiotnik | — |
| polski | POL.02.G04.liczebnik | — |
| polski | POL.02.G05.zaimek | — |
| polski | POL.02.G06.imieslowy | — |
| polski | POL.02.G07.przyslowek | — |
| polski | POL.02.G08.przyimek | — |
| polski | POL.02.G09.spojnik | — |
| polski | POL.02.G10.partykula | — |
| polski | POL.02.G11.wykrzyknik | — |
| polski | POL.02.G12.czesci_zdania | `rozbior-zdania` ×1, `wykres-zdania` ×1 |
| polski | POL.02.G13.zwiazki_wyrazowe | — |
| polski | POL.02.G14.zdanie_pojedyncze | — |
| polski | POL.02.G15.zdania_wspolrzedne | `wykres-zlozonego` ×1 |
| polski | POL.02.G16.zdania_podrzedne | — |
| polski | POL.02.G17.mowa_zalezna | — |
| polski | POL.03.S01.epitet_porownanie | — |
| polski | POL.03.S02.przenosnia_ozywienie_uosobienie | — |
| polski | POL.03.S03.wyrazy_dzwiekonasladowcze_apostrofa | — |
| polski | POL.03.S04.powtorzenie_anafora_wyliczenie | — |
| polski | POL.03.S05.neologizm_zdrobnienie_archaizm | — |
| polski | POL.03.S06.hiperbola_ironia_symbol_alegoria | — |
| polski | POL.04.D01.czytanie_ze_zrozumieniem | `czyt-dowod` ×1, `pis-ocena` ×1 |
| polski | POL.04.D02.fakt_opinia_teza_argument_wniosek | `pis-ocena` ×3 |
| polski | POL.04.D03.wnioskowanie_i_laczenie_informacji | `czyt-dane` ×1, `pis-ocena` ×1 |
| polski | POL.04.D04.odpowiedz_pelna_i_uzasadnienie | `pis-ocena` ×1, `pol-budowa` ×1 |
| polski | POL.04.D05.rozprawka | `pis-model` ×1, `pis-ocena` ×1, `pis-warsztat` ×1, `pol-budowa` ×1 |
| polski | POL.04.D06.opowiadanie_tworcze | `pis-model` ×1, `pis-ocena` ×1, `pis-warsztat` ×1, `pol-budowa` ×1 |
| polski | POL.04.D07.przemowienie | — |
| polski | POL.04.D08.list_oficjalny | — |
| polski | POL.04.D09.krotkie_formy_uzytkowe | `pis-elementy` ×1, `pis-ocena` ×1, `pol-budowa` ×1 |
| polski | POL.04.D10.streszczenie_i_przeksztalcanie | `czyt-luki` ×1, `czyt-skrot` ×1 |
| polski | POL.04.D11.lektura_jako_dowod | `lek-motyw` ×1, `lek-scena` ×1, `pis-ocena` ×1 |
| polski | POL.04.D12.kontrola_jezyka_i_zapisu | `pis-korekta` ×3 |
| polski | POL.04.D13.zadania_przekrojowe_i_pulapki | `pis-wynik` ×1 |
| polski | POL.04.D14.zbior_zadan_czytanie | — |
| polski | POL.04.D15.zbior_zadan_pisanie | — |
| polski | POL.05.K00.lektury_vii_viii_karty | `lek-motyw` ×1 |
| polski | POL.05.K02.kochanowski | — |
| polski | POL.05.K03.switezianka_reduta_ordona | `lek-os` ×2 |
| polski | POL.05.K04.dziady_cz_ii | `lek-os` ×1 |
| polski | POL.05.K05.pan_tadeusz | `lek-os` ×1 |
| polski | POL.05.K06.zemsta | `lek-os` ×1 |
| polski | POL.05.K07.balladyna | `lek-os` ×1 |
| polski | POL.05.K08.opowiesc_wigilijna | `lek-os` ×1 |
| polski | POL.05.K09.maly_ksiaze | `lek-os` ×1 |
| polski | POL.05.K10.latarnik_quo_vadis | `lek-os` ×2 |
| polski | POL.05.K11.syzyfowe_prace | `lek-os` ×1 |
| polski | POL.05.K12.artysta | — |
| polski | POL.05.K13.kamienie_na_szaniec | `lek-os` ×1 |
| polski | POL.05.K14.jak_czytac_wiersz | — |
| polski | POL.08.E01.probny_e8_2026_12 | `pol-budowa` ×2 |
| polski | POL.08.P01.ortografia_nie_i_zasady_2026 | `pis-ocena` ×2 |
| polski | POL.08.P03.przecinek | `pis-przecinek` ×5 |

## 7. Jak podmienić wizualizację na nowszą

1. Nowa wersja dostaje **ten sam identyfikator**, jeśli ma zastąpić starą: wtedy wystarczy podmienić plik biblioteki, lekcje się nie zmieniają.
2. Jeśli ma mieć nową nazwę: podgląd `python3 wizualizacje-projekty/narzedzia/uzycia_wizualizacji.py --podmien STARE NOWE`, potem to samo z `--zapisz`.
3. Przebuduj lekcje: `python3 narzedzia/zbuduj_wszystkie.py` (chemia z gotowe: `chemia/che-modular/tools/lite.py`).
4. Uruchom ten skrypt ponownie i sprawdź, że stara nazwa ma 0 użyć.
