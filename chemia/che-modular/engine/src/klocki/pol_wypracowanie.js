/* KLOCKI: wypracowanie na egzaminie (POL-D05 rozprawka, POL-D06 opowiadanie).
   pis-model     wzorcowa praca; uczeń wybiera funkcję (teza, racja, przykład… albo opis, dialog, zwrot akcji…) i widzi ją w tekście; dotknięcie fragmentu daje komentarz. Opcja t = rozprawka | opowiadanie
   pis-ocena     ocenianie fragmentów jak egzaminator, z wyjaśnieniem. Opcja t
   pis-warsztat  pole do pisania z licznikiem wyrazów i akapitów, progami 180 i 200 oraz listą kontrolną; tekst zostaje w przeglądarce. Opcja t */
(function () {
  var RAMKA = 'background:var(--surface-soft,#f5f7f9);border:1px solid var(--border,#dfe4ea);border-radius:10px;padding:10px 12px;line-height:1.6', OK = 'var(--basic,#1d7a4d)', ZL = 'var(--warning,#b3372f)', TS = 'var(--text-soft,#56626f)';
  var BAR = {a: '37,99,235', b: '217,119,6', c: '22,140,80', d: '147,51,234', e: '219,39,119', f: '13,148,136', g: '120,113,108', h: '220,38,38'};
  function el(t, st, tx) { var e = document.createElement(t); if (st) e.style.cssText = st; if (tx != null) e.textContent = tx; return e; }
  function wyrazy(s) { var m = s.replace(/[—–]/g, ' ').match(/[0-9A-Za-zÀ-ž]+(?:[-’'][0-9A-Za-zÀ-ž]+)*/g); return m ? m.length : 0; }

  var MOD = {
    rozprawka: {
      temat: 'Czy człowiek może się naprawdę zmienić? Napisz rozprawkę. W argumentacji odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.',
      f: {teza: ['Teza', 'a'], racja: ['Racja', 'b'], przyklad: ['Przykład', 'c'], wyj: ['Wyjaśnienie', 'd'], wniosek: ['Wniosek', 'e'], lacz: ['Łączniki', 'f']},
      p: [
        [['O ludziach, którzy nas zawiedli, często mówimy: „on już taki jest”. Zakładamy, że charakteru nie da się poprawić. ', 0, 'Wprowadzenie: znane zdanie z życia, które od razu stawia problem. Bez ogólników o „dzisiejszych czasach”.'], ['Moim zdaniem człowiek może się zmienić, jeśli zobaczy skutki swoich czynów i weźmie za nie odpowiedzialność.', 'teza', 'Teza odpowiada wprost na pytanie z tematu i podaje warunek. Ten warunek poprowadzi oba argumenty.']],
        [['Po pierwsze, ', 'lacz', 'Porządkuje argumenty.'], ['do zmiany skłania zrozumienie, jak nasze zachowanie wpływa na innych. ', 'racja', 'Racja: powód, dlaczego teza jest prawdziwa. Jeszcze bez bohatera.'], ['Ebenezer Scrooge z „Opowieści wigilijnej” Charlesa Dickensa przez lata dbał tylko o pieniądze. Duchy pokazują mu biedny, ale kochający się dom Boba Cratchita, chorego Tima i własny grób, nad którym nikt nie płacze. Po przebudzeniu Scrooge wysyła Cratchitom indyka, podnosi pensję swojemu pracownikowi i odwiedza siostrzeńca. ', 'przyklad', 'Przykład: trzy konkretne obrazy i trzy konkretne czyny. To nie jest streszczenie całej książki, tylko sceny potrzebne do racji.'], ['Nie zmienia go sam strach, lecz to, że po raz pierwszy patrzy na swoje życie oczami innych. ', 'wyj', 'Wyjaśnienie: łączy sceny z racją. Bez tego zdania akapit byłby powierzchowny.'], ['Jego przemiana jest więc prawdziwa, bo widać ją w działaniu.', 'wniosek', 'Wniosek cząstkowy: wraca do tezy.']],
        [['Po drugie, ', 'lacz', 'Zapowiada nowy argument.'], ['prawdziwa zmiana wymaga wysiłku i naprawiania zła. ', 'racja', 'Druga racja jest inna niż pierwsza: tam było zrozumienie, tu jest wysiłek.'], ['Jacek Soplica z „Pana Tadeusza” Adama Mickiewicza w gniewie zabija Stolnika Horeszkę. Nie ucieka jednak przed winą. Walczy za ojczyznę, zostaje mnichem i jako ksiądz Robak przygotowuje powstanie na Litwie. W bitwie zasłania Hrabiego, krewnego Horeszków. ', 'przyklad', 'Inny utwór literacki, tak jak każe temat. Podane są autor, tytuł i wydarzenia.'], ['Kiedyś kierowała nim duma, a teraz służy innym, ukrywa nazwisko i nie szuka pochwał. ', 'wyj', 'Wyjaśnienie przez kontrast: kiedyś i teraz.'], ['Dawny zabijaka staje się człowiekiem gotowym do poświęcenia.', 'wniosek', 'Wniosek cząstkowy.']],
        [['Można powiedzieć, ', 'lacz', 'Zapowiada kontrargument.'], ['że to tylko bohaterowie książek, a w życiu ludzie wracają do starych nawyków. Rzeczywiście, zmiana nie następuje w jedną noc i nie każdemu się udaje. ', 0, 'Kontrargument. Nie jest obowiązkowy, ale pogłębia pracę.'], ['Czytelnicy od pokoleń wierzą jednak Scrooge’owi i Soplicy, bo znają podobnych ludzi z własnego otoczenia.', 0, 'Odpowiedź na kontrargument.']],
        [['Podsumowując, ', 'lacz', 'Zapowiada zakończenie.'], ['człowiek może się zmienić, choć nikt nie zrobi tego za niego. ', 'teza', 'Powrót do tezy innymi słowami.'], ['Potrzebuje chwili, w której zobaczy prawdę o sobie, i odwagi, żeby zacząć naprawiać to, co zepsuł.', 'wniosek', 'Zakończenie zbiera oba argumenty: zrozumienie i naprawianie. Nie wprowadza niczego nowego.']]
      ]
    },
    opowiadanie: {
      temat: 'Napisz opowiadanie o spotkaniu z bohaterem wybranej lektury obowiązkowej. Wspólna przygoda przekonała Cię, że warto mieć czas dla innych.',
      f: {czas: ['Czas akcji', 'a'], miejsce: ['Miejsce akcji', 'b'], opis: ['Opis', 'c'], char: ['Charakterystyka', 'd'], dialog: ['Dialog', 'e'], retro: ['Retrospekcja', 'g'], zwrot: ['Zwrot akcji', 'f'], kulm: ['Punkt kulminacyjny', 'h'], puenta: ['Puenta', 'a']},
      p: [
        [['W ostatni piątek przed feriami ', 'czas', 'Czas akcji: jedno określenie wystarczy.'], ['zostałem sam w szkolnej bibliotece. ', 'miejsce', 'Miejsce akcji, potem uzupełnione szczegółami.'], ['Pachniało kurzem i mandarynkami, a za oknem śnieg padał tak gęsto, że latarnie wyglądały jak rozmazane plamy. ', 'opis', 'Krótki opis: zapach i obraz. Buduje nastrój, nie zatrzymuje akcji.'], ['Miałem dwadzieścia minut, żeby skończyć prezentację. Telefon znów zawibrował. Dziadek. Odrzuciłem połączenie.', 0, 'Problem bohatera: pośpiech i odrzucony telefon. To przygotowuje zakończenie.']],
        [['— Dlaczego nie odbierasz? — zapytał ktoś cicho.', 'dialog', 'Dialog uruchamia akcję.']],
        [['Na parapecie siedział jasnowłosy chłopiec w długim szaliku. Patrzył uważnie i poważnie, jakby pytanie, które zadał, było najważniejsze na świecie. ', 'char', 'Charakterystyka: wygląd i cecha (powaga, ciekawość) pokazana w zachowaniu.'], ['Od razu go poznałem. Mały Książę nigdy nie rezygnował z raz zadanego pytania.', 0, 'Bohater lektury rozpoznany po cesze z książki, a nie tylko po imieniu.']],
        [['— Nie mam czasu — mruknąłem.', 'dialog', 'Odpowiedź, która mówi o problemie.']],
        [['— Znałem kogoś, kto liczył gwiazdy i też nie miał czasu — westchnął. — Był bardzo samotny. ', 'dialog', 'Nawiązanie do Biznesmena. Lektura pracuje w fabule, a nie jest tylko wspomniana.'], ['Ja zostawiłem na planecie różę. Podlewałem ją i osłaniałem przed wiatrem, a jednak odszedłem, bo nie umiałem jej słuchać.', 'retro', 'Retrospekcja: krótki powrót do wydarzeń z książki.']],
        [['Chciałem odpowiedzieć, lecz ', 0, ''], ['nagle zgasło światło. Komputer umilkł, a moja prezentacja zniknęła razem z nim. ', 'zwrot', 'Zwrot akcji: zmienia położenie bohatera.'], ['W ciemności świecił tylko telefon. Trzecie nieodebrane połączenie.', 0, 'Napięcie rośnie.']],
        [['Serce waliło mi jak młot. Mogłem biec do informatyka i ratować pracę. Mogłem też zrobić coś innego. Popatrzyłem na chłopca, potem na ekran i nacisnąłem zieloną słuchawkę. ', 'kulm', 'Punkt kulminacyjny: decyzja w chwili największego napięcia.'], ['Dziadek siedział na przystanku. Autobus nie przyjechał, a on nie mógł iść dalej po śliskim chodniku.', 0, 'Stawka okazuje się poważniejsza niż prezentacja.']],
        [['— Idę po ciebie! — krzyknąłem i chwyciłem kurtkę.', 'dialog', 'Decyzja zamienia się w działanie.']],
        [['Kiedy się odwróciłem, parapet był pusty. Została na nim tylko mandarynka. Zjedliśmy ją z dziadkiem na pół, idąc powoli przez śnieg. Prezentację napisałem od nowa w niedzielę. ', 0, 'Rozwiązanie: wynika z decyzji, nie z przypadku.'], ['Komputer zapisuje pliki, ale tylko my możemy zapisać komuś swój czas.', 'puenta', 'Puenta: jedno zdanie, które wraca do tematu.']]
      ]
    }
  };
  KLOCKI.def('pis-model', {
    opis: 'Wzorcowe wypracowanie z podświetlaniem funkcji fragmentów i komentarzami.', domyslne: {t: 'rozprawka'},
    html: function (host, opc) {
      var M = MOD[opc.t] || MOD.rozprawka, akt = '', W = [], ch = []; host.innerHTML = '';
      host.appendChild(el('p', 'margin:0 0 10px;font-weight:700', 'Temat: ' + M.temat));
      var g = el('div', 'position:sticky;top:0'), tx = el('div', 'font:16.5px/1.75 Georgia,serif;margin:10px 0'), k = el('div', RAMKA); k.setAttribute('aria-live', 'polite'); host.appendChild(g); g.style.position = 'static';
      Object.keys(M.f).forEach(function (f) { var c = KLOCKI.ui.chip(M.f[f][0], false, function () { akt = akt === f ? '' : f; ch.forEach(function (x) { KLOCKI.ui.zaznacz(x[0], x[1] === akt); }); rys(); }); ch.push([c, f]); g.appendChild(c); });
      host.appendChild(tx); host.appendChild(k); var n = 0;
      M.p.forEach(function (p) { var a = el('p', 'margin:0 0 .55em'); p.forEach(function (z) { var s = el('span', 'border-radius:4px;-webkit-box-decoration-break:clone;box-decoration-break:clone', z[0]); if (z[2]) { s.style.cursor = 'pointer'; s.addEventListener('click', function () { W.forEach(function (w) { w[0].style.outline = 'none'; }); s.style.outline = '2px solid var(--accent,#0b6496)'; k.innerHTML = '<b></b> <span></span>'; k.firstChild.textContent = z[1] ? M.f[z[1]][0] + ':' : 'Komentarz:'; k.lastChild.textContent = z[2]; }); } a.appendChild(s); W.push([s, z[1]]); n += wyrazy(z[0]); }); tx.appendChild(a); });
      function rys() { W.forEach(function (w) { var t = akt && w[1] === akt; w[0].style.background = t ? 'rgba(' + BAR[M.f[akt][1]] + ',.24)' : 'none'; w[0].style.outline = 'none'; }); var ile = W.filter(function (w) { return w[1] === akt; }).length; k.textContent = akt ? M.f[akt][0] + ': zaznaczone fragmenty: ' + ile + '. Dotknij fragmentu, żeby przeczytać komentarz.' : 'Ta praca ma ' + n + ' wyrazów. Wybierz funkcję u góry albo dotknij zdania.'; }
      rys();
    }
  });

  var OCE = {
    rozprawka: {op: ['powierzchowny', 'pogłębiony'], pyt: 'Temat: Czy warto pomagać innym? Jaki to argument?', z: [
      ['Warto pomagać innym, bo to dobre. Na przykład bohaterowie „Kamieni na szaniec” sobie pomagali. Dlatego trzeba pomagać.', 0, 'Nie ma konkretnego wydarzenia ani wyjaśnienia. „Bo to dobre” powtarza tezę innymi słowami.'],
      ['Pomoc pokazuje, że człowiek nie jest sam nawet w najgorszej chwili. W „Kamieniach na szaniec” przyjaciele nie zostawiają aresztowanego Rudego. Ryzykują życie w akcji pod Arsenałem i odbijają go z rąk gestapo. Rudy umiera, ale wśród swoich. Pomoc miała sens, choć nie uratowała mu życia.', 1, 'Jest racja, konkretna scena, wyjaśnienie i myśl, która wychodzi poza oczywistość: pomoc ma wartość także wtedy, gdy nie kończy się sukcesem.'],
      ['W „Opowieści wigilijnej” Scrooge był skąpy. Najpierw przyszedł Marley, potem trzy duchy. Pierwszy pokazał przeszłość, drugi teraźniejszość, a trzeci przyszłość. Potem Scrooge się obudził i kupił indyka.', 0, 'To streszczenie. Brakuje racji i odpowiedzi na pytanie, dlaczego warto pomagać.'],
      ['Pomaganie zmienia także tego, kto pomaga. Scrooge z „Opowieści wigilijnej” był bogaty, ale samotny i ponury. Gdy wysłał Cratchitom indyka i zaczął dbać o Tima, po raz pierwszy od lat się śmiał. Dając, sam odzyskał radość i ludzi wokół siebie.', 1, 'Racja jest nieoczywista, sceny konkretne, a ostatnie zdanie wyjaśnia, co z nich wynika.'],
      ['Uważam, że warto pomagać. Po pierwsze, pomaganie jest ważne. Po drugie, pomaganie jest potrzebne. Po trzecie, każdy może potrzebować pomocy.', 0, 'Trzy hasła zamiast argumentów. Dwa pierwsze mówią to samo. Lepiej rozwinąć jeden powód niż wyliczyć trzy.']]},
    opowiadanie: {op: ['streszcza', 'opowiada'], pyt: 'Czy ten fragment tylko streszcza wydarzenia, czy naprawdę opowiada?', z: [
      ['Poszliśmy do lasu, spotkaliśmy wilka, uciekliśmy i wróciliśmy do domu. Było strasznie, ale fajnie.', 0, 'Cztery zdarzenia w jednym zdaniu i nazwane emocje. Czytelnik niczego nie widzi.'],
      ['Gałąź trzasnęła za moimi plecami. Zamarłem. Balladyna uniosła palec do ust, a w malinach coś ciężko odetchnęło.', 1, 'Jedna chwila pokazana dźwiękiem, gestem i oddechem. Napięcie rośnie bez słowa „strasznie”.'],
      ['— Cześć — powiedział Papkin. — Cześć — powiedziałem. — Co słychać? — zapytał. — Dobrze — odpowiedziałem.', 0, 'Jest dialog, ale nic nie wnosi: nie zdradza charakteru ani nie popycha akcji. Element musi być funkcjonalny.'],
      ['— Lwa zabiłem gołą ręką! — Papkin wypiął pierś. Gdy drzwi skrzypnęły, już siedział pod stołem. — Sprawdzam, czy nie ma tam myszy — szepnął.', 1, 'Dialog i zachowanie pokazują cechę bohatera „Zemsty”: przechwałki i tchórzostwo. To charakterystyka bez wyliczania cech.'],
      ['Nagle pojawił się czarodziej i wszystko naprawił. Potem się obudziłem i okazało się, że to był sen.', 0, 'Problem znika przypadkiem, a sen kasuje całą historię. Rozwiązanie powinno wynikać z decyzji bohatera.']]}
  };
  OCE.nie = {co: 'Przykład', op: ['łącznie', 'rozdzielnie'], pyt: 'Jak zapiszesz „nie” z wyrazem w nawiasie?', z: [
    ['Na biurku leżał (nie)przeczytany list.', 0, 'nieprzeczytany: imiesłów przymiotnikowy odpowiada na pytanie „jaki?”.'],
    ['(Nie)wiedząc, co robić, zadzwonił do Oli.', 1, 'nie wiedząc: imiesłów na -ąc, który się nie odmienia, zachowuje się jak czasownik.'],
    ['To była (nie)najlepsza decyzja.', 0, 'nienajlepsza: od 2026 r. przymiotnik piszemy łącznie w każdym stopniu. Dawne „nie najlepsza” do 2030 r. też jest uznawane na egzaminie.'],
    ['(Nie)ma czasu na kłótnie.', 1, 'nie ma: czasownik.'],
    ['Zachował się (nie)uprzejmie.', 0, 'nieuprzejmie: przysłówek od przymiotnika „uprzejmy”.'],
    ['(Nie)zawsze wygrywa najsilniejszy.', 1, 'nie zawsze: „zawsze” nie pochodzi od przymiotnika.'],
    ['(Nie)którzy uczniowie już wyszli.', 0, 'niektórzy: utrwalony wyjątek, jak „niejaki” i „nieswój”.'],
    ['(Nie)zrobiono jeszcze zdjęć.', 1, 'nie zrobiono: forma na -no to czasownik.']]};
  OCE.nowe = {co: 'Przykład', op: ['nowy zapis', 'dawny zapis', 'bez zmian'], pyt: 'Zapis wprowadzony w 2026 r., dawny, czy taki sam przed reformą i po niej?', z: [
    ['Mój wujek jest Lublinianinem.', 0, 'Mieszkańców miast, dzielnic i wsi piszemy teraz wielką literą. Dawniej: lublinianin.'],
    ['Spotkajmy się przy ulicy Długiej.', 2, 'Słowo „ulica” nadal ma małą literę.'],
    ['Idziemy na plac Zbawiciela.', 1, 'Nowy zapis: Plac Zbawiciela. Tak samo: Park, Most, Pomnik, Zamek, Kościół, Aleja.'],
    ['Polka i Francuzka pojechały do Europy.', 2, 'Mieszkańców krajów i kontynentów zawsze pisaliśmy wielką literą.'],
    ['Zastanawiam się, czy by nie zadzwonić.', 0, 'Po spójnikach „by” stoi teraz osobno. Dawniej: czyby.'],
    ['Dziś poszło mi nie najlepiej.', 1, 'Nowy zapis: nienajlepiej.'],
    ['Kupiłem niebieskiego Forda.', 0, 'Wielką literą piszemy teraz także pojedynczy egzemplarz wyrobu. Dawniej: niebieskiego forda.'],
    ['Napisałbym do niej, gdybym miał adres.', 2, '„By” z osobową formą czasownika zawsze pisaliśmy łącznie.']]};
  OCE.odpowiedz = {co: 'Odpowiedź', op: ['1 punkt', '0 punktów'], pyt: 'Tekst: „Podpisy pod zdjęciami podawały datę i krótki opis”. Polecenie: Wyjaśnij, dlaczego podpisy pomagały zwiedzającym.', z: [
    ['Bo były pomocne.', 1, 'Powtarza polecenie innymi słowami. Nie wiadomo, na czym polegała pomoc.'],
    ['Podpisy pomagały, ponieważ dzięki dacie i opisowi zwiedzający wiedzieli, kiedy zrobiono zdjęcie i co ono przedstawia.', 0, 'Jest odpowiedź, dowód z tekstu i związek między nimi.'],
    ['Podpisy zawierały datę i krótki opis.', 1, 'To prawda, ale tylko przepisana z tekstu. Brakuje słowa „dlaczego”: co zwiedzający dzięki temu zyskali?'],
    ['Zwiedzający mogli sprawdzić w podpisie datę, więc rozumieli, z jakich czasów pochodzi zdjęcie.', 0, 'Krótko, bez słowa „ponieważ”, a związek jest jasny. Schemat to pomoc, a nie wymóg.'],
    ['Podpisy pomagały, bo były duże i kolorowe, więc każdy je zauważył.', 1, 'Tekst nic nie mówi o wielkości ani kolorze. Dopisany szczegół nie jest dowodem.']]};
  OCE.zacheta = {co: 'Zdanie', op: ['argument', 'puste hasło'], pyt: 'Zaproszenie na warsztaty kaligrafii. Czy to argument, który zachęca właśnie do nich?', z: [
    ['Na pewno będzie super!', 1, 'Pasuje do każdego wydarzenia na świecie.'],
    ['Nauczysz się ozdobnie podpisywać kartki świąteczne.', 0, 'Konkretna korzyść, której nie da turniej szachowy ani mecz.'],
    ['Serdecznie zapraszamy wszystkich chętnych.', 1, 'To uprzejmość, a nie powód, żeby przyjść.'],
    ['Pracę ze stalówką pokaże ci zawodowa kaligrafka.', 0, 'Rzadka okazja związana z tym wydarzeniem.'],
    ['Warto przyjść, bo warto rozwijać zainteresowania.', 1, 'Zbyt ogólne. Dopisz, jaką umiejętność i do czego ją wykorzystasz.'],
    ['Powolne pisanie uspokaja po tygodniu pełnym sprawdzianów.', 0, 'Drugi rodzaj korzyści: samopoczucie. Dobrze łączy się z argumentem o umiejętności.']]};
  OCE.fakty = {co: 'Zdanie', op: ['zgodne z lekturą', 'błąd rzeczowy'], pyt: 'Czy uczeń dobrze pamięta lekturę?', z: [
    ['Rudy zginął podczas akcji pod Arsenałem.', 1, 'Pod Arsenałem Rudego odbito. Zmarł kilka dni później wskutek tortur, którym poddano go w śledztwie.'],
    ['Balladyna zabiła Alinę w lesie podczas zbierania malin.', 0, 'Tak. Kirkor miał ożenić się z tą, która pierwsza wróci z pełnym dzbankiem malin.'],
    ['Scrooge był wspólnikiem Marleya.', 0, 'Tak. Marley zmarł siedem lat przed wydarzeniami i pojawia się jako duch.'],
    ['W „Zemście” Cześnik i Rejent kłócą się o las.', 1, 'Spór dotyczy muru granicznego przy zamku.'],
    ['Lis uczy Małego Księcia, na czym polega oswajanie.', 0, 'Tak. „Oswoić” znaczy dla Lisa „stworzyć więzy”.'],
    ['W „Dziadach” cz. II widmo złego pana dostaje od chłopów wodę i ulgę.', 1, 'Nikt nie może mu pomóc. Ptaki, dusze skrzywdzonych poddanych, odbierają mu jedzenie i picie.'],
    ['Skawiński z „Latarnika” walczył w powstaniu i przez wiele lat tułał się po świecie.', 0, 'Tak. Dlatego spokojna praca w latarni tak wiele dla niego znaczyła.'],
    ['Papkin jest odważnym rycerzem w służbie Rejenta.', 1, 'Jest tchórzem i samochwałą, a służy Cześnikowi.']]};
  OCE.wniosek = {co: 'Zdanie', op: ['podane wprost', 'wniosek', 'domysł'], pyt: 'Tekst o bibliotece rzeczy: skąd to wiesz?', z: [
    ['Latem w bibliotece rzeczy często pożycza się namioty.', 0, 'Tekst mówi to dosłownie: „latem namioty”.'],
    ['To, co ludzie pożyczają, zależy od pory roku.', 1, 'Nikt tego nie napisał, ale wynika to z sanek zimą i namiotów latem.'],
    ['Właściciel sklepu zarabia mniej niż rok temu.', 2, 'On tak uważa. Tekst nie podaje żadnych danych o jego zarobkach.'],
    ['Zniszczenia zdarzają się rzadko.', 1, 'Cztery przedmioty z trzystu to mniej więcej jeden na siedemdziesiąt pięć. Liczby są podane, a ocenę wyciągasz sam.'],
    ['Pani Ewa ufa dziś ludziom bardziej niż na początku.', 1, 'Najpierw się bała, a teraz mówi, że ludzie dbają o wspólne rzeczy.'],
    ['Wkrótce biblioteka rzeczy powstanie w każdym mieście.', 2, 'Tekst mówi o kilku miastach. O przyszłości nie ma ani słowa.']]};
  OCE.fakt = {co: 'Zdanie', op: ['fakt', 'opinia'], pyt: 'Czy to zdanie da się sprawdzić, czy ocenia?', z: [
    ['„Zemstę” napisał Aleksander Fredro.', 0, 'Wystarczy zajrzeć na okładkę.'],
    ['„Zemsta” to najzabawniejsza polska komedia.', 1, 'Słowo „najzabawniejsza” zależy od gustu. Nie ma na to miarki.'],
    ['Mount Everest ma 5000 metrów wysokości.', 0, 'Zdanie jest nieprawdziwe, ale podaje coś, co można sprawdzić. Ma postać faktu, tylko błędnego. Szczyt ma około 8849 m.'],
    ['Wycieczka trwała zdecydowanie za długo.', 1, '„Za długo” to ocena. Faktem byłoby: „Wycieczka trwała sześć godzin”.'],
    ['Według ankiety 28 z 40 uczniów lubi stołówkę.', 0, 'Faktem jest wynik ankiety. Opiniami były odpowiedzi poszczególnych uczniów.'],
    ['Każdy powinien przeczytać „Małego Księcia”.', 1, '„Powinien” wyraża stanowisko. W rozprawce to zdanie mogłoby być tezą.']]};
  OCE.rola = {co: 'Zdanie', op: ['teza', 'argument', 'przykład', 'wniosek'], pyt: 'Jaką rolę pełni zdanie w wypowiedzi o szkolnym ogródku?', z: [
    ['Nasza szkoła powinna założyć ogródek.', 0, 'To stanowisko, którego autor będzie bronić.'],
    ['Opieka nad roślinami uczy systematyczności.', 1, 'To powód: odpowiada na pytanie „dlaczego?”.'],
    ['Klasa 6a przez dwa miesiące codziennie podlewała pomidory i zebrała cztery skrzynki.', 2, 'Konkretna klasa i konkretne zdarzenie.'],
    ['Własne warzywa pokazują też, ile pracy kosztuje jedzenie.', 1, 'Drugi powód, inny niż pierwszy.'],
    ['Ogródek warto więc założyć, jeśli znajdą się opiekunowie na wakacje.', 3, 'Zbiera rozważania i wraca do tezy. Poznajesz po słowie „więc”.']]};
  OCE.chwyt = {co: 'Wypowiedź', op: ['uczciwy argument', 'nieuczciwy chwyt'], pyt: 'Czy to rzetelnie uzasadnia stanowisko?', z: [
    ['Nie słuchajmy Kuby, przecież on ma dwóję z matematyki.', 1, 'Atak na osobę. Ocena z matematyki nie mówi nic o tym, czy pomysł Kuby jest dobry.'],
    ['Pojemnik na baterie warto ustawić przy wejściu, bo mija go każdy uczeń.', 0, 'Powód dotyczy sprawy i da się go sprawdzić.'],
    ['Wszyscy tak robią, więc to musi być dobre.', 1, 'Odwołanie do tłumu. Popularność nie jest dowodem.'],
    ['Albo kupimy tablety, albo szkoła upadnie.', 1, 'Fałszywy wybór: ukrywa wszystkie inne możliwości.'],
    ['Mój kuzyn nie uczył się i zdał, więc nauka jest niepotrzebna.', 1, 'Jeden przypadek nie dowodzi reguły.'],
    ['Zajęcia warto zacząć później, bo w ankiecie połowa klasy skarży się na niewyspanie.', 0, 'Jest dana i związek ze sprawą. Można dyskutować, ale argument jest uczciwy.']]};
  OCE.granica = {co: 'Wniosek', op: ['można tak napisać', 'za daleko'], pyt: 'W marcu z wypożyczalni gier skorzystało 16 osób, w kwietniu 24. W kwietniu na stronie szkoły pojawiła się instrukcja.', z: [
    ['W kwietniu z wypożyczalni skorzystało więcej osób niż w marcu.', 0, '24 to więcej niż 16. Czysty odczyt danych.'],
    ['Liczba użytkowników wzrosła o połowę.', 0, 'Wzrost o 8, a 8 to połowa z 16, czyli 50%.'],
    ['Instrukcja sprawiła, że przyszło więcej osób.', 1, 'To możliwe, ale nieudowodnione. W kwietniu mogło się zmienić także coś innego.'],
    ['Instrukcja mogła zachęcić część uczniów.', 0, 'Słowo „mogła” uczciwie pokazuje, że to przypuszczenie.'],
    ['W maju skorzystają 32 osoby.', 1, 'Dwa miesiące to za mało, żeby przewidywać trzeci.'],
    ['Uczniowie wolą gry od książek.', 1, 'O książkach nie ma tu żadnych danych.']]};
  KLOCKI.def('pis-ocena', {
    opis: 'Ocena krótkich fragmentów prac z natychmiastowym wyjaśnieniem.', domyslne: {t: 'rozprawka'},
    html: function (host, opc) {
      var O = OCE[opc.t] || OCE.rozprawka, i = 0, dob = 0; host.innerHTML = '<div class="k"></div><div class="b" style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0"></div><div class="w" aria-live="polite"></div>';
      var K = host.querySelector('.k'), B = host.querySelector('.b'), W = host.querySelector('.w');
      function guz(t, f) { var b = KLOCKI.ui.btn(t, f); b.style.minHeight = '44px'; b.style.fontSize = '15px'; B.appendChild(b); }
      function start() {
        var z = O.z[i]; W.removeAttribute('style'); W.textContent = ''; K.textContent = ''; B.textContent = '';
        K.appendChild(el('div', 'color:' + TS + ';font-size:14px', (O.co || 'Fragment') + ' ' + (i + 1) + ' z ' + O.z.length)); K.appendChild(el('p', 'margin:4px 0 8px;font-weight:700', O.pyt)); K.appendChild(el('div', RAMKA + ';font-family:Georgia,serif;font-size:16.5px', z[0]));
        O.op.forEach(function (n, j) { guz(n, function () {
          var t = j === z[1], kon = i === O.z.length - 1; if (t) dob++; W.style.cssText = RAMKA + ';border-left:4px solid ' + (t ? OK : ZL); W.innerHTML = '<b style="color:' + (t ? OK : ZL) + '">' + (t ? 'Zgadza się: ' : 'Nie. Poprawna odpowiedź: ') + O.op[z[1]] + '.</b> ' + z[2] + (kon ? '<div><b>Trafne oceny: ' + dob + ' z ' + O.z.length + '.</b></div>' : '');
          B.textContent = ''; guz(kon ? 'Jeszcze raz' : 'Następny', function () { if (kon) { i = 0; dob = 0; } else i++; start(); });
        }); });
      }
      start();
    }
  });

  var LIS = {
    rozprawka: ['Odpowiadam dokładnie na pytanie z tematu', 'Jest teza albo hipoteza', 'Lektura obowiązkowa: autor, tytuł, konkretna scena', 'Drugi utwór, jeśli każe temat', 'Po każdym przykładzie jest wyjaśnienie', 'Zakończenie wraca do tezy', 'Sprawdzone przecinki przed „że”, „który”, „ponieważ”'],
    opowiadanie: ['Opowiadam dokładnie o tym, co jest w temacie', 'Bohater lektury działa, a nie tylko się pojawia', 'Co najmniej 6 elementów z listy dziesięciu', 'Jest punkt kulminacyjny', 'Dialog zapisany od myślnika, każda osoba w nowej linii', 'Jeden narrator i jeden czas', 'Ostatnie zdanie wraca do tematu']
  };
  KLOCKI.def('pis-warsztat', {
    opis: 'Miejsce do pisania: licznik wyrazów i akapitów, progi egzaminacyjne i lista kontrolna.', domyslne: {t: 'rozprawka'},
    html: function (host, opc) {
      var t = LIS[opc.t] ? opc.t : 'rozprawka', key = 'pis:' + t, S = {}; try { S = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { S = {}; } S.l = S.l || [];
      host.innerHTML = ''; var ta = el('textarea', 'width:100%;box-sizing:border-box;min-height:230px;font:16px/1.65 Georgia,serif;padding:12px;border:1.5px solid var(--border,#cfd6dd);border-radius:10px;background:var(--surface,#fff);color:inherit;resize:vertical'); ta.id = 'pis-' + t; ta.setAttribute('aria-label', 'Twoja praca'); ta.placeholder = 'Zacznij tutaj. Nowy akapit: naciśnij Enter.'; ta.value = S.x || '';
      var pas = el('div', 'position:relative;height:12px;border-radius:6px;background:var(--border,#dfe4ea);margin:12px 0 6px;overflow:hidden'), w = el('i', 'display:block;height:100%;width:0'), pr = el('span', 'position:absolute;top:0;bottom:0;left:' + 100 * 200 / 350 + '%;width:3px;background:var(--text,#17202b)'); pas.appendChild(w); pas.appendChild(pr);
      var st = el('div', RAMKA), li = el('div', 'margin-top:12px'), cz = 0; st.setAttribute('aria-live', 'polite'); [ta, pas, st, li].forEach(function (x) { host.appendChild(x); });
      li.appendChild(el('b', '', 'Sprawdź przed oddaniem'));
      LIS[t].forEach(function (n, i) { var l = el('label', 'display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer;line-height:1.45'), c = el('input', 'width:20px;height:20px;flex:none;margin:1px 0 0'); c.type = 'checkbox'; c.checked = !!S.l[i]; c.addEventListener('change', function () { S.l[i] = c.checked ? 1 : 0; zap(); }); l.appendChild(c); l.appendChild(el('span', '', n)); li.appendChild(l); });
      function zap() { try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) {} }
      function licz() {
        var x = ta.value, n = wyrazy(x), a = x.split(/\n+/).filter(function (z) { return z.trim(); }).length; w.style.width = Math.min(100, 100 * n / 350) + '%'; w.style.background = n > 180 ? (n >= 200 ? OK : '#d97706') : ZL;
        var m = {}, cz0 = 'jest było bardzo mieć żeby tylko który która które przez jego jest swoje swoją kiedy także również'.split(' '); (x.toLowerCase().match(/[a-zà-ž]{4,}/g) || []).forEach(function (z) { if (cz0.indexOf(z) < 0) m[z] = (m[z] || 0) + 1; });
        var pow = Object.keys(m).filter(function (z) { return m[z] >= 5; }).sort(function (p, q) { return m[q] - m[p]; }).slice(0, 3).map(function (z) { return '„' + z + '” ' + m[z] + ' razy'; });
        st.innerHTML = '<b></b><div class="p"></div>'; st.firstChild.textContent = 'Wyrazy: ' + n + ', akapity: ' + a; st.lastChild.textContent = (n === 0 ? 'Kreska na pasku to 200 wyrazów, wymagane minimum.' : n <= 180 ? 'Do 180 wyrazów egzaminator ocenia tylko 3 z 8 kryteriów. Brakuje ' + (200 - n) + ' do minimum.' : n < 200 ? 'Blisko. Jeszcze ' + (200 - n) + ' do minimum.' : 'Minimum osiągnięte. Teraz sprawdź listę poniżej.') + (n >= 60 && a < 3 && t === 'rozprawka' ? ' Podziel tekst na akapity.' : '') + (pow.length ? ' Często powtarzasz: ' + pow.join(', ') + '.' : '');
      }
      ta.addEventListener('input', function () { licz(); clearTimeout(cz); cz = setTimeout(function () { S.x = ta.value; zap(); }, 400); });
      licz();
    }
  });
})();
