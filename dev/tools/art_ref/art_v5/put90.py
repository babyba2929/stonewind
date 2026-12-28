"""GPT 그림 90장(요청 v6 의 7, 8번): 짐승 10마리의 걷는 동작과 주인공 다섯의 갑옷 두 벌. 갑옷의 공격과 탑승은 armor_pose.py 가 만든 것을 쓴다(받은 폴더에 attack, ride 가 있으면 그것을 먼저 쓴다).
쓰는 법: python3 -I put90.py <받은 폴더> <game 폴더> <armor_pose 가 낸 폴더>"""
import json,os,sys,copy,numpy as np
from PIL import Image
R,G,A=[a.rstrip('/')+'/' for a in sys.argv[1:4]];E=G+'ext/';P=E+'resource-pack.json';d=json.load(open(P,encoding='utf8'));H={r['id']:r for r in d['resources']};n=0
def save(s,f):
    global n
    a=np.array(Image.open(s).convert('RGBA'));a[...,3]=np.where(a[...,3]>=128,255,0);a[a[...,3]==0]=0;os.makedirs(os.path.dirname(E+f),exist_ok=True);Image.fromarray(a).quantize(255,method=Image.Quantize.FASTOCTREE,dither=0).save(E+f);n+=1
W=[["sw","s"],["se","e"],["w","nw"],["n","ne"]]
for k in 'lion_green lion_tawny dino_blue dino_yellow sand brook flamecrest wavecrest lion_gold silverhorn'.split():
    r=H['pets/'+k];r['sheets']=[s for s in r['sheets'] if s['action']!='walk']
    for i in range(4):
        f=f'pets/{k}/walk{i+1}.png';save(R+f,f);r['sheets'].append({"file":f,"rows":2,"cols":4,"action":"walk","directions":W[i],"cellAnchor":[.5,.85]})
for k in('hero','hero2','hero3','hero4','hero5'):
    for a in(1,2):
        b=copy.deepcopy(H['characters/'+k]);i=f'characters/{k}_a{a}';b.update(id=i,lazy='hero',source='돌바람 부족용 ChatGPT 생성 (2026-12-26, 사용자 제공). 공격과 탑승은 그 그림의 갑옷을 옮겨 입힌 것');b.pop('name',None)
        for s in b['sheets']:
            f=s['file'].split('/')[-1];s['file']=f'{i}/{f}';src=R+f'{i}/{f}';save(src if os.path.exists(src) else A+f'{k}_a{a}/{f}',f'{i}/{f}')
        if i in H:d['resources'][d['resources'].index(H[i])]=b
        else:d['resources'].append(b)
        H[i]=b
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1);print('넣은 그림',n,'리소스',len(d['resources']))
