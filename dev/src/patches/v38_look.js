/* ---------- 전투 중에 창 보기 ---------- 전투 화면 왼쪽 위의 캐릭터, 펫, 가방, 도감 단추. 지도에서 보는 창을 그대로 띄우되 보기만 한다
   window.LK38 = {p 닫힐 때 풀리는 약속, end 닫기}. 이것이 있는 동안에도 전투는 그대로 진행되고(창 속 체력도 따라 바뀐다) 저장과 선물 받기를 하지 않고, 바꾸는 단추는 숨긴다
   전투가 끝나면 창을 닫을 때까지 기다렸다가 결과를 보여 준다. 이긴 전투의 경험치와 재료는 그 전에 저장한다(sv)
   **성장 점수는 전투 중에도 지도에서처럼 올리고 저장한다**(12-29 사용자). 전투는 때릴 때마다 st() 로 능력치를 새로 재므로 저장한 다음 차례부터 바로 먹는다
   (장비, 전투 펫, 탑승, 소모품을 창에서 바꾸면 싸우고 있는 값과 어긋난다. 소모품은 전투 명령의 「소모품」으로 쓴다) */
const LKOK='.pt38 button,.pm button,.xbtn,.tabs button,.pr38,.i38,.dc38,.cx button,.fd38 *';
{const s=mkEl('style');s.textContent=`/* 전투 화면의 단추: 지도와 같은 자리, 같은 크기 (#act 와 같은 틀). 상호작용 자리에 자동 */
#lkb38{position:absolute;right:calc(var(--sr) + 12px);bottom:calc(var(--sb) + 10px);width:300px;height:128px;transform:scale(var(--k));transform-origin:100% 100%;pointer-events:none!important;z-index:3;display:none}#ui.bt #lkb38{display:block}#lkb38 button{pointer-events:auto;position:absolute;bottom:0;touch-action:none}#lkb38 button:active{transform:scale(.92)}
#ui.bt #lkb38 #auto,#ui.bt.nar #lkb38 #auto{left:auto;top:auto;right:0;bottom:0;width:54px;height:54px;min-height:0;padding:2px 0 3px;white-space:nowrap;font-size:11.5px;overflow:visible}#lkb38 #auto .uic{width:35px;height:35px;margin:-3px 0 -1px}
#ui.bt #lkb38 #auto.run{background:#2f7a35;color:#c9ff9a;outline:3px solid #b8f58a;outline-offset:-1px;border-radius:12px;box-shadow:0 0 0 2px #b8f58a,0 0 14px 3px rgba(150,240,110,.75)}#lkb38 #auto.run .uic{animation:au38 2.4s linear infinite}#lkb38 #auto.run.man .uic{animation:none}#ui.bt #lkb38 #auto.run.man{background:#8a5a16;color:#ffe066;outline-color:#ffd257;box-shadow:0 0 0 2px #ffd257}@keyframes au38{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){#lkb38 #auto.run .uic{animation:none}}
/* 자동 진행 중인 퀘스트 칸 */
#goal.aq{box-shadow:0 0 0 1px rgba(150,240,110,.4),0 0 9px 1px rgba(150,240,110,.32)}#goal.aq b{white-space:nowrap}#goal .aqs{display:inline-block!important;position:static;width:13px!important;height:13px!important;margin:0 4px 0 0!important;vertical-align:-2px;animation:au38 3.6s linear infinite}@media (prefers-reduced-motion:reduce){#goal .aqs{animation:none}}
/* 설명 칸: 왼쪽 아래. 단추 줄과 겹치지 않는다 */
#ui.bt #dlg{left:calc(var(--sl) + 10px);transform:none;width:calc(100% - var(--sl) - var(--sr) - 36px - 296px*var(--k));bottom:calc(var(--sb) + 10px);min-height:calc(54px*var(--k));display:grid;align-items:center;padding:4px 16px;background:rgba(30,17,9,.86);border:2px solid #a9814a;border-radius:12px;box-sizing:border-box}#ui.bt #dlg[hidden]{display:none}#dlg38{display:none}#ui.bt #dlg{isolation:isolate;border-image:none!important;border-color:transparent!important;background:none!important}#ui.bt #dlg38{display:block;position:absolute;inset:-2px;z-index:-1;border:2px solid #a9814a;border-radius:12px;background:rgba(30,17,9,.9)}#ui.bt #log{font-size:16px;line-height:1.35;max-height:2.7em;color:#fff6e0;text-align:left}#ui.bt.nar #dlg{width:calc(100% - var(--sl) - var(--sr) - 30px - 62px*var(--k));bottom:calc(var(--sb) + 18px + 54px*var(--k))}
#lks38{position:absolute;inset:0;z-index:3;background:rgba(10,6,3,.45);touch-action:none}#lks38~#win{z-index:4}#lkm38{position:absolute;left:50%;top:14%;transform:translateX(-50%);z-index:6;padding:7px 18px;border-radius:12px;background:rgba(43,24,12,.96);border:2px solid #ffd257;color:#ffe9a8;font:400 17px/1.3 'Jua',sans-serif;white-space:nowrap;pointer-events:none}#lkm38[hidden]{display:none}
#win.look .ac,#win.look .mr38,#win.look .g38 .go,#win.look .nmr button,#win.look .sl38 .bs,#win.look .sl38.none,#win.look .fd,#win.look .rc>.ac,#win.look .d38 .sc>.go,#win.look .d38 .l>.go{display:none!important}`;document.head.append(s)}
function lookOpen(k){if(!B||window.LK38||!$('win').hidden)return;const sh=mkEl('div');sh.id='lks38';let res;const L={hp:[],p:new Promise(r=>{res=r}),end(){if(window.LK38!==L)return;clearInterval(L.iv);$('lkm38')&&($('lkm38').hidden=true);window.LK38=null;sh.remove();$('win').classList.remove('look');res();if(B){ui();hud()}}};window.LK38=L;L.iv=setInterval(lookTick,200);snd('tap');$('win').before(sh);
 try{if(k=='char')charWin();else if(k=='pet')petWin(Math.max(0,S.pets.indexOf(B.pets.find(p=>S.pets.includes(p))||S.pets[0]))).then(L.end);else if(k=='bag')bagWin().then(L.end);else dexWin().then(L.end)}catch(e){console.warn('look',e);winShut();L.end()}}
{const w0=winOpen;winOpen=function(){const w=w0.apply(this,arguments);w.classList.toggle('look',!!window.LK38);return w}}
{const g0=giftRun;giftRun=function(){if(window.LK38)return;return g0.apply(this,arguments)}}
{const r0=resultWin;resultWin=function(o){const L=window.LK38;if(!L)return r0(o);L.sv=1;save();lookSay('전투에서 이겼다! 창을 닫으면 결과가 나온다.');return L.p.then(()=>r0(o))}}
// 전투의 나머지 끝(지거나 달아나거나 모두 포획)도 창을 닫은 뒤에 이어 간다
const lookEnd=r=>{const L=window.LK38;if(!L)return null;if(!L.sv)lookSay(r=='win'?'전투에서 이겼다!':r=='lose'?'전투에서 졌다.':'전투가 끝났다.');return L.p};
// 보통 알림은 창에 가려지므로 창 위에 따로 띄운다
let lkT=0;const lookSay=t=>{let e=$('lkm38');if(!e){e=mkEl('div');e.id='lkm38';e.setAttribute('role','status');$('ui').append(e)}e.textContent=t;e.hidden=false;clearTimeout(lkT);lkT=setTimeout(()=>{e.hidden=true},2400)};
// 창에 보이는 체력 막대를 지금 값으로 고친다
{const h0=hpBar;hpBar=function(u,...a){const e=h0(u,...a);if(window.LK38)window.LK38.hp.push({e,u,a,v:u.hp+'/'+st(u).mhp});return e}
 var lookTick=()=>{const L=window.LK38;if(!L)return;L.hp=L.hp.filter(o=>o.e.isConnected);for(const o of L.hp){const v=o.u.hp+'/'+st(o.u).mhp;if(v==o.v)continue;o.v=v;const n=h0(o.u,...o.a);o.e.replaceWith(n);o.e=n}}}
// 보기만 하는 창에서 바꾸는 단추를 누르면 알려 준다
$('win').addEventListener('click',e=>{if(!window.LK38||!e.target.closest)return;const b=e.target.closest('button,.fig');if(!b||b.closest(LKOK))return;e.stopPropagation();e.preventDefault();if(b.tagName=='BUTTON')lookSay('전투가 끝나면 바꿀 수 있다.')},true);
addEventListener('keydown',e=>{if(!window.LK38)return;if(e.key=='Escape'){e.preventDefault();e.stopImmediatePropagation();const x=$('win').querySelector('.xbtn');x&&x.click()}else if(!(e.target.closest&&e.target.closest('#win'))){if(e.key!='Tab')e.preventDefault();e.stopImmediatePropagation()}else if(e.key!='Tab'&&!/^(INPUT|SELECT)$/.test(e.target.tagName))e.stopImmediatePropagation()},true);
{const r=mkEl('div');r.id='lkb38';for(const[k,t,ic]of[['char','캐릭터','icon_character'],['pet','펫','icon_pet'],['bag','가방','icon_bag'],['dex','도감','icon_dex']]){const b=mkEl('button',null,'hbtn');b.type='button';b.setAttribute('aria-label',t+' 보기');b.dataset.ic=ic;b.append(t);b.style.right=({char:180,pet:60,bag:120,dex:240})[k]+'px';b.onclick=e=>{e.stopPropagation();lookOpen(k)};r.append(b)}$('ui').append(r);
 // 자동 전투 단추도 같은 틀에 담는다. 글은 다른 코드가 고쳐 쓰므로 그때마다 모양을 다시 입힌다
 for(const id of['auto']){$(id).classList.add('hbtn');r.append($(id))}
 // 틀 그림은 다른 단추와 알림 칸의 것을 빌려 온다 (받은 그림이 바뀌어도 따라간다)
 let skn=-1;const skin=()=>{const n=Object.keys(UISK).length;if(n==skn||!B)return;skn=n;const cp=(e,o,w)=>{const c=getComputedStyle(o);if(!/url/.test(c.borderImageSource))return;for(const k of['border-image-source','border-image-slice','border-image-width','border-image-outset','border-image-repeat'])e.style.setProperty(k,c.getPropertyValue(k),'important');e.style.setProperty('border-width',c.borderTopWidth,'important')};for(const id of['auto'])cp($(id),r.firstChild);cp($('dlg38'),$('toast'))};
 // 설명 칸의 틀은 전투에서만 쓰는 뒤판으로 깐다 (대화 창의 틀은 그대로 두려고)
 {const d=mkEl('div');d.id='dlg38';$('dlg').prepend(d)}
 // 다른 코드가 textContent 로 글을 바꿔 쓰면 그림이 매번 사라지고 새로 받느라 깜빡인다. 그래서 글만 받아 두고 속의 그림과 글자는 그대로 둔다
 const own=(e,L,set)=>{e.textContent='';e.append(...L);let t='';Object.defineProperty(e,'textContent',{configurable:true,get:()=>t,set:v=>{t=String(v);set(t)}})},al=mkEl('span','자동');
 own($('auto'),[al],()=>{});
 const dress=()=>{if(!B)return;skin();const a=$('auto'),on=a.classList.contains('run'),mn=!!(B.man&&on),v=!on?'자동':mn?'멈춤':'자동 중';if(UISK.icon_swap&&!a.querySelector('.uic'))a.prepend(uiIco('icon_swap','',35));a.classList.toggle('man',mn);if(al.textContent!=v){al.textContent=v;a.setAttribute('aria-label','자동 전투 '+(on?mn?'멈춤':'켜짐':'꺼짐'))}};
 {const a0=autoUI;autoUI=function(){const x=a0.apply(this,arguments);dress();return x}}
 // 자동 진행 중에는 오른쪽 위 퀘스트 칸만 살짝 티 난다: 글자 앞에 자동 전투의 발자국이 천천히 돌고 테두리에 옅은 초록 빛 (01-01 사용자. 지도의 도는 단추는 뺐다)
 {const q1=aqUI;aqUI=function(){const x=q1.apply(this,arguments),b=AQ.on&&$('goal')&&$('goal').querySelector('b');if(b&&UISK.icon_swap){const i=uiIco('icon_swap','',15);i.classList.add('aqs');i.style.animationDelay=`-${Math.round(performance.now()%3600)}ms`;b.prepend(i)}return x}}
 const u0=ui;ui=function(){const x=u0.apply(this,arguments);if(B)for(const b of r.children){const k=b.dataset.ic;if(!k)continue;if(b.dataset.on!=(UISK[k]?1:0)){b.dataset.on=UISK[k]?1:0;b.querySelector('.uic')&&b.querySelector('.uic').remove();if(UISK[k])b.prepend(uiIco(k,'',28))}if(k=='icon_pet')b.disabled=!S.pets.length}return x}}
