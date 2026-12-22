/* KLOCKI matematyki — skąd się biorą wzory na pola i objętości.
   pole-wzory {w="rownoleglobok"}  suwak przekłada lub dokłada kawałek: równoległobok → prostokąt, trójkąt i trapez ×2 → równoległobok
   bryla-siatka {p="trojkat"}      siatka graniastosłupa: ściany boczne to jeden prostokąt obwód × H
   bryla-ostroslup                 ostrosłup czworokątny: trójkąt prostokątny H, a/2, h; pole; objętość jako 1/3 graniastosłupa */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', ZL = 'var(--c-error,#b83a45)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function L(v) { return String(Math.round(v * 100) / 100).replace('.', ','); }
  function tx(x, y, t, k, s, o) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 15) + '" font-weight="700" ' + F + ' style="fill:' + (k || 'var(--text)') + ';paint-order:stroke;stroke:' + JA + '" stroke-width="3.5" stroke-linejoin="round">' + t + '</text>'; }
  function pg(p, k, op, kr) { return '<path d="M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z" style="fill:' + k + ';fill-opacity:' + op + ';stroke:' + (kr || 'var(--text)') + '" stroke-width="1.8" stroke-linejoin="round"/>'; }
  function li(a, b, k, w, d) { return '<path d="M' + a.join(' ') + 'L' + b.join(' ') + '" style="stroke:' + k + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="5 4"' : '') + '/>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function szk(host, vb, op) { host.innerHTML = '<div class="bg-t" style="margin-bottom:6px"></div><svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + op + '"></svg><div class="bg-s"></div><div class="bg-b"></div><div class="bg-w" aria-live="polite" style="' + RAMKA + '"></div>'; return function (z) { return host.querySelector(z === 'g' ? 'svg' : '.bg-' + z); }; }
  function wyb(q, D, k, f) { var cs = Object.keys(D).map(function (z) { var c = KLOCKI.ui.chip(D[z].n, z === k, function () { cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === z); }); f(z); }); q('t').appendChild(c); return [c, z]; }); }
  function kroki(q, N, rys) { var k = 0, d = KLOCKI.ui.btn('', function () { k = k >= N ? 0 : k + 1; r(); }), w = KLOCKI.ui.btn('Wstecz', function () { if (k) { k--; r(); } }); d.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; q('b').appendChild(d); q('b').appendChild(w); function r() { d.textContent = k >= N ? 'Od początku' : 'Następny krok'; w.style.visibility = k ? 'visible' : 'hidden'; rys(k); } return {r: r, od: function () { k = 0; r(); }}; }

  var PW = {rownoleglobok: {n: 'Równoległobok'}, trojkat: {n: 'Trójkąt'}, trapez: {n: 'Trapez'}};
  KLOCKI.def('pole-wzory', {
    opis: 'Skąd wzory na pola: suwak przekłada trójkąt w równoległoboku albo dokłada obróconą kopię trójkąta lub trapezu.',
    domyslne: {w: 'rownoleglobok'},
    html: function (host, opc) {
      var q = szk(host, '400 262', 'Figura i przekładany kawałek'), k = PW[opc.w] ? opc.w : 'rownoleglobok', t = 0, ok = false; wyb(q, PW, k, function (z) { k = z; suw(); });
      function suw() { ok = false; t = 0; q('s').innerHTML = ''; q('s').appendChild(KLOCKI.ui.suwak(k === 'rownoleglobok' ? 'Przełóż kawałek' : 'Dołóż kopię', 0, 100, 5, 0, function (v, e) { t = v / 100; e.textContent = v + '%'; if (ok) rys(); })); ok = true; rys(); }
      function rys() {
        var m = 17, X = 60, Y = 176, o = '', P = function (p) { return [X + p[0] * m, Y - p[1] * m]; }, a = 8, h = 5, b = 4;
        if (k === 'rownoleglobok') {
          m = 22; X = 72; Y = 172; var dx = a * t;
          o += pg([[3, 0], [8, 0], [11, 5], [3, 5]].map(P), KA, .5) + pg([[0 + dx, 0], [3 + dx, 0], [3 + dx, 5]].map(P), KB, .6) + (t < 1 ? li(P([3, 0]), P([3, 5]), TS, 2, 1) : '') + tx(X + (t < 1 ? a / 2 : 7) * m, Y + 20, 'a = 8') + tx(X + 3 * m - (t < 1 ? -8 : 10), Y - 2.4 * m, 'h = 5', 'var(--text)', 15, t < 1 ? 'start' : 'end');
        } else {
          var fig = k === 'trojkat' ? [[0, 0], [8, 0], [3, 5]] : [[0, 0], [8, 0], [6, 5], [2, 5]], c = k === 'trojkat' ? [5.5, 2.5] : [7, 2.5], f = Math.PI * t, ob = fig.map(function (p) { var x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(f) - y * Math.sin(f), c[1] + x * Math.sin(f) + y * Math.cos(f)]; });
          if (t > 0) o += pg(ob.map(P), KB, .45); o += pg(fig.map(P), KA, .5) + li(P([3, 0]), P([3, 5]), TS, 2, 1) + tx(X + 3 * m + 6, Y - 2 * m, 'h = 5', 'var(--text)', 14, 'start') + tx(X + 4 * m, Y + 19, 'a = 8'); if (k === 'trapez') o += tx(X + 4 * m, Y - 5 * m - 7, 'b = 4');
          if (t === 1) o += k === 'trapez' ? tx(X + 10 * m, Y + 19, 'b = 4', KB) + tx(X + 8 * m, Y + 40, 'podstawa a + b = 12', TS, 14) : '';
        }
        q('g').innerHTML = o;
        q('w').innerHTML = k === 'rownoleglobok' ? (t < 1 ? 'Odetnij trójkąt wzdłuż wysokości i przesuń go na drugą stronę. Pole się nie zmienia.' : 'Powstał prostokąt o bokach a i h.' + wiel('P = a · h = 8 · 5 = 40')) : k === 'trojkat' ? (t < 1 ? 'Dołóż drugi taki sam trójkąt, obrócony o pół obrotu.' : 'Dwa trójkąty tworzą równoległobok o polu a · h. Jeden to <b>połowa</b>.' + wiel('P = a · h : 2 = 40 : 2 = 20')) : (t < 1 ? 'Dołóż drugi taki sam trapez, obrócony o pół obrotu.' : 'Dwa trapezy tworzą równoległobok o podstawie a + b. Jeden to <b>połowa</b>.' + wiel('P = (a + b) · h : 2 = 12 · 5 : 2 = 30'));
      }
      suw();
    }
  });

  var SI = {trojkat: {n: 'Podstawa: trójkąt 3, 4, 5', b: [3, 4, 5], pp: 6, j: 1, pt: '3 · 4 : 2'}, prostokat: {n: 'Podstawa: prostokąt 4 × 3', b: [3, 4, 3, 4], pp: 12, j: 1, pt: '4 · 3'}};
  KLOCKI.def('bryla-siatka', {
    opis: 'Siatka graniastosłupa prostego: ściany boczne tworzą jeden prostokąt o wymiarach obwód podstawy × wysokość.',
    domyslne: {p: 'trojkat'},
    html: function (host, opc) {
      var q = szk(host, '400 262', 'Siatka graniastosłupa'), k = SI[opc.p] ? opc.p : 'trojkat', H = 5, i0 = 0, ok = false, K; wyb(q, SI, k, function (z) { k = z; K.od(); });
      q('s').appendChild(KLOCKI.ui.suwak('Wysokość H', 2, 5, 1, H, function (v, e) { H = v; e.textContent = v + ' cm'; if (ok) rys(i0); }));
      K = kroki(q, 3, function (i) { i0 = i; rys(i); });
      function rys(i) {
        var S = SI[k], m = 22, ob = S.b.reduce(function (a, b) { return a + b; }, 0), X = (400 - ob * m) / 2 + 6, Y = 132 - H * m / 2, x = X, o = '', xb = 0;
        S.b.forEach(function (b, n) { o += pg([[x, Y], [x + b * m, Y], [x + b * m, Y + H * m], [x, Y + H * m]], KA, i === 0 || i === 1 || i === 3 ? .45 : .15) + tx(x + b * m / 2, Y + H * m / 2 + 5, b * H); if (n === S.j) xb = x; x += b * m; });
        [[Y, -1], [Y + H * m, 1]].forEach(function (z) { var y = z[0], d = z[1] * 3 * m, p = k === 'trojkat' ? [[xb, y], [xb + 4 * m, y], [xb, y + d]] : [[xb, y], [xb + 4 * m, y], [xb + 4 * m, y + d], [xb, y + d]]; o += pg(p, KB, i === 1 ? .12 : .5); if (i !== 1) o += tx(xb + (k === 'trojkat' ? 1.35 : 2) * m, y + d * (k === 'trojkat' ? .36 : .5) + 5, S.pp); });
        o += tx(X - 7, Y + H * m / 2 + 5, 'H = ' + H, TS, 13.5, 'end').replace('font-size="13.5"', X < 52 ? 'font-size="12"' : 'font-size="13.5"');
        if (i === 1) { var yy = Y + H * m + 9; o += '<path d="M' + X + ' ' + yy + 'v7H' + (X + ob * m) + 'v-7" fill="none" style="stroke:' + ZL + '" stroke-width="2.2"/>' + tx(X + ob * m / 2, yy + 26, 'obwód podstawy: ' + S.b.join(' + ') + ' = ' + ob, ZL, 14.5); }
        q('g').innerHTML = o; var pb = ob * H;
        q('w').innerHTML = ['Rozetnij pudełko i rozłóż na płasko. Niebieskie to ściany boczne, pomarańczowe to dwie jednakowe podstawy.',
          'Ściany boczne stoją obok siebie, więc tworzą <b>jeden prostokąt</b>. Jego długość to obwód podstawy.' + wiel('Pb = obwód · H = ' + ob + ' · ' + H + ' = ' + pb + ' cm²'),
          'Podstawy są dwie.' + wiel('2 · Pp = 2 · ' + S.pt + ' = ' + 2 * S.pp + ' cm²<br>Pc = ' + 2 * S.pp + ' + ' + pb + ' = ' + (2 * S.pp + pb) + ' cm²'),
          'Objętość to pole podstawy razy wysokość. Na siatce jej nie widać, bo dotyczy wnętrza.' + wiel('V = Pp · H = ' + S.pp + ' · ' + H + ' = ' + S.pp * H + ' cm³')][i];
      }
      ok = true; K.r();
    }
  });

  var OS = {a: {n: 'a = 6, H = 4', a: 6, H: 4, h: 5}, b: {n: 'a = 10, H = 12', a: 10, H: 12, h: 13}};
  KLOCKI.def('bryla-ostroslup', {
    opis: 'Ostrosłup prawidłowy czworokątny: ukryty trójkąt prostokątny z wysokością bryły i wysokością ściany, pole powierzchni i objętość jako jedna trzecia graniastosłupa.',
    domyslne: {o: 'a'},
    html: function (host, opc) {
      var q = szk(host, '400 250', 'Ostrosłup o podstawie kwadratu'), k = OS[opc.o] ? opc.o : 'a', K; wyb(q, OS, k, function (z) { k = z; K.od(); });
      K = kroki(q, 3, function (i) {
        var Z = OS[k], w = 168, hh = k === 'a' ? 128 : 160, X = 92, Y = 226, gx = 62, gy = 42, A = [X, Y], B = [X + w, Y], C = [X + w + gx, Y - gy], D = [X + gx, Y - gy], O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], S = [O[0], O[1] - hh], M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], o = '', up = function (p) { return [p[0], p[1] - hh]; };
        if (i === 3) o += pg([up(A), up(B), up(C), up(D)], TS, .06, TS) + [A, B, C, D].map(function (p) { return li(p, up(p), TS, 1.4, 1); }).join('');
        o += li(A, D, 'var(--text)', 1.6, 1) + li(D, C, 'var(--text)', 1.6, 1) + li(D, S, 'var(--text)', 1.6, 1) + pg([A, B, C, D], KB, i === 2 || i === 3 ? .4 : .2, 'none') + pg([A, B, S], KA, i === 2 ? .45 : .14) + pg([B, C, S], KA, i === 2 ? .3 : .08);
        if (i !== 2) o += (i === 1 ? pg([O, M, S], ZL, .35, ZL) : '') + li(O, S, ZL, 2.6, i !== 1) + tx(O[0] - 7, O[1] - hh / 2 + 5, 'H = ' + Z.H, ZL, 15, 'end');
        if (i === 1) o += tx((O[0] + M[0]) / 2, O[1] + 18, Z.a / 2, ZL, 15) + tx((S[0] + M[0]) / 2 + 12, (S[1] + M[1]) / 2, 'h = ' + Z.h, KC, 16, 'start');
        if (i === 2) { var N = [(A[0] + B[0]) / 2, Y]; o += li(N, S, KC, 2.6) + tx(N[0] + 8, Y - 52, 'h = ' + Z.h, KC, 15, 'start'); }
        o += tx(X + w / 2, Y + 19, 'a = ' + Z.a); q('g').innerHTML = o;
        var Pp = Z.a * Z.a, Pb = 2 * Z.a * Z.h, V = Pp * Z.H / 3;
        q('w').innerHTML = ['Ostrosłup prawidłowy czworokątny: podstawą jest kwadrat, a wierzchołek leży nad jego środkiem. Czerwona linia to wysokość bryły H.',
          '<b>Ukryty trójkąt prostokątny:</b> H, połowa boku podstawy i wysokość ściany h. Pitagoras:' + wiel('h² = ' + Z.H + '² + ' + Z.a / 2 + '² = ' + Z.h * Z.h + '<br>h = ' + Z.h),
          'Podstawa i cztery jednakowe trójkąty. W trójkącie liczy się <b>h</b>, a nie H.' + wiel('Pp = ' + Z.a + '² = ' + Pp + '<br>Pb = 4 · ' + Z.a + ' · ' + Z.h + ' : 2 = ' + Pb + '<br>Pc = ' + Pp + ' + ' + Pb + ' = ' + (Pp + Pb) + ' cm²'),
          'Graniastosłup o tej samej podstawie i wysokości mieści <b>trzy</b> takie ostrosłupy. W objętości liczy się <b>H</b>.' + wiel('V = Pp · H : 3 = ' + Pp + ' · ' + Z.H + ' : 3 = ' + L(V) + ' cm³')][i];
      }); K.r();
    }
  });
})();
