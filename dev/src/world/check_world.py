#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
돌바람 부족 - 대륙 필드 데이터 검사 (check_world.py)
====================================================

game/data/world.js (window.WORLD) 를 읽어 엔진과 맺은 약속을 지키는지 확인한다.
하나라도 어긋나면 무엇이 틀렸는지 적고 종료 코드 1 로 끝난다.

쓰는 법
  python3 game/src/world/check_world.py                 (기본: 이 파일에서 두 단계 위의 data/world.js)
  python3 game/src/world/check_world.py <world.js 경로>
  python3 game/src/world/check_world.py <world.js 경로> --no-node   (node 교차 확인 생략)

검사 항목
  1. 머리값: v, w, h, K, ox, oy, pic, zones
  2. T / F / Z 층: 256줄, 엔진과 같은 식으로 풀었을 때 줄마다 256글자, 범례 글자만
  3. T 와 F 의 짝: 물(w)은 물 바닥(s,w,l), 걷는 칸(. g = D)은 물 바닥이 아님, 판자 바닥(B)은 길(=)
  4. 거점 / 문 / NPC / 작은 짐승 자리 / 시작 칸이 걷는 칸 위에 있는지
  5. 시작 칸에서 4방향 걸음으로 모든 걷는 칸에 닿는지 (막힌 주머니 0)
  6. 문마다 바로 옆(4방향)에 걷는 out 칸이 있는지, 문이 바위에 박혀 있는지
  7. 가장자리 칸은 모두 바다인지, 지역이 한 덩어리인지 (지역은 알림만)
  8. node 가 있으면 실제 자바스크립트로 읽은 결과와 같은지 (파일이 올바른 JS 인지)
"""
import json
import os
import re
import shutil
import subprocess
import sys
from collections import deque

HERE = os.path.dirname(os.path.abspath(__file__))

T_LEGEND = {".": 0, "T": 1, "g": 2, "w": 3, "=": 4, "H": 5, "c": 6, "F": 7, "J": 8, "M": 9, "S": 10, "h": 11, "m": 12,
            "p": 13, "W": 14, "O": 15, "o": 16, "l": 17, "K": 18, "D": 19, "x": 22}
F_LEGEND = set("sbgjvdrwlpPnB")
WALK = set(".g=D")          # 엔진 코드 0, 2, 4, 19
WATER_FLOOR = set("swl")
ZONES = ["village", "grass", "lake", "south", "coast", "port", "jungle", "highland", "volcano", "dry"]
HUBS = ["start", "gate_e", "gate_n", "gate_w", "cross", "lake", "port", "dock", "southtip", "volcave", "falls", "highland",
        "windcave_w", "windcave_e", "bridge", "jungle", "dry", "drycave"]
DOORS = ["volcave", "drycave", "windcave_w", "windcave_e"]
NPCS = ["elder", "shop", "healer", "stall", "hunter", "kid", "guard", "trainer", "port_shop", "port_healer", "port_fisher"]
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))


def parse_js(text):
    """window.WORLD={...}; 를 파이썬 값으로 (JS 객체 글자를 JSON 으로 바꿔 읽는다)"""
    text = re.sub(r"^\s*//[^\n]*\n", "", text, flags=re.M)
    i = text.index("window.WORLD")
    i = text.index("{", i)
    j = text.rindex("}")
    body = text[i:j + 1]
    parts = re.split(r'("(?:[^"\\]|\\.)*")', body)      # 문자열 밖에서만 열쇠에 따옴표를 붙인다
    for k in range(0, len(parts), 2):
        parts[k] = re.sub(r'([{,]\s*)([A-Za-z_$][A-Za-z0-9_$]*)\s*:', r'\1"\2":', parts[k])
    return json.loads("".join(parts))


def eval_node(path):
    node = shutil.which("node")
    if not node:
        return None
    code = "var window={};require('vm').runInThisContext(require('fs').readFileSync(process.argv[1],'utf8'));" \
           "process.stdout.write(JSON.stringify(window.WORLD));"
    r = subprocess.run([node, "-e", code, path], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError("node 가 world.js 를 읽지 못했습니다: " + r.stderr.strip()[:300])
    return json.loads(r.stdout)


def decode(row):
    """엔진과 같은 풀기: row.replace(/(\\D)(\\d+)/g,(m,c,n)=>c.repeat(+n))"""
    return re.sub(r"(\D)(\d+)", lambda m: m.group(1) * int(m.group(2)), row)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    use_node = "--no-node" not in sys.argv
    path = args[0] if args else os.path.normpath(os.path.join(HERE, "..", "..", "data", "world.js"))
    errors = []
    warns = []

    def err(msg):
        errors.append(msg)

    def need(cond, msg):
        if not cond:
            errors.append(msg)
        return cond

    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    try:
        WD = parse_js(text)
    except Exception as e:           # noqa
        print("실패: world.js 를 읽지 못했습니다:", e)
        return 1
    if use_node:
        try:
            nd = eval_node(path)
            if nd is None:
                warns.append("node 가 없어 자바스크립트 교차 확인을 건너뜀")
            else:
                need(nd == WD, "node 로 읽은 값과 파이썬으로 읽은 값이 다릅니다 (JS 문법 확인)")
        except Exception as e:       # noqa
            err(str(e))

    # 1. 머리값
    need(WD.get("v") == 1, "v 는 1 이어야 합니다")
    need(WD.get("w") == 256 and WD.get("h") == 256, "w, h 는 256 이어야 합니다")
    need(WD.get("K") == 4.5 and WD.get("ox") == 3 and WD.get("oy") == 121, "K=4.5, ox=3, oy=121 이어야 합니다")
    need(WD.get("pic") == [1672, 941], "pic 는 [1672,941] 이어야 합니다")
    need(WD.get("zones") == ZONES, "zones 배열이 약속과 다릅니다")
    W = H = 256

    # 2. 층
    layers = {}
    for key, legend in (("T", set(T_LEGEND)), ("F", F_LEGEND), ("Z", set(chr(97 + i) for i in range(len(ZONES))))):
        rows = WD.get(key)
        if not need(isinstance(rows, list) and len(rows) == H, "%s 는 %d줄이어야 합니다" % (key, H)):
            continue
        grid = []
        ok = True
        for y, row in enumerate(rows):
            if not isinstance(row, str) or not row or row[0].isdigit():
                err("%s[%d] 줄 모양이 틀렸습니다" % (key, y))
                ok = False
                break
            d = decode(row)
            if len(d) != W:
                err("%s[%d] 을 풀면 %d글자입니다 (256 이어야 함)" % (key, y, len(d)))
                ok = False
                break
            bad = set(d) - legend
            if bad:
                err("%s[%d] 에 범례에 없는 글자: %s" % (key, y, "".join(sorted(bad))))
                ok = False
                break
            grid.append(d)
        if ok:
            layers[key] = grid
    if len(layers) < 3:
        return report(path, errors, warns, None)
    T, F, Z = layers["T"], layers["F"], layers["Z"]

    def walk(x, y):
        return 0 <= x < W and 0 <= y < H and T[y][x] in WALK

    # 3. T/F 짝
    bad_wf = bad_walk = bad_plank = bad_floor = 0
    for y in range(H):
        for x in range(W):
            t, f = T[y][x], F[y][x]
            if t == "w" and f not in WATER_FLOOR:
                bad_wf += 1
            if t in WALK and f in WATER_FLOOR:
                bad_walk += 1
            if f == "B" and t != "=":
                bad_plank += 1
            if f in WATER_FLOOR and t != "w":
                bad_floor += 1
    need(bad_wf == 0, "물 칸(w)인데 바닥이 s/w/l 이 아닌 칸: %d" % bad_wf)
    need(bad_walk == 0, "걷는 칸인데 바닥이 바다/민물/용암인 칸: %d" % bad_walk)
    need(bad_plank == 0, "판자 바닥(B)인데 길(=)이 아닌 칸: %d" % bad_plank)
    need(bad_floor == 0, "물 바닥인데 물 칸이 아닌 칸: %d" % bad_floor)

    # 가장자리는 바다
    edge = [T[0][x] for x in range(W)] + [T[H - 1][x] for x in range(W)] + [T[y][0] for y in range(H)] + [T[y][W - 1] for y in range(H)]
    need(all(t == "w" for t in edge), "가장자리에 바다가 아닌 칸이 있습니다")

    # 5. 도달
    start = WD.get("start")
    if not need(isinstance(start, list) and len(start) == 2 and walk(start[0], start[1]), "start 가 걷는 칸이 아닙니다"):
        return report(path, errors, warns, None)
    need(T[start[1]][start[0]] == "=", "start 는 길/광장(=) 칸이어야 합니다")
    need(Z[start[1]][start[0]] == "a", "start 는 마을 지역이어야 합니다")
    dist = [[-1] * W for _ in range(H)]
    dist[start[1]][start[0]] = 0
    q = deque([(start[0], start[1])])
    while q:
        x, y = q.popleft()
        for dx, dy in N4:
            nx, ny = x + dx, y + dy
            if walk(nx, ny) and dist[ny][nx] < 0:
                dist[ny][nx] = dist[y][x] + 1
                q.append((nx, ny))
    total = sum(1 for y in range(H) for x in range(W) if T[y][x] in WALK)
    reached = sum(1 for y in range(H) for x in range(W) if dist[y][x] >= 0)
    need(total == reached, "시작 칸에서 닿지 못하는 걷는 칸이 %d개 있습니다 (막힌 주머니)" % (total - reached))

    def on_walk(name, x, y):
        if not (isinstance(x, int) and isinstance(y, int)):
            err("%s 좌표가 정수가 아닙니다" % name)
            return False
        if not walk(x, y):
            err("%s (%s,%s) 가 걷는 칸이 아닙니다: %s" % (name, x, y, T[y][x] if 0 <= x < W and 0 <= y < H else "밖"))
            return False
        if dist[y][x] < 0:
            err("%s (%d,%d) 에 시작 칸에서 닿지 못합니다" % (name, x, y))
            return False
        return True

    # 4. 거점
    hubs = WD.get("hubs", {})
    for hid in HUBS:
        h = hubs.get(hid)
        if not need(isinstance(h, dict), "거점이 없습니다: " + hid):
            continue
        on_walk("hub " + hid, h.get("x"), h.get("y"))
        need(isinstance(h.get("n"), str) and h["n"].strip() != "", "거점 이름(n)이 비었습니다: " + hid)
    # 6. 문
    doors = WD.get("doors", {})
    dcount = sum(row.count("D") for row in T)
    need(dcount == len(DOORS), "문 칸(D)은 %d개여야 하는데 %d개입니다" % (len(DOORS), dcount))
    for did in DOORS:
        d = doors.get(did)
        if not need(isinstance(d, dict), "문이 없습니다: " + did):
            continue
        x, y = d.get("x"), d.get("y")
        if not on_walk("door " + did, x, y):
            continue
        need(T[y][x] == "D", "문 %s 칸이 D 가 아닙니다" % did)
        out = d.get("out")
        if need(isinstance(out, list) and len(out) == 2, "문 %s 의 out 이 없습니다" % did):
            ox, oy = out
            need(abs(ox - x) + abs(oy - y) == 1, "문 %s 의 out 이 바로 옆 칸이 아닙니다" % did)
            if on_walk("door %s out" % did, ox, oy):
                need(T[oy][ox] == "=", "문 %s 의 out 은 길(=) 칸이어야 합니다" % did)
        rocks = sum(1 for dx in (-1, 0, 1) for dy in (-1, 0, 1) if (dx or dy) and T[y + dy][x + dx] == "c")
        need(rocks >= 4, "문 %s 둘레의 바위(c)가 %d칸뿐입니다" % (did, rocks))
        h = hubs.get(did)
        if isinstance(h, dict):
            need(h.get("x") == x and h.get("y") == y, "거점 %s 는 문 칸과 같아야 합니다" % did)
    # NPC
    npc = WD.get("npc", {})
    seen = {}
    for nid in NPCS:
        p = npc.get(nid)
        if not need(isinstance(p, list) and len(p) == 2, "NPC 자리가 없습니다: " + nid):
            continue
        if on_walk("npc " + nid, p[0], p[1]):
            need(T[p[1]][p[0]] == "=", "NPC %s 칸은 길/광장(=)이어야 합니다" % nid)
            need(tuple(p) not in seen, "NPC %s 가 %s 와 같은 칸입니다" % (nid, seen.get(tuple(p))))
            seen[tuple(p)] = nid
            want = "f" if nid.startswith("port_") else "a"
            need(Z[p[1]][p[0]] == want, "NPC %s 의 지역이 %s 가 아닙니다" % (nid, "port" if want == "f" else "village"))
            need(tuple(p) != tuple(start), "NPC %s 가 시작 칸에 있습니다" % nid)
    # 작은 짐승 자리
    crit = WD.get("crit", [])
    need(isinstance(crit, list) and 5 <= len(crit) <= 6, "crit 는 5~6칸이어야 합니다")
    for i, p in enumerate(crit if isinstance(crit, list) else []):
        if on_walk("crit %d" % i, p[0], p[1]):
            need(Z[p[1]][p[0]] == "a", "crit %d 가 마을 지역이 아닙니다" % i)
            need(T[p[1]][p[0]] != "=", "crit %d 가 광장/길 위에 있습니다" % i)
            for nid, q2 in npc.items():
                need(max(abs(q2[0] - p[0]), abs(q2[1] - p[1])) > 1, "crit %d 가 NPC %s 바로 옆입니다" % (i, nid))

    # 7. 지역 (알림만)
    zcount = {}
    for y in range(H):
        for x in range(W):
            if T[y][x] != "w":
                zcount[Z[y][x]] = zcount.get(Z[y][x], 0) + 1
    for i, zname in enumerate(ZONES):
        ch = chr(97 + i)
        if not need(zcount.get(ch, 0) > 0, "지역 %s 에 땅이 없습니다" % zname):
            continue
        # 가장 큰 덩어리의 비율 (물 건너 2칸까지는 이어진 것으로 본다)
        seen2 = set()
        best = 0
        cells = {(x, y) for y in range(H) for x in range(W) if Z[y][x] == ch and T[y][x] != "w"}
        for c in cells:
            if c in seen2:
                continue
            n = 0
            q = deque([c])
            seen2.add(c)
            while q:
                x, y = q.popleft()
                n += 1
                for dx in range(-3, 4):
                    for dy in range(-3, 4):
                        c2 = (x + dx, y + dy)
                        if c2 in cells and c2 not in seen2:
                            seen2.add(c2)
                            q.append(c2)
            best = max(best, n)
        share = best / float(len(cells))
        if share < 0.9:
            warns.append("지역 %s 의 가장 큰 덩어리가 %.0f%% 입니다" % (zname, share * 100))

    info = {
        "walkable": total, "reachable": reached,
        "land": sum(1 for y in range(H) for x in range(W) if T[y][x] != "w"),
        "road": sum(row.count("=") for row in T),
        "zones_land": {ZONES[ord(k) - 97]: v for k, v in sorted(zcount.items())},
        "far": max(max(r) for r in dist),
    }
    return report(path, errors, warns, info)


def report(path, errors, warns, info):
    print("검사 파일:", path)
    if info:
        print("  땅 %d칸, 걷는 칸 %d칸 (닿는 칸 %d), 길 %d칸, 시작 칸에서 가장 먼 곳 %d걸음" % (
            info["land"], info["walkable"], info["reachable"], info["road"], info["far"]))
        print("  지역별 땅:", ", ".join("%s %d" % kv for kv in info["zones_land"].items()))
    for w in warns:
        print("  [알림]", w)
    if errors:
        print("실패: %d가지" % len(errors))
        for e in errors[:60]:
            print("  -", e)
        return 1
    print("통과: 약속한 형식과 이어짐을 모두 지킵니다.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
