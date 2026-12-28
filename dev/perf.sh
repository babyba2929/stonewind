#!/bin/bash
# 걷기 속도를 올라가 있는 판과 견준다 (3분쯤). 숫자는 코어 하나를 100 으로 본 브라우저 전체의 부담. 낮을수록 가볍다. 차이가 3 안이면 같은 것으로 본다
D="$(cd "$(dirname "$0")" && pwd)"; R="$(dirname "$D")"; L=/tmp/sw_live; rm -rf $L; mkdir -p $L; git -C "$R" fetch -q origin +main:refs/remotes/origin/main; git -C "$R" archive origin/main . ':!dev' | tar -x -C $L
python3 "$D/serve.py" 8790 & A=$!; python3 "$D/serve.py" 8792 $L & B=$!; trap 'kill $A $B; rm -rf '$L EXIT; sleep 1
echo "== 올라가 있는 판"; U=http://localhost:8792/ timeout 250 node "$D/tests/perf_cpu.js" | grep -v "새 그림판"
echo "== 지금 고친 판"; U=http://localhost:8790/ timeout 250 node "$D/tests/perf_cpu.js" | grep -v "새 그림판"
