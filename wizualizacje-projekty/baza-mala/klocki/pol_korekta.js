/* lek-scena — jedna scena z lektury, kilka tematów: fakt zostaje, zmienia się wyjaśnienie.
   pis-korekta {t="rozprawka"|"opowiadanie"|"jezyk"} — dotknij błędu w tekście, zobacz poprawkę, rodzaj błędu i regułę. */
(function () {
  var OK = '#15803d', ZL = '#b3261e', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.55';
  var S = [
    ['Scrooge ogląda swój grób', 'Duch Przyszłości pokazuje Scrooge’owi zaniedbany grób, na którym jest jego nazwisko. Nikt go nie opłakuje.', [
      ['Czy człowiek może się zmienić?', 'Ta scena pokazuje, że do zmiany potrzebny jest wstrząs: dopiero widok skutków własnego życia skłania Scrooge’a do działania.'],
      ['Czy samotność jest wyborem?', 'Scena pokazuje, że samotność Scrooge’a nie spadła na niego z zewnątrz. Sam przez lata odpychał ludzi, więc nikt nie przyszedł.'],
      ['Co jest w życiu najważniejsze?', 'Majątek Scrooge’a nie ma przy grobie żadnego znaczenia. Liczy się to, czy ktoś będzie za nim tęsknił.']]],
    ['Akcja pod Arsenałem', 'Zośka i jego koledzy atakują niemiecką więźniarkę i odbijają Rudego. Alek zostaje śmiertelnie ranny.', [
      ['Czym jest prawdziwa przyjaźń?', 'Koledzy ryzykują życie dla jednego człowieka. Przyjaźń sprawdza się tu w czynie, a nie w słowach.'],
      ['Czy odwaga ma swoją cenę?', 'Akcja się udaje, ale Alek umiera od ran. Odwaga nie chroni przed stratą, a mimo to bohaterowie uznają, że było warto.'],
      ['Czy warto działać razem?', 'Rudego ratuje cały zespół, w którym każdy ma swoje zadanie. W pojedynkę nikt nie miałby szans.']]],
    ['Balladyna wypiera się matki', 'Balladyna, już jako pani zamku, wstydzi się ubogiej matki i nie chce się do niej przyznać. Stara wdowa zostaje wygnana.', [
      ['Do czego prowadzi ambicja?', 'Dla pozycji Balladyna odrzuca osobę, która ją kochała. Ambicja bez granic niszczy najbliższe więzi.'],
      ['Czy warto pamiętać, skąd pochodzimy?', 'Bohaterka próbuje wymazać swoją przeszłość, ale żyje przez to w ciągłym kłamstwie i strachu.'],
      ['Czy zło można ukryć?', 'Jedno kłamstwo wymaga następnych. Wyparcie się matki jest kolejnym krokiem po zabójstwie siostry, a nie jego końcem.']]],
    ['Lis prosi: oswój mnie', 'Lis tłumaczy Małemu Księciu, że musi przychodzić codziennie i siadać coraz bliżej, żeby stali się dla siebie potrzebni.', [
      ['Czym jest prawdziwa przyjaźń?', 'Przyjaźń nie powstaje od razu. Wymaga czasu, cierpliwości i powtarzanych drobnych gestów.'],
      ['Czy jesteśmy odpowiedzialni za innych?', 'Kto kogoś oswoił, nie może po prostu odejść i zapomnieć. Dzięki Lisowi Mały Książę rozumie, że ma obowiązek wobec Róży.'],
      ['Czego możemy nauczyć się od innych?', 'Mały Książę sam nie rozumiał swojej tęsknoty za Różą. Dopiero rozmowa z Lisem pomogła mu ją nazwać.']]]];
  KLOCKI.def('lek-scena', {
    opis: 'Jedna scena z lektury i trzy tematy: ten sam fakt, inne wyjaśnienie.', domyslne: {},
    html: function (host) {
      var i = 0, t = -1; host.innerHTML = '<div class="a"></div><div class="f" style="' + RAMKA + ';margin:10px 0"></div><b>Wybierz temat i najpierw sam powiedz, co ta scena pokazuje:</b><div class="b" style="margin:8px 0"></div><div class="w" aria-live="polite"></div>';
      function q(x) { return host.querySelector('.' + x); }
      var ch = S.map(function (s, j) { var c = KLOCKI.ui.chip(s[0], !j, function () { i = j; ch.forEach(function (d, k) { KLOCKI.ui.zaznacz(d, k === i); }); rys(); }); q('a').appendChild(c); return c; });
      function rys() {
        q('f').innerHTML = '<span style="display:block;font-size:13px;font-weight:700;color:var(--text-soft,#51606e)">Fakt z lektury</span>'; q('f').appendChild(document.createTextNode(S[i][1])); q('b').textContent = ''; q('w').textContent = ''; q('w').removeAttribute('style');
        var cc = S[i][2].map(function (x) { var c = KLOCKI.ui.chip(x[0], false, function () { cc.forEach(function (d) { KLOCKI.ui.zaznacz(d, d === c); }); q('w').style.cssText = RAMKA + ';border-left:4px solid ' + OK; q('w').innerHTML = '<span style="display:block;font-size:13px;font-weight:700;color:' + OK + '">Wyjaśnienie do tego tematu</span>'; q('w').appendChild(document.createTextNode(x[1])); }); q('b').appendChild(c); return c; });
      }
      rys();
    }
  });

  /* {błąd|poprawka|j,o,i|reguła} */
  var T = {
    rozprawka: 'Uważam, {rze|że|o|„Że” ma ż. „Rze” to nie jest spójnik.} warto pomagać innym. Pokazuje to historia Ebenezera {Scrooge’a|Scrooge’a,|i|Przed „który” zaczyna się zdanie podrzędne.} który przez lata {lubiał|lubił|j|Poprawna forma to „lubił”.} tylko pieniądze. Duchy pokazały mu {tą|tę|j|W bierniku: tę zmianę, tę scenę, tę książkę.} przyszłość, której się bał. {Napewno|Na pewno|o|Zawsze osobno.} był to dla niego {wstrząs|wstrząs,|i|Przed „ponieważ” stawiamy przecinek.} ponieważ zobaczył własny grób. Od tej pory {nieodmawiał|nie odmawiał|o|„Nie” z czasownikiem osobno.} pomocy Bobowi Cratchitowi.',
    opowiadanie: 'Kiedy zgasło {światło|światło,|i|Koniec zdania z „kiedy”, dalej jest drugie orzeczenie.} usłyszałem szept. {Poszłem|Poszedłem|j|Rodzaj męski: poszedłem, wszedłem, wyszedłem.} w stronę okna i {widzę|zobaczyłem|j|Cała historia jest w czasie przeszłym. Nie zmieniaj czasu w środku.} chłopca w długim szaliku. — Nie bój {się.|się|i|Przed „powiedział” nie ma kropki.} — powiedział {cicho|cicho,|i|Imiesłów „patrząc” razem z określeniami oddzielamy przecinkiem.} patrząc mi w oczy. {Wziąść|Wziąć|j|Jedyna poprawna forma to „wziąć”.} go za rękę czy uciekać? {Wkońcu|W końcu|o|Osobno: w końcu, na razie, od razu.} usiadłem obok niego.',
    jezyk: 'Bohater jest {przekonywujący|przekonujący|j|Przekonujący albo przekonywający. Forma mieszana jest błędna.}, bo działa. W {każdym bądź razie|każdym razie|j|To skrzyżowanie dwóch zwrotów: „w każdym razie” i „bądź co bądź”.} nie poddaje się. Na tablicy {pisze|jest napisane|j|Napis sam nie pisze. W tekście starannym: jest napisane.}, że spektakl trwa {półtorej|półtora|j|Półtora roku, półtora dnia, ale półtorej godziny.} dnia. Aktor {ubrał|włożył|j|Buty i kurtkę wkładamy. Ubieramy kogoś albo siebie.} stare buty. Widzowie {rozumią|rozumieją|j|Rozumieją, umieją.} jego smutek i nie chcą cofać się {do tyłu|(zbędne)|j|Cofać można się tylko do tyłu. To pleonazm, czyli masło maślane.}.'
  };
  var R = {j: ['językowy', '#6d28d9'], o: ['ortograficzny', '#b45309'], i: ['interpunkcyjny', '#1d4ed8']};
  KLOCKI.def('pis-korekta', {
    opis: 'Szukanie błędów w tekście ucznia: poprawka, rodzaj błędu i reguła.', domyslne: {t: 'rozprawka'},
    html: function (host, opc) {
      var src = T[String(opc.t)] || T.rozprawka;
      function start() {
        var zn = 0, pud = 0, pop = null, ile = (src.match(/\{/g) || []).length, bl = [];
        host.innerHTML = '<div class="n" style="font-weight:700"></div><div class="z" style="' + RAMKA + ';margin:8px 0;font-family:Georgia,serif;font-size:18px;line-height:2"></div><div class="b" style="margin:10px 0"></div><div class="w" aria-live="polite"></div>';
        function q(x) { return host.querySelector('.' + x); }
        function licz() { q('n').textContent = 'Znalezione błędy: ' + zn + ' z ' + ile + (pud ? ', chybione: ' + pud : ''); }
        function guz(t, f) { q('b').textContent = ''; var b = KLOCKI.ui.btn(t, f); b.style.minHeight = '44px'; b.style.fontSize = '15px'; q('b').appendChild(b); }
        function popraw(b, d, sam) { if (b.dataset.g) return; b.dataset.g = '1'; b.innerHTML = '<s style="color:' + ZL + '"></s> <b style="color:' + (sam ? OK : ZL) + '"></b>'; b.firstChild.textContent = d[0]; b.lastChild.textContent = d[1]; if (sam) zn++; if (zn === ile) { q('b').textContent = ''; guz('Jeszcze raz', start); } licz(); }
        function wiersz(d) { return '<div style="margin:4px 0"><b style="color:' + R[d[2]][1] + '">' + R[d[2]][0] + ':</b> <b>' + d[1] + '</b> – ' + d[3] + '</div>'; }
        src.split(/(\{[^}]*\})/).forEach(function (cz) {
          if (!cz) return; var d = cz.charAt(0) === '{' ? cz.slice(1, -1).split('|') : null;
          (d ? [d[0]] : cz.split(/(\s+)/)).forEach(function (sl) {
            if (!sl) return; if (/^\s+$/.test(sl) || /^[—.,?!]+$/.test(sl)) { q('z').appendChild(document.createTextNode(sl)); return; }
            var b = document.createElement('span'); b.setAttribute('role', 'button'); b.tabIndex = 0; b.style.cssText = 'cursor:pointer;border-radius:5px;padding:3px 1px'; b.textContent = sl; q('z').appendChild(b); if (d) bl.push([b, d]); var pp = pop; pop = d && d[2] === 'i' ? [b, d] : null;
            function f() { if (b.dataset.g) return; if (!d && pp && !pp[0].dataset.g) { pp[0].click(); return; } if (d) { popraw(b, d, true); q('w').style.cssText = RAMKA + ';border-left:4px solid ' + OK; q('w').innerHTML = wiersz(d); } else { b.dataset.g = '1'; b.style.background = 'var(--border,#e2e7ec)'; pud++; licz(); q('w').style.cssText = RAMKA; q('w').textContent = 'Tu nie ma błędu. Szukaj dalej.'; } }
            b.addEventListener('click', f); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } });
          });
        });
        guz('Pokaż pozostałe', function () { var r = bl.filter(function (x) { return !x[0].dataset.g; }); r.forEach(function (x) { popraw(x[0], x[1], false); }); q('w').style.cssText = RAMKA; q('w').innerHTML = r.map(function (x) { return wiersz(x[1]); }).join(''); guz('Jeszcze raz', start); });
        licz();
      }
      start();
    }
  });
})();
