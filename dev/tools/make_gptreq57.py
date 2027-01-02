"""GPT 그림 요청 v57: 라키오의 진짜 옆모습과 탈 때의 판 없는 그림 10장 (2027-01-03). python3 dev/tools/make_gptreq57.py <나올 zip>"""
import sys,os,zipfile
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq45 import P,b
from PIL import Image
BG=(111,140,96);TXT=open(P('dev/docs/GPT요청_v57_라키오옆모습.md'),encoding='utf8').read().split('```')[3].strip('\n');L=('brown','blue','red','yellow')
S=lambda p,f:Image.open(P(f'dev/art_src/v56/rakio_{p}_{f}.webp')).convert('RGBA')
def on(W,H,C):
    o=Image.new('RGBA',(W,H),BG+(255,))
    for c,x,y in C:o.alpha_composite(c,(x,y))
    return b(o.convert('RGB'),'PNG')
E8=lambda im:[im.crop((1152,0,1536,384)),im.crop((0,384,384,768))]
if __name__=='__main__':
    O=sys.argv[1]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        for p in L:
            for f in('idle',)+(('attack','react') if p in('brown','yellow') else ()):z.writestr(f'sheet/{p}/{f}.png',b(S(p,f),'PNG'))
        z.writestr('wrong_side.png',on(1536,768,[(c,(i%2*2+j)*384,i//2*384) for i,p in enumerate(L) for j,c in enumerate(E8(S(p,'idle')))]))
        z.writestr('side_ref.png',on(1536,384,[(c,(i*2+j)*384,0) for i,k in enumerate(('mammoth_ice','raptor_blue')) for j,c in enumerate(E8(Image.open(P(f'ext/pets/{k}/idle.png')).convert('RGBA')))]))
    print(O,os.path.getsize(O)//1024,'KB')
