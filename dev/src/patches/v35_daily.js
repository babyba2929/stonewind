/* ---------- v3.5 오늘의 할 일: 날마다 바뀌는 과제 셋 ----------
   「이벤트 → 오늘의 할 일」. 사냥, 모으기, 도전에서 하나씩 나온다 (표: V35.daily). 하나를 끝낼 때마다 보상을 받고, 셋을 다 끝내면 알이 든 큰 보상을 받는다.
   저장: S.fl.dq {d 날짜, l:[{k 종류, z 지역, g 목표, n0 시작할 때의 값, w 알렸음, r 보상 받음}], b 큰 보상, all 큰 보상 받음} · S.fl.dc 지금까지 센 값 · S.fl.dqn 셋을 다 끝낸 날 수 */
const DLY=V35.daily||{},dcOf=k=>((S.fl.dc||{})[k])|0;
function dcAdd(k,n=1){const o=S.fl.dc||(S.fl.dc={});o[k]=(o[k]|0)+n;try{dqTick()}catch(e){}}
// 종류마다: [이름 만들기, 지금까지의 값, 나올 수 있는 조건]
const DQK={
 kill:[q=>`짐승 ${q.g}마리 물리치기`,()=>killN(),()=>true,()=>'마을 밖을 걷거나 자동 이동을 켠다.'],
 zone:[q=>`${MAPS[q.z].n}에서 짐승 ${q.g}마리 물리치기`,q=>dcOf('z_'+q.z),()=>true,q=>`${MAPS[q.z].n} · 권장 Lv${MAPS[q.z].enc.lv[0]}~${MAPS[q.z].enc.lv[1]}`],
 gather:[q=>`약초나 재료 ${q.g}번 캐기`,()=>dcOf('gt'),()=>true,()=>'들과 굴에서 반짝이는 자리에 말을 걸거나 분홍 꽃을 밟는다.'],
 walk:[q=>`${q.g}걸음 걷기`,()=>S.steps|0,()=>true,()=>'어디서든 걸으면 된다.'],
 tame:[q=>`짐승 ${q.g}마리 길들이기`,()=>dcOf('tm'),()=>S.q>=1&&petFree()>=2,()=>'싸움에서 약하게 만든 뒤 「포획」을 고른다.'],
 feed:[q=>`펫에게 먹이 ${q.g}번 주기`,()=>dcOf('fd'),()=>S.hero.lv>=6&&S.pets.some(p=>(p.bd|0)<90),()=>'말린 고기나 꿀 열매. 마을의 노점에서 판다.'],
 tower:[q=>`도전의 돌탑 ${q.g}층 넘기`,()=>dcOf('tw'),()=>S.hero.lv>=4&&S.pets.length>0,()=>'돌바람 마을의 돌탑지기 한울. 이미 넘은 층도 센다.'],
 arena:[q=>`투기장에서 ${q.g}번 이기기`,()=>dcOf('ar'),()=>S.pets.length>0&&(S.fl.ar|0)>0||S.hero.lv>=8&&S.pets.length>0,()=>'돌바람 마을의 투기장지기 불끈. 이긴 상대와 다시 겨뤄도 된다.'],
 boss:[q=>`터줏대감 ${q.g}마리 물리치기`,()=>dcOf('fb'),()=>S.hero.lv>=9,()=>'지역마다 서 있는 거대한 짐승.'],
 streak:[q=>`싸움에서 ${q.g}번 이기기`,()=>dcOf('wn'),()=>true,()=>'어떤 싸움이든 이기면 센다.']};
// 날짜로 정해지는 난수: 같은 날에는 다시 열어도 같은 과제가 나온다
const dqRnd=s=>{let h=(today()*2654435761+s*40503)>>>0;h^=h>>>13;h=Math.imul(h,1274126177)>>>0;return((h^h>>>16)>>>0)/4294967296};
function dqMake(){const lv=S.hero.lv,l=[];(DLY.kinds||[]).forEach((P,i)=>{const C=P.filter(e=>DQK[e[0]]&&DQK[e[0]][2]());if(!C.length)return;const e=C[Math.floor(dqRnd(i+1)*C.length)],q={k:e[0],g:Math.round(e[1]+(e[2]||0)*lv)};
  if(q.k=='zone'){const Z=['grass','lake','south','jungle','coast','volcano','dry','highland'].filter(z=>MAPS[z]&&MAPS[z].enc&&!(MAPS[z].need&&S.q<MAPS[z].need)),fit=Z.filter(z=>MAPS[z].enc.lv[0]<=lv+1).slice(-3);q.z=fit[Math.floor(dqRnd(i+11)*fit.length)]||'grass'}
  q.n0=DQK[q.k][1](q)|0;l.push(q)});
 const B=DLY.all||{},b={sh:Math.round((B.sh||0)+(B.shLv||0)*lv),egg:[dqRnd(21)<(B.rare||0)?2:1]};if(dqRnd(22)<(B.book||0)){const K=Object.keys(V35.books||{}).filter(k=>ITEM[k]);if(K.length)b.item=[[K[Math.floor(dqRnd(23)*K.length)],1]]}
 S.fl.dq={d:today(),l,b}}
const dqReady=()=>S.q>=1&&!!DLY.kinds;
function dq(){if(!dqReady())return null;const q=S.fl.dq;if(!q||q.d!==today()||!Array.isArray(q.l))dqMake();return S.fl.dq}
const dqVal=q=>DQK[q.k]?Math.max(0,Math.min(q.g,(DQK[q.k][1](q)|0)-q.n0)):q.g,dqDone=q=>dqVal(q)>=q.g,dqAll=D=>D.l.every(q=>q.r);
const dqRw=(i,lv=S.hero.lv)=>{const R=(DLY.rw||[])[i]||{};return{sh:Math.round((R.sh||60)+(R.shLv||10)*lv),...(R.item?{item:R.item}:{}),...(R.mat?{mat:R.mat}:{})}};
const dqCan=()=>{if(!dqReady())return false;const D=dq();return D.l.some(q=>!q.r&&dqDone(q))||(dqAll(D)&&!D.all)};
// 끝낸 과제를 한 번만 알린다
function dqTick(){if(!dqReady()||B)return;const D=dq();for(const q of D.l)if(!q.w&&dqDone(q)){q.w=1;setTimeout(()=>toast(`오늘의 할 일 완료: ${DQK[q.k][0](q)}\n메뉴의 「이벤트」에서 보상을 받자.`,3400),600);snd('level')}}
{const h0=hud;hud=function(){h0();try{if(mode=='map')dqTick()}catch(e){}}}
// 세는 자리: 채집, 길들이기, 먹이, 싸움에서 이기기, 투기장
{const n0=nodeTake;nodeTake=async function(n){await n0(n);dcAdd('gt')}}
{const g0=gather;gather=function(){const f=S.fern;g0();if(S.fern>f)dcAdd('gt')}}
{const t0=tamed;tamed=function(t){const m=t0(t);dcAdd('tm');return m}}
{const u0=useItem;useItem=function(k,u){const c=S.inv[k],r=u0(k,u);if((ITEM[k]||{}).bond&&S.inv[k]<c)dcAdd('fd');return r}}
{const w0=winExtra;winExtra=function(o){const ex=w0(o);try{if(B&&!B.test){const op=B.opt||{},z=op.soft?null:B.area,n=(o.foes||[]).filter(f=>!f.cap).length;dcAdd('wn');if(z&&n)dcAdd('z_'+z,n);if(op.id=='fb')dcAdd('fb');if(/^돌탑 /.test(op.intro||''))dcAdd('tw')}}catch(e){}return ex}}
{const a0=arenaFight;arenaFight=async function(i){const r=await a0(i);if(r)dcAdd('ar');return r}}
// 이벤트 창의 탭 내용 (eventWin 이 부른다)
function dqTab(box,line,take){if(!dqReady())return box.append(mkEl('p','촌장에게 말을 걸어 첫 부탁을 받으면 날마다 할 일이 생긴다.','note'));const D=dq(),h=new Date,left=24*60-h.getHours()*60-h.getMinutes();
 box.append(mkEl('p',`날마다 할 일 셋이 새로 나온다. 셋을 모두 끝내면 큰 보상을 받는다. (다음 할 일까지 ${Math.floor(left/60)}시간 ${left%60}분 · 지금까지 ${S.fl.dqn|0}일)`,'note'));
 D.l.forEach((q,i)=>{const ok=dqDone(q),r=dqRw(i);line(`${DQK[q.k][0](q)} (${dqVal(q)}/${q.g})${q.r?' ✔':''}`,`${q.r?'끝냈다':DQK[q.k][3](q)} · 보상 ${rw35Txt(r)}`,q.r?'받음':ok?'받기':'하는 중',ok&&!q.r?()=>take(r,()=>{q.r=1}):null,q.r||!ok,ok&&!q.r)});
 const a=dqAll(D);line(`오늘의 큰 보상 (${D.l.filter(q=>q.r).length}/${D.l.length})${D.all?' ✔':''}`,`셋의 보상을 모두 받으면 열린다 · ${rw35Txt(D.b)}`,D.all?'받음':a?'받기':'잠김',a&&!D.all?()=>take(D.b,()=>{D.all=1;S.fl.dqn=(S.fl.dqn|0)+1}):null,D.all||!a,a&&!D.all)}
ACH.push(['dq7','부지런한 하루','오늘의 할 일을 셋 다 끝낸 날 7일',()=>S.fl.dqn|0,7]);
