/* ---------- 넓힌 돌바람 마을: 광장, 시장 거리, 펫 목장, 수련장 (2027-01-02, 할 일 0-64) ----------
   마을의 가운데와 집, 사람, 문의 자리는 그대로 두고 둘레로 넓힌다. 사람과 문을 다 놓고 땅을 넓힌(v38_wide.js) 다음에 마을 둘레의 칸만 다시 쓴다
   자리는 모두 대륙의 칸이다(가운데 104,162). 물건 하나는 a×b 칸을 막고, 벼랑처럼 세로로 잘라 저마다의 깊이로 그린다(w5Cut)
   TN64.put(그림, x, y, a, b, {W 너비, dy 아래로, fl 좌우 뒤집기}) 로 놓는다. 사람, 문, 문 앞, 길을 막게 되는 것은 놓지 않고 TN64.no 에 적는다
   그림은 dev/tools/art_v45/town.py 가 넣는다 */
const TN64={on:false,at:new Map,no:[],n:0,hid:new Set};
for(const[k,h,n]of[['mk_stall',85,'노점'],['mk_shelf',100,'선반'],['mk_shade',100,'그늘막'],['mk_pole',96,'걸이대'],['mk_pile',62,'장작과 항아리'],['mk_fire',66,'모닥불'],['mk_spring',60,'샘'],['mk_wall_l',88,'돌담'],['mk_wall_r',88,'돌담'],['rn_fence_l',120,'울타리'],['rn_fence_r',120,'울타리'],['rn_gate',124,'목장 문'],['rn_shed',146,'헛간'],['rn_trough',70,'여물통'],['rn_tub',76,'물통'],['rn_hay',76,'건초'],['rn_dock',160,'나루'],['rn_boat',104,'배'],['tr_ball',80,'돌공'],['tr_tower',86,'돌탑'],['tr_dummy',96,'허수아비'],['tr_logs',66,'통나무'],['tr_rack',88,'무기 걸이'],['tr_bench',56,'긴 의자'],['tr_drum',80,'북']]){const o='o_'+k;AT[o]=AT.o_boulder;OBJN[o]=n;REFH[o]=h}
if(WIDE.on&&VL38){const[CX,CY]=VL38.c,m=LAND.m,F=LAND.F.slice(0,256).map(r=>r.split('')),Z=LAND.Z.slice(0,256).map(r=>r.split('')),ZK=k=>String.fromCharCode(97+WD.zones.indexOf(k)),vz=ZK('village'),gz=ZK('grass'),K=(x,y)=>y*256+x;
 // 막으면 안 되는 칸: 사람의 둘레, 문과 문 앞
 const keep=new Set,kp=(x,y,r)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)keep.add(K(x+a,y+b))};for(const n of LNPC)if(n.y<256)kp(n.x,n.y,1);for(const e of LANDX)if(e.y<256)kp(e.x,e.y,2);for(const k in VB38){const[x,y]=VB38[k].d;for(let c=0;c<=4;c++)for(let a=-1;a<=1;a++)keep.add(K(x+a,y+c))}
 // ----- 터 ----- 가운데는 모서리가 둥근 네모, 바깥의 세 구역은 네모 칸. 풀밭이던 칸만 마을이 된다(마른 들과 붉은 산, 호수는 그대로)
 const LOB=[[66,92,169,189],[113,146,131,148],[124,147,145,159]],[RU,RV]=[41,38],shape=(x,y)=>{const u=x-y-(CX-CY),v=x+y-(CX+CY);let d=Math.pow((Math.abs(u)/RU)**4+(Math.abs(v)/RV)**4,.25);for(const[a,b,c,e]of LOB){const p=Math.abs(x-(a+b)/2)/((b-a)/2+1),q=Math.abs(y-(c+e)/2)/((e-c)/2+1);d=Math.min(d,Math.pow(p**5+q**5,.2))}return d+(w5B(x,y)-.5)*.16};
 for(let y=CY-46;y<=CY+46;y++)for(let x=CX-50;x<=CX+50;x++){const z=Z[y]?.[x],d=shape(x,y);if(z==vz&&'nPVg'.includes(F[y][x]))F[y][x]='V';if(z!=vz&&z!=gz||d>1.03)continue;if(m[y][x]===3)continue;const t=m[y][x];Z[y][x]=vz;if(t===6)continue;const g=F[y][x];if(g=='p')continue;
  if(d<.93||t===4){if(t===1&&!WIDE.old1?.(x,y)){if(d<.9)m[y][x]=4}else if(t===0||t===2)m[y][x]=d<.93?4:t;F[y][x]=d<.9+(w5B(x+40,y)-.5)*.2?'V':'A'}}
 for(const[u,v,q]of VL38.patch||[]){const[x0,y0]=vlCell(u,v).map(Math.round);for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x,y)<=q+(lh(x0+x,y0+y,9)-.5)*.8&&F[y0+y][x0+x]=='V')F[y0+y][x0+x]='A'}
 const fill=(x0,x1,y0,y1,c,r=0)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if((F[y][x]=='V'||F[y][x]=='A')&&(!r||w5B(x,y)>r))F[y][x]=c};
 // ----- 길: 납작돌을 깐 세 칸 너비. 광장에서 문 셋과 구역 셋으로 -----
 const PV=new Set,pave=(x,y)=>{if(m[y]?.[x]!==3&&'VAp'.includes(F[y][x])){F[y][x]='P';PV.add(K(x,y));keep.add(K(x,y))}},road=(P,w=1)=>{for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let q=0;q<=n;q++){const x=Math.round(a+(c-a)*q/n),y=Math.round(b+(d-b)*q/n);for(let s=-w;s<=w;s++)for(let r=-w;r<=w;r++)pave(x+r,y+s)}}};
 const O=(x,y)=>[CX+x,CY+y];road([O(1,-9),O(1,-21),O(8,-21)]);road([O(-9,-1),O(-12,-1),O(-12,-11),O(-16,-11)]);road([O(6,7),O(7,8),O(7,17),O(11,17)]);road([O(-1,9),O(-1,17),O(-20,17)]);road([O(8,-4),O(28,-4)]);
 for(const k in VB38){const[x,y]=VB38[k].d;for(let c=1;c<=2;c++)for(let a=-1;a<=1;a++)if(m[y+c]?.[x+a]!==22)pave(x+a,y+c)}
 // 광장: 납작돌을 둥글게 두른 마당
 for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++)if(Math.hypot(x,y)<=8.4){const X=CX+x,Y=CY+y;if('PVA'.includes(F[Y][X]))F[Y][X]='V';keep.add(K(X,Y))}
 const iso0=(x,y)=>[(x-y)*32,(x+y)*16],deck=W5.deck=W5.deck||[];deck.push({b:[(CX-CY)*32-420,(CX-CY)*32+420,(CX+CY)*16-210,(CX+CY)*16+210],o:['R',CX,CY,7.1,8.15,46]});
 const lay=(n,x,y,w,h)=>{const[X,Y]=iso0(x,y);deck.push({b:[X-w/2,X+w/2,Y-h/2,Y+h/2],o:['i','@w5i_'+n,X-w/2,Y-h/2,w,h]})};
 // ----- 물건 놓기 -----
 const add=(x,y,o)=>{const k=K(x,y);(TN64.at.get(k)||TN64.at.set(k,[]).get(k)).push(o)},free=(x,y)=>{const t=m[y]?.[x];return(t===0||t===1||t===2||t===4)&&!keep.has(K(x,y))};
 const put=TN64.put=(im,x,y,a,b,{W=(a+b)*32,dy=16,fl=0,hard=0}={})=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)if(hard?m[y+j]?.[x+i]===3:!free(x+i,y+j)){TN64.no.push([im,x,y]);return false}
  for(let j=0;j<b;j++)for(let i=0;i<a;i++){m[y+j][x+i]=22;keep.add(K(x+i,y+j))}const p={x,y,a,b,im:'o_'+im,W,fl,u0:x-(y+b-1),u1:x+a-1-y};p.X=(p.u0+p.u1)*16;p.Y=(x+a+y+b-2)*16+dy;p.tn=1;p.df=x+a+y+b-2;p.sm=x+a-1-(y+b-1);{const f=REFH['o_'+im];p.k=0;p.hh=f}w5Cut(p);TN64.n++;return true};
 // 밟고 지나가는 꾸밈
 const deco=(im,x,y,k=1,fl=0,dx=0,dy=0,d=-.35)=>add(x,y,{im:'o_'+im,k,fl,dx,dy,d});
 const cell=(x,y,t)=>{if(free(x,y)){m[y][x]=t;keep.add(K(x,y));return true}TN64.no.push([t,x,y]);return false};
 // 광장의 횃불 넷
 for(const[x,y]of[[9,-2],[-3,10],[4,-9],[-10,3]])cell(CX+x,CY+y,16);
 // 시장 거리: 마름모 마당의 위쪽 두 변에 노점, 아래쪽 두 변에 낮은 담, 가운데에 모닥불과 그늘막
 {const S1={W:156,dy:17};for(const y of[174,178,182])put('mk_stall',67,y,2,3,S1);for(const x of[69,73])put('mk_stall',x,170,3,2,{...S1,fl:1});for(const y of[174,183])put('mk_stall',77,y,2,3,S1);put('mk_stall',85,183,2,3,S1);
  for(const[x,y]of[[68,177],[79,181],[79,187]])put('mk_pole',x,y,1,1,{W:58,dy:12});put('mk_shade',72,185,1,1,{W:116,dy:10});put('mk_shade',82,175,1,1,{W:116,dy:10});put('mk_shade',74,180,1,1,{W:108,dy:10});put('mk_fire',81,179,2,2,{W:92,dy:8});
  put('mk_pile',67,186,2,2,{W:104,dy:10});put('mk_pile',76,172,2,1,{W:96,dy:10});put('mk_shelf',79,173,2,1,{W:92,dy:12,fl:1});put('mk_shelf',81,185,2,2,{W:100,dy:12,fl:1});put('tr_bench',80,182,3,1,{W:92,dy:10,fl:1});put('tr_bench',84,177,1,3,{W:92,dy:10});put('mk_pile',77,187,2,1,{W:92,dy:10});put('mk_spring',73,176,2,2,{W:98,dy:8});
  for(const[x,y]of[[69,175],[69,179],[70,183],[75,173],[79,176],[80,184],[76,178]])cell(x,y,lh(x,y,1)<.5?8:13);
  for(const[x,y,a]of[[67,189,3],[71,189,3],[79,189,3]])put('mk_wall_r',x,y,a,1,{W:134,dy:14});put('mk_wall_l',84,187,1,3,{W:134,dy:14});fill(66,84,170,189,'V')}
 // 펫 목장: 울타리로 두른 풀밭. 위쪽 모서리에 문
 {fill(130,141,134,145,'A');for(const y of[137,141])put('rn_fence_l',130,y,1,4,{W:172,dy:16});for(const x of[133,137])put('rn_fence_r',x,134,4,1,{W:172,dy:16});for(const y of[134,138,142])put('rn_fence_l',141,y,1,4,{W:172,dy:16});for(const x of[130,134,138])put('rn_fence_r',x,145,Math.min(4,141-x),1,{W:172,dy:16});
  if(cell(130,136,22)&&cell(132,134,22))add(132,134,{im:'o_rn_gate',k:1,fl:0,dx:-64,dy:12,d:.3});
  put('rn_shed',136,135,4,2,{W:216,dy:18});put('rn_trough',131,140,1,3,{W:118,dy:12});put('rn_tub',138,142,2,2,{W:104,dy:10});put('rn_hay',133,143,2,2,{W:98,dy:8});put('rn_hay',139,138,1,1,{W:74,dy:8});
  // 나루와 배
  for(let y=123;y<=127;y++)for(let x=126;x<=127;x++)if(m[y][x]===3){m[y][x]=4;TN64.hid.add(K(x,y))}add(126,123,{im:'o_rn_dock',k:1,fl:0,dx:-96+32,dy:6*16+2,d:-3});add(124,125,{im:'o_rn_boat',k:1,fl:0,dx:16,dy:10,d:0});
  for(const q of[['leaf',134,139,1],['ppul',137,140,3],['dungji_a',134,141,0],['dotoram_e',138,139,2]])if(SP[q[0]])LCRIT.push(q)}
 // 수련장: 바닥에 깐 큰 겨루기 마당, 둘레에 의자와 연습 도구
 {fill(125,146,147,158,'V');lay('ring',137,153,430,266);lay('groove',127,154,236,146);for(let y=148;y<=158;y++)for(let x=132;x<=142;x++)if(Math.hypot(x-137,y-153)<4.9)keep.add(K(x,y));for(let y=151;y<=157;y++)for(let x=126;x<=128;x++)keep.add(K(x,y));
  put('tr_bench',131,149,1,3,{W:104,dy:10});put('tr_bench',131,154,1,3,{W:104,dy:10});put('tr_bench',134,147,3,1,{W:104,dy:10,fl:1});put('tr_bench',139,147,3,1,{W:104,dy:10,fl:1});put('tr_rack',128,148,2,1,{W:118,dy:10});put('tr_drum',143,149,2,2,{W:112,dy:8});put('tr_ball',144,156,2,2,{W:96,dy:6});put('tr_logs',138,159,3,1,{W:112,dy:8});put('tr_tower',125,149,1,1,{W:78,dy:8});put('tr_tower',146,153,1,1,{W:70,dy:8});
  for(const[x,y]of[[144,152],[145,154],[143,155]])put('tr_dummy',x,y,1,1,{W:68,dy:10})}
 // 줄무늬 천막(10, 12)은 이 대륙에서 가죽 좌판으로: 아래 landTile 이 바꿔 그린다. 복권 집도 같다
 if(VB38.lotto)VB38.lotto.fb='o_mk_stall';
 // 구역을 나누는 낮은 담과 길가의 횃불
 for(const[x,y]of[[92,183],[88,169]])put('mk_wall_l',x,y,1,3,{W:134,dy:14});for(const[x,y]of[[116,137],[119,149]])put('mk_wall_r',x,y,3,1,{W:134,dy:14});
 for(const[x,y]of[[86,177],[86,181],[76,181],[71,173],[116,160],[122,160],[131,133],[134,132],[143,147],[126,145],[120,138],[83,188]])cell(x,y,16);
 // 집 둘레의 풀과 꽃: 막힌 칸의 모서리라 길을 막지 않는다
 for(const k in VB38){const b=VB38[k],x=b.x,y=b.y,r=lh(x,y,331);deco('t_ju3',x-2,y+1,.44,r>.5,-6,6,.1);deco(r<.5?'dc_flowers1':'dc_flowers2',x-1,y+1,1.25,0,-14,8,.15);deco('dc_rocks_moss',x+1,y-1,.8,r<.5,22,2,.2);deco('t_ju3',x+1,y-2,.38,r<.5,20,0,.1)}
 // 빈 데 채우기: 집과 길에서 떨어진 마당에 띄엄띄엄. 밟고 지나가는 것은 자주, 막는 것은 드물게
 {const pick=[],near=(x,y,r)=>pick.some(p=>Math.abs(p[0]-x)+Math.abs(p[1]-y)<r),W=['dc_flowers1','dc_flowers2','t_gr3','pt_tallgrass','pt_pebbles','t_gr3'],H=[['mk_pile',100,9],['mk_pole',56,11],['tr_logs',100,8],['mk_shelf',98,11]];let h=0;
  for(let y=CY-44;y<=CY+44;y++)for(let x=CX-50;x<=CX+50;x++){if(Z[y]?.[x]!=vz||m[y][x]!==4||keep.has(K(x,y))||!'VA'.includes(F[y][x]))continue;const r=lh(x,y,341);if(r<.05&&!near(x,y,6)&&shape(x,y)<.9&&[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].every(([a,b])=>lwalk(x+a,y+b))){const t=Math.floor(lh(x,y,342)*6);if(t<3){const[n,w,d]=H[(h++)%4];put(n,x,y,1,1,{W:w,dy:d,fl:r<.025})}else cell(x,y,t==3?13:t==4?8:13);pick.push([x,y]);continue}
   if(r>.9&&!near(x,y,3)){const n=W[Math.floor(lh(x,y,343)*W.length)];deco(n,x,y,n=='t_gr3'?.55:1.1,lh(x,y,344)>.5,(lh(x,y,345)-.5)*20,(lh(x,y,346)-.5)*8);pick.push([x,y])}}}
 for(let y=0;y<256;y++){LAND.F[y]=F[y].join('');LAND.Z[y]=Z[y].join('')}
 // 넓어진 마을에 들어와 버린 초원의 대표 자리는 가장 가까운 초원으로 옮긴다(길잡이 화살표)
 for(const k in ZPT){const q=ZPT[k];if(q.y>=256||zkey(q.x,q.y)==k)continue;let b=null,bd=1e9;for(let y=Math.max(2,q.y-30);y<=q.y+30;y++)for(let x=Math.max(2,q.x-30);x<=q.x+30;x++){const d=Math.hypot(x-q.x,y-q.y);if(d>=bd||!lwalk(x,y)||m[y][x]===4)continue;let g=1;for(let j=-2;j<=2&&g;j++)for(let i=-2;i<=2;i++)if(zkey(x+i,y+j)!=k){g=0;break}if(g){b={x,y};bd=d}}if(b)ZPT[k]=b}
 TN64.on=true;window.TN64st=(x,y)=>Math.hypot(x-CX,y-CY)<4.6; // 사냥꾼은 석상에 바싹 붙어 서지 않는다(crOK)
 ZCELL=LREACH=null;LT39.F=''}
/* ----- 그리기 ----- */
// 통째로: 너비 W 에 맞춘 크기로 A 를 부른다
const tnDraw=(c,p)=>{const q=CUST[p.im];if(!q)return;if(!p.k){const f=frameOf(q,'sw','idle',0)[0];if(!f)return;p.k=p.W/f[2]/(refH(p.im)/q.H*q.o.s);p.ax=(f[4]/f[2]-.5)*p.W;p.ay=(1-f[5]/f[3])*f[3]*p.W/f[2]}A(c,p.im,p.X+(p.fl?-p.ax:p.ax)-q.o.dx*p.k*.5,p.Y-p.ay-q.o.dy*p.k*.5,p.k,!!p.fl)};
const tnNear=p=>{const n=(x,y)=>{const u=x-y,d=x+y;return u>p.u0-3&&u<p.u1+3&&d>p.df-p.a-p.b-5&&d<p.df+4};if(n(S.fx,S.fy))return true;for(const a of CRW.act)if(n(a.x,a.y)||n(a.fx,a.fy))return true;return false};
if(TN64.on){const t0=landTile,ST={10:['o_mk_stall',1.3],12:['o_mk_stall',1.36]};landTile=function(L,M,x,y,cx,cy,tm){if(y>=256)return t0(L,M,x,y,cx,cy,tm);const k=y*256+x,a=TN64.at.get(k),c=W5C.at.get(k),t=LAND.m[y]?.[x];
  if(a)for(const o of a)L.push({d:x+y+o.d,f:()=>A(g,o.im,cx+o.dx,cy+o.dy,o.k,!!o.fl)});if(TN64.hid.has(k))return;
  if(t===22&&c){for(const o of c){const p=o.p;if(!p.tn){L.push({d:x+y,f:()=>cliff5(g,o)});continue}
    // 곁에 아무도 없으면 자르지 않고 한 번에 그린다(가볍게)
    if(p.nt!==LTICK){p.nt=LTICK;p.cut=tnNear(p)}if(p.cut)L.push({d:x+y,f:()=>cliff5(g,o)});else if(o.s==p.sm)L.push({d:p.df,f:()=>tnDraw(g,p)})}return}
  const s=ST[t];if(s){const fl=lh(x,y,351)>.5;L.push({d:x+y,f:()=>A(g,s[0],cx,cy+14,s[1],fl)});return}
  return t0(L,M,x,y,cx,cy,tm)}}
// 시장의 모닥불도 밤을 밝힌다
if(TN64.on&&typeof lights37=='function'){const l0=lights37;lights37=function(){const had=LT37,r=l0();if(!had&&r)for(const[,L]of W5C.at)for(const o of L)if(o.p.im=='o_mk_fire'&&!o.p.lit){o.p.lit=1;const y=o.p.y+1;if(r[y])r[y].push([o.p.x+1,140,WARM,1,1,20])}return r}}
