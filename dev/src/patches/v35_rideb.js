/* ---------- v3.5 타고 싸우기: 탄 채로 달려들고, 휘두르고, 맞고, 이긴다 ----------
   전에는 펫을 타면 공격할 때 그림이 멈춘 채 앞으로 밀려 나가기만 했다. 이제 탄 펫이 뛰어들어 때리고(동작 그림이 있는 종은 그 그림으로), 나루는 등 위에서 무기를 휘두른다.
   새 그림은 쓰지 않는다. 나루는 「공격」 그림의 허리 위와 「탑승」 그림의 허리 아래를 그릴 때 이어 붙인다. 허리 자리는 resource-pack.json 의 cellSeats (characters/hero 의 attack, ride)에 적혀 있다.
   시간표(bk, 밀리초)는 펫의 공격과 같다: 0~240 달려들기, 240~330 웅크리기, 330~500 때리기, 500~820 돌아오기 */
window.RSW=null; // 나루가 등 위에서 보일 공격 그림의 칸(0~3). null 이면 그냥 앉아 있다
// 칸마다 허리 아래로 내려오는 팔과 무기: [허리에서 왼쪽으로, 아래로] (허리에서 발까지를 1로 본 길이)
const RSIDE=[[-.33,.25],[-.51,.16],[-.85,.36],[-.46,.6]];
function rideSwing(c,x,y,k,i){const q=CUST['h_'+PAL.k];if(!q)return false;const R=frameOf(q,'nw','ride',0),T=frameOf(q,'nw','attack',i),r=R[0],a=T[0];if(R[3]!='ride'||T[3]!='attack'||R[1]||T[1]||!r||!a||r[8]==null||a[8]==null)return false;
 const u=refH('h_'+PAL.k)/q.H*q.o.s*k,U=a[5]-a[9],bx0=r[8]-r[4],by0=r[9]-r[5],ov=U*.08,z=.97;c.save();c.translate(x+q.o.dx*k*.5,y+q.o.dy*k*.5);c.scale(u,u);c.imageSmoothingEnabled=false;
 // 허리 아래: 앉은 다리
 const cut=Math.max(0,Math.min(r[3]-1,Math.round(r[9]-U*.03)));c.drawImage(q.cv,r[0],r[1]+cut,r[2],r[3]-cut,-r[4],-r[5]+cut,r[2],r[3]-cut);
 // 허리 위: 휘두르는 몸. 허리 점을 맞추고, 내려온 팔과 무기는 따로 덧그린다
 c.translate(bx0,by0);c.scale(z,z);const top=Math.min(a[3],Math.round(a[9]+ov));c.drawImage(q.cv,a[0],a[1],a[2],top,-a[8],-a[9],a[2],top);
 const s=RSIDE[i],w=Math.round(a[8]+s[0]*U),h=Math.min(a[3],Math.round(a[9]+s[1]*U))-top;if(w>0&&h>0)c.drawImage(q.cv,a[0],a[1]+top,w,h,-a[8],-a[9]+top,w,h);c.restore();return true}
{const p0=person;person=function(c,x,y,dir,t,p,walk,s=1,sit,...r){if(window.RSW!=null&&!window.RNO&&sit&&p===PAL&&rideSwing(c,x,y,s*.8,window.RSW))return;return p0(c,x,y,dir,t,p,walk,s,sit,...r)}}
// 동작 그림에서 등이 대기 그림보다 얼마나 움직였는지: 윗부분(위 60%)의 무게중심으로 잰다. 칸마다 한 번만 잰다
const RBK=new Map;
function backAt(q,f){const key=f.join()+q.fr.length,v=RBK.get(q.cv)||new Map;RBK.set(q.cv,v);if(v.has(key))return v.get(key);let o=[0,0];try{const n=4,w=Math.max(1,Math.round(f[2]/n)),h=Math.max(1,Math.round(f[3]*.6/n)),cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(q.cv,f[0],f[1],f[2],f[3]*.6,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let a=0,sx=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>60){a++;sx+=i}o=[(a?sx/a:w/2)*n-f[4],-f[5]]}catch(e){}v.set(key,o);return o}
// 싸움에서 탄 모습 (drawBattle 이 부른다). bk: 공격을 시작한 뒤 지난 시간(없으면 -1), fl: 맞아서 깜빡이는 순간
function rideBat(c,m,x,y,sc,tm,fl,b,bk){const win=!!(B.won&&B.chr),ht=tm-b.fl,q=CUST[m.id],Z=SP[m.id].z,run=bk>=0&&bk<240,ret=bk>=500,ease=v=>v*v*(3-2*v),
  rise=bk>=330&&bk<500?Math.sin((bk-330)/170*Math.PI):0;let rot=0,hop=0,sx=1,sy=1;
 const hp=window.HT15P&&HT15P();if(!reduce&&!hp){if(run){rot=-.07*ease(bk/240);hop=Math.abs(Math.sin(bk/240*Math.PI*2))*5}else if(bk>=240&&bk<330){const v=Math.sin((bk-240)/90*Math.PI/2);rot=-.07+.16*v;sy=1-.07*v;sx=2-sy}else if(bk>=330&&bk<500){rot=.09-.24*Math.min(1,(bk-330)/70);hop=rise*13}else if(ret){rot=-.15*(1-ease(Math.min(1,(bk-500)/220)));hop=Math.abs(Math.sin((bk-500)/320*Math.PI*2))*4}
  else if(ht<360)rot=.11*(1-ht/360);else if(win)hop=Math.abs(Math.sin((tm-B.won)/210))*9}
 const act=!window.PACT?null:bk>=0?(!(hp&&!hp.A)&&PACT(m.id,'attack')?'attack':null):win?(PACT(m.id,'victory')?'victory':null):ht<360?(PACT(m.id,'hit')?'hit':null):null;
 window.RSW=win&&bk<0?0:bk>=250&&bk<345?0:bk>=345&&bk<415?1:bk>=415&&bk<560?2:bk>=560&&bk<660?3:null;
 c.save();if(!act&&(bk>=0||win||ht<380)){c.translate(x,y);petMove(c,m,b,bk,tm,-1,sc,0,win&&bk<0)}else{c.translate(x,y-hop);c.rotate(rot);c.scale(sx,sy)}
 try{let done=false;if(act&&q){const F=frameOf(q,'nw','idle',0),f=F[0],i=act=='attack'?(hp?hp.i:bk<140?0:bk<300?1:bk<560?2:3):0,T=frameOf(q,'nw',act,i),g0=T[0];
   if(f&&g0&&f[8]!=null&&!f[10]&&T[3]==act&&!T[1]){const s2=sc*rideS(m.id),k=s2*Z*1.1,u=refH(m.id)/q.H*q.o.s*k,rf=rideFix(m,-1,3,PAL,void 0),A0=backAt(q,f),A1=backAt(q,g0),mx=(A1[0]-A0[0])*u*.7,my=(A1[1]-A0[1])*u*.8,
     ox=(F[1]?-1:1)*(f[8]-f[4])*u+q.o.dx*k*.5+mx+(rf?(rf.dx||0)*sc:0),oy=(f[5]-f[9])*u-q.o.dy*k*.5-my+(q.o.seat||0)*k*.5+(rf?rf.lift*sc:0);
     CA=act;CAT=act=='attack'?[32,97,162,227][i]:act=='victory'?tm-B.won:0;mon(c,m.id,0,0,s2,-1,tm,fl,false,true);CA=null;if(fl)c.globalAlpha=.45;person(c,ox,-oy,3,tm,PAL,false,sc*1.2,true,-1,void 0,'nw');c.globalAlpha=1;done=true}}
  if(!done)rider(c,m,0,0,sc,-1,3,tm,fl)}finally{CA=null;window.RSW=null;c.restore()}}
