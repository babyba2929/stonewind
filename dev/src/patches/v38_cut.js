/* ---------- 그림 나누기를 워커에서 ---------- (12-30 최적화)
   미리 구워 두지 않는 그림(직접 넣은 18종)은 그 짐승이 기기에 처음 나올 때 게임이 점을 하나하나 보며 칸을 나눈다. 두 장에 PC 200ms, 폰에서는 1초 가까이 화면이 멈췄다.
   같은 함수(cutSheet)를 글자 그대로 워커에 보내 거기서 돌린다. 결과는 점 하나까지 같고, 그림 파일은 그대로다. 워커를 못 쓰면 예전처럼 한다 */
const CT39={w:null,n:0,Q:new Map,made:0,off:typeof Worker!='function'||typeof OffscreenCanvas!='function'||typeof createImageBitmap!='function'||!OffscreenCanvas.prototype.transferToImageBitmap};
{const c0=cutSheet,RX=/const url=URL\.createObjectURL\(file\),im=new Image\(\);[^]*?finally\{setTimeout\(\(\)=>URL\.revokeObjectURL\(url\),0\)\}/,src=c0.toString();if(!RX.test(src))CT39.off=true;
const init=()=>{const code=`const artErr=t=>Object.assign(new Error(t),{say:1}),LAY=${JSON.stringify(LAY)},ROWD=${JSON.stringify(ROWD)},document={createElement:()=>new OffscreenCanvas(1,1)};\n${src.replace(RX,"let im;try{im=await createImageBitmap(file)}catch(e){throw artErr('그림을 열 수 없다. 파일이 깨졌는지 확인해 보자.')}")}\nonmessage=async e=>{const m=e.data;try{const q=await cutSheet(...m.a),cv=q.cv.transferToImageBitmap();q.cv=null;postMessage({n:m.n,q,cv},[cv])}catch(x){postMessage({n:m.n,e:String(x&&x.message||x),say:x&&x.say})}}`;
 const w=CT39.w=new Worker(URL.createObjectURL(new Blob([code],{type:'text/javascript'})));w.onmessage=e=>{const m=e.data,f=CT39.Q.get(m.n);CT39.Q.delete(m.n);f&&f(m)};w.onerror=e=>{CT39.off=true;console.warn('그림 나누기 워커',e.message);for(const f of CT39.Q.values())f({bad:1});CT39.Q.clear()}};
cutSheet=async function(file,lay,norm,plain,cap=180){if(CT39.off||window.BAKE38)return c0(file,lay,norm,plain,cap);let m;try{if(!CT39.w)init();m=await new Promise(r=>{const n=++CT39.n;CT39.Q.set(n,r);CT39.w.postMessage({n,a:[file,lay,norm,plain,cap]})})}catch(e){m={bad:1}}
 if(m.e&&m.say)throw artErr(m.e);if(m.bad||m.e||!m.cv)return c0(file,lay,norm,plain,cap);
 const cv=mkEl('canvas');cv.width=m.cv.width;cv.height=m.cv.height;cv.getContext('2d').drawImage(m.cv,0,0);m.cv.close();m.q.cv=cv;CT39.made++;return m.q};CT39.old=c0}
