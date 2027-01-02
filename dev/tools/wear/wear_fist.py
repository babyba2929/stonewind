"""무기를 감싸 쥔 주먹을 찾아 가림판의 손(B)과 data/wear.js 의 자리(앞의 두 수)에 적는다 (할 일 0-107).
예전 가림판의 손은 손목 띠까지 들어간 동그라미라, 자루가 손 안을 지나는 모습을 그릴 수 없었다. 여기서는 팔찌 아래의 주먹만 남긴다.
그림(ext/characters, ext/baked)은 바꾸지 않는다. 자동으로 잘못 찾은 칸은 FIX 에 눈으로 보고 적는다.
쓰는 법: python3 -I wear_fist.py <game 폴더> [보기용 그림을 둘 폴더] [키,키]   (wear_hand 다음에 한 번). 보기용 폴더를 주면 그림만 만들고 저장하지 않는다.
돌린 뒤 v38_wear.js 의 가림판 주소 g= 를 올린다"""
import json, sys, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
G = os.path.abspath(sys.argv[1]); OUT = sys.argv[2] if len(sys.argv) > 2 else ''; ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 else None
B = os.path.join(G, 'ext', 'baked'); IX = json.load(open(os.path.join(B, 'index.json')))['items']; WJ = os.path.join(G, 'data', 'wear.js')
T = open(WJ, encoding='utf-8').read(); HEAD, W = T.split('window.WEAR38=')[0], json.loads(T.split('window.WEAR38=')[1].rstrip().rstrip(';'))
# 키: {칸: (주먹 x, y) 또는 (x, y, 반지름)}
FIX = {
 'hero': {43: (57, 125), 0: (31.0, 111.0), 1: (30.0, 113.5), 2: (71.0, 107.5), 3: (62.5, 109.5), 4: (30.0, 110.0), 5: (28.8, 114.0), 6: (74.0, 114.5), 7: (69.0, 113.0), 16: (76.8, 94.0), 17: (57.2, 111.5), 18: (83.0, 98.5), 19: (59.5, 104.2), 20: (71.0, 100.8), 21: (60, 108, 0), 22: (71.8, 101.0), 23: (51.5, 108.0), 24: (31.0, 106.5), 25: (33.5, 104.8), 26: (29.2, 101.2), 28: (7.8, 118.8), 29: (8.8, 118.8), 30: (6.5, 106.2), 31: (9.2, 120.2), 32: (83.0, 115.2), 33: (74.8, 113.0), 34: (81.2, 112.5), 35: (72.0, 112.0), 36: (77.0, 115.8), 37: (69.8, 116.5), 38: (77.5, 112.5), 39: (67.5, 113.5), 40: (35, 22), 44: (84, 21)},
 'hero2': {1: (23.2, 98.5), 30: (9.0, 109.0), 36: (90.2, 99.5), 40: (40, 13), 44: (91, 15)},
 'hero3': {13: (11.5, 105.5), 28: (19.2, 100.5), 30: (5.2, 108.0), 31: (8.8, 126.8), 32: (90.5, 106.5), 36: (93.2, 104.0), 38: (87.0, 102.8), 39: (77.0, 102.2), 40: (34, 27), 44: (77, 20)},
 'hero4': {0: (21.5, 94.5), 1: (21.0, 100.5), 2: (86.8, 94.2), 4: (23.8, 93.2), 5: (19.5, 94.2), 6: (85.8, 95.2), 7: (81.5, 95.2), 28: (7.2, 106.2), 29: (7.5, 117.0), 30: (7.5, 98.5), 31: (6.2, 116.8), 32: (91.8, 95.2), 33: (85.2, 96.8), 34: (93.0, 95.8), 35: (84.8, 97.8), 36: (88.0, 100.0), 37: (82.8, 97.5), 38: (90.5, 95.5), 39: (80.8, 100.5), 42: (118.0, 114.8), 44: (86, 14)},
 'hero5': {1: (16.5, 107.0), 5: (16.0, 108.2), 6: (107.5, 116.0), 7: (102.2, 103.0), 8: (28.5, 96.2), 9: (21.8, 101.2), 12: (17.0, 93.2), 13: (18.0, 103.2), 14: (15.8, 105.5), 15: (15.8, 100.8), 28: (23.2, 88.0), 29: (8.0, 93.2), 32: (122.0, 84.5), 35: (110.8, 101.0), 36: (100.8, 100.5), 39: (99.5, 100.0)},
 'hero_a1': {40: (34, 24), 44: (83, 19)},
 'hero_a2': {13: (6.0, 119.2), 15: (7.8, 120.5), 40: (36, 24), 44: (84, 20)},
 'hero2_a1': {40: (42, 16), 44: (98, 15)},
 'hero2_a2': {29: (8, 107), 31: (11, 133), 37: (93, 131), 39: (87, 104), 40: (41, 14), 44: (97, 15)},
 'hero3_a1': {36: (96, 106), 40: (34, 27), 43: (60.0, 137.5), 44: (80, 21)},
 'hero3_a2': {12: (8.0, 122.0), 13: (9.8, 126.5), 14: (9.0, 120.0), 15: (8.8, 125.0), 29: (7.2, 116.2), 36: (95, 107), 37: (88.5, 125.2), 40: (34, 27), 43: (55.0, 134.5), 44: (79, 19)},
 'hero4_a1': {36: (98.8, 100.8), 43: (62, 133)},
 'hero4_a2': {13: (9.0, 116.0)},
 'hero5_a1': {5: (9.2, 121.8), 6: (119.2, 125.0), 7: (118.0, 122.0), 29: (5.0, 93.0), 30: (5.0, 94.0), 31: (4.0, 105.5), 32: (127.8, 105.8), 33: (119.5, 110.0), 34: (126.5, 109.5), 35: (116.5, 115.8), 36: (139.5, 94.2), 37: (118.5, 105.0), 39: (111.5, 92.8), 46: (28.5, 93.5), 47: (21.5, 111.8)},
 'hero5_a2': {3: (89.2, 111.0), 4: (5.8, 119.5), 5: (9.5, 133.8), 6: (126.5, 127.0), 7: (121.8, 136.5), 11: (49, 133), 28: (6.2, 104.2), 29: (2.2, 98.5), 30: (2.2, 96.5), 31: (3.5, 104.8), 32: (134.8, 109.0), 33: (124.5, 113.2), 34: (129.8, 109.5), 35: (117.2, 123.5), 36: (138.8, 96.8), 37: (133.5, 104.5), 38: (123.0, 104.2), 39: (120.0, 99.8)}}
def hsv(a):
    r, g, b = [a[..., i].astype(np.float32) / 255 for i in range(3)]; mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; return h, d / np.maximum(mx, 1e-6), mx
def fist(k, i, a, m, c):
    """a: 칸 그림, m: 가림판, c: 적혀 있는 자리. 돌려주는 값: 가운데, 주먹 픽셀"""
    big = k.startswith('hero5'); R = 15. if big else 11.5; hh, w = a.shape[:2]; yy, xx = np.mgrid[0:hh, 0:w]; h, s, v = hsv(a); on = (a[..., 3] > 150) & ~m[..., 1]
    sk = on & (h > 8) & (h < 36) & (s > (.41 if k in ('hero_a1', 'hero_a2', 'hero3_a1', 'hero4_a1', 'hero5_a1', 'hero5_a2') else .3)) & (s < .8) & (v > .42) & ~m[..., 0]; fx = FIX.get(k, {}).get(i)
    if fx: cx, cy = fx[:2]; R = fx[2] if len(fx) > 2 else R
    else:
        hx, hy = c[:2]; lab, n = nd.label(sk); best = None; rr = 24 if big else 19
        near = np.hypot(xx - hx, yy - hy) < rr
        for j in np.unique(lab[near]):
            if not j: continue
            z = (lab == j) & near; ar = z.sum()
            if ar < (60 if big else 34): continue
            x, y = xx[z].mean(), yy[z].mean(); t = np.hypot(x - hx, (y - hy) * .8) - (2 if y > hy else 0) - min(ar, 140) * .03
            if best is None or t < best[0]: best = (t, x, y, j)
        cx, cy = (best[1], best[2]) if best else (hx, hy)
        if best:  # 팔과 이어진 덩이면 적힌 자리에서 가까운 쪽으로 모은다
            z = lab == best[3]; cx, cy = (cx + hx) / 2, max(hy, (cy + hy) / 2)
            for _ in range(6):
                q = z & (np.hypot(xx - cx, yy - cy) < R * .95)
                if q.sum() < 20: break
                cx, cy = xx[q].mean(), yy[q].mean()
    near = nd.binary_dilation(nd.binary_fill_holes(sk), iterations=1, structure=np.ones((3, 3))); px = on & near & (np.hypot(xx - cx, yy - cy) < R)
    lab, n = nd.label(px)
    if n > 1: px = lab == 1 + np.argmax([(lab == j).sum() for j in range(1, n + 1)])
    return float(cx), float(cy), px
def rest(k, a, m, cx, cy, px):  # 지운 돌칼 둘레에 남은 부스러기(칼의 그늘과 윤곽). 원래 옷에만 돌칼이 있다
    h, s, v = hsv(a); yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]; on = (a[..., 3] > 200) & ~m[..., 1] & ~px; near = np.hypot(xx - cx, yy - cy) < (46 if k == 'hero5' else 26); kn = m[..., 1]
    if not kn.any(): return kn
    c = on & near & ((v < .24) | ((s < .3) & (v < .66))) & (~m[..., 0] | nd.binary_dilation(kn, iterations=2)) & (yy > cy - 9) & ~nd.binary_dilation(px, iterations=1)
    c &= nd.binary_dilation(kn, iterations=2 if k == 'hero5' else 6)
    g = kn.copy()
    for _ in range(6):
        n = nd.binary_dilation(g, structure=np.ones((3, 3))) & (c | kn)
        if (n == g).all(): break
        g = n
    r = g & c
    if k == 'hero5':  # 우루: 칼날의 그늘진 쪽이 털옷과 같은 잿빛이라 가림판에서 빠졌다. 몸에서 가늘게 삐져나온 것만 지운다
        op = (a[..., 3] > 200) & ~kn & ~r; y9, x9 = np.ogrid[-5:6, -5:6]; body = nd.binary_dilation(nd.binary_opening(op, structure=x9 * x9 + y9 * y9 <= 20), iterations=1); th = op & ~body & ~px & (s < .32) & (v < .72) & (yy > cy); lab, n = nd.label(th, structure=np.ones((3, 3))); ne = nd.binary_dilation(kn | r, iterations=2)
        for j in range(1, n + 1):
            z = lab == j
            if z.sum() > 6 and (z & ne).sum() > 2: r |= z
        lab, n = nd.label(r, structure=np.ones((3, 3))); ou = (a[..., 3] < 200) | kn  # 몸 안쪽(팔찌의 그늘)에 구멍을 내지 않는다
        for j in range(1, n + 1):
            z = lab == j; ring = nd.binary_dilation(z, iterations=1) & ~z
            if (ring & ou).sum() < ring.sum() * .45: r &= ~z
    lab, n = nd.label((a[..., 3] > 40) & ~(kn | r) & (v > 0) & ~((a[..., 3] < 160) & (v < .2)), structure=np.ones((3, 3)))  # 떨어져 남은 점들
    sz = nd.sum(np.ones_like(lab), lab, range(1, n + 1)) if n else []
    for j, c9 in enumerate(sz):
        if c9 < 40 and not (px & (lab == j + 1)).any(): r |= lab == j + 1
    return r
D = ['s', 'sw', 'w', 'nw', 'n', 'ne', 'e', 'se']
for k in W:
    if ONLY and k not in ONLY: continue
    q = IX['characters/' + k]['p']; im = np.array(Image.open(os.path.join(B, IX['characters/' + k]['f'])).convert('RGBA')); MP = os.path.join(B, 'wear_' + k + '.png'); M = np.array(Image.open(MP).convert('RGB')) > 128; C = W[k]['c']; cells = {}
    for i, f in enumerate(q['fr']):
        if not f or not C[i] or C[i][7] == 2: continue
        x, y, w, hh = map(int, f[:4]); a = im[y:y + hh, x:x + w]; m = M[y:y + hh, x:x + w]; cx, cy, px = fist(k, i, a, m, C[i]); cells[i] = (a, cx, cy, px, C[i][:3]); C[i][0] = round(cx, 1); C[i][1] = round(cy, 1); m[..., 2] = px; r = rest(k, a, m, cx, cy, px) if '_' not in k else None
        if r is not None: r0 = nd.binary_dilation(m[..., 0] & m[..., 1], iterations=3); m[..., 1] |= r; m[..., 0] = np.where(r, r0, m[..., 0]); cells[i] = (*cells[i], r)
    if OUT:
        N = 44; Z = 4; o = Image.new('RGB', (8 * N * Z, 6 * N * Z)); rows = [[('idle', 0)], [('walk', 0)], [('walk', 1)], [('walk', 2)], [('walk', 3)], [('attack', 0)]]
        for r, ((ac, n),) in enumerate(rows):
            for j, d in enumerate(D):
                I = [i for i in cells if q['act'][i] == ac and (ac == 'attack' or q['map'][i] == d)]; t = j if ac == 'attack' else n
                if len(I) <= t: continue
                i = I[t]; a, cx, cy, px, c0 = cells[i][:5]; b = a.copy(); b[cells[i][5] if len(cells[i]) > 5 else np.zeros_like(px)] = (255, 0, 255, 255); ed = px & ~nd.binary_erosion(px); b[ed] = (0, 160, 255, 255); b[a[..., 3] < 60] = (143, 174, 116, 255); p = Image.new('RGB', (N, N), (143, 174, 116)); p.paste(Image.fromarray(b).convert('RGB'), (int(N / 2 - c0[0]), int(N / 2 - c0[1]))); p = p.resize((N * Z, N * Z), 0); dr = ImageDraw.Draw(p); dr.text((3, 2), f'{i} {d} {ac[0]}{n} {cx:.0f},{cy:.0f}', fill=(255, 255, 255)); u, v = (N / 2 - int(c0[0]) % 1 + cx - int(c0[0])) * Z, (N / 2 + cy - int(c0[1])) * Z; dr.ellipse((u - 3, v - 3, u + 3, v + 3), fill=(255, 0, 255)); o.paste(p, (j * N * Z, r * N * Z))
        o.save(os.path.join(OUT, f'fist_{k}.png'))
    else: Image.fromarray((M * 255).astype(np.uint8)).quantize(8, dither=0).save(MP)
if not OUT: open(WJ, 'w', encoding='utf-8').write(HEAD + 'window.WEAR38=' + json.dumps(W, separators=(',', ':')) + ';\n')
