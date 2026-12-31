"""물의 부족 이야기 그림(v27)을 오린다. python3 dev/tools/art_v27/cut.py dev/art_src/v27 <결과 폴더>
바탕은 탁한 풀빛 #86a85c. 너울등(2, 3번)은 1536x1024, 가로 3칸 세로 2칸, 칸 512 그대로 둔다"""
import os,sys
import numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from cutlib import Cut
C=Cut(sys.argv[1],sys.argv[2],(134,168,92))
C.sheet('1_yunseul','yunseul',cast=0)
for n,k in(('2_neoul_battle','neoul_battle'),('3_neoul_scene','neoul_scene')):
    o=C.alpha(C.load(n));C.save(k,o);L=[];bad=[]
    for j in range(2):
        for i in range(3):
            c=o[j*512:j*512+512,i*512:i*512+512,3]>40;ys,xs=np.where(c);L.append(f'{(ys.max()+1)/512:.2f}/{xs.max()-xs.min()+1}x{ys.max()-ys.min()+1}')
            if c[0].any() or c[-1].any() or c[:,0].any() or c[:,-1].any():bad.append(j*3+i+1)
    print(k,'물 밑 자리/크기',*L,'· 칸을 넘은 곳',bad or '없음')
C.items('5_brokenreef_items',['wr_coral','wr_coral2','wr_black','wr_prop','wr_fallen','wr_heap','wr_brace','wr_base','wr_wreck'],spill=9)
C.items('7_moonshoal_items',['wm_rock','wm_weed','wm_shell','wm_sand','wm_drift','wm_pool','wm_conch','wm_stones','wm_oar'],spill=9)
C.items('8_story_items',['ws_gate','ws_gate2','ws_board','ws_salt','ws_water','ws_boat','ws_boat2','ws_drum','ws_ship'],cast=0)
