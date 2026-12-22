/* KLOCEK: skala-ph — suwak pH 0–14: barwy trzech wskaźników i papierka uniwersalnego, przykłady substancji, odczyn, stężenie H⁺.
   Opcje: ph (2). Barwy wskaźników orientacyjne; przykłady to wartości przybliżone. */
(function () {
  var U = ['#c81e1e', '#dc3a1a', '#e8581a', '#f07d1a', '#f3a31c', '#efc62a', '#c9cf35', '#5fae3f', '#2f9e6a', '#1f8f94', '#2477b8', '#2f5bb3', '#3f45a6', '#523a9c', '#5b2f8f'];
  var P = [[0, 'kwas akumulatorowy'], [2, 'sok z cytryny'], [3, 'ocet'], [5.6, 'woda deszczowa'], [7, 'czysta woda (25 °C)'], [7.4, 'krew'], [9.5, 'roztwór mydła'], [11, 'woda amoniakalna'], [12.5, 'wybielacz'], [14, 'NaOH 1 mol/dm³']];
  function mix(a, b, k) { var h = function (c, i) { return parseInt(c.substr(1 + 2 * i, 2), 16); }, r = [0, 1, 2].map(function (i) { return Math.round(h(a, i) + (h(b, i) - h(a, i)) * k); }); return 'rgb(' + r + ')'; }
  function uni(p) { var i = Math.min(13, Math.floor(p)); return mix(U[i], U[i + 1], p - i); }
  function prog(p, a, b, x, y) { return p <= a ? x : p >= b ? y : mix(x, y, (p - a) / (b - a)); }
  var WSK = [
    ['lakmus', function (p) { return p < 6.5 ? prog(p, 4.5, 6.5, '#cf2f2f', '#8a5aa8') : prog(p, 6.5, 8.3, '#8a5aa8', '#2f56b8'); }, function (p) { return p < 5 ? 'czerwony' : p > 8 ? 'niebieski' : 'fioletowy'; }],
    ['fenoloftaleina', function (p) { return prog(p, 8.2, 10, '#eef2f4', '#c2187a'); }, function (p) { return p < 8.2 ? 'bezbarwna' : p < 9 ? 'jasnoróżowa' : 'malinowa'; }],
    ['oranż metylowy', function (p) { return prog(p, 3.1, 4.4, '#d63324', '#efc02a'); }, function (p) { return p < 3.1 ? 'czerwony' : p > 4.4 ? 'żółty' : 'pomarańczowy'; }],
    ['papierek uniwersalny', uni, function () { return 'odczytaj ze skali'; }]];
  KLOCKI.def('skala-ph', {
    opis: 'Skala pH od 0 do 14 z suwakiem: barwy wskaźników, przykłady substancji i odczyn roztworu.',
    domyslne: {ph: 2},
    html: function (host, opc) {
      var g = 'linear-gradient(90deg,' + U.map(function (c, i) { return c + ' ' + (i / 14 * 100).toFixed(1) + '%'; }).join(',') + ')';
      host.innerHTML = '<div style="font-size:15px"><div class="sp-o" aria-live="polite" style="min-height:52px"></div>' +
        '<input type="range" min="0" max="14" step="0.1" aria-label="pH" style="width:100%;margin:6px 0;accent-color:var(--accent,#0d6868);min-height:32px">' +
        '<div style="height:18px;border-radius:5px;background:' + g + '"></div><div style="display:flex;justify-content:space-between;font-size:12.5px;font-variant-numeric:tabular-nums;color:var(--text-soft,#64748b)"><span>0 kwasowy</span><span>7 obojętny</span><span>zasadowy 14</span></div>' +
        '<div class="sp-w" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:12px 0"></div><div class="sp-p" style="display:flex;flex-wrap:wrap;gap:4px"></div></div>';
      var q = function (s) { return host.querySelector(s); }, inp = q('input'), przyc = [];
      WSK.forEach(function (w) { var d = document.createElement('div'); d.style.cssText = 'border:1px solid var(--border,#cbd5e1);border-radius:9px;overflow:hidden;font-size:13px'; d.innerHTML = '<div style="height:30px;border-bottom:1px solid var(--border,#cbd5e1)"></div><div style="padding:6px 9px"><b>' + w[0] + '</b><br><span></span></div>'; w.el = d; q('.sp-w').appendChild(d); });
      function rys() {
        var p = +inp.value, od = p < 6.95 ? 'kwasowy' : p > 7.05 ? 'zasadowy' : 'obojętny', r = Math.round((7 - p) * 10) / 10, txt = p.toFixed(1).replace('.', ',');
        var por = od === 'obojętny' ? 'Jonów H⁺ i OH⁻ jest tyle samo.' : 'Jonów H⁺ jest ' + (Math.abs(r) % 1 ? 'około ' : '') + Math.round(Math.pow(10, Math.abs(r))).toLocaleString('pl-PL') + ' razy ' + (r > 0 ? 'więcej' : 'mniej') + ' niż przy pH 7.';
        q('.sp-o').innerHTML = '<b style="font-size:19px">pH ' + txt + ': odczyn ' + od + '</b><br>' + por;
        WSK.forEach(function (w) { w.el.firstChild.style.background = w[1](p); w.el.querySelector('span').textContent = w[2](p); });
        przyc.forEach(function (b, i) { KLOCKI.ui.zaznacz(b, Math.abs(P[i][0] - p) < 0.05); });
      }
      P.forEach(function (x) { var b = KLOCKI.ui.btn(x[1] + ' ~' + String(x[0]).replace('.', ','), function () { inp.value = x[0]; rys(); }); przyc.push(b); q('.sp-p').appendChild(b); });
      inp.value = opc.ph; inp.addEventListener('input', rys); rys();
    }
  });
})();
