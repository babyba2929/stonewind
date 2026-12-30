#!/bin/bash
# 일을 시작할 때: bash dev/start.sh <내 번호 1 또는 2> "이번에 할 일"
# 최신을 받고, 상대가 무엇을 하는 중인지 보여 주고, 내가 할 일을 작업기록에 적어 바로 올린다
D="$(cd "$(dirname "$0")" && pwd)"; cd "$(dirname "$D")"; [[ "$1" =~ ^[12]$ && -n "$2" ]] || { echo '쓰는 법: bash dev/start.sh 1 "할 일"  (1 = 첫 번째 클로드, 2 = 두 번째 클로드)'; exit 1; }
git config stonewind.me "$1"; git config core.quotepath off; git checkout -q HEAD -- index.html version.txt; git checkout -q HEAD -- files.json 2>/dev/null
[ -z "$(git status --porcelain)" ] || { echo "아직 올리지 않은 고친 것이 있다. 먼저 deploy.sh 로 올리거나 되돌린다:"; git status --short; exit 1; }
for t in 1 2 3; do
  git fetch -q origin +main:refs/remotes/origin/main && git merge -q --ff-only origin/main || { echo "받지 못했다. git status 로 확인한다"; exit 1; }
  python3 "$D/tools/log.py" add "$1" "$2"; git add 작업기록.md; git commit -q -m "작업 시작 [$1]: $2" || true
  if git push -q origin HEAD:main; then OK=1; break; fi; git reset -q --hard origin/main
done
[ "$OK" = 1 ] || { echo "시작을 알리지 못했다 (올릴 권한이 있는지 본다)"; exit 1; }
O="$(python3 "$D/tools/log.py" other "$1")"; echo "== 상대가 하는 중: ${O:-없음}"; echo "== 지난 일 (작업기록.md)"; awk '/^## 기록/{f=1} f' 작업기록.md | head -40
for n in 1 2; do git fetch -q origin "+refs/heads/save-$n:refs/remotes/origin/save-$n" 2>/dev/null && M="$(git log -1 --format=%s "origin/save-$n")" && [ "$M" != 비움 ] && echo "** $M · 이어서 하려면: bash dev/save.sh get $n **"; done
bash "$D/build.sh"
