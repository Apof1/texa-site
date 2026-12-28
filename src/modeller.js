// The drone and one small machine per stop. Each stop returns {g, h, kare(t, dt, yakin, drone)}.
import * as T from 'three';
const M=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.6,metalness:.2,...o});
const I=(color,k=1)=>new T.MeshStandardMaterial({color:0x000000,emissive:color,emissiveIntensity:k});
const koyu=M(0x16181d,{metalness:.5,roughness:.45}),gri=M(0x8d939c),acik=M(0xd8d2c6),siyah=M(0x08090b,{roughness:.3}),turuncu=M(0xd9641c),altin=M(0xb9822e,{metalness:.7,roughness:.35});
const ekle=(g,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m};
const kutu=(g,w,h,d,mat,...p)=>ekle(g,new T.BoxGeometry(w,h,d),mat,...p);
const sil=(g,r,h,mat,...p)=>ekle(g,new T.CylinderGeometry(r,r,h,20),mat,...p);
const grup=(g,x=0,y=0,z=0)=>{const o=new T.Group();o.position.set(x,y,z);g.add(o);return o};
const yum=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
function tuval(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;return[c.getContext('2d'),t]}

function pervane(g,x,y,z,r){const o=grup(g,x,y,z);
 for(const a of[0,Math.PI]){const b=kutu(o,r,.018,.1,siyah,Math.cos(a)*r/2,0,0);b.rotation.x=.25*Math.cos(a)}
 const d=ekle(o,new T.CircleGeometry(r,32),new T.MeshBasicMaterial({color:0xffe2bf,transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false}),0,.01,0,-Math.PI/2);d.renderOrder=2;return o}

export function drone(){
 const g=new T.Group(),pr=[];
 const kub=ekle(g,new T.SphereGeometry(.52,24,14),M(0xb9bcc2,{roughness:.32,metalness:.35}),0,.1,0);kub.scale.set(1,.42,1.25);
 kutu(g,.72,.14,1,koyu,0,-.03,0);kutu(g,.42,.2,.62,siyah,0,-.17,0);
 for(const sx of[-1,1])for(const sz of[-1,1]){const a=Math.atan2(sz,sx);
  const k=ekle(g,new T.CylinderGeometry(.045,.055,1.42,10),koyu,sx*.72,.02,sz*.72,Math.PI/2,0,0);k.rotation.set(0,0,Math.PI/2);k.rotation.order='YXZ';k.rotation.y=-a;
  sil(g,.115,.2,koyu,sx*1.22,.09,sz*1.22);pr.push(pervane(g,sx*1.22,.22,sz*1.22,.66));
  ekle(g,new T.SphereGeometry(.05,10,8),I(sz<0?0xff2a18:0x27ff5a,5),sx*1.22,-.05,sz*1.22);
 }
 for(const s of[-1,1]){for(const z of[-.32,.32])ekle(g,new T.CylinderGeometry(.022,.022,.66,8),koyu,s*.42,-.38,z,0,0,s*.38);ekle(g,new T.CylinderGeometry(.026,.026,1.05,8),koyu,s*.54,-.68,0,Math.PI/2)}
 const goz=grup(g,0,-.33,-.3);ekle(goz,new T.SphereGeometry(.135,16,12),siyah);ekle(goz,new T.SphereGeometry(.07,12,10),I(0xfff0d0,4),0,0,-.09);
 g.don=(dt,h)=>pr.forEach((p,i)=>p.rotation.y+=(i%2?1:-1)*dt*h);g.goz=goz;return g}

function taban(g,r=3.1){ekle(g,new T.CylinderGeometry(r,r+.25,.22,40),M(0x1b1d24),0,.08,0);const h=ekle(g,new T.TorusGeometry(r-.12,.035,8,64),I(0xff9a3d,.4),0,.21,0,Math.PI/2);return h.material}
const durak=(h,f)=>{const g=new T.Group(),s=taban(g),k=f(g);return{g,h,kare(t,dt,y,d){s.emissiveIntensity=yum(s.emissiveIntensity,.2+y*1.5,3,dt);k(t,dt,y,d)}}};

const quadplane=()=>durak(4.6,g=>{const u=grup(g,0,4.6,0),b=M(0xe9e4d8),pr=[];
 const gov=ekle(u,new T.CapsuleGeometry(.36,3.2,8,18),b,0,0,0,Math.PI/2);gov.scale.set(1,1,.9);kutu(u,7.4,.09,.95,b,0,.24,-.25);for(const s of[-1,1])kutu(u,.95,.092,.96,turuncu,s*3.25,.241,-.25);
 kutu(u,2.3,.07,.55,b,0,1.0,2.1);kutu(u,.08,.95,.62,turuncu,0,.55,2.1);ekle(u,new T.SphereGeometry(.3,16,12),siyah,0,.14,-1.25).scale.set(.9,.8,1.6);
 for(const s of[-1,1]){sil(u,.05,3,koyu,s*1.65,.16,-.25,Math.PI/2);for(const z of[-1.7,1.2]){sil(u,.1,.26,koyu,s*1.65,.3,z);pr.push(pervane(u,s*1.65,.47,z,.72))}}
 const it=pervane(u,0,0,2.02,.6);it.rotation.x=Math.PI/2;ekle(u,new T.SphereGeometry(.06),I(0xff2a18,5),-3.75,.26,-.25);ekle(u,new T.SphereGeometry(.06),I(0x27ff5a,5),3.75,.26,-.25);
 return(t,dt,y)=>{u.position.y=4.3+Math.sin(t*.9)*.35;u.rotation.set(Math.sin(t*.6)*.05,2.45+Math.sin(t*.25)*.35,Math.sin(t*.7)*.14);pr.forEach(p=>p.rotation.y+=dt*34)}});

const roket=()=>durak(4.2,g=>{const r=grup(g,0,.6,0),b=M(0xefe9dc);kutu(g,.16,7.4,.16,koyu,-.62,3.7,0);
 sil(r,.42,4.4,b,0,3,0);ekle(r,new T.ConeGeometry(.42,1.5,24),turuncu,0,5.95,0);sil(r,.43,.35,turuncu,0,1.9,0);sil(r,.27,.3,siyah,0,.68,0);
 for(let i=0;i<4;i++){const f=grup(r);f.rotation.y=i*Math.PI/2+.4;const s=new T.Shape([[.4,.6],[1.25,.25],[1.25,.95],[.4,2.1]].map(a=>new T.Vector2(...a)));ekle(f,new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),turuncu,0,0,-.03)}
 const al=ekle(r,new T.ConeGeometry(.3,2.6,18,1,true),new T.MeshBasicMaterial({color:new T.Color(6,2.6,.7),transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}),0,-.75,0,Math.PI);
 const N=220,iz=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:0xcbb7a6,transparent:true,opacity:.34,depthWrite:false,roughness:1}),N),o=new T.Object3D(),D=[];iz.frustumCulled=false;g.add(iz);
 for(let i=0;i<N;i++)D.push({b:9,x:0,y:-50,z:0,s:0});const is=new T.PointLight(0xff8a3a,0,40,1.4);r.add(is);let z=-1,j=0;
 return(t,dt,y)=>{if(y>.75&&z<0)z=0;if(y<.02&&z>=0)z=-1;const f=z<0?-1:(z+=dt)-1.1;
  const yk=f>0?.6+2.6*f*f+f:.6;r.visible=yk<400;r.position.set(f>0?f*f*.1:0,yk,f>0?-f*f*.55:0);r.rotation.x=f>0?-Math.min(.35,f*.06):0;const yan=z>=0&&z>.5&&yk<400;al.visible=yan;al.scale.set(1,.8+Math.random()*.5,1);is.intensity=yan?160+Math.random()*60:0;
  for(let k=0;k<3&&yan;k++){const p=D[j++%N];p.b=0;p.x=r.position.x+(Math.random()-.5)*.4;p.y=r.position.y-.5-Math.random();p.z=r.position.z+(Math.random()-.5)*.4;p.vx=(Math.random()-.5)*(f<.8?7:1.2);p.vz=(Math.random()-.5)*(f<.8?7:1.2);p.s=.3+Math.random()*.4}
  D.forEach((p,i)=>{p.b+=dt;p.x+=(p.vx||0)*dt;p.z+=(p.vz||0)*dt;p.y=Math.max(p.y,p.b<9?.3:-50);o.position.set(p.x,p.y+p.b*.12,p.z);o.scale.setScalar(p.b<9?p.s*(1+p.b*.75)*Math.max(0,1-p.b/9):0);o.updateMatrix();iz.setMatrixAt(i,o.matrix)});iz.instanceMatrix.needsUpdate=true}});

const taret=()=>durak(3,g=>{sil(g,.9,.5,koyu,0,.45,0);const p=grup(g,0,.75,0);sil(p,.62,.42,gri,0,.2,0);for(const s of[-1,1])kutu(p,.2,1.7,.75,turuncu,s*.78,1.15,0);
 const k=grup(p,0,1.6,0);kutu(k,1.25,.95,1.3,koyu,0,0,.1);sil(k,.36,.6,siyah,0,0,-.78,Math.PI/2);sil(k,.29,.05,I(0xff4a26,2.4),0,0,-1.09,Math.PI/2);sil(k,.2,.06,siyah,0,0,-1.12,Math.PI/2);kutu(k,.5,.1,.5,acik,0,.52,.2);
 const h=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:new T.Color(4,.9,.4),transparent:true})),a=1.75,b=.6,v=[];
 for(const x of[-1,1])for(const y of[-1,1]){v.push(x*a,y*a*.72,0,x*(a-b),y*a*.72,0,x*a,y*a*.72,0,x*a,y*(a*.72-b),0)}h.geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));h.frustumCulled=false;g.add(h);
 const w=new T.Vector3();return(t,dt,y,d)=>{w.copy(d.position);g.worldToLocal(w);const dx=w.x,dz=w.z,dy=w.y-2.35;p.rotation.y=Math.atan2(-dx,-dz);k.rotation.x=Math.atan2(dy,Math.hypot(dx,dz));
  h.position.copy(w);h.quaternion.copy(d.cam.quaternion).premultiply(g.quaternion.clone().invert());h.material.opacity=Math.max(0,y*1.5-.4);h.scale.setScalar(1+(1-y)*1.6+Math.sin(t*5)*.02)}});

const ipcam=()=>durak(4.2,g=>{sil(g,.12,5,koyu,-.8,2.6,0);kutu(g,1.1,.12,.12,koyu,-.3,5,0);const k=grup(g,.35,4.85,0);k.rotation.order='YXZ';
 const kc=ekle(k,new T.CapsuleGeometry(.36,1,8,18),acik,0,0,-.2,Math.PI/2);kutu(k,.86,.07,1.75,acik,0,.42,-.3);sil(k,.3,.1,siyah,0,0,-1.02,Math.PI/2);const l=sil(k,.07,.05,I(0xff3020,5),.17,.16,-1.08,Math.PI/2);
 const c=ekle(k,new T.ConeGeometry(2.5,6.2,40,1,true),new T.MeshBasicMaterial({color:0xffb066,transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}),0,0,-4.1,Math.PI/2);
 const a=grup(g,1.7,.2,-1.2),in_=M(0x2b3140);ekle(a,new T.CapsuleGeometry(.3,.75,6,14),in_,0,1.35,0);ekle(a,new T.SphereGeometry(.24,16,12),acik,0,2.2,0);const b1=sil(a,.12,.9,in_,-.15,.45,0),b2=sil(a,.12,.9,in_,.15,.45,0);
 const cer=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.15,2.7,1)),new T.LineBasicMaterial({color:new T.Color(.5,3.4,1),transparent:true}));cer.position.y=1.3;a.add(cer);
 return(t,dt,y)=>{const x=Math.sin(t*.55)*2.3;a.position.set(x,.2,-1.9);a.rotation.y=Math.cos(t*.55)>0?Math.PI/2:-Math.PI/2;b1.rotation.x=Math.sin(t*5)*.45;b2.rotation.x=-b1.rotation.x;
  const dx=x-.35,dz=-1.9;k.rotation.y=yum(k.rotation.y,Math.atan2(-dx,-dz),5,dt);k.rotation.x=-1.02;const v=y>.35;cer.visible=v;c.material.color.setHex(v?0x5dffa0:0xffb066);l.material.emissiveIntensity=Math.sin(t*6)>0?6:.4}});

const kapi=()=>durak(3.2,g=>{const c=M(0x363b49);kutu(g,.3,5,.6,c,-1.5,2.6,0);kutu(g,.3,5,.6,c,1.5,2.6,0);kutu(g,3.3,.35,.6,c,0,5.2,0);const m=grup(g,-1.32,.2,0);kutu(m,2.64,4.8,.16,turuncu,1.32,2.4,0);kutu(m,1.7,1.4,.18,M(0xa5480f),1.32,3.4,0);sil(m,.07,.5,altin,2.35,2.3,.18);
 const ic=ekle(g,new T.PlaneGeometry(2.6,4.8),new T.MeshBasicMaterial({color:new T.Color(1.1,.62,.28)}),0,2.6,-.2);
 kutu(g,.55,.85,.2,siyah,2.15,2.7,.25);const l=kutu(g,.36,.1,.06,I(0xff2a18,4),2.15,2.95,.37);const kart=kutu(g,.62,.4,.03,acik,3.1,2.6,1.1);const is=new T.PointLight(0xffb066,0,16,1.5);is.position.set(0,2.6,1.2);g.add(is);let a=0,s=0;
 return(t,dt,y)=>{s=y>.6?s+dt:0;const k=T.MathUtils.smoothstep(s,.3,1);kart.position.set(3.4-k*1.15,2.55+Math.sin(t*2)*.05*(1-k),1.3-k*.85);kart.rotation.y=-.5+k*.5;const ok=s>1.15;l.material.emissive.setHex(ok?0x27ff5a:0xff2a18);a=yum(a,s>1.5?1.75:0,2.6,dt);m.rotation.y=-a;ic.visible=a>.02;is.intensity=a*7}});

const anahtar=()=>durak(3.4,g=>{kutu(g,.16,5.6,.16,koyu,-3,2.9,0);kutu(g,.16,5.6,.16,koyu,3,2.9,0);sil(g,.09,6.3,koyu,0,5.65,0,0,0,Math.PI/2);const A=[];
 [[0x3f4a35,0xb6ff6a],[0x15151a,0xffd23d],[0xe7a6c9,0xff7ad0]].forEach(([r,e],i)=>{const s=grup(g,(i-1)*1.95,5.6,0),m=M(r,{roughness:.5});sil(s,.025,1.1,altin,0,-.55,0);ekle(s,new T.TorusGeometry(.2,.045,8,24),altin,0,-1.15,0);
  const b=grup(s,0,-2.25,0);kutu(b,1.5,1.75,.45,m);if(i===0)for(const[x,y]of[[-.62,.75],[.62,.75],[-.62,-.75],[.62,-.75]])sil(b,.09,.5,koyu,x,y,0,Math.PI/2);if(i===1)for(const x of[-.48,.48])ekle(b,new T.ConeGeometry(.3,.55,4),m,x,1.08,0,0,Math.PI/4);if(i===2)for(const x of[-.85,.85])ekle(b,new T.OctahedronGeometry(.26),I(0xffb8e6,.35),x,.75,0);
  kutu(b,1.2,.92,.03,siyah,0,.18,.23);const gz=[-.27,.27].map(x=>kutu(b,.24,.34,.03,I(e,1.7),x,.18,.255));A.push({s,gz,i})});
 const w=new T.Vector3();return(t,dt,y,d)=>{w.copy(d.position);g.worldToLocal(w);A.forEach(({s,gz,i})=>{s.rotation.z=Math.sin(t*1.7+i*1.3)*.09;s.rotation.y=Math.sin(t*.8+i)*.16;const kx=T.MathUtils.clamp((w.x-s.position.x)*.05,-.16,.16),ky=T.MathUtils.clamp((w.y-3.4)*.05,-.12,.12),kp=(t*.7+i*.9)%3.2<.13?.12:1;gz.forEach((e,j)=>{e.position.x=(j?.27:-.27)+kx;e.position.y=.18+ky;e.scale.y=kp})})}});

const zarf=()=>durak(3.7,g=>{const z=grup(g,0,3.6,0),k=M(0x8f7f63,{roughness:.9,metalness:0}),k2=M(0x7a6a4e,{roughness:.9,metalness:0});kutu(z,5,3.3,.16,k);
 const f=(p,d)=>ekle(z,new T.ExtrudeGeometry(new T.Shape(p.map(a=>new T.Vector2(...a))),{depth:.035,bevelEnabled:false}),d,0,0,.08);f([[-2.5,-1.65],[2.5,-1.65],[0,.25]],k2);const kap=f([[-2.5,1.65],[0,-.3],[2.5,1.65]],k);kap.position.z=.12;
 const m=ekle(z,new T.CylinderGeometry(.56,.6,.16,9),M(0xc98a24,{metalness:.55,roughness:.35,emissive:0xff8a1c,emissiveIntensity:.1}),0,-.2,.22,Math.PI/2);ekle(z,new T.TorusGeometry(.36,.035,8,30),altin,0,-.2,.31);
 sil(z,.03,.5,altin,0,-.24,.32);for(const s of[-1,1]){const y=ekle(z,new T.SphereGeometry(.13,12,8),altin,s*.13,-.05,.32);y.scale.set(1.2,.6,.3);y.rotation.z=s*.6}
 const N=70,p=new Float32Array(N*3),sd=[...Array(N)].map(()=>[Math.random()*6.3,1.2+Math.random()*2.6,Math.random()]),q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(p,3));const to=new T.Points(q,new T.PointsMaterial({color:new T.Color(3,1.8,.6),size:.07,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));to.frustumCulled=false;g.add(to);const is=new T.PointLight(0xffa040,0,16,1.5);is.position.set(0,3.4,1.8);g.add(is);
 return(t,dt,y)=>{z.position.y=3.5+Math.sin(t*.8)*.16;z.rotation.set(-.08,Math.sin(t*.4)*.22,Math.sin(t*.6)*.03);m.material.emissiveIntensity=yum(m.material.emissiveIntensity,.06+y*(.5+Math.sin(t*2.2)*.2),3,dt);is.intensity=y*1.6;to.material.opacity=y;sd.forEach(([a,r,h],i)=>{const u=(h+t*.07)%1;p[i*3]=Math.cos(a+t*.3)*r;p[i*3+1]=.4+u*6;p[i*3+2]=Math.sin(a+t*.3)*r});q.attributes.position.needsUpdate=true}});

export const KEDI=['..............k.k','k.............kkk','k............kyky','.k...........kkkk','..kkkkkkkkkkkkkk.','...kkkkkkkkkkkk..','...kkkkkkkkkkk...','...k.k.....k.k...','...k.k.....k.k...'];
function kediCiz(c,x,y,b,ac,renk='#0c0d12'){KEDI.forEach((s,j)=>[...s].forEach((h,i)=>{if(h==='.')return;c.fillStyle=h==='y'?(ac?'#ffd23d':'#3a3d48'):renk;c.fillRect(x+i*b,y+j*b,b,b)}))}
const telefon=()=>durak(3.8,g=>{const f=grup(g,0,3.9,0);ekle(f,new T.BoxGeometry(3.5,7,.32),koyu);const[c,t2]=tuval(132,272);ekle(f,new T.PlaneGeometry(3.22,6.64),new T.MeshBasicMaterial({map:t2,color:new T.Color(.82,.82,.82)}),0,0,.17);let son=-1;
 const ciz=t=>{c.fillStyle='#1b2247';c.fillRect(0,0,132,272);c.fillStyle='#e8693c';c.fillRect(8,14,116,58);c.fillStyle='#ffd08a';c.beginPath();c.arc(96,44,15,0,7);c.fill();c.fillStyle='#fff';c.font='700 24px Atkinson,sans-serif';const d=new Date;c.fillText(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),15,51);
  c.fillStyle='#2d3a78';c.fillRect(8,80,54,54);c.fillRect(70,80,54,54);c.strokeStyle='#7fe0b0';c.lineWidth=6;c.beginPath();c.arc(35,107,17,-1.57,-1.57+4.4);c.stroke();[14,24,18,33,28].forEach((h,i)=>{c.fillStyle='#8fb4ff';c.fillRect(78+i*9,126-h,6,h)});
  c.fillStyle='#e9dcc4';c.fillRect(8,142,116,62);c.fillStyle='#b98f5e';c.fillRect(8,190,116,14);const x=((t*10)%150)-28,b=3;kediCiz(c,x|0,(163+(Math.floor(t*5)%2))|0,b,t%3>.2);
  for(let i=0;i<4;i++){c.fillStyle=['#ff9a3d','#7fe0b0','#8fb4ff','#ff7ab0'][i];c.fillRect(12+i*29,222,21,21)}t2.needsUpdate=true};
 return(t,dt,y)=>{f.rotation.set(-.05,Math.sin(t*.45)*.24,0);f.position.y=3.85+Math.sin(t*.9)*.08;if((y>.01||son<0)&&t-son>.2){son=t;ciz(t)}}});

const bloklar=()=>durak(3,g=>{const G=new T.BoxGeometry(1,1,1),ct=M(0x4b7a2f),tp=M(0x6b4a2c),ts=M(0x6c6f76),el=I(0x35e6e0,1.2);const yk=[[1,1,2,2,1],[1,2,3,2,1],[1,2,2,1,1]],s=grup(g,-2,.7,-1.2);let mad;
 yk.forEach((r,z)=>r.forEach((h,x)=>{for(let y=0;y<h;y++){const m=ekle(s,G,y===h-1?ct:(x+y+z)%2?tp:ts,x,y,z);if(x===3&&z===2&&y===0)mad=m}}));mad.material=el;
 const a=grup(g,2.5,.2,1.5),de=M(0xc99b77),go=M(0x3c4fa0),pa=M(0x2a2e4a);kutu(a,.62,.62,.62,de,0,2.15,0);kutu(a,.64,.2,.64,M(0x3a2416),0,2.42,0);for(const x of[-.14,.14])kutu(a,.1,.1,.02,siyah,x,2.15,-.32);kutu(a,.66,.92,.36,go,0,1.38,0);kutu(a,.28,.92,.32,pa,-.16,.46,0);kutu(a,.28,.92,.32,pa,.16,.46,0);kutu(a,.24,.9,.3,de,-.46,1.38,0);
 const k=grup(a,.46,1.75,0);kutu(k,.24,.9,.3,de,0,-.35,0);const kz=grup(k,0,-.72,-.1);kutu(kz,.1,.1,1.5,tp,0,0,-.55);kutu(kz,.12,1.05,.16,I(0x35e6e0,.55),0,0,-1.25);a.rotation.y=2.05;
 return(t,dt,y)=>{const v=Math.max(0,Math.sin(t*5.2));k.rotation.x=.55+v*1.25;el.emissiveIntensity=.7+v*1.6*y+Math.sin(t*2)*.2;a.position.y=.2}});

const yoklama=()=>durak(3.7,g=>{const p=grup(g,0,3.8,0);kutu(p,5.2,5.2,.2,koyu);kutu(g,.2,1.5,.2,koyu,-1.6,.8,-.1);kutu(g,.2,1.5,.2,koyu,1.6,.8,-.1);const[c,t2]=tuval(29,29),n=25;ekle(p,new T.PlaneGeometry(4.8,4.8),new T.MeshBasicMaterial({map:t2,color:new T.Color(.74,.68,.6)}),0,0,.11);
 const cb=kutu(p,4.8,.14,.05,I(0xff9a3d,3),0,-2.5,.12);let son=-9;
 // Decorative pattern, deliberately not a scannable code.
 const ciz=()=>{c.fillStyle='#fff';c.fillRect(0,0,29,29);c.fillStyle='#14162a';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(Math.random()<.48)c.fillRect(x+2,y+2,1,1);for(const[x,y]of[[2,2],[20,2],[2,20]]){c.fillStyle='#fff';c.fillRect(x-1,y-1,9,9);c.fillStyle='#14162a';c.fillRect(x,y,7,7);c.fillStyle='#fff';c.fillRect(x+1,y+1,5,5);c.fillStyle='#14162a';c.fillRect(x+2,y+2,3,3)}t2.needsUpdate=true};
 return(t,dt,y)=>{if(t-son>5){son=t;ciz()}const k=1-(t-son)/5;cb.scale.x=Math.max(.001,k);cb.position.x=-2.4*(1-k)}});

export const DURAKLAR={quadplane,teknofest:roket,hedef:taret,ipcam,passa:kapi,keychains:anahtar,gunugelince:zarf,panom:telefon,companion:bloklar,burdayim:yoklama};

export function pist(){const g=new T.Group();ekle(g,new T.CylinderGeometry(7,7.4,.4,64),M(0x20232d,{roughness:.9}),0,.15,0);const b=new T.MeshStandardMaterial({color:0xfff1dc,emissive:0xfff1dc,emissiveIntensity:.45});
 ekle(g,new T.TorusGeometry(5.6,.09,8,90),b,0,.36,0,Math.PI/2);kutu(g,.6,.03,4,b,-1.2,.37,0);kutu(g,.6,.03,4,b,1.2,.37,0);kutu(g,1.9,.03,.6,b,0,.37,0);const L=[];for(let i=0;i<16;i++){const a=i/16*6.283;L.push(ekle(g,new T.SphereGeometry(.12,10,8),I(0xff9a3d,3),Math.cos(a)*6.5,.45,Math.sin(a)*6.5))}
 g.kare=t=>L.forEach((l,i)=>l.material.emissiveIntensity=.7+5*Math.max(0,Math.cos(t*2.4-i/16*6.283))**8);return g}

export function piksel(){const g=new T.Group(),k=M(0x16151f,{roughness:.55,metalness:0}),b=.13,G=new T.BoxGeometry(b,b,b*3),y=I(0xffd23d,3.4),gz=[],kuy=[];
 KEDI.forEach((s,j)=>[...s].forEach((h,i)=>{if(h==='.')return;const m=ekle(g,G,h==='y'?y:k,(i-8)*b,(9-j)*b,0);if(h==='y'){m.scale.z=1.08;gz.push(m)}if(i<3&&j<4)kuy.push([m,j])}));
 g.kare=t=>{gz.forEach(m=>m.scale.y=t%3.7<.14?.12:1);kuy.forEach(([m,j])=>m.position.z=Math.sin(t*2.4)*.16*(4-j)/4)};return g}

export function ironing(){const g=new T.Group(),t=M(0x3a2519,{roughness:1}),a=M(0x57392a,{roughness:1}),b=M(0xd9c7a4);kutu(g,1.5,1.35,2.6,t,0,1.75,0);kutu(g,1.7,.75,2.75,a,0,1.05,0);kutu(g,1.2,.55,1,t,0,2.6,-.65);for(const x of[-.5,.5])for(const z of[-.95,.95])kutu(g,.34,.95,.34,t,x,.45,z);
 const k=grup(g,0,1.95,-1.35);kutu(k,.85,.85,.9,t,0,-.1,-.35);kutu(k,.6,.4,.3,a,0,-.3,-.88);kutu(k,.9,.35,.7,a,0,.4,-.25);for(const s of[-1,1]){kutu(k,.5,.13,.13,b,s*.65,.3,-.3);kutu(k,.13,.45,.13,b,s*.86,.5,-.3);kutu(k,.09,.09,.03,siyah,s*.27,0,-.81)}const q=kutu(g,.16,1.1,.16,a,0,1.7,1.4);
 g.kare=u=>{const y=Math.sin(u*.35)>-.2;k.rotation.x+=((y?-.75:.05)-k.rotation.x)*.03;k.position.y=1.95+Math.sin(u*3)*(y?.05:.01);q.rotation.z=Math.sin(u*1.7)*.35};return g}
