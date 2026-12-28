"""GPT 그림 152장(요청 v6 의 1~6번)을 game/ext 에 넣는다. 받은 파일은 고치지 않고 넣으면서 다듬는다.
- goldhorn/idle: 남은 회색 테두리를 지운다. lord, rock 의 e 칸은 왼쪽을 보고 있어 w 칸을 뒤집어 쓴다
- 사신수와 다섯 형제는 있던 항목(탑승 자리, 이름, 서 있는 그림)을 그대로 두고 공격과 반응만 더한다
쓰는 법: python3 -I put152.py <푼 폴더> <game 폴더>"""
import json,os,sys,numpy as np
from collections import deque
from PIL import Image
R,G=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/';E=G+'ext/';P=E+'resource-pack.json';d=json.load(open(P,encoding='utf8'))
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-26, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요'
have={r['id']:r for r in d['resources']};n=0
def save(a,f):
    a=np.array(a.convert('RGBA'));a[...,3]=np.where(a[...,3]>=128,255,0);a[a[...,3]==0]=0;os.makedirs(os.path.dirname(E+f),exist_ok=True);Image.fromarray(a).quantize(255,method=Image.Quantize.FASTOCTREE,dither=0).save(E+f)
def put(r):
    r.update(source=SRC,license=LIC)
    if r['id'] in have: d['resources'][d['resources'].index(have[r['id']])]=r
    else: d['resources'].append(r)
    have[r['id']]=r
def halo(im):
    a=np.array(im);p=a[...,:3].astype(int);h,w=a.shape[:2];g=(p.min(2)>150)&(p.max(2)-p.min(2)<26)&(a[...,3]>0);out=a[...,3]<128;q=deque(zip(*np.where(out)));seen=out.copy()
    while q:
        y,x=q.popleft()
        for Y,X in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0<=Y<h and 0<=X<w and not seen[Y,X] and g[Y,X]: seen[Y,X]=True;a[Y,X]=0;q.append((Y,X))
    for _ in range(4): # 가장자리에 남은 밝은 부스러기
        p=a[...,:3].astype(int);o=a[...,3]<128;e=~o&(np.roll(o,1,0)|np.roll(o,-1,0)|np.roll(o,1,1)|np.roll(o,-1,1))&(p.min(2)>138)&(p.max(2)-p.min(2)<60);a[e]=0
    return Image.fromarray(a)
def flip_e(im):
    c=im.width//4;im=im.copy();im.paste(im.crop((0,c,c,2*c)).transpose(Image.FLIP_LEFT_RIGHT),(3*c,0));return im
D8=["sw","s","se","e","w","nw","n","ne"]
for k in sorted(os.listdir(R+'pets')):
    q=R+f'pets/{k}/';f=f'pets/{k}/';im={s:Image.open(q+s+'.png').convert('RGBA') for s in('idle','attack','react') if os.path.exists(q+s+'.png')}
    if k=='goldhorn': im['idle']=halo(im['idle'])
    if k in('lord','rock'): im['idle']=flip_e(im['idle'])
    for s,i in im.items(): save(i,f+s+'.png');n+=1
    act=lambda a,dirs:{"file":f+"react.png","rows":2,"cols":4,"action":a,"directions":dirs,"cellAnchor":[.5,.85]}
    A=[{"file":f+"attack.png","rows":2,"cols":4,"action":"attack","directions":["se","nw"],"cellAnchor":[.5,.85]},act('hit',["se","","","","nw","","",""]),act('death',["","se","se","","","nw","nw",""]),act('victory',["","","","se","","","","nw"])]
    if 'idle' in im: put({"id":"pets/"+k,"sheets":[{"file":f+"idle.png","layout":"dir8","action":"idle","directions":D8,"cellAnchor":[.5,.85]}]+A,"flip":False})
    else: r=have['pets/'+k];r['sheets']=[s for s in r['sheets'] if s['action']=='idle']+A
for c in('buildings','environment'):
    for k in sorted(os.listdir(R+c)):
        im=Image.open(R+f'{c}/{k}/main.png').convert('RGBA');a=np.array(im)[...,3]>=128;ys,xs=np.where(a);save(im,f'{c}/{k}/main.png');n+=1;lo=ys>ys.max()-(ys.max()-ys.min())*.2;cx=(xs[lo].min()+xs[lo].max())/2/im.width
        an=[round(float(cx),4),round(float((ys.max()-(ys.max()-ys.min())*.06)/im.height),4)];old=have[f'{c}/{k}']['sheets'][0]['cellAnchor'];print(k,old,'→',an)
        put({"id":f"{c}/{k}","sheets":[{"file":f"{c}/{k}/main.png","rows":1,"cols":1,"action":"idle","directions":["sw"],"cellAnchor":an}]})
u={i['id'] for i in d['ui']['items']}
for f in sorted(os.listdir(R+'ui')):
    save(Image.open(R+'ui/'+f),'ui/'+f);n+=1
    if f[:-4] not in u: d['ui']['items'].append({'id':f[:-4],'file':'ui/'+f})
for f in sorted(os.listdir(R+'textures')):
    im=Image.open(R+'textures/'+f).convert('RGB');o=E+'textures/'+f[:-4]+'.jpg';b=np.array(Image.open(o).convert('RGB')).reshape(-1,3).mean(0);print(f,'빛깔 전',b.round(),'새',np.array(im).reshape(-1,3).mean(0).round());im.save(o,quality=90);n+=1
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1);print('넣은 그림',n,'· 리소스',len(d['resources']),'· UI',len(d['ui']['items']))
