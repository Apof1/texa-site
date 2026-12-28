# Builds ../index.html from the texts below, the animated drawings of the GitHub cards and sablon.html.
import os,re,sys,html,hashlib,json
B=os.path.dirname(os.path.abspath(__file__)); K=os.path.join(B,'..','..','profiller','github','kaynak'); sys.path.insert(0,K)
import kartlar as k
from banner import text
e=html.escape
GH='https://github.com/Apof1/'
G=[
('ucanlar','Hava araçları','gok',[
 ('quadplane','Quadplane','Drone gibi kalkıp uçak gibi giden bir araç.',['AWR-721 halka açık, boş bir gövde tasarımı. Ben ona can verdim, bir de görev. İçinde Pixhawk var, gövdeyi 3B yazıcıdan bastım.'],['Pixhawk','3B baskı','PETG'],[],k.plane),
 ('teknofest','TEKNOFEST 2024','İki takımın kaptanıydım: bir İHA, bir roket.',['İlk takımda sessiz pervaneli bir İHA yaptık ve performans ödülü aldık. Liseler arası roket yarışmasına da diğer takımla girdik. Orada aviyonik ve yer istasyonuyla uğraştım.'],['Aviyonik','Telemetri','Yer istasyonu'],[],k.rocket),
]),
('gorenler','Görüntü işleme','kahve',[
 ('hedef','Hedef takip sistemi','Kamera hedefi buluyor, iki servo ona dönüyor.',["Görüntü işleme bilgisayarda çalışıyor. Hedefin biraz sonra nerede olacağını tahmin edip servo açısına çeviriyor, servoları Arduino sürüyor. Uzaklık ve durum LCD ekranda yazıyor."],['Python','OpenCV','Arduino'],[("GitHub'da gör",GH+'DusmanGoruldu')],k.track),
 ('ipcam','IP kamera','İnsan görünce telefona haber veren kamera.',["Görüntü işleme tabanlı bir IP kamera sistemi, Raspberry Pi 5 üzerinde çalışıyor. İnsanı cihazın kendisi tanıyor, görüntü dışarıdaki bir sunucuya gitmiyor. Kayıt olaydan 10 saniye öncesinden başlıyor.",'Canlı izlemek ve kayıtlara bakmak için kendi Android uygulaması var.'],['Raspberry Pi 5','Hailo-8','Python'],[],k.cam),
 ('opencv','OpenCV denemelerim','Görüntü işlemeye bunlarla başladım.',['El ve yüz tanıma gibi küçük Python denemeleri. Hedef takip sistemi de bunların üzerine geldi.'],['Python','OpenCV'],[("GitHub'da gör",GH+'My-OpenCV-Projects')],k.vision),
]),
('elde','Elektronik','mor',[
 ('passa','PasSA','Yüksek yetki gerektiren kapılar için geçiş sistemi.',['Kartını okutuyorsun, yetkin varsa kapı açılıyor. Giriş ve çıkışlar isim ve saatle kaydediliyor. Devresi, yazılımı ve mobil uygulaması var.'],['ESP32','NFC','Ethernet'],[],k.door),
 ('keychains','Anahtarlıklar','Ekranındaki gözler etrafa bakıyor.',['İçinde ESP32-C3, 1,69 inçlik renkli bir ekran ve hareket sensörü var. Üç ayrı kasası var: taktik, kedi ve pastel gotik. Çizim dosyaları da repoda.'],['ESP32-C3','Fusion 360','3B baskı'],[("GitHub'da gör",GH+'Keychains')],k.key),
]),
('ekranda','Yazılım','sari',[
 ('gunugelince','Günü Gelince','İleri tarihli mektup yazılan site.',['Mektup daha cihazındayken şifreleniyor. İlk beş saat düzeltebiliyorsun, sonra mühürleniyor. Seçtiğin gün gelene kadar yazan da okuyamıyor.','Site hâlâ deneme aşamasında, gerçek mektup yazma.'],['TypeScript','Cloudflare'],[('gunugelince.com','https://gunugelince.com'),("GitHub'da gör",GH+'GunuGelince')],k.letter),
 ('ucus','Uçuş sayfası',"Projeleri drone'la gezdiğin 3B sayfa.",["Aşağı kaydırdıkça drone tarlanın üstünde uçuyor, hava kararıyor, projeler sırayla geliyor. Kumandayı alıp kendin de uçurabilirsin."],['Three.js','WebGL'],[('Uçuşu aç','ucus/')],None),
 ('panom','Panom','Kendi telefonum için yaptığım ana ekran.',["44 widget ve bir günlük planlayıcı var. \"Yarın 3'te toplantı\" yazınca günü ve saati kendisi anlıyor. İçinde Piksel adında bir kedi yaşıyor, uyurken gününü rüyasında görüyor."],['React Native','Kotlin'],[("GitHub'da gör",GH+'Panom-app')],k.cat),
 ('companion','MCP Companion','Yapay zekâyla Minecraft oynamak için mod.',['Oyunda sohbete ne istediğini yazıyorsun. Gidip odun topluyor, maden kazıyor, küçük bir ev yapıyor. MCP Fabric modunun üzerine kurdum.'],['TypeScript','Fabric'],[('Modrinth','https://modrinth.com/mod/mcp-companion'),("GitHub'da gör",GH+'mcpfabric')],k.mine),
 ('burdayim','Burdayım','QR kodla yoklama uygulaması.',['Hoca kodu yansıtıyor, öğrenciler okutuyor. Kod 5 saniyede bir değişiyor.','Elif Eylül Eryılmaz, Eylül Yağmur Gazelci ve Yağmur Akdağ geliştirdi, projeyi ben yönettim.'],['Web','Postgres'],[('Siteye git','https://burdayimapp.vercel.app')],k.qr),
])]
ILERI={'track':'','door':'-1.6s','rocket':'','vision':'-1.8s'}
def resim(f):
    if f is None: return '<img src="img/paylasim.jpg" alt="" width="1200" height="630" loading="lazy">'
    b,c=f(k.D); b=b.replace('id="v"','id="kv"').replace('url(#v)','url(#kv)')
    d=ILERI.get(f.__name__); bas=f'svg *{{animation-delay:{d}!important}}' if d else ''
    s=f':host{{display:block}}svg{{display:block;width:100%;height:100%;overflow:hidden}}{c}{bas}:host(:not([oyna])) *{{animation-play-state:paused!important}}@media(prefers-reduced-motion:reduce){{*{{animation-play-state:paused!important}}}}'
    return f'<div class="cizim"><template shadowrootmode="open"><style>{s}</style><svg viewBox="0 0 180 180" aria-hidden="true">{b}</svg></template></div>'
def satir(p,renk):
    id,ad,kisa,par,arac,bag,f=p
    dis=lambda u:' target="_blank" rel="noopener"' if u.startswith('http') else ''
    bg=''.join(f'<a href="{u}"{dis(u)}>{e(t,False)}</a>' for t,u in bag)
    genis='<a class="genis" href="ucus/" tabindex="-1" aria-hidden="true"><img src="img/paylasim.jpg" alt="" width="1200" height="630" loading="lazy"></a>' if f is None else ''
    return f'''<details class="proje {renk}" name="proje" id="{id}">
<summary><span class="resim{" foto" if f is None else ""}">{resim(f)}</span><span class="ad"><h3>{e(ad,False)}</h3><span class="kisa">{e(kisa,False)}</span></span><svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary>
<div class="ic">{genis}{"".join(f"<p>{e(x,False)}</p>" for x in par)}<ul class="arac">{"".join(f"<li>{e(x,False)}</li>" for x in arac)}</ul>{f'<p class="bag">{bg}</p>' if bg else ""}</div>
</details>'''
projeler=''.join(f'<section class="grup {r}" id="{i}" data-ad="{a}"><h2>{a}</h2>\n'+'\n'.join(satir(p,r) for p in L)+'\n</section>\n' for i,a,r,L in G)
IC=lambda n:re.search(r'<path d="([^"]+)"',open(os.path.join(K,'ikon',n+'.svg'),encoding='utf8').read())[1]
AR=[('python','Python','#3776ab'),('c','C ve C++','#5c6bc0'),('opencv','OpenCV','#5c3ee8'),('stmicroelectronics','STM32','#03789c'),('espressif','ESP32','#c4302b'),('arduino','Arduino','#00797d'),('raspberrypi','Raspberry Pi','#c51a4a'),('nvidia','Jetson','#4e7d00'),(None,'Pixhawk','#b55300'),('autodesk','Fusion 360','#d1481f'),('dassaultsystemes','SolidWorks','#c8102e'),('typescript','TypeScript','#3178c6'),('react','React Native','#107a94'),('linux','Linux','#5a6675'),('git','Git','#cf4027')]
PIX='M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5M9 9h6v6H9z'
rozet=''.join(f'<li style="--r:{c}"><svg viewBox="0 0 24 24" aria-hidden="true">'+(f'<path d="{IC(i)}"/>' if i else f'<path d="{PIX}" fill="none" stroke="currentColor" stroke-width="2.4"/>')+f'</svg>{t}</li>' for i,t,c in AR)
s=open(os.path.join(B,'sablon.html'),encoding='utf8').read().replace('{{PROJELER}}',projeler).replace('{{ROZET}}',rozet)
for f in('ana.css','ana.js'): s=s.replace(f'"{f}"',f'"{f}?v={hashlib.sha1(open(os.path.join(B,"..",f),"rb").read()).hexdigest()[:8]}"')
assert '{{' not in s
open(os.path.join(B,'..','index.html'),'w',encoding='utf8',newline='\n').write(s); print(len(s)//1024,'KB',s.count('<details'),'proje')
