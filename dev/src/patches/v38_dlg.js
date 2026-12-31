/* ---------- 대화창 새로, 자동 진행이 끊기지 않게 ---------- (12-30 사용자, 버그목록 4번)
   모습(지도에서만. 전투의 설명 칸은 그대로): 화면의 60% 폭, 왼쪽에 말하는 이의 얼굴과 이름표, 글은 크게 두 줄까지(길면 다음 장), 사람·땅·짐승·물건·숫자만 노란빛, 오른쪽 아래 ▼ 하나.
     바깥의 「다음」과 닫기 단추는 숨기고 화면 아무 데나 누르면 넘어간다. 덮개(#dc39)가 화면을 다 덮어서, 넘기다가 조이스틱이나 지도를 눌러 자동 진행이 꺼지는 일이 없다. 끝난 뒤 0.35초까지 막는다
     말하는 이가 없는 한 줄짜리 알림(「…다시 오자.」, 「…기운을 되찾았다!」)은 대화창 대신 화면 위에 짧게 알린다
   흐름: 자동 진행 중에는 글 길이에 맞춰 1.5~3초 뒤 스스로 넘어간다(v35_quest.js 의 choose, 값은 V35.quest). 남은 시간은 ▼ 자리의 막대로 보인다
     지면 꺼지지 않는다: 체력을 채우고 한 번 더 도전하고, 같은 레벨에서 또 지면 가까운 사냥터에서 레벨을 하나 올린 뒤 다시 간다(aqLose, AQ.up). 모두 열 번 지면 멈춘다
   log 는 const 라서 apply26_v38.py 가 dlgSkin 을 부르게 고친다. 고르는 창(둘 이상)은 전처럼 가운데 창이다 */
const DLG39={auto:0,sp:'',fs:18,fc:72},dlgW=()=>{const w=$('ui').clientWidth||800;return Math.round(Math.min(640,Math.max(Math.min(420,w-24),w*.6)))};
{const s=mkEl('style');s.textContent=`#dc39{position:absolute;inset:0;z-index:7;touch-action:none;cursor:pointer}#dc39[hidden]{display:none}
#ui.dg39 #talk{width:var(--dw39,60%);z-index:8;pointer-events:none}#ui.dg39 #talk>*{pointer-events:none}
#ui:not(.bt) #dlg{box-sizing:border-box;min-height:84px;padding:12px 40px 12px 18px;display:flex;align-items:center;gap:14px;cursor:default}#ui:not(.bt) #dlg[hidden]{display:none}
#ui:not(.bt) #dlg.f39{padding-left:12px}#ui.dg39 #dx{display:none!important}#ui.dg39 #btns{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;bottom:0;right:0}
#ui:not(.bt) #log{flex:1 1 0;min-width:0;max-height:none;overflow:visible;font:400 18px/1.5 'Jua',sans-serif;color:#fff8e6;text-shadow:0 1px 2px #000,0 0 3px rgba(0,0,0,.6);letter-spacing:.1px}
#log b.k39{font-weight:400;color:#ffd84a}#ui:not(.bt) #spk{left:14px;top:-17px;padding:2px 14px;font-size:15px;color:#ffe9a8;z-index:1}
#df39{flex:none;width:72px;height:72px;border-radius:10px;background:radial-gradient(circle at 50% 38%,#6d5136,#2c1c10);box-shadow:inset 0 0 0 2px rgba(201,162,94,.75)}#df39[hidden],#ui.bt #df39,#ui.bt #dn39{display:none}
#dn39{position:absolute;right:14px;bottom:9px;width:22px;height:16px;color:#ffd84a;font:400 14px/16px sans-serif;text-align:center}#dn39 i{display:none}#dn39::before{content:'▼';display:block;animation:dn39 .9s ease-in-out infinite alternate}@keyframes dn39{to{transform:translateY(3px)}}
#dn39.t{width:34px}#dn39.t::before{display:none}#dn39.t i{display:block;position:absolute;left:0;right:0;bottom:4px;height:5px;border-radius:3px;background:rgba(255,255,255,.22);overflow:hidden}#dn39.t i::after{content:'';position:absolute;inset:0;background:#ffd84a;transform-origin:0 50%;animation:dt39 var(--t,2s) linear forwards}@keyframes dt39{from{transform:scaleX(0)}to{transform:scaleX(1)}}
#dn39[hidden]{display:none}@media (prefers-reduced-motion:reduce){#dn39::before{animation:none}}@media(max-height:360px){#ui:not(.bt) #log{font-size:17px}#df39{width:64px;height:64px}#ui:not(.bt) #dlg{min-height:76px}}`;document.head.append(s)}
{const c=mkEl('canvas'),n=mkEl('div'),v=mkEl('div');c.id='df39';c.hidden=true;c.width=c.height=144;n.id='dn39';n.append(mkEl('i'));n.setAttribute('aria-hidden','true');v.id='dc39';v.hidden=true;$('dlg').insertBefore(c,$('log'));$('dlg').append(n);$('ui').append(v);
 let arm=0,at=0;v.addEventListener('pointerdown',e=>{e.stopPropagation();arm=1});v.addEventListener('click',e=>{e.stopPropagation();if(!arm)return;arm=0;const t=performance.now();if(t-at<110||!dlgOne())return;at=t;pending.children[0].click()})}
// 「다음」 하나만 있는 대화인가
const dlgOne=()=>!B&&!!pending&&pending===$('btns')&&pending.children.length==1&&/^다음/.test(pending.children[0].textContent)&&$('win').hidden;
{const u0=ui;let off=0;ui=function(){const r=u0.apply(this,arguments),on=dlgOne(),U=$('ui'),v=$('dc39');if(DLG39.done&&!pending&&!B)$('dlg').hidden=true;U.classList.toggle('dg39',on);if(on){clearTimeout(off);off=0;v.hidden=false;$('talk').style.setProperty('--dw39',dlgW()+'px')}else if(!v.hidden&&!off){if(B||pending||!$('win').hidden)v.hidden=true;else off=setTimeout(()=>{off=0;if(!dlgOne())v.hidden=true},350)}return r}}
/* ----- 누가 말하나 ----- 이름으로 찾는다. 가까운 사람부터, 말을 건 상대가 먼저 */
{const t0=talkTo;talkTo=function(n){DLG39.at=n;return t0.apply(this,arguments)}}
function dlgWho(nm){if(!nm)return null;const last=s=>String(s||'').split(' ').pop(),hit=n=>n&&n.n&&(n.n==nm||last(n.n)==last(nm)),M=MAPS[S.map],near=n=>Math.hypot((n.x||0)-S.x,(n.y||0)-S.y);if(hit(DLG39.at))return DLG39.at;
 const L=(M&&M.npcs||[]).filter(n=>hit(n)&&(n.p||n.mon)).sort((a,b)=>near(a)-near(b));if(L[0])return L[0];const A=[...(typeof LNPC!='undefined'?LNPC:[]),...Object.values(W34.npc||{})].find(n=>hit(n)&&(n.p||n.mon));return A||null}
// 얼굴: 온몸을 그려 보고 맨 위에서부터 네모로 잘라 낸다(키가 달라도 얼굴이 맞는다). 짐승은 온몸을 칸에 맞춘다
function dlgFace(n){const c=$('df39'),x=c.getContext('2d'),z=c.width;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,z,z);if(!n)return false;try{
 if(n.mon&&SP[n.mon]){x.save();const ok=monFit(x,n.mon,z,z);x.restore();if(ok===false){x.save();x.scale(2,2);mon(x,n.mon,z/4,z*.42,.9/Math.max(1,SP[n.mon].z),0,0);x.restore()}return true}
 if(!n.p)return false;const o=mkC(260,320),q=o.getContext('2d',{willReadFrequently:true});person(q,130,300,0,0,n.p,false,3.4,false,1,0,'s');const d=q.getImageData(0,0,260,320).data;let y0=-1,l=260,r=0;for(let y=0;y<320&&y0<0;y++){let k=0;for(let i=0;i<260;i++)if(d[(y*260+i)*4+3]>150)k++;if(k>5)y0=y}if(y0<0)return false;
 const s=Math.round((300-y0)*.5);for(let y=y0;y<y0+s;y++)for(let i=0;i<260;i++)if(d[(y*260+i)*4+3]>150){l=Math.min(l,i);r=Math.max(r,i)}const cx=(l+r)/2;x.imageSmoothingQuality='high';x.drawImage(o,cx-s/2,y0-s*.05,s,s,z*.03,z*.03,z*.94,z*.94);return true}catch(e){return false}}
/* ----- 노란 글씨 ----- */
let DLGRX=null;const dlgRx=()=>{if(DLGRX)return DLGRX;const W=new Set,add=s=>{s=String(s||'').trim();if(s.length>1&&s.length<14&&!/^(나루|정보|없음|맨손|사냥꾼|아이|가면|대장)$/.test(s))W.add(s)};for(const k in MAPS){add(MAPS[k].n);for(const n of MAPS[k].npcs||[]){add(n.n);if(n.p&&n.n&&n.n.includes(' '))add(n.n.split(' ').pop())}}for(const k in SP)add(SP[k].n);for(const k in BOSS)add(BOSS[k].n);for(const k in MAT)add(MAT[k].n);for(const t in GT)for(const k in GT[t])add(GT[t][k].n);if(typeof ITEM!='undefined')for(const k in ITEM)add(ITEM[k].n);
 const e=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),J='은|는|이|가|을|를|과|와|의|에|도|로|으로|만|께|님|들|한테|에게|에서|까지|부터|처럼|보다|라|이라|이다|다|야|이야|였|이었|랑|이랑|하고|쯤|씩|째';return DLGRX=new RegExp(`(?<![가-힣])(?:${[...W].sort((a,b)=>b.length-a.length).map(e).join('|')})(?=$|[^가-힣]|(?:${J})(?:$|[^가-힣]|[은는이가도만의을를]))|\\d[\\d,.]*(?: ?(?:개|마리|번|레벨|스톤|점|층|명|일|시간|분|초|%))?`,'g')};
function dlgSkin(who,p){DLG39.sp=who;DLG39.done=0;const c=$('df39');if(B){c.hidden=true;$('dlg').classList.remove('f39');return}const t=p.textContent;try{const X=dlgRx();X.lastIndex=0;let i=0,m;const F=document.createDocumentFragment();while((m=X.exec(t))){if(m.index>i)F.append(t.slice(i,m.index));F.append(mkEl('b',m[0],'k39'));i=m.index+m[0].length;if(!m[0].length)X.lastIndex++}if(i){F.append(t.slice(i));p.textContent='';p.append(F)}}catch(e){}
 const n=dlgWho(who),ok=dlgFace(n);c.hidden=!ok;$('dlg').classList.toggle('f39',ok);$('dn39').className='';if(ok&&n.mon&&lzWait(n.mon))extNeed(n.mon).then(()=>{if(DLG39.sp==who&&!c.hidden)dlgFace(n)})}
/* ----- 두 줄씩 나누기 ----- */
const DLGM=mkC(1,1).getContext('2d');
function dlgPages(t){t=hnm(String(t));const m=/^([가-힣 ]{1,8}): ([^]*)$/.exec(t),nm=m?m[1]+': ':'',body=m?m[2]:t,small=$('ui').clientHeight<=360,w=dlgW()-(m?(small?64:72)+14+12:18)-40-10;DLGM.font=`400 ${small?17:18}px Jua,sans-serif`;
 // 한 덩어리가 몇 줄인가 (낱말 사이에서만 줄을 바꾼다)
 const rows=s=>{let n=0;for(const L of s.split('\n')){let x='';n++;for(const k of L.split(' ')){const y=x?x+' '+k:k;if(DLGM.measureText(y).width>w&&x){n++;x=k}else x=y}}return n},out=[];let cur='';const push=()=>{if(cur.trim())out.push(cur.trim());cur=''};
 for(const L of body.split('\n')){for(const s of L.match(/[^.!?…]+(?:[.!?…]+[」』)"']*|$)\s*/g)||[L]){if(rows((cur+s).trim())<=2){cur+=s;continue}push();if(rows(s.trim())<=2){cur=s;continue}for(const k of s.trim().split(' ')){if(rows(cur?cur.trim()+' '+k:k)>2)push();cur=cur?cur.trimEnd()+' '+k:k}cur+=' '}if(cur)cur=rows(cur.trim()+'\nㄱ')<=2?cur.trim()+'\n':(push(),'')}push();
 return out.length?out.map(s=>nm+s):[t]}
// 말하는 이가 없는 한 줄짜리 알림
const dlgNote=t=>!/^[가-힣 ]{1,14}: /.test(t)&&!t.includes('\n')&&t.length<=74&&/(자|되찾았다)[.!…]?(\s*\([^()]*\))?$/.test(t);
talk=async function(lines){if(B){for(const l of lines){log(l);if(skipT)continue;await choose(['다음 ▸'])}return}
 if(lines.length==1&&dlgNote(String(lines[0]))){dlgT='';$('dlg').hidden=true;toast(lines[0],Math.min(3800,2000+String(lines[0]).length*32));return}
 for(const l of lines)for(const q of dlgPages(l)){log(q);if(skipT)continue;await choose(['다음 ▸'])}
 // 말이 끝났는데 장면이 이어지면(배를 타고 떠날 때) 창을 걷는다. 바로 고르는 창이 뜰 수 있으니 조금 뒤에
 const k=dlgT;setTimeout(()=>{if(!pending&&!B&&dlgT==k&&mode!='map'){DLG39.done=1;$('dlg').hidden=true}},140)};
/* ----- 자동 진행: 남은 시간 막대 ----- v35_quest.js 의 choose 가 넘기는 시간과 같은 셈(aqRead) */
{const c0=choose;choose=function(opts,top){const p=c0(opts,top);if(AQ.on&&dlgOne()){const n=$('dn39');n.className='';void n.offsetWidth;n.style.setProperty('--t',aqRead()+'ms');n.className='t'}return p}}
/* ----- 졌을 때: 꺼지지 않고 다시 도전한다 ----- */
function aqLose(boss){const pt=S.hero.pts>0?` 쓰지 않은 능력치 점수 ${S.hero.pts}점이 있다.`:'',lv=S.hero.lv,again=boss&&AQ.lsLv!=lv;AQ.sig='';AQ.hit=0;AUTO.go=0;AQ.nx=performance.now()+1500;AQ.ls=(AQ.ls|0)+1;AQ.lsLv=lv;if(AQ.ls>=10||!again&&lv>=LVMAX)return aqStop('여러 번 졌다. 장비와 펫을 살펴보고 다시 누르자.'+pt);if(!again){AQ.up=lv+1;AQ.upe=!boss;if(!boss)AQ.easy=Math.min(3,(AQ.easy|0)+1)}
 setTimeout(()=>{if(AQ.on)toast(again?'한 번 더 도전!'+pt:`레벨을 하나 올리고 다시 도전!`+pt,3000)},again?1200:900)}
// 레벨을 올릴 가까운 사냥터: 진 자리가 너무 세지 않으면 거기, 아니면 부족의 첫 사냥터나 대륙의 알맞은 곳
function aqUpZone(P){if(window.ST40&&ST40.at()){const z=ST40.train(AQ.upe);if(z)return z}const n=P.to,m=n&&(aqMap(n)||(typeof zkey=='function'&&MAPS[S.map].land?zkey(n.x,n.y):null)),ok=z=>z&&MAPS[z]&&MAPS[z].enc&&MAPS[z].enc.t&&!MAPS[z].hg&&MAPS[z].enc.lv[0]<=S.hero.lv+1;const T0=window.FR39&&FR39.on()&&TR39[S.fl.tr];if(AQ.upe)return T0?T0.z1:aqZone();if(P.hunt&&ok(P.hunt)&&MAPS[P.hunt].enc.lv[1]<=S.hero.lv+2)return P.hunt;if(ok(m))return m;if(ok(S.map))return S.map;return T0?T0.z1:aqZone()}
{const p0=aqPlan;aqPlan=function(){const P=p0();if(!AQ.up)return P;if(S.hero.lv>=AQ.up){AQ.up=0;return P}if(!P||P.stop||P.wait||P.gd)return P;return{hunt:aqUpZone(P),txt:`레벨 올리고 다시 도전하기 (Lv${S.hero.lv}/${AQ.up})`}}}
{const a0=aqStart;aqStart=function(){AQ.up=0;AQ.ls=0;AQ.lsLv=0;return a0.apply(this,arguments)};const s0=aqStop;aqStop=function(){AQ.up=0;return s0.apply(this,arguments)}}
