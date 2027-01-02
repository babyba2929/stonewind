"""v52 맘모스·보어·피그·와이번 16마리를 게임에 넣는다 (2027-01-03, 할 일 0-113). python3 dev/tools/art_v52/put.py
   dev/art_src/v52/<종류>_<빛깔>_idle|attack|react.webp → ext/pets/<종류>_<빛깔>/idle|attack|react.png, 타는 둘(맘모스, 와이번)은 ride_front.png 와 앉는 자리
   ext/resource-pack.json 에 펫 ID 로 올린다. 직접 넣은 원래 폴더(ext/pets/mammoth 따위)와 resource-pack.user.json 은 읽지도 바꾸지도 않는다
   그다음: hold.py 의 NEWART 확인 → node dev/tools/bake_ext.js http://localhost:8790/ ."""
import json,os
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))));SRC=f'{R}/dev/art_src/v52';EXT=f'{R}/ext'
# 폴더: (펫 ID, 이름)
ID={'mammoth_ice':('mammoth','아이스맘모스'),'mammoth_green':('mammoth_green','그린맘모스'),'mammoth_red':('mammoth_red','레드맘모스'),'mammoth_gold':('mammoth_gold','골드맘모스'),
 'boar_brown':('brownboar','브라운보어'),'boar_green':('greenboar','그린보어'),'boar_gold':('goldboar','골드보어'),'boar_spike':('horned_boar','스파이크보어'),
 'pig_peach':('apricot_pig','피치피그'),'pig_spot':('spotted_pig','점박피그'),'pig_green':('silver_pig','그린피그'),'pig_red':('red_pig','레드피그'),
 'wyvern_green':('wyvern_green','그린와이번'),'wyvern_blue':('wyvern_blue','블루와이번'),'wyvern_red':('wyvern','레드와이번'),'wyvern_gold':('wyvern_gold','골드와이번')}
SCALE=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'scale.json')))
D8=['sw','s','se','e','w','nw','n','ne'];MIR={'se':'sw','w':'e','ne':'nw'}
# 탄 사람 앞에 오는 곳(칸 안의 비율로 찍은 다각형)과 앉는 자리. 오른쪽을 보는 것은 왼쪽 것을 뒤집는다
ALL=[(0,0),(1,0),(1,1),(0,1)]
RIDE={'mammoth':{'sw':([(0,0),(.468,0),(.468,.295),(.512,.33),(.512,.405),(.7,.43),(1,.5),(1,1),(0,1)],(.575,.335)),'s':(ALL,(.5,.3)),
   'e':([(1,0),(.583,0),(.583,.43),(.35,.445),(0,.52),(0,1),(1,1)],(.415,.36)),'nw':([(0,.47),(1,.47),(1,1),(0,1)],(.535,.4)),'n':([(0,.47),(1,.47),(1,1),(0,1)],(.5,.4))},
 'wyvern':{'sw':(ALL,(.635,.415)),'s':(ALL,(.5,.285)),'e':(ALL,(.35,.445)),'nw':([(0,.53),(1,.53),(1,1),(0,1)],(.54,.47)),'n':([(0,.53),(1,.53),(1,1),(0,1)],(.5,.47))}}
flip=lambda P:[(1-x,y) for x,y in P]
def ride(kind,im):
    o=Image.new('RGBA',im.size);seats={}
    for i,d in enumerate(D8):
        P,(sx,sy)=RIDE[kind][MIR.get(d,d)]
        if d in MIR:P,sx=flip(P),1-sx
        seats[d]=[round(sx,4),round(sy,4)];X,Y=i%4*384,i//4*384;m=Image.new('L',(384*4,384*4));ImageDraw.Draw(m).polygon([(x*1536,y*1536) for x,y in P],fill=255);m=m.resize((384,384),Image.LANCZOS)
        c=im.crop((X,Y,X+384,Y+384));a=np.array(c);a[...,3]=(a[...,3]*(np.array(m)/255.)).astype(np.uint8);a[a[...,3]==0]=0;o.paste(Image.fromarray(a),(X,Y))
    return o,seats
pk=json.load(open(f'{EXT}/resource-pack.json',encoding='utf8'));L=pk['resources'];ids={'pets/'+v[0] for v in ID.values()};L[:]=[r for r in L if r['id'] not in ids]
for f,(k,n) in ID.items():
    kind=f.split('_')[0];d=f'{EXT}/pets/{f}';os.makedirs(d,exist_ok=True);p=f'pets/{f}/'
    for a in('idle','attack','react'):
        im=Image.open(f'{SRC}/{f}_{a}.webp').convert('RGBA');assert im.size==(1536,768),(f,a,im.size);im.save(f'{d}/{a}.png',optimize=True)
        if a=='idle':idle=im
    A={'cellAnchor':[.5,.85]};rc=lambda act,dr:{'file':p+'react.png','rows':2,'cols':4,'action':act,'directions':dr,**A}
    r={'id':'pets/'+k,'name':n,'sheets':[{'file':p+'idle.png','layout':'dir8','action':'idle',**A,'directions':D8},{'file':p+'attack.png','rows':2,'cols':4,'action':'attack','directions':['se','nw'],**A},
      rc('hit',['se','','','','nw','','','']),rc('death',['','se','se','','','nw','nw','']),rc('victory',['','','','se','','','','nw'])]}
    if kind in RIDE:
        o,seats=ride(kind,idle);o.save(f'{d}/ride_front.png',optimize=True);r['ride']={'enabled':True,'seats':seats,'riderBehind':[],'front':{'file':p+'ride_front.png','layout':'dir8'}}
    r.update({'scale':SCALE[k],'offsetX':0,'offsetY':0,'seat':0,'flip':False,'source':'돌바람 부족용 ChatGPT 생성 (2027-01-02, 저장소 주인 제공)','license':'프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요'});L.append(r)
json.dump(pk,open(f'{EXT}/resource-pack.json','w',encoding='utf8'),ensure_ascii=False);print(len(ID),'마리',len(L))
