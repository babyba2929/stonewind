"""전투 움직임의 빠르기 견본(할 일 0-123). 같은 장면을 세 빠르기로 이어 보여 준다. 게임에는 들어가지 않는다: python3 dev/tools/pace_preview.py <나올 gif>"""
import sys,os,copy
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import hit_preview as H
I=[('attack',i) for i in range(4)];T0=copy.deepcopy(H.TM);fr=[]
for n,(m,t) in enumerate(((1,'보통'),(1.25,'조금 느리게'),(1.5,'많이 느리게'))):
    for w in T0:H.TM[w]={k:v*m for k,v in T0[w].items()}
    L=f'{n+1}번  {t}';p=H.scene('boar','pig',1,86,I,L)+H.scene('pig','boar',0,23,I,L)
    for f in p:
        d=H.ImageDraw.Draw(f);d.rectangle([0,0,780,62],fill=(60,42,28));d.text((20,7),L,font=H.F,fill=(255,236,170))
    print(L,len(p)/25,'초');fr+=p
pal=fr[20].quantize(160,dither=0);q=[x.quantize(palette=pal,dither=0) for x in fr];q[0].save(sys.argv[1],save_all=True,append_images=q[1:],duration=40,loop=0)
