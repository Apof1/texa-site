(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),kok=document.documentElement;

/* ---- the land (sahne.js, lidar.js) sits behind the whole page. Each section is a spot on the map and the camera flies between them */
const ufuk=$('#ufuk'),gos=$('.gosterge'),mdon=$('#mdon'),ok=$('.kaydir'),kon=$('.konum'),yum=(a,b,x)=>{x=kis(0,1,(x-a)/(b-a));return x*x*(3-2*x)};
/* between midnight and five Piksel is asleep */
const gy=new Date().getHours()<5;
let p=0,goz=true,DUR=[],UH=1,IW=innerWidth;
/* sizes are read when they change, never while drawing */
const hedef=()=>kis(0,1,scrollY/UH);
const RT={gok:[.36,.78,1],kahve:[1,.60,.32],mor:[.94,.48,.70],sari:[1,.77,.24]};
const kurDurak=(D,ad)=>{const y0=ad.yo;DUR=bol.map((s,i)=>{const[x,z]=D[i%D.length].map(v=>v*.55),r=Object.keys(RT).find(k=>s.classList.contains(k));return s.id==='iletisim'?{x,z,d:.72,yo:y0+.15+i*.13,ey:.24,dy:.03,ky:.12,ka:0,k:.6,ton:[0,0,0]}:s.id==='ben'?{x,z,d:.62,yo:y0+.15+i*.13,ey:.26,dy:.03,ky:-.05,ka:0,k:.34,ton:[0,0,0]}:{x,z,d:.66,yo:y0+.15+i*.13,ey:.45,dy:.02,ky:-.1,ka:.15,k:.44,ton:RT[r]||[0,0,0]}})};
const ara=(a,b,f)=>{const o={ton:a.ton.map((v,i)=>v+(b.ton[i]-v)*f)};for(const k in a)if(k!=='ton')o[k]=a[k]+(b[k]-a[k])*f;return o};
/* the name leaning into the hills, then straight down to the first projects */
const uzak=W=>W<760?1.30:1.00;
const kamera=(W,H,ad)=>{const d=W<760,BAS={x:ad.x,z:ad.z,d:uzak(W),yo:ad.yo,ey:ad.ey,dy:0,ky:d?-.14:-.07,ka:0,k:d?1.9:1.25,ton:[0,0,0]};p=sakin?0:hedef();/* less motion: two still views, no flight between them */if(sakin&&(!DUR.length||scrollY<us[0]))return DUR.length&&scrollY>innerHeight*.3?DUR[0]:BAS;if(!DUR.length)return BAS;
 if(scrollY<us[0])return ara(BAS,DUR[0],yum(.04,1,scrollY/Math.max(1,us[0])));const y=yer(),i=kis(0,DUR.length-1,Math.floor(y)),f=y-i;return i>=DUR.length-1?DUR[i]:ara(DUR[i],DUR[i+1],yum(0,1,f))};
/* on the right: a slice through the land under the pointer, far end on top */
const kc=document.createElement('canvas'),kg=kc.getContext('2d');kc.className='kesit';kc.setAttribute('aria-hidden','true');
const yeniAd=(k,hata)=>{const v=YERLER[k];if(!v)return;kon.innerHTML=`${v.ad}<span>${hata?'The other map did not load':`${v.lat.toFixed(4)}° N, ${v.lon.toFixed(4)}° E`}</span>`;kon.setAttribute('aria-label',v.ad+'. Show another place');const a=$('#taban-yer');if(a)a.textContent=`${v.ad}, ${v.lat.toFixed(2)}° N ${v.lon.toFixed(2)}° E`};
/* a style is only written when it changes */
const yazS=(e,v)=>{v=Math.round(v*100)/100;if(e._o!==v)e.style.opacity=e._o=v};
let yn={yo:0},ks=0,kx=0,kz=0,KW=0,KH=0;const kesit=(hed,t,al)=>{if(IW<900||!D.L.ad)return;yazS(kc,al);if(!al||t-ks<.03&&!sakin)return;ks=t;const o=Math.min(devicePixelRatio||1,2),w=kc.clientWidth,h=kc.clientHeight;if(KW!==w*o||KH!==h*o){KW=kc.width=w*o;KH=kc.height=h*o}kg.setTransform(o,0,0,o,0,0);kg.clearRect(0,0,w,h);const sy=Math.sin(yn.yo),cy=Math.cos(yn.yo),hu=hed?hed[0]*cy-hed[1]*sy:0,hv=hed?hed[0]*sy+hed[1]*cy:.45;kx+=(hu-kx)*.25;kz+=(hv-kz)*.25;
 const L=D.L,k=L.ad,ye=z=>L.yuk(kis(-1,1,kx*cy+z*sy),kis(-1,1,z*cy-kx*sy)),on=z=>kis(0,1.25,(L.metre(ye(z))-k.az)/(k.cok-k.az)),en=w-78;for(let y=2;y<h;y+=4){const v=on((y/h)*1.8-.9),x=w-6-v*en,c=v<.3?`96,${120+v*330|0},255`:v<.62?`${120+v*200|0},220,${235-v*220|0}`:'255,190,90';kg.fillStyle=`rgb(${c})`;kg.beginPath();kg.arc(x,y,1.5,0,7);kg.fill();kg.fillStyle=`rgba(${c},.30)`;for(let q=x+7;q<w-3;q+=7)kg.fillRect(q,y-.6,1.2,1.2)}
 const y=(kz+.9)/1.8*h,v=on(kz),x=w-6-v*en,m=(Math.round(L.metre(ye(kz)))||0).toLocaleString('en');kg.fillStyle='#ffc53d';kg.beginPath();kg.arc(x,y,4.5,0,7);kg.fill();kg.font='700 15px Ufuk,sans-serif';kg.textAlign='right';kg.textBaseline='middle';kg.shadowColor='#0a0a1c';kg.shadowBlur=6;kg.fillText(m+' m',x-11,y);kg.shadowBlur=0};
const sars=()=>$('main').animate([{transform:'none'},{transform:'translate(-5px,3px)'},{transform:'translate(5px,-4px)'},{transform:'translate(-3px,2px)'},{transform:'none'}],{duration:340});
let sk0=0,md0=0,konK=false;const D=typeof Sahne==='function'?Sahne({tuv:$('#gokyuzu'),gos,h1:$('#ufuk h1'),kamera,uzat:1.3,uzak,gen:(W,H)=>W<760?.74:Math.min(1.06,W/H*(W<H?1.31:.91)),goz:()=>sakin?scrollY<=innerHeight*.3:goz&&hedef()<.34,hizli:()=>hedef()>.04,sars,yeniAd,bul:a=>bul(a),get bolum(){return bol.length},yeni:(k,v,D,ad)=>{kurDurak(D,ad);yn=ad;clearTimeout(sk0);sk0=setTimeout(sirtKur,sakin?0:2600)},
 kare(s,hed,t){if(goz){const gi=yum(2.6,3.4,D.ilk),al=(1-yum(.05,.30,p))*gi;yazS(ok,1-yum(0,.06,p));yazS(kon,(1-yum(.08,.34,p))*gi);const k=p>.25;if(k!==konK){konK=k;kon.style.pointerEvents=k?'none':''}kesit(hed,t,al)}else if(t-md0>.25){md0=t;mdon.style.transform=`rotate(${(Math.sin(s.yo)*16).toFixed(1)}deg) translateY(${kis(-9,9,(s.ey-.45)*14).toFixed(1)}px)`}}}):null,L=D?.L;
if(D){gos.append(kc);kon.onclick=()=>D.gez(D.baska());new IntersectionObserver(e=>{goz=e[0].isIntersecting}).observe(ufuk)}else kon.remove();

/* ---- heading tape: follows the scroll, and scrolls the page when dragged */
const bol=$$('section[data-ad]').filter(s=>s!==ufuk),serit=$('#serit'),kay=$('.kay'),et=bol.map(s=>{const a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.ad;a.draggable=false;kay.append(a);return a});
let us=[],ar=190,onceki=-1,gecti=null;
const olc=()=>{IW=innerWidth;UH=Math.max(1,ufuk.offsetHeight-innerHeight);ar=et[1].offsetWidth||190;const m=kok.scrollHeight-innerHeight;us=bol.map(s=>Math.min(m,s.getBoundingClientRect().top+scrollY-90))};
const yer=()=>{const y=scrollY;if(y<=us[0])return kis(-.6,0,(y-us[0])/500);for(let i=0;i<us.length-1;i++)if(y<us[i+1])return i+(y-us[i])/Math.max(1,us[i+1]-us[i]);return us.length-1};
const seritCiz=()=>{const p=yer(),i=kis(0,et.length-1,Math.round(p));kay.style.transform=`translateX(${(-p*ar).toFixed(1)}px)`;if(i!==onceki){et[onceki]?.removeAttribute('aria-current');et[i].setAttribute('aria-current','true');onceki=i}const g=scrollY>innerHeight*.55;if(g!==gecti){gecti=g;kok.classList.toggle('gecti',g)}};
olc();seritCiz();addEventListener('scroll',seritCiz,{passive:true});new ResizeObserver(()=>{olc();seritCiz()}).observe(document.body);
{let b=null,oy=false;serit.addEventListener('pointerdown',e=>{b={x:e.clientX,p:yer()};oy=false});
 addEventListener('pointermove',e=>{if(!b)return;const d=e.clientX-b.x;if(!oy&&Math.abs(d)<6)return;if(!oy){oy=true;serit.setPointerCapture?.(e.pointerId)}const p=kis(0,us.length-1,b.p-d/ar),i=Math.min(Math.floor(p),us.length-2);scrollTo({top:us[i]+(us[i+1]-us[i])*(p-i),behavior:'instant'})});
 const c=()=>{b=null};addEventListener('pointerup',c);addEventListener('pointercancel',c);serit.addEventListener('click',e=>{if(oy){e.preventDefault();e.stopPropagation();oy=false}},true)}
et.forEach((a,i)=>a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))kay.style.transform=`translateX(${-i*ar}px)`}));

/* ---- projects: only one drawing runs at a time; the tapped row stays where it was */
/* a resting drawing keeps its pose as plain styles: a paused animation would still hold a layer for every moving part */
const dondur=c=>{const A=c.shadowRoot?.getAnimations?.();if(!A?.length||c.hasAttribute('dur'))return;try{A.forEach(a=>a.commitStyles())}catch{return}c._an=A.map(a=>a.currentTime);c.toggleAttribute('dur',true)},coz=c=>{if(!c.hasAttribute('dur'))return;c.removeAttribute('dur');c.shadowRoot.getAnimations().forEach((a,i)=>{if(c._an[i]!=null)a.currentTime=c._an[i]})};
const pr=$$('.proje'),oyna=p=>pr.forEach(q=>{const c=q.querySelector('.cizim');if(!c)return;const a=!sakin&&q===p;if(c.hasAttribute('oyna')===a)return;if(a)coz(c);c.toggleAttribute('oyna',a);if(!a)dondur(c);const s=c.shadowRoot?.querySelector('svg');if(s?.pauseAnimations)a?s.unpauseAnimations():s.pauseAnimations()});
pr.forEach(q=>{const c=q.querySelector('.cizim');if(!c)return;const h=c.querySelector('template');if(h&&!c.shadowRoot){c.attachShadow({mode:'open'}).append(h.content);h.remove()}c.shadowRoot?.querySelector('svg')?.pauseAnimations?.();dondur(c)});
let ust=null;const sec=()=>{const a=ust||pr.find(p=>p.open&&gorun(p));if(a)return oyna(a);let en=null,m=1e9;for(const p of pr){const r=p.getBoundingClientRect(),u=Math.abs(r.top+r.height/2-innerHeight*.5);if(u<m){m=u;en=p}}oyna(m<innerHeight*.6?en:null)};
const gorun=p=>{const r=p.getBoundingClientRect();return r.bottom>90&&r.top<innerHeight*.85};
let cpa=0,bek=0;addEventListener('scroll',()=>{if(!bek)bek=setTimeout(()=>{bek=0;sec()},140)},{passive:true});sec();
pr.forEach(p=>{const s=p.firstElementChild;s.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){ust=p;sec()}});s.addEventListener('pointerleave',()=>{ust=null});
 /* the tapped title stays under the finger while the one above it closes. scroll anchoring rests meanwhile */
 s.addEventListener('click',()=>{const y=s.getBoundingClientRect().top;kok.style.overflowAnchor='none';clearTimeout(cpa);cpa=setTimeout(()=>{kok.style.overflowAnchor=''},600);requestAnimationFrame(()=>scrollBy({top:s.getBoundingClientRect().top-y,behavior:'instant'}))});
 p.addEventListener('toggle',()=>{if(p.open&&D){const r=s.getBoundingClientRect();D.dalga(r.left+r.width*.12,kis(0,innerHeight,r.top+r.height/2),2)}if(p.open)history.replaceState(null,'','#'+p.id);else if(location.hash==='#'+p.id)history.replaceState(null,'',location.pathname);sec()})});
const git=()=>{const p=pr.find(q=>'#'+q.id===location.hash);if(p){p.open=true;p.scrollIntoView({block:'start',behavior:'instant'})}};addEventListener('hashchange',git);git();

if(!sakin&&innerWidth<=760){const g=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('bekle','gel');g.unobserve(e.target)}}),{rootMargin:'0px 0px -4% 0px'});{const p=$('.kare');p.classList.add('bekle');g.observe(p)}}

/* ---- every project is a ridge. its id seeds the shape; it is drawn once, a little before it comes on screen */
{const { max, min, round, floor } = Math;
const rnd = s => (s = Math.sin(s * 127.1) * 43758.5453, s - floor(s));
const noise = (x, s) => { const i = floor(x), f = x - i, a = rnd(i + s); return a + (rnd(i + 1 + s) - a) * f * f * (3 - 2 * f) };
const unit = v => max(0, min(1, v));

function draw(d) {
  const css = getComputedStyle(d), num = n => parseFloat(css.getPropertyValue(n)), $ = q => d.querySelector(q), pic = $('.resim'), ad = $('.ad');
  const W = d.offsetWidth, big = W > 760, A = num('--a') * num('--m'), H = floor(A + (big ? 190 : 64)), u = big ? 150 : 80;
  const x0 = pic.offsetLeft, p = pic.offsetWidth, x1 = ad.offsetLeft - 14, x2 = x1 + ad.offsetWidth + 78, top = $('h3').offsetTop - 2;
  const s = [...d.id].reduce((h, k) => (h * 31 + k.charCodeAt()) % 9973, 7), r = i => rnd(s + i);
  // hills [middle, width, height]: over the picture, a rival to the right, three small ones
  const hills = [[x0 + p * (.3 + .4 * r(0)), p * .8, .74 + .26 * r(1)], [W * (.5 + .5 * r(2)), u * (.6 + .8 * r(3)), .25 + .75 * r(4)],
   ...[1, 2, 3].map(i => [W * r(i * 7), u * (.4 + .6 * r(i * 9)), .2 + .4 * r(i * 5)])];
  // wide screens: each side falls at its own distance
  const L = big ? (x0 - 20) * r(31) : 0, R = big ? x2 + (W - x2) * (1 - r(37)) : W, side = (v, i) => (1 + r(i)) * 70 * max(0, v / 150) ** 1.4;
  const e = big ? 9 : 5, y = Array.from({ length: W / e + 3 }, (_, i) => {
   const x = i * e, h = max(...hills.map(([m, w, a]) => a * Math.exp(-(((x - m) / w) ** 2))));
   return 9 + A * (1 - h * .84 - (noise(x / u * 2.2, s) * .1 + noise(x / u * 6, s + 50) * .06) * (.5 + h)) + side(L - x, 41) + side(x - R, 43);
  });

  const c = $('canvas') || document.createElement('canvas'), q = min(devicePixelRatio, big ? 1.5 : 2);
  c.width = W * q; c.height = H * q; c.style.height = H + 'px'; c.ariaHidden = true;
  const g = c.getContext('2d', { willReadFrequently: true }); // CPU: no layer of its own
  g.scale(q, q); g.fillStyle = css.getPropertyValue('--r');
  // k 0 is the crest, the rest are looser rows below it, gone before the words
  for (let k = 0, i = 0; k < 5; k++) for (let x = r(k) * 4; x < W; i++) {
   const j = floor(x / e), m = (y[j + 1] - y[j]) / e, v = r(i), l = noise(x / 45, s + k * 7);
   const Y = y[j] + m * (x - j * e) + k * (4.5 + k + l * 2) + (v - .5) * (k ? 5 : 1.4);
   const o = (k ? (.64 - k * .09) * (.2 + v * l * 1.6) : .65 + l * .35) * unit((H - Y) / 50) * (x > x1 && x < x2 ? unit((top - Y) / 14) : 1);
   if (o > .03) { g.globalAlpha = o; g.beginPath(); g.arc(x, Y, k ? .5 + v * .5 : .75 + v * .6, 0, 7); g.fill() }
   x += (k ? 3.4 + v * 4.4 : 2.4 + v * 1.2) / Math.hypot(1, m);
  }
  d.style.setProperty('--k', `polygon(${y.map((v, i) => `${i * e}px ${v.toFixed(1)}px`)},100% 100%,0 100%)`);
  d.classList.add('dag');
  d.firstElementChild.append(c);
 }
/* one ridge per task, so frames slip in between. those near the screen go first, the rest follow once the opening is over */
let son=Promise.resolve(),en=0,cz=0;const sirt=d=>{if(d._g===en)return;d._g=en;yak.unobserve(d);son=son.then(()=>new Promise(r=>setTimeout(()=>r(draw(d)),sakin?0:60)))},yak=new IntersectionObserver(L=>L.forEach(e=>e.isIntersecting&&sirt(e.target)),{rootMargin:'100% 0px'}),
 bak=()=>{if(en===innerWidth)return;en=innerWidth;pr.forEach(d=>yak.observe(d));clearTimeout(cz);cz=setTimeout(()=>pr.forEach(sirt),4200)};
bak();addEventListener('resize',bak);addEventListener('touchstart',()=>{},{passive:true})}/* iOS shows the pressed state only with a touch listener */

/* ---- badges: the light passes once */
const rz=$('.rozet');[...rz.children].forEach((l,i)=>l.style.setProperty('--k',i));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){rz.classList.add('isik');o.disconnect()}},{threshold:.4}).observe(rz);

/* ---- photos: change by themselves while on screen, a tap shows the next one */
const kare_=$('.kare'),fo=[...kare_.querySelectorAll('img')],nk=[...kare_.querySelectorAll('i')];let fi=0,fz=0,fg=false,fa=null;
/* one fixed name with all three descriptions: a name that changes by itself would be read out every time */
$('.kare').setAttribute('aria-label',fo.map(f=>f.alt).join('. ')+'. Next photo');
const foto=n=>{const es=fi;fi=n%fo.length;if(fi!==es){const f=fo[fi];if(!f.complete||!f.naturalWidth){f.loading='eager';fi=es;clearTimeout(fz);if(fg&&!sakin)fz=setTimeout(()=>foto(n),900);return}}fo.forEach((f,i)=>{f.classList.toggle('on',i===fi);f.classList.toggle('alt',i===es)});fa?.finish();fa=null;if(fi!==es&&!sakin)fa=fo[fi].animate([{opacity:0,scale:1.07},{opacity:1,offset:.7},{opacity:1,scale:1}],{duration:1700,easing:'cubic-bezier(.3,0,.2,1)'});nk.forEach((f,i)=>f.classList.toggle('on',i===fi));clearTimeout(fz);if(fg&&!sakin)fz=setTimeout(()=>foto(fi+1),4500)};
kare_.onclick=()=>foto(fi+1);foto(0);new IntersectionObserver(e=>{fg=e[0].isIntersecting;if(fg)for(const f of fo)f.loading='eager';foto(fi)},{threshold:.3}).observe(kare_);

/* ---- the ground line at the end: ridges of the current place, one string each. Piksel and Ironing live on the front one */
const {G,M}=PIKSEL,RK=['150,164,255','255,200,70','206,122,68','250,178,112','255,240,212'],KARE={};
/* a model from the side, as a small picture. each one is drawn once */
const res=(ad,w,h,u)=>KARE[ad]??=(()=>{const o=Math.min(devicePixelRatio||1,2),c=document.createElement('canvas');c.width=w*o;c.height=h*o;const g=c.getContext('2d');g.scale(o,o);for(const[x,y,,k,nx,ny,nz]of M[ad]){if(nz<-.05)continue;g.fillStyle=`rgba(${RK[k]},${k===1?1:Math.min(1,.28+.75*Math.max(0,ny*.75+nx*.35+.2))})`;g.beginPath();g.arc(w/2+x*u,h-3-y*u,k===1?1.1:.72,0,7);g.fill()}return c})();
const koyC=(c,ad,w,h,u)=>{const r=res(ad,w,h,u);if(c.width!==r.width){c.width=r.width;c.height=r.height}const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(r,0,0)};
const pk=$('#piksel'),yakE=$('#yak'),koy=a=>koyC(pk.firstElementChild,a,90,72,84),koyY=a=>koyC(yakE.firstElementChild,a,124,92,112),tp=$('.toprak'),sc=$('#sirt'),sg=sc.getContext('2d'),SN=15,TEL=Array.from({length:SN},()=>({a:0,x:0,t:0,w:0,z:-9}));
let px=40,yon=1,otur=sakin||gy,uyku=gy,ziyaret=false,zs=performance.now()+6000,pg=false,ps=0,pt=0,hz=34,SW=0,SH=0,SY=[],SR=[],kalk;
function sirtKur(){if(!L?.hazir)return;SW=innerWidth;SH=tp.clientHeight;const o=Math.min(devicePixelRatio||1,2),n=Math.ceil(SW/6)+2;sc.width=SW*o;sc.height=SH*o;sg.setTransform(o,0,0,o,0,0);SY=[];SR=[];
 for(let j=0;j<SN;j++){const f=j/(SN-1),z=-.78+j*.105,en=SW<760?.8:1.7,ham=Array.from({length:n},(_,i)=>L.oran((i/(n-1)-.5)*en,z)),d=ham.map((_,i)=>{let t=0,q=0;for(let u=-4;u<=4;u++)if(ham[i+u]!==undefined){t+=ham[i+u];q++}return t/q}),mn=Math.min(...d),mx=Math.max(...d,mn+.12),ta=SH*(.30+(SW<760?.38:.47)*Math.pow(f,1.15)),am=SH*(.26-.06*f);
  SY.push(d.map(v=>ta-(v-mn)/(mx-mn)*am));const g=sg.createLinearGradient(0,ta-am,0,ta);const al=.6+.4*f;g.addColorStop(0,`rgb(255 197 61/${al})`);g.addColorStop(.45,`rgb(90 215 245/${al})`);g.addColorStop(1,`rgb(74 78 220/${al*.8})`);SR.push(g)}
 yakE.style.top=(yuz(yakE.offsetLeft+62)-88)+'px';sirtCiz();yerlestir()}
const sal=(j,x)=>{const q=TEL[j];if(!q.a)return 0;const u=(performance.now()-q.t)/1000,g=(x-q.x)/(SW*.17);return q.a*Math.exp(-u*2.6)*Math.cos(u*q.w)*Math.exp(-g*g)};
const yuz=x=>{const A=SY[SN-1];if(!A)return 0;const i=kis(0,A.length-1.01,x/6),k=i|0;return A[k]+(A[k+1]-A[k])*(i-k)+sal(SN-1,x)};
const sirtCiz=()=>{sg.clearRect(0,0,SW,SH);sg.lineCap='round';SY.forEach((A,j)=>{sg.beginPath();A.forEach((y,i)=>{const X=i*6;sg.lineTo(X,y+sal(j,X))});sg.setLineDash([0,j>9?5:4]);sg.lineWidth=1.9+j*.07;sg.lineTo(SW+20,SH+9);sg.lineTo(-9,SH+9);sg.closePath();sg.fillStyle='#0b0a1f';sg.fill();sg.beginPath();A.forEach((q,i)=>{const X=i*6;sg.lineTo(X,q+sal(j,X))});sg.strokeStyle=SR[j];sg.stroke()})};
const yerlestir=()=>{pk.style.transform=`translate(${px.toFixed(1)}px,${(yuz(px+45)-68).toFixed(1)}px) scaleX(${yon})`};
const cal=(j,x,g)=>{const q=TEL[j];q.a=kis(-15,15,g);q.x=x;q.t=performance.now();q.w=17+(SN-j)*2.6;q.z=q.t};
let koyA='';const yuru=z=>{const dt=kis(0,.05,(z-ps)/1000);ps=z;pt+=dt;if(!otur){px+=yon*hz*dt;const m=innerWidth-110;if(px>m){px=m;yon=-1}if(px<14){px=14;yon=1}
  /* now and then she stops next to Ironing, on whichever side has room */
  if(z>zs){const y=yakE.offsetLeft,sag=innerWidth-y-110>=100;if(sag?yon<0&&px<y+114&&px>y+98:yon>0&&px>y-100&&px<y-84){ziyaret=otur=true;zs=z+45000;clearTimeout(kalk);kalk=setTimeout(()=>{ziyaret=otur=false},7000)}}}
 if(TEL.some(q=>q.a)){for(const q of TEL)if(q.a&&z-q.t>2600)q.a=0;sirtCiz()}const ka=otur?'PO':'P'+Math.floor(pt*7)%4;if(ka!==koyA)koy(koyA=ka);yerlestir();if(pg)requestAnimationFrame(yuru)};
koy(otur?'PO':'P0');koyY('Y0');
if(!sakin)new IntersectionObserver(e=>{const a=e[0].isIntersecting;if(a&&!pg){pg=true;ps=performance.now();requestAnimationFrame(yuru)}else pg=a}).observe(tp);
/* strings answer to anything that crosses them */
if(!sakin){let sy=null;const y0=e=>e.clientY-tp.getBoundingClientRect().top;tp.addEventListener('pointerleave',()=>{sy=null});tp.addEventListener('pointerdown',e=>{sy=y0(e)});tp.addEventListener('pointermove',e=>{const y=y0(e),x=e.clientX;if(sy!==null)SY.forEach((A,j)=>{const q=A[kis(0,A.length-1,Math.round(x/6))];if((sy-q)*(y-q)<=0&&sy!==y)cal(j,x,(y-sy)*1.1+Math.sign(y-sy)*4)});sy=y;const s=performance.now();if(TEL.every(q=>s-q.z<1600)){TEL.forEach(q=>q.z=-9999);bul('tel')}})}
const topla=(x,g)=>{if(!sakin)TEL.forEach((_,j)=>setTimeout(()=>cal(j,x,g),(SN-1-j)*28))};
pk.onclick=()=>{kalp(pk);uyku=false;clearTimeout(kalk);otur=true;koy('PO');topla(px+45,-6);if(!sakin)kalk=setTimeout(()=>{otur=false},4200)};
yakE.onclick=()=>{kalp(yakE);if(!sakin){yakE.animate([{transform:'none'},{transform:'translateY(-30px) rotate(-6deg)'},{transform:'none'}],{duration:420,easing:'ease-in-out'});setTimeout(()=>topla(yakE.offsetLeft+55,13),380)}kalp(yakE,'Moo')};
addEventListener('resize',()=>{if(innerWidth!==SW||tp.clientHeight!==SH)sirtKur()});

/* ---- hidden surprises; found ones are remembered on this device only */
/* nothing pops up: the row of lamps at the bottom of the page is the only place that counts */
const TOP=10,ANAHTAR='surpriz2';let bulunan=new Set();try{bulunan=new Set(JSON.parse(localStorage[ANAHTAR]||'[]'))}catch{}
function bul(ad){if(bulunan.has(ad))return;bulunan.add(ad);try{localStorage[ANAHTAR]=JSON.stringify([...bulunan])}catch{}sayYaz();say.children[Math.min(TOP,bulunan.size)-1].animate([{transform:'scale(1)'},{transform:'scale(2.2)'},{transform:'scale(1)'}],{duration:700});if(bulunan.size===TOP)setTimeout(()=>D?.havalan(4000),900)}
const say=document.createElement('p');say.className='bulunan';say.setAttribute('role','status');say.innerHTML='<i></i>'.repeat(TOP)+'<span></span>';$('.taban').children[0].after(say);
const sayYaz=()=>{const n=Math.min(TOP,bulunan.size);[...say.children].forEach((i,k)=>i.classList.toggle('yan',k<n));say.lastChild.textContent=n===TOP?'All 10 found. Piksel likes you.':`Surprises ${n}/${TOP}`};sayYaz();
const kalp=(e,y)=>{if(sakin)return;const k=document.createElement('span');k.textContent=y||'♥';k.setAttribute('aria-hidden','true');const r=e.getBoundingClientRect();k.style.cssText=`position:fixed;z-index:7;left:${r.left+r.width/2-10}px;top:${r.top-14}px;color:${y?'#ffd9a8':'#ff6b81'};font:700 1.5rem/1 Ufuk,sans-serif;pointer-events:none`;document.body.append(k);k.animate([{transform:'none',opacity:1},{transform:`translate(${Math.random()*40-20}px,-70px) scale(1.4)`,opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>k.remove()};
{let s='';addEventListener('keydown',e=>{if(e.key.length!==1||e.ctrlKey||e.metaKey)return;s=(s+e.key.toLocaleLowerCase('tr')).slice(-6);if(s==='adalet')D?.gok()})}
/* the old code: gravity goes off for a moment */
{const K=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight'];let i=0;addEventListener('keydown',e=>{i=e.key===K[i]?i+1:e.key===K[0]?1:0;if(i<K.length)return;i=0;if(!D||sakin)return;D.havalan(3600)})}
D?.basla();
/* for whoever opens the console */
console.log('%c'+[...G,'...k.k.....k.k...'].map(s=>[...s].map(h=>h==='k'?'██':h==='y'?'░░':'  ').join('')).join('\n')+'%c\nLooking under the hood? I like that.\nWrite to me: texapy@proton.me','color:#ffc53d;line-height:1;font-family:monospace','font:14px sans-serif');
/* the host lets browsers keep an old page for 10 minutes: ask once, reload if a newer one is out */
const sur=/ana\.js\?v=(\w+)/,su=document.querySelector('script[src*="ana.js"]')?.src.match(sur)?.[1];
if(su)fetch(location.pathname,{cache:'no-cache'}).then(r=>r.ok?r.text():'').then(h=>{const y=h.match(sur)?.[1];if(y&&y!==su&&sessionStorage.taze!==y&&scrollY<innerHeight){sessionStorage.taze=y;location.reload()}}).catch(()=>{});
})();
/* the address in the clipboard, for those without a mail app */
{const k=document.querySelector('.kopya');let z=0;if(!navigator.clipboard)k.remove();else k.onclick=()=>navigator.clipboard.writeText('texapy@proton.me').then(()=>{k.textContent='Copied';k.classList.add('oldu');clearTimeout(z);z=setTimeout(()=>{k.textContent='Copy address';k.classList.remove('oldu')},2200)},()=>{})}
