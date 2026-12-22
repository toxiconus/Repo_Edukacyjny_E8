from playwright.sync_api import sync_playwright
from PIL import Image
import os
N=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/polski/html/'
im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':360,'height':1300});pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('file://'+N+'POL.04.D13.zadania_przekrojowe_i_pulapki.html')
    for x in pg.query_selector_all('.quiz-q'):x.evaluate("x=>x.querySelector('.quiz-opt[data-a=\"'+x.dataset.ok+'\"]').click()")
    h=pg.query_selector('[data-klocek]');S=h.query_selector_all('.t select');v=[1,1,1,0,1,1,1,1,2,1,0,1,0,0,3,1,2]
    for s,q in zip(S,v):s.select_option(str(q))
    h.query_selector('.y').select_option('15');h.scroll_into_view_if_needed();h.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
    print(sum(v),h.query_selector('.w').inner_text())
    for a in('tekst1','jezyk','formy','klucz'):
        pg.evaluate("a=>{document.querySelectorAll('details').forEach(d=>d.open=true);document.getElementById(a).scrollIntoView()}",a);pg.wait_for_timeout(600);pg.screenshot(path='t.png');im.append(Image.open('t.png').convert('RGB'))
    pg.reload();print(pg.inner_text('[data-klocek] .w')[:30],pg.inner_text('.quiz-score')[:20],er,pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).length]"))
o=Image.new('RGB',(366*len(im),max(i.height for i in im)),'#888')
for k,i in enumerate(im):o.paste(i,(k*366,0))
o.save('i.png')
