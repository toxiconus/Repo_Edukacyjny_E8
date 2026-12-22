/* KLOCEK: krzywe-rozpuszczalnosci (v2, SVG) — rozpuszczalność (g substancji na 100 g wody) a temperatura.
   Dane: tabela A z LKO-KRZYWE i tabela z R03. Między punktami tabeli krzywa jest wygładzona (monotonicznie) — odczyt „ok.”.
   Opcje (w lekcji): tryb="odczyt"       (domyślnie) wykres + zlewka: przesuwasz punkt (T, m), zlewka pokazuje osad
                     tryb="chlodzenie"   nasycony roztwór stygnie od T1 do T2; osad i pełny zapis obliczenia
                     tryb="oczyszczanie" KNO₃ z domieszką NaCl: ile „mieści” woda, co wypada, co zostaje
                     tryb="stezenie"     masa roztworu = 100 g wody + S; dlaczego 110/100 to nie stężenie
                     subst="KNO3,NaCl"   lista kluczy z DANE (pierwsza = wybrana na starcie)
                     T="60" m="120"      punkt startowy (tryb odczyt) · T1 T2 mw — start trybu chłodzenie · strefy="0" bez podpisów stref */
(function () {
  var DANE = {
    'KNO3':     {nazwa: 'KNO₃',  kolor: '#dc2626', pkt: [[20, 32], [40, 62], [60, 110], [80, 167]]},
    'NaCl':     {nazwa: 'NaCl',  kolor: '#2563eb', pkt: [[20, 36], [40, 36.5], [60, 37], [80, 38]]},
    'NH4Cl':    {nazwa: 'NH₄Cl', kolor: '#16a34a', pkt: [[20, 37], [40, 46], [60, 55], [80, 66]]},
    'KNO3-R03': {nazwa: 'KNO₃',  kolor: '#dc2626', pkt: [[0, 13], [20, 32], [40, 64], [60, 110], [80, 169]]},
    'NaCl-R03': {nazwa: 'NaCl',  kolor: '#2563eb', pkt: [[0, 36], [20, 36], [40, 37], [60, 37], [80, 38]]}
  };
  /* styczne Fritscha–Carlsona: krzywa gładka i bez fałszywych „górek” między punktami */
  Object.keys(DANE).forEach(function (k) {
    var p = DANE[k].pkt, n = p.length, d = [], m = [], i;
    for (i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    DANE[k].m = m;
  });
  function S(k, T) {
    var d = DANE[k], p = d.pkt, i = 0;
    T = Math.max(p[0][0], Math.min(p[p.length - 1][0], T));
    while (i < p.length - 2 && T > p[i + 1][0]) i++;
    var h = p[i + 1][0] - p[i][0], t = (T - p[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * p[i][1] + (t3 - 2 * t2 + t) * h * d.m[i] + (3 * t2 - 2 * t3) * p[i + 1][1] + (t3 - t2) * h * d.m[i + 1];
  }
  function zTabeli(k, T) { return DANE[k].pkt.some(function (q) { return q[0] === T; }); }
  function L(v, n) { var a = Math.pow(10, n === undefined ? 1 : n); return String(Math.round(v * a) / a).replace('.', ','); }
  function Sr(k, T) { var v = S(k, T); return zTabeli(k, T) ? v : Math.round(v); }

  var uid = 0;
  function ramka(host, cls) { host.innerHTML = '<div class="kr ' + (cls || '') + '"></div>'; return host.firstChild; }
  function css() {
    if (document.getElementById('kr-css')) return;
    var s = document.createElement('style'); s.id = 'kr-css';
    s.textContent = '.kr{font-size:15px;color:var(--text)}.kr svg{display:block;width:100%;height:auto;overflow:visible}.kr text{font-family:system-ui,sans-serif;fill:var(--text-soft,#4a5568)}' +
      '.kr-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,190px);grid-template-areas:"g z" "s s";gap:4px 14px;align-items:end}.kr-2>svg:first-child{grid-area:g}.kr-2>svg+svg{grid-area:z}.kr-2>.kr-su{grid-area:s}.kr-ch{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 8px}' +
      '.kr-w{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.55}.kr-w b{color:var(--text)}.kr-w p{margin:0 0 4px}.kr-w p:last-child{margin:0}' +
      '.kr-st{display:inline-block;padding:2px 10px;border-radius:999px;font-weight:700;font-size:14px;color:var(--surface,#fff)}.kr-su{margin-top:8px}.kr-go{font:inherit;font-weight:700;padding:9px 18px;border:0;border-radius:999px;background:var(--accent,#0d6868);color:var(--bg,#fff);cursor:pointer;margin:6px 6px 0 0}' +
      '.kr-ok{color:var(--c-basic,#2e7d4f);font-weight:700}.kr-zle{color:var(--c-error,#b83a45);font-weight:700}' +
      '@media(max-width:560px){.kr-2{grid-template-columns:112px minmax(0,1fr);grid-template-areas:"g g" "z s";align-items:center}.kr-2 label>span{flex:1 0 100%!important}}';
    document.head.appendChild(s);
  }

  /* wykres: zwraca {svg, px, py, naT, naM, warstwa} */
  function wykres(keys, Mmax, W, H) {
    var l = 46, r = 10, t = 12, b = 40, T0 = Math.min.apply(null, keys.map(function (k) { return DANE[k].pkt[0][0]; })), T1 = 80;
    var px = function (T) { return l + (T - T0) / (T1 - T0) * (W - l - r); }, py = function (m) { return H - b - m / Mmax * (H - t - b); }, o = '', i;
    for (i = T0; i <= T1; i += 10) o += '<line x1="' + px(i) + '" x2="' + px(i) + '" y1="' + t + '" y2="' + (H - b) + '" style="stroke:var(--border,#e5e9ee)" stroke-width="' + (i % 20 ? .6 : 1) + '"/>' + (i % 20 ? '' : '<text x="' + px(i) + '" y="' + (H - b + 16) + '" text-anchor="middle" font-size="12">' + i + '</text>');
    for (i = 0; i <= Mmax; i += 20) o += '<line x1="' + l + '" x2="' + (W - r) + '" y1="' + py(i) + '" y2="' + py(i) + '" style="stroke:var(--border,#e5e9ee)" stroke-width="' + (i % 40 ? .6 : 1) + '"/>' + (i % 40 ? '' : '<text x="' + (l - 6) + '" y="' + (py(i) + 4) + '" text-anchor="end" font-size="12">' + i + '</text>');
    o += '<path d="M' + l + ' ' + t + 'V' + (H - b) + 'H' + (W - r) + '" fill="none" style="stroke:var(--text-soft,#4a5568)" stroke-width="1.5"/>' +
      '<text x="' + ((l + W - r) / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="12">temperatura (°C)</text>' +
      '<text transform="translate(9 ' + ((t + H - b) / 2) + ') rotate(-90)" text-anchor="middle" font-size="12">g na 100 g wody</text>';
    return {o: o, px: px, py: py, T0: T0, T1: T1, W: W, H: H, l: l, t: t, b: b, r: r, Mmax: Mmax,
      linia: function (k) { var d = '', T; for (T = DANE[k].pkt[0][0]; T <= 80; T += 1) d += (d ? 'L' : 'M') + px(T).toFixed(1) + ' ' + py(S(k, T)).toFixed(1); return d; },
      krzywa: function (k, on) {
        return '<path d="' + this.linia(k) + '" fill="none" stroke="' + DANE[k].kolor + '" stroke-width="' + (on ? 3 : 2) + '" stroke-linecap="round" opacity="' + (on ? 1 : .38) + '"/>' +
          DANE[k].pkt.map(function (q) { return '<circle cx="' + px(q[0]) + '" cy="' + py(q[1]) + '" r="' + (on ? 3.5 : 2.5) + '" fill="' + DANE[k].kolor + '" opacity="' + (on ? 1 : .38) + '"/>'; }).join('');
      }};
  }

  /* zlewka: masa rozpuszczona r, osad os (g na 100 g wody), T */
  function zlewka(r, os, T, podpis) {
    var o = '', hh = Math.min(62, os * .52), i, id = 'krz' + (++uid);
    var dno = 176, a = [], los = function (n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
    o += '<defs><clipPath id="' + id + '"><path d="M14 40V168q0 10 10 10H96q10 0 10-10V40Z"/></clipPath></defs>';
    o += '<g clip-path="url(#' + id + ')"><rect x="14" y="70" width="92" height="110" fill="#bee1f5" opacity=".75"/><ellipse cx="60" cy="70" rx="46" ry="5" fill="#d9eefa"/>';
    var n = Math.min(46, Math.round(r / 3.6));                       // drobiny rozpuszczone: rozproszone w całej cieczy
    for (i = 0; i < n; i++) o += '<circle cx="' + (20 + los(i + 3) * 80).toFixed(1) + '" cy="' + (78 + los(i + 91) * (92 - hh)).toFixed(1) + '" r="1.7" fill="#3b7fb0" opacity=".65"/>';
    if (os > .4) {                                                     // kryształy: wzgórek na dnie
      var g = Math.max(4, Math.round(os * 1.15));
      for (i = 0; i < g; i++) { var u = los(i + 7) * 2 - 1, x = 60 + u * 40, y = dno - 3 - los(i + 55) * hh * (1 - u * u * .75), s = 5 + los(i + 200) * 4; a.push([y, '<rect x="' + (x - s / 2).toFixed(1) + '" y="' + (y - s / 2).toFixed(1) + '" width="' + s.toFixed(1) + '" height="' + s.toFixed(1) + '" transform="rotate(' + Math.round(los(i + 9) * 90) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="#fdfefe" stroke="#8fa3b5" stroke-width=".9"/>']); }
      a.sort(function (p, q) { return p[0] - q[0]; }).forEach(function (q) { o += q[1]; });
    }
    o += '</g><path d="M8 34h6V168q0 10 10 10H96q10 0 10-10V34h6" fill="none" style="stroke:var(--text-muted,#7f8da0)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 46V160" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>';
    var tH = 12 + (T / 90) * 62;                                       // termometr
    o += '<rect x="86" y="14" width="8" height="96" rx="4" fill="#fff" stroke="#7f8da0" stroke-width="1.2"/><rect x="88.4" y="' + (104 - tH) + '" width="3.2" height="' + tH + '" fill="#dc2626"/><circle cx="90" cy="108" r="6.5" fill="#dc2626" stroke="#7f8da0" stroke-width="1"/>';
    o += '<text x="78" y="24" text-anchor="end" font-size="14" font-weight="700" style="fill:var(--text)">' + Math.round(T) + ' °C</text>';
    o += '<text x="60" y="196" text-anchor="middle" font-size="12.5">' + podpis + '</text>';
    return o;
  }
  var zlSvg = function (tytul) { return '<svg viewBox="0 0 120 202" role="img" aria-label="' + tytul + '"></svg>'; };

  function suw(box, et, mn, mx, st, w, f) { var l = KLOCKI.ui.suwak(et, mn, mx, st, w, f); box.appendChild(l); return l.querySelector('input'); }
  function chipy(box, keys, akt, f) {
    var bs = keys.map(function (k) { var b = KLOCKI.ui.chip(DANE[k].nazwa, k === akt, function () { bs.forEach(function (c, i) { KLOCKI.ui.zaznacz(c, keys[i] === k); }); f(k); }); box.appendChild(b); return b; });
  }

  /* ------------------------------------------------ tryb: odczyt */
  function odczyt(host, opc, keys) {
    var R = ramka(host, 'kr-odczyt'), k = keys[0], T = Number(opc.T), m = Number(opc.m);
    if (isNaN(T)) T = 40; if (opc.m === null || isNaN(m)) m = Math.round(S(k, T) * .6);
    R.innerHTML = '<div class="kr-ch"></div><div class="kr-2"><svg class="kr-g" viewBox="0 0 400 300" role="img" aria-label="Wykres krzywych rozpuszczalności z ruchomym punktem"></svg>' + zlSvg('Zlewka ze 100 g wody') + '<div class="kr-su"></div></div><div class="kr-w" aria-live="polite"></div>';
    var g = R.querySelector('.kr-g'), z = R.querySelectorAll('svg')[1], w = R.querySelector('.kr-w'), A = wykres(keys, 180, 400, 300);
    chipy(R.querySelector('.kr-ch'), keys, k, function (n) { k = n; rys(); });
    var su = R.querySelector('.kr-su'), gotowe = false;
    var iT = suw(su, 'Temperatura', A.T0, 80, 1, T, function (v, e) { T = v; e.textContent = v + ' °C'; if (gotowe) rys(); });
    var im = suw(su, 'Wsypano soli', 0, 180, 1, m, function (v, e) { m = v; e.textContent = v + ' g'; if (gotowe) rys(); });
    function rys() {
      var s = Sr(k, T), os = Math.max(0, m - s), rr = Math.min(m, s), rowno = Math.abs(m - s) < .75;
      var stan = rowno ? ['nasycony', 'var(--c-understand,#2b5e9c)'] : m > s ? ['nasycony z osadem', 'var(--c-error,#b83a45)'] : ['nienasycony', 'var(--c-basic,#2e7d4f)'];
      var ln = A.linia(k), dol = 'L' + A.px(80) + ' ' + A.py(0) + 'L' + A.px(A.T0) + ' ' + A.py(0) + 'Z', gora = 'L' + A.px(80) + ' ' + A.t + 'L' + A.px(A.T0) + ' ' + A.t + 'Z';
      g.innerHTML = '<path d="' + ln + gora + '" style="fill:var(--c-error,#b83a45)" opacity="' + (m > s && !rowno ? .14 : .05) + '"/><path d="' + ln + dol + '" style="fill:var(--c-basic,#2e7d4f)" opacity="' + (m < s && !rowno ? .16 : .06) + '"/>' + A.o +
        (Number(opc.strefy) === 0 ? '' : '<text x="' + (A.l + 10) + '" y="30" font-size="12.5" font-weight="700" style="fill:var(--c-error,#b83a45)">nad krzywą: osad na dnie</text><text x="' + (400 - A.r - 8) + '" y="' + (A.py(0) - 8) + '" text-anchor="end" font-size="12.5" font-weight="700" style="fill:var(--c-basic,#2e7d4f)">pod krzywą: jeszcze się zmieści</text>') +
        keys.map(function (q) { return q === k ? '' : A.krzywa(q, false); }).join('') + A.krzywa(k, true) +
        '<path d="M' + A.px(T) + ' ' + A.py(0) + 'V' + A.py(s) + 'H' + A.l + '" fill="none" stroke="' + DANE[k].kolor + '" stroke-width="1.5" stroke-dasharray="5 4"/>' +
        '<line x1="' + A.px(T) + '" x2="' + A.px(T) + '" y1="' + A.py(m) + '" y2="' + A.py(s) + '" style="stroke:' + stan[1] + '" stroke-width="4" stroke-linecap="round" opacity=".55"/>' +
        '<circle cx="' + A.px(T) + '" cy="' + A.py(m) + '" r="22" fill="transparent" class="kr-h" style="cursor:grab;touch-action:none"/><circle cx="' + A.px(T) + '" cy="' + A.py(m) + '" r="8" fill="#fbbf24" style="stroke:var(--text)" stroke-width="2" pointer-events="none"/>';
      z.innerHTML = zlewka(rr, os, T, os > .75 ? 'osad: ' + L(os) + ' g' : 'bez osadu');
      var ok = zTabeli(k, T) ? '' : 'ok. ';
      w.innerHTML = '<p><span class="kr-st" style="background:' + stan[1] + '">roztwór ' + stan[0] + '</span></p><p>W ' + T + ' °C w 100 g wody mieści się ' + ok + '<b>' + L(s) + ' g</b> ' + DANE[k].nazwa + '. Wsypano <b>' + L(m) + ' g</b>.</p><p>' +
        (rowno ? 'Punkt leży na krzywej: rozpuściło się wszystko i nic więcej się nie zmieści.' : m > s ? 'Nadmiar na dnie: ' + L(m) + ' − ' + L(s) + ' = <b>' + ok + L(os) + ' g</b>.' : 'Zmieści się jeszcze: ' + L(s) + ' − ' + L(m) + ' = <b>' + ok + L(s - m) + ' g</b>.') + '</p>';
    }
    function zPkt(e) {
      var b = g.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 400, y = (e.clientY - b.top) / b.height * 300;
      iT.value = A.T0 + (x - A.l) / (400 - A.l - A.r) * (80 - A.T0); im.value = (300 - A.b - y) / (300 - A.t - A.b) * 180;
      iT.dispatchEvent(new Event('input')); im.dispatchEvent(new Event('input'));
    }
    var ciag = false;
    g.addEventListener('pointerdown', function (e) { if (e.target.classList.contains('kr-h')) { ciag = true; e.preventDefault(); } });
    window.addEventListener('pointermove', function (e) { if (ciag) zPkt(e); }); window.addEventListener('pointerup', function () { ciag = false; }); window.addEventListener('pointercancel', function () { ciag = false; });
    g.addEventListener('click', function (e) { if (!e.target.classList.contains('kr-h')) zPkt(e); });
    gotowe = true; rys();
  }

  /* ------------------------------------------------ tryb: chłodzenie */
  function chlodzenie(host, opc, keys) {
    var R = ramka(host), k = keys[0], T1 = Number(opc.T1) || 60, T2 = Number(opc.T2) || 20, mw = Number(opc.mw) || 100, T = T1, raf = 0;
    R.innerHTML = '<div class="kr-ch"></div><div class="kr-2"><svg class="kr-g" viewBox="0 0 400 270" role="img" aria-label="Punkt zjeżdża po krzywej podczas chłodzenia"></svg>' + zlSvg('Zlewka: podczas chłodzenia wypadają kryształy') + '<div class="kr-su"></div></div><button type="button" class="kr-go">Ochłodź</button><div class="kr-w" aria-live="polite"></div>';
    var g = R.querySelector('.kr-g'), z = R.querySelectorAll('svg')[1], w = R.querySelector('.kr-w'), A = wykres(keys, 180, 400, 270), go = R.querySelector('.kr-go'), gotowe = false;
    chipy(R.querySelector('.kr-ch'), keys, k, function (n) { k = n; reset(); });
    var su = R.querySelector('.kr-su');
    suw(su, 'Start: T₁', 40, 80, 20, T1, function (v, e) { T1 = v; e.textContent = v + ' °C'; if (gotowe) reset(); });
    suw(su, 'Koniec: T₂', 20, 60, 20, T2, function (v, e) { T2 = v; e.textContent = v + ' °C'; if (gotowe) reset(); });
    suw(su, 'Masa wody', 50, 300, 50, mw, function (v, e) { mw = v; e.textContent = v + ' g'; if (gotowe) reset(); });
    function reset() { cancelAnimationFrame(raf); T = T1; go.textContent = 'Ochłodź'; go.disabled = T2 >= T1; go.style.opacity = go.disabled ? .45 : 1; rys(); }
    function rys() {
      var s1 = S(k, T1), s = S(k, T), s2 = S(k, T2), kon = T === T2 && T2 < T1;
      g.innerHTML = A.o + keys.map(function (q) { return q === k ? '' : A.krzywa(q, false); }).join('') + A.krzywa(k, true) +
        '<path d="M' + A.l + ' ' + A.py(s1) + 'H' + A.px(T1) + 'M' + A.l + ' ' + A.py(s) + 'H' + A.px(T) + '" stroke="' + DANE[k].kolor + '" stroke-width="1.5" stroke-dasharray="5 4"/>' +
        (s1 - s > .5 ? '<line x1="' + (A.l + 14) + '" x2="' + (A.l + 14) + '" y1="' + A.py(s1) + '" y2="' + A.py(s) + '" style="stroke:var(--c-error,#b83a45)" stroke-width="5"/>' + (A.py(s) - A.py(s1) > 16 ? '<text x="' + (A.l + 23) + '" y="' + ((A.py(s1) + A.py(s)) / 2 + 5) + '" font-size="13.5" font-weight="700" style="fill:var(--c-error,#b83a45);paint-order:stroke;stroke:var(--surface,#fff);stroke-width:4px">wypada ' + L(s1 - s, 0) + ' g</text>' : '') : '') +
        '<circle cx="' + A.px(T) + '" cy="' + A.py(s) + '" r="8" fill="#fbbf24" style="stroke:var(--text)" stroke-width="2"/>';
      z.innerHTML = zlewka(s, s1 - s, T, s1 - s > .05 ? 'osad: ' + L((s1 - s) * mw / 100, kon ? 1 : 0) + ' g' : 'nasycony');
      if (T2 >= T1) w.innerHTML = '<p>Ustaw T₂ niższe niż T₁.</p>';
      else w.innerHTML = '<p>1. Odczyt: w ' + T1 + ' °C <b>' + L(s1) + ' g</b>, w ' + T2 + ' °C <b>' + L(s2) + ' g</b> (na 100 g wody).</p><p>2. Różnica: ' + L(s1) + ' − ' + L(s2) + ' = <b>' + L(s1 - s2) + ' g</b> na każde 100 g wody.</p><p>3. Skalowanie: ' + L(s1 - s2) + ' · ' + mw + ' / 100 = <b' + (kon ? ' class="kr-ok"' : '') + '>' + L((s1 - s2) * mw / 100) + ' g osadu</b>.</p>';
    }
    go.onclick = function () {
      if (T === T2) { reset(); return; }
      cancelAnimationFrame(raf); var t0 = performance.now(), cz = (typeof RM !== 'undefined' && RM) ? 1 : 3200;
      (function f(n) { var u = Math.max(0, Math.min(1, (n - t0) / cz)); T = u >= 1 ? T2 : T1 + (T2 - T1) * u; rys(); if (u < 1) raf = requestAnimationFrame(f); else go.textContent = 'Od początku'; })(t0);
    };
    gotowe = true; reset();
  }

  /* ------------------------------------------------ tryb: oczyszczanie */
  function oczyszczanie(host, opc) {
    var R = ramka(host), M = {KNO3: Number(opc.mK) || 110, NaCl: Number(opc.mN) || 6}, T = 60, raf = 0;
    R.innerHTML = '<svg viewBox="0 0 400 236" role="img" aria-label="Dwa pojemniki: ile KNO₃ i NaCl mieści 100 g wody"></svg><div class="kr-su"></div><button type="button" class="kr-go">Ochłodź do 20 °C</button><div class="kr-w" aria-live="polite"></div>';
    var g = R.querySelector('svg'), w = R.querySelector('.kr-w'), go = R.querySelector('.kr-go'), gotowe = false;
    var iT = suw(R.querySelector('.kr-su'), 'Temperatura', 20, 60, 1, 60, function (v, e) { T = v; e.textContent = v + ' °C'; if (gotowe) rys(); });
    function rys() {
      var o = '', os = {}, sk = 330 / 120;
      ['KNO3', 'NaCl'].forEach(function (k, i) {
        var y = 34 + i * 104, s = S(k, T), roz = Math.min(M[k], s), c = os[k] = Math.max(0, M[k] - s), d = DANE[k];
        o += '<text x="10" y="' + (y - 12) + '" font-size="14.5" font-weight="700" style="fill:var(--text)">' + d.nazwa + '</text><text x="70" y="' + (y - 12) + '" font-size="12.5">woda mieści ' + (zTabeli(k, T) ? '' : 'ok. ') + L(s, zTabeli(k, T) ? 1 : 0) + ' g</text>' +
          '<rect x="10" y="' + y + '" width="' + s * sk + '" height="34" rx="4" fill="#bee1f5" opacity=".45"/><rect x="10" y="' + y + '" width="' + roz * sk + '" height="34" rx="4" fill="' + d.kolor + '" opacity=".72"/>' +
          (c > .5 ? '<rect x="' + (10 + s * sk) + '" y="' + y + '" width="' + c * sk + '" height="34" rx="4" fill="#fdfefe" stroke="#8fa3b5" stroke-width="1.5" stroke-dasharray="2 2"/>' : '') +
          '<path d="M' + (10 + s * sk) + ' ' + (y - 6) + 'v46" style="stroke:var(--text)" stroke-width="2.5"/>' +
          '<text x="10" y="' + (y + 52) + '" font-size="12.5">w roztworze: ' + L(roz, zTabeli(k, T) ? 1 : 0) + ' g</text>' + (c > .5 ? '<text x="' + (10 + M[k] * sk) + '" y="' + (y + 52) + '" text-anchor="end" font-size="12.5" font-weight="700" style="fill:var(--c-error,#b83a45)">kryształy: ' + L(c, zTabeli(k, T) ? 1 : 0) + ' g</text>' : '');
      });
      g.innerHTML = o + '<text x="10" y="230" font-size="12">pionowa kreska = granica: tyle mieści 100 g wody</text>';
      w.innerHTML = os.KNO3 < .5 ? '<p>W 60 °C wszystko jest rozpuszczone: ' + L(M.KNO3) + ' g KNO₃ i ' + L(M.NaCl) + ' g NaCl w 100 g wody.</p>' : '<p>Granica KNO₃ przesunęła się w lewo, więc nadmiar <b>wypada jako kryształy</b>. Granica NaCl prawie stoi, a ' + L(M.NaCl) + ' g to dużo mniej, niż woda mieści, więc <b>sól kuchenna zostaje w wodzie</b>.</p>' + (T === 20 ? '<p class="kr-ok">Na sączku: ' + L(os.KNO3) + ' g KNO₃ bez NaCl.</p>' : '');
    }
    go.onclick = function () {
      cancelAnimationFrame(raf); if (T <= 20) { iT.value = 60; iT.dispatchEvent(new Event('input')); go.textContent = 'Ochłodź do 20 °C'; return; }
      var t0 = performance.now(), Tp = T, cz = (typeof RM !== 'undefined' && RM) ? 1 : 3000;
      (function f(n) { var u = Math.max(0, Math.min(1, (n - t0) / cz)); iT.value = Tp + (20 - Tp) * u; iT.dispatchEvent(new Event('input')); if (u < 1) raf = requestAnimationFrame(f); else go.textContent = 'Od początku'; })(t0);
    };
    gotowe = true; rys();
  }

  /* ------------------------------------------------ tryb: stężenie */
  function stezenie(host, opc, keys) {
    var R = ramka(host), k = keys[0], T = Number(opc.T) || 60;
    R.innerHTML = '<div class="kr-ch"></div><svg viewBox="0 0 400 128" role="img" aria-label="Pasek: 100 g wody i rozpuszczona sól razem tworzą masę roztworu"></svg><div class="kr-su"></div><div class="kr-w" aria-live="polite"></div>';
    var g = R.querySelector('svg'), w = R.querySelector('.kr-w'), gotowe = false;
    chipy(R.querySelector('.kr-ch'), keys, k, function (n) { k = n; rys(); });
    suw(R.querySelector('.kr-su'), 'Temperatura', 20, 80, 20, T, function (v, e) { T = v; e.textContent = v + ' °C'; if (gotowe) rys(); });
    function rys() {
      var s = S(k, T), sk = 380 / 267, a = 10 + 100 * sk, e = a + s * sk, zl = s / 100 * 100, ok = s / (100 + s) * 100;
      g.innerHTML = '<rect x="10" y="26" width="' + 100 * sk + '" height="40" fill="#bee1f5"/><rect x="' + a + '" y="26" width="' + s * sk + '" height="40" fill="' + DANE[k].kolor + '" opacity=".78"/><rect x="10" y="26" width="' + (e - 10) + '" height="40" rx="3" fill="none" style="stroke:var(--text-soft)" stroke-width="1.5"/>' +
        '<text x="' + (10 + 50 * sk) + '" y="51" text-anchor="middle" font-size="14" font-weight="700" style="fill:#0f172a">woda 100 g</text><text x="' + ((a + e) / 2) + '" y="18" text-anchor="middle" font-size="13.5" font-weight="700" style="fill:var(--text)">' + DANE[k].nazwa + ' ' + L(s) + ' g</text>' +
        '<path d="M10 76v8H' + e + 'v-8" fill="none" style="stroke:var(--c-basic,#2e7d4f)" stroke-width="2.5"/><text x="10" y="106" font-size="14" font-weight="700" style="fill:var(--c-basic,#2e7d4f)">cały roztwór: 100 + ' + L(s) + ' = ' + L(100 + s) + ' g</text>';
      w.innerHTML = '<p><span class="kr-ok">✓ ' + L(s) + ' / ' + L(100 + s) + ' · 100% ≈ ' + L(ok) + '%</span> — sól dzielisz przez cały roztwór.</p><p><span class="kr-zle">✗ ' + L(s) + ' / 100 · 100% = ' + L(zl) + '%</span> — to dzielenie przez samą wodę' + (zl > 100 ? '; wynik ponad 100% od razu zdradza błąd.' : '; wynik wygląda rozsądnie, więc łatwo go przeoczyć.') + '</p>';
    }
    gotowe = true; rys();
  }

  KLOCKI.def('krzywe-rozpuszczalnosci', {
    opis: 'Krzywe rozpuszczalności z ruchomym punktem i zlewką; tryby: odczyt, chłodzenie (masa osadu), oczyszczanie KNO₃ z NaCl, stężenie roztworu nasyconego.',
    domyslne: {tryb: 'odczyt', subst: 'KNO3,NaCl,NH4Cl', T: 60, m: null, strefy: 1},
    html: function (host, opc) {
      css();
      var keys = String(opc.subst || 'KNO3').split(',').map(function (k) { return k.trim(); }).filter(function (k) { return DANE[k]; });
      if (!keys.length) keys = ['KNO3'];
      ({chlodzenie: chlodzenie, oczyszczanie: oczyszczanie, stezenie: stezenie}[opc.tryb] || odczyt)(host, opc, keys);
    }
  });
  KLOCKI.rozpKrzywe = {S: S, DANE: DANE};   // do testów
})();
