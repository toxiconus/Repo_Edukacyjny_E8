/* Czytanie ze zrozumieniem i streszczenie:
   czyt-dowod — dotknij zdania, które jest dowodem; czyt-skrot — wykreśl szczegóły; czyt-luki — uzupełnij streszczenie. */
(function () {
  var OK = '#15803d', ZL = '#b3261e', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.55';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.style.cssText = c; if (x) e.textContent = x; return e; }
  function guz(w, t, f) { w.textContent = ''; var b = KLOCKI.ui.btn(t, f); b.style.minHeight = '44px'; b.style.fontSize = '15px'; w.appendChild(b); }
  function zdania(w, A, f) {
    var out = []; w.textContent = '';
    A.forEach(function (ak) { var p = el('p', 'margin:0 0 10px;font-family:Georgia,serif;font-size:16.5px;line-height:1.7'); ak.forEach(function (z) { var s = el('span', 'cursor:pointer;border-radius:5px;padding:2px 1px', z), i = out.length; s.setAttribute('role', 'button'); s.tabIndex = 0; s.addEventListener('click', function () { f(i, s); }); s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(i, s); } }); p.appendChild(s); p.appendChild(document.createTextNode(' ')); out.push(s); }); w.appendChild(p); });
    return out;
  }
  function stan(w, d, h) { w.style.cssText = RAMKA + ';border-left:4px solid ' + (d ? OK : ZL); w.innerHTML = '<b style="color:' + (d ? OK : ZL) + '"></b> '; w.firstChild.textContent = h[0]; w.appendChild(document.createTextNode(h[1])); }

  var A = [
    ['W naszych domach leżą przedmioty, których używamy raz w roku.', 'Wiertarka, namiot czy duży garnek przez większość czasu tylko zajmują miejsce.', 'Właśnie dlatego w kilku miastach powstały biblioteki rzeczy.', 'Zamiast książek stoją w nich narzędzia, sprzęt sportowy i naczynia na duże przyjęcia.', 'Zasada jest prosta: pożyczasz, używasz, oddajesz.'],
    ['Pani Ewa, która prowadzi taką bibliotekę w Zielonej Dolinie, mówi, że zimą największym wzięciem cieszą się sanki, a latem namioty.', '„Bałam się, że wszystko wróci połamane, a ludzie dbają o wspólne rzeczy bardziej niż o własne” – przyznaje.', 'W ciągu roku na trzysta wypożyczonych przedmiotów zniszczono cztery.'],
    ['Nie każdy jest jednak zachwycony.', 'Właściciel pobliskiego sklepu z narzędziami uważa, że pożyczanie odbiera mu klientów.', 'Pani Ewa odpowiada, że niektórzy po wypróbowaniu sprzętu kupują własny.', 'Nikt jeszcze nie policzył, kto ma rację.']];
  var P = [
    ['Które zdanie dowodzi, że pożyczone rzeczy rzadko się niszczą?', [7], 'Liczby są najmocniejszym dowodem: cztery z trzystu. Słowa pani Ewy to jej opinia.'],
    ['Które zdanie pokazuje, że obawy pani Ewy się nie sprawdziły?', [6], 'W jednym zdaniu jest i obawa („bałam się”), i to, co stało się naprawdę.'],
    ['Które zdanie wyjaśnia, po co powstały biblioteki rzeczy?', [0, 1], 'Przyczyna stoi przed słowami „właśnie dlatego”. Dobre są oba pierwsze zdania.'],
    ['Które zdanie zapowiada, że teraz pojawi się inne stanowisko?', [8], 'Słowo „jednak” to znak zakrętu w tekście.'],
    ['Które zdanie zawiera opinię osoby, która nie lubi tego pomysłu?', [9], 'Poznajesz po słowie „uważa”. To opinia właściciela sklepu, a nie autora tekstu.'],
    ['Które zdanie dowodzi, że autor nie rozstrzyga sporu?', [11], 'Autor mówi wprost, że brakuje danych.']];
  KLOCKI.def('czyt-dowod', {
    opis: 'Tekst i pytania: dotknij zdania, które jest dowodem.', domyslne: {},
    html: function (host) {
      var i = 0, dob = 0, pierw = true, kon = false; host.innerHTML = '<div class="n" style="color:var(--text-soft,#51606e);font-size:14px"></div><p class="q" style="font-weight:700;margin:4px 0 8px"></p><div class="z" style="' + RAMKA + '"></div><div class="w" aria-live="polite" style="margin-top:10px"></div><div class="b" style="margin:10px 0"></div>';
      function q(x) { return host.querySelector('.' + x); } var S;
      function start() {
        pierw = true; kon = false; q('n').textContent = 'Pytanie ' + (i + 1) + ' z ' + P.length + '. Dotknij zdania w tekście.'; q('q').textContent = P[i][0]; q('w').textContent = ''; q('w').style.cssText = 'margin-top:10px'; q('b').textContent = '';
        S = zdania(q('z'), A, function (j, s) {
          if (kon) return; var d = P[i][1].indexOf(j) >= 0;
          if (!d) { pierw = false; s.style.background = '#fdecea'; s.style.color = '#17202b'; stan(q('w'), false, ['To nie jest dowód.', 'Zapytaj: czy to zdanie samo wystarczy, żeby odpowiedzieć? Szukaj dalej.']); return; }
          kon = true; if (pierw) dob++; P[i][1].forEach(function (k) { S[k].style.background = '#dcf3e3'; S[k].style.color = '#17202b'; }); var os = i === P.length - 1; stan(q('w'), true, ['Tak.', P[i][2] + (os ? ' Za pierwszym razem: ' + dob + ' z ' + P.length + '.' : '')]);
          guz(q('b'), os ? 'Jeszcze raz' : 'Następne pytanie', function () { if (os) { i = 0; dob = 0; } else i++; start(); });
        });
      }
      start();
    }
  });

  /* tekst do streszczenia; 1 = ważne, 0 = szczegół */
  var B = [
    ['Mieszkańcy Brzozówki od roku prowadzą kino w starej stodole.', 1, ''], ['Ma ona czerwone drzwi i skrzypiącą podłogę.', 0, 'opis wyglądu'],
    ['Pomysł narodził się, gdy zlikwidowano wieczorny autobus i młodzież nie miała jak dojechać do miasta.', 1, 'to przyczyna'], ['Ola, Bartek i Zuza przez trzy soboty wynosili ze stodoły siano, deski i zardzewiałe grabie.', 0, 'imiona i lista przedmiotów'],
    ['Pieniądze na sprzęt zebrano wśród mieszkańców.', 1, ''], ['Pan Roman wrzucił do puszki całą nagrodę z konkursu wędkarskiego.', 0, 'pojedynczy przykład'],
    ['Seanse są bezpłatne, a o porządek i herbatę dbają sami widzowie.', 1, ''], ['Na pierwszym filmie zabrakło krzeseł i część osób siedziała na słomie.', 0, 'ciekawostka'],
    ['Dziś do stodoły przychodzą także starsi ludzie, którzy wcześniej rzadko się spotykali.', 1, 'to skutek']];
  KLOCKI.def('czyt-skrot', {
    opis: 'Wykreślanie szczegółów z tekstu przed napisaniem streszczenia.', domyslne: {},
    html: function (host) {
      host.innerHTML = '<div style="font-weight:700;margin-bottom:8px">Dotknij zdań, które można pominąć w streszczeniu.</div><div class="z" style="' + RAMKA + '"></div><div class="b" style="margin:10px 0"></div><div class="w" aria-live="polite"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function start() {
        var u = {}, kon = false; q('w').textContent = ''; q('w').removeAttribute('style');
        var S = zdania(q('z'), [B.map(function (x) { return x[0]; })], function (i, s) { if (kon) return; u[i] = !u[i]; s.style.textDecoration = u[i] ? 'line-through' : 'none'; s.style.opacity = u[i] ? '.6' : '1'; s.setAttribute('aria-pressed', !!u[i]); });
        guz(q('b'), 'Sprawdź', function () {
          kon = true; var zle = 0; S.forEach(function (s, i) { var d = !!u[i] === !B[i][1]; s.style.opacity = '1'; s.style.color = '#17202b'; s.style.background = B[i][1] ? '#dcf3e3' : '#e9edf1'; s.style.textDecoration = B[i][1] ? 'none' : 'line-through'; if (!d) { zle++; s.style.outline = '2px solid ' + ZL; } if (B[i][2]) { var m = el('small', 'color:#51606e;font-family:system-ui,sans-serif;display:inline-block;text-decoration:none', ' (' + B[i][2] + ')'); s.after(m); } });
          stan(q('w'), !zle, [zle ? 'Pomyłki: ' + zle + ' (czerwona ramka).' : 'Wszystko dobrze.', 'Zielone zdania są potrzebne, przekreślone to szczegóły. Z zielonych powstaje streszczenie:']);
          q('w').appendChild(el('p', 'margin:8px 0 0;font-family:Georgia,serif', 'Mieszkańcy Brzozówki urządzili w stodole kino, ponieważ młodzież straciła wieczorny dojazd do miasta. Sprzęt kupili ze zbiórki, a o bezpłatne seanse dbają widzowie. Kino stało się miejscem spotkań różnych pokoleń.'));
          guz(q('b'), 'Jeszcze raz', start);
        });
      }
      start();
    }
  });

  var L = [
    ['Kino w Brzozówce powstało, ponieważ młodzież nie miała ', [['dojazdu', 1, 'Słowo ogólne: obejmuje autobus i drogę do miasta.'], ['krzeseł', 0, 'To szczegół z pierwszego seansu, a nie przyczyna.'], ['pieniędzy', 0, 'Tekst nic o tym nie mówi.']], ' do miasta. '],
    ['Stodołę uprzątnęli ', [['młodzi ludzie', 1, 'Jedno określenie zastępuje trzy imiona.'], ['Ola, Bartek i Zuza', 0, 'Prawda, ale zbyt szczegółowo jak na streszczenie.'], ['robotnicy', 0, 'Niezgodne z tekstem.']], '. '],
    ['Sprzęt kupiono dzięki ', [['zbiórce', 1, 'Nazwa całego działania.'], ['panu Romanowi', 0, 'To tylko jeden z darczyńców.'], ['biletom', 0, 'Seanse są bezpłatne.']], ' wśród mieszkańców. '],
    ['Dziś kino ', [['łączy', 1, 'Tak: spotykają się młodzi i starsi.'], ['dzieli', 0, 'Przeciwny sens.'], ['bawi', 0, 'Możliwe, ale tekst podkreśla spotkania pokoleń.']], ' mieszkańców w różnym wieku.']];
  KLOCKI.def('czyt-luki', {
    opis: 'Streszczenie z lukami: wybór słowa i wyjaśnienie.', domyslne: {},
    html: function (host) {
      host.innerHTML = ''; var p = el('div', RAMKA + ';font-family:Georgia,serif;font-size:17px;line-height:2.4'), b = el('div', 'margin:10px 0'), w = el('div'); w.setAttribute('aria-live', 'polite'); [p, b, w].forEach(function (x) { host.appendChild(x); });
      function start() {
        p.textContent = ''; w.textContent = ''; w.removeAttribute('style');
        var S = L.map(function (l, i) { p.appendChild(document.createTextNode(l[0])); var s = el('select', 'font:inherit;font-size:16px;line-height:1.4;padding:6px;border-radius:8px;border:1.5px solid var(--border,#9aa7b3);background:var(--surface,#fff);color:inherit;max-width:100%'); s.setAttribute('aria-label', 'Luka ' + (i + 1)); s.appendChild(new Option('wybierz', '')); l[1].map(function (o, j) { return [o, j]; }).sort(function (x, y) { return (x[1] * 2 + i) % 3 - (y[1] * 2 + i) % 3; }).forEach(function (o) { s.appendChild(new Option(o[0][0], o[1])); }); p.appendChild(s); p.appendChild(document.createTextNode(l[2])); return s; });
        guz(b, 'Sprawdź', function () {
          var ile = 0; w.style.cssText = RAMKA; w.textContent = '';
          S.forEach(function (s, i) { var o = s.value === '' ? null : L[i][1][+s.value], d = o && o[1]; if (d) ile++; s.style.borderColor = d ? OK : ZL; var r = el('div', 'margin:4px 0'), n = el('b', 'color:' + (d ? OK : ZL), (i + 1) + '. ' + (o ? o[0] : 'brak') + ': '); r.appendChild(n); r.appendChild(document.createTextNode(o ? o[2] : 'wybierz słowo.')); w.appendChild(r); });
          w.appendChild(el('b', '', 'Dobre luki: ' + ile + ' z 4.')); if (ile === 4) guz(b, 'Jeszcze raz', start);
        });
      }
      start();
    }
  });
})();
