/* ---------- v3.5 자동 퀘스트 ----------
   오른쪽 위 목표 창을 누르면 줄거리의 다음 할 일로 스스로 걸어가 말을 걸고, 잡아야 할 짐승을 잡고, 조사하고, 돌아온다. 다시 누르거나 직접 움직이면 멈춘다.
   맡은 부탁은 「목표와 부탁」 창(아래 가운데 줄)의 「자동으로 하기」로 하나씩 시킨다.
   - 걷는 동안에는 짐승을 만나지 않는다. 가는 곳의 권장 레벨에 못 미치면 알맞은 지역에서 레벨부터 올린다. 다치면 그 자리에서 잠깐 쉬어 모두 회복한다.
   - 이야기는 읽을 만큼 두었다가 스스로 넘긴다. 고르는 창(보스와 싸울지, 부탁을 맡을지)은 사람이 고른다. 싸움에서 지면 멈춘다.
   매번 지금 저장 상태에서 할 일을 새로 정하므로(aqPlan) 어디서 멈췄다 켜도 이어진다. 값은 V35.quest. 저장은 S.fl.aq0(자동 전투 설정을 돌려놓기 위한 것)뿐이다 */
const AQV=V35.quest||{},AQ=window.AQ={on:0,easy:0,job:null,txt:'',nx:0,rest:0,sig:'',hit:0,wl:null};

/* ----- 길 찾기: 대륙 전체. 길(4) 위를 조금 더 좋아하고, 다른 문 앞 칸은 밟지 않고, 레벨이 훨씬 높은 지역은 돌아간다 ----- */
function aqPath(M,tx,ty,adj){const m=M.m,w=m[0].length,h=m.length,N=w*h,D=new Float64Array(N).fill(1e9),P=new Int32Array(N).fill(-1),K=(x,y)=>y*w+x,s=K(S.x,S.y),g=K(tx,ty),bad=new Set();
 for(const n of M.npcs)if(!(n.hide&&n.hide()))bad.add(K(n.x,n.y));for(const e of M.exits)if(K(e.x,e.y)!=g)bad.add(K(e.x,e.y));
 const zc=new Map,zcost=(x,y)=>{if(!M.land)return 0;const z=zkey(x,y);let v=zc.get(z);if(v==null){v=z&&MAPS[z]&&MAPS[z].need&&S.q<MAPS[z].need?-1:zHigh(z)?6:0;zc.set(z,v)}return v},
  ok=(x,y)=>{if(x<0||y<0||x>=w||y>=h)return false;const t=m[y][x];return(t===0||t===2||t===4)&&!bad.has(K(x,y))&&zcost(x,y)>=0};
 const H=[],up=i=>{while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},push=(c,k)=>{H.push([c,k]);up(H.length-1)},pop=()=>{const r=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let a=i*2+1;if(a>=H.length)break;if(a+1<H.length&&H[a+1][0]<H[a][0])a++;if(H[i][0]<=H[a][0])break;[H[a],H[i]]=[H[i],H[a]];i=a}}return r};
 D[s]=0;push(0,s);let end=-1;while(H.length){const[c,k]=pop();if(c>D[k])continue;const x=k%w,y=k/w|0;if(adj?Math.max(Math.abs(x-tx),Math.abs(y-ty))==1:k==g){end=k;break}
  for(const[a,b]of D8){const X=x+a,Y=y+b;if(!ok(X,Y)||(a&&b&&(!ok(X,y)||!ok(x,Y))))continue;const n=K(X,Y),v=c+(a&&b?1.42:1)*(M.land&&m[Y][X]!=4?1.3:1)+zcost(X,Y);if(v<D[n]){D[n]=v;P[n]=k;push(v,n)}}}
 if(end<0)return null;const o=[];for(let k=end;k!=s;k=P[k])o.unshift([k%w,k/w|0]);return o}

/* ----- 할 일 정하기 -----  {to 사람·물체} 가서 말 걸기 · {hunt 지역} 그 지역에서 사냥 · {cell,map} 그 칸 밟기 · {stop 글} 멈추기. boss: 싸울 상대라 기운을 채우고 간다 */
const aqNpc=n=>LNPC.find(p=>p.n==n&&!(p.hide&&p.hide())),aqOpen=z=>MAPS[z]&&MAPS[z].enc&&!(MAPS[z].need&&S.q<MAPS[z].need)&&!((e=>e&&e.need&&S.q<e.need)(LANDX.find(e=>e.to==z)));
// 레벨 올리기에 알맞은 지역: 너무 세지 않은 곳 가운데 가장 높은 곳. 지금 있는 곳이 아직 쓸 만하면 그대로
// 함께 싸울 만한 펫이 적거나 한 번 졌으면(AQ.easy) 더 쉬운 곳을 고른다
function aqZone(){const lv=S.hero.lv,pn=S.pets.filter(p=>p.lv>=lv*.5).length,mg=(pn>=3?2:pn==2?1:0)-(AQ.easy|0),c=Object.keys(MAPS).filter(z=>aqOpen(z)&&MAPS[z].enc.lv[1]<=lv+mg).sort((a,b)=>MAPS[b].enc.lv[1]-MAPS[a].enc.lv[1]);return c.includes(S.map)&&MAPS[S.map].enc.lv[1]>=lv-3+Math.min(0,mg)?S.map:c[0]||'grass'}
const aqLv=(n,why)=>{if(n>1)n+=(AQ.easy|0)*2;return S.hero.lv<n?{hunt:aqZone(),txt:`${why} 전에 레벨 올리기 (Lv${S.hero.lv}/${n})`}:null},aqRec=id=>(+(/\d+/.exec((BOSS[id]||{}).rec||'')||[1])[0])+1;
function aqMain(){const eld=aqNpc('촌장'),E={to:eld,txt:'촌장에게 가기'},q=S.q;
 if(q<4){if(q==0||(q==1&&S.pets.length)||(q==2&&S.kills>=6)||(q==3&&S.boss))return E;if(q==1)return{hunt:'grass',cap:1,txt:'초원에서 짐승 길들이기'};
  if(q==2)return aqLv(4,'안개 밀림에 가기')||{hunt:'jungle',txt:`밀림의 짐승 물리치기 (${Math.min(6,S.kills)}/6)`};
  return aqLv(13,'타오름과 싸우기')||{to:MAPS.cave.npcs.find(n=>n.mon=='lord'&&!(n.hide&&n.hide())),boss:1,txt:'동굴의 주인 타오름에게 가기'}}
 const c=S.ch;if(c>=12)return{stop:'줄거리를 모두 끝냈다. 부탁은 아래 가운데 줄을 눌러 시킬 수 있다.'};if(c==2&&(S.fl.ck|0)<8)return{hunt:'coast',txt:`동쪽 해안의 짐승 물리치기 (${S.fl.ck|0}/8)`};
 const t=chTarget();if(!t)return{stop:'다음에 갈 곳을 찾지 못했다.'};const id=t.v34&&t.v34.startsWith('b_')?t.v34.slice(2):'';
 if(id)return aqLv(aqRec(id),`${BOSS[id].n}${j(BOSS[id].n,'과','와')} 싸우기`)||{to:t,boss:1,txt:`${BOSS[id].n}에게 가기`};
 if(c==8||c==9)return aqLv(18,'북쪽 고원에 가기')||{to:t,txt:`${t.n}${t.ob?'':'에게'} 가기`};return{to:t,txt:`${t.n}${t.ob?' 살펴보기':'에게 가기'}`}}

// 재료 모으기: 캐는 자리가 있으면 가까운 곳부터, 없으면 떨어뜨리는 짐승이 사는 곳에서 사냥
function aqMat(m,txt){const A=W34.ob.filter(n=>n.ob=='node'&&n.m==m&&aqOpen(n.z)),up=A.filter(n=>!n.hide()),far=n=>(MAPS[n.z].land?0:60)+Math.hypot(n.x-S.x,n.y-S.y)*(MAPS[n.z].land==MAPS[S.map].land?1:0);if(up.length)return{to:up.sort((a,b)=>far(a)-far(b))[0],txt};
 const lv=S.hero.lv,Z=[...new Set([...A.map(n=>n.z),...Object.keys(MAPS).filter(z=>aqOpen(z)&&(mtRate(z,m)>0||MAPS[z].enc.t.some(e=>(DROP[e[0]]||[]).some(d=>d[0]==m))))])].sort((a,b)=>MAPS[a].enc.lv[1]-MAPS[b].enc.lv[1]);if(!Z.length)return{stop:`${MAT[m].n}${j(MAT[m].n,'을','를')} 얻을 수 있는 곳이 아직 열리지 않았다.`};
 // 떨어뜨리는 짐승이 많이 나오는 곳을 먼저, 비슷하면 가까운 곳
 const rate=z=>{const t=MAPS[z].enc.t,n=t.reduce((a,e)=>a+e[1],0)||1;return t.reduce((a,e)=>a+e[1]*((DROP[e[0]]||[]).find(d=>d[0]==m)||[0,A.some(q=>q.z==z)?.05:0])[1],0)/n+mtRate(z,m)},far2=z=>{const p=MAPS[z].land?zonePt(z):LANDX.find(e=>e.to==z)||{x:S.x,y:S.y};return MAPS[S.map].land?Math.hypot(p.x-S.x,p.y-S.y):60},
  sc=z=>rate(z)/(1+far2(z)/220),fit=Z.filter(z=>MAPS[z].enc.lv[1]<=lv+3),z=(fit.length?fit:Z.slice(0,1)).sort((a,b)=>(b==S.map?1.6:1)*sc(b)-(a==S.map?1.6:1)*sc(a))[0];return aqLv(MAPS[z].enc.lv[0]-2,MAPS[z].n+'에 가기')||{hunt:z,txt}}
const aqHunt=(z,txt)=>!aqOpen(z)?{stop:`${MAPS[z].n}에는 아직 갈 수 없다.`}:aqLv(MAPS[z].enc.lv[0]-1,MAPS[z].n+'에 가기')||{hunt:z,txt};
// 맡은 부탁들: {t 창에 보이는 글(sideLines 와 같다), k 이름표, plan 할 일}. 끝난 부탁은 목록에서 빠진다
function aqJobs(){const o=[],who=(n,txt)=>{const p=aqNpc(n);return p?{to:p,txt:txt||`${n}에게 가기`}:{stop:`${n}${j(n,'을','를')} 찾지 못했다.`}},add=(k,t,plan)=>o.push({k,t,plan});
 for(const k in SIDE)if(['on','ready'].includes(sideOf(k))){const d=SIDE[k],[a,b]=d.prog(),rd=a>=b;add('s_'+k,rd?`${d.who}: ${d.t} (다 했다. 돌아가자)`:`${d.who}: ${d.t} (${a}/${b})`,()=>{if(rd)return who(d.who);const T=`${d.t} (${a}/${b})`;
   if(k=='herb'){let best=null,bd=1e9;for(const z in MAPS)if(MAPS[z].land&&aqOpen(z)&&MAPS[z].herb&&!zHigh(z))spots(z).forEach((p,i)=>{if(!grown(z,i))return;const q=Math.hypot(p[0]-S.x,p[1]-S.y);if(q<bd){bd=q;best={cell:p,map:z,txt:T}}});return best||{hunt:'grass',txt:T}}
   if(k=='swamp')return aqHunt('jungle',T);if(k=='rock')return aqHunt('cave',T);if(k=='raise')return S.pets.length?{hunt:aqZone(),txt:T}:{stop:'함께 자랄 펫이 없다.'};
   if(k=='leaf')return S.map=='grass'?{stop:'잎새비는 이 초원에 산다. 여기서 만나 길들이자.'}:{zone:'grass',txt:'잎새비가 사는 초원으로 가기'};return{stop:'길들이는 부탁은 직접 해야 한다. 마음에 드는 짐승을 만나 「포획」을 고르자.'}})}
 for(const i of reqAct())if(S.rq.h[i]){const r=REQ[i],a=matN(r.m);add('r_'+i,a>=r.n?`${r.who}: ${MAT[r.m].n} ${r.n}개 (다 모았다. 가져다주자)`:`${r.who}: ${MAT[r.m].n} ${r.n}개 모으기 (${a}/${r.n})`,()=>a>=r.n?who(r.who):aqMat(r.m,`${MAT[r.m].n} 모으기 (${a}/${r.n})`))}
 const SM={lake:'scale',bridge:'amber',volcano:'ore',port:'shell',dry:'sandglass',high:'frost'};
 for(const k in SQ)if(sqOf(k)==1){const q=SQ[k],[a,b]=q.prog();add('q_'+k,`${q.who}: ${q.t} (${a}/${b})${a>=b?' · 다 됐다':''}`,()=>a>=b?who(q.who):k=='south'?aqHunt('south',`${q.t} (${a}/${b})`):SM[k]?aqMat(SM[k],`${q.t} (${a}/${b})`):{stop:'이 부탁은 직접 해야 한다.'})}
 const h=S.hq;if(h&&SP[h.id]){const n=Math.min(h.n,kc(h.id)-h.b);add('hq',`사냥꾼: ${MAPS[h.z].n}의 ${SP[h.id].n} ${h.n}마리 (${n}/${h.n})${n>=h.n?' · 다 됐다':''}`,()=>n>=h.n?who('사냥꾼'):aqHunt(h.z,`${SP[h.id].n} 물리치기 (${n}/${h.n})`))}return o}
function aqPlan(){if(!AQ.job)return aqMain();const q=aqJobs().find(x=>x.k==AQ.job);return q?q.plan():{stop:'부탁을 끝냈다!'}}

/* ----- 움직이기 ----- 지도에서 가만히 있을 때 한 번씩 불린다 (frame) */
const aqMap=n=>Object.keys(MAPS).find(k=>!MAPS[k].land&&MAPS[k].npcs.includes(n))||null;
function aqWalk(M,x,y,npc){const r=aqPath(M,x,y,!!npc);if(!r)return false;S.safe=r.length+6;path=r;dest={x,y,npc};if(!r.length){path=[];dest=null;if(npc)aqTalk(npc)}return true}
// 다른 지도(굴, 집)에 있으면 먼저 그쪽으로: 굴 안이면 나가는 길로, 밖이면 굴 입구로
function aqTo(map,x,y,npc){const M=MAPS[S.map],inn=map&&!MAPS[map].land?map:null;if(M.land?!inn:inn==S.map)return aqWalk(M,x,y,npc);
 const E=(M.land?LANDX.filter(e=>e.to==inn):M.exits).map(e=>[Math.hypot(e.x-S.x,e.y-S.y)+(M.land?0:(t=>Math.hypot(e.tx-t[0],e.ty-t[1]))(inn?[e.tx,e.ty]:[x,y])),e]).sort((a,b)=>a[0]-b[0]);for(const[,e]of E)if(!(e.need&&S.q<e.need)&&aqWalk(M,e.x,e.y))return true;return false}
function aqTalk(n){const s=[AQ.job,S.q,S.ch,n.n,n.x,n.y,S.steps>>6].join();AQ.hit=s==AQ.sig?AQ.hit+1:1;AQ.sig=s;talkTo(n)}
function aqStep(tm){if(tm<AQ.nx||!$('menu').hidden||!$('win').hidden)return;if(!S.ao.bt)return aqStop('자동 전투를 꺼서 자동 진행도 멈췄다.');
 if(AQ.rest){AQ.rest=0;healAll();snd('heal');hud()}
 let P;try{P=aqPlan()}catch(e){console.warn('quest',e);P={stop:'자동으로 하지 못하는 일이다. 직접 해 보자.'}}if(!P||P.stop||(!P.to&&!P.hunt&&!P.cell&&!P.zone))return aqStop(P&&P.stop||'다음에 갈 곳을 찾지 못했다.');
 if(AQ.txt!=P.txt){AQ.txt=P.txt;aqUI()}
 const rk=S.pets.length<3?.65:.5,low=k=>[S.hero,...S.pets].some(u=>u.hp<st(u).mhp*k);if((P.hunt||P.boss)&&low(P.boss&&P.to&&Math.abs(P.to.x-S.x)<8?.9:rk)){AQ.rest=1;AQ.nx=tm+(AQV.rest||2600);AUTO.go=0;toast('잠깐 자리를 펴고 쉰다…',2200);return}
 if(P.hunt&&S.map==P.hunt){AQ.cap=!!P.cap;AUTO.nx=0;return autoStep(tm)}
 AUTO.go=0;const z=P.hunt||P.zone;let ok;
 if(z){const M=MAPS[z];if(P.zone&&S.map==z)return aqStop(P.stop||'도착했다.');if(M.land){const p=zonePt(z);ok=aqTo(null,p.x,p.y)}else ok=aqTo(z,M.exits[0].x,M.exits[0].y)}
 else if(P.cell)ok=aqTo(P.map,P.cell[0],P.cell[1]);
 else{const n=P.to,m=aqMap(n),near=S.map==(m||S.map)&&(!!m==!MAPS[S.map].land)&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1,s=[AQ.job,S.q,S.ch,n.n,n.x,n.y,S.steps>>6].join();
  if(near&&AQ.sig==s&&AQ.hit>=(P.boss?1:3))return aqStop(P.boss?'준비가 되면 목표 창을 다시 누르자.':'여기서부터는 직접 해 보자.');ok=near?(aqTalk(n),true):aqTo(m,n.x,n.y,n)}
 if(!ok)aqStop('가는 길을 찾지 못했다. 직접 움직여 보자.')}
// 도착해서 말을 거는 것(reach)도 같은 상대에게 되풀이한 횟수에 넣는다
{const r0=reach;reach=function(){const n=dest&&dest.npc;if(AQ.on&&n&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1){dest=null;return aqTalk(n)}return r0()}}

/* ----- 켜고 끄기 ----- */
function aqWake(v){try{if(v){if(!AQ.wl&&navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{if(AQ.on)AQ.wl=w;else w.release()},()=>{})}else if(AQ.wl){AQ.wl.release().catch(()=>{});AQ.wl=null}}catch(e){}}
function aqBack(){const a=S.fl&&S.fl.aq0;if(a){S.ao.bt=a[0];S.ao.tame=a[1];delete S.fl.aq0}}
function aqStart(job){if(mode!='map'||pending||B)return;if(AUTO.on){AUTO.on=false;S.ao.mv=0}AUTO.go=0;path=[];dest=null;stopAll();AQ.on=1;AQ.easy=0;AQ.lost=0;AQ.job=job||null;AQ.txt='';AQ.sig='';AQ.hit=0;AQ.rest=0;AQ.nx=0;aqBack();S.fl.aq0=[S.ao.bt,S.ao.tame];S.ao.bt=1;S.ao.tame=0;aqWake(1);save();ui();aqUI();
 toast(job?'부탁을 자동으로 한다. 목표 창을 누르거나 직접 움직이면 멈춘다.':'줄거리를 자동으로 이어 간다. 다시 누르거나 직접 움직이면 멈춘다.',2600)}
function aqStop(why){if(!AQ.on)return;AQ.on=0;AQ.rest=0;AUTO.go=0;aqWake(0);aqBack();if(!B){path=[];dest=null}save();ui();aqUI();if(why!==0)toast(why||'자동 진행을 멈췄다.',why?3600:1600)}
// 목표 창: 켜져 있으면 지금 하는 일을, 꺼져 있으면 목표를 적는다
function aqUI(){const e=$('goal');if(!e)return;e.textContent='';e.classList.toggle('aq',!!AQ.on);if(AQ.on)e.append(mkEl('b','자동 퀘스트 진행 중'),mkEl('span',AQ.txt||goal()),mkEl('i','누르면 멈춤'));else e.append(mkEl('span','목표 · '+goal()),mkEl('i','▶ 누르면 자동 진행'));e.setAttribute('aria-label',AQ.on?'자동 진행 멈추기':'줄거리 자동 진행')}
{const i0=idle;idle=function(){i0();try{aqUI()}catch(e){}}}
{const h0=hud;hud=function(){h0();try{if(!AQ.on&&S.fl&&S.fl.aq0)aqBack()}catch(e){}}}
$('goal').onclick=()=>{audio();snd('tap');if(AQ.on)return aqStop();if(mode=='map'&&!pending&&!B)aqStart()};
{const e=document.createElement('style');e.textContent=`#goal span{display:block}#goal i{display:block;font-style:normal;font-size:11px;opacity:.8;color:#ffe066;margin-top:1px}#goal b{display:block;color:#b6f28a;font-weight:400;font-family:'Jua',sans-serif}#goal.aq{filter:brightness(1.12)}
#win .aqb{min-height:34px;padding:3px 12px;font-size:13px;margin:-2px 0 9px}`;document.head.append(e)}
// 직접 움직이면 멈춘다
JOY.addEventListener('pointerdown',()=>aqStop(),true);cv.addEventListener('pointerdown',e=>{if(!(e.button>0)&&AQ.on&&mode=='map'&&!pending&&!B&&!resShut&&!(window.GD39&&GD39.hold&&GD39.hold(e)))aqStop()},true);
addEventListener('keydown',e=>{if(AQ.on&&mode=='map'&&!pending&&!B&&(e.key.length==1?e.key.toLowerCase():e.key)in KD)aqStop()},true);
{const a0=autoSet;autoSet=function(v,why){if(v&&AQ.on)aqStop();return a0(v,why)}}
// 지면 멈춘다. 센 지역 앞에서 돌아가기를 골라도 멈춘다
{const b0=battle;battle=async function(f,b,o={}){const r=await b0(f,b,o);if(AQ.on&&r=='lose'&&!o.test){const pt=S.hero.pts>0?` 쓰지 않은 성장 점수가 ${S.hero.pts}점 있다.`:'';if(!b&&S.hero.lv>(AQ.lost|0)){AQ.lost=S.hero.lv;AQ.easy=Math.min(3,(AQ.easy|0)+1);AUTO.go=0;setTimeout(()=>toast('싸움에서 졌다. 더 쉬운 곳에서 힘을 기른 뒤 이어 간다.'+pt,3400),500)}
  else aqStop('싸움에서 져서 자동 진행을 멈췄다. 레벨과 장비를 살펴보고 다시 누르자.'+pt)}return r}}
{const z0=zoneAsk;zoneAsk=async function(z){await z0(z);if(AQ.on&&!S.zw[z])aqStop('돌아가기로 했다. 자동 진행을 멈췄다.')}}
// 이야기 넘기기: 글 길이만큼 두었다가 「다음」을 대신 누른다
{const c0=choose;choose=function(opts,top){const p=c0(opts,top);if(AQ.on&&opts.length==1&&/^다음/.test(opts[0].t||opts[0])&&pending){const b=pending.firstElementChild,n=($('log').innerText||'').length;setTimeout(()=>{if(AQ.on&&b&&pending&&pending.contains(b))b.click()},Math.min(AQV.readMax||3800,(AQV.read||900)+n*(AQV.char||42)))}return p}}
// 첫 부탁(짐승 길들이기): 될 만하면 손을 내밀고, 아니면 더 약하게 만든다. 펫이 세 마리가 될 때까지는 새로운 종을 만나면 길들인다
{const h0=autoHero;autoHero=function(al){if(AQ.on&&!B.boss&&!B.opt.nc&&!B.test&&S.pets.length<3&&S.q>=1){const fst=!S.pets.length,f=al.filter(f=>fst||!S.pets.some(p=>p.id==f.id)).sort((a,b)=>capRate(b)-capRate(a))[0];if(f&&(capRate(f)>=(fst?AQV.cap||.5:.36)||f.hp<=st(f).mhp*.45))return{t:'cap',tg:f}}return h0(al)}}
// 「목표와 부탁」 창의 단추 (questWin 이 부른다)
function aqBtn(box,job,shut){const b=btn(job?'자동으로 하기':'줄거리 자동으로 하기',()=>{snd('tap');shut();setTimeout(()=>aqStart(job&&job.k),60)});b.className=(b.className+' aqb').trim();box.append(b)}
