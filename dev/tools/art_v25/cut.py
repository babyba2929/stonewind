"""땅의 부족 이야기 그림(v25)을 오린다. python3 dev/tools/art_v25/cut.py dev/art_src/v25 <결과 폴더>
바탕은 탁한 보라 #8a74b8"""
import os,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
C=Cut(sys.argv[1],sys.argv[2],(138,116,184))
C.sheet('1_dodam','dodam')
for n,k in(('8_dwijip_idle','dwijip_idle'),('9_dwijip_attack','dwijip_attack'),('10_dwijip_react','dwijip_react'),('11_dwijip_play','dwijip_play')):C.sheet(n,k)
C.items('2_seed_items',['es_store','es_basket','es_mark','es_prop','es_prop2','es_planks','es_first','es_sprout','es_young'],spill=14)
C.items('4_loamfield_items',['el_mound','el_paw','el_pool','el_roots','el_scratch','el_heap','el_channel','el_bed','el_dry'])
C.items('6_sunbough_items',['eb_leaf','eb_branch','eb_nest','eb_stump','eb_stump2','eb_tied','eb_acorn','eb_shelf','eb_step'],spill=14)
# 잎 끝에 바탕과 섞인 얼룩이 조금 더 남는 셋. 노랑·초록·갈색뿐인 그림이라 파랑이 초록보다 진한 곳은 모두 얼룩이다
import cv2,numpy as np
from scipy import ndimage as nd
for k in('eb_leaf','es_young','eb_acorn'):
    p=C.O+k+'.png';o=cv2.imread(p,-1);b,g,r=[o[...,i].astype(int) for i in range(3)];m=(b>g-12)&(o[...,3]>0)&(b+g+r>210);m=nd.binary_opening(m,iterations=1)|((b>g+6)&(b+g+r>210));o[nd.binary_dilation(m,iterations=1)&(b>g-30)]=0
    l,n=nd.label(o[...,3]>0);z=nd.sum(o[...,3]>0,l,range(1,n+1));o[np.isin(l,[i+1 for i,q in enumerate(z) if q<60])]=0;C.save(k,o)
