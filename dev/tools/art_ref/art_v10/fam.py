"""새 펫 16가지(요청 v10)를 지·수·화·풍 네 가지 빛깔로 만든다. 받은 그림은 고치지 않는다.
받은 빛깔 그대로인 것이 org, 나머지는 털·껍질 같은 몸빛만 갈아 끼우고 눈, 배, 부리, 새싹, 발톱은 그대로 둔다.
빛깔 규칙은 게임과 같다: 초록·갈색 지, 파랑 수, 빨강 화, 노랑·하양 풍"""
import cv2,numpy as np
sm=lambda x,a,b:np.clip((x-a)/(b-a),0,1)            # a→b 로 0→1
def band(h,a,b,f=6):                                   # 색상 a~b 안이면 1 (가장자리 f 도 부드럽게)
    c=(a+b)/2;d=np.abs((h-c+180)%360-180);return np.clip(1-(d-(b-a)/2)/f,0,1)
# 목표 빛깔: 색상, 채도 바닥, 채도 배, 밝기 거듭제곱, 밝기 배
T={'e':(98,.42,.62,.92,1.0),'w':(208,.48,.62,.86,1.06),'f':(6,.58,.66,.90,1.04),'a':(45,.55,.62,.70,1.10)}
# 식구마다: org 원래 빛깔, m(h,s,v) 바꿀 자리, dh 색상 흔들림을 남기는 정도, 빛깔마다 덮어쓰는 값
dark=lambda v:sm(v,.05,.16)
F={
 'dotoram':dict(org='e',m=lambda h,s,v:band(h,8,42)*sm(s,.16,.34)*dark(v)),
 'dungji':dict(org='a',m=lambda h,s,v:np.maximum(band(h,27,58,4)*sm(s,.36,.48)*sm(v,.44,.56),band(h,37,58,3)*sm(s,.36,.48)*sm(v,.3,.42))*(1-band(h,14,28,3)*sm(s,.74,.84))),
 'dolpaeng':dict(org='e',m=lambda h,s,v:np.maximum(band(h,58,100,8)*sm(s,.45,.6),(1-sm(v,.62,.74))*.95)*dark(v)),
 'gaegol':dict(org='e',m=lambda h,s,v:band(h,56,110,4)*sm(s,.35,.5)*dark(v)),
 'bamtol':dict(org='e',m=lambda h,s,v:band(h,0,28,4)*sm(s,.45,.6)*(1-sm(v,.80,.92))*dark(v)),
 'dodomong':dict(org='a',m=lambda h,s,v:(1-band(h,28,52,4)*sm(s,.34,.44))*(1-band(h,-12,27,2)*sm(s,.55,.65)*sm(v,.5,.6))*dark(v)*(1-sm(v,.9,.98))),
 'ttangkko':dict(org='e',m=lambda h,s,v:(band(h,-10,24,6))*(1-sm(v,.50,.64))*sm(v,.06,.14)),
 'sorakong':dict(org='f',m=lambda h,s,v:np.maximum(band(h,4,33,3)*sm(s,.44,.56),band(h,14,33,2)*sm(s,.30,.40)*sm(v,.78,.86))*dark(v)),
 'jogaesudal':dict(org='e',m=lambda h,s,v:band(h,-6,30,6)*(1-sm(v,.62,.76))*sm(v,.07,.15)),
 'ppulpung':dict(org='e',m=lambda h,s,v:sm(s,.18,.3)*dark(v)),
 'neurit':dict(org='e',m=lambda h,s,v:band(h,33,110,4)*sm(s,.32,.44)*dark(v)),
 'sutneogul':dict(org='f',m=lambda h,s,v:np.maximum((1-sm(v,.50,.70)),band(h,-20,30)*sm(s,.55,.7))*sm(v,.05,.12)),
 'kongbat':dict(org='',m=lambda h,s,v:band(h,238,312,8)*sm(s,.08,.2)*dark(v)),
 'dolmari':dict(org='a',m=lambda h,s,v:np.maximum(band(h,25.5,58,2)*sm(s,.55,.66),band(h,30,58,2)*sm(s,.34,.46))*dark(v)),
 'mungsil':dict(org='a',m=lambda h,s,v:(1-sm(s,.34,.46))*sm(v,.28,.42)),
 'bamnun':dict(org='e',m=lambda h,s,v:band(h,0,34,6)*(1-sm(v,.66,.82))*dark(v)*(1-band(h,38,56)*sm(s,.7,.8))),
}
# 식구에 따라 다르게 줄 값 (빛깔: (색상, 채도 바닥, 채도 배, 거듭제곱, 배))
O={'dolpaeng':{'w':(205,.30,.45,.9,1.08),'f':(7,.50,.5,.85,1.08),'a':(45,.52,.5,.62,1.15)},
 'dodomong':{'e':(100,.26,.7,.95,1.0),'w':(208,.34,.7,.92,1.05),'f':(8,.40,.8,.92,1.05)},
 'mungsil':{'e':(96,.20,.6,1,.98),'w':(206,.26,.7,1,1.0),'f':(6,.28,.8,1,1.0)},
 'sutneogul':{'e':(104,.34,.5,.70,1.15),'w':(210,.42,.5,.66,1.22),'a':(44,.46,.5,.56,1.3)},
 'ttangkko':{'w':(210,.46,.5,.62,1.2),'f':(5,.56,.5,.64,1.2),'a':(43,.55,.5,.5,1.3)},
 'jogaesudal':{'w':(208,.46,.5,.66,1.2),'f':(6,.56,.5,.68,1.15),'a':(42,.55,.5,.52,1.28)},
 'kongbat':{'e':(105,.36,.7,.9,1.0),'w':(208,.46,.7,.9,1.05),'f':(4,.52,.7,.9,1.0),'a':(46,.60,.6,.55,1.2)}}
def recolor(im,k,el):
    q=F[k]
    if el==q['org']: return im
    a=im[...,3];hsv=cv2.cvtColor((im[...,:3].astype(np.float32)/255),cv2.COLOR_BGR2HSV);h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    w=(q['m'](h,s,v)*(a>0)).astype(np.float32);w=cv2.GaussianBlur(w,(3,3),0)
    H,sb,sk,gm,kv=O.get(k,{}).get(el) or T[el];sel=w>.5;hm=np.median(h[sel]) if sel.any() else 30
    dh=((h-hm+180)%360-180);nh=(H+np.clip(dh,-30,30)*.35)%360;ns=np.clip(sb+s*sk*.5,0,.95)*(1-.45*sm(v,.78,1.0));nv=np.clip(np.power(np.maximum(v,1e-4),gm)*kv,0,1)
    out=cv2.cvtColor(np.dstack([nh,ns,nv]).astype(np.float32),cv2.COLOR_HSV2BGR);o=im[...,:3].astype(np.float32)/255
    r=im.copy();r[...,:3]=np.clip((o*(1-w[...,None])+out*w[...,None])*255+.5,0,255);return r
