"""한 가지 색 바탕 위에 그린 GPT 그림을 오리는 함수들(v23 부터 함께 쓴다). 바탕색 B 는 (R,G,B).
sheet: 칸 짜임 그대로(1536x768, 칸 384). items: 3칸 3줄을 하나씩 꼭 맞게. uncast: 밝은 털에 배어 든 바탕빛을 뺀다"""
import os,cv2,numpy as np
from scipy import ndimage as nd
class Cut:
    def __init__(s,S,O,B):
        s.S=S.rstrip('/')+'/';s.O=O.rstrip('/')+'/';os.makedirs(s.O,exist_ok=True);s.B=np.array(B[::-1],np.float32);s.dark=.34;s.fat=4.5
    def load(s,n):
        for e in('.png','.webp'):
            if os.path.exists(s.S+n+e):return cv2.imread(s.S+n+e)[...,:3].astype(np.float32)
        raise SystemExit('없다 '+n)
    def alpha(s,a,hole=14):
        B=s.B;d=np.abs(a-B).max(2);bg0=d<=10;l,n=nd.label(bg0);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);e.discard(0);bg=np.isin(l,list(e))
        sz=nd.sum(bg0,l,range(1,n+1))
        lum=a.mean(2);box=nd.find_objects(l)
        for i,z in enumerate(sz,1): # 팔과 몸, 뿔 가지 사이에 갇힌 바탕. 털 속에도 바탕과 똑같은 색이 있어서, 짙은 윤곽선으로 둘러싸였거나 두툼한 것만 뚫는다
            if z<hole or i in e:continue
            y,x=box[i-1];y=slice(max(0,y.start-3),y.stop+3);x=slice(max(0,x.start-3),x.stop+3);m=l[y,x]==i
            if (np.abs(a[y,x][m]-B).max(1)<=3).mean()<.6:continue
            ring=nd.binary_dilation(m,iterations=3)&~m&(d[y,x]>10)
            fat=nd.distance_transform_edt(np.pad(m,1)).max() # 털 속의 얼룩은 가늘고, 뿔 가지 사이의 빈틈은 두툼하다
            dk=(lum[y,x][ring]<105).mean() if ring.any() else 0
            if fat>=s.fat or dk>s.dark or dk>.22 and fat>=2.6:bg[y,x]|=m
        al=np.where(bg,0,1).astype(np.float32);col=a.copy();edge=nd.binary_dilation(al==0,iterations=2)&(al==1);inn=nd.binary_erosion(al==1,iterations=2)
        if inn.any(): # 가장자리: 바탕이 밴 만큼 빼고 부드럽게
            ix=nd.distance_transform_edt(~inn,return_distances=False,return_indices=True);F=a[ix[0],ix[1]];v=F-B;q=np.clip(((a-B)*v).sum(2)/np.maximum((v*v).sum(2),1),0,1);k=edge&(d<70)
            al[k]=np.minimum(al[k],np.clip(q[k]*1.15,0,1));c=(a-B*(1-al[...,None]))/np.maximum(al[...,None],.15);col[k]=np.clip(c[k],0,255)
        al[al<.04]=0;o=np.zeros((*al.shape,4),np.uint8);o[...,:3]=np.clip(col,0,255);o[...,3]=np.round(al*255);o[al==0]=0;return o
    def uncast(s,o,k=.85,near=0,off=4):
        """바탕빛 쪽으로 기운 만큼만 되돌린다. 나무와 밧줄처럼 노랗거나 갈색인 곳(파랑이 초록보다 적다)은 그대로. near 를 주면 가장자리에서 그만큼만"""
        f=o[...,:3].astype(np.float32);u=s.B-s.B.mean();u/=np.linalg.norm(u);c=f-f.mean(2,keepdims=True);p=np.maximum(c@u,0);w=np.clip((f[...,0]-f[...,1]+off)/12,0,1)*k
        if near:w=w*nd.binary_dilation(o[...,3]==0,iterations=near)
        f-=(p*w)[...,None]*u;q=o.copy();q[...,:3]=np.clip(f,0,255);return q
    def save(s,k,o):cv2.imwrite(s.O+k+'.png',o,[cv2.IMWRITE_PNG_COMPRESSION,9])
    def sheet(s,n,k,near=4,cast=.85,off=4):
        o=s.uncast(s.alpha(s.load(n)),cast,near,off);s.save(k,o);bad=[];L=[]
        for j in range(2):
            for i in range(4):
                c=o[j*384:j*384+384,i*384:i*384+384,3]>40;ys,xs=np.where(c);foot=np.where(c[max(0,ys.max()-26):ys.max()+1].any(0))[0];L.append(f'{(ys.max()+1)/384:.2f}/{ys.max()-ys.min()+1}')
                if c[0].any() or c[-1].any() or c[:,0].any() or c[:,-1].any():bad.append(j*4+i+1)
        print(k,'발 자리/키',*L,'· 칸을 넘은 곳',bad or '없음')
    def spill(s,o,t=14):
        """잎과 나무 그림에 남은 바탕빛 얼룩을 지운다. 바탕과 색 방향이 비슷한 곳만(바탕이 물건에 없는 색일 때만 쓴다)"""
        f=o[...,:3].astype(np.float32);u=s.B-s.B.mean();L=np.linalg.norm(u);u=u/L;c=f-f.mean(2,keepdims=True);p=c@u;q=np.linalg.norm(c,axis=2);m=(p>t)&(p>q*.8)&(np.abs(f.mean(2)-s.B.mean())<75);r=o.copy();r[m]=0;return r
    def items(s,n,names,near=4,cast=.85,spill=0):
        a=s.load(n);H,W=a.shape[:2];o=s.uncast(s.alpha(a),0 if spill else cast,near);o=s.spill(o,spill) if spill else o
        for i,k in enumerate(names):
            r,c=divmod(i,3);p=o[round(r*H/3):round((r+1)*H/3),round(c*W/3):round((c+1)*W/3)];m=p[...,3]>10;ys,xs=np.where(m);q=p[ys.min():ys.max()+1,xs.min():xs.max()+1]
            cut=[t for t,v in(('위',m[0]),('아래',m[-1]),('왼',m[:,0]),('오른',m[:,-1])) if v.sum()>3];s.save(k,q);print(' ',k,q.shape[1],q.shape[0],'칸 끝에 닿음 '+','.join(cut) if cut else '')
