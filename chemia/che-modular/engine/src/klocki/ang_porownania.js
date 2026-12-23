/* Angielski, przymiotniki i zaimki:
   ang-porownanie  dwa słupki i suwaki: ten sam fakt zapisany trzema sposobami (than, as … as, not as … as)
   ang-stopnie     jak zmienia się słowo: -er/-est, podwojenie litery, y → i, more/most, formy nieregularne
   ang-osoby       jedna osoba, pięć zaimków w krótkiej historii (I, me, my, mine, myself)
   ang-strzalki    herself, themselves, each other, her: do kogo wraca strzałka */
(function () {
  var OK = '#15803d', ZL = '#b3261e', NIEB = '#1d4ed8', POM = '#b45309', FIO = '#6d28d9', SZ = '#475569', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.7';
  function rzad(w, O, v, f) { var ch = O.map(function (o) { var c = KLOCKI.ui.chip(o[1], o[0] === v, function () { ch.forEach(function (d, j) { KLOCKI.ui.zaznacz(d, O[j][0] === o[0]); }); f(o[0]); }); w.appendChild(c); return c; }); }
  function b(t, k) { return '<b style="color:' + k + '">' + t + '</b>'; }

  var P = {
    tall: {n: 'tall', j: 'cm', a: ['Tom', 'Ola'], mn: 140, mx: 190, k: 5, v: [175, 160], w: 'taller', p: 'short', pw: 'shorter', pl: ['wyższy', 'niższy']},
    heavy: {n: 'heavy', j: 'kg', a: ['The red bag', 'the blue bag'], mn: 1, mx: 15, k: 1, v: [9, 5], w: 'heavier', p: 'light', pw: 'lighter', pl: ['cięższy', 'lżejszy']},
    expensive: {n: 'expensive', j: '£', a: ['The cap', 'the T-shirt'], mn: 5, mx: 50, k: 5, v: [30, 20], w: 'more expensive', p: 'cheap', pw: 'cheaper', pl: ['droższy', 'tańszy']}};
  KLOCKI.def('ang-porownanie', {
    opis: 'Porównywanie dwóch rzeczy: ten sam fakt trzema sposobami.', domyslne: {},
    html: function (host) {
      var k = 'tall', v = P.tall.v.slice(); host.innerHTML = '<div class="a"></div><div class="r"></div><div class="s"></div><div class="z" aria-live="polite" lang="en" style="' + RAMKA + ';margin-top:8px;font-size:16.5px"></div>';
      function q(x) { return host.querySelector('.' + x); } function duza(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
      rzad(q('a'), Object.keys(P).map(function (x) { return [x, x]; }), k, function (x) { k = x; v = P[k].v.slice(); suw(); rys(); });
      function suw() { q('s').textContent = ''; [0, 1].forEach(function (i) { q('s').appendChild(KLOCKI.ui.suwak(duza(P[k].a[i]), P[k].mn, P[k].mx, P[k].k, v[i], function (w) { v[i] = +w; rys(); })); }); }
      function rys() {
        var X = P[k], s = '<svg viewBox="0 0 320 170" role="img" aria-label="Dwa słupki do porównania" style="width:100%;max-width:360px;display:block;margin:6px auto">';
        [0, 1].forEach(function (i) { var h = 18 + 100 * (v[i] - X.mn) / (X.mx - X.mn), x = i ? 190 : 60, c = i ? NIEB : POM; s += '<rect x="' + x + '" y="' + (145 - h) + '" width="70" height="' + h + '" rx="6" fill="' + c + '"/><text x="' + (x + 35) + '" y="' + (138 - h) + '" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">' + (X.j === '£' ? '£' + v[i] : v[i] + ' ' + X.j) + '</text><text x="' + (x + 35) + '" y="163" text-anchor="middle" font-size="14" fill="currentColor">' + duza(X.a[i]) + '</text>'; });
        q('r').innerHTML = s + '<line x1="30" x2="290" y1="146" y2="146" stroke="currentColor" stroke-width="1.5"/></svg>';
        var A = X.a[0], B = X.a[1], d = v[0] - v[1], Z;
        if (!d) Z = [A + ' is ' + b('as ' + X.n + ' as', OK) + ' ' + B + '.', duza(B) + ' is ' + b('as ' + X.n + ' as', OK) + ' ' + A.replace(/^The/, 'the') + '.'];
        else { var w = d > 0 ? A : duza(B), m = d > 0 ? B : A.replace(/^The/, 'the'), W = d > 0 ? A.replace(/^The/, 'the') : B; Z = [w + ' is ' + b(X.w + ' than', POM) + ' ' + m + '.', duza(m) + ' is ' + b(X.pw + ' than', NIEB) + ' ' + W + '.', duza(m) + ' is ' + b('not as ' + X.n + ' as', FIO) + ' ' + W + '.']; }
        q('z').innerHTML = Z.map(function (t) { return '<div>' + t + '</div>'; }).join('') + '<div lang="pl" style="font-size:14.5px;color:var(--text-soft,#51606e);margin-top:4px">' + (d ? 'Trzy zdania, jeden fakt. W parafrazie zmieniasz jedno na drugie.' : 'Tyle samo: as … as, bez than i bez -er.') + '</div>';
      }
      suw(); rys();
    }
  });

  var S = [
    ['tall', ['tall', '', 'er'], ['tall', '', 'est'], 'Jedna sylaba: dodaj -er i -est.'], ['nice', ['nice', '', 'r'], ['nice', '', 'st'], 'Jest już e na końcu, więc dodajesz tylko -r i -st.'],
    ['big', ['big', 'g', 'er'], ['big', 'g', 'est'], 'Spółgłoska, samogłoska, spółgłoska: podwój ostatnią literę. Tak samo hot, thin, fat, wet.'], ['happy', ['happ', 'i', 'er'], ['happ', 'i', 'est'], 'Spółgłoska + y: y zmienia się w i. Tak samo easy, funny, busy.'],
    ['expensive', ['expensive', 'more', ''], ['expensive', 'most', ''], 'Długie słowo zostaje bez zmian. Przed nim stoi more albo most.'], ['good', ['', 'better', ''], ['', 'best', ''], 'Nieregularne: ucz się trójkami. good, better, the best.'], ['bad', ['', 'worse', ''], ['', 'worst', ''], 'Nieregularne: bad, worse, the worst.'], ['far', ['', 'further', ''], ['', 'furthest', ''], 'Nieregularne: far, further, the furthest. Istnieje też farther, farthest.']];
  KLOCKI.def('ang-stopnie', {
    opis: 'Budowanie stopnia wyższego i najwyższego.', domyslne: {},
    html: function (host) {
      var i = 0; host.innerHTML = '<div class="a"></div><div class="z" lang="en" style="' + RAMKA + ';margin:8px 0;font-size:18px"></div><div class="w" aria-live="polite" style="line-height:1.6"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function sl(c) { return /^(more|most)$/.test(c[1]) ? b(c[1], POM) + ' ' + c[0] : c[0] + b(c[1], c[2] ? ZL : FIO) + b(c[2], OK); }
      rzad(q('a'), S.map(function (s, j) { return [j, s[0]]; }), 0, function (j) { i = j; rys(); });
      function rys() { var s = S[i]; q('z').innerHTML = '<div><small lang="pl">równy</small><br>' + s[0] + '</div><div><small lang="pl">wyższy</small><br>' + sl(s[1]) + ' <small>than …</small></div><div><small lang="pl">najwyższy</small><br>' + b('the', NIEB) + ' ' + sl(s[2]) + '</div>'; q('w').textContent = s[3]; }
      rys();
    }
  });

  var O = {I: ['I', 'me', 'my', 'mine', 'myself', 'have', 'look'], you: ['You', 'you', 'your', 'yours', 'yourself', 'have', 'look'], he: ['He', 'him', 'his', 'his', 'himself', 'has', 'looks'], she: ['She', 'her', 'her', 'hers', 'herself', 'has', 'looks'], we: ['We', 'us', 'our', 'ours', 'ourselves', 'have', 'look'], they: ['They', 'them', 'their', 'theirs', 'themselves', 'have', 'look']};
  KLOCKI.def('ang-osoby', {
    opis: 'Pięć zaimków jednej osoby w krótkiej historii.', domyslne: {},
    html: function (host) {
      host.innerHTML = '<div class="a"></div><div class="z" lang="en" aria-live="polite" style="' + RAMKA + ';margin-top:8px;font-size:17px"></div>'; var z = host.querySelector('.z');
      function rys(k) {
        var o = O[k]; z.innerHTML = [
          [b(o[0], NIEB) + ' ' + o[5] + ' got a dog.', 'kto? (przed czasownikiem)'], ['The dog loves ' + b(o[1], POM) + '.', 'kogo? komu? (po czasowniku i przyimku)'], ['It’s ' + b(o[2], OK) + ' dog.', 'czyj? (stoi przed rzeczownikiem)'],
          ['The dog is ' + b(o[3], FIO) + '.', 'czyj? (stoi samo)'], [o[0] + ' ' + o[6] + ' after it ' + b(o[4], ZL) + '.', 'samodzielnie, bez pomocy']].map(function (r) { return '<div style="margin:4px 0">' + r[0] + '<br><small lang="pl" style="color:var(--text-soft,#51606e)">' + r[1] + '</small></div>'; }).join('');
      }
      rzad(host.querySelector('.a'), Object.keys(O).map(function (k) { return [k, k]; }), 'she', rys); rys('she');
    }
  });

  var T = {
    her: ['her', 'Ola is looking at her.', 'Ola patrzy na nią, czyli na kogoś innego.', 'M118 72 L198 72'], herself: ['herself', 'Ola is looking at herself.', 'Ola patrzy na siebie, na przykład w lustrze. Strzałka wraca do niej.', 'M112 62 C165 15 165 115 114 84'],
    each: ['each other', 'Ola and Ewa are looking at each other.', 'Ola patrzy na Ewę, a Ewa na Olę. Patrzą na siebie nawzajem.', 'M118 64 L198 64|M202 84 L122 84'], them: ['themselves', 'Ola and Ewa are looking at themselves.', 'Każda patrzy na siebie, na przykład w lustrze albo na zdjęciu.', 'M112 62 C152 20 152 110 114 84|M208 62 C168 20 168 110 206 84']};
  KLOCKI.def('ang-strzalki', {
    opis: 'Polskie „się” i „siebie” na trzy sposoby.', domyslne: {},
    html: function (host) {
      host.innerHTML = '<div class="a"></div><div class="r"></div><div class="z" aria-live="polite" style="' + RAMKA + '"></div>'; var id = 'st' + Math.random().toString(36).slice(2, 7);
      function gl(x, c, n) { return '<circle cx="' + x + '" cy="72" r="24" fill="' + c + '"/><path d="M' + (x - 30) + ' 138 Q' + x + ' 84 ' + (x + 30) + ' 138 Z" fill="' + c + '" opacity=".75"/><text x="' + x + '" y="156" text-anchor="middle" font-size="14" fill="currentColor">' + n + '</text>'; }
      function rys(k) {
        var t = T[k]; host.querySelector('.r').innerHTML = '<svg viewBox="0 0 320 162" role="img" aria-label="' + t[2] + '" style="width:100%;max-width:360px;display:block;margin:6px auto"><defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + ZL + '"/></marker></defs>' + gl(90, POM, 'Ola') + (k === 'herself' ? '' : gl(230, NIEB, 'Ewa')) + t[3].split('|').map(function (d) { return '<path d="' + d + '" fill="none" stroke="' + ZL + '" stroke-width="3.5" marker-end="url(#' + id + ')"/>'; }).join('') + '</svg>';
        host.querySelector('.z').innerHTML = '<div lang="en" style="font-size:17px">' + t[1].replace(t[0] + '.', b(t[0], ZL) + '.') + '</div><div>' + t[2] + '</div>';
      }
      rzad(host.querySelector('.a'), Object.keys(T).map(function (k) { return [k, T[k][0]]; }), 'her', rys); rys('her');
    }
  });
})();
