"""GPT 그림 요청 v45: 돌바람 대륙과 마을 12장 (2027-01-02). 지시서는 dev/docs/GPT요청_v45_돌바람대륙.md
   python3 dev/tools/make_gptreq45.py <화면 폴더(s_*.png)> <지도 폴더(map_now, map_wide)> <나올 zip>"""
import os,sys,zipfile,io
from PIL import Image,ImageDraw
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));P=lambda p:os.path.join(R,p)
def b(im,f='PNG',**k):
    o=io.BytesIO();im.save(o,f,**k);return o.getvalue()
TXT=open(P('dev/docs/GPT요청_v45_돌바람대륙.md'),encoding='utf8').read().split('```')[3].strip('\n')
BG=(138,116,184)
if __name__=='__main__':
    S,M,O=sys.argv[1:4]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        for n,f in [('meadow','grass'),('jungle','jungle'),('lake','lake'),('coast','coast'),('southcape','south'),('dryfield','dry'),('highland','highland'),('redmountain','volcano'),('village1','v2'),('village2','v4'),('village_statue','v1')]:
            z.writestr(f'scene/now_{n}.jpg',b(Image.open(f'{S}/s_{f}.png').convert('RGB'),'JPEG',quality=90))
        for n,f,c in [('tree_village','ev',1),('wind_village','av',1),('water_village','wv',.6)]: # 물너울은 아래쪽을 자른다(펫이 보인다)
            im=Image.open(f'{S}/s_{f}.png').convert('RGB');im=im.crop((0,0,im.width,int(im.height*c)));im.thumbnail((1280,1280));z.writestr(f'scene/good_{n}.jpg',b(im,'JPEG',quality=90))
        for n in('map_now','map_wide'):z.write(f'{M}/{n}.png',f'map/{n}.png')
        for n,f in(('statue_now','symbol'),('bird_now','statue')):
            a=Image.open(P(f'ext/buildings/{f}/main.png')).convert('RGBA');o=Image.new('RGB',a.size,BG);o.paste(a,(0,0),a);z.writestr(f'base/{n}.png',b(o))
        o=Image.new('RGB',(1700,640),BG);x=20
        for f in('b_bank','b_chief','stall','well'):
            a=Image.open(P(f'ext/buildings/{f}/main.png')).convert('RGBA');a.thumbnail((520,560));o.paste(a,(x,600-a.height),a);x+=a.width+40
        z.writestr('base/angle.png',b(o))
        o=Image.new('RGB',(1024,640),(210,200,180));d=ImageDraw.Draw(o)
        for i in range(-6,14):
            d.line([(i*128,0),(i*128+1280,640)],fill=(165,152,130),width=2);d.line([(i*128,0),(i*128-1280,640)],fill=(165,152,130),width=2)
        d.polygon([(512,192),(768,320),(512,448),(256,320)],fill=(150,175,120),outline=(60,40,20));z.writestr('format/diamond.png',b(o))
    print(O,os.path.getsize(O)//1024,'KB')
