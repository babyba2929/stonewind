/* ---------- 새 석상: 저장한 마을, 멀리 날아가면 그 앞에서 일어난다 ---------- (2027-01-01 사용자, 01-02 바꿈: 추가할 일 0-58)
   - **쓰러져 지면 싸우던 그 자리에서 체력 1로 일어난다**(SV40.up, stay). 스무 걸음 동안 짐승을 만나지 않고, 보스 앞이면 두어 걸음 물러난다. 마을로 가는 것은 내가 멀리 날아갔을 때(SV40.fly, v38_fall.js)뿐이다
   - 석상 창 맨 위의 「이 마을에 저장」을 누르면 S.fl.sv 에 마을이 적힌다(T36.fly 의 키). 날아왔다고 저절로 저장되지는 않는다. 저장한 적이 없으면 태어난 부족의 마을(돌바람에서 시작했으면 돌바람)
   - 지면(SV40.fell) 자동을 모두 끈다(자동 진행, 자동 전투, 돌아다니는 자동). 다시 도전하는 것은 사용자가 한다. 스톤은 잃지 않는다(01-01 사용자)
   - 쓰러진 것으로 치지 않는 것(잃는 것이 없다고 알려 준 것): 사냥꾼 파티와 겨루기, 결투장, 대련, 돌탑, 이벤트, 사냥터, 그리고 져도 이어지는 이야기의 겨루기(battle 의 lose40:1, 이야기 자료의 lose:1)
   - 이야기의 E.alt(): 마을에 들어갈 수 없는 동안 석상 대신 일어날 자리 [땅, x, y, 이름](물의 부족 1장, v38_water2.js)
   - 마을 사이는 석상으로만 간다. 메뉴의 「마을 이동」은 없다. 전에 받은 뿔피리는 쓸 수 있다 */
const SV40=window.SV40=(()=>{const V=()=>V36.fly,F=k=>T36.fly[k],key=()=>S.fl.sv&&F(S.fl.sv)?S.fl.sv:S.fl.tr&&TR39[S.fl.tr]?TR39[S.fl.tr].id:'start',town=k=>V()[k]?V()[k].n:'마을',seen=()=>S.fl.svs||(S.fl.svs={});
const LOSE=/^(sy38|duel39|thf38|pkg38|fb|rb_ghost|g_.*|cv_.*)$/,fell=(o={})=>!o.test&&!o.lose40&&(!o.soft||LOSE.test(o.id||''));
const off=()=>{if(AQ.on)aqStop(0)/* 글 없이(01-01 사용자). 쓰러지면 꺼진다는 것은 「자동」을 처음 배울 때 알려 준다 */;autoSet(0);AUTO.on=false;S.ao.bt=0;if(B)B.man=0};
const put=k=>{S.fl.sv=k;seen()[k]=1;const n=F(k).npc;if(n)n.sv40=performance.now();save();snd('level')};
// 가 본 마을인가. 새 게임은 가 본 곳만, 배를 타고 다른 부족에 손님으로 다니는 동안(ST40.at)에는 더욱 그렇다
const been=k=>{if(!flyOpen(k)||FAR40.shut()&&!Object.values(TR39).some(T=>T.id==k))return false;if(!(window.LRN39&&LRN39.on())||window.GDOFF)return true;const T=Object.values(TR39).find(T=>T.id==k),W=S.fl.vt39||{},free=!ST40.at()&&!FR39.on();if(k=='start')return free||!!W.start;if(T)return!!W[k]||S.fl.tr==T.k||free&&S.hero.lv>=12;return k=='port'?!!(S.seen&&S.seen.port):k=='morak'?S.fl.n4!=null||free&&S.q>=4&&S.ch>=12:k=='isle'?!!(S.seen&&S.seen.isle)||free&&S.hero.lv>=34:free&&S.hero.lv>=52};
return{key,town,seen,fell,off,put,been,/* 방금 쓰러져 마을로 왔나. 이야기 싸움이 끝나고 싸우던 땅으로 되돌리는 코드가 이것을 먼저 묻는다 (버그 46) */now:()=>SV40.fly&&FELL40>performance.now(),fly:false,
// 진 채로 그 자리에 남을 때: 쓰러진 쪽은 체력 1. 서 있던 펫은 남은 체력 그대로
up(){for(const u of[S.hero,...S.pets])if(!(u.hp>0))u.hp=1},
// 벗어날 틈: 스무 걸음. 이야기의 짐승이나 보스 앞이면 물러나 선다(전투를 부른 쪽이 끝나기를 기다렸다가 걷는다)
stay(far){S.safe=Math.max(S.safe|0,V38.calm.safe);if(far)(async()=>{for(let i=0;i<80;i++){await sleep(60);if(B)return;if(mode=='map'&&!pending&&!mv&&!path.length)break}const M=MAPS[S.map],d=(a,x,y)=>Math.max(Math.abs(a.x-x),Math.abs(a.y-y))-(a.big|0),L=M.npcs.filter(n=>!(n.hide&&n.hide())&&d(n,S.x,S.y)<=2);if(mode!='map'||pending||!L.length)return;
 const k=(x,y)=>x+','+y,P=new Map([[k(S.x,S.y),null]]),q=[[S.x,S.y,0]];let e=null;for(let i=0;i<q.length&&!e;i++){const[x,y,n]=q[i];if(n&&L.every(a=>d(a,x,y)>=3)){e=[x,y];break}if(n>=7)continue;for(const[a,b]of D8){const X=x+a,Y=y+b;if(P.has(k(X,Y))||!okT(M,X,Y)||M.exits.some(t=>t.x==X&&t.y==Y)||a&&b&&(!okT(M,X,y)||!okT(M,x,Y)))continue;P.set(k(X,Y),[x,y]);q.push([X,Y,n+1])}}
 if(!e)return;const R=[];for(let c=e;c&&P.get(k(...c));c=P.get(k(...c)))R.unshift(c);S.safe=V38.calm.safe+R.length;path=R;dest={x:e[0],y:e[1]}})()}}})();
// 석상 창. all 이면 뿔피리(어디서나): 저장 줄이 없다
flyPick=function(from,all){dlgOff();if(from&&!all){SV40.seen()[from]=1;save()}return new Promise(res=>{const shut=v=>{winShut();res(typeof v=='string'?v:null)},draw=()=>{const w=winOpen(all||'새 석상',0,()=>shut());
 if(from&&!all){const here=S.fl.sv==from,r=mkEl('div',null,'flyr sv40'),l=mkEl('div');l.append(mkEl('b',here?'저장한 마을':V36.fly[from].n),mkEl('small','멀리 날아가면 여기로 돌아온다'));const b=btn(here?'저장했다':'이 마을에 저장',()=>{SV40.put(from);toast(`${V36.fly[from].n}에 저장했다. 멀리 날아가면 여기로 돌아온다.`,2600);draw()},here);if(!here)b.className='go';r.append(l,b);w.append(r)}
 let n=0;for(const k in V36.fly){if(!T36.fly[k]||k==from||!(all||SV40.been(k)))continue;if(!n++){const p=mkEl('p','가 본 마을로 날아간다','note');p.style.margin='8px 2px 2px';w.append(p)}const q=V36.fly[k],r=mkEl('div',null,'flyr'),l=mkEl('div'),new0=k=='morak'&&S.fl.n4==null;l.append(mkEl('b',q.n+(new0?' · 새로운 대륙!':'')+(S.fl.sv==k?' · 저장한 마을':'')),mkEl('small',k=='morak'&&S.hero.lv<10?`마을 안은 안전하다. 밖의 짐승은 Lv10부터 (지금 Lv${S.hero.lv})`:q.d));r.append(l,btn('날아가기',()=>{snd('tap');shut(k)}));w.append(r)}
 const c=btn('닫기',()=>shut());c.style.width='100%';c.style.marginTop='8px';w.append(c)};draw()})};
// 메뉴 대신: 퀘스트 창의 「이동」은 마을의 석상까지 걸어간다
flyMenu=async function(){const hn=Object.keys(ITEM).find(q=>ITEM[q].fly&&S.inv[q]>0);if(hn)return void await horn36(hn);const k=flyHere(),n=k&&T36.fly[k]&&T36.fly[k].npc;if(!n)return toast('마을의 새 석상에서 건너간다.',2600);setTimeout(()=>{if(mode=='map'&&!pending&&!B)aqWalk(MAPS[S.map],n.x,n.y,n)},60)};
// 모습: 전보다 크게(1.3 → 1.6). 저장하면 한 번 빛난다. 아직 창을 열어 보지 않은 마을의 석상에는 느낌표
for(const k in T36.fly){const n=T36.fly[k].npc;if(n){n.tall=118;n.hy=n.stat?142:134}}if(typeof OBJS!='undefined')OBJS[9]=1.3;
{const o0=obDraw;obDraw=function(c,n,x,y,tm){if(n.ob!='fly36')return o0(c,n,x,y,tm);if(!n.stat)A(c,isC4(n.y)?'o_statue_sky':isC2(n.y)?'o_statue_snow':isC3(n.y)?'o_statue_moss':'o_statue',x,y,1.6);
 const a=reduce?.6:.5+.5*Math.sin(tm/520),f=n.sv40?(performance.now()-n.sv40)/1100:2;c.save();if(f<1){const r=26+f*62;c.globalAlpha=(1-f)*.85;const G=c.createRadialGradient(x,y-52,4,x,y-52,r+24);G.addColorStop(0,'#fffbe0');G.addColorStop(.5,'rgba(255,222,120,.65)');G.addColorStop(1,'rgba(255,222,120,0)');c.fillStyle=G;c.beginPath();c.arc(x,y-52,r+24,0,7);c.fill();c.globalAlpha=1-f;c.lineWidth=4;c.strokeStyle='#ffe27a';c.beginPath();c.ellipse(x,y+3,r,r*.42,0,0,7);c.stroke();c.globalAlpha=1}
 c.lineWidth=2.4;c.strokeStyle=`rgba(190,235,255,${.35+.5*a})`;c.beginPath();c.ellipse(x,y+3,36,15,0,0,7);c.stroke();c.lineWidth=1.4;c.strokeStyle=`rgba(255,255,255,${.25+.4*a})`;c.beginPath();c.ellipse(x,y+3,45+a*4,19+a*1.6,0,0,7);c.stroke();
 for(let i=0;i<4;i++){const ph=reduce?i/4:((tm/4200+i/4)%1+1)%1,t=ph*6.283*1.4+i,X=x+Math.cos(t)*34*(1-ph*.3),Y=y-6-ph*112+Math.sin(t)*8;c.globalAlpha=Math.sin(ph*Math.PI)*.95;c.save();c.translate(X,Y);c.rotate(Math.cos(t)*.8);c.fillStyle='#fff';c.strokeStyle='rgba(110,160,210,.8)';c.lineWidth=.8;c.beginPath();c.moveTo(-6,1);c.quadraticCurveTo(0,-4.5,7,-1);c.quadraticCurveTo(0,3.5,-6,1);c.fill();c.stroke();c.restore()}c.restore();label(c,n.n,x,y-(n.stat?136:128));
 if(S.fl&&!SV40.seen()[n.fly]&&!(window.LRN39&&LRN39.on()&&LRN39.lock('sav'))&&!marks().has(n.n)){const Y=y-(n.stat?136:128)-22;uiDraw(c,'mark_quest',x-11,Y-11,22,22)}}}
/* ----- 쓰러졌을 때 ----- 전투 화면에서 「눈앞이 캄캄해졌다…」(apply26 이 끼워 넣은 자리에서 SV40.off 를 부른다) → 그 자리에서 체력 1로 일어난다. 날아갔으면 저장한 마을의 석상 앞. 전투를 부른 쪽이 이어서 하려던 말(숨을 고르고 다시 오자)은 하지 않는다 */
let FELL40=0;{const t0=talk;talk=async function(L){if(FELL40>performance.now())return;return t0(L)};
const b0=battle;battle=async function(f,b,o={}){if(window.ST40)ST40.foes=[f].flat().map(u=>u&&u.id||u);const r=await b0(f,b,o);if(r=='lose'&&SV40.fell(o)&&!SV40.fly){FELL40=performance.now()+900;const tip=window.ST40&&ST40.tip?ST40.tip():'';SV40.stay(b||o.id);save();hud();if(tip)setTimeout(()=>toast(tip,3200),900);return r}if(r=='lose'&&SV40.fell(o)){const k=SV40.key(),T=Object.values(TR39).find(T=>T.id==k),A=window.ST40?ST40.A.map(E=>E.alt&&E.alt()).find(Boolean):null,tip=window.ST40&&ST40.tip?ST40.tip():'';healAll();mode='talk';ui();try{if(A)await FR39.go(...A,'');else if(T){(S.seen=S.seen||{})[T.id]=1;await FR39.go(T.vm,...T.fly,T.vil,'')}else await flyTo(k,'')}catch(e){console.warn('fell',e)}mode='talk';ui();SV40.off();
 await talk([`정신을 차려 보니 ${A?A[3]+'이었다':SV40.town(k)+'의 석상 앞이었다'}.`,...(tip?[tip]:[])]);FELL40=performance.now()+900;mode='map';save();hud();ui();idle()}return r}}
/* ----- 사냥터는 80레벨부터, 돌바람에서 ----- 안에서 저장된 80 미만이면 들어오기 전 자리로 */
{const i0=idle;idle=function(){i0();try{if(mode=='map'&&!B&&hgHere()&&S.hero.lv<HGLV&&!hgHere().cave)setTimeout(()=>{if(mode=='map'&&!B&&hgHere()&&S.hero.lv<HGLV)hgLeave()},50);if((S.map=='village'||MAPS[S.map]&&MAPS[S.map].land)&&!frAt()&&S.q>=3&&!FR39.on()&&mode=='map')(S.fl.vt39||(S.fl.vt39={})).start=1}catch(e){}}}
