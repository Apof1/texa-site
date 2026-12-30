/* A real place as a point cloud that behaves like water. The name is part of the land: its letters are raised in the same height map,
   so contour lines, waves and light all go around them. sahne.js drives this, isci.js prepares each place in the background. */
const LISCI=document.currentScript.src.replace('lidar.js','isci.js');
function Lidar(tuv){
const tel=innerWidth<760||matchMedia('(pointer:coarse)').matches,gl=self.OffscreenCanvas&&tuv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl||!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),N=640,R=Math.random;
const kur=(v,f)=>{const p=gl.createProgram();for(const[t,k]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(t);gl.shaderSource(s,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;'+k);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));const U={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const u=gl.getActiveUniform(p,i),y=gl.getUniformLocation(p,u.name),t=u.type;U[u.name.replace('[0]','')]=t===gl.SAMPLER_2D||t===gl.INT?v=>gl.uniform1i(y,v):t===gl.FLOAT?v=>gl.uniform1f(y,v):t===gl.FLOAT_MAT4?v=>gl.uniformMatrix4fv(y,false,v):t===gl.FLOAT_VEC2?v=>gl.uniform2fv(y,v):t===gl.FLOAT_VEC3?v=>gl.uniform3fv(y,v):v=>gl.uniform4fv(y,v)}return{ver(o){gl.useProgram(p);for(const k in o)U[k]?.(o[k])}}};
const TAM='layout(location=0)in vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
/* world: x east, z south, both -1..1 over the map. y is up.
   A0: r land, g how far a letter's flat top is above (or cut into) it, b letter profile, a letter number. A1: rg slope of the land, b sea.
   B0, B1: the same for the next place. mo 0..1 turns one into the other, spreading from mk like a wave */
const BOY=`uniform sampler2D A0,A1,B0,B1,su,sg;uniform vec2 yk,mk;uniform float ge,mo;uniform vec4 harf[16],gr;
float gecis(vec2 p){vec2 s=smoothstep(0.,1.,vec2(clamp(mo*3.2-.1+.1*sin(p.x*9.+p.y*7.)-length(p-mk)*.95,0.,1.)));return s.x;}
float boy(vec4 y){float H=harf[int(y.a+.5)].x;return y.r*yk.x+y.b*(H+y.g*yk.x*smoothstep(0.,.03,H));}
`;
const YER=kur(BOY+`layout(location=0)in vec4 a;uniform mat4 gp;uniform vec3 hed;uniform float t,ka,dpr,isik,uzak,pen,ucus,ek;uniform vec3 ton;uniform vec4 tar,al;uniform vec3 al2;out mediump vec4 r;
vec3 ren(float x){vec3 a=mix(vec3(.20,.20,.86),vec3(.10,.70,.95),smoothstep(0.,.28,x));a=mix(a,vec3(1.,.77,.24),smoothstep(.30,.62,x));return mix(a,vec3(1.,.38,.24),smoothstep(.66,1.,x));}
void main(){bool ic=a.w>.42;vec2 p=a.xy*2.-1.;if(ic)p=hed.xy+(fract(p*.5-hed.xy/pen)-.5)*pen;float kn=smoothstep(1.,.78,max(abs(p.x),abs(p.y)));if(ic)kn*=smoothstep(1.,.35,length(p-hed.xy)/pen*2.);if(kn<=0.){gl_Position=vec4(9.,9.,9.,1.);r=vec4(0.);return;}
 vec2 u=p*.5+.5,dw=texture(sg,u).rg;vec4 y=texture(A0,u),s1=texture(A1,u),w=texture(su,u),H=harf[int(y.a+.5)];float es=y.r,h=boy(y),dn=s1.b,on=0.;vec2 dy=s1.rg*yk.x;
 if(mo>0.){float f=gecis(p);vec4 z=texture(B0,u),s2=texture(B1,u);on=4.*f*(1.-f);es=mix(es,z.r,f);h=mix(h,z.r*yk.y,f);dy=mix(dy,s2.rg*yk.y,f);dn=mix(dn,s2.b,f);}
 if(ek>0.){const float e=1./320.;dy+=vec2(texture(A0,u+vec2(e,0.)).b-y.b,texture(A0,u+vec2(0.,e)).b-y.b)*160.*(H.x+y.g*yk.x);}
 float sh=max(0.,dot(normalize(vec3(-(dy.x*ge+dw.x*1.5),1.,-(dy.y*ge+dw.y*1.5))),vec3(-.52,.62,-.587))),lm=smoothstep(.12,.7,y.b)*smoothstep(.004,.03,H.x),z8=a.z*a.z;z8*=z8;z8*=z8;h=h*ge+w.r+w.b*z8*.17+on*(.012+.05*a.z*a.z);p-=dw*.018;
 float k=0.;if(gr.z>.001){vec2 d=p-gr.xy;k=gr.z*exp(-dot(d,d)/.022);float an=k*(2.+gr.w),c=cos(an),s=sin(an);p=gr.xy+mat2(c,s,-s,c)*d*(1.-k*.22);h-=k*.26*(1.-.35*a.z)-k*a.z*a.z*a.z*.07;}
 if(ucus>.001){h+=ucus*(.05+a.z*.75)*(.55+.45*sin(t*1.3+a.w*40.));p+=ucus*.05*vec2(sin(t*.9+a.w*90.),cos(t*.7+a.w*70.));}
 float ko=smoothstep(.70-.08*ka,1.,abs(fract((es+y.b*H.x*2.5)*mix(15.,24.,ka))-.5)*2.),ti=0.;if(tar.w>.001){float tq=dot(p-hed.xy,tar.xy)-tar.z;ti=tar.w*(exp(-tq*tq*2600.)*1.7+smoothstep(-.55,0.,tq)*step(tq,0.)*(.18+ko*.75));h+=tar.w*exp(-tq*tq*1500.)*a.z*.016;}
 float is=ti+.13+sh*sh*1.45+.12*ka+ko*(.26+.75*ka)+w.b*.95+k*.9+on*.55;vec3 q=ren(clamp(es*.9,0.,1.));q=mix(q,vec3(.16,.38,1.)*(1.+.5*sin(t*2.+p.x*260.+p.y*190.)),dn*.85);
 q=mix(q,vec3(.42,.30,1.),clamp(-w.r*16.,0.,.75));q=mix(q,vec3(.72,.97,1.),clamp(w.b*.65+w.r*10.+k*.4+on*.35,0.,.85));q=mix(q,vec3(.75,.98,1.),clamp(ti*.45,0.,.7));
 vec2 f2=p-al.xy;f2=abs(vec2(al.z*f2.x-al.w*f2.y,al.w*f2.x+al.z*f2.y))-al2.xy;is*=1.-.34*al2.z*(1.-lm)*(1.-smoothstep(-.02,.10,max(f2.x,f2.y)));if(ek>0.)is*=smoothstep(.002,.02,H.x);
 q=mix(q,mix(vec3(.96,.97,1.),vec3(1.,.77,.24),H.y),lm*.92);is+=lm*(.20+.85*sh+H.y*.35);q=mix(q,ton*dot(q,vec3(.5)),.5*step(.001,dot(ton,ton))*(1.-ka*.4));
 vec4 g=gp*vec4(p.x,h,p.y,1.);gl_Position=g;float uz=g.w,si=exp(-max(0.,uz-uzak*1.2)*.8);is*=w.a*kn*isik*si*(.66+.45*a.z)*step(max(abs(p.x),abs(p.y)),1.02);
 gl_PointSize=clamp(dpr*(ek+(ic?1.5:1.8))*(.62+.34*min(is,1.6))/max(uz,.12)*.95,1.,dpr*5.);r=vec4(q*min(is,2.2),1.);if(is<.012)gl_Position=vec4(9.,9.,9.,1.);}`,
 'in mediump vec4 r;out mediump vec4 o;void main(){mediump vec2 d=gl_PointCoord-.5;o=vec4(r.rgb*smoothstep(.25,.026,dot(d,d)),1.);}');
/* the same surface as a plain mesh, depth only: hills and letters hide what is behind them */
const ORT=kur(BOY+`layout(location=0)in vec2 a;uniform mat4 gp;void main(){vec2 p=a*2.-1.,d=p-gr.xy;float h=boy(texture(A0,a));if(mo>0.)h=mix(h,texture(B0,a).r*yk.y,gecis(p));h=h*ge+min(0.,texture(su,a).r);float k=gr.z*exp(-dot(d,d)/.022);gl_Position=gp*vec4(p.x,h-k*.26-.005,p.y,1.);}`,'out mediump vec4 o;void main(){o=vec4(0.);}');
/* the waves: height, speed, foam on a small grid, and in the last channel the shadows and lamps of what lives on the land. second picture: the slope of the water */
const SU=kur(TAM,`in vec2 u;uniform sampler2D su;uniform float px,it,son;uniform vec4 yol,dm[6],gol[12];layout(location=0)out vec4 o;layout(location=1)out vec4 g;
void main(){vec2 p=u*2.-1.;vec4 c=texture(su,u);float E=texture(su,u+vec2(px,0)).r,W=texture(su,u-vec2(px,0)).r,S=texture(su,u+vec2(0,px)).r,K=texture(su,u-vec2(0,px)).r,a=(E+W+S+K)*.25,v=(c.g+(a-c.r)*.95)*.9915,h=mix(c.r,a,.02);
 if(it>0.){vec2 d=yol.zw-yol.xy;float m=length(p-yol.xy-d*clamp(dot(p-yol.xy,d)/max(dot(d,d),1e-7),0.,1.));v-=it*exp(-m*m*900.);}for(int i=0;i<6;i++)if(dm[i].w>0.){float q=length(p-dm[i].xy)/dm[i].w;h+=dm[i].z*exp(-q*q);}
 float k=smoothstep(1.,.88,max(abs(p.x),abs(p.y))),l=1.;v*=k;if(son>0.)for(int i=0;i<12;i++)if(gol[i].z>0.){vec2 d=p-gol[i].xy;l*=1.-gol[i].w*exp(-dot(d,d)/(gol[i].z*gol[i].z));}
 o=vec4((h+v)*mix(.9,1.,k),v,max(c.b*.976,clamp(abs(v)*95.-.16,0.,1.)*k),l);g=vec4(vec2(E-W,S-K)*.25/px,0.,1.);}`);
/* small things living on the land, made of points too. on phones one pass of solid dots, elsewhere a finer second coat */
const FIG=kur(`layout(location=0)in vec4 a;layout(location=1)in vec3 n;uniform mat4 gp,baz;uniform vec3 goz,hal;uniform float dpr,t,dolgu;out mediump vec4 r;float h1(float n){return fract(sin(n*12.71)*437.585);}
const vec3 K[13]=vec3[13](vec3(.74,.80,1.),vec3(1.,.80,.22),vec3(.95,.54,.26),vec3(1.,.70,.42),vec3(1.,.96,.86),vec3(1.,.26,.20),vec3(.30,.86,1.),vec3(1.,.55,.16),vec3(.66,.76,.98),vec3(.66,.86,.42),vec3(.90,.95,1.),vec3(1.,.52,.20),vec3(.20,1.,.48));
void main(){vec3 v=a.xyz;int j=int(a.w+.5);if(j==7)v.y-=h1(a.x*110.+a.z*710.)*.05*(.5+.5*sin(t*40.+h1(a.x*370.)*20.));vec4 w=baz*vec4(v,1.);if(hal.y>.001){float b=h1(a.x*37.+a.y*91.),c=h1(a.z*53.+a.y*17.),g=h1(a.x*11.+a.z*71.);w.xyz+=hal.y*vec3(cos(b*40.),abs(sin(c*30.))*1.2,sin(b*40.))*(.05+.32*g);}
 bool dz=dot(n,n)<.1;vec3 N=dz?vec3(0.,1.,0.):normalize(mat3(baz)*n),B=normalize(goz-w.xyz);float on=dot(N,B);if(dolgu>0.)w.xyz-=B*.0018;vec4 q=gp*w;gl_Position=q;
 float is=dz?1.:.34+.80*max(0.,dot(N,vec3(-.52,.62,-.587)))+.34*max(0.,dot(N,vec3(.35,.45,.8)))+.45*pow(1.-max(on,0.),3.);if(j==1||j==5||j==12)is=max(is,1.35);if(!dz&&on<-.02&&hal.y<.06)gl_Position=vec4(9.,9.,9.,1.);
 /* the filling: the same shaded colour, darker and wider, so the skin has no holes */
 if(dolgu>0.){gl_PointSize=clamp(dpr*hal.x*1.25/max(q.w,.2),2.,14.);r=vec4(K[j]*is*dolgu,1.);if(dz||hal.y>.06)gl_Position=vec4(9.,9.,9.,1.);return;}
 gl_PointSize=dpr*clamp(.92/max(q.w,.2),.85,2.2);r=vec4(K[j]*is,min(1.,hal.z)*(1.-hal.y)*(1.-hal.y));}`,
 'uniform float dolgu;in mediump vec4 r;out mediump vec4 o;void main(){mediump float m=length(gl_PointCoord-.5);if(dolgu>0.){if(m>.5)discard;o=vec4(r.rgb,1.);return;}mediump float al=smoothstep(.5,.3,m);if(al<.3)discard;o=vec4(r.rgb,al*r.a);}');
/* the sky: smooth colours and clouds from a small picture (some phones cannot do the noise in the shader without seams), a grain against stripes */
const GOK=kur('layout(location=0)in vec2 a;uniform vec2 boy;uniform float uf;out vec2 q;void main(){q=vec2(a.x*boy.x/boy.y*.5,a.y*.5+.5-uf);gl_Position=vec4(a,0.,1.);}',`in vec2 q;uniform sampler2D bul;uniform float t,yon;uniform vec3 ton;uniform vec4 ay,kayan;uniform float evre;out vec4 o;
void main(){float y=q.y;vec2 g=vec2(q.x-yon*1.1,y);vec3 c=mix(vec3(.034,.040,.105),vec3(.058,.036,.125),smoothstep(-.1,.6,y));c+=vec3(.20,.09,.27)*exp(-abs(y)*4.2)*.72+vec3(.36,.16,.13)*exp(-abs(y)*13.)*.42;
 c+=vec3(.10,.11,.32)*smoothstep(.40,.85,texture(bul,g*.24+vec2(t*.0012,0.)).r)*.75+vec3(.22,.07,.21)*smoothstep(.46,.88,texture(bul,g*.38+.37).g)*.5;
 c*=mix(.62,1.,smoothstep(-.35,.06,y));c+=ton*.045*(1.-smoothstep(0.,.9,abs(y)));
 /* tonight's moon: ay = place, radius, light. evre 0 new, .5 full; the lit side is worked out on a ball */
 if(ay.w>.003){vec2 m=(vec2(q.x-yon*1.1,q.y)-ay.xy)/ay.z;float r2=dot(m,m);c+=vec3(.42,.40,.62)*ay.w*(.10+.34*(.5-.5*cos(evre*6.28318)))*exp(-r2*.16);
  if(r2<1.15){vec3 n=vec3(m,sqrt(max(0.,1.-r2)));float a=evre*6.28318,l=smoothstep(-.06,.22,dot(n,vec3(sin(a),0.,-cos(a)))),y=texture(bul,m*.16+.31).r*.65+texture(bul,m*.47+.7).g*.35;
   vec3 k=mix(vec3(.075,.07,.13),vec3(.98,.94,.86)*(.62+.5*smoothstep(.36,.62,y)),l);c=mix(c,k,ay.w*smoothstep(1.05,.93,sqrt(r2)));}}
 /* a falling star now and then: kayan = head, length along its path, light */
 if(kayan.w>.003){vec2 d=q-kayan.xy;const vec2 y=vec2(.857,.515);float u=dot(d,y),v=dot(d,vec2(-y.y,y.x));if(u>-.01&&u<kayan.z)c+=vec3(.85,.90,1.)*kayan.w*exp(-v*v*4.5e6*(.12+u/kayan.z))*pow(1.-max(u,0.)/kayan.z,2.);}
 o=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.0085,1.);}`);
const YIL=kur(`layout(location=0)in vec4 a;uniform vec2 boy;uniform float t,yon,uf,ka,dpr;out mediump float r;void main(){float x=mod(a.x-yon*1.1+2.5,5.)-2.5;gl_Position=vec4(x*boy.y/boy.x*2.,(a.y+uf)*2.-1.,0.,1.);gl_PointSize=dpr*(1.1+1.5*a.z);r=(.35+.65*a.z)*(.62+.38*sin(t*(.8+a.w)+a.w*40.))*(1.-ka)*smoothstep(-.02,.08,a.y);}`,'in mediump float r;out mediump vec4 o;void main(){mediump vec2 d=gl_PointCoord-.5;o=vec4(vec3(.86,.90,1.)*r*smoothstep(.25,.02,dot(d,d)),1.);}');
/* ---- buffers and textures */
const buf=v=>{const b=gl.createBuffer();if(v){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW)}return b},AD=tel?118000:520000,HA=tel?44000:170000,YN=900;
const uc=buf(new Float32Array([-1,-1,3,-1,-1,3])),fb=buf(),yb=buf(new Float32Array(Array.from({length:YN*4},(_,i)=>i%4===0?R()*5:i%4===1?R()*1.5:i%4===2?R()**3:R())));
/* the land points are kept in squares: PC x PC for the whole map, then PC x PC for the finer patch that follows the camera.
   inside a square they are shuffled evenly, so drawing only the first part of each still covers everything */
const PC=8,PK=Math.floor(AD/PC/PC/2),nb=(()=>{const v=new Uint16Array(PK*PC*PC*8),s=1.1/Math.sqrt(PK),a=0.7548776662,b=0.5698402910;let q=0;for(let g=0;g<2;g++)for(let c=0;c<PC*PC;c++){const e=R(),f=R();for(let i=0;i<PK;i++){v[q++]=(c%PC+(i*a+e+R()*s)%1)/PC*65535;v[q++]=((c/PC|0)+(i*b+f+R()*s)%1)/PC*65535;v[q++]=R()*65535;v[q++]=(g?.43+R()*.57:R()*.41)*65535}}return buf(v)})();
const CD=gl.getExtension('WEBGL_multi_draw'),bas=new Int32Array(PC*PC*2),kac=new Int32Array(PC*PC*2);
let hb=buf(new Uint16Array(HA*4)),hs=buf(new Uint16Array(HA*4)),ha=0,hsn=0;
const OG=tel?168:340,OS=(OG-1)**2*6,oi=gl.createBuffer(),ob=(()=>{const v=new Uint16Array(OG*OG*2),x=new Uint32Array(OS);let q=0;for(let j=0;j<OG;j++)for(let i=0;i<OG;i++){v[(j*OG+i)*2]=i/(OG-1)*65535;v[(j*OG+i)*2+1]=j/(OG-1)*65535;if(i<OG-1&&j<OG-1){const a=j*OG+i;x.set([a,a+1,a+OG,a+1,a+OG+1,a+OG],q);q+=6}}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,oi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,x,gl.STATIC_DRAW);return buf(v)})();
gl.enableVertexAttribArray(0);const bag=(b,n,t=gl.FLOAT,z=false)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(0,n,t,z,0,0)};
gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
const doku=(w,f,sar)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,x);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,sar||gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,sar||gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.texStorage2D(gl.TEXTURE_2D,1,f,w,w);return x},tak=(i,x)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x)};
let TA=[0,1].map(()=>doku(N,gl.RGBA16F)),TB=[0,1].map(()=>doku(N,gl.RGBA16F));
const SN=tel?160:256,su=[0,1].map(()=>{const x=doku(SN,gl.RGBA16F),g=doku(SN,gl.RGBA16F),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,g,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);gl.clearBufferfv(gl.COLOR,0,[0,0,0,1]);gl.clearBufferfv(gl.COLOR,1,[0,0,0,1]);return{x,g,f}});gl.bindFramebuffer(gl.FRAMEBUFFER,null);
/* clouds: two layers of soft noise that repeat without a seam */
const bul=(()=>{const n=128,v=new Uint8Array(n*n*2),kat=(p,T)=>(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g),h=(i,j)=>T[((j%p+p)%p)*p+(i%p+p)%p];return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b};for(let c=0;c<2;c++){const K=[4,8,16,32].map(p=>kat(p,Float32Array.from({length:p*p},R)));for(let j=0;j<n;j++)for(let i=0;i<n;i++){let t=0,g=.53;[4,8,16,32].forEach((p,q)=>{t+=g*K[q](i/n*p,j/n*p);g*=.5});v[(j*n+i)*2+c]=kis(0,255,t*255)}}const x=doku(n,gl.RG8,gl.REPEAT);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,n,n,gl.RG,gl.UNSIGNED_BYTE,v);return x})();
/* ---- the place on screen (A) and the one it is turning into (B) */
let A=null,B=null,si=0,HB=new Float32Array(64);const mk=[0,0];
const bil=(D,n,x,z)=>{const u=kis(0,n-1.001,(x*.5+.5)*n-.5),v=kis(0,n-1.001,(z*.5+.5)*n-.5),i=u|0,j=v|0,f=u-i,g=v-j,q=j*n+i;return(D[q]*(1-f)+D[q+1]*f)*(1-g)+(D[q+n]*(1-f)+D[q+n+1]*f)*g};
const gecis=(x,z)=>{const s=kis(0,1,o.mo*3.2-.1+.1*Math.sin(x*9+z*7)-Math.hypot(x-mk[0],z-mk[1])*.95);return s*s*(3-2*s)};
/* the same height the shader sees */
const yuk=(x,z)=>{if(!A)return 0;const q=kis(0,N-1,(z*.5+.5)*N-.5|0)*N+kis(0,N-1,(x*.5+.5)*N-.5|0),h=HB[A.Ni[q]*4];let y=bil(A.H,N,x,z)*A.yk;if(o.mo>0){const f=gecis(x,z);y=y*(1-f)+bil(B.H,N,x,z)*B.yk*f}else if(h>.001&&A.Nb[q]>0)y+=bil(A.Nb,N,x,z)*(h+A.Yt[q]*A.yk*kis(0,1,h/.03));return y*o.ge};
/* the lie of the land, without its small bumps */
const alcak=(x,z)=>{if(!A)return 0;let y=bil(A.D,160,x,z)*A.yk;if(o.mo>0){const f=gecis(x,z);y=y*(1-f)+bil(B.D,160,x,z)*B.yk*f}return y*o.ge};
/* ---- the worker. one request at a time comes back as a promise */
const isci=new Worker(LISCI),BK={};let no=0,bozuk=null;isci.onmessage=e=>{const b=BK[e.data.no];delete BK[e.data.no];e.data.hata?b?.[1](Error(e.data.hata)):b?.[0](e.data.r)};isci.onerror=e=>{bozuk=Error(e.message||'isci.js');for(const k in BK){BK[k][1](bozuk);delete BK[k]}};
/* uploads are cut into strips, one per frame, so a new place never costs a frame */
const SIRA=[];
const yukle=(r,hemen)=>new Promise(bitti=>{B=r;const n=hemen?1:10,s=N/n;for(let i=0;i<n;i++)SIRA.push(()=>[r.T0,r.T1].forEach((T,k)=>{tak(7,TB[k]);gl.texSubImage2D(gl.TEXTURE_2D,0,0,i*s,N,s,gl.RGBA,gl.HALF_FLOAT,T,i*s*N*4)}));SIRA.push(()=>{gl.bindBuffer(gl.ARRAY_BUFFER,hs);gl.bufferSubData(gl.ARRAY_BUFFER,0,r.P);hsn=r.n;r.T0=r.T1=r.P=null;bitti()});if(hemen)while(SIRA.length)SIRA.shift()()});
/* B becomes the place on screen */
const degis=()=>{[TA,TB]=[TB,TA];[hb,hs]=[hs,hb];ha=hsn;A=B;B=null;o.mo=0;o.hazir=true};
/* ---- camera */
const cap=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},ic=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
let GP=new Float32Array(16),goz=[0,1,1],yn=[],FX=1,FY=1,KY=0,W=1,H=1,O=1;
const kam=s=>{const cp=Math.cos(s.ey),sp=Math.sin(s.ey),hy=alcak(s.x,s.z)+s.dy;goz=[s.x+s.d*Math.sin(s.yo)*cp,hy+s.d*sp,s.z+s.d*Math.cos(s.yo)*cp];goz[1]=Math.max(goz[1],yuk(goz[0],goz[2])+.045);
 const f=nrm([s.x-goz[0],hy-goz[1],s.z-goz[2]]),r=nrm(cap(f,[0,1,0])),u=cap(r,f);yn=[r,u,f];FY=1/Math.tan(W<H?.62:.46);FX=FY*H/W;KY=s.ky||0;const n=.02,F=9,A=(F+n)/(n-F),B=2*F*n/(n-F),v=[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-ic(r,goz),-ic(u,goz),ic(f,goz),1],p=[FX,0,0,0,0,FY,0,0,0,-KY,A,-1,0,0,B,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++){let t=0;for(let q=0;q<4;q++)t+=p[q*4+j]*v[i*4+q];GP[i*4+j]=t}};
/* which squares of points can be on screen. a box counts as hidden when all its corners are beyond the same edge */
const kutuda=(x0,x1,z0,z1,a,u)=>{let k=31;for(let i=0;i<8;i++){const x=i&1?x1:x0,y=i&2?u:a,z=i&4?z1:z0,X=GP[0]*x+GP[4]*y+GP[8]*z+GP[12],Y=GP[1]*x+GP[5]*y+GP[9]*z+GP[13],w=GP[3]*x+GP[7]*y+GP[11]*z+GP[15];k&=(X<-w?1:0)|(X>w?2:0)|(Y<-w?4:0)|(Y>w?8:0)|(w<.01?16:0);if(!k)return true}return false};
const kareler=(hx,hz,pen,pay,pay2,kd)=>{const e=.03+kd*.3,a=-.06-kd*.3,u=(Math.max(A.yk,B?B.yk:0)*o.ge+.08)+kd*.8,D=[];let n=0;for(let c=0;c<PC*PC;c++){const i=c%PC,j=c/PC|0,x=i/PC*2-1,z=j/PC*2-1;if(kutuda(x-e,x+2/PC+e,z-e,z+2/PC+e,a,u)){bas[n]=c*PK;kac[n++]=PK*pay}}
 const ara=(q,h)=>{q=q/PC-.5-h/pen;q-=Math.floor(q);q-=.5;const s=1/PC;return q+s>.5?[[h+q*pen,h+.5*pen],[h-.5*pen,h+(q+s-1)*pen]]:[[h+q*pen,h+(q+s)*pen]]},en=(a,h)=>Math.max(a[0]-h,h-a[1],0);
 for(let i=0;i<PC;i++)D.push(ara(i,hx));for(let j=0;j<PC;j++){const Z=ara(j,hz);for(let i=0;i<PC;i++)if(D[i].some(X=>X[1]>-1&&X[0]<1&&Z.some(z=>z[1]>-1&&z[0]<1&&Math.hypot(en(X,hx),en(z,hz))<pen*.5&&kutuda(X[0]-e,X[1]+e,z[0]-e,z[1]+e,a,u)))){bas[n]=(PC*PC+j*PC+i)*PK;kac[n++]=PK*pay2}}return n};
/* world to css pixels */
const iz=(x,y,z)=>{const w=GP[3]*x+GP[7]*y+GP[11]*z+GP[15];return[((GP[0]*x+GP[4]*y+GP[8]*z+GP[12])/w*.5+.5)*W,(.5-(GP[1]*x+GP[5]*y+GP[9]*z+GP[13])/w*.5)*H,w]};
/* where a screen point meets the ground. null for sky */
const vur=(X,Y)=>{if(!yn.length||!A)return null;const a=(X/W*2-1)/FX,b=(1-Y/H*2-KY)/FY,d=nrm([0,1,2].map(i=>yn[2][i]+yn[0][i]*a+yn[1][i]*b)),alt=q=>goz[1]+d[1]*q<yuk(goz[0]+d[0]*q,goz[2]+d[2]*q);let m=0;for(let i=0,s=.012;i<170;i++){m+=s;s*=1.022;const x=goz[0]+d[0]*m,z=goz[2]+d[2]*m;if(Math.abs(x)>1||Math.abs(z)>1){if(m>4)return null;continue}if(alt(m)){let a=m-s,b=m;for(let q=0;q<7;q++){const c=(a+b)/2;alt(c)?b=c:a=c}return[goz[0]+d[0]*b,goz[2]+d[2]*b]}}return null};
/* ---- figures: name -> list of [x,y,z,colour,normal] */
const SEK={};
const sekiller=(D,sk)=>{const A=[];let n=0;for(const k in D){SEK[k]=[n,D[k].length,(k[0]==='P'?17:k[0]==='Y'?26:k==='TA'?14:k==='KU'?52:k==='RO'?4.5:20)/Math.sqrt(sk||1)];n+=D[k].length;for(const p of D[k])A.push(...p)}gl.bindBuffer(gl.ARRAY_BUFFER,fb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.STATIC_DRAW)};
const DM=[],BOS=new Float32Array(24),D6=new Float32Array(24),G12=new Float32Array(48),BAZ=new Float32Array(16),HAL=new Float32Array(3),BOYUT=new Float32Array(2),YK=new Float32Array(2);BAZ[15]=1;let ac=0,ex=null;
const gokCiz=(t,uf,yon,ton,ka)=>{BOYUT[0]=tuv.width;BOYUT[1]=tuv.height;tak(6,bul);bag(uc,2);GOK.ver({bul:6,boy:BOYUT,t,uf,yon,ton,ay:o.ay,evre:o.evre,kayan:o.kayan});gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);if(ka<.98&&uf<1.1){bag(yb,4);YIL.ver({boy:BOYUT,t,yon,uf,ka,dpr:O});gl.drawArrays(gl.POINTS,0,YN)}};
/* yo0: the first view's heading, the sky turns from there */
const o={yo0:0,ay:[0,0,.03,0],evre:((Date.now()/864e5-10962.7597)/29.530588853%1+1)%1,kayan:[0,0,.1,0],tel,vur,iz,yuk,alcak,yukle,degis,sekiller,N,ge:0,mo:0,mk,pay:1,hazir:false,girdap:[0,0,0,0],alan:[0,0,1,0],alan2:[0,0,0],get goz(){return goz},get yonler(){return yn},get ad(){return A?.k},get O(){return O},
 iste:q=>new Promise((r,x)=>{if(bozuk)return x(bozuk);BK[++no]=[r,x];isci.postMessage({...q,no,ha:HA})}),
 /* height of the land alone, 0..1 */
 oran:(x,z)=>{const P=B||A;return P?P.H[kis(0,N-1,(z*.5+.5)*N|0)*N+kis(0,N-1,(x*.5+.5)*N|0)]:0},
 metre:y=>A.k.az+y/A.yk*(A.k.cok-A.k.az),
 dalga(x,z,g=1){DM.length<60&&DM.push([x,z,-.05*g,.03+.022*Math.min(g,3)])},
 boyut(kat){W=innerWidth;H=tuv.clientHeight||innerHeight;const k=Math.min(devicePixelRatio||1,kat);if(k===O&&tuv.width===Math.round(W*k)&&tuv.height===Math.round(H*k))return;O=k;tuv.width=Math.round(W*O);tuv.height=Math.round(H*O)},
 /* s camera, e: hed (pointer on the ground or null), ka map look, isik, ton, harf, fig, ucus */
 ciz(t,d,s,e){SIRA.shift()?.();/* no land yet: the same sky, so the page never starts black */if(!o.hazir){if(s.ey){gl.viewport(0,0,tuv.width,tuv.height);gokCiz(t,Math.min(.93,.5+.5*(Math.tan(s.ey)/Math.tan(W<H?.62:.46)+(s.ky||0))),0,e.ton,0)}return}HB=e.harf;kam(s);t%=900;gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
  /* waves run in fixed steps so they look the same at any frame rate */
  ac=Math.min(ac+d,.034);let n=Math.floor(ac*120);ac-=n/120;const h=e.hed||ex,hiz=ex&&e.hed?Math.hypot(h[0]-ex[0],h[1]-ex[1])/Math.max(d,.004):0;if(n){gl.viewport(0,0,SN,SN);bag(uc,2);D6.fill(0);DM.splice(0,6).forEach((q,i)=>D6.set(q,i*4));G12.fill(0);e.fig?.golge?.slice(0,12).forEach((q,i)=>G12.set(q,i*4));
   for(let i=0;i<n;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,su[1-si].f);tak(4,su[si].x);tak(5,null);SU.ver({su:4,px:1/SN,it:h&&hiz<9?Math.min(hiz*.0007,.0009):0,yol:h&&ex?[...ex,...h]:[9,9,9,9],dm:i?BOS:D6,gol:G12,son:i===n-1?1:0});gl.drawArrays(gl.TRIANGLES,0,3);si=1-si}ex=e.hed?[...e.hed]:null}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,tuv.width,tuv.height);TA.forEach((x,i)=>tak(i,x));TB.forEach((x,i)=>tak(2+i,x));tak(4,su[si].x);tak(5,su[si].g);
  const f=yn[2],uf=Math.min(.93+e.ka*2,.5+.5*kis(-3,3,-(f[1]/Math.max(.06,Math.hypot(f[0],f[2])))*FY+KY));YK[0]=A.yk;YK[1]=B?B.yk:0;gokCiz(t,uf,s.yo-o.yo0,e.ton,e.ka);
  const Y={A0:0,A1:1,B0:2,B1:3,su:4,sg:5,gp:GP,t,ka:e.ka,dpr:O,yk:YK,mk,mo:o.mo,ge:o.ge,isik:e.isik,uzak:s.d,ton:e.ton,harf:HB,gr:o.girdap,al:o.alan,al2:o.alan2,tar:e.tar||[1,0,9,0],ucus:e.ucus||0,ek:0,pen:kis(.5,1.9,s.d*1.35),hed:[s.x+(goz[0]-s.x)*.42*(1-e.ka),s.z+(goz[2]-s.z)*.42*(1-e.ka),0]};
  gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);if(!(e.ucus>.02)){gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.colorMask(false,false,false,false);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.2,3);bag(ob,2,gl.UNSIGNED_SHORT,true);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,oi);ORT.ver(Y);gl.drawElements(gl.TRIANGLES,OS,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);gl.colorMask(true,true,true,true)}gl.depthMask(false);
  bag(nb,4,gl.UNSIGNED_SHORT,true);YER.ver(Y);{const n=kareler(Y.hed[0],Y.hed[1],Y.pen,o.pay*.84,Math.min(1,o.pay*1.16),e.ucus||o.girdap[2]>.001?1:0);CD?CD.multiDrawArraysWEBGL(gl.POINTS,bas,0,kac,0,n):bas.subarray(0,n).forEach((b,i)=>gl.drawArrays(gl.POINTS,b,kac[i]));o.kare=n}if(ha&&o.mo===0&&e.yazi){bag(hb,4,gl.UNSIGNED_SHORT,true);YER.ver({ek:.15});gl.drawArrays(gl.POINTS,0,ha*Math.min(1,o.pay*1.25)|0)}
  if(e.fig?.length){gl.bindBuffer(gl.ARRAY_BUFFER,fb);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,4,gl.FLOAT,false,28,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,16);FIG.ver({gp:GP,goz,dpr:O,t});const C=(g,dolgu)=>{const[a,n,y]=SEK[g.s],b=g.b;BAZ[0]=b[0][0];BAZ[1]=b[0][1];BAZ[2]=b[0][2];BAZ[4]=b[1][0];BAZ[5]=b[1][1];BAZ[6]=b[1][2];BAZ[8]=b[2][0];BAZ[9]=b[2][1];BAZ[10]=b[2][2];BAZ[12]=g.x;BAZ[13]=g.y;BAZ[14]=g.z;HAL[0]=y*Math.hypot(b[1][0],b[1][1],b[1][2]);HAL[1]=g.dag||0;HAL[2]=g.isik??1;FIG.ver({baz:BAZ,hal:HAL,dolgu});gl.drawArrays(gl.POINTS,a,n)};
   const tek=g=>tel&&!(g.dag>.06)&&(g.isik??1)>=.99;gl.disable(gl.BLEND);gl.depthMask(true);for(const g of e.fig)g.duz||(g.isik??1)<.6||g.dag>.06||C(g,tek(g)?.92:.62);gl.enable(gl.BLEND);gl.depthRange(0,.99994);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);for(const g of e.fig)g.duz||tek(g)||C(g,0);gl.depthMask(false);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);for(const g of e.fig)g.duz&&C(g,0);gl.blendFunc(gl.ONE,gl.ONE);gl.depthRange(0,1);gl.disableVertexAttribArray(1)}}};
/* the graphics card can be taken away (another app, a long pause): the page starts again when it comes back */
const birak=()=>{o.hazir=false;o.kayip=true;o.duz?.()};let bz=0;
tuv.addEventListener('webglcontextlost',e=>{e.preventDefault();o.hazir=false;clearTimeout(bz);bz=setTimeout(birak,4000)});tuv.addEventListener('webglcontextrestored',()=>{clearTimeout(bz);let s=0;try{s=+sessionStorage.kayip||0;sessionStorage.kayip=Date.now()}catch{}Date.now()-s>6e4?location.reload():birak()});return o}
