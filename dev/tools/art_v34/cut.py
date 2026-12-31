"""물에서 태어나는 이야기 그림(v34)을 오린다. python3 dev/tools/art_v34/cut.py dev/art_src/v34 <결과 폴더>
바탕은 탁한 풀빛 #86a85c"""
import os,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
C=Cut(sys.argv[1],sys.argv[2],(134,168,92))
for n in('1_yeopseom_idle','2_yeopseom_attack','3_yeopseom_react','4_yeopseom_play','5_yeopseom2_idle'):C.sheet(n,n[2:])
C.items('7_sandisles_items',['wi_rock','wi_isle','wi_pool','wi_red','wi_black','wi_dent','wi_cairn','wi_oar','wi_drift'])
C.items('9_shellyard_items',['wy_big','wy_long','wy_clam','wy_line','wy_shard','wy_home','wy_stuck','wy_pile','wy_wave'])
C.items('10_story_items',['wk_mapa','wk_mapb','wk_map','wk_basket','wk_boat','wk_roof','wk_shop','wk_castle','wk_haul'])
C.items('11_treasure_items',['wk_chest','wk_chest2','wk_nose','wk_beard','wk_paw','wk_stone','wk_model','wk_oars','wk_oldshell'])
