/* ---------- 피하는 모션 (12-29, 사용자 요청) ----------
   공격을 피하면 때리는 쪽의 반대로 살짝 물러났다가 제자리로 돌아온다. 전에는 가만히 서 있고 글자만 떴고, 때리는 쪽도 반쯤 다가가다 말았다
   피할 확률과 피해는 그대로다. 움직임 줄이기에서는 하지 않는다 */
const DG38={d:26,z:7,up:5,a:120,b:320,c:600}; // d 물러나는 거리(z 큰 짐승이면 더), up 뜨는 높이, a 물러나기까지, b 머물기까지, c 돌아오기까지(ms)
function dgGo(u,t,at=0){if(reduce||!B||!u||!t||t.hp<=0)return;const p=bx(u),b=bx(t),x=b.x-p.x,y=b.y-p.y,L=Math.hypot(x,y)||1,z=t.hero?(t==S.hero&&B.rp?SP[B.rp.id].z:1):SP[t.id].z,D=DG38.d+DG38.z*Math.min(2,z);b.dg={t0:now()+at,x:x/L*D,y:y/L*D*.8}}
const dgE=k=>1-(1-k)**3,dgK=(b,tm)=>{const e=tm-b.dg.t0,q=DG38;return e<=0?0:e<q.a?dgE(e/q.a):e<q.b?1:e<q.c?1-dgE((e-q.b)/(q.c-q.b)):(b.dg=null,0)};
const dgX=(b,tm)=>b.dg?b.dg.x*dgK(b,tm):0,dgY=(b,tm)=>{if(!b.dg)return 0;const e=tm-b.dg.t0,y=b.dg.y,k=dgK(b,tm);return y*k-(e>0&&e<DG38.b?Math.sin(e/DG38.b*Math.PI)*DG38.up:0)};
// 빗나간 공격: 때리는 쪽은 진짜 공격처럼 달려들고, 맞는 쪽은 닿기 직전에 물러난다
bMiss=async function(u,t,label){log(`${nm(u)}의 ${label||'공격'}!`);snd('swing');const b=bx(u),q=bx(t),dx=q.x-b.x,dy=q.y-b.y,mt=u==S.hero&&B.rp,hs=!!u.hero&&!mt;
 if(!reduce){const L=Math.hypot(dx,dy)||1,zz=mt?SP[mt.id].z:u.hero?1:SP[u.id].z;b.at=now();b.sk=false;b.big=B.boss&&!hs&&B.foes.includes(u);const f=b.big?.28:hs?.74:1-Math.min(.6,(26+18*zz)/L);b.lx=dx*f;b.ly=dy*f+(hs?10:4);const hw=HT15?HT15.go(u,t,{miss:1}):0;dgGo(u,t,hw?hw-165:hs?170:215);await sleep(hw||(hs?340:380))}else{b.lt=now();b.lx=dx*.4;b.ly=dy*.4;await sleep(240)}
 snd('miss');B.ft.push({u:t,t:'빗나감',t0:now(),c:'#cfe3ff'});await msg(`${nm(u)}의 ${label||'공격'}! ${nm(t)}${j(nm(t),'이','가')} 재빨리 피했다.`,520)};
