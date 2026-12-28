#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""태고의 섬(세 번째 땅) 지형 생성기 (v3.7)

쓰는 법: python3 game/src/world3/make_world3.py [미리보기.png]
내는 것: game/data/world3.js  (window.WORLD3, 그리고 window.WORLD 뒤에 이어 붙이는 코드)

- 하얀숨 대륙(world2.js, y 256~447)의 아래쪽에 136줄을 이어 붙인다. 앞의 두 대륙의 칸 좌표와 저장은 그대로다.
- 좌표 약속은 앞의 두 대륙과 같다 (make_world2.py 머리말). 표는 손으로 적고 가장자리만 좌표 해시로 흔든다. 난수가 없어 결과가 늘 같다.

칸 글자(T)는 앞과 같다. 바닥 글자(F)에 새로 더한 것: y 태고의 이끼 땅 | Y 깊은 밀림 바닥 | z 별가루 땅 | Z 별유리 | G 거인의 돌바닥
지역 글자(Z): r 태고의 섬(선착장과 거인의 들), s 태고의 밀림, t 별똥별 분지"""
import heapq, json, math, os, sys
from collections import deque

W, Y0, H3 = 256, 448, 136
K, OX, OY = 4.5, 4, Y0 + 64
PW, PH = 900, 510
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(HERE))), 'data', 'world3.js')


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
        b = min(b, math.hypot(x - x1 - t * dx, y - y1 - t * dy))
    return b


# ---------------------------------------------------------------- 손으로 적은 표 (지도 그림 좌표 900x510)
COAST = [(52, 286), (66, 226), (118, 176), (196, 146), (276, 128), (352, 92), (440, 64), (536, 46), (636, 38), (730, 52), (806, 92), (852, 158),
         (856, 236), (820, 312), (752, 366), (672, 398), (592, 412), (508, 430), (420, 444), (334, 438), (254, 420), (176, 404), (104, 366), (62, 330)]
ZP = [('starfall', [(566, 20), (736, 20), (860, 80), (900, 236), (820, 350), (676, 430), (600, 430), (606, 330), (584, 240), (596, 150)]),
      ('primal', [(338, 60), (440, 30), (566, 20), (596, 150), (584, 240), (606, 330), (600, 430), (420, 470), (352, 460), (372, 376), (348, 300), (356, 210)])]
BASE = (172, 322)                   # 선착장 (석상)
FIELD = (250, 236)                  # 거인의 들
CAMP = (446, 286)                   # 밀림 야영지
CRATER = (728, 220, 62, 36)         # 별똥별이 떨어진 구덩이: 가운데, 반지름
DOOR = (742, 128)                   # 땅속 깊은 굴 입구
ROADS = [([BASE, (206, 288), FIELD], 1.2), ([BASE, (262, 336), (340, 330), (398, 306), CAMP], 1.0), ([FIELD, (310, 268), (340, 300), (340, 330)], .9),
         ([CAMP, (512, 262), (560, 244), (616, 250), (668, 268), (724, 284), (786, 262), (800, 208), (770, 160), DOOR], 1.0),
         ([CAMP, (452, 214), (486, 150), (520, 104)], .8), ([CAMP, (470, 350), (510, 392)], .8)]
WALLS = [[(338, 78), (356, 210), (348, 300), (372, 376), (352, 452)], [(566, 30), (596, 150), (584, 240), (606, 330), (600, 424)]]
PONDS = [(484, 196, 22, 11), (414, 372, 17, 8), (536, 330, 15, 7), (128, 262, 12, 6)]
LAVA = [(664, 340, 26, 11), (810, 300, 15, 8), (668, 108, 22, 10), (800, 126, 14, 7)]
HUBS = {'isle': (BASE, '태고의 섬 선착장'), 'giantfield': (FIELD, '거인의 들'), 'primalcamp': (CAMP, '밀림 야영지'), 'bonecape': ((512, 396), '큰뼈 곶'), 'oldgrove': ((522, 100), '태초의 숲'), 'crater': ((724, 286), '별똥별 분지')}
ZL = {'isle': 'r', 'primal': 's', 'starfall': 't'}

T = [['w'] * W for _ in range(H3)]
F = [['s'] * W for _ in range(H3)]
Z = [['.'] * W for _ in range(H3)]
P, land = {}, set()
for j in range(H3):
    for x in range(W):
        u, v = g2p(x, Y0 + j)
        if not (-20 < u < PW + 20 and -20 < v < PH + 20):
            continue
        P[x, j] = (u, v)
        if inside(COAST, u + fb(x, j, 211, 12) * 15, v + fb(x, j, 223, 12) * 10):
            land.add((x, j))
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))
N8 = N4 + ((1, 1), (-1, -1), (1, -1), (-1, 1))
bg = p2g(*BASE)
st = (bg[0], bg[1] - Y0)
seen, q = {st}, deque([st])
while q:
    a = q.popleft()
    for d in N4:
        b = (a[0] + d[0], a[1] + d[1])
        if b in land and b not in seen:
            seen.add(b)
            q.append(b)
land = seen
zone, wall = {}, {}
for c in land:
    u, v = P[c]
    zone[c] = next((n for n, pl in ZP if inside(pl, u + fb(c[0], c[1], 231, 10) * 12, v + fb(c[0], c[1], 241, 10) * 8)), 'isle')
for c in land:
    x, j = c
    u, v = P[c]
    z = zone[c]
    Z[j][x] = ZL[z]
    r, n1, n2 = h2(x, j, 5), fb(x, j, 251, 9), fb(x, j, 261, 5)
    f, t = 'y', '.'
    if z == 'isle':
        t = 'T' if n1 * .7 + (r - .5) * .6 > .36 else ('g' if r < .11 else '.')
    elif z == 'primal':
        f = 'Y' if n1 + n2 * .4 > -.05 else 'y'
        t = 'T' if n1 * .7 + n2 * .5 + (r - .5) * .5 > .1 else ('g' if r < .2 else '.')
    else:
        f = 'z'
        t = 'T' if n1 * .7 + n2 * .35 + (r - .5) * .6 > .34 else ('c' if n1 * .9 + n2 * .4 > .62 else '.')
        d = math.hypot((u - CRATER[0]) / CRATER[2], (v - CRATER[1]) / CRATER[3]) + fb(x, j, 271, 6) * .1
        if d < 1:                       # 구덩이 바닥은 별유리, 한가운데에 큰 운석
            f, t = 'Z', '.' if r > .05 or d < .4 else 'T'
        elif d < 1.22:
            f, t = 'z', 'c'
    for px, py, pa, pb in PONDS:
        d = math.hypot((u - px) / pa, (v - py) / pb) + fb(x, j, 281, 5) * .14
        if d < 1:
            f, t = 'w', 'w'
        elif d < 1.45 and t == 'T':
            t = 'g'
    for px, py, pa, pb in LAVA:
        d = math.hypot((u - px) / pa, (v - py) / pb) + fb(x, j, 291, 5) * .16
        if d < 1:
            f, t = 'l', 'w'
        elif d < 1.5:
            t = 'T' if r < .2 else '.'
    F[j][x], T[j][x] = f, t
# 바닷가: 선착장 쪽은 모래톱, 나머지는 드문드문 절벽
for (x, j) in land:
    near = min((max(abs(a), abs(b)) for a in range(-3, 4) for b in range(-3, 4) if (x + a, j + b) not in land), default=9)
    if near <= 2 and zone[(x, j)] == 'isle' and F[j][x] == 'y':
        F[j][x] = 'b'
        if T[j][x] == 'T' and h2(x, j, 301) < .6:
            T[j][x] = '.'
    if near == 1 and T[j][x] != 'w' and h2(x // 3, j // 3, 303) < (.3 if zone[(x, j)] == 'isle' else .78):
        T[j][x] = 'c'
for c in land:
    x, j = c
    u, v = P[c]
    uu, vv = u + fb(x, j, 311, 7) * 7, v + fb(x, j, 313, 7) * 5
    for L in WALLS:
        if segd(L, uu, vv) < 6.2 and T[j][x] != 'w':
            T[j][x] = 'c'
            wall[c] = 1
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
            w = 1 + fb(n[0], n[1], 321, 6) * .5 + (60 if t == 'w' else 5 if t == 'c' else 1.6 if t == 'T' else 0)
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
    return c if c in land else min(land, key=lambda q: abs(q[0] - c[0]) + abs(q[1] - c[1]))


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
        for b in range(-3, 4):
            for a in range(-3, 4):
                n = (x + a, j + b)
                if n in land and T[n[1]][n[0]] in 'Tc' and math.hypot(a, b) <= (2.4 if n in wall else 1.9 + h2(n[0], n[1], 331)):
                    T[n[1]][n[0]] = '.'
for (x, j) in road:
    T[j][x] = '='
    F[j][x] = 'z' if zone[(x, j)] == 'starfall' else 'p'


def clear(c, r, fl=None):
    for b in range(-r - 1, r + 2):
        for a in range(-r - 1, r + 2):
            n = (c[0] + a, c[1] + b)
            if n in land and math.hypot(a, b) <= r + .3 and T[n[1]][n[0]] in 'Tcg':
                T[n[1]][n[0]] = '.'
                if fl:
                    F[n[1]][n[0]] = fl


def put(x, j, t, f=None):
    if (x, j) in land:
        T[j][x] = t
        if f:
            F[j][x] = f


for k, (p, n) in HUBS.items():
    clear(cell(p), 4)
# ---------------------------------------------------------------- 거인의 들: 큰 돌기둥이 둘러선 둥근 돌바닥. 한가운데가 거대 보스의 자리
gx, gj = cell(FIELD)
PIL = []
for b in range(-15, 16):
    for a in range(-15, 16):
        d = math.hypot(a, b)
        n = (gx + a, gj + b)
        if n not in land:
            continue
        if d <= 13 and T[n[1]][n[0]] in 'Tcg':
            put(*n, '.')
        if d <= 9.4 + fb(n[0], n[1], 341, 4) * .8:
            put(*n, '=', 'G')
for i in range(12):
    a = (i + .5) / 12 * 2 * math.pi
    c = (gx + round(math.cos(a) * 10.4), gj + round(math.sin(a) * 10.4))
    if c in land and c not in road:
        put(*c, 'x')
        PIL.append([c[0], c[1] + Y0])
# ---------------------------------------------------------------- 선착장과 야영지
bx, bj = cell(BASE)
for b in range(-8, 9):
    for a in range(-8, 9):
        n = (bx + a, bj + b)
        if n in land and math.hypot(a, b) <= 5.4 + fb(n[0], n[1], 351, 4) and T[n[1]][n[0]] != 'w':
            put(*n, '=', 'p' if math.hypot(a, b) <= 4.4 else F[n[1]][n[0]])


def objs(c, L):
    for a, b, t in L:
        n = (c[0] + a, c[1] + b)
        if t in 'hHm':
            for y in (-1, 0):
                for x in (-1, 0):
                    put(n[0] + x, n[1] + y, 'x')
        put(*n, t)


objs((bx, bj), [(-3, -4, 'M'), (5, -5, 'm'), (-6, 1, 'h'), (3, 5, 'o'), (-4, 4, 'o'), (5, 2, 'J'), (6, -2, 'J'), (-6, -4, 'O'), (1, -6, 'O')])
cx, cj = cell(CAMP)
objs((cx, cj), [(4, -4, 'h'), (-4, -2, 'm'), (4, 3, 'o'), (-3, 4, 'o'), (5, 0, 'J'), (-5, 1, 'F'), (-5, 2, 'F')])
c = cell((724, 286))
objs(c, [(-4, 2, 'o'), (3, -4, 'O'), (4, 3, 'o')])
# 굴 입구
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
put(dx, dj, 'D', 'z')
# 구덩이로 내려가는 길 하나를 튼다
mx, mj = cell((CRATER[0], CRATER[1]))
for c in walk((mx, mj + 1), cell((724, 284))):
    for a, b in ((0, 0), (1, 0), (0, 1)):
        if T[c[1] + b][c[0] + a] != 'w':
            put(c[0] + a, c[1] + b, '=' if (a, b) == (0, 0) else '.')
clear((mx, mj), 3)
# ---------------------------------------------------------------- 걸어서 닿지 않는 주머니는 막는다
WALK = set('.g=D')
st2 = (bx + 1, bj + 1)
put(*st2, '=')
seen, q = {st2}, deque([st2])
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
        T[j][x] = 'T'
        cut += 1
hubs = {}
for k, (p, n) in HUBS.items():
    c = st2 if k == 'isle' else (gx + 4, gj + 4) if k == 'giantfield' else cell(p)
    c = min(seen, key=lambda q: abs(q[0] - c[0]) + abs(q[1] - c[1]))
    hubs[k] = {'x': c[0], 'y': c[1] + Y0, 'n': n}
hubs['abyss_d'] = {'x': dx, 'y': dj + Y0, 'n': '땅속 깊은 굴'}


def _runs(r):
    o = []
    for c in r:
        if o and o[-1][0] == c:
            o[-1][1] += 1
        else:
            o.append([c, 1])
    return o


rle = lambda r: ''.join((c if n == 1 else f'{c}{n}') for c, n in _runs(r))
data = dict(v=1, y0=Y0, h=H3, K=K, ox=OX, oy=OY, pic=[PW, PH], img='assets/maps/world3.jpg', zones=list(ZL), names={'isle': '태고의 섬', 'primal': '태고의 밀림', 'starfall': '별똥별 분지'}, hubs=hubs,
            doors={'abyss_d': {'x': dx, 'y': dj + Y0, 'out': [dx, dj + Y0 + 1]}}, start=[st2[0], st2[1] + Y0], statue=[bx - 3, bj - 4 + Y0], field=[gx, gj + Y0], pillars=PIL, meteor=[mx, mj + Y0], camp=[cx, cj + Y0])
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
s = '''// 돌바람 부족 세 번째 땅 「태고의 섬」 (v3.7). game/src/world3/make_world3.py 가 만든 파일 - 손으로 고치지 말 것.
// 하얀숨 대륙(world2.js)의 아래에 %d줄을 이어 붙인다. 앞의 두 대륙의 칸, 저장, 지역 번호는 그대로다. 이 파일이 없으면 두 대륙만으로 돈다.
window.WORLD3=%s;
WORLD3.T=[
%s
];
WORLD3.F=[
%s
];
WORLD3.Z=[
%s
];
(w=>{const a=WORLD3;if(!w||!w.c2||!Array.isArray(w.T)||w.T.length!=a.y0||w.w!=256){window.WORLD3=null;return}w.T.push(...a.T);w.F.push(...a.F);w.Z.push(...a.Z);w.h+=a.h;w.zones=[...w.zones,...a.zones];w.names={...(w.names||{}),...a.names};Object.assign(w.hubs,a.hubs);Object.assign(w.doors,a.doors);w.c3=a;w.starts.push(a.start)})(window.WORLD);
''' % (H3, J(data), ',\n'.join('"' + rle(r) + '"' for r in T), ',\n'.join('"' + rle(r) + '"' for r in F), ',\n'.join('"' + rle(r) + '"' for r in Z))
open(OUT, 'w', encoding='utf8').write(s)
cnt = {}
for c in seen:
    cnt[zone[c]] = cnt.get(zone[c], 0) + 1
print('world3.js', len(s), '걸을 수 있는 칸', cnt, '막은 칸', cut, '기둥', len(PIL), {k: (h['x'], h['y']) for k, h in hubs.items()})
if len(sys.argv) > 1:
    from PIL import Image, ImageDraw
    im = Image.new('RGB', (PW, PH), (46, 110, 180))
    d = ImageDraw.Draw(im)
    CF = {'y': (110, 150, 70), 'Y': (62, 104, 52), 'z': (110, 96, 150), 'Z': (150, 130, 210), 'G': (190, 180, 160), 'p': (200, 170, 120), 'b': (232, 214, 160), 'l': (240, 110, 30), 'w': (70, 150, 210), 's': (46, 110, 180)}
    CT = {'T': (30, 70, 30), 'c': (70, 60, 60), 'x': (30, 30, 30), 'h': (160, 60, 30), 'm': (220, 90, 60), 'M': (255, 255, 255), 'o': (255, 200, 40), 'O': (240, 240, 240), 'D': (0, 0, 0), 'J': (180, 120, 60), 'F': (120, 80, 40)}
    for (x, j) in sorted(land, key=lambda c: c[0] + c[1]):
        u, v = P[x, j]
        d.polygon([(u, v - 1.8), (u + 3.6, v), (u, v + 1.8), (u - 3.6, v)], fill=CF[F[j][x]])
        if T[j][x] in CT:
            d.ellipse([u - 1.8, v - 2.4, u + 1.8, v + .6], fill=CT[T[j][x]])
    im.save(sys.argv[1])
