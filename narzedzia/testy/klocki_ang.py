"""Klocki angielskiego: przechodzi wszystkie zestawy ang-wybor i przełącza modele. Użycie: klocki_ang.py plik.html … ; kolaż i.png w bieżącym katalogu."""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f in sys.argv[1:]:
        pg=b.new_page(viewport={'width':360,'height':900});er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+f)
        for x in pg.query_selector_all('.quiz-q'):x.evaluate("x=>x.querySelector('.quiz-opt[data-a=\"'+x.dataset.ok+'\"]').click()")
        for h in pg.query_selector_all('[data-klocek]'):
            h.scroll_into_view_if_needed();pg.wait_for_timeout(150);nm=h.get_attribute('data-klocek')
            def s():
                h.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
            if nm=='ang-wybor':
                n=0
                while 1:
                    if n==1:s()
                    h.query_selector_all('.b button')[1].click();n+=1;print('  ',h.query_selector('.z').inner_text())
                    if n==1:s()
                    g=h.query_selector('.b button')
                    if g.inner_text()!='Następne':break
                    g.click()
            elif nm=='ang-przedimek':
                for dr in ('Tak','Nie Nie','Nie Tak Tak','Nie Tak Nie'):
                    for o in dr.split():h.query_selector(f'.b button:has-text("{o}")').click()
                    print('  ',dr,'->',h.query_selector('.z').inner_text().split(chr(10))[0]);
                    if len(dr)>8:s()
                    h.query_selector('.b button').click()
            elif nm=='ang-porownanie':
                for c in h.query_selector_all('.a button'):
                    c.click();print('  ',h.query_selector('.z').inner_text().replace(chr(10),' | ')[:150])
                h.query_selector_all('.a button')[0].click();s();pg.evaluate("h=>{const r=h.querySelectorAll('input[type=range]');r[1].value=r[0].value;r[1].dispatchEvent(new Event('input',{bubbles:true}))}",h);print('  ',h.query_selector('.z').inner_text()[:80]);s()
            elif nm in('ang-stopnie','ang-osoby','ang-strzalki'):
                for j,c in enumerate(h.query_selector_all('.a button')):
                    c.click();print('  ',h.query_selector('.z').inner_text().replace(chr(10),' '))
                    if nm=='ang-strzalki' or j==2:s()
            elif nm=='ang-lodowka':
                for j in range(4):
                    h.query_selector_all('.a button')[j].click()
                    for i in range(len(h.query_selector_all('.i button'))):
                        h.query_selector_all('.i button')[i].click()
                        if j in(0,2):print('  ',h.query_selector('.z').inner_text().replace(chr(10),' | ')[:170])
                        if (j,i) in((0,1),(1,3),(2,1),(3,2)):s()
            elif nm=='ang-sklejanie':
                for c in h.query_selector_all('.a button'):
                    c.click()
                    for i in range(3):
                        h.query_selector('.b button').click()
                        if i==1:s()
                    print('  ',h.query_selector('.z').inner_text().split(chr(10))[0]);s()
            elif nm in('ang-mnoga','ang-apostrof','ang-czestosc'):
                R=h.query_selector_all('.i button') or [None]
                for j,c in enumerate(h.query_selector_all('.a button')):
                    c.click()
                    for i,e in enumerate(R):
                        if e:e.click()
                        print('  ',h.query_selector('.z').inner_text().replace(chr(10),' ')[:150])
                        if nm=='ang-apostrof' and i==j%2 or nm!='ang-apostrof' and j in(2,5):s()
            elif nm=='ang-przyimki':
                for c in h.query_selector_all('.c button'):c.click();s()
            else:
                for c in h.query_selector_all('button'):c.click();print('  ',h.query_selector('.z').inner_text().replace('\n',' '))
                s()
        print(f[-40:],pg.inner_text('.quiz-score')[:14],er,pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).length]"))
        for a in('czasy','typ1','rozszerzenie'):
            if pg.query_selector('#'+a):pg.evaluate("a=>document.getElementById(a).scrollIntoView()",a);pg.wait_for_timeout(600);pg.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
o=Image.new('RGB',(366*len(im),max(i.height for i in im)),'#888')
for k,i in enumerate(im):o.paste(i,(k*366,0))
o.save('i.png')
