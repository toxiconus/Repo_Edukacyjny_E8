/* KLOCKI matematyki — procenty (SVG). Całość niebieska (--ka), część pomarańczowa (--kb), wynik zmian fioletowy (--kc).
   proc-setka {tryb="czesc|procent|calosc" w="240" p="15"}  sto kratek + podwójny pasek (liczby nad, procenty pod): trzy typy zadań
   proc-zmiany {start="200" z1="20" z2="-20"}               dwie zmiany po kolei: druga liczy się od nowej wartości
   proc-punkty {a="20" b="25"}                              punkty procentowe a procenty */
(function () {
  var F = 'font-family="system-ui,sans-serif"', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', TS = 'var(--text-soft,#4a5568)';
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p + 1e-9) / p).replace('.', ',').replace('-', '−'); }
  function rowne(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return Math.abs(v * p - Math.round(v * p)) < 1e-6; }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function pr(x, y, w, h, k, op, r) { return '<rect x="' + x + '" y="' + y + '" width="' + Math.max(0, w) + '" height="' + h + '" rx="' + (r || 0) + '" style="fill:' + k + '" opacity="' + (op === undefined ? 1 : op) + '"/>'; }
  function host0(host, vb, et) { host.innerHTML = '<div class="pc-t" style="margin-bottom:8px"></div><svg viewBox="' + vb + '" style="display:block;width:100%;max-width:560px;margin:0 auto" role="img" aria-label="' + et + '"></svg><div class="pc-s"></div><div class="pc-w" aria-live="polite" style="' + RAMKA + '"></div>'; return {t: host.querySelector('.pc-t'), g: host.querySelector('svg'), s: host.querySelector('.pc-s'), w: host.querySelector('.pc-w')}; }
  function suw(box, et, mn, mx, st, v, f) { var l = KLOCKI.ui.suwak(et, mn, mx, st, v, f); box.appendChild(l); return l; }

  KLOCKI.def('proc-setka', {
    opis: 'Sto kratek jako całość i podwójny pasek liczby–procenty; trzy tryby: procent z liczby, jaki to procent, szukam całości.',
    domyslne: {tryb: 'czesc', w: 240, p: 15},
    html: function (host, opc) {
      var E = host0(host, '0 0 400 214', 'Sto kratek i podwójny pasek'), W = Number(opc.w) || 240, p = Number(opc.p) || 15, tr = opc.tryb, cz = [], ok = false;
      [['Procent z liczby', 'czesc'], ['Jaki to procent?', 'procent'], ['Szukam całości', 'calosc']].forEach(function (q) { var c = KLOCKI.ui.chip(q[0], q[1] === tr, function () { tr = q[1]; cz.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === tr); }); rys(); }); cz.push([c, q[1]]); E.t.appendChild(c); });
      suw(E.s, 'Całość', 20, 500, 20, W, function (v, e) { W = v; e.textContent = v; if (ok) rys(); });
      suw(E.s, 'Procent', 1, 100, 1, p, function (v, e) { p = v; e.textContent = v + '%'; if (ok) rys(); });
      function rys() {
        var cd = W * p / 100, o = '', i, k = 12.4, b1 = 158, x0 = 152, sz = 232, xp = x0 + sz * p / 100;
        for (i = 0; i < 100; i++) o += pr(8 + (i % 10) * k, 22 + (9 - Math.floor(i / 10)) * k, k - 1.6, k - 1.6, i < p ? KB : KA, i < p ? .85 : .16, 1.5);
        o += tx(8 + 5 * k, 164, '1 kratka = 1% = ' + (rowne(W / 100) ? '' : '≈ ') + L(W / 100), TS, 12.5, 'middle', 400);
        var py = tr === 'procent', pc = tr === 'calosc', pd = tr === 'czesc';
        o += pr(x0, 74, sz, 34, KA, .18, 4) + pr(x0, 74, xp - x0, 34, KB, .8, 4) + '<path d="M' + xp + ' 64V118M' + x0 + ' 68V114M' + (x0 + sz) + ' 68V114" style="stroke:var(--text)" stroke-width="2"/>';
        var ax = Math.max(x0 + 26, Math.min(x0 + sz - 62, xp));
        o += (p > 17 ? tx(x0 - 2, 56, '0', TS, 13, 'start') + tx(x0 - 2, 134, '0%', TS, 13, 'start') : '') + tx(ax, 56, pd ? '?' : L(cd), KB, pd ? 22 : 17) + tx(x0 + sz, 56, pc ? '?' : W, KA, pc ? 22 : 17, 'end');
        o += tx(ax, 136, py ? '?' : p + '%', KB, py ? 22 : 17) + tx(x0 + sz, 136, '100%', KA, 17, 'end') + tx(x0 + sz / 2, 26, 'liczby', TS, 12.5, 'middle', 400) + tx(x0 + sz / 2, 164, 'procenty', TS, 12.5, 'middle', 400);
        o += tx(200, 200, pd ? 'całość znam, części szukam' : py ? 'znam część i całość, szukam procentu' : 'część znam, całości szukam', 'var(--text)', 15);
        E.g.innerHTML = o;
        var u = L(p / 100);
        E.w.innerHTML = pd ? '<b>' + p + '% z liczby ' + W + '</b><br>' + p + '% = ' + u + ', więc ' + u + ' · ' + W + ' = <b style="color:' + KB + '">' + L(cd) + '</b>' + '<br>Kratkami: 1% to ' + L(W / 100) + ', a ' + p + ' razy tyle to ' + L(cd) + '.' :
          py ? '<b>Jakim procentem liczby ' + W + ' jest ' + L(cd) + '?</b><br>' + L(cd) + ' : ' + W + ' = ' + u + ' = <b style="color:' + KB + '">' + p + '%</b><br>Część dzielisz przez całość, nigdy odwrotnie.' :
            '<b>' + p + '% pewnej liczby to ' + L(cd) + '. Jaka to liczba?</b><br>' + L(cd) + ' : ' + u + ' = <b style="color:' + KA + '">' + W + '</b><br>Kratkami: 1% to ' + L(cd) + ' : ' + p + ' = ' + L(W / 100) + ', a 100% to ' + W + '.';
      }
      ok = true; rys();
    }
  });

  KLOCKI.def('proc-zmiany', {
    opis: 'Cena po dwóch zmianach procentowych: trzy słupki, mnożniki i wynik końcowy w procentach ceny początkowej.',
    domyslne: {start: 200, z1: 20, z2: -20},
    html: function (host, opc) {
      var E = host0(host, '0 0 400 232', 'Trzy słupki: cena początkowa, po pierwszej i po drugiej zmianie'), C = Number(opc.start) || 200, a = Number(opc.z1), b = Number(opc.z2), ok = false;
      function zn(v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%'; }
      suw(E.s, 'Zmiana 1', -50, 50, 5, a, function (v, e) { a = v; e.textContent = zn(v); if (ok) rys(); });
      suw(E.s, 'Zmiana 2', -50, 50, 5, b, function (v, e) { b = v; e.textContent = zn(v); if (ok) rys(); });
      [['+20, potem −20', 20, -20], ['−20, potem +25', -20, 25], ['−30, potem −20', -30, -20]].forEach(function (q) { E.t.appendChild(KLOCKI.ui.btn(q[0], function () { var i = E.s.querySelectorAll('input'); i[0].value = q[1]; i[1].value = q[2]; i.forEach(function (x) { x.dispatchEvent(new Event('input')); }); })); });
      function rys() {
        var v1 = C * (1 + a / 100), v2 = v1 * (1 + b / 100), sk = 150 / Math.max(C, v1, v2), B = 196, o = '', X = [30, 166, 302], V = [C, v1, v2], K = [KA, KB, KC], y0 = B - C * sk;
        o += '<path d="M10 ' + y0 + 'H390" style="stroke:' + KA + '" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M10 ' + B + 'H390" style="stroke:' + TS + '" stroke-width="1.5"/>';
        V.forEach(function (v, i) { var h = v * sk; o += pr(X[i], B - h, 68, h, K[i], .78, 3) + tx(X[i] + 34, B - h - 8, L(v) + ' zł', K[i], 16) + tx(X[i] + 34, B + 20, ['na początku', 'po zmianie 1', 'po zmianie 2'][i], TS, 13, 'middle', 400); });
        [[a, 132], [b, 268]].forEach(function (q) { o += '<path d="M' + (q[1] - 28) + ' 176h50m-8-6l8 6-8 6" fill="none" style="stroke:var(--text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' + tx(q[1], 164, '· ' + L(1 + q[0] / 100), 'var(--text)', 14.5); });
        E.g.innerHTML = o;
        var r = v2 / C * 100 - 100, s = a + b, m = (1 + a / 100) * (1 + b / 100);
        E.w.innerHTML = '<div>' + C + ' · ' + L(1 + a / 100) + ' = ' + L(v1) + ' zł, potem ' + L(v1) + ' · ' + L(1 + b / 100) + ' = <b>' + L(v2) + ' zł</b></div><div>Razem mnożnik ' + L(1 + a / 100) + ' · ' + L(1 + b / 100) + ' = ' + L(m, 4) + ', czyli zmiana o <b style="color:' + KC + '">' + (Math.abs(r) < 1e-9 ? '0%' : (r > 0 ? '+' : '−') + L(Math.abs(r)) + '%') + '</b>.</div>' +
          (Math.abs(r - s) > 1e-9 ? '<div style="color:var(--c-error,#b83a45)">Samo dodanie procentów dałoby ' + zn(s) + (s === 0 ? ', czyli brak zmiany' : '') + ': to błąd, bo zmiana 2 liczy się od ' + L(v1) + ' zł, a nie od ' + C + ' zł.</div>' : '');
      }
      ok = true; rys();
    }
  });

  KLOCKI.def('proc-punkty', {
    opis: 'Punkty procentowe a procenty: dwa słupki z udziałami przed i po; różnica w punktach i zmiana względna.',
    domyslne: {a: 20, b: 25},
    html: function (host, opc) {
      var E = host0(host, '0 0 400 150', 'Dwa paski: udział przed i po'), a = Number(opc.a) || 20, b = Number(opc.b) || 25, ok = false;
      suw(E.s, 'Było', 5, 80, 5, a, function (v, e) { a = v; e.textContent = v + '%'; if (ok) rys(); });
      suw(E.s, 'Jest', 5, 80, 5, b, function (v, e) { b = v; e.textContent = v + '%'; if (ok) rys(); });
      function rys() {
        var x0 = 58, sk = 3.3, o = '', d = b - a, i;
        for (i = 0; i <= 100; i += 20) o += '<path d="M' + (x0 + i * sk) + ' 14V116" style="stroke:var(--border,#dfe4ea)"/>' + tx(x0 + i * sk, 134, i + '%', TS, 12.5, i === 100 ? 'end' : 'middle', 400);
        o += tx(50, 44, 'było', 'var(--text)', 14, 'end') + tx(50, 92, 'jest', 'var(--text)', 14, 'end') + pr(x0, 24, a * sk, 30, KA, .75, 3) + pr(x0, 72, Math.min(a, b) * sk, 30, KB, .75, 3);
        if (d) o += '<rect x="' + (x0 + Math.min(a, b) * sk) + '" y="72" width="' + Math.abs(d) * sk + '" height="30" rx="3" style="fill:' + KC + ';stroke:' + KC + '" fill-opacity="' + (d > 0 ? .75 : .12) + '" stroke-width="1.5"' + (d < 0 ? ' stroke-dasharray="4 3"' : '') + '/>';
        E.g.innerHTML = o;
        E.w.innerHTML = d === 0 ? 'Bez zmian.' : '<div>Różnica: ' + b + '% − ' + a + '% = <b style="color:' + KC + '">' + L(d) + (Math.abs(d) === 1 ? ' punkt procentowy' : ' punktów procentowych') + '</b></div><div>Zmiana względem tego, co było: ' + L(Math.abs(d)) + ' : ' + a + ' = ' + L(Math.abs(d) / a, 3) + (rowne(Math.abs(d) / a, 3) ? '' : '…') + ', czyli ' + (d > 0 ? 'wzrost' : 'spadek') + ' o ' + (rowne(Math.abs(d) / a * 100, 1) ? '' : 'ok. ') + '<b>' + L(Math.abs(d) / a * 100, 1) + '%</b></div>';
      }
      ok = true; rys();
    }
  });
})();
