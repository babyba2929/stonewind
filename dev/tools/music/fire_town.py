"""불씨골(불의 부족 마을) 음악. 밝고 웅장하게 (사용자 요청, 12-29: 첫 시안은 라단조라 우울하다고 함). 라장조, 한 박 60/100초, 36마디
플루트가 경쾌하게 열고 → 호른과 첼로가 넓게 → 모두가 함께 → 한 번 더 치솟고 → 다시 가볍게 처음으로. 쓰는 법: python3 fire_town.py 나올파일.wav"""
import sys;from orch import *
BPM=100;Q=60/BPM;BAR=4*Q;N=36;m=Mix(N*BAR+5);ml=Mix(N*BAR+5) # 반주와 가락을 따로 쌓아 균형을 잰다
T=lambda bar,beat=0:(bar-1)*BAR+beat*Q
C={'D':('D',['D','F#','A']),'A':('A',['A','C#','E']),'A/C#':('C#',['A','C#','E']),'Bm':('B',['B','D','F#']),'G':('G',['G','B','D']),'D/F#':('F#',['D','F#','A']),'Em':('E',['E','G','B']),'Em7':('E',['E','G','B','D']),'A7':('A',['A','C#','E','G']),'Bb':('Bb',['Bb','D','F']),'C':('C',['C','E','G']),'Asus':('A',['A','D','E'])}
P=['D','A/C#','Bm','G','D/F#','G','Em7','A',  'G','D/F#','Em','D','G','A','Bm','A',  'D','A/C#','Bm','G','D/F#','G','Em:2 A:2','D',  'Bb','C','D','A',  'D','A/C#','Bm','G','D/F#','Em7','G:2 A:2','A7']
CH=[]
for b,p in enumerate(P,1):
    x=0
    for q in p.split():
        n,l=(q.split(':')+[4])[:2];CH.append((b,x,float(l),n));x+=float(l)
pc=lambda s:nt(s+'4')%12
def low(name,lo): r=pc(C[name][0]);return next(x for x in range(lo,lo+12) if x%12==r)
def tones(n,lo,hi): p=[pc(s) for s in C[n][1]];return [y for y in range(lo,hi+1) if y%12 in p]
E=[.40,.42,.44,.46,.48,.50,.54,.58, .56,.58,.60,.62,.66,.70,.76,.84, .92,.92,.94,.95,.95,.96,.98,.98, 1.0,1.0,1.0,.80, .50,.48,.48,.48,.46,.46,.48,.50]
big=lambda b:17<=b<=28;light=lambda b:b<=8 or b>=29
# 하프: 가벼운 곳은 톡톡 튀는 펼침, 큰 곳은 물결
for b,x,l,n in CH:
    e=E[b-1];up=[low(n,43)]+tones(n,low(n,43)+3,90)
    if not big(b):
        for i in range(int(l*2)): m.note('harp',up[min(len(up)-1,[0,3,2,4,3,5,4,3][i%8])],T(b,x+i*.5),1.0,.45+e*.25+(.1 if i%4==0 else 0),.8 if light(b) else .6)
    else:
        for i in range(int(l*4)): m.note('harp',up[min(len(up)-1,2+[0,1,2,3,4,5,6,7,8,7,6,5,4,3,2,1][i%16])],T(b,x+i*.25),.7,.62,.5)
# 현의 깔림: 밝게 들리도록 높은 자리에
for b,x,l,n in CH:
    e=E[b-1];t=T(b,x);d=l*Q+.1
    if not light(b) or b in(5,6,7,8,33,34,35,36):
        for q in tones(n,60,76)[:2]: m.note('va',q,t,d,e*.8,.30+.22*e,swell=.2,at=.18)
        for q in tones(n,69,85)[:2]: m.note('vn',q,t,d,e*.75,.26+.22*e,swell=.25,at=.2)
    if not light(b): m.note('vc',low(n,41),t,d,e*.85,.34+.28*e,swell=.15,at=.1);m.note('cb',low(n,30),t,d,e*.8,.4+.36*e,at=.08)
    else: m.note('cb',low(n,30),t,d*.55,.45,.34,at=.05)
# 첼로를 손가락으로 튕기기: 가벼운 곳의 걸음
for b,x,l,n in CH:
    if light(b):
        r=low(n,38);f=[q for q in tones(n,r+5,r+12)][0]
        for i,(o,q) in enumerate(((0,r),(1.5,f),(2,r+12),(3,f),(3.5,r))):
            if o<l: m.note('vcp',q,T(b,x+o),.7,.6,.62 if i==0 else .46)
A=[('D5',1),('F#5',.5),('A5',1.5),('F#5',1), ('E5',1.5),('F#5',.5),('E5',1),('C#5',1), ('D5',1),('F#5',.5),('B5',1.5),('A5',1), ('G5',1.5),('F#5',.5),('D5',2), ('A5',1.5),('G5',.5),('F#5',1),('D5',1), ('B4',1),('D5',.5),('G5',1.5),('F#5',1), ('E5',1.5),('F#5',.5),('G5',1),('B5',1), ('A5',2),('A4',.5),('B4',.5),('C#5',.5),('E5',.5)]
B_=[('G4',2),('B4',1),('D5',1), ('A4',3),('F#4',1), ('G4',1.5),('A4',.5),('B4',1),('G4',1), ('F#4',2),('A4',2), ('B4',1.5),('C#5',.5),('D5',2), ('C#5',1.5),('B4',.5),('A4',2), ('D5',1),('E5',1),('F#5',2), ('E5',2),('A4',.5),('B4',.5),('C#5',.5),('E5',.5)]
HB=B_[:-8]+[('C#5',1.5),('B4',.5),('A4',2)][:0]+[] # 호른은 14마디까지 가락을 맡고 그 뒤는 화음
C_=[('D5',1),('F#5',.5),('A5',1.5),('F#5',1), ('A5',1.5),('B5',.5),('A5',1),('E5',1), ('D5',1),('F#5',.5),('B5',1.5),('A5',1), ('G5',1),('B5',1),('D6',2), ('D6',1),('C#6',.5),('A5',1.5),('F#5',1), ('G5',1.5),('A5',.5),('B5',1),('G5',1), ('E5',1),('G5',1),('A5',1),('C#6',1), ('D6',3),('A5',1), ('Bb5',1.5),('C6',.5),('D6',2), ('E6',1.5),('D6',.5),('C6',2), ('D6',4), ('C#6',1),('B5',1),('A5',1),('E5',1)]
D_=A[:15]+[('A5',1.5),('G5',.5),('F#5',2), ('G5',1),('E5',1),('B4',1),('E5',1), ('D5',1),('G5',1),('E5',1),('C#5',1), ('E5',2),(None,2)]
def tune(k,L,bar,g,vel,tr=0,leg=.05,sw=.2,z=None):
    x=0
    for s,l in L:
        if s:(z or ml).note(k,nt(s)+tr,T(bar,x),l*Q+leg,vel*(.92+.16*(x%4==0)),g,swell=sw if l>=1.5 else 0)
        x+=l
def upto(L,beats):
    o=[];x=0
    for s,l in L:
        if x>=beats:break
        o.append((s,l));x+=l
    return o
def after(L,beats):
    x=0
    for i,(s,l) in enumerate(L):
        if x>=beats:return L[i:]
        x+=l
tune('fl',A,1,1.75,.66);tune('ob',after(A,16),5,.75,.55);tune('gl',[(s,l) if l>=1 else (None,l) for s,l in A],1,.5,.45,tr=12)
tune('hn',upto(B_,24),9,1.6,.68,leg=.08);tune('vc',upto(B_,24),9,.9,.75,leg=.08);tune('vn',after(B_,24),15,1.5,.82,leg=.08);tune('hn',[('F#4',2),('B4',2),('C#5',4)],15,1.0,.7)
for b,L in((10,[('F#5',.5),('A5',.5),('D6',1)]),(12,[('D5',.5),('F#5',.5),('A5',1)]),(14,[('E5',.5),('A5',.5),('C#6',1)])):
    x=2
    for s,l in L:ml.note('fl',s,T(b,x),l*Q+.05,.55,.75);x+=l
tune('vn',C_,17,1.6,.95,leg=.08);tune('vn',C_,17,.62,.9,tr=-12,leg=.08);tune('hn',C_,17,1.0,.9,tr=-12,leg=.06);tune('tp',C_,17,.62,.72,tr=-12,leg=.03);tune('fl',C_,17,.45,.7)
tune('fl',D_,29,1.75,.62);tune('gl',[(s,l) if l>=1 else (None,l) for s,l in D_],29,.5,.42,tr=12);tune('ob',after(D_,16)[:-2],33,.8,.55)
# 금관의 화음과 팡파르
for b,x,l,n in CH:
    if 15<=b<=28:
        e=E[b-1];t=T(b,x);d=l*Q+.03;up=tones(n,50,67)
        for q in up[1:3]: m.note('tb',q,t,d,.35+.45*e,.24+.22*e,swell=.1,at=.05)
        m.note('tu',low(n,34),t,d,.35+.4*e,.26+.2*e,at=.05)
        if b>=17 and l==4:
            for o,w in((2.5,.18),(2.75,.18),(3,.5)): m.note('tp',tones(n,64,76)[0],T(b,o),w*Q*1.6,.7,.30);m.note('tp',tones(n,64,76)[1],T(b,o),w*Q*1.6,.7,.26)
# 짧게 켜는 여덟째 음표
for b,x,l,n in CH:
    if 5<=b<=28 or b>=33:
        e=E[b-1];r=low(n,41);v=tones(n,59,76);k=.55 if light(b) else 1
        for i in range(int(l*2)):
            ac=1.25 if (int(x*2)+i)%8 in(0,3,6) else .8
            if not light(b): m.note('vcs',r+(12 if (i%4)==3 else 0),T(b,x+i*.5),.13,.4+.4*e,ac*(.22+.28*e))
            m.note('vas',v[[0,1,2,1][i%4]%len(v)],T(b,x+i*.5),.12,.35+.4*e,k*ac*(.16+.24*e))
            if big(b): m.note('vns',v[[1,2,0,2][i%4]%len(v)]+12,T(b,x+i*.5+.25),.10,.6,.17*ac)
# 북과 작은 쇠붙이: 축제처럼 가볍게, 큰 곳은 넓게
BD=lambda b,x,g,v=5:m.hit(f'BDrumNewhit_v{v}_rr*',T(b,x),g,.0,.36)
def f0(path):
    x,sr=sf.read(path,always_2d=True);x=x.mean(1)[int(.15*sr):int(.15*sr)+32768];X=np.abs(np.fft.rfft(x*np.hanning(len(x)),1<<18));f=np.fft.rfftfreq(1<<18,1/sr);k=(f>60)&(f<190);return f[k][np.argmax(X[k])]
TF={i:f0(glob.glob(R+f'Percussion/Timpani/Timpani{i}_Hit_v3_rr1*')[0]) for i in(1,3)}
def timp(b,x,n,g,v=3):
    q=low(n,41);f=440*2**((q-69)/12);i=min(TF,key=lambda j:abs(np.log2(f/TF[j])));m.hit(f'Timpani/Timpani{i}_Hit_v{v}_rr*',T(b,x),g,-.06,.36,rate=f/TF[i])
LD=lambda b,x,h,g,v=2:m.hit(f'LogDrum{h}_MedM_v{v}_rr*',T(b,x),g,.32 if h=='Hi' else -.32,.34)
TB=lambda b,x,g,v=1:m.hit(f'Tamb1-Hit_v{v}_rr*',T(b,x),g,.45,.3)
for b in range(1,N+1):
    if light(b):
        BD(b,0,.30,3);BD(b,2.5,.18,2)
        for x,h,g in((.5,'Hi',.10),(1,'Lo',.17),(1.5,'Hi',.13),(2.5,'Hi',.10),(3,'Lo',.18),(3.5,'Hi',.12)): LD(b,x,h,g)
        for x in(1,3): TB(b,x,.10)
    elif b<=16:
        for x,g in((0,.5),(1.5,.28),(2,.4),(3.5,.26)): BD(b,x,g,4)
        for x,h,g in((.5,'Hi',.11),(1,'Lo',.16),(2.5,'Hi',.12),(3,'Lo',.17)): LD(b,x,h,g,3)
        for x in(1,2,3): TB(b,x,.10)
    else:
        for x,g in((0,.86),(1.5,.46),(2,.7),(3,.42),(3.5,.42)): BD(b,x,g*.8,6)
        for i in range(8): TB(b,i*.5,.15 if i%2 else .09,2 if i%2 else 1)
for b,x,l,n in CH:
    if 9<=b<=28:
        e=E[b-1];timp(b,x,n,.28+.36*e)
        if l==4 and b not in(16,27): timp(b,x+2.5,n,.16+.22*e);timp(b,x+3,n,.2+.26*e)
for i in range(16): timp(16,2+i/8,'A',.09+.04*i)
for i in range(16): timp(27,2+i/8,'D',.08+.03*i)
m.hit('susCymb1-cresc-Median_v1.wav',T(17)-2.6,.4,.2,.45);m.hit('susCymb1-cresc-Median_v1.wav',T(25)-2.6,.4,.2,.45)
for b,g,v in((17,.5,'fff'),(21,.3,'f'),(25,.55,'fff'),(27,.45,'fff')): m.hit(f'susCymb1-hit_{v}_rr*.wav',T(b),g,.22,.45,dur=5)
for b in(1,5,9,13,29,33): m.hit('Triangle3-HitFM_v1*',T(b),.10,.4,.5)
m.hit('BellTree_Stroke1_v1*',T(36,2),.12,-.3,.5);m.hit('BellTree_Stroke2_v1*',T(28,3),.12,.3,.5)
for i,s in enumerate(['A3','C#4','E4','G4','A4','C#5','E5','G5']): m.note('harp',s,T(36,2+i*.25),1.2,.55,.9)
def rs(z,a,b): q=z.d[int(T(a)*SR):int(T(b)*SR)]+z.w[int(T(a)*SR):int(T(b)*SR)];q=sosfilt(butter(4,(330,3500),'band',fs=SR,output='sos'),q,axis=0);return 20*np.log10(np.sqrt((q**2).mean())+1e-9)
if __name__=='__main__':
    for nm,a,b in(('1절',1,9),('2절',9,17),('3절',17,29),('4절',29,36)): print(nm,'가락',round(rs(ml,a,b),1),'반주',round(rs(m,a,b),1))
    m.d+=ml.d;m.w+=ml.w;y=master(m,N*BAR,wet=.72,rt=2.1,air=.45);sf.write(sys.argv[1],y,SR,subtype='PCM_16');print(round(N*BAR,2),'초 peak',round(float(abs(y).max()),3))
