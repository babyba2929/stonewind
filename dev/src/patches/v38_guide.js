/* ---------- 가이드 퀘스트 (12-29) ----------
   처음 하는 사람에게 펫과 장비를 하나씩 주고, 받을 때마다 쓰는 법을 한 가지씩 직접 해 보게 하는 짧은 퀘스트다. 모바일 게임의 가이드 퀘스트처럼 퀘스트 칸을 누르면 그 창이 바로 열리고,
   눌러야 할 곳을 반짝이는 테두리와 손가락으로 가리킨다. 하고 나면 창이 스스로 닫히고 보상을 준다. 지금은 불의 부족 이야기에서만 쓴다(다른 부족도 LIST 에 단계만 더하면 된다)
   - LIST: 이야기 단계마다 차례로 할 것. when 이 거짓이면 건너뛴다(이미 할 줄 아는 사람, 하던 저장)
   - 저장: S.fl.gd {이름:1}. 보상은 data/v38_fire.js 의 gd, gxp */
if(window.FR39&&FRD&&FRD.gd){
const GD39=window.GD39={},T1=e=>(e&&e.textContent||'').trim(),qa=(w,s)=>[...w.querySelectorAll(s)],byT=(L,t)=>L.find(b=>T1(b)==t&&!b.disabled),wT=w=>T1(w.querySelector('h2')),nmG=(t,k)=>GT[t][k].n;
// 가방: 탭 → 물건 → 장착
const bagAt=(t,k,tn)=>w=>{if(!wT(w).startsWith('가방'))return null;const on=qa(w,'.tabs button').find(b=>b.classList.contains('on'));if(T1(on)!=tn)return[byT(qa(w,'.tabs button'),tn),tn+' 탭'];const n=nmG(t,k),b=byT(qa(w,'.ac button'),'장착');if(b&&T1(w.querySelector('.dt38 .hd b'))==gName(t,k))return[b,'장착!'];return[qa(w,'.i38').find(x=>T1(x.querySelector('b'))==gName(t,k)),n]};
const G=GD39.G={
 wep:{t:'가방을 열어 나무 몽둥이 장착하기',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('wep')),at:bagAt('wep','club','무기'),when:()=>S.eq.wep.includes('club')&&S.hero.wep=='none',done:()=>S.hero.wep!='none'},
 stat:{t:'캐릭터 창에서 능력치 올리기',b:'b0',bt:'캐릭터',go:()=>charWin('st'),when:()=>S.hero.pts>0,done:()=>!S.hero.pts,at:w=>{if(!wT(w).startsWith('캐릭터'))return null;const s=w.querySelector('#ptsave'),a=qa(w,'.st38 button').filter(b=>/올리기$/.test(b.getAttribute('aria-label')));return a.some(b=>!b.disabled)?[a,'원하는 능력치를 올리자']:s?[s,'저장!']:[qa(w,'.tabs button')[0],'능력치']}},
 cap:{t:'잿빛 들에서 짐승 한 마리 포획하기',hunt:'fr_ash',when:()=>S.pets.length<2,done:()=>S.pets.length>1||!!S.fl.gdc},
 pet:{t:'펫 창에서 새 펫 보기',b:'b2',bt:'펫',go:()=>sys(petMenu),when:()=>S.pets.length>1,done:()=>GD39.seen&&$('win').hidden,at:w=>{if(!wT(w).startsWith('펫'))return null;const L=qa(w,'.pr38'),n=L[L.length-1];if(n&&n.classList.contains('on')){GD39.seen=1;return[w.querySelector('.xbtn'),'닫기']}return[n,'새 펫']}},
 arm:{t:'가방을 열어 가죽옷 장착하기',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('arm')),at:bagAt('arm','hide','방어구'),when:()=>S.eq.arm.includes('hide')&&ARM[S.hero.arm].v<ARM.hide.v,done:()=>ARM[S.hero.arm].v>=ARM.hide.v},
 make:{t:'부싯돌 도끼 만들기',bt:'',go:()=>sys(async()=>{await craftWin('모루','wep');mode='talk';ui();await FR39.made();mode='map';ui();idle()}),when:()=>!!S.fl.f0m,done:()=>gOwn('wep','flintaxe'),at:w=>{if(wT(w)!='제작')return null;const n=nmG('wep','flintaxe'),on=qa(w,'.tabs button').find(b=>b.classList.contains('on'));if(T1(on)!='무기')return[byT(qa(w,'.tabs button'),'무기'),'무기 탭'];const b=qa(w,'.ac button').find(b=>/^만들기/.test(T1(b))&&!b.disabled);return b&&T1(w.querySelector('.dt38 .hd b'))==n?[b,'만들기!']:[qa(w,'.i38').find(x=>T1(x.querySelector('b'))==n),n]}},
 acc:{t:'가방을 열어 장신구 장착하기',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('acc')),at:bagAt('acc','fern','장신구'),when:()=>S.accs.includes('fern')&&!S.hero.acc,done:()=>!!S.hero.acc}};
for(const k in G)G[k].k=k;
const LIST={1:['wep'],2:['stat'],3:['cap','pet'],4:['arm','make'],6:['acc']},has=k=>S.fl.gd&&S.fl.gd[k];
// 지금 할 가이드. 이야기 단계(frPlan)보다 먼저 한다
let CUR=null;
const pick1=()=>{if(!FR39.on())return null;for(const k of LIST[FR39.s()]||[])if(!has(k)&&(CUR&&CUR.k==k||G[k].when()))return G[k];return null};
GD39.now=()=>{const g=pick1();return g&&!g.off?{gd:g,txt:g.t,hunt:g.hunt,cap:g.k=='cap'}:null};
GD39.cap=()=>!!(FR39.on()&&S.map=='fr_ash'&&(g=>g&&g.k=='cap')(pick1()));
/* ----- 끝내기 ----- */
function fin(g){(S.fl.gd=S.fl.gd||{})[g.k]=1;CUR=null;const r=FRD.gd[g.k],w=r?{...r,xp:Math.round(need(S.hero.lv)*FRD.gxp)}:null;snd('level');save();
 const shut=()=>{const x=$('win').querySelector('.xbtn');if(!$('win').hidden&&x)x.click()};setTimeout(()=>{shut();if(w){rwd(w);save();hud();gotBar(w)}try{aqUI()}catch(e){}},g.k=='pet'?60:750)}
// 새 펫을 벗으로 삼으면 (펫 칸이 가득해 보관소로 가도) 끝난 것으로 친다
{const t0=tamed;tamed=function(t){const c=GD39.cap(),r=t0(t);if(c)S.fl.gdc=1;return r}}
/* ----- 가리키기 ----- */
{const e=mkEl('style');e.textContent=`#gd39{position:absolute;z-index:45;pointer-events:none;left:0;top:0}#gd39[hidden]{display:none}#gd39 .r{position:absolute;inset:-5px;border-radius:14px;border:3px solid #ffd84a;box-shadow:0 0 14px 3px rgba(255,205,60,.75),inset 0 0 10px rgba(255,220,110,.5);animation:gd39r 1s ease-in-out infinite}
#gd39 svg{position:absolute;left:50%;width:40px;height:40px;margin-left:-13px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.55));animation:gd39f .8s ease-in-out infinite}#gd39.dn svg{top:calc(100% - 9px)}#gd39.up svg{bottom:calc(100% - 9px);rotate:180deg}
#gd39 b{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;font:400 15px/1 'Jua',sans-serif;color:#2b1a0c;background:#ffe27a;border-radius:9px;padding:6px 11px;box-shadow:0 2px 5px rgba(0,0,0,.45)}#gd39.dn b{bottom:calc(100% + 9px)}#gd39.up b{top:calc(100% + 9px)}#gd39.dn.in b{bottom:auto;top:calc(100% + 35px)}#gd39.up.in b{top:auto;bottom:calc(100% + 35px)}
@keyframes gd39r{50%{opacity:.45;transform:scale(1.05)}}@keyframes gd39f{50%{translate:0 7px}}#gd39.up svg{animation-direction:reverse}@media (prefers-reduced-motion:reduce){#gd39 .r,#gd39 svg{animation:none}}`;document.head.append(e)}
const M=mkEl('div');M.id='gd39';M.hidden=true;M.setAttribute('aria-hidden','true');M.innerHTML='<div class="r"></div><svg viewBox="0 0 40 40"><path d="M13 3.5c2.2 0 3.6 1.5 3.6 3.6v9.2c.7-.9 1.7-1.3 2.8-1.2 1.500.1 2.600 1 3 2.300.8-.7 1.800-1 2.900-.8 1.500.2 2.500 1.200 2.800 2.600 2.800-.7 4.900.9 4.900 3.700v5.600c0 5.200-3.200 8.300-8.400 8.300h-3.400c-3.100 0-5.200-1.200-6.900-3.700l-6-9c-1.200-1.800-.8-3.700.7-4.700 1.400-1 3.100-.7 4.400.7V7.100c0-2.100 1.400-3.600 3.600-3.600z" fill="#ffe7c7" stroke="#4a2a12" stroke-width="2.200" stroke-linejoin="round"/><path d="M19 22v4M23.500 22.500v3.500M28 23.500v3" stroke="#c99463" stroke-width="1.800" stroke-linecap="round"/></svg><b></b>';stage.append(M);
const ML=M.querySelector('b');let sig='';
// 여럿을 주면 모두를 한 테두리로 묶는다 (스크롤로 가려진 부분은 뺀다)
const rcOf=L=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const e of L){const q=e.getBoundingClientRect(),z=e.closest('.sc'),k=z?z.getBoundingClientRect():null,l=Math.max(q.left,k?k.left:-1e9),t=Math.max(q.top,k?k.top:-1e9),r=Math.min(q.right,k?k.right:1e9),o=Math.min(q.bottom,k?k.bottom:1e9);if(r-l<4||o-t<4)continue;a=Math.min(a,l);b=Math.min(b,t);c=Math.max(c,r);d=Math.max(d,o)}return{left:a,top:b,right:c,bottom:d,width:c-a,height:d-b}};
function show(el,t){const many=Array.isArray(el);if(!el||!(many?el[0]:el)?.isConnected){if(!M.hidden){M.hidden=true;sig=''}return}const r=many?rcOf(el):el.getBoundingClientRect(),s=stage.getBoundingClientRect();if(r.width<4||r.height<4){M.hidden=true;return}const q=ROT()?[r.top-s.top,s.right-r.right,r.height,r.width,s.width]:[r.left-s.left,r.top-s.top,r.width,r.height,s.height],k=q.map(Math.round).join()+t;if(k==sig&&!M.hidden)return;sig=k;
 const[x,y,w,h,H1]=q;M.style.left=x+'px';M.style.top=y+'px';M.style.width=w+'px';M.style.height=h+'px';const dn=y+h+40<H1;M.className=(dn?'dn':'up')+(dn&&y<42||!dn&&y+h>H1-42?' in':'');if(ML.textContent!=t)ML.textContent=t;M.hidden=false;
 // 글이 화면 밖으로 나가지 않게
 ML.style.marginLeft='0';const a=x+w/2,b=ML.offsetWidth/2+6,W1=ROT()?s.height:s.width;ML.style.marginLeft=(a<b?b-a:a>W1-b?W1-b-a:0)+'px';}
function tick(){try{if(!S||!S.fl||!FR39.on()||window.BAKE38)return show(null);const g=pick1();if(CUR&&CUR!==g)CUR=null;if(!g)return show(null);if(!CUR){CUR=g;GD39.seen=0;aqUI()}
  if(g.done()&&!B&&!pending)return show(null),fin(g);
  if(document.getElementById('nw38')||!$('menu').hidden||$('fr39').classList.contains('on'))return show(null);
  if(B){if(g.k=='cap'&&pending&&!B.boss){const b=qa($('btns'),'button').find(b=>/^포획/.test(T1(b))&&!b.disabled);return show(b||null,'포획!')}return show(null)}
  if(!$('win').hidden){if($('got38'))$('got38').remove();const a=g.at&&g.at($('win'));return show(a&&a[0],a&&a[1])}
  if(pending||mode!='map'||resShut)return show(null);
  if(g.b&&!AQ.on)return show($(g.b),g.bt+' 열기');if(g.go&&!AQ.on)return show($('goal'),'누르기');show(null)}catch(e){console.warn('guide',e);M.hidden=true}}
setInterval(tick,200);
/* ----- 퀘스트 칸 ----- 가이드일 때 누르면 그 창이 바로 열린다 */
const cur0=()=>{const p=!AQ.on&&FR39.on()&&FR39.plan();return p&&p.gd&&p.gd.go?p.gd:null};
$('goal').addEventListener('click',e=>{const g=mode=='map'&&!pending&&!B&&cur0();if(!g)return;e.stopImmediatePropagation();e.preventDefault();audio();snd('tap');g.go()},true);
{const a0=aqUI;aqUI=function(){a0();const g=cur0(),i=g&&$('goal').querySelector('i');if(i)i.textContent='▶ 누르면 열기'}}
// 자동 진행 중이면 창을 열어 주고 기다린다. 두 번 열어 주어도 안 하면 멈춘다
{let k='',n=0;const s0=aqStep;aqStep=function(tm){if(tm<AQ.nx||!$('menu').hidden||!$('win').hidden)return;const p=!AQ.job&&FR39.on()&&FR39.plan();if(!p||!p.gd||p.hunt)return s0(tm);if(has(p.gd.k))return;if(k!=p.gd.k){k=p.gd.k;n=0}AQ.txt=p.txt;aqUI();AQ.nx=tm+900;if(n++>=2){n=0;return aqStop(p.txt+'. 반짝이는 곳을 눌러 보자.')}AUTO.go=0;p.gd.go()}}
/* ----- 포획 배우기 ----- 자동 진행이면 알아서 포획하고, 아니면 자동 전투를 잠깐 멈춰 직접 「포획」을 누르게 한다 */
{const h0=autoHero;autoHero=function(al){if(GD39.cap()&&!B.boss&&S.pets.length<5){const f=[...al].sort((a,b)=>capRate(b)-capRate(a))[0];if(f)return{t:'cap',tg:f}}return h0(al)}}
{const a0=autoMeet;autoMeet=async function(foes,boss){if(!boss&&!AQ.on&&!B.test&&GD39.cap()&&autoOn()){B.man=1;ui()}return a0(foes,boss)}}
}
