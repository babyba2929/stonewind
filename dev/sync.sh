#!/bin/bash
# 일하는 도중에 상대가 올린 것을 받아 내 것과 합친다. 겹친 곳이 있으면 알려 준다
D="$(cd "$(dirname "$0")" && pwd)"; cd "$(dirname "$D")"; git config core.quotepath off; git checkout -q HEAD -- index.html version.txt; git checkout -q HEAD -- files.json 2>/dev/null; S=0
T=$(mktemp -d); trap 'rm -rf $T' EXIT; git show HEAD:작업기록.md > $T/base; cp 작업기록.md $T/mine; git checkout -q HEAD -- 작업기록.md
note() { python3 "$D/tools/log.py" merge $T/base $T/mine; }  # 기록은 두 쪽 것을 모두 살려 따로 합친다
[ -n "$(git status --porcelain)" ] && { git stash push -q -u && S=1; }
git fetch -q origin +main:refs/remotes/origin/main && git merge -q --ff-only origin/main || { [ $S = 1 ] && git stash pop -q; note; echo "받지 못했다"; exit 1; }
if [ $S = 1 ] && ! git stash pop -q; then note; echo "같은 곳을 둘 다 고쳤다. 아래 파일의 <<<<<<< 표시를 두 쪽이 모두 살도록 고친 뒤 git add 하고 git stash drop 한다:"; git diff --name-only --diff-filter=U; exit 1; fi
note; echo "합쳤다: $(git log --oneline -1)"; bash "$D/build.sh"
