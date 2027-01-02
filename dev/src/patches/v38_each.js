/* ---------- 저마다 상대를 고르기 ---------- (2027-01-02 사용자, 추가할 일 0-35, 0-37)
   ① 파티가 없을 때의 다굴(0-35): 차례가 온 쪽 혼자서 가장 약하게 맞아도(피해의 .9, 막고 있으면 절반) 잡을 수 있고 다른 상대가 살아 있으면 묶음을 푼다. 먼저 친 쪽이 잡고, 남은 쪽은 tgNow 대로 살아 있는 다른 상대를 친다. 빗나가면 같은 상대를 친다.
     혼자 못 잡을 때, 마지막 한 마리, 파티가 있을 때, 다굴을 배우는 동안(GD39 gang, 합동 공격 퀘스트)은 그대로 함께 친다
   ② 특별 전투(evF40: 보스, 퀘스트의 무리, 겨루기)의 파티원(0-37): 처음은 「각자」. 파티원과 그 펫이 산 상대 가운데 저마다 고른다. 이미 쓰러뜨릴 만큼 맡은 상대(B.pl)는 피하고, 거의 쓰러진 상대와 제 원소가 이기는 상대를 먼저 본다.
     캐릭터 명령 판의 여덟째 칸 「파티: 각자」 ↔ 「파티: 같이」. 차례를 쓰지 않는다. 「같이」(B.tog40)면 전처럼 모두 내가 고른 상대를 친다. 그 전투 동안만. 상대가 하나뿐이면 보이지 않는다. 들판과 사냥터의 파티 사냥은 그대로
   ③ 사람과 겨루는 전투(0-41): 상대 사냥꾼(h38)이 모두 쓰러지면 바로 이긴다. 남은 펫은 쓰러지지 않고 선 채로 끝난다. 그 펫 몫의 경험치는 나와 나선 펫이 받는다(left41). 짐승만 나오는 전투는 그대로 */
function men41(F){let n=0;for(const f of F)if(f.id=='h38'){if(f.hp>0)return false;n++}return n>0}
function left41(F){if(!men41(F))return;const K=B.kx||(B.kx=new Map());for(const f of F)if(f.hp>0&&!f.cap){const x=foeXp(f);for(const u of new Set([S.hero,B.rp,...B.pets.filter(p=>p.hp>0)]))if(u)K.set(u,(K.get(u)||0)+x)}}
const each40=()=>!!(B&&B.ex&&B.ex.length&&!B.tog40&&evF40(B));
{const g0=gangNow;gangNow=function(a){const m=g0(a);if(!m||B.ex.length||syGk()||window.GD39&&GD39.is('gang')||!B.foes.some(f=>f!==a.tg&&f.hp>0))return m;if(pyHit(a.u,a.tg)*.9/(bx(a.tg).guard?2:1)<a.tg.hp)return m;for(const b of a.grp)if(b!==a)b.grp=null;a.grp=null;return null}}
// 이 사람이 칠 상대
function eachTg(u,al){const a=st(u),L=al.filter(f=>f.hp>0);if(L.length<2)return L[0];let b=null,bv=-9;for(const f of L){const d=st(f),p=(B.pl&&B.pl.get(f)||0)/Math.max(1,f.hp),v=(p>=1?-3:-p*.5)+(a.ea&&d.ea?(emul2(a.ea,d.ea)-1)*1.6:0)+(1-f.hp/d.mhp)*.7+Math.random()*.5;if(v>bv){bv=v;b=f}}return b}
{const t0=ggTurn;ggTurn=function(){t0();if(each40())B.al=B.fu=false}}
{const e0=exAct;exAct=function(u,al){if(!each40())return e0(u,al);const mt=B.mt;B.mt=null;let a;try{a=e0(u,al)}finally{B.mt=mt}if(a&&a.tg&&B.foes.includes(a.tg)){a.tg=eachTg(u,al)||a.tg;if(B.pl)B.pl.set(a.tg,(B.pl.get(a.tg)||0)+pyHit(u,a.tg))}return a}}
{const n0=tgNow;tgNow=function(a,al){if(a.foe||!each40()||a.u===S.hero||B.pets.includes(a.u)||!a.tg||!al.length||!B.foes.includes(a.tg)||!['atk','pskill','ph38'].includes(a.t))return n0(a,al);const G=a.grp?a.grp.filter(b=>!b.used&&b.u.hp>0):[a],me=G.find(b=>b.u===S.hero||B.pets.includes(b.u)),w=me?me.tg:a.tg,t=w&&w.hp>0?w:eachTg(a.u,al);for(const b of[a,...G])b.tg=t}}
/* 명령 판의 단추 */
{const e=mkEl('style');e.textContent=`#ui.bt #btns.cmd button.tog40{grid-column:4;grid-row:2;font-size:11px;white-space:nowrap}#ui.bt #btns.cmd button.tog40.on{outline:2px solid #b8f58a;outline-offset:-3px;border-radius:9px;color:#d6ffb8}#ui.bt #btns.cmd.n8 button:nth-child(5){grid-column:1;grid-row:2}#ui.bt #btns.cmd.n8 button:nth-child(4){grid-column:2;grid-row:2}#ui.bt #btns.cmd.n8 button:nth-child(6){grid-column:3;grid-row:2}`;document.head.append(e);
const c0=choose;choose=function(o,top){const p=c0(o,top);try{const b=$('btns');b.classList.remove('n8');if(B&&pending===b&&b.classList.contains('cmd')&&o.some(q=>q&&q.ic=='atk')&&B.ex.length&&B.foes.length>1&&evF40(B)){const x=mkEl('button',null,'tog40'),t=mkEl('span');x.type='button';const put=()=>{t.textContent='파티: '+(B.tog40?'같이':'각자');x.classList.toggle('on',!!B.tog40);x.setAttribute('aria-pressed',!!B.tog40);x.setAttribute('aria-label',B.tog40?'파티원이 나와 같은 상대를 친다':'파티원이 저마다 상대를 고른다')};put();if(UISK.icon_talk)x.append(uiIco('icon_talk','',32));x.append(t);
  x.onclick=e=>{e.stopPropagation();snd('tap');B.tog40=B.tog40?0:1;put();const w=pick(B.ex.filter(q=>q.u.hp>0))||B.ex[0],l=$('log').textContent,k=pending,s=`${nm(w.u)}: ${B.tog40?'좋아, 같이 치자!':'각자 맡을게!'}`;if(/^[^:]{1,10}: (좋아, 같이|각자 맡을게)/.test(l)===false)x.l40=l;log(s);/* 설명 칸이 없어 위쪽 한 줄로(0-56) */window.QT56&&QT56.say(s,1500);clearTimeout(x.t40);x.t40=setTimeout(()=>{if(B&&pending===k&&x.isConnected&&x.l40)log(x.l40)},1500)};
  const f=b.querySelector('.tgh39');b.insertBefore(x,f);b.classList.add('n7','n8')}}catch(e){console.warn('each',e)}return p}}
