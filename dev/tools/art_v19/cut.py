"""벽화 석판 창의 부품(v19)을 오려 ext/ui/wall/ 에 넣는다. 쓰는 법: python3 dev/tools/art_v19/cut.py <png 로 바꾼 그림 폴더>
바탕은 분홍 한 가지. 자리는 dev/docs/GPT요청_v19_창.md 의 자리표. 화면에 보이는 크기의 2배로 줄여 webp 로 둔다.
이 부품은 resource-pack.json 에 올리지 않는다(올리면 켤 때 모두 받는다). v38_wall.js 의 CSS 가 창을 열 때 부른다"""
import sys,os,cv2,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../art_v12'));from cut import soft
S=sys.argv[1].rstrip('/')+'/';R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/ext/ui/wall/';os.makedirs(R,exist_ok=True)
IM={};TOT=0
def load(f):
    if f not in IM: IM[f]=cv2.imread(S+f+'.png')
    return IM[f]
def save(n,o,q=90):
    global TOT;p=R+n+'.webp';cv2.imwrite(p,o,[cv2.IMWRITE_WEBP_QUALITY,q]);TOT+=os.path.getsize(p);print(n,o.shape[1],o.shape[0],os.path.getsize(p)//1024,'KB')
def shrink(o,w=None,h=None):
    k=w/o.shape[1] if w else h/o.shape[0];f=o.astype(np.float32);a=f[...,3:]/255;f[...,:3]*=a;f=cv2.resize(f,(max(1,round(o.shape[1]*k)),max(1,round(o.shape[0]*k))),interpolation=cv2.INTER_AREA);f[...,:3]/=np.maximum(f[...,3:]/255,1e-3);return np.clip(f,0,255).astype(np.uint8)
def nopink(o):
    f=o.astype(np.float32);b,g,r=f[...,0],f[...,1],f[...,2];k=np.clip(np.minimum((r-g)/58,(b-g)/23),0,1);gone=k>.4;f[...,3][gone]=0;m=(k>.05)&~gone;f[...,2][m]-=58*k[m];f[...,0][m]-=23*k[m];return np.clip(f,0,255).astype(np.uint8)
# 물건 하나: 바깥에서 이어진 분홍과 속에 갇힌 분홍을 벗긴다
def one(f,x0,y0,x1,y1,holes=True,pad=8,pk=True):
    im=load(f);H,W=im.shape[:2];x0,y0,x1,y1=max(0,x0-pad),max(0,y0-pad),min(W,x1+pad),min(H,y1+pad);c=im[y0:y1,x0:x1];bg=np.median(np.concatenate([c[:3].reshape(-1,3),c[-3:].reshape(-1,3),c[:,:3].reshape(-1,3),c[:,-3:].reshape(-1,3)]),0).astype(np.float32)
    d=np.abs(c.astype(np.float32)-bg).max(2);n,l,s,_=cv2.connectedComponentsWithStats((d<=22).astype(np.uint8),connectivity=4);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);e.discard(0)
    if holes: e|={i for i in range(1,n) if s[i,4]>=12}
    m=np.isin(l,list(e));n,l,s,_=cv2.connectedComponentsWithStats((~m).astype(np.uint8),connectivity=8);k=1+int(np.argmax(s[1:,4]));keep=np.isin(l,[i for i in range(1,n) if s[i,4]>=(40 if holes else s[k,4])]);col,al=soft(c,keep.astype(np.uint8)*255,bg);o=np.dstack([col,al]);o=nopink(o) if pk else o;ys,xs=np.where(o[...,3]>30);return o[ys.min():ys.max()+1,xs.min():xs.max()+1]
# 물감 무늬: 분홍과 얼마나 다른지로 투명도를 정한다 (긁힌 자국은 비쳐 보인다)
def paint(f,x0,y0,x1,y1,pad=6):
    im=load(f);c=im[y0-pad:y1+pad,x0-pad:x1+pad].astype(np.float32);bg=np.median(np.concatenate([c[:3].reshape(-1,3),c[-3:].reshape(-1,3)]),0);d=np.sqrt(((c-bg)**2).sum(2));a=np.clip((d-16)/60,0,1);F=c.copy();m=a>.95;w=cv2.blur(m.astype(np.float32),(7,7));B=cv2.blur(c*m[...,None],(7,7))/np.maximum(w,1e-3)[...,None];p=(a<=.95)&(w>.02);F[p]=B[p];o=np.dstack([np.clip(F,0,255),a*255]).astype(np.uint8);ys,xs=np.where(a>.2);return o[ys.min():ys.max()+1,xs.min():xs.max()+1]
save('panel',shrink(one('2_frames',80,36,1457,551,0),w=1120),86);save('plate',shrink(one('2_frames',107,589,1429,817,0),w=520),86)
for n,b in dict(big=(31,209,508,369),big_on=(532,209,1004,369),big_no=(1029,209,1505,369),btn=(277,455,735,597),btn_on=(797,455,1259,598),drop=(306,681,590,829),drop_on=(671,682,961,829)).items(): save(n,shrink(one('3_buttons',*b,0),h=104))
save('close',shrink(one('3_buttons',1075,689,1214,824),w=68))
for i,(k,y0,y1) in enumerate((('earth',184,311),('water',376,502),('fire',567,696),('wind',760,888))): save('tab_'+k,shrink(one('4_element',52,y0,460,y1),w=280));save('pet_'+k,shrink(one('4_element',532,y0,1486,y1),w=460))
for n,b in dict(slot=(87,64,499,456),slot_has=(561,62,973,456),slot_on=(1034,60,1450,457)).items(): save(n,shrink(one('5_slots',*b,0),w=180))
save('petrow',shrink(one('5_slots',60,517,1476,769,0),w=460))
save('bar',shrink(one('6_bars',117,97,1419,224,0),h=44));save('bar_hp',shrink(one('6_bars',142,312,1394,392,0),h=32));save('bar_xp',shrink(one('6_bars',142,507,1394,586,0),h=32))
p=one('6_bars',248,700,478,930);save('plus',shrink(p,w=92))
# 빼기: 더하기의 세로 획을 곁의 돌결로 메운다
H,W=p.shape[:2];g=cv2.cvtColor(p[...,:3],cv2.COLOR_BGR2GRAY);cx,cy=W//2,H//2;t=np.where(g[cy-60:cy+60,int(cx-W*.17)]<150)[0]+cy-60;y0,y1=t.min()-3,t.max()+4;m=np.zeros((H,W),np.uint8);hw=int(W*.115);m[int(H*.12):y0,cx-hw:cx+hw]=255;m[y1:int(H*.88),cx-hw:cx+hw]=255
q=p.copy();sh=int(W*.24);src=p[...,:3].astype(np.float32);fl=(np.roll(src,sh,1)+np.roll(src,-sh,1))/2;w=cv2.GaussianBlur(m,(0,0),2)[...,None]/255.;w[y0:y1]=0;q[...,:3]=np.clip(src*(1-w)+fl*w,0,255);save('minus',shrink(q,w=92))
save('pencil',shrink(one('6_bars',1061,689,1281,930),w=56))
for n,b in dict(atk=(128,60,396,332),dfn=(456,60,734,333),spd=(822,76,1086,332),hp=(1170,94,1432,324),el_earth=(86,710,377,949),el_water=(431,692,735,959),el_fire=(790,675,1072,962),el_wind=(1119,700,1458,946)).items(): save('i_'+n,shrink(one('7_icons',*b),h=88))
for i,k in enumerate('SABCD'): save('g_'+k,shrink(one('7_icons',(78,366,655,943,1231)[i],396,(78,366,655,943,1231)[i]+226,628,0,pk=k!='A'),w=68)) # A 는 보랏빛이라 분홍 빼기를 하지 않는다
# 벽화: 네모난 가장자리를 옅게 지워 굽는다. 빛깔은 돌판에 맞춰 조금 밝게
for n,k in ((8,'earth'),(9,'water'),(10,'fire'),(11,'wind')):
    c=load(f'{n}_stage_{k}')[46:1208,46:1208].astype(np.float32);h=c.shape[0];y,x=np.mgrid[0:h,0:h]/(h-1)*2-1;r=np.maximum(np.abs(x)**2.6+np.abs(y)**2.6,0)**(1/2.6);a=np.clip((1-r)/.2,0,1);a=a*a*(3-2*a);save('stage_'+k,shrink(np.dstack([np.clip(c*1.0,0,255),a*255]).astype(np.uint8),w=600),84)
for n,b in dict(earth_a=(59,246,376,391),water_a=(460,209,714,392),fire_a=(813,181,1102,448),wind_a=(1203,217,1471,422),earth_b=(99,612,328,779),water_b=(445,632,716,767),fire_b=(845,579,1046,795),wind_b=(1173,603,1481,774)).items(): save('mark_'+n,shrink(paint('12_corner',*b),w=120))
print(TOT//1024,'KB')
