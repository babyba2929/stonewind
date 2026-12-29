"""진짜 악기를 한 음씩 녹음한 자료(VSCO 2 Community Edition, CC0: 누구나 자유롭게 쓸 수 있음)로 곡을 만드는 도구.
자료는 저장소에 넣지 않는다. 받는 곳: https://github.com/sgossner/VSCO-2-CE (R 자리에 둔다). 곡은 fire_town.py 처럼 따로 적는다"""
import glob,os,re,numpy as np,soundfile as sf
from scipy.signal import fftconvolve,butter,sosfilt,resample_poly
R=os.environ.get('VSCO','/home/claude/sgossner/vsco-2-ce/');SR=44100
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nt(s):
    m=re.match(r'([A-G])([#b]?)(-?\d)$',s);return 12*(int(m[3])+1)+PC[m[1]]+{'#':1,'b':-1,'':0}[m[2]]
# 이름: 폴더, 파일 이름의 옥타브에 더할 수, 좌우, 울림, 기본 크기, 시작과 끝의 길이(초)
I={'vn':('Strings/Violin Section/susVib',2,-.38,.34,1.0,.09,.35),'vns':('Strings/Violin Section/Spic',2,-.38,.3,1,.0,.12),'va':('Strings/Viola Section/susvib',2,-.05,.34,.9,.1,.35),'vas':('Strings/Viola Section/spic',2,.05,.3,.95,0,.12),
 'vc':('Strings/Cello Section/susvib',2,.34,.3,1.0,.08,.35),'vcs':('Strings/Cello Section/spic',2,.34,.28,1,0,.12),'vcp':('Strings/Cello Section/pizzT',2,.3,.34,1,0,.9),'cb':('Strings/Solo Contrabass/SusVib',2,.42,.26,.95,.06,.3),'harp':('Strings/Harp',1,-.5,.4,.85,0,1.6),
 'hn':('Brass/F Horn/sus',2,-.22,.46,1.0,.05,.3),'tb':('Brass/Tenor Trombone/sus',2,.28,.38,.8,.04,.25),'tu':('Brass/Tuba/sus',2,.2,.34,.8,.04,.25),'tp':('Brass/Trumpet/sus',2,.18,.42,.75,.03,.25),
 'fl':('Woodwinds/Flute/susvib',2,-.12,.42,.85,.05,.25),'ob':('Woodwinds/Oboe/Vib',2,.14,.4,.7,.04,.25),'mb':('Percussion/Marimba',1,-.3,.34,.7,0,.6),'cl':('Woodwinds/Clarinet/susLong',2,.1,.38,.8,.05,.25),'sv':('Strings/Solo Violin/Arco Vib',1,-.15,.36,1,.012,.1),'svs':('Strings/Solo Violin/spic',2,-.15,.34,1,0,.12),'pz':('Strings/Violin Section/Pizz',2,-.3,.34,1,0,.6),'cbp':('Strings/Solo Contrabass/Pizz',2,.2,.24,1,0,.7),
 'vnt':('Strings/Violin Section/Trem',2,-.4,.45,.8,.4,.6),'vat':('Strings/Viola Section/trem',2,.2,.42,.8,.4,.6),'pic':('Woodwinds/Piccolo/Sus',2,.2,.42,.6,.015,.08),'bn':('Woodwinds/Bassoon/vib',2,-.2,.34,1,.03,.12),'fls':('Woodwinds/Flute/stac',2,.15,.4,.8,0,.12),
 'pn':('Keys/Upright Piano',0,-.12,.4,.95,0,.5),
 'gl':('Percussion/Glock',2,.3,.5,.35,0,2.5)}
_S={}
def bank(k):
    if k in _S:return _S[k]
    B={}
    if k=='pn': # 피아노는 파일 이름의 번호가 건반 자리다 (MappingChart.txt)
        for f in sorted(glob.glob(R+I[k][0]+'/Player_dyn*.wav')):
            q=re.search(r'dyn(\d)_rr\d_(\d+)',f);B.setdefault(21+2*int(q[2]),{}).setdefault(int(q[1]),[]).append(f)
        _S[k]=B;return B
    for f in sorted(glob.glob(R+I[k][0]+'/*.wav')):
        m=re.search(r'_([A-G]#?)(-?\d)(?=_|\.)',os.path.basename(f).replace('.wav','_.'))
        if not m:continue
        v=re.search(r'_v(\d)',f);B.setdefault(12*(int(m[2])+I[k][1])+PC[m[1][0]]+(len(m[1])>1),{}).setdefault(int(v[1]) if v else 2 if f.endswith('_f.wav') else 1,[]).append(f)
    _S[k]=B;return B
_W={}
def wav(f):
    if f in _W:return _W[f]
    x,sr=sf.read(f,always_2d=True,dtype='float32');x=x[:,:2] if x.shape[1]>1 else np.repeat(x,2,1);e=np.abs(x).max(1);p=e.max();i=int(np.argmax(e>p*.045));x=x[max(0,i-int(.004*sr)):]
    # 소리 크기를 맞춘다: 처음 1.2초의 크기
    w=x[:int(1.2*sr)];x=x/max(1e-4,np.sqrt((w**2).mean()))*.1;_W[f]=x;return x
class Mix:
    def __init__(s,sec): s.n=int(sec*SR);s.d=np.zeros((s.n,2),np.float32);s.w=np.zeros((s.n,2),np.float32);s.rg=np.random.RandomState(5);s.rr={}
    def add(s,x,t,g,pan,wet):
        i=int(t*SR);
        if i<0:x=x[-i:];i=0
        x=x[:s.n-i] if i<s.n else x[:0]
        if not len(x):return
        a=(pan+1)*np.pi/4;L=np.array([np.cos(a),np.sin(a)],np.float32)*1.414;y=x*L*g;s.d[i:i+len(y)]+=y*(1-wet*.45);s.w[i:i+len(y)]+=y*wet
    def note(s,k,m,t,dur,vel=.7,gain=1,swell=0,at=None,rl=None):
        B=bank(k);m=nt(m) if isinstance(m,str) else m;c=min(B,key=lambda q:(abs(q-m),q));L=sorted(B[c]);lv=L[min(len(L)-1,int(vel*len(L)))];fs=B[c][lv];q=s.rr.get((k,c),0);s.rr[(k,c)]=q+1;x=wav(fs[q%len(fs)]);_,_,pan,wet,g0,a0,r0=I[k];at=a0 if at is None else at;rl=r0 if rl is None else rl
        r=2**((m-c)/12);need=int((dur+rl)*SR);idx=np.arange(need,dtype=np.float64)*r;idx=idx[idx<len(x)-2];j=idx.astype(np.int64);fr=(idx-j)[:,None].astype(np.float32);y=x[j]*(1-fr)+x[j+1]*fr;n=len(y);e=np.ones(n,np.float32)
        if at>0:
            na=min(n,int(at*SR));e[:na]*=np.sin(np.linspace(0,np.pi/2,na))
        nd=int(dur*SR)
        if n>nd: e[nd:]*=np.cos(np.linspace(0,np.pi/2,n-nd))**1.5
        else: nf=min(n,int(.05*SR));e[-nf:]*=np.linspace(1,0,nf)
        if swell: e*=1+swell*np.sin(np.linspace(0,np.pi,n))-swell*.35
        s.add(y*e[:,None],t+s.rg.uniform(-.008,.012),g0*gain*(.28+vel*.95),pan+s.rg.uniform(-.03,.03),wet)
    def hit(s,pat,t,gain=1,pan=0,wet=.35,rate=1,dur=None):
        fs=sorted(glob.glob(R+'Percussion/'+pat));assert fs,pat;q=s.rr.get(pat,0);s.rr[pat]=q+1;x,sr=sf.read(fs[q%len(fs)],always_2d=True,dtype='float32');x=x[:,:2] if x.shape[1]>1 else np.repeat(x,2,1);e=np.abs(x).max(1);x=x[max(0,int(np.argmax(e>e.max()*.05))-100):]/e.max()*.5
        if rate!=1: ix=np.arange(0,len(x)-2,rate);j=ix.astype(int);x=x[j]
        if dur: x=x[:int(dur*SR)].copy();f=min(len(x),int(.3*SR));x[-f:]*=np.linspace(1,0,f)[:,None]
        s.add(x,t,gain,pan,wet)
def hall(rt=2.6,pre=.022,seed=3):
    r=np.random.RandomState(seed);n=int(rt*1.15*SR);t=np.arange(n)/SR;o=np.zeros((n+int(pre*SR),2),np.float32)
    for c in range(2):
        x=r.randn(n)*10**(-3*t/rt);lo=sosfilt(butter(2,2600,'low',fs=SR,output='sos'),x);hi=sosfilt(butter(1,7500,'low',fs=SR,output='sos'),x)*np.exp(-t*3.2);y=lo+hi*.8;y=sosfilt(butter(2,140,'high',fs=SR,output='sos'),y);y[:int(.03*SR)]*=np.linspace(0,1,int(.03*SR))
        for d,g in((.013,.5),(.021,.42),(.034,.36),(.047,.27),(.061,.2)): y[int((d+c*.0031)*SR)]+=g*8
        o[int(pre*SR):,c]=y
    return o/np.sqrt((o**2).sum(0))
def master(m,loop,wet=1.0,peak=.89,rms=.105,rt=2.6,air=0):
    """울림을 더하고, loop 초를 넘는 꼬리를 앞머리에 겹쳐 이음매 없이 되풀이되게 한다"""
    h=hall(rt);o=m.d.astype(np.float64).copy();v=np.stack([fftconvolve(m.w[:,c],h[:,c])[:m.n] for c in(0,1)],1);o+=v*wet;L=int(loop*SR);y=o[:L].copy();tail=o[L:];y[:len(tail)]+=tail[:L]
    y=sosfilt(butter(2,32,'high',fs=SR,output='sos'),y,axis=0);y=y+air*sosfilt(butter(1,3200,'high',fs=SR,output='sos'),y,axis=0);y*=rms/np.sqrt((y**2).mean());th=.62;a=np.abs(y);y=np.where(a>th,np.sign(y)*(th+(peak-th)*np.tanh((a-th)/(peak-th))),y);return y.astype(np.float32)
