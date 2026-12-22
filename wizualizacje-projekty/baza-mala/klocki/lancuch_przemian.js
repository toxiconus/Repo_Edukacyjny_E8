/* KLOCEK: lancuch-przemian (v2, HTML/SVG) — schemat przemian: wzory substancji połączone strzałkami z literami reakcji.
   Opcje (w lekcji): wezly="Ca,CaO,Ca(OH)2,CaCO3"  kolejne substancje; cyfry po literach zamieniane na indeksy dolne
                     etyk="A,B,C"                  litery (lub krótkie etykiety) przy strzałkach, w kolejności
                     zamkniety="1"                 obieg: ostatnia substancja wraca do pierwszej
   Każda substancja ma barwę swojej klasy (metal, niemetal, tlenek, wodorotlenek, kwas, sól). Strzałki nie zdradzają równań — uczeń zapisuje je sam.
   Na wąskim ekranie łańcuch układa się pionowo, więc wzory zostają czytelne. */
(function () {
  var IND = '₀₁₂₃₄₅₆₇₈₉', METALE = ' Li Na K Rb Cs Be Mg Ca Sr Ba Al Zn Fe Cu Ag Pb Sn Mn Cr Ni Co Hg ';
  function indeksy(s) { return String(s).replace(/([A-Za-z\)])(\d+)/g, function (_, a, d) { return a + d.split('').map(function (c) { return IND[+c]; }).join(''); }); }
  var KL = {metal: ['metal', '#64748b'], niemetal: ['niemetal', '#b7791f'], tlenek: ['tlenek', '#c2410c'], zasada: ['wodorotlenek', '#2563eb'], kwas: ['kwas', '#dc2626'], sol: ['sól', '#15803d'], woda: ['woda', '#0284c7'], inna: ['', '#64748b']};
  function klasa(f) {
    if (/^[A-Z][a-z]?\d*$/.test(f)) return METALE.indexOf(' ' + f + ' ') >= 0 ? 'metal' : 'niemetal';
    if (f === 'H2O') return 'woda';
    if (/^[A-Z][a-z]?\d*O\d*$/.test(f) && !/^H/.test(f)) return 'tlenek';
    if (/^[A-Z][a-z]?(OH|\(OH\)\d)$/.test(f)) return 'zasada';
    if (/^H\d?[A-Z]/.test(f)) return 'kwas';
    if (/^NH4/.test(f)) return 'sol';
    var m = /^([A-Z][a-z]?)\d*(\(|[A-Z])/.exec(f);
    return m && METALE.indexOf(' ' + m[1] + ' ') >= 0 ? 'sol' : 'inna';
  }
  function css() {
    if (document.getElementById('lp-css')) return;
    var s = document.createElement('style'); s.id = 'lp-css';
    s.textContent = '.lp{display:flex;align-items:center;justify-content:center;gap:4px;padding:6px 0}.lp-w{flex:0 1 auto;min-width:84px;text-align:center;padding:9px 10px 7px;border-radius:12px;border:2px solid var(--k);background:color-mix(in srgb,var(--k) 9%,var(--surface,#fff))}.lp-w b{display:block;font-size:20px;line-height:1.25;color:var(--text);white-space:nowrap}.lp-w span{font-size:13px;color:var(--text-soft)}' +
      '.lp-s{flex:0 0 58px;position:relative;height:40px;display:flex;align-items:center;justify-content:center}.lp-s svg{position:absolute;inset:0;width:100%;height:100%}.lp-s b{position:relative;z-index:1;width:26px;height:26px;border-radius:50%;background:var(--accent,#0d6868);color:var(--bg,#fff);font-size:14px;display:grid;place-items:center;margin-right:8px}' +
      '.lp-ob{text-align:center;font-size:14px;color:var(--text-soft);margin-top:4px}@media(max-width:620px){.lp{flex-direction:column;gap:2px}.lp-w{min-width:170px}.lp-w b{display:inline;margin-right:8px}.lp-s{flex:0 0 40px;width:60px}.lp-s svg{transform:rotate(90deg)}.lp-s b{margin:0 0 8px}}';
    document.head.appendChild(s);
  }
  KLOCKI.def('lancuch-przemian', {
    opis: 'Schemat przemian: wzory substancji z podpisaną klasą (metal, tlenek, wodorotlenek, kwas, sól) połączone strzałkami z literami reakcji; układ liniowy albo obieg.',
    domyslne: {wezly: 'Ca,CaO,Ca(OH)2,CaCO3', etyk: 'A,B,C', zamkniety: 0},
    html: function (host, opc) {
      css();
      var w = String(opc.wezly || '').split(',').map(function (v) { return v.trim(); }).filter(Boolean).slice(0, 8), e = String(opc.etyk || '').split(',').map(function (v) { return v.trim(); }), o = '';
      w.forEach(function (f, i) {
        var k = KL[klasa(f)];
        o += '<div class="lp-w" style="--k:' + k[1] + '"><b>' + indeksy(f) + '</b><span>' + k[0] + '</span></div>';
        if (i < w.length - 1) o += '<div class="lp-s"><svg viewBox="0 0 58 40" aria-hidden="true"><path d="M3 20H53M45 13l8 7-8 7" fill="none" style="stroke:var(--text-soft,#4a5568)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>' + (e[i] || '') + '</b></div>';
      });
      host.innerHTML = '<div class="lp" role="img" aria-label="' + w.map(function (f, i) { return indeksy(f) + (i < w.length - 1 ? ' —' + (e[i] || '') + '→ ' : ''); }).join('') + '">' + o + '</div>' + (Number(opc.zamkniety) === 1 ? '<div class="lp-ob">↺ obieg zamknięty: ' + indeksy(w[w.length - 1]) + ' —' + (e[w.length - 1] || '') + '→ ' + indeksy(w[0]) + '</div>' : '');
    }
  });
  KLOCKI.klasaZwiazku = klasa;   // do testów
})();
