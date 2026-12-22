"""Wszystkie strony */html/*.html przy 360 px: błędy JS, szerokość, etykiety. Ostatnia linia: liczba stron i liczba złych (ma być 0)."""
from playwright.sync_api import sync_playwright
import glob,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');n=0;bad=0
    for f in sorted(glob.glob(R+'*/html/*.html')):
        pg=b.new_page(viewport={'width':360,'height':800});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:90]));pg.goto('file://'+f);n+=1
        o=pg.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('th,.card-label')].filter(e=>getComputedStyle(e).textTransform=='uppercase').length,[...document.querySelectorAll('.card-label')].filter(e=>e.scrollWidth>e.parentElement.clientWidth+2).length]")
        if er or o[0]>360 or o[1] or o[2]:print(f[-45:],er,o);bad+=1
        pg.close()
    print(n,bad)
