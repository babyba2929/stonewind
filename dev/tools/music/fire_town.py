"""불씨골(불의 부족 마을) 음악. 웅장하고 우아하게: 하프와 피리로 조용히 시작해 호른과 현이 커지고, 모두가 함께한 뒤 다시 잦아들어 처음으로 이어진다.
쓰는 법: python3 fire_town.py 나올파일.wav  (라단조, 한 박 60/78초, 32마디)"""
import sys;from orch import *
BPM=78;GM=1.0;Q=60/BPM;BAR=4*Q;N=32;m=Mix(N*BAR+6);ml=Mix(N*BAR+6) # 반주와 가락을 따로 쌓아 균형을 잰다
T=lambda bar,beat=0:(bar-1)*BAR+beat*Q
# 화음: 마디 → [(박, 길이, 밑음, 위의 세 음)]
C={'Dm':('D',['D','F','A']),'Bb':('Bb',['Bb','D','F']),'F':('F',['F','A','C']),'C':('C',['C','E','G']),'Gm':('G',['G','Bb','D']),'A':('A',['A','C#','E']),'Am':('A',['A','C','E']),'C/E':('E',['C','E','G']),'F/A':('A',['F','A','C']),'D':('D',['D','F#','A']),'A7':('A',['A','C#','E','G']),'Bbm7':('Bb',['Bb','D','F','A']),'Gm7':('G',['G','Bb','D','F'])}
P=['Dm','Bb','F','C','Gm','Dm','Bbm7','A',  'Dm','C/E','F','Bb','Gm','Am','Bb','C',  'Dm','Bb','F','C','Dm','Gm','Bb:2 C:2','D',  'Bb','F/A','Gm7','Dm','Bb','C','Dm','A7']
CH=[]
for b,p in enumerate(P,1):
    x=0
    for q in p.split():
        n,l=(q.split(':')+[4])[:2];CH.append((b,x,float(l),n));x+=float(l)
pc=lambda s:nt(s+'4')%12
def near(pcs,lo,hi,k):
    """[lo,hi] 안에서 화음의 음을 아래부터 k개"""
    o=[x for x in range(lo,hi+1) if x%12 in pcs];s=max(1,(len(o)-1)//max(1,k-1));return o[:k] if len(o)<=k else o[::1][:k]
def low(name,lo): r=pc(C[name][0]);return next(x for x in range(lo,lo+12) if x%12==r)
# 마디마다 세기 (0~1)
E=[.30,.32,.34,.36,.38,.38,.42,.46, .52,.55,.58,.60,.62,.64,.70,.78, .92,.92,.95,.95,.96,.97,1.0,.86, .52,.48,.44,.42,.42,.44,.38,.34]
# 하프: 여덟째 음표 펼침. 모두가 함께할 때는 열여섯째로 물결친다
for b,x,l,n in CH:
    e=E[b-1];pcs=[pc(s) for s in C[n][1]];r=low(n,38);up=[r]+[q for q in range(r+5,r+40) if q%12 in pcs];n8=int(l*2)
    if b<=16 or b>=25:
        pt=[0,2,3,4,5,4,3,2] if b%2 else [0,2,3,5,6,5,4,3]
        for i in range(n8): m.note('harp',up[min(len(up)-1,pt[i%8])],T(b,x+i*.5),1.2,.42+e*.25+(.1 if i==0 else 0),.95 if b<=8 or b>=25 else .7)
    else:
        for i in range(int(l*4)): m.note('harp',up[min(len(up)-1,2+[0,1,2,3,4,5,6,7,8,7,6,5,4,3,2,1][i%16])],T(b,x+i*.25),.8,.6,.55)
# 현의 깔림: 바이올린 둘, 비올라 둘, 첼로, 콘트라베이스
for b,x,l,n in CH:
    e=E[b-1];pcs=[pc(s) for s in C[n][1]];t=T(b,x);d=l*Q+.12;hi=b>=17 and b<=24
    if b>=3:
        for q in [y for y in range(57 if not hi else 60,75) if y%12 in pcs][:2]: m.note('va',q,t,d,e*.8,.42+.22*e,swell=.25,at=.28)
        if b>=5:
            for q in [y for y in range(66 if not hi else 69,86) if y%12 in pcs][:2]: m.note('vn',q,t,d,e*.75,.30+.22*e,swell=.3,at=.32)
    r=low(n,36);m.note('vc',r+(12 if b<9 else 0) if r<48 else r,t,d,e*.85,.5+.3*e,swell=.2,at=.18);m.note('cb',low(n,30),t,d,e*.8,.55+.4*e,at=.12)
    if b>=9 and b<=24: m.note('vc',low(n,36)+7 if (low(n,36)+7)%12 in pcs else low(n,36)+12,t,d,e*.7,.34+.2*e,at=.2)
# 가락
A=[('A4',1),('D5',1.5),('E5',.5),('F5',1), ('F5',1.5),('E5',.5),('D5',1),('C5',1), ('A4',3),('C5',1), ('G4',2.5),('G4',.5),('A4',.5),('Bb4',.5), ('Bb4',1),('D5',1.5),('C5',.5),('Bb4',1), ('A4',2),('F4',1),('A4',1), ('D5',1.5),('C5',.5),('Bb4',1),('G4',1), ('A4',2),('C#5',1),('E5',1)]
Bm=[('D4',2),('A4',2), ('G4',1.5),('F4',.5),('E4',1),('C4',1), ('F4',1),('A4',1),('C5',2), ('D5',2),('C5',1),('Bb4',1), ('Bb4',1.5),('A4',.5),('G4',2), ('A4',1),('C5',2),('A4',1), ('D5',2),('F5',2), ('E5',2),('C5',1),('E5',1)]
Cm=[('D5',1),('A5',2),('G5',.5),('F5',.5), ('F5',1.5),('E5',.5),('D5',2), ('C5',1),('F5',1),('A5',2), ('G5',1.5),('F5',.5),('E5',1),('C5',1), ('D5',1),('A5',1.5),('Bb5',.5),('A5',1), ('Bb5',1),('A5',1),('G5',1),('F5',1), ('F5',2),('G5',1),('E5',1), ('D5',4)]
Dm_=[('D5',1),('F5',1.5),('E5',.5),('D5',1), ('C5',3),('A4',1), ('Bb4',1),('D5',1.5),('C5',.5),('Bb4',1), ('A4',4), ('Bb4',1),('C5',1),('D5',2), ('E5',2),('G5',1),('E5',1), ('D5',3.5),(None,.5), (None,4)]
def tune(k,L,bar,g,vel,tr=0,leg=.06,sw=.25):
    x=0
    for s,l in L:
        if s:
            q=nt(s)+tr;ml.note(k,q,T(bar,x),l*Q+leg,vel*(.92+.16*(x%4==0)),g,swell=sw if l>=1.5 else 0)
        x+=l
# 1절: 플루트. 뒤 네 마디는 오보에가 한 옥타브 아래로 겹친다
tune('fl',A,1,1.7,.62);tune('ob',A[15:],5,.6,.5)
# 2절: 호른과 첼로가 넓게, 플루트가 끝마디마다 대답한다
HB=Bm[:-5]+[('Bb4',2),('D5',2),('C5',2),('G4',1),('C5',1)] # 끝의 높은 음은 바이올린에 맡기고 호른은 화음
tune('hn',HB,9,1.55,.64,leg=.1);tune('vc',Bm[:-5],9,.85,.7,leg=.1)
for b,L in((10,[('E5',.5),('G5',.5),('C6',1)]),(12,[('F5',.5),('A5',.5),('D6',1)]),(14,[('E5',.5),('A5',.5),('C6',1)])):
    x=2
    for s,l in L:ml.note('fl',s,T(b,x),l*Q+.05,.5,.5);x+=l
tune('vn',Bm[-5:],15,1.1,.78,leg=.1)
# 3절: 바이올린이 가락을 높이, 호른과 트럼펫이 한 옥타브 아래로 함께
tune('vn',Cm,17,1.45,.95,leg=.1);tune('vn',Cm,17,.6,.9,tr=-12,leg=.1);tune('hn',Cm,17,1.0,.88,tr=-12,leg=.08);tune('tp',Cm,17,.40,.62,leg=.04);tune('fl',Cm,17,.34,.7)
# 4절: 오보에로 잦아들고 플루트가 마지막을 받는다
tune('ob',Dm_[:11],25,1.9,.6);tune('fl',Dm_[:11],25,.55,.5);tune('fl',Dm_[11:],29,2.0,.55)
m.note('gl','A5',T(28,2),1,.5,.5);m.note('gl','D6',T(31,2),1,.5,.55)
# 금관의 화음 (2절 끝부터)
for b,x,l,n in CH:
    if 15<=b<=24:
        pcs=[pc(s) for s in C[n][1]];e=E[b-1];t=T(b,x);d=l*Q+.05;up=[y for y in range(46,64) if y%12 in pcs]
        for q in up[1:3]: m.note('tb',q,t,d,.35+.45*e,.30+.24*e,swell=.15,at=.09)
        m.note('tu',low(n,34),t,d,.35+.4*e,.34+.26*e,at=.07);m.note('hn',up[min(3,len(up)-1)]+0,t,d,.5*e+.2,.26+.18*e,at=.1)
# 현을 튕기듯 짧게 켜는 여덟째 음표: 2절부터 앞으로 나아가는 힘
for b,x,l,n in CH:
    if 9<=b<=23:
        pcs=[pc(s) for s in C[n][1]];e=E[b-1];r=low(n,38);v=[y for y in range(55,70) if y%12 in pcs]
        for i in range(int(l*2)):
            ac=1.25 if (int(x*2)+i)%8 in(0,3,6) else .8
            m.note('vcs',r+(12 if (i%4)==3 else 0),T(b,x+i*.5),.16,.4+.4*e,ac*(.26+.3*e));m.note('vas',v[[0,1,2,1][i%4]%len(v)],T(b,x+i*.5),.14,.35+.4*e,ac*(.18+.26*e))
            if b>=17: m.note('vns',v[[1,2,0,2][i%4]%len(v)]+12,T(b,x+i*.5+.25),.12,.6,.16*ac)
# 북: 부족의 맥박. 조용한 곳은 통나무 북과 큰북이 낮게, 큰 곳은 팀파니와 큰북
BD=lambda b,x,g,v=5:m.hit(f'BDrumNewhit_v{v}_rr*',T(b,x),g,.0,.42)
def timp(b,x,name,g,v=3):
    m.hit(f'Timpani/Timpani{TI[name][0]}_Hit_v{v}_rr*',T(b,x),g,-.06,.4,rate=TI[name][1])
import numpy as np
def f0(path):
    x,sr=sf.read(path,always_2d=True);x=x.mean(1)[int(.15*sr):int(.15*sr)+32768];X=np.abs(np.fft.rfft(x*np.hanning(len(x)),1<<18));f=np.fft.rfftfreq(1<<18,1/sr);k=(f>60)&(f<190);return f[k][np.argmax(X[k])]
TF={i:f0(glob.glob(R+f'Percussion/Timpani/Timpani{i}_Hit_v3_rr1*')[0]) for i in range(1,6)}
TI={}
for nm in('D2','E2','F2','G2','A2','Bb2','C3','D3'):
    f=440*2**((nt(nm)-69)/12);i=min(TF,key=lambda j:abs(np.log2(f/TF[j])));TI[nm]=(i,f/TF[i])
print({i:round(69+12*np.log2(v/440),2) for i,v in TF.items()},{k:(v[0],round(v[1],3)) for k,v in TI.items()})
rt={'D':'D3','Bb':'Bb2','F':'F2','C':'C3','G':'G2','A':'A2','E':'E2'}
for b in range(1,N+1):
    e=E[b-1]
    if b<=8 or b>=25:
        BD(b,0,.34+.2*e,3)
        if b not in(1,31,32): BD(b,2.5,.2+.1*e,2)
        if 3<=b<=8 or 25<=b<=29:
            for x,h,g in((1,'Lo',.14),(1.5,'Hi',.10),(2,'Lo',.12),(3,'Hi',.13),(3.5,'Hi',.08)): m.hit(f'LogDrum{h}_MedM_v2_rr*',T(b,x),g,.3 if h=='Hi' else -.3,.45)
    elif b<=16:
        for x,g in((0,.62),(1.5,.36),(2,.5),(3.5,.3)): BD(b,x,g*(.7+.5*e),4)
        for x,h,g in((.5,'Hi',.1),(1,'Lo',.14),(2.5,'Hi',.11),(3,'Lo',.15)): m.hit(f'LogDrum{h}_MedM_v3_rr*',T(b,x),g,.3 if h=='Hi' else -.3,.4)
    else:
        for x,g in((0,1.0),(1.5,.55),(2,.8),(3,.5),(3.5,.5)): BD(b,x,g*.86,6)
for b,x,l,n in CH:
    if 9<=b<=24:
        e=E[b-1];r=rt[C[n][0]];timp(b,x,r,.34+.4*e)
        if l==4 and b<24: timp(b,x+2.5,r,.2+.26*e);timp(b,x+3,r,.24+.3*e)
for i in range(16): timp(16,2+i/8,'C3',.10+.045*i)
m.hit('susCymb1-cresc-Median_v1.wav',T(17)-2.6,.42,.2,.5)
for b,g in((17,.5),(21,.4),(24,.34)): m.hit('susCymb1-hit_%s_rr*.wav'%('fff' if b==17 else 'f'),T(b),g,.22,.5,dur=5)
m.hit('susCymb1-cresc-Median_v1.wav',T(24)-2.6,.2,.2,.5);m.hit('BellTree_Stroke2_v1*',T(24,3),.10,.3,.6);m.hit('BellTree_Stroke1_v1*',T(32,2.6),.10,-.3,.6)
for b in(1,5,25,29): m.hit('Triangle3-HitFM_v1*',T(b),.07,.4,.6)
# 끝 마디: 하프가 훑어 올라가 처음으로 이어진다
for i,s in enumerate(['A3','C#4','E4','G4','A4','C#5','E5','G5']): m.note('harp',s,T(32,2+i*.25),1.4,.5,.8)
def rs(z,a,b): q=z.d[int(T(a)*SR):int(T(b)*SR)]+z.w[int(T(a)*SR):int(T(b)*SR)];q=sosfilt(butter(4,(330,3500),'band',fs=SR,output='sos'),q,axis=0);return 20*np.log10(np.sqrt((q**2).mean())+1e-9)
for nm,a,b in(('1절',1,9),('2절',9,17),('3절',17,25),('4절',25,32)): print(nm,'가락',round(rs(ml,a,b),1),'반주',round(rs(m,a,b),1))
m.d+=ml.d*GM;m.w+=ml.w*GM;y=master(m,N*BAR,wet=.82);sf.write(sys.argv[1],y,SR,subtype='PCM_16');print(round(N*BAR,2),'초','peak',round(float(abs(y).max()),3))
