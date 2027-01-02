"""v46 돌바람 이야기 그림 오리기 (2027-01-02). python3 dev/tools/art_v46/cut.py dev/art_src/v46 <나올 폴더>. 이름은 dev/docs/GPT요청_v46_돌바람이야기그림.md"""
import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."));IN,OUT=sys.argv[1:3]
import cv2,numpy as np
from cutlib import Cut
def wrap(p,m=64):
    for _ in range(2):
        n=len(p);t=np.linspace(0,1,m)[:,None,None];t=t*t*(3-2*t);q=p[:n-m].copy();q[:m]=p[:m]*t+p[n-m:]*(1-t);p=q.transpose(1,0,2)
    return p
c=Cut(IN,OUT,(0x8a,0x74,0xb8))
for n,k in(('1_nageuni','nageuni'),('2_eoksae','eoksae'),('12_mudsloth','mudsloth')):c.sheet(n,k)
def cells(n,C,R,names):
    a=c.load(n);H,W=a.shape[:2];o=c.uncast(c.alpha(a),.85,4)
    for i,k in enumerate(names):
        r,q=divmod(i,C);p=o[r*H//R:(r+1)*H//R,q*W//C:(q+1)*W//C];m=p[...,3]>10;y,x=np.where(m);b=[t for t,v in(('위',m[0]),('아래',m[-1]),('왼',m[:,0]),('오른',m[:,-1])) if v.sum()>3];p=p[y.min():y.max()+1,x.min():x.max()+1];c.save(k,p);print(' ',k,p.shape[1],p.shape[0],'칸 끝 '+','.join(b) if b else '')
cells('11_ingeol',3,2,['ig_reach','ig_chin','ig_sniff','ig_pull','ig_sleep','ig_give'])
cells('13_breathing_rock',3,1,['br_rock','br_eye','br_up'])
for n,L in {'5_village_items':['vt_house_ash','vt_house','vt_tree_ash','vt_tree','vt_hearth_cold','vt_hearth_warm','vt_ash','vt_ditch_dry','vt_ditch'],'7_valley_items':['da_gate','da_wall_l','da_wall_r','da_step','da_ledge','da_foot','da_path','da_loot','da_moon'],'9_yard_items':['oy_door','oy_door_open','oy_mural','oy_pillar','oy_lit','oy_dark','oy_hand','oy_paw','oy_blocked'],'14_small_items':['it_stone','it_honey','it_tag','it_root','it_leaf','it_pillow','it_jar','it_mud','it_bait']}.items():print(n);c.items(n,L)
a=c.load('10_floors')
for i,k in enumerate(['ash','sprout','valley','yard']):
    r,q=divmod(i,2);cv2.imwrite(f'{OUT}/fl_{k}.png',wrap(a[r*512+3:r*512+509,q*512+3:q*512+509].astype(float)).astype(np.uint8))
