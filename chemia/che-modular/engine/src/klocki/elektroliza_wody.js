/* KLOCEK: elektroliza-wody — woda z H₂SO₄, dwie elektrody i dwie probówki: gazy zbierają się w stosunku objętości 2 : 1; start kliknięciem.
   Licznik: objętość i masa obu gazów (warunki normalne 22,4 dm³/mol). */
(function () {
  KLOCKI.def('elektroliza-wody', {
    opis: 'Elektroliza wody: na katodzie wodór, na anodzie tlen, objętości 2 : 1, masy 1 : 8.',
    domyslne: {},
    html: function (host) {
      var gl = function (x, k) { return '<path d="M' + (x - 16) + ',190 V50 a16,16 0 0 1 32,0 V190" fill="none" stroke="#7f95a5" stroke-width="2.5"/><rect class="g' + k + '" x="' + (x - 14.5) + '" width="29" y="36" height="0" fill="var(--surface,#fff)" stroke="none"/><path class="m' + k + '" d="" stroke="#3f8fc4" stroke-width="1.6" fill="none"/><rect x="' + (x - 4) + '" y="150" width="8" height="72" rx="1.5" fill="#6b7680"/><path d="M' + x + ',222 V262" stroke="#4a5560" stroke-width="2.5"/>'; };
      host.innerHTML = '<svg viewBox="0 0 360 300" role="img" aria-label="Elektroliza wody" style="display:block;width:100%;max-width:460px;margin:0 auto;font:600 13px Inter,system-ui,sans-serif">' +
        '<path d="M70,110 V222 Q70,234 82,234 H278 Q290,234 290,222 V110" fill="none" stroke="#7f95a5" stroke-width="3"/><path d="M72,124 H288 V222 Q288,232 278,232 H82 Q72,232 72,222Z" fill="#bfe0f2" fill-opacity=".7"/>' +
        '<g class="wn"><rect x="117.500" y="36" width="29" height="154" fill="#bfe0f2" fill-opacity=".7"/><rect x="213.500" y="36" width="29" height="154" fill="#bfe0f2" fill-opacity=".7"/></g>' + gl(132, 'h') + gl(228, 'o') + '<g class="b"></g>' +
        '<path d="M132,262 H162 M198,262 H228" stroke="#4a5560" stroke-width="2.5"/><rect x="162" y="250" width="36" height="24" rx="4" fill="#e9edf1" stroke="#4a5560" stroke-width="1.5"/><text x="171" y="267" text-anchor="middle" fill="#24303a">−</text><text x="189" y="267" text-anchor="middle" fill="#24303a">+</text>' +
        '<g fill="currentColor"><text x="108" y="60" text-anchor="end">H₂</text><text x="252" y="60">O₂</text><text x="116" y="286" text-anchor="middle">katoda (−)</text><text x="244" y="286" text-anchor="middle">anoda (+)</text></g></svg>' +
        '<div class="ew-t" aria-live="polite" style="text-align:center;font-size:15px;min-height:48px;font-variant-numeric:tabular-nums"></div><div class="ew-b" style="text-align:center"></div>';
      var q = function (s) { return host.querySelector(s); }, v = 0, gra = false, NS = 'http://www.w3.org/2000/svg', B = [], MAX = 120;
      for (var i = 0; i < 18; i++) { var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', i % 3 ? 2 : 2.8); c.setAttribute('fill', '#fff'); c.setAttribute('stroke', '#3f8fc4'); q('.b').appendChild(c); B.push({c: c, l: i < 12, f: (i * 0.37) % 1, d: (i * 7) % 13 - 6}); }
      function poziom(k, x, h) { q('.g' + k).setAttribute('height', h); q('.g' + k).setAttribute('visibility', h > 1 ? 'visible' : 'hidden'); q('.m' + k).setAttribute('d', h > 1 ? 'M' + (x - 14) + ',' + (36 + h) + ' H' + (x + 14) : ''); }
      function rys(t) {
        poziom('h', 132, v * 1.0); poziom('o', 228, v * 0.5);
        B.forEach(function (b) { var dno = 200, gora = 40 + v * (b.l ? 1 : .5), u = (b.f + t * .55) % 1; b.c.setAttribute('cx', (b.l ? 132 : 228) + b.d); b.c.setAttribute('cy', dno - (dno - gora) * u); b.c.setAttribute('visibility', gra ? 'visible' : 'hidden'); });
        var n = v / MAX, P = function (x, d) { return x.toFixed(d).replace('.', ','); };
        q('.ew-t').innerHTML = v ? '<b>objętość</b> H₂ ' + P(44.8 * n, 1) + ' dm³ : O₂ ' + P(22.4 * n, 1) + ' dm³ = <b>2 : 1</b><br><b>masa</b> H₂ ' + P(4 * n, 1) + ' g : O₂ ' + P(32 * n, 1) + ' g = <b>1 : 8</b>' : '2 H₂O → 2 H₂ + O₂<br>Przewidź: po której stronie będzie więcej gazu?';
      }
      var b = KLOCKI.ui.btn('▶ włącz prąd', function () { if (v >= MAX) v = 0; gra = !gra; lab(); rys(0); });
      function lab() { b.textContent = gra ? '⏸ wyłącz prąd' : v >= MAX ? '↺ jeszcze raz' : '▶ włącz prąd'; }
      q('.ew-b').appendChild(b);
      KLOCKI.ui.anim(host, function (dt, t) { if (!gra) return; v = Math.min(MAX, v + dt * 14); if (v >= MAX) { gra = false; lab(); } rys(t); });
      rys(0);
    }
  });
})();
