/* KLOCKI: mol i gazy (SVG).
   mol-gazu {n="1"}            trzy różne gazy w jednakowych sześcianach: ta sama liczba cząsteczek i objętość, inna masa (prawo Avogadra)
   objetosci-gazow {r="NH3"}   objętości gazów przed i po reakcji, także z nadmiarem jednego substratu
   wzor-z-procentow {z="CH2O"} procenty masowe → mole atomów → stosunek → wzór elementarny → wzór rzeczywisty, krok po kroku */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', AK = 'var(--accent,#0d6868)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p) / p).replace('.', ','); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function los(n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }
  var AT = {H: ['#ffffff', 3.4], C: ['#334155', 5], O: ['#ef4444', 4.8], N: ['#3b82f6', 4.8], He: ['#a5d8e6', 4.2]};
  var CZ = {H2: [['H', -2.8, 0], ['H', 2.8, 0]], O2: [['O', -3.8, 0], ['O', 3.8, 0]], N2: [['N', -3.8, 0], ['N', 3.8, 0]], CO2: [['O', -8, 0], ['O', 8, 0], ['C', 0, 0]], CH4: [['H', -4.6, -3.6], ['H', 4.6, -3.6], ['H', -4.6, 3.6], ['H', 4.6, 3.6], ['C', 0, 0]], NH3: [['H', -4.8, 3], ['H', 4.8, 3], ['H', 0, 5.6], ['N', 0, 0]], CO: [['C', -3.8, 0], ['O', 3.8, 0]], C3H8: [['C', -8, 1.5], ['C', 0, -1.5], ['C', 8, 1.5], ['H', -12, 0], ['H', 12, 0], ['H', 0, -7]], H2O: [['H', -4.6, 3.2], ['H', 4.6, 3.2], ['O', 0, 0]]};
  function cz(w, x, y, k, a) { return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (a || 0).toFixed(0) + ') scale(' + (k || 1) + ')">' + CZ[w].map(function (q) { var t = AT[q[0]]; return '<circle cx="' + q[1] + '" cy="' + q[2] + '" r="' + t[1] + '" fill="' + t[0] + '" stroke="#475569" stroke-width=".9"/>'; }).join('') + '</g>'; }

  /* ------------------------------------------------ mol gazu */
  var GA = {H2: ['H₂', 2], CH4: ['CH₄', 16], N2: ['N₂', 28], O2: ['O₂', 32], CO2: ['CO₂', 44]};
  KLOCKI.def('mol-gazu', {
    opis: 'Trzy gazy w jednakowych sześcianach: ta sama liczba cząsteczek i ta sama objętość, ale różna masa; suwak zmienia liczbę moli, przełącznik temperaturę.',
    domyslne: {n: 1},
    html: function (host, opc) {
      host.innerHTML = '<svg viewBox="0 0 400 214" style="display:block;width:100%;max-width:600px;margin:0 auto" role="img" aria-label="Trzy sześciany z gazami na wagach"></svg><div class="mg-s"></div><div class="mg-t"></div><div class="mg-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var g = host.querySelector('svg'), wy = host.querySelector('.mg-w'), n = Number(opc.n) || 1, T = 0, K = ['H2', 'O2', 'CO2'], ok = false, P = [];
      K.forEach(function (_, j) { for (var i = 0; i < 24; i++) P.push([j, i, ((i * 7 % 25) % 5 + .2 + .6 * los(i * 3 + j * 71 + 1)) / 5, (Math.floor((i * 7 % 25) / 5) + .2 + .6 * los(i * 5 + j * 37 + 2)) / 5, (los(i + j * 9) - .5) * .5, (los(i * 2 + j) - .5) * .5, los(i + 5) * 360]); });
      host.querySelector('.mg-s').appendChild(KLOCKI.ui.suwak('Liczba moli', .25, 2, .25, n, function (v, e) { n = v; e.textContent = L(v) + ' mol'; if (ok) op(); }));
      var c0 = KLOCKI.ui.chip('0 °C (warunki normalne)', true, function () { T = 0; ch(); }), c1 = KLOCKI.ui.chip('20 °C', false, function () { T = 20; ch(); }); host.querySelector('.mg-t').appendChild(c0); host.querySelector('.mg-t').appendChild(c1);
      function ch() { KLOCKI.ui.zaznacz(c0, T === 0); KLOCKI.ui.zaznacz(c1, T === 20); op(); }
      function V() { return n * 22.4 * (T ? 293.15 / 273.15 : 1); }
      function op() {
        var v = V(); wy.innerHTML = '<div>W każdym sześcianie: <b>' + L(v, 1) + ' dm³</b> gazu i <b>' + L(n * 6.02) + ' · 10²³ cząsteczek</b>.</div><div>Masy: ' + K.map(function (k) { return GA[k][0] + ' <b>' + L(n * GA[k][1]) + ' g</b>'; }).join(' · ') + '.</div><div style="font-size:14px">' + (T ? 'W 20 °C ten sam gaz zajmuje więcej miejsca: ok. 24 dm³ na mol. Wartości 22,4 używaj tylko dla 0 °C i 1013 hPa.' : 'Objętość: ' + L(n) + ' mol · 22,4 dm³/mol. Rodzaj gazu nie ma znaczenia.') + '</div>'; rys(0);
      }
      function rys(dt) {
        var b = 92 * Math.cbrt(V() / (2 * 22.4 * 1.0732)), o = '', d = b * .24, ile = Math.round(n * 12);
        K.forEach(function (k, j) {
          var X = 14 + j * 131 + (100 - b) / 2, Y = 148 - b, s = 'style="stroke:' + TS + '" stroke-width="1.6"';
          o += '<path d="M' + X + ' ' + Y + 'l' + d + ' ' + -d + 'h' + b + 'v' + b + 'l' + -d + ' ' + d + 'M' + (X + b) + ' ' + Y + 'l' + d + ' ' + -d + '" fill="none" ' + s + '/><rect x="' + X + '" y="' + Y + '" width="' + b + '" height="' + b + '" fill="#bee1f5" fill-opacity=".28" ' + s + '/>';
          P.forEach(function (p) { if (p[0] !== j || p[1] >= ile) return; if (dt) { p[2] += p[4] * dt; p[3] += p[5] * dt; p[6] += 40 * dt; if (p[2] < 0 || p[2] > 1) { p[4] = -p[4]; p[2] = Math.max(0, Math.min(1, p[2])); } if (p[3] < 0 || p[3] > 1) { p[5] = -p[5]; p[3] = Math.max(0, Math.min(1, p[3])); } } o += cz(k, X + 9 + p[2] * (b - 18), Y + 9 + p[3] * (b - 18), .72, p[6]); });
          o += '<path d="M' + (8 + j * 131) + ' 153h116l-8 12h-100z" style="fill:var(--text-muted,#7f8da0)"/><rect x="' + (32 + j * 131) + '" y="165" width="68" height="22" rx="4" fill="#0f172a"/><text x="' + (66 + j * 131) + '" y="181" text-anchor="middle" font-size="13.5" font-weight="700" font-family="ui-monospace,Menlo,monospace" fill="#a7f3d0">' + L(n * GA[k][1]) + ' g</text>' + tx(66 + j * 131, 206, GA[k][0], 'var(--text)', 15);
        });
        g.innerHTML = o;
      }
      ok = true; op(); KLOCKI.ui.anim(host, function (dt) { if (dt) rys(dt); });
    }
  });

  /* ------------------------------------------------ objętości gazów */
  var RE = {
    NH3: {n: 'Synteza amoniaku', r: 'N₂ + 3 H₂ → 2 NH₃', s: [['N2', 'N₂', 1], ['H2', 'H₂', 3]], p: [['NH3', 'NH₃', 2]], v: [2, 6]},
    H2O: {n: 'Spalanie wodoru', r: '2 H₂ + O₂ → 2 H₂O', s: [['H2', 'H₂', 2], ['O2', 'O₂', 1]], p: [], c: 'Woda po ochłodzeniu jest cieczą, więc nie liczy się do objętości gazów.', v: [4, 3]},
    CO: {n: 'Spalanie CO', r: '2 CO + O₂ → 2 CO₂', s: [['CO', 'CO', 2], ['O2', 'O₂', 1]], p: [['CO2', 'CO₂', 2]], v: [4, 2]},
    CH4: {n: 'Spalanie metanu', r: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', s: [['CH4', 'CH₄', 1], ['O2', 'O₂', 2]], p: [['CO2', 'CO₂', 1]], c: 'Woda po ochłodzeniu jest cieczą, więc nie liczy się do objętości gazów.', v: [2, 5]},
    C3H8: {n: 'Spalanie propanu', r: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', s: [['C3H8', 'C₃H₈', 1], ['O2', 'O₂', 5]], p: [['CO2', 'CO₂', 3]], c: 'Woda po ochłodzeniu jest cieczą, więc nie liczy się do objętości gazów.', v: [1, 6]}
  };
  KLOCKI.def('objetosci-gazow', {
    opis: 'Objętości gazów w reakcji: kostki po 1 dm³ przed i po, z nadmiarem jednego substratu; suwaki zmieniają objętości substratów.',
    domyslne: {r: 'NH3'},
    html: function (host, opc) {
      host.innerHTML = '<div class="og-t" style="margin-bottom:8px"></div><svg viewBox="0 0 400 206" style="display:block;width:100%;max-width:600px;margin:0 auto" role="img" aria-label="Objętości gazów przed i po reakcji"></svg><div class="og-s"></div><div class="og-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var t = host.querySelector('.og-t'), g = host.querySelector('svg'), sb = host.querySelector('.og-s'), wy = host.querySelector('.og-w'), k = RE[opc.r] ? opc.r : 'NH3', v = RE[k].v.slice(), cs = [];
      Object.keys(RE).forEach(function (q) { var c = KLOCKI.ui.chip(RE[q].n, q === k, function () { k = q; v = RE[k].v.slice(); cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === k); }); suw(); rys(); }); cs.push([c, q]); t.appendChild(c); });
      function suw() { sb.innerHTML = ''; RE[k].s.forEach(function (q, i) { var got = false; sb.appendChild(KLOCKI.ui.suwak(q[1], 0, 10, 1, v[i], function (x, e) { v[i] = x; e.textContent = x + ' dm³'; if (got) rys(); })); got = true; }); }
      function rzad(y, w, wz, ile, slaby) { var o = tx(48, y + 21, wz, 'var(--text)', 14.5, 'end'), i, pel = Math.floor(ile + 1e-9), r = ile - pel, W = 32; for (i = 0; i < pel + (r > 1e-9 ? 1 : 0); i++) { var sz = i < pel ? 1 : r; o += '<rect x="' + (56 + i * W) + '" y="' + y + '" width="' + (29 * sz) + '" height="30" rx="4" fill="#bee1f5" fill-opacity="' + (slaby ? .12 : .5) + '" style="stroke:' + (slaby ? 'var(--c-warn,#b06f1c)' : 'var(--border-strong,#94a3b8)') + '" stroke-width="1.4"' + (slaby ? ' stroke-dasharray="4 3"' : '') + '/>' + (sz > .6 ? cz(w, 56 + i * W + 14.5 * sz, y + 15, .85) : ''); } if (!ile) o += tx(58, y + 20, 'brak', TS, 13, 'start', 400); return o; }
      function rys() {
        var R = RE[k], x = Math.min(v[0] / R.s[0][2], v[1] / R.s[1][2]), re = [v[0] - x * R.s[0][2], v[1] - x * R.s[1][2]], o = '', y = 24, po = 0;
        o += tx(8, 14, 'przed reakcją', TS, 13, 'start', 400); R.s.forEach(function (q, i) { o += rzad(y, q[0], q[1], v[i]); y += 35; });
        y += 22; o += '<path d="M8 ' + (y - 24) + 'H392" style="stroke:var(--border,#e5e9ee)" stroke-width="1.5"/>' + tx(8, y - 7, 'po reakcji (gazy)', TS, 13, 'start', 400);
        R.p.forEach(function (q) { o += rzad(y, q[0], q[1], x * q[2]); po += x * q[2]; y += 35; });
        R.s.forEach(function (q, i) { if (re[i] > 1e-9) { o += rzad(y, q[0], q[1], re[i], true); po += re[i]; y += 35; } });
        if (!po) o += tx(58, y + 18, 'brak gazów', TS, 13, 'start', 400);
        g.innerHTML = o;
        var nad = re[0] > 1e-9 ? 0 : re[1] > 1e-9 ? 1 : -1;
        wy.innerHTML = '<div style="font-size:16.5px;font-weight:700">' + R.r + '</div>' + (x > 0 ? '<div>Reaguje: ' + R.s.map(function (q) { return L(x * q[2]) + ' dm³ ' + q[1]; }).join(' i ') + (R.p.length ? '. Powstaje: <b>' + R.p.map(function (q) { return L(x * q[2]) + ' dm³ ' + q[1]; }).join(', ') + '</b>' : '') + '.</div>' : '<div>Bez jednego z substratów nic nie zachodzi.</div>') + (nad >= 0 && x > 0 ? '<div style="color:var(--c-warn,#b06f1c)"><b>Nadmiar:</b> zostaje ' + L(re[nad]) + ' dm³ ' + R.s[nad][1] + ' (przerywana ramka).</div>' : x > 0 ? '<div style="color:var(--c-basic,#2e7d4f)">Substraty zmieszane dokładnie w stosunku ' + R.s[0][2] + ' : ' + R.s[1][2] + '.</div>' : '') + '<div>Objętość gazów: przed ' + L(v[0] + v[1]) + ' dm³, po ' + L(po) + ' dm³.</div>' + (R.c ? '<div style="font-size:14px">' + R.c + '</div>' : '');
      }
      suw(); rys();
    }
  });

  /* ------------------------------------------------ wzór z procentów */
  var A = {C: 12, H: 1, O: 16, N: 14}, KA = {C: '#334155', H: '#7cc4e8', O: '#ef4444', N: '#3b82f6'}, NA = {C: 'węgiel', H: 'wodór', O: 'tlen', N: 'azot'};
  var ZW = {CH2O: {n: 'M = 60 g/mol', p: {C: 40, H: 6.7, O: 53.3}, i: {C: 1, H: 2, O: 1}, M: 60, w: 'C₂H₄O₂', t: 'np. kwas octowy'}, gluk: {n: 'M = 180 g/mol', p: {C: 40, H: 6.7, O: 53.3}, i: {C: 1, H: 2, O: 1}, M: 180, w: 'C₆H₁₂O₆', t: 'np. glukoza'}, C4H8: {n: 'węglowodór, M = 56', p: {C: 85.7, H: 14.3}, i: {C: 1, H: 2}, M: 56, w: 'C₄H₈', t: 'np. buten'}, CH5N: {n: 'z azotem, M = 31', p: {C: 38.7, H: 16.1, N: 45.2}, i: {C: 1, H: 5, N: 1}, M: 31, w: 'CH₅N', t: 'metyloamina, CH₃NH₂'}};
  KLOCKI.def('wzor-z-procentow', {
    opis: 'Od procentów masowych do wzoru: masa w 100 g, mole atomów, stosunek liczb, wzór elementarny i wzór rzeczywisty z masy molowej; kroki na przycisk.',
    domyslne: {z: 'CH2O'},
    html: function (host, opc) {
      host.innerHTML = '<div class="wp-t" style="margin-bottom:8px"></div><svg viewBox="0 0 400 190" style="display:block;width:100%;max-width:600px;margin:0 auto" role="img" aria-label="Słupki pierwiastków"></svg><div class="wp-b"></div><div class="wp-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var t = host.querySelector('.wp-t'), g = host.querySelector('svg'), bb = host.querySelector('.wp-b'), wy = host.querySelector('.wp-w'), z = ZW[opc.z] ? opc.z : 'CH2O', kr = 0, cs = [], SUB = '₀₁₂₃₄₅₆₇₈₉';
      Object.keys(ZW).forEach(function (q) { var c = KLOCKI.ui.chip(ZW[q].n, q === z, function () { z = q; kr = 0; cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === z); }); rys(); }); cs.push([c, q]); t.appendChild(c); });
      var b1 = KLOCKI.ui.btn('', function () { kr = kr === 4 ? 0 : kr + 1; rys(); }); b1.style.cssText += ';background:' + AK + ';color:var(--bg,#fff);font-weight:700;padding:9px 16px'; bb.appendChild(b1);
      function rys() {
        var Z = ZW[z], E = Object.keys(Z.p), n = {}, mn = 1e9, o = '', wz = '', Mel = 0;
        E.forEach(function (e) { n[e] = Z.p[e] / A[e]; mn = Math.min(mn, n[e]); wz += e + (Z.i[e] > 1 ? SUB[Z.i[e]] : ''); Mel += Z.i[e] * A[e]; });
        var mx = Math.max.apply(null, E.map(function (e) { return kr === 0 ? Z.p[e] : n[e]; }));
        o += tx(8, 16, ['masa w 100 g związku', 'mole atomów: masa podzielona przez masę atomową', 'dzielę przez najmniejszą liczbę moli', 'wzór elementarny: najprostszy stosunek', 'wzór rzeczywisty: ile razy trzeba powtórzyć'][kr], TS, 13.5, 'start', 400);
        E.forEach(function (e, i) {
          var y = 32 + i * 50, w = 210 * (kr === 0 ? Z.p[e] : n[e]) / mx;
          o += tx(24, y + 25, e, 'var(--text)', 18) + '<rect x="46" y="' + y + '" width="' + Math.max(3, w) + '" height="34" rx="5" fill="' + KA[e] + '" opacity=".85" stroke="#64748b"/>';
          if (kr >= 2) { for (var j = 1; j < Z.i[e]; j++) o += '<path d="M' + (46 + w * j / Z.i[e]) + ' ' + y + 'v34" stroke="#fff" stroke-width="3"/>'; }
          o += tx(56 + Math.max(3, w), y + 23, kr === 0 ? L(Z.p[e], 1) + ' g' : kr === 1 ? L(n[e]) + ' mol' : kr === 2 ? L(n[e]) + ' : ' + L(mn) + ' ≈ ' + Z.i[e] : String(Z.i[e]), 'var(--text)', 15.5, 'start');
        });
        if (E.length < 3) o += tx(200, 160, 'tylko C i H: węglowodór', TS, 13, 'middle', 400);
        g.innerHTML = o; b1.textContent = ['Przelicz na mole', 'Znajdź stosunek', 'Zapisz wzór elementarny', 'Użyj masy molowej', 'Od początku'][kr];
        var k = Math.round(Z.M / Mel);
        wy.innerHTML = [
          'Bierzemy 100 g związku, więc procenty zamieniają się w gramy: ' + E.map(function (e) { return L(Z.p[e], 1) + ' g ' + e; }).join(', ') + '. Najdłuższy pasek nie oznacza jeszcze, że tych atomów jest najwięcej.',
          E.map(function (e) { return NA[e] + ': ' + L(Z.p[e], 1) + ' : ' + A[e] + ' = <b>' + L(n[e]) + ' mol</b>'; }).join('<br>') + '<br>Paski się zmieniły, bo atomy różnych pierwiastków mają różne masy.',
          'Najmniejsza liczba moli to ' + L(mn) + '. Po podzieleniu: <b>' + E.map(function (e) { return e + ' ' + Z.i[e]; }).join(' : ') + '</b>.',
          'Wzór elementarny: <b style="font-size:18px">' + wz + '</b>, jego masa molowa: ' + E.map(function (e) { return (Z.i[e] > 1 ? Z.i[e] + ' · ' : '') + A[e]; }).join(' + ') + ' = <b>' + Mel + ' g/mol</b>.',
          'k = ' + Z.M + ' : ' + Mel + ' = <b>' + k + '</b>, więc wzór rzeczywisty: <b style="font-size:18px">' + Z.w + '</b> (' + Z.t + ').' + (k === 1 ? ' Tu wzór elementarny i rzeczywisty są takie same.' : '')
        ][kr];
      }
      rys();
    }
  });
  KLOCKI.molGazy = {RE: RE, ZW: ZW, A: A};   // do testów
})();
