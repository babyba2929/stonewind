"""쓰러지는 모습의 견본(할 일 0-120): python3 dev/tools/fall_preview.py <나올 gif>. 게임에는 들어가지 않는다"""
import sys
from moment_preview import *
def rot(m,a):w,h=m.size;return m.rotate(a,3,center=(w/2,h*.62)) if a else m
def dust(o,x,y,q,R0,n=18):
    d=ImageDraw.Draw(o)
    for i in range(n):
        s=-1 if i%2 else 1;X=x+s*R0*(.5+ez(q)*(.5+.5*((i*37)%10)/10));Y=y+4-((i*53)%10)*3*ez(q);r=(6+(i*29)%10)*(1-q)
        if r>1:d.ellipse([X-r,Y-r*.7,X+r,Y+r*.7],fill=(214,200,160))
import numpy as np
def sink(m,lean,front,sq):
    """발은 땅에 두고 몸만 움직인다. lean 위쪽이 옆으로 기욺, front 앞쪽(오른쪽)이 내려앉음, sq 전체가 눌림 (모두 키에 대한 비율)"""
    a=np.asarray(m).astype(np.float32).copy();S=a.shape[0];a[...,:3]*=a[...,3:]/255;Y,X=np.mgrid[0:S,0:S].astype(np.float32);ft=S*.85;up=np.clip((ft-Y)/(S*.6),0,1.3);u=np.clip((X/S-.2)/.6,0,1)
    k=1-sq-front*u*u;sy=ft-(ft-Y)/k;sx=X-lean*S*up**1.5;x0=np.floor(sx).astype(int);y0=np.floor(sy).astype(int);fx=(sx-x0)[...,None];fy=(sy-y0)[...,None];g=lambda y,x:np.where(((x>=0)&(x<S)&(y>=0)&(y<S))[...,None],a[y.clip(0,S-1),x.clip(0,S-1)],0)
    o=(g(y0,x0)*(1-fx)+g(y0,x0+1)*fx)*(1-fy)+(g(y0+1,x0)*(1-fx)+g(y0+1,x0+1)*fx)*fy;al=o[...,3:];o[...,:3]=np.where(al>0,o[...,:3]*255/np.maximum(al,1),0);return Image.fromarray(o.clip(0,255).astype('uint8'))
def mix(a,b,k):
    if k<=0:return a
    if k>=1:return b
    A=np.asarray(a).astype(np.float32);B=np.asarray(b).astype(np.float32);al=A[...,3:]*(1-k)+B[...,3:]*k;c=(A[...,:3]*A[...,3:]*(1-k)+B[...,:3]*B[...,3:]*k)/np.maximum(al,1);return Image.fromarray(np.concatenate([c,al],2).clip(0,255).astype('uint8'))
def light(pet,S,label):
    F=(680,450);out=[];a=.5;end=3.0;A=[(.10,.50,150,80,0,-35),(.50,.80,95,30,-35,-80),(.80,.98,40,9,-80,-100)] # 시작, 끝, 가는 거리, 높이, 도는 각
    for n in range(int(end*25)):
        t=n/25;o=Image.new('RGBA',(W,H),BG);e=t-a;D=z=r=0;sx=sy=1;tint=None;m=cell(pet,'idle',2,S)
        if e<0:sy=1+math.sin(t*6)*.02
        elif e<.10:m=mix(m,cell(pet,'react',0,S),e/.05);sx,sy=1.12,.85;tint=((255,255,255),.6*(e<.05))
        elif e<.98:
            for b0,b1,L,hh,r0,r1 in A:
                if e>=b1:D+=L
                elif e>=b0:q=(e-b0)/(b1-b0);D+=L*q;z=4*hh*q*(1-q);r=r0+(r1-r0)*q;k=max(0,1-q*6)*(b0>.2);sx,sy=1+.13*k,1-.13*k
            m=mix(cell(pet,'react',0,S),cell(pet,'react',1,S),(e-.10)/.08);m=m.rotate(-r*.9,3,center=(S/2,S*.66))
        else:
            q=e-.98;D=285+30*ez(q/.45);lie=cell(pet,'react',2,S);sy=1-.10*math.exp(-q*9)+.012*math.sin(q*2.6);sx=1+.07*math.exp(-q*9);m=mix(cell(pet,'react',1,S).rotate(90,3,center=(S/2,S*.66)),lie,q/.09)
        x,y=F[0]-D*.96,F[1]-D*.28;put(o,m,x,y-z,sx,sy,tint,g=y)
        for h,R0,d0 in((.50,44,150),(.80,32,245),(.98,40,285)):
            if 0<=e-h<.45:dust(o,F[0]-d0*.96,F[1]-d0*.28,(e-h)/.45,R0,9)
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
    return out
def heavy(pet,S,label):
    """누르지 않는다. 그림 넷을 차례로 잇는다: 서기 → 맞기(react 1) → 앞이 무너져 엎드림(attack 3) → 누움(react 3). 몸은 기울기만 한다"""
    F=(540,500);out=[];a=.5;end=4.4;kn=1.25;th=1.75;st,hu,cr,li=[cell(pet,*c,S) for c in(('idle',2),('react',0),('attack',2),('react',2))]
    for n in range(int(end*25)):
        t=n/25;o=Image.new('RGBA',(W,H),BG);e=t-a;x,y=F;tint=None;sy=1;dy=0
        if e<0:sy=1+math.sin(t*3)*.01;m=st
        elif e<kn: # 맞고 비틀, 비틀. 점점 크고 느리게. 발은 그대로
            q=e/kn;w=math.sin(2*math.pi*(1.9*q-.45*q*q))*(.025+.055*q)-.035*math.exp(-e*8);m=sink(mix(st,hu,(e-.02)/.12),w,0,0);tint=((255,255,255),.55*(e<.05))
        elif e<th: # 앞이 먼저 무너진다: 기울다가 웅크린 그림으로
            q=(e-kn)/(th-kn);m=sink(mix(hu,cr,(q-.30)/.28),.03*math.sin(cl(q/.5)*math.pi),0,0);dy=7*sm(q/.5)*(q<.58);x+=10*sm(q)
            if q>.58:dy=-4*math.sin(cl((q-.58)/.42)*math.pi)
        else: # 남은 몸이 털썩 눕는다
            q=e-th;m=sink(mix(cr,li,q/.16),0,0,0);x+=10+10*ez(q/.3);sy=1-.035*math.exp(-q*6)*(q>.1)+(.008*math.sin(q*2) if q>.8 else 0);dy=3*math.exp(-q*7)
        put(o,m,x,y+dy,1,sy,tint,g=y);k1=kn+.58*(th-kn);hit=th+.12
        for h,R0,c in((k1,150,12),(hit,215,26)):
            if 0<=e-h<.8:dust(o,F[0]+(50 if c==12 else 15),F[1],(e-h)/.8,R0,c)
        for h,A in((k1,6),(hit,13)):
            q=e-h
            if 0<=q<.32:s_=A*(1-q/.32)**1.5*(1 if n%2 else -1);o2=Image.new('RGBA',o.size,BG);o2.paste(o,(0,int(s_)));o=o2
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
    return out
if __name__=='__main__':
    f=light('pig_peach',210,'가벼운 펫: 통, 통, 통 튕기다 스르르')+heavy('mammoth_ice',400,'무거운 펫: 비틀비틀, 앞이 무너지고, 쿵')
    p=f[70].quantize(200,dither=0);q=[x.quantize(palette=p,dither=0) for x in f];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=40,loop=0)
    o=Image.new('RGB',(1560,960));[o.paste(f[k].resize((390,240)),(i%4*390,i//4*240)) for i,k in enumerate((13,16,20,25,29,34,37,45,86,94,103,112,122,127,131,150))];o.save('/tmp/fall.png')
