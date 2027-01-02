"""전투에서 기다리는 펫의 움직임 견본(할 일 0-111). 사용자에게 보여 준 GIF 를 만든다. 게임에는 들어가지 않는다"""
import math,numpy as np
from PIL import Image,ImageDraw,ImageFont
V='/home/claude/stonewind/dev/art_src/v52/';E='/home/claude/stonewind/ext/pets/'
def cell(p,k):
    m=Image.open(p).convert('RGBA');return m.crop((k%4*384,k//4*384,k%4*384+384,k//4*384+384))
def nw(n):return lambda s,k:cell(f'{V}{n}_{s}.webp',k)
def od(n):return lambda s,k:cell(f'{E}{n}/{s}.png',k)
# 펫, 크기, 숨 박자(초), 숨 깊이, 좌우 흔들림, 몸짓(시작초, 길이, 그림, 칸)
L=[(nw('mammoth_ice'),.62,2.6,.022,.012,[(1.2,1.3,'attack',0)]),(nw('boar_brown'),.5,1.5,.03,.02,[(3.3,.8,'attack',0)]),(nw('pig_peach'),.36,1.1,.045,.03,[(5.0,.35,'attack',1),(5.5,.35,'attack',1)]),(nw('wyvern_red'),.62,2.1,.028,.018,[(6.3,1.0,'react',3)]),(od('neukdae_f'),.42,1.0,.04,.03,[(2.6,.7,'react',3)]),(od('dolmari_w'),.42,1.9,.035,.02,[(4.4,.5,'react',0)])]
def warp(m,t,T,d,s,j,sq):
    """발은 제자리. 위로 갈수록 오르내리고 옆으로 기운다"""
    a=np.asarray(m).astype(np.float32);a[...,:3]*=a[...,3:]/255;H,W=a.shape[:2];ph=2*math.pi*(t/T+j);b=math.sin(ph);sw=math.sin(ph/2+j)*s;foot=int(H*.85)
    yy=np.arange(H);k=1+d*b-sq;sy=foot-(foot-yy)/k;up=np.clip((foot-yy)/foot,0,1);sx=-sw*up*up*W*.9
    bul=1+d*.5*b*np.sin(np.pi*np.clip(up*1.25,0,1))+sq*.5
    X=np.arange(W)[None,:];xs=(X-W/2-sx[:,None])/bul[:,None]+W/2;ys=np.repeat(sy[:,None],W,1)
    x0=np.floor(xs).astype(int);y0=np.floor(ys).astype(int);fx=(xs-x0)[...,None];fy=(ys-y0)[...,None];g=lambda y,x:np.where(((x>=0)&(x<W)&(y>=0)&(y<H))[...,None],a[y.clip(0,H-1),x.clip(0,W-1)],0)
    o=(g(y0,x0)*(1-fx)+g(y0,x0+1)*fx)*(1-fy)+(g(y0+1,x0)*(1-fx)+g(y0+1,x0+1)*fx)*fy;al=o[...,3:];o[...,:3]=np.where(al>0,o[...,:3]*255/np.maximum(al,1),0);return Image.fromarray(o.clip(0,255).astype('uint8'))
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',18);C={}
def get(f,s,k):
    if (id(f),s,k) not in C:C[id(f),s,k]=f(s,k).resize((288,288),3)
    return C[id(f),s,k]
fr=[];DUR=8;FPS=14
for n in range(DUR*FPS):
    t=n/FPS;o=Image.new('RGB',(1040,430),(111,140,96));D=ImageDraw.Draw(o);D.text((10,4),'지금',font=F,fill=(255,255,255));D.text((10,214),'바꾼 것',font=F,fill=(255,236,150));x=0
    for j,(f,z,T,d,s,G) in enumerate(L):
        S=int(300*z);cx=95+j*170
        for r in(0,1):
            m=get(f,'idle',2)
            if r:
                sq=0
                for(a,l,sh,k) in G:
                    if a<=t<a+l:m=get(f,sh,k)
                    for e in(a,a+l):sq=max(sq,.07*max(0,1-abs(t-e)/.12))
                m=warp(m,t,DUR/round(DUR/T),d,s,j*.37,sq)
            q=m.resize((S,S),3);o.paste(q,(cx-S//2,190+r*210-int(S*.85)),q)
    fr.append(o)
pal=fr[20].quantize(128,dither=0);fr=[x.quantize(palette=pal,dither=0) for x in fr]
fr[0].save('/mnt/user-data/outputs/pet_idle_preview.gif',save_all=True,append_images=fr[1:],duration=1000//FPS,loop=0,optimize=False)
im=Image.new('RGB',(1040,860));im.paste(fr[24].convert('RGB'),(0,0));im.paste(fr[52].convert('RGB'),(0,430));im.save('/tmp/idle.png')
