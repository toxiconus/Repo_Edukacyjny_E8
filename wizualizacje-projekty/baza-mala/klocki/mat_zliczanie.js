/* KLOCKI: zliczanie (MAT-S02).
   zl-drzewo  drzewko możliwości: koszulki, spodnie, buty; suwaki, liczba dróg
   zl-kod     wszystkie kody z wybranych cyfr: długość, powtórki, warunek; pełna lista i rachunek
   zl-pary    każdy z każdym: punkty na okręgu połączone liniami (animacja dorysowywania) */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', ZL = 'var(--c-error,#b83a45)', OK = 'var(--c-basic,#2e7d4f)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p) / p).replace('.', ','); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14.5) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function szk(host, vb, op) { host.innerHTML = '<div class="ml-t" style="margin-bottom:6px"></div>' + (vb ? '<svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + op + '"></svg>' : '<div class="ml-g"></div>') + '<div class="ml-s"></div><div class="ml-b"></div><div class="ml-w" aria-live="polite" style="' + RAMKA + '"></div>'; return function (z) { return host.querySelector(z === 'svg' ? 'svg' : '.ml-' + z); }; }
  function wyb(q, D, k, f) { var cs = Object.keys(D).map(function (z) { var c = KLOCKI.ui.chip(D[z].n, z === k, function () { cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === z); }); f(z); }); q('t').appendChild(c); return [c, z]; }); }
  function gl(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }
  function ss(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  function tam(t, stoj, ruch) { var x = t % (2 * stoj + 2 * ruch); return x < stoj ? 0 : x < stoj + ruch ? (x - stoj) / ruch : x < 2 * stoj + ruch ? 1 : 1 - (x - 2 * stoj - ruch) / ruch; }   // tam i z powrotem

  function od(x, y, X, Y, k, w) { return '<path d="M' + (+x).toFixed(1) + ' ' + (+y).toFixed(1) + 'L' + (+X).toFixed(1) + ' ' + (+Y).toFixed(1) + '" style="stroke:' + k + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>'; }
  function kr(x, y, k, r) { return '<circle cx="' + (+x).toFixed(1) + '" cy="' + (+y).toFixed(1) + '" r="' + r + '" style="fill:' + k + '"/>'; }
  KLOCKI.def('zl-drzewo', {
    opis: 'Drzewko możliwości: każda gałąź rozdziela się na kolejne wybory.', domyslne: {a: '3', b: '2', c: '2'},
    html: function (host, opc) {
      var q = szk(host, '400 214', 'Drzewko możliwości'), v = [+opc.a || 3, +opc.b || 2, +opc.c || 2], N = ['Koszulki', 'Spodnie', 'Buty'], K = [KA, KB, KC], ok = false;
      N.forEach(function (n, i) { q('s').appendChild(KLOCKI.ui.suwak(n, 1, i === 2 ? 3 : 4, 1, v[i], function (x, e) { v[i] = +x; e.textContent = String(x); if (ok) rys(); })); });
      function rys() {
        var Y = [16, 76, 136, 196], o = '', p = '', ile = 1, wart = [200], n;
        for (var l = 0; l < 3; l++) { var W = []; ile *= v[l]; for (var i = 0; i < ile; i++) W.push(400 * (i + .5) / ile); for (i = 0; i < ile; i++) o += od(wart[Math.floor(i / v[l])], Y[l], W[i], Y[l + 1], K[l], ile > 24 ? 1.4 : 2.2); n = ile > 24 ? 3 : ile > 12 ? 4.5 : 6.5; W.forEach(function (x) { p += kr(x, Y[l + 1], K[l], n); }); wart = W; }
        q('svg').innerHTML = o + p + kr(200, 16, 'var(--text)', 6); q('w').innerHTML = wiel('<span style="color:' + KA + '">' + v[0] + '</span> · <span style="color:' + KB + '">' + v[1] + '</span> · <span style="color:' + KC + '">' + v[2] + '</span> = ' + ile) + 'Każdy punkt na dole to jeden strój. Policz je: wyjdzie ' + ile + '.';
      }
      ok = true; rys();
    }
  });
  KLOCKI.def('zl-kod', {
    opis: 'Wszystkie liczby lub kody z wybranych cyfr: lista i rachunek obok siebie.', domyslne: {c: '1234', d: '2', p: '0', w: 'nic'},
    html: function (host, opc) {
      host.innerHTML = '<div class="u"></div><div class="l" style="display:flex;flex-wrap:wrap;gap:4px 10px;font:600 16px/1.5 system-ui,sans-serif;font-variant-numeric:tabular-nums;margin:8px 0;min-height:52px"></div><div class="w" aria-live="polite" style="' + RAMKA + '"></div>';
      var U = host.querySelector('.u'), S = {c: /4/.test(String(opc.c)) ? '1234' : '0123', d: String(opc.d), p: String(opc.p), w: opc.w};
      function grupa(k, D) { var g = document.createElement('div'), cs = D.map(function (d) { var c = KLOCKI.ui.chip(d[1], d[0] === S[k], function () { S[k] = d[0]; cs.forEach(function (x) { KLOCKI.ui.zaznacz(x[0], x[1] === S[k]); }); rys(); }); g.appendChild(c); return [c, d[0]]; }); g.style.marginBottom = '4px'; U.appendChild(g); }
      grupa('c', [['1234', 'cyfry 1–4'], ['0123', 'cyfry 0–3']]); grupa('d', [['2', 'dwucyfrowe'], ['3', 'trzycyfrowe']]); grupa('p', [['0', 'bez powtórek'], ['1', 'z powtórkami']]); grupa('w', [['nic', 'wszystkie'], ['parz', 'tylko parzyste']]);
      function rys() {
        var C = S.c.split(''), W = [''], n = +S.d, i;
        for (i = 0; i < n; i++) { var N = []; W.forEach(function (w) { C.forEach(function (c) { if ((S.p === '1' || w.indexOf(c) < 0) && !(i === 0 && c === '0')) N.push(w + c); }); }); W = N; }
        var wsz = W.length; if (S.w === 'parz') W = W.filter(function (w) { return +w % 2 === 0; });
        var L0 = host.querySelector('.l'); L0.textContent = ''; var gr = {}; W.forEach(function (w) { (gr[w[0]] = gr[w[0]] || []).push(w); });
        Object.keys(gr).sort().forEach(function (g) { var d = document.createElement('div'); d.style.cssText = 'flex-basis:100%;overflow-wrap:anywhere'; d.textContent = gr[g].join('  '); L0.appendChild(d); });
        var z = S.c[0] === '0', r = []; for (i = 0; i < n; i++) r.push(i === 0 ? (z ? 3 : 4) : S.p === '1' ? 4 : 4 - i);
        host.querySelector('.w').innerHTML = wiel(S.w === 'parz' ? 'Parzystych: ' + W.length : r.join(' · ') + ' = ' + wsz) + (S.w === 'parz' ? 'To część z ' + wsz + ' wszystkich. Przy warunku najpewniej wypisać i policzyć.' : z ? 'Na pierwszym miejscu są tylko 3 możliwości, bo liczba nie zaczyna się od zera.' : S.p === '1' ? 'Na każdym miejscu wybierasz z 4 cyfr.' : 'Każda użyta cyfra odpada, więc wybór jest coraz mniejszy.') + ' Liczby są ułożone grupami według pierwszej cyfry.';
      }
      rys();
    }
  });
  KLOCKI.def('zl-pary', {
    opis: 'Każdy z każdym: każda linia to jeden uścisk dłoni albo mecz.', domyslne: {n: '5'},
    html: function (host, opc) {
      var q = szk(host, '400 214', 'Punkty połączone każdy z każdym'), n = +opc.n || 5, t = 0, st = -1, ok = false;
      q('s').appendChild(KLOCKI.ui.suwak('Ile osób', 3, 9, 1, n, function (v, e) { n = +v; e.textContent = String(v); t = 0; st = -1; if (ok) rys(0); }));
      function rys(k) {
        var P = [], i, j, o = '', KK = [KA, KB, KC, OK, ZL, 'var(--text)', KA, KB, KC], s = [], suma = 0; for (i = 0; i < n; i++) P.push([200 + 92 * Math.cos(2 * Math.PI * i / n - Math.PI / 2), 107 + 92 * Math.sin(2 * Math.PI * i / n - Math.PI / 2)]);
        for (i = 0; i < Math.min(k, n - 1); i++) { for (j = i + 1; j < n; j++) o += od(P[i][0], P[i][1], P[j][0], P[j][1], KK[i], 2.4); s.push('<span style="color:' + KK[i] + '">' + (n - 1 - i) + '</span>'); suma += n - 1 - i; }
        P.forEach(function (p, a) { o += kr(p[0], p[1], a < k && a < n - 1 ? KK[a] : TS, 9); }); q('svg').innerHTML = o;
        q('w').innerHTML = k >= n - 1 ? wiel(s.join(' + ') + ' = ' + suma) + 'Krócej: ' + n + ' · ' + (n - 1) + ' : 2 = ' + suma + '. Dzielimy przez 2, bo „Ala z Olą” i „Ola z Alą” to jedna para.' : wiel(k ? s.join(' + ') + ' + …' : '…') + (k ? 'Kolejna osoba łączy się tylko z tymi, z którymi jeszcze nie ma linii.' : 'Pierwsza osoba wita się z każdym z pozostałych.');
      }
      ok = true; rys(0); KLOCKI.ui.anim(host, function (dt) { if (!dt) return; t += dt; var c = n - 1, x = t % (c * 1.1 + 5), k = Math.min(c, Math.floor(x / 1.1)); if (k !== st) { st = k; rys(k); } });
    }
  });
})();
