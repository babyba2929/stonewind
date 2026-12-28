/* ---------- v3.5 내 움집: 가구를 사서 놓고, 맡겨 둔 펫들이 돌아다닌다 ----------
   돌바람 마을 서쪽의 움집(V35.home.at)이 나루의 집이다. 안은 방 지도 MAPS.b_home 이고, 들어가 「살림 상자」에 말을 걸면 가구를 사고 놓는다.
   맡긴 펫(S.box)은 집 안을 돌아다닌다(끝에 맡긴 V35.home.show 마리까지). 말을 걸어 쓰다듬거나 데려갈 수 있다.
   저장: S.fl.hm {가구 이름표: 놓은 칸 y*100+x, 0 이면 사 두고 치워 둔 것} · S.fl.hu {가구: 마지막으로 쓴 날짜} · S.fl.stew 든든함이 남은 싸움 수 · 펫의 p.pt 마지막으로 쓰다듬은 날짜 */
const HM=V35.home||{},HF=HM.furn||{},HW=HM.w||11,HH=HM.h||9,HDX=HW>>1,HCH=[HW-2,1]; // HCH: 살림 상자 자리
const hmS=()=>S.fl.hm||(S.fl.hm=Object.fromEntries(Object.keys(HF).filter(k=>HF[k].at).map(k=>[k,HF[k].at[1]*100+HF[k].at[0]]))),hmHas=k=>k in hmS(),hmUsed=k=>((S.fl.hu||{})[k])===today(),hmUse=k=>{(S.fl.hu||(S.fl.hu={}))[k]=today()};
// 새 가구의 그림: 이미 있는 자연물 그림을 작게 쓰고, 알 둥지와 깔개만 코드로 그린다
const hmArt=(o,z)=>(c,x,y)=>A(c,o,x,y+4,z);
FURN.totem=hmArt('o_totem',.8);FURN.pot=hmArt('o_pot_flower',.95);FURN.jar=hmArt('o_jar',.95);
FURN.nest=(c,x,y)=>{c.fillStyle='#8a5a2c';c.beginPath();c.ellipse(x,y-3,20,10,0,0,7);c.fill();c.stroke();c.fillStyle='#5a3a1e';c.beginPath();c.ellipse(x,y-6,14,6,0,0,7);c.fill();const n=eggs().length;for(let i=0;i<Math.max(1,n);i++){c.fillStyle=n?['#f7eeda','#cfe8ff','#ffe9a8'][i%3]:'rgba(247,238,218,.35)';c.beginPath();c.ellipse(x+(n>1?(i-(n-1)/2)*9:0),y-10,4.6,6,0,0,7);c.fill();c.stroke()}
 c.strokeStyle='#d9b06a';c.lineWidth=1.6;for(let i=0;i<9;i++){const a=i/9*6.283;c.beginPath();c.moveTo(x+Math.cos(a)*18,y-3+Math.sin(a)*8);c.lineTo(x+Math.cos(a+.5)*21,y-6+Math.sin(a+.5)*9);c.stroke()}};
// 가구에 말을 걸었을 때
const HUSE={
 bed:async()=>{await talk(['푹신한 짚 침대다. 잠깐 눈을 붙인다…']);healAll();snd('heal');save();hud();await talk(['나루와 동료들이 모두 기운을 되찾았다!'])},
 hearth:async()=>{if(hmUsed('hearth'))return talk([`오늘은 국을 다 먹었다.${(S.fl.stew|0)>0?` (든든함: 앞으로 싸움 ${S.fl.stew}번 동안 경험치 +${HM.stewUp||20}%)`:''}`]);hmUse('hearth');S.fl.stew=HM.stew||20;snd('heal');save();await talk([`화덕에 뜨끈한 국을 끓여 다 함께 나눠 먹었다.\n든든하다! 앞으로 싸움 ${S.fl.stew}번 동안 경험치가 ${HM.stewUp||20}% 늘어난다.`])},
 table:async()=>{if(hmUsed('table'))return talk(['오늘은 함께 밥을 먹었다. 내일 또 차리자.']);if(!S.pets.length)return talk(['함께 먹을 펫이 없다.']);hmUse('table');for(const p of S.pets)bondAdd(p,HM.meal||5);snd('heal');save();await talk([`데리고 있는 펫들과 둘러앉아 밥을 먹었다. 모두의 친밀도가 ${HM.meal||5} 올랐다!`])},
 shelf:async()=>{if(hmUsed('shelf'))return talk(['선반에 말려 둔 약초는 내일이면 다 마른다.']);hmUse('shelf');const t=rwd({item:HM.shelf||[['herb',3]]});snd('buy');save();hud();await talk(['선반에 말려 둔 약초를 꺼냈다.\n얻은 것: '+t])},
 vault:()=>bank35(),
 nest:()=>{const E=eggs();return talk([E.length?`알 둥지가 따뜻하다. 품고 있는 알이 두 배 빨리 부화한다.\n${EGGN[E[0].r]}: 부화까지 ${E[0].n}걸음`:'비어 있는 알 둥지다. 알을 얻으면 두 배 빨리 부화한다.'])},
 totem:async()=>{if(hmUsed('totem'))return talk(['펫들이 오늘 훈련을 마치고 쉬고 있다.']);const L=S.box.filter(p=>p.lv<S.hero.lv);if(!L.length)return talk([S.box.length?'집에 있는 펫들은 이미 나루만큼 자랐다.':'훈련할 펫이 없다. 조련사에게 펫을 맡기면 집에서 지낸다.']);hmUse('totem');let up=0;for(const p of L){const o=p.lv;gain(p,Math.round(need(p.lv)*(HM.train||.5)));p.hp=st(p).mhp;up+=p.lv-o}snd(up?'level':'heal');save();await talk([`집에 있는 펫 ${L.length}마리가 말뚝을 치며 훈련했다. 경험치를 얻었다!${up?` (레벨이 모두 ${up} 올랐다)`:''}`])},
 pot:()=>talk(['예쁜 꽃 화분이다. 펫들이 향기를 좋아한다. (집에서 쓰다듬을 때 친밀도 +1 더)']),
 jar:async()=>{if(hmUsed('jar'))return talk(['항아리가 비어 있다. 내일이면 다시 꿀이 고인다.']);hmUse('jar');const t=rwd({item:HM.jar||[['honey',2]]});snd('buy');save();await talk(['항아리에 고인 꿀을 떴다.\n얻은 것: '+t])}};
// 든든함: 경험치를 늘리고, 이길 때마다 하나씩 줄어든다
{const x0=xpShare;xpShare=function(){const r=x0();return S.fl&&(S.fl.stew|0)>0?r.map(([u,x])=>[u,Math.round(x*(1+(HM.stewUp||20)/100))]):r}}
{const w0=winExtra;winExtra=function(o){const ex=w0(o);if(B&&!B.test&&(S.fl.stew|0)>0){S.fl.stew--;if(!S.fl.stew){delete S.fl.stew;setTimeout(()=>toast('든든함이 다했다. 집의 화덕에서 다시 국을 끓이자.',2600),400)}}return ex}}
// 알 둥지를 놓아 두면 한 걸음에 두 번 품는다
{const g0=gather;gather=function(){g0();try{if(S.fl.hm&&S.fl.hm.nest>0)eggStep()}catch(e){}}}

/* ----- 방 만들기 ----- 가구와 펫은 저장된 값에서 그때그때 만든다 (M.npcs 를 읽을 때 바뀐 것이 있으면 다시 만든다) */
const HPET=new WeakMap;let HMAP=null,HMT=0;
// 문에서 살림 상자까지 길이 있는지 (blk: 막힌 칸들)
function hmPath(blk){const k=(x,y)=>y*100+x,seen=new Set([k(HDX,HH-2)]),q=[[HDX,HH-2]];if(blk.has(k(HDX,HH-2)))return 0;for(let i=0;i<q.length;i++){const[x,y]=q[i];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,K=k(X,Y);if(X<1||Y<1||X>HW-2||Y>HH-2||seen.has(K)||blk.has(K))continue;seen.add(K);q.push([X,Y])}}return seen}
const hmBlk=(skip)=>new Set([HCH[1]*100+HCH[0],...Object.entries(hmS()).filter(([k,v])=>v>0&&k!=skip).map(e=>e[1])]);
if(W34.ok&&LAND&&HM.at){const free=(x,y)=>{const t=LAND.m[y]?.[x];return(t===0||t===4)&&!LNPC.some(n=>n.x==x&&n.y==y)&&!LANDX.some(e=>e.x==x&&e.y==y)},
  d=HM.door||[[0,1],[0,2],[1,1],[-1,1],[1,2],[1,0],[-1,2]].map(([dx,dy])=>[HM.at[0]+dx,HM.at[1]+dy]).find(([x,y])=>free(x,y));
 if(d){const out=[[0,1],[1,0],[1,1],[-1,1],[0,2],[-1,0]].map(([dx,dy])=>[d[0]+dx,d[1]+dy]).find(([x,y])=>free(x,y))||landNear(d[0],d[1]+1);
  const M=HMAP=MAPS.b_home={n:HM.n||'내 움집',m:roomMap(HW,HH),gr:'#8a6a48',gr2:'#8a6a48',mix:1.5,pc:'#b08a5c',tx:['stone','stone','plank','lava'],cave:1,bgm:'village',exits:[{x:HDX,y:HH-1,to:'village',tx:out[0],ty:out[1]}],room:1};
  const box={x:HCH[0],y:HCH[1],n:'살림 상자',ob:'chest',c:'#ffd98a',f:()=>homeWin(),v34:'home_box'};let L=[box],key='',FN=[];
  const build=()=>{const H=hmS();FN=Object.keys(H).filter(k=>H[k]>0&&HF[k]&&FURN[k]).map(k=>({x:H[k]%100,y:H[k]/100|0,n:'',ob:k,f:()=>HUSE[k]?HUSE[k]():talk([HF[k].n]),v34:'home_'+k}));const used=new Set([...hmBlk(),...FN.map(n=>n.y*100+n.x)]),ps=[];
   for(const p of S.box.slice(-(HM.show||8))){let n=HPET.get(p);if(!n||used.has(n.y*100+n.x)||(S.x==n.x&&S.y==n.y)){const C=[];for(let y=1;y<HH-1;y++)for(let x=1;x<HW-1;x++)if(!used.has(y*100+x)&&!(Math.abs(x-HDX)<2&&y>HH-4)&&!(S.map=='b_home'&&Math.max(Math.abs(S.x-x),Math.abs(S.y-y))<1)&&Math.max(Math.abs(x-HCH[0]),Math.abs(y-HCH[1]))>1)C.push([x,y]);if(!C.length)continue;const c=pick(C);n={x:c[0],y:c[1],fx:c[0],fy:c[1],n:nm(p),hpet:p,t0:0,nx:0,d:pick(['sw','se']),f:()=>homePetTalk(p)};HPET.set(p,n)}n.n=nm(p);used.add(n.y*100+n.x);ps.push(n)}
   L=[box,...FN,...ps]};
  Object.defineProperty(M,'npcs',{configurable:true,enumerable:true,get(){const t=performance.now();if(S&&S.fl&&S.box&&t-HMT>250){HMT=t;const k=Object.entries(hmS()).join('|')+'#'+S.box.length+S.box.slice(-(HM.show||8)).map(p=>p.id+p.lv+(p.name||'')).join();if(k!=key){key=k;try{build()}catch(e){console.warn('home',e)}}}return L}});
  M.fresh=()=>{key='';HMT=-1e9;return M.npcs};LANDX.push({x:d[0],y:d[1],to:'b_home',tx:HDX,ty:HH-2});DOORAT.set(d[1]*LAND.w+d[0],'b_home');BLDN.b_home=M.n}}
// 집 안을 돌아다니는 펫 한 마리: 한 칸씩 옮겨 다니다 쉰다 (drawMap 이 부른다)
const HRT=new Map;
function homePet(n,tm,D,vis){const p=n.hpet,M=HMAP;if(!n.nx)n.nx=tm+600+Math.random()*4000;
 if(!reduce&&mode=='map'&&tm>n.nx&&!B){n.nx=tm+2200+Math.random()*4600;const C=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[n.x+a,n.y+b]).filter(([x,y])=>okT(M,x,y)&&y<HH-1&&!(x==S.x&&y==S.y)&&!(Math.abs(x-HDX)<1&&y>HH-4)&&!(path.length&&path.some(q=>q[0]==x&&q[1]==y)));if(C.length){const c=pick(C);n.fx=n.x;n.fy=n.y;n.x=c[0];n.y=c[1];n.t0=tm;n.d=d8of(n.x-n.fx,n.y-n.fy)}}
 const k=n.t0?Math.min(1,(tm-n.t0)/1100):1,x=n.fx+(n.x-n.fx)*k,y=n.fy+(n.y-n.fy)*k,[cx,cy]=iso(x,y);if(!vis(cx,cy))return;if(k>=1){n.fx=n.x;n.fy=n.y}
 D.push({d:x+y,f:()=>{const z=.92/Math.max(1,Math.sqrt(SP[p.id].z)),h=HRT.get(p);mon(g,p.id,cx,cy+4,z,n.d.includes('w')?-1:1,tm,false,false,n.d[0]=='n',n.d,k<1?k*1.6:null);label(g,n.n,cx,cy-46*z*SP[p.id].z*(CUST[p.id]?.o.s||1)-8);
  if(h!=null){const q=(tm-h)/1300;if(q>=1)HRT.delete(p);else{g.save();g.globalAlpha=1-q;g.fillStyle='#ff6f91';g.strokeStyle='#7a1f3a';g.lineWidth=1.5;for(const[dx,dl]of[[-9,0],[7,.18]]){const X=cx+dx,Y=cy-52*z*SP[p.id].z-14-q*26-dl*20;g.beginPath();g.moveTo(X,Y+5);g.bezierCurveTo(X-9,Y-2,X-5,Y-9,X,Y-4);g.bezierCurveTo(X+5,Y-9,X+9,Y-2,X,Y+5);g.fill();g.stroke()}g.restore()}}}})}
async function homePetTalk(p){const n=nm(p),up=2+(S.fl.hm&&S.fl.hm.pot>0?1:0),did=p.pt===today();log(`${n} Lv${p.lv} · 친밀도 ${p.bd|0}\n${did?'기분 좋게 뒹굴고 있다.':'나루를 보고 반갑게 다가온다.'}`);const i=await choose([{t:did?'오늘은 쓰다듬어 주었다':`쓰다듬는다 (친밀도 +${up})`,dis:did},{t:S.pets.length>=5?'데려간다 (자리가 없다)':'데려간다',dis:S.pets.length>=5},'다음에']);
 if(i==0&&!did){p.pt=today();bondAdd(p,up);HRT.set(p,performance.now());snd('heal');save()}
 else if(i==1&&S.pets.length<5){const k=S.box.indexOf(p);if(k<0)return;S.box.splice(k,1);S.pets.push(p);snd('buy');save();hud();if(HMAP)HMAP.fresh();toast(`${n}${j(n,'을','를')} 데려간다.`)}}

/* ----- 살림 창 ----- 왼쪽: 가구 목록. 오른쪽: 고른 가구의 설명과 방 그림. 방의 칸을 누르면 그 자리에 놓는다 */
const HICO=new Map; // 가구 그림은 한 번 그려 두고 다시 쓴다
function hmIco(k,size=40){const c=mkEl('canvas'),x=c.getContext('2d');c.width=c.height=96;const key=k+(k=='nest'?eggs().length:'')+(CUST['o_furn_'+k]||CUST['o_'+k]?1:0),old=HICO.get(key);if(old)x.drawImage(old,0,0);else{const dr=(o,z,X,Y)=>{o.save();o.translate(X,Y);o.scale(z,z);o.lineWidth=1.4;o.strokeStyle='#2b1a10';obDraw(o,{ob:k,n:'',x:0,y:0},0,0,0);o.restore()};try{if(!fitDraw(x,96,96,(o,N)=>dr(o,3,N/2,N*.8),.04))dr(x,1.5,48,72)}catch(e){}HICO.set(key,c)}c.style.cssText=`width:${size}px;height:${size}px;display:block;margin:0 auto;background:none;border:0;border-radius:0;box-shadow:none;padding:0`;return c}
function homeWin(){dlgOff();return new Promise(res=>{let sel=Object.keys(HF)[0],note='방의 칸을 누르면 그 자리에 놓인다.';const shut=()=>{winShut();save();hud();if(HMAP)HMAP.fresh();res()};
 const put=(k,x,y)=>{const H=hmS(),v=y*100+x,o=Object.keys(H).find(q=>q!=k&&H[q]===v);if(v===HCH[1]*100+HCH[0])note='살림 상자가 있는 자리다.';else if(x==HDX&&y>=HH-3)note='문 앞은 비워 두자.';else if(x==S.x&&y==S.y)note='나루가 서 있는 자리다.';
   else{const old=H[k],B2=hmBlk(k);if(o){if(old>0)B2.add(old);B2.delete(v)}B2.add(v);const seen=hmPath(B2),near=(X,Y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>seen&&seen.has((Y+b)*100+X+a)),here=seen&&seen.has(S.y*100+S.x);
    if(!seen||!here||![...B2].every(q=>near(q%100,q/100|0)))note='거기에 놓으면 길이 막힌다. 다른 자리를 고르자.';else{H[k]=v;if(o)H[o]=old>0?old:0;snd('buy');note=`${HF[k].n}${j(HF[k].n,'을','를')} 놓았다.${o?old>0?` (${HF[o].n}${j(HF[o].n,'과','와')} 자리를 바꿨다)`:` (${HF[o].n}${j(HF[o].n,'은','는')} 치워 두었다)`:''}`;save();if(HMAP)HMAP.fresh();return draw()}}
   snd('miss');draw()};
 const draw=()=>{const H=hmS(),F=HF[sel],w=winOpen(`살림 꾸미기 · 가진 스톤 ${S.sh.toLocaleString('en-US')}개`,1,shut),C=cols('minmax(0,1fr)','minmax(0,1.15fr)'),L=mkEl('div',null,'col'),R=mkEl('div',null,'col');
  const gr=mkEl('div',null,'grid');gr.style.cssText='max-height:calc(var(--H) - 110px);overflow-y:auto;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:2px';
  for(const k in HF)shopSlot(gr,hmIco(k),k in H?(H[k]>0?'놓음':'치움'):HF[k].p+'스톤',null,k==sel,!(k in H)&&S.sh<HF[k].p,HF[k].n,()=>{sel=k;note='';draw()});L.append(gr);
  const t=mkEl('p');t.setAttribute('role','status');t.style.cssText='margin:0;font-size:14px;line-height:1.35;min-height:2.7em;padding-right:26px';t.append(mkEl('b',F.n),document.createTextNode(' · '+F.d));if(note){const q=mkEl('span',' '+note);q.style.color='#ffe9a8';t.append(q)}R.append(t);
  // 방 그림: 위에서 본 칸. 위쪽이 방의 안쪽, 아래 가운데가 문이다
  const bd=mkEl('div'),sz='min(31px,calc((var(--H) - 190px)/'+(HH-2)+'))';bd.style.cssText=`display:grid;grid-template-columns:repeat(${HW-2},minmax(0,40px));grid-auto-rows:${sz};gap:2px;justify-content:center;padding:4px;border-radius:6px;background:#3a2416`;
  for(let y=1;y<HH-1;y++)for(let x=1;x<HW-1;x++){const v=y*100+x,k=Object.keys(H).find(q=>H[q]===v&&HF[q]),bx1=x==HCH[0]&&y==HCH[1],dr=x==HDX&&y>=HH-3,b=mkEl('button');b.style.cssText=`all:unset;box-sizing:border-box;width:100%;height:100%;border-radius:4px;display:grid;place-items:center;cursor:pointer;background:${k==sel&&k?'#7a5a1c':k?'#5e432b':dr?'#4a6a3a':'#8a6a48'};${k==sel&&k?'outline:2px solid #ffe066;':''}`;
   if(k||bx1)b.append(hmIco(k||'chest',22));b.setAttribute('aria-label',k?HF[k].n:bx1?'살림 상자':dr?'문 앞':`${x}, ${y} 칸`);b.onclick=()=>{if(k&&k!=sel){sel=k;note='';return draw()}if(!(sel in H)){note='먼저 사야 놓을 수 있다.';snd('miss');return draw()}put(sel,x,y)};bd.append(b)}
  R.append(bd);const ac=mkEl('div',null,'acts');ac.style.marginTop='0';
  if(!(sel in H))ac.append(btn(`사기 (${F.p}스톤)`,()=>{if(S.sh<F.p)return;S.sh-=F.p;H[sel]=0;snd('level');note=`${F.n}${j(F.n,'을','를')} 샀다! 놓을 칸을 누르자.`;save();hud();draw()},S.sh<F.p));
  else if(H[sel]>0)ac.append(btn('치워 두기',()=>{H[sel]=0;snd('buy');note=`${F.n}${j(F.n,'을','를')} 치워 두었다.`;save();if(HMAP)HMAP.fresh();draw()}));
  ac.append(btn('닫기',shut));R.append(ac);C.append(L,R);w.append(C)};draw()})}
// 처음 들어왔을 때와 처음 알려 줄 때
{const i0=idle;idle=function(){i0();try{if(!S.fl||!HMAP)return;if(S.map=='b_home'&&!S.fl.hmv){S.fl.hmv=1;hmS();save();setTimeout(()=>sys(async()=>{await talk(['비어 있던 움집이다. 촌장이 나루에게 내주었다. 이제 여기가 나루의 집이다!','오른쪽 안쪽의 「살림 상자」에 말을 걸면 가구를 사고 놓을 수 있다.\n조련사에게 맡긴 펫들은 이 집에서 지낸다.'])}),350)}
  else if(S.q>=2&&!S.fl.hmt&&MAPS[S.map].land&&mode=='map'){S.fl.hmt=1;setTimeout(()=>toast('촌장이 마을 서쪽의 빈 움집을 나루에게 내주었다! 지도에서 「내 움집」을 찾아가 보자.',4600),2500)}}catch(e){}}}
ACH.push(['hm5','아늑한 우리 집','움집에 가구 5개 놓기',()=>Object.values(S.fl.hm||{}).filter(v=>v>0).length,5]);
