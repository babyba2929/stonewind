"""스톤(돈) 그림: 가운데 구멍을 뚫고 둘레에 무늬를 새긴 돌 동전. 한 닢(stone)과 무더기(stone_pile). 코드로 그린 창작 그림이다.
쓰는 법: python3 tools/art_ui/make_stone.py work/game   → ext/ui/stone.png, stone_pile.png 와 resource-pack.json 의 ui.items"""
import sys, json, os
import numpy as np, cv2
G = sys.argv[1]; N = 480; rng = np.random.default_rng(7)
def noise(s, n=N):
    return cv2.resize(rng.random((max(2, n // s),) * 2).astype(np.float32), (n, n), interpolation=cv2.INTER_CUBIC) - .5
def coin(seed, tint=(1, 1, 1)):
    global rng; rng = np.random.default_rng(seed)
    y, x = np.mgrid[:N, :N].astype(np.float32); x = (x - N / 2) / (N / 2); y = (y - N / 2) / (N / 2); r = np.hypot(x, y); a = np.arctan2(y, x)
    R = .86 + .022 * np.sin(a * 3 + 1.1) + .016 * np.sin(a * 5 + seed) + .012 * np.sin(a * 9 + 2) + .010 * np.sin(a * 17)   # 손으로 깎은 테두리
    h0 = .225 + .012 * np.sin(a * 4 + 2)                                                                                        # 구멍
    d = np.minimum(R - r, r - h0); ins = d > 0
    H = np.clip(d / .12, 0, 1); H = 1 - (1 - H) ** 2.2                                                                          # 둥근 모서리
    ring = np.exp(-((r - .70) / .026) ** 2)                                                   # 파낸 둥근 줄 둘
    k = 6; aa = (a + np.pi / k) % (2 * np.pi / k) - np.pi / k; ray = np.exp(-((aa * r) / .040) ** 2) * np.clip((r - .36) / .03, 0, 1) * np.clip((.60 - r) / .03, 0, 1)     # 해살 무늬 여덟
    dot = np.exp(-(((((a) % (2 * np.pi / k)) - np.pi / k) * r / .050) ** 2 + ((r - .50) / .050) ** 2))
    H = H * 1.25 - .34 * np.clip(ring + ray + dot, 0, 1) + .30 * noise(80) + .12 * noise(30) + .05 * noise(12)
    H = cv2.GaussianBlur(H, (0, 0), 3.2); gx = cv2.Sobel(H, cv2.CV_32F, 1, 0, ksize=3) * 2.1; gy = cv2.Sobel(H, cv2.CV_32F, 0, 1, ksize=3) * 2.1
    lit = np.clip(.86 + (gx * .8 + gy * 1.15) * 1.5, .34, 1.32); lit = lit * (1.02 - .22 * (y * .7 + x * .3)); carve = np.clip(ring + ray + dot, 0, 1)
    base = np.array([196, 184, 164], np.float32); warm = np.array([224, 196, 142], np.float32); m = np.clip(.45 + 1.5 * noise(70), 0, 1)[..., None]
    c = (base * (1 - m * .55) + warm * m * .55) * np.array(tint, np.float32); c = c * (1 - .50 * carve[..., None]); sp = (noise(5) > .40) | (noise(7) < -.44); c[sp] *= .82
    rgb = np.clip(c * lit[..., None], 0, 255); out = np.zeros((N, N, 4), np.float32); ed = np.clip(d / .012, 0, 1)
    ln = np.clip(1 - (d - .0) / .035, 0, 1)[..., None]; rgb = rgb * (1 - ln * .82) + np.array([46, 32, 22], np.float32) * ln * .82; out[..., :3] = rgb; out[..., 3] = ed * 255
    return out
def small(im, s):
    a = im[..., 3:] / 255; p = cv2.resize(im[..., :3] * a, (s, s), interpolation=cv2.INTER_AREA); q = cv2.resize(im[..., 3], (s, s), interpolation=cv2.INTER_AREA)
    o = np.zeros((s, s, 4), np.float32); o[..., :3] = p / np.maximum(q[..., None] / 255, 1e-3); o[..., 3] = q; return o
def over(dst, src, X, Y, sq=1.0, sh=.4):
    h, w = src.shape[:2]; src = cv2.resize(src, (w, int(h * sq)), interpolation=cv2.INTER_AREA); h = src.shape[0]
    for off, col in (((3, 5), 1), ((0, 0), 0)):
        x0, y0 = X + off[0], Y + off[1]; x1, y1 = max(0, x0), max(0, y0); x2, y2 = min(dst.shape[1], x0 + w), min(dst.shape[0], y0 + h); s = src[y1 - y0:y2 - y0, x1 - x0:x2 - x0]; D = dst[y1:y2, x1:x2]
        a = s[..., 3:] / 255 * (sh if col else 1); rgb = np.zeros_like(s[..., :3]) + np.array([30, 18, 10]) if col else s[..., :3]; oa = a + D[..., 3:] / 255 * (1 - a)
        D[..., :3] = (rgb * a + D[..., :3] * D[..., 3:] / 255 * (1 - a)) / np.maximum(oa, 1e-3); D[..., 3:] = oa * 255
save = lambda im, f: cv2.imwrite(f, np.clip(im[..., [2, 1, 0, 3]], 0, 255).astype(np.uint8))
E = G + '/ext/'; one = np.zeros((96, 96, 4), np.float32); over(one, small(coin(3), 90), 3, 1, 1, .35); save(one, E + 'ui/stone.png')
p = np.zeros((192, 192, 4), np.float32); C = [small(coin(s, t), 104) for s, t in ((5, (.96, .95, .94)), (8, (1.04, 1, .92)), (11, (.93, .95, .98)), (3, (1.02, 1, .97)))]
for i, (X, Y, k) in enumerate([(4, 104, 0), (82, 108, 1), (6, 84, 2), (84, 88, 0), (44, 118, 3), (8, 64, 1), (44, 97, 2), (44, 77, 1)]): over(p, C[k], X, Y, .62, .5)
over(p, small(coin(3), 100), 46, 4, .96, .5); save(small(p, 96), E + 'ui/stone_pile.png')
P = E + 'resource-pack.json'; pack = json.load(open(P, encoding='utf8')); IT = pack['ui']['items']
for k in ('stone', 'stone_pile'): IT[:] = [x for x in IT if x['id'] != k] + [{'id': k, 'file': f'ui/{k}.png'}]
json.dump(pack, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('stone ok')
