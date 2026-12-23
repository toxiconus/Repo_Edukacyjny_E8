/* Angielski, budowa zdań:
   ang-lodowka    zmień ilość jedzenia w lodówce: there is / there are, some, any, no, a few, a little, much, many
   ang-sklejanie  dwa zdania w jedno: znajdź powtórzenie, skreśl je, wstaw who / which / where / whose */
(function () {
  var OK = '#15803d', ZL = '#b3261e', NIEB = '#1d4ed8', POM = '#b45309', FIO = '#6d28d9', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.7';
  function b(t, k) { return '<b style="color:' + k + '">' + t + '</b>'; }
  function rzad(w, O, v, f) { w.textContent = ''; var ch = O.map(function (o) { var c = KLOCKI.ui.chip(o[1], o[0] === v, function () { ch.forEach(function (d, j) { KLOCKI.ui.zaznacz(d, O[j][0] === o[0]); }); f(o[0]); }); w.appendChild(c); return c; }); }

  /* policzalne: liczba sztuk 0,1,3,9 · niepoliczalne: poziom 0,1,3 */
  var J = {
    eggs: {n: 'eggs', p: 1, je: 'an egg', kol: '#d9a066'}, tomatoes: {n: 'tomatoes', p: 1, je: 'a tomato', kol: '#c62828'},
    milk: {n: 'milk', p: 0, kol: '#fdfdf5'}, juice: {n: 'juice', p: 0, kol: '#f39c12'}};
  KLOCKI.def('ang-lodowka', {
    opis: 'Ile jest w lodówce: there is, there are i słowa ilości.', domyslne: {},
    html: function (host) {
      var k = 'eggs', il = 3; host.innerHTML = '<div class="a"></div><div class="i"></div><div class="r"></div><div class="z" lang="en" aria-live="polite" style="' + RAMKA + ';font-size:16.5px"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function ile() { rzad(q('i'), J[k].p ? [[0, '0 sztuk'], [1, '1 sztuka'], [3, '3 sztuki'], [9, '9 sztuk']] : [[0, 'pusto'], [3, 'trochę'], [9, 'dużo']], il, function (v) { il = v; rys(); }); }
      function rys() {
        var X = J[k], s = '<svg viewBox="0 0 320 150" role="img" aria-label="Półka w lodówce" style="width:100%;max-width:360px;display:block;margin:6px auto"><rect x="10" y="8" width="300" height="134" rx="12" fill="#e8f1f8" stroke="#7d93a6" stroke-width="2.5"/><path d="M14 122H306" stroke="#7d93a6" stroke-width="4"/>', i;
        if (X.p) for (i = 0; i < il; i++) s += '<ellipse cx="' + (160 + (i - (il - 1) / 2) * 31) + '" cy="' + (k === 'eggs' ? 102 : 105) + '" rx="13" ry="' + (k === 'eggs' ? 17 : 14) + '" fill="' + X.kol + '" stroke="#5b4636" stroke-width="1.2"/>' + (k === 'eggs' ? '' : '<path d="M' + (153 + (i - (il - 1) / 2) * 31) + ' 92l7 3 7-3" stroke="#2e7d32" stroke-width="3" fill="none"/>');
        else { var h = il === 0 ? 0 : il === 3 ? 18 : 70; s += '<rect x="136" y="' + (118 - h) + '" width="48" height="' + h + '" fill="' + X.kol + '"/><path d="M134 38V112a7 7 0 0 0 7 7h38a7 7 0 0 0 7-7V38" fill="none" stroke="#4b6072" stroke-width="3"/>'; }
        q('r').innerHTML = s + '</svg>';
        var c = X.p && il !== 1 ? 'are' : 'is', C = b(c, POM), L = [], in_ = ' in the fridge.';
        if (il === 0) L = ['There ' + b(X.p ? 'aren’t' : 'isn’t', POM) + ' ' + b('any', FIO) + ' ' + X.n + in_, 'There ' + C + ' ' + b('no', ZL) + ' ' + X.n + in_];
        else if (il === 1) L = ['There ' + C + ' ' + b(X.je.split(' ')[0], NIEB) + ' ' + X.je.split(' ')[1] + in_];
        else if (il === 3) L = ['There ' + C + ' ' + b('some', OK) + ' ' + X.n + in_, 'There ' + C + ' ' + b(X.p ? 'a few' : 'a little', OK) + ' ' + X.n + in_];
        else L = ['There ' + C + ' ' + b('a lot of', OK) + ' ' + X.n + in_];
        var cc = X.p ? 'are' : 'is', T = X.p ? 'Are' : 'Is';
        q('z').innerHTML = L.map(function (t) { return '<div>' + t + '</div>'; }).join('') + '<div style="border-top:1px solid var(--border,#cfd6dd);margin-top:6px;padding-top:6px">– ' + b(T, POM) + ' there ' + b('any', FIO) + ' ' + X.n + '?<br>– ' + (il === 1 ? 'Yes, there is one.' : il ? 'Yes, there ' + c + '.' : 'No, there ' + (X.p ? 'aren’t' : 'isn’t') + '.') + '</div><div>– How ' + b(X.p ? 'many' : 'much', NIEB) + ' ' + X.n + ' ' + cc + ' there?<br>– ' + (il === 0 ? 'None.' : X.p ? {1: 'One.', 3: 'Three.', 9: 'Nine.'}[il] : il === 3 ? 'A little.' : 'A lot.') + '</div><div lang="pl" style="font-size:14.5px;color:var(--text-soft,#51606e);margin-top:4px">' + (X.p ? 'Sztuki da się policzyć: many, a few i liczba mnoga.' : 'Płynu nie liczysz na sztuki: zawsze is, much, a little.') + '</div>';
      }
      rzad(q('a'), Object.keys(J).map(function (x) { return [x, x]; }), k, function (x) { k = x; if (!J[k].p && il === 1) il = 3; ile(); rys(); }); ile(); rys();
    }
  });

  /* A z miejscem na wstawkę {}, B jako [przed, powtórzenie, po], wynik wstawki, dopisek */
  var S = {
    who: ['The girl{} is my cousin.', 'The girl', ['', 'She', ' won the race.'], ' [who] won the race', 'Dziewczyna, która wygrała wyścig, jest moją kuzynką.', 'She to osoba, więc zamieniasz je na who. Zamiast she, a nie obok niego.'],
    which: ['The phone{} is broken.', 'The phone', ['I bought ', 'it', ' yesterday.'], ' [which] I bought yesterday', 'Telefon, który wczoraj kupiłem, jest zepsuty.', 'It to rzecz: which albo that. Przeskakuje na początek, a po bought zostaje puste miejsce. Tutaj możesz je też opuścić: the phone I bought.'],
    where: ['This is the café{}.', 'the café', ['We met ', 'there', '.'], ' [where] we met', 'To kawiarnia, w której się poznaliśmy.', 'There to miejsce, więc where. Słowo there znika.'],
    whose: ['The boy{} is sad.', 'The boy', ['', 'His', ' bike was stolen.'], ' [whose] bike was stolen', 'Chłopiec, któremu ukradziono rower, jest smutny.', 'His mówi „czyj”, więc whose. Rzeczownik bike zostaje zaraz po nim.']};
  KLOCKI.def('ang-sklejanie', {
    opis: 'Łączenie dwóch zdań w jedno zdanie względne.', domyslne: {},
    html: function (host) {
      var k = 'who', e = 0; host.innerHTML = '<div class="a"></div><div class="z" lang="en" aria-live="polite" style="' + RAMKA + ';margin:8px 0;font-size:17px;min-height:120px"></div><div class="b"></div>';
      function q(x) { return host.querySelector('.' + x); }
      var g = KLOCKI.ui.btn('Dalej', function () { e = (e + 1) % 4; rys(); }); g.style.minHeight = '44px'; q('b').appendChild(g);
      function rys() {
        var X = S[k], A = X[0].replace('{}', ''), B = X[2], m = '<small lang="pl" style="color:var(--text-soft,#51606e)">', zaz = 'text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px;color:' + POM, h;
        if (e < 3) h = '<div>' + (e ? A.replace(X[1], '<b style="' + zaz + '">' + X[1] + '</b>') : A) + '</div><div>' + B[0] + (e === 0 ? B[1] : e === 1 ? '<b style="' + zaz + '">' + B[1] + '</b>' : '<s style="color:' + ZL + '">' + B[1] + '</s> ' + b('→ ' + k, OK)) + B[2] + '</div>' + m + ['Dwa zdania o tym samym. Znajdź, co się powtarza.', 'To ta sama osoba, rzecz albo miejsce. Jedno wystarczy.', 'Skreśl powtórzenie i zamień je na słowo łączące.'][e] + '</small>';
        else h = '<div>' + X[0].replace('{}', '<span style="color:' + NIEB + '">' + X[3].replace(/\[(.*)\]/, function (_, w) { return b(w, OK); }) + '</span>') + '</div><div lang="pl" style="font-size:15px">' + X[4] + '</div>' + m + X[5] + '</small>';
        q('z').innerHTML = h; g.textContent = e === 3 ? 'Od początku' : 'Dalej';
      }
      rzad(q('a'), Object.keys(S).map(function (x) { return [x, x]; }), k, function (x) { k = x; e = 0; rys(); }); rys();
    }
  });
})();
