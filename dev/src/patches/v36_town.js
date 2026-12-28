/* ---------- v3.6 모락 마을과 마을 사이 이동 ----------
   돌바람 마을 광장의 새 석상을 누르면 가고 싶은 마을을 고르는 창이 뜬다. 하얀 바람을 타고 두 번째 대륙(하얀숨 대륙)의 모락 마을로 갈 수 있다. 싸움이나 줄거리와 상관없이 언제든 오갈 수 있다.
   자리는 data/world2.js 의 것을 쓴다. 저장: S.fl.n4 하얀숨 대륙의 줄거리 단계 (없으면 아직 가 본 적 없음), S.fl.bth 온천욕을 한 날짜 */
const T36={fly:{}};
// (x,y) 가까이의 서 있을 수 있는 칸 (길도 된다). 다른 사람과 문에서 떨어진 곳
function at36(x,y,r1=8){for(let r=0;r<=r1;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const X=x+dx,Y=y+dy;if(!lwalk(X,Y)||!R34[Y*LAND.w+X])continue;if(LNPC.some(n=>Math.max(Math.abs(n.x-X),Math.abs(n.y-Y))<2)||LANDX.some(e=>Math.max(Math.abs(e.x-X),Math.abs(e.y-Y))<2))continue;return[X,Y]}return null}
// 둘레 두 칸이 모두 트인 칸 (석상을 새로 세울 자리)
function open36(x,y,z,r1=16){for(const cl of[2,1])for(let r=0;r<=r1;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const X=x+dx,Y=y+dy;if(z&&zkey(X,Y)!=z)continue;let ok=true;for(let b=-cl;b<=cl&&ok;b++)for(let a=-cl;a<=cl;a++)if(!lwalk(X+a,Y+b)||LNPC.some(n=>n.x==X+a&&n.y==Y+b)||LANDX.some(e=>e.x==X+a&&e.y==Y+b)){ok=false;break}if(ok&&R34[Y*LAND.w+X])return[X,Y]}return at36(x,y)}
// 두 번째 대륙의 지도 그림은 갈 때(또는 거기서 이어 할 때) 한 번만 읽는다
let W2L=null;function loadW2(){if(!C2)return Promise.resolve();return W2L||(W2L=new Promise(r=>{const i=new Image();i.onload=()=>{IM.world2=i;TEXV++;miniKey='';r()};i.onerror=()=>{W2L=null;r()};i.src=C2.img}))}

/* ----- 하얀 바람을 타고 이동 ----- */
const FLYE=C2?(()=>{const d=mkEl('div'),t=mkEl('b');d.id='fly36';d.append(t);const s=document.createElement('style');
 s.textContent=`#fly36{position:absolute;inset:0;z-index:60;pointer-events:none;opacity:0;transition:opacity .42s ease;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 55%,#ffffff 0%,#f3f9ff 45%,#cfe3f7 100%)}
#fly36.on{opacity:1;pointer-events:auto}#fly36 b{font:400 26px 'Jua',sans-serif;color:#3a6ea5;letter-spacing:.04em;text-shadow:0 2px 0 #fff;transform:translateY(10px);opacity:0;transition:all .5s ease .15s}#fly36.on b{opacity:1;transform:none}
#win .flyr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:6px 2px;border-bottom:1px solid rgba(255,230,180,.18)}#win .flyr b{font-size:17px}#win .flyr small{display:block;opacity:.85;font-size:13px;line-height:1.35}#win .flyr button{min-width:104px;min-height:42px}
@media (prefers-reduced-motion:reduce){#fly36,#fly36 b{transition:none}}`;document.head.append(s);stage.append(d);return{d,t}})():null;
const flyOpen=k=>k!='port'||!!(S.seen&&S.seen.port);
async function flyTo(k,why){const F=T36.fly[k];if(!F)return false;const far=isC2(F.to[1])!=inC2(),nm0=V36.fly[k].n;path=[];dest=null;held=null;JD=null;if(typeof stopAll=='function')stopAll();
 FLYE.t.textContent=far?`${LC(F.to[1]).n} · ${nm0}`:nm0;FLYE.d.classList.add('on');snd('warp');await sleep(reduce?120:560);if(isC2(F.to[1]))await Promise.race([loadW2(),sleep(1500)]);
 S.map=zkey(F.to[0],F.to[1])||'village';S.x=S.fx=F.to[0];S.y=S.fy=F.to[1];S.dir=0;S.safe=8;mv=null;fol=null;LZP=null;cam.m=null;FP36.length=0;LCHUNK.clear();S.fl.fly=(S.fl.fly|0)+1;const first=isC2(S.y)&&S.fl.n4==null;if(first)S.fl.n4=0;if(isC2(S.y))S.seen.morak=1;save();hud();await sleep(reduce?60:260);
 FLYE.d.classList.remove('on');await sleep(reduce?40:420);
 if(first&&typeof first36=='function')await first36();else toast(why?`${MAPS[S.map].n}\n${why}`:MAPS[S.map].n,why?3600:1600);return true}
// 가는 곳 고르기. from 은 지금 있는 마을, all 은 창의 이름 (바람 뿔피리로 열 때. 아직 가 보지 않은 마을도 고를 수 있다)
function flyPick(from,all){dlgOff();return new Promise(res=>{const shut=v=>{winShut();res(typeof v=='string'?v:null)},w=winOpen(all||'새 석상',0,()=>shut());
 {const p=mkEl('p','가고 싶은 마을을 고르면 하얀 바람이 데려다준다.','note');p.style.margin='0 46px 4px 0';w.append(p)}
 for(const k in V36.fly){const F=T36.fly[k];if(!F)continue;const q=V36.fly[k],r=mkEl('div',null,'flyr'),l=mkEl('div'),here=k==from,ok=!!all||flyOpen(k),new0=k=='morak'&&S.fl.n4==null;l.append(mkEl('b',q.n+(new0?' · 새로운 대륙!':'')),mkEl('small',!ok?'걸어서 한 번 찾아가면 열린다':k=='morak'&&!here&&S.hero.lv<10?`마을 안은 안전하다. 밖의 짐승은 Lv10부터 (지금 Lv${S.hero.lv})`:q.d));
  const b=btn(here?'지금 여기':ok?'날아가기':'잠김',()=>{snd('tap');shut(k)},here||!ok);r.append(l,b);w.append(r)}
 const c=btn('닫기',()=>shut());c.style.width='100%';c.style.marginTop='8px';w.append(c)})}
{const o0=obDraw;obDraw=function(c,n,x,y,tm){if(n.ob!='fly36')return o0(c,n,x,y,tm);if(!n.stat)A(c,isC2(n.y)?'o_statue_snow':'o_statue',x,y,1.3);
 const a=reduce?.6:.5+.5*Math.sin(tm/520);c.save();c.lineWidth=2.4;c.strokeStyle=`rgba(190,235,255,${.35+.5*a})`;c.beginPath();c.ellipse(x,y+3,30,12.5,0,0,7);c.stroke();c.lineWidth=1.4;c.strokeStyle=`rgba(255,255,255,${.25+.4*a})`;c.beginPath();c.ellipse(x,y+3,38+a*4,16+a*1.6,0,0,7);c.stroke();
 // 석상을 감고 오르는 흰 깃털 넷
 for(let i=0;i<4;i++){const ph=reduce?i/4:((tm/4200+i/4)%1+1)%1,t=ph*6.283*1.4+i,X=x+Math.cos(t)*28*(1-ph*.3),Y=y-6-ph*92+Math.sin(t)*7;c.globalAlpha=Math.sin(ph*Math.PI)*.95;c.save();c.translate(X,Y);c.rotate(Math.cos(t)*.8);c.fillStyle='#fff';c.strokeStyle='rgba(110,160,210,.8)';c.lineWidth=.8;c.beginPath();c.moveTo(-6,1);c.quadraticCurveTo(0,-4.5,7,-1);c.quadraticCurveTo(0,3.5,-6,1);c.fill();c.stroke();c.restore()}c.restore();label(c,n.n,x,y-(n.stat?114:106))}}

if(C2&&W34.ok){
 const V=V36.fly,st=(k,name,at,stat,to)=>{if(!V[k]||!at||!to)return;T36.fly[k]={to,at};T36.fly[k].npc=addOb('fly_'+k,'fly36',name,at,async function(){const id=await flyPick(k);if(id)await flyTo(id)},{stat,tall:96,hy:stat?120:112,fly:k})};
 // 돌바람 마을과 모락 마을에는 석상(M 칸)이 서 있다. 해안 마을에는 새로 세운다
 {const[x,y]=C2.statue;st('morak','모락 새 석상',[x,y],1,at36(x+2,y+2))}
 {let a=null;const s0=wpt(WD.start);for(let y=s0[1]-14;y<=s0[1]+14&&!a;y++)for(let x=s0[0]-14;x<=s0[0]+14;x++)if(LAND.m[y]?.[x]===9){a=[x,y];break}if(!a)a=at36(s0[0]+3,s0[1]-3);st('start','새 석상',a,LAND.m[a[1]][a[0]]===9?1:0,at36(a[0]+1,a[1]+2)||wpt(WD.start))}
 {const h=WD.hubs.port,a=h&&open36(h.x,h.y+3,'port');if(a)st('port','해안 새 석상',a,0,at36(a[0]+1,a[1]+2)||[h.x,h.y])}

 /* ----- 모락 마을의 집 안 ----- */
 const P=(k,skin,fur,hair)=>({k,skin,fur,spot:'#f7eeda',hair}),heal=who=>async()=>{await talk([`${who}: 많이 추웠지요? 이리 와서 몸을 녹여요.`]);healAll();snd('heal');await talk(['나루와 동료들이 모두 기운을 되찾았다! (쓰러진 동료도 일어났다)']);save();hud()},last=s=>s.split(' ').pop();
 const RUM=['거울 호수 한가운데에는 짐승들이 숨을 쉬러 올라오는 숨구멍이 있대요. 빠지지 않게 조심해요.','눈꽃은 눈꽃 벌판과 솔눈 숲의 반짝이는 자리에서 캘 수 있어요.','김나는 골짜기는 겨울에도 풀이 나요. 물기둥이 솟을 때가 장관이지요.','하늘에 빛의 커튼이 걸리는 밤이면 오로라새가 내려온다는 이야기가 있어요.','눈범은 푸른 빙하와 얼음 굴, 오로라 언덕에 살아요. 만나면 살금살금 다가가야 해요.','눈꽃 곶에 가면 아이들이 만든 눈사람이 있어요. 말을 걸면 좋은 일이 생긴대요.','빙하 조각과 온기돌을 모아 오면 대장장이 얼음쇠 씨가 빙하 장비를 만들어 준대요.'];
 const ROOM={
  hospital:{w:9,h:8,furn:[[1,2,'bed'],[1,4,'bed'],[7,2,'bed'],[6,1,'shelf'],[2,1,'shelf'],[7,5,'hearth']],npcs:b=>[{x:4,y:2,n:b.who,p:P('healer36','#eab890','#f1efe6','#3a2418'),f:heal(last(b.who))}]},
  store:{w:9,h:8,furn:[[2,1,'shelf'],[3,1,'shelf'],[5,1,'shelf'],[6,1,'shelf'],[2,3,'counter'],[6,3,'counter'],[1,5,'hearth']],npcs:b=>[{x:4,y:2,n:b.who,p:P('stall36','#d9a57c','#b9824a','#5a2e1a'),f:async()=>{await talk([`${last(b.who)}: 어서 와요! 문 꼭 닫고요. 따뜻한 옷이랑 온천 달걀이 잘 나가요.`]);await shop34(b.shop)}}]},
  bank:{w:9,h:8,furn:[[2,1,'vault'],[3,1,'vault'],[5,1,'vault'],[6,1,'vault'],[2,3,'counter'],[6,3,'counter']],npcs:b=>[{x:4,y:2,n:b.who,p:P('guard36','#c98f66','#4a6a8a','#2b1a10'),f:()=>bank35()}]},
  inn2:{w:9,h:8,furn:[[1,1,'bed'],[1,3,'bed'],[7,1,'bed'],[7,3,'bed'],[4,4,'hearth'],[1,5,'table']],npcs:b=>[{x:4,y:1,n:b.who,p:P('shop36','#eab890','#c2573a','#6a3a1e'),f:async()=>{for(;;){log(`${last(b.who)}: 눈길 걷느라 고생했어요. 하룻밤 30스톤, 펫도 맡아 드려요. (가진 스톤 ${S.sh})`);const i=await choose([{t:'쉬어 간다 (30스톤)',dis:S.sh<30},'펫을 맡기거나 데려간다','소문을 듣는다','나간다']);if(i==0){S.sh-=30;healAll();snd('heal');await talk(['장작불 곁에서 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud()}else if(i==1)await boxWin(last(b.who));else if(i==2)await talk([`${last(b.who)}: `+pick(RUM)]);else break}}}]},
  chief2:{w:11,h:9,furn:[[1,1,'bed'],[1,3,'bed'],[9,1,'shelf'],[8,1,'shelf'],[5,4,'hearth'],[9,6,'table']],npcs:b=>[{x:3,y:3,n:'족장의 딸 눈솔',p:P('trainer36','#eab890','#c2573a','#6a3a1e'),f:async()=>{const L=['눈솔: 바다 건너에서 온 사람은 처음 봐! 여기는 우리 아버지, 한결 족장님 댁이야.',`눈솔: 지금 할 일은 이거지? 「${goal()}」`];if(!S.fl.chg2){S.fl.chg2=1;L.push('눈솔: 추울 때 먹어. 온천에서 갓 삶은 거야.\n얻은 것: '+rwd({sh:300,item:[['hotegg',3],['honey',1]]}))}else L.push('눈솔: 다치면 약방이나 온천, 물건은 상점, 스톤은 은행, 잠은 여관이야. 모두 마을 안에 있어.');await talk(L);save();hud()}},
   {x:7,y:3,n:'족장의 아내 소복',p:P('stall36','#e0b090','#7a5a9a','#d8d8d8'),f:async()=>{const g=(S.fl.n4|0)>=12;await talk([g?'소복: 온천이 다시 펄펄 끓는구나. 내 평생 가장 따뜻한 겨울이야.':'소복: 내가 어릴 적에는 하늘에 빛의 커튼이 밤마다 걸렸단다. 온천이 식고부터는 통 볼 수가 없구나.','소복: 자, 불 곁에 앉았다 가렴.']);healAll();snd('heal');await talk(['따뜻한 자리에서 푹 쉬었다. 나루와 동료들이 모두 기운을 되찾았다!']);save();hud()}}]}};
 const house=(k,b,R,at)=>{const free=(x,y)=>lwalk(x,y)&&!LNPC.some(n=>n.x==x&&n.y==y)&&!LANDX.some(e=>e.x==x&&e.y==y),d=[[0,1],[1,1],[-1,1],[1,0],[0,2],[1,2],[2,0]].map(([dx,dy])=>[at[0]+dx,at[1]+dy]).find(([x,y])=>free(x,y));if(!d)return;
  const out=[[0,1],[1,1],[-1,1],[1,0],[0,2],[-1,0]].map(([dx,dy])=>[d[0]+dx,d[1]+dy]).find(([x,y])=>free(x,y))||landNear(d[0]+1,d[1]+1),id='b_m_'+k,dx=R.w>>1,M=MAPS[id]={n:b.n,m:roomMap(R.w,R.h),gr:'#8a6a48',gr2:'#8a6a48',mix:1.5,pc:'#b08a5c',tx:['stone','stone','plank','lava'],cave:1,bgm:'morak',npcs:R.npcs(b),exits:[{x:dx,y:R.h-1,to:'morak',tx:out[0],ty:out[1]}],room:1};
  R.furn.forEach(([x,y,kind],i)=>{if(!M.npcs.some(n=>n.x==x&&n.y==y))M.npcs.push({x,y,n:'',ob:kind,f:()=>talk([FSAY[kind]||'']),v34:id+'_f'+i})});LANDX.push({x:d[0],y:d[1],to:id,tx:dx,ty:R.h-2});DOORAT.set(d[1]*LAND.w+d[0],id);BLDN[id]=b.n;ROOMM.add(M)};
 for(const k in V36.bld||{}){const b=V36.bld[k],R=ROOM[b.room],at=C2.bld[k];if(R&&at)house(k,b,R,at)}

 /* ----- 음악 ----- 종소리 같은 새 악기 하나와 가락 셋 */
 LEAD.bell=(t,n)=>{tone(busM,t,hz(n),1.5,.2,{a:.006});tone(busM,t,hz(n)*2.01,.9,.07,{a:.004});tone(busM,t,hz(n)*3.98,.35,.035)};
 Object.assign(BGM,{
  snow:{bpm:86,lead:'bell',mel:[76,0,0,83,0,0,81,0,79,0,0,76,0,0,74,0,76,0,0,79,0,0,81,0,83,0,0,0,0,0,0,0],bass:[40,0,0,0,47,0,0,0,45,0,0,0,43,0,0,0],dr:'x...o...'},
  morak:{bpm:90,lead:'flute',mel:[72,0,76,79,0,81,79,0,76,0,74,72,0,0,0,0,74,0,77,81,0,79,77,0,76,0,74,72,0,0,0,0],bass:[48,0,0,0,55,0,0,0,53,0,0,0,43,0,0,0],dr:'x..o..o.'},
  aurora:{bpm:72,lead:'bell',mel:[71,0,0,0,78,0,76,0,0,0,73,0,0,0,0,0,69,0,0,0,76,0,74,0,0,0,71,0,0,0,0,0],bass:[35,0,0,0,0,0,42,0,33,0,0,0,0,0,40,0],dr:'x.......'}});
 // 눈 밟는 소리
 {const s0=FX.step;FX.step=(o,t,s)=>{if(inC2()&&MAPS[S.map].land&&S.map!='steam'){nz(o,t,.06,.13,3400,{q:.6});nz(o,t+.035,.05,.1,2100,{q:.8});return}s0(o,t,s)}}}
{const b0=boot;boot=function(){const r=b0();if(inC2())loadW2();return r}}
// 메뉴의 「마을 이동」: 마을 안(집 안 포함)이면 석상까지 가지 않아도 같은 창을 연다
const flyHere=()=>{const k=S.map=='village'||S.map=='port'||S.map=='morak'?S.map:MAPS[S.map].room?zkey(MAPS[S.map].exits[0].tx,MAPS[S.map].exits[0].ty):null;return{village:'start',port:'port',morak:'morak'}[k]||null};
async function flyMenu(){const k=flyHere(),hn=Object.keys(ITEM).find(q=>ITEM[q].fly&&S.inv[q]>0);if(hn)return void await horn36(hn);if(!k)return toast('「마을 이동」은 마을 안에서 쓸 수 있다. (돌바람 마을, 해안 마을, 모락 마을)',3200);const id=await flyPick(k);if(id){mode='talk';ui();await flyTo(id);if(mode=='talk'){mode='map';idle()}}}
if(C2&&W34.ok){const box=$('menu').firstElementChild,ref=$('m5'),b=mkEl('button','마을 이동');b.id='mfly';b.setAttribute('role','menuitem');b.onclick=()=>{snd('tap');menuShut();sys(flyMenu)};box.insertBefore(b,ref)}
// 새 석상 위의 느낌표: 아직 가 보지 않았으면 뜬다
const news36=()=>S.q>=1||S.pets.length>0||S.hero.lv>2; // 막 시작한 사람에게는 첫 부탁을 받을 때까지 알리지 않는다
{const m0=marks;marks=function(){const o=m0();if(C2&&S.fl&&S.fl.n4==null&&news36()&&!o.has('새 석상'))o.set('새 석상','new');return o}}
