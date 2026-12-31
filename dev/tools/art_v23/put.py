"""오린 바람의 부족 이야기 그림(v23)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v21/put.py 와 같다
쓰는 법: python3 dev/tools/art_v23/put.py /tmp/sw/cut23 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
사람(byeori sandeul): npcs/ai_<이름>/idle.png 와 fight.webp. 물건(ak_ ar_): environment/ai_<이름>/main.png
gureum: 구름뿔. pets/gureum/idle·attack·react.png (pets/bulme 와 같은 짜임, 발 자리 0.91)와 걷는 여덟 칸 pets/gureum/walk.webp (목록에 적지 않고 v38_wind2.js 가 하늘등에서만 받는다. 고개 숙인 두 칸은 react 에서 옮겨 둘째 장 nose.webp)
floors: 바닥 넷을 네 변이 이어지는 무늬로 만들어 textures/ai3_*.jpg 에 (이끼 바위 moss, 다져진 흙 earth, 은백색 풀 reed, 잔돌 흙 grit). 이때는 <오린 폴더> 대신 원본 폴더를 준다"""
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
if sys.argv[2:]==['floors']:
    src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v21/put.py'),encoding='utf8').read();i=src.index('def seam');exec(src[i:src.index("if sys.argv[2:]==['floors']")]) # seam, tile 은 art_v21/put.py 의 것
    soft=lambda a,g,k:(lambda f,m:np.clip((m+(f-m)*k)*np.array(g,np.float32),0,255).astype(np.uint8))(a.astype(np.float32),a.astype(np.float32).reshape(-1,3).mean(0))
    im=cv2.cvtColor(np.array(Image.open(C+'7_floors.webp').convert('RGB')),cv2.COLOR_RGB2BGR);h=im.shape[0]//2
    for i,(k,g,s) in enumerate([('moss',(.98,.95,.95),.72),('earth',(.95,.95,.95),.85),('reed',(1.0,.99,.98),.42),('grit',(.97,.97,.97),.8)]):
        a=soft(tile(im[i//2*h+3:(i//2+1)*h-3,i%2*h+3:(i%2+1)*h-3]),g,s);a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];cv2.imwrite(R+f'textures/ai3_{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,88]);print(k)
    raise SystemExit
if 'gureum' in sys.argv[2:]:
    P='pets/gureum/';os.makedirs(R+P,exist_ok=True)
    for k in('idle','attack','react'): cv2.imwrite(R+P+k+'.png',cv2.imread(C+f'gureum_{k}.png',-1),[cv2.IMWRITE_PNG_COMPRESSION,9])
    Image.open(C+'gureum_walk.png').save(R+P+'walk.webp','WEBP',quality=90,method=6);Image.open(C+'gureum_react.png').crop((1152,0,1536,768)).save(R+P+'nose.webp','WEBP',quality=90,method=6)
    A=[.5,.91];S8=lambda act,d,f='react':{'file':P+f+'.png','rows':2,'cols':4,'action':act,'directions':d,'cellAnchor':A}
    E.append({'id':'pets/gureum','name':'구름뿔','sheets':[{'file':P+'idle.png','layout':'dir8','action':'idle','directions':['sw','s','se','e','w','nw','n','ne'],'cellAnchor':A},S8('attack',['se','nw'],'attack'),S8('hit',['se','','','','nw','','','']),S8('death',['','se','se','','','nw','nw','']),S8('victory',['','','','se','','','','nw'])],'flip':False,'source':SRC,'license':LIC});sys.argv.remove('gureum')
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        os.makedirs(R+f'npcs/ai_{k}',exist_ok=True);Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+f'npcs/ai_{k}/fight.webp','WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/ai_{k}',f'npcs/ai_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/ai_{k}',f'environment/ai_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
