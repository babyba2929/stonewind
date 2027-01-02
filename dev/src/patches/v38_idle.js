/* ---------- 기다리는 펫과 사람이 살아 있게 ---------- (2027-01-02 사용자, 추가할 일 0-111). 값은 data/v38_move.js 한곳
   1. 숨쉬기: 발은 땅에 붙이고 위로 갈수록 오르내린다. 그릴 때 그림판을 아주 조금 늘이고 기울일 뿐이라 그림이 늘지 않고 무겁지 않다. 또렷한 도트를 그대로 늘이면 가로줄이 떨리므로 g 에 그리는 사람과 펫은 부드럽게 줄여 그린다(idS)
   2. 몸짓: 네다섯 초에서 열 초에 한 번, 서 있는 펫 하나가 짧게. 있는 동작 그림의 칸을 빌려 쓰고, 칸마다 다른 발의 자리를 맞춘다(footX)
   3. 시작할 때 상대가 차례로 소리치고(보스는 크게), 체력이 셋에 하나 아래면 움츠린 칸으로 서서 가쁘게 쉬고, 곁의 짝이 쓰러지면 움찔한 뒤 소리친다
   전투의 차례를 기다리게 하지 않는다: 몸짓은 그리기만 바꾸고, 움직여야 하면 그 자리에서 끊긴다. 움직임 줄이기와 화면 품질 「빠르게」에서는 하지 않는다 */
const IDL=(()=>{const M=V38.move,K=V38.kind;if(!M)return null;let U=null,N=0,FG=null,FN=0,FC=[],FX=null;const TAU=Math.PI*2,off=()=>reduce||UI.q>1||window.BAKE38,rn=(a,b)=>a+Math.random()*(b-a),AC={a:'attack',h:'hit',r:'victory',d:'death'},
 kd=id=>K&&K.of&&K.of[id],br=id=>{const b=M.br[kd(id)];if(b)return b;const z=Math.max(.5,Math.min(2.2,(SP[id]?SP[id].z:1)*1.1));return[.4+z,.05-.014*z,.02]},hj=k=>{let h=0;for(let i=0;i<k.length;i++)h=h*31+k.charCodeAt(i)|0;return(h>>>0)%997/997};
 // 그림판을 발을 축으로 늘이고 기울인다. a 세기(0~1), q 눌림, f 숨의 빠르기
 const pose=(c,x,y,[T,d,s],j,a,q=0,f=1)=>{const p=TAU*(performance.now()/1e3/(T*f)+j),b=Math.sin(p)*a,w=Math.sin(p/2+j*TAU)*s*.75*a;c.translate(x,y);c.transform(1+d*.5*b+q*.5,0,w,1+d*b-q,0,0);c.translate(-x,-y)};
 // 칸에서 발의 가운데가 기준점에서 얼마나 떨어졌나 (그림의 점)
 const footX=(q,i)=>{const C=q.ft||(q.ft=new Map),v=C.get(i);if(v!=null)return v;let o=0;try{const f=q.fr[i],n=3,w=Math.max(1,Math.round(f[2]/n)),h=Math.max(1,Math.round(f[3]/n)),cv=FX||(FX=document.createElement('canvas'));cv.width=w;cv.height=h;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f.cv?f.cv.width:f[2],f.cv?f.cv.height:f[3],0,0,w,h);const D=x.getImageData(0,0,w,h).data;let y1=-1,a=0,l=w,r=0;for(let y=h-1;y>=0&&y1<0;y--)for(let X=0;X<w;X++)if(D[(y*w+X)*4+3]>120){y1=y;break}for(let y=Math.max(0,y1-Math.round(h*.1));y<=y1;y++)for(let X=0;X<w;X++)if(D[(y*w+X)*4+3]>120){a++;if(X<l)l=X;if(X>r)r=X}if(a)o=(l+r)/2*n-f[4]}catch(e){}C.set(i,o);return o};
 // 몸짓의 지금: [그림, 칸, 눌림] 또는 null(끝)
 const at=(G,tm)=>{let e=(tm-G.t0)/1e3;if(e<0)return['',0,0];let s=0,q=0,o=null;const e0=e;for(const[a,i,d]of G.L){if(a||G.nod)for(const k of[s,s+d])q=Math.max(q,M.sq[0]*Math.max(0,1-Math.abs(e0-k)/M.sq[1]));if(!o&&e0<s+d)o=[a,i];s+=d}if(!o&&e0<s+M.sq[1])o=['',0];return o&&[o[0],o[1],q-(G.big&&o[0]?G.big*Math.sin(Math.min(1,e0/s)*Math.PI):0),e0]};
 const has=(id,a)=>{const q=CUST[id];return!!(q&&q.act&&q.act.some((v,i)=>v==a&&q.fr[i]&&q.map[i]))},NOD={nod:1,L:[['',0,.26],['',0,.3],['',0,.26]]},mkG=(id,L,t0,o={})=>{const a=L&&L.every(e=>!e[0]||has(id,AC[e[0]]));return{t0,...(a?{L}:NOD),...o}};
 // 동작 그림의 칸을 고르는 CAT (drawCust 의 셈과 같은 꼴)
 const pick1=(a,i)=>{CA=AC[a];CAT=a=='a'?[32,97,162,227][i]:0};
 const shiftX=(id,d,a,i,k)=>{const q=CUST[id];if(!q)return 0;const A=frameOf(q,d,'idle',0),Z=frameOf(q,d,AC[a],i);if(Z[3]!=AC[a])return 0;const u=refH(id)/q.H*q.o.s*k,v=((A[1]?-1:1)*footX(q,A[4])-(Z[1]?-1:1)*footX(q,Z[4]))*u,m=A[0][2]*u*.3;return Math.max(-m,Math.min(m,v))};
 /* ----- 전투 ----- drawBattle 이 하나를 그리기 앞에 부른다 */
 const low=(u,b)=>{if(!b.lo||b.lo[0]!=u.hp)b.lo=[u.hp,u.hp>0&&u.hp<st(u).mhp*M.tired];return b.lo[1]};
 const unit=(u,b,tm,bk,ak,jo)=>{U=null;if(off())return;const ok=u.hp>0&&bk<0&&!(ak>=0&&ak<640)&&tm-b.fl>=360&&!jo[0]&&!jo[1]&&!jo[3]&&!(b.cs40>tm)&&!(tm-b.lt<320);if(!ok){b.is=tm;b.ig=null;b.ok=0;return}b.ok=1;if(b.ij==null){b.ij=Math.random();b.is=b.is||tm}
  let g=b.ig&&at(b.ig,tm);if(b.ig&&!g)b.ig=null;U={u,b,lo:low(u,b),g,a:Math.min(1,(tm-b.is)/350)}};
 const beast=u=>!u.hero&&u.id!='h38'&&!u.hk&&!u.gh38&&SP[u.id];
 const tick=tm=>{if(off()||!B.jt)return;const Z=B.i11||(B.i11={nx:0});if(!Z.nx){if(tm-B.jt<640)return;Z.nx=tm+rn(M.wait[0],M.wait[1]);if(tm-B.jt<3e3){let n=0;for(const u of B.foes)if(beast(u)&&u.hp>0){const b=bx(u),bs=B.boss&&!n;b.ig=mkG(u.id,[['r',0,bs?M.boss[0]:M.meet[0]]],tm+n*M.meet[1],bs?{big:M.boss[1]}:{});n++}}return}
  const our=[...B.pets,...bExU().filter(u=>!u.hero)];for(const L of[B.foes,our])for(const u of L){const b=bx(u);if(u.hp>0){b.idd=0;continue}if(b.idd)continue;b.idd=1;let o=null,d=1e9;for(const v of L){const q=bx(v),e=Math.abs(q.x-b.x);if(v!=u&&v.hp>0&&beast(v)&&e<d){d=e;o=v}}if(o)bx(o).ig=mkG(o.id,[['h',0,M.fell[1]],['r',0,M.fell[2]]],tm+M.fell[0])}
  if(B.won||tm<Z.nx)return;const C=[...B.foes,...our].filter(u=>{const b=bx(u);return beast(u)&&u.hp>0&&b.ok&&!b.ig&&tm-b.is>700&&!low(u,b)&&!(typeof hold100=='function'&&hold100(u))});if(!C.length){Z.nx=tm+600;return}let u=C[Math.random()*C.length|0];if(u==Z.la&&C.length>1)u=C[(C.indexOf(u)+1)%C.length];Z.la=u;bx(u).ig=mkG(u.id,M.act[kd(u.id)],tm);Z.nx=tm+rn(M.wait[0],M.wait[1])};
 /* ----- 들판 ----- 가까이 보이는 것만. 몸짓은 한 번에 하나 */
 const near=x=>{const v=W/ZM;return Math.abs(x+cam.x-v/2)<v*M.near},own=(x,y)=>HP37&&Math.abs(x-HP37.x)<2&&Math.abs(y-HP37.y)<8,amp=me=>me?Math.max(0,Math.min(1,(performance.now()-mvEnd)/400)):1;
 const fieldG=(id,x,y,d)=>{const tm=performance.now(),k=id+(x|0)+','+(y|0);if(FG&&FG.k==k){const g=at(FG,tm);if(g)return g;FG=null;FN=tm+rn(M.wait[0],M.wait[1])}if(!FG){if(!FN)FN=tm+rn(2500,6e3);if(tm>FN-400)FC.push([k,id,d])}if(!FG&&tm>FN&&FC.length){const[k2,i2,d2]=FC[Math.random()*FC.length|0];FC=[];const o=/^(se|e|s|nw|n)$/.test(d2);FG={k:k2,...mkG(i2,o?M.act[kd(i2)]:null,tm)};if(own(x,y)||S.pets.some(p=>p.id==i2)){const q=CUST[i2];if(q&&q.lite)extFull(i2)}}return null};
 const run=(f,T,A)=>{N++;try{return f.apply(T,A)}finally{N--}},hold=(c,f,T,A,go)=>{c.save();try{go();return run(f,T,A)}finally{c.restore()}};
 {const m0=mon;mon=function(c,id,x,y,s,dir,t,white,noSh,back,d8,ph){const A=arguments;
   // 이겼을 때: 우리 펫이 한 마리씩 어긋나게 한 번 소리치고, 그 뒤로는 숨을 쉰다
   if(B&&B.won&&c===g&&!N&&CA=='victory'&&U&&U.u.id==id&&!U.u.hero&&!off()){const i=[...B.pets,...bExU().filter(u=>!u.hero)].indexOf(U.u),G={L:[[B.boss?'r':'',0,M.win]],t0:B.won+Math.max(0,i)*M.meet[1]},z=at(G,t);CA=null;try{return hold(c,m0,this,A,()=>{pose(c,x,y,br(id),U.b.ij,1,z?z[2]:0);if(z&&z[0]&&has(id,'victory'))pick1('r',0)})}finally{CA=null}}
   if(c!==g||N||CA||ph!=null||typeof id!='string'||id[1]=='_'||off()||!SP[id])return m0.apply(this,A);const d=d8||(back?'n':'s')+(dir<0?'w':'e');
   if(B){const u=U;if(!u||u.u.hero||u.u.id!=id)return m0.apply(this,A);const G=u.g&&u.g[0]?u.g:u.lo&&has(id,'hit')&&!(u.g&&u.b.ig&&u.b.ig.nod)?['h',0,0]:null,sh=G?shiftX(id,d,G[0],G[1],s*SP[id].z*1.1):0,q=u.g?u.g[2]:0;try{return hold(c,m0,this,A,()=>{if(sh)c.translate(sh,0);pose(c,x,y,br(id),u.b.ij,u.a,q,u.lo?M.fast:1);if(G)pick1(G[0],G[1])})}finally{CA=null}}
   if(mode=='menu'||!near(x))return m0.apply(this,A);const me=fol&&S.pets[S.act]&&id==S.pets[S.act].id&&Math.hypot(x-HP37.x,y-HP37.y)<70,G=fieldG(id,x,y,d),sh=G&&G[0]?shiftX(id,d,G[0],G[1],s*SP[id].z*1.1):0;try{return hold(c,m0,this,A,()=>{if(sh)c.translate(sh,0);pose(c,x,y,br(id),hj(id+(x|0)),amp(me),G?G[2]:0);if(G&&G[0])pick1(G[0],G[1])})}finally{CA=null}}}
 {const p0=person;person=function(c,x,y,dir,t,p,walk,s,sit,hd,ps){const A=arguments;if(c!==g||N||CA||ps||sit||typeof walk=='number'||off()||!p)return p0.apply(this,A);if(B){const u=U;if(!u||!(u.u.hero||u.u.id=='h38'))return p0.apply(this,A);return hold(c,p0,this,A,()=>pose(c,x,y,M.man,u.b.ij,u.a,0,u.lo?M.fast:1))}if(mode=='menu'||!near(x))return p0.apply(this,A);const me=p===PAL&&own(x,y);return hold(c,p0,this,A,()=>pose(c,x,y,M.man,me?0:hj((p.k||'')+(x|0)),amp(me)))}}
 // 탄 모습: 펫과 사람이 함께 오르내린다
 {const r0=rider;rider=function(c,m,x,y,...r){const A=arguments,wk=A[11];if(c!==g||N||CA||off()||wk!=null||!m||!SP[m.id])return r0.apply(this,A);if(B){const u=U;return u?hold(c,r0,this,A,()=>pose(c,x,y,br(m.id),u.b.ij,u.a,0,u.lo?M.fast:1)):r0.apply(this,A)}if(mode=='menu'||!near(x))return r0.apply(this,A);const me=own(x,y);return hold(c,r0,this,A,()=>pose(c,x,y,br(m.id),me?0:hj(m.id+(x|0)),amp(me)))}}
 {const r0=rideBat;rideBat=function(c,m,x,y){const A=arguments,u=U;return c===g&&!N&&u&&!off()&&!(B.won&&B.chr)?hold(c,r0,this,A,()=>pose(c,x,y,br(m.id),u.b.ij,u.a,0,u.lo?M.fast:1)):r0.apply(this,A)}}
 {const d0=drawBattle;drawBattle=function(tm){U=null;try{tick(tm)}catch(e){console.warn('idle',e)}try{return d0.apply(this,arguments)}finally{U=null}}}
 /* ----- 펫 창의 큰 그림 ----- 숨은 CSS 로(다시 그리지 않는다), 몸짓은 칸을 바꿔 그린다. 칸이 바뀌어도 크기와 발이 그대로이게 모든 칸을 한 네모로 잰다 */
 // 창에서만 쓰는 원본 크기의 칸 둘(선 모습과 몸짓): ext/baked/big_<펫>.webp. 전투에서 쓰는 묶음이 원본보다 작은 펫에만 있다(bake_ext.js 가 만든다)
 const BG={},bigArt=id=>{const m=EXT.bk&&EXT.big&&EXT.big[id],z=LZ&&LZ[id];if(!m||!z||z.raw||EXT.usr&&EXT.usr.has(z.r.id)||m.s!=lzSig(z.r))return{};if(!BG[id]){const v=BG[id]={};v.p=(async()=>{const o=extOpt();o.cache='default';const a=await fetch(`${EXTD}baked/${m.f}?h=${m.h}`,o);if(!a.ok)throw 0;v.q=lzRec(m.p,await lzImg(await a.blob()));const k=Object.keys(BG);if(k.length>8){const d=k.find(j=>j!=id&&BG[j].q);if(d){try{BG[d].q.cv.close()}catch(e){}delete BG[d]}}})().catch(()=>{v.bad=1})}return BG[id]};
 const big=(c,x,id)=>{const G0=bigArt(id);if(G0.p&&!G0.q&&!G0.bad)G0.p.then(()=>{if(G0.q&&c.isConnected)c.replaceWith(petBig(id))});const Z=c.width,q=G0.q||CUST[id],q0=CUST0[id];if(!q||!SP[id]||window.BAKE38)return false;if(G0.q)CUST0[id]=G0.q;try{return big0(c,x,id,G0.q)}finally{if(G0.q){if(q0)CUST0[id]=q0;else delete CUST0[id]}}};
 const big0=(c,x,id,hi)=>{const Z=c.width,q=CUST0[id];const L=M.act[kd(id)],I=[['',0],...(L||[]).filter(e=>e[0]&&has(id,AC[e[0]]))],O=432,o=document.createElement('canvas');o.width=o.height=O;const y=o.getContext('2d',{willReadFrequently:true}),s0=1.5/SP[id].z,P={};let x0=O,y0=O,x1=0,y1=0,I0=null;
  const put=(t,a,i)=>{const sh=a?shiftX(id,'se',a,i,s0*SP[id].z*1.1):0;if(a)pick1(a,i);try{mon(t,id,O/2+sh,O*.8,s0,1,0,false,true)}finally{CA=null}};
  // 먼저 작게 그려 크기를 재고, 그다음 원본 칸에서 이 그림판의 진짜 크기로 한 번에 그린다 (두 번 크기를 바꾸면 선이 깨진다. 0-122)
  for(const[a,i]of I){if(P[a+i])continue;P[a+i]=1;y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,O,O);put(y,a,i);if(window.noSh38)noSh38(o);const D=y.getImageData(0,0,O,O).data;let a0=O,b0=O,a1=0,b1=0;for(let Y=0;Y<O;Y+=2)for(let X=0;X<O;X+=2)if(D[(Y*O+X)*4+3]>150){if(X<a0)a0=X;if(X>a1)a1=X;if(Y<b0)b0=Y;if(Y>b1)b1=Y}if(a1<=a0)return false;if(!I0)I0=[a1-a0+2,b1-b0+2,(a0+a1)/2,a0,a1];else if(Math.max(I0[3]-a0,a1-I0[4])>I0[0]*.34){P[a+i]=0;continue}/* 칸의 몸이 선 모습보다 너무 커서 창을 넘친다: 이 창에서는 숨만 쉰다 */x0=Math.min(x0,a0);y0=Math.min(y0,b0);x1=Math.max(x1,a1);y1=Math.max(y1,b1)}
  x0-=2;y0-=2;x1+=2;y1+=2;const w=x1-x0+2,h=y1-y0+2,z0=Math.min(Z*.86/I0[0],Z*.86/I0[1]),z=Math.max(z0*.86,Math.min(z0,Z*.99/w,Z*.94/h)),mx=Z*.99/w>=z?(x0+x1)/2*.5+I0[2]*.5:I0[2];/* 몸짓의 칸이 커도 선 모습은 많이 작아지지 않는다 */for(const[a,i]of I){if(P[a+i]!==1)continue;const t=document.createElement('canvas');t.width=t.height=Z;const k=t.getContext('2d',{willReadFrequently:true});k.imageSmoothingQuality='high';k.setTransform(z,0,0,z,Z/2-mx*z,Z*.95-h*z-y0*z);put(k,a,i);if(window.noSh38)noSh38(t);P[a+i]=t}
  const dr=s=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,Z,Z);x.drawImage(s,0,0)};dr(P['0']);
  if(off()||!c.animate)return true;const[T,d,s]=br(id),f=(e,r)=>`scale(${1+d*.5*e},${1+d*e}) skewX(${(r*s*43).toFixed(2)}deg)`;c.animate([{transform:f(-1,0)},{transform:f(1,1)},{transform:f(-1,0)},{transform:f(1,-1)},{transform:f(-1,0)}].map(e=>({...e,easing:'ease-in-out'})),{duration:T*2e3,iterations:1/0});
  const go=()=>{if(!c.isConnected)return;if(!hi&&CUST[id]&&CUST[id].lite&&L){extFull(id).then(()=>{if(c.isConnected&&!CUST[id].lite)c.replaceWith(petBig(id))});return}let t=0;if(L&&I.length>1)for(const[a,i,n]of L){setTimeout(()=>c.isConnected&&P[a+i]&&dr(P[a+i]),t);t+=n*1e3}setTimeout(()=>c.isConnected&&dr(P['0']),t);setTimeout(go,t+rn(3200,7e3))};setTimeout(go,!hi&&CUST[id].lite?500:rn(1600,3e3));return true};
 return{unit,tick,big,bigArt,footX,shiftX,at,br,kd,get u(){return U},get fg(){return FG},set fn(v){FN=v},M}})();
// 사람과 펫은 화면에 부드럽게 그린다(숨쉬며 조금씩 늘어나도 가로줄이 떨리지 않게)
// 창과 도감처럼 다른 그림판에 그릴 때는 언제나 부드럽게(0-122)
function idS(c,id){return!(id[0]=='o'&&id[1]=='_')&&(c!==g?!!window.ID11||!!window.BAKE38:!!window.ID11&&!(UI.q>1))}
window.ID11=!!IDL;

/* ----- 전투는 화면의 진짜 점으로 ----- (0-122) 그림판은 들판이 무거워 폭 1920 까지만 만들고 브라우저가 늘려 보였다(배율 3 인 폰에서 1.34배). 전투는 그릴 것이 적으니 화면의 점 그대로 만든다
   느린 폰(한 장에 24ms 넘게)에서는 그 자리에서 전의 크기로 돌아가고 이번에 켜 둔 동안은 다시 하지 않는다 */
var HB122=0,HBO=0;
{const T={n:0,t:0,l:0};const d0=drawBattle;drawBattle=function(tm){if(!HB122&&!HBO){HB122=1;T.n=T.t=T.l=0;fit()}const n=performance.now();if(HB122&&T.l&&n-T.l<200){T.n++;T.t+=n-T.l;if(T.n==90){if(T.t/90>24){HB122=0;HBO=1;fit()}T.n=T.t=0}}T.l=n;return d0.apply(this,arguments)};
 const m0=drawMap;drawMap=function(){if(HB122){HB122=0;fit()}return m0.apply(this,arguments)}}
