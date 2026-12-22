/* KLOCEK zad-tlumacz {z="ceny" lista="ceny wiek"} — zadanie tekstowe w pięciu krokach z modelem paskowym.
   Nowe zadanie = wpis w Z. */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', ZL = 'var(--c-error,#b83a45)', OK = 'var(--c-basic,#2e7d4f)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var GOR = '⁰¹²³⁴⁵⁶⁷⁸⁹'; function g(n) { return String(n).split('').map(function (c) { return GOR[c]; }).join(''); }
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p) / p).replace('.', ','); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14.5) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function szk(host, vb, op) { host.innerHTML = '<div class="ml-t" style="margin-bottom:6px"></div>' + (vb ? '<svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + op + '"></svg>' : '<div class="ml-g"></div>') + '<div class="ml-s"></div><div class="ml-b"></div><div class="ml-w" aria-live="polite" style="' + RAMKA + '"></div>'; return function (z) { return host.querySelector(z === 'svg' ? 'svg' : '.ml-' + z); }; }
  function wyb(q, D, k, f) { var cs = Object.keys(D).map(function (z) { var c = KLOCKI.ui.chip(D[z].n, z === k, function () { cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === z); }); f(z); }); q('t').appendChild(c); return [c, z]; }); }
  function gl(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }

  /* zadanie: n nazwa, t tekst [fragment, znacznik], q pytanie, w dane, r paski, z rachunek, s sprawdzenie. Znaczniki: p = pytanie, a/b/c = dane.
     pasek: [etykieta, [[szerokość, napis, kolor a|b|c|n(eznane)|x(puste)]…]]; klamra: [od, do, napis] w tych samych jednostkach */
  var Z = {
    ceny: {n: 'O ile więcej', t: [['Dwie czapki i szalik kosztują razem ', 0], ['95 zł', 'a'], ['. Szalik jest ', 0], ['o 20 zł droższy', 'b'], [' od czapki. ', 0], ['Ile kosztuje szalik?', 'p']],
      q: 'Cena szalika. Uwaga: nie czapki!', w: ['razem 95 zł', 'szalik = czapka + 20 zł'], r: [['czapka', [[25, 'c', 'a']]], ['czapka', [[25, 'c', 'a']]], ['szalik', [[25, 'c', 'a'], [20, '20 zł', 'b']]]], k: 'Razem 95 zł',
      z: ['Trzy równe kawałki i 20 zł to 95 zł.', '95 − 20 = 75, więc trzy czapki kosztują 75 zł.', 'c = 75 : 3 = 25', 'Szalik: 25 + 20 = <b>45 zł</b>'], s: '25 + 25 + 45 = 95. Zgadza się. Równanie: c + c + (c + 20) = 95.'},
    ulamek: {n: 'Część i reszta', t: [['Ola przeczytała ', 0], ['dwie piąte', 'a'], [' książki. ', 0], ['Zostało jej 90 stron', 'b'], ['. ', 0], ['Ile stron ma książka?', 'p']],
      q: 'Liczba wszystkich stron, czyli cała długość paska.', w: ['książka to 5 równych części', 'przeczytane: 2 części', '90 stron to reszta, a nie przeczytana część'], r: [['książka', [[20, '', 'a'], [20, '', 'a'], [20, '30', 'b'], [20, '30', 'b'], [20, '30', 'b']]]], kl: [40, 100, 'zostało 90 stron'],
      z: ['Zostały 3 części z 5 i to jest 90 stron.', 'Jedna część: 90 : 3 = 30', 'Cała książka: 5 · 30 = <b>150 stron</b>'], s: 'Dwie piąte ze 150 to 60, a 150 − 60 = 90. Zgadza się.'},
    procent: {n: 'Po obniżce', t: [['Po obniżce ', 0], ['o 20%', 'a'], [' buty kosztują ', 0], ['240 zł', 'b'], ['. ', 0], ['Ile kosztowały przed obniżką?', 'p']],
      q: 'Stara cena, czyli 100%.', w: ['stara cena to 100%', 'zabrano 20%, zostało 80%', '240 zł to 80%, a nie 100%'], r: [['stara cena', [[20, '60', 'b'], [20, '60', 'b'], [20, '60', 'b'], [20, '60', 'b'], [20, '−20%', 'x']]]], kl: [0, 80, '240 zł = 80%'],
      z: ['20% to jedna piąta, więc dzielę pasek na 5 części.', '4 części to 240 zł, jedna część: 240 : 4 = 60 zł', 'Stara cena: 5 · 60 = <b>300 zł</b>'], s: '20% z 300 zł to 60 zł, a 300 − 60 = 240. Zgadza się. Pułapka: 240 + 20% z 240 = 288, a to nie to samo.'},
    reszta: {n: 'Połowa reszty', t: [['W piątek sprzedano ', 0], ['jedną trzecią', 'a'], [' biletów, a w sobotę ', 0], ['połowę reszty', 'b'], ['. ', 0], ['Zostało 40 biletów', 'c'], ['. ', 0], ['Ile biletów było na początku?', 'p']],
      q: 'Liczba biletów przed piątkiem.', w: ['piątek: 1/3 całości', 'sobota: połowa tego, co zostało, a nie połowa całości', 'na końcu 40'], r: [['bilety', [[33, 'piątek', 'a'], [33, 'sobota', 'b'], [33, '40', 'c']]]], kl: [33, 99, 'reszta po piątku'],
      z: ['Po piątku zostały 2 części z 3.', 'Połowa z dwóch części to jedna część.', 'Zostaje też jedna część, czyli 40 biletów.', '3 · 40 = <b>120 biletów</b>'], s: 'Piątek 40, zostaje 80. Sobota: połowa z 80 to 40, zostaje 40. Zgadza się.'},
    wiek: {n: 'Razy więcej', t: [['Mama jest ', 0], ['3 razy starsza', 'a'], [' od Kuby. Razem mają ', 0], ['48 lat', 'b'], ['. ', 0], ['Ile lat ma mama?', 'p']],
      q: 'Wiek mamy, nie Kuby.', w: ['mama to 3 takie części jak Kuba', 'razem 48 lat'], r: [['Kuba', [[25, 'k', 'a']]], ['mama', [[25, 'k', 'b'], [25, 'k', 'b'], [25, 'k', 'b']]]], k: 'Razem 48 lat',
      z: ['Wszystkich równych części jest 1 + 3 = 4.', 'Jedna część: 48 : 4 = 12, tyle lat ma Kuba.', 'Mama: 3 · 12 = <b>36 lat</b>'], s: '12 + 36 = 48 i 36 : 12 = 3. Zgadza się. Równanie: k + 3k = 48.'},
    stosunek: {n: 'Stosunek', t: [['Farbę niebieską i białą zmieszano w stosunku ', 0], ['2 : 5', 'a'], ['. Białej wzięto ', 0], ['o 6 litrów więcej', 'b'], [' niż niebieskiej. ', 0], ['Ile litrów mieszanki powstało?', 'p']],
      q: 'Obie farby razem.', w: ['niebieska: 2 części, biała: 5 części', 'różnica to 6 litrów'], r: [['niebieska', [[18, '2 l', 'a'], [18, '2 l', 'a']]], ['biała', [[18, '2 l', 'n'], [18, '2 l', 'n'], [18, '2 l', 'b'], [18, '2 l', 'b'], [18, '2 l', 'b']]]], kl: [36, 90, 'o 6 litrów więcej'],
      z: ['Różnica: 5 − 2 = 3 części i to jest 6 litrów.', 'Jedna część: 6 : 3 = 2 litry', 'Razem 7 części: 7 · 2 = <b>14 litrów</b>'], s: 'Niebieska 4 l, biała 10 l. 10 − 4 = 6 i 4 : 10 = 2 : 5. Zgadza się.'},
    bilety: {n: 'Dwa rodzaje', t: [['Do kina poszło ', 0], ['30 osób', 'a'], ['. Bilet ulgowy kosztował ', 0], ['12 zł', 'b'], [', a normalny ', 0], ['20 zł', 'c'], ['. Zapłacono ', 0], ['440 zł', 'a'], ['. ', 0], ['Ile kupiono biletów normalnych?', 'p']],
      q: 'Liczba biletów po 20 zł.', w: ['razem 30 biletów', 'razem 440 zł', 'normalny jest droższy o 8 zł'], r: [['gdyby wszyscy mieli ulgowe', [[82, '30 · 12 = 360 zł', 'b'], [18, '80 zł', 'c']]]], kl: [0, 100, 'zapłacono 440 zł'],
      z: ['Udaję, że wszystkie bilety są ulgowe: 30 · 12 = 360 zł.', 'Brakuje 440 − 360 = 80 zł.', 'Każda zamiana na normalny dodaje 20 − 12 = 8 zł.', '80 : 8 = <b>10 biletów normalnych</b>'], s: '10 · 20 + 20 · 12 = 200 + 240 = 440. Zgadza się. Równanie: 20x + 12(30 − x) = 440.'}
  };
  var KO = {a: KA, b: KB, c: KC, n: TS, p: ZL}, KR = [['Pytanie', 'Przeczytaj całość. Potem palcem pokaż pytanie. O co dokładnie pytają?'], ['Dane', 'Wypisz krótko, co wiesz. Każda liczba potrzebuje opisu: co to jest?'], ['Rysunek', 'Narysuj na kartce paski. Równe rzeczy mają równe kawałki.'], ['Rachunek', 'Spójrz na rysunek. Ile wart jest jeden kawałek?'], ['Sprawdzenie', 'Wróć do treści. Czy Twój wynik pasuje do każdego zdania?']];
  function paski(d) {
    var o = '', y = 6, mx = 0, x0 = 12; d.r.forEach(function (r) { var s = 0; r[1].forEach(function (z) { s += z[0]; }); mx = Math.max(mx, s); }); var u = 376 / mx;
    d.r.forEach(function (r) { var x = x0; o += tx(x0, y + 13, r[0], TS, 14, 'start', 600); y += 19; r[1].forEach(function (z) { var w = z[0] * u, k = z[2]; o += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + (w - 2).toFixed(1) + '" height="34" rx="4" style="fill:' + (k === 'x' ? 'none' : KO[k]) + ';stroke:' + (k === 'x' ? ZL : KO[k]) + '" fill-opacity=".22" stroke-width="1.8"' + (k === 'x' ? ' stroke-dasharray="5 4"' : '') + '/>' + tx((x + w / 2 - 1).toFixed(1), y + 23, z[1], k === 'x' ? ZL : 'var(--text)', 15.5); x += w; }); y += 42; });
    if (d.kl) { var a = x0 + d.kl[0] * u, b = x0 + d.kl[1] * u - 2; o += '<path d="M' + a.toFixed(1) + ' ' + (y - 3) + 'v7H' + b.toFixed(1) + 'v-7" fill="none" style="stroke:var(--text)" stroke-width="1.6"/>' + tx(((a + b) / 2).toFixed(1), y + 20, d.kl[2], 0, 14.5); y += 28; }
    if (d.k) { o += tx(200, y + 10, d.k, 0, 15); y += 18; }
    return '<svg viewBox="0 0 400 ' + (y + 4) + '" style="display:block;width:100%;max-width:520px" role="img" aria-label="Model paskowy zadania">' + o + '</svg>';
  }
  KLOCKI.def('zad-tlumacz', {
    opis: 'Tłumacz zadań tekstowych: pytanie, dane, model paskowy, rachunek i sprawdzenie odsłaniane po kolei.', domyslne: {z: 'ceny'},
    html: function (host, opc) {
      var k = Z[opc.z] ? opc.z : 'ceny', e = 0, L0 = opc.lista ? opc.lista.split(' ') : Object.keys(Z);
      host.innerHTML = '<div class="zt-t" style="margin-bottom:8px"></div><div class="zt-z" style="font-size:16.5px;line-height:1.7;padding:10px 12px;border-left:4px solid ' + KA + '"></div><div class="zt-k" aria-live="polite"></div><div class="zt-b" style="margin-top:10px"></div>';
      var q = function (z) { return host.querySelector('.zt-' + z); }, cs = L0.map(function (z) { var c = KLOCKI.ui.chip(Z[z].n, z === k, function () { k = z; e = 0; cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === k); }); rys(); }); q('t').appendChild(c); return [c, z]; });
      if (cs.length < 2) q('t').style.display = 'none';
      var bd = gl(KLOCKI.ui.btn('', function () { e = e < 5 ? e + 1 : 0; rys(); })); bd.classList.add('dalej'); q('b').appendChild(bd);
      function rys() {
        var d = Z[k], o = '', i, c = [0, function () { return d.q; }, function () { return '<ul style="margin:2px 0;padding-left:20px">' + d.w.map(function (z) { return '<li>' + z + '</li>'; }).join('') + '</ul>'; }, function () { return paski(d); }, function () { return '<ol style="margin:2px 0;padding-left:22px">' + d.z.map(function (z) { return '<li>' + z + '</li>'; }).join('') + '</ol>'; }, function () { return d.s; }];
        q('z').innerHTML = d.t.map(function (z) { var on = z[1] === 'p' ? e >= 1 : z[1] && e >= 2; return on ? '<b style="color:' + KO[z[1]] + ';border-bottom:2px solid">' + z[0] + '</b>' : z[0]; }).join('');
        for (i = 1; i <= e; i++) o += '<div style="' + RAMKA + '"><b>' + i + '. ' + KR[i - 1][0] + '</b><div>' + c[i]() + '</div></div>';
        if (e < 5) o += '<div style="margin-top:10px;padding:10px 12px;border:2px dashed ' + KB + ';border-radius:10px;line-height:1.55"><b style="color:' + KB + '">Teraz Ty.</b> ' + KR[e][1] + '</div>';
        q('k').innerHTML = o; bd.textContent = e < 5 ? 'Pokaż: ' + KR[e][0].toLowerCase() : 'Jeszcze raz';
      }
      rys();
    }
  });
  KLOCKI.zadTlumacz = Z;
})();
