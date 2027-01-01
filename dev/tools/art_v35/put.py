"""오린 불 손님 그림(v35)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v34/put.py 와 같다
쓰는 법: python3 dev/tools/art_v35/put.py /tmp/sw/cut35 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
물건(fg_): environment/fr_<이름>/main.png. moru, botari: 싸우는 모습 npcs/fr_<이름>/fight.webp. deongsil: 덩실이 pets/deongsil/idle, attack, react 와 play.webp(우스운 여덟 모습), stand.webp(여덟 방향)
floors: 바닥 넷을 textures/fr3_*.jpg 에 (굳은 용암 lava, 모래 덮인 용암 sand, 따뜻한 진흙 mud, 붉은 잎이 깔린 흙 leaf). 이때는 <오린 폴더> 대신 원본 폴더를 준다"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
NM={'fg_vent': '김이 오르는 샘', 'fg_rock': '굳은 용암 바위', 'fg_post': '끈을 건 기둥', 'fg_mat': '가죽 방석', 'fg_mud': '손바닥이 찍힌 진흙판', 'fg_sand': '모래가 막힌 돌틈', 'fg_pile': '길을 막은 짐', 'fg_slab': '발자국이 새겨진 돌판', 'fg_fire': '불이 핀 화덕', 'fg_ember': '숯이 익은 화덕', 'fg_prize': '상으로 걸린 숯', 'fg_pot2': '빈 불씨 그릇', 'fg_pot': '불씨가 든 그릇', 'fg_boat': '그릇을 묶은 배', 'fg_bowl': '온이의 밥그릇', 'fg_rice': '잎에 싼 밥', 'fg_water': '덩실이의 물그릇', 'fg_sack': '보따리의 큰 자루'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    if 'post' in id or 'boat' in id or 'pot2' in id: b=W/2
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'fire','license':LIC});print(id,W,H)
if sys.argv[2:]==['floors']:
    src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v21/put.py'),encoding='utf8').read();i=src.index('def seam');exec(src[i:src.index("if sys.argv[2:]==['floors']")]) # seam, tile 은 art_v21/put.py 의 것
    # 밝기의 무늬만 옅게 남기고 빛깔은 불의 땅에 맞춘 것(t, 파랑·초록·빨강)으로 바꾼다. q 는 원래 빛깔을 남기는 몫
    def soft(a,t,k,q=.25):
        f=a.astype(np.float32);l=f@np.array([.114,.587,.299],np.float32);r=1+(l/l.mean()-1)*k;t=np.array(t,np.float32);m=f.reshape(-1,3).mean(0);return np.clip(t*r[...,None]*(1-q)+(t+(f-m)*k)*q,0,255).astype(np.uint8)
    im=cv2.cvtColor(np.array(Image.open(C+'10_floors.webp').convert('RGB')),cv2.COLOR_RGB2BGR);h=im.shape[0]//2
    for i,(k,g,s) in enumerate([('lava',(88,80,98),.6),('sand',(112,136,158),.55),('mud',(84,112,150),.55),('leaf',(76,82,124),.6)]):
        q=im[i//2*h+3:(i//2+1)*h-3,i%2*h+3:(i%2+1)*h-3]
        a=soft(tile(q),g,s,.3);a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];cv2.imwrite(R+f'textures/fr3_{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,88]);print(k)
    raise SystemExit
if 'deongsil' in sys.argv[2:]:
    P='pets/deongsil/';os.makedirs(R+P,exist_ok=True)
    for k in('idle','attack','react'): cv2.imwrite(R+P+k+'.png',cv2.imread(C+f'deongsil_{k}.png',-1),[cv2.IMWRITE_PNG_COMPRESSION,9])
    for k,o in(('deongsil_play','play'),('deongsil_idle','stand')): Image.open(C+k+'.png').save(R+P+o+'.webp','WEBP',quality=90,method=6)
    A=[.5,.91];S8=lambda act,d,f='react':{'file':P+f+'.png','rows':2,'cols':4,'action':act,'directions':d,'cellAnchor':A}
    # 지면 배에 걸려 주저앉는다(반응의 셋째 장)
    E.append({'id':'pets/deongsil','name':'덩실이','sheets':[{'file':P+'idle.png','layout':'dir8','action':'idle','directions':['sw','s','se','e','w','nw','n','ne'],'cellAnchor':A},S8('attack',['se','nw'],'attack'),S8('hit',['se','','','','nw','','','']),S8('death',['','','se','','','','nw','']),S8('victory',['','','','se','','','','nw'])],'flip':False,'source':SRC,'license':LIC});sys.argv.remove('deongsil')
for k in('moru','botari'):
    if k in sys.argv[2:]: os.makedirs(R+f'npcs/fr_{k}',exist_ok=True);Image.open(C+k+'.png').save(R+f'npcs/fr_{k}/fight.webp','WEBP',quality=92,method=6);sys.argv.remove(k)
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    one(a,f'environment/fr_{k}',f'environment/fr_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
