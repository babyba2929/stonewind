import sys;sys.path.insert(0,'/home/claude/stonewind/tools/art_v10')
import cv2,numpy as np
from fam2 import *
D='/tmp/v10in/z/pets/';K=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else list(Z);sh=sys.argv[2] if len(sys.argv)>2 else 'idle';W=[]
for k in K:
    r=rng(cv2.imread(D+k+'/idle.png',-1),k);im=cv2.imread(D+k+'/'+sh+'.png',-1);row=[]
    for e in 'ewfa':
        q=recolor(im,k,e,r);c=np.hstack([q[:384,:384],q[:384,768:1152]]) if sh=='idle' else q[:384,:768];c=cv2.resize(c,(460,230),interpolation=cv2.INTER_AREA);a=c[...,3:4]/255.;o=(c[...,:3]*a+np.float32([80,120,96])*(1-a)).astype(np.uint8);cv2.putText(o,k+' '+e+('*' if ORG[k]==e else ''),(4,14),0,.42,(255,255,255),1);row.append(o)
    W.append(np.hstack(row))
n=(len(W)+2)//3
for i in range(3):
    if W[i*n:(i+1)*n]:cv2.imwrite(f'/tmp/w39/rd{i}.png',np.vstack(W[i*n:(i+1)*n]))
