/* ---------- v3.8 싸움에 들어가는 장면 ----------
   짐승과 마주치면 곧바로 화면이 바뀌지 않는다. 나루의 머리 위에 「!」가 뜨고 둘레가 어두워진 다음(shock), 발톱 자국 셋이 화면을 가르며 검게 덮고(slash),
   잠깐 깜깜한 사이에 싸움터를 차린 뒤(hold), 검은 화면이 발톱 자국을 따라 다시 찢어지며 싸움터가 드러난다(open). 싸움이 끝나 지도로 돌아올 때는 검은 화면이 짧게 걷힌다(back).
   - 보스는 조금 더 길고, 깜깜한 동안 이름이 뜬다. 빛나는 짐승은 발톱 자국의 테두리가 금빛이다. 알아서 싸우는 중이거나 전투 빠르기를 올렸으면 짧아진다.
   - 움직임 줄이기를 켠 기기에서는 흔들림이나 번쩍임 없이 어두워졌다 밝아지기만 한다. 시간은 V38.enc 에 있다 (밀리초). V38.enc 를 null 로 두면 예전처럼 바로 들어간다
   - 장면이 나오는 동안에는 mode 가 'battle' 이고 B 는 아직 없다. B 는 깜깜할 때 만들어진다. B 가 만들어진 직후에 할 일은 battle(…, {onStart}) 로 넘긴다
   - 저장하는 값은 없다 */
const ENC38=window.ENC38={on:0},ENCT=window.V38&&V38.enc;
const ENCV=ENCT?(()=>{const c=mkEl('canvas');c.id='enc38';c.hidden=true;c.setAttribute('aria-hidden','true');const s=mkEl('style');s.textContent='#enc38{position:absolute;inset:0;width:100%;height:100%;z-index:58;pointer-events:none}#enc38.on{pointer-events:auto}#enc38[hidden]{display:none}';document.head.append(s);stage.append(c);return c})():null;
// 소리: 「!」 하는 순간의 짧은 두 음과 묵직한 북, 발톱이 가르는 바람 소리 셋
FX.enc=(o,t,k)=>{const b=k=='boss';tone(o,t,hz(b?62:76),.09,.2,{w:'triangle'});tone(o,t+.075,hz(b?56:83),b?.5:.24,.24,{w:'triangle'});tone(o,t,b?96:120,b?.7:.34,.6,{to:b?28:42});nz(o,t,b?.4:.16,.26,b?260:420,{q:.7});if(k=='shy')[88,91,95].forEach((n,i)=>tone(o,t+.12+i*.06,hz(n),.4,.09,{a:.01}))};
FX.claw=(o,t,d=.05)=>{for(let i=0;i<3;i++)nz(o,t+i*d,.15,.36,1500+i*350,{to:5200,q:.9,a:.012});nz(o,t+d*2,.3,.22,300,{to:90,q:.6})};
// 발톱 자국의 들쭉날쭉한 가장자리 (늘 같은 모양)
const ENCJ=(()=>{const h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};return[0,1,2].map(i=>Array.from({length:29},(_,k)=>[h(i+1,k+3)-.5,h(i+7,k+11)-.5]))})();
// 발톱 자국 셋을 그린다. a: 그어진 길이(0~1), w: 벌어진 정도(0~1, 1이면 화면을 모두 덮는다)
function encRip(x,W0,H0,a,w,fill,edge,ea){const L=Math.hypot(W0,H0)*1.12,gp=L/3.1;x.save();x.translate(W0/2,H0/2);x.rotate(-1.06);x.lineJoin='round';
 ENCJ.forEach((J,i)=>{const lag=[.12,0,.2][i],aa=cl01((a-lag)/(1-lag));if(aa<=0)return;const v0=(i-1)*gp*(.62+.38*w)+[8,0,-6][i],n=J.length-1,hw=L*(.006+.3*w*w+.012*Math.min(1,w*8)),pw=2+w*26,u1=-L/2+L*aa,P=[],Q=[];
  for(let k=0;k<=n;k++){const u=-L/2+(u1+L/2)*k/n,t=k/n*2-1,p=Math.max(0,1-Math.pow(Math.abs(t),pw)),j=hw*(.34-.24*w);P.push([u,v0-hw*p-J[k][0]*j*p]);Q.push([u,v0+hw*p+J[k][1]*j*p])}
  x.beginPath();P.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));for(let k=n;k>=0;k--)x.lineTo(Q[k][0],Q[k][1]);x.closePath();if(edge&&ea>0){x.globalAlpha=ea;x.strokeStyle=edge;x.lineWidth=Math.min(13,Math.max(4,hw*.5+3));x.stroke();x.globalAlpha=1}x.fillStyle=fill;x.fill()});x.restore()}
// 느낌표 말풍선. k: 커진 정도
function encMark(x,X,Y,k,kind,z){if(k<=0)return;const c={boss:['#ffdf9a','#b3200c'],shy:['#fff6c8','#d08a00'],wild:['#ffffff','#d8351b']}[kind];x.save();x.translate(X,Y);x.scale(k*z,k*z);x.beginPath();x.moveTo(-20,-62);x.quadraticCurveTo(-23,-24,-9,-20);x.lineTo(-1,-7);x.lineTo(6,-19);x.quadraticCurveTo(23,-22,20,-62);x.quadraticCurveTo(0,-70,-20,-62);x.closePath();x.lineWidth=7;x.lineJoin='round';x.strokeStyle='#2b1208';x.stroke();x.fillStyle=c[0];x.fill();
 x.fillStyle=c[1];x.beginPath();x.moveTo(-6,-60);x.lineTo(6,-60);x.lineTo(3.4,-37);x.lineTo(-3.4,-37);x.closePath();x.fill();x.beginPath();x.arc(0,-29.5,4.1,0,7);x.fill();x.restore()}
function encDraw(){const E=ENC38,c=ENCV,x=c.getContext('2d'),t=now()-E.t0,W0=E.w,H0=E.h,k=cl01(t/E.d),out=k=>1-Math.pow(1-k,3);x.setTransform(E.q,0,0,E.q,0,0);x.clearRect(0,0,W0,H0);const ink='#0a0605',ed=E.kind=='boss'?'#ff6a2c':E.kind=='shy'?'#ffd84a':'#ffe9c4';
 if(E.ph=='shock'){const e=out(k),R=Math.hypot(W0,H0);const q=x.createRadialGradient(E.x,E.y,R*(.40-.27*e),E.x,E.y,R*(.92-.46*e));q.addColorStop(0,'rgba(10,6,5,0)');q.addColorStop(1,`rgba(10,6,5,${(E.kind=='boss'?.92:.84)*e})`);x.fillStyle=q;x.fillRect(0,0,W0,H0);
  if(!reduce&&!E.fast&&t<130){x.fillStyle=`rgba(255,250,235,${.34*(1-t/130)})`;x.fillRect(0,0,W0,H0)}
  const b=reduce?1:t<90?t/90*1.25:t<190?1.25-(t-90)/100*.25:1;encMark(x,E.x,E.y-E.up,b,E.kind,E.z)}
 else if(E.ph=='slash'){x.fillStyle=`rgba(10,6,5,${reduce?k:(E.kind=='boss'?.6:.48)*(1-k)+k*k})`;x.fillRect(0,0,W0,H0);if(!reduce){const a=cl01(k/.5),w=cl01((k-.3)/.7);encRip(x,W0,H0,out(a),w*w*(3-2*w),ink,ed,1-cl01((k-.45)/.5));if(k<.3)encMark(x,E.x,E.y-E.up,1,E.kind,E.z)}}
 else if(E.ph=='hold'){x.fillStyle=ink;x.fillRect(0,0,W0,H0);if(E.txt){const e=out(cl01(t/220)),f=Math.min(W0*.085,H0*.17,Math.max(26,W0*.8/Math.max(4,E.txt.length)));x.globalAlpha=e;if(!reduce){x.save();x.globalAlpha=.5*e;encRip(x,W0,H0,1,.035,'#5a1206',null,0);x.restore();x.globalAlpha=e}
   x.font=`400 ${f}px Jua,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=f*.2;x.strokeStyle='#1c0603';const Y=H0/2+(1-e)*f*.35;x.strokeText(E.txt,W0/2,Y);x.fillStyle='#ffdf9a';x.fillText(E.txt,W0/2,Y);x.globalAlpha=1}}
 else if(E.ph=='open'){if(reduce){x.fillStyle=`rgba(10,6,5,${1-k})`;x.fillRect(0,0,W0,H0)}else{x.globalAlpha=1-cl01((k-.55)/.45);x.fillStyle=ink;x.fillRect(0,0,W0,H0);x.globalAlpha=1;x.globalCompositeOperation='destination-out';encRip(x,W0,H0,1,Math.pow(k,1.5)*.98+.004,'#000',null,0);x.globalCompositeOperation='source-over'}}
 else if(E.ph=='back'){x.fillStyle=`rgba(10,6,5,${.9*Math.pow(1-k,1.6)})`;x.fillRect(0,0,W0,H0)}}
function encRun(ph,d){const E=ENC38;E.ph=ph;E.t0=now();E.d=Math.max(1,d);if(!E.raf){const f=()=>{E.raf=0;if(!E.ph)return;if((E.ph=='open'||E.ph=='back')&&now()-E.t0>=E.d){E.ph='';ENCV.hidden=true;return}try{encDraw()}catch(e){}E.raf=requestAnimationFrame(f)};E.raf=requestAnimationFrame(f)}try{encDraw()}catch(e){}}
function encSize(){const E=ENC38,c=ENCV;E.w=stage.clientWidth||W;E.h=stage.clientHeight||H;E.q=Math.min(1.5,window.devicePixelRatio||1);const w=Math.round(E.w*E.q),h=Math.round(E.h*E.q);if(c.width!=w||c.height!=h){c.width=w;c.height=h}c.hidden=false}
const encWait=ms=>new Promise(r=>setTimeout(r,ms));
async function encIn(foes,boss,opt){const E=ENC38,kind=boss?'boss':foes.some(f=>f.shy)?'shy':'wild',fast=!boss&&kind=='wild'&&(AUTO.on||!!(window.AQ&&AQ.on))&&!!S.ao.bt,T=ENCT[boss?'boss':fast?'fast':'wild'],v=fast?1:Math.min(1.5,Math.max(1,S.bs||1)),d=i=>(reduce?[120,170,60,200]:T)[i]/v;
 encSize();E.on=1;E.kind=kind;E.fast=fast;E.z=Math.max(.8,Math.min(1.35,E.h/430))*(boss?1.35:1);E.x=Math.max(60,Math.min(E.w-60,(HP37.x+cam.x)*ZM*E.w/W));E.y=Math.max(110,Math.min(E.h-20,(HP37.y+cam.y)*ZM*E.h/H-22));E.up=(S.ride&&activePet()?92:58)*ZM/1.35;E.txt=boss?String(opt.title||foes[0].name||nm(foes[0])):'';ENCV.classList.add('on');
 if(!$('toast').hidden)$('toast').hidden=true;snd('enc',kind);encRun('shock',d(0));
 if(!reduce){cv.style.transformOrigin=`${E.x}px ${E.y}px`;cv.style.transition=`transform ${Math.round(d(0)+d(1))}ms cubic-bezier(.2,.7,.2,1)`;cv.style.transform=`scale(${boss?1.2:fast?1.07:1.13})`}
 await encWait(d(0));snd('claw',fast?.03:.05);encRun('slash',d(1));await encWait(d(1));encRun('hold',d(2));cv.style.transition='none';cv.style.transform='';await encWait(E.txt?d(2):Math.min(40,d(2)));return d}
if(ENCT){const b0=battle;battle=async function(foes,boss,opt={}){let d=null;if(!window.ENC_OFF&&!opt.test&&!opt.noenc){mode='battle';held=null;path=[];dest=null;ui();try{d=await encIn(foes,boss,opt)}catch(e){cv.style.transition=cv.style.transform='';ENCV.hidden=true}}
 let p;try{p=b0(foes,boss,opt);if(B&&opt.onStart)opt.onStart()}finally{ENC38.on=0;ENCV.classList.remove('on');if(d){const lead=ENC38.txt?0:Math.max(0,d(2)-40),go=()=>encRun('open',d(3));lead>10?setTimeout(go,lead):go();setTimeout(()=>{cv.style.transition=''},60)}}
 const r=await p;if(d&&!reduce){encSize();encRun('back',ENC38.fast?ENCT.back*.6:ENCT.back)}return r}}
else{const b0=battle;battle=function(foes,boss,opt={}){const p=b0(foes,boss,opt);if(B&&opt.onStart)opt.onStart();return p}}
