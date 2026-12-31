"""기술 신호와 회복 효과(v37)를 게임 크기로. python3 dev/tools/art_v37/cut.py dev/art_src/v37 ext/ui  → fx2_cast.webp, fx2_heal.webp (1024×512, 256 칸 여덟). 전에 있던 같은 이름의 그림을 바꾼다"""
import sys,os
import numpy as np
from PIL import Image
S,O=sys.argv[1].rstrip('/')+'/',sys.argv[2].rstrip('/')+'/';os.makedirs(O,exist_ok=True)
for k in('cast','heal'):
    a=np.array(Image.open(S+f'fx_{k}.webp').convert('RGBA'));a[a[...,3]<6]=0;Image.fromarray(a).resize((1024,512),Image.LANCZOS).save(O+f'fx2_{k}.webp',quality=92,alpha_quality=95,method=6);print('fx2_'+k,os.path.getsize(O+f'fx2_{k}.webp'))
