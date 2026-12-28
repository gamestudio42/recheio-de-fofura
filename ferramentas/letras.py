# tira do Bagel Fat One (OFL) o contorno das letras do título
import sys,types,subprocess,json
def dec(b): return subprocess.run(['node','-e','const z=require("zlib"),c=[];process.stdin.on("data",d=>c.push(d)).on("end",()=>process.stdout.write(z.brotliDecompressSync(Buffer.concat(c))))'],input=b,stdout=subprocess.PIPE,check=True).stdout
try: import brotli
except ImportError: m=types.ModuleType('brotli'); m.decompress=dec; m.MODE_FONT=2; m.compress=None; sys.modules['brotli']=m
from fontTools.ttLib import TTFont
import fontTools.ttLib.woff2 as w; w.haveBrotli=True; w.brotli=sys.modules['brotli']
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.qu2cuPen import Qu2CuPen
f=TTFont('node_modules/@fontsource/bagel-fat-one/files/bagel-fat-one-latin-400-normal.woff2'); gs=f.getGlyphSet(); cm=f.getBestCmap(); u=f['head'].unitsPerEm; O={}
r=lambda p:[round(p[0]/u,4),round(p[1]/u,4)]
for ch in sorted(set('RecheiodeFofura')):
    n=cm[ord(ch)]; p=DecomposingRecordingPen(gs); gs[n].draw(p); L=[]
    for op,a in p.value:
        if op=='moveTo': L.append(['M',*r(a[0])])
        elif op=='lineTo': L.append(['L',*r(a[0])])
        elif op=='curveTo': L.append(['C',*sum((r(q) for q in a),[])])
        elif op=='qCurveTo':
            a=list(a)
            for i in range(len(a)-1):
                c=a[i]; e=a[i+1] if i==len(a)-2 else ((a[i][0]+a[i+1][0])/2,(a[i][1]+a[i+1][1])/2); L.append(['Q',*r(c),*r(e)])
        else: L.append(['Z'])
    O[ch]=[round(gs[n].width/u,4),' '.join(' '.join(map(str,c)) for c in L)]
open('js/letras.js','w',encoding='utf-8',newline='\n').write('// Contorno das letras do título, tirado do Bagel Fat One (SIL OFL 1.1) por ferramentas/letras.py: [avanço, traços], com 1 = corpo da letra.\nexport const LETRAS = '+json.dumps(O)+';\n'); print({k:v[0] for k,v in O.items()}, f['OS/2'].sCapHeight/u, f['OS/2'].sxHeight/u)
