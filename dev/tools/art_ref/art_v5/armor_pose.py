"""갑옷 입은 서기 그림(<hero>_a1, _a2 의 idle)에서 갑옷을 떼어 원래 공격, 탑승 그림에 입힌다. 진짜 그림이 오면 필요 없다.
쓰는 법: python3 -I armor_pose.py <받은 폴더> <game 폴더> <낼 폴더>"""
import cv2,numpy as np,sys,os
from scipy import ndimage as nd
R,G,O=[a.rstrip('/')+'/' for a in sys.argv[1:4]];E=G+'ext/characters/';D8=["sw","s","se","e","w","nw","n","ne"]
def hsv(a):
    h=cv2.cvtColor(a[...,:3],cv2.COLOR_BGR2HSV_FULL).astype(np.float32);return h[...,0]*360/255,h[...,1]/255,h[...,2]/255
def cloth(k,h,s,v):
    if k=='hero':return((h>=14)&(h<=40)&(s>.78)&(v>.45))|((h<22)&(s>.85)&(v>.3))
    if k=='hero2':return((h>=50)&(h<=165)&(s>.22))|((h>=43)&(h<50)&(s>.55)&(v<.72))
    if k=='hero3':return((h<=16)|(h>=345))&(s>.55)&(v>.18)&(v<.82)
    if k=='hero4':return(h>=205)&(h<=262)&(s>.55)
    return(s<.25)&(v<.47)&(v>.1)
def skin(h,s,v):return(h>8)&(h<38)&(s>.2)&(s<.74)&(v>.5)
def big(m,f=.06):
    L,n=nd.label(m,np.ones((3,3)))
    if not n:return m
    z=nd.sum(m,L,range(1,n+1));return np.isin(L,[i+1 for i in range(n) if z[i]>max(30,z.max()*f)])
def cmask(k,c,act,d='s'):
    on=c[...,3]>128;h,s,v=hsv(c);yy,xx=np.mgrid[0:256,0:256];ax,ay=128,217
    top,bot=(ay-125,ay-30) if act!='ride' else (170-197*(.24 if k=='hero3' and d in('n','nw','ne') else .2 if k=='hero3' else .41),194)
    if k=='hero3' and act!='ride':top+=14
    m=on&cloth(k,h,s,v)&(yy>top)&(yy<bot)
    if k=='hero3':m&=np.abs(xx-ax)<44
    return big(nd.binary_closing(m,iterations=2)&on)
def bb(m):
    y,x=np.nonzero(m);return np.percentile(x,2),y.min(),np.percentile(x,98),y.max()
for k in('hero','hero2','hero3','hero4','hero5'):
    base=cv2.imread(E+k+'/idle.png',-1)
    for a in(1,2):
        arm=cv2.imread(f'{R}characters/{k}_a{a}/idle.png',-1)
        def cell(im,i):return im[i//4*256:i//4*256+256,i%4*256:i%4*256+256].copy()
        P={}
        for i,d in enumerate(D8):
            b,c=cell(base,i),cell(arm,i);m0=cmask(k,b,'idle');x0,y0,x1,y1=bb(m0);on=c[...,3]>128;h,s,v=hsv(c);yy,xx=np.mgrid[0:256,0:256]
            hair=yy<y0-2
            W=(x1-x0);t=on&~hair&(yy<y1+16)&(np.abs(xx-(x0+x1)/2)<W*.5+(26 if k=='hero5' else 15))
            sk=nd.binary_opening(skin(h,s,v)&on,iterations=2);sk=nd.binary_dilation(sk,iterations=1);
            if a==2: sk&=~((s>.62)&(h>28))
            t&=~sk;t=big(nd.binary_opening(t,iterations=1),.2);P[d]=(c,t,(x0,y0,x1,y1))
        for act in('attack','ride'):
            im=cv2.imread(E+f'{k}/{act}.png',-1);out=im.copy()
            for i in range(8):
                d=('se' if i<4 else 'nw') if act=='attack' else D8[i];c=cell(im,i);cm=cmask(k,c,act,d)
                if cm.sum()<80:continue
                p,t,(x0,y0,x1,y1)=P[d];X0,Y0,X1,Y1=bb(cm);sx=np.clip((X1-X0)/(x1-x0),.85,1.3);sy=np.clip((Y1-Y0)/(y1-y0),.7,1.15);M=np.float32([[sx,0,(X0+X1)/2-sx*(x0+x1)/2],[0,sy,Y0-sy*y0]])
                q=cv2.warpAffine(p,M,(256,256),flags=cv2.INTER_AREA);tm=cv2.warpAffine(t.astype(np.uint8)*255,M,(256,256))>128
                h,s,v=hsv(c);yy,xx=np.mgrid[0:256,0:256];on=c[...,3]>128;sk=skin(h,s,v)&on
                # 옷 자리, 어깨끈 옆의 맨가슴, 그리고 몸 밖으로 조금 나온 어깨 장식
                chest=tm&sk&(yy<Y0+(Y1-Y0)*.42)&(np.abs(xx-(X0+X1)/2)<(X1-X0)*.36)
                put=tm&(cm|chest|(~on&(yy<Y0+(Y1-Y0)*.5)&nd.binary_dilation(cm|chest,iterations=5))|((s<.35)&(yy>Y0)&(yy<Y1)&nd.binary_dilation(cm,iterations=6)&(v>.3)))
                put&=yy>=Y0-(2 if k=='hero3' else 60)
                put=big(nd.binary_closing(put,iterations=2)&tm,.12)
                c[put]=q[put];c[put,3]=255
                left=cm&~put # 갑옷이 안 닿은 옷은 갑옷의 평균 빛깔로
                if left.any():
                    m=p[t][:,:3].mean(0);l=c[left][:,:3].max(1,keepdims=True)/200.;c[left,:3]=np.clip(m*l,0,255)
                out[i//4*256:i//4*256+256,i%4*256:i%4*256+256]=c
            os.makedirs(O+f'{k}_a{a}',exist_ok=True);cv2.imwrite(O+f'{k}_a{a}/{act}.png',out)
