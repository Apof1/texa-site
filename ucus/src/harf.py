# Name outlines for the 3D letters: glyph -> advance + path commands (font units / em). Usage: harf.py font.ttf
import json,sys,os
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f=TTFont(sys.argv[1]); g=f.getGlyphSet(); c=f.getBestCmap(); e=f['head'].unitsPerEm; o={}
for ch in sorted(set('ABDULLAHTAMBAŞ')):
    p=DecomposingRecordingPen(g); g[c[ord(ch)]].draw(p); L=[]
    for op,a in p.value:
        a=[(round(x/e,4),round(y/e,4)) for x,y in a]
        if op=='moveTo': L.append(['M',*a[0]])
        elif op=='lineTo': L.append(['L',*a[0]])
        elif op=='curveTo': L.append(['C',*a[0],*a[1],*a[2]])
        elif op=='qCurveTo':
            for i in range(len(a)-1):
                q=a[i]; n=a[i+1] if i==len(a)-2 else (round((a[i][0]+a[i+1][0])/2,4),round((a[i][1]+a[i+1][1])/2,4)); L.append(['Q',*q,*n])
    o[ch]={'w':round(g[c[ord(ch)]].width/e,4),'p':L}
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'harf.json'),'w',encoding='utf8').write(json.dumps(o,ensure_ascii=False,separators=(',',':')))
print({k:v['w'] for k,v in o.items()})
