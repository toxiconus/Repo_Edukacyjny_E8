/* KLOCKI: tluszcz-budowa i peptyd (LKO-ORG09, LKO-ORG10). Sterowanie kliknięciem, bez animacji w tle.
   tluszcz-budowa — glicerol + trzy kwasy; uczeń zmienia każdą resztę (palmitynowy P, stearynowy S, oleinowy O); wzór, M, liczba C=C, ile Br₂ przyłącza 1 mol; przycisk uwodornienia.
     Opcja: kwasy = np. O,O,P (domyślnie S,O,P).
   peptyd — łączenie aminokwasów (glicyna, alanina): każde wiązanie peptydowe oddaje cząsteczkę wody; bilans mas; hydroliza cofa.
     Opcja: start = np. G,G ; ala = 0 ukrywa alaninę. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function ind(n) { return String(n).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }); }
  function el(t, st, tx) { var e = document.createElement(t); if (st) e.style.cssText = st; if (tx != null) e.textContent = tx; return e; }
  function sv(p, t, a, tx) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (tx != null) e.textContent = tx; p.appendChild(e); return e; }
  function guzik(tx, f) {
    var b = el('button', 'border:1.5px solid var(--accent,#0d6868);border-radius:9px;padding:8px 13px;font:600 14px system-ui,sans-serif;cursor:pointer;background:var(--surface,#fff);color:var(--accent,#0d6868);min-height:44px;width:auto', tx);
    b.type = 'button'; b.addEventListener('click', f); return b;
  }
  function rzad() { return el('div', 'display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px'); }
  function odczyt(host) { var d = el('div', 'font:15px/1.55 system-ui,sans-serif;margin-top:8px;display:grid;gap:3px'); d.setAttribute('aria-live', 'polite'); host.appendChild(d); return d; }
  function linie(d, L) { d.textContent = ''; L.forEach(function (l) { var p = el('div'); p.appendChild(el('b', '', l[0] + ' ')); p.appendChild(document.createTextNode(l[1])); d.appendChild(p); }); }

  var KW = {P: {n: 'palmitynowy', C: 16, H: 32, w: 0}, S: {n: 'stearynowy', C: 18, H: 36, w: 0}, O: {n: 'oleinowy', C: 18, H: 34, w: 1}}, KOL = ['P', 'S', 'O'];
  KLOCKI.def('tluszcz-budowa', {
    opis: 'Cząsteczka tłuszczu: glicerol i trzy reszty kwasów do wyboru, liczba wiązań C=C, masa molowa, uwodornienie.',
    domyslne: {kwasy: 'S,O,P'},
    html: function (host, opc) {
      var K = String(opc.kwasy || '').split(',').map(function (x) { return x.trim(); }).filter(function (x) { return KW[x]; }).slice(0, 3), h2 = 0;
      while (K.length < 3) K.push('S');
      host.style.display = 'block';
      var r = rzad(); host.appendChild(r);
      var G = [0, 1, 2].map(function (i) { var b = guzik('', function () { K[i] = KOL[(KOL.indexOf(K[i]) + 1) % 3]; h2 = 0; pokaz(); }); r.appendChild(b); return b; });
      var u = guzik('Dodaj wodór (kat. Ni)', function () { h2 = K.filter(function (k) { return k === 'O'; }).length; K = K.map(function (k) { return k === 'O' ? 'S' : k; }); pokaz(); });
      var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 360 236'); s.setAttribute('role', 'img'); s.style.cssText = 'display:block;width:100%;max-width:560px;height:auto;color:var(--text,#0f172a)'; host.appendChild(s);
      var d = odczyt(host), rr = rzad(); rr.style.margin = '10px 0 0'; rr.appendChild(u); host.appendChild(rr);
      function pokaz() {
        s.textContent = '';
        G.forEach(function (b, i) { b.textContent = (i + 1) + '. ' + KW[K[i]].n; b.setAttribute('aria-label', 'Reszta ' + (i + 1) + ': kwas ' + KW[K[i]].n + '. Zmień.'); });
        var C = 3, H = 8, w = 0;
        sv(s, 'path', {d: 'M22 44V188', stroke: 'currentColor', 'stroke-width': 2});
        sv(s, 'text', {x: 6, y: 16, 'font-size': 12, 'font-weight': 700, fill: 'currentColor'}, 'glicerol');
        K.forEach(function (k, i) {
          var q = KW[k], y = 44 + i * 72, x0 = 82, st = 15, p = 'M22 ' + y + 'H40 M56 ' + y + 'L' + x0 + ' ' + y, x = x0, yy = y, dw = null, nach = 0;
          C += q.C; H += q.H - 2; w += q.w;
          for (var j = 2; j <= q.C; j++) {
            var gora = j % 2 ? 1 : -1, px = x, py = yy;
            if (q.w && j === 10) nach = 1;                       // za C9=C10 (wiązanie cis) łańcuch się załamuje
            x += nach ? st * 0.86 : st; yy = nach ? y + (j - 9) * 4.2 + gora * 4 : y + gora * 5;
            p += 'L' + x.toFixed(1) + ' ' + yy.toFixed(1);
            if (q.w && j === 10) dw = [px, py, x, yy];
          }
          sv(s, 'path', {d: p, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round'});
          sv(s, 'circle', {cx: 22, cy: y, r: 4, fill: 'currentColor'});
          sv(s, 'text', {x: 48, y: y + 5, 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle', fill: '#dc2626'}, 'O');
          sv(s, 'path', {d: 'M' + (x0 - 2) + ' ' + (y - 3) + 'v-13 M' + (x0 + 3) + ' ' + (y - 3) + 'v-13', stroke: 'currentColor', 'stroke-width': 1.6});
          sv(s, 'text', {x: x0, y: y - 20, 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle', fill: '#dc2626'}, 'O');
          if (dw) {
            sv(s, 'path', {d: 'M' + dw[0] + ' ' + (dw[1] - 4) + 'L' + dw[2] + ' ' + (dw[3] - 4), stroke: '#ea580c', 'stroke-width': 3});
            sv(s, 'text', {x: (dw[0] + dw[2]) / 2, y: Math.min(dw[1], dw[3]) - 11, 'font-size': 12, 'font-weight': 700, 'text-anchor': 'middle', fill: '#ea580c'}, 'C=C');
          }
        });
        s.setAttribute('aria-label', 'Glicerol połączony z kwasami: ' + K.map(function (k) { return KW[k].n; }).join(', ') + '. Wiązań C=C: ' + w);
        u.disabled = !w; u.style.opacity = w ? 1 : 0.45;
        linie(d, [['Wzór sumaryczny:', 'C' + ind(C) + 'H' + ind(H) + 'O₆, M = ' + (12 * C + H + 96) + ' g/mol'],
          ['Wiązania C=C:', w + (w ? '. Jeden mol przyłącza ' + w + ' mol Br₂: woda bromowa się odbarwia.' : '. Woda bromowa się nie odbarwia.')],
          ['Zwykle w temperaturze pokojowej:', w === 0 ? 'ciało stałe' : w === 3 ? 'ciecz (olej)' : 'zależy od składu; im więcej C=C, tym niższa temperatura topnienia'],
          ['Uwodornienie:', h2 ? 'przyłączyło się ' + h2 + ' mol H₂ na mol tłuszczu; ciekły tłuszcz się utwardził' : w ? 'jeszcze nie; naciśnij przycisk' : 'nie ma do czego przyłączyć wodoru']]);
      }
      pokaz();
    }
  });

  var AK = {G: {n: 'glicyna', l: 'CH₂', M: 75, k: '#0d6868'}, A: {n: 'alanina', l: 'CH(CH₃)', M: 89, k: '#7a4a00'}};
  KLOCKI.def('peptyd', {
    opis: 'Łączenie aminokwasów wiązaniem peptydowym: za każdym razem odchodzi woda; hydroliza cofa proces.',
    domyslne: {start: 'G', ala: 1},
    html: function (host, opc) {
      var L = String(opc.start || 'G').split(',').map(function (x) { return x.trim(); }).filter(function (x) { return AK[x]; }).slice(0, 5), info = '';
      if (!L.length) L = ['G'];
      host.style.display = 'block';
      var r = rzad(); host.appendChild(r);
      function dodaj(k) { return function () { if (L.length >= 5) return; L.push(k); info = '–OH z grupy –COOH i H z grupy –NH₂ odeszły jako woda. Powstało wiązanie peptydowe –CO–NH–.'; pokaz(); }; }
      var B = [guzik('+ glicyna', dodaj('G'))]; if (String(opc.ala) !== '0') B.push(guzik('+ alanina', dodaj('A')));
      var hy = guzik('Hydroliza', function () { var n = L.length - 1; info = 'Hydroliza zużyła ' + n + ' cząst. wody: wiązania peptydowe pękły, wróciły wolne aminokwasy.'; wolne = L.slice(); L = [L[0]]; pokaz(); }), wolne = null;
      B.concat([hy]).forEach(function (b) { r.appendChild(b); });
      var sc = el('div', 'display:flex;flex-wrap:wrap;gap:8px 0;align-items:center;font:700 17px/1.9 system-ui,sans-serif;min-height:78px'); host.appendChild(sc);
      var d = odczyt(host);
      function reszta(k, p, o) { return el('span', 'padding:4px 6px;border-radius:6px;border-bottom:4px solid ' + AK[k].k + ';white-space:nowrap', (p ? 'H₂N–' : '') + AK[k].l + (o ? '–COOH' : '')); }
      function pokaz() {
        sc.textContent = '';
        if (wolne) wolne.forEach(function (k, i) { if (i) sc.appendChild(el('span', 'padding:0 8px', '+')); sc.appendChild(reszta(k, 1, 1)); });
        else L.forEach(function (k, i) {
          sc.appendChild(reszta(k, i === 0, i === L.length - 1));
          if (i < L.length - 1) sc.appendChild(el('span', 'padding:4px 5px;border-radius:6px;background:#ea580c;color:#fff;white-space:nowrap', '–CO–NH–'));
        });
        var n = L.length, w = n - 1, sm = L.reduce(function (a, k) { return a + AK[k].M; }, 0);
        hy.disabled = !w; hy.style.opacity = w ? 1 : 0.45; B.forEach(function (b, i) { if (b !== hy) { b.disabled = n >= 5; b.style.opacity = n >= 5 ? 0.45 : 1; } });
        linie(d, wolne ? [['Po hydrolizie:', info]] : [['Aminokwasy:', n + ', wiązania peptydowe: ' + w + ', odłączona woda: ' + w + ' cząst.'],
          ['Masa molowa:', w ? L.map(function (k) { return AK[k].M; }).join(' + ') + ' − ' + w + ' · 18 = ' + (sm - 18 * w) + ' g/mol' : sm + ' g/mol (' + AK[L[0]].n + ')'],
          ['Co się stało:', info || (w ? 'Aminokwasy są już połączone wiązaniem peptydowym.' : 'To pojedynczy aminokwas. Dołącz następny.')]]);
        wolne = null;
      }
      pokaz();
    }
  });
})();
