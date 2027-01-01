"""쓰러지는 캐릭터(v39)를 오린다. python3 dev/tools/art_v39/cut.py dev/art_src/v39 ext/characters
나오는 것: <hero..hero5>, <..._a1>, <..._a2> 폴더마다 down.png (1280×320, 320 칸 넷: 우리 편 휘청, 우리 편 쓰러짐, 상대 편 휘청, 상대 편 쓰러짐)
크기는 idle.png 의 256 칸과 같은 배율이다. 발이 서는 자리(idle 에서 x 128, y 217)가 이 그림에서는 모든 칸의 (160, 240)"""
import sys,os
import numpy as np,cv2
from scipy import ndimage as nd
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
S,O=sys.argv[1],sys.argv[2].rstrip('/')+'/';C=Cut(S,'/tmp/_cut39',(111,176,160));Z=.765
for k in('hero','hero2','hero3','hero4','hero5'):
    o=C.uncast(C.alpha(C.load('down_'+k)),.85,4);l,n=nd.label(nd.binary_dilation(o[...,3]>40,iterations=3));z=nd.sum(o[...,3]>40,l,range(1,n+1));B=nd.find_objects(l);G={}
    for j,v in enumerate(z):
        if v>1500: s=B[j];G[int((s[0].start+s[0].stop)/2//(1024/3)),int((s[1].start+s[1].stop)/2//384)]=(j+1,s)
    assert len(G)==12,(k,len(G))
    for r,t in enumerate(('','_a1','_a2')):
        W=np.zeros((320,1280,4),np.uint8)
        for c in range(4):
            j,s=G[r,c];p=o[s].copy();p[l[s]!=j]=0;q=p.astype(np.float32);q[...,:3]*=q[...,3:]/255;q=cv2.resize(q,None,fx=Z,fy=Z,interpolation=cv2.INTER_AREA);a=q[...,3:];q[...,:3]=np.where(a>0,q[...,:3]*255/np.maximum(a,1),0);q=np.clip(np.round(q),0,255).astype(np.uint8);m=q[...,3]>40;ys,xs=np.where(m)
            h,w=q.shape[:2];x=round(160-(xs.min()+xs.max())/2);y=round(240-ys.max()) if c%2==0 else round(214-(ys.min()+ys.max())/2);assert x>=0 and y>=0 and x+w<=320 and y+h<=320,(k,t,c,x,y,w,h);W[y:y+h,c*320+x:c*320+x+w]=q
        os.makedirs(O+k+t,exist_ok=True);cv2.imwrite(O+k+t+'/down.png',W,[cv2.IMWRITE_PNG_COMPRESSION,9])
    print(k,'됨')
