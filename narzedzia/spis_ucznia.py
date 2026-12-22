"""Spis lekcji przedmiotu dla ucznia (<przedmiot>/html/index.html): działy, wyszukiwarka po tytułach i sekcjach, postęp i wyniki testów.
Używa go zbuduj_wszystkie.py. Postęp zapisuje szablon/lekcja.js w przeglądarce (localStorage „lk:<przedmiot>/<plik>”)."""
import os, re, json, unicodedata, html as H
import lekcja_html as L

# działy: (nazwa, wzorzec kodu) — pierwszy pasujący wygrywa, kolejność = kolejność w spisie
DZIALY = {
    'bio': [('Komórka i energia', r'L00\d'), ('Genetyka', r'(L01\d|L02\d|B1b)'), ('Człowiek: pełne lekcje', r'[UH]\d'), ('Człowiek: wersja zwarta', r'B\d'),
            ('Ewolucja', r'L03\d'), ('Ekologia', r'L04\d'), ('Powtórki i testy do konkursu', r'(REV|TEST)'), ('Na koniec i dla ambitnych', r'.')],
    'che': [('Fundamenty', r'(F\d|FIZ)'), ('Obliczenia i zestawy zbiorcze', r'C\d'), ('Układ okresowy', r'P\d'), ('Tlenki, kwasy, zasady, sole', r'N\d'), ('Roztwory i stechiometria', r'R\d'),
            ('Jony w roztworach', r'J\d'), ('Chemia organiczna', r'O\d'), ('Metale i redoks', r'X\d'), ('Elektrochemia', r'E\d'), ('Energia, szybkość, równowaga', r'K\d'),
            ('Chemia jądrowa', r'A\d'), ('Doświadczenia', r'LAB'), ('Powtórki', r'REV'), ('Konkurs LKO', r'LKO'), ('Pozostałe', r'.')],
    'pol': [('Próbny egzamin', r'E\d'), ('Lektury klas VII–VIII', r'K\d'), ('Lektury klas IV–VI z gramatyką', r'L00[1-6]'), ('Części mowy i składnia', r'G\d'), ('Środki stylistyczne', r'S\d'),
            ('Czytanie i pisanie na egzaminie', r'D\d'), ('Przeglądy', r'.')],
    'ang': [('Próbny egzamin', r'E\d'), ('Gramatyka', r'L0(0|1|2[0-5])'), ('Pisanie i słownictwo', r'.')],
    'mat': [('Próbny egzamin', r'E\d'), ('Liczby i procenty', r'[LP]\d'), ('Wyrażenia i równania', r'[AR]\d'), ('Geometria', r'G\d'), ('Statystyka i prawdopodobieństwo', r'.')],
    'oli': [('Biologia', r'B'), ('Chemia', r'.')],
}

def _nat(s): return [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', s)]

def wpis(p, fn, meta):
    kod = re.sub(r'^(?:POL|PL|MAT|ANG)[-.]', '', meta.get('kod', '') or '')
    tyt = re.sub(r'<[^>]+>', '', L.m.inline(meta.get('tytul', '') or fn)).strip()
    for i, (n, w) in enumerate(DZIALY[p]):
        if re.match(w, kod): break
    return {'f': fn, 'kod': kod, 't': tyt, 'd': i, 'dn': n, 's': [x for x in meta.get('_sekcje', []) if not re.match(r'(?i)(jak pracować|spis treści|źródła|co dalej)', x[1])],
            'szkic': 'Materiał roboczy' in meta.get('opis', '')}

def kotwica(n): return re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFD', n.lower().replace('ł', 'l')).encode('ascii', 'ignore').decode()).strip('-')

def uloz(rows): return sorted(rows, key=lambda r: (r['d'], r['szkic'], _nat(r['kod']), _nat(r['f'])))

def pasek(doc):
    """Nazwa przedmiotu w górnym pasku lekcji prowadzi do spisu przedmiotu."""
    return re.sub(r'<span class="lk-subj">(.*?)</span>', r'<a class="lk-subj" href="index.html" aria-label="Wszystkie lekcje przedmiotu">\1</a>', doc, count=1)

def nawigacja(rows, i):
    def a(k, kl, et):
        if not 0 <= k < len(rows): return '<span></span>'
        r = rows[k]; return '<a class="%s" href="%s"><small>%s</small>%s</a>' % (kl, H.escape(r['f']), et, H.escape(r['t']))
    return '<div class="lk-dalej">%s%s</div><a class="lk-do-spisu" href="index.html">Wszystkie lekcje</a><a class="lk-do-spisu" href="../../index.html">Strona główna</a>' % (a(i - 1, 'lk-pop', 'Poprzednia'), a(i + 1, 'lk-nast', 'Następna'))

CSS = """:root{--bg:#f6f7f9;--card:#fff;--ink:#1a2332;--mut:#5b6773;--line:#dde2e8;--c:%(acc)s;--soft:color-mix(in srgb,var(--c) 10%%,var(--card))}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#11161c;--card:#19212a;--ink:#e6ebf0;--mut:#a3aeb9;--line:#2f3a46;--c:%(accd)s}}
:root[data-theme=dark]{--bg:#11161c;--card:#19212a;--ink:#e6ebf0;--mut:#a3aeb9;--line:#2f3a46;--c:%(accd)s}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Inter,system-ui,sans-serif}main{max-width:860px;margin:0 auto;padding:22px 16px 60px}
h1{font-size:28px;line-height:1.2;margin:0 0 4px;text-wrap:balance}section{scroll-margin-top:130px}h2{font-size:17px;margin:30px 0 8px;display:flex;justify-content:space-between;align-items:baseline;gap:12px}h2 small{font-weight:500;font-size:13px;color:var(--mut);font-variant-numeric:tabular-nums}
.przed{display:flex;gap:6px 14px;flex-wrap:wrap;margin:0 0 18px;font-size:14px}.przed a{color:var(--mut)}.przed b{color:var(--c)}.pod{color:var(--mut);margin:0 0 16px}
.szuk{position:sticky;top:0;z-index:2;background:var(--bg);padding:8px 0;margin:0 0 4px}
input{width:100%%;font:inherit;padding:12px 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:inherit}input:focus{outline:2px solid var(--c);outline-offset:1px;border-color:transparent}
.f{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 0}.f button{font:inherit;font-size:14px;min-height:40px;padding:6px 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:inherit;cursor:pointer}.f button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:var(--card);font-weight:600}
.wroc{display:block;padding:14px 16px;margin:14px 0 0;border-radius:12px;background:var(--soft);color:inherit;text-decoration:none}.wroc small{display:block;color:var(--mut)}.wroc b{color:var(--c)}
ul.l{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:12px;background:var(--card);overflow:hidden}ul.l>li+li{border-top:1px solid var(--line)}
.w{display:grid;grid-template-columns:minmax(3.6em,auto) 1fr auto;gap:2px 12px;align-items:center;padding:12px 14px;color:inherit;text-decoration:none;position:relative;min-height:48px}.w:hover,.w:focus-visible{background:var(--soft);outline:none}
.w .k{color:var(--c);font-weight:700;font-size:13px;overflow-wrap:anywhere;max-width:6.5em}.w .t{font-weight:600;overflow-wrap:anywhere}.w .szk{font-weight:500;font-size:12.5px;color:var(--mut)}.w .st{font-size:13px;color:var(--mut);text-align:right;font-variant-numeric:tabular-nums}
.w i{position:absolute;left:0;bottom:0;height:3px;background:var(--c);border-radius:0 3px 0 0}.zr .st{color:var(--c);font-weight:700}
.sek{padding:0 14px 10px calc(3.6em + 26px);display:grid;gap:4px;font-size:14px}.sek a{color:var(--c);padding:4px 0}.nic{color:var(--mut);padding:24px 0}
@media(max-width:480px){.w{grid-template-columns:1fr auto}.w .k{grid-column:1/-1;max-width:none}.sek{padding-left:14px}}"""

JS = """(function(){var $=function(s){return [].slice.call(document.querySelectorAll(s))},norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/\\u0142/g,'l')};
try{var z=localStorage.getItem('lekcja-motyw');if(z)document.documentElement.setAttribute('data-theme',z)}catch(e){}
var W=$('.l>li').map(function(li){var a=li.querySelector('.w'),s=JSON.parse(li.getAttribute('data-s')||'[]');return{li:li,a:a,s:s,n:norm(a.textContent),sn:s.map(function(x){return norm(x[1])}),d:{}}}),q='',fl='all';
function dane(){var ost=null;W.forEach(function(w){try{w.d=JSON.parse(localStorage.getItem('lk:'+w.li.getAttribute('data-k'))||'{}')||{}}catch(e){w.d={}}
 var d=w.d,st=w.a.querySelector('.st'),t=[];if(d.w)t.push('test '+d.w[0]+'/'+d.w[1]);if(d.z)t.push('\\u2713 zrobione');else if(d.m>2)t.push(d.m+'%');st.textContent=t.join(' · ');
 w.li.classList.toggle('zr',!!d.z);var i=w.a.querySelector('i');i.style.width=(d.z?100:(d.m||0))+'%';if(d.t&&!d.z&&(!ost||d.t>ost.d.t))ost=w});
 var r=document.getElementById('wroc');if(ost&&ost.d.m>2){r.hidden=false;r.href=ost.a.getAttribute('href');r.innerHTML='<small>Wróć do ostatniej lekcji</small><b></b>';r.lastChild.textContent=ost.a.querySelector('.t').textContent+' ('+ost.d.m+'%)'}else r.hidden=true;
 $('section').forEach(function(s){var l=s.querySelectorAll('.l>li');s.querySelector('h2 small').textContent=s.querySelectorAll('.l>li.zr').length+' z '+l.length})}
function pokaz(){var ile=0,sl=norm(q).split(/\\s+/).filter(Boolean);W.forEach(function(w){var d=w.d,ok=fl==='all'||(fl==='zr'&&d.z)||(fl==='tr'&&!d.z&&d.m>2)||(fl==='nowe'&&!d.z&&!(d.m>2));
 var tyt=sl.every(function(x){return w.n.indexOf(x)>=0}),se=[];if(sl.length&&q.trim().length>1)w.sn.forEach(function(x,i){if(se.length<4&&sl.every(function(y){return x.indexOf(y)>=0}))se.push(w.s[i])});
 var on=ok&&(tyt||se.length>0);w.li.hidden=!on;if(on)ile++;var b=w.li.querySelector('.sek');if(b)b.remove();
 if(on&&se.length){b=document.createElement('div');b.className='sek';se.forEach(function(x){var a=document.createElement('a');a.href=w.a.getAttribute('href')+'#'+x[0];a.textContent=x[1];b.appendChild(a)});w.li.appendChild(b)}});
 $('section').forEach(function(s){s.hidden=!s.querySelector('.l>li:not([hidden])')});document.getElementById('nic').hidden=ile>0}
document.getElementById('q').addEventListener('input',function(){q=this.value;pokaz()});
$('.f button').forEach(function(b){b.onclick=function(){fl=b.dataset.f;$('.f button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});pokaz()}});
window.addEventListener('pageshow',function(){dane();pokaz()});dane();pokaz()})();"""

INNE = [('mat', 'matematyka'), ('pol', 'polski'), ('ang', 'angielski'), ('che', 'chemia'), ('bio', 'biologia'), ('oli', 'olimpiada')]

def _odm(n): return 'lekcja' if n == 1 else 'lekcje' if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else 'lekcji'

def strona(p, rows):
    css = L.rd(os.path.join(L.SZ, 'motywy', p + '.css'))
    ac = re.findall(r'--accent:\s*(#[0-9a-fA-F]{6})', css); acc = ac[0]; accd = ac[1] if len(ac) > 1 else ac[0]
    sek = []; dz = None
    for r in rows:
        if r['d'] != dz:
            if dz is not None: sek.append('</ul></section>')
            dz = r['d']; sek.append('<section id="%s"><h2>%s <small></small></h2><ul class="l">' % (kotwica(r['dn']), H.escape(r['dn'])))
        sek.append('<li data-k="%s/%s" data-s="%s"><a class="w" href="%s"><span class="k">%s</span><span class="t">%s%s</span><span class="st"></span><i></i></a></li>' % (
            p, H.escape(r['f'][:-5]), H.escape(json.dumps(r['s'], ensure_ascii=False, separators=(',', ':')), quote=True), H.escape(r['f']), H.escape(r['kod']), H.escape(r['t']),
            ' <span class="szk">(materiał roboczy)</span>' if r['szkic'] else ''))
    sek.append('</ul></section>')
    przed = ''.join('<b>%s</b>' % L.PRZEDMIOTY[k] if k == p else '<a href="../../%s/html/index.html">%s</a>' % (kat, L.PRZEDMIOTY[k]) for k, kat in INNE)
    return ('<!DOCTYPE html>\n<html lang="pl"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>%s: lekcje</title><style>%s</style></head><body><main>'
            '<nav class="przed" aria-label="Przedmioty"><a href="../../index.html">Strona główna</a>%s</nav><h1>%s</h1><p class="pod">%d %s. Postęp i wyniki testów zapisują się w tej przeglądarce.</p>'
            '<a id="wroc" class="wroc" hidden></a><div class="szuk"><input id="q" type="search" placeholder="Szukaj tematu, np. %s" aria-label="Szukaj lekcji i sekcji"/>'
            '<div class="f" role="group" aria-label="Pokaż lekcje"><button type="button" data-f="all" aria-pressed="true">Wszystkie</button><button type="button" data-f="tr" aria-pressed="false">Zaczęte</button><button type="button" data-f="zr" aria-pressed="false">Zrobione</button><button type="button" data-f="nowe" aria-pressed="false">Nowe</button></div></div>'
            '%s<p id="nic" class="nic" hidden>Nic nie pasuje. Spróbuj krótszego słowa albo wybierz „Wszystkie”.</p></main><script>%s</script></body></html>\n') % (
        L.PRZEDMIOTY[p], CSS % {'acc': acc, 'accd': accd}, przed, L.PRZEDMIOTY[p], len(rows), _odm(len(rows)),
        {'bio': 'osmoza', 'che': 'szereg aktywności', 'pol': 'imiesłów', 'ang': 'passive', 'mat': 'Pitagoras', 'oli': 'homeostaza'}[p], '\n'.join(sek), JS)
