#!/bin/bash
# 일하는 중에 1번이 더한 할 일을 깃에서 본다. 할 일은 dev/docs/추가할일.md(1번만 적는다), 끝낸 번호는 dev/docs/추가할일_끝.txt(2번만 적는다)라서 서로 부딪히지 않는다
#   bash dev/more.sh            아직 안 한 추가 할 일을 보여 준다(없으면 「없다」)
#   bash dev/more.sh done 0-32  끝냈다고 적는다(다음 deploy.sh 나 커밋에 함께 올라간다)
#   bash dev/more.sh wait       새 할 일이 생길 때까지 최대 9분 기다린다
cd "$(dirname "$0")/.." || exit 1
F=dev/docs/추가할일.md; E=dev/docs/추가할일_끝.txt; touch $E
if [ "$1" = done ]; then [ -n "$2" ] || { echo "번호를 적는다"; exit 1; }; grep -qx "$2" $E || echo "$2" >> $E; echo "$2 끝"; exit; fi
left(){ git fetch -q origin +main:refs/remotes/origin/main || { echo "깃에 닿지 못했다" >&2; return 2; }
 git show "origin/main:$F" | awk -v E="$E" 'BEGIN{while((getline l<E)>0)d[l]=1} /^0-[0-9]+\. /{n=$1;sub(/\.$/,"",n);on=!(n in d)} on'; }
N=1; [ "$1" = wait ] && N=18
for i in $(seq $N); do T=$(left); [ -n "$T" ] && { echo "== 1번이 더한 할 일"; echo "$T"; exit 0; }; [ $i -lt $N ] && sleep 30; done
echo "더한 할 일이 없다"
