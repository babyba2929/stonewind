/* ---------- 쓰러진 펫 ---------- 전투에서 체력이 0이 되어도 지도로 돌아오면 체력 1로 일어난다. 약초로 바로 채울 수 있다. 깨움 깃털은 없앴다(가지고 있던 것은 하나에 큰 약초 두 개로)
   hud 는 불러올 때, 전투가 끝날 때, 펫을 옮길 때 모두 불리므로 예전 저장과 보관소의 펫도 함께 고쳐진다 */
function revUp(){if(!S||B)return 0;let n=0;for(const u of[S.hero,...S.pets,...(S.box||[])])if(!(u.hp>0)){u.hp=1;n++}
 const k=S.inv&&S.inv.feather|0;if(k>0){S.inv.feather=0;S.inv.big=(S.inv.big|0)+k*2;n++;setTimeout(()=>toast(`깨움 깃털 ${k}개가 큰 약초 ${k*2}개로 바뀌었다.`,2600),1200)}
 const m=S.fl&&S.fl.mk;if(m&&Array.isArray(m.L))m.L=m.L.filter(o=>o.k!='feather');return n}
{const h0=hud;hud=function(){revUp();return h0.apply(this,arguments)}}
{const b0=battle;battle=async function(){const r=await b0.apply(this,arguments);if(revUp()){hud();save()}return r}}
for(const id in V38.size&&V38.size.bz||{})if(BOSS[id])BOSS[id].bz=V38.size.bz[id];
for(const id in V38.bossEase||{})if(BOSS[id]){const D=BOSS[id],e=V38.bossEase[id],o=D.t||{};D.t={...o,hp:+((o.hp||1)*e[0]).toFixed(3),atk:+((o.atk||1)*e[1]).toFixed(3)}}
/* ---------- 탑승한 펫과 전투 펫 ---------- 둘은 언제나 다른 펫이다. 전투 펫을 타면 전투에는 다른 펫이 나선다(기운이 있는 펫 가운데 레벨이 가장 높은 펫). 펫 창에서 바꿀 수 있다 */
function rideFix(){if(!S||B||!S.ride)return;const r=S.pets[S.act];if(!r||!rideOK(r.id))return;if(r.rst)delete r.rst;const was=r.fgt;delete r.fgt;if(S.pets.some(p=>p.fgt)||rest45()/* 날아갔다 돌아온 펫이 대기 중이면 저절로 정하지 않는다 */)return;const L=S.pets.filter(p=>p!=r);if(!L.length)return;const ok=p=>p.hp>st(p).mhp*.2?1:0;L.sort((a,b)=>ok(b)-ok(a)||b.lv-a.lv)[0].fgt=1;if(was)setTimeout(()=>{const p=batPet();if(p&&S.ride)toast(`전투에는 ${nm(p)}${j(nm(p),'이','가')} 나선다.`,2200)},1700)}
{const h0=hud;hud=function(){rideFix();return h0.apply(this,arguments)}}
/* ---------- 탑승 중 회복 ---------- 탄 채로 나루를 회복하면 회복량을 나눠 나루와 탄 펫의 체력이 같은 퍼센트만큼 찬다. 한쪽이 가득 차면 남는 몫은 다른 쪽으로 간다 */
function rdPet(){const p=B?B.rp:S.ride?S.pets[S.act]:null;return p&&p.hp>0?p:null}
function rdHeal(raw){const h=S.hero,m=rdPet(),a=st(h).mhp,b=st(m).mhp,p=Math.min(1,raw/(a+b)),x0=h.hp,y0=m.hp;let x=Math.min(a-x0,a*p),y=Math.min(b-y0,b*p),r=raw-x-y;if(r>0){const q=Math.min(r,a-x0-x);x+=q;r-=q;y+=Math.min(r,b-y0-y)}h.hp=Math.min(a,x0+Math.max(0,Math.round(x)));m.hp=Math.min(b,y0+Math.max(0,Math.round(y)));return[h.hp-x0,m.hp-y0]}
{const u0=useItem;useItem=function(k,u){const v=u.hero&&(HEAL[k]||(ITEM[k]||{}).cure)|0,m=v&&rdPet();if(!m)return u0(k,u);const h0=u.hp;u0(k,u);u.hp=h0;const[x,y]=rdHeal(v);return`나루의 체력이 ${x}, ${nm(m)}의 체력이 ${y} 회복되었다.`}}
/* ---------- 탑승 중 경험치 ---------- 탄 펫은 전투 펫으로 나섰을 때 자기 레벨로 받을 경험치의 V38.rideXp 만큼 받는다. 전투 중에 쓰러져 내려도 같다. 나루와 전투 펫은 그대로 */
{const p0=place;place=function(){const r=p0.apply(this,arguments);if(B&&B.rp)B.rr=B.rp;return r}}
{const x0=xpShare;xpShare=function(){const m=B&&B.rr,k=V38.rideXp;if(!m||!k)return x0();const o=B.rp;B.rp=m;let r;try{r=x0()}finally{B.rp=o}return r.map(([u,x])=>u===m?[u,x>0?Math.max(1,Math.round(x*k)):0]:[u,x])}}
/* ---------- 탑승으로 오른 능력치 ---------- 캐릭터 창에 보여 준다. 타지 않았을 때와의 차이라 식이 바뀌어도 맞다 */
{const s=mkEl('style');s.textContent=`#win .rd38{display:grid;grid-template-columns:40px minmax(0,1fr);gap:9px;align-items:center;padding:5px 10px;border-radius:10px;background:rgba(70,140,190,.2);border:1px solid rgba(110,190,240,.6)}#win .rd38 b{display:block;font:400 15px/1.2 'Jua',sans-serif;color:#a9e0ff}#win .rd38 small{display:block;font:400 12.5px/1.3 'Jua',sans-serif;color:#d5e6ee;word-break:keep-all}#win .st38 .v small.rd{color:#8fd6ff}`;document.head.append(s)}
function rdUp(){const p=B?B.rp:S.ride&&S.pets[S.act];if(!p)return null;const a=st(S.hero),d={},r0=S.ride;S.ride=false;if(B)B.rp=null;try{const b=st(S.hero);for(const k of['mhp','atk','def','spd'])d[k]=a[k]-b[k]}finally{S.ride=r0;if(B)B.rp=p}return{p,d}}
// 파티가 넷 이상이면 맨 아래 사람의 체력 글자가 안내 글 바로 위에 오게 아래를 꼭 맞춘다. 짐승 다섯이 설 자리를 늘 비워 두어, 몇 마리가 나오든 우리 팀의 자리와 크기가 같다
// 넷 이상이면 줄마다 몸집의 폭을 재서 눈에 보이는 틈이 고르게 선다. 펫과 주인이 한 칸을 같이 쓰므로 둘의 평균으로 정하고, 줄의 기울기는 그대로 둔다
function bEven(){const Q=BF38.big,sx=Q.sx[1],C=new Map,w=u=>{if(!u.hero){const e=bBody(u.id);return e?[e[2],e[1]]:[30,30]}const m=u==S.hero?B.rp:u.rm,e=m&&bBody(m.id);return e?[e[2],e[1]]:[27,24]};
 for(const u of[S.hero,...B.pets,...bExU()]){const b=bx(u);if(!C.has(b.col))C.set(b.col,[]);C.get(b.col)[b.row]=[u,w(u)]}const K=[...C.keys()].sort((a,b)=>a-b);if(K.length<3)return;
 const d=K.slice(1).map((c,i)=>{const a=C.get(K[i]),q=C.get(c),L=[0,1].filter(r=>a[r]&&q[r]).map(r=>a[r][1][1]+q[r][1][0]);return L.length?L.reduce((s,v)=>s+v,0)/L.length:60}),span=(K[K.length-1]-K[0])*sx,g=(span-d.reduce((s,v)=>s+v,0))/d.length,s=d.map(v=>Math.max(sx*Q.ev[1],Math.min(sx*Q.ev[2],sx+(v+g-sx)*Q.ev[0]))),key=K.join();if(B.evn&&B.evn[0]==key)s.splice(0,9,...B.evn[1]);else B.evn=[key,[...s]]; // 전투 중에 펫이 바뀌어도 자리는 처음 정한 대로 둔다
 let x=(span-s.reduce((a,v)=>a+v,0))/2;K.forEach((c,i)=>{const o=x-(c-K[0])*sx;for(const r of[0,1])if(C.get(c)[r]){const b=bx(C.get(c)[r][0]),p=bSlot(1,r,c);b.x=p.x+o;b.y=p.y-o*Q.us[2]/sx}x+=s[i]||0});
 // 펫은 사람보다 훨씬 넓다. 펫 줄만 가운데에서 양쪽으로 벌리고, 사람 줄에서 조금 더 떼어 체력 막대와 이름이 남의 몸에 덮이지 않게 한다 (01-02 사용자, 추가할 일 0-46)
 const P=Q.pw&&K.map(c=>C.get(c)[0]).filter(Boolean).map(q=>bx(q[0]));if(P&&P.length>1){const cx=(P[0].x+P[P.length-1].x)/2,cy=(P[0].y+P[P.length-1].y)/2;for(const b of P){b.x=cx+(b.x-cx)*Q.pw[0]+Q.pw[1];b.y=cy+(b.y-cy)*Q.pw[0]+Q.pw[2]}}}
{const f0=bFit;bFit=function(){if(B&&B.ex&&B.ex.length>=3)try{bEven()}catch(e){console.warn('even',e)}const r=f0.apply(this,arguments);if(B&&B.ex&&B.ex.length>=3&&B.box){const l=bSlot(0,0,0),t=bSlot(0,0,4);B.box[0]=Math.min(B.box[0],l.x-62);if(B.fm=='team')B.box[0]=Math.max(B.box[0],Math.min(...B.foes.map(f=>bx(f).x))-34);B.box[1]=Math.min(B.box[1],t.y-112);B.box[3]=Math.max(...[...B.foes,S.hero,...B.pets,...bExU()].map(u=>bx(u).y+(u==S.hero&&B.rp?41:28)))+6}return r}}
