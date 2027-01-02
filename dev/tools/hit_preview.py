"""펫끼리 치고받는 장면의 견본(할 일 0-115). 사용자에게 보여 준 GIF 를 만든다. 게임에는 들어가지 않는다: python3 dev/tools/hit_preview.py <나올 gif>
한 장면의 때(초): 웅크림 a → 달려듦 b → 닿아서 멈춤 h → 밀려남 k → 돌아옴 r. 무게(w 1 가벼움 2 보통 3 무거움)로 모두 달라진다"""
import math,random,sys
from PIL import Image,ImageDraw,ImageFont
V='/home/claude/stonewind/dev/art_src/v52/';C={};random.seed(4)
F=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',34);F2=F.font_variant(size=20)
PET={'mam':('mammoth_ice',300,3),'boar':('boar_brown',225,2),'pig':('pig_peach',165,1)}
TM={1:dict(a=.16,b=.15,h=.07,k=.28,r=.28),2:dict(a=.3,b=.17,h=.11,k=.36,r=.34),3:dict(a=.5,b=.26,h=.18,k=.46,r=.46)}
def cell(p,s,k,back):
    k+=4*back if s!='idle' else 0
    if s=='idle':k=5 if back else 2
    q=(p,s,k)
    if q not in C:
        n,S,_=PET[p];m=Image.open(f'{V}{n}_{s}.webp').convert('RGBA').crop((k%4*384,k//4*384,k%4*384+384,k//4*384+384));C[q]=m.resize((S*384//300,)*2,3)
    return C[q]
def draw(o,p,s,k,back,x,y,sx=1,sy=1,rot=0,white=0):
    m=cell(p,s,k,back);W,H=m.size;m=m.resize((max(1,int(W*sx)),max(1,int(H*sy))),3)
    if white:a=m.getchannel('A');m=Image.blend(m,Image.merge('RGBA',[Image.new('L',m.size,255)]*3+[a]),white)
    if rot:m=m.rotate(rot,3,center=(m.width/2,m.height*.62))
    sh=Image.new('RGBA',(int(W*.6),int(H*.14)),0);ImageDraw.Draw(sh).ellipse([0,0,sh.width-1,sh.height-1],fill=(30,40,20,70));o.alpha_composite(sh,(max(0,int(x-sh.width/2)),max(0,int(min(y,draw.g)-sh.height/2)))) if draw.g else None
    X,Y=int(x-m.width/2),int(y-m.height*.85);t=Image.new('RGBA',o.size,0);t.paste(m,(X,Y));o.alpha_composite(t)
ez=lambda t:1-(1-t)**3;ein=lambda t:t*t*t
FOE=(330,330);OUR=(720,530);FPS=25
def scene(at,df,ours,dmg,act,text):
    """at 이 df 를 친다. ours 면 아래의 우리 펫이 친다. act: 공격 그림의 칸(웅크림, 나아감, 닿음, 마침)"""
    T=TM[PET[at][2]];wa,wd=PET[at][2],PET[df][2];A,D=(OUR,FOE) if ours else (FOE,OUR);dx,dy=D[0]-A[0],D[1]-A[1];L=math.hypot(dx,dy);ux,uy=dx/L,dy/L
    gap=(PET[at][1]+PET[df][1])*.27;push=[0,26,46,70][wa]*[0,1.5,1,.28][wd];out=[];t0=.35;ta=t0+T['a'];tb=ta+T['b'];th=tb+T['h'];tk=th+T['k'];tr=tk+T['r'];end=tr+.35
    dust=[(random.uniform(-1,1),random.uniform(.2,1),random.uniform(.5,1)) for _ in range(6+wa*5)]
    for n in range(int(end*FPS)):
        t=n/FPS;o=Image.new('RGBA',(1040,640),(111,140,96,255));d=ImageDraw.Draw(o);br=math.sin(t*5)*.02
        ax,ay=A;s,k,sx,sy,z=('idle',0,1-br/2,1+br,0)
        if t0<=t<ta:q=ez((t-t0)/T['a']);s,k=act[0];ax-=ux*18*wa*q;ay-=uy*18*wa*q;sx,sy=1+.06*q,1-.08*q
        elif ta<=t<tb:
            q=ein((t-ta)/T['b']) if wa>1 else (t-ta)/T['b'];s,k=act[1];M=L-gap;ax+=ux*(-18*wa+(M+18*wa)*q);ay+=uy*(-18*wa+(M+18*wa)*q);z=math.sin(q*math.pi)*(46 if wa!=2 else 12);sx,sy=1.05,.97
        elif tb<=t<th:s,k=act[2];ax+=ux*(L-gap);ay+=uy*(L-gap);sx,sy=1.07,.93
        elif th<=t<tk:q=ez((t-th)/T['k']);s,k=act[2] if q<.55 else act[3];b=(L-gap)*(1-(.30 if wa<wd else .06)*q);ax+=ux*b;ay+=uy*b;z=math.sin(q*math.pi)*(34 if wa<wd else 0)
        elif tk<=t<tr:q=(t-tk)/T['r'];q=q*q*(3-2*q);b=(L-gap)*(1-(.30 if wa<wd else .06))*(1-q);ax+=ux*b;ay+=uy*b;z=abs(math.sin(q*math.pi*2))*10
        bx,by=D;ds,dk,dsx,dsy,dr,w=('idle',0,1,1-br,0,0);dz=0
        if tb<=t<th:ds,dk=('react',0);w=.75 if t<tb+.05 else .25;sq=.05+.05*max(0,wa-wd+1);dsx,dsy=1+sq,1-sq*1.4;j=(3+wa*2)*(1 if n%2 else -1);bx+=j
        elif th<=t<tk:
            q=(t-th)/T['k'];e=ez(q);fly=wa-wd>=1;ds,dk=('react',1 if fly and q<.9 else 0);bx+=ux*push*e;by+=uy*push*e;dz=math.sin(q*math.pi)*(push*.45 if fly else push*.12)
        elif tk<=t<tr:q=(t-tk)/T['r'];q=q*q*(3-2*q);bx+=ux*push*(1-q);by+=uy*push*(1-q);ds,dk=('react',0) if q<.35 else ('idle',0)
        L2=[(by,lambda:(setattr(draw,'g',by),draw(o,df,ds,dk,0 if ours else 1,bx,by-dz,dsx,dsy,dr,w))),(ay,lambda:(setattr(draw,'g',ay),draw(o,at,s,k,1 if ours else 0,ax,ay-z,sx,sy)))]
        for _,f in sorted(L2,key=lambda v:v[0]):f()
        hx,hy=D[0]-ux*PET[df][1]*.22,D[1]-uy*PET[df][1]*.1-PET[df][1]*.28;d=ImageDraw.Draw(o)
        if tb<=t<tb+.14:
            R=(26+22*wa)*(1-.4*(t-tb)/.14)
            for c,m in(((255,214,90),1),((255,255,240),.6)):d.polygon([(hx+math.cos(i*math.pi/8+.3)*R*m*(1 if i%2==0 else .4),hy+math.sin(i*math.pi/8+.3)*R*m*(1 if i%2==0 else .4)) for i in range(16)],fill=c)
        if t>=tb and wa>1:
            q=(t-tb)/.5
            if q<1:
                for(a,b,c) in dust:X=ax+a*(60+50*wa)*(.5+ez(q));Y=ay+6-b*26*ez(q);r=(5+4*wa)*c*(1-q);d.ellipse([X-r,Y-r*.7,X+r,Y+r*.7],fill=(214,200,160))
        if t>=tb:
            q=(t-tb)/.8
            if q<1:Y=D[1]-PET[df][1]*.72-44*ez(min(1,q*2));G=F.font_variant(size=int((28+9*wa)*(1+.35*max(0,1-q*6))));d.text((D[0]-20,Y),f'-{dmg}',font=G,fill=(255,255,255),stroke_width=4,stroke_fill=(60,30,10))
        if tb<=t<tb+.1+.09*wa and wa>1:
            q=1-(t-tb)/(.1+.09*wa);a=(4 if wa==2 else 11)*q*(1 if n%2 else -1);o2=Image.new('RGBA',o.size,(111,140,96,255));o2.paste(o,(int(a*.5),int(a)));o=o2
        ImageDraw.Draw(o).text((16,604),text,font=F2,fill=(255,240,180));out.append(o.convert('RGB').resize((780,480),3))
    return out
def gang(text):
    """다굴: 가벼운 것부터 무거운 것 차례로 꽂힌다. 먼저 꽂힌 펫은 붙어서 누르고 있다가 마지막 한 방에 상대가 크게 날아가면 함께 물러난다"""
    G=[('pig',(560,590),(-6,-64),1),('boar',(700,520),(-104,10),2),('mam',(860,600),(-150,-20),3)];TG=(330,300);df='boar';gap=.2;t0=.3;t1=.95;last=t1+gap*(len(G)-1);hold=.2;tk=last+hold;tf=tk+.55;tr=tf+.5;end=tr+.35;out=[];dm=(23,86,214)
    spot=[(TG[0]+78,TG[1]+92),(TG[0]+128,TG[1]+20),(TG[0]+185,TG[1]+120)]
    dust=[(random.uniform(-1,1),random.uniform(.2,1),random.uniform(.5,1)) for _ in range(26)]
    for n in range(int(end*FPS)):
        t=n/FPS;o=Image.new('RGBA',(1040,640),(111,140,96,255));J=[];bx,by=TG;dz=0;ds,dk,dsx,dsy,w=('idle',0,1,1,0);hits=[t1+gap*i for i in range(len(G))]
        for i,h in enumerate(hits):
            if h<=t<h+gap or i==len(G)-1 and h<=t<tk:
                e=t-h;q=max(0,1-e/.12);ds,dk=('react',0);w=.7 if e<.05 else 0;sq=(.05+.05*i)*max(.35,q);dsx,dsy=1+sq,1-sq*1.4;bx-=6*(i+1)*.8;by-=3*(i+1)*.8;bx+=(3+3*i)*(1 if n%2 else -1)*(q>0)
        if tk<=t<tf:q=(t-tk)/(tf-tk);e=ez(q);bx-=14+120*e;by-=7+44*e;dz=math.sin(q*math.pi)*70;ds,dk=('react',1 if q<.92 else 0)
        elif tf<=t<tr:q=(t-tf)/(tr-tf);q=q*q*(3-2*q);bx-=134*(1-q);by-=51*(1-q);ds,dk=('react',0) if q<.4 else ('idle',0)
        J.append((by,df,ds,dk,0,bx,by-dz,dsx,dsy,w,by))
        for i,(p,(hx,hy),_,wa) in enumerate(G):
            h=hits[i];b=TM[wa]['b'];X,Y=hx,hy;s,k,sx,sy,z=('idle',0,1,1,0);sx0,sy0=spot[i]
            if t0<=t<h-b:q=ez(min(1,(t-t0)/.35));s,k='attack',0;X+=12*wa*q;Y+=6*wa*q;sx,sy=1+.05*q,1-.07*q
            elif h-b<=t<h:q=(t-h+b)/b;q=ein(q) if wa>1 else q;s,k='attack',1;X=hx+12*wa+(sx0-hx-12*wa)*q;Y=hy+6*wa+(sy0-hy-6*wa)*q;z=math.sin(q*math.pi)*(46 if wa!=2 else 12)
            elif h<=t<tk:s,k='attack',2;X,Y=sx0,sy0;e=max(0,1-(t-h)/.12);sx,sy=1+.07*e,1-.07*e
            elif tk<=t<tk+.25:s,k='attack',3;X,Y=sx0,sy0
            elif tk+.25<=t<tk+.7:q=(t-tk-.25)/.45;q=q*q*(3-2*q);X=sx0+(hx-sx0)*q;Y=sy0+(hy-sy0)*q;z=abs(math.sin(q*math.pi*2))*10
            J.append((Y,p,s,k,1,X,Y-z,sx,sy,0,Y))
        for _,p,s,k,bk,X,Y,sx,sy,w_,gr in sorted(J,key=lambda v:v[0]):draw.g=gr;draw(o,p,s,k,bk,X,Y,sx,sy,0,w_)
        d=ImageDraw.Draw(o)
        for i,h in enumerate(hits):
            if h<=t<h+.14:
                R=(44,64,104)[i]*(1-.4*(t-h)/.14);cx,cy=TG[0]+(20,34,26)[i],TG[1]-(40,70,40)[i]
                for c,m in(((255,214,90),1),((255,255,240),.6)):d.polygon([(cx+math.cos(a*math.pi/8+.3+i)*R*m*(1 if a%2==0 else .4),cy+math.sin(a*math.pi/8+.3+i)*R*m*(1 if a%2==0 else .4)) for a in range(16)],fill=c)
            q=(t-h)/.55
            if 0<=q<1:d.text((TG[0]-120+i*88,TG[1]-150-30*ez(q)-i*8),f'-{dm[i]}',font=F.font_variant(size=(26,32,40)[i]),fill=(255,255,255),stroke_width=4,stroke_fill=(60,30,10))
        if t>=last:
            q=(t-last)/.5
            if q<1:
                for(a,b,c) in dust:X=spot[2][0]-40+a*200*(.5+ez(q));Y=spot[2][1]+6-b*28*ez(q);r=16*c*(1-q);d.ellipse([X-r,Y-r*.7,X+r,Y+r*.7],fill=(214,200,160))
        if t>=tk:
            q=(t-tk)/1.1
            if q<1:
                k=1+.5*max(0,1-q*7);d.text((210,40),'다굴 3명!',font=F.font_variant(size=int(30*k)),fill=(255,120,90),stroke_width=4,stroke_fill=(60,20,10));d.text((200,82),f'-{sum(dm)}',font=F.font_variant(size=int(56*k)),fill=(255,224,74),stroke_width=5,stroke_fill=(60,30,10))
        for h,A,l in((last,13,.28),(hits[1],4,.14)):
            if h<=t<h+l:a=A*(1-(t-h)/l)*(1 if n%2 else -1);o2=Image.new('RGBA',o.size,(111,140,96,255));o2.paste(o,(int(a*.5),int(a)));o=o2
        ImageDraw.Draw(o).text((16,604),text,font=F2,fill=(255,240,180));out.append(o.convert('RGB').resize((780,480),3))
    return out
if __name__=='__main__':
    I=[('attack',i) for i in range(4)]
    fr=scene('boar','pig',1,86,I,'보통 무게: 보어가 들이받는다')+scene('mam','boar',0,214,I,'무겁다: 맘모스가 내려찍는다')+scene('pig','mam',1,23,I,'가볍다: 피그의 박치기. 맘모스는 꿈쩍 안 한다')
    if 'gang' in sys.argv:fr=gang('다굴: 셋이 차례로 꽂고 마지막에 날아간다')
    pal=fr[20].quantize(160,dither=0);q=[x.quantize(palette=pal,dither=0) for x in fr];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=40,loop=0)
    ks=[int(i*len(fr)/16) for i in range(16)];o=Image.new('RGB',(1560,960))
    for i,k in enumerate(ks):o.paste(fr[k].resize((390,240)),(i%4*390,i//4*240))
    o.save('/tmp/hit.png');print(len(fr)/25)
