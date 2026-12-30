/* Runs the land: the name's way into the ground, the pointer, the places and the things that live there. Used by the home page and the 404 page. */
/* Everything that lives on the land, as points with normals: [x,y,z,colour,nx,ny,nz]. x is forward, y up, about 1 unit long.
   G is Piksel's old pixel face, for the console */
const PIKSEL=(()=>{/* phones get fewer, larger dots */const Q=innerWidth<760||matchMedia('(pointer:coarse)').matches?.42:1;let S=1.25*Q;const R=Math.random,G=['..............k.k','k.............kkk','k............kyky','.k...........kkkk','..kkkkkkkkkkkkkk.','...kkkkkkkkkkkk..','...kkkkkkkkkkkk..'];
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
 for(let i=0;i<3600*Q;i++){const y=(R()*2-1)*.20,z=(R()*2-1)*.20,s=R()<.5?-1:1,l=Math.hypot(1,1.5*y,1.5*z);A.push([.03+.75*(y*y+z*z)+s*.004,y,z,10,s/l,-s*1.5*y/l,-s*1.5*z/l])}uz(A,[.03,0,0],[.15,0,0],.018,.018,160,10);uz(A,[.15,0,0],[.19,0,0],.032,.032,170,10);return A};
const roket=()=>{const A=[];uz(A,[0,.02,0],[0,.12,0],.0195,.0195,900,4);uz(A,[0,.125,0],[0,.165,0],.0195,.003,360,5);uz(A,[0,.082,0],[0,.092,0],.0202,.0202,240,6);for(let i=0;i<4;i++){const c=Math.round(Math.cos(i*1.571)),s=Math.round(Math.sin(i*1.571));for(let k=0;k<130;k++){const u=R(),y=R()*(1-u*.7),n=R()<.5?-1:1;A.push([c*(.019+u*.026),y*.055-u*.012,s*(.019+u*.026),5,s*n,0,c*n])}}return A};
const M={PO:oturan()};S=2.1*Q;Object.assign(M,{TA:tasi(),KU:kucuk(),PL:pal(),AY:ayak(),GV:govde(),KF:kafa(),RO:roket(),
 AL:Array.from({length:260},()=>{const y=R(),a=R()*6.283,q=.017*(1-y)+.002;return[Math.cos(a)*q,-.10*y,Math.sin(a)*q,7,0,0,0]}),
 YI:Array.from({length:60},()=>{const y=R()**2;return[(R()-.5)*.004,y*.16,(R()-.5)*.004,4,0,0,0]}),
 IS:Array.from({length:46},(_,i)=>[(i+.5)/46,0,0,6,0,0,0])});S=1.25*Q;for(let f=0;f<4;f++){M['P'+f]=kedi(f);M['Y'+f]=yak(f)}return{G,M,ASKI,MOTOR,sk:Q}})();
/* made by src-ana/konum.py. ?yer=<name> picks one, otherwise every visit lands somewhere else */
const YERLER=/*YERLER*/{"ankara-kalesi":{"ad":"Ankara Kalesi","lat":39.941,"lon":32.8644,"km":3.0,"az":845.8,"cok":988.2},"agri-dagi":{"ad":"Ağrı Dağı","lat":39.7019346,"lon":44.2983964,"km":22.0,"az":1281.5,"cok":5100.3},"beypazari":{"ad":"Beypazarı","lat":40.1656491,"lon":31.9204553,"km":5.0,"az":599.2,"cok":940.4},"erciyes":{"ad":"Erciyes","lat":38.5317,"lon":35.4467,"km":16.0,"az":1499.8,"cok":3853.5},"goreme":{"ad":"Göreme","lat":38.6431,"lon":34.8289,"km":5.0,"az":1032.2,"cok":1349.5},"nallihan":{"ad":"Nallıhan","lat":40.188822,"lon":31.3503453,"km":5.0,"az":586.7,"cok":1210.5},"uzungol":{"ad":"Uzungöl","lat":40.6191264,"lon":40.2948099,"km":5.0,"az":893.0,"cok":2418.7},"oludeniz":{"ad":"Ölüdeniz","lat":36.5708861,"lon":29.1402546,"km":6.0,"az":-1.5,"cok":1502.1},"bogaz":{"ad":"İstanbul Boğazı","lat":41.0849171,"lon":29.0567125,"km":5.0,"az":-2.1,"cok":152.5}}/*SON*/;
/* c: tuv canvas, gos the first screen, h1 the name (one <i> per letter), kamera(W,H,ad) -> {x,z,d,yo,ey,dy,ky,ka,k,ton}, gen(W,H) -> name width on the map,
   goz() is the first screen in view, bul(name) a surprise was found, yeniAd(place), yeni(place,...) after a change, kare(s,hed,t), kok prefix for map files */
function Sahne(c){
const kis=(a,b,x)=>Math.min(b,Math.max(a,x)),yum=(a,b,x)=>{x=kis(0,1,(x-a)/(b-a));return x*x*(3-2*x)},R=Math.random,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,kok=document.documentElement;
const L=typeof Lidar==='function'?Lidar(c.tuv):null;if(!L)return null;kok.classList.add('lidar');
const HR=[...c.h1.querySelectorAll('i')],HB=new Float32Array(64),EXT=c.ext||.040,hz=HR.map(()=>({b:0,v:0,s:0,g:0,ses:false})),far={x:0,y:0,z:-9,var:false};
let W=1,H=1,t=0,son=0,ra=0,S=null,b=null,tut=false,surdu=false,secili=null,donus=[0,0],hizD=0,ilk=sakin?9:0,yer='',gec=null,kutu=null,zem=null,gy=0,gyH=0,ucus=0,ucusH=0,kule=0,nextD=1,hed=null,gorun=0,HZ={},gomuk=0,kalk=0,ad={x:0,z:0,yo:0,ey:.54},tarS=-4,tarY=[0,1],MS=0,yeniM=false;
/* things to do once something becomes true, looked at every frame */
const BEK=[],bekle=f=>f()?Promise.resolve():new Promise(r=>BEK.push([f,r]));
/* ---- the name: measured where the browser put it, drawn once, handed to the worker that sets it into the land */
const olc=()=>{const e=c.h1.style.transform;c.h1.style.transform='none';const g=c.gos.getBoundingClientRect().top,o=c.h1.getBoundingClientRect(),r=HR.map(i=>{const q=i.getBoundingClientRect();return{l:q.left-o.left,t:q.top-o.top,w:q.width,h:q.height}});c.h1.style.transform=e;const x=Math.min(...r.map(q=>q.l)),y=Math.min(...r.map(q=>q.t));
 kutu={r,x,y,w:Math.max(...r.map(q=>q.l+q.w))-x,h:Math.max(...r.map(q=>q.t+q.h))-y,ox:o.left,oy:o.top-g}};
const maske=()=>{olc();const w=900,k=w/kutu.w,h2=Math.ceil(kutu.h*k),q=new OffscreenCanvas(w,h2).getContext('2d',{willReadFrequently:true}),pt=parseFloat(getComputedStyle(c.h1).fontSize),g=c.gen(W,H),s=g/kutu.w,uz=c.uzat||1;q.font=`700 ${pt}px UfukAd,Ufuk,sans-serif`;q.fillStyle='#fff';const M=q.measureText('H'),A=M.fontBoundingBoxAscent,D=M.fontBoundingBoxDescent;
 HR.forEach((i,n)=>{const r=kutu.r[n];q.setTransform(k,0,0,k,(r.l-kutu.x)*k,(r.t-kutu.y)*k);q.fillText(i.textContent.toUpperCase(),0,(r.h-A-D)/2+A)});const d=q.getImageData(0,0,w,h2).data,m=new Uint8Array(w*h2);for(let i=0;i<m.length;i++)m[i]=d[i*4+3];
 yeniM=true;return{m,w,h2,g,h:g*uz*kutu.h/kutu.w,ext:EXT,L:kutu.r.map(r=>({x:(r.l+r.w/2-kutu.x-kutu.w/2)*s,y:(r.t+r.h/2-kutu.y-kutu.h/2)*s*uz,w:r.w*s,h:r.h*s*uz}))}};
let M=null;const iste=async k=>{const v=YERLER[k],r=await L.iste({k:{...v,ad:k,url:new URL((c.kok||'')+'konum/'+k+'.webp',location.href).href},d:c.uzak(W,H),n:c.bolum||0,maske:yeniM?M:null});r.k=v;r.M=M;return r};
/* the name's new spot. the turn of the view takes the short way round */
const otur=(k,r)=>{const yo=r.ad.yo+Math.round((ad.yo-r.ad.yo)/6.2832)*6.2832;yer=k;ad={...r.ad,yo};zem={g:r.M.g,h:r.M.h,L:r.M.L,P:r.M.L.map(l=>yer2(l.x,l.y))};L.alan=[ad.x,ad.z,Math.cos(yo),Math.sin(yo)];c.yeni?.(k,YERLER[k],r.durak,ad);koyCan()};
/* four corners of the name's box to four screen points, as a css matrix */
const mat=(B,Q)=>{const adj=m=>[m[4]*m[8]-m[5]*m[7],m[2]*m[7]-m[1]*m[8],m[1]*m[5]-m[2]*m[4],m[5]*m[6]-m[3]*m[8],m[0]*m[8]-m[2]*m[6],m[2]*m[3]-m[0]*m[5],m[3]*m[7]-m[4]*m[6],m[1]*m[6]-m[0]*m[7],m[0]*m[4]-m[1]*m[3]],car=(a,d)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(a[i*3]*d[j]+a[i*3+1]*d[3+j]+a[i*3+2]*d[6+j]);return r},
 taban=p=>{const m=[p[0][0],p[1][0],p[2][0],p[0][1],p[1][1],p[2][1],1,1,1],a=adj(m),v=[0,1,2].map(i=>a[i*3]*p[3][0]+a[i*3+1]*p[3][1]+a[i*3+2]);return m.map((x,i)=>x*v[i%3])};const m=car(taban(Q),adj(taban(B))).map((x,i,a)=>x/a[8]);return`matrix3d(${[m[0],m[3],0,m[6],m[1],m[4],0,m[7],0,0,1,0,m[2],m[5],0,1].map(x=>+x.toFixed(7)).join()})`};
/* the text itself is only seen on its way into the ground. after that it stays for screen readers and costs nothing */
let bitti=false,vardi=false,yildizS=9,yildizB=[-9,0,0];const isim=()=>{const s=c.h1.style;if(bitti)return;if(ilk>3.05){bitti=true;s.cssText='opacity:0;pointer-events:none;will-change:auto';return}
 const k=kutu,B=[[k.x,k.y],[k.x+k.w,k.y],[k.x,k.y+k.h],[k.x+k.w,k.y+k.h]],q=yum(1.55,2.75,ilk),g=zem.g/2,h=zem.h/2,D=[[-g,-h],[g,-h],[-g,h],[g,h]].map(([X,Z])=>{const[x,z]=yer2(X,Z);return L.iz(x,L.alcak(x,z)+EXT*.5*q,z)});
 if(D.some(p=>p[2]<.05)){s.visibility='hidden';return}s.visibility='';s.transform=mat(B,B.map((p,i)=>[p[0]+(D[i][0]-k.ox-p[0])*q,p[1]+(D[i][1]-k.oy-p[1])*q]));const f=(W<760?16:26)*(1-yum(.1,1.25,ilk));s.filter=f>.4?`blur(${f.toFixed(1)}px)`:'none';s.opacity=yum(0,.8,ilk)*(1-yum(2.3,2.95,ilk));s.color='rgb(246 248 255)'};
/* ---- residents. solid little models of points that stand in the land: turned by their heading, tilted by the slope, hidden by hills, with a shadow */
L.sekiller(PIKSEL.M,PIKSEL.sk);
/* the name's own frame: u to the right, v towards the viewer */
const yer2=(u,v)=>{const s=Math.sin(ad.yo),k=Math.cos(ad.yo);return[kis(-.95,.95,ad.x+k*u+s*v),kis(-.95,.95,ad.z-s*u+k*v)]},yon2=(u,v)=>{const s=Math.sin(ad.yo),k=Math.cos(ad.yo),l=Math.hypot(u,v)||1;return[(k*u+s*v)/l,0,(-s*u+k*v)/l]};
const nr=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},cp=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],kar=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];
/* heading + up -> x, y, z axes of a model */
const eks=(h,y)=>{y=nr(y);const z=nr(cp(h,y));return[cp(y,z),y,z]},dik=(x,z,f)=>{const e=.025,g=(a,b)=>L.yuk(x+a,z+b);return kar([0,1,0],nr([-(g(e,0)-g(-e,0))/(2*e),1,-(g(0,e)-g(0,-e))/(2*e)]),f)};
const dok=(B,k,p,m)=>[0,1,2].map(i=>p[i]+k*(B[0][i]*m[0]+B[1][i]*m[1]+B[2][i]*m[2]));
/* en, boy: size of the spot that answers a tap, alt: how far it reaches below the middle */
const can=(en,boy,ac,alt=0)=>({en,boy,ac,alt,x:0,z:0,y:0,u:0,v:0,dag:1,zip:0,vz:0,c:0});
let kac=0,med;const medBos=()=>({D:[0,1,2,3].map(()=>({s:0,t:0,k:0})),git:0,gel:null,kac:-99,P:[]});med=medBos();const yil=[],TK=.155,KK=TK*.33,OD=.125,RB=.55;
const CAN={};for(let i=0;i<4;i++)CAN['p'+i]=can(KK*1.5,KK*.55,q=>{const D=med.D[i];if(D.s!==1||med.git)return;D.s=2;D.k=t;L.dalga(q.x,q.z,.6)},KK*.5);
Object.assign(CAN,{
 /* every tap drops one of the four, wherever the aircraft is tapped. when it is empty, the next tap leaves for another place */
 tasiyici:can(TK*1.35,TK*.28,()=>{if(gec||med.git||med.gel===null)return;const i=med.D.findIndex(q=>!q.s);if(i>=0){med.D[i]={s:1,t};if(med.D.every(q=>q.s))c.bul('tasiyici');return}gez(baska())},TK*.60),
 izleyici:can(.075,.135,()=>{med.kac=t;c.bul('izleyici')}),
 roket:can(.035,.095,q=>{if(!q.c)q.c=t}),
 piksel:can(.055,.045,q=>{L.dalga(q.x,q.z,.5);q.dag=1;q.u=(-.42+R()*.32)*dar();q.v=.33+R()*.08;if(++kac>=3){kac=0;c.bul('piksel')}}),
 ironing:can(.075,.055,q=>{if(q.zip>0)return;q.vz=.95;q.in=true})});
const dar=()=>kis(.42,1,W/H/1.55),koyCan=()=>{const K={piksel:[-.24,.33],ironing:[.18,.335],roket:[-.36,-.42],izleyici:[.41,.29],...(W<760?{piksel:[-.36,.45],ironing:[-.09,.335],izleyici:[.43,.46]}:W<H?{izleyici:[.44,.40]}:{}),...c.can};for(const k in CAN){const q=CAN[k],y=K[k]||[0,0];q.u=y[0]*dar();q.v=y[1];q.dag=sakin?0:1;q.c=q.zip=q.vz=0;q.at=q.in=false}};
const canlar=d=>{const F=[],G=[],{piksel:P,ironing:I,roket:O,tasiyici:T,izleyici:A}=CAN,yok=!!gec&&P.dag>.97,koy=(s,p,B,k,o)=>F.push({s,x:p[0],y:p[1],z:p[2],b:B.map(e=>[e[0]*k,e[1]*k,e[2]*k]),...o});for(const k in CAN){const q=CAN[k];if(gec)q.dag+=(1-q.dag)*(1-Math.exp(-d*6));else if(ilk>2.5)q.dag*=Math.exp(-d*2.3)}
 const DU=[[1,0,0],[0,1,0],[0,0,1]];
 if(!yok){
 /* the two animals walk in small loops */
 const gezin=(q,hiz,a,b,ek)=>{const f=t*hiz+ek,[x,z]=yer2(q.u+a*Math.cos(f),q.v+b*Math.sin(f));q.x=x;q.z=z;q.y=L.yuk(x,z)+q.zip;return eks(yon2(-a*Math.sin(f),b*Math.cos(f)),dik(x,z,q.zip>0?0:.55))};
 if(I.in||I.zip>0){I.vz-=2.6*d;I.zip+=I.vz*d;if(I.zip<=0){I.zip=I.vz=0;I.in=false;L.dalga(I.x,I.z,1.5);c.bul('ironing');c.sars?.()}}
 const BP=gezin(P,sakin?0:.42,.085,.022,0),BI=gezin(I,sakin?0:-.16,.055,.012,2);koy('P'+Math.floor(t*6)%4,[P.x,P.y,P.z],BP,.056,{dag:P.dag});koy('Y'+(I.zip>0?1:Math.floor(t*2.4)%4),[I.x,I.y,I.z],BI,.072,{dag:I.dag});G.push([P.x,P.z,.026,.75*(1-P.dag)],[I.x,I.z,.036,.8*Math.exp(-I.zip*7)*(1-I.dag)]);
 /* rocket: shakes, climbs, comes back in pieces */
 if(O.c){const u=t-O.c-1.5;if(u>0){if(!O.at){O.at=true;c.bul('roket')}O.zip=.42*u*u;if(u<1.1&&R()<d*16)L.dalga(O.x,O.z,.4);if(u>4.6){O.c=O.zip=0;O.at=false;O.dag=1}}}
 [O.x,O.z]=yer2(O.u,O.v);O.y=L.yuk(O.x,O.z)+O.zip;const tit=O.c&&!O.at?Math.sin(t*90)*.0016:0;koy('RO',[O.x+tit,O.y+.007,O.z],DU,RB,{dag:O.dag});if(O.at)koy('AL',[O.x,O.y+.007,O.z],DU,RB,{isik:1.5,duz:1});G.push([O.x,O.z,.018,.8*Math.exp(-O.zip*6)*(1-O.dag)])}
 /* the carrier hangs over the name and faces the visitor. it leans into its own turns, more so when the tracker is teased.
    it leaves upwards for the next place and comes down from the sky when it gets there */
 if(med.gel!==null){const ke=Math.max(0,1-(t-med.kac)/5),sf=t*.21,kf=ke*Math.sin(Math.min(1,(t-med.kac)/5)*Math.PI),U=x=>[(.15+.20*Math.sin(x)+kf*.22*Math.sin(t*2.7))*dar(),-.20-.07*Math.cos(x*1.3)+kf*.12*Math.cos(t*2.1)],a=U(sf),b=U(sf-.02),gi=med.git?(t-med.git)**2:0,in_=sakin?0:(1-kis(0,1,(t-med.gel)/2.6))**3,yuks=W<760?1.7:1.15;
 [T.x,T.z]=yer2(a[0],a[1]-gi*.18);T.y=L.alcak(T.x,T.z)+(c.irtifa||.20)+Math.sin(t*.7)*.008+gi*.62+in_*yuks;const bas=Math.sin(t*.17)*.45+in_*2.2,TB=eks(yon2(Math.sin(bas),Math.cos(bas)),kar([0,1,0],yon2(a[0]-b[0],a[1]-b[1]-gi*.02),kis(0,.35,Math.hypot(a[0]-b[0],a[1]-b[1])*14+gi*.12)));
 const tp=[T.x,T.y,T.z],gizli=gi*.62>yuks+.3;T.dag=0;
 if(!gizli){koy('TA',tp,TB,TK);PIKSEL.MOTOR.forEach((m,i)=>{const w=t*(i%3?31:-31)+i,k=Math.cos(w),s=Math.sin(w),X=[0,1,2].map(j=>TB[0][j]*k+TB[2][j]*s),Z=[0,1,2].map(j=>TB[2][j]*k-TB[0][j]*s);koy('PL',dok(TB,TK,tp,m),[X,TB[1],Z],TK,{isik:.8,duz:1})});G.push([T.x,T.z,.06,.42*Math.exp(-(gi*.62+in_*yuks)*4)])}
 /* the four: hang under it, then drop, catch themselves and patrol low */
 PIKSEL.ASKI.forEach((m,i)=>{const as=dok(TB,TK,tp,m),q=med.P[i]??={p:as,v:[0,0,0],y:TB[0]},D=med.D[i],B=CAN['p'+i];if(med.git&&D.s===1){D.s=2;D.k=t-.9}const u=t-D.t,e=D.s===2?t-D.k:0;B.gizli=D.s!==1||u<1.1||!!med.git;
  if(D.s===2&&e>.9&&Math.hypot(as[0]-q.p[0],as[1]-q.p[1],as[2]-q.p[2])<.02)D.s=0;if(!D.s){q.p=as;q.v=[0,0,0];q.y=TB[0];gizli||koy('KU',as,TB,KK);return}
  const bk=KK*(1+.12*yum(.1,1.2,u)),f=t*.5+i*1.571,[hu,hv]=[[-.36,.31],[.02,.34],[.50,.0],[-.08,-.36]][i],h=yer2((hu+.075*Math.sin(f))*dar(),hv+.045*Math.cos(f)),eve=e>.9,he=eve?as:[h[0],L.yuk(h[0],h[1])+.075+.010*Math.sin(t*2+i)+(e?.05*Math.sin(Math.min(1,e/.9)*Math.PI):0),h[1]],sk=eve?(med.git?26:14):4,so=eve?(med.git?8:6.5):3;
  if(D.s===1&&u<.45)q.v[1]-=.9*d;else for(let j=0;j<3;j++)q.v[j]+=((he[j]-q.p[j])*sk-q.v[j]*so)*d;for(let j=0;j<3;j++)q.p[j]+=q.v[j]*d;const ze=L.yuk(q.p[0],q.p[2])+.030;if(q.p[1]<ze){q.p[1]=ze;q.v[1]=Math.abs(q.v[1])*.3}
  const hz=Math.hypot(q.v[0],q.v[2]);if(hz>.02)q.y=nr(kar(q.y,[q.v[0]/hz,0,q.v[2]/hz],1-Math.exp(-d*4)));let E=eks(q.y,kar([0,1,0],[q.v[0]/(hz||1),0,q.v[2]/(hz||1)],Math.min(.35,hz*.9)));
  /* tapped: two barrel rolls, then back under the carrier */
  if(e&&e<.9){const a=yum(0,.9,e)*12.566,k=Math.cos(a),l=Math.sin(a);E=[E[0],E[1].map((v,j)=>v*k+E[2][j]*l),E[2].map((v,j)=>v*k-E[1][j]*l)]}
  [B.x,B.y,B.z]=q.p;koy('KU',q.p,E,bk);/* its lamp lights the ground below */G.push([q.p[0],q.p[2],.052,-3.4*yum(.4,1.4,u)*Math.exp(-(q.p[1]-ze)*5)])});
 /* the tracker turns and tilts to keep the carrier in its dish */
 if(!yok){[A.x,A.z]=yer2(A.u,A.v);A.y=L.yuk(A.x,A.z);const pv=[A.x,A.y+.79*OD,A.z],by=[tp[0]-pv[0],tp[1]-pv[1],tp[2]-pv[2]];med.pan=nr(kar(med.pan||[0,0,1],nr([by[0],0,by[2]]),1-Math.exp(-(d||1)*7)));const eg=Math.atan2(by[1],Math.hypot(by[0],by[2]));med.eg=(med.eg??eg)+(eg-(med.eg??eg))*(1-Math.exp(-(d||1)*7));
 const PB=eks(med.pan,[0,1,0]),ce=Math.cos(med.eg),se=Math.sin(med.eg),KB=[PB[0].map((v,j)=>v*ce+PB[1][j]*se),PB[1].map((v,j)=>v*ce-PB[0][j]*se),PB[2]],ta=[A.x,A.y,A.z];koy('AY',ta,DU,OD,{dag:A.dag});koy('GV',ta,PB,OD,{dag:A.dag});koy('KF',pv,KB,OD,{dag:A.dag});G.push([A.x,A.z,.034,.8*(1-A.dag)]);
 if(A.dag<.05&&!med.git){const o=dok(KB,OD,pv,[.2,0,0]),v=[tp[0]-o[0],tp[1]-o[1],tp[2]-o[2]],s=(t*.35)%1/46;F.push({s:'IS',x:o[0]+v[0]*s,y:o[1]+v[1]*s,z:o[2]+v[2]*s,b:[v,[0,1,0],[0,0,1]],isik:.30+ke*.9,duz:1})}}}
 for(let i=yil.length;i--;){const y=yil[i];y.y-=y.v*d;const z=L.yuk(y.x,y.z);if(y.y<z){L.dalga(y.x,y.z,.8);yil.splice(i,1)}else if(y.y<1.6)F.push({s:'YI',x:y.x,y:y.y,z:y.z,b:DU,isik:1.3,duz:1})}
 F.golge=G;return F};
/* the sky is held for a moment and it comes down */
const gok=()=>{if(yil.length)return;for(let i=0;i<34;i++)yil.push({x:R()*1.7-.85,z:R()*1.5-.8,y:1.3+R()*2.6,v:1.1+R()*.7});c.bul('gok')};
/* ---- letters: a tap sinks one and lights it. all lit: the name grows into a skyline */
const harfBas=i=>{const h=hz[i];if(ilk<3||gec)return;if(c.tik)return c.tik(i);h.s=1;h.v=-1.3;L.dalga(zem.P[i][0],zem.P[i][1],1);if(hz.every(q=>q.s)&&!kule){kule=t;c.bul('harf')}};
/* 0 in the ground, standing when told to, each letter a moment after the one before */
const harfler=d=>{if(kule&&t-kule>5.5){kule=0;for(const h of hz)h.s=0}const g=vardi,sert=ilk<6||kule?1:.14;let en=0;hz.forEach((h,i)=>{const dur=!gec&&(sakin||ilk>2.25+i*.045&&t>kalk+i*.045&&t>gomuk);if(!dur)h.ses=false;else if(!h.ses){h.ses=true;if(!sakin&&g)L.dalga(zem.P[i][0],zem.P[i][1],ilk<6?.45:.12)}
 const he=!dur?0:kule&&t-kule>.4+i*.09?.11+.13*((i*37%11)/11):g?EXT*(h.s?1.5:1):0;if(sakin){h.b=he;h.g=h.s}else for(let q=0;q<2;q++){h.v+=((he-h.b)*150*(he?sert:1)-h.v*(he?sert<1?9.2:10:22))*d/2;h.b+=h.v*d/2}h.b=Math.max(h.b,-.05);if(!he&&Math.abs(h.b)<.0004&&Math.abs(h.v)<.004)h.b=h.v=0;h.g+=(h.s-h.g)*(1-Math.exp(-d*7));HB[i*4]=h.b;HB[i*4+1]=h.g;en=Math.max(en,h.b)});L.alan2=[zem.g/2,zem.h/2,kis(0,1,en/.03)];return en>.001};
/* ---- places: the letters sink and the carrier climbs away, the old land turns into the new one, then everybody arrives */
const baska=()=>{const A=Object.keys(YERLER).filter(k=>k!==yer);return A[R()*A.length|0]};
const gordu=k=>{let g=[];try{g=JSON.parse(localStorage.gezilen||'[]');if(!g.includes(k)){g.push(k);localStorage.gezilen=JSON.stringify(g)}localStorage.yer=k}catch{}return g.length};
async function gez(k){if(gec||gomuk===1e9||!YERLER[k]||k===yer||!L.hazir)return;gec={t};med.git=med.git||t;L.dalga(ad.x,ad.z,1.4);uyan();
 try{const is=iste(k);is.catch(()=>{});if(sakin){const r=await is;await L.yukle(r,true);otur(k,r);L.degis();gec=null;med=medBos();med.gel=t;c.yeniAd?.(k);ciz(0)}
  else{await bekle(()=>t-gec.t>.75&&HB[0]===0);const r=await is;await L.yukle(r);otur(k,r);L.mk[0]=ad.x;L.mk[1]=ad.z;c.yeniAd?.(k);gec.m=t;await bekle(()=>L.mo>=1);L.degis();gec.m=0;await bekle(()=>t-med.git>1.5);med=medBos();med.gel=t;gec=null;kalk=t+.05;c.vardi?.()}
  if(gordu(k)>=5)c.bul('gezgin')}catch(e){console.error(e);gec=null;med=medBos();med.gel=t;kalk=t;c.yeniAd?.(yer,true)}}
/* the same place again with other letters or another size */
let yenI=0,yenS=Promise.resolve();const yenile=()=>{const no=++yenI;return yenS=yenS.then(async()=>{if(!sakin)await bekle(()=>!gec);if(no!==yenI)return;M=maske();const k=yer,g0=gomuk<1e9?gomuk:0;if(!sakin){gomuk=1e9;uyan();await bekle(()=>HB[0]===0||t<1)}const r=await iste(k);await L.yukle(r,sakin);otur(k,r);L.degis();if(!sakin)for(const q in CAN)CAN[q].dag=0;if(gomuk===1e9)gomuk=g0;kalk=t;if(sakin)ciz(0)}).catch(e=>{console.error(e);if(gomuk===1e9)gomuk=0})};
/* ---- quality: [pixels per css pixel, share of the points]. phones are slowed by the number of points, hardly by pixels, so sharpness goes last.
   it steps down only if frames really come late, and tries again later */
const KAT=L.tel?[[2.5,1],[2.5,.82],[2.25,.68],[2,.56],[1.75,.46],[1.5,.38]]:[[1.5,1],[1.25,.9],[1,.75],[.8,.55]];let kat=0,kd=[],kz=0,tavan=0,cikti=false,rp=16.7,yavas=false;try{kat=kis(0,KAT.length-1,+(sessionStorage.kat??(L.tel?1:0)))}catch{}
const boyut=()=>{W=innerWidth;H=c.gos.clientHeight||innerHeight;L.boyut(KAT[kat][0]);L.pay=KAT[kat][1]};
const katGec=n=>{kat=n;kd=[];kz=t;try{sessionStorage.kat=n}catch{}boyut()};
/* rp: how often the screen refreshes. fast screens get every second frame, the rest every one */
const adim=()=>yavas?33.4:rp<9.5?2*rp:rp<13?rp:16.7;
/* a phone saving its battery only gives 30 frames, whatever is drawn: found out before drawing starts */
const nabiz=()=>new Promise(r=>{const A=[];let o=0;const k=z=>{if(o)A.push(z-o);o=z;if(A.length<7)return requestAnimationFrame(k);yavas=A.sort((a,b)=>a-b)[1]>28;r()};document.hidden||sakin?r():requestAnimationFrame(k)});
let kay=0;addEventListener('scroll',()=>{kay=performance.now()},{passive:true});
const olcum=ms=>{if(gec||ilk<4||t-kz<1.2||ms>250||performance.now()-kay<700){kd=[];return}kd.push(ms);if(kd.length<50)return;const s=kd.sort((a,b)=>a-b),h=adim(),or=s[25],gc=s.filter(x=>x>h*1.35).length;kd=[];/* battery saving switched on during the visit: always 30, whatever is drawn */if(!yavas&&kat===KAT.length-1&&or>31&&or<36){yavas=true;katGec(L.tel?1:0);return}if((or>h*1.2||gc>12)&&kat<KAT.length-1){if(cikti)tavan=kat+1;cikti=false;katGec(Math.min(KAT.length-1,kat+(or>h*1.9?2:1)))}else if(or<h*1.08&&gc<3&&kat>tavan&&t-kz>12){cikti=true;katGec(kat-1)}};
/* ---- frame */
function ciz(d){if(!zem){const k=c.kamera(W,H,ad);L.ciz(t,d,k,{ton:k.ton});return}const k=c.kamera(W,H,ad),g=c.goz(),w=1-Math.exp(-d*2.4);if(!S||sakin){S={...k,ton:[...k.ton]};if(!sakin&&!k.ka)S.ey=.54;L.yo0=k.yo;HZ={}}else{/* below the first screen the camera drifts after the scroll, it does not chase it */const o=gec?.m?2.6:g?2.8:1.5,x=o*d,az=1/(1+x+.48*x*x+.235*x*x*x);S.k+=(k.k-S.k)*(1-Math.exp(-d*1.3));for(const e in k)if(e!=='ton'&&e!=='k'){const f=S[e]-k[e],v=HZ[e]||0,m=(v+o*f)*d;HZ[e]=(v-o*m)*az;S[e]=k[e]+(f+m)*az}for(let i=0;i<3;i++)S.ton[i]+=(k.ton[i]-S.ton[i])*w}
 /* the name and its neighbours wait until the camera is back in its place: risen under its nose they would flash */if(!g)vardi=false;else if(!vardi&&(sakin||Math.hypot(S.x-k.x,S.z-k.z,S.d-k.d)<.2))vardi=true;
 const s={...S,yo:S.yo+donus[0]+(sakin?0:Math.sin(t*.13)*.055),ey:kis(.10,1.5,S.ey+donus[1]*(1-S.ka)+(sakin?0:Math.sin(t*.19)*.012))};
 hed=null;if(far.var&&t-far.z<8&&!gec)for(let y=far.y;y<H&&!hed;y+=Math.max(20,H/26))hed=L.vur(far.x,y);
 /* below the first screen a scan crosses the view every few seconds */
 if(!sakin){if(!g&&!gec&&t>tarS+6.2){tarS=t;const a=S.yo+(R()-.5)*1.6;tarY=[Math.sin(a),Math.cos(a)];if(R()<.5)tarY=tarY.map(v=>-v)}}const tu=(t-tarS)/3.4,tar=[...tarY,-1.15+2.3*tu,g||tu>1?0:Math.min(1,tu*8,(1-tu)*5)];
 /* drops fall at random spots, whatever the pointer does */
 if(!sakin&&g&&!gec&&t>nextD&&ilk>3){nextD=t+.9+R()*1.6;L.dalga(s.x+(R()-.5)*s.d*1.1,s.z+(R()-.5)*s.d*1.1,.35+R()*.5)}
 /* pressed: the ground turns into a whirlpool around the pointer */
 gy=gyH?Math.min(1,gy+d*.62):gy*Math.exp(-d*5);if(gyH&&hed){L.girdap[0]+=(hed[0]-L.girdap[0])*(1-Math.exp(-d*7));L.girdap[1]+=(hed[1]-L.girdap[1])*(1-Math.exp(-d*7))}L.girdap[2]=gy<.002?0:gy*gy*(3-2*gy);L.girdap[3]=gyH?L.girdap[3]+d*(1.5+gy*4.5):L.girdap[3]*Math.exp(-d*4);
 ucus+=(ucusH-ucus)*(1-Math.exp(-d*(ucusH?1.6:3.2)));if(ucus<.001)ucus=0;const yazi=harfler(d);gorun+=((vardi?1:0)-gorun)*(1-Math.exp(-d*(vardi?2.2:6)));if(gorun>.995)gorun=1;else if(gorun<.005)gorun=0;const fig=(sakin?g:gorun>.02)?canlar(d):[];if(gorun<1&&!sakin)for(const f of fig)f.isik=(f.isik??1)*gorun;
 /* the moon and a falling star keep to the first screen, away from the text below */
 const te=W<760;L.ay=te?[...(c.kok?[-.17,-.035]:[-.135,-.115]),.027,gorun]:[-.70,-.085,.040,gorun];if(!sakin&&gorun>.9&&t>yildizS){yildizS=t+8+R()*9;yildizB=[t,(R()-.35)*(te?.3:.9),te?.02-R()*.12:.05-R()*.05]}
 {const y=(t-yildizB[0])/.95;L.kayan=y<1&&y>=0?[yildizB[1]-y*.17*.857,yildizB[2]-y*.17*.515,.10,Math.sin(y*Math.PI)*.8*gorun]:[0,0,.1,0]}
 L.pay=KAT[kat][1]*(L.tel?.62+.38*gorun:1);L.ciz(t,d,s,{hed:sakin?null:hed,ka:S.ka,isik:S.k*(W<760?.8+.2*gorun:1),ton:S.ton,harf:HB,fig,ucus,tar,yazi});if(g||!bitti)isim();c.kare?.(s,hed,t,d)}
/* one step for every frame the screen can use, at most about 60 a second */
L.duz=()=>{bitti=true;kok.classList.remove('lidar');c.h1.style.cssText='';c.tuv.style.opacity=0};
let hz0=0;function kare(z){ra=0;if(L.kayip)return;rp+=(kis(4,20,z-hz0)-rp)*.1;hz0=z;if(rp<9.5&&z-son<rp*1.5)return uyan();const ham=Math.max(0,z-son)/1000,d=Math.min(ham,.05);son=z;t+=d;olcum(z-MS);MS=z;
 if(L.hazir){ilk+=Math.min(ham,.25)*(c.hizli?.()?2.5:1);if(ilk<2.2)L.ge=Math.max(L.ge,yum(.1,2,ilk));else L.ge=1;if(med.gel===null&&ilk>2.35)med.gel=t;if(gec?.m)L.mo=Math.min(1,(t-gec.m)/1.9)}
 for(let i=BEK.length;i--;)if(BEK[i][0]())BEK.splice(i,1)[0][1]();
 if(!tut){donus[0]+=hizD*d;hizD*=Math.exp(-d*2.2);donus[0]*=Math.exp(-d*(c.goz()?.35:0));donus[1]*=Math.exp(-d*1.1)}ciz(d);uyan()}
const uyan=()=>{if(!ra&&!sakin&&!document.hidden)ra=requestAnimationFrame(kare)};
/* ---- start and pointer */
const basla=async()=>{const q=new URLSearchParams(location.search).get('yer'),e=(()=>{try{return localStorage.yer}catch{}})();yer=e;const k=Object.hasOwn(YERLER,q)?q:baska();yer='';c.yeniAd?.(k);boyut();ciz(0);
 try{await Promise.all([nabiz(),document.fonts.load('700 100px UfukAd'),document.fonts.load('700 100px Ufuk')]);M=maske();const r=await iste(k);yeniM=false;await L.yukle(r,true);otur(k,r);L.degis();kok.classList.add('hazir')}catch(e){console.error(e);kok.classList.remove('lidar');return}
 if(sakin){L.ge=1;med.gel=0}gordu(k);let bz=0,ilkO=true;new ResizeObserver(()=>{if(ilkO){ilkO=false;if(innerWidth===W&&H===(c.gos.clientHeight||innerHeight))return}if(innerWidth===W&&Math.abs(innerHeight-H)<130&&L.tel)return;boyut();clearTimeout(bz);bz=setTimeout(yenile,220)}).observe(c.gos);
 if(sakin){ciz(0);let n=0;addEventListener('scroll',()=>{cancelAnimationFrame(n);n=requestAnimationFrame(()=>ciz(0))},{passive:true});return}
 document.addEventListener('visibilitychange',()=>{son=MS=performance.now();kd=[];uyan()});son=MS=performance.now();uyan()};
/* what stands under a screen point: a resident, or a letter */
const kutusu=q=>{const a=L.iz(q.x,q.y-q.alt,q.z),u=L.iz(q.x,q.y+q.boy,q.z),G=L.goz,o=Math.hypot(G[0]-q.x,G[1]-q.y,G[2]-q.z),w=Math.max(48,q.en/o*H*.95),h=Math.max(48,a[1]-u[1]+8);return a[2]>.1?[a[0]-w/2,(a[1]+u[1]-h)/2,w,h]:null};
const isabet=(X,Y)=>{if(!c.goz()||gec||ilk<3)return null;/* the carrier first: a small drone passing in front of it must not take its tap */for(const k of['tasiyici',...Object.keys(CAN)]){const q=CAN[k];if(q.gizli||q.dag>.6)continue;const r=kutusu(q);if(r&&X>r[0]&&X<r[0]+r[2]&&Y>r[1]&&Y<r[1]+r[3])return{ad:k,ac:()=>q.ac(q)}}
 const v=L.vur(X,Y);if(!v)return null;const s=Math.sin(ad.yo),k=Math.cos(ad.yo),x=v[0]-ad.x,z=v[1]-ad.z,u=k*x-s*z,w=s*x+k*z;for(let i=0;i<zem.L.length;i++){const l=zem.L[i];if(Math.abs(u-l.x)<l.w/2&&Math.abs(w-l.y)<l.h*.42)return{ad:'harf'+i,ac:()=>harfBas(i)}}return null};
if(!sakin){const bos=e=>!e.target.closest?.('a,button,summary,.proje,.kare,#bar,input,select,.toprak'),nal=e=>{far.x=e.clientX;far.y=e.clientY;far.z=t;far.var=true};let z1=0,z2=0;
 const kes=()=>{clearTimeout(z1);b=secili=null;tut=false;gyH=0;kok.classList.remove('tut')};
 addEventListener('pointerdown',e=>{nal(e);surdu=false;secili=null;if(e.button||!bos(e)||!L.hazir)return;const v=L.vur(e.clientX,e.clientY);if(e.target.closest('.gosterge'))secili=isabet(e.clientX,e.clientY);b={x:e.clientX,y:e.clientY,s:e.clientX,v,m:e.pointerType==='mouse',d1:donus[1]};clearTimeout(z1);if(secili&&!secili.ad.startsWith('harf'))return;z1=setTimeout(()=>{if(!b||tut)return;surdu=true;if(v){L.girdap[0]=v[0];L.girdap[1]=v[1];gyH=1}else if(c.goz()&&e.target.closest('.gosterge'))gok()},v?650:800)});
 addEventListener('pointermove',e=>{nal(e);if(e.pointerType==='mouse'&&!b&&performance.now()-z2>90&&c.goz()){z2=performance.now();const i=e.target.closest?.('.gosterge')&&isabet(e.clientX,e.clientY);c.gos.style.cursor=i?'pointer':''}if(!b||gyH)return;const dx=e.clientX-b.x,dy=e.clientY-b.y;if(!tut&&Math.hypot(dx,dy)>9){clearTimeout(z1);if(b.m||Math.abs(dx)>Math.abs(dy)){tut=surdu=true;kok.classList.add('tut')}else b=secili=null}if(tut){const s=(e.clientX-b.s)*-.0042;b.s=e.clientX;donus[0]+=s;hizD=hizD*.7+s*60*.3;if(b.m)donus[1]=kis(-.35,.9,b.d1+dy*.0034)}},{passive:true});
 addEventListener('pointerup',e=>{if(gyH){const g=gy;L.dalga(L.girdap[0],L.girdap[1],-.5-g);if(g>.93)c.bul('girdap');if(g>.6){c.sars?.();navigator.vibrate?.(28)}}else if(b&&!tut&&!surdu){if(secili)secili.ac();else if(b.v)L.dalga(b.v[0],b.v[1],.5)}if(e.pointerType!=='mouse')far.var=false;kes()});addEventListener('pointercancel',()=>{far.var=false;kes()});addEventListener('blur',kes);kok.addEventListener('pointerleave',()=>{far.var=false})}
/* for tests: where a resident is on screen right now */
c.gos.nerede=k=>CAN[k]&&kutusu(CAN[k]);c.gos.L=L;
return{L,gez,yenile,gomul(ms){gomuk=t+ms/1000},baska,gok,basla,uyan,get yer(){return yer},get mesgul(){return!!gec},get ilk(){return ilk},get kat(){return KAT[kat]},havalan(ms){ucusH=1;setTimeout(()=>{ucusH=0;for(let i=0;i<6;i++)L.dalga(R()*1.4-.7,R()*1.4-.7,1.6)},ms)},dalga:(X,Y,g)=>{if(!L.hazir||sakin)return;const v=L.vur(X,Y);if(v)L.dalga(v[0],v[1],g)}}}
