#!/usr/bin/env python3
"""Główna strona kursu (index.html w katalogu głównym): przedmioty, działy, wspólna wyszukiwarka, „wróć do lekcji”, terminy.
Dane bierze z gotowych spisów <przedmiot>/html/index.html (spis_ucznia.py), więc uruchamiać po zbuduj_wszystkie.py (robi to samo).
Postęp: localStorage „lk:<przedmiot>/<plik>”, zapisywany przez szablon/lekcja.js. Nie edytować index.html ręcznie."""
import os, re, json, html as H
import lekcja_html as L, spis_ucznia as SP

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# terminy: (data ISO, tytuł, opis, link); po dacie znikają same. Źródło: olimpiada/PRIORYTETY.md (terminarz LKO 2026/27)
TERMINY = [('2027-02-24', 'Konkurs z biologii, etap wojewódzki', 'Powtórki i testy do konkursu', 'biologia/html/index.html#powtorki-i-testy-do-konkursu'),
           ('2027-02-26', 'Konkurs z chemii, etap wojewódzki', 'Lekcje konkursowe LKO', 'chemia/html/index.html#konkurs-lko')]

def dane():
    out = []
    for p, kat in SP.INNE:
        s = open(os.path.join(R, kat, 'html', 'index.html'), encoding='utf-8').read(); dz = []; n = 0
        for sid, naz, tr in re.findall(r'<section id="([^"]+)"><h2>(.*?) <small></small></h2>(.*?)</section>', s, re.S):
            le = [[H.unescape(f), H.unescape(k), H.unescape(re.sub(r'<[^>]+>', '', t)), json.loads(H.unescape(se))] for se, f, k, t in
                  re.findall(r'<li data-k="[^"]*" data-s="([^"]*)"><a class="w" href="([^"]+)"><span class="k">(.*?)</span><span class="t">(.*?)</span><span class="st">', tr)]
            assert len(le) == tr.count('<li '), (p, naz)
            dz.append([sid, H.unescape(naz), le]); n += len(le)
        assert n, p
        css = L.rd(os.path.join(L.SZ, 'motywy', p + '.css')); ac = re.findall(r'--accent:\s*(#[0-9a-fA-F]{6})', css)
        out.append({'p': p, 'kat': kat, 'n': L.PRZEDMIOTY[p], 'dz': dz, 'ile': n, 'ac': ac[0], 'acd': ac[1] if len(ac) > 1 else ac[0]})
    return out

CSS = """:root{--bg:#fff;--ink:#17202b;--mut:#56626f;--line:#dbe1e7;--soft:#f1f4f7}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#11161c;--ink:#e6ebf0;--mut:#a3aeb9;--line:#2f3a46;--soft:#19212a}}
:root[data-theme=dark]{--bg:#11161c;--ink:#e6ebf0;--mut:#a3aeb9;--line:#2f3a46;--soft:#19212a}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Inter,system-ui,sans-serif}
main{max-width:1000px;margin:0 auto;padding:22px 16px 56px}a{color:inherit}a:focus-visible,button:focus-visible{outline:3px solid #2a6fdb;outline-offset:2px}
h1{font-size:32px;line-height:1.1;margin:0 0 14px;text-wrap:balance}h2{font-size:19px;line-height:1.25;margin:34px 0 10px}
.gora{display:flex;justify-content:space-between;align-items:start;gap:12px}.gora button{flex:none;width:44px;height:44px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:inherit;cursor:pointer}
.szuk{position:sticky;top:0;z-index:2;background:var(--bg);padding:8px 0}
input{width:100%;font:inherit;min-height:50px;padding:12px 14px;border:1.5px solid var(--mut);border-radius:10px;background:var(--bg);color:inherit}input:focus{outline:3px solid #2a6fdb;outline-offset:1px}
.pr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0 0}@media(min-width:720px){.pr{grid-template-columns:repeat(3,minmax(0,1fr))}h1{font-size:40px}}
.pr a{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:14px;border-radius:12px;background:var(--a);color:#fff;text-decoration:none}.pr a:hover{filter:brightness(1.1)}
.pr b{font-size:19px;line-height:1.2;overflow-wrap:anywhere}.pr small{font-size:14px}.pas{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.3);margin-top:8px;overflow:hidden}.pas i{display:block;height:100%;width:0;background:#fff}
.li{list-style:none;margin:0;padding:0}.li a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 12px;align-items:center;min-height:52px;padding:10px 0;border-top:1px solid var(--line);text-decoration:none}.li a:hover b{text-decoration:underline}
.li b{font-weight:600;overflow-wrap:anywhere}.li small{grid-column:1;color:var(--mut);font-size:14px}.li span{grid-column:2;grid-row:1/span 2;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.li .s{padding:4px 0 10px;display:grid;gap:2px}.li .s a{display:block;min-height:0;padding:7px 0 7px 14px;border:0;font-size:15px;text-decoration:underline;text-underline-offset:3px;color:var(--ac)}
details{border-top:1px solid var(--line)}details:last-of-type{border-bottom:1px solid var(--line)}summary{display:flex;align-items:center;gap:10px;min-height:52px;cursor:pointer;font-weight:600;list-style:none}summary::-webkit-details-marker{display:none}
summary::before{content:"";width:12px;height:12px;border-radius:3px;background:var(--ac)}summary::after{content:"+";margin-left:auto;font-size:22px;font-weight:400;color:var(--mut)}details[open] summary::after{content:"\\2212"}
details .li{padding:0 0 10px 22px}details .li a{min-height:46px;padding:8px 0}
.ac{--ac:var(--a)}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ac{--ac:var(--d)}}:root[data-theme=dark] .ac{--ac:var(--d)}
.mut{color:var(--mut)}.stopka{margin-top:36px;font-size:14px;color:var(--mut)}"""

JS = r"""(function(){var D=JSON.parse(document.getElementById('dane').textContent),$=function(i){return document.getElementById(i)},H=document.documentElement;
var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l')};
var el=function(t,x,c){var e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
try{var z=localStorage.getItem('lekcja-motyw');if(z)H.setAttribute('data-theme',z)}catch(e){}
$('motyw').onclick=function(){var c=H.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),t=c==='dark'?'light':'dark';H.setAttribute('data-theme',t);try{localStorage.setItem('lekcja-motyw',t)}catch(e){}};
var W=[];D.forEach(function(p){p.dz.forEach(function(d){d[2].forEach(function(l){W.push({p:p,dz:d,h:p.kat+'/html/'+encodeURIComponent(l[0]),k:'lk:'+p.p+'/'+(l[4]||l[0].replace(/\.html$/,'')),kod:l[1],t:l[2],s:l[3],n:norm(l[1]+' '+l[2]),sn:l[3].map(function(x){return norm(x[1])}),d:{}})})})});
function wiersz(w,prawo){var li=el('li',null,'ac'),a=el('a');li.style.cssText='--a:'+w.p.ac+';--d:'+w.p.acd;a.href=w.h;a.appendChild(el('b',w.t));a.appendChild(el('small',w.p.n+(w.kod?' · '+w.kod:'')));if(prawo)a.appendChild(el('span',prawo));li.appendChild(a);return li}
function stan(w){var t=[];if(w.d.w)t.push('test '+w.d.w[0]+'/'+w.d.w[1]);if(w.d.z)t.push('✓ zrobione');else if(w.d.m>2)t.push(w.d.m+'%');return t.join(' · ')}
function postep(){W.forEach(function(w){try{w.d=JSON.parse(localStorage.getItem(w.k)||'{}')||{}}catch(e){w.d={}}});
 D.forEach(function(p){var l=W.filter(function(w){return w.p===p}),z=l.filter(function(w){return w.d.z}).length,a=$('p-'+p.p);a.querySelector('small').textContent=z?'Zrobione '+z+' z '+l.length:a.dataset.ile;a.querySelector('i').style.width=100*z/l.length+'%'});
 var o=W.filter(function(w){return w.d.t&&!w.d.z&&w.d.m>2}).sort(function(a,b){return b.d.t-a.d.t}).slice(0,3);$('wroc').hidden=!o.length;$('wrocL').replaceChildren.apply($('wrocL'),o.map(function(w){return wiersz(w,w.d.m+'%')}))}
function terminy(){var n=new Date(),dz=new Date(n.getFullYear(),n.getMonth(),n.getDate()),jest=0;[].forEach.call(document.querySelectorAll('#terL li'),function(li){var x=li.dataset.d.split('-'),r=Math.round((new Date(+x[0],x[1]-1,+x[2])-dz)/864e5);li.hidden=r<0;if(r>=0)jest=1;li.querySelector('span').textContent=r===0?'dziś':r===1?'jutro':'za '+r+' dni'});$('ter').hidden=!jest}
function szukaj(){var q=$('q').value.trim(),sl=norm(q).split(/\s+/).filter(Boolean),on=q.length>1;$('dom').hidden=on;$('wyn').hidden=!on;if(!on)return;
 var ma=function(x){return sl.every(function(y){return x.indexOf(y)>=0})},a=[],b=[];W.forEach(function(w){var t=ma(w.n),s=[];w.sn.forEach(function(x,i){if(s.length<3&&ma(x))s.push(w.s[i])});if(t||s.length)(t?a:b).push([w,s])});
 var r=a.concat(b);$('ile').textContent=r.length?'Znalezione lekcje: '+r.length:'Nic nie pasuje. Spróbuj krótszego słowa.';
 $('wynL').replaceChildren.apply($('wynL'),r.slice(0,60).map(function(x){var li=wiersz(x[0],stan(x[0]));if(x[1].length){var d=el('div',null,'s');x[1].forEach(function(s){var h=el('a',s[1]);h.href=x[0].h+'#'+s[0];d.appendChild(h)});li.appendChild(d)}return li}))}
$('q').addEventListener('input',szukaj);addEventListener('pageshow',function(){postep();terminy();szukaj()});postep();terminy();szukaj()})();"""

def zbuduj():
    D = dane(); razem = sum(x['ile'] for x in D); e = H.escape
    st = lambda x: '--a:%s;--d:%s' % (x['ac'], x['acd'])
    kafle = ''.join('<a id="p-%s" href="%s/html/index.html" style="%s" data-ile="%d %s"><b>%s</b><span><small>%d %s</small><span class="pas"><i></i></span></span></a>' % (
        x['p'], x['kat'], st(x), x['ile'], SP._odm(x['ile']), e(x['n']), x['ile'], SP._odm(x['ile'])) for x in D)
    dzialy = ''.join('<details class="ac" style="%s"><summary>%s</summary><ul class="li">%s</ul></details>' % (st(x), e(x['n']), ''.join(
        '<li><a href="%s/html/index.html#%s"><b>%s</b><span>%d</span></a></li>' % (x['kat'], d[0], e(d[1]), len(d[2])) for d in x['dz'])) for x in D)
    prob = ''.join('<li><a href="%s/html/%s"><b>%s</b><small>%s</small></a></li>' % (x['kat'], e(l[0]), e(x['n']), e(l[2])) for x in D for d in x['dz'] if d[1] == 'Próbny egzamin' for l in d[2])
    ter = ''.join('<li data-d="%s"><a href="%s"><b>%s</b><small>%s · %s</small><span></span></a></li>' % (d, h, e(t), '.'.join(reversed(d.split('-'))), e(o)) for d, t, o, h in TERMINY)
    for _, _, _, h in TERMINY:
        f, a = h.split('#'); assert 'id="%s"' % a in open(os.path.join(R, f), encoding='utf-8').read(), h
    J = json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    doc = ('<!DOCTYPE html>\n<html lang="pl"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Lekcje: ósma klasa</title>'
           '<meta name="claude:search" content="Strona główna kursu dla ósmej klasy: matematyka, język polski, język angielski, chemia, biologia i olimpiada. Uczeń wybiera przedmiot i dział, szuka tematu we wszystkich lekcjach naraz i wraca do zaczętej lekcji. Kolorowe kafle przedmiotów, pod nimi terminy konkursów, próbny egzamin i lista działów."/>'
           '<style>' + CSS + '</style></head><body><main><div class="gora"><h1>Lekcje dla ósmej klasy</h1><button id="motyw" type="button" aria-label="Przełącz tryb jasny lub ciemny"><svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg></button></div>'
           '<div class="szuk"><input id="q" type="search" placeholder="Szukaj we wszystkich lekcjach" aria-label="Szukaj we wszystkich lekcjach"/></div>'
           '<section id="wyn" hidden><p id="ile" class="mut" role="status"></p><ul id="wynL" class="li"></ul></section><div id="dom">'
           '<nav class="pr" aria-label="Przedmioty">' + kafle + '</nav>'
           '<section id="wroc" hidden><h2>Wróć do lekcji</h2><ul id="wrocL" class="li"></ul></section>'
           '<section id="ter"><h2>Najbliższe terminy</h2><ul id="terL" class="li">' + ter + '</ul></section>'
           '<section><h2>Próbny egzamin, grudzień 2026</h2><ul class="li">' + prob + '</ul></section>'
           '<section><h2>Działy</h2>' + dzialy + '</section>'
           '<p class="stopka">Razem ' + '%d %s' % (razem, SP._odm(razem)) + '. Postęp i wyniki testów zapisują się w tej przeglądarce.</p></div></main>'
           '<script type="application/json" id="dane">' + J + '</script><script>' + JS + '</script></body></html>\n')
    open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(doc)
    print('index.html: %d lekcji, %d działów, %d KB' % (razem, sum(len(x['dz']) for x in D), len(doc.encode()) // 1024))

if __name__ == '__main__': zbuduj()
