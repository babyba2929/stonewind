/* ---------- 파티는 센 보스에게 막혔을 때 ---------- (2027-01-01 사용자, 할 일 0-22)
   전에는 처음 마을에서 초대 → 이기기 → 내보내기를 이어서 가르쳤다. 이제 혼자 하다가 8~30레벨 이야기의 첫 큰 보스(PB40)에게 막히면 곁의 사냥꾼이 다가와 먼저 권한다
   - 지면(S.fl.pty=1): 석상 앞에서 일어난 뒤 「그 녀석, 혼자서는 벅차죠?」 → 손가락이 그 사람 → 초대(inv) → 채팅·파티 메뉴가 열린다 → 함께 그 보스를 이기면 → 「저는 이제 가 볼게요」 → 내보내기(out)
   - 처음부터 혼자 이기면(pty=2): 「와, 그걸 혼자 잡았어요?」 → 초대 → 들판에서 함께 이기기(pwin) → 내보내기
   - 내보낸 뒤 이야기가 하나 더 나아가면 먼저 온 신청(req). 받은 사람은 그대로 함께 다닌다
   - 그 보스를 지난 저장이 아직 못 배웠으면 다음에 이야기의 보스에게 졌을 때. 이미 배운 저장(has inv)은 다시 가르치지 않는다
   저장 S.fl: pty 위의 길, ptb0 그 보스, ptt 권하는 말을 들음, ptb 헤어지는 말을 들음, ptq 내보낸 때의 이야기 번호, gdo 한 명 내보냄. 배우기 자체는 v38_learn.js 의 inv pwin out req */
const PB40={f:'f2a',a:'h2a',e:'d2a',w:'m29'},PK40=.85; // PK40: 함께 가면 늘어나는 체력(crBoss)을 이 보스에게만 덜어 준다. 권해서 데려왔는데 똑같이 힘들면 안 된다. 재는 것은 s258_ptrate
if(window.LRN39&&CRD){const L=LRN39,on=()=>L.on()&&!window.GDOFF,has=k=>!!(S.fl.gd&&S.fl.gd[k]),kids=()=>CRW.ps().length,ENG=()=>ST40.at()||(S.fl.tr?ST40.home(S.fl.tr):null),no=()=>{const E=ENG();return E?S.fl[E.K]|0:-1},mark=k=>{(S.fl.gd=S.fl.gd||{})[k]=1};
 // 이 전투가 지금 이야기의 이름 있는 보스인가
 const bossQ=(f,b,o)=>{if(!b||!o||o.test)return null;const E=ENG(),Q=E&&E.Q&&E.Q(),u=[f].flat();return Q&&Q.ty=='boss'&&Q.b&&!(Q.with&&Q.with.length)&&(Q.pm||5)>1/* 혼자 하거나 친구와 하는 싸움은 파티를 데려갈 수 없으니 권하지 않는다(0-60) */&&u.length==1&&(u[0].name||SP[u[0].id].n)==Q.b.n?Q:null},
 bigNo=()=>{const E=S.fl.tr&&ST40.home(S.fl.tr);return E?E.D.list.findIndex(q=>q.id==PB40[S.fl.tr]):-1},passed=()=>{if(ST40.at())return true;const E=S.fl.tr&&ST40.home(S.fl.tr),n=bigNo();return!!E&&n>=0&&(S.fl[E.K]|0)>n};
 const skip=()=>{mark('pwin');mark('out');L.ptOut()};
 {const b0=battle;battle=async function(f,b,o){const Q=on()?bossQ(f,b,o):null,r=await b0.apply(this,arguments),n=Q?window.PM60?PM60.n:kids():0;if(Q)try{const big=Q.id==PB40[S.fl.tr];
   if(r=='lose'&&!has('inv')&&!S.fl.pty&&(big||passed())){S.fl.pty=1;S.fl.ptb0=Q.id}
   else if(r=='win'&&!has('inv')&&(big&&!S.fl.pty||S.fl.pty==1)){S.fl.pty=2;S.fl.ptb0=Q.id}
   else if(r=='win'&&S.fl.pty==1&&has('inv')&&!has('pwin')){if(n){S.fl.gdp=1;mark('pwin');const w=GD39.rw2.pwin;if(w)setTimeout(()=>{window.GOTX=1;try{rwd(w)}finally{window.GOTX=0}save()},0)}else skip()}save()}catch(e){console.warn('pty',e)}return r}}
 window.ptEase=(f,b,o)=>{const Q=on()?bossQ(f,b,o):null;return Q&&Q.id==PB40[S.fl.tr]?PK40:1}; // 파티가 나올 때만 v38_crowd.js 가 묻는다
 L.ptYes=()=>on()&&S.fl.pty&&!has('inv')?S.fl.pty==1?'좋아요! 이번엔 꼭 잡아요.':'좋아요! 같이 가요.':'';
 L.ptStay=()=>on()&&S.fl.pty&&!has('out')?9999:0;L.ptOut=()=>{S.fl.ptb=1;if(S.fl.ptq==null)S.fl.ptq=no();save()};
 L.ptReq=()=>!!S.fl.pty&&has('out')&&S.fl.ptq!=null&&no()>S.fl.ptq&&kids()<CRD.party;
 // 혼자 이긴 뒤 함께 사냥할 들판: 그 보스가 있던 땅, 아니면 지금 땅
 L.ptZone=()=>{const E=ENG(),Q=E&&[...E.D.list].find(q=>q.id==S.fl.ptb0),z=[Q&&Q.z,S.map,...Object.keys(S.fl.tr?TR39[S.fl.tr].D.zones:{})].find(z=>z&&MAPS[z]&&MAPS[z].enc&&MAPS[z].enc.t);return z||S.map};
 const calm=()=>mode=='map'&&!B&&!pending&&!mv&&!path.length&&$('win').hidden&&$('menu').hidden&&!resShut&&!$('bg39')&&!$('got38')&&!$('lf38')&&!L.busy()&&!$('fr39').classList.contains('on')&&!(GD39.fin&&GD39.fin());
 const sayAs=async(i,T)=>{DLG39.at={n:CRD.list[i].n,p:CRW.palOf(i)};mode='talk';ui();try{await talk(T.map(t=>`${CRD.list[i].n}: ${t}`))}finally{DLG39.at=null;mode='map';ui();idle()}};
 // 할 말이 남았으면 자동 진행은 제자리에서 기다린다 (지고 나서 바로 퀘스트 칸을 누르면 다시 보스에게 가 버렸다)
 const wantA=()=>!S.fl.ptt&&!has('inv'),wantC=()=>has('pwin')&&!S.fl.ptb,wait40=()=>!!(S&&S.fl&&on()&&S.fl.pty&&CRW.on()&&(wantA()||wantC()));
 {const s0=aqStep;aqStep=function(tm){if(!AQ.job&&wait40())return;return s0(tm)}}
 let busy=0,since=0;
 // 다가온다: 곁의 사냥꾼(없으면 한 명 불러온다)이 걸어와 선다
 async function near(a){if(Math.max(Math.abs(a.x-S.x),Math.abs(a.y-S.y))>2){a.st='walk';a.go=[S.x,S.y];a.n=12;a.px=null;for(let i=0;i<30&&Math.max(Math.abs(a.x-S.x),Math.abs(a.y-S.y))>2&&mode=='talk';i++)await sleep(100)}a.st='idle';a.u=performance.now()+6e5;a.d=d8of(S.x-a.x,S.y-a.y)||a.d;S.hd=a.x<S.x?-1:1}
 setInterval(async()=>{try{if(!S||!S.fl||busy||!on()||!S.fl.pty||!CRW.on()){since=0;return}const A=wantA(),C=wantC();if(!A&&!C){since=0;return}if(!calm()){since=0;return}const t=performance.now();if(!since)since=t;if(t-since<(A?900:1300))return;
  if(C&&!kids()){skip();return}
  busy=1;const a=A?GD39.G.inv.walk():null,i=A?a&&a.i:CRW.ps()[0][0];if(i==null){busy=0;since=0;return}
  if(A){mode='talk';ui();await extNeed('h_'+CRW.keyOf(i));await near(a);await sayAs(i,S.fl.pty==1?['그 녀석, 혼자서는 벅차죠?','저랑 같이 가 보는 거 어때요?']:['와, 그걸 혼자 잡았어요?','다음에는 저랑 같이 가 보는 거 어때요?']);S.fl.ptt=1}
  else{await sayAs(i,['해냈다! 덕분에 즐거웠어요.','저는 이제 가 볼게요.']);S.fl.ptb=1}
  save();try{aqUI()}catch(e){}since=0;busy=0}catch(e){console.warn('pty',e);busy=0;if(mode=='talk'&&!pending&&!B)mode='map'}},250)}
