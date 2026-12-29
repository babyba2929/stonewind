"""세계 지도에 놓는 「불의 땅」 섬 그림. 새로 그리지 않고, 게임에 있는 바닥과 물건 그림을 작게 줄여 놓는다 → assets/maps/fire_land.webp (투명)"""
import cv2,numpy as np
R='/home/claude/stonewind_repo/';W,H=720,290;Q=2;w,h=W*Q,H*Q;rg=np.random.RandomState(7)
Y,X=np.mgrid[0:h,0:w].astype(np.float32)
def noise(s,seed):
    r=np.random.RandomState(seed);a=r.rand(h//s+3,w//s+3).astype(np.float32);return cv2.resize(a,(w,h),interpolation=cv2.INTER_CUBIC)
N=(noise(90,1)-.5)*.34+(noise(36,2)-.5)*.22+(noise(14,3)-.5)*.13
def ell(cx,cy,rx,ry): return 1-np.sqrt(((X/Q-cx)/rx)**2+((Y/Q-cy)/ry)**2)
f=np.maximum.reduce([ell(172,142,146,104),ell(350,160,165,84),ell(545,146,146,104),ell(395,100,66,66)])+N
land=np.clip(f*22,0,1);core=np.clip((f-.055)*20,0,1)
def tex(p,s,mul=1.0):
    t=cv2.imread(R+p).astype(np.float32);t=cv2.resize(t,None,fx=s,fy=s*.62,interpolation=cv2.INTER_AREA);n=(h//t.shape[0]+2,w//t.shape[1]+2,1);return np.tile(t,n)[:h,:w]*mul
def mix(a,b,m): return a*(1-m[...,None])+b*m[...,None]
def soft(m,k): return cv2.GaussianBlur(m.astype(np.float32),(0,0),k)
def stroke(P,t,k=1.2):
    m=np.zeros((h,w),np.float32);p=np.array(P,np.float32)*Q;L=[]
    for i in range(len(p)-1):
        a=p[max(0,i-1)];b=p[i];c=p[i+1];d=p[min(len(p)-1,i+2)]
        for u in np.linspace(0,1,24): L.append(.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3))
    cv2.polylines(m,[np.int32(L)],False,1,int(t*Q),cv2.LINE_AA);return soft(m,k*Q)
img=tex('ext/textures/fr_ash.jpg',.5,.93)
img=mix(img,tex('ext/textures/stone.png',.5,1.15),soft(np.clip((X/Q-455)/40,0,1)*np.clip(1-(X/Q-640)/60,0,1),8)*.9)
img=mix(img,tex('ext/textures/dl_dirt.jpg',.4,.92),soft(ell(165,140,112,74)>0,5))
img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(165,196),(220,212),(300,186),(352,176),(430,184),(500,172),(576,172)],10))
img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(352,176),(372,140),(388,98),(398,60)],8))
img=mix(img,tex('ext/textures/fr_pave.jpg',.35,1),soft(ell(165,140,60,34)>0,2.5))
for P in([(165,140),(165,205)],[(165,140),(120,104)],[(165,140),(212,104)],[(165,140),(228,150)],[(165,140),(104,146)]): img=mix(img,tex('ext/textures/fr_pave.jpg',.35,1),stroke(P,7,.8))
lv=stroke([(548,96),(508,112),(500,142),(476,172),(488,206),(462,262)],19,.8);br=stroke([(486,175),(456,181)],0.1)
img=mix(img,np.clip(tex('ext/textures/lava.png',.3,1.7)*np.array([.7,.95,1.1],np.float32)+np.array([0,30,110],np.float32),0,255),lv);img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(444,184),(508,172)],11))
img=mix(tex('ext/textures/dl_sand.jpg',.4,.72),img,core)
out=np.zeros((h,w,4),np.float32);halo=np.clip(soft(cv2.dilate(land,np.ones((17,17),np.uint8)),7),0,1)*.58
sea=np.array([214,190,120],np.float32);al=land+halo*(1-land);out[...,:3]=(img*land[...,None]+sea*(halo*(1-land))[...,None])/np.maximum(al,1e-3)[...,None];out[...,3]=al*255
S=[]
def spr(p,x,y,wd,fl=False): S.append((y,p,x,wd,fl))
B='ext/buildings/';E='ext/environment/'
spr(B+'fr_hearth/main.png',165,158,46);spr(B+'fr_chief/main.png',165,103,62);spr(B+'fr_smith/main.png',98,126,50);spr(B+'fr_store/main.png',232,124,50);spr(B+'fr_inn/main.png',238,170,50);spr(B+'fr_gate/main.png',165,214,56);spr(E+'fr_pool/main.png',106,182,38)
for i in range(34):
    a=i/34*6.283+.05
    if abs(a-1.571)<.27: continue
    r=1+rg.rand()*.10;k=['fr_crag','fr_tree','fr_crag','fr_crack','fr_tree'][i%5];spr(E+k+'/main.png',165+np.cos(a)*116*r,144+np.sin(a)*78*r,(46 if k=='fr_tree' else 38)*(.85+rg.rand()*.3),rg.rand()<.5)
spr(E+'lm_volcano/main.png',590,142,132);spr(E+'cave_mouth/main.png',582,166,40)
pts=[]
for _ in range(900):
    x,y=rg.rand()*W,rg.rand()*H;i,j=min(h-1,int(y*Q)),min(w-1,int(x*Q))
    if f[i,j]<.10 or lv[i,j]>.05 or ((x-165)/140)**2+((y-142)/98)**2<1 or ((x-588)/72)**2+((y-118)/54)**2<1: continue
    if any((x-a)**2+((y-b)*1.6)**2<39**2 for a,b in pts): continue
    d=min(abs(y-np.interp(x,[165,220,300,352,430,500,560],[196,212,186,176,184,172,166])) if x<570 else 99, abs(x-np.interp(y,[60,98,140,176],[398,388,372,352])) if y<176 else 99)
    if d<15 or (x-414)**2+(y-50)**2<46**2: continue
    pts.append((x,y));k=rg.choice(['fr_tree','fr_sapling','fr_crag','fr_rock','fr_bush','fr_rock','fr_crack']);wd={'fr_tree':46,'fr_sapling':19,'fr_crag':34,'fr_rock':18,'fr_bush':20,'fr_crack':30}[k];spr(E+k+'/main.png',x,y,wd*(.85+rg.rand()*.3),rg.rand()<.5)
spr(B+'boat/main.png',420,42,40)
C={}
for y,p,x,wd,fl in sorted(S,key=lambda q:q[0]):
    if p not in C:
        a=cv2.imread(R+p,-1).astype(np.float32);ys,xs=np.where(a[...,3]>60);C[p]=a[ys.min():ys.max()+1,xs.min():xs.max()+1]
    a=C[p];k=wd*Q/a.shape[1];pm=a.copy();pm[...,:3]*=a[...,3:]/255;pm=cv2.resize(pm,(max(1,int(a.shape[1]*k)),max(1,int(a.shape[0]*k))),interpolation=cv2.INTER_AREA);pm=pm[:,::-1] if fl else pm
    y0,x0=int(y*Q-pm.shape[0]),int(x*Q-pm.shape[1]/2);cy,cx=max(0,-y0),max(0,-x0);pm=pm[cy:min(pm.shape[0],h-y0),cx:min(pm.shape[1],w-x0)];y0,x0=max(0,y0),max(0,x0)
    if pm.size==0: continue
    r=out[y0:y0+pm.shape[0],x0:x0+pm.shape[1]];sa=pm[...,3:]/255;da=r[...,3:]/255;na=sa+da*(1-sa);r[...,:3]=(pm[...,:3]+r[...,:3]*da*(1-sa))/np.maximum(na,1e-3);r[...,3:]=na*255
o=out.copy();o[...,:3]*=o[...,3:]/255;o=cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA);o[...,:3]/=np.maximum(o[...,3:]/255,1e-3)
o=np.clip(o,0,255).astype(np.uint8);cv2.imwrite(R+'assets/maps/fire_land.webp',o,[cv2.IMWRITE_WEBP_QUALITY,88])
b=cv2.imread(R+'assets/maps/real1.webp').astype(np.float32);x0,y0=int(.605*b.shape[1]),int(.722*b.shape[0]);a=o.astype(np.float32);r=b[y0:y0+H,x0:x0+W];a=a[:r.shape[0],:r.shape[1]];r[:]=r*(1-a[...,3:]/255)+a[...,:3]*(a[...,3:]/255);cv2.imwrite('/tmp/sp/w_new.jpg',b.astype(np.uint8));print(r.shape,x0,y0,b.shape)
