/* pis-wynik — karta punktów po arkuszu: suma, procent, wynik w grupach umiejętności i lekcje do powtórki. */
(function () {
  var RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.55', OK = '#15803d', ZL = '#b3261e', SR = '#b45309';
  var G = {c: ['Czytanie tekstu', 'D01 i D03'], p: ['Porównanie i środki', 'D03, D04 i S01'], j: ['Język i zapis', 'P01, P03 i G17'], l: ['Lektura jako dowód', 'D11 i K00'], f: ['Krótkie formy', 'D09 i D10']};
  var Z = [[1, 'c'], [1, 'c'], [1, 'c'], [1, 'c'], [2, 'l'], [1, 'c'], [2, 'p'], [1, 'c'], [2, 'p'], [1, 'j'], [1, 'j'], [1, 'j'], [1, 'j'], [1, 'j'], [3, 'f'], [2, 'f'], [3, 'l']], KEY = 'pis:arkusz1';
  KLOCKI.def('pis-wynik', {
    opis: 'Karta punktów po arkuszu: suma, wynik w grupach i co powtórzyć.', domyslne: {},
    html: function (host) {
      var S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
      function zap() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
      host.innerHTML = '<div class="t" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:6px"></div><label style="display:flex;align-items:center;gap:8px;margin:12px 0;font-weight:700">Wypracowanie (0–20) <select class="y" style="font-size:16px;padding:6px;border-radius:8px"></select></label><div class="w" aria-live="polite" style="' + RAMKA + '"></div><div class="b" style="margin:10px 0"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function wyb(s, m, v, f) { s.appendChild(new Option('–', '')); for (var i = 0; i <= m; i++) s.appendChild(new Option(i, i)); s.value = v === undefined ? '' : v; s.addEventListener('change', function () { f(s.value === '' ? undefined : +s.value); zap(); licz(); }); }
      function bud() {
        q('t').textContent = ''; q('y').textContent = '';
        Z.forEach(function (z, i) { var l = document.createElement('label'), s = document.createElement('select'); l.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:4px 8px;border:1px solid var(--border,#cfd6dd);border-radius:8px'; var o = document.createElement('span'); o.style.cssText = 'white-space:nowrap'; o.textContent = 'Zad. ' + (i + 1); l.appendChild(o); s.style.cssText = 'font-size:16px;padding:5px;border-radius:6px'; wyb(s, z[0], S[i], function (v) { S[i] = v; }); l.appendChild(s); var u = document.createElement('small'); u.style.color = 'var(--text-soft,#51606e)'; u.textContent = '/' + z[0]; l.appendChild(u); q('t').appendChild(l); });
        wyb(q('y'), 20, S.w, function (v) { S.w = v; }); licz();
      }
      function licz() {
        var su = 0, ile = 0, g = {}; Z.forEach(function (z, i) { var r = g[z[1]] = g[z[1]] || [0, 0]; if (S[i] === undefined) return; ile++; su += S[i]; r[0] += S[i]; r[1] += z[0]; });
        var h = '<b>Część pierwsza: ' + su + ' z 25</b>' + (ile < 17 ? ' (wpisane zadania: ' + ile + ' z 17)' : '') + '<br>', sl = [];
        if (S.w !== undefined) h += '<b>Razem: ' + (su + S.w) + ' z 45, czyli ' + Math.round((su + S.w) / 45 * 100) + '%</b><br>';
        Object.keys(G).forEach(function (k) { var r = g[k], p = r[1] ? r[0] / r[1] : 0, k1 = p >= .75 ? OK : p >= .5 ? SR : ZL; h += '<div style="margin-top:8px">' + G[k][0] + ': ' + r[0] + ' z ' + (r[1] || '–') + '<div style="height:10px;border-radius:5px;background:var(--border,#dfe4ea);overflow:hidden"><i style="display:block;height:100%;width:' + p * 100 + '%;background:' + k1 + '"></i></div></div>'; if (r[1] && p < .75) sl.push([p, k]); });
        sl.sort(function (a, b) { return a[0] - b[0]; });
        if (ile) h += '<div style="margin-top:10px"><b>Co powtórzyć:</b> ' + (sl.length ? sl.slice(0, 2).map(function (x) { return G[x[1]][0].toLowerCase() + ' (lekcje ' + G[x[1]][1] + ')'; }).join('; ') + '.' : 'na razie nic nie wypada słabo.') + '</div>';
        q('w').innerHTML = h;
      }
      var b = KLOCKI.ui.btn('Wyczyść punkty', function () { S = {}; zap(); bud(); }); b.style.minHeight = '44px'; q('b').appendChild(b); bud();
    }
  });
})();
