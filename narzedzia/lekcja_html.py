#!/usr/bin/env python3
"""md → HTML lekcji dowolnego przedmiotu, na wspólnym szablonie (szablon/).

Użycie:
  python3 narzedzia/lekcja_html.py -p pol polski/podstawy/POL.02.G03.przymiotnik.md [...]   [-o katalog]
  python3 narzedzia/lekcja_html.py -p bio biologia/bio/md/BIO.02.L010.dna_od_zera.md
Przedmioty (-p): che, bio, pol, ang, mat, oli — motyw w szablon/motywy/<p>.css. Domyślne wyjście: <katalog pliku>/../html/.
Wynik: jeden samodzielny plik HTML (style, skrypt i grafiki przedmiotu w środku) — działa offline i na telefonie.

Parser: wspólny z chemią (chemia/che-modular/tools/md2html.py — dialekt SZABLON_LEKCJI). Dodatki ponad chemię:
  @viz <id> {k="v"} | Tytuł | podpis   grafika z biblioteki przedmiotu (bio: wizualizacje/<id>.js + bio-core.js, pol: polski/szablon/pol-viz.js)
  @opis tekst                          OBOWIĄZKOWO pod każdą grafiką: co widać + wniosek (HTML: <!-- OPIS -->)
  ::: mity | nagłówek                  linie:  mit || poprawnie
  ::: drzewo                           mapa pojęć z listy wcięć (2 spacje = poziom)
  ::: cytat | źródło                   cytat z lektury/tekstu (krój szeryfowy)
  ::: dialog                           linie:  A: wypowiedź || tłumaczenie (opcjonalnie)
  ::: slowka | Wyraz | Znaczenie | Przykład   linie:  wyraz || znaczenie || przykład
Nagłówki „## 6. Tytuł” bez {#id} dostają numer i kotwicę automatycznie (spis treści działa w każdym pliku).
"""
import os, re, sys, json, argparse, importlib.util, html as H

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SZ = os.path.join(REPO, 'szablon')
_spec = importlib.util.spec_from_file_location('che_md2html', os.path.join(REPO, 'chemia', 'che-modular', 'tools', 'md2html.py'))
m = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(m)
sys.path.insert(0, os.path.join(REPO, 'narzedzia'))
import opis_wizualizacji as OPIS

_leaf = m.leaf
def _leaf_wciecie(blk, ctx):   # lista zaczynająca się od wcięcia (np. po akapicie) — zdejmij wspólne wcięcie
    ind = len(blk[0]) - len(blk[0].lstrip(' '))
    if ind: blk = [x[ind:] if not x[:ind].strip() else x for x in blk]
    return _leaf(blk, ctx)
m.leaf = _leaf_wciecie

PRZEDMIOTY = {'che': 'Chemia', 'bio': 'Biologia', 'pol': 'Język polski', 'ang': 'Język angielski', 'mat': 'Matematyka', 'oli': 'Olimpiada'}
VIZ = {'pol': os.path.join(REPO, 'polski', 'szablon', 'pol-viz.js')}   # biblioteki grafik przedmiotów

def rd(p): return open(p, encoding='utf-8').read()

def viz_line(st, p):
    head, *titles = [x.strip() for x in st[5:].split(' | ')]
    mm = re.match(r'([\w-]+)\s*(?:\{(.*)\})?\s*$', head)
    if not mm: raise SyntaxError('zła linia @viz: ' + st)
    vid, opts = mm.group(1), dict(re.findall(r'([\w-]+)="([^"]*)"', mm.group(2) or ''))
    t = m.inline(titles[0]) if titles else ''
    cap = m.inline(titles[1]) if len(titles) > 1 else ''
    fc = '<figcaption>%s%s</figcaption>' % ('<b>%s</b>' % t if t else '', ' <span>%s</span>' % cap if cap else '') if (t or cap) else ''
    attr = 'data-bio-viz' if p == 'bio' else 'data-viz'
    extra = ' bio-fig' if p == 'bio' else ''
    return '<figure class="lk-fig%s" %s="%s" data-opt="%s"><div class="lk-fig-body%s"></div>%s</figure>' % (
        extra, attr, vid, H.escape(json.dumps(opts, ensure_ascii=False), quote=True), extra and ' bio-fig-body', fc)

def mity(title, body):
    cards = ['<div class="myth"><p class="myth-x"><span>Mit</span>%s</p><p class="myth-ok"><span>Poprawnie</span>%s</p></div>' % tuple(
        m.inline(x.strip()) for x in ln.split('||', 1)) for ln in body if '||' in ln]
    return '<div class="myth-grid">%s%s</div>' % ('<div class="myth-head">%s</div>' % m.inline(title) if title else '', ''.join(cards))

def drzewo(body):
    out = ['<div class="lk-tree">']; stack = []
    for x in body:
        if not x.strip(): continue
        lv = (len(x) - len(x.lstrip(' '))) // 2
        while stack and stack[-1] >= lv: out.append('</li></ul>'); stack.pop()
        out.append('<ul><li><span>%s</span>' % m.inline(re.sub(r'^[-*]\s*', '', x.strip()))); stack.append(lv)
    out += ['</li></ul>'] * len(stack) + ['</div>']
    s = ''.join(out)
    while '</li></ul><ul><li>' in s: s = s.replace('</li></ul><ul><li>', '</li><li>')
    return s

def cytat(title, body):
    paras = '\n'.join(body).strip().split('\n\n')
    bq = ''.join('<p>%s</p>' % m.inline(p.replace('\n', '<br>')) for p in paras if p.strip())
    return '<figure class="lk-quote"><blockquote>%s</blockquote>%s</figure>' % (bq, '<figcaption>%s</figcaption>' % m.inline(title) if title else '')

def dialog(body):
    rows, first = [], None
    for ln in body:
        mm = re.match(r'\s*([^:]{1,24}):\s+(.*)$', ln)
        if not mm: continue
        who, say = mm.group(1).strip(), mm.group(2)
        first = first or who
        say, _, tr = say.partition('||')
        rows.append('<div class="lk-line%s"><span class="lk-who">%s</span><div class="lk-say">%s%s</div></div>' % (
            '' if who == first else ' b', m.inline(who), m.inline(say.strip()), '<small>%s</small>' % m.inline(tr.strip()) if tr.strip() else ''))
    return '<div class="lk-dialog">%s</div>' % ''.join(rows)

def slowka(titles, body):
    hd = titles or ['Wyraz', 'Znaczenie', 'Przykład']
    rows = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % m.inline(c.strip()) for c in ln.split('||')) for ln in body if '||' in ln)
    return '<div class="table-wrap"><table class="lk-vocab"><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (
        ''.join('<th>%s</th>' % m.inline(h) for h in hd), rows)

def bloki_kodu(L):
    """```…``` → <pre> w jednej linii (żaden późniejszy krok nie zmienia jego treści; układ ASCII zostaje)."""
    out = []; i = 0
    while i < len(L):
        mm = re.match(r'\s*```\s*([\w-]*)\s*$', L[i])
        if mm:
            j = i + 1
            while j < len(L) and not L[j].strip().startswith('```'): j += 1
            body = H.escape('\n'.join(L[i + 1:j])).replace('\n', '&#10;')
            out += ['', '::: html', '<pre class="lk-pre" data-jezyk="%s"><code>%s</code></pre>' % (mm.group(1) or 'tekst', body), ':::', '']
            i = j + 1; continue
        out.append(L[i]); i += 1
    return out

def poziomy(L):
    """Ujednolica nagłówki: tytuł „# …” na górze znika (jest w nagłówku lekcji), najpłytszy poziom
    występujący ≥3 razy (lub najgłębszy obecny) staje się sekcją „##”, głębsze — „###”/„####”."""
    kod = False; idx = []
    for i, ln in enumerate(L):
        mm = re.match(r'(#{1,4}) (\S.*)$', ln) if not kod else None
        if mm: idx.append((i, len(mm.group(1))))
    if not idx: return L
    lv = [l for _, l in idx]
    if lv.count(1) == 1 and idx[0][1] == 1:   # tytuł
        L[idx[0][0]] = ''; idx = idx[1:]; lv = lv[1:]
    if not idx: return L
    sec = next((k for k in range(1, 5) if lv.count(k) >= 3), max(lv))
    for i, l in idx:
        nowy = 2 if l <= sec else min(4, 2 + l - sec)
        L[i] = '#' * nowy + L[i][l:]
    return L

KLOCKI_DIR = os.path.join(REPO, 'chemia', 'che-modular', 'engine', 'src', 'klocki')

def klocek_line(st):
    """@klocek <nazwa> {k="v"} | Podpis  →  figura, którą montuje klocek (engine/src/klocki)."""
    head, *titles = [x.strip() for x in st[8:].split(' | ')]
    mm = re.match(r'([\w-]+)\s*(?:\{(.*)\})?\s*$', head)
    if not mm: raise SyntaxError('zła linia @klocek: ' + st)
    nazwa, opts = mm.group(1), dict(re.findall(r'([\w-]+)="([^"]*)"', mm.group(2) or ''))
    cap = m.inline(titles[0]) if titles else ''
    fc = '<figcaption>%s</figcaption>' % cap if cap else ''
    return '<figure class="lk-fig" data-klocek="%s" data-opt="%s"><div class="lk-fig-body"></div>%s</figure>' % (
        nazwa, H.escape(json.dumps(opts, ensure_ascii=False), quote=True), fc)

def klocki_css():
    """Arkusze z manifestu klocków (lab.css: styl ławki laboratoryjnej)."""
    mani = json.loads(rd(os.path.join(KLOCKI_DIR, 'manifest.json')))
    return ''.join(rd(os.path.join(KLOCKI_DIR, f)) + '\n' for f in mani.get('css', []))

def klocki_js(kod):
    """Pliki klocków z manifestu dla lekcji + montaż wszystkich figur data-klocek."""
    mani = json.loads(rd(os.path.join(KLOCKI_DIR, 'manifest.json')))
    pliki = mani['lekcje'].get(kod)
    if not pliki: raise SyntaxError('lekcja %s używa @klocek, a nie ma jej w klocki/manifest.json' % kod)
    boot = ("(function(){document.querySelectorAll('[data-klocek]').forEach(function(f){"
            "var o={};try{o=JSON.parse(f.getAttribute('data-opt')||'{}')}catch(e){}"
            "Object.keys(o).forEach(function(k){if(o[k]!==''&&!isNaN(Number(o[k])))o[k]=Number(o[k])});"
            "KLOCKI.montuj(f.querySelector('.lk-fig-body'),f.getAttribute('data-klocek'),o)})})();")
    return ''.join(rd(os.path.join(KLOCKI_DIR, f)) + '\n' for f in pliki) + boot + '\n'

def preprocess(text, p):
    L = text.split('\n'); fm = 0
    if L and L[0].strip() == '---':   # front matter zostaje bez zmian
        fm = next((k for k in range(1, len(L)) if L[k].strip() == '---'), 0) + 1
    out = L[:fm]; L = log_bloki(poziomy(bloki_kodu(L[fm:]))); i = 0; nsec = 0
    zajete = set(re.findall(r'\{[^{}\n]*#([\w-]+)', text)) | set(re.findall(r'\bid="([^"]+)"', text))   # kotwice nadane ręcznie
    while i < len(L):
        st = L[i].strip()
        if st.startswith('@klocek '):
            out += ['', klocek_line(st), '']; i += 1; continue
        if st.startswith('@viz '):
            out += ['', viz_line(st, p), '']; i += 1; continue
        if st.startswith('@opis '):
            out += ['::: html', OPIS.komentarz(st[6:]), ':::']; i += 1; continue
        mm = re.match(r':::\s*(mity|drzewo|cytat|dialog|slowka)\b(.*)$', st)
        if mm:
            j = i + 1
            while j < len(L) and L[j].strip() != ':::': j += 1
            if j == len(L): raise SyntaxError('niezamknięty ::: %s (linia %d)' % (mm.group(1), i + 1))
            parts = [x.strip() for x in mm.group(2).split('|')][1:]
            kind, body = mm.group(1), L[i + 1:j]
            h = {'mity': lambda: mity(parts[0] if parts else '', body), 'drzewo': lambda: drzewo(body),
                 'cytat': lambda: cytat(parts[0] if parts else '', body), 'dialog': lambda: dialog(body),
                 'slowka': lambda: slowka(parts, body)}[kind]()
            out += ['::: html', h, ':::']; i = j + 1; continue
        if st.startswith('#') and re.search(r'\{#[\w-]+\}\s+\S', st):   # „{#id} [[plakietka]]” → kotwica zawsze na końcu
            mk = re.search(r'\s*(\{#[\w-]+\})', st); st = L[i] = st[:mk.start()] + st[mk.end():] + ' ' + mk.group(1)
        if st.startswith('## ') and '{#' not in st:   # automatyczna kotwica + numer
            nsec += 1; t = st[3:].strip()
            while 's%d' % nsec in zajete: nsec += 1
            if ' | ' not in t:
                mn = re.match(r'(\d+[A-Za-z]?(?:\.\d+)*)\.?\s+(.*)$', t)
                t = '%s | %s' % (mn.group(1), mn.group(2)) if mn else t
            out.append('## %s {#s%d}' % (t, nsec)); i += 1; continue
        if st.startswith('<!--') and st.endswith('-->'):   # komentarz w jednej linii — osobny blok, żeby nie połknął akapitu
            out += [L[i], '']; i += 1; continue
        if re.fullmatch(r'(-{3,}|\*{3,}|_{3,})', st):   # linia pozioma
            out += ['::: html', '<hr class="lk-hr"/>', ':::']; i += 1; continue
        if re.match(r'[^|#<>:].* \|\| .+ — .+', st) and not st.startswith((':::', '@', '? ', '- ')):   # „a || b — test: …” = para „nie myl”
            w = []
            while i < len(L) and (' || ' in L[i] and ' — ' in L[i]):
                a, r = L[i].strip().split(' || ', 1); b, c = r.split(' — ', 1); w.append((a, b, c)); i += 1
                if i + 1 < len(L) and not L[i].strip() and ' || ' in L[i + 1] and ' — ' in L[i + 1]: i += 1
            out += ['', '| Nie myl | z tym | Jak odróżnić |', '|---|---|---|'] + ['| %s |' % ' | '.join(re.sub(r'(?<!\\)\|', '\\|', x) for x in y) for y in w] + ['']; continue
        mm = re.match(r'\[MEMORY ANCHOR:\s*(.+?)\]$', st)   # „kotwica pamięci” z lekcji angielskiego → karta
        if mm:
            j = i + 1
            while j < len(L) and not re.match(r'(#{1,4} |<!--|---|:::)', L[j].strip()): j += 1
            out += ['', '::: karta understand | Zapamiętaj: ' + mm.group(1)] + L[i + 1:j] + [':::', '']; i = j; continue
        out.append(L[i]); i += 1
    s = '\n'.join(out)
    return re.sub(r'\[\[([^\]:\[]+)\]\]', r'[[contest:\1]]', s)   # [[LKO]] → plakietka

def z_nazwy(path):
    """kod z nazwy pliku: PRZ.NN.KOD.slug (np. BIO.02.L011.jak_dna…) albo dawne KOD_slug"""
    b = os.path.basename(path)
    mm = re.match(r'[A-Z]{3}\.[\w]+\.([A-Z]+\d*[A-Za-z]?)\.', b) or re.match(r'(?:PL_|EN_)?([A-Z]+\d+[A-Z]?)_', b)
    return mm.group(1) if mm else ''

BIO_SZ = os.path.join(REPO, 'biologia', 'bio', 'szablon')
def bio_js(main):
    """Biologia: rdzeń bio-core.js + użyte wizualizacje/<id>.js + małe komponenty rysunków (bio-rysunki.js: tryb poznaj/znajdź/podpisz, cykle…), gdy lekcja woła któryś z nich."""
    ids = list(dict.fromkeys(re.findall(r'data-bio-viz="([\w-]+)"', main)))
    ryspath = os.path.join(BIO_SZ, 'bio-rysunki.js'); rys = rd(ryspath) if os.path.exists(ryspath) else ''
    w_rys = set(re.findall(r"BIO\.define\('([\w-]+)'", rys))
    brak = [i for i in ids if not os.path.exists(os.path.join(BIO_SZ, 'wizualizacje', i + '.js')) and i not in w_rys]
    if brak: raise SystemExit('BŁĄD: brak wizualizacji w biologia/bio/szablon/wizualizacje/ ani w bio-rysunki.js: ' + ', '.join(brak))
    lib = [i for i in ids if os.path.exists(os.path.join(BIO_SZ, 'wizualizacje', i + '.js'))]
    return rd(os.path.join(BIO_SZ, 'bio-core.js')) + '\n' + ''.join(rd(os.path.join(BIO_SZ, 'wizualizacje', i + '.js')) + '\n' for i in lib) + (rys + '\n' if any(i in w_rys for i in ids) else '')

# Sekcje robocze (nie dla ucznia): karta lekcji, specyfikacja grafik, statusy, audyty, logi, archiwum szkicu.
# Zostają w md, a w HTML trafiają do jednej zwiniętej szuflady na samym końcu lekcji.
NOTATKA_H = re.compile(r"""(?ix)^(?:
    KARTA\s+LEKCJI | (?:MAPA\s+LEKCJI\s+I\s+)?WARSTWA\s+WIZUALNA | ZASADY\s+WIZUALIZACJI | ZNACZNIKI\s+POD | GRAFIKI\s+W\s+TEJ\s+LEKCJI
  | (?:LOG|AUDYT|OGRANICZENIE\s+AUDYTU)\b | STATUS(?:\s+(?:LEKCJI|L\d+[A-Z]?|KONTROLI|DOKLEJKI|TRE[ŚS]CI|HTML|W\d+).*|\s*(?:\(.*)?)$
  | DO\s+(?:POTWIERDZENIA|WERYFIKACJI)\b | DO\s+UZUPE[ŁL]NIENIA(?:\s+DANYMI.*)?$ | POCHODZENIE\s+I\s+SPRAWDZENIE | PRZEGL[ĄA]D\s+REDAKCYJNY
  | ARCHIWUM\b | MATERIA[ŁL]\s+(?:Z\s+ARCHIWUM|[ŹZ]R[ÓO]D[ŁL]OWY\s+I\s+HISTORIA|ZACHOWANY|WCZE[ŚS]NIEJSZY) | ZARYS\s+OD | Z\s+KANONU\s+MD
  | (?:FILOZOFIA|POZIOMY)\s+\(STA[ŁL][AEY] | ALIGN\s+HTML | ZASADA\s+HTML | UWAGA\s+REDAKCYJNA
  | CELE(?:\s+LEKCJI)?\s+\(WERSJA | NOTATKA\s+DLA\s+PROWADZ | PODSUMOWANIE\s+—\s+POR[ÓO]WNANIE\s+Z\s+POPRZEDNI[ĄA] | PROPOZYCJA\s+WERSJI )""")
# audyty, które są zwykłą treścią do nauki — zostają na miejscu, bez słowa „audyt” w tytule
AUDYT_TRESC = re.compile(r'(?i)^AUDYT GENETYKI\s*[—–-]\s*')

def _tytul_sekcji(t):
    t = re.sub(r'\s*\{[^{}]*\}', '', re.sub(r'\[\[[^\]]*\]\]?', '', t)).strip()
    return re.sub(r'^(?:[\d✓]+[A-Za-z+]?(?:\.\d+)*\.?\s*(?:\|\s*)?|✓\s*\|\s*)', '', t).strip()

def log_bloki(L):
    """Wycina z lekcji sekcje robocze (NOTATKA_H, dowolny poziom nagłówka) i bloki ::: log | Tytuł … :::
    i zwraca je w jednym zwiniętym <details class="lk-notatki"> na końcu. ARCHIWUM MATERIAŁU obejmuje wszystko do następnej notatki."""
    out = []; notatki = []; i = 0; gl = 0; n = len(L)
    glowa = lambda x: re.match(r'(#{2,4}) (\S.*)$', x)
    while i < n:
        st = L[i].strip()
        ml = re.match(r':::\s*log\b\s*\|?\s*(.*)$', st) if gl == 0 else None
        if ml:
            j = i + 1; d = 1
            while j < n:
                t = L[j].strip()
                if t == ':::': d -= 1
                elif t.startswith(':::'): d += 1
                if d == 0: break
                j += 1
            if j >= n: raise SyntaxError('niezamknięty ::: log')
            notatki.append((ml.group(1).strip() or 'Analiza zmian', L[i + 1:j])); i = j + 1; continue
        if st == ':::': gl = max(0, gl - 1)
        elif st.startswith(':::'): gl += 1
        h = glowa(L[i]) if gl == 0 else None
        if h:
            t = _tytul_sekcji(h.group(2))
            if AUDYT_TRESC.match(t):
                r = AUDYT_TRESC.sub('', t); r = re.sub(r'\s*\(\d{4}-\d\d-\d\d[^)]*\)', '', r)
                out.append('%s %s' % (h.group(1), r[:1].upper() + r[1:])); i += 1; continue
            if NOTATKA_H.match(t):
                lv = len(h.group(1)); arch = re.match(r'(?i)ARCHIWUM MATERIA', t); j = i + 1; d = 0
                while j < n:
                    x = L[j].strip()
                    if x == ':::': d = max(0, d - 1)
                    elif x.startswith(':::'): d += 1
                    k = glowa(L[j]) if d == 0 else None
                    if k and ((not arch and len(k.group(1)) <= lv) or (arch and re.match(r'(?i)AUDYT', _tytul_sekcji(k.group(2))))): break
                    j += 1
                cialo = L[i + 1:j]
                if re.match(r'(?i)MAPA LEKCJI', t):   # pytanie centralne jest dla ucznia
                    py = [x for x in cialo if x.startswith('**Pytanie centralne:**')]
                    if py: out += ['', '::: karta understand | Pytanie lekcji', py[0][len('**Pytanie centralne:**'):].strip(), ':::', '']; cialo = [x for x in cialo if x not in py]
                if any(x.strip() for x in cialo): notatki.append((t, cialo))
                i = j; continue
        out.append(L[i]); i += 1
    while out and (not out[-1].strip() or re.fullmatch(r'\s*-{3,}\s*', out[-1])): out.pop()
    if not notatki: return out
    out += ['', '::: html', '<details class="lk-notatki"><summary>Notatki redakcyjne <span>%d · dla autora, nie do nauki</span></summary>' % len(notatki), ':::', '']
    for t, c in notatki:
        out += ['::: html', '<details class="lk-log"><summary>%s</summary>' % H.escape(t), ':::', '']
        out += [re.sub(r'^#{2,4} ', '#### ', x) for x in c]
        out += ['', '::: html', '</details>', ':::', '']
    return out + ['::: html', '</details>', ':::', '']

def jedyne_id(h):
    """Powtórzone id (dwa testy, dwie talie fiszek, dwa „minimum”) → x, x-2, x-3… Skrypty i style bez zmian."""
    ile = {}
    def zm(mm):
        k = mm.group(2); ile[k] = ile.get(k, 0) + 1
        return mm.group(0) if ile[k] == 1 else '%s%s-%d"' % (mm.group(1), k, ile[k])
    cz = re.split(r'(?s)(<(script|style)\b.*?</\2>|<!--.*?-->)', h)
    # split z dwiema grupami: tekst, blok, nazwa, tekst…
    return ''.join(re.sub(r'(<[a-zA-Z][^<>]*?\sid=")([^"]+)"', zm, x) if i % 3 == 0 else (x or '') if i % 3 == 1 else '' for i, x in enumerate(cz))

# koniec lekcji: „zrobione” (lekcja.js zapisuje w przeglądarce); <!--LK-NAV--> podmienia zbuduj_wszystkie.py na poprzednia/następna
KONIEC = ('<nav class="lk-koniec" aria-label="Koniec lekcji"><button type="button" class="lk-zrob" id="lkZrob" aria-pressed="false">Oznacz lekcję jako zrobioną</button><!--LK-NAV--></nav>')

def sprawdz_grafiki(main, p, kod):
    """Grafika, której nikt nie narysuje, zostawiłaby w lekcji pustą ramkę — wtedy błąd budowy."""
    viz = set(re.findall(r'data-viz="([\w-]+)"', main))
    if viz:
        lib = rd(VIZ[p]) if p in VIZ else ''
        brak = [v for v in sorted(viz) if not re.search(r"""['"]?%s['"]?\s*[:,(]""" % re.escape(v), lib)]
        if brak: raise SyntaxError('brak grafik @viz: %s (użyj @klocek z KATALOG.md)' % ', '.join(brak))
    kl = set(re.findall(r'data-klocek="([\w-]+)"', main))
    if kl:
        js = klocki_js(kod); brak = [k for k in sorted(kl) if not re.search(r"""['"]%s['"]""" % re.escape(k), js)]
        if brak: raise SyntaxError('klocki spoza manifestu lekcji %s: %s' % (kod, ', '.join(brak)))

def render(path, p):
    surowy = rd(path)
    meta0, body0 = m.front(surowy)
    pierwszy = re.search(r'(?m)^# (.+)$', body0)   # „# KOD — Tytuł” w plikach bez nagłówka YAML
    text = m.aliasy(preprocess(surowy, p))
    meta, body = m.front(text)
    for _k, _v in list(meta.items()):   # wartości w cudzysłowach YAML (kod: "K06") → bez cudzysłowów
        if isinstance(_v, str) and len(_v) > 1 and _v[0] == _v[-1] and _v[0] in '"\'': meta[_k] = _v[1:-1]
    if not meta.get('kod'): meta['kod'] = z_nazwy(path)
    if not meta.get('tytul') and pierwszy:
        t = pierwszy.group(1).strip()
        mm = re.match(r'(?:%s\s*[—–-]\s*)(.+)$' % re.escape(meta['kod']), t) if meta['kod'] else None
        meta['tytul'] = mm.group(1) if mm else t
    if meta.get('kod') and meta.get('tytul'): meta['tytul'] = re.sub(r'^%s\s*[.|—–-]\s*' % re.escape(meta['kod'].split('.')[-1]), '', meta['tytul'])   # kod jest obok tytułu, nie w nim
    lines = body.split('\n')
    ctx = m.Ctx(meta)
    main = jedyne_id(m.parse_blocks(lines, ctx))
    kod, tyt = meta.get('kod', ''), m.inline(meta.get('tytul', ''))
    czysty = re.sub(r'<[^>]+>', '', tyt)
    kicker = meta.get('kicker') or ('%s, lekcja %s' % (PRZEDMIOTY[p], kod) if kod else PRZEDMIOTY[p])
    leads = ''.join('<p class="lead">%s</p>' % m.inline(x) for x in meta.get('lead', '').split('\n') if x)
    info = [(k, meta[k]) for k in ('zakres', 'powiazania', 'czas') if meta.get(k)]
    metah = '<div class="lk-meta">%s</div>' % ''.join('<span><b>%s:</b> %s</span>' % ({'zakres': 'Zakres', 'powiazania': 'Powiązania', 'czas': 'Czas'}[k], m.inline(v)) for k, v in info) if info else ''
    hero = ('<section class="hero card"><div class="hero-kicker">%s</div><h1>%s</h1>%s<div class="tag-row">%s</div>%s'
            '<button type="button" class="adv-toggle" id="advToggle" aria-pressed="false">Pokaż treści akademickie</button>%s</section>') % (
        m.inline(kicker), tyt, leads, m.inline(meta.get('plakietki', '')), metah,
        ''.join('<p class="mini-note">%s</p>' % m.inline(x) for x in meta.get('uwaga', '').split('\n') if x))
    if ctx.poz:
        pasek = ('<div class="poz-bar" role="group" aria-label="Poziom treści"><span class="poz-bar-t">Pokaż:</span>'
                 '<button type="button" data-poz="must">Muszę umieć</button><button type="button" data-poz="e8">E8</button>'
                 '<button type="button" data-poz="roz">E8 + rozszerzenie</button><button type="button" data-poz="all">Wszystko</button>'
                 '<span class="poz-bar-i" id="pozInfo"></span></div>')
        main = pasek + '\n' + main
    toc = ['<a class="toc-link" href="#minimum">Minimum E8</a>'] if 'id="minimum"' in main else []
    for sid, num, t in ctx.toc:
        if sid:
            lab = (num + '. ' if num and re.match(r'[\dA-Z.]+$', num) else '') + re.sub(r'<[^>]+>', '', m.inline(re.sub(r'\s*\[\[[^\]]*\]\]', '', t)))
            toc.append('<a class="toc-link" href="#%s">%s</a>' % (sid, lab))
    tochtml = '<details class="toc-item" id="spis" open><summary class="toc-summary">Spis treści</summary><nav class="toc-links">%s</nav></details>' % ''.join(toc)
    if '<section class="minimum-card"' in main:
        k = main.index('</section>', main.index('<section class="minimum-card"')) + len('</section>')
        main = main[:k] + '\n' + tochtml + main[k:]
    else:
        main = tochtml + '\n' + main
    foot = '<footer class="footer"><p>%s</p></footer>' % m.inline(meta['stopka']) if meta.get('stopka') else ''
    css = '\n'.join(rd(os.path.join(SZ, f)) for f in ('baza.css', 'ulepszenia.css', os.path.join('motywy', p + '.css')))
    own = '\n'.join(m.collect('styl', lines))
    sprawdz_grafiki(main, p, kod)
    js = (bio_js(main) if p == 'bio' else (rd(VIZ[p]) + '\n' if p in VIZ else '')) + rd(os.path.join(SZ, 'lekcja.js'))
    if 'data-klocek=' in main: js = klocki_js(kod) + js
    if 'data-klocek=' in main: css = css + '\n' + klocki_css()
    bar = ('<header class="lk-bar"><span class="lk-subj"><i></i>%s</span><span class="lk-title">%s</span>'
           '<a class="lk-btn" href="#spis" aria-label="Spis treści">Spis</a>'
           '<button class="lk-btn" id="lkMotyw" type="button" aria-label="Przełącz tryb jasny lub ciemny"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg></button>'
           '<a class="lk-btn" href="#main" aria-label="Na górę">↑</a><span class="lk-prog" aria-hidden="true"></span></header>') % (
        H.escape(PRZEDMIOTY[p]), H.escape((kod + ' ' if kod else '') + czysty))
    doc = ('<!DOCTYPE html>\n<html lang="pl" data-przedmiot="%s" data-lekcja="%s">\n<head>\n<meta charset="utf-8"/>\n<meta name="viewport" content="width=device-width,initial-scale=1"/>\n'
           '<title>%s · %s</title>\n<style id="lekcja-css">\n%s\n</style>\n%s</head>\n<body>\n<a class="skip-link" href="#main">Przejdź do treści</a>\n%s\n'
           '<main class="page" id="main">\n%s\n%s\n%s\n%s\n</main>\n<script>\n%s\n</script>\n</body>\n</html>\n') % (
        p, H.escape(p + '/' + os.path.splitext(os.path.basename(path))[0], quote=True), H.escape(kod), H.escape(czysty), css, ('<style id="lekcja-wlasne">\n%s\n</style>\n' % own) if own else '',
        bar, hero, main, KONIEC, foot, js)
    meta['_sekcje'] = [(sid, re.sub(r'<[^>]+>', '', m.inline(t))) for sid, num, t in ctx.toc if sid]
    return meta, doc

def main():
    ap = argparse.ArgumentParser(description='md → HTML lekcji (wspólny szablon)')
    ap.add_argument('-p', '--przedmiot', required=True, choices=sorted(PRZEDMIOTY))
    ap.add_argument('-o', '--out', help='katalog wyjściowy')
    ap.add_argument('--bez-opisu', action='store_true', help='nie sprawdzaj @opis (tylko podgląd starych plików)')
    ap.add_argument('pliki', nargs='+')
    a = ap.parse_args()
    if not a.bez_opisu: OPIS.egzekwuj(a.pliki)
    bledy = 0
    for f in a.pliki:
        try: meta, doc = render(f, a.przedmiot)
        except Exception as e:
            bledy += 1; print('BŁĄD', f, '—', type(e).__name__, e); continue
        out = a.out or os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(f))), 'html')
        os.makedirs(out, exist_ok=True)
        dst = os.path.join(out, os.path.splitext(os.path.basename(f))[0] + '.html')
        open(dst, 'w', encoding='utf-8').write(doc)
        print('ok', os.path.relpath(dst, REPO), len(doc) // 1024, 'KB')
    if bledy: sys.exit(1)

if __name__ == '__main__':
    main()
