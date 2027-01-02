"""돌바람 대륙(첫째 대륙, 256×256)을 두 배쯤 넓힌다 (2027-01-02, 할 일 0-62). python3 dev/tools/widen45.py [보기 그림을 둘 폴더]
   data/world.js(넓히기 전 자료. 고치지 않는다) + dev/art_src/v45/map_land.png(땅의 모양) → data/world45.js
   게임은 사람과 문을 모두 놓은 다음에 world45.js 를 덧씌운다(v38_wide.js). 그래서 지금 놓인 것의 자리는 하나도 바뀌지 않는다
   지키는 것: 전에 걸을 수 있던 칸은 모두 걸을 수 있고 땅 이름도 같다. 씨앗이 정해져 있어 다시 돌려도 같은 것이 나온다
   칸 T: . 빈 땅, g 키 큰 풀, T 나무, c 벼랑, w 물, = 길 …  바닥 F: g 초원 j 밀림 k 호숫가 c 해안 h 고원 d 마른 들 u 남쪽 곶 v 붉은 산 m 마을 r 바위 b 모래 p 흙길 w 물 s 바다 …  땅 이름 Z: a~j"""
import re,sys,os,json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));OUT=sys.argv[1] if len(sys.argv)>1 else None
N=256;rng=np.random.default_rng(45)
src=open(f'{R}/data/world.js',encoding='utf8').read()
def rows(k):
    i=src.index(f' {k}:[');j=src.index(']',i);L=re.findall(r'"([^"]*)"',src[i:j]);return np.array([list(re.sub(r'(\D)(\d+)',lambda m:m[1]*int(m[2]),r)) for r in L])
T0,F0,Z0=rows('T'),rows('F'),rows('Z');assert T0.shape==(N,N)==F0.shape==Z0.shape
ZN='village grass lake south coast port jungle highland volcano dry'.split();ZC={k:chr(97+i) for i,k in enumerate(ZN)};z0=lambda k:Z0==ZC[k]
WALK=np.isin(T0,list('.g=D'));LAND0=T0!='w';SEA0=(T0=='w')&(F0=='s');Y,X=np.mgrid[:N,:N]
def noise(s,seed):
    r=np.random.default_rng(seed);n=int(N/s)+4;g=r.random((n,n));y,x=np.mgrid[:N,:N]/s;return nd.map_coordinates(g,[y+1,x+1],order=3,mode='reflect')
def fbm(s,seed):return (noise(s,seed)+.5*noise(s/2,seed+1)+.25*noise(s/4,seed+2))/1.75
def line(P,rad):
    """점들을 잇는 굵은 선. P [[x,y,r]...]"""
    m=np.zeros((N,N),bool)
    for a,b in zip(P,P[1:]):
        n=int(max(abs(b[0]-a[0]),abs(b[1]-a[1])))*2+1
        for t in np.linspace(0,1,n):
            x,y=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t;r=(a[2]+(b[2]-a[2])*t) if len(a)>2 else rad;m|=(X-x)**2+(Y-y)**2<=r*r
    return m
wob=lambda P,k,seed:[[p[0]+(noise(9,seed)[int(p[1])%N,int(p[0])%N]-.5)*k,p[1]+(noise(9,seed+5)[int(p[1])%N,int(p[0])%N]-.5)*k,*p[2:]] for p in P]
def curve(P,k,seed):
    """점들을 부드럽게 잇고 옆으로 조금씩 흔든다"""
    Q=[P[0]]+P+[P[-1]];o=[];g=noise(7,seed);h=noise(7,seed+3)
    for i in range(1,len(Q)-2):
        a,b,c,d=[np.array(q[:2],float) for q in Q[i-1:i+3]];n=max(2,int(np.hypot(*(c-b))/3))
        for t in np.arange(n)/n:
            v=.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3);y,x=int(np.clip(v[1],0,N-1)),int(np.clip(v[0],0,N-1));e=min(1,(len(o))/3);o.append([v[0]+(g[y,x]-.5)*k*e,v[1]+(h[y,x]-.5)*k*e])
    return o+[P[-1][:2]]
# ----- 1. 땅의 모양 -----
img=np.array(Image.open(f'{R}/dev/art_src/v45/map_land.png').convert('L'))>127
# 물에 닿아 있어야 하는 곳의 앞바다: 해안 마을과 부두, 물의 제단과 등대. 전에 바다이던 칸만 그대로 바다로 둔다
CORE=line([[181,112,8],[200,114,10],[255,117,15]],0)|line([[177,97,3],[186,100,6],[197,107,8]],0)|line([[176,131,3],[186,127,6],[197,120,8]],0)|line([[187,199,4.5],[201,203,6],[255,212,9]],0)
bd=np.minimum.reduce([X,Y,N-1-X,N-1-Y+0*X]).astype(float);bd=np.minimum(bd,246-Y)
f=nd.gaussian_filter(img.astype(float),3.2)-1.25*nd.gaussian_filter((CORE&SEA0).astype(float),2.2)+(fbm(11,3)-.5)*.5-np.clip((9+noise(10,5)*9-bd)/5,0,9)
land=((f>.5)&~(CORE&SEA0)&(bd>5))|LAND0
land=nd.binary_opening(land,np.ones((4,4)))|LAND0 # 한두 칸짜리 꼬리를 없앤다
land|=nd.binary_fill_holes(land)&SEA0 # 안에 갇힌 바다는 메운다
# 강: 어귀에서 새 바다까지 잇는다
RIV=line(wob([[144,95,1.6],[150,99,1.6],[155,101,1.9],[163,96,2],[172,92,2.2],[181,93,2.8],[191,99,4.5]],3,11),0)|line([[152,104,1.5],[155,101,1.8]],0)|line(wob([[166,173,1.4],[176,172,1.5],[188,170,1.9],[200,167,2.6],[222,165,4.5]],4,21),0)
RIV&=~LAND0;river=RIV&land;land&=~river
lab,n=nd.label(land);big=np.argmax(np.bincount(lab[lab>0]));land=(lab==big)|LAND0;river&=nd.binary_dilation(land,np.ones((3,3)))|RIV
NEW=land&~LAND0;water=~land
# ----- 2. 새 칸의 땅 이름: 이어진 가까운 땅. 경계는 흔들린다. 마을 둘은 늘리지 않는다 -----
Z=Z0.copy();cost=.6+fbm(7,31)*1.6;D=np.full((N,N),1e9);import heapq;H=[]
S=LAND0&~np.isin(Z0,[ZC['port'],ZC['village']])
for y,x in np.argwhere(S):D[y,x]=0;heapq.heappush(H,(0,int(y),int(x)))
while H:
    d,y,x=heapq.heappop(H)
    if d>D[y,x]:continue
    for a,b in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
        v,u=y+a,x+b
        if 0<=v<N and 0<=u<N and (NEW|river)[v,u]:
            e=d+cost[v,u]*(1.41 if a and b else 1)
            if e<D[v,u]:D[v,u]=e;Z[v,u]=Z[y,x];heapq.heappush(H,(e,v,u))
z=lambda k:Z==ZC[k]
# ----- 3. 칸 -----
T=T0.copy();T[NEW]='.';T[river]='w';T[water&~river]='w'
dW=nd.distance_transform_cdt(land,'chessboard') # 물까지의 거리
dS0=nd.distance_transform_cdt(~SEA0,'chessboard')
# 전에 바닷가이던 바위 띠: 이제 안쪽이 되었으니 군데군데만 남긴다
inner=nd.distance_transform_cdt(~(water&~river),'chessboard')>4
coastc=(T0=='c')&(dS0<=5)&inner;T[coastc&(fbm(6,41)<.66)]='.'
# 큰 벼랑 덩이: 속을 터서 줄기만 남긴다
c0=(T=='c');mass=nd.binary_opening(c0,np.ones((5,5)));mass=nd.binary_dilation(mass,np.ones((3,3)))&c0;rid=np.abs(fbm(13,51)-.5);T[mass&(rid>np.where(z('volcano'),.15,np.where(z('dry')|z('highland'),.11,.085)))]='.'
# 안쪽의 나무: 땅마다 넷에 하나에서 셋에 하나
tr=(T0=='T')&LAND0;pick=fbm(5,61)
for k,q in dict(village=0,grass=.33,lake=.3,south=.33,coast=.33,port=.2,jungle=.28,highland=.3,volcano=.3,dry=.33).items():
    m=tr&z0(k)
    if m.any() and q:T[m&(pick>=np.quantile(pick[m],1-q))]='.'
# 나중에 문을 놓을 평평한 자리: 볕뜰(붉은 산 아래), 달음골(붉은 산과 고원 사이)
PLAT=[(50,171),(41,83)];flat=np.zeros((N,N),bool)
for x,y in PLAT:flat|=(np.abs(X-x)<=4)&(np.abs(Y-y)<=4)
# 길: 두 배 너비. 새 땅으로 나가는 오솔길 몇
road0=(T0=='=')&~np.isin(Z0,[ZC['village'],ZC['port']]);road=nd.binary_dilation(road0,nd.generate_binary_structure(2,1))|(nd.binary_dilation(road0,np.ones((3,3)))&(rng.random((N,N))<.55))
TRAIL=[[[147,129],[161,137],[174,145],[187,149]],[[166,101],[168,84],[178,66],[184,50],[172,32],[152,22],[132,20]],[[72,128],[60,142],[56,156],[50,171]],[[73,84],[62,90],[52,86],[41,83]],[[120,212],[128,224],[132,234]],[[97,182],[84,196],[90,212],[106,222]],[[72,84],[62,64],[70,46],[88,34],[104,24]]]
trail=np.zeros((N,N),bool)
for i,P in enumerate(TRAIL):trail|=line(curve(P,9,70+i*9),1.6)
soft=np.isin(T,list('.gTc'))
road=((road&soft)|(trail&soft&(NEW|np.isin(T,list('.gT')))))&land&~water;bridge=trail&river;T[road&~WALK]='=';T[bridge]='=';T[road&np.isin(T0,list('.g'))&LAND0]='='
free=NEW&~road&~flat
near=nd.distance_transform_cdt(~(road|WALK|flat),'chessboard')
# 벼랑: 덩어리(3×3), 왼쪽 아래로 뻗은 줄기(y 로 길다), 오른쪽 아래로 뻗은 줄기(x 로 길다)
def stamp(k,n,seed,gap=3,edge=2):
    r=np.random.default_rng(seed);C=np.argwhere(free&z(k)&(dW>edge));r.shuffle(C);c=0
    for y,x in C:
        if c>=n:break
        t=max(0,int(r.integers(0,5))-2);L=int(r.integers(4,8));w,h=(3,3) if t==0 else (2,L) if t==1 else (L,2);a=slice(y,y+h),slice(x,x+w);b=slice(max(0,y-gap),y+h+gap),slice(max(0,x-gap),x+w+gap)
        if y+h+gap>=N or x+w+gap>=N or not free[a].all() or (T[b]=='c').any() or road[slice(max(0,y-2),y+h+2),slice(max(0,x-2),x+w+2)].any():continue
        T[a]='c';c+=1
    return c
def ridge(k,n,seed,gap=3):
    """왼쪽 아래와 오른쪽 아래로 번갈아 꺾이는 긴 줄기. 사이사이 한두 칸이 끊겨 지나갈 수 있다"""
    r=np.random.default_rng(seed);C=np.argwhere(free&z(k)&(dW>3));r.shuffle(C);c=0
    for y,x in C:
        if c>=n:break
        d=int(r.integers(0,2));cells=[];ok=1;v,u=int(y),int(x)
        for q in range(int(r.integers(2,5))):
            L=int(r.integers(5,10));h,w=(L,2) if d else (2,L)
            if v+h>=N-6 or u+w>=N-6 or not free[v:v+h,u:u+w].all() or not z(k)[v:v+h,u:u+w].all():break
            b=slice(max(0,v-gap),v+h+gap),slice(max(0,u-gap),u+w+gap)
            if (T[b]=='c').any() and not cells or road[slice(max(0,v-2),v+h+2),slice(max(0,u-2),u+w+2)].any():break
            cells.append((v,u,h,w));hole=int(r.integers(0,3))==0;st=2 if hole else 0
            if r.random()<.6: # 같은 쪽으로 한두 칸 비켜서 이어 간다
                o=int(r.choice([-2,-1,1,2]));v,u=(v+h+(1 if r.random()<.3 else 0),u+o) if d else (v+o,u+w+(1 if r.random()<.3 else 0))
            else: # 꺾는다
                v,u=(v+h-2+st,u+(2 if r.random()<.5 else -L+1)) if d else (v+(2 if r.random()<.5 else -L+1),u+w-2+st);d^=1
            if v<6 or u<6:break
        if len(cells)<2:continue
        for v,u,h,w in cells:T[v:v+h,u:u+w]='c'
        c+=1
    return c
nrd={k:ridge(k,n,180+i) for i,(k,n) in enumerate(dict(highland=9,volcano=9,south=3,coast=2,jungle=4,grass=4,dry=3).items())}
ncl={k:stamp(k,n,80+i,2 if k in('highland','volcano') else 3) for i,(k,n) in enumerate(dict(grass=12,lake=3,south=8,coast=7,jungle=12,highland=18,volcano=24,dry=8).items())}
# 바닷가 바위: 서쪽과 북쪽
rock=NEW&(dW<=2)&~road&~flat&(fbm(6,91)>.56)&((X<118)|(Y<40));T[rock&(T=='.')]='c'
# 나무: 서너 그루가 모인 무리와 빈터가 번갈아. 길과 벼랑에서는 떨어져서
DEN=dict(grass=.1,lake=.1,south=.15,coast=.14,jungle=.2,highland=.14,volcano=.035,dry=.12);clump=fbm(8,101)
for k,d in DEN.items():
    m=free&z(k)&(T=='.')&(dW>1)&~nd.binary_dilation(road,np.ones((3,3)))
    if m.any():
        q=np.clip((clump-np.quantile(clump[m],.55 if k!='jungle' else .25))*9,0,1);T[m&(rng.random((N,N))<q*d*(2.6 if k!='jungle' else 1.6))]='T'
# 벼랑을 걷어 낸 안쪽이 휑하지 않게 거기에도 나무 무리를 둔다(전에도 막혀 있던 칸이라 길은 그대로)
rem=(T0=='c')&(T=='.')&LAND0&~nd.binary_dilation(road|flat,np.ones((3,3)))&~z('village')&~z('port')
for k,d in DEN.items():
    m=rem&z(k)
    if m.any():q=np.clip((clump-np.quantile(clump[m],.35))*9,0,1);T[m&(rng.random((N,N))<q*max(d,.1)*2.2)]='T'
# 키 큰 풀
tall=fbm(6,111)
for k,d in dict(grass=.16,lake=.16,south=.15,coast=.07,jungle=.2,highland=.12,volcano=.02,dry=.1).items():
    m=free&z(k)&(T=='.')
    if m.any():T[m&(tall>=np.quantile(tall[m],1-d))]='g'
# 좁은 목: 세 칸 이하를 다섯 칸으로 (밀림은 빽빽한 맛을 남긴다)
for _ in range(2):
    w=np.isin(T,list('.g=D'));neck=w&~nd.binary_opening(w,np.ones((4,4)))&~z('village')&~z('port');g=nd.binary_dilation(neck,np.ones((3,3)))&np.isin(T,list('Tc'))&~(z('jungle')&(fbm(9,121)>.45));T[g&LAND0|g&(T=='T')]='.'
# 밀림을 지나야만 닿던 곳(고원 안쪽의 작은 터)은 그대로 막아 둔다
def reach(w,s=(104,163)):
    lab,n=nd.label(w);return lab==lab[s[1],s[0]]
pk=reach(WALK)&~reach(WALK&(Z0!=ZC['jungle']))&(Z0!=ZC['jungle']);g=nd.binary_dilation(pk,np.ones((7,7)))&~WALK&~z('jungle');T[g&LAND0]=T0[g&LAND0];T[g&NEW]='c';print('밀림을 지나야만 닿던 칸',int(pk.sum()))
# 걸어서 닿지 않는 외딴 빈칸은 벼랑으로 메운다(전에 걷던 칸은 그대로)
for _ in range(6):
    w=np.isin(T,list('.g=D'));iso=w&~reach(w)&~WALK;T[iso]=np.where(z('volcano')|z('highland'),'c','T')[iso]
# ----- 4. 바닥 -----
F=F0.copy();LET=dict(village='m',grass='g',lake='k',south='u',coast='c',port='b',jungle='j',highland='h',volcano='v',dry='d')
jx,jy=((fbm(8,131)-.5)*13).round().astype(int),((fbm(8,141)-.5)*13).round().astype(int);yy,xx=np.clip(Y+jy,0,N-1),np.clip(X+jx,0,N-1);ZF=np.where(land[yy,xx],Z[yy,xx],Z) # 경계를 서너 칸 흔든 땅 이름(바닥에만 쓴다)
ZF=np.where(np.isin(Z,[ZC['village'],ZC['port']])|np.isin(ZF,[ZC['village'],ZC['port']]),Z,ZF)
base=np.vectorize({ZC[k]:v for k,v in LET.items()}.get)(ZF)
plain=NEW|(LAND0&np.isin(F0,list('gjdvbr'))&~z('port')&~z('village'));F[plain]=base[plain]
F[(T=='c')&~z('port')&(F0=='r')&LAND0&~z('volcano')]='r'
# 모래톱: 동쪽과 남쪽은 넓게, 서쪽과 북쪽은 가늘게
open_=nd.distance_transform_cdt(~(water&~river),'chessboard');wd=np.where((X>150)|(Y>205),3.2,1.1)+(fbm(9,151)-.5)*5;sand=land&(open_<=wd)&~z('port')&~z('village')&np.isin(F,list('gjkcuhdr'))&(T!='c');F[sand]='b'
F[road&np.isin(F,list('gjkcuhdvrb'))]='p';F[river]='w';F[bridge]='B';F[water&~river]='s'
F[(T0=='w')&LAND0]=F0[(T0=='w')&LAND0];keepw=(T0=='w')&(F0!='s');F[keepw]=F0[keepw];T[keepw]='w'
for _ in range(6): # 물을 되돌린 뒤 한 번 더: 외딴 칸 메우기
    w=np.isin(T,list('.g=D'));iso=w&~reach(w)&~WALK;T[iso&(F!='B')]=np.where(z('volcano')|z('highland'),'c','T')[iso&(F!='B')];k=iso&(F=='B');T[k]='w';F[k]='w'
# ----- 5. 스스로 확인 -----
w1=np.isin(T,list('.g=D'));obj=LAND0&~np.isin(T0,list('.gTwc='));bad=[]
def ck(n,v,x=''):
    print('  '+('좋음' if v else '나쁨'),n,x)
    if not v:bad.append(n)
ck('전에 걷던 칸 가운데 못 걷게 된 칸 0',(WALK&~w1).sum()==0,int((WALK&~w1).sum()));ck('땅 이름이 바뀐 걷는 칸 0',(WALK&(Z!=Z0)).sum()==0);ck('물건 칸은 그대로',(T[obj]==T0[obj]).all())
ck('가장자리 다섯 칸은 모두 바다',all((a=='s').all() for a in(F[:5],F[-5:],F[:,:5],F[:,-5:])))
R1=reach(w1);R0=reach(WALK);ck('떨어진 걷는 땅이 새로 생기지 않았다',(w1&~R1&~WALK).sum()==0,int((w1&~R1&~WALK).sum()));ck('전에 닿던 칸에 모두 닿는다',(R0&~R1).sum()==0)
# 잠긴 땅: 밀림이 닫혀 있을 때(촌장의 첫 퀘스트 전) 전에 못 가던 칸에 가게 되면 안 된다
j=z('jungle');a0=reach(WALK&~(Z0==ZC['jungle'])),reach(w1&~j);more=a0[1]&WALK&~a0[0];ck('밀림이 닫혀 있을 때 새로 가게 된 옛 칸 0',more.sum()==0,[int(more.sum()),[(int(b),int(a)) for a,b in np.argwhere(more)[:4]]])
for x,y in PLAT:ck(f'평평한 자리 {x},{y}',(w1[y-4:y+4,x-4:x+4]).all())
cnt=lambda w,zz:{k:int((w&(zz==ZC[k])).sum()) for k in ZN}
print('땅',int(LAND0.sum()),'→',int((T!='w').sum()),'걷는 칸',int(WALK.sum()),'→',int(w1.sum()),f'({w1.sum()/WALK.sum():.2f}배)');a,b=cnt(WALK,Z0),cnt(w1,Z);print('  땅마다',' '.join(f'{k} {a[k]}→{b[k]}' for k in ZN));print('벼랑 줄기',nrd,'덩이',ncl,'나무 칸',int((T0=='T').sum()),'→',int((T=='T').sum()),'벼랑 칸',int((T0=='c').sum()),'→',int((T=='c').sum()))
print('나쁨: '+', '.join(bad) if bad else '모두 좋음')
enc=lambda A:',\n'.join('"'+re.sub(r'(.)\1*',lambda m:m[1]+(str(len(m[0])) if True else ''),''.join(r))+'"' for r in A)
open(f'{R}/data/world45.js','w',encoding='utf8').write('// 넓힌 돌바람 대륙(0~255 줄). dev/tools/widen45.py 가 만든 파일 - 손으로 고치지 말 것. 글자의 뜻은 그 도구의 머리말\nwindow.WORLD45={v:1,T:[\n'+enc(T)+'],\nF:[\n'+enc(F)+'],\nZ:[\n'+enc(Z)+']};\n')
if OUT:
    C={'.':(150,200,90),'T':(30,90,40),'g':(110,180,70),'w':(40,110,190),'=':(220,190,120),'c':(110,100,95)};im=np.zeros((N,N,3),np.uint8)+[255,0,255];im=im.astype(np.uint8)
    for k,v in C.items():im[T==k]=v
    cl={'g':(128,170,60),'j':(50,90,40),'k':(70,140,90),'c':(215,195,110),'h':(190,150,70),'u':(170,165,90),'r':(150,150,140),'p':(210,170,110),'w':(40,120,220),'b':(240,220,160),'B':(150,90,30),'v':(130,50,40),'P':(180,180,190),'l':(255,120,0),'n':(230,200,150),'m':(215,160,110),'d':(200,110,60),'s':(20,60,120)};f=np.zeros((N,N,3),np.uint8)
    for k,v in cl.items():f[F==k]=v
    import colorsys;zz=np.zeros((N,N,3),np.uint8)
    for i in range(10):zz[Z==chr(97+i)]=[int(v*255) for v in colorsys.hsv_to_rgb(i/10,.7,.9)]
    zz[T=='w']//=3
    for n,a in(('t',im),('f',f),('z',zz)):Image.fromarray(a).resize((1024,1024),0).save(f'{OUT}/w45_{n}.png')
