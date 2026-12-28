/* ---------- v3.7 거대 보스 ----------
   태고의 섬 「거인의 들」에 산만 한 짐승이 서 있다. 월요일마다 태산등 → 벼락뿔 → 그믐 차례로 바뀐다 (V37.giant.order).
   - 토벌은 세 가지 크기(tiers)이고, 깎은 HP 는 그 주 동안 남아서 여러 번 나누어 싸워도 된다. 져도, 물러나도 잃는 것이 없다.
   - 싸우는 중에 HP 가 66%, 33% 아래로 내려가면 모습과 이름, 공격이 바뀐다 (forms). 두 번째부터는 두 번씩 움직이는 것도 있다.
   - 큰 공격은 한 차례 힘을 모은 뒤에 나온다. 그동안 최대 HP 의 V37.stop 만큼 깎으면 끊기고 잠깐 비틀거린다 (머리 위의 노란 막대).
   - 거인마다 여기서만 나오는 장비가 있다: 태산등 갑옷, 벼락뿔 무기, 그믐 장신구. 토벌 크기마다 a, b, c 세 단계.
   저장: S.fl.gw {w 주 번호, h {크기: 남은 HP 비율}, n {크기: 이번 주에 쓰러뜨린 횟수}}, S.fl.gk {거인: {크기: 모두 쓰러뜨린 횟수}} */
const GT37=V37.giant&&C3&&W34.ok?V37.giant:null;
const weekNo=()=>{const d=new Date;return Math.floor((Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)+3)/7)},GORD=GT37?GT37.order.filter(k=>GT37.boss[k]&&SP[GT37.boss[k].forms[0].sp]):[];
const giantOf=(w=weekNo())=>GORD[((w%GORD.length)+GORD.length)%GORD.length],nextMon=()=>7-(new Date().getDay()+6)%7;
function gwk(){const w=weekNo(),q=S.fl.gw;if(!q||q.w!==w)S.fl.gw={w,h:{},n:{}};return S.fl.gw}
const gkN=(id,k)=>{const q=(S.fl.gk||{})[id]||{};return k?q[k]|0:Object.values(q).reduce((a,b)=>a+(b|0),0)},gLeft=k=>{const v=gwk().h[k];return v==null?1:v},gGear=(id,k)=>[GT37.boss[id].gear,id+'_'+k];
const pct37=v=>Math.max(1,Math.ceil(v*100))+'%';

/* ----- 싸움 ----- */
// 지도에서 거인에게 다가가면 화면이 위를 조금 더 보여 준다 (머리까지 보이게)
function camUp37(){const n=GT37&&W34.npc.giant37;if(!n||S.map!='isle')return 0;const d=Math.max(0,Math.hypot(n.x-S.fx,n.y-S.fy)-3);return 74*sm37(0,1,1-d/9)}
function giantForm0(u,G,i){const f=G.forms[i];u.id=f.sp;u.name=f.n;u.gf=i;return f}
async function giantFight(id,T,prac){const G=GT37.boss[id],F=G.forms,r0=prac?1:gLeft(T.k),u=mk(F[0].sp,Math.min(LVMAX,T.lv));u.g=[1,1,1,1];u.t={hp:T.hp,atk:T.atk};let fi=0;F.forEach((f,i)=>{if(r0<=f.at)fi=i});const f=giantForm0(u,G,fi),m=st(u).mhp;u.hp=Math.max(1,Math.round(m*r0));if(f.fx)setTimeout(()=>{if(B&&B.foes[0]==u)sfx(u)[f.fx]=99},0);
 healAll();{const M=MAPS.isle;try{M.bp=g.createPattern(IM.giantfloor,'repeat');M.bp.setTransform(new DOMMatrix([.72,.36,-.72,.36,0,0]))}catch(e){}}
 let won=false;const r=await battle([u],true,{id:'g_'+id,giant:G,gid:id,soft:1,flee:1,nc:1,area:'isle',bgm:'giant',bz:GT37.bz*(f.z||1),tall:G.tall||1,bp:f.bp,nocap:'거인은 길들일 수 없다.',intro:`${f.n}${j(f.n,'이','가')} 땅을 울리며 고개를 든다!${r0<1?` (남은 HP ${pct37(r0)})`:''}`,onWin:async()=>{won=true}});mode='talk';ui();
 const left=won?0:Math.max(.005,u.hp/m);healAll();if(prac){await talk([won?`연습에서 ${G.n}${j(G.n,'을','를')} 쓰러뜨렸다! 연습에는 보상이 없다.`:'연습을 마쳤다. 잃은 것은 없다.']);save();hud();return won}
 const W=gwk();if(!won){W.h[T.k]=+left.toFixed(4);save();hud();await talk([r=='run'?`${G.n}에게서 물러났다. (남은 HP ${pct37(left)})`:`밀려났다… 하지만 ${G.n}도 크게 다쳤다! (남은 HP ${pct37(left)})`,'깎은 HP는 이번 주 동안 그대로 남는다. 토벌대가 상처를 돌봐 주어 모두 기운을 되찾았다.']);return false}
 const first=!(W.n[T.k]|0),[t,k]=gGear(id,T.k),R=first?{...GT37.first[T.k],gear:[[t,k]]}:GT37.again[T.k]||{};W.h[T.k]=1;W.n[T.k]=(W.n[T.k]|0)+1;const K=S.fl.gk||(S.fl.gk={});(K[id]||(K[id]={}))[T.k]=gkN(id,T.k)+1;
 snd('level');const L=[`${G.n}${j(G.n,'이','가')} 무릎을 꿇었다! 「${T.n}」 성공!`,`얻은 것: ${rwd(R)}`];if(first&&GT[t][k]&&S.hero[t=='acc'?'acc':t]!=k)L.push(`「${GT[t][k].n}」${j(GT[t][k].n,'은','는')} 「가방 → 장비」에서 바꿔 낄 수 있다.${S.hero.lv<gLv(t,k)?` (Lv${gLv(t,k)}부터)`:''}`);
 for(const a of achNew())L.push(`업적 「${a[1]}」 달성! 「이벤트 → 업적」에서 보상을 받자.`);save();hud();await talk(L);return true}
// 모습이 바뀐다: 두 모습이 번갈아 깜빡이다가 새 모습으로 굳는다
async function giantTurn(u,G,i){const f=G.forms[i],a=u.id;u.chg=null;snd('roar',1.9);log(f.say);B.gfl={t0:now(),k:0};for(let n=0;n<(reduce?1:7);n++){u.id=n%2?a:f.sp;await sleep(105)}giantForm0(u,G,i);B.bp=f.bp;B.opt.bz=GT37.bz*(f.z||1);bFit();if(f.fx)sfx(u)[f.fx]=99;B.gfl={t0:now(),k:1};snd('crit');hud();await msg(f.say,1500)}
{const a0=bossAct;bossAct=async function(u,al,P){const G=B&&B.opt&&B.opt.giant;if(!G)return a0(u,al,P);const m=st(u).mhp,F=G.forms;
 if(u.stg===B.round||(u.chg&&u.cgr===B.round))return; // 비틀거리는 차례, 막 힘을 모으기 시작한 차례에는 더 움직이지 않는다
 let i=u.gf|0;while(i+1<F.length&&u.hp/m<=F[i+1].at)i++;if(i!=(u.gf|0))return giantTurn(u,G,i);
 if(u.chg&&(u.cg0-u.hp)/m>=(V37.stop||.035)){const n=u.chg.n;u.chg=null;u.stg=B.round;sfx(u).brk=Math.max(sfx(u).brk|0,3);snd('crit');B.ft.push({u,t:'끊겼다!',t0:now(),c:'#ffe066',dy:-40});return msg(`몰아친 공격에 ${nm(u)}의 「${n}」${j(n,'이','가')} 끊겼다! 비틀거리는 동안 더 아프게 맞는다.`,1200)}
 const c0=u.chg;await a0(u,al,B.bp);if(u.chg&&u.chg!==c0){u.cg0=u.hp;u.cgr=B.round;u.cgt=now()}}}

/* ----- 싸움터의 모습: 거인마다, 모습마다 하늘과 땅이 달라진다 ----- */
const GPT=[];for(let i=0;i<64;i++)GPT.push([Math.random(),Math.random(),Math.random()]);
// 땅의 금: 가운데에서 바깥으로 갈수록 가늘어지는 들쭉날쭉한 조각. w 배로 굵게 그린다
const CRK37=(()=>{const L=[],mk=(x,y,a,n,w0,s)=>{const P=[[x,y,w0]];for(let k=1;k<=n;k++){const t=a+(k%2?1:-1)*(.28+hash(s,k)*.5),d=15+hash(s,k+30)*20;x+=Math.cos(t)*d;y+=Math.sin(t)*d*.52;P.push([x,y,w0*(1-k/n)])}return P};
 for(let i=0;i<11;i++){const a=i/11*6.283+(hash(i,3)-.5)*.4,P=mk(Math.cos(a)*34,Math.sin(a)*17,a,7+Math.floor(hash(i,5)*4),5.2,i*7+1);L.push(P);const m=P[3+Math.floor(hash(i,9)*2)];if(m)L.push(mk(m[0],m[1],a+(hash(i,8)>.5?.9:-.9),4,2.6,i*7+4))}return L})();
function crack37(c,w){g.fillStyle=c;for(const P of CRK37){g.beginPath();const n=P.length;for(let k=0;k<n;k++){const[x,y,q]=P[k];g.lineTo(x,y-q*w)}for(let k=n-1;k>=0;k--){const[x,y,q]=P[k];g.lineTo(x+q*w*.6,y+q*w)}g.closePath();g.fill()}}
function giantBg(tm){const o=B.opt,k=o.gid,u=B.foes[0],i=u.gf|0,b=bx(u),z=bZ(),X=bX()+(b.x-360)*z,Y=bY()+(b.y-250)*z,a=reduce?.6:.5+.5*Math.sin(tm/620),tt=reduce?4e3:tm;g.save();g.setTransform(DK,0,0,DK,0,0);
 const rad=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,r*.06,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)},full=c=>{g.fillStyle=c;g.fillRect(0,0,W,H)},top=(c,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,h)},
  bits=(n,f)=>{for(let e=0;e<n;e++){const[p,q,c]=GPT[e%64];f(p,((tt/(2600+c*4200)+q)%1),c,e)}};
 if(k=='taesan'){full(['rgba(70,54,30,.2)','rgba(60,20,8,.3)','rgba(70,10,0,.42)'][i]);
  if(i){g.save();g.translate(X,Y);g.scale(z*(i==2?1.45:1.05),z*(i==2?1.45:1.05));for(const[w,c]of[[1.5,'rgba(38,12,4,.85)'],[1,`rgba(236,70,10,${.75+.25*a})`],[.62,`rgba(255,150,36,${.75+.25*a})`],[.26,'rgba(255,240,180,.95)']])crack37(c,w);g.restore();g.globalCompositeOperation='lighter';rad(X,Y-20*z,(i==2?330:220)*z,`rgba(255,110,20,${.26+.14*a})`)}
  bits(i?16+i*18:14,(p,q,c)=>{const x=p*W+Math.sin(tt/900+c*9)*16,y=i?H*(1.04-q*1.1):H*(.1+q*.9);g.globalAlpha=Math.sin(q*3.14)*(i?.9:.35);g.fillStyle=i?(c>.5?'#ffd060':'#ff6a20'):'#cbb892';const r=i?1.2+c*2:1.5+c*2.4;g.fillRect(x,y,r,r)})}
 else if(k=='byeorak'){full(['rgba(26,34,60,.34)','rgba(16,24,66,.5)','rgba(60,44,10,.36)'][i]);top(['rgba(24,30,52,.75)','rgba(12,16,48,.85)','rgba(70,46,6,.8)'][i],H*.55);
  g.lineCap='round';bits(20+i*8,(p,q,c)=>{const x=W*(1.2-q*1.5),y=p*H,l=40+c*90;g.globalAlpha=Math.sin(q*3.14)*.3;g.strokeStyle=i==2?'#ffeeb0':'#dcecff';g.lineWidth=1+c;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y-l*.12);g.stroke()});g.globalAlpha=1;
  if(i){const Pd=i==2?1900:2700,n=Math.floor(tt/Pd),t=tt%Pd,e=t<300?1-t/300:0;if(e>0||reduce){const c=i==2?'255,236,120':'190,230,255',s=reduce?.5:e;g.fillStyle=`rgba(${c},${.2*s})`;g.fillRect(0,0,W,H);for(let q=0;q<i;q++){let x=W*(.08+hash(n,q)*.84),y=-10;const ty=H*(.35+hash(n,q+5)*.45);g.beginPath();g.moveTo(x,y);for(let v=0;v<9;v++){x+=(hash(n,q*9+v)-.5)*46;y+=(ty+10)/9;g.lineTo(x,y)}g.lineJoin='round';for(const[w,al]of[[13,.22],[6,.5],[2.4,1]]){g.lineWidth=w;g.strokeStyle=`rgba(${w<3?'255,255,255':c},${al*s})`;g.stroke()}rad(x,y,60,`rgba(${c},${.6*s})`)}}
   g.globalCompositeOperation='lighter';rad(X,Y-60*z,200*z,i==2?`rgba(255,200,40,${.16+.12*a})`:`rgba(70,150,255,${.16+.12*a})`)}}
 else{full(['rgba(12,8,38,.6)','rgba(24,30,72,.46)','rgba(66,0,10,.46)'][i]);top(['rgba(8,4,28,.8)','rgba(16,22,60,.7)','rgba(40,0,8,.8)'][i],H*.7);
  g.fillStyle='#fff';for(let n=0;n<46;n++){g.globalAlpha=(.25+.55*Math.abs(Math.sin(tt/900+n*1.7)))*(i==2?.4:1);g.fillRect(hash(n,71)*W,hash(n,72)*H*.4,1.6,1.6)}g.globalAlpha=1;
  const mx=W*(W<600?.8:.1),my=H*(W<600?.3:.4),r=H*[.1,.115,.16][i]*(i==2?1+.03*a:1),c=['214,206,255','236,242,255','255,60,44'][i];g.globalCompositeOperation='lighter';rad(mx,my,r*3.6,`rgba(${c},${i==2?.42:.26})`);g.globalCompositeOperation='source-over';
  g.save();g.beginPath();if(i==0){g.arc(mx,my,r,.6,5.2);g.arc(mx+r*.46,my-r*.22,r*.86,4.7,1.05,true)}else if(i==1){g.arc(mx,my,r,Math.PI*.42,Math.PI*1.42);g.quadraticCurveTo(mx+r*.12,my,mx+Math.cos(Math.PI*.42)*r,my+Math.sin(Math.PI*.42)*r)}else g.arc(mx,my,r,0,7);g.closePath();const q=g.createRadialGradient(mx-r*.3,my-r*.3,r*.1,mx,my,r);q.addColorStop(0,i==2?'#ff9a80':'#ffffff');q.addColorStop(1,i==2?'#c01420':`rgb(${c})`);g.fillStyle=q;g.fill();if(i==2){g.clip();g.fillStyle='rgba(90,0,14,.35)';for(const[dx,dy,s]of[[-.3,.2,.26],[.35,-.25,.18],[.2,.45,.14],[-.45,-.4,.12]]){g.beginPath();g.arc(mx+dx*r,my+dy*r,s*r,0,7);g.fill()}}g.restore();
  g.globalCompositeOperation='lighter';bits(i==2?40:24,(p,q,c2)=>{const x=p*W+Math.sin(tt/1400+c2*9)*30,y=H*(1.02-q*1.05);g.globalAlpha=Math.sin(q*3.14)*.7;g.fillStyle=['#8a6cff','#dfe8ff','#ff3a30'][i];g.beginPath();g.arc(x,y,1+c2*2.2,0,7);g.fill()});g.globalAlpha=1;rad(X,Y-40*z,210*z,`rgba(${c},${.12+.08*a})`)}
 // 힘을 모으는 동안: 둘레의 빛이 거인에게 빨려 든다
 if(u.chg&&u.hp>0){const c={taesan:'255,150,40',byeorak:i==2?'255,232,90':'130,210,255',geumeum:i==2?'255,70,60':'190,170,255'}[k];g.globalCompositeOperation='lighter';g.globalAlpha=1;rad(X,Y-60*z,(150+30*a)*z,`rgba(${c},.55)`);for(let n=0;n<3;n++){const q=reduce?.5:((tm/1100+n/3)%1);g.globalAlpha=q*.8;g.strokeStyle=`rgb(${c})`;g.lineWidth=3;g.beginPath();g.ellipse(X,Y-20*z,(1-q)*210*z+20,((1-q)*210*z+20)*.5,0,0,7);g.stroke()}}
 g.restore()}
// 거인 위에 그리는 것: 끊기 막대, 모습이 바뀔 때의 번쩍임
{const d0=drawBattle;drawBattle=function(tm){const G=B&&B.opt&&B.opt.giant;if(!G)return d0(tm);const e=B.gfl?tm-B.gfl.t0:1e9,sh=!reduce&&e<700&&B.gfl.k?(1-e/700)*7:0;g.save();if(sh)g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);d0(tm);g.restore();const u=B.foes[0],b=bx(u),z=bZ(),X=bX()+(b.x-360)*z,Y=bY()+(b.y-250)*z;
 if(e<620){g.save();if(!reduce){g.fillStyle=`rgba(255,250,230,${(B.gfl.k?.62:.3)*(1-e/620)})`;g.fillRect(0,0,W,H)}g.lineWidth=8*(1-e/620)+1;g.strokeStyle=`rgba(255,255,255,${1-e/620})`;g.beginPath();g.ellipse(X,Y-40*z,e*.7+20,e*.45+12,0,0,7);g.stroke();g.restore()}
 // 이름과 HP: 왼쪽 위에 크게. 모습이 바뀌는 자리(66%, 33%)에 금을 긋는다
 const m=st(u).mhp,bw=Math.min(236,W*.33),x=W<600?8:Math.max(92,W*.02+92),y=W<600?44:8,r=Math.max(0,u.hp/m),rr=(x,y,w,h,q)=>{g.beginPath();g.roundRect?g.roundRect(x,y,Math.max(0,w),h,q):g.rect(x,y,Math.max(0,w),h)};g.save();g.fillStyle='rgba(28,16,8,.84)';g.strokeStyle='#8a6440';g.lineWidth=2;rr(x,y,bw,39,8);g.fill();g.stroke();g.font='15px '+FONT;g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle='#ffe9a8';g.fillText(nm(u),x+9,y+17);g.textAlign='right';g.font='13px '+FONT;g.fillStyle='#f3e2c0';g.fillText('Lv'+u.lv+' · '+(u.hp>0?pct37(r):'0%'),x+bw-9,y+17);
 g.fillStyle='#120804';rr(x+8,y+23,bw-16,10,4);g.fill();if(r>0){const q=g.createLinearGradient(0,y+23,0,y+33);q.addColorStop(0,'#ff9a62');q.addColorStop(1,'#c4281a');g.fillStyle=q;rr(x+9,y+24,(bw-18)*r,8,3);g.fill()}g.fillStyle='rgba(255,240,200,.85)';for(const f of G.forms.slice(1))g.fillRect(x+9+(bw-18)*f.at-1,y+23,2,10);
 if(u.chg&&u.hp>0){const p=Math.max(0,Math.min(1,(u.cg0-u.hp)/m/(V37.stop||.035))),y1=y+44,on=!reduce&&Math.sin(tm/110)>0;g.fillStyle='rgba(28,16,8,.88)';g.strokeStyle=on?'#ffe066':'#c8862a';rr(x,y1,bw,34,8);g.fill();g.stroke();g.textAlign='left';g.font='13px '+FONT;g.fillStyle=p>=1?'#b6f28a':'#ffe066';g.fillText(p>=1?'끊었다!':'큰 공격을 모으는 중! 때려서 끊자',x+9,y1+15);g.fillStyle='#120804';rr(x+8,y1+20,bw-16,8,4);g.fill();if(p>0){g.fillStyle=p>=1?'#8be34f':'#ffc53a';rr(x+9,y1+21,Math.max(5,(bw-18)*p),6,3);g.fill()}}
 g.restore()}}

/* ----- 거대 보스 창 ----- */
function giantWin(){dlgOff();return new Promise(res=>{const wk=giantOf();let sel=wk;const shut=v=>{winShut();res(v||null)};{const e=$('gw37');if(!e){const s=mkEl('style');s.id='gw37';s.textContent=`#win .g37{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.3fr);gap:12px}#win .g37 .pic{border-radius:10px;border:2px solid #6b4a30;overflow:hidden}#win .g37 .pic canvas{display:block;width:100%;height:auto;border:0;background:none;border-radius:0}
#win .g37 .tr{display:grid;grid-template-columns:42px minmax(0,1fr) auto;gap:4px 9px;align-items:center;padding:7px 8px;border-radius:9px;background:rgba(255,236,200,.08);border:1px solid rgba(255,230,180,.2);margin-bottom:7px}#win .g37 .tr small{display:block;font-size:12.5px;line-height:1.35;opacity:.88}#win .g37 .tr button{min-width:74px;min-height:44px}#win .g37 .tr b{font-size:16px}
#win .g37 .hb{height:9px;border-radius:5px;background:rgba(0,0,0,.5);border:1px solid #6b4a30;overflow:hidden;margin:3px 0}#win .g37 .hb i{display:block;height:100%;background:linear-gradient(#ff8a5a,#c8321e)}#win .g37 p{margin:6px 0;font-size:13.5px;line-height:1.45}`;document.head.append(s)}}
 const draw=()=>{const G=GT37.boss[sel],prac=sel!=wk,w=winOpen('거대 보스',1,()=>shut()),tb=mkEl('div',null,'tabs');for(const k of[wk,...GORD.filter(k=>k!=wk)]){const b=btn((k==wk?'이번 주 · ':'연습 · ')+GT37.boss[k].n,()=>{sel=k;draw()});if(k==sel)b.className='on';tb.append(b)}w.append(tb);
  const C=mkEl('div',null,'g37'),L=mkEl('div'),R=mkEl('div'),pc=mkEl('div',null,'pic'),c=mkEl('canvas'),x=c.getContext('2d');c.width=420;c.height=300;c.setAttribute('role','img');c.setAttribute('aria-label',G.n);{const q=x.createLinearGradient(0,0,0,300),P={taesan:['#6a5a3c','#2c2216'],byeorak:['#3a4a7a','#141a34'],geumeum:['#3c2a6e','#120a26']}[sel]||['#554','#221'];q.addColorStop(0,P[0]);q.addColorStop(1,P[1]);x.fillStyle=q;x.fillRect(0,0,420,300);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(210,262,150,24,0,0,7);x.fill();try{const o=mkC(420,300);monFit(o.getContext('2d'),G.forms[0].sp,420,300);x.drawImage(o,18,10,384,274)}catch(e){}}
  pc.append(c);L.append(pc,mkEl('p',`${G.n} · ${G.t}`),mkEl('p',G.hint,'note'));L.children[1].style.cssText='font-size:16px;color:#ffe9a8;margin:7px 0 2px';
  for(const T of GT37.tiers){const n=prac?0:gwk().n[T.k]|0,lf=prac?1:gLeft(T.k),[t,k]=gGear(sel,T.k),r=mkEl('div',null,'tr'),d=mkEl('div'),bar=mkEl('div',null,'hb'),f=mkEl('i');f.style.width=lf*100+'%';bar.append(f);d.append(mkEl('b',`${T.n} `),mkEl('small',`Lv${T.lv} · 권장 ${T.rec}${lf<1?` · 남은 HP ${pct37(lf)}`:''}`),bar);
   d.append(mkEl('small',prac?`「${GT[t][k].n}」${j(GT[t][k].n,'은','는')} ${G.n}의 주에 얻는다${gOwn(t,k)?' (가지고 있다)':''}`:n?`이번 주 ${n}번 쓰러뜨림 · 다시: ${rw35Txt(GT37.again[T.k])}`:`첫 보상: ${GT[t][k].n}${gOwn(t,k)?'(보유)':''}, ${rw35Txt(GT37.first[T.k])}`));
   const b=btn(prac?'연습':n?'다시':'도전',()=>shut({id:sel,T,prac}));b.setAttribute('aria-label',`${T.n} ${prac?'연습하기':'도전하기'}`);if(!prac&&!n)b.className='go';r.append(icoOf(t,k,40),d,b);R.append(r)}
  C.append(L,R);w.append(C);w.append(mkEl('p',prac?'연습에는 보상이 없고, 깎은 HP도 남지 않는다.':`깎은 HP는 이번 주 동안 남는다. 져도 잃는 것이 없으니 나누어 싸워도 된다. ${nextMon()}일 뒤 월요일에는 ${GT37.boss[giantOf(weekNo()+1)].n}${j(GT37.boss[giantOf(weekNo()+1)].n,'이','가')} 온다.`,'note'));const cb=btn('닫기',()=>shut());cb.style.width='100%';w.append(cb)};draw()})}
async function giantTalk(){if(S.q<2||!S.pets.length)return talk(['산만 한 짐승이 잠들어 있다. 함께 싸울 짐승을 길들인 뒤에 다시 오자.']);for(;;){const a=await giantWin();if(!a)return;await giantFight(a.id,a.T,a.prac)}}

/* ----- 거인의 들 ----- */
if(GT37&&GORD.length){const[fx,fy]=C3.field,n={x:fx,y:fy,big:1,v34:'giant37',f:giantTalk,ms:2.35,lh:172,tall:165};Object.defineProperty(n,'mon',{enumerable:true,get:()=>GT37.boss[giantOf()].forms[0].sp});Object.defineProperty(n,'n',{enumerable:true,get:()=>GT37.boss[giantOf()].n});LNPC.push(n);W34.npc.giant37=n;
 PALS.i_hunt={k:'guard',skin:'#c98f66',fur:'#8a3a2a',spot:'#f7eeda',hair:'#2b1a10'};addNpc34('i_hunt','토벌대장 우레','i_hunt',at36(fx-1,fy+6),async()=>{for(;;){const G=GT37.boss[giantOf()];log(`우레: 이번 주에는 ${G.n}${j(G.n,'이','가')} 깨어났다! ${G.t}이지.`);const i=await choose(['거대 보스에 도전한다','어떻게 싸우는지 묻는다','보상을 묻는다','천막에서 쉰다','나간다']);
  if(i==0)await giantTalk();else if(i==1)await talk([`우레: ${G.hint}`,'우레: 머리 위에 노란 막대가 뜨면 큰 공격을 모으는 중이야. 막대가 다 찰 만큼 때리면 끊을 수 있어. 못 끊겠으면 「방어」로 버텨!','우레: 셋으로 나눈 HP의 고비마다 모습이 바뀐다. 모습이 바뀌면 공격도 달라지니 정신 바짝 차려.']);
  else if(i==2)await talk(['우레: 태산등은 갑옷, 벼락뿔은 무기, 그믐은 장신구를 남긴다. 여기서만 얻을 수 있지. 큰 토벌일수록 좋은 게 나와.','우레: 거인의 심장이 모이면 대장장이 돌망치에게 가져가 봐. 다른 거인의 장비도 만들어 줄 거야.','우레: 같은 거인의 단계 장비 셋을 갖추면 세트 효과도 난다네.']);else if(i==3){healAll();snd('heal');await talk(['토벌대의 천막에서 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud()}else break}});
 const m0=marks;marks=function(){const o=m0();if(S.pets.length&&S.q>=2&&!Object.keys(gwk().n).length)o.set(n.n,'new');return o}}
// 이벤트 창에서 바로 가기
function giantRow(line,go){if(!GT37||!GORD.length)return;const G=GT37.boss[giantOf()],W=gwk(),ok=S.q>=2&&S.pets.length>0,n=GT37.tiers.filter(T=>W.n[T.k]>0).length;line(`이번 주 거대 보스 · ${G.n}`,`싸우는 중에 모습이 바뀌는 큰 짐승. 여기서만 나오는 ${{arm:'갑옷',wep:'무기',acc:'장신구'}[G.gear]}을 준다. (이번 주 ${n}/${GT37.tiers.length}) · 월요일마다 바뀐다`.replace('무기을','무기를').replace('장신구을','장신구를'),ok?'가기':'잠김',go,!ok,ok&&!n,G.forms[0].sp)}
async function giantGo(){const n=W34.npc.giant37;if(!n)return;mode='talk';ui();if(S.map!='isle')await flyTo('isle');const p=at36(n.x+4,n.y+1);if(p){S.x=S.fx=p[0];S.y=S.fy=p[1];S.map=zkey(...p)||S.map;S.dir=3;S.d8='n';mv=null;fol=null;cam.m=null;save();hud()}await sleep(reduce?60:500);await giantTalk();mode='map';idle()}
// 섬에서 목표 창을 누르면 거인에게 걸어간다
{const m0=aqMain;aqMain=function(){const n=W34.npc.giant37;return C3&&inC3()&&n?{to:n,boss:1,txt:`${n.n}에게 가기`}:m0()}}
Object.assign(BGM,{
 giant:{bpm:146,lead:'horn',mel:[45,0,45,0,48,0,47,45,0,0,52,0,51,0,48,0,45,0,45,0,48,0,50,51,52,0,55,0,54,51,48,0],bass:[33,33,0,33,0,33,36,0,33,33,0,39,0,38,36,0],dr:'xxoxxxoo'},
 isle:{bpm:98,lead:'flute',mel:[67,0,0,70,0,72,0,0,70,0,67,0,65,0,0,0,63,0,0,65,0,67,0,0,65,0,63,0,60,0,0,0],bass:[36,0,0,43,0,0,41,0,36,0,0,43,0,0,39,0],dr:'x.ox.xo.'},
 primal:{bpm:112,lead:'horn',mel:[57,0,0,60,0,0,62,0,64,0,62,0,60,0,0,0,57,0,0,60,0,0,65,0,64,0,0,0,0,0,0,0],bass:[33,0,33,0,0,36,0,0,38,0,38,0,0,36,0,0],dr:'x.xo.xxo'},
 starfall:{bpm:74,lead:LEAD.bell?'bell':'flute',mel:[78,0,0,0,85,0,0,83,0,0,0,0,80,0,0,0,76,0,0,0,83,0,0,81,0,0,0,0,78,0,0,0],bass:[30,0,0,0,0,0,37,0,28,0,0,0,0,0,35,0],dr:'x.......'}});
