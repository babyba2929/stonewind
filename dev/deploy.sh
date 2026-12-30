#!/bin/bash
# 다 했으면 올린다: bash dev/deploy.sh "무엇을 바꿨는지"
# 상대가 먼저 올린 것을 안 받았거나, 작업기록을 안 적었거나, 직접 넣은 18종이 바뀌었거나, 게임이 안 열리면 멈춘다
D="$(cd "$(dirname "$0")" && pwd)"; cd "$(dirname "$D")"; [ -n "$1" ] || { echo '쓰는 법: bash dev/deploy.sh "메시지"'; exit 1; }
git config core.quotepath off; ME="$(git config stonewind.me)"; stop() { echo "멈춤: $1"; git checkout -q HEAD -- index.html version.txt; git checkout -q HEAD -- files.json 2>/dev/null; exit 1; }
[ -n "$ME" ] || stop "먼저 bash dev/start.sh <번호> \"할 일\" 로 시작한다"
git fetch -q origin +main:refs/remotes/origin/main || stop "깃에 닿지 않는다"
[ -n "$(git rev-list HEAD..origin/main)" ] && [ "$(git diff --name-only HEAD origin/main)" = "작업기록.md" ] && { bash "$D/sync.sh" >/dev/null || stop "받아 합치지 못했다"; } # 상대가 시작을 알리기만 했으면 저절로 받는다
[ -z "$(git rev-list HEAD..origin/main)" ] || { git log --format='  %h %s' HEAD..origin/main; stop "상대가 먼저 올렸다. bash dev/sync.sh 로 받아 합치고, 다시 확인한 뒤 올린다"; }
git diff --name-only --diff-filter=U | grep -q . && stop "겹친 곳을 아직 고치지 않았다"
git grep -nE '^(<<<<<<<|>>>>>>>)' -- dev data 작업기록.md >/dev/null 2>&1 && stop "겹침 표시(<<<<<<<)가 남아 있다"
git diff --quiet HEAD -- 작업기록.md && stop "작업기록.md 의 「기록」 맨 위에 이번에 한 일을 적는다"
python3 "$D/tools/check.py" || stop "위의 문제를 고친다"
bash "$D/build.sh" || stop "만들기에 실패했다"
T="$(bash "$D/test.sh" s00_oldsave "$D/tests/old_save.json")"; echo "$T" | tail -1; echo "$T" | grep -q "page errors none" || { echo "$T"; stop "예전 저장으로 열면 오류가 난다"; }
python3 "$D/tools/pages.py" || stop "옮기지 못했다"
python3 "$D/tools/log.py" done "$ME"; git add -A; git commit -q -m "$1" || stop "올릴 것이 없다"
if ! git push -q origin HEAD:main; then git reset -q --soft HEAD~1; git reset -q; stop "그 사이 상대가 올렸다. bash dev/sync.sh 뒤에 다시"; fi
bash "$D/save.sh" done # 다 올렸으니 중간 저장은 「비움」으로 바꾼다
echo "올렸다: $(git log --oneline -1)  ·  폰에서는 1~2분 뒤 메뉴 → 「다시 시작 (새 판 받기)」"
