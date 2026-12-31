"""바람의 부족 이야기 그림(v23)을 오린다. python3 dev/tools/art_v23/cut.py dev/art_src/v23 <결과 폴더>
바탕은 탁한 분홍 #c98fa6. 구름뿔은 하얀 털에 분홍이 배어 있어 온몸에서 뺀다(near=0)"""
import os,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
C=Cut(sys.argv[1],sys.argv[2],(201,143,166))
C.sheet('1_byeori','byeori');C.sheet('2_sandeul','sandeul')
for n,k in(('8_gureum_idle','gureum_idle'),('9_gureum_walk','gureum_walk'),('10_gureum_attack','gureum_attack'),('11_gureum_react','gureum_react')):C.sheet(n,k,near=0,cast=.95,off=13)
C.items('4_knotvale_items',['ak_fence','ak_tangle','ak_post','ak_gnawed','ak_hoof','ak_rock','ak_hole','ak_hole2','ak_knife'])
C.items('6_skyridge_items',['ar_reed','ar_pillar','ar_rock','ar_knot','ar_knot2','ar_rope','ar_bag','ar_antler','ar_sprout'],near=0)
