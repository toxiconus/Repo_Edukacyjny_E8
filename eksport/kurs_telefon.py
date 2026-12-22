#!/usr/bin/env python3
"""Cały kurs jako jedna strona w Claude (artefakt z wieloma plikami): krótkie nazwy (c/LKO-METALE.html), odnośniki przepisane, klucze postępu bez zmian.
Użycie: python3 eksport/kurs_telefon.py KATALOG   (po zbuduj_wszystkie.py). Wypisuje pliki zmienione od poprzedniego eksportu do tego katalogu."""
import os, re, sys, json, glob, hashlib
from urllib.parse import unquote
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.abspath(sys.argv[1])
KAT = {'matematyka': 'm', 'polski': 'p', 'angielski': 'a', 'chemia': 'c', 'biologia': 'b', 'olimpiada': 'o'}
stare = {f: hashlib.sha256(open(f, 'rb').read()).hexdigest() for f in glob.glob(OUT + '/**/*.html', recursive=True)}
glowna = open(os.path.join(R, 'index.html'), encoding='utf-8').read()
D = json.loads(re.search(r'<script type="application/json" id="dane">(.*?)</script>', glowna, re.S)[1])
mapa = {}  # (kat, plik) -> skrót
for x in D:
    uz = set()
    for d in x['dz']:
        for l in d[2]:
            k = re.sub(r'[^A-Za-z0-9]+', '-', l[1]).strip('-') or 'X'; n = k; i = 2
            while n.lower() in uz: n = '%s-%d' % (k, i); i += 1
            uz.add(n.lower()); mapa[x['kat'], l[0]] = n + '.html'
    mapa[x['kat'], 'index.html'] = 'index.html'

def link(kat, h):
    f, _, a = h.partition('#'); a = '#' + a if _ else ''
    if not f or re.match(r'[a-z]+:', f): return h
    cel = os.path.relpath(os.path.normpath(os.path.join(R, kat, 'html' if kat else '', unquote(f))), R)
    pre = '../' if kat else ''
    if cel == 'index.html': return pre + 'index.html'
    m = re.fullmatch(r'(\w+)/html/(.+)', cel)
    if m and (m[1], m[2]) in mapa: return ('' if m[1] == kat else pre + KAT[m[1]] + '/') + mapa[m[1], m[2]] + a
    return None
zle = []
def przepisz(kat, s):
    def r(m):
        n = link(kat, m[2])
        if n is None: zle.append((kat, m[2])); return m[1] + '#"'
        return m[1] + n + '"'
    cz = re.split(r'(<script\b.*?</script>)', s, flags=re.S)   # skryptów i danych nie ruszamy
    return ''.join(c if i % 2 else re.sub(r'(<a\b[^>]*?\bhref=")([^"]*)"', r, c) for i, c in enumerate(cz))
nowe = {}
for (kat, f), n in mapa.items():
    nowe[os.path.join(OUT, KAT[kat], n)] = przepisz(kat, open(os.path.join(R, kat, 'html', f), encoding='utf-8').read())
for x in D:
    for d in x['dz']:
        for l in d[2]: l.append(l[0][:-5]); l[0] = mapa[x['kat'], l[0]]
    x['kat'] = KAT[x['kat']]
g = przepisz('', glowna); J = json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
a = g.index('id="dane">') + 10; g = g[:a] + J + g[g.index('</script>', a):]
assert g.count("p.kat+'/html/'") == 1; nowe[os.path.join(OUT, 'index.html')] = g.replace("p.kat+'/html/'", "p.kat+'/'")
for f in stare:
    if f not in nowe: os.remove(f); print('USUNIĘTY', os.path.relpath(f, OUT))
zm = []
for f, s in nowe.items():
    os.makedirs(os.path.dirname(f), exist_ok=True); b = s.encode()
    if stare.get(f) != hashlib.sha256(b).hexdigest(): open(f, 'wb').write(b); zm.append(os.path.relpath(f, OUT))
print('plików %d, zmienionych %d, %d MB, odnośniki poza kurs: %s' % (len(nowe), len(zm), sum(len(s.encode()) for s in nowe.values()) >> 20, zle or 0))
if len(zm) < 60: print('\n'.join(zm))
