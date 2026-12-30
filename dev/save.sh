#!/bin/bash
# 하다 만 것을 깃에 남긴다. 게임에는 나가지 않는다 (main 이 아닌 save-<번호> 가지에 올린다). 토큰이 끊겨도 상대가 이어받게 한 덩어리를 마칠 때마다 한다
#   남기기:   bash dev/save.sh "어디까지 했고 다음은 무엇"
#   이어받기: bash dev/start.sh <내 번호> "할 일" 을 한 뒤  bash dev/save.sh get <남긴 번호>
D="$(cd "$(dirname "$0")" && pwd)"; cd "$(dirname "$D")"; ME="$(git config stonewind.me)"
if [ "$1" = get ]; then N="$2"; [[ "$N" =~ ^[12]$ ]] || { echo "쓰는 법: bash dev/save.sh get 1"; exit 1; }
  git fetch -q origin "+refs/heads/save-$N:refs/remotes/origin/save-$N" 2>/dev/null || { echo "$N 번이 남긴 중간 저장이 없다"; exit 0; }
  [ "$(git log -1 --format=%s "origin/save-$N")" = 비움 ] && { echo "$N 번이 남긴 중간 저장이 없다"; exit 0; }
  git merge -q --squash "origin/save-$N" || { echo "겹쳐서 못 합친 곳이 있다. git status 로 보고 손으로 고친다"; exit 1; }
  git reset -q; git config stonewind.got "$N"; echo "이어받았다: $(git log -1 --format='%s (%cd)' --date=format:'%m-%d %H:%M' "origin/save-$N")"; git status --short; exit 0
fi
if [ "$1" = done ]; then # deploy.sh 가 부른다. 가지는 지우지 못하는 곳이 있어 「비움」 표시만 남긴다
  for n in "$ME" "$(git config stonewind.got)"; do [ -n "$n" ] && git fetch -q origin "+refs/heads/save-$n:refs/remotes/origin/save-$n" 2>/dev/null || continue
    [ "$(git log -1 --format=%s "origin/save-$n")" = 비움 ] || git push -q origin "$(git commit-tree 'HEAD^{tree}' -p "origin/save-$n" -p HEAD -m 비움):refs/heads/save-$n" 2>/dev/null; done; git config --unset stonewind.got; exit 0
fi
[ -n "$1" ] && [ -n "$ME" ] || { echo '쓰는 법: bash dev/save.sh "어디까지 했나"  (start.sh 를 먼저 한다)'; exit 1; }
X="$(mktemp)"; cp "$(git rev-parse --git-path index)" "$X"; GIT_INDEX_FILE="$X" git add -A && T="$(GIT_INDEX_FILE="$X" git write-tree)"; rm -f "$X"; [ -n "$T" ] || { echo "남기지 못했다"; exit 1; }
P=(); git fetch -q origin "+refs/heads/save-$ME:refs/remotes/origin/save-$ME" 2>/dev/null && P=(-p "origin/save-$ME")
C="$(git commit-tree "$T" -p HEAD "${P[@]}" -m "중간 저장 [$ME]: $*")" && git push -q origin "$C:refs/heads/save-$ME" && echo "남겼다: save-$ME · $*"
