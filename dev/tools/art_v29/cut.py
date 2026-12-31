"""바람에서 태어나는 이야기 그림(v29)을 오린다. python3 dev/tools/art_v29/cut.py dev/art_src/v29 <결과 폴더>
바탕은 탁한 보라 #8a74b8. 6번의 반쪽 소식나무는 두 조각이 나란히 그려져 있어 왼쪽(불자리, wl_half2)과 오른쪽(빈 손바닥과 붉은 깃, wl_half)으로 나눈다"""
import os,sys
import cv2
import numpy as np
from scipy import ndimage as nd
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
C=Cut(sys.argv[1],sys.argv[2],(138,116,184))
C.sheet('1_bonui','bonui')
for n,k in(('8_dubol_idle','dubol_idle'),('9_dubol_attack','dubol_attack'),('10_dubol_react','dubol_react'),('11_dubol_play','dubol_play')):C.sheet(n,k)
# 회색 바위와 구름의 그늘이 바탕(보라)과 색 방향이 비슷하다. 얼룩 지우기(spill)를 켜면 바위와 구름에 구멍이 난다. 잎과 잔가지 넷만 켠다
P=['wp_pine','wp_pear','wp_hut','wp_rest','wp_barrel','wp_shoe','wp_trough','wp_twigs','wp_cairn']
C.items('3_pinepass_items',P,spill=14);keep={k:cv2.imread(C.O+k+'.png',-1) for k in('wp_pine','wp_pear','wp_rest','wp_twigs')}
C.items('3_pinepass_items',P)
for k,o in keep.items():C.save(k,o)
C.items('5_cloudcrag_items',['wc_rock','wc_ear','wc_trunk','wc_branch','wc_nest','wc_cloud','wc_steps','wc_steps2','wc_ash'])
C.items('6_story_items',['wl_white','wl_old','wl_half','wl_whole','wl_pouch','wl_bowl','wl_drum','wl_pile','wl_boat'])
o=cv2.imread(C.O+'wl_half.png',-1);l,n=nd.label(o[...,3]>20);z=nd.sum(o[...,3]>20,l,range(1,n+1));b=sorted(np.argsort(z)[-2:]+1,key=lambda i:np.where(l==i)[1].mean())
for i,k in zip(b,('wl_half2','wl_half')):
    m=o.copy();m[~nd.binary_dilation(l==i,iterations=2)]=0;ys,xs=np.where(m[...,3]>0);C.save(k,m[max(0,ys.min()-2):ys.max()+3,max(0,xs.min()-2):xs.max()+3])
