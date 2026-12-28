(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),kok=document.documentElement;

/* ---- first screen: one canvas sky. Scrolling flies the barrel roll and takes the day into night */
const ufuk=$('#ufuk'),gos=$('.gosterge'),don=$('.don'),mdon=$('#mdon'),yay=$('.yay'),ok=$('.kaydir'),tuv=$('#gokyuzu'),cx=tuv.getContext('2d');
const OR=.35,kon=(ac,r=360)=>{const t=(ac*OR-90)*Math.PI/180;return[r*Math.cos(t),r*Math.sin(t)]};
yay.innerHTML='<path d="M'+kon(-60).join(' ')+'A360 360 0 0 1 '+kon(60).join(' ')+'" fill="none" stroke="#fff" stroke-width="2"/>'+[-60,-45,-30,-20,-10,0,10,20,30,45,60].map(a=>{const b=a%30?8:15;return'<path d="M'+kon(a).join(' ')+'L'+kon(a,360+b).join(' ')+'" stroke="#fff" stroke-width="'+(a%30?2:3.4)+'"/>'}).join('')+'<g id="ibre"><path d="M0-357l-8 14h16z" fill="#ffc53d"/></g>';
const ibre=$('#ibre'),yum=(a,b,x)=>{x=kis(0,1,(x-a)/(b-a));return x*x*(3-2*x)};
/* day, sunset, night: sky top, sky at the horizon, ground far, ground near */
const RENK=[['1a5fb4','4a92d8','8a5830','5b3517'],['2b2a66','dd5f38','5e2f22','2a1a1c'],['060a18','2c2550','141626','0b0f18']].map(d=>d.map(h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))));
const renk=(k,u)=>{const i=u<1?0:1,f=u-i;return'rgb('+RENK[i][k].map((c,n)=>Math.round(c+(RENK[i+1][k][n]-c)*f))+')'};
const ras=(n=>()=>(n=n*16807%2147483647)/2147483647)(77);
const YIL=Array.from({length:150},()=>[ras()*2-1,ras(),ras()*1.3+.5,ras()*6]),SEH=Array.from({length:190},()=>{const x=(ras()+ras()+ras())/1.5-1;return[x,ras()**2,ras()*1.5+.7,ras()<.7]});
let W=1,H=1,D=1,cy=1,R=1;
const boyut=()=>{W=gos.clientWidth;H=gos.clientHeight;D=Math.min(devicePixelRatio||1,W<760?2:1.5);tuv.width=W*D;tuv.height=H*D;R=Math.hypot(W,H);cy=don.offsetTop};
const Y={x:0,v:0,h:0},E={x:0,v:0,h:0};let p=0,tut=false,fare=[0,0],kaydir=0,sonY=scrollY,goz=true,son=0,ra=0,t=0,yol=0;
const hedef=()=>kis(0,1,scrollY/Math.max(1,ufuk.offsetHeight-innerHeight));
const yaylan=(s,k,c,dt)=>{s.v+=((s.h-s.x)*k-s.v*c)*dt;s.x+=s.v*dt};
function sahne(r,dy){
 const gun=yum(.02,.42,p)+yum(.42,.8,p),gece=yum(.5,.85,p);
 cx.setTransform(D,0,0,D,0,0);cx.translate(W/2,cy);cx.rotate(r*Math.PI/180);cx.translate(0,dy);
 let g=cx.createLinearGradient(0,-H*.8,0,0);g.addColorStop(0,renk(0,gun));g.addColorStop(1,renk(1,gun));cx.fillStyle=g;cx.fillRect(-R,-R*1.6,2*R,R*1.6+1);
 if(gece>0){cx.fillStyle='#fff';for(const[x,y,b,f]of YIL){cx.globalAlpha=gece*(.45+.4*Math.sin(t*1.4+f));cx.fillRect(x*R*.8,-20-y*R*.9,b,b)}cx.globalAlpha=1}
 const gx=W*.36,gy=-H*.27+yum(0,.5,p)*H*.36,gr=Math.min(W,H)*.055;
 if(gy<gr*8){const a=1-yum(.45,.75,p);g=cx.createRadialGradient(gx,gy,gr*.4,gx,gy,gr*8);g.addColorStop(0,`rgba(255,214,140,${.55*a})`);g.addColorStop(1,'rgba(255,170,90,0)');cx.fillStyle=g;cx.fillRect(gx-gr*8,gy-gr*8,gr*16,gr*16);cx.fillStyle='#ffe2a6';cx.beginPath();cx.arc(gx,gy,gr,0,7);cx.fill()}
 if(gece>0)for(const[x,y,b,s]of SEH){cx.globalAlpha=gece*(.55+.4*Math.sin(t*2+x*90));cx.fillStyle=s?'#ffc46b':'#fff1d6';cx.fillRect(x*W*.62,-2-y*H*.035,b,b)}
 cx.globalAlpha=1;
 g=cx.createLinearGradient(0,0,0,H*.55);g.addColorStop(0,renk(2,gun));g.addColorStop(1,renk(3,gun));cx.fillStyle=g;cx.fillRect(-R,0,2*R,R*1.6);
 /* ground grid runs towards the viewer */
 cx.strokeStyle=gun<1?'#ffdcb0':'#8fb4ff';cx.lineWidth=1.2;const uz=R*1.1,kal=1-yum(.86,1,p)*.75;
 cx.globalAlpha=.17*kal;cx.beginPath();for(let k=-16;k<=16;k++){cx.moveTo(k*W*.035,0);cx.lineTo(k*W*.035+k*uz*.42,uz)}cx.stroke();
 const kay=yol%1;for(let i=0;i<15;i++){const z=i+1-kay,y=H*.62/z;cx.globalAlpha=kal*.3*Math.min(1,(15-z)/8)*Math.min(1,y/40);cx.beginPath();cx.moveTo(-R,y);cx.lineTo(R,y);cx.stroke()}
 cx.globalAlpha=.9-gece*.55;cx.fillStyle='#fff';cx.fillRect(-R,-1.5,2*R,3);cx.globalAlpha=1}
function ciz(){
 const r=Y.x+(sakin?0:360*yum(.03,.68,p)),in_=yum(.72,1,p),dy=E.x-in_*H*.95;
 mdon.setAttribute('transform',`rotate(${r.toFixed(1)} 20 20) translate(0 ${kis(-11,11,E.x*.12).toFixed(1)})`);
 if(!goz)return;
 sahne(r,dy);don.style.transform=`rotate(${r.toFixed(2)}deg) translateY(${dy.toFixed(1)}px)`;
 ibre.setAttribute('transform',`rotate(${(kis(-62,62,Y.x)*OR).toFixed(1)})`);yay.style.opacity=1-yum(.7,.85,p);ok.style.opacity=1-yum(0,.06,p);}
function kare(z){ra=0;const dt=Math.min((z-son)/1000||.016,.034);son=z;t+=dt;
 const q=hedef();p+=(q-p)*(1-Math.exp(-dt*9));if(Math.abs(q-p)<.0004)p=q;yol+=dt*(.55+Math.abs(kaydir)*.004);
 kaydir*=Math.exp(-dt*5);const kayma=goz&&!tut?Math.sin(t*.62)*1.7:0;
 if(!tut){Y.h=fare[0]*7+kis(-9,9,kaydir*.008)+kayma;E.h=fare[1]*16}
 for(let i=0;i<2;i++){yaylan(Y,120,tut?22:12,dt/2);yaylan(E,110,tut?21:13,dt/2)}
 ciz();if(goz||tut||Math.abs(Y.x-Y.h)+Math.abs(Y.v)+Math.abs(kaydir)>.05)uyan()}
const uyan=()=>{if(!ra&&!sakin&&!document.hidden)ra=requestAnimationFrame(kare)};
p=sakin?0:hedef();boyut();new ResizeObserver(()=>{boyut();ciz()}).observe(gos);
if(!sakin){
 if(p<.02){Y.x=-22;E.x=40}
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

/* ---- heading tape: follows the scroll, and scrolls the page when dragged */
const bol=$$('section[data-ad]').filter(s=>s!==ufuk),serit=$('#serit'),kay=$('.kay'),et=bol.map(s=>{const a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.ad;a.draggable=false;kay.append(a);return a});
let us=[],ar=190,onceki=-1;
const olc=()=>{ar=et[1].offsetWidth||190;const m=kok.scrollHeight-innerHeight;us=bol.map(s=>Math.min(m,s.getBoundingClientRect().top+scrollY-90))};
const yer=()=>{const y=scrollY;if(y<=us[0])return kis(-.6,0,(y-us[0])/500);for(let i=0;i<us.length-1;i++)if(y<us[i+1])return i+(y-us[i])/Math.max(1,us[i+1]-us[i]);return us.length-1};
const seritCiz=()=>{const p=yer(),i=kis(0,et.length-1,Math.round(p));kay.style.transform=`translateX(${(-p*ar).toFixed(1)}px)`;if(i!==onceki){et[onceki]?.removeAttribute('aria-current');et[i].setAttribute('aria-current','true');onceki=i}kok.classList.toggle('gecti',scrollY>ufuk.offsetHeight-innerHeight*.55)};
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

/* ---- a light follows the mouse over the cards */
pr.forEach(p=>p.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=p.getBoundingClientRect();p.style.setProperty('--x',e.clientX-r.left+'px');p.style.setProperty('--y',e.clientY-r.top+'px')}));

/* ---- badges: the light passes once */
const rz=$('.rozet');[...rz.children].forEach((l,i)=>l.style.setProperty('--k',i));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){rz.classList.add('isik');o.disconnect()}},{threshold:.4}).observe(rz);

/* ---- photos: change by themselves while on screen, a tap shows the next one */
const kare_=$('.kare'),fo=[...kare_.querySelectorAll('img')],nk=[...kare_.querySelectorAll('i')];let fi=0,fz=0,fg=false;
const foto=n=>{fi=n%fo.length;fo.forEach((f,i)=>f.classList.toggle('on',i===fi));nk.forEach((f,i)=>f.classList.toggle('on',i===fi));clearTimeout(fz);if(fg&&!sakin)fz=setTimeout(()=>foto(fi+1),4500)};
kare_.onclick=()=>foto(fi+1);foto(0);new IntersectionObserver(e=>{fg=e[0].isIntersecting;foto(fi)},{threshold:.3}).observe(kare_);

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
