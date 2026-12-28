#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""하늘마루(네 번째 땅) 지형 생성기 (v3.8)

쓰는 법: python3 game/src/world4/make_world4.py [지도 그림도 만들려면 --map]
내는 것: game/data/world4.js  (window.WORLD4, 그리고 window.WORLD 뒤에 이어 붙이는 코드), game/assets/maps/world4.jpg

- 태고의 섬(world3.js, y 448~583)의 아래쪽에 136줄을 이어 붙인다. 앞의 세 땅의 칸 좌표와 저장은 그대로다. 좌표 약속은 make_world2.py 머리말과 같다.
- 구름 바다 위에 뜬 땅이다. 한가운데 세로축을 따라 도시 → 구름 문 → 거울 하늘못을 건너는 흰 다리 → 큰길 → 하늘 신전이 이어지고, 서쪽은 황금 들판, 동쪽은 꽃비 숲이다.
바닥 글자(F)에 새로 더한 것: h 황금 들 | H 짙은 황금 들 | k 꽃비 숲 바닥 | K 짙은 꽃비 숲 | m 대리석 광장 | M 대리석 길 | c 흰 바위 언덕
지역 글자(Z): u 하늘마루, v 황금 들판, w 꽃비 숲, x 거울 하늘못, y 신전 언덕"""
import heapq, json, math, os, sys
from collections import deque
W, Y0, H4 = 256, 584, 136
K, OX, OY = 4.5, 4, Y0 + 64
PW, PH = 900, 510
HERE = os.path.dirname(os.path.abspath(__file__)); GAME = os.path.dirname(os.path.dirname(os.path.dirname(HERE))); OUT = os.path.join(GAME, 'data', 'world4.js')
def h2(x, y, s):
    n = (x * 374761393 + y * 668265263 + s * 2246822519) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffffffff) / 4294967296
def noise(x, y, s, f):
    x, y = x / f, y / f; i, j = math.floor(x), math.floor(y); a, b = x - i, y - j; a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b); g = lambda p, q: h2(p, q, s)
    return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b
def fb(x, y, s, f): return (noise(x, y, s, f) * .55 + noise(x, y, s + 7, f / 2.1) * .3 + noise(x, y, s + 13, f / 4.3) * .15) * 2 - 1
def g2p(gx, gy): return 32 * ((gx - OX) - (gy - OY)) / K, 16 * ((gx - OX) + (gy - OY)) / K
def p2g(u, v): a, b = u * K / 32, v * K / 16; return round((a + b) / 2 + OX), round((b - a) / 2 + OY)
def inside(P, x, y):
    c, n = False, len(P)
    for i in range(n):
        x1, y1 = P[i]; x2, y2 = P[i - 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c
def segd(P, x, y):
    b = 1e9
    for (x1, y1), (x2, y2) in zip(P, P[1:]):
        dx, dy = x2 - x1, y2 - y1; t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy or 1))); b = min(b, math.hypot(x - x1 - t * dx, y - y1 - t * dy))
    return b
# ---------------------------------------------------------------- 손으로 적은 표 (지도 그림 좌표 900x510). 가운데 축은 u = 450
AX = 450
HALF = [(0, 46), (58, 34), (112, 44), (150, 74), (166, 112), (206, 132), (262, 126), (318, 140), (366, 176), (398, 226), (402, 282), (376, 334), (322, 368), (262, 384), (214, 410), (170, 446), (110, 466), (50, 474), (0, 478)]
COAST = [(AX + a, b) for a, b in HALF] + [(AX - a, b) for a, b in reversed(HALF[1:-1])]
BASE, LAKE, TEMPLE, GATE = (AX, 404), (AX, 262, 122, 44), (AX, 132), (AX, 344)
FIELD, WOOD = (176, 262), (724, 262)
ROADS = [([BASE, GATE, (AX, 316), (AX, 262), (AX, 206), (AX, 170), TEMPLE], 2.3, 'M'),
         ([BASE, (356, 392), (276, 352), (214, 316), FIELD], 1.2, 'M'), ([FIELD, (150, 214), (206, 182), (262, 170)], .9, 'M'), ([FIELD, (112, 290)], .8, 'M'),
         ([BASE, (544, 392), (624, 352), (686, 316), WOOD], 1.2, 'M'), ([WOOD, (752, 214), (694, 182), (638, 170)], .9, 'M'), ([WOOD, (790, 290)], .8, 'M'),
         ([(262, 170), (330, 196), (AX, 206)], 1.0, 'M'), ([(638, 170), (570, 196), (AX, 206)], 1.0, 'M')]
WALLS = [[(300, 140), (312, 200), (300, 262), (306, 330), (330, 356)], [(600, 140), (588, 200), (600, 262), (594, 330), (570, 356)], [(306, 180), (372, 184), (420, 178)], [(594, 180), (528, 184), (480, 178)], [(330, 356), (392, 346), (424, 346)], [(570, 356), (508, 346), (476, 346)]]
PONDS = [(330, 452, 20, 9), (570, 452, 20, 9), (112, 214, 22, 10), (806, 214, 16, 8), (668, 300, 17, 8), (232, 262, 13, 6)]
HUBS = {'skyhold': (BASE, '하늘마루'), 'goldfield': (FIELD, '황금 들판'), 'bloomwood': (WOOD, '꽃비 숲'), 'mirrorlake': ((AX, 212), '거울 하늘못'), 'skytemple': ((AX, 160), '신전 앞'), 'goldend': ((112, 290), '바람 언덕'), 'bloomend': ((790, 290), '꽃 끝 벼랑')}
ZL = {'skyhold': 'u', 'goldfield': 'v', 'bloomwood': 'w', 'mirrorlake': 'x', 'skytemple': 'y'}
T = [['w'] * W for _ in range(H4)]; F = [['s'] * W for _ in range(H4)]; Z = [['.'] * W for _ in range(H4)]; P, land = {}, set()
for j in range(H4):
    for x in range(W):
        u, v = g2p(x, Y0 + j)
        if not (-20 < u < PW + 20 and -20 < v < PH + 20): continue
        P[x, j] = (u, v)
        if inside(COAST, u + fb(x, j, 411, 12) * 11, v + fb(x, j, 423, 12) * 8): land.add((x, j))
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1)); bg = p2g(*BASE); st = (bg[0], bg[1] - Y0); seen, q = {st}, deque([st])
while q:
    a = q.popleft()
    for d in N4:
        b = (a[0] + d[0], a[1] + d[1])
        if b in land and b not in seen: seen.add(b); q.append(b)
land = seen; zone, wall = {}, {}
def zof(u, v):
    if abs(u - AX) < 150 and v < 180: return 'skytemple'
    if abs(u - AX) < 148 and v < 346: return 'mirrorlake'
    if abs(u - AX) < 128 + max(0, v - 400) * .9 and v >= 346: return 'skyhold'
    return 'goldfield' if u < AX else 'bloomwood'
for c in land: u, v = P[c]; zone[c] = zof(u + fb(*c, 431, 10) * 9, v + fb(*c, 441, 10) * 6)
for c in land:
    x, j = c; u, v = P[c]; z = zone[c]; Z[j][x] = ZL[z]; r, n1, n2 = h2(x, j, 5), fb(x, j, 451, 9), fb(x, j, 461, 5); f, t = 'h', '.'
    if z == 'skyhold': f = 'c' if n1 > .25 else 'h'; t = 'T' if n1 * .6 + (r - .5) * .7 > .4 else ('g' if r < .08 else '.')
    elif z == 'goldfield': f = 'H' if n1 + n2 * .4 > .12 else 'h'; t = 'T' if n1 * .7 + n2 * .4 + (r - .5) * .6 > .33 else ('g' if n2 > .02 and r < .62 or r < .12 else '.')
    elif z == 'bloomwood': f = 'K' if n1 + n2 * .4 > -.02 else 'k'; t = 'T' if n1 * .7 + n2 * .5 + (r - .5) * .5 > .08 else ('g' if r < .2 else '.')
    elif z == 'mirrorlake': f = 'c' if n1 > -.1 else 'k'; t = 'T' if n1 * .6 + (r - .5) * .7 > .36 else ('g' if r < .1 else '.')
    else: f = 'c'; t = 'T' if n1 * .6 + n2 * .3 + (r - .5) * .6 > .36 else ('c' if n1 * .9 + n2 * .4 > .66 else '.')
    for px, py, pa, pb in [LAKE] + PONDS:
        d = math.hypot((u - px) / pa, (v - py) / pb) + fb(x, j, 471, 5) * (.05 if pa > 60 else .14)
        if d < 1: f, t = 'w', 'w'
        elif d < 1.16 and pa > 60: f, t = 'c', '.' if r > .1 else 'T'
        elif d < 1.4 and t == 'T': t = 'g'
    F[j][x], T[j][x] = f, t
# 벼랑 끝: 한 칸은 낮은 바위나 빈 땅
for (x, j) in land:
    near = min((max(abs(a), abs(b)) for a in range(-2, 3) for b in range(-2, 3) if (x + a, j + b) not in land), default=9)
    if near == 1 and T[j][x] != 'w': F[j][x] = 'c'; T[j][x] = 'T' if h2(x // 2, j // 2, 503) < .34 else '.'
for c in land:
    x, j = c; u, v = P[c]; uu, vv = u + fb(x, j, 511, 7) * 5, v + fb(x, j, 513, 7) * 4
    for L in WALLS:
        if segd(L, uu, vv) < 5.4 and T[j][x] != 'w': T[j][x] = 'c'; wall[c] = 1
road = {}
def walk(a, b):
    D, pre, hp = {a: 0}, {}, [(0, a)]
    while hp:
        c, k = heapq.heappop(hp)
        if k == b: break
        if c > D[k]: continue
        for d in N4:
            n = (k[0] + d[0], k[1] + d[1])
            if n not in land: continue
            u, v = P[n]; ax = abs(u - AX) < 9 and v > 120; w = (.2 + abs(u - AX) * .05 if ax else 1 + fb(n[0], n[1], 521, 6) * .5) + (0 if ax else 60 if T[n[1]][n[0]] == 'w' else 5 if T[n[1]][n[0]] == 'c' else 1.6 if T[n[1]][n[0]] == 'T' else 0)
            if c + w < D.get(n, 1e9): D[n] = c + w; pre[n] = k; heapq.heappush(hp, (c + w, n))
    o = [b]
    while o[-1] != a: o.append(pre[o[-1]])
    return o[::-1]
def cell(p): g = p2g(*p); c = (g[0], g[1] - Y0); return c if c in land else min(land, key=lambda q: abs(q[0] - c[0]) + abs(q[1] - c[1]))
for pts, hw, fl in ROADS:
    line = []
    for a, b in zip(pts, pts[1:]): line += walk(cell(a), cell(b))
    main = hw > 2
    for (x, j) in line:
        for b in range(-3, 4):
            for a in range(-3, 4):
                n = (x + a, j + b)
                if n not in land: continue
                u, v = P[n]
                if (abs(u - AX) <= 17 if main else math.hypot(a, b) <= hw + .12) and (main or T[n[1]][n[0]] != 'w'): road[n] = 'm' if main else fl
                if T[n[1]][n[0]] in 'Tc' and math.hypot(a, b) <= (3.4 if main else 2.4 if n in wall else 1.9 + h2(n[0], n[1], 531)): T[n[1]][n[0]] = '.'
for (x, j), f in road.items(): T[j][x] = '='; F[j][x] = f
def put(x, j, t, f=None):
    if (x, j) in land:
        T[j][x] = t
        if f: F[j][x] = f
def clear(c, r):
    for b in range(-r - 1, r + 2):
        for a in range(-r - 1, r + 2):
            n = (c[0] + a, c[1] + b)
            if n in land and math.hypot(a, b) <= r + .3 and T[n[1]][n[0]] in 'Tcg': put(*n, '.')
for k, (p, n) in HUBS.items(): clear(cell(p), 4)
# ---------------------------------------------------------------- 도시: 둥근 대리석 광장, 가운데 분수, 둘레에 집
bx, bj = cell(BASE)
for b in range(-16, 17):
    for a in range(-16, 17):
        n = (bx + a, bj + b); d = math.hypot(a, b)
        if n not in land or T[n[1]][n[0]] == 'w': continue
        if d <= 13.5: put(*n, '=' if d <= 10.2 else ('.' if T[n[1]][n[0]] in 'Tc' and h2(*n, 541) < .75 else T[n[1]][n[0]]), 'm' if d <= 9.4 else 'M' if d <= 10.2 else None)
for b in (-1, 0, 1):
    for a in (-1, 0, 1): put(bx + a, bj + b, 'x')
def block(n, r=1):
    for b in range(-r, 1):
        for a in range(-r, 1): put(n[0] + a, n[1] + b, 'x')
HOUSE = []
for a, b in [(-10, 2), (-9, -5), (-4, -10), (3, -11), (9, -7), (11, 0), (8, 8), (0, 11), (-7, 8)]:
    u, v = P.get((bx + a, bj + b), (AX, 0)); n = (bx + a, bj + b)
    if n in land and n not in road and abs(u - AX) > 30: block(n); HOUSE.append([n[0], n[1] + Y0])
PIL, LAMP = [], []
def ctr(u, v): g = p2g(u, v); return (g[0], g[1] - Y0)
def pair(du, v):  # 축(u=450)에서 양쪽으로 같은 칸 수만큼 떨어진 두 칸
    c = ctr(AX, v); n = max(1, round(du * K / 32 / 2 * 1)); return [(c[0] - n, c[1] + n), (c[0] + n, c[1] - n)]
for i, v in enumerate(range(312, 368, 15)):
    if abs(v - GATE[1]) < 8: continue
    for c in pair(28, v):
        if c in land and c not in road: put(*c, 'x', 'c'); PIL.append([c[0], c[1] + Y0])
for v in range(150, 204, 15):
    for c in pair(28, v):
        if c in land and c not in road: put(*c, 'x', 'c'); PIL.append([c[0], c[1] + Y0])
for v in range(224, 306, 20):   # 다리 위의 등불: 물 위에 세운다
    for c in pair(28, v):
        if c in land and c not in road: put(*c, 'x', 'w'); LAMP.append([c[0], c[1] + Y0])
# 구름 문: 두 기둥 자리만 막는다
gx = ctr(*GATE)
for d in (-1, 1):
    for o in (0, 1): c = ctr(AX + d * (24 + o * 5), GATE[1]); put(*c, 'x', 'c')
# 하늘 신전: 그림의 발이 닿는 자리를 막고 계단 아래에 문을 둔다
tx, tj = cell(TEMPLE)
for c in land:
    u, v = P[c]
    if abs(u - AX) <= 62 and 74 <= v <= 127 or abs(u - AX) <= 80 and 88 <= v <= 116: put(*c, 'x', 'c')
for b in range(-1, 4):
    for a in range(-1, 4):
        n = (tx + a, tj + b)
        if n in land and P[n][1] > 128 and T[n[1]][n[0]] in 'cTxg.': put(*n, '=', 'm')
put(tx, tj, 'D', 'm')
def objs(c, L):
    for a, b, t in L: put(c[0] + a, c[1] + b, t)
objs((bx, bj), [(-6, 3, 'o'), (6, 3, 'o'), (-3, 7, 'o'), (3, 6, 'J'), (-6, -2, 'J'), (6, -4, 'J')])
# ---------------------------------------------------------------- 걸어서 닿지 않는 주머니는 막는다
WALK = set('.g=D'); st2 = (bx + 3, bj + 3); put(*st2, '='); seen, q = {st2}, deque([st2])
while q:
    a = q.popleft()
    for d in N4:
        b = (a[0] + d[0], a[1] + d[1])
        if b in land and b not in seen and T[b[1]][b[0]] in WALK: seen.add(b); q.append(b)
cut = 0
for (x, j) in land:
    if T[j][x] in WALK and (x, j) not in seen: T[j][x] = 'T'; cut += 1
hubs = {}
for k, (p, n) in HUBS.items(): c = st2 if k == 'skyhold' else cell(p); c = min(seen, key=lambda q: abs(q[0] - c[0]) + abs(q[1] - c[1])); hubs[k] = {'x': c[0], 'y': c[1] + Y0, 'n': n}
hubs['skyhall_d'] = {'x': tx, 'y': tj + Y0, 'n': '하늘 신전'}
# 구름 바다에 뜬 작은 섬들, 벼랑에서 떨어지는 물줄기
ISL = [[*ctr(u, v), s] for u, v, s in [(44, 120, 1), (150, 70, .7), (238, 44, .85), (662, 40, .8), (770, 74, 1), (862, 128, .75), (30, 330, .8), (872, 344, 1), (120, 440, 1.05), (238, 484, .7), (666, 488, .75), (790, 440, .95)]]; ISL = [[a, b + Y0, s] for a, b, s in ISL]
FALL = []
for px, py, pa, pb in PONDS[:2]:
    c = max((c for c in land if abs(P[c][0] - px) < 6), key=lambda c: P[c][1]); FALL.append([c[0], c[1] + Y0, 2.6])
for u in (74, 826, 250, 650):
    c = max((c for c in land if abs(P[c][0] - u) < 6), key=lambda c: P[c][1]); FALL.append([c[0], c[1] + Y0, 1.5])
def _runs(r):
    o = []
    for c in r:
        if o and o[-1][0] == c: o[-1][1] += 1
        else: o.append([c, 1])
    return o
rle = lambda r: ''.join((c if n == 1 else f'{c}{n}') for c, n in _runs(r))
data = dict(v=1, y0=Y0, h=H4, K=K, ox=OX, oy=OY, pic=[PW, PH], img='assets/maps/world4.jpg', zones=list(ZL), names={'skyhold': '하늘마루', 'goldfield': '황금 들판', 'bloomwood': '꽃비 숲', 'mirrorlake': '거울 하늘못', 'skytemple': '신전 언덕'}, hubs=hubs,
            doors={'skyhall_d': {'x': tx, 'y': tj + Y0, 'out': [tx + 1, tj + Y0 + 1]}}, start=[st2[0], st2[1] + Y0], fountain=[bx, bj + Y0], gate=[gx[0], gx[1] + Y0], temple=[tx, tj + Y0], pillars=PIL, lamps=LAMP, houses=HOUSE, islets=ISL, falls=FALL)
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
s = '''// 돌바람 부족 네 번째 땅 「하늘마루」 (v3.8). game/src/world4/make_world4.py 가 만든 파일 - 손으로 고치지 말 것.
// 태고의 섬(world3.js)의 아래에 %d줄을 이어 붙인다. 앞의 세 땅의 칸, 저장, 지역 번호는 그대로다. 이 파일이 없으면 세 땅만으로 돈다.
window.WORLD4=%s;
WORLD4.T=[
%s
];
WORLD4.F=[
%s
];
WORLD4.Z=[
%s
];
(w=>{const a=WORLD4;if(!w||!w.c3||!Array.isArray(w.T)||w.T.length!=a.y0||w.w!=256){window.WORLD4=null;return}w.T.push(...a.T);w.F.push(...a.F);w.Z.push(...a.Z);w.h+=a.h;w.zones=[...w.zones,...a.zones];w.names={...(w.names||{}),...a.names};Object.assign(w.hubs,a.hubs);Object.assign(w.doors,a.doors);w.c4=a;w.starts.push(a.start)})(window.WORLD);
''' % (H4, J(data), ',\n'.join('"' + rle(r) + '"' for r in T), ',\n'.join('"' + rle(r) + '"' for r in F), ',\n'.join('"' + rle(r) + '"' for r in Z))
open(OUT, 'w', encoding='utf8').write(s); cnt = {}
for c in seen: cnt[zone[c]] = cnt.get(zone[c], 0) + 1
print('world4.js', len(s), '걸을 수 있는 칸', cnt, '막은 칸', cut, '기둥', len(PIL), '등', len(LAMP), '집', len(HOUSE), {k: (h['x'], h['y']) for k, h in hubs.items()})
# ---------------------------------------------------------------- 지도 그림 (두 배로 그려 줄인다)
if '--map' in sys.argv:
    import numpy as np
    from PIL import Image, ImageDraw, ImageFilter
    S = 3; E = os.path.join(GAME, 'ext') + '/'; tex = lambda n: Image.open(E + f'textures/{n}.jpg').convert('RGB')
    def tiled(n, k): t = tex(n); t = t.resize((max(8, int(t.width * k)), max(8, int(t.height * k * .6))), Image.LANCZOS); o = Image.new('RGB', (PW * S, PH * S)); [o.paste(t, (a, b)) for a in range(0, PW * S, t.width) for b in range(0, PH * S, t.height)]; return o
    im = tiled('cloudsea', .8); poly = lambda d, c, dy=0, g=0: d.polygon([(P[c][0] * S, (P[c][1] - 3.9 + dy) * S - g), (P[c][0] * S + 7.8 * S, (P[c][1] + dy) * S), (P[c][0] * S, (P[c][1] + 3.9 + dy) * S + g), (P[c][0] * S - 7.8 * S, (P[c][1] + dy) * S)], fill=255)
    def mask(cs, dy=0): m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m); [poly(d, c, dy, 1) for c in cs]; return m
    glow = mask(land).filter(ImageFilter.GaussianBlur(26)); im.paste((255, 255, 255), (0, 0), glow.point(lambda v: int(v * .75))); cl = tiled('skycliff', .5)
    for k in range(26, 0, -1): f = 1 - k / 34; sh = Image.eval(cl, lambda v, f=f: int(v * (.55 + .4 * f))); im.paste(sh, (0, 0), mask([c for c in land if (c[0] + 1, c[1]) not in land or (c[0], c[1] + 1) not in land or (c[0] + 1, c[1] + 1) not in land], k * .95))
    im.paste((255, 255, 255), (0, 0), Image.fromarray((np.array(mask([c for c in land if (c[0] + 1, c[1]) not in land or (c[0], c[1] + 1) not in land], 27).filter(ImageFilter.GaussianBlur(16))) * .8).astype('uint8')))
    TX = {'h': 'skygold', 'H': 'skygold2', 'k': 'skybloom', 'K': 'skybloom2', 'm': 'skymarble', 'M': 'skypath', 'c': 'skystone', 'w': 'skylake'}
    for f in 'cHhKkwMm': cs = [c for c in land if F[c[1]][c[0]] == f]; im.paste(tiled(TX[f], .34), (0, 0), mask(cs).filter(ImageFilter.GaussianBlur(1.4)))
    sp = {}
    def spr(n, h):
        if (n, h) not in sp: a = Image.open(E + n + '/main.png').convert('RGBA'); a = a.crop(a.getbbox()); sp[n, h] = a.resize((max(1, int(a.width * h / a.height)), h), Image.LANCZOS)
        return sp[n, h]
    def place(n, c, h, dy=0): a = spr(n, int(h * S)); u, v = (P[c] if c in P else g2p(c[0], c[1] + Y0)); im.paste(a, (int(u * S - a.width / 2), int((v + dy) * S - a.height + 2)), a)
    ob = []
    for c in land:
        t, f, r = T[c[1]][c[0]], F[c[1]][c[0]], h2(*c, 3)
        if t == 'T' and r < .62: ob.append((c, {'h': 'environment/tree_gold' if r < .3 else 'environment/tree_amber', 'H': 'environment/tree_amber', 'k': 'environment/tree_bloom', 'K': 'environment/tree_violet' if r < .3 else 'environment/tree_blossom'}.get(f, 'environment/boulder_sky'), 15 if f in 'hHkK' else 7))
        elif t == 'c' and r < .5: ob.append((c, 'environment/crag_sky', 13))
    ob += [((a, b - Y0), 'buildings/sky_pillar', 21) for a, b in PIL + LAMP] + [((a, b - Y0), 'buildings/house_sky', 20) for a, b in HOUSE] + [((bx, bj), 'buildings/sky_fountain', 22), (gx, 'buildings/sky_gate', 46), ((tx, tj), 'buildings/sky_temple', 112)] + [((a, b - Y0), 'environment/sky_islet', 42 * k) for a, b, k in ISL]
    for c, n, h in sorted(ob, key=lambda o: o[0][0] + o[0][1]): place(n, c, h)
    im.resize((PW * 3 // 2, PH * 3 // 2), Image.LANCZOS).save(os.path.join(GAME, 'assets/maps/world4.jpg'), quality=82); print('지도', im.size)
