/* ---------- 빛나는 펫 없애기, 1레벨 펫의 등급 (12-28) ----------
   야생에서 빛나는 짐승이 나오지 않는다. 전에 잡은 빛나는 펫은 능력치와 성장률을 그대로 두고 이름만 보통으로 바꾼다. 상으로 주던 빛나는 펫(보상 표의 셋째 값 1)은 S급이 확정된 보통 펫이다
   레벨 1에서 얻는 펫(야생, 상, 복권)의 등급은 V38.gr1 의 비율로 뽑는다. 레벨 2 이상의 야생은 전과 같다 */
V35.shinyRate=0;mkShy=function(id,lv){return mk(id,lv)};
{const i=ACH.findIndex(a=>a[0]=='s1');if(i>=0)ACH.splice(i,1)}
const LV1G=V38.gr1||{S:4,A:16,B:40,C:28,D:12},LV1A={S:[1.105,1.16],A:[1.045,1.095],B:[.965,1.035],C:[.885,.955],D:[.79,.875]};
function lv1Roll(m,fix){let k=fix;if(!k){let r=Math.random()*Object.values(LV1G).reduce((a,b)=>a+b,0);for(const q in LV1G){k=q;r-=LV1G[q];if(r<0)break}}const t=rnd(...LV1A[k]);
 for(let n=0;n<6;n++){const a=m.g.reduce((x,y)=>x+y)/4;m.g=m.g.map(x=>+Math.max(.7,Math.min(1.28,x+t-a)).toFixed(2));if(grade(m)==k)break}m.hp=st(m).mhp;return m}
{const g0=petGive;petGive=function(id,lv,top){const r=g0(id,lv,0);if(r)lv1Roll(r.m,top?'S':0);return r}}
{const t0=tamed;tamed=function(t){const m=t0(t);return m&&(t.lv|0)<=1?lv1Roll(m):m}}
{const b0=boot;boot=function(){try{for(const p of[...S.pets,...(S.box||[])])if(p.shy){delete p.shy;const n=String(p.name||'').replace(/^빛나는 /,'');if(!n||n==SP[p.id].n)delete p.name;else p.name=n}}catch(e){}return b0.apply(this,arguments)}}
