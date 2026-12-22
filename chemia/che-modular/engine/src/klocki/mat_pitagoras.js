/* KLOCKI matematyki — twierdzenie Pitagorasa (SVG). Kolory boków stałe w całej lekcji: a niebieski, b pomarańczowy, c fioletowy.
   pit-kwadraty {a="3" b="4"}  trójkąt z kwadratami na bokach, suwaki a i b, pola policzone
   pit-dowod                   cztery trójkąty w kwadracie (a+b)²: raz zostaje c², raz a² + b² (animacja tam i z powrotem)
   pit-znajdz {scena="drabina"} sześć zadań: najpierw sam znajdź trójkąt prostokątny, potem odsłoń trójkąt i rachunek
   pit-polowki {a="6"}         przekątna kwadratu i wysokość trójkąta równobocznego jako połówki figur */
(function () {
  var KA = '#2563eb', KB = '#d97706', KC = '#7c3aed', TK = {'#2563eb': 'var(--ka,#1d4ed8)', '#d97706': 'var(--kb,#b45309)', '#7c3aed': 'var(--kc,#6d28d9)'}, F = 'font-family="system-ui,sans-serif"';
  function L(v, n) { var p = Math.pow(10, n === undefined ? 1 : n); return String(Math.round(v * p) / p).replace('.', ',').replace('-', '−'); }
  function pier(n) { var c = Math.sqrt(n); return Math.abs(c - Math.round(c)) < 1e-9 ? '√' + n + ' = ' + Math.round(c) : '√' + n + ' ≈ ' + L(c); }
  function pp(P) { return P.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
  function tx(x, y, t, k, s, o) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 15) + '" font-weight="700" ' + F + ' style="fill:' + (TK[k] || k || 'var(--text)') + ';paint-order:stroke;stroke:var(--surface,#fff);stroke-width:4px;stroke-linejoin:round">' + t + '</text>'; }
  function odc(p, q, k, w, d) { return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + k + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function prosty(C, A, B, s) { // znak kąta prostego w C między CA i CB
    function u(P) { var d = Math.hypot(P[0] - C[0], P[1] - C[1]); return [(P[0] - C[0]) / d * s, (P[1] - C[1]) / d * s]; }
    var p = u(A), q = u(B); return '<path d="M' + (C[0] + p[0]) + ' ' + (C[1] + p[1]) + 'l' + q[0] + ' ' + q[1] + 'L' + (C[0] + q[0]) + ' ' + (C[1] + q[1]) + '" fill="none" style="stroke:var(--text)" stroke-width="1.8"/><circle cx="' + (C[0] + (p[0] + q[0]) * .5) + '" cy="' + (C[1] + (p[1] + q[1]) * .5) + '" r="1.8" style="fill:var(--text)"/>';
  }
  var RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function host0(host, vb, et, mw) { host.innerHTML = '<div class="pt-t"></div><svg viewBox="' + vb + '" style="display:block;width:100%;max-width:' + (mw || 560) + 'px;margin:0 auto" role="img" aria-label="' + et + '"></svg><div class="pt-s"></div><div class="pt-w" aria-live="polite" style="' + RAMKA + '"></div>'; return {t: host.querySelector('.pt-t'), g: host.querySelector('svg'), s: host.querySelector('.pt-s'), w: host.querySelector('.pt-w')}; }

  /* ---------------------------------------------------------------- kwadraty na bokach */
  KLOCKI.def('pit-kwadraty', {
    opis: 'Trójkąt prostokątny z kwadratami zbudowanymi na bokach; suwakami zmieniasz przyprostokątne, a pola przeliczają się same.',
    domyslne: {a: 3, b: 4},
    html: function (host, opc) {
      var E = host0(host, '0 0 400 340', 'Trójkąt prostokątny i trzy kwadraty', 520), a = Number(opc.a) || 3, b = Number(opc.b) || 4, ok = false;
      E.s.appendChild(KLOCKI.ui.suwak('<b style="color:' + TK[KA] + '">bok a</b>', 1, 8, 1, a, function (v, e) { a = v; e.textContent = v; if (ok) rys(); }));
      E.s.appendChild(KLOCKI.ui.suwak('<b style="color:' + TK[KB] + '">bok b</b>', 1, 8, 1, b, function (v, e) { b = v; e.textContent = v; if (ok) rys(); }));
      function rys() {
        var s = Math.min(384 / (2 * a + b), 324 / (a + 2 * b)), ox = (400 - s * (2 * a + b)) / 2 + a * s, oy = 340 - (340 - s * (a + 2 * b)) / 2 - b * s;
        var P = function (x, y) { return [ox + x * s, oy - y * s]; }, i, j, o = '';
        var kw = function (x0, y0, n, k) { var r = ''; for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var q = P(x0 + i, y0 + j + 1); r += '<rect x="' + (q[0] + .8) + '" y="' + (q[1] + .8) + '" width="' + (s - 1.6) + '" height="' + (s - 1.6) + '" rx="1.5" fill="' + k + '" opacity=".3"/>'; } return r; };
        o += kw(-a, 0, a, KA) + kw(0, -b, b, KB);
        o += '<polygon points="' + pp([P(b, 0), P(0, a), P(a, a + b), P(a + b, b)]) + '" fill="' + KC + '" opacity=".22"/>';
        o += '<polygon points="' + pp([P(0, 0), P(b, 0), P(0, a)]) + '" style="fill:var(--surface,#fff)"/>' + odc(P(0, 0), P(0, a), KA, 4) + odc(P(0, 0), P(b, 0), KB, 4) + odc(P(b, 0), P(0, a), KC, 4) + prosty(P(0, 0), P(0, a), P(b, 0), Math.min(13, s * .4));
        var A1 = P(-a / 2, a / 2), B1 = P(b / 2, -b / 2), C1 = P((a + b) / 2, (a + b) / 2);
        o += tx(A1[0], A1[1] + 6, 'a² = ' + a * a, KA, 17) + tx(B1[0], B1[1] + 6, 'b² = ' + b * b, KB, 17) + tx(C1[0], C1[1] + 6, 'c² = ' + (a * a + b * b), KC, 17);
        E.g.innerHTML = o;
        E.w.innerHTML = '<b style="color:' + TK[KA] + '">' + a * a + '</b> + <b style="color:' + TK[KB] + '">' + b * b + '</b> = <b style="color:' + TK[KC] + '">' + (a * a + b * b) + '</b>, więc c = ' + pier(a * a + b * b) + (Number.isInteger(Math.sqrt(a * a + b * b)) ? '. <b>Trójka pitagorejska:</b> wszystkie boki całkowite.' : '.');
      }
      ok = true; rys();
    }
  });

  /* ---------------------------------------------------------------- dowód przez przesuwanie */
  KLOCKI.def('pit-dowod', {
    opis: 'Dowód bez rachunków: cztery takie same trójkąty w kwadracie o boku a + b przesuwają się; puste miejsce raz jest kwadratem c², raz kwadratami a² i b².',
    domyslne: {},
    html: function (host) {
      var E = host0(host, '0 0 320 320', 'Cztery trójkąty w dużym kwadracie', 380), a = 105, b = 185, s = a + b, m = 15, u = 0, tryb = 'auto', t = 0, cz = [];
      var P = function (x, y) { return [m + x, m + s - y]; };
      [['Animacja', 'auto'], ['Ułożenie 1', 0], ['Ułożenie 2', 1]].forEach(function (q) { var c = KLOCKI.ui.chip(q[0], q[1] === tryb, function () { tryb = q[1]; if (tryb !== 'auto') { u = tryb; rys(); } else t = 0; cz.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === tryb); }); }); cz.push([c, q[1]]); E.t.appendChild(c); });
      E.t.style.marginBottom = '8px';
      function ss(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
      function rys() {
        var c = ss(u * 3), d = ss(u * 3 - 1), e = ss(u * 3 - 2), o = '<rect x="' + m + '" y="' + m + '" width="' + s + '" height="' + s + '" style="fill:var(--surface,#fff);stroke:var(--text-soft)" stroke-width="2"/>';
        var A0 = Math.max(0, 1 - u * 5), A1 = Math.max(0, u * 5 - 4), q;
        o += '<polygon points="' + pp([P(a, 0), P(s, a), P(b, s), P(0, b)]) + '" fill="' + KC + '" opacity="' + .32 * A0 + '"/>';
        o += '<polygon points="' + pp([P(0, b), P(a, b), P(a, s), P(0, s)]) + '" fill="' + KA + '" opacity="' + .32 * A1 + '"/><polygon points="' + pp([P(a, 0), P(s, 0), P(s, b), P(a, b)]) + '" fill="' + KB + '" opacity="' + .32 * A1 + '"/>';
        function troj(V, dx, dy) { var W = V.map(function (v) { return P(v[0] + dx, v[1] + dy); }); return '<polygon points="' + pp(W) + '" style="fill:var(--accent-soft,#e3eef5);stroke:var(--text)" stroke-width="1.8" stroke-linejoin="round"/>' + prosty(W[0], W[1], W[2], 11); }
        o += troj([[0, 0], [a, 0], [0, b]], 0, 0) + troj([[s, 0], [s, a], [a, 0]], 0, b * e) + troj([[0, s], [0, b], [b, s]], a * d, 0) + troj([[s, s], [b, s], [s, a]], -b * c, -a * c);
        if (A0 > .02) { q = P(s / 2, s / 2); o += '<g opacity="' + A0 + '">' + tx(q[0], q[1] + 9, 'c²', KC, 30) + '</g>'; }
        if (A1 > .02) { q = P(a / 2, b + a / 2); var r = P(a + b / 2, b / 2); o += '<g opacity="' + A1 + '">' + tx(q[0], q[1] + 9, 'a²', KA, 28) + tx(r[0], r[1] + 9, 'b²', KB, 30) + '</g>'; }
        q = P(a / 2, 0); r = P(a + b / 2, 0); o += tx(q[0], q[1] + 13, 'a', KA, 15) + tx(r[0], r[1] + 13, 'b', KB, 15);
        E.g.innerHTML = o;
        var op = u < .02 ? 1 : u > .98 ? 2 : 0;
        if (E.op !== op) { E.op = op; E.w.innerHTML = op === 1 ? 'Duży kwadrat minus cztery trójkąty: zostaje ukośny kwadrat o boku c, czyli pole <b style="color:' + TK[KC] + '">c²</b>.' : op === 2 ? 'Ten sam duży kwadrat, te same cztery trójkąty: zostają dwa kwadraty, <b style="color:' + TK[KA] + '">a²</b> i <b style="color:' + TK[KB] + '">b²</b>.' : 'Trójkąty tylko się przesuwają. Ich pole się nie zmienia, więc puste miejsce też ma stale to samo pole.'; }
      }
      rys();
      KLOCKI.ui.anim(host, function (dt) { if (tryb !== 'auto' || !dt) return; t += dt; var x = t % 14; u = x < 2.5 ? 0 : x < 6.5 ? (x - 2.5) / 4 : x < 10 ? 1 : x < 13.5 ? 1 - (x - 10) / 3.5 : 0; rys(); });
    }
  });

  function nb(t) { return t.replace(/ : /g, '\u00a0:\u00a0').replace(/(\d) (cm²|cm|m)\b/g, '$1\u00a0$2'); }   // bez łamania „10 : 2” i liczby z jednostką
  /* ---------------------------------------------------------------- znajdź trójkąt */
  function siatka(x0, y0, n, m, k) { var o = '', i; for (i = 0; i <= n; i++) o += '<line x1="' + (x0 + i * k) + '" x2="' + (x0 + i * k) + '" y1="' + y0 + '" y2="' + (y0 - m * k) + '" style="stroke:var(--border,#dfe4ea)"/>'; for (i = 0; i <= m; i++) o += '<line x1="' + x0 + '" x2="' + (x0 + n * k) + '" y1="' + (y0 - i * k) + '" y2="' + (y0 - i * k) + '" style="stroke:var(--border,#dfe4ea)"/>'; return o; }
  var LIN = 'fill="none" style="stroke:var(--text-soft,#4a5568)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  /* C = wierzchołek kąta prostego; A, B = końce przyprostokątnych; ea, eb, ec = podpisy [tekst, x, y] */
  var SC = {
    drabina: {n: 'Drabina', q: 'Drabina ma 5 m. Jej dół stoi 3 m od ściany. Jak wysoko sięga?', C: [270, 230], A: [270, 60], B: [142.5, 230], p0: tx(180, 140, '5 m', null, 16),
      rys: '<rect x="270" y="20" width="60" height="210" style="fill:var(--surface-soft,#eef1f4);stroke:var(--text-soft)" stroke-width="2"/>' + [50, 90, 130, 170, 210].map(function (y, i) { return '<path d="M270 ' + y + 'h60M' + (i % 2 ? 290 : 310) + ' ' + y + 'v-30" style="stroke:var(--border-strong,#cdd5dd)" stroke-width="1.5"/>'; }).join('') + '<path d="M40 230H360" ' + LIN + '/>' + '<g transform="translate(142.5 230) rotate(-53.1)"><path d="M0 -6H212.5M0 6H212.5" stroke="#9a6b3a" stroke-width="4" stroke-linecap="round"/>' + [20, 45, 70, 95, 120, 145, 170, 195].map(function (x) { return '<path d="M' + x + ' -6v12" stroke="#9a6b3a" stroke-width="3"/>'; }).join('') + '</g>' + tx(206, 252, '3 m', null, 16),
      ea: ['h', 256, 150], eb: ['3', 206, 222], ec: ['5 m', 178, 141], r: ['Drabina leży naprzeciw kąta prostego, więc to przeciwprostokątna: c = 5.', 'h² + 3² = 5²', 'h² = 25 − 9 = 16', 'h = 4 m']},
    ekran: {n: 'Ekran', q: 'Ekran ma szerokość 80 cm i wysokość 60 cm. Jaką ma przekątną?', C: [80, 215], A: [80, 65], B: [280, 215],
      rys: '<rect x="70" y="55" width="220" height="170" rx="8" style="fill:var(--text-soft,#4a5568)"/><rect x="80" y="65" width="200" height="150" fill="#dbeafe"/><path d="M150 225h60l12 18h-84z" style="fill:var(--text-soft,#4a5568)"/>' + tx(180, 44, '80 cm', null, 16) + tx(328, 146, '60 cm', null, 16),
      ea: ['60', 100, 146], eb: ['80', 180, 206], ec: ['d', 192, 132], r: ['Szerokość i wysokość spotykają się pod kątem prostym: to przyprostokątne.', 'd² = 80² + 60²', 'd² = 6400 + 3600 = 10 000', 'd = 100 cm']},
    rownoramienny: {n: 'Trójkąt równoramienny', q: 'Ramiona mają po 13 cm, podstawa 10 cm. Oblicz pole trójkąta.', C: [200, 235], A: [200, 43], B: [280, 235],
      rys: '<path d="M120 235L200 43L280 235Z" ' + LIN + '/>' + tx(136, 138, '13', null, 16) + tx(264, 138, '13', null, 16) + tx(200, 256, '10', null, 16),
      ea: ['h', 188, 160], eb: ['5', 240, 228], ec: ['13', 264, 138], r: ['Wysokość dzieli podstawę na połowy: 10 : 2 = 5. To najczęstsze miejsce pomyłki.', 'h² + 5² = 13²', 'h² = 169 − 25 = 144, h = 12 cm', 'P = 10 · 12 : 2 = 60 cm²']},
    romb: {n: 'Romb', q: 'Przekątne rombu mają 16 cm i 12 cm. Oblicz jego obwód.', C: [200, 138], A: [200, 48], B: [320, 138],
      rys: '<path d="M80 138L200 48L320 138L200 228Z" ' + LIN + '/><path d="M80 138H320M200 48V228" style="stroke:var(--text-muted,#7f8da0)" stroke-width="1.8" stroke-dasharray="6 5"/>' + tx(128, 131, '16', null, 16) + tx(186, 190, '12', null, 16),
      ea: ['6', 188, 98], eb: ['8', 256, 155], ec: ['x', 272, 88], r: ['Przekątne rombu są prostopadłe i dzielą się na połowy: 16 : 2 = 8, 12 : 2 = 6.', 'x² = 6² + 8² = 36 + 64 = 100', 'x = 10 cm', 'Obwód: 4 · 10 = 40 cm']},
    punkty: {n: 'Punkty w układzie', q: 'Oblicz długość odcinka AB, gdy A = (1, 1), B = (5, 4).', C: [285, 195], A: [285, 75], B: [125, 195],
      rys: siatka(85, 235, 6, 5, 40) + '<path d="M65 235H338M85 252V22M331 229l8 6-8 6M79 29l6-8 6 8" ' + LIN + '/>' + [1, 2, 3, 4, 5, 6].map(function (i) { return '<text x="' + (85 + i * 40) + '" y="252" text-anchor="middle" font-size="12" ' + F + ' style="fill:var(--text-soft)">' + i + '</text>'; }).join('') + [1, 2, 3, 4, 5].map(function (i) { return '<text x="74" y="' + (239 - i * 40) + '" text-anchor="middle" font-size="12" ' + F + ' style="fill:var(--text-soft)">' + i + '</text>'; }).join('') + '<path d="M125 195L285 75" ' + LIN + '/><circle cx="125" cy="195" r="5" style="fill:var(--text)"/><circle cx="285" cy="75" r="5" style="fill:var(--text)"/>' + tx(110, 188, 'A', null, 16) + tx(300, 70, 'B', null, 16),
      ea: ['3', 300, 140], eb: ['4', 205, 214], ec: ['|AB|', 184, 126], r: ['Idź po kratkach: w prawo 5 − 1 = 4, w górę 4 − 1 = 3.', '|AB|² = 4² + 3² = 16 + 9 = 25', '|AB| = 5']},
    ostroslup: {n: 'Ostrosłup', q: 'Ostrosłup prawidłowy czworokątny: krawędź podstawy 10 cm, wysokość ściany bocznej 12 cm. Oblicz krawędź boczną.', C: [187, 232], A: [212, 34], B: [262, 232],
      rys: '<path d="M112 232H262L312 176H162Z" style="fill:var(--surface-soft,#f1f4f6)"/><path d="M112 232L162 176H312M162 176L212 34" fill="none" style="stroke:var(--text-muted,#7f8da0)" stroke-width="1.8" stroke-dasharray="6 5"/><path d="M112 232H262L312 176L212 34L112 232M262 232L212 34" ' + LIN + '/><path d="M187 232L212 34" style="stroke:var(--text-soft)" stroke-width="2" stroke-dasharray="3 4"/>' + tx(146, 252, '10', null, 16) + tx(182, 150, '12', null, 16),
      ea: ['12', 182, 150], eb: ['5', 226, 224], ec: ['k', 250, 138], r: ['Ściana boczna to trójkąt równoramienny. Jej wysokość trafia w środek krawędzi podstawy: 10 : 2 = 5.', 'k² = 12² + 5² = 144 + 25 = 169', 'k = 13 cm']}
  };
  KLOCKI.def('pit-znajdz', {
    opis: 'Sześć sytuacji zadaniowych (drabina, ekran, trójkąt równoramienny, romb, punkty w układzie, ostrosłup): znajdź trójkąt prostokątny, odsłoń go, potem odsłoń rachunek.',
    domyslne: {scena: 'drabina'},
    html: function (host, opc) {
      var E = host0(host, '0 0 400 262', 'Rysunek do zadania', 520), k = SC[opc.scena] ? opc.scena : 'drabina', krok = 0, cz = [];
      E.t.style.marginBottom = '8px';
      Object.keys(SC).forEach(function (q) { var c = KLOCKI.ui.chip(SC[q].n, q === k, function () { k = q; krok = 0; rys(); }); cz.push([c, q]); E.t.appendChild(c); });
      var pyt = document.createElement('p'); pyt.style.cssText = 'margin:8px 0 6px;font-weight:600'; E.t.appendChild(pyt);
      var b = KLOCKI.ui.btn('', function () { krok = krok === 2 ? 0 : krok + 1; rys(); }); b.style.cssText += ';font-weight:700;padding:9px 16px;background:var(--accent);color:var(--bg,#fff);border-color:var(--accent);margin-top:8px'; E.s.appendChild(b);
      function rys() {
        var S = SC[k], o = S.rys; cz.forEach(function (c) { KLOCKI.ui.zaznacz(c[0], c[1] === k); }); pyt.textContent = nb(S.q);
        if (!krok) o += S.p0 || ''; else o += '<polygon points="' + pp([S.C, S.A, S.B]) + '" fill="#fbbf24" opacity=".28"/>' + odc(S.C, S.A, KA, 5) + odc(S.C, S.B, KB, 5) + odc(S.A, S.B, KC, 5) + prosty(S.C, S.A, S.B, 14) + tx(S.ea[1], S.ea[2], S.ea[0], KA, 19) + tx(S.eb[1], S.eb[2], S.eb[0], KB, 19) + tx(S.ec[1], S.ec[2], S.ec[0], KC, 19);
        E.g.innerHTML = o; b.textContent = ['Pokaż trójkąt prostokątny', 'Pokaż rachunek', 'Zakryj'][krok];
        E.w.innerHTML = krok === 0 ? 'Zanim klikniesz: gdzie jest kąt prosty i który bok leży naprzeciw niego?' : krok === 1 ? '<b>' + nb(S.r[0]) + '</b><br>Zapisz równanie i policz sam, dopiero potem odsłoń rachunek.' : S.r.map(nb).map(function (x, i) { return i === 0 ? x : '<div style="font-size:17px' + (i === S.r.length - 1 ? ';font-weight:700' : '') + '">' + x + '</div>'; }).join('');
      }
      rys();
    }
  });

  /* ---------------------------------------------------------------- połówki */
  KLOCKI.def('pit-polowki', {
    opis: 'Przekątna kwadratu i wysokość trójkąta równobocznego: obie figury są przecięte na dwa trójkąty prostokątne; suwak zmienia bok a.',
    domyslne: {a: 6},
    html: function (host, opc) {
      var E = host0(host, '0 0 400 214', 'Kwadrat z przekątną i trójkąt równoboczny z wysokością', 560), a = Number(opc.a) || 6, ok = false;
      E.s.appendChild(KLOCKI.ui.suwak('bok a', 2, 12, 2, a, function (v, e) { a = v; e.textContent = v; if (ok) rys(); }));
      var hy = 180 - 140 * Math.sqrt(3) / 2 * 1.06;
      E.g.innerHTML = '<rect x="24" y="40" width="140" height="140" ' + LIN + '/><polygon points="24,180 164,180 164,40" fill="#fbbf24" opacity=".28"/>' + odc([24, 180], [164, 180], KB, 4) + odc([164, 180], [164, 40], KA, 4) + odc([24, 180], [164, 40], KC, 5) + prosty([164, 180], [164, 40], [24, 180], 13) + '<path d="M228 180L302.2 51.5L376.4 180Z" ' + LIN + '/><polygon points="302.2,180 376.4,180 302.2,51.5" fill="#fbbf24" opacity=".28"/>' + odc([302.2, 180], [376.4, 180], KB, 4) + odc([302.2, 180], [302.2, 51.5], KA, 5) + odc([376.4, 180], [302.2, 51.5], KC, 4) + prosty([302.2, 180], [302.2, 51.5], [376.4, 180], 13) + '<g class="pt-l"></g>';
      function rys() {
        E.g.querySelector('.pt-l').innerHTML = tx(94, 202, 'a = ' + a, KB, 15) + tx(182, 116, 'a', KA, 16) + tx(84, 104, 'd', KC, 19) + tx(339, 202, 'a : 2 = ' + a / 2, KB, 15) + tx(290, 130, 'h', KA, 19) + tx(356, 112, 'a', KC, 16) + tx(94, 26, 'kwadrat', null, 14) + tx(302, 36, 'trójkąt równoboczny', null, 14);
        E.w.innerHTML = '<div><b>Kwadrat:</b> d² = ' + a + '² + ' + a + '² = 2 · ' + a * a + ', więc <b style="color:' + TK[KC] + '">d = ' + a + '√2 ≈ ' + L(a * Math.SQRT2) + '</b></div><div><b>Trójkąt:</b> h² = ' + a + '² − ' + a / 2 + '² = ' + a * a + ' − ' + a * a / 4 + ' = ' + a * a * 3 / 4 + ', więc <b style="color:' + TK[KA] + '">h = ' + (a / 2 === 1 ? '' : a / 2) + '√3 ≈ ' + L(a * Math.sqrt(3) / 2) + '</b></div>';
      }
      ok = true; rys();
    }
  });
  KLOCKI.pit = SC;   // do testów
})();
