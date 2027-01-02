/* ---------- 가볍게 ---------- 오래 켜 두면 폰이 느려지던 것을 줄인다. 그림의 모습은 그대로다
   1) 화면은 1초에 60번까지만 그린다 (120Hz 폰은 두 배로 그려서 뜨거워지고, 뜨거워지면 폰이 스스로 느려진다)
   2) 자연물과 건물 그림은 지금 있는 대륙 것만 둔다. 다른 대륙 것은 건너갈 때 받고, 떠난 대륙 것은 비운다. 화면에 작게 나오는 것은 절반 크기로 둔다
   3) 화면에 안 나오는 다른 주인공의 그림은 비운다. 나오면 다시 받는다
   5) 화면에는 큰 묶음 그림(수 MB)을 그대로 그리지 않고, 쓰는 칸 하나만 잘라 둔 조각을 그린다. 큰 묶음은 처리 장치 쪽에만 두므로 폰의 그래픽 메모리가 차지 않는다
   4) 내 주인공의 장비 입은 공격 그림은 전투에서만 만들어 두고, 지도로 돌아오면 비운다 */
const LG38={hz:10.5,l:0,er:0,h0:/^h_hero\d?$/},lgC=k=>k[0]!='o'?0:/_(snow|ice)$/.test(k)?2:/_star$|^o_(fern_giant|meteor|tree_primal|pillar_giant|boulder_moss)$/.test(k)?3:/_(sky|gold|bloom)$|^o_sky_|^o_tree_(amber|violet|blossom)$/.test(k)?4:/^o_(b_|symbol$)/.test(k)?1:0;
const lgAt=()=>{try{const y=S&&(typeof contY=='function'?contY():S.y);return contOf(y)}catch(e){return 1}},lgNow=k=>{const c=lgC(k);return!c||c==lgAt()};
// 받는 중에는 색을 바꾼 임시 그림을 만들지 않는다
{const a=der36,b=der37,w=n=>LZ&&LZ[n]&&!LZ[n].bad&&!CUST0[n];der36=function(n){return w(n)?null:a(n)};der37=function(n){return w(n)?null:b(n)}}
// 공격 칸을 뺀 묶음을 새로 만드는 일은 하지 않는다. 화면에는 조각만 쓰므로 묶음은 받은 그대로 두는 편이 가볍고, 전투가 끝날 때마다 다시 담느라 멈칫하지 않는다. 많아지면 오래 안 쓴 것부터 통째로 비운다(LZMB)
lzLite=function(q){return q};
// (12-30: v38_crowd.js 의 crS, crKey 는 그 파일의 묶음 안에만 있어 여기서는 없는 이름이었다. 그래서 파티원이 가벼운 그림으로 남아 전투에서 휘두르지 않았고, 아래 2초 일도 도중에 멈췄다. CRW 로 묻는다)
const lgMine=k=>k=='h_'+(typeof heroNow=='function'&&S&&S.hero?heroNow():'hero')||S&&S.fl&&CRW.keyOf&&CRW.on()&&CRW.ps().some(([i])=>'h_'+CRW.keyOf(i)==k);
function lgHalf(q){const c=mkC(Math.ceil(q.cv.width/2),Math.ceil(q.cv.height/2)),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(q.cv,0,0,q.cv.width/2,q.cv.height/2);const o={...q,cv:c,H:q.H/2,fr:q.fr.map(f=>f&&f.map(v=>typeof v=='number'?v/2:v)),half:1};if(q.cv.close)try{q.cv.close()}catch(e){}return o}
{const g0=lzGet;lzGet=async function(k,z){let q=await g0(k,z);if(window.BAKE38||!q)return q;try{if(k[0]=='o'&&k[1]=='_'&&q.H>=200&&refH(k)*(q.o.s||1)<=q.H*.2)q=lgHalf(q);else if(LG38.h0.test(k)&&!z.fp&&!lgMine(k)){q=lzLite(q)}}catch(e){}return q}}
{const n0=extNeed;extNeed=function(k){const q=CUST0[k];if(q&&q.lite&&LG38.h0.test(k)&&lgMine(k))extFull(k);return n0(k)}}
// 건너가기 전에 그 대륙의 그림을 받는다 (너무 오래 기다리지는 않는다)
const lgLoad=c=>LZ===null?null:Promise.race([Promise.all(Object.keys(LZ).filter(k=>lgC(k)==c).map(extNeed)),LZTX(3500)]);
{const f0=flyTo;flyTo=async function(k,why){const F=T36.fly[k],c=F&&contOf(F.to[1]);if(c&&c!=lgAt()){const p=lgLoad(c);LG38.go=c;try{return await f0(k,why)}finally{LG38.go=0}}return f0(k,why)}}
// 2초마다: 떠난 대륙의 그림을 비운다. 내 주인공과 파티원이 가벼운 그림이면 온전한 것으로 바꾼다
setInterval(()=>{try{if(LZ===null||!S||B||mode!='map'||LG38.go||window.VLBAKE)return;let n=0;for(const k in LZ){if(LG38.h0.test(k)&&CUST0[k]&&CUST0[k].lite&&lgMine(k)){extFull(k);continue}const c=lgC(k),q=c&&c!=lgAt()&&CUST0[k];if(q&&q.ext&&LZU.n-(q.u||0)>20&&n++<6)lzDrop(k);else if(LG38.h0.test(k)&&CUST0[k]&&CUST0[k].ext&&LZU.n-(CUST0[k].u||0)>40&&!lgMine(k)&&!(CRW.keyOf&&CRW.act.some(a=>'h_'+CRW.keyOf(a.i)==k)))lzDrop(k)}lgWear()}catch(e){}},2000);
// 내 주인공의 공격 칸은 전투가 끝나면 비운다
function lgWear(){for(const L of WRL.values())L.q&&L.q.act&&L.cv.forEach((c,i)=>{if(c&&LZACT.test(L.q.act[i]||'')){L.cv[i]=void 0;bmFree([c])}})}

/* ----- 조각 ----- im 은 ImageBitmap(없는 브라우저에서는 그림판). PCL 에 든 것이 PCMB 를 넘으면 오래 안 쓴 것부터 버린다 */
const PCMB=42,PCL=new Set;let PCS=0;
const bmOff=typeof OffscreenCanvas=='function'&&(()=>{try{const o=new OffscreenCanvas(2,2),x=o.getContext('2d');return!!(x&&o.transferToImageBitmap&&o.transferToImageBitmap())}catch(e){return false}})();
// 작은 그림판 하나에 그려 조각으로 만든다
function bmDraw(w,h,f){w=Math.max(1,Math.ceil(w));h=Math.max(1,Math.ceil(h));const o=bmOff?new OffscreenCanvas(w,h):mkC(w,h);f(o.getContext('2d',{willReadFrequently:true}));return bmOff?o.transferToImageBitmap():o}
const bmOf=I=>bmDraw(I.width,I.height,x=>x.putImageData(I,0,0));
const bmFree=L=>{setTimeout(()=>{for(const b of L)try{b&&b.close?b.close():b&&b.getContext&&(b.width=b.height=1)}catch(e){}},1500)};
// 빈 둘레를 잘라 낸다: [조각, 왼쪽에서 잘린 만큼, 위에서 잘린 만큼]
function bmTrim(c){const w=c.width,h=c.height,s=new Uint32Array(c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data.buffer);let x0=w,x1=-1,y0=h,y1=-1;for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++)if(s[k]>>>24){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}if(x1<0)return[c,0,0];x0=Math.max(0,x0-1);y0=Math.max(0,y0-1);x1=Math.min(w-1,x1+1);y1=Math.min(h-1,y1+1);const b=bmDraw(x1-x0+1,y1-y0+1,x=>x.drawImage(c,-x0,-y0));c.width=c.height=1;return[b,x0,y0]}
function pcNew(src,x,y,w,h,own,key){if(!src||!(src.width>0)||src.width*src.height<w*h*1.7)return null;let im;try{im=bmDraw(w,h,q=>q.drawImage(src,x,y,w,h,0,0,w,h))}catch(e){return null}const p={im,src,own,key,mb:im.width*im.height/262144,t:LZU.n};PCL.add(p);PCS+=p.mb;own.set(key,p);return im}
const PCA=new Map;
function pcAt(a){const src=sheetOf(a),p=PCA.get(a);if(p&&p.src===src){p.t=LZU.n;return p.im}return pcNew(src,a[0],a[1],a[2],a[3],PCA,a)}
function pcF(q,f){const M=q.pc&&q.pc.q===q?q.pc:(q.pc=Object.assign(new Map,{q})),p=M.get(f);if(p&&p.src===q.cv){p.t=LZU.n;return p.im}return pcNew(q.cv,f[0],f[1],f[2],f[3],M,f)}
setInterval(()=>{if(PCS<=PCMB)return;const L=[...PCL].filter(p=>LZU.n-p.t>2).sort((a,b)=>a.t-b.t),F=[];for(const p of L){if(PCS<=PCMB*.7)break;PCL.delete(p);PCS-=p.mb;if(p.own.get(p.key)===p)p.own.delete(p.key);F.push(p.im)}bmFree(F)},2500);
// 폰이 그림판을 잃었다가 되찾으면 화면 맞추기부터 다시 한다
cv.addEventListener('contextrestored',()=>{W=0;fit();LCHUNK.clear()});
