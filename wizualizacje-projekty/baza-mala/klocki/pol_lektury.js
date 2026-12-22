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
  KLOCKI.lekMotyw = M;   // do testów
})();
