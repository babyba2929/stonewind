/* ---------- 이벤트 싸움은 자동이 안 된다 ---------- (2027-01-01 사용자, 할 일 0-18)
   - 들판과 사냥터의 보통 싸움이 아닌 것 모두: 보스, 퀘스트의 무리, 겨루기, 결투, 대련, 돌탑, 굴 주인, 거대 보스. 사냥터(opt.hgx)는 우두머리까지 자동 그대로
   - B.na40: 그 싸움 동안만. 자동 전투를 켜 두었으면(S.ao.bt) 잠깐 멈추고(B.man) 띠로 4초 알린다. 켜 둔 것은 그대로라 이긴 뒤 다음 싸움부터 다시 이어진다. 지면 지금 규칙대로 모두 꺼진다(v38_statue.js)
   - 「자동」 단추는 어둡고, 눌러도 켜지지 않는다. autoTap 은 단추가 처음 것을 쥐고 있어 바꿔 끼울 수 없으므로 autoTap 이 맨 먼저 묻는 apTap 에서 막는다
   - 검사에서는 window.NAOFF=1 이면 끈다(t34.js 가 켜 둔다. NA=1 이면 진짜 규칙) */
const evF40=b=>!!b&&!(b.opt&&b.opt.hgx)&&!!(b.boss||b.test||b.opt&&(b.opt.id||b.opt.soft||b.opt.test)),evB40=b=>!window.NAOFF&&evF40(b);
{const e=mkEl('style');e.textContent=`#na40{position:absolute;left:calc(var(--sl) + 10px);top:calc(var(--st) + 46px);z-index:30;display:flex;align-items:center;gap:10px;box-sizing:border-box;padding:6px 16px 6px 8px;border-radius:14px;background:rgba(43,24,12,.93);border:2px solid #ffd257;color:#fff3d8;pointer-events:none;white-space:nowrap}#na40>canvas{flex:none}#na40 b{display:block;font:400 18px/1.25 'Jua',sans-serif;color:#ffe066}#na40 span{font-size:14px}
#ui.bt #lkb38 #auto.na40{filter:grayscale(1) brightness(.62);outline:none;box-shadow:none}`;document.head.append(e)}
// 띠는 명령 칸(#btns.cmd)보다 왼쪽에 선다. 명령 칸은 조금 뒤에 나오니 나온 뒤에도 다시 잰다
function naShow(b){const p=b.foes.find(f=>SP[f.id]&&f.id!='h38')||b.foes[0],d=mkEl('div'),x=mkEl('div'),t0=performance.now();$('na40')&&$('na40').remove();d.id='na40';d.setAttribute('role','status');
 x.append(mkEl('b',b.boss&&b.foes.length==1?'보스가 나타났다!':'특별 전투다!'),mkEl('span','여기서는 자동이 안 된다. 직접 싸우자!'));if(p&&SP[p.id])d.append(petMini(p.id,true,46));else d.style.paddingLeft='16px';d.append(x);stage.append(d);snd('level');
 const fit=()=>{const c=$('btns'),W1=stage.clientWidth,l=pending&&c.classList.contains('cmd')&&c.offsetWidth?Math.min(W1,(r=>{const s=stage.getBoundingClientRect();return ROT()?r.top-s.top:r.left-s.left})(c.getBoundingClientRect())):W1,w=d.offsetWidth,m=10;d.style.left=Math.round(Math.max(m,Math.min((W1-w)/2,l-w-m)))+'px'};fit();
 const iv=setInterval(()=>{if(B!=b||performance.now()-t0>4000||!d.isConnected){clearInterval(iv);d.remove();return}fit()},100)}
{const a0=autoMeet;autoMeet=async function(foes,boss){if(!evB40(B))return a0(foes,boss);const on=!!S.ao.bt;B.na40=1;B.man=1;ui();if(on)naShow(B)}}
{const a0=autoUI;autoUI=function(){const r=a0.apply(this,arguments),e=$('auto'),n=!!(B&&B.na40);e.classList.toggle('na40',n);return r}}
{const a0=window.apTap;let at=0;window.apTap=function(){const n=performance.now();if(n-at<400)return true;at=n;/* 두 번 빠르게 누르면 켰다가 바로 꺼졌다. 한 번으로 친다 (01-02, 버그 잡기) */if(B&&B.na40){audio();snd('tap');toast('이 싸움에서는 자동이 안 된다.',1800);return true}return a0?a0():false}}
