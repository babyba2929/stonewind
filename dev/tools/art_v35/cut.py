"""불에 손님으로 가는 이야기 그림(v35)을 오린다. python3 dev/tools/art_v35/cut.py dev/art_src/v35 <결과 폴더>
바탕은 탁한 청록 #6fb0a0"""
import os,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
C=Cut(sys.argv[1],sys.argv[2],(111,176,160))
for n in('1_moru','2_botari','3_deongsil_idle','4_deongsil_attack','5_deongsil_react','6_deongsil_play'):C.sheet(n,n[2:])
C.items('8_steamring_items',['fg_vent','fg_fire','fg_ember','fg_mat','fg_post','fg_sand','fg_rock','fg_mud','fg_slab'])
C.items('9_story_items',['fg_prize','fg_pot','fg_pot2','fg_bowl','fg_water','fg_rice','fg_sack','fg_pile','fg_boat'])
# 김이 오르는 샘: 물빛과 김의 그늘이 바탕(청록)과 비슷해 구멍이 나고 색이 튄다. 바깥에서 이어진 바탕만 지우고 안쪽은 원본 그대로 둔다
import cv2
import numpy as np
from scipy import ndimage as nd
a=cv2.imread(os.path.join(sys.argv[1],'8_steamring_items.webp'))[:341,:512].astype(int);near=np.abs(a-np.array([160,176,111])).max(2)<=14
l,n=nd.label(near);b=np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]);out=np.isin(l,b[b>0]);m=~out;l,n=nd.label(m);z=nd.sum(m,l,range(1,n+1));m=l==np.argmax(z)+1;m=nd.binary_fill_holes(m)
g=nd.binary_dilation(m&(np.abs(a-np.array([160,176,111])).max(2)<=26)&nd.binary_erosion(m,iterations=4),iterations=1).astype(np.uint8);a=cv2.inpaint(a.astype(np.uint8),g,3,cv2.INPAINT_TELEA).astype(int)  # 김 밑에 비친 바탕을 둘레의 물빛으로 메운다
o=np.zeros((*m.shape,4),np.uint8);o[...,:3]=a;o[...,3]=m*255
e=m&~nd.binary_erosion(m,iterations=2);d=np.abs(a-np.array([160,176,111])).max(2);o[e&(d<40)]=0  # 가장자리에 밴 바탕빛
ys,xs=np.where(o[...,3]>0);C.save('fg_vent',o[ys.min():ys.max()+1,xs.min():xs.max()+1])
