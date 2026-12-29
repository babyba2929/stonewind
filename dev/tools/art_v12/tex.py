# 받은 들판 그림의 재 바닥에서 깨끗한 조각만 모아 네 변이 이어지는 무늬로 엮는다 (image quilting)
import cv2,numpy as np
rng=np.random.default_rng(5)
def quilt(src,ok,size=512,b=56,ov=18,K=400):
    H,W=ok.shape;I=cv2.integral(ok.astype(np.uint8));P=b+ov
    ys,xs=np.where((I[P:,P:]-I[:-P,P:]-I[P:,:-P]+I[:-P,:-P])==P*P);print('쓸 수 있는 조각',len(ys))
    n=-(-size//b);b=size//n;out=np.zeros((size+ov,size+ov,3),np.float32);done=np.zeros((size+ov,size+ov),bool);P=b+ov
    for r in range(n):
        for c in range(n):
            y,x=r*b,c*b;best=None
            tgt=out[y:y+P,x:x+P].copy();msk=done[y:y+P,x:x+P].copy()
            # 마지막 줄과 칸은 처음 것과 이어지게
            if c==n-1: tgt[:,b:]=out[y:y+P,0:ov];msk[:,b:]=done[y:y+P,0:ov]
            if r==n-1: tgt[b:,:]=out[0:ov,x:x+P];msk[b:,:]=done[0:ov,x:x+P]
            for i in rng.integers(0,len(ys),K):
                p=src[ys[i]:ys[i]+P,xs[i]:xs[i]+P];e=((p-tgt)**2).sum(2)[msk].mean() if msk.any() else 0
                if best is None or e<best[0]: best=(e,p)
            p=best[1];w=np.ones((P,P),np.float32);k=np.linspace(0,1,ov,dtype=np.float32)
            if c>0: w[:,:ov]*=k
            if r>0: w[:ov,:]*=k[:,None]
            if c==n-1: w[:,b:]*=k[::-1]
            if r==n-1: w[b:,:]*=k[::-1][:,None]
            w=np.where(msk,w,1)[...,None];out[y:y+P,x:x+P]=tgt*(1-w)+p*w;done[y:y+P,x:x+P]=True
            if c==n-1: out[y:y+P,0:ov]=out[y:y+P,size:size+ov]
            if r==n-1: out[0:ov,x:x+P]=out[size:size+ov,x:x+P]
    return np.clip(out[:size,:size],0,255).astype(np.uint8)
im=cv2.imread('/tmp/v12/in/concept/2a_ashfield.png');hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(int)
med=np.median(L.reshape(-1,3),0);print('재 색',med)
bad=cv2.morphologyEx(((np.abs(L[...,1:]-med[1:]).max(2)>13)|(np.abs(L[...,0]-med[0])>48)).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0;bad=cv2.dilate(bad.astype(np.uint8),np.ones((3,3),np.uint8))>0
s=im.astype(np.float32);lo=cv2.GaussianBlur(s,(0,0),40);w=cv2.GaussianBlur((~bad).astype(np.float32),(0,0),40)[...,None]+1e-3;lo=cv2.GaussianBlur(s*(~bad)[...,None],(0,0),40)/w;m=s[~bad].mean(0);s=s-lo+m
s=cv2.resize(s,None,fx=1.0,fy=1.7,interpolation=cv2.INTER_CUBIC);ok=cv2.resize((~bad).astype(np.uint8),(s.shape[1],s.shape[0]),interpolation=cv2.INTER_NEAREST)>0
t=quilt(s,ok,504);t=cv2.resize(np.tile(t,(3,3,1)),(1536,1536),interpolation=cv2.INTER_CUBIC)[512:1024,512:1024];t=np.clip((t.astype(np.float32)-t.reshape(-1,3).mean(0))*.8+t.reshape(-1,3).mean(0)*.97,0,255).astype(np.uint8);cv2.imwrite('/tmp/v12/cut/fr_ash.png',t)
cv2.imwrite('/tmp/sw/tex.png',cv2.resize(np.tile(t,(2,2,1)),(1024,1024)))
