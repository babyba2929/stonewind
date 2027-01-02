/* ---------- 큰 기술 막아 내기 ---------- (2027-01-02, 추가할 일 0-83)
   보스는 큰 기술을 쓰기 한 턴 앞에 몸짓을 보인다(자료의 charge). 그 글을 위쪽 한 줄로 보여 주고, 터질 때까지 이름 앞에 빨간 느낌표를 단다
   그 턴에 「방어」하면 반이 아니라 V38.brace 만큼(넷에 하나)만 맞는다. 보통 공격을 방어하면 전처럼 반
   맞는 셈의 2 를 brN() 으로 바꾼 것은 apply26_v38.py. 거대 보스(v37_giant.js)도 같다 */
const brN=()=>B&&B.br83?V38.brace:2;
{const a0=bossAct;bossAct=async function(u,al,P){const c=u.chg;if(c)B.br83=u;try{return await a0.call(this,u,al,P)}finally{if(B)B.br83=0;if(B&&u.chg&&u.chg!==c&&u.hp>0)brSay(u)}}}
function brSay(u){const q=((B.bp&&B.bp.sk)||[]).find(q=>q.n==u.chg.n&&q.charge)||(B.bp&&B.bp.every&&B.bp.every.n2==u.chg.n?B.bp.every:null);if(q&&!(B.opt&&B.opt.giant))QT56.say(`${nm(u)}${j(nm(u),'이','가')} ${q.charge}`,2600)}
// 이름 앞의 느낌표
{const t0=foeTag;foeTag=function(u){t0(u);if(!u.chg||u.hp<=0||B.opt&&B.opt.giant)return;const q=foeTags().get(u);if(!q)return;const[,,x,y,,,fs]=q,r=fs*.72,k=reduce?1:1+.14*Math.sin(now()/130);g.save();g.translate(x-r-4,y-fs*.36);g.scale(k,k);g.beginPath();g.arc(0,0,r,0,7);g.fillStyle='#d8321f';g.fill();g.lineWidth=2;g.strokeStyle='#fff3d8';g.stroke();g.fillStyle='#fff';g.textAlign='center';g.font=`${Math.round(fs*1.05)}px ${FONT}`;g.fillText('!',0,fs*.37);g.restore()}}
