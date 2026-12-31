"""세계 지도에 놓는 「불의 땅」 섬 그림, 넓힌 판(12-31. 숯잎숲, 데운샘골, 붉은내). art_v12/island.py 에서 위로 D 만큼 늘렸다. 새로 그리지 않고, 게임에 있는 바닥과 물건 그림을 작게 줄여 놓는다 → assets/maps/fire_land.webp (투명)"""
import cv2,numpy as np
import os
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/';D=110;W,H=720,290+D;Q=2;w,h=W*Q,H*Q;rg=np.random.RandomState(7)
Y,X=np.mgrid[0:h,0:w].astype(np.float32)
def noise(s,seed):
    r=np.random.RandomState(seed);a=r.rand(h//s+3,w//s+3).astype(np.float32);return cv2.resize(a,(w,h),interpolation=cv2.INTER_CUBIC)
N=(noise(90,1)-.5)*.34+(noise(36,2)-.5)*.22+(noise(14,3)-.5)*.13
def ell(cx,cy,rx,ry): return 1-np.sqrt(((X/Q-cx)/rx)**2+((Y/Q-cy)/ry)**2)
f=np.maximum.reduce([ell(172,142+D,146,104),ell(350,160+D,165,84),ell(545,146+D,146,104),ell(395,100+D,66,66),ell(272,86,112,64),ell(318,160,46,52),ell(530,84,98,58),ell(628,128,74,74)])+N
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
img=mix(img,tex('ext/textures/dl_dirt.jpg',.4,.92),soft(ell(165,140+D,112,74)>0,5))
img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(165,306),(220,322),(300,296),(352,286),(430,294),(500,282),(576,282)],10))
img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(352,286),(372,250),(388,208),(398,170)],8))
img=mix(img,tex('ext/textures/fr_pave.jpg',.35,1),soft(ell(165,140+D,60,34)>0,2.5))
for P in([(165,250),(165,315)],[(165,250),(120,214)],[(165,250),(212,214)],[(165,250),(228,260)],[(165,250),(104,256)]): img=mix(img,tex('ext/textures/fr_pave.jpg',.35,1),stroke(P,7,.8))
lv=stroke([(548,206),(508,222),(500,252),(476,282),(488,316),(462,372)],19,.8);br=stroke([(486,285),(456,291)],0.1)
img=mix(img,np.clip(tex('ext/textures/lava.png',.3,1.7)*np.array([.7,.95,1.1],np.float32)+np.array([0,30,110],np.float32),0,255),lv);img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(444,294),(508,282)],11))
img=mix(tex('ext/textures/dl_sand.jpg',.4,.72),img,core)
# 새 땅 셋: 재 덮인 숲, 샘골, 검은 용암 바닥
m1=soft((ell(272,86,116,68)>0)|(ell(318,150,44,34)>0),9);m2=soft(ell(530,84,102,62)>0,9);m3=soft((ell(640,128,86,80)>0),12)
img=mix(img,tex('ext/textures/fr2_ash.jpg',.35,.93),np.maximum(m1,m2));img=mix(img,tex('ext/textures/fr2_basalt.jpg',.35,1.15),m3)
img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(352,286),(326,220),(312,170),(286,128),(240,104),(212,72),(270,52),(330,70)],8));img=mix(img,tex('ext/textures/cv_firep.jpg',.4,1.05),stroke([(462,92),(508,98),(548,78),(600,100),(630,140),(640,190)],8))
lv2=stroke([(668,84),(640,112),(612,126),(604,160),(572,186),(566,214)],13,.8);img=mix(img,np.clip(tex('ext/textures/lava.png',.3,1.7)*np.array([.7,.95,1.1],np.float32)+np.array([0,30,110],np.float32),0,255),lv2);lv=np.maximum(lv,lv2)
out=np.zeros((h,w,4),np.float32);halo=np.clip(soft(cv2.dilate(land,np.ones((17,17),np.uint8)),7),0,1)*.58
sea=np.array([214,190,120],np.float32);al=land+halo*(1-land);out[...,:3]=(img*land[...,None]+sea*(halo*(1-land))[...,None])/np.maximum(al,1e-3)[...,None];out[...,3]=al*255
S=[]
def spr(p,x,y,wd,fl=False): S.append((y,p,x,wd,fl))
B='ext/buildings/';E='ext/environment/'
spr(B+'fr_hearth/main.png',165,268,46);spr(B+'fr_chief/main.png',165,213,62);spr(B+'fr_smith/main.png',98,236,50);spr(B+'fr_store/main.png',232,234,50);spr(B+'fr_inn/main.png',238,280,50);spr(B+'fr_gate/main.png',165,324,56);spr(E+'fr_pool/main.png',106,292,38)
for i in range(34):
    a=i/34*6.283+.05
    if abs(a-1.571)<.27: continue
    r=1+rg.rand()*.10;k=['fr_crag','fr_tree','fr_crag','fr_crack','fr_tree'][i%5];spr(E+k+'/main.png',165+np.cos(a)*116*r,254+np.sin(a)*78*r,(46 if k=='fr_tree' else 38)*(.85+rg.rand()*.3),rg.rand()<.5)
spr(E+'lm_volcano/main.png',590,252,132);spr(E+'cave_mouth/main.png',582,276,40)
rr=np.random.RandomState(5);P2=[(318,190)]
for _ in range(1500):
    x,y=rr.rand()*W,rr.rand()*150+18;i,j=min(h-1,int(y*Q)),min(w-1,int(x*Q));wood=x<400;d=min(np.hypot(x-a,(y-b)*1.4) for a,b in ([(326,220),(312,170),(286,128),(262,116),(240,104),(222,90),(212,72),(240,60),(270,52),(300,58),(330,70)] if wood else [(462,92),(486,96),(508,98),(548,78),(574,88),(600,100),(630,140)]))
    if f[i,j]<.10 or lv[i,j]>.05 or d<17 or not wood and (y>126 or x<430): continue
    if any((x-a)**2+((y-b)*1.6)**2<(21 if wood else 27)**2 for a,b in P2): continue
    P2.append((x,y));k=rr.choice(['fr_fw_tree','fr_fw_tree','fr_fw_sapling','fr_fw_bush','fr_fw_rock']) if wood else rr.choice(['fr_fs_pool','fr_fs_pool','fr_fw_rock','fr_sapling','fr_crag','fr_fs_reed']) if x<590 else rr.choice(['fr_crag','fr_fw_rock','fr_sapling','fr_crack'])
    wd={'fr_fw_tree':38,'fr_fw_sapling':20,'fr_fw_bush':20,'fr_fw_rock':20,'fr_fs_pool':36,'fr_sapling':19,'fr_crag':32,'fr_fs_reed':18,'fr_crack':28}[k];spr(E+k+'/main.png',x,y,wd*(.85+rr.rand()*.3),rr.rand()<.5)
spr(E+'fr_fs_big/main.png',556,62,62);spr(E+'fr_fw_den/main.png',262,92,34)
pts=[]
for _ in range(900):
    x,y=rg.rand()*W,rg.rand()*H;i,j=min(h-1,int(y*Q)),min(w-1,int(x*Q))
    if y<160 or f[i,j]<.10 or lv[i,j]>.05 or ((x-165)/140)**2+((y-252)/98)**2<1 or ((x-588)/72)**2+((y-228)/54)**2<1: continue
    y-=D
    if any((x-a)**2+((y-b)*1.6)**2<39**2 for a,b in pts): continue
    d=min(abs(y-np.interp(x,[165,220,300,352,430,500,560],[196,212,186,176,184,172,166])) if x<570 else 99, abs(x-np.interp(y,[60,98,140,176],[398,388,372,352])) if y<176 else 99)
    y+=D
    if d<15 or (x-414)**2+(y-160)**2<46**2 or (x-318)**2+(y-190)**2<30**2: continue
    pts.append((x,y));k=rg.choice(['fr_tree','fr_sapling','fr_crag','fr_rock','fr_bush','fr_rock','fr_crack']);wd={'fr_tree':46,'fr_sapling':19,'fr_crag':34,'fr_rock':18,'fr_bush':20,'fr_crack':30}[k];spr(E+k+'/main.png',x,y,wd*(.85+rg.rand()*.3),rg.rand()<.5)
spr(B+'boat/main.png',420,152,40)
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
