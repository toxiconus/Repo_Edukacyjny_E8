from playwright.sync_api import sync_playwright
from PIL import Image
import os
N=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/polski/html/'
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f in('POL.04.D05.rozprawka','POL.04.D06.opowiadanie_tworcze'):
        c=b.new_context(viewport={'width':360,'height':850});pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+N+f+'.html')
        for x in pg.query_selector_all('.quiz-q'):x.evaluate("x=>x.querySelector('.quiz-opt[data-a=\"'+x.dataset.ok+'\"]').click()")
        for h in pg.query_selector_all('[data-klocek]'):
            nm=h.get_attribute('data-klocek');h.scroll_into_view_if_needed();pg.wait_for_timeout(200)
            def s():
                h.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
            if nm=='pis-model':
                print(h.query_selector_all('div')[-1].inner_text()[:80]);h.query_selector_all('button')[3].click();h.query_selector_all('p span')[4].click();s()
                print([ (x.click(),h.inner_text()[-75:].replace('\n',' '))[1] for x in h.query_selector_all('button')])
            elif nm=='pis-ocena':
                for i in range(5):
                    h.query_selector_all('button')[0].click()
                    if i==1:s()
                    if i<4:h.query_selector_all('button')[0].click()
                print(h.inner_text()[-110:])
            elif nm=='pis-warsztat':
                t=h.query_selector('textarea');t.fill('Wyraz razem '*95+'\n\nDrugi akapit tutaj');pg.wait_for_timeout(600);s();h.query_selector('input').click()
        pg.reload();print(f,len(pg.input_value('textarea')),pg.is_checked('[data-klocek=pis-warsztat] input'),pg.inner_text('.quiz-score')[:20],er,pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).length]"))
o=Image.new('RGB',(336*len(im),max(i.height for i in im)),'#888')
for k,i in enumerate(im):o.paste(i,(k*336,0))
o.crop((0,0,o.width,1500)).save('i.png')
