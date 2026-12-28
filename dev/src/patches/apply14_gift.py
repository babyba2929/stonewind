"""2026-12-24 시험용 동료 지급 (사용자 요청: 황금사자와 공룡 한 마리를 받아 앞에 꺼내고 타 보기).
쓰는 법: python3 apply14_gift.py <고치기 전 index.html> <고친 뒤 index.html>   (apply13_env.py 다음 단계)
이 판 전에 만든 저장을 열면 한 번만 준다. 새로 시작한 놀이는 받지 않는다 (처음 열 때 받은 것으로 적어 둔다).
지급을 그만두려면 GIFTS 를 비우거나 build.py 에서 이 단계를 뺀다. 이미 받은 동료는 저장에 그대로 남는다."""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


GIFT = r"""/* ---------- 시험용 지급 (2026-12-24) ----------
 GIFTS[지급 이름]=[종 ID..]. 저장의 S.gf[지급 이름] 은 받은 종 목록이고, 다 받았으면 1 이다.
 레벨은 주인공과 같게, 적어도 5 (Lv5부터 탈 수 있다). 자리가 모자라면(최대 5마리) 들어갈 만큼만 주고,
 나머지는 다음에 열 때나 펫 창을 닫을 때 자리가 있으면 준다. 새 놀이(S.intro 가 아직 false)는 받은 것으로 적는다. */
const GIFTS={t1:['lion_gold','dino_blue']};
function giftRun(atBoot){if(!S.gf||typeof S.gf!='object')S.gf={};const got=[],wait=[];
 for(const k in GIFTS){if(S.gf[k]===1)continue;const d=Array.isArray(S.gf[k])?S.gf[k]:(S.gf[k]=[]);
  for(const id of GIFTS[k]){if(d.includes(id)||!SP[id])continue;if(S.pets.length>=5){wait.push(SP[id].n);continue}
   const m=mk(id,Math.max(5,S.hero.lv));S.pets.push(m);S.dex[id]=1;d.push(id);got.push(`${SP[id].n} Lv${m.lv}`)}
  if(GIFTS[k].every(id=>d.includes(id)||!SP[id]))S.gf[k]=1}
 if(got.length){save();if(!atBoot)hud()}
 const t=[got.length?`시험용 동료를 받았다: ${got.join(', ')}. 오른쪽 아래 「펫」에서 앞장세우고 탈 수 있다.`:'',wait.length&&(atBoot||got.length)?`자리가 모자라 아직 못 받은 동료: ${wait.join(', ')}. 「펫」에서 한 마리를 놓아주면 들어온다. (최대 5마리)`:''].filter(Boolean).join(' ');
 if(t)setTimeout(()=>toast(t,8000),atBoot?900:0);return got.length}
function giftBoot(){if(!S.intro){S.gf={};for(const k in GIFTS)S.gf[k]=1;return}giftRun(1)}
"""
rep("function boot(){fixPets();fixHunt();fixPos();", GIFT + "function boot(){fixPets();fixHunt();fixPos();giftBoot();")
rep("const fin=a=>{winShut();save();res(a?{a,i}:null)};", "const fin=a=>{winShut();giftRun();save();res(a?{a,i}:null)};")
open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
