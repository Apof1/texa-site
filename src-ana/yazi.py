# B612 has no Turkish letters. Adds Ş ş Ğ ğ İ ı from its own shapes and writes a subset woff2.
# The result carries another name (Ufuk), as the Open Font License asks for modified fonts.
import os,sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools import subset
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','profiller','github','kaynak'); O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','font')
def yap(giris,cikis,agirlik):
    t=TTFont(os.path.join(K,giris)); c=t.getBestCmap(); g=t.getGlyphSet(); H=t['hmtx']; yeni={}
    def kontur(n):
        r=DecomposingRecordingPen(g); g[n].draw(r); L=[[]]
        for o in r.value:
            L[-1].append(o)
            if o[0] in('closePath','endPath'): L.append([])
        return [k for k in L if k]
    def alt(k): return min(p[1] for o in k for p in o[1] if p)
    def kutu(n): b=BoundsPen(g); g[n].draw(b); return b.bounds
    def oyna(p,L,dx=0,dy=0):
        q=TransformPen(p,(1,0,0,1,dx,dy))
        for k in L:
            for o in k: getattr(q,o[0])(*o[1])
    def ekle(kod,ad,L,gen):
        p=TTGlyphPen(None)
        for a in L: oyna(p,*a)
        t['glyf'][ad]=p.glyph(); H[ad]=(gen,0); t['glyf'][ad].recalcBounds(t['glyf']); H[ad]=(gen,t['glyf'][ad].xMin); yeni[kod]=ad
    sed,brv,dot=(c[0xB8],c[0x2D8],c[0x2D9])
    def orta(n): b=kutu(n); return (b[0]+b[2])/2
    for bas,kod,ad in(('s',0x15F,'scedilla.tr'),('S',0x15E,'Scedilla.tr')): n=c[ord(bas)]; ekle(kod,ad,[(kontur(n),),(kontur(sed),round(orta(n)-orta(sed)))],H[n][0])
    for bas,kod,ad in(('g',0x11F,'gbreve.tr'),('G',0x11E,'Gbreve.tr')):
        n=c[ord(bas)]; dy=round(kutu(n)[3]+(110 if bas=='G' else 130)-kutu(brv)[1]); ekle(kod,ad,[(kontur(n),),(kontur(brv),round(orta(n)-orta(brv)),dy)],H[n][0])
    n=c[ord('i')]; L=kontur(n); ust=max(L,key=alt); ekle(0x131,'dotlessi.tr',[([k for k in L if k is not ust],)],H[n][0])
    n=c[ord('I')]; dy=round(kutu(n)[3]+150-kutu(dot)[1]); ekle(0x130,'Idot.tr',[(kontur(n),),(kontur(dot),round(orta(n)-orta(dot)),dy)],H[n][0])
    t.setGlyphOrder(t.getGlyphOrder()+[a for a in yeni.values() if a not in t.getGlyphOrder()])
    for tb in t['cmap'].tables:
        if tb.isUnicode(): tb.cmap.update(yeni)
    for r in t['name'].names:
        if r.nameID in(1,3,4,6,16): r.string={6:'Ufuk-'+agirlik}.get(r.nameID,'Ufuk '+agirlik)
    ara=os.path.join(O,'_ara.ttf'); t.save(ara)
    s=subset.Subsetter(subset.Options(layout_features=['kern','liga'],hinting=False)); f=TTFont(ara); s.populate(unicodes=[*range(0x20,0x7F),*range(0xA0,0x100),0x15E,0x15F,0x11E,0x11F,0x130,0x131,0x2019,0x201C,0x201D,0x2013]); s.subset(f); f.flavor='woff2'; f.save(os.path.join(O,cikis))
    if agirlik=='Bold':   # the hero name: box = cap height, so the letters can sit exactly on the horizon line
        f=TTFont(ara); s=subset.Subsetter(subset.Options(layout_features=['kern'],hinting=False)); s.populate(text='ABDULLAHTAMBAŞ '); s.subset(f); h,o=f['hhea'],f['OS/2']; h.ascent,h.descent,h.lineGap=1500,-500,0; o.sTypoAscender,o.sTypoDescender,o.sTypoLineGap,o.usWinAscent,o.usWinDescent=1500,-500,0,1500,500; o.fsSelection|=128; f.flavor='woff2'; f.save(os.path.join(O,'ufuk-ad.woff2')); m=f['hmtx'].metrics; c=f.getBestCmap(); print({w:sum(m[c[ord(x)]][0] for x in w)/2000 for w in('ABDULLAH','TAMBAŞ')})
    os.remove(ara)
yap('B612wght400.ttf','ufuk-400.woff2','Regular'); yap('B612wght700.ttf','ufuk-700.woff2','Bold')
