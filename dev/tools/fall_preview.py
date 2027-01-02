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
    F=(540,500);out=[];a=.5;end=4.4;kn=1.05;th=1.62
    for n in range(int(end*25)):
        t=n/25;o=Image.new('RGBA',(W,H),BG);e=t-a;st=cell(pet,'idle',2,S);hu=cell(pet,'react',0,S);x,y=F;z=0;sx=sy=1;tint=None
        if e<0:m=sink(st,0,0,math.sin(t*3)*.012)
        elif e<kn: # 눌렸다가 두 번 비틀거린다. 점점 크게
            q=e/kn;k=math.exp(-e*9);w=math.sin(q*math.pi*2.5)*(.03+.07*q);m=sink(mix(st,hu,(e-.02)/.1),w-.03*k,.05*k+.05*q,.07*k+.05*q*abs(math.sin(q*math.pi*2.5)));x+=w*60;tint=((255,255,255),.6*(e<.05))
        elif e<th: # 앞무릎이 꺾이고 몸이 앞으로 쏠린다. 처음은 천천히 나중은 빠르게
            q=(e-kn)/(th-kn);w0=math.sin(math.pi*2.5)*.10;g=q*q;m=sink(hu,w0*(1-q)+.02*q,.05+.30*g,.05+.12*g);x+=6+10*g;m=mix(m,cell(pet,'react',2,S),(q-.86)/.14)
        else:
            q=e-th;k=math.exp(-q*8);m=cell(pet,'react',2,S);x+=16;sx,sy=1+.06*k,1-.11*k+.06*math.sin(cl(q/.5)*math.pi*2)*math.exp(-q*5)+(.010*math.sin(q*2) if q>.6 else 0)
        put(o,m,x,y-z,sx,sy,tint,g=y)
        q=e-th
        for h,R0,c in((kn+.38,120,8),(th,215,26)):
            if 0<=e-h<.8:dust(o,F[0]+(60 if c==8 else 10),F[1],(e-h)/.8,R0,c)
        if 0<=q<.36:s_=13*(1-q/.36)**1.5*(1 if n%2 else -1);o2=Image.new('RGBA',o.size,BG);o2.paste(o,(0,int(s_)));o=o2
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
    return out
if __name__=='__main__':
    f=light('pig_peach',210,'가벼운 펫: 통, 통, 통 튕기다 스르르')+heavy('mammoth_ice',400,'무거운 펫: 비틀거리다 앞무릎이 꺾이고 쿵')
    p=f[70].quantize(200,dither=0);q=[x.quantize(palette=p,dither=0) for x in f];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=40,loop=0)
    o=Image.new('RGB',(1560,960));[o.paste(f[k].resize((390,240)),(i%4*390,i//4*240)) for i,k in enumerate((13,16,20,25,29,34,37,45,86,94,102,110,118,125,128,150))];o.save('/tmp/fall.png')
