/* lekcja.js — wspólne zachowanie lekcji wszystkich przedmiotów: fiszki, test, treści akademickie,
   postęp czytania, podświetlenie spisu, tryb ciemny, montaż grafik przedmiotu (window.BIO / window.LEKCJA_VIZ). Edytuj tylko tutaj. */
(function(){
var html=document.documentElement;
function ciemny(){var t=html.getAttribute('data-theme');return t?t==='dark':!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)}
function oznacz(){if(ciemny())html.setAttribute('data-ciemny','');else html.removeAttribute('data-ciemny')}
try{var z=localStorage.getItem('lekcja-motyw');if(z)html.setAttribute('data-theme',z)}catch(e){}
oznacz();if(window.matchMedia)try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',oznacz)}catch(e){}

// postęp lekcji w przeglądarce: m = przeczytano %, s = ostatnia sekcja, w = najlepszy wynik testu, z = zrobiona, t = kiedy (czyta go spis lekcji)
var KL='lk:'+(html.getAttribute('data-lekcja')||'');
function stan(){try{return JSON.parse(localStorage.getItem(KL)||'{}')||{}}catch(e){return{}}}
function zapisz(P){if(KL==='lk:')return;P.t=Date.now();try{localStorage.setItem(KL,JSON.stringify(P))}catch(e){}}
function odm(n,a,b,c){return n===1?a:(n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c)}

function start(){
var root=document;
root.querySelectorAll('.flashcard').forEach(function(b){if(b.dataset.lkFz)return;b.dataset.lkFz=1;b.removeAttribute('onclick');b.setAttribute('aria-pressed','false');
 b.addEventListener('click',function(){var on=b.classList.toggle('flipped');b.setAttribute('aria-pressed',on?'true':'false')})});
root.querySelectorAll('.che-quiz').forEach(function(w){var sc=w.nextElementSibling,qs=[].slice.call(w.querySelectorAll('.quiz-q')),ok=0,n=0,ile=qs.length;
 if(sc&&!sc.classList.contains('quiz-score'))sc=null;if(sc)sc.setAttribute('aria-live','polite');
 function czysc(d){delete d.dataset.done;var f=d.querySelector('.quiz-fb');if(f)f.remove();d.querySelectorAll('.quiz-opt').forEach(function(x){x.disabled=false;x.classList.remove('correct','wrong')})}
 function jeszcze(tylkoZle){var zle=0;qs.forEach(function(d){var z=!!d.querySelector('.quiz-opt.wrong');if(tylkoZle&&!z)return;zle++;czysc(d)});
  if(tylkoZle){n-=zle}else{n=0;ok=0}wynik();var p=qs.filter(function(d){return !d.dataset.done})[0];if(p){if(p.hidden){var m=w.parentNode.querySelector('.q-more[aria-expanded=false]');if(m)m.click()}p.scrollIntoView({block:'center'})}}
 function wynik(){if(!sc)return;sc.textContent='';if(!n){sc.classList.remove('jest');return}sc.classList.add('jest');
  var b=document.createElement('b');b.textContent='Wynik: '+ok+' / '+n+(n===ile?' ('+Math.round(100*ok/ile)+'%)':' z '+ile+' pytań');sc.appendChild(b);if(n<ile)return;
  var zle=ile-ok;[[zle>0,'Popraw błędne ('+zle+')',1],[true,'Cały test od nowa',0]].forEach(function(x){if(!x[0])return;var k=document.createElement('button');k.type='button';k.textContent=x[1];k.onclick=function(){jeszcze(x[2])};sc.appendChild(k)})}
 qs.forEach(function(d){var good=+d.dataset.ok;d.querySelectorAll('.quiz-opt').forEach(function(b){b.onclick=function(){if(d.dataset.done)return;d.dataset.done=1;n++;var t=+b.dataset.a===good;if(t)ok++;
  d.querySelectorAll('.quiz-opt').forEach(function(x){x.disabled=true;if(+x.dataset.a===good)x.classList.add('correct');else if(x===b)x.classList.add('wrong')});
  if(d.dataset.fb){var f=document.createElement('div');f.className='quiz-fb show '+(t?'ok':'bad');f.setAttribute('role','status');f.innerHTML=d.dataset.fb;d.appendChild(f)}
  if(n===ile){var P=stan();if(!P.w||ok/ile>=P.w[0]/P.w[1]){P.w=[ok,ile];zapisz(P)}}wynik()}})})});
var pb=root.querySelector('.poz-bar');
if(pb){var AB=root.querySelector('#advToggle');if(AB)AB.style.display='none';
 var INF={must:'Tylko to, co trzeba umieć na pewno.',e8:'Zakres egzaminu ósmoklasisty.',roz:'E8 plus „warto rozumieć” (LO).',all:'Cały materiał, także ponad program.'};
 var tocL=root.querySelectorAll('.toc-link');
 var ust=function(m){document.body.setAttribute('data-poz',m);
  pb.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.poz===m?'true':'false')});
  var inf=root.querySelector('#pozInfo');if(inf)inf.textContent=INF[m]||'';
  root.querySelectorAll('section.poz-e8').forEach(function(s){s.classList.toggle('poz-nomust',!s.querySelector('.poz-must'))});
  tocL.forEach(function(a){var t=root.getElementById?root.getElementById(a.getAttribute('href').slice(1)):null;a.style.display=(t&&getComputedStyle(t).display==='none')?'none':''});
  try{localStorage.setItem('lekcja-poz',m)}catch(e){}};
 pb.querySelectorAll('button').forEach(function(x){x.onclick=function(){ust(x.dataset.poz)}});
 var m0='e8';try{m0=localStorage.getItem('lekcja-poz')||'e8'}catch(e){}if(!INF[m0])m0='e8';ust(m0)}
var b=root.querySelector('#advToggle');
if(b){var adv=function(){return root.querySelectorAll('details.adv')},k=adv().length;
 if(!k)b.style.display='none';
 b.textContent='Pokaż treści akademickie ('+k+')';
 b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';adv().forEach(function(d){d.open=on});b.setAttribute('aria-pressed',on?'true':'false');b.textContent=(on?'Ukryj':'Pokaż')+' treści akademickie ('+k+')'}}
// spis zwinięty na telefonie
var sp=root.querySelector('#spis');if(sp&&window.innerWidth<700)sp.removeAttribute('open');
// „Spis” w pasku otwiera panel z listą sekcji — bez gubienia miejsca w lekcji
var dl=null;root.querySelectorAll('.lk-bar a[href="#spis"]').forEach(function(a){a.addEventListener('click',function(e){var zr=root.querySelector('.toc-links');if(!zr||!window.HTMLDialogElement){if(sp)sp.setAttribute('open','');return}e.preventDefault();
 if(!dl){dl=document.createElement('dialog');dl.className='lk-spis';dl.setAttribute('aria-label','Spis treści');dl.innerHTML='<div class="lk-spis-g"><b>Spis treści</b><button type="button" class="lk-btn">Zamknij</button></div><nav></nav>';
  var h=document.createElement('a');h.href='index.html';h.className='lk-spis-w';h.textContent='← Wszystkie lekcje';if(root.querySelector('.lk-do-spisu'))dl.appendChild(h);
  dl.addEventListener('click',function(ev){if(ev.target===dl||ev.target.closest('button,a'))dl.close()});document.body.appendChild(dl)}
 var nv=dl.querySelector('nav');nv.innerHTML='';zr.querySelectorAll('a').forEach(function(x){if(x.style.display!=='none'){var k=x.cloneNode(true);k.removeAttribute('style');nv.appendChild(k)}});
 dl.showModal();var on=nv.querySelector('.on');if(on)on.scrollIntoView({block:'center'})})});
// przełącznik jasny/ciemny
var tb=root.querySelector('#lkMotyw');
if(tb)tb.onclick=function(){var t=ciemny()?'light':'dark';html.setAttribute('data-theme',t);try{localStorage.setItem('lekcja-motyw',t)}catch(e){}oznacz()};
// postęp czytania + aktywna sekcja w spisie
var bar=root.querySelector('.lk-prog'),links={},secs=[];
root.querySelectorAll('.toc-link[href^="#"]').forEach(function(a){var s=document.getElementById(a.getAttribute('href').slice(1));if(s){links[s.id]=a;secs.push(s)}});
var akt=null,zeg=0;zal=null;function utrwal(){clearTimeout(zeg);if(!zal)return;var P=stan();P.m=Math.max(P.m||0,zal);P.s=akt?akt.id:'';zal=null;zapisz(P)}
function pozniej(p){zal=p;clearTimeout(zeg);zeg=setTimeout(utrwal,700)}window.addEventListener('pagehide',utrwal);
// „wróć tam, gdzie skończyłeś” — pasek pod nagłówkiem, tylko przy wejściu na początek lekcji
(function(){var P=stan(),s=P.s&&document.getElementById(P.s),h1=root.querySelector('.hero');if(!s||P.z||location.hash||!h1||!links[P.s])return;
 var a=document.createElement('a');a.className='lk-wroc';a.href='#'+P.s;a.innerHTML='<small>Wróć tam, gdzie skończyłeś</small>';a.appendChild(document.createTextNode(links[P.s].textContent));
 a.addEventListener('click',function(){a.remove()});h1.insertAdjacentElement('afterend',a)})();
// „zrobione”
(function(){var b=root.querySelector('#lkZrob');if(!b)return;function rys(){var z=!!stan().z;b.setAttribute('aria-pressed',z?'true':'false');b.textContent=z?'✓ Lekcja zrobiona':'Oznacz lekcję jako zrobioną'}
 b.onclick=function(){var P=stan();if(P.z)delete P.z;else P.z=1;zapisz(P);rys()};rys()})();
var tick=false;function upd(){tick=false;var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
 if(bar)bar.style.transform='scaleX('+(max>0?Math.min(1,h.scrollTop/max):0)+')';
 var cur=null,lim=(parseInt(getComputedStyle(h).getPropertyValue('--header-h'))||52)+40;
 for(var i=0;i<secs.length;i++){if(secs[i].getBoundingClientRect().top<=lim)cur=secs[i];else break}
 for(var id in links)links[id].classList.toggle('on',!!cur&&cur.id===id);
 akt=cur;if(max>0&&h.scrollTop>300)pozniej(Math.min(100,Math.round(100*(h.scrollTop+h.clientHeight)/h.scrollHeight)))}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
// fiszki: pokazuje pierwsze N (domyślnie 6, atrybut data-fz-pierwsze="N"), reszta po wyraźnym przycisku
root.querySelectorAll('.flashcard-grid').forEach(function(g){
 var cards=[].slice.call(g.querySelectorAll('.flashcard')),N=+(g.getAttribute('data-fz-pierwsze')||6);
 if(!(N>0)||cards.length<=N)return;
 var ukryte=cards.slice(N),ile=ukryte.length,b=document.createElement('button');
 b.type='button';b.className='fz-more';
 function lab(on){ukryte.forEach(function(c){c.hidden=!on});
  b.textContent=on?'▲ Zwiń fiszki':'▼ Pokaż jeszcze '+ile+odm(ile,' fiszkę',' fiszki',' fiszek')+' (razem '+cards.length+')';b.setAttribute('aria-expanded',on?'true':'false')}
 lab(false);
 b.onclick=function(){lab(b.getAttribute('aria-expanded')!=='true')};
 g.insertAdjacentElement('afterend',b);
});
// testy: pokazuje pierwsze N pytań (domyślnie 5, atrybut data-q-pierwsze), reszta po wyraźnym przycisku
root.querySelectorAll('.che-quiz').forEach(function(w){
 var qs=[].slice.call(w.querySelectorAll('.quiz-q')),N=+(w.getAttribute('data-q-pierwsze')||5);
 if(!(N>0)||qs.length<=N)return;
 var ukryte=qs.slice(N),ile=ukryte.length,b=document.createElement('button');
 b.type='button';b.className='fz-more q-more';
 function lab(on){ukryte.forEach(function(q){q.hidden=!on});
  b.textContent=on?'▲ Zwiń pytania':'▼ Pokaż jeszcze '+ile+odm(ile,' pytanie',' pytania',' pytań')+' (razem '+qs.length+')';b.setAttribute('aria-expanded',on?'true':'false')}
 lab(false);
 b.onclick=function(){lab(b.getAttribute('aria-expanded')!=='true')};
 var sc=w.nextElementSibling;(sc&&sc.classList.contains('quiz-score')?sc:w).insertAdjacentElement('afterend',b);
});
// grafiki przedmiotu
if(window.BIO&&BIO.mountAll)BIO.mountAll(root);
if(window.LEKCJA_VIZ&&LEKCJA_VIZ.mountAll)LEKCJA_VIZ.mountAll(root);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
