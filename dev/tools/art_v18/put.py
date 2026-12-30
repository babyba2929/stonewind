"""오린 바람의 부족 그림을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 바닥 넷은 네 변이 이어지는 무늬로 만든다.
쓰는 법: python3 dev/tools/art_v18/put.py <그림 폴더> <오린 폴더>  (그다음 art_v14/put.py 로 바람빛 늑돌이, bake_ext.js 로 굽기)"""
import json,os,sys,cv2,numpy as np
S,C=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-30, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
def one(k,grp,sub,nm,m=24):
    a=cv2.imread(C+k+'.png',-1);H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;f=f'{grp}/{k}/{sub}.png';os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':f'{grp}/{k}','name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'wind','license':LIC});print(k,W,H)
for k,n in (('ai_chime','바람재의 바람개비 풍경'),('ai_chief','바람재 족장의 집'),('ai_gate','바람재 문'),('ai_dock','바람 나루'),('ai_smith','바람재 공방'),('ai_store','바람재 상점'),('ai_inn','바람재 쉬어 가는 집'),('ai_pen','바람재 짐승 우리')): one(k,'buildings','main',n)
for k,n in (('ai_tree','바람에 휜 나무'),('ai_sapling','어린 바람나무'),('ai_crag','키 큰 바위 기둥'),('ai_reed','은빛 억새'),('ai_arch','구멍 뚫린 바위'),('ai_rock','언덕의 바위'),('ai_cairn','깃털 돌무더기'),('ai_bush','흰 꽃 덤불'),('ai_lamp','깃털 등불')): one(k,'environment','main',n)
for k,n in (('ai_elder','바람재 족장'),('ai_tailor','바람재 장인'),('ai_keeper','풍경지기'),('ai_trader','바람재 상인'),('ai_kid','바람재 아이')): one(k,'npcs','idle',n,30)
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
# 집과 옷이 초록이라 풀밭은 밝고 옅게 (B, G, R 배수)
def soft(a,g,k): a=a.astype(np.float32);m=a.reshape(-1,3).mean(0);return np.clip((m+(a-m)*k)*np.array(g,np.float32),0,255).astype(np.uint8)
T={'ai_grass':soft(tile(Z(0,0)),(1.12,1.12,1.95),.46),'ai_path':soft(tile(Z(1,0)),(.96,.96,.95),.7),'ai_rockf':soft(tile(Z(1,1)),(1.02,1.02,1.04),.85)}
T['ai_plank']=Z(0,1);T['ai_cave']=soft(T['ai_rockf'],(.8,.84,.88),1);T['ai_cpath']=soft(T['ai_path'],(.84,.82,.8),1);T['ai_grass2']=soft(T['ai_grass'],(.93,.92,.86),1.15)
for k,a in T.items():
    if k!='ai_plank': a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024]
    cv2.imwrite(R+f'textures/{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,90]);print(k,a.shape)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
