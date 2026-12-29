# 회색 바탕의 견본 그림에서 물건을 하나씩 오려 투명 배경으로 만든다
import cv2,numpy as np,json,os
S='/tmp/v12/in/concept/';O='/tmp/v12/cut/'
def matte(im,th=16,hole=70,ht=11):
    a=im.astype(np.int16);b=np.median(np.concatenate([a[:6].reshape(-1,3),a[-6:].reshape(-1,3),a[:,:6].reshape(-1,3),a[:,-6:].reshape(-1,3)]),0)
    d=np.abs(a-b).max(2);near=(d<=th).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(near,connectivity=4);edge=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);bg=np.isin(l,[e for e in edge if e])
    n2,l2,s2,_=cv2.connectedComponentsWithStats((d<=ht).astype(np.uint8),connectivity=4)
    big=[i for i in range(1,n2) if s2[i,4]>=hole];bg|=np.isin(l2,big)
    return ~bg,b,d
def peel(c,al,b,n=4,inner=True):
    """바탕과 맞닿은 밝은 회색 점(바탕이 번진 테두리)을 한 겹씩 벗긴다. 속에 갇힌 바탕 조각도 지운다"""
    c16=c.astype(np.int16);d=np.abs(c16-b).max(2);mn=c16.min(2);sat=c16.max(2)-mn
    n2,l2,s2,_=cv2.connectedComponentsWithStats(((d<=22)&(al>0)).astype(np.uint8),connectivity=4)
    core=set(np.unique(l2[(d<=13)]));al=al.copy()
    for i in range(1,n2):
        if inner and s2[i,4]>=14 and i in core: al[l2==i]=0
    lt=(mn>132)&(sat<58) if inner else (mn>168)&(sat<34)&(d<34)
    for _ in range(n):
        near=cv2.dilate((al==0).astype(np.uint8),np.ones((3,3),np.uint8))>0;k=(al>0)&near&lt
        if not k.any(): break
        al[k]=0
    return al
def soft(c,al,b):
    """가장자리 한 줄: 안쪽 색(F)과 바탕(b)이 얼마나 섞였는지 풀어 투명도로 바꾸고 색은 안쪽 색으로"""
    fg=(al>0).astype(np.uint8);inn=cv2.erode(fg,np.ones((3,3),np.uint8));f=c.astype(np.float32);w=cv2.blur(inn.astype(np.float32),(5,5));F=cv2.blur(f*inn[...,None],(5,5))/np.maximum(w,1e-4)[...,None]
    rim=(fg>0)&(inn==0)&(w>.01);v=F-b;t=((f-b)*v).sum(2)/np.maximum((v*v).sum(2),900);t=np.clip(t,0,1);A=al.astype(np.float32);A[rim]=np.clip(t[rim]*1.15,0,1)*255;m=rim&(t<.9);o=f.copy();o[m]=F[m];A[A<40]=0
    return np.clip(o,0,255).astype(np.uint8),A.astype(np.uint8)
def cut(name,rows,cols,names,th=16,hole=70,smoke=(),fur=0):
    im=cv2.imread(S+name);fg,b,d=matte(im,th,hole);H,W=fg.shape;out={}
    k=cv2.dilate(fg.astype(np.uint8),np.ones((13,13),np.uint8));n,l,s,c=cv2.connectedComponentsWithStats(k)
    cell={}
    for i in range(1,n):
        if s[i,4]<900: continue
        cx=s[i,0]+s[i,2]/2;cy=s[i,1]+s[i,3]/2;cell.setdefault((min(rows-1,int(cy*rows/H)),min(cols-1,int(cx*cols/W))),[]).append(i)
    for (r,q),L in sorted(cell.items()):
        nm=names[r*cols+q] if r*cols+q<len(names) else None
        if not nm: print('이름 없음',r,q);continue
        m=np.isin(l,L)&fg;ys,xs=np.where(m);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        a=np.zeros((y1-y0,x1-x0,4),np.uint8);a[...,:3]=im[y0:y1,x0:x1];al=m[y0:y1,x0:x1].astype(np.uint8)*255
        if nm in smoke or fur==2: # 연기처럼 바탕과 빛깔이 비슷한 것: 속의 구멍을 메우고 벗기지 않는다
            inv=(al==0).astype(np.uint8);n3,l3,s3,_=cv2.connectedComponentsWithStats(inv,connectivity=4);e3=set(l3[0])|set(l3[-1])|set(l3[:,0])|set(l3[:,-1])
            for t in range(1,n3):
                if t not in e3 and s3[t,4]<(4000 if fur else 900): al[l3==t]=255
            if fur: al=peel(a[...,:3],al,b,1,False)
        else: al=peel(a[...,:3],al,b,1 if fur else 4,not fur)
        a[...,:3],al=soft(a[...,:3],al,b)
        a[...,3]=al;out[nm]=a;cv2.imwrite(O+nm+'.png',a);print(nm,a.shape[1],a.shape[0],round(float(al.astype(bool).mean()),2))
    return out
if __name__=='__main__':
    cut('3a_buildings.png',2,3,['fr_hearth','fr_chief','fr_smith','fr_store','fr_inn','fr_gate'])
    cut('3b_nature.png',3,3,['fr_tree','fr_sapling','fr_bush','fr_crag','fr_rock','fr_crack','fr_pool','fr_sprout','fr_torch'],smoke=('fr_pool',))
    cut('3c_people.png',1,5,['fr_elder','fr_smithman','fr_keeper','fr_trader','fr_kid'],hole=150,fur=1)
    cut('4_first_friend.png',3,4,[f'{k}_{e}' for k in('neukdae','gomdol','yeou') for e in 'ewfa'],fur=2)
