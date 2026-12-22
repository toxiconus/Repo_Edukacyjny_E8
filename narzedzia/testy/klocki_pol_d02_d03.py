from playwright.sync_api import sync_playwright
from PIL import Image
import os
N=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/polski/html/'
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f in('POL.04.D02.fakt_opinia_teza_argument_wniosek','POL.04.D03.wnioskowanie_i_laczenie_informacji'):
        c=b.new_context(viewport={'width':360,'height':1100});pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+N+f+'.html')
        for x in pg.query_selector_all('.quiz-q'):x.evaluate("x=>x.querySelector('.quiz-opt[data-a=\"'+x.dataset.ok+'\"]').click()")
        for h in pg.query_selector_all('[data-klocek]'):
            h.scroll_into_view_if_needed();pg.wait_for_timeout(150);nm=h.get_attribute('data-klocek')
            def s():
                h.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
            if nm=='czyt-dane':
                s()
                for a in((3,),(0,),(1,)):
                    b_=h.query_selector_all('button');b_[a[0]].click();s()
                print(h.query_selector('.w').inner_text())
            elif nm=='czyt-dowod':
                for i,k in enumerate([7,6,0,8,9,11]):
                    if i==1:h.query_selector_all('.z span')[2].click()
                    h.query_selector_all('.z span')[k].click()
                    if i==1:s()
                    print(h.query_selector('.w').inner_text()[-60:]);h.query_selector('.b button').click()
            elif nm=='czyt-skrot':
                for k in(1,3,5,2):h.query_selector_all('.z span')[k].click()
                h.query_selector('.b button').click();s()
            elif nm=='czyt-luki':
                for i,x in enumerate(h.query_selector_all('select')):x.select_option('1' if i==1 else '0')
                h.query_selector('button').click();s();h.query_selector_all('select')[1].select_option('0');h.query_selector('button').click();print(h.inner_text()[-90:],h.query_selector('button').inner_text())
            else:
                n=0
                while 1:
                    h.query_selector('.b button').click();n+=1
                    if n==2:s()
                    g=h.query_selector('.b button')
                    if not g.inner_text().startswith('Nast'):break
                    g.click()
                print(n,h.inner_text()[-50:])
        print(f,pg.inner_text('.quiz-score')[:20],er,pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).length]"))
        if 'D09' in f:
            pg.evaluate("document.getElementById('tekst').scrollIntoView()");pg.wait_for_timeout(600);pg.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
o=Image.new('RGB',(366*len(im),max(i.height for i in im)),'#888')
for k,i in enumerate(im):o.paste(i,(k*366,0))
o.save('i.png')
