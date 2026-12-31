"""오린 바람에서 태어나는 이야기 그림(v29)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v25/put.py 와 같다
쓰는 법: python3 dev/tools/art_v29/put.py /tmp/sw/cut29 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
사람 bonui: npcs/ai_bonui. 물건(wp_ wc_ wl_): environment/ai_<이름>/main.png. dubol: 두볼 pets/dubol/idle, attack, react 와 play.webp
floors: 바닥 넷을 textures/ai4_*.jpg 에 (솔잎 흙길 needle, 은빛 풀밭 silver, 이끼 바위 moss, 재 깔린 바위 ash). 이때는 <오린 폴더> 대신 원본 폴더를 준다"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
MAN={'bonui':'보늬'}
NM={'wp_pine': '굽은 솔나무', 'wp_twigs': '마른 솔가지 더미', 'wp_cairn': '억새 돌탑', 'wp_trough': '빗물이 고인 돌홈', 'wp_shoe': '신발을 새긴 바위', 'wp_hut': '보늬의 집', 'wp_pear': '배나무', 'wp_rest': '고개 쉼터', 'wp_barrel': '빗물통', 'wc_rock': '평평한 바위', 'wc_cloud': '바위틈의 구름', 'wc_branch': '둥지가 달린 가지', 'wc_trunk': '큰 나무의 밑동', 'wc_steps': '막힌 발판', 'wc_steps2': '치운 발판', 'wc_ear': '귀처럼 생긴 바위', 'wc_ash': '재가 내려앉은 바위', 'wc_nest': '두볼의 둥지', 'wl_white': '흰 깃 소식나무', 'wl_old': '묵은 소식나무', 'wl_half2': '마루의 반쪽', 'wl_half': '붉은 깃 반쪽', 'wl_whole': '맞춘 소식나무', 'wl_pouch': '소식 주머니', 'wl_bowl': '가죽 그릇', 'wl_drum': '답통', 'wl_pile': '소식나무 더미', 'wl_boat': '답을 실은 배'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    if 'gnawed' in id or 'knot2' in id: b=W/2
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'wind','license':LIC});print(id,W,H)
if sys.argv[2:]==['floors']:
    src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v21/put.py'),encoding='utf8').read();i=src.index('def seam');exec(src[i:src.index("if sys.argv[2:]==['floors']")]) # seam, tile 은 art_v21/put.py 의 것
    # 받은 바닥은 지금 마을보다 붉고 세다. 밝기의 무늬만 옅게 남기고 빛깔은 뿌리의 땅에 맞춘 것(t, 파랑·초록·빨강)으로 바꾼다. q 는 원래 빛깔을 남기는 몫
    def soft(a,t,k,q=.25):
        f=a.astype(np.float32);l=f@np.array([.114,.587,.299],np.float32);r=1+(l/l.mean()-1)*k;t=np.array(t,np.float32);m=f.reshape(-1,3).mean(0);return np.clip(t*r[...,None]*(1-q)+(t+(f-m)*k)*q,0,255).astype(np.uint8)
    im=cv2.cvtColor(np.array(Image.open(C+'7_floors.webp').convert('RGB')),cv2.COLOR_RGB2BGR);h=im.shape[0]//2
    for i,(k,g,s) in enumerate([('needle',(96,132,150),.6),('silver',(150,172,160),.5),('moss',(128,142,140),.6),('ash',(112,112,116),.5)]):
        a=soft(tile(im[i//2*h+3:(i//2+1)*h-3,i%2*h+3:(i%2+1)*h-3]),g,s);a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];cv2.imwrite(R+f'textures/ai4_{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,88]);print(k)
    raise SystemExit
if 'dubol' in sys.argv[2:]:
    P='pets/dubol/';os.makedirs(R+P,exist_ok=True)
    for k in('idle','attack','react'): cv2.imwrite(R+P+k+'.png',cv2.imread(C+f'dubol_{k}.png',-1),[cv2.IMWRITE_PNG_COMPRESSION,9])
    Image.open(C+'dubol_play.png').save(R+P+'play.webp','WEBP',quality=90,method=6)
    A=[.5,.91];S8=lambda act,d,f='react':{'file':P+f+'.png','rows':2,'cols':4,'action':act,'directions':d,'cellAnchor':A}
    E.append({'id':'pets/dubol','name':'두볼','sheets':[{'file':P+'idle.png','layout':'dir8','action':'idle','directions':['sw','s','se','e','w','nw','n','ne'],'cellAnchor':A},S8('attack',['se','nw'],'attack'),S8('hit',['se','','','','nw','','','']),S8('death',['','se','se','','','nw','nw','']),S8('victory',['','','','se','','','','nw'])],'flip':False,'source':SRC,'license':LIC});sys.argv.remove('dubol')
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        os.makedirs(R+f'npcs/ai_{k}',exist_ok=True);Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+f'npcs/ai_{k}/fight.webp','WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/ai_{k}',f'npcs/ai_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/ai_{k}',f'environment/ai_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
