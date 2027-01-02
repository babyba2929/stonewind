/* ---------- 땅 조각을 워커에서 만들기 ----------
   걸으면 앞쪽의 땅 조각(256×128)을 1초에 대여섯 개씩 새로 만든다. 하나에 PC 에서도 16ms(많으면 49ms) 걸려, 화면을 그리는 쪽에서 하면 폰에서는 걷는 내내 끊긴다.
   그래서 무엇을 그릴지(landOps)만 여기서 정하고 그리는 일(landPaint)은 워커에 맡긴다. 다 된 조각은 ImageBitmap 으로 돌아온다. 아직 없는 자리는 지도 그림을 늘려 깐다(landRough).
   화면에 보이는 것부터, 그다음 걷는 쪽 둘레를 미리 부탁한다. 한 번에 LW38.max 개까지만 맡겨 순서를 바로 바꿀 수 있게 한다
   워커나 OffscreenCanvas 가 없거나 탈이 나면(off) 예전처럼 그 자리에서 만든다 */
const LW38={w:null,off:typeof Worker!='function'||typeof OffscreenCanvas!='function'||typeof createImageBitmap!='function',ver:1,tex:new Map,run:new Map,max:3,made:0,lx:0,ly:0,dx:0,dy:0,ms:0};
const lwClose=e=>{if(e&&e.c&&e.c.close)try{e.c.close()}catch(x){}};
LCHUNK.clear=function(){for(const e of this.values())lwClose(e);LW38.ver++;LW38.run.clear();Map.prototype.clear.call(this)};
function lwInit(){const src=`const lh=${lh.toString()};const patM=${patM.toString()};${landPaint.toString()};${landBlob.toString()};const LCW=${LCW},LCH=${LCH},LQ=${LQ},LOV=${LOV},W0=Math.round((LCW+LOV)*LQ),H0=Math.round((LCH+LOV)*LQ),T={};let out,scr,blob,x,z;
onmessage=e=>{const m=e.data;try{if(m.tex){T[m.tex]={im:m.im};return}const t0=performance.now();if(!out){out=new OffscreenCanvas(W0,H0);scr=new OffscreenCanvas(W0,H0);blob=landBlob(new OffscreenCanvas(48,48));const c={willReadFrequently:true};x=out.getContext('2d',c);z=scr.getContext('2d',c)}
x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W0,H0);landPaint(m.D,{x,z,scr,blob,pat:(q,k)=>{const t=T[k];if(!t.p){t.p=q.createPattern(t.im,'repeat');t.p.setTransform(patM(k))}return t.p},img:k=>T[k]&&T[k].im,lh,LCW,LCH,LQ,LOV});const im=out.transferToImageBitmap();postMessage({k:m.k,ver:m.ver,im,ms:performance.now()-t0},[im])}catch(err){postMessage({k:m.k,ver:m.ver,err:String(err&&err.message||err)})}}`;
 const w=LW38.w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));w.onerror=e=>{LW38.off=true;LW38.run.clear();console.warn('땅 워커',e.message)};
 w.onmessage=e=>{const m=e.data;if(m.err){LW38.off=true;LW38.run.clear();console.warn('땅 워커',m.err);return}if(m.ver!=LW38.ver){m.im.close();return}LW38.run.delete(m.k);LW38.made++;LW38.ms+=m.ms;const o=LCHUNK.get(m.k);if(o)lwClose(o);LCHUNK.set(m.k,{c:m.im,t:LTICK})}}
// 무늬를 까는 크기와 방향. 예전 무늬는 칸을 따라 기울고, 새 무늬(w5_)는 화면 방향 그대로 선다
const patM=k=>k.slice(0,3)=='w5_'?new DOMMatrix([.01125,-.01125,.0225,.0225,0,0]):new DOMMatrix().scale(1/44);
// 무늬 그림을 한 번만 보낸다. 바닥 그림을 바꾸면(TEXV) 이름에 판 번호가 붙어 새로 보낸다
function lwTex(k){const n=k+'#'+LTV;let p=LW38.tex.get(n);if(!p){p=createImageBitmap(landIm0(k)).then(im=>{LW38.w.postMessage({tex:n,im},[im])});LW38.tex.set(n,p)}return p}
const landIm0=k=>k.slice(0,3)=='w5_'&&!IM[k]?(w5Load(),landIm0(W5.OLD[k])):({sea:IM.sea,dry:IM.dryland,volc:IM.volcanic,rock:IM.rock})[k]||(k=='sea'?tintIm(IM.water,'#1668c8',.4):k=='dry'?tintIm(IM.sand,'#c8962c',.36):k=='volc'?tintIm(IM.stone,'#8a3f22',.46):k=='rock'?tintIm(IM.stone,'#b9b4a8',.38):k=='pave'?(IM.pave||IM.cpath):k=='plaza'?IM.sand:IM[k]);
function lwAsk(i,j){const k=i+','+j,ver=LW38.ver;if(LW38.run.has(k))return;const D=landOps(i,j);if(D.cliff){LCHUNK.set(k,{c:landChunk(i,j,D),t:LTICK});LW38.sync=LTICK;return}
 LW38.run.set(k,1);const need=new Set;for(const o of D.ops)for(let n=1;n<o.length;n++)if(typeof o[n]=='string'&&o[n][0]=='@'){need.add(o[n].slice(1));o[n]+='#'+LTV}
 Promise.all([...need].map(lwTex)).then(()=>{if(ver==LW38.ver)LW38.w.postMessage({k,ver,D})}).catch(e=>{LW38.off=true;LW38.run.clear();console.warn('땅 무늬',e)})}
// 보이는 조각을 깔고 모자란 것을 부탁한다. 워커를 못 쓰면 false (예전 방식으로)
function landWk(i0,i1,j0,j1){const Q=LW38;if(Q.off||window.VLBAKE||window.BAKE38)return false;if(!Q.w)try{lwInit()}catch(e){Q.off=true;return false}
 const dx=cam.x-Q.lx,dy=cam.y-Q.ly;Q.lx=cam.x;Q.ly=cam.y;if(Math.abs(dx)+Math.abs(dy)>.3){Q.dx=Math.sign(Math.round(-dx*4));Q.dy=Math.sign(Math.round(-dy*4))}
 const miss=[];for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const e=LCHUNK.get(i+','+j);if(e){e.t=LTICK;g.drawImage(e.c,i*LCW,j*LCH,LCW+LOV,LCH+LOV)}else{landRough(i,j);miss.push([i,j])}}
 const ci=(i0+i1)/2,cj=(j0+j1)/2;miss.sort((a,b)=>Math.abs(a[0]-ci)+Math.abs(a[1]-cj)-Math.abs(b[0]-ci)-Math.abs(b[1]-cj));for(const[i,j]of miss){if(Q.run.size>=Q.max||Q.sync==LTICK)break;lwAsk(i,j)}
 if(!miss.length&&Q.run.size<Q.max&&Q.sync!=LTICK){const c=[];for(let r=1;r<=2;r++)for(let j=j0-r;j<=j1+r;j++)for(let i=i0-r;i<=i1+r;i++){const e=LCHUNK.get(i+','+j);if(e){if(r==1)e.t=Math.max(e.t,LTICK-1);continue}if(i>=i0&&i<=i1&&j>=j0&&j<=j1)continue;const f=(i>i1&&Q.dx>0||i<i0&&Q.dx<0)||(j>j1&&Q.dy>0||j<j0&&Q.dy<0);if(r==2&&!f)continue;c.push([(f?0:4)+r,i,j])}
  c.sort((a,b)=>a[0]-b[0]);for(const[,i,j]of c){if(Q.run.size>=Q.max||Q.sync==LTICK)break;lwAsk(i,j)}}
 while(LCHUNK.size>LMAX){let bk=null,bt=1e18;for(const[k,e]of LCHUNK)if(e.t<bt){bt=e.t;bk=k}lwClose(LCHUNK.get(bk));LCHUNK.delete(bk)}return true}
/* ----- 화면 둘레의 어둠 ----- 화면만 한 그러데이션을 매 장 칠하면 폰의 그래픽 장치가 한 장에 한 겹을 더 칠한다. 캔버스 바로 위에 요소 하나를 얹고 곳이 바뀔 때만 고친다 */
let VEIL38=null,VEILK='';
function veil38(k){const n=k+W+'x'+H;if(n==VEILK)return;VEILK=n;if(!VEIL38){VEIL38=mkEl('div');VEIL38.id='veil38';VEIL38.setAttribute('aria-hidden','true');VEIL38.style.cssText='position:absolute;pointer-events:none';cv.after(VEIL38)}
 // 캔버스는 object-fit:contain 이라 실제로 그림이 놓인 자리에 맞춘다
 const cw=cv.clientWidth,ch=cv.clientHeight,s=Math.min(cw/W,ch/H),w=W*s,h=H*s,rad=(r0,r1,c,a)=>`radial-gradient(circle at 50% 50%,rgba(${c},0) ${r0*s}px,rgba(${c},${a}) ${r1*s}px)`,M=Math.max(W,H),L=k[0]=='b'?[k=='bc'?rad(Math.min(W,H)*.36,Math.hypot(W,H)*.56,'20,6,2',.6):rad(Math.min(W,H)*.36,Math.hypot(W,H)*.56,'20,30,10',.18)]:[rad(M*.34,M*.64,'10,8,4',.2)];
 if(k[0]=='c')L.unshift(rad(90,420,k.slice(1),.65));Object.assign(VEIL38.style,{left:(cw-w)/2+'px',top:(ch-h)/2+'px',width:w+'px',height:h+'px',background:L.join(',')})}
addEventListener('resize',()=>{VEILK=''});
// 화면에 보이는 땅 조각이 모두 있는지
function landAll(VW,VH){if(LTV!=TEXV)return false;const l=-cam.x,t=-cam.y,i1=Math.floor((l+VW)/LCW),j1=Math.floor((t+VH)/LCH);for(let j=Math.floor(t/LCH);j<=j1;j++)for(let i=Math.floor(l/LCW);i<=i1;i++)if(!LCHUNK.has(i+','+j))return false;return true}
