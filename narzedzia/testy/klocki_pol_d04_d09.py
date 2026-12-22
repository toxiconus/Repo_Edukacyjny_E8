from playwright.sync_api import sync_playwright
from PIL import Image
import os
N=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/polski/html/'
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f in('POL.04.D04.odpowiedz_pelna_i_uzasadnienie','POL.04.D09.krotkie_formy_uzytkowe'):
        c=b.new_context(viewport={'width':360,'height':1100});pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+N+f+'.html')
        for x in pg.query_selector_all('.quiz-q'):x.evaluate("x=>x.querySelector('.quiz-opt[data-a=\"'+x.dataset.ok+'\"]').click()")
        for h in pg.query_selector_all('[data-klocek]'):
            h.scroll_into_view_if_needed();pg.wait_for_timeout(150);nm=h.get_attribute('data-klocek')
            def s():
                h.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
            if nm=='pol-budowa':s();continue
            n=0
            while 1:
                if nm=='pis-elementy':
                    for q in h.query_selector_all('.c button')[:5]:q.click()
                h.query_selector('.b button').click();n+=1
                if n==2:s()
                if nm=='pis-elementy':print(h.query_selector('.w').inner_text()[:200].replace('\n',' '))
                g=h.query_selector('.b button')
                if not g.inner_text().startswith('Nast'):break
                g.click()
            print(nm,n,h.inner_text()[-90:].replace('\n',' '))
        print(f,pg.inner_text('.quiz-score')[:20],er,pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).length]"))
        pg.evaluate("(document.getElementById('wzory')||document.getElementById('polecenie')).scrollIntoView()")
        pg.wait_for_timeout(600);pg.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
o=Image.new('RGB',(366*len(im),max(i.height for i in im)),'#888')
for k,i in enumerate(im):o.paste(i,(k*366,0))
o.save('i.png')
