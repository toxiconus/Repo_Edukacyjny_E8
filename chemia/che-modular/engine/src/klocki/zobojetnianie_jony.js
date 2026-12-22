/* KLOCEK: zobojetnianie-jony — co naprawdę dzieje się z jonami, gdy do zasady dodajemy kwasu.
   W zlewce roztwór NaOH z fenoloftaleiną: jony Na⁺ i OH⁻ (osobno, bez „cząsteczek NaOH”). Każda porcja kwasu solnego wnosi jeden jon H₃O⁺ i jeden Cl⁻.
   H₃O⁺ + OH⁻ → 2 H₂O; jony Na⁺ i Cl⁻ zostają bez zmian. Opcje: n="5" (tyle par Na⁺/OH⁻ na starcie). Doświadczenie startuje przyciskiem. */
(function () {
  KLOCKI.def('zobojetnianie-jony', {
    opis: 'Zobojętnianie w skali jonów: do roztworu NaOH dodajesz porcje kwasu solnego; H₃O⁺ łączy się z OH⁻ w wodę, a Na⁺ i Cl⁻ zostają w roztworze.',
    domyslne: {n: 5},
    html: function (host, opc) {
      var N = Math.max(2, Math.min(6, Number(opc.n) || 5)), W = 400, H = 236, J = [], por = 0, wody = 0, last = 0, stop = null, los = function (a, b) { return a + Math.random() * (b - a); };
      var OP = {Na: ['Na⁺', 13, '+'], OH: ['OH⁻', 14, '-'], Cl: ['Cl⁻', 14, '-'], H3O: ['H₃O⁺', 17, '+']};
      host.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="display:block;width:100%;max-width:600px;margin:0 auto" role="img" aria-label="Zlewka z jonami"></svg><div class="zj-b"></div><div class="zj-w" aria-live="polite" style="margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6"></div>';
      var g = host.querySelector('svg'), w = host.querySelector('.zj-w'), bx = host.querySelector('.zj-b');
      function nowy(t, x, y) { J.push({t: t, x: x, y: y, vx: los(-14, 14), vy: los(-14, 14), wiek: 0}); }
      function start() { J = []; por = 0; wody = 0; for (var i = 0; i < N; i++) { nowy('Na', los(50, 350), los(80, 205)); nowy('OH', los(50, 350), los(80, 205)); } opis(); rys(); }
      function ile(t) { return J.filter(function (j) { return j.t === t && !j.znika; }).length; }
      var b1 = KLOCKI.ui.btn('Dodaj porcję kwasu', function () { if (por >= N + 2) return; por++; nowy('H3O', 178, 58); nowy('Cl', 222, 58); J[J.length - 2].vy = J[J.length - 1].vy = 45; opis(); if (typeof RM !== 'undefined' && RM) for (var i = 0; i < 240; i++) krok(.05); });
      b1.style.background = 'var(--accent,#0d6868)'; b1.style.color = 'var(--bg,#fff)'; b1.style.fontWeight = '700'; b1.style.padding = '9px 16px'; bx.appendChild(b1); bx.appendChild(KLOCKI.ui.btn('Od początku', start));
      function opis() {
        var oh = N - por, et = oh > 0 ? ['zasadowy', 'Jonów OH⁻ jest nadmiar, fenoloftaleina jest malinowa.'] : oh === 0 ? ['obojętny', 'Każdy jon H₃O⁺ znalazł swój OH⁻. Barwa znika. W roztworze zostały jony Na⁺ i Cl⁻: to roztwór soli NaCl.'] : ['kwasowy', 'Nie ma już jonów OH⁻, więc dodawane jony H₃O⁺ zostają. Fenoloftaleina w kwasie jest bezbarwna.'];
        w.innerHTML = '<div><b>Odczyn ' + et[0] + '.</b> ' + et[1] + '</div><div style="font-size:14px">Bilans: Na⁺ ' + N + ' · Cl⁻ ' + por + ' · OH⁻ ' + Math.max(0, oh) + ' · H₃O⁺ ' + Math.max(0, -oh) + ' · nowe cząsteczki H₂O ' + 2 * Math.min(N, por) + '</div>';
        b1.disabled = por >= N + 2; b1.style.opacity = b1.disabled ? .45 : 1;
      }
      function krok(dt) {
        J.forEach(function (j) {
          j.wiek += dt; if (j.t === 'H3O' && !j.znika) { var c = null, d0 = 1e9; J.forEach(function (o) { if (o.t === 'OH' && !o.znika) { var d = Math.hypot(o.x - j.x, o.y - j.y); if (d < d0) { d0 = d; c = o; } } }); if (c) { j.vx += (c.x - j.x) / d0 * 130 * dt; j.vy += (c.y - j.y) / d0 * 130 * dt; if (d0 < 30) { j.znika = c.znika = 1; wody += 2; j.t = c.t = 'W'; j.wiek = c.wiek = 0; } } }
          var v = Math.hypot(j.vx, j.vy), mx = j.t === 'H3O' ? 80 : 18; if (v > mx) { j.vx *= mx / v; j.vy *= mx / v; }
          j.x += j.vx * dt; j.y += j.vy * dt; var r = 18; if (j.x < 34 + r) { j.x = 34 + r; j.vx = Math.abs(j.vx); } if (j.x > 366 - r) { j.x = 366 - r; j.vx = -Math.abs(j.vx); } if (j.y < 62 + r && j.wiek > .8) { j.y = 62 + r; j.vy = Math.abs(j.vy); } if (j.y > 222 - r) { j.y = 222 - r; j.vy = -Math.abs(j.vy); }
        });
        for (var a = 0; a < J.length; a++) for (var b = a + 1; b < J.length; b++) { var p = J[a], q = J[b], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1; if (d < 33) { var f = (33 - d) * .5 * Math.min(1, dt * 6); p.x -= dx / d * f; p.y -= dy / d * f; q.x += dx / d * f; q.y += dy / d * f; } }
      }
      function rys() {
        var roz = ile('OH') / N, o = '<rect x="32" y="60" width="336" height="164" rx="10" fill="#bee1f5" opacity=".5"/><rect x="32" y="60" width="336" height="164" rx="10" fill="#e0218a" opacity="' + (roz > 0 ? .12 + .3 * roz : 0) + '"/>';
        o += '<path d="M24 34h8V212q0 12 12 12H356q12 0 12-12V34h8" fill="none" style="stroke:var(--text-muted,#7f8da0)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
        o += '<text x="200" y="22" text-anchor="middle" font-size="13" font-family="system-ui,sans-serif" style="fill:var(--text-soft)">kwas solny: H₃O⁺ i Cl⁻</text><path d="M200 28v14M195 37l5 6 5-6" fill="none" style="stroke:var(--text-soft)" stroke-width="2" stroke-linecap="round"/>';
        J.forEach(function (j) {
          var X = j.x.toFixed(1), Y = j.y.toFixed(1);
          if (j.t === 'W') { var bl = Math.max(0, 1 - j.wiek / .7); o += (bl ? '<circle cx="' + X + '" cy="' + Y + '" r="' + (14 + 16 * (1 - bl)) + '" fill="none" stroke="#fbbf24" stroke-width="3" opacity="' + bl + '"/>' : '') + '<circle cx="' + (j.x - 8).toFixed(1) + '" cy="' + (j.y + 6).toFixed(1) + '" r="5" fill="#fff" stroke="#64748b"/><circle cx="' + (j.x + 8).toFixed(1) + '" cy="' + (j.y + 6).toFixed(1) + '" r="5" fill="#fff" stroke="#64748b"/><circle cx="' + X + '" cy="' + Y + '" r="8" fill="#ef4444" stroke="#991b1b"/>'; return; }
          var q = OP[j.t], pl = q[2] === '+'; o += '<circle cx="' + X + '" cy="' + Y + '" r="' + q[1] + '" fill="' + (pl ? '#fee2e2' : '#dbeafe') + '" stroke="' + (pl ? '#dc2626' : '#2563eb') + '" stroke-width="' + (j.t === 'H3O' || j.t === 'OH' ? 2.8 : 1.4) + '"/><text x="' + X + '" y="' + (j.y + 4).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" font-family="system-ui,sans-serif" fill="#0f172a">' + q[0] + '</text>';
        });
        g.innerHTML = o;
      }
      start(); for (var i = 0; i < 60; i++) krok(.05); rys();
      KLOCKI.ui.anim(host, function (dt) { krok(dt); rys(); });
    }
  });
})();
