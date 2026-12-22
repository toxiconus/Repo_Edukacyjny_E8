/* KLOCKI matematyki — liczby, zależności, statystyka, prawdopodobieństwo.
   pot-dzialania        działania na potęgach rozpisane na czynniki
   pier-kwadrat         pierwiastek jako bok kwadratu o danym polu: szacowanie i wyłączanie czynnika
   prop-test            proporcja prosta, odwrotna i „ani ta, ani ta”: test podwojenia na wykresie
   sred-poziom          średnia jako wyrównany poziom słupków, mediana jako środkowy
   losuj-kostki         36 wyników dwóch kostek, zdarzenia i symulacja rzutów */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', ZL = 'var(--c-error,#b83a45)', OK = 'var(--c-basic,#2e7d4f)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var GOR = '⁰¹²³⁴⁵⁶⁷⁸⁹'; function g(n) { return String(n).split('').map(function (c) { return GOR[c]; }).join(''); }
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p) / p).replace('.', ','); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14.5) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function szk(host, vb, op) { host.innerHTML = '<div class="ml-t" style="margin-bottom:6px"></div>' + (vb ? '<svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + op + '"></svg>' : '<div class="ml-g"></div>') + '<div class="ml-s"></div><div class="ml-b"></div><div class="ml-w" aria-live="polite" style="' + RAMKA + '"></div>'; return function (z) { return host.querySelector(z === 'svg' ? 'svg' : '.ml-' + z); }; }
  function wyb(q, D, k, f) { var cs = Object.keys(D).map(function (z) { var c = KLOCKI.ui.chip(D[z].n, z === k, function () { cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === z); }); f(z); }); q('t').appendChild(c); return [c, z]; }); }
  function gl(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }

  /* ---------------- potęgi */
  function kl(a, n, k, skr) { var o = ''; for (var i = 0; i < n; i++) o += '<span style="display:inline-block;min-width:26px;text-align:center;margin:3px 3px 3px 0;padding:5px 4px;border-radius:7px;font-weight:700;color:var(--surface,#fff);background:' + k + (i < (skr || 0) ? ';opacity:.32;text-decoration:line-through' : '') + '">' + a + '</span>'; return o; }
  var PO = {
    mn: {n: '2³ · 2⁴', a: '2³ · 2⁴', b: function () { return kl(2, 3, KA) + ' · ' + kl(2, 4, KB); }, c: 'Trzy dwójki i cztery dwójki to razem <b>siedem</b> dwójek.', d: '2³ · 2⁴ = 2³⁺⁴ = 2⁷ = 128', z: 'Mnożysz potęgi o tej samej podstawie: wykładniki <b>dodajesz</b>.'},
    dz: {n: '2⁷ : 2³', a: '2⁷ : 2³', b: function () { return kl(2, 7, KA, 3) + '<div style="border-top:2px solid var(--text);width:210px;margin:2px 0"></div>' + kl(2, 3, KB, 3); }, c: 'Trzy dwójki skracają się z trzema dwójkami. Zostają <b>cztery</b>.', d: '2⁷ : 2³ = 2⁷⁻³ = 2⁴ = 16', z: 'Dzielisz potęgi o tej samej podstawie: wykładniki <b>odejmujesz</b>.'},
    po: {n: '(2³)²', a: '(2³)²', b: function () { return kl(2, 3, KA) + ' · ' + kl(2, 3, KA); }, c: 'Dwa razy bierzesz grupę trzech dwójek, czyli <b>2 · 3 = 6</b> dwójek.', d: '(2³)² = 2³ ˙ ² = 2⁶ = 64', z: 'Potęgujesz potęgę: wykładniki <b>mnożysz</b>.'},
    wy: {n: '2³ · 5³', a: '2³ · 5³', b: function () { return [0, 1, 2].map(function () { return kl(2, 1, KA) + kl(5, 1, KB); }).join(' · '); }, c: 'Podstawy są różne, ale wykładnik ten sam. Łączysz w pary: trzy razy (2 · 5).', d: '2³ · 5³ = (2 · 5)³ = 10³ = 1000', z: 'Ten sam wykładnik: mnożysz <b>podstawy</b>, wykładnik zostaje.'}
  };
  KLOCKI.def('pot-dzialania', {
    opis: 'Mnożenie, dzielenie i potęgowanie potęg rozpisane na czynniki; reguła wynika z policzenia czynników.', domyslne: {d: 'mn'},
    html: function (host, opc) {
      var q = szk(host, '', ''), k = PO[opc.d] ? opc.d : 'mn', i = 0; wyb(q, PO, k, function (z) { k = z; i = 0; rys(); });
      var b = gl(KLOCKI.ui.btn('', function () { i = (i + 1) % 3; rys(); })); q('b').appendChild(b);
      function rys() { var P = PO[k]; b.textContent = ['Rozpisz na czynniki', 'Pokaż regułę', 'Od początku'][i]; q('g').innerHTML = '<div style="min-height:88px;padding:6px 0">' + wiel(P.a) + (i ? '<div style="font-size:17px;margin-top:4px">' + P.b() + '</div>' : '') + '</div>'; q('w').innerHTML = i === 0 ? 'Potęga to skrót: 2³ znaczy 2 · 2 · 2. Ile dwójek wyjdzie? Spróbuj sam rozpisać.' : i === 1 ? P.c : P.c + wiel(P.d) + P.z; }
      rys();
    }
  });

  /* ---------------- pierwiastek */
  KLOCKI.def('pier-kwadrat', {
    opis: 'Pierwiastek kwadratowy jako bok kwadratu o danym polu: między jakimi liczbami całkowitymi leży i jak wyłączyć czynnik.', domyslne: {n: 40},
    html: function (host, opc) {
      var q = szk(host, '400 232', 'Kwadrat o danym polu między dwoma kwadratami'), n = Number(opc.n) || 40, ok = false;
      q('s').appendChild(KLOCKI.ui.suwak('Pole kwadratu', 2, 80, 1, n, function (v, e) { n = v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var r = Math.sqrt(n), d = Math.floor(r + 1e-9), cal = d * d === n, u = 200 / 9, X = 70, Y = 214, o = '', i, k = 1, m = n;
        for (i = d; i > 1; i--) if (n % (i * i) === 0) { k = i; m = n / (i * i); break; }
        if (!cal) o += '<rect x="' + X + '" y="' + (Y - (d + 1) * u) + '" width="' + (d + 1) * u + '" height="' + (d + 1) * u + '" fill="none" style="stroke:' + KB + '" stroke-width="2" stroke-dasharray="5 4"/>';
        o += '<rect x="' + X + '" y="' + (Y - r * u) + '" width="' + r * u + '" height="' + r * u + '" style="fill:' + KA + ';stroke:' + KA + '" fill-opacity=".4" stroke-width="2.5"/>';
        for (i = 1; i <= d; i++) o += '<path d="M' + (X + i * u) + ' ' + Y + 'v' + -d * u + 'M' + X + ' ' + (Y - i * u) + 'h' + d * u + '" style="stroke:' + KA + '" stroke-width=".8" opacity=".6"/>';
        o += tx(X - 8, Y - r * u / 2 + 5, '√' + n, KA, 17, 'end') + tx(X + r * u / 2, Y - r * u / 2 + 6, String(n), 'var(--text)', 19) + (cal ? '' : tx(X + (d + 1) * u + 8, Y - (d + 1) * u + 13, 'pole ' + (d + 1) * (d + 1), KB, 14, 'start')) + tx(X + d * u + (cal ? 10 : 60), Y - 8, 'kratki: ' + d + ' · ' + d + ' = ' + d * d, TS, 13.5, 'start', 400);
        q('svg').innerHTML = o;
        q('w').innerHTML = cal ? wiel('√' + n + ' = ' + d) + 'Bo ' + d + ' · ' + d + ' = ' + n + '. Pole składa się z pełnych kratek.' : wiel(d + ' < √' + n + ' < ' + (d + 1)) + 'Bo ' + d + '² = ' + d * d + ', a ' + (d + 1) + '² = ' + (d + 1) * (d + 1) + '. W przybliżeniu √' + n + ' ≈ ' + L(r, 1) + '.<div>' + (k > 1 ? 'Wyłączanie czynnika: ' + n + ' = ' + k * k + ' · ' + m + ', więc <b>√' + n + ' = ' + k + '√' + m + '</b>.' : 'Nie da się wyłączyć czynnika: ' + n + ' nie dzieli się przez 4, 9, 16, 25…') + '</div>';
      }
      ok = true; rys();
    }
  });

  /* ---------------- proporcja */
  var PR = {
    prosta: {n: 'Jabłka na wagę', x: 'kg', y: 'zł', mx: 10, f: function (x) { return 4 * x; }, my: 44, o: '1 kg kosztuje 4 zł.', r: '2 razy więcej kilogramów to <b>2 razy więcej</b> złotych, a 0 kg to 0 zł. To <b>proporcjonalność prosta</b>.', w: 'Iloraz jest stały: '},
    odwrotna: {n: 'Malarze i dni', x: 'malarzy', y: 'dni', mx: 12, f: function (x) { return 24 / x; }, my: 25, o: 'Praca wymaga 24 dniówek, wszyscy malują w tym samym tempie.', r: '2 razy więcej malarzy to <b>2 razy mniej</b> dni. To <b>proporcjonalność odwrotna</b>.', w: 'Iloczyn jest stały: '},
    zadna: {n: 'Taksówka', x: 'km', y: 'zł', mx: 10, f: function (x) { return 8 + 3 * x; }, my: 44, o: '8 zł na start i 3 zł za kilometr.', r: '2 razy dłuższa trasa <b>nie</b> kosztuje 2 razy więcej, bo opłata startowa się nie podwaja. To <b>nie jest proporcja</b>, tylko równanie 8 + 3x.', w: ''}
  };
  KLOCKI.def('prop-test', {
    opis: 'Test podwojenia: dla trzech zależności porównuje wartość dla x i 2x na wykresie i nazywa typ zależności.', domyslne: {z: 'prosta'},
    html: function (host, opc) {
      var q = szk(host, '400 226', 'Wykres zależności z punktami x i 2x'), k = PR[opc.z] ? opc.z : 'prosta', x = 3, ok = false; wyb(q, PR, k, function (z) { k = z; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Wybierz x', 1, 5, 1, x, function (v, e) { x = v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var P = PR[k], X = function (v) { return 52 + v / P.mx * 318; }, Y = function (v) { return 190 - v / P.my * 168; }, o = '<path d="M52 14V190H380" fill="none" style="stroke:var(--text)" stroke-width="2"/>', d = '', i, a = P.f(x), b = P.f(2 * x);
        for (i = 0; i <= P.mx; i += 2) o += tx(X(i), 206, i, TS, 13, 'middle', 400); o += tx(376, 222, P.x, TS, 13.5, 'end') + tx(58, 22, P.y, TS, 13.5, 'start');
        for (i = k === 'odwrotna' ? 1 : 0; i <= P.mx + .001; i += .25) d += (d ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(P.f(i)).toFixed(1); o += '<path d="' + d + '" fill="none" style="stroke:' + KC + '" stroke-width="2.6"/>';
        [[x, a, KA], [2 * x, b, KB]].forEach(function (p) { o += '<path d="M' + X(p[0]) + ' 190V' + Y(p[1]) + 'H52" fill="none" style="stroke:' + p[2] + '" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="6" style="fill:' + p[2] + '"/>' + tx(46, Y(p[1]) + 5, L(p[1], 1), p[2], 14, 'end'); });
        q('svg').innerHTML = o;
        q('w').innerHTML = '<div>' + P.o + '</div><div><b style="color:' + KA + '">' + x + ' ' + P.x + ' → ' + L(a, 1) + ' ' + P.y + '</b>, <b style="color:' + KB + '">' + 2 * x + ' ' + P.x + ' → ' + L(b, 1) + ' ' + P.y + '</b></div><div>' + P.r + '</div>' + (P.w ? '<div>' + P.w + '<b>' + (k === 'prosta' ? L(a) + ' : ' + x + ' = ' + L(b) + ' : ' + 2 * x + ' = 4' : x + ' · ' + L(a, 1) + ' = ' + 2 * x + ' · ' + L(b, 1) + ' = 24') + '</b></div>' : '');
      }
      ok = true; rys();
    }
  });

  /* ---------------- średnia */
  KLOCKI.def('sred-poziom', {
    opis: 'Średnia arytmetyczna jako wyrównany poziom pięciu słupków; mediana jako środkowa liczba po uporządkowaniu.', domyslne: {},
    html: function (host) {
      var q = szk(host, '400 214', 'Pięć słupków i linia średniej'), v = [3, 5, 2, 4, 6], w = false, ok = false;
      v.forEach(function (z, i) { q('s').appendChild(KLOCKI.ui.suwak('Liczba ' + (i + 1), 1, 10, 1, z, function (x, e) { v[i] = x; e.textContent = String(x); if (ok) rys(); })); });
      var b = gl(KLOCKI.ui.btn('', function () { w = !w; rys(); })); q('b').appendChild(b);
      function rys() {
        var s = v.reduce(function (a, c) { return a + c; }, 0), sr = s / 5, so = v.slice().sort(function (a, c) { return a - c; }), u = 17, o = '', y = 192;
        v.forEach(function (z, i) { var X = 40 + i * 66, h = (w ? sr : z) * u; o += '<rect x="' + X + '" y="' + (y - h) + '" width="48" height="' + h + '" rx="4" style="fill:' + KA + '" opacity=".75"/>'; if (w) o += '<rect x="' + X + '" y="' + (y - z * u) + '" width="48" height="' + z * u + '" rx="4" fill="none" style="stroke:' + TS + '" stroke-width="1.5" stroke-dasharray="4 4"/>'; o += tx(X + 24, y + 17, z); });
        o += '<path d="M28 ' + (y - sr * u) + 'H372" style="stroke:' + ZL + '" stroke-width="2.4" stroke-dasharray="7 5"/>' + tx(376, y - sr * u + 5, L(sr, 1), ZL, 15, 'start') + '<path d="M28 ' + y + 'H372" style="stroke:var(--text)" stroke-width="2"/>';
        q('svg').innerHTML = o; b.textContent = w ? 'Pokaż prawdziwe słupki' : 'Wyrównaj słupki';
        q('w').innerHTML = '<div><b style="color:' + ZL + '">Średnia:</b> (' + v.join(' + ') + ') : 5 = ' + s + ' : 5 = <b>' + L(sr, 1) + '</b></div><div><b>Mediana:</b> po ustawieniu od najmniejszej: ' + so.map(function (z, i) { return i === 2 ? '<b style="color:' + KB + '">' + z + '</b>' : z; }).join(', ') + '. Środkowa to <b>' + so[2] + '</b>.</div><div>' + (w ? 'To, co wystaje ponad linię, dokładnie zapełnia to, czego brakuje pod nią.' : 'Ustaw jedną liczbę na 10 i zobacz, która miara zmieni się bardziej.') + '</div>';
      }
      ok = true; rys();
    }
  });

  /* ---------------- kostki */
  var ZD = {suma7: {n: 'suma 7', f: function (a, b) { return a + b === 7; }}, suma10: {n: 'suma co najmniej 10', f: function (a, b) { return a + b >= 10; }}, dublet: {n: 'dwa razy to samo', f: function (a, b) { return a === b; }}, szostka: {n: 'co najmniej jedna szóstka', f: function (a, b) { return a === 6 || b === 6; }}, iloczyn: {n: 'iloczyn nieparzysty', f: function (a, b) { return a * b % 2 === 1; }}};
  function nwd(a, b) { return b ? nwd(b, a % b) : a; }
  KLOCKI.def('losuj-kostki', {
    opis: 'Tabela 36 wyników rzutu dwiema kostkami: zaznaczone wyniki sprzyjające, prawdopodobieństwo i symulacja wielu rzutów.', domyslne: {e: 'suma7'},
    html: function (host, opc) {
      var q = szk(host, '400 256', 'Tabela wyników dwóch kostek'), k = ZD[opc.e] ? opc.e : 'suma7', N = 0, T = 0, os = null; wyb(q, ZD, k, function (z) { k = z; N = T = 0; os = null; rys(); });
      [['Rzuć raz', 1], ['Rzuć 100 razy', 100]].forEach(function (z, i) { var b = KLOCKI.ui.btn(z[0], function () { for (var j = 0; j < z[1]; j++) { os = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; N++; if (ZD[k].f(os[0], os[1])) T++; } rys(); }); q('b').appendChild(i ? b : gl(b)); });
      function rys() {
        var o = tx(224, 14, 'pierwsza kostka', TS, 13, 'middle', 400), a, b, il = 0, s = 35;
        for (a = 1; a <= 6; a++) { o += tx(102 + a * s, 33, a, KA, 15) + tx(98, 28 + a * s - 5, a, KB, 15); for (b = 1; b <= 6; b++) { var f = ZD[k].f(a, b), x = 85 + a * s, y = 5 + b * s; if (f) il++; o += '<rect x="' + x + '" y="' + y + '" width="' + (s - 3) + '" height="' + (s - 3) + '" rx="5" style="fill:' + (f ? OK : 'var(--surface-soft,#f1f5f9)') + ';stroke:' + (os && os[0] === a && os[1] === b ? ZL : 'var(--border,#d5dbe3)') + '" stroke-width="' + (os && os[0] === a && os[1] === b ? 3.5 : 1) + '"/>' + tx(x + 16, y + 21, a + ',' + b, f ? JA : TS, 12.5, 'middle', f ? 700 : 400); } }
        o += '<text transform="translate(76 142) rotate(-90)" text-anchor="middle" font-size="13" ' + F + ' style="fill:' + TS + '">druga kostka</text>'; q('svg').innerHTML = o; var d = nwd(il, 36);
        q('w').innerHTML = '<div>Pasujących pól: <b>' + il + '</b>, wszystkich: 6 · 6 = <b>36</b>.</div>' + wiel('P = ' + il + '/36' + (d > 1 ? ' = ' + il / d + '/' + 36 / d : '') + ' ≈ ' + L(il / 36 * 100, 0) + '%') + (N ? '<div>Rzutów: ' + N + ', trafień: ' + T + ', czyli ' + L(T / N * 100, 0) + '%. ' + (N < 100 ? 'Przy małej liczbie rzutów wynik mocno skacze.' : 'Im więcej rzutów, tym zwykle bliżej ' + L(il / 36 * 100, 0) + '%.') + '</div>' : '<div>Rzuć i sprawdź, czy doświadczenie zgadza się z rachunkiem.</div>');
      }
      rys();
    }
  });
})();
