/* Angielski, rzeczownik i przysłówek:
   ang-mnoga     jak zmienia się słowo w liczbie mnogiej
   ang-apostrof  jeden albo kilku właścicieli, jedna albo kilka rzeczy: brother’s, brothers’, children’s
   ang-czestosc  suwak częstości: never … always i miejsce słowa w zdaniu */
(function () {
  var OK = '#15803d', ZL = '#b3261e', NIEB = '#1d4ed8', POM = '#b45309', FIO = '#6d28d9', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.7';
  function b(t, k) { return '<b style="color:' + k + '">' + t + '</b>'; }
  function rzad(w, O, v, f) { var ch = O.map(function (o) { var c = KLOCKI.ui.chip(o[1], o[0] === v, function () { ch.forEach(function (d, j) { KLOCKI.ui.zaznacz(d, O[j][0] === o[0]); }); f(o[0]); }); w.appendChild(c); return c; }); }

  /* słowo, [bez zmian, zmienione, końcówka], przykład, reguła */
  var M = [
    ['book', ['book', '', 's'], 'two books', 'Zwykle dodajesz samo -s.'], ['bus', ['bus', '', 'es'], 'two buses', 'Po -s, -x, -ch, -sh dodajesz -es. Bez e nie dałoby się tego wymówić. Tak samo boxes, watches, brushes.'],
    ['city', ['cit', 'i', 'es'], 'two cities', 'Spółgłoska + y: y zmienia się w i, potem -es. Tak samo babies, countries.'], ['boy', ['boy', '', 's'], 'two boys', 'Samogłoska + y: nic się nie zmienia. Tak samo days, toys, keys.'],
    ['leaf', ['lea', 'v', 'es'], 'two leaves', 'Często f lub fe zmienia się w -ves. Tak samo knives, wolves, shelves. Ale: roofs.'], ['potato', ['potato', '', 'es'], 'two potatoes', 'Kilka słów na -o bierze -es: potatoes, tomatoes, heroes. Skróty i słowa obce samo -s: photos, pianos.'],
    ['child', ['', 'children', ''], 'two children', 'Nieregularne: do zapamiętania. Tak samo person, people.'], ['foot', ['f', 'ee', 't'], 'two feet', 'Zmienia się środek. Tak samo tooth, teeth i goose, geese, a także man, men.'], ['sheep', ['sheep', '', ''], 'two sheep', 'Bez zmian. Tak samo fish i deer. Liczbę poznasz po is, are albo po liczebniku.']];
  KLOCKI.def('ang-mnoga', {
    opis: 'Tworzenie liczby mnogiej rzeczownika.', domyslne: {},
    html: function (host) {
      host.innerHTML = '<div class="a"></div><div class="z" lang="en" style="' + RAMKA + ';margin:8px 0;font-size:19px"></div><div class="w" aria-live="polite" style="line-height:1.6"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function rys(i) { var m = M[i], f = m[1]; q('z').innerHTML = 'one ' + m[0] + ' → two ' + f[0] + b(f[1], ZL) + (m[0] === 'foot' ? f[2] : b(f[2], OK)); q('w').textContent = m[3]; }
      rzad(q('a'), M.map(function (m, i) { return [i, m[0]]; }), 0, rys); rys(0);
    }
  });

  KLOCKI.def('ang-apostrof', {
    opis: 'Apostrof po jednym albo po kilku właścicielach.', domyslne: {},
    html: function (host) {
      var o = 'b1', n = 1; host.innerHTML = '<div class="a"></div><div class="i"></div><div class="r"></div><div class="z" aria-live="polite" style="' + RAMKA + '"></div>';
      function q(x) { return host.querySelector('.' + x); }
      var W = {b1: ['my brother', '’s', 1, 'mojego brata', 'Jeden właściciel: słowo + ’s.'], b2: ['my brothers', '’', 2, 'moich braci', 'Kilku właścicieli i s już stoi na końcu: dokładasz sam apostrof.'], ch: ['the children', '’s', 3, 'dzieci', 'Liczba mnoga bez s na końcu: zachowuje się jak jedna osoba, ’s.']};
      function rys() {
        var w = W[o], s = '<svg viewBox="0 0 320 120" role="img" aria-label="Właściciele i piłki" style="width:100%;max-width:360px;display:block;margin:6px auto">', i, x, k = o === 'ch' ? .75 : 1;
        for (i = 0; i < w[2]; i++) { x = 75 + (i - (w[2] - 1) / 2) * 42; s += '<g transform="translate(' + x + ' ' + (k < 1 ? 26 : 0) + ') scale(' + k + ')"><circle cx="0" cy="38" r="15" fill="' + NIEB + '"/><path d="M-20 100Q0 38 20 100Z" fill="' + NIEB + '" opacity=".75"/></g>'; }
        s += '<path d="M146 70H180" stroke="currentColor" stroke-width="3"/><path d="M178 63l11 7-11 7z" fill="currentColor"/>';
        for (i = 0; i < n; i++) { x = 264 + (i - (n - 1) / 2) * 36; s += '<circle cx="' + x + '" cy="84" r="16" fill="' + POM + '"/><path d="M' + (x - 16) + ' 84Q' + x + ' 72 ' + (x + 16) + ' 84M' + x + ' 68V100" stroke="#fff" stroke-width="2" fill="none"/>'; }
        q('r').innerHTML = s + '</svg>';
        q('z').innerHTML = '<div lang="en" style="font-size:19px">' + w[0] + b(w[1], ZL) + ' ' + b(n > 1 ? 'balls' : 'ball', POM) + '</div><div>' + (n > 1 ? 'piłki ' : 'piłka ') + w[3] + '</div><div style="font-size:14.5px;color:var(--text-soft,#51606e)">' + w[4] + ' Liczba piłek nie ma wpływu na apostrof.</div>';
      }
      rzad(q('a'), [['b1', 'jeden brat'], ['b2', 'dwóch braci'], ['ch', 'dzieci']], o, function (v) { o = v; rys(); }); rzad(q('i'), [[1, 'jedna piłka'], [3, 'trzy piłki']], n, function (v) { n = v; rys(); }); rys();
    }
  });

  var C = [['never', 'nigdy'], ['hardly ever', 'prawie nigdy'], ['sometimes', 'czasami'], ['often', 'często'], ['usually', 'zwykle'], ['always', 'zawsze']];
  KLOCKI.def('ang-czestosc', {
    opis: 'Jak często i w którym miejscu zdania.', domyslne: {},
    html: function (host) {
      var i = 2; host.innerHTML = '<div class="a"></div><div class="r"></div><div class="z" lang="en" aria-live="polite" style="' + RAMKA + ';font-size:17px"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function rys() {
        var c = C[i], s = '<svg viewBox="0 0 320 62" role="img" aria-label="Siedem dni tygodnia, zaznaczone dni pokazują częstość" style="width:100%;max-width:360px;display:block;margin:6px auto">', ile = [0, 0, 2, 4, 6, 7][i], d = [2, 5, 0, 3, 6, 1, 4].slice(0, ile);
        ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].forEach(function (t, j) { var on = d.indexOf(j) >= 0; s += '<rect x="' + (8 + j * 44) + '" y="6" width="38" height="50" rx="8" fill="' + (on ? OK : 'none') + '" stroke="' + (on ? OK : '#8896a3') + '" stroke-width="2"/><text x="' + (27 + j * 44) + '" y="37" text-anchor="middle" font-size="15" font-weight="700" fill="' + (on ? '#fff' : 'currentColor') + '">' + t + '</text>'; });
        q('r').innerHTML = s + '</svg>';
        var A = b(c[0], FIO), m = '<small lang="pl" style="color:var(--text-soft,#51606e)">';
        q('z').innerHTML = '<div>She ' + A + ' ' + b('walks', OK) + ' to school.<br>' + m + 'przed zwykłym czasownikiem</small></div><div>She ' + b('is', POM) + ' ' + A + ' late.<br>' + m + 'po be</small></div><div>She ' + b('can', POM) + ' ' + A + ' help me.<br>' + m + 'po can, will, have, czyli przed głównym czasownikiem</small></div>' + '<div lang="pl"><b>' + c[0] + '</b>: ' + c[1] + (i < 2 ? '. To słowo już przeczy, więc bez don’t i doesn’t.' : '.') + '</div>';
      }
      rzad(q('a'), C.map(function (c, j) { return [j, c[0]]; }), i, function (v) { i = v; rys(); }); rys();
    }
  });
})();
