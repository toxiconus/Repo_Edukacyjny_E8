/* KLOCKI matematyki — pola i bryły.
   fig-reszta {s="5" d="1"}   zacieniowana część kwadratu z przekątną: całość bez białych trójkątów, a potem ten sam wynik z dwóch trapezów
   fig-graniastoslup          graniastosłup z trapezem w podstawie: suwak stawia bryłę na podstawie, kroki: pole podstawy, wzór od tyłu */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', ZL = 'var(--c-error,#b83a45)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function L(v) { return String(Math.round(v * 100) / 100).replace('.', ','); }
  function tx(x, y, t, k, s, o) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 15) + '" font-weight="700" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function hal(t) { return '<g style="paint-order:stroke;stroke:' + JA + '" stroke-width="4" stroke-linejoin="round">' + t + '</g>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function glowny(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }
  function pg(p, k, op, kr, d) { return '<path d="M' + p.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z" style="fill:' + k + ';fill-opacity:' + op + ';stroke:' + (kr || 'var(--text)') + '" stroke-width="1.8" stroke-linejoin="round"' + (d ? ' stroke-dasharray="5 4"' : '') + '/>'; }
  function szk(host, vb, op) { host.innerHTML = '<div class="fg-t" style="margin-bottom:6px"></div><svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + op + '"></svg><div class="fg-s"></div><div class="fg-b"></div><div class="fg-w" aria-live="polite" style="' + RAMKA + '"></div>'; return function (z) { return host.querySelector(z === 'g' ? 'svg' : '.fg-' + z); }; }
  function kroki(q, N, rys) { var k = 0, d = glowny(KLOCKI.ui.btn('', function () { k = k >= N ? 0 : k + 1; r(); })), w = KLOCKI.ui.btn('Wstecz', function () { if (k) { k--; r(); } }); q('b').appendChild(d); q('b').appendChild(w); function r() { d.textContent = k >= N ? 'Od początku' : 'Następny krok'; w.style.visibility = k ? 'visible' : 'hidden'; rys(k); } return {r: r, od: function () { k = 0; r(); }}; }

  KLOCKI.def('fig-reszta', {
    opis: 'Pole zacieniowanej części kwadratu przeciętego odcinkiem i przekątną: całość minus dwa białe trójkąty, sprawdzenie dwoma trapezami.',
    domyslne: {s: 5, d: 1},
    html: function (host, opc) {
      var q = szk(host, '400 250', 'Kwadrat ABCD z przekątną AC i odcinkiem EF'), s = Number(opc.s) || 5, d = Number(opc.d) || 1, cs, K;
      cs = [[5, 1], [8, 2], [6, 3]].map(function (p) { var c = KLOCKI.ui.chip('bok ' + p[0] + ', DF = ' + p[1], p[0] === s, function () { s = p[0]; d = p[1]; cs.forEach(function (e, j) { KLOCKI.ui.zaznacz(e, [5, 8, 6][j] === s); }); K.od(); }); q('t').appendChild(c); return c; });
      K = kroki(q, 4, function (i) {
        var S = 190, u = S / s, X = 100, Y = 28, P = function (x, y) { return [X + x * u, Y + S - y * u]; }, r = s - d, o = '', W = s * s, t1 = d * d / 2, t2 = r * r / 2, z = W - t1 - t2;
        var T1 = [P(0, 0), P(d, 0), P(d, d)], T2 = [P(d, d), P(d, s), P(s, s)], A1 = [P(0, 0), P(d, d), P(d, s), P(0, s)], A2 = [P(d, 0), P(s, 0), P(s, s), P(d, d)], ck = i === 1 ? .55 : .5;
        o += pg([P(0, 0), P(s, 0), P(s, s), P(0, s)], i === 1 ? KA : JA, i === 1 ? .5 : 1);
        if (i !== 1) { o += pg(A1, i === 4 ? KC : KA, ck) + pg(A2, i === 4 ? KB : KA, ck) + pg(T1, i === 2 || i === 3 ? ZL : JA, i === 2 || i === 3 ? .3 : 1) + pg(T2, i === 2 || i === 3 ? ZL : JA, i === 2 || i === 3 ? .3 : 1); }
        [['A', 0, 0, -11, 15], ['B', s, 0, 11, 15], ['C', s, s, 12, -5], ['D', 0, s, -11, -5]].concat(i === 1 ? [] : [['E', d, 0, 0, 18], ['F', d, s, 0, -9], ['P', d, d, 12, 16]]).forEach(function (w) { var p = P(w[1], w[2]); o += tx(p[0] + w[3], p[1] + w[4], w[0], TS, 14); });
        if (i === 1) o += tx(X + S / 2, Y + S / 2 + 7, W + ' cm²', 'var(--text)', 20) + tx(X + S + 14, Y + S / 2 + 5, s + ' cm', 'var(--text)', 15, 'start');
        if (i === 0) o += tx(X + d * u / 2, Y + 18, String(d), KB, 14) + tx(X + S + 14, Y + S / 2 + 5, s + ' cm', 'var(--text)', 15, 'start');
        if (i === 2 || i === 3) o += tx(X + (d + r / 2) * u, Y + 19, String(r), ZL, 16) + tx(X + d * u + 6, Y + r * u / 2 + 24, String(r), ZL, 16, 'start') + tx(X + d * u / 2, Y + S + 17, String(d), ZL, 14) + (i === 3 ? tx(X + S + 14, Y + S / 2 + 5, W + ' − ' + L(t1) + ' − ' + L(t2), 'var(--text)', 15, 'start') : '');
        if (i === 4) o += tx(X - 14, Y + S / 2, L((s + r) / 2 * d), KC, 16, 'end') + tx(X + S + 14, Y + S / 2 + 5, L((d + s) / 2 * r), KB, 16, 'start');
        q('g').innerHTML = o;
        q('w').innerHTML = ['Szukasz pola <b>niebieskiej</b> części. Składa się z dwóch nieregularnych kawałków. Zanim zaczniesz liczyć, spójrz na <b>białe</b>: to zwykłe trójkąty prostokątne.',
          '<b>Zacznij od całości.</b> Cały kwadrat:' + wiel(s + ' · ' + s + ' = ' + W + ' cm²'),
          '<b>Teraz białe trójkąty.</b> Przekątna kwadratu tworzy z bokiem kąt 45°, więc oba trójkąty mają <b>równe przyprostokątne</b>: ' + d + ' i ' + d + ' oraz ' + r + ' i ' + r + ' (bo ' + s + ' − ' + d + ' = ' + r + ').' + wiel(d + ' · ' + d + ' : 2 = ' + L(t1) + '<br>' + r + ' · ' + r + ' : 2 = ' + L(t2)),
          '<b>Całość bez reszty:</b>' + wiel(W + ' − ' + L(t1) + ' − ' + L(t2) + ' = ' + L(z) + ' cm²'),
          '<b>Sprawdzenie innym sposobem:</b> dwa trapezy.' + wiel('(' + s + ' + ' + r + ') : 2 · ' + d + ' = ' + L((s + r) / 2 * d) + '<br>(' + d + ' + ' + s + ') : 2 · ' + r + ' = ' + L((d + s) / 2 * r)) + 'Razem ' + L((s + r) / 2 * d) + ' + ' + L((d + s) / 2 * r) + ' = <b>' + L(z) + ' cm²</b>. Wynik ten sam.'][i];
      }); K.r();
    }
  });

  KLOCKI.def('fig-graniastoslup', {
    opis: 'Graniastosłup, który leży na ścianie bocznej; suwak stawia go na trapezowej podstawie, kroki prowadzą od pola podstawy do szukanej krawędzi.',
    domyslne: {},
    html: function (host) {
      var q = szk(host, '400 236', 'Graniastosłup o podstawie trapezu'), Z = [[2.5, 3.5, 4, 66], [2, 4, 5, 90]], j = 0, t = 0, kr = 0, ok = false, cs, K;
      cs = Z.map(function (z, n) { var c = KLOCKI.ui.chip('V = ' + z[3] + ' cm³', n === 0, function () { j = n; cs.forEach(function (e, m) { KLOCKI.ui.zaznacz(e, m === n); }); K.od(); }); q('t').appendChild(c); return c; });
      q('s').appendChild(KLOCKI.ui.suwak('Postaw bryłę', 0, 90, 5, 0, function (v, e) { t = v; e.textContent = v + '°'; if (ok) rys(kr); }));
      K = kroki(q, 3, function (i) { kr = i; rys(i); });
      function rys(i) {
        var a = Z[j][0], b = Z[j][1], h = Z[j][2], V = Z[j][3], Pp = (a + b) / 2 * h, H = V / Pp, f = t * Math.PI / 180, c = Math.cos(f), s = Math.sin(f), m = 112 / Math.max(h, H * .82, b), o = '';
        function P(x, y, z) { var y2 = y * c - z * s, z2 = y * s + z * c; return [(j ? 118 : 124) + x * m + y2 * m * .52, 176 - z2 * m - y2 * m * .34]; }
        var A = P(0, 0, 0), B = P(h, 0, 0), C = P(h, H, 0), D = P(0, H, 0), E = P(0, 0, a), Fp = P(h, 0, b), G = P(h, H, b), Hh = P(0, H, a);
        o += pg([D, C, G, Hh], KA, .2) + pg([A, B, C, D], TS, .07) + pg([A, D, Hh, E], TS, .07) + pg([B, C, G, Fp], TS, .07) + pg([E, Fp, G, Hh], TS, .07) + pg([A, B, Fp, E], KA, .5);
        o += '<path d="M' + B.join(' ') + 'L' + C.join(' ') + '" style="stroke:' + ZL + '" stroke-width="4.5" stroke-linecap="round"/>';
        var mid = function (p, r) { return [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2]; }, z = mid(B, C), y1 = mid(A, B), y2 = mid(A, E), y3 = mid(B, Fp), tb = mid(y2, y3);
        o += tx(z[0] + 12, z[1] + 12, i === 3 ? L(H) + ' cm' : '?', ZL, 18, 'start') + (t > 20 && t < 70 ? '' : hal(tx(y1[0] - (t < 45 ? 0 : 14), y1[1] + (t < 45 ? 18 : -7), h, 'var(--text)', 14.5))) + tx(y2[0] - (t < 45 ? 8 : 15), y2[1] + (t < 45 ? 5 : 12), L(a), 'var(--text)', 14.5, 'end') + tx(y3[0] + (t < 45 ? -6 : 8), y3[1] + 14, L(b), 'var(--text)', 14.5, t < 45 ? 'end' : 'start');
        if (i >= 1) o += hal(tx(tb[0], tb[1] + 6, L(Pp) + ' cm²', 'var(--text)', 15));
        q('g').innerHTML = o;
        q('w').innerHTML = ['Podstawą graniastosłupa nie musi być ściana, na której stoi. Szukaj <b>dwóch jednakowych, równoległych ścian</b>: tu są to niebieskie trapezy. Przesuń suwak i postaw bryłę na trapezie. Czerwona krawędź to wtedy <b>wysokość</b>.',
          '<b>Pole podstawy</b>, czyli trapezu:' + wiel('(' + L(a) + ' + ' + L(b) + ') : 2 · ' + h + ' = ' + L(Pp) + ' cm²'),
          '<b>Wzór od tyłu.</b> Objętość znasz, brakuje jednej liczby:' + wiel('V = Pp · H<br>' + V + ' = ' + L(Pp) + ' · H'),
          wiel('H = ' + V + ' : ' + L(Pp) + ' = ' + L(H) + ' cm') + 'Sprawdzenie: ' + L(Pp) + ' · ' + L(H) + ' = ' + V + '.'][i];
      }
      ok = true; K.r();
    }
  });
})();
