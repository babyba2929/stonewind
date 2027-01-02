"""v47 눈 대륙과 부활 반지 그림 오리기 (2027-01-02). python3 dev/tools/art_v47/cut.py dev/art_src/v47 <나올 폴더>. 이름은 추가할일.md 0-86
   바탕이 자홍이라 붉은 열매와 색이 비슷하다. 바탕빛 빼기(uncast)는 가장자리 두 칸에만 한다"""
import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."));IN,OUT=sys.argv[1:3]
import cv2,numpy as np
from cutlib import Cut
def wrap(p,m=64):
    for _ in range(2):
        n=len(p);t=np.linspace(0,1,m)[:,None,None];t=t*t*(3-2*t);q=p[:n-m].copy();q[:m]=p[:m]*t+p[n-m:]*(1-t);p=q.transpose(1,0,2)
    return p
c=Cut(IN,OUT,(0xb0,0x40,0x7a));a=c.load('1_ring_revive');o=c.uncast(c.alpha(a),.85,2);m=o[...,3]>10;y,x=np.where(m);r=o[y.min():y.max()+1,x.min():x.max()+1];c.save('ring_revive',r);print('반지',r.shape[:2])
for n,L in {'5_morak_items':['mo_cabin','mo_tent','mo_rack','mo_pool','mo_wood','mo_sled','mo_cairn','mo_gate','mo_torch'],'8_trees_a':['sn_tree1','sn_tree2','sn_grass','pi_tree1','pi_tree2','pi_log','il_tree','il_reed','il_wave'],'9_trees_b':['sv_tree','sv_fern','sv_rock','gl_spike','gl_leaf','gl_rock','au_tree','au_rock','au_flower'],'10_cliffs':['cs_1','cs_2','cs_3','ci_1','ci_2','ci_3','ch_1','ch_2','ch_3'],'11_snow_items':['sd_terrace','sd_geyser','sd_brook','sd_ribs','sd_marker','sd_hole','sd_drift','sd_stump','sd_tracks']}.items():print(n);c.items(n,L,near=2)
for n,L in(('6_floors_a',['snow','pine','icelake','steam']),('7_floors_b',['glacier','aurora','morak','path'])):
    a=c.load(n)
    for i,k in enumerate(L):
        r,q=divmod(i,2);cv2.imwrite(f'{OUT}/fl_{k}.png',wrap(a[r*512+3:r*512+509,q*512+3:q*512+509].astype(float)).astype(np.uint8))
