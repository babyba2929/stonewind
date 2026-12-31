/* ---------- v3.8 이벤트: 사냥꾼 파티와 겨루기 (12-31, 사용자 요청) ----------
   이벤트 → 도전. 다른 사냥꾼들이 저마다 펫을 데리고 나온다. 우리 파티와 같은 수가 나온다(혼자면 1대1, 다섯이면 5대5). 앞줄이 펫, 뒷줄이 주인이다(rows 'team').
   상대는 v38_crowd.js 의 사냥꾼(우리 파티가 아닌 사람 가운데 레벨이 가까운 사람)이고 숨은 종 h38(v38_duel.js)로 싸운다. 져도 잃는 것이 없다. 하루에 처음 이기면 큰 보상, 그다음은 스톤 조금.
   저장: S.fl.tm {d 큰 보상을 받은 날, w 이긴 수}. 값: V38.team */
if(CRD&&DU38&&window.V38&&V38.team){const T=V38.team,N=()=>1+Math.min(CRD.party,CRW.ps().length),got=()=>!!(S.fl.tm&&S.fl.tm.d===today()),rwOf=()=>{const o=got()?T.again:T.day;return{...o,sh:o.sh*S.hero.lv}};let L=[];
 // 상대 고르기: 레벨이 가까운 열둘 가운데에서. 이벤트 창을 다시 그려도 싸우기 전까지는 같은 사람들이다
 const pickL=()=>{const n=N();L=L.filter(i=>!CRW.inP(i)&&Math.abs(CRW.lvOf(i)-S.hero.lv)<=8).slice(0,n);if(L.length<n){const P=[...CRD.list.keys()].filter(i=>!CRW.inP(i)&&!L.includes(i)).sort((a,b)=>Math.abs(CRW.lvOf(a)-S.hero.lv)-Math.abs(CRW.lvOf(b)-S.hero.lv)).slice(0,12-L.length);while(L.length<n&&P.length)L.push(P.splice(ri(0,P.length-1),1)[0])}return L},up=(q,n)=>q[0]+q[1]*(n-1);
 // 사람과 그 펫 (사람은 결투장과 같은 방법으로 만든다)
 const two=(i,n)=>{const D=CRW.unit(i),q=st({...D.u}),h={id:'h38',ci:i,lv:D.lv,g:[1,1,1,1],xp:0,name:D.u.name,v:[q.mhp*up(T.hp,n),q.atk*up(T.atk,n),q.def,q.spd],v0:[1,1,1,1]},p=mk(D.pet.id,D.pet.lv);p.mn=1;p.w=0;p.t={hp:up(T.php,n),atk:up(T.patk,n)};p.hp=st(p).mhp;h.hp=st(h).mhp;return[p,h]};
 async function fight(){const I=[...pickL()],n=I.length,F=I.map(i=>two(i,n));L=[];
  await Promise.race([Promise.all(I.flatMap((i,k)=>[extNeed('h_'+CRW.palOf(i).k),extNeed(F[k][0].id)])),new Promise(r=>setTimeout(r,4000))]);healAll();
  const a=CRD.list[I[0]].n,r=await battle([...F.map(f=>f[0]),...F.map(f=>f[1])],false,{id:'team',soft:1,nc:1,area:TWZ[Math.min(TWZ.length-1,Math.floor(S.hero.lv/4.5))]||'grass',rows:'team',nocap:'다른 사냥꾼의 펫은 포획할 수 없다.',intro:n>1?`${a}의 파티 ${n}명이 겨루자고 한다!`:`${a}${j(a,'이','가')} 겨루자고 한다!`,title:a+(n>1?'의 파티':'')});
  healAll();delete S.sn.h38;delete S.kc.h38;mode='menu';ui();
  if(r=='win'){const R=rwOf(),t=S.fl.tm||(S.fl.tm={w:0});t.d=today();t.w=(t.w|0)+1;rwd(R)/* 받은 것은 화면 위에 줄로 나온다. 창이 닫혀 있어 gotBig 은 보이지 않았다(12-31) */;snd('level');S.fl.tmo=1;save();hud()}else{save();hud();if(r=='lose'){await talk(['졌다. 잃은 것은 없다.']);S.fl.tmo=1;save()}}
  if(r=='win'||r=='lose')CRW.later(1500,()=>CRW.say(I[0],pick(r=='win'?['와 졌다… 강하시네요!','다음엔 안 질 거예요 ㅋㅋ','좋은 승부였어요!']:['수고하셨어요~','아슬아슬했네요 ㅎㅎ','다음에 또 해요!'])))}
 {const e0=evStage;evStage=function(G){return G&&G.k=='team'?fight():e0(G)}}
 // 상대 펫은 몸집이 저마다 달라 가운데끼리 맞추면 틈이 들쭉날쭉하다. 몸 끝과 끝 사이가 모두 같게 세운다(양 끝은 그대로, 줄의 기울기도 그대로)
 const even=()=>{const n=B.foes.length/2,P=B.foes.slice(0,n).sort((a,b)=>bx(a).col-bx(b).col);if(n<2)return;const k=P.map(u=>u.id).join();if(!B.tev||B.tev[0]!=k){const w=P.map(u=>{const e=bBody(u.id,1);return e?[e[2],e[1]]:[30,30]}),d=w.slice(1).map((q,i)=>w[i][1]+q[0]),L=bx(P[0]).x,R=bx(P[n-1]).x,g=(R-L-d.reduce((s,v)=>s+v,0))/(n-1);B.tev=[k,d.map(v=>v+g),P.every(u=>CUST[u.id])]}const x0=bx(P[0]).x,y0=bx(P[0]).y,m=(bx(P[n-1]).y-y0)/(bx(P[n-1]).x-x0);let x=0;P.forEach((u,i)=>{const b=bx(u);b.x=x0+x;b.y=y0+x*m;x+=B.tev[1][i]||0});if(!B.tev[2])B.tev=null};
 // 사람 줄: 우리 쪽 사람 간격과 비슷하게, 펫 줄과 나란하게
 const men=()=>{const Q=B.ex.length>=3?BF38.big:BF38;if(!Q.tx)return;const c=bSlot(0,1,2);for(const h of B.foes.slice(B.foes.length/2)){const b=bx(h),k=(b.col-2)*Q.tx[1];b.x=c.x+k;b.y=c.y-k*Q.ts[2]/Q.tx[0]}};
 {const f0=bFit;bFit=function(){if(B&&B.fm=='team')try{men();even()}catch(e){console.warn('team',e)}return f0.apply(this,arguments)}}
 window.TM39={fight,two,pick:pickL,row:(lock,shut)=>{const n=N(),f=mkEl('i');f.style.cssText='display:block;width:50px;height:50px;border-radius:50%;background:rgba(0,0,0,.35) center/cover;box-shadow:0 0 0 2px #e8b85a';CRW.face(CRW.keyOf(pickL()[0]),f);return{ic:f,t:'사냥꾼 파티와 겨루기',s:`우리 ${n}명 : 상대 ${n}명 · 펫도 함께`,r:rwOf(),bt:lock?'잠김':got()?'다시 도전':'도전',f:lock?null:()=>shut({k:'team'}),on:!lock&&!got()}}}}
