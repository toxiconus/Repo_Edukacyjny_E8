/* KLOCKI: wyrażenia algebraiczne (MAT-A02).
   wyr-plytki  redukcja wyrazów podobnych na płytkach: długie x i małe jedynki (animacja tam i z powrotem); suwak x sprawdza wartość. Opcja z = a | b | c
   wyr-wzorek  wzorek z zapałek albo stolików: ile elementów przy n; suwak n. Opcja w = kwadraty | trojkaty | stoliki */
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

  var ZB = {a: {n: '2x + 3 + x + 1', t: [2, -3, 1, -1]}, b: {n: '4 + x + 2x', t: [-4, 1, 2]}, c: {n: '3x + 2 + 2x + 3', t: [3, -2, 2, -3]}};   // dodatnie = ile x, ujemne = ile jedynek
  KLOCKI.def('wyr-plytki', {
    opis: 'Wyrazy podobne jako płytki: x do x, jedynki do jedynek.', domyslne: {z: 'a', x: '4'},
    html: function (host, opc) {
      var q = szk(host, '400 170', 'Płytki x i jedynki'), z = ZB[opc.z] ? opc.z : 'a', x = +opc.x || 4, t = 0, u = 0, et = '', ok = false;
      wyb(q, ZB, z, function (k) { z = k; et = ''; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Wartość x', 1, 6, 1, x, function (v, e) { x = v; e.textContent = String(v); et = ''; if (ok) rys(); }));
      function rys() {
        var T = ZB[z].t, w = 16, b = 13, X = 8, o = '', nx = 0, nj = 0, v = ss(u), P0 = [], i, k, suma = T.reduce(function (s, c) { return s + (c > 0 ? c : 0); }, 0), jed = T.reduce(function (s, c) { return s + (c < 0 ? -c : 0); }, 0);
        T.forEach(function (c, g) { if (g) { P0.push(['+', X + 7]); X += 17; } for (k = 0; k < Math.abs(c); k++) { P0.push([c > 0 ? 'x' : 'j', X, k]); if (c > 0 || k % 2 === 1 || k === Math.abs(c) - 1) X += c > 0 ? w + 5 : w + 5; } });
        var sk = (400 - X) / 2, h = x * b, W = suma * (w + 5) + 24 + Math.ceil(jed / 2) * (w + 5), x0 = 200 - W / 2;
        P0.forEach(function (p) {
          if (p[0] === '+') { o += '<g opacity="' + (1 - v).toFixed(2) + '">' + tx(p[1] + sk, 98, '+', 0, 18) + '</g>'; return; }
          var ax = p[1] + sk, ay, bx, by;
          if (p[0] === 'x') { ay = 140 - h; bx = x0 + nx * (w + 5); by = ay; nx++; o += '<rect x="' + (ax + (bx - ax) * v).toFixed(1) + '" y="' + ay + '" width="' + w + '" height="' + h + '" rx="3" style="fill:' + KA + '"/>'; }
          else { ay = 140 - b - (p[2] % 2) * (b + 4); bx = x0 + suma * (w + 5) + 24 + Math.floor(nj / 2) * (w + 5); by = 140 - b - (nj % 2) * (b + 4); nj++; o += '<rect x="' + (ax + (bx - ax) * v).toFixed(1) + '" y="' + (ay + (by - ay) * v - Math.sin(Math.PI * v) * 14).toFixed(1) + '" width="' + b + '" height="' + b + '" rx="2" style="fill:' + KB + '"/>'; }
        });
        if (v > .95) o += tx(x0 + suma * (w + 5) / 2 - 2, 162, suma + 'x', KA, 17) + tx(x0 + suma * (w + 5) + 24 + Math.ceil(jed / 2) * (w + 5) / 2 - 3, 162, '+ ' + jed, KB, 17); else if (v < .05) o += tx(200, 162, ZB[z].n, 0, 17);
        q('svg').innerHTML = o; var e = v > .95 ? 1 : 0;
        if (et !== z + e) { et = z + e; var l = T.map(function (c) { return c > 0 ? c * x : -c; }).join(' + '); q('w').innerHTML = e ? wiel(ZB[z].n + ' = ' + suma + 'x + ' + jed) + 'Dla x = ' + x + ': ' + suma + ' · ' + x + ' + ' + jed + ' = <b>' + (suma * x + jed) + '</b>. Wynik ten sam, zapis krótszy.' : 'Niebieska płytka to x, mała pomarańczowa to 1.<br>Dla x = ' + x + ': ' + l + ' = <b>' + (suma * x + jed) + '</b>.'; }
      }
      ok = true; rys(); KLOCKI.ui.anim(host, function (dt) { if (dt) { t += dt; u = tam(t, 2.6, 1.8); rys(); } });
    }
  });

  var WZ = {
    kwadraty: {n: 'Kwadraty', a: 3, b: 1, co: 'zapałek', o: 'Pierwsza zapałka i po 3 na każdy kwadrat.'},
    trojkaty: {n: 'Trójkąty', a: 2, b: 1, co: 'zapałek', o: 'Pierwsza zapałka i po 2 na każdy trójkąt.'},
    stoliki: {n: 'Stoliki', a: 2, b: 2, co: 'krzeseł', o: 'Po 2 krzesła przy każdym stoliku i 2 na końcach rzędu.'}
  };
  KLOCKI.def('wyr-wzorek', {
    opis: 'Rosnący wzorek: stała część i część dokładana za każdym razem dają wyrażenie z n.', domyslne: {w: 'kwadraty', n: '3'},
    html: function (host, opc) {
      var q = szk(host, '400 120', 'Wzorek z powtarzających się części'), w = WZ[opc.w] ? opc.w : 'kwadraty', n = +opc.n || 3, ok = false;
      wyb(q, WZ, w, function (k) { w = k; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Ile części (n)', 1, 8, 1, n, function (v, e) { n = v; e.textContent = String(v); if (ok) rys(); }));
      function od(x, y, X, Y, k) { return '<path d="M' + x + ' ' + y + 'L' + X + ' ' + Y + '" style="stroke:' + k + '" stroke-width="5" stroke-linecap="round"/>'; }
      function rys() {
        var Z = WZ[w], o = '', i, k, s = 42, x0 = 200 - (w === 'trojkaty' ? (n + 1) / 2 : n) * s / 2, y = 82, g = 4;
        if (w === 'kwadraty') { o += od(x0, y - g, x0, y - s + g, KB); for (i = 0; i < n; i++) { k = x0 + i * s; o += od(k + g, y - s, k + s - g, y - s, KA) + od(k + g, y, k + s - g, y, KA) + od(k + s, y - g, k + s, y - s + g, KA); } }
        else if (w === 'trojkaty') { var h = 37, p = function (j) { return [x0 + j * s / 2, j % 2 ? y - h : y]; }, z = function (a, b, c) { var dx = b[0] - a[0], dy = b[1] - a[1]; return od(a[0] + dx * .1, a[1] + dy * .1, b[0] - dx * .1, b[1] - dy * .1, c); }; o += z(p(0), p(1), KB); for (i = 0; i < n; i++) o += z(p(i + 1), p(i + 2), KA) + z(p(i), p(i + 2), KA); }
        else { for (i = 0; i < n; i++) { k = x0 + i * s; o += '<rect x="' + k + '" y="' + (y - s) + '" width="' + (s - 2) + '" height="' + (s - 12) + '" rx="3" style="fill:var(--surface-soft,#f1f4f6);stroke:var(--text-soft)" stroke-width="2"/><circle cx="' + (k + s / 2 - 1) + '" cy="' + (y - s - 12) + '" r="7" style="fill:' + KA + '"/><circle cx="' + (k + s / 2 - 1) + '" cy="' + y + '" r="7" style="fill:' + KA + '"/>'; } o += '<circle cx="' + (x0 - 12) + '" cy="' + (y - s + 15) + '" r="7" style="fill:' + KB + '"/><circle cx="' + (x0 + n * s + 10) + '" cy="' + (y - s + 15) + '" r="7" style="fill:' + KB + '"/>'; }
        q('svg').innerHTML = o; q('w').innerHTML = '<div>' + Z.o + '</div>' + wiel('<span style="color:' + KA + '">' + Z.a + 'n</span> + <span style="color:' + KB + '">' + Z.b + '</span>') + 'Dla n = ' + n + ': ' + Z.a + ' · ' + n + ' + ' + Z.b + ' = <b>' + (Z.a * n + Z.b) + '</b> ' + Z.co + '.';
      }
      ok = true; rys();
    }
  });
})();
