// Sky, land, grass, city and the giant name. All share one height function and one sky colour function.
import * as T from 'three';
import harf from './harf.json';

export const U={uT:{value:0},uCam:{value:new T.Vector3()},uZ:{value:new T.Color()},uM:{value:new T.Color()},uL:{value:new T.Color()},uHz:{value:new T.Color()},uSunC:{value:new T.Color()},uSun:{value:new T.Vector3(0,.07,-1)},uGlow:{value:1},uNight:{value:0},uDp:{value:new T.Vector3()},uDd:{value:new T.Vector3(0,-1,0)},uDi:{value:0},uDur:{value:Array.from({length:11},()=>new T.Vector3())}};

const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export function yer(x,z){const a=sm(70,260,Math.abs(x)),{sin,cos}=Math;
 return a*(11*sin(x*.021+1.3)*cos(z*.017)+7*sin(z*.031+x*.012)+9)+.45*sin(x*.11)*cos(z*.09)+.22*sin(x*.23+z*.19)}
const YER=`float yer(vec2 p){float a=smoothstep(70.,260.,abs(p.x));return a*(11.*sin(p.x*.021+1.3)*cos(p.y*.017)+7.*sin(p.y*.031+p.x*.012)+9.)+.45*sin(p.x*.11)*cos(p.y*.09)+.22*sin(p.x*.23+p.y*.19);}`;
const HAVA=`uniform vec3 uZ,uM,uL,uHz,uSunC,uSun,uCam,uDp,uDd;uniform float uT,uGlow,uNight,uDi;
float rast(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 hava(vec3 d){float y=max(d.y,0.);vec3 c=mix(uHz,uL,smoothstep(0.,.09,y));c=mix(c,uM,smoothstep(.05,.30,y));c=mix(c,uZ,smoothstep(.22,.8,y));
 float s=max(dot(d,uSun),0.),az=max(dot(normalize(d.xz+1e-5),normalize(uSun.xz)),0.);c*=mix(.5,1.,.35+.65*az);
 return c+uSunC*uGlow*(pow(s,9.)*.2+pow(s,90.)*.55+pow(az,7.)*exp(-y*11.)*.3);}
float huzme(vec3 p){vec3 v=p-uDp;float l=length(v);return uDi*smoothstep(.9,.975,dot(v/l,uDd))/(1.+l*l*.0045);}`;
const SON=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;

export function gokyuzu(){
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.)).xyww;}`,
 fragmentShader:HAVA+`varying vec3 d;
 float gr(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rast(i),rast(i+vec2(1,0)),f.x),mix(rast(i+vec2(0,1)),rast(i+1.),f.x),f.y);}
 float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*gr(p);p=p*2.03+7.1;a*=.5;}return s;}
 void main(){vec3 v=normalize(d);vec3 c=hava(v);float s=dot(v,uSun);
  if(v.y>0.){
   vec2 q=v.xz/(v.y+.10);float k=fbm(q*vec2(.55,1.5)+vec2(uT*.006,3.));k=smoothstep(.50,.80,k)*smoothstep(.015,.10,v.y)*smoothstep(.95,.3,v.y);
   float k2=fbm(q*vec2(.55,1.5)+vec2(uT*.006,3.)+uSun.xz*.22);float isik=clamp(1.2-k2*1.25,0.,1.);
   vec3 kc=mix(mix(uZ,uM,.4)*.55,uSunC*(.55+.9*pow(max(s,0.),5.)),isik*isik*uGlow);
   c=mix(c,kc,k*.86*mix(1.,.45,uNight));
   vec2 g=vec2(atan(v.x,v.z)*90.,asin(v.y)*90.),id=floor(g);float h=rast(id);vec2 o=fract(g)-.5-(vec2(rast(id+3.),rast(id+9.))-.5)*.7;
   c+=vec3(.9,.95,1.)*step(.955,h)*smoothstep(.11,.0,length(o))*uNight*smoothstep(.04,.3,v.y)*(1.-k)*(.7+.5*sin(uT*2.+h*900.))*fract(h*77.)*1.5;}
  c+=vec3(5.5,3.4,1.5)*smoothstep(.99935,.99962,s)*smoothstep(-.09,.02,uSun.y+.05);
  c+=(rast(gl_FragCoord.xy*.013+fract(uT))-.5)*.006;
  gl_FragColor=vec4(c,1.);${SON}}`});
 const g=new T.Mesh(new T.SphereGeometry(10,48,32),m);g.frustumCulled=false;g.renderOrder=1;return g}

export function arazi(hafif){
 const n=hafif?120:200,g=new T.PlaneGeometry(2,2,n,n);g.rotateX(-Math.PI/2);
 const a=g.attributes.position;for(let i=0;i<a.count;i++){const f=v=>Math.sign(v)*(Math.abs(v)**2.4*820+Math.abs(v)*60);a.setXYZ(i,f(a.getX(i)),0,f(a.getZ(i)))}
 const m=new T.ShaderMaterial({uniforms:U,vertexShader:HAVA+YER+`varying vec3 w;void main(){w=vec3(position.x+floor(uCam.x/4.)*4.,0.,position.z+floor(uCam.z/4.)*4.);w.y=yer(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:HAVA+YER+`varying vec3 w;
 float gr(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rast(i),rast(i+vec2(1,0)),f.x),mix(rast(i+vec2(0,1)),rast(i+1.),f.x),f.y);}
 void main(){vec2 p=w.xz;float e=.6;vec3 n=normalize(vec3(yer(p-vec2(e,0))-yer(p+vec2(e,0)),2.*e,yer(p-vec2(0,e))-yer(p+vec2(0,e))));
  float uz=distance(uCam,w);vec3 v=normalize(w-uCam);
  vec2 q=p+vec2(gr(p*.012)*14.,gr(p*.013+9.)*14.);vec2 id=floor(q/vec2(78.,46.));float r=rast(id+.5);vec2 kn=abs(fract(q/vec2(78.,46.))-.5)*vec2(78.,46.);float sinir=smoothstep(1.3,.2,min(39.-kn.x,23.-kn.y));
  vec3 t=r<.42?vec3(.36,.215,.085):r<.72?vec3(.115,.072,.045):vec3(.10,.125,.035);
  float yk=smoothstep(110.,14.,uz),iz=sin((r<.5?q.x:q.y)*5.2+gr(p*.5)*1.4);t*=1.+.34*iz*yk;t*=.5+.55*gr(p*1.7)+mix(.3,.75*gr(p*7.3)*gr(p*13.),yk);t=mix(t,vec3(.05,.055,.02),sinir*.75);
  vec3 L=normalize(uSun+vec3(0,.05,0));float dif=max(dot(n,L),0.);
  vec3 c=t*(uZ*.55+uM*.5+uSunC*uGlow*(dif*.95+.05));
  c+=t*uSunC*uGlow*pow(max(dot(v,L),0.),5.)*.55;
  float h=huzme(w);c+=t*vec3(1.,.93,.8)*h*4.5;
  vec3 hz=hava(normalize(vec3(v.x,max(v.y,.012),v.z)));c=mix(c,hz*.92,1.-exp(-pow(uz/400.,1.7)));
  gl_FragColor=vec4(c,1.);${SON}}`});
 const o=new T.Mesh(g,m);o.frustumCulled=false;return o}

export function ot(adet){
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,0,1,0,0,-.55,.55,0,.55,.55,0,0,1,0]),3));g.setIndex([0,1,2,2,1,3,2,3,4]);
 const a=new Float32Array(adet*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('a',new T.InstancedBufferAttribute(a,4));g.instanceCount=adet;
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:U,vertexShader:HAVA+YER+`attribute vec4 a;uniform vec3 uDur[11];varying vec3 w;varying float y,b;
 void main(){float R=34.;vec2 o=mod(a.xy*2.*R-uCam.xz+R,2.*R)-R;vec2 p=o+uCam.xz;float s=smoothstep(R,R*.6,length(o))*smoothstep(1.2,4.5,length(o));
  float on=smoothstep(.05,.5,sin(p.x*.13+sin(p.y*.09)*2.)*.5+.5+a.z*.45);float boy=(.28+.62*a.z*a.z)*s*on;for(int i=0;i<11;i++)boy*=step(uDur[i].z,distance(p,uDur[i].xy));float t=a.w*6.283;
  float ru=sin(uT*1.6+p.x*.25+p.y*.18)*.22+sin(uT*3.7+a.w*40.)*.05;float ds=length(p-uDp.xz);vec2 it=(p-uDp.xz)/(ds+.4)*smoothstep(8.,0.,ds)*smoothstep(11.,2.,uDp.y-yer(p))*.9;
  vec2 kay=vec2(cos(t),sin(t))*position.x*.0125*(1.+a.z);float yy=position.y;w=vec3(p.x+kay.x,yer(p)-.03+yy*boy,p.y+kay.y);w.xz+=(vec2(ru,ru*.5)+it)*yy*yy*boy;y=yy;b=a.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:HAVA+`varying vec3 w;varying float y,b;void main(){vec3 v=normalize(w-uCam);vec3 L=normalize(uSun+vec3(0,.05,0));
  vec3 t=mix(vec3(.10,.055,.02),mix(vec3(.55,.34,.13),vec3(.62,.44,.2),b),y);
  vec3 c=t*(uZ*.5+uM*.45+uSunC*uGlow*(.10+1.15*pow(max(dot(v,L),0.),4.)*y));c+=t*vec3(1.,.93,.8)*huzme(w)*2.6;
  gl_FragColor=vec4(mix(c,hava(normalize(vec3(v.x,.012,v.z))),1.-exp(-pow(distance(uCam,w)/400.,1.6))),1.);${SON}}`});
 const o=new T.Mesh(g,m);o.frustumCulled=false;return o}

// Skyline silhouettes plus the plain's lights; both ride with the camera, so they stay on the horizon.
export function sehir(){
 const g=new T.Group(),N=760,d=new T.Object3D(),b=new T.InstancedMesh(new T.BoxGeometry(1,1,1).translate(0,.5,0),new T.ShaderMaterial({uniforms:U,vertexShader:`varying vec3 w;varying float h;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;h=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader:HAVA+`varying vec3 w;varying float h;void main(){vec3 v=normalize(w-uCam);v.y=max(v.y,.01);vec3 c=hava(v)*mix(.8,.3,smoothstep(2.,22.,h));gl_FragColor=vec4(c+uZ*.05,1.);${SON}}`}),N);
 let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647,P=[],C=[],B=[],kume=[-1.02,-.72,-.3,-.05,.1,.42,.8,1.1];
 for(let i=0;i<N;i++){const k=kume[i%8],a=k+(R()+R()+R()-1.5)*.17,u=640+R()*90,h=(6+R()*R()*15)*(R()<.05?1.9:1)*(i%8===3||i%8===4?1.45:1),w=2.6+R()*4.2,x=Math.sin(a)*u,z=-Math.cos(a)*u;
  d.position.set(x,0,z);d.scale.set(w,h,w);d.rotation.y=-a+(R()-.5)*.5;d.updateMatrix();b.setMatrixAt(i,d.matrix);
  for(let j=0;j<4;j++)if(R()<.8){P.push(x*.985+(R()-.5)*w*.8,3+R()*(h-4),z*.985);C.push(1,.62+R()*.25,.3+R()*.35);B.push(1+R()*1.1)}}
 for(let i=0;i<1900;i++){const a=(R()-.5)*2.9,u=300+R()**.6*250,x=Math.sin(a)*u,z=-Math.cos(a)*u;P.push(x,2.2+R()*3.5+(u-300)*.018,z);const s=R();s<.72?C.push(1,.58,.24):s<.93?C.push(.85,.93,1):C.push(1,.16,.1);B.push(1.1+R()**4*4.6)}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('c',new T.Float32BufferAttribute(C,3));q.setAttribute('b',new T.Float32BufferAttribute(B,1));
 const l=new T.Points(q,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...U,uPx:{value:1}},vertexShader:`attribute vec3 c;attribute float b;uniform float uPx,uT;varying vec3 k;varying float s;void main(){k=c;s=.75+.25*sin(uT*(1.+b)+position.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=b*2.1*uPx;}`,
  fragmentShader:`uniform float uNight;varying vec3 k;varying float s;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(k*2.2,smoothstep(.5,.12,r)*uNight*s);${SON}}`}));
 b.frustumCulled=l.frustumCulled=false;g.add(b,l);g.isiklar=l.material;return g}

export function isim(dik){
 const satir=dik?['ABDULLAH','TAMBAŞ']:['ABDULLAH TAMBAŞ'],g=new T.Group(),mat=new T.MeshStandardMaterial({color:0x17100f,roughness:.5,metalness:.35});
 satir.forEach((s,i)=>{let x=0;const sg=new T.Group();
  for(const c of s){if(c===' '){x+=.34;continue}const h=harf[c],p=new T.ShapePath();
   for(const [k,...a] of h.p)k==='M'?p.moveTo(...a):k==='L'?p.lineTo(...a):k==='Q'?p.quadraticCurveTo(...a):p.bezierCurveTo(...a);
   p.subPaths.forEach(s=>s.autoClose=true);
   const e=new T.Mesh(new T.ExtrudeGeometry(sekil(p),{depth:.16,bevelEnabled:true,bevelSize:.006,bevelThickness:.012,bevelSegments:2,curveSegments:10}),mat);e.position.x=x;sg.add(e);if(i===satir.length-1)for(const u of[.28,.72]){const d=new T.Mesh(new T.BoxGeometry(.022,.34,.022),mat);d.position.set(x+h.w*u,-.165,.08);sg.add(d)}x+=h.w+.016}
  sg.children.forEach(e=>e.position.x-=x/2);sg.position.y=(satir.length-1-i)*.9;sg.gen=x;g.add(sg)});
 g.gen=Math.max(...g.children.map(s=>s.gen));return g}
// Outer contours and holes have opposite winding; which one is outer is decided by the biggest contour.
function sekil(p){const L=p.subPaths.map(s=>({s,a:T.ShapeUtils.area(s.getPoints(8)),q:s.getPoints(8)})).filter(o=>Math.abs(o.a)>1e-5),y=Math.sign(L.reduce((a,b)=>Math.abs(a.a)>Math.abs(b.a)?a:b).a);
 const D=L.filter(o=>Math.sign(o.a)===y).map(o=>{const s=new T.Shape();s.curves=o.s.curves;s.currentPoint=o.s.currentPoint;return{s,q:o.q}});
 for(const o of L)if(Math.sign(o.a)!==y){const d=D.find(d=>icinde(o.q[0],d.q));if(d)d.s.holes.push(o.s)}
 return D.map(d=>d.s)}
function icinde(p,q){let r=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if(q[i].y>p.y!==q[j].y>p.y&&p.x<(q[j].x-q[i].x)*(p.y-q[i].y)/(q[j].y-q[i].y)+q[i].x)r=!r;return r}
