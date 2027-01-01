"""오린 땅에서 태어나는 이야기 그림(v33)을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 부른 이름만 넣는다. 짜임은 art_v29/put.py 와 같다
쓰는 법: python3 dev/tools/art_v33/put.py /tmp/sw/cut33 <이름> [이름 …]   그다음 bake_ext.js 로 굽는다
물건(eh_ eg_ ek_): environment/ea_<이름>/main.png. hanjum: 한줌이 pets/hanjum(집채만 한 것)/idle, attack, react 와 play.webp, one.webp(손바닥만 한 것), two.webp·two_play.webp(늑돌이만 한 것)
floors: 바닥 넷을 textures/ea3_*.jpg 에 (붉은 흙 red, 노란 흙 yellow, 짙은 갈색 흙 dark, 재 섞인 흙 ash). 이때는 <오린 폴더> 대신 원본 폴더를 준다"""
import json,os,sys,cv2,numpy as np
from PIL import Image
C=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-31, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
MAN={}
NM={'eh_rock':'층무늬 흙바위','eh_pillar':'층무늬 흙기둥','eh_roots':'늘어진 잔뿌리','eh_pipe':'속 빈 뿌리','eh_pool':'웅덩이','eh_fall':'무너진 발판','eh_step':'고친 발판','eh_nest':'어미의 잠자리 터','eh_nest2':'새끼의 잠자리 터','eh_mud':'재가 굳은 진흙','eg_big':'빛나는 큰 버섯','eg_small':'빛나는 작은 버섯','eg_root':'기둥 뿌리','eg_spike':'뾰족한 돌','eg_dish':'으깬 뿌리가 담긴 돌접시','eg_scratch':'등 긁는 바위','eg_heap':'재와 흙더미','eg_fan':'부채꼴 무늬 바닥','eg_ditch':'깊은 흙골','ek_cone':'흙 위의 솔방울','ek_bed':'벽을 떼는 잠자리','ek_basket':'엎어 둔 바구니','ek_dish':'얕은 접시 셋','ek_board':'밀기 판','ek_board2':'커다란 밀기 판','ek_knot':'매듭이 걸린 새 뿌리','ek_ash':'재 주머니','ek_rake':'흙걷개'}
def one(a,id,f,nm,m):
    H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    if 'roots' in id or 'rake' in id or 'knot' in id: b=W/2
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':id,'name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'earth','license':LIC});print(id,W,H)
if sys.argv[2:]==['floors']:
    src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v21/put.py'),encoding='utf8').read();i=src.index('def seam');exec(src[i:src.index("if sys.argv[2:]==['floors']")]) # seam, tile 은 art_v21/put.py 의 것
    # 받은 바닥은 지금 마을보다 붉고 세다. 밝기의 무늬만 옅게 남기고 빛깔은 뿌리의 땅에 맞춘 것(t, 파랑·초록·빨강)으로 바꾼다. q 는 원래 빛깔을 남기는 몫
    def soft(a,t,k,q=.25):
        f=a.astype(np.float32);l=f@np.array([.114,.587,.299],np.float32);r=1+(l/l.mean()-1)*k;t=np.array(t,np.float32);m=f.reshape(-1,3).mean(0);return np.clip(t*r[...,None]*(1-q)+(t+(f-m)*k)*q,0,255).astype(np.uint8)
    im=cv2.cvtColor(np.array(Image.open(C+'13_floors.webp').convert('RGB')),cv2.COLOR_RGB2BGR);h=im.shape[0]//2
    for i,(k,g,s) in enumerate([('red',(74,104,164),.6),('yellow',(84,150,190),.55),('dark',(58,84,112),.6),('ash',(92,102,116),.55)]):
        a=soft(tile(im[i//2*h+3:(i//2+1)*h-3,i%2*h+3:(i%2+1)*h-3]),g,s);a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];cv2.imwrite(R+f'textures/ea3_{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,88]);print(k)
    raise SystemExit
if 'hanjum' in sys.argv[2:]:
    P='pets/hanjum/';os.makedirs(R+P,exist_ok=True)
    for k in('idle','attack','react'): cv2.imwrite(R+P+k+'.png',cv2.imread(C+f'hanjum_{k}.png',-1),[cv2.IMWRITE_PNG_COMPRESSION,9])
    for k,o in(('hanjum_play','play'),('hanjum1','one'),('hanjum2','two'),('hanjum2_play','two_play')): Image.open(C+k+'.png').save(R+P+o+'.webp','WEBP',quality=90,method=6)
    A=[.5,.91];S8=lambda act,d,f='react':{'file':P+f+'.png','rows':2,'cols':4,'action':act,'directions':d,'cellAnchor':A}
    # 지면 쓰러지지 않고 신나서 엎드린다(반응의 넷째 장)
    E.append({'id':'pets/hanjum','name':'한줌이','sheets':[{'file':P+'idle.png','layout':'dir8','action':'idle','directions':['sw','s','se','e','w','nw','n','ne'],'cellAnchor':A},S8('attack',['se','nw'],'attack'),S8('hit',['se','','','','nw','','','']),S8('death',['','','','se','','','','nw']),S8('victory',['','','se','','','','nw',''])],'flip':False,'source':SRC,'license':LIC});sys.argv.remove('hanjum')
for k in sys.argv[2:]:
    a=cv2.imread(C+k+'.png',-1)
    if k in MAN:
        os.makedirs(R+f'npcs/ea_{k}',exist_ok=True);Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA)).save(R+f'npcs/ea_{k}/fight.webp','WEBP',quality=92,method=6)
        q=a[:384,:384];ys,xs=np.where(q[...,3]>10);one(q[ys.min():ys.max()+1,xs.min():xs.max()+1],f'npcs/ea_{k}',f'npcs/ea_{k}/idle.png',MAN[k],30)
    else: one(a,f'environment/ea_{k}',f'environment/ea_{k}/main.png',NM[k],24)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
