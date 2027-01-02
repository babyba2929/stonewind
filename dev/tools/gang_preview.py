"""열 명 다굴의 견본(할 일 0-126): 모두 함께 웅크리고, 함께 달려, 한꺼번에 친다. 게임에는 들어가지 않는다: python3 dev/tools/gang_preview.py <나올 gif>"""
import sys,os,math,random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import hit_preview as H
from PIL import Image,ImageDraw
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'));random.seed(4);FPS=25;C={}
SZ={'mam':190,'boar':140,'pig':110,'foe':215}
def cell(p,s,k,back):
    row=4*back if s!='idle' else 0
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
# 붙는 자리: 상대의 오른쪽 아래를 두 겹으로 감싼다. 서 있는 차례 그대로라 서로 엇갈리지 않는다
SP=[]
for i in range(5):a=math.radians(112-i*33);SP.append((TG[0]+40+math.cos(a)*235,TG[1]+10+math.sin(a)*190))
for i in range(5):a=math.radians(116-i*34);SP.append((TG[0]+15+math.cos(a)*145,TG[1]+5+math.sin(a)*112))
t0=.35;t1=t0+.38;th=t1+.36;tk=th+.2;tf=tk+.5;tr=tf+.5;end=tr+.45;fr=[]
dust=[(random.uniform(-1,1),random.uniform(.2,1),random.uniform(.5,1)) for _ in range(30)]
for n in range(int(end*FPS)):
    t=n/FPS;o=Image.new('RGBA',(1040,640),(111,140,96,255));J=[];bx,by=TG;dz=0;ds,dk,dx,dy,w=('idle',0,1,1,0)
    if th<=t<tk:e=t-th;q=max(0,1-e/.14);ds,dk=('react',0);w=.75 if e<.05 else 0;dx,dy=1+.16*q,1-.2*q;bx+=9*(1 if n%2 else -1)*(q>0)
    elif tk<=t<tf:q=(t-tk)/(tf-tk);e=ez(q);bx-=105*e;by-=46*e;dz=math.sin(q*math.pi)*38;ds,dk=('react',1 if q<.92 else 0)
    elif tf<=t<tr:q=(t-tf)/(tr-tf);q=q*q*(3-2*q);bx-=105*(1-q);by-=46*(1-q);ds,dk=('react',0) if q<.4 else ('idle',0)
    J.append((by,'foe',ds,dk,0,bx,by-dz,dx,dy,w,by))
    for i,(p,(hx,hy)) in enumerate(OUR):
        X,Y=hx,hy;s,k,sx,sy,z=('idle',0,1,1,0);ax,ay=SP[i]
        if t0<=t<t1:q=ez((t-t0)/(t1-t0));s,k='attack',0;X+=16*q;Y+=9*q;sx,sy=1+.05*q,1-.07*q
        elif t1<=t<th:q=(t-t1)/(th-t1);q=q**1.5;s,k='attack',1;X=hx+16+(ax-hx-16)*q;Y=hy+9+(ay-hy-9)*q;z=abs(math.sin(q*math.pi*2))*7
        elif th<=t<tk:s,k='attack',2;X,Y=ax,ay;e=max(0,1-(t-th)/.14);sx,sy=1+.06*e,1-.06*e
        elif tk<=t<tk+.25:s,k='attack',3;X,Y=ax,ay
        elif tk+.25<=t<tk+.8:q=(t-tk-.25)/.55;q=q*q*(3-2*q);X=ax+(hx-ax)*q;Y=ay+(hy-ay)*q;z=abs(math.sin(q*math.pi*3))*7
        J.append((Y,p,s,k,1,X,Y-z,sx,sy,0,Y))
    for _,p,s,k,b,X,Y,sx,sy,ww,gr in sorted(J,key=lambda v:v[0]):H.draw.g=gr;H.draw(o,p,s,k,b,X,Y,sx,sy,0,ww)
    d=ImageDraw.Draw(o)
    if th<=t<th+.16:
        r=125*(1-.4*(t-th)/.16);cx,cy=TG[0]+45,TG[1]-60
        for c,m in(((255,214,90),1),((255,255,240),.6)):d.polygon([(cx+math.cos(a*math.pi/8+.3)*r*m*(1 if a%2==0 else .4),cy+math.sin(a*math.pi/8+.3)*r*m*(1 if a%2==0 else .4)) for a in range(16)],fill=c)
    if 0<=t-th<.5:
        q=(t-th)/.5
        for(a,b,c) in dust:X=TG[0]+30+a*260*(.5+ez(q));Y=TG[1]+30+b*40-26*ez(q);r=13*c*(1-q);d.ellipse([X-r,Y-r*.7,X+r,Y+r*.7],fill=(214,200,160))
    if t>=th and t-th<1.5:
        k=1+.5*max(0,1-(t-th)*6);d.text((180,18),'다굴 10명!',font=H.F.font_variant(size=int(30*k)),fill=(255,120,90),stroke_width=4,stroke_fill=(60,20,10));d.text((170,58),'-1284',font=H.F.font_variant(size=int(56*k)),fill=(255,224,74),stroke_width=5,stroke_fill=(60,30,10))
    if th<=t<th+.3:a=13*(1-(t-th)/.3)*(1 if n%2 else -1);o2=Image.new('RGBA',o.size,(111,140,96,255));o2.paste(o,(int(a*.5),int(a)));o=o2
    fr.append(o.convert('RGB').resize((780,480),3))
pal=fr[int(th*FPS)+1].quantize(200,dither=0);q=[x.quantize(palette=pal,dither=0) for x in fr];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=40,loop=0)
o=Image.new('RGB',(1560,960))
for i in range(12):k=int((.3+i*(end-.5)/12)*FPS);o.paste(fr[min(k,len(fr)-1)].resize((520,320)),(i%3*520,i//3*240*4//3)) if i<9 else None
o.save('/tmp/g.png');print(end)
