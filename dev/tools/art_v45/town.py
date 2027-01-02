"""v45 마을 물건(시장 mk_*, 목장 rn_*, 수련장 tr_*)을 게임에 넣는다 (2027-01-02, 할 일 0-64). python3 dev/tools/art_v45/town.py <cut.py 가 낸 폴더>
   물건은 ext/buildings/<이름>/main.png 와 resource-pack.json, 바닥에 까는 둘(tr_ring, tr_groove)은 ext/textures/w5i_*.png. 그다음 bake_ext.js"""
import sys,os,json,cv2,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));IN=sys.argv[1]
import importlib.util as iu
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'land.py'),encoding='utf8').read();g={'np':np,'nd':__import__('scipy.ndimage',fromlist=['x']),'B':np.array([138,116,184],float)}
exec(src[src.index('def clean'):src.index('def anchor')],g);clean=g['clean'] # 잎 사이의 바탕빛 지우기는 land.py 와 같다
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));P=f'{R}/ext/resource-pack.json';RAW=open(P,encoding='utf8').read();J=json.loads(RAW);RS=J['resources'];at={r['id']:i for i,r in enumerate(RS)}
L=[f'mk_{k}' for k in 'stall shelf shade pole pile fire spring wall_l wall_r'.split()]+[f'rn_{k}' for k in 'fence_l fence_r gate shed trough tub hay dock boat'.split()]+[f'tr_{k}' for k in 'ball tower dummy logs rack bench drum'.split()]
for k in L:
    a,n=clean(cv2.imread(f'{IN}/{k}.png',-1));D=f'{R}/ext/buildings/{k}';os.makedirs(D,exist_ok=True);cv2.imwrite(f'{D}/main.png',a)
    o=dict(id=f'buildings/{k}',sheets=[dict(file=f'buildings/{k}/main.png',rows=1,cols=1,action='idle',directions=['sw'],cellAnchor=[.5,1])],source='돌바람 부족용 ChatGPT 생성 (2027-01-02, v45)',license='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요',lazy=True,shadow=False)
    if o['id'] in at:RS[at[o['id']]]=o
    else:RS.append(o)
    print(k,a.shape[1],a.shape[0],'지운 바탕',n)
tx=json.dumps(J,ensure_ascii=False)+RAW[len(RAW.rstrip()):];open(P,'w',encoding='utf8').write(tx)
for k in('ring','groove'):a,n=clean(cv2.imread(f'{IN}/tr_{k}.png',-1));cv2.imwrite(f'{R}/ext/textures/w5i_{k}.png',a);print('바닥',k,a.shape)
