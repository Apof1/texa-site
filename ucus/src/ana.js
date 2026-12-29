import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {U,yer,gokyuzu,arazi,ot,sehir,isim} from './dunya.js';
import {drone as droneYap,DURAKLAR,pist as pistYap,piksel,ironing} from './modeller.js';

import * as ses from './ses.js';

const $=s=>document.querySelector(s),B=document.body,bol=[...document.querySelectorAll('main section')],V=(x,y,z)=>new T.Vector3(x,y,z);
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R;try{if(!sakin)R=new T.WebGLRenderer({canvas:$('#gok'),powerPreference:'high-performance'})}catch{}
if(R)baslat();                                              // otherwise the plain photo page stays

function baslat(){
 B.classList.remove('duz');
 const dokun=matchMedia('(pointer:coarse)').matches,hafif=dokun||(navigator.hardwareConcurrency||8)<=4;
 const S=new T.Scene(),K=new T.PerspectiveCamera(45,1,.1,2400);
 let po=Math.min(devicePixelRatio,hafif?1.4:1.6);
 const C=new EffectComposer(R,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}));C.addPass(new RenderPass(S,K));const bl=new UnrealBloomPass(new T.Vector2(4,4),.42,.55,1);C.addPass(bl);C.addPass(new OutputPass());

 const gk=gokyuzu(),sh=sehir();S.add(gk,arazi(hafif),ot(hafif?12000:52000),sh);
 const gun=new T.DirectionalLight(0xffffff,3),yari=new T.HemisphereLight(0xffffff,0x3a2a1c,1);S.add(gun,gun.target,yari);
 const D=droneYap();D.cam=K;S.add(D);
 const far=new T.SpotLight(0xfff0d8,0,60,.45,.45,.6);S.add(far,far.target);
 const hz=new T.Mesh(new T.ConeGeometry(1,1,40,1,true).translate(0,-.5,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{i:{value:0}},vertexShader:'varying float y;varying vec3 n,v;void main(){y=-position.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float i;varying float y;varying vec3 n,v;void main(){float k=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(vec3(1.,.9,.72),i*k*pow(max(1.-y,0.),1.7)*smoothstep(0.,.05,y));}'}));hz.frustumCulled=false;S.add(hz);

 // stops: position, viewing angle, distance, and the time of day (0 golden hour, 1 night)
 const ACI={quadplane:[.5,17],teknofest:[-.32,21],hedef:[.55,15],ipcam:[-.5,16],passa:[.42,15.5],keychains:[-.35,16],gunugelince:[.3,16.5],panom:[-.45,17.5],companion:[.5,15],burdayim:[-.3,16.5]};
 const ZAMAN=[0,.09,.2,.3,.4,.5,.58,.66,.74,.81,.88,.94,1];
 const dur=[],Z0=-215,AR=66,N=bol.length;
 Object.entries(DURAKLAR).forEach(([id,yap],i)=>{const o=yap(),x=[-7,9,-9,8,-6,10,-8,7,-10,6][i],z=Z0-i*AR;o.g.position.set(x,yer(x,z)+.05,z);o.g.rotation.y=ACI[id][0]*.7;S.add(o.g);dur.push({...o,id,p:o.g.position,baslik:$('#'+id+' h2').textContent,bag:[...document.querySelectorAll('#'+id+' a')]})});
 const pist=pistYap(),PZ=Z0-10*AR;pist.position.set(0,yer(0,PZ),PZ);S.add(pist);
 const ked=piksel();ked.position.set(2.5,pist.position.y+.36,PZ+3.6);ked.rotation.y=-.3;S.add(ked);
 const kl=new T.PointLight(0xffc790,34,18,1.6);kl.position.set(2.4,pist.position.y+3,PZ+7);S.add(kl);
 const yak=ironing();yak.position.set(24,yer(24,Z0-300),Z0-300);yak.rotation.y=.9;S.add(yak);

 let en=1,boy=1,dik=false,ad,cek=[];
 function kur(){
  en=innerWidth;boy=innerHeight;dik=en/boy<1;K.aspect=en/boy;K.fov=dik?56:45;K.updateProjectionMatrix();R.setPixelRatio(po);R.setSize(en,boy,false);C.setPixelRatio(po);C.setSize(en,boy);sh.isiklar.uniforms.uPx.value=po;
  if(!ad||ad.dik!==dik){if(ad){S.remove(ad);ad.traverse(m=>m.geometry?.dispose())}ad=isim(dik);ad.dik=dik;S.add(ad)}
  const uz=96,ge=2*Math.tan(K.fov*Math.PI/360)*uz*K.aspect*(dik?.86:.8),k=Math.min(ge/ad.gen,30);ad.scale.setScalar(k);ad.position.set(0,.4+k*.25,-uz);
  cek=[{c:V(0,3.1,0),b:V(0,dik?17:9.5,-uz),d:dik?V(.5,1.5,-17):V(3.9,2.0,-12.5),h:V(0,2,-60),ox:0,oy:dik?.03:0,y:26},
       {c:V(-4,31,-126),b:dik?V(6,22,-300):V(-110,20,-300),d:dik?V(-1.2,31.5,-143):V(-6,34.3,-144.7),h:V(20,0,-230),ox:0,oy:0,y:3}];
  for(const o of dur){const[a,r0]=ACI[o.id],r=r0*(dik?1.42:1),s=Math.sin(a),k=Math.cos(a);
   cek.push({c:V(o.p.x+s*r,o.p.y+3.1,o.p.z+k*r),b:V(o.p.x,o.p.y+o.h,o.p.z),d:V(o.p.x-k*3.5+s*3.4,o.p.y+o.h+2.7,o.p.z+s*3.5+k*3.4),h:V(o.p.x,o.p.y+o.h*.55,o.p.z),ox:dik?0:-.2,oy:dik?.2:-.02,y:7})}
  cek.push({c:V(-1,pist.position.y+3.6,PZ+(dik?24:16)),b:V(0,pist.position.y+3.4,PZ-10),d:V(dik?0:-.2,pist.position.y+1.06,PZ),h:V(0,0,PZ),ox:dik?0:-.2,oy:dik?.2:-.05,y:0});
 }
 U.uDur.value.forEach((v,i)=>i<dur.length?v.set(dur[i].p.x,dur[i].p.z,3.5):v.set(0,PZ,7.6));
 kur();addEventListener('resize',kur);

 // sky over time: zenith, middle, low, horizon, sun colour, sun height, glow, night
 const G=[[0,'#3f5480','#8d8fa0','#e39a4c','#f0772a','#ff8a35',.062,1,0],[.3,'#2f3f6e','#80708c','#e07a45','#f5662a','#ff6f2b',.018,1,.12],[.5,'#1d2a58','#5d4f7c','#c26070','#ef6a3c','#ff5a30',-.035,.72,.45],[.7,'#101a42','#2e3768','#74507e','#c65f58','#e0503c',-.1,.4,.8],[1,'#050a1f','#0c1638','#1b2857','#3b3a68','#6a3a50',-.2,.16,1]].map(([t,...a])=>[t,...a.map(v=>typeof v==='string'?new T.Color(v):v)]);
 function saat(t){let i=0;while(i<G.length-2&&t>G[i+1][0])i++;const a=G[i],b=G[i+1],k=T.MathUtils.clamp((t-a[0])/(b[0]-a[0]),0,1),L=j=>a[j]+(b[j]-a[j])*k;
  U.uZ.value.lerpColors(a[1],b[1],k);U.uM.value.lerpColors(a[2],b[2],k);U.uL.value.lerpColors(a[3],b[3],k);U.uHz.value.lerpColors(a[4],b[4],k);U.uSunC.value.lerpColors(a[5],b[5],k);
  U.uSun.value.set(dik?0:.02,L(6),-1).normalize();U.uGlow.value=L(7);U.uNight.value=L(8);
  gun.color.copy(U.uSunC.value);gun.intensity=4.2*L(7);yari.color.copy(U.uZ.value).lerp(U.uM.value,.5);yari.intensity=2.3+L(8)*2.2;bl.strength=.36+.2*L(8)}

 // route dots
 const rota=$('#rota');bol.forEach((s,i)=>{const b=document.createElement('button'),y=s.querySelector('h1,h2').textContent;b.type='button';b.setAttribute('aria-label',y);b.innerHTML='<span></span>';b.firstChild.textContent=y;b.onclick=()=>scrollTo({top:s.offsetTop,behavior:'smooth'});rota.append(b)});
 const yz=bol.map(s=>s.querySelector('.yazi')),nk=[...rota.children];

 let f=0,hedefF=0,sonF=-1,hiz=0,mx=0,my=0,serbest=false,ilk=true,zaman=0,yaw=Math.PI,t=0;
 const kp=V(0,3.1,0),kb=V(0,12,-96),dp=V(4.4,-3,-9),dv=V(0,0,0),onceki=V(0,0,0),ofs=V(0,0,0);
 addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/en*2-1;my=1-e.clientY/boy*2});

 function karar(){let y=scrollY,i=bol.length-1;while(i>0&&bol[i].offsetTop>y)i--;const n=bol[i+1];hedefF=n?i+(y-bol[i].offsetTop)/(n.offsetTop-bol[i].offsetTop):i}
 const q1=V(0,0,0),q2=V(0,0,0),q3=V(0,0,0),q4=V(0,0,0),dy=V(0,-1,0),yk=V(0,-1,0);

 // free flight
 const tus=new Set,F={p:V(0,0,0),v:V(0,0,0),yaw:0},cb={sol:[0,0],sag:[0,0]};
 const TK={KeyW:'i',ArrowUp:'i',KeyS:'g',ArrowDown:'g',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',Space:'y',KeyE:'y',ShiftLeft:'a',KeyQ:'a'};
 function ucusAc(a){serbest=a;if(a&&!sesSecti)sesYaz(true);B.classList.toggle('serbest',a);$('#ucus').hidden=!a;$('#kumanda').textContent=a?'Let go':'Take the controls';tus.clear();cb.sol=[0,0];cb.sag=[0,0];document.querySelectorAll('.cubuk i').forEach(i=>i.style.translate='');
  if(a){F.p.copy(dp);F.p.y=Math.max(F.p.y,yer(dp.x,dp.z)+3);F.v.set(0,0,0);F.yaw=f>11.5?0:0;F.k=f>10.6;$('#yakin').textContent='';$('#tuslar').textContent=dokun?'Left stick: climb, descend, turn. Right stick: forward, sideways.':'W S forward and back, A D turn, Space up, Shift down, Esc to release'}else{scrollTo({top:bol[Math.round(f)].offsetTop,behavior:'instant'});$('#kumanda').focus({preventScroll:true})}}
 let sesSecti=false;const sesYaz=a=>{ses.ayarla(a);$('#ses').setAttribute('aria-pressed',a);if(a)setTimeout(()=>ses.durak(bol[sonF]?.id),350)};
 $('#ses').onclick=()=>{sesSecti=true;sesYaz($('#ses').getAttribute('aria-pressed')!=='true')};
 $('#kumanda').onclick=()=>ucusAc(!serbest);$('.kumanda2').onclick=()=>ucusAc(true);
 addEventListener('keydown',e=>{if(!serbest)return;if(e.code==='Escape')return ucusAc(false);if(e.target.closest?.('a,button')&&e.code==='Space')e.target.blur();if(TK[e.code]){tus.add(TK[e.code]);e.preventDefault()}});
 addEventListener('keyup',e=>tus.delete(TK[e.code]));addEventListener('blur',()=>tus.clear());
 for(const y of['sol','sag']){const c=$('.'+y),i=c.firstElementChild,o=e=>{const r=c.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,z=(e.clientY-r.top)/r.height*2-1;const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}cb[y]=[x,z];i.style.translate=x*44+'px '+z*44+'px'},b=()=>{cb[y]=[0,0];i.style.translate=''};c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);o(e)};c.onpointermove=e=>c.hasPointerCapture(e.pointerId)&&o(e);c.onpointerup=c.onpointercancel=b}
 let yakinId='',bekle=0;
 function yakinYaz(){let en=null,m=15;for(const o of dur){const u=Math.hypot(dp.x-o.p.x,dp.z-o.p.z);if(u<m){m=u;en=o}}const yy=dp.distanceTo(yak.position)<11,pp=dp.distanceTo(ked.position)<4.5,id=pp?'p':yy?'y':en?.id||'';if(id===yakinId)return;yakinId=id;ses.durak(id==='p'||id==='y'?'panom':id);const y=$('#yakin');y.textContent=pp?'This is Piksel, our cat.':yy?'And this is Ironing.':en?en.baslik:'';if(en&&!pp&&!yy){const d=document.createElement('div');en.bag.forEach(a=>{const c=a.cloneNode(true);c.target='_blank';c.rel='noopener';d.append(c)});y.append(d)}}

 const saatler=new T.Timer();let yavas=0,say=0;
 function kare(ms){
  saatler.update(ms);const dt=Math.min(saatler.getDelta(),.05);t+=dt;U.uT.value=t;
  // drop resolution once if the machine struggles
  if(say<240&&t>2){say++;yavas+=dt;if(say===240&&yavas/240>.024&&po>.9){po=Math.max(.9,po*.68);kur()}}
  const s=1-Math.exp(-dt*3.2);
  if(!serbest){
   karar();if(ilk)f=hedefF;f+=(hedefF-f)*(1-Math.exp(-dt*5));const i=Math.min(Math.floor(f),N-2),fr=f-i,u=T.MathUtils.smootherstep(fr,.2,.86),a=cek[i],b=cek[i+1],yay=Math.sin(u*Math.PI)*a.y;
   q1.lerpVectors(a.c,b.c,u);q1.y+=yay;q2.lerpVectors(a.b,b.b,u);q2.y+=yay*.25;q3.lerpVectors(a.d,b.d,u);q3.y+=yay*(i?.45:.8);q4.lerpVectors(a.h,b.h,u);
   const e=f>11.6?.12:1,g=Math.max(0,1-f*2);
   q3.x+=(mx*(dik?1:1.1+g*2.6)+Math.sin(t*.7)*.18)*e;q3.y+=(my*(.6+g*1.3)+Math.sin(t*1.1)*.14)*(f>11.6?0:1);
   if(ilk){kp.copy(q1);kb.copy(q2);dp.copy(q3).add(V(0,-1.6,5));ilk=false}
   kp.lerp(q1,1-Math.exp(-dt*9));kb.lerp(q2,1-Math.exp(-dt*9));
   K.position.copy(kp);K.position.x+=mx*.35;K.position.y=Math.max(K.position.y+my*.18,yer(K.position.x,K.position.z)+1.3);K.lookAt(kb);
   const ox=(a.ox+(b.ox-a.ox)*u)*en,oy=(a.oy+(b.oy-a.oy)*u)*boy;K.setViewOffset(en,boy,ox,oy,en,boy);
   onceki.copy(dp);dp.lerp(q3,1-Math.exp(-dt*4.6));dv.subVectors(dp,onceki).divideScalar(Math.max(dt,.001));
   zaman=ZAMAN[i]+(ZAMAN[i+1]-ZAMAN[i])*u;
   yz.forEach((y,j)=>{const o=j===0?1-T.MathUtils.smoothstep(f,.1,.42):T.MathUtils.smoothstep(1-Math.abs(f-j)*2.6,0,.6);if(Math.abs(j-f)<1.2){y.style.opacity=o;y.style.pointerEvents=o<.3?'none':''}});
   $('#perde').style.opacity=Math.min(1,Math.max(0,f*1.6-.5));
   const n=Math.round(f);if(n!==sonF){sonF=n;bekle=.45;nk.forEach((b,j)=>j===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));B.classList.toggle('yolda',n>0)}
   hiz+=(Math.min(1,Math.abs(hedefF-f)*2.2)-hiz)*s;B.style.setProperty('--gen',(104+hiz*40).toFixed(1));
   const hy=Math.atan2(-(q4.x-dp.x),-(q4.z-dp.z));let fk=hy-yaw;fk=Math.atan2(Math.sin(fk),Math.cos(fk));yaw+=fk*s;
  }else{
   const v=(a,b)=>(tus.has(a)?1:0)-(tus.has(b)?1:0),ile=T.MathUtils.clamp(v('i','g')-cb.sag[1],-1,1),don=T.MathUtils.clamp(v('l','r')-cb.sol[0],-1,1),yuk=T.MathUtils.clamp(v('y','a')-cb.sol[1],-1,1),yan=cb.sag[0];
   F.yaw+=don*1.7*dt;const sn=Math.sin(F.yaw),cs=Math.cos(F.yaw);q1.set((-sn*ile+cs*yan)*21,yuk*9,(-cs*ile-sn*yan)*21);F.v.lerp(q1,1-Math.exp(-dt*1.9));F.p.addScaledVector(F.v,dt);
   const r=Math.hypot(F.p.x,(F.p.z+430)*.55);if(r>420){F.p.x*=420/r;F.p.z=(F.p.z+430)*420/r-430}
   const ze=yer(F.p.x,F.p.z),pu=Math.hypot(F.p.x,F.p.z-PZ)<6?.35:0;F.p.y=T.MathUtils.clamp(F.p.y,ze+pu+.72,ze+70);
   dp.copy(F.p);dp.y+=Math.sin(t*1.3)*.05;dv.copy(F.v);yaw=F.yaw;
   q1.set(dp.x+sn*9.5,dp.y+3.1,dp.z+cs*9.5);q1.y=Math.max(q1.y,yer(q1.x,q1.z)+1.4);kp.lerp(q1,1-Math.exp(-dt*4.5));q2.set(dp.x-sn*7,dp.y+.4,dp.z-cs*7);kb.lerp(q2,1-Math.exp(-dt*7));K.position.copy(kp);K.lookAt(kb);K.clearViewOffset();
   q4.set(dp.x-sn*9,ze,dp.z-cs*9);yakinYaz()}
  // attitude: lean into the acceleration like a real quad
  const sn=Math.sin(yaw),cs=Math.cos(yaw),il=-(dv.x*sn+dv.z*cs),ya=dv.x*cs-dv.z*sn;
  D.position.copy(dp);D.rotation.set(0,0,0);D.rotation.order='YXZ';D.rotation.y=yaw;ofs.x+=(T.MathUtils.clamp(-il*.03,-.5,.5)-ofs.x)*s*1.6;ofs.z+=(T.MathUtils.clamp(-ya*.035,-.5,.5)-ofs.z)*s*1.6;D.rotation.x=ofs.x+Math.sin(t*1.9)*.015;D.rotation.z=ofs.z+Math.sin(t*1.5)*.02;
  const inis=!serbest&&f>11.9;D.don(dt,inis?6:46);
  if(!serbest&&bekle>0&&(bekle-=dt)<=0)ses.durak(bol[sonF].id);ses.kare(dv.length(),!inis,U.uNight.value);
  saat(serbest?(F.k?.5:zaman):zaman);
  dy.subVectors(q4,dp).normalize();yk.lerp(dy,s).normalize();D.goz.lookAt(q2.copy(dp).sub(yk));
  const gc=T.MathUtils.smoothstep(zaman,.22,.7)*(inis?.25:1);q2.copy(dp);q2.y-=.35;far.position.copy(q2);far.target.position.copy(q2).addScaledVector(yk,10);far.intensity=gc*25;U.uDp.value.copy(q2);U.uDd.value.copy(yk);U.uDi.value=gc;
  hz.position.copy(q2);hz.quaternion.setFromUnitVectors(V(0,-1,0),yk);const hu=15;hz.scale.set(hu*.36,hu,hu*.36);hz.material.uniforms.i.value=gc*.3;
  U.uCam.value.copy(K.position);gk.position.copy(K.position);sh.position.set(K.position.x,0,K.position.z);gun.position.copy(K.position).addScaledVector(U.uSun.value,100);gun.position.y=Math.max(gun.position.y,K.position.y+6);gun.target.position.copy(K.position);
  for(let i=0;i<dur.length;i++){const o=dur[i],uz=o.p.distanceTo(K.position);o.g.visible=uz<190||(o.id==='teknofest'&&uz<420);if(!o.g.visible)continue;const y=serbest?T.MathUtils.smoothstep(24-Math.hypot(dp.x-o.p.x,dp.z-o.p.z),0,12):T.MathUtils.smoothstep(1-Math.abs(f-i-2)*1.7,0,.7);o.kare(t,dt,y,D)}
  ad.visible=K.position.z>-240||serbest;pist.kare(t);ked.kare(t);yak.kare(t);
  C.render(dt)}
 if(location.hostname==='127.0.0.1')globalThis.ucus=()=>({f,ses:ses.durum(),hedefF,dp:dp.toArray(),kp:kp.toArray(),t,po,ms:yavas/Math.max(1,say)*1000,ci:R.info.render.calls});
 R.setAnimationLoop(kare);R.compile(S,K);requestAnimationFrame(()=>B.classList.add('hazir'));
 // context loss: fall back to the photo page instead of a black screen
 $('#gok').addEventListener('webglcontextlost',e=>{e.preventDefault();R.setAnimationLoop(null);B.classList.add('duz');B.classList.remove('serbest','hazir');yz.forEach(y=>y.style.opacity='')});
}
