# Builds ../index.html from the texts below, the animated drawings of the GitHub cards and sablon.html.
import os,re,sys,html,hashlib,json
B=os.path.dirname(os.path.abspath(__file__)); K=os.path.join(B,'..','..','profiller','github','kaynak'); sys.path.insert(0,K)
import kartlar as k
# the exam reader: an answer sheet, a light passes over it and the marks are recognised one row after another
def optik(t):
    X=[70,90,110,130]; dolu=[1,3,0,2,1]; s='<rect x="34" y="16" width="112" height="148" rx="7" fill="#f4f6fa"/>'
    s+=''.join(f'<rect x="{x}" y="{y}" width="11" height="11" fill="#11161d"/>' for x,y in((41,23),(128,23),(41,146),(128,146)))
    s+='<path d="M62 28h54" stroke="#aab3c2" stroke-width="5" stroke-linecap="round"/>'
    for r,c in enumerate(dolu):
        y=50+r*20; s+=f'<path d="M46 {y}h9" stroke="#8b95a6" stroke-width="4" stroke-linecap="round"/>'
        s+=''.join(f'<circle cx="{x}" cy="{y}" r="6.5" fill="{"#11161d" if i==c else "none"}" stroke="#11161d" stroke-width="1.8"/>' for i,x in enumerate(X))
        s+=f'<circle class="ok{r}" cx="{X[c]}" cy="{y}" r="10" fill="none" stroke="{k.GRN}" stroke-width="3.2"/>'
    s+=f'<g class="isik"><rect x="24" y="38" width="132" height="4" rx="2" fill="{k.GRN}"/><rect x="24" y="20" width="132" height="18" fill="{k.GRN}" opacity=".14"/></g>'
    c='.isik{animation:is 5s ease-in-out infinite -3.2s}@keyframes is{0%,6%{transform:translateY(-14px)}50%,100%{transform:translateY(112px)}}'
    return s,c+''.join(f'.ok{r}{{animation:o{r} 5s infinite -3.2s}}@keyframes o{r}{{0%,{16+r*7}%{{opacity:0}}{20+r*7}%,94%{{opacity:1}}100%{{opacity:0}}}}' for r in range(5))
from banner import text
e=html.escape
GH='https://github.com/Apof1/'
G=[
('ucanlar','Hava araçları','gok',[
 ('quadplane','Quadplane','Drone gibi kalkıp uçak gibi giden bir araç.',['AWR-721 halka açık, boş bir gövde tasarımı. Ben ona can verdim, bir de görev. İçinde Pixhawk var, gövdeyi 3B yazıcıdan bastım.'],['Pixhawk','3B baskı','PETG'],[],k.plane),
 ('teknofest','TEKNOFEST 2024','İki takımın kaptanıydım: bir İHA, bir roket.',['İlk takımda sessiz pervaneli bir İHA yaptık ve performans ödülü aldık. Liseler arası roket yarışmasına da diğer takımla girdik. Orada aviyonik ve yer istasyonuyla uğraştım.'],['Aviyonik','Telemetri','Yer istasyonu'],[],k.rocket),
]),
('gorenler','Görüntü işleme','kahve',[
 ('hedef','Hedef takip sistemi','Kamera hedefi buluyor, iki servo ona dönüyor.',["Görüntü işleme bilgisayarda çalışıyor. Hedefin biraz sonra nerede olacağını tahmin edip servo açısına çeviriyor, servoları Arduino sürüyor. Uzaklık ve durum LCD ekranda yazıyor."],['Python','OpenCV','Arduino'],[("GitHub'da gör",GH+'HedefTakip')],k.track),
 ('ipcam','IP kamera','İnsan görünce telefona haber veren kamera.',["Görüntü işleme tabanlı bir IP kamera sistemi, Raspberry Pi 5 üzerinde çalışıyor. İnsanı cihazın kendisi tanıyor, görüntü dışarıdaki bir sunucuya gitmiyor. Kayıt olaydan 10 saniye öncesinden başlıyor.",'Canlı izlemek ve kayıtlara bakmak için kendi Android uygulaması var.'],['Raspberry Pi 5','Hailo-8','Python'],[],k.cam),
 ('opencv','OpenCV denemelerim','Görüntü işlemeye bunlarla başladım.',['El ve yüz tanıma gibi küçük Python denemeleri. Hedef takip sistemi de bunların üzerine geldi.'],['Python','OpenCV'],[("GitHub'da gör",GH+'My-OpenCV-Projects')],k.vision),
]),
('elde','Elektronik','mor',[
 ('passa','PasSA','Yüksek yetki gerektiren kapılar için geçiş sistemi.',['Kartını okutuyorsun, yetkin varsa kapı açılıyor. Giriş ve çıkışlar isim ve saatle kaydediliyor. Devresi, yazılımı ve mobil uygulaması var.'],['ESP32','NFC','Ethernet'],[],k.door),
 ('keychains','Anahtarlıklar','Ekranındaki gözler etrafa bakıyor.',['İçinde ESP32-C3, 1,69 inçlik renkli bir ekran ve hareket sensörü var. Üç ayrı kasası var: taktik, kedi ve pastel gotik. Çizim dosyaları da repoda.'],['ESP32-C3','Fusion 360','3B baskı'],[("GitHub'da gör",GH+'Keychains')],k.key),
]),
('ekranda','Yazılım','sari',[
 ('gunugelince','Günü Gelince','İleri tarihli mektup yazılan site.',['Mektup daha cihazındayken şifreleniyor. İlk beş saat düzeltebiliyorsun, sonra mühürleniyor. Seçtiğin gün gelene kadar yazan da okuyamıyor.','Site hâlâ deneme aşamasında, gerçek mektup yazma.'],['TypeScript','Cloudflare'],[('gunugelince.com','https://gunugelince.com'),("GitHub'da gör",GH+'GunuGelince')],k.letter),
 # hidden for now, take the # away to bring it back
 #('optik-okuyucu','Optik okuyucu','Test kâğıtlarını telefon fotoğrafından okuyor.',['Cevap kutusunu indirip sınav kâğıdına koyuyorsun, sonra kâğıtların fotoğraflarını yüklüyorsun. İsimleri, numaraları ve işaretleri okuyup notları Excel tablosu olarak veriyor.','Fotoğraflar cihazından çıkmıyor. Sayfa Türkçe.'],['JavaScript','Tesseract'],[('Okuyucuyu aç','optik/')],optik),
 ('ucus','Uçuş sayfası',"Projeleri drone'la gezdiğin 3B sayfa.",["Aşağı kaydırdıkça drone tarlanın üstünde uçuyor, hava kararıyor, projeler sırayla geliyor. Kumandayı alıp kendin de uçurabilirsin."],['Three.js','WebGL'],[('Uçuşu aç','ucus/')],None),
 ('panom','Panom','Kendi telefonum için yaptığım ana ekran.',["44 widget ve bir günlük planlayıcı var. \"Yarın 3'te toplantı\" yazınca günü ve saati kendisi anlıyor. İçinde Piksel adında bir kedi yaşıyor, uyurken gününü rüyasında görüyor."],['React Native','Kotlin'],[("GitHub'da gör",GH+'Panom-app')],k.cat),
 ('companion','MCP Companion','Yapay zekâyla Minecraft oynamak için mod.',['Oyunda sohbete ne istediğini yazıyorsun. Gidip odun topluyor, maden kazıyor, küçük bir ev yapıyor. MCP Fabric modunun üzerine kurdum.'],['TypeScript','Fabric'],[('Modrinth','https://modrinth.com/mod/mcp-companion'),("GitHub'da gör",GH+'mcpfabric')],k.mine),
 ('burdayim','Burdayım','QR kodla yoklama uygulaması.',['Hoca kodu yansıtıyor, öğrenciler okutuyor. Kod 5 saniyede bir değişiyor.','Elif Eylül Eryılmaz, Eylül Yağmur Gazelci ve Yağmur Akdağ geliştirdi, projeyi ben yönettim.'],['Web','Postgres'],[('Siteye git','https://burdayimapp.vercel.app')],k.qr),
])]
ILERI={'track':'','door':'-1.6s','rocket':'','vision':'-1.8s'}
def resim(f):
    if f is None: return '<img src="img/paylasim-k.webp" alt="" width="420" height="221" loading="lazy" decoding="async">'
    b,c=f(k.D); b=b.replace('id="v"','id="kv"').replace('url(#v)','url(#kv)')
    d=ILERI.get(f.__name__); bas=f'svg *{{animation-delay:{d}!important}}' if d else ''
    s=f':host{{display:block}}svg{{display:block;width:100%;height:100%;overflow:hidden}}{c}{bas}:host(:not([oyna])) *{{animation-play-state:paused!important}}:host([dur]) *{{animation:none!important}}[width="164"][height="136"]{{rx:28px;fill:color-mix(in srgb,var(--r) 5%,transparent)}}@media(prefers-reduced-motion:reduce){{*{{animation-play-state:paused!important}}}}'
    return f'<div class="cizim"><template shadowrootmode="open"><style>{s}</style><svg viewBox="0 0 180 180" aria-hidden="true">{b}</svg></template></div>'
def satir(p,renk):
    id,ad,kisa,par,arac,bag,f=p
    dis=lambda u:' target="_blank" rel="noopener"' if u.startswith('http') else ''
    bg=''.join(f'<a href="{u}"{dis(u)}>{e(t,False)}</a>' for t,u in bag)
    genis='<a class="genis" href="ucus/" tabindex="-1" aria-hidden="true"><img src="img/paylasim.webp" alt="" width="960" height="504" loading="lazy" decoding="async"></a>' if f is None else ''
    return f'''<details class="proje {renk}" name="proje" id="{id}">
<summary><span class="resim{" foto" if f is None else ""}">{resim(f)}</span><span class="ad"><h3>{e(ad,False)}</h3><span class="kisa">{e(kisa,False)}</span></span><svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary>
<div class="ic">{genis}{"".join(f"<p>{e(x,False)}</p>" for x in par)}<ul class="arac">{"".join(f"<li>{e(x,False)}</li>" for x in arac)}</ul>{f'<p class="bag">{bg}</p>' if bg else ""}</div>
</details>'''
projeler=''.join(f'<section class="grup {r}" id="{i}" data-ad="{a}"><h2>{a}</h2>\n'+'\n'.join(satir(p,r) for p in L)+'\n</section>\n' for i,a,r,L in G)
IC=lambda n:re.search(r'<path d="([^"]+)"',open(os.path.join(K,'ikon',n+'.svg'),encoding='utf8').read())[1]
AR=[('python','Python','#3776ab'),('c','C ve C++','#5c6bc0'),('opencv','OpenCV','#5c3ee8'),('stmicroelectronics','STM32','#03789c'),('espressif','ESP32','#c4302b'),('arduino','Arduino','#00797d'),('raspberrypi','Raspberry Pi','#c51a4a'),('nvidia','Jetson','#4e7d00'),(None,'Pixhawk','#b55300'),('autodesk','Fusion 360','#d1481f'),('dassaultsystemes','SolidWorks','#c8102e'),('typescript','TypeScript','#3178c6'),('react','React Native','#107a94'),('linux','Linux','#5a6675'),('git','Git','#cf4027')]
PIX='M4 4l5 5M20 4l-5 5M4 20l5-5M20 20l-5-5M9 9h6v6H9z'
rozet=''.join(f'<li style="--r:{c}"><svg viewBox="0 0 24 24" aria-hidden="true">'+(f'<path d="{IC(i)}"/>' if i else f'<path d="{PIX}" fill="none" stroke="currentColor" stroke-width="2.4"/>')+f'</svg>{t}</li>' for i,t,c in AR)
# English page (en/index.html): every Turkish string that shows on the page has its twin here
EN={'Hava araçları':'Aircraft','Görüntü işleme':'Computer vision','Elektronik':'Electronics','Yazılım':'Software',
'Drone gibi kalkıp uçak gibi giden bir araç.':'Takes off like a drone, flies like a plane.',
'AWR-721 halka açık, boş bir gövde tasarımı. Ben ona can verdim, bir de görev. İçinde Pixhawk var, gövdeyi 3B yazıcıdan bastım.':'AWR-721 is a public, empty airframe design. I gave it life, and a job. There is a Pixhawk inside and I printed the body on a 3D printer.',
'3B baskı':'3D printing','İki takımın kaptanıydım: bir İHA, bir roket.':'I captained two teams: a UAV and a rocket.',
'İlk takımda sessiz pervaneli bir İHA yaptık ve performans ödülü aldık. Liseler arası roket yarışmasına da diğer takımla girdik. Orada aviyonik ve yer istasyonuyla uğraştım.':'With the first team we built a UAV with silent propellers and won a performance award. With the other we entered the high school rocket competition, where I worked on avionics and the ground station.',
'Aviyonik':'Avionics','Telemetri':'Telemetry','Yer istasyonu':'Ground station',
'Hedef takip sistemi':'Target tracker','Kamera hedefi buluyor, iki servo ona dönüyor.':'A camera finds the target and two servos turn to it.',
"Görüntü işleme bilgisayarda çalışıyor. Hedefin biraz sonra nerede olacağını tahmin edip servo açısına çeviriyor, servoları Arduino sürüyor. Uzaklık ve durum LCD ekranda yazıyor.":'The vision runs on the computer. It predicts where the target will be a moment later and turns that into servo angles; an Arduino drives the servos. Distance and state show on an LCD.',
"GitHub'da gör":'See on GitHub','IP kamera':'IP camera','İnsan görünce telefona haber veren kamera.':'A camera that tells your phone when it sees a person.',
"Görüntü işleme tabanlı bir IP kamera sistemi, Raspberry Pi 5 üzerinde çalışıyor. İnsanı cihazın kendisi tanıyor, görüntü dışarıdaki bir sunucuya gitmiyor. Kayıt olaydan 10 saniye öncesinden başlıyor.":'A vision based IP camera system running on a Raspberry Pi 5. The device itself recognises people and no video goes to an outside server. Clips start 10 seconds before the event.',
'Canlı izlemek ve kayıtlara bakmak için kendi Android uygulaması var.':'It has its own Android app for live view and recordings.',
'OpenCV denemelerim':'My OpenCV experiments','Görüntü işlemeye bunlarla başladım.':'Where I started with computer vision.',
'El ve yüz tanıma gibi küçük Python denemeleri. Hedef takip sistemi de bunların üzerine geldi.':'Small Python experiments such as hand and face detection. The target tracker grew out of these.',
'Yüksek yetki gerektiren kapılar için geçiş sistemi.':'An access system for doors that need clearance.',
'Kartını okutuyorsun, yetkin varsa kapı açılıyor. Giriş ve çıkışlar isim ve saatle kaydediliyor. Devresi, yazılımı ve mobil uygulaması var.':'You tap your card and the door opens if you are cleared. Entries and exits are logged with name and time. It has its own board, firmware and mobile app.',
'Anahtarlıklar':'Keychains','Ekranındaki gözler etrafa bakıyor.':'The eyes on its screen look around.',
'İçinde ESP32-C3, 1,69 inçlik renkli bir ekran ve hareket sensörü var. Üç ayrı kasası var: taktik, kedi ve pastel gotik. Çizim dosyaları da repoda.':'Inside are an ESP32-C3, a 1.69 inch colour screen and a motion sensor. It has three cases: tactical, cat and pastel goth. The design files are in the repo too.',
'İleri tarihli mektup yazılan site.':'A site for letters to the future.',
'Mektup daha cihazındayken şifreleniyor. İlk beş saat düzeltebiliyorsun, sonra mühürleniyor. Seçtiğin gün gelene kadar yazan da okuyamıyor.':'The letter is encrypted while still on your device. You can edit it for the first five hours, then it is sealed. Until the day you chose, not even the writer can read it.',
'Site hâlâ deneme aşamasında, gerçek mektup yazma.':"The site is still in testing, don't write a real letter yet.",
'Optik okuyucu':'Exam reader','Test kâğıtlarını telefon fotoğrafından okuyor.':'Reads multiple choice exams from phone photos.','Cevap kutusunu indirip sınav kâğıdına koyuyorsun, sonra kâğıtların fotoğraflarını yüklüyorsun. İsimleri, numaraları ve işaretleri okuyup notları Excel tablosu olarak veriyor.':'You put the answer box on your exam sheet and upload photos of the papers. It reads the names, numbers and marks and gives you the grades as an Excel table.','Fotoğraflar cihazından çıkmıyor. Sayfa Türkçe.':'The photos never leave your device. The page itself is in Turkish.','Okuyucuyu aç':'Open the reader',
'Uçuş sayfası':'Flight page',"Projeleri drone'la gezdiğin 3B sayfa.":'A 3D page where you visit the projects with a drone.',
"Aşağı kaydırdıkça drone tarlanın üstünde uçuyor, hava kararıyor, projeler sırayla geliyor. Kumandayı alıp kendin de uçurabilirsin.":'As you scroll, the drone flies over the field, night falls and the projects come by one after another. You can take the controls and fly it yourself.',
'Uçuşu aç':'Open the flight','Kendi telefonum için yaptığım ana ekran.':'The home screen I built for my own phone.',
"44 widget ve bir günlük planlayıcı var. \"Yarın 3'te toplantı\" yazınca günü ve saati kendisi anlıyor. İçinde Piksel adında bir kedi yaşıyor, uyurken gününü rüyasında görüyor.":'44 widgets and a daily planner. Type "meeting tomorrow at 3" and it works out the day and time. A cat named Piksel lives in it and dreams about her day while she sleeps.',
'Yapay zekâyla Minecraft oynamak için mod.':'A mod for playing Minecraft with an AI.',
'Oyunda sohbete ne istediğini yazıyorsun. Gidip odun topluyor, maden kazıyor, küçük bir ev yapıyor. MCP Fabric modunun üzerine kurdum.':'You type what you want in the game chat. It goes and gathers wood, mines, builds a small house. I built it on top of the MCP Fabric mod.',
'QR kodla yoklama uygulaması.':'Class attendance by QR code.','Hoca kodu yansıtıyor, öğrenciler okutuyor. Kod 5 saniyede bir değişiyor.':'The teacher projects the code and students scan it. The code changes every 5 seconds.',
'Elif Eylül Eryılmaz, Eylül Yağmur Gazelci ve Yağmur Akdağ geliştirdi, projeyi ben yönettim.':'Built by Elif Eylül Eryılmaz, Eylül Yağmur Gazelci and Yağmur Akdağ; I managed the project.',
'Siteye git':'Go to the site','C ve C++':'C and C++'}
SAB=[('<html lang="tr">','<html lang="en">'),("Ankara'da İHA operatörüyüm. Drone, gömülü sistem ve görüntü işleme projelerim burada.","I'm a UAV operator in Ankara. My drone, embedded and computer vision projects are here."),
('content="Drone, gömülü sistem ve görüntü işleme projelerim."','content="My drone, embedded and computer vision projects."'),('content="https://texa.anlayana.com/"','content="https://texa.anlayana.com/"'),
('>Projelere geç<','>Skip to projects<'),('aria-label="Başa dön"','aria-label="Back to top"'),('aria-label="Bölümler"','aria-label="Sections"'),('>Bana yaz</a>','>Write to me</a>'),('<h2>Bana yaz</h2>','<h2>Write to me</h2>'),
('data-ad="Baş"','data-ad="Top"'),('data-ad="Ben"','data-ad="Me"'),('data-ad="İletişim"','data-ad="Contact"'),('<h2>Ben</h2>','<h2>Me</h2>'),('aria-label="Sonraki fotoğraf"','aria-label="Next photo"'),
("alt=\"Gün batımında tarladayım, arkada Ankara'nın ışıkları\"",'alt="Me in a field at sunset, the lights of Ankara behind"'),("alt=\"Drone'u güneşe karşı kaldırmışım\"",'alt="Holding a drone up against the sun"'),('alt="Gün batımında sahildeyim"','alt="On a beach at sunset"'),
("<p>2022'den beri drone yapıyorum. Eper Teknoloji'de çalışıyorum: araçları üretiyoruz, test uçuşlarında uçuruyorum, otonom yazılımı sahada deniyoruz.</p>","<p>I have been building drones since 2022. I work at Eper Technologies: we build the aircraft, I fly them in test flights, and we try the autonomous software in the field.</p>"),
("<p>Ankara Üniversitesi'nde Elektronik Teknolojisi okuyorum. Bir dönem lise öğrencilerine sıfırdan drone yapmayı öğrettim.</p>","<p>I study Electronics Technology at Ankara University. For a while I taught high school students how to build a drone from scratch.</p>"),
('<h3>Kullandıklarım</h3>','<h3>What I use</h3>'),('aria-label="Ironing\'i sev"','aria-label="Pet Ironing"'),('aria-label="Piksel\'i sev"','aria-label="Pet Piksel"')]
def cevir(x): return EN[x] if x in EN else x
def sayfa(dil):
    global projeler,rozet
    if dil=='en':
        Ge=[(i,cevir(a),r,[(id_,cevir(ad),cevir(ki),[cevir(q) for q in par],[cevir(q) for q in ar],[(cevir(t),u) for t,u in bag],f) for id_,ad,ki,par,ar,bag,f in L]) for i,a,r,L in G]
        eksik=[x for _,_,_,L in G for p in L for x in [p[2]]+p[3] if x not in EN];assert not eksik,eksik
        pr=''.join(f'<section class="grup {r}" id="{i}" data-ad="{a}"><h2>{a}</h2>\n'+'\n'.join(satir(p,r) for p in L)+'\n</section>\n' for i,a,r,L in Ge);rz=rozet.replace('C ve C++','C and C++')
    else: pr,rz=projeler,rozet
    s=open(os.path.join(B,'sablon.html'),encoding='utf8').read().replace('{{PROJELER}}',pr).replace('{{ROZET}}',rz)
    s=s.replace('{{DIL2}}','')
    s=s.replace('{{DIL}}','')

    for f in('ana.css','lidar.js','sahne.js','ana.js'): s=s.replace(f'"{f}"',f'"{f}?v={hashlib.sha1(b"".join(open(os.path.join(B,"..",x),"rb").read() for x in([f,"isci.js"] if f=="lidar.js" else [f]))).hexdigest()[:8]}"')
    if dil=='en':
        for a,b in SAB: assert a in s,a; s=s.replace(a,b)

    assert '{{' not in s;return s
import json,re
_k=json.load(open(os.path.join(B,'..','konum','konumlar.json'),encoding='utf8'));_p=os.path.join(B,'..','sahne.js');_s=open(_p,encoding='utf8').read()
_y=json.dumps({k:{a:v[a] for a in('ad','lat','lon','km','az','cok')} for k,v in sorted(_k.items(),key=lambda q:q[1]['ad'])},ensure_ascii=False,separators=(',',':'))
open(_p,'w',encoding='utf8',newline='\n').write(re.sub(r'/\*YERLER\*/.*?/\*SON\*/',lambda m:'/*YERLER*/'+_y+'/*SON*/',_s,flags=re.S))
s=sayfa('en');open(os.path.join(B,'..','index.html'),'w',encoding='utf8',newline='\n').write(s);print('index.html',len(s)//1024,'KB',s.count('<details'),'proje')
os.makedirs(os.path.join(B,'..','en'),exist_ok=True);open(os.path.join(B,'..','en','index.html'),'w',encoding='utf8',newline='\n').write('<!doctype html><meta charset="utf-8"><title>Abdullah Tambaş</title><link rel="canonical" href="https://texa.anlayana.com/"><meta http-equiv="refresh" content="0;url=../"><script>location.replace("../"+location.hash)</script><a href="../">texa.anlayana.com</a>\n')
import runpy;runpy.run_path(os.path.join(B,'yap404.py'))
