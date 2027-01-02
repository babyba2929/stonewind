/* ---------- 상대팀의 다굴 ---------- (01-02 사용자, 추가할 일 0-101)
   따로 확률을 뽑지 않는다. 라운드가 시작될 때 상대들이 저마다 누구를 칠지 고르고(foeTg 그대로), 둘 이상이 마침 같은 상대를 골랐고 순발력도 비슷하면(GANG) 가장 먼저 차례가 온 쪽이 움직일 때 함께 친다
   - 받는 피해의 합은 따로 맞을 때와 같다. 저마다 피하기, 급소, 원소를 셈하고 덤은 없다. 방어 중이면 저마다 반. 탄 사람이면 펫과 나눈다
   - 덜 나오는 때: 서 있는 우리 편이 few 이하면 half 배, 맞는 쪽이 묶인 상대의 평균보다 빠르면 spd 표만큼. 안 되면 저마다 제 차례에 친다. 그 사이에 노리던 쪽이 쓰러지면 풀고 다시 고른다
   - 보스, 기절하거나 잠든 것은 끼지 않는다. 레벨 1~10 의 들판과 다굴을 배우기 전에는 나오지 않는다. 값은 V38.fgang */
const FG1=V38.fgang;
// 이 전투에서 한 번에 몇까지 (0 이면 나오지 않는다)
function fgMax(){if(!FG1||!B||B.opt.nofg)return 0;if(B.foes.some(f=>f.id=='h38'))return 99;if(S.fl&&S.fl.gl2&&!S.fl.gdg&&!(S.fl.gd&&S.fl.gd.gang))return 0;const field=!B.boss&&!B.opt.id;if(field&&Math.max(...B.foes.map(f=>f.lv))<=FG1.lv)return 0;return field?FG1.max[0]:FG1.max[1]}
const fgOut=u=>{const f=sfx(u);return!!(f.stun||f.sleep||f.stone)};
const fgLike=(a,b)=>{const d=Math.abs(a-b);return d<=GANG.d||d/Math.max(1,a,b)<=GANG.r};
// acts 는 차례대로 놓인 뒤다
function fgPlan(acts){const al=bAl(),F=acts.filter(a=>a.foe&&a.u.hp>0&&a.t=='atk'&&!bossOf(a.u));if(!al.length)return;for(const a of F)a.ft=foeTg(al);const mx=fgMax();if(mx<2)return;
 for(const t of new Set(F.map(a=>a.ft))){const L=F.filter(a=>a.ft==t&&!fgOut(a.u)),m=[];for(const a of L)if(m.length<mx&&(!m.length||m.some(b=>fgLike(bdS(b.u),bdS(a.u)))))m.push(a);if(m.length<2)continue;
  const av=m.reduce((s,a)=>s+bdS(a.u),0)/m.length,p=(al.length<=FG1.few?FG1.half:1)*bdT(FG1.spd,bdS(t)/Math.max(1,av));if(Math.random()<p)for(const a of m)a.fg=m}}
function fgNow(a){if(!a.fg||!a.ft||a.ft.hp<=0)return null;const m=a.fg.filter(b=>b.u.hp>0&&!b.used&&!hold100(b.u)&&!fgOut(b.u));return m.length>1&&m.includes(a)?m:null}
const fgT=(a,al)=>a&&a.ft&&a.ft.hp>0?a.ft:foeTg(al);
async function fgHit(as,t){const us=as.map(a=>a.u),k=us.length;if(window.RG40&&RG40.mark)for(const u of us)RG40.mark(u);
 if(SKL&&t===S.hero){const g=B.pets.find(p=>p.hp>0&&skHas(p,'guard')&&!hold100(p)&&!sfx(p).sleep&&!sfx(p).stun);if(g&&Math.random()<SKL.guard.k.p){B.ft.push({u:g,t:'내가 막는다!',t0:now(),c:'#ffe066',dy:-20});snd('guard');t=g;await sleep(160)}}
 log(`${us.map(nm).join(', ')}${j(nm(us[k-1]),'이','가')} 함께 달려든다!`);snd('swing');const q=bx(t);
 us.forEach((u,i)=>{const b=bx(u),hs=u.id=='h38',dx=q.x-b.x,dy=q.y-b.y,L=Math.hypot(dx,dy)||1,f=hs?.74:1-Math.min(.6,(26+18*(SP[u.id]?SP[u.id].z:1))/L);if(!reduce){b.at=now();b.sk=0;b.big=0;b.lx=dx*f+(i-(k-1)/2)*13;b.ly=dy*f+4+(i%2?-7:5)}else{b.lt=now();b.lx=dx*.5;b.ly=dy*.5}});
 const d=bSt(t),gd=q.guard,ps=[];let mt=0;for(const u of us){const a=bSt(u);if(bDodge(u,t,a,d))continue;const e=a.ea&&d.ea?emul2(a.ea,d.ea):1,cr=Math.random()<bCrit(a,d);let dm=Math.max(1,Math.round((a.atk*bdA(u,t)*e-d.def*.4)*rnd(.9,1.1)*(u.w?[.9,.85,.78,.7,.62][B.foes.length-1]||.6:1)));if(cr)dm=Math.round(dm*1.5);if(gd)dm=Math.ceil(dm/2);const r=rideSplit(u,t,a,1,e,cr,dm);mt+=r[2]?r[1]:0;ps.push({u,dm:r[0],all:r[0]+(r[2]?r[1]:0),e,cr})}
 const gh=HT15&&ps.length?HT15.gang(us,t,us.map(u=>ps.find(p=>p.u==u)),{gd,c:'#ff6a55',lc:'#ff5a44'}):null;await sleep(gh?gh.wait:reduce?170:390);if(!B)return;
 if(!ps.length){dgGo(us[0],t);B.ft.push({u:t,t0:now(),c:'#cfe3ff',t:'모두 피했다!'});snd('miss');await sleep(620);return}
 const sum=ps.reduce((x,p)=>x+p.dm,0),m=mt99(t),T=now(),n=ps.length,gap=Math.min(80,240/n);let fell=null;t.hp=flyHp(t,sum);bWake(t);if(m&&mt){m.hp=Math.max(0,m.hp-mt);if(m.hp<=0){FL45.mark(m,mt);rideOff(m);fell=m}}
 q.fl=T;q.rx=Math.sign(q.x-bx(us[0]).x)*(reduce?9:16);B.fx.push({u:t,t0:T,el:0,e:1,by:us[0],cr:0,ko:t.hp<=0,gang:1,us});if(!gh)snd(gd?'guard':'hit');
 if(gh)HT15.sum(t,sum,n,1,{c:'#ff6a55',lc:'#ff5a44',sz:46});else{ps.forEach((p,i)=>{const a=n>1?i/(n-1)-.5:0;B.ft.push({u:t,t:'-'+p.dm,t0:T+i*gap,c:'#fff',cr:0,sz:19,life:Math.max(420,(n-i)*gap+200),jx:a*64,dy:22-Math.cos(a*3)*10,fq:1});if(i)setTimeout(()=>snd('hit'),i*gap)});
 B.ft.push({u:t,t:'-'+sum,t0:T+n*gap+40,c:'#ff6a55',cr:0,sz:36,jx:0,dy:-22,lb:`다굴 ${k}명!`,lc:'#ff5a44',fq:1})}if(m&&mt)B.ft.push({u:t,t:'-'+mt,t0:gh?T+40:T+n*gap+60,c:'#ffb04a',jx:40,dy:26,cr:0,mt:1});
 if(jOn()&&!gh)setTimeout(()=>{if(B)JU.sh={t0:now(),a:k>2?10:7,d:300}},n*gap+40);hud();await sleep(gh?gh.tail():820);if(fell)snd('faint');
 if(t.hp<=0){q.dt=now();snd('faint');await msg(FL45.tx(t),600)}
 if(window.RG40)await RG40.back(ps.map(p=>[p.u,p.all]),ps.map(()=>t));
 if(SKL&&t!==S.hero&&t.hp>0&&skHas(t,'counter')&&!hold100(t)&&!sfx(t).sleep&&!sfx(t).stun){const u=pick(us.filter(u=>u.hp>0));if(u&&Math.random()<SKL.counter.k.p)await hit(t,u,SKL.counter.k.m,'반격')}}
