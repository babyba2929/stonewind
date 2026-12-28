#!/bin/bash
# 검사 하나를 돌린다: bash dev/test.sh s156_life [저장.json]   (RAIN=1 이면 비, VW·VH·DPR 로 화면 크기)
# 화면은 /tmp/sw/ 에 남는다
D="$(cd "$(dirname "$0")" && pwd)"; mkdir -p /tmp/sw; [ -f "$D/index.html" ] || bash "$D/build.sh" || exit 1
if ! curl -s -o /dev/null http://localhost:8790/version.txt; then python3 "$D/serve.py" 8790 & P=$!; trap 'kill $P' EXIT; sleep 1; fi
f="$1"; [ -f "$f" ] || f="$D/tests/${1%.js}.js"; [ -n "$RAIN" ] && t=t34r || t=t34
timeout "${LIMIT:-280}" node "$D/tools/$t.js" "$f" $2
