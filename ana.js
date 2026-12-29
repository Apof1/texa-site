(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),kok=document.documentElement;

/* ---- first screen: one canvas sky. Scrolling flies the barrel roll and takes the day into night */
const ufuk=$('#ufuk'),gos=$('.gosterge'),don=$('.don'),mdon=$('#mdon'),yay=$('.yay'),ok=$('.kaydir'),tuv=$('#gokyuzu');
const OR=.35,kon=(ac,r=360)=>{const t=(ac*OR-90)*Math.PI/180;return[r*Math.cos(t),r*Math.sin(t)]};
yay.innerHTML='<path d="M'+kon(-60).join(' ')+'A360 360 0 0 1 '+kon(60).join(' ')+'" fill="none" stroke="#fff" stroke-width="2"/>'+[-60,-45,-30,-20,-10,0,10,20,30,45,60].map(a=>{const b=a%30?8:15;return'<path d="M'+kon(a).join(' ')+'L'+kon(a,360+b).join(' ')+'" stroke="#fff" stroke-width="'+(a%30?2:3.4)+'"/>'}).join('');
const ibre=$('#ibre'),yum=(a,b,x)=>{x=kis(0,1,(x-a)/(b-a));return x*x*(3-2*x)};
/* always night: sky top, middle, horizon, far parts, near parts, board, copper, chip */
const RENK=['040612','10143a','4a3168','1d1f4a','0a0d20','0a1020','2f5288','05080f'].flatMap(h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255));
const ras=(n=>()=>(n=n*16807%2147483647)/2147483647)(77),tuval=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
/* the ground is a circuit board. red: copper, green: chip body and print, blue: how far along the trace */
function kart(){const g=tuval(1024,1024);g.fillStyle='#000';g.fillRect(0,0,1024,1024);g.lineCap='round';
 const iz=(P,o,w=5)=>{g.lineWidth=w;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],n=Math.ceil(Math.hypot(c-a,d-b)/8);for(let k=0;k<n;k++){const y=b+(d-b)*k/n,f=((1024-y)/1024+o+2)%1;g.strokeStyle=`rgb(255,0,${f*255|0})`;g.beginPath();g.moveTo(a+(c-a)*k/n,y);g.lineTo(a+(c-a)*(k+1)/n,b+(d-b)*(k+1)/n);g.stroke()}}};
 const del=(x,y,r=11)=>{g.fillStyle='rgb(255,0,90)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(x,y,r*.45,0,7);g.fill()};
 for(let i=0;i<8;i++)iz([[449+i*18,1030],[449+i*18,-6]],i*.37);
 for(let i=0;i<5;i++){const x=70+i*18,a=700+i*18,b=250+i*18;iz([[x,1030],[x,a],[x+90,a-90],[x+90,b],[x,b-90],[x,-6]],i*.23+.1)}
 for(let i=0;i<5;i++){const x=952-i*18,a=560+i*18,b=170+i*18;iz([[x,1030],[x,a],[x-80,a-80],[x-80,b],[x,b-80],[x,-6]],i*.29+.4)}
 const cip=(x,y,w,h,ad,py)=>{for(let i=0;i<8;i++){const q=y+h*(i+.5)/8;iz([[x-20,q],[x+w+20,q]],.2,9)}for(let i=0;i<6;i++){const q=x+w*(i+.5)/6;iz([[q,y-20],[q,y+h+20]],.2,9)}g.fillStyle='rgb(0,120,0)';g.beginPath();g.roundRect(x,y,w,h,10);g.fill();g.fillStyle='rgb(0,255,0)';g.beginPath();g.arc(x+20,y+20,6,0,7);g.fill();g.font=`700 ${py}px Ufuk,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(ad,x+w/2,y+h/2)};
 for(const[x,y,x2]of[[420,180,449],[420,216,449],[420,820,449],[590,470,575],[590,506,575]])iz([[x,y],[x2,y]],.5);
 cip(250,120,160,200,'ESP32',44);cip(610,430,180,180,'STM32',46);cip(255,700,150,150,'PIKSEL',36);cip(625,770,170,110,'IRONING',34);
 for(const[x,y]of[[230,470],[300,520],[370,450],[640,120],[700,200],[770,120],[600,690],[800,690],[330,930],[250,960]])del(x,y);
 iz([[230,470],[280,420],[320,420],[370,450]],.3);iz([[640,120],[700,200],[770,120]],.6);iz([[600,690],[800,690]],.1);iz([[330,930],[250,960]],.8);
 for(const[x,y]of[[640,300],[720,300],[250,590],[340,590]]){iz([[x-34,y],[x+34,y]],.4,20);g.fillStyle='rgb(0,120,0)';g.fillRect(x-20,y-12,40,24)}
 return g.canvas}
/* skyline built from parts. red: far, green: near, blue: lights */
function sehir(){const g=tuval(2048,256);g.fillStyle='#000';g.fillRect(0,0,2048,256);g.globalCompositeOperation='lighter';
 const kat=(c,n,a,b,isik)=>{let x=0;while(x<2048){const w=n*(.6+ras()),h=a+ras()**2*b,t=ras(),y=256-h,sg=Math.min(w,2048-x);g.fillStyle=c;
  if(t<.34){g.beginPath();g.roundRect(x,y,sg*.92,h+20,[14,14,0,0]);g.fill()}
  else if(t<.54){g.fillRect(x,y+h*.35,sg*.96,h);for(let i=0;i<6;i++)g.fillRect(x+sg*(.04+i*.155),y,sg*.08,h*.4)}
  else if(t<.7){g.fillRect(x,256-h*.45,sg*.95,h);g.fillRect(x+sg*.45,y,4,h);g.beginPath();g.arc(x+sg*.45+2,y+4,7,0,7);g.fill()}
  else if(t<.86){g.fillRect(x,y,sg*.8,h);g.fillRect(x+sg*.1,y-9,sg*.6,10)}
  else{g.beginPath();g.arc(x+sg*.45,256-h*.35,Math.min(sg*.45,h*.6),0,7);g.fill()}
  if(isik){g.fillStyle='#00f';for(let q=y+16;q<248;q+=13)for(let k=x+8;k<x+sg*.78;k+=12)if(ras()<.33)g.fillRect(k,q,5,6)}x+=w}};
 kat('#f00',110,70,150);kat('#0f0',84,30,95,1);return g.canvas}
function bulut(){const g=tuval(512,256);g.fillStyle='#000';g.fillRect(0,0,512,256);for(let n=0;n<7;n++){const X=ras()*512,Y=60+ras()*140;for(let i=0;i<16;i++){const u=ras()*2-1,r=(1-u*u)*24+8,y=Y-ras()*(1-u*u)*16;for(const d of[-512,0,512]){const x=X+u*75+d,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}}}return g.canvas}
const PAR=`precision highp float;uniform vec2 boy,mer;uniform vec3 don,olc,ay,renk[8],fare;uniform float z0,t,boot,son;uniform sampler2D kart,sehir,bulut;
float ras(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 q=vec2(gl_FragCoord.x,boy.y-gl_FragCoord.y)*olc.z;float fr=length(q-fare.xy);q-=mer;q=vec2(q.x*don.x+q.y*don.y,q.y*don.x-q.x*don.y);q.y-=don.z;float H=olc.y,W=olc.x,HH=min(H,W*1.15);vec3 c;
 if(q.y<0.){float y=-q.y/H,k=clamp(y/.75,0.,1.);c=k<.38?mix(renk[2],renk[1],smoothstep(0.,.38,k)):mix(renk[1],renk[0],(k-.38)/.62);
  /* the moon rises amber behind the city and turns white on the way up. ay.z: how amber */
  vec2 m=(q-ay.xy)/min(W,H);float d=length(m);vec3 ar=mix(vec3(.86,.9,1.),vec3(1.,.74,.4),ay.z);
  vec2 w=vec2(q.x*.86+q.y*.5,q.y*.86-q.x*.5)/HH;float sy=exp(-pow((w.y+.42)*4.6,2.))*(.35+texture2D(bulut,w*vec2(.5,1.1)+.3).r+.6*texture2D(bulut,w*vec2(1.3,2.7)).r);
  c+=sy*vec3(.2,.17,.38);
  for(int n=0;n<2;n++){float o=n==0?25.:12.;vec2 g=q/o,i=floor(g);float h=ras(i+o);c+=(n==0?1.25:.85)*step(n==0?.93:.975-.07*sy,h)*smoothstep(n==0?.075:.12,.02,length(fract(g)-.2-.6*vec2(ras(i+7.),h)))*(.6+.4*sin(t*1.6+h*900.))*mix(vec3(.75,.85,1.),vec3(1.,.88,.7),ras(i+3.))*smoothstep(.09,.2,d);}
  float kn=floor(t/8.),kf=t-kn*8.;if(kf>.03&&kf<.9){vec2 yn=vec2(-.9,.436),e=q-vec2((ras(vec2(kn,3.))-.3)*W*.8,-H*(.3+.14*ras(vec2(kn,9.))))-yn*kf*H*.6;float al=-dot(e,yn);c+=step(0.,al)*smoothstep(150.,0.,al)*smoothstep(1.7,.2,abs(dot(e,vec2(-yn.y,yn.x))))*smoothstep(.9,.5,kf);}
  c+=ar*(exp(-d*13.)*.5+exp(-d*3.6)*.2);
  float yz=1.-.2*texture2D(bulut,m*2.6+vec2(.31,.62)).r-.16*texture2D(bulut,m*5.5+vec2(.7,.55)).r;c=mix(c,ar*yz*(1.06-d*d*22.),smoothstep(.083,.0805,d));
  float b=texture2D(bulut,vec2(q.x/(HH*1.5)+t*.006,y*1.5)).r+.6*texture2D(bulut,vec2(q.x/(HH*.9)+t*.011+.4,y*2.4+.3)).r;b*=smoothstep(.2,.4,y)*smoothstep(.95,.6,y);c=mix(c,vec3(.1,.1,.24)+ar*exp(-d*4.5)*.6,clamp(b,0.,1.)*.5);
  float v=y*H/(HH*.2);if(v<1.){vec3 p=texture2D(sehir,vec2(q.x/(HH*2.1),v)).rgb,r=texture2D(sehir,vec2(q.x/(HH*1.7)+.37,v*1.15)).rgb;c=mix(c,mix(renk[2],renk[3],.75),r.r);c=mix(c,renk[4],p.g);c+=vec3(1.,.72,.36)*p.b*p.g;}
 }else{float z=H*.6/max(q.y,.5),y=q.y/H;vec2 u=vec2(q.x*z/max(W*.42,340.),z*2.2+z0)/2.6;u.x+=.5;vec3 p=texture2D(kart,u).rgb;float par=texture2D(kart,u,3.).r;
  float dal=fract(t*.45-p.b/max(p.r,.05)),pu=pow(1.-dal,7.)*p.r;
  c=renk[5]*(.8+.35*smoothstep(0.,.5,y));c=mix(c,renk[6],smoothstep(.25,.6,p.r)*.85);
  c+=mix(vec3(.55,.66,.9),vec3(1.,.66,.32),ay.z)*(p.r*.75+.05)*exp(-pow((q.x-ay.x)/(W*.05+q.y*.32),2.));
  c=mix(c,renk[7],smoothstep(.2,.4,p.g));c=mix(c,vec3(.93,.95,1.),smoothstep(.65,.9,p.g)*.85);
  vec3 is=mix(vec3(.35,.85,1.),vec3(1.,.62,.25),step(.5,fract(u.x*3.)));c+=is*pu*1.55+is*par*par*.16;c+=(is*p.r*(.5+.5*sin(p.b*30.-t*14.))+vec3(.35,1.,.55)*smoothstep(.65,.9,p.g))*boot;
  if(fare.z>0.){float f=fare.z*exp(-fr*fr/15000.);c+=vec3(.45,.88,1.)*f*p.r*.9;}
  c=mix(c,renk[2],exp(-y*15.)*.5);c=mix(c,vec3(.043,.059,.094),son);}
 gl_FragColor=vec4(c,1.);}`;
let gl=null,U={},kal=1;
function kurGl(){gl=tuv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return;
 const p=gl.createProgram();for(const[a,b]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,PAR]]){const s=gl.createShader(a);gl.shaderSource(s,b);gl.compileShader(s);gl.attachShader(p,s)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){if(!gl.isContextLost())console.error(gl.getProgramInfoLog(p),gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join());gl=null;return}
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 for(const n of['boy','mer','don','olc','ay','son','renk','z0','t','boot','fare','kart','sehir','bulut'])U[n]=gl.getUniformLocation(p,n);
 const an=gl.getExtension('EXT_texture_filter_anisotropic');gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 [['kart',kart()],['sehir',sehir()],['bulut',bulut()]].forEach(([n,c],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(i===1)gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(an&&!i)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.uniform1i(U[n],i)})}
let W=1,H=1,cy=1,O=1,sr=0,sdy=0,boot=0,ariza=0,egim=0;
/* between midnight and five Piksel is asleep */
const gy=new Date().getHours()<5;const isik={x:0,y:0,g:0,s:0};
const boyut=()=>{W=gos.clientWidth;H=gos.clientHeight;cy=don.offsetTop;O=1/(Math.min(devicePixelRatio||1,W<=760?1.25:1.5)*kal);tuv.width=Math.round(W/O);tuv.height=Math.round(H/O);gl?.viewport(0,0,tuv.width,tuv.height)};
const Y={x:0,v:0,h:0},E={x:0,v:0,h:0};let p=0,tut=false,fare=[0,0],kaydir=0,sonY=scrollY,goz=true,son=0,ra=0,t=0,yol=0;
const hedef=()=>kis(0,1,scrollY/Math.max(1,ufuk.offsetHeight-innerHeight));
const yaylan=(s,k,c,dt)=>{s.v+=((s.h-s.x)*k-s.v*c)*dt;s.x+=s.v*dt};
function sahne(r,dy){if(!gl)return;
 const a=r*Math.PI/180;
 gl.uniform2f(U.boy,tuv.width,tuv.height);gl.uniform2f(U.mer,W/2,cy);gl.uniform3f(U.don,Math.cos(a),Math.sin(a),dy);gl.uniform3f(U.olc,W,H,O);
 gl.uniform1f(U.son,yum(.8,1,p));gl.uniform3f(U.ay,W*.335,-H*(.27+.09*yum(0,.5,p)),1-yum(0,.5,p));gl.uniform3fv(U.renk,RENK);gl.uniform1f(U.z0,yol%2.6);gl.uniform1f(U.t,t%1000);gl.uniform1f(U.boot,boot);isik.s+=(isik.g-isik.s)*.12;gl.uniform3f(U.fare,isik.x,isik.y,isik.s<.01?0:isik.s);gl.drawArrays(gl.TRIANGLES,0,3)}
/* cockpit tapes are plain elements that only slide, so phones do not repaint them */
const TA=[[5,140,'km/h'],[10,340,'metres']].map(([ar,en,ad],i)=>{const d=document.createElement('div');d.className='bant '+(i?'sag':'sol');d.setAttribute('aria-hidden','true');d.innerHTML='<div><p>'+Array.from({length:en/ar+1},(_,k)=>`<i style="top:${-k*30}px">${k*ar}</i>`).join('')+'</p></div><b></b><span>'+ad+'</span>';gos.append(d);return{d,s:d.querySelector('p'),b:d.querySelector('b'),ar,o:-1}});
function bantlar(){const al=1-yum(.68,.82,p),V=[42+Math.abs(kaydir)*.05+Math.sin(t*.9)*1.2,Math.max(0,120+yum(.03,.35,p)*180-yum(.35,.9,p)*300+Math.sin(t*.7)*1.5)];
 TA.forEach((a,i)=>{a.d.style.opacity=al;if(!al)return;a.s.style.transform=`translateY(${(V[i]/a.ar*30).toFixed(1)}px)`;const n=Math.round(V[i]);if(n!==a.o)a.b.textContent=a.o=n})}
function ciz(){
 const r=Y.x+(sakin?0:360*yum(.03,.68,p)),in_=yum(.72,1,p),dy=E.x-in_*H*.95;sr=r;sdy=dy;
 if(!goz||scrollY>H)mdon.setAttribute('transform',`rotate(${r.toFixed(1)} 20 20) translate(0 ${kis(-11,11,E.x*.12).toFixed(1)})`);
 if(!goz)return;
 sahne(r,dy);bantlar();don.style.transform=`rotate(${r.toFixed(2)}deg) translateY(${dy.toFixed(1)}px)`;
 ibre.style.transform=`rotate(${(kis(-62,62,Y.x)*OR).toFixed(2)}deg)`;yay.style.opacity=ibre.style.opacity=1-yum(.7,.85,p);ok.style.opacity=1-yum(0,.06,p);}
/* if frames stay late, draw fewer pixels */
let oz=0,ot=0,on=0;const olcum=z=>{const d=z-oz;oz=z;if(!goz||d>120||d<=0)return;ot+=d;if(++on<45)return;if(ot/on>21&&kal>.7){kal*=.75;boyut()}ot=on=0};
function kare(z){ra=0;const dt=Math.min((z-son)/1000||.016,.034);son=z;t+=dt;
 const q=hedef();p+=(q-p)*(1-Math.exp(-dt*9));if(Math.abs(q-p)<.0004)p=q;yol+=dt*(.8+Math.abs(kaydir)*.006);olcum(z);
 kaydir*=Math.exp(-dt*5);const kayma=goz&&!tut?Math.sin(t*.62)*1.7:0;
 if(!tut){Y.h=fare[0]*7+kis(-9,9,kaydir*.008)+kayma-egim;E.h=fare[1]*16;if(ariza>z){Y.h+=Math.sin(z*.05)*18;E.h+=Math.cos(z*.033)*30}}boot=Math.max(0,boot-dt/3);
 for(let i=0;i<2;i++){yaylan(Y,120,tut?22:12,dt/2);yaylan(E,110,tut?21:13,dt/2)}
 ciz();if(goz||tut||boot>0||ariza>z||Math.abs(Y.x-Y.h)+Math.abs(Y.v)+Math.abs(kaydir)>.05)uyan()}
const uyan=()=>{if(!ra&&!sakin&&!document.hidden)ra=requestAnimationFrame(kare)};
p=sakin?0:hedef();boyut();new ResizeObserver(()=>{boyut();ciz()}).observe(gos);
Promise.race([document.fonts.load('700 44px Ufuk'),new Promise(r=>setTimeout(r,1500))]).catch(()=>{}).then(()=>requestAnimationFrame(()=>setTimeout(()=>{try{kurGl()}catch(e){console.error(e);gl=null}boyut();ciz()})));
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
 s.addEventListener('click',()=>{const b=performance.now();let birakti=false;for(const o of['wheel','touchmove','keydown'])addEventListener(o,()=>{birakti=true},{once:true,passive:true});const k=z=>{const d=s.getBoundingClientRect().top-88;if(d<0)scrollBy({top:d,behavior:'instant'});if(z-b<360&&!birakti)requestAnimationFrame(k)};if(pr.some(q=>q.open&&q!==p))requestAnimationFrame(k)});
 p.addEventListener('toggle',()=>{if(p.open)history.replaceState(null,'','#'+p.id);else if(location.hash==='#'+p.id)history.replaceState(null,'',location.pathname);sec()})});
const git=()=>{const p=pr.find(q=>'#'+q.id===location.hash);if(p){p.open=true;p.scrollIntoView({block:'start',behavior:'instant'})}};addEventListener('hashchange',git);git();

if(!sakin&&innerWidth<=760){const g=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('bekle','gel');g.unobserve(e.target)}}),{rootMargin:'0px 0px -4% 0px'});[...pr,$('.kare')].forEach(p=>{p.classList.add('bekle');g.observe(p)})}

/* ---- a light follows the mouse over the cards */
pr.forEach(p=>p.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=p.getBoundingClientRect();p.style.setProperty('--x',e.clientX-r.left+'px');p.style.setProperty('--y',e.clientY-r.top+'px')}));

/* ---- badges: the light passes once */
const rz=$('.rozet');[...rz.children].forEach((l,i)=>l.style.setProperty('--k',i));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){rz.classList.add('isik');o.disconnect()}},{threshold:.4}).observe(rz);

/* ---- photos: change by themselves while on screen, a tap shows the next one */
const kare_=$('.kare'),fo=[...kare_.querySelectorAll('img')],nk=[...kare_.querySelectorAll('i')];let fi=0,fz=0,fg=false,fa=null;
const foto=n=>{const es=fi;fi=n%fo.length;if(fi!==es){const f=fo[fi];if(!f.complete||!f.naturalWidth){f.loading='eager';fi=es;clearTimeout(fz);if(fg&&!sakin)fz=setTimeout(()=>foto(n),900);return}}fo.forEach((f,i)=>{f.classList.toggle('on',i===fi);f.classList.toggle('alt',i===es)});fa?.finish();fa=null;if(fi!==es&&!sakin)fa=fo[fi].animate([{opacity:0,scale:1.07},{opacity:1,offset:.7},{opacity:1,scale:1}],{duration:1700,easing:'cubic-bezier(.3,0,.2,1)'});nk.forEach((f,i)=>f.classList.toggle('on',i===fi));clearTimeout(fz);if(fg&&!sakin)fz=setTimeout(()=>foto(fi+1),4500)};
kare_.onclick=()=>foto(fi+1);foto(0);new IntersectionObserver(e=>{fg=e[0].isIntersecting;if(fg)for(const f of fo)f.loading='eager';foto(fi)},{threshold:.3}).observe(kare_);

/* ---- Piksel and Ironing on the ground line */
const RK={k:'#0c0d12',y:'#ffc53d',t:'#3a2519',a:'#5b3d2c',b:'#e4d3b0'},boya=(c,S)=>{c.clearRect(0,0,c.canvas.width,c.canvas.height);S.forEach((s,j)=>[...s].forEach((h,i)=>{if(RK[h]){c.fillStyle=RK[h];c.fillRect(i,j,1,1)}}))};
const G=['..............k.k','k.............kkk','k............kyky','.k...........kkkk','..kkkkkkkkkkkkkk.','...kkkkkkkkkkkk..','...kkkkkkkkkkkk..'],
 A1=[...G,'...k.k.....k.k...','..k...k...k...k..'],A2=[...G,'....kk.....kk....','....kk.....kk....'],OT=['..........k.k....','..........kkk....','.........kyky....','.........kkkk....','........kkkk.....','.......kkkkk.....','......kkkkkk.....','..k..kkkkkkk.....','...kkkkkkkkkk....'];
const IR=['................b...b.','................b...b.','.................bbb..','....tttttttttt..ttttt.','..tttttttttttttttttkt.','.ttttttttttttttttttttt','tttttttttttttttt.tttt.','t.tttttttttttttt.aaa..','t.aaaaaaaaaaaaaa......','t.aaaaaaaaaaaaaa......','..aa.a.aa.a.aa.a......','...tt......tt.........','...tt......tt.........','...tt......tt.........'];
boya($('#yak canvas').getContext('2d'),['',...IR]);
const pk=$('#piksel'),pc=pk.firstElementChild.getContext('2d'),koy=S=>boya(pc,[...Array(13-S.length).fill(''),...S]);let px=40,yon=1,otur=sakin||gy,uyku=gy,ziyaret=false,zs=performance.now()+6000,pg=false,ps=0,pt=0,hz=34;const yakE=$('#yak');
const yuru=z=>{const dt=Math.min((z-ps)/1000,.05);ps=z;pt+=dt;if(!otur){px+=yon*hz*dt;const m=innerWidth-110;if(px>m){px=m;yon=-1}if(px<14){px=14;yon=1}
  /* now and then she stops next to Ironing, on whichever side has room */
  if(hz<40&&z>zs){const y=yakE.offsetLeft,sag=innerWidth-y-110>=100;if(sag?yon<0&&px<y+114&&px>y+98:yon>0&&px>y-100&&px<y-84){ziyaret=otur=true;zs=z+45000;yakE.animate([{transform:'none'},{transform:'translateY(-9px)'},{transform:'none'}],{duration:360});clearTimeout(kalk);kalk=setTimeout(()=>{ziyaret=otur=false},7000)}}
  koy(otur?OT:Math.floor(pt*(hz>40?14:5))%2?A1:A2);pk.style.transform=`translateX(${px.toFixed(1)}px) scaleX(${yon})`}if(pg)requestAnimationFrame(yuru)};
koy(otur?OT:A2);pk.style.transform=`translateX(${px}px)`;
if(!sakin)new IntersectionObserver(e=>{const a=e[0].isIntersecting;if(a&&!pg){pg=true;ps=performance.now();requestAnimationFrame(yuru)}else pg=a}).observe($('.toprak'));
let kalk,sev=0,sz=0;const dost=()=>{kalp(pk);kalp(yakE);bul('dost','Piksel and Ironing are best friends.')};pk.onclick=()=>{if(ziyaret)return dost();if(uyku){uyku=otur=false;kalp(pk);return yaz('What are you doing up at this hour?','Bonus surprise')}kalp(pk);clearTimeout(sz);sz=setTimeout(()=>{sev=0},1800);clearTimeout(kalk);
 if(++sev>=5){sev=0;otur=sakin;if(!sakin){hz=420;kalk=setTimeout(()=>{hz=34},5000)}bul('piksel',(document.documentElement.lang=='en'?'Piksel has the zoomies.':'Piksel deli danalar gibi koşuyor.'));return}
 otur=true;hz=34;koy(OT);if(!sakin)kalk=setTimeout(()=>{otur=false},4200)};

/* ---- the mouse powers the board: traces under it light up, tinted by the group it is over */
if(!sakin&&matchMedia('(any-hover:hover) and (any-pointer:fine)').matches){
 const ku=document.createElement('div');ku.className='yanan';ku.setAttribute('aria-hidden','true');ku.innerHTML='<i class="tel"></i>';$('.govde').append(ku);const tel=ku.firstChild,KY=document.createElement('div');KY.className='kuyruk';KY.setAttribute('aria-hidden','true');const kr=Array.from({length:11},()=>{const d=document.createElement('i');KY.append(d);return{d,x:0,y:0}});ufuk.after(KY);
 const m={x:0,y:0};let r=0,o=0,acik=false;
 const RG={gok:'92 200 255',kahve:'255 154 82',mor:'240 122 176',sari:'255 197 61'};
 addEventListener('pointerover',e=>{const g=e.target.closest?.('.grup'),k=g&&Object.keys(RG).find(c=>g.classList.contains(c));kok.style.setProperty('--f',RG[k]||'120 190 255')},{passive:true});
 const k=z=>{r=0;const dt=Math.min((z-o)/1000,.04),w=1-Math.exp(-dt*16);o=z;isik.x+=(m.x-isik.x)*w;isik.y+=(m.y-isik.y)*w;
  const b=ku.getBoundingClientRect();if(b.top<innerHeight+180){const x=Math.round(isik.x-b.left-180),y=Math.round(isik.y-b.top-180);tel.style.transform=`translate(${x}px,${y}px)`;tel.style.maskPosition=tel.style.webkitMaskPosition=`${Math.round((b.width-800)/2)-x}px ${-y}px`}
  let p=m,uz=Math.abs(m.x-isik.x)+Math.abs(m.y-isik.y);kr.forEach((q,i)=>{const w=1-Math.exp(-dt*(i?32:60));q.x+=(p.x-q.x)*w;q.y+=(p.y-q.y)*w;uz+=Math.abs(p.x-q.x)+Math.abs(p.y-q.y);q.d.style.transform=`translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) scale(${(1-i*.082).toFixed(2)})`;p=q});
  if(uz>.6)r=requestAnimationFrame(k)};
 const git_=()=>{if(acik&&!r){o=performance.now();r=requestAnimationFrame(k)}};
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;m.x=e.clientX;m.y=e.clientY;if(!acik){acik=true;for(const q of[isik,...kr]){q.x=m.x;q.y=m.y}isik.g=1;kok.classList.add('fare')}git_()},{passive:true});
 addEventListener('scroll',git_,{passive:true});kok.addEventListener('pointerleave',()=>{acik=false;isik.g=0;kok.classList.remove('fare')})}

/* ---- five hidden surprises; found ones are remembered on this device only */
const TOP=7,ANAHTAR='surpriz',not_=document.createElement('div');not_.id='not';not_.setAttribute('role','status');document.body.append(not_);
let nz=0,bulunan=new Set();try{bulunan=new Set(JSON.parse(localStorage[ANAHTAR]||'[]'))}catch{}
const yaz=(m,k)=>{not_.textContent=m;if(k){const s=document.createElement('small');s.textContent=k;not_.append(s)}not_.classList.add('var');clearTimeout(nz);nz=setTimeout(()=>not_.classList.remove('var'),4600)};
function bul(ad,m){const yeni=!bulunan.has(ad);bulunan.add(ad);try{localStorage[ANAHTAR]=JSON.stringify([...bulunan])}catch{}
 const n=bulunan.size;sayYaz();yaz(m,yeni&&n===TOP?(document.documentElement.lang=='en'?'You found them all. Piksel likes you.':'Beşini de buldun. Piksel seni sevdi.'):(document.documentElement.lang=='en'?`Surprise ${n}/${TOP}`:`Sürpriz ${n}/${TOP}`));if(yeni&&n===TOP)setTimeout(()=>oynat('kedi'),900)}
const say=document.createElement('p');say.className='bulunan';say.innerHTML='<i></i>'.repeat(TOP)+'<span></span>';$('.toprak').append(say);
const sayYaz=()=>{const n=Math.min(TOP,bulunan.size);[...say.children].forEach((i,k)=>i.classList.toggle('yan',k<n));say.lastChild.textContent=`Surprises ${n}/${TOP}`};sayYaz();
const kalp=e=>{if(sakin)return;const k=document.createElement('span');k.textContent='♥';k.setAttribute('aria-hidden','true');const r=e.getBoundingClientRect();k.style.cssText=`position:fixed;z-index:7;left:${r.left+r.width/2-10}px;top:${r.top-14}px;color:#ff6b81;font-size:1.6rem;pointer-events:none`;document.body.append(k);k.animate([{transform:'none',opacity:1},{transform:`translate(${Math.random()*40-20}px,-70px) scale(1.4)`,opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>k.remove()};
/* one throwaway canvas for both shows: falling stars, or a stampede of cats */
let sahnede=false;
function oynat(tur){if(sakin||sahnede)return;sahnede=true;const c=document.createElement('canvas');c.id='surpriz';c.setAttribute('aria-hidden','true');const w=c.width=innerWidth,h=c.height=innerHeight,g=c.getContext('2d');document.body.append(c);
 const K=[A1,A2].map(S=>{const k=document.createElement('canvas');k.width=18;k.height=13;boya(k.getContext('2d'),[...Array(13-S.length).fill(''),...S]);return k}),R=Math.random,kedi=tur==='kedi';g.imageSmoothingEnabled=false;
 const P=Array.from({length:kedi?26:90},()=>kedi?{x:-120-R()*w*1.2,y:h*.12+R()*h*.8,v:260+R()*260,b:3+Math.floor(R()*4)}:{x:R()*w*1.3,y:-R()*h*1.4,v:520+R()*620,b:1+R()*2.2}).sort((a,b)=>a.b-b.b);
 const b=performance.now();let o=b;const k=z=>{const dt=Math.min((z-o)/1000,.05);o=z;g.clearRect(0,0,w,h);let var_=false;for(const p of P){if(kedi){p.x+=p.v*dt;if(p.x<w){var_=true;const s=K[Math.floor(z/80+p.v)%2];g.fillStyle='rgba(255,197,61,.9)';g.drawImage(s,Math.round(p.x),Math.round(p.y),18*p.b,13*p.b)}}
  else{p.y+=p.v*dt;p.x-=p.v*.28*dt;if(p.y<h+60){var_=true;const q=g.createLinearGradient(p.x,p.y,p.x+p.v*.045,p.y-p.v*.16);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(255,220,150,0)');g.strokeStyle=q;g.lineWidth=p.b;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+p.v*.045,p.y-p.v*.16);g.stroke()}}}
  if(var_&&z-b<9000)requestAnimationFrame(k);else{c.remove();sahnede=false}};requestAnimationFrame(k)}
const kediler=()=>{oynat('kedi');bul('harf',(document.documentElement.lang=='en'?'Piksel called her friends.':'Piksel arkadaşlarını çağırmış.'))},gokler=()=>{oynat('yildiz');bul('gok',(document.documentElement.lang=='en'?'Let justice be done, though the heavens fall.':'Gökler yıkılsa bile adalet yerini bulsun.'))};
/* letters: a tap blurs the letter away and writes it again in yellow, the ones beside it go soft for a moment */
const HR=$$('#ufuk h1 i');let surdu=false;gos.addEventListener('pointerdown',()=>{surdu=false});addEventListener('pointermove',()=>{if(tut)surdu=true});
HR.forEach(i=>i.addEventListener('click',()=>{if(surdu)return;i.classList.add('yandi');if(!sakin){i.animate([{filter:'blur(0)',opacity:1,transform:'none',easing:'ease-in'},{filter:'blur(.3em)',opacity:0,transform:'scale(1.25)',offset:.36},{filter:'blur(.3em)',opacity:0,transform:'scale(.86)',offset:.4,easing:'cubic-bezier(.2,.8,.2,1)'},{filter:'blur(0)',opacity:1,transform:'none'}],{duration:900});const S=[...i.parentNode.children],n=S.indexOf(i);S.forEach((k,j)=>{const u=Math.abs(j-n);if(u&&u<4)k.animate([{filter:'blur(0)'},{filter:`blur(${.075/u}em)`},{filter:'blur(0)'}],{duration:560,delay:u*70,easing:'ease-in-out'})})}if(HR.every(k=>k.classList.contains('yandi'))){kediler();setTimeout(()=>HR.forEach(k=>k.classList.remove('yandi')),2500)}}));
/* hold the sky for a moment and it falls */
{let u=0,b=null;gos.addEventListener('pointerdown',e=>{b=[e.clientX,e.clientY];clearTimeout(u);u=setTimeout(()=>{surdu=true;gokler()},800)});const y=()=>clearTimeout(u);for(const o of['pointerup','pointercancel'])addEventListener(o,y);addEventListener('pointermove',e=>{if(b&&Math.hypot(e.clientX-b[0],e.clientY-b[1])>9)y()});addEventListener('scroll',y,{passive:true})}
/* three full rolls in a row */
{let a=false,n=0;if(!sakin)addEventListener('scroll',()=>{const q=hedef();if(!a&&q>.7){a=true;if(++n===3)bul('tono',(document.documentElement.lang=='en'?'Three rolls. Dizzy yet?':'Üç tono attın. Başın döndü mü?'))}else if(a&&q<.05)a=false},{passive:true})}
let im=0;$('#yak').onclick=e=>{if(ziyaret)return dost();const y=e.currentTarget;kalp(y);if(!sakin)y.animate([{transform:'none'},{transform:'translateY(-26px) rotate(-6deg)'},{transform:'none'}],{duration:420,easing:'ease-out'});if(++im===3){im=0;bul('ironing','Ironing: bilgelik 1, sadakat 100.')}else yaz((document.documentElement.lang=='en'?'Moo.':'Möö.'))};
{let s='';addEventListener('keydown',e=>{if(e.key.length!==1||e.ctrlKey||e.metaKey)return;s=(s+e.key.toLocaleLowerCase('tr')).slice(-6);if(s==='piksel'||s==='pıksel')kediler();if(s==='adalet')gokler()})}
/* chips on the board: tap all four and it boots. Same maths as the shader, backwards: screen point to board texture */
const CIP=[['ESP32',250,120,160,200],['STM32',610,430,180,180],['PIKSEL',255,700,150,150],['IRONING',625,770,170,110]],acik=new Set;
const cipBul=(X,Y_)=>{const k=gos.getBoundingClientRect(),a=sr*Math.PI/180,c=Math.cos(a),s=Math.sin(a);let x=X-k.left-W/2,y=Y_-k.top-cy;[x,y]=[x*c+y*s,y*c-x*s];y-=sdy;if(y<=0)return;const d=H*.6/Math.max(y,.5),m=v=>(v%1+1)%1*1024,u=m(x*d/Math.max(W*.42,340)/2.6+.5),v=1024-m((d*2.2+yol%2.6)/2.6);return CIP.find(([,a,b,w,h])=>u>a-30&&u<a+w+30&&v>b-30&&v<b+h+30)?.[0]};
gos.addEventListener('click',e=>{if(surdu||e.target.closest('h1 i'))return;const ad=cipBul(e.clientX,e.clientY);if(!ad)return;acik.add(ad);if(acik.size<CIP.length)return yaz(ad+' online.',acik.size+'/'+CIP.length+' chips');acik.clear();boot=1;uyan();ciz();bul('cip','Board booted. All chips online.')});
/* the old code: the instruments fail for a moment */
{const K=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight'];let i=0;addEventListener('keydown',e=>{i=e.key===K[i]?i+1:e.key===K[0]?1:0;if(i<K.length)return;i=0;ariza=performance.now()+3200;kok.classList.add('ariza');uyan();yaz('Sensor fault. Recalibrating.','Bonus surprise');setTimeout(()=>{kok.classList.remove('ariza');yaz('Calibration complete.')},3200)})}
/* tilt the phone and the horizon banks with it. iOS asks first, so there it waits until the horizon has been dragged once */
if(!sakin&&'DeviceOrientationEvent'in window){let gordu=false;const dinle=()=>addEventListener('deviceorientation',e=>{if(e.gamma==null||!goz||innerWidth>innerHeight)return void(egim=0);egim=kis(-40,40,e.gamma);uyan();if(!gordu&&Math.abs(egim)>28){gordu=true;yaz('You banked the horizon with your phone.','Bonus surprise')}});
 const iste=()=>DeviceOrientationEvent.requestPermission().then(s=>s==='granted'&&(dinle(),true));
 if(typeof DeviceOrientationEvent.requestPermission==='function')iste().catch(()=>false).then(ok=>{if(!ok)gos.addEventListener('pointerup',function f(){if(!tut)return;gos.removeEventListener('pointerup',f);iste().catch(()=>{})})});else dinle()}
/* for whoever opens the console */
console.log('%c'+[...G,'...k.k.....k.k...'].map(s=>[...s].map(h=>h==='k'?'██':h==='y'?'░░':'  ').join('')).join('\n')+'%c\nLooking under the hood? I like that.\nWrite to me: texapy@proton.me','color:#ffc53d;line-height:1;font-family:monospace','font:14px sans-serif');
/* the host lets browsers keep an old page for 10 minutes: ask once, reload if a newer one is out */
const sur=/ana\.js\?v=(\w+)/,su=document.querySelector('script[src*="ana.js"]')?.src.match(sur)?.[1];
if(su)fetch(location.pathname,{cache:'no-cache'}).then(r=>r.ok?r.text():'').then(h=>{const y=h.match(sur)?.[1];if(y&&y!==su&&sessionStorage.taze!==y&&scrollY<innerHeight){sessionStorage.taze=y;location.reload()}}).catch(()=>{});
console.log('%c /\\_/\\\n( o.o )  Piksel burada. Kodlara bakıyorsan bir merhaba de: texapy@proton.me\n > ^ <   Sitede 5 sürpriz var.','font:14px monospace;color:#ffc53d;background:#0b0f18;padding:8px');
})();
