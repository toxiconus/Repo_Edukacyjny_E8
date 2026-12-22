/* KLOCEK pol-budowa {t="argument"} — wypowiedź z części: włączasz i wyłączasz elementy, widzisz tekst i to, czego brakuje.
   Zestawy: argument (rozprawka), ogloszenie, uzasadnienie (odpowiedź „tak/nie, bo”), opowiadanie (plan). */
(function () {
  var KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', KD = 'var(--c-basic,#2e7d4f)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var Z = {
    argument: {n: 'Argument', q: 'Temat: czy wszystko, co otrzymujemy od innych, jest cennym darem? Złóż jeden akapit rozprawki.', c: [
      ['Racja', KA, 'Dar jest cenny, gdy przypomina człowiekowi, kim jest i co kocha.', 'Bez racji czytelnik nie wie, co chcesz udowodnić.'],
      ['Przykład', KB, 'W „Latarniku” Henryka Sienkiewicza Skawiński, stary emigrant, dostaje paczkę z polskimi książkami, a w niej „Pana Tadeusza”.', 'Bez konkretnej sytuacji z lektury to tylko opinia.'],
      ['Wyjaśnienie', KC, 'Podczas lektury wzrusza się tak bardzo, że wraca myślami do ojczyzny, której nie widział od czterdziestu lat.', 'Bez wyjaśnienia przykład jest streszczeniem. Napisz, co ta sytuacja zmieniła w bohaterze.'],
      ['Wniosek', KD, 'Ta książka nie miała dużej ceny, a okazała się dla niego najcenniejszym darem.', 'Bez wniosku akapit nie wraca do tematu.']]},
    uzasadnienie: {n: 'Odpowiedź z uzasadnieniem', q: 'Polecenie: czy oba teksty tak samo przedstawiają czytanie książek? Uzasadnij, odwołując się do obu tekstów.', c: [
      ['Stanowisko', KA, 'Nie, teksty przedstawiają czytanie inaczej.', 'Zacznij od jasnego „tak” lub „nie”.'],
      ['Tekst 1', KB, 'Autor artykułu pisze, że czytanie to przede wszystkim odpoczynek,', 'Polecenie wymaga obu tekstów. Brak jednego oznacza utratę punktu.'],
      ['Tekst 2', KC, 'a bohaterka wywiadu traktuje je jako sposób zdobywania wiedzy do pracy.', 'Polecenie wymaga obu tekstów. Brak jednego oznacza utratę punktu.']]},
    ogloszenie: {n: 'Ogłoszenie', q: 'Polecenie: zachęć uczniów do udziału w turnieju gier planszowych. Podaj dwa argumenty.', c: [
      ['Nagłówek i zaproszenie', KA, 'Ogłoszenie. Samorząd Uczniowski zaprasza na Turniej Gier Planszowych!', 'Trzeba napisać, co się odbędzie i kto zaprasza.'],
      ['Kiedy i gdzie', KB, 'Spotykamy się w piątek 15 stycznia o godzinie 14:00 w bibliotece szkolnej.', 'Bez daty, godziny i miejsca nikt nie trafi na wydarzenie.'],
      ['Argument 1', KC, 'Poznasz gry, które uczą planowania i logicznego myślenia,', 'Polecenie wymaga dwóch argumentów.'],
      ['Argument 2', KC, 'a przy wspólnym stole łatwo zaprzyjaźnić się z kimś z innej klasy.', 'Polecenie wymaga dwóch argumentów.'],
      ['Podpis', KD, 'Zapisy u przewodniczącej samorządu. Samorząd Uczniowski', 'Ogłoszenie kończy podpis autora lub organizatora.']]},
    opowiadanie: {n: 'Plan opowiadania', q: 'Temat: spotkanie z bohaterem lektury, którego słowa skłoniły Cię do zmiany postępowania. Sprawdź, czy plan spełnia cały temat.', c: [
      ['Spotkanie', KA, 'W zimowy wieczór wracam sam do domu i wpadam na starszego pana w cylindrze. To Ebenezer Scrooge.', 'Temat wymaga spotkania z bohaterem lektury obowiązkowej.'],
      ['Wspólna przygoda', KB, 'Pomagam mu zanieść wielkiego indyka do domu Boba Cratchita. Po drodze gubimy się we mgle.', 'W temacie jest „wspólna przygoda”, a nie sama rozmowa.'],
      ['Znajomość lektury', KC, 'Scrooge opowiada, że kiedyś liczyły się dla niego tylko pieniądze, dopóki nie odwiedziły go duchy.', 'Trzeba pokazać, że znasz bohatera: jego przeszłość, cechy, przemianę.'],
      ['Ważne słowa', KA, '„Nie odkładaj przeprosin na jutro, chłopcze” – mówi przy pożegnaniu.', 'Bohater musi wypowiedzieć słowa, które coś zmienią.'],
      ['Zmiana', KD, 'Myślę o bracie, z którym nie rozmawiam od tygodnia. Pukam do jego pokoju.', 'Bez zmiany postępowania opowiadanie nie realizuje tematu.']]}
  };
  KLOCKI.def('pol-budowa', {
    opis: 'Akapit, ogłoszenie, odpowiedź lub plan opowiadania z części: wyłączasz element i widzisz, czego zabrakło.',
    domyslne: {t: 'argument'},
    html: function (host, opc) {
      host.innerHTML = '<div class="pb-t" style="margin-bottom:6px"></div><p class="pb-q" style="margin:6px 0;font-weight:600"></p><div class="pb-c"></div><div class="pb-m" style="' + RAMKA + ';font-size:16px"></div><div class="pb-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var q = function (z) { return host.querySelector('.pb-' + z); }, k = Z[opc.t] ? opc.t : 'argument', on = [], cs = Object.keys(Z).map(function (z) { var c = KLOCKI.ui.chip(Z[z].n, z === k, function () { k = z; cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === k); }); start(); }); q('t').appendChild(c); return [c, z]; });
      function start() { on = Z[k].c.map(function (_, i) { return i === 0; }); q('q').textContent = Z[k].q; q('c').innerHTML = ''; Z[k].c.forEach(function (e, i) { var b = KLOCKI.ui.chip('', on[i], function () { on[i] = !on[i]; KLOCKI.ui.zaznacz(b, on[i]); b.textContent = (on[i] ? '✓ ' : '+ ') + e[0]; b.setAttribute('aria-pressed', on[i]); rys(); }); b.textContent = (on[i] ? '✓ ' : '+ ') + e[0]; b.setAttribute('aria-pressed', on[i]); q('c').appendChild(b); }); rys(); }
      function rys() {
        var C = Z[k].c, br = C.filter(function (_, i) { return !on[i]; });
        q('m').innerHTML = C.map(function (e, i) { return on[i] ? '<div style="margin:5px 0;padding-left:9px;border-left:4px solid ' + e[1] + '"><span style="display:block;font-size:13px;font-weight:700;color:' + e[1] + '">' + e[0] + '</span>' + e[2] + '</div>' : ''; }).join('') || 'Włącz pierwszą część.';
        q('w').innerHTML = br.length ? '<b style="color:var(--c-error,#b83a45)">Czego brakuje:</b>' + br.map(function (e) { return '<div>• <b>' + e[0] + '.</b> ' + e[3] + '</div>'; }).join('') : '<b style="color:var(--c-basic,#2e7d4f)">Komplet ✓</b> Teraz napisz własną wersję z innym przykładem. Gotowego tekstu nie warto uczyć się na pamięć.';
      }
      start();
    }
  });
})();
