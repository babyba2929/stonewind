/* ---------- 가이드 퀘스트 (12-29) ----------
   처음 하는 사람에게 펫과 장비를 하나씩 주고, 받을 때마다 쓰는 법을 한 가지씩 직접 해 보게 하는 짧은 퀘스트다. 모바일 게임의 가이드 퀘스트처럼 퀘스트 칸을 누르면 그 창이 바로 열리고,
   눌러야 할 곳을 반짝이는 테두리와 손가락으로 가리킨다. 하고 나면 창이 스스로 닫히고 보상을 준다. 부족 이야기(FR39, f0~f6)와 돌바람 마을의 1장 첫머리(E1)에서 쓴다. 부족마다 이야기 단계의 뜻이 같아서 LIST 를 함께 쓴다
   - 자동 진행은 처음부터 쓴다. 맨 처음에 퀘스트 칸을 손가락으로 가리킨다(「aq」, 12-29 사용자: 잠가 두니 불편하다). 자동 전투는 「auto」 를 배울 때 켜진다. 새 게임(S.fl.gl)에만 해당하고 하던 저장은 잠그지 않는다
   - 자동 전투를 배우기 전(hand)에는 자동 진행이 짐승 앞까지 데려가고 전투는 직접 한다. 함께 공격과 포획도 자동 진행 중에 직접 해 본다
   - LIST: 이야기 단계마다 차례로 할 것. when 이 거짓이면 건너뛴다(이미 할 줄 아는 사람, 하던 저장). hunt 가 있으면 첫 사냥터에서 전투로 배운다
   - 저장: S.fl.gd {이름:1}, S.fl.gl 새 게임, gda 첫 전투를 이김, gdg 함께 공격함, gdc 포획함, gdt 쓰다듬음, gdh 약초를 씀, gdq 자동 진행을 켬. 보상은 data/v38_fire.js 의 gd, gxp
   - 시험할 때 window.GDOFF=1 이면 모두 끈다 */
if(window.FR39&&FRD&&FRD.gd){
const GD39=window.GD39={},T1=e=>(e&&e.textContent||'').trim(),qa=(w,s)=>[...w.querySelectorAll(s)],byT=(L,t)=>L.find(b=>T1(b)==t&&!b.disabled),wT=w=>T1(w.querySelector('h2')),nmG=(t,k)=>GT[t][k].n;
// 가방: 탭 → 물건 → 장착
const bagAt=(t,k,tn)=>w=>{if(!wT(w).startsWith('가방'))return null;const on=qa(w,'.tabs button').find(b=>b.classList.contains('on'));if(T1(on)!=tn)return[byT(qa(w,'.tabs button'),tn),tn+' 탭'];const n=nmG(t,k),b=byT(qa(w,'.ac button'),'장착');if(b&&T1(w.querySelector('.dt38 .hd b'))==gName(t,k))return[b,'장착!'];return[qa(w,'.i38').find(x=>T1(x.querySelector('b'))==gName(t,k)),n]};
// 지금 가이드가 켜져 있는 이야기인지, 어느 단계인지, 첫 사냥터가 어디인지
const FRo=()=>FR39.on(),BSo=()=>!!S.fl.gl&&!FRo()&&!S.fl.tr&&S.q<=1&&!S.fl.rb&&(S.q==0||E1()<=4),PSo=()=>!!(GD39.po&&GD39.po()),ON=()=>!!(S&&S.fl)&&!window.GDOFF&&(FRo()||BSo()||PSo()),ST=()=>FRo()?'f'+FR39.s():BSo()?S.q==0?'':'b'+E1():'p',Z1=()=>FRo()?myT().z1:'grass',new1=()=>!!S.fl.gl;
const G=GD39.G={
 wep:{t:'가방을 열어 나무 몽둥이 장착하기',d:'무기를 장착하면 공격력이 오른다',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('wep')),at:bagAt('wep','club','무기'),when:()=>S.eq.wep.includes('club')&&S.hero.wep=='none',done:()=>S.hero.wep!='none'},
 arm:{t:'가방을 열어 가죽옷 장착하기',d:'방어구를 장착하면 방어력이 오른다',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('arm')),at:bagAt('arm','hide','방어구'),when:()=>S.eq.arm.includes('hide')&&ARM[S.hero.arm].v<ARM.hide.v,done:()=>ARM[S.hero.arm].v>=ARM.hide.v},
 atk:{t:'첫 전투에서 이기기',d:'길 밖을 걷다 보면 짐승을 만난다',hunt:1,when:new1,done:()=>!!S.fl.gda},
 gang:{t:'펫과 함께 공격하기',d:'펫도 같은 상대를 누르면, 순발력이 비슷할 때 함께 공격한다. 경험치도 더 받는다',hunt:1,when:()=>new1()&&S.pets.some(p=>p.hp>0),done:()=>!!S.fl.gdg},
 stat:{t:'캐릭터 창에서 능력치 올리기',d:'순발력이 펫과 비슷할수록 함께 공격이 자주 나온다',b:'b0',bt:'캐릭터',go:()=>charWin('st'),when:()=>S.hero.pts>0,done:()=>!S.hero.pts,at:w=>{if(!wT(w).startsWith('캐릭터'))return null;const s=w.querySelector('#ptsave'),a=qa(w,'.st38 button').filter(b=>/올리기$/.test(b.getAttribute('aria-label')));return a.some(b=>!b.disabled)?[a,'아무거나 골라 올리자']:s?[s,'저장!']:[qa(w,'.tabs button')[0],'능력치']}},
 pat:{t:'펫 쓰다듬기',d:'친밀도가 오르면 펫이 경험치를 더 받는다',b:'b2',bt:'펫',go:()=>sys(petMenu),when:()=>new1()&&S.pets.length>0,done:()=>!!S.fl.gdt,at:w=>wT(w).startsWith('펫')?[w.querySelector('.lc .fig canvas'),'쓰다듬기']:null},
 auto:{t:'전투에서 「자동」 켜 보기',d:'켜 두면 알아서 공격한다. 쓰러지면 꺼진다',hunt:1,when:()=>new1()&&!S.ao.bt,done:()=>!!S.ao.bt},
 cap:{t:'짐승 한 마리 포획하기',d:'포획한 짐승은 내 펫이 된다',hunt:1,when:()=>S.pets.length<2,done:()=>S.pets.length>1||!!S.fl.gdc},
 pet:{t:'펫 창에서 새 펫 보기',d:'다섯 마리까지 데리고 다닌다. 전투에는 한 마리가 나선다',b:'b2',bt:'펫',go:()=>sys(petMenu),when:()=>S.pets.length>1,done:()=>GD39.seen&&$('win').hidden,at:w=>{if(!wT(w).startsWith('펫'))return null;const L=qa(w,'.pr38'),n=L[L.length-1];if(n&&n.classList.contains('on')){GD39.seen=1;return[w.querySelector('.xbtn'),'닫기']}return[n,'새 펫']}},
 make:{to:()=>{const T=myT();return T&&Object.values(T.N).find(n=>n&&n.n&&n.n.endsWith(T.sm))||null},t:'부싯돌 도끼 만들기',d:'재료를 모으면 장비를 직접 만들 수 있다',bt:'',go:()=>sys(async()=>{await craftWin(myT().sm,'wep');mode='talk';ui();await FR39.made();mode='map';ui();idle()}),when:()=>FRo()&&!!S.fl.f0m,done:()=>gOwn('wep','flintaxe'),at:w=>{if(wT(w)!='제작')return null;const n=nmG('wep','flintaxe'),on=qa(w,'.tabs button').find(b=>b.classList.contains('on'));if(T1(on)!='무기')return[byT(qa(w,'.tabs button'),'무기'),'무기 탭'];const b=qa(w,'.ac button').find(b=>/^만들기/.test(T1(b))&&!b.disabled);return b&&T1(w.querySelector('.dt38 .hd b'))==n?[b,'만들기!']:[qa(w,'.i38').find(x=>T1(x.querySelector('b'))==n),n]}},
 herb:{t:'약초로 체력 채우기',d:'보스와 싸우기 전에는 체력을 채우자',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('bag')),when:()=>new1()&&S.inv.herb>0&&S.hero.hp<st(S.hero).mhp*.97&&(!FRo()||(S.fl.f0c|0)>=FRD.herd),done:()=>!!S.fl.gdh,at:w=>{const t=wT(w);if(/누구에게/.test(t))return[qa(w,'.g38').find(b=>!b.disabled),'체력이 준 쪽'];if(!t.startsWith('가방'))return null;const on=qa(w,'.tabs button').find(b=>b.classList.contains('on'));if(T1(on)!='소모품')return[byT(qa(w,'.tabs button'),'소모품'),'소모품 탭'];const b=byT(qa(w,'.ac button'),'사용');return b&&T1(w.querySelector('.dt38 .hd b'))==ITEM.herb.n?[b,'사용!']:[qa(w,'.i38').find(x=>T1(x.querySelector('b'))==ITEM.herb.n),ITEM.herb.n]}},
 acc:{t:'가방을 열어 장신구 장착하기',d:'장신구도 능력치를 올려 준다',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('acc')),at:bagAt('acc','fern','장신구'),when:()=>S.accs.includes('fern')&&!S.hero.acc,done:()=>!!S.hero.acc},
 aq:{t:'퀘스트 칸 눌러 보기',when:new1,done:()=>!!S.fl.gdq,el:'누르면 알아서 간다'}};
for(const k in G)G[k].k=k;
const LIST={'':['aq'],f0:['aq'],f1:['wep','arm','atk','gang'],f2:['stat','pat'],f3:['auto','cap','pet'],f4:['arm','make'],f5:['herb'],f6:['acc'],
 b0:['wep','arm','atk','gang'],b1:['gang','stat','pat'],b2:['auto','cap','pet'],b3:['herb'],b4:['acc']},has=k=>S.fl.gd&&S.fl.gd[k];
// 12-30 부터 시작한 새 게임(S.fl.gl2)은 v38_learn.js 의 차례(L2)를 쓴다. 그 전에 시작한 저장은 위의 차례 그대로
const LS=()=>S.fl.gl2&&GD39.L2||LIST,zOf=g=>g.z?g.z():Z1();GD39.has=has;
// 지금 할 가이드. 이야기 단계(frPlan)보다 먼저 한다
let CUR=null;
const pick1=()=>{if(!ON())return null;for(const k of LS()[ST()]||[])if(!has(k)&&(CUR&&CUR.k==k&&!(G[k].off&&G[k].off())||G[k].when()))return G[k];return null};
GD39.now=()=>{const g=pick1();return g&&g.k!='aq'?{gd:g,txt:g.t,hunt:g.hunt?zOf(g):0,cap:g.k=='cap',...(g.to&&g.to()?{to:g.to()}:{})}:null};
GD39.is=k=>{if(!ON())return false;const g=pick1();return!!g&&g.k==k&&S.map==zOf(g)};GD39.cur=()=>pick1();
GD39.cap=()=>GD39.is('cap');
/* ----- 자동 잠그기 ----- 배우는 단계가 되거나 이미 배웠으면 풀린다 */
const lock=k=>{if(!S||!S.fl||!S.fl.gl||!ON()||has(k))return false;const t=ST();for(const s of Object.keys(LS()).filter(x=>x[0]==(FRo()?'f':PSo()?'p':'b')))if(LS()[s].includes(k))return t<s||t==s&&(g=>!!g&&g.k!=k)(pick1());return false},lockA=()=>S.q==0&&!FRo()&&!!S.fl.gl||lock('auto'),hand=()=>!!(S&&S.fl&&S.fl.gl)&&(lockA()||(g=>!!g&&g.k=='auto')(pick1()));
GD39.lockA=lockA;GD39.hand=hand;GD39.lock=lock;
{const u0=autoUI;autoUI=function(){u0();if(B&&lockA())$('auto').hidden=true}}
{const s0=aqStart;aqStart=function(job){const r=s0(job);if(AQ.on&&S.fl.gl){S.fl.gdq=1;if(hand()){S.ao.bt=0;if(S.fl.aq0)S.fl.aq0[0]=0}save()}return r}}
// 예전의 글 안내(「알겠어요」 창)는 배우는 동안 띄우지 않는다. 손가락과 겹친다. 자동 안내는 없어진 자동 이동을 말하고 있어서 아예 띄우지 않는다
{const t0=tip;tip=function(k){if(k=='auto')return;if(ON()){S.tips[k]=1;return}return t0(k)}}
// 새 게임이면 처음부터 배운다
{const n0=newGo;newGo=async function(need,ready){const f=!window.GDOFF&&S.q==0&&!S.fl.st0&&!S.pets.length&&S.hero.lv==1&&!S.fl.rb,r=await n0(need,ready);if(f&&(need.includes('el')||need.includes('st'))){S.fl.gl=1;S.fl.gl2=1;S.ao.bt=0;save();try{aqUI()}catch(e){}}return r}}
/* ----- 끝내기 ----- */
let FIN=0;GD39.fin=()=>FIN>performance.now();GD39.busy=()=>GD39.fin()||!!(window.LRN39&&LRN39.busy&&LRN39.busy());
function fin(g){const op=!$('win').hidden,ms=g.k=='pet'?60:750;FIN=performance.now()+ms+120; // 마무리하는 동안에는 다음 창을 열지 않는다. 전에는 자동 진행이 다음 창을 먼저 열고 여기서 그 창을 닫아, 펫 창이 두 번 떴다(12-31)
 (S.fl.gd=S.fl.gd||{})[g.k]=1;CUR=null;if(g.k=='auto'&&S.fl.aq0)S.fl.aq0[0]=1;const r=S.fl.gl2&&GD39.rw2&&g.k in GD39.rw2?GD39.rw2[g.k]:FRD.gd[g.k],w=r?{...r,xp:Math.round(need(S.hero.lv)*FRD.gxp)}:null;snd('level');const now2=S.fl.gl2&&w;if(now2){window.GOTX=1;try{rwd(w)}finally{window.GOTX=0}}save(); // 새 차례에서는 상을 바로 넣는다(다음 할 일이 그 물건을 장착하는 것이라서). 보여 주는 것은 창이 닫힌 뒤
 const shut=()=>{for(let i=0;i<2;i++)/* 쓰는 창을 닫으면 가방이 나온다 */{const x=$('win').querySelector('.xbtn');if(!$('win').hidden&&x)x.click()}};setTimeout(()=>{if(op)shut();if(w){if(!now2)rwd(w);save();hud();if(S.fl.gl2&&w.gear&&GD39.big)GD39.big(w);else gotBar(w)}if(g.fin)try{g.fin()}catch(e){console.warn('guide',e)}try{aqUI()}catch(e){}},ms)}
// 전투로 배우는 것: 첫 전투를 이기기, 함께 공격하기
{const b0=battle;battle=async function(f,b,o){if(lockA())S.ao.bt=0;const a=!(o&&o.id)&&GD39.is('atk'),a2=!(o&&o.id)&&GD39.is('atk2'),r=await b0(f,b,o);if(a&&r=='win'){S.fl.gda=1;save()}if(a2&&r=='win'){S.fl.gda2=1;save()}return r}}
{const g0=gang;gang=async function(us,t){if(!S.fl.gdg&&GD39.is('gang')&&us.some(u=>u.hero)){S.fl.gdg=1;toast(`함께 공격! 함께 잡으면 경험치 ×${window.V38&&V38.gangXp||1.2}`,2800)}return g0(us,t)}}
{const w0=wild;wild=function(M){const f=w0(M);if(!f.length)return f;if(S.fl.gl2){const one=GD39.is('atk')||GD39.is('atk2')||GD39.is('skl'),c=GD39.cap();if(one||c){const L=f.slice(0,c?2:1);L.forEach((q,i)=>{if(i||q.lv==1||GD39.is('skl'))return;const n=mk(q.id,1);n.w=1;n.t=q.t;n.hp=st(n).mhp;L[i]=n});return L}}if(GD39.is('atk'))return f.slice(0,1);if(GD39.is('gang')){const L=f.slice(0,2);if(L.length<2){const n=mk(L[0].id,L[0].lv);n.w=1;n.t=L[0].t;n.hp=st(n).mhp;L.push(n)}return L}return f}}
{const p0=petPat;petPat=function(p,w){const r=p0(p,w);if(r&&w&&S.fl.gd!==undefined)S.fl.gdt=1;return r}}
{const u0=useItem;useItem=function(k,u){if(k=='herb'||k=='big')S.fl.gdh=1;return u0(k,u)}}
// 새 펫을 벗으로 삼으면 (펫 칸이 가득해 보관소로 가도) 끝난 것으로 친다
{const t0=tamed;tamed=function(t){const c=GD39.cap(),r=t0(t);if(c)S.fl.gdc=1;return r}}
/* ----- 가리키기 ----- */
{const e=mkEl('style');e.textContent=`#gd39{position:absolute;z-index:45;pointer-events:none;left:0;top:0}#gd39[hidden]{display:none}#gd39 .r{position:absolute;inset:-5px;border-radius:14px;border:3px solid #ffd84a;box-shadow:0 0 14px 3px rgba(255,205,60,.75),inset 0 0 10px rgba(255,220,110,.5);animation:gd39r 1s ease-in-out infinite}
#gd39 svg{position:absolute;left:50%;width:40px;height:40px;margin-left:-13px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.55));animation:gd39f .8s ease-in-out infinite}#gd39.dn svg{top:calc(100% - 9px)}#gd39.up svg{bottom:calc(100% - 9px);rotate:180deg}
#gd39 b{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;font:400 15px/1 'Jua',sans-serif;color:#2b1a0c;background:#ffe27a;border-radius:9px;padding:6px 11px;box-shadow:0 2px 5px rgba(0,0,0,.45)}#gd39.dn b{bottom:calc(100% + 9px)}#gd39.up b{top:calc(100% + 9px)}#gd39.dn.in b{bottom:auto;top:calc(100% + 35px)}#gd39.up.in b{top:auto;bottom:calc(100% + 35px)}
@keyframes gd39r{50%{opacity:.45;transform:scale(1.05)}}@keyframes gd39f{50%{translate:0 7px}}#gd39.up svg{animation-direction:reverse}/* 여럿 가운데 아무거나: 손가락이 맨 아래 것을 가리키는 것처럼 보여서 뺀다 */#gd39.mn svg{display:none}#gd39.mn.dn b{bottom:auto;top:calc(100% + 9px)}#gd39.mn.up b{top:auto;bottom:calc(100% + 9px)}@media (prefers-reduced-motion:reduce){#gd39 .r,#gd39 svg{animation:none}}`;document.head.append(e)}
const M=mkEl('div');M.id='gd39';M.hidden=true;M.setAttribute('aria-hidden','true');M.innerHTML='<div class="r"></div><svg viewBox="0 0 40 40"><path d="M13 3.5c2.2 0 3.6 1.5 3.6 3.6v9.2c.7-.9 1.7-1.3 2.8-1.2 1.500.1 2.600 1 3 2.300.8-.7 1.800-1 2.900-.8 1.500.2 2.500 1.200 2.800 2.600 2.800-.7 4.900.9 4.900 3.700v5.600c0 5.200-3.200 8.300-8.400 8.300h-3.400c-3.100 0-5.200-1.200-6.900-3.700l-6-9c-1.200-1.800-.8-3.700.7-4.700 1.400-1 3.100-.7 4.400.7V7.100c0-2.100 1.400-3.600 3.600-3.600z" fill="#ffe7c7" stroke="#4a2a12" stroke-width="2.200" stroke-linejoin="round"/><path d="M19 22v4M23.500 22.500v3.500M28 23.500v3" stroke="#c99463" stroke-width="1.800" stroke-linecap="round"/></svg><b></b>';stage.append(M);
const ML=M.querySelector('b');let sig='';
// 자동 진행이 배우기를 기다리는 중(WT.k)이면 자동 진행이 켜진 채로도 지도에서 가리킨다. WT.n 은 화면이 마지막으로 바빴던 때: 하나가 끝나고 숨을 둔다 (01-01 사용자: 창이 먼저 훅 뜨지 않게)
const WT={k:'',at:0,n:0,on:0},wait=g=>AQ.on&&!AQ.job&&!!g&&WT.k==g.k,calm1=()=>{const t=performance.now();return t-WT.n>1000&&(!AQ.on||t-WT.at>600)};
GD39.hold=e=>{if(!wait(pick1())||M.hidden)return false;const r=M.getBoundingClientRect();return e.clientX>r.left-22&&e.clientX<r.right+22&&e.clientY>r.top-22&&e.clientY<r.bottom+22}; // 가리킨 곳을 누른 것이면 자동 진행을 멈추지 않는다
// 손가락이 사냥꾼을 가리킬 때는 바로 곁의 마을 사람보다 그 사냥꾼이 먼저 눌린다 (버그 44: 장인 옆에 선 사냥꾼을 누르면 제작 창이 열려 배우기가 멈췄다)
GD39.tap=(x,y)=>{const g=pick1();if(!g||g.k!='inv'||M.hidden)return 0;const a=g.walk();if(!a||a.cx==null||Math.abs(x-a.cx)>26||y-a.cy>12||y-a.cy<-(a.H||70)-6)return 0;snd('tap');if(a.st=='walk')a.st='idle';g.go();return 1};
// 여럿을 주면 모두를 한 테두리로 묶는다 (스크롤로 가려진 부분은 뺀다)
const rcOf=L=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const e of L){const q=e.getBoundingClientRect(),z=e.closest('.sc'),k=z?z.getBoundingClientRect():null,l=Math.max(q.left,k?k.left:-1e9),t=Math.max(q.top,k?k.top:-1e9),r=Math.min(q.right,k?k.right:1e9),o=Math.min(q.bottom,k?k.bottom:1e9);if(r-l<4||o-t<4)continue;a=Math.min(a,l);b=Math.min(b,t);c=Math.max(c,r);d=Math.max(d,o)}return{left:a,top:b,right:c,bottom:d,width:c-a,height:d-b}};
// 전투에서 상대가 서 있는 자리
const foeR=f=>{const b=bx(f);if(!b)return null;const c=cv.getBoundingClientRect(),rt=ROT(),lw=rt?c.height:c.width,lh=rt?c.width:c.height,k=Math.min(lw/W,lh/H),X=((b.x-360)*bZ()+bX())*k+(lw-W*k)/2,Y=((b.y-24-250)*bZ()+bY())*k+(lh-H*k)/2,r=34*bZ()*k,l=X-r,t=Y-r*1.1,w=r*2,h=r*2.2;return{isConnected:true,closest:()=>null,getBoundingClientRect:()=>rt?{left:c.right-t-h,top:c.top+l,right:c.right-t,bottom:c.top+l+w,width:h,height:w}:{left:c.left+l,top:c.top+t,right:c.left+l+w,bottom:c.top+t+h,width:w,height:h}}};
function show(el,t){const many=Array.isArray(el);if(!el||!(many?el[0]:el)?.isConnected){if(!M.hidden){M.hidden=true;sig=''}return}const r=many?rcOf(el):el.getBoundingClientRect(),s=stage.getBoundingClientRect();if(r.width<4||r.height<4){M.hidden=true;return}const q=ROT()?[r.top-s.top,s.right-r.right,r.height,r.width,s.width]:[r.left-s.left,r.top-s.top,r.width,r.height,s.height],k=q.map(Math.round).join()+t;if(k==sig&&!M.hidden)return;sig=k;
 const[x,y,w,h,H1]=q;M.style.left=x+'px';M.style.top=y+'px';M.style.width=w+'px';M.style.height=h+'px';const dn=y+h+40<H1;M.className=(many?'mn ':'')+(dn?'dn':'up')+(dn&&y<42||!dn&&y+h>H1-42?' in':'');if(ML.textContent!=t){ML.textContent=t;ML.hidden=!t}M.hidden=false;
 // 글이 화면 밖으로 나가지 않게
 ML.style.marginLeft='0';const a=x+w/2,b=ML.offsetWidth/2+6,W1=ROT()?s.height:s.width;ML.style.marginLeft=(a<b?b-a:a>W1-b?W1-b-a:0)+'px';}
function tick(){try{if(!S||!S.fl||!ON()||window.BAKE38)return show(null);{const t=performance.now(),q=$('got38');if(q&&!q.t39)q.t39=t;if(GD39.busy()||!$('win').hidden||pending||B||resShut||mode!='map'||q&&t-q.t39<1500)WT.n=t;if(AQ.on)WT.on=t;else WT.k=''}const g=pick1();if(g&&g.calm&&!$('win').hidden)WT.n=performance.now()+g.calm;/* 초대한 뒤 대답을 기다리는 동안 */if(CUR&&CUR!==g)CUR=null;if(!g)return show(null);if(!CUR){CUR=g;GD39.seen=0;aqUI()}
  if(g.done()&&!B&&!pending)return show(null),fin(g);
  if(!$('menu').hidden&&g.mn&&!B)return show(MBOX.querySelector(`[data-m=${g.mn}]`),'여기!');
  if(document.getElementById('nw38')||!$('menu').hidden||$('fr39').classList.contains('on')||!B&&$('win').hidden&&GD39.busy())return show(null);
  if(B){if(!pending||B.boss)return show(null);if($('got38'))$('got38').remove();const bt=t=>qa($('btns'),'button').find(b=>T1(b).startsWith(t)&&!b.disabled)||null,pt=!!(B.cur&&!B.cur.hero);
   if(g.inB){const a=g.inB(bt,pt);return show(a&&a[0],a&&a[1])}
   if(g.k=='cap')return B.tg&&!B.mm39?show(foeR(B.tg[0]),'이 짐승!'):show(bt('포획'),'포획!');
   if(g.k=='auto')return S.ao.bt||B.na40?show(null):show($('auto'),'자동 켜기');
   if(g.k=='atk'||g.k=='atk2'||g.k=='gang'&&!S.fl.gdg)return B.tg?show(foeR(B.tg[0]),pt&&g.k=='gang'?'같은 상대!':'상대를 누르자'):show(bt('공격'),pt?'펫도 공격!':'공격!');return show(null)}
  if(!$('win').hidden){if($('got38'))$('got38').remove();if($('win').querySelector('.mk40'))return show(null);const a=g.at&&g.at($('win'));return show(a&&a[0],a&&a[1])}
  if(pending||mode!='map'||resShut)return show(null);
  const w=!AQ.on||wait(g);if(!g.stay&&!calm1())return show(null);
  if(g.mp&&(w||g.stay)){const a=g.mp();if(a)return show(a[0],a[1])}if(g.el&&!AQ.on)return show($('goal'),g.el);if(g.b&&w&&!(g.nb&&g.nb()))return show($(g.b),g.bt+' 열기');if(g.go&&!AQ.on&&performance.now()-WT.on>2600)return show($('goal'),'누르기');show(null)}catch(e){console.warn('guide',e);M.hidden=true}}
setInterval(tick,200);
/* ----- 퀘스트 칸 ----- 누르면 언제나 자동 진행이다. 창으로 배우는 것이면 자동 진행이 그 창을 바로 열고, 하고 나면 이어서 간다 */
{const a0=aqUI;aqUI=function(){a0();const p=!AQ.on&&GD39.now(),e=$('goal'),i=e&&e.querySelector('i');if(!i||AQ.on)return;if(p&&p.gd.d)i.before(mkEl('small',p.gd.d));}}
{const e=mkEl('style');e.textContent='#goal small{display:block;font-size:11.5px;line-height:1.3;color:#e9d6ac;margin-top:2px}';document.head.append(e)}
// 돌바람 마을에서 시작한 이야기: 할 일, 목표 글, 화살표
{const m0=aqMain;aqMain=function(){return!FRo()&&GD39.now()||m0()}}
{const g0=goal;goal=function(){const p=!FRo()&&ON()&&GD39.now();return p?p.txt:g0()}}
{const l0=landGuide;landGuide=function(){const p=!FRo()&&ON()&&GD39.now();return p?p.hunt?S.map==p.hunt?null:zonePt(p.hunt):null:l0()}}
// 자동 진행 중이어도 창을 대신 열지 않는다(01-01). 켜진 채로 서서 기다리고, 눌러야 할 것을 손가락이 가리킨다. 하고 나면 이어서 간다. g.walk 이 있으면(파티 초대) 그 사람 곁까지 먼저 걸어간다. 누를 것이 없는 것(stay: 먼저 온 신청)만 바로 한다
{let k='',n=0,wo=0;const s0=aqStep;aqStep=function(tm){if(!$('win').hidden){wo=1;return}if(wo){wo=0;AQ.nx=Math.max(AQ.nx||0,tm+(GD39.now()&&!AQ.job?1500:0))} // 창이 막 닫혔으면 끝난 것이 적힐 틈을 준다(파티 초대는 대답이 조금 늦게 온다). 안 그러면 같은 창을 또 연다
  if(tm<AQ.nx||!$('menu').hidden)return;const p=!AQ.job&&GD39.now();if(!AQ.job&&GD39.busy())return;if(!p||p.hunt||p.to)return s0(tm);if(has(p.gd.k)||p.gd.done())return; // 다 했으면 마무리(tick)를 기다린다. 창을 다시 열지 않는다
  if(AQ.txt!=p.txt){AQ.txt=p.txt;aqUI()}
  if(!p.gd.stay&&(p.gd.b||p.gd.mp)){AQ.nx=tm+250;AUTO.go=0;if(p.gd.walk&&WT.k!=p.gd.k){const a=p.gd.walk(),d=a?Math.max(Math.abs(a.x-S.x),Math.abs(a.y-S.y)):0;if(d>2){const r=aqPath(MAPS[S.map],a.x,a.y,1);if(r&&r.length){S.safe=r.length+6;path=r;const e=r[r.length-1];dest={x:e[0],y:e[1]};return}}}
   if(WT.k!=p.gd.k){WT.k=p.gd.k;WT.at=performance.now();if(p.gd.pre)p.gd.pre()}return}
  WT.k='';if(k!=p.gd.k){k=p.gd.k;n=0}AQ.nx=tm+900;if(!p.gd.stay&&n++>=2){n=0;return aqStop(p.txt+'. 반짝이는 곳을 눌러 보자.')}AUTO.go=0;p.gd.go()}}
// 「자동」과 퀘스트 칸은 켜고 끄는 단추라, 빠르게 두 번 누르면 켜졌다가 바로 꺼졌다. 0.45초 안의 두 번째는 받지 않는다 (12-31)
{let t=0;$('goal').addEventListener('click',e=>{const n=performance.now();if(n-t<450){e.stopImmediatePropagation();e.preventDefault();return}t=n},true)}
{const a0=window.apTap;let t=0;window.apTap=function(){const n=performance.now();if(n-t<450)return true;t=n;return a0?a0():false}} // autoTap 이 맨 먼저 묻는다
/* ----- 포획 배우기 ----- 자동 전투를 잠깐 멈춰 직접 「포획」을 누르게 한다 (하던 저장의 자동 진행이면 알아서 포획한다) */
{const h0=autoHero;autoHero=function(al){if(GD39.cap()&&!B.boss&&S.pets.length<5){const f=[...al].sort((a,b)=>capRate(b)-capRate(a))[0];if(f)return{t:'cap',tg:f}}return h0(al)}}
{const a0=autoMeet;autoMeet=async function(foes,boss){if(!boss&&!(AQ.on&&!new1())&&!B.test&&(GD39.cap()||GD39.is('gang'))&&autoOn()){B.man=1;ui()}return a0(foes,boss)}}
}
