/* KLOCKI: symetrie (MAT-G06).
   sym-odbicie  trójkąt w układzie współrzędnych odbija się względem osi y, osi x albo obraca o 180° wokół początku układu (tam i z powrotem). Opcja o = y | x | s
   sym-osie     figury: ile mają osi symetrii i czy mają środek symetrii; najpierw pytanie, potem odkrycie. Opcja f
   sym-rowno    punkt na symetralnej (tak samo daleko od końców) i na dwusiecznej (tak samo daleko od ramion); suwak. Opcja t = symetralna | dwusieczna */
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

  function od(x, y, X, Y, k, w, d) { return '<path d="M' + (+x).toFixed(1) + ' ' + (+y).toFixed(1) + 'L' + (+X).toFixed(1) + ' ' + (+Y).toFixed(1) + '" style="stroke:' + k + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function kr(x, y, k, r) { return '<circle cx="' + (+x).toFixed(1) + '" cy="' + (+y).toFixed(1) + '" r="' + (r || 4.5) + '" style="fill:' + k + '"/>'; }
  function m(v) { return String(v).replace('-', '−'); }

  var TO = {y: {n: 'Względem osi y', z: 'Zmienia się znak <b>x</b>.'}, x: {n: 'Względem osi x', z: 'Zmienia się znak <b>y</b>.'}, s: {n: 'Względem punktu (0, 0)', z: 'Zmieniają się <b>oba</b> znaki. To obrót o 180°.'}};
  KLOCKI.def('sym-odbicie', {
    opis: 'Odbicie trójkąta względem osi układu i względem początku układu: co dzieje się ze współrzędnymi.', domyslne: {o: 'y'},
    html: function (host, opc) {
      var q = szk(host, '400 268', 'Trójkąt i jego odbicie w układzie współrzędnych'), o0 = TO[opc.o] ? opc.o : 'y', t = 0, u = 0, et = '', K = 25, A = [[1, 1], [5, 2], [2, 4]], N = ['A', 'B', 'C'];
      wyb(q, TO, o0, function (z) { o0 = z; t = 0; u = 0; et = ''; rys(); });
      function S(p) { return [200 + p[0] * K, 134 - p[1] * K]; }
      function rys() {
        var o = '', i, v = ss(u), c = 1 - 2 * v, f = Math.PI * v;
        for (i = -7; i <= 7; i++) o += od(200 + i * K, 9, 200 + i * K, 259, 'var(--border,#dfe4ea)', 1); for (i = -5; i <= 5; i++) o += od(25, 134 + i * K, 375, 134 + i * K, 'var(--border,#dfe4ea)', 1);
        o += od(18, 134, 382, 134, o0 === 'x' ? KC : TS, o0 === 'x' ? 4 : 2) + od(200, 6, 200, 262, o0 === 'y' ? KC : TS, o0 === 'y' ? 4 : 2) + (o0 === 's' ? kr(200, 134, KC, 7) : '') + tx(386, 128, 'x', TS, 14) + tx(212, 16, 'y', TS, 14);
        function fig(P, k, op) { return '<polygon points="' + P.map(function (p) { return S(p).map(function (z) { return z.toFixed(1); }).join(','); }).join(' ') + '" style="fill:' + k + ';stroke:' + k + '" fill-opacity="' + op + '" stroke-width="2.4" stroke-linejoin="round"/>'; }
        var B = A.map(function (p) { return o0 === 'y' ? [p[0] * c, p[1]] : o0 === 'x' ? [p[0], p[1] * c] : [p[0] * Math.cos(f) - p[1] * Math.sin(f), p[0] * Math.sin(f) + p[1] * Math.cos(f)]; });
        if (v > .95) A.forEach(function (p, j) { var a = S(p), b = S(B[j]); o += od(a[0], a[1], b[0], b[1], TS, 1.5, '4 5'); });
        o += fig(A, KA, .3) + fig(B, KB, .35);
        A.forEach(function (p, j) { var a = S(p), b = S(B[j]); o += kr(a[0], a[1], KA) + tx(a[0] + (j === 1 ? 12 : j ? 0 : -9), a[1] + (j === 2 ? -9 : j === 1 ? 5 : 15), N[j], KA, 15); if (v > .95) { var d = o0 === 'y' ? [-1, 1] : o0 === 'x' ? [1, -1] : [-1, -1]; o += kr(b[0], b[1], KB) + tx(b[0] + d[0] * (j === 1 ? 13 : j ? 0 : -9), b[1] + (d[1] > 0 ? (j === 2 ? -9 : j === 1 ? 5 : 15) : (j === 2 ? 19 : j === 1 ? 5 : -7)), N[j] + '′', KB, 15); } });
        q('svg').innerHTML = o; var e = v > .95 ? 1 : 0;
        if (et !== o0 + e) { et = o0 + e; var w = function (p) { return '(' + m(p[0] * (o0 === 'x' ? 1 : -1)) + ', ' + m(p[1] * (o0 === 'y' ? 1 : -1)) + ')'; }; q('w').innerHTML = e ? A.map(function (p, j) { return '<div>' + N[j] + ' = (' + p[0] + ', ' + p[1] + ') → ' + N[j] + '′ = <b>' + w(p) + '</b></div>'; }).join('') + TO[o0].z : 'Niebieski trójkąt ABC stoi w miejscu. Pomarańczowy to jego kopia. Zgadnij współrzędne A′, zanim się pojawią.'; }
      }
      rys(); KLOCKI.ui.anim(host, function (dt) { if (dt) { t += dt; u = tam(t, 3, 2.2); rys(); } });
    }
  });

  function wiele(n, r, a0) { var P = [], i; for (i = 0; i < n; i++) P.push([200 + r * Math.cos(a0 + 2 * Math.PI * i / n), 104 + r * Math.sin(a0 + 2 * Math.PI * i / n)]); return P; }
  function pros(k) { var r = 96, a = k * Math.PI / 180; return [200 - r * Math.cos(a), 104 + r * Math.sin(a), 200 + r * Math.cos(a), 104 - r * Math.sin(a)]; }
  var FI = {
    kwadrat: {n: 'Kwadrat', P: [[140, 44], [260, 44], [260, 164], [140, 164]], o: [0, 45, 90, 135], s: 1, w: 'Dwie przez środki boków i dwie przekątne.'},
    prostokat: {n: 'Prostokąt', P: [[115, 60], [285, 60], [285, 148], [115, 148]], o: [0, 90], s: 1, w: 'Przekątna nie jest osią: po złożeniu wzdłuż niej rogi się nie pokrywają.'},
    romb: {n: 'Romb', P: [[200, 34], [285, 104], [200, 174], [115, 104]], o: [0, 90], s: 1, w: 'Osiami są przekątne.'},
    rownoleglobok: {n: 'Równoległobok', P: [[150, 60], [290, 60], [250, 148], [110, 148]], o: [], s: 1, w: 'Osi nie ma, ale obrót o 180° nakłada go na siebie.'},
    trapez: {n: 'Trapez równoramienny', P: [[150, 60], [250, 60], [290, 148], [110, 148]], o: [90], s: 0, w: 'Oś przechodzi przez środki podstaw.'},
    rownoboczny: {n: 'Trójkąt równoboczny', P: wiele(3, 84, -Math.PI / 2), o: [90, 30, 150], s: 0, w: 'Po obrocie o 180° czubek jest na dole. Osiami są trzy wysokości.'},
    szesciokat: {n: 'Sześciokąt foremny', P: wiele(6, 80, 0), o: [0, 30, 60, 90, 120, 150], s: 1, w: 'Tyle osi, ile boków. Tak jest w każdym wielokącie foremnym.'}
  };
  KLOCKI.def('sym-osie', {
    opis: 'Ile osi symetrii ma figura i czy ma środek symetrii: najpierw zgadnij, potem odkryj.', domyslne: {f: 'prostokat'},
    html: function (host, opc) {
      var q = szk(host, '400 208', 'Figura i jej osie symetrii'), f = FI[opc.f] ? opc.f : 'prostokat', p = false, b;
      wyb(q, FI, f, function (z) { f = z; p = false; rys(); });
      b = gl(KLOCKI.ui.btn('Pokaż osie', function () { p = !p; rys(); })); q('b').appendChild(b); q('b').style.marginTop = '8px';
      function rys() {
        var Z = FI[f], o = '<polygon points="' + Z.P.map(function (a) { return a.join(','); }).join(' ') + '" style="fill:' + KA + ';stroke:var(--text)" fill-opacity=".28" stroke-width="2.4" stroke-linejoin="round"/>', n = Z.o.length;
        if (p) { Z.o.forEach(function (k) { var a = pros(k); o += od(a[0], a[1], a[2], a[3], ZL, 2.4, '9 6'); }); if (Z.s) o += kr(200, 104, KC, 6.5); }
        q('svg').innerHTML = o; b.textContent = p ? 'Ukryj' : 'Pokaż osie';
        q('w').innerHTML = p ? wiel('Osie symetrii: ' + n) + (Z.s ? 'Ma środek symetrii (fioletowy punkt). ' : 'Nie ma środka symetrii. ') + Z.w : 'Ile osi symetrii ma ta figura? Czy ma środek symetrii? Zgadnij i sprawdź.';
      }
      rys();
    }
  });

  var RW = {symetralna: {n: 'Symetralna odcinka'}, dwusieczna: {n: 'Dwusieczna kąta'}};
  KLOCKI.def('sym-rowno', {
    opis: 'Punkt symetralnej jest tak samo daleko od końców odcinka, punkt dwusiecznej tak samo daleko od ramion kąta.', domyslne: {t: 'symetralna', p: '5'},
    html: function (host, opc) {
      var q = szk(host, '400 220', 'Punkt P i dwie równe odległości'), z = RW[opc.t] ? opc.t : 'symetralna', p = +opc.p || 5, ok = false;
      wyb(q, RW, z, function (k) { z = k; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Położenie P', 1, 10, 1, p, function (v, e) { p = v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var o = '';
        if (z === 'symetralna') {
          var y = 190 - p * 16, d = Math.hypot(100, 190 - y) / 20;
          o = od(200, 8, 200, 214, KC, 3, '9 6') + od(100, 190, 300, 190, 'var(--text)', 3) + od(100, 190, 200, y, KA, 3.5) + od(300, 190, 200, y, KB, 3.5) + '<path d="M200 178h12v12" fill="none" style="stroke:var(--text)" stroke-width="1.8"/>' + od(150, 184, 150, 196, 'var(--text)', 2) + od(250, 184, 250, 196, 'var(--text)', 2) + kr(100, 190, 'var(--text)') + kr(300, 190, 'var(--text)') + kr(200, y, KC, 6) + tx(86, 196, 'A', 0, 17) + tx(314, 196, 'B', 0, 17) + tx(216, y - 3, 'P', KC, 17);
          q('w').innerHTML = wiel('PA = PB ≈ ' + L(d, 1) + ' cm') + 'Fioletowa prosta jest prostopadła do AB i przecina go w połowie. Przesuwaj P: oba odcinki zmieniają się razem.';
        } else {
          var f = 25 * Math.PI / 180, r = 60 + p * 24, X = 40 + r * Math.cos(f), Y = 200 - r * Math.sin(f), h = r * Math.sin(f), c = r * Math.cos(f), gx = 40 + c * Math.cos(2 * f), gy = 200 - c * Math.sin(2 * f);
          o = od(40, 200, 40 + 350 * Math.cos(f), 200 - 350 * Math.sin(f), KC, 3, '9 6') + od(40, 200, 392, 200, 'var(--text)', 3) + od(40, 200, 40 + 240 * Math.cos(2 * f), 200 - 240 * Math.sin(2 * f), 'var(--text)', 3) + od(X, Y, X, 200, KB, 3.5) + od(X, Y, gx, gy, KA, 3.5) + '<path d="M' + (X - 10) + ' 200v-10h10" fill="none" style="stroke:var(--text)" stroke-width="1.6"/>';
          var ux = -Math.cos(2 * f) * 10, uy = Math.sin(2 * f) * 10, wx = (X - gx) / h * 10, wy = (Y - gy) / h * 10; o += '<path d="M' + (gx + ux) + ' ' + (gy + uy) + 'l' + wx + ' ' + wy + 'l' + -ux + ' ' + -uy + '" fill="none" style="stroke:var(--text)" stroke-width="1.6"/>' + kr(X, Y, KC, 6) + tx(X + 14, Y - 8, 'P', KC, 17) + tx(98, 193, '25°', 0, 13) + tx(88, 166, '25°', 0, 13);
          q('w').innerHTML = wiel('Obie odległości ≈ ' + L(h / 20, 1) + ' cm') + 'Fioletowa półprosta dzieli kąt 50° na dwa po 25°. Odległość od ramienia mierzysz pod kątem prostym.';
        }
        q('svg').innerHTML = o;
      }
      ok = true; rys();
    }
  });
})();
