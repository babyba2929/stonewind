/* ---------- 부족의 큰 이야기 (12-31) ----------
   부족 마을의 첫 이야기(S.fl.f0 이 9)를 마친 뒤 그 부족의 땅에서 이어지는 긴 이야기. 불의 부족 8~30레벨이 처음이다. 글과 상은 data/v38_fire2.js, 설명은 dev/docs/기획_불부족.md
   엔진은 부족을 가리지 않는다: ST40.mk({k 부족 글자, D 자료, p 저장 이름의 앞 글자}). 짜임은 돌바람 1장의 이야기(v38_story.js)와 같고, 그쪽은 돌바람 대륙에서만, 이쪽은 부족의 땅에서만 돈다
   - 자기 부족의 땅에 있을 때만 할 일, 화살표, 느낌표, 자동 진행을 맡는다(FR39.plan 을 바꿔 끼운다). 배를 타고 나가면 전처럼 돌바람의 이야기다
   - 자료의 made 까지만 나온다. 거기까지 끝나면 「다음 이야기는 곧 이어진다.」
   - 저장(p 가 f2 일 때): S.fl.f2 몇째 이야기인지, f2s 0 맡으러 가기 · 1 하는 중 · 2 돌아가기, f2p 한 일(자리마다 한 비트, 또는 센 수)
   - 자료의 cast: 그 이야기를 하는 동안 자리에 나와 있는 사람 {번호:[[사람, 옆 칸, 아래 칸], …]}. 첫째가 상대(hunter)이고 나머지는 곁에 선다. scene: 끝나는 글의 몇째 줄 앞에서 [줄, 'gone' 사람이 떠난다] 또는 [줄, 'prop', 물건, 너비, 옆 칸, 아래 칸]
   - 상대 사냥꾼은 여덟 칸 그림 ext/npcs/<앞 글자>_<이름>/fight.webp 로 싸운다(윗줄 정면·서기·들기·내리치기, 아랫줄 무릎·뒷모습 셋). 전투원 h38 에 hk 가 있으면 여기서 그린다. 지면 무릎을 꿇는다
   ST40.at() 자기 땅에 있나 (그동안 돌바람 마을에서 배울 것은 미룬다. v38_learn.js), ST40.here() 거기서 이야기를 하는 중인가, ST40.f 불의 이야기 */
const ST40=window.ST40={A:[]};
ST40.at=()=>{if(!S||!S.fl||typeof frAt!='function')return null;const T=frAt();return T&&S.fl.tr==T.k&&ST40.A.find(E=>E.T===T)||null};
ST40.here=()=>{const E=ST40.at();return!!(E&&E.Q())};
// 그 이야기까지 마쳤나
ST40.did=(k,id)=>{const E=ST40[k];return!!E&&S.fl.tr==k&&E.i()>E.D.list.findIndex(q=>q.id==id)};
if(typeof trMk=='function'&&LAND&&W34.ok){
// 자리: 들어가는 문에서 걸어간 거리로 0~1. 길을 따라 재고 길 바로 옆의 빈 칸을 고른다
ST40.spot=(z,fr)=>{const M=MAPS[z],w=M.m[0].length,h=M.m.length,ok=(a,b)=>{const t=M.m[b]?.[a];return t===0||t===2||t===4},D=new Map,q=[[M.exits[0].x,M.exits[0].y]];D.set(q[0][1]*w+q[0][0],0);let mx=0,best=null,bd=1e9;const P=[];
 for(let i=0;i<q.length;i++){const[x,y]=q[i],d=D.get(y*w+x);if(M.m[y][x]==4){P.push([x,y,d]);mx=Math.max(mx,d)}for(const[dx,dy]of D8){const a=x+dx,b=y+dy;if(a<0||b<0||a>=w||b>=h||!ok(a,b)||D.has(b*w+a)||dx&&dy&&(!ok(a,y)||!ok(x,b)))continue;D.set(b*w+a,d+1);q.push([a,b])}}
 for(const[x,y,d]of P){const e=Math.abs(d-mx*fr);if(e<bd){bd=e;best=[x,y]}}return best&&cvSpot(M,best[0],best[1],{path:1})};
/* ----- 여덟 칸 사람 ----- 싸울 때만 받고 끝나면 비운다 */
const ST8={};ST40.sheet=(T,k)=>ST8[k]?Promise.resolve(1):uiImg(`${EXTD}npcs/${T.p}_${k}/fight.webp`).then(im=>{if(im)ST8[k]=im;return!!im});
ST40.man8=(c,k,x,y,row,col,sc=1,fl)=>{const im=ST8[k];if(!im)return;const z=refH('h_elder')*1.03*sc/268*384;c.save();c.translate(x,y);if(fl)c.scale(-1,1);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,col*384,row*384,384,384,-z/2,-z*.85,z,z);c.restore()};
{const m0=mon;mon=function(c,id,x,y,s,dir,t,white,...r){const u=id=='h38'&&HU38&&HU38.hk?HU38:null;if(!u)return m0(c,id,x,y,s,dir,t,white,...r);if(white)return;const b=bx(u),k=b&&b.at?t-b.at:-1;el2(c,x,y);ST40.man8(c,u.hk,x,y,u.hp<=0?1:0,u.hp<=0?0:k>=130&&k<330?2:k>=330&&k<560?3:1,s/1.25)};
 const el2=(c,x,y)=>{c.fillStyle='rgba(0,0,0,.24)';el(c,x,y,17,7)};const p0=petMove;petMove=function(c,u,b,bk,tm,face,sc,dd,win){if(u.hk&&dd)return;return p0(c,u,b,bk,tm,face,sc,dd,win)}}
ST40.mk=o=>{const T=TR39[o.k],D=o.D,K=o.p,Ks=K+'s',Kp=K+'p',L=D.list.slice(0,D.list.findIndex(q=>q.id==D.made)+1),OB=[],E={T,D,L,OB,op:{}};ST40.A.push(E);ST40[o.k]=E;
 const i=E.i=()=>{const F=S.fl;if(F.tr!=T.k||(F.f0|0)<9)return-1;if(F[K]==null){F[K]=0;F[Ks]=0;F[Kp]=0}return F[K]},Q0=E.Q=()=>{const n=i();return n>=0&&n<L.length?L[n]:null},st0=()=>S.fl[Ks]|0,bit=k=>(S.fl[Kp]|0)>>k&1,num=Q=>(Q.at||Q.to||[]).length,cnt=Q=>{let n=0;for(let k=0;k<num(Q);k++)n+=bit(k);return n},
 lvOf=Q=>Math.max(Q.lv-1,Math.min(Q.lv+1,S.hero.lv)),upd=()=>{save();hud();try{aqUI()}catch(e){}},npc=n=>Object.values(T.N).find(p=>p.n==n),short=n=>n.split(' ').pop();
 const prog=Q=>num(Q)?` (${cnt(Q)}/${num(Q)})`:'',goal=E.goal=Q=>{const s=st0();return s==1?Q.g+prog(Q):s==2?`${short(Q.who)}에게 돌아가기`:`${short(Q.who)}에게 가기`};
 E.hint=(ms=4600)=>{const Q=Q0();if(Q&&!AQ.on)setTimeout(()=>{if(mode=='map'&&!pending&&!B)toast(`다음 이야기 「${Q.t}」`,2600)},ms)};
 /* ----- 하는 일 ----- */
 // 이어 싸울 때 무리 사이에 조금 쉰다
 const rest=k=>{for(const u of[S.hero,...S.pets])if(u.hp>0){const m=st(u).mhp;u.hp=Math.min(m,Math.round(u.hp+m*k))}hud()},fight=async(f,o)=>{const m=S.map,r=await syFight(f,o);S.map=m;return r};
 // 끝나는 글을 읽으며 사람이 떠나고 물건이 놓인다
 let gone=0,PR=[];const at0=E.pos={},clear=()=>{gone=0;for(const[M,n]of PR){const i=M.npcs.indexOf(n);if(i>=0)M.npcs.splice(i,1)}PR=[]};
 const act=(Q,q)=>{if(q[1]=='gone'){gone=1;snd('warp')}else{const[z,x,y]=at0[Q.id]||[S.map,S.x,S.y],M=MAPS[z],n={x:x+q[4],y:y+q[5],n:'',ob:'st_img',k:`o_${T.p}_${q[2]}`,w:q[3]/T.Z[q[2]][0],f(){},hide:()=>false};M.npcs.push(n);PR.push([M,n])}},
 play=async(Q,L)=>{const C=D.scene&&D.scene[Q.id]||[];let a=0;for(let n=0;n<=L.length;n++){const F=C.filter(q=>q[0]==n);if((n==L.length||F.length)&&n>a){await talk(L.slice(a,n));a=n}for(const q of F)act(Q,q)}};
 T.ob=T.ob||{};T.ob.st_img=(c,n,x,y)=>{if(CUST[n.k])A(c,n.k,x,y+6,n.w)};
 // 그 이야기에 쓰는 그림. 앞 이야기를 할 때 미리 받아 둔다
 const pics=Q=>[...(D.cast&&D.cast[Q.id]||[]).map(q=>'h_'+q[0]),...(D.scene&&D.scene[Q.id]||[]).filter(q=>q[1]=='prop').map(q=>`o_${T.p}_${q[2]}`),...(Q.h?[Q.h.pet]:[])];
 setInterval(()=>{try{if(!S||!S.map||B||LZ===null||ST40.at()!==E)return;const n=i();for(const Q of[L[n],L[n+1]])if(Q)for(const k of pics(Q))if(!CUST0[k])extNeed(k)}catch(e){}},1500);
 const mark=(k,Q)=>{S.fl[Kp]=(S.fl[Kp]|0)|1<<k;if(cnt(Q)>=num(Q))S.fl[Ks]=2;upd()},back=async Q=>{if(st0()!=2)return;if(Q.back===0)return end(Q);await talk([`${short(Q.who)}에게 돌아가자.`])};
 async function spot(Q,k){if(Q0()!==Q||bit(k))return;const a=Q.at[k],e=a[3];if(a[2])await talk(a[2]);if(e&&!await fight(e.f,{lv:lvOf(Q),hp:e.hp,atk:e.atk,z:a[0],name:e.n,it:`${e.n}${j(e.n,'이','가')} 덤벼든다!`})){await talk(['숨을 고르고 다시 오자.']);return}snd('level');mark(k,Q);await back(Q)}
 async function calm(Q,k){if(Q0()!==Q||bit(k))return;const[,,id,see,opt,ok,yes]=Q.at[k],n=SP[id].n;log(`${n}: ${see}\n어떻게 할까?`);const c=AQ.on?ok:await choose([...opt,'물러나기']);if(c<0||c==opt.length)return;if(c!=ok){snd('miss');await talk([`${n}${j(n,'이','가')} 더 겁을 먹었다. 다시 살펴보자.`]);return}snd('heal');await talk([yes]);mark(k,Q);await back(Q)}
 // bout: 싸움만 한다. 이기면 참. 검사(story_lib.js 의 rate)가 이것만 여러 번 돌려 이기는 비율을 잰다
 const bout=E.bout={waves:async Q=>{for(let n=0;n<Q.wv.length;n++){if(!await fight(Q.wv[n],{lv:lvOf(Q),hp:Q.hp,atk:Q.atk,z:Q.z,name:'몰려온 짐승들',it:`${n+1}번째 무리가 몰려온다!`}))return false;rest(.5)}return true}};
 async function waves(Q){if(await bout.waves(Q))await end(Q);else await talk(['숨을 고르고 다시 오자.'])}
 /* 사냥꾼과 1대1: 앞에 펫, 뒤에 주인. 세기는 그 레벨의 보통 장비를 갖춘 사냥꾼에 h.hp, h.atk 를 곱한다. 우리 파티원은 쉰다. 져도 잃는 것이 없다 */
 const two=h=>{const lv=Math.max(h.lv-1,Math.min(h.lv+1,S.hero.lv)),p=(lv-1)*3,q=st({hero:1,vp:1,lv,a:[.3,.36,.3,.04].map(v=>Math.round(p*v)),wep:CRW.gear('wep',lv),arm:CRW.gear('arm',lv),acc:null}),u={id:'h38',ci:-1,hk:h.k,lv,g:[1,1,1,1],xp:0,name:h.n,v:[q.mhp*h.hp,q.atk*h.atk,q.def,q.spd],v0:[1,1,1,1]},m=mk(h.pet,Math.max(h.plv-1,Math.min(h.plv+1,S.hero.lv)));m.mn=1;m.w=0;m.name=h.pn;m.g=[1,1,1,1];m.t={hp:h.hp,atk:h.atk};m.hp=st(m).mhp;u.hp=st(u).mhp;return[m,u]};
 bout.hunter=async Q=>{const h=Q.h,m0=S.map;await Promise.race([Promise.all([ST40.sheet(T,h.k),extNeed(h.pet)]),new Promise(r=>setTimeout(r,6000))]);healAll();
  const r=await battle(two(h),false,{id:'duel39',duel:1,soft:1,nc:1,ex:[],area:Q.z,rows:'team',nocap:'다른 사냥꾼의 펫은 포획할 수 없다.',intro:`${h.n}${j(h.n,'이','가')} ${h.pn}${j(h.pn,'과','와')} 함께 맞선다!`,title:h.n});delete ST8[h.k];S.map=m0;healAll();delete S.sn.h38;delete S.kc.h38;mode='talk';ui();return r=='win'};
 async function hunt(Q){if(Q0()!==Q)return;if(Q.mid)await talk(Q.mid);if(await bout.hunter(Q))await end(Q);else await talk(['졌다. 잃은 것은 없다. 숨을 고르고 다시 오자.']);save();hud()}
 // 이야기 하나를 마친다: 끝말 → 이어지는 장면 → 상 → 열리는 것 → 다음 이야기. 경험치는 이 이야기의 레벨까지만 센다(레벨이 높은 하던 저장이 거저 오르지 않게)
 async function end(Q){if(Q0()!==Q)return;await play(Q,[...Q.end,...(Q.after||[])]);clear();S.fl[K]=i()+1;S.fl[Ks]=0;S.fl[Kp]=0;const w={...Q.rw,xp:Math.round(need(Math.min(S.hero.lv,Q.lv+2))*D.xp)};rwd(w);wearUp(w);snd('level');upd();if(E.op[Q.id])E.op[Q.id]();
  if(Q0())E.hint();else if(AQ.on)aqStop('다음 이야기는 곧 이어진다.');else setTimeout(()=>toast('다음 이야기는 곧 이어진다.',3000),2600)}
 /* ----- 사람 ----- 이야기를 맡기거나 끝내는 사람은 먼저 이야기부터 한다. 아니면 전에 하던 말과 일(화로, 만들기, 상점)을 그대로 한다 */
 async function meet(n){const Q=Q0();if(!Q)return false;const s=st0();
  if(Q.ty=='talks'&&s==1){const k=Q.to.findIndex(q=>q[0]==n);if(k>=0&&!bit(k)){await talk(Q.to[k][1]);rwd(Q.to[k][2]);snd('level');mark(k,Q);await back(Q);return true}}
  if(Q.who!=n)return n==T.N[T.chief].n?boat(Q):false;
  if(s==0){await talk(Q.ask);S.fl[Ks]=1;S.fl[Kp]=0;snd('buy');upd();if(Q.ty!='waves')return true}
  if(st0()==2){await end(Q);return true}
  if(Q.ty=='waves'){if(s==1&&!AQ.on){log(Q.ask[Q.ask.length-1]);if(await choose(['막아 낸다','준비하고 온다'])!=0)return true}await waves(Q);return true}
  await talk([Q.ask[Q.ask.length-1]]);return!/온이|모루|보따리/.test(n)}
 // 족장: 배는 열려 있지만 먼저 이 땅의 일을 부탁한다
 async function boat(Q){log(o.stay);const c=await choose(['이 땅의 일을 한다','돌바람 마을로 간다']);if(c==1)await trAsk(T);else toast(`「${Q.t}」 ${goal(Q)}`,2600);return true}
 for(const n of new Set([T.N[T.chief].n,...L.flatMap(Q=>[Q.who,...(Q.to||[]).map(q=>q[0])])])){const p=npc(n);if(!p){console.warn('이야기의 사람',n);continue}const f0=p.f;p.f=async function(){if(ST40.at()===E&&await meet(n))return;return f0.apply(this,arguments)}}
 /* ----- 자리마다의 물건과 짐승 ----- 그 이야기를 하는 동안에만 보인다. 발자국은 앞의 것을 본 뒤에 다음 것이 보인다 */
 L.forEach((Q,x)=>{if(!/spots|track|calm/.test(Q.ty))return;Q.at.forEach((a,k)=>{const M=MAPS[a[0]],h=D.pos&&D.pos[Q.id]&&D.pos[Q.id][k],p=M&&(h||ST40.spot(a[0],a[1]));if(!p){console.warn('이야기의 자리',Q.id,k);return}
  const n={x:p[0],y:p[1],v34:`st_${Q.id}_${k}`,hide:()=>!(i()==x&&st0()==1&&!bit(k)&&(Q.ty!='track'||cnt(Q)==k)),...(Q.ty=='calm'?{n:'겁먹은 '+SP[a[2]].n,mon:a[2],ms:Q.ms||1.5,lh:70,f:()=>calm(Q,k)}:{n:Q.on,ob:Q.ty=='track'?'trk39':Q.ob,hy:56,f:()=>spot(Q,k)})};M.npcs.push(n);OB.push([x,k,n])})});
 for(const id in D.cast||{}){const x=L.findIndex(q=>q.id==id),Q=L[x];if(!Q)continue;const M=MAPS[Q.z],p=D.pos&&D.pos[id]&&D.pos[id][0]||ST40.spot(Q.z,Q.fr);if(!p){console.warn('이야기의 자리',id);continue}at0[id]=[Q.z,...p];
  D.cast[id].forEach(([k,dx,dy],c)=>{const P=T.P[k],n={x:p[0]+dx,y:p[1]+dy,n:c?P[0]:Q.h?Q.h.n:P[0],p:{k,...T.doll},v34:`st_${id}_c${c}`,hide:()=>!(i()==x&&st0()==1)||!c&&!!gone,f:c?()=>talk([Q.ask[Q.ask.length-1]]):()=>hunt(Q)};M.npcs.push(n);if(!c)OB.push([x,0,n])})}
 /* ----- 할 일 ----- */
 const near=L=>L.map(n=>[S.map==frM(n)?Math.hypot(n.x-S.x,n.y-S.y):999,n]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])[0]||null,frM=n=>T.maps.find(m=>MAPS[m].npcs.includes(n));
 E.plan=()=>{const Q=Q0();if(!Q)return null;const s=st0(),txt=`「${Q.t}」 ${goal(Q)}`,o={txt,gt:txt},who=k=>({...o,to:npc(Q.who),mk:[[Q.who,k]]});if(s==0)return{...who('new'),...(Q.ty=='waves'?{boss:1}:{})};if(s==2)return who('ready');if(Q.ty=='waves')return{...who('new'),boss:1};
  if(Q.ty=='talks'){const R=Q.to.filter((q,k)=>!bit(k)).map(q=>q[0]);return{...o,to:near(R.map(npc)),mk:R.map(n=>[n,'ready'])}}
  return{...o,mk:[],...(Q.ty=='hunter'?{boss:1}:{}),to:near(OB.filter(([x,k,n])=>x==i()&&!n.hide()).map(q=>q[2]))}};
 return E};
{const p0=FR39.plan;FR39.plan=()=>{const E=ST40.at();return E&&E.plan()||p0()}}
// 퀘스트 창의 「이야기」
{const q0=qwMain;qwMain=function(){const E=ST40.at(),Q=E&&E.Q();if(!Q)return q0();return{t:Q.t,d:Q.d,g:E.goal(Q),r:{...Q.rw,xp:Math.round(need(Math.min(S.hero.lv,Q.lv+2))*E.D.xp)},c:`${E.T.nm} ${Q.c}장`,n:`${E.i()+1}/${E.D.list.length}`}}}
/* ----- 불의 부족 ----- */
if(TR39.f&&window.FS40){const E=ST40.mk({k:'f',D:FS40,p:'f2',stay:'화롱: 배는 열어 두었단다. 하지만 이 땅의 일부터 살펴 주겠니?'});
 // 첫 불 지키기를 처음 하는 사람에게만 알린다
 E.op.f11=()=>{if(!S.fl.fg)LRN39.show({h:'새로 할 수 있는 일',ic:()=>uiIco('mat_cinder','',74),t:'첫 불 지키기',d:'하루 한 번, 온이에게 말을 건다'})}}
}
