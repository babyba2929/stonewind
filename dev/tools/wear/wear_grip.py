"""나루(hero)의 손: 원래 그림의 돌칼은 손잡이와 밧줄이 주먹 옆에 따로 붙어 있어서, 날만 지우고 새 무기를 붙이면 꺾여 보인다(12-29 사용자).
주먹 옆의 손잡이와 밧줄까지 지울 자리(G)에 넣고, 무기를 쥐는 점을 주먹 한가운데로 옮긴다. 쥐고 있는 칸은 각도만 손잡이 방향으로 바로잡는다.
다른 캐릭터는 주먹으로 바로 쥐고 있어서, 쥐는 점만 날 뿌리에서 주먹 한가운데로 옮긴다.
쓰는 법: python3 -I wear_grip.py <game 폴더>   (wear_mask.py, wear_armor.py 다음에 한 번만. 다시 하려면 wear_mask.py 부터)
R+G 가 함께 켜진 자리는 지운 뒤 둘레 빛깔로 메울 자리(칼이 몸을 가리던 곳)"""
import json, sys, os, math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
G = os.path.abspath(sys.argv[1]); B = os.path.join(G, 'ext', 'baked'); IX = json.load(open(os.path.join(B, 'index.json')))['items']; WJ = os.path.join(G, 'data', 'wear.js')
T = open(WJ, encoding='utf-8').read(); HEAD, W = T.split('window.WEAR38=')[0], json.loads(T.split('window.WEAR38=')[1].rstrip().rstrip(';'))
if W['hero'].get('g'): sys.exit('이미 옮겼다')
# 자동으로 못 찾은 칸은 눈으로 보고 적었다. 칸마다 (주먹 x,y, 무기 각도, 원래 칼의 뿌리 x,y, 끝 x,y, 뿌리의 반너비).
# 숫자는 여덟 칸씩 놓고 1.6배로 키운 시트의 자리다 (칸 하나 240×288, 서기 8칸 다음에 걷기)
FIX = {'hero2': {16: (157, 733, 65, 33, 765, 38, 818, 18), 20: (1100, 740, 60, 1015, 783, 1022, 830, 18), 26: (505, 1018, 120)},
 'hero3': {16: (144, 768, 65, 22, 770, 30, 820, 17), 20: (1104, 757, 60, 1018, 786, 1034, 835, 17), 26: (508, 1030, 120, 621, 1030, 629, 1082, 16), 28: (988, 1023, 130, 988, 1028, 960, 1072, 16), 29: (1218, 1028, 118, 1217, 1036, 1200, 1070, 14)},
 'hero4': {16: (148, 737, 65, 33, 765, 41, 812, 15), 20: (1090, 737, 60, 992, 766, 993, 817, 17)},
 'hero5': {6: (1614, 176, 58, 1622, 182, 1650, 218, 15), 11: (768, 470, 62, 773, 474, 798, 519, 18), 16: (30, 748, 64, 34, 756, 57, 803, 17), 17: (283, 746, 66, 287, 754, 310, 806, 17), 18: (513, 763, 66, 516, 769, 539, 821, 17), 19: (785, 758, 55, 790, 764, 823, 808, 18),
  20: (1012, 766, 76, 1018, 774, 1031, 827, 18), 21: (1268, 772, 45, 1277, 776, 1321, 820, 18), 26: (500, 1010, 120), 27: (None, None, None, 866, 1012, 873, 1051, 10), 28: (1012, 1002, 150, 1002, 1006, 957, 1037, 15), 29: (1216, 1020, 115, 1213, 1032, 1203, 1050, 10), 31: (1860, 1018, 70, 1861, 1030, 1874, 1066, 11)}}
def hsv(a):
    r, g, b = [a[..., i].astype(np.float32) / 255 for i in range(3)]; mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; return h, d / np.maximum(mx, 1e-6), mx
for k in [k for k in W if k.split('_')[0] in ('hero', 'hero2', 'hero3', 'hero4', 'hero5')]:
    A = '_' in k  # 갑옷 그림은 서기와 걷기가 빈손이라 공격만 옮긴다
    q = IX['characters/' + k]; P = q['p']; im = np.array(Image.open(os.path.join(B, q['f'])).convert('RGBA')); MP = os.path.join(B, 'wear_' + k + '.png'); M = np.array(Image.open(MP).convert('RGB')) > 128
    for i, f in enumerate(P['fr']):
        C = W[k]['c'][i]
        X = FIX.get(k, {}).get(i)
        if not f or not C or C[7] == 2 or C[2] == 0 and not X or A and C[7] != 1: continue
        x, y, w, hh = map(int, f[:4]); a = im[y:y + hh, x:x + w]; m = M[y:y + hh, x:x + w]; on = a[..., 3] > 60; h, s, v = hsv(a); yy, xx = np.mgrid[0:hh, 0:w]; hx, hy, an = C[:3]; act, dr = P['act'][i], P['map'][i]
        dx, dy = math.cos(math.radians(an)), math.sin(math.radians(an)); bx0, by0 = dx, dy; grip = k == 'hero' and act == 'walk' and dr in ('sw', 's'); kn = m[..., 1].copy(); skin = on & (h < 33) & (s > .3) & (v > .42) & ~kn
        if k == 'hero' and act != 'attack' and not (act == 'walk' and dr in ('sw', 's')):
            sd = 1 if dr in ('sw', 's', 'w') or act == 'idle' and dr == 'nw' else -1  # 주먹이 있는 쪽
            # 밧줄 뭉치의 가운데: 날 뿌리에 닿은 자리에서 가까운 밧줄 빛깔
            r = on & (h >= 30) & (h < 58) & (s < .6) & (v > .38) & ~kn & (np.hypot(xx - hx, yy - hy) < 17) & ((xx - hx) * sd < 9); gx = xx[r].mean() if r.sum() > 12 else hx
            # 밧줄과 주먹 사이의 어두운 외곽선을 따라 위에서 아래로 가르는 길
            x0, x1 = sorted((int(round(gx + 3 * sd)), int(round(gx + 17 * sd)))); x0 = max(0, x0); x1 = min(w - 1, x1); y0, y1 = max(0, int(hy) - 26), min(hh - 1, int(hy) + 26)
            L = np.where(on, v + .15, .0)[y0:y1 + 1, x0:x1 + 1]; D = L.copy(); bk = np.zeros(D.shape, int)
            for j in range(1, D.shape[0]):
                for c in range(D.shape[1]):
                    lo, hi = max(0, c - 1), min(D.shape[1], c + 2); t = lo + int(np.argmin(D[j - 1, lo:hi] + .02 * np.abs(np.arange(lo, hi) - c))); bk[j, c] = t; D[j, c] += D[j - 1, t]
            c = int(np.argmin(D[-1])); S = np.zeros(hh, int); S[:] = 0
            for j in range(D.shape[0] - 1, -1, -1): S[y0 + j] = x0 + c; c = bk[j, c]
            side = np.zeros_like(on)
            for j in range(y0, y1 + 1): side[j] = (xx[j] - S[j]) * sd < 0
            cut = on & side & (np.hypot(xx - hx, yy - hy) < 34); cut |= kn
            lab, n = nd.label(cut, np.ones((3, 3))); keep = set(np.unique(lab[kn & (lab > 0)])); cut = np.isin(lab, list(keep)); kn = cut
            my = int(hy); fist = skin & ~kn & ((xx - np.take(S, np.clip(yy, y0, y1))) * sd >= 0) & (np.abs(xx - S[my]) < 17) & (yy > hy - 7) & (yy < hy + 15)
            if fist.sum() > 25: fx, fy = float(np.median(xx[fist])), float(np.median(yy[fist]))
            else: fx, fy = S[my] + 6 * sd, hy + 4
            C[0], C[1] = round(fx, 1), round(fy, 1); R = 12
        elif X:
            ox, oy = i % 8 * 240, i // 8 * 288; Z = lambda u, w_: ((u - ox) / 1.6, (w_ - oy) / 1.6)
            if X[0] is not None: C[0], C[1] = [round(q_, 1) for q_ in Z(X[0], X[1])]; C[2] = X[2]; kn[:] = 0  # 잘못 찾은 자리는 버린다
            if len(X) > 3:  # 뿌리는 둥글고 끝은 뾰족한 칼 모양
                bx, by = Z(X[3], X[4]); tx, ty = Z(X[5], X[6]); hw = X[7] / 1.6; ln = math.hypot(tx - bx, ty - by); ux, uy = (tx - bx) / ln, (ty - by) / ln; t = (xx - bx) * ux + (yy - by) * uy; e = np.abs(-(xx - bx) * uy + (yy - by) * ux)
                kn |= on & (t > -1.5) & (t < ln + 2) & (e < hw * np.sqrt(np.clip(1 - np.clip(t / (ln + 2), 0, 1) ** 1.6, 0, 1)) + .8)
            fx, fy = C[0], C[1]; R = 15 if k.startswith('hero5') else 13
        else:
            if k == 'hero' and act == 'walk': an = C[2] = 128; dx, dy = math.cos(math.radians(an)), math.sin(math.radians(an))
            bk_ = 9 if k.startswith('hero5') else 8
            near = skin & (np.hypot(xx - (hx - dx * bk_), yy - (hy - dy * bk_)) < 11)
            fx, fy = (float(xx[near].mean()), float(yy[near].mean())) if near.sum() > 40 else (hx - dx * bk_, hy - dy * bk_); C[0], C[1] = round(fx, 1), round(fy, 1); R = 15 if k.startswith('hero5') else 13
        # 날 가장자리에 남은 잿빛과 푸른빛 조각까지 (칼 축에서 가까운 곳만)
        t = (xx - hx) * bx0 + (yy - hy) * by0; e = np.abs(-(xx - hx) * by0 + (yy - hy) * bx0); ax_ = np.ones_like(on) if k == 'hero' and act != 'attack' and not grip else (t > -4) & (t < 52) & (e < 16)
        gr = on & ax_ & (((h > 185) & (h < 350) & (s > .04)) | (s < .16) | (s < .26) & (v < .5)) & ~m[..., 0]
        if not X:
            for _ in range(4 if k == 'hero' and not grip or k.startswith('hero5') else 18): kn = kn | nd.binary_dilation(kn, np.ones((3, 3))) & gr
        # 맨손으로 보일 때 남는 어두운 날 조각: 칼 축을 따라 주먹 밖으로 이어진 어둡거나 잿빛인 것
        if not X and not (k == 'hero' and act != 'attack' and not grip):
            ln = float(np.percentile(t[kn], 99)) if kn.any() else 0; dk = (a[..., 3] > 200) & (t > 2.5) & (t < ln + 5) & (e < 13) & ((v < .52) | (s < .36) | ((h > 185) & (h < 350))) & ~m[..., 0]
            for _ in range(6 if k.startswith('hero5') else 16): kn = kn | nd.binary_dilation(kn, np.ones((3, 3))) & dk
        # 실처럼 남은 외곽선과 외딴 점
        nr = nd.binary_dilation(kn, np.ones((3, 3)), iterations=6); bd = on & ~kn; op = nd.binary_dilation(nd.binary_opening(np.pad(bd, 3), np.ones((3, 3)))[3:-3, 3:-3], np.ones((3, 3))); kn |= bd & nr & ~op
        lab, n = nd.label(on & ~kn, np.ones((3, 3))); sz = nd.sum(np.ones_like(lab), lab, range(1, n + 1))
        for j in range(1, n + 1):
            if sz[j - 1] < 120 and (nr & (lab == j)).any(): kn |= lab == j
        # 칼이 몸을 가리던 자리: 칼을 빼고 다물었을 때 몸 안에 드는 곳
        body = (a[..., 3] > 200) & ~kn; pad = 24; it_ = 15 if X and len(X) > 3 or act == 'attack' else 7  # 칼이 다리를 크게 가린 칸은 더 넓게 잇는다
        bp = np.pad(body, pad); cl = nd.binary_closing(bp, nd.generate_binary_structure(2, 1), iterations=it_)[pad:-pad, pad:-pad]; fill = kn & cl & (a[..., 3] > 200)
        lab, n = nd.label(fill)
        for j in range(1, n + 1):
            if (lab == j).sum() < 25: fill[lab == j] = 0
        hand = on & ~kn & (np.hypot(xx - fx, yy - fy) < R); m[..., 1] = kn; m[..., 2] = hand; m[..., 0] = (m[..., 0] & ~kn) | fill
    W[k]['g'] = 1; Image.fromarray((M * 255).astype(np.uint8)).quantize(8, dither=0).save(MP); print(k, os.path.getsize(MP) // 1024, 'KB')
open(WJ, 'w', encoding='utf-8').write(HEAD + 'window.WEAR38=' + json.dumps(W, separators=(',', ':')) + ';\n')
