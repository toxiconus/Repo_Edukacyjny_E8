/* Angielski, małe słowa:
   ang-przedimek  drzewo decyzji: trzy pytania prowadzą do a, an, the albo braku przedimka
   ang-przyimki {m="miejsce"|"czas"}  piłka i pudełko (osiem położeń) albo trzy ramki czasu: in, on, at */
(function () {
  var OK = '#15803d', NIEB = '#1d4ed8', POM = '#b45309', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.6';
  var D = {
    s: ['Czy rozmówca wie, o którą rzecz chodzi?', 'Bo widzi ją, już o niej mówiliście, jest jedyna albo najlepsza.', 'the', 'p'],
    p: ['Czy to jedna rzecz, którą da się policzyć?', 'dog, idea, job: tak. water, music, dogs: nie.', 'd', 'nic'],
    d: ['Czy następne słowo zaczyna się od samogłoski, gdy je wymawiasz?', 'Słuchaj, nie patrz: hour tak, university nie.', 'an', 'a']};
  var R = {
    the: ['the', 'ta konkretna', ['Close <b>the</b> door, please.', '<b>The</b> sun is shining.', 'It’s <b>the</b> best film ever.']],
    nic: ['bez przedimka', 'rzeczy w ogóle, liczba mnoga, niepoliczalne', ['I like <b>dogs</b>.', '<b>Water</b> is important.', 'She likes <b>music</b>.']],
    an: ['an', 'jakaś jedna, słychać samogłoskę', ['<b>an</b> apple', '<b>an</b> hour', '<b>an</b> old house']],
    a: ['a', 'jakaś jedna, słychać spółgłoskę', ['<b>a</b> dog', '<b>a</b> university', '<b>a</b> new idea']]};
  KLOCKI.def('ang-przedimek', {
    opis: 'Wybór przedimka przez trzy pytania.', domyslne: {},
    html: function (host) {
      host.innerHTML = '<div class="h"></div><div class="z" aria-live="polite" style="' + RAMKA + '"></div><div class="b" style="margin-top:8px"></div>';
      function q(x) { return host.querySelector('.' + x); } var dr = [];
      function guz(t, f) { var b = KLOCKI.ui.btn(t, f); b.style.minHeight = '44px'; b.style.fontSize = '16px'; q('b').appendChild(b); }
      function idz(k) {
        q('h').innerHTML = dr.map(function (x) { return '<div style="font-size:14px;margin:3px 0;padding-left:9px;border-left:3px solid ' + (x[1] ? OK : POM) + '">' + D[x[0]][0] + ' <b>' + (x[1] ? 'Tak' : 'Nie') + '</b></div>'; }).join(''); q('b').textContent = '';
        if (D[k]) { q('z').innerHTML = '<b>' + D[k][0] + '</b><div style="font-size:14.5px;color:var(--text-soft,#51606e)">' + D[k][1] + '</div>'; guz('Tak', function () { dr.push([k, 1]); idz(D[k][2]); }); guz('Nie', function () { dr.push([k, 0]); idz(D[k][3]); }); }
        else { q('z').innerHTML = '<div style="font-size:26px;font-weight:800;color:' + NIEB + '">' + R[k][0] + '</div><div>' + R[k][1] + '</div><ul lang="en" style="margin:6px 0 0;padding-left:20px">' + R[k][2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; guz('Od początku', function () { dr = []; idz('s'); }); }
        if (dr.length && D[k]) guz('Cofnij', function () { var x = dr.pop(); idz(x[0]); });
      }
      idz('s');
    }
  });

  /* położenie piłki: [cx, cy, za pudełkiem, drugi obiekt], zdanie, polski */
  var P = [['in', 160, 128, 1, 'The ball is <b>in</b> the box.', 'w pudełku'], ['on', 160, 80, 0, 'The ball is <b>on</b> the box.', 'na pudełku, dotyka go'], ['above', 160, 30, 0, 'The ball is <b>above</b> the box.', 'nad pudełkiem, nie dotyka'], ['under', 160, 176, 0, 'The ball is <b>under</b> the box.', 'pod pudełkiem'], ['next to', 236, 142, 0, 'The ball is <b>next to</b> the box.', 'obok pudełka'], ['behind', 202, 90, 2, 'The ball is <b>behind</b> the box.', 'za pudełkiem'], ['in front of', 160, 152, 0, 'The ball is <b>in front of</b> the box.', 'przed pudełkiem'], ['between', 160, 142, 3, 'The ball is <b>between</b> the boxes.', 'między pudełkami']];
  var C = [
    {k: 'in', n: 'długi okres', w: ['in July', 'in summer', 'in 2026', 'in the morning'], u: 'Miesiące, pory roku, lata i części dnia.'},
    {k: 'on', n: 'jeden dzień', w: ['on Monday', 'on 3rd May', 'on my birthday', 'on Friday evening'], u: 'Dni tygodnia i daty. Nazwa dnia wygrywa: on Friday evening.'},
    {k: 'at', n: 'punkt', w: ['at 7 o’clock', 'at noon', 'at night', 'at Christmas'], u: 'Godziny i momenty. Do zapamiętania: at night, at Christmas, at the weekend.'}];
  KLOCKI.def('ang-przyimki', {
    opis: 'Przyimki miejsca na rysunku piłki i pudełka albo przyimki czasu w trzech ramkach.', domyslne: {m: 'miejsce'},
    html: function (host, opc) {
      host.innerHTML = '<div class="c"></div><svg viewBox="0 0 320 200" role="img" style="width:100%;max-width:420px;display:block;margin:8px auto"></svg><div class="w" aria-live="polite" style="' + RAMKA + '"></div>';
      function q(x) { return host.querySelector(x); } var i = 0, T = String(opc.m) === 'czas' ? C : P, G = 'stroke="#5b4630" stroke-width="2" stroke-linejoin="round"';
      var ch = T.map(function (x, j) { var c = KLOCKI.ui.chip(x.k || x[0], !j, function () { i = j; ch.forEach(function (d, n) { KLOCKI.ui.zaznacz(d, n === i); }); rys(); }); c.lang = 'en'; q('.c').appendChild(c); return c; });
      function pud(x, y, s, otw) { return '<path d="M' + x + ' ' + y + ' l14 -16 h' + s + ' l-14 16 z" fill="' + (otw ? '#8a6a45' : '#e0c39a') + '" ' + G + '/><path d="M' + (x + s) + ' ' + y + ' l14 -16 v56 l-14 16 z" fill="#b98f5e" ' + G + '/>' + (otw ? '' : '') + '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="56" fill="#cfa877" ' + G + '/>'; }
      function pil(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/><path d="M' + (x - 9) + ' ' + (y - 6) + ' q5 -7 11 -6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>'; }
      function rys() {
        var x = T[i], s = '';
        if (T === P) {
          var m = x[3], pod = x[0] === 'under', y = pod ? 92 : 102; s = pod ? '<path d="M112 148 v44 M206 148 v44 M211 134 v42" stroke="#5b4630" stroke-width="5" stroke-linecap="round"/>' : '<line x1="20" x2="300" y1="159" y2="159" stroke="var(--text-soft,#8795a1)" stroke-width="2"/>';
          if (m === 3) s += pud(48, 102, 68) + pud(196, 102, 68) + pil(x[1], x[2]);
          else if (m === 1) s += '<path d="M114 86 h92 v-0 l-14 16 h-92 z" fill="#8a6a45" ' + G + ' transform="translate(8,0)"/>' + pil(158, 92) + '<rect x="108" y="102" width="92" height="56" fill="#cfa877" ' + G + '/><path d="M200 102 l14 -16 v56 l-14 16 z" fill="#b98f5e" ' + G + '/>';
          else if (m === 2) s += pil(x[1], 78) + pud(108, y, 92); else s += pud(108, y, 92) + pil(x[1], x[2]);
          q('svg').setAttribute('aria-label', 'Czerwona piłka ' + x[5]); q('.w').innerHTML = '<div lang="en" style="font-size:18px">' + x[4] + '</div><div>Piłka jest ' + x[5] + '.</div>';
        } else {
          [[10, 8, 300, 184, '#dbeafe', 'in'], [62, 48, 196, 118, '#93c5fd', 'on'], [122, 84, 76, 56, '#1d4ed8', 'at']].forEach(function (r, j) { s += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="12" fill="' + r[4] + '" stroke="' + (j === i ? '#b45309' : '#1e3a8a') + '" stroke-width="' + (j === i ? 6 : 1.5) + '"/><text x="' + (j < 2 ? r[0] + 16 : 160) + '" y="' + (j < 2 ? r[1] + 28 : 120) + '" font-size="' + (j < 2 ? 21 : 25) + '" font-weight="800" ' + (j < 2 ? '' : 'text-anchor="middle"') + ' fill="' + (j === 2 ? '#fff' : '#17202b') + '">' + r[5] + '</text>'; });
          s += '<text x="68" y="35" font-size="15" fill="#17202b">rok, miesiąc, pora</text><text x="118" y="76" font-size="15" fill="#17202b">dzień, data</text><text x="160" y="160" text-anchor="middle" font-size="14" fill="#17202b">godzina</text>';
          q('svg').setAttribute('aria-label', 'Trzy ramki jedna w drugiej: in największa, on średnia, at najmniejsza'); q('.w').innerHTML = '<b><span lang="en">' + x.k + '</span>: ' + x.n + '.</b> ' + x.u + '<div lang="en" style="margin-top:4px">' + x.w.map(function (w) { return '<span style="display:inline-block;margin:3px 6px 3px 0;padding:3px 9px;border-radius:8px;border:1px solid var(--border,#cfd6dd)">' + w + '</span>'; }).join('') + '</div>';
        }
        q('svg').innerHTML = s;
      }
      rys();
    }
  });
})();
