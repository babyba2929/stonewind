"""오린 불의 부족 이야기 그림(v21)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다(쓰는 할 일에서 그 그림만).
쓰는 법: python3 dev/tools/art_v21/put.py <오린 폴더> <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
사람(garam_m garam maru_m maru oni): 첫 칸은 지도에 서 있는 그림 npcs/fr_<이름>/idle.png, 여덟 칸 모두는 전투에 쓰는 npcs/fr_<이름>/fight.webp (384 칸, 발 자리 0.85. 목록에 적지 않고 v38_fire2.js 가 싸울 때만 받는다)
물건(fw_ fs_ fv_): environment/fr_<이름>/main.png"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
MAN={'garam_m':'재 가면 가람','garam':'가람','maru_m':'재 가면 대장','maru':'마루','oni':'길 떠나는 온이'}
NM={'fw_tree':'재 쓴 나무','fw_sapling':'재 쓴 어린 나무','fw_redtree':'재를 턴 붉은 나무','fw_bush':'재 쓴 덤불','fw_rock':'숯잎숲 바위','fw_log':'쓰러진 큰 나무','fw_den':'짐승들이 자는 굴','fw_sack':'재 자루','fw_bowl':'온기를 담는 돌그릇',
 'fs_pool':'작은 샘','fs_cold':'식은 샘','fs_big':'큰 샘','fs_crust':'온천 돌','fs_bridge':'돌다리','fs_vent':'김 나는 틈','fs_reed':'온천 갈대','fs_cairn':'온천 돌무더기','fs_stones':'징검돌',
 'fv_step':'용암 징검돌','fv_shade':'가죽 그늘막','fv_heap':'오래된 돌무더기','fv_claw':'발톱 자국 벽','fv_altar':'불씨를 올리는 돌','fv_channel':'끊어진 돌 물길','fv_mural':'온전한 벽화','fv_mural2':'긁힌 벽화','fv_chime':'뼈 풍경'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'fire','license':LIC});print(id,W,H)
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+(os.makedirs(R+f'npcs/fr_{k}',exist_ok=True) or f'npcs/fr_{k}/fight.webp'),'WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/fr_{k}',f'npcs/fr_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/fr_{k}',f'environment/fr_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
