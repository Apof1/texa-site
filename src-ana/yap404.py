# Builds 404.html: the code is carved into the same land as the home page (lidar.js, sahne.js).
# Tapping a digit turns it into the next one, typing works too, and some status codes do something.
import os,hashlib
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
v=lambda f:hashlib.sha1(open(os.path.join(KOK,f),'rb').read()).hexdigest()[:8]
HTML=r'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found</title>
<link rel="icon" href="/img/piksel.svg" type="image/svg+xml"><link rel="stylesheet" href="/ana.css?v={{CSS}}">
<style>
body{overflow:hidden}
.gosterge{position:relative;height:100svh;min-height:26rem;color:#fff}
#kod{position:absolute;left:50%;top:40svh;width:max-content;translate:-50% -50%;font:700 min(46vw,46svh)/1 UfukAd,Ufuk,sans-serif;letter-spacing:.01em}
#kod i{display:inline-block;font-style:normal;cursor:pointer}
.lidar #kod{opacity:0;left:0;top:0;translate:none;margin:calc(40svh - .5em) 0 0 calc(50vw - .92em);transform-origin:0 0}
.levha{position:absolute;left:50%;bottom:clamp(1.2rem,5svh,3rem);translate:-50%;width:min(100% - 2rem,34rem);text-align:center;z-index:3;padding:1rem 1.2rem;border-radius:1.4rem;background:rgb(10 10 30/.5);text-shadow:0 0 .6rem #0a0a1c,0 0 .3rem #0a0a1c;pointer-events:none}
.levha h2{font-size:clamp(1.5rem,1.1rem + 1.6vw,2.2rem);line-height:1.15}
.levha p{margin-top:.35rem;color:#d5dbec}
.levha a{pointer-events:auto;display:inline-block;margin-top:1rem;padding:.7em 1.25em;border-radius:99px;background:var(--sari);color:#11161d;font:700 1.05rem/1.2 Ufuk,sans-serif;text-decoration:none;text-shadow:none}
.levha a:hover{background:#ffd56e}
.levha .bulunan{position:static;translate:none;justify-content:center;margin-top:1rem;color:#c3cbe0;flex-wrap:wrap}
</style>
<body>
<canvas id="gokyuzu" aria-hidden="true"></canvas>
<main><div class="gosterge">
<h1 id="kod" aria-label="404"><i aria-hidden="true">4</i><i aria-hidden="true">0</i><i aria-hidden="true">4</i></h1>
<div class="levha"><h2>This page is not on the map</h2><p id="yer">The address is wrong, or the page has moved.</p><a href="/">Back to the home page</a></div>
</div></main>
<script src="/lidar.js?v={{LIDAR}}"></script><script src="/sahne.js?v={{SAHNE}}"></script>
<script>
(()=>{
const $=s=>document.querySelector(s),kod=$('#kod'),HR=[...kod.children],sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,not_=document.createElement('div');not_.id='not';not_.setAttribute('role','status');document.body.append(not_);
let nz=0,B=new Set;try{B=new Set(JSON.parse(localStorage.surpriz404b||'[]'))}catch{}
const TOP=11,say=document.createElement('p');say.className='bulunan';say.innerHTML='<i></i>'.repeat(TOP)+'<span></span>';$('.levha').append(say);
const sayYaz=()=>{[...say.children].forEach((e,i)=>e.classList.toggle('yan',i<B.size));say.lastChild.textContent=`Surprises ${Math.min(TOP,B.size)}/${TOP}`};sayYaz();
const yaz=(m,k)=>{not_.textContent=m;if(k){const s=document.createElement('small');s.textContent=k;not_.append(s)}not_.classList.add('var');clearTimeout(nz);nz=setTimeout(()=>not_.classList.remove('var'),4600)};
const bul=(a,m)=>{if(a==='gezgin'||a==='harf')return;const y=!B.has(a);B.add(a);try{localStorage.surpriz404b=JSON.stringify([...B])}catch{}sayYaz();yaz(m,y&&B.size===TOP?'You found them all. You can go home now.':`Surprise ${Math.min(TOP,B.size)}/${TOP}`)};
const uzak=W=>W<760?1.15:.88,kamera=(W,H,a)=>({x:a.x,z:a.z,d:uzak(W),yo:a.yo,ey:a.ey,dy:0,ky:W<760?.10:.12,ka:0,k:W<760?1.8:1.25,ton:[0,0,0]});
const D=typeof Sahne==='function'?Sahne({tuv:$('#gokyuzu'),gos:$('.gosterge'),h1:kod,kamera,uzak,uzat:1.15,gen:W=>W<760?.62:.66,kok:'/',can:innerWidth<760?{piksel:[-.50,.30],ironing:[.05,.31],izleyici:[.56,.34]}:{piksel:[-.30,.32],ironing:[.24,.33],izleyici:[.37,.18]},goz:()=>true,bul,de:yaz,tik:i=>yazKod(HR.map((e,j)=>j===i?(+e.textContent+1)%10:e.textContent).join('')),
 yeniAd:k=>{$('#yer').textContent=`You are in ${YERLER[k].ad} instead. Tap the digits, some codes do something.`}}):null;
const L=D?.L;let ez=0;
/* status codes, done to a landscape */
const KOD={
 200:()=>{bul('200','200 OK. Taking you home.');setTimeout(()=>{location.href='/'},2200)},
 204:()=>{bul('204','204 No Content.');D.gomul(4200)},
 301:()=>{bul('301','301 Moved. So did you.');setTimeout(()=>D.gez(D.baska()),900)},
 418:()=>{bul('418',"418 I'm a teapot. Mind the steam.");let n=0;const k=()=>{L.dalga(Math.random()*.8-.4,Math.random()*.8-.4,-1.6);if(++n<16)setTimeout(k,130)};k()},
 429:()=>{bul('429','429 Too Many Requests.');let n=0;const k=()=>{L.dalga(Math.random()*1.6-.8,Math.random()*1.6-.8,1.1);if(++n<90)setTimeout(k,45)};k()},
 500:()=>{bul('500','500. Something broke. It was gravity.');D.havalan(4000)}};
function yazKod(s){if(!D||D.ilk<3)return;HR.forEach((e,i)=>e.textContent=s[i]);kod.setAttribute('aria-label',s);D.yenile();clearTimeout(ez);ez=setTimeout(()=>{if(sakin&&s!=='200')return;KOD[s]?.()},650)}
let tus='';addEventListener('keydown',e=>{if(!/^\d$/.test(e.key)||e.ctrlKey||e.metaKey)return;tus+=e.key;if(tus.length===3){yazKod(tus);tus=''}});
D?.basla();
})();
</script>
'''
s=HTML.replace('{{CSS}}',v('ana.css')).replace('{{LIDAR}}',v('lidar.js')).replace('{{SAHNE}}',v('sahne.js'))
open(os.path.join(KOK,'404.html'),'w',encoding='utf8',newline='\n').write(s);print('404.html',len(s)//1024,'KB')
