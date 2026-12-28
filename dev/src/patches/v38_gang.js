/* ---------- 파티 다굴: 피해를 합쳐서 잡기 (12-28 밤, 사용자 요청) ----------
   전에는 짐승이 약해서 한 사람이 한 방에 잡았고, 한 사람이면 넉넉하다고 여긴 파티원들이 다른 적으로 흩어져 다굴도 안 나왔다.
   - 파티로 싸울 때 짐승의 체력을 올린다(ggTough). 혼자일 때는 그대로다. 우두머리는 v38_crowd.js 가 따로 올린다
   - 열에 여덟 차례는 파티원 모두가 기본 공격을 하고(B.al), 함께 칠지를 사람마다 따로 뽑지 않고 한 번에 뽑아(B.gu) 전체 다굴이 잘 나온다. 그 가운데 full 만큼은 넘치더라도 모두가 한 적에게 몰린다(B.fu). 순발력이 비슷해야 끼는 규칙은 그대로다
   - 셋 이상이 함께 치면 평균보다 공격력이 높은 사람의 피해가 더 커진다(ggPow). 사냥꾼은 저마다 공격형, 균형형, 방어형이다(u.rl, 결투와 대련에서는 쓰지 않는다)
   - 셋 이상이 함께 쳐서 남은 피해는 next 만큼 다음 짐승에게 이어진다(ggNext). 공격력이 높은 사람이 끼면 한 번에 둘씩 쓰러진다
   - 피해는 한 사람씩 타다닥 뜨고 합친 피해가 크게 뜬다(ggShow)
   값은 V38.pgang */
const GG38=window.V38&&V38.pgang||null,ggOn=()=>!!(GG38&&B&&B.ex&&B.ex.length);
const ggRole=i=>GG38?GG38.role[GG38.mix[(i*3+1)%GG38.mix.length]]:null;
{const s0=st;st=function(u){const s=s0(u),r=u.rl;if(r){s.mhp=Math.round(s.mhp*r.hp);s.atk=Math.round(s.atk*r.atk);s.def=Math.round(s.def*r.def)}return s}}
// 그 레벨의 보통 사냥꾼이 가진 공격력
const ggAtk=lv=>st({hero:1,vp:1,lv,a:[0,Math.round((lv-1)*3*.36),0,0],wep:CRW.gear('wep',lv),arm:'none',acc:null}).atk;
/* 짐승 한 마리의 체력 = 그 레벨 보통 사냥꾼의 한 대 × (hp[0] + hp[1] × 파티원 수). 내 장비와 펫에는 맞추지 않는다. 그래서 보통 장비면 다굴로, 좋은 장비면 둘셋이, 최고 장비면 혼자서도 한 방에 잡는다 */
function ggTough(foes,n){if(!GG38||!n||!foes.length)return;const av=f=>foes.reduce((s,q)=>s+f(q),0)/foes.length,h=Math.max(1,ggAtk(Math.round(av(q=>q.lv)))-av(q=>st(q).def)*.4),hg=MAPS[S.map]&&MAPS[S.map].hg,m=h*(GG38.hp[0]+GG38.hp[1]*n)*(hg?1:GG38.field)/av(q=>st(q).mhp);
 for(const f of foes){const t=f.t||{};f.t={...t,hp:(t.hp||1)*Math.max(1,m*rnd(...GG38.vary)),atk:(t.atk||1)*GG38.atk};f.hp=st(f).mhp}}
// 이번 차례에 다 같이 칠지, 함께 칠 때의 주사위 하나를 정한다 (pyPlan 이 차례마다 부른다)
function ggTurn(){if(!ggOn())return;B.al=Math.random()<GG38.all;B.gu=Math.random();B.fu=B.al&&Math.random()<GG38.full}
const ggRoll=()=>ggOn()&&Math.random()<GG38.same?B.gu:Math.random();
{const e0=exAct;exAct=function(u,al){const a=e0(u,al);return ggOn()&&B.al&&a&&(a.t=='pskill'&&!skd(a.k).h||a.t=='ph38'&&a.hit)?{u,t:'atk',tg:autoTg(u,al)}:a}}
const ggAvg=us=>us.reduce((s,u)=>s+st(u).atk,0)/us.length,ggPow=(us,atk,av)=>!GG38||us.length<3?1:Math.min(GG38.max,1+GG38.pow*Math.max(0,atk/av-1));
function ggShow(us,t,ps,sum){if(!GG38||ps.length<3)return false;const n=ps.length,gap=Math.min(70,420/n),av=sum/n,T=now();
 ps.forEach((p,i)=>{const s=p.dm>=av*1.3,a=(i/(n-1)-.5)*2.5;B.ft.push({u:t,t:'-'+p.dm,t0:T+i*gap,c:s?'#ffb13d':'#fff',cr:0,sz:s?26:17,life:Math.max(420,(n-i)*gap+160),jx:Math.sin(a)*92,dy:30-Math.cos(a)*24+(i%2?20:0)});if(s||i%3==0)setTimeout(()=>snd(s?'crit':'hit'),i*gap)});
 B.ft.push({u:t,t:'-'+sum,t0:T+n*gap+40,c:'#ffe04a',cr:0,sz:40,jx:0,dy:-20,lb:`다굴 ${n}명!`});if(jOn())setTimeout(()=>{if(B)JU.sh={t0:now(),a:t.hp<=0?11:7,d:320}},n*gap+40);return true}

// 다굴로 쓰러뜨리고 남은 피해를 다음 적(맨 위부터)에게 잇는다. 한 번에 chain 마리까지. 포획하려는 짐승은 건드리지 않는다
async function ggNext(us,rest){if(!ggOn()||us.length<3)return;const O=[];for(let i=0;i<GG38.chain&&(rest=Math.round(rest*GG38.next))>0;i++){const al=B.foes.filter(f=>f.hp>0&&!f.cap&&f!==B.capT);if(!al.length)break;const t=autoTg(us[0],al),h=t.hp,d=Math.max(1,bx(t).guard?Math.ceil(rest/2):rest);await sleep(150);if(!B)return;t.hp=Math.max(bMercy(t),h-d);
 B.fx.push({u:t,t0:now(),el:0,ko:t.hp<=0,gang:1});bx(t).fl=now();bx(t).rx=14;snd(t.hp<=0?'crit':'hit');B.ft.push({u:t,t:'-'+Math.min(d,h),t0:now(),c:'#ffb13d',cr:0,sz:t.hp<=0?34:26,jx:0,dy:0,lb:'이어 치기!'});hud();if(t.hp>0)break;t.gk=1;syGang();bKill(us,t);O.push(t);rest-=h}
 if(O.length){await sleep(380);if(!B)return;for(const t of O)bx(t).dt=now();snd('faint');await msg(`${O.map(nm).join(', ')}도 함께 쓰러졌다!`,500)}}
