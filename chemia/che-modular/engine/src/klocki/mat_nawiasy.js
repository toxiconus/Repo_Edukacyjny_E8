/* KLOCKI matematyki — mnożenie nawiasów i wzory skróconego mnożenia jako pola (SVG). Każdy rysunek da się powtórzyć na kartce, krok po kroku.
   naw-prostokat {p="liczby"}   iloczyn dwóch sum = prostokąt pocięty na 4 pola (23·14, (x+3)(x+2), (a+b)(c+d))
   naw-kwadrat {w="suma"}       kwadrat o boku a+b (w="suma") albo a−b wycięty z a (w="roznica"); suwaki a, b, kroki rysowania
   naw-roznica                  a² − b²: obcięty kwadrat, przełożony pasek, prostokąt (a+b)(a−b)
   naw-dopelnij {p="6"}         dopełnianie do kwadratu: x² + 6x, zadanie al-Chwarizmiego x² + 10x = 39 */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', OK = 'var(--c-basic,#2e7d4f)', ZL = 'var(--c-error,#b83a45)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 15) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function pole(x, y, w, h, k, t, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:' + k + ';stroke:' + JA + '" stroke-width="1.5" opacity=".88"/>' + (t ? tx(x + w / 2, y + h / 2 + (s || 17) * .35, t, JA, s || 17) : ''); }
  function ram(x, y, w, h, d) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" style="stroke:var(--text)" stroke-width="2.4"' + (d ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function lin(x1, y1, x2, y2, k, d) { return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + (k || 'var(--text)') + '" stroke-width="2.2"' + (d ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function c(k, t) { return '<b style="color:' + k + '">' + t + '</b>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function glowny(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }
  function szkielet(host, vb, opis) { host.innerHTML = '<div class="nw-t" style="margin-bottom:6px"></div><svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + opis + '"></svg><div class="nw-s"></div><div class="nw-b"></div><div class="nw-w" aria-live="polite" style="' + RAMKA + '"></div>'; return {t: host.querySelector('.nw-t'), g: host.querySelector('svg'), s: host.querySelector('.nw-s'), b: host.querySelector('.nw-b'), w: host.querySelector('.nw-w')}; }
  function kroki(H, ile, rys) {   // przyciski dalej / wstecz; ile() = numer ostatniego kroku
    var k = 0, d = glowny(KLOCKI.ui.btn('', function () { k = k >= ile() ? 0 : k + 1; r(); })), w = KLOCKI.ui.btn('Wstecz', function () { if (k) { k--; r(); } }); H.b.appendChild(d); H.b.appendChild(w);
    function r() { d.textContent = k >= ile() ? 'Od początku' : 'Następny krok'; w.style.visibility = k ? 'visible' : 'hidden'; rys(k); }
    return {od: function () { k = 0; r(); }, r: r};
  }
  function wybor(H, D, k, f) { var cs = Object.keys(D).map(function (z) { var b = KLOCKI.ui.chip(D[z].n, z === k, function () { cs.forEach(function (q) { KLOCKI.ui.zaznacz(q[0], q[1] === z); }); f(z); }); H.t.appendChild(b); return [b, z]; }); }

  /* ------------------------------------------------ prostokąt */
  var PR = {
    liczby: {n: '23 · 14', a: ['20', '3'], b: ['10', '4'], w: [200, 46], h: [130, 62], p: ['200', '80', '30', '12'], t: '23 · 14 = (20 + 3)(10 + 4)', s: '200 + 80 + 30 + 12', r: '322', k: 'Tak samo działa mnożenie pisemne: tam te same cztery wyniki są schowane w dwóch wierszach.'},
    iks: {n: '(x + 3)(x + 2)', a: ['x', '3'], b: ['x', '2'], w: [150, 90], h: [132, 60], p: ['x²', '2x', '3x', '6'], t: '(x + 3)(x + 2)', s: 'x² + 2x + 3x + 6', r: 'x² + 5x + 6', k: '2x i 3x to wyrazy podobne, więc dodajesz je na końcu.'},
    ogol: {n: '(a + b)(c + d)', a: ['a', 'b'], b: ['c', 'd'], w: [150, 90], h: [122, 70], p: ['ac', 'ad', 'bc', 'bd'], t: '(a + b)(c + d)', s: 'ac + ad + bc + bd', r: '', k: 'Każdy składnik z pierwszego nawiasu spotyka każdy z drugiego: 2 · 2 = 4 pola.'}
  };
  KLOCKI.def('naw-prostokat', {
    opis: 'Mnożenie dwóch sum jako pole prostokąta pociętego na cztery części; pola odsłaniają się po kolei razem z wyrazami.',
    domyslne: {p: 'liczby'},
    html: function (host, opc) {
      var H = szkielet(host, '400 232', 'Prostokąt podzielony na cztery pola'), k = PR[opc.p] ? opc.p : 'liczby', K; wybor(H, PR, k, function (z) { k = z; K.od(); });
      K = kroki(H, function () { return 6; }, function (i) {
        var P = PR[k], X = 72, Y = 32, W = P.w, h = P.h, o = '', KO = [KA, KC, KC, KB], n = Math.min(4, Math.max(0, i - 1)), ak = i >= 2 && i <= 5 ? i - 2 : -1, xs = [X, X + W[0]], ys = [Y, Y + h[0]], ko = [[0, 0], [0, 1], [1, 0], [1, 1]], j;
        for (j = 0; j < n; j++) o += pole(xs[ko[j][0]], ys[ko[j][1]], W[ko[j][0]], h[ko[j][1]], KO[j], P.p[j]);
        if (i >= 1) o += lin(xs[1], Y, xs[1], Y + h[0] + h[1]) + lin(X, ys[1], X + W[0] + W[1], ys[1]);
        o += ram(X, Y, W[0] + W[1], h[0] + h[1]);
        if (i === 0) o += tx(X + (W[0] + W[1]) / 2, 22, P.a.join(' + '), 'var(--text)', 17) + tx(X - 8, Y + (h[0] + h[1]) / 2 + 5, P.b.join(' + '), 'var(--text)', 16, 'end');
        else for (j = 0; j < 2; j++) o += tx(xs[j] + W[j] / 2, 22, P.a[j], ak >= 0 && ko[ak][0] === j ? ZL : 'var(--text)', 18) + tx(X - 12, ys[j] + h[j] / 2 + 6, P.b[j], ak >= 0 && ko[ak][1] === j ? ZL : 'var(--text)', 18, 'end');
        H.g.innerHTML = o;
        var su = P.p.slice(0, n).map(function (q, m) { return c(KO[m], q); }).join(' + ');
        H.w.innerHTML = i === 0 ? '<b>Narysuj prostokąt.</b> Jego boki to dwa nawiasy, a pole to ich iloczyn.' + wiel(P.t) : i === 1 ? '<b>Podziel boki</b> w miejscu znaku + i poprowadź dwie linie. Powstały cztery mniejsze prostokąty.' : i < 6 ? 'Pole ' + n + ': ' + P.a[ko[ak][0]] + ' · ' + P.b[ko[ak][1]] + ' = <b>' + P.p[ak] + '</b>' + wiel(su) : 'Cały prostokąt to suma czterech pól:' + wiel(P.t + '<br>= ' + P.s + (P.r ? '<br>= ' + P.r : '')) + '<div style="font-size:14px">' + P.k + '</div>';
      }); K.r();
    }
  });

  /* ------------------------------------------------ kwadrat sumy i różnicy */
  KLOCKI.def('naw-kwadrat', {
    opis: 'Kwadrat o boku a + b podzielony na a², dwa prostokąty ab i b² albo kwadrat a − b wycięty z kwadratu a; suwaki i kroki do odrysowania.',
    domyslne: {w: 'suma'},
    html: function (host, opc) {
      var su = opc.w !== 'roznica', H = szkielet(host, '400 262', su ? 'Kwadrat o boku a + b' : 'Kwadrat o boku a z odciętymi paskami'), a = su ? 5 : 7, b = 2, K, ok = false;
      function r() { if (ok) K.r(); }
      H.s.appendChild(KLOCKI.ui.suwak('a', 4, 8, 1, a, function (v, e) { a = v; e.innerHTML = String(v); r(); })); H.s.appendChild(KLOCKI.ui.suwak('b', 1, 3, 1, b, function (v, e) { b = v; e.innerHTML = String(v); r(); }));
      K = kroki(H, function () { return su ? 5 : 4; }, function (i) { su ? suma(i) : roz(i); });
      function suma(i) {
        var S = 210, u = S / (a + b), A = a * u, B = b * u, X = 96, Y = 34, o = '';
        if (i === 5) o += pole(X, Y, A, A, KA, 'a²', 20) + pole(X + A, Y + A, B, B, KB, 'b²', Math.min(17, B * .5)) + '<g opacity=".35">' + pole(X + A, Y, B, A, ZL, '') + pole(X, Y + A, A, B, ZL, '') + '</g>' + tx(X + A + B / 2, Y + A / 2 + 6, '?', ZL, 22) + tx(X + A / 2, Y + A + B / 2 + 7, '?', ZL, 22);
        else { if (i >= 2) o += pole(X, Y, A, A, KA, 'a²', 20); if (i >= 3) o += pole(X + A, Y, B, A, KC, 'ab', Math.min(17, B * .55)) + pole(X, Y + A, A, B, KC, 'ab', Math.min(17, B * .55)); if (i >= 4) o += pole(X + A, Y + A, B, B, KB, 'b²', Math.min(17, B * .5)); }
        if (i >= 1) o += lin(X + A, Y, X + A, Y + S) + lin(X, Y + A, X + S, Y + A); o += ram(X, Y, S, S);
        o += i ? tx(X + A / 2, 24, 'a', KA, 18) + tx(X + A + B / 2, 24, 'b', KB, 18) + tx(X - 12, Y + A / 2 + 6, 'a', KA, 18, 'end') + tx(X - 12, Y + A + B / 2 + 6, 'b', KB, 18, 'end') : tx(X + S / 2, 24, 'a + b', 'var(--text)', 18) + tx(X - 10, Y + S / 2 + 6, 'a + b', 'var(--text)', 18, 'end');
        H.g.innerHTML = o;
        H.w.innerHTML = ['<b>Narysuj kwadrat o boku a + b.</b> Jego pole to (a + b)².' + li('(' + a + ' + ' + b + ')² = ' + (a + b) + '² = ' + (a + b) * (a + b)),
          '<b>Podziel bok</b> na odcinki ' + c(KA, 'a') + ' i ' + c(KB, 'b') + ', na górze i z lewej strony. Poprowadź dwie linie.',
          'Lewy górny kawałek to kwadrat o boku a.' + wiel(c(KA, 'a²')) + li('a² = ' + a * a),
          'Dwa prostokąty mają boki a i b, więc są <b>takie same</b>.' + wiel(c(KA, 'a²') + ' + ' + c(KC, '2ab')) + li('2ab = 2 · ' + a + ' · ' + b + ' = ' + 2 * a * b),
          'W rogu zostaje mały kwadrat b².' + wiel('(a + b)² = ' + c(KA, 'a²') + ' + ' + c(KC, '2ab') + ' + ' + c(KB, 'b²')) + li(a * a + ' + ' + 2 * a * b + ' + ' + b * b + ' = ' + (a + b) * (a + b)),
          '<b style="color:' + ZL + '">Gdy zapiszesz tylko a² + b²</b>, zgubisz oba prostokąty ze znakiem zapytania.' + li('a² + b² = ' + (a * a + b * b) + ', a cały kwadrat ma ' + (a + b) * (a + b) + '. Brakuje ' + 2 * a * b + ', czyli 2ab.')][i];
      }
      function roz(i) {
        var S = 210, u = S / a, B = b * u, D = S - B, X = 96, Y = 34, o = '', st = Math.min(16, B * .5);
        o += pole(X, Y, D, D, KA, i === 4 ? '(a − b)²' : '', Math.min(18, D * .2));
        if (i < 4) o += pole(X, Y + D, D, B, KA, '') + pole(X + D, Y, B, D, KA, '') + pole(X + D, Y + D, B, B, KA, '');
        if (i === 1) o += pole(X + D, Y, B, S, KC, 'ab', st);
        if (i === 2 || i === 3) o += pole(X + D, Y, B, D, KC, '', st) + pole(X, Y + D, D, B, KC, '', st) + pole(X + D, Y + D, B, B, ZL, i === 3 ? 'b²' : '2×', st) + tx(X + D + B / 2, Y + D / 2, '−ab', JA, st) + tx(X + D / 2, Y + D + B / 2 + 5, '−ab', JA, st);
        if (i === 4) o += '<rect x="' + X + '" y="' + Y + '" width="' + S + '" height="' + S + '" fill="none" style="stroke:' + TS + '" stroke-width="1.6" stroke-dasharray="5 5"/>' + ram(X, Y, D, D); else o += ram(X, Y, S, S);
        o += tx(X - 12, Y + S / 2 + 6, 'a', 'var(--text)', 18, 'end') + (i ? tx(X + D / 2, 24, 'a − b', KA, 17) + tx(X + D + B / 2, 24, 'b', KC, 18) : tx(X + S / 2, 24, 'a', 'var(--text)', 18));
        H.g.innerHTML = o;
        H.w.innerHTML = ['<b>Narysuj kwadrat o boku a.</b> Chcemy znaleźć pole kwadratu o boku krótszym o b, czyli (a − b)².' + li('a² = ' + a * a),
          '<b>Odetnij z prawej pasek</b> o szerokości b. Ma pole a · b.' + wiel('a² − ' + c(KC, 'ab')) + li(a * a + ' − ' + a * b + ' = ' + (a * a - a * b)),
          '<b>Odetnij drugi pasek</b>, tym razem z dołu. Też ma pole a · b, ale róg był już odcięty. Odjęliśmy go <b>dwa razy</b>.' + wiel('a² − ' + c(KC, '2ab')) + li(a * a + ' − ' + 2 * a * b + ' = ' + (a * a - 2 * a * b) + ', o ' + b * b + ' za mało'),
          '<b>Oddaj róg raz.</b> To kwadrat o polu b².' + wiel('a² − ' + c(KC, '2ab') + ' + ' + c(ZL, 'b²')),
          'Został kwadrat o boku a − b.' + wiel('(a − b)² = a² − ' + c(KC, '2ab') + ' + ' + c(ZL, 'b²')) + li(a * a + ' − ' + 2 * a * b + ' + ' + b * b + ' = ' + (a - b) * (a - b) + ' = ' + (a - b) + '²')][i];
      }
      function li(t) { return '<div style="font-size:15px;color:' + TS + '">Dla a = ' + a + ', b = ' + b + ': ' + t + '</div>'; }
      ok = true; K.r();
    }
  });

  /* ------------------------------------------------ różnica kwadratów */
  KLOCKI.def('naw-roznica', {
    opis: 'Z kwadratu a² wycięto b²; suwak przekłada dolny pasek na bok i powstaje prostokąt (a + b)(a − b).',
    domyslne: {},
    html: function (host) {
      var H = szkielet(host, '400 246', 'Różnica kwadratów jako prostokąt'), a = 5, b = 2, t = 0, ok = false, cs;
      cs = [[5, 2], [6, 1], [7, 3]].map(function (q, i) { var z = KLOCKI.ui.chip('a = ' + q[0] + ', b = ' + q[1], i === 0, function () { a = q[0]; b = q[1]; cs.forEach(function (w, j) { KLOCKI.ui.zaznacz(w, j === i); }); rys(); }); H.t.appendChild(z); return z; });
      H.s.appendChild(KLOCKI.ui.suwak('Przełóż pasek', 0, 100, 5, 0, function (v, e) { t = v / 100; e.textContent = v + '%'; if (ok) rys(); }));
      function rys() {
        var u = 330 / (a + b); u = Math.min(u, 190 / a); var A = a * u, B = b * u, D = A - B, X = (400 - A - B) / 2 + 6, Y = 30, o = '';
        o += '<rect x="' + (X + D) + '" y="' + (Y + D) + '" width="' + B + '" height="' + B + '" fill="none" style="stroke:' + ZL + '" stroke-width="2" stroke-dasharray="5 4" opacity="' + (1 - t * .75) + '"/>' + (t < .5 ? tx(X + D + B / 2, Y + D + B / 2 + 5, '−b²', ZL, 15) : '');
        o += pole(X, Y, A, D, KA, '');
        // dolny pasek (a−b) × b: środek (X+D/2, Y+D+B/2) → (X+A+B/2, Y+D/2), obrót 90°
        var x0 = X + D / 2, y0 = Y + D + B / 2, x1 = X + A + B / 2, y1 = Y + D / 2, s = Math.sin(t * Math.PI), cx = x0 + (x1 - x0) * t + s * 12, cy = y0 + (y1 - y0) * t + s * 26;
        o += '<g transform="translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') rotate(' + (-90 * t).toFixed(1) + ')">' + pole(-D / 2, -B / 2, D, B, KC, '') + '</g>';
        if (t === 0) o += tx(X + A / 2, 20, 'a', 'var(--text)', 18) + tx(X - 8, Y + A / 2 + 6, 'a', 'var(--text)', 18, 'end') + tx(X + A + 8, Y + D / 2 + 5, 'a − b', KA, 15, 'start') + tx(X + D / 2, Y + A + 19, 'a − b', KC, 15);
        if (t === 1) o += ram(X, Y, A + B, D) + tx(X + A / 2, 20, 'a', KA, 18) + tx(X + A + B / 2, 20, 'b', KC, 18) + tx(X - 6, Y + D / 2 + 5, 'a − b', 'var(--text)', 14, 'end') + tx(X + (A + B) / 2, Y + D + 24, 'szerokość a + b, wysokość a − b', TS, 14, 'middle', 400);
        H.g.innerHTML = o;
        H.w.innerHTML = t === 0 ? 'Kwadrat o boku a, z którego wycięto róg o boku b. Zostało pole <b>a² − b²</b>: ' + a * a + ' − ' + b * b + ' = <b>' + (a * a - b * b) + '</b>.<br>Przesuń suwak do końca, żeby przełożyć fioletowy pasek.' : t < 1 ? 'Przekładanie nie zmienia pola: nadal <b>' + (a * a - b * b) + '</b>.' : 'Powstał prostokąt o bokach a + b i a − b.' + wiel('a² − b² = (a + b)(a − b)') + a * a + ' − ' + b * b + ' = ' + (a + b) + ' · ' + (a - b) + ' = <b>' + (a + b) * (a - b) + '</b>';
      }
      ok = true; rys();
    }
  });

  /* ------------------------------------------------ dopełnianie do kwadratu */
  var DP = {6: {n: 'x² + 6x + ?', p: 6}, 10: {n: 'x² + 10x = 39', p: 10, r: 39}};
  KLOCKI.def('naw-dopelnij', {
    opis: 'Dopełnianie do kwadratu: x² i pasek px podzielony na dwie połowy, brakujący róg (p/2)²; w drugim przykładzie rozwiązuje równanie x² + 10x = 39.',
    domyslne: {p: 6},
    html: function (host, opc) {
      var H = szkielet(host, '400 214', 'Kwadrat x² z dwoma paskami i brakującym rogiem'), k = DP[opc.p] ? String(opc.p) : '6', K; wybor(H, DP, k, function (z) { k = z; K.od(); });
      K = kroki(H, function () { return DP[k].r ? 4 : 3; }, function (i) {
        var P = DP[k], q = P.p / 2, X = 60, Y = 26, x = 104, B = k === '6' ? 48 : 62, o = '', pol = q + 'x';
        o += pole(X, Y, x, x, KA, 'x²', 20) + tx(X + x / 2, 18, 'x', KA, 18) + tx(X - 10, Y + x / 2 + 6, 'x', KA, 18, 'end');
        if (i === 0) o += pole(X + x + 26, Y, 2 * B, x, KC, P.p + 'x', 19) + tx(X + x + 26 + B, 18, String(P.p), KC, 18) + tx(X + x + 13, Y + x / 2 + 6, '+', 'var(--text)', 20);
        else {
          o += pole(X + x, Y, B, x, KC, pol, 17) + pole(X, Y + x, x, B, KC, pol, 17) + tx(X + x + B / 2, 18, q, KC, 18) + tx(X - 10, Y + x + B / 2 + 6, q, KC, 18, 'end');
          o += i === 1 ? '<rect x="' + (X + x) + '" y="' + (Y + x) + '" width="' + B + '" height="' + B + '" fill="none" style="stroke:' + ZL + '" stroke-width="2.2" stroke-dasharray="5 4"/>' + tx(X + x + B / 2, Y + x + B / 2 + 8, '?', ZL, 22) : pole(X + x, Y + x, B, B, KB, q * q, 17);
          if (i >= 3) o += ram(X, Y, x + B, x + B) + tx(X + x + B + 14, Y + (x + B) / 2 + 6, 'x + ' + q, 'var(--text)', 18, 'start');
        }
        H.g.innerHTML = o;
        H.w.innerHTML = [P.r ? 'Kwadrat i dziesięć jego boków to razem 39. Ile wynosi bok x?' + wiel('x² + 10x = 39') : 'Kwadrat x² i prostokąt 6x. Ile trzeba dodać, żeby ułożyć z nich większy kwadrat?' + wiel('x² + 6x + ?'),
          '<b>Przetnij pasek na połowy</b> i dostaw je do dwóch boków kwadratu. Brakuje tylko rogu.' + wiel('x² + ' + c(KC, pol + ' + ' + pol)),
          '<b>Uzupełnij róg:</b> ma boki ' + q + ' i ' + q + ', czyli pole ' + q + '² = ' + q * q + '.' + (P.r ? ' Dodaję ' + q * q + ' po obu stronach.' + wiel('x² + 10x + 25 = 39 + 25 = 64') : wiel('x² + 6x + ' + c(KB, '9'))),
          P.r ? 'Duży kwadrat ma bok x + 5 i pole 64.' + wiel('(x + 5)² = 64') + 'Bok kwadratu o polu 64 to 8, więc x + 5 = 8.' : 'Duży kwadrat ma bok x + 3.' + wiel('x² + 6x + 9 = (x + 3)²'),
          wiel('x = 3') + 'Sprawdzenie: 3² + 10 · 3 = 9 + 30 = 39. Rysunek daje bok, czyli liczbę dodatnią. Równanie ma też rozwiązanie ujemne x = −13, bo (−8)² = 64.'][i];
      }); K.r();
    }
  });
})();
