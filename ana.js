(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),kok=document.documentElement;

/* ---- horizon: one spring drives the big indicator and the small one in the bar */
const ufuk=$('#ufuk'),gos=$('.gosterge'),don=$$('.don'),mdon=$('#mdon'),yay=$('.yay');
const OR=.35,kon=(ac,r=360)=>{const t=(ac*OR-90)*Math.PI/180;return[r*Math.cos(t),r*Math.sin(t)]};
yay.innerHTML='<path d="M'+kon(-60).join(' ')+'A360 360 0 0 1 '+kon(60).join(' ')+'" fill="none" stroke="#fff" stroke-width="2.5"/>'+[-60,-45,-30,-20,-10,0,10,20,30,45,60].map(a=>{const b=a%30?9:17;return'<path d="M'+kon(a).join(' ')+'L'+kon(a,360+b).join(' ')+'" stroke="#fff" stroke-width="'+(a%30?2.5:4)+'"/>'}).join('')+'<g id="ibre"><path d="M0-357l-9 15h18z" fill="#ffc53d" stroke="#0f151d" stroke-width="2.5"/></g>';
const ibre=$('#ibre'),mer=$('.merdiven');let adim=90;
function kur(){const b=parseFloat(getComputedStyle($('#ufuk h1')).fontSize),bos=Math.max(15,Math.min(30,innerWidth*.022));adim=Math.max(62,(b*.75+bos)/2+34);const ilk=b*.75+bos+34;
 mer.innerHTML=[1,2,3,4].flatMap(n=>[-1,1].map(y=>{const a=n*10,u=n%2?120:76;return`<i data-a="${a}" style="top:${y*(ilk+(n-1)*adim)}px;width:${u}px;left:0"></i>`})).join('')}
kur();addEventListener('resize',kur);
const Y={x:0,v:0,h:0},E={x:0,v:0,h:0};let tono=0,tut=false,fare=[0,0],kaydir=0,sonY=scrollY,goz=true,son=0,ra=0,t=0;
const yaylan=(s,k,c,dt)=>{s.v+=((s.h-s.x)*k-s.v*c)*dt;s.x+=s.v*dt};
function ciz(){const r=Y.x+tono,p=E.x+Math.min(scrollY,innerHeight)*-.34;
 if(goz){for(const d of don)d.style.transform=`rotate(${r.toFixed(2)}deg) translateY(${p.toFixed(1)}px)`;ibre.setAttribute('transform',`rotate(${(kis(-62,62,Y.x)*OR).toFixed(1)})`)}
 mdon.setAttribute('transform',`rotate(${r.toFixed(1)} 20 20) translate(0 ${kis(-11,11,E.x*.12).toFixed(1)})`)}
function kare(z){ra=0;const dt=Math.min((z-son)/1000||.016,.034);son=z;t+=dt;
 kaydir*=Math.exp(-dt*5);const kayma=goz&&!tut?Math.sin(t*.62)*1.7:0;
 if(!tut){Y.h=fare[0]*7+kis(-11,11,kaydir*.012)+kayma;E.h=fare[1]*16}
 for(let i=0;i<2;i++){yaylan(Y,120,tut?22:12,dt/2);yaylan(E,110,tut?21:13,dt/2)}
 ciz();if(goz||tut||Math.abs(Y.x-Y.h)+Math.abs(Y.v)+Math.abs(kaydir)>.05)uyan()}
const uyan=()=>{if(!ra&&!sakin&&!document.hidden)ra=requestAnimationFrame(kare)};
if(sakin)ciz();else{
 if(!sessionStorage.ufuk){Y.x=-26;E.x=46;try{sessionStorage.ufuk=1}catch{}}
 new IntersectionObserver(e=>{goz=e[0].isIntersecting;son=performance.now();uyan()}).observe(ufuk);
 addEventListener('scroll',()=>{const y=scrollY;kaydir=kis(-900,900,kaydir+(y-sonY)*2.4);sonY=y;uyan()},{passive:true});
 document.addEventListener('visibilitychange',()=>{son=performance.now();uyan()});
 let bas=null;
 gos.addEventListener('pointerdown',e=>{bas={x:e.clientX,y:e.clientY,r:Y.x,p:E.x,m:e.pointerType==='mouse'}});
 addEventListener('pointermove',e=>{
  if(bas){const dx=e.clientX-bas.x,dy=e.clientY-bas.y;if(!tut&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)*.8){tut=true;gos.classList.add('tut');gos.setPointerCapture?.(e.pointerId)}
   if(tut){Y.h=bas.r+kis(-150,150,dx*(innerWidth<760?.42:.2));E.h=bas.p+(bas.m?kis(-190,190,dy*.6):0)}}
  else if(e.pointerType==='mouse'&&goz)fare=[e.clientX/innerWidth*2-1,-(e.clientY/innerHeight*2-1)];uyan()});
 const birak=()=>{bas=null;tut=false;gos.classList.remove('tut');uyan()};addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
 ufuk.addEventListener('pointerleave',()=>{fare=[0,0]});
}
let donuyor=false;
$('#tono').onclick=()=>{if(donuyor)return;donuyor=true;const b=performance.now(),s=1250,yon=Math.random()<.5?-1:1,k=z=>{const u=kis(0,1,(z-b)/s),e=u<.5?4*u*u*u:1-(-2*u+2)**3/2;tono=yon*360*e;E.h=0;if(u<1)requestAnimationFrame(k);else{tono=0;donuyor=false}uyan()};requestAnimationFrame(k)};

/* ---- heading tape: follows the scroll, and scrolls the page when dragged */
const bol=$$('section[data-ad]').filter(s=>s!==ufuk),serit=$('#serit'),kay=$('.kay'),et=bol.map(s=>{const a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.ad;a.draggable=false;kay.append(a);return a});
let us=[],ar=190,onceki=-1;
const olc=()=>{ar=et[1].offsetWidth||190;const m=kok.scrollHeight-innerHeight;us=bol.map(s=>Math.min(m,s.getBoundingClientRect().top+scrollY-90))};
const yer=()=>{const y=scrollY;if(y<=us[0])return kis(-.6,0,(y-us[0])/500);for(let i=0;i<us.length-1;i++)if(y<us[i+1])return i+(y-us[i])/Math.max(1,us[i+1]-us[i]);return us.length-1};
const seritCiz=()=>{const p=yer(),i=kis(0,et.length-1,Math.round(p));kay.style.transform=`translateX(${(-p*ar).toFixed(1)}px)`;if(i!==onceki){et[onceki]?.removeAttribute('aria-current');et[i].setAttribute('aria-current','true');onceki=i}kok.classList.toggle('gecti',scrollY>innerHeight*.72)};
olc();seritCiz();addEventListener('scroll',seritCiz,{passive:true});new ResizeObserver(()=>{olc();seritCiz()}).observe(document.body);
{let b=null,oy=false;serit.addEventListener('pointerdown',e=>{b={x:e.clientX,p:yer()};oy=false});
 addEventListener('pointermove',e=>{if(!b)return;const d=e.clientX-b.x;if(!oy&&Math.abs(d)<6)return;if(!oy){oy=true;serit.setPointerCapture?.(e.pointerId)}const p=kis(0,us.length-1,b.p-d/ar),i=Math.min(Math.floor(p),us.length-2);scrollTo({top:us[i]+(us[i+1]-us[i])*(p-i),behavior:'instant'})});
 const c=()=>{b=null};addEventListener('pointerup',c);addEventListener('pointercancel',c);serit.addEventListener('click',e=>{if(oy){e.preventDefault();e.stopPropagation();oy=false}},true)}
et.forEach((a,i)=>a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))kay.style.transform=`translateX(${-i*ar}px)`}));

/* ---- projects: only one drawing runs at a time; the tapped row stays where it was */
const pr=$$('.proje'),oyna=p=>pr.forEach(q=>{const c=q.querySelector('.cizim');if(!c)return;const a=!sakin&&q===p;if(c.hasAttribute('oyna')===a)return;c.toggleAttribute('oyna',a);const s=c.shadowRoot?.querySelector('svg');if(s?.pauseAnimations)a?s.unpauseAnimations():s.pauseAnimations()});
pr.forEach(q=>{const c=q.querySelector('.cizim');if(!c)return;const h=c.querySelector('template');if(h&&!c.shadowRoot){c.attachShadow({mode:'open'}).append(h.content);h.remove()}c.shadowRoot?.querySelector('svg')?.pauseAnimations?.()});
let ust=null;const sec=()=>{const a=ust||pr.find(p=>p.open&&gorun(p));if(a)return oyna(a);let en=null,m=1e9;for(const p of pr){const r=p.getBoundingClientRect(),u=Math.abs(r.top+r.height/2-innerHeight*.5);if(u<m){m=u;en=p}}oyna(m<innerHeight*.6?en:null)};
const gorun=p=>{const r=p.getBoundingClientRect();return r.bottom>90&&r.top<innerHeight*.85};
let bek=0;addEventListener('scroll',()=>{if(!bek)bek=setTimeout(()=>{bek=0;sec()},140)},{passive:true});sec();
pr.forEach(p=>{const s=p.firstElementChild;s.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){ust=p;sec()}});s.addEventListener('pointerleave',()=>{ust=null});
 s.addEventListener('click',()=>{const y=s.getBoundingClientRect().top,b=performance.now();let birakti=false;for(const o of['wheel','touchmove','keydown'])addEventListener(o,()=>{birakti=true},{once:true,passive:true});const k=z=>{const d=s.getBoundingClientRect().top-y;if(Math.abs(d)>.5)scrollBy({top:d,behavior:'instant'});if(z-b<360&&!birakti)requestAnimationFrame(k)};if(pr.some(q=>q.open&&q!==p))requestAnimationFrame(k)});
 p.addEventListener('toggle',()=>{if(p.open)history.replaceState(null,'','#'+p.id);else if(location.hash==='#'+p.id)history.replaceState(null,'',location.pathname);sec()})});
const git=()=>{const p=pr.find(q=>'#'+q.id===location.hash);if(p){p.open=true;p.scrollIntoView({block:'start',behavior:'instant'})}};addEventListener('hashchange',git);git();

/* ---- badges: the light passes once */
const rz=$('.rozet');[...rz.children].forEach((l,i)=>l.style.setProperty('--k',i));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){rz.classList.add('isik');o.disconnect()}},{threshold:.4}).observe(rz);

/* ---- Piksel and Ironing on the ground line */
const RK={k:'#0c0d12',y:'#ffc53d',t:'#3a2519',a:'#5b3d2c',b:'#e4d3b0'},boya=(c,S)=>{c.clearRect(0,0,c.canvas.width,c.canvas.height);S.forEach((s,j)=>[...s].forEach((h,i)=>{if(RK[h]){c.fillStyle=RK[h];c.fillRect(i,j,1,1)}}))};
const G=['..............k.k','k.............kkk','k............kyky','.k...........kkkk','..kkkkkkkkkkkkkk.','...kkkkkkkkkkkk..','...kkkkkkkkkkkk..'],
 A1=[...G,'...k.k.....k.k...','..k...k...k...k..'],A2=[...G,'....kk.....kk....','....kk.....kk....'],OT=['..........k.k....','..........kkk....','.........kyky....','.........kkkk....','........kkkk.....','.......kkkkk.....','......kkkkkk.....','..k..kkkkkkk.....','...kkkkkkkkkk....'];
const IR=['................b...b.','................b...b.','.................bbb..','....tttttttttt..ttttt.','..tttttttttttttttttkt.','.ttttttttttttttttttttt','tttttttttttttttt.tttt.','t.tttttttttttttt.aaa..','t.aaaaaaaaaaaaaa......','t.aaaaaaaaaaaaaa......','..aa.a.aa.a.aa.a......','...tt......tt.........','...tt......tt.........','...tt......tt.........'];
boya($('#yak').getContext('2d'),['',...IR]);
const pk=$('#piksel'),pc=pk.firstElementChild.getContext('2d'),koy=S=>boya(pc,[...Array(13-S.length).fill(''),...S]);let px=40,yon=1,otur=sakin,pg=false,ps=0,pt=0;
const yuru=z=>{const dt=Math.min((z-ps)/1000,.05);ps=z;pt+=dt;if(!otur){px+=yon*34*dt;const m=innerWidth-110;if(px>m){px=m;yon=-1}if(px<14){px=14;yon=1}koy(Math.floor(pt*5)%2?A1:A2);pk.style.transform=`translateX(${px.toFixed(1)}px) scaleX(${yon})`}if(pg)requestAnimationFrame(yuru)};
koy(sakin?OT:A2);pk.style.transform=`translateX(${px}px)`;
if(!sakin)new IntersectionObserver(e=>{const a=e[0].isIntersecting;if(a&&!pg){pg=true;ps=performance.now();requestAnimationFrame(yuru)}else pg=a}).observe($('.toprak'));
let kalk;pk.onclick=()=>{otur=true;koy(OT);clearTimeout(kalk);if(!sakin)kalk=setTimeout(()=>{otur=false},4200)};
})();
