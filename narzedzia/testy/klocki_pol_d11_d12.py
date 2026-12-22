from playwright.sync_api import sync_playwright
from PIL import Image
import os
N=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/polski/html/'
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f in('POL.04.D11.lektura_jako_dowod','POL.04.D12.kontrola_jezyka_i_zapisu'):
        c=b.new_context(viewport={'width':360,'height':1100});pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+N+f+'.html')
        for x in pg.query_selector_all('.quiz-q'):x.evaluate("x=>x.querySelector('.quiz-opt[data-a=\"'+x.dataset.ok+'\"]').click()")
        for h in pg.query_selector_all('[data-klocek]'):
            h.scroll_into_view_if_needed();pg.wait_for_timeout(150);nm=h.get_attribute('data-klocek')
            def s():
                h.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
            if nm=='lek-scena':
                h.query_selector_all('.a button')[2].click();h.query_selector_all('.b button')[1].click();s();print(h.inner_text()[-150:])
            elif nm=='pis-korekta':
                sp=h.query_selector_all('.z span[role=button]');sp[0].click()
                for x in sp:
                    if x.inner_text() in('rze','Poszłem','pisze','się.','który','patrząc'):x.click()
                s();h.query_selector('.b button').click();print(h.query_selector('.n').inner_text(),'|',h.query_selector('.z').inner_text());s()
            elif nm=='pis-ocena':
                n=0
                while 1:
                    h.query_selector('.b button').click();n+=1;g=h.query_selector('.b button')
                    if not g.inner_text().startswith('Nast'):break
                    g.click()
                print(n,h.inner_text()[-60:])
        print(f,pg.inner_text('.quiz-score')[:20],er,pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).length]"))
o=Image.new('RGB',(366*len(im),max(i.height for i in im)),'#888')
for k,i in enumerate(im):o.paste(i,(k*366,0))
o.save('i.png')
