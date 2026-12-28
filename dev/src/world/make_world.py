#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
돌바람 부족 - 대륙 필드 생성기 (worldgen)
==========================================

하는 일
  주인이 확정한 대륙 그림(world_map.png, 1672x941)과 마을 그림(village.png, 1672x941),
  그리고 손으로 적은 표(layout.json)를 읽어 256x256 쿼터뷰 타일 필드 하나를 만든다.
  그림을 새로 그리지 않는다. 지형, 해안선, 강, 호수, 절벽, 용암, 길, 숲은 그림 색에서 읽는다.

입력
  --pic      대륙 그림   (기본: 이 파일 옆 world_map.png)
  --village  마을 그림   (기본: 이 파일 옆 village.png)
  --layout   손으로 적은 표 (기본: 이 파일 옆 layout.json) - 지역 다각형, 길 경유점, 건널목,
             동굴 문, 마을/해안 마을 물체, 거점, 목표 비율
  --out      게임 폴더   (기본: 이 파일에서 두 단계 위 = game/)
  --preview  미리보기 폴더 (기본: <out>/../preview)

출력
  <out>/data/world.js            window.WORLD = {v,w,h,K,ox,oy,pic,T,F,Z,zones,hubs,doors,npc,crit,start}
  <out>/assets/maps/world.jpg    대륙 그림을 원본 크기(1672x941) 그대로 JPEG 품질 88 로 저장한 것 (그 밖의 손질 없음)
  <preview>/screen.png           타일 필드를 그림과 같은 1672x941 로 그린 것
  <preview>/compare.png          그림 | 타일 필드 | 반반 겹침 | 지역
  <preview>/zones.png            지역 색 + 거점/문/NPC 이름표
  <preview>/village.png          마을 타일(64x32 마름모, 물체 글자) | 마을 그림(1180x664)
  <preview>/port.png             해안 마을 타일 확대
  <preview>/report.json          지역별 통계, 도달 검사, 걸음 수, 다리 목록, 막힌 주머니

다시 만들기 (결과는 항상 같다 - 난수 대신 좌표 해시를 쓴다)
  python3 game/src/world/make_world.py --pic <02_world_map.png> --village <01_village_overview.png> --out <game dir>
  python3 game/src/world/check_world.py <game dir>/data/world.js

좌표 약속 (엔진과 같은 식)
  타일 (gx,gy) 의 화면 중심 = ((gx-gy)*32, (gx+gy)*16), 타일은 64x32 마름모.
  그림 픽셀 (u,v) -> 화면 sx=u*K, sy=v*K (K=4.5) -> gx=(sx/32+sy/16)/2+3, gy=(sy/16-sx/32)/2+121.
  배열은 [gy][gx] 순서.

타일 글자 (T)   . 열린 땅 | T 자연 장애물 | g 긴 풀 | w 물/용암/바다 | = 길/광장/다리/부두 | H 돌집 | c 절벽 바위
               F 울타리 | J 항아리 | M 석상 | S 노점 | h 가죽 지붕 집 | m 시장 천막 | p 화분 | W 우물 | O 돌기둥
               o 횃불 | l 낮은 돌담 | K 족장 큰 집 | D 동굴 문 | x 보이지 않는 막음(건물 몸통)
바닥 글자 (F)   s 바다 | b 모래톱 | g 풀 | j 밀림 | v 화산 | d 마른 흙 | r 회색 바위 | w 민물 | l 용암 | p 흙길
               P 돌 포장 | n 광장 모래 | B 나무 판자
지역 글자 (Z)   a..j = zones 배열의 0..9

필요한 것: Python 3, Pillow, numpy (scipy 없음).
"""
import argparse
import heapq
import json
import math
import os
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))

W = H = 256
K = 4.5
OX, OY = 3, 121
PW, PH = 1672, 941

T_LEGEND = ".Tgw=HcFJMShmpWOolKDx"
F_LEGEND = "sbgjvdrwlpPnB"
WALK = set(".g=D")
OBJECTS = set("HFJMShmpWOolKx")

# 그림 색 분류 번호
C_ETC, C_SEA, C_SURF, C_SAND, C_GRASS, C_TREE, C_GREY, C_VOLG, C_VOLC, C_LAVA, C_DRY, C_ROAD, C_DARK, C_WHITE = range(14)
NCLS = 14


# ----------------------------------------------------------------------------------------------
# 좌표
# ----------------------------------------------------------------------------------------------
def pic2grid(u, v):
    sx = u * K
    sy = v * K
    return (sx / 32 + sy / 16) / 2 + OX, (sy / 16 - sx / 32) / 2 + OY


def grid2pic(gx, gy):
    sx = 32.0 * ((gx - OX) - (gy - OY))
    sy = 16.0 * ((gx - OX) + (gy - OY))
    return sx / K, sy / K


def pic2tile(u, v):
    gx, gy = pic2grid(u, v)
    return int(round(gx)), int(round(gy))


class Vil:
    """마을 그림 좌표 <-> 격자"""

    def __init__(self, cfg):
        cu, cv = cfg["center_pic"]
        self.sw, self.sh = cfg["size_screen"]
        self.s = cfg["scale"]
        self.x0 = cu * K - self.sw / 2
        self.y0 = cv * K - self.sh / 2
        self.margin = cfg["zone_margin_screen"]

    def to_grid(self, mx, my):
        sx = self.x0 + mx * self.s
        sy = self.y0 + my * self.s
        return (sx / 32 + sy / 16) / 2 + OX, (sy / 16 - sx / 32) / 2 + OY

    def to_tile(self, mx, my):
        gx, gy = self.to_grid(mx, my)
        return int(round(gx)), int(round(gy))

    def from_grid(self, gx, gy):
        sx = 32.0 * ((gx - OX) - (gy - OY))
        sy = 16.0 * ((gx - OX) + (gy - OY))
        return (sx - self.x0) / self.s, (sy - self.y0) / self.s

    def screen_of(self, gx, gy):
        return 32.0 * ((gx - OX) - (gy - OY)), 16.0 * ((gx - OX) + (gy - OY))


# ----------------------------------------------------------------------------------------------
# 작은 도구들
# ----------------------------------------------------------------------------------------------
def hash01(x, y, seed):
    """좌표 해시 -> 0..1 (난수 대신 쓴다. 실행할 때마다 같은 값)"""
    x = np.asarray(x).astype(np.uint64)
    y = np.asarray(y).astype(np.uint64)
    h = x * np.uint64(374761393) + y * np.uint64(668265263) + np.uint64(seed) * np.uint64(2246822519)
    h ^= h >> np.uint64(13)
    h *= np.uint64(1274126177)
    h ^= h >> np.uint64(16)
    h *= np.uint64(2654435761)
    h ^= h >> np.uint64(15)
    return (h & np.uint64(0xFFFFFF)).astype(np.float64) / float(1 << 24)


def value_noise(scale, seed):
    """부드러운 값 잡음 (격자 간격 scale 타일)"""
    gy, gx = np.mgrid[0:H, 0:W].astype(np.float64)
    fx = gx / scale
    fy = gy / scale
    x0 = np.floor(fx).astype(np.int64)
    y0 = np.floor(fy).astype(np.int64)
    tx = fx - x0
    ty = fy - y0
    tx = tx * tx * (3 - 2 * tx)
    ty = ty * ty * (3 - 2 * ty)
    a = hash01(x0, y0, seed)
    b = hash01(x0 + 1, y0, seed)
    c = hash01(x0, y0 + 1, seed)
    d = hash01(x0 + 1, y0 + 1, seed)
    return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty


def fbm(seed, scales=(9.0, 4.5, 2.2), weights=(0.55, 0.3, 0.15)):
    out = np.zeros((H, W))
    for i, (s, w) in enumerate(zip(scales, weights)):
        out += w * value_noise(s, seed * 31 + i)
    return out


def box_mean(a, r):
    """(2r+1)^2 상자 평균"""
    p = np.pad(a.astype(np.float64), r, mode="edge")
    c = np.pad(p.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    n = 2 * r + 1
    return (c[n:, n:] - c[:-n, n:] - c[n:, :-n] + c[:-n, :-n]) / (n * n)


def shift(a, dx, dy, fill=False):
    """a 를 (dx,dy) 만큼 옮긴 것: out[y][x] = a[y-dy][x-dx]"""
    out = np.full(a.shape, fill, dtype=a.dtype)
    ys0, ys1 = max(0, dy), min(H, H + dy)
    xs0, xs1 = max(0, dx), min(W, W + dx)
    out[ys0:ys1, xs0:xs1] = a[ys0 - dy:ys1 - dy, xs0 - dx:xs1 - dx]
    return out


N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))
N8 = N4 + ((1, 1), (1, -1), (-1, 1), (-1, -1))


def dilate(m, n=1, eight=True):
    for _ in range(n):
        o = m.copy()
        for dx, dy in (N8 if eight else N4):
            o |= shift(m, dx, dy)
        m = o
    return m


def erode(m, n=1, eight=True):
    return ~dilate(~m, n, eight)


def count_nb(m, eight=True):
    c = np.zeros(m.shape, np.int32)
    for dx, dy in (N8 if eight else N4):
        c += shift(m, dx, dy)
    return c


def label(mask, eight=False):
    """연결 요소 번호 매기기. (lab, sizes) - lab 0 은 바깥"""
    lab = np.zeros(mask.shape, np.int32)
    sizes = [0]
    nb = N8 if eight else N4
    ys, xs = np.nonzero(mask)
    cur = 0
    for y, x in zip(ys.tolist(), xs.tolist()):
        if lab[y, x]:
            continue
        cur += 1
        lab[y, x] = cur
        q = deque([(x, y)])
        n = 0
        while q:
            cx, cy = q.popleft()
            n += 1
            for dx, dy in nb:
                nx, ny = cx + dx, cy + dy
                if 0 <= nx < W and 0 <= ny < H and mask[ny, nx] and not lab[ny, nx]:
                    lab[ny, nx] = cur
                    q.append((nx, ny))
        sizes.append(n)
    return lab, sizes


def bfs_dist(walk, start):
    """4방향 걸음 수. 못 가는 칸은 -1"""
    dist = np.full(walk.shape, -1, np.int32)
    sx, sy = start
    if not walk[sy, sx]:
        return dist
    dist[sy, sx] = 0
    q = deque([(sx, sy)])
    while q:
        x, y = q.popleft()
        d = dist[y, x] + 1
        for dx, dy in N4:
            nx, ny = x + dx, y + dy
            if 0 <= nx < W and 0 <= ny < H and walk[ny, nx] and dist[ny, nx] < 0:
                dist[ny, nx] = d
                q.append((nx, ny))
    return dist


def nearest_fill(known, values):
    """known 이 아닌 칸에 가장 가까운 known 칸의 값을 채운다 (여러 출발점 BFS, 8방향)"""
    out = values.copy()
    done = known.copy()
    q = deque((int(x), int(y)) for y, x in zip(*np.nonzero(known)))
    while q:
        x, y = q.popleft()
        for dx, dy in N8:
            nx, ny = x + dx, y + dy
            if 0 <= nx < W and 0 <= ny < H and not done[ny, nx]:
                done[ny, nx] = True
                out[ny, nx] = out[y, x]
                q.append((nx, ny))
    return out


def in_poly(u, v, poly):
    """다각형 안쪽 판정 (짝홀 규칙), u,v 는 배열"""
    inside = np.zeros(u.shape, bool)
    n = len(poly)
    for i in range(n):
        x1, y1 = poly[i]
        x2, y2 = poly[(i + 1) % n]
        if y1 == y2:
            continue
        cond = (y1 > v) != (y2 > v)
        xi = (x2 - x1) * (v - y1) / (y2 - y1) + x1
        inside ^= cond & (u < xi)
    return inside


def line_tiles(p0, p1):
    """두 격자점 사이를 4방향으로 이어지는 칸 목록으로"""
    (x0, y0), (x1, y1) = p0, p1
    out = [(x0, y0)]
    dx, dy = abs(x1 - x0), abs(y1 - y0)
    sx = 1 if x1 > x0 else -1
    sy = 1 if y1 > y0 else -1
    x, y = x0, y0
    ex, ey = dx, dy
    ix = iy = 0
    while ix < dx or iy < dy:
        if (0.5 + ix) / max(dx, 1e-9) < (0.5 + iy) / max(dy, 1e-9) and ix < dx or iy >= dy:
            x += sx
            ix += 1
        else:
            y += sy
            iy += 1
        out.append((x, y))
    return out


def poly_tiles(pts_grid):
    out = []
    for a, b in zip(pts_grid[:-1], pts_grid[1:]):
        seg = line_tiles(a, b)
        if out and out[-1] == seg[0]:
            seg = seg[1:]
        out += seg
    return out


def rle(row):
    out = []
    i = 0
    n = len(row)
    while i < n:
        j = i
        while j < n and row[j] == row[i]:
            j += 1
        out.append(row[i] + (str(j - i) if j - i > 1 else ""))
        i = j
    return "".join(out)


# ----------------------------------------------------------------------------------------------
# 1. 그림 색 분류
# ----------------------------------------------------------------------------------------------
def hsv(im):
    R, G, B = im[..., 0], im[..., 1], im[..., 2]
    mx = im.max(-1)
    mn = im.min(-1)
    V = mx / 255.0
    S = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0)
    d = np.maximum(mx - mn, 1e-6)
    Hh = np.where(mx == R, ((G - B) / d) % 6, np.where(mx == G, (B - R) / d + 2, (R - G) / d + 4)) * 60
    return Hh, S, V


def classify_world(im):
    """대륙 그림 픽셀 -> 색 분류. 값은 그림을 잘라 보며 맞춘 것."""
    R, G, B = im[..., 0], im[..., 1], im[..., 2]
    Hh, S, V = hsv(im)
    C = np.zeros(R.shape, np.uint8)
    C[(Hh > 190) & (Hh < 225) & (S > 0.55) & (V > 0.55)] = C_SEA            # 짙은 파랑: 바다, 강, 호수
    C[(Hh > 180) & (Hh <= 203) & (S > 0.45) & (V > 0.80) & (G > 160)] = C_SURF  # 물가 하늘색
    C[(Hh >= 55) & (Hh < 98) & (S > 0.5) & (V > 0.5)] = C_GRASS             # 밝은 풀
    tree = (Hh >= 98) & (Hh < 175) & (S > 0.4) & (V > 0.12)
    tree |= (Hh >= 80) & (Hh < 98) & (S > 0.5) & (V <= 0.5) & (V > 0.12)
    C[tree] = C_TREE                                                        # 짙은 초록: 나무
    C[(S < 0.25) & (V > 0.25) & (V <= 0.88)] = C_GREY                       # 회색 바위
    C[(Hh >= 32) & (Hh < 55) & (S >= 0.12) & (S < 0.38) & (V > 0.80)] = C_SAND  # 옅은 모래
    road = (Hh >= 24) & (Hh < 50) & (S >= 0.38) & (S < 0.60) & (V > 0.78)
    C[road] = C_ROAD                                                        # 황토색 길
    C[(Hh >= 33) & (Hh < 55) & (S >= 0.60) & (V > 0.70) & (B > 40)] = C_DRY  # 마른 들
    C[(Hh >= 10) & (Hh < 30) & (S >= 0.50) & (S < 0.75) & (V > 0.55) & (V < 0.86) & ~road] = C_VOLG  # 화산 땅
    C[((Hh < 20) | (Hh > 300)) & (S >= 0.2) & (S < 0.6) & (V > 0.2) & (V < 0.62)] = C_VOLC  # 화산 바위
    C[(Hh >= 12) & (Hh < 48) & (S >= 0.82) & (V > 0.82) & (B < 70)] = C_LAVA  # 용암
    C[(V <= 0.22) & (C == 0)] = C_DARK
    C[(S < 0.18) & (V > 0.88)] = C_WHITE
    return C


def tile_fractions(C, ns=8):
    """타일마다 그 마름모가 덮는 그림 조각의 색 분류 비율"""
    gy, gx = np.mgrid[0:H, 0:W].astype(np.float64)
    offs = (np.arange(ns) + 0.5) / ns - 0.5
    frac = np.zeros((H, W, NCLS), np.float64)
    for oy in offs:
        for ox in offs:
            u, v = grid2pic(gx + ox, gy + oy)
            ui = np.floor(u).astype(int)
            vi = np.floor(v).astype(int)
            inside = (ui >= 0) & (ui < PW) & (vi >= 0) & (vi < PH)
            cls = np.where(inside, C[np.clip(vi, 0, PH - 1), np.clip(ui, 0, PW - 1)], C_SEA)
            for k in range(NCLS):
                frac[..., k] += cls == k
    return frac / (ns * ns)


# ----------------------------------------------------------------------------------------------
# 생성기 본체
# ----------------------------------------------------------------------------------------------
class World:
    def __init__(self, pic_path, vil_path, layout):
        self.L = layout
        self.zones = layout["zones"]
        self.zi = {z: i for i, z in enumerate(self.zones)}
        self.pic = Image.open(pic_path).convert("RGB")
        if self.pic.size != (PW, PH):
            raise SystemExit("대륙 그림 크기가 %dx%d 가 아닙니다: %s" % (PW, PH, self.pic.size))
        self.vpic = Image.open(vil_path).convert("RGB")
        self.vil = Vil(layout["village"])
        self.T = np.full((H, W), "w", dtype="<U1")
        self.F = np.full((H, W), "s", dtype="<U1")
        self.Z = np.zeros((H, W), np.int32)
        self.lock = np.zeros((H, W), bool)      # 뒤 단계가 손대면 안 되는 칸
        gy, gx = np.mgrid[0:H, 0:W]
        self.GX, self.GY = gx, gy
        self.U, self.V = grid2pic(gx.astype(np.float64), gy.astype(np.float64))
        self.inpic = (self.U >= 0) & (self.U < PW) & (self.V >= 0) & (self.V < PH)
        self.named = {}       # 길 이름 붙은 점 -> 블록 원점
        self.doors = {}
        self.npc = {}
        self.hubs = {}
        self.crit = []
        self.notes = []
        self.bridges = []
        self.pockets = []
        self.carved = []

    # ---- 도우미 ----
    def box_mask(self, box):
        x0, y0, x1, y1 = box
        return (self.U >= x0) & (self.U < x1) & (self.V >= y0) & (self.V < y1)

    def walk_mask(self):
        return np.isin(self.T, list(WALK))

    def note(self, s):
        self.notes.append(s)
        print("  [알림]", s)

    # ---- 2. 바탕 지형 ----
    def base(self):
        C = classify_world(np.asarray(self.pic).astype(np.float32))
        self.C = C
        f = tile_fractions(C)
        self.f = f
        known = np.maximum(1 - f[..., C_ETC] - f[..., C_DARK] - f[..., C_WHITE], 1e-6)
        self.known = known
        water = (f[..., C_SEA] + f[..., C_SURF]) / known
        water = np.where(known < 0.25, 0.0, water)
        vcfg = self.L["village"]
        pcfg = self.L["port"]
        vbox = self.box_mask(vcfg["clear_box_pic"])
        pbox = self.box_mask(pcfg["clear_box_pic"])
        self.vbox, self.pbox = vbox, pbox

        is_water = water >= 0.5
        # 호수의 수련 잎: 물 사이로 가늘게 파고든 초록 칸(물이 조금이라도 섞인 칸)은 물로 본다
        if "lily_box" in self.L:
            closed = erode(dilate(is_water, 2, True), 2, True)
            lily = closed & ~is_water & (water >= 0.10) & self.box_mask(self.L["lily_box"])
            is_water |= lily
        lava = (f[..., C_LAVA] >= 0.22) & ~is_water
        rockf = (f[..., C_GREY] + f[..., C_VOLC]) / known
        rock = (rockf >= 0.5) & ~is_water & ~lava & (known >= 0.3)
        treef = f[..., C_TREE] / known
        self.treef = np.where(is_water, 0, treef)
        canopy = (treef >= 0.5) & ~is_water & ~lava & ~rock & (known >= 0.3)
        roadf = f[..., C_ROAD] / known
        roadf = np.where(vbox | pbox | is_water, 0.0, roadf)
        self.roadf = roadf

        # 마을/해안 마을 상자 안의 그림 속 작은 집, 석상, 우리는 지형이 아니다
        rock &= ~vbox & ~pbox
        # 그림의 연기(화산 위)와 안개(밀림 위)는 지형이 아니다
        smoke = np.zeros((H, W), bool)
        for poly in self.L.get("smoke_polys", []):
            smoke |= in_poly(self.U, self.V, poly)
        mist = np.zeros((H, W), bool)
        for poly in self.L.get("mist_polys", []):
            mist |= in_poly(self.U, self.V, poly)
        for poly in self.L.get("sea_polys", []):
            smoke |= in_poly(self.U, self.V, poly)      # 그림 속 부두처럼 물 위에 그려진 것 -> 바다
        is_water |= smoke
        lava &= ~smoke
        rock &= ~smoke
        canopy &= ~smoke
        canopy |= mist & ~is_water & ((rock) | (known < 0.3) | (f[..., C_WHITE] + f[..., C_GREY] + f[..., C_ETC] >= 0.5))
        rock &= ~mist

        # 바닥: 타일 자신 + 주변 3x3 의 땅 색으로 정한다
        def ctx(k, r=1):
            return box_mean(f[..., k], r)
        sc_g = 2 * f[..., C_GRASS] + ctx(C_GRASS) + 0.8 * f[..., C_TREE] + 0.5 * ctx(C_TREE)
        sc_b = 2.4 * f[..., C_SAND] + 1.2 * ctx(C_SAND)
        sc_v = 2.2 * (f[..., C_VOLG] + 0.8 * f[..., C_VOLC]) + 1.1 * (ctx(C_VOLG) + 0.8 * ctx(C_VOLC)) + 1.0 * f[..., C_LAVA]
        sc_d = 2.4 * f[..., C_DRY] + 1.2 * ctx(C_DRY)
        sc_r = 1.6 * f[..., C_GREY] + 0.6 * ctx(C_GREY)
        # 해안 마을 상자에서는 길 색(젖은 모래, 집 지붕)도 모래로 본다
        sc_b = sc_b + np.where(pbox, 2.0 * (f[..., C_ROAD] + f[..., C_GREY] + f[..., C_ETC] + f[..., C_DARK]) + 0.6, 0.0)
        score = np.stack([sc_g, sc_b, sc_v, sc_d, sc_r], -1)
        floor = np.array(list("gbvdr"))[score.argmax(-1)]
        floor[vbox] = "g"

        T, F = self.T, self.F
        T[:] = "."
        F[:] = floor
        T[is_water] = "w"
        F[is_water] = "s"
        T[lava] = "w"
        F[lava] = "l"
        T[rock] = "c"
        F[rock] = "r"
        # 바위가 아닌 땅의 회색 바닥은 주변 땅 색으로 (걷는 회색 바닥은 고원에서만 따로 준다)
        land = ~is_water & ~lava
        greyfloor = land & ~rock & (F == "r")
        if greyfloor.any():
            F2 = nearest_fill(land & ~rock & (F != "r"), F)
            F[greyfloor] = F2[greyfloor]
        self.canopy = canopy & ~vbox | (canopy & vbox)   # 마을 상자 안 나무는 뒤에서 마을 지역만 비운다
        self.rock0 = rock


    # ---- 3. 강 보강 ----
    def rivers(self):
        """강 중심선으로 얇은 물길을 잇고, 바다와 민물을 가른다.
        바다 = 그림 가장자리에서 물로 이어지는 칸. 단, 강 하구(mouth) 둘레는 지나지 못한다."""
        T, F = self.T, self.F
        added = 0
        w0 = (T == "w") & (F != "l")
        wide = dilate(erode(w0, 2, True), 2, True)     # 넓은 물(바다, 호수)
        thin = w0 & ~wide                               # 얇은 물길
        for rv in self.L["rivers"]:
            # 중심선을 촘촘히 따라가며, 그림에서 읽은 물 칸이 2칸 안에 있으면 그 칸에 붙인다 (물길이 두 겹이 되지 않게)
            snapped = []
            line = rv["line"]
            for (u0, v0), (u1, v1) in zip(line[:-1], line[1:]):
                n = max(1, int(math.hypot(u1 - u0, v1 - v0) / 3.0))
                for i in range(n + 1):
                    t = i / n
                    x, y = pic2tile(u0 + (u1 - u0) * t, v0 + (v1 - v0) * t)
                    best = None
                    for dy in range(-2, 3):
                        for dx in range(-2, 3):
                            xx, yy = x + dx, y + dy
                            if 0 <= xx < W and 0 <= yy < H and thin[yy, xx]:
                                d = dx * dx + dy * dy
                                if best is None or d < best[0]:
                                    best = (d, xx, yy)
                    p = (best[1], best[2]) if best else (x, y)
                    if not snapped or snapped[-1] != p:
                        snapped.append(p)
            for (x, y) in poly_tiles(snapped):
                if T[y, x] == "w":
                    continue
                T[y, x] = "w"
                F[y, x] = "s"
                added += 1
        water = (T == "w") & (F != "l")
        gxf = self.GX.astype(np.float64)
        gyf = self.GY.astype(np.float64)
        cut = np.zeros((H, W), bool)
        for rv in self.L["rivers"]:
            if "mouth" in rv:
                cx, cy = pic2grid(*rv["mouth"])
                cut |= (gxf - cx) ** 2 + (gyf - cy) ** 2 <= rv.get("mouth_r", 2.3) ** 2
        sea = np.zeros((H, W), bool)
        q = deque()
        for x in range(W):
            for y in (0, H - 1):
                if water[y, x] and not sea[y, x]:
                    sea[y, x] = True
                    q.append((x, y))
        for y in range(H):
            for x in (0, W - 1):
                if water[y, x] and not sea[y, x]:
                    sea[y, x] = True
                    q.append((x, y))
        while q:
            x, y = q.popleft()
            for dx, dy in N4:
                nx, ny = x + dx, y + dy
                if 0 <= nx < W and 0 <= ny < H and water[ny, nx] and not sea[ny, nx] and not cut[ny, nx]:
                    sea[ny, nx] = True
                    q.append((nx, ny))
        fresh = water & ~sea
        # 바다에 대각으로만 닿아 민물로 남은 작은 해안 틈은 바다로 돌린다
        lab, sizes = label(fresh, eight=True)
        near_sea = dilate(sea, 1, True)
        for i, n in enumerate(sizes):
            if i and n < 8 and (near_sea & (lab == i)).any() and not (cut & (lab == i)).any():
                fresh[lab == i] = False
        F[water] = "s"
        F[fresh] = "w"
        # 민물에만 둘러싸인 작은 땅 조각(호수의 수련 잎)은 물로
        land = T != "w"
        lab, sizes = label(land, eight=False)
        for i, n in enumerate(sizes):
            if i and n <= 12:
                comp = lab == i
                ring = dilate(comp, 1, True) & ~comp
                if ring.any() and fresh[ring].all():
                    T[comp] = "w"
                    F[comp] = "w"
                    fresh |= comp
        self.fresh0 = fresh
        for name, (u, v) in self.L.get("fresh_checks", {}).items():
            x, y = pic2tile(u, v)
            near = fresh[y - 1:y + 2, x - 1:x + 2]
            if not near.any():
                kind = "바다로 이어졌습니다(하구 막음 확인)" if water[y - 1:y + 2, x - 1:x + 2].any() else "물이 없습니다(강 중심선 확인)"
                raise SystemExit("민물이어야 할 곳이 %s: %s" % (kind, name))
        print("  강 보강: %d칸, 민물 %d칸" % (added, int(fresh.sum())))

    # ---- 4. 지역 ----
    def make_zones(self):
        L = self.L
        f = self.f
        T, F = self.T, self.F
        U, V = self.U, self.V
        land = T != "w"
        volc_ctx = box_mean(f[..., C_VOLG] + f[..., C_VOLC] + f[..., C_LAVA], 2)
        dry_ctx = box_mean(f[..., C_DRY], 2)
        grass_ctx = box_mean(f[..., C_GRASS] + f[..., C_TREE], 2)
        cond = {
            "volcanic": (volc_ctx >= 0.30) & (volc_ctx > grass_ctx * 0.9),
            "dry": (dry_ctx >= 0.22),
        }
        Z = np.full((H, W), -1, np.int32)
        for zp in L["zone_polys"]:
            m = in_poly(U, V, zp["poly"]) & (Z < 0)
            if "cond" in zp:
                m &= cond[zp["cond"]]
            Z[m] = self.zi[zp["zone"]]
        Z[Z < 0] = self.zi["grass"]

        # 고원 밖의 절벽 칸(해안 절벽)은 가장 가까운 '절벽 아닌 땅'의 지역을 따른다
        hi = self.zi["highland"]
        cliff = (T == "c")
        plain = land & ~cliff
        Zn = nearest_fill(plain, Z)
        m = cliff & (Z != hi)
        Z[m] = Zn[m]
        # 화산/마른 들: 색 조건 때문에 생긴 구멍을 메운다 (3x3 다수결 두 번)
        for _ in range(2):
            Z = self.majority(Z, land)
        # 지역마다 가장 큰 덩어리만 남기고, 작은 조각은 이웃 지역으로
        # (강이나 좁은 물목 건너편은 같은 덩어리로 본다: 2칸 부풀려서 이어 본다)
        for _ in range(2):
            for zi in range(len(self.zones)):
                m = (Z == zi) & land
                if not m.any():
                    continue
                lab, sizes = label(dilate(m, 2, True), eight=True)
                cnt = np.bincount(lab[m], minlength=len(sizes))
                cnt[0] = 0
                big = int(np.argmax(cnt))
                frag = m & (lab != big)
                if frag.any():
                    Zf = nearest_fill(land & ~frag, Z)
                    Z[frag] = Zf[frag]

        # 마을 지역: 마을 그림 사각형 + 바깥 여유
        sx = 32.0 * ((self.GX - OX) - (self.GY - OY))
        sy = 16.0 * ((self.GX - OX) + (self.GY - OY))
        vil = self.vil
        self.vrect = (sx >= vil.x0) & (sx < vil.x0 + vil.sw) & (sy >= vil.y0) & (sy < vil.y0 + vil.sh)
        self.vzone = (sx >= vil.x0 - vil.margin) & (sx < vil.x0 + vil.sw + vil.margin) & \
                     (sy >= vil.y0 - vil.margin) & (sy < vil.y0 + vil.sh + vil.margin)
        Z[self.vzone] = self.zi["village"]
        self.Z = Z

    def majority(self, Z, land):
        nz = len(self.zones)
        cnt = np.zeros((nz, H, W), np.int32)
        for zi in range(nz):
            m = (Z == zi) & land
            cnt[zi] = count_nb(m, True) + 2 * m
        best = cnt.argmax(0)
        out = Z.copy()
        out[land] = best[land]
        return out

    def zone_water(self):
        """물 칸은 가장 가까운 땅의 지역"""
        land = self.T != "w"
        self.Z = nearest_fill(land, self.Z)

    # ---- 5. 지역에 따른 바닥 손질, 나무 ----
    def floors_and_trees(self):
        T, F, Z = self.T, self.F, self.Z
        zi = self.zi
        land = T != "w"
        canopy = self.canopy & land & (T == ".")
        # 밀림 바닥: 밀림 지역에서 나무 지붕이 빽빽한 곳
        dens = box_mean(canopy | ((Z == zi["jungle"]) & (self.f[..., C_WHITE] + self.f[..., C_ETC] > 0.5)), 2)
        jfloor = (Z == zi["jungle"]) & land & (T == ".") & (dens >= 0.42) & (F != "b")
        F[jfloor] = "j"
        # 밀림 지역 절벽 아닌 화산/마른 바닥 같은 잡음 정리
        F[(Z == zi["jungle"]) & land & (T == ".") & np.isin(F, ["v", "d"])] = "g"
        # 화산 지역: 절벽 바닥은 화산 바위, 풀이 아닌 땅은 화산
        vz = Z == zi["volcano"]
        F[vz & (T == "c")] = "v"
        # 그림의 화산 바위는 비스듬히 본 덩어리라 위쪽 몇 줄은 '높이'일 뿐 밑면이 아니다.
        # 화면 위쪽 줄을 깎아 밑면만 남긴다 (엔진의 바위 그림이 위로 100px 솟으므로 화면에서는 그림과 비슷해진다).
        k = int(self.L.get("volcano_crag_top_rows", 2))
        c = (T == "c")
        keep = c.copy()
        up = c
        for _ in range(k):
            up = shift(up, 1, 1)
            keep &= up
        drop = vz & c & ~keep
        T[drop] = "."
        F[drop] = "v"
        # 화산 밖의 화산 바닥 조각 -> 풀 (해안 절벽 갈색 잡음)
        F[~vz & land & (T == ".") & (F == "v")] = "g"
        # 마른 들 밖의 마른 바닥 조각 -> 풀
        dz = Z == zi["dry"]
        F[~dz & land & (T == ".") & (F == "d")] = "g"
        # 고원: 절벽 가까운 땅은 걷는 회색 바위 바닥
        hz = Z == zi["highland"]
        greyctx = box_mean(self.f[..., C_GREY], 1)
        F[hz & land & (T == ".") & (greyctx >= 0.22) & (F == "g")] = "r"
        # 작은 바위 무리(풀밭의 바위 더미)는 주변 바닥 위에 놓인 바위로
        lab, sizes = label(T == "c", eight=True)
        small = np.isin(lab, [i for i, n in enumerate(sizes) if i and n < 14])
        if small.any():
            Ff = nearest_fill(land & (T == "."), F)
            m = small & ~vz
            F[m] = np.where(np.isin(Ff[m], ["g", "d", "b", "j"]), Ff[m], "r")
        self.cliff_small = small

        # 나무: 밀림 바닥은 잡음 무늬(구불구불한 틈), 그 밖은 그림의 나무 지붕
        tree = canopy & ~jfloor
        tree &= ~self.vzone          # 마을 지역 안의 그림 속 나무는 마을 그림 것으로 바꾼다
        n1 = fbm(11, (5.0, 2.6, 1.4), (0.5, 0.32, 0.18))
        # 어두운 지붕일수록 나무가 서 있기 쉽다
        dark = box_mean(self.f[..., C_DARK] + 0.5 * self.f[..., C_TREE], 1)
        jscore = n1 + 0.25 * (dark - dark[jfloor].mean() if jfloor.any() else 0)
        self.jscore = jscore
        if jfloor.any():
            thr = np.quantile(jscore[jfloor], 1 - float(self.L.get("jungle_tree_share", 0.30)))
            tree |= jfloor & (jscore >= thr)
        T[tree & (T == ".")] = "T"

    # ---- 6. 마을 ----
    def village(self):
        cfg = self.L["village"]
        vil = self.vil
        T, F = self.T, self.F
        vim = np.asarray(self.vpic).astype(np.float32)
        Hh, S, V = hsv(vim)
        sand = (Hh >= 15) & (Hh < 42) & (S >= 0.18) & (S < 0.52) & (V > 0.72)
        grass = (Hh >= 55) & (Hh < 140) & (S > 0.35)
        VH, VW = sand.shape

        # 마을 지역 전체를 먼저 맨 풀밭으로
        vz = self.vzone
        T[vz] = "."
        F[vz] = "g"

        ns = 8
        offs = (np.arange(ns) + 0.5) / ns - 0.5
        fs = np.zeros((H, W))
        fg = np.zeros((H, W))
        fin = np.zeros((H, W))
        gxf = self.GX.astype(np.float64)
        gyf = self.GY.astype(np.float64)
        for oy in offs:
            for ox in offs:
                mx, my = vil.from_grid(gxf + ox, gyf + oy)
                xi = np.floor(mx).astype(int)
                yi = np.floor(my).astype(int)
                ins = (xi >= 0) & (xi < VW) & (yi >= 0) & (yi < VH)
                xi = np.clip(xi, 0, VW - 1)
                yi = np.clip(yi, 0, VH - 1)
                fs += np.where(ins, sand[yi, xi], 0)
                fg += np.where(ins, grass[yi, xi], 0)
                fin += ins
        n = ns * ns
        fs /= n
        fg /= n
        fin /= n
        inrect = fin >= 0.5
        self.vin = inrect
        knownv = (fs + fg) >= 0.40 * fin
        is_sand = inrect & knownv & (fs >= fg)
        is_grass = inrect & knownv & ~is_sand
        # 건물 아래처럼 모래도 풀도 아닌 칸은 이웃 다수로 채운다
        state = np.zeros((H, W), np.int8)      # 1 모래, 2 풀
        state[is_sand] = 1
        state[is_grass] = 2
        unk = inrect & (state == 0)
        for _ in range(12):
            if not unk.any():
                break
            c1 = count_nb(state == 1, True)
            c2 = count_nb(state == 2, True)
            fill = unk & ((c1 + c2) >= 3)
            state[fill & (c1 > c2)] = 1
            state[fill & (c1 <= c2)] = 2
            unk = inrect & (state == 0)
        state[unk] = 2
        # 한 칸짜리 잡음 정리
        c1 = count_nb(state == 1, True)
        state[(state == 2) & inrect & (c1 >= 7)] = 1
        state[(state == 1) & inrect & (c1 <= 1)] = 2
        T[state == 1] = "="
        F[state == 1] = "n"
        self.vsand = state == 1

        def put(ch, x, y, floor=None, force=False):
            if not (0 <= x < W and 0 <= y < H):
                return False
            if not force and T[y, x] in OBJECTS and T[y, x] != "x":
                return False
            T[y, x] = ch
            if floor:
                F[y, x] = floor
            self.lock[y, x] = True
            return True

        # 출구 모랫길: 광장에서 그림 가장자리 밖까지 (사각형 안 = 광장 모래, 밖 = 흙길)
        self.exit_paths = {}
        for name, line in cfg["exits"].items():
            pts = [vil.to_tile(mx, my) for mx, my in line]
            tiles = poly_tiles(pts)
            self.exit_paths[name] = tiles
            for (x, y) in tiles:
                for dx in (0, 1):
                    for dy in (0, 1):
                        tx, ty = x + dx, y + dy
                        T[ty, tx] = "="
                        F[ty, tx] = "n" if inrect[ty, tx] else "p"
                        self.lock[ty, tx] = True
            self.named["vil:" + name] = tiles[-1]

        # 연못
        pc = cfg["pond"]
        for oy in offs:
            pass
        mxs, mys = vil.from_grid(gxf, gyf)
        pond = (((mxs - pc["c"][0]) / pc["r"][0]) ** 2 + ((mys - pc["c"][1]) / pc["r"][1]) ** 2) <= 1.0
        T[pond] = "w"
        F[pond] = "w"
        self.lock |= pond
        self.pond = pond

        # 건물과 몸통 막음 (큰 것 먼저, 항아리/화분/우물 같은 작은 것은 나중에 빈 칸을 찾아 놓는다)
        self.vobjs = []
        reserved = set()
        objs = sorted(cfg["objects"], key=lambda o: 0 if o["t"] in "KHhmSM" else 1)
        for o in objs:
            x, y = vil.to_tile(*o["at"])
            ch = o["t"]
            if ch not in "KHhmSM":
                p = self.nearest_tile((x, y), lambda a, b: T[b, a] in ".=" and (a, b) not in reserved and inrect[b, a], 4)
                if p is None:
                    self.note("마을 물체 자리를 못 찾음: %s" % (o,))
                    continue
                x, y = p
            self.vobjs.append((ch, x, y, o.get("n", "")))
            if ch == "K":
                body = [(-1, 1), (1, -1), (-2, 1), (-1, 0), (0, -1), (1, -2), (-2, 0), (-1, -1), (0, -2)]
                apron = [(0, 1), (1, 0), (1, 1), (0, 2), (2, 0)]
            elif ch in "Hh":
                body = [(-1, 1), (1, -1), (-1, 0), (0, -1)]
                apron = [(0, 1), (1, 0), (1, 1)]
            elif ch in "mS":
                body = [(-1, 1), (1, -1)]
                apron = [(0, 1), (1, 0)]
            elif ch == "M":
                body = [(-1, 1), (1, -1)]
                apron = []
            else:
                body = []
                apron = []
            put(ch, x, y, "P" if ch in "KHhmSM" else None, force=True)
            for dx, dy in body:
                put("x", x + dx, y + dy, "P" if ch in "mSM" else None, force=True)
            for dx, dy in apron:
                ax, ay = x + dx, y + dy
                reserved.add((ax, ay))
                if T[ay, ax] in ".=":
                    T[ay, ax] = "="
                    F[ay, ax] = "P"

        # 짐승 우리: 울타리 고리 + 광장 쪽 2칸 문
        pen = cfg["pen"]
        self.pen_ring(lambda a: vil.to_grid(pen["c"][0] + pen["r"][0] * math.cos(a), pen["c"][1] + pen["r"][1] * math.sin(a)),
                      vil.to_grid(*pen["open"]), inside_floor=("=", "n"))

        # 울타리, 돌담
        for key, ch in (("fences", "F"), ("walls", "l")):
            for line in cfg.get(key, []):
                pts = []
                for (ax, ay), (bx, by) in zip(line[:-1], line[1:]):
                    steps = int(max(abs(bx - ax), abs(by - ay)) / 8) + 1
                    for i in range(steps + 1):
                        t = i / steps
                        p = vil.to_tile(ax + (bx - ax) * t, ay + (by - ay) * t)
                        if not pts or pts[-1] != p:
                            pts.append(p)
                for (x, y) in pts:
                    if T[y, x] == "." or (T[y, x] == "=" and F[y, x] == "n" and ch == "l"):
                        put(ch, x, y)

        # 나무 (그림의 나무와 바깥쪽 돌무더기 자리)
        for mx, my in cfg["trees"]:
            x, y = vil.to_tile(mx, my)
            if T[y, x] == ".":
                T[y, x] = "T"
                self.lock[y, x] = True

        # 남동문: 길 양옆 돌기둥과 횃불
        gx0, gy0 = vil.to_tile(*cfg["gate"]["at"])
        for dy in (0, 1):
            T[gy0 + dy, gx0] = "="
            F[gy0 + dy, gx0] = "n"
        put("O", gx0, gy0 - 1, force=True)
        put("O", gx0, gy0 + 2, force=True)
        put("o", gx0, gy0 - 2, force=True)
        put("o", gx0, gy0 + 3, force=True)
        self.gate_tile = (gx0, gy0)

        # 마을 가장자리와 바깥 여유: 바깥으로 갈수록 나무가 늘어난다
        vx, vy = vil.from_grid(gxf, gyf)
        edge = np.minimum(np.minimum(vx, VW - vx), np.minimum(vy, VH - vy))   # 사각형 안쪽이면 +, 바깥이면 -
        nz = hash01(self.GX, self.GY, 77)
        p = np.where(edge < 0, 0.16, np.where(edge < 70, 0.07, 0.0))
        cand = vz & (T == ".") & (F == "g") & (nz < p)
        # 길(모래)에서 한 칸은 띄운다
        cand &= ~dilate(T == "=", 1, True)
        T[cand] = "T"

        # 마을 사각형은 잠근다
        self.lock |= inrect

        self.start = vil.to_tile(*cfg["start"])

    def pen_ring(self, pt_fn, open_grid, inside_floor=None):
        """울타리 고리. pt_fn(각도)->격자 실수 좌표. open_grid 에서 가장 가까운 2칸은 비운다."""
        T, F = self.T, self.F
        ring = []
        for i in range(720):
            gx, gy = pt_fn(2 * math.pi * i / 720)
            p = (int(round(gx)), int(round(gy)))
            if not ring or ring[-1] != p:
                ring.append(p)
        if len(ring) > 1 and ring[0] == ring[-1]:
            ring.pop()
        ring_set = list(dict.fromkeys(ring))
        rs = set(ring_set)
        # 안쪽: 고리로 막힌 칸 (바깥에서 8방향 대각 끼임 없이 4방향으로 닿지 않는 칸)
        xs = [p[0] for p in ring_set]
        ys = [p[1] for p in ring_set]
        x0, x1, y0, y1 = min(xs) - 2, max(xs) + 2, min(ys) - 2, max(ys) + 2
        seen = set()
        q = deque([(x0, y0)])
        seen.add((x0, y0))
        while q:
            x, y = q.popleft()
            for dx, dy in N4:
                nx, ny = x + dx, y + dy
                if x0 <= nx <= x1 and y0 <= ny <= y1 and (nx, ny) not in seen and (nx, ny) not in rs:
                    seen.add((nx, ny))
                    q.append((nx, ny))
        inside = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1) if (x, y) not in seen and (x, y) not in rs]
        for (x, y) in inside:
            if T[y, x] in OBJECTS or T[y, x] == "w":
                continue
            if inside_floor:
                T[y, x], F[y, x] = inside_floor
            else:
                T[y, x] = "."
            self.lock[y, x] = True
        # 문: 고리 위에서 open 에 가장 가까운 칸과 그 이웃 고리 칸
        ox, oy = open_grid
        order = sorted(range(len(ring_set)), key=lambda i: (ring_set[i][0] - ox) ** 2 + (ring_set[i][1] - oy) ** 2)
        a = order[0]
        b = min(((a - 1) % len(ring_set), (a + 1) % len(ring_set)),
                key=lambda i: (ring_set[i][0] - ox) ** 2 + (ring_set[i][1] - oy) ** 2)
        gate = {ring_set[a], ring_set[b]}
        for (x, y) in ring_set:
            if (x, y) in gate:
                if T[y, x] not in OBJECTS and T[y, x] != "w":
                    if inside_floor:
                        T[y, x], F[y, x] = inside_floor
                    else:
                        T[y, x] = "."
                    self.lock[y, x] = True
                continue
            if T[y, x] in OBJECTS and T[y, x] != "F":
                continue
            if T[y, x] == "w":
                continue
            T[y, x] = "F"
            if not inside_floor and F[y, x] not in "gdbj":
                F[y, x] = "g"
            self.lock[y, x] = True
        return ring_set, sorted(gate), inside

    def nearest_block(self, p, ok, rmax=14):
        """p 에서 가장 가까운, ok(x,y) 를 만족하는 2x2 블록 원점"""
        px, py = p
        best = None
        for r in range(0, rmax + 1):
            for dx in range(-r, r + 1):
                for dy in range(-r, r + 1):
                    if max(abs(dx), abs(dy)) != r:
                        continue
                    x, y = px + dx, py + dy
                    if 0 <= x < W - 1 and 0 <= y < H - 1 and ok(x, y):
                        d = dx * dx + dy * dy
                        if best is None or d < best[0]:
                            best = (d, x, y)
            if best is not None and r * r >= best[0]:
                break
        if best is None:
            raise SystemExit("가까운 블록을 찾지 못했습니다: %s" % (p,))
        return (best[1], best[2])

    def nearest_tile(self, p, ok, rmax=20):
        px, py = p
        best = None
        for r in range(0, rmax + 1):
            for dx in range(-r, r + 1):
                for dy in range(-r, r + 1):
                    if max(abs(dx), abs(dy)) != r:
                        continue
                    x, y = px + dx, py + dy
                    if 0 <= x < W and 0 <= y < H and ok(x, y):
                        d = dx * dx + dy * dy
                        if best is None or d < best[0]:
                            best = (d, x, y)
            if best is not None and r * r >= best[0]:
                break
        if best is None:
            return None
        return (best[1], best[2])

    # ---- 7. 마을 바깥 고리 ----
    def outskirts(self):
        T, F = self.T, self.F
        self.out_pens = []
        for pen in self.L["outskirts"]["pens"]:
            cx, cy = pen["c"]
            rx, ry = pen["r"]
            ring, gate, inside = self.pen_ring(
                lambda a: pic2grid(cx + rx * math.cos(a), cy + ry * math.sin(a)), pic2grid(*pen["open"]))
            self.out_pens.append({"n": pen.get("n", ""), "gate": gate, "ring": len(ring), "inside": len(inside)})

    # ---- 8. 해안 마을 ----
    def port(self):
        cfg = self.L["port"]
        T, F, Z = self.T, self.F, self.Z
        pz = (Z == self.zi["port"]) & (T != "w")
        # 해안 마을 상자 안: 그림 속 집과 물건 자국을 지우고 모래/풀만 남긴다. 야자나무는 남긴다.
        box = self.pbox & (T != "w")
        F[box & ~np.isin(F, ["b", "g"])] = "b"

        def put(ch, x, y, floor=None):
            T[y, x] = ch
            if floor:
                F[y, x] = floor
            self.lock[y, x] = True

        def pave(x, y, floor):
            if T[y, x] in ".T=" and T[y, x] != "w":
                T[y, x] = "="
                F[y, x] = floor
                self.lock[y, x] = True

        # 광장(밝은 모래) - 길 끝에서 부두까지 이어지는 가운데 마당
        plaza = in_poly(self.U, self.V, cfg["plaza_poly"]) & (T != "w")
        for y, x in zip(*np.nonzero(plaza)):
            pave(int(x), int(y), "n")
        self.pobjs = []
        reserved = set()
        for o in sorted(cfg["objects"], key=lambda o: 0 if o["t"] in "HhmS" else 1):
            x, y = pic2tile(*o["at"])
            ch = o["t"]
            if ch not in "HhmS":
                p = self.nearest_tile((x, y), lambda a, b: T[b, a] in ".=" and (a, b) not in reserved, 4)
                if p is None:
                    self.note("해안 마을 물체 자리를 못 찾음: %s" % (o,))
                    continue
                x, y = p
            self.pobjs.append((ch, x, y, o.get("n", "")))
            if T[y, x] == "w":
                raise SystemExit("해안 마을 물체가 물 위에 있습니다: %s" % (o,))
            if ch in "Hh":
                body = [(-1, 1), (1, -1), (-1, 0), (0, -1)]
                apron = [(0, 1), (1, 0), (1, 1)]
            elif ch in "mS":
                body = [(-1, 1), (1, -1)]
                apron = [(0, 1), (1, 0)]
            else:
                body = []
                apron = []
            put(ch, x, y, "P" if ch in "HhmS" else None)
            for dx, dy in body:
                if T[y + dy, x + dx] != "w":
                    put("x", x + dx, y + dy, "P" if ch in "mS" else None)
            for dx, dy in apron:
                reserved.add((x + dx, y + dy))
                pave(x + dx, y + dy, "P")
        # 부두: +gx 쪽(화면 오른쪽 아래)으로 바다 위에 2칸 너비
        d = cfg["dock"]
        x0, y0 = pic2tile(*d["from"])
        # 뭍에서 시작해 첫 물 칸을 찾는다
        x = x0
        guard = 0
        while T[y0, x] != "w" or T[y0 + 1, x] != "w":
            pave(x, y0, "n")
            pave(x, y0 + 1, "n")
            x += 1
            guard += 1
            if guard > 12:
                raise SystemExit("부두 시작점에서 바다를 찾지 못했습니다")
        self.dock = []
        for i in range(d["len"]):
            for j in (0, 1):
                T[y0 + j, x + i] = "="
                F[y0 + j, x + i] = "B"
                self.lock[y0 + j, x + i] = True
                self.dock.append((x + i, y0 + j))
        self.dock_end = (x + d["len"] - 1, y0)
        self.dock_root = (x - 1, y0)
        self.named["pt:port_in"] = None

    # ---- 9. 동굴 문 ----
    def door_sites(self):
        T, F = self.T, self.F
        for name, d in self.L["doors"].items():
            x, y = pic2tile(*d["at"])
            self.doors[name] = {"x": x, "y": y}
            # 문 앞 세 칸과 그 앞 블록은 길이 닿도록 비워 둔다
            for dx, dy in ((1, 0), (0, 1), (1, 1), (0, 2), (1, 2), (2, 1), (2, 0)):
                if T[y + dy, x + dx] in "Tc.":
                    T[y + dy, x + dx] = "."
                    if F[y + dy, x + dx] in "swl":
                        F[y + dy, x + dx] = "r"
            self.named["door:" + name] = (x, y + 1)

    def door_stamp(self):
        T, F, Z = self.T, self.F, self.Z
        for name, d in self.doors.items():
            x, y = d["x"], d["y"]
            rockfloor = "v" if Z[y, x] == self.zi["volcano"] else "r"
            for dx, dy in ((-1, -1), (0, -1), (1, -1), (-1, 0), (-1, 1)):
                if T[y + dy, x + dx] == "w":
                    continue
                T[y + dy, x + dx] = "c"
                F[y + dy, x + dx] = rockfloor
                self.lock[y + dy, x + dx] = True
            T[y, x] = "D"
            F[y, x] = "p"
            self.lock[y, x] = True
            for dx, dy in ((1, 0), (0, 1), (1, 1)):
                T[y + dy, x + dx] = "="
                if F[y + dy, x + dx] not in "pB":
                    F[y + dy, x + dx] = "p"
                self.lock[y + dy, x + dx] = True

    # ---- 10. 길 ----
    def roads(self):
        L = self.L
        T, F = self.T, self.F
        # 건널목
        cross = np.zeros((H, W), bool)
        gxf = self.GX.astype(np.float64)
        gyf = self.GY.astype(np.float64)
        self.crossings = []
        for c in L["crossings"]:
            cx, cy = pic2grid(*c["at"])
            m = (gxf - cx) ** 2 + (gyf - cy) ** 2 <= c["r"] ** 2
            cross |= m
            self.crossings.append((c["id"], c["n"], cx, cy))
        self.crossmask = cross

        def tile_cost():
            cost = np.full((H, W), np.inf)
            open_ = T == "."
            cost[open_] = 5.0
            cost[T == "T"] = 13.0
            cost[T == "c"] = 70.0
            cost[open_ & (self.roadf >= 0.30)] = 1.0
            cost[(T == "T") & (self.roadf >= 0.30)] = 2.0
            cost[(T == "c") & (self.roadf >= 0.30)] = 6.0
            cost[T == "="] = 1.0
            fresh = (T == "w") & (F == "w")
            cost[fresh & cross] = 9.0
            # 마을 사각형 안은 모래만
            cost[self.vin & (T != "=")] = np.inf
            # 연못, 물체
            cost[np.isin(T, list(OBJECTS))] = np.inf
            # 마을 바깥 여유의 풀은 조금 비싸게 (마을을 스치지 않게)
            cost[self.vzone & ~self.vin & (T == ".")] = 6.0
            return cost

        self.road_paths = []
        for rd in L["roads"]:
            pts = []
            for wp in rd["via"]:
                if isinstance(wp, str):
                    if wp.startswith("pt:") and self.named.get(wp) is None:
                        u, v = L["points"][wp[3:]]
                        x, y = pic2tile(u, v)
                        pts.append(("free", (x, y)))
                    else:
                        pts.append(("fixed", self.named[wp]))
                else:
                    pts.append(("free", pic2tile(*wp)))
            cost = tile_cost()
            bc = (cost[:-1, :-1] + cost[1:, :-1] + cost[:-1, 1:] + cost[1:, 1:]) / 4.0
            blocks = []
            for kind, p in pts:
                if kind == "fixed":
                    blocks.append(p)
                else:
                    blocks.append(self.nearest_block(p, lambda x, y: np.isfinite(bc[y, x]), 8))
            full = []
            for a, b in zip(blocks[:-1], blocks[1:]):
                seg = self.route(bc, a, b)
                if seg is None:
                    raise SystemExit("길을 잇지 못했습니다: %s %s -> %s" % (rd["id"], a, b))
                if full and full[-1] == seg[0]:
                    seg = seg[1:]
                full += seg
            self.road_paths.append((rd["id"], full))
            self.paint_road(full)
        # 다리: 물 위 길 칸과 맞닿은 길 칸 한 겹은 판자로 (다리가 둑에 걸치게)
        b = (T == "=") & (F == "B")
        dock = np.zeros((H, W), bool)
        for (x, y) in getattr(self, "dock", []):
            dock[y, x] = True
        ext = dilate(b & ~dock, 1, eight=False) & (T == "=") & (F == "p")
        F[ext] = "B"

    def route(self, bc, a, b, straight=0.10):
        """블록 격자 위 A*. 블록 (x,y) 는 타일 (x..x+1, y..y+1)."""
        ax, ay = a
        bx, by = b
        if not (np.isfinite(bc[ay, ax]) and np.isfinite(bc[by, bx])):
            return None
        for margin in (16, 40, 300):
            x0 = max(0, min(ax, bx) - margin)
            x1 = min(W - 2, max(ax, bx) + margin)
            y0 = max(0, min(ay, by) - margin)
            y1 = min(H - 2, max(ay, by) + margin)
            segl = math.hypot(bx - ax, by - ay) or 1.0

            def off(x, y):
                # 두 점을 잇는 곧은 선에서 벗어난 거리
                t = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (segl * segl)
                t = min(1.0, max(0.0, t))
                return math.hypot(x - (ax + t * (bx - ax)), y - (ay + t * (by - ay)))
            best = {(ax, ay): 0.0}
            prev = {}
            pq = [(0.0, 0.0, ax, ay)]
            found = False
            while pq:
                fsc, g, x, y = heapq.heappop(pq)
                if g > best.get((x, y), 1e18):
                    continue
                if (x, y) == (bx, by):
                    found = True
                    break
                for dx, dy in N8:
                    nx, ny = x + dx, y + dy
                    if nx < x0 or nx > x1 or ny < y0 or ny > y1:
                        continue
                    c = bc[ny, nx]
                    if not np.isfinite(c):
                        continue
                    step = 1.41421356 if dx and dy else 1.0
                    ng = g + step * (c + bc[y, x]) * 0.5 + straight * min(off(nx, ny), 8.0)
                    if ng < best.get((nx, ny), 1e18):
                        best[(nx, ny)] = ng
                        prev[(nx, ny)] = (x, y)
                        hx = abs(nx - bx)
                        hy = abs(ny - by)
                        hsc = (max(hx, hy) + 0.41421356 * min(hx, hy)) * 0.95
                        heapq.heappush(pq, (ng + hsc, ng, nx, ny))
            if found:
                path = [(bx, by)]
                while path[-1] != (ax, ay):
                    path.append(prev[path[-1]])
                return path[::-1]
        return None

    def paint_road(self, path):
        T, F = self.T, self.F
        for (x, y) in path:
            for i in (0, 1):
                for j in (0, 1):
                    tx, ty = x + i, y + j
                    t = T[ty, tx]
                    if t == "=":
                        continue
                    if t in OBJECTS:
                        continue
                    if t == "w":
                        if F[ty, tx] != "w":
                            continue
                        F[ty, tx] = "B"
                    else:
                        F[ty, tx] = "p"
                    T[ty, tx] = "="
                    self.lock[ty, tx] = True

    # ---- 11. 장애물 비율 맞추기 ----
    def cliff_bands(self):
        """절벽 띠(큰 덩어리)와 바위 무리(작은 덩어리) 가르기"""
        lab, sizes = label(self.T == "c", eight=True)
        small_ids = [i for i, n in enumerate(sizes) if i and n < 14]
        small = np.isin(lab, small_ids)
        return (self.T == "c") & ~small, small

    def zone_stats(self):
        T, F, Z = self.T, self.F, self.Z
        band, boulder = self.cliff_bands()
        out = {}
        for z, i in self.zi.items():
            m = (Z == i)
            land = m & (T != "w")
            n = int(land.sum())
            if not n:
                out[z] = {"land": 0}
                continue
            tt = int((land & (T == "T")).sum())
            bo = int((land & boulder).sum())
            cb = int((land & band).sum())
            walk = int((land & self.walk_mask()).sum())
            road = int((land & (T == "=")).sum())
            tall = int((land & (T == "g")).sum())
            opn = int((land & np.isin(T, [".", "g"])).sum())
            objs = int((land & np.isin(T, list(OBJECTS))).sum())
            out[z] = {
                "land": n, "walkable": walk, "road": road, "open": opn, "tall": tall,
                "tree_obstacle": tt, "boulder": bo, "cliff_band": cb, "objects": objs,
                "water": int((m & (T == "w")).sum()),
                "obstacle_pct": round(100.0 * (tt + bo) / n, 1),
                "cliff_band_pct": round(100.0 * cb / n, 1),
                "tall_grass_pct": round(100.0 * tall / max(opn, 1), 1),
                "walkable_pct": round(100.0 * walk / n, 1),
            }
        return out

    def tune_obstacles(self):
        T, F, Z = self.T, self.F, self.Z
        targets = self.L["targets"]
        pri = hash01(self.GX, self.GY, 5)
        clump = fbm(23, (5.0, 2.4, 1.3))
        near_road = dilate(T == "=", 1, True)
        guard = dilate(np.isin(T, list(OBJECTS)) | (T == "D"), 1, True)
        for z, tg in targets.items():
            i = self.zi[z]
            lo, hi = tg["obst"]
            goal = (lo + hi) / 2.0
            zm = Z == i
            land = zm & (T != "w")
            n = int(land.sum())
            if not n:
                continue

            def share():
                band, boulder = self.cliff_bands()
                return 100.0 * (int((land & (T == "T")).sum()) + int((land & boulder).sum())) / n
            s = share()
            rounds = 0
            # 너무 많으면: 나무 덩어리의 위쪽(화면 위 = 지붕만 있고 줄기는 없는 쪽)부터 깎는다
            while s > hi - 0.3 and rounds < 40:
                rounds += 1
                tm = land & (T == "T") & ~self.lock
                up = shift(T == "T", 1, 1)          # 화면에서 바로 위 칸이 나무인가
                top = tm & ~up
                if not top.any():
                    top = tm
                if not top.any():
                    break
                excess = int(math.ceil((s - goal) / 100.0 * n))
                idx = np.argwhere(top)
                if len(idx) > excess:
                    order = np.argsort(pri[top])
                    idx = idx[order[:excess]]
                for y, x in idx:
                    T[y, x] = "."
                s = share()
            # 모자라면: 잡음 무늬로 작은 무리를 흩어 놓는다 (길 옆, 문 옆은 피한다)
            rounds = 0
            while s < lo + 0.3 and rounds < 6:
                rounds += 1
                need = int(math.ceil((goal - s) / 100.0 * n))
                cand = land & (T == ".") & ~self.lock & ~near_road & ~guard & (F != "b")
                if not cand.any():
                    break
                sc = clump + 0.35 * pri
                vals = sc[cand]
                if len(vals) <= need:
                    T[cand] = "T"
                else:
                    thr = np.partition(vals, len(vals) - need)[len(vals) - need]
                    T[cand & (sc >= thr)] = "T"
                s = share()

    # ---- 12. 이어짐 검사: 막힌 주머니 메우기 / 뚫기 ----
    def connectivity(self):
        T, F = self.T, self.F
        sx, sy = self.start
        for it in range(8):
            walk = self.walk_mask()
            dist = bfs_dist(walk, (sx, sy))
            un = walk & (dist < 0)
            if not un.any():
                break
            lab, sizes = label(un, eight=False)
            changed = False
            band, boulder = self.cliff_bands()
            for i, n in enumerate(sizes):
                if not i:
                    continue
                comp = lab == i
                ys, xs = np.nonzero(comp)
                cx, cy = int(xs.mean()), int(ys.mean())
                u, v = grid2pic(cx, cy)
                # 바다로 둘러싸인 섬은 메우고, 뭍의 큰 주머니는 뚫는다
                path = None
                if n >= 12:
                    path = self.carve_path(comp, dist >= 0, band)
                if path is not None:
                    for (x, y) in path:
                        if T[y, x] in "Tc":
                            was = T[y, x]
                            T[y, x] = "."
                            if F[y, x] in "swl":
                                F[y, x] = "r"
                    self.carved.append({"tiles": int(n), "at_pic": [round(u), round(v)], "cut": len(path)})
                    changed = True
                else:
                    locked = comp & self.lock
                    if locked.any() and n > 3:
                        self.note("잠긴 칸이 든 주머니를 메웁니다: %d칸 @pic(%d,%d)" % (n, u, v))
                    fl = F[comp]
                    T[comp] = np.where(np.isin(fl, ["r", "v"]), "c", "T")
                    self.pockets.append({"tiles": int(n), "at_pic": [round(u), round(v)], "fix": "filled"})
                    changed = True
            if not changed:
                break

    def carve_path(self, comp, main, band):
        """주머니에서 큰 땅까지 나무/바위를 지나는 가장 싼 길 (물, 큰 절벽, 물체는 못 지난다)"""
        T = self.T
        cost = np.full((H, W), np.inf)
        cost[self.walk_mask()] = 0.0
        cost[T == "T"] = 1.0
        cost[(T == "c") & ~band] = 3.0
        cost[self.lock & ~self.walk_mask()] = np.inf
        best = np.full((H, W), np.inf)
        prev = {}
        pq = []
        for y, x in zip(*np.nonzero(comp)):
            best[y, x] = 0.0
            pq.append((0.0, int(x), int(y)))
        heapq.heapify(pq)
        while pq:
            g, x, y = heapq.heappop(pq)
            if g > best[y, x]:
                continue
            if main[y, x]:
                path = []
                p = (x, y)
                while p in prev:
                    path.append(p)
                    p = prev[p]
                return path
            if g > 9.0:
                return None
            for dx, dy in N4:
                nx, ny = x + dx, y + dy
                if 0 <= nx < W and 0 <= ny < H and np.isfinite(cost[ny, nx]):
                    ng = g + cost[ny, nx]
                    if ng < best[ny, nx]:
                        best[ny, nx] = ng
                        prev[(nx, ny)] = (x, y)
                        heapq.heappush(pq, (ng, nx, ny))
        return None

    # ---- 13. 긴 풀 ----
    def tall_grass(self):
        T, F, Z = self.T, self.F, self.Z
        targets = self.L["targets"]
        field = fbm(41, (8.0, 4.0, 2.0)) + 0.5 * np.clip(self.treef, 0, 0.6) + 0.08 * hash01(self.GX, self.GY, 9)
        guard = dilate((T == "D"), 1, True)
        for z, tg in targets.items():
            i = self.zi[z]
            lo, hi = tg["tall"]
            goal = (lo + hi) / 2.0 / 100.0
            opn = (Z == i) & (T == ".")
            cand = opn & (F != "b") & ~self.lock & ~guard
            n = int(opn.sum())
            need = int(round(goal * n))
            if need <= 0 or not cand.any():
                continue
            vals = field[cand]
            if len(vals) <= need:
                T[cand] = "g"
            else:
                thr = np.partition(vals, len(vals) - need)[len(vals) - need]
                T[cand & (field >= thr)] = "g"

    # ---- 14. 거점, NPC, 작은 짐승 자리 ----
    def places(self):
        L = self.L
        T, F = self.T, self.F
        vil = self.vil
        walk = self.walk_mask()
        dist = bfs_dist(walk, self.start)
        # 문 out: 문 앞 두 칸 가운데 마을에서 더 가까운 칸
        doors = {}
        for name, d in self.doors.items():
            x, y = d["x"], d["y"]
            c = [(x + 1, y), (x, y + 1)]
            c = [p for p in c if dist[p[1], p[0]] >= 0]
            c.sort(key=lambda p: dist[p[1], p[0]])
            doors[name] = {"x": x, "y": y, "out": [c[0][0], c[0][1]]}
        self.doors = doors
        # NPC (마을): 가까운 길 칸
        taken = set()
        npc = {}

        def free_road(x, y):
            return T[y, x] == "=" and (x, y) not in taken and dist[y, x] >= 0

        for name, (mx, my) in L["village"]["npc"].items():
            p = self.nearest_tile(vil.to_tile(mx, my), free_road, 6)
            npc[name] = [p[0], p[1]]
            taken.add(p)
        for name, at in L["port"]["npc"].items():
            if isinstance(at, str) and at.startswith("dock:"):
                p = self.dock[int(at[5:]) * 2]
            else:
                p = self.nearest_tile(pic2tile(*at), free_road, 6)
            npc[name] = [p[0], p[1]]
            taken.add(p)
        self.npc = npc
        if T[self.start[1], self.start[0]] != "=":
            raise SystemExit("시작 칸이 광장이 아닙니다")
        # 작은 짐승 자리: 마을 지역의 풀밭, NPC 옆과 광장은 피한다
        crit = []
        near_npc = set()
        for (x, y) in taken:
            for dx in range(-2, 3):
                for dy in range(-2, 3):
                    near_npc.add((x + dx, y + dy))

        def crit_ok(x, y):
            return T[y, x] == "." and self.vzone[y, x] and dist[y, x] >= 0 and (x, y) not in near_npc and (x, y) not in crit

        for (mx, my) in L["village"]["crit"]:
            p = self.nearest_tile(vil.to_tile(mx, my), crit_ok, 6)
            if p:
                crit.append(p)
        self.crit = [[x, y] for x, y in crit]
        # 거점
        hubs = {}
        for hid, h in L["hubs"].items():
            sp = h.get("special")
            if sp == "start":
                p = self.start
            elif sp and sp.startswith("vil:"):
                bx, by = self.named[sp]
                p = (bx, by)
            elif sp and sp.startswith("door:"):
                d = doors[sp[5:]]
                p = (d["x"], d["y"])
            elif sp == "dock":
                p = self.dock_end
            else:
                want = h.get("on")
                q = pic2tile(*h["at"])
                if want == "B":
                    p = self.nearest_tile(q, lambda x, y: T[y, x] == "=" and F[y, x] == "B" and dist[y, x] >= 0, 8)
                else:
                    p = self.nearest_tile(q, lambda x, y: T[y, x] == "=" and dist[y, x] >= 0, 5)
                    if p is None:
                        p = self.nearest_tile(q, lambda x, y: walk[y, x] and dist[y, x] >= 0, 10)
                if p is None:
                    raise SystemExit("거점 자리를 찾지 못했습니다: " + hid)
            hubs[hid] = {"x": int(p[0]), "y": int(p[1]), "n": h["n"]}
        self.hubs = hubs

    # ---- 15. 마지막 맞춤 ----
    def finalize(self):
        T, F = self.T, self.F
        # 물은 물 바닥, 걷는 칸은 물 바닥이 아니게
        wt = T == "w"
        bad = wt & ~np.isin(F, ["s", "w", "l"])
        F[bad] = "w"
        walk = self.walk_mask()
        bad = walk & np.isin(F, ["s", "w", "l"])
        if bad.any():
            self.note("걷는 칸의 물 바닥 %d칸을 바위 바닥으로 고쳤습니다" % int(bad.sum()))
            F[bad] = "r"
        # 물 아닌 막힌 칸의 물 바닥도 정리
        bad = ~wt & np.isin(F, ["s", "w", "l"])
        F[bad] = "r"
        # 나무 밑 바닥은 둘레 땅을 따른다 (마른 들/화산의 나무 밑에 풀 조각이 남지 않게)
        zi = self.zi
        base_ok = (T == ".") | (T == "g")
        Ff = nearest_fill(base_ok & np.isin(F, ["g", "d", "v", "b", "j", "r"]), F)
        for zn, fl in (("dry", "d"), ("volcano", "v")):
            m = (self.Z == zi[zn]) & (T == "T") & (F == "g") & (Ff == fl)
            F[m] = fl
        self.zone_water()

    # ---- 전체 ----
    def build(self):
        print("1) 그림 색 분류, 바탕 지형")
        self.base()
        print("2) 강 보강")
        self.rivers()
        print("3) 지역")
        self.make_zones()
        print("4) 바닥과 나무")
        self.floors_and_trees()
        print("5) 마을")
        self.village()
        self.outskirts()
        print("6) 해안 마을")
        self.port()
        print("7) 동굴 문, 길")
        self.door_sites()
        self.roads()
        self.door_stamp()
        print("8) 장애물 비율")
        self.tune_obstacles()
        print("9) 이어짐")
        self.connectivity()
        self.tune_obstacles()
        self.connectivity()
        print("10) 긴 풀")
        self.tall_grass()
        print("11) 거점")
        self.finalize()
        self.places()

    # ------------------------------------------------------------------------------------------
    # 쓰기
    # ------------------------------------------------------------------------------------------
    def to_js(self):
        rowsT = [rle("".join(self.T[y])) for y in range(H)]
        rowsF = [rle("".join(self.F[y])) for y in range(H)]
        zch = np.array([chr(97 + i) for i in range(len(self.zones))])
        rowsZ = [rle("".join(zch[self.Z[y]])) for y in range(H)]

        def arr(rows):
            return "[\n" + ",\n".join('"%s"' % r for r in rows) + "]"

        def kv(d, fn):
            return "{" + ",".join("%s:%s" % (k, fn(v)) for k, v in d.items()) + "}"
        hubs = kv(self.hubs, lambda h: '{x:%d,y:%d,n:%s}' % (h["x"], h["y"], json.dumps(h["n"], ensure_ascii=False)))
        doors = kv(self.doors, lambda d: "{x:%d,y:%d,out:[%d,%d]}" % (d["x"], d["y"], d["out"][0], d["out"][1]))
        npc = kv(self.npc, lambda p: "[%d,%d]" % (p[0], p[1]))
        crit = "[" + ",".join("[%d,%d]" % (x, y) for x, y in self.crit) + "]"
        s = "// 돌바람 부족 대륙 필드. game/src/world/make_world.py 가 만든 파일 - 손으로 고치지 말 것.\n"
        s += "window.WORLD={v:1,w:%d,h:%d,K:%s,ox:%d,oy:%d,pic:[%d,%d],\n" % (W, H, K, OX, OY, PW, PH)
        s += " T:" + arr(rowsT) + ",\n"
        s += " F:" + arr(rowsF) + ",\n"
        s += " Z:" + arr(rowsZ) + ",\n"
        s += " zones:" + json.dumps(self.zones, separators=(",", ":")) + ",\n"
        s += " hubs:" + hubs + ",\n"
        s += " doors:" + doors + ",\n"
        s += " npc:" + npc + ",\n"
        s += " crit:" + crit + ",\n"
        s += " start:[%d,%d]\n};\n" % (self.start[0], self.start[1])
        return s


# ----------------------------------------------------------------------------------------------
# 미리보기
# ----------------------------------------------------------------------------------------------
FLOOR_COL = {
    "s": (36, 110, 200), "b": (240, 224, 170), "g": (150, 205, 70), "j": (58, 132, 62), "v": (170, 100, 70),
    "d": (225, 180, 80), "r": (165, 163, 165), "w": (70, 160, 240), "l": (255, 120, 20), "p": (222, 176, 110),
    "P": (196, 196, 208), "n": (247, 222, 160), "B": (150, 96, 44),
}
TYPE_COL = {
    "T": (22, 96, 36), "c": (92, 88, 100), "g": (96, 172, 52), "H": (200, 60, 60), "h": (220, 110, 50), "K": (170, 30, 120),
    "m": (60, 190, 200), "S": (240, 150, 40), "M": (250, 250, 250), "F": (120, 72, 30), "l": (120, 120, 130),
    "J": (190, 80, 60), "p": (240, 110, 170), "W": (40, 90, 200), "O": (90, 90, 110), "o": (255, 200, 40),
    "D": (0, 0, 0), "x": (150, 120, 120),
}
ZONE_COL = [(245, 215, 110), (140, 200, 80), (80, 170, 230), (120, 210, 170), (240, 190, 150), (250, 140, 90),
            (40, 120, 60), (170, 170, 180), (190, 80, 60), (220, 170, 60)]


def tile_colors(wd, roads_bright=True):
    T, F = wd.T, wd.F
    col = np.zeros((H, W, 3), np.uint8)
    for ch, c in FLOOR_COL.items():
        col[F == ch] = c
    for ch, c in TYPE_COL.items():
        col[T == ch] = c
    col[(T == "c") & (F == "v")] = (96, 52, 52)
    col[(T == "T") & (F == "j")] = (8, 62, 28)
    col[(T == "T") & (F == "v")] = (130, 70, 56)
    col[(T == "T") & (F == "r")] = (118, 122, 112)
    col[(T == "T") & (F == "d")] = (96, 112, 40)
    col[(T == "T") & (F == "b")] = (40, 130, 70)
    col[(T == "g") & (F == "j")] = (40, 108, 52)
    col[(T == "g") & (F == "d")] = (190, 160, 60)
    if roads_bright:
        col[(T == "=") & (F == "p")] = (255, 236, 190)
    return col


def render_pic_space(col, scale=1.0, box=None):
    """타일 색 배열을 그림 좌표계로 그린다 (각 화소가 속한 마름모의 색)"""
    x0, y0, x1, y1 = box or (0, 0, PW, PH)
    ww, hh = int(round((x1 - x0) * scale)), int(round((y1 - y0) * scale))
    py, px = np.mgrid[0:hh, 0:ww]
    u = x0 + (px + 0.5) / scale
    v = y0 + (py + 0.5) / scale
    gx, gy = pic2grid(u, v)
    gx = np.rint(gx).astype(int)
    gy = np.rint(gy).astype(int)
    ok = (gx >= 0) & (gx < W) & (gy >= 0) & (gy < H)
    out = col[np.clip(gy, 0, H - 1), np.clip(gx, 0, W - 1)].copy()
    out[~ok] = 0
    return Image.fromarray(out)


def draw_label(d, xy, text, fill=(255, 255, 255), bg=(0, 0, 0)):
    x, y = xy
    try:
        w = int(d.textlength(text))
    except Exception:
        w = 6 * len(text)
    d.rectangle([x - 1, y - 1, x + w + 1, y + 11], fill=bg)
    d.text((x, y), text, fill=fill)


def render_detail(wd, x0s, y0s, ws, hs, bg=None, bg_alpha=0.0, npc=None, labels=True):
    """화면 좌표 (x0s,y0s) 부터 ws x hs 영역을 실제 크기(64x32 마름모)로 그린다"""
    T, F = wd.T, wd.F
    col = tile_colors(wd, roads_bright=False)
    im = Image.new("RGB", (ws, hs), (20, 30, 50))
    d = ImageDraw.Draw(im)
    npc = npc or {}
    npc_at = {tuple(v): k for k, v in npc.items()}
    for s in range(0, 2 * (W + H)):
        for gx in range(max(0, s - H + 1), min(W, s + 1)):
            gy = s - gx
            cx = 32.0 * ((gx - OX) - (gy - OY)) - x0s
            cy = 16.0 * ((gx - OX) + (gy - OY)) - y0s
            if cx < -40 or cy < -24 or cx > ws + 40 or cy > hs + 24:
                continue
            f = F[gy, gx]
            t = T[gy, gx]
            base = FLOOR_COL[f]
            d.polygon([(cx, cy - 16), (cx + 32, cy), (cx, cy + 16), (cx - 32, cy)], fill=base, outline=tuple(int(c * 0.86) for c in base))
            if t not in ".=w":
                c = tuple(col[gy, gx])
                d.polygon([(cx, cy - 10), (cx + 20, cy), (cx, cy + 10), (cx - 20, cy)], fill=c)
            if labels and t not in ".w":
                if t == "=" and (gx, gy) not in npc_at:
                    continue
                tc = (255, 255, 255) if int(col[gy, gx].astype(int).sum()) < 420 else (0, 0, 0)
                d.text((cx - 3, cy - 6), t, fill=tc)
    for (gx, gy), name in npc_at.items():
        cx = 32.0 * ((gx - OX) - (gy - OY)) - x0s
        cy = 16.0 * ((gx - OX) + (gy - OY)) - y0s
        d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], outline=(255, 0, 0), width=3)
        draw_label(d, (cx + 10, cy - 14), name, (255, 255, 0), (120, 0, 0))
    return im


def previews(wd, outdir, report):
    os.makedirs(outdir, exist_ok=True)
    col = tile_colors(wd)
    big = render_pic_space(col, 3.0)
    screen = big.resize((PW, PH), Image.LANCZOS)
    screen.save(os.path.join(outdir, "screen.png"))
    pic = wd.pic
    blend = Image.blend(pic, screen, 0.5)
    # 지역
    zc = np.array(ZONE_COL, np.uint8)[wd.Z]
    zc[wd.T == "w"] = (zc[wd.T == "w"] * 0.35 + np.array([30, 60, 110]) * 0.65).astype(np.uint8)
    zc[(wd.T == "=")] = (255, 255, 255)
    zc[(wd.T == "T") | (wd.T == "c")] = (zc[(wd.T == "T") | (wd.T == "c")] * 0.7).astype(np.uint8)
    zim = render_pic_space(zc, 3.0).resize((PW, PH), Image.LANCZOS)
    comp = Image.new("RGB", (PW * 2, PH * 2))
    comp.paste(pic, (0, 0))
    comp.paste(screen, (PW, 0))
    comp.paste(blend, (0, PH))
    comp.paste(Image.blend(pic, zim, 0.6), (PW, PH))
    comp.save(os.path.join(outdir, "compare.png"))

    # zones.png (2배 크기에 이름표)
    S = 2
    zbig = render_pic_space(zc, 3.0).resize((PW * S, PH * S), Image.LANCZOS)
    d = ImageDraw.Draw(zbig)

    def at(x, y):
        u, v = grid2pic(x, y)
        return u * S, v * S
    for z, i in wd.zi.items():
        m = (wd.Z == i) & (wd.T != "w")
        if m.any():
            ys, xs = np.nonzero(m)
            x, y = at(xs.mean(), ys.mean())
            draw_label(d, (x - 20, y - 6), "ZONE " + z, (0, 0, 0), tuple(ZONE_COL[i]))
    for hid, h in wd.hubs.items():
        x, y = at(h["x"], h["y"])
        d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=(255, 255, 0), outline=(0, 0, 0))
        draw_label(d, (x + 7, y - 6), hid, (255, 255, 0))
    for did, dd in wd.doors.items():
        x, y = at(dd["x"], dd["y"])
        d.rectangle([x - 5, y - 5, x + 5, y + 5], fill=(0, 0, 0), outline=(255, 255, 255))
        draw_label(d, (x + 7, y + 6), "door:" + did, (255, 255, 255), (60, 0, 90))
    for nid, p in wd.npc.items():
        x, y = at(p[0], p[1])
        d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(255, 0, 0))
        if nid.startswith("port"):
            draw_label(d, (x + 5, y - 12), nid, (255, 200, 200), (90, 0, 0))
    for b in report.get("bridges", []):
        x, y = at(b["x"], b["y"])
        d.rectangle([x - 4, y - 4, x + 4, y + 4], outline=(0, 255, 255), width=2)
        draw_label(d, (x - 30, y + 8), "bridge:" + b["id"], (0, 255, 255))
    zbig.save(os.path.join(outdir, "zones.png"))

    # village.png: 왼쪽 타일(이름표), 오른쪽 마을 그림
    vil = wd.vil
    pad = 96
    ws, hs = int(vil.sw) + 2 * pad, int(vil.sh) + 2 * pad
    vnpc = {k: v for k, v in wd.npc.items() if not k.startswith("port")}
    left = render_detail(wd, vil.x0 - pad, vil.y0 - pad, ws, hs, npc=vnpc)
    dl = ImageDraw.Draw(left)
    dl.rectangle([pad, pad, pad + vil.sw, pad + vil.sh], outline=(255, 0, 0), width=2)
    for (x, y) in wd.crit:
        sx, sy = vil.screen_of(x, y)
        dl.ellipse([sx - (vil.x0 - pad) - 6, sy - (vil.y0 - pad) - 6, sx - (vil.x0 - pad) + 6, sy - (vil.y0 - pad) + 6], outline=(0, 120, 255), width=3)
    sx, sy = vil.screen_of(*wd.start)
    dl.rectangle([sx - (vil.x0 - pad) - 8, sy - (vil.y0 - pad) - 8, sx - (vil.x0 - pad) + 8, sy - (vil.y0 - pad) + 8], outline=(255, 0, 255), width=3)
    right = Image.new("RGB", (ws, hs), (20, 30, 50))
    vsmall = wd.vpic.resize((int(vil.sw), int(vil.sh)), Image.LANCZOS)
    right.paste(vsmall, (pad, pad))
    # 그림 위에도 물체 글자와 스프라이트 크기 상자를 찍어 자리 확인
    dr = ImageDraw.Draw(right)
    sizes = {"K": (300, 195), "H": (210, 136), "h": (210, 136), "m": (150, 112), "S": (120, 86), "M": (165, 125),
             "W": (95, 85), "O": (55, 110), "o": (34, 80), "p": (46, 46), "J": (42, 42)}
    ys, xs = np.nonzero(np.isin(wd.T, list("KHhmSMWOopJ")) & wd.vzone)
    for y, x in zip(ys.tolist(), xs.tolist()):
        t = wd.T[y, x]
        sx, sy = vil.screen_of(x, y)
        px_, py_ = sx - (vil.x0 - pad), sy - (vil.y0 - pad)
        w_, h_ = sizes[t]
        dr.rectangle([px_ - w_ / 2, py_ + 12 - h_, px_ + w_ / 2, py_ + 12], outline=(255, 0, 0))
        draw_label(dr, (px_ - 3, py_ - 6), t, (255, 255, 0))
    both = Image.new("RGB", (ws * 2, hs))
    both.paste(left, (0, 0))
    both.paste(right, (ws, 0))
    both.save(os.path.join(outdir, "village.png"))

    # port.png
    px0, py0 = 1130 * K, 470 * K
    pnpc = {k: v for k, v in wd.npc.items() if k.startswith("port")}
    pim = render_detail(wd, px0, py0, int(260 * K), int(180 * K), npc=pnpc)
    ref = pic.crop((1130, 470, 1390, 650)).resize((int(260 * K), int(180 * K)), Image.LANCZOS)
    both = Image.new("RGB", (pim.size[0] * 2, pim.size[1]))
    both.paste(pim, (0, 0))
    both.paste(ref, (pim.size[0], 0))
    both.save(os.path.join(outdir, "port.png"))


# ----------------------------------------------------------------------------------------------
# 보고서
# ----------------------------------------------------------------------------------------------
def make_report(wd):
    T, F = wd.T, wd.F
    walk = wd.walk_mask()
    dist = bfs_dist(walk, wd.start)
    rep = {"size": [W, H], "start": list(wd.start)}
    rep["zones"] = wd.zone_stats()
    rep["zone_names"] = wd.L["zone_names"]
    rep["targets"] = wd.L["targets"]
    reach = {}
    for hid, h in wd.hubs.items():
        dd = int(dist[h["y"], h["x"]])
        u, v = grid2pic(h["x"], h["y"])
        reach["hub:" + hid] = {"x": h["x"], "y": h["y"], "reachable": dd >= 0, "steps_from_start": dd,
                               "pic_pct": [round(100 * u / PW, 1), round(100 * v / PH, 1)],
                               "zone": wd.zones[wd.Z[h["y"], h["x"]]], "tile": str(T[h["y"], h["x"]]) + str(F[h["y"], h["x"]])}
    for did, d in wd.doors.items():
        dd = int(dist[d["y"], d["x"]])
        reach["door:" + did] = {"x": d["x"], "y": d["y"], "out": d["out"], "reachable": dd >= 0, "steps_from_start": dd,
                                "zone": wd.zones[wd.Z[d["y"], d["x"]]]}
    for nid, p in wd.npc.items():
        dd = int(dist[p[1], p[0]])
        reach["npc:" + nid] = {"x": p[0], "y": p[1], "reachable": dd >= 0, "steps_from_start": dd,
                               "zone": wd.zones[wd.Z[p[1], p[0]]], "tile": str(T[p[1], p[0]]) + str(F[p[1], p[0]])}
    for i, p in enumerate(wd.crit):
        dd = int(dist[p[1], p[0]])
        reach["crit:%d" % i] = {"x": p[0], "y": p[1], "reachable": dd >= 0, "steps_from_start": dd}
    rep["reach"] = reach
    rep["all_reachable"] = all(v["reachable"] for v in reach.values())
    # 다리
    b = (T == "=") & (F == "B")
    lab, sizes = label(b, eight=True)
    dockset = set(getattr(wd, "dock", []))
    bridges = []
    for i, n in enumerate(sizes):
        if not i:
            continue
        ys, xs = np.nonzero(lab == i)
        cx, cy = float(xs.mean()), float(ys.mean())
        u, v = grid2pic(cx, cy)
        if any((int(x), int(y)) in dockset for x, y in zip(xs, ys)):
            bid, name = "dock", "나루터 부두"
        else:
            best = min(wd.crossings, key=lambda c: (c[2] - cx) ** 2 + (c[3] - cy) ** 2)
            bid, name = best[0], best[1]
        bridges.append({"id": bid, "n": name, "x": int(round(cx)), "y": int(round(cy)), "tiles": int(n),
                        "pic_pct": [round(100 * u / PW, 1), round(100 * v / PH, 1)]})
    rep["bridges"] = bridges
    # 강이 끊기지 않았는지: 다리(부두 제외)를 모두 빼면 강 건너 거점에는 닿지 못해야 한다
    nob = walk & ~b
    d1 = bfs_dist(nob, wd.start)
    chk = {}
    for hid in wd.L.get("barrier_check", []):
        h = wd.hubs[hid]
        near = [(h["x"] + dx, h["y"] + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1)]
        chk[hid] = not any(d1[y, x] >= 0 for x, y in near)
    rep["river_barrier"] = {"unreachable_without_bridges": chk, "ok": all(chk.values())}
    # 막힌 주머니 (남은 것)
    un = walk & (dist < 0)
    lab, sizes = label(un, eight=False)
    left = []
    for i, n in enumerate(sizes):
        if i:
            ys, xs = np.nonzero(lab == i)
            left.append({"tiles": int(n), "x": int(xs[0]), "y": int(ys[0])})
    rep["pockets_left"] = left
    rep["pockets_filled"] = {"count": len(wd.pockets), "tiles": int(sum(p["tiles"] for p in wd.pockets)),
                             "largest": sorted(wd.pockets, key=lambda p: -p["tiles"])[:12]}
    rep["passages_cut"] = wd.carved
    rep["walkable_tiles"] = int(walk.sum())
    rep["reachable_tiles"] = int((dist >= 0).sum())
    rep["land_tiles"] = int((T != "w").sum())
    rep["road_tiles"] = int((T == "=").sum())
    rep["out_pens"] = wd.out_pens
    rep["roads"] = [{"id": rid, "blocks": len(p)} for rid, p in wd.road_paths]
    rep["notes"] = wd.notes
    counts = {}
    for ch in T_LEGEND:
        counts[ch] = int((T == ch).sum())
    rep["type_counts"] = counts
    return rep


def main():
    ap = argparse.ArgumentParser(description="돌바람 부족 대륙 필드 생성기")
    ap.add_argument("--pic", default=os.path.join(HERE, "world_map.png"))
    ap.add_argument("--village", default=os.path.join(HERE, "village.png"))
    ap.add_argument("--layout", default=os.path.join(HERE, "layout.json"))
    ap.add_argument("--out", default=os.path.normpath(os.path.join(HERE, "..", "..", "..")))
    ap.add_argument("--preview", default=None)
    ap.add_argument("--no-preview", action="store_true")
    a = ap.parse_args()
    out = os.path.abspath(a.out)
    prev = os.path.abspath(a.preview) if a.preview else os.path.normpath(os.path.join(out, "..", "preview"))
    with open(a.layout, encoding="utf-8") as fh:
        layout = json.load(fh)
    wd = World(a.pic, a.village, layout)
    wd.build()
    rep = make_report(wd)
    os.makedirs(os.path.join(out, "data"), exist_ok=True)
    os.makedirs(os.path.join(out, "assets", "maps"), exist_ok=True)
    with open(os.path.join(out, "data", "world.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write(wd.to_js())
    wd.pic.convert("RGB").save(os.path.join(out, "assets", "maps", "world.jpg"), quality=88)  # 원본 크기 그대로 (지도 창과 작은 지도에 쓴다)
    os.makedirs(prev, exist_ok=True)
    with open(os.path.join(prev, "report.json"), "w", encoding="utf-8", newline="\n") as fh:
        json.dump(rep, fh, ensure_ascii=False, indent=1)
    if not a.no_preview:
        previews(wd, prev, rep)
    print("끝. world.js %d바이트, 걷는 칸 %d, 길 %d칸, 모두 도달: %s, 강 막힘: %s" % (
        os.path.getsize(os.path.join(out, "data", "world.js")), rep["walkable_tiles"], rep["road_tiles"], rep["all_reachable"],
        rep["river_barrier"]))
    for z, s in rep["zones"].items():
        if s.get("land"):
            print("  %-9s 땅 %5d  걷기 %4.1f%%  장애물 %4.1f%%  절벽띠 %4.1f%%  긴풀 %4.1f%%" % (
                z, s["land"], s["walkable_pct"], s["obstacle_pct"], s["cliff_band_pct"], s["tall_grass_pct"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
