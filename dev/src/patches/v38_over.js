/* ---------- 원소로 이겼을 때 ---------- (12-29 사용자 요청) 때린 쪽의 원소가 맞은 쪽을 이기면 보통 타격보다 「세게 맞았다」는 느낌이 난다
   큰 그림을 덧붙여 보니 과하고 부자연스럽다고 해서, 맞은 자리에서 튀는 것(코드)과 타격감으로 바꿨다: 더 밀리고, 잠깐 멈칫하고, 흔들리고, 숫자가 원소 빛깔로 크게 뜬다
   땅 → 물: 튄 물이 발밑 땅으로 스며든다 / 물 → 불: 몸에 붙은 작은 불길이 푸시식 꺼지며 김 / 불 → 바람: 불씨와 연기 / 바람 → 땅: 흙덩이와 먼지. 0.5초쯤. 피해와 규칙은 바꾸지 않는다 */
var OVN={땅:['#ffdca0','#5a3210','#e8a850'],물:['#a6e4ff','#0d3a6e','#4ab8ff'],불:['#ffc05a','#7a1a06','#ff7a2a'],바람:['#b6f8d0','#0f4a34','#6fe0a4']};
const ovR=(a,b)=>a+Math.random()*(b-a),
 ovDrop=(x,y,k,p)=>{g.globalAlpha=k>.7?(1-k)/.3:1;const r=p.r*(1-k*.35);g.fillStyle='#1f6fb8';el(g,x,y,r*1.25,r*1.4);g.fillStyle=p.c;el(g,x,y,r,r*1.12);g.fillStyle='rgba(255,255,255,.85)';el(g,x-r*.3,y-r*.4,r*.32,r*.32)},
 ovClod=(x,y,k,p)=>{g.globalAlpha=k>.7?(1-k)/.3:1;const r=p.r,a=p.a+k*p.w;g.beginPath();for(let q=0;q<6;q++){const t=a+q*1.047,R=r*p.q[q];q?g.lineTo(x+Math.cos(t)*R,y+Math.sin(t)*R*.88):g.moveTo(x+Math.cos(t)*R,y+Math.sin(t)*R*.88)}g.closePath();g.fillStyle=p.c;g.fill();g.lineWidth=1.5;g.strokeStyle='#4a2c14';g.stroke()},
 ovEmber=(x,y,k,p)=>{const r=p.r*(1-k*.55);if(k<.68){g.globalAlpha=1;mgDot(k<.3?'#ffd24a':'#ff6a1e',x,y,r*3);g.fillStyle='#fff3c0';el(g,x,y,r*.75,r*.75)}else{g.globalAlpha=(1-k)/.32;g.fillStyle='#5b504c';el(g,x,y,r*.8,r*.8)}},
 ovPuff=(x,y,k,p)=>{g.globalAlpha=Math.sin(Math.min(1,k*1.25+.12)*Math.PI*.9)*p.o;mgMist(p.c,x,y,p.r*(.55+k*.9),p.r*(.5+k*.75))},
 // 맞은 순간의 번쩍: 흰 속과 원소 빛깔의 뾰족한 별
 ovStar=(x,y,k,p)=>{const R=p.r*(k<.35?.55+k*1.3:1),f=1-k*k;for(const[c,m]of[[p.c,1],['#fffef2',.62]]){g.globalAlpha=f;g.fillStyle=c;g.beginPath();for(let i=0;i<16;i++){const a=p.a+i*.3927,r=i%2?R*m*.34:R*m*(i%4?.72:1);i?g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.86):g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.86)}g.closePath();g.fill()}},
 ovWind=(x,y,k,p)=>{g.globalAlpha=Math.sin(k*Math.PI);const L=p.r*(.6+k*.6);for(const[c,w]of[['#4fcf98',5.5],['#f4fff8',2.4]]){g.strokeStyle=c;g.lineWidth=w*(1-k*.5);g.beginPath();g.moveTo(x-p.dx*L,y-p.dy*L+4);g.quadraticCurveTo(x-p.dx*L*.3,y-p.dy*L*.3-9,x+p.dx*L*.4,y+p.dy*L*.4);g.stroke()}};
// 몸에 붙은 작은 불길이 물을 맞고 푸시식 꺼진다
const ovFlame=(x,y,k,p)=>{const f=k<.26?1:1-(k-.26)/.74,h=p.r*2.7*f*(.4+f*.6)*(1+.16*Math.sin(k*40+p.a)),w=p.r*(.45+f*.55),sw=Math.sin(k*26+p.a)*p.r*.35;if(f<=.03)return;for(const[c,m]of[['#b8300c',1],['#ff8418',.72],['#ffe36e',.4]]){g.globalAlpha=Math.min(1,f*2.4);g.fillStyle=c;g.beginPath();g.moveTo(x+sw*m,y-h*m);g.quadraticCurveTo(x+w*m,y-h*.3*m,x+w*.68*m,y);g.quadraticCurveTo(x,y+w*.42*m,x-w*.68*m,y);g.quadraticCurveTo(x-w*m,y-h*.3*m,x+sw*m,y-h*m);g.fill()}},
 // 발밑에 고인 물이 땅으로 스며들어 사라진다
 ovSoak=(x,y,k,p)=>{const f=k<.25?k/.25:1-(k-.25)/.75,R=p.r*(.4+f*.6);g.globalAlpha=.32*(1-k);g.fillStyle='#5a3a1e';el(g,x,y,p.r*1.08,p.r*.42);g.globalAlpha=Math.min(1,f*1.6)*.9;g.fillStyle='#2f8fd6';el(g,x,y,R*f,R*.37*f);g.strokeStyle='#cdefff';g.lineWidth=2;g.beginPath();g.ellipse(x,y,R*f*.62,R*.23*f,0,0,7);g.stroke()};
// 때린 쪽이 여럿이면 그 가운데 이기는 원소 하나
const ovBy=f=>{const d=bSt(f.u).el;return(f.us||[f.by]).find(u=>u&&u!==f.u&&EL[bSt(u).el]&&EL[bSt(u).el].beats==d)};
function ovHit(f,tm){if(!B)return;const by=ovBy(f);if(!by)return;const n=bSt(by).el;f.ov=n;if(!jOn())return;const b=bx(f.u),a=bx(by),z=Math.min(1.7,(f.u.hero?1:SP[f.u.id].z)*(B.boss&&B.foes.includes(f.u)?1.8:1)),x=b.x,y=b.y-27*z,D=Math.hypot(b.x-a.x,b.y-a.y)||1,ux=(b.x-a.x)/D,uy=(b.y-a.y)/D,A=Math.atan2(uy,ux),C=OVN[n],P=JU.P;
 b.rx=(b.rx||0)*1.7;JU.sh={t0:tm,a:Math.max(JU.sh?JU.sh.a:0,7.5),d:Math.max(JU.sh?JU.sh.d:0,250)};JU.stop=Math.max(JU.stop,tm+85);snd(n);if(P.length>170)return;
 const fly=(k,q,v0,v1,sp,o)=>{for(let i=0;i<k;i++){const t=A+ovR(-sp,sp),v=ovR(v0,v1);P.push({f:q,x:x+ovR(-7,7)*z,y:y+ovR(-9,9)*z,vx:Math.cos(t)*v,vy:Math.sin(t)*v*.8-(o.up||0),g:o.g||0,t0:tm+(o.dl||0)+ovR(0,30),d:ovR(o.d0,o.d1),r:ovR(o.r0,o.r1)*z*1.2,c:o.c[i%o.c.length],a:ovR(0,6),w:ovR(-7,7),o:o.o||.7,q:[0,0,0,0,0,0].map(()=>ovR(.7,1.15))})}};
 P.push({f:ovStar,x,y,r:44*z,t0:tm,d:170,c:C[2],a:ovR(0,.4)},{k:'r',x,y,r:60*z,t0:tm+30,d:300,c:C[2]});
 for(let i=0;i<9;i++){const t=A+ovR(-1,1),v=ovR(.22,.42);P.push({k:'l',x,y,vx:Math.cos(t)*v,vy:Math.sin(t)*v*.8,r:3.2,t0:tm,d:ovR(190,300),c:i%3?C[2]:'#fffdf0'})}
 if(n=='땅'){P.push({f:ovSoak,x,y:b.y+3*z,r:34*z,t0:tm+120,d:560});fly(13,ovDrop,.06,.2,1.5,{up:.13,g:.00052,d0:380,d1:560,r0:2.4,r1:5,c:['#6cc4f7','#9fdcff']});fly(6,ovClod,.05,.16,1.4,{up:.12,g:.00052,d0:380,d1:540,r0:3,r1:5.5,c:['#a8743c','#c79a60']})}
 else if(n=='물'){for(let i=0;i<7;i++)P.push({f:ovFlame,x:x+(i-3)*9*z+ovR(-3,3)*z,y:b.y-ovR(2,24)*z,r:ovR(8,13)*z,a:ovR(0,6),t0:tm+10,d:ovR(400,580)});fly(12,ovDrop,.09,.26,1.1,{up:.1,g:.0005,d0:340,d1:520,r0:2.4,r1:4.8,c:['#6cc4f7','#c4ecff']});fly(7,ovPuff,.01,.05,1.6,{up:.08,dl:150,d0:480,d1:720,r0:12,r1:19,o:.78,c:['#ffffff','#e6eef2']})}
 else if(n=='불'){fly(14,ovEmber,.06,.21,1.4,{up:.09,g:.00016,d0:420,d1:680,r0:2.2,r1:4.2,c:['#ff8a2a']});fly(6,ovPuff,.01,.05,1.6,{up:.075,dl:110,d0:500,d1:720,r0:11,r1:17,o:.55,c:['#5a514e','#7d736e']})}
 else{fly(11,ovClod,.12,.3,.75,{up:.07,g:.0004,d0:360,d1:540,r0:2.8,r1:6,c:['#a8743c','#c79a60','#8a5c30']});fly(5,ovPuff,.08,.17,.7,{up:.02,d0:420,d1:600,r0:13,r1:20,o:.6,c:['#cfae7c','#b8935e']});for(let i=0;i<3;i++)P.push({f:ovWind,x:x+(-14*ux)*z,y:y+(i-1)*15*z,vx:ux*.26,vy:uy*.26,r:46*z,dx:ux,dy:uy,t0:tm+i*30,d:260})}}
{const h0=jHit;jHit=function(f,tm){h0(f,tm);try{ovHit(f,tm)}catch(e){}}}
