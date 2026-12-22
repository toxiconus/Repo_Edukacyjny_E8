#!/usr/bin/env python3
"""Buduje wszystkie lekcje md na wspólnym szablonie (szablon/) → <przedmiot>/html/ + index.html.
Użycie: python3 narzedzia/zbuduj_wszystkie.py [pol ang bio che oli]
Gotowe lekcje chemii z modelami silnika (chemia/che-modular/lessons-md/gotowe) buduje nadal che-modular/tools/md2html.py."""
import os, sys, glob, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lekcja_html as L
import opis_wizualizacji as OPIS
import spis_ucznia as SP

R = L.REPO
ZRODLA = {
    'pol': ('polski/html', ['polski/lekcje_md/*.md', 'polski/podstawy/*.md', 'polski/do_uzupelnienia/*.md', 'polski/blok_D/lekcje/*.md']),
    'bio': ('biologia/html', ['biologia/bio/md/*.md']),
    'che': ('chemia/html', ['chemia/lekcje_md/*/*.md']),
    'ang': ('angielski/html', ['angielski/lekcje_md/*.md']),
    'mat': ('matematyka/html', ['matematyka/lekcje_md/*.md']),
    'oli': ('olimpiada/html', ['olimpiada/do_uzupelnienia/OLI.*.md']),
}

def klucz_chemii(f):
    b = os.path.basename(f)
    if b.startswith('LKO_'): return re.match(r'(LKO_ORG\d+)', b).group(1) if re.match(r'LKO_ORG\d+', b) else b
    m = re.match(r'CHE\.\d+\.([A-Z]+\d+[A-Za-z]?)', b) or re.match(r'([A-Z]+\d+[A-Za-z]?)_', b)
    return m.group(1) if m else b

def pliki_chemii():
    """Jedna wersja każdej lekcji: wybór z chemia/plany/WYBOR_WERSJI.json, domyślnie lekcje_md; lekcje tylko w gotowe/ dołączane."""
    import json
    wyb = json.load(open(os.path.join(R, 'chemia/plany/WYBOR_WERSJI.json'), encoding='utf-8'))
    grupy = {}
    for f in sorted(glob.glob(os.path.join(R, 'chemia/lekcje_md/*/*.md'))) + sorted(glob.glob(os.path.join(R, 'chemia/che-modular/lessons-md/gotowe/*.md'))):
        if os.path.basename(f).startswith('README') or re.search(r'\.99\.X|\.00\.(S00|W00)\.', os.path.basename(f)): continue   # S00, W00 = zasady dla autora
        grupy.setdefault(klucz_chemii(f), []).append(f)
    wynik = []
    for k, lista in grupy.items():
        got = [f for f in lista if 'chemia/che-modular' in f]
        if len(got) > 1 and len(got) == len(lista):   # różne lekcje z tym samym kodem (C1c: cztery tematy) — wszystkie zostają
            wynik += got; continue
        zrodlo = wyb.get(k, 'lekcje_md')
        wybrane = [f for f in lista if (('chemia/che-modular' in f) == (zrodlo == 'gotowe'))]
        if not wybrane: wybrane = lista[:1]
        wynik.append(wybrane[0])
    return sorted(wynik)

def main():
    wyb = sys.argv[1:] or list(ZRODLA)
    zle = 0
    for p in wyb:
        outrel, wz = ZRODLA[p]
        out = os.path.join(R, outrel); os.makedirs(out, exist_ok=True)
        if p == 'che':
            pliki = pliki_chemii()
        else:
            pliki = [f for w in wz for f in sorted(glob.glob(os.path.join(R, w))) if not os.path.basename(f).startswith('README') and '.99.X' not in os.path.basename(f)]
        OPIS.egzekwuj(pliki, wyjdz=False)
        rows = []; docs = {}; bledne = set()
        for f in pliki:
            try: meta, doc = L.render(f, p)
            except Exception as e:
                zle += 1; bledne.add(os.path.splitext(os.path.basename(f))[0] + '.html'); print('BŁĄD', os.path.relpath(f, R), '—', e); continue
            fn = os.path.splitext(os.path.basename(f))[0] + '.html'
            docs[fn] = doc
            rows.append(SP.wpis(p, fn, meta))
        rows = SP.uloz(rows)
        for i, r in enumerate(rows):   # przejścia: poprzednia / spis / następna
            open(os.path.join(out, r['f']), 'w', encoding='utf-8').write(SP.pasek(docs[r['f']]).replace('<!--LK-NAV-->', SP.nawigacja(rows, i), 1))
        wygenerowane = {r['f'] for r in rows} | {'index.html'}
        for stary in glob.glob(os.path.join(out, '*.html')):
            if os.path.basename(stary) not in wygenerowane | bledne:   # błąd budowy nie kasuje poprzedniej wersji
                os.remove(stary)  # nieaktualna nazwa po zmianie wyboru wersji
        open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(SP.strona(p, rows))
        print('%s: %d lekcji → %s/' % (p, len(rows), outrel))
    import strona_glowna; strona_glowna.zbuduj()
    sys.exit(1 if zle else 0)

if __name__ == '__main__':
    main()
