/* ---------- 펫 버리기와 다시 데려오기 (12-29) ----------
   펫 창의 「버리기」 → 한 번 더 묻고 → 펫이 내 옆 빈자리에 서 있는다. 누르면 다가가서 다시 데려온다. 사라지지 않고 저장에 남는다
   - 필드에는 DP39.max 마리까지. 넘으면 가장 먼저 버린 펫부터 사라진다 (버릴 때 알려 준다)
   - 마지막 한 마리는 버릴 수 없다. 타고 있으면 내린다. 전투 중에는 단추가 안 보인다
   - 필드의 펫은 다른 사람들과 같은 자리(npcs)에 넣어 그리기, 이름표, 지도 표시, 누르면 걸어가기를 그대로 쓴다. 출입구 곁이나 좁은 길목에는 놓지 않는다
   저장: S.fl.dp [{p 펫, m 지도, x, y}] 버린 차례대로 */
const DP39={max:10,L:null,o:[]};
const dpArr=m=>MAPS[m]?MAPS[m].land?LNPC:MAPS[m].npcs:null;
function dpNpc(e){return{x:e.x,y:e.y,hx:e.x,hy:e.y,fx:e.x,fy:e.y,d:(e.x+e.y)%2?'se':'sw',n:`${nm(e.p)} Lv${e.p.lv}`,mon:e.p.id,ms:.95,lh:Math.round(24+24*Math.min(1.7,SP[e.p.id].z||1)),tall:84,dp:e,v34:'dp39',f:()=>dpTake(e)}}
// 저장(S)이 바뀌었거나 목록이 바뀌면 필드의 펫을 다시 놓는다
function dpSync(f){const L=S&&S.fl?S.fl.dp||null:null;if(!f&&DP39.L===L&&DP39.S===S)return;for(const[a,n]of DP39.o){const i=a.indexOf(n);if(i>=0)a.splice(i,1)}DP39.o=[];DP39.L=L;DP39.S=S;
 if(!Array.isArray(L))return;for(const e of L){const a=e&&e.p&&SP[e.p.id]&&dpArr(e.m);if(!a)continue;petFix(e.p);const n=dpNpc(e);a.push(n);DP39.o.push([a,n])}}
// 살짝살짝 움직인다(12-30): 처음 자리에서 두 칸 안을 걷고, 두리번거리고, 가끔 폴짝 뛴다. 데려오려고 다가가면 멈춰서 나를 본다
const dpOpen=(M,x,y)=>{const R=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]].map(([a,b])=>okT(M,x+a,y+b));let c=0;for(let i=0;i<8;i++)if(R[i]&&!R[(i+7)%8])c++;return R.filter(Boolean).length>=5&&c<=1};
function dpDraw(n,tm,L,vis){const M=MAPS[S.map],near=dest&&dest.npc==n||Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))<2&&mode!='map';if(!n.nx)n.nx=tm+500+Math.random()*2200;let k=n.t0?Math.min(1,(tm-n.t0)/n.dur):1;
 if(near&&k>=1){n.d=d8of(S.x-n.x,S.y-n.y)||n.d;n.nx=tm+1500}
 else if(!reduce&&mode=='map'&&!B&&k>=1&&tm>n.nx){const r=Math.random();n.nx=tm+1000+Math.random()*2400;
  if(r<.68){const x0=n.x,y0=n.y;n.x=-99;const C=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]].map(([a,b])=>[x0+a,y0+b]).filter(([x,y])=>Math.max(Math.abs(x-n.hx),Math.abs(y-n.hy))<=2&&okT(M,x,y)&&!(x==S.x&&y==S.y)&&!path.some(q=>q[0]==x&&q[1]==y)&&!M.exits.some(e=>Math.max(Math.abs(e.x-x),Math.abs(e.y-y))<3)&&dpOpen(M,x,y));n.x=x0;
   if(C.length){const c=pick(C);n.fx=x0;n.fy=y0;n.x=n.dp.x=c[0];n.y=n.dp.y=c[1];n.t0=tm;n.dur=820+Math.random()*320;n.d=d8of(n.x-x0,n.y-y0);k=0;if(Math.random()<.4)n.nx=tm+n.dur+60}}
  else if(r<.86)n.d=pick(['sw','se','w','e','s'].filter(d=>d!=n.d));else{n.hop=tm;if(Math.random()<.25&&Math.hypot(n.x-S.x,n.y-S.y)<7)try{cry(n.mon,.35)}catch(e){}}}
 const x=n.fx+(n.x-n.fx)*k,y=n.fy+(n.y-n.fy)*k,[cx,cy]=iso(x,y);if(k>=1){n.fx=n.x;n.fy=n.y}if(!vis(cx,cy))return;const h=n.hop?(tm-n.hop)/520:1,up=h<1?Math.abs(Math.sin(h*Math.PI*2))*(h<.5?9:5):0;
 L.push({d:x+y,f:()=>{mon(g,n.mon,cx,cy+6-up,n.ms,/w/.test(n.d)||n.d=='s'?-1:1,tm,false,false,n.d[0]=='n',n.d,k<1?k*1.6:null);label(g,n.n,cx,cy-n.lh)}})}
// 내 옆의 빈자리: 가까운 곳부터. 놓아도 둘레의 길이 끊기지 않는 칸만
function dpSpot(){const M=MAPS[S.map],ok=(x,y)=>okT(M,x,y)&&!(x==S.x&&y==S.y),z=(x,y)=>!M.land||!MAPS[S.map].enc||zkey(x,y)==S.map,far=(x,y)=>!M.exits.some(e=>Math.max(Math.abs(e.x-x),Math.abs(e.y-y))<3)&&!M.npcs.some(n=>!n.dp&&!(n.hide&&n.hide())&&Math.max(Math.abs(n.x-x),Math.abs(n.y-y))<2);
 const open=(x,y)=>dpOpen(M,x,y);
 const C=[];for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const x=S.x+a,y=S.y+b,d=Math.hypot(a,b);if(d<1||!ok(x,y)||!z(x,y)||!far(x,y)||!open(x,y))continue;C.push([d+((a+b)<0?.4:0)+(Math.abs(a-b)<1?.3:0)+(M.npcs.some(n=>n.dp&&Math.max(Math.abs(n.x-x),Math.abs(n.y-y))<2)?1.6:0),x,y])}C.sort((p,q)=>p[0]-q[0]);
 for(const[,x,y]of C){const r=route(x,y,0,200);if(r&&r.length&&r.length<=7&&r[r.length-1][0]==x&&r[r.length-1][1]==y)return[x,y]}return null}
// 왜 못 버리는지. 버릴 수 있으면 ''
const dpNo=p=>window.LK38||B||AUTO.on?'지금은 버릴 수 없다.':S.pets.length<2?'마지막 한 마리는 버릴 수 없다.':'';
function petDrop(p){const i=S.pets.indexOf(p),no=dpNo(p);if(i<0||no)return no;const at=dpSpot();if(!at)return'여기에는 내려놓을 자리가 없다. 넓은 곳으로 가자.';
 const act=S.pets[S.act];if(S.ride&&act==p)S.ride=false;S.pets.splice(i,1);delete p.fgt;S.act=Math.max(0,S.pets.indexOf(act));activePet();
 const L=S.fl.dp||(S.fl.dp=[]);L.push({p,m:S.map,x:at[0],y:at[1]});while(L.length>DP39.max)L.shift();dpSync(1);snd('miss');try{cry(p.id)}catch(e){}save();hud();
 toast(`${nm(p)}${j(nm(p),'을','를')} 내려놓았다. 누르면 다시 데려온다.`,3000);return''}
function dpTake(e){const L=S.fl.dp||[],i=L.indexOf(e),p=e.p;if(i<0)return;if(S.pets.length>=5)return toast('펫 칸이 가득 찼다. 한 자리를 비우고 다시 오자.',2600);
 L.splice(i,1);if(!L.length)delete S.fl.dp;S.pets.push(p);dpSync(1);snd('catch');try{cry(p.id)}catch(x){}save();hud();toast(`${nm(p)}${j(nm(p),'을','를')} 다시 데려왔다!`,2400)}
{const i0=idle;idle=function(){const r=i0.apply(this,arguments);try{dpSync()}catch(e){console.warn('drop',e)}return r}}
{const b0=boot;boot=function(){const r=b0.apply(this,arguments);try{dpSync(1)}catch(e){}return r}}
