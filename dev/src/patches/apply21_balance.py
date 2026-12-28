"""2026-12-24 밸런스 표 (data/balance.js) 를 읽어 종의 숫자와 지역별 적정 레벨·출현표를 덮어쓴다.
쓰는 법: python3 apply21_balance.py <고치기 전 index.html> <고친 뒤 index.html>   (apply20_auto2.py 다음 단계)
- 종: 능력치, 성장률, 길들이기 확률, 보상만 바꾼다. ID, 이름, 속성, 기술, 그림, 탑승 자리는 그대로다.
- 지역: 야생 레벨, 한 번에 나오는 수, 어린(Lv1) 짐승 비율, 난이도(TOUGH), 출현표(ENC0).
- balance.js 가 없으면 아무것도 바뀌지 않는다. 이미 가진 펫의 능력치는 저장에 있어 그대로다."""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


rep('<script src="data/species.js"></script>', '<script src="data/species.js"></script>\n<script src="data/balance.js"></script>')
# 어린 짐승 비율을 지역마다
rep("Math.random()<(S.pets.length?.3:.6)?1:ri(A.lv[0],A.lv[1])+up", "Math.random()<(S.pets.length?(A.yg??.3):Math.max(.6,A.yg??0))?1:ri(A.lv[0],A.lv[1])+up")
BAL = r"""
/* ---------- 밸런스 표 (data/balance.js) ----------
 종의 숫자(능력치, 성장률, 길들이기 확률, 보상)와 지역의 적정 레벨·출현표를 표에서 읽어 덮어쓴다. 표에 없는 것은 그대로 둔다.
 출현표는 기본표(ENC0)를 고치므로, 개발자 메뉴에서 그 브라우저에 따로 바꿔 둔 값(ENCU)이 있으면 그것이 먼저다 */
function balApply(){const Z=window.BALANCE;if(!Z||typeof Z!='object')return;
 const num=(v,lo,hi)=>typeof v=='number'&&isFinite(v)?Math.max(lo,Math.min(hi,v)):null,arr=(a,n,lo,hi)=>Array.isArray(a)&&a.length==n&&a.every(v=>num(v,lo,hi)!=null)?a.map(v=>num(v,lo,hi)):null;
 for(const id in Z.species||{}){const p=SP[id],b=Z.species[id];if(!p||!b||typeof b!='object'||id=='lord'||p.custom||p.lordk)continue;
  const t=arr(b.stats,4,1,999),g=arr(b.growth,4,.5,2),c=num(b.capture,0,1),r=arr(b.reward,2,0,999);
  if(t)[p.hp,p.atk,p.def,p.spd]=t.map(Math.round);if(g)p.gr=g;if(c!=null)p.cap=c;if(r){p.xp=Math.max(1,Math.round(r[0]));p.sh=Math.round(r[1])}}
 for(const k in Z.zones||{}){const M=MAPS[k],z=Z.zones[k];if(!M||!M.enc||!ENC0[k]||!z||typeof z!='object')continue;const A=M.enc;
  const lv=arr(z.level,2,1,40),n=arr(z.count,2,1,5),y=num(z.young,0,1),q=z.tough;
  if(lv&&lv[0]<=lv[1])A.lv=lv.map(Math.round);if(n&&n[0]<=n[1])A.n=n.map(Math.round);if(y!=null)A.yg=y;
  if(q&&typeof q=='object')TOUGH[k]={hp:num(q.hp,.5,3)??1,atk:num(q.atk,.5,3)??1,up:Math.round(num(q.up,1,99)??99),max:Math.round(num(q.max,0,20)??0)};
  if(z.wild&&typeof z.wild=='object'){for(const id in z.wild){const w=num(+z.wild[id],0,20);if(w==null||!SP[id]||id=='lord'||SP[id].lordk)continue;const i=ENC0[k].findIndex(e=>e[0]==id);if(w<=0){if(i>=0)ENC0[k].splice(i,1)}else if(i>=0)ENC0[k][i][1]=w;else ENC0[k].push([id,w])}
   if(ENC0[k].length)A.t=ENC0[k].map(e=>[...e])}}}
balApply();
"""
A = "const shift=k=>{const t=TOUGH[k];return t?Math.max(0,Math.min(t.max,S.hero.lv-t.up)):0};"
rep(A, A + BAL)
open(dst, 'w', encoding='utf8').write(s)
print('apply21_balance ok', len(s))
