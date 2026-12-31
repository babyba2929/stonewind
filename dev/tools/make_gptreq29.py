"""GPT 그림 요청 v29: 바람에서 태어나는 이야기 11장 (12-31). 줄거리는 dev/docs/기획_바람고향.md, 대사는 dev/docs/바람고향이야기.js
   python3 dev/tools/make_gptreq29.py <화면 폴더> <v21 오린 폴더> <나올 zip>
   화면: 바람재, 깃털 언덕, 메아리 벼랑, 휘파람 굴을 859x480 두 배로 찍은 sc1~4.png"""
import os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq21 import P,font,b
from make_gptreq23 import grid,D8,S4,BG,people
TXT=open(P('dev/docs/GPT요청_v29_바람고향그림.md'),encoding='utf8').read().split('```')[3].strip('\n')
if __name__=='__main__':
    S,C,O=sys.argv[1:4]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        z.writestr('format/person_guide.png',b(grid(f'{C}/garam.png',['1 정면, 서 있기','2 오른쪽 아래, 서 있기','3 오른쪽 아래, 무기 들기','4 오른쪽 아래, 내리치기','5 정면, 무릎 꿇고 앉기','6 뒷모습, 서 있기','7 뒷모습, 무기 들기','8 뒷모습, 내리치기'])))
        for n,L in(('idle',D8),('attack',S4(['몸 낮춤','높이 듦','내리침','바로잡음'])),('react',S4(['움찔','비틀','주저앉음','마지막 장면']))):z.writestr(f'format/beast_{n}.png',b(grid(f'{C}/bulme_{n}.png',L)))
        z.writestr('base/people_wind.png',b(people()))
        a=Image.open(P('ext/pets/dotoram_a/idle.png')).convert('RGBA');o=Image.new('RGB',a.size,BG);o.paste(a,(0,0),a);z.writestr('base/small_squirrel.png',b(o))
        for i,n in enumerate(['village','featherhill','echocliff','cave']):
            im=Image.open(f'{S}/sc{i+1}.png').convert('RGB');w,h=im.size;z.writestr(f'scene/{n}.jpg',b(im.crop((0,0,w,int(h*.82))),'JPEG',quality=88))
    print(O,os.path.getsize(O)//1024,'KB')
