"""GPT 그림 요청 v55: 라키오의 새 모양 시안 넉 장 (2027-01-03). 지시서는 dev/docs/GPT요청_v55_라키오시안.md. 예전 네 마리와 직접 넣은 18종은 넣지 않는다
   python3 dev/tools/make_gptreq55.py <나올 zip>"""
import sys,os,zipfile
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq45 import P,b
import make_gptreq51 as M
TXT=open(P('dev/docs/GPT요청_v55_라키오시안.md'),encoding='utf8').read().split('```')[3].strip('\n')
if __name__=='__main__':
    O=sys.argv[1]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT);z.writestr('guide.png',b(M.guide()))
        for d,k in(('style','dubol'),('style','dwijip'),('style','mammoth_ice'),('style','boar_brown'),('family','frostneck'),('family','amberneck')):
            a=Image.open(P(f'ext/pets/{k}/idle.png')).convert('RGBA').crop((0,0,384,384)).resize((768,768),Image.NEAREST);p=Image.new('RGBA',a.size,M.BG+(255,));p.alpha_composite(a);z.writestr(f'{d}/{k}.png',b(p.convert('RGB')))
    print(O,os.path.getsize(O)//1024,'KB')
