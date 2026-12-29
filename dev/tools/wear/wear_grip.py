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
def hsv(a):
    r, g, b = [a[..., i].astype(np.float32) / 255 for i in range(3)]; mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; return h, d / np.maximum(mx, 1e-6), mx
for k in [k for k in W if k.split('_')[0] in ('hero', 'hero2', 'hero3', 'hero4', 'hero5')]:
    A = '_' in k  # 갑옷 그림은 서기와 걷기가 빈손이라 공격만 옮긴다
    q = IX['characters/' + k]; P = q['p']; im = np.array(Image.open(os.path.join(B, q['f'])).convert('RGBA')); MP = os.path.join(B, 'wear_' + k + '.png'); M = np.array(Image.open(MP).convert('RGB')) > 128
    for i, f in enumerate(P['fr']):
        C = W[k]['c'][i]
        if not f or not C or C[7] == 2 or C[2] == 0 or A and C[7] != 1: continue
        x, y, w, hh = map(int, f[:4]); a = im[y:y + hh, x:x + w]; m = M[y:y + hh, x:x + w]; on = a[..., 3] > 60; h, s, v = hsv(a); yy, xx = np.mgrid[0:hh, 0:w]; hx, hy, an = C[:3]; act, dr = P['act'][i], P['map'][i]
        dx, dy = math.cos(math.radians(an)), math.sin(math.radians(an)); kn = m[..., 1].copy(); skin = on & (h < 33) & (s > .3) & (v > .42) & ~kn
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
        else:
            if k == 'hero' and act == 'walk': an = C[2] = 128; dx, dy = math.cos(math.radians(an)), math.sin(math.radians(an))
            bk_ = 9 if k.startswith('hero5') else 8
            near = skin & (np.hypot(xx - (hx - dx * bk_), yy - (hy - dy * bk_)) < 11)
            fx, fy = (float(xx[near].mean()), float(yy[near].mean())) if near.sum() > 40 else (hx - dx * bk_, hy - dy * bk_); C[0], C[1] = round(fx, 1), round(fy, 1); R = 15 if k.startswith('hero5') else 13
        # 날 가장자리에 남은 잿빛과 푸른빛 조각까지
        gr = on & (((h > 185) & (h < 350) & (s > .04)) | (s < .16) | (s < .26) & (v < .5)) & ~m[..., 0]
        for _ in range(4): kn = kn | nd.binary_dilation(kn, np.ones((3, 3))) & gr
        # 칼이 몸을 가리던 자리: 칼을 빼고 다물었을 때 몸 안에 드는 곳
        body = on & ~kn; pad = 12; bp = np.pad(body, pad); cl = nd.binary_closing(bp, nd.generate_binary_structure(2, 1), iterations=7)[pad:-pad, pad:-pad]; fill = kn & cl & (a[..., 3] > 200)
        lab, n = nd.label(fill)
        for j in range(1, n + 1):
            if (lab == j).sum() < 25: fill[lab == j] = 0
        hand = on & ~kn & (np.hypot(xx - fx, yy - fy) < R); m[..., 1] = kn; m[..., 2] = hand; m[..., 0] = (m[..., 0] & ~kn) | fill
    W[k]['g'] = 1; Image.fromarray((M * 255).astype(np.uint8)).quantize(8, dither=0).save(MP); print(k, os.path.getsize(MP) // 1024, 'KB')
open(WJ, 'w', encoding='utf-8').write(HEAD + 'window.WEAR38=' + json.dumps(W, separators=(',', ':')) + ';\n')
