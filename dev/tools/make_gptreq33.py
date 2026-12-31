"""GPT 그림 요청 v33 땅에서 태어나는 이야기, v34 물에서 태어나는 이야기, v35 불에 손님으로 가는 이야기 (12-31)
   python3 dev/tools/make_gptreq33.py <v33|v34|v35> <화면 폴더> <v21 오린 폴더> <나올 zip>
   화면: 859x480 두 배로 찍은 sc1~4.png. 땅은 뿌리터·도토리 언덕·버섯 골짜기·뿌리 굴, 물은 물너울·조개 모래벌·산호 숲·달물 굴, 불은 불씨골·잿빛 들·데운샘골·숯잎숲"""
import glob,os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq21 import P,font,b
from make_gptreq23 import grid,D8,S4,BG
WHO={'v33':('earth','ea',.82,[('elder','아름'),('keeper','새움'),('smithw','옹이'),('trader','광주리'),('kid','토리')],('small_armadillo','dolmari_e'),['village','acornhill','mushroomvale','rootcave']),
     'v34':('water','wa',.75,[('elder','한바다'),('keeper','옹달'),('boatman','뚝딱'),('trader','망태'),('kid','찰랑')],('small_crab','sorakong_w'),['village','shellbeach','coral','moonwatercave']),
     'v35':('fire','fr',.62,[('elder','화롱'),('keeper','온이'),('smithman','모루'),('trader','보따리'),('kid','불티')],('small_frog','gaegol_f'),['village','ashfield','hotspring','leafforest'])}
def people(p,z,L):
    o=Image.new('RGB',(1600,640),BG);d=ImageDraw.Draw(o);F=font(26);x=30
    for k,n in L:
        m=Image.open(P(f'ext/npcs/{p}_{k}/idle.png')).convert('RGBA');m=m.resize((round(m.width*z),round(m.height*z)));o.paste(m,(x+(300-m.width)//2,550-m.height),m);d.text((x+115,575),n,fill=(60,30,10),font=F);x+=310
    return o
def flat(f):
    a=Image.open(P(f)).convert('RGBA');o=Image.new('RGB',a.size,BG);o.paste(a,(0,0),a);return o
if __name__=='__main__':
    V,S,C,O=sys.argv[1:5];n,p,z0,L,(sn,sk),sc=WHO[V];T=open(glob.glob(P(f'dev/docs/GPT요청_{V}_*.md'))[0],encoding='utf8').read().split('```')[3].strip('\n')
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',T)
        for k,l in(('idle',D8),('attack',S4(['몸 낮춤','높이 듦','내리침','바로잡음'])),('react',S4(['움찔','비틀','주저앉음','마지막 장면']))):z.writestr(f'format/beast_{k}.png',b(grid(f'{C}/bulme_{k}.png',l)))
        if V=='v35':
            z.writestr('format/person_guide.png',b(grid(f'{C}/garam.png',['1 정면, 서 있기','2 오른쪽 아래, 서 있기','3 오른쪽 아래, 무기 들기','4 오른쪽 아래, 내리치기','5 정면, 무릎 꿇고 앉기','6 뒷모습, 서 있기','7 뒷모습, 무기 들기','8 뒷모습, 내리치기'])))
            z.writestr('base/moru.png',b(flat('ext/npcs/fr_smithman/idle.png')));z.writestr('base/botari.png',b(flat('ext/npcs/fr_trader/idle.png')))
        z.writestr(f'base/people_{n}.png',b(people(p,z0,L)));z.writestr(f'base/{sn}.png',b(flat(f'ext/pets/{sk}/idle.png')))
        for i,k in enumerate(sc):
            im=Image.open(f'{S}/sc{i+1}.png').convert('RGB');w,h=im.size;z.writestr(f'scene/{k}.jpg',b(im.crop((0,0,w,int(h*.82))),'JPEG',quality=88))
    print(O,os.path.getsize(O)//1024,'KB')
