"""오린 물에서 태어나는 이야기 그림(v34)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v33/put.py 와 같다
쓰는 법: python3 dev/tools/art_v34/put.py /tmp/sw/cut34 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
물건(wi_ wy_ wk_): environment/wa_<이름>/main.png. yeopseom: 옆섬이 pets/yeopseom/idle, attack, react 와 play.webp(우스운 여덟 모습), old.webp(헌 집의 여덟 방향), new.webp(새 집의 여덟 방향)
floors: 바닥 넷을 textures/wa3_*.jpg 에 (마른 하얀 모래 white, 물결 모래 wave, 옥빛 물 jade, 조개 섞인 모래 shell). 이때는 <오린 폴더> 대신 원본 폴더를 준다"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
MAN={}
NM={'wi_rock': '젖은 바위', 'wi_isle': '작은 모래섬', 'wi_pool': '물웅덩이', 'wi_red': '갈라진 붉은 돌', 'wi_black': '흰 줄이 있는 검은 돌', 'wi_dent': '둥글게 눌린 모래', 'wi_cairn': '돌을 쌓은 표시', 'wi_oar': '꽂아 둔 노', 'wi_drift': '밀려온 나뭇가지', 'wy_big': '빈 소라 집', 'wy_long': '뿔소라', 'wy_clam': '벌어진 조개', 'wy_line': '흰 줄이 감긴 소라', 'wy_shard': '깨진 조각', 'wy_home': '잎 발을 드리운 소라', 'wy_stuck': '거꾸로 꽂힌 소라', 'wy_pile': '소라 더미', 'wy_wave': '물결 모래', 'wk_mapa': '반쪽 지도', 'wk_mapb': '나머지 반쪽 지도', 'wk_map': '맞춘 지도', 'wk_basket': '거꾸로 놓인 바구니', 'wk_boat': '거꾸로 놓인 배', 'wk_roof': '뒤집힌 잎지붕', 'wk_shop': '조개 가게', 'wk_castle': '커진 모래집', 'wk_haul': '굴림받침에 실은 소라', 'wk_chest': '묻힌 궤', 'wk_chest2': '열린 궤', 'wk_nose': '나무 얼굴', 'wk_beard': '가짜 수염', 'wk_paw': '어린 발도장', 'wk_stone': '물길을 새긴 돌', 'wk_model': '깎다 만 배', 'wk_oars': '가죽을 감은 노 둘', 'wk_oldshell': '벗어 놓은 헌 집'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    if 'stuck' in id or 'oar' in id or 'roof' in id or 'beard' in id: b=W/2
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'water','license':LIC});print(id,W,H)
if sys.argv[2:]==['floors']:
    src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v21/put.py'),encoding='utf8').read();i=src.index('def seam');exec(src[i:src.index("if sys.argv[2:]==['floors']")]) # seam, tile 은 art_v21/put.py 의 것
    # 밝기의 무늬만 옅게 남기고 빛깔은 물의 땅에 맞춘 것(t, 파랑·초록·빨강)으로 바꾼다. q 는 원래 빛깔을 남기는 몫
    def soft(a,t,k,q=.25):
        f=a.astype(np.float32);l=f@np.array([.114,.587,.299],np.float32);r=1+(l/l.mean()-1)*k;t=np.array(t,np.float32);m=f.reshape(-1,3).mean(0);return np.clip(t*r[...,None]*(1-q)+(t+(f-m)*k)*q,0,255).astype(np.uint8)
    def flat(a): # 아래쪽이 밝은 옥빛 물: 줄마다의 밝기를 고르게 한다
        f=a.astype(np.float32);r=f.mean((1,2));y=np.arange(len(r));p=np.polyval(np.polyfit(y,r,3),y);c=f.reshape(-1,3).mean(0);cy=np.stack([np.polyval(np.polyfit(y,f[...,i].mean(1),3),y) for i in range(3)],1);return np.clip(f*(c/cy)[:,None,:],0,255).astype(np.uint8)
    im=cv2.cvtColor(np.array(Image.open(C+'12_floors.webp').convert('RGB')),cv2.COLOR_RGB2BGR);h=im.shape[0]//2
    for i,(k,g,s) in enumerate([('white',(200,222,240),.7),('wave',(178,206,234),.5),('jade',(190,196,84),.55),('shell',(190,214,238),.6)]):
        q=im[i//2*h+3:(i//2+1)*h-3,i%2*h+3:(i%2+1)*h-3]
        if k=='jade': q=flat(q)
        a=soft(tile(q),g,s,.3);a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];cv2.imwrite(R+f'textures/wa3_{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,88]);print(k)
    raise SystemExit
if 'yeopseom' in sys.argv[2:]:
    P='pets/yeopseom/';os.makedirs(R+P,exist_ok=True)
    for k in('idle','attack','react'): cv2.imwrite(R+P+k+'.png',cv2.imread(C+f'yeopseom_{k}.png',-1),[cv2.IMWRITE_PNG_COMPRESSION,9])
    for k,o in(('yeopseom_play','play'),('yeopseom_idle','old'),('yeopseom2_idle','new')): Image.open(C+k+'.png').save(R+P+o+'.webp','WEBP',quality=90,method=6)
    A=[.5,.91];S8=lambda act,d,f='react':{'file':P+f+'.png','rows':2,'cols':4,'action':act,'directions':d,'cellAnchor':A}
    # 지면 쓰러지지 않고 집게를 내린다(반응의 셋째 장)
    E.append({'id':'pets/yeopseom','name':'옆섬이','sheets':[{'file':P+'idle.png','layout':'dir8','action':'idle','directions':['sw','s','se','e','w','nw','n','ne'],'cellAnchor':A},S8('attack',['se','nw'],'attack'),S8('hit',['se','','','','nw','','','']),S8('death',['','','se','','','','nw','']),S8('victory',['','','','se','','','','nw'])],'flip':False,'source':SRC,'license':LIC});sys.argv.remove('yeopseom')
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        os.makedirs(R+f'npcs/wa_{k}',exist_ok=True);Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+f'npcs/wa_{k}/fight.webp','WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/wa_{k}',f'npcs/wa_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/wa_{k}',f'environment/wa_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
