"""새 펫 16가지(요청 v10, 48장)를 네 빛깔로 만들어 game/ext/pets/<이름>_<e·w·f·a> 에 넣고 resource-pack.json 에 적는다. 받은 파일은 고치지 않는다.
쓰는 법: python3 -I put_v10.py <푼 폴더> <game 폴더>"""
import json,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import cv2,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from fam2 import Z as F,recolor,rng
R,G=sys.argv[1].rstrip('/')+'/pets/',sys.argv[2].rstrip('/')+'/';E=G+'ext/';P=E+'resource-pack.json'
SRC='돌바람 부족용 ChatGPT 생성 (2026-12-28, 사용자 제공)';LIC='프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요'
D8=["sw","s","se","e","w","nw","n","ne"]
def one(k):
    r=rng(cv2.imread(f'{R}{k}/idle.png',-1),k)
    for s in('idle','attack','react'):
        im=cv2.imread(f'{R}{k}/{s}.png',-1)
        for e in 'ewfa':
            a=cv2.cvtColor(recolor(im,k,e,r),cv2.COLOR_BGRA2RGBA);a[...,3]=np.where(a[...,3]>=128,255,0);a[a[...,3]==0]=0
            os.makedirs(f'{E}pets/{k}_{e}',exist_ok=True);Image.fromarray(a).quantize(255,method=Image.Quantize.FASTOCTREE,dither=0).save(f'{E}pets/{k}_{e}/{s}.png')
    return k
if __name__=='__main__':
    with ProcessPoolExecutor(2) as x:
        for k in x.map(one,F): print(k,end=' ',flush=True)
    d=json.load(open(P,encoding='utf8'));ids={r['id']:i for i,r in enumerate(d['resources'])}
    for k in F:
        for e in 'ewfa':
            f=f'pets/{k}_{e}/';A=lambda s,a,dirs:{"file":f+s,"rows":2,"cols":4,"action":a,"directions":dirs,"cellAnchor":[.5,.85]}
            r={"id":f[:-1],"sheets":[{"file":f+"idle.png","layout":"dir8","action":"idle","directions":D8,"cellAnchor":[.5,.85]},A("attack.png",'attack',["se","nw"]),A("react.png",'hit',["se","","","","nw","","",""]),A("react.png",'death',["","se","se","","","nw","nw",""]),A("react.png",'victory',["","","","se","","","","nw"])],"flip":False,"source":SRC,"license":LIC}
            if r['id'] in ids: d['resources'][ids[r['id']]]=r
            else: d['resources'].append(r)
    json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1);print('\n리소스',len(d['resources']))
