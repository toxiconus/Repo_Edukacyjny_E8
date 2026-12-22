/* KLOCKI geometrii na płaszczyźnie.
   kat-rownolegle  pary kątów przy prostych równoległych {p: wi|pr|od|na}
   kat-trojkat     trzy rogi trójkąta złożone w kąt półpełny
   kat-wielokat    wielokąt podzielony na trójkąty {n}
   wsp-odcinek     odcinek w układzie współrzędnych: długość i środek */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', ZL = 'var(--c-error,#b83a45)', OK = 'var(--c-basic,#2e7d4f)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var GOR = '⁰¹²³⁴⁵⁶⁷⁸⁹'; function g(n) { return String(n).split('').map(function (c) { return GOR[c]; }).join(''); }
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p) / p).replace('.', ','); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14.5) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function szk(host, vb, op) { host.innerHTML = '<div class="ml-t" style="margin-bottom:6px"></div>' + (vb ? '<svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + op + '"></svg>' : '<div class="ml-g"></div>') + '<div class="ml-s"></div><div class="ml-b"></div><div class="ml-w" aria-live="polite" style="' + RAMKA + '"></div>'; return function (z) { return host.querySelector(z === 'svg' ? 'svg' : '.ml-' + z); }; }
  function wyb(q, D, k, f) { var cs = Object.keys(D).map(function (z) { var c = KLOCKI.ui.chip(D[z].n, z === k, function () { cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === z); }); f(z); }); q('t').appendChild(c); return [c, z]; }); }
  function gl(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }

  function ra(d) { return d * Math.PI / 180; }
  function S(v) { return String(Math.round(v)) + '°'; }
  /* wycinek kąta: środek, promień, kąty w stopniach (matematycznie, przeciwnie do zegara) */
  function wyc(x, y, r, a, b, k, op) { var A = ra(a), B = ra(b); return '<path d="M' + x + ' ' + y + 'L' + (x + r * Math.cos(A)).toFixed(1) + ' ' + (y - r * Math.sin(A)).toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 0 ' + (x + r * Math.cos(B)).toFixed(1) + ' ' + (y - r * Math.sin(B)).toFixed(1) + 'Z" style="fill:' + k + ';stroke:' + k + '" fill-opacity="' + (op || .32) + '" stroke-width="1.5"/>'; }
  function et(x, y, r, a, b, t, k, s) { var m = ra((a + b) / 2); return tx((x + r * Math.cos(m)).toFixed(1), (y - r * Math.sin(m) + 5).toFixed(1), t, k, s || 14); }
  function od(x, y, X, Y, k, w, d) { return '<line x1="' + x + '" y1="' + y + '" x2="' + X + '" y2="' + Y + '" style="stroke:' + (k || 'var(--text)') + '" stroke-width="' + (w || 2.2) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }

  /* ---------------- kąty przy prostych równoległych */
  var PAR = {
    wi: {n: 'wierzchołkowe', p: [[0, 0], [0, 2]], r: 1, t: 'Leżą naprzeciw siebie przy jednym przecięciu.'},
    pr: {n: 'przyległe', p: [[0, 0], [0, 1]], r: 0, t: 'Razem tworzą linię prostą, czyli kąt półpełny.'},
    od: {n: 'odpowiadające', p: [[0, 0], [1, 0]], r: 1, t: 'Leżą w tym samym miejscu przy obu przecięciach. Przesuń górną prostą na dolną, a kąt trafi na kąt.'},
    na: {n: 'naprzemianległe', p: [[0, 2], [1, 0]], r: 1, t: 'Leżą między prostymi, po dwóch stronach siecznej. Układają się jak w literze Z.'}
  };
  KLOCKI.def('kat-rownolegle', {
    opis: 'Dwie proste równoległe przecięte trzecią: pary kątów i ich miary.', domyslne: {p: 'od'},
    html: function (host, opc) {
      var q = szk(host, '400 236', 'Dwie proste równoległe i sieczna'), k = PAR[opc.p] ? opc.p : 'od', a = 60, ok = false;
      wyb(q, PAR, k, function (z) { k = z; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Kąt α', 30, 150, 5, a, function (v, e) { a = v; e.textContent = v + '°'; if (ok) rys(); }));
      function rys() {
        var Y = [68, 172], c = 1 / Math.tan(ra(a)), X = [200 + 52 * c, 200 - 52 * c], o = '', P = PAR[k], m = [[0, a], [a, 180], [180, 180 + a], [180 + a, 360]];
        P.p.forEach(function (z, i) { var w = m[z[1]], kol = i ? KB : KA; o += wyc(X[z[0]], Y[z[0]], 34, w[0], w[1], kol) + et(X[z[0]], Y[z[0]], 54, w[0], w[1], S(w[1] - w[0]), kol, 15); });
        o += od(20, Y[0], 380, Y[0]) + od(20, Y[1], 380, Y[1]) + od(X[0] + 56 * c, 12, X[1] - 56 * c, 228);
        q('svg').innerHTML = o;
        q('w').innerHTML = '<b>Kąty ' + P.n + '.</b> ' + P.t + wiel(P.r ? '<span style="color:' + KA + '">' + (k === 'na' ? a : a) + '°</span> = <span style="color:' + KB + '">' + a + '°</span>' : '<span style="color:' + KA + '">' + a + '°</span> + <span style="color:' + KB + '">' + (180 - a) + '°</span> = 180°');
      }
      ok = true; rys();
    }
  });
  /* ---------------- suma kątów trójkąta */
  KLOCKI.def('kat-trojkat', {
    opis: 'Trzy rogi trójkąta oderwane i złożone przy jednej prostej: suma kątów 180°.', domyslne: {},
    html: function (host) {
      var q = szk(host, '400 262', 'Trójkąt i jego trzy kąty złożone przy prostej'), a = 70, b = 50, z = false, ok = false;
      q('s').appendChild(KLOCKI.ui.suwak('Kąt α', 25, 100, 5, a, function (v, e) { a = v; e.textContent = v + '°'; if (ok) rys(); }));
      q('s').appendChild(KLOCKI.ui.suwak('Kąt β', 25, 70, 5, b, function (v, e) { b = v; e.textContent = v + '°'; if (ok) rys(); }));
      var bt = gl(KLOCKI.ui.btn('', function () { z = !z; rys(); })); q('b').appendChild(bt);
      function rys() {
        var c = 180 - a - b, H = 128, d = 1 / Math.tan(ra(a)) + 1 / Math.tan(ra(b)), h = Math.min(H, 250 / d), w = h * d, x = 200 - w / 2, y = 146, X = x + w, tx0 = x + h / Math.tan(ra(a)), ty = y - h, o = '';
        o += wyc(x, y, 30, 0, a, KA, z ? .08 : .4) + wyc(X, y, 30, 180 - b, 180, KB, z ? .08 : .4) + wyc(tx0, ty, 26, 180 + a, 360 - b, KC, z ? .08 : .4);
        o += '<path d="M' + x + ' ' + y + 'H' + X + 'L' + tx0 + ' ' + ty + 'Z" fill="none" style="stroke:var(--text)" stroke-width="2.4" stroke-linejoin="round"/>';
        o += tx(x - 16, y + 5, 'α', KA, 17) + tx(X + 16, y + 5, 'β', KB, 17) + tx(tx0, ty - 7, 'γ', KC, 17);
        o += od(60, 246, 340, 246);
        if (z) o += wyc(200, 246, 60, 0, a, KA, .4) + wyc(200, 246, 60, a, a + c, KC, .4) + wyc(200, 246, 60, a + c, 180, KB, .4) + et(200, 246, 78, 0, a, a + '°', KA) + et(200, 246, 76, a, a + c, c + '°', KC) + et(200, 246, 78, a + c, 180, b + '°', KB); else o += tx(200, 226, 'Tu złożysz oderwane rogi', TS, 13.5, 'middle', 500);
        q('svg').innerHTML = o; bt.textContent = z ? 'Oddaj rogi trójkątowi' : 'Oderwij i złóż rogi';
        q('w').innerHTML = (z ? 'Trzy rogi ułożyły się w linię prostą, czyli w kąt półpełny.' : 'Zgadnij, co powstanie, gdy oderwiesz trzy rogi i złożysz je obok siebie.') + (z ? wiel('<span style="color:' + KA + '">' + a + '°</span> + <span style="color:' + KB + '">' + b + '°</span> + <span style="color:' + KC + '">' + c + '°</span> = 180°') : '');
      }
      ok = true; rys();
    }
  });
  /* ---------------- suma kątów wielokąta */
  KLOCKI.def('kat-wielokat', {
    opis: 'Wielokąt foremny podzielony przekątnymi z jednego wierzchołka na trójkąty: suma kątów.', domyslne: {n: '5'},
    html: function (host, opc) {
      var q = szk(host, '400 236', 'Wielokąt podzielony na trójkąty'), n = +opc.n || 5, ok = false;
      q('s').appendChild(KLOCKI.ui.suwak('Liczba boków', 3, 10, 1, n, function (v, e) { n = v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var P = [], i, o = '', K3 = [KA, KB, KC];
        for (i = 0; i < n; i++) { var t = ra(-90 + (n % 2 ? 0 : 180 / n) + i * 360 / n); P.push([200 + 102 * Math.cos(t), (n === 3 ? 135 : 118) + 102 * Math.sin(t)]); }
        for (i = 1; i < n - 1; i++) { var A = P[0], B = P[i], C = P[i + 1]; o += '<path d="M' + A + 'L' + B + 'L' + C + 'Z" style="fill:' + K3[(i - 1) % 3] + ';stroke:' + K3[(i - 1) % 3] + '" fill-opacity=".2" stroke-width="1.4" stroke-dasharray="5 4"/>' + tx(((A[0] + 1.6 * B[0] + 1.6 * C[0]) / 4.2).toFixed(1), ((A[1] + 1.6 * B[1] + 1.6 * C[1]) / 4.2 + 5).toFixed(1), String(i), K3[(i - 1) % 3], 15); }
        o += '<path d="M' + P.join('L') + 'Z" fill="none" style="stroke:var(--text)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="' + P[0][0] + '" cy="' + P[0][1] + '" r="5" style="fill:var(--text)"/>';
        q('svg').innerHTML = o; var sm = (n - 2) * 180;
        q('w').innerHTML = 'Z jednego wierzchołka ' + (n === 3 ? 'nie da się poprowadzić przekątnej: to już jest trójkąt.' : 'wychodzi ' + (n - 3) + (n === 4 ? ' przekątna' : n < 8 ? ' przekątne' : ' przekątnych') + ', więc trójkątów jest <b>' + (n - 2) + '</b>, o dwa mniej niż boków.') + wiel('(' + n + ' − 2) · 180° = ' + sm + '°') + 'Każdy kąt wielokąta foremnego: ' + sm + '° : ' + n + ' = <b>' + (n === 7 ? '≈ ' : '') + L(sm / n, 1) + '°</b>';
      }
      ok = true; rys();
    }
  });
  /* ---------------- odcinek w układzie współrzędnych */
  KLOCKI.def('wsp-odcinek', {
    opis: 'Dwa punkty w układzie współrzędnych: przesunięcie, długość z Pitagorasa i środek odcinka.', domyslne: {},
    html: function (host) {
      var q = szk(host, '400 330', 'Układ współrzędnych z odcinkiem AB'), p = [-3, -1, 5, 5], ok = false, u = 25, N = ['A: x', 'A: y', 'B: x', 'B: y'];
      p.forEach(function (z, i) { q('s').appendChild(KLOCKI.ui.suwak(N[i], i % 2 ? -5 : -6, i % 2 ? 5 : 6, 1, z, function (v, e) { p[i] = v; e.textContent = String(v).replace('-', '−'); if (ok) rys(); })); });
      function X(v) { return 200 + v * u; } function Y(v) { return 165 - v * u; } function M(v) { return L(v, 1).replace('-', '−'); } function naw(v) { return v < 0 ? '(' + M(v) + ')' : M(v); }
      function rys() {
        var o = '', i, dx = p[2] - p[0], dy = p[3] - p[1], s = [(p[0] + p[2]) / 2, (p[1] + p[3]) / 2], d2 = dx * dx + dy * dy, r = Math.sqrt(d2), c = r === Math.round(r);
        for (i = -7; i <= 7; i++) o += '<path d="M' + X(i) + ' 15V315" style="stroke:var(--border,#d8dee6)" stroke-width="1"/>'; for (i = -6; i <= 6; i++) o += '<path d="M25 ' + Y(i) + 'H375" style="stroke:var(--border,#d8dee6)" stroke-width="1"/>';
        o += '<path d="M20 165H384m-8 -5l8 5l-8 5M200 322V8m-5 8l5 -8l5 8" fill="none" style="stroke:var(--text)" stroke-width="1.8"/>' + tx(390, 160, 'x', 0, 14) + tx(212, 14, 'y', 0, 14) + tx(X(1), 180, '1', TS, 12) + tx(191, Y(1) + 4, '1', TS, 12);
        if (dx && dy) o += od(X(p[0]), Y(p[1]), X(p[2]), Y(p[1]), KA, 2.6, '6 4') + od(X(p[2]), Y(p[1]), X(p[2]), Y(p[3]), KB, 2.6, '6 4') + tx((X(p[0]) + X(p[2])) / 2, Y(p[1]) + (dy > 0 ? 18 : -8), String(Math.abs(dx)), KA, 15) + tx(X(p[2]) + (dx > 0 ? 13 : -13), (Y(p[1]) + Y(p[3])) / 2 + 5, String(Math.abs(dy)), KB, 15);
        o += od(X(p[0]), Y(p[1]), X(p[2]), Y(p[3]), 'var(--text)', 3) + '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5.5" style="fill:var(--text)"/><circle cx="' + X(p[2]) + '" cy="' + Y(p[3]) + '" r="5.5" style="fill:var(--text)"/>' + '<circle cx="' + X(s[0]) + '" cy="' + Y(s[1]) + '" r="5.5" style="fill:' + KC + '"/>';
        o += tx(X(p[0]) + (dx > 0 ? -13 : 13), Y(p[1]) - 6, 'A', 0, 16) + tx(X(p[2]) + (dx > 0 ? 13 : -13), Y(p[3]) - 6, 'B', 0, 16) + tx(X(s[0]) - 12, Y(s[1]) - 8, 'S', KC, 16);
        q('svg').innerHTML = o;
        q('w').innerHTML = '<div>A = (' + M(p[0]) + ', ' + M(p[1]) + '), B = (' + M(p[2]) + ', ' + M(p[3]) + ')</div><div>W poziomie <b style="color:' + KA + '">' + Math.abs(dx) + '</b>, w pionie <b style="color:' + KB + '">' + Math.abs(dy) + '</b>.</div><div><b>Długość:</b> |AB|² = ' + Math.abs(dx) + '² + ' + Math.abs(dy) + '² = ' + d2 + ', więc |AB| = <b>' + (c ? r : '√' + d2 + ' ≈ ' + L(r, 1)) + '</b></div><div><b style="color:' + KC + '">Środek:</b> S = ((' + M(p[0]) + ' + ' + naw(p[2]) + ') : 2, (' + M(p[1]) + ' + ' + naw(p[3]) + ') : 2) = <b>(' + M(s[0]) + '; ' + M(s[1]) + ')</b></div>';
      }
      ok = true; rys();
    }
  });
})();
