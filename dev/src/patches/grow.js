/* ---------- 속성(지·수·화·풍), 펫의 성장, 합동 공격, 잡은 만큼 받는 경험치, 탑승 ----------
 2026-12-24 사용자 요청으로 더한 규칙을 한곳에 모았다. 값만 바꾸려면 여기의 표와 상수만 고치면 된다.
 1) 속성: 종마다 [지, 수, 화, 풍] 네 수치(합 10)를 가진다. 지 > 수 > 화 > 풍 > 지. 그림의 색을 따라 정했다 (ELM, species.js 의 elements).
 2) 펫의 성장: Lv1 처음 능력치를 개체마다 다르게 뽑고(v0), 레벨이 오를 때마다 오르는 폭도 그때그때 다르다. 쌓인 능력치는 펫마다 v 에 적힌다.
 3) 합동 공격: 순발력이 비슷한 우리 편 둘 이상이 같은 적을 「공격」으로 노리면 함께 달려들고 피해를 더해 한 번에 준다.
 4) 경험치: 적을 쓰러뜨린 쪽이 그 적의 경험치를 받는다. 합동 공격으로 쓰러뜨리면 함께한 모두가 받는다.
 5) 탑승: 탄 펫의 공격력·방어력 일부가 나루에게 더해진다. HP는 따로이고, 맞으면 둘이 함께 다치되 각자의 방어력으로 셈한다.
 6) 길들이기: 어느 레벨이든 길들일 수 있다. HP가 적을수록, 나루의 레벨이 높을수록 잘 된다. 야생에서 자란 짐승은 Lv1부터 키운 펫보다 약하다. */

// 속성 네 가지. 차례는 지, 수, 화, 풍. 저장·그림·소리에 쓰는 안쪽 이름은 예전 그대로 땅, 물, 불, 바람이다
const ELK=['땅','물','불','바람'],ELN={땅:'지',물:'수',불:'화',바람:'풍'},ELA={지:'땅',수:'물',화:'불',풍:'바람',earth:'땅',water:'물',fire:'불',wind:'바람'};
const eaPure=e=>ELK.map(k=>k==e?10:0),eaTop=a=>ELK[a.indexOf(Math.max(...a))];
const eaTxt=a=>ELK.map((k,i)=>a[i]?ELN[k]+a[i]:'').filter(Boolean).join(' ')||'없음';
// 기존 13종의 속성 [지, 수, 화, 풍]. 그림의 색을 따랐다: 초록은 지, 빨강은 화, 파랑은 수, 노랑이나 하양이 섞이면 풍
const ELM={ppul:[0,0,4,6],leaf:[6,0,0,4],pond:[0,9,0,1],vine:[7,0,0,3],swamp:[4,6,0,0],fang:[8,0,0,2],sand:[0,0,3,7],brook:[0,8,0,2],dusk:[0,0,8,2],ember:[0,0,10,0],rock:[10,0,0,0],coal:[0,0,6,4],lord:[0,0,10,0]};
for(const k in ELM)if(SP[k]){SP[k].ea=ELM[k];SP[k].el=eaTop(ELM[k])}
// 종의 속성 수치. 적혀 있지 않거나 대표 속성(el)과 맞지 않으면 대표 속성 하나가 10이다
const EL0={ppul:'땅',sand:'땅',lion_gold:'땅'}; // 예전에 지(땅)였다가 지가 0이 된 종. 부탁 「네 속성」에서는 예전처럼 지로도 센다 (예전 저장의 진행 유지)
// 바탕 종을 빌리는 새 펫의 속성: 배분(sp.ea)이 있으면 그것, 속성 하나만 바탕과 다르게 적었으면 그 속성 10, 아니면 바탕 종 그대로
const spEl=(sp,b)=>{const ea=Array.isArray(sp.ea)&&sp.ea.length==4&&sp.ea.every(v=>v>=0)&&sp.ea.reduce((x,y)=>x+y,0)==10?sp.ea.slice():null,el=EL[sp.el]?sp.el:b.el;
 if(ea)return{ea,el:ea[ELK.indexOf(el)]==Math.max(...ea)?el:eaTop(ea)};return el==b.el&&Array.isArray(b.ea)?{el,ea:b.ea.slice()}:{el,ea:eaPure(el)}};
const eaOf=id=>{const s=SP[id],k=ELK.indexOf(s.el);if(!Array.isArray(s.ea)||s.ea.length!=4||s.ea[k]!=Math.max(...s.ea))s.ea=eaPure(s.el);return s.ea};
// elements 칸 읽기: {지:5,수:5} (땅, 물, 불, 바람 / earth, water, fire, wind 로 적어도 된다) 또는 [지, 수, 화, 풍]. 합이 10이 아니면 비율대로 10에 맞춘다
function eaRead(v,warn){let a=null;if(Array.isArray(v)&&v.length==4)a=v.slice();else if(v&&typeof v=='object'&&!Array.isArray(v)){a=[0,0,0,0];for(const k in v){const i=ELK.indexOf(ELA[k]||k);if(i<0){warn&&warn.push(`elements: "${k}"${j(String(k),'은','는')} 모르는 속성이다. 지, 수, 화, 풍 가운데 적는다.`);continue}a[i]=v[k]}}
 if(!a){if(v!=null&&warn)warn.push('elements: {지:5, 수:5} 처럼 적는다. element 를 쓴다.');return null}
 a=a.map(n=>typeof n=='number'&&isFinite(n)&&n>0?n:0);const t=a.reduce((x,y)=>x+y,0);if(!t){warn&&warn.push('elements: 수치가 없어 element 를 쓴다.');return null}
 if(t!=10||a.some(n=>n%1)){const r=a.map(n=>n*10/t),f=r.map(Math.floor);let left=10-f.reduce((x,y)=>x+y,0);for(const[,i]of r.map((n,i)=>[n-f[i],i]).sort((p,q)=>q[0]-p[0])){if(left<=0)break;f[i]++;left--}a=f;warn&&warn.push(`elements: 합이 10이 되게 맞췄다 (${eaTxt(a)}).`)}
 return a}
// 속성 상성. 공격하는 쪽과 맞는 쪽의 속성 수치를 곱해 더한다. 한 속성끼리면 예전과 같이 1.5배(강함), 0.7배(약함)이고,
// 지5 수5 가 화10 을 치면 수 5만큼만 화를 이겨 1.25배가 된다
const ELB=ELK.map(a=>ELK.map(d=>EL[a].beats===d?.5:EL[d].beats===a?-.3:0));
const emul2=(A,D)=>{let m=1;for(let i=0;i<4;i++)if(A[i])for(let k=0;k<4;k++)if(D[k])m+=A[i]*D[k]*ELB[i][k]/100;return+m.toFixed(3)};
const EGOOD=1.06,EBAD=.94; // 이 이상이면 "상성이 좋다", 이하면 "상성이 나쁘다" (같은 종끼리는 많아야 1.05 라서 알리지 않는다)
// 속성 표시 (창): 수치가 있는 속성마다 그림(없으면 색 점), 이름, 수치
function eaEl(ea){const d=mkEl('dd');d.style.cssText='display:flex;gap:2px 7px;align-items:center;flex-wrap:wrap';ELK.forEach((k,i)=>{if(!ea[i])return;const c=mkEl('span');c.style.cssText='display:inline-flex;gap:3px;align-items:center;white-space:nowrap';if(UISK[UIEL[k]])c.append(uiIco(UIEL[k],'',16));else{const o=mkEl('i');o.style.cssText=`width:10px;height:10px;border-radius:50%;display:inline-block;background:${EL[k].c}`;c.append(o)}c.append(ELN[k]+ea[i]);d.append(c)});d.setAttribute('aria-label','속성 '+eaTxt(ea));return d}
const eaNote=ea=>{const a=ELK.map((k,i)=>ea[i]?`${ELN[k]}${j(ELN[k],'은','는')} ${ELN[EL[k].beats]}에`:'').filter(Boolean);return a.join(', ')+' 강하다.'};
// 전투 화면: HP 막대 옆 대표 속성 아래에 둘째 속성을 작게 그린다
function bEl2(s,ex,ey){const top=ELK.indexOf(s.el);let k=-1;s.ea.forEach((v,i)=>{if(i!=top&&v&&(k<0||v>s.ea[k]))k=i});if(k<0)return;const n=ELK[k];if(!uiDraw(g,UIEL[n],ex-13,ey+1,11,11)){g.fillStyle=EL[n].c;g.strokeStyle='#2b1a10';g.lineWidth=1;g.beginPath();g.arc(ex-8,ey+7,4.5,0,7);g.fill();g.stroke()}}

/* ----- 펫의 성장 -----
 펫 한 마리의 칸: g 자질 네 값(0.85~1.18, 길들일 때 정해진다), v0 Lv1 처음 능력치 [HP, 공격, 방어, 순발], v 지금까지 쌓인 능력치.
 평균은 예전 식(종 기본값 × (1 + 레벨마다 GRB × 자질 × 종의 성장률))과 같고, 처음 값과 레벨마다 오르는 폭이 개체마다, 그때마다 다르다.
 예전 저장의 펫은 fixGrow 가 그때의 능력치를 그대로 v 에 옮기므로 달라지지 않고, 그 뒤의 레벨업부터 새 방식으로 자란다. */
const STK=['hp','atk','def','spd'],GRB=[.2,.13,.13,.1],GRV=[.5,1.5],V0R=.12;
// 예전 식: 레벨만으로 정해지는 능력치. 예전 저장을 옮길 때와 v 가 없는 개체(타오름)에 쓴다
const petOld=u=>{const s=SP[u.id],G=s.gr||GR1,l=u.lv-1;return STK.map((k,i)=>s[k]*(1+GRB[i]*l*u.g[i]*G[i]))};
// Lv1 처음 능력치: 종의 기본값에서 ±12% (적어도 ±1) 사이로 뽑는다
function petInit(m){const s=SP[m.id];m.v0=STK.map(k=>{const d=Math.max(1,Math.round(s[k]*V0R));return Math.max(1,s[k]+ri(-d,d))});m.v=m.v0.slice();return m}
const petOk=a=>Array.isArray(a)&&a.length==4&&a.every(n=>typeof n=='number'&&isFinite(n)&&n>0);
// v 가 없는 펫(예전 저장)에 지금 능력치를 그대로 옮겨 적는다
function petFix(m){if(!petOk(m.g))m.g=[1,1,1,1];if(petOk(m.v)){if(!petOk(m.v0))delete m.v0;return m}m.v=petOld(m);m.v0=STK.map(k=>SP[m.id][k]);return m}
// 레벨이 하나 오를 때: 능력치마다 평균 성장의 0.5~1.5배가 오른다. 레벨을 올리기 직전에 부른다
function petGrow(m){petFix(m);const s=SP[m.id],G=s.gr||GR1;m.v=m.v.map((x,i)=>+(x+s[STK[i]]*GRB[i]*m.g[i]*G[i]*rnd(GRV[0],GRV[1])).toFixed(3));return m}
function fixGrow(){for(const p of S.pets){petFix(p);const m=st(p).mhp;if(!(p.hp<=m))p.hp=m}}
const v0Txt=m=>petOk(m.v0)?`HP ${m.v0[0]} · 공격 ${m.v0[1]} · 방어 ${m.v0[2]} · 순발 ${m.v0[3]}`:'';

/* ----- 길들이기 -----
 어느 레벨의 짐승이든 길들일 수 있다 (타오름은 안 된다). 확률 = 종의 cap × 장신구 × (1.3 − 남은 HP 비율) × 레벨 보정.
 레벨 보정은 나루의 레벨이 상대보다 높을수록 커진다 (한 레벨에 CAPL.k, CAPL.lo ~ CAPL.hi 배).
 길들인 짐승은 레벨을 그대로 갖지만, 야생에서 자란 몫(Lv1 처음 능력치에서 늘어난 만큼)은 WILDK 배만 쳐 준다.
 그래서 다 자란 짐승을 잡으면 바로 쓸 수 있는 대신, 같은 레벨까지 Lv1부터 키운 펫보다 약하다. 길들인 뒤의 성장은 똑같다. */
const CAPL={k:.08,lo:.4,hi:1.8},WILDK=.7;
const capRate=t=>Math.min(.95,SP[t.id].cap*(ACC[S.hero.acc]?.c||1)*(1.3-t.hp/st(t).mhp)*Math.max(CAPL.lo,Math.min(CAPL.hi,1+CAPL.k*(S.hero.lv-t.lv))));
function tamed(t){const src=petOk(t.v0)&&petOk(t.v)?t:mk(t.id,t.lv),m={id:t.id,lv:t.lv,g:petOk(t.g)?t.g:src.g,xp:0,v0:src.v0.slice()};m.v=src.v0.map((x,i)=>+(x+(src.v[i]-x)*WILDK).toFixed(3));if(t.lv>1)m.wl=t.lv;return m}

/* ----- 잡은 만큼 받는 경험치 -----
 적을 쓰러뜨린 쪽에 그 적의 경험치를 적어 두었다가(B.kx) 싸움에서 이긴 뒤에 준다. 합동 공격으로 쓰러뜨리면 함께한 모두가 그만큼씩 받는다.
 탄 펫은 나루가 잡은 만큼 함께 받는다 (같이 싸우고 같이 맞으므로). 싸움에 나서지 않은 펫은 받지 못한다.
 쓰러진 펫도 쓰러지기 전에 잡은 몫은 받는다 (레벨이 올라도 쓰러진 채다). */
const foeXp=f=>Math.round(SP[f.id].xp*(1+.35*(f.lv-1)));
function bKill(us,t){if(!B||!B.foes.includes(t))return;B.kx||(B.kx=new Map());const x=foeXp(t);for(const u of us)if(!B.foes.includes(u))B.kx.set(u,(B.kx.get(u)||0)+x);if(us.includes(S.hero)&&B.rp)B.kx.set(B.rp,(B.kx.get(B.rp)||0)+x)}
// 이긴 뒤 나눌 경험치 [받는 쪽, 경험치]. 나루, 싸움에 나선 펫, 탄 펫을 적는다
function xpShare(){const kx=B.kx||new Map(),h=S.hero,out=[[h,kx.get(h)||0]];for(const p of S.pets){const x=kx.get(p)||0;if(x||(p.hp>0&&(B.pets.includes(p)||p==B.rp)))out.push([p,x])}return out}

/* ----- 합동 공격 -----
 차례가 정해진 뒤(gangPlan) 우리 편의 「공격」 가운데 같은 적을 노리고 순발력이 비슷한 것끼리 한 무리로 묶는다.
 무리에서 가장 먼저 차례가 온 쪽이 움직일 때 살아 있는 무리 모두가 함께 달려들고, 각자의 피해를 더해 한 번에 준다.
 그 사이에 노리던 적이 쓰러졌으면 묶음은 풀리고 저마다 제 차례에 다른 적을 친다. 기술, 방어, 적의 공격은 묶이지 않는다. */
const GANG={r:.25,d:2}; // 순발력 차이가 빠른 쪽의 25% 안이거나 2 이하면 비슷하다고 본다
const gangNear=(a,b)=>{const x=st(a).spd,y=st(b).spd;return Math.abs(x-y)<=Math.max(GANG.d,Math.max(x,y)*GANG.r)};
function gangPlan(acts){for(let i=0;i<acts.length;i++){const a=acts[i];if(a.foe||a.t!='atk'||!a.tg||a.grp)continue;const m=[a];for(let k=i+1;k<acts.length;k++){const b=acts[k];if(!b.foe&&b.t=='atk'&&b.tg==a.tg&&!b.grp&&gangNear(a.u,b.u))m.push(b)}if(m.length>1)for(const b of m)b.grp=m}}
// 차례가 온 행동 a 가 무리에 들어 있으면 함께 칠 수 있는 행동들을 돌려준다 (둘 이상일 때만)
function gangNow(a){if(!a.grp||!a.tg||a.tg.hp<=0)return null;const m=a.grp.filter(b=>b.u.hp>0&&!b.used);return m.length>1&&m.includes(a)?m:null}
async function gang(us,t){const d=st(t),gd=bx(t).guard,ps=us.map(u=>{const a=st(u),e=a.ea&&d.ea?emul2(a.ea,d.ea):1;let dm=Math.max(1,Math.round((a.atk*e-d.def*.4)*rnd(.9,1.1)));const cr=Math.random()<.08;if(cr)dm=Math.round(dm*1.5);if(gd)dm=Math.ceil(dm/2);return{u,dm,e,cr}}),
  sum=ps.reduce((x,p)=>x+p.dm,0),cr=ps.some(p=>p.cr),e=ps.reduce((x,p)=>x+p.e,0)/ps.length,who=us.map(nm).join(', '),last=nm(us[us.length-1]);
 log(`합동 공격! ${who}${j(last,'이','가')} 함께 달려든다!`);snd('swing');let run=0;
 for(const u of us){const b=bx(u),hs=!!u.hero,zz=hs?1:SP[u.id].z;
  if(!reduce&&!(u==S.hero&&B.rp)){b.at=now();b.sk=false;b.big=false;const dx=bx(t).x-b.x,dy=bx(t).y-b.y,L=Math.hypot(dx,dy)||1,gap=hs?0:Math.min(.6,(26+18*zz)/L),f=hs?.74:1-gap;b.lx=dx*f;b.ly=dy*f+(hs?10:4);run=1}
  else{b.lt=now();b.lx=(bx(t).x-b.x)*.5;b.ly=(bx(t).y-b.y)*.5}}
 await sleep(run?380:170);
 t.hp=Math.max(0,t.hp-sum);if(t.hp<=0)bKill(us,t);bx(t).fl=now();bx(t).rx=Math.sign(bx(t).x-bx(us[0]).x)*16;B.gm={u:t,t0:now()};B.fx.push({u:t,t0:now(),el:0});snd(gd?'guard':cr?'crit':'hit');B.ft.push({u:t,t:'-'+sum,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});hud();
 log(`합동 공격! ${nm(t)}에게 ${sum}의 피해 (${ps.map(p=>p.dm).join(' + ')}).${cr?' 제대로 들어갔다!':''}${e>=EGOOD?' 속성 상성이 좋다!':e<=EBAD?' 속성 상성이 나쁘다…':''}`);await sleep(700);
 if(t.hp<=0){bx(t).dt=now();snd('faint');await msg(`${nm(t)}${j(nm(t),'이','가')} 쓰러졌다.`,600)}}

/* ----- 탑승 -----
 탄 동안 나루의 공격력에 탄 펫 공격력의 RIDE.atk 배, 방어력에 탄 펫 방어력의 RIDE.def 배가 더해지고, 순발력은 둘 중 빠른 쪽 + RIDE.spd, 속성은 탄 펫의 것이다.
 HP는 따로다. 탄 채로 맞으면 나루와 탄 펫이 함께 다친다. 피해는 각자의 방어력으로 따로 셈하고, 둘이 나눠 맞으므로 각자 RIDE.share 배만 받는다.
 탄 펫이 쓰러지면 나루는 내려서 싸움을 이어 간다. */
const RIDE={atk:.6,def:.3,spd:2,share:.6};
// 싸움에서 탄 펫의 자리(bx)는 나루의 것을 함께 쓴다. 싸움을 시작할 때마다 다시 맞춘다
function rideBox(){const hb=bx(S.hero);for(const p of S.pets)if(BX.get(p)===hb)BX.delete(p);if(B&&B.rp)BX.set(B.rp,hb)}
function rideOff(m){S.ride=false;if(B&&B.rp==m)B.rp=null;BX.delete(m)}
// 맞는 쪽이 탄 나루면 [나루가 받을 피해, 탄 펫이 받을 피해, 탄 펫], 아니면 [dm, 0, null]
function rideSplit(u,t,a,mult,e,cr,dm){const m=t==S.hero&&B.rp&&B.rp.hp>0?B.rp:null;if(!m)return[dm,0,null];const q=st(m);let d2=Math.max(1,Math.round((a.atk*mult*e-q.def*.4)*rnd(.9,1.1)*(u.w?[.8,.8,.7,.6,.5][B.foes.length-1]||.5:1)));if(cr)d2=Math.round(d2*1.5);if(bx(t).guard)d2=Math.ceil(d2/2);return[Math.max(1,Math.round(dm*RIDE.share)),Math.max(1,Math.round(d2*RIDE.share)),m]}
// 살아 있는 우리 편에 탄 펫을 더한 목록 (회복 기술과 자동 사냥의 약초가 탄 펫도 살핀다)
const bRp=()=>B.rp&&B.rp.hp>0?[B.rp]:[];
// 탄 펫의 HP 막대: 나루의 막대 바로 아래에 한 줄 더 그리고 숫자는 막대 오른쪽에 적는다 (틀과 채움은 다른 막대와 같은 그림, 표식은 mark_mount)
function bBarRide(m,b,y){const s=st(m),bw=46,x=b.x-bw/2,r=Math.max(0,Math.min(1,m.hp/s.mhp)),t=m.hp+' / '+s.mhp,id=r>.5?'bar_hp':r>.25?'bar_hp_mid':'bar_hp_low',fq=UISK.bar_frame_foe;let bh=5;
 if(fq&&UISK[id]){const hp=fq.hp||[0,0,fq.w,fq.h],k=bw/fq.w,fx=x+hp[0]*k,fy=y+hp[1]*k,fw=hp[2]*k,fh=hp[3]*k;bh=fq.h*k;uiDraw(g,'bar_frame_foe',x,y,bw,bh);if(r>0){g.save();g.beginPath();g.rect(fx,fy,fw*r,fh);g.clip();uiDraw(g,id,fx,fy,fw,fh);g.restore()}}
 else{g.fillStyle='#2b1a10';g.fillRect(x-1,y-1,bw+2,6);g.fillStyle=r>.5?'#4fbf5a':r>.25?'#f0b429':'#e2452c';g.fillRect(x,y,bw*r,4)}
 uiDraw(g,'mark_mount',x-14,y+bh/2-5.5,11,11);g.font='bold 9px '+FONT;g.textAlign='left';g.lineWidth=3;g.strokeStyle='#2b1a10';g.fillStyle='#ffe9b8';g.strokeText(t,x+bw+3,y+bh/2+3.5);g.fillText(t,x+bw+3,y+bh/2+3.5);g.textAlign='center'}
