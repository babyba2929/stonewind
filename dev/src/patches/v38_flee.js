/* ---------- 도망 모션: 우리 편이 돌아서서 오른쪽 아래로 달아난다. 실패하면 몇 걸음 가다 돌아온다 ----------
   jIn 과 같은 자리 값을 돌려준다: [옮긴 x, y, 달리는 중, 바라보는 쪽(1 오른쪽 아래, 2 왼쪽 위, 0 그대로), 걸음, 진하기] */
const fleeAt=(u,tm)=>{const F=B&&B.flee;if(!F||B.foes.includes(u))return null;const i=Math.max(0,[S.hero,...B.pets].indexOf(u)),e=Math.max(0,(tm-F.t0)*(S.bs>1?S.bs:1)-i*70);
 if(F.ok){const k=Math.min(1,e/800);return k?[430*k*k+20*k,235*k*k+11*k,1,1,e/360,1-Math.max(0,k-.6)/.4]:null}
 const k=Math.min(1,e/950);if(k<=0||k>=1)return null;const go=k<.5,d=go?Math.sin(k/.5*Math.PI/2):1-(k-.5)/.5;return[120*d,62*d,1,go?1:2,e/360]};
{const j0=jIn;jIn=function(u,tm){return fleeAt(u,tm)||j0(u,tm)}}
async function fleeRun(ok){if(reduce)return;B.flee={t0:now(),ok};snd('miss');try{for(const u of[S.hero,...B.pets])if(u.hp>0)jDust(bx(u),8,1)}catch(e){}await sleep(ok?1050:1100);if(!ok)B.flee=null}
/* ---------- 포획할 짐승은 쓰러지지 않게 ----------
   첫 벗을 만나기 전(촌장의 첫 부탁)에는 쓰러질 만큼 쳐도 한 번은 체력 1 이 남는다. 그래도 또 치면 쓰러진다(12-29: 계속 1 이 남아 전투가 끝나지 않았다). 첫 펫을 족장에게 받는 불의 부족에는 걸지 않는다. 그 뒤에는 포획을 고른 차례에만 그 짐승에게 1 이 남는다. 첫 포획 전에는 자동 전투도 멈춘다 */
const noPal=()=>S.q<2&&!S.pets.length&&S.fl.tr!='f',bMercy=t=>B&&!B.boss&&!B.test&&B.foes.includes(t)&&(B.capT==t||noPal()&&t.hp>1)?1:0;
{const a0=autoMeet;autoMeet=async function(foes,boss){if(!boss&&!B.test&&S.ao.bt&&!AQ.on&&noPal()){B.man=1;ui();await msg('첫 벗을 만날 차례다. 이번 전투는 직접 한다.\n「포획」을 눌러 손을 내밀어 보자.',1800);return}return a0(foes,boss)}}

/* ---------- 포획 모션 (B.cm: {t 짐승, ok, t0, sp 빠르기, to 데려올 자리}) ----------
   다가간다 0~380 → 손을 뻗는다(공격 모션) ~900 → 제자리로 돌아오고 짐승이 따라온다 ~1560 → 되면 곁에 남고 주인공이 기뻐한다, 안 되면 짐승이 제자리로 돌아간다 */
const CMT=[380,900,1560,1740,2260],cmOf=u=>B&&B.cm&&B.cm.t==u;
function capAt(u,tm){const C=B&&B.cm;if(!C)return u==S.hero&&B&&B.cj?cmHop(tm,0):null;const me=u==S.hero;if(!me&&u!=C.t)return null;const e=(tm-C.t0)*C.sp,[a,b,c,d,z]=CMT,h=bx(S.hero),q=bx(C.t),es=v=>v<0?0:v>1?1:v*v*(3-2*v),ph=e/360;
 if(me){const L=Math.hypot(h.x-q.x,h.y-q.y)||1,X=q.x+(h.x-q.x)/L*C.gap-h.x,Y=q.y+(h.y-q.y)/L*C.gap-h.y;
  if(e<a){const k=es(e/a);return[X*k,Y*k,1,2,ph]}if(e<b)return[X,Y,0,0];if(e<c){const k=1-es((e-b)/(c-b));return[X*k,Y*k,1,1,ph]}
  return cmHop(tm,0)}
 const X=C.to.x-q.x,Y=C.to.y-q.y,b1=b+110,c1=c+70;if(e<b1)return null;if(e<c1){const k=es((e-b1)/(c1-b1));return[X*k,Y*k,1,1,ph]}
 if(C.ok)return[X,Y+(cmHop(tm,90)||[0,0])[1]*.7,0,0];if(e<d+70)return[X,Y,0,0];const k=1-es((e-d-70)/(z-d-70));return k>0?[X*k,Y*k,1,2,ph]:null}
{const j0=jIn;jIn=function(u,tm){return capAt(u,tm)||j0(u,tm)}}
// 되면 주인공이 앞을 보고 팔을 들며 세 번 뛴다 (jo[3]=3). B.cj: 짐승이 펫 자리로 들어간 뒤에도 기뻐하던 것을 이어 간다
function cmHop(tm,lag){const C=B&&B.cm,e=(C&&C.ok?(tm-C.t0)*C.sp-CMT[2]:B&&B.cj?(tm-B.cj)*(S.bs>1?S.bs:1)+500:-1)-lag;if(e<0)return null;return[.01,e<1080?-Math.abs(Math.sin(e/360*Math.PI))*13:0,0,3,e<1080?e%360/360:1]}
async function capRun(t,ok){if(reduce)return sleep(900);const h=bx(S.hero),sp=S.bs>1?S.bs:1,z=SP[t.id].z*(B.boss?(B.opt.bz||2.6)/1.25:1),fr=ok&&B.pets.length<B.pmax&&!B.pets.length,c=bSlot(1,0,BORD[0]);
 B.cm={t,ok,t0:now(),sp,gap:34+20*z,to:fr?{x:c.x,y:c.y}:ok?bSlot(1,1,B.ex.length<2?3:0):B.pets.length?{x:c.x-62*Math.max(1,z*.8),y:c.y-26}:{x:c.x,y:c.y}};h.lx=h.ly=0;h.at=now()+CMT[0]/sp;h.av=sp;
 await sleep(CMT[0]+190);snd('miss');await sleep(CMT[2]-CMT[0]-190);if(ok){snd('catch');await sleep(500)}else await sleep(CMT[4]-CMT[2]);h.at=0;h.av=1;if(!ok&&B)B.cm=null}
