"""부족 음악의 공통 편곡. 불씨골(fire_town.py)과 같은 악단이 화음, 가락, 구간만 받아서 연주한다. water_town.py, earth_town.py, wind_town.py 가 쓴다
구간: 'a' 가볍게, 'b' 넓게, 'c' 모두 함께"""
from orch import *
pc=lambda s:nt(s+'4')%12
NM=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B']
def chord(n):
    base,_,bass=n.partition('/');m=re.match(r'([A-G][#b]?)(m(?!aj))?(maj7|add9|7)?$',base);r=pc(m[1]);t=[r,(r+(3 if m[2] else 4))%12,(r+7)%12]+([(r+{'7':10,'maj7':11,'add9':2}[m[3]])%12] if m[3] else []);return (pc(bass) if bass else r),t
def part(L,a,b,bpb):
    """가락에서 a마디 뒤부터 b마디까지"""
    o=[];x=0
    for q,l in L:
        if a*bpb<=x<b*bpb:o.append((q,l))
        x+=l
    return o
class Band:
    def __init__(s,bpb,u,prog,sec,E):
        """bpb 한 마디의 박 수, u 한 박의 초, prog 마디마다 화음, sec 마디마다 구간 글자, E 마디마다 세기"""
        s.bpb,s.u=bpb,u;s.N=len(prog);assert s.N==len(sec)==len(E),(s.N,len(sec),len(E));s.sec,s.E=sec,E;s.len=s.N*bpb*u;s.m=Mix(s.len+5);s.ml=Mix(s.len+5);s.CH=[]
        for b,p in enumerate(prog,1):
            x=0
            for q in p.split():
                n,l=(q.split(':')+[bpb])[:2];s.CH.append((b,x,float(l),n));x+=float(l)
        s.TF={i:s._f0(glob.glob(R+f'Percussion/Timpani/Timpani{i}_Hit_v3_rr1*')[0]) for i in(1,3)}
    def T(s,b,x=0): return ((b-1)*s.bpb+x)*s.u
    def low(s,n,lo): r=chord(n)[0];return next(x for x in range(lo,lo+12) if x%12==r)
    def tones(s,n,lo,hi): t=chord(n)[1];return [y for y in range(lo,hi+1) if y%12 in t]
    def _f0(s,path):
        x,sr=sf.read(path,always_2d=True);x=x.mean(1)[int(.15*sr):int(.15*sr)+32768];X=np.abs(np.fft.rfft(x*np.hanning(len(x)),1<<18));f=np.fft.rfftfreq(1<<18,1/sr);k=(f>60)&(f<190);return f[k][np.argmax(X[k])]
    def each(s,w): return [c for c in s.CH if s.sec[c[0]-1] in w]
    def tune(s,k,L,bar,g,vel,tr=0,leg=.05,sw=.2):
        x=0
        for q,l in L:
            if q:s.ml.note(k,nt(q)+tr,s.T(bar,x),l*s.u+leg,vel*(.92+.16*(x%s.bpb==0)),g,swell=sw if l*s.u>=.85 else 0)
            x+=l
        return x
    def pads(s,w,g=1,hi=0):
        for b,x,l,n in s.each(w):
            e=s.E[b-1];t=s.T(b,x);d=l*s.u+.1
            for q in s.tones(n,60+hi,77+hi)[:2]: s.m.note('va',q,t,d,e*.8,g*(.28+.22*e),swell=.2,at=.18)
            for q in s.tones(n,69+hi,86)[:2]: s.m.note('vn',q,t,d,e*.75,g*(.24+.22*e),swell=.25,at=.2)
    def bass(s,w,g=1,long=1):
        for b,x,l,n in s.each(w):
            e=s.E[b-1];t=s.T(b,x);d=l*s.u*long+.08;s.m.note('cb',s.low(n,30),t,d,e*.8,g*(.36+.36*e),at=.07)
            if long==1:s.m.note('vc',s.low(n,41),t,d,e*.85,g*(.32+.28*e),swell=.15,at=.1)
    def harp(s,w,pat,step,g=.8,lo=43,ring=1.0):
        for b,x,l,n in s.each(w):
            e=s.E[b-1];r=s.low(n,lo);up=[r]+s.tones(n,r+3,92)
            for i in range(int(round(l/step))): s.m.note('harp',up[min(len(up)-1,pat[i%len(pat)])],s.T(b,x+i*step),ring,.45+e*.25+(.1 if i==0 else 0),g)
    def pluck(s,w,pat,g=.55,k='vcp',lo=38):
        """pat: (박, 0 밑음 · 1 다섯째 · 2 옥타브)"""
        for b,x,l,n in s.each(w):
            r=s.low(n,lo);f=(s.tones(n,r+5,r+11) or [r+12])[0]
            for o,q in pat:
                if o<l:s.m.note(k,(r,f,r+12)[q],s.T(b,x+o),.7,.6,g*(1.2 if o==0 else 1))
    def spic(s,w,k,pat,step,g,lo,hi,off=0,vel=.55,acc=(0,3,6)):
        for b,x,l,n in s.each(w):
            e=s.E[b-1];v=s.tones(n,lo,hi)
            for i in range(int(round(l/step))): s.m.note(k,v[min(len(v)-1,pat[i%len(pat)])],s.T(b,x+i*step+off),.12,vel*(.6+.5*e),g*(.5+.6*e)*(1.25 if i%8 in acc else .85))
    def brass(s,b0,b1,g=1,fan=()):
        for b,x,l,n in s.CH:
            if not b0<=b<=b1:continue
            e=s.E[b-1];t=s.T(b,x);d=l*s.u+.03
            for q in s.tones(n,50,67)[1:3]: s.m.note('tb',q,t,d,.35+.45*e,g*(.22+.22*e),swell=.1,at=.05)
            s.m.note('tu',s.low(n,34),t,d,.35+.4*e,g*(.24+.2*e),at=.05)
            if l==s.bpb:
                for o,w in fan:
                    for q in s.tones(n,64,76)[:2]: s.m.note('tp',q,s.T(b,o),w*s.u*.8,.7,.28*g)
    def drum(s,w,pat):
        """pat: (박, 무엇, 크기). B1~B7 큰북, L 낮은 통나무, H 높은 통나무, T t 탬버린, R 트라이앵글"""
        for b in range(1,s.N+1):
            if s.sec[b-1] not in w:continue
            for x,k,g in pat:
                t=s.T(b,x)
                if k[0]=='B':s.m.hit(f'BDrumNewhit_v{k[1]}_rr*',t,g,0,.36)
                elif k in'LH':s.m.hit(f'LogDrum{"Lo" if k=="L" else "Hi"}_MedM_v{3 if g>.15 else 2}_rr*',t,g,-.32 if k=='L' else .32,.34)
                elif k in'Tt':s.m.hit(f'Tamb1-Hit_v{2 if k=="T" else 1}_rr*',t,g,.45,.3)
                elif k=='R':s.m.hit('Triangle3-HitFM_v1*',t,g,.4,.5)
    def timp(s,b,x,n,g):
        q=s.low(n,41);f=440*2**((q-69)/12);i=min(s.TF,key=lambda j:abs(np.log2(f/s.TF[j])));s.m.hit(f'Timpani/Timpani{i}_Hit_v3_rr*',s.T(b,x),g,-.06,.36,rate=f/s.TF[i])
    def timps(s,w,pat):
        for b,x,l,n in s.each(w):
            for o,g in pat:
                if o<l:s.timp(b,x+o,n,g*(.45+.55*s.E[b-1]))
    def roll(s,b,x,n,beats,g):
        k=int(beats*s.u/.075)
        for i in range(k):s.timp(b,x+i*beats/k,n,g*(.25+.75*i/k))
    def swell(s,b,g=.4): s.m.hit('susCymb1-cresc-Median_v1.wav',s.T(b)-2.6,g,.2,.45)
    def crash(s,b,g=.5,v='fff'): s.m.hit(f'susCymb1-hit_{v}_rr*.wav',s.T(b),g,.22,.45,dur=5)
    def bell(s,b,x,k=1,g=.12): s.m.hit(f'BellTree_Stroke{k}_v1*',s.T(b,x),g,-.3 if k%2 else .3,.5)
    def rs(s,z,a,b): q=z.d[int(s.T(a)*SR):int(s.T(b)*SR)]+z.w[int(s.T(a)*SR):int(s.T(b)*SR)];q=sosfilt(butter(4,(330,3500),'band',fs=SR,output='sos'),q,axis=0);return 20*np.log10(np.sqrt((q**2).mean())+1e-9)
    def check(s,L,b0,nm):
        x=0;o=[]
        for q,l in L:
            if q:
                b=b0+int(x//s.bpb);c=next(n for(bb,xx,ll,n) in s.CH if bb==b and xx<=x%s.bpb<xx+ll);p=chord(c)[1]
                if nt(q)%12 not in p and l*s.u>=.6:o.append(f'{b}마디 {q}/{c}'+('!' if any((nt(q)-y)%12==1 for y in p) else ''))
            x+=l
        print(nm,'마디',x/s.bpb,'화음 밖:',', '.join(o) or '없음')
    def out(s,path,parts,wet=.72,rt=2.1,air=.45,mg=1):
        s.ml.d*=mg;s.ml.w*=mg
        for nm,a,b in parts:print(nm,'가락-반주',round(s.rs(s.ml,a,b)-s.rs(s.m,a,b),1),'dB')
        s.m.d+=s.ml.d;s.m.w+=s.ml.w;y=master(s.m,s.len,wet=wet,rt=rt,air=air);sf.write(path,y,SR,subtype='PCM_16');print(round(s.len,2),'초 peak',round(float(abs(y).max()),3))
