/* ---------- 넓힌 돌바람 대륙 (2027-01-02, 할 일 0-62~0-65) ----------
   data/world45.js(dev/tools/widen45.py 가 만든다)를 첫째 대륙(0~255 줄)에 덧씌운다. 사람, 문, 볼거리를 모두 놓은 다음이라 그 자리는 하나도 바뀌지 않는다
   지금 칸이 처음 자료와 같은 데만 바꾼다: 마을을 꾸민 칸, 볼거리가 막은 칸, 물건이 선 칸은 그대로 둔다
   WIDE.ok(x,y) 는 새로 생긴 땅인지. 자료가 없으면 예전 넓이 그대로 돈다 */
const WIDE={on:false,nw:null,cg:new Set,chg:(x,y)=>WIDE.cg.has(y*256+x),ok:(x,y)=>!!(WIDE.nw&&y>=0&&y<256&&x>=0&&x<256&&WIDE.nw[y*256+x])};
if(LAND&&WD&&window.WORLD45&&window.WORLD45.v===1){const W5=window.WORLD45,dec=r=>r.replace(/(\D)(\d+)/g,(m,c,n)=>c.repeat(+n)),TC={'.':0,T:1,g:2,w:3,'=':4,c:6,D:4,x:22},T=W5.T.map(dec),F=W5.F.map(dec),Z=W5.Z.map(dec),T0=WD.T.map(dec),F0=WD.F.map(dec),Z0=WD.Z.map(dec);
 try{torches37()}catch(e){} // 횃불은 넓히기 전의 땅을 보고 놓는다(자리가 그대로이게)
 zonePt('grass');const P0={...ZPT}; // 땅마다의 대표 자리(길잡이 화살표, 예전 저장)도 그대로
 WIDE.nw=new Uint8Array(65536);
 for(let y=0;y<256;y++){const m=LAND.m[y],f=LAND.F[y].split(''),z=LAND.Z[y].split('');
  for(let x=0;x<256;x++){const o=T0[y][x],n=T[y][x],base=TC[o];
   if(o=='w'&&F0[y][x]=='s'&&n!='w'||o=='w'&&F0[y][x]=='s'&&F[y][x]=='w')WIDE.nw[y*256+x]=1;
   if(o!=n&&base!=null&&m[x]===base){m[x]=TC[n];WIDE.cg.add(y*256+x)}if(f[x]==F0[y][x])f[x]=F[y][x];if(z[x]==Z0[y][x])z[x]=Z[y][x]}
  LAND.F[y]=f.join('');LAND.Z[y]=z.join('')}
 // 지도 그림도 넓어진 땅이 모두 들게 넓힌다(assets/maps/real1.webp 를 이 크기로 굽는다: bake_map.js … 1)
 const G={ox:-40,oy:117,px:-157*32,py:77*16};Object.assign(LAND,G);WD.ox=G.ox;WD.oy=G.oy;WD.pic=[2240,1266];if(LCA)Object.assign(LCA,G,{pic:WD.pic,sea:'#226da9'});
 WIDE.on=true;ZCELL=LREACH=null;ZPT=P0;if(typeof LT39=='object')LT39.F=''}
/* ----- 0-63: 땅마다 다른 바닥, 나무, 벼랑 -----
   바닥: 글자마다 무늬가 하나다. A 초원 J 밀림 L 호숫가 C 해안 X 고원 D 마른 들 S 남쪽 곶 V 마을 (v 붉은 산, r 바위, b 모래, p 흙길은 전부터 쓰던 것). 무늬(ext/textures/w5_*.jpg)는 화면 방향 그대로 깐다(patM)
     들판에서는 미리 그려 둔 조각(assets/land)만 받으므로 이 무늬는 조각이 없을 때와 전투에서만 받는다. 바닥을 바꾸면 bake_land.js 를 다시 돌린다
   나무: 나무 칸(1)마다 tree5 가 무엇을 얼마나 크게 세울지 정한다. 가까이에 큰 나무가 겹치지 않게 하고 나머지는 작은 나무와 풀로 채운다
   벼랑: 벼랑 칸(6)을 네모로 묶어(plan5) 긴 그림 하나로 덮고, 세로로 한 칸씩 잘라 저마다의 깊이로 그린다. 그래야 사람이 앞뒤로 뒤집히지 않는다. 뒤에 서면 비친다 */
const W5={v:1,rd:false,p:null,t0:performance.now(),tx:['grass','jungle','lake','coast','high','dry','south','village'],im:['ring','groove'],ZT:{grass:'A',jungle:'J',lake:'L',coast:'C',port:'C',highland:'X',dry:'D',south:'S',village:'V',volcano:'v'},OLD:{w5_grass:'grass',w5_jungle:'jungle',w5_lake:'grass',w5_coast:'sand',w5_high:'dryland',w5_dry:'dryland',w5_south:'grass',w5_village:'sand'},hm:y=>WIDE.on&&y<256};
if(WIDE.on){const map={g:0,m:0,k:'L',u:'S',c:'C',h:'X',d:'D',j:'J'};for(let y=0;y<256;y++){const f=LAND.F[y];let o='';for(let x=0;x<256;x++){const c=f[x],q=map[c];o+=q===void 0?c:q||(W5.ZT[zkey(x,y)]||'A')}LAND.F[y]=o}LT39.F=''}
// 무늬 받기. 모두 받으면 TEXV 를 올려 바닥을 다시 깐다
function w5Load(){return W5.p||(W5.p=Promise.all(W5.tx.map(k=>IM['w5_'+k]?1:uiImg(`${EXTD}textures/w5_${k}.jpg`).then(im=>{if(!im)throw k;IM['w5_'+k]=im})).concat(W5.im.map(k=>uiImg(`${EXTD}textures/w5i_${k}.png`).then(im=>{if(im)IM['w5i_'+k]=im})))).then(()=>{W5.rd=true;TEXV++;LT39.sv=-1}).catch(e=>{console.warn('땅 무늬',e);setTimeout(()=>{W5.p=null},3e4)}))}
if(WIDE.on&&(window.VLBAKE||window.BAKE38))w5Load();
{const l0=landPat;landPat=function(z,k){if(k.slice(0,3)!='w5_')return l0(z,k);const im=IM[k];if(!im){w5Load();return l0(z,W5.OLD[k])}if(!LPAT[k]){const p=LPAT[k]=z.createPattern(im,'repeat');p.setTransform(patM(k))}return LPAT[k]}}
{const s0=lt39Sig;lt39Sig=function(){return s0()+(WIDE.on?'.w'+W5.v:'')}}
// 조각이 오기 전에는 지도 그림을 늘려 두고 기다린다. 표를 못 받았거나(4초) 조각이 없는 자리만 무늬를 받아 그 자리에서 칠한다
{const l0=lwAsk;lwAsk=function(i,j){if(W5.rd||!W5.hm(Math.floor(((j+1)*LCH/16-i*LCW/32)/2)+4))return l0(i,j);if(!LT39.ix&&performance.now()-W5.t0<4000)return;if(!lt39OK()&&!window.VLBAKE)w5Load();return l0(i,j)}}
const w5N=(s,k)=>{const f=q=>q*q*(3-2*q);return(i,j)=>{const a=Math.floor(i/s),b=Math.floor(j/s),u=f(i/s-a),v=f(j/s-b),h=(p,q)=>lh(p,q,k);return(h(a,b)*(1-u)+h(a+1,b)*u)*(1-v)+(h(a,b+1)*(1-u)+h(a+1,b+1)*u)*v}},w5A=w5N(9,411),w5B=w5N(4,412);
// 칸이 계단처럼 꺾이는 곳의 모서리를 메운다: 비스듬히 이웃한 두 칸의 가운데에도 점을 찍는다
const w5Fill=(C,f)=>{if(!C)return C;const o=C.slice(),ok=(a,b)=>f.includes(lfl(a,b));for(let n=0;n<C.length;n+=2){const i=C[n],j=C[n+1];if(ok(i+1,j+1))o.push(i+.5,j+.5);if(ok(i-1,j+1))o.push(i-.5,j+.5);if(ok(i+1,j))o.push(i+.5,j);if(ok(i,j+1))o.push(i,j+.5)}return o};
const W5LAY=[['b','sand',1.3],['V','w5_village',1.3],['C','w5_coast',1.4],['D','w5_dry',1.45],['S','w5_south',1.45],['X','w5_high',1.45],['A','w5_grass',1.45],['L','w5_lake',1.4],['J','w5_jungle',1.45],['v','volc',1.35],['r','rock',1.1]];
{const o0=landOps;landOps=function(ci,cj){const D=o0(ci,cj);if(!W5.hm(D.b1))return D;
 const by={},land=[],ops=[],sh=[],cl=[],L=(C,soft,hard,p,al)=>{if(C&&C.length)ops.push(['l',C,soft,hard,p,al||1])},li=[],lj=[],dk=[],dl=[];
 for(let j=D.b0;j<=D.b1;j++)for(let i=D.a0;i<=D.a1;i++){const wx=(i-j)*32-D.X0,wy=(i+j)*16-D.Y0;if(wx<-190||wx>LCW+190||wy<-120||wy>LCH+120)continue;const f=lfl(i,j);(by[f]||(by[f]=[])).push(i,j);if(f=='s')continue;land.push(i,j);const t=LAND.m[j]?.[i];
  if(t===1){const q=tree5(i,j);if(q.sh){const u=q.dx/64,v=q.dy/32;sh.push(i+u+v+q.sh*.34,j-u+v-q.sh*.18)}}else if(t===6)cl.push(i,j);
  if(f!='w'&&f!='l'&&f!='B'&&f!='P'){const n=w5A(i,j)*.7+w5B(i,j)*.3;if(n>.56)li.push(i,j);if(n>.66)lj.push(i,j);if(n<.43)dk.push(i,j);if(n<.33)dl.push(i,j)}}
 if(by.s){ops.push(['f','@sea']);if(land.length){const S0=IM.shallow?'@shallow':'#9be4ee';L(land,4.6,null,S0,.4);L(land,3,null,S0,.72);L(land,1.62,null,'#e6f8f4',.5)}}
 for(const[f,k,soft]of W5LAY)L(by[f],soft,.03,'@'+k);
 L(li,2,null,'#fff0a8',.075);L(lj,1.8,null,'#fff4b8',.085);L(dk,2,null,'#20380e',.1);L(dl,1.8,null,'#1a2c0c',.12);
 by.p=w5Fill(by.p,'pnPB');L(by.p,1.36,null,'rgb(122,92,46)',.34);L(by.p,1.06,null,'@dirt');
 if(by.n)L(by.n,1,.03,'@plaza');if(by.P){L(by.P,1.3,null,'rgb(120,96,54)',.24);L(by.P,.94,.03,'@pave');L(by.P,.94,.03,'#d2ae78',.2)}
 L(cl,1.75,null,'rgb(38,30,14)',.3);L(sh,1.9,null,'rgb(26,34,10)',.26);
 if(by.O){L(by.O,1.35,null,'rgb(94,80,64)',.62);L(by.O,.84,0,'@hotspring')}
 if(by.w){const q=w5Fill(by.w,'wsB');L(q,1.5,null,'rgb(150,128,78)',.5);L(q,1.18,null,'rgb(52,40,20)',.5);L(q,.96,null,'@water')}
 if(by.l){L(by.l,1.3,null,'rgb(40,18,8)',.6);L(by.l,.8,0,'@lava')}
 if(by.B){L(by.B,0,.03,IM.plank?'@plank':'#a87a45');ops.push(['b',by.B])}
 for(const o of W5.deck||[])if(o.b[0]<D.X0+LCW+20&&o.b[1]>D.X0-20&&o.b[2]<D.Y0+LCH+20&&o.b[3]>D.Y0-20&&(o.o[0]!='i'||IM[o.o[1].slice(1)]))ops.push(o.o.slice()); // 마을 바닥의 돌 고리와 눕힌 그림
 D.ops=ops;return D}}
/* ----- 나무 ----- */
// 그림 이름: 키(사람은 58쯤), 바닥에 지는 그늘
const W5T={gr1:[148,1.5],gr2:[112,.9],gr3:[46,0],ju1:[172,1.6],ju2:[158,1.5],ju3:[78,.7],la1:[150,1.4],la2:[146,1.4],la3:[58,0],co1:[124,1.2],co2:[104,1],co3:[54,0],hi1:[134,1.2],hi2:[130,.8],hi3:[98,.8],dr1:[140,1.3],dr2:[72,.6],dr3:[116,.9]};
for(const k in W5T){const o='o_t_'+k;AT[o]=AT.o_boulder;OBJN[o]='나무와 풀';REFH[o]=W5T[k][0]}for(const c of'gvd')for(const i of[1,2,3]){const o=`o_cl_${c}${i}`;AT[o]=AT.o_boulder;OBJN[o]='벼랑';REFH[o]=100}
// 땅마다: 큰 것 [이름, 몫], 작은 것, 낮은 것과 꾸밈, 큰 나무 사이의 거리
const W5Z={grass:{b:[['gr1',.62],['gr2',1]],s:['gr2'],l:['t_gr3','t_gr3','dc_rocks_moss','dc_stump','dc_log'],R:2.7},village:{b:[['gr2',.7],['gr1',1]],s:['gr2'],l:['t_gr3','dc_hay','dc_totem_small','dc_rocks_moss'],R:2.4},
 jungle:{b:[['ju1',.45],['ju2',1]],s:['ju3'],l:['t_ju3','t_ju3','dc_mushroom','dc_log','dc_rocks_moss'],R:2.3},lake:{b:[['la1',.7],['la2',1]],s:['la3'],l:['t_la3','t_la3','dc_log','dc_rocks_moss'],R:2.6},
 coast:{b:[['co1',.7],['co2',1]],s:['co3'],l:['t_co3','dc_driftwood','t_co3','dc_rocks_moss'],R:2.5},port:{b:[['co2',.5],['co1',1]],s:['co3'],l:['t_co3','dc_driftwood'],R:2.3},south:{b:[['co2',.78],['co1',1]],s:['co2'],l:['t_co3','dc_rocks_moss','dc_stump'],R:2.5},
 highland:{b:[['hi1',.5],['hi2',.75],['hi3',1]],s:['hi3'],l:['dc_rocks_moss','boulder','dc_rocks_moss'],R:2.5},dry:{b:[['dr1',.5],['dr3',.85],['dr2',1]],s:['dr2'],l:['dr2s','dc_cactus','dc_skullsmall'],R:2.5},volcano:{b:[['dc_lavarock',1]],s:['dc_lavarock'],l:['dc_lavarock','dc_lavarock','dc_vent'],R:2}};
const W5TM=new Map,w5T1=(x,y)=>LAND.m[y]?.[x]===1,w5Wat=(x,y)=>{for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(LAND.m[y+b]?.[x+a]===3&&lfl(x+a,y+b)=='w')return true;return false};
const w5Max=(x,y,R,s)=>{const r=lh(x,y,s),n=Math.ceil(R);for(let b=-n;b<=n;b++)for(let a=-n;a<=n;a++)if((a||b)&&a*a+b*b<=R*R&&w5T1(x+a,y+b)&&lh(x+a,y+b,s)>r)return false;return true};
function tree5(x,y){const K=y*256+x;let q=W5TM.get(K);if(q)return q;const z=W5Z[zkey(x,y)]||W5Z.grass,r=lh(x,y,302),pick=L=>{for(const[n,p]of L)if(r<p)return n;return L[0][0]},big=w5Max(x,y,z.R,301);let n,k=.85+.3*lh(x,y,303);
 if(big){n=pick(z.b);if(n=='la2'&&!w5Wat(x,y))n='la1'}else if(w5Max(x,y,1.3,304)&&r<.6){n=z.s[0];k*=n=='gr2'||n=='co2'?.8:1}else n=z.l[Math.floor(r*z.l.length)];
 if(n=='dr2s'){n='dr2';k*=.66}if(W5T[n])n='t_'+n;const o='o_'+n,w=W5T[n.slice(2)];
 q={n:o,k,dx:(lh(x,y,305)-.5)*(big?22:30),dy:(lh(x,y,306)-.5)*13,fl:lh(x,y,307)>.5,h:(REFH[o]||40)*k,sh:w?w[1]*k:0};W5TM.set(K,q);return q}
/* ----- 벼랑 ----- */
const W5C={at:new Map,rock:new Map,n:[0,0,0,0]},w5Cl=(x,y)=>{const z=zkey(x,y),f=lfl(x,y);return z=='volcano'||f=='v'||f=='l'?'v':z=='dry'||f=='D'?'d':'g'};
if(WIDE.on){const N=256,c=new Uint8Array(65536),u=new Uint8Array(65536),pc=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(LAND.m[y][x]===6)c[y*N+x]=1;
 // (x,y) 에서 a×b 가 모두 벼랑이면 아직 안 덮은 칸의 수, 아니면 -1
 const fit=(x,y,a,b)=>{if(x+a>N||y+b>N)return-1;let n=0;for(let j=0;j<b;j++)for(let i=0;i<a;i++){const K=(y+j)*N+x+i;if(!c[K])return-1;if(!u[K])n++}return n},put=(x,y,a,b,t)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)u[(y+j)*N+x+i]=1;pc.push({x,y,a,b,t});W5C.n[t]++};
 const go=(a,b,t,need)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(c[y*N+x]&&fit(x,y,a,b)>=need)put(x,y,a,b,t)};
 for(const[n,m]of[[16,14],[9,7]]){const k=Math.sqrt(n);go(k,k,1,m)} // 큰 덩이부터
 for(const L of[6,5,4])for(const[a,b,t]of[[2,L,2],[L,2,3]])go(a,b,t,2*L-2);
 go(3,3,1,5);for(const L of[5,4])for(const[a,b,t]of[[2,L,2],[L,2,3]])go(a,b,t,L+1);
 for(const L of[6,5,4])for(const[a,b,t]of[[1,L,2],[L,1,3]])go(a,b,t,L-1);
 for(const[a,b]of[[3,2],[2,3],[2,2]])go(a,b,1,a*b-1);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const K=y*N+x;if(c[K]&&!u[K])W5C.rock.set(K,1)}
 // 그림 하나를 x-y 가 같은 줄마다 세로로 자른다. 줄의 맨 앞 칸에 매단다
 pc.forEach((p,i)=>{p.k=w5Cl(p.x+(p.a>>1),p.y+(p.b>>1));p.u0=p.x-(p.y+p.b-1);p.u1=p.x+p.a-1-p.y;p.W=(p.a+p.b)*32*(p.t==1?1.14:1.07);p.X=(p.u0+p.u1)*16;p.Y=(p.x+p.a+p.y+p.b-2)*16+22;p.im=`o_cl_${p.k}${p.t}`;w5Cut(p)})}
// 줄마다 자를 것을 앞 칸에 매단다
function w5Cut(p){
  for(let s=p.u0;s<=p.u1;s++){const fx=Math.min(p.x+p.a-1,p.y+p.b-1+s),fy=fx-s,bx=Math.max(p.x,p.y+s),K=fy*256+fx,o={p,s,bd:2*bx-s};(W5C.at.get(K)||W5C.at.set(K,[]).get(K)).push(o)}}
// 화면의 점에 맞춰 자른다: 이웃한 조각이 같은 점에서 만나 틈이 안 보인다
function cliff5(c,o){const p=o.p,q=CUST[p.im];if(!q){return}const f=frameOf(q,'sw','idle',0)[0];if(!f)return;const im=f.cv||q.cv,ox=f.cv?0:f[0],oy=f.cv?0:f[1],s=p.W/f[2],hh=f[3]*s,L=p.X-p.W/2,T=c.getTransform(),a=o.s==p.u0?L:o.s*32-16,b=o.s==p.u1?L+p.W:o.s*32+16,xa=Math.round(T.a*a+T.e),xb=Math.round(T.a*b+T.e),y1=Math.round(T.d*p.Y+T.f),y0=y1-Math.round(hh*T.d);if(xb<=xa)return;
 const w=(xa-T.e)/T.a,v=(xb-T.e)/T.a,sx=Math.max(0,(w-L)/s),sw=Math.min(f[2]-sx,(v-w)/s),hu=S.fx-S.fy-o.s,hd=S.fx+S.fy,hid=hh>75&&!window.VLBAKE&&Math.abs(hu)<1.7&&hd<o.bd-.2&&hd>o.bd-3.6;if(sw<=0)return;
 c.setTransform(1,0,0,1,0,0);if(hid)c.globalAlpha=.5;if(p.fl){c.setTransform(-1,0,0,1,xa+xb,0);c.drawImage(im,ox+f[2]-sx-sw,oy,sw,f[3],xa,y0,xb-xa,y1-y0)}else c.drawImage(im,ox+sx,oy,sw,f[3],xa,y0,xb-xa,y1-y0);c.globalAlpha=1;c.setTransform(T)}
/* ----- 그리기 ----- */
// 밟고 지나가는 낮은 풀무리: [얼마나 자주, 그림, 크기]. 무리 지어 나온다(w5B)
const W5G={A:[[.05,'o_t_gr3',.62]],V:[[.02,'o_t_gr3',.5]],L:[[.03,'o_t_gr3',.5]],S:[[.02,'o_t_gr3',.5]]};
Object.assign(WLD,{A:[[.016,'pt_tallgrass'],[.026,'pt_petals'],[.036,'dc_flowers1'],[.045,'dc_flowers2'],[.05,'pt_pebbles']],S:[[.02,'pt_tallgrass'],[.034,'dc_flowers2'],[.044,'pt_pebbles']],C:[[.014,'pt_tallgrass'],[.026,'pt_pebbles'],[.036,'dc_shells']],X:[[.024,'pt_pebbles'],[.034,'pt_cracks'],[.042,'dc_rocks_moss']],L:[[.03,'pt_tallgrass'],[.045,'dc_flowers1'],[.055,'pt_pebbles']],J:WLD.j,D:WLD.d,V:[[.012,'pt_pebbles'],[.02,'pt_tracks'],[.026,'pt_tallgrass']]});
if(WIDE.on){const t0=landTile;landTile=function(L,M,x,y,cx,cy,tm){if(y>=256)return t0(L,M,x,y,cx,cy,tm);const t=LAND.m[y]?.[x];
  if(t===1){const q=tree5(x,y),X=cx+q.dx,Y=cy+q.dy;L.push({d:x+y+q.dy/16,f:()=>{const hx=(S.fx-S.fy)*32-X,hy=(S.fx+S.fy)*16-Y,hid=q.h>70&&!window.VLBAKE&&hy<-5&&hy>-q.h*.98&&Math.abs(hx)<q.h*.62;if(hid)g.globalAlpha=.48;A(g,q.n,X,Y,q.k,q.fl);g.globalAlpha=1}});return}
  if(t===6){const K=y*256+x,a=W5C.at.get(K);if(a)for(const o of a)L.push({d:x+y,f:()=>cliff5(g,o)});if(W5C.rock.has(K)){const k=w5Cl(x,y),r=lh(x,y,311),n=k=='v'?'o_dc_lavarock':k=='d'?r<.3?'o_t_dr3':'o_boulder':r<.55?'o_dc_rocks_moss':r<.8?'o_boulder':'o_boulder_moss',z=(n=='o_t_dr3'?.62:n=='o_crag'?.95:1.15)*(.85+.3*lh(x,y,312));L.push({d:x+y,f:()=>A(g,n,cx+(lh(x,y,313)-.5)*12,cy+5,z,r*7%1>.5)})}return}
  if(t===2&&'XDCv'.includes(lfl(x,y))&&!DOORAT.has(y*256+x)){if(lh(x,y,9)<.1)L.push({d:x+y-.4,f:()=>A(g,'o_pt_pebbles',cx,cy,1,lh(x,y,14)>.5)});return} // 키 큰 풀이 어울리지 않는 땅
  if(t===0||t===2){const G=W5G[lfl(x,y)];if(G){const r=lh(x,y,321),q=w5B(x,y)>.5?1.5:.35;for(const[p,n,k]of G)if(r<p*q){const X=cx+(lh(x,y,322)-.5)*24,Y=cy+(lh(x,y,323)-.5)*10,z=k*(.8+.4*lh(x,y,324));L.push({d:x+y-.3,f:()=>A(g,n,X,Y,z,lh(x,y,325)>.5)});break}}}
  return t0(L,M,x,y,cx,cy,tm)}}
/* ----- 전투의 바닥과 나무도 그 땅의 것으로 ----- 그 땅에 있을 때 그 무늬 하나만 받는다. 전투에서는 사람과 펫이 잘 보이게 한 겹 밝힌다 */
if(WIDE.on){const BT={grass:['grass','t_gr1','t_gr2','t_gr3','dc_rocks_moss'],lake:['lake','t_la1','t_la3','t_la3','dc_rocks_moss'],south:['south','t_co2','t_co2','t_gr3','dc_rocks_moss'],coast:['coast','t_co1','t_co3','t_co3','dc_driftwood'],jungle:['jungle','t_ju2','t_ju3','t_ju3','dc_mushroom'],highland:['high','t_hi1','t_hi3','dc_rocks_moss','t_hi2'],dry:['dry','t_dr1','t_dr2','t_dr3','dc_cactus'],volcano:[null,'dc_lavarock','dc_vent','dc_lavarock']};
 for(const k in BT)if(MAPS[k]){MAPS[k].dk=BT[k].slice(1).map(n=>'o_'+n);MAPS[k].w5b=BT[k][0]}
 const one=n=>IM['w5_'+n]||W5['p_'+n]?0:W5['p_'+n]=uiImg(`${EXTD}textures/w5_${n}.jpg`).then(im=>{if(im)IM['w5_'+n]=im;else W5['p_'+n]=null}).catch(()=>{W5['p_'+n]=null});
 setInterval(()=>{try{const M=S&&MAPS[S.map];if(M&&M.w5b)one(M.w5b);if(!W5.rd&&!B){const L=Object.keys(BT).filter(k=>BT[k][0]&&IM['w5_'+BT[k][0]]&&MAPS[k].w5b!=(M&&M.w5b));/* 지금 땅의 무늬와 하나만 더 들고 있는다 */if(L.length>1){const k=L[0],n='w5_'+BT[k][0];delete IM[n];W5['p_'+BT[k][0]]=null;MAPS[k].bp=MAPS[k].bp5=MAPS[k].bpw=null;delete LPAT[n]}}}catch(e){}},900);
 const d0=drawBattle;drawBattle=function(tm){const M=B&&MAPS[B.area],im=M&&M.w5b&&IM['w5_'+M.w5b];if(im&&M.bpw!==im){M.bpw=im;M.bp=null}if(im&&(!M.bp||M.bp!==M.bp5)){M.bp=M.bp5=g.createPattern(im,'repeat');M.bp.setTransform(new DOMMatrix().scale(.8))}return d0(tm)}}
