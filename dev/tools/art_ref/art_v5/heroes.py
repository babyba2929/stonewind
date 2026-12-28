"""새 주인공 넷(GPT, 2026-12-26)을 게임에 넣는다: 반투명 가장자리를 정리하고 255색으로 줄여 ext/characters/hero2~5 에 두고 resource-pack.json 에 적는다.
고르는 화면에 쓰는 전신 그림은 480×640 WebP, 배경은 1600×900 JPG. 쓰는 법: python3 -I heroes.py <ZIP 을 푼 폴더>"""
import json, os, sys
from PIL import Image
import numpy as np
R = sys.argv[1].rstrip('/') + '/'; E = '/home/claude/stonewind/work/game/ext/'
N = {'hero2': '두루', 'hero3': '하루', 'hero4': '미루', 'hero5': '우루'}
SH = ['idle', 'ride', 'walk1', 'walk2', 'walk3', 'walk4', 'attack']
def shrink(a, f):  # 255색 + 투명 한 칸
    m = a[..., 3] >= 128; px = a[m][:, :3]
    pal = Image.fromarray(px.reshape(1, -1, 3)).quantize(255, method=Image.MEDIANCUT).getpalette()[:765]; pal += [0] * (765 - len(pal))
    P = Image.new('P', (1, 1)); P.putpalette(pal + pal[:3]); i = np.array(Image.fromarray(a[..., :3]).quantize(palette=P, dither=Image.NONE)); i[i == 255] = 0; i[~m] = 255
    o = Image.fromarray(i, 'P'); o.putpalette(pal + [0, 0, 0]); o.save(f, 'PNG', transparency=255)
p = E + 'resource-pack.json'; d = json.load(open(p, encoding='utf8')); base = next(r for r in d['resources'] if r['id'] == 'characters/hero')
d['resources'] = [r for r in d['resources'] if r['id'][11:] not in N]
at = next(i for i, r in enumerate(d['resources']) if r['id'] == 'characters/hero') + 1; b0 = b1 = 0
for k, n in N.items():
    os.makedirs(E + 'characters/' + k, exist_ok=True)
    for s in SH:
        src = R + f'{k}/{s}.png'; dst = E + f'characters/{k}/{s}.png'; shrink(np.array(Image.open(src).convert('RGBA')), dst); b0 += os.path.getsize(src); b1 += os.path.getsize(dst)
    r = json.loads(json.dumps(base).replace('characters/hero/', f'characters/{k}/')); r['id'] = 'characters/' + k; r['name'] = n; r['lazy'] = 'hero'
    r['source'] = '돌바람 부족용 ChatGPT 생성 (2026-12-26, 사용자 제공)'
    d['resources'].insert(at, r); at += 1
for k in ['hero', *N]:
    im = Image.open(R + f'{k}/portrait.png').convert('RGBA').resize((480, 640), Image.LANCZOS); os.makedirs(E + 'characters/' + k, exist_ok=True); im.save(E + f'characters/{k}/portrait.webp', 'WEBP', quality=86, method=6)
Image.open(R + 'select_bg.png').convert('RGB').resize((1600, 900), Image.LANCZOS).save(E + 'ui/select_bg.jpg', quality=82)
json.dump(d, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('판 28장', b0 // 1024, 'KB →', b1 // 1024, 'KB · 전신', [os.path.getsize(E + f'characters/{k}/portrait.webp') // 1024 for k in ['hero', *N]], 'KB · 배경', os.path.getsize(E + 'ui/select_bg.jpg') // 1024, 'KB · 리소스', len(d['resources']))
