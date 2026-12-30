"""오린 땅의 부족 그림을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 바닥 넷은 네 변이 이어지는 무늬로 만든다.
쓰는 법: python3 dev/tools/art_v17/put.py <그림 폴더> <오린 폴더>  (그다음 art_v14/put.py 로 땅빛 늑돌이, bake_ext.js 로 굽기)"""
import json,os,sys,cv2,numpy as np
S,C=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-30, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
def one(k,grp,sub,nm,m=24):
    a=cv2.imread(C+k+'.png',-1);H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;f=f'{grp}/{k}/{sub}.png';os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':f'{grp}/{k}','name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'earth','license':LIC});print(k,W,H)
for k,n in (('ea_bigtree','뿌리터의 큰 나무'),('ea_chief','뿌리터 족장의 집'),('ea_gate','뿌리터 문'),('ea_tunnel','뿌리터 굴길'),('ea_smith','뿌리터 공방'),('ea_store','뿌리터 상점'),('ea_inn','뿌리터 쉬어 가는 집'),('ea_pen','뿌리터 짐승 우리')): one(k,'buildings','main',n)
for k,n in (('ea_tree','뿌리 깊은 나무'),('ea_sapling','어린 나무'),('ea_mush','키 큰 버섯'),('ea_mushes','버섯 무더기'),('ea_root','솟은 뿌리'),('ea_rock','토끼풀 바위'),('ea_acorn','큰 도토리'),('ea_bush','꽃 덤불'),('ea_lamp','꽃 등불')): one(k,'environment','main',n)
for k,n in (('ea_elder','뿌리터 족장'),('ea_smithw','뿌리터 장인'),('ea_keeper','씨앗지기'),('ea_trader','뿌리터 상인'),('ea_kid','뿌리터 아이')): one(k,'npcs','idle',n,30)
# ----- 바닥: 가로 768 가운데 512 를 쓰고, 겹치는 띠에서 가장 덜 티 나는 길을 따라 잇는다
def seam(a,n,ov):
    """왼쪽 끝과 오른쪽 끝을 이어 붙인다 (a 의 폭은 n+ov 이상)"""
    L=a[:,:ov].astype(np.float32);Q=a[:,n:n+ov].astype(np.float32);e=((L-Q)**2).sum(2);d=e.copy();H=len(a)
    for y in range(1,H):
        p=np.pad(d[y-1],1,constant_values=1e18);d[y]+=np.minimum(np.minimum(p[:-2],p[1:-1]),p[2:])
    o=a[:,:n].copy();x=int(d[-1].argmin())
    for y in range(H-1,-1,-1):
        o[y,:x]=a[y,n:n+x]  # 이음길 왼쪽은 오른쪽 끝의 이어지는 그림
        if x>0: o[y,max(0,x-1)]=(a[y,n+x-1].astype(int)+a[y,x-1])//2
        if y: q=d[y-1,max(0,x-1):x+2];x=max(0,x-1)+int(q.argmin())
    return o
def tile(a,ov=150,mul=1.0,flat=.0):
    a=a.astype(np.float32);m=a.reshape(-1,3).mean(0);lo=cv2.GaussianBlur(cv2.copyMakeBorder(a,120,120,120,120,cv2.BORDER_REFLECT),(0,0),60)[120:-120,120:-120];a=np.clip(a-lo+m,0,255) # 넓은 얼룩을 없애 되풀이가 안 보이게
    if flat: a=m+(a-m)*(1-flat)
    a=np.clip(a*mul,0,255).astype(np.uint8);n=min(512,a.shape[1]-ov);a=seam(a,n,ov);t=a.transpose(1,0,2);ov2=90;t=seam(t,t.shape[1]-ov2,ov2);a=t.transpose(1,0,2)
    return a
im=cv2.imread(S+'9_floors.png');Z=lambda x,y:im[y*512+3:y*512+509,x*768+3:x*768+765]
# 집과 사람도 갈색이라 바닥이 짙으면 묻힌다. 풀밭은 밝고 옅게 하고 초록을 조금 더한다 (B, G, R 배수)
def soft(a,g,k): a=a.astype(np.float32);m=a.reshape(-1,3).mean(0);return np.clip((m+(a-m)*k)*np.array(g,np.float32),0,255).astype(np.uint8)
T={'ea_leaf':soft(tile(Z(0,0)),(1.45,1.42,1.18),.42),'ea_path':soft(tile(Z(1,0)),(1.05,1.06,1.05),.8),'ea_moss':soft(tile(Z(1,1)),(1.35,1.38,1.16),.6)}
T['ea_plank']=Z(0,1);T['ea_cave']=soft(T['ea_moss'],(.86,.8,.78),1.05);T['ea_cpath']=soft(T['ea_path'],(.8,.76,.74),1)
for k,a in T.items():
    if k!='ea_plank': a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024]
    cv2.imwrite(R+f'textures/{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,90]);print(k,a.shape)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
# ----- 발판 난간의 기둥 (짐승 우리 그림에서 하나)
d=cv2.imread(C+'ea_pen.png',-1)[298:374,314:356].copy();m=np.zeros(d.shape[:2],np.uint8)
for y in range(len(m)):
    a,b=((5,38) if y<21 else (1,41) if y<47 else (5,38));m[y,a:b]=1
for y in range(3): m[y,:11-3*y]=0;m[y,32+3*y:]=0
d[...,3]=np.where(m>0,d[...,3],0);cv2.imwrite(R+'textures/ea_post.png',d,[cv2.IMWRITE_PNG_COMPRESSION,9])
