"""GPT 그림 요청 v25: 땅의 부족 45~60레벨 이야기 11장 (12-31). 줄거리는 dev/docs/기획_땅부족.md, 대사는 dev/docs/땅이야기.js
   python3 dev/tools/make_gptreq25.py <화면 폴더> <v21 오린 폴더> <나올 zip>
   화면: 뿌리터, 도토리 언덕, 버섯 골짜기, 뿌리 굴 안쪽을 859x480 두 배로 찍은 sc1~4.png"""
import os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq21 import P,font,b
from make_gptreq23 import grid,D8,S4,BG
TXT=open(P('dev/docs/GPT요청_v25_땅그림.md'),encoding='utf8').read().split('```')[3].strip('\n')
def people():
    o=Image.new('RGB',(1600,640),BG);d=ImageDraw.Draw(o);F=font(26);x=30
    for k,n in[('elder','아름'),('keeper','새움'),('smithw','옹이'),('trader','광주리'),('kid','토리')]:
        m=Image.open(P(f'ext/npcs/ea_{k}/idle.png')).convert('RGBA');m=m.resize((round(m.width*.82),round(m.height*.82)));o.paste(m,(x+(300-m.width)//2,550-m.height),m);d.text((x+115,575),n,fill=(60,30,10),font=F);x+=310
    return o
if __name__=='__main__':
    S,C,O=sys.argv[1:4]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        z.writestr('format/person_guide.png',b(grid(f'{C}/garam.png',['1 정면, 서 있기','2 오른쪽 아래, 서 있기','3 오른쪽 아래, 무기 들기','4 오른쪽 아래, 내리치기','5 정면, 무릎 꿇고 앉기','6 뒷모습, 서 있기','7 뒷모습, 무기 들기','8 뒷모습, 내리치기'])))
        for n,L in(('idle',D8),('attack',S4(['몸 낮춤','높이 듦','내리침','바로잡음'])),('react',S4(['움찔','비틀','주저앉음','마지막 장면']))):z.writestr(f'format/beast_{n}.png',b(grid(f'{C}/bulme_{n}.png',L)))
        z.writestr('base/people_earth.png',b(people()))
        a=Image.open(P('ext/pets/ttangkko_e/idle.png')).convert('RGBA');o=Image.new('RGB',a.size,BG);o.paste(a,(0,0),a);z.writestr('base/small_mole.png',b(o))
        for i,n in enumerate(['village','acornhill','mushroomvale','rootcave']):
            im=Image.open(f'{S}/sc{i+1}.png').convert('RGB');w,h=im.size;z.writestr(f'scene/{n}.jpg',b(im.crop((0,0,w,int(h*.82))),'JPEG',quality=88))
    print(O,os.path.getsize(O)//1024,'KB')
