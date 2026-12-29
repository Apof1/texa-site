# Builds 404.html: a seven-segment "404" you can rewire, a keypad for status codes, Piksel and Ironing.
# The digits are written out as static SVG so the page still reads 404 without JavaScript.
import os
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEG={'0':'abcdef','4':'bcfg'}
def yatay(cy): return f'18,{cy} 26,{cy-8} 74,{cy-8} 82,{cy} 74,{cy+8} 26,{cy+8}'
def dikey(cx,y1,y2): return f'{cx},{y1} {cx+8},{y1+8} {cx+8},{y2-8} {cx},{y2} {cx-8},{y2-8} {cx-8},{y1+8}'
SEKIL={'a':yatay(14),'g':yatay(90),'d':yatay(166),'f':dikey(14,18,86),'b':dikey(86,18,86),'e':dikey(14,94,162),'c':dikey(86,94,162)}
def hane(r):
    p=''.join(f'<polygon data-s="{s}" points="{SEKIL[s]}"{' class="on"' if s in SEG[r] else ''}/>' for s in 'abcdefg')
    return f'<svg class="hane" viewBox="-8 0 128 180" aria-hidden="true"><g transform="skewX(-5) translate(12 0)">{p}<circle data-s="p" cx="106" cy="166" r="7"/></g></svg>'
TUS=''.join(f'<button type="button" data-k="{k}"{a}>{k}</button>' for k,a in [(str(i),'') for i in range(1,10)]+[('*',' aria-label="Reset to 404"'),('0',''),('#',' aria-label="Send the code again"')])
HTML=r'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found</title>
<link rel="icon" href="/img/piksel.svg" type="image/svg+xml"><link rel="stylesheet" href="/ana.css?v=404b">
<style>
body{min-height:100svh;display:grid;grid-template-rows:1fr auto;background:linear-gradient(rgb(11 15 24/.5),rgb(11 15 24/.5)),var(--zemin) url(/img/devre.svg) 50% 0/800px}
main{display:grid;gap:2rem 4rem;align-content:center;justify-content:center;padding:2.5rem 1.25rem 6.5rem}
.sol{max-width:30rem}
.ekran{display:inline-flex;gap:.2rem;padding:1rem 1.1rem .9rem;background:#05070b;border:1px solid var(--cizgi);border-radius:.7rem}
.hane{width:clamp(4.6rem,23vw,7.5rem);overflow:visible;position:relative}
.hane [data-s]{fill:#151d2c;cursor:pointer;transition:fill .12s}
.hane .on{fill:var(--sari);filter:drop-shadow(0 0 7px rgb(255 197 61/.5))}
h1{font-size:clamp(2rem,6vw,2.9rem);line-height:1.1;margin:1.4rem 0 .5rem}
.sol p{color:var(--soluk);max-width:27rem}
.ev{display:inline-block;margin-top:1.3rem;padding:.7em 1.15em;border-radius:.5rem;background:var(--sari);color:#11161d;font-weight:700;text-decoration:none}
.ev:hover{background:#ffd56e}
.sag{align-self:center;width:min(100%,17.5rem)}
.lcd{font:1rem/1.5 ui-monospace,Consolas,Menlo,monospace;letter-spacing:.03em;background:#123d80;color:#e3eeff;border:.35rem solid #05070b;border-radius:.4rem;padding:.55rem .7rem;min-height:4.2rem;box-shadow:inset 0 0 1.4rem rgb(0 10 40/.55)}
.lcd span{display:block;min-height:1.5em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.tuslar{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;margin-top:.9rem}
.tuslar button{all:unset;box-sizing:border-box;text-align:center;font:700 1.35rem/3.3rem Ufuk,sans-serif;min-height:3.3rem;border-radius:.5rem;background:#141c2b;border:1px solid var(--cizgi);border-bottom-width:3px;color:var(--yazi);cursor:pointer;transition:background-color .1s,transform .1s}
.tuslar button:hover{background:#1b2638}
.tuslar button:active,.tuslar button.bas{background:var(--sari);color:#11161d;transform:translateY(2px)}
.tuslar button:focus-visible{outline:3px solid var(--sari);outline-offset:2px}
.ipucu{margin-top:.7rem;font-size:.9rem;color:var(--soluk)}
.toprak{overflow:visible}
.toprak::before{content:'';position:absolute;inset:auto 0 100%;height:7rem;margin-bottom:3px;background:linear-gradient(to top,rgb(240 168 104/.42),rgb(125 58 85/.16) 55%,transparent);pointer-events:none}
#cay{cursor:pointer;position:absolute;bottom:100%;right:calc(clamp(1.5rem,14vw,16rem) + 122px);width:28px;height:40px;image-rendering:pixelated;opacity:0;transition:opacity .4s}
#cay.var{opacity:1}
.buhar{position:absolute;left:50%;bottom:100%;width:0;height:0;pointer-events:none}
.buhar i{position:absolute;bottom:0;width:1rem;height:1rem;border-radius:50%;background:#dfe7f3;opacity:0}
#perde{position:fixed;inset:0;background:#000;z-index:5;opacity:0;pointer-events:none;transition:opacity .5s}
.karanlik #perde{opacity:1;pointer-events:auto}.karanlik #piksel{z-index:6}
.lamba .bulunan i{background:var(--sari);border-color:var(--sari);box-shadow:0 0 .5rem var(--sari)}
.lamba .tuslar button{background:var(--sari);color:#11161d}
@media(min-width:860px){main{grid-template-columns:auto auto;align-items:center}}
@media(prefers-reduced-motion:no-preference){.buhar.git i{animation:buhar 2.4s ease-out 3}.buhar i:nth-child(2){left:-1.6rem;animation-delay:.5s}.buhar i:nth-child(3){left:1.5rem;animation-delay:1s}
@keyframes buhar{0%{opacity:0;transform:translateY(0) scale(.6)}25%{opacity:.5}100%{opacity:0;transform:translateY(-4.5rem) scale(1.8)}}}
</style>
<body>
<main>
<div class="sol"><div class="ekran" style="position:relative"><div class="buhar"><i></i><i></i><i></i></div>HANE4HANE0HANE4</div>
<h1>Page not found</h1><p>This address isn't wired to anything. Punch a status code into the keypad, or head back.</p><a class="ev" href="/">Back to the home page</a></div>
<div class="sag"><div class="lcd" role="status" aria-live="polite"><span id="l1">404 Not Found</span><span id="l2">Try 200 on the keypad.</span></div>
<div class="tuslar">TUSLAR</div><p class="ipucu">Three digits. Some codes do things.</p></div>
</main>
<div class="toprak"><canvas id="cay" width="7" height="10" aria-hidden="true"></canvas><button id="yak" type="button" aria-label="Pet Ironing"><canvas width="22" height="15"></canvas></button><button id="piksel" type="button" aria-label="Pet Piksel"><canvas width="18" height="13"></canvas></button><div class="bulunan" aria-hidden="true"></div></div>
<div id="perde"></div>
<script>
(()=>{
const $=s=>document.querySelector(s),sakin=matchMedia('(prefers-reduced-motion: reduce)').matches,kok=document.documentElement;
/* ---- seven-segment display */
const SEG={0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg',' ':''},haneler=[...document.querySelectorAll('.hane')];
const yak_=(i,c,nokta)=>{for(const p of haneler[i].querySelectorAll('[data-s]'))p.classList.toggle('on',p.dataset.s==='p'?!!nokta:SEG[c].includes(p.dataset.s))};
const goster=s=>[...String(s).padEnd(3)].forEach((c,i)=>yak_(i,c));
const oku=()=>haneler.map(h=>{const k=[...h.querySelectorAll('.on')].map(p=>p.dataset.s).filter(s=>s!=='p').sort().join('');return Object.keys(SEG).find(d=>d!==' '&&[...SEG[d]].sort().join('')===k)});
const l1=$('#l1'),l2=$('#l2'),lcd=(a,b)=>{l1.textContent=a;l2.textContent=b};
/* ---- surprises, kept between visits */
const TOP=8,ANAHTAR='surpriz404',bulunan=new Set,sayac=$('.bulunan');try{for(const x of JSON.parse(localStorage[ANAHTAR]||'[]'))bulunan.add(x)}catch{}
const sayYaz=()=>{sayac.innerHTML='<i></i>'.repeat(TOP)+'<span>Surprises '+bulunan.size+'/'+TOP+'</span>';[...sayac.children].slice(0,bulunan.size).forEach(i=>i.classList.add('yan'))};sayYaz();
const bul=ad=>{if(!ad||bulunan.has(ad))return;bulunan.add(ad);try{localStorage[ANAHTAR]=JSON.stringify([...bulunan])}catch{}sayYaz()};
/* ---- sprites: Piksel, Ironing and a glass of tea */
const RK={k:'#0c0d12',y:'#ffc53d',t:'#3a2519',a:'#5b3d2c',b:'#e4d3b0',c:'#b5381e'},boya=(c,S,yalniz)=>{c.clearRect(0,0,c.canvas.width,c.canvas.height);S.forEach((s,j)=>[...s].forEach((h,i)=>{if(RK[h]&&(!yalniz||h===yalniz)){c.fillStyle=RK[h];c.fillRect(i,j,1,1)}}))};
const G=['..............k.k','k.............kkk','k............kyky','.k...........kkkk','..kkkkkkkkkkkkkk.','...kkkkkkkkkkkk..','...kkkkkkkkkkkk..'],
 A1=[...G,'...k.k.....k.k...','..k...k...k...k..'],A2=[...G,'....kk.....kk....','....kk.....kk....'],OT=['..........k.k....','..........kkk....','.........kyky....','.........kkkk....','........kkkk.....','.......kkkkk.....','......kkkkkk.....','..k..kkkkkkk.....','...kkkkkkkkkk....'];
const IR=['................b...b.','................b...b.','.................bbb..','....tttttttttt..ttttt.','..tttttttttttttttttkt.','.ttttttttttttttttttttt','tttttttttttttttt.tttt.','t.tttttttttttttt.aaa..','t.aaaaaaaaaaaaaa......','t.aaaaaaaaaaaaaa......','..aa.a.aa.a.aa.a......','...tt......tt.........','...tt......tt.........','...tt......tt.........'];
const yakE=$('#yak'),cayE=$('#cay');boya(yakE.firstElementChild.getContext('2d'),['',...IR]);
boya(cayE.getContext('2d'),['.b...b.','.bcccb.','.bcccb.','..bcb..','..bcb..','.bcccb.','.bcccb.','.bbbbb.','.......','bbbbbbb']);
const pk=$('#piksel'),pc=pk.firstElementChild.getContext('2d');let px=40,yon=1,pt=0,ps=0,hz=34,ra=0,karanlik=false;
const yuru=z=>{ra=0;const dt=Math.min((z-ps)/1000||0,.05);ps=z;pt+=dt;const otur=sakin||karanlik||pt%19>14;
 if(!otur){px+=yon*hz*dt;const m=innerWidth-110;if(px>m){px=m;yon=-1}if(px<14){px=14;yon=1}}
 const S=otur?OT:(pt*6|0)%2?A1:A2;boya(pc,[...Array(13-S.length).fill(''),...S],karanlik&&'y');pk.style.transform='translateX('+px+'px) scaleX('+yon+')';
 if(!sakin&&!document.hidden)ra=requestAnimationFrame(yuru)};
yuru(0);document.addEventListener('visibilitychange',()=>{if(!ra&&!document.hidden)yuru(performance.now())});
const zipla=(e,y)=>sakin||e.animate([{transform:'none'},{transform:'translateY(-'+y+'px)'},{transform:'none'}],{duration:420,easing:'ease-out'});
/* ---- what the codes do */
let is=0;const dur=()=>{clearInterval(is);clearTimeout(is);is=0;kok.classList.remove('lamba')};
const cay=()=>{cayE.classList.add('var');const b=$('.buhar');b.classList.remove('git');void b.offsetWidth;b.classList.add('git')};
const lamba=()=>{for(const p of document.querySelectorAll('.hane [data-s]'))p.classList.add('on');kok.classList.add('lamba');is=setTimeout(()=>{kok.classList.remove('lamba');goster(888)},1700)};
const karart=()=>{karanlik=true;kok.classList.add('karanlik');lcd('Lights out.','Press any key.');yuru(performance.now());
 const ac=e=>{e.preventDefault();e.stopPropagation();removeEventListener('keydown',ac,true);removeEventListener('pointerdown',ac,true);karanlik=false;kok.classList.remove('karanlik');goster(404);lcd('404 Not Found','Piksel sees in the dark.');yuru(performance.now())};
 setTimeout(()=>{addEventListener('keydown',ac,true);addEventListener('pointerdown',ac,true)},300)};
const PI='314159265358979323846264338327950288419716939937510';
const pi=()=>{if(sakin){goster(314);return yak_(0,3,true)}let i=0;is=setInterval(()=>{[0,1,2].forEach(j=>yak_(j,PI[i+j],i+j===0));if(++i>PI.length-3){dur();goster(314)}},330)};
const acil=()=>{if(sakin)return;const d=yakE.offsetLeft-Math.max(20,innerWidth/2-55);yakE.animate([{transform:'none'},{transform:'translateX(-'+d+'px)',offset:.45},{transform:'translateX(-'+d+'px)',offset:.6},{transform:'none'}],{duration:5200,easing:'ease-in-out'})};
const bozul=()=>{if(sakin)return;let n=0;is=setInterval(()=>{for(const p of document.querySelectorAll('.hane [data-s]'))p.classList.toggle('on',Math.random()<.45);if(++n>22){dur();goster(500)}},60)};
const eve=()=>{is=setTimeout(()=>{location.href='/'},1600)};
const KOD={'404':['404 Not Found','You are already lost.'],'200':['200 OK','Fine. Still no page.','ok'],'418':["418 I'm a teapot",'Tea is served.','cay',cay],
 '888':['Lamp test','Every segment works.','lamba',lamba],'000':['','','karanlik',karart],'314':['3.14159...','It goes on like this.','pi',pi],
 '112':['112 Emergency','Ironing is on the way.','yak',acil],'911':['911 Emergency','Ironing is on the way.','yak',acil],'500':['500 Server Error','Now it is my fault.','hata',bozul],
 '301':['301 Moved','Taking you home.',0,eve],'302':['302 Found','It is at the home page.',0,eve],'403':['403 Forbidden','Nice try.'],'401':['401 Unauthorized','Who is asking?'],
 '204':['204 No Content','Accurate.'],'410':['410 Gone','It was never here.'],'503':['503 Unavailable','Try the home page.'],'100':['100 Continue','To where?'],'042':['42','The answer. Not the page.'],'123':['Testing','One, two, three.']};
const calistir=(k,elle)=>{dur();goster(k);const K=KOD[k]||[k,elle?'Rewired by hand. Still nothing.':'That code does nothing here.'];if(K[0])lcd(K[0],K[1]);if(K[3])K[3]();bul(K[2])};
/* ---- keypad, keyboard and the segments themselves */
let gir='',basis=[],sus=0;
const tus=k=>{const b=document.querySelector('.tuslar [data-k="'+k+'"]');if(b&&!sakin){b.classList.add('bas');setTimeout(()=>b.classList.remove('bas'),110)}
 const z=performance.now();if(z<sus)return;basis=basis.filter(t=>z-t<2500);basis.push(z);if(basis.length>12){basis=[];gir='';sus=z+1800;dur();goster(429);return lcd('429 Too Many Requests','Easy on the keypad.')}
 if(k==='*'){gir='';dur();goster(404);return lcd('404 Not Found','Try 200 on the keypad.')}
 if(k==='#'){const d=oku();gir='';return d.includes(undefined)?lcd('Not a number','Fix a segment or press *.'):calistir(d.join(''))}
 if(!gir)dur();gir+=k;goster(gir);if(gir.length===3){const g=gir;gir='';calistir(g)}else lcd('Code: '+gir,'')};
$('.tuslar').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tus(b.dataset.k)});
let yazi='',kon=0;const KON=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight'];
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;
 kon=e.key===KON[kon]?kon+1:e.key===KON[0]?1:0;if(kon===KON.length){kon=0;dur();lcd('Sensor fault.','Recalibrating.');bozul();if(sakin)goster(404);else setTimeout(()=>{goster(404);lcd('Calibration complete.','Still 404.')},1500);return}
 if(/^[0-9*#]$/.test(e.key))return tus(e.key);if(e.key==='Backspace')return tus('*');
 if(e.key.length===1){yazi=(yazi+e.key.toLowerCase()).slice(-7);if(yazi.endsWith('piksel')){hz=420;setTimeout(()=>{hz=34},4000);lcd('Piksel','She has the zoomies.')}if(yazi.endsWith('ironing')){zipla(yakE,26);lcd('Ironing','Moo.')}}});
let elle=0;$('.ekran').addEventListener('click',e=>{const p=e.target.closest('[data-s]');if(!p)return;dur();gir='';p.classList.toggle('on');clearTimeout(elle);
 elle=setTimeout(()=>{const d=oku();d.includes(undefined)?lcd('Not a number','Keep going, or press *.'):calistir(d.join(''),true)},800)});
/* ---- the animals */
pk.onclick=()=>{if(karanlik)return;const h=haneler[2];bul('piksel');lcd('Piksel knocked it loose.','Cats do that.');zipla(pc.canvas,30);
 if(sakin)return;const r=h.getBoundingClientRect(),dy=Math.max(40,$('.toprak').getBoundingClientRect().top-r.top-r.height/2-r.width/2);
 h.animate([{transform:'none',easing:'cubic-bezier(.5,0,1,.6)'},{transform:'translateY('+dy+'px) rotate(90deg)',offset:.2},{transform:'translateY('+dy+'px) rotate(90deg)',offset:.82,easing:'cubic-bezier(.2,.8,.2,1)'},{transform:'none'}],{duration:3600})};
yakE.onclick=()=>{zipla(yakE,26);lcd('Ironing','Moo.')};
cayE.onclick=()=>{if(!cayE.classList.contains('var'))return;cayE.classList.remove('var');lcd('Afiyet olsun.','Enjoy your tea.')};
console.log('%c404%c  Codes worth trying live in the KOD table. Or just ask Piksel.','font:700 20px monospace;color:#ffc53d','color:inherit');
})();
</script>
</body></html>
'''
HTML=HTML.replace('HANE4HANE0HANE4',hane('4')+hane('0')+hane('4')).replace('TUSLAR',TUS)
open(os.path.join(KOK,'404.html'),'w',encoding='utf8',newline='\n').write(HTML)
print('404.html',len(HTML.encode()),'bayt')
