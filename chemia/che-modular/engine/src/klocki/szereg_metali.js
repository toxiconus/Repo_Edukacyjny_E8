/* KLOCKI: szereg aktywności metali (SVG).
   szereg-metali {metal="Fe" roztwor="CuSO4"}  wybierz metal z szeregu i roztwór, przewidź, zanurz; wynik, równania i obserwacje liczą reguły A–C z LKO-METALE
   plytka-masa {para="Fe-Cu"}                  co ubywa, co przybywa i jak zmienia się masa płytki (masy molowe zaokrąglone jak w zadaniach)
   cykl-miedzi                                 obieg Cu → CuO → CuCl₂ → Cu(OH)₂ → CuO → Cu z barwami substancji */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  var SZ = ['K', 'Ca', 'Na', 'Mg', 'Al', 'Zn', 'Fe', 'H', 'Cu', 'Ag', 'Au'];
  var M = {K: [1, '#b9bec6', 'potas'], Ca: [2, '#c9cdd3', 'wapń'], Na: [1, '#c4c9d0', 'sód'], Mg: [2, '#d3d7dc', 'magnez'], Al: [3, '#cfd5db', 'glin'], Zn: [2, '#a9b4c0', 'cynk'], Fe: [2, '#7d858f', 'żelazo'], Cu: [2, '#c26a3d', 'miedź'], Ag: [1, '#e3e7ea', 'srebro'], Au: [3, '#e0b23c', 'złoto']};
  var R = {H2O: ['woda', null, '#cfe8f6', 'H₂O'], HCl: ['kwas solny', 'H', '#dcecf5', 'HCl'], MgSO4: ['siarczan(VI) magnezu', 'Mg', '#dcecf5', 'MgSO₄'], ZnSO4: ['siarczan(VI) cynku', 'Zn', '#dcecf5', 'ZnSO₄'], FeSO4: ['siarczan(VI) żelaza(II)', 'Fe', '#cfe3c4', 'FeSO₄'], CuSO4: ['siarczan(VI) miedzi(II)', 'Cu', '#5aa9e6', 'CuSO₄'], AgNO3: ['azotan(V) srebra', 'Ag', '#dcecf5', 'AgNO₃']};
  var LAD = {1: '⁺', 2: '²⁺', 3: '³⁺'}, OS = {Mg: ['Mg(OH)₂', 'biały', '#f4f6f8'], Zn: ['Zn(OH)₂', 'biały', '#f4f6f8'], Fe: ['Fe(OH)₂', 'zielonkawy', '#a9c4a0'], Cu: ['Cu(OH)₂', 'niebieski', '#4f8fd6'], Ag: ['Ag₂O', 'brunatny', '#7a5a3c']};
  function w(n) { return n === 1 ? '' : n + ' '; }
  function nad(m, r) { return SZ.indexOf(m) < SZ.indexOf(r); }
  /* wynik reakcji: {typ, tyt, row[], jon, obs, dlacz, po, nalot, osad, gaz} */
  function reakcja(m, r) {
    var v = M[m][0], jon = m + LAD[v], sol = R[r][1], akt = SZ.indexOf(m) <= 2;
    if (akt) {
      if (r === 'HCl') return {typ: 'groza', tyt: 'Zachodzi bardzo gwałtownie', row: [v === 1 ? '2 ' + m + ' + 2 HCl → 2 ' + m + 'Cl + H₂↑' : m + ' + 2 HCl → ' + m + 'Cl₂ + H₂↑'], jon: v === 1 ? '2 ' + m + ' + 2 H⁺ → 2 ' + jon + ' + H₂↑' : m + ' + 2 H⁺ → ' + jon + ' + H₂↑', obs: 'Gwałtowne burzenie, możliwy zapłon wodoru. Tego doświadczenia się nie robi.', dlacz: 'Metal stoi na początku szeregu.', gaz: 3};
      var a = v === 1 ? '2 ' + m + ' + 2 H₂O → 2 ' + m + 'OH + H₂↑' : m + ' + 2 H₂O → ' + m + '(OH)₂ + H₂↑', ja = v === 1 ? '2 ' + m + ' + 2 H₂O → 2 ' + jon + ' + 2 OH⁻ + H₂↑' : m + ' + 2 H₂O → ' + jon + ' + 2 OH⁻ + H₂↑';
      if (r === 'H2O') return {typ: 'tak', tyt: 'Zachodzi: metal wypiera wodór z wody', row: [a], jon: ja, obs: 'Burzenie, metal znika, roztwór ma odczyn zasadowy.', dlacz: 'K, Ca i Na reagują już z zimną wodą.', gaz: 3};
      var o = OS[sol], jo = sol === 'Ag' ? '2 Ag⁺ + 2 OH⁻ → Ag₂O↓ + H₂O' : sol + '²⁺ + 2 OH⁻ → ' + o[0] + '↓';
      return {typ: 'pulapka', tyt: 'Pułapka: metal reaguje z wodą, a nie z solą', row: [a], jon: jo, jonOpis: 'potem jony OH⁻ strącają osad', obs: 'Burzenie i ' + o[1] + ' osad ' + o[0] + '. Czysty metal z soli się nie wydziela.', dlacz: 'K, Ca i Na są tak aktywne, że najpierw atakują wodę.', gaz: 3, osad: o[2]};
    }
    if (r === 'H2O') return m === 'Mg' ? {typ: 'nie', tyt: 'W zimnej wodzie prawie nic', row: [], obs: 'Pojedyncze pęcherzyki po długim czasie. W gorącej wodzie magnez reaguje powoli.', dlacz: 'Mg + 2 H₂O → Mg(OH)₂ + H₂↑ zachodzi wyraźnie dopiero po ogrzaniu.', gaz: .3} : {typ: 'nie', tyt: 'Brak reakcji z zimną wodą', row: [], obs: 'Nic się nie dzieje.' + (nad(m, 'H') ? ' Al, Zn i Fe reagują dopiero z parą wodną w wysokiej temperaturze.' : ''), dlacz: nad(m, 'H') ? 'Metal jest za mało aktywny na zimną wodę.' : 'Metal stoi za wodorem.'};
    if (m === sol) return {typ: 'nie', tyt: 'Ten sam metal', row: [], obs: 'Nic się nie dzieje: metal nie wypiera sam siebie.', dlacz: 'Do porównania potrzebne są dwa różne metale.'};
    if (!nad(m, sol)) return {typ: 'nie', tyt: 'Brak reakcji', row: [], obs: 'Metal i roztwór bez zmian.', dlacz: r === 'HCl' ? m + ' stoi za wodorem, więc nie wypiera go z kwasu.' : m + ' stoi w szeregu za ' + sol + ', więc go nie wypiera.'};
    var al = m === 'Al' ? (r === 'HCl' ? ' Glin startuje z opóźnieniem, bo chroni go warstwa Al₂O₃.' : ' Uwaga: glin z nienaruszoną warstwą Al₂O₃ może długo nie reagować; pomaga oczyszczenie lub dodatek soli kuchennej.') : '';
    if (r === 'HCl') return {typ: 'tak', tyt: 'Zachodzi: metal wypiera wodór', row: [v === 3 ? '2 Al + 6 HCl → 2 AlCl₃ + 3 H₂↑' : m + ' + 2 HCl → ' + m + 'Cl₂ + H₂↑'], jon: v === 3 ? '2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂↑' : m + ' + 2 H⁺ → ' + jon + ' + H₂↑', obs: 'Pęcherzyki bezbarwnego gazu, metalu ubywa.' + (m === 'Fe' ? ' Roztwór robi się bladozielony.' : '') + al, dlacz: m + ' stoi przed wodorem.', gaz: {Mg: 2.4, Al: 1.2, Zn: 1.4, Fe: .7}[m], po: m === 'Fe' ? '#cfe3c4' : null};
    var row, jr;
    if (r === 'AgNO3') { row = m + ' + ' + w(v) + 'AgNO₃ → ' + m + '(NO₃)' + (v === 3 ? '₃' : '₂') + ' + ' + w(v) + 'Ag'; jr = m + ' + ' + w(v) + 'Ag⁺ → ' + jon + ' + ' + w(v) + 'Ag'; }
    else if (v === 3) { row = '2 Al + 3 ' + R[r][3] + ' → Al₂(SO₄)₃ + 3 ' + sol; jr = '2 Al + 3 ' + sol + '²⁺ → 2 Al³⁺ + 3 ' + sol; }
    else { row = m + ' + ' + R[r][3] + ' → ' + m + 'SO₄ + ' + sol; jr = m + ' + ' + sol + '²⁺ → ' + jon + ' + ' + sol; }
    var na = {Cu: 'czerwonobrązowy nalot miedzi', Ag: 'błyszczące kryształki srebra', Fe: 'ciemnoszary nalot żelaza', Zn: 'szary nalot cynku'}[sol];
    return {typ: 'tak', tyt: 'Zachodzi: ' + m + ' wypiera ' + sol, row: [row], jon: jr, obs: 'Na metalu pojawia się ' + na + '.' + (r === 'CuSO4' ? ' Niebieska barwa roztworu blednie.' : '') + (r === 'FeSO4' ? ' Bladozielona barwa zanika.' : '') + (m === 'Cu' ? ' Roztwór robi się niebieski od jonów Cu²⁺.' : '') + al, dlacz: m + ' stoi w szeregu przed ' + sol + '.', nalot: M[sol][1], po: m === 'Cu' ? '#8cc4ec' : m === 'Fe' ? '#cfe3c4' : '#dcecf5'};
  }
  function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mix(a, b, k) { var A = hex(a), B = hex(b); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(A[i] + (B[i] - A[i]) * k); }).join(',') + ')'; }
  function los(n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }
  function tx(x, y, t, k, s, o, wg) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14) + '" font-weight="' + (wg || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }

  KLOCKI.def('szereg-metali', {
    opis: 'Szereg aktywności z wyborem metalu i roztworu: przewidujesz, zanurzasz blaszkę i widzisz wynik, równania i obserwacje.',
    domyslne: {metal: 'Fe', roztwor: 'CuSO4'},
    html: function (host, opc) {
      host.innerHTML = '<svg class="sm-g" viewBox="0 0 400 268" style="display:block;width:100%;max-width:600px;margin:0 auto" role="img" aria-label="Szereg aktywności metali i zlewka"></svg><div style="font-size:14px;margin:8px 0 2px">Roztwór:</div><div class="sm-r"></div><div class="sm-b" style="margin-top:8px"></div><div class="sm-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var g = host.querySelector('.sm-g'), wy = host.querySelector('.sm-w'), rb = host.querySelector('.sm-r'), bb = host.querySelector('.sm-b'), m = M[opc.metal] ? opc.metal : 'Fe', r = R[opc.roztwor] ? opc.roztwor : 'CuSO4', st = 0, k = 0, raf = 0, cz = [];
      Object.keys(R).forEach(function (q) { var c = KLOCKI.ui.chip(R[q][3], q === r, function () { r = q; nowe(); }); cz.push([c, q]); rb.appendChild(c); });
      var b = KLOCKI.ui.btn('Zanurz metal', function () { if (st) { nowe(); return; } st = 1; b.textContent = 'Od nowa'; var t0 = performance.now(), D = (typeof RM !== 'undefined' && RM) ? 1 : 3600; (function f(n) { k = Math.max(0, Math.min(1, (n - t0) / D)); rys(n / 1000); if (k < 1) raf = requestAnimationFrame(f); })(t0); tekst(); });
      b.style.cssText += ';background:var(--accent,#0d6868);color:var(--bg,#fff);font-weight:700;padding:9px 16px'; bb.appendChild(b);
      function nowe() { cancelAnimationFrame(raf); st = 0; k = 0; b.textContent = 'Zanurz metal'; cz.forEach(function (c) { KLOCKI.ui.zaznacz(c[0], c[1] === r); }); rys(0); tekst(); }
      function tekst() {
        if (!st) { wy.innerHTML = '<b>' + M[m][2].charAt(0).toUpperCase() + M[m][2].slice(1) + ' (' + m + ') i ' + R[r][0] + '.</b> Zanim klikniesz, porównaj ich miejsca w szeregu i przewidź: zajdzie czy nie? Co zobaczysz?'; return; }
        var z = reakcja(m, r), kol = {tak: 'var(--c-basic,#2e7d4f)', nie: TS, pulapka: 'var(--c-warn,#b06f1c)', groza: 'var(--c-error,#b83a45)'}[z.typ];
        wy.innerHTML = '<div style="font-weight:700;color:' + kol + '">' + z.tyt + '</div><div>' + z.dlacz + '</div>' + z.row.map(function (q) { return '<div style="font-size:16.5px;font-weight:700">' + q + '</div>'; }).join('') + (z.jon ? '<div>' + (z.jonOpis || 'jonowo') + ': <b>' + z.jon + '</b></div>' : '') + '<div>Obserwacja: ' + z.obs + '</div>';
      }
      function rys(t) {
        var z = reakcja(m, r), o = '', i, s = 35.4, y = 42, cel = R[r][1];
        o += '<path d="M12 14H372M364 8l9 6-9 6" fill="none" style="stroke:' + TS + '" stroke-width="1.8" stroke-linecap="round"/>' + '<rect x="128" y="5" width="142" height="18" style="fill:var(--surface,#fff)"/>' + tx(199, 18, 'aktywność maleje', TS, 13, 'middle', 400);
        SZ.forEach(function (q, j) {
          var x = 6 + j * s, a = q === m, c = q === cel, H = q === 'H';
          o += '<g ' + (H ? '' : 'class="sm-m" data-m="' + q + '" style="cursor:pointer"') + '><rect x="' + x + '" y="' + y + '" width="32.5" height="36" rx="8" style="fill:' + (a ? 'var(--accent,#0d6868)' : H ? 'none' : 'var(--surface,#fff)') + ';stroke:' + (a ? 'var(--accent,#0d6868)' : c ? 'var(--c-warn,#b06f1c)' : 'var(--border-strong,#94a3b8)') + '" stroke-width="' + (a || c ? 3 : 1.4) + '"' + (H ? ' stroke-dasharray="4 3"' : '') + '/>' + tx(x + 16.2, y + 24, H ? '(H)' : q, a ? 'var(--bg,#fff)' : 'var(--text)', 15) + '</g>';
        });
        var xm = 22 + SZ.indexOf(m) * s; o += tx(Math.max(26, Math.min(374, xm)), 94, 'metal', 'var(--accent,#0d6868)', 12.5);
        if (cel) { var xc = 22 + SZ.indexOf(cel) * s; if (Math.abs(xc - xm) > 45) o += tx(xc, 94, r === 'HCl' ? 'z kwasu' : 'z soli', 'var(--c-warn,#b06f1c)', 12.5); else o += tx(xc + (xc < xm ? -20 : xc === xm ? 44 : 24), 107, r === 'HCl' ? 'z kwasu' : 'z soli', 'var(--c-warn,#b06f1c)', 12.5); }
        /* zlewka */
        var kol = z.po ? mix(R[r][2], z.po, k) : R[r][2], id = 'smz', dy = st ? Math.min(1, k * 6) * 52 : 0, by = 92 + dy + (st ? 0 : 6), ub = z.typ === 'tak' || z.typ === 'pulapka' || z.typ === 'groza' ? k : 0, akt = SZ.indexOf(m) <= 2;
        o += '<rect x="122" y="152" width="156" height="102" rx="9" style="fill:' + kol + '"/><ellipse cx="200" cy="152" rx="78" ry="5" fill="#fff" opacity=".45"/>';
        if (akt && st) { var rr = Math.max(0, 11 * (1 - ub * .95)), xx = 200 + Math.sin(t * 5) * 45 * (1 - ub); if (rr > 1) o += '<circle cx="' + xx + '" cy="' + (151 - rr * .5) + '" r="' + rr + '" fill="' + M[m][1] + '" stroke="#64748b"/>'; }
        else if (akt) o += '<circle cx="200" cy="124" r="11" fill="' + M[m][1] + '" stroke="#64748b"/>';
        else {
          var gr = 20 - (r === 'HCl' ? 9 * ub : 3 * ub); o += '<rect x="' + (200 - gr / 2) + '" y="' + by + '" width="' + gr + '" height="84" rx="2" fill="' + M[m][1] + '" stroke="#64748b"/>';
          if (z.nalot && k > .15) { var gora = Math.max(by, 156), N = Math.round(64 * (k - .15) / .85), ag = r === 'AgNO3'; for (i = 0; i < N; i++) { var le = i % 2 ? 1 : -1, yy = gora + los(i + 5) * (by + 84 - gora), dl = ag ? 4 + los(i + 40) * 13 * k : 2 + los(i + 40) * 3.5; o += ag ? '<path d="M' + (200 + le * gr / 2) + ' ' + yy + 'l' + le * dl + ' ' + (los(i + 9) * 8 - 4) + '" stroke="#eef2f5" stroke-width="2.6"/><path d="M' + (200 + le * gr / 2) + ' ' + yy + 'l' + le * dl + ' ' + (los(i + 9) * 8 - 4) + '" stroke="#8b97a3" stroke-width="1"/>' : '<circle cx="' + (200 + le * gr / 2) + '" cy="' + yy + '" r="' + dl + '" fill="' + z.nalot + '"/>'; } if (!ag) o += '<rect x="' + (200 - gr / 2) + '" y="' + gora + '" width="' + gr + '" height="' + (by + 84 - gora) + '" fill="' + z.nalot + '" opacity="' + Math.min(.9, k * 1.2) + '"/>'; }
        }
        if (z.gaz && st && k > .08) { var nb = Math.round(z.gaz * 14); for (i = 0; i < nb; i++) { var f = (los(i) + (k * 3.6) * (.5 + los(i + 3) * .5)) % 1, bx = akt ? 200 + (los(i + 70) - .5) * 110 : 200 + (i % 2 ? 1 : -1) * (12 + los(i + 70) * 12); o += '<circle cx="' + bx + '" cy="' + ((akt ? 175 : 240) - f * (akt ? 22 : 86)) + '" r="' + (1.6 + los(i + 11) * 2) + '" fill="#fff" stroke="#8fb4cc" stroke-width=".8"/>'; } }
        if (z.osad && k > .3) for (i = 0; i < 90 * (k - .3) / .7; i++) { var u = los(i + 21) * 2 - 1; o += '<circle cx="' + (200 + u * 70) + '" cy="' + (250 - los(i + 61) * 26 * (1 - u * u * .6)) + '" r="4.5" fill="' + z.osad + '" stroke="rgba(0,0,0,.18)" stroke-width=".6"/>'; }
        o += '<path d="M112 122h9V246q0 11 11 11H268q11 0 11-11V122h9" fill="none" style="stroke:var(--text-muted,#7f8da0)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' + tx(334, 206, R[r][3], 'var(--text)', 16) + tx(66, 150, st ? '' : m, 'var(--text)', 16);
        g.innerHTML = o;
      }
      g.addEventListener('click', function (e) { var q = e.target.closest('.sm-m'); if (q) { m = q.getAttribute('data-m'); nowe(); } });
      nowe();
    }
  });

  /* ---------------------------------------------------------------- masa płytki */
  var P = {'Fe-Cu': ['Fe', 56, 'Cu', 64, 1, '#7d858f', '#c26a3d', 'Fe + Cu²⁺ → Fe²⁺ + Cu'], 'Zn-Cu': ['Zn', 65, 'Cu', 64, 1, '#a9b4c0', '#c26a3d', 'Zn + Cu²⁺ → Zn²⁺ + Cu'], 'Mg-Cu': ['Mg', 24, 'Cu', 64, 1, '#d3d7dc', '#c26a3d', 'Mg + Cu²⁺ → Mg²⁺ + Cu'], 'Cu-Ag': ['Cu', 64, 'Ag', 108, 2, '#c26a3d', '#e3e7ea', 'Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag']};
  KLOCKI.def('plytka-masa', {
    opis: 'Masa płytki metalu w roztworze soli: atomy płytki przechodzą do roztworu, atomy z soli osiadają; suwak liczy ubytek, przyrost i zmianę masy.',
    domyslne: {para: 'Fe-Cu'},
    html: function (host, opc) {
      host.innerHTML = '<div class="pm-t" style="margin-bottom:8px"></div><svg viewBox="0 0 400 200" style="display:block;width:100%;max-width:560px;margin:0 auto" role="img" aria-label="Płytka i atomy"></svg><div class="pm-s"></div><div class="pm-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var t = host.querySelector('.pm-t'), g = host.querySelector('svg'), s = host.querySelector('.pm-s'), wy = host.querySelector('.pm-w'), p = P[opc.para] ? opc.para : 'Fe-Cu', n = 2, cz = [], ok = false;
      Object.keys(P).forEach(function (q) { var c = KLOCKI.ui.chip(P[q][0] + ' w roztworze ' + P[q][2] + (P[q][4] === 2 ? '⁺' : '²⁺'), q === p, function () { p = q; cz.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === p); }); rys(); }); cz.push([c, q]); t.appendChild(c); });
      s.appendChild(KLOCKI.ui.suwak('Przereagowało', 0, 5, 1, n, function (v, e) { n = v; e.textContent = L1(v / 10) + ' mol'; if (ok) rys(); }));
      function L1(v) { return String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−'); }
      function kul(x, y, r, k, tt, jon) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + k + '" stroke="' + (jon ? '#dc2626' : '#475569') + '" stroke-width="' + (jon ? 2.2 : 1.1) + '"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="' + (jon ? 10.5 : 11) + '" font-weight="700" ' + F + ' fill="#0f172a">' + tt + '</text>'; }
      function rys() {
        var q = P[p], o = '<rect x="6" y="8" width="388" height="170" rx="12" fill="#bee1f5" opacity=".38"/>', i, j, X0 = 40, zn = 0;
        for (j = 0; j < 4; j++) for (i = 0; i < 5; i++) { var usun = j === 3 && i < n; if (!usun) o += kul(X0 + j * 30, 32 + i * 30, 14, q[5], q[0]); else o += '<circle cx="' + (X0 + j * 30) + '" cy="' + (32 + i * 30) + '" r="13" fill="none" stroke="#64748b" stroke-dasharray="3 3"/>'; }
        for (i = 0; i < n; i++) { for (j = 0; j < q[4]; j++) o += kul(X0 + 120 + j * 29, 32 + i * 30, 13.5, q[6], q[2]); o += kul(300 + (i % 2) * 48, 30 + i * 30, 15, '#fee2e2', q[0] + '²⁺', 1); }
        for (i = n; i < 5; i++) for (j = 0; j < q[4]; j++) o += kul(262 + j * 36 + (i % 2) * 72, 32 + i * 30, 15, '#fee2e2', q[2] + (q[4] === 2 ? '⁺' : '²⁺'), 1);
        o += tx(X0 + 45, 195, 'płytka', 'var(--text)', 13) + (n ? tx(X0 + 120 + (q[4] - 1) * 14, 195, 'osad', 'var(--text)', 13) : '') + tx(320, 195, 'jony w roztworze', 'var(--text)', 13);
        g.innerHTML = o;
        var ub = q[1] * n / 10, pz = q[3] * q[4] * n / 10, d = pz - ub, d1 = q[3] * q[4] - q[1];
        wy.innerHTML = '<div><b>' + q[7] + '</b></div><div>Rozpuściło się: ' + L1(n / 10) + ' mol · ' + q[1] + ' g/mol = <b>' + L1(ub) + ' g ' + q[0] + '</b></div><div>Osiadło: ' + (q[4] === 2 ? '2 · ' : '') + L1(n / 10) + ' mol · ' + q[3] + ' g/mol = <b>' + L1(pz) + ' g ' + q[2] + '</b></div><div>Zmiana masy płytki: ' + L1(pz) + ' − ' + L1(ub) + ' = <b style="color:' + (d >= 0 ? 'var(--c-basic,#2e7d4f)' : 'var(--c-error,#b83a45)') + '">' + (d > 0 ? '+' : '') + L1(d) + ' g</b></div><div style="font-size:14px">Na 1 mol ' + q[0] + ' płytka ' + (d1 > 0 ? 'zyskuje ' : 'traci ') + Math.abs(d1) + ' g.</div>';
      }
      ok = true; rys();
    }
  });

  /* ---------------------------------------------------------------- cykl miedzi */
  var KR = [
    ['Cu', 'CuO', '2 Cu + O₂ → 2 CuO', 'ogrzewanie na powietrzu', 'Różowoczerwony metal pokrywa się czernią.', 'synteza'],
    ['CuO', 'CuCl2', 'CuO + 2 HCl → CuCl₂ + H₂O', 'kwas solny', 'Czarny proszek znika, roztwór robi się niebieskozielony.', 'jonowo: CuO + 2 H⁺ → Cu²⁺ + H₂O'],
    ['CuCl2', 'CuOH2', 'CuCl₂ + 2 NaOH → Cu(OH)₂↓ + 2 NaCl', 'roztwór NaOH', 'Wypada niebieski, galaretowaty osad.', 'jonowo: Cu²⁺ + 2 OH⁻ → Cu(OH)₂↓'],
    ['CuOH2', 'CuO', 'Cu(OH)₂ → CuO + H₂O', 'ogrzewanie', 'Niebieski osad czernieje.', 'analiza'],
    ['CuO', 'Cu', 'CuO + H₂ → Cu + H₂O', 'wodór, ogrzewanie', 'Czarny proszek czerwienieje, na ściankach pojawiają się krople wody.', 'redukcja tlenku']
  ];
  KLOCKI.def('cykl-miedzi', {
    opis: 'Obieg miedzi: Cu → CuO → CuCl₂ → Cu(OH)₂ → CuO → Cu; barwy substancji, kolejne kroki na przycisk.',
    domyslne: {},
    html: function (host) {
      host.innerHTML = '<svg viewBox="0 0 400 236" style="display:block;width:100%;max-width:580px;margin:0 auto" role="img" aria-label="Obieg przemian miedzi"></svg><div class="cm-b"></div><div class="cm-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var g = host.querySelector('svg'), wy = host.querySelector('.cm-w'), bb = host.querySelector('.cm-b'), i = 0, od = false;
      var N = {Cu: [58, 118, '#c26a3d', 'Cu', 'metal'], CuO: [190, 118, '#26292e', 'CuO', 'tlenek'], CuCl2: [330, 48, '#3fb3b0', 'CuCl₂', 'sól'], CuOH2: [330, 188, '#4f8fd6', 'Cu(OH)₂', 'wodorotlenek']};
      var S = ['M92 104Q124 88 154 104', 'M212 88Q236 50 288 46', 'M352 86Q366 118 352 150', 'M288 192Q236 188 212 150', 'M154 134Q124 150 92 134'], G = [[154, 104, 28], [288, 46, -5], [352, 150, 113], [212, 150, 239], [92, 134, 208]], E = [[123, 84], [236, 50], [378, 122], [236, 194], [123, 164]];
      var b1 = KLOCKI.ui.btn('Pokaż równanie', function () { if (!od) od = true; else { i = (i + 1) % 5; od = false; } rys(); }), b0 = KLOCKI.ui.btn('Poprzedni krok', function () { i = (i + 4) % 5; od = false; rys(); });
      b1.style.cssText += ';background:var(--accent,#0d6868);color:var(--bg,#fff);font-weight:700;padding:9px 16px'; bb.appendChild(b1); bb.appendChild(b0);
      function rys() {
        var o = S.map(function (d, j) { var a = j === i, k = a ? 'var(--accent,#0d6868)' : 'var(--border-strong,#94a3b8)'; return '<path d="' + d + '" fill="none" style="stroke:' + k + '" stroke-width="' + (a ? 5 : 2.4) + '" stroke-linecap="round"/><path d="M-11 -7L0 0L-11 7" transform="translate(' + G[j][0] + ' ' + G[j][1] + ') rotate(' + G[j][2] + ')" fill="none" style="stroke:' + k + '" stroke-width="' + (a ? 5 : 2.4) + '" stroke-linecap="round" stroke-linejoin="round"/><g class="cm-k" data-k="' + j + '" style="cursor:pointer"><circle cx="' + E[j][0] + '" cy="' + E[j][1] + '" r="14" style="fill:' + (a ? 'var(--accent,#0d6868)' : 'var(--surface,#fff)') + ';stroke:' + k + '" stroke-width="2"/>' + tx(E[j][0], E[j][1] + 5, j + 1, a ? 'var(--bg,#fff)' : 'var(--text)', 14) + '</g>'; }).join('');
        Object.keys(N).forEach(function (q) { var n = N[q], a = KR[i][0] === q || KR[i][1] === q; o += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="32" fill="' + n[2] + '" style="stroke:' + (a ? 'var(--accent,#0d6868)' : 'var(--border-strong,#94a3b8)') + '" stroke-width="' + (a ? 5 : 2) + '"/><text x="' + n[0] + '" y="' + (n[1] + 5) + '" text-anchor="middle" font-size="' + (q === 'CuOH2' ? 13.5 : 16) + '" font-weight="700" ' + F + ' fill="' + (q === 'CuO' || q === 'Cu' ? '#fff' : '#0b1220') + '">' + n[3] + '</text>' + tx(n[0], n[1] + 48, n[4], TS, 13, 'middle', 400); });
        g.innerHTML = o; b1.textContent = od ? 'Następny krok' : 'Pokaż równanie';
        var k = KR[i]; wy.innerHTML = '<div><b>Krok ' + (i + 1) + ': ' + N[k[0]][3] + ' → ' + N[k[1]][3] + '</b></div>' + (od ? '<div style="font-size:17px;font-weight:700">' + k[2] + '</div><div>Warunki lub odczynnik: ' + k[3] + '. ' + k[5].charAt(0).toUpperCase() + k[5].slice(1) + '.</div><div>Obserwacja: ' + k[4] + '</div>' : '<div>Czym podziałasz i co zobaczysz? Zapisz równanie, potem sprawdź.</div>');
      }
      g.addEventListener('click', function (e) { var q = e.target.closest('.cm-k'); if (q) { i = +q.getAttribute('data-k'); od = false; rys(); } });
      rys();
    }
  });
  KLOCKI.szereg = {reakcja: reakcja, SZ: SZ, R: R, M: M};   // do testów
})();
