"""GPT 그림 요청 v51: 맘모스·보어·피그·와이번 16마리의 시안 12장 (2027-01-02). 지시서는 dev/docs/GPT요청_v51_짐승시안.md. 직접 넣은 18종의 그림은 넣지 않는다
   python3 dev/tools/make_gptreq51.py <전투 화면 png> <나올 zip>"""
import sys,os,zipfile
from PIL import Image,ImageDraw
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_gptreq45 import P,b
from make_gptreq21 import font
BG=(111,140,96);TXT=open(P('dev/docs/GPT요청_v51_짐승시안.md'),encoding='utf8').read().split('```')[3].strip('\n')
def guide():
    g=Image.new('RGB',(1536,1024),BG);d=ImageDraw.Draw(g)
    for i,t in enumerate(('첫째','둘째','셋째','넷째')):
        x,y=i%2*768,i//2*512;cx,fy=x+384,y+460
        d.rounded_rectangle([cx-220,y+70,cx+220,fy],40,outline=(70,90,60),width=8);d.line([x+90,fy,x+678,fy],fill=(40,30,20),width=4);d.text((cx,y+190),t,font=font(40),fill=(255,250,235),anchor='mm')
        d.line([cx+70,y+270,cx-60,y+345],fill=(255,240,160),width=14);d.polygon([(cx-98,y+367),(cx-36,y+358),(cx-66,y+308)],fill=(255,240,160));d.text((cx,y+415),'보는 쪽',font=font(26),fill=(255,240,160),anchor='mm')
    return g
if __name__=='__main__':
    S,O=sys.argv[1:3]
    with zipfile.ZipFile(O,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('지시서.txt',TXT);z.writestr('guide.png',b(guide()))
        for k in('dubol','dwijip','neukdae_f','skyfang'):
            a=Image.open(P(f'ext/pets/{k}/idle.png')).convert('RGBA').crop((0,0,384,384)).resize((768,768),Image.NEAREST);p=Image.new('RGBA',a.size,BG+(255,));p.alpha_composite(a);z.writestr(f'style/{k}.png',b(p.convert('RGB')))
        z.writestr('battle.jpg',b(Image.open(S).convert('RGB').resize((1718,793),Image.LANCZOS),'JPEG',quality=90))
    print(O,os.path.getsize(O)//1024,'KB')
