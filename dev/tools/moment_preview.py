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
def capture(pet,S,ok,beats,brk,label,GOLD=(255,214,110)):
    """두근 beats 번. brk 번째 두근에서 뿌리친다(0 이면 잡힌다)"""
    F=(360,400);U=(760,550);hx,hy=F[0]+S*.34+40,F[1]+70;b0=1.25;B=.62 if beats<4 else .72;st_=b0+B*(beats if ok else brk);end=st_+(2.3 if ok else 1.7);out=[]
    for n in range(int(end*FPS)):
        t=n/FPS;o=Image.new('RGBA',(W,H),BG);br=math.sin(t*3)*.018;dk=.5*sm((t-.6)/.5)*(1-sm((t-st_-.3)/.5))
        if dk:dark(o,dk)
        act=b0<=t<st_;k=(t-b0)/B;i=int(k) if act else 0;q=k-i if act else 0
        rr=S*(.62-.13*(i+ez(q*2.2)*.9)*3/beats) if act else S*.62
        if b0-.3<=t<st_:
            a=sm((t-b0+.3)/.3);pu=math.exp(-q*5) if act else 0;glow(o,F[0],F[1]-S*.2,S*(.55+.12*pu),GOLD,.28+.45*pu);ring(o,F[0],F[1]-4,rr,GOLD,5+int(5*pu),a)
        px,py,psx,psy,ps,pk,tint,pz=F[0],F[1],1-br/2,1+br,'idle',2,None,0
        if act:
            ps,pk=('react',0) if q<.5 else ('idle',2);px+=math.sin(t*70)*5*math.exp(-q*4);pu=math.exp(-q*6);psx,psy=1+.05*pu,1-.07*pu
        if t>=st_:
            e=t-st_
            if ok:
                if e<.9:ps,pk='react',3;tint=((255,250,215),.85*math.exp(-e*5));pz=abs(math.sin(e*7))*16*(1-e/.9)
                else:q2=sm((e-.9)/.8);px+=(U[0]-90-F[0])*q2;py+=(U[1]+30-F[1])*q2;ps,pk=('idle',2)
            else:
                if e<.25:ps,pk='attack',1;pz=math.sin(e/.25*math.pi)*34
                elif e<.9:ps,pk='react',3
        hX,hY=U;s=sm(t/.8);hX+=(hx-U[0])*s;hY+=(hy-U[1])*s;hk=('idle',5)
        if t>=st_:
            e=t-st_;r=sm((e-.9)/.8) if ok else sm(e/.3)*.35;hX+=(U[0]-hx)*r;hY+=(U[1]-hy)*r
        L=[(py,lambda:put(o,cell(pet,ps,pk,S),px,py-pz,psx,psy,tint,g=py)),(hY,lambda:put(o,cell('hero',*hk,190),hX,hY-abs(math.sin(t*9))*5*(0<t<.8)))]
        for _,f in sorted(L,key=lambda v:v[0]):f()
        if act:
            for j in range(beats):
                X=F[0]-(beats-1)*24+j*48;Y=F[1]-S*.8;on=j<=i;z=13*(1+.6*math.exp(-q*6)*(j==i));d=ImageDraw.Draw(o);d.ellipse([X-z,Y-z,X+z,Y+z],fill=(*GOLD,255) if on else (60,52,40,255),outline=(45,22,8,255),width=3)
        if t>=st_:
            e=t-st_
            if ok:
                if e<.8:glow(o,F[0],F[1]-S*.3,S*(.5+e),GOLD,.9*(1-e/.8));bits(o,F[0],F[1]-S*.3,e/.9,22,(255,236,150),S*.8)
                if e>.12:z=1+.5*max(0,1-(e-.12)*6);txt(o,'포획 성공!',18,int(58*z),(255,224,74),cl((st_+2.2-t)*4))
            else:
                if e<.45:ring(o,F[0],F[1]-4,S*(.4+e*1.5),GOLD,4,1-e/.45);bits(o,F[0],F[1]-S*.2,e/.5,14,(210,200,170),S*.7,10)
                if e>.1:txt(o,'뿌리쳤다!' if brk<beats else '아깝다!',80,46,(220,232,255),cl((1.5-e)*4))
        tag(o,label);out.append(o.convert('RGB').resize((780,480),3))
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
        if t>1.5:z=1+.6*max(0,1-(t-1.5)*6);a=cl((3.6-t)*3);txt(o,g,40,int(30*z),(255,214,110),a);txt(o,name,78,int(54*z),(255,255,255),a)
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
    cap=capture('boar_gold',270,0,3,2,'뿌리친다: 두 번째 두근에서 놓쳤다')+capture('boar_gold',270,1,3,0,'잡힌다: 세 번 다 버티면 성공')
    save(cap,O+'pet_capture_preview.gif',m);save(capture('wyvern_red',400,1,4,0,'귀한 펫은 네 번, 더 느리게'),O+'pet_capture_rare_preview.gif',m)
    save(rare('wyvern_blue',430,'블루와이번','★ 귀한 펫 ★','귀한 펫을 만났을 때'),O+'pet_meet_preview.gif',m)
    save(evolve('pig_peach',190,'boar_brown',280,'피치피그','브라운보어','진화: 피치피그 → 브라운보어')+evolve('boltfang',330,'primelion',360,'썬더팽','킹레오','진화: 썬더팽 → 킹레오'),O+'pet_evolve_preview.gif',m)
    m.save('/tmp/moment.png')
