"""GPT 그림 요청 v46: 돌바람 80~120레벨 이야기 14장 (2027-01-02). 지시서는 dev/docs/GPT요청_v46_돌바람이야기그림.md
   python3 dev/tools/make_gptreq46.py <붉은 산 화면 png> <마을 화면 png> <마을 화면 png> <나올 zip>"""
import os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq45 import P,b,BG
from make_gptreq21 import font
LB=(214,205,188);TXT=open(P('dev/docs/GPT요청_v46_돌바람이야기그림.md'),encoding='utf8').read().split('```')[3].strip('\n')
def onbg(f,c=LB):
    a=Image.open(P(f)).convert('RGBA');o=Image.new('RGB',a.size,c);o.paste(a,(0,0),a);return o
def guide():
    o=Image.open(P('dev/art_src/v23/1_byeori.webp')).convert('RGB');d=ImageDraw.Draw(o);F=font(22)
    for i,s in enumerate(['1 정면, 서 있기','2 오른쪽 아래, 서 있기','3 오른쪽 아래, 무기 들기','4 오른쪽 아래, 내리치기','5 그 사람만의 모습','6 뒷모습, 서 있기','7 뒷모습, 무기 들기','8 뒷모습, 내리치기']):
        x,y=i%4*384,i//4*384;d.rectangle((x,y,x+383,y+383),outline=(90,70,120));d.text((x+12,y+8),s,fill=(255,255,255),font=F,stroke_width=3,stroke_fill=(50,30,20))
    return o
def people():
    L=[('fr_maru','마루'),('fr_garam','가람'),('ai_byeori','벼리')];o=Image.new('RGB',(900,460),LB);d=ImageDraw.Draw(o);F=font(26);x=20 # 볕뜰 사람 셋. 돌바람 사람은 게임 화면으로 준다
    for k,n in L:
        m=Image.open(P(f'ext/npcs/{k}/idle.png')).convert('RGBA');o.paste(m,(x+(280-m.width)//2,380-m.height),m);d.text((x+115,405),n,fill=(60,30,10),font=F);x+=290
    return o
if __name__=='__main__':
    R,V1,V2,O=sys.argv[1:5]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        for n in('3_village','4_meadow'):z.writestr(f'scene/{n[2:]}.png',b(Image.open(P(f'dev/art_src/v45/{n}.webp')).convert('RGB')))
        z.writestr('scene/redmountain.jpg',b(Image.open(R).convert('RGB'),'JPEG',quality=90))
        for i,v in enumerate((V1,V2),1):z.writestr(f'base/people_village{i}.jpg',b(Image.open(v).convert('RGB').resize((1718,960),Image.LANCZOS),'JPEG',quality=90))
        m=Image.open(P('dev/art_src/v45/1_map.webp')).convert('RGB');z.writestr('map/ashvillage_spot.png',b(m.crop((90,540,330,780)).resize((720,720),Image.LANCZOS)));z.writestr('map/runvalley_spot.png',b(m.crop((60,230,300,470)).resize((720,720),Image.LANCZOS)))
        z.writestr('format/person_guide.png',b(guide()));z.writestr('base/people_ash.png',b(people()))
        for n,f in(('wolf','neukdae_f'),('sloth','neurit_e'),('rockturtle','rock')):z.writestr(f'base/{n}.png',b(onbg(f'ext/pets/{f}/idle.png')))
        o=Image.new('RGB',(1024,640),(210,200,180));d=ImageDraw.Draw(o)
        for i in range(-6,14):
            d.line([(i*128,0),(i*128+1280,640)],fill=(165,152,130),width=2);d.line([(i*128,0),(i*128-1280,640)],fill=(165,152,130),width=2)
        d.polygon([(512,192),(768,320),(512,448),(256,320)],fill=(150,175,120),outline=(60,40,20));z.writestr('format/diamond.png',b(o))
    print(O,os.path.getsize(O)//1024,'KB')
