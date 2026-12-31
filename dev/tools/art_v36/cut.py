"""반지 그림(v36)을 오린다. python3 dev/tools/art_v36/cut.py dev/art_src/v36 ext/ui
나오는 것: ring_<heal, smash, sweep, mirror, sleep, stone, healall>.png, item_ring.png (192×192) · fx2_stone.webp, fx2_mirror.webp (1024×512, 256 칸 여덟)
바탕은 분홍 #d08ab0. 바깥에서 이어진 바탕과 고리의 구멍만 지운다. 돌과 깃털에 배어 든 분홍은 회색으로 되돌린다(smash, sleep)"""
import sys,os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
S,O=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/';os.makedirs(O,exist_ok=True)
B=np.array([208,138,176],np.float32);N=['ring_heal','ring_smash','ring_sweep','ring_mirror','ring_sleep','ring_stone','ring_healall','item_ring']
A=np.array(Image.open(S+'rings.webp').convert('RGB')).astype(np.float32)
for i,k in enumerate(N):
    r,c=divmod(i,4);a=A[r*512:r*512+512,c*384:c*384+384];d=np.abs(a-B).max(2);l,n=nd.label(d<=12);e=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]))-{0};z=nd.sum(d<=12,l,range(1,n+1))
    bg=np.isin(l,list(e|{j+1 for j,v in enumerate(z) if v>2500}))  # 바깥과 고리의 구멍
    m=~bg;u,q=nd.label(m);m=u==1+np.argmax(nd.sum(m,u,range(1,q+1)));al=m.astype(np.float32);f=a.copy();inn=nd.binary_erosion(m,iterations=2)
    ix=nd.distance_transform_edt(~inn,return_distances=False,return_indices=True);F=a[ix[0],ix[1]];v=F-B;t=np.clip(((a-B)*v).sum(2)/np.maximum((v*v).sum(2),1),0,1);g=m&~inn&(d<90);al[g]=np.clip(t[g]*1.15,0,1);f[g]=F[g]
    if k in('ring_smash','ring_sleep'):
        L=f@np.array([.3,.59,.11],np.float32);p=(f[...,2]>f[...,1]+(-14 if k=='ring_smash' else 2))&(f[...,0]>f[...,1]+2)&(f[...,0]-f[...,2]<(70 if k=='ring_smash' else 48))  # 분홍과 보라만. 밧줄, 나무, 노란 달은 파랑이 적어 걸리지 않는다
        w=p.astype(np.float32);tone=np.array([1.02,1.0,.96],np.float32) if k=='ring_smash' else np.array([1.03,1.0,.94],np.float32);f=f*(1-w[...,None])+(L[...,None]*tone)*w[...,None]
    o=np.dstack([np.clip(f,0,255),al*255]).round().astype(np.uint8);ys,xs=np.where(al>.05);o=Image.fromarray(o[ys.min():ys.max()+1,xs.min():xs.max()+1]);s=176/max(o.size);o=o.resize((round(o.width*s),round(o.height*s)),Image.LANCZOS)
    C=Image.new('RGBA',(192,192));C.alpha_composite(o,((192-o.width)//2,(192-o.height)//2));C.quantize(192,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(O+k+'.png',optimize=True);print(k,o.size)
for k in('stone','mirror'):
    im=Image.open(S+f'fx_{k}.webp').convert('RGBA');a=np.array(im);a[a[...,3]<6]=0;bad=[j*4+i+1 for j in range(2) for i in range(4) for t in[a[j*384:j*384+384,i*384:i*384+384,3]>40] if t[0].any() or t[-1].any() or t[:,0].any() or t[:,-1].any()]
    Image.fromarray(a).resize((1024,512),Image.LANCZOS).save(O+f'fx2_{k}.webp',quality=90,alpha_quality=95,method=6);print('fx2_'+k,'칸을 넘은 곳',bad or '없음')
