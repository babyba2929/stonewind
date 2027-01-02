"""v50 환생한 뒤의 이야기 그림 오리기 (2027-01-02). python3 dev/tools/art_v50/cut.py dev/art_src/v50 <나올 폴더>. 이름과 쓰는 곳은 추가할일.md 0-110
   빛(9번)은 검은 바탕 그대로 오린다: 밝기를 투명도로 바꾼 png. 게임에서는 더하기(lighter)로 그린다. 본보기 8, 12 는 오리지 않는다"""
import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."));IN,OUT=sys.argv[1:3]
import cv2,numpy as np
from cutlib import Cut
def wrap(p,m=64):
    for _ in range(2):
        n=len(p);t=np.linspace(0,1,m)[:,None,None];t=t*t*(3-2*t);q=p[:n-m].copy();q[:m]=p[:m]*t+p[n-m:]*(1-t);p=q.transpose(1,0,2)
    return p
os.makedirs(OUT,exist_ok=True);c=Cut(IN,OUT,(0x8a,0x74,0xb8))
for n,L in {'2_hide_items':['hd_leaf','hd_leaf10','hd_logs','hd_hay','hd_hayfeet','hd_broom','hd_pine','hd_pinetail','hd_tangle'],
 '3_soup_items':['sp_pot','sp_ladles','sp_bowl4','sp_line_l','sp_line_r','sp_hide','sp_meat','sp_root','sp_patch'],
 '4_pillow_items':['pw_roof','pw_roof2','pw_knot','pw_old','pw_torn','pw_piece','pw_four','pw_small','pw_chick'],
 '5_hand_items':['hn_leaf','hn_sticks','hn_vine','hn_wall','hn_wall2','hn_rub','hn_roots','hn_leaves','hn_branch'],
 '6_mushroom_items':['mu_whole','mu_half','mu_burnt','mu_basket1','mu_basket2','mu_swing','mu_ring','mu_pot','mu_nest'],
 '10_bowl_items':['bw_four','bw_empty','bw_three','bw_mat','bw_matroll','bw_bigpot','bw_fireair','bw_earthwater','bw_nose'],
 '11_foot_items':['ft_cake','ft_wood','ft_clay','ft_tail','ft_gourd','ft_stone','ft_chin','ft_shoe','ft_sand']}.items():print(n);c.items(n,L,near=2)
c.sheet('1_ieum','ieum')
def cells(n,C,R,names):
    a=c.load(n);H,W=a.shape[:2];o=c.uncast(c.alpha(a),.85,2);print(n)
    for i,k in enumerate(names):
        r,q=divmod(i,C);p=o[r*H//R:(r+1)*H//R,q*W//C:(q+1)*W//C];m=p[...,3]>10;y,x=np.where(m);b=[t for t,v in(('위',m[0]),('아래',m[-1]),('왼',m[:,0]),('오른',m[:,-1])) if v.sum()>3];p=p[y.min():y.max()+1,x.min():x.max()+1];c.save(k,p);print(' ',k,p.shape[1],p.shape[0],'칸 끝 '+','.join(b) if b else '')
cells('7_tribe_boats',2,2,['bt_fire','bt_wind','bt_earth','bt_water'])
cells('14_gear',4,3,['wep_old','hat_old','arm_old','shoe_old','wep_cloud','hat_cloud','arm_cloud','shoe_cloud','acc_old','acc_cloud','mat_nightstone','mat_cloudfeather'])
a=c.load('9_ground_lights');print('9_ground_lights')
for i,k in enumerate(['lt_foot','lt_feather','lt_water','lt_shell','lt_dawn','lt_eye','lt_ripple','lt_drop','lt_steps']):
    r,q=divmod(i,3);p=a[r*1024//3:(r+1)*1024//3,q*512:(q+1)*512];v=np.clip(p.max(2)-10,0,245)/245;o=np.zeros((*v.shape,4),np.uint8);o[...,:3]=np.clip(p/np.maximum(v,.04)[...,None],0,255);o[...,3]=np.round(v*255);y,x=np.where(o[...,3]>6);o=o[y.min():y.max()+1,x.min():x.max()+1];c.save(k,o);print(' ',k,o.shape[1],o.shape[0])
a=c.load('13_floors')
for i,k in enumerate(['blacksand','nightwater','cloud','wetsand']):
    r,q=divmod(i,2);cv2.imwrite(f'{OUT}/fl_{k}.png',wrap(a[r*512+3:r*512+509,q*512+3:q*512+509].astype(float)).astype(np.uint8))
