"""GPT 그림 요청 v21: 불의 부족 8~30레벨 이야기 16장 (12-31). 줄거리는 dev/docs/기획_불부족.md, 대사는 dev/docs/불이야기.js
   python3 dev/tools/make_gptreq21.py <화면1..4.png 폴더> <나올 zip>   (화면은 불씨골, 잿빛 들, 불씨 개울, 불숨 굴 안쪽을 859x480 두 배로 찍은 sc1~4.png)"""
import io,os,sys,zipfile
from PIL import Image,ImageDraw,ImageFont
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
P=lambda *a:os.path.join(R,*a)
TXT=open(P('dev/docs/GPT요청_v21_불그림.md'),encoding='utf8').read().split('```')[3].strip('\n')
def font(z):
    for f in('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc','/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc'):
        if os.path.exists(f):return ImageFont.truetype(f,z)
    import subprocess
    return ImageFont.truetype(subprocess.run('fc-list :lang=ko file',shell=True,capture_output=True,text=True).stdout.split(':')[0].strip(),z)
BG=(214,205,188)
def b(im,f='PNG',**k):o=io.BytesIO();im.save(o,f,**k);return o.getvalue()
def person():
    """사람 한 장의 칸 짜임: 있는 주인공 그림으로 짠 안내"""
    a=Image.open(P('ext/characters/hero2/idle.png')).convert('RGBA');t=Image.open(P('ext/characters/hero2/attack.png')).convert('RGBA');c=lambda im,i,j:im.crop((i*256,j*256,i*256+256,j*256+256)).resize((384,384))
    L=[[(c(a,1,0),'1 정면, 서 있기'),(c(a,2,0),'2 오른쪽 아래, 서 있기'),(c(t,0,0),'3 오른쪽 아래, 무기 들기'),(c(t,2,0),'4 오른쪽 아래, 내리치기')],[(None,'5 정면, 지쳐 무릎 꿇기'),(c(a,1,1),'6 왼쪽 위(뒷모습), 서 있기'),(c(t,0,1),'7 뒷모습, 무기 들기'),(c(t,2,1),'8 뒷모습, 내리치기')]]
    o=Image.new('RGB',(1536,768),BG);d=ImageDraw.Draw(o);F=font(24)
    for j,row in enumerate(L):
        for i,(m,s) in enumerate(row):
            if m:o.paste(m,(i*384,j*384),m)
            d.rectangle((i*384,j*384,i*384+383,j*384+383),outline=(150,130,100));d.text((i*384+14,j*384+10),s,fill=(60,30,10),font=F)
    return o
def boss(n):
    a=Image.open(P(f'ext/pets/lord/{n}.png')).convert('RGBA');o=Image.new('RGB',a.size,BG);o.paste(a,(0,0),a);return o
def people():
    o=Image.new('RGB',(1500,640),BG);d=ImageDraw.Draw(o);F=font(26);x=40
    for k,n in[('elder','화롱'),('keeper','온이'),('smithman','모루'),('trader','보따리'),('kid','불티')]:
        m=Image.open(P(f'ext/npcs/fr_{k}/idle.png')).convert('RGBA');m=m.resize((round(m.width*.62),round(m.height*.62)));o.paste(m,(x+(280-m.width)//2,560-m.height),m);d.text((x+110,580),n,fill=(60,30,10),font=F);x+=285
    return o
if __name__=='__main__':
    S,O=sys.argv[1:3]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT);z.writestr('format/person_guide.png',b(person()))
        for n in('idle','attack','react'):z.writestr(f'format/boss_{n}.png',b(boss(n)))
        z.writestr('base/people_fire.png',b(people()))
        m=Image.open(P('ext/npcs/fr_keeper/idle.png')).convert('RGBA');o=Image.new('RGB',(400,640),BG);o.paste(m,((400-m.width)//2,40),m);z.writestr('base/oni.png',b(o))
        for i,n in enumerate(['village','ashfield','lavacreek','cave']):
            im=Image.open(f'{S}/sc{i+1}.png').convert('RGB');w,h=im.size;z.writestr(f'scene/{n}.jpg',b(im.crop((int(w*.2),0,w,int(h*.82))),'JPEG',quality=88))
    print(O,os.path.getsize(O)//1024,'KB')
