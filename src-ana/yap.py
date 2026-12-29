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
    s=f':host{{display:block}}svg{{display:block;width:100%;height:100%;overflow:hidden}}{c}{bas}:host(:not([oyna])) *{{animation-play-state:paused!important}}@media(prefers-reduced-motion:reduce){{*{{animation-play-state:paused!important}}}}'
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
'Uçuş sayfası':'Flight page',"Projeleri drone'la gezdiğin 3B sayfa.":'A 3D page where you visit the projects with a drone.',
"Aşağı kaydırdıkça drone tarlanın üstünde uçuyor, hava kararıyor, projeler sırayla geliyor. Kumandayı alıp kendin de uçurabilirsin.":'As you scroll, the drone flies over the field, night falls and the projects come by one after another. You can take the controls and fly it yourself. The page is in Turkish.',
'Uçuşu aç':'Open the flight','Kendi telefonum için yaptığım ana ekran.':'The home screen I built for my own phone.',
"44 widget ve bir günlük planlayıcı var. \"Yarın 3'te toplantı\" yazınca günü ve saati kendisi anlıyor. İçinde Piksel adında bir kedi yaşıyor, uyurken gününü rüyasında görüyor.":'44 widgets and a daily planner. Type "meeting tomorrow at 3" and it works out the day and time. A cat named Piksel lives in it and dreams about her day while she sleeps.',
'Yapay zekâyla Minecraft oynamak için mod.':'A mod for playing Minecraft with an AI.',
'Oyunda sohbete ne istediğini yazıyorsun. Gidip odun topluyor, maden kazıyor, küçük bir ev yapıyor. MCP Fabric modunun üzerine kurdum.':'You type what you want in the game chat. It goes and gathers wood, mines, builds a small house. I built it on top of the MCP Fabric mod.',
'QR kodla yoklama uygulaması.':'Class attendance by QR code.','Hoca kodu yansıtıyor, öğrenciler okutuyor. Kod 5 saniyede bir değişiyor.':'The teacher projects the code and students scan it. The code changes every 5 seconds.',
'Elif Eylül Eryılmaz, Eylül Yağmur Gazelci ve Yağmur Akdağ geliştirdi, projeyi ben yönettim.':'Built by Elif Eylül Eryılmaz, Eylül Yağmur Gazelci and Yağmur Akdağ; I managed the project.',
'Siteye git':'Go to the site','C ve C++':'C and C++'}
SAB=[('<html lang="tr">','<html lang="en">'),("Ankara'da İHA operatörüyüm. Drone, gömülü sistem ve görüntü işleme projelerim burada.","I'm a UAV operator in Ankara. My drone, embedded and computer vision projects are here."),
('content="Drone, gömülü sistem ve görüntü işleme projelerim."','content="My drone, embedded and computer vision projects."'),('content="https://texa.anlayana.com/"','content="https://texa.anlayana.com/en/"'),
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
    d_=('<a class="dil" href="../" lang="tr" aria-label="Türkçe"><svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#E30A17"/><circle cx="21" cy="20" r="10" fill="#fff"/><circle cx="23.5" cy="20" r="8" fill="#E30A17"/><polygon fill="#fff" points="25.50,20.00 28.96,18.88 28.95,15.24 31.09,18.19 34.55,17.06 32.40,20.00 34.55,22.94 31.09,21.81 28.95,24.76 28.96,21.12"/></svg></a>' if dil=='en' else '<a class="dil" href="en/" lang="en" aria-label="English"><svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></svg></a>');s=s.replace('{{DIL2}}',d_.replace('class="dil"','class="dil ilk"'))
    s=s.replace('{{DIL}}','<a class="dil" href="../" lang="tr" aria-label="Türkçe"><svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#E30A17"/><circle cx="21" cy="20" r="10" fill="#fff"/><circle cx="23.5" cy="20" r="8" fill="#E30A17"/><polygon fill="#fff" points="25.50,20.00 28.96,18.88 28.95,15.24 31.09,18.19 34.55,17.06 32.40,20.00 34.55,22.94 31.09,21.81 28.95,24.76 28.96,21.12"/></svg></a>' if dil=='en' else '<a class="dil" href="en/" lang="en" aria-label="English"><svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7"/></svg></a>')
    s=s.replace('</title>','</title>\n<link rel="alternate" hreflang="tr" href="https://texa.anlayana.com/">\n<link rel="alternate" hreflang="en" href="https://texa.anlayana.com/en/">',1)
    for f in('ana.css','ana.js'): s=s.replace(f'"{f}"',f'"{f}?v={hashlib.sha1(open(os.path.join(B,"..",f),"rb").read()).hexdigest()[:8]}"')
    if dil=='en':
        for a,b in SAB: assert a in s,a; s=s.replace(a,b)
        s=re.sub(r'(href|src)="(img/|font/|ana\.|ucus/)',r'\1="../\2',s)
    assert '{{' not in s;return s
for dil,yol in(('tr','index.html'),('en','en/index.html')):
    s=sayfa(dil);y=os.path.join(B,'..',yol);os.makedirs(os.path.dirname(y),exist_ok=True);open(y,'w',encoding='utf8',newline='\n').write(s);print(yol,len(s)//1024,'KB',s.count('<details'),'proje')
