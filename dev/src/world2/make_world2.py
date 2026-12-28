#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""하얀숨 대륙(두 번째 대륙) 지형 생성기 (v3.6)

쓰는 법: python3 game/src/world2/make_world2.py [미리보기.png]
내는 것: game/data/world2.js  (window.WORLD2, 그리고 window.WORLD 뒤에 이어 붙이는 코드)

- 첫 대륙(data/world.js, 256x256)의 아래쪽에 192줄을 이어 붙인다. 첫 대륙의 칸 좌표와 저장은 그대로다.
- 좌표 약속은 첫 대륙과 같다: 칸 (gx,gy) 의 화면 중심 = ((gx-gy)*32,(gx+gy)*16), 지도 그림의 점 (u,v)*K = 화면 좌표.
- 아래 표(해안선, 지역 다각형, 길, 마을 배치)를 손으로 적고, 가장자리만 좌표 해시로 흔든다. 난수가 없어 결과가 늘 같다.

칸 글자(T)는 첫 대륙과 같다 (make_world.py 머리말). 바닥 글자(F)에 새로 더한 것:
  u 눈 | U 깊은 눈(숲) | a 오로라 눈 | I 빙하 | i 언 호수(걸을 수 있다) | q 다져진 눈길 | e 따뜻한 땅 | O 온천물(막힘)
지역 글자(Z): k 모락 마을, l 눈꽃 벌판, m 솔눈 숲, n 거울 호수, o 김나는 골짜기, p 푸른 빙하, q 오로라 언덕"""
import heapq, json, math, os, sys
from collections import deque

W, Y0, H2 = 256, 256, 192
K, OX, OY = 4.5, 4, Y0 + 92
PW, PH = 1240, 700
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(HERE))), 'data', 'world2.js')


def h2(x, y, s):
    n = (x * 374761393 + y * 668265263 + s * 2246822519) & 0xffffffff
    n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff
    return ((n ^ (n >> 16)) & 0xffffffff) / 4294967296


def noise(x, y, s, f):
    x, y = x / f, y / f
    i, j = math.floor(x), math.floor(y)
    a, b = x - i, y - j
    a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b)
    g = lambda p, q: h2(p, q, s)
    return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b


def fb(x, y, s, f):
    return (noise(x, y, s, f) * .55 + noise(x, y, s + 7, f / 2.1) * .3 + noise(x, y, s + 13, f / 4.3) * .15) * 2 - 1


def g2p(gx, gy):
    return 32 * ((gx - OX) - (gy - OY)) / K, 16 * ((gx - OX) + (gy - OY)) / K


def p2g(u, v):
    a, b = u * K / 32, v * K / 16
    return round((a + b) / 2 + OX), round((b - a) / 2 + OY)


def inside(P, x, y):
    c, n = False, len(P)
    for i in range(n):
        x1, y1 = P[i]
        x2, y2 = P[i - 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


def segd(P, x, y):
    b = 1e9
    for (x1, y1), (x2, y2) in zip(P, P[1:]):
        dx, dy = x2 - x1, y2 - y1
        t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy or 1)))
        b = min(b, math.hypot(x - x1 - t * dx, (y - y1 - t * dy) * 1.0))
    return b


# ---------------------------------------------------------------- 손으로 적은 표 (지도 그림 좌표 1240x700)
COAST = [(52, 338), (82, 262), (140, 196), (222, 152), (296, 112), (388, 92), (470, 58), (572, 36), (684, 32), (782, 48), (846, 68), (900, 56),
         (986, 40), (1086, 58), (1156, 108), (1194, 182), (1184, 254), (1124, 304), (1066, 330), (1036, 372), (1078, 418), (1126, 470),
         (1110, 542), (1044, 594), (962, 628), (872, 646), (790, 626), (734, 588), (664, 574), (612, 612), (544, 654), (452, 672), (360, 656),
         (288, 614), (228, 578), (166, 546), (106, 492), (64, 420)]
ZP = [  # 먼저 맞는 것이 이긴다
    ('pine', [(30, 340), (60, 240), (140, 170), (222, 130), (296, 92), (388, 70), (424, 150), (418, 226), (372, 292), (316, 346), (262, 398), (196, 446), (96, 462), (40, 420)]),
    ('glacier', [(388, 70), (470, 30), (572, 10), (684, 10), (782, 24), (850, 50), (856, 140), (836, 212), (762, 246), (664, 254), (560, 250), (478, 228), (424, 150)]),
    ('aurora', [(850, 40), (986, 10), (1100, 30), (1180, 90), (1220, 182), (1210, 260), (1140, 320), (1080, 345), (1036, 380), (962, 338), (902, 296), (856, 246), (836, 212), (856, 140)]),
    ('steam', [(866, 428), (960, 384), (1036, 366), (1100, 410), (1150, 470), (1130, 550), (1050, 610), (962, 650), (872, 668), (780, 640), (758, 566), (790, 486)]),
    ('icelake', [(556, 316), (640, 286), (760, 284), (856, 312), (902, 356), (876, 424), (800, 484), (700, 492), (600, 470), (548, 420), (536, 366)])]
LAKE = (706, 384, 122, 62)          # 언 호수: 가운데, 가로 반지름, 세로 반지름
VIL = (372, 508)                    # 모락 마을 광장
ROADS = [  # (경유점, 반폭(칸))
    ([VIL, (452, 480), (520, 446), (570, 414)], 1.0),                             # 마을 → 호숫가 쉼터
    ([VIL, (322, 456), (286, 404), (246, 346), (222, 300), (204, 250)], .9),       # 마을 → 솔눈 숲 → 숲의 샘
    ([(570, 414), (578, 350), (606, 300), (640, 262), (644, 214), (640, 168), (636, 130)], 1.0),  # 쉼터 → 빙하 어귀 → 얼음 굴
    ([(640, 176), (716, 168), (790, 150), (850, 132), (920, 140), (986, 160), (1052, 172), (1092, 186)], .9),  # 빙하 → 오로라 언덕
    ([(570, 414), (596, 456), (660, 484), (744, 498), (820, 500), (888, 508), (962, 512), (1010, 500)], 1.0),  # 쉼터 → 김나는 골짜기
    ([(644, 214), (580, 206), (524, 186)], .8),                                   # 빙하의 샘
    ([(744, 498), (820, 452), (846, 396), (826, 344)], .8),                       # 호수의 샘
    ([VIL, (420, 566), (486, 604), (548, 620)], .8)]                              # 눈꽃 곶
WALLS = [  # 얼음 절벽 줄 (길이 지나는 곳은 저절로 트인다)
    [(388, 78), (424, 150), (478, 226), (560, 249), (664, 253), (762, 245), (836, 212)],
    [(836, 212), (856, 140), (848, 56)],
    [(836, 212), (858, 246), (902, 296), (962, 338), (1036, 380)]]
SPR = {'sp_pine': (200, 236), 'sp_lake': (822, 334), 'sp_glacier': (508, 178)}
HUBS = {  # 이름표가 붙는 거점
    'morak': (VIL, '모락 마을'), 'pinehut': ((228, 316), '나무꾼 오두막'), 'lakecamp': ((562, 402), '썰매 쉼터'), 'glaciergate': ((640, 268), '빙하 어귀'),
    'geyser': ((946, 500), '김나는 골짜기'), 'auroratop': ((1064, 170), '오로라 언덕'), 'snowcape': ((540, 616), '눈꽃 곶')}
DOOR = (636, 112)                   # 얼음 굴 입구
POOLS = [(884, 470, 15, 8), (934, 554, 20, 10), (1024, 452, 17, 8), (1046, 536, 14, 8), (858, 566, 13, 7), (986, 592, 13, 6)]  # 골짜기의 온천
HOLES = [(742, 366, 13, 6), (676, 408, 10, 5), (776, 402, 8, 4)]                                                              # 언 호수의 숨구멍
ZL = {'morak': 'k', 'snow': 'l', 'pine': 'm', 'icelake': 'n', 'steam': 'o', 'glacier': 'p', 'aurora': 'q'}

T = [['w'] * W for _ in range(H2)]
F = [['s'] * W for _ in range(H2)]
Z = [['.'] * W for _ in range(H2)]
P = {}
land = set()
for j in range(H2):
    for x in range(W):
        u, v = g2p(x, Y0 + j)
        if not (-20 < u < PW + 20 and -20 < v < PH + 20):
            continue
        P[x, j] = (u, v)
        uu, vv = u + fb(x, j, 11, 13) * 17, v + fb(x, j, 23, 13) * 11
        if inside(COAST, uu, vv):
            land.add((x, j))
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))
N8 = N4 + ((1, 1), (-1, -1), (1, -1), (-1, 1))
# 외딴 조각을 버린다
vg = p2g(*VIL)
st = (vg[0], vg[1] - Y0)
seen, q = {st}, deque([st])
while q:
    a = q.popleft()
    for d in N4:
        b = (a[0] + d[0], a[1] + d[1])
        if b in land and b not in seen:
            seen.add(b)
            q.append(b)
land = seen
zone = {}
for c in land:
    u, v = P[c]
    uu, vv = u + fb(c[0], c[1], 31, 11) * 15, v + fb(c[0], c[1], 41, 11) * 9
    zone[c] = next((n for n, pl in ZP if inside(pl, uu, vv)), 'snow')
    if math.hypot((u - VIL[0]) / 104, (v - VIL[1]) / 60) < 1:
        zone[c] = 'morak'
# 바닥과 자연 장애물
wall = {}
for c in land:
    x, j = c
    u, v = P[c]
    z = zone[c]
    Z[j][x] = ZL[z]
    r, n1, n2 = h2(x, j, 5), fb(x, j, 51, 9), fb(x, j, 61, 5)
    f, t = 'u', '.'
    if z == 'pine':
        f = 'U'
        t = 'T' if n1 * .7 + n2 * .5 + (r - .5) * .5 > .02 else ('g' if r < .1 else '.')
    elif z == 'snow':
        t = 'T' if n1 * .8 + (r - .5) * .55 > .315 else ('g' if r < .06 else '.')
    elif z == 'glacier':
        f = 'I' if n1 + n2 * .4 > -.12 else 'u'
        t = 'c' if n1 * .9 + n2 * .45 > .44 else ('T' if r < .075 else '.')
    elif z == 'aurora':
        f = 'a'
        t = 'T' if n1 * .7 + (r - .5) * .6 > .34 else ('g' if r < .05 else '.')
    elif z == 'icelake':
        t = 'T' if n1 * .7 + (r - .5) * .6 > .37 else '.'
    elif z == 'steam':
        f = 'e' if n1 + n2 * .3 > -.62 else 'u'
        t = 'T' if n1 * .6 + n2 * .4 + (r - .5) * .55 > .3 else ('g' if r < .16 else '.')
    elif z == 'morak':
        t = 'T' if math.hypot((u - VIL[0]) / 104, (v - VIL[1]) / 60) > .86 and r < .5 else '.'
    # 언 호수
    lx, ly, la, lb = LAKE
    e = math.hypot((u - lx) / la, (v - ly) / lb) + fb(x, j, 71, 8) * .13
    if e < 1:
        f, t = 'i', '.'
        if e > .86 and r < .07:
            t = 'T'
        for hx, hy, ha, hb in HOLES:
            if math.hypot((u - hx) / ha, (v - hy) / hb) < 1:
                f, t = 'w', 'w'
    for px, py, pa, pb in POOLS:
        d = math.hypot((u - px) / pa, (v - py) / pb) + fb(x, j, 81, 5) * .12
        if d < 1:
            f, t = 'O', 'w'
        elif d < 1.5:
            f = 'e'
            t = 'T' if r < .12 else '.'
    F[j][x], T[j][x] = f, t
# 바닷가: 얼음 벼랑과 드문드문 트인 눈 해변
for (x, j) in land:
    if any((x + a, j + b) not in land for a, b in N8):
        if h2(x // 3, j // 3, 91) < .74 and T[j][x] not in 'w':
            T[j][x] = 'c'
# 얼음 절벽 줄
for c in land:
    x, j = c
    u, v = P[c]
    uu, vv = u + fb(x, j, 101, 7) * 7, v + fb(x, j, 111, 7) * 5
    for L in WALLS:
        if segd(L, uu, vv) < 6.4 and T[j][x] != 'w':
            T[j][x] = 'c'
            wall[c] = 1
# 길: 경유점을 이으며 물과 절벽을 피한다
road = set()


def walk(a, b):
    D, pre, hp = {a: 0}, {}, [(0, a)]
    while hp:
        c, k = heapq.heappop(hp)
        if k == b:
            break
        if c > D[k]:
            continue
        for d in N4:
            n = (k[0] + d[0], k[1] + d[1])
            if n not in land:
                continue
            t = T[n[1]][n[0]]
            w = 1 + fb(n[0], n[1], 121, 6) * .5 + (60 if t == 'w' else 5 if t == 'c' else 1.6 if t == 'T' else 0) + (3 if F[n[1]][n[0]] == 'i' else 0)
            if c + w < D.get(n, 1e9):
                D[n] = c + w
                pre[n] = k
                heapq.heappush(hp, (c + w, n))
    o = [b]
    while o[-1] != a:
        o.append(pre[o[-1]])
    return o[::-1]


def cell(p):
    g = p2g(*p)
    c = (g[0], g[1] - Y0)
    if c in land:
        return c
    return min(land, key=lambda q: abs(q[0] - c[0]) + abs(q[1] - c[1]))


for pts, hw in ROADS:
    line = []
    for a, b in zip(pts, pts[1:]):
        line += walk(cell(a), cell(b))
    for (x, j) in line:
        for b in range(-2, 3):
            for a in range(-2, 3):
                n = (x + a, j + b)
                if n in land and math.hypot(a, b) <= hw + .12 and T[n[1]][n[0]] != 'w':
                    road.add(n)
        for b in range(-3, 4):  # 길가는 트이게
            for a in range(-3, 4):
                n = (x + a, j + b)
                if n in land and T[n[1]][n[0]] in 'Tc' and math.hypot(a, b) <= (2.3 if n in wall else 1.9 + h2(n[0], n[1], 131)):
                    T[n[1]][n[0]] = '.'
for (x, j) in road:
    T[j][x] = '='
    if F[j][x] != 'i':
        F[j][x] = 'p' if zone[(x, j)] == 'steam' and F[j][x] == 'e' else 'q'


def clear(c, r, fl=None):
    for b in range(-r - 1, r + 2):
        for a in range(-r - 1, r + 2):
            n = (c[0] + a, c[1] + b)
            if n in land and math.hypot(a, b) <= r + .3 and T[n[1]][n[0]] in 'Tcg':
                T[n[1]][n[0]] = '.'
                if fl and F[n[1]][n[0]] not in 'iOw':
                    F[n[1]][n[0]] = fl


def put(x, j, t, f=None):
    if (x, j) in land:
        T[j][x] = t
        if f:
            F[j][x] = f


for k, (p, n) in HUBS.items():
    clear(cell(p), 4)
for k, p in SPR.items():
    clear(cell(p), 3)

# ---------------------------------------------------------------- 모락 마을 (광장 가운데가 온천)
cx, cj = cell(VIL)
for b in range(-15, 16):
    for a in range(-15, 16):
        d = math.hypot(a, b)
        n = (cx + a, cj + b)
        if n not in land:
            continue
        if d <= 13.4 and T[n[1]][n[0]] in 'Tcg':
            put(*n, '.')
        if d <= 9.2 + fb(n[0], n[1], 141, 4) * 1.1:
            put(*n, '=', 'q' if d <= 6.9 + fb(n[0], n[1], 143, 3) * .9 or n in road else 'u')
        if d <= 5.3:
            put(*n, '=', 'P')
        if d <= 2.75:
            put(*n, 'w', 'O')
VOBJ = {}


def house(a, b, t, big=0, name=None):
    r = 2 if big else 1
    for y in range(-r, 1):
        for x in range(-r, 1):
            put(cx + a + x, cj + b + y, 'x', 'q')
    put(cx + a, cj + b, t, 'q')
    if name:
        VOBJ[name] = [cx + a, Y0 + cj + b]


house(-8, -8, 'K', 1, 'chief')        # 족장의 큰 집 (맨 위)
house(1, -11, 'H', 0, 'store')        # 상점 (오른쪽 위)
house(-11, 1, 'h', 0, 'hospital')     # 약방 (왼쪽 위)
house(11, -5, 'h', 0, 'hut1')
house(-5, 11, 'h', 0, 'hut2')
house(12, 5, 'h', 0, 'hut3')
house(4, 13, 'H', 0, 'hut4')
for a, b, t in [(-6, 5, 'M'), (7, -7, 'm'), (8, -1, 'S'), (3, -8, 'J'), (-1, -10, 'p'), (-9, 3, 'J'), (-12, -1, 'p'), (9, -6, 'J'), (-3, 9, 'p'),
                (4, 4, 'o'), (-4, 4, 'o'), (4, -4, 'o'), (-4, -4, 'o'), (9, 10, 'O'), (11, 8, 'O'), (-13, 6, 'O'), (-11, 8, 'O'), (13, 0, 'O'), (14, -3, 'O'),
                (-2, 13, 'W'), (10, 6, 'J'), (6, 12, 'J')]:
    put(cx + a, cj + b, t, 'q' if t != 'o' else 'P')
for a in range(-13, -6):              # 펫 우리 울타리
    put(cx + a, cj + 14, 'F')
for b in range(10, 14):
    put(cx - 13, cj + b, 'F')

for a, b in ((14, -1), (10, 11)):      # 두 문 둘레는 트이게
    clear((cx + a, cj + b), 2)

# ---------------------------------------------------------------- 들판의 작은 거처
for k, L in {'pinehut': [(2, -2, 'h'), (-3, 1, 'J'), (3, 1, 'o'), (-2, -3, 'F'), (-3, -3, 'F')], 'lakecamp': [(-2, -3, 'm'), (3, -2, 'h'), (3, 2, 'o'), (-4, 1, 'J'), (-3, 3, 'O')],
             'glaciergate': [(-4, 0, 'O'), (4, -4, 'O'), (-3, 3, 'h'), (4, 1, 'o'), (-1, 5, 'J')], 'geyser': [(3, -3, 'h'), (-3, 2, 'o'), (4, 1, 'J')],
             'auroratop': [(-4, -1, 'O'), (4, -1, 'O'), (0, -4, 'O'), (2, 4, 'o'), (-3, 3, 'o')], 'snowcape': [(3, -1, 'O'), (-3, 1, 'J')]}.items():
    c = cell(HUBS[k][0])
    for a, b, t in L:
        if (c[0] + a, c[1] + b) in road:
            continue
        if t == 'h':
            for y in (-1, 0):
                for x in (-1, 0):
                    if (c[0] + a + x, c[1] + b + y) not in road:
                        put(c[0] + a + x, c[1] + b + y, 'x')
        put(c[0] + a, c[1] + b, t)
# 얼음 굴 입구: 문 둘레는 절벽, 앞은 트이게
dx, dj = cell(DOOR)
for b in range(-4, 2):
    for a in range(-4, 2):
        n = (dx + a, dj + b)
        if n in land and n != (dx, dj) and math.hypot(a, b) < 4.3 and T[n[1]][n[0]] != '=':
            put(*n, 'c' if a + b < 0 else '.')
for b in range(0, 4):
    for a in range(0, 4):
        n = (dx + a, dj + b)
        if n in land and T[n[1]][n[0]] in 'cT' and (a or b):
            put(*n, '.')
put(dx, dj, 'D', 'q')
for c in walk((dx, dj + 1), cell((636, 130))):
    put(*c, '=', 'q')

# ---------------------------------------------------------------- 걸어서 닿는지 살피고, 닿지 않는 주머니는 막는다
WALK = set('.g=D')
seen, q = {st}, deque()
st2 = (cx, cj + 5)
seen = {st2}
q.append(st2)
while q:
    a = q.popleft()
    for d in N4:
        b = (a[0] + d[0], a[1] + d[1])
        if b in land and b not in seen and T[b[1]][b[0]] in WALK:
            seen.add(b)
            q.append(b)
cut = 0
for (x, j) in land:
    if T[j][x] in WALK and (x, j) not in seen:
        T[j][x] = 'c' if zone[(x, j)] in ('glacier', 'aurora') else 'T'
        cut += 1
hubs = {}
for k, (p, n) in HUBS.items():
    c = cell(p)
    if k == 'morak':
        c = st2
    c = min(seen, key=lambda q: abs(q[0] - c[0]) + abs(q[1] - c[1]))
    hubs[k] = {'x': c[0], 'y': c[1] + Y0, 'n': n}
hubs['icecave_d'] = {'x': dx, 'y': dj + Y0, 'n': '얼음 굴'}
hubs['mgate_e'] = {'x': cx + 14, 'y': cj + Y0 - 1, 'n': '모락 마을 동문'}
hubs['mgate_s'] = {'x': cx + 10, 'y': cj + Y0 + 11, 'n': '모락 마을 남문'}
spr = {}
for k, p in SPR.items():
    c = cell(p)
    c = min((n for n in seen if T[n[1]][n[0]] != '='), key=lambda q: abs(q[0] - c[0]) + abs(q[1] - c[1]))
    spr[k] = [c[0], c[1] + Y0]
# 바다에 떠 있는 얼음 조각
floe = []
for (x, j) in P:
    if (x, j) in land or j < 1 or j > H2 - 2:
        continue
    near = min((abs(a) + abs(b) for a in range(-7, 8) for b in range(-7, 8) if (x + a, j + b) in land), default=99)
    if 3 <= near <= 11 and h2(x, j, 151) < .03:
        floe.append([x, j + Y0, round(.6 + h2(x, j, 152) * .9, 2)])
rle = lambda r: ''.join((c if n == 1 else f'{c}{n}') for c, n in _runs(r))


def _runs(r):
    o = []
    for c in r:
        if o and o[-1][0] == c:
            o[-1][1] += 1
        else:
            o.append([c, 1])
    return o


# 첫 대륙의 줄임 규칙은 <글자><횟수> 다 (숫자는 앞 글자의 횟수)
cnt = {}
for c in seen:
    cnt[zone[c]] = cnt.get(zone[c], 0) + 1
data = dict(v=1, y0=Y0, h=H2, K=K, ox=OX, oy=OY, pic=[PW, PH], img='assets/maps/world2.jpg', zones=list(ZL), names={'morak': '모락 마을', 'snow': '눈꽃 벌판', 'pine': '솔눈 숲', 'icelake': '거울 호수', 'steam': '김나는 골짜기', 'glacier': '푸른 빙하', 'aurora': '오로라 언덕'},
            hubs=hubs, doors={'icecave_d': {'x': dx, 'y': dj + Y0, 'out': [dx, dj + Y0 + 1]}}, start=[st2[0], st2[1] + Y0], pool=[cx, cj + Y0], statue=[cx - 6, cj + 5 + Y0], bld=VOBJ, springs=spr, floes=floe, pools=[[c[0], c[1] + Y0] for c in (cell((a, b)) for a, b, _, _ in POOLS)])
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
s = '''// 돌바람 부족 두 번째 대륙 「하얀숨 대륙」 (v3.6). game/src/world2/make_world2.py 가 만든 파일 - 손으로 고치지 말 것.
// 첫 대륙(world.js)의 아래에 %d줄을 이어 붙인다. 첫 대륙의 칸, 저장, 지역 번호는 그대로다. 이 파일이 없으면 첫 대륙만으로 돈다.
window.WORLD2=%s;
WORLD2.T=[
%s
];
WORLD2.F=[
%s
];
WORLD2.Z=[
%s
];
(w=>{const a=WORLD2;if(!w||!Array.isArray(w.T)||w.T.length!=a.y0||w.w!=%d)return;w.T.push(...a.T);w.F.push(...a.F);w.Z.push(...a.Z);w.h+=a.h;w.zones=[...w.zones,...a.zones];w.names={...(w.names||{}),...a.names};Object.assign(w.hubs,a.hubs);Object.assign(w.doors,a.doors);w.c2=a;w.starts=[a.start]})(window.WORLD);
''' % (H2, J(data), ',\n'.join(J(rle(r)) for r in T), ',\n'.join(J(rle(r)) for r in F), ',\n'.join(J(rle(r)) for r in Z), W)
open(OUT, 'w', encoding='utf8').write(s)
print('land', len(land), 'reach', len(seen), 'closed', cut, 'size', len(s), cnt)
print('hubs', {k: (v['x'], v['y']) for k, v in hubs.items()}, 'springs', spr, 'floes', len(floe))
# 거점과 샘까지 걸어 닿는지
D = {st2: 0}
q = deque([st2])
while q:
    a = q.popleft()
    for d in N4:
        b = (a[0] + d[0], a[1] + d[1])
        if b in seen and b not in D:
            D[b] = D[a] + 1
            q.append(b)
print('steps', {k: D.get((v['x'], v['y'] - Y0)) for k, v in hubs.items()}, {k: D.get((v[0], v[1] - Y0)) for k, v in spr.items()})
if len(sys.argv) > 1:
    from PIL import Image, ImageDraw
    im = Image.new('RGB', (PW, PH), (40, 104, 170))
    d = ImageDraw.Draw(im)
    CF = {'u': (238, 244, 252), 'U': (214, 228, 242), 'a': (222, 214, 246), 'I': (150, 200, 236), 'i': (176, 222, 240), 'q': (196, 200, 210), 'e': (140, 160, 90), 'O': (90, 210, 210), 'P': (190, 176, 150), 'w': (60, 120, 190)}
    CT = {'T': (40, 96, 78), 'c': (110, 130, 160), 'g': (170, 190, 170), 'x': (150, 110, 80), 'H': (160, 70, 40), 'h': (200, 130, 70), 'K': (160, 40, 30), 'M': (90, 90, 90), 'F': (130, 90, 50), 'O': (60, 160, 150), 'o': (255, 120, 40), 'D': (0, 0, 0)}
    for (x, j) in sorted(land, key=lambda c: c[0] + c[1]):
        u, v = P[x, j]
        d.polygon([(u, v - 1.8), (u + 3.6, v), (u, v + 1.8), (u - 3.6, v)], fill=CF.get(F[j][x], (255, 0, 255)))
        t = T[j][x]
        if t in CT:
            r = 2.2 if t in 'Tc' else 3
            d.ellipse([u - r, v - r * 1.6, u + r, v + r * .5], fill=CT[t])
    for x, y, r in floe:
        u, v = g2p(x, y)
        d.ellipse([u - 3, v - 2, u + 3, v + 2], fill=(230, 244, 255))
    for k, h in hubs.items():
        u, v = g2p(h['x'], h['y'])
        d.ellipse([u - 4, v - 4, u + 4, v + 4], outline=(255, 0, 0))
        d.text((u + 5, v - 5), k, fill=(200, 0, 0))
    for k, h in spr.items():
        u, v = g2p(*h)
        d.ellipse([u - 4, v - 4, u + 4, v + 4], outline=(0, 0, 255), width=2)
    im.save(sys.argv[1])
