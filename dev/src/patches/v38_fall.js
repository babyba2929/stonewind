/* ---------- 쓰러진 뒤 (2027-01-02 사용자, 추가할 일 0-45, 0-47~0-50) ----------
   1. 쓰러진 펫은 사라지지 않고 누워 있는다: 내 펫, 파티원의 펫, 겨루는 사냥꾼의 펫, 탔다가 쓰러진 펫. 서 있는 것들보다 먼저(뒤에) 그린다. 야생 짐승은 전처럼 사라진다.
      react.png 의 death 가 있으면 마지막 칸, 없으면(직접 넣은 그림) 게임에서 옆으로 눕혀 보인다. 자리에 누가 서면 한 걸음 비켜 눕는다
   2. 내가 쓰러져도 서 있는 파티원이 있으면 전투가 이어진다(on47). 이기면 체력 1로 일어나고 자동은 꺼진다. 기다리는 동안 「마을로 돌아가기」 하나만 보인다
   3. 아주 세게 맞아 쓰러지면 멀리 날아간다. 견주는 값은 V38.fly43(최대 체력의 몇 배를 한 번에 맞았나). 날아간 펫은 전투 뒤 대기(p.rst)로 있고 사용자가 「전투에 내보내기」를 눌러야 다시 나선다
      보스, 이야기 싸움의 짐승은 날아가지 않는다. 처음 배우는 동안(첫 중간 보스 전)은 아무도 날아가지 않는다
   4. 되살리기는 아직 없다. 나중에 넣을 때 FL45.up(누구, 체력) 을 부른다. 검사에서만 부른다
   피해를 넣는 자리(hit, gang, sweep38, pack38)가 flyHp 로 체력을 깎는다(apply26 이 끼워 넣는다) */
const FL45=window.FL45=(()=>{const V=V38.fly43,GO={out:new Set,dn:0};
 const own=u=>!!u&&!u.hero&&(S.pets.includes(u)||B.ex.some(e=>e.pet==u)||B.foes.includes(u)&&u.id!='h38'&&B.foes.some(f=>f.id=='h38')),foe=u=>B.foes.includes(u),L=()=>B.ly45||(B.ly45=[]),F=()=>B.fl45||(B.fl45=new Map),
 learned=()=>!(FR39.on()&&(S.fl.f0|0)<6),
 can=t=>{if(B.test||!learned())return false;if(!foe(t))return true;return!(t.hk||t.cap||t.pl40)&&(B.foes.some(f=>f.id=='h38')||!B.boss&&!B.opt.id)},
 lim=t=>{const g=bx(t).guard;return foe(t)?g?V.gfoe:V.foe:g?V.gus:V.us};
 const mark=(t,dm)=>{if(!B||F().has(t)||!can(t)||dm<st(t).mhp*lim(t))return false;const b=bx(t==B.rp?S.hero:t),d=foe(t)?-1:1,z=bZ(),x1=360+((d>0?W:0)-bX())/z,y1=250-bY()/z+H*.2/z;
   F().set(t,{t0:now()+90,ms:reduce?260:foe(t)?V.ms[1]:V.ms[0],x:b.x,y:b.y,x1:x1+d*26,y1,sx:x1-d*24,d,rm:null});if(S.pets.includes(t))GO.out.add(t);return true};
 const flown=u=>!!(B&&B.fl45&&B.fl45.has(u));
 // 눕는다
 const down=(u,x,y,t)=>{if(flown(u)||L().some(q=>q.u==u))return;L().push({u,x,y,t,ox:0,oy:0,cv:null})};
 const scan=()=>{for(const u of[...B.pets,...B.ex.map(e=>e.pet),...B.foes])if(u&&u.hp<=0&&bx(u).dt&&own(u)&&!cmOf(u)&&!u.cap)down(u,bx(u).x,bx(u).y,bx(u).dt)};
 // 누운 모습을 한 번만 떠서(어둡게) 그 뒤로는 그림 한 장만 그린다. 쓰러진 그림이 없는 펫은 앞모습에서 발밑 그림자를 지우고 떠서 뒤집는다 (그림 파일은 그대로다)
 const N=230,AY=.72,dead=u=>!!(window.PACT&&PACT(u.id,'death')),
 art=(c,u,hd,e,d)=>{const a=CA,t=CAT;CA=hd?'death':null;CAT=Math.min(e,5000);try{mon(c,u.id,0,0,1.25,-d,0,false,false,hd&&d>0)}finally{CA=a;CAT=t}},
 bake=(u,hd,d)=>{const k=Math.min(3,bZ()*DK),c=mkC(Math.ceil(N*k),Math.ceil(N*k)),x=c.getContext('2d',{willReadFrequently:!hd});x.setTransform(k,0,0,k,N/2*k,N*AY*k);art(x,u,hd,5000,d);x.setTransform(1,0,0,1,0,0);
  if(!hd)try{const I=x.getImageData(0,0,c.width,c.height),q=I.data;for(let i=3;i<q.length;i+=4)if(q[i]<150)q[i]=0;x.putImageData(I,0,0)}catch(e){}
  const o=mkC(c.width,c.height),y=o.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(18,12,10,.3)';y.fillRect(0,0,o.width,o.height);return[c,o]};
 const lie=(q,tm)=>{const u=q.u,d=foe(u)?-1:1,e=tm-q.t;if(e<0)return;
  // 그 자리에 다른 이가 서면 비켜 눕는다
  const near=[S.hero,...B.pets,...bExU(),...B.foes].find(v=>v!=u&&v.hp>0&&Math.abs(bx(v).x-q.x)<30&&Math.abs(bx(v).y-q.y)<18),tx=near?d*34:0,ty=near?-d*16:0,s=reduce?1:.12;q.ox+=(tx-q.ox)*s;q.oy+=(ty-q.oy)*s;
  const hd=dead(u),o=Math.max(0,Math.min(1,(e-1000)/300));if(CUST[u.id]&&(!q.cv||q.hd!=hd)&&(!hd||e>1000)){q.cv=bake(u,hd,d);q.hd=hd}
  g.save();g.translate(q.x+q.ox,q.y+q.oy);g.fillStyle='rgba(0,0,0,.2)';el(g,0,2,26*Math.min(1.5,SP[u.id].z),9);g.imageSmoothingEnabled=true;
  const im=c=>g.drawImage(c,-N/2,-N*AY,N,N);
  if(hd){if(o<1||!q.cv)art(g,u,true,e,d);if(o&&q.cv){g.globalAlpha=o;im(q.cv[1])}}
  else if(q.cv){const h=(bBody(u.id,1)||[50])[0],k=Math.min(1,e/420),w=k*k*(3-2*k),y=1-1.72*w;g.translate(0,(y<0?h*y:0)-Math.sin(w*Math.PI)*10);g.rotate(d*.08*w);g.scale(1,Math.abs(y)<.08?.08:y);im(q.cv[0]);if(o){g.globalAlpha=o;im(q.cv[1])}}
  else art(g,u,false,0,d);
  g.restore()};
 // 날아간다
 const star=(x,y,k)=>{const r=13*Math.sin(Math.min(1,k)*Math.PI);if(r<=0)return;g.save();g.translate(x,y);g.rotate(k*.8);for(const[c,m]of[['rgba(255,214,90,.9)',1],['#fffbe8',.55]]){g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,R=(i%2?.24:1)*r*m;g.lineTo(Math.cos(a)*R,Math.sin(a)*R)}g.closePath();g.fill()}g.restore()};
 const fly=(u,f,tm)=>{const e=tm-f.t0,h=u.hero?66:(bBody(u.id)||[50])[0],k=Math.max(0,Math.min(1,e/f.ms));if(e>f.ms+360)return;
  if(reduce){if(k<1){g.save();g.globalAlpha=1-k;g.translate(f.x,f.y);u.hero?person(g,0,0,3,0,u.pal||PAL,false,HS,false,-1):mon(g,u.id,0,0,1.25,-f.d,0,false,false,f.d>0);g.restore()}return}
  if(k<1){const q=1-(1-k)*(1-k),x=f.x+(f.x1-f.x)*q,y=f.y-h/2+(f.y1-f.y+h/2)*q-Math.sin(k*Math.PI)*26,s=1-.62*k;g.save();g.translate(x,y);g.rotate(f.d*k*Math.PI*(f.ms>700?5:4));g.scale(s,s);g.translate(0,h/2);const a=CA;CA=null;if(u.hero||u.id=='h38'){if(!(window.DN40&&DN40.pic(g,u,foe(u))))u.hero?person(g,0,0,3,0,u.pal||PAL,false,HS,false,-1):mon(g,u.id,0,0,1.25,1,0)}else{if(window.PACT&&PACT(u.id,'hit')){CA='hit';CAT=0}mon(g,u.id,0,0,1.25,-f.d,0,false,false,f.d>0)}CA=a;g.restore()}
  else star(f.sx,f.y1,(e-f.ms)/360)};
 // 내가 쓰러진 채로 이어지나: 서 있는 파티원(사람)이 있고, 날아가지 않았고, 그만두지 않았다
 const on47=()=>!!(B&&S.hero.hp<=0&&!B.gv47&&!flown(S.hero)&&B.ex.some(e=>e.u.hp>0));
 const btn47=()=>{let b=$('gv47');const on=on47();if(!on){if(b)b.remove();return}GO.dn=1;if(b)return;b=mkEl('button','마을로 돌아가기');b.id='gv47';b.type='button';b.onclick=()=>{if(!B)return;snd('tap');B.gv47=1;b.remove()};$('ui').append(b)};
 {const e=mkEl('style');e.textContent=`#ui #gv47{position:absolute;z-index:6;right:calc(var(--sr) + 8px);top:calc(var(--st) + 8px);width:auto;min-width:172px;min-height:54px;margin:0;font:400 18px 'Jua',sans-serif;pointer-events:auto}`;document.head.append(e)}
 return{V,GO,flown,down,on47,mark,own,learned,
  tx:t=>`${nm(t)}${j(nm(t),'이','가')} ${flown(t)?'멀리 날아갔다!':'쓰러졌다.'}`,
  us(a){scan();for(let i=a.length-1;i>=0;i--){const u=a[i];if(flown(u)||u.hp<=0&&L().some(q=>q.u==u))a.splice(i,1)}},
  under(tm){for(const q of L())lie(q,tm)},over(tm){for(const[u,f]of F())fly(u,f,tm);btn47()},
  // 누운 나를 보여 주거나 날아가는 것을 다 보여 준다
  async wait(u){const f=B&&B.fl45&&B.fl45.get(u);if(!f)return window.DN40&&DN40.wait(u);for(let i=0;i<40&&now()<f.t0+f.ms+380;i++)await sleep(50)},
  up(u,hp){if(!B||flown(u)||u.hp>0||!(hp>0))return false;u.hp=Math.min(st(u).mhp,Math.round(hp));B.ly45=L().filter(q=>q.u!=u);const b=bx(u);b.dt=0;b.fl=-1e9;if(S.pets.includes(u)&&u!=B.rp&&!B.pets.includes(u)&&B.pets.length<B.pmax){B.pets.push(u);place()}hud();return true}}})();
function flyHp(t,dm){const hp=Math.max(bMercy(t),t.hp-dm);if(hp<=0)FL45.mark(t,dm);return hp}
// 탔다가 쓰러진 펫은 내가 선 자리에 눕는다
{const r0=rideOff;rideOff=function(m){const b=B&&B.rp==m&&m.hp<=0?{x:bx(S.hero).x,y:bx(S.hero).y}:null;r0(m);if(b)FL45.down(m,b.x,b.y,now())}}
/* ----- 대기 ----- 날아갔다 돌아온 펫은 저절로 나서지 않는다. 펫 창에서 「전투에 내보내기」를 누르거나 타면 풀린다 */
const rest45=()=>!!(S&&S.pets&&S.pets.some(p=>p.rst)&&!S.pets.some(p=>p.fgt));
{const h0=hud;hud=function(){if(S&&S.pets&&!B){const r=S.ride&&S.pets[S.act];if(r&&r.rst)delete r.rst;if(S.pets.some(p=>p.fgt))for(const p of S.pets)if(p.rst)delete p.rst}const v=h0.apply(this,arguments);if(S&&S.fl&&!B){const b=$('b2');if(b){let d=b.querySelector('.rs45');const on=rest45()&&!S.fl.rs45;if(on&&!d){d=mkEl('i',null,'rdot rs45');b.append(d)}if(d)d.hidden=!on}}return v}}
{const p0=petMenu;petMenu=function(){if(rest45()){S.fl.rs45=1;const d=document.querySelector('#b2 .rs45');if(d)d.hidden=true}return p0.apply(this,arguments)}}
{const b0=battle;battle=async function(f,b,o={}){const G=FL45.GO;G.out.clear();G.dn=0;const r=await b0(f,b,o),e=$('gv47');if(e)e.remove();if(o.test)return r;let off=r=='win'&&G.dn;const T=[];
  for(const p of G.out){if(!S.pets.includes(p))continue;const was=p.fgt||!S.pets.some(q=>q.fgt)&&S.pets[S.act]==p;if(was){delete p.fgt;p.rst=1;delete S.fl.rs45;off=1}T.push(`${nm(p)}${j(nm(p),'이','가')} 멀리 날아갔다가 돌아왔다.${was?' 지금은 대기 중이다.':''}`)}G.out.clear();
  if(off)SV40.off();if(T.length){hud();save();setTimeout(()=>toast(T.join('\n'),3200),r=='lose'?2600:700)}return r}}
