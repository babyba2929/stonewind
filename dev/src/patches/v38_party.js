/* ---------- 파티: 탄 채로 싸우기, 순발력 맞추기, 순발력 보기 (12-28) ----------
   - 파티원은 지도에서 탄 모습 그대로 전투에 나온다(u.rm). 모습만이고 능력치는 바뀌지 않는다. 가벼운 묶음(서 있기, 걷기)만 쓴다
   - 파티원은 능력치를 순발력에 거의 찍지 않아 합동 공격(다굴) 기준에 들지 못했다. 파티로 싸우는 동안은 나와 호흡을 맞춰 내 순발력의 74~100% 로 움직인다(제 순발력이 더 높으면 그대로). 값은 u.xs 에 더해 둔다
   - 합동 공격은 묶인 사람 가운데 순발력이 가장 비슷한 사람과 견준다(gangPlan). 내가 노린 적을 파티원도 노린다(B.mt)
   - 전투 화면에서 누구든 누르면 모두의 순발력이 잠깐 보인다. 노란 것이 나와 다굴이 잘 맞는 쪽이다 */
const PY38={ch:[4,9],r:[.94,.8,1,.86,.76,.9,.74],mt:['lion_green','dino_yellow','lion_tawny','dino_brown','lion_red','dino_blue','dino_red','tidehorn','jadehorn','emberhorn','silverhorn']};
const pyRate=(i,k)=>PY38.r[(i*3+k*2)%7];
/* 파티원은 저마다 타거나 걷는다. 부를 때 모습 그대로 다니고(필드와 전투가 같다) 전투를 몇 번 하면 스스로 타거나, 내리거나, 제 다른 펫으로 바꿔 탄다
   파티 칸 p = [번호, 싸운 수, 머무는 수, 탄 펫 또는 0, 바꾸기까지 남은 전투 수] (S.fl.cr.ps). 한 번에 한 사람만 바꾼다 */
const pyP=i=>S.fl.cr&&S.fl.cr.ps.find(p=>p[0]==i);
function pyRideOf(i){const p=pyP(i);if(!p)return 0;if(p[3]===undefined){p[3]=CRW.rideOf(i)||0;p[4]=ri(...PY38.ch)}return p[3]&&SP[p[3]]&&CRW.canRide(i,p[3])?p[3]:0}
// 그 사람이 가진 탈것 셋. 레벨에 맞는 탑승서로 탈 수 있는 것만
function pyPool(i){const lv=CRW.lvOf(i),T=(V38.ride&&V38.ride.tiers||[]).filter(t=>t.need.lv<=lv),L=PY38.mt.filter(k=>SP[k]&&k!=CRW.petOf(i)&&T.some(t=>t.pets.includes(k)));return L.length?[0,1,2].map(k=>L[(i*5+1+k*3)%L.length]):[]}
function pyNext(i,c){const L=pyPool(i).filter(k=>k!=c),r=Math.random();return!c?(L.length&&r<.65?pick(L):0):L.length&&r<.6?pick(L):r<.88?0:c}
function pyTurn(){let one=0;for(const p of S.fl.cr.ps){const c=pyRideOf(p[0]);if(--p[4]>0||one)continue;p[4]=ri(...PY38.ch);const n=pyNext(p[0],c);if(n==c)continue;one=1;if(n)extNeed(n);
 CRW.later(1500+Math.random()*2500,()=>{if(pyP(p[0])!=p)return;p[3]=n;const a=CRW.at(p[0]);if(a)a.ride=n;save();if(Math.random()<.5)CRW.say(p[0],pick(!n?['좀 걸을게요','내려서 갈게요~']:c?['펫 바꿔 탔어요','이번엔 이거 탈래요']:['저도 탈게요!','타고 갈게요~']))})}}
{const b0=battle;battle=async function(f,boss,opt){const r=await b0(f,boss,opt);try{if(S.fl.cr&&S.fl.cr.ps.length&&CRW.on()&&!(opt&&opt.test))pyTurn()}catch(e){console.warn('party',e)}return r}}
// 파티로 싸울 때의 순발력 [사람, 펫]
/* 탄 사냥꾼은 나처럼 탄 펫의 공격력, 방어력, 순발력 일부를 더 받는다 (RIDE 의 몫). 그 사람 레벨의 보통 펫을 기준으로 한 번 만들어 둔다 */
const PYR=new Map,pyMt=i=>pyP(i)?pyRideOf(i):CRW.rideOf(i)||0;
function pyRB(i){const id=pyMt(i),lv=CRW.lvOf(i);if(!id||!SP[id])return null;const k=id+lv;let q=PYR.get(k);if(!q){const L=Array.from({length:5},()=>st(mk(id,lv))),av=n=>L.reduce((s,x)=>s+x[n],0)/L.length;q={id,atk:Math.round(av('atk')*RIDE.atk),def:Math.round(av('def')*RIDE.def),spd:Math.round(av('spd')*RIDE.sp)+RIDE.spd};PYR.set(k,q)}return q}
function pySpd(q,i){const H=st(S.hero).spd,R=pyRB(i),x=[q.u.xs,q.pet.xs];q.u.xs=q.pet.xs=0;const a=st(q.u).spd,b=st(q.pet).spd;[q.u.xs,q.pet.xs]=x;return[[a,Math.max(a,Math.round(H*pyRate(i,0)))+(R?R.spd:0)],[b,Math.max(b,Math.round(H*pyRate(i,1)))]]}
function pySync(q,i){const[a,b]=pySpd(q,i);q.u.xs=a[1]-a[0];q.pet.xs=b[1]-b[0];{const m=pyRideOf(i);q.u.rm=m?{id:m}:null;q.u.xr=pyRB(i)}if(q.u.rm)extNeed(q.u.rm.id);return{u:q.u,pet:q.pet}}
{const s0=st;st=function(u){const s=s0(u);if(u.xs)s.spd+=u.xs;if(u.xr){s.atk+=u.xr.atk;s.def+=u.xr.def}return s}}
// 사냥꾼 창에 보일 공격력과 탑승으로 오른 몫
function pyAtk(i){const u=CRW.unit(i).u,x=u.xr;u.xr=null;const a=st(u).atk,R=pyRB(i);u.xr=x;return[a+(R?R.atk:0),R]}
// 내가 노린 적부터 같이 치되, 이미 쓰러뜨릴 만큼 모였으면 나머지는 다음 적을 같이 노린다 (B.pl = 적마다 모인 예상 피해)
const pyHit=(u,t)=>{const a=st(u),d=st(t);return Math.max(1,a.atk*(a.ea&&d.ea?emul2(a.ea,d.ea):1)-d.def*.4)};
function pyPlan(acts,ha){ggTurn();{const L=B.foes.filter(f=>f.hp>0);B.tp=L.length?autoTg(S.hero,L):null}B.mt=ha&&ha.t!='cap'&&ha.tg&&B.foes.includes(ha.tg)?ha.tg:null;B.pl=new Map();for(const a of acts)if(a.t=='atk'&&a.tg)B.pl.set(a.tg,(B.pl.get(a.tg)||0)+pyHit(a.u,a.tg));ggAll(acts)}
{const e0=exAct;exAct=function(u,al){const a=e0(u,al);if(a&&a.t=='atk'&&B&&B.pl&&B.mt){const f=q=>!(B.fu&&q==B.mt)&&(B.pl.get(q)||0)>=q.hp*(GG38&&GG38.over||1.1);let t=B.mt.hp>0?B.mt:null,L=al.filter(q=>q.hp>0);if(!t||f(t)){L=L.filter(q=>!f(q));t=L.length?autoTg(u,L):t||a.tg}a.tg=t;B.pl.set(t,(B.pl.get(t)||0)+pyHit(u,t))}return a}}
// 파티원만으로 쓰러뜨린 짐승의 경험치를 B.kp 에 모은다. 나와 펫이 V38.partyXp 만큼 받는다 (아예 못 받으면 5인 파티에서 경험치가 열에 하나로 줄어 파티할 까닭이 없어진다)
{const b0=bKill;bKill=function(us,t){if(B&&B.foes.includes(t)&&B.ex&&B.ex.length&&us.length&&us.every(u=>B.ex.some(e=>e.u==u||e.pet==u)))B.kp=(B.kp||0)+foeXp(t);return b0(us,t)}}
/* 치는 순간에 적을 정한다 (사용자 뜻): 자동 전투면 한 차례가 시작될 때 살아 있던 맨 위 적(B.tp: 앞줄 위에서부터)을 우리 편 모두가 치고, 그 적이 쓰러지면 남은 쪽은 남은 적 가운데 아무나 친다. 다음 차례에는 다시 맨 위부터
   직접 고를 때는 내가 고른 적 그대로, 파티원은 내가 고른 적을 따르고 쓰러지면 아무나. 묶인 다굴은 같은 적으로 함께 옮긴다 */
function tgNow(a,al){if(a.foe||!a.tg||!al.length||!B.foes.includes(a.tg)||!['atk','pskill','skill','ph38'].includes(a.t))return;const au=autoOn(),G=a.grp?a.grp.filter(b=>!b.used&&b.u.hp>0):[a],me=au?0:G.find(b=>b.u==S.hero||B.pets.includes(b.u)),w=me?me.tg:au?B.tp:B.mt||B.tp,t=w&&w.hp>0?w:pick(al);a.tg=t;for(const b of G)b.tg=t}
// 전투에서 탄 파티원 (뒷모습). 달려갔다 오는 자리는 사람과 같다
function pyRide(u,x,y,tm,ak,fl,jo){if(fl)return;const N=jo[3]==1,go=jo[3]?jo[4]:ak>=0&&(ak<190||ak>490)&&ak<640?ak/300:null,hop=!jo[3]&&ak>=190&&ak<490&&!reduce?Math.sin((ak-190)/300*Math.PI)*9:B.won&&B.chr&&!reduce?Math.abs(Math.sin(tm/260+(u.ci|0)))*7:0;rider(g,u.rm,x,y-hop,1.3,N?1:-1,N?0:3,tm,false,u.pal||PAL,N?'se':'nw',go)}
/* 누르면 순발력 보기 */
cv.addEventListener('pointerdown',e=>{if(e.button>0||!B||B.tg||resShut)return;const[lx,ly,lw,lh]=local(e,cv),sc=Math.min(lw/W,lh/H),x=(lx-(lw-W*sc)/2)/sc,y=(ly-(lh-H*sc)/2)/sc,z=bZ(),px=(x-bX())/z+360,py=(y-bY())/z+250;
 let u=null,d=46;for(const q of[...B.foes,...bAl()]){if(q.hp<=0)continue;const b=bx(q),v=Math.hypot(px-b.x,(py-b.y+26)*.8);if(v<d){d=v;u=q}}if(u){B.si={u,t:now()};snd('tap')}else B.si=null});
{const d0=drawBattle;drawBattle=function(tm){d0(tm);if(!B||!B.si||tm-B.si.t>3000||B.opt&&B.opt.giant&&!B.si.u)return;const z=bZ(),k=Math.max(1,.95/z),L=[...B.foes,...bAl()].filter(u=>u.hp>0&&!u.cap),O=L.slice().sort((a,b)=>bdS(b)-bdS(a))/* 빠른 차례 */;g.save();g.setTransform(DK,0,0,DK,0,0);g.globalAlpha=Math.min(1,(3000-(tm-B.si.t))/400);g.textAlign='center';g.lineJoin='round';
 for(const u of L){const b=bx(u),foe=B.foes.includes(u),v=st(u).spd,ok=!foe&&gangP(S.hero,u)>=1,X=bX()+(b.x-360)*z,Y=bY()+(b.y-250)*z-(u.hero?30:26)*z,me=u==B.si.u,t=me?`순발력 ${v} · ${O.indexOf(u)+1}번째`:O.indexOf(u)+1+'번째';g.font=`${me?16:13}px `+FONT;const w=g.measureText(t).width+14,H0=me?23:20;g.fillStyle='rgba(38,20,9,.9)';g.strokeStyle=foe?'#e88a6a':ok?'#ffd34d':'#b9a588';g.lineWidth=me?2.4:1.5;g.beginPath();g.roundRect(X-w/2,Y-H0/2,w,H0,7);g.fill();g.stroke();g.fillStyle=foe?'#ffd9cc':ok?'#ffe27a':'#fff';g.fillText(t,X,Y+(me?5.5:4.7))}g.restore()}}
