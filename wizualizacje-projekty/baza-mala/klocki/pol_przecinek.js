/* Interpunkcja: pis-przecinek — dotknij wyrazu, żeby postawić po nim przecinek, potem sprawdź i przeczytaj regułę.
   Zestawy: spojniki, ktory, imieslow, pulapki, tekst. Zdanie zapisane z poprawnymi przecinkami + wyjaśnienia. */
(function () {
  var OK = '#15803d', ZL = '#b3261e', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.55';
  var Z = {
    spojniki: [
      ['Chciałem pomóc, ale zabrakło mi czasu.', 'Przed „ale” zawsze. Podobnie: lecz, jednak, więc, dlatego, a.'],
      ['Kupiłem chleb i mleko.', 'Bez przecinka: pojedyncze „i” łączy bez niego.'],
      ['Nie poszedł na trening, bo bolało go kolano.', 'Przed „bo” zaczyna się zdanie podrzędne.'],
      ['Powiedziała, że przyjdzie albo zadzwoni.', 'Przed „że” tak, przed pojedynczym „albo” nie.'],
      ['Kiedy skończył się film, zapaliły się światła.', 'Zdanie podrzędne stoi na początku. Przecinek jest tam, gdzie się kończy: między dwoma orzeczeniami.'],
      ['Nie miał ani zeszytu, ani długopisu.', 'Spójnik się powtarza, więc przecinek stoi przed drugim „ani”.']],
    ktory: [
      ['Czytam książkę, którą poleciła mi siostra.', 'Zdanie z „który” na końcu: jeden przecinek.'],
      ['Chłopiec, który mieszka obok, gra na perkusji.', 'Zdanie wtrącone: przecinek przed i po. Ten drugi ginie najczęściej.'],
      ['To jest dom, w którym mieszkał poeta.', 'Przyimek należy do zdania podrzędnego, więc przecinek stoi przed „w”, a nie przed „którym”.'],
      ['Film, o którym mówiłeś, już widziałem.', 'Przecinek przed „o” i drugi na końcu wtrącenia.'],
      ['Nie wiem, która godzina.', 'Tu „która” wprowadza pytanie zależne. Przecinek też jest potrzebny.']],
    imieslow: [
      ['Wracając do domu, spotkałem Tomka.', 'Równoważnik zdania z imiesłowem na -ąc oddzielamy zawsze.'],
      ['Zuzanna, usłyszawszy hałas, zamknęła okno.', 'Równoważnik wtrącony: przecinki z obu stron.'],
      ['Usiadł na ławce, nie mówiąc ani słowa.', '„Nie” należy do imiesłowu, więc przecinek stoi przed „nie”.'],
      ['Zmęczony chłopiec usiadł na ławce.', 'Bez przecinka: „zmęczony” to zwykłe określenie rzeczownika.'],
      ['Czytając, zapomniał o kolacji.', 'Nawet pojedynczy imiesłów na -ąc oddzielamy przecinkiem.']],
    pulapki: [
      ['Wyszedł na spacer, mimo że padał deszcz.', '„Mimo że” to całość. Przecinek stoi przed „mimo”, nie w środku.'],
      ['Jestem wyższy niż mój brat.', 'Bez przecinka: po „niż” nie ma orzeczenia.'],
      ['Było trudniej, niż się spodziewałem.', 'Po „niż” jest orzeczenie, więc to zdanie i przecinek jest potrzebny.'],
      ['Aniu, zamknij okno.', 'Zwrot do osoby oddzielamy przecinkiem.'],
      ['Na pewno przyjdę jutro.', 'Bez przecinka. „Na pewno”, „chyba” i „może” nie są oddzielane.'],
      ['Kolega, z którym siedzę, i jego brat grają w szachy.', 'Przecinek przed „i” zamyka tu wtrącenie. Spójnik nie ma na niego wpływu.']],
    tekst: [
      ['Uważam, że warto pomagać innym. Ebenezer Scrooge, który myślał tylko o pieniądzach, był samotny. Gdy zobaczył swój grób, zrozumiał, co stracił. Zaczął więc pomagać Cratchitom i odwiedził siostrzeńca.', 'Pięć przecinków: przed „że”; przed i po zdaniu z „który”; po „grób”, gdzie kończy się zdanie z „gdy”; przed „co”. W ostatnim zdaniu przecinka nie ma: „więc” stoi w środku zdania, a „i” jest pojedyncze.']]
  };
  KLOCKI.def('pis-przecinek', {
    opis: 'Stawianie przecinków dotknięciem i sprawdzenie z regułą.', domyslne: {t: 'spojniki'},
    html: function (host, opc) {
      var L = Z[String(opc.t)] || Z.spojniki, i = 0, dob = 0;
      host.innerHTML = '<div class="n" style="color:var(--text-soft,#51606e);font-size:14px"></div><div class="z" style="' + RAMKA + ';margin:8px 0;font-family:Georgia,serif;font-size:18px;padding:8px"></div><div class="b" style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0"></div><div class="w" aria-live="polite"></div>';
      var N = host.querySelector('.n'), T = host.querySelector('.z'), B = host.querySelector('.b'), W = host.querySelector('.w');
      function guz(t, f) { var b = KLOCKI.ui.btn(t, f); b.style.minHeight = '44px'; b.style.fontSize = '15px'; B.appendChild(b); }
      function start() {
        var s = L[i], sl = s[0].split(' '), stan = {}, kon = false; N.textContent = (L.length > 1 ? 'Zdanie ' + (i + 1) + ' z ' + L.length + '. ' : '') + 'Dotknij wyrazu, po którym ma stać przecinek.'; T.textContent = ''; B.textContent = ''; W.textContent = ''; W.removeAttribute('style');
        var G = sl.map(function (x, j) {
          var cz = x.replace(/,$/, ''), b = document.createElement('button'); b.type = 'button'; b.style.cssText = 'font:inherit;color:inherit;background:none;border:0;border-radius:6px;padding:8px 4px;min-height:42px;cursor:pointer'; b.textContent = cz;
          function opis() { b.setAttribute('aria-pressed', stan[j] ? 'true' : 'false'); } opis();
          b.addEventListener('click', function () { if (kon || j === sl.length - 1 || /[.!?]$/.test(cz)) return; stan[j] = !stan[j]; b.textContent = cz + (stan[j] ? ',' : ''); b.style.background = stan[j] ? 'var(--accent-soft,#e6eef5)' : 'none'; opis(); }); T.appendChild(b); return [b, cz, /,$/.test(x)];
        });
        guz('Sprawdź', function () {
          var brak = 0, zb = 0; kon = true;
          G.forEach(function (g, j) {
            if (g[2] === !!stan[j]) { g[0].style.background = 'none'; if (g[2]) g[0].innerHTML = g[1] + '<b style="color:' + OK + ';font-size:1.3em">,</b>'; return; }
            if (g[2]) { brak++; g[0].innerHTML = g[1] + '<b style="color:' + ZL + ';font-size:1.3em">,</b>'; g[0].style.background = '#fdecea'; g[0].style.color = '#17202b'; } else { zb++; g[0].innerHTML = g[1] + '<s style="color:' + ZL + '">,</s>'; g[0].style.background = '#fdecea'; g[0].style.color = '#17202b'; }
          });
          var d = !brak && !zb, os = i === L.length - 1; if (d) dob++; W.style.cssText = RAMKA + ';border-left:4px solid ' + (d ? OK : ZL);
          W.innerHTML = '<b style="color:' + (d ? OK : ZL) + '">' + (d ? 'Dobrze.' : 'Popraw: ' + [brak ? 'brakuje ' + brak : '', zb ? 'zbędnych ' + zb : ''].filter(Boolean).join(', ') + '.') + '</b> ' + s[1] + (os && L.length > 1 ? '<div><b>Bez błędu: ' + dob + ' z ' + L.length + '.</b></div>' : '');
          B.textContent = ''; guz(os ? 'Jeszcze raz' : 'Następne', function () { if (os) { i = 0; dob = 0; } else i++; start(); });
        });
      }
      start();
    }
  });
})();
