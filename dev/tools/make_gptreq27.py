"""GPT 그림 요청 v27: 물의 부족 60~80레벨 이야기 9장 (12-31). 줄거리는 dev/docs/기획_물부족.md, 대사는 dev/docs/물이야기.js
   python3 dev/tools/make_gptreq27.py <화면 폴더> <v21 오린 폴더> <나올 zip>
   화면: 물너울, 조개 모래벌, 산호 숲, 달물 굴 안쪽을 859x480 두 배로 찍은 sc1~4.png"""
import os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq21 import P,font,b
from make_gptreq23 import grid,BG
TXT=open(P('dev/docs/GPT요청_v27_물그림.md'),encoding='utf8').read().split('```')[3].strip('\n')
def people():
    o=Image.new('RGB',(1600,640),BG);d=ImageDraw.Draw(o);F=font(26);x=30
    for k,n in[('elder','한바다'),('keeper','옹달'),('boatman','뚝딱'),('trader','망태'),('kid','찰랑')]:
        m=Image.open(P(f'ext/npcs/wa_{k}/idle.png')).convert('RGBA');m=m.resize((round(m.width*.75),round(m.height*.75)));o.paste(m,(x+(300-m.width)//2,550-m.height),m);d.text((x+115,575),n,fill=(60,30,10),font=F);x+=310
    return o
if __name__=='__main__':
    S,C,O=sys.argv[1:4]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        z.writestr('format/person_guide.png',b(grid(f'{C}/garam.png',['1 정면, 서 있기','2 오른쪽 아래, 서 있기','3 오른쪽 아래, 무기 들기','4 오른쪽 아래, 내리치기','5 정면, 무릎 꿇고 앉기','6 뒷모습, 서 있기','7 뒷모습, 무기 들기','8 뒷모습, 내리치기'])))
        z.writestr('base/people_water.png',b(people()))
        for i,n in enumerate(['village','shellbeach','coral','moonwatercave']):
            im=Image.open(f'{S}/sc{i+1}.png').convert('RGB');w,h=im.size;z.writestr(f'scene/{n}.jpg',b(im.crop((0,0,w,int(h*.82))),'JPEG',quality=88))
    print(O,os.path.getsize(O)//1024,'KB')
