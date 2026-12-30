"""Turns a real place into the map the lidar scene reads.

    python konum.py goreme 38.6431 34.8289 4 "Göreme"      name, latitude, longitude, width in km, label

Heights: Terrain Tiles on AWS (SRTM, EU-DEM). Nothing comes from OpenStreetMap, so no credit is due to it.
Writes konum/<name>.webp: top half is height (red, green: 16 bit), bottom half marks the sea (green)."""
import sys,math,io,json,os,urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
ad,la,lo,km,etiket=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),sys.argv[5];N=640
KOK=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'konum');os.makedirs(KOK,exist_ok=True)
AL=lambda u,d=None,z=40:urllib.request.urlopen(urllib.request.Request(u,data=d,headers={'User-Agent':'lidar-scene-map/1.0'}),timeout=z).read()
# square of km x km around the point, north up
dla=km/2/111.32;dlo=dla/math.cos(math.radians(la));lat=np.linspace(la+dla,la-dla,N);lon=np.linspace(lo-dlo,lo+dlo,N)
z=min(14,max(9,round(math.log2(40075*math.cos(math.radians(la))/256/(km/N)))));n=2**z
X=(lon+180)/360*n*256;Y=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n*256
x0,x1,y0,y1=int(X[0]//256),int(X[-1]//256),int(Y[0]//256),int(Y[-1]//256)
K=[(x,y) for y in range(y0,y1+1) for x in range(x0,x1+1)]
with ThreadPoolExecutor(6) as p:R=list(p.map(lambda k:np.asarray(Image.open(io.BytesIO(AL(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{k[0]}/{k[1]}.png'))).convert('RGB'),float),K))
T=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
for (x,y),a in zip(K,R):T[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
def ara(A,yy,xx):
    yy=np.clip(yy,0,A.shape[0]-1.001);xx=np.clip(xx,0,A.shape[1]-1.001);i,j=yy.astype(int),xx.astype(int);f,g=yy-i,xx-j
    return A[i,j]*(1-f)*(1-g)+A[i+1,j]*f*(1-g)+A[i,j+1]*(1-f)*g+A[i+1,j+1]*f*g
yy,xx=np.meshgrid(Y-y0*256,X-x0*256,indexing='ij');h=ara(T,yy-.5,xx-.5)
# source data is stepped at whole metres: a light blur removes the terraces
g=np.exp(-.5*(np.arange(-3,4)/1.25)**2);g/=g.sum();P=np.pad(h,3,'edge');P=np.apply_along_axis(lambda r:np.convolve(r,g,'valid'),1,P);h=np.apply_along_axis(lambda r:np.convolve(r,g,'valid'),0,P)
az,cok=float(h.min()),float(h.max());u=np.round((h-az)/(cok-az)*65535).astype(int);bos=np.zeros((N,N),np.uint8)
ust=np.dstack([u>>8,u&255,bos]).astype(np.uint8);alt=np.dstack([bos,(h<.6).astype(np.uint8)*255,bos])
D=os.path.join(KOK,ad+'.webp');Image.fromarray(np.vstack([ust,alt])).save(D,lossless=True,quality=100,method=5)
m={'ad':etiket,'lat':la,'lon':lo,'km':km,'az':round(az,1),'cok':round(cok,1),'orta':round(float(h[N//2,N//2]),1)};L=os.path.join(KOK,'konumlar.json')
j=json.load(open(L,encoding='utf8')) if os.path.exists(L) else {};j[ad]=m;json.dump(j,open(L,'w',encoding='utf8'),ensure_ascii=False,indent=1);print(ad,m,os.path.getsize(D)//1024,'KB, karo',z)
