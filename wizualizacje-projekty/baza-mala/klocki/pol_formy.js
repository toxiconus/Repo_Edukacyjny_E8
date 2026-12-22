/* Krótkie formy: pis-elementy — zaznacz, które elementy są w zaproszeniu lub ogłoszeniu, sprawdź i zobacz punkty za treść i formę.
   Punktacja jak w informatorze CKE od 2024/2025: 5 elementów i 2 argumenty = 2 pkt; 4 elementy i 2 argumenty albo 5 elementów i 1 argument = 1 pkt. */
(function () {
  var OK = '#15803d', ZL = '#b3261e', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.55';
  var E = ['kto zaprasza', 'kogo', 'na co', 'kiedy', 'gdzie', 'argument 1', 'argument 2'];
  /* [tekst, maska elementów, punkty, komentarz] */
  var Z = [
    ['Samorząd Uczniowski zaprasza uczniów klas siódmych na Noc Filmową, która odbędzie się 22 stycznia 2027 r. o godzinie 18:00 w sali gimnastycznej. Obejrzysz na dużym ekranie film, o którym będziemy potem dyskutować, a w przerwie spróbujesz popcornu przygotowanego przez kółko kulinarne.', '1111111', 2, 'Komplet: pięć elementów i dwa różne argumenty.'],
    ['Serdecznie zapraszamy na turniej szachowy 12 lutego o godzinie 14:00 w bibliotece szkolnej. Poznasz otwarcia, których używają mistrzowie, i zagrasz z rywalem na swoim poziomie. Koło Szachowe', '1011111', 1, 'Brakuje adresata. „Serdecznie zapraszamy” nie mówi kogo. Wystarczy dopisać „wszystkich uczniów”.'],
    ['Koło Teatralne zaprasza uczniów i rodziców na premierę „Zemsty” 5 marca o godzinie 17:00 w auli. Będzie super, przyjdźcie koniecznie!', '1111100', 0, 'Elementy formy są wszystkie, ale nie ma ani jednego argumentu, a polecenie wymagało dwóch. Treść nie jest zgodna z poleceniem.'],
    ['Drodzy Ósmoklasiści! Zapraszam Was na spotkanie z autorką powieści przygodowych. Dowiecie się, skąd bierze pomysły, i zdobędziecie autograf. Bibliotekarka', '1110011', 0, 'Nikt nie trafi na to spotkanie: nie ma terminu ani miejsca. Trzy elementy z pięciu to 0 punktów za treść i formę.'],
    ['Klasa 8b zaprasza nauczycieli na kiermasz ciast 20 stycznia podczas długiej przerwy na parterze. Spróbujecie sernika według przepisu naszej prababci.', '1111110', 1, 'Wszystkie elementy formy, ale tylko jeden argument. Dopisz drugi, na przykład na co zostaną przeznaczone pieniądze.']];
  KLOCKI.def('pis-elementy', {
    opis: 'Kontrola krótkiej formy: zaznaczasz obecne elementy i sprawdzasz punktację.', domyslne: {},
    html: function (host) {
      var i = 0, dob = 0; host.innerHTML = '<div class="n" style="color:var(--text-soft,#51606e);font-size:14px"></div><div class="z" style="' + RAMKA + ';margin:8px 0;font-family:Georgia,serif;font-size:17px"></div><div style="font-weight:700">Zaznacz to, co jest w tekście:</div><div class="c" style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0"></div><div class="b" style="margin:10px 0"></div><div class="w" aria-live="polite"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function guz(t, f) { q('b').textContent = ''; var b = KLOCKI.ui.btn(t, f); b.style.minHeight = '44px'; b.style.fontSize = '15px'; q('b').appendChild(b); }
      function start() {
        var z = Z[i], on = E.map(function () { return 0; }), kon = false, os = i === Z.length - 1; q('n').textContent = 'Tekst ' + (i + 1) + ' z ' + Z.length + '. Polecenie wymagało dwóch argumentów.'; q('z').textContent = z[0]; q('c').textContent = ''; q('w').textContent = ''; q('w').removeAttribute('style');
        var ch = E.map(function (n, j) { var c = KLOCKI.ui.chip(n, false, function () { if (kon) return; on[j] = on[j] ? 0 : 1; KLOCKI.ui.zaznacz(c, !!on[j]); c.setAttribute('aria-pressed', !!on[j]); }); c.setAttribute('aria-pressed', 'false'); q('c').appendChild(c); return c; });
        guz('Sprawdź', function () {
          kon = true; var zle = 0, brak = [];
          ch.forEach(function (c, j) { var jest = z[1][j] === '1', d = jest === !!on[j]; if (!d) zle++; if (!jest) brak.push(E[j]); KLOCKI.ui.zaznacz(c, false); c.textContent = (jest ? '✓ ' : '✗ ') + E[j]; c.style.borderColor = jest ? OK : ZL; c.style.color = jest ? OK : ZL; if (!d) c.style.boxShadow = '0 0 0 2px ' + ZL; });
          if (!zle) dob++; q('w').style.cssText = RAMKA + ';border-left:4px solid ' + (zle ? ZL : OK);
          q('w').innerHTML = '<b style="color:' + (zle ? ZL : OK) + '">' + (zle ? 'Pomyłki: ' + zle + ' (czerwona obwódka).' : 'Wszystko dobrze.') + '</b> ' + z[3] + '<div><b>Treść i forma: ' + z[2] + ' z 2 pkt.</b></div>' + (os ? '<div><b>Teksty bez pomyłki: ' + dob + ' z ' + Z.length + '.</b></div>' : '');
          guz(os ? 'Jeszcze raz' : 'Następny', function () { if (os) { i = 0; dob = 0; } else i++; start(); });
        });
      }
      start();
    }
  });
})();
