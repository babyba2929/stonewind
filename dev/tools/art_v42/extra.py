"""recolor.py 가 지나친 것 (2027-01-02, 할 일 0-26): 햇가지의 잎 바닥(ea2_gold)을 초록으로, 하늘등의 갈대와 바닥(ai_ar_reed, ai3_reed)을 옅은 금빛으로, 새 게임 광장(select_plaza)의 땅과 바람 자리를 초록과 노랑으로.
이미 돌렸다. 되돌린 뒤 다시 할 때만 쓴다: python3 dev/tools/art_v42/extra.py 저장소"""
import sys,os
import numpy as np,cv2
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import recolor as rc
R=sys.argv[1].rstrip('/')+'/';T=R+'ext/textures/';E=R+'ext/environment/'
f=T+'ea2_gold.jpg';rc.run(f,'e',flat=True).convert('RGB').save(f,quality=92)
PALE=[(0,(44,28,8)),(.16,(98,64,20)),(.34,(160,112,38)),(.52,(212,164,62)),(.70,(240,206,112)),(.86,(252,234,170)),(1,(255,252,238))]
def reed(f,lo=.10,hi=.22):
    A=np.asarray(Image.open(f).convert('RGBA')).astype(np.float32);a=A[...,:3];h,s,v=rc.hsv(a);y=(a@[.30,.59,.11])/255
    w=rc.ss(h,178,196)*(1-rc.ss(h,250,275))*rc.ss(s,lo,hi);t=np.clip(y**.9,0,1);n=rc.grad(t,PALE);k=np.clip(s/.3,0,1)[...,None];n=n*k+(y*255)[...,None]*np.array([1.04,1.0,.88])*(1-k)
    o=np.clip(a*(1-w[...,None])+n*w[...,None],0,255);return Image.fromarray(np.dstack([o,A[...,3]]).round().astype('uint8'),'RGBA')
f=T+'ai3_reed.jpg';reed(f,.03,.10).convert('RGB').save(f,quality=92)
f=E+'ai_ar_reed/main.png';reed(f,.05,.14).save(f,optimize=True)
# 광장
F=R+'ext/ui/select_plaza.webp'
im=Image.open(F).convert('RGB');a=np.asarray(im).astype(np.float32);H,W,_=a.shape;h,s,v=rc.hsv(a);y=(a@[.30,.59,.11])/255
def mask(P,b=1.5):
    m=np.zeros((H,W),np.uint8)
    for p in P:cv2.fillPoly(m,[np.array([(400+x*.8,147.6+Y*.8) for x,Y in p],np.int32)],255)
    return cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),b)
circ=lambda x,Y,r:[(x+r*np.cos(t),Y+r*np.sin(t)) for t in np.linspace(0,6.283,24)[:-1]]
mw=mask([[(1252,232),(1412,232),(1412,330),(1385,378),(1252,378)],circ(1319,435,20)])
mq=mask([[(785,345),(850,345),(1003,362),(1132,404),(1222,474),(1262,586),(1160,586),(1110,500),(1000,420),(850,392),(785,385)]])
w=rc.ss(h,92,118)*(1-rc.ss(h,196,214))*rc.ss(s,.06,.18)*mw;n=rc.grad(np.clip(y**.92,0,1),rc.GOLD);k=np.clip(s/.4,0,1)[...,None];n=n*k+(y*255)[...,None]*np.array([1.05,1.0,.86])*(1-k);o=a*(1-w[...,None])+n*w[...,None]
wq=rc.ss(h,56,72)*(1-rc.ss(h,190,214))*rc.ss(s,.10,.17)*rc.ss(v,.35,.5)*mq*.62;n=rc.grad(np.clip(y*1.02,0,1),rc.GOLD);o=o*(1-wq[...,None])+n*wq[...,None]
me=mask([[(98,392),(98,350),(150,318),(160,285),(178,236),(226,234),(232,300),(246,342),(268,372),(246,402),(120,402)]],2);we=rc.ss(h,10,20)*(1-rc.ss(h,58,75))*rc.ss(s,.22,.38)*me
mg=mask([circ(181,435,20)])*rc.ss(s,.35,.5)
# 바닥의 고리: 돌빛보다 진한 것만
mr=mask([[(252,574),(262,510),(330,430),(450,378),(600,350),(700,350),(700,385),(610,392),(480,425),(390,480),(340,540),(330,574)]]);wr=rc.ss(cv2.GaussianBlur(s.astype(np.float32),(0,0),3),.34,.42)*mr*rc.ss(v,.45,.6)
w=np.clip(np.maximum(np.maximum(we,mg),wr*.6),0,1);n=rc.grad(np.clip(y,0,1),rc.LEAF);o=o*(1-w[...,None])+n*w[...,None]
r=Image.fromarray(np.clip(o,0,255).round().astype('uint8'))
r.save(F,quality=90,method=6)
