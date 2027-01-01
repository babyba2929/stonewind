/* ---------- 수동 전투: 한 번 누른 「공격」을 기억하기 (12-30, 사용자 요청) ----------
   캐릭터와 펫에게 「공격」을 누르고 상대를 고르면, 다음 턴부터는 「공격」이 이미 눌린 채로 시작한다. 상대만 누르면 된다(상대는 언제나 직접 누른다)
   - 다른 명령 단추도 그대로 보인다. 방어, 기술, 포획 따위를 누르면 바로 그 명령이고, 그다음 턴은 다시 처음처럼 고른다. 기억하는 것은 공격뿐이다. 기술 목록에서 「뒤로」 나온 것은 바꾼 것으로 치지 않는다(M.bk)
   - 손으로 「공격」을 한 번이라도 해 본 사람은(S.fl.atkm. 하던 저장은 이긴 전투가 다섯 번 넘으면) 새 전투도 첫 턴부터 둘 다 눌린 채로 시작한다 (01-02 사용자, 추가할 일 0-40)
   - B.mem {h 캐릭터, p 펫}: 그 전투 동안만. B.mm39 는 지금 눌린 채로 상대를 기다리는 중
   - 상대 단추는 보이지 않게 뒤에 붙여 두고(b.tgb), 화면에서 짐승을 누르면 그 단추를 누른다 */
const atkK=()=>!!S.fl.atkm||(S.bw|0)>4;
function atkM(u,opts,foes){const k=u.hero?'h':'p',M=B.mem||(B.mem=atkK()?{h:1,p:1}:{}),K=M.bk;M.bk=null;if(K&&K[0]==k&&K[1]==B.round)M[k]=1;if(!M[k])return choose(opts,1).then(i=>({i}));
 return new Promise(res=>{const L=foes(),b=$('btns');let end=0;const fin=v=>{if(end)return;end=1;b.tgb=null;if(B){B.tg=null;B.mm39=0;if(v.i>0){M[k]=0;M.bk=[k,B.round]}}res(v)};
  log(`${u.hero?'나루':nm(u)}의 공격! 상대를 누르자.`);choose(opts,1).then(i=>fin({i}));
  const a=b.children[0];a.classList.add('on39');a.setAttribute('aria-pressed','true');a.onclick=()=>{snd('tap');log(`${u.hero?'나루':nm(u)}의 공격! 상대를 누르자.`)};
  b.tgb=L.map(f=>{const e=mkEl('button',`${nm(f)} Lv${f.lv}`,'tgh39');e.onclick=()=>{snd('tap');chRes=null;b.textContent='';pending=null;ui();fin({tg:f})};b.append(e);return e});B.tg=L;B.mm39=1})}
const atkS=u=>{if(!autoOn()){(B.mem||(B.mem={}))[u.hero?'h':'p']=1;S.fl.atkm=1}};
{const e=mkEl('style');e.textContent=`#ui.bt #btns button.tgh39{position:absolute;width:1px;height:1px;min-height:0;padding:0;opacity:0;pointer-events:none;overflow:hidden}
#ui.bt #btns.cmd button.on39{outline:3px solid #ffd84a;outline-offset:-3px;border-radius:9px;color:#fff2b8;filter:brightness(1.3);box-shadow:0 0 12px 2px rgba(255,205,60,.75);z-index:1}`;document.head.append(e)}
