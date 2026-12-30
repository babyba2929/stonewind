"""무기를 쥔 손을 한 방향 안에서 같은 쪽으로 맞춘다 (12-30, 버그목록 8번).
원래 그림은 걷는 네 칸 가운데 몇 칸에서 돌칼이 다른 손에 있다(우루의 동쪽·북서쪽, 두루와 하루의 북서쪽, 미루의 서쪽 셋째 칸). 큰 무기를 쥐여 주면 한 걸음마다 무기가 반대쪽으로 튀어 보인다.
서 있는 그림과 같은 쪽(왼쪽을 보면 화면 왼쪽, 오른쪽을 보면 화면 오른쪽)의 주먹으로 옮긴다. 우루의 맨몸 그림만 동쪽·남동쪽에서 가까운 손(화면 왼쪽)에 쥔다: 그 손의 주먹이 돌칼에 가려 그려지지 않아 비우면 어색하다. 그림은 바꾸지 않고 data/wear.js 의 자리와 가림판의 손(B)만 바꾼다. 원래 돌칼을 지우는 자리(G)는 그대로다.
쓰는 법: python3 -I wear_hand.py <game 폴더>   (wear_mask, wear_armor, wear_grip 다음에. 여러 번 돌려도 같다). 돌린 뒤 v38_wear.js 의 가림판 주소 g= 를 올린다"""
import json, sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
G = os.path.abspath(sys.argv[1]); B = os.path.join(G, 'ext', 'baked'); IX = json.load(open(os.path.join(B, 'index.json')))['items']; WJ = os.path.join(G, 'data', 'wear.js')
T = open(WJ, encoding='utf-8').read(); HEAD, W = T.split('window.WEAR38=')[0], json.loads(T.split('window.WEAR38=')[1].rstrip().rstrip(';'))
# 캐릭터: {칸: (주먹 x, y, 무기 각도)}. 눈으로 보고 적었고 가까운 주먹의 한가운데로 조금 옮긴다. 갑옷 그림(_a1, _a2)은 같은 자리 둘레에서 찾는다
P = {'hero': {28: (9, 116, 120), 29: (7, 117, 118), 30: (8, 106, 122), 31: (8, 117, 118)},
 'hero2': {30: (9, 113, 120), 31: (14, 122, 118)},
 'hero3': {30: (8, 107, 124), 31: (10, 125, 118)},
 'hero4': {26: (21, 95, 116), 28: (10, 116, 120), 29: (8, 116, 118), 30: (7, 100, 122), 31: (8, 116, 118)},
 'hero5': {28: (32, 86, 132), 2: (17, 119, 66), 3: (39, 123, 64), 20: (33, 118, 66), 21: (42, 122, 58), 22: (60, 123, 58), 23: (56, 124, 62), 30: (9, 94, 122), 31: (8, 101, 120)}}
# 갑옷 그림에서 주먹을 잘못 찾은 칸
A = {'hero5_a1': {2: (106, 107, 60), 3: (79, 111, 64), 6: (120, 120, 62), 16: (115, 126, 62), 17: (67, 127, 62), 18: (130, 114, 58), 19: (109, 120, 60), 20: (111, 98, 56), 21: (90, 118, 60), 22: (124, 104, 54), 23: (95, 102, 58), 26: (11, 93, 122)},
 'hero5_a2': {2: (125, 114, 60), 3: (88, 104, 64), 6: (124, 124, 62), 16: (115, 131, 62), 17: (67, 136, 62), 18: (131, 112, 58), 19: (125, 124, 60), 20: (109, 97, 56), 21: (105, 121, 60), 22: (120, 104, 54), 23: (101, 102, 58), 26: (10, 93, 122)}}
def hsv(a):
    r, g, b = [a[..., i].astype(np.float32) / 255 for i in range(3)]; mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; return h, d / np.maximum(mx, 1e-6), mx
for k in W:
    h0 = k.split('_')[0]; ar = '_' in k; todo = dict(P.get(h0, {}))
    q = IX['characters/' + k]['p']; q0 = IX['characters/' + h0]['p']; todo = {i: (*((X[0] - q0['fr'][i][4] + q['fr'][i][4], X[1] - q0['fr'][i][5] + q['fr'][i][5]) if ar else X[:2]), X[2]) for i, X in todo.items()}; todo.update(A.get(k, {}))
    if not todo: continue
    im = np.array(Image.open(os.path.join(B, IX['characters/' + k]['f'])).convert('RGBA')); MP = os.path.join(B, 'wear_' + k + '.png'); M = np.array(Image.open(MP).convert('RGB')) > 128
    for i, (hx, hy, an) in todo.items():
        x, y, w, hh = map(int, q['fr'][i][:4]); a = im[y:y + hh, x:x + w]; m = M[y:y + hh, x:x + w]; on = a[..., 3] > 60; h, s, v = hsv(a); yy, xx = np.mgrid[0:hh, 0:w]
        sk = nd.binary_closing(on & (h < 36) & (s > .25) & (s < .78) & (v > .45) & ~m[..., 1]) & on; D = nd.distance_transform_edt(np.pad(sk, 1))[1:-1, 1:-1]; e = np.hypot(xx - hx, yy - hy); lim = 18 if ar and i not in A.get(k, {}) else 7
        sc = np.where((e < lim) & (D > 2), np.minimum(D, 8) * 2 - e * .6, -99); p = np.unravel_index(sc.argmax(), sc.shape); fx, fy = (float(p[1]), float(p[0])) if sc[p] > -99 else (hx, hy)
        R = (14 if ar else 15) if h0 == 'hero5' else (11 if ar else 13); W[k]['c'][i][:3] = [round(fx, 1), round(fy, 1), an]; m[..., 2] = on & ~m[..., 1] & (np.hypot(xx - fx, yy - fy) < R)
        print(k, i, q['map'][i], (round(hx), round(hy)), '→', (round(fx), round(fy)), '' if sc[p] > -99 else '못 찾음')
    Image.fromarray((M * 255).astype(np.uint8)).quantize(8, dither=0).save(MP)
# 걷는 칸마다 몸의 가운데가 달라 덜컹거리는 것(우루가 정면으로 걸을 때 가장 크다): 서 있는 그림의 머리 자리에 맞춰 그리는 자리를 옮길 만큼을 sx 에 적는다. 나루는 그대로 둔다
for k in W:
    if k.split('_')[0] == 'hero': continue
    q = IX['characters/' + k]['p']; im = np.array(Image.open(os.path.join(B, IX['characters/' + k]['f'])).convert('RGBA'))[..., 3] > 60; hd = {}
    for i, f in enumerate(q['fr']):
        if f and q['act'][i] in ('idle', 'walk'): x, y, w, hh = map(int, f[:4]); hd[i] = float(np.nonzero(im[y:y + 30, x:x + w])[1].mean() - f[4])
    st = {q['map'][i]: v for i, v in hd.items() if q['act'][i] == 'idle'}; W[k]['sx'] = [round(.85 * (hd[i] - st[q['map'][i]]), 1) if f and q['act'][i] == 'walk' and q['map'][i] in st else 0 for i, f in enumerate(q['fr'])]
    print(k, '옮긴 폭', min(W[k]['sx']), max(W[k]['sx']))
open(WJ, 'w', encoding='utf-8').write(HEAD + 'window.WEAR38=' + json.dumps(W, separators=(',', ':')) + ';\n')
