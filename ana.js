(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),kok=document.documentElement;

/* ---- first screen: one canvas sky. Scrolling flies the barrel roll and takes the day into night */
const ufuk=$('#ufuk'),gos=$('.gosterge'),don=$('.don'),mdon=$('#mdon'),yay=$('.yay'),ok=$('.kaydir'),tuv=$('#gokyuzu'),cx=tuv.getContext('2d');
const OR=.35,kon=(ac,r=360)=>{const t=(ac*OR-90)*Math.PI/180;return[r*Math.cos(t),r*Math.sin(t)]};
yay.innerHTML='<path d="M'+kon(-60).join(' ')+'A360 360 0 0 1 '+kon(60).join(' ')+'" fill="none" stroke="#fff" stroke-width="2"/>'+[-60,-45,-30,-20,-10,0,10,20,30,45,60].map(a=>{const b=a%30?8:15;return'<path d="M'+kon(a).join(' ')+'L'+kon(a,360+b).join(' ')+'" stroke="#fff" stroke-width="'+(a%30?2:3.4)+'"/>'}).join('')+'<g id="ibre"><path d="M0-357l-8 14h16z" fill="#ffc53d"/></g>';
const ibre=$('#ibre'),yum=(a,b,x)=>{x=kis(0,1,(x-a)/(b-a));return x*x*(3-2*x)};
/* afternoon, sunset, night: sky top, middle, horizon, far hills, near hills, field a, field b, soil, runway */
const RENK=[['124a96','3a80c8','f0a868','5b86b8','2f567f','6d6a2e','94682c','4b4520','35383f'],['1f1b55','a23c68','ff8c3e','87395a','3d1c3c','5a3329','7c402c','361f22','251c26'],['050816','121845','40336f','1c2149','0c1126','10182b','161f38','0c1220','111727']].map(d=>d.map(h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))));
const renk=(k,u)=>{const i=u<1?0:1,f=u-i;return'rgb('+RENK[i][k].map((c,n)=>Math.round(c+(RENK[i+1][k][n]-c)*f))+')'};
const ras=(n=>()=>(n=n*16807%2147483647)/2147483647)(77);
const YIL=Array.from({length:150},()=>[ras()*2-1,ras(),ras()*1.3+.5,ras()*6]),SEH=Array.from({length:190},()=>{const x=(ras()+ras()+ras())/1.5-1;return[x,ras()**2,ras()*1.5+.7,ras()<.7]});
const sirt=(n,a,b)=>{const f=[ras()*9,ras()*9,ras()*9];return Array.from({length:n+1},(_,i)=>{const x=i/n*2-1;return[x,a+b*(.5+.28*Math.sin(x*9+f[0])+.17*Math.sin(x*23+f[1])+.09*Math.sin(x*61+f[2]))]})};
const DAG=[sirt(90,.035,.12),sirt(90,.012,.06)],BUL=Array.from({length:11},()=>[ras()*2-1,.16+ras()*.62,.5+ras()*.8,.25+ras()*.75]);
const puf=c=>{const k=document.createElement('canvas');k.width=360;k.height=130;const g=k.getContext('2d');for(let i=0;i<26;i++){const u=ras()*2-1,r=(1-u*u)*34+14,x=180+u*140,y=74-ras()*(1-u*u)*24,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},.34)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,360,130)}return k},PUF=[puf('255,255,255'),puf('255,138,110')];
let W=1,H=1,D=1,cy=1,R=1;
const boyut=()=>{W=gos.clientWidth;H=gos.clientHeight;D=Math.min(devicePixelRatio||1,W<760?2:1.5);tuv.width=W*D;tuv.height=H*D;R=Math.hypot(W,H);cy=don.offsetTop};
const Y={x:0,v:0,h:0},E={x:0,v:0,h:0};let p=0,tut=false,fare=[0,0],kaydir=0,sonY=scrollY,goz=true,son=0,ra=0,t=0,yol=0;
const hedef=()=>kis(0,1,scrollY/Math.max(1,ufuk.offsetHeight-innerHeight));
const yaylan=(s,k,c,dt)=>{s.v+=((s.h-s.x)*k-s.v*c)*dt;s.x+=s.v*dt};
function sahne(r,dy){
 const gun=yum(.02,.4,p)+yum(.42,.78,p),gece=yum(.5,.82,p),aks=1-Math.abs(gun-1),HH=Math.min(H,W*1.15);
 cx.setTransform(D,0,0,D,0,0);cx.translate(W/2,cy);cx.rotate(r*Math.PI/180);cx.translate(0,dy);
 let g=cx.createLinearGradient(0,-H*.75,0,0);g.addColorStop(0,renk(0,gun));g.addColorStop(.62,renk(1,gun));g.addColorStop(1,renk(2,gun));cx.fillStyle=g;cx.fillRect(-R,-R*1.6,2*R,R*1.6+1);
 if(gece>0){cx.fillStyle='#fff';for(const[x,y,b,f]of YIL){cx.globalAlpha=gece*(.45+.4*Math.sin(t*1.4+f));cx.fillRect(x*R*.8,-20-y*R*.9,b,b)}
  const mx=-W*.34,my=-H*(.16+.2*gece),mr=Math.min(W,H)*.042;cx.globalAlpha=gece;g=cx.createRadialGradient(mx,my,mr*.6,mx,my,mr*6);g.addColorStop(0,'rgba(190,205,255,.35)');g.addColorStop(1,'rgba(190,205,255,0)');cx.fillStyle=g;cx.fillRect(mx-mr*6,my-mr*6,mr*12,mr*12);cx.fillStyle='#eef1ff';cx.beginPath();cx.arc(mx,my,mr,.9,4.2);cx.arc(mx+mr*.55,my-mr*.35,mr*.86,3.75,1.35,true);cx.fill()}
 const gx=W*.33,gy=-H*.3+yum(0,.52,p)*H*.36,gr=Math.min(W,H)*.058,a=1-yum(.5,.74,p);
 if(a>0){cx.globalAlpha=a;const b=gr*(9+aks*7);g=cx.createRadialGradient(gx,gy,gr*.5,gx,gy,b);g.addColorStop(0,'rgba(255,226,160,.75)');g.addColorStop(.3,'rgba(255,176,96,.28)');g.addColorStop(1,'rgba(255,150,80,0)');cx.fillStyle=g;cx.fillRect(gx-b,gy-b,b*2,b*2);cx.fillStyle='#fff1c9';cx.beginPath();cx.arc(gx,gy,gr,0,7);cx.fill()}
 for(const[x,y,b,h]of BUL){const w=HH*.62*b,k=((x*R+yol*9*h+R)%(2*R)+2*R)%(2*R)-R,q=-y*H*.72-w*.3;cx.globalAlpha=(1-gun)*.75>0?(1-gun)*.75:0;if(cx.globalAlpha)cx.drawImage(PUF[0],k-w/2,q,w,w*.36);cx.globalAlpha=aks>0?aks*.8:0;if(cx.globalAlpha)cx.drawImage(PUF[1],k-w/2,q,w,w*.36)}
 cx.globalAlpha=1;DAG.forEach((d,i)=>{cx.fillStyle=renk(3+i,gun);cx.beginPath();cx.moveTo(-R,1);for(const[x,y]of d)cx.lineTo(x*R,-y*HH);cx.lineTo(R,1);cx.fill()});
 if(gece>0)for(const[x,y,b,s]of SEH){cx.globalAlpha=gece*(.6+.4*Math.sin(t*2+x*90));cx.fillStyle=s?'#ffc46b':'#fff1d6';cx.fillRect(x*W*.62,-2-y*HH*.03,b,b)}
 cx.globalAlpha=1;cx.fillStyle=renk(7,gun);cx.fillRect(-R,0,2*R,R*1.6);
 /* fields and a runway, sliding under the viewer; the id keeps a field's colour while it moves */
 const C=H*.6,G=Math.max(W*.42,340),kay=yol%1,tam=Math.floor(yol),f=[renk(5,gun),renk(6,gun)],Z=i=>Math.max(.22,i-kay),pist=G*.4;
 for(let i=13;i>0;i--){const z=Z(i+1),q=Z(i);if(q===z)continue;const n=Math.ceil(R*z/G)+1,u=C/z,v=C/q+.6;
  for(let k=-n;k<n;k++){let h=Math.imul(k*73856093^(tam+i)*19349663,1540483477);h=(h^h>>>13)&255;cx.globalAlpha=.35+(h>>1)/200;cx.fillStyle=f[h&1];cx.beginPath();cx.moveTo(k*G/z,u);cx.lineTo((k+.97)*G/z,u);cx.lineTo((k+.97)*G/q,v);cx.lineTo(k*G/q,v);cx.fill()}}
 cx.globalAlpha=1;cx.fillStyle=renk(8,gun);cx.beginPath();cx.moveTo(-1,0);cx.lineTo(1,0);cx.lineTo(pist/.22,C/.22);cx.lineTo(-pist/.22,C/.22);cx.fill();
 for(let i=13;i>0;i--){const z=i-kay+.02;if(z<.24)continue;const y=C/z,b=Math.min(1,(13-z)/5);
  cx.globalAlpha=.75*b*(1-gece*.4);cx.fillStyle='#fff';const z2=z+.42,w=pist*.035;cx.beginPath();cx.moveTo(-w/z2,C/z2);cx.lineTo(w/z2,C/z2);cx.lineTo(w/z,y);cx.lineTo(-w/z,y);cx.fill();
  const is=yum(.6,1.5,gun);if(is>0)for(const m of[z,z+.5])for(const x of[-1,1]){const px=x*pist*1.04/m,py=C/m,e=Math.min(9,1.1+4.2/m);cx.fillStyle='#ffc46b';cx.globalAlpha=is*b*.22;cx.beginPath();cx.arc(px,py,e*3,0,7);cx.fill();cx.globalAlpha=is*b;cx.fillStyle='#ffe9bd';cx.beginPath();cx.arc(px,py,e*.8,0,7);cx.fill()}}
 cx.globalAlpha=.6-gece*.3;g=cx.createLinearGradient(0,0,0,H*.16);const u=renk(2,gun);g.addColorStop(0,u);g.addColorStop(1,u.replace('rgb','rgba').replace(')',',0)'));cx.fillStyle=g;cx.fillRect(-R,0,2*R,H*.16);
 const son=yum(.8,1,p);if(son>0){cx.globalAlpha=son;cx.fillStyle='#0b0f18';cx.fillRect(-R*1.5,0,3*R,R*2.6)}
 cx.globalAlpha=1;gosterge_(1-yum(.68,.82,p))}
/* cockpit tapes: speed on the left, height on the right, both answer the scroll */
function gosterge_(al){if(al<=0)return;const dar=W<900,h=dar?H*.2:H*.4,yb=dar?H*.72:H*.5,w=dar?58:70,k=dar?14:Math.max(18,W*.022);
 cx.setTransform(D,0,0,D,0,0);cx.textBaseline='middle';
 const hiz=42+Math.abs(kaydir)*.05+Math.sin(t*.9)*1.2,irt=120+yum(.03,.35,p)*180-yum(.35,.9,p)*300+Math.sin(t*.7)*1.5;
 for(const[x,deg,ad,ar,yon]of[[k,hiz,'km/sa',5,1],[W-k-w,Math.max(0,irt),'metre',10,-1]]){
  cx.save();cx.globalAlpha=al*.42;cx.fillStyle='#0b1220';cx.beginPath();cx.roundRect(x,yb-h/2,w,h,14);cx.fill();cx.clip();cx.globalAlpha=al*.85;cx.fillStyle='#fff';cx.font='400 13px Ufuk,sans-serif';cx.textAlign=yon>0?'left':'right';
  const pk=30/ar,b=Math.floor((deg-h/2/pk)/ar)*ar;for(let n=b;n<=deg+h/2/pk;n+=ar){const y=yb-(n-deg)*pk,kn=yon>0?x+w:x;if(n<0)continue;cx.fillRect(yon>0?kn-9:kn,y-1,9,2);if(Math.abs(y-yb)>24)cx.fillText(n,yon>0?x+12:x+w-12,y)}
  cx.restore();cx.globalAlpha=al;cx.fillStyle='#ffc53d';cx.beginPath();cx.roundRect(x-4,yb-16,w+8,32,9);cx.fill();cx.fillStyle='#11161d';cx.font='700 18px Ufuk,sans-serif';cx.textAlign='center';cx.fillText(Math.round(deg),x+w/2,yb+1);
  cx.fillStyle='#fff';cx.font='400 13px Ufuk,sans-serif';cx.fillText(ad,x+w/2,yb+h/2+15)}cx.globalAlpha=1}
function ciz(){
 const r=Y.x+(sakin?0:360*yum(.03,.68,p)),in_=yum(.72,1,p),dy=E.x-in_*H*.95;
 mdon.setAttribute('transform',`rotate(${r.toFixed(1)} 20 20) translate(0 ${kis(-11,11,E.x*.12).toFixed(1)})`);
 if(!goz)return;
 sahne(r,dy);don.style.transform=`rotate(${r.toFixed(2)}deg) translateY(${dy.toFixed(1)}px)`;
 ibre.setAttribute('transform',`rotate(${(kis(-62,62,Y.x)*OR).toFixed(1)})`);yay.style.opacity=1-yum(.7,.85,p);ok.style.opacity=1-yum(0,.06,p);}
function kare(z){ra=0;const dt=Math.min((z-son)/1000||.016,.034);son=z;t+=dt;
 const q=hedef();p+=(q-p)*(1-Math.exp(-dt*9));if(Math.abs(q-p)<.0004)p=q;yol+=dt*(.5+Math.abs(kaydir)*.004);
 kaydir*=Math.exp(-dt*5);const kayma=goz&&!tut?Math.sin(t*.62)*1.7:0;
 if(!tut){Y.h=fare[0]*7+kis(-9,9,kaydir*.008)+kayma;E.h=fare[1]*16}
 for(let i=0;i<2;i++){yaylan(Y,120,tut?22:12,dt/2);yaylan(E,110,tut?21:13,dt/2)}
 ciz();if(goz||tut||Math.abs(Y.x-Y.h)+Math.abs(Y.v)+Math.abs(kaydir)>.05)uyan()}
const uyan=()=>{if(!ra&&!sakin&&!document.hidden)ra=requestAnimationFrame(kare)};
p=sakin?0:hedef();boyut();new ResizeObserver(()=>{boyut();ciz()}).observe(gos);if(sakin)document.fonts.load('700 18px Ufuk').then(ciz);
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
