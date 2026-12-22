from playwright.sync_api import sync_playwright
from PIL import Image
import os
N=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/polski/html/'
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f in('POL.08.P03.przecinek','POL.08.P01.ortografia_nie_i_zasady_2026'):
        c=b.new_context(viewport={'width':360,'height':900});pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+N+f+'.html')
        for x in pg.query_selector_all('.quiz-q'):x.evaluate("x=>x.querySelector('.quiz-opt[data-a=\"'+x.dataset.ok+'\"]').click()")
        for h in pg.query_selector_all('[data-klocek]'):
            h.scroll_into_view_if_needed();pg.wait_for_timeout(150)
            def s():
                h.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
            if h.get_attribute('data-klocek')=='pis-przecinek':
                n=0
                while 1:
                    w=h.query_selector_all('.z button')
                    if n==1 or len(w)>25: w[1].click();w[0].click()
                    h.query_selector('.b button').click();n+=1
                    if n==2 or len(w)>25:s()
                    t=h.query_selector('.w').inner_text()
                    print(t[:60],'|',''.join(x.inner_text()+' ' for x in w)[:90])
                    g=h.query_selector('.b button')
                    if g.inner_text()!='Następne':break
                    g.click()
            else:
                n=0
                while 1:
                    h.query_selector('.b button').click();n+=1
                    if n==3:s()
                    g=h.query_selector('.b button')
                    if g.inner_text()!='Następny':break
                    g.click()
                print(n,h.inner_text()[-120:].replace('\n',' '))
        print(f,pg.inner_text('.quiz-score')[:20],er,pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).length]"))
        pg.evaluate("document.getElementById('spojniki')?.scrollIntoView()||document.getElementById('nie')?.scrollIntoView()")
        pg.wait_for_timeout(600);pg.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
o=Image.new('RGB',(366*len(im),max(i.height for i in im)),'#888')
for k,i in enumerate(im):o.paste(i,(k*366,0))
o.save('i.png')
