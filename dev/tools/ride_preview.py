"""타고 걷는 모습의 견본(할 일 0-119). 왼쪽은 지금과 비슷하게, 오른쪽은 바꿀 것: python3 dev/tools/ride_preview.py <나올 gif>. 게임에는 들어가지 않는다"""
import math,sys,random
import numpy as np
from PIL import Image,ImageDraw,ImageFont
R='/home/claude/stonewind/ext/';random.seed(3);F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',20)
def cell(f,k):
    m=Image.open(R+f).convert('RGBA');n=m.width//4;return m.crop((k%4*n,k//4*n,k%4*n+n,k//4*n+n))
S=430;P='pets/silverhorn/';SEAT=(.4242,.3142);HS=222;HP=(.5,.60) # 사람 그림에서 엉덩이
walk=[cell(P+'walk2.png',k).resize((S,S),3) for k in range(4)];idle=cell(P+'idle.png',2).resize((S,S),3);front=cell(P+'ride_front.png',2).resize((S,S),3);man=cell('characters/hero5/ride.png',2).resize((HS,HS),3)
def dyf(x,y,ph):
    """몸통의 물결: 앞다리가 딛을 때 어깨가 내려가고 엉덩이는 반 박자 뒤. 발은 그대로"""
    up=np.clip((S*.80-y)/(S*.30),0,1);u=x/S;sh=np.sin(ph*2*math.pi*2-u*2.6)*S*.025;nod=np.sin(ph*2*math.pi*2-.9)*S*.022*np.clip((u-.62)/.25,0,1);return(sh+nod)*up
def dxf(y,ph):return math.sin(ph*2*math.pi)*S*.018*np.clip((S*.85-y)/(S*.6),0,1)
def warp(m,ph):
    a=np.asarray(m).astype(np.float32).copy();a[...,:3]*=a[...,3:]/255;Y,X=np.mgrid[0:S,0:S].astype(np.float32);sx=X-dxf(Y,ph);sy=Y-dyf(X,Y,ph);x0=np.floor(sx).astype(int);y0=np.floor(sy).astype(int);fx=(sx-x0)[...,None];fy=(sy-y0)[...,None];g=lambda y,x:np.where(((x>=0)&(x<S)&(y>=0)&(y<S))[...,None],a[y.clip(0,S-1),x.clip(0,S-1)],0)
    o=(g(y0,x0)*(1-fx)+g(y0,x0+1)*fx)*(1-fy)+(g(y0+1,x0)*(1-fx)+g(y0+1,x0+1)*fx)*fy;al=o[...,3:];o[...,:3]=np.where(al>0,o[...,:3]*255/np.maximum(al,1),0);return Image.fromarray(o.clip(0,255).astype('uint8'))
def seat(ph):x,y=SEAT[0]*S,SEAT[1]*S;return x+float(dxf(np.array(y),ph)),y+float(dyf(np.array(x),np.array(y),ph))
FPS=20;T=1.2;N=int(T*FPS)*3;W,H=1040,470;tuft=[(random.uniform(0,W+80),random.uniform(60,H-20)) for _ in range(60)];fr=[]
for n in range(N):
    t=n/FPS;ph=(t/T)%1;o=Image.new('RGBA',(W,H),(111,140,96,255));d=ImageDraw.Draw(o)
    for x,y in tuft:X=(x-t*95)%(W+80)-40;Y=(y-t*48)%(H+40)-20;d.line([X,Y,X-3,Y-9],fill=(88,118,74),width=3);d.line([X+4,Y,X+7,Y-8],fill=(88,118,74),width=3)
    for r,cx in((0,260),(1,780)):
        ox,oy=cx-S//2,20;k=int(ph*4)%4;q=warp(walk[k],ph) if r else walk[k];fm=warp(front,ph) if r else front
        d.ellipse([cx-130,oy+S*.8,cx+130,oy+S*.9],fill=(84,110,70));o.alpha_composite(q,(ox,oy))
        if r:
            sx,sy=seat(ph-.05);ang=math.sin((ph-.12)*4*math.pi)*2.6+math.sin((ph-.1)*2*math.pi)*1.6;st=1+.022*math.sin((ph-.18)*4*math.pi);m=man.resize((HS,int(HS*st)),3).rotate(ang,3,center=(HS*HP[0],HS*st*HP[1]))
        else:sx,sy=SEAT[0]*S,SEAT[1]*S;m=man;st=1
        o.alpha_composite(m,(int(ox+sx-HS*HP[0]),int(oy+sy-HS*st*HP[1])));o.alpha_composite(fm,(ox,oy));d=ImageDraw.Draw(o)
        d.text((cx-40,6),('지금','바꿀 것')[r],font=F,fill=(255,240,180))
    fr.append(o.convert('RGB'))
p=fr[3].quantize(200,dither=0);q=[x.quantize(palette=p,dither=0) for x in fr];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=50,loop=0)
o=Image.new('RGB',(1040,940));[o.paste(fr[k].resize((520,235)),(i%2*520,i//2*235)) for i,k in enumerate((0,3,6,9,12,15,18,21))];o.save('/tmp/ride.png')
