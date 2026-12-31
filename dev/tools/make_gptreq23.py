"""GPT 그림 요청 v23: 바람의 부족 30~45레벨 이야기 11장 (12-31). 줄거리는 dev/docs/기획_바람부족.md, 대사는 dev/docs/바람이야기.js
   python3 dev/tools/make_gptreq23.py <화면 폴더> <v21 오린 폴더> <나올 zip>
   화면: 바람재, 깃털 언덕, 메아리 벼랑, 휘파람 굴 안쪽을 859x480 두 배로 찍은 sc1~4.png.  v21 오린 폴더: dev/tools/art_v21/cut.py 의 결과(칸 짜임 견본으로 쓴다)"""
import io,os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq21 import P,font,b
BG=(214,205,188);TXT=open(P('dev/docs/GPT요청_v23_바람그림.md'),encoding='utf8').read().split('```')[3].strip('\n')
def grid(f,L):
    a=Image.open(f).convert('RGBA');o=Image.new('RGB',a.size,BG);o.paste(a,(0,0),a);d=ImageDraw.Draw(o);F=font(22)
    for i,s in enumerate(L):
        x,y=i%4*384,i//4*384;d.rectangle((x,y,x+383,y+383),outline=(150,130,100));d.text((x+12,y+8),s,fill=(60,30,10),font=F)
    return o
D8=['왼쪽 아래','정면','오른쪽 아래','오른쪽 옆','왼쪽 옆','왼쪽 위(뒷모습)','뒷모습','오른쪽 위(뒷모습)'];S4=lambda L:[f'앞모습 {i+1} {s}' for i,s in enumerate(L)]+[f'뒷모습 {i+1} {s}' for i,s in enumerate(L)]
def people():
    o=Image.new('RGB',(1500,640),BG);d=ImageDraw.Draw(o);F=font(26);x=40
    for k,n in[('elder','높새'),('keeper','소슬'),('tailor','무두'),('trader','보따리'),('kid','팔랑')]:
        m=Image.open(P(f'ext/npcs/ai_{k}/idle.png')).convert('RGBA');m=m.resize((round(m.width*1.05),round(m.height*1.05)));o.paste(m,(x+(280-m.width)//2,560-m.height),m);d.text((x+105,580),n,fill=(60,30,10),font=F);x+=285
    return o
if __name__=='__main__':
    S,C,O=sys.argv[1:4]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        z.writestr('format/person_guide.png',b(grid(f'{C}/garam.png',['1 정면, 서 있기','2 오른쪽 아래, 서 있기','3 오른쪽 아래, 무기 들기','4 오른쪽 아래, 내리치기','5 정면, 무릎 꿇고 앉기','6 뒷모습, 서 있기','7 뒷모습, 무기 들기','8 뒷모습, 내리치기'])))
        for n,L in(('idle',D8),('attack',S4(['몸 낮춤','높이 듦','내리침','바로잡음'])),('react',S4(['움찔','비틀','주저앉음','마지막 장면']))):z.writestr(f'format/beast_{n}.png',b(grid(f'{C}/bulme_{n}.png',L)))
        z.writestr('base/people_wind.png',b(people()))
        a=Image.open(f'{C}/garam_m.png').convert('RGBA').crop((0,0,768,384));o=Image.new('RGB',(1152,576),BG);a=a.resize((1152,576),Image.LANCZOS);o.paste(a,(0,0),a);z.writestr('base/ash_mask.png',b(o))
        for i,n in enumerate(['village','featherhill','echocliff','cave']):
            im=Image.open(f'{S}/sc{i+1}.png').convert('RGB');w,h=im.size;z.writestr(f'scene/{n}.jpg',b(im.crop((0,0,w,int(h*.82))),'JPEG',quality=88))
    print(O,os.path.getsize(O)//1024,'KB')
