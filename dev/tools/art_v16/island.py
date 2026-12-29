"""세계 지도에 놓는 「물의 땅」 섬 그림. 게임에 있는 바닥과 물건 그림을 작게 줄여 놓는다 → assets/maps/water_land.webp (투명). 쓰는 법: python3 dev/tools/art_v16/island.py"""
import cv2,numpy as np,os
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/';W,H=420,196;Q=3;w,h=W*Q,H*Q;rg=np.random.RandomState(11)
Y,X=np.mgrid[0:h,0:w].astype(np.float32)
def noise(s,seed):
    r=np.random.RandomState(seed);a=r.rand(h//s+3,w//s+3).astype(np.float32);return cv2.resize(a,(w,h),interpolation=cv2.INTER_CUBIC)
N=(noise(110,1)-.5)*.3+(noise(44,2)-.5)*.2+(noise(18,3)-.5)*.1
def ell(cx,cy,rx,ry): return 1-np.sqrt(((X/Q-cx)/rx)**2+((Y/Q-cy)/ry)**2)
def tex(p,s,mul=1.0):
    t=cv2.imread(R+p).astype(np.float32);t=cv2.resize(t,None,fx=s,fy=s*.62,interpolation=cv2.INTER_AREA);n=(h//t.shape[0]+2,w//t.shape[1]+2,1);return np.clip(np.tile(t,n)[:h,:w]*mul,0,255)
def mix(a,b,m): return a*(1-m[...,None])+b*m[...,None]
def soft(m,k): return cv2.GaussianBlur(m.astype(np.float32),(0,0),k)
def stroke(P,t,k=1.2):
    m=np.zeros((h,w),np.float32);p=np.array(P,np.float32)*Q;L=[]
    for i in range(len(p)-1):
        a=p[max(0,i-1)];b=p[i];c=p[i+1];d=p[min(len(p)-1,i+2)]
        for u in np.linspace(0,1,24): L.append(.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3))
    cv2.polylines(m,[np.int32(L)],False,1,int(t*Q),cv2.LINE_AA);return soft(m,k*Q)
# 땅: 마을을 두른 산호 고리, 모래벌, 산호 숲. 고리 안은 얕은 바다
f=np.maximum.reduce([ell(100,98,80,70),ell(212,102,84,56),ell(318,100,84,62)])+N
land=np.clip(f*22,0,1);lag=np.clip((ell(98,96,70,52)+N*.25)*16,0,1)
T='ext/textures/'
img=tex(T+'wa_sand.jpg',.3,.95);img=mix(img,tex(T+'wa_csand.jpg',.3,.95),soft(np.clip((X/Q-262)/30,0,1),8))
img=mix(img,tex(T+'wa_path.jpg',.3,.96),stroke([(130,150),(176,124),(204,104),(236,112),(262,104),(300,96),(352,94)],7));img=mix(img,tex(T+'wa_path.jpg',.3,.96),stroke([(204,104),(212,62)],5))
sh=tex(T+'wa_shal.jpg',.22,1);img=mix(img,sh,lag);riv=stroke([(300,30),(306,62),(298,92),(312,126),(304,176)],15,.9);img=mix(img,sh,riv);img=mix(img,tex(T+'wa_sand.jpg',.3,.95),stroke([(286,99),(322,95)],9,.7)*riv)
for a,b,r in((186,140,9),(236,84,10),(250,136,8)): img=mix(img,sh,soft(ell(a,b,r*1.5,r)>0,2))
out=np.zeros((h,w,4),np.float32);halo=np.clip(soft(cv2.dilate(land,np.ones((25,25),np.uint8)),10),0,1)*.6
sea=np.array([214,205,120],np.float32);al=land+halo*(1-land);out[...,:3]=(img*land[...,None]+sea*(halo*(1-land))[...,None])/np.maximum(al,1e-3)[...,None];out[...,3]=al*255
# 마을의 널빤지 마당
c=np.zeros((h,w),np.float32);cv2.ellipse(c,(98*Q,97*Q),(27*Q,16*Q),0,0,360,1,-1,cv2.LINE_AA);cv2.ellipse(c,(98*Q,97*Q),(13*Q,8*Q),0,0,360,0,-1,cv2.LINE_AA)
for a,b in((98,60),(58,74),(138,74),(150,104),(56,118),(134,120),(98,146)): cv2.line(c,(98*Q+int((a-98)*Q*.42),97*Q+int((b-97)*Q*.42)),(a*Q,b*Q),1,5*Q,cv2.LINE_AA)
def over(col,m): out[...,:3]=out[...,:3]*(1-m[...,None])+col*m[...,None];out[...,3]=np.maximum(out[...,3],m*255)
over(np.array([30,48,78],np.float32),np.roll(c,2*Q,0)*.75);over(tex(T+'wa_plank.jpg',.16,.96),c)
S=[]
def spr(p,x,y,wd,fl=False): S.append((y,p,x,wd,fl))
B='ext/buildings/';E='ext/environment/'
spr(B+'wa_spring/main.png',98,106,27);spr(B+'wa_chief/main.png',98,62,46);spr(B+'wa_boatm/main.png',54,80,36);spr(B+'wa_store/main.png',142,80,36);spr(B+'wa_inn/main.png',152,112,36);spr(B+'wa_pen/main.png',48,122,34);spr(B+'wa_dock/main.png',138,134,30);spr(B+'wa_gate/main.png',98,156,40)
for i in range(30):
    a=i/30*6.283+.05
    if abs(a-1.571)<.3: continue
    r=1+rg.rand()*.08;k=['wa_crag','wa_tree','wa_fan','wa_coral','wa_tree'][i%5];spr(E+k+'/main.png',99+np.cos(a)*76*r,104+np.sin(a)*60*r,{'wa_tree':29,'wa_crag':25,'wa_fan':22,'wa_coral':18}[k]*(.85+rg.rand()*.3),rg.rand()<.5)
for a,b,k,s in((366,84,'wa_crag',74),(338,66,'wa_fan',40),(396,74,'wa_fan',42),(388,96,'wa_crag',44),(346,90,'wa_coral',24)): spr(E+k+'/main.png',a,b,s)
spr(E+'cave_mouth/main.png',366,90,27)
pts=[]
for _ in range(1500):
    x,y=rg.rand()*W,rg.rand()*H;i,j=min(h-1,int(y*Q)),min(w-1,int(x*Q))
    if f[i,j]<.09 or riv[i,j]>.05 or ((x-98)/88)**2+((y-100)/76)**2<1 or ((x-366)/42)**2+((y-74)/30)**2<1: continue
    if abs(y-np.interp(x,[130,176,204,236,262,300,352],[150,124,104,112,104,96,94]))<9 or abs(x-208)<8 and y<104: continue
    if 180<x<284 and 160<y<190: continue # 이름 자리
    d=17 if x>262 else 21
    if any((x-a)**2+((y-b)*1.6)**2<d**2 for a,b in pts): continue
    pts.append((x,y));k=rg.choice(['wa_fan','wa_fan','wa_coral','wa_crag','wa_weed'] if x>262 else ['wa_coral','wa_rock','wa_clam','wa_crag','wa_sapling']);wd={'wa_fan':26,'wa_coral':16,'wa_crag':20,'wa_weed':12,'wa_rock':12,'wa_clam':12,'wa_sapling':13}[k];spr(E+k+'/main.png',x,y,wd*(.85+rg.rand()*.3),rg.rand()<.5)
C={}
for y,p,x,wd,fl in sorted(S,key=lambda q:q[0]):
    if p not in C:
        a=cv2.imread(R+p,-1).astype(np.float32);ys,xs=np.where(a[...,3]>60);C[p]=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
    a=C[p];k=wd*Q/a.shape[1];pm=a.copy();pm[...,:3]*=a[...,3:]/255;pm=cv2.resize(pm,(max(1,int(a.shape[1]*k)),max(1,int(a.shape[0]*k))),interpolation=cv2.INTER_AREA);pm=pm[:,::-1] if fl else pm
    y0,x0=int(y*Q-pm.shape[0]),int(x*Q-pm.shape[1]/2);cy,cx=max(0,-y0),max(0,-x0);pm=pm[cy:min(pm.shape[0],h-y0),cx:min(pm.shape[1],w-x0)];y0,x0=max(0,y0),max(0,x0)
    if pm.size==0: continue
    r=out[y0:y0+pm.shape[0],x0:x0+pm.shape[1]];sa=pm[...,3:]/255;da=r[...,3:]/255;na=sa+da*(1-sa);r[...,:3]=(pm[...,:3]+r[...,:3]*da*(1-sa))/np.maximum(na,1e-3);r[...,3:]=na*255
o=out.copy();o[...,:3]*=o[...,3:]/255;o=cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA);o[...,:3]/=np.maximum(o[...,3:]/255,1e-3)
o=np.clip(o,0,255).astype(np.uint8);cv2.imwrite(R+'assets/maps/water_land.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]);print(o.shape,os.path.getsize(R+'assets/maps/water_land.webp')//1024,'KB')
