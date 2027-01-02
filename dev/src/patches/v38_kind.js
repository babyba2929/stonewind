/* ---------- 펫의 종: 같은 종은 같은 등급과 키, 도감 차례 ---------- (2027-01-03 사용자, 추가할 일 0-112·0-114)
   값은 data/v38_kind.js 한곳. 등급, 포획, 성장률, 키는 그 파일이 V34.rarity, V38.tier.cap, V38.grow, V38.size.z 에 적는다. 여기서는
   1. 그림을 받을 때 그림마다 다른 여백과 크기를 art 로 맞춘다. 그래서 SP[id].z 가 종의 키와 그대로 비례하고, 타격 효과와 이름표의 자리도 몸에 맞는다
   2. 보스는 눈으로 맞춰 둔 크기 그대로(big)
   3. 등급이 내려간 종의 이미 가진 펫은 전의 성장률로 잰다(p.gw0 총 성장률, p.k00 처음 값에 곱하던 수. v38_tier.js 의 own38). 한 번만(S.fl.g114)
   4. 도감의 차례와 등급이 바뀌는 자리의 줄
   5. 큰 짐승이 여럿이면 몸집만큼 벌려 선다(V38.kind.row = [몸 폭의 얼마까지 띄우나, 오른쪽 끝이 물러나는 몫]). 자리는 전투마다 한 번만 정한다 */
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

/* ----- 큰 짐승 벌려 서기 ----- 줄의 기울기는 그대로. 오른쪽에는 명령 단추가 있어 왼쪽으로 벌린다. 사람과 겨루는 줄은 v38_team.js 가 맞춘다 */
function kdRow(){if(!B||B.boss||B.fm=='team'||B.foes.length<2)return;if(!B.w14){const M=new Map,K=KND.row;let all=1;for(const r of[0,1]){const L=B.foes.filter(u=>bx(u).row==r).sort((a,b)=>bx(a).col-bx(b).col);if(L.length<2)continue;const e=L.map(u=>{if(!CUST[u.id])all=0;return bBody(u.id,1)||[50,30,30]}),d=L.slice(1).map((u,i)=>{const p=bx(u).x-bx(L[i]).x;return Math.max(0,(e[i][1]+e[i+1][2])*K[0]-p)}),E=d.reduce((a,v)=>a+v,0);if(!E)continue;let x=-E*(1-K[1]);const a=bx(L[0]),z=bx(L[L.length-1]),m=(z.y-a.y)/(z.x-a.x||1);L.forEach((u,i)=>{M.set(u,[x,x*m]);x+=d[i]||0})}if(!all){for(const[u,q]of M){bx(u).x+=q[0];bx(u).y+=q[1]}return}B.w14=M}
 for(const[u,q]of B.w14){const b=bx(u),p=bSlot(0,b.row,b.col);b.x=p.x+q[0];b.y=p.y+q[1]}}
/* 우리 쪽: 누가 큰 펫을 타면 뒤의 전투 펫이 몸에 가린다. 몸 폭의 반 넘게 가리는 펫을 그쪽 줄과 함께 옆으로 비켜 세운다. 전투마다 한 번 정한다(V38.kind.part = [가려도 되는 몫, 가장 많이 비키는 거리]) */
function kdPart(){const Q=KND.part,U=[S.hero,...B.ex.map(e=>e.u)],P=[...B.pets.slice(0,1),...B.ex.map(e=>e.pet)].filter(Boolean),key=P.map(p=>bx(p).col).join();let D=B.p14&&B.p14[0]==key&&B.p14[1];
 if(!D){D={};let all=1;for(let n=0;n<3;n++)for(const u of U){const m=u==S.hero?B.rp:u.rm;if(!m)continue;const e=bBody(m.id);if(!e||!CUST[m.id]){all=0;continue}const q=bx(u),L=q.x-e[2],R=q.x+e[1],T=q.y-e[0];for(const p of P){const b=bx(p),k=b.col,x=b.x+(D[k]||0),w=bBody(p.id);if(!w||!CUST[p.id]){all=0;continue}if(b.y-w[0]*.15<T||b.y>q.y)continue;const l=x-w[2],r=x+w[1],o=Math.min(r,R)-Math.max(l,L),z=o-(r-l)*Q[0];if(z<=0)continue;const s=x<(L+R)/2?-1:1;for(const t of P){const c=bx(t).col;if((bx(t).x-b.x)*s>=0)D[c]=Math.max(-Q[1],Math.min(Q[1],(D[c]||0)+s*z))}}}
  if(all)B.p14=[key,D]}
 for(const p of P){const b=bx(p),d=D[b.col];if(d)b.x+=d}}
{const e0=bEven;bEven=function(){e0();try{kdPart()}catch(e){console.warn('part',e)}}}
{const f0=bFit;bFit=function(){try{kdRow()}catch(e){console.warn('row',e)}return f0.apply(this,arguments)}}
