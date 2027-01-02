/* ---------- 큰 기술 막아 내기 ---------- (2027-01-02, 추가할 일 0-83)
   보스는 큰 기술을 쓰기 한 턴 앞에 몸짓을 보인다(자료의 charge). 그 글을 위쪽 한 줄로 보여 주고, 터질 때까지 이름 앞에 빨간 느낌표를 단다
   그 턴에 「방어」하면 반이 아니라 V38.brace 만큼(넷에 하나)만 맞는다. 보통 공격을 방어하면 전처럼 반
   맞는 셈의 2 를 brN() 으로 바꾼 것은 apply26_v38.py. 거대 보스(v37_giant.js)도 같다 */
const brN=()=>B&&B.br83?V38.brace:2;
{const a0=bossAct;bossAct=async function(u,al,P){const c=u.chg;if(c)B.br83=u;try{return await a0.call(this,u,al,P)}finally{if(B)B.br83=0;if(B&&u.chg&&u.chg!==c&&u.hp>0)brSay(u)}}}
function brSay(u){const q=((B.bp&&B.bp.sk)||[]).find(q=>q.n==u.chg.n&&q.charge)||(B.bp&&B.bp.every&&B.bp.every.n2==u.chg.n?B.bp.every:null);if(q&&!(B.opt&&B.opt.giant))QT56.say(`${nm(u)}${j(nm(u),'이','가')} ${q.charge}`,2600)}
// 이름 앞의 느낌표
{const t0=foeTag;foeTag=function(u){t0(u);if(!u.chg||u.hp<=0||B.opt&&B.opt.giant)return;const q=foeTags().get(u);if(!q)return;const[,,x,y,,,fs]=q,r=fs*.72,k=reduce?1:1+.14*Math.sin(now()/130);g.save();g.translate(x-r-4,y-fs*.36);g.scale(k,k);g.beginPath();g.arc(0,0,r,0,7);g.fillStyle='#d8321f';g.fill();g.lineWidth=2;g.strokeStyle='#fff3d8';g.stroke();g.fillStyle='#fff';g.textAlign='center';g.font=`${Math.round(fs*1.05)}px ${FONT}`;g.fillText('!',0,fs*.37);g.restore()}}
/* ----- 지면 길이 보이게 ----- 이야기 싸움에서 졌을 때의 한 줄. 지금 통하는 것만 차례로: 못 막은 큰 기술 → 이기는 원소의 펫 → 만들 수 있는 더 센 장비 → 강화 → 레벨. 같은 싸움에 또 지면 다음 것. 저장하지 않는다 */
const WAY83=(()=>{const EL={e:'땅',w:'물',f:'불',a:'바람'},WIN={w:'e',f:'w',a:'f',e:'a'},el=k=>{const e=SP[k]&&SP[k].el;return Object.keys(EL).find(q=>EL[q]==e)||''};
 let hit=0,nth=0,last='',done='',at=0;const b0=battle;battle=async function(f,b,o={}){hit=0;at++;return b0.apply(this,arguments)};
 const f0=flyHp;flyHp=function(t,d){if(B&&B.br83&&!B.foes.includes(t)&&!bx(t).guard)hit++;return f0(t,d)};
 const ways=()=>{const L=[],F=(ST40.foes||[]).map(u=>u=='h38'?'':el(u)).filter(Boolean),c={};for(const k of F)c[k]=(c[k]|0)+1;const k=Object.keys(c).sort((a,b)=>c[b]-c[a])[0],pt=activePet(),lv=S.hero.lv;
  if(hit)L.push('몸을 움츠리면 큰 기술이 온다. 그때 「방어」하면 거의 안 다친다.');
  if(k&&WIN[k]&&(!pt||el(pt.id)!=WIN[k]))L.push(`${EL[WIN[k]]}${j(EL[WIN[k]],'은','는')} ${EL[k]}${j(EL[k],'을','를')} 이긴다. ${EL[WIN[k]]} 펫을 앞세워 보자.`);
  if(mkOn()&&V34.craft.some(r=>{const[t,g]=r.out,G=EK39[t]&&GXO(t)&&GT[t][g];return G&&mkCan(r)&&(G.lv||0)<=lv&&(G.v||0)>(GT[t][S.hero[t]]||{v:0}).v*1.05&&!gOwn(t,g)}))L.push('재료를 모아 장비를 만들면 훨씬 세진다.');
  else if(enOn()&&['wep','arm'].some(t=>enOn(t)&&enhN(EK39[t]+S.hero[t])<3))L.push('장비를 강화하면 더 오래 버틴다.');
  L.push('레벨을 둘이나 셋 올리고 다시 오자.');return L};
 const t0=ST40.tip;ST40.tip=()=>{const k=(ST40.foes||[]).join();if(at==done.at)return done.t;const L=ways();if(k!=last){last=k;nth=0}const t=L[nth++%L.length];done={at,t};return t};
 return{ways,old:t0}})();
