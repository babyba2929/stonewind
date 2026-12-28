"""GPT 그림 v9(137장): 기술 효과, 동굴 다섯 곳, 돌바람 대륙. 쓰는 법: python3 -I put_v9.py <푼 폴더> <game 폴더>
- 벽과 절벽은 마름모 한 칸짜리 덩어리다. 뒤에 걸을 수 있는 땅이 있는 자리에 쓰는 낮은 것(_l)을 같은 그림에서 만든다: 아래로 내리고 바닥 선 밑을 잘라 낸다
- 바닥은 384 로 줄이고 색을 조금 다듬는다. 대륙 바닥은 있던 이름(grass, dirt …)에 새 파일을 물린다. 예전 파일은 그대로 둔다
- 기술 효과는 ui/fx2_*.webp (게임이 전투에서 쓸 때 읽는다)"""
import sys,json,os,numpy as np
from PIL import Image,ImageEnhance
A,G=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/';E=G+'ext/';J=E+'resource-pack.json';t=open(J,encoding='utf8').read();d=json.loads(t);assert json.dumps(d,ensure_ascii=False,indent=1)==t.rstrip('\n')
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-27, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요'
R=d['resources'];have={r['id']:i for i,r in enumerate(R)};cnt={}
def save(im,k,an,s):
    im=im.resize(s,Image.LANCZOS);a=np.array(im);a[...,3]=np.where(a[...,3]>=128,255,0);a[a[...,3]==0]=0;f=f'environment/{k}/main.png';os.makedirs(E+f'environment/{k}',exist_ok=True);Image.fromarray(a).quantize(255,method=Image.Quantize.FASTOCTREE,dither=0).save(E+f)
    r={'id':'environment/'+k,'sheets':[{'file':f,'rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':an}],'source':SRC,'license':LIC}
    if k[:3] in('cv_','lm_'):r['lazy']=True # 켤 때가 아니라 그 굴이나 자리에 가면 받는다
    if r['id'] in have:R[have[r['id']]]=r
    else:have[r['id']]=len(R);R.append(r)
    cnt[k.split('_')[0]]=cnt.get(k.split('_')[0],0)+1
C=431-335/4 # 바닥 마름모의 가운데 (그림의 y)
for k in sorted(os.listdir(A+'environment')):
    im=Image.open(A+f'environment/{k}/main.png').convert('RGBA');p=k.split('_')[0]
    if p=='cl' or '_wall' in k:
        save(im,k,[.5,round(C/480,4)],(288,288));a=np.array(im);dn=118 if p=='cv' else 104;b=np.zeros_like(a);b[dn:]=a[:-dn];xs=np.abs(np.arange(480)-239.5);yb=432-xs*.5;b[np.arange(480)[:,None]>yb[None]]=0;save(Image.fromarray(b),k+'_l',[.5,round(C/480,4)],(288,288));continue
    al=np.array(im)[...,3]>=128;ys,xs=np.where(al);lo=ys>ys.max()-(ys.max()-ys.min())*.2;cx=(xs[lo].min()+xs[lo].max())/2/im.width
    if p=='pt':save(im,k,[.5,.5],(288,144));continue
    dep=.16 if p in('cv','lm') else .08;save(im,k,[round(float(cx),4),round(float((ys.max()-(ys.max()-ys.min())*dep)/im.height),4)],(640,640) if p=='lm' else (300,300) if p=='cv' else (240,240))
def tex(n,br=1,co=1,sa=1):
    im=Image.open(A+f'textures/{n}.png').convert('RGB').resize((384,384),Image.LANCZOS)
    for K,v in((ImageEnhance.Brightness,br),(ImageEnhance.Contrast,co),(ImageEnhance.Color,sa)):im=K(im).enhance(v)
    im.save(E+f'textures/{n}.jpg',quality=88);cnt['tex']=cnt.get('tex',0)+1
T={'dl_grass':(1.22,.85,1.05),'dl_grass2':(1.2,.88,1.05),'dl_dirt':(1.2,.85,1.02),'dl_sand':(1.05,.9,.9),'dl_jungle':(1.75,.68,1.15),'dl_high':(1.25,.72,1),'dl_volcanic':(1.3,.85,1),'dl_dry':(1.15,.78,.95),'dl_water':(1.12,1,1.1),'dl_shallow':(1.15,.85,1.05)}
for n in sorted(os.listdir(A+'textures')):tex(n[:-4],*T.get(n[:-4],(1.12,.92,1)))
X=d['textures']
for a,b in(('grass','dl_grass'),('dl_grass2','dl_grass2'),('dirt','dl_dirt'),('sand','dl_sand'),('jungle','dl_jungle'),('rock','dl_high'),('volcanic','dl_volcanic'),('dryland','dl_dry'),('water','dl_water'),('shallow','dl_shallow')):X[a]=f'textures/{b}.jpg'
for f in sorted(os.listdir(A+'ui')):
    a=np.array(Image.open(A+'ui/'+f).convert('RGBA')).astype(np.float32);l=a[...,3];cut=125 if f=='fx2_brk.png' else 90 if f=='fx2_stun.png' else 26;a[...,3]=np.clip((l-cut)/(255-cut)*255*1.06,0,255);a[a[...,3]<1]=0;Image.fromarray(a.astype(np.uint8)).save(E+'ui/'+f[:-4]+'.webp',quality=86,method=5);cnt['fx']=cnt.get('fx',0)+1
open(J,'w',encoding='utf8').write(json.dumps(d,ensure_ascii=False,indent=1)+('\n' if t.endswith('\n') else ''));print(cnt,len(R),len(X))
