/* A real place as a point cloud that behaves like water. The name is part of the land: its letters are raised in the same height map,
   so contour lines, waves and light all go around them. sahne.js drives this. */
function Lidar(tuv){
const tel=innerWidth<760||matchMedia('(pointer:coarse)').matches,gl=tuv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl||!gl.getExtension('EXT_color_buffer_float'))return null;
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),N=640,R=Math.random;
const kur=(v,f)=>{const p=gl.createProgram();for(const[t,k]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(t);gl.shaderSource(s,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;'+k);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}gl.linkProgram(p);const U={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const u=gl.getActiveUniform(p,i),y=gl.getUniformLocation(p,u.name);U[u.name.replace('[0]','')]=v=>{const a=typeof v==='number'?[v]:v;u.type===gl.SAMPLER_2D||u.type===gl.INT?gl.uniform1i(y,v):u.type===gl.FLOAT_MAT4?gl.uniformMatrix4fv(y,false,a):gl['uniform'+(u.type===gl.FLOAT?1:u.type===gl.FLOAT_VEC2?2:u.type===gl.FLOAT_VEC3?3:4)+'fv'](y,a)}}return{ver(o){gl.useProgram(p);for(const k in o)U[k]?.(o[k])}}};
const TAM='layout(location=0)in vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
/* world: x east, z south, both -1..1 over the map. y is up.
   yer: r land, g how far a letter's flat top is above (or cut into) it, b letter profile, a letter number. katman: g sea, a the field around the name */
const BOY=`uniform sampler2D yer,su;uniform float yk,ge;uniform vec4 harf[16],gr;float boy(vec4 y){float H=harf[int(y.a+.5)].x;return(y.r*yk+y.b*(H+y.g*yk*smoothstep(0.,.03,H)))*ge;}float yuk(vec2 u){return boy(texture(yer,u));}
`;
const YER=kur(BOY+`layout(location=0)in vec4 a;uniform sampler2D katman;uniform mat4 gp;uniform vec3 hed;uniform float t,ka,dpr,isik,uzak,pen,ucus,ek;uniform vec3 ton;uniform vec4 tar,gol[12];out vec4 r;
vec3 ren(float x){vec3 a=mix(vec3(.20,.20,.86),vec3(.10,.70,.95),smoothstep(0.,.28,x));a=mix(a,vec3(1.,.77,.24),smoothstep(.30,.62,x));return mix(a,vec3(1.,.38,.24),smoothstep(.66,1.,x));}
void main(){bool ic=a.w>.42;vec2 p=a.xy*2.-1.;if(ic)p=hed.xy+(fract(p*.5-hed.xy/pen)-.5)*pen;float kn=smoothstep(1.,.78,max(abs(p.x),abs(p.y)));if(ic)kn*=smoothstep(1.,.35,length(p-hed.xy)/pen*2.);
 vec2 u=p*.5+.5;vec4 y=texture(yer,u),w=texture(su,u);vec4 kt=texture(katman,u);vec4 H=harf[int(y.a+.5)];const vec2 e=vec2(1./320.,0.);float y0=boy(y);
 vec2 dy=vec2(yuk(u+e.xy)-yuk(u-e.xy),yuk(u+e.yx)-yuk(u-e.yx))*80.,dw=vec2(texture(su,u+e.xy).r-texture(su,u-e.xy).r,texture(su,u+e.yx).r-texture(su,u-e.yx).r)*80.;
 float sh=max(0.,dot(normalize(vec3(-(dy.x+dw.x*1.5),1.,-(dy.y+dw.y*1.5))),vec3(-.52,.62,-.587)));
 float lm=smoothstep(.12,.7,y.b)*smoothstep(.004,.03,H.x),h=y0+w.r+w.b*pow(a.z,8.)*.17;p-=dw*.018;
 vec2 d=p-gr.xy;float k=gr.z*exp(-dot(d,d)/.022),an=k*(2.+gr.w),c=cos(an),s=sin(an);p=gr.xy+mat2(c,s,-s,c)*d*(1.-k*.22);h-=k*.26*(1.-.35*a.z)-k*a.z*a.z*a.z*.07;
 h+=ucus*(.05+a.z*.75)*(.55+.45*sin(t*1.3+a.w*40.));p+=ucus*.05*vec2(sin(t*.9+a.w*90.),cos(t*.7+a.w*70.));
 float es=y.r,ko=smoothstep(.70-.08*ka,1.,abs(fract((es+y.b*H.x*2.5)*mix(15.,24.,ka))-.5)*2.);
 float tq=dot(p-hed.xy,tar.xy)-tar.z,ti=tar.w*(exp(-tq*tq*2600.)*1.7+smoothstep(-.55,0.,tq)*step(tq,0.)*(.18+ko*.75));h+=tar.w*exp(-tq*tq*1500.)*a.z*.016;float is=ti+.13+sh*sh*1.45+.12*ka+ko*(.26+.75*ka)+w.b*.95+k*.9;vec3 q=ren(clamp(es*.9,0.,1.));
 q=mix(q,vec3(.16,.38,1.)*(1.+.5*sin(t*2.+p.x*260.+p.y*190.)),kt.g*.85);
 q=mix(q,vec3(.42,.30,1.),clamp(-w.r*16.,0.,.75));q=mix(q,vec3(.72,.97,1.),clamp(w.b*.65+w.r*10.+k*.4,0.,.85));q=mix(q,vec3(.75,.98,1.),clamp(ti*.45,0.,.7));is*=mix(1.,.66,kt.a*(1.-lm)*smoothstep(0.,.03,H.x));if(ek>0.)is*=smoothstep(.002,.02,H.x);
 q=mix(q,mix(vec3(.96,.97,1.),vec3(1.,.77,.24),H.y),lm*.92);is+=lm*(.20+.85*sh+H.y*.35);q=mix(q,ton*dot(q,vec3(.5)),.5*step(.001,dot(ton,ton))*(1.-ka*.4));
 vec4 g=gp*vec4(p.x,h,p.y,1.);gl_Position=g;float uz=g.w,si=exp(-max(0.,uz-uzak*1.2)*.8);for(int i=0;i<12;i++){vec2 o=p-gol[i].xy;is*=1.-gol[i].w*exp(-dot(o,o)/(gol[i].z*gol[i].z+1e-6));}is*=kn*isik*si*(.66+.45*a.z)*step(max(abs(p.x),abs(p.y)),1.02);
 gl_PointSize=clamp(dpr*(ek+(ic?1.5:1.8))*(.62+.34*min(is,1.6))/max(uz,.12)*.95,1.,dpr*5.);r=vec4(q,min(is,2.2));if(is<.012)gl_Position=vec4(9.);}`,
 'in vec4 r;out vec4 o;void main(){o=vec4(r.rgb*r.a*smoothstep(.5,.16,length(gl_PointCoord-.5)),1.);}');
/* the same surface as a plain mesh, depth only: hills and letters hide what is behind them */
const ORT=kur(BOY+`layout(location=0)in vec2 a;uniform mat4 gp;void main(){vec2 p=a*2.-1.,d=p-gr.xy;float h=yuk(a)+min(0.,texture(su,a).r),k=gr.z*exp(-dot(d,d)/.022);gl_Position=gp*vec4(p.x,h-k*.26-.005,p.y,1.);}`,'out vec4 o;void main(){o=vec4(0.);}');
/* the waves: height, speed, foam on a small grid. the pointer pushes a trough through it */
const SU=kur(TAM,`in vec2 u;uniform sampler2D su;uniform float px,it;uniform vec4 yol,dm[6];out vec4 o;
void main(){vec2 p=u*2.-1.;vec4 c=texture(su,u);float a=(texture(su,u+vec2(px,0)).r+texture(su,u-vec2(px,0)).r+texture(su,u+vec2(0,px)).r+texture(su,u-vec2(0,px)).r)*.25,v=(c.g+(a-c.r)*.95)*.9915,h=mix(c.r,a,.02);
 vec2 d=yol.zw-yol.xy;float m=length(p-yol.xy-d*clamp(dot(p-yol.xy,d)/max(dot(d,d),1e-7),0.,1.));v-=it*exp(-m*m*900.);for(int i=0;i<6;i++){float q=length(p-dm[i].xy)/max(dm[i].w,.001);h+=dm[i].z*exp(-q*q);}
 float k=smoothstep(1.,.88,max(abs(p.x),abs(p.y)));v*=k;o=vec4((h+v)*mix(.9,1.,k),v,max(c.b*.976,clamp(abs(v)*95.-.16,0.,1.)*k),1.);}`);
/* small things living on the land, made of points too */
const FIG=kur(`layout(location=0)in vec4 a;layout(location=1)in vec3 n;uniform mat4 gp,baz;uniform vec3 goz,hal;uniform float dpr,t,dolgu;out vec4 r;float h1(float n){return fract(sin(n*127.1)*43758.5453);}
const vec3 K[13]=vec3[13](vec3(.74,.80,1.),vec3(1.,.80,.22),vec3(.95,.54,.26),vec3(1.,.70,.42),vec3(1.,.96,.86),vec3(1.,.26,.20),vec3(.30,.86,1.),vec3(1.,.55,.16),vec3(.66,.76,.98),vec3(.66,.86,.42),vec3(.90,.95,1.),vec3(1.,.52,.20),vec3(.20,1.,.48));
void main(){float b=h1(a.x*37.+a.y*91.),c=h1(a.z*53.+a.y*17.),g=h1(a.x*11.+a.z*71.);vec3 v=a.xyz;int j=int(a.w+.5);if(j==7)v.y-=g*.05*(.5+.5*sin(t*40.+b*20.));vec4 w=baz*vec4(v,1.);w.xyz+=hal.y*vec3(cos(b*40.),abs(sin(c*30.))*1.2,sin(b*40.))*(.05+.32*g);
 bool dz=dot(n,n)<.1;vec3 N=dz?vec3(0.,1.,0.):normalize(mat3(baz)*n),B=normalize(goz-w.xyz);float on=dot(N,B);if(dolgu>0.)w.xyz-=B*.0018;vec4 q=gp*w;gl_Position=q;
 float is=dz?1.:.34+.80*max(0.,dot(N,vec3(-.52,.62,-.587)))+.34*max(0.,dot(N,vec3(.35,.45,.8)))+.45*pow(1.-max(on,0.),3.);if(j==1||j==5||j==12)is=max(is,1.35);if(!dz&&on<-.02&&hal.y<.06)gl_Position=vec4(9.);
 /* the filling: the same shaded colour, darker and wider, so the skin has no holes */
 if(dolgu>0.){gl_PointSize=clamp(dpr*hal.x*1.25/max(q.w,.2),2.,11.);r=vec4(K[j]*is*.62,1.);if(dz||hal.y>.06)gl_Position=vec4(9.);return;}
 gl_PointSize=dpr*clamp(.92/max(q.w,.2),.85,2.2);r=vec4(K[j]*is,min(1.,hal.z)*(1.-hal.y)*(1.-hal.y));}`,
 'uniform float dolgu;in vec4 r;out vec4 o;void main(){float m=length(gl_PointCoord-.5);if(dolgu>0.){if(m>.5)discard;o=vec4(r.rgb,1.);return;}float al=smoothstep(.5,.3,m);if(al<.3)discard;o=vec4(r.rgb,al*r.a);}');
const GOK=kur(TAM,`uniform vec2 boy;uniform float t,uf,yon,ka;uniform vec3 ton;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float bu(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}
void main(){vec2 q=gl_FragCoord.xy/boy.y;q.x-=boy.x/boy.y*.5;float y=q.y-uf;vec2 g=vec2(q.x-yon*1.1,y);vec3 c=mix(vec3(.034,.040,.105),vec3(.058,.036,.125),smoothstep(-.1,.6,y));c+=vec3(.20,.09,.27)*exp(-abs(y)*4.2)*.72+vec3(.36,.16,.13)*exp(-abs(y)*13.)*.42;
 c+=vec3(.10,.11,.32)*smoothstep(.40,.85,bu(g*1.9+vec2(t*.01,0.)))*.75+vec3(.22,.07,.21)*smoothstep(.52,.9,bu(g*3.1+7.))*.5;vec2 s=g*58.,i=floor(s);float r=h(i);c+=step(.952,r)*smoothstep(-.02,.06,y)*smoothstep(.15,.0,length(fract(s)-.2-.6*vec2(h(i+7.),r)))*(.55+.4*sin(t*1.7+r*900.))*(1.-ka);
 c*=mix(.62,1.,smoothstep(-.35,.06,y));c+=ton*.045*(1.-smoothstep(0.,.9,abs(y)));o=vec4(c+(h(gl_FragCoord.xy)-.5)*.012,1.);}`);
/* ---- buffers and textures */
const uc=gl.createBuffer(),nb=gl.createBuffer(),hb=gl.createBuffer(),fb=gl.createBuffer(),AD=tel?140000:520000,HA=tel?52000:170000;gl.bindBuffer(gl.ARRAY_BUFFER,uc);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
{const v=new Uint16Array(AD*4),s=Math.ceil(Math.sqrt(AD));for(let i=0;i<AD;i++){v[i*4]=((i%s)+R())/s*65535;v[i*4+1]=((i/s|0)+R())/s*65535;v[i*4+2]=R()*65535;v[i*4+3]=R()*65535}gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW)}
const ob=gl.createBuffer(),oi=gl.createBuffer(),OG=tel?200:340,OS=(OG-1)**2*6;{const v=new Uint16Array(OG*OG*2),x=new Uint32Array(OS);let q=0;for(let j=0;j<OG;j++)for(let i=0;i<OG;i++){v[(j*OG+i)*2]=i/(OG-1)*65535;v[(j*OG+i)*2+1]=j/(OG-1)*65535;if(i<OG-1&&j<OG-1){const a=j*OG+i;x.set([a,a+1,a+OG,a+1,a+OG+1,a+OG],q);q+=6}}gl.bindBuffer(gl.ARRAY_BUFFER,ob);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,oi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,x,gl.STATIC_DRAW)}
gl.enableVertexAttribArray(0);const bag=(b,n,t=gl.FLOAT,z=false)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(0,n,t,z,0,0)};
const doku=i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return x};
const yerT=doku(0),katT=doku(1),SN=tel?160:256,su=[0,1].map(()=>{const x=doku(2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,SN,SN,0,gl.RGBA,gl.HALF_FLOAT,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return{x,f}});gl.bindFramebuffer(gl.FRAMEBUFFER,null);
let Ham=null,Hd=null,Dz=null,Nb=new Float32Array(N*N),Ni=new Uint8Array(N*N),Yt=new Float32Array(N*N),YK=.3,si=0,HB=new Float32Array(64),ha=0;
/* the same height the shader sees */
const yuk=(x,z)=>{const u=kis(0,N-1.001,(x*.5+.5)*N-.5),v=kis(0,N-1.001,(z*.5+.5)*N-.5),i=u|0,j=v|0,f=u-i,g=v-j,q=j*N+i,b=A=>(A[q]*(1-f)+A[q+1]*f)*(1-g)+(A[q+N]*(1-f)+A[q+N+1]*f)*g;const h=HB[Ni[q]*4];return(b(Hd)*YK+b(Nb)*(h+Yt[q]*YK*kis(0,1,h/.03)))*o.ge};
/* the lie of the land, without its small bumps */
const alcak=(x,z)=>Dz?Dz[kis(0,N-1,(z*.5+.5)*N|0)*N+kis(0,N-1,(x*.5+.5)*N|0)]*YK*o.ge:0;
const kutu=(A,r)=>{const B=new Float32Array(N*N),C=new Float32Array(N*N),g=(S,D,a,b)=>{for(let j=0;j<N;j++){let t=0;const q=i=>S[kis(0,N-1,i)*a+j*b];for(let i=-r;i<=r;i++)t+=q(i);for(let i=0;i<N;i++){D[i*a+j*b]=t/(2*r+1);t+=q(i+r+1)-q(i-r)}}};g(A,B,1,N);g(B,C,N,1);return C};
async function indir(k){const b=await createImageBitmap(await(await fetch(k.dosya)).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),c=new OffscreenCanvas(N,N*2).getContext('2d',{willReadFrequently:true});c.drawImage(b,0,0);const d=c.getImageData(0,0,N,N*2).data,h=new Float32Array(N*N),kt=new Uint8Array(N*N*4);
 for(let i=0;i<N*N;i++){h[i]=(d[i*4]*256+d[i*4+1])/65535;kt[i*4+1]=d[(i+N*N)*4+1]}return{k,h,kt,dz:kutu(kutu(h,13),9),yk:kis(.15,.50,(k.cok-k.az)/(k.km*500)*1.7)}}
/* the name goes where the land already suits it: an even slope that faces the viewer, nothing in front, something tall behind.
   g, h: size of the name, d: how far the camera stands. gives the centre, the direction to look from and the camera's pitch */
function yerBul(v,g,h,d){const at=(x,z)=>v.dz[kis(0,N-1,(z*.5+.5)*N|0)*N+kis(0,N-1,(x*.5+.5)*N|0)]*v.yk,U=[-1,-.67,-.33,0,.33,.67,1].map(q=>q*g/2),V=[-1,-.5,0,.5,1].map(q=>q*h/2),su=U.reduce((a,q)=>a+q*q,0)*5,sv=V.reduce((a,q)=>a+q*q,0)*7;let en=-1e9,S={x:0,z:0,yo:0,ey:.54};
 for(let i=0;i<24;i++){const yo=(i>12?i-24:i)*Math.PI/12,s=Math.sin(yo),c=Math.cos(yo);for(let cx=-.36;cx<.37;cx+=.09)for(let cz=-.36;cz<.37;cz+=.09){const X=(u,w)=>cx+c*u+s*w,Z=(u,w)=>cz-s*u+c*w;if([[-1,-1],[1,-1],[-1,1],[1,1]].some(([a,b])=>Math.abs(X(a*g/2,b*h/2))>.84||Math.abs(Z(a*g/2,b*h/2))>.84))continue;
  let m=0,bu=0,bv=0;const Y=[];for(const w of V)for(const u of U){const y=at(X(u,w),Z(u,w));Y.push([u,w,y]);m+=y;bu+=u*y;bv+=w*y}m/=35;bu/=su;bv/=sv;let r=0,su2=0;for(const[u,w,y]of Y){r+=(y-m-bu*u-bv*w)**2;if(y<=.002*v.yk)su2++}r=Math.sqrt(r/35);const eg=Math.atan(-bv),ey0=kis(.34,.66,.60-.75*eg);let o=1e9,ey=ey0;for(const ek of[0,.12,.24]){const e1=ey0+ek,G=[X(0,d*Math.cos(e1)),m+d*Math.sin(e1),Z(0,d*Math.cos(e1))],eski=o;o=ek*2.5;for(const u of[-.5,-.4,-.2,0,.2,.4,.5])for(const w of[-.5,-.25,0,.3,.55]){const x=X(u*g,w*h),z=Z(u*g,w*h),y=at(x,z)+.012,e=.045,nx=-(at(x+e,z)-at(x-e,z))/(2*e),nz=-(at(x,z+e)-at(x,z-e))/(2*e),bx=G[0]-x,by=G[1]-y,bz=G[2]-z;o+=Math.max(0,.50-(nx*bx+by+nz*bz)/Math.hypot(nx,1,nz)/Math.hypot(bx,by,bz))*6;for(let k=1;k<16;k++){const f=k/16;if(at(x+(G[0]-x)*f,z+(G[2]-z)*f)>y+(G[1]-y)*f){o++;break}}}if(o<eski)ey=e1;else o=eski}
  let ar=0;for(const u of[-.5,-.25,0,.25,.5])for(const w of[.15,.3,.45])ar=Math.max(ar,at(X(u*g*1.4,-h/2-w),Z(u*g*1.4,-h/2-w))-m);const p=-r*30-Math.abs(Math.atan(bu))*2.4+Math.min(eg,.5)*1.8-Math.max(0,-eg)*4-o*1.1+Math.min(ar,.32)*2.6-Math.hypot(cx,cz)*.35-su2*.01;if(p>en){en=p;S={x:cx,z:cz,yo,ey}}}}return S}
/* m: canvas (N x N) with the name drawn white where it should stand, no: letter number for a cell, ext: letter height.
   the land itself is not touched: only the letters get level tops, partly cut into the slope */
function yerles(v,m,no,ext){Ham=Hd=v.h;Dz=v.dz;YK=v.yk;o.k=v.k;const A=new Float32Array(N*N),kt=v.kt.slice();if(m){const d=m.getContext('2d').getImageData(0,0,N,N).data;for(let i=0;i<N*N;i++)A[i]=d[i*4+3]/255}
 const y=kutu(A,1),al=kutu(kutu(A,16),10),T=new Float32Array(N*N*4),hu=[];for(let i=0;i<N*N;i++){const a=kis(0,1,al[i]*4.2),f=a*a*(3-2*a),b=kis(0,1,(y[i]-.12)/.76);Yt[i]=b>0?kis(-.62*ext/YK,1.4*ext/YK,v.dz[i]-v.h[i]):0;Nb[i]=b*b*(3-2*b);Ni[i]=m?no(i%N,i/N|0):0;T[i*4]=Hd[i];T[i*4+1]=Yt[i];T[i*4+2]=Nb[i];T[i*4+3]=Ni[i];kt[i*4+3]=f*255;if(b>.02)hu.push(i)}
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,yerT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,N,N,0,gl.RGBA,gl.FLOAT,T);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,katT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,kt);
 /* extra points for the letters, thicker on their edges */
 ha=0;if(hu.length){const P=new Uint16Array(HA*4);while(ha<HA){const i=hu[R()*hu.length|0];if(Nb[i]>.95&&R()<.45)continue;P.set([((i%N)+R())/N*65535,((i/N|0)+R())/N*65535,R()*65535,0],ha++*4)}gl.bindBuffer(gl.ARRAY_BUFFER,hb);gl.bufferData(gl.ARRAY_BUFFER,P,gl.STATIC_DRAW)}o.hazir=true}
/* ---- camera */
const cap=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},ic=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
let GP=new Float32Array(16),goz=[0,1,1],yn=[],FX=1,FY=1,KY=0,W=1,H=1,O=1;
const kam=s=>{const cp=Math.cos(s.ey),sp=Math.sin(s.ey),hy=alcak(s.x,s.z)+s.dy;goz=[s.x+s.d*Math.sin(s.yo)*cp,hy+s.d*sp,s.z+s.d*Math.cos(s.yo)*cp];goz[1]=Math.max(goz[1],yuk(goz[0],goz[2])+.045);
 const f=nrm([s.x-goz[0],hy-goz[1],s.z-goz[2]]),r=nrm(cap(f,[0,1,0])),u=cap(r,f);yn=[r,u,f];FY=1/Math.tan(W<H?.62:.46);FX=FY*H/W;KY=s.ky||0;const n=.02,F=9,A=(F+n)/(n-F),B=2*F*n/(n-F),v=[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-ic(r,goz),-ic(u,goz),ic(f,goz),1],p=[FX,0,0,0,0,FY,0,0,0,-KY,A,-1,0,0,B,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++){let t=0;for(let q=0;q<4;q++)t+=p[q*4+j]*v[i*4+q];GP[i*4+j]=t}};
/* world to css pixels */
const iz=(x,y,z)=>{const w=GP[3]*x+GP[7]*y+GP[11]*z+GP[15];return[((GP[0]*x+GP[4]*y+GP[8]*z+GP[12])/w*.5+.5)*W,(.5-(GP[1]*x+GP[5]*y+GP[9]*z+GP[13])/w*.5)*H,w]};
/* where a screen point meets the ground. null for sky */
const vur=(X,Y)=>{if(!yn.length||!Hd)return null;const a=(X/W*2-1)/FX,b=(1-Y/H*2-KY)/FY,d=nrm([0,1,2].map(i=>yn[2][i]+yn[0][i]*a+yn[1][i]*b)),alt=q=>goz[1]+d[1]*q<yuk(goz[0]+d[0]*q,goz[2]+d[2]*q);let m=0;for(let i=0,s=.012;i<170;i++){m+=s;s*=1.022;const x=goz[0]+d[0]*m,z=goz[2]+d[2]*m;if(Math.abs(x)>1||Math.abs(z)>1){if(m>4)return null;continue}if(alt(m)){let a=m-s,b=m;for(let q=0;q<7;q++){const c=(a+b)/2;alt(c)?b=c:a=c}return[goz[0]+d[0]*b,goz[2]+d[2]*b]}}return null};
/* ---- figures: name -> list of [x,y,z,colour,normal] */
const SEK={};
const sekiller=D=>{const A=[];let n=0;for(const k in D){SEK[k]=[n,D[k].length,k[0]==='P'?17:k[0]==='Y'?26:k==='TA'?14:k==='KU'?52:k==='RO'?4.5:20];n+=D[k].length;for(const p of D[k])A.push(...p)}gl.bindBuffer(gl.ARRAY_BUFFER,fb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.STATIC_DRAW)};
const DM=[];let ac=0,ex=null;
const o={tel,vur,iz,yuk,alcak,yerBul,indir,yerles,sekiller,N,ge:0,k:null,hazir:false,girdap:[0,0,0,0],get goz(){return goz},get yonler(){return yn},
 /* height of the land alone, 0..1 */
 oran:(x,z)=>Ham[kis(0,N-1,(z*.5+.5)*N|0)*N+kis(0,N-1,(x*.5+.5)*N|0)],
 metre:y=>o.k.az+y/YK*(o.k.cok-o.k.az),
 dalga(x,z,g=1){DM.length<60&&DM.push([x,z,-.05*g,.03+.022*Math.min(g,3)])},
 boyut(kal=1){W=innerWidth;H=tuv.clientHeight||innerHeight;O=Math.min(devicePixelRatio||1,tel?1.35:1.5)*kal;tuv.width=Math.round(W*O);tuv.height=Math.round(H*O)},
 /* s camera, e: hed (pointer on the ground or null), ka map look, isik, ton, harf, fig, ucus */
 ciz(t,d,s,e){if(!o.hazir)return;HB=e.harf;kam(s);gl.disable(gl.BLEND);
  /* waves run in fixed steps so they look the same at any frame rate */
  ac=Math.min(ac+d,.034);let n=Math.floor(ac*120);ac-=n/120;const h=e.hed||ex,hiz=ex&&e.hed?Math.hypot(h[0]-ex[0],h[1]-ex[1])/Math.max(d,.004):0;if(n){gl.viewport(0,0,SN,SN);bag(uc,2);const D=new Float32Array(24);DM.splice(0,6).forEach((q,i)=>D.set(q,i*4));
   for(let i=0;i<n;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,su[1-si].f);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,su[si].x);SU.ver({su:2,px:1/SN,it:h&&hiz<9?Math.min(hiz*.0007,.0009):0,yol:h&&ex?[...ex,...h]:[9,9,9,9],dm:i?new Float32Array(24):D});gl.drawArrays(gl.TRIANGLES,0,3);si=1-si}ex=e.hed?[...e.hed]:null}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,tuv.width,tuv.height);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,su[si].x);
  const f=yn[2];bag(uc,2);GOK.ver({boy:[tuv.width,tuv.height],t:t%900,uf:Math.min(.93+e.ka*2,.5+.5*kis(-3,3,-(f[1]/Math.max(.06,Math.hypot(f[0],f[2])))*FY+KY)),yon:s.yo,ka:e.ka,ton:e.ton});gl.drawArrays(gl.TRIANGLES,0,3);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);const Y={yer:0,katman:1,su:2,gp:GP,t:t%900,ka:e.ka,dpr:O,yk:YK,ge:o.ge,isik:e.isik,uzak:s.d,ton:e.ton,harf:HB,gr:o.girdap,gol:Object.assign(new Float32Array(48),(e.fig?.golge||[]).slice(0,12).flat()),tar:e.tar||[1,0,9,0],ucus:e.ucus||0,ek:0,pen:kis(.5,1.9,s.d*1.35),hed:[s.x+(goz[0]-s.x)*.42*(1-e.ka),s.z+(goz[2]-s.z)*.42*(1-e.ka),0]};
  gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);if(!(e.ucus>.02)){gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.colorMask(false,false,false,false);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.2,3);bag(ob,2,gl.UNSIGNED_SHORT,true);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,oi);ORT.ver(Y);gl.drawElements(gl.TRIANGLES,OS,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);gl.colorMask(true,true,true,true);gl.depthMask(false)}
  bag(nb,4,gl.UNSIGNED_SHORT,true);YER.ver(Y);gl.drawArrays(gl.POINTS,0,AD);if(ha){bag(hb,4,gl.UNSIGNED_SHORT,true);YER.ver({ek:.15});gl.drawArrays(gl.POINTS,0,ha)}
  if(e.fig?.length){gl.bindBuffer(gl.ARRAY_BUFFER,fb);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,4,gl.FLOAT,false,28,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,16);const C=(g,dolgu)=>{const[a,n,y]=SEK[g.s],b=g.b;FIG.ver({gp:GP,goz,baz:[...b[0],0,...b[1],0,...b[2],0,g.x,g.y,g.z,1],hal:[y*Math.hypot(...b[1]),g.dag||0,g.isik??1],dpr:O,t:t%900,dolgu});gl.drawArrays(gl.POINTS,a,n)};
   gl.disable(gl.BLEND);gl.depthMask(true);for(const g of e.fig)g.duz||(g.isik??1)<.6||C(g,1);gl.depthMask(false);gl.enable(gl.BLEND);gl.depthRange(0,.99994);gl.depthMask(true);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);for(const g of e.fig)g.duz||C(g,0);gl.depthMask(false);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);for(const g of e.fig)g.duz&&C(g,0);gl.blendFunc(gl.ONE,gl.ONE);gl.depthRange(0,1);gl.disableVertexAttribArray(1)}
  gl.disable(gl.DEPTH_TEST)}};
tuv.addEventListener('webglcontextlost',e=>{e.preventDefault();o.hazir=false});return o}
