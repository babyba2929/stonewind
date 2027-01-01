/* ---------- 파티 다굴: 피해를 합쳐서 잡기 (12-28 밤, 사용자 요청) ----------
   전에는 짐승이 약해서 한 사람이 한 방에 잡았고, 한 사람이면 넉넉하다고 여긴 파티원들이 다른 적으로 흩어져 다굴도 안 나왔다.
   - 파티로 싸울 때 짐승의 체력을 올린다(ggTough). 혼자일 때는 그대로다. 우두머리는 v38_crowd.js 가 따로 올린다
   - 열에 여덟 차례는 파티원 모두가 기본 공격을 하고(B.al), 함께 칠지를 사람마다 따로 뽑지 않고 한 번에 뽑아(B.gu) 전체 다굴이 잘 나온다. 그 가운데 full 만큼은 넘치더라도 모두가 한 적에게 몰린다(B.fu). 순발력이 비슷해야 끼는 규칙은 그대로다
   - 셋 이상이 함께 치면 평균보다 공격력이 높은 사람의 피해가 더 커진다(ggPow). 사냥꾼은 저마다 공격형, 균형형, 방어형이다(u.rl, 결투와 대련에서는 쓰지 않는다)
   - 우리 편이 넉넉히 세면(모두 치면 much 배가 넘으면) 한 적에게 다 몰리지 않고 두 무리로 나뉘어 둘을 잡는다(ggAll). 맨 위 적을 맡은 무리가 먼저 친다(ggSort)
   - 빠른 짐승이 나오는 던전에서도 다굴이 나오게, 짐승보다 느려서 깎이는 몫은 파티일 때 slow 까지만 깎는다(ggSlow)
   - 피해는 한 사람씩 타다닥 뜨고 합친 피해가 크게 뜬다(ggShow)
   값은 V38.pgang */
const GG38=window.V38&&V38.pgang||null,ggOn=()=>!!(GG38&&B&&B.ex&&B.ex.length);
const ggRole=i=>GG38?GG38.role[GG38.mix[(i*3+1)%GG38.mix.length]]:null;
{const s0=st;st=function(u){const s=s0(u),r=u.rl;if(r){s.mhp=Math.round(s.mhp*r.hp);s.atk=Math.round(s.atk*r.atk);s.def=Math.round(s.def*r.def)}return s}}
// 그 레벨의 보통 사냥꾼이 가진 공격력
const ggAtk=lv=>st({hero:1,vp:1,lv,a:[0,Math.round((lv-1)*3*.36),0,0],wep:CRW.gear('wep',lv),arm:'none',acc:null}).atk;
/* 짐승 한 마리의 체력 = 그 레벨 보통 사냥꾼의 한 대 × (hp[0] + hp[1] × 파티원 수). 내 장비와 펫에는 맞추지 않는다. 그래서 보통 장비면 다굴로, 좋은 장비면 둘셋이, 최고 장비면 혼자서도 한 방에 잡는다 */
function ggTough(foes,n){if(!GG38||!n||!foes.length)return;const av=f=>foes.reduce((s,q)=>s+f(q),0)/foes.length,h=Math.max(1,ggAtk(Math.round(av(q=>q.lv)))-av(q=>st(q).def)*.4),hg=MAPS[S.map]&&MAPS[S.map].hg,m=h*(GG38.hp[0]+GG38.hp[1]*n)*(hg?1:GG38.field)/av(q=>st(q).mhp);
 for(const f of foes){const t=f.t||{};f.t={...t,hp:(t.hp||1)*Math.max(1,m*(Math.random()<GG38.weak[0]?rnd(GG38.weak[1],GG38.weak[2]):rnd(...GG38.vary))),atk:(t.atk||1)*(GG38.atk[0]+GG38.atk[1]*n)};f.hp=st(f).mhp}}
// 이번 차례에 다 같이 칠지, 함께 칠 때의 주사위 하나를 정한다 (pyPlan 이 차례마다 부른다)
function ggTurn(){if(!ggOn())return;B.al=Math.random()<GG38.all;B.gu=Math.random();B.fu=B.al&&Math.random()<GG38.full}
// 모두가 맨 위 적을 치면 너무 넘치는지 (넘치면 나눠 친다). acts 는 나와 내 펫이 할 일
function ggAll(acts){if(!ggOn()||!B.fu||!B.mt)return;let d=0;for(const a of acts)if(a.t=='atk')d+=pyHit(a.u,B.mt);for(const e of B.ex)for(const u of[e.u,e.pet])if(u&&u.hp>0)d+=pyHit(u,B.mt);if(d>B.mt.hp*GG38.much)B.fu=false}
// 맨 위 적을 맡은 무리의 첫 사람이 다른 무리보다 앞에 오게 자리를 바꾼다
function ggSort(acts){if(!ggOn()||!B.mt)return;const i=acts.findIndex(a=>a.grp&&a.tg==B.mt),k=acts.findIndex(a=>a.grp&&a.tg!=B.mt);if(k>=0&&i>k)[acts[i],acts[k]]=[acts[k],acts[i]]}
const ggSlow=v=>ggOn()?Math.max(GG38.slow,v):v,ggHi=h=>ggOn()?GG38.hi:h;
const ggRoll=()=>ggOn()&&Math.random()<GG38.same?B.gu:Math.random();
{const e0=exAct;exAct=function(u,al){const a=e0(u,al);return ggOn()&&B.al&&a&&(a.t=='pskill'&&!skd(a.k).h||a.t=='ph38'&&a.hit)?{u,t:'atk',tg:autoTg(u,al)}:a}}
const ggAvg=us=>us.reduce((s,u)=>s+st(u).atk,0)/us.length,ggPow=(us,atk,av)=>!GG38||us.length<3?1:Math.min(GG38.max,1+GG38.pow*Math.max(0,atk/av-1));
function ggShow(us,t,ps,sum,em=1){if(!GG38||ps.length<3)return false;const n=ps.length,gap=Math.min(70,420/n),av=sum/n,T=now();
 ps.forEach((p,i)=>{const s=p.dm>=av*1.3,a=(i/(n-1)-.5)*2.5;B.ft.push({u:t,t:'-'+p.dm,t0:T+i*gap,c:s?'#ffb13d':'#fff',cr:0,sz:s?26:17,life:Math.max(420,(n-i)*gap+160),jx:Math.sin(a)*92,dy:30-Math.cos(a)*24+(i%2?20:0)});if(s||i%3==0)setTimeout(()=>snd(s?'crit':'hit'),i*gap)});
 B.ft.push({u:t,t:'-'+sum,t0:T+n*gap+40,c:em<=EBAD?'#a9c8ea':'#ffe04a',cr:0,sz:em>=EGOOD?50:em<=EBAD?32:40,jx:0,dy:-20,lb:`다굴 ${n}명!`});if(jOn())setTimeout(()=>{if(B)JU.sh={t0:now(),a:t.hp<=0?11:7,d:320}},n*gap+40);return true}
// 파티로 싸울 때 우두머리의 체력 배수 (들판·이야기·사냥터 모두)
function crBoss(n){return 1+CRD.boss*Math.min(2,n)+(CRD.boss2||CRD.boss)*Math.max(0,n-2)}
