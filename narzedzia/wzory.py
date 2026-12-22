#!/usr/bin/env python3
"""Wzory LaTeX w lekcjach ($$…$$, $…$, \\(…\\), \\[…\\]) → czysty HTML: ułamki piętrowe, indeksy, strzałki. Bez bibliotek, działa offline.
Używa go wspólny parser (chemia/che-modular/tools/md2html.py → inline), więc działa we wszystkich przedmiotach.
Style: klasy .wz* w szablon/ulepszenia.css. Nieznane polecenie = ostrzeżenie przy budowie (nazwa zostaje w tekście).
Test: python3 narzedzia/wzory.py"""
import re, sys, html as H

SYM = {'rightarrow': ' → ', 'to': ' → ', 'longrightarrow': ' ⟶ ', 'leftarrow': ' ← ', 'Rightarrow': ' ⇒ ', 'Leftrightarrow': ' ⇔ ',
       'rightleftharpoons': ' ⇌ ', 'leftrightharpoons': ' ⇌ ', 'leftrightarrow': ' ↔ ', 'uparrow': '↑', 'downarrow': '↓',
       'cdot': ' · ', 'times': ' × ', 'div': ' : ', 'pm': ' ± ', 'approx': ' ≈ ', 'neq': ' ≠ ', 'ne': ' ≠ ', 'equiv': '≡', 'sim': ' ~ ',
       'leq': ' ≤ ', 'le': ' ≤ ', 'geq': ' ≥ ', 'ge': ' ≥ ', 'gg': ' ≫ ', 'll': ' ≪ ', 'sum': 'Σ', 'infty': '∞', 'propto': ' ∝ ',
       'circ': '°', 'degree': '°', 'ldots': '…', 'dots': '…', 'cdots': '…', 'quad': '\u2003', 'qquad': '\u2003\u2003', 'bullet': '•',
       'Delta': 'Δ', 'delta': 'δ', 'alpha': 'α', 'beta': 'β', 'gamma': 'γ', 'lambda': 'λ', 'mu': 'μ', 'nu': 'ν', 'pi': 'π', 'rho': 'ρ', 'sigma': 'σ',
       'eta': 'η', 'varepsilon': 'ε', 'epsilon': 'ε', 'theta': 'θ', 'omega': 'ω', 'Omega': 'Ω', 'log': 'log', 'ln': 'ln', 'sin': 'sin', 'cos': 'cos', 'tan': 'tg',
       'left': '', 'right': '', 'displaystyle': '', 'limits': '', 'big': '', 'Big': ''}
PROSTE = {'text', 'mathrm', 'textrm', 'mathbf', 'textbf', 'mathit', 'ce', 'operatorname'}
TOK = re.compile(r'\\[A-Za-z]+|\\.|[{}^_\[\]]|[^\\{}^_\[\]]+', re.S)
NIEZNANE = set()

class _P:
    def __init__(self, s): self.t = TOK.findall(s); self.i = 0
    def pod(self): return self.t[self.i] if self.i < len(self.t) else None
    def grupa(self, tekst=False):
        """argument polecenia: {…} albo jeden znak"""
        while self.pod() is not None and not self.pod().strip(): self.i += 1
        x = self.pod()
        if x is None: return ''
        if x == '{':
            self.i += 1; r = self.ciag('}', tekst); self.i += 1; return r
        if x[0] == '\\' or x in '^_[]}': return self.jeden()
        x = x.lstrip(); self.t[self.i] = x[1:]
        if not x[1:]: self.i += 1
        return H.escape(x[0], quote=False)
    def jeden(self, tekst=False):
        x = self.t[self.i]; self.i += 1
        if x == '{':
            r = self.ciag('}', tekst); self.i += 1; return r
        if x == '_': return '<sub>%s</sub>' % self.grupa()
        if x == '^':
            g = self.grupa(); return '°' if g.strip() == '°' else '<sup>%s</sup>' % g.replace('-', '−')
        if x[0] != '\\' or x == '\\':
            if tekst: return H.escape(x, quote=False)
            x = re.sub(r'\s+', ' ', x)
            x = re.sub(r'\s*([=<>])\s*', r' \1 ', x)
            x = re.sub(r'(?<=\S) ?([+]) ?(?=\S|$)|^ ?([+]) ', lambda m: ' + ', x) if len(x.strip()) > 1 or x != '+' else x
            return H.escape(re.sub(r'(?<![A-Za-z])-|-(?![A-Za-z])', '−', x), quote=False)
        k = x[1:]
        if k in ('frac', 'dfrac', 'tfrac'):
            a = self.grupa(); b = self.grupa()
            return '<span class="wz-fr"><span>%s</span><i>/</i><span>%s</span></span>' % (a, b)
        if k == 'sqrt': return '√<span class="wz-pier">%s</span>' % self.grupa()
        if k == 'boxed': return '<span class="wz-ramka">%s</span>' % self.grupa()
        if k in ('xrightarrow', 'xrightleftharpoons'):
            dol = ''
            if self.pod() == '[':
                self.i += 1; dol = self.ciag(']'); self.i += 1
            return ' <span class="wz-str"><span>%s</span><b>%s</b>%s</span> ' % (self.grupa(), '⟶' if k == 'xrightarrow' else '⇌', '<span>%s</span>' % dol if dol else '')
        if k in PROSTE: return self.grupa(tekst=True)
        if k in SYM: return SYM[k]
        if k in (',', ';', ':', ' ', '~'): return '\u00a0'
        if k == '!': return ''
        if k == '\\': return '<br>'
        if len(k) == 1 and not k.isalpha(): return H.escape(k, quote=False)
        NIEZNANE.add(x); print('OSTRZEŻENIE wzory: nieznane polecenie', x, file=sys.stderr)
        return H.escape(k)
    def ciag(self, kon=None, tekst=False):
        o = []
        while self.i < len(self.t) and self.t[self.i] != kon: o.append(self.jeden(tekst))
        return ''.join(o)

def wzor(s):
    r = _P(s.strip()).ciag()
    r = re.sub(r'[ ]{2,}', ' ', r)
    return re.sub(r'^\s+|\s+$', '', r)

_CALY = re.compile(r'\s*(?:\$\$(.+?)\$\$|\\\[(.+?)\\\])\s*', re.S)
_W = re.compile(r'\$\$(.+?)\$\$|\\\((.+?)\\\)|\\\[(.+?)\\\]|(?<![\\$\w])\$(?=[^\s$])([^$\n]*?[\\^_{][^$\n]*?)(?<=\S)\$(?![\w$])', re.S)

def zamien(s, keep=lambda x: x):
    """podmienia wzory w tekście; cały akapit = jeden wzór → wyśrodkowana ramka"""
    if '$' not in s and '\\(' not in s and '\\[' not in s: return s
    if re.fullmatch(r'\s*(?:\$\$(?:(?!\$\$).)+\$\$\s*)+|\s*\\\[(?:(?!\\\]).)+\\\]\s*', s, re.S):   # same wzory (jeden lub kilka pod rząd)
        return _CALY.sub(lambda m: keep('<span class="wz wz-blok">%s</span>' % wzor(m.group(1) or m.group(2))), s)
    return _W.sub(lambda m: keep('<span class="wz">%s</span>' % wzor(next(x for x in m.groups() if x))), s)

if __name__ == '__main__':
    T = [(r'$$n = \frac{m}{M}$$', '<span class="wz wz-blok">n = <span class="wz-fr"><span>m</span><i>/</i><span>M</span></span></span>'),
         (r'x $$2\,\text{Mg} + \text{O}_2 \rightarrow 2\,\text{MgO}$$ y', 'x <span class="wz">2\u00a0Mg + O<sub>2</sub> → 2\u00a0MgO</span> y'),
         (r'$N_A = 6{,}02 \cdot 10^{23}$', '<span class="wz">N<sub>A</sub> = 6,02 · 10<sup>23</sup></span>'),
         (r'$H^+ + OH^-$', '<span class="wz">H<sup>+</sup> + OH<sup>−</sup></span>'),
         ('cena 5$ i 10$', 'cena 5$ i 10$')]
    zle = 0
    for a, b in T:
        r = zamien(a)
        if r != b: zle += 1; print('FAIL', a, '\n  jest ', r, '\n  ma być', b)
    print('wzory: %d/%d OK' % (len(T) - zle, len(T))); sys.exit(1 if zle else 0)
