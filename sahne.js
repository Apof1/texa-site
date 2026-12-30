/* Runs the land: the name's way into the ground, the pointer, the places and the things that live there. Used by the home page and the 404 page. */
/* Everything that lives on the land, as points with normals: [x,y,z,colour,nx,ny,nz]. x is forward, y up, about 1 unit long.
   G is Piksel's old pixel face, for the console */
const PIKSEL=(()=>{let S=1.25;const R=Math.random,G=['..............k.k','k.............kkk','k............kyky','.k...........kkkk','..kkkkkkkkkkkkkk.','...kkkkkkkkkkkk..','...kkkkkkkkkkkk..'];
/* a limb: the skin between two balls of different size */
const uz=(A,a,b,r,q,n,c)=>{const d=[0,1,2].map(i=>b[i]-a[i]),l=Math.hypot(...d)||1e-6,u=d.map(v=>v/l),k=Math.abs(u[1])<.9?[0,1,0]:[1,0,0],m=[u[1]*k[2]-u[2]*k[1],u[2]*k[0]-u[0]*k[2],u[0]*k[1]-u[1]*k[0]],ml=Math.hypot(...m),e=m.map(v=>v/ml),f=[u[1]*e[2]-u[2]*e[1],u[2]*e[0]-u[0]*e[2],u[0]*e[1]-u[1]*e[0]];
 for(let i=0;i<n*S;i++){const s=(R()*(l+r+q)-r)/l,o=s<0?s*l/r:s>1?(s-1)*l/q:0,w=Math.sqrt(Math.max(0,1-o*o)),y=r+(q-r)*Math.min(1,Math.max(0,s)),t=R()*6.283,N=[0,1,2].map(j=>(e[j]*Math.cos(t)+f[j]*Math.sin(t))*w+u[j]*o);A.push([...[0,1,2].map(j=>a[j]+d[j]*Math.min(1,Math.max(0,s))+N[j]*y),c,...N])}};
const yol=(A,P,r,q,n,c)=>{for(let i=0;i<P.length-1;i++){const k=P.length-1;uz(A,P[i],P[i+1],r+(q-r)*i/k,r+(q-r)*(i+1)/k,n/k|0,c)}};
/* a box: centre, half sizes */
const kut=(A,m,h,n,c)=>{const F=[h[1]*h[2],h[0]*h[2],h[0]*h[1]],T=F[0]+F[1]+F[2];for(let i=0;i<n*S;i++){let q=R()*T,k=0;while(q>F[k]&&k<2)q-=F[k++];const s=R()<.5?-1:1,p=[0,1,2].map(j=>j===k?s*h[j]:(R()*2-1)*h[j]);A.push([m[0]+p[0],m[1]+p[1],m[2]+p[2],c,...[0,1,2].map(j=>j===k?s:0)])}};
const hal=(A,m,r,n,c)=>{for(let i=0;i<n;i++){const t=R()*6.283,q=r*(R()<.55?1:Math.sqrt(R()));A.push([m[0]+Math.cos(t)*q,m[1],m[2]+Math.sin(t)*q,c,0,0,0])}};
/* diagonal pairs of legs move together */
const bacak=(A,x,y,z,f,s,r,n,c)=>{const p=f/4*6.283+s,a=Math.sin(p)*.085,k=Math.max(0,Math.cos(p))*.045;yol(A,[[x,y,z],[x+a*.35+.015,y*.5,z],[x+a,k+.02,z]],r,r*.62,n,c)};
const kedi=f=>{const A=[];uz(A,[-.24,.40,0],[.20,.42,0],.080,.088,900,0);uz(A,[.21,.45,0],[.33,.58,0],.066,.050,260,0);uz(A,[.36,.63,0],[.385,.63,0],.082,.074,460,0);uz(A,[.44,.60,0],[.455,.598,0],.030,.022,70,0);
 for(const z of[-.046,.046]){uz(A,[.345,.70,z],[.35,.80,z*1.35],.030,.003,110,0);uz(A,[.44,.645,z*.8],[.445,.645,z*.8],.014,.012,60,1)}
 const s=Math.sin(f/4*6.283)*.03;yol(A,[[-.31,.43,0],[-.42,.50,s*.5],[-.49,.62,s],[-.47,.75,s*1.6],[-.40,.81,s*2]],.020,.011,300,0);
 bacak(A,.18,.35,.045,f,0,.034,170,0);bacak(A,.18,.35,-.045,f,3.14,.034,170,0);bacak(A,-.22,.35,.045,f,3.14,.030,150,0);bacak(A,-.22,.35,-.045,f,0,.030,150,0);return A};
const oturan=()=>{const A=[];uz(A,[-.10,.15,0],[.03,.42,0],.135,.075,900,0);uz(A,[.04,.46,0],[.08,.56,0],.060,.052,180,0);uz(A,[.10,.63,0],[.125,.63,0],.084,.076,460,0);uz(A,[.18,.60,0],[.195,.598,0],.030,.022,70,0);
 for(const z of[-.046,.046]){uz(A,[.085,.70,z],[.09,.80,z*1.35],.030,.003,110,0);uz(A,[.18,.645,z*.8],[.185,.645,z*.8],.014,.012,60,1);yol(A,[[.06,.34,z],[.09,.16,z],[.10,.02,z]],.030,.020,160,0)}yol(A,[[-.20,.05,0],[-.31,.03,.04],[-.40,.06,.08],[-.44,.13,.10]],.020,.012,260,0);return A};
const yak=f=>{const A=[],b=Math.sin(f/4*6.283)*.008;uz(A,[-.27,.50+b,0],[.18,.53+b,0],.125,.135,1150,2);uz(A,[.12,.62+b,0],[.20,.62+b,0],.085,.080,380,2);uz(A,[.26,.56,0],[.37,.53,0],.090,.066,300,2);uz(A,[.41,.52,0],[.51,.43,0],.064,.040,380,3);
 for(const z of[-1,1]){yol(A,[[.40,.57,z*.045],[.405,.60,z*.125],[.43,.68,z*.165],[.455,.755,z*.145]],.015,.005,260,4);uz(A,[.38,.555,z*.06],[.35,.53,z*.125],.016,.008,50,2);uz(A,[.455,.505,z*.047],[.46,.505,z*.047],.011,.010,30,1);
  /* the long coat hangs in strands */
  for(let i=0;i<34;i++){const x=-.37+i*.0203,u=.15+.06*Math.sin(i*2.3),y=.46+b;for(let k=0;k<16;k++){const q=k/15;A.push([x+q*q*.012*Math.sin(i+f*1.57),y-q*u,z*(.122+.012*q),i%4?2:3,0,.25,z*.97])}}}
 yol(A,[[-.39,.55,0],[-.46,.47,0],[-.475,.34,0]],.012,.010,90,2);uz(A,[-.475,.33,0],[-.47,.22,0],.026,.012,130,3);
 bacak(A,.17,.36,.07,f,0,.034,120,2);bacak(A,.17,.36,-.07,f,3.14,.034,120,2);bacak(A,-.25,.36,.07,f,3.14,.036,120,2);bacak(A,-.25,.36,-.07,f,0,.036,120,2);return A};
/* the carrier: four motors above, four small drones hanging below */
const ASKI=[],MOTOR=[],tasi=()=>{const A=[];kut(A,[0,0,0],[.115,.034,.10],700,8);kut(A,[0,.05,0],[.075,.018,.055],260,8);kut(A,[.02,.07,.01],[.03,.008,.03],60,5);kut(A,[0,-.10,0],[.075,.055,.062],460,8);kut(A,[0,-.165,0],[.115,.010,.095],300,8);
 for(const x of[-1,1]){for(const z of[-1,1]){const u=[x*.33,-.012,z*.40];MOTOR.push([u[0],.045,u[2]]);uz(A,[x*.09,0,z*.08],u,.021,.018,520,8);uz(A,[x*.19,-.005,z*.215],[x*.215,-.006,z*.247],.030,.030,150,8);uz(A,[u[0],-.045,u[2]],[u[0],.015,u[2]],.050,.050,360,8);uz(A,[u[0]*.93,-.075,u[2]*.93],[u[0]*.95,-.075,u[2]*.95],.018,.018,110,z<0?12:5);
   const k=[x*.25,-.20,z*.31];uz(A,[x*.09,-.165,z*.08],k,.012,.010,200,8);kut(A,[k[0],k[1]+.008,k[2]],[.022,.020,.034],130,8);ASKI.push([k[0],k[1]-.065,k[2]]);uz(A,[x*.07,-.06,z*.055],[x*.15,-.47,z*.055],.012,.012,240,8)}uz(A,[x*.15,-.475,-.17],[x*.15,-.475,.17],.014,.014,260,8);uz(A,[x*.11,-.27,-.055],[x*.11,-.27,.055],.008,.008,60,8)}return A};
const kucuk=()=>{const A=[];kut(A,[0,0,0],[.24,.085,.10],420,8);kut(A,[.27,.0,0],[.045,.07,.075],150,10);kut(A,[-.05,.11,0],[.13,.03,.05],120,8);for(const x of[-1,1])for(const z of[-1,1]){uz(A,[x*.12,0,z*.08],[x*.36,.0,z*.36],.034,.030,110,8);uz(A,[x*.36,.0,z*.36],[x*.36,.06,z*.36],.060,.055,90,8);hal(A,[x*.36,.10,z*.36],.23,130,6)}uz(A,[-.27,.02,.04],[-.27,.02,.045],.035,.035,60,5);uz(A,[-.27,.02,-.04],[-.27,.02,-.045],.035,.035,60,12);return A};
const pal=()=>{const A=[];for(const s of[-1,1])kut(A,[s*.10,0,0],[.085,.003,.013],110,10);return A};
/* the antenna tracker: legs stay, the body turns, the head tilts around its own pivot */
const ayak=()=>{const A=[];for(let i=0;i<3;i++){const a=i*2.094+.5,c=Math.cos(a),s=Math.sin(a);uz(A,[c*.045,.43,s*.045],[c*.25,.015,s*.25],.024,.016,330,8);uz(A,[c*.15,.215,s*.15],[c*.165,.18,s*.165],.027,.027,90,8)}uz(A,[0,.33,0],[0,.45,0],.020,.022,80,8);kut(A,[0,.455,0],[.075,.014,.075],240,8);return A};
const govde=()=>{const A=[];kut(A,[0,.535,0],[.115,.062,.095],700,9);for(const z of[-1,1]){kut(A,[0,.69,z*.112],[.048,.155,.014],420,9);uz(A,[0,.79,z*.126],[0,.79,z*.130],.040,.040,190,10)}for(const x of[-1,1])kut(A,[x*.135,.57,0],[.012,.010,.062],110,11);return A};
const kafa=()=>{const A=[];kut(A,[-.075,.0,0],[.058,.115,.080],620,9);kut(A,[-.135,0,0],[.004,.022,.010],50,11);kut(A,[-.08,.135,0],[.025,.022,.025],110,8);uz(A,[-.10,.11,.05],[-.115,.40,.055],.005,.003,120,8);
 for(let i=0;i<3600;i++){const y=(R()*2-1)*.20,z=(R()*2-1)*.20,s=R()<.5?-1:1,l=Math.hypot(1,1.5*y,1.5*z);A.push([.03+.75*(y*y+z*z)+s*.004,y,z,10,s/l,-s*1.5*y/l,-s*1.5*z/l])}uz(A,[.03,0,0],[.15,0,0],.018,.018,160,10);uz(A,[.15,0,0],[.19,0,0],.032,.032,170,10);return A};
const roket=()=>{const A=[];uz(A,[0,.02,0],[0,.12,0],.0195,.0195,900,4);uz(A,[0,.125,0],[0,.165,0],.0195,.003,360,5);uz(A,[0,.082,0],[0,.092,0],.0202,.0202,240,6);for(let i=0;i<4;i++){const c=Math.round(Math.cos(i*1.571)),s=Math.round(Math.sin(i*1.571));for(let k=0;k<130;k++){const u=R(),y=R()*(1-u*.7),n=R()<.5?-1:1;A.push([c*(.019+u*.026),y*.055-u*.012,s*(.019+u*.026),5,s*n,0,c*n])}}return A};
const M={PO:oturan()};S=2.1;Object.assign(M,{TA:tasi(),KU:kucuk(),PL:pal(),AY:ayak(),GV:govde(),KF:kafa(),RO:roket(),
 AL:Array.from({length:260},()=>{const y=R(),a=R()*6.283,q=.017*(1-y)+.002;return[Math.cos(a)*q,-.10*y,Math.sin(a)*q,7,0,0,0]}),
 YI:Array.from({length:60},()=>{const y=R()**2;return[(R()-.5)*.004,y*.16,(R()-.5)*.004,4,0,0,0]}),
 IS:Array.from({length:46},(_,i)=>[(i+.5)/46,0,0,6,0,0,0])});S=1.25;for(let f=0;f<4;f++){M['P'+f]=kedi(f);M['Y'+f]=yak(f)}return{G,M,ASKI,MOTOR}})();
/* made by src-ana/konum.py. ?yer=<name> picks one, otherwise every visit lands somewhere else */
const YERLER=/*YERLER*/{"ankara-kalesi":{"ad":"Ankara Kalesi","lat":39.941,"lon":32.8644,"km":3.0,"az":845.8,"cok":988.2},"agri-dagi":{"ad":"Ağrı Dağı","lat":39.7019346,"lon":44.2983964,"km":22.0,"az":1281.5,"cok":5100.3},"beypazari":{"ad":"Beypazarı","lat":40.1656491,"lon":31.9204553,"km":5.0,"az":599.2,"cok":940.4},"erciyes":{"ad":"Erciyes","lat":38.5317,"lon":35.4467,"km":16.0,"az":1499.8,"cok":3853.5},"goreme":{"ad":"Göreme","lat":38.6431,"lon":34.8289,"km":5.0,"az":1032.2,"cok":1349.5},"nallihan":{"ad":"Nallıhan","lat":40.188822,"lon":31.3503453,"km":5.0,"az":586.7,"cok":1210.5},"uzungol":{"ad":"Uzungöl","lat":40.6191264,"lon":40.2948099,"km":5.0,"az":893.0,"cok":2418.7},"oludeniz":{"ad":"Ölüdeniz","lat":36.5708861,"lon":29.1402546,"km":6.0,"az":-1.5,"cok":1502.1},"bogaz":{"ad":"İstanbul Boğazı","lat":41.0849171,"lon":29.0567125,"km":5.0,"az":-2.1,"cok":152.5}}/*SON*/;
/* c: tuv canvas, gos the first screen, h1 the name (one <i> per letter), kamera() -> {x,z,d,yo,ey,dy,ky,ka,k,ton}, gen(W,H) -> name width on the map,
   goz() is the first screen in view, bul(name,text), de(text,small), yeni(place), kare(s,hed,t), kok prefix for map files */
function Sahne(c){
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),yum=(a,b,x)=>{x=kis(0,1,(x-a)/(b-a));return x*x*(3-2*x)},R=Math.random,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,kok=document.documentElement;
const L=typeof Lidar==='function'?Lidar(c.tuv):null;if(!L)return null;kok.classList.add('lidar');
const HR=[...c.h1.querySelectorAll('i')],HB=new Float32Array(64),EXT=c.ext||.040,hz=HR.map(()=>({b:0,v:0,s:0,hd:0,zs:0,ses:false})),far={x:0,y:0,z:-9,var:false};
let W=1,H=1,t=0,son=0,ra=0,kal=1,S=null,b=null,tut=false,surdu=false,donus=[0,0],hizD=0,egim=[0,0],ilk=sakin?9:0,veri=null,yer='',gec=null,kutu=null,zem=null,gy=0,gyH=0,ucus=0,ucusH=0,kule=0,nextD=1,hed=null,gorun=0,HZ={},gomuk=0,ad={x:0,z:0,yo:0,ey:.54},tarS=-4,tarY=[0,1];
/* ---- the name: measured where the browser put it, then drawn on the map at the same proportions */
const olc=()=>{const e=c.h1.style.transform;c.h1.style.transform='none';const g=c.gos.getBoundingClientRect().top,o=c.h1.getBoundingClientRect(),r=HR.map(i=>{const q=i.getBoundingClientRect();return{l:q.left-o.left,t:q.top-o.top,w:q.width,h:q.height}});c.h1.style.transform=e;const x=Math.min(...r.map(q=>q.l)),y=Math.min(...r.map(q=>q.t));
 kutu={r,x,y,w:Math.max(...r.map(q=>q.l+q.w))-x,h:Math.max(...r.map(q=>q.t+q.h))-y,ox:o.left,oy:o.top-g}};
const isle=()=>{olc();const N=L.N,g=c.gen(W,H),s=g/2*N/kutu.w,uz=c.uzat||1,m=new OffscreenCanvas(N,N),q=m.getContext('2d'),st=getComputedStyle(c.h1),pt=parseFloat(st.fontSize);
 q.font=`700 ${pt}px UfukAd,Ufuk,sans-serif`;q.fillStyle='#fff';const M=q.measureText('H'),A=M.fontBoundingBoxAscent,D=M.fontBoundingBoxDescent,X=v=>(v-kutu.x-kutu.w/2)*s,Y=v=>(v-kutu.y-kutu.h/2)*s*uz;ad=L.yerBul(veri,g,g*uz*kutu.h/kutu.w,c.uzak(W,H));const co=Math.cos(ad.yo),si=Math.sin(ad.yo),cx=N*(.5+ad.x/2),cz=N*(.5+ad.z/2);
 const P=kutu.r.map(r=>({x:X(r.l+r.w/2),y:Y(r.t+r.h/2)}));HR.forEach((i,n)=>{const r=kutu.r[n];q.setTransform(co*s,-si*s,si*s*uz,co*s*uz,cx+co*X(r.l)+si*Y(r.t),cz-si*X(r.l)+co*Y(r.t));q.fillText(i.textContent.toUpperCase(),0,(r.h-A-D)/2+A)});
 const sat=[...new Set(P.map(p=>Math.round(p.y)))];zem={g,h:g*uz*kutu.h/kutu.w,P:P.map(p=>[(cx+co*p.x+si*p.y)/N*2-1,(cz-si*p.x+co*p.y)/N*2-1])};
 const no=(a,b)=>{const x=co*(a-cx)-si*(b-cz),y=si*(a-cx)+co*(b-cz);let u=1e9,k=0,sy=sat.reduce((a,v)=>Math.abs(v-y)<Math.abs(a-y)?v:a,1e9);for(let i=0;i<P.length;i++)if(Math.abs(P[i].y-sy)<3){const d=Math.abs(P[i].x-x)-kutu.r[i].w*s/2;if(d<u){u=d;k=i}}return k};
 const ge=L.ge;L.ge=1;L.yerles(veri,m,no,EXT);c.yeni?.(yer,YERLER[yer],L,ad);koyCan();L.ge=ge;S=null};
/* four corners of the name's box to four screen points, as a css matrix */
const mat=(B,Q)=>{const adj=m=>[m[4]*m[8]-m[5]*m[7],m[2]*m[7]-m[1]*m[8],m[1]*m[5]-m[2]*m[4],m[5]*m[6]-m[3]*m[8],m[0]*m[8]-m[2]*m[6],m[2]*m[3]-m[0]*m[5],m[3]*m[7]-m[4]*m[6],m[1]*m[6]-m[0]*m[7],m[0]*m[4]-m[1]*m[3]],car=(a,d)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(a[i*3]*d[j]+a[i*3+1]*d[3+j]+a[i*3+2]*d[6+j]);return r},
 taban=p=>{const m=[p[0][0],p[1][0],p[2][0],p[0][1],p[1][1],p[2][1],1,1,1],a=adj(m),v=[0,1,2].map(i=>a[i*3]*p[3][0]+a[i*3+1]*p[3][1]+a[i*3+2]);return m.map((x,i)=>x*v[i%3])};const m=car(taban(Q),adj(taban(B))).map((x,i,a)=>x/a[8]);return`matrix3d(${[m[0],m[3],0,m[6],m[1],m[4],0,m[7],0,0,1,0,m[2],m[5],0,1].map(x=>+x.toFixed(7)).join()})`};
const isim=()=>{const s=c.h1.style,k=kutu,B=[[k.x,k.y],[k.x+k.w,k.y],[k.x,k.y+k.h],[k.x+k.w,k.y+k.h]],q=yum(1.55,2.75,ilk),g=zem.g/2,h=zem.h/2,D=[[-g,-h],[g,-h],[-g,h],[g,h]].map(([X,Z])=>{const[x,z]=yer2(X,Z);return L.iz(x,L.alcak(x,z)+EXT*.5*q,z)}),on=B.map(p=>[p[0],p[1]]);
 if(D.some(p=>p[2]<.05)){s.visibility='hidden';return}s.visibility='';s.transform=mat(B,on.map((p,i)=>[p[0]+(D[i][0]-k.ox-p[0])*q,p[1]+(D[i][1]-k.oy-p[1])*q]));
 if(ilk<3.4){const f=30*(1-yum(.1,1.25,ilk));s.filter=f>.2?`blur(${f.toFixed(1)}px)`:'none';s.opacity=yum(0,.8,ilk);s.color=`rgb(246 248 255/${(1-yum(2.3,2.95,ilk)).toFixed(3)})`}else if(s.filter!=='none'||s.color!=='transparent'){s.filter='none';s.opacity=1;s.color='transparent'}};
/* ---- residents. solid little models of points that stand in the land: turned by their heading, tilted by the slope, hidden by hills, with a shadow */
L.sekiller(PIKSEL.M);
/* the name's own frame: u to the right, v towards the viewer */
const yer2=(u,v)=>{const s=Math.sin(ad.yo),k=Math.cos(ad.yo);return[kis(-.95,.95,ad.x+k*u+s*v),kis(-.95,.95,ad.z-s*u+k*v)]},yon2=(u,v)=>{const s=Math.sin(ad.yo),k=Math.cos(ad.yo),l=Math.hypot(u,v)||1;return[(k*u+s*v)/l,0,(-s*u+k*v)/l]};
const nr=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},cp=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],kar=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f);
/* heading + up -> x, y, z axes of a model */
const eks=(h,y)=>{y=nr(y);const z=nr(cp(h,y));return[cp(y,z),y,z]},dik=(x,z,f)=>{const e=.025,g=(a,b)=>L.yuk(x+a,z+b);return kar([0,1,0],nr([-(g(e,0)-g(-e,0))/(2*e),1,-(g(0,e)-g(0,-e))/(2*e)]),f)};
const dok=(B,k,p,m)=>[0,1,2].map(i=>p[i]+k*(B[0][i]*m[0]+B[1][i]*m[1]+B[2][i]*m[2]));
const can=(ad_,en,boy,ac)=>{const d=document.createElement('button');d.type='button';d.className='canli';d.tabIndex=-1;d.setAttribute('aria-label',ad_);c.gos.append(d);const q={en,boy,d,x:0,z:0,y:0,u:0,v:0,dag:1,zip:0,vz:0,c:0};d.addEventListener('click',e=>{e.stopPropagation();if(!surdu)ac(q)});return q};
let kac=0,med;const medBos=()=>({D:[0,1,2,3].map(()=>({s:0,t:0,k:0})),git:0,kac:-99,P:[]});med=medBos();const yil=[],TK=.155,KK=TK*.33,OD=.125,RB=.55;
const CAN={piksel:can('Piksel',.055,.045,q=>{L.dalga(q.x,q.z,.5);q.dag=1;q.u=(-.42+R()*.32)*dar();q.v=.33+R()*.08;if(++kac>=3){kac=0;c.bul('piksel',"You can't herd cats. Piksel wins.")}else c.de(['Too slow. She is somewhere else now.','Missed again.'][kac-1])}),
 ironing:can('Ironing',.075,.055,q=>{if(q.zip>0)return;q.vz=.95;q.in=true}),
 roket:can('Rocket',.035,.095,q=>{if(q.c)return;q.c=t;c.de('Three, two, one.')}),
 /* every tap drops one of the four. when it is empty, the next tap leaves for another place */
 tasiyici:can('Carrier drone',TK*1.35,TK*.28,()=>{if(gec||med.git)return;const i=med.D.findIndex(q=>!q.s);if(i>=0){med.D[i]={s:1,t};const n=med.D.filter(q=>!q.s).length;return n?c.de(`Drone ${i+1} away.`,`${n} left on the carrier`):c.bul('tasiyici','All four are out. One more tap and we travel.')}med.git=t;c.de('Next stop is a surprise.');setTimeout(()=>gez(baska()),sakin?0:1500)}),
 izleyici:can('Antenna tracker',.075,.135,q=>{med.kac=t;c.bul('izleyici','Locked on. It never lets go.')})};
/* taps count on the whole aircraft, legs and hanging drones included */
CAN.tasiyici.alt=TK*.60;for(let i=0;i<4;i++){const q=CAN['p'+i]=can('Small drone',KK*1.5,KK*.55,()=>{const D=med.D[i];if(D.s!==1||med.git)return;D.s=2;D.k=t;L.dalga(q.x,q.z,.6);c.de(`Drone ${i+1} rolls and heads home.`,'Tap the carrier to send it out again')});q.alt=KK*.5}
const dar=()=>kis(.42,1,W/H/1.55),koyCan=()=>{const K={piksel:[-.24,.33],ironing:[.18,.335],roket:[-.36,-.42],tasiyici:[0,0],izleyici:[.41,.29],...(W<760?{piksel:[-.36,.45],ironing:[.02,.42],izleyici:[.43,.46]}:{}),...c.can};for(const k in CAN){const q=CAN[k],y=K[k]||[0,0];q.u=y[0]*dar();q.v=y[1];q.dag=sakin?0:1;q.c=q.zip=q.vz=0}med=medBos()};
const canlar=d=>{const F=[],G=[],{piksel:P,ironing:I,roket:O,tasiyici:T,izleyici:A}=CAN,koy=(s,p,B,k,o)=>F.push({s,x:p[0],y:p[1],z:p[2],b:B.map(e=>e.map(v=>v*k)),...o});for(const k in CAN)if(ilk>2.5)CAN[k].dag*=Math.exp(-d*2.3);
 /* the two animals walk in small loops */
 const gezin=(q,hiz,a,b,ek)=>{const f=t*hiz+ek,[x,z]=yer2(q.u+a*Math.cos(f),q.v+b*Math.sin(f));q.x=x;q.z=z;q.y=L.yuk(x,z)+q.zip;return eks(yon2(-a*Math.sin(f),b*Math.cos(f)),dik(x,z,q.zip>0?0:.55))};
 if(I.in||I.zip>0){I.vz-=2.6*d;I.zip+=I.vz*d;if(I.zip<=0){I.zip=I.vz=0;I.in=false;L.dalga(I.x,I.z,1.5);c.bul('ironing','Moo. The whole valley felt that.');c.sars?.()}}
 const BP=gezin(P,sakin?0:.42,.085,.022,0),BI=gezin(I,sakin?0:-.16,.055,.012,2);koy('P'+Math.floor(t*6)%4,[P.x,P.y,P.z],BP,.056,{dag:P.dag});koy('Y'+(I.zip>0?1:Math.floor(t*2.4)%4),[I.x,I.y,I.z],BI,.072,{dag:I.dag});G.push([P.x,P.z,.026,.75],[I.x,I.z,.036,.8*Math.exp(-I.zip*7)]);
 /* rocket: counts, climbs, comes back in pieces */
 if(O.c){const u=t-O.c-1.5;if(u>0){if(!O.at){O.at=true;c.bul('roket','Lift-off.')}O.zip=.42*u*u;if(u<1.1&&R()<d*16)L.dalga(O.x,O.z,.4);if(u>4.6){O.c=O.zip=0;O.at=false;O.dag=1}}}
 [O.x,O.z]=yer2(O.u,O.v);O.y=L.yuk(O.x,O.z)+O.zip;const DU=[[1,0,0],[0,1,0],[0,0,1]],tit=O.c&&!O.at?Math.sin(t*90)*.0016:0;koy('RO',[O.x+tit,O.y+.007,O.z],DU,RB,{dag:O.dag});if(O.at)koy('AL',[O.x,O.y+.007,O.z],DU,RB,{isik:1.5,duz:1});G.push([O.x,O.z,.018,.8*Math.exp(-O.zip*6)]);
 /* the carrier hangs over the name and faces the visitor. it leans into its own turns, more so when the tracker is teased */
 const ke=Math.max(0,1-(t-med.kac)/5),sf=t*(.21),kf=ke*Math.sin(Math.min(1,(t-med.kac)/5)*Math.PI),U=x=>[(.15+.20*Math.sin(x)+kf*.22*Math.sin(t*2.7))*dar(),-.20-.07*Math.cos(x*1.3)+kf*.12*Math.cos(t*2.1)],a=U(sf),b=U(sf-.02),gi=med.git?(t-med.git)**2:0;
 [T.x,T.z]=yer2(a[0],a[1]-gi*.25);T.y=L.alcak(T.x,T.z)+(c.irtifa||.20)+Math.sin(t*.7)*.008+gi*.30;const bas=Math.sin(t*.17)*.45,TB=eks(yon2(Math.sin(bas),Math.cos(bas)),kar([0,1,0],yon2(a[0]-b[0],a[1]-b[1]-gi*.02),kis(0,.35,Math.hypot(a[0]-b[0],a[1]-b[1])*14+gi*.12)));
 const tp=[T.x,T.y,T.z];koy('TA',tp,TB,TK,{dag:T.dag});PIKSEL.MOTOR.forEach((m,i)=>{const w=t*(i%3?31:-31)+i,k=Math.cos(w),s=Math.sin(w),X=TB[0].map((v,j)=>v*k+TB[2][j]*s),Z=TB[2].map((v,j)=>v*k-TB[0][j]*s);koy('PL',dok(TB,TK,tp,m),[X,TB[1],Z],TK,{dag:T.dag,isik:.8,duz:1})});G.push([T.x,T.z,.06,.42]);
 /* the four: hang under it, then drop, catch themselves and patrol low */
 PIKSEL.ASKI.forEach((m,i)=>{const as=dok(TB,TK,tp,m),q=med.P[i]??={p:as,v:[0,0,0],y:TB[0]},D=med.D[i],B=CAN['p'+i],u=t-D.t,e=D.s===2?t-D.k:0;B.gizli=D.s!==1||u<1.1||!!med.git;
  if(D.s===2&&e>.9&&Math.hypot(...as.map((v,j)=>v-q.p[j]))<.02)D.s=0;if(!D.s){q.p=as;q.v=[0,0,0];q.y=TB[0];koy('KU',as,TB,KK,{dag:T.dag});return}
  const bk=KK*(1+.12*yum(.1,1.2,u)),f=t*.5+i*1.571,[hu,hv]=[[-.36,.31],[.02,.34],[.50,.0],[-.08,-.36]][i],h=yer2((hu+.075*Math.sin(f))*dar(),hv+.045*Math.cos(f)),eve=e>.9,he=eve?as:[h[0],L.yuk(h[0],h[1])+.075+.010*Math.sin(t*2+i)+(e?.05*Math.sin(Math.min(1,e/.9)*Math.PI):0),h[1]],sk=eve?14:4,so=eve?6.5:3;
  if(D.s===1&&u<.45)q.v[1]-=.9*d;else for(let j=0;j<3;j++)q.v[j]+=((he[j]-q.p[j])*sk-q.v[j]*so)*d;for(let j=0;j<3;j++)q.p[j]+=q.v[j]*d;const ze=L.yuk(q.p[0],q.p[2])+.030;if(q.p[1]<ze){q.p[1]=ze;q.v[1]=Math.abs(q.v[1])*.3}
  const hz=Math.hypot(q.v[0],q.v[2]);if(hz>.02)q.y=nr(kar(q.y,[q.v[0]/hz,0,q.v[2]/hz],1-Math.exp(-d*4)));let E=eks(q.y,kar([0,1,0],[q.v[0]/(hz||1),0,q.v[2]/(hz||1)],Math.min(.35,hz*.9)));
  /* tapped: two barrel rolls, then back under the carrier */
  if(e&&e<.9){const a=yum(0,.9,e)*12.566,k=Math.cos(a),l=Math.sin(a);E=[E[0],E[1].map((v,j)=>v*k+E[2][j]*l),E[2].map((v,j)=>v*k-E[1][j]*l)]}
  [B.x,B.y,B.z]=q.p;koy('KU',q.p,E,bk,{});/* its lamp lights the ground below */G.push([q.p[0],q.p[2],.052,-3.4*yum(.4,1.4,u)*Math.exp(-(q.p[1]-ze)*5)])});
 /* the tracker turns and tilts to keep the carrier in its dish */
 [A.x,A.z]=yer2(A.u,A.v);A.y=L.yuk(A.x,A.z);const pv=[A.x,A.y+.79*OD,A.z],by=[0,1,2].map(i=>tp[i]-pv[i]);med.pan=nr(kar(med.pan||[0,0,1],nr([by[0],0,by[2]]),1-Math.exp(-(d||1)*7)));const eg=Math.atan2(by[1],Math.hypot(by[0],by[2]));med.eg=(med.eg??eg)+(eg-(med.eg??eg))*(1-Math.exp(-(d||1)*7));
 const PB=eks(med.pan,[0,1,0]),ce=Math.cos(med.eg),se=Math.sin(med.eg),KB=[PB[0].map((v,j)=>v*ce+PB[1][j]*se),PB[1].map((v,j)=>v*ce-PB[0][j]*se),PB[2]],ta=[A.x,A.y,A.z];koy('AY',ta,DU,OD,{dag:A.dag});koy('GV',ta,PB,OD,{dag:A.dag});koy('KF',pv,KB,OD,{dag:A.dag});G.push([A.x,A.z,.034,.8]);
 if(A.dag<.05&&!med.git){const o=dok(KB,OD,pv,[.2,0,0]),v=[0,1,2].map(i=>tp[i]-o[i]),s=(t*.35)%1/46;F.push({s:'IS',x:o[0]+v[0]*s,y:o[1]+v[1]*s,z:o[2]+v[2]*s,b:[v,[0,1,0],[0,0,1]],isik:.30+ke*.9,duz:1})}
 for(let i=yil.length;i--;){const y=yil[i];y.y-=y.v*d;const z=L.yuk(y.x,y.z);if(y.y<z){L.dalga(y.x,y.z,.8);yil.splice(i,1)}else if(y.y<1.6)F.push({s:'YI',x:y.x,y:y.y,z:y.z,b:DU,isik:1.3,duz:1})}
 F.golge=G;return F};
/* the sky is held for a moment and it comes down */
const gok=()=>{if(yil.length)return;for(let i=0;i<34;i++)yil.push({x:R()*1.7-.85,z:R()*1.5-.8,y:1.3+R()*2.6,v:1.1+R()*.7});c.bul('gok','Let justice be done, though the heavens fall.')};
/* ---- letters: a tap sinks one and lights it. all lit: the name grows into a skyline */
const harfBas=i=>{const h=hz[i];if(ilk<3)return;if(c.tik)return c.tik(i);h.s=1;h.v=-1.3;L.dalga(zem.P[i][0],zem.P[i][1],1);HR[i].classList.add('yandi');if(hz.every(q=>q.s)&&!kule){kule=t;c.bul('harf','Tap by tap, you built a skyline.')}};
HR.forEach((e,i)=>e.addEventListener('click',()=>{if(!surdu)harfBas(i)}));
const harfler=d=>{if(kule&&t-kule>5.5){kule=0;hz.forEach((h,i)=>{h.s=0;HR[i].classList.remove('yandi')})}hz.forEach((h,i)=>{const ck=yum(2.15+i*.045,2.35+i*.045,ilk);if(ck>.5&&!h.ses){h.ses=true;if(!sakin)L.dalga(zem.P[i][0],zem.P[i][1],.45)}const he=ck<=.5||t<gomuk?0:kule&&t-kule>.4+i*.09?.11+.13*((i*37%11)/11):c.goz()?EXT*(h.s?1.5:1):0;if(sakin){h.b=he;h.g=h.s}else for(let q=0;q<2;q++){h.v+=((he-h.b)*150-h.v*10)*d/2;h.b+=h.v*d/2}h.b=Math.max(h.b,-.05);h.g=(h.g||0)+(h.s-(h.g||0))*(1-Math.exp(-d*7));HB[i*4]=h.b;HB[i*4+1]=h.g})};
/* ---- places */
const baska=()=>{const A=Object.keys(YERLER).filter(k=>k!==yer);return A[R()*A.length|0]};
const gordu=k=>{let g=[];try{g=JSON.parse(localStorage.gezilen||'[]');if(!g.includes(k)){g.push(k);localStorage.gezilen=JSON.stringify(g)}localStorage.yer=k}catch{}return g.length};
async function gez(k){if(gec||!YERLER[k]||k===yer)return;gec={h:0};c.yeniAd?.(k);const y=L.indir({...YERLER[k],dosya:(c.kok||'')+'konum/'+k+'.webp'});y.catch(()=>{});L.dalga(ad.x,ad.z,2);uyan();
 try{if(!sakin)await new Promise(r=>{gec.bit=r});veri=await y;yer=k;isle();for(let i=0;i<5;i++)L.dalga(R()-.5,R()-.5,1.4);if(sakin){gec=null;ciz(0)}else gec={h:1};if(gordu(k)>=5)c.bul('gezgin','Five places so far. Frequent flyer.')}catch(e){console.error(e);gec={h:1};c.yeniAd?.(yer);c.de('That map did not load. Try another place.')}}
/* ---- frame */
const boyut=()=>{W=innerWidth;H=c.gos.clientHeight||innerHeight;L.boyut(kal)};
function ciz(d){if(!L.hazir)return;const k=c.kamera(W,H,ad),g=c.goz(),w=1-Math.exp(-d*2.4);if(!S||sakin){S={...k,ton:[...k.ton]};HZ={}}else{const o=3.1,x=o*d,az=1/(1+x+.48*x*x+.235*x*x*x);for(const e in k)if(e!=='ton'){const f=S[e]-k[e],v=HZ[e]||0,m=(v+o*f)*d;HZ[e]=(v-o*m)*az;S[e]=k[e]+(f+m)*az}S.ton=S.ton.map((v,i)=>v+(k.ton[i]-v)*w)}
 const s={...S,yo:S.yo+donus[0]+egim[0]*.010+(sakin?0:Math.sin(t*.13)*.055),ey:kis(.10,1.5,S.ey+donus[1]*(1-S.ka)+egim[1]*.004+(sakin?0:Math.sin(t*.19)*.012))};
 hed=null;if(far.var&&t-far.z<8&&!gec)for(let y=far.y;y<H&&!hed;y+=Math.max(20,H/26))hed=L.vur(far.x,y);
 /* below the first screen a scan crosses the view every few seconds */
 if(!sakin){if(!g&&!gec&&t>tarS+6.2){tarS=t;const a=S.yo+(R()-.5)*1.6;tarY=[Math.sin(a),Math.cos(a)];if(R()<.5)tarY=tarY.map(v=>-v)}}const tu=(t-tarS)/3.4,tar=[...tarY,-1.15+2.3*tu,g||tu>1?0:Math.min(1,tu*8,(1-tu)*5)];
 /* drops fall at random spots, whatever the pointer does */
 if(!sakin&&g&&!gec&&t>nextD&&ilk>3){nextD=t+.9+R()*1.6;L.dalga(s.x+(R()-.5)*s.d*1.1,s.z+(R()-.5)*s.d*1.1,.35+R()*.5)}
 /* pressed: the ground turns into a whirlpool around the pointer */
 gy=gyH?Math.min(1,gy+d*.62):gy*Math.exp(-d*5);if(gyH&&hed){L.girdap[0]+=(hed[0]-L.girdap[0])*(1-Math.exp(-d*7));L.girdap[1]+=(hed[1]-L.girdap[1])*(1-Math.exp(-d*7))}L.girdap[2]=gy*gy*(3-2*gy);L.girdap[3]=gyH?L.girdap[3]+d*(1.5+gy*4.5):L.girdap[3]*Math.exp(-d*4);
 ucus+=(ucusH-ucus)*(1-Math.exp(-d*(ucusH?1.6:3.2)));harfler(d);gorun+=((g?1:0)-gorun)*(1-Math.exp(-d*6));const fig=gorun>.02||sakin?canlar(d):[];if(gorun<.98&&!sakin)for(const f of fig)f.isik=(f.isik??1)*gorun;
 L.ciz(t,d,s,{hed:sakin?null:hed,ka:S.ka,isik:S.k*(W<760&&!g?.8:1),ton:S.ton,harf:HB,fig,ucus,tar});
 if(g){isim();for(const k in CAN){const q=CAN[k],a=L.iz(q.x,q.y-(q.alt||0),q.z),u=L.iz(q.x,q.y+q.boy,q.z),G=L.goz,o=Math.hypot(G[0]-q.x,G[1]-q.y,G[2]-q.z);let gz=!q.gizli&&a[2]>.1&&a[0]>-40&&a[0]<W+40&&u[1]<H&&S.ka<.8;const w=Math.max(44,q.en/o*H*.95),h=Math.max(44,a[1]-u[1]);q.d.style.visibility=gz?'visible':'hidden';if(gz)q.d.style.cssText=`visibility:visible;width:${w|0}px;height:${h|0}px;transform:translate(${(a[0]-w/2).toFixed(1)}px,${(a[1]-h).toFixed(1)}px)`}}else if(CAN.piksel.d.style.visibility!=='hidden')for(const k in CAN)CAN[k].d.style.visibility='hidden';c.h1.style.pointerEvents=g?'':'none';
 c.kare?.(s,hed,t,d)}
/* if frames stay late, draw fewer pixels */
let oz=0,ot=0,on=0;const olcum=z=>{const d=z-oz;oz=z;if(d>120||d<=0)return;ot+=d;if(++on<45)return;if(ot/on>(L.tel&&!c.goz()?40:23)&&kal>.6){kal*=.8;boyut()}ot=on=0};
function kare(z){ra=0;const ham=(z-son)/1000||.016,d=Math.min(ham,.05);if(L.tel&&!c.goz()&&d<.026)return uyan();son=z;t+=d;olcum(z);if(L.hazir){ilk+=Math.min(ham,.25)*(c.hizli?.()?2.5:1);if(gec){L.ge+=(gec.h?1:-1)*d*(gec.h?.75:1.7);if(gec.h?L.ge>=1:L.ge<=0){L.ge=gec.h;gec.bit?.();if(gec.h)gec=null;else gec.bit=null}}else L.ge=Math.max(L.ge,yum(.1,2,ilk))}
 if(!tut){donus[0]+=hizD*d;hizD*=Math.exp(-d*2.2);donus[0]*=Math.exp(-d*(c.goz()?.35:0));donus[1]*=Math.exp(-d*1.1)}ciz(d);uyan()}
const uyan=()=>{if(!ra&&!sakin&&!document.hidden)ra=requestAnimationFrame(kare)};
/* ---- start and pointer */
const basla=async()=>{const q=new URLSearchParams(location.search).get('yer'),e=(()=>{try{return localStorage.yer}catch{}})();yer=e;yer=YERLER[q]?q:baska();c.yeniAd?.(yer);boyut();
 try{[veri]=await Promise.all([L.indir({...YERLER[yer],dosya:(c.kok||'')+'konum/'+yer+'.webp'}),document.fonts.load('700 100px UfukAd'),document.fonts.load('700 100px Ufuk')])}catch(e){console.error(e);kok.classList.remove('lidar');return}
 if(sakin)L.ge=1;isle();gordu(yer);let bz=0;new ResizeObserver(()=>{if(innerWidth===W&&Math.abs(innerHeight-H)<130&&L.tel)return;boyut();clearTimeout(bz);bz=setTimeout(()=>{isle();if(sakin)ciz(0)},160)}).observe(c.gos);
 if(sakin){ciz(0);let n=0;addEventListener('scroll',()=>{cancelAnimationFrame(n);n=requestAnimationFrame(()=>ciz(0))},{passive:true});return}
 document.addEventListener('visibilitychange',()=>{son=performance.now();uyan()});uyan()};
if(!sakin){const bos=e=>!e.target.closest?.('a,button,summary,.proje,.kare,#bar,input,select,.toprak'),nal=e=>{far.x=e.clientX;far.y=e.clientY;far.z=t;far.var=true};let z1=0;
 const kes=()=>{clearTimeout(z1);b=null;tut=false;gyH=0;kok.classList.remove('tut')};
 addEventListener('pointerdown',e=>{nal(e);surdu=false;if(e.button||!bos(e)||!L.hazir)return;const v=L.vur(e.clientX,e.clientY);b={x:e.clientX,y:e.clientY,s:e.clientX,v,m:e.pointerType==='mouse',d1:donus[1],h:!!e.target.closest('h1 i')};clearTimeout(z1);z1=setTimeout(()=>{if(!b||tut)return;surdu=true;if(v){L.girdap[0]=v[0];L.girdap[1]=v[1];gyH=1}else if(c.goz()&&e.target.closest('.gosterge'))gok()},v?650:800)});
 addEventListener('pointermove',e=>{nal(e);if(!b||gyH)return;const dx=e.clientX-b.x,dy=e.clientY-b.y;if(!tut&&Math.hypot(dx,dy)>9){clearTimeout(z1);if(b.m||Math.abs(dx)>Math.abs(dy)){tut=surdu=true;kok.classList.add('tut')}else b=null}if(tut){const s=(e.clientX-b.s)*-.0042;b.s=e.clientX;donus[0]+=s;hizD=hizD*.7+s*60*.3;if(b.m)donus[1]=kis(-.35,.9,b.d1+dy*.0034)}});
 addEventListener('pointerup',()=>{if(gyH){const g=gy;L.dalga(L.girdap[0],L.girdap[1],-.5-g);if(g>.93)c.bul('girdap','You pulled the plug on a whole valley.');if(g>.6){c.sars?.();navigator.vibrate?.(28)}}else if(b&&!tut&&b.v&&!b.h)L.dalga(b.v[0],b.v[1],.5);kes()});addEventListener('pointercancel',kes);addEventListener('blur',kes);kok.addEventListener('pointerleave',()=>{far.var=false})}
return{L,gez,yenile(){hz.forEach(h=>{h.b=0;h.v=0});isle();if(sakin)ciz(0);else zem.P.forEach(q=>L.dalga(q[0],q[1],1.4))},gomul(ms){gomuk=t+ms/1000},baska,gok,basla,uyan,get yer(){return yer},get mesgul(){return!!gec},get ilk(){return ilk},egil(a){egim=a},havalan(ms){ucusH=1;setTimeout(()=>{ucusH=0;for(let i=0;i<6;i++)L.dalga(R()*1.4-.7,R()*1.4-.7,1.6)},ms)},dalga:(X,Y,g)=>{if(!L.hazir||sakin)return;const v=L.vur(X,Y);if(v)L.dalga(v[0],v[1],g)}}}
