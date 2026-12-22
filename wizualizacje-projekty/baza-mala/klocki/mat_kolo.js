/* KLOCKI: okrąg i koło (MAT-G05).
   kolo-toczenie  koło toczy się po prostej: ślad jednego obrotu ma długość π · d (animacja tam i z powrotem)
   kolo-kawalki   koło pocięte na wycinki układa się w prostokąt πr na r (animacja tam i z powrotem)
   kolo-figury    figury z kół: pierścień, okno, kwadrat bez koła, ćwiartki; promień suwakiem. Opcja f = pierscien | okno | reszta | listek */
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
  function P(x, y) { return x.toFixed(1) + ' ' + y.toFixed(1); }

  KLOCKI.def('kolo-toczenie', {
    opis: 'Koło toczy się po prostej i odwija swój obwód: 3 średnice i jeszcze kawałek.', domyslne: {},
    html: function (host) {
      var q = szk(host, '400 196', 'Koło toczące się po linii z odmierzonymi średnicami'), D = 88, R = 44, x0 = 58, y0 = 128, t = 0, et = -1;
      function rys(u) {
        var c = Math.PI * D * u, X = x0 + c, a = 2 * Math.PI * u, o = '', i;
        for (i = 0; i < 3; i++) o += '<path d="M' + (x0 + i * D) + ' 150h' + D + '" style="stroke:' + (i % 2 ? KB : KA) + '" stroke-width="7"/>' + tx(x0 + (i + .5) * D, 172, 'd', i % 2 ? KB : KA, 16);
        o += '<path d="M' + (x0 + 3 * D) + ' 150h' + (Math.PI - 3) * D + '" style="stroke:' + ZL + '" stroke-width="7"/>' + tx(x0 + 3.07 * D, 190, '0,14 d', ZL, 14.5);
        for (i = 0; i <= 3; i++) o += '<path d="M' + (x0 + i * D) + ' 142v16" style="stroke:var(--text)" stroke-width="1.6"/>';
        o += '<path d="M20 ' + y0 + 'H390" style="stroke:var(--text-soft)" stroke-width="1.5"/><path d="M' + x0 + ' ' + y0 + 'h' + c.toFixed(1) + '" style="stroke:' + KC + '" stroke-width="6"/>';
        o += '<circle cx="' + X.toFixed(1) + '" cy="' + (y0 - R) + '" r="' + R + '" style="fill:var(--accent-soft,#e3eef5);stroke:var(--text)" stroke-width="2"/>';
        if (u < .999) { var s = Math.PI / 2, e = s - 2 * Math.PI * (1 - u) + .001, l = 1 - u > .5 ? 1 : 0; o += '<path d="M' + P(X + R * Math.cos(s), y0 - R + R * Math.sin(s)) + 'A' + R + ' ' + R + ' 0 ' + l + ' 0 ' + P(X + R * Math.cos(e), y0 - R + R * Math.sin(e)) + '" fill="none" style="stroke:' + KC + '" stroke-width="6"/>'; }
        o += '<path d="M' + P(X - R * Math.sin(a), y0 - R + R * Math.cos(a)) + 'L' + P(X + R * Math.sin(a), y0 - R - R * Math.cos(a)) + '" style="stroke:var(--text)" stroke-width="2.4"/><circle cx="' + X.toFixed(1) + '" cy="' + (y0 - R) + '" r="3.5" style="fill:var(--text)"/>';
        q('svg').innerHTML = o; var n = u > .99 ? 1 : 0;
        if (n !== et) { et = n; q('w').innerHTML = n ? wiel('Obwód = π · d ≈ 3,14 · d') + 'Jeden obrót odwinął cały okrąg. To trzy średnice i jeszcze około 0,14 średnicy.' : 'Fioletowa linia to brzeg koła. Toczące się koło zostawia ją na prostej. Policz, ile średnic się zmieści.'; }
      }
      rys(0); KLOCKI.ui.anim(host, function (dt) { if (dt) { t += dt; rys(ss(tam(t, 2, 4))); } });
    }
  });

  KLOCKI.def('kolo-kawalki', {
    opis: 'Koło pocięte na jednakowe wycinki układa się prawie w prostokąt o bokach πr i r.', domyslne: {n: '16'},
    html: function (host, opc) {
      var q = szk(host, '400 212', 'Wycinki koła układane w prostokąt'), n = +opc.n || 16, t = 0, u = 0, et = -1, R = 84;
      wyb(q, {8: {n: '8 kawałków'}, 16: {n: '16'}, 32: {n: '32'}}, String(n), function (z) { n = +z; et = -1; rys(); });
      function rys() {
        var o = '', i, w = 2 * Math.PI / n, h = R * Math.cos(w / 2), b = 2 * R * Math.sin(w / 2), v = ss(u), cx = 200, cy = 100, L0 = cx - (n / 2 + .5) * b / 2 + b / 2;
        for (i = 0; i < n; i++) {
          var gora = i < n / 2, k = gora ? i : n - 1 - i, a0 = -Math.PI + (i + .5) * w;                       // kierunek środka wycinka w kole
          var a1 = gora ? -Math.PI / 2 : Math.PI / 2, d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
          var tx1 = L0 + k * b + (gora ? 0 : b / 2) - b / 4, ty1 = gora ? cy + h / 2 : cy - h / 2;
          var X = cx + (tx1 - cx) * v, Y = cy + (ty1 - cy) * v, a = a0 + d * v;
          o += '<path d="M' + P(X, Y) + 'L' + P(X + R * Math.cos(a - w / 2), Y + R * Math.sin(a - w / 2)) + 'A' + R + ' ' + R + ' 0 0 1 ' + P(X + R * Math.cos(a + w / 2), Y + R * Math.sin(a + w / 2)) + 'Z" style="fill:' + (gora ? KA : KB) + ';stroke:var(--surface,#fff)" fill-opacity=".62" stroke-width="1.2"/>';
        }
        if (v > .97) o += tx(200, 206, 'połowa obwodu: πr', 0, 15) + '<path d="M' + (200 + Math.PI * R / 2 + 14) + ' ' + (cy - R / 2) + 'v' + R + '" style="stroke:var(--text)" stroke-width="1.8"/>' + tx(200 + Math.PI * R / 2 + 24, cy + 5, 'r', 0, 17, 'start');
        q('svg').innerHTML = o; var e = v > .97 ? 1 : 0;
        if (e !== et) { et = e; q('w').innerHTML = e ? wiel('P = πr · r = πr²') + 'Górę i dół tworzy brzeg koła, po połowie. Im więcej kawałków, tym bliżej prawdziwego prostokąta.' : 'Koło pocięte jak pizza. Niebieska połowa i pomarańczowa połowa zaraz się rozłożą i wsuną jedna w drugą.'; }
      }
      rys(); KLOCKI.ui.anim(host, function (dt) { if (dt) { t += dt; u = tam(t, 2.4, 3.6); rys(); } });
    }
  });

  function pi(k) { return (k === 1 ? '' : L(k)) + 'π'; }
  var FIG = {
    pierscien: {n: 'Pierścień', r: function (r) { var k = 96 / (r + 2), c = 106; return '<circle cx="200" cy="' + c + '" r="' + (r + 2) * k + '" style="fill:' + KC + ';stroke:var(--text)" fill-opacity=".4" stroke-width="2"/><circle cx="200" cy="' + c + '" r="' + r * k + '" style="fill:var(--surface,#fff);stroke:var(--text)" stroke-width="2"/><path d="M200 ' + c + 'h' + r * k + '" style="stroke:var(--text)" stroke-width="2"/>' + tx(200 + r * k / 2, c - 7, r, 0, 15) + '<path d="M200 ' + c + 'L' + P(200 - (r + 2) * k * .8, c + (r + 2) * k * .6) + '" style="stroke:var(--text)" stroke-width="2"/>' + tx(200 - (r + 1.1) * k * .8 - 5, c + (r + 1.1) * k * .6 - 8, r + 2, 0, 15); },
      w: function (r) { var R = r + 2; return ['Duże koło minus małe', 'π · ' + R + '² − π · ' + r + '² = ' + pi(R * R) + ' − ' + pi(r * r), R * R - r * r, 0]; }},
    okno: {n: 'Okno', r: function (r) { var k = Math.min(17, 190 / (r + r + 1)), a = 2 * r * k, b = (r + 1) * k, x = 200 - a / 2, y = 12 + r * k; return '<path d="M' + P(x, y) + 'A' + r * k + ' ' + r * k + ' 0 0 1 ' + P(x + a, y) + 'Z" style="fill:' + KB + ';stroke:var(--text)" fill-opacity=".4" stroke-width="2"/><rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '" style="fill:' + KA + ';stroke:var(--text)" fill-opacity=".3" stroke-width="2"/>' + tx(200, y + b - 8, 2 * r, 0, 15) + tx(x + a + 14, y + b / 2 + 5, r + 1, 0, 15, 'start'); },
      w: function (r) { return ['Prostokąt i pół koła. Średnica to szerokość okna, więc r = ' + r, 2 * r + ' · ' + (r + 1) + ' + π · ' + r + '² : 2', r * r / 2, 2 * r * (r + 1)]; }},
    reszta: {n: 'Kwadrat bez koła', r: function () { return '<rect x="110" y="14" width="180" height="180" style="fill:' + KA + ';stroke:var(--text)" fill-opacity=".35" stroke-width="2"/><circle cx="200" cy="104" r="90" style="fill:var(--surface,#fff);stroke:var(--text)" stroke-width="2"/><path d="M200 104h90" style="stroke:var(--text)" stroke-width="2"/>'; }, p: function (r) { return tx(245, 97, r, 0, 16) + tx(100, 109, 2 * r, 0, 16, 'end'); },
      w: function (r) { return ['Bok kwadratu to średnica: ' + 2 * r, (2 * r) + '² − π · ' + r + '²', -r * r, 4 * r * r]; }},
    listek: {n: 'Cztery ćwiartki', r: function () { var o = '<rect x="110" y="14" width="180" height="180" style="fill:' + KA + ';stroke:var(--text)" fill-opacity=".35" stroke-width="2"/>'; [[110, 14, 200, 14, 110, 104, 1], [290, 14, 290, 104, 200, 14, 1], [290, 194, 200, 194, 290, 104, 1], [110, 194, 110, 104, 200, 194, 1]].forEach(function (c) { o += '<path d="M' + c[0] + ' ' + c[1] + 'L' + c[2] + ' ' + c[3] + 'A90 90 0 0 1 ' + c[4] + ' ' + c[5] + 'Z" style="fill:' + KB + ';stroke:var(--text)" fill-opacity=".55" stroke-width="2"/>'; }); return o; }, p: function (r) { return tx(148, 34, r, 0, 16) + tx(100, 109, 2 * r, 0, 16, 'end'); },
      w: function (r) { return ['Cztery ćwiartki to jedno całe koło. Zostaje niebieski środek', (2 * r) + '² − π · ' + r + '²', -r * r, 4 * r * r]; }}
  };
  KLOCKI.def('kolo-figury', {
    opis: 'Pola figur zbudowanych z kół: pierścień, okno z półkolem, kwadrat bez koła, cztery ćwiartki.', domyslne: {f: 'pierscien', r: '3'},
    html: function (host, opc) {
      var q = szk(host, '400 208', 'Figura zbudowana z koła'), f = FIG[opc.f] ? opc.f : 'pierscien', r = +opc.r || 3, ok = false;
      wyb(q, FIG, f, function (z) { f = z; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Promień', 1, 8, 1, r, function (v, e) { r = v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var Z = FIG[f], w = Z.w(r), a = w[2], b = w[3], zap = b ? (a < 0 ? b + ' − ' + pi(-a) : b + ' + ' + pi(a)) : pi(a);
        q('svg').innerHTML = Z.r(r) + (Z.p ? Z.p(r) : '');
        q('w').innerHTML = '<div>' + w[0] + '.</div><div>P = ' + w[1] + '</div>' + wiel('P = ' + zap + ' cm² ≈ ' + L(b + a * 3.14) + ' cm²');
      }
      ok = true; rys();
    }
  });
})();
