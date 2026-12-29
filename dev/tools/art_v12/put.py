"""GPT 방향 그림(v12)에서 오린 것을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 앞서 cut.py, tex.py 를 돌려 /tmp/v12/cut 에 둔다"""
import json,os,cv2,numpy as np
R='/home/claude/stonewind_repo/ext/';C='/tmp/v12/cut/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-29, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요'
def pad(a,w,h,by,bx=None):
    """아래 가운데 점(bx)을 칸의 가로 가운데, by 높이에 맞춰 넣는다"""
    H,W=a.shape[:2];o=np.zeros((h,w,4),np.uint8);bx=W/2 if bx is None else bx;x=int(round(w/2-bx));y=by-H;assert x>=0 and y>=0 and x+W<=w,(x,y,W,H,w,h);o[y:y+H,x:x+W]=a;return o
def foot(a,k=.12):
    """땅에 닿는 부분의 가운데"""
    H=a.shape[0];xs=np.where(a[int(H*(1-k)):,:,3].max(0)>60)[0];return (xs.min()+xs.max()+1)/2
E=[]
def add(id,file,a,name=None,scale=None,**x):
    os.makedirs(os.path.dirname(R+file),exist_ok=True);cv2.imwrite(R+file,a,[cv2.IMWRITE_PNG_COMPRESSION,9]);e={'id':id}
    if name:e['name']=name
    e['sheets']=[{'file':file,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':x.get('an')}];e['source']=SRC
    if not id.startswith('pets/'):e['lazy']='fire'
    e['license']=LIC;E.append(e)
def one(k,grp,sub,nm,w,h,m=24):
    a=cv2.imread(C+k+'.png',-1);H=a.shape[0];b=foot(a);w=int(2*np.ceil(max(b,a.shape[1]-b)+m));w+=w%2;h=H+2*m;by=h-m;add(f'{grp}/{k}',f'{grp}/{k}/{sub}.png',pad(a,w,h,by,b),nm,an=[.5,round((by-H*.02)/h,4)])
for k,n in (('fr_hearth','첫 불 화로'),('fr_chief','불씨골 족장의 집'),('fr_smith','불씨골 대장간'),('fr_store','불씨골 상점'),('fr_inn','불씨골 쉬어 가는 집'),('fr_gate','불씨골 문')): one(k,'buildings','main',n,576,512)
for k,n,w,h in (('fr_tree','불잎 큰 나무',800,400),('fr_sapling','불잎 어린 나무',288,336),('fr_bush','불잎 덤불',400,240),('fr_crag','흑요석 큰 바위',560,320),('fr_rock','흑요석 작은 바위',256,160),('fr_crack','빛이 새는 돌',464,256),('fr_pool','김 오르는 웅덩이',480,384),('fr_sprout','재 위의 붉은 새싹',192,168),('fr_torch','뼈 횃불',192,384)): one(k,'environment','main',n,w,h)
for k,n in (('fr_elder','불씨골 족장'),('fr_smithman','불씨골 대장장이'),('fr_keeper','불지기'),('fr_trader','불씨골 상인'),('fr_kid','불씨골 아이')): one(k,'npcs','idle',n,480,600,30)
for e in 'f': one('neukdae_'+e,'pets','idle',None,384,384,40)
for k in ('fr_ash',):
    t=cv2.imread(C+k+'.png').astype(np.float32);g=t.mean(2,keepdims=True);t=np.clip(g+(t-g)*.62,0,255).astype(np.uint8);cv2.imwrite(R+f'textures/{k}.jpg',t,[cv2.IMWRITE_JPEG_QUALITY,90])
t=cv2.imread(R+'textures/pave.jpg').astype(np.float32);g=t.mean(2,keepdims=True);t=(g+(t-g)*.45)*np.array([.66,.68,.74],np.float32)*1.0;cv2.imwrite(R+'textures/fr_pave.jpg',np.clip(t,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,90])
p=R+'resource-pack.json';raw=open(p,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
J['textures'].pop('fr_ash',None) # 바닥은 목록에 적지 않는다(적으면 네 대륙의 바닥을 다시 구워야 한다). v38_fire.js 가 필요할 때 받는다
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(p,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
