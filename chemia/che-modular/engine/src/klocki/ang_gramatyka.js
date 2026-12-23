/* Angielski, gramatyka E8:
   ang-bierna   zdanie czynne → bierne: czas × rzecz × wykonawca, kolorowe części
   ang-warunki  zdanie warunkowe z dwóch części: typ 0, I (E8) i II (rozszerzenie), zamiana kolejności i przecinek
   ang-wybor {t="bierna"|"bycbierna"|"warunki"|"gdy"|"przedimki"|"dzwiek"|"czas"|"okres"|"miejsce"|"porownania"|"ile"|"zaimki"|"zwrotne"|"ktos"|"jest"|"ilosc"|"wzgledne"|"opuscic"|"mnoga"|"apostrof"|"jakijak"|"hardly"}  luka, trzy odpowiedzi, wyjaśnienie — silnik do kolejnych lekcji (dopisz zestaw w Q) */
(function () {
  var OK = '#15803d', ZL = '#b3261e', NIEB = '#1d4ed8', POM = '#b45309', FIO = '#6d28d9', RAMKA = 'padding:10px 12px;border:1px solid var(--border,#cfd6dd);border-radius:10px;background:var(--soft,#f4f7f9);line-height:1.6';
  function kl(w, k) { return '<span style="display:inline-block;margin:3px 4px 3px 0;padding:4px 9px;border-radius:8px;font-weight:700;color:#fff;background:' + k + '">' + w + '</span> '; }
  function rzad(w, O, v, f) { var ch = O.map(function (o) { var c = KLOCKI.ui.chip(o[1], o[0] === v, function () { ch.forEach(function (d, j) { KLOCKI.ui.zaznacz(d, O[j][0] === o[0]); }); f(o[0]); }); w.appendChild(c); return c; }); }

  var CZ = {pr: ['Present Simple', 'every day', ['is', 'are'], 'teraz lub zwykle: is / are'], pa: ['Past Simple', 'yesterday', ['was', 'were'], 'przeszłość: was / were'], fu: ['Future Simple', 'tomorrow', ['will be', 'will be'], 'przyszłość: will be, bez zmian dla liczby']};
  var RZ = [
    {n: 'jedna rzecz', o: 'the bread', p: 0, k: 'the baker', v: ['makes', 'made', 'will make'], t: 'made', pl: ['Chleb jest robiony', 'Chleb został zrobiony', 'Chleb zostanie zrobiony'], w: 'przez piekarza'},
    {n: 'kilka rzeczy', o: 'the letters', p: 1, k: 'Mr Brown', v: ['writes', 'wrote', 'will write'], t: 'written', pl: ['Listy są pisane', 'Listy zostały napisane', 'Listy zostaną napisane'], w: 'przez pana Browna'},
    {n: 'coś, czego nie da się policzyć', o: 'the water', p: 0, k: 'Kate', v: ['checks', 'checked', 'will check'], t: 'checked', pl: ['Woda jest sprawdzana', 'Woda została sprawdzona', 'Woda zostanie sprawdzona'], w: 'przez Kate'}];
  function duza(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  KLOCKI.def('ang-bierna', {
    opis: 'Zamiana zdania czynnego na bierne: czas, liczba i wykonawca.', domyslne: {},
    html: function (host) {
      var c = 'pa', r = 0, by = 0; host.innerHTML = '<div class="a"></div><div class="r" style="margin:4px 0"></div><div class="y"></div><div class="z" lang="en" style="' + RAMKA + ';margin:10px 0;font-size:16.5px"></div><div class="w" aria-live="polite" style="line-height:1.6"></div>';
      function q(x) { return host.querySelector('.' + x); }
      rzad(q('a'), Object.keys(CZ).map(function (k) { return [k, CZ[k][0]]; }), c, function (v) { c = v; rys(); }); rzad(q('r'), RZ.map(function (x, i) { return [i, x.n]; }), r, function (v) { r = v; rys(); }); rzad(q('y'), [[0, 'bez wykonawcy'], [1, 'z „by”']], by, function (v) { by = v; rys(); });
      function rys() {
        var C = CZ[c], R = RZ[r], i = ['pr', 'pa', 'fu'].indexOf(c);
        q('z').innerHTML = '<small lang="pl" style="color:var(--text-soft,#51606e)">strona czynna</small><div>' + kl(duza(R.k), FIO) + kl(R.v[i], '#475569') + kl(R.o, NIEB) + C[1] + '.</div><div aria-hidden="true" style="font-size:20px;line-height:1.2">↓</div><small lang="pl" style="color:var(--text-soft,#51606e)">strona bierna</small><div>' + kl(duza(R.o), NIEB) + kl(C[2][R.p], POM) + kl(R.t, OK) + (by ? kl('by ' + R.k, FIO) : '') + C[1] + '.</div>';
        q('w').innerHTML = '<div><b>' + R.pl[i] + (by ? ' ' + R.w : '') + '.</b></div><div><b style="color:' + NIEB + '">Rzecz</b> idzie na początek. <b style="color:' + POM + '">be</b> mówi o czasie: ' + C[3] + '. <b style="color:' + OK + '">III forma</b> się nie zmienia.</div>';
      }
      rys();
    }
  });

  var W = {
    '0': {n: 'typ 0: zawsze', w: 'if + Present Simple, Present Simple', z: [['you heat ice', 'it melts', 'Jeśli podgrzejesz lód, topi się.'], ['I don’t sleep well', 'I am tired', 'Kiedy źle śpię, jestem zmęczony.']], u: 'Tak jest za każdym razem. Zamiast if można wstawić when.'},
    '1': {n: 'typ I: możliwe', w: 'if + Present Simple, will + forma podstawowa', z: [['it rains tomorrow', 'we will stay at home', 'Jeśli jutro będzie padać, zostaniemy w domu.'], ['you don’t hurry', 'you will miss the bus', 'Jeśli się nie pospieszysz, spóźnisz się na autobus.']], u: 'Mówisz o przyszłości, ale po if stoi Present Simple. Will jest tylko w drugiej części.'},
    '2': {n: 'typ II: wyobrażone', w: 'if + Past Simple, would + forma podstawowa', z: [['I had a boat', 'I would sail to Sweden', 'Gdybym miał łódź, popłynąłbym do Szwecji.'], ['I were you', 'I would tell her', 'Na twoim miejscu powiedziałbym jej.']], u: 'Tak nie jest, tylko sobie wyobrażasz. Tego typu nie ma na liście egzaminu ósmoklasisty.'}};
  KLOCKI.def('ang-warunki', {
    opis: 'Zdanie warunkowe z dwóch części: typ, przykład, kolejność i przecinek.', domyslne: {},
    html: function (host) {
      var t = '1', p = 0, od = false; host.innerHTML = '<div class="a"></div><div class="z" lang="en" style="' + RAMKA + ';margin:10px 0;font-size:16.5px"></div><div class="b"></div><div class="w" aria-live="polite" style="line-height:1.6;margin-top:8px"></div>';
      function q(x) { return host.querySelector('.' + x); }
      rzad(q('a'), ['0', '1', '2'].map(function (k) { return [k, W[k].n]; }), t, function (v) { t = v; rys(); });
      [['Zamień kolejność', function () { od = !od; rys(); }], ['Inny przykład', function () { p = 1 - p; rys(); }]].forEach(function (x) { var b = KLOCKI.ui.btn(x[0], x[1]); b.style.minHeight = '44px'; q('b').appendChild(b); });
      function rys() {
        var X = W[t], z = X.z[p], I = z[0].charAt(0) === 'I' ? z[0] : z[0], sk = z[1], prz = '<b style="color:' + ZL + ';font-size:26px;line-height:1">,</b> ';
        q('z').innerHTML = od ? kl(duza(sk), OK) + kl('if ' + I, NIEB) + '.' : kl('If ' + I, NIEB) + prz + kl(sk, OK) + '.';
        q('w').innerHTML = '<div><b>' + z[2] + '</b></div><div><b>Wzór:</b> <span lang="en">' + X.w + '</span></div><div>' + X.u + '</div><div>' + (od ? 'Skutek jest pierwszy: <b>bez przecinka</b>.' : 'Zdanie zaczyna się od if: <b>przecinek</b> między częściami.') + '</div>';
      }
      rys();
    }
  });

  /* [zdanie z ___, [odpowiedzi], indeks dobrej, wyjaśnienie] */
  var Q = {
    porownania: {pyt: 'Wybierz poprawną formę.', z: [
      ['My brother is ___ than me.', ['more tall', 'taller', 'tallest'], 1, 'Krótkie słowo i than: taller.'],
      ['This is ___ film I’ve ever seen.', ['the worst', 'the worse', 'the most bad'], 0, 'Najgorszy ze wszystkich: bad, worse, the worst.'],
      ['Maths is ___ than history for me.', ['more easy', 'easyer', 'easier'], 2, 'Spółgłoska + y: y zmienia się w i. Easier.'],
      ['The blue jacket is as ___ as the black one.', ['expensive', 'more expensive', 'expensiver'], 0, 'Między as i as stoi zwykła forma.'],
      ['Today is ___ day of the year.', ['hotter', 'the hotest', 'the hottest'], 2, 'Jedna krótka samogłoska: podwójne t. I przedimek the.'],
      ['Your phone is ___ than mine.', ['much better', 'more better', 'very better'], 0, 'Dużo lepszy: much better. Better to już stopień wyższy, więc bez more i bez very.']]},
    ile: {pyt: 'Too, enough, so czy such?', z: [
      ['I can’t buy this bike. It’s ___ expensive.', ['enough', 'too', 'such'], 1, 'Za drogi, przez to nie mogę go kupić: too.'],
      ['He’s only twelve. He isn’t ___ to drive.', ['old enough', 'enough old', 'too old'], 0, 'Enough stoi po przymiotniku: old enough, wystarczająco dorosły.'],
      ['We’ve got ___ chairs for everybody.', ['enough of', 'too', 'enough'], 2, 'Przed rzeczownikiem: enough chairs.'],
      ['It was ___ a funny story!', ['so', 'such', 'how'], 1, 'Dalej jest rzeczownik (story): such a.'],
      ['Your dog is ___ cute!', ['so', 'such', 'what'], 0, 'Sam przymiotnik: so cute.'],
      ['___ a beautiful view!', ['How', 'So', 'What'], 2, 'Okrzyk z rzeczownikiem (view): What a …!']]},
    zaimki: {pyt: 'Który zaimek?', z: [
      ['Can you help ___, please?', ['we', 'our', 'us'], 2, 'Pomóc komu? Nam. Po czasowniku: us.'],
      ['This isn’t my bag. ___ is black.', ['Mine', 'My', 'Me'], 0, 'Moja, bez rzeczownika: mine.'],
      ['The cat is washing ___ paws.', ['it’s', 'its', 'itself'], 1, 'Jego łapy: its bez apostrofu. It’s znaczy it is.'],
      ['Between you and ___, I don’t like this song.', ['me', 'I', 'my'], 0, 'Po przyimku (between) zawsze me.'],
      ['Is that jacket ___?', ['her', 'she', 'hers'], 2, 'Dalej nie ma rzeczownika: hers.'],
      ['Anna and ___ are in the same class.', ['me', 'I', 'mine'], 1, 'Kto jest w klasie? Usuń Annę i sprawdź: I am in the class.'],
      ['These shoes are too small. Have you got bigger ___?', ['ones', 'one', 'them'], 0, 'Zastępuje shoes, czyli liczbę mnogą: ones.']]},
    zwrotne: {pyt: 'Kto na kogo działa?', z: [
      ['Be careful! You’ll hurt ___.', ['you', 'yourself', 'yours'], 1, 'Ty zranisz siebie: yourself.'],
      ['We enjoyed ___ at the party.', ['us', 'each other', 'ourselves'], 2, 'Enjoy ourselves: dobrze się bawić.'],
      ['Tom and Ola text ___ every day.', ['each other', 'themselves', 'them'], 0, 'On pisze do niej, a ona do niego: each other.'],
      ['I ___ at seven every morning.', ['get up myself', 'get me up', 'get up'], 2, 'Polskie „wstaję” i tu nie ma zaimka: get up.'],
      ['Did your brother make this cake ___?', ['himself', 'hisself', 'him'], 0, 'Sam, bez pomocy: himself.'],
      ['Children, help ___ to some juice.', ['yourself', 'yourselves', 'you'], 1, 'Do kilku osób: yourselves. Help yourself znaczy „poczęstuj się”.']]},
    ktos: {pyt: 'Some-, any-, no- czy every-?', z: [
      ['There’s ___ at the door. Can you open it?', ['anyone', 'someone', 'no one'], 1, 'Ktoś jest, zdanie twierdzące: someone.'],
      ['I’m bored. I haven’t got ___ to do.', ['nothing', 'something', 'anything'], 2, 'Jest już haven’t, więc anything. Drugie przeczenie byłoby błędem.'],
      ['The room was empty. ___ was there.', ['Nobody', 'Anybody', 'Somebody'], 0, 'Nobody samo przeczy, dlatego czasownik jest twierdzący: was.'],
      ['___ in my class has a phone.', ['All', 'Everyone', 'Every'], 1, 'Każdy: everyone, a czasownik w liczbie pojedynczej (has).'],
      ['Have you seen my glasses ___?', ['anywhere', 'nowhere', 'everywhere is'], 0, 'Pytanie: anywhere, gdziekolwiek.']]},
    jest: {pyt: 'Is, are, a może it?', z: [
      ['There ___ two cinemas in my town.', ['is', 'are', 'have'], 1, 'Dwa kina, liczba mnoga: are.'],
      ['There ___ some milk in the glass.', ['is', 'are', 'has'], 0, 'Mleko jest niepoliczalne: is, nawet z some.'],
      ['___ there a park near your house?', ['Are', 'Does', 'Is'], 2, 'Pytanie: czasownik wskakuje przed there. Jeden park: Is.'],
      ['There ___ a lot of people at the concert yesterday.', ['was', 'were', 'are'], 1, 'Yesterday i people (liczba mnoga): were.'],
      ['Look at that house. ___ very old.', ['It’s', 'There’s', 'There are'], 0, 'O domu już mówisz, teraz go opisujesz: it’s. There is dopiero go przedstawia.'],
      ['There ___ a school trip next month.', ['will have', 'will be', 'is be'], 1, 'Przyszłość: there will be.']]},
    ilosc: {pyt: 'Które słowo ilości?', z: [
      ['We haven’t got ___ bread. Can you buy some?', ['some', 'any', 'no'], 1, 'Przeczenie: any. No byłoby drugim przeczeniem.'],
      ['How ___ sugar do you need?', ['many', 'few', 'much'], 2, 'Cukier jest niepoliczalny: much.'],
      ['How ___ eggs do we need?', ['many', 'much', 'any'], 0, 'Jajka policzysz: many.'],
      ['Would you like ___ tea?', ['any', 'a few', 'some'], 2, 'To propozycja, a nie zwykłe pytanie: some.'],
      ['There are only ___ seats left.', ['a little', 'a few', 'much'], 1, 'Miejsca policzysz: a few, kilka.'],
      ['There’s ___ time. We must go now!', ['no', 'any', 'many'], 0, 'Is jest twierdzące, więc przeczy samo no: nie ma czasu.'],
      ['She’s got ___ friends.', ['much', 'a lot of', 'a lot'], 1, 'Przed rzeczownikiem a lot potrzebuje of.']]},
    wzgledne: {pyt: 'Które słowo łączy?', z: [
      ['The man ___ lives next door is a pilot.', ['which', 'who', 'where'], 1, 'Człowiek: who (albo that).'],
      ['This is the hotel ___ we stayed last year.', ['which', 'who', 'where'], 2, 'Zatrzymaliśmy się tam: where. Po we stayed nie brakuje rzeczy, tylko miejsca.'],
      ['This is the hotel ___ my uncle built.', ['which', 'where', 'whose'], 0, 'Wujek zbudował co? Hotel. Brakuje rzeczy: which albo that.'],
      ['I’ve got a friend ___ dad is a chef.', ['who', 'whose', 'which'], 1, 'Czyj tata? Tata tej osoby: whose.'],
      ['The film ___ we saw yesterday was great.', ['that', 'who', 'where'], 0, 'Film to rzecz: that albo which.'],
      ['My brother, ___ is only six, can already swim.', ['that', 'which', 'who'], 2, 'Osoba i przecinek: who. Po przecinku nie stawiaj that.']]},
    opuscic: {pyt: 'Czy słowo łączące można opuścić?', z: [
      ['The book that I’m reading is funny.', ['można', 'nie można'], 0, 'Po that stoi nowa osoba (I), więc: The book I’m reading is funny.'],
      ['The dog that bit me was small.', ['można', 'nie można'], 1, 'Po that od razu stoi czasownik (bit). Bez that nie wiadomo, kto gryzie.'],
      ['The people who we met were friendly.', ['można', 'nie można'], 0, 'Dalej jest we: The people we met were friendly.'],
      ['The teacher who helped me is retired.', ['można', 'nie można'], 1, 'Od razu czasownik (helped): who jest potrzebne.']]},
    mnoga: {pyt: 'Wybierz poprawną formę.', z: [
      ['Two ___ are waiting outside.', ['womans', 'women', 'womens'], 1, 'Woman, women. Nieregularne, bez s.'],
      ['We visited three ___ last summer.', ['cities', 'citys', 'cityes'], 0, 'Spółgłoska + y: -ies.'],
      ['I brush my ___ twice a day.', ['tooths', 'teeths', 'teeth'], 2, 'Tooth, teeth: zmienia się środek.'],
      ['The news ___ good!', ['are', 'is', 'were'], 1, 'News ma s na końcu, ale to liczba pojedyncza: is.'],
      ['Where ___ my trousers?', ['is', 'are', 'was'], 1, 'Trousers to zawsze liczba mnoga, tak jak polskie „spodnie”.'],
      ['Put the ___ on the table, please.', ['knives', 'knifes', 'knive'], 0, 'Knife, knives: fe zmienia się w -ves.'],
      ['Can you give me some ___?', ['advices', 'an advice', 'advice'], 2, 'Advice jest niepoliczalne: bez -s i bez an.']]},
    apostrof: {pyt: 'Gdzie apostrof?', z: [
      ['This is my ___ bike. (jedna siostra)', ['sisters', 'sister’s', 'sisters’'], 1, 'Jedna właścicielka: ’s.'],
      ['My ___ house is near the forest. (oboje dziadków)', ['grandparents’', 'grandparent’s', 'grandparents'], 0, 'Dwie osoby, s już jest: sam apostrof na końcu.'],
      ['The ___ room is upstairs.', ['childrens’', 'childrens', 'children’s'], 2, 'Children nie ma s na końcu, więc ’s.'],
      ['I’ve got two ___.', ['cat’s', 'cats', 'cats’'], 1, 'To zwykła liczba mnoga. Nic do nikogo nie należy, więc bez apostrofu.'],
      ['___ dog is very old. (pies Toma i Ani, wspólny)', ['Tom and Ania’s', 'Tom’s and Ania', 'Tom and Anias'], 0, 'Wspólna rzecz: jeden apostrof, po ostatnim imieniu.']]},
    jakijak: {pyt: 'Jaki czy jak?', z: [
      ['She sings ___.', ['beautiful', 'beautifully', 'beauty'], 1, 'Jak śpiewa? Pięknie: -ly.'],
      ['He’s a ___ driver.', ['carefully', 'care', 'careful'], 2, 'Jaki kierowca? Ostrożny: przymiotnik przed rzeczownikiem.'],
      ['My brother speaks English very ___.', ['well', 'good', 'goodly'], 0, 'Jak mówi? Dobrze: good, well.'],
      ['This soup smells ___.', ['deliciously', 'delicious', 'deliciousness'], 1, 'Zupa jest pyszna. Po smell, look, taste, sound, feel stoi przymiotnik.'],
      ['Usain Bolt ran very ___.', ['fastly', 'quick', 'fast'], 2, 'Fast ma jedną formę. Słowa „fastly” nie ma.'],
      ['Tom answered the question ___.', ['correct', 'correctly', 'correcting'], 1, 'Jak odpowiedział? Poprawnie: -ly.'],
      ['Ola speaks more ___ than her brother.', ['quietly', 'quiet', 'quieter'], 0, 'Jak mówi? Ciszej. Przysłówek na -ly stopniuje się przez more.']]},
    hardly: {pyt: 'Hard, hardly, late, lately?', z: [
      ['She works very ___ to pass the exam.', ['hardly', 'hard', 'harder'], 1, 'Ciężko pracuje: hard.'],
      ['Speak up! I can ___ hear you.', ['hard', 'lately', 'hardly'], 2, 'Ledwo cię słyszę: hardly.'],
      ['The bus came twenty minutes ___.', ['late', 'lately', 'later than'], 0, 'Spóźniony: late.'],
      ['Have you seen any good films ___?', ['late', 'lately', 'hardly'], 1, 'Ostatnio: lately.'],
      ['He ___ ever eats meat.', ['hard', 'never', 'hardly'], 2, 'Hardly ever: prawie nigdy.']]},
    bycbierna: {pyt: 'Czynna czy bierna?', z: [
      ['The museum ___ at ten every day.', ['opens', 'is opened by', 'was open'], 0, 'Muzeum „otwiera się” o dziesiątej. Zwykłe Present Simple, tak mówimy o godzinach otwarcia.'],
      ['This photo ___ by my grandfather in 1975.', ['took', 'was taken', 'is taken'], 1, 'Zdjęcie samo niczego nie zrobiło. By i rok 1975: was + III forma.'],
      ['My sister ___ this photo in 2019.', ['was taken', 'took', 'is took'], 1, 'Siostra robi zdjęcie, czyli jest wykonawcą. Strona czynna.'],
      ['Rice ___ in many Asian countries.', ['is eaten', 'eats', 'is eating'], 0, 'Ryż jest jedzony. „Rice eats” znaczyłoby, że ryż je.'],
      ['The winner ___ a new bike next Friday.', ['will be got', 'will get', 'is got'], 1, 'Zwycięzca dostanie rower. On jest podmiotem i to on „dostaje”: strona czynna.'],
      ['The new school ___ next year.', ['will build', 'will be built', 'builds'], 1, 'Szkoła zostanie zbudowana: will be + III forma.']]},
    bierna: {pyt: 'Wybierz poprawną formę.', z: [
      ['These cars ___ in Japan.', ['is made', 'are made', 'are make'], 1, 'Cars to liczba mnoga: are. Potem III forma: made.'],
      ['The window ___ last night.', ['was broken', 'was broke', 'is broken'], 0, 'Last night: was. III forma od break to broken, nie broke.'],
      ['The results ___ tomorrow.', ['will announce', 'will be announced', 'are announce'], 1, 'Przyszłość: will + be + III forma. Bez be wyniki same by coś ogłaszały.'],
      ['Where ___ this cheese produced?', ['does', 'is', 'has'], 1, 'W pytaniu be idzie przed podmiot: Is this cheese produced…?'],
      ['The letter ___ to me.', ['wasn’t sent', 'didn’t sent', 'wasn’t send'], 0, 'Przeczenie robi się przez be: wasn’t. Potem III forma: sent.'],
      ['“Harry Potter” was written ___ J.K. Rowling.', ['from', 'by', 'with'], 1, 'Wykonawcę wprowadza by. With mówi o narzędziu: written with a pen.']]},
    warunki: {pyt: 'Uzupełnij zdanie.', z: [
      ['If it ___ tomorrow, we’ll go to the lake.', ['will be sunny', 'is sunny', 'was sunny'], 1, 'Po if nie ma will, nawet gdy mowa o jutrze.'],
      ['If you mix blue and yellow, you ___ green.', ['get', 'will got', 'got'], 0, 'To fakt, zawsze tak wychodzi: typ 0.'],
      ['I ___ you if I finish early.', ['call', 'called', 'will call'], 2, 'Skutek w przyszłości: will + forma podstawowa. Stoi na początku, zasada się nie zmienia.'],
      ['If Tom ___ his homework, his mum will be angry.', ['doesn’t do', 'won’t do', 'don’t do'], 0, 'Tom to on: doesn’t. Won’t po if nie pasuje.'],
      ['What ___ if you lose your key?', ['do you will do', 'will you do', 'you will do'], 1, 'Pytanie tworzysz w części ze skutkiem: will + you + do.'],
      ['If you are cold, ___ the window.', ['will close', 'close', 'you closing'], 1, 'Skutkiem może być polecenie: zamknij okno.']]},
    przedimki: {pyt: 'a, an, the czy nic?', z: [
      ['My sister is ___ engineer.', ['a', 'an', 'nic'], 1, 'Zawód: zawsze a albo an. Engineer zaczyna się od samogłoski.'],
      ['Can you close ___ window? It’s cold.', ['a', 'the', 'nic'], 1, 'Oboje wiecie, które okno: to w tym pokoju.'],
      ['I love ___ music.', ['the', 'a', 'nic'], 2, 'Muzyka w ogóle, a nie jakaś konkretna.'],
      ['We saw ___ film yesterday. It was great.', ['a', 'the', 'an'], 0, 'Pierwszy raz o nim mówisz, rozmówca nie wie, który to film.'],
      ['Tom plays ___ football every Friday.', ['the', 'nic', 'a'], 1, 'Sporty bez przedimka.'],
      ['Ola plays ___ piano really well.', ['nic', 'a', 'the'], 2, 'Instrumenty z the.'],
      ['This is ___ best pizza in town!', ['a', 'the', 'nic'], 1, 'Stopień najwyższy: najlepsza jest tylko jedna, więc the.'],
      ['Let’s go ___ home.', ['nic', 'to the', 'the'], 0, 'Go home, bez to i bez the.']]},
    dzwiek: {pyt: 'a czy an? Powiedz na głos.', z: [
      ['It takes ___ hour.', ['a', 'an'], 1, 'H jest nieme, słyszysz „ałe”: samogłoska.'],
      ['He goes to ___ university in London.', ['a', 'an'], 0, 'Słyszysz „ju”: dźwięk j to spółgłoska.'],
      ['She has got ___ old bike.', ['a', 'an'], 1, 'Liczy się słowo zaraz po przedimku: old, a nie bike.'],
      ['We need ___ new umbrella.', ['a', 'an'], 0, 'Zaraz po przedimku stoi new. Bez niego byłoby: an umbrella.'],
      ['I had ___ egg for breakfast.', ['a', 'an'], 1, 'Egg zaczyna się od samogłoski.'],
      ['It was ___ European project.', ['a', 'an'], 0, 'European wymawiasz przez „ju”, tak jak university.']]},
    czas: {pyt: 'at, on, in czy nic?', z: [
      ['The lesson starts ___ half past eight.', ['on', 'at', 'in'], 1, 'Godzina to punkt: at.'],
      ['My birthday is ___ 3rd May.', ['in', 'at', 'on'], 2, 'Data to konkretny dzień: on. Sam miesiąc byłby z in.'],
      ['We go skiing ___ winter.', ['in', 'on', 'at'], 0, 'Pora roku to długi okres: in.'],
      ['What are you doing ___ next weekend?', ['on', 'at', 'nic'], 2, 'Przed next, last, this i every nie ma przyimka.'],
      ['I can’t sleep ___ night.', ['in', 'at', 'on'], 1, 'Wyjątek: in the morning, ale at night.'],
      ['We met ___ Friday evening.', ['on', 'in', 'at'], 0, 'Jest nazwa dnia, więc on, choć sam wieczór to in the evening.'],
      ['He was born ___ 2013.', ['at', 'on', 'in'], 2, 'Rok: in.']]},
    okres: {pyt: 'for, since, during, by czy until?', z: [
      ['I’ve known her ___ 2020.', ['for', 'since', 'during'], 1, 'Rok 2020 to początek: since.'],
      ['I’ve known her ___ six years.', ['for', 'since', 'during'], 0, 'Sześć lat to długość: for.'],
      ['My phone rang ___ the film.', ['for', 'by', 'during'], 2, 'W trakcie filmu: during i nazwa wydarzenia.'],
      ['The shop is open ___ 8 p.m.', ['by', 'until', 'since'], 1, 'Cały czas otwarty, aż do ósmej: until.'],
      ['Finish your project ___ Monday, please.', ['until', 'for', 'by'], 2, 'Najpóźniej w poniedziałek: by. To termin.']]},
    miejsce: {pyt: 'Który przyimek?', z: [
      ['There’s a spider ___ the wall!', ['in', 'on', 'at'], 1, 'Ściana to powierzchnia: on.'],
      ['Dad is ___ the car.', ['in', 'on', 'at'], 0, 'W aucie siedzisz jak w pudełku: in.'],
      ['I read a book ___ the bus.', ['in', 'at', 'on'], 2, 'Do autobusu, pociągu i samolotu się wsiada i można w nich chodzić: on.'],
      ['Let’s meet ___ the bus stop.', ['on', 'at', 'in'], 1, 'Przystanek jako punkt spotkania: at.'],
      ['My grandparents live ___ a small village.', ['in', 'at', 'on'], 0, 'Miejscowość ma granice: in.'],
      ['Our flat is ___ the third floor.', ['in', 'at', 'on'], 2, 'Piętro: on.'],
      ['The bank is ___ the school and the cinema.', ['next', 'between', 'behind of'], 1, 'Między dwiema rzeczami: between … and ….']]},
    gdy: {pyt: 'If czy when? A może unless?', z: [
      ['___ I get home today, I’ll cook dinner.', ['If', 'When', 'Unless'], 1, 'Na pewno wrócę do domu, pytanie tylko o której: when.'],
      ['___ I win the competition, I’ll buy a new phone.', ['If', 'When', 'Because'], 0, 'Nie wiadomo, czy wygram: if.'],
      ['We’ll be late ___ we take a taxi.', ['if', 'unless', 'when'], 1, 'Spóźnimy się, chyba że weźmiemy taksówkę. Unless znaczy „jeśli nie”.'],
      ['I’ll text you ___ the film finishes.', ['when', 'unless', 'if not'], 0, 'Film na pewno się skończy: when.']]}};
  KLOCKI.def('ang-wybor', {
    opis: 'Luka w zdaniu, trzy odpowiedzi i wyjaśnienie.', domyslne: {t: 'warunki'},
    html: function (host, opc) {
      var Z = Q[String(opc.t)] || Q.warunki, i = 0, dob = 0; host.innerHTML = '<div class="n" style="color:var(--text-soft,#51606e);font-size:14px"></div><div class="z" lang="en" style="' + RAMKA + ';margin:8px 0;font-size:17px"></div><div class="b" lang="en"></div><div class="w" aria-live="polite" style="margin-top:8px"></div>';
      function q(x) { return host.querySelector('.' + x); }
      function start() {
        var z = Z.z[i], os = i === Z.z.length - 1; q('n').textContent = Z.pyt + ' Zdanie ' + (i + 1) + ' z ' + Z.z.length; q('w').textContent = ''; q('w').style.cssText = 'margin-top:8px'; q('b').textContent = '';
        q('z').innerHTML = z[0].replace('___', '<span style="display:inline-block;min-width:80px;border-bottom:2px dotted ' + POM + '">&nbsp;</span>');
        z[1].forEach(function (o, j) {
          var b = KLOCKI.ui.btn(o, function () {
            var d = j === z[2]; if (d) dob++; q('z').innerHTML = z[1][z[2]] === 'nic' ? z[0].replace('___', '<b style="color:' + OK + '" title="bez wyrazu">–</b>') : z[0].replace('___', '<b style="color:' + OK + '">' + z[1][z[2]] + '</b>'); q('w').style.cssText = RAMKA + ';margin-top:8px;border-left:4px solid ' + (d ? OK : ZL);
            q('w').innerHTML = '<b style="color:' + (d ? OK : ZL) + '">' + (d ? 'Dobrze.' : 'Nie: ' + o + '.') + '</b> ' + z[3] + (os ? '<div><b>Trafione: ' + dob + ' z ' + Z.z.length + '.</b></div>' : ''); q('b').textContent = '';
            var n = KLOCKI.ui.btn(os ? 'Jeszcze raz' : 'Następne', function () { if (os) { i = 0; dob = 0; } else i++; start(); }); n.lang = 'pl'; n.style.minHeight = '44px'; q('b').appendChild(n);
          }); b.style.minHeight = '44px'; b.style.fontSize = '16px'; q('b').appendChild(b);
        });
      }
      start();
    }
  });
})();
