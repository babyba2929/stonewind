"""오린 땅의 부족 이야기 그림(v25)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v23/put.py 와 같다
쓰는 법: python3 dev/tools/art_v25/put.py /tmp/sw/cut25 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
사람 dodam: npcs/ea_dodam/idle.png 와 fight.webp. 물건(es_ el_ eb_): environment/ea_<이름>/main.png
dwijip: 뒤집이. pets/dwijip/idle·attack·react.png (발 자리 0.91)와 우스운 여덟 모습 pets/dwijip/play.webp (목록에 적지 않고 v38_earth2.js 가 쓸 때 받는다)
floors: 바닥 넷을 네 변이 이어지는 무늬로 만들어 textures/ea2_*.jpg 에 (갈라진 흙 dry, 부드러운 흙 loam, 나무껍질 bark, 금빛 잎 gold). 이때는 <오린 폴더> 대신 원본 폴더를 준다"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
MAN={'dodam':'도담'}
NM={'es_store':'씨앗 곳간','es_basket':'씨앗 바구니','es_mark':'붉은 표시','es_prop':'기운 받침대','es_prop2':'고친 받침대','es_planks':'무너진 발판','es_first':'첫 씨앗','es_sprout':'싹','es_young':'어린 나무','el_mound':'흙더미','el_paw':'커다란 앞발 자국','el_pool':'웅덩이','el_roots':'마른 뿌리 더미','el_scratch':'등긁개 바위','el_heap':'막힌 물길','el_channel':'흐르는 물길','el_bed':'고른 밭','el_dry':'갈라진 흙','eb_leaf':'잎 뭉치','eb_branch':'곁가지','eb_nest':'둥지','eb_acorn':'도토리 가지','eb_shelf':'나무 버섯','eb_step':'작은 발판','eb_stump':'내릴 가지의 밑동','eb_stump2':'벤 밑동','eb_tied':'밧줄로 받친 가지'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    if 'gnawed' in id or 'knot2' in id: b=W/2
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'earth','license':LIC});print(id,W,H)
if sys.argv[2:]==['floors']:
    src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v21/put.py'),encoding='utf8').read();i=src.index('def seam');exec(src[i:src.index("if sys.argv[2:]==['floors']")]) # seam, tile 은 art_v21/put.py 의 것
    # 받은 바닥은 지금 마을보다 붉고 세다. 밝기의 무늬만 옅게 남기고 빛깔은 뿌리의 땅에 맞춘 것(t, 파랑·초록·빨강)으로 바꾼다. q 는 원래 빛깔을 남기는 몫
    def soft(a,t,k,q=.25):
        f=a.astype(np.float32);l=f@np.array([.114,.587,.299],np.float32);r=1+(l/l.mean()-1)*k;t=np.array(t,np.float32);m=f.reshape(-1,3).mean(0);return np.clip(t*r[...,None]*(1-q)+(t+(f-m)*k)*q,0,255).astype(np.uint8)
    im=cv2.cvtColor(np.array(Image.open(C+'7_floors.webp').convert('RGB')),cv2.COLOR_RGB2BGR);h=im.shape[0]//2
    for i,(k,g,s) in enumerate([('dry',(104,150,190),.62),('loam',(62,94,128),.75),('bark',(84,122,158),.6),('gold',(92,176,212),.55)]):
        a=soft(tile(im[i//2*h+3:(i//2+1)*h-3,i%2*h+3:(i%2+1)*h-3]),g,s);a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];cv2.imwrite(R+f'textures/ea2_{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,88]);print(k)
    raise SystemExit
if 'dwijip' in sys.argv[2:]:
    P='pets/dwijip/';os.makedirs(R+P,exist_ok=True)
    for k in('idle','attack','react'): cv2.imwrite(R+P+k+'.png',cv2.imread(C+f'dwijip_{k}.png',-1),[cv2.IMWRITE_PNG_COMPRESSION,9])
    Image.open(C+'dwijip_play.png').save(R+P+'play.webp','WEBP',quality=90,method=6)
    A=[.5,.91];S8=lambda act,d,f='react':{'file':P+f+'.png','rows':2,'cols':4,'action':act,'directions':d,'cellAnchor':A}
    E.append({'id':'pets/dwijip','name':'뒤집이','sheets':[{'file':P+'idle.png','layout':'dir8','action':'idle','directions':['sw','s','se','e','w','nw','n','ne'],'cellAnchor':A},S8('attack',['se','nw'],'attack'),S8('hit',['se','','','','nw','','','']),S8('death',['','se','se','','','nw','nw','']),S8('victory',['','','','se','','','','nw'])],'flip':False,'source':SRC,'license':LIC});sys.argv.remove('dwijip')
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        os.makedirs(R+f'npcs/ea_{k}',exist_ok=True);Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+f'npcs/ea_{k}/fight.webp','WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/ea_{k}',f'npcs/ea_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/ea_{k}',f'environment/ea_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
