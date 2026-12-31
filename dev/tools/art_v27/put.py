"""오린 물의 부족 이야기 그림(v27)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v25/put.py 와 같다
쓰는 법: python3 dev/tools/art_v27/put.py /tmp/sw/cut27 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
사람 yunseul: npcs/wa_yunseul/idle.png 와 fight.webp. 물건(wr_ wm_ ws_): environment/wa_<이름>/main.png. neoul: 너울등 pets/neoul/battle.webp, scene.webp
floors: 바닥 넷을 네 변이 이어지는 무늬로 만들어 textures/wa2_*.jpg 에 (산호 모래 sand, 산호 자갈 rubble, 달빛 물 night, 은빛 모래 silver). 이때는 <오린 폴더> 대신 원본 폴더를 준다"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
MAN={'yunseul':'윤슬'}
NM={'wr_coral': '튼튼한 산호', 'wr_coral2': '무너진 산호', 'wr_black': '속이 빈 산호', 'wr_prop': '받침 기둥', 'wr_fallen': '뽑힌 기둥', 'wr_heap': '뒤엉킨 산호 더미', 'wr_brace': '나무 받침', 'wr_base': '다져 쌓은 자리', 'wr_wreck': '부서진 배', 'wm_rock': '여울 바위', 'wm_weed': '물풀', 'wm_shell': '큰 조개', 'wm_sand': '모래톱', 'wm_drift': '떠밀려 온 나무', 'wm_pool': '웅덩이', 'wm_conch': '소라', 'wm_stones': '바위 더미', 'wm_oar': '부러진 노', 'ws_gate': '막힌 뱃길 문', 'ws_gate2': '열린 뱃길 문', 'ws_board': '빈 나무판', 'ws_salt': '소금 낀 물통', 'ws_water': '맑은 물통', 'ws_boat': '기운 배', 'ws_boat2': '바로 세운 배', 'ws_drum': '큰 북', 'ws_ship': '다른 부족의 배'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    if 'gnawed' in id or 'knot2' in id: b=W/2
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'water','license':LIC});print(id,W,H)
if sys.argv[2:]==['floors']:
    src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v21/put.py'),encoding='utf8').read();i=src.index('def seam');exec(src[i:src.index("if sys.argv[2:]==['floors']")]) # seam, tile 은 art_v21/put.py 의 것
    # 받은 바닥은 지금 마을보다 붉고 세다. 밝기의 무늬만 옅게 남기고 빛깔은 뿌리의 땅에 맞춘 것(t, 파랑·초록·빨강)으로 바꾼다. q 는 원래 빛깔을 남기는 몫
    def soft(a,t,k,q=.25):
        f=a.astype(np.float32);l=f@np.array([.114,.587,.299],np.float32);r=1+(l/l.mean()-1)*k;t=np.array(t,np.float32);m=f.reshape(-1,3).mean(0);return np.clip(t*r[...,None]*(1-q)+(t+(f-m)*k)*q,0,255).astype(np.uint8)
    im=cv2.cvtColor(np.array(Image.open(C+'9_floors.webp').convert('RGB')),cv2.COLOR_RGB2BGR);h=im.shape[0]//2
    for i,(k,g,s) in enumerate([('sand',(190,214,226),.6),('rubble',(150,160,168),.42),('night',(150,112,52),.5),('silver',(170,162,150),.6)]):
        a=soft(tile(im[i//2*h+3:(i//2+1)*h-3,i%2*h+3:(i%2+1)*h-3]),g,s);a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];cv2.imwrite(R+f'textures/wa2_{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,88]);print(k)
    raise SystemExit
if 'neoul' in sys.argv[2:]:
    # 너울등: 여섯 칸 한 장(1536x1024, 칸 512). battle 은 다른 펫처럼 목록에 적고(전투), scene 은 v38_water2.js 가 쓸 때 받는다
    P='pets/neoul/';os.makedirs(R+P,exist_ok=True)
    for k in('battle','scene'): Image.open(C+f'neoul_{k}.png').save(R+P+k+'.webp','WEBP',quality=90,method=6)
    A=[.5,.92];S6=lambda act,*n:{'file':P+'battle.webp','rows':2,'cols':3,'action':act,'directions':['se' if q in n else '' for q in range(6)],'cellAnchor':A}
    E.append({'id':'pets/neoul','name':'너울등','sheets':[S6('idle',0),S6('attack',1,2),S6('hit',3),S6('death',4),S6('victory',5)],'flip':False,'source':SRC,'license':LIC})
    sys.argv.remove('neoul')
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        os.makedirs(R+f'npcs/wa_{k}',exist_ok=True);Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+f'npcs/wa_{k}/fight.webp','WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/wa_{k}',f'npcs/wa_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/wa_{k}',f'environment/wa_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
