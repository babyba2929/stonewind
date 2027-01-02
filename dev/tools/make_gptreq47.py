"""GPT 그림 요청 v47: 눈 대륙과 부활 반지 11장 (2027-01-02). 지시서는 dev/docs/GPT요청_v47_눈대륙.md
   python3 dev/tools/make_gptreq47.py <화면 폴더(n_*.png)> <모락 화면 png> <나올 zip>"""
import os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq45 import P,b
TXT=open(P('dev/docs/GPT요청_v47_눈대륙.md'),encoding='utf8').read().split('```')[3].strip('\n')
if __name__=='__main__':
    S,M,O=sys.argv[1:4]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        for n in('village','meadow'):z.writestr(f'scene/good_{n}.png',b(Image.open(P(f'dev/art_src/v45/{"3" if n=="village" else "4"}_{n}.webp')).convert('RGB')))
        im=Image.open(M).convert('RGB');z.writestr('scene/now_morak.jpg',b(im.crop((int(im.width*.05),0,im.width,im.height)),'JPEG',quality=90)) # 왼쪽 끝의 펫을 자른다
        for n in('snow','pine','icelake','steam','glacier','aurora'):z.writestr(f'scene/now_{n}.jpg',b(Image.open(f'{S}/n_{n}.png').convert('RGB'),'JPEG',quality=90))
        o=Image.new('RGB',(1400,760),(214,205,188))
        for i,k in enumerate(['heal','healall','smash','sweep','mirror','sleep','stone']):
            a=Image.open(P(f'ext/ui/ring_{k}.png')).convert('RGBA').resize((320,320),Image.LANCZOS);o.paste(a,(15+(i%4)*345,30+(i//4)*360),a)
        z.writestr('base/ring_guide.png',b(o))
        o=Image.new('RGB',(1024,640),(210,200,180));d=ImageDraw.Draw(o);d.polygon([(512,192),(768,320),(512,448),(256,320)],fill=(150,175,120),outline=(60,40,20));z.writestr('format/diamond.png',b(o))
    print(O,os.path.getsize(O)//1024,'KB')
