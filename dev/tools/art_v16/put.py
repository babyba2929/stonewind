"""오린 물의 부족 그림을 ext/ 의 제자리에 넣고 resource-pack.json 에 적는다. 바닥 넷은 네 변이 이어지는 무늬로 만든다.
쓰는 법: python3 dev/tools/art_v16/put.py <그림 폴더> <오린 폴더>  (그다음 art_v14/put.py 로 물빛 늑돌이, bake_ext.js 로 굽기)"""
import json,os,sys,cv2,numpy as np
S,C=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-30, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요';E=[]
def one(k,grp,sub,nm,m=24):
    a=cv2.imread(C+k+'.png',-1);H,W=a.shape[:2];xs=np.where(a[int(H*.88):,:,3].max(0)>60)[0];b=(xs.min()+xs.max()+1)/2 # 땅에 닿는 부분의 가운데
    w=int(2*np.ceil(max(b,W-b)+m));h=H+2*m;by=h-m;o=np.zeros((h,w,4),np.uint8);x=int(round(w/2-b));o[by-H:by,x:x+W]=a;f=f'{grp}/{k}/{sub}.png';os.makedirs(os.path.dirname(R+f),exist_ok=True);cv2.imwrite(R+f,o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    E.append({'id':f'{grp}/{k}','name':nm,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,round((by-H*.02)/h,4)]}],'source':SRC,'lazy':'water','license':LIC});print(k,W,H)
for k,n in (('wa_spring','마르지 않는 샘'),('wa_chief','물너울 족장의 집'),('wa_gate','물너울 문'),('wa_dock','물너울 나루'),('wa_boatm','배 장인의 집'),('wa_store','물너울 상점'),('wa_inn','물너울 쉬어 가는 집'),('wa_pen','물너울 짐승 우리')): one(k,'buildings','main',n)
for k,n in (('wa_tree','큰 물가 나무'),('wa_sapling','어린 물가 나무'),('wa_fan','큰 부채산호'),('wa_coral','산호 덤불'),('wa_crag','큰 산호 바위'),('wa_rock','불가사리 바위'),('wa_clam','큰 조개'),('wa_weed','빛나는 물풀'),('wa_lamp','조개 등불')): one(k,'environment','main',n)
for k,n in (('wa_elder','물너울 족장'),('wa_boatman','배 장인'),('wa_keeper','샘지기'),('wa_trader','물너울 상인'),('wa_kid','물너울 아이')): one(k,'npcs','idle',n,30)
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
T={'wa_sand':tile(Z(0,0),mul=np.array([.93,.93,.94]),flat=.12),'wa_shal':tile(Z(1,0),mul=np.array([.93,.93,.9]),flat=.22),'wa_csand':tile(Z(1,1),mul=np.array([.9,.9,.95]),flat=.1)}
p=Z(0,1);T['wa_plank']=p[:,:]
for k,a in T.items():
    if k!='wa_plank': a=cv2.resize(np.tile(a,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024]
    cv2.imwrite(R+f'textures/{k}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,90]);print(k,a.shape)
f=R+'resource-pack.json';raw=open(f,encoding='utf8').read();J=json.loads(raw);ids={e['id'] for e in E};J['resources']=[r for r in J['resources'] if r['id'] not in ids]+E
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(f,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(E),'개',len(J['resources']))
# ----- 널빤지 다리의 기둥 (나루 그림에서 하나) 과 굴 바닥의 어두운 모래
d=cv2.imread(C+'wa_dock.png',-1)[332:449,101:153].copy();m=np.zeros(d.shape[:2],np.uint8)
for y in range(len(m)):
    a,b=((6,47) if y<38 else (2,51) if y<76 else (8,46));m[y,a:b]=1
for y in range(5): m[y,:17-3*y]=0;m[y,36+3*y:]=0
d[...,3]=np.where(m>0,d[...,3],0);cv2.imwrite(R+'textures/wa_post.png',d,[cv2.IMWRITE_PNG_COMPRESSION,9])
for k,s,c in(('wa_dusk','wa_sand',(.98,.80,.66)),('wa_dpath','wa_csand',(1.0,.84,.76)),('wa_path','wa_csand',(.90,.95,1.09))): a=cv2.imread(R+f'textures/{s}.jpg').astype(np.float32);cv2.imwrite(R+f'textures/{k}.jpg',np.clip(a*np.array(c,np.float32)*.86,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,90])
