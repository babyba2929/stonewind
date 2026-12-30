"""무기를 쥔 손을 한 방향 안에서 같은 쪽으로 맞춘다 (12-30, 버그목록 8번).
원래 그림은 걷는 네 칸 가운데 몇 칸에서 돌칼이 다른 손에 있다(우루의 동쪽·북서쪽, 두루와 하루의 북서쪽, 미루의 서쪽 셋째 칸). 큰 무기를 쥐여 주면 한 걸음마다 무기가 반대쪽으로 튀어 보인다.
서 있는 그림과 같은 쪽(왼쪽을 보면 화면 왼쪽, 오른쪽을 보면 화면 오른쪽)의 주먹으로 옮긴다. 우루의 맨몸 그림만 동쪽·남동쪽에서 가까운 손(화면 왼쪽)에 쥔다: 그 손의 주먹이 돌칼에 가려 그려지지 않아 비우면 어색하다. 그림은 바꾸지 않고 data/wear.js 의 자리와 가림판의 손(B)만 바꾼다. 원래 돌칼을 지우는 자리(G)는 그대로다.
쓰는 법: python3 -I wear_hand.py <game 폴더>   (wear_mask, wear_armor, wear_grip 다음에 한 번). 돌린 뒤 v38_wear.js 의 가림판 주소 g= 를 올린다"""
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
# 갑옷 그림(_a1, _a2)은 서기와 걷기가 빈손이라 주먹(팔찌 아래의 살빛 덩이)을 직접 찾는다(fists). 못 찾거나 잘못 찾은 칸만 눈으로 보고 적었다
A = {'hero3_a1': {13: (10, 125), 28: (6, 118), 3: (40, 130), 4: (42, 130)}, 'hero3_a2': {1: (9, 127), 15: (7, 127), 27: (7, 118)}, 'hero4_a1': {3: (31, 127), 4: (39, 127)}, 'hero4_a2': {3: (31, 126), 4: (50, 126)},
 'hero5_a1': {31: (6, 105), 37: (116, 104)}, 'hero5_a2': {3: (89, 108), 17: (67, 138), 28: (9, 104)}}
LEFT = ('s', 'sw', 'w', 'nw')
def hsv(a):
    r, g, b = [a[..., i].astype(np.float32) / 255 for i in range(3)]; mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; return h, d / np.maximum(mx, 1e-6), mx
def fists(k, q, im):  # 보는 쪽 끝에 있고 아래로 내려온 살빛 덩이를 고른다. 발은 높이로 뺀다
    big = k.startswith('hero5'); o = {}; H = q['H']
    for i, f in enumerate(q['fr']):
        if not f or q['act'][i] not in ('idle', 'walk'): continue
        x, y, w, hh = map(int, f[:4]); a = im[y:y + hh, x:x + w]; ax, ay = f[4], f[5]; h, s, v = hsv(a); yy, xx = np.mgrid[0:hh, 0:w]; lf = q['map'][i] in LEFT; low = ay - H * (.26 if big else .29)
        m = nd.binary_opening((a[..., 3] > 200) & (h > 10) & (h < 34) & (s > .3) & (s < .68) & (v > .62)); D = nd.distance_transform_edt(m); lab, n = nd.label(m); best = None
        for j in range(1, n + 1):
            z = lab == j; ar = z.sum()
            if ar < 45: continue
            cx, cy = xx[z].mean(), yy[z].mean()
            if not ay - H * .57 < cy < low: continue
            if ar > (620 if big else 330):  # 팔이 통째로 이어진 것: 가장 아래의 두툼한 곳
                p = np.unravel_index(np.where(z & (yy > yy[z].max() - (24 if big else 17)), D, 0).argmax(), D.shape); cy, cx = p
                if not ay - H * .5 < cy < low: continue
            sd = (ax - cx) if lf else (cx - ax)
            if sd < -H * .06: continue
            sc = sd + (cy - (ay - H * .57)) * .55 + min(ar, 200) * .05
            if best is None or sc > best[0]: best = (sc, cx, cy)
        if best: o[i] = best[1:]
    return o
for k in W:
    h0 = k.split('_')[0]; ar = '_' in k; q = IX['characters/' + k]['p']; im = np.array(Image.open(os.path.join(B, IX['characters/' + k]['f'])).convert('RGBA')); MP = os.path.join(B, 'wear_' + k + '.png'); M = np.array(Image.open(MP).convert('RGB')) > 128; C = W[k]['c']; todo = {}
    if ar:
        F = {**fists(k, q, im), **A.get(k, {})}
        for i, f in enumerate(q['fr']):
            if not f or not C[i] or q['act'][i] not in ('idle', 'walk'): continue
            lf = q['map'][i] in LEFT; an = W[h0]['c'][i][2]; an = an if (90 < an < 150 if lf else 30 < an < 90) else 120 if lf else 60; todo[i] = (*(F.get(i) or C[i][:2]), an)
            if i not in F: print(k, i, q['map'][i], '주먹을 못 찾아 앞의 자리를 쓴다')
    else: todo = P.get(h0, {})
    for i, (hx, hy, an) in todo.items():
        x, y, w, hh = map(int, q['fr'][i][:4]); a = im[y:y + hh, x:x + w]; m = M[y:y + hh, x:x + w]; on = a[..., 3] > 60; h, s, v = hsv(a); yy, xx = np.mgrid[0:hh, 0:w]
        if ar: fx, fy = hx, hy
        else:
            sk = nd.binary_closing(on & (h < 36) & (s > .25) & (s < .78) & (v > .45) & ~m[..., 1]) & on; D = nd.distance_transform_edt(np.pad(sk, 1))[1:-1, 1:-1]; e = np.hypot(xx - hx, yy - hy)
            sc = np.where((e < 7) & (D > 2), np.minimum(D, 8) * 2 - e * .6, -99); p = np.unravel_index(sc.argmax(), sc.shape); fx, fy = (float(p[1]), float(p[0])) if sc[p] > -99 else (hx, hy)
        R = (14 if ar else 15) if h0 == 'hero5' else (11 if ar else 13); C[i][:3] = [round(float(fx), 1), round(float(fy), 1), an]; m[..., 2] = on & ~m[..., 1] & (np.hypot(xx - fx, yy - fy) < R)
    # 걷는 네 칸의 무기 각도가 들쭉날쭉한 것을 반쯤 고르게
    G4 = {}
    for i, f in enumerate(q['fr']):
        if f and C[i] and q['act'][i] == 'walk': G4.setdefault(q['map'][i], []).append(i)
    if not W[k].get('n'):
        for L in G4.values():
            mean = sum(C[i][2] for i in L) / len(L)
            for i in L: C[i][2] = round(mean * .6 + C[i][2] * .4)
        W[k]['n'] = 1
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
