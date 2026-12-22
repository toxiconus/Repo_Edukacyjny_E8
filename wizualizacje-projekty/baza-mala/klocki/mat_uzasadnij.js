/* KLOCKI: uzasadnianie (MAT-R03).
   uz-kolumny  kropki zamiast liter: suma trzech kolejnych liczb dzieli się przez 3, suma dwóch nieparzystych jest parzysta. Opcja t = trzy | niep
   uz-ocen     uczeń ocenia cudze rozwiązanie (0, 1 lub 2 punkty) i dostaje wyjaśnienie */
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
  var TR = {trzy: {n: 'Trzy kolejne liczby'}, niep: {n: 'Dwie nieparzyste'}};
  KLOCKI.def('uz-kolumny', {
    opis: 'Dowód na kropkach: przełożenie jednej kropki pokazuje, dlaczego własność działa dla każdej liczby.', domyslne: {t: 'trzy', n: '4'},
    html: function (host, opc) {
      var q = szk(host, '400 210', 'Kropki ułożone w kolumny'), m = TR[opc.t] ? opc.t : 'trzy', n = +opc.n || 4, t = 0, u = 0, et = '', ok = false;
      wyb(q, TR, m, function (z) { m = z; et = ''; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Wybierz n', 1, 7, 1, n, function (v, e) { n = v; e.textContent = String(v); et = ''; if (ok) rys(); }));
      function kr(x, y, k) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="8.6" style="fill:' + k + '"/>'; }
      function rys() {
        var o = '', i, j, v = ss(u), d = 20, y0 = 176, e;
        if (m === 'trzy') {
          var X = [110, 200, 290];
          for (j = 0; j < 3; j++) { for (i = 0; i < n + (j ? 1 : 0); i++) o += kr(X[j], y0 - i * d, i < n ? KA : KB); o += tx(X[j], 202, v < .05 ? (j ? 'n + ' + j : 'n') + ' = ' + (n + j) : v > .95 ? 'n + 1 = ' + (n + 1) : '', 0, 15); }
          o += kr(X[2] + (X[0] - X[2]) * v, y0 - (n + 1) * d + d * v - Math.sin(Math.PI * v) * 6, KB);
          e = v > .95 ? 1 : 0; if (et !== 't' + e) { et = 't' + e; q('w').innerHTML = e ? wiel('n + (n + 1) + (n + 2) = 3(n + 1)') + 'Trzy równe kolumny. Udało się dla n\u00a0=\u00a0' + n + ', ale tak samo przełożysz kropkę dla <b>każdego</b> n.' : 'Liczby ' + n + ', ' + (n + 1) + ' i ' + (n + 2) + '. Ostatnia kolumna ma o jedną kropkę więcej niż środkowa, a pierwsza o jedną mniej.'; }
        } else {
          var k = Math.min(n, 7), a = k, b = Math.max(1, 8 - k), x1 = 30, x2 = 376 - b * d + 4;
          for (i = 0; i < a; i++) for (j = 0; j < 2; j++) o += kr(x1 + i * d, 90 + j * d, KA);
          for (i = 0; i < b; i++) for (j = 0; j < 2; j++) o += kr(x2 + i * d, 90 + j * d, KC);
          var xa = x1 + a * d, xb = x2 - d, sr = (xa + xb) / 2;
          o += kr(xa + (sr - xa) * v, 90, KB) + kr(xb + (sr - xb) * v, 90 + d * v, KB);
          o += tx(x1 + a * d / 2, 146, '2 · ' + a + ' + 1 = ' + (2 * a + 1), KA, 15.5) + tx(x2 + b * d / 2 - d, 146, '2 · ' + b + ' + 1 = ' + (2 * b + 1), KC, 15.5);
          if (v > .95) o += tx(sr, 76, 'nowa para', KB, 14.5);
          e = v > .95 ? 1 : 0; if (et !== 'n' + e) { et = 'n' + e; q('w').innerHTML = e ? wiel('(2a + 1) + (2b + 1) = 2(a + b + 1)') + 'Dwie samotne kropki stworzyły parę. Wszystkie kropki są w parach, więc suma jest <b>parzysta</b>.' : 'Liczba nieparzysta to same pary i jedna kropka bez pary. Tu są dwie takie liczby.'; }
        }
        q('svg').innerHTML = o;
      }
      ok = true; rys(); KLOCKI.ui.anim(host, function (dt) { if (dt) { t += dt; u = tam(t, 2.6, 1.8); rys(); } });
    }
  });

  var OC = [
    {z: 'Uzasadnij, że suma trzech kolejnych liczb naturalnych dzieli się przez 3.', r: ['4 + 5 + 6 = 15, a 15 : 3 = 5.', '10 + 11 + 12 = 33, a 33 : 3 = 11.', 'Czyli zawsze się dzieli.'], p: 0, w: 'To dwa przykłady. Nie wiadomo, co z liczbami, których uczeń nie sprawdził. Trzeba zapisać liczby literami.'},
    {z: 'Uzasadnij, że suma trzech kolejnych liczb naturalnych dzieli się przez 3.', r: ['Liczby: n, n + 1, n + 2.', 'Suma: n + n + 1 + n + 2 = 3n + 3 = 3(n + 1).', '3(n + 1) to 3 razy liczba naturalna, więc suma dzieli się przez 3.'], p: 2, w: 'Komplet: oznaczenie literami, przekształcenie i zdanie, które odpowiada na pytanie.'},
    {z: 'Uzasadnij, że suma trzech kolejnych liczb naturalnych dzieli się przez 3.', r: ['Liczby: n, n + 1, n + 2.', 'Suma: 3n + 3.'], p: 1, w: 'Dobry początek, ale brakuje końca: wyłączenia trójki przed nawias i wniosku.'},
    {z: 'Kąty trójkąta mają miary α, 2α i 3α. Uzasadnij, że trójkąt jest prostokątny.', r: ['α + 2α + 3α = 180°, więc 6α = 180° i α = 30°.', 'Kąty: 30°, 60°, 90°.', 'Jeden z kątów ma 90°, więc trójkąt jest prostokątny.'], p: 2, w: 'Komplet. Kąt prosty wynika z sumy kątów, a nie z rysunku.'},
    {z: 'Kąty trójkąta mają miary α, 2α i 3α. Uzasadnij, że trójkąt jest prostokątny.', r: ['Trójkąt ma kąt prosty, więc 3α = 90° i α = 30°.', '30° + 60° + 90° = 180°. Zgadza się.'], p: 0, w: 'Błędne koło: uczeń założył to, co miał uzasadnić. Trzeba zacząć od sumy kątów 180°.'},
    {z: 'Bok kwadratu zwiększono dwa razy. Uzasadnij, że pole wzrosło czterokrotnie.', r: ['Bok a, pole a². Nowy bok 2a, nowe pole (2a)² = 4a².', '4a² to 4 razy a², więc pole wzrosło czterokrotnie.'], p: 2, w: 'Komplet. Litera a zastępuje każdy możliwy kwadrat.'}
  ];
  KLOCKI.def('uz-ocen', {
    opis: 'Oceń rozwiązanie jak egzaminator: 0, 1 czy 2 punkty, z wyjaśnieniem.', domyslne: {},
    html: function (host) {
      var i = 0, dob = 0; host.innerHTML = '<div class="k"></div><div class="b" style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0"></div><div class="w" aria-live="polite"></div>';
      var K = host.querySelector('.k'), B = host.querySelector('.b'), W = host.querySelector('.w');
      function start() {
        var o = OC[i]; W.removeAttribute('style'); W.textContent = '';
        K.innerHTML = '<div style="color:' + TS + ';font-size:14px">Rozwiązanie ' + (i + 1) + ' z ' + OC.length + '</div><p style="margin:4px 0 8px;font-weight:700">' + o.z + '</p><div style="' + RAMKA + '">' + o.r.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div>';
        B.textContent = '';
        [0, 1, 2].forEach(function (p) { B.appendChild(gl(KLOCKI.ui.btn(p + (p === 1 ? ' punkt' : p ? ' punkty' : ' punktów'), function () {
          var t = p === o.p; if (t) dob++; W.style.cssText = RAMKA + ';border-left:4px solid ' + (t ? OK : ZL);
          W.innerHTML = '<b style="color:' + (t ? OK : ZL) + '">' + (t ? 'Zgadza się: ' : 'Tu należy się: ') + o.p + (o.p === 1 ? ' punkt' : o.p ? ' punkty' : ' punktów') + '.</b> ' + o.w;
          B.textContent = ''; var kon = i === OC.length - 1; if (kon) W.innerHTML += '<div><b>Trafne oceny: ' + dob + ' z ' + OC.length + '.</b></div>';
          B.appendChild(gl(KLOCKI.ui.btn(kon ? 'Jeszcze raz' : 'Następne', function () { if (kon) { i = 0; dob = 0; } else i++; start(); })));
        }))); });
      }
      start();
    }
  });
})();
