/* ---------- 땅 조각을 미리 그려 둔 그림으로 ----------
   들판을 걷는 동안 땅 조각(256×128)을 1초에 열 장쯤 새로 칠했다. 한 장에 번진 점을 수백 번 찍는 일이라, 폰에서는 이 일이 그래픽 칩을 화면 그리기와 나눠 쓰며 계속 돌았다(동굴과 전투에는 없는 일이다).
   이제 네 대륙의 조각을 모두 미리 그려 assets/land/ 에 두고(tools/bake_land.js), 필요할 때 풀기만 한다. 4×4 조각이 한 파일이다. 조각의 자리와 비우는 규칙은 그대로다
   - index.json: {sig 지형과 무늬의 표, packs {"a,b": {h 내용표, l [조각 열여섯의 길이]}}}. 지형이나 무늬가 바뀌어 sig 가 다르면 쓰지 않고 예전처럼 칠한다. 바닥을 바꾸면 bake_land.js 를 다시 돌린다
   - 바다뿐인 조각(길이 0)과 파일을 못 받은 조각은 예전처럼 워커가 칠한다. 이때도 그래픽 칩을 쓰지 않는다(willReadFrequently) */
const LT39={ix:null,ok:false,sv:-1,F:'',P:new Map,no:new Map,hit:0};
const lt39H=(s,h=2166136261)=>{for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
function lt39Sig(){if(!LT39.F){let h=2166136261;for(const r of LAND.F)h=lt39H(typeof r=='string'?r:r.join(''),h);LT39.F=h.toString(36)}return LT39.F+'.'+lt39H(JSON.stringify([LCW,LCH,LQ,LOV,LLAY,Object.keys(EXT.tex).sort().map(k=>[k,EXT.tex[k]])])).toString(36)}
function lt39OK(){if(!LT39.ix||window.LT39OFF)return false;if(LT39.sv!=TEXV){LT39.sv=TEXV;LT39.ok=lt39Sig()==LT39.ix.sig;LW38.max=LT39.ok?6:3}return LT39.ok}
if(!window.BAKE38&&!window.VLBAKE&&typeof createImageBitmap=='function')fetch('assets/land/index.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{LT39.ix=j}).catch(()=>{});
function lt39Pack(k,e){let p=LT39.P.get(k);if(p){LT39.P.delete(k);LT39.P.set(k,p);return p}p=fetch(`assets/land/${k.replace(',','_')}.bin?h=${e.h}`).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()});p.catch(()=>{});LT39.P.set(k,p);if(LT39.P.size>40)LT39.P.delete(LT39.P.keys().next().value);return p}
{const l0=lwAsk;lwAsk=function(i,j){if(!lt39OK())return l0(i,j);const a=Math.floor(i/4),b=Math.floor(j/4),pk=a+','+b,e=LT39.ix.packs[pk],n=(j-b*4)*4+i-a*4,len=e&&e.l[n];if(!len||LT39.no.get(pk)>performance.now())return l0(i,j);
 const k=i+','+j,ver=LW38.ver;if(LW38.run.has(k))return;LW38.run.set(k,1);let o=0;for(let q=0;q<n;q++)o+=e.l[q];
 lt39Pack(pk,e).then(bl=>createImageBitmap(bl.slice(o,o+len,'image/webp'))).then(im=>{if(ver!=LW38.ver){im.close();return}LW38.run.delete(k);LT39.hit++;const q=LCHUNK.get(k);if(q)lwClose(q);LCHUNK.set(k,{c:im,t:LTICK})}).catch(()=>{LT39.P.delete(pk);LT39.no.set(pk,performance.now()+6e4);if(ver==LW38.ver)LW38.run.delete(k)})}}
