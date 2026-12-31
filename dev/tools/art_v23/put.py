"""오린 바람의 부족 이야기 그림(v23)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v21/put.py 와 같다
쓰는 법: python3 dev/tools/art_v23/put.py /tmp/sw/cut23 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
사람(byeori sandeul): npcs/ai_<이름>/idle.png 와 fight.webp. 물건(ak_ ar_): environment/ai_<이름>/main.png"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
MAN={'byeori':'벼리','sandeul':'산들'}
NM={'ak_fence':'밧줄 울타리','ak_post':'줄 감긴 말뚝','ak_tangle':'줄이 얽힌 바위','ak_gnawed':'갉아 끊어진 줄','ak_hoof':'발굽 자국','ak_rock':'이끼 낀 바위','ak_hole':'막힌 바람구멍','ak_hole2':'열린 바람구멍','ak_knife':'땅에 꽂힌 돌칼','ar_reed':'은백색 억새','ar_pillar':'바위 기둥','ar_rock':'낮은 바위','ar_knot':'할아버지의 매듭','ar_knot2':'끊어진 매듭','ar_rope':'새 밧줄','ar_bag':'바람 주머니','ar_antler':'묵은 뿔','ar_sprout':'어린 억새'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    if 'gnawed' in id or 'knot2' in id: b=W/2
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'wind','license':LIC});print(id,W,H)
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        os.makedirs(R+f'npcs/ai_{k}',exist_ok=True);Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+f'npcs/ai_{k}/fight.webp','WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/ai_{k}',f'npcs/ai_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/ai_{k}',f'environment/ai_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
