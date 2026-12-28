"""주인공 다섯의 미리 다듬은 그림(ext/baked/characters_hero*.webp)에서 무기와 옷 자리를 찾는다.
쓰는 법: python3 -I wear_mask.py <game 폴더>   (bake_ext.js 를 돌린 다음에)
만드는 것: ext/baked/wear_<hero>.png — 같은 배치의 가림판. R 옷(바꿔 입힐 자리), G 돌칼(지울 자리), B 손(무기 위에 덮을 자리)
          data/wear.js — window.WEAR38={hero:{h: 그림의 내용표, c:[칸마다 [손x,손y,무기 각도, 옷 왼쪽, 위, 오른쪽, 아래, 동작 0서기 1공격 2탑승]]}}"""
import json, sys, os, math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
G = os.path.abspath(sys.argv[1]); B = os.path.join(G, 'ext', 'baked'); IX = json.load(open(os.path.join(B, 'index.json')))['items']
def hsv(a):
    r, g, b = [a[..., i].astype(np.float32) / 255 for i in range(3)]; mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = mx - mn
    h = np.zeros_like(mx); m = d > 1e-6; rr = m & (mx == r); gg = m & (mx == g) & ~rr; bb = m & ~rr & ~gg
    h[rr] = ((g - b)[rr] / d[rr]) % 6; h[gg] = (b - r)[gg] / d[gg] + 2; h[bb] = (r - g)[bb] / d[bb] + 4
    return h * 60, np.where(mx > 0, d / np.maximum(mx, 1e-6), 0), mx
# 옷 빛깔
def cloth(k, h, s, v):
    if k == 'hero': return ((h >= 14) & (h <= 40) & (s > .78) & (v > .45)) | ((h < 22) & (s > .85) & (v > .3))
    if k == 'hero2': return ((h >= 50) & (h <= 165) & (s > .22)) | ((h >= 43) & (h < 50) & (s > .55) & (v < .72))
    if k == 'hero3': return ((h <= 16) | (h >= 345)) & (s > .55) & (v > .18) & (v < .82)
    if k == 'hero4': return (h >= 205) & (h <= 262) & (s > .55)
    return ((s < .25) & (v < .47) & (v > .1))
out = {}; ref = None
for k in ['hero', 'hero2', 'hero3', 'hero4', 'hero5']:
    q = IX['characters/' + k]; P = q['p']; im = np.array(Image.open(os.path.join(B, q['f'])).convert('RGBA')); M = np.zeros(im.shape[:2] + (3,), np.uint8); cells = []; H = P['H']; my = []
    for i, f in enumerate(P['fr']):
        if not f: cells.append(None); my.append(None); continue
        x, y, w, hh, ax, ay = f[:6]; bw, bh = int(f[6]), int(f[7]); a = im[int(y):int(y) + int(hh), int(x):int(x) + int(w)]; on = a[..., 3] > 200; h, s, v = hsv(a); act = P['act'][i]; yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]
        # 발 기준 위치로 본 몸통 높이
        top, bot = ay - H * (.60 if k == 'hero3' else .69), ay - H * .17
        if act == 'ride': top, bot = ay - H * (.29 if k == 'hero3' and P['map'][i] in ('n', 'nw', 'ne') else .36 if k == 'hero3' else .41), ay + H * .12
        blade = None; hx = hy = an = 0; kn = np.zeros_like(on)
        if act != 'ride':
            g = on & (s < (.20 if k in ('hero', 'hero4', 'hero5') else .30)) & (v > (.28 if k != 'hero2' else .36)) & (v < .98); L, n = nd.label(g, np.ones((3, 3)))
            best = None
            for j in range(1, n + 1):
                m = L == j; c = m.sum()
                if c < 40 or c > 1700: continue
                cy, cx = nd.center_of_mass(m)
                # 몸 가운데에서 먼 쪽, 첫 주인공과 같은 자리
                d = math.hypot(cx - ax, (cy - (ay - H * .42)) * .9)
                if ref and ref[i]:
                    e = math.hypot((cx - ax) - ref[i][0], (cy - ay) - ref[i][1]); lim = 40 if k == 'hero5' else 34
                    if e > lim: continue
                    sc = min(c, 500) - e * 12
                else: sc = c * (1 + d / 60) if d > 20 else c * .2
                if best is None or sc > best[0]: best = (sc, m, cx, cy)
            if best is None and ref:  # 다른 손에 든 칸: 칼처럼 길쭉한 회색 덩어리
                for j in range(1, n + 1):
                    m = L == j; c = m.sum()
                    if c < 130 or c > 1700: continue
                    pts = np.argwhere(m).astype(float); sv = np.linalg.svd(pts - pts.mean(0), compute_uv=False); vm = v[m].mean()
                    if sv[0] / max(sv[1], 1e-6) < 1.7 or not .4 < vm < .78: continue
                    cy, cx = pts.mean(0)
                    if act == 'walk' and (abs(cx - ax) < H * .13 or cy < ay - H * .52 or cy > ay - H * .1): continue
                    if best is None or c > best[0]: best = (c, m, cx, cy)
            if best is None and ref and ref[i]: hx, hy, an = ax + ref[i][2] - 0, ay + ref[i][3], ref[i][4]
            if best:
                m = nd.binary_dilation(best[1], iterations=1) & on; pts = np.argwhere(best[1]).astype(float); c0 = pts.mean(0); u, sv, vt = np.linalg.svd(pts - c0, full_matrices=False); ax0 = vt[0]; t = (pts - c0) @ ax0; e1, e2 = c0 + ax0 * np.percentile(t, 2), c0 + ax0 * np.percentile(t, 98)
                # 손 쪽 끝: 둘레에 살빛이 많은 쪽
                skin = on & (h > 8) & (h < 42) & (s > .2) & (s < .78) & (v > .45)
                def near(e): return skin[max(0, int(e[0]) - 11):int(e[0]) + 12, max(0, int(e[1]) - 11):int(e[1]) + 12].sum()
                hd, tp = (e1, e2) if near(e1) > near(e2) else (e2, e1); d = tp - hd; n_ = d / (np.linalg.norm(d) or 1); hp = hd - n_ * 5
                hx, hy, an = hp[1], hp[0], math.degrees(math.atan2(d[0], d[1])); kn = nd.binary_dilation(best[1], iterations=2) & on & ((s < .34) | (v < .3)); blade = (c0[1] - ax, c0[0] - ay, hx - ax, hy - ay, an)
                R = 15 if k == 'hero5' else 12; hand = on & ~kn & (np.hypot(xx - hx, yy - hy) < R); M[int(y):int(y) + int(hh), int(x):int(x) + int(w), 2][hand] = 255; M[int(y):int(y) + int(hh), int(x):int(x) + int(w), 1][kn] = 255
        my.append(blade)
        c = on & cloth(k, h, s, v) & (yy > top) & (yy < bot) & ~kn
        if k == 'hero3':  # 머리카락과 빛깔이 같아서 몸통 가운데에 이어진 것만
            c &= np.abs(xx - ax) < H * (.2 if act == 'idle' else .23)
        c = nd.binary_closing(c, iterations=2) & on; L, n = nd.label(c, np.ones((3, 3)))
        if n:
            sz = nd.sum(c, L, range(1, n + 1)); keep = [j + 1 for j in range(n) if sz[j] > max(30, sz.max() * .06)]; c = np.isin(L, keep)
        # 옷 가장자리의 어두운 선까지
        c2 = nd.binary_dilation(c, iterations=1) & on & (v < .42) & ~kn; c |= c2; M[int(y):int(y) + int(hh), int(x):int(x) + int(w), 0][c] = 255
        ys, xs = np.nonzero(c); bb = [int(np.percentile(xs, 1)), int(ys.min()), int(np.percentile(xs, 99)), int(ys.max())] if len(xs) else [0, 0, 0, 0]
        cells.append([round(hx, 1), round(hy, 1), round(an)] + bb + [2 if act == 'ride' else 1 if act == 'attack' else 0])
    if ref is None: ref = my
    out[k] = {'h': q['h'], 'c': cells}; Image.fromarray(M).quantize(8, dither=0).save(os.path.join(B, 'wear_' + k + '.png'))
    print(k, 'blade', sum(1 for c in cells if c and c[7] < 2 and c[2] != 0), '/', sum(1 for c in cells if c and c[7] < 2), 'cloth', [round(M[..., 0].mean(), 1)], os.path.getsize(os.path.join(B, 'wear_' + k + '.png')) // 1024, 'KB')
open(os.path.join(G, 'data', 'wear.js'), 'w', encoding='utf-8').write('/* 장비 외형이 붙는 자리. tools/wear/wear_mask.py 가 만든다. 손으로 고치지 않는다 */\nwindow.WEAR38=' + json.dumps(out, separators=(',', ':')) + ';\n')
