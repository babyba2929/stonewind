"""v56 라키오 그림 정리(2027-01-03): 지우다 남은 흰 바탕만 뺀다. 짐승의 그림은 건드리지 않는다
   python3 -I dev/tools/clean_v56.py <받은 폴더>  → dev/art_src/v56/rakio_<빛깔>_idle|attack|react.webp"""
import sys,os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))
# 몸에 둘러싸여 남은 흰 바탕의 자리(눈과 이빨은 아니다)
HOLE={('blue','idle'):[(637,624)],('yellow','idle'):[(255,233),(250,224)],('yellow','attack'):[(946,679)]}
for p in('brown','blue','red','yellow'):
    for f in('idle','attack','react'):
        a=np.array(Image.open(f'{sys.argv[1]}/{p}/{f}.png').convert('RGBA'));r=a[...,:3].astype(int);al=a[...,3]
        out=nd.binary_dilation(al<12,iterations=2)&(al>0);halo=out&(r.min(2)>135)&(r.max(2)-r.min(2)<34);n=int(halo.sum());al[halo]=0
        m=0;w=(r.min(2)>205)&(r.max(2)-r.min(2)<26)&(al>0);L,k=nd.label(w)
        for x,y in HOLE.get((p,f),[]):
            t=L[y-9:y+10,x-9:x+10];t=t[t>0]
            for q in set(t.tolist()):
                h=L==q;h2=nd.binary_dilation(h)&(r.min(2)>120)&(r.max(2)-r.min(2)<60);al[h|h2]=0;m+=int(h.sum())
        a[al==0]=0;Image.fromarray(a).save(f'{R}/dev/art_src/v56/rakio_{p}_{f}.webp',lossless=True);print(p,f,'가장자리',n,'구멍',m)
