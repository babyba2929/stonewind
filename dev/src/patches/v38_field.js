/* ---------- 필드에서 오래 놀면 끊기던 것 ----------
   까닭: 펫 한 종의 묶음 그림은 8MB쯤인데, 그 가운데 다섯에 넷은 전투 동작(공격, 맞기, 쓰러지기, 기뻐하기)이다. 필드에는 야생, 내 펫, 다른 사냥꾼의 펫까지 스무 종 넘게 나와서
   묶음을 두는 한도(LZMB 80MB, 아홉 종)를 넘고, 그때부터 비우고 다시 받아 푸는 일이 1분에 백 번 넘게 되풀이됐다. 전투에는 몇 종만 나오니 끊기지 않았다
   고침: 필드에서는 서 있기와 걷기 칸만 담은 묶음(한 종 2MB쯤)을 쓴다. 칸을 고르는 일은 워커가 한다. 전투가 시작되면 온전한 묶음을 받고, 끝나면 받아 두었던 필드 묶음으로 돌아간다. 그림은 같다 */
const FL38={w:null,off:typeof Worker!='function'||typeof OffscreenCanvas!='function'||typeof createImageBitmap!='function'||!OffscreenCanvas.prototype.transferToImageBitmap,n:0,Q:new Map,made:0,full:0};
function flInit(){const w=FL38.w=new Worker(URL.createObjectURL(new Blob([`onmessage=async e=>{const m=e.data;try{const im=await createImageBitmap(m.b),o=new OffscreenCanvas(m.w,m.h),x=o.getContext('2d',{willReadFrequently:true});for(const[a,b,c,d,p,q]of m.L)x.drawImage(im,a,b,c,d,p,q,c,d);im.close();const r=o.transferToImageBitmap();postMessage({n:m.n,r},[r])}catch(x){postMessage({n:m.n,e:String(x&&x.message||x)})}}`],{type:'text/javascript'})));
 const fail=t=>{FL38.off=true;console.warn('그림 워커',t);for(const f of FL38.Q.values())f(null);FL38.Q.clear()};w.onerror=e=>fail(e.message);w.onmessage=e=>{const m=e.data,f=FL38.Q.get(m.n);FL38.Q.delete(m.n);if(m.e)console.warn('그림 워커',m.e);f&&f(m.r||null)}}
// 묶음 정보 p 에서 전투 칸을 뺀 새 자리를 정한다. 뺄 것이 없으면 null
function flPlan(p){const A=p.act||[],K=p.fr.map((f,i)=>f&&!LZACT.test(A[i]||'')?i:-1).filter(i=>i>=0);if(!K.length||K.length>=p.fr.filter(f=>f).length||p.fr.some(f=>f&&f.cv))return null;
 K.sort((a,b)=>p.fr[b][3]-p.fr[a][3]);const fr=p.fr.map(()=>null),L=[];let x=0,y=0,h=0,w=0;for(const i of K){const f=p.fr[i];if(x+f[2]>2048){y+=h+2;x=0;h=0}fr[i]=[x,y,...f.slice(2)];L.push([f[0],f[1],f[2],f[3],x,y]);x+=f[2]+2;h=Math.max(h,f[3]);w=Math.max(w,x)}return{fr,L,w:Math.ceil(w),h:Math.ceil(y+h)}}
const flCut=(b,P)=>new Promise(r=>{if(FL38.off)return r(null);try{if(!FL38.w)flInit();const n=++FL38.n;FL38.Q.set(n,r);FL38.w.postMessage({n,b,L:P.L,w:P.w,h:P.h})}catch(e){FL38.off=true;r(null)}});
// 다른 사냥꾼으로 나오는 주인공 그림(한 벌 10MB)도 같다. 내 주인공과 파티는 온전한 묶음을 쓴다(v38_light.js 의 lgMine 이 바꾼다)
// 필드 묶음을 받는다. 못 받으면 null (그러면 예전처럼 온전한 묶음)
async function flGet(k,z){const r=z.r;let p=null,b=null,ck=null;const e=!z.raw&&EXT.bk&&EXT.bk[r.id];
 if(e&&e.s==lzSig(r)){p=e.p;if(!flPlan(p))return null;b=await lzSlot(async()=>{const o=extOpt();o.cache='default';const a=await fetch(`${EXTD}baked/${e.f}?h=${e.h}`,o);return a.ok?a.blob():null});ck=[e.z]}
 else if(!z.raw){const c=await cutTx('readonly',s=>s.get(r.id)).catch(()=>null);if(c&&c.s==lzSig(r)&&c.b){p=c.p;b=c.b;ck=[c.z,()=>cutTx('readwrite',s=>s.delete(r.id))]}}
 const P=p&&b&&flPlan(p);if(!P)return null;const im=await flCut(b,P);if(!im)return null;if(!z.ck){z.ck=1;lzCheck(k,...ck)}FL38.made++;const q=lzRec({...p,fr:P.fr},im);q.lite=1;return q}
{const g0=async(k,z)=>wrSway(k,await g1(k,z)),g1=lzGet;lzGet=async function(k,z){if(z.wl){z.wl=0;if(!FL38.off&&!window.BAKE38)try{const q=wrSway(k,kndArt(k,await flGet(k,z)));if(q){if(z.lt&&z.lt!==q)lzShut(z.lt);z.lt=q;return q}}catch(e){}}FL38.full++;return g0(k,z)};
 const n0=extNeed;extNeed=function(k){const z=LZ&&LZ[k];if(z&&!z.p&&(k[1]!='_'||LG38.h0.test(k)&&!lgMine(k)))z.wl=1;try{return n0(k)}finally{if(z)z.wl=0}};
 const d0=lzDrop;lzDrop=function(k){const z=LZ[k],t=z&&z.lt,q=CUST0[k];if(z)z.lt=null;d0(k);if(t&&t!==q)lzShut(t)}}
// 전투에서 받은 온전한 묶음은 필드로 돌아온 뒤 받아 두었던 필드 묶음으로 되돌린다. 데리고 나가는 펫과 내 캐릭터, 파티원은 그대로 둔다
// (12-30: 내 캐릭터까지 되돌려서 v38_light.js 의 2초 일과 5초마다 번갈아 바꾸고 있었다. 옷이 벗겨졌다 돌아오고 전투에서 휘두르지 않던 까닭)
{const b0=lzBack;lzBack=function(){if(LZ===null||B||mode!='map'||!$('win').hidden)return;const own=S&&S.pets&&S.pets[S.act];for(const k in LZ){const z=LZ[k],q=CUST0[k];if(!z.lt||!q||q===z.lt||!q.ext||own&&k==own.id||LG38.h0.test(k)&&lgMine(k)||z.fp||z.raw||LZU.n-(q.fu||0)<4)continue;const t=z.lt;t.u=q.u;t.gc=q.gc;t.lm=q.lm;q.gc=q.lm=null;CUST0[k]=t;EXT.items[k]=t;lzShut(q);return}return b0()}}
// 데리고 나가는 펫은 미리 온전한 묶음으로 둔다
setInterval(()=>{try{if(LZ===null||!S||!S.pets||B||mode!='map'||mv)return;const o=S.pets[S.act],q=o&&CUST0[o.id];if(q&&q.lite){q.fu=LZU.n;extFull(o.id)}}catch(e){}},1500);
// 전투로 들어가는 검은 화면 동안 온전한 묶음도 조금 기다린다
{const e0=encIn;encIn=async function(foes,boss,opt){const ids=LZ===null?[]:[...new Set(foes.map(f=>f.id)),...Object.keys(LZ).filter(k=>LG38.h0.test(k)&&CUST0[k]&&CUST0[k].lite&&lgMine(k))].filter(k=>LZ[k]),w=Promise.race([Promise.all(ids.map(k=>extNeed(k).then(()=>extFull(k)))),LZTX(900)]).catch(()=>{});const d=await e0(foes,boss,opt);await w;return d}}

/* ---------- 걷는 그림과 꼬리 그림을 워커에서 만들기 ----------
   펫이나 사람이 처음 보는 방향으로 걸으면 여덟 장(gait)을 만드는데 PC 에서도 15ms, 폰에서는 60ms 넘게 걸려 그 순간 멈칫했다. 둘 수 있는 양(GTMB 32MB)도 열일곱 방향뿐이라
   필드를 10분쯤 다니면 가득 차서, 그때부터 방향을 틀 때마다 버리고 새로 만들었다. 이제 워커가 만들고(다 될 때까지 0.1초쯤은 서 있는 그림), 빈 둘레를 잘라 크기도 줄인다. 그림은 같다 */
const AW38={w:null,off:FL38.off,n:0,Q:new Map,S:0,MB:64,L:[],lj:0,gn:0,ln:0};
function awInit(){const src=`const document={createElement:()=>new OffscreenCanvas(1,1)},mkEl=()=>new OffscreenCanvas(1,1),LZU={n:0},GC=new Map,GF=${GF},VEC=${JSON.stringify(VEC)},LEGX={},bmOf=I=>I,LMF=${LMF},LMB={};let LG=null;
${findLegs.toString()};${GAIT0.toString()};${limbFind.toString()};${limbMake.toString()};
const cut=(I,x0,y0,w,h)=>{const o=new OffscreenCanvas(w,h);o.getContext('2d',{willReadFrequently:true}).putImageData(I,-x0,-y0);return o.transferToImageBitmap()};
onmessage=e=>{const m=e.data;try{if(m.t=='g'){if(m.no)LEGX.k=m.no;else delete LEGX.k;const G=gait('k',m.im,[0,0,m.w,m.h,m.ax,m.ay],m.d,m.man,new Map);m.im.close();if(!G)return postMessage({n:m.n,r:null});
 const W=G.cv[0].width,H=G.cv[0].height;let x0=W,y0=H,x1=-1,y1=-1;for(const I of G.cv){const s=new Uint32Array(I.data.buffer);for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++)if(s[i]>>>24){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
 if(x1<0){x0=y0=0;x1=y1=0}x0=Math.max(0,x0-1);y0=Math.max(0,y0-1);x1=Math.min(W-1,x1+1);y1=Math.min(H-1,y1+1);const cv=G.cv.map(I=>cut(I,x0,y0,x1-x0+1,y1-y0+1));postMessage({n:m.n,r:{cv,ax:G.ax-x0,ay:G.ay-y0,n:G.n,bob:G.bob}},cv)}
 else{LMB.k=m.fg;const it=limbMake({fr:[[0,0,m.w,m.h,m.ax,m.ay]],cv:m.im,map:[m.d]},0,'k');let q;do q=it.next();while(!q.done);m.im.close();const v=q.value;if(v.b)v.b=v.b.transferToImageBitmap();postMessage({n:m.n,r:v},v.b?[v.b]:[])}}catch(x){postMessage({n:m.n,e:String(x&&x.message||x)})}}`;
 const w=AW38.w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'}))),fail=t=>{AW38.off=true;console.warn('걷기 워커',t);for(const f of AW38.Q.values())f({e:t});AW38.Q.clear()};w.onerror=e=>fail(e.message);
 w.onmessage=e=>{const m=e.data,f=AW38.Q.get(m.n);AW38.Q.delete(m.n);if(m.e)console.warn('걷기 워커',m.e);f&&f(m)}}
// 한 칸을 떼어 워커에 보낸다
async function awAsk(src,x,y,w,h,o){if(!AW38.w)awInit();const im=await createImageBitmap(src,x,y,w,h);return new Promise(r=>{const n=++AW38.n;AW38.Q.set(n,r);AW38.w.postMessage({...o,n,im,w,h},[im])})}
{const g0=gait;gait=function(key,src,r,dir,man,M=GC){const v=M.get(key);if(v!==undefined){if(v)v.u=LZU.n;return v}if(AW38.off||window.BAKE38||!src||!(src.width>0))return g0(key,src,r,dir,man,M);
  M.set(key,0);const bad=()=>{if(M.get(key)===0)M.delete(key);if(++AW38.er>3)AW38.off=true};AW38.er=AW38.er|0;
  awAsk(src,r[0],r[1],r[2],r[3],{t:'g',ax:r[4],ay:r[5],d:dir,man:!!man,no:LEGX[key]||null}).then(m=>{if(m.e)return bad();const G=m.r;AW38.gn++;if(M.get(key)!==0){if(G)bmFree(G.cv);return}M.set(key,G);if(!G)return;const mb=G.cv.reduce((s,c)=>s+c.width*c.height/262144,0);G.u=LZU.n;AW38.L.push([M,key,G,mb]);AW38.S+=mb;
   if(AW38.S>AW38.MB){AW38.L.sort((a,b)=>a[2].u-b[2].u);while(AW38.L.length&&AW38.S>AW38.MB*.85&&AW38.L[0][2].u<LZU.n-2){const[N,k,o,b]=AW38.L.shift();if(N.get(k)===o)N.delete(k);AW38.S-=b;bmFree(o.cv)}}}).catch(bad);return 0}}
// 꼬리와 귀: 한 번에 하나씩 워커에 맡긴다. 스물네 칸까지 둔다(펫 셋이 여덟 방향)
{const l0=limbRun;limbRun=function(){if(AW38.off)return l0();const j=LMQ.shift();if(!j){LMR=0;return}const[q,i,id]=j,M=q.lm,f=q.fr[i],nx=()=>setTimeout(limbRun,30);if(!M||!f||!q.cv||!(q.cv.width>0))return nx();
  const c=f.cv;awAsk(c||q.cv,c?0:f[0],c?0:f[1],c?c.width:f[2]|0,c?c.height:f[3]|0,{t:'l',ax:f[4],ay:f[5],d:q.map[i]||'sw',fg:LMB[id]??'t'}).then(m=>{const v=m.e?{P:[]}:m.r;v.t=performance.now();AW38.ln++;if(M.get(i)!==0){if(v.b)bmFree([v.b]);return}M.set(i,v);if(v.P.length)LMC.add([{lm:M},i]);
   if(LMC.size>24){let o=null;for(const e of LMC){const t=e[0].lm.get(e[1]);if(!t){LMC.delete(e);continue}if(!o||t.t<o[1])o=[e,t.t,t]}if(o){o[0][0].lm.delete(o[0][1]);LMC.delete(o[0]);if(o[2].b&&o[2].b.close)bmFree([o[2].b])}}}).catch(()=>{if(M.get(i)===0)M.set(i,{P:[]})}).finally(nx)}}
// 묶음을 비웠다가 다시 받아도 만들어 둔 걷는 그림은 그대로 이어 쓴다
{const d0=lzDrop;lzDrop=function(k){const z=LZ[k],q=CUST0[k];if(z&&q&&k[1]!='_')z.kp=[q.gc,q.lm];d0(k)};const g0=lzGet;lzGet=async function(k,z){const q=await g0(k,z);if(q&&z.kp&&!q.gc&&!z.raw){q.gc=z.kp[0];q.lm=z.kp[1]}z.kp=null;return q}}

/* ---------- 탄 자리 맞추기 ---------- 다른 사냥꾼이 처음 보는 펫을 타고 나오면 자리를 재느라(rideFix) 폰에서 0.1초 넘게 멈췄다. 가만히 서 있을 때 하나씩 재고, 잰 값은 이 기기에 적어 두어 다시 재지 않는다 */
const RF38={v:3,at:0,t:0,on:0};
const rfWait=m=>{if(B||mode!='map'||window.BAKE38||!RF38.on||S&&S.pets&&S.pets.includes(m))return false;const t=performance.now();if(mv||t-RF38.at<700)return true;RF38.at=t;return false};
const rfSave=()=>{if(RF38.t||window.BAKE38)return;RF38.t=setTimeout(()=>{RF38.t=0;const L=[...RFX].slice(-1500);cutTx('readwrite',s=>s.put({v:RF38.v,L},'_rfx')).catch(()=>{})},4000)};
cutTx('readonly',s=>s.get('_rfx')).then(d=>{if(d&&(d.v==RF38.v||d.v<3))for(const[k,o]of d.L)if(!RFX.has(k)&&!(d.v<3&&V38.size&&V38.size.z[k.split('|')[0]]))RFX.set(k,o)}).catch(()=>{}).finally(()=>{RF38.on=1});

/* ---------- 자동 진행의 길 찾기 ---------- 칸마다 여덟 번씩 되묻던 것을 한 번만 묻고, 줄 세우기를 숫자 배열로 해서 몇 배 빠르다
   덜 꺾이게(01-02, 할 일 0-20): 지도가 마름모라 비스듬한 칸(a==b)이 화면에서는 똑바로 위아래다. 이 걸음은 양옆 가운데 하나만 비어도 간다(손으로 걸을 때와 같다. 전에는 둘 다 비어야 해서 좁은 계단을 왼쪽 위, 오른쪽 위로 번갈아 밟았다). 방향이 바뀔 때마다 TURN 만큼 더 쳐서, 길이가 비슷하면 곧은 길을 고른다 */
const TURN40=.3,side40=(a,b,p,q)=>!a||!b||(a==b?p||q:p&&q);
{const p0=aqPath,NB=[];for(const[a,b]of D8)NB.push([a,b,a&&b?1.42:1]);aqPath=function(M,tx,ty,adj){if(S.x%1||S.y%1){S.x=Math.round(S.x);S.y=Math.round(S.y)}const m=M.m,w=m[0].length,h=m.length,N=w*h,D=new Float64Array(N).fill(1e9),P=new Int32Array(N).fill(-1),W=new Int8Array(N).fill(-1),C=new Float32Array(N).fill(-2),s=S.y*w+S.x,g=ty*w+tx;
 for(const n of M.npcs)if(!(n.hide&&n.hide())){const r=n.big|0;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(n.x+a>=0&&n.x+a<w&&n.y+b>=0&&n.y+b<h)C[(n.y+b)*w+n.x+a]=-1}for(const e of M.exits){const k=e.y*w+e.x;if(k!=g)C[k]=-1}
 const zc=new Map,co=(x,y)=>{const k=y*w+x;let v=C[k];if(v!=-2)return v;const t=m[y][x];if(t!==0&&t!==2&&t!==4)v=-1;else if(!M.land)v=0;else{const z=zkey(x,y);v=zc.get(z);if(v==null){v=z&&zshut(MAPS[z])?-1:zHigh(z)?6:0;zc.set(z,v)}}return C[k]=v};
 let HK=new Int32Array(4096),HC=new Float64Array(4096),n=0;const push=(c,k)=>{if(n==HK.length){const a=new Int32Array(n*2),b=new Float64Array(n*2);a.set(HK);b.set(HC);HK=a;HC=b}let i=n++;while(i){const p=i-1>>1;if(HC[p]<=c)break;HC[i]=HC[p];HK[i]=HK[p];i=p}HC[i]=c;HK[i]=k};
 D[s]=0;push(0,s);let end=-1;while(n){const c=HC[0],k=HK[0];n--;if(n){const lc=HC[n],lk=HK[n];let i=0;for(;;){let a=i*2+1;if(a>=n)break;if(a+1<n&&HC[a+1]<HC[a])a++;if(lc<=HC[a])break;HC[i]=HC[a];HK[i]=HK[a];i=a}HC[i]=lc;HK[i]=lk}
  if(c>D[k])continue;const x=k%w,y=k/w|0;if(adj?Math.max(Math.abs(x-tx),Math.abs(y-ty))==+adj:k==g){end=k;break}
  for(let i=0,w0=W[k];i<8;i++){const[a,b,l]=NB[i],X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const q=co(X,Y);if(q<0||a&&b&&!side40(a,b,co(X,y)>=0,co(x,Y)>=0))continue;const j=Y*w+X,v=c+l*(M.land&&m[Y][X]!=4?1.3:1)+q+(w0<0||w0==i?0:TURN40);if(v<D[j]){D[j]=v;P[j]=k;W[j]=i;push(v,j)}}}
 if(end<0)return null;const o=[];for(let k=end;k!=s&&k>=0;k=P[k])o.push([k%w,k/w|0]);return o.reverse()};window.AQP0=p0}
/* 눌러서 가는 길: 전과 같은 걸음 수로 가되, 그 가운데 가장 짧고 덜 꺾이는 길을 고른다. 먼저 걸음 수를 재고(G), 그 길들 위에서만 들어온 방향마다 길이를 잰다(L) */
route=function(tx,ty,adj,cap=6000){const M=MAPS[S.map],m=M.m,w=m[0].length,h=m.length,N=w*h,G=new Int32Array(N).fill(-1),O=new Int8Array(N),Q=new Int32Array(N),A=new Int32Array(N);let n=1,best=0,bs=1e9;
 const ok=(x,y)=>{if(x<0||y<0||x>=w||y>=h)return false;const k=y*w+x;return(O[k]||(O[k]=okT(M,x,y)?1:-1))>0};G[Q[0]=Math.round(S.y)*w+Math.round(S.x)]=0;
 for(let i=0;i<n&&i<cap;i++){const k=Q[i],x=k%w,y=k/w|0,d=adj?(Math.max(Math.abs(x-tx),Math.abs(y-ty))==+adj?0:99):Math.hypot(x-tx,y-ty),sc=d+i*1e-4;if(sc<bs){bs=sc;best=i}if(d==0)break;
  for(const[a,b]of D8){const X=x+a,Y=y+b,j=Y*w+X;if(!ok(X,Y)||G[j]>=0||!side40(a,b,ok(X,y),ok(x,Y)))continue;G[j]=G[k]+1;A[j]=n;Q[n++]=j}}
 if(adj&&bs>=99)return null;const L=new Float64Array((best+1)*8).fill(1e9),F=new Int8Array((best+1)*8).fill(-1),prev=(k,i)=>{const[a,b]=D8[i],x=k%w,y=k/w|0,X=x-a,Y=y-b,j=Y*w+X;return X>=0&&Y>=0&&X<w&&Y<h&&G[j]>=0&&G[j]==G[k]-1&&side40(a,b,ok(x,Y),ok(X,y))?j:-1};
 for(let q=1;q<=best;q++)for(let i=0;i<8;i++){const j=prev(Q[q],i);if(j<0)continue;const l=i<4?1:1.42,p=A[j]*8;if(!G[j]){L[q*8+i]=l;continue}for(let e=0;e<8;e++){const v=L[p+e]+l+(e==i?0:TURN40);if(v<L[q*8+i]){L[q*8+i]=v;F[q*8+i]=e}}}
 const out=[];let k=Q[best],i=0;for(let e=1;e<8;e++)if(L[best*8+e]<L[best*8+i])i=e;while(G[k]>0){out.push([k%w,k/w|0]);const e=F[A[k]*8+i];k=prev(k,i);i=e}return out.reverse()}
