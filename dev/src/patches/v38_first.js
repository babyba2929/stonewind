/* ---------- 첫걸음 ----------
   새 게임은 맨손에 펫도 없이 촌장 앞에서 시작한다. 성년식에서 첫 펫(피치피그, 1레벨, 성장률은 무작위)과 나무 몽둥이, 가죽옷을 받아 직접 장착한다(v38_guide.js). 돌도끼는 첫 사냥을 마치면 받는다. 값은 ST38
   1장 첫머리(S.q==1)의 단계 S.fl.e1: 0 첫 사냥(세 번 이기기, S.fl.ew) → 1 열매 도둑 쫓기(S.fl.thf 0~3) → 2 재료를 모아 대장장이에게(부싯돌 도끼) → 3 대왕 퐁당이 → 4 촌장에게
   e1 이 없는 하던 저장은 도둑을 쫓는 단계부터, 이미 도둑과 벗이 되었거나 펫을 포획했으면 촌장에게 가는 단계로 본다
   경험치는 전투와 퀘스트를 끝냈을 때만 받는다. 말을 걸거나 퀘스트를 받는 것만으로는 오르지 않는다 */
const ST38={pet:'apricot_pig',rw:{gear:[['wep','club'],['arm','hide']],item:[['herb',3]]},wins:3,e0:{gear:[['wep','axe']],item:[['herb',3]]},thief:{item:[['big',1]],sh:60},need:{horn:3,frond:3},smith:{gear:[['wep','flintaxe']]},king:{sh:150,item:[['big',2]],gear:[['acc','fern']]},q1:{sh:100,item:[['herb',3],['tonic',1]]},q2:{sh:100,item:[['big',2]]},fast:1,low:5};
const E1=()=>{const F=S.fl||{};return F.e1!=null?F.e1|0:F.thf>=4||!F.st0&&S.pets.length?4:1},q1ok=()=>E1()>=4;
// 받은 장비가 지금 것보다 좋으면 바로 장착한다
const wearUp=r=>{for(const[t,k]of r.gear||[])if(GT[t][k]&&S.hero[t]!=k&&(GT[t][k].v||0)>((GT[t][S.hero[t]]||{}).v||0))S.hero[t]=k;S.hero.hp=st(S.hero).mhp};
// 첫 펫의 성장률은 정해 두지 않는다. 다른 1레벨 펫과 똑같이 무작위
const petA=id=>{const m=mk(id,1);m.bd=10;return m};
// 맨손: 무기 칸이 비어 있는 것. 장비 목록에는 넣지 않는다
WEP.none={n:'맨손',v:0,lv:1,g:1};{const a0=eqSync;eqSync=function(){a0();S.eq.wep=S.eq.wep.filter(k=>k!='none')}}
// 성년식 선물: 첫 펫 한 마리와 나무 몽둥이. 받은 것을 그림으로 보여 준다
function starterWin(){dlgOff();return new Promise(res=>{const id=ST38.pet,m=petA(id),box=S.pets.length>=5;if(!S.fl.st0&&S.pets.length)S.fl.thf=4;S.fl.st0=id;S.dex[id]=1;(box?S.box:S.pets).push(m);if(S.pets.length==1)S.act=0;for(const p of S.pets)p.fgt=0;if(!box)m.fgt=1;
 const R1=S.fl.gl2?{}:ST38.rw; /* 12-30: 첫 족장은 펫만 준다. 무기와 방어구는 퀘스트마다 하나씩(v38_learn.js) */rwd(R1);if(!S.fl.gl)wearUp(R1);save();hud();snd('level');const w=winOpen('성년식 선물',1,()=>{}),x=w.querySelector('.xbtn'),h=mkEl('div');if(x)x.remove();h.style.minHeight='236px';w.append(h);gotBig({pet:[[id,1]],...R1},()=>{winShut();$('got38')&&$('got38').remove();res()})})}
// 첫 펫 그림은 미리 받아 둔다
{const b0=boot;boot=function(){const r=b0();if(S.q==0&&!S.fl.st0)EXT.mp.then(()=>extNeed(ST38.pet)).catch(()=>{});return r}}
// 성년식 없이 시작한 저장(20점 규칙, 5레벨까지)에는 켤 때 한 번 준다
{const b0=boot;boot=function(){const nw=!S.intro,r=b0(),h=S.hero;if(!nw&&!window.HERO_OFF&&!S.fl.st0&&h.n20&&!S.fl.rb&&h.lv<=5&&S.q>=1&&S.q<=2){let n=0;const go=()=>{if(n++>300||S.fl.st0)return;if(mode!='map'||pending||B||!$('win').hidden||mv||AUTO.on||AQ.on||!h.ea||h.pts>=ST20.n&&!h.a.some(v=>v))return setTimeout(go,700);sys(starterWin)};setTimeout(go,1500)}return r}}

/* ----- 열매 도둑 ----- 초원의 네 자리. 다가가면 열매를 흘리고 다음 자리로 달아난다. 세 번 몰면 멈춰서 싸우고, 이기면 가죽옷을 두고 간다. 져도 다시 할 수 있다 */
const THF={sp:'wavecrest',n:null,run:0,at:[],drop:[{item:[['herb',1]]},{sh:40},{item:[['tonic',1]]}]};
const thfOn=()=>S&&S.fl&&S.q==1&&E1()==1;
// 마을에서 초원으로 나서는 자리(zonePt) 가까이에서, 앞 자리에서 아홉~열세 걸음 떨어진 트인 땅을 차례로 고른다
function thfSpots(){const A=zonePt('grass');if(!A)return[];const w=LAND.w,ok=(x,y)=>{const t=LAND.m[y]?.[x];return(t===0||t===2)&&zkey(x,y)=='grass'},open=(x,y)=>{for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(!ok(x+a,y+b))return false;return!LANDX.some(e=>Math.hypot(e.x-x,e.y-y)<6)&&!LNPC.some(n=>Math.hypot(n.x-x,n.y-y)<4)},P=[];
 let s=[A.x,A.y];for(let i=0;i<4;i++){const lo=i?9:5,hi=i?13:9,D=new Map([[s[1]*w+s[0],0]]),q=[s];let best=null,bv=-1;for(let k=0;k<q.length;k++){const[x,y]=q[k],d=D.get(y*w+x);if(d>=lo&&open(x,y)&&P.every(p=>Math.hypot(p[0]-x,p[1]-y)>=7)){const v=hash(x*3+i,y);if(v>bv){bv=v;best=[x,y]}}if(d<hi)for(const[a,b]of D8){const X=x+a,Y=y+b,n=Y*w+X;if(!D.has(n)&&ok(X,Y)){D.set(n,d+1);q.push([X,Y])}}}if(!best)return[];P.push(best);s=best}return P}
if(W34.ok&&typeof LAND!='undefined'&&LAND&&SP[THF.sp]){THF.at=thfSpots();if(THF.at.length==4){const n=THF.n={x:THF.at[0][0],y:THF.at[0][1],n:'열매 도둑',mon:THF.sp,ms:1.5,lh:70,f:()=>thfMeet(),hide:()=>!thfOn(),v34:'thf38'};LNPC.push(n);W34.npc.thf38=n}else THF.n=null}
const thfPut=()=>{if(!THF.n||THF.run)return;const p=THF.at[Math.min(3,S.fl.thf|0)];THF.n.x=p[0];THF.n.y=p[1]};
function thfFlee(){const n=THF.n,i=S.fl.thf|0,to=THF.at[i+1];if(THF.run||i>2)return;THF.run=1;S.fl.thf=i+1;S.safe=Math.max(S.safe|0,14);snd('miss');rwd(THF.drop[i]);save();hud();{const g=$('got38');if(g){g.textContent='';const b=mkEl('b',`열매 도둑이 달아났다! (${i+1}/3)`),c=rwCells(THF.drop[i],26);b.style.fontSize='15px';c.style.cssText='flex-wrap:nowrap;align-items:center';g.style.cssText='flex-wrap:nowrap;gap:10px';g.append(b,c)}aqUI()}
 const x0=n.x,y0=n.y,L=Math.hypot(to[0]-x0,to[1]-y0)||1,k0=Math.min(1,9/L),t0=performance.now();n.run=1;n.fc=(to[0]-to[1])-(x0-y0)>=0?1:-1;
 const go=()=>{const k=Math.min(1,(performance.now()-t0)/1100);n.x=x0+(to[0]-x0)*k0*k;n.y=y0+(to[1]-y0)*k0*k;if(k<1&&thfOn())return requestAnimationFrame(go);n.run=0;n.fc=0;THF.run=0;thfPut();try{hud();aqUI()}catch(e){}};go()}
async function thfMeet(){if(!thfOn()||THF.run)return;if((S.fl.thf|0)<3)return thfFlee();
 await talk(['지친 도둑이 열매를 품에 안고 돌아섰다!']);const b=mk(THF.sp,Math.max(1,Math.min(3,S.hero.lv)));b.g=[1,1,1,1];b.t={hp:2.4,atk:.8};b.name='열매 도둑';b.hp=st(b).mhp;let won=false;
 await battle([b],true,{id:'thf38',title:'열매 도둑',soft:1,flee:1,nc:1,area:'grass',bz:1.5,intro:'열매 도둑이 덤벼든다!',nocap:'먼저 싸워 이기자.',onWin:async()=>{won=true}});mode='talk';ui();
 if(!won){await talk(['열매 도둑이 숨을 고르고 있다. 다시 도전하자.']);return}
 S.fl.thf=4;await talk(['도둑은 새끼들에게 줄 열매를 모으고 있었다. 나루는 열매를 나누어 주었다.','고마운 듯 둥지에 숨겨 둔 선물을 물어다 놓고 떠났다.']);e1Up(2,gOwn('arm','hide')?ST38.thief:{...ST38.thief,gear:[['arm','hide']]})}
// 가까이 가면 놀라서 달아난다
setInterval(()=>{try{if(!THF.n||!thfOn())return;thfPut();if(mode!='map'||B||pending||THF.run||(S.fl.thf|0)>2||!MAPS[S.map].land)return;if(Math.hypot(THF.n.x-S.x,THF.n.y-S.y)<3.3)thfFlee()}catch(e){}},200);

/* ----- 초반 (ST38.low 레벨까지) ----- 보상에 xp 를 적으면 주인공과 전투 펫, 탄 펫이 받는다. 전투 경험치는 fast 배. 부탁을 끝내면 지금 레벨에 맞는 경험치를 더 준다 */
// 받는 것은 나, 전투 펫, 지금 탄 펫(rideXp 만큼)뿐이다. 쉬는 펫은 받지 않는다 (01-02 사용자, 추가할 일 0-42)
function rwXp(x){const h=S.hero,l0=h.lv,b=batPet(),r=S.ride&&S.pets[S.act]||null,L=[[h,x]];if(b)L.push([b,x]);if(r&&r!=b)L.push([r,Math.max(1,Math.round(x*(V38.rideXp||.8)))]);for(const[u,v]of L)if(u==h||u.hp>0)gain(u,v);if(h.lv>l0&&mode=='map'&&!B&&!pending)idle();hud()}
{const r0=rwd;rwd=function(r){const t=r0(r);if(r&&r.xp)rwXp(r.xp);return t}}
{const c0=rwCells;rwCells=function(r,sz=40,nm0){const o=c0(r,sz,nm0);if(r&&r.xp){const d=mkEl('div',null,'rwc'),b=mkEl('b','EXP');b.style.cssText=`display:grid;place-items:center;width:${sz}px;height:${sz}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#b6f28a,#3f8f3a);color:#fff;font-size:${Math.round(sz*.34)}px;border:2px solid #e9ffd8`;d.setAttribute('role','img');d.setAttribute('aria-label',`경험치 ${r.xp}`);d.append(b,mkEl('i','+'+r.xp));if(nm0)d.append(mkEl('b','경험치'));o.prepend(d)}return o}}
{const x0=xpShare;xpShare=function(){const r=x0();return S.fl&&!S.fl.rb&&!B.test?r.map(([u,x])=>u.lv<ST38.low?[u,Math.round(x*ST38.fast)]:[u,x]):r}}
const qXp=()=>{const l=S.hero.lv;return Math.round(need(l)*(l<15?.3:.15))};
for(const k in SQ)if(SQ[k].rw)Object.defineProperty(SQ[k].rw,'xp',{get:qXp,enumerable:true});
{const s0=side;side=async function(k){const a=S.side[k]&&S.side[k].s,r=await s0(k);if(a!=2&&S.side[k]&&S.side[k].s==2){const x=qXp();gotBar({xp:x});rwXp(x);save()}return r}}
// 밀림에 처음 갈 때: 두 마리까지, 나보다 한 레벨 넘게 높지 않다
{const w0=wild;wild=function(M){const fs=w0(M);if(S.q!=2||S.map!='jungle'||S.hero.lv>6||S.fl.rb)return fs;const L=fs.slice(0,2);for(const f of L)if(f.lv>S.hero.lv+1){const i=L.indexOf(f),m=mk(f.id,S.hero.lv+1);m.w=1;m.hp=st(m).mhp;L[i]=m}return L}}

/* ----- 1장 첫머리의 단계 ----- */
// 다음 단계로: 보상은 그림으로, 경험치는 지금 레벨의 30%
function e1Up(n,r){S.fl.e1=n;const x=qXp(),w={...r,xp:x};rwd(w);wearUp(w);snd('level');save();hud();try{aqUI()}catch(e){}}
const e1Mat=()=>Object.keys(ST38.need).map(m=>[m,Math.min(ST38.need[m],matN(m)),ST38.need[m]]),e1Has=()=>e1Mat().every(q=>q[1]>=q[2]);
// 재료 단계에서는 초원에서 이길 때마다 모자란 재료가 적어도 하나 나온다
{const d0=dropRoll;dropRoll=function(f){const g=d0(f);if(S.q==1&&S.map=='grass'&&E1()==2){const L=e1Mat().filter(q=>q[1]<q[2]).sort((a,b)=>a[1]/a[2]-b[1]/b[2]);if(L.length&&!Object.keys(ST38.need).some(k=>g[k])){const k=L[0][0];g[k]=1;S.mat[k]=matN(k)+1}}return g}}
const e1Smith=()=>LNPC.find(n=>n.n=='대장장이 무쇠');
function e1Goal(){const e=E1();return e==0?`초원에서 짐승과 싸워 이기자. (${Math.min(ST38.wins,S.fl.ew|0)}/${ST38.wins})`:e==1?`초원에서 열매 도둑을 쫓아가자. (${Math.min(3,S.fl.thf|0)}/3)`:e==2?e1Has()?'재료를 다 모았다. 대장장이 무쇠에게 가자.':`초원에서 재료를 모으자. (${e1Mat().map(([m,a,b])=>`${MAT[m].n} ${a}/${b}`).join(', ')})`:e==3?'물빛 호숫가의 대왕 퐁당이를 물리치자.':'촌장에게 돌아가자.'}
// 화살표가 가리키는 곳, 자동 진행이 할 일
function e1Guide(){const e=E1();return e==1&&THF.n&&!THF.run?THF.n:e==2&&e1Has()&&e1Smith()?e1Smith():e==3&&PKG.n?PKG.n:S.map=='grass'&&e!=1?null:zonePt('grass')}
function e1Plan(){const e=E1(),txt=e1Goal();return e==0?{hunt:'grass',txt}:e==1?THF.n&&!THF.run?{to:THF.n,txt:'열매 도둑 쫓기'}:THF.run&&S.map=='grass'?{wait:1,txt:'열매 도둑 쫓기'}:{zone:'grass',txt:'열매 도둑 쫓기'}:e==2?e1Has()&&e1Smith()?{to:e1Smith(),txt:'대장장이에게 가기'}:{hunt:'grass',txt}:PKG.n?{to:PKG.n,boss:1,txt:'대왕 퐁당이에게 가기'}:null}
// 첫 사냥: 이긴 전투를 센다
{const b0=battle;battle=async function(f,boss,opt){const at=S.map,r=await b0(f,boss,opt);if(r=='win'&&S.q==1&&S.fl.e1===0&&!(opt&&opt.id)&&MAPS[at]&&MAPS[at].enc){S.fl.ew=(S.fl.ew|0)+1;if(S.fl.ew>=ST38.wins){setTimeout(()=>{if(S.fl.e1!==0)return;e1Up(1,S.fl.gl2?{gear:ST38.e0.gear}:ST38.e0);if(S.fl.gl2)LRN39.teach();toast('풀밭에 열매가 흩어져 있다. 곳간의 열매를 훔친 도둑의 흔적이다!',3600)},700)}}return r}}
// 대장장이: 굽은 뿔과 잎사귀(손잡이 끈)를 가져가면 부싯돌 도끼
{const n=e1Smith();if(n){const f0=n.f;n.f=async function(){if(S.q==1&&E1()==2){if(!e1Has()){await talk([`무쇠: 네 도끼는 무디구나. 초원 짐승에게서 ${Object.keys(ST38.need).map(m=>`${MAT[m].n} ${ST38.need[m]}개`).join(', ')}를 구해 오면 제대로 된 걸 만들어 주지.`]);return}
  for(const m in ST38.need)S.mat[m]=matN(m)-ST38.need[m];await talk(['무쇠: 좋은 재료야. 잠깐만 기다려라.','땅, 땅, 땅… 단단한 부싯돌 도끼가 완성되었다!','무쇠: 호숫가에 덩치 큰 퐁당이가 눌러앉아 물을 못 긷는다더라. 새 도끼를 시험해 봐라.']);e1Up(3,ST38.smith);return}return f0.apply(this,arguments)}}}
// 대왕 퐁당이: 물빛 호숫가에 있다. 져도 다시 할 수 있다
const PKG={n:null};{const p=W34.ok&&typeof zspot=='function'&&zspot('lake',.35);if(p&&SP.pond){PKG.n={x:p[0],y:p[1],n:'대왕 퐁당이',mon:'pond',ms:2.5,lh:86,f:()=>pkgMeet(),hide:()=>!(S&&S.fl&&S.q==1&&E1()==3),v34:'pkg38'};LNPC.push(PKG.n);W34.npc.pkg38=PKG.n}}
async function pkgMeet(){await talk(['커다란 퐁당이가 샘을 막고 앉아 꿈쩍도 하지 않는다.']);const b=mk('pond',Math.max(4,Math.min(6,S.hero.lv+1)));b.g=[1,1,1,1];b.t={hp:2.6,atk:1};b.name='대왕 퐁당이';b.hp=st(b).mhp;let won=false;
 await battle([b],true,{id:'pkg38',title:'대왕 퐁당이',soft:1,flee:1,nc:1,area:'lake',bz:2.1,intro:'대왕 퐁당이가 배를 부풀렸다!',nocap:'너무 커서 포획할 수 없다.',bp:{sk:[{kind:'atk',w:3},{n:'물벼락',kind:'all',m:.7,w:1},{n:'배로 누르기',kind:'one',m:1.4,charge:'배를 크게 부풀린다…',w:1}]},onWin:async()=>{won=true}});mode='talk';ui();
 if(!won){await talk(['대왕 퐁당이가 하품을 한다. 체력을 채우고 다시 오자.']);return}
 await talk(['대왕 퐁당이가 물속으로 돌아갔다. 샘이 다시 솟는다!']);e1Up(4,ST38.king)}
