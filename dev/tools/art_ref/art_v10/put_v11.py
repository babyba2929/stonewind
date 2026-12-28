"""GPT 그림 요청 v11(다른 빛깔 49마리, 147장)을 game/ext/pets/<이름>_<빛깔> 에 덮어 넣는다. 받은 파일은 고치지 않고 색 수만 255 로 줄여 저장한다.
이걸 넣은 뒤에는 put_v10.py 를 다시 돌리지 않는다(임시로 칠한 빛깔로 되돌아간다).
쓰는 법: python3 -I put_v11.py <푼 폴더> <game 폴더>"""
import os,sys
import numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R,E=sys.argv[1].rstrip('/')+'/pets/',sys.argv[2].rstrip('/')+'/ext/pets/'
def one(k):
    for s in('idle','attack','react'):
        a=np.array(Image.open(f'{R}{k}/{s}.png').convert('RGBA'));assert a.shape==(768,1536,4),(k,s)
        a[...,3]=np.where(a[...,3]>=128,255,0);a[a[...,3]==0]=0;assert os.path.exists(f'{E}{k}/{s}.png'),k
        Image.fromarray(a).quantize(255,method=Image.Quantize.FASTOCTREE,dither=0).save(f'{E}{k}/{s}.png')
if __name__=='__main__':
    L=sorted(os.listdir(R));assert len(L)==49
    with ProcessPoolExecutor(2) as x:list(x.map(one,L))
    print(len(L),'마리')
