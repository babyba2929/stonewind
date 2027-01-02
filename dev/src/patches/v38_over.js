/* ---------- 원소로 이겼을 때 ---------- (12-29 사용자 요청) 때린 쪽의 원소가 맞은 쪽을 이기면 보통 타격보다 「세게 맞았다」는 느낌이 난다
   큰 그림을 덧붙여 보니 과하고 부자연스럽다고 해서, 맞은 자리에서 튀는 것(코드)과 타격감으로 바꿨다: 더 밀리고, 잠깐 멈칫하고, 흔들리고, 숫자가 원소 빛깔로 크게 뜬다
   땅 → 물: 몸에서 빠져나온 물줄기가 발밑 땅으로 빨려 든다 / 물 → 불: 몸의 불길이 사그라들며 꺼지고 김이 크게 오른다 / 불 → 바람: 붉게 달아올랐다 식으며 연기가 나고 불씨가 꺼진다 / 바람 → 땅: 몸의 흙이 부스러져 흙덩이, 흙가루, 먼지가 바람에 휘날린다. 0.6~0.9초. 피해와 규칙은 바꾸지 않는다 */
var OVN={땅:['#d6f2a0','#1e4a18','#7cc04a'],물:['#a6e4ff','#0d3a6e','#4ab8ff'],불:['#ffc05a','#7a1a06','#ff7a2a'],바람:['#fff0b0','#5a3a06','#f2c64a']};
const ovR=(a,b)=>a+Math.random()*(b-a),
 ovDrop=(x,y,k,p)=>{g.globalAlpha=k>.7?(1-k)/.3:1;const r=p.r*(1-k*.35);g.fillStyle='#1f6fb8';el(g,x,y,r*1.25,r*1.4);g.fillStyle=p.c;el(g,x,y,r,r*1.12);g.fillStyle='rgba(255,255,255,.85)';el(g,x-r*.3,y-r*.4,r*.32,r*.32)},
 ovClod=(x,y,k,p)=>{g.globalAlpha=k>.7?(1-k)/.3:1;const r=p.r,a=p.a+k*p.w;g.beginPath();for(let q=0;q<6;q++){const t=a+q*1.047,R=r*p.q[q];q?g.lineTo(x+Math.cos(t)*R,y+Math.sin(t)*R*.88):g.moveTo(x+Math.cos(t)*R,y+Math.sin(t)*R*.88)}g.closePath();g.fillStyle=p.c;g.fill();g.lineWidth=1.5;g.strokeStyle='#4a2c14';g.stroke()},
 ovEmber=(x,y,k,p)=>{const r=p.r*(1-k*.55);if(k<.68){g.globalAlpha=1;mgDot(k<.3?'#ffd24a':'#ff6a1e',x,y,r*3);g.fillStyle='#fff3c0';el(g,x,y,r*.75,r*.75)}else{g.globalAlpha=(1-k)/.32;g.fillStyle='#5b504c';el(g,x,y,r*.8,r*.8)}},
 ovPuff=(x,y,k,p)=>{g.globalAlpha=Math.sin(Math.min(1,k*1.25+.12)*Math.PI*.9)*p.o;mgMist(p.c,x,y,p.r*(.55+k*.9),p.r*(.5+k*.75))},
 // 맞은 순간의 번쩍: 흰 속과 원소 빛깔의 뾰족한 별
 ovStar=(x,y,k,p)=>{const R=p.r*(k<.35?.55+k*1.3:1),f=1-k*k;for(const[c,m]of[[p.c,1],['#fffef2',.62]]){g.globalAlpha=f;g.fillStyle=c;g.beginPath();for(let i=0;i<16;i++){const a=p.a+i*.3927,r=i%2?R*m*.34:R*m*(i%4?.72:1);i?g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.86):g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.86)}g.closePath();g.fill()}},
 ovWind=(x,y,k,p)=>{g.globalAlpha=Math.sin(k*Math.PI);const L=p.r*(.6+k*.6);for(const[c,w]of[['#f0b93a',5.5],['#fffbe6',2.4]]){g.strokeStyle=c;g.lineWidth=w*(1-k*.5);g.beginPath();g.moveTo(x-p.dx*L,y-p.dy*L+4);g.quadraticCurveTo(x-p.dx*L*.3,y-p.dy*L*.3-9,x+p.dx*L*.4,y+p.dy*L*.4);g.stroke()}};
// 몸에 붙은 작은 불길이 물을 맞고 푸시식 꺼진다
const ovFlame=(x,y,k,p)=>{const f=k<.2?1:1-(k-.2)/.8,h=p.r*2.6*Math.pow(f,1.25)*(1+.17*Math.sin(k*44+p.a)),w=p.r*(.42+f*.5),sw=Math.sin(k*28+p.a)*p.r*.34;if(f<=.03)return;for(const[c,m,q]of[[k>.6?'#7a2412':'#c23a10',1,1],[k>.7?'#b8461a':'#ff8418',.74,1],['#ffe36e',.44,1-Math.max(0,k-.32)/.3]]){if(q<=0)continue;g.globalAlpha=Math.min(1,f*3)*Math.min(1,q);g.fillStyle=c;g.beginPath();g.moveTo(x+sw*m,y-h*m);g.quadraticCurveTo(x+w*m,y-h*.3*m,x+w*.68*m,y);g.quadraticCurveTo(x,y+w*.42*m,x-w*.68*m,y);g.quadraticCurveTo(x-w*m,y-h*.3*m,x+sw*m,y-h*m);g.fill()}},
 // 불이 꺼지며 남는 붉은 기운: 밝다가 재처럼 식는다
 ovCoal=(x,y,k,p)=>{const f=1-k;g.globalCompositeOperation='lighter';g.globalAlpha=f*f*.75;mgMist('#ff6a1e',x,y,p.r*(.8+k*.25),p.r*(.62+k*.2));g.globalCompositeOperation='source-over';g.globalAlpha=Math.sin(Math.min(1,k*1.2)*Math.PI)*.42;mgMist('#3a2a26',x,y+p.r*.25,p.r*.9,p.r*.5)},
 // 발밑의 흙이 벌어져 물을 삼킨다: 물결 고리가 안으로 좁아지다가 젖은 자국만 남는다
 ovSoak=(x,y,k,p)=>{const op=k<.16?jE(k/.16):1,f=k<.62?1:Math.max(0,1-(k-.62)/.26),R=p.r*op,a=k>.8?(1-k)/.2:1;g.globalAlpha=a*.95;g.fillStyle='#4a2f18';el(g,x,y,R,R*.4);g.fillStyle='#7a5230';el(g,x,y+1.5,R*.9,R*.33);
  if(f>.02){g.fillStyle='#1f6fb8';el(g,x,y+1,R*.8*f,R*.28*f);g.fillStyle='#3f9fe4';el(g,x,y+1,R*.56*f,R*.19*f);for(let i=0;i<3;i++){const q=(k*3.6+i/3)%1,r=R*.82*f*(1-q);g.globalAlpha=a*Math.min(1,q*4)*.95;g.strokeStyle='#dcf4ff';g.lineWidth=2.4*(1-q*.6);g.beginPath();g.ellipse(x,y+1,r,r*.35,0,k*14+i*2,k*14+i*2+4.2);g.stroke()}}
  for(let i=0;i<9;i++){const t=i*.698+p.a,w=(1.7+i%3*.75)*op;g.globalAlpha=a;g.fillStyle='#4a2f18';el(g,x+Math.cos(t)*R,y+Math.sin(t)*R*.4,w*1.25,w);g.fillStyle=i%2?'#a8743c':'#c79a60';el(g,x+Math.cos(t)*R,y+Math.sin(t)*R*.4-.8,w,w*.72)}},
 // 몸에서 빠져나온 물 한 줄기: 살짝 퍼졌다가 발밑으로 휘어 빨려 든다. 뒤로 꼬리가 남는다
 ovPull=(x,y,k,p)=>{const at=q=>{if(q<.26){const m=jE(Math.max(0,q)/.26);return[x+p.ox*m,y+p.oy*m]}const m=(q-.26)/.74,e=m*m*(1.6-.6*m),t=p.a+m*3.4*p.tw,r=(1-e);return[x+p.ox*r*Math.cos(m*2.2*p.tw)+Math.cos(t)*9*r*m,y+p.oy*r+(p.ey-y)*e+p.ox*.18*r*Math.sin(m*2.2)]};
  const[X,Y]=at(k);g.globalAlpha=k>.9?(1-k)/.1:Math.min(1,k*9);g.lineCap='round';const Q=[];for(let i=7;i>=0;i--)Q.push(at(k-i*.036)); // 꼬리는 가늘고 머리는 둥근 물방울
  for(const[c,m,o]of[['#1a5f9f',1.32,0],['#5cbdf6',1,0],['#c9efff',.5,-.22]]){g.fillStyle=c;const U=[],V=[];for(let i=0;i<8;i++){const A=Q[Math.max(0,i-1)],B1=Q[Math.min(7,i+1)],dx=B1[0]-A[0],dy=B1[1]-A[1],L=Math.hypot(dx,dy)||1,w=p.r*m*Math.pow(i/7,1.25);U.push([Q[i][0]-dy/L*w+o*p.r,Q[i][1]+dx/L*w+o*p.r]);V.unshift([Q[i][0]+dy/L*w+o*p.r,Q[i][1]-dx/L*w+o*p.r])}g.beginPath();U.concat(V).forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();el(g,Q[7][0]+o*p.r,Q[7][1]+o*p.r,p.r*m,p.r*m)}};
// 흙덩이: 몸에서 떨어져 바람에 떠밀리며 부스러져 점점 작아지고, 지나간 자리에 흙가루를 흘린다
const ovSoil=(x,y,k,p)=>{const at=q=>{const m=Math.max(0,(q-p.w0)/(1-p.w0)),s=(p.v*m+p.ac*m*m)*p.z;return[x+p.ux*s,y+p.uy*s*.75-(p.h+p.up*Math.sin(Math.min(1,m*1.15)*Math.PI*.8)-p.h*.8*m*m+Math.sin(m*8+p.a)*3)*p.z,m]},[X,Y,m]=at(k),R=p.r*(1-m*.62),f=k>.78?(1-k)/.22:Math.min(1,k*12),a=p.a+m*p.sp*(p.ux<0?-1:1);
  for(let i=1;i<6;i++){const q=at(k-i*.045);if(q[2]<=.02)break;g.globalAlpha=f*(.75-i*.11);g.fillStyle=i%2?'#b98f5c':'#8a6238';const r=R*(.34-i*.03);el(g,q[0]+Math.sin(i*3.1+p.a)*R*.7,q[1]+Math.cos(i*2.3+p.a)*R*.7+i*.8,r,r)}
  g.globalAlpha=f;for(const[c,sc,o]of[['#4a2f18',1.18,0],[p.c[0],1,0],[p.c[1],.62,-.24]]){g.beginPath();p.q.forEach((q,i)=>{const t=a+i*6.283/p.q.length,r=R*q*sc,U=X+Math.cos(t)*r+o*R,W0=Y+Math.sin(t)*r*.9+o*R;i?g.lineTo(U,W0):g.moveTo(U,W0)});g.closePath();g.fillStyle=c;g.fill()}},
 // 흙가루 한 떼: 바람결을 타고 물결치며 흘러간다
 ovGrain=(x,y,k,p)=>{for(const q of p.L){const m=(k-q.t)/q.d;if(m<=0||m>=1)continue;const s=(22*m+185*m*m*q.v)*p.z,b=Math.sin(m*6+q.a)*q.w*p.z*m,X=x+q.x*p.z+p.ux*s-p.uy*b,Y=y+q.y*p.z+p.uy*s*.75+p.ux*b-Math.sin(m*Math.PI)*q.u*p.z;g.globalAlpha=Math.min(1,m*7,(1-m)*2.6)*.95;const L=(1.5+m*7*q.v)*q.r*p.z*.55;g.strokeStyle=q.c;g.lineWidth=q.r*p.z;g.lineCap='round';g.beginPath();g.moveTo(X-p.ux*L,Y-p.uy*L);g.lineTo(X,Y);g.stroke()}},
 // 옆으로 길게 끌리는 흙먼지
 ovHaze=(x,y,k,p)=>{const s=(12*k+95*k*k*p.v)*p.z;g.globalAlpha=Math.sin(Math.min(1,k*1.1+.05)*Math.PI*.95)*p.o;const R=p.r*(.6+k*1.1);g.save();g.translate(x+p.ux*s,y+p.uy*s*.75-k*10*p.z);g.rotate(Math.atan2(p.uy*.75,p.ux));mgMist(p.c,0,0,R*1.75,R*.72);g.restore()},
 // 휩쓸고 지나가는 바람 한 줄기
 ovGust=(x,y,k,p)=>{const M=Math.sin(k*Math.PI),n=12;g.lineCap='round';for(const[c,w]of[['#f0b93a',6],['#fffbe6',2.5]]){g.globalAlpha=M*.9;g.strokeStyle=c;g.lineWidth=w*(1-k*.4);g.beginPath();for(let i=0;i<=n;i++){const q=i/n,s=(q-1)*p.r*(.8+k*.7)+(k*3.4-.45)*p.r,b=Math.sin(q*4.2+k*6)*p.up*q,X=x+p.dx*s-p.dy*b,Y=y+p.dy*s*.8+p.dx*b;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}};
// 때린 쪽이 여럿이면 그 가운데 이기는 원소 하나
const ovBy=f=>{if(f.sm)return null;/* 다굴의 가운데 타격은 작은 불꽃만(0-126) */const d=bSt(f.u).el;return(f.us||[f.by]).find(u=>u&&u!==f.u&&EL[bSt(u).el]&&EL[bSt(u).el].beats==d)};
function ovHit(f,tm){if(!B)return;const by=ovBy(f);if(!by)return;const n=bSt(by).el;f.ov=n;if(!jOn())return;const b=bx(f.u),a=bx(by),z=Math.min(1.7,(f.u.hero?1:SP[f.u.id].z)*(B.boss&&B.foes.includes(f.u)?1.8:1)),x=b.x,y=b.y-27*z,D=Math.hypot(b.x-a.x,b.y-a.y)||1,ux=(b.x-a.x)/D,uy=(b.y-a.y)/D,A=Math.atan2(uy,ux),C=OVN[n],P=JU.P;
 b.rx=(b.rx||0)*1.7;JU.sh={t0:tm,a:Math.max(JU.sh?JU.sh.a:0,7.5),d:Math.max(JU.sh?JU.sh.d:0,250)};JU.stop=Math.max(JU.stop,tm+85);snd(n);if(P.length>170)return;
 const fly=(k,q,v0,v1,sp,o)=>{for(let i=0;i<k;i++){const t=A+ovR(-sp,sp),v=ovR(v0,v1);P.push({f:q,x:x+ovR(-1,1)*(o.sx||7)*z,y:y+ovR(-1,1)*(o.sy||9)*z,vx:Math.cos(t)*v,vy:Math.sin(t)*v*.8-(o.up||0),g:o.g||0,t0:tm+(o.dl||0)+ovR(0,30),d:ovR(o.d0,o.d1),r:ovR(o.r0,o.r1)*z*1.2,c:o.c[i%o.c.length],a:ovR(0,6),w:ovR(-7,7),o:o.o||.7,q:[0,0,0,0,0,0].map(()=>ovR(.7,1.15))})}};
 P.push({f:ovStar,x,y,r:44*z,t0:tm,d:170,c:C[2],a:ovR(0,.4)},{k:'r',x,y,r:60*z,t0:tm+30,d:300,c:C[2]});
 for(let i=0;i<(n=='물'||n=='불'?4:7);i++){const t=A+ovR(-1,1),v=ovR(.22,.42);P.push({k:'l',x,y,vx:Math.cos(t)*v,vy:Math.sin(t)*v*.8,r:3.2,t0:tm,d:ovR(190,300),c:i%3?C[2]:'#fffdf0'})}
 if(n=='땅'){const fy=b.y-1*z;P.push({f:ovSoak,x,y:fy,r:34*z,a:ovR(0,6),t0:tm+40,d:760});for(let i=0;i<12;i++){const t=i*2.4+ovR(-.4,.4);P.push({f:ovPull,x:x+ovR(-8,8)*z,y:y+ovR(-6,8)*z,ox:Math.cos(t)*ovR(20,42)*z,oy:Math.sin(t)*ovR(10,24)*z-8*z,ey:fy,a:ovR(0,6),tw:(i%2?1:-1)*ovR(.8,1.3),r:ovR(3,5.4)*z,t0:tm+i*16,d:ovR(430,580)})}fly(4,ovClod,.05,.15,1.4,{up:.12,g:.00052,d0:360,d1:500,r0:2.6,r1:4.6,c:['#a8743c','#c79a60']})}
 else if(n=='물'){P.push({f:ovCoal,x,y:y+6*z,r:44*z,t0:tm+20,d:640});for(let i=0;i<10;i++)P.push({f:ovFlame,x:x+((i*7%10)-4.5)*7.4*z+ovR(-3,3)*z,y:b.y-(i%3)*ovR(8,15)*z,r:ovR(11,17)*z*(i%3?.86:1),a:ovR(0,6),t0:tm+ovR(0,30),d:ovR(560,780)});
  for(let i=0;i<8;i++)P.push({f:ovDrop,x:x+ovR(-26,26)*z-ux*18*z,y:y-ovR(34,58)*z,vx:ux*.05,vy:.05,g:.0006,r:ovR(3,5)*z,c:i%2?'#6cc4f7':'#c4ecff',t0:tm+i*14,d:ovR(210,280)});
  fly(12,ovPuff,.005,.03,3.1,{up:.085,dl:150,sx:34,sy:20,d0:560,d1:960,r0:12,r1:21,o:.8,c:['#ffffff','#eef3f6','#d8e0e6']})}
 else if(n=='불'){P.push({f:ovCoal,x,y,r:40*z,t0:tm+20,d:560});fly(9,ovEmber,.01,.05,3.1,{up:.055,sx:32,sy:20,g:.00004,d0:560,d1:860,r0:2.4,r1:4.2,c:['#ff8a2a']});fly(11,ovPuff,.005,.03,3.1,{up:.08,dl:90,sx:32,sy:18,d0:560,d1:940,r0:11,r1:19,o:.66,c:['#4e4644','#6d625e','#857a75']})}
 else{const C2=[['#8f6638','#c49a60'],['#7a5430','#a87c48'],['#a37a4a','#d6b27c']],W0={x,ux,uy,z};
  for(let i=0;i<11;i++)P.push({f:ovHaze,...W0,x:x+ovR(-24,24)*z,y:y+ovR(-16,24)*z,vx:0,vy:0,r:ovR(15,24)*z,v:ovR(.75,1.35),o:i%3==1?.62:.82,c:['#efdcb4','#7a5228','#dcc08e'][i%3],t0:tm+i*30,d:ovR(560,820)});
  for(let i=0;i<3;i++)P.push({f:ovGust,x:x-ux*22*z,y:y+(i-1)*19*z,r:54*z,dx:ux,dy:uy,up:(i%2?1:-1)*ovR(6,12)*z,t0:tm+[0,90,180][i],d:ovR(430,560)});
  P.push({f:ovGrain,...W0,y,t0:tm,d:980,L:Array.from({length:62},(_,i)=>({x:ovR(-28,28),y:ovR(-22,26),t:ovR(0,.5),d:ovR(.38,.5),v:ovR(.6,1.15),a:ovR(0,6),w:ovR(3,13),u:ovR(2,18),r:ovR(1.9,4.3),c:['#7a5228','#a87c48','#54371a','#e2c794'][i%4]}))});
  for(let i=0;i<10;i++){const t=i*2.4;P.push({f:ovSoil,...W0,x:x+Math.cos(t)*ovR(6,26)*z,y:b.y+ovR(-3,4)*z,h:ovR(6,44),r:(i<4?ovR(5.4,7.6):ovR(3.4,5))*z,c:C2[i%3],q:Array.from({length:8},()=>ovR(.74,1.12)),a:t,w0:ovR(.02,.2),v:ovR(18,40),ac:ovR(70,125),up:ovR(8,26),sp:ovR(4,8),t0:tm+i*12,d:ovR(660,880)})}}
}
{const h0=jHit;jHit=function(f,tm){h0(f,tm);try{ovHit(f,tm)}catch(e){}}}
