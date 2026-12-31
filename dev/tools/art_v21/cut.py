"""불의 부족 이야기 그림(v21)에서 사람, 불메, 물건을 하나씩 오린다.
쓰는 법: python3 dev/tools/art_v21/cut.py dev/art_src/v21 <결과 폴더>
바탕은 탁한 청록 #6fb0a0 한 가지다. 온천물도 청록이라 색으로만 지우면 물에 구멍이 난다. 바깥에서 이어진 바탕과 속에 갇힌 고른 바탕만 지운다. 김은 바탕이 비쳐 있어 따로 풀어 반투명 흰색으로 만든다(STEAM)
나오는 것: 사람 <이름>.png 와 불메 bulme_*.png 는 칸 짜임 그대로(1536x768, 칸 384). 물건은 하나씩 꼭 맞게 잘린 그림"""
import sys,os,cv2,numpy as np
from scipy import ndimage as nd
S,O=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/';os.makedirs(O,exist_ok=True)
B=np.array([160,176,111],np.float32) # BGR
WH=np.array([232,230,232],np.float32)
def load(n):
    for e in('.png','.webp'):
        if os.path.exists(S+n+e):return cv2.imread(S+n+e)[...,:3].astype(np.float32)
    raise SystemExit('없다 '+n)
def alpha(a,steam=False,hole=24,pool=()):
    d=np.abs(a-B).max(2);bg0=d<=10;l,n=nd.label(bg0);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);e.discard(0);bg=np.isin(l,list(e))
    if not steam: # 팔과 몸 사이, 끈 사이에 갇힌 바탕
        sz=nd.sum(bg0,l,range(1,n+1))
        for i,z in enumerate(sz,1):
            if z>=hole and i not in e:
                v=a[l==i]
                if (np.abs(v-B).max(1)<=4).mean()>.6:bg|=l==i
    al=np.where(bg,0,1).astype(np.float32);col=a.copy()
    if steam:
        # 김: 바탕과 흰색을 섞은 색. 돌로 둘러싸인 안쪽(물)은 건드리지 않는다
        u=WH-B;t=((a-B)@u)/(u@u);r=np.abs(a-(B+t[...,None]*u)).max(2);line=(r<=20)&(t<1.12)&(t>-.06);solid=nd.binary_opening(~line&(d>26),iterations=1)
        L,m=nd.label(solid);z=nd.sum(solid,L,range(1,m+1));big=np.isin(L,[i+1 for i,q in enumerate(z) if q>1500]);box=nd.binary_fill_holes(nd.binary_closing(np.pad(big,30),iterations=14))[30:-30,30:-30]
        for y0,y1,x0,x1 in pool: # 웅덩이는 김이 뒤쪽 돌을 가려 둘레가 끊긴다. 돌들을 감싸는 볼록한 테두리 안을 지킨다
            q=big[y0:y1,x0:x1].astype(np.uint8);p=cv2.findNonZero(q);h=np.zeros_like(q);cv2.fillConvexPoly(h,cv2.convexHull(p),1);e=cv2.erode(cv2.copyMakeBorder(h,40,40,40,40,cv2.BORDER_CONSTANT),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(45,45)))[40:-40,40:-40];m=(np.where(h.any(1))[0].min()+np.where(h.any(1))[0].max())//2;h[:m]=e[:m];box[y0:y1,x0:x1]|=h>0
        box&=~bg
        g=~box&~nd.binary_dilation(solid,iterations=1);reach=nd.binary_propagation(bg,mask=(line|bg)&~box);k=reach&~bg;tt=np.clip(t,0,1);al[k]=np.where(tt[k]<.05,0,tt[k]);col[k]=WH
    # 가장자리 한 겹: 바탕이 밴 만큼 빼고 부드럽게
    edge=nd.binary_dilation(al==0,iterations=2)&(al==1);inn=nd.binary_erosion(al==1,iterations=2)
    if inn.any():
        ix=nd.distance_transform_edt(~inn,return_distances=False,return_indices=True);F=a[ix[0],ix[1]];v=F-B;q=np.clip(((a-B)*v).sum(2)/np.maximum((v*v).sum(2),1),0,1);k=edge&(d<70)
        al[k]=np.minimum(al[k],np.clip(q[k]*1.15,0,1));c=(a-B*(1-al[...,None]))/np.maximum(al[...,None],.15);col[k]=np.clip(c[k],0,255)
    al[al<.04]=0;o=np.zeros((*al.shape,4),np.uint8);o[...,:3]=np.clip(col,0,255);o[...,3]=np.round(al*255);o[al==0]=0;return o
def noteal(o,full=False):
    """가장자리와 줄기 사이에 밴 청록을 뺀다. 온천물이 있는 그림에는 쓰지 않는다. full 은 속까지(갈대)"""
    f=o.astype(np.float32);b,g,r=f[...,0],f[...,1],f[...,2];k=np.clip(np.minimum((g-r)/65,(b-r)/49),0,1);near=nd.binary_dilation(f[...,3]==0,iterations=5) if not full else np.ones(k.shape,bool);k=np.where(near,k,0)
    gone=k>.5;f[...,3][gone]=0;m=(k>.05)&~gone;f[...,1][m]-=65*k[m];f[...,0][m]-=49*k[m];f[...,3][m]*=1-k[m]*.6;return np.clip(f,0,255).astype(np.uint8)
def sheet(n,k):
    o=noteal(alpha(load(n)));cv2.imwrite(O+k+'.png',o,[cv2.IMWRITE_PNG_COMPRESSION,9]);bad=[]
    for j in range(2):
        for i in range(4):
            c=o[j*384:j*384+384,i*384:i*384+384,3]>40;ys,xs=np.where(c);foot=np.where(c[max(0,ys.max()-26):ys.max()+1].any(0))[0]
            if c[0].any() or c[-1].any() or c[:,0].any() or c[:,-1].any():bad.append(j*4+i+1)
            print(f'  {k} {j*4+i+1}칸 키 {ys.max()-ys.min()+1} 발 {(foot.min()+foot.max())/2/384:.2f},{(ys.max()+1)/384:.2f}')
    print(k,'칸을 넘은 곳',bad or '없음')
def items(n,names,steam=()):
    a=load(n);H,W=a.shape[:2];o0=alpha(a);cell=lambda i:(round(i//3*H/3),round((i//3+1)*H/3),round(i%3*W/3),round((i%3+1)*W/3));o1=alpha(a,True,pool=[cell(i) for i,k in enumerate(names) if k in('fs_pool','fs_big')]) if steam else None
    for i,k in enumerate(names):
        r,c=divmod(i,3);o=o1 if k in steam else o0;y0,y1,x0,x1=round(r*H/3),round((r+1)*H/3),round(c*W/3),round((c+1)*W/3);p=o[y0:y1,x0:x1];m=p[...,3]>10;ys,xs=np.where(m);q=p[ys.min():ys.max()+1,xs.min():xs.max()+1]
        if k not in('fs_pool','fs_big','fs_cold'):q=noteal(q,k in('fs_reed','fw_bush'))
        cut=[s for s,v in(('위',m[0]),('아래',m[-1]),('왼',m[:,0]),('오른',m[:,-1])) if v.sum()>3];cv2.imwrite(O+k+'.png',q,[cv2.IMWRITE_PNG_COMPRESSION,9]);print(' ',k,q.shape[1],q.shape[0],'칸 끝에 닿음 '+','.join(cut) if cut else '')
for n,k in(('1_garam_mask','garam_m'),('2_garam','garam'),('8_maru_mask','maru_m'),('9_maru','maru'),('10_oni','oni'),('14_bulme_idle','bulme_idle'),('15_bulme_attack','bulme_attack'),('16_bulme_react','bulme_react')):sheet(n,k)
items('4_ashwood_items',['fw_tree','fw_sapling','fw_redtree','fw_bush','fw_rock','fw_log','fw_den','fw_sack','fw_bowl'])
items('6_hotspring_items',['fs_pool','fs_cold','fs_big','fs_crust','fs_bridge','fs_vent','fs_reed','fs_cairn','fs_stones'],('fs_pool','fs_big','fs_vent','fs_cairn'))
items('13_volcano_items',['fv_step','fv_shade','fv_heap','fv_claw','fv_altar','fv_channel','fv_mural','fv_mural2','fv_chime'])
