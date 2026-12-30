"""땅의 부족 견본 그림(v17)에서 물건을 하나씩 오린다. 쓰는 법: python3 dev/tools/art_v17/cut.py <그림 폴더> <결과 폴더>
art_v12/cut.py 는 회색 돌까지 벗겨 내서(물의 부족은 돌과 조개가 바탕과 비슷한 밝은 회색이다) 새로 짰다. 바탕은 가장자리에서 이어진 고른 회색과, 속에 갇힌 아주 고른 회색 조각뿐이다"""
import sys,os,cv2,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v12'));from cut import soft
S,O=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/'
V=os.environ.get('V')
CC=lambda m,c=4:cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=c)
def cut(name,rows,cols,names,hole=14,more=(),tol=(8,7,.5),keep=()):
    im=cv2.imread(S+name);H,W=im.shape[:2];a=im.astype(np.float32)
    # 바탕색은 자리마다 조금 다르다: 가장자리에서 이어진 바탕만으로 부드러운 바탕 그림을 만든다
    b0=np.median(np.concatenate([a[:6].reshape(-1,3),a[-6:].reshape(-1,3)]),0);d0=np.abs(a-b0).max(2);n,l,s,_=CC(d0<=14);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);e.discard(0);bg=np.isin(l,list(e))
    w=cv2.GaussianBlur(bg.astype(np.float32),(0,0),30)[...,None]+1e-3;B=cv2.GaussianBlur(a*bg[...,None],(0,0),30)/w;d=np.abs(a-B).max(2)
    n,l,s,_=CC(d<=9);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);e.discard(0);bg=np.isin(l,list(e))
    # 속에 갇힌 바탕: 가지 사이, 우리 안, 지팡이와 몸 사이
    n,l,s,_=CC((d0<=15)&~bg)
    for i in range(1,n):
        if s[i,4]<hole or any(s[i,0]-4<=a_<=s[i,0]+s[i,2]+4 and s[i,1]-4<=b_<=s[i,1]+s[i,3]+4 for a_,b_ in keep): continue
        x,y,ww,hh=s[i,:4];m=l[y:y+hh,x:x+ww]==i;k=cv2.erode(np.pad(m.astype(np.uint8),1),np.ones((5,5),np.uint8))[1:-1,1:-1]>0
        if k.sum()<6: k=cv2.erode(np.pad(m.astype(np.uint8),1),np.ones((3,3),np.uint8))[1:-1,1:-1]>0
        if k.sum()<6: k=m
        v=a[y:y+hh,x:x+ww][k];md=np.median(v,0);q=np.abs(v-md).max(1)
        if np.abs(md-b0).max()<=tol[0] and (q<=tol[1]).mean()>tol[2]: # 땅의 부족에는 바탕과 비슷한 밝은 회색이 없어 작은 틈까지 벗긴다
            bg[y:y+hh,x:x+ww]|=m;V and print('  구멍',name,x,y,s[i,4],round(float((q<=5).mean()),2))
    for x,y in more: q=l[y-9:y+10,x-9:x+10];q=q[q>0];bg|=l==np.bincount(q).argmax()
    for _ in range(3): # 바탕과 맞닿은 바탕에 가까운 점
        near=cv2.dilate(bg.astype(np.uint8),np.ones((3,3),np.uint8))>0;k=near&~bg&(np.minimum(d,d0)<=26)
        if not k.any(): break
        bg|=k
    fg=~bg;n,l,s,c=CC(fg,8);big=[i for i in range(1,n) if s[i,4]>=9000];own={i:i for i in big}
    for i in range(1,n): # 떨어진 조각(물방울, 매단 조개)은 가장 가까운 물건에 붙인다
        if i in own or s[i,4]<6: continue
        x,y,ww,hh=s[i,:4];q=min(big,key=lambda j:max(s[j,0]-x-ww,x-s[j,0]-s[j,2],0)+max(s[j,1]-y-hh,y-s[j,1]-s[j,3],0));own[i]=q
    cell={}
    for i in big:
        x,y,ww,hh=s[i,:4];cell[min(rows-1,int((y+hh/2)*rows/H)),min(cols-1,int((x+ww/2)*cols/W))]=i
    assert len(cell)==len(names)==len(big),(name,len(cell),len(big))
    for (r,q),i in sorted(cell.items()):
        nm=names[r*cols+q];m=np.isin(l,[k for k,v in own.items() if v==i]);ys,xs=np.where(m);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        o=np.zeros((y1-y0,x1-x0,4),np.uint8);col,al=soft(im[y0:y1,x0:x1],m[y0:y1,x0:x1].astype(np.uint8)*255,B[(y0+y1)//2,(x0+x1)//2]);o[...,:3]=col;o[...,3]=al;cv2.imwrite(O+nm+'.png',o);print(nm,o.shape[1],o.shape[0])
cut('5_buildings_a.png',2,2,['ea_bigtree','ea_chief','ea_gate','ea_tunnel'])
cut('6_buildings_b.png',2,2,['ea_smith','ea_store','ea_inn','ea_pen'],keep=((304,275),(308,278))) # 공방의 돌망치는 바탕과 비슷한 회색이다
cut('7_nature.png',3,3,['ea_tree','ea_sapling','ea_mush','ea_mushes','ea_root','ea_rock','ea_acorn','ea_bush','ea_lamp'],hole=60,tol=(5,5,.72),more=((790,142),(297,152),(220,154),(796,102)))
cut('8_people.png',1,5,['ea_elder','ea_smithw','ea_keeper','ea_trader','ea_kid'])
