"""v45 돌바람 대륙 그림 오리기 (2027-01-02). python3 dev/tools/art_v45/cut.py <원본 폴더 dev/art_src/v45> <나올 폴더>
   바닥(fl_*)은 가장자리 64칸을 서로 겹쳐 이어 붙여도 티가 안 나게 한다. 이름과 쓰는 곳은 dev/docs/GPT요청_v45_돌바람대륙.md"""
import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."));IN,OUT=sys.argv[1:3]
import cv2,numpy as np
from cutlib import Cut
def wrap(p,m=64): # 끝의 m 칸을 앞의 m 칸에 겹쳐 섞고 잘라 낸다
    for _ in range(2):
        n=len(p);t=np.linspace(0,1,m)[:,None,None];t=t*t*(3-2*t);q=p[:n-m].copy();q[:m]=p[:m]*t+p[n-m:]*(1-t);p=q.transpose(1,0,2)
    return p
c=Cut(IN,OUT,(0x8a,0x74,0xb8))
a=c.load('2_statue');c.B=a[4,4].copy();o=c.uncast(c.alpha(a),.85,4);H,W=a.shape[:2]
for i,k in enumerate(['st_hand','st_pair','st_stones','st_bird']):
    r,q=divmod(i,2);p=o[r*H//2:(r+1)*H//2,q*W//2:(q+1)*W//2];m=p[...,3]>10;y,x=np.where(m);c.save(k,p[y.min():y.max()+1,x.min():x.max()+1]);print(k,x.max()-x.min()+1,y.max()-y.min()+1)
S={'5_market_items':['mk_stall','mk_shelf','mk_shade','mk_wall_l','mk_wall_r','mk_pole','mk_fire','mk_spring','mk_pile'],'6_ranch_items':['rn_fence_l','rn_fence_r','rn_gate','rn_trough','rn_tub','rn_shed','rn_hay','rn_boat','rn_dock'],'7_training_items':['tr_ring','tr_ball','tr_groove','tr_tower','tr_dummy','tr_logs','tr_rack','tr_bench','tr_drum'],'10_trees_a':['t_gr1','t_gr2','t_gr3','t_ju1','t_ju2','t_ju3','t_la1','t_la2','t_la3'],'11_trees_b':['t_co1','t_co2','t_co3','t_hi1','t_hi2','t_hi3','t_dr1','t_dr2','t_dr3'],'12_cliffs':['cl_g1','cl_g2','cl_g3','cl_v1','cl_v2','cl_v3','cl_d1','cl_d2','cl_d3']}
for n,L in S.items():
    c.B=c.load(n)[4,4].copy();print(n);c.items(n,L)
for n,L in(('8_floors_a',['grass','jungle','lake','coast']),('9_floors_b',['high','dry','south','village'])):
    a=c.load(n)
    for i,k in enumerate(L):
        r,q=divmod(i,2);p=a[r*512+3:r*512+509,q*512+3:q*512+509].astype(float)
        e=lambda A,B:np.abs(cv2.blur(A,(9,9))-cv2.blur(B,(9,9))).mean()
        print(k,'이음매(위아래/좌우)',round(e(p[:4],p[-4:]),1),round(e(p[:,:4],p[:,-4:]),1),'속 이웃',round(e(p[200:204],p[196:200]),1),'빛깔',[int(v) for v in p.mean((0,1))[::-1]])
        p=wrap(p);print('  이은 뒤',round(e(p[:4],p[-4:]),1),round(e(p[:,:4],p[:,-4:]),1),p.shape[:2]);cv2.imwrite(f'{OUT}/fl_{k}.png',p.astype(np.uint8))
