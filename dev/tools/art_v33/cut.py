"""땅에서 태어나는 이야기 그림(v33)을 오린다. python3 dev/tools/art_v33/cut.py dev/art_src/v33 <결과 폴더>
바탕은 탁한 보라 #8a74b8. 회색 바위의 그늘이 바탕과 비슷하니 얼룩 지우기(spill)는 꼭 필요한 셋만 켠다(v29 에서 바위에 구멍이 났다)
9번의 잠자리 터는 큰 것과 작은 것이 나란히 그려져 있어 둘로 나눈다(eh_nest, eh_nest2)"""
import os,sys
import cv2
import numpy as np
from scipy import ndimage as nd
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
C=Cut(sys.argv[1],sys.argv[2],(138,116,184))
for n in('1_hanjum1','2_hanjum2','3_hanjum2_play','4_hanjum_idle','5_hanjum_attack','6_hanjum_react','7_hanjum_play'):C.sheet(n,n[2:])
# 널 틈과 잔뿌리 사이에 바탕빛이 남는 셋만 얼룩을 지운다
B=['eh_rock','eh_pipe','eh_fall','eh_step','eh_nest','eh_mud','eh_pool','eh_roots','eh_pillar']
C.items('9_bandcliff_items',B,spill=16);keep={k:cv2.imread(C.O+k+'.png',-1) for k in('eh_fall','eh_step','eh_roots')}
C.items('9_bandcliff_items',B)
for k,o in keep.items():C.save(k,o)
C.items('11_glowforest_items',['eg_big','eg_small','eg_root','eg_scratch','eg_spike','eg_dish','eg_fan','eg_ditch','eg_heap'])
C.items('12_story_items',['ek_cone','ek_basket','ek_dish','ek_board','ek_board2','ek_bed','ek_knot','ek_rake','ek_ash'])
o=cv2.imread(C.O+'eh_nest.png',-1);l,n=nd.label(o[...,3]>20);z=nd.sum(o[...,3]>20,l,range(1,n+1));b=sorted(np.argsort(z)[-2:]+1,key=lambda i:np.where(l==i)[1].mean());print('잠자리 터 조각',n,[int(z[i-1]) for i in b])
for i,k in zip(b,('eh_nest','eh_nest2')):
    m=o.copy();m[~nd.binary_dilation(l==i,iterations=2)]=0;ys,xs=np.where(m[...,3]>0);C.save(k,m[max(0,ys.min()-2):ys.max()+3,max(0,xs.min()-2):xs.max()+3])
