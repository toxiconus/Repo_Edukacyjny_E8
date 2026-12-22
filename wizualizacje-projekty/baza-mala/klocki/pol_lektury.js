/* KLOCEK lek-motyw {m="dar"} — wybierasz motyw z tematu, dostajesz lektury obowiązkowe VII–VIII: bohater, sytuacja, wniosek.
   Wniosek odsłania się po kliknięciu, żeby uczeń najpierw spróbował sam. */
(function () {
  var KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KD = 'var(--c-basic,#2e7d4f)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var M = {
    przemiana: {n: 'Przemiana', c: [
      ['Opowieść wigilijna', 'Ebenezer Scrooge', 'Widzi z duchami swoją przeszłość, teraźniejszość i samotną śmierć.', 'Człowiek może się zmienić w każdym wieku, jeśli zobaczy skutki swojego życia.'],
      ['Quo vadis', 'Marek Winicjusz', 'Z porywczego żołnierza, który chce porwać Ligię, staje się człowiekiem łagodnym.', 'Miłość i spotkanie z innymi wartościami zmieniają silniej niż przymus.'],
      ['Pan Tadeusz', 'Jacek Soplica (ksiądz Robak)', 'Po zabiciu Stolnika porzuca dawne życie, zostaje zakonnikiem i służy ojczyźnie.', 'Winy nie da się cofnąć, ale można próbować ją odkupić.'],
      ['Syzyfowe prace', 'Marcin Borowicz', 'Uległy uczeń rosyjskiej szkoły przeżywa wstrząs, gdy Zygier recytuje „Redutę Ordona”.', 'Literatura potrafi obudzić w człowieku tożsamość.']]},
    wina: {n: 'Wina i kara', c: [
      ['Balladyna', 'Balladyna', 'Zabija siostrę Alinę, wypiera się matki, a na końcu ginie od pioruna.', 'Jedna zbrodnia pociąga następne, a kara przychodzi, nawet gdy ludzie jej nie wymierzą.'],
      ['Dziady cz. II', 'Widmo złego pana', 'Za życia był okrutny dla poddanych, po śmierci cierpi głód i nikt nie może mu pomóc.', 'Kto nie był człowiekiem dla innych, sam nie znajdzie litości.'],
      ['Świtezianka', 'strzelec', 'Przysięga wierność, a po chwili łamie słowo i ginie w jeziorze.', 'Danego słowa nie wolno lekceważyć.'],
      ['Latarnik', 'Skawiński', 'Zaczytany nie zapala latarni i traci upragniony spokój.', 'Nawet niezawinione zaniedbanie obowiązku ma skutki.']]},
    przyjazn: {n: 'Przyjaźń', c: [
      ['Mały Książę', 'Mały Książę i Lis', 'Lis uczy go oswajania: przyjaźń wymaga czasu i cierpliwości.', 'Stajemy się odpowiedzialni za tych, z którymi tworzymy więź.'],
      ['Kamienie na szaniec', 'Alek, Zośka i Rudy', 'Zośka organizuje odbicie Rudego z rąk gestapo pod Arsenałem.', 'Prawdziwy przyjaciel ryzykuje, gdy potrzebna jest pomoc.'],
      ['Opowieść wigilijna', 'Scrooge i Fred', 'Siostrzeniec co roku zaprasza go na święta, mimo odmów.', 'Życzliwość bez wzajemności może w końcu otworzyć drugiego człowieka.']]},
    odwaga: {n: 'Odwaga i poświęcenie', c: [
      ['Kamienie na szaniec', 'Rudy', 'Torturowany podczas przesłuchań nie zdradza kolegów.', 'Odwaga to wierność innym, nawet za cenę cierpienia.'],
      ['Reduta Ordona', 'obrońcy reduty', 'Bronią się przed ogromną przewagą, a na końcu reduta wylatuje w powietrze.', 'Bohaterstwo może być zwycięstwem moralnym mimo klęski.'],
      ['Syzyfowe prace', 'Bernard Zygier', 'W rosyjskiej szkole recytuje zakazany polski wiersz.', 'Odwagą bywa także słowo powiedziane we właściwej chwili.'],
      ['Quo vadis', 'chrześcijanie', 'Prześladowani przez Nerona nie wyrzekają się wiary.', 'Siła przekonań może być większa niż siła władzy.']]},
    ojczyzna: {n: 'Ojczyzna', c: [
      ['Latarnik', 'Skawiński', 'Po czterdziestu latach tułaczki wzrusza go „Pan Tadeusz”.', 'Ojczyznę nosi się w języku i wspomnieniach, nawet daleko od domu.'],
      ['Pan Tadeusz', 'mieszkańcy Soplicowa', 'Zwaśnione rody godzą się i razem ruszają do walki.', 'Wspólny cel jest ważniejszy niż dawne urazy.'],
      ['Kamienie na szaniec', 'harcerze Szarych Szeregów', 'Prowadzą mały sabotaż i pracują nad sobą.', 'Patriotyzm to codzienna praca, a nie tylko walka.'],
      ['Syzyfowe prace', 'uczniowie z Klerykowa', 'Spotykają się potajemnie, by czytać polską literaturę.', 'Rusyfikacja okazała się pracą daremną, stąd tytuł.']]},
    konflikt: {n: 'Konflikt i zgoda', c: [
      ['Zemsta', 'Cześnik i Rejent', 'Kłócą się o mur, a ślub Klary i Wacława prowadzi do zgody.', 'Spory o drobiazgi wynikają z dumy, a zgoda jest możliwa.'],
      ['Pan Tadeusz', 'Soplicowie i Horeszkowie', 'Spór o zamek kończą zaręczyny Tadeusza i Zosi.', 'Młode pokolenie może zakończyć konflikt starszych.'],
      ['Balladyna', 'Balladyna i matka', 'Wstydzi się matki i wypędza ją z zamku.', 'Ambicja może zniszczyć najbliższe więzi.']]},
    dar: {n: 'Dar', c: [
      ['Latarnik', 'Skawiński', 'Dostaje paczkę polskich książek.', 'Najcenniejszy dar nie musi być drogi, ma trafiać w to, czego komuś brakuje.'],
      ['Mały Książę', 'Lis', 'Na pożegnanie daje Małemu Księciu tajemnicę: dobrze widzi się tylko sercem.', 'Darem może być mądrość.'],
      ['Opowieść wigilijna', 'Scrooge', 'Posyła rodzinie Cratchitów indyka i podnosi Bobowi pensję.', 'Dawanie uszczęśliwia także tego, kto daje.']]},
    marzenia: {n: 'Marzenia i ambicje', c: [
      ['Artysta', 'Kogut', 'Zgłasza się do cyrku i udaje lwa, zamiast być sobą.', 'Ambicja bez uczciwej oceny własnych możliwości ośmiesza.'],
      ['Balladyna', 'Balladyna', 'Dla władzy posuwa się do zbrodni.', 'Cel nie usprawiedliwia środków.'],
      ['Mały Książę', 'dorośli z planet', 'Król chce rządzić, Próżny być podziwiany, Bankier liczy gwiazdy.', 'Można gonić za rzeczami, które nic nie znaczą.'],
      ['Zemsta', 'Papkin', 'Przechwala się odwagą, a jest tchórzem.', 'Udawanie kogoś innego prędzej czy później się wydaje.']]}
  };
  KLOCKI.def('lek-motyw', {
    opis: 'Wybierasz motyw z tematu wypracowania i widzisz pasujące lektury z klas VII–VIII: bohatera, sytuację i wniosek odsłaniany po namyśle.',
    domyslne: {m: 'przemiana'},
    html: function (host, opc) {
      host.innerHTML = '<div class="lm-t" style="margin-bottom:8px"></div><div class="lm-l"></div>';
      var t = host.querySelector('.lm-t'), l = host.querySelector('.lm-l'), k = M[opc.m] ? opc.m : 'przemiana', cs = Object.keys(M).map(function (z) { var c = KLOCKI.ui.chip(M[z].n, z === k, function () { k = z; cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === k); }); rys(); }); t.appendChild(c); return [c, z]; });
      function rys() {
        l.innerHTML = ''; M[k].c.forEach(function (e) {
          var d = document.createElement('div'); d.style.cssText = RAMKA + ';border-left:4px solid ' + KA;
          d.innerHTML = '<div style="font-weight:700;color:' + KA + '">„' + e[0] + '”</div><div><b>' + e[1] + '.</b> ' + e[2] + '</div>';
          var w = document.createElement('div'); w.style.cssText = 'display:none;margin-top:4px;color:' + KD; w.innerHTML = '<b>Wniosek:</b> ' + e[3];
          var b = KLOCKI.ui.btn('I co z tego wynika?', function () { w.style.display = 'block'; b.style.display = 'none'; }); d.appendChild(b); d.appendChild(w); l.appendChild(d);
        });
      }
      rys();
    }
  });

  /* KLOCEK lek-os {l="balladyna"|"kamienie"|"dziady"|"zemsta"|"ksiaze"|"wigilia"|"soplica"|"latarnik"|"quovadis"|"syzyfowe"|"switezianka"|"reduta"} — wydarzenia krok po kroku: linia narasta (władza / ryzyko), osoby znikają, pytanie odsłania komentarz.
     Nowa lektura = nowy wpis w OS: os (nazwa linii), pyt (tekst przycisku), kto (osoby), e: [tytuł, poziom 0–5, kogo tracimy, co się dzieje, komentarz]. */
  var OS = {
    balladyna: {os: 'władza', pyt: 'Czy mogła się zatrzymać?', kto: ['Alina', 'Matka', 'Gralon', 'Grabiec', 'Pustelnik', 'Kirkor', 'Kostryn'], e: [
      ['Chata', 0, [], 'Książę Kirkor szuka ubogiej żony. Ma wybrać tę siostrę, która pierwsza nazbiera dzban malin.', 'Jeszcze nic się nie stało. Balladyna jest ambitna, ale niewinna.'],
      ['Las', 1, ['Alina'], 'Alina ma pełny dzban. Balladyna zabija ją nożem i zabiera maliny. Na czole zostaje krwawa plama.', 'Tak. Nikt jej nie zmuszał, siostra jej nie zagrażała. To najważniejszy wybór w całym dramacie.'],
      ['Zamek', 3, [], 'Jest żoną Kirkora. Ukrywa, kim jest jej matka, i każe ją trzymać w wieży. Mąż wyrusza na wojnę.', 'Tak. Mogła wyznać prawdę mężowi, ale wybrała wstyd i kłamstwo.'],
      ['Posłaniec', 3, ['Gralon'], 'Gralon przywozi dar od Kirkora. Balladyna boi się, że wie za dużo. Zabija go z pomocą Kostryna.', 'Tak, ale jest trudniej: teraz ma wspólnika i dwie tajemnice.'],
      ['Uczta', 3, ['Matka'], 'Matka przychodzi do gości. Balladyna mówi, że jej nie zna, i każe ją wypędzić w burzę.', 'Tak. Nikogo tu nie zabija, a mimo to zrywa ostatnią więź z dawnym życiem.'],
      ['Noc', 4, ['Grabiec', 'Pustelnik'], 'Z Kostrynem zabija śpiącego Grabca, bo ma koronę Lecha. Każe też zgładzić Pustelnika, który zna prawdę.', 'Coraz mniej. Teraz zabija już nie tylko ze strachu, ale i dla korony.'],
      ['Bitwa', 4, ['Kirkor'], 'Wojsko Kostryna pokonuje Kirkora. Mąż ginie.', 'Zło przerosło prywatną tajemnicę: płaci za nie cały kraj.'],
      ['Chleb', 5, ['Kostryn'], 'Kroi chleb nożem zatrutym z jednej strony. Kostryn umiera, a ona sama zostaje królową.', 'Pozbyła się ostatniego świadka i ostatniego sojusznika. Obok niej nie ma już nikogo.'],
      ['Sąd', 0, [], 'Jako królowa sądzi nieznanych winnych: otrucia Kostryna, zabicia Aliny i skrzywdzenia matki. Trzy razy skazuje siebie. Uderza piorun.', 'Mogła skłamać, a jednak wydała wyrok. Chciała być sprawiedliwą królową, ale prawda okazała się wyrokiem na nią.']]},
    kamienie: {os: 'ryzyko', pyt: 'Jaką wartość tu widać?', kto: ['Alek', 'Rudy', 'Zośka'], e: [
      ['Matura 1939', 0, [], 'Trzej koledzy z liceum Batorego i harcerskiej drużyny zdają maturę. Planują studia i wakacje.', 'Przyjaźń i praca nad sobą. Zaczęły się przed wojną, a nie pod Arsenałem.'],
      ['Wrzesień', 1, [], 'Wybucha wojna. Chłopcy idą z drużyną na wschód, a potem wracają do zajętej Warszawy.', 'Odpowiedzialność za młodszych i niezgoda na bezczynność.'],
      ['Praca i nauka', 1, [], 'Zarabiają na życie, np. szklą okna i dają korepetycje. Uczą się potajemnie.', 'Pracowitość. Bohaterstwo to także zwykłe, codzienne obowiązki.'],
      ['Mały sabotaż', 2, [], 'Rudy maluje kotwicę na pomniku Lotnika. Alek zdejmuje niemiecką tablicę z pomnika Kopernika.', 'Pomysłowość i odwaga bez zabijania. Celem było podtrzymanie nadziei.'],
      ['Dywersja', 4, [], 'Walczą z bronią. W noc sylwestrową 1942/1943 wysadzają tory pod Kraśnikiem.', 'Gotowość do walki, a razem z nią rozterki: pierwszy raz trzeba zabijać.'],
      ['Aresztowanie', 4, [], 'W nocy z 22 na 23 marca 1943 r. gestapo zabiera Rudego i jego ojca. Rudy jest bity, ale milczy.', 'Wierność. Milczenie Rudego chroni kolegów.'],
      ['Arsenał', 5, [], '26 marca Zośka z kolegami odbija Rudego z więźniarki. Alek zostaje ranny.', 'Braterstwo: przyjaciela nie zostawia się w potrzebie.'],
      ['30 marca', 5, ['Rudy', 'Alek'], 'Rudy umiera wskutek tortur, Alek od ran. Tego samego dnia.', 'Godność wobec śmierci i cena, jaką płaci się za wolność.'],
      ['Celestynów', 5, [], 'Zośka jest załamany, ale wraca do działania. W maju 1943 r. bierze udział w uwolnieniu więźniów z transportu.', 'Siła mimo żałoby. Zośka spisuje też wspomnienia o przyjaciołach.'],
      ['Sieczychy', 5, ['Zośka'], 'W nocy z 20 na 21 sierpnia 1943 r. Zośka ginie w ataku na strażnicę graniczną.', 'Służba do końca. Zostaje pytanie: czy życie takich ludzi można było ocalić?']]},
    dziady: {os: 'groza', pyt: 'Czego zabrakło w życiu?', kto: [], e: [
      ['Kaplica', 1, [], 'Noc przed Zaduszkami. Guślarz każe zasłonić okna i zgasić światła. Chór pyta, co to będzie.', 'Jeszcze nikogo nie ma. Nastrój budują ciemność, cisza i powtarzane pytanie.'],
      ['Józio i Rózia', 1, [], 'Przylatują dwa aniołki. Miały wszystko, a nie mogą wejść do nieba. Proszą o dwa ziarna gorczycy.', 'Goryczy, czyli trudu i smutku. Bez niej człowiek nie poznaje całego życia.'],
      ['Zły Pan', 5, [], 'O północy za oknem staje widmo dziedzica. Prosi o wodę i ziarna pszenicy, ale ptaki wszystko mu wyrywają.', 'Litości. Kto nie był człowiekiem dla innych, temu ludzie nie mogą pomóc.'],
      ['Zosia', 2, [], 'Zjawia się piękna pasterka z wiankiem i barankiem. Prosi, żeby ktoś ściągnął ją na ziemię.', 'Miłości. Lekceważyła uczucia innych i z nikim się nie związała.'],
      ['Milczące widmo', 4, [], 'Nieproszona zjawa z raną w piersi milczy, nie słucha zaklęć i idzie za kobietą w żałobie.', 'Tego nie wiemy. Guślarz też nie. Odpowiedzi trzeba szukać w innych częściach „Dziadów”.']]},
    zemsta: {os: 'złość', pyt: 'Co tu śmieszy?', kto: [], e: [
      ['Plan Cześnika', 1, [], 'Cześnik chce się ożenić z Podstoliną, bo jest bogata. Boi się jednak rozmów z kobietami i wysyła Papkina.', 'Komizm postaci: groźny szlachcic jest nieśmiały, a swatem zostaje największy samochwała.'],
      ['Bójka o mur', 4, [], 'Rejent naprawia mur graniczny. Cześnik wysyła ludzi z kijami, a sam krzyczy z okna.', 'Komizm sytuacji i słowa: dorośli biją się o dziurę w murze, a nazywają się przy tym lubymi sąsiadami.'],
      ['Jeniec', 2, [], 'Wacław, syn Rejenta, daje się Papkinowi wziąć do niewoli. Chce być blisko Klary.', 'Komizm sytuacji: jeniec sam zabiega o niewolę, a Papkin chwali się zwycięstwem.'],
      ['Krokodyl', 2, [], 'Papkin wyznaje Klarze miłość. Ona żąda milczenia, postu i żywego krokodyla.', 'Komizm słowa: Papkin powtarza słowo krokodyl z coraz większym przerażeniem.'],
      ['Wyzwanie', 4, [], 'Papkin zanosi Rejentowi wyzwanie na pojedynek. Najpierw zuchwały, potem ledwie mówi.', 'Komizm postaci: im spokojniejszy jest Rejent, tym mniejszy robi się Papkin.'],
      ['Intercyza', 5, [], 'Rejent chce ożenić syna z Podstoliną, żeby dokuczyć Cześnikowi. Za zerwanie umowy grozi 100 tysięcy.', 'Niewiele. Rejent dla zemsty poświęca szczęście syna. Komedia robi się tu poważna.'],
      ['Testament i list', 5, [], 'Papkin myśli, że wypił truciznę, i pisze testament. Cześnik dyktuje Dyndalskiemu list w imieniu Klary.', 'Komizm sytuacji i słowa: Dyndalski zapisuje wszystko dosłownie, a zakochana panna mówi jak stary szlachcic.'],
      ['Ślub', 3, [], 'Cześnik więzi Wacława i daje mu wybór: wieża albo ślub z Klarą. Wacław wybiera ślub.', 'Komizm sytuacji: Cześnik chce ukarać wroga, a spełnia marzenie jego syna.'],
      ['Zgoda', 0, [], 'Rejent przychodzi się bić, a zastaje nowożeńców. Klara płaci umówioną sumę i sąsiedzi się godzą.', 'Odwrócenie: zemsta doprowadziła do zgody, chociaż nikt tego nie planował.']]},
    ksiaze: {os: 'zrozumienie', pyt: 'Czego się tu uczy?', kto: [], e: [
      ['Róża', 0, [], 'Na małej planecie wyrasta piękna i kapryśna Róża. Mały Książę dba o nią, ale jej słowa go ranią. Odlatuje.', 'Jeszcze niewiele. Ocenia Różę po słowach, a nie po tym, co dla niego robi.'],
      ['Król i Próżny', 1, [], 'Król chce rządzić, choć nie ma poddanych. Próżny czeka na oklaski, choć nikt nie przychodzi.', 'Władza i podziw nic nie znaczą, gdy obok nie ma nikogo.'],
      ['Pijak i Bankier', 1, [], 'Pijak pije, żeby zapomnieć, że wstydzi się picia. Bankier liczy gwiazdy i uważa je za swoje.', 'Można kręcić się w kółko albo posiadać rzeczy, którym nic się nie daje.'],
      ['Latarnik i Geograf', 2, [], 'Latarnik bez przerwy zapala i gasi lampę. Geograf opisuje świat, którego nie widział. Mówi, że kwiaty szybko przemijają.', 'Latarnik troszczy się o coś poza sobą. A Róża jest krucha i została sama.'],
      ['Ogród róż', 1, [], 'Na Ziemi widzi tysiące róż takich jak jego. Płacze, bo myślał, że ma jedyną na świecie.', 'Czuje rozczarowanie. Patrzy jeszcze tylko na wygląd.'],
      ['Lis', 4, [], 'Lis prosi, żeby go oswoić. Uczy cierpliwości, stałych pór spotkań i odpowiedzialności.', 'Róża jest jedyna, bo poświęcił jej czas. Najważniejszego nie widać oczami.'],
      ['Studnia', 4, [], 'Pilot i Mały Książę szukają wody na pustyni. Znajdują studnię i razem piją.', 'Woda smakuje inaczej, gdy kosztowała wysiłek i gdy pije się ją z przyjacielem.'],
      ['Powrót', 5, [], 'Po roku na Ziemi prosi żmiję o pomoc i wraca do Róży. Pilot patrzy odtąd w gwiazdy i słyszy śmiech.', 'Miłość oznacza odpowiedzialność, a przyjaciel zostaje w pamięci mimo rozstania.']]},
    wigilia: {os: 'otwarte serce', pyt: 'Co go porusza?', kto: [], e: [
      ['Kantor', 0, [], 'Wigilia. Scrooge żałuje pracownikowi węgla, odprawia kwestujących i odrzuca zaproszenie Freda.', 'Nic. Święta uważa za stratę czasu i pieniędzy.'],
      ['Marley', 1, [], 'Duch zmarłego wspólnika dźwiga łańcuch z kasetek i kłódek. Zapowiada trzy duchy.', 'Strach. Widzi, że sam wykuwa taki łańcuch.'],
      ['Przeszłość', 2, [], 'Pierwszy duch pokazuje samotnego chłopca w szkole, dobrą siostrę, wesołego pana Fezziwiga i narzeczoną, która odeszła.', 'Żal. Kiedyś umiał kochać, a potem wybrał pieniądze.'],
      ['Dom Cratchitów', 3, [], 'Drugi duch prowadzi go do biednej, ale kochającej się rodziny pracownika. Mały Tim jest ciężko chory.', 'Litość. Pierwszy raz pyta, czy ktoś inny będzie żył.'],
      ['Przyjęcie u Freda', 3, [], 'Goście bawią się i żartują ze Scrooge\'a, ale Fred życzy mu dobrze.', 'Tęsknota. Ma ochotę zostać i bawić się z nimi.'],
      ['Przyszłość', 4, [], 'Trzeci duch milczy. Pokazuje śmierć człowieka, po którym nikt nie płacze, żałobę po Timie i zaniedbany grób z napisem: Ebenezer Scrooge.', 'Przerażenie i nadzieja. Pyta, czy można to jeszcze zmienić.'],
      ['Poranek', 5, [], 'Budzi się w Boże Narodzenie. Posyła Cratchitom indyka, idzie do Freda, podnosi Bobowi pensję i pomaga Timowi.', 'Radość. Zmiana widoczna jest w czynach, a nie w obietnicach.']]},
    soplica: {os: 'dobro', pyt: 'Dlaczego to ważne?', kto: [], e: [
      ['Młodość', 3, [], 'Jacek jest zuchwały, lubiany i bywa na zamku Stolnika Horeszki. Kocha jego córkę Ewę, a ona jego.', 'Stolnik traktuje go jak przyjaciela, dopóki potrzebuje jego głosów na sejmikach.'],
      ['Odmowa', 2, [], 'Stolnik udaje, że nie wie o miłości. Jacek dostaje znak odmowy, a Ewa musi wyjść za innego.', 'Urażona duma rośnie w nim latami. To ona, a nie nienawiść do ojczyzny, jest źródłem zła.'],
      ['Strzał', 0, [], 'Rosjanie atakują zamek. Jacek stoi z boku, a gdy widzi zwycięskiego Stolnika, strzela i zabija go.', 'Działa w gniewie. Wszyscy uznają go za zdrajcę, choć z Rosjanami się nie umawiał.'],
      ['Ucieczka', 1, [], 'Znienawidzony, zostawia małego Tadeusza bratu i wyjeżdża. Walczy w wojsku Napoleona.', 'Mógłby się usprawiedliwiać, a wybiera pokutę.'],
      ['Ksiądz Robak', 3, [], 'Wraca jako zakonnik i tajny wysłannik. Nikomu nie mówi, kim jest, nawet synowi.', 'Przybiera nazwisko Robak na znak pokory. Dawniej chciał być podziwiany.'],
      ['Ratunek', 4, [], 'Zabija niedźwiedzia, który zagraża Tadeuszowi i Hrabiemu. W bitwie osłania Hrabiego własnym ciałem.', 'Ratuje życie człowieka z rodu Horeszków, czyli rodu swojej ofiary.'],
      ['Spowiedź', 5, [], 'Umierając, wyznaje wszystko Gerwazemu. Klucznik mówi, że Stolnik przed śmiercią dał znak przebaczenia.', 'Prawda przynosi spokój obu stronom. Gerwazy rezygnuje z zemsty.'],
      ['Pamięć', 5, [], 'Wiosną 1812 roku ogłoszono, że Jacek odzyskał dobre imię. Tadeusz i Zosia zaręczają się.', 'Miłość dzieci kończy spór, który zaczął się od miłości rodziców.']]},
    latarnik: {os: 'spokój', pyt: 'Co czuje Skawiński?', kto: [], e: [
      ['Tułacz', 0, [], 'Ma około siedemdziesięciu lat. Walczył w wielu krajach, imał się różnych zajęć i wszędzie prześladował go pech.', 'Zmęczenie. Pragnie tylko jednego: odpocząć.'],
      ['Posada', 3, [], 'Konsul Falconbridge przyjmuje go na latarnika w Aspinwall. Warunek: ani jednego zaniedbania.', 'Ogromną radość. Wydaje mu się, że dopłynął do portu.'],
      ['Wieża', 4, [], 'Żyje sam między morzem i niebem. Karmi mewy i prawie nie schodzi na ląd.', 'Spokój, ale też obojętność. Powoli przestaje myśleć o świecie.'],
      ['Paczka', 3, [], 'Dostaje polskie książki w podziękowaniu za datek dla Towarzystwa Polskiego. Wśród nich jest „Pan Tadeusz”.', 'Zdziwienie i wzruszenie. Od lat nie słyszał polskiej mowy.'],
      ['Lektura', 5, [], 'Czyta inwokację na głos, płacze, a potem śni o rodzinnej wsi. Zapada noc.', 'Szczęście i tęsknotę naraz. Myślami jest w domu.'],
      ['Ranek', 0, [], 'Budzi go Johns. Latarnia nie świeciła, łódź osiadła na mieliźnie. Skawiński traci posadę.', 'Wstrząs. Przez jedną noc stracił to, o czym marzył.'],
      ['Nowa droga', 2, [], 'Znów rusza w świat, zgarbiony, ale z błyszczącymi oczami. Pod płaszczem ma książkę.', 'Smutek, a jednocześnie siłę. Odzyskał więź z ojczyzną.']]},
    quovadis: {os: 'zmiana Winicjusza', pyt: 'Kim jest teraz Winicjusz?', kto: [], e: [
      ['Zachwyt', 0, [], 'Winicjusz widzi Ligię w domu Aulusów. Chce ją mieć i prosi o pomoc wuja, Petroniusza.', 'Rozpieszczonym patrycjuszem. Myśli o Ligii jak o zdobyczy.'],
      ['Ucieczka Ligii', 0, [], 'Ligia ma trafić do jego domu, ale chrześcijanie ją odbijają. Wściekły Winicjusz karze niewolników.', 'Człowiekiem gwałtownym, który wyładowuje gniew na słabszych.'],
      ['Ranny', 2, [], 'Próbuje porwać Ligię z pomocą Chilona. Olbrzym Ursus łamie mu rękę, a chrześcijanie, zamiast się zemścić, opiekują się nim.', 'Kimś zdumionym. Pierwszy raz widzi, że można odpowiedzieć dobrem na zło.'],
      ['Chrzest', 4, [], 'Uczy się od Piotra i Pawła. Łagodnieje, uwalnia niewolników i przyjmuje chrzest.', 'Człowiekiem, który kocha i szanuje, zamiast posiadać.'],
      ['Pożar i więzienie', 4, [], 'Rzym płonie. Neron zrzuca winę na chrześcijan. Ligia trafia do więzienia, a Winicjusz próbuje ją ratować.', 'Człowiekiem wiernym, gotowym cierpieć razem z ukochaną.'],
      ['Arena', 5, [], 'Ursus zabija tura, do którego przywiązano Ligię. Winicjusz pokazuje ludowi swoje blizny i prosi o łaskę.', 'Człowiekiem, który dla miłości rezygnuje z dumy.']]},
    syzyfowe: {os: 'świadomość Marcina', pyt: 'Co się w nim dzieje?', kto: [], e: [
      ['Owczary', 1, [], 'Mały Marcin trafia do wiejskiej szkoły. Uczy się po rosyjsku na pamięć i niewiele rozumie. Tęskni za domem.', 'Boi się i tęskni. Nie wie jeszcze, że szkoła ma zrobić z niego Rosjanina.'],
      ['Gimnazjum', 1, [], 'Zdaje do gimnazjum w Klerykowie. Wszystkie lekcje są po rosyjsku, a za polską mowę grożą kary.', 'Przyzwyczaja się. Uczniowie traktują rosyjski jak zwykły szkolny obowiązek.'],
      ['Rosyjski teatr', 0, [], 'Inspektor chwali Marcina i podsuwa mu rosyjskie książki. Marcin zachwyca się tamtą kulturą i namawia kolegów do teatru.', 'Ulega. Podstęp działa lepiej niż kara, bo schlebia jego ambicji.'],
      ['Zygier', 4, [], 'Na lekcji polskiego nowy uczeń, Bernard Zygier, recytuje „Redutę Ordona”. Klasa zamiera.', 'Wstrząs. Marcin nagle rozumie, kim jest i co mu odbierano.'],
      ['Górka', 5, [], 'Chłopcy zbierają się w tajemnicy. Czytają Mickiewicza i Słowackiego, dyskutują i uczą się sami.', 'Wybiera świadomie. Pracuje nad sobą i pomaga innym.'],
      ['Po maturze', 5, [], 'Ukochana Biruta wyjeżdża w głąb Rosji. Marcina, zrozpaczonego, bez słowa pociesza Andrzej Radek.', 'Cierpi, ale nie jest sam. Przyjaźń syna chłopa i szlachcica daje nadzieję.']]},
    switezianka: {os: 'zagrożenie', pyt: 'Po czym to poznać?', kto: [], e: [
      ['Spacer', 1, [], 'Nocą, brzegiem jeziora Świteź, idzie strzelec z tajemniczą dziewczyną. Nikt nie wie, skąd przyszła.', 'Narrator sam przyznaje, że nie wie, kim ona jest. Księżyc i jezioro zapowiadają coś niezwykłego.'],
      ['Prośba', 2, [], 'Strzelec chce, żeby zamieszkała w jego chatce. Dziewczyna boi się, że mężczyźni szybko się zmieniają.', 'Mówi o pięknym głosie i lisich zamiarach. To pierwsze ostrzeżenie.'],
      ['Przysięga', 3, [], 'Chłopak przysięga wierność przy blasku księżyca i wzywa siły piekielne. Ona radzi, by dotrzymał słowa.', 'Dziewczyna wprost zapowiada karę: biada temu, kto złamie przysięgę.'],
      ['Pokusa', 4, [], 'Z wody wynurza się przepiękna nimfa. Kusi go, zaprasza w fale i szydzi z tamtej dziewczyny.', 'Woda ożywa, burzy się i wciąga. Chłopak waha się, a potem biegnie w głębinę.'],
      ['Rozpoznanie', 5, [], 'Obłok znika. Nimfa i dziewczyna spod lasu to ta sama osoba. Strzelec złamał słowo po kilku chwilach.', 'Pytanie o przysięgę brzmi jak wyrok.'],
      ['Kara', 5, [], 'Jezioro pochłania ciało strzelca, a jego dusza ma tysiąc lat jęczeć pod modrzewiem.', 'Karze sama natura. Tak dzieje się w balladach: nie ma winy bez kary.']]},
    reduta: {os: 'napięcie', pyt: 'Jak to pokazano?', kto: [], e: [
      ['Na dziale', 1, [], 'Adiutant wchodzi na działo i patrzy na pole bitwy. Własne oddziały nie dostały rozkazu, by strzelać.', 'Narrator to naoczny świadek. Dzięki temu opis wydaje się prawdziwy.'],
      ['Atak', 3, [], 'Rosyjskie kolumny ciągną jak lawa błota. Reduta ma tylko sześć dział.', 'Porównania: wojska jak lawa i sępy, reduta jak głaz w morzu. Kontrast ogromu i małości.'],
      ['Car', 2, [], 'Narrator przerywa opis i pyta, gdzie jest król, który wysyła tych ludzi na śmierć.', 'Pytania retoryczne i ironia: car jest daleko i nie ryzykuje życia.'],
      ['Ostatnie naboje', 4, [], 'Żołnierz sięga do ładownicy i nic nie znajduje. Kończy się amunicja, wróg wdziera się na wały.', 'Krótkie zdania, urwane czynności. Zbliżenie na jednego człowieka.'],
      ['Wybuch', 5, [], 'Ordon biegnie z zapaloną świecą do lochu z prochem. Błysk, huk, ziemia i ludzie lecą w górę.', 'Wyrazy dźwiękonaśladowcze i nagła cisza po nich.'],
      ['Mogiła', 3, [], 'Zostaje kopiec ziemi. Obrońcy i napastnicy leżą w nim razem i dopiero teraz mają pokój.', 'Metafora: mogiła jest rozjemcą. Na końcu generał nazywa Ordona patronem szańców.']]}
  };
  KLOCKI.def('lek-os', {
    opis: 'Przebieg lektury krok po kroku: linia władzy albo ryzyka, znikające osoby i pytanie z odsłanianym komentarzem.',
    domyslne: {l: 'balladyna'},
    html: function (host, opc) {
      var D = OS[opc.l] || OS.balladyna, n = D.e.length, i = 0, KZ = 'var(--c-error,#b91c1c)';
      host.innerHTML = '<svg class="lo-svg" viewBox="0 0 400 138" role="img" aria-label="Linia: ' + D.os + ' w kolejnych wydarzeniach" style="width:100%;height:auto;display:block"></svg><div class="lo-k" style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px"></div><div class="lo-w"></div><div class="lo-b" style="margin-top:8px"></div>';
      var q = function (z) { return host.querySelector('.lo-' + z); }, X = function (k) { return 24 + k * 352 / (n - 1); }, Y = function (k) { return 112 - D.e[k][1] * 17; }, odkr = false;
      var bp = KLOCKI.ui.btn(D.pyt, function () { odkr = true; rys(); }), bw = KLOCKI.ui.btn('Wstecz', function () { if (i) { i--; odkr = false; rys(); } }), bd = KLOCKI.ui.btn('Dalej', function () { i = (i + 1) % n; odkr = false; rys(); });
      [bw, bd, bp].forEach(function (b) { q('b').appendChild(b); });
      q('svg').addEventListener('click', function (e) { var k = e.target.getAttribute('data-k'); if (k !== null) { i = +k; odkr = false; rys(); } });
      function rys() {
        var o = '<text x="14" y="14" style="fill:' + KB + ';font-size:14px;font-weight:700">↑ ' + D.os + '</text><path d="M14 122H388" style="stroke:var(--text-muted,#64748b)" stroke-width="1.2"/>', d = '', k;
        for (k = 0; k < n; k++) d += (k ? 'L' : 'M') + X(k) + ' ' + Y(k);
        o += '<path d="' + d + '" fill="none" style="stroke:var(--text-muted,#64748b)" stroke-width="1.6" stroke-dasharray="4 4" opacity=".6"/>'; d = '';
        for (k = 0; k <= i; k++) d += (k ? 'L' : 'M') + X(k) + ' ' + Y(k);
        o += '<path d="' + d + '" fill="none" style="stroke:' + KB + '" stroke-width="3.4" stroke-linejoin="round"/>';
        for (k = 0; k < n; k++) o += '<circle cx="' + X(k) + '" cy="' + Y(k) + '" r="' + (k === i ? 9 : 6) + '" style="fill:' + (k <= i ? KB : 'var(--surface,#fff)') + ';stroke:' + KB + '" stroke-width="2"/>' + (D.e[k][2].length ? '<text x="' + X(k) + '" y="136" text-anchor="middle" style="fill:' + KZ + ';font-size:13px;font-weight:700">✕</text>' : '') + '<rect data-k="' + k + '" x="' + (X(k) - 18) + '" y="16" width="36" height="122" fill="transparent" style="cursor:pointer"/>';
        q('svg').innerHTML = o;
        var brak = []; for (k = 0; k <= i; k++) brak = brak.concat(D.e[k][2]);
        q('k').innerHTML = D.kto.map(function (z) { var t = brak.indexOf(z) >= 0, now = D.e[i][2].indexOf(z) >= 0; return '<span style="padding:3px 9px;border-radius:999px;font-size:13px;font-weight:600;border:1.5px ' + (t ? 'dashed ' + (now ? KZ : 'var(--border-strong,#94a3b8)') : 'solid ' + KA) + ';color:' + (now ? KZ : t ? 'var(--text-muted,#64748b)' : KA) + ';' + (t ? 'text-decoration:line-through' : '') + '">' + z + '</span>'; }).join('');
        q('w').innerHTML = '<div style="' + RAMKA + '"><b>' + (i + 1) + ' z ' + n + ' · ' + D.e[i][0] + '.</b> ' + D.e[i][3] + (odkr ? '<div style="margin-top:6px;color:' + KD + '"><b>' + D.pyt + '</b> ' + D.e[i][4] + '</div>' : '') + '</div>';
        bw.style.display = i ? '' : 'none'; bd.innerHTML = i === n - 1 ? 'Od początku' : 'Dalej'; bp.style.display = odkr ? 'none' : '';
      }
      rys();
    }
  });
  KLOCKI.lekMotyw = M;   // do testów
})();
