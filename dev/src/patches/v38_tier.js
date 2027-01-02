/* ---------- 펫 서열과 구하기 ---------- 값은 V38.tier 와 V38.wild (자료 파일에 규칙이 적혀 있다)
   사신수 > 골라노 > 모가라노 > 오가라노·올라노 > 랩터 > 나머지. 데리고 있는 펫(u.mn)만 V38.grow 로 자라므로 야생과 보스의 세기는 그대로다 */
if(V38.size){const Z=V38.size;for(const k in Z.z)if(SP[k])SP[k].z=Z.z[k];Object.assign(RIDE_S,Z.ride||{})}
const TR38=V38.tier||{},SEAL38=new Set(TR38.seal&&TR38.seal.pets||[]),NOEGG=new Set(TR38.noegg||[]);
const rebN=()=>S&&S.fl&&S.fl.rb?S.fl.rb.n|0:0,sealOK=id=>!SEAL38.has(id)||rebN()>=(TR38.seal.rb||1);
/* 데리고 있는 펫(u.mn)의 능력치: 쌓인 값(v)을 그대로 쓰지 않고 총 성장률(V38.grow)에 맞춰 다시 잰다. 야생, 보스는 그대로다
   종마다 능력치가 자라는 비율과 개체마다 다른 성장률(g)은 그대로 비율에 쓰고, 레벨이 오를 때 실제로 오른 값(v)도 조금 섞는다. 야생에서 자란 레벨은 WILDK 배만 쳐 준다
   체력은 총 성장률의 1.4~1.8배로 자란다(종마다의 차이는 조금만 남긴다). 그래야 서열이 체력 때문에 뒤집히지 않는다 */
const GW38=V38.grow,GWC=new WeakMap,gwT=id=>GW38.pets[id]||GW38.base[Math.min(5,rar(id))]||4.9;
function own38(u){const c=GWC.get(u);if(c&&c.v===u.v&&c.v0===u.v0&&c.lv===u.lv&&c.id===u.id&&c.g===u.g&&c.aw===u.aw)return c;const s=SP[u.id],G=s.gr||GR1,l=u.lv-1,k0=u.k00||GW38.v0p[u.id]||GW38.v0[Math.min(5,rar(u.id))]||1,v0=u.v0.map(x=>x*k0),wf=l>0&&u.wl>1?1-(1-WILDK)*Math.min(l,u.wl-1)/l:1,aw=u.aw?1.12:1,
 E=STK.map((k,i)=>s[k]*GRB[i]*G[i]),x=E.map((e,i)=>{const g=u.g[i];return l>0?g*.85+.15*Math.max(.4,Math.min(1.7,(u.v[i]-u.v0[i])/l/e/wf/aw)):g}),A=E.map((e,i)=>e*x[i]),R=A[1]+A[2]+A[3],T=((u.gw0||gwT(u.id))+(GW38.flat[u.id]||GW38.step)*((x[0]+x[1]+x[2]+x[3])/4-1)),q=T/R,m=wf*aw,g=[T*1.55*Math.pow(A[0]/R/1.55,.3)*m,A[1]*q*m,A[2]*q*m,A[3]*q*m],
 o={v:u.v,v0:u.v0,lv:u.lv,id:u.id,g:u.g,aw:u.aw,b:v0,gr:g,out:v0.map((b,i)=>b+g[i]*l)};GWC.set(u,o);return o}
{const s0=st;st=function(u){if(!u.mn||u.hero||!petOk(u.v)||!petOk(u.v0)||!petOk(u.g))return s0(u);const v=u.v,o=own38(u);u.v=o.out;try{return s0(u)}finally{u.v=v}}}
// 규칙이 바뀐 뒤 처음 켤 때 한 번 모두 기운을 채운다
{const b0=boot;boot=function(){const r=b0();if(!S.fl.g49){S.fl.g49=1;for(const p of[...S.pets,...(S.box||[])]){p.mn=1;petFix(p);p.hp=st(p).mhp}hud()}return r}}
function mineMark(){if(!S)return;for(const p of S.pets)if(!p.mn){const f=p.hp>0&&p.hp>=st(p).mhp;p.mn=1;if(f)p.hp=st(p).mhp}for(const p of S.box||[])if(!p.mn){p.mn=1;p.hp=st(p).mhp}}
{const h0=hud;hud=function(){mineMark();return h0.apply(this,arguments)}}
for(const id in TR38.cap||{})if(SP[id])SP[id].cap=TR38.cap[id];
// 필드 보스의 종은 출현표를 바꾸기 전에 정해 둔 그대로
{const F={},R=V34.rarity,o={},r0=V38.kind&&V38.kind.r0||{};for(const k in r0){o[k]=R[k];R[k]=r0[k]}/* 등급을 다시 잡기 전(0-114)과 같은 종이 나오게 */for(const z in MAPS)if(MAPS[z].enc&&MAPS[z].enc.t.length)F[z]=fbMake(z).id;for(const k in r0)R[k]=o[k];const f0=fbMake;fbMake=function(z){const r=f0(z);return F[z]?{...r,id:F[z]}:r}}
for(const k in V38.drops||{})if(SP[k])DROP[k]=[...(DROP[k]||[]),...V38.drops[k]];
for(const z in V38.wild||{})if(MAPS[z]&&MAPS[z].enc){const t=Object.entries(V38.wild[z]).filter(([k,w])=>SP[k]&&w>0);if(!t.length)continue;ENC0[z]=t.map(e=>[...e]);MAPS[z].enc.t=t.map(e=>[...e])}
// 그 지역에서 흔히 나오는 짐승만 (「희귀한 짐승」, 발자국, 알에 쓴다)
function tCom(t){if(!t||!t.length)return t;const n=t.reduce((a,e)=>a+e[1],0),o=t.filter(e=>e[1]/n*100>=(TR38.rare||3)&&!NOEGG.has(e[0]));return o.length?o:t}
{const p0=petOnMarket;petOnMarket=function(k){return!NOEGG.has(k)&&p0(k)}}
// 사냥터에서는 탈 수 있는 귀한 펫이 떼로 나오므로 포획이 훨씬 어렵다
{const c0=capMod;capMod=function(t){return c0(t)*(B&&B.opt&&B.opt.hgx&&LIC38[t.id]?.12:1)}}
