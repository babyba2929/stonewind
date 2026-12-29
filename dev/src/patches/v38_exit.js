/* ---------- 넓은 출입구 (12-29) ----------
   드나드는 자리가 한 칸이라 폰에서 맞춰 서기 어렵다고 해서, 둘레 한 칸(3×3)까지 들어서면 스스로 가운데로 걸어 들어간다. 빛기둥도 그 넓이로 그린다
   - 막 도착한 자리의 출입구는 한 번 벗어나야 다시 들어간다(skip). 잠긴 문도 한 번 알리고 벗어날 때까지 조용하다
   - 조이스틱으로 다가갈 때와 그 둘레를 눌러 걸어갔을 때만. 지나가는 길, 말 걸러 가는 길, 자동 진행은 예전처럼 정확한 칸만
   - 마을의 집 문(b_)은 앞을 지나다 들어가지 않게, 문 쪽으로 걸을 때만 */
const WX39={ex:null,skip:null,d:[0,0],go:0};
{const cd=(e,x,y)=>Math.max(Math.abs(e.x-x),Math.abs(e.y-y)),door=e=>/^b_/.test(e.to);
 const s0=stepTo;stepTo=function(x,y,tm){const M=MAPS[S.map];if(M.exits!==WX39.ex){WX39.ex=M.exits;WX39.skip=M.exits.find(e=>cd(e,S.x,S.y)<=1)||null}WX39.d=[x-S.x,y-S.y];return s0(x,y,tm)};
 const a0=arrive;arrive=function(){WX39.go=0;const r=a0.apply(this,arguments),M=MAPS[S.map];if(M.exits!==WX39.ex)return r;
  if(WX39.skip&&cd(WX39.skip,S.x,S.y)>1)WX39.skip=null;if(mode!='map'||pending||B||mv||queued||AQ.on)return r;
  const e=M.exits.find(e=>cd(e,S.x,S.y)==1);if(!e||e==WX39.skip)return r;
  const[a,b]=WX39.d,u=e.x-S.x,v=e.y-S.y,to=(a*u+b*v)/(Math.hypot(a,b)*Math.hypot(u,v)||1);
  if(JD||held){if(door(e)&&to<.8)return r}else if(path.length||dest&&dest.npc||door(e))return r;
  WX39.skip=e;path=[];dest=null;stepTo(e.x,e.y,performance.now());WX39.go=mv?1:0;return r};
 // 가운데로 걸어 들어가는 동안은 조이스틱이 방향을 바꾸지 못한다
 const t0=turn;turn=function(d,tm){if(WX39.go)return;return t0(d,tm)}}
// 그리기: 바닥의 넓은 빛 원(사람 발밑)과 옅은 빛기둥
const exR39=e=>/^b_/.test(e.to)?0:/^b_/.test(S.map)?46:62;
function exGround39(L,g,cx,cy,e,tm){const R=exR39(e);if(R)L.push({d:e.x+e.y-2.2,f:()=>{const a=reduce?.3:.27+Math.sin(tm/260)*.07;g.fillStyle=`rgba(150,230,255,${a})`;el(g,cx,cy,R,R*.46);g.strokeStyle=`rgba(215,248,255,${a+.35})`;g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,R,R*.46,0,0,7);g.stroke()}});return true}
function exBeam39(g,cx,cy,a,e){const R=exR39(e);if(!R){g.fillRect(cx-15,cy-84,30,84);g.fillStyle=`rgba(200,245,255,${a+.2})`;el(g,cx,cy,20,8);return}
 g.globalAlpha=.55;g.beginPath();g.moveTo(cx-R,cy-84);g.lineTo(cx-R,cy);g.ellipse(cx,cy,R,R*.46,0,Math.PI,0,true);g.lineTo(cx+R,cy-84);g.closePath();g.fill();g.globalAlpha=1}
