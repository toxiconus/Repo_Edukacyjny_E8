/* KLOCKI angielskiego — zadania otwarte egzaminu E8.
   ang-transformacje   zdanie, wyraz-klucz, limit 4 wyrazów: znaczenie → wzór → złożenie → liczenie wyrazów
   ang-punkty          kalkulator punktów za treść według tabeli CKE (wspomniany / rozwinięty) i limity w pozostałych kryteriach
   ang-wersje {f="mail"}   ten sam temat w trzech wersjach (słaba, średnia, pełna) z punktami za treść i zaznaczonymi zmianami; f="blog"
   ang-email {f="mail"} e-mail albo wpis na blogu (f="blog") z trzech podpunktów: dokładasz rozwinięcia, widzisz tekst i liczbę wyrazów; pod spodem licznik własnego tekstu */
(function () {
  var KA = 'var(--ka,#1d4ed8)', KB = 'var(--kb,#b45309)', KC = 'var(--kc,#6d28d9)', TS = 'var(--text-soft,#4a5568)', RAMKA = 'margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface-soft,#f6f8fa);border:1px solid var(--border,#e5e9ee);line-height:1.6';
  function glowny(b) { b.style.cssText += ';background:var(--accent,#0b6394);color:var(--bg,#fff);border-color:var(--accent,#0b6394);font-weight:700;padding:9px 16px'; return b; }
  function klc(w, k) { return '<span style="display:inline-block;margin:3px 4px 3px 0;padding:5px 10px;border-radius:8px;font-weight:700;color:var(--surface,#fff);background:' + (k || KA) + '">' + w + '</span>'; }
  var TR = [
    {k: 'SUCH', a: 'The film was so funny that we laughed all evening.', b: ['It was', 'that we laughed all evening.'], o: ['such', 'a', 'funny', 'film'], w: 'such + a/an + przymiotnik + rzeczownik', z: 'Film był tak śmieszny, że się śmialiśmy.', u: 'So stoi przed samym przymiotnikiem (so funny). Such potrzebuje rzeczownika (such a funny film).'},
    {k: 'NEVER', a: 'This is my first trip to Spain.', b: ['I', 'to Spain before.'], o: ['have', 'never', 'been'], w: 'have/has + never + III forma', z: 'Jestem tam pierwszy raz, czyli nigdy wcześniej nie byłem.', u: '„Before” na końcu i brak daty podpowiadają Present Perfect.'},
    {k: 'ENOUGH', a: 'Tim is too young to drive a car.', b: ['Tim isn’t', 'drive a car.'], o: ['old', 'enough', 'to'], w: 'not + przymiotnik + enough + to', z: 'Za młody, czyli nie dość stary.', u: 'Przymiotnik zmienia się na przeciwny, a enough stoi po nim.'},
    {k: 'AS', a: 'Ben is taller than Adam.', b: ['Adam isn’t', 'Ben.'], o: ['as', 'tall', 'as'], w: 'not + as + przymiotnik + as', z: 'Ben jest wyższy, więc Adam nie jest tak wysoki jak Ben.', u: 'Między as i as stoi forma podstawowa: tall, nie taller.'},
    {k: 'STOLEN', a: 'Somebody stole my bike yesterday.', b: ['My bike', 'yesterday.'], o: ['was', 'stolen'], w: 'was/were + III forma', z: 'Nie wiadomo kto, ważne co się stało: strona bierna.', u: 'Yesterday oznacza przeszłość, dlatego was, a nie is.'},
    {k: 'FOR', a: 'Anna moved to this street three years ago.', b: ['Anna has', 'three years.'], o: ['lived', 'here', 'for'], w: 'has + III forma + for + okres', z: 'Przeprowadziła się trzy lata temu i nadal tu mieszka.', u: 'For łączy się z długością czasu (for three years), a since z początkiem (since 2023).'}
  ];
  KLOCKI.def('ang-transformacje', {
    opis: 'Transformacje zdań: znaczenie, wzór dla wyrazu-klucza, złożenie odpowiedzi z klocków i policzenie wyrazów.',
    domyslne: {},
    html: function (host) {
      host.innerHTML = '<div class="at-t" style="margin-bottom:6px"></div><div class="at-z" style="font-size:16.5px;line-height:1.7"></div><div class="at-b" style="margin-top:8px"></div><div class="at-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var q = function (z) { return host.querySelector('.at-' + z); }, i = 0, s = 0, cs = TR.map(function (t, n) { var c = KLOCKI.ui.chip(t.k, n === 0, function () { i = n; s = 0; cs.forEach(function (d, m) { KLOCKI.ui.zaznacz(d, m === n); }); rys(); }); q('t').appendChild(c); return c; });
      var b1 = glowny(KLOCKI.ui.btn('', function () { s = (s + 1) % 4; rys(); })), b2 = KLOCKI.ui.btn('Wstecz', function () { if (s) { s--; rys(); } }); q('b').appendChild(b1); q('b').appendChild(b2);
      function rys() {
        var T = TR[i], lu = '<span style="display:inline-block;min-width:110px;border-bottom:2px dotted ' + KB + '">&nbsp;</span>';
        q('z').innerHTML = '<div lang="en">' + T.a + '</div><div style="margin:4px 0">' + klc(T.k, KB) + '</div><div lang="en">' + T.b[0] + ' ' + (s === 3 ? T.o.map(function (w) { return klc(w, w.toUpperCase() === T.k ? KB : KA); }).join('') : lu) + ' ' + T.b[1] + '</div>';
        b1.textContent = ['Co znaczy zdanie?', 'Jaki wzór?', 'Pokaż odpowiedź', 'Jeszcze raz'][s]; b2.style.visibility = s ? 'visible' : 'hidden';
        q('w').innerHTML = s === 0 ? 'Uzupełnij lukę tak, żeby znaczenie zostało takie samo. Najwyżej 4 wyrazy, wyrazu-klucza nie wolno zmienić. Najpierw spróbuj sam.' : '<div><b>1. Znaczenie:</b> ' + T.z + '</div>' + (s > 1 ? '<div><b>2. Wzór:</b> ' + T.w + '</div>' : '') + (s > 2 ? '<div><b>3. Odpowiedź:</b> <span lang="en"><b>' + T.o.join(' ') + '</b></span>, wyrazów: ' + T.o.length + ' (limit 4).</div><div>' + T.u + '</div>' : '');
      }
      rys();
    }
  });

  var EM = [
    {n: 'Dlaczego zdecydowałeś się pomóc w schronisku', k: KA, z: ['I decided to help at an animal shelter last weekend.', 'I love dogs, but we can’t have one at home because our flat is too small.', 'My cousin works there, so she showed me everything.']},
    {n: 'Co tam robiłeś', k: KB, z: ['On Saturday I walked three dogs and cleaned their boxes.', 'It was hard work, but the dogs were really friendly.', 'The smallest one, Rocky, wanted to play all the time!']},
    {n: 'Co śmiesznego się wydarzyło', k: KC, z: ['Something funny happened when we were leaving.', 'Rocky jumped into my cousin’s car and didn’t want to get out.', 'We laughed so much that people started looking at us.']}];
  var KON = 'Have you ever helped animals? Write and tell me about it!';
  var FO = {mail: {n: 'E-mail', p: 'Hi Tom,<br>I had an unusual weekend!', e: EM, k: KON, z: 'Bye,<br>XYZ', w: 'Piszesz do <b>jednej osoby</b>: powitanie z imieniem, pytanie do niej na końcu, pożegnanie i podpis XYZ.'},
    blog: {n: 'Wpis na blogu', p: 'Hi everyone! I’ve got a new hobby.', k: 'Is there a garden at your school? Tell me in the comments!', z: '', w: 'Piszesz do <b>wszystkich czytelników</b>: bez „Dear Tom” i bez pożegnania jak w liście. Na końcu możesz zapytać czytelników o zdanie.', e: [
    {n: 'Dlaczego zająłeś się szkolnym ogrodem', k: KA, z: ['I started looking after our school garden last month.', 'My friend Ola asked me for help because the plants were dying.', 'At first I thought it would be boring, but now I love it!']},
    {n: 'Co tam robisz', k: KB, z: ['We meet twice a week after lessons.', 'I water the plants and take photos of them, and Ola plants new vegetables.', 'We have already grown some delicious tomatoes.']},
    {n: 'Co ciekawego się wydarzyło', k: KC, z: ['Last Thursday something unusual happened.', 'When I was watering the flowers, I noticed a small hedgehog under the bench.', 'It was sleeping in my hat, so I went home without it!']}]}};
  function ile(t) { var m = t.replace(/[–—]/g, ' ').match(/[^\s.,!?;:()"„”]+/g); return m ? m.length : 0; }
  KLOCKI.def('ang-email', {
    opis: 'E-mail albo wpis na blogu składany z trzech podpunktów: każdy trzeba wspomnieć i rozwinąć; licznik wyrazów 50–120, także dla własnego tekstu.',
    domyslne: {f: 'mail'},
    html: function (host, opc) {
      host.innerHTML = '<div class="ae-f" style="margin-bottom:6px"></div><div class="ae-s"></div><div class="ae-m" lang="en" style="' + RAMKA + ';font-size:16px"></div><div class="ae-w" aria-live="polite" style="' + RAMKA + '"></div><label style="display:block;margin-top:14px;font-weight:700">Twój tekst: wpisz lub wklej, licznik policzy wyrazy<textarea class="ae-t" rows="6" lang="en" spellcheck="false" style="display:block;box-sizing:border-box;width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1px solid var(--border,#cbd5e1);background:var(--surface,#fff);color:var(--text);font:16px/1.5 system-ui,sans-serif"></textarea></label><div class="ae-l" aria-live="polite" style="margin-top:6px;font-size:15px"></div>';
      var q = function (z) { return host.querySelector('.ae-' + z); }, st = [1, 0, 0], ok = false, f = FO[opc.f] ? opc.f : 'mail', cs = [];
      Object.keys(FO).forEach(function (z) { var c = KLOCKI.ui.chip(FO[z].n, z === f, function () { f = z; cs.forEach(function (d) { KLOCKI.ui.zaznacz(d[0], d[1] === f); }); rys(); }); cs.push([c, z]); q('f').appendChild(c); });
      function ocena(n) { return n < 50 ? 'za krótko: minimum to 50' : n > 120 ? 'za długo: maksimum to 120' : 'mieści się w granicach 50–120'; }
      EM.forEach(function (e, i) { q('s').appendChild(KLOCKI.ui.suwak('Podpunkt ' + (i + 1), 0, 3, 1, st[i], function (v, el) { st[i] = v; el.textContent = v + (v === 1 ? ' zdanie' : v ? ' zdania' : ' zdań'); if (ok) rys(); })); });
      function rys() {
        var B = FO[f], EM = B.e, KON = B.k, t = EM.map(function (e, i) { return e.z.slice(0, st[i]).join(' '); }), n = ile(t.join(' ') + ' ' + KON);
        q('m').innerHTML = '<div style="color:' + TS + '">' + B.p + ' <span lang="pl" style="font-size:13px">(początek podany w zadaniu, nie liczy się)</span></div>' + t.map(function (x, i) { return x ? '<p style="margin:6px 0;padding-left:9px;border-left:4px solid ' + EM[i].k + '">' + x + '</p>' : ''; }).join('') + '<p style="margin:6px 0">' + KON + '</p>' + (B.z ? '<div>' + B.z + '</div>' : '');
        q('w').innerHTML = EM.map(function (e, i) { return '<div><b style="color:' + e.k + '">' + (i + 1) + '. ' + e.n + ':</b> ' + (st[i] === 0 ? '<b style="color:var(--c-error,#b83a45)">pominięte ✗</b>' : st[i] === 1 ? 'tylko wspomniane, dodaj szczegół' : '<b style="color:var(--c-basic,#2e7d4f)">rozwinięte ✓</b>') + '</div>'; }).join('') + '<div style="margin-top:6px"><b>' + n + ' wyrazów</b>, ' + ocena(n) + '.</div><div style="margin-top:6px;font-size:14.5px">' + B.w + '</div>';
      }
      q('t').addEventListener('input', function () { var n = ile(this.value); q('l').innerHTML = n ? '<b>' + n + ' wyrazów</b>, ' + ocena(n) + '. Tekst zostaje tylko na tym ekranie, nie jest zapisywany.' : ''; });
      ok = true; rys();
    }
  });
  function tresc(o, z) { return o === 3 ? z + 1 : o === 2 ? (z === 2 ? 2 : 1) : o === 1 ? z : 0; }   // odniesione, rozwinięte → punkty (informator CKE)
  KLOCKI.def('ang-punkty', {
    opis: 'Punkty za treść wypowiedzi pisemnej według tabeli CKE: każdy podpunkt pominięty, wspomniany albo rozwinięty; skutki dla pozostałych kryteriów i zasada 40 wyrazów.',
    domyslne: {},
    html: function (host) {
      host.innerHTML = '<div class="ap-s"></div><div class="ap-g"></div><div class="ap-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var q = function (z) { return host.querySelector('.ap-' + z); }, st = [2, 1, 0], n = 80, ok = false, NA = ['pominięty', 'wspomniany', 'rozwinięty'];
      st.forEach(function (w, i) { q('s').appendChild(KLOCKI.ui.suwak('Podpunkt ' + (i + 1), 0, 2, 1, w, function (v, e) { st[i] = v; e.textContent = NA[v]; if (ok) rys(); })); });
      q('s').appendChild(KLOCKI.ui.suwak('Wyrazy', 20, 140, 5, n, function (v, e) { n = v; e.textContent = String(v); if (ok) rys(); }));
      function rys() {
        var o = st.filter(function (v) { return v > 0; }).length, z = st.filter(function (v) { return v > 1; }).length, t = tresc(o, z), mx = t === 0 || n < 40 ? 0 : t === 1 ? 1 : 2, K = [['Treść', t, 4, KA], ['Spójność', mx, 2, KB], ['Zakres języka', mx, 2, KB], ['Poprawność', mx, 2, KB]];
        q('g').innerHTML = K.map(function (k) { var c = ''; for (var i = 0; i < k[2]; i++) c += '<span style="display:inline-block;width:26px;height:22px;margin-right:4px;border-radius:5px;border:2px solid ' + k[3] + ';background:' + (i < k[1] ? k[3] : 'transparent') + '"></span>'; return '<div style="display:flex;align-items:center;gap:10px;margin:7px 0"><span style="width:118px;font-size:15px">' + k[0] + '</span><span>' + c + '</span><b>' + (k[0] === 'Treść' ? k[1] : 'do ' + k[1]) + '</b></div>'; }).join('');
        q('w').innerHTML = '<div>Odniesione podpunkty: <b>' + o + '</b>, w tym rozwinięte: <b>' + z + '</b>. Za treść <b>' + t + ' z 4</b>.</div><div>Razem można dostać najwyżej <b>' + (t + 3 * mx) + ' z 10</b> punktów.</div>' + (t === 0 ? '<div style="color:var(--c-error,#b83a45)">Zero za treść oznacza zero za całą pracę.</div>' : n < 40 ? '<div style="color:var(--c-error,#b83a45)">Mniej niż 40 wyrazów: oceniana jest tylko treść.</div>' : t === 1 ? '<div style="color:var(--c-error,#b83a45)">Przy 1 punkcie za treść pozostałe kryteria też dają najwyżej po 1.</div>' : n < 50 ? '<div>Za krótko: polecenie wymaga co najmniej 50 wyrazów.</div>' : n > 120 ? '<div>Za długo: polecenie mówi o 120 wyrazach. Dłuższy tekst to też więcej okazji do błędów.</div>' : '');
      }
      ok = true; rys();
    }
  });
  /* [podpunkt 1–3 albo 0 = łącznik/zakończenie, tekst, 1 = nowe w tej wersji] */
  var WE = {
    mail: {q: 'E-mail do Sama: opiekujesz się psem sąsiadki. 1) Wyjaśnij dlaczego. 2) Opisz wasze spacery. 3) Napisz, jaki mieliście kłopot i jak go rozwiązałeś.', p: 'Hi Sam,<br>I’ve got some news!', z: 'Bye,<br>XYZ', w: [
      {n: 'Wersja słaba', o: 3, r: 0, t: [[1, 'I look after my neighbour’s dog because she is ill.'], [2, 'We go for walks every day. It is very, very nice and I like it very much.'], [3, 'Yesterday we had a problem. The dog ran away. It was very bad!'], [0, 'How are you? Write back soon!']], k: 'Wszystkie podpunkty są, ale żaden nie jest rozwinięty. „Very nice” i „very bad” niczego nie dodają. Nie wiadomo też, jak skończył się kłopot.'},
      {n: 'Wersja średnia', o: 3, r: 2, t: [[1, 'I look after my neighbour’s dog because she'], [1, 'broke her leg and can’t walk. His name is Bruno and he’s only one year old.', 1], [2, 'We go for walks every day.'], [3, 'Yesterday we had a problem.'], [3, 'Bruno saw a cat and ran away. I looked for him for an hour and I was really scared. In the end I found him in front of his house!', 1], [0, 'How are you? Write back soon!']], k: 'Podpunkty 1 i 3 są rozwinięte: jest powód ze szczegółem i cała historia z zakończeniem. Drugi podpunkt to nadal jedno zdanie.'},
      {n: 'Wersja pełna', o: 3, r: 3, t: [[1, 'I look after my neighbour’s dog because she broke her leg and can’t walk. His name is Bruno and he’s only one year old.'], [2, 'We go for walks every day'], [2, 'after school. Bruno loves swimming in the lake, so I always take a big towel with me.', 1], [3, 'Yesterday we had a problem. Bruno saw a cat and ran away. I looked for him for an hour and I was really scared.'], [3, 'Luckily,', 1], [3, 'I found him in front of his house!'], [0, 'Would you like to have a dog?', 1], [0, 'Write back soon!']], k: 'Jedno zdanie o jeziorze i ręczniku wystarczyło, żeby rozwinąć drugi podpunkt. „Luckily” i pytanie do Sama poprawiają spójność.'}]},
    blog: {q: 'Wpis na blogu: brałeś udział w konkursie. 1) Napisz, co to był za konkurs i dlaczego się zgłosiłeś. 2) Opisz jego przebieg. 3) Napisz, czego Cię nauczył.', p: 'Hi everyone! I took part in a competition last weekend.', z: '', w: [
      {n: 'Wersja słaba', o: 3, r: 0, t: [[1, 'It was a baking competition.'], [2, 'There were ten people. It was very nice and I was very happy.'], [3, 'I learnt a lot.'], [0, 'Bye!']], k: 'Tekst jest krótszy niż 40 wyrazów, więc oceniana jest tylko treść. Podpunkty są ledwie wspomniane, a powód zgłoszenia zginął.'},
      {n: 'Wersja średnia', o: 2, r: 2, t: [[1, 'It was a baking competition'], [1, 'in our town. I entered it because my sister told me that my chocolate cake was the best in the world.', 1], [2, 'There were ten people'], [2, 'in a huge kitchen and we had only two hours. My oven was too hot, so the cake was black on one side. I covered it with cream and strawberries and nobody noticed!', 1], [0, 'Have you ever been in a competition? Tell me in the comments!', 1]], k: 'Ładna historia, ale trzeci podpunkt został pominięty. Dwa podpunkty, nawet świetnie rozwinięte, to najwyżej 2 punkty za treść.'},
      {n: 'Wersja pełna', o: 3, r: 3, t: [[1, 'It was a baking competition in our town. I entered it because my sister told me that my chocolate cake was the best in the world.'], [2, 'There were ten people in a huge kitchen and we had only two hours. My oven was too hot, so the cake was black on one side. I covered it with cream and strawberries and nobody noticed!'], [3, 'I didn’t win, but I learnt something important. When something goes wrong, you shouldn’t panic. You should look for another idea.', 1], [0, 'Have you ever been in a competition? Tell me in the comments!']], k: 'Trzy zdania o tym, czego nauczył konkurs, podniosły treść z 2 do 4 punktów. Reszta tekstu się nie zmieniła.'}]}
  };
  KLOCKI.def('ang-wersje', {
    opis: 'Ten sam temat w trzech wersjach: słaba, średnia i pełna; kolory podpunktów, podkreślone dopiski, liczba wyrazów i punkty za treść według CKE.',
    domyslne: {f: 'mail'},
    html: function (host, opc) {
      var W = WE[opc.f] || WE.mail, i = 0, KO = ['var(--text)', KA, KB, KC];
      host.innerHTML = '<p style="margin:0 0 8px;font-weight:600">' + W.q + '</p><div class="aw-t" style="margin-bottom:6px"></div><div class="aw-m" lang="en" style="' + RAMKA + ';font-size:16px"></div><div class="aw-w" aria-live="polite" style="' + RAMKA + '"></div>';
      var q = function (z) { return host.querySelector('.aw-' + z); }, cs = W.w.map(function (v, n) { var c = KLOCKI.ui.chip(v.n, n === 0, function () { i = n; cs.forEach(function (d, m) { KLOCKI.ui.zaznacz(d, m === n); }); rys(); }); q('t').appendChild(c); return c; });
      function rys() {
        var V = W.w[i], n = ile(V.t.map(function (x) { return x[1]; }).join(' ')), t = tresc(V.o, V.r), mx = n < 40 ? 0 : t === 1 ? 1 : 2, ak = [0, 1, 2, 3].map(function (g) { return V.t.filter(function (x) { return x[0] === g; }); });
        q('m').innerHTML = '<div style="color:' + TS + '">' + W.p + '</div>' + [1, 2, 3, 0].map(function (g) { return ak[g].length ? '<p style="margin:7px 0;padding-left:9px;border-left:4px solid ' + (g ? KO[g] : 'transparent') + '">' + (g ? '<b style="color:' + KO[g] + '">' + g + '</b> ' : '') + ak[g].map(function (x) { return x[2] ? '<mark style="background:color-mix(in srgb,' + (g ? KO[g] : 'var(--c-basic,#2e7d4f)') + ' 20%,transparent);color:inherit;border-radius:4px;padding:1px 3px">' + x[1] + '</mark>' : x[1]; }).join(' ') + '</p>' : g ? '<p style="margin:7px 0;padding-left:9px;border-left:4px dashed var(--c-error,#b83a45);color:var(--c-error,#b83a45)" lang="pl"><b>' + g + '</b> pominięty</p>' : ''; }).join('') + (W.z ? '<div>' + W.z + '</div>' : '');
        q('w').innerHTML = '<div><b>Treść: ' + t + ' z 4</b> (podpunkty: ' + V.o + ', rozwinięte: ' + V.r + '). Wyrazów: ' + n + '.</div><div>Najwyższy możliwy wynik: <b>' + (t + 3 * mx) + ' z 10</b>.</div><div style="margin-top:6px">' + V.k + '</div>' + (i ? '<div style="font-size:14px;margin-top:6px">Tło zaznacza to, co dopisano w tej wersji.</div>' : '');
      }
      rys();
    }
  });
  KLOCKI.angE8 = {TR: TR, tresc: tresc, WE: WE, ile: ile};   // do testów
})();
