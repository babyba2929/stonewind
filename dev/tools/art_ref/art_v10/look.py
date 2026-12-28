import sys;sys.path.insert(0,'/home/claude/stonewind/tools/art_v10')
import cv2,numpy as np
from fam import *
R='/tmp/v10in/z/pets/';W=[]
for k in (sys.argv[1].split(',') if len(sys.argv)>1 else F):
    im=cv2.imread(R+k+'/'+(sys.argv[2] if len(sys.argv)>2 else 'idle')+'.png',-1);im=cv2.resize(im[:384,:],(768,192),interpolation=3)  # 윗줄 넷
    row=[]
    for e in 'ewfa':
        r=recolor(im,k,e);c=np.hstack([r[:,0:192],r[:,192:384]]);a=c[...,3:4]/255.;bg=np.full(c.shape[:2]+(3,),(96,150,122),np.float32);o=(c[...,:3]*a+bg*(1-a)).astype(np.uint8);cv2.putText(o,k+' '+e+('*' if F[k]['org']==e else ''),(4,14),0,.42,(255,255,255),1);row.append(o)
    W.append(np.hstack(row))
cv2.imwrite('/tmp/w39/rc1.png',np.vstack(W[:8]));W[8:] and cv2.imwrite('/tmp/w39/rc2.png',np.vstack(W[8:]))
