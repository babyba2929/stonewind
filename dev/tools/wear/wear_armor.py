"""갑옷 입은 주인공(ext/baked/characters_hero*_a1, _a2)에서 손 자리와 빛깔을 바꿀 자리를 찾아 data/wear.js 에 더한다.
쓰는 법: python3 -I wear_armor.py <game 폴더>   (bake_ext.js, wear_mask.py 다음에)
서기와 걷기는 빈손이라 원래 주인공의 손 자리 둘레에서 주먹을 찾는다. 공격과 탑승은 원래 주인공과 자세가 같아 자리를 그대로 옮긴다"""
import json,sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
G=os.path.abspath(sys.argv[1]);B=os.path.join(G,'ext','baked');IX=json.load(open(os.path.join(B,'index.json')))['items'];JS=os.path.join(G,'data','wear.js');t=open(JS,encoding='utf8').read();i=t.index('window.WEAR38=')+14;WD=json.loads(t[i:t.rindex(';')])
def hsv(a):
    r,g,b=[a[...,i].astype(np.float32)/255 for i in range(3)];mx=np.maximum(np.maximum(r,g),b);mn=np.minimum(np.minimum(r,g),b);d=mx-mn;h=np.zeros_like(mx);m=d>1e-6;rr=m&(mx==r);gg=m&(mx==g)&~rr;bb=m&~rr&~gg
    h[rr]=((g-b)[rr]/d[rr])%6;h[gg]=(b-r)[gg]/d[gg]+2;h[bb]=(r-g)[bb]/d[bb]+4;return h*60,np.where(mx>0,d/np.maximum(mx,1e-6),0),mx
far=0
for k in('hero','hero2','hero3','hero4','hero5'):
    q0=IX['characters/'+k];P0=q0['p'];M0=np.array(Image.open(os.path.join(B,f'wear_{k}.png')).convert('RGB'));C0=WD[k]['c']
    for a in(1,2):
        key=f'{k}_a{a}';q=IX['characters/'+key];P=q['p'];im=np.array(Image.open(os.path.join(B,q['f'])).convert('RGBA'));M=np.zeros(im.shape[:2]+(3,),np.uint8);cells=[];Z=P['H']/P0['H'];assert P['act']==P0['act'] and P['map']==P0['map'],key
        for j,f in enumerate(P['fr']):
            f0=P0['fr'][j];c0=C0[j]
            if not f or not f0 or not c0:cells.append(None);continue
            x,y,w,h_,ax,ay=[f[n] for n in range(6)];x,y,w,h_=map(int,(x,y,w,h_));A=im[y:y+h_,x:x+w];on=A[...,3]>200;h,s,v=hsv(A);act=P['act'][j];yy,xx=np.mgrid[0:h_,0:w];H=P['H'];hx,hy=ax+(c0[0]-f0[4])*Z,ay+(c0[1]-f0[5])*Z;sub=M[y:y+h_,x:x+w]
            sk=on&(h>8)&(h<36)&(s>.25)&(s<.74)&(v>.5)
            if act not in('attack','ride'):
                m=nd.binary_closing(sk,iterations=1)&on;D=nd.distance_transform_edt(m);e=np.hypot(xx-hx,yy-hy);ok=(e<34)&(yy>ay-H*.56)&(yy<ay-H*.2);sc=np.where(ok&(D>2.5),np.minimum(D,8.5)*3-e*.55,-99);p=np.unravel_index(sc.argmax(),sc.shape)
                if sc[p]>-99:
                    far=max(far,e[p]);hy,hx=float(p[0]),float(p[1])
                R=14 if k=='hero5' else 11;sub[...,2][on&(np.hypot(xx-hx,yy-hy)<R)&(sk|(v<.35))]=255
            else: # 원래 가림판의 칼과 손을 옮긴다
                X0,Y0,W0,H0=[int(f0[n]) for n in range(4)];m0=M0[Y0:Y0+H0,X0:X0+W0];u=np.clip(((xx-ax)/Z+f0[4]).round().astype(int),0,W0-1);r=np.clip(((yy-ay)/Z+f0[5]).round().astype(int),0,H0-1);g=m0[r,u];sub[...,1][(g[...,1]>128)&on]=255;sub[...,2][(g[...,2]>128)&on]=255
            top,bot=(ay-H*(.6 if k=='hero3' else .68),ay-H*.14) if act!='ride' else (ay-H*(.36 if k=='hero3' else .42),ay+H*.12)
            z=on&(yy>top)&(yy<bot)&(sub[...,1]==0)
            t_=z&(h>26)&(h<62)&(s>.62)&(v>.3)|z&(h>12)&(h<=26)&(s>.76)&(v>.35) if a==2 else z&~sk&(h>5)&(h<48)&(s>.3)&(v>.1)&(v<.6)
            if k=='hero3' and a==1:
                rd=z&~sk&((h<48)|(h>340))&(s>.3)&(v>.08)&(v<.72);t_=rd&(np.abs(xx-ax)<H*.13)&(yy>ay-H*(.47 if act!='ride' else .2))
            if k=='hero3' and a==2:t_&=(h>20)
            if a==1:t_&=np.abs(xx-ax)<H*(.27 if k=='hero5' else .2)
            t_=nd.binary_opening(t_,iterations=1) if a==1 else t_;sub[...,0][t_]=255;ys,xs=np.nonzero(t_);bb=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())] if len(xs) else [0,0,0,0];cells.append([round(hx,1),round(hy,1),c0[2]]+bb+[c0[7]])
        WD[key]={'h':q['h'],'c':cells};Image.fromarray(M).quantize(8,dither=0).save(os.path.join(B,f'wear_{key}.png'))
open(JS,'w',encoding='utf8').write(t[:i]+json.dumps(WD,separators=(',',':'))+';\n');print('갑옷 모습',sum(1 for k in WD if '_a' in k),'손이 원래 자리에서 가장 멀리',round(far,1))
