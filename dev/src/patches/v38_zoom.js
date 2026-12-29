/* ---------- v3.8 돌아다니는 화면 키우기, 줄이기 ----------
   지도 위에서 두 손가락을 벌리면 크게, 오므리면 넓게 보인다 (마우스는 휠). 설정의 「화면 크기」에서도 바꾼다. 이 기기에 기억한다: UI.z 배율(1이 처음 크기), UI.qm 화면 품질을 손으로 정함
   너무 넓게 보면 그릴 것이 많아 느려지므로 .6~1.6 배(12-29 사용자가 .5 에서 .6 으로) 사이에서만 바뀐다 */
const ZM0=1.35,ZMIN=.6,ZMAX=1.6;let ZTG=null,ZTT=0;
function zoomSet(z,say){z=Math.max(ZMIN,Math.min(ZMAX,z));UI.z=Math.round(z*100)/100;ZM=ZM0*z;if(say===0)return;if(!ZTG){ZTG=mkEl('div');ZTG.id='zt38';ZTG.setAttribute('role','status');ZTG.style.cssText='position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);z-index:3;padding:5px 16px;border-radius:14px;background:rgba(30,16,8,.72);color:#ffe9c4;font:400 18px Jua,sans-serif;pointer-events:none;transition:opacity .25s';stage.append(ZTG)}ZTG.textContent=Math.round(z*100)+'%';ZTG.style.opacity=1;clearTimeout(ZTT);ZTT=setTimeout(()=>{ZTG.style.opacity=0;saveUI()},700)}
zoomSet(+UI.z||1,0);
// 두 손가락의 첫 손가락이 「눌러서 이동」으로 받아들여지면 자동 진행이나 걷던 길이 끊긴다. 그래서 가고 있을 때는 첫 손가락을 바로 넘기지 않고,
// 둘째 손가락이 오면 확대·축소로, 한 손가락으로 눌렀다 떼면 그때 누른 것으로 넘긴다. 조이스틱은 밀거나 0.14초가 지나면 넘긴다. 서 있을 때는 전처럼 바로 받는다
{const T=new Map;let d0=0,z0=1,W1=null;const dist=()=>{const[a,b]=[...T.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])},going=()=>mode=='map'&&!B&&!pending&&!resShut&&(AQ.on||AUTO.on||path.length>0||!!dest),
  drop=()=>{const w=W1;W1=null;if(w)clearTimeout(w.t);return w},
  pass=()=>{const w=drop();if(!w)return;const p=T.get(w.id)||w.p;if(w.el==JOY)T.delete(w.id);if(mode!='map'||B||pending)return;const n=new PointerEvent('pointerdown',{pointerId:w.id,pointerType:'touch',isPrimary:true,clientX:p[0],clientY:p[1],button:0,buttons:1,bubbles:true,cancelable:true});n.zp38=1;w.el.dispatchEvent(n)};
 addEventListener('pointerdown',e=>{if(e.zp38||e.pointerType!='touch')return;if(e.isPrimary){T.clear();d0=0;drop()}const el=e.target==cv?cv:e.target.closest&&e.target.closest('#joy')?JOY:null,p=[e.clientX,e.clientY];
  if(!T.size){if(el!=cv&&!(el&&going()))return;T.set(e.pointerId,p);if(going()){W1={id:e.pointerId,el,p,t:el==JOY?setTimeout(pass,140):0};e.preventDefault();e.stopImmediatePropagation()}return}
  if(el!=cv&&!W1)return;T.set(e.pointerId,p);if(T.size==2&&mode=='map'&&!B){d0=Math.max(30,dist());z0=ZM/ZM0;if(!drop()){path=[];dest=null}}e.preventDefault();e.stopImmediatePropagation()},true);
 addEventListener('pointermove',e=>{if(!T.has(e.pointerId))return;const p=[e.clientX,e.clientY];T.set(e.pointerId,p);if(W1&&W1.id==e.pointerId){const m=Math.hypot(p[0]-W1.p[0],p[1]-W1.p[1]);if(W1.el==JOY?m>8:0)pass();else if(m>24)W1.mv=1}if(T.size==2&&d0&&mode=='map'&&!B)zoomSet(z0*dist()/d0)},{passive:true});
 const up=e=>{if(W1&&W1.id==e.pointerId){if(e.type=='pointerup'&&!W1.mv)pass();else drop()}if(T.delete(e.pointerId)&&T.size<2)d0=0};addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
 cv.addEventListener('wheel',e=>{if(mode=='map'&&!B){e.preventDefault();zoomSet(ZM/ZM0*(e.deltaY<0?1.06:1/1.06))}},{passive:false})}
// 설정 → 화면 크기
function zoomWin(){return new Promise(res=>{const shut=()=>{saveUI();winShut();res()},draw=()=>{const w=winOpen('화면 크기',1,shut),row=(t,d,...bs)=>{const r=mkEl('div');r.style.cssText='display:flex;gap:8px;align-items:center;padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.12)';const L=mkEl('div');L.style.cssText='flex:1;min-width:0';const s=mkEl('div',d);s.style.cssText='font-size:13px;opacity:.85';L.append(mkEl('b',t),s);r.append(L,...bs);w.append(r)},b=(t,f,on)=>{const e=btn(t,()=>{snd('tap');f();draw()});e.style.cssText='flex:none;min-width:56px;min-height:44px;font-size:17px';if(on)e.className='on',e.style.color='#ffd34d';return e},z=ZM/ZM0;
   row(`돌아다니는 화면 ${Math.round(z*100)}%`,'지도 위에서 두 손가락을 벌리거나 오므려도 된다.',b('－',()=>zoomSet(z-.1)),b('＋',()=>zoomSet(z+.1)),b('처음',()=>zoomSet(1)));
   const q=UI.qm?UI.q|0:-1,set=v=>{if(v<0){delete UI.qm;UI.q=0}else{UI.qm=1;UI.q=v}saveUI();fit()};row('화면 품질','화면이 끊기면 「빠르게」로 바꿔 보자. 「자동」은 느릴 때만 스스로 낮춘다.',b('자동',()=>set(-1),q<0),b('또렷',()=>set(0),q==0),b('빠르게',()=>set(2),q>0));
   const c=btn('닫기',shut);c.style.cssText='width:100%;margin-top:10px';w.append(c)};draw()})}
// 멀리 볼 때: 나무, 바위처럼 움직이지 않는 물체는 화면 크기에 맞춰 줄여 둔 그림을 쓴다. 큰 그림을 매번 줄여 그리는 것보다 가볍고 자글거리지 않는다
let ZTT38=0;{const z0=zoomSet;zoomSet=function(z,s){z0(z,s);clearTimeout(ZTT38);ZTT38=setTimeout(()=>{ZTT38=0;OBC.clear()},260)}}
const OBC=new Map;function obSm(q,n,es){const key=n+'|'+es.toFixed(3);let o=OBC.get(key);if(o!==undefined&&(!o||o.q===q))return o;const f0=frameOf(q,'sw','idle',0),f=f0[0];if(!f||f0[2]>1){OBC.set(key,null);return null}if(OBC.size>280)OBC.clear();const s=es,src=f.cv||q.cv;let cw=f[2],ch=f[3],im=src,sx=f.cv?0:f[0],sy=f.cv?0:f[1],sw=f.cv?f.cv.width:f[2],sh=f.cv?f.cv.height:f[3];
 while(cw*.5>f[2]*s*1.05){const t=mkC(Math.max(1,Math.round(cw/2)),Math.max(1,Math.round(ch/2))),x=t.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,sx,sy,sw,sh,0,0,t.width,t.height);im=t;sx=sy=0;sw=t.width;sh=t.height;cw=t.width;ch=t.height}
 const c=mkC(Math.max(1,Math.round(f[2]*s)),Math.max(1,Math.round(f[3]*s))),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);o={c,q,f,fl:f0[1]};OBC.set(key,o);return o}
{const a0=A;A=function(c,n,x,y,k,flip){if(c!==g||B||mode=='menu'||ZM>ZM0*.8||n[0]!='o')return a0(c,n,x,y,k,flip);if(ZTT38)return a0(c,n,x,y,k,flip);const q=CUST[n]||der36(n)||der37(n);if(!q)return a0(c,n,x,y,k,flip);const u=refH(n)/q.H*q.o.s,o=obSm(q,n,DK*ZM*k*u);if(!o)return a0(c,n,x,y,k,flip);const f=o.f,z=k*u,m=(flip?-1:1)*(o.fl?-1:1),T=c.getTransform(),X=x+(flip?-1:1)*q.o.dx*k*.5,Y=y+q.o.dy*k*.5,dx=T.a*X+T.c*Y+T.e,dy=T.b*X+T.d*Y+T.f;c.setTransform(m,0,0,1,Math.round(dx-m*f[4]*z*T.a),Math.round(dy-f[5]*z*T.d));c.imageSmoothingEnabled=false;c.drawImage(o.c,0,0);c.setTransform(T);c.imageSmoothingEnabled=true}}
// 멀리 볼 때 이름표와 말풍선은 읽을 수 있는 크기로
const lbZ=()=>B||mode=='menu'?1:Math.max(1,ZM0*.74/ZM);
{const l0=label;label=function(c,t,x,y){const z=c===g?lbZ():1;if(z<=1.01)return l0(c,t,x,y);c.save();c.translate(x,y);c.scale(z,z);l0(c,t,0,0);c.restore()}}
