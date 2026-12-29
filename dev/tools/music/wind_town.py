"""바람의 부족 마을 시안 2. 빠른 춤곡. 바이올린 한 대가 쉬지 않고 내달리고 플루트와 피콜로가 따라붙는다. 튕기는 현과 탬버린만 받쳐 가볍다.
라장조 8분의 6박자(지그), 가운데에서 하늘이 트이듯 넓어졌다가 한 음 높은 마장조로 다시 달린다"""
import sys;from band import *
PA=['D','D','G','A','D','Bm','G:3 A:3','D'];PB=['Bm','A','G','D','Bm','A','G:3 A:3','D'];PC=['G','G','A','A','F#m','F#m','Bm','Bm','G','G','A','A','C','C','B','B'];PE=['E','E','A','B','E','C#m','A:3 B:3','E'];PF=['C#m','B','A','E','C#m','B','A:3 B:3','E'];PZ=['E','E','D','D','C','C','A','A7']
s=Band(6,60/(114*3),PA*2+PB*2+PC+PE+PF+PZ,'a'*8+'b'*8+'a'*8+'b'*8+'c'*16+'b'*16+'z'*8,[.5]*8+[.6]*8+[.6]*8+[.7]*8+[.8]*8+[.95]*8+[.85]*16+[.75,.7,.65,.6,.55,.5,.5,.55]);U=s.u;m=s.m
def E8(t): return [(q,1) for q in t.split()]
A=E8('F#5 A5 F#5 D5 F#5 A5')+[('B5',2),('A5',1),('F#5',2),('D5',1)]+E8('G5 B5 G5 D5 G5 B5')+[('A5',2),('G5',1),('E5',3)]+E8('F#5 A5 F#5 D5 F#5 A5')+[('B5',1),('C#6',1),('D6',1),('B5',2),('F#5',1)]+E8('G5 F#5 G5 E5 C#5 E5')+[('D5',4),(None,1),('A4',1)]
B=[('D6',2),('B5',1)]+E8('F#5 B5 D6')+[('C#6',2),('A5',1)]+E8('E5 A5 C#6 B5 A5 G5 D5 G5 B5')+[('A5',3),('F#5',2),('A5',1)]+E8('D6 C#6 B5 F#5 B5 D6')+[('E6',2),('C#6',1)]+E8('A5 C#6 E6 D6 B5 G5 A5 C#6 E5')+[('D6',3),('D5',2),(None,1)]
S=[('B5',6),('D6',3),('B5',3),('C#6',6),('A5',3),('E5',3),('A5',6),('C#6',3),('A5',3),('B5',6),('F#5',3),('B5',3),('D6',6),('B5',3),('D6',3),('E6',6),('C#6',3),('E6',3),('E6',6),('G5',3),('C6',3),('D#6',6),('F#5',3),('B5',3)]
Zt=E8('E6 B5 G#5 E5 G#5 B5 G#5 B5 E6')+[('B5',3)]+E8('D6 A5 F#5 D5 F#5 A5 F#5 A5 D6')+[('A5',3)]+E8('C6 G5 E5 C5 E5 G5 E5 G5 C6')+[('G5',3)]+E8('A5 E5 C#5 A4 C#5 E5 G5 E5 C#5')+[('A4',2),('A4',1)]
for n,L,b in(('A',A,1),('B',B,17),('S',S,33),('Z',Zt,65)):s.check(L,b,n)
def fiddle(L,b,g=1,tr=0):
    s.tune('sv',L,b,1.35*g,.8,tr=tr,leg=.035,sw=0);s.tune('svs',L,b,.55*g,.75,tr=tr)
fiddle(A,1);fiddle(A,9);s.tune('fls',A,9,1.1,.75);fiddle(B,17);fiddle(B,25);s.tune('fls',B,25,1.0,.75);s.tune('pic',B,25,.42,.6,leg=.02)
# 가운데: 바이올린들이 길게 날고 호른이 아래에서 받친다. 플루트는 잔바람처럼 계속 돈다
s.tune('vn',S,33,1.9,.9,leg=.12,sw=.3);s.tune('hn',S,33,1.35,.85,tr=-12,leg=.1,sw=.3);s.tune('vn',S,33,.8,.85,tr=-12,leg=.12,sw=.3)
for b,x,l,n in s.CH:
    if 33<=b<=48:
        t=s.tones(n,72,93)
        for i in range(6): m.note('fls',t[[0,1,2,3,2,1][i]%len(t)],s.T(b,i),.1,.6,.42)
fiddle(A,49,1.05,2);s.tune('fls',A,49,1.0,.8,tr=2);s.tune('pic',A,49,.42,.6,tr=2,leg=.02);fiddle(B,57,1.05,2);s.tune('fls',B,57,1.0,.8,tr=2);s.tune('pic',B,57,.42,.6,tr=2,leg=.02)
s.tune('fls',Zt,65,1.3,.7);s.tune('sv',Zt,65,.75,.55,leg=.03,sw=0)
# 받침: 콘트라베이스를 튕기고(1, 4), 현이 엇박에 살짝 튕긴다(3, 6). 비올라는 풀피리처럼 한 음을 계속 문지른다
for b,x,l,n in s.CH:
    z=s.sec[b-1];r=s.low(n,33);t=s.tones(n,57,74);e=s.E[b-1]
    for o in range(0,int(l),3):
        T=s.T(b,x+o);m.note('cbp',r if (o+x)%6==0 else (s.tones(n,r+5,r+11) or [r])[0],T,.5,.75,.95)
        for q in t[:3]: m.note('pz',q,T+2*U,.3,.6,.4)
        if z!='a': m.note('vcp',r+12,T,.4,.6,.45)
    if z in'bz':
        for i in range(int(l)): m.note('vas',t[[2,1,2][i%3]%len(t)],s.T(b,x+i),.1,.5,.2)
    if z in'cb' and b>=25:
        for q in s.tones(n,69,85)[:2]: m.note('vnt',q,s.T(b,x),l*U+.2,.4,.2 if z=='b' else .3)
    if z=='c':
        for q in s.tones(n,55,69)[:3]: m.note('va',q,s.T(b,x),l*U+.15,.8,.34,at=.2)
        m.note('vc',s.low(n,38),s.T(b,x),l*U+.15,.85,.5,at=.15);m.note('cb',s.low(n,30),s.T(b,x),l*U+.1,.8,.45,at=.1)
for b in range(1,s.N+1):
    z=s.sec[b-1];k=.8 if b<=8 else 1
    if b<=4: pat=((0,.10),(3,.10))
    else: pat=((0,.14),(2,.08),(3,.13),(5,.09)) if z!='c' else ((0,.13),(1,.05),(2,.08),(3,.12),(4,.05),(5,.08))
    for x,g in pat: m.hit(f'Tamb1-Hit_v{2 if x in(0,3) else 1}_rr*',s.T(b,x),g*k,.4,.3)
    if b>=9 and z!='c':
        for x,g in((0,.26),(2,.14),(3,.2),(5,.16)): m.hit('Conga-Tap1_v1_rr*' if x in(2,5) else 'Quinto-HitN_v1_rr*',s.T(b,x),g*.7,-.2,.25)
    if z=='c' or 49<=b<=64: m.hit('BDrumNewhit_v3_rr*',s.T(b),.34,0,.35);m.hit('BDrumNewhit_v2_rr*',s.T(b,3),.2,0,.35)
    if b%4==1: m.hit('Triangle3-HitFM_v1*',s.T(b),.09,.4,.5)
for i,q in enumerate(['D4','F#4','G4','B4','D5','G5']): m.note('harp',q,s.T(32,i),1.0,.6,.7)
for i,q in enumerate(['F#4','B4','D#5','F#5','B5','D#6']): m.note('harp',q,s.T(48,i),1.0,.6,.7)
s.swell(33,.3);s.crash(33,.2,'f');s.swell(41,.24);s.swell(49,.34);s.crash(49,.26,'f');s.bell(72,2,1,.1);s.bell(32,3,2,.09)
if __name__=='__main__':s.out(sys.argv[1],(('춤',1,17),('춤2',17,33),('하늘',33,49),('높은 춤',49,65),('끝',65,72)),wet=.62,rt=1.9,air=.4,mg=0.66)
