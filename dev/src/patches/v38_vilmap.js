/* ---------- 돌바람 마을 새 배치 (12-26 밤) ---------- 값은 V38.village. LAND 를 읽은 바로 뒤, 사람과 문을 놓기 전에 마을 터의 칸만 다시 쓴다
   화면 좌표로 생각한다: u = x-y (오른쪽으로 32px), v = x+y (아래로 16px). at:[u,v] 는 광장 가운데(c)에서 떨어진 거리
   집 한 채: 기준 칸(ax,ay)에 그림, 둘레 칸은 막고, 문은 바로 앞 칸(ax,ay+1). 문 앞 여섯 칸은 언제나 비워 둔다 */
const VL38=LAND&&window.V38&&V38.village||null,VB38={};
function vlCell(u,v){const[cx,cy]=VL38.c;return[cx+(u+v)/2,cy+(v-u)/2]}
if(VL38){const[cx,cy]=VL38.c,[RU,RV]=VL38.r,m=LAND.m,F=LAND.F.map(r=>null),fg=(x,y,c)=>{(F[y]||(F[y]=LAND.F[y].split('')))[x]=c},Z=LAND.Z,vz=String.fromCharCode(97+WD.zones.indexOf('village')),
  hs=(x,y,s)=>{let n=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,2246822519))|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296},keep=new Set(),K=(x,y)=>y*LAND.w+x;
 // 터: 모서리가 둥근 네모(화면에서). 가장자리 바깥 네 칸은 풀밭
 for(let y=cy-40;y<=cy+40;y++)for(let x=cx-40;x<=cx+40;x++){const u=x-y-(cx-cy),v=x+y-(cx+cy),a=Math.abs(u)/RU,b=Math.abs(v)/RV,d=Math.pow(a**4+b**4,.25)+(hs(x>>1,y>>1,3)-.5)*.07;if(d>1.12)continue;
  const zr=Z[y];if(d<=1.06&&zr[x])Z[y]=zr.slice(0,x)+vz+zr.slice(x+1);const road=d>.95&&m[y][x]==4;m[y][x]=road||d<=.93?4:d<1.03&&hs(x,y,5)<.05?2:0;fg(x,y,d<=.93?'n':road?'p':'g')}
 for(const[u,v,q]of VL38.patch||[]){const[x0,y0]=vlCell(u,v).map(Math.round);for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x,y)<=q+(hs(x0+x,y0+y,9)-.5)*.8&&m[y0+y][x0+x]==4){fg(x0+x,y0+y,'g');m[y0+y][x0+x]=hs(x0+x,y0+y,7)<.18?2:0}}
 const pave=(x,y)=>{if(m[y]&&F[y]){fg(x,y,'P');keep.add(K(x,y))}},line=(p,q)=>{let[x,y]=p;for(let i=0;i<90&&(x!=q[0]||y!=q[1]);i++){pave(x,y);const dx=q[0]-x,dy=q[1]-y;if(Math.abs(dx)>=Math.abs(dy))x+=Math.sign(dx);else y+=Math.sign(dy);}pave(x,y)};
 // 광장: 한가운데에 마을을 상징하는 큰 석상(칸 51), 그 옆에 마을 이동용 새 석상(칸 9). 둘레를 돌로 깐다
 for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)if(Math.hypot(x,y)<=6.6)pave(cx+x,cy+y);for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)m[cy+y][cx+x]=22;m[cy][cx]=51;/* 막는 칸은 받침의 마름모(세 칸에 세 칸) */
 if(VL38.bird){const[x,y]=vlCell(...VL38.bird);for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)pave(x+a,y+b);m[y][x]=9;m[y-1][x]=m[y][x-1]=22}
 for(const k in VL38.b){const b=VL38.b[k],[ax,ay]=vlCell(...b.at);VB38[k]={...b,x:ax,y:ay,d:[ax,ay+1]};for(const[a,c]of[[-1,0],[-2,0],[-2,1],[-1,1],[-1,-1],[0,-1],[1,-1],[0,-2],[1,-2]])m[ay+c][ax+a]=22;m[ay][ax]=b.t;
  for(let c=1;c<=4;c++)for(let a=-1;a<=1;a++)if(m[ay+c][ax+a]!=22){m[ay+c][ax+a]=4;keep.add(K(ax+a,ay+c))}for(const[a,c]of[[1,0],[2,0],[2,1],[1,1],[2,2],[1,3],[-1,3]])keep.add(K(ax+a,ay+c));line([ax,ay+2],[cx+Math.sign(ax-cx)*4,cy+Math.sign(ay+2-cy)*4])}
 // 장식 [종류, u, v]. 길과 문 앞은 비켜 간다. 좌우로 하나씩 놓으려면 u 를 배열로
 for(const[t,us,v]of VL38.deco)for(const u of Array.isArray(us)?us:[us]){const[x,y]=vlCell(u,v);if(!Number.isInteger(x)||!m[y]||m[y][x]>4||keep.has(K(x,y)))continue;m[y][x]=t}
 for(const y in F)if(F[y])LAND.F[y]=F[y].join('');
 // 이름표와 자리들
 const V35=window.V35,B=V35.bld||{};for(const k of['chief','hospital','store','bank'])if(VB38[k]&&B[k]){B[k].at=[VB38[k].x,VB38[k].y];B[k].door=VB38[k].d}if(V35.home&&VB38.home){V35.home.at=[VB38.home.x,VB38.home.y];V35.home.door=VB38.home.d}
 for(const k in VL38.hubs){const h=WD.hubs[k],[u,v,n]=VL38.hubs[k],[x,y]=vlCell(u,v);if(h){h.x=x;h.y=y;h.n=n||h.n}}// 지도 그림은 tools/bake_map.js 가 실제 지형으로 만든다
 WD.start.x=cx+3;WD.start.y=cy+5;
 for(const k in VL38.npc)WD.npc[k]=vlSpot(VL38.npc[k]);
 WD.crit=(WD.crit||[]).map((p,i)=>{const u=p[0]-p[1]-(cx-cy),v=p[0]+p[1]-(cx+cy);if(Math.abs(u)>RU+4||Math.abs(v)>RV+4)return p;const q=VL38.crit[i%VL38.crit.length],[x,y]=vlCell(...q);return[x,y,...p.slice(2)]})}
// 사람 자리: [건물, dx, dy] 는 그 건물의 문에서, [u, v] 는 광장에서
function vlSpot(p){if(typeof p[0]=='string'){const b=VB38[p[0]];return[b.d[0]+p[1],b.d[1]+p[2]]}return vlCell(...p)}

// 지도 그림은 실제 지형을 줄여 그린 것을 쓴다 (V38.maps, tools/bake_map.js)
if(WD&&window.V38&&V38.maps)[['c2',1],['c3',2],['c4',3]].forEach(([k,i])=>{if(WD[k]&&V38.maps[i])WD[k].img=V38.maps[i]});
