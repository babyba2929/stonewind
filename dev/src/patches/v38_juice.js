/* ---------- v3.8 타격감과 연출 ----------
   전투: 달려와 등장하고(보스는 떨어져 내린다), 맞으면 화면이 흔들리고 잠깐 멈칫하며 불꽃이 튄다. 치명타는 숫자가 크게 튀어나오고 화면이 번쩍한다. 쓰러지면 연기와 빛이 피어오른다
   지도: 레벨이 오르면 빛 기둥이 서고 나루가 기뻐한다. 나무와 풀이 바람에 흔들리고, 횃불이 일렁이고, 지역마다 잎, 모래, 불티, 먼지가 날린다
   움직임 줄이기(reduce)를 켰거나 화면 품질이 「빠르게」면 흔들림과 날림을 하지 않는다. 그리는 순간에만 있는 값이라 저장하지 않는다 */
const JU={sh:null,fl:null,stop:0,fz:0,P:[],seen:new WeakSet(),up:null,lv:null,leaf:[],lt:0},jE=k=>1-Math.pow(1-k,3),jOn=()=>!reduce;
const jC={땅:['#b6dc7c','#4f8a34'],물:['#c8ecff','#4aa8e8'],불:['#ffe066','#ff6a2a'],바람:['#fff3c4','#e8b53c']};
// 등장: [가로, 세로, 달리는 중]. 적은 왼쪽 위에서, 우리는 오른쪽 아래에서 달려오고 보스는 위에서 떨어진다
const J0=[0,0,0];
function jIn(u,tm){if(!B||!jOn())return J0;if(!B.jt){const E=typeof ENC38=='object'&&ENC38;if(E&&(E.on||E.ph=='hold'||E.ph=='slash'||E.ph=='shock'))return B.foes.includes(u)?[-420,-210,1]:[380,190,1];B.jt=tm}
 const foe=B.foes.includes(u),fast=!!(S.ao&&S.ao.bt&&(AUTO.on||AQ.on)),e=tm-B.jt;if(e>1500)return J0;if(foe&&B.boss){const D=fast?300:430,k=e/D;if(k>=1){if(!B.jl){B.jl=1;if(!B.test)jCam(u,1.36,fast?200:280,fast?240:760,fast?260:460);JU.sh={t0:tm,a:9,d:420};jDust(bx(u),26,1.8);snd('roar',.7)}return J0}return[0,-330*(1-k*k),0]}
 const i=(foe?B.foes:[S.hero,...B.pets]).indexOf(u),D=fast?260:430,k=cl01((e-Math.max(0,i)*(fast?18:45))/D);if(k>=1)return J0;const q=1-jE(k)*.55-k*.45;return foe?[-230*q,-115*q,1]:[210*q,105*q,1]}
function jDust(b,n,z){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=.04+Math.random()*.09;JU.P.push({k:'s',x:b.x+Math.cos(a)*16*z,y:b.y+2+Math.sin(a)*7*z,vx:Math.cos(a)*v*z,vy:Math.sin(a)*v*.45*z-.012,r:5+Math.random()*7,t0:now(),d:420+Math.random()*260,c:'#d8c8a4'})}}
// 카메라: 보스가 내려앉을 때와 쓰러질 때 다가간다
function jCam(u,z,a,h,b){const q=bx(u);JU.cm={x:q.x,y:q.y-46*(SP[u.id]?SP[u.id].z:1),z,t0:now(),a,h,b}}
// 맞은 순간
function jHit(f,tm){const b=bx(f.u),z=f.u.hero?1:SP[f.u.id].z,cy=b.y-28*z*(B.boss&&B.foes.includes(f.u)?1.9:1),big=f.cr||f.ko||f.gang;if(!jOn())return;const us=!B.foes.includes(f.u);JU.sh={t0:tm,a:f.cr?9:f.ko?7:f.gang?8:us?5:3.4,d:f.cr?300:big?260:170};JU.fz=tm;JU.stop=tm+(f.cr?95:big?70:36);if(f.cr)JU.fl={t0:tm,d:140,a:.26};
 const C=f.el&&jC[f.el]||['#fff6cf','#ffc23a'],n=f.cr?16:f.el?12:8;for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.12+Math.random()*.24)*(f.cr?1.5:1);JU.P.push({k:'l',x:b.x+Math.cos(a)*8,y:cy+Math.sin(a)*7,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,r:f.cr?3.2:2.2,t0:tm,d:200+Math.random()*160,c:C[i%2]})}
 if(big||f.el)JU.P.push({k:'r',x:b.x,y:cy,r:f.cr?64:46,t0:tm,d:260,c:C[0]});
 if(f.ko&&B.boss&&!us&&!B.foes.some(q=>q.hp>0)){jCam(f.u,1.5,150,760,560);JU.stop=tm+190}
 if(f.ko){for(let i=0;i<9;i++){const a=Math.random()*6.28;JU.P.push({k:'s',x:b.x+Math.cos(a)*15*z,y:b.y-10*z+Math.sin(a)*8*z,vx:Math.cos(a)*.05,vy:-.03-Math.random()*.03,r:8+Math.random()*8,t0:tm+320+i*18,d:520,c:'#efe6d0'})}for(let i=0;i<8;i++)JU.P.push({k:'g',x:b.x+(Math.random()-.5)*40*z,y:b.y-Math.random()*26*z,vx:0,vy:-.05-Math.random()*.05,r:2.6,t0:tm+380+i*45,d:760,c:'#ffe98a'})}}
function jPart(tm){const P=JU.P;if(!P.length)return;let n=0;g.save();g.lineCap='round';for(const p of P){const e=tm-p.t0;if(e>=p.d)continue;P[n++]=p;if(e<0)continue;const k=e/p.d,x=p.x+(p.vx||0)*e,y=p.y+(p.vy||0)*e;g.globalAlpha=1-k*k;
  if(p.f)p.f(x,y+(p.g||0)*e*e,k,p);
  else if(p.k=='l'){g.strokeStyle=p.c;g.lineWidth=p.r*(1-k*.6);g.beginPath();g.moveTo(x,y);g.lineTo(x-p.vx*70*(1-k),y-p.vy*70*(1-k));g.stroke()}
  else if(p.k=='r'){g.strokeStyle=p.c;g.lineWidth=5*(1-k)+.5;g.beginPath();g.ellipse(p.x,p.y,p.r*jE(k),p.r*.8*jE(k),0,0,7);g.stroke()}
  else if(p.k=='s'){g.globalAlpha=(1-k)*.55;g.fillStyle=p.c;el(g,x,y,p.r*(.7+k*.8),p.r*(.6+k*.7))}
  else{g.fillStyle=p.c;const w=p.r*(1+.5*Math.sin(e/60));g.beginPath();g.moveTo(x,y-w*2);g.lineTo(x+w*.6,y);g.lineTo(x,y+w*2);g.lineTo(x-w*.6,y);g.closePath();g.fill()}}P.length=n;g.restore()}
// 피해 숫자: 튀어나왔다가 포물선으로 뜬다. 우리 편이 맞으면 빨강, 치명타는 크게
function jFt(tm){const N=new Map;g.save();g.textAlign='center';g.lineJoin='round';for(const f of B.ft){const e=tm-f.t0;if(e<0)continue;const b=bx(f.u),dmg=/^-\d/.test(f.t),us=!B.foes.includes(f.u),i=N.get(f.u)||0;N.set(f.u,i+1);if(dmg&&f.cr===void 0){const x=B.fx.find(q=>q.u===f.u&&Math.abs(q.t0-f.t0)<40);f.cr=x&&x.cr?1:0;f.ov=x&&x.ov||'';f.jx=(hash(f.t0|0,i)-.5)*22}
  const k=Math.min(1,e/(f.life||900)),pop=!jOn()?1:e<70?.5+e/70*1.05:e<170?1.55-(e-70)/100*.55:1,sz=f.sz||0?f.sz:dmg?(f.cr?(f.c=='#ffe066'?43:35):us&&f.c=='#ffc680'?19:f.c=='#ffe066'?37:f.ov?33:f.c=='#bcd'?19:26):20/* #ffe066 이기는 원소, #bcd 지는 원소 (v38_elm.js) */,x=b.x+(f.jx||0)*(f.sz?1:jOn()?jE(Math.min(1,k*1.6)):0),zz=f.u.hero?1:Math.min(1.5,SP[f.u.id].z),y=Math.max(b.y-46*zz-(dmg?30*jE(Math.min(1,k*1.5)):16+k*22)+(f.dy||0),f.sz?250+((f.lb?90:62)-bY())/bZ():-1e9);
  g.save();g.globalAlpha=k<.72?1:Math.max(0,(1-k)/.28);g.translate(x,y);g.scale(pop,pop);g.font=`400 ${sz*(f.wk||1)}px Jua,sans-serif`;g.lineWidth=dmg?6:4.5;g.strokeStyle=f.cr||us&&f.c=='#ffe066'?'#7a1206':f.ov?OVN[f.ov][1]:'#24140c';g.strokeText(dmg?f.t.slice(1):f.t,0,0);g.fillStyle=dmg?(f.cr?'#ffe04a':f.ov?OVN[f.ov][0]:f.c=='#ffe066'?'#ffd93a':f.c=='#bcd'?'#a9c8ea':us?'#ff6a55':f.sz?f.c:'#fff'):f.c;g.fillText(dmg?f.t.slice(1):f.t,0,0);if(f.lb){g.font='400 19px Jua,sans-serif';g.lineWidth=5;g.strokeText(f.lb,0,-36);g.fillStyle='#fff';g.fillText(f.lb,0,-36)}if(f.cr){g.font='400 15px Jua,sans-serif';g.lineWidth=4;g.strokeText('치명타!',0,-31);g.fillStyle='#fff';g.fillText('치명타!',0,-31)}g.restore()}g.restore()}
{const d0=drawBattle;drawBattle=function(tm){for(const f of B.fx)if(!JU.seen.has(f)){JU.seen.add(f);try{jHit(f,tm)}catch(e){}}
 let dx=0,dy=0,z=1;const s=JU.sh;if(s){const e=(tm-s.t0)/s.d;if(e>=1)JU.sh=null;else if(e>=0){const a=s.a*(1-e)*(1-e);dx=Math.sin(tm*.13+s.t0)*a;dy=Math.cos(tm*.17+s.t0)*a*.7;z=1+a*2.4/Math.min(W,H)}}
 const T=tm<JU.stop&&JU.fz?JU.fz:tm;let cx=W/2,cy=H/2;const m=JU.cm;if(m&&jOn()){const e=tm-m.t0,k=e<0?0:e<m.a?jE(e/m.a):e<m.a+m.h?1:Math.max(0,1-(e-m.a-m.h)/m.b)**2;if(e>m.a+m.h+m.b)JU.cm=null;else if(k>0){const q=bZ(),Z=1+(m.z-1)*k,fx=bX()+(m.x-360)*q,fy=bY()+(m.y-250)*q;z*=Z;const lx=W/2/z,ly=H/2/z;cx=Math.max(lx,Math.min(W-lx,W/2+(fx-W/2)*k));cy=Math.max(ly,Math.min(H-ly,H/2+(fy-H/2)*k))}}
 if(z!=1){g.save();g.translate(W/2+dx,H/2+dy);g.scale(z,z);g.translate(-cx,-cy);d0(T);g.restore()}else d0(T);if(!B)return;
 if(JU.P.length){const q=bZ();g.save();if(cx!=W/2||cy!=H/2||z!=1){g.translate(W/2+dx,H/2+dy);g.scale(z,z);g.translate(-cx,-cy);g.translate(bX(),bY())}else g.translate(bX()+dx,bY()+dy);g.scale(q,q);g.translate(-360,-250);jPart(tm);g.restore()}
 if(JU.fl){const k=(tm-JU.fl.t0)/JU.fl.d;if(k>=1)JU.fl=null;else if(k>=0){g.fillStyle=`rgba(255,246,214,${JU.fl.a*(1-k)})`;g.fillRect(0,0,W,H)}}}}
{const b0=battle;battle=async function(...a){JU.P.length=0;JU.sh=JU.fl=JU.cm=null;JU.stop=0;const r=await b0(...a);JU.P.length=0;JU.sh=JU.fl=null;return r}}

/* ----- 지도 ----- */
// 바람에 흔들리는 나무와 풀, 일렁이는 횃불. 화면에 바로 그릴 때(g)만 한다
const JSW=/^o_(tree|palm|bush|fern|flower|tuft|shrub|reed)/;let jGl=null;
function jGlow(){if(jGl)return jGl;const c=jGl=mkEl('canvas');c.width=c.height=96;const x=c.getContext('2d'),q=x.createRadialGradient(48,48,2,48,48,48);q.addColorStop(0,'rgba(255,226,130,.85)');q.addColorStop(.3,'rgba(255,150,50,.38)');q.addColorStop(1,'rgba(255,110,20,0)');x.fillStyle=q;x.fillRect(0,0,96,96);return c}
{const a0=A;A=function(c,n,x,y,k,flip){if(c!==g||B||mode=='menu'||!jOn()||UI.q>1)return a0(c,n,x,y,k,flip);
 if(JSW.test(n)&&ZM>ZM0*.8){const t=JU.t,s=(Math.sin(t/1150+x*.013+y*.02)*.6+Math.sin(t/430+x*.03)*.25+.35*JU.w)*(n[2]=='t'&&n[3]=='r'?.014:.034);c.save();c.transform(1,0,-s,1,s*y,0);a0(c,n,x,y,k,flip);c.restore();return}
 a0(c,n,x,y,k,flip);if(n=='o_torch'){const t=JU.t,q=.8+.13*Math.sin(t/70+x)+.09*Math.sin(t/31+y),h=((REFH.o_torch||60)*k*.92)||60,r=(26+3*Math.sin(t/90+x))*q;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.55*q;c.drawImage(jGlow(),x-r,y-h-r,r*2,r*2);c.globalAlpha=1;c.fillStyle='#ffd76a';for(let i=0;i<2;i++){const e=((t/900+i*.5+x*.01)%1),X=x+Math.sin(e*9+i*3+x)*4,Y=y-h-e*26;c.globalAlpha=(1-e)*.9;c.fillRect(X-1,Y-1,2,2)}c.restore()}}}
// 지역마다 날리는 것: [모양, 수, 빛깔들]. 눈 나라와 태고의 섬은 예전 효과(sky36, air37)가 있다
const JAIR={leaf:['l',11,['#8fc04a','#c8d45a','#e8b84a']],gold:['l',13,['#ffd862','#fff0b0','#f0a83c']],petal:['l',11,['#ffd3e2','#fff0f4','#ffe08a']],sand:['d',16,['#f2ddb0','#dcc08a']],ember:['e',15,['#ffb040','#ff7030','#ffe080']],mote:['m',12,['#cfe0ff','#fff4cf']]};
const jAir=z=>{const M=MAPS[z];if(!M||M.c2||M.hm38)return null;if(M.c4)return z=='bloomwood'||z=='mirrorlake'?JAIR.petal:z=='goldfield'||z=='skyhold'?JAIR.gold:JAIR.mote;if(M.cave)return/cave|sand/.test(z)&&z=='sandcave'?JAIR.sand:z=='cave'?JAIR.ember:JAIR.mote;if(M.room||!M.land&&!M.hg)return null;return/volcano/.test(z)?JAIR.ember:/dry|coast|port/.test(z)?JAIR.sand:/jungle|primal|forest/.test(z)?JAIR.leaf:/starfall/.test(z)?JAIR.mote:/highland/.test(z)?JAIR.sand:JAIR.petal};
function jAmb(tm){const T=jAir(S.map);if(!T||!jOn()||UI.q>1)return;while(JU.leaf.length<18)JU.leaf.push([Math.random(),Math.random(),Math.random(),Math.random()]);const[k,n,C]=T,z=ZM/1.35,cx=cam.x*ZM,cy=cam.y*ZM,md=(a,b)=>((a%b)+b)%b,VW=W+80,VH=H+80;g.save();
 for(let i=0;i<n;i++){const[a,b,c,d]=JU.leaf[i],t=tm*(.7+c*.6);g.fillStyle=C[i%C.length];let x,y;
  if(k=='l'){x=md(a*VW+t*.03+cx*.9+Math.sin(t/900+d*9)*22,VW)-40;y=md(b*VH+t*.028+cy*.9,VH)-40;const r=Math.sin(t/420+d*7),s=(3+c*2)*z;g.globalAlpha=.85;g.beginPath();g.ellipse(x,y,s*1.25,s*(.25+.5*Math.abs(r)),r*1.4+d*3,0,7);g.fill()}
  else if(k=='d'){x=md(a*VW+t*.16+cx,VW)-40;y=md(b*VH+t*.02+cy+Math.sin(t/500+d*8)*6,VH)-40;g.globalAlpha=.4+.25*c;g.fillRect(x,y,(9+c*12)*z,1.4*z)}
  else if(k=='e'){x=md(a*VW+cx+Math.sin(t/700+d*8)*18,VW)-40;y=VH-40-md(b*VH+t*.045-cy,VH);g.globalAlpha=.5+.5*Math.sin(t/160+d*9);const s=(1.4+c*1.5)*z;g.fillRect(x,y,s,s)}
  else{x=md(a*VW+cx+Math.sin(t/1500+d*8)*30,VW)-40;y=md(b*VH+cy-t*.008,VH)-40;g.globalAlpha=.18+.22*(1+Math.sin(t/900+d*9));el(g,x,y,(1.5+c*1.6)*z,(1.5+c*1.6)*z)}}g.restore()}
// 레벨이 오른 뒤 지도로 돌아오면: 빛 기둥, 고리, 별, 글
function jLvUp(txt){JU.up={t0:0,txt};snd('level')}
{const i0=idle;idle=function(){i0();try{const v=S.hero.lv,k=S.hero;if(JU.lh!==k||JU.lv==null){JU.lh=k;JU.lv=v}else if(v>JU.lv){const n=v-JU.lv;JU.lv=v;if(!B)jLvUp(`레벨 ${v} · 체력 ${n*(V38.heroHp||0)} · 성장 점수 ${n*3}`)}else if(v<JU.lv)JU.lv=v}catch(e){}}}
{const d0=drawMap;drawMap=function(tm){JU.t=tm;JU.w=Math.max(0,Math.sin(tm/5200))**3;d0(tm);jAmb(tm);const U=JU.up;if(!U)return;if(mode!='map'&&!U.t0)return;if(!U.t0)U.t0=tm;const e=tm-U.t0,D=1900;if(e>=D){JU.up=null;return}const x=(HP37.x+cam.x)*ZM,y=(HP37.y+cam.y)*ZM+3,z=ZM/1.35,a=e<160?e/160:e>1300?Math.max(0,1-(e-1300)/600):1,w=(jOn()?jE(cl01(e/260)):1)*34*z,h=H*.9;
  g.save();g.globalCompositeOperation='lighter';const q=g.createLinearGradient(x-w,0,x+w,0);q.addColorStop(0,'rgba(255,220,110,0)');q.addColorStop(.5,`rgba(255,240,180,${.62*a})`);q.addColorStop(1,'rgba(255,220,110,0)');g.fillStyle=q;g.fillRect(x-w,y-h,w*2,h);
  for(let i=0;i<3;i++){const k=((e/700+i/3)%1);g.globalAlpha=(1-k)*a;g.strokeStyle='#ffe79a';g.lineWidth=3*(1-k)+1;g.beginPath();g.ellipse(x,y,(14+k*52)*z,(6+k*22)*z,0,0,7);g.stroke()}
  g.fillStyle='#fff6c8';for(let i=0;i<14;i++){const k=((e/1000+hash(i,3))%1),X=x+(hash(i,1)-.5)*62*z,Y=y-k*110*z,s=(1.5+hash(i,2)*2.4)*z*(1-k*.5);g.globalAlpha=a*(1-k);g.beginPath();g.moveTo(X,Y-s*2);g.lineTo(X+s*.6,Y);g.lineTo(X,Y+s*2);g.lineTo(X-s*.6,Y);g.closePath();g.fill()}
  g.globalCompositeOperation='source-over';g.globalAlpha=a;const p=e<120?.6+e/120*.65:e<240?1.25-(e-120)/120*.25:1;g.translate(x,y-(S.ride&&activePet()?118:92)*z-Math.min(14,e/60));g.scale(p,p);g.textAlign='center';g.lineJoin='round';g.font='400 26px Jua,sans-serif';g.lineWidth=7;g.strokeStyle='#5a2a06';g.strokeText('레벨 업!',0,0);g.fillStyle='#ffe04a';g.fillText('레벨 업!',0,0);g.font='400 17px Jua,sans-serif';g.lineWidth=5;g.strokeText(U.txt,0,21);g.fillStyle='#fff';g.fillText(U.txt,0,21);g.restore()}}
// 기뻐하는 몸짓: 레벨이 오른 동안 서 있으면
{const p0=person;person=function(c,x,y,dir,t,p,walk,...r){const U=JU.up;if(c===g&&!B&&U&&U.t0&&p===PAL&&typeof walk!='number'&&!CA){const e=t-U.t0,h=jOn()?Math.abs(Math.sin(e/170))*7*Math.max(0,1-e/1500):0;CA='victory';CAT=e;try{return p0(c,x,y-h,dir,t,p,walk,...r)}finally{CA=null}}return p0(c,x,y,dir,t,p,walk,...r)}}
