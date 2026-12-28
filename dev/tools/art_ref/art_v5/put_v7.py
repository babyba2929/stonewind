"""요청 v7: 갑옷 입은 주인공의 공격·탑승 그림 20장. 쓰는 법: python3 -I put_v7.py <받은 폴더> <game 폴더> [--check]"""
import sys,os,numpy as np
from PIL import Image
R,E=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/ext/'
def boxes(a):
    out=[]
    for r in range(2):
        for c in range(4):
            m=a[r*256:(r+1)*256,c*256:(c+1)*256,3]>=128;y,x=np.where(m);out.append((x.min(),y.min(),x.max(),y.max()))
    return np.array(out)
for h in('hero','hero2','hero3','hero4','hero5'):
    for k in('attack','ride'):
        base=boxes(np.array(Image.open(E+f'characters/{h}/{k}.png').convert('RGBA')))
        for n in(1,2):
            f=f'characters/{h}_a{n}/{k}.png';a=np.array(Image.open(R+f).convert('RGBA'));a[...,3]=np.where(a[...,3]>=128,255,0);a[a[...,3]==0]=0;b=boxes(a)
            edge=sum(int(v[0]<=0 or v[1]<=0 or v[2]>=255 or v[3]>=255) for v in b)
            print(f,'바닥차',int(np.abs(b[:,3]-base[:,3]).max()),'키비',round(float(((b[:,3]-b[:,1])/(base[:,3]-base[:,1])).mean()),2),'가운데차',int(np.abs((b[:,0]+b[:,2])//2-(base[:,0]+base[:,2])//2).max()),'칸넘침',edge)
            if '--check' not in sys.argv:Image.fromarray(a).quantize(255,method=Image.Quantize.FASTOCTREE,dither=0).save(E+f)
