/* KLOCEK roztwor-prostokat {t="dwa"} — roztwór jako prostokąt: szerokość = masa roztworu, wysokość = stężenie, pole = masa substancji.
   Tryby: dwa (mieszanie dwóch roztworów), woda (dolewanie), cukier (dosypywanie), para (odparowanie wody). Wyrównanie poziomu pokazuje regułę krzyżową. */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', N = '#2563eb', P = '#d97706', M = '#7c3aed', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function L(v, n) { var p = Math.pow(10, n === undefined ? 1 : n); return String(Math.round(v * p) / p).replace('.', ','); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  var TR = {dwa: {n: 'Dwa roztwory', c1: 20, c2: 5, m1: 100, m2: 200}, woda: {n: 'Dolewam wody', c1: 30, c2: 0, m1: 200, m2: 100}, cukier: {n: 'Dosypuję cukru', c1: 100, c2: 10, m1: 60, m2: 300}, para: {n: 'Odparowuję wodę', c1: 12, m1: 500, m2: 200}};
  function licz(k, s) { var ms = k === 'para' ? s.m1 * s.c1 / 100 : (s.m1 * s.c1 + s.m2 * s.c2) / 100, mr = k === 'para' ? s.m1 - s.m2 : s.m1 + s.m2; return {ms: ms, mr: mr, c: ms / mr * 100}; }
  KLOCKI.def('roztwor-prostokat', {
    opis: 'Roztwór jako prostokąt: szerokość to masa roztworu, wysokość to stężenie, pole to masa substancji; przycisk wyrównuje poziom i pokazuje stężenie po zmieszaniu.',
    domyslne: {t: 'dwa'},
    html: function (host, opc) {
      host.innerHTML = '<div class="rq-t" style="margin-bottom:6px"></div><svg viewBox="0 0 400 236" style="display:block;width:100%;max-width:560px;margin:0 auto" role="img" aria-label="Roztwory jako prostokąty"></svg><div class="rq-s"></div><div class="rq-b"></div><div class="rq-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var q = function (z) { return host.querySelector('.rq-' + z); }, g = host.querySelector('svg'), k = TR[opc.t] ? opc.t : 'dwa', s, t = 0, cel = 0, raf = 0, gotowe = false, cs = [];
      Object.keys(TR).forEach(function (z) { var b = KLOCKI.ui.chip(TR[z].n, z === k, function () { k = z; cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === k); }); start(); }); cs.push([b, z]); q('t').appendChild(b); });
      var bt = KLOCKI.ui.btn('', function () { cel = cel ? 0 : 1; idz(); }); bt.style.cssText += ';background:var(--accent,#0d6868);color:var(--bg,#fff);font-weight:700;padding:9px 16px'; q('b').appendChild(bt);
      function suw(e, a, b, st, w, jed, f) { q('s').appendChild(KLOCKI.ui.suwak(e, a, b, st, w, function (v, el) { f(v); el.textContent = v + jed; if (gotowe) rys(); })); }
      function start() {
        cancelAnimationFrame(raf); var z = TR[k]; s = {c1: z.c1, c2: z.c2, m1: z.m1, m2: z.m2}; t = cel = 0; gotowe = false; q('s').innerHTML = '';
        if (k === 'dwa') { suw('Masa A', 50, 400, 50, s.m1, ' g', function (v) { s.m1 = v; }); suw('Stężenie A', 5, 50, 5, s.c1, '%', function (v) { s.c1 = v; }); suw('Masa B', 50, 400, 50, s.m2, ' g', function (v) { s.m2 = v; }); suw('Stężenie B', 5, 50, 5, s.c2, '%', function (v) { s.c2 = v; }); }
        if (k === 'woda') { suw('Roztwór', 100, 400, 50, s.m1, ' g', function (v) { s.m1 = v; }); suw('Stężenie', 5, 50, 5, s.c1, '%', function (v) { s.c1 = v; }); suw('Woda', 50, 400, 50, s.m2, ' g', function (v) { s.m2 = v; }); }
        if (k === 'cukier') { suw('Cukier', 20, 200, 10, s.m1, ' g', function (v) { s.m1 = v; }); suw('Roztwór', 100, 400, 50, s.m2, ' g', function (v) { s.m2 = v; }); suw('Stężenie', 0, 40, 5, s.c2, '%', function (v) { s.c2 = v; }); }
        if (k === 'para') { suw('Roztwór', 300, 600, 50, s.m1, ' g', function (v) { s.m1 = v; }); suw('Stężenie', 4, 20, 2, s.c1, '%', function (v) { s.c1 = v; }); suw('Odparowano', 50, 200, 25, s.m2, ' g', function (v) { s.m2 = v; }); }
        gotowe = true; rys();
      }
      function idz() { cancelAnimationFrame(raf); if (typeof RM !== 'undefined' && RM) { t = cel; rys(); return; } (function f() { t += (cel > t ? 1 : -1) * .03; if ((cel && t >= 1) || (!cel && t <= 0)) t = cel; rys(); if (t !== cel) raf = requestAnimationFrame(f); })(); }
      function pr(x, w, h, kol, op) { return '<rect x="' + x + '" y="' + (190 - h) + '" width="' + Math.max(0, w) + '" height="' + Math.max(0, h) + '" fill="' + kol + '" fill-opacity="' + op + '" stroke="' + kol + '" stroke-width="2"/>'; }
      function poz(x1, x2, h, t1, kol, kon) { return '<path d="M' + x1 + ' ' + (190 - h) + 'H' + x2 + '" stroke="' + kol + '" stroke-width="2" stroke-dasharray="5 4"/>' + (kon ? tx(x2 + 5, 195 - h, t1, 'var(--text)', 15, 'start') : tx(x1 - 5, 195 - h, t1, 'var(--text)', 15, 'end')); }
      function rys() {
        var R = licz(k, s), e = t * t * (3 - 2 * t), o = '', X = 48, W = 300, w = '';
        if (k === 'para') {
          var u = W / s.m1, hm = 150 / Math.max(R.c, s.c1), mt = s.m1 - s.m2 * e, ct = R.ms / mt * 100, wt = mt * u;
          o += '<rect x="' + X + '" y="' + (190 - s.c1 * hm) + '" width="' + W + '" height="' + s.c1 * hm + '" fill="none" stroke="' + N + '" stroke-dasharray="5 4" stroke-width="1.6"/>' + pr(X, wt, ct * hm, N, .5) + tx(X - 5, 195 - ct * hm, L(ct) + '%', 'var(--text)', 15, 'end') + tx(X + wt / 2, 210, L(mt, 0) + ' g', 'var(--text)', 15) + tx(X + wt / 2, 190 - ct * hm / 2 + 5, 'cukier: ' + L(R.ms) + ' g', 'var(--text)', 14);
          if (t > .9) o += tx(X + wt + 6, 184, '−' + s.m2 + ' g wody', TS, 13, 'start', 400);
          bt.textContent = cel ? 'Cofnij' : 'Odparuj wodę';
          w = 'Cukier nie paruje, więc <b>pole zostaje takie samo</b>: ' + L(R.ms) + ' g. Prostokąt robi się węższy, dlatego musi być wyższy.' + (t === 1 ? '<div><b>' + L(R.ms) + ' g : ' + R.mr + ' g · 100% ' + zn(R.c) + ' ' + L(R.c) + '%</b></div>' : '');
        } else {
          var mr = s.m1 + s.m2, a = s.m1 / mr * W, mx = Math.max(s.c1, s.c2), hh = 150 / mx, h1 = (s.c1 + (R.c - s.c1) * e) * hh, h2 = (s.c2 + (R.c - s.c2) * e) * hh, nA = k === 'cukier' ? 'cukier' : k === 'woda' ? 'roztwór' : 'A', nB = k === 'woda' ? 'woda' : k === 'cukier' ? 'roztwór' : 'B', hc = R.c * hh, m1 = s.m1 * s.c1 / 100, m2 = s.m2 * s.c2 / 100;
          o += pr(X, a, h1, t === 1 ? M : N, .5) + pr(X + a, W - a, h2, t === 1 ? M : P, .5);
          if (e > 0) { o += poz(X, X + a, s.c1 * hh, s.c1 + '%', N) + poz(X + a, X + W, s.c2 * hh, s.c2 + '%', P, 1); if (t === 1) o += '<path d="M' + X + ' ' + (190 - hc) + 'H' + (X + W) + '" stroke="' + M + '" stroke-width="3.5"/>'; }
          else o += tx(X - 5, 195 - h1, s.c1 + '%', 'var(--text)', 15, 'end') + tx(X + W + 5, 195 - h2, s.c2 + '%', 'var(--text)', 15, 'start');
          if (t === 1) o += '<g style="paint-order:stroke;stroke:var(--surface,#fff)" stroke-width="5" stroke-linejoin="round">' + tx(X + W / 2, hc > 125 ? 212 - hc : 182 - hc, L(R.c) + '%', 'var(--text)', 19) + '</g>';
          else if (!t) { if (a > 44) o += tx(X + a / 2, 190 - h1 / 2 + 5, L(m1) + ' g', 'var(--text)', 14); if (m2 && W - a > 44) o += tx(X + a + (W - a) / 2, 190 - h2 / 2 + 5, L(m2) + ' g', 'var(--text)', 14); }
          o += '<path d="M' + (X - 4) + ' 190H' + (X + W + 4) + '" style="stroke:var(--text)" stroke-width="2.4"/>' + tx(X + a / 2, 208, s.m1 + ' g', 'var(--text)', 14.5) + tx(X + a + (W - a) / 2, 208, s.m2 + ' g', 'var(--text)', 14.5) + tx(X + a / 2, 226, nA, N, 14) + tx(X + a + (W - a) / 2, 226, nB, P, 14);
          bt.textContent = cel ? 'Rozdziel' : 'Zmieszaj (wyrównaj poziom)';
          w = !t ? 'Szerokość = masa roztworu, wysokość = stężenie, <b>pole = masa ' + (k === 'cukier' ? 'cukru' : 'substancji') + '</b>.<div>' + L(m1) + ' g + ' + L(m2) + ' g = <b>' + L(R.ms) + ' g</b>. Zgadnij, na jakiej wysokości poziom się wyrówna.</div>' : t < 1 ? 'Pole się nie zmienia: nadal ' + L(R.ms) + ' g.' : '<div><b>' + L(R.ms) + ' g : ' + mr + ' g · 100% ' + zn(R.c) + ' ' + L(R.c) + '%</b></div>' + (Math.abs(s.c1 - s.c2) > .01 ? 'To, co ubyło z wyższego, zasypało niższy: <b>' + s.m1 + ' · ' + L(Math.abs(s.c1 - R.c)) + ' ' + (zn(R.c) === '=' ? '=' : '≈') + ' ' + s.m2 + ' · ' + L(Math.abs(R.c - s.c2)) + '</b>. To właśnie reguła krzyżowa.' : 'Oba stężenia były równe, więc poziom się nie zmienił.');
        }
        g.innerHTML = o; q('w').innerHTML = w;
      }
      function zn(v) { return Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? '=' : '≈'; }
      start();
    }
  });
})();
