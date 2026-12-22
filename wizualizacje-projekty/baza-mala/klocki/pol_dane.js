/* czyt-dane — ten sam wynik na wykresie: oś od zera albo ucięta, suma albo średnia na dzień. */
(function () {
  var D = {suma: {n: 'Wypożyczenia razem', v: [180, 198], cut: 170, max: 200, j: 'książek'}, dzien: {n: 'Średnio na dzień', v: [9, 9], cut: 8, max: 10, j: 'książek dziennie'}};
  var M = ['marzec', 'kwiecień'];
  var T = {
    'suma0': 'Uczciwy obraz: kwietniowy słupek jest o jedną dziesiątą wyższy. Wzrost jest, ale niewielki.',
    'suma1': 'Oś zaczyna się od 170, więc drugi słupek wygląda na prawie trzy razy wyższy. Liczby są prawdziwe, a wrażenie fałszywe. Zawsze sprawdź, od czego zaczyna się oś.',
    'dzien0': 'W kwietniu biblioteka była otwarta 22 dni, a w marcu 20. Średnio wypożyczano tyle samo: 180 : 20 = 9 i 198 : 22 = 9. Większa suma wzięła się z większej liczby dni.',
    'dzien1': 'Przy równych wartościach nawet ucięta oś niczego nie zmienia: słupki są takie same.'};
  KLOCKI.def('czyt-dane', {
    opis: 'Wykres z przełączaną osią i sposobem liczenia: kiedy dane mylą.', domyslne: {},
    html: function (host) {
      var k = 'suma', c = 0; host.innerHTML = '<div class="a"></div><div class="o" style="margin:4px 0"></div><svg viewBox="0 0 320 230" role="img" style="width:100%;max-width:420px;display:block;margin:6px auto"></svg><div class="w" aria-live="polite" style="padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.55"></div>';
      function q(x) { return host.querySelector(x); }
      function rzad(w, O, f) { var ch = O.map(function (o, i) { var b = KLOCKI.ui.chip(o[1], !i, function () { ch.forEach(function (d, j) { KLOCKI.ui.zaznacz(d, j === i); }); f(o[0]); rys(); }); w.appendChild(b); return b; }); }
      function rys() {
        var d = D[k], lo = c ? d.cut : 0, y = function (v) { return 190 - (v - lo) / (d.max - lo) * 160; }, s = '', i, t = c ? [lo, (lo + d.max) / 2, d.max] : [0, d.max / 2, d.max];
        t.forEach(function (v) { s += '<line x1="46" x2="310" y1="' + y(v) + '" y2="' + y(v) + '" stroke="var(--border,#d5dbe1)"/><text x="40" y="' + (y(v) + 5) + '" text-anchor="end" font-size="14" fill="var(--text-soft,#51606e)">' + String(v).replace('.', ',') + '</text>'; });
        for (i = 0; i < 2; i++) s += '<rect x="' + (82 + i * 118) + '" y="' + y(d.v[i]) + '" width="74" height="' + (190 - y(d.v[i])) + '" rx="4" fill="' + (i ? '#7a2545' : '#b98a9b') + '"/><text x="' + (119 + i * 118) + '" y="' + (y(d.v[i]) - 6) + '" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text,#17202b)">' + d.v[i] + '</text><text x="' + (119 + i * 118) + '" y="212" text-anchor="middle" font-size="15" fill="var(--text,#17202b)">' + M[i] + '</text>';
        if (c) s += '<path d="M50 180 l12 -6 M50 174 l12 -6" stroke="#b3261e" stroke-width="2.5"/>';
        q('svg').innerHTML = s; q('svg').setAttribute('aria-label', d.n + ': marzec ' + d.v[0] + ', kwiecień ' + d.v[1] + ' ' + d.j + ', oś od ' + lo); q('.w').textContent = T[k + c];
      }
      rzad(q('.a'), [['suma', D.suma.n], ['dzien', D.dzien.n]], function (v) { k = v; }); rzad(q('.o'), [[0, 'oś od zera'], [1, 'oś ucięta']], function (v) { c = v; }); rys();
    }
  });
})();
