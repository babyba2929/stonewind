"""쓰러지는 모습의 견본(할 일 0-120): python3 dev/tools/fall_preview.py <나올 gif>. 게임에는 들어가지 않는다"""
import sys
from moment_preview import *
def rot(m,a):w,h=m.size;return m.rotate(a,3,center=(w/2,h*.62)) if a else m
def dust(o,x,y,q,R0,n=18):
    d=ImageDraw.Draw(o)
    for i in range(n):
        s=-1 if i%2 else 1;X=x+s*R0*(.5+ez(q)*(.5+.5*((i*37)%10)/10));Y=y+4-((i*53)%10)*3*ez(q);r=(6+(i*29)%10)*(1-q)
        if r>1:d.ellipse([X-r,Y-r*.7,X+r,Y+r*.7],fill=(214,200,160))
def light(pet,S,label):
    F=(620,430);out=[];a=.5;end=2.9
    for n in range(int(end*25)):
        t=n/25;o=Image.new('RGBA',(W,H),BG);e=t-a;x,y,z,sx,sy,r=F[0],F[1],0,1,1,0;c=('idle',2);tint=None
        if e<0:br=math.sin(t*6)*.02;sy=1+br
        elif e<.12:c=('react',0);sx,sy=1.14,.82;x+=4*(1 if n%2 else -1);tint=((255,255,255),.7*(e<.05))
        elif e<.55:q=(e-.12)/.43;c=('react',1);x-=170*q;y-=52*q;z=math.sin(q*math.pi)*95;r=200*q*0+40*math.sin(q*3)+0;r=60*q
        elif e<.78:q=(e-.55)/.23;c=('react',1);x-=170+48*q;y-=52+14*q;z=math.sin(q*math.pi)*28;r=60+28*q;k=max(0,1-q*5);sx,sy=1+.16*k,1-.16*k
        elif e<1.05:q=(e-.78)/.27;c=('react',2);x-=218+26*ez(q);y-=66+8*ez(q);k=math.exp(-q*6);sx,sy=1+.15*k,1-.2*k
        else:c=('react',2);x-=244;y-=74;sy=1+.012*math.sin((e-1)*3)
        put(o,rot(cell(pet,*c,S),r if c[1]==1 else 0),x,y-z,sx,sy,tint,g=y)
        for h,R0,at in((.55,46,170),(.78,34,218)):
            if 0<=e-h<.4:dust(o,F[0]-at,F[1]-at*.305,(e-h)/.4,R0,10)
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
    return out
def heavy(pet,S,label):
    F=(540,500);out=[];a=.5;end=4.2;hit=a+1.55
    for n in range(int(end*25)):
        t=n/25;o=Image.new('RGBA',(W,H),BG);e=t-a;x,y,sx,sy,r=F[0],F[1],1,1,0;c=('idle',2);tint=None;z=0
        if e<0:sy=1+math.sin(t*3)*.015
        elif e<.16:c=('react',0);sx,sy=1.05,.94;x+=5*(1 if n%2 else -1);tint=((255,255,255),.65*(e<.05))
        elif e<1.2:q=(e-.16)/1.04;c=('react',0);r=math.sin(q*math.pi*3)*(1.5+4*q);x+=math.sin(q*math.pi*3)*16*(.4+q);sy=1-.06*q-.03*abs(math.sin(q*math.pi*3))
        elif e<1.55:q=(e-1.2)/.35;q=q*q*q;c=('react',0);r=-5-13*q;x-=8+30*q;sy=.94-.16*q;y+=4*q
        else:
            q=e-1.55;c=('react',2);x-=40;k=math.exp(-q*7);sx,sy=1+.10*k,1-.17*k;z=math.sin(cl((q-.1)/.22)*math.pi)*9 if .1<q<.32 else 0
            if q>.6:sy=1+.01*math.sin(q*2)
        put(o,rot(cell(pet,*c,S),r),x,y-z,sx,sy,tint,g=y)
        q=t-hit
        if 0<=q<.75:dust(o,F[0]-40,F[1],q/.75,210,26)
        if 0<=q<.34:s=15*(1-q/.34)*(1 if n%2 else -1);o2=Image.new('RGBA',o.size,BG);o2.paste(o,(0,int(s)));o=o2
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
    return out
if __name__=='__main__':
    f=light('pig_peach',210,'가벼운 펫: 붕 떠서 데굴, 한 번 튕기고 멈춘다')+heavy('mammoth_ice',400,'무거운 펫: 비틀, 비틀, 천천히 기울다 쿵')
    p=f[70].quantize(200,dither=0);q=[x.quantize(palette=p,dither=0) for x in f];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=40,loop=0)
    o=Image.new('RGB',(1560,960));[o.paste(f[k].resize((390,240)),(i%4*390,i//4*240)) for i,k in enumerate((10,14,18,22,27,31,36,60,76,88,100,112,118,123,126,160))];o.save('/tmp/fall.png')
