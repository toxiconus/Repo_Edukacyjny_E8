/* KLOCKI: liczby w praktyce (MAT-L03).
   os-skok      skok po osi liczbowej: a + b albo a − b, także na liczbach ujemnych (animacja w pętli)
   os-zaokr     zaokrąglanie jako wybór bliższej kreski. Opcja k = 10 | 100 | 1 | 0.1
   dzial-klik   kolejność działań: uczeń klika znak, który wykonuje się jako następny
   rzym-buduj   liczba rzymska składana z tysięcy, setek, dziesiątek i jedności */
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

  function m(v) { return L(v, 2).replace('-', '−'); }
  function od(x, y, X, Y, k, w) { return '<path d="M' + (+x).toFixed(1) + ' ' + (+y).toFixed(1) + 'L' + (+X).toFixed(1) + ' ' + (+Y).toFixed(1) + '" style="stroke:' + k + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>'; }

  KLOCKI.def('os-skok', {
    opis: 'Dodawanie i odejmowanie jako skok po osi liczbowej, także przez zero.', domyslne: {a: '-3', b: '5', d: '+'},
    html: function (host, opc) {
      var q = szk(host, '400 118', 'Oś liczbowa od minus 12 do 12 i skok'), D = {'+': {n: 'a + b'}, '-': {n: 'a − b'}}, d = opc.d === '-' ? '-' : '+', a = +opc.a, b = +opc.b, t = 0, ok = false;
      wyb(q, D, d, function (k) { d = k; t = 0; rys(0); });
      q('s').appendChild(KLOCKI.ui.suwak('a', -6, 6, 1, a, function (v, e) { a = +v; e.textContent = m(a); t = 0; if (ok) rys(0); }));
      q('s').appendChild(KLOCKI.ui.suwak('b', -6, 6, 1, b, function (v, e) { b = +v; e.textContent = m(b); t = 0; if (ok) rys(0); }));
      function X(v) { return 200 + v * 15; }
      function rys(u) {
        var o = od(12, 84, 388, 84, 'var(--text)', 2.4), i, r = d === '+' ? b : -b, w = a + r, x = X(a + r * u), hh = Math.min(52, 14 + Math.abs(r) * 7), y = 84 - 4 * hh * u * (1 - u);
        for (i = -12; i <= 12; i++) o += od(X(i), i ? 79 : 74, X(i), i ? 89 : 94, i ? 'var(--text)' : ZL, i ? 1.6 : 3) + (i % 2 ? '' : tx(X(i), 108, m(i), i ? TS : ZL, 13));
        if (r) o += '<path d="M' + X(a) + ' 84Q' + (X(a) + X(w)) / 2 + ' ' + (84 - 2 * hh) + ' ' + X(w) + ' 84" fill="none" style="stroke:' + (r > 0 ? KA : KB) + '" stroke-width="3" stroke-dasharray="' + (u >= 1 ? 'none' : '5 5') + '" opacity="' + (u >= 1 ? 1 : .45) + '"/>' + tx((X(a) + X(w)) / 2, 84 - hh - 7, (r > 0 ? '+' : '−') + Math.abs(r), r > 0 ? KA : KB, 16);
        o += '<circle cx="' + X(a) + '" cy="84" r="5.5" style="fill:var(--surface,#fff);stroke:var(--text)" stroke-width="2.4"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" style="fill:' + KC + '"/>';
        q('svg').innerHTML = o;
        var ns = function (v) { return v < 0 ? '(' + m(v) + ')' : m(v); }, tr = wiel(m(a) + (d === '+' ? ' + ' : ' − ') + ns(b) + ' = ' + (u >= 1 ? m(w) : '?')) + (r === 0 ? 'Stoisz w miejscu.' : r > 0 ? 'Skok w <b>prawo</b> o ' + r + '.' : 'Skok w <b>lewo</b> o ' + -r + '.') + (d === '-' && b < 0 ? ' Odjęcie liczby ujemnej to dodanie: ' + m(a) + ' + ' + -b + '.' : d === '+' && b < 0 ? ' Dodanie liczby ujemnej to odejmowanie: ' + m(a) + ' − ' + -b + '.' : '');
        if (q('w')._t !== tr) { q('w')._t = tr; q('w').innerHTML = tr; }
      }
      ok = true; rys(0); KLOCKI.ui.anim(host, function (dt) { if (!dt) return; t += dt; var x = t % 6.5; rys(x < 1.6 ? 0 : x < 3 ? ss((x - 1.6) / 1.4) : 1); });
    }
  });

  var ZK = {10: {n: 'do dziesiątek', k: 10, z: 0}, 100: {n: 'do setek', k: 100, z: 0}, 1: {n: 'do jedności', k: 1, z: 1}, 0.1: {n: 'do części dziesiątych', k: .1, z: 2}};
  KLOCKI.def('os-zaokr', {
    opis: 'Zaokrąglanie: do której kreski jest bliżej; w połowie w górę.', domyslne: {k: '10', c: '7'},
    html: function (host, opc) {
      var q = szk(host, '400 104', 'Fragment osi między dwiema kreskami'), z = ZK[opc.k] ? opc.k : '10', c = +opc.c || 7, B = {10: 340, 100: 1400, 1: 12, 0.1: 3.4}, ok = false;
      wyb(q, {10: ZK[10], 100: ZK[100], 1: ZK[1], 0.1: ZK[.1]}, String(z), function (k) { z = k; rys(); });
      q('s').appendChild(KLOCKI.ui.suwak('Kolejna cyfra', 0, 9, 1, c, function (v, e) { c = +v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var Z = ZK[z], d = B[z], g = d + Z.k, v = d + Z.k * c / 10, f = function (x) { return x.toFixed(Z.z).replace('.', ','); }, f0 = function (x) { return x.toFixed(Math.max(0, Z.z - 1)).replace('.', ','); }, w = c >= 5, o = od(24, 62, 376, 62, 'var(--text)', 2.4), i, X = function (n) { return 50 + n * 30; };
        for (i = 0; i <= 10; i++) o += od(X(i), i % 10 ? (i === 5 ? 54 : 57) : 48, X(i), i % 10 ? (i === 5 ? 70 : 67) : 76, i % 10 ? 'var(--text)' : KA, i % 10 ? 1.8 : 4);
        o += tx(50, 96, f0(d), w ? TS : KA, w ? 15 : 19) + tx(350, 96, f0(g), w ? KA : TS, w ? 19 : 15) + tx(200, 90, 'połowa', TS, 12.5);
        if (c) o += '<path d="M' + X(c) + ' 36H' + (w ? 344 : 56) + 'm' + (w ? '-8 -6l8 6l-8 6' : '8 -6l-8 6l8 6') + '" fill="none" style="stroke:' + KB + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
        o += '<circle cx="' + X(c) + '" cy="62" r="7" style="fill:' + KC + '"/>' + tx(X(c), 24, f(v), KC, 17);
        q('svg').innerHTML = o; q('w').innerHTML = wiel(f(v) + ' ≈ ' + f0(w ? g : d)) + (c === 5 ? 'Dokładnie w połowie. Umowa: idziemy <b>w górę</b>.' : c === 0 ? 'Liczba już stoi na kresce.' : 'Cyfra ' + c + (w ? ' to 5 lub więcej: <b>w górę</b>.' : ' jest mniejsza od 5: <b>w dół</b>.'));
      }
      ok = true; rys();
    }
  });

  var DZ = ['12 − 2 · 5', '( 12 − 2 ) · 5', '24 : 4 · 2', '20 − 8 + 3', '18 − 2 · 3 ^2', '2 · ( 9 − 4 ) + 6 : 3', '( 7 − 3 ) ^2 : 8'];
  KLOCKI.def('dzial-klik', {
    opis: 'Kolejność działań: kliknij znak działania, które wykonasz jako następne.', domyslne: {},
    html: function (host) {
      var i = 0, T, H, W, B; host.innerHTML = '<div class="h" style="line-height:1.7"></div><div class="r" style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;font:700 22px/1.3 system-ui,sans-serif;min-height:56px;margin:4px 0"></div><div class="w" aria-live="polite" style="' + RAMKA + '"></div><div class="b" style="margin-top:10px"></div>';
      H = host.querySelector('.h'); var R = host.querySelector('.r'); W = host.querySelector('.w'); B = host.querySelector('.b');
      function dobry() { // numer znaku, który trzeba wykonać teraz
        var p = T.indexOf(')'), a = 0, b = T.length, k; if (p >= 0) { b = p; for (a = p; T[a] !== '('; a--); a++; }
        for (k = a; k < b; k++) if (T[k] === '^2') return k;
        for (k = a; k < b; k++) if (T[k] === '·' || T[k] === ':') return k;
        for (k = a; k < b; k++) if (T[k] === '+' || T[k] === '−') return k; return -1;
      }
      function licz(k) {
        var a = T[k - 1], z = T[k], b = T[k + 1], w; if (z === '^2') { w = a * a; T.splice(k - 1, 2, w); } else { w = z === '·' ? a * b : z === ':' ? a / b : z === '+' ? a + b : a - b; T.splice(k - 1, 3, w); }
        for (var j = 0; j < T.length - 2; j++) if (T[j] === '(' && T[j + 2] === ')') T.splice(j, 3, T[j + 1]);
        return (z === '^2' ? a + '² = ' : a + ' ' + z + ' ' + b + ' = ') + w;
      }
      function pisz() { return T.map(function (x) { return x === '^2' ? '²' : m2(x); }).join(' ').replace(/ ²/g, '²').replace(/\( /g, '(').replace(/ \)/g, ')'); }
      function m2(x) { return typeof x === 'number' ? m(x) : x; }
      function rys() {
        R.textContent = '';
        T.forEach(function (x, k) {
          if (typeof x === 'number' || x === '(' || x === ')') { var s = document.createElement('span'); s.textContent = m2(x); R.appendChild(s); return; }
          var b = KLOCKI.ui.btn(x === '^2' ? '²' : x, function () {
            if (k === dobry()) { var g = licz(k), kon = T.length === 1; H.innerHTML += '<div>= ' + pisz() + '</div>'; W.innerHTML = '<b style="color:' + OK + '">Dobrze.</b> ' + g + (kon ? '. Wynik: <b>' + m2(T[0]) + '</b>.' : '. Co teraz?'); rys(); }
            else W.innerHTML = '<b style="color:' + ZL + '">Jeszcze nie to.</b> Najpierw nawias, potem potęga, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie. Równe rangą: od lewej.';
          }); b.setAttribute('aria-label', 'Wykonaj działanie ' + (x === '^2' ? 'do kwadratu' : x)); b.style.cssText += ';min-width:44px;min-height:44px;font-size:20px;padding:4px 10px'; R.appendChild(b);
        });
      }
      function start() { T = DZ[i].split(' ').map(function (x) { return /^\d+$/.test(x) ? +x : x; }); H.innerHTML = '<div><b>Przykład ' + (i + 1) + ' z ' + DZ.length + ':</b> ' + pisz() + '</div>'; W.textContent = 'Kliknij znak działania, które wykonasz jako pierwsze.'; rys(); }
      B.appendChild(gl(KLOCKI.ui.btn('Następny przykład', function () { i = (i + 1) % DZ.length; start(); }))); start();
    }
  });

  var RZ = [['', 'M', 'MM', 'MMM'], ['', 'C', 'CC', 'CCC', 'CD', 'D', 'DC', 'DCC', 'DCCC', 'CM'], ['', 'X', 'XX', 'XXX', 'XL', 'L', 'LX', 'LXX', 'LXXX', 'XC'], ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']];
  KLOCKI.def('rzym-buduj', {
    opis: 'Liczba rzymska składana osobno z tysięcy, setek, dziesiątek i jedności.', domyslne: {n: '1944'},
    html: function (host, opc) {
      var q = szk(host, '', ''), n = ('000' + (opc.n || 1944)).slice(-4).split('').map(Number), N = ['Tysiące', 'Setki', 'Dziesiątki', 'Jedności'], K = [KC, KA, OK, KB], W = [1000, 100, 10, 1], ok = false;
      N.forEach(function (e0, i) { q('s').appendChild(KLOCKI.ui.suwak(e0, 0, i ? 9 : 2, 1, n[i], function (v, e) { n[i] = +v; e.textContent = String(v); if (ok) rys(); })); });
      function rys() {
        var su = n[0] * 1000 + n[1] * 100 + n[2] * 10 + n[3];
        q('g').innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;min-height:64px">' + n.map(function (c, i) { return c ? '<span style="text-align:center;color:' + K[i] + '"><b style="font-size:30px;letter-spacing:1px">' + RZ[i][c] + '</b><span style="display:block;font-size:14px">' + c * W[i] + '</span></span>' : ''; }).join('') + '</div>';
        var od4 = n.map(function (c, i) { return i && (c === 4 || c === 9) ? RZ[i][c] + ' to ' + (c === 4 ? 5 : 10) * W[i] + ' − ' + W[i] : ''; }).filter(Boolean);
        q('w').innerHTML = su ? wiel(su + ' = ' + n.map(function (c, i) { return RZ[i][c]; }).join('')) + (od4.length ? 'Mniejszy znak przed większym się odejmuje: ' + od4.join('; ') + '.' : 'Znaki stoją od największego, więc wszystkie się dodają.') : 'Rzymianie nie mieli znaku na zero.';
      }
      ok = true; rys();
    }
  });
})();
