/* KLOCKI: podzielność i ułamki.
   nwd-plytki  największa kwadratowa płytka na podłodze a na b = NWD
   ulam-pole   mnożenie ułamków jako część prostokąta */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', ZL = 'var(--c-error,#b83a45)', OK = 'var(--c-basic,#2e7d4f)', JA = 'var(--surface,#fff)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var GOR = '⁰¹²³⁴⁵⁶⁷⁸⁹'; function g(n) { return String(n).split('').map(function (c) { return GOR[c]; }).join(''); }
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p) / p).replace('.', ','); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14.5) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function wiel(t) { return '<div style="font-size:18px;font-weight:700">' + t + '</div>'; }
  function szk(host, vb, op) { host.innerHTML = '<div class="ml-t" style="margin-bottom:6px"></div>' + (vb ? '<svg viewBox="0 0 ' + vb + '" style="display:block;width:100%;max-width:520px;margin:0 auto" role="img" aria-label="' + op + '"></svg>' : '<div class="ml-g"></div>') + '<div class="ml-s"></div><div class="ml-b"></div><div class="ml-w" aria-live="polite" style="' + RAMKA + '"></div>'; return function (z) { return host.querySelector(z === 'svg' ? 'svg' : '.ml-' + z); }; }
  function wyb(q, D, k, f) { var cs = Object.keys(D).map(function (z) { var c = KLOCKI.ui.chip(D[z].n, z === k, function () { cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === z); }); f(z); }); q('t').appendChild(c); return [c, z]; }); }
  function gl(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }

  function nwd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function roz(n) { var r = [], d = 2; while (n > 1) { while (n % d === 0) { r.push(d); n /= d; } d++; } return r; }
  /* ---------------- NWD jako największa kwadratowa płytka */
  KLOCKI.def('nwd-plytki', {
    opis: 'Prostokątna podłoga a na b i kwadratowe płytki: największa pasująca płytka to NWD.', domyslne: {a: '18', b: '12'},
    html: function (host, opc) {
      var q = szk(host, '400 250', 'Podłoga wyłożona kwadratowymi płytkami'), a = +opc.a || 18, b = +opc.b || 12, p = 2, ok = false;
      q('s').appendChild(KLOCKI.ui.suwak('Długość', 6, 30, 1, a, function (v, e) { a = v; e.textContent = String(v); if (ok) rys(); }));
      q('s').appendChild(KLOCKI.ui.suwak('Szerokość', 4, 18, 1, b, function (v, e) { b = v; e.textContent = String(v); if (ok) rys(); }));
      q('s').appendChild(KLOCKI.ui.suwak('Bok płytki', 1, 12, 1, p, function (v, e) { p = v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var u = Math.min(360 / a, 214 / b), x0 = 200 - a * u / 2, y0 = 8, o = '', i, j, na = Math.floor(a / p), nb = Math.floor(b / p), D = nwd(a, b), pas = a % p === 0 && b % p === 0;
        o += '<rect x="' + x0 + '" y="' + y0 + '" width="' + a * u + '" height="' + b * u + '" style="fill:' + ZL + '" fill-opacity=".28"/>';
        for (i = 0; i < na; i++) for (j = 0; j < nb; j++) o += '<rect x="' + (x0 + i * p * u).toFixed(1) + '" y="' + (y0 + j * p * u).toFixed(1) + '" width="' + (p * u).toFixed(1) + '" height="' + (p * u).toFixed(1) + '" style="fill:' + JA + ';stroke:' + KA + '" stroke-width="1.3"/><rect x="' + (x0 + i * p * u).toFixed(1) + '" y="' + (y0 + j * p * u).toFixed(1) + '" width="' + (p * u).toFixed(1) + '" height="' + (p * u).toFixed(1) + '" style="fill:' + (pas ? OK : KA) + '" fill-opacity="' + ((i + j) % 2 ? .34 : .18) + '"/>';
        o += '<rect x="' + x0 + '" y="' + y0 + '" width="' + a * u + '" height="' + b * u + '" fill="none" style="stroke:var(--text)" stroke-width="2.4"/>' + tx(200, y0 + b * u + 19, String(a), 0, 15) + tx(x0 - 8, y0 + b * u / 2 + 5, String(b), 0, 15, 'end');
        q('svg').innerHTML = o;
        q('w').innerHTML = pas ? '<b style="color:' + OK + '">Pasuje.</b> ' + a + ' : ' + p + ' = ' + a / p + ' i ' + b + ' : ' + p + ' = ' + b / p + ', bez reszty. ' + (p === D ? 'Większej kwadratowej płytki już nie ma:' + wiel('NWD(' + a + ', ' + b + ') = ' + D) + '<div>' + a + ' = ' + (roz(a).join(' · ')) + ', ' + b + ' = ' + roz(b).join(' · ') + '</div>' : 'Czy zmieści się większa płytka?') : '<b style="color:' + ZL + '">Zostaje pasek.</b> Płytka o boku ' + p + ' nie mieści się bez cięcia, bo ' + (a % p ? a + ' : ' + p + ' daje resztę ' + a % p : b + ' : ' + p + ' daje resztę ' + b % p) + '.';
      }
      ok = true; rys();
    }
  });
  /* ---------------- mnożenie ułamków jako część części */
  KLOCKI.def('ulam-pole', {
    opis: 'Mnożenie ułamków jako część prostokąta: ułamek z ułamka.', domyslne: {a: '2', b: '3', c: '3', d: '4'},
    html: function (host, opc) {
      var q = szk(host, '400 214', 'Prostokąt podzielony na równe części'), v = [+opc.a || 2, +opc.b || 3, +opc.c || 3, +opc.d || 4], ok = false, N = ['Licznik 1', 'Mianownik 1', 'Licznik 2', 'Mianownik 2'];
      v.forEach(function (z, i) { q('s').appendChild(KLOCKI.ui.suwak(N[i], i % 2 ? 2 : 1, i % 2 ? 8 : 7, 1, z, function (x, e) { v[i] = x; e.textContent = String(x); if (ok) rys(); })); });
      function ul(a, b, k) { return '<span style="display:inline-block;vertical-align:middle;text-align:center;line-height:1.15;margin:0 3px;color:' + (k || 'inherit') + '"><span style="display:block;border-bottom:2px solid;padding:0 4px">' + a + '</span><span style="display:block;padding:0 4px">' + b + '</span></span>'; }
      function rys() {
        var a = Math.min(v[0], v[1]), b = v[1], c = Math.min(v[2], v[3]), d = v[3], W = 300, H = 186, x = 50, y = 14, o = '', i;
        o += '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" style="fill:' + JA + '"/><rect x="' + x + '" y="' + y + '" width="' + W * a / b + '" height="' + H + '" style="fill:' + KA + '" fill-opacity=".25"/><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H * c / d + '" style="fill:' + KB + '" fill-opacity=".22"/><rect x="' + x + '" y="' + y + '" width="' + W * a / b + '" height="' + H * c / d + '" style="fill:' + KC + '" fill-opacity=".5"/>';
        for (i = 1; i < b; i++) o += od2(x + W * i / b, y, x + W * i / b, y + H); for (i = 1; i < d; i++) o += od2(x, y + H * i / d, x + W, y + H * i / d);
        o += '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" fill="none" style="stroke:var(--text)" stroke-width="2.4"/>';
        q('svg').innerHTML = o; var l = a * c, m = b * d, g1 = nwd(l, m);
        q('w').innerHTML = (v[0] > v[1] || v[2] > v[3] ? '<div style="color:' + TS + '">Licznik większy od mianownika traktuję tu jak całość.</div>' : '') + '<div>Cały prostokąt ma <b>' + b + ' · ' + d + ' = ' + m + '</b> kratek. Fioletowych jest <b>' + a + ' · ' + c + ' = ' + l + '</b>.</div>' + wiel(ul(a, b, KA) + ' · ' + ul(c, d, KB) + ' = ' + ul(l, m, KC) + (g1 > 1 ? ' = ' + (l === m ? '1' : ul(l / g1, m / g1)) : ''));
      }
      function od2(x, y, X, Y) { return '<path d="M' + x + ' ' + y + 'L' + X + ' ' + Y + '" style="stroke:var(--text)" stroke-width="1" opacity=".55"/>'; }
      ok = true; rys();
    }
  });
})();
