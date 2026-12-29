"""캐릭터 고르는 화면의 배경 「네 원소의 광장」을 게임에 있는 그림(집, 나무, 바위, 바닥)으로 짠다.
가운데 새 석상, 둘레에 땅·물·불·바람 제단 넷, 네 귀퉁이가 저마다 다른 원소의 땅(숲, 연못, 붉은 잎, 꽃바람). 직접 넣은 18종은 쓰지 않는다.
쓰는 법: python3 dev/tools/art_v13/select_bg.py [미리 볼 png]   → ext/ui/select_plaza.webp"""
import sys,os,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/';W,H=2000,1230;CX,CY,RX,RY=1000,610,640,300;rg=np.random.RandomState(11)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
def tile(n,s=1.0,g=(1,1,1)):
    im=Image.open(R+'textures/'+n).convert('RGB');w=int(im.width*s);im=im.resize((w,int(w*.72)),Image.LANCZOS);a=np.asarray(im,np.float32);a=np.tile(a,(H//a.shape[0]+1,W//a.shape[1]+1,1))[:H,:W];return a*np.array(g,np.float32)
def noise(s,seed):
    r=np.random.RandomState(seed);a=r.rand(H//s+3,W//s+3).astype(np.float32);return cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC)
N=noise(120,1)*.6+noise(38,2)*.28+noise(12,3)*.12
def mask(d,soft=.09): return np.clip((d+(N-.5)*.55)/soft+.5,0,1)[...,None]
# 바닥: 네 귀퉁이
G=tile('dl_grass.jpg',1.0,(.9,.96,.86));u=(xx-CX)/(W/2);v=(yy-CY)/(H/2)
G=G*(1-(m:=mask(np.minimum(u,-v)-.12)))+tile('skybloom.jpg',1.3,(.92,.93,.9))*m
G=G*(1-(m:=mask(np.minimum(u,v)-.10)))+tile('warmsoil.jpg',1.3,(1.22,.86,.62))*m
G=G*(1-(m:=mask(np.minimum(-u,v)-.12)))+tile('dl_grass2.jpg',1.0,(.88,.98,1.0))*m
# 연못
pd=1-np.sqrt(((xx-215)/330)**2+((yy-985)/175)**2);m=mask(pd+.0,.05);rim=mask(pd+.12,.06);G=G*(1-rim)+tile('dl_sand.jpg',1,(.86,.84,.74))*rim;G=G*(1-m)+tile('dl_water.jpg',1.0,(.95,1.02,1.0))*m;sh=mask(pd-.02,.03)-mask(pd-.08,.05);G+=sh*22
im=Image.fromarray(np.clip(G,0,255).astype(np.uint8));S=2
# 돌바닥: 타원 고리마다 돌을 놓는다. 셋째 고리에는 원소 빛깔 돌
lay=Image.new('RGBA',(W*S,H*S),(0,0,0,0));d=ImageDraw.Draw(lay)
def P(r,a): return((CX+np.cos(a)*r*RX)*S,(CY+np.sin(a)*r*RY)*S)
def stone(r0,r1,a0,a1,c,g=.0042,ga=None):
    ga=ga or .0052/max(r0,.2);n=max(3,int((a1-a0)/.03));A=np.linspace(a0+ga,a1-ga,n);q=[P(r1-g,a) for a in A]+[P(r0+g,a) for a in A[::-1]];d.polygon(q,fill=tuple(int(x) for x in c)+(255,))
    hi=[P(r0+g*1.7,a) for a in A];d.line(hi if np.sin((a0+a1)/2)>0 else [P(r1-g*1.7,a) for a in A],fill=tuple(int(min(255,x*1.13)) for x in c)+(255,),width=3);lo=[P(r1-g*1.7,a) for a in A] if np.sin((a0+a1)/2)>0 else hi;d.line(lo,fill=tuple(int(x*.86) for x in c)+(255,),width=3)
d.ellipse([*P(1.035,np.pi)[:1],(CY-RY*1.035)*S,(CX+RX*1.035)*S,(CY+RY*1.035)*S],fill=(138,116,86,255))
base=np.array([212,190,154]);EC={'e':(196,146,82),'a':(118,184,150),'w':(96,158,196),'f':(206,104,72)}
rings=np.array([.30,.41,.52,.62,.72,.815,.91,1.0])
for i in range(len(rings)-1):
    n=int(26+i*7);o=rg.rand()*.2
    for k in range(n):
        a0=(k+o+rg.uniform(-.1,.1)*.6)/n*2*np.pi;a1=(k+1+o)/n*2*np.pi;c=base*rg.uniform(.88,1.06)*np.array([1,rg.uniform(.98,1.01),rg.uniform(.94,1.02)]);md=(a0+a1)/2%(2*np.pi)
        if i==2:
            e='f' if md<np.pi/2 else 'w' if md<np.pi else 'e' if md<1.5*np.pi else 'a';c=c*.45+np.array(EC[e])*.55*rg.uniform(.9,1.08)
        elif i==5: c*=.9
        stone(rings[i],rings[i+1],a0,a1,c)
# 길: 앞, 왼쪽, 오른쪽, 뒤
def path(x0,y0,x1,y1,w0,w1,n):
    n=int(n*1.0)
    for k in range(n):
        t0,t1=k/n,(k+1)/n;m=2 if w0<170 else 3
        for j in range(m):
            f=lambda t,q:((x0+(x1-x0)*t+(q-.5)*(w0+(w1-w0)*t)*(1 if abs(y1-y0)>abs(x1-x0) else 0))*S,(y0+(y1-y0)*t+(q-.5)*(w0+(w1-w0)*t)*(0 if abs(y1-y0)>abs(x1-x0) else 1))*S)
            q0,q1=j/m+.01,(j+1)/m-.01;g=.018;c=tuple(int(v) for v in base*rg.uniform(.84,1.02));b=[f(t0+g/2,q0),f(t0+g/2,q1),f(t1-g/2,q1),f(t1-g/2,q0)];b=[(a+rg.uniform(-4,4),e+rg.uniform(-3,3)) for a,e in b];d.polygon(b,fill=c+(255,));d.line([b[0],b[1]] if abs(y1-y0)>abs(x1-x0) else [b[0],b[3]],fill=tuple(int(min(255,v*1.12)) for v in c)+(255,),width=3)
path(1000,905,1000,1260,250,310,8);path(372,600,-40,560,96,110,8);path(1628,600,2040,560,96,110,8);path(1000,318,1000,150,150,110,5)
lay=lay.resize((W,H),Image.LANCZOS);sd=lay.getchannel('A').filter(ImageFilter.GaussianBlur(9)).point(lambda v:v*.5);im.paste(Image.new('RGB',(W,H),(60,48,24)),(0,5),sd);im.paste(lay,(0,0),lay)
a=np.asarray(im,np.float32);tx=tile('cv_sandp.jpg',.9);tx=tx.mean(2,keepdims=True)/tx.mean();al=np.asarray(lay.getchannel('A'),np.float32)[...,None]/255;a=a*(1+al*(tx-1)*.75);a*=1-al*.10*np.clip(noise(90,7)-.4,0,1)[...,None]*2
im=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
def shade(c,x,y,rx,ry,a=120):
    e=Image.new('L',(W,H),0);ImageDraw.Draw(e).ellipse([x-rx,y-ry,x+rx,y+ry],fill=a);e=e.filter(ImageFilter.GaussianBlur(5));o=Image.new('RGBA',(W,H),(48,34,16,0));o.putalpha(e);c.alpha_composite(o)
# 가운데 단: 두 층
def dais(c,rx,h,top,side,y):
    q=ImageDraw.Draw(c);ry=rx*.47;shade(c,CX+4,y+h+10,rx+20,ry+10,120)
    q.rectangle([CX-rx,y,CX+rx,y+h],fill=side);q.ellipse([CX-rx,y+h-ry,CX+rx,y+h+ry],fill=side);n=26
    for k in range(n+1):
        t=np.pi*k/n;x=CX+np.cos(t)*rx;Y=y+np.sin(t)*ry;q.line([x,Y,x,Y+h],fill=tuple(int(v*.72) for v in side[:3])+(255,),width=3)
    q.ellipse([CX-rx,y-ry,CX+rx,y+ry],fill=tuple(int(v*.8) for v in top[:3])+(255,));q.ellipse([CX-rx+5,y-ry+3,CX+rx-5,y+ry-4],fill=top);q.arc([CX-rx+5,y-ry+3,CX+rx-5,y+ry-4],0,180,fill=tuple(int(min(255,v*1.12)) for v in top[:3])+(255,),width=4);q.ellipse([CX-rx*.74,y-ry*.74,CX+rx*.74,y+ry*.74],outline=tuple(int(v*.82) for v in top[:3])+(255,),width=4)
dais(im,196,30,(206,186,152,255),(158,136,104,255),610);dais(im,140,28,(222,204,170,255),(170,148,114,255),584)
# 물건
C={}
def spr(n,w,fl=0,tint=None):
    k=(n,w,fl,tint)
    if k not in C:
        q=Image.open(R+n+'/main.png').convert('RGBA');q=q.crop(q.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox());h=round(q.height*w/q.width);q=q.resize((w,h),Image.LANCZOS)
        if q.width>300 and 0: pass
        if fl:q=q.transpose(Image.FLIP_LEFT_RIGHT)
        if tint: b=np.asarray(q,np.float32).copy();b[...,:3]*=np.array(tint);q=Image.fromarray(np.clip(b,0,255).astype(np.uint8))
        C[k]=q
    return C[k]
L=[]
def put(n,x,y,w,fl=0,sh=1,tint=None,z=None): L.append((y if z is None else z,x,y,n,w,fl,sh,tint))
E='environment/';B='buildings/'
def fx(k,x,y):L.append((y,x,y,'fx:'+k,128,0,1,None))
# 뒤쪽 숲: 왼쪽은 땅(초록), 오른쪽은 바람(꽃나무)
for x,y,n,w in((60,250,'tree_v',330),(250,175,'tree_g',320),(470,150,'tree_pine',190),(620,190,'tree_v',300),(800,130,'tree_pine',180),(900,190,'tree_g',300),(1090,185,'tree_v',300),(1210,130,'tree_blossom',320),(1390,190,'tree_bloom',330),(1570,140,'tree_blossom',320),(1750,180,'tree_bloom',330),(1950,250,'tree_blossom',340),(-10,420,'tree_g',300),(2010,430,'tree_bloom',320)):put(E+n,x,y,w)
put(E+'cave_rock_b',640,318,190);put(E+'dc_rocks_moss',500,262,150);put(E+'fern_giant',735,300,120);put(E+'bush',870,292,120);put(E+'bush',1135,292,120,1);put(E+'boulder_moss',300,300,150)
put(B+'b_home',385,440,430);put(B+'b_skill',1600,440,430)
put(B+'tent_market',1290,330,250);put(B+'house_hide',765,345,270) if 0 else None
put(E+'dc_totem_small',600,430,92);put(B+'torch',800,372,34);put(B+'torch',1200,372,34);put(E+'dc_flowers2',1420,420,130);put(E+'dc_flowers1',190,470,130);put(E+'grass_bloom',1830,455,100)
put(E+'monolith',120,560,110);put(E+'dc_stump',55,640,120);put(E+'dc_mushroom',215,585,80)
put(B+'statue_sky',1000,604,262)
fx('earth',545,512);fx('water',755,448);fx('fire',1245,448);fx('wind',1455,512)
# 왼쪽 앞 물, 오른쪽 앞 불
put(E+'palm',70,870,230);put(E+'dc_reeds',400,905,130);put(E+'dc_reeds',30,1010,150);put(E+'dc_lily',210,1010,190);put(E+'dc_lily',330,1085,140,1);put(E+'dc_shells',470,1010,110);put(E+'rock_shore',540,1090,130);put(E+'dc_reeds',560,1185,150);put(E+'dc_flowers1',640,1010,120);put(E+'bush',690,1130,150);put(E+'node_shell',420,1170,110);put(B+'jar',105,745,60);put(B+'jar',60,765,70)
put(E+'fr_tree',1930,850,380);put(E+'fr_tree',1880,1150,430,1);put(E+'fr_crack',1590,950,190);put(E+'fr_bush',1470,1010,180);put(E+'fr_torch',1735,870,70);put(E+'fr_bush',1690,1110,200,1);put(E+'fr_crag',1530,1150,220);put(E+'fr_sprout',1385,1100,90);put(E+'fr_bush',1330,1190,170);put(E+'rock_lava',1800,960,80);put(E+'fr_sapling',1960,660,120);put(E+'fr_bush',1870,610,150)
for i in range(46):
    x,y=rg.randint(0,W),rg.randint(300,H)
    if ((x-CX)/(RX*1.12))**2+((y-CY)/(RY*1.18))**2<1 or abs(x-CX)<190 and y>850 or abs(y-575)<75 or ((x-215)/350)**2+((y-985)/190)**2<1:continue
    n=('tuft','flower') if x<CX else ('tuft_gold',) if y>CY else ('tuft_bloom','flower');put(E+n[i%len(n)],x,y,rg.randint(38,62),i%2,0)
L.sort(key=lambda q:q[0]);DX=Image.new('L',(W,H),0)
def pedestal(k,x,y):
    shade(im,x+8,y+4,50,17,130);q=ImageDraw.Draw(im);s=(168,148,116,255);t=(216,198,164,255);q.rectangle([x-36,y-44,x+36,y],fill=s);q.ellipse([x-36,y-15,x+36,y+15],fill=s);q.polygon([(x-36,y-44),(x-14,y-44),(x-14,y+13),(x-36,y)],fill=(178,162,134,255));c={'earth':(222,160,74,255),'water':(80,170,226,255),'fire':(236,104,54,255),'wind':(96,208,160,255)}[k];q.ellipse([x-13,y-30,x+13,y-4],fill=(92,76,56,255));q.ellipse([x-9,y-26,x+9,y-8],fill=c)
    q.ellipse([x-46,y-62,x+46,y-28],fill=(120,104,80,255));q.ellipse([x-46,y-68,x+46,y-34],fill=t);q.ellipse([x-34,y-63,x+34,y-39],fill=(122,104,80,255))
    g0=np.zeros((240,240,4),np.float32);Y,X=np.mgrid[0:240,0:240];r=np.hypot(X-120,Y-120)/120;g0[...,:3]=c[:3];g0[...,3]=np.clip(1-r,0,1)**1.7*150;im.alpha_composite(Image.fromarray(g0.astype(np.uint8)),(x-120,y-210))
    f=Image.open(R+f'ui/fx_el_{k}.png').convert('RGBA');n=f.height;f=f.crop((n,0,2*n,n));f=f.crop(f.getchannel('A').point(lambda v:255 if v>30 else 0).getbbox());f.thumbnail((132,138),Image.LANCZOS);im.alpha_composite(f,(x-f.width//2,y-44-f.height))
for z,x,y,n,w,fl,sh,t in L:
    if n[:3]=='fx:':pedestal(n[3:],x,y);continue
    q=spr(n,w,fl,t)
    if sh:
        e=Image.new('RGBA',(int(w*1.25),int(w*.34)),(0,0,0,0));ImageDraw.Draw(e).ellipse([w*.06,w*.05,w*1.18,w*.29],fill=(40,30,14,120));e=e.filter(ImageFilter.GaussianBlur(max(2,w*.02)));px,py=int(x-w*.55),int(y-w*.19);tmp=Image.new('RGBA',(W,H),(0,0,0,0));tmp.paste(e,(px,py));im.alpha_composite(tmp)
    tmp=Image.new('RGBA',(W,H),(0,0,0,0));tmp.paste(q,(int(x-q.width/2),int(y-q.height)));im.alpha_composite(tmp)
# 빛: 왼쪽 위에서 따뜻하게, 가장자리는 조금 어둡게
a=np.asarray(im.convert('RGB'),np.float32);l=1.05-.20*np.clip(np.hypot((xx-CX)/1150,(yy-560)/760)-.55,0,1)*1.6;a*=l[...,None];a*=np.array([1.03,1.0,.95])
im=Image.fromarray(np.clip(a,0,255).astype(np.uint8));o=R+'ui/select_plaza.webp';im.save(o,quality=78,method=6);print(os.path.getsize(o)//1024,'KB')
if len(sys.argv)>1:im.save(sys.argv[1])
