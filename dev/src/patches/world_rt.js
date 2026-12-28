/* ---------- 대륙 (data/world.js) ----------
 확정된 대륙 그림(02_world_map)과 마을 시안(01_village_overview)에서 만든 큰 칸 지도 한 장(LAND)을 여러 지역이 함께 쓴다.
 - 지역(마을, 초원, 호숫가 …)은 MAPS 의 항목이고 모두 같은 칸 지도(m), 같은 사람 목록(npcs), 같은 굴 입구 목록(exits)을 가리킨다.
   걸어서 지역의 경계를 넘으면 S.map 만 바뀐다(화면 전환 없음). 그래서 S.map 을 보는 기존 코드(출현표, 부탁, 음악, 저장)가 그대로 돈다.
 - 좌표는 대륙 전체의 칸 좌표다. 그림의 점 (u,v) 와 칸 (gx,gy) 의 관계는 data/world.js 머리말과 g2p() 를 본다.
   그림을 화면 방향 그대로 놓았으므로 걸어 다니는 화면과 지도 그림의 모양이 같다.
 - 굴(붉은 산 동굴, 모래굴, 바람굴)은 예전처럼 따로 된 작은 지도이고 입구(LANDX)로 드나든다.
 - data/world.js 가 없으면 LAND 가 null 이고 예전 지도 네 장으로 돈다.
 지형 자료를 고치려면 game/src/world/make_world.py 를 고쳐 다시 만든다. 이 파일은 그 자료를 읽어 그리고 걷게 하는 쪽이다. */
const WD=(()=>{const w=window.WORLD;return w&&Array.isArray(w.T)&&Array.isArray(w.F)&&Array.isArray(w.Z)&&w.T.length==w.h&&Array.isArray(w.zones)&&w.start?w:null})();
const LAND=WD?(()=>{const dec=r=>r.replace(/(\D)(\d+)/g,(m,c,n)=>c.repeat(+n)),TC={'.':0,T:1,g:2,w:3,'=':4,H:5,c:6,F:7,J:8,M:9,S:10,h:11,m:12,p:13,W:14,O:15,o:16,l:17,K:18,D:4,x:22};
 return{m:WD.T.map(r=>[...dec(r)].map(c=>TC[c]??0)),F:WD.F.map(dec),Z:WD.Z.map(dec),w:WD.w,h:WD.h,K:WD.K,ox:WD.ox,oy:WD.oy,px:(WD.ox-WD.oy)*32,py:(WD.ox+WD.oy)*16}})():null;
const wpt=v=>Array.isArray(v)?v:[v.x,v.y];
// 칸마다 정해진 0~1 의 값 (s 를 바꾸면 다른 값). 예전부터 쓰던 hash() 는 양수 좌표에서 0~0.5 만 나와 대륙에서는 이것을 쓴다
const lh=(x,y,s)=>{let n=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s|0,2246822519))|0;n=Math.imul(n^n>>>13,1274126177);n^=n>>>16;return(n>>>0)/4294967296};
// 칸의 지역 이름과 바닥 종류. 지도 밖은 바다
const zkey=(x,y)=>{const r=LAND.Z[y];return r&&WD.zones[r.charCodeAt(x)-97]||null},lfl=(x,y)=>{const r=LAND.F[y];return r&&r[x]||'s'};
// 아직 들어갈 수 없는 지역의 칸인지 (촌장의 부탁을 그만큼 마쳐야 열린다)
const zlock=(x,y)=>{const M=MAPS[zkey(x,y)];return!!(M&&M.need&&S.q<M.need)},landLockAt=(x,y)=>{if(!LAND||!MAPS[S.map].land)return false;const t=LAND.m[y]?.[x];return(t===0||t===2||t===4)&&zlock(x,y)};
// 칸 → 지도 그림의 점
const g2p=(gx,gy)=>[32*((gx-LAND.ox)-(gy-LAND.oy))/LAND.K,16*((gx-LAND.ox)+(gy-LAND.oy))/LAND.K];
const LANDX=[],LNPC=[],LCRIT=[],DOORAT=new Map();
// 빈 땅을 가까운 곳에서 찾는다 (사람이 선 칸은 뺀다)
function landNear(x,y){for(let r=0;r<60;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const t=LAND.m[y+dy]?.[x+dx];if((t===0||t===4)&&!LNPC.some(n=>n.x==x+dx&&n.y==y+dy)&&!LANDX.some(e=>e.x==x+dx&&e.y==y+dy))return[x+dx,y+dy]}return wpt(WD.start)}
if(LAND){
 // 사람들: 마을 여덟 사람은 자리만 옮기고, 바닷가 마을에 세 사람을 더한다
 const N=WD.npc||{},st0=wpt(WD.start);
 for(const n of MAPS.village.npcs){const p=N[n.p.k]?wpt(N[n.p.k]):landNear(st0[0]+LNPC.length*2-7,st0[1]-3);n.x=p[0];n.y=p[1];LNPC.push(n)}
 const more=(k,n,p,f)=>{if(N[k]){const q=wpt(N[k]);LNPC.push({x:q[0],y:q[1],n,p,f})}};
 more('port_shop','해안 상인',{k:'shop',skin:'#d9a57c',fur:'#2f6f9a',spot:'#f7eeda',hair:'#3a2418'},shop);
 more('port_healer','해안 약초꾼',{k:'healer',skin:'#e8b58a',fur:'#3f9a8a',spot:'#f7eeda',hair:'#5a2e1a'},async()=>{await talk(['해안 약초꾼: 먼 길을 왔구나. 따뜻한 조개탕에 몸을 풀고 가렴.']);healAll();snd('heal');await talk(['나루와 동료들이 모두 기운을 되찾았다!']);save()});
 more('port_fisher','어부',{k:'hunter',skin:'#c98f66',fur:'#3f7fa8',spot:'#f7eeda',hair:'#2b1a10'},()=>talk(['어부: 여기는 해안 마을이야. 돌바람 마을에서 호숫가 길을 따라 걸어왔겠구나.','어부: 바닷가와 호숫가 물가에는 뿔 달린 짐승이 산다더라. 북쪽 다리를 건너면 안개 밀림이고.','어부: 다치면 저기 약초꾼에게 가 봐. 물건은 상인이 판단다.']));
 // 지역: 이름, 음악, 싸움 바닥, 짐승 무리. 초원과 밀림의 출현표는 예전 것을 그대로 쓴다
 const E=(t,lv,n,rows)=>({t,lv,n,rows}),G=['grass','dirt','sand','water'],ZC={
  village:{n:'돌바람 마을',bgm:'village',tx:['dirt','grass','sand','water'],dk:['o_tree_g','o_bush','o_boulder'],enc:0},
  grass:{n:'바람풀 초원',bgm:'grass',tx:G,dk:['o_tree_g','o_tree_v','o_bush','o_boulder'],herb:1},
  lake:{n:'물빛 호숫가',bgm:'grass',tx:G,dk:['o_tree_v','o_tree_c','o_bush','o_boulder'],herb:1,enc:E([['pond',5],['leaf',3],['brook',2],['swamp',2],['ppul',2]],[3,5],[1,3],['front','front','mixed'])},
  south:{n:'남쪽 곶',bgm:'grass',tx:G,dk:['o_tree_g','o_tree_p','o_bush','o_boulder'],herb:1,enc:E([['ppul',4],['sand',3],['leaf',3],['vine',2],['fang',1]],[3,5],[1,3],['front','front','mixed'])},
  coast:{n:'동쪽 해안',bgm:'grass',tx:['sand','grass','dirt','water'],dk:['o_tree_p','o_boulder','o_bush'],enc:E([['pond',4],['brook',3],['swamp',3],['sand',2]],[4,6],[2,3],['front','mixed'])},
  port:{n:'해안 마을',bgm:'village',tx:['sand','grass','dirt','water'],dk:['o_tree_p','o_bush','o_boulder'],enc:0},
  jungle:{n:'안개 밀림',bgm:'jungle',tx:['jungle','grass','dirt','water'],dk:['o_tree_n','o_tree_j','o_tree_p','o_fern','o_bush'],herb:1,need:2,msg:'안개 밀림은 위험하다. 먼저 촌장의 첫 부탁을 마치자.'},
  highland:{n:'북쪽 고원',bgm:'jungle',tx:G,dk:['o_crag','o_boulder','o_tree_c','o_bush'],enc:E([['fang',3],['dusk',3],['rock',3],['brook',2]],[6,8],[2,3],['front','mixed','back'])},
  volcano:{n:'붉은 산',bgm:'cave',tx:['stone','stone','cpath','lava'],dk:['o_crag','o_boulder'],enc:E([['ember',4],['coal',4],['rock',3],['dusk',1]],[6,8],[2,3],['front','mixed','back'])},
  dry:{n:'마른 들',bgm:'grass',tx:['sand','dirt','sand','water'],dk:['o_tree_v','o_boulder','o_crag'],enc:E([['sand',4],['fang',2],['coal',2],['rock',2],['dusk',1]],[5,7],[2,3],['front','mixed'])}};
 for(const k of WD.zones){const c=ZC[k]||{n:k,bgm:'grass',tx:G,dk:['o_bush','o_boulder'],enc:0},o=MAPS[k]||(MAPS[k]={});Object.assign(o,{gr:'#8fc04e',gr2:'#cdb676',mix:.7,pc:'#dcc48c'},c,{m:LAND.m,land:1,exits:LANDX,npcs:LNPC,crit:LCRIT});if(WD.names&&WD.names[k])o.n=WD.names[k];delete o.mixAt;if(c.enc===0)delete o.enc}
 // 굴 입구: 대륙의 한 칸을 밟으면 굴 안으로, 굴에서 나오면 입구 옆 칸(out)으로
 const D=WD.doors||{},door=(id,to,tx,ty,o)=>{const d=D[id];if(!d)return null;LANDX.push({x:d.x,y:d.y,to,tx,ty,...o});DOORAT.set(d.y*LAND.w+d.x,id);return d.out||landNear(d.x,d.y+1)},CV={gr:'#5e5753',gr2:'#6d6560',mix:1.5,pc:'#857a72',tx:['stone','stone','cpath','lava'],cave:1,bgm:'cave',npcs:[]};
 let o=door('volcave','cave',1,7,{need:3,msg:'동굴에서 뜨거운 바람이 불어온다. 촌장의 허락 없이는 들어갈 수 없다.'});if(o){MAPS.cave.exits=[{x:0,y:7,to:'volcano',tx:o[0],ty:o[1]}];MAPS.cave.bgm='cave'}
 if(o=door('drycave','sandcave',1,6))MAPS.sandcave={n:'모래굴',m:gen(20,13,31,{grass:0,water:0,wall:.1,path:[[0,6],[6,6],[6,3],[13,3],[13,9],[18,9]]}),...CV,exits:[{x:0,y:6,to:'dry',tx:o[0],ty:o[1]}],enc:E([['rock',4],['sand',3],['coal',3],['dusk',2]],[6,8],[2,3],['front','mixed','back'])};
 if(D.windcave_w&&D.windcave_e){const a=door('windcave_w','windcave',1,6),b=door('windcave_e','windcave',24,8);
  MAPS.windcave={n:'바람굴',m:gen(26,12,43,{grass:0,water:0,wall:.1,path:[[0,6],[8,6],[8,3],[17,3],[17,8],[25,8]]}),...CV,exits:[{x:0,y:6,to:'highland',tx:a[0],ty:a[1]},{x:25,y:8,to:'highland',tx:b[0],ty:b[1]}],enc:E([['rock',4],['dusk',3],['fang',2],['coal',2]],[6,8],[2,3],['front','mixed','back'])}}
 (WD.crit||[]).forEach((p,i)=>LCRIT.push([['vine','leaf','pond','ppul','fang'][i%5],p[0],p[1],i%5]));
 if(window.RES&&window.RES.textures&&!window.RES.textures.world)window.RES.textures.world=WD.img||'assets/maps/world.jpg'}
// 지도 창에 적는 지역 목록과 갈 수 있는지
const LWAY=()=>Object.keys(MAPS).filter(k=>MAPS[k].land||MAPS[k].cave).map(k=>{const M=MAPS[k],t=TOUGH[k];return[k,M.enc?`짐승 Lv${M.enc.lv[0]}~${M.enc.lv[1]+(t?t.max:0)}`:'쉬고 물건을 살 수 있다']});
const lopen=()=>{const o={};for(const k in MAPS){const M=MAPS[k],e=LANDX.find(e=>e.to==k);o[k]=!(M.need&&S.q<M.need)&&!(e&&e.need&&S.q<e.need)}return o};
// 걸어서 닿을 수 있는 땅 (시작 자리와 굴 출구에서 퍼져 나간다). 향긋풀 자리와 길잡이 점을 고를 때 쓴다
let LREACH=null,ZCELL=null;
function landReach(){if(LREACH)return LREACH;const w=LAND.w,h=LAND.h,R=LREACH=new Uint8Array(w*h),q=[],ok=(x,y)=>{const t=LAND.m[y]?.[x];return t===0||t===2||t===4},put=(x,y)=>{if(x>=0&&y>=0&&x<w&&y<h&&!R[y*w+x]&&ok(x,y)){R[y*w+x]=1;q.push(x,y)}};
 put(...wpt(WD.start));for(const k in MAPS)if(!MAPS[k].land)for(const e of MAPS[k].exits)if(MAPS[e.to]&&MAPS[e.to].land)put(e.tx,e.ty);
 for(let i=0;i<q.length;i+=2){const x=q[i],y=q[i+1];put(x+1,y);put(x-1,y);put(x,y+1);put(x,y-1)}return R}
function zcells(k){if(!ZCELL){ZCELL={};const R=landReach();for(let y=0;y<LAND.h;y++)for(let x=0;x<LAND.w;x++){const t=LAND.m[y][x];if((t!==0&&t!==2)||!R[y*LAND.w+x])continue;const z=zkey(x,y);if(z)(ZCELL[z]||(ZCELL[z]=[])).push(x,y)}}return ZCELL[k]||[]}
// 그 지역의 대표 자리: 마을 광장에서 걸어가 처음 닿는 그 지역의 땅 (둘레 두 칸이 모두 그 지역이어야 한다). 길잡이 화살표, 예전 저장 옮기기, 향긋풀 자리의 기준이다.
// 마을은 광장, 걸어서 못 닿는 지역은 그 지역의 거점
let ZPT=null;
function zonePt(k){if(!ZPT){ZPT={};const w=LAND.w,h=LAND.h,seen=new Uint8Array(w*h),s=wpt(WD.start),q=[s[0],s[1]],ok=(x,y)=>{const t=LAND.m[y]?.[x];return t===0||t===2||t===4},deep=(x,y,z)=>{for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const zz=zkey(x+a,y+b);if(zz&&zz!=z)return false}return true};
  seen[s[1]*w+s[0]]=1;ZPT.village={x:s[0],y:s[1]};let i=0;const run=()=>{for(;i<q.length;i+=2){const x=q[i],y=q[i+1],z=zkey(x,y);if(z&&!ZPT[z]&&LAND.m[y][x]!==4&&deep(x,y,z))ZPT[z]={x,y};for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(nx>=0&&ny>=0&&nx<w&&ny<h&&!seen[ny*w+nx]&&ok(nx,ny)){seen[ny*w+nx]=1;q.push(nx,ny)}}}};
  run();for(const id in MAPS)if(!MAPS[id].land)for(const e of MAPS[id].exits)if(MAPS[e.to]&&MAPS[e.to].land&&!seen[e.ty*w+e.tx]){seen[e.ty*w+e.tx]=1;q.push(e.tx,e.ty);run()} // 굴을 지나야 닿는 땅
  for(const z of WD.zones)if(!ZPT[z]){const H=Object.values(WD.hubs||{}).find(hb=>zkey(hb.x,hb.y)==z),C=zcells(z);ZPT[z]=H?{x:H.x,y:H.y}:C.length?{x:C[0],y:C[1]}:{x:s[0],y:s[1]}}}
 return ZPT[k]||ZPT.village}
// 향긋풀: 풀이 나는 지역마다 여섯 자리. 대표 자리에서 너무 멀지 않고 서로 떨어진 곳
function landSpots(k){const o=[],C=zcells(k),n=C.length/2;if(!MAPS[k].herb||!n)return o;const a=zonePt(k),r=rng(77+k.length*13+k.charCodeAt(0));
 for(let i=0;i<6000&&o.length<6;i++){const q=Math.floor(r()*n),x=C[q*2],y=C[q*2+1];if(Math.hypot(x-a.x,y-a.y)>36||Math.hypot(x-a.x,y-a.y)<4||o.some(p=>Math.hypot(p[0]-x,p[1]-y)<7))continue;
  if([[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>{const t=LAND.m[y+dy]?.[x+dx];return t===0||t===2||t===4}).length<3)continue;o.push([x,y])}return o}
// 지역 경계를 넘으면 S.map 을 바꾼다. 경계가 들쭉날쭉해도 깜빡이지 않게 새 지역에 두 걸음 이어서 있어야 바꾼다. 거점 가까이 가면 지도에 적는다
let LZP=null;
function landArrive(){const k=zkey(S.x,S.y);if(k&&k!=S.map&&MAPS[k]){if(LZP==k){LZP=null;S.map=k;const M=MAPS[k];toast(M.n+(M.enc?` · 짐승 Lv${M.enc.lv[0]}~${M.enc.lv[1]}`:' · 쉬어 갈 수 있다'),2400);idle();save()}else LZP=k}else LZP=null;
 for(const id in WD.hubs){const h=WD.hubs[id];if(!S.seen[id]&&Math.max(Math.abs(h.x-S.x),Math.abs(h.y-S.y))<=8){S.seen[id]=1;if(h.n)toast(`${h.n}에 닿았다. 지도에 적어 두었다.`,2400);save()}}}
// 예전 저장을 대륙 좌표로 옮긴다. S.wv 는 대륙 좌표로 저장했다는 표시
function landFix(){if(!LAND){if(S.wv){delete S.wv;if(!MAPS[S.map]||S.map!='cave'){S.map='village';S.x=S.fx=10;S.y=S.fy=8}}return}
 if(!S.seen||typeof S.seen!='object'||Array.isArray(S.seen))S.seen={};
 if(S.wv!==1){let p=null;const at=k=>{const q=zonePt(k);return[q.x,q.y]};
  if(!S.intro||S.map=='village'||!MAPS[S.map]){S.map='village';p=wpt(WD.start)}else if(S.map=='grass')p=at('grass');else if(S.map=='jungle'){if(S.q<2)S.map='grass';p=at(S.map)}
  if(p){S.x=S.fx=p[0];S.y=S.fy=p[1]}S.wv=1}
 if(MAPS[S.map].land){const k=zkey(S.x,S.y);if(k&&MAPS[k]&&!(MAPS[k].need&&S.q<MAPS[k].need))S.map=k}
 for(const id in WD.hubs){const h=WD.hubs[id];if(Math.max(Math.abs(h.x-WD.start[0]),Math.abs(h.y-WD.start[1]))<16)S.seen[id]=1}}
// 싸움에 지면 깨어나는 자리: 마을 약초꾼 옆
function landHeal(){const n=LNPC.find(q=>q.n=='약초꾼');return n?landNear(n.x,n.y):wpt(WD.start)}
// 다음에 갈 곳 (노란 화살표)
function landGuide(){const M=MAPS[S.map],home=S.q==0||(S.q==1&&S.pets.length)||(S.q==2&&S.kills>=6)||(S.q==3&&S.boss);if(S.q>=4)return null;
 if(!M.land){if(S.map=='cave'&&S.q==3&&!S.boss)return M.npcs[0];return M.exits[0]||null}
 if(home)return LNPC.find(p=>p.n=='촌장')||null;if(S.q==1)return S.map=='grass'?null:zonePt('grass');if(S.q==2)return S.map=='jungle'?null:zonePt('jungle');return LANDX.find(e=>e.to=='cave')||null}

/* ----- 바닥: 화면의 1/9쯤 되는 조각으로 나눠 필요할 때 굽는다 (대륙 전체를 한 장으로 구우면 휴대폰이 못 버틴다).
 한 프레임에 한 조각만 구워 걷는 동안 끊기지 않게 한다 ----- */
const LCW=256,LCH=128,LQ=1.5,LOV=2,LMAX=64,LCHUNK=new Map();let LTICK=0,LTV=-1,LPAT={},LSCR=null,LBLOB=null;
function tintIm(im,col,a){const c=document.createElement('canvas');c.width=im.width||64;c.height=im.height||64;const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return c}
// 바닥 무늬. 바다, 마른 땅, 화산 땅, 바위는 있는 무늬에 색을 입혀 쓴다
function landPat(z,k){if(LPAT[k])return LPAT[k];const im=k=='sea'?tintIm(IM.water,'#1668c8',.4):k=='dry'?tintIm(IM.sand,'#c8962c',.36):k=='volc'?tintIm(IM.stone,'#8a3f22',.46):k=='rock'?tintIm(IM.stone,'#b9b4a8',.38):k=='pave'?(IM.pave||IM.cpath):k=='plaza'?IM.sand:IM[k],p=z.createPattern(im,'repeat');p.setTransform(new DOMMatrix().scale(1/44));return LPAT[k]=p}
// 아래에서 위로 덮는 차례: [바닥 종류, 무늬, 번지는 정도]
const LLAY=[['b','sand',1.2],['g','grass',1.05],['j','jungle',1.05],['d','dry',1.05],['v','volc',1.05],['r','rock',1.05],['p','dirt',.95],['n','plaza',1],['P','pave',.92]];
function landChunk(ci,cj){const W0=Math.round((LCW+LOV)*LQ),H0=Math.round((LCH+LOV)*LQ),c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d'),X0=ci*LCW,Y0=cj*LCH;
 if(!LSCR){LSCR=document.createElement('canvas');LSCR.width=W0;LSCR.height=H0;LBLOB=document.createElement('canvas');LBLOB.width=LBLOB.height=48;const q=LBLOB.getContext('2d'),gr=q.createRadialGradient(24,24,0,24,24,24);gr.addColorStop(0,'#000');gr.addColorStop(.6,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,48,48)}const z=LSCR.getContext('2d');
 const TX=(wx,wy)=>(wx/32+wy/16)/2,TY=(wx,wy)=>(wy/16-wx/32)/2,a0=Math.floor(TX(X0,Y0))-4,a1=Math.ceil(TX(X0+LCW,Y0+LCH))+4,b0=Math.floor(TY(X0+LCW,Y0))-4,b1=Math.ceil(TY(X0,Y0+LCH))+4,
  tr=q=>q.setTransform(32*LQ,16*LQ,-32*LQ,16*LQ,-X0*LQ,-Y0*LQ),full=q=>q.fillRect(a0-1,b0-1,a1-a0+3,b1-b0+3);
 // 조각에 걸치는 칸을 바닥 종류별로 모은다
 const by={},land=[];for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const wx=(i-j)*32-X0,wy=(i+j)*16-Y0;if(wx<-150||wx>LCW+150||wy<-90||wy>LCH+90)continue;const f=lfl(i,j);(by[f]||(by[f]=[])).push(i,j);if(f!='s')land.push(i,j)}
 if(by.s){tr(x);x.fillStyle=landPat(x,'sea');full(x)}
 const layer=(C,soft,hard,paint,al)=>{z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-over';z.clearRect(0,0,W0,H0);tr(z);
  for(let n=0;n<C.length;n+=2){const i=C[n],j=C[n+1];if(hard!=null){z.fillStyle='#000';z.fillRect(i-.5-hard,j-.5-hard,1+2*hard,1+2*hard)}
   if(soft){const jx=i+(lh(i,j,1)-.5)*.3,jy=j+(lh(i,j,2)-.5)*.3;z.drawImage(LBLOB,jx-soft,jy-soft,2*soft,2*soft)}}
  z.globalCompositeOperation='source-in';z.fillStyle=paint;full(z);x.setTransform(1,0,0,1,0,0);x.globalAlpha=al||1;x.drawImage(LSCR,0,0);x.globalAlpha=1};
 if(by.s&&land.length)layer(land,2.6,null,'#9be4ee',.6); // 바닷가의 얕은 물빛
 for(const[f,k,soft]of LLAY)if(by[f])layer(by[f],soft,.03,landPat(z,k));
 if(by.w){layer(by.w,1.2,null,'rgb(60,40,20)',.45);layer(by.w,.8,0,landPat(z,'water'))}
 if(by.l){layer(by.l,1.2,null,'rgb(40,18,8)',.6);layer(by.l,.8,0,landPat(z,'lava'))}
 if(by.B){layer(by.B,0,.03,'#a87a45');tr(x);const C=by.B;for(let n=0;n<C.length;n+=2){const i=C[n],j=C[n+1];x.fillStyle='rgba(60,36,18,.5)';for(let q=0;q<4;q++)x.fillRect(i-.5+q*.25,j-.5,.035,1);x.fillStyle='rgba(255,236,190,.22)';x.fillRect(i-.5,j-.5,1,.06)}}
 return c}
// 아직 굽지 못한 조각 자리에 지도 그림을 늘려 깐다 (잠깐 흐리게 보였다가 곧 바뀐다)
function landRough(i,j){const im=IM.world;if(!im||!im.width)return;const s=im.width/WD.pic[0],K=LAND.K;g.drawImage(im,(i*LCW-LAND.px)/K*s,(j*LCH-LAND.py)/K*s,LCW/K*s,LCH/K*s,i*LCW,j*LCH,LCW,LCH)}
function landFloor(VW,VH){if(LTV!=TEXV){LTV=TEXV;LCHUNK.clear();LPAT={}}
 const l=-cam.x,t=-cam.y,i0=Math.floor(l/LCW),i1=Math.floor((l+VW)/LCW),j0=Math.floor(t/LCH),j1=Math.floor((t+VH)/LCH),cap=LCHUNK.size<2?99:1;let made=0;LTICK++;
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=i+','+j;let e=LCHUNK.get(k);if(!e&&made<cap){e={c:landChunk(i,j),t:0};LCHUNK.set(k,e);made++}if(e){e.t=LTICK;g.drawImage(e.c,i*LCW,j*LCH,LCW+LOV,LCH+LOV)}else landRough(i,j)}
 // 한가한 틈에 화면 둘레의 조각을 하나씩 미리 구워 둔다
 if(!made)out:for(let j=j0-1;j<=j1+1;j++)for(let i=i0-1;i<=i1+1;i++){const k=i+','+j,e=LCHUNK.get(k);if(e)e.t=Math.max(e.t,LTICK-1);else{LCHUNK.set(k,{c:landChunk(i,j),t:LTICK-1});break out}}
 while(LCHUNK.size>LMAX){let bk=null,bt=1e18;for(const[k,e]of LCHUNK)if(e.t<bt){bt=e.t;bk=k}LCHUNK.delete(bk)}}
// 화면에 걸치는 칸의 범위 [x0,x1,y0,y1]
function landRange(VW,VH){const l=-cam.x-130,r=VW-cam.x+130,t=-cam.y-40,b=VH-cam.y+190,X=(wx,wy)=>(wx/32+wy/16)/2,Y=(wx,wy)=>(wy/16-wx/32)/2;return[Math.floor(X(l,t))-1,Math.ceil(X(r,b))+2,Math.floor(Y(r,t))-1,Math.ceil(Y(l,b))+2]}

/* ----- 칸마다 놓는 것: 나무와 바위, 절벽, 건물, 밟고 지나가는 꾸밈 ----- */
// 막힌 칸(나무, 바위)의 그림을 바닥 종류에 맞춰 고른다
function lkind(x,y){const f=lfl(x,y),r=lh(x,y,3),z=zkey(x,y);
 if(f=='j')return r<.3?'o_tree_n':r<.5?'o_tree_j':r<.64?'o_tree_p':r<.74?'o_tree_c':r<.9?'o_fern':'o_bush';
 if(f=='d')return r<.34?'o_tree_v':r<.62?'o_boulder':r<.84?'o_crag':'o_bush';
 if(f=='v'||f=='l')return r<.55?'o_crag':'o_boulder';
 if(f=='r')return r<.5?'o_crag':r<.85?'o_boulder':'o_bush';
 if(f=='b')return r<.45?'o_tree_p':r<.8?'o_boulder':'o_bush';
 if(f=='n'||f=='P'||f=='p')return r<.5?'o_boulder':'o_bush';
 if(z=='village'||z=='port')return r<.62?'o_tree_g':r<.84?'o_bush':'o_boulder';
 return r<.3?'o_tree_g':r<.5?'o_tree_v':r<.62?'o_tree_c':r<.72?'o_tree_p':r<.88?'o_bush':r<.95?'o_boulder':'o_crag'}
// 건물과 세간: 칸 번호 → 그림 이름, 크기 배율. 큰 돌집(18)은 돌집 그림을 크게 그린다
const OBJK={5:'o_house',7:'o_fence',8:'o_jar',9:'o_statue',10:'o_stall',11:'o_house_hide',12:'o_tent_market',13:'o_pot_flower',14:'o_well',15:'o_totem',16:'o_torch',17:'o_wall_low',18:'o_house'},
 OBJS={5:1.1,7:.8,8:.72,9:1.05,10:.9,11:1,12:1,13:.8,14:.9,15:.9,16:.85,17:.8,18:1.55};
const lwalk=(x,y)=>{const t=LAND.m[y]?.[x];return t===0||t===2||t===4};
function objL(c,M,t,x,y,cx,cy,sc){
 if(t==1){const n=B?M.dk[Math.floor(lh(x,y,4)*M.dk.length)]:lkind(x,y);A(c,n,cx,cy,sc*(.7+lh(x,y,5)*.2));return}
 if(t==6){const n=lh(x,y,6)<.4?'o_crag':'o_boulder';A(c,n,cx,cy,sc*(n=='o_crag'?.8+lh(x,y,5)*.22:1.05+lh(x,y,5)*.45),n=='o_boulder'&&lh(x,y,7)>.5);return}
 if(t==7||t==17){const m=LAND.m,ax=m[y]?.[x-1]==t||m[y]?.[x+1]==t,ay=m[y-1]?.[x]==t||m[y+1]?.[x]==t;A(c,OBJK[t],cx,cy,sc*OBJS[t],ay&&!ax);return}
 const n=OBJK[t];if(n)A(c,n,cx,cy,sc*OBJS[t])}
// 굴 입구 (전용 그림이 오기 전의 임시 모양)
function caveMouth(cx,cy){g.fillStyle='rgba(0,0,0,.3)';el(g,cx,cy+3,30,12);g.fillStyle='#6b635a';g.beginPath();g.moveTo(cx-27,cy+5);g.quadraticCurveTo(cx-30,cy-46,cx,cy-52);g.quadraticCurveTo(cx+30,cy-46,cx+27,cy+5);g.fill();g.fillStyle='#8f867a';g.beginPath();g.moveTo(cx-27,cy+5);g.quadraticCurveTo(cx-30,cy-46,cx,cy-52);g.quadraticCurveTo(cx-18,cy-40,cx-17,cy+5);g.fill();
 g.fillStyle='#140c0a';g.beginPath();g.moveTo(cx-17,cy+5);g.quadraticCurveTo(cx-19,cy-34,cx,cy-39);g.quadraticCurveTo(cx+19,cy-34,cx+17,cy+5);g.fill()}
// 한 칸을 그릴 목록(L)에 넣는다. 물결은 바로 그린다
function landTile(L,M,x,y,cx,cy,tm){const t=LAND.m[y]?.[x]??3;
 if(t==3){if(!reduce){const lv=lfl(x,y)=='l';if(lv||lh(x,y,8)<.4){g.fillStyle=lv?'rgba(255,220,90,.55)':'rgba(255,255,255,.4)';const w=Math.sin(tm/600+x*2+y)*4;g.fillRect(cx-12+w,cy-4,9,1.5);g.fillRect(cx+2-w,cy+4,8,1.5)}}return}
 if(t==22)return;
 if(t==2){if(lh(x,y,9)<.42)L.push({d:x+y,f:()=>A(g,lh(x,y,10)<.3?'o_grass_tall':'o_tuft',cx+(lh(x,y,12)-.5)*20,cy+(lh(x,y,13)-.5)*8,1.1,lh(x,y,14)>.5)});return}
 if(t==0||t==4){if(DOORAT.has(y*LAND.w+x)){L.push({d:x+y-.4,f:()=>caveMouth(cx,cy)});return}if(t==4)return;
  const f=lfl(x,y),h=lh(x,y,11),n=f=='g'?(h<.03?'o_flower':h<.045?'o_rock_small':h<.06?'o_grass_tall':null):f=='j'?(h<.05?'o_grass_tall':h<.07?'o_flower':null):f=='d'||f=='v'||f=='r'?(h<.06?'o_rock_small':null):f=='b'?(h<.03?'o_rock_small':null):null;
  if(n)L.push({d:x+y-.3,f:()=>A(g,n,cx+(lh(x,y,12)-.5)*22,cy+(lh(x,y,13)-.5)*9,1,lh(x,y,14)>.5)});return}
 // 절벽 안쪽은 드문드문, 걸을 수 있는 땅과 맞닿은 곳은 빠짐없이 그려 막힌 곳이 보이게 한다
 if(t==6&&!(lwalk(x+1,y)||lwalk(x-1,y)||lwalk(x,y+1)||lwalk(x,y-1)||lh(x,y,15)<.3))return;
 const jit=t==1||t==6,jx=jit?(lh(x,y,16)-.5)*22:0,jy=jit?(lh(x,y,17)-.5)*10:0;L.push({d:x+y,f:()=>objL(g,M,t,x,y,cx+jx,cy+jy,1.3)})}

/* ----- 작은 지도와 지도 창: 확정된 대륙 그림 위에 지금 자리, 사람, 굴 입구, 가 본 거점을 따로 그린다 ----- */
const landIm=()=>{const im=IM.world;return im&&im.width>64?im:null};
function landMini(tm){const c=$('mini'),bl=reduce||tm%600<400?1:0,key=['L',S.x,S.y,bl,S.nomap?1:0,S.q,TEXV].join();if(key==miniKey)return;miniKey=key;c.hidden=!!S.nomap;if(S.nomap)return;
 const w=132,h=88;if(c.width!=w||c.height!=h){c.width=w;c.height=h}const x=c.getContext('2d'),[pu,pv]=g2p(S.x,S.y),RW=96,RH=RW*h/w,q=w/(2*RW),im=landIm();
 x.fillStyle='#2f7fcf';x.fillRect(0,0,w,h);if(im){const s=im.width/WD.pic[0];x.imageSmoothingEnabled=true;x.drawImage(im,(pu-RW)*s,(pv-RH)*s,2*RW*s,2*RH*s,0,0,w,h)}
 const dot=(gx,gy,col,r)=>{const[u,v]=g2p(gx,gy),X=(u-pu+RW)*q,Y=(v-pv+RH)*q;if(X<0||Y<0||X>w||Y>h)return;x.fillStyle='#24160d';x.fillRect(Math.round(X-r/2)-1,Math.round(Y-r/2)-1,r+2,r+2);x.fillStyle=col;x.fillRect(Math.round(X-r/2),Math.round(Y-r/2),r,r)};
 for(const n of LNPC)dot(n.x,n.y,'#ffe066',3);for(const e of LANDX)dot(e.x,e.y,'#6fe6ff',4);
 if(bl){x.fillStyle='#fff';x.fillRect(w/2-4,h/2-4,8,8);x.fillStyle='#e2452c';x.fillRect(w/2-3,h/2-3,6,6)}}
// 그림 위에 글과 점을 찍는 도구
function landPen(x,w){return{lab(X,Y,t,col='#fff',sz=20){x.font=sz+'px '+FONT;x.textAlign='center';const m=x.measureText(t).width/2+4,U=Math.max(m,Math.min(w-m,X));x.lineWidth=5;x.strokeStyle='rgba(30,16,8,.9)';x.strokeText(t,U,Y);x.fillStyle=col;x.fillText(t,U,Y)},dot(X,Y,col,r){x.fillStyle=col;x.strokeStyle='#24160d';x.lineWidth=2;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.stroke()}}}
// 세계 지도: 대륙 그림 전체 (비율 그대로)
function landWorld(c){const PW=WD.pic[0],PH=WD.pic[1],w=836,h=Math.round(w*PH/PW),x=c.getContext('2d'),q=w/PW,im=landIm(),M=MAPS[S.map];c.width=w;c.height=h;x.fillStyle='#2f7fcf';x.fillRect(0,0,w,h);if(im)x.drawImage(im,0,0,w,h);
 const{lab,dot}=landPen(x,w),at=(gx,gy)=>{const[u,v]=g2p(gx,gy);return[u*q,v*q]};
 for(const id in WD.hubs){const hb=WD.hubs[id],[X,Y]=at(hb.x,hb.y),seen=S.seen&&S.seen[id];const small=/^gate_|^cross$|^dock$/.test(id)||!!WD.doors[id];if(WD.doors[id])continue;dot(X,Y,seen?'#ffe066':'rgba(255,255,255,.6)',small?4:seen?7:5);if(!small)lab(X,Y-12,seen?hb.n:'?',seen?'#fff':'#efe6d2',seen?19:17)}
 for(const e of LANDX){const[X,Y]=at(e.x,e.y),ok=!(e.need&&S.q<e.need);dot(X,Y,ok?'#6fe6ff':'#8a8f96',7);if(S.seen&&S.seen['d_'+e.to])lab(X,Y+27,MAPS[e.to].n,'#c8f4ff',17)}
 let px=S.x,py=S.y;if(!M.land){const e=LANDX.find(e=>e.to==S.map);if(e){px=e.x;py=e.y}}const[X,Y]=at(px,py);dot(X,Y,'#fff',10);dot(X,Y,'#e2452c',7);lab(X,Y-16,'나','#ffe066',22);
 c.setAttribute('role','img');c.setAttribute('aria-label',`대륙 지도. 지금 있는 곳은 ${M.n}.`)}
// 이 지역 지도: 지금 자리 둘레를 크게
function landArea(c){const M=MAPS[S.map],w=660,h=450,x=c.getContext('2d'),[pu,pv]=g2p(S.x,S.y),RW=200,RH=RW*h/w,q=w/(2*RW),im=landIm();c.width=w;c.height=h;x.fillStyle='#2f7fcf';x.fillRect(0,0,w,h);if(im){const s=im.width/WD.pic[0];x.drawImage(im,(pu-RW)*s,(pv-RH)*s,2*RW*s,2*RH*s,0,0,w,h)}
 const{lab,dot}=landPen(x,w),at=(gx,gy)=>{const[u,v]=g2p(gx,gy);return[(u-pu+RW)*q,(v-pv+RH)*q]},inb=(X,Y)=>X>-20&&Y>-20&&X<w+20&&Y<h+20;
 for(const id in WD.hubs){const hb=WD.hubs[id],[X,Y]=at(hb.x,hb.y);if(inb(X,Y)&&S.seen&&S.seen[id]){dot(X,Y,'#fff3c2',6);lab(X,Y-12,hb.n,'#fff',19)}}
 spots(S.map).forEach((p,i)=>{if(grown(S.map,i)){const[X,Y]=at(p[0],p[1]);if(inb(X,Y))dot(X,Y,'#ff9ed2',6)}});
 for(const e of LANDX){const[X,Y]=at(e.x,e.y);if(inb(X,Y)){dot(X,Y,'#6fe6ff',8);lab(X,Y+28,MAPS[e.to].n,'#c8f4ff',19)}}
 for(const n of LNPC){const[X,Y]=at(n.x,n.y);if(inb(X,Y)){dot(X,Y,'#ffe066',7);lab(X,Y-12,n.n,'#fff',18)}}
 dot(w/2,h/2,'#fff',10);dot(w/2,h/2,'#e2452c',7);lab(w/2,h/2+30,'나','#ffe066',22);
 c.setAttribute('role','img');c.setAttribute('aria-label',`${M.n} 둘레 지도. 지금 동 ${S.x} 남 ${S.y}`)}
