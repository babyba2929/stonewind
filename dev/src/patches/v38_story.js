/* ---------- 1장 뒷이야기 ---------- 밀림 퀘스트를 마친 뒤(S.q 3) 타오름과 싸우기 전까지 이어지는 이야기 퀘스트. 글과 상은 V38.story.list
   저장: S.fl.m1 몇째 이야기인지(끝나면 목록 길이), S.fl.ms 0 맡으러 가기 · 1 하는 중 · 2 돌아가기, S.fl.mp 한 일(자리마다 한 비트, 합동 공격은 잡은 수)
   타오름을 먼저 이기면(S.boss) 남은 이야기는 건너뛴다. 이 이야기가 생기기 전의 저장은 지금 레벨에 맞는 곳부터 시작한다 */
const SY38=window.V38&&V38.story||null,SYL=SY38&&LAND&&W34.ok?SY38.list:[];
const syI=()=>{const F=S.fl;if(F.m1==null){const i=S.hero.lv>=13?SYL.length:SYL.findIndex(q=>q.lv>=S.hero.lv-1);F.m1=i<0?SYL.length:i;F.ms=0;F.mp=0}return F.m1};
// 밀림을 아직 안 마친 저장은 첫 이야기부터다. 레벨에 맞춰 건너뛰는 것은 이 이야기가 생기기 전에 이미 밀림을 마친 저장뿐이다
{const h0=hud;hud=function(){if(S&&S.fl&&S.q<3&&S.fl.m1!==0){S.fl.m1=0;S.fl.ms=0;S.fl.mp=0}return h0.apply(this,arguments)}}
const syOn=()=>!!(S&&S.fl&&S.q==3&&!S.boss&&SYL.length&&syI()<SYL.length),syQ=()=>syOn()?SYL[syI()]:null,syBit=k=>(S.fl.mp|0)>>k&1;
const syN=Q=>(Q.at||Q.to||[]).length,syCnt=Q=>{let n=0;for(let k=0;k<syN(Q);k++)n+=syBit(k);return n};
const syMat=Q=>Object.keys(Q.need).map(m=>[m,Math.min(Q.need[m],matN(m)),Q.need[m]]);
const syS=Q=>{const s=S.fl.ms|0;return s==1&&Q.ty=='mat'&&syMat(Q).every(q=>q[1]>=q[2])?2:s};
// 할 일의 글
function syProg(Q){return Q.ty=='gang'?`(${Math.min(Q.n,S.fl.mp|0)}/${Q.n})`:Q.ty=='mat'?`(${syMat(Q).map(([m,a,b])=>`${MAT[m].n} ${a}/${b}`).join(', ')})`:syN(Q)?`(${syCnt(Q)}/${syN(Q)})`:''}
const syGoal=Q=>{const s=syS(Q);return s==1?`${Q.g} ${syProg(Q)}`.trim():s==2?`${Q.who}에게 돌아가기`:`${Q.who}에게 말 걸기`};
const syNpc=n=>LNPC.find(p=>p.n==n&&!p.sy);
const syPick=(z,fr)=>zspot(z,fr);
// 물건, 짐승, 우두머리의 자리를 만들어 둔다. 그 이야기를 하는 동안에만 보인다
const SYO=[];SYL.forEach((Q,i)=>{const me=()=>syOn()&&syI()==i&&(S.fl.ms|0)==1,add=(n,k)=>{n.sy=1;n.v34=`sy_${Q.id}_${k}`;LNPC.push(n);W34.npc[n.v34]=n;SYO.push([i,k,n])};
 if(Q.ty=='spots'||Q.ty=='track'||Q.ty=='calm')Q.at.forEach((a,k)=>{const p=syPick(a[0],a[1]);if(!p)return;const vis=()=>me()&&(Q.ob=='bcn39'||!syBit(k))&&(Q.ty!='track'||syCnt(Q)==k);
  if(Q.ty=='calm')add({x:p[0],y:p[1],n:'겁먹은 '+SP[a[2]].n,mon:a[2],ms:1.5,lh:70,f:()=>syCalm(Q,k),hide:()=>!vis()},k);
  else{const n={x:p[0],y:p[1],n:Q.on,ob:Q.ty=='track'?'trk39':Q.ob,f:()=>sySpot(Q,k),hide:()=>!vis()};if(Q.ob=='bcn39')n.lit=()=>syBit(k);add(n,k)}});
 if(Q.ty=='boss'){const p=syPick(Q.z,Q.fr);if(p)add({x:p[0],y:p[1],n:Q.b.n,mon:Q.b.sp,ms:2.2,lh:86,f:()=>syBoss(Q),hide:()=>!me()},0)}});
// 발자국과 봉화 그리기
{const o0=obDraw;obDraw=function(c,n,x,y,tm){if(n.ob=='trk39'){c.save();c.globalAlpha=.65+.35*Math.abs(Math.sin(tm/420));for(const[a,b]of[[-18,6],[0,-2],[17,-10]])uiDraw(c,'icon_pet',x+a-9,y+b-9,18,18);c.restore();return}
 if(n.ob=='bcn39'){const on=n.lit&&n.lit();A(c,'o_boulder',x,y+3,1.35);if(on){c.save();const a=reduce?.7:.6+.3*Math.sin(tm/160),q=c.createRadialGradient(x,y-34,4,x,y-34,80);q.addColorStop(0,`rgba(255,190,80,${.55*a})`);q.addColorStop(1,'rgba(255,150,40,0)');c.fillStyle=q;c.fillRect(x-80,y-114,160,160);c.restore();A(c,'o_torch',x-13,y-8,.95);A(c,'o_torch',x+13,y-8,.95);A(c,'o_torch',x,y-14,1.35)}label(c,on?'타오르는 봉화':n.n,x,y-(on?104:50));return}return o0(c,n,x,y,tm)}}
// ----- 전투 -----
async function syFight(ids,o){const L=ids.map((id,i)=>{const b=mk(id,Math.max(1,o.lv));b.g=[1,1,1,1];b.t={hp:o.hp||1,atk:o.atk||1};if(o.name&&ids.length==1)b.name=o.name;b.hp=st(b).mhp;return b});let won=false;
 await battle(L,true,{id:'sy38',title:o.name||'',soft:1,flee:1,nc:1,area:o.z,bz:o.bz||1.2,intro:o.it||`${o.name||'짐승들'}이 덤벼든다!`,nocap:'지금은 포획할 때가 아니다.',...(o.sk?{bp:{sk:o.sk}}:{}),onWin:async()=>{won=true}});mode='talk';ui();return won}
const syLv=Q=>Math.max(Q.lv-1,Math.min(Q.lv+1,S.hero.lv));
function sySet(k,Q){S.fl.mp=(S.fl.mp|0)|1<<k;if(syCnt(Q)>=syN(Q))S.fl.ms=2;save();hud();try{aqUI()}catch(e){}}
async function sySpot(Q,k){if(syQ()!==Q||syBit(k))return;const a=Q.at[k],e=a[3];if(a[2])await talk(a[2]);if(e&&!await syFight(e.f,{lv:syLv(Q),hp:e.hp,atk:e.atk,z:a[0],it:`${e.n}이 덤벼든다!`})){await talk(['숨을 고르고 다시 오자.']);return}
 snd(Q.ob=='bcn39'?'elfire':'level');sySet(k,Q);if(Q.ty=='track'&&e)await talk(['콩이가 나루의 다리에 매달렸다. 아이에게 데려가자!']);else if((S.fl.ms|0)==2)await talk([`${Q.who}에게 돌아가자.`])}
async function syCalm(Q,k){if(syQ()!==Q||syBit(k))return;const[,,id,see,opt,ok,yes]=Q.at[k];log(`${SP[id].n}: ${see}\n어떻게 할까?`);const i=AQ.on?ok:await choose([...opt,'물러나기']);if(i<0||i==opt.length)return;if(i!=ok){snd('miss');await talk([`${SP[id].n}${j(SP[id].n,'이','가')} 더 겁을 먹고 몸을 웅크렸다. 다시 살펴보자.`]);return}
 snd('heal');await talk([yes]);sySet(k,Q);if((S.fl.ms|0)==2)await talk([`${Q.who}에게 돌아가자.`])}
async function syBoss(Q){if(syQ()!==Q)return;const b=Q.b;if(!await syFight([b.sp],{lv:Math.max(b.lv-1,Math.min(b.lv+1,S.hero.lv)),hp:b.hp,atk:b.atk,z:Q.z,bz:b.z,it:b.it,sk:b.sk,name:b.n})){await talk(['아직 힘이 모자란다. 체력을 채우고 다시 오자.']);return}
 if(Q.back===0)return syEnd(Q);S.fl.ms=2;save();hud();await talk([`${b.n}${j(b.n,'을','를')} 물리쳤다! ${Q.who}에게 알리자.`])}
async function syWaves(Q){for(let i=0;i<Q.wv.length;i++){if(!await syFight(Q.wv[i],{lv:syLv(Q),hp:Q.hp,atk:Q.atk,z:'volcano',it:`${i+1}번째 무리가 몰려온다!`})){await talk(['숯검댕: 괜찮아? 숨 좀 돌리고 다시 해 보자.']);return}for(const u of[S.hero,...S.pets])if(u.hp>0){const m=st(u).mhp;u.hp=Math.min(m,Math.round(u.hp+m*.35))}hud()}await syEnd(Q)}
// 이야기 하나를 마친다: 끝말 → 상 → 다음 이야기
async function syEnd(Q){if(syQ()!==Q)return;if(Q.ty=='mat')for(const m in Q.need)S.mat[m]=matN(m)-Q.need[m];await talk(Q.end);S.fl.m1=syI()+1;S.fl.ms=0;S.fl.mp=0;const w={...Q.rw,xp:Math.round(need(S.hero.lv)*SY38.xp)};rwd(w);wearUp(w);snd('level');save();hud();try{aqUI()}catch(e){}
 const N=syQ();setTimeout(()=>toast(N?`다음 이야기 「${N.t}」`:'이제 타오름을 만나러 가자!',2600),2600)}
// ----- 사람 ----- 이야기를 맡기거나 끝내는 사람은 먼저 이야기부터 한다
async function syTalk(name){const Q=syQ();if(!Q)return false;const s=syS(Q);
 if(Q.ty=='talks'&&s==1){const k=Q.to.findIndex(q=>q[0]==name);if(k>=0&&!syBit(k)){await talk(Q.to[k][1]);rwd(Q.to[k][2]);snd('level');sySet(k,Q);if((S.fl.ms|0)==2)await talk([`${Q.who}에게 돌아가자.`]);return true}}
 if(Q.who!=name){if(name!='촌장')return false;await talk([`촌장: ${s==0?`먼저 ${Q.who}${j(Q.who,'을','를')} 찾아가 보거라. 너를 기다리고 있단다.`:'서두르지 않아도 된다. 하나씩 해 나가면 되는 게야.'}`]);return true}
 if(s==0){S.fl.ms=1;S.fl.mp=0;await talk(Q.ask);snd('buy');save();hud();try{aqUI()}catch(e){}if(syS(Q)!=2&&Q.ty!='waves')return true}
 if(syS(Q)==2){await syEnd(Q);return true}
 if(Q.ty=='waves'){if(!AQ.on){log(`${Q.who}: 준비됐어?`);const i=await choose(['막아 낸다','준비하고 올게']);if(i!=0)return true}await syWaves(Q);return true}
 await talk([`${Q.who.split(' ').pop()}: 부탁한 일은 어떻게 되어 가? (${syGoal(Q)})`]);return name=='촌장'}
{const W0=new Set;for(const Q of SYL){W0.add(Q.who);for(const q of Q.to||[])W0.add(q[0])}W0.add('촌장');for(const nm0 of W0){const n=syNpc(nm0);if(!n){console.warn('story npc',nm0);continue}const f0=n.f;n.f=async function(){if(syOn()&&await syTalk(nm0))return;return f0.apply(this,arguments)}}}
// 합동 공격 배우기: 이 이야기를 하는 동안은 같은 짐승을 노리면 순발력이 달라도 늘 합동 공격이 나온다. 쓰러뜨리는 순간 센다
const syGk=()=>{const Q=syQ();return Q&&Q.ty=='gang'&&(S.fl.ms|0)==1?Q:null};
function syGang(){const Q=syGk();if(!Q)return;S.fl.mp=(S.fl.mp|0)+1;if(S.fl.mp>=Q.n)S.fl.ms=2}
{const b0=battle;battle=async function(){const q=syGk(),r=await b0.apply(this,arguments);if(q){save();hud();if(syOn()&&(S.fl.ms|0)==2)setTimeout(()=>toast(`합동 공격을 익혔다! ${q.who}에게 돌아가자.`,2600),900)}return r}}
// 재료 이야기에서는 이길 때마다 모자란 재료가 하나는 나온다
{const d0=dropRoll;dropRoll=function(f){const g=d0(f),Q=syQ();if(Q&&Q.ty=='mat'&&(S.fl.ms|0)==1&&MAPS[S.map].enc&&MAPS[S.map].enc.lv[0]>=4){const L=syMat(Q).filter(q=>q[1]<q[2]).sort((a,b)=>a[1]/a[2]-b[1]/b[2]);if(L.length&&!Object.keys(Q.need).some(k=>g[k])){const k=L[0][0];g[k]=1;S.mat[k]=matN(k)+1}}return g}}
// ----- 목표, 화살표, 느낌표, 자동 진행 -----
function syTo(Q){const s=syS(Q),near=L=>L.sort((a,b)=>Math.hypot(a.x-S.x,a.y-S.y)-Math.hypot(b.x-S.x,b.y-S.y))[0]||null;if(s!=1||Q.ty=='waves')return syNpc(Q.who);if(Q.ty=='talks'){const k=Q.to.findIndex((q,k)=>!syBit(k));return syNpc(Q.to[k][0])}
 const L=SYO.filter(([i,k,n])=>i==syI()&&!syBit(k)&&!n.hide()).map(q=>q[2]);return near(L)}
{const g0=goal;goal=function(){const Q=contOf(contY())==1&&syQ();return Q?`「${Q.t}」 ${syGoal(Q)}`:g0()}}
{const l0=landGuide;landGuide=function(){const Q=MAPS[S.map].land&&contOf(contY())==1&&syQ();if(!Q)return l0();return syTo(Q)||(Q.ty=='mat'?zonePt('jungle'):null)}}
{const m0=marks;marks=function(){const o=m0(),Q=syQ();if(Q){const s=syS(Q);if(s==0)o.set(Q.who,'new');else if(s==2)o.set(Q.who,'ready');else if(Q.ty=='waves')o.set(Q.who,'new');else if(Q.ty=='talks')Q.to.forEach((q,k)=>{if(!syBit(k))o.set(q[0],'ready')})}return o}}
{const m0=aqMain;aqMain=function(){const Q=contOf(contY())==1&&syQ();if(!Q)return m0();const s=syS(Q),txt=`「${Q.t}」 ${syGoal(Q)}`;if(s==1){if(Q.ty=='gang')return{hunt:aqZone(),txt};if(Q.ty=='mat'){const L=syMat(Q).filter(q=>q[1]<q[2])[0];return S.hero.lv<7?{hunt:'jungle',txt}:aqMat(L[0],txt)}if(Q.ty=='boss'||Q.ty=='waves'){const t=syTo(Q);return t?{to:t,boss:1,txt}:{stop:'갈 곳을 찾지 못했다.'}}}const t=syTo(Q);return t?{to:t,txt}:{stop:'갈 곳을 찾지 못했다.'}}}
