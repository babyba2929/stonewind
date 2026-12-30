"""세계 지도에 놓는 「바람의 땅」 섬 그림. 게임에 있는 바닥과 물건 그림을 작게 줄여 놓는다 → assets/maps/wind_land.webp (투명). 쓰는 법: python3 dev/tools/art_v18/island.py"""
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
# 땅: 바람개비 언덕 마을, 깃털 언덕, 메아리 벼랑
f=np.maximum.reduce([ell(100,98,84,72),ell(212,102,84,58),ell(318,100,86,64)])+N
land=np.clip(f*22,0,1)
T='ext/textures/'
img=tex(T+'ai_grass.jpg',.3,1.02);img=mix(img,tex(T+'ai_rockf.jpg',.3,1.0),soft(np.clip((X/Q-262)/34,0,1),8)*.55)
img=mix(img,tex(T+'ai_path.jpg',.3,1.06),stroke([(98,120),(130,140),(176,124),(204,104),(236,112),(262,104),(300,96),(352,94)],7))
riv=stroke([(292,34),(300,62),(294,92),(306,126),(299,170)],15,.9);img=mix(img,np.full_like(img,(222,236,206)),riv);img=mix(img,tex(T+'ai_plank.jpg',.16,1.0),stroke([(284,97),(312,95)],6,.4)*riv)
out=np.zeros((h,w,4),np.float32);halo=np.clip(soft(cv2.dilate(land,np.ones((25,25),np.uint8)),10),0,1)*.6
sea=np.array([216,214,150],np.float32);al=land+halo*(1-land);out[...,:3]=(img*land[...,None]+sea*(halo*(1-land))[...,None])/np.maximum(al,1e-3)[...,None];out[...,3]=al*255
# 마을의 비스듬한 돌 턱 둘
c=np.zeros((h,w),np.float32)
for a,b in(((44,70),(140,112)),((30,96),(122,136))): cv2.line(c,(a[0]*Q,a[1]*Q),(b[0]*Q,b[1]*Q),1,5*Q,cv2.LINE_AA)
def over(col,m): out[...,:3]=out[...,:3]*(1-m[...,None])+col*m[...,None];out[...,3]=np.maximum(out[...,3],m*255)
over(np.array([96,110,84],np.float32),np.roll(c,3*Q,0)*.7);over(tex(T+'ai_rockf.jpg',.2,1.1),c)
S=[]
def spr(p,x,y,wd,fl=False): S.append((y,p,x,wd,fl))
B='ext/buildings/';E='ext/environment/'
spr(B+'ai_chime/main.png',122,86,44);spr(B+'ai_chief/main.png',82,70,38);spr(B+'ai_inn/main.png',46,96,34);spr(B+'ai_dock/main.png',154,112,33);spr(B+'ai_smith/main.png',36,128,34);spr(B+'ai_store/main.png',146,140,33);spr(B+'ai_pen/main.png',62,152,32);spr(B+'ai_gate/main.png',102,164,34)
for i in range(30):
    a=i/30*6.283+.05
    if abs(a-1.571)<.3: continue
    r=1+rg.rand()*.08;k=['ai_tree','ai_reed','ai_crag','ai_tree','ai_reed'][i%5];spr(E+k+'/main.png',99+np.cos(a)*82*r,104+np.sin(a)*62*r,{'ai_tree':32,'ai_reed':22,'ai_crag':16}[k]*(.85+rg.rand()*.3),rg.rand()<.3)
for a,b,k,s in((366,80,'ai_arch',70),(338,68,'ai_crag',24),(394,78,'ai_crag',30),(390,98,'ai_arch',36),(344,92,'ai_reed',24)): spr(E+k+'/main.png',a,b,s)
spr(E+'cave_mouth/main.png',366,92,27)
pts=[]
for _ in range(1500):
    x,y=rg.rand()*W,rg.rand()*H;i,j=min(h-1,int(y*Q)),min(w-1,int(x*Q))
    if f[i,j]<.09 or riv[i,j]>.05 or ((x-98)/88)**2+((y-100)/76)**2<1 or ((x-366)/42)**2+((y-74)/30)**2<1: continue
    if abs(y-np.interp(x,[130,176,204,236,262,300,352],[150,124,104,112,104,96,94]))<9 or abs(x-208)<8 and y<104: continue
    if 180<x<284 and 160<y<190: continue # 이름 자리
    d=17 if x>262 else 21
    if any((x-a)**2+((y-b)*1.6)**2<d**2 for a,b in pts): continue
    pts.append((x,y));k=rg.choice(['ai_crag','ai_arch','ai_reed','ai_tree','ai_crag'] if x>262 else ['ai_reed','ai_reed','ai_rock','ai_cairn','ai_tree','ai_bush']);wd={'ai_crag':15,'ai_arch':22,'ai_reed':18,'ai_tree':28,'ai_rock':12,'ai_cairn':10,'ai_bush':14}[k];spr(E+k+'/main.png',x,y,wd*(.85+rg.rand()*.3),rg.rand()<.5)
C={}
for y,p,x,wd,fl in sorted(S,key=lambda q:q[0]):
    if p not in C:
        a=cv2.imread(R+p,-1).astype(np.float32);ys,xs=np.where(a[...,3]>60);C[p]=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
    a=C[p];k=wd*Q/a.shape[1];pm=a.copy();pm[...,:3]*=a[...,3:]/255;pm=cv2.resize(pm,(max(1,int(a.shape[1]*k)),max(1,int(a.shape[0]*k))),interpolation=cv2.INTER_AREA);pm=pm[:,::-1] if fl else pm
    y0,x0=int(y*Q-pm.shape[0]),int(x*Q-pm.shape[1]/2);cy,cx=max(0,-y0),max(0,-x0);pm=pm[cy:min(pm.shape[0],h-y0),cx:min(pm.shape[1],w-x0)];y0,x0=max(0,y0),max(0,x0)
    if pm.size==0: continue
    r=out[y0:y0+pm.shape[0],x0:x0+pm.shape[1]];sa=pm[...,3:]/255;da=r[...,3:]/255;na=sa+da*(1-sa);r[...,:3]=(pm[...,:3]+r[...,:3]*da*(1-sa))/np.maximum(na,1e-3);r[...,3:]=na*255
o=out.copy();o[...,:3]*=o[...,3:]/255;o=cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA);o[...,:3]/=np.maximum(o[...,3:]/255,1e-3)
o=np.clip(o,0,255).astype(np.uint8);cv2.imwrite(R+'assets/maps/wind_land.webp',o,[cv2.IMWRITE_WEBP_QUALITY,90]);print(o.shape,os.path.getsize(R+'assets/maps/wind_land.webp')//1024,'KB')
