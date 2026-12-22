"""Kurs z eksport/kurs_telefon.py KATALOG: odnośniki, błędy JS, wyszukiwarka. Użycie: kurs_odnosniki.py KATALOG (ma być „zle 0”)."""
from playwright.sync_api import sync_playwright
import glob,os,sys
K=os.path.abspath(sys.argv[1])+'/';n=z=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':360,'height':800});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:90]))
    for f in sorted(glob.glob(K+'**/*.html',recursive=True)):
        er.clear();pg.goto('file://'+f);w,h,c=pg.evaluate("[document.documentElement.scrollWidth,[...document.links].map(a=>a.getAttribute('href')),!!document.querySelector('a.lk-subj')||/index/.test(location.href)]")
        for a in h:
            if a[:1] in '#' or ':' in a[:8]:continue
            n+=1
            if not os.path.exists(os.path.join(os.path.dirname(f),a.split('#')[0])):print('ZLY',f,a);z+=1
        if er or w>360 or not c:print(f,er,w,c);z+=1
    print('odnosniki',n,'zle',z)
    pg.goto('file://'+K+'index.html');pg.click('#p-che');pg.click('.w >> nth=5');pg.evaluate("scrollTo(0,document.body.scrollHeight)");pg.click('#lkZrob');pg.click('.lk-do-spisu >> nth=1');pg.wait_for_timeout(300);print(pg.inner_text('#p-che'));pg.fill('#q','pitagoras');pg.click('#wynL a');pg.wait_for_timeout(200);print(pg.url)
