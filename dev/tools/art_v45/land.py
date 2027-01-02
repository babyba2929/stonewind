"""v45 땅 그림(나무 18, 벼랑 9, 바닥 8)을 게임에 넣는다 (2027-01-02, 할 일 0-63). python3 dev/tools/art_v45/land.py <cut.py 가 낸 폴더> [보기 그림]
   나무와 벼랑: 잎과 줄기 사이에 남은 바탕빛을 지우고 ext/environment/<이름>/main.png 와 resource-pack.json 에 넣는다. 받침 자리(cellAnchor)는 맨 아래 밑동의 가운데
   바닥: 빛깔을 조금 가라앉히고, 한 무늬가 줄지어 보이지 않게 두 배 크기 안에서 자리를 섞어 ext/textures/w5_<땅>.jpg 로. 가장자리는 서로 이어진다
   그다음: bake_ext.js → build.sh → bake_land.js"""
import sys,os,json
import numpy as np,cv2
from scipy import ndimage as nd
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));IN=sys.argv[1];SHOW=sys.argv[2] if len(sys.argv)>2 else None
B=np.array([138,116,184],float)
def clean(a):
    r,g,b,al=[a[...,i].astype(float) for i in(2,1,0,3)];d=np.sqrt((r-B[0])**2+(g-B[1])**2+(b-B[2])**2)
    m=(al>0)&(b>g+22)&(b>r+12)&(d<72)&(r<176);l,n=nd.label(m,np.ones((3,3)));s=np.bincount(l.ravel());k=(s>=9);k[0]=False;m=k[l]
    e=nd.binary_dilation(m,np.ones((3,3)))&~m&(al>0)&(b>g+6)&(b>r-6);o=a.copy();o[m,3]=0
    if e.any(): # 가에 물든 빛은 푸른빛만 뺀다
        v=np.minimum(o[e,0],np.minimum(o[e,1],o[e,2])).astype(np.uint8);o[e,0]=v
    return o,int(m.sum())
def anchor(a):
    al=a[...,3]>40;h,w=al.shape;y=np.where(al.any(1))[0].max();b=al[int(y-h*.13):y+1];xs=np.where(b.any(0))[0];return round(float((xs.min()+xs.max())/2/w),4),round(float((y-h*.05)/h),4)
P=f'{R}/ext/resource-pack.json';RAW=open(P,encoding='utf8').read();J=json.loads(RAW);TAIL=RAW[len(RAW.rstrip()):];RS=J['resources'];at={r['id']:i for i,r in enumerate(RS)}
SRC=dict(source='돌바람 부족용 ChatGPT 생성 (2027-01-02, v45)',license='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요');sheet=[]
TREES=[f't_{k}{i}' for k in('gr','ju','la','co','hi','dr') for i in(1,2,3)];CL=[f'cl_{k}{i}' for k in 'gvd' for i in(1,2,3)]
for k in TREES+CL:
    a=cv2.imread(f'{IN}/{k}.png',-1);a,n=clean(a);D=f'{R}/ext/environment/{k}';os.makedirs(D,exist_ok=True);cv2.imwrite(f'{D}/main.png',a);ax,ay=anchor(a) if k[0]=='t' else (.5,1)
    o=dict(id=f'environment/{k}',sheets=[dict(file=f'environment/{k}/main.png',rows=1,cols=1,action='idle',directions=['sw'],cellAnchor=[ax,ay])],**SRC,lazy=True)
    if k[0]=='c':o['shadow']=False
    if o['id'] in at:RS[at[o['id']]]=o
    else:RS.append(o)
    print(k,a.shape[1],a.shape[0],'지운 바탕',n,'받침',ax,ay);sheet.append((k,a))
tx=json.dumps(J,ensure_ascii=False)+TAIL;open(P,'w',encoding='utf8').write(tx)
# ----- 바닥 -----
SAT=dict(grass=.8,jungle=.78,lake=.74,coast=.82,high=.74,dry=.66,south=.9,village=.8);VAL=dict(grass=.97,jungle=1.5,lake=1.14,coast=.99,high=1.02,dry=1.05,south=1.06,village=1.06);CON=dict(grass=.8,jungle=.72,lake=.74,coast=.8,high=.72,dry=.8,south=.78,village=.8)
def per(s,n,seed): # 가장자리가 이어지는 잡음
    r=np.random.default_rng(seed).random((s,s));y,x=np.mgrid[:n,:n]*s/n;return nd.map_coordinates(r,[y,x],order=3,mode='grid-wrap')
for i,k in enumerate(SAT):
    a=cv2.imread(f'{IN}/fl_{k}.png').astype(np.float32);n=len(a);N=2*n;T=np.tile(a,(2,2,1));o=T.copy()
    for q,(dx,dy) in enumerate(((.37,.61),(.71,.23),(.13,.83),(.55,.47),(.83,.07))): # 자리를 옮긴 것을 얼룩얼룩 덮는다
        m=per(7,N,i*10+q)+.18*per(40,N,i*10+q+500);m=np.clip((m-np.quantile(m,.66))*14,0,1)[...,None];s=np.roll(T,(int(dy*n),int(dx*n)),(0,1));o=o*(1-m)+s*m
    lo=cv2.cvtColor((np.roll(o,0)).clip(0,255).astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32);lo[...,1]*=SAT[k];lo[...,0]=(lo[...,0]+dict(dry=5).get(k,0))%180;o=cv2.cvtColor(lo.clip(0,255).astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32);me=o.mean((0,1));o=(me+(o-me)*CON[k])*VAL[k]
    t=per(5,N,900+i)+.5*per(11,N,950+i);t=(t-t.mean())/t.std();o*=(1+.045*t)[...,None];o=o.clip(0,255).astype(np.uint8);cv2.imwrite(f'{R}/ext/textures/w5_{k}.jpg',o,[1,84]);print('바닥',k,o.shape[:2],os.path.getsize(f'{R}/ext/textures/w5_{k}.jpg')//1024,'KB','빛깔',[int(v) for v in o.mean((0,1))[::-1]]);sheet.append((k,np.dstack([cv2.resize(o,(440,440),interpolation=cv2.INTER_AREA),np.full((440,440),255,np.uint8)])))
if SHOW:
    C=np.zeros((6*300,6*340,3),np.uint8)+np.array([60,120,90],np.uint8)
    for i,(k,a) in enumerate(sheet):
        s=min(330/a.shape[1],290/a.shape[0]);b=cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);y,x=(i//6)*300,(i%6)*340;m=b[...,3:]/255;h,w=b.shape[:2];C[y:y+h,x:x+w]=C[y:y+h,x:x+w]*(1-m)+b[...,:3]*m
    cv2.imwrite(SHOW,C)
