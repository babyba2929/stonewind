"""열 명 다굴의 견본(할 일 0-126): 모두 함께 상대 앞에 모인 다음, 한 명씩 치고 제자리로 돌아간다. 게임에는 들어가지 않는다: python3 dev/tools/gang_preview.py <나올 gif>"""
import sys,os,math,random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import hit_preview as H
from PIL import Image,ImageDraw
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'));random.seed(4);FPS=25;C={}
SZ={'mam':190,'boar':140,'pig':110,'foe':215}
def cell(p,s,k,back):
    row=4*back if s not in('idle','walk2') else 0
    if s=='idle':k=5 if back else 2
    q=(p,s,k+row)
    if q not in C:
        if p[0]=='h':m=Image.open(f'{R}/ext/characters/{p}/{s}.png').convert('RGBA');c=256;S=int(c*.6)
        else:n='mammoth_red' if p=='foe' else H.PET[p][0];m=Image.open(f'{R}/dev/art_src/v52/{n}_{s}.webp').convert('RGBA');c=384;S=int(SZ[p]*384/300)
        i=q[2];C[q]=m.crop((i%4*c,i//4*c,i%4*c+c,i//4*c+c)).resize((S,S),3)
    return C[q]
H.cell=cell;ez,ein=H.ez,H.ein
TG=(310,290)
# 서 있는 자리: 뒤에 사람 다섯, 앞에 펫 다섯
OUR=[]
for i,p in enumerate(('hero2','hero3','hero4','hero5','hero2')):OUR.append((p,(560+i*104,612-i*58)))
for i,p in enumerate(('pig','boar','mam','boar','pig')):OUR.append((p,(440+i*112,560-i*62)))
# 모이는 자리: 상대 앞을 두 겹으로 감싼다. 서 있는 차례 그대로라 엇갈리지 않는다
SP=[]
for i in range(5):a=math.radians(108-i*31);SP.append((TG[0]+70+math.cos(a)*265,TG[1]+22+math.sin(a)*212))
for i in range(5):a=math.radians(112-i*32);SP.append((TG[0]+55+math.cos(a)*172,TG[1]+18+math.sin(a)*128))
ORD=[5,0,6,1,8,3,9,4,7,2]  # 펫 다음에 그 주인. 가운데의 큰 펫과 주인이 마지막
DM=[41,96,118,104,121,99,38,102,236,329];N=10
t0=.3;run=.42;t1=t0+run;rest=.16;gap=.19;lun=.13;back=.42
HT=[t1+rest+lun+gap*i+(.12 if i==N-1 else 0) for i in range(N)];last=HT[-1];tk=last+.18;tf=tk+.5;tr=tf+.5;end=tr+.45;fr=[]
dust=[(random.uniform(-1,1),random.uniform(.2,1),random.uniform(.5,1)) for _ in range(30)]
sm=lambda q:q*q*(3-2*q)
for n in range(int(end*FPS)):
    t=n/FPS;o=Image.new('RGBA',(1040,640),(111,140,96,255));J=[];bx,by=TG;dz=0;ds,dk,dx,dy,w=('idle',0,1,1,0)
    hit=[h for h in HT if h<=t]
    if hit and t<tk:
        e=t-hit[-1];big=len(hit)==N;q=max(0,1-e/.13);ds,dk=('react',0);w=(.75 if big else .45) if e<.045 else 0;a=.15 if big else .06;dx,dy=1+a*q,1-a*1.3*q;bx-=3*len(hit)-5*q*(1 if n%2 else -1);by-=1.3*len(hit)
    elif tk<=t<tf:q=(t-tk)/(tf-tk);e=ez(q);bx-=30+90*e;by-=13+40*e;dz=math.sin(q*math.pi)*38;ds,dk=('react',1 if q<.92 else 0)
    elif tf<=t<tr:q=sm((t-tf)/(tr-tf));bx-=120*(1-q);by-=53*(1-q);ds,dk=('react',0) if q<.4 else ('idle',0)
    J.append((by,'foe',ds,dk,0,bx,by-dz,dx,dy,w,by))
    for i,(p,(hx,hy)) in enumerate(OUR):
        h=HT[ORD.index(i)];ax,ay=SP[i];X,Y=hx,hy;s,k,sx,sy,z=('idle',0,1,1,0)
        L=math.hypot(TG[0]-ax,TG[1]-ay);f=max(0,(L-(118 if p[0]!='h' else 128))/L);cx,cy=ax+(TG[0]-ax)*f,ay+(TG[1]-ay)*f
        W=p[0]=='h'
        if t0<=t<t1:
            q=sm((t-t0)/run);X=hx+(ax-hx)*q;Y=hy+(ay-hy)*q;z=abs(math.sin(q*math.pi*3))*6
            if W:s,k='walk3',int(t*14+i)%4
        elif t1<=t<h-lun:X,Y=ax,ay;s,k=('attack',0) if t>h-lun-.2 else ('idle',0)
        elif h-lun<=t<h:q=(t-h+lun)/lun;s,k='attack',1;X=ax+(cx-ax)*q;Y=ay+(cy-ay)*q
        elif h<=t<h+.1:s,k='attack',2;X,Y=cx,cy;e=1-(t-h)/.1;sx,sy=1+.06*e,1-.06*e
        elif h+.1<=t<h+.1+back:q=(t-h-.1)/back;s,k=('attack',3) if q<.2 else ('idle',0);W and q>.2 and (s:='walk2',k:=int(t*14+i)%4);q=sm(q);X=cx+(hx-cx)*q;Y=cy+(hy-cy)*q;z=abs(math.sin(q*math.pi*3))*6
        J.append((Y,p,s,k,1,X,Y-z,sx,sy,0,Y))
    for _,p,s,k,b,X,Y,sx,sy,ww,gr in sorted(J,key=lambda v:v[0]):
        H.draw.g=gr;H.draw(o,p,s,k,b,X,Y,sx,sy,0,ww)
    d=ImageDraw.Draw(o)
    for i,h in enumerate(HT):
        if h<=t<h+.12:
            g=i==N-1;r=(115 if g else 46)*(1-.4*(t-h)/.12);a=SP[ORD[i]];u=math.atan2(a[1]-TG[1],a[0]-TG[0]);X,Y=TG[0]-3*i+math.cos(u)*48,TG[1]-60+math.sin(u)*40
            for c,m in(((255,214,90),1),((255,255,240),.6)):d.polygon([(X+math.cos(v*math.pi/8+.3+i)*r*m*(1 if v%2==0 else .4),Y+math.sin(v*math.pi/8+.3+i)*r*m*(1 if v%2==0 else .4)) for v in range(16)],fill=c)
    if 0<=t-last<.5:
        q=(t-last)/.5
        for(a,b,c) in dust:X=TG[0]+30+a*220*(.5+ez(q));Y=TG[1]+30+b*40-26*ez(q);r=12*c*(1-q);d.ellipse([X-r,Y-r*.7,X+r,Y+r*.7],fill=(214,200,160))
    if hit and t-last<1.3:
        m=len(hit);g=m==N;k=1+(.5 if g else .22)*max(0,1-(t-hit[-1])*8);d.text((180,18),f'다굴 {m}명!',font=H.F.font_variant(size=int(30*(k if g else 1))),fill=(255,120,90),stroke_width=4,stroke_fill=(60,20,10));d.text((170,58),f'-{sum(DM[:m])}',font=H.F.font_variant(size=int((34+2.2*m)*k)),fill=(255,224,74),stroke_width=5,stroke_fill=(60,30,10))
    for h in hit:
        g=h==last;l=.3 if g else .08
        if t<h+l:a=(13 if g else 2.5)*(1-(t-h)/l)*(1 if n%2 else -1);o2=Image.new('RGBA',o.size,(111,140,96,255));o2.paste(o,(int(a*.5),int(a)));o=o2
    fr.append(o.convert('RGB').resize((780,480),3))
pal=fr[int(last*FPS)+1].quantize(200,dither=0);q=[x.quantize(palette=pal,dither=0) for x in fr];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=40,loop=0)
o=Image.new('RGB',(1560,1280))
for i in range(12):o.paste(fr[min(int((.35+i*(end-.9)/11)*FPS),len(fr)-1)].resize((520,320)),(i%3*520,i//3*320))
o.save('/tmp/g.png');print(end)
