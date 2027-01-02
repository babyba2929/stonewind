"""GPT 그림 요청 v50: 환생한 뒤의 이야기 14장 (2027-01-02). 지시서는 dev/docs/GPT요청_v50_다음삶그림.md
   python3 dev/tools/make_gptreq50.py <껍질마당 화면 png> <별똥별 분지 화면 png> <나올 zip>"""
import os,sys,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq45 import P,b
from make_gptreq46 import guide,LB
TXT=open(P('dev/docs/GPT요청_v50_다음삶그림.md'),encoding='utf8').read().split('```')[3].strip('\n')
def row(L,cw,ch,n):
    o=Image.new('RGB',(cw*n,ch*(-(-len(L)//n))),LB)
    for i,f in enumerate(L):
        m=Image.open(P(f)).convert('RGBA');k=min((cw-20)/m.width,(ch-20)/m.height,2);m=m.resize((round(m.width*k),round(m.height*k)),Image.LANCZOS)
        o.paste(m,(i%n*cw+(cw-m.width)//2,i//n*ch+ch-10-m.height),m)
    return o
if __name__=='__main__':
    Y,S,O=sys.argv[1:4]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT)
        for n in('3_village','4_meadow'):z.writestr(f'scene/{n[2:]}.png',b(Image.open(P(f'dev/art_src/v45/{n}.webp')).convert('RGB')))
        z.writestr('scene/now_shellyard.jpg',b(Image.open(Y).convert('RGB'),'JPEG',quality=90));z.writestr('scene/now_starbasin.jpg',b(Image.open(S).convert('RGB'),'JPEG',quality=90))
        z.writestr('format/person_guide.png',b(guide()))
        z.writestr('base/kids.png',b(row([f'ext/npcs/{k}/idle.png' for k in('kid36','fr_kid','ai_kid','ea_kid','wa_kid')],260,360,5)))
        z.writestr('base/boats.png',b(row(['ext/buildings/rn_boat/main.png']+[f'ext/environment/{k}/main.png' for k in('fr_fg_boat','ai_wl_boat','wa_ws_boat')],480,400,2)))
        z.writestr('base/gear.png',b(row([f'ext/ui/{k}.png' for k in('wep_g110','hat_g110','arm_g110','shoe_g110','wep_skyspear','hat_sky','arm_skymail','shoe_sky')],300,300,4)))
        o=Image.new('RGB',(1024,640),(210,200,180));d=ImageDraw.Draw(o);d.polygon([(512,192),(768,320),(512,448),(256,320)],fill=(150,175,120),outline=(60,40,20));z.writestr('format/diamond.png',b(o))
    print(O,os.path.getsize(O)//1024,'KB')
