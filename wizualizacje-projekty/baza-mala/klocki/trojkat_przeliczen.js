/* KLOCEK: trojkat-przeliczen (v2, SVG) — droga przeliczeń masa → mole → cząstki (albo objętość gazu). n jest zawsze pośrodku.
   Opcje (w lekcji): wzor="mol"  m [g] — n [mol] — N [cząstki];  N = n · Nₐ
                     wzor="gaz"  m [g] — n [mol] — V [dm³];      V = n · Vₘ (22,4 dm³/mol, warunki normalne)
   Kliknięcie wielkości „mam” i „szukam” podświetla drogę, wypisuje działania i przykład dla H₂O albo CO₂ (przez mole — skrótu m → N nie ma). */
(function () {
  var Z = {
    mol: {R: 'N', Rj: 'cząstki', k: 'Nₐ', op: 'liczba Avogadra: 6,02 · 10²³ cząstek w 1 molu', subst: 'H₂O, M = 18 g/mol',
      w: {m: '36 g', n: '2 mol', R: '12,04 · 10²³ cząsteczek'}, d: {mn: '36 / 18 = 2 mol', nm: '2 · 18 = 36 g', nR: '2 · 6,02 · 10²³ = 12,04 · 10²³', Rn: '12,04 · 10²³ / (6,02 · 10²³) = 2 mol'}},
    gaz: {R: 'V', Rj: 'dm³', k: 'Vₘ', op: 'objętość molowa: 22,4 dm³ w 1 molu gazu (warunki normalne)', subst: 'CO₂, M = 44 g/mol',
      w: {m: '88 g', n: '2 mol', R: '44,8 dm³'}, d: {mn: '88 / 44 = 2 mol', nm: '2 · 44 = 88 g', nR: '2 · 22,4 = 44,8 dm³', Rn: '44,8 / 22,4 = 2 mol'}}
  };
  KLOCKI.def('trojkat-przeliczen', {
    opis: 'Droga przeliczeń: masa, liczba moli i cząstki (lub objętość gazu); wybierasz „mam” i „szukam”, a rysunek podświetla działania.',
    domyslne: {wzor: 'mol'},
    html: function (host, opc) {
      var z = Z[opc.wzor] || Z.mol, mam = 'm', szu = 'R', poz = {m: 0, n: 1, R: 2}, naz = {m: 'm', n: 'n', R: z.R}, jed = {m: 'g', n: 'mol', R: z.Rj}, opi = {m: 'masa', n: 'liczba moli', R: z.R === 'N' ? 'liczba cząstek' : 'objętość gazu'};
      host.innerHTML = '<svg viewBox="0 0 400 176" style="display:block;width:100%;max-width:560px;margin:0 auto" role="img" aria-label="Droga m – n – ' + z.R + '"></svg><div class="tp-r"></div><div class="tp-w" aria-live="polite" style="margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6"></div>';
      var g = host.querySelector('svg'), r = host.querySelector('.tp-r'), w = host.querySelector('.tp-w');
      function rzad(et, get, set) {
        var d = document.createElement('div'); d.innerHTML = '<span style="display:inline-block;min-width:68px;font-size:14px">' + et + '</span>'; r.appendChild(d);
        var b = ['m', 'n', 'R'].map(function (q) { var c = KLOCKI.ui.chip(opi[q], get() === q, function () { set(q); odsw(); }); d.appendChild(c); return [c, q]; });
        return function () { b.forEach(function (c) { KLOCKI.ui.zaznacz(c[0], get() === c[1]); }); };
      }
      var o1 = rzad('Mam:', function () { return mam; }, function (q) { if (q === szu) szu = mam; mam = q; }), o2 = rzad('Szukam:', function () { return szu; }, function (q) { if (q === mam) mam = szu; szu = q; });
      function luk(x1, x2, gora, tx, on) {
        var y = gora ? 62 : 114, my = gora ? 26 : 150, k = on ? 'var(--accent,#0d6868)' : 'var(--border-strong,#94a3b8)', s = gora ? 1 : -1;
        return '<path d="M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + my + ' ' + x2 + ' ' + y + '" fill="none" style="stroke:' + k + '" stroke-width="' + (on ? 3.5 : 2) + '" stroke-linecap="round"/><path d="M' + (x2 - s * 9) + ' ' + (y - s * 8) + 'L' + x2 + ' ' + y + 'L' + (x2 - s * 11.5) + ' ' + (y + s * 3) + '" fill="none" style="stroke:' + k + '" stroke-width="' + (on ? 3.5 : 2) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<text x="' + (x1 + x2) / 2 + '" y="' + (gora ? 32 : 157) + '" text-anchor="middle" font-size="17" font-weight="700" font-family="system-ui,sans-serif" style="fill:' + (on ? 'var(--accent,#0d6868)' : 'var(--text-soft,#4a5568)') + '">' + tx + '</text>';
      }
      function odsw() {
        o1(); o2(); var a = poz[mam], b = poz[szu], X = [58, 200, 342], pr = a < b;
        var on = function (i) { return pr ? (a <= i && b > i) : false; }, on2 = function (i) { return !pr ? (b <= i && a > i) : false; };
        g.innerHTML = luk(74, 184, true, ': M', on(0)) + luk(216, 326, true, '· ' + z.k, on(1)) + luk(184, 74, false, '· M', on2(0)) + luk(326, 216, false, ': ' + z.k, on2(1)) +
          ['m', 'n', 'R'].map(function (q, i) { var c = q === mam || q === szu; return '<rect x="' + (X[i] - 44) + '" y="66" width="88" height="44" rx="10" style="fill:' + (c ? 'var(--accent-soft,#e6f2f2)' : 'var(--surface,#fff)') + ';stroke:' + (c ? 'var(--accent,#0d6868)' : 'var(--border-strong,#94a3b8)') + '" stroke-width="' + (c ? 2.5 : 1.5) + '"/><text x="' + X[i] + '" y="94" text-anchor="middle" font-size="18" font-weight="700" font-family="system-ui,sans-serif" style="fill:var(--text)">' + naz[q] + '<tspan font-size="12.5" font-weight="400" dx="5">' + jed[q] + '</tspan></text>'; }).join('');
        var kr = []; if (pr) { if (a === 0) kr.push(['n = m : M', z.d.mn]); if (b === 2) kr.push([z.R + ' = n · ' + z.k, z.d.nR]); } else { if (a === 2) kr.push(['n = ' + z.R + ' : ' + z.k, z.d.Rn]); if (b === 0) kr.push(['m = n · M', z.d.nm]); }
        w.innerHTML = kr.map(function (q, i) { return '<div><b>' + (kr.length > 1 ? (i + 1) + '. ' : '') + q[0] + '</b> &nbsp; ' + q[1] + '</div>'; }).join('') + '<div style="font-size:13.5px;color:var(--text-soft)">Przykład: ' + z.subst + '. ' + (kr.length > 1 ? 'Dwa kroki, bo droga zawsze prowadzi przez mole. ' : '') + z.k + ' — ' + z.op + '.</div>';
      }
      odsw();
    }
  });
})();
