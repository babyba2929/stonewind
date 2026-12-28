"""새 펫 16가지의 빛깔을 두세 가지 색으로 나눠 칠한다 (12-28, 둘째 판). 첫째 판(fam.py)은 색상만 돌려 밋밋했다.
한 마리를 몸(위에서 아래로 두 색이 이어짐), 밝은 곳(배·얼굴), 장식(둥지·이끼·뿔·꼬리불) 셋으로 나누고
저마다 어두움→가운데→밝음의 색띠로 다시 칠한다. 그림의 결과 명암은 받은 그대로 쓴다"""
import cv2,numpy as np
from fam import sm,band,F as F0
hx=lambda s:np.array([int(s[i:i+2],16) for i in(0,2,4)],np.float32)/255
R={ # 어두움, 가운데, 밝음
 'navy':'0a1a4a 1f4fc0 74baff','aqua':'08405f 1fa3da b4f3ff','ice':'41719f b4dff7 ffffff','teal':'04393d 129a90 a2f5da',
 'crim':'3a0510 c8141f ff7a4e','flame':'6a1604 f4601a ffd860','wine':'22040c 7c0f22 e04a3c','ember':'100a10 3b2830 97757a','cream':'8a5a34 f4dcaa fffaea',
 'gold':'693704 f2aa10 ffee94','lemon':'8c6a0c ffdf3c fffcd2','white':'70788c e4eaf2 ffffff','bronze':'2e1804 8c5210 f0b850','char':'0b0d16 2c3346 7f8fae',
 'forest':'08290f 258238 9fe65c','lime':'274706 8ccf24 f1ff96','jade':'06332a 1f9a6a b6f7c4','bark':'1d0f06 5d3a1c c09058','moss':'1c2f08 5f8f1e c8e070','navy2':'081446 2a62cc f2faff','crim2':'2a040c d0281c fff0c4','gold2':'4a2404 d8900e fffbe0'}
def lut(n):
    c=np.stack([hx(q) for q in R[n].split()]).reshape(1,3,3);lab=cv2.cvtColor(c,cv2.COLOR_RGB2Lab)[0];t=np.linspace(0,1,256);p=[0,.5,1];o=np.stack([np.interp(t,p,lab[:,i]) for i in range(3)],1).astype(np.float32)
    return cv2.cvtColor(o.reshape(1,256,3),cv2.COLOR_Lab2BGR)[0]
L={k:lut(k) for k in R}
dark=lambda v:sm(v,.04,.13)
# m 몸, s 밝은 곳(배, 얼굴), c 장식. 겹치면 c, m, s 차례로 이긴다. g 몸의 두 색이 바뀌는 높이(위 0, 아래 1)
Z={
 'dotoram':dict(m=lambda h,s,v:band(h,4,46)*sm(s,.16,.28)*dark(v),g=(.25,.8)),
 'dungji':dict(m=lambda h,s,v:band(h,20,60,4)*sm(s,.30,.42)*dark(v)*(1-band(h,14,29,2)*sm(s,.76,.86)),g=(.12,.75)),
 'dolpaeng':dict(m=lambda h,s,v:(1-band(h,55,105,8)*sm(s,.4,.55))*dark(v),c=lambda h,s,v:band(h,55,105,8)*sm(s,.4,.55)*dark(v),g=(.35,.85)),
 'gaegol':dict(m=lambda h,s,v:band(h,54,112,4)*sm(s,.35,.5)*dark(v),s=lambda h,s,v:sm(v,.6,.75)*(1-band(h,38,50)*sm(s,.7,.85)),g=(.1,.75)),
 'bamtol':dict(m=lambda h,s,v:band(h,0,29,4)*sm(s,.48,.62)*(1-sm(v,.80,.92))*dark(v),g=(.05,.8)),
 'dodomong':dict(m=lambda h,s,v:(1-band(h,30,52,3)*sm(s,.36,.46)*sm(v,.35,.5))*dark(v)*(1-sm(v,.93,.99)*(1-sm(s,.04,.1))),g=(.15,.85)),
 'ttangkko':dict(m=lambda h,s,v:band(h,-14,36,6)*(1-sm(v,.56,.7))*sm(v,.03,.09)*(1-band(h,-30,12,4)*sm(v,.5,.6)),g=(.2,.95)),
 'sorakong':dict(m=lambda h,s,v:F0['sorakong']['m'](h,s,v),c=lambda h,s,v:band(h,46,90,5)*sm(s,.3,.45)*dark(v),s=lambda h,s,v:band(h,28,50,6)*(1-sm(s,.42,.55))*sm(v,.2,.35),g=(.4,.95),sw=.45),
 'jogaesudal':dict(m=lambda h,s,v:F0['jogaesudal']['m'](h,s,v),g=(.15,.9)),
 'ppulpung':dict(m=lambda h,s,v:sm(s,.18,.3)*(1-band(h,62,110,6)*sm(s,.45,.6))*dark(v),c=lambda h,s,v:band(h,62,110,6)*sm(s,.45,.6)*dark(v),g=(.1,.85)),
 'neurit':dict(m=lambda h,s,v:band(h,33,110,4)*sm(s,.32,.44)*dark(v),g=(.1,.95)),
 'sutneogul':dict(m=lambda h,s,v:(1-sm(v,.50,.68))*sm(v,.03,.08),c=lambda h,s,v:band(h,-22,34)*sm(s,.55,.7)*sm(v,.12,.25),g=(.1,.9)),
 'kongbat':dict(m=lambda h,s,v:band(h,236,304,6)*sm(s,.05,.12)*dark(v)*(1-sm(v,.74,.86)),c=lambda h,s,v:np.maximum(band(h,306,392,6),sm(v,.74,.86))*dark(v),g=(.1,.9)),
 'dolmari':dict(m=lambda h,s,v:F0['dolmari']['m'](h,s,v),g=(.05,.7)),
 'mungsil':dict(m=lambda h,s,v:(1-sm(s,.34,.46))*sm(v,.2,.34),c=lambda h,s,v:sm(s,.36,.48)*dark(v)*(1-sm(v,.75,.85)),g=(.15,.95)),
 'bamnun':dict(m=lambda h,s,v:(1-band(h,36,58)*sm(s,.62,.74))*dark(v),g=(.1,.95)),
}
# 빛깔마다 (몸 위, 몸 아래, 밝은 곳, 장식). - 는 그대로
P={'e':('forest','lime','cream','bark'),'w':('navy','aqua','ice','teal'),'f':('crim','flame','cream','ember'),'a':('gold','lemon','white','forest')}
Q={'dotoram':{'w':('navy2','aqua','-','-'),'f':('crim2','flame','-','-'),'a':('gold2','gold','-','-')},
 'dungji':{'e':('forest','lime','-','-'),'w':('navy','aqua','-','-'),'f':('crim','flame','-','-')},
 'dolpaeng':{'w':('navy','ice','-','teal'),'f':('wine','cream','-','flame'),'a':('gold','cream','-','forest')},
 'gaegol':{'w':('navy','aqua','ice','-'),'f':('wine','flame','lemon','-'),'a':('gold','lemon','white','-')},
 'bamtol':{'w':('navy2','aqua','-','-'),'f':('wine','flame','-','-'),'a':('gold2','gold','-','-')},
 'dodomong':{'e':('forest','lime','-','-'),'w':('navy','aqua','-','-'),'f':('wine','flame','-','-')},
 'ttangkko':{'w':('navy','aqua','-','-'),'f':('wine','flame','-','-'),'a':('bronze','lemon','-','-')},
 'sorakong':{'e':('forest','lime','-','jade'),'w':('navy','aqua','-','teal'),'a':('gold','lemon','-','forest')},
 'jogaesudal':{'w':('navy','aqua','-','-'),'f':('wine','flame','-','-'),'a':('bronze','gold','-','-')},
 'ppulpung':{'w':('navy','aqua','-','ice'),'f':('ember','crim','-','flame'),'a':('bronze','gold','-','lemon')},
 'neurit':{'w':('navy','aqua','-','-'),'f':('wine','flame','-','-'),'a':('bronze','gold','-','-')},
 'sutneogul':{'e':('char','forest','-','lime'),'w':('char','navy','-','aqua'),'a':('bark','bronze','-','lemon')},
 'kongbat':{'e':('forest','jade','-','lime'),'w':('navy','navy','-','ice'),'f':('wine','crim','-','flame'),'a':('bronze','gold','-','cream')},
 'dolmari':{'e':('forest','lime','-','-'),'w':('navy','aqua','-','-'),'f':('wine','crim','-','-')},
 'mungsil':{'e':('lime','cream','-','bark'),'w':('navy','ice','-','navy'),'f':('crim','cream','-','ember')},
 'bamnun':{'w':('navy2','navy2','-','-'),'f':('crim2','crim2','-','-'),'a':('gold2','gold2','-','-')}}
ORG={k:F0[k]['org'] for k in F0}
def _hsv(im):
    q=cv2.cvtColor(im[...,:3].astype(np.float32)/255,cv2.COLOR_BGR2HSV);return q[...,0],q[...,1],q[...,2]
def masks(im,k):
    h,s,v=_hsv(im);a=(im[...,3]>0).astype(np.float32);z=Z[k];n=np.zeros_like(a);c=z['c'](h,s,v)*a if 'c' in z else n;m=z['m'](h,s,v)*a*(1-c);b=z['s'](h,s,v)*a*(1-c-m).clip(0,1) if 's' in z else n
    return [cv2.GaussianBlur(q.astype(np.float32),(3,3),0) for q in(m,b,c)]
def lum(im): return cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2GRAY).astype(np.float32)/255
def rng(im,k): # 자리마다 밝기 범위 (서 있는 그림에서 한 번만 재고 다른 동작에도 쓴다)
    l=lum(im);o=[]
    for q in masks(im,k):
        x=l[q>.6];o.append((float(np.percentile(x,3)),float(np.percentile(x,50)),float(np.percentile(x,98))) if x.size>400 else (0,.5,1))
    return o
def tone(l,r):
    a,b,c=r;return np.where(l<b,.5*(l-a)/max(.02,b-a),.5+.5*(l-b)/max(.02,c-b)).clip(0,1)
def recolor(im,k,e,r,rows=2,cols=4):
    if e==ORG[k]:return im
    A,B,S,C=(Q.get(k,{}).get(e)) or P[e];m,b,c=masks(im,k);l=lum(im);H,W=l.shape;gy=np.zeros_like(l);ch,cw=H//rows,W//cols
    for y in range(rows):
        for x in range(cols):
            q=im[y*ch:(y+1)*ch,x*cw:(x+1)*cw,3]>40;ys=np.where(q.any(1))[0]
            if len(ys):gy[y*ch:(y+1)*ch,x*cw:(x+1)*cw]=((np.arange(ch)-ys[0])/max(1,ys[-1]-ys[0]))[:,None]
    g0,g1=Z[k]['g'];g=sm(gy,g0,g1)[...,None];o=im[...,:3].astype(np.float32)/255;out=o.copy()
    ix=lambda r:(tone(l,r)*255).astype(np.uint8)
    t=ix(r[0]);M=L[A][t]*(1-g)+L[B][t]*g;out=out*(1-m[...,None])+M*m[...,None]
    if S!='-':w=b[...,None]*Z[k].get('sw',.8);out=out*(1-w)+L[S][ix(r[1])]*w
    if C!='-':w=c[...,None];out=out*(1-w)+L[C][ix(r[2])]*w
    q=im.copy();q[...,:3]=(out*255+.5).clip(0,255);return q
