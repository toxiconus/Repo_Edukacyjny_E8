/* KLOCKI matematyki — równania (SVG).
   row-waga {r="0"}            równanie jako waga: ruch po obu stronach zachowuje równowagę, ruch tylko po jednej ją psuje; zapis kolejnych wierszy
   row-pasek {scena="osoby"}   zadanie tekstowe → pasek z x → równanie → rozwiązanie i sprawdzenie
   row-ruch {s="210" v1="80" v2="60"}  dwa pojazdy naprzeciw siebie: czas i miejsce spotkania z równania */
(function () {
  var F = 'font-family="system-ui,sans-serif"', TS = 'var(--text-soft,#4a5568)', KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function L(v, n) { var p = Math.pow(10, n === undefined ? 2 : n); return String(Math.round(v * p) / p).replace('.', ',').replace('-', '−'); }
  function tx(x, y, t, k, s, o, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o || 'middle') + '" font-size="' + (s || 14) + '" font-weight="' + (w || 700) + '" ' + F + ' style="fill:' + (k || 'var(--text)') + '">' + t + '</text>'; }
  function glowny(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }
  function str(a, b) { return a ? (a === 1 ? 'x' : a + 'x') + (b ? ' + ' + b : '') : String(b); }

  /* ------------------------------------------------ waga */
  var RW = [[3, 2, 1, 8], [2, 5, 0, 11], [4, 1, 2, 9], [5, 3, 3, 7]];
  KLOCKI.def('row-waga', {
    opis: 'Równanie jako waga szalkowa: paczki x i odważniki; zdejmujesz to samo z obu szalek albo psujesz równowagę, zdejmując z jednej.',
    domyslne: {r: 0},
    html: function (host, opc) {
      host.innerHTML = '<div class="rw-t" style="margin-bottom:8px"></div><svg viewBox="0 0 400 214" style="display:block;width:100%;max-width:600px;margin:0 auto" role="img" aria-label="Waga szalkowa"></svg><div class="rw-b"></div><div class="rw-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var t = host.querySelector('.rw-t'), g = host.querySelector('svg'), bb = host.querySelector('.rw-b'), wy = host.querySelector('.rw-w'), i = Number(opc.r) || 0, S, H, X, kom, kat = 0, cel = 0, raf = 0, cs = [];
      RW.forEach(function (q, j) { var c = KLOCKI.ui.chip(str(q[0], q[1]) + ' = ' + str(q[2], q[3]), j === i, function () { i = j; start(); }); cs.push(c); t.appendChild(c); });
      function start() { S = RW[i].slice(); X = (S[3] - S[1]) / (S[0] - S[2]); H = [[S.slice(), '']]; kom = 'Paczka x waży tyle samo na obu szalkach. Co można zdjąć z obu stron naraz?'; cs.forEach(function (c, j) { KLOCKI.ui.zaznacz(c, j === i); }); odsw(); }
      function rowna() { return S[0] * X + S[1] === S[2] * X + S[3]; }
      function ruch(f, op, tk) { if (!rowna()) { kom = 'Waga nie jest w równowadze. Najpierw cofnij ostatni ruch.'; odsw(); return; } S = f(S.slice()); H.push([S.slice(), op]); kom = tk; odsw(); }
      var bx = KLOCKI.ui.btn('− x po obu stronach', function () { if (S[0] && S[2]) ruch(function (s) { s[0]--; s[2]--; return s; }, '− x', 'Po obu stronach ubyło tyle samo, więc równość dalej zachodzi.'); else { kom = 'x nie ma już po obu stronach.'; odsw(); } });
      var b1 = KLOCKI.ui.btn('− 1 po obu stronach', function () { if (S[1] && S[3]) ruch(function (s) { s[1]--; s[3]--; return s; }, '− 1', 'Dobry ruch: ta sama liczba znika z obu stron.'); else { kom = 'Nie ma już jedynek do zdjęcia z obu stron.'; odsw(); } });
      var bd = KLOCKI.ui.btn('podziel obie strony', function () { if (rowna() && S[1] === 0 && S[2] === 0 && S[0] > 1) { var d = S[0]; ruch(function (s) { s[3] = s[3] / d; s[0] = 1; return s; }, ': ' + d, 'Podzielone na ' + d + ' równe części. Rozwiązanie: x = ' + X + '.'); } else { kom = S[0] === 1 && S[1] === 0 && S[2] === 0 ? 'Już wiadomo: x = ' + S[3] + '.' : 'Dzielenie zostaw na koniec: po jednej stronie mają być same x, a po drugiej same liczby.'; odsw(); } });
      var bz = KLOCKI.ui.btn('− 1 tylko z lewej', function () { if (S[1]) ruch(function (s) { s[1]--; return s; }, '− 1 z lewej ✗', 'Waga się przechyliła! Zmiana tylko jednej strony psuje równanie.'); else { kom = 'Z lewej nie ma już jedynek.'; odsw(); } });
      var bc = KLOCKI.ui.btn('Cofnij', function () { if (H.length > 1) { H.pop(); S = H[H.length - 1][0].slice(); kom = 'Cofnięte.'; odsw(); } });
      [bx, b1, bd].forEach(glowny); [bx, b1, bd, bz, bc].forEach(function (b) { bb.appendChild(b); });
      function odsw() {
        var d = (S[2] * X + S[3]) - (S[0] * X + S[1]); cel = d ? (d > 0 ? 7 : -7) : 0; cancelAnimationFrame(raf);
        if (typeof RM !== 'undefined' && RM) { kat = cel; rys(); } else (function f() { kat += (cel - kat) * .18; if (Math.abs(cel - kat) < .05) kat = cel; rys(); if (kat !== cel) raf = requestAnimationFrame(f); })();
        wy.innerHTML = '<div>' + kom + '</div>' + H.map(function (h, j) { var s = h[0], ost = j === H.length - 1, ok = s[0] * X + s[1] === s[2] * X + s[3]; return '<div style="display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;font-size:17px;font-weight:' + (ost ? 700 : 400) + (ok ? '' : ';color:var(--c-error,#b83a45)') + '"><span style="text-align:right">' + str(s[0], s[1]) + '</span><span>' + (ok ? '=' : '≠') + '</span><span>' + str(s[2], s[3]) + '<span style="font-size:14px;font-weight:400;color:' + TS + '">' + (H[j + 1] ? ' &nbsp;| ' + H[j + 1][1] : '') + '</span></span></div>'; }).join('') + (S[0] === 1 && !S[1] && !S[2] && rowna() ? '<div style="color:var(--c-basic,#2e7d4f)"><b>Sprawdzenie:</b> lewa ' + (RW[i][0] * X + RW[i][1]) + ', prawa ' + (RW[i][2] * X + RW[i][3]) + '. Zgadza się.</div>' : '');
      }
      function szalka(cx, cy, a, b) {
        var o = '<path d="M' + cx + ' ' + (cy - 78) + 'L' + (cx - 74) + ' ' + cy + 'M' + cx + ' ' + (cy - 78) + 'L' + (cx + 74) + ' ' + cy + '" style="stroke:' + TS + '" stroke-width="1.4" opacity=".55"/><path d="M' + (cx - 80) + ' ' + cy + 'h160q-10 15 -40 15h-80q-30 0 -40 -15z" style="fill:var(--text-muted,#7f8da0)"/>', j, w = 27, k = Math.min(5, Math.max(a, 1)), x0 = cx - 70;
        for (j = 0; j < a; j++) o += '<rect x="' + (x0 + j * w) + '" y="' + (cy - 26) + '" width="24" height="25" rx="4" style="fill:' + KA + '" opacity=".88"/><text x="' + (x0 + j * w + 12) + '" y="' + (cy - 8) + '" text-anchor="middle" font-size="16" font-weight="700" ' + F + ' style="fill:var(--surface,#fff)">x</text>';
        var xs = x0 + a * w + (a ? 5 : 20), n = Math.max(2, Math.floor((cx + 74 - xs) / 17)); for (j = 0; j < b; j++) o += '<circle cx="' + (xs + 8 + (j % n) * 17) + '" cy="' + (cy - 9 - Math.floor(j / n) * 16.5) + '" r="7.6" style="fill:' + KB + '"/><text x="' + (xs + 8 + (j % n) * 17) + '" y="' + (cy - 5 - Math.floor(j / n) * 16.5) + '" text-anchor="middle" font-size="11" font-weight="700" ' + F + ' style="fill:var(--surface,#fff)">1</text>';
        return o;
      }
      function rys() {
        var r = kat * Math.PI / 180, dx = 106 * Math.cos(r), dy = 106 * Math.sin(r), o = '';
        o += '<path d="M200 44V190M150 196h100" style="stroke:var(--text)" stroke-width="5" stroke-linecap="round"/><path d="M' + (200 - dx) + ' ' + (44 - dy) + 'L' + (200 + dx) + ' ' + (44 + dy) + '" style="stroke:var(--text)" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="44" r="7" style="fill:' + (Math.abs(kat) > .5 ? 'var(--c-error,#b83a45)' : 'var(--c-basic,#2e7d4f)') + '"/>';
        o += szalka(200 - dx, 122 - dy, S[0], S[1]) + szalka(200 + dx, 122 + dy, S[2], S[3]) + tx(200 - 106, 176, str(S[0], S[1]), 'var(--text)', 18) + tx(200 + 106, 176, str(S[2], S[3]), 'var(--text)', 18) + '<rect x="184" y="156" width="32" height="28" style="fill:var(--surface,#fff)"/>' + tx(200, 177, rowna() ? '=' : '≠', rowna() ? 'var(--text)' : 'var(--c-error,#b83a45)', 22);
        g.innerHTML = o;
      }
      start();
    }
  });

  /* ------------------------------------------------ paski */
  var SP = {
    osoby: {n: 'Trzy osoby', q: 'Ala, Basia i Celina mają razem 46 książek. Basia ma dwa razy więcej niż Ala, a Celina o 6 więcej niż Ala. Ile książek ma każda?', w: [['Ala', 1, 0], ['Basia', 2, 0], ['Celina', 1, 6]], s: 46, x: 'x — liczba książek Ali (najmniejsza, reszta jest od niej liczona)', r: ['x + 2x + (x + 6) = 46', '4x + 6 = 46', '4x = 40', 'x = 10'], o: 'Ala 10, Basia 20, Celina 16. Sprawdzenie: 10 + 20 + 16 = 46.'},
    prostokat: {n: 'Prostokąt', q: 'Obwód prostokąta ma 46 cm. Jeden bok jest o 5 cm dłuższy od drugiego. Oblicz boki.', w: [['krótszy', 1, 0], ['dłuższy', 1, 5], ['krótszy', 1, 0], ['dłuższy', 1, 5]], s: 46, x: 'x — długość krótszego boku w cm', r: ['2 · (x + x + 5) = 46', '2x + 5 = 23', '2x = 18', 'x = 9'], o: 'Boki: 9 cm i 14 cm. Sprawdzenie: 2 · (9 + 14) = 46.'},
    wiek: {n: 'Wiek', q: 'Ojciec ma 41 lat, syn 11. Za ile lat ojciec będzie trzy razy starszy od syna?', w: [['ojciec', 1, 41], ['syn', 1, 11], ['syn', 1, 11], ['syn', 1, 11]], por: 1, x: 'x — liczba lat, które upłyną (obu przybywa tyle samo)', r: ['41 + x = 3 · (11 + x)', '41 + x = 33 + 3x', '8 = 2x', 'x = 4'], o: 'Za 4 lata: ojciec 45, syn 15. Sprawdzenie: 3 · 15 = 45.'},
    procent: {n: 'Z procentem', q: 'Po podwyżce o 20% bilet kosztuje 30 zł. Ile kosztował wcześniej?', w: [['stara cena', 1, 0], ['nowa cena', 1.2, 0]], por: 2, x: 'x — cena przed podwyżką', r: ['x + 0,2x = 30', '1,2x = 30', 'x = 30 : 1,2', 'x = 25'], o: 'Bilet kosztował 25 zł. Sprawdzenie: 20% z 25 to 5, a 25 + 5 = 30.'}
  };
  KLOCKI.def('row-pasek', {
    opis: 'Zadanie tekstowe rozrysowane paskami: długość x jest wszędzie taka sama; kroki: oznaczenie, równanie, rozwiązanie, sprawdzenie.',
    domyslne: {scena: 'osoby'},
    html: function (host, opc) {
      host.innerHTML = '<div class="rp-t"></div><p class="rp-q" style="margin:8px 0 6px;font-weight:600"></p><svg viewBox="0 0 400 172" style="display:block;width:100%;max-width:560px;margin:0 auto" role="img" aria-label="Paski z długością x"></svg><div class="rp-b"></div><div class="rp-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var t = host.querySelector('.rp-t'), q = host.querySelector('.rp-q'), g = host.querySelector('svg'), wy = host.querySelector('.rp-w'), k = SP[opc.scena] ? opc.scena : 'osoby', kr = 0, cs = [];
      Object.keys(SP).forEach(function (z) { var c = KLOCKI.ui.chip(SP[z].n, z === k, function () { k = z; kr = 0; rys(); }); cs.push([c, z]); t.appendChild(c); });
      var b = glowny(KLOCKI.ui.btn('', function () { kr = (kr + 1) % 4; rys(); })); host.querySelector('.rp-b').appendChild(b);
      function rys() {
        var Z = SP[k], o = '', U = k === 'wiek' ? 42 : k === 'procent' ? 190 : 84, uj = k === 'wiek' ? 2.5 : k === 'prostokat' ? 9 : 7; cs.forEach(function (c) { KLOCKI.ui.zaznacz(c[0], c[1] === k); }); q.textContent = Z.q;
        if (kr === 0) o = tx(200, 80, 'Co oznaczysz jako x?', TS, 17) + tx(200, 106, 'Najwygodniej: wielkość, od której liczy się resztę.', TS, 13.5, 'middle', 400);
        else Z.w.forEach(function (w, i) {
          var y = 12 + i * 38, x = 92, j, ile = Math.floor(w[1]); o += tx(84, y + 21, w[0], 'var(--text)', 14, 'end');
          if (k === 'wiek') { o += blok(x, y, w[2] * uj, KB, w[2]); x += w[2] * uj + 2; o += blok(x, y, U, KA, 'x'); return; }
          for (j = 0; j < ile; j++) { o += blok(x, y, U, KA, 'x'); x += U + 2; }
          if (w[1] > ile) { o += blok(x, y, U * (w[1] - ile), KB, '0,2x'); x += U * (w[1] - ile) + 2; }
          if (w[2]) { o += blok(x, y, w[2] * uj, KB, w[2]); x += w[2] * uj + 2; }
          if (k === 'procent' && i === 1) o += tx(x + 6, y + 21, '= 30 zł', 'var(--text)', 14.5, 'start');
        });
        if (kr && Z.s) { var h = Z.w.length * 38; o += '<path d="M298 12h8V' + (h + 4) + 'h-8" fill="none" style="stroke:' + KC + '" stroke-width="2.5"/>' + tx(314, h / 2 + 14, 'razem ' + Z.s, KC, 15, 'start'); }
        if (kr && k === 'wiek') o += tx(92, 168, 'ojciec = trzy paski syna', KC, 14, 'start');
        g.innerHTML = o; b.textContent = ['Pokaż oznaczenie i rysunek', 'Pokaż równanie', 'Pokaż rozwiązanie', 'Od początku'][kr];
        wy.innerHTML = kr === 0 ? 'Przeczytaj zadanie i zapisz własne oznaczenie, zanim klikniesz.' : '<div><b>' + Z.x + '</b></div>' + (kr === 1 ? '<div>Ułóż równanie z rysunku.</div>' : '<div style="font-size:17px;font-weight:700">' + Z.r[0] + '</div>') + (kr === 3 ? Z.r.slice(1).map(function (a) { return '<div style="font-size:17px">' + a + '</div>'; }).join('') + '<div style="color:var(--c-basic,#2e7d4f)"><b>' + Z.o + '</b></div>' : kr === 2 ? '<div>Rozwiąż i sprawdź w treści zadania.</div>' : '');
      }
      function blok(x, y, w, kol, t) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="31" rx="5" style="fill:' + kol + '" opacity=".85"/><text x="' + (x + w / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="15" font-weight="700" ' + F + ' style="fill:var(--surface,#fff)">' + t + '</text>'; }
      rys();
    }
  });

  /* ------------------------------------------------ ruch */
  KLOCKI.def('row-ruch', {
    opis: 'Dwa pojazdy ruszają naprzeciw siebie; suwak czasu przesuwa je po drodze, a równanie v₁t + v₂t = s daje chwilę spotkania.',
    domyslne: {s: 210, v1: 80, v2: 60},
    html: function (host, opc) {
      host.innerHTML = '<svg viewBox="0 0 400 132" style="display:block;width:100%;max-width:600px;margin:0 auto" role="img" aria-label="Droga między miastami A i B"></svg><div class="rr-s"></div><div class="rr-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var g = host.querySelector('svg'), sb = host.querySelector('.rr-s'), wy = host.querySelector('.rr-w'), s = Number(opc.s) || 210, a = Number(opc.v1) || 80, b = Number(opc.v2) || 60, t = 0, ok = false;
      sb.appendChild(KLOCKI.ui.suwak('Auto z A', 40, 100, 10, a, function (v, e) { a = v; e.textContent = v + ' km/h'; if (ok) rys(); }));
      sb.appendChild(KLOCKI.ui.suwak('Auto z B', 40, 100, 10, b, function (v, e) { b = v; e.textContent = v + ' km/h'; if (ok) rys(); }));
      sb.appendChild(KLOCKI.ui.suwak('Czas', 0, 2.75, .05, t, function (v, e) { t = v; e.textContent = L(v) + ' h'; if (ok) rys(); }));
      function auto(x, y, k, l) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (l ? -1 : 1) + ' 1)"><path d="M-17 0v-8q0-4 5-4l5-8h12l7 8q6 1 6 6v6z" style="fill:' + k + '"/><circle cx="-9" cy="1" r="4.4" fill="#1f2937" stroke="#cbd5e1"/><circle cx="10" cy="1" r="4.4" fill="#1f2937" stroke="#cbd5e1"/></g>'; }
      function rys() {
        var X = function (d) { return 26 + d / s * 348; }, ts = s / (a + b), da = Math.min(a * t, s), db = Math.min(b * t, s), o = '', po = t > ts + 1e-9, sp = Math.abs(t - ts) < .026;
        o += '<path d="M26 78H374" style="stroke:var(--text-muted,#7f8da0)" stroke-width="9" stroke-linecap="round"/><path d="M26 78H374" stroke="#fff" stroke-width="1.4" stroke-dasharray="8 8"/>' + tx(26, 24, 'A', 'var(--text)', 17) + tx(374, 24, 'B', 'var(--text)', 17) + tx(200, 24, s + ' km', TS, 14.5);
        o += '<path d="M26 96H' + X(da) + '" style="stroke:' + KA + '" stroke-width="5" stroke-linecap="round"/><path d="M374 ' + (po ? 104 : 96) + 'H' + X(s - db) + '" style="stroke:' + KB + '" stroke-width="5" stroke-linecap="round"/>' + tx(Math.max(56, (26 + X(da)) / 2), 122, L(da, 0) + ' km', KA, 14) + tx(Math.min(344, (374 + X(s - db)) / 2), po ? 126 : 122, L(db, 0) + ' km', KB, 14);
        o += '<path d="M' + X(a * ts) + ' 40V88" style="stroke:' + KC + '" stroke-width="2" stroke-dasharray="4 4"/>' + auto(X(da), 72, KA) + auto(X(s - db), 72, KB, 1); g.innerHTML = o;
        wy.innerHTML = '<div>Po ' + L(t) + ' h: ' + L(da, 0) + ' km + ' + L(db, 0) + ' km = <b>' + L(da + db, 0) + ' km</b> z ' + s + ' km. ' + (sp ? '<b style="color:var(--c-basic,#2e7d4f)">Spotkanie!</b>' : po ? 'Już się minęły.' : 'Jeszcze się nie spotkały.') + '</div><div>Równanie: ' + a + 't + ' + b + 't = ' + s + ', czyli ' + (a + b) + 't = ' + s + '</div><div>t = ' + s + ' : ' + (a + b) + (Math.abs(ts * 100 - Math.round(ts * 100)) < 1e-9 ? ' = ' : ' ≈ ') + '<b>' + L(ts) + ' h</b>, od miasta A: ' + a + ' · t ' + (Math.abs(a * ts - Math.round(a * ts)) < 1e-9 ? '= ' : '≈ ') + '<b>' + L(a * ts, 0) + ' km</b></div>';
      }
      ok = true; rys();
    }
  });
  KLOCKI.row = {RW: RW, SP: SP};   // do testów
})();
