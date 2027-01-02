/* ---------- 전투 화면 비우기 ---------- (2027-01-02 사용자, 추가할 일 0-55, 0-56, 0-57, 0-59)
   1. 아래쪽 설명 칸이 없다(0-56): 공격, 피해, 쓰러짐, 다굴, 「무엇을 할까?」는 보이지 않는다. 글은 전처럼 #log 에 적히고(검사와 다른 코드가 읽는다) 칸만 숨긴다
      눈으로 알 수 없는 것만 화면 가운데 위에 한 줄(QT56.say): 포획과 도망, 기술 이름, 독·잠·기절·석화, 기력 모자람, 보스가 기를 모으는 것과 말. 무엇을 보일지는 아래의 N
      이야기 사람의 말(talk)과 졌을 때의 「눈앞이 캄캄해졌다…」(QT56.brief)는 대화창 모양으로 보인다
   2. 도감, 캐릭터, 가방, 펫 단추를 숨기고 「자동」만 남긴다. 빈자리까지 우리 팀이 내려선다(0-59). 파티가 넷 이상이면 form.big.us, 그보다 적으면 form.dn. 상대의 자리와 크기는 그대로
      파티원의 이름은 머리 위가 아니라 막대 아래 한 줄(체력 숫자 대신)
   3. 내가 쓰러지면 누워서 파티를 기다린다. 단추는 없다(0-55). 갇히지 않게: 누운 지 여섯 차례가 지나면 서로의 공격이 차례마다 세지고 파티원은 더 돌보지 않는다(late55)
   4. 전투가 끝날 때 누워 있거나 날아간 쪽은 그 판의 경험치가 없다(0-57). 결과에 「쓰러짐」. 스톤, 재료, 퀘스트의 보상은 그대로 */
const QT56=window.QT56=(()=>{let tk=0,nt=0,el=null;const F=V38.calm,U=()=>$('ui');
 {const s=mkEl('style');s.textContent=`#ui.q56 #dlg{display:none!important}#ui.bt #lkb38>button:not(#auto){display:none!important}
#nt56{position:absolute;left:50%;top:calc(var(--st) + 46px);transform:translateX(-50%);z-index:8;max-width:min(70%,430px);padding:6px 18px;border-radius:12px;background:rgba(43,24,12,.94);border:2px solid #a9814a;color:#fff3d8;font:400 17px/1.3 'Jua',sans-serif;text-align:center;white-space:pre-line;word-break:keep-all;pointer-events:none}#nt56[hidden]{display:none}#ui.bt.cmdm #mid>#toast{position:relative;left:calc(-150px*var(--k))}#nt56.c{left:calc((100% - 300px*var(--k))/2);max-width:calc(100% - 300px*var(--k) - 30px)}`;document.head.append(s)}
 const say=(t,ms=F.ms)=>{if(!t)return;if(!el){el=mkEl('div');el.id='nt56';el.setAttribute('role','status');U().append(el)}el.textContent=hnm(t);el.classList.toggle('c',!!(pending&&pending.classList.contains('cmd')));el.hidden=false;clearTimeout(nt);nt=setTimeout(()=>{el.hidden=true},ms)},off=()=>{if(el)el.hidden=true};
 // 보이는 글: [고르는 글, 바꿔 적을 글(없으면 그대로), 보이는 시간]
 const bad=new Set(['poison','sleep','stun','stone'].map(k=>SFX[k]&&SFX[k].say).filter(Boolean)),N=[[/^무사히 도망쳤다/,'도망쳤다'],[/^뒤로 물러났다/,'물러났다'],[/^도망치지 못했다/,'도망치지 못했다'],[/도망칠 수 없다/,'여기서는 도망칠 수 없다'],
  [/^아직 경계하고 있다/,'포획 실패! 조금 더 약하게 만들자',1600],[/^([^]*?)[이가] 다가와 손에 머리를 비볐다![^]*Lv(\d+)/,m=>`포획 성공! Lv${m[2]} ${m[1]}`,1600],[/^포획하려던 짐승은/,'포획하려던 짐승이 쓰러졌다'],
  [/포획할 수 없다|포획할 때가 아니다|가득 찼다|기술이 없다|모자라다|통하지 않는다|아이템이 없다|상대가 없다|약을 쓰지 못했다|잠들지 않았다|마리가 잠들었다|돌이 되었다!$/],[/직접 한다/,null,2400]];
 const pick56=t=>{if(typeof t!='string')return null;if(B&&B.opt&&t===B.opt.nocap)return[t];for(const q of bad)if(t.endsWith(q))return[t];for(const[r,x,ms]of N){const m=r.exec(t);if(m)return[typeof x=='function'?x(m):x||t,ms]}return null};
 // 보이지 않는 글을 기다리던 시간: 움직임이 따로 없는 것만 줄인다
 const CUT=[[/막을 준비를 했다/,220],[/움직이지 못/,320],[/잠들어 있다/,320],[/전투에서 이겼다/,500],[/땅으로 내려섰다/,600],[/회복되었다|회복했다/,650],[/올랐다\.$/,650]];
 const cut=(t,ms)=>{for(const[r,v]of CUT)if(r.test(t))return Math.min(ms,v);return ms};
 const upd=()=>{const u=U(),cm=!!(pending&&pending.classList.contains('cmd'));u.classList.toggle('q56',!!B&&!tk&&!(B.won&&pending&&!cm&&!B.tg));if(el&&!el.hidden)el.classList.toggle('c',!!B&&cm)};
 {const u0=ui;ui=function(){const r=u0.apply(this,arguments);upd();return r}}
 {const m0=msg;msg=async function(t,ms=750){if(!B||tk)return m0.call(this,t,ms);const q=pick56(t);if(q)say(q[0],q[1]||F.ms);upd();return m0.call(this,t,q?ms:cut(String(t),ms))}}
 {const t0=talk;talk=async function(L){if(!B)return t0.call(this,L);tk++;upd();try{return await t0.call(this,L)}finally{tk--;upd()}}}
 {const b0=battle;battle=async function(){off();try{return await b0.apply(this,arguments)}finally{tk=0;upd()}}}
 // 기술 이름. 파티원의 것은 적지 않는다
 {const c0=cast38;cast38=async function(u,n,k){if(B&&n&&!B.ex.some(e=>e.u==u||e.pet==u))say(u===S.hero?n:`${nm(u)}의 ${n}`);return c0(u,n,k)}}
 // 풀림
 const FR={poison:['의 독이 풀렸다'],sleep:['잠에서 깼다',1],stone:['다시 움직인다',1]},free=L=>{for(const k in FR){const M=L.filter(q=>q[1]==k).map(q=>q[0]);if(!M.length)continue;const a=nm(M[0]),w=M.length>1?`${a} 외 ${M.length-1}마리`:a;say(FR[k][1]?`${w}${j(w,'이','가')} ${FR[k][0]}`:w+FR[k][0]);return}};
 {const e0=bRoundEnd;bRoundEnd=async function(f){const A=[S.hero,...B.pets,...bRp(),...bExU(),...f],H=A.flatMap(u=>Object.keys(FR).filter(k=>u.hp>0&&sfx(u)[k]).map(k=>[u,k])),r=await e0(f);if(B)free(H.filter(([u,k])=>u.hp>0&&!sfx(u)[k]));return r}}
 {const w0=bWake;bWake=function(t){if(B&&t.hp>0&&sfx(t).sleep)free([[t,'sleep']]);return w0(t)}}
 // 대화창 모양으로 잠깐 보이고 저절로 넘어간다. 누르면 바로
 const brief=async(t,ms=F.lose)=>{if(!B)return;tk++;upd();log(t);ui();let hit=0;const f=()=>{hit=1};await sleep(reduce?0:250);addEventListener('pointerdown',f,true);addEventListener('keydown',f,true);for(let i=0;i<ms/50&&!hit;i++)await sleep(50);removeEventListener('pointerdown',f,true);removeEventListener('keydown',f,true);tk--;upd()};
 return{say,off,brief,upd,pick:pick56,on:()=>el&&!el.hidden?el.textContent:''}})();
/* ----- 우리 팀 내려서기 ----- 화면의 배율과 상대의 자리는 전과 같게 재고(bFit), 그다음에 우리 쪽만 내린다 */
// 화면의 단추 크기를 그림판의 단위로: 단추는 css 픽셀, 그림판은 W 로 그린다
const lbZ56=()=>W/(stage.clientWidth||W)*(parseFloat(getComputedStyle(stage).getPropertyValue('--k'))||1);
const dn59=()=>{if(!B||W<600)return;const z=bZ(),L=[S.hero,...B.pets,...bExU()];if(B.ex.length>=3){/* 맨 오른쪽 사람이 「자동」 단추에 닿으면 우리 팀만 왼쪽으로 */
  const k=lbZ56(),bx0=W-k*(66+12),by0=H-k*(64+10),R=L.filter(u=>u.hero).map(u=>{const b=bx(u);return[bX()+(b.x-360+30)*z,bY()+(b.y-250+34)*z]}).filter(p=>p[1]>by0).map(p=>p[0]-bx0),d=Math.max(0,...R)/z;if(d)for(const u of L)bx(u).x-=Math.min(90,d);return}
 const low=Math.max(...L.map(u=>bx(u).y+(u==S.hero&&B.rp?44:30))),room=(H*.985-bY())/z+250-low,d=Math.max(0,Math.min(V38.form.dn||0,room));for(const u of L)bx(u).y+=d};
{const p0=place;place=function(){const r=p0.apply(this,arguments);try{dn59()}catch(e){console.warn('dn59',e)}return r}}
/* ----- 내가 누운 뒤 ----- */
function late55(){if(!B||S.hero.hp>0||!B.ex.length){if(B)B.dn55=0;return 1}if(!B.dn55)B.dn55=B.round;const n=B.round-B.dn55-V38.calm.late;return n>0?Math.pow(1+V38.calm.up,n):1}
{const b0=bSt;bSt=function(u){const s=b0(u),k=late55();if(k>1)s.atk=Math.round(s.atk*k);return s}}
{const e0=exAct;exAct=function(u,al){const a=e0(u,al);return a&&a.t=='ph38'&&!a.hit&&late55()>1?{u,t:'atk',tg:autoTg(u,al)}:a}}
// 돌보려던 사람이 그 사이 쓰러졌으면 내게 쓰던 것: 누운 나를 일으켜 버리지 않게 서 있는 사람을 돌본다. 없으면 친다
{const h0=window.ph38;window.ph38=async function(u,a,tf){if(!a.hit&&!(a.tg&&a.tg.hp>0)){const L=bAl().filter(q=>q.hp<st(q).mhp).sort((p,q)=>p.hp/st(p).mhp-q.hp/st(q).mhp)[0];a=L?{...a,tg:L}:{...a,hit:1}}return h0(u,a,tf)}}
/* ----- 쓰러진 채로 끝나면 경험치가 없다 ----- */
const dn57=u=>!!u&&(u.hp<=0||FL45.flown(u));
{const x0=xpShare;xpShare=function(){const r=x0();if(!B||B.test)return r;const me=new Set([S.hero,...B.p57||[],B.rr].filter(Boolean)),o=r.map(([u,x])=>dn57(u)?[u,0]:[u,x]);for(const u of me)if(dn57(u)&&!o.some(q=>q[0]==u)&&(u==S.hero||S.pets.includes(u)))o.push([u,0]);return o}}
{const p0=place;place=function(){const r=p0.apply(this,arguments);if(B&&!B.test){const L=B.p57||(B.p57=new Set);for(const p of B.pets)L.add(p)}return r}}
/* ----- 탄 채로 파티가 여럿일 때 ----- 숫자를 막대 오른쪽이 아니라 막대 위에 얹어 옆 사람을 덮지 않게 한다 */
const on59=()=>!!(B&&B.ex.length>=2);
