/* ---------- v3.4 전투: 상태 이상, 명중·회피·치명타, 적과 보스의 행동, 새 기술, 빠르기 (2026-12-25) ----------
 전투 본문(battle, hit)은 apply22_v34.py 가 몇 군데만 고쳐 여기의 함수를 부른다. 규칙과 수치는 여기서만 고친다. */
// 상태 이상과 강화. t 는 이어지는 차례 수. 보스는 기절과 수면에 걸리지 않고 나머지는 절반 확률로 걸린다
const SFX={poison:{n:'독',c:'#b06be0',t:3,p:.75,say:'독에 걸렸다!'},stun:{n:'기절',c:'#ffe066',t:1,p:.5,say:'비틀거린다!'},sleep:{n:'수면',c:'#9ad0ff',t:2,p:.5,say:'잠들었다!'},
 weak:{n:'공격↓',c:'#ff9a6e',t:3,p:.85,say:'기세가 꺾였다! (공격력 감소)'},brk:{n:'방어↓',c:'#c8c8c8',t:3,p:.85,say:'빈틈이 생겼다! (방어력 감소)'},
 up:{n:'공격↑',c:'#ffb347',t:3,good:1},wall:{n:'방어↑',c:'#8fd68a',t:3,good:1}};
const sfx=u=>{const b=bx(u);return b.fx||(b.fx={})};
function bClear(us){for(const u of us){const b=bx(u);b.fx={};b.stun=0;b.guard=0;delete u.bt;delete u.chg}}
function bSt(u){const s=st(u);if(!B)return s;const f=sfx(u);if(f.weak)s.atk=Math.round(s.atk*.75);if(f.up)s.atk=Math.round(s.atk*1.25);if(f.brk)s.def=Math.round(s.def*.7);if(f.wall)s.def=Math.round(s.def*1.35);return s}
// 빗나감: 순발력 차이로 정한다 (78%~99%). 잠들었거나 기절한 상대는 피하지 못한다
function bDodge(u,t,a,d){const f=sfx(t);if(f.sleep||f.stun||bx(t).guard)return false;return Math.random()>Math.max(.78,Math.min(.99,.95+(a.spd-d.spd)*.006))}
const bCrit=(a,d)=>Math.max(.03,Math.min(.25,.06+(a.spd-d.spd)*.004));
function bWake(t){const f=sfx(t);if(f.sleep)delete f.sleep}
async function bMiss(u,t,label){log(`${nm(u)}의 ${label||'공격'}!`);snd('swing');const b=bx(u);b.lt=now();b.lx=(bx(t).x-b.x)*.4;b.ly=(bx(t).y-b.y)*.4;await sleep(240);snd('miss');B.ft.push({u:t,t:'빗나감',t0:now(),c:'#cfe3ff'});await msg(`${nm(u)}의 ${label||'공격'}! ${nm(t)}${j(nm(t),'이','가')} 재빨리 피했다.`,560)}
// 움직이지 못하는 차례인가 (기절, 수면)
async function bSkip(u){const f=sfx(u);if(f.stun){delete f.stun;await msg(`${nm(u)}${j(nm(u),'은','는')} 비틀거리느라 움직이지 못했다.`,650);return true}if(f.sleep){await msg(`${nm(u)}${j(nm(u),'은','는')} 깊이 잠들어 있다.`,600);return true}return false}
// 상태 이상 걸기
async function bFx(u,t,k){const E=SFX[k];if(!E||!t||t.hp<=0||E.good)return;const boss=B.boss&&B.foes.includes(t);let p=E.p;if(boss)p=(k=='stun'||k=='sleep')?0:p*.5;if(Math.random()>=p)return;
 sfx(t)[k]=E.t;B.ft.push({u:t,t:E.n,t0:now(),c:E.c,dy:-18});await msg(`${nm(t)}${j(nm(t),'이','가')} ${E.say}`,600)}
// 우리 편(또는 적 편) 모두에게 강화
async function bBuff(u,name,k){const E=SFX[k],team=B.foes.includes(u)?B.foes.filter(f=>f.hp>0):[...bAl(),...bRp()];for(const m of team){sfx(m)[k]=E.t+1;B.ft.push({u:m,t:E.n,t0:now(),c:E.c,dy:-18})}snd('heal');await msg(`${nm(u)}의 ${name}! ${B.foes.includes(u)?'상대':'우리 편'} 모두의 ${k=='up'?'공격력':'방어력'}이 올랐다.`,800)}
// 한 차례가 끝날 때: 독 피해, 남은 차례 줄이기
async function bRoundEnd(foes){const all=[S.hero,...B.pets,...bRp(),...bExU(),...foes].filter(u=>u.hp>0);
 for(const u of all){const f=sfx(u);if(f.poison&&u.hp>0){const boss=B.boss&&foes.includes(u),d=Math.max(1,Math.round(st(u).mhp*(boss?.03:.07)));u.hp=Math.max(0,u.hp-d);B.ft.push({u,t:'-'+d,t0:now(),c:'#c79bf0'});
   if(u.hp<=0){if(foes.includes(u))bKill([S.hero],u);if(u==B.rp)rideOff(u);bx(u).dt=now();snd('faint');await msg(`${nm(u)}${j(nm(u),'은','는')} 독을 이기지 못하고 쓰러졌다.`,650)}else await msg(`${nm(u)}${j(nm(u),'은','는')} 독으로 ${d}의 피해를 입었다.`,420)}
  for(const k in f)if(k!='stun'&&--f[k]<=0)delete f[k]}}
// 상태 표시: HP 막대 위에 작은 딱지 (독3 처럼 남은 차례를 적는다)
{const b0=bBar;bBar=function(u,b,foe,s){b0(u,b,foe,s);const f=b.fx;if(!f)return;const ks=Object.keys(f).filter(k=>SFX[k]);if(!ks.length)return;const big=foe&&B.boss,top=b.y+(big?16:9)-13;let x=b.x-ks.length*17/2;g.font='bold 9px '+FONT;g.textAlign='center';
 for(const k of ks){const E=SFX[k];g.fillStyle='rgba(30,16,8,.85)';g.fillRect(x,top-9,16,11);g.fillStyle=E.c;g.fillText(E.n.slice(0,1)+(k=='stun'?'':f[k]),x+8,top);x+=17}}}

/* ----- 새 기술 종류 -----
 poison 독, sleep 수면, weak 공격력 감소, brk 방어력 감소 (때리고 건다), wall·up 우리 편 모두 강화 (b 칸). species.js 의 kind 는 예전 여섯 가지만 받으므로
 새 종류는 넷째 기술(Lv15)로만 준다: 표(V34.skill4)에 종마다 적고, 없으면 대표 속성에 따라 정한다 */
Object.assign(KIND,{poison:{m:1.05,d:'공격하고 독을 건다 (3차례 동안 HP가 줄어든다)'},sleep:{m:.9,d:'공격하고 반쯤의 확률로 잠재운다 (맞으면 깬다)'},weak:{m:1.05,d:'공격하고 상대의 공격력을 낮춘다'},brk:{m:1.05,d:'공격하고 상대의 방어력을 낮춘다'},
 wall:{b:'wall',d:'우리 편 모두의 방어력을 올린다'},up:{b:'up',d:'우리 편 모두의 공격력을 올린다'},mega:{m:2.6,d:'한 마리에게 엄청난 공격'},storm:{m:1.15,d:'적 모두를 세게 공격'}});
const SK4E={땅:['독가시 뿌리기','poison'],물:['기세 꺾는 물보라','weak'],불:['껍질 녹이는 열기','brk'],바람:['졸음 바람','sleep']};
function sk4(id){const s=SP[id];if(!s||id=='lord')return[];const t=V34.skill4&&V34.skill4[id];const q=t||(s.def>=s.atk&&s.def>=s.spd+3?[s.n+'의 버팀','wall']:SK4E[s.el]);return q&&KIND[q[1]]?[[q[0],q[1],SACRED.includes(id)?13:15,q[2]]]:[]}
// 나루의 새 기술 (레벨이 오르면 배운다)
HSK.push({lv:12,n:'다리 걸기',tgt:1,m:1.2,fx:'stun'},{lv:16,n:'기합',buff:'up'},{lv:20,n:'갑옷 깨기',tgt:1,m:1.45,fx:'brk'},{lv:26,n:'회오리 베기',all:1,m:1.3});

/* ----- 길들이기: 희귀한 짐승일수록 어렵고, 잠들었거나 독에 걸렸으면 쉽다 ----- */
const CAPR=[1,1,1,.95,.85,.75,.6];
function capMod(t){const f=B?sfx(t):{};return(CAPR[rar(t.id)]||1)*(f.sleep?1.5:f.stun?1.25:1)*(f.poison?1.1:1)*(B&&B.lure?1.5:1)}

/* ----- 적의 행동 -----
 야생: 가끔 자기 종의 기술을 쓴다 (상태 이상 포함). 한 방 기술은 1.6배까지만. 보스: 패턴표(B.bp)가 있으면 그것을 따른다.
 패턴표 {acts:차례마다 움직이는 횟수, sk:[{n,kind:'one'|'all'|'heal'|'buff'|'atk',m,fx,w:뽑힐 비중,under:HP 비율 아래에서만,charge:'모으는 글'}],
        every:{n:몇 차례마다, ...기술}, phase:[{hp:비율,msg,fx,heal}]} */
const foeTg=al=>Math.random()<.3?al.slice().sort((p,q)=>p.hp-q.hp)[0]:pick(al);
async function foeAct(u,a,al,boss,opt){if(!al.length)return;
 if(boss&&B.bp){for(let i=0;i<(B.bp.acts||1);i++){const live=bAl();if(u.hp<=0||!live.length||S.hero.hp<=0)return;await bossAct(u,live,B.bp)}return}
 if(boss){if(a.t=='skill'){for(const t of al)if(t.hp>0)await hit(u,t,1.1,SP[u.id].sk)}else await hit(u,pick(al),1);return}
 if(a.t!='skill')return hit(u,foeTg(al),1);
 const ks=skills(u).filter(q=>u.lv>=q[2]),q=ks.length?pick(ks):null;if(!q)return hit(u,pick(al),1.5,SP[u.id].sk);const kd=skd(q),k=q[1];
 if(kd.b)return bBuff(u,q[0],kd.b);
 if(kd.h){const fr=B.foes.filter(f=>f.hp>0).sort((p,r)=>p.hp/st(p).mhp-r.hp/st(r).mhp)[0],m=st(fr).mhp;if(fr.hp<m*.65){const v=Math.min(m-fr.hp,Math.round(m*kd.h*.7));fr.hp+=v;snd('heal');B.ft.push({u:fr,t:'+'+v,t0:now(),c:'#9f9'});return msg(`${nm(u)}의 ${q[0]}! ${nm(fr)}의 HP가 ${v} 회복되었다.`,800)}return hit(u,foeTg(al),1.4,SP[u.id].sk)}
 if(k=='all'||k=='storm'){for(const t of al)if(t.hp>0&&u.hp>0)await hit(u,t,kd.m*.8,q[0],1);return}
 const t=foeTg(al),h0=t.hp;await hit(u,t,Math.min(kd.m,1.6),q[0],1);
 if(k=='drain'){const v=Math.min(st(u).mhp-u.hp,Math.round((h0-t.hp)/2));if(v>0&&u.hp>0){u.hp+=v;B.ft.push({u,t:'+'+v,t0:now(),c:'#9f9'})}}else if(SFX[k]&&t.hp>0)await bFx(u,t,k)}
async function bossAct(u,al,P){const m=st(u).mhp,r=u.hp/m;
 for(const ph of P.phase||[])if(!u['ph'+ph.hp]&&r<ph.hp){u['ph'+ph.hp]=1;snd('roar',1.6);await msg(ph.msg,1300);if(ph.fx)sfx(u)[ph.fx]=ph.t||4;if(ph.heal){const v=Math.round(m*ph.heal);u.hp=Math.min(m,u.hp+v);B.ft.push({u,t:'+'+v,t0:now(),c:'#9f9'})}}
 let s=null;if(u.chg){s=u.chg;u.chg=null}else{u.bt=(u.bt||0)+1;if(P.every&&u.bt%P.every.n==0)s=P.every;else{const pool=(P.sk||[]).filter(q=>!q.under||r<q.under);let w=pool.reduce((x,q)=>x+(q.w||1),0),x=Math.random()*w;for(const q of pool){x-=q.w||1;if(x<0){s=q;break}}}
  if(s&&s.charge){u.chg={...s,charge:0};snd('roar',1.3);return msg(`${nm(u)}${j(nm(u),'이','가')} ${s.charge}`,1000)}}
 if(!s||s.kind=='atk')return hit(u,foeTg(al),1);
 if(s.kind=='buff')return bBuff(u,s.n,s.fx);
 if(s.kind=='heal'){const v=Math.min(m-u.hp,Math.round(m*(s.m||.12)));u.hp+=v;snd('heal');B.ft.push({u,t:'+'+v,t0:now(),c:'#9f9'});return msg(`${nm(u)}의 ${s.n}! HP가 ${v} 회복되었다.`,850)}
 if(s.kind=='all'){for(const t of al)if(t.hp>0&&u.hp>0){await hit(u,t,s.m,s.n,1);if(s.fx&&t.hp>0)await bFx(u,t,s.fx)}return}
 const t=foeTg(al);await hit(u,t,s.m,s.n,1);if(s.fx&&t.hp>0)await bFx(u,t,s.fx)}

/* ----- 싸움 시작과 끝에 끼워 넣기: 만난 종 기록, 상태 지우기, 보스 패턴 ----- */
{const b0=battle;battle=function(foes,boss,opt={}){for(const f of foes)if(SP[f.id])S.sn[f.id]=1;bClear([S.hero,...S.pets,...foes]);const p=b0(foes,boss,opt);if(B){B.bp=opt.bp||null;B.opt=opt;$('bsp').textContent='빠르기 ×'+S.bs}return p}}

/* ----- 싸움 빠르기 (1, 1.5, 2, 3배). 싸움 화면 왼쪽 위의 단추와 메뉴의 「자동 사냥」에서 바꾼다 ----- */
{const e=mkEl('button','빠르기 ×1');e.id='bsp';e.style.cssText='position:absolute;left:calc(8px + var(--sl,0px));top:8px;z-index:3;font:400 13px Jua,sans-serif;padding:5px 10px;border-radius:14px;border:2px solid #6b4a30;background:rgba(40,24,14,.82);color:#ffe9a8;display:none';
 e.onclick=ev=>{ev.stopPropagation();const L=[1,1.5,2,3];S.bs=L[(L.indexOf(S.bs)+1)%L.length];e.textContent='빠르기 ×'+S.bs;snd('tap');save()};$('ui').append(e);
 const u0=ui;ui=function(){u0();e.style.display=B?'block':'none'}}

/* ----- 자동 전투 판단 (기술, 회복, 강화, 상태 이상) ----- */
autoHero=function(al){const h=S.hero,s=st(h),o=S.ao,low=(o.hp||35)/100;
 if(h.hp<s.mhp*low){const k=o.herb?autoHerb(h):'';if(k)return{t:'item',it:k,tg:h};const hs=HSK.find(q=>q.heal);if(hs&&h.lv>=hs.lv)return{t:'skill',sk:hs};if(!B.boss&&h.hp<s.mhp*.25)return{t:'run'}}
 if(o.herb){const p=[...B.pets,...bRp()].find(p=>p.hp>0&&p.hp<st(p).mhp*Math.min(.3,low));if(p){const k=autoHerb(p);if(k)return{t:'item',it:k,tg:p}}const dn=o.herb&&(S.inv.feather||0)>0&&B.boss&&S.pets.find(p=>p.hp<=0&&B.pets.length<B.pmax);if(dn)return{t:'item',it:'feather',tg:dn}}
 if(o.sk){const ks=HSK.filter(q=>h.lv>=q.lv&&!q.heal),bf=ks.find(q=>q.buff);if(bf&&B.boss&&!sfx(h).up)return{t:'skill',sk:bf};
  const all=ks.filter(q=>q.all).sort((a,b)=>b.m-a.m)[0];if(all&&al.length>=3)return{t:'skill',sk:all};
  const tg=autoTg(h,al),one=ks.filter(q=>q.tgt).sort((a,b)=>b.m-a.m),st1=one.find(q=>q.fx&&!sfx(tg)[q.fx]&&B.boss&&q.fx!='stun');if(st1)return{t:'skill',sk:st1,tg};if(one[0])return{t:'skill',sk:one[0],tg}}
 return{t:'atk',tg:autoTg(h,al)}};
autoPet=function(p,al){const ks=S.ao.sk?skills(p).filter(q=>p.lv>=q[2]):[],team=[S.hero,...B.pets,...bRp()].filter(u=>u.hp>0),K=q=>skd(q);
 const mend=ks.find(q=>K(q).h);if(mend&&team.some(u=>u.hp<st(u).mhp*.5))return{u:p,t:'pskill',tg:0,k:mend};
 const bf=ks.find(q=>K(q).b);if(bf&&(B.boss||al.length>=3)&&!sfx(p)[K(bf).b])return{u:p,t:'pskill',tg:0,k:bf};
 const all=ks.filter(q=>q[1]=='all'||q[1]=='storm').sort((a,b)=>K(b).m-K(a).m)[0];if(all&&al.length>=3)return{u:p,t:'pskill',tg:0,k:all};
 const tg=autoTg(p,al),one=ks.filter(q=>K(q).m&&q[1]!='all'&&q[1]!='storm'),fxs=one.find(q=>SFX[q[1]]&&!sfx(tg)[q[1]]&&tg.hp>st(tg).mhp*.5&&!(B.boss&&(q[1]=='stun'||q[1]=='sleep')));if(fxs)return{u:p,t:'pskill',tg,k:fxs};
 const best=one.sort((a,b)=>K(b).m-K(a).m)[0];if(best)return{u:p,t:'pskill',tg,k:best};return{u:p,t:'atk',tg}};
autoMenu=async function(){for(;;){const o=S.ao;log('자동 사냥\n자동 이동은 마을 밖에서 돌아다니며 싸움을 걸고, 자동 전투는 싸움을 알아서 한다. 따로 켜고 끈다.\n'+`자동 전투: ${o.bt?'켬':'끔'} · 기술: ${o.sk?'쓴다':'아낀다'} · 약초: ${o.herb?'알아서 쓴다':'쓰지 않는다'} · 처음 보는 짐승: ${o.tame?'직접 싸운다':'그냥 싸운다'}\n회복 기준: HP ${o.hp||35}% 아래 · 싸움 빠르기: ×${S.bs}`);
 const i=await choose([{t:'자동 이동 시작',dis:!MAPS[S.map].enc},`자동 전투 ${o.bt?'끄기':'켜기'}`,`기술 ${o.sk?'아끼기':'쓰기'}`,`약초 ${o.herb?'쓰지 않기':'알아서 쓰기'}`,`처음 보는 짐승 ${o.tame?'그냥 싸우기':'직접 싸우기'}`,`회복 기준 바꾸기 (${o.hp||35}%)`,`싸움 빠르기 바꾸기 (×${S.bs})`,'닫기']);
 if(i==7||i<0)return;if(i==0){mode='map';idle();autoSet(1);return}
 if(i==5){const L=[25,35,50,65];o.hp=L[(L.indexOf(o.hp||35)+1)%L.length]}else if(i==6){const L=[1,1.5,2,3];S.bs=L[(L.indexOf(S.bs)+1)%L.length]}else{const k=['bt','sk','herb','tame'][i-1];o[k]=o[k]?0:1}save()}};
window.V34ON=1; // 여기까지 읽혔으면 넷째 기술을 쓴다 (종 등록부가 먼저 skills() 를 부르기 때문에 깃발로 가린다)
