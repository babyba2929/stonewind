/* ---------- 만드는 장비를 가장 좋게 ---------- (01-02 사용자, 추가할 일 0-78). 표는 data/v38_data.js 의 V38.mk
   - 「보통」(퀘스트, 상점)과 「제작」(만들기로만)을 나눈다. 같은 레벨에서는 만든 것이 15~20% 세다
   - 다른 사냥꾼과 상대의 장비는 전과 같은 힘의 것을 고른다(crGear). 그래서 싸움의 세기는 그대로이고, 만든 사람만 앞선다
   - 귀한 재료는 짐승의 레벨을 따라 나온다. 땅마다 가장 드문 짐승(mtRare)이 떨어뜨린다. 부족의 땅에는 전에 이런 재료가 없어 80레벨까지 아무것도 만들 수 없었다
   - 전에 만든 무기를 넣으면 강화의 절반을 이어받는다(mkPrev). 재료가 다 모이면 들판에서 한 줄로 알려 준다(한 번)
   저장: S.fl.mkn 알려 준 것 */
const MK78=V38.mk,mtOld={wep:{},arm:{},hat:{},shoe:{}};
// 전의 장비의 레벨과 힘: 다른 사냥꾼이 이것에 맞춰 입는다
for(const t in mtOld)for(const k in GT[t])mtOld[t][k]=[GT[t][k].lv,GT[t][k].v||0];
const mtSee=(t,k)=>!/_d$/.test(k)&&(!UISK||!!UISK[t+'_'+k]),mt0=(t,lv)=>{let v=0;for(const k in mtOld[t]){const[l,x]=mtOld[t][k];if(l&&l<=lv&&mtSee(t,k))v=Math.max(v,x)}return v};
{const A=V34.craft,idx=(t,k)=>A.findIndex(r=>r.out[0]==t&&r.out[1]==k);for(const q of MK78.keep){const[t,k]=q.split(':'),i=idx(t,k);if(i>=0)A.splice(i,1)}
 for(const[t,k,lv,v,need,sh]of MK78.make){const g=GT[t][k];if(!g)continue;g.lv=lv;if(v)g.v=v;if(!need)continue;const i=idx(t,k),r={out:[t,k],need,sh,lv};if(i>=0)A[i]=r;else A.push(r)}}
// 「제작」은 만들기로만: 상점과 들판의 짐승이 주던 것에서 뺀다
{const X=new Set(MK78.make.map(q=>q[0]+':'+q[1]));for(const z in V34.drop||{})V34.drop[z]=V34.drop[z].filter(q=>!X.has(q[0]+':'+q[1]));for(const z in V34.shop||{})for(const t of['wep','arm','acc'])if(V34.shop[z][t])V34.shop[z][t]=V34.shop[z][t].filter(k=>!X.has(t+':'+k))}
// 다른 사냥꾼의 장비: 전의 보통 것과 힘이 가장 가까운 것
{const C=new Map;let n=0;CRW.gear=(t,lv)=>{lv=Math.max(1,Math.min(LVMAX,lv|0));const u=UISK?Object.keys(UISK).length:0;if(u!=n){n=u;C.clear()}const id=t+lv;if(C.has(id))return C.get(id);const w=mtOld[t]?mt0(t,lv):0;let b=t=='wep'?'club':'none',d=1e9;if(!w)return b;for(const k in GT[t]){const x=GT[t][k];if(!x.lv||x.lv>lv+4||!mtSee(t,k))continue;const e=Math.abs((x.v||0)-w)*100+(x.v>w&&lv<60?50:0)+Math.abs(x.lv-lv);if(e<d){d=e;b=k}}C.set(id,b);return b}}
/* ----- 귀한 재료 ----- */
const mtOf=lv=>{let m=null;for(const[l,k]of MK78.tier)if(lv>=l)m=k;return m},mtEnd=m=>{const i=MK78.tier.findIndex(t=>t[1]==m);return i<0?null:[MK78.tier[i][0],(MK78.tier[i+1]||[999])[0]-1]};
const mtMap=z=>{const M=MAPS[z];return M&&M.enc&&!M.hg&&!M.base38?M.enc:null};
// 그 땅에서 가장 드문 짐승과 그것이 떨어뜨릴 확률
function mtRare(z){const E=mtMap(z);if(!E)return null;let b=null,s=0;for(const e of E.t){s+=e[1];if(!b||e[1]<b[1])b=e}return b?{id:b[0],p:Math.max(.12,Math.min(.8,MK78.rate/(b[1]/s))),q:b[1]/s}:null}
// 그 땅에서 짐승 한 마리에 평균 몇 개가 나오나 (자동으로 모을 때 고르는 데도 쓴다)
function mtRate(z,m){const E=mtMap(z),r=mtEnd(m);if(!E||!r)return 0;const[a,b]=E.lv,n=Math.min(b,r[1])-Math.max(a,r[0])+1;if(n<=0)return 0;const R=mtRare(z);return R.q*R.p*Math.min(1,n/(b-a+1))}
const mtDrop=(z,m)=>{const E=mtMap(z);if(!E)return[];const L=E.t.filter(e=>(DROP[e[0]]||[]).some(d=>d[0]==m)).map(e=>e[0]),R=mtRate(z,m)>0&&mtRare(z).id;return R&&!L.includes(R)?[R,...L]:L};
{const d0=dropRoll;dropRoll=function(f){const g=d0.apply(this,arguments);try{const R=mtMap(S.map)&&mtRare(S.map);if(R)for(const u of f){if(u.cap||u.id!=R.id)continue;const m=mtOf(u.lv);if(m&&MAT[m]&&Math.random()<R.p){g[m]=(g[m]||0)+1;S.mat[m]=matN(m)+1}}mkTell()}catch(e){}return g}}
// 지금 얻을 수 없는 재료가 드는 것은 보이지 않는다: 돌바람 대륙이 닫힌 동안의 거인의 심장과 신수의 정수
const mkCan=r=>!(window.FAR40&&FAR40.shut&&FAR40.shut()&&(r.need.giantheart||r.need.core)&&!Object.keys(r.need).every(m=>matN(m)>=r.need[m]));
// 제작 창의 차례: 다 모은 것 → 내 레벨에서 만들 것(높은 것부터) → 앞으로 만들 것
const mkNear=L=>{const lv=r=>GT[r.out[0]][r.out[1]].lv||0,w=r=>crOK(r)?0:lv(r)<=S.hero.lv?1:2;return L.slice().sort((a,b)=>w(a)-w(b)||(w(a)==2?lv(a)-lv(b):lv(b)-lv(a)))};
/* ----- 재료가 다 모인 순간 ----- 지금 낀 것보다 좋은 것만, 하나에 한 번 */
function mkTell(){if(!mkOn()||window.AQ&&AQ.on&&AQ.job=='craft')return;const N=S.fl.mkn||(S.fl.mkn=[]);for(const r of V34.craft){const[t,k]=r.out;if(!EK39[t]||!GXO(t)||!GT[t][k]||gOwn(t,k)||N.includes(t+k)||!crOK(r)||(GT[t][k].v||0)<=(GT[t][S.hero[t]]||{v:0}).v)continue;N.push(t+k);setTimeout(()=>toast(`${GT[t][k].n}${j(GT[t][k].n,'을','를')} 만들 수 있다!`,3200),1600);break}}
/* ----- 전에 만든 것을 넣기 ----- 같은 종류 가운데 강화가 가장 높은 것. 강화의 절반(내림)을 이어받고, 넣은 것은 없어진다 */
function mkPrev(t,k){if(!EK39[t]||t=='acc')return null;const L=S.eq[t].filter(x=>x!=k&&x!='none'&&x!='club'&&GT[t][x]&&enhN(EK39[t]+x)>1).sort((a,b)=>enhN(EK39[t]+b)-enhN(EK39[t]+a));return L.length?{k:L[0],e:enhN(EK39[t]+L[0]),n:enhN(EK39[t]+L[0])>>1}:null}
function mkPut(t,k,p){const a=EK39[t];S.eq[t]=S.eq[t].filter(x=>x!=p.k);delete S.enh[a+p.k];S.enh[a+k]=Math.max(S.enh[a+k]|0,p.n);if(S.hero[t]==p.k)S.hero[t]=k}
// 장착하면 얼마나 오르나. on: 전에 만든 것을 넣어 강화를 이어받을 때
function mkVs(t,k,on){const P=on&&mkPrev(t,k);if(!P)return gearVs(t,k);const a=EK39[t]+k,o=S.enh[a];S.enh[a]=Math.max(o|0,P.n);try{return gearVs(t,k)}finally{if(o==null)delete S.enh[a];else S.enh[a]=o}}
/* ----- 만든 순간 ----- 장비 그림이 크게. 눌러도 되고 저절로 사라진다 */
function mkShow(t,k,n,up){const w=$('win'),o=w.querySelector('.ms78');if(o)o.remove();const d=mkEl('div',null,'ms78'),b=mkEl('div');b.append(t=='ring'?RG40.ic(k,118):icoOf(t,k,118),mkEl('b',n));for(const[a,x,y]of(up||[]).slice(0,2))b.append(mkEl('span',`${a} ${y>x?'+':''}${y-x}`));d.append(b);d.setAttribute('role','status');d.onclick=()=>d.remove();w.append(d);snd('level');setTimeout(()=>d.remove(),1900)}
{const e=mkEl('style');e.textContent=`#win .ms78{position:absolute;inset:0;z-index:5;display:grid;place-items:center;background:rgba(12,7,4,.78);border-radius:inherit;animation:ms78b 1.9s linear forwards}#win .ms78>div{display:grid;justify-items:center;gap:5px;animation:ms78 .42s cubic-bezier(.2,1.5,.4,1)}#win .ms78 .uic,#win .ms78 canvas{width:118px!important;height:118px!important;filter:drop-shadow(0 0 16px rgba(255,214,110,.75))}#win .ms78 b{font:400 23px/1.2 'Jua',sans-serif;color:#ffe9a8}#win .ms78 span{font:400 18px/1.2 'Jua',sans-serif;color:#b6f28a}@keyframes ms78{0%{transform:scale(.3);opacity:0}}@keyframes ms78b{82%{opacity:1}100%{opacity:0}}@media(prefers-reduced-motion:reduce){#win .ms78>div{animation:none}}
#win .crm.go78{cursor:pointer}#win .crm .fc{grid-column:1/-1;display:flex;gap:6px;align-items:center;padding:3px 0 2px 2px}#win .crm.ok{box-shadow:inset 0 0 12px rgba(150,220,90,.28)}#win .cr38.tg78{gap:4px}#win .cr38.tg78 .crm{min-height:34px;padding-top:1px;padding-bottom:1px}#win .cr38.tg78 .crm .uic{width:28px;height:28px}#win .pv78{cursor:pointer;display:grid;grid-template-columns:22px 34px minmax(0,1fr);gap:0 8px;align-items:center;min-height:38px;padding:2px 9px;border-radius:9px;background:rgba(0,0,0,.26);border:1px dashed rgba(201,162,94,.7)}#win .pv78 .uic{width:32px;height:32px}#win .pv78 i{width:18px;height:18px;border-radius:5px;border:2px solid #d9b777;font:400 15px/17px 'Jua',sans-serif;text-align:center;color:#1b0f05}#win .pv78.on{border-style:solid;border-color:#ffd84a}#win .pv78.on i{background:#ffd84a}#win .pv78 b{display:block;font:400 14.5px/1.2 'Jua',sans-serif;color:#fff}#win .pv78 small{display:block;font-size:12.2px;color:#b6f28a}#win .pv78:focus-visible{outline:2px solid #ffe066}`;document.head.append(e)}
