"""2026-12-24 마을 환경: 가운데 광장과 길을 넓히고, 풀은 바깥으로 갈수록 늘어나게, 시장과 화분을 조금 더한다.
쓰는 법: python3 apply13_env.py <고치기 전 index.html> <고친 뒤 index.html>   (apply12_battle.py 다음 단계)
새 그림은 쓰지 않는다. 원래 있던 바닥(길 = 밝은 모래)과 물건(노점, 항아리)만 다시 놓는다.
길과 광장은 지나갈 수 있는 칸이라 충돌은 그대로이고, 새로 막힌 칸은 세 곳(노점 16,5 / 항아리 5,2 / 항아리 16,9)이다.
예전 저장이 그 칸에 서 있으면 열 때 가장 가까운 빈 칸으로 옮긴다 (fixPos).
NPC 자리, 출구(19,7), 집과 석상과 울타리 자리는 바꾸지 않았다."""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


OLD = ['####################', '#......~~~.........#', '#..H...~~~....H....#', '#.........=.....J..#', '#.....M...=........#', '#.........=...S....#', '#.........=........#',
       '#===================', '#.........=........#', '#..H......=...H....#', '#.........=........#', '#.....J...=.....S..#', '#..FFFF......FFFF..#', '####################']
NEW = ['####################', '#......~~~.........#', '#..H.J.~~~....H....#', '#.........==....J..#', '#.....M...==.......#', '#.......======S.S..#', '#.......======.....#',
       '#===================', '#==================#', '#..H....======H.J..#', '#.........==.......#', '#.....J...==....S..#', '#..FFFF......FFFF..#', '####################']
assert all(len(r) == 20 for r in NEW) and len(NEW) == 14
# 바뀐 칸은 빈 땅이 길로, 또는 빈 땅이 노점과 항아리로 바뀐 것뿐이어야 한다
for y in range(14):
    for x in range(20):
        a, b = OLD[y][x], NEW[y][x]
        assert a == b or (a == '.' and b in '=SJ'), (x, y, a, b)
q = lambda L: 'const VIL=[' + ','.join('"%s"' % r for r in L) + '];'
rep(q(OLD), q(NEW))
# 풀: 광장 가운데에는 없고 가장자리로 갈수록 많아진다
rep("village:{n:'돌바람 마을',m:parse(VIL),gr:'#dcbb7c',gr2:'#86b54e',mix:.5,",
    "village:{n:'돌바람 마을',m:parse(VIL),gr:'#dcbb7c',gr2:'#86b54e',mix:.5,mixAt:(x,y)=>{const d=Math.max(Math.abs(x-9.5)/9.5,Math.abs(y-6.5)/6.5);return d<.5?9:1.25-d},")
rep("const gsel=(M,x,y)=>hash(x>>1,y>>1)*.6+hash(x+40,y+7)*.4>M.mix;", "const gsel=(M,x,y)=>hash(x>>1,y>>1)*.6+hash(x+40,y+7)*.4>(M.mixAt?M.mixAt(x,y):M.mix);")
# 지도가 바뀌어 서 있던 칸이 막혔으면 가장 가까운 빈 칸으로
rep("function boot(){fixPets();fixHunt();encApply();",
    "// 저장된 자리가 지나갈 수 없는 칸이면 (지도가 바뀐 뒤 예전 저장을 열었을 때) 가장 가까운 빈 칸으로 옮긴다\n"
    "function fixPos(){const M=MAPS[S.map],ok=(x,y)=>{const t=M.m[y]?.[x];return t===0||t===2||t===4};if(ok(S.x,S.y))return;for(let r=1;r<30;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))==r&&ok(S.x+dx,S.y+dy)){S.x=S.fx=S.x+dx;S.y=S.fy=S.y+dy;return}}\n"
    "function boot(){fixPets();fixHunt();fixPos();encApply();")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
