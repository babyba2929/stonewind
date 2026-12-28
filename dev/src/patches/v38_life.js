/* ---------- v3.8 사냥꾼들의 일상 (12-28) ----------
   말과 시간은 data/v38_life.js (V38.life). v38_crowd.js 의 CRW 위에 얹는다. 새 그림은 없다
   - 말 걸기: 가까운 사냥꾼이 다가와 묻는다. 화면 아래 가운데 작은 카드(#lf38). 가만히 두면 사라진다. 전투, 창, 자동 진행 중에는 안 뜬다. 끄기 UI.cl 0
   - 함께 사냥하는 파티(LFG): 셋이나 넷이 짐승을 둘러싸고 싸우고 자리를 옮긴다. 한 번에 한 무리. 눌러서 들어갈 수 있다
   - 지도 위 대화, 나를 보고 하는 말, 파티원 수다, 친구
   저장 S.fl.lf {f:[친구 번호], m:{번호:친한 정도}}. 화면이 느린 설정(UI.q)에서는 함께 사냥하는 파티가 나오지 않는다 */
const LF=CRD&&V38.life||null,LFT={ask:0,sc:0,pt:0,gp:0,hl:0,fr:0,still:0,px:0,py:0};let LFC=null,LFG=null,LFW=null;
if(LF){
const lfT=()=>performance.now(),sec=([a,b])=>(a+Math.random()*(b-a))*1000,P1=a=>pick(a),dist=(a,b=S)=>Math.hypot(a.x-b.x,a.y-b.y);
const lfS=()=>{const o=S.fl.lf||(S.fl.lf={f:[],m:{}});if(!Array.isArray(o.f))o.f=[];if(!o.m||typeof o.m!='object')o.m={};return o};
const lfOn=()=>CRW.on()&&UI.cl!==0,isF=i=>!!(S&&S.fl&&S.fl.lf)&&lfS().f.includes(i),up=(i,n=1)=>{const m=lfS().m;m[i]=Math.min(9,(m[i]|0)+n);save()};
const myPet=()=>S.ride&&S.pets[S.act]||S.pets.find(p=>p.fgt)||S.pets[S.act]||S.pets[0];
const T=(t,o={})=>CRW.fill(t.replace(/\{(재료|수|값|내펫)\}/g,(s,k)=>k in o?o[k]:k=='내펫'&&myPet()?SP[myPet().id].n:s));
const bub=(i,t,ms=3400)=>{const a=CRW.at(i);if(a)a.say=[t,lfT()+ms]},room=()=>CRD.party-CRW.ps().length,calm=()=>mode=='map'&&!B&&!pending&&$('win').hidden&&$('menu').hidden;
const face=(a,x,y)=>{if(x==a.x&&y==a.y)return;a.d=d8of(x-a.x,y-a.y);if(a.d.includes('w'))a.hd=-1;else if(a.d.includes('e'))a.hd=1};
const hold=(a,x,y)=>{a.st='talk';a.u=1e15;if(x!=null)face(a,x,y)},free=a=>{if(a&&a.st=='talk'){a.st='idle';a.u=lfT()+1200+Math.random()*2500}};
const near=(r=11)=>CRW.act.filter(a=>!a.fol&&!a.gp&&a.st!='talk'&&!a.lw&&dist(a)<r);
CRW.fr=isF;
// ----- 말 걸기 카드 -----
{const e=mkEl('style');e.textContent=`#lf38{position:absolute;left:50%;bottom:calc(var(--sb) + 70px);transform:translateX(-50%);width:min(344px,calc(100% - 452px));box-sizing:border-box;padding:7px 10px 9px;border-radius:11px;background:rgba(43,29,20,.95);border:2px solid var(--rope);box-shadow:0 3px 10px rgba(0,0,0,.4);z-index:2;color:#fff;font:14.5px/1.35 'Gowun Dodum',sans-serif;pointer-events:auto;overflow:hidden;animation:lf38 .22s ease-out}#lf38 b{font:400 14px 'Jua',sans-serif;color:#bfe3ff;margin-right:6px}#lf38 b.f{color:#ffc2d8}#lf38 p{margin:0 0 7px;word-break:keep-all;overflow-wrap:anywhere}#lf38 .bt{display:flex;gap:6px}#lf38 .bt button{flex:1 1 0;min-width:0;min-height:38px;padding:2px 6px;font-size:14.5px}#lf38 u{position:absolute;left:0;bottom:0;height:3px;background:#ffd34d;width:100%;transform-origin:0 0;animation:lf38t linear forwards}
#ui.bt #lf38,#ui:has(#win:not([hidden])) #lf38,#ui:has(#menu:not([hidden])) #lf38{display:none}@keyframes lf38{from{opacity:0;transform:translate(-50%,14px)}}@keyframes lf38t{to{transform:scaleX(0)}}#lf38f{position:absolute;inset:0;background:#fff;pointer-events:none;z-index:3;animation:lf38f .5s ease-out forwards}@keyframes lf38f{to{opacity:0}}@media(prefers-reduced-motion:reduce){#lf38{animation:none}}`;document.head.append(e)}
const shut=()=>{const c=LFC;LFC=null;const d=$('lf38');if(d)d.remove();return c};
function card(a,o){if(LFC)return;const d=mkEl('div'),p=mkEl('p'),n=mkEl('b',CRD.list[a.i].n),bt=mkEl('div',null,'bt'),u=mkEl('u'),ms=o.ms||13000;d.id='lf38';d.setAttribute('role','dialog');d.setAttribute('aria-label',CRD.list[a.i].n+'의 말');if(isF(a.i)){n.className='f';n.textContent='♥ '+n.textContent}p.append(n,o.t);
 for(const[t,f]of o.b){const b=btn(t,()=>{const c=shut();if(c)f();setTimeout(()=>free(a),2600)});bt.append(b)}u.style.animationDuration=ms+'ms';d.append(p,bt,u);for(const n of['pointerdown','pointerup','click'])d.addEventListener(n,e=>e.stopPropagation());$('ui').append(d);LFC={a,o,end:lfT()+ms};bub(a.i,P1(LF.hey),3000);snd('tap')}
// 다가와서 말을 건다
function come(a,mk0){a.lw={f:mk0,end:lfT()+8000};LFW=a}
const say=(i,L,o)=>bub(i,T(P1(L),o)),later=(ms,f)=>CRW.later(ms,f);
const mats=()=>Object.keys(MAT).filter(k=>MAT[k].p&&!['hmark','core','giantheart'].includes(k));
// 무엇을 물을지. 조건이 안 맞으면 null
const ASK={
 pt:i=>room()<1||Math.abs(CRW.lvOf(i)-S.hero.lv)>8?null:{t:T(P1(LF.bz==i?LF.pt.again:isF(i)?LF.pt.fr:LF.pt.q)),b:[['수락',()=>{LF.bz=null;CRW.join(i);up(i)}],['거절',()=>{LF.bz=null;say(i,LF.pt.no)}]]},
 herb:i=>!(S.inv.herb>0)?null:{t:P1(LF.herb.q),b:[['약초 주기',()=>{if(!(S.inv.herb>0))return;S.inv.herb--;up(i,2);say(i,LF.herb.yes);hud();later(45000+Math.random()*50000,()=>gift(i))}],['거절',()=>say(i,LF.herb.no)]]},
 spar:i=>Math.abs(CRW.lvOf(i)-S.hero.lv)>8||!S.pets.length||S.hero.hp<st(S.hero).mhp*.5?null:{t:P1(LF.spar.q),b:[['대련하기',()=>spar(i)],['거절',()=>say(i,LF.spar.no)]]},
 buy:i=>{const M=mats().filter(k=>matN(k)>=4);if(!M.length)return null;const k=P1(M),n=Math.min(matN(k)>>1,ri(2,4)),v=Math.round(MAT[k].p*n*LF.buy);return{t:T(P1(LF.buyt.q),{재료:MAT[k].n,수:n,값:v}),b:[[`팔기 +${v}`,()=>{if(matN(k)<n)return;S.mat[k]=matN(k)-n;S.sh+=v;up(i);say(i,LF.buyt.yes);snd('coin');hud()}],['거절',()=>say(i,LF.buyt.no)]]}},
 sell:i=>{const M=mats().filter(k=>MAT[k].p<=6+S.hero.lv*2),k=P1(M.length?M:['hide']),n=ri(2,4),v=Math.round((MAT[k].p||5)*n*LF.sell);return S.sh<v*2?null:{t:T(P1(LF.sellt.q),{재료:MAT[k].n,수:n,값:v}),b:[[`사기 -${v}`,()=>{if(S.sh<v)return;S.sh-=v;S.mat[k]=matN(k)+n;up(i);say(i,LF.sellt.yes);snd('coin');hud()}],['거절',()=>say(i,LF.sellt.no)]]}},
 pet:i=>{const p=myPet();return!p?null:{t:T(P1(LF.pet.q)),b:[['보여 주기',()=>{up(i);say(i,LF.pet[grade(p)]||LF.pet.C)}],['비밀',()=>say(i,LF.pet.no)]]}},
 drop:i=>{const v=20+S.hero.lv*ri(3,6);return{t:T(P1(LF.drop.q),{값:v}),b:[['제 거예요',()=>{S.sh+=v;say(i,LF.drop.mine);snd('coin');hud()}],['아니에요',()=>{S.sh+=v>>1;up(i,2);say(i,LF.drop.not);snd('coin');toast(`스톤 ${v>>1}`,1800);hud()}]]}},
 fr:i=>isF(i)||(lfS().m[i]|0)<2||lfS().f.length>=12?null:{t:P1(LF.fr.q),b:[['친구 하기',()=>befriend(i)],['거절',()=>{lfS().m[i]=0;say(i,LF.fr.no)}]]},
 way:i=>({t:T(P1(LF.way.q)),b:[['알려 주기',()=>{up(i);say(i,LF.way.yes)}],['저도 몰라요',()=>say(i,LF.way.no)]]}),
 pic:i=>({t:P1(LF.pic.q),b:[['찍기',()=>{up(i);later(700,()=>bub(i,'하나 둘 셋!',1500));later(2200,()=>{if(!reduce){const f=mkEl('div');f.id='lf38f';$('ui').append(f);setTimeout(()=>f.remove(),600)}snd('tap');bub(i,'찰칵!',1300)});later(3700,()=>say(i,LF.pic.yes))}],['거절',()=>say(i,LF.pic.no)]]}),
 rps:i=>{const N=['가위','바위','보'],go=k=>()=>{const c=ri(0,2),r=(k-c+3)%3;bub(i,N[c]+'!',1400);later(1500,()=>{up(i);say(i,r==0?LF.rps.even:r==1?LF.rps.win:LF.rps.lose)})};return{t:P1(LF.rps.q),b:N.map((n,k)=>[n,go(k)])}},
 quiz:i=>{const[q,A,r,x]=P1(LF.quiz.L);return{t:P1(LF.quiz.q)+q,b:A.map((n,k)=>[n,()=>{up(i);bub(i,k==r?P1(LF.quiz.ok):P1(LF.quiz.no)+x)}])}}};
const WT={pt:26,herb:9,spar:9,buy:8,sell:6,pet:9,drop:5,fr:14,way:5,pic:5,rps:7,quiz:7};
let LK='';
function askNow(tm){const L=near(12).filter(a=>a.st!='fight').sort((a,b)=>(b.i==LF.bz)-(a.i==LF.bz)||isF(b.i)-isF(a.i)||dist(a)-dist(b)).slice(0,3);if(!L.length)return 0;const a=L.find(q=>q.i==LF.bz)||P1(L);let k=a.i==LF.bz?'pt':0;
 for(let n=0;n<8;n++){if(!k){const E=Object.entries(WT).filter(([q])=>q!=LK),s=E.reduce((x,q)=>x+q[1],0);let r=Math.random()*s;k=E.find(q=>(r-=q[1])<0)[0]}const o=ASK[k](a.i);if(o){LK=k;come(a,()=>card(a,o));return 1}k=0}return 0}
function gift(i){const g=Math.random()<.5,v=60+S.hero.lv*8,k=P1(mats().filter(q=>MAT[q].p<=8+S.hero.lv*2).concat('hide'));if(g)S.sh+=v;else S.mat[k]=matN(k)+2;const t=P1(LF.herb.back);CRW.say(i,t);toast(`${CRD.list[i].n}의 답례: ${g?`스톤 ${v}`:`${MAT[k].n} ×2`}`,2600);snd('coin');save();hud()}
function befriend(i){const s=lfS();if(!s.f.includes(i))s.f.push(i);s.f=s.f.slice(-12);up(i,3);say(i,LF.fr.yes);toast(`${CRD.list[i].n} 님과 친구가 되었다.`,2200);snd('level');CRW.strip()}
CRW.befriend=befriend;CRW.unfriend=i=>{const s=lfS();s.f=s.f.filter(q=>q!=i);save();CRW.strip()};
// ----- 대련: 결투장과 같은 상대. 얻는 것도 잃는 것도 없고 체력은 돌아온다 -----
async function spar(i){if(B||mode!='map')return;const D=CRW.unit(i),A=V38.duel.t,q=st({...D.u}),h={id:'h38',ci:i,lv:D.lv,g:[1,1,1,1],xp:0,name:D.u.name,v:[q.mhp*A.hp,q.atk*A.atk,q.def,q.spd],v0:[1,1,1,1]},p=mk(D.pet.id,D.pet.lv),old=[S.hero.hp,...S.pets.map(u=>u.hp)];p.mn=1;p.t={hp:A.php,atk:A.patk};p.hp=st(p).mhp;p.w=0;h.hp=st(h).mhp;
 await Promise.race([Promise.all([extNeed('h_'+CRW.palOf(i).k),extNeed(p.id)]),new Promise(r=>setTimeout(r,2500))]);if(B||mode!='map')return;healAll();const r=await battle([p,h],false,{id:'spar',test:1,tm:'대련',soft:1,nc:1,ex:[],area:MAPS[S.map].enc?S.map:'grass',rows:'pair',nocap:'대련에서는 포획할 수 없다.',intro:`${D.u.name}${j(D.u.name,'과','와')}의 대련!`,title:D.u.name});
 S.hero.hp=Math.max(1,old[0]);S.pets.forEach((u,k)=>{u.hp=Math.min(st(u).mhp,Math.max(1,old[k+1]||1))});delete S.sn.h38;delete S.kc.h38;up(i,2);save();hud();if(r=='win'||r=='lose')later(900,()=>CRW.say(i,P1(LF.spar[r])))}
CRW.spar=spar;
// 사냥꾼 창에 더하는 단추 [글, 할 일, 못 누름]
CRW.more=i=>{const a=CRW.at(i),o=[];if(a&&a.gp)o.push([`파티에 들어가기 (${a.gp.L.length}명)`,()=>joinG(i)]);else if(!CRW.inP(i))o.push(['대련하기',()=>spar(i),Math.abs(CRW.lvOf(i)-S.hero.lv)>12||!S.pets.length]);o.push(isF(i)?['친구 끊기',()=>CRW.unfriend(i)]:['친구 추가',()=>{if(lfS().f.length>=12)return toast('친구는 열두 명까지다.');Math.random()<.85||(lfS().m[i]|0)>0?befriend(i):(up(i),say(i,LF.fr.no))}]);return o};
CRW.inG=i=>{const a=CRW.at(i);return!!(a&&a.gp)};
// ----- 함께 사냥하는 파티 -----
const SL=[[1,0],[0,1],[-1,0],[0,-1]],okC=(x,y)=>CRW.ok(x,y)&&!MAPS[S.map].exits.some(e=>Math.abs(e.x-x)<2&&Math.abs(e.y-y)<2),spot=(x,y,n)=>okC(x,y)?SL.map(([p,q])=>[x+p,y+q]).filter(([p,q])=>okC(p,q)).length>=n:0,slots=(x,y)=>SL.map(([p,q])=>[x+p,y+q]).filter(([p,q])=>okC(p,q));
const lvOK=(i,E)=>!E||!E.lv||CRW.lvOf(i)>=E.lv[0]-3&&CRW.lvOf(i)<=E.lv[1]+14;
function mobOf(){const E=MAPS[S.map].enc,L=E.t.filter(e=>e[1]>=4&&SP[e[0]]&&SP[e[0]].z<1.5&&!SP[e[0]].solo),id=(L.length?P1(L):E.t[0])[0];return{id,hp:1,n:ri(5,8),t0:lfT(),d:P1(['sw','se'])}}
function spawnG(tm){const E=MAPS[S.map].enc;if(!E||!E.t)return 0;const n=Math.random()<LF.grp.four?4:3;let C=[...CRD.list.keys()].filter(i=>!CRW.at(i)&&!CRW.inP(i)&&lvOK(i,E)&&Math.abs(CRW.lvOf(i)-S.hero.lv)<=10);if(C.length<3)C=[...CRD.list.keys()].filter(i=>!CRW.at(i)&&!CRW.inP(i)&&CRD.list[i].near!=null);if(C.length<3)return 0;
 for(let t=0;t<40;t++){const r=8+Math.random()*5,an=Math.random()*6.283,x=Math.round(S.x+Math.cos(an)*r),y=Math.round(S.y+Math.sin(an)*r);if(!spot(x,y,n))continue;const G={L:[],x,y,st:'fight',u:0,end:tm+sec(LF.grp.live),mob:mobOf(),say:tm+2500};extNeed(G.mob.id);const Q=slots(x,y);C.sort(()=>Math.random()-.5);
  // 자리를 내주느라 멀리 있는 혼자 다니는 사냥꾼을 줄인다 (화면에 그리는 사람 수를 늘리지 않으려고)
  const S1=CRW.act.filter(a=>!a.fol&&a.st!='talk'&&!a.lw).sort((a,b)=>dist(b)-dist(a));while(S1.length>1){const a=S1.shift();if(dist(a)<9)break;CRW.act.splice(CRW.act.indexOf(a),1)}
  for(let k=0;k<n&&k<C.length;k++){const[qx,qy]=Q[k],a={i:C[k],x:qx,y:qy,fx:qx,fy:qy,t0:0,dur:0,d:'s',hd:1,wd:0,ride:0,st:'gh',u:1e15,pet:0,pq:null,gp:G,at:tm+400+Math.random()*1500};face(a,x,y);extNeed('h_'+CRW.palOf(C[k]).k);CRW.act.push(a);G.L.push(a)}LFG=G;return 1}return 0}
const endG=(G,keep)=>{for(const a of G.L){a.gp=null;a.lx=a.ly=0;if(!keep)CRW.act=CRW.act.filter(q=>q!=a);else if(!a.fol){a.st='idle';a.u=lfT()+800+Math.random()*2500}}if(LFG==G)LFG=null;LFT.gp=lfT()+sec(LF.grp.gap)};
function joinG(i){const a=CRW.at(i),G=a&&a.gp;if(!G)return;const L=G.L.filter(q=>q.gp==G),far=!CRD.test&&Math.abs(CRW.lvOf(i)-S.hero.lv)>10;if(far)return say(i,LF.g.far);if(room()<L.length)return say(i,LF.g.full);const ids=L.map(q=>q.i),stay=ri(...CRD.stay);endG(G,1);ids.forEach((q,k)=>{CRW.join(q,{quiet:1,stay:stay+k});later(500+k*1100,()=>CRW.say(q,P1(LF.g.join),{k:'pt'}))});toast(`${CRD.list[i].n}의 파티에 들어갔다. (${ids.length+1}명)`,2600);snd('level')}
const gSay=(G,k)=>{const L=G.L.filter(a=>!a.say);if(L.length)say(P1(L).i,LF.g[k])};
function tickG(tm){const G=LFG;if(!G)return;G.L=G.L.filter(a=>CRW.act.includes(a)&&a.gp==G);if(G.L.length<2)return endG(G,1);if(dist(G)>21)return endG(G);const m=G.mob,ask=LFC&&LFC.a.gp==G;for(const a of G.L)if(a.fol)return endG(G,1);
 if(G.st=='fight'){for(const a of G.L){a.st='gh';a.u=1e15;if(tm>a.at&&m.hp>0){a.a0=tm;a.at=tm+1300+Math.random()*1500;m.hit=tm+170;m.hp-=1/m.n/(.8+Math.random()*.5);m.fx={t0:tm+170,v:Math.round(CRW.lvOf(a.i)*(2+Math.random()*2)+6),x:Math.random()*16-8};if(m.hp<=0){m.hp=0;G.st='win';G.u=tm+2100;m.dead=tm+260;later(600,()=>LFG==G&&gSay(G,'win'))}}}
  if(tm>G.say&&!ask){G.say=tm+4500+Math.random()*6000;gSay(G,m.hp>.75?'start':'hit')}}
 else if(tm>G.u){if(G.st=='win'){G.mob=null;if(tm>G.end&&!ask){gSay(G,'end');for(const a of G.L)a.at=0;return later(1500,()=>LFG==G&&endG(G,1)),G.u=tm+9e9}G.st='rest';G.u=tm+1500+Math.random()*3500;if(Math.random()<.55)gSay(G,'rest')}
  else if(G.st=='rest'){if(ask){G.u=tm+1500;return}if(Math.random()<.35){G.mob=mobOf();extNeed(G.mob.id);G.st='fight';G.say=tm+1200;for(const a of G.L){a.at=tm+900+Math.random()*1400;face(a,G.x,G.y)}return}
   for(let t=0;t<30;t++){const r=4+Math.random()*5,an=Math.random()*6.283,x=Math.round((G.x*2+S.x)/3+Math.cos(an)*r),y=Math.round((G.y*2+S.y)/3+Math.sin(an)*r);if(!spot(x,y,G.L.length))continue;G.x=x;G.y=y;G.st='move';G.u=tm;G.lim=tm+9000;const Q=slots(x,y);G.L.forEach((a,k)=>{a.sl=Q[k];a.go=Q[k];a.n=18;a.px=null;a.st='walk';a.t0=tm+k*180-1;a.dur=0});gSay(G,'move');break}if(G.st=='rest')G.u=tm+3000}
  else if(G.st=='move'){for(const a of G.L)if(a.st!='walk'){a.st='gh';a.u=1e15}if(tm<G.lim&&G.L.some(a=>a.st=='walk'))return;
   // 다 왔다: 실제로 선 곳 가까이에 자리를 다시 잡는다
   const cx=Math.round(G.L.reduce((s,a)=>s+a.x,0)/G.L.length),cy=Math.round(G.L.reduce((s,a)=>s+a.y,0)/G.L.length);let b=null;for(let r=0;r<=3&&!b;r++)for(let p=-r;p<=r&&!b;p++)for(let q=-r;q<=r&&!b;q++)if(spot(cx+p,cy+q,G.L.length)&&!(S.x==cx+p&&S.y==cy+q))b=[cx+p,cy+q];if(!b)return endG(G,1);G.x=b[0];G.y=b[1];const Q=slots(...b);for(const a of G.L){a.st='gh';a.u=1e15;Q.sort((p,q)=>Math.hypot(p[0]-a.x,p[1]-a.y)-Math.hypot(q[0]-a.x,q[1]-a.y));const s=Q.shift();if(s&&(s[0]!=a.x||s[1]!=a.y))CRW.step(a,tm,s[0],s[1])}G.st='set';G.u=tm+1100}
  else if(G.st=='set'){for(const a of G.L){face(a,G.x,G.y);a.at=tm+700+Math.random()*1300}G.mob=mobOf();extNeed(G.mob.id);G.st='fight';G.say=tm+900}}
}
// ----- 때때로 -----
function scene(tm){const L=near(10).filter(a=>a.st!='fight'),r=Math.random();
 if(r<.42&&L.length>1){const a=P1(L),b=L.filter(q=>q!=a).sort((p,q)=>dist(p,a)-dist(q,a))[0];if(dist(a,b)<8){const D=P1(LF.duo);hold(a);b.lw={at:a,end:tm+6000,f:()=>{hold(b,a.x,a.y);face(a,b.x,b.y);D.forEach((t,k)=>later(k*2300+100,()=>bub(k%2?b.i:a.i,t,2500)));later(D.length*2300+600,()=>{free(a);free(b)})}};return}}
 if(r<.78&&L.length){const t=see();if(t){const a=t.i!=null?CRW.at(t.i):L.sort((p,q)=>dist(p)-dist(q))[0];if(a){if(a.st!='walk')face(a,S.x,S.y);return bub(a.i,T(P1(t.L)))}}}
 if(L.length){const a=P1(L);if(Math.random()<.16&&a.st=='idle'){hold(a);bub(a.i,P1(LF.afk),5000);later(9000,()=>bub(a.i,'…',2500));later(17000,()=>{bub(a.i,P1(LF.afk2));free(a)});return}bub(a.i,T(P1(LF.bub)))}}
function see(){const p=S.ride&&S.pets[S.act],V=LF.see,O=[],m=lfS().m;for(const a of near(8)){if(isF(a.i)&&!a.hi){a.hi=1;return{i:a.i,L:V.fr}}if(m[a.i]&&!a.hi){a.hi=1;if(Math.random()<.6)return{i:a.i,L:V.met}}}
 if(S.hero.hp<st(S.hero).mhp*.4)O.push(V.low,V.low);if(p)O.push(['hyeonmu','baekho','jujak','cheongryong'].includes(p.id)?V.god:V.cool);if(lfT()-LFT.still>45000)O.push(V.idle,V.idle);if(near(8).some(a=>CRW.lvOf(a.i)<S.hero.lv-9))O.push(V.high);if(typeof rain38=='function'&&rain38()&&MAPS[S.map].land)O.push(V.rain);if(night37())O.push(V.night);if(CRW.ps().length>1)O.push(V.party);O.push(V.hi);return{L:P1(O)}}
function chatter(tm){const P=CRW.ps().map(p=>p[0]).filter(i=>CRW.at(i));if(!P.length)return;const C=LF.pc,M=MAPS[S.map],O=[C.any,C.any];if(M.cave)O.push(C.cave,C.cave);else if(!M.enc)O.push(C.town,C.town);if(night37())O.push(C.night);if(typeof rain38=='function'&&rain38()&&M.land)O.push(C.rain,C.rain);if(S.hero.hp<st(S.hero).mhp*.5)O.push(C.hurt,C.hurt);if(tm-LFT.still>40000)O.push(C.idle,C.idle);
 const L=P1(O).filter(q=>q.length<=Math.max(1,P.length)||q.length<=2&&P.length>1||P.length>1),D=P1(L.length?L:C.any.filter(q=>q.length==1)),s=P.slice().sort(()=>Math.random()-.5);D.forEach((t,k)=>later(k*2500+50,()=>{const i=s[k%Math.min(s.length,D.length)];if(CRW.inP(i))CRW.say(i,T(t),{k:'pt'})}))}
function lifeTick(tm){if(tm<LFT.tk)return;LFT.tk=tm+110;if(LFT.px!=S.x||LFT.py!=S.y){LFT.px=S.x;LFT.py=S.y;LFT.still=tm}
 if(LFC&&(tm>LFC.end||!calm()||!CRW.act.includes(LFC.a)||dist(LFC.a)>13)){const c=shut();if(c&&tm>c.end&&calm())say(c.a.i,LF.gone);if(c)free(c.a)}
 // 다가오는 중 (나에게, 또는 다른 사냥꾼에게)
 for(const a of CRW.act)if(a.lw){const g=a.lw.at||S,w=a.lw;if(a.fol||w.at&&!CRW.act.includes(w.at)){a.lw=null;if(w.at)free(w.at);continue}if(dist(a,g)<2.6){if(tm<a.t0+a.dur)continue;a.lw=null;if(!w.at){if(calm()&&!LFC&&!AQ.on){hold(a,S.x,S.y);w.f()}}else w.f()}else if(tm>w.end){a.lw=null;if(w.at){free(w.at)}else if(dist(a)<7&&calm()&&!LFC&&!AQ.on){hold(a,S.x,S.y);w.f()}else if(a.st=='walk')a.n=2}else if(a.st!='walk'||Math.hypot(a.go[0]-g.x,a.go[1]-g.y)>1.5){a.st='walk';a.go=[g.x,g.y];a.n=26;a.px=null}}
 tickG(tm);if(!lfOn()||!calm()||document.hidden)return;const k=CRW.kind(),hg=MAPS[S.map].hg||/^b_|home|rebirth/.test(S.map);
 if(!LFT.ask)Object.assign(LFT,{ask:tm+LF.ask0*1000,sc:tm+7000,pt:tm+25000,gp:tm+6000,hl:tm+60000,fr:tm+25000+Math.random()*50000,still:tm});if(hg)return;
 if(tm>LFT.gp&&!LFG&&k!='town'&&!UI.q){LFT.gp=tm+(spawnG(tm)?0:9000)}
 if(tm>LFT.sc&&!LFC){LFT.sc=tm+sec(LF.scene);scene(tm)}
 if(tm>LFT.pt){LFT.pt=tm+sec(LF.party);chatter(tm)}
 if(tm>LFT.hl&&S.hero.hp<st(S.hero).mhp*.45&&!LFC){const a=near(9).sort((p,q)=>dist(p)-dist(q))[0];LFT.hl=tm+(a?300000:8000);if(a){face(a,S.x,S.y);bub(a.i,P1(LF.heal));later(1500,()=>{if(B)return;const L=[S.hero,...S.pets.filter(p=>p==S.pets[S.act]||p.fgt)];for(const u of L)u.hp=Math.max(u.hp,Math.min(st(u).mhp,Math.round(u.hp+st(u).mhp*.45)));snd('heal');toast(`${CRD.list[a.i].n}${j(CRD.list[a.i].n,'이','가')} 체력을 채워 주었다.`,2200);up(a.i);hud();save()})}}
 if(tm>LFT.fr){LFT.fr=tm+420000+Math.random()*500000;const F=lfS().f.filter(i=>!CRW.at(i)&&!CRW.inP(i));if(F.length){const i=P1(F);CRW.sys(`친구 ${CRD.list[i].n} 님이 접속했습니다`);later(2500,()=>CRW.say(i,T(P1(LF.see.fr))))}}
 if(tm>LFT.ask&&!LFC&&!AQ.on&&!CRW.act.some(a=>a.lw)){let ok=0;const P=CRW.ps().map(p=>p[0]).filter(i=>CRW.at(i));
  if(LFG&&LFG.st!='win'&&dist(LFG)<8&&room()>=LFG.L.length&&Math.random()<.6){const a=LFG.L[0],n=LFG.L.length;if(Math.abs(CRW.lvOf(a.i)-S.hero.lv)<=10){card(a,{t:T(P1(LF.g.ask),{수:n}),b:[['들어가기',()=>joinG(a.i)],['거절',()=>say(a.i,LF.g.no)]]});ok=1}}
  else if(P.length&&room()>0&&Math.random()<.18){const i=P1(P),c=CRW.free(q=>q!=i&&!CRW.inG(q)&&Math.abs(CRW.lvOf(q)-S.hero.lv)<=8),a=CRW.at(i);card(a,{t:P1(LF.pal.q),b:[['불러요',()=>{say(i,LF.pal.yes);later(2600,()=>CRW.join(c))}],['다음에',()=>say(i,LF.pal.no)]]});ok=1}
  else ok=askNow(tm);LFT.ask=tm+(ok?sec(LF.ask):7000)}}
// ----- 그리기: 함께 사냥하는 파티의 짐승, 피해, 달려드는 몸짓 -----
const KL=300;function lifeMove(tm){const G=LFG;if(!G)return;const[cx,cy]=iso(G.x,G.y);for(const a of G.L){const k=a.a0?(tm-a.a0)/KL:1;if(k<1&&G.mob&&!reduce){const[ax,ay]=iso(a.x,a.y),s=Math.sin(Math.PI*k)*.42;a.lx=(cx-ax)*s;a.ly=(cy-ay)*s}else a.lx=a.ly=0}}
function lifeDraw(L,tm,vis){const G=LFG,m=G&&G.mob;if(!m||G.st=='move')return;const[cx,cy]=iso(G.x,G.y);if(!vis(cx,cy))return;const al=m.dead&&tm>m.dead?Math.max(0,1-(tm-m.dead)/600):Math.min(1,(tm-m.t0)/300);if(al<=0)return;const h=m.hit?(tm-m.hit)/220:1,sh=h>=0&&h<1&&!reduce?Math.sin(h*18)*3*(1-h):0;
 L.push({d:G.x+G.y,f:()=>{if(al<1)g.globalAlpha=al;mon(g,m.id,cx+sh,cy+4+(m.dead&&tm>m.dead?(tm-m.dead)/90:0),.92,m.d=='se'?1:-1,tm,h>=0&&h<.35,false,false,m.d);g.globalAlpha=1;if(!m.dead||tm<m.dead){const y=cy-56*Math.min(1.3,SP[m.id].z);g.fillStyle='rgba(20,12,6,.75)';g.fillRect(cx-19,y,38,5);g.fillStyle='#e2553c';g.fillRect(cx-18,y+1,36*Math.max(0,m.hp),3)}}});
 const f=m.fx,k=f?(tm-f.t0)/650:1;if(f&&k>=0&&k<1)L.push({d:1e6,f:()=>{g.globalAlpha=1-k*k;g.font='14px '+FONT;g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(20,12,6,.85)';const y=cy-44-k*20;g.strokeText('-'+f.v,cx+f.x,y);g.fillStyle='#ffe066';g.fillText('-'+f.v,cx+f.x,y);g.globalAlpha=1}})}
{const d0=CRW.draw;CRW.draw=(L,tm,vis)=>{lifeMove(tm);d0(L,tm,vis);try{lifeTick(tm);lifeDraw(L,tm,vis)}catch(e){if(!LFT.er){LFT.er=1;console.warn('life',e)}}}}
{const r0=CRW.reset;CRW.reset=()=>{shut();LFG=null;r0()}}
{const b0=boot;boot=function(){shut();LFG=null;LF.bz=null;for(const k in LFT)LFT[k]=0;return b0()}}
CRW.life={ask:(k,i)=>{const a=CRW.at(i),o=ASK[k](i);if(a&&o)card(a,o);return!!o},group:()=>spawnG(lfT()),join:joinG,end:()=>LFG&&endG(LFG),get g(){return LFG},scene,chatter,shut,kinds:Object.keys(ASK)}}
