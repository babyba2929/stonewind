"""포획, 귀한 펫을 만남, 진화 장면의 견본(할 일 0-116~0-118). 사용자에게 보여 준 GIF 를 만든다. 게임에는 들어가지 않는다: python3 dev/tools/moment_preview.py <나올 폴더>"""
import math,random,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
R='/home/claude/stonewind/';V=R+'dev/art_src/v52/';E=R+'ext/pets/';FN='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc';random.seed(7);C={};W,H=1040,640;FPS=20;BG=(111,140,96,255)
T=lambda s:ImageFont.truetype(FN,s);ez=lambda t:1-(1-max(0,min(1,t)))**3;cl=lambda t:max(0,min(1,t));sm=lambda t:(lambda q:q*q*(3-2*q))(cl(t))
def cell(p,s,k,S):
    q=(p,s,k,S)
    if q not in C:
        m=Image.open(f'{R}ext/characters/hero5/{s}.png') if p=='hero' else Image.open(f'{V}{p}_{s}.webp' if p.split('_')[0] in('mammoth','boar','pig','wyvern') else f'{E}{p}/{s}.png');m=m.convert('RGBA');n=m.width//4;C[q]=m.crop((k%4*n,k//4*n,k%4*n+n,k//4*n+n)).resize((S,S),3)
    return C[q]
def put(o,m,x,y,sx=1,sy=1,tint=None,a=1,sh=1,g=None):
    w,h=m.size;gy=y if g is None else g
    if sh:s=Image.new('RGBA',(int(w*.5),int(h*.11)),0);ImageDraw.Draw(s).ellipse([0,0,s.width-1,s.height-1],fill=(25,35,18,int(80*a)));o.alpha_composite(s,(max(0,int(x-s.width/2)),max(0,min(H-s.height,int(gy-s.height/2)))))
    m=m.resize((max(1,int(w*sx)),max(1,int(h*sy))),3)
    if tint:c,k=tint;al=m.getchannel('A');m=Image.blend(m,Image.merge('RGBA',[Image.new('L',m.size,v) for v in c]+[al]),k)
    if a<1:m.putalpha(m.getchannel('A').point(lambda v:int(v*a)))
    t=Image.new('RGBA',o.size,0);t.paste(m,(int(x-m.width/2),int(y-m.height*.85)));o.alpha_composite(t)
def glow(o,x,y,r,c,a):
    if r<2 or a<=0:return
    k=('g',int(r)//6)
    if k not in C:n=64;g=Image.new('L',(n,n));g.putdata([int(255*max(0,1-math.hypot(i%n-31.5,i//n-31.5)/32)**1.6) for i in range(n*n)]);C[k]=g.resize((int(r*2),)*2,2)
    g=C[k].point(lambda v:int(v*min(1,a)));A=Image.new('L',o.size,0);A.paste(g,(int(x-g.width/2),int(y-g.height/2)));l=Image.new('RGBA',o.size,(*c,0));l.putalpha(A);o.alpha_composite(l)
def ring(o,x,y,r,c,w,a):
    l=Image.new('RGBA',o.size,0);ImageDraw.Draw(l).ellipse([x-r,y-r*.42,x+r,y+r*.42],outline=(*c,int(255*cl(a))),width=w);o.alpha_composite(l)
def dark(o,a):o.alpha_composite(Image.new('RGBA',o.size,(8,10,22,int(255*a))))
def txt(o,s,y,sz,c,a=1,x=None):
    l=Image.new('RGBA',o.size,0);f=T(sz);w=f.getlength(s);ImageDraw.Draw(l).text(((W-w)/2 if x is None else x-w/2,y),s,font=f,fill=(*c,int(255*a)),stroke_width=max(3,sz//10),stroke_fill=(45,22,8,int(255*a)));o.alpha_composite(l)
def bits(o,x,y,t,n,c,R0,up=60,s=7):
    d=ImageDraw.Draw(o)
    for i in range(n):
        a=i*2.4;q=cl(t);r=R0*(.3+ez(q))*(.6+.4*((i*37)%10)/10);X=x+math.cos(a)*r;Y=y+math.sin(a)*r*.6-up*q;z=s*(1-q)*(1 if i%2 else .6)
        if z>.6:d.polygon([(X,Y-z*1.6),(X+z*.5,Y),(X,Y+z*1.6),(X-z*.5,Y)],fill=c)
def tag(o,s):ImageDraw.Draw(o).text((16,604),s,font=T(20),fill=(255,240,180))
def capture(pet,S,ok,label,hs=190):
    """0-116(작게): 걸어간다 → 공격 모션으로 손을 뻗는다 → 짐승이 냄새를 맡으며 두 번 다가왔다 물러선다 → 되면 폴짝 기뻐하고 나란히 걸어온다, 안 되면 뒤로 훌쩍 물러나 으르렁댄다"""
    F=(360,400);U=(790,560);N=(F[0]+S*.36+62,F[1]+66);a,b,c=1.0,1.4,2.6;end=c+(2.7 if ok else 1.9);out=[];wk=lambda t,n,back:(('walk3',4+int(t*7)%4) if back else ('walk2',int(t*7)%4))
    for n in range(int(end*FPS)):
        t=n/FPS;o=Image.new('RGBA',(W,H),BG);br=math.sin(t*3)*.02;px,py,pz,sx,sy=F[0],F[1],0,1-br/2,1+br;ps=('idle',2);hX,hY=N;hk=('attack',7)
        if t<a:q=t/a;hX=U[0]+(N[0]-U[0])*q;hY=U[1]+(N[1]-U[1])*q;hk=wk(t,0,1)
        else:hk=('attack',4+min(3,int((t-a)/.13))) if t<a+.56 else ('idle',5) # 공격 모션 네 칸을 그대로, 그다음 서서 기다린다
        if t<b:
            q=sm((t-.55)/.15)*(1-sm((t-.95)/.2));px-=10*q;sy-=.05*q;sx+=.03*q # 사람이 오는 것을 보고 움찔
        elif t<c: # 망설임: 다가가 냄새를 맡고 물러섬, 다시 조금 더 가까이
            q=(t-b)/(c-b);k=math.sin(cl(q/.45)*math.pi)*.6 if q<.45 else sm((q-.5)/.3);px+=22*k;py+=9*k;sy-=.05*k+.02*abs(math.sin(t*16))*(k>.5);sx+=.04*k
        elif ok:
            e=t-c
            if e<.85:ps=('react',3);pz=abs(math.sin(e/.85*math.pi*2))*24;px+=22*(1-e/.85);py+=9*(1-e/.85);land=abs(math.cos(e/.85*math.pi*2));sy=1+.03-.07*max(0,land-.75)*4*(e>.1);hk=('idle',5)
            elif e<1.95:
                q=(e-.85)/1.1;hX=N[0]+(U[0]-N[0])*q;hY=N[1]+(U[1]-N[1])*q;px=F[0]+(U[0]-150-F[0])*q;py=F[1]+(U[1]+10-F[1])*q;pz=abs(math.sin(e*13))*7;hk=wk(t,0,0)
            else:q=e-1.95;hX,hY=U;px,py=U[0]-150,U[1]+10;ps=('idle',5);hk=('idle',5)
        else:
            e=t-c;q=ez(e/.28);px+=22-64*q;py+=9-26*q;pz=math.sin(cl(e/.28)*math.pi)*26
            ps=('react',0) if e<.28 else ('attack',0) if e<1.1 else ('idle',2)
            if .28<e<1.1:px+=math.sin(e*55)*2.5
            hq=sm((e-.1)/.35)*.14;hX=N[0]+(U[0]-N[0])*hq;hY=N[1]+(U[1]-N[1])*hq;hk=('idle',5)
        L=[(py,lambda:put(o,cell(pet,*ps,S),px,py-pz,sx,sy,g=py)),(hY,lambda:put(o,cell('hero',*hk,hs),hX,hY))]
        for _,f in sorted(L,key=lambda v:v[0]):f()
        if ok and c<t<c+1.0:
            e=t-c;d=ImageDraw.Draw(o)
            for j in range(3): # 작은 하트 셋
                q=(e-j*.13)/.7
                if 0<q<1:X=F[0]-46+j*46;Y=F[1]-S*.66-46*ez(q);z=9*(1-q*.35);d.polygon([(X+z*1.1*16*math.sin(u)**3/16,Y-z*(13*math.cos(u)-5*math.cos(2*u)-2*math.cos(3*u)-math.cos(4*u))/16) for u in [v*math.pi/16 for v in range(32)]],fill=(255,110,130),outline=(90,20,30))
        if not ok and c+.28<t<c+1.1: # 으르렁: 짧은 선 셋
            d=ImageDraw.Draw(o)
            for j in range(3):A=-.9+j*.35;R0=S*.2;R1=R0+20+6*(n%2);X0,Y0=px+S*.3,py-S*.22;d.line([X0+math.cos(A)*R0,Y0+math.sin(A)*R0,X0+math.cos(A)*R1,Y0+math.sin(A)*R1],fill=(255,255,255),width=5)
        o=o.crop((170,190,950,670));ImageDraw.Draw(o).text((14,444),label,font=T(20),fill=(255,240,180));out.append(o.convert('RGB'))
    return out
def rare(pet,S,name,g,label,c=(255,196,70)):
    F=(520,500);out=[];end=3.9
    for n in range(int(end*FPS)):
        t=n/FPS;o=Image.new('RGBA',(W,H),BG);br=math.sin(t*2.6)*.02;dk=.82*sm(t/.25)*(1-sm((t-2.2)/.6));dark(o,dk)
        sil=sm((t-.3)/.5);rv=sm((t-1.25)/.18);e=t-1.35;sh=10*math.exp(-max(0,e)*3.2)*(1 if n%2 else -1) if e>0 else 0
        if sil and t<2.9:glow(o,F[0],F[1]-S*.35,S*(.75+.25*rv),c,(.35*sil+.5*rv)*(1-sm((t-2.2)/.6)))
        ps,pk=('react',3) if 1.25<=t<2.25 else ('idle',2)
        if sil:put(o,cell(pet,ps,pk,S),F[0]+sh,F[1]+(1-sil)*20,1+(.05*math.exp(-e*6) if e>0 else 0),1+br,((6,6,14),1-rv) if rv<1 else None,sil)
        if e>0:
            for j in range(3):
                q=(e-j*.16)/.8
                if 0<q<1:ring(o,F[0],F[1]-S*.1,S*(.4+q*1.5),(255,240,200),6,1-q)
            bits(o,F[0],F[1]-S*.3,e/1.1,26,(255,226,130),S*1.1,40,9)
        if t>1.5:z=1+.6*max(0,1-(t-1.5)*6);a=cl((3.6-t)*3);txt(o,g,24,int(56*z),c if c[2]>200 else (255,214,90),a);txt(o,name,104,int(32*z),(255,255,255),a)
        if sh:o2=Image.new('RGBA',o.size,BG);o2.paste(o,(0,int(sh*.7)));o=o2
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
    return out
def evolve(a,Sa,b_,Sb,na,nb,label,c=(255,236,160)):
    F=(520,440);out=[];end=5.4
    for n in range(int(end*FPS)):
        t=n/FPS;o=Image.new('RGBA',(W,H),BG);br=math.sin(t*3)*.02;dark(o,.62*sm((t-.5)/.5)*(1-sm((t-4)/.6)));ch=cl((t-.7)/2.3)
        if t>.7 and t<3.2:
            glow(o,F[0],F[1]-90,120+150*ch,c,.3+.6*ch);d=ImageDraw.Draw(o)
            for i in range(26):
                q=(t*.9+i/26)%1;r=(1-q)*260;A=i*2.4+t*2*(1+ch);X=F[0]+math.cos(A)*r;Y=F[1]-80+math.sin(A)*r*.5;z=3+5*q*ch
                d.ellipse([X-z,Y-z,X+z,Y+z],fill=(*c,255))
        e=t-3.0
        if t<3:
            k=ch**2;fl=t>1.5 and math.sin((t-1.5)**2*9)>0;p,S=(b_,Sb) if fl else (a,Sa);tn=(c if ch<1 else (255,255,255),cl((t-.7)/.7)) if t>.7 else None;put(o,cell(p,'idle',2,S),F[0]+math.sin(t*60)*3*k,F[1]-20*k,1+br,1+br,tn)
        else:
            ps,pk=('react',3) if e<1.3 else ('idle',2);put(o,cell(b_,ps,pk,Sb),F[0],F[1]-20*(1-ez(e/.4)),1+.12*math.exp(-e*6),1+br-.06*math.exp(-e*6),((255,255,255),math.exp(-e*3.5)))
            if e<.9:bits(o,F[0],F[1]-110,e/.9,34,(255,240,170),330,50,10)
            for j in range(3):
                q=(e-j*.14)/.8
                if 0<q<1:ring(o,F[0],F[1]-20,90+q*330,(255,244,210),7,1-q)
            z=1+.6*max(0,1-(e-.2)*6);e>.2 and txt(o,f'{nb}!',60,int(56*z),(255,224,74),cl((2.2-e)*3))
        if t<.9:txt(o,na,80,36,(255,255,255),cl((.9-t)*5))
        if 2.95<t<3.15:o.alpha_composite(Image.new('RGBA',o.size,(255,255,250,int(255*(1-abs(t-3.03)/.12))) if abs(t-3.03)<.12 else (0,0,0,0)))
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
    return out
def save(fr,f,m):
    pal=Image.new('RGB',(780*4,480));[pal.paste(fr[int(len(fr)*k)],(i*780,0)) for i,k in enumerate((.12,.4,.62,.85))];pal=pal.quantize(200,dither=0);q=[x.quantize(palette=pal,dither=0) for x in fr];q[0].save(f,save_all=True,append_images=q[1:],duration=50,loop=0)
    for i in range(8):m.paste(fr[int(len(fr)*(i+.5)/8)].resize((260,160)),(i*262,m.r*162))
    m.r+=1;print(f.split('/')[-1],len(fr)/FPS)
if __name__=='__main__':
    O=sys.argv[1].rstrip('/')+'/';m=Image.new('RGB',(2096,162*5));m.r=0
    save(capture('boar_gold',270,0,'안 될 때')+capture('boar_gold',270,1,'될 때'),O+'pet_capture_preview.gif',m)
    save(rare('mammoth_red',430,'레드맘모스 Lv1','전설 펫 등장!','5등급: 전설')+rare('wyvern_blue',400,'블루와이번 Lv1','영웅 펫 등장!','4등급: 영웅',(186,120,255)),O+'pet_meet_preview.gif',m)
    save(evolve('pig_peach',190,'boar_brown',280,'피치피그','브라운보어','진화: 피치피그 → 브라운보어')+evolve('boltfang',330,'primelion',360,'썬더팽','킹레오','진화: 썬더팽 → 킹레오'),O+'pet_evolve_preview.gif',m)
    m.save('/tmp/moment.png')
