"""GPT 그림 172장(stonewind_art v5)을 game/ext 에 넣는다. UI 40개는 따로 넣었다.
쓰는 법: python3 -I put172.py <푼 폴더> <game 폴더>"""
import json,os,sys,numpy as np
from PIL import Image
R,G=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/';E=G+'ext/';P=E+'resource-pack.json';d=json.load(open(P,encoding='utf8'))
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-26, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요'
have={r['id']:r for r in d['resources']}
def save(a,f):
    a=np.array(a.convert('RGBA'));a[...,3]=np.where(a[...,3]>=128,255,0);a[a[...,3]==0]=0;os.makedirs(os.path.dirname(E+f),exist_ok=True);Image.fromarray(a).quantize(255,method=Image.Quantize.FASTOCTREE,dither=0).save(E+f)
def put(r):
    r.update(source=SRC,license=LIC)
    if r['id'] in have: d['resources'][:]=[x for x in d['resources'] if x['id']!=r['id']]
    d['resources'].append(r);have[r['id']]=r
D8=["sw","s","se","e","w","nw","n","ne"];n=0
for k in sorted(os.listdir(R+'pets')):
    q=R+f'pets/{k}/';f=f'pets/{k}/'
    if os.path.exists(q+'attack.png'):
        for s in('idle','attack','react'): save(Image.open(q+s+'.png'),f+s+'.png');n+=1
        act=lambda a,dirs:{"file":f+"react.png","rows":2,"cols":4,"action":a,"directions":dirs,"cellAnchor":[.5,.85]}
        put({"id":"pets/"+k,"sheets":[{"file":f+"idle.png","layout":"dir8","action":"idle","directions":D8,"cellAnchor":[.5,.85]},{"file":f+"attack.png","rows":2,"cols":4,"action":"attack","directions":["se","nw"],"cellAnchor":[.5,.85]},
          act('hit',["se","","","","nw","","",""]),act('death',["","se","se","","","nw","nw",""]),act('victory',["","","","se","","","","nw"])],"flip":False})
    else:
        im=Image.open(q+'idle.png').convert('RGBA');a=np.array(im)[...,3]>=128;ys,xs=np.where(a);save(im,f+'idle.png');n+=1
        put({"id":"pets/"+k,"sheets":[{"file":f+"idle.png","rows":1,"cols":1,"action":"idle","directions":["se"],"cellAnchor":[round((xs.min()+xs.max())/2/im.width,4),round((ys.max()-im.height*.045)/im.height,4)]}],"cap":460,"smooth":True})
for c in('buildings','environment'):
    for k in sorted(os.listdir(R+c)):
        im=Image.open(R+f'{c}/{k}/main.png').convert('RGBA');a=np.array(im)[...,3]>=128;ys,xs=np.where(a);save(im,f'{c}/{k}/main.png');n+=1
        # 발 기준점: 바닥에서 조금 위, 아래쪽 5분의 1의 가운데
        lo=ys>ys.max()-(ys.max()-ys.min())*.2;cx=(xs[lo].min()+xs[lo].max())/2/im.width;put({"id":f"{c}/{k}","sheets":[{"file":f"{c}/{k}/main.png","rows":1,"cols":1,"action":"idle","directions":["sw"],"cellAnchor":[round(cx,4),round((ys.max()-(ys.max()-ys.min())*.06)/im.height,4)]}]})
for k in sorted(os.listdir(R+'npcs')):
    im=Image.open(R+f'npcs/{k}/idle.png').convert('RGBA');a=np.array(im)[...,3]>=128;ys,xs=np.where(a);save(im,f'npcs/{k}/idle.png');n+=1;lo=ys>ys.max()-(ys.max()-ys.min())*.12
    put({"id":"npcs/"+k,"sheets":[{"file":f"npcs/{k}/idle.png","rows":1,"cols":1,"action":"idle","directions":["sw"],"cellAnchor":[round((xs[lo].min()+xs[lo].max())/2/im.width,4),round((ys.max()-4)/im.height,4)]}]})
for f in sorted(os.listdir(R+'textures')):
    im=Image.open(R+'textures/'+f).convert('RGB');im.save(E+'textures/'+f[:-4]+'.jpg',quality=90);d['textures'][f[:-4]]='textures/'+f[:-4]+'.jpg';n+=1
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1);print('넣은 그림',n,'· 리소스',len(d['resources']),'· 바닥',len(d['textures']))
