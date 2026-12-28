"""2026-12-24 휴대폰으로 해 본 뒤 사용자가 알려 준 것 고치기.
쓰는 법: python3 apply15_fix.py <고치기 전 index.html> <고친 뒤 index.html>   (apply14_gift.py 다음 단계)
1. 자동 사냥 중에 처음 보는 어린 짐승을 만나도 멈추지 않고 싸운다 (예전에는 그 싸움을 직접 하게 바꿨다. 펫이 없으면 거의 모든 싸움이 멈췄다).
   직접 싸우게 하는 방식은 남아 있고 기본값만 끔이다. 저장 칸 이름을 ao.young 에서 ao.tame 으로 바꿔, 예전 저장에 남은 기본값 1 을 따르지 않게 했다.
2. 나오는 적의 수는 지역 자료의 n 그대로다 (초원 1~3, 밀림 1~3, 동굴 2~3). 펫이 없으면 1마리, 첫 부탁 전에는 2마리까지라는 제한을 없앴다.
   적이 둘 이상이면 공격이나 기술을 고를 때 노릴 상대를 고른다 (단추나 화면의 적을 누른다. 예전부터 있던 기능).
3. 앞장선 펫이 뒤를 따라다니는 것을 껐다 (FOLLOW=false. true 로 바꾸면 다시 따라다닌다).
4. 탈 때 호랑이류(사자 4종과 예전 호랑이 4종)를 RIDE_S 배로 줄여 그린다. 탄 사람의 크기는 그대로이고 앉는 자리는 함께 줄어든다.
   공룡과 그 밖의 탈것은 그대로다. 다른 종을 줄이려면 RIDE_S 에 종 ID 와 배수를 적는다."""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# 1. 자동 사냥: 어린 짐승을 만나도 멈추지 않는 것이 기본
rep("ao:{sk:1,herb:1,young:1}", "ao:{sk:1,herb:1,tame:0}")
rep("young 처음 보는 어린 짐승을 만나면 그 싸움은 직접 한다", "tame 처음 보는 어린 짐승을 만나면 그 싸움은 직접 한다 (기본은 끔. 예전 이름 young 은 쓰지 않는다)")
rep("!S.ao.young||", "!S.ao.tame||")
rep("${o.young?'직접 싸운다':'그냥 싸운다'}", "${o.tame?'직접 싸운다':'그냥 싸운다'}")
rep("${o.young?'그냥 싸우기':'직접 싸우기'}", "${o.tame?'그냥 싸우기':'직접 싸우기'}")
rep("['sk','herb','young'][i-1]", "['sk','herb','tame'][i-1]")
assert 'young' not in s.replace('예전 이름 young', '')

# 2. 적의 수는 지역 자료 그대로
rep("n=!S.pets.length?1:Math.min(S.q<2?2:9,ri(A.n[0],A.n[1])),", "n=ri(A.n[0],A.n[1]),")

# 3. 펫이 따라다니지 않는다
rep("if(pet&&!rd&&!fol&&!(S.fx==S.x&&S.fy==S.y))fol={", "if(FOLLOW&&pet&&!rd&&!fol&&!(S.fx==S.x&&S.fy==S.y))fol={")
rep("function rider(c,m,x,y,sc,hd,dir,tm,fl,pal=PAL,d8,ph){const k=sc*SP[m.id].z*1.1,",
    "let FOLLOW=false;\n// 탈 때 호랑이류는 조금 작게 그린다 (사람은 그대로). 종 ID: 배수\nconst RIDE_S={lion_gold:.78,lion_green:.84,lion_red:.84,lion_tawny:.84,fang:.85,sand:.85,brook:.85,dusk:.85},rideS=id=>RIDE_S[id]||1;\n"
    "function rider(c,m,x,y,sc,hd,dir,tm,fl,pal=PAL,d8,ph){const psc=sc;sc*=rideS(m.id);const k=sc*SP[m.id].z*1.1,")
# 4. 탄 사람은 줄이지 않는다
rep("man=()=>person(c,x+ox,ry-oy-(cq?.o.seat||0)*k*.5,bk?3:0,tm,pal,false,sc*1.2,", "man=()=>person(c,x+ox,ry-oy-(cq?.o.seat||0)*k*.5,bk?3:0,tm,pal,false,psc*1.2,")
open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
