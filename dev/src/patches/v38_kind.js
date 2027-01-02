/* ---------- 펫의 종: 같은 종은 같은 등급과 키, 도감 차례 ---------- (2027-01-03 사용자, 추가할 일 0-112·0-114)
   값은 data/v38_kind.js 한곳. 등급, 포획, 성장률, 키는 그 파일이 V34.rarity, V38.tier.cap, V38.grow, V38.size.z 에 적는다. 여기서는
   1. 그림을 받을 때 그림마다 다른 여백과 크기를 art 로 맞춘다. 그래서 SP[id].z 가 종의 키와 그대로 비례하고, 타격 효과와 이름표의 자리도 몸에 맞는다
   2. 보스는 눈으로 맞춰 둔 크기 그대로(big)
   3. 등급이 내려간 종의 이미 가진 펫은 전의 성장률로 잰다(p.gw0 총 성장률, p.k00 처음 값에 곱하던 수. v38_tier.js 의 own38). 한 번만(S.fl.g114)
   4. 도감의 차례와 등급이 바뀌는 자리의 줄 */
const KND=V38.kind;
// 그림을 받는 두 길(v38_fast.js 의 lzGet, v38_field.js 의 flGet)이 이것을 부른다. 받은 것을 고치지 않고 베껴서 돌려준다: 직접 넣은 그림은 다듬은 결과를 폰에 적어 두므로, 고치면 켤 때마다 곱해진다
function kndArt(k,q){const f=V38.kind&&V38.kind.art[k];return f&&q&&q.o&&!window.BAKE38?{...q,o:{...q.o,s:(q.o.s||1)*f}}:q}
{const b0=battle;battle=async function(f,b,x={}){if(b){const r=Math.max(...[f].flat().map(u=>u&&KND.big[u.id]||1));if(r!=1)x={...x,bz:(x.bz||2.6)*r}}return b0.call(this,f,b,x)}}
function kdKeep(){S.fl.g114=1;let n=0;for(const p of[...S.pets,...(S.box||[])]){const g=KND.g0[p.id];if(!g||p.tst)continue;const r=Math.min(5,KND.r0[p.id]||rar(p.id)),k=V38.grow.v0[r]||1;if(!(g>gwT(p.id)))continue;p.gw0=g;if(k>(V38.grow.v0p[p.id]||V38.grow.v0[Math.min(5,rar(p.id))]||1))p.k00=k;GWC.delete(p);n++}if(n)save()}
{const h0=hud;hud=function(){if(S&&S.fl&&!S.fl.g114&&S.pets)try{kdKeep()}catch(e){console.warn('kind',e)}return h0.apply(this,arguments)}}
/* ----- 도감 ----- 표에 없는 것(타오름)은 제 등급의 맨 앞 */
dexOrd=function(){if(DXO)return DXO;const A=KND.at,first={};for(const k in A){const g=rar(k);first[g]=Math.min(first[g]??1e9,A[k])}const at=k=>A[k]??((first[rar(k)]??1e9)-.5);return DXO=dexIds().sort((a,b)=>at(a)-at(b))};
{const e=mkEl('style');e.textContent='#win .dg38.pg .gr14{grid-column:1/-1;display:flex;align-items:center;gap:8px;margin:3px 2px 0;font:400 13px/1 Jua,sans-serif;color:#e8c98a}#win .dg38.pg .gr14::after{content:"";flex:1;height:1px;background:rgba(232,201,138,.38)}';document.head.append(e)}
// 그 쪽의 칸들 사이에 등급의 줄을 넣는다 (G 칸들이 든 것, L 그 쪽의 펫)
function dexRule(G,L){const C=[...G.querySelectorAll('.dc38')];let g=0;L.forEach((k,i)=>{const r=rar(k);if(r!=g&&C[i]){g=r;G.insertBefore(mkEl('div',`${r}등급`,'gr14'),C[i])}})}
