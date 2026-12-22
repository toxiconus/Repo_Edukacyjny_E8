/* KLOCEK losuj-potomstwo {k="AaAa"} — losowanie potomstwa krzyżówki jednogenowej: mała rodzina odbiega od 3 : 1, duża liczba się do niego zbliża.
   k: AaAa | Aaaa. Każde kliknięcie to nowe losowanie (Math.random). */
(function () {
  var KR = {AaAa: {n: 'Aa × Aa', p: ['Aa', 'Aa'], o: 75}, Aaaa: {n: 'Aa × aa', p: ['Aa', 'aa'], o: 50}}, A = 'var(--ka,#1d4ed8)', B = 'var(--kb,#b45309)';
  KLOCKI.def('losuj-potomstwo', {
    opis: 'Losowanie potomstwa krzyżówki jednogenowej i porównanie z przewidywaniem szachownicy.', domyslne: {k: 'AaAa'},
    html: function (host, opc) {
      var k = KR[opc.k] ? opc.k : 'AaAa', d = 0, r = 0, ost = [], ile = 0, cs = [];
      host.innerHTML = '<div class="lp-c"></div><div class="lp-r" style="display:flex;flex-wrap:wrap;gap:4px;min-height:34px;margin:10px 0"></div><div class="lp-p"></div><div class="lp-b" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"></div><div class="lp-w" aria-live="polite" style="margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6"></div>';
      var q = function (z) { return host.querySelector('.lp-' + z); };
      Object.keys(KR).forEach(function (z) { var c = KLOCKI.ui.chip(KR[z].n, z === k, function () { k = z; cs.forEach(function (x) { KLOCKI.ui.zaznacz(x[0], x[1] === k); }); zeruj(); }); q('c').appendChild(c); cs.push([c, z]); });
      [['Rodzina: 4 dzieci', 4, 1], ['Dolosuj 100', 100, 0], ['Dolosuj 1000', 1000, 0]].forEach(function (z) { q('b').appendChild(KLOCKI.ui.btn(z[0], function () { if (z[2]) { d = r = 0; } losuj(z[1]); })); });
      function zeruj() { d = r = ile = 0; ost = []; rys(); }
      function losuj(n) { ost = []; ile = n; for (var i = 0; i < n; i++) { var g = KR[k].p.map(function (x) { return x.charAt(Math.random() < .5 ? 0 : 1); }).sort().join(''); if (g === 'aa') r++; else d++; if (n <= 4) ost.push(g); } rys(); }
      function pas(t, p, c, w) { return '<div style="display:grid;grid-template-columns:112px 1fr 92px;gap:8px;align-items:center;margin:5px 0;font-size:14px"><span>' + t + '</span><span style="position:relative;height:16px;border-radius:5px;background:var(--border,#e5e9ee);overflow:hidden"><span style="position:absolute;left:0;top:0;bottom:0;width:' + p + '%;background:' + c + '"></span></span><b>' + w + '</b></div>'; }
      function rys() {
        var s = d + r, pd = s ? d / s * 100 : 0, o = KR[k].o, f = function (x) { return (Math.round(x * 10) / 10).toString().replace('.', ',') + '%'; };
        q('r').innerHTML = ost.map(function (g) { var c = g === 'aa' ? B : A; return '<span style="border:2px solid ' + c + ';border-radius:8px;padding:3px 10px;font-weight:700;color:' + c + '">' + g + '</span>'; }).join('');
        q('p').innerHTML = pas('dominująca', pd, A, d + (s ? ' (' + f(pd) + ')' : '')) + pas('recesywna', s ? 100 - pd : 0, B, r + (s ? ' (' + f(100 - pd) + ')' : ''));
        q('w').innerHTML = !s ? 'Szachownica przewiduje <b>' + o + '% i ' + (100 - o) + '%</b>. Zanim klikniesz, zgadnij: czy w rodzinie z czworgiem dzieci zawsze tak wyjdzie?' : s <= 4 ? 'Losuj kilka rodzin. Przewidywanie to ' + o + '% i ' + (100 - o) + '%, a cztery losowania często dają coś innego. <b>Każde dziecko to osobne losowanie.</b>' : 'Wylosowano <b>' + s + '</b>. Przewidywanie: ' + o + '%, wynik: <b>' + f(pd) + '</b>. ' + (s >= 1000 ? 'Przy dużej liczbie potomstwa wynik trzyma się blisko przewidywania.' : 'Dolosuj więcej i patrz, co się dzieje z różnicą.');
      }
      rys();
    }
  });
})();
