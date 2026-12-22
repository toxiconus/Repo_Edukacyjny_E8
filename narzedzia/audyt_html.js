// Audyt gotowych lekcji w przeglądarce (telefon 390 px): błędy JS, przewijanie w bok, martwe kotwice i linki, powtórzone id, puste ramki grafik, surowy md/LaTeX w tekście.
// Użycie: ls */html/*.html | NODE_PATH=$(npm root -g) node narzedzia/audyt_html.js      (ok. 400 stron = 2 min; pusty wynik = czysto)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const files=fs.readFileSync(0,'utf8').trim().split('\n');const b=await chromium.launch({executablePath:fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':undefined});
const out=[];let i=0;
async function w(){const ctx=await b.newContext({viewport:{width:390,height:800},isMobile:true,hasTouch:true});await ctx.route(/^https?:/,r=>r.abort());
while(i<files.length){const f=files[i++];const p=await ctx.newPage();const e=[];p.on('pageerror',x=>e.push(x.message.slice(0,160)));
try{await p.goto('file://'+path.resolve(f),{waitUntil:'load',timeout:40000});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=1200){scrollTo(0,y);await new Promise(r=>setTimeout(r,25))}});
const r=await p.evaluate(()=>{const o={};const W=innerWidth;o.over=document.documentElement.scrollWidth-W;
if(o.over>2){o.kto=[...document.querySelectorAll('body *')].filter(x=>{const q=x.getBoundingClientRect();if(q.right<=W+2||!q.width)return false;let a=x.parentElement;while(a&&a!==document.body){const s=getComputedStyle(a).overflowX;if(s!='visible')return false;a=a.parentElement}return true}).slice(0,3).map(x=>x.tagName+'.'+(x.className.baseVal??x.className))}
const ids={};document.querySelectorAll('[id]').forEach(x=>ids[x.id]=(ids[x.id]||0)+1);o.dup=Object.keys(ids).filter(k=>ids[k]>1).slice(0,6);
o.kotw=[...document.querySelectorAll('a[href^="#"]')].map(a=>decodeURIComponent(a.getAttribute('href').slice(1))).filter(h=>h&&!document.getElementById(h)).slice(0,6);
o.linki=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>!/^(#|https?:|mailto:|javascript:|data:)/.test(h));
o.puste=[...document.querySelectorAll('[data-viz],[data-bio-viz],[data-klocek]')].filter(x=>{const q=x.querySelector('.lk-fig-body')||x;return !q.children.length}).map(x=>x.dataset.viz||x.dataset.bioViz||x.dataset.klocek);
const t=[];const w=document.createTreeWalker(document.querySelector('main')||document.body,4);let n;while(n=w.nextNode()){const pe=n.parentElement;if(!pe||pe.closest('script,style,pre,code,svg'))continue;const s=n.nodeValue;if(/\*\*|^\s*:::|^\s*@\w+ |\\frac|\$\$|^#{2,} |\bundefined\b|\bNaN\b|\|\|/.test(s))t.push(s.trim().slice(0,70))}o.md=t.slice(0,4);o.mdn=t.length;return o});
r.linki=r.linki.filter(h=>!fs.existsSync(path.resolve(path.dirname(f),decodeURIComponent(h.split('#')[0].split('?')[0])))).slice(0,5);
out.push({f,e,...r})}catch(x){out.push({f,e:['LOAD '+x.message.slice(0,100)]})}await p.close()}}
await Promise.all([w(),w(),w()]);await b.close();
let z=0;for(const r of out){const c=[];if(r.e.length)c.push('JS:'+[...new Set(r.e)].slice(0,2).join(';'));if(r.over>2)c.push('OVER '+r.over+' '+r.kto);if(r.dup?.length)c.push('DUP '+r.dup);if(r.kotw?.length)c.push('KOTW '+r.kotw);if(r.linki?.length)c.push('LINK '+r.linki);if(r.puste?.length)c.push('PUSTE '+r.puste);if(r.mdn)c.push('MD'+r.mdn+' '+JSON.stringify(r.md));if(c.length){z++;console.log(r.f+' | '+c.join(' | '))}}console.log('plików',out.length,'z uwagami',z)})();
