/* ---------- v3.8 여러 층으로 된 굴 ----------
   굴 다섯 곳에 아래층을 붙였다 (V38.caves: 붉은 산 동굴 3층, 모래굴 4층, 바람굴 5층, 얼음 굴 7층, 땅속 깊은 굴 10층). 1층은 예전 그대로이고 줄거리의 보스도 거기 있다.
   - 층의 종류: n 보통, h 레벨업 명당(사냥터처럼 다섯 마리씩 나오고 경험치가 많다), r 쉬어 가는 층(모닥불과 장수, 짐승 없음), b 맨 아래층(굴 주인이 있다)
   - 층마다 보물상자 둘(처음 한 번)과 캐는 자리가 있다. 두레박 승강기로 가 본 층까지 한 번에 오르내린다
   - 지도는 켤 때 씨앗(seed)으로 만든다. 이름표는 cave_2, abyss_10 처럼 「굴_층」. M.base38 은 1층의 이름표, M.fl38 은 층
   저장: S.fl.cv {굴: 가 본 가장 깊은 층}, S.fl.cx {상자: 1}, S.fl.cb {굴: 굴 주인을 쓰러뜨린 횟수}, 캐는 자리는 S.ga */
const CV38=window.V38&&V38.caves&&MAPS.cave?V38.caves:null,CVK=CV38?Object.keys(CV38.list).filter(k=>MAPS[k]&&MAPS[k].exits&&MAPS[k].exits[0]):[],cvId=(k,f)=>f<2?k:k+'_'+f,cvMax=k=>Math.max(1,(S.fl.cv||{})[k]|0),cvTop=k=>CV38.list[k].f.length+1;
const cvBase=(m=S.map)=>MAPS[m]?MAPS[m].base38||(CVK.includes(m)?m:''):'',cvFl=(m=S.map)=>MAPS[m]&&MAPS[m].fl38||1;
// 닿을 수 있는 칸 가운데 (x,y) 에 가장 가깝고 길, 사람, 문에서 떨어진 칸
function cvSpot(M,x,y,o={}){const w=M.m[0].length,h=M.m.length,ok=(a,b)=>{const t=M.m[b]?.[a];return t===0||t===2||t===4},seen=new Set,q=[[M.exits[0].x,M.exits[0].y]];seen.add(q[0][1]*w+q[0][0]);for(let i=0;i<q.length;i++)for(const[dx,dy]of D8){const a=q[i][0]+dx,b=q[i][1]+dy;if(!ok(a,b)||seen.has(b*w+a)||(dx&&dy&&(!ok(a,q[i][1])||!ok(q[i][0],b))))continue;seen.add(b*w+a);q.push([a,b])}
 for(const pd of[o.path==null?2:o.path,1,0]){let best=null,bd=1e9;for(const[a,b]of q){if(M.m[b][a]==4&&pd>0)continue;if(M.exits.some(e=>Math.max(Math.abs(e.x-a),Math.abs(e.y-b))<3)||M.npcs.some(n=>Math.max(Math.abs(n.x-a),Math.abs(n.y-b))<(o.gap||2)))continue;let near=false;for(let j=-pd+1;j<pd&&!near;j++)for(let i=-pd+1;i<pd;i++)if(M.m[b+j]?.[a+i]==4){near=true;break}if(near)continue;const d=Math.hypot(a-x,b-y);if(d<bd){bd=d;best=[a,b]}}if(best)return best}return null}
// 계단 옆의 설 자리
const cvSide=(M,x,y)=>[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]].map(([a,b])=>[x+a,y+b]).find(([a,b])=>{const t=M.m[b]?.[a];return(t===0||t===2||t===4)&&!M.exits.some(e=>e.x==a&&e.y==b)&&!M.npcs.some(n=>n.x==a&&n.y==b)})||[x,y];
const HGC=[];
if(CV38){const TH=CV38.theme;
 for(const k of CVK){const C=CV38.list[k],B0=MAPS[k],N=C.f.length;let up=null;B0.fl38=1;
  {const at=cvSpot(B0,C.at[0],C.at[1]);if(!at)continue;up={M:B0,x:at[0],y:at[1],id:k}}
  C.f.forEach((F,i)=>{const f=i+2,id=cvId(k,f),last=f==N+1,w=28+(f%3)*2,h=16+(f%2)*2,r=rng(C.seed+f*17),R=(a,b)=>a+Math.floor(r()*(b-a+1)),T=TH[F.th],y1=R(4,h-5),y2=R(3,h-4),y3=R(4,h-5),x1=R(7,10),x2=R(16,19),px=w-5;
   const m=gen(w,h,C.seed+f*31,{grass:0,water:T.water==null?2:T.water,wall:F.k=='r'?.03:.075,path:[[3,y1],[x1,y1],[x1,y2],[x2,y2],[x2,y3],[px,y3]]});for(const[a,b]of[[3,y1],[px,y3]])for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++)if(m[b+j][a+q]!=4)m[b+j][a+q]=0;
   const M=MAPS[id]={n:`${B0.n} ${f}층`+(F.k=='h'?' 명당':F.k=='r'?' 쉼터':''),m,gr:T.gr,gr2:T.gr2,pc:T.pc,mix:1.1,tx:T.tx,cave:1,vig:T.vig,bgm:BGM[T.bgm]?T.bgm:'cave',npcs:[],exits:[],base38:k,fl38:f,k38:F.k,dk38:T.dk,xp38:F.k=='n'||F.k=='b'?CV38.xp:0};
   const a0=cvSide(up.M,up.x,up.y);M.exits.push({x:3,y:y1,to:up.id,tx:a0[0],ty:a0[1],st38:C.up?2:1,cv38:1});up.M.exits.push({x:up.x,y:up.y,to:id,tx:4,ty:y1,st38:C.up?1:2,cv38:2});if(!last)up={M,x:px,y:y3,id};
   if(F.t){const t=F.t.filter(e=>SP[e[0]]);M.enc={t:t.map(e=>[...e]),lv:[F.lv[0],F.lv[1]],n:F.k=='h'?[5,5]:[2,4],rows:F.k=='h'?['mixed','front']:['front','mixed','back']};ENC0[id]=t.map(e=>[...e]);TOUGH[id]={hp:1.05,atk:1,up:99,max:0}}
   if(F.k=='h'){M.hg=1;const b=HGL.filter(q=>q.lv[0]<=F.lv[0]).pop()||HGL[0]||{xp:1,mark:1};HGC.push({id,n:M.n,lv:F.lv,xp:+(b.xp*CV38.hx).toFixed(2),mark:b.mark,t:F.t,boss:F.boss,cave:1})}
   // 승강기, 상자, 캐는 자리, 모닥불, 굴 주인
   const put=(ob,n,at,f0,o)=>{if(!at)return null;const q={x:at[0],y:at[1],n,ob,f:f0,v34:`cv_${id}_${M.npcs.length}`,...o};M.npcs.push(q);return q};
   put('lift38','승강기',cvSpot(M,5,y1+2),()=>liftWin(k),{tall:70,hy:86});
   if(F.k=='r'){put('hearth','',cvSpot(M,x1+3,y2+2,{path:1}),async()=>{await talk(['모닥불이 따뜻하다. 잠깐 앉아 쉬어 가자…']);healAll();snd('heal');save();hud();await talk(['나루와 동료들이 모두 기운을 되찾았다!'])},{});const at=cvSpot(M,x2+2,y3-2);if(at)M.npcs.push({x:at[0],y:at[1],n:'굴 장수 두더지',p:{k:'stall',skin:'#a87050',fur:'#3a3030',spot:'#c8b8a0',hair:'#1a1210'},f:()=>shop34('deep')})}
   (F.chest||[]).forEach((rw,j)=>{const key=id+'_'+j;put('chest','보물상자',cvSpot(M,j?w-8:x1+2,j?3:h-4,{path:2}),async function(){(S.fl.cx||(S.fl.cx={}))[key]=1;snd('level');const t=rwd(rw);await talk(['낡은 상자를 열었다!',`얻은 것: ${t}`]);save();hud()},{hide:()=>!!(S.fl.cx||{})[key]})});
   if(C.ore)[[x1-3,h-4],[x2+3,4]].forEach(([a,b])=>{const O=C.ore[Math.min(C.ore.length-1,Math.floor(i*C.ore.length/N))],n=put('node','',cvSpot(M,a,b,{path:1}),function(){return nodeTake(this)},{m:O[0],c:O[1],z:id,M});if(n)n.hide=()=>!nodeOn(n)});
   if(last&&C.boss){const at=cvSpot(M,px,y3,{path:0,gap:1})||[px,y3];M.npcs.push({x:at[0],y:at[1],n:(C.bn||'굴 주인')+' '+SP[C.boss].n,mon:C.boss,ms:C.ms||2.1,lh:C.lh,f:()=>cvBoss(k,id),v34:'cvb_'+k})}});
  // 1층의 승강기
  {const at=cvSpot(B0,B0.exits[0].x+4,B0.exits[0].y+2);if(at)B0.npcs.push({x:at[0],y:at[1],n:'승강기',ob:'lift38',f:()=>liftWin(k),v34:'lift_'+k,tall:70,hy:86,hide:()=>cvMax(k)<2})}}
 // 두레박 승강기: 우물 그림을 쓴다
 const o0=obDraw;obDraw=function(c,n,x,y,tm){if(n.ob!='lift38')return o0(c,n,x,y,tm);A(c,'o_well',x,y+2,1);label(c,n.n,x,y-66)}}
// 계단: 내려가는 구멍(2)과 올라가는 돌계단(1)
function hole38(c,x,y,k){c.save();c.translate(x,y);if(k==2){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,2,30,15,0,0,7);c.fill();const q=c.createLinearGradient(0,-13,0,13);q.addColorStop(0,'#000');q.addColorStop(1,'#241a16');c.fillStyle=q;c.strokeStyle='#8d8078';c.lineWidth=3;c.beginPath();c.ellipse(0,0,26,12.500,0,0,7);c.fill();c.stroke();c.save();c.clip();for(let i=0;i<4;i++){c.fillStyle=['#a99c90','#857a70','#5e554e','#3a332f'][i];c.fillRect(-22+i*9,-9+i*4,13,5)}c.restore()}
 else{for(let i=0;i<4;i++){c.fillStyle=['#6d635b','#857a70','#a09488','#c2b6a8'][i];c.strokeStyle='#2b211c';c.lineWidth=1.200;const w=40-i*6,Y=5-i*7;c.beginPath();c.moveTo(-w/2,Y);c.lineTo(w/2,Y);c.lineTo(w/2-3,Y-7);c.lineTo(-w/2+3,Y-7);c.closePath();c.fill();c.stroke()}}c.restore()}
// 굴 밖(처음 들어온 문 앞)으로
function cvOut(){const k=cvBase(),e=k&&MAPS[k].exits[0];if(!e)return;autoSet(0);hgMove(e.to,e.tx,e.ty);if(MAPS[S.map].land)S.map=zkey(S.x,S.y)||S.map;LZP=null;save();hud();idle()}
function cvGo(k,f){const id=cvId(k,f),M=MAPS[id];if(!M)return;const L=M.npcs.find(n=>n.ob=='lift38'),at=L?cvSide(M,L.x,L.y):[M.exits[0].x+1,M.exits[0].y];autoSet(0);hgMove(id,at[0],at[1]);save();hud();idle();cvSay(id)}
function cvSay(id){const M=MAPS[id],k=M.base38||id,f=M.fl38||1,C=S.fl.cv||(S.fl.cv={}),nw=f>(C[k]|0)&&f>1;if(f>(C[k]|0)&&f>1)C[k]=f;const e=M.enc,hi=e&&e.lv[0]>S.hero.lv+3;toast(`${M.n}${e?` · Lv${e.lv[0]}~${e.lv[1]}`:''}${M.k38=='h'?'\n레벨업 명당이다! 짐승이 다섯 마리씩 나오고 경험치가 많다.':M.k38=='r'?'\n짐승이 없는 층이다. 모닥불 곁에서 쉬어 가자.':M.k38=='b'?CV38.list[k].up?'\n꼭대기다. 어딘가에 신전의 주인이 있다.':'\n맨 아래층이다. 어딘가에 굴 주인이 있다.':''}${hi?'\n지금 레벨로는 위험하다!':nw?'\n이제 승강기로 이 층까지 올 수 있다.':''}`,3600);if(nw)save()}
if(CV38){const a0=arrive;arrive=function(){const m=S.map,r=a0.apply(this,arguments);if(S.map!=m&&MAPS[S.map].fl38&&(MAPS[S.map].base38||MAPS[m]&&MAPS[m].base38)&&cvBase(S.map)==cvBase(m))cvSay(S.map);return r};
 const x0=xpShare;xpShare=function(){const r=x0(),k=B&&!B.boss&&!B.opt.hgx&&MAPS[B.area]&&MAPS[B.area].xp38;return k?r.map(([u,x])=>[u,Math.round(x*k)]):r};
 // 깊은 층에서 줄거리 자동 진행을 누르면 먼저 굴 밖으로 나간다
 const q0=aqStart;aqStart=function(job){if(MAPS[S.map].base38&&mode=='map'&&!B&&!pending){cvOut();setTimeout(()=>{if(mode=='map'&&!B)q0(job)},500);return}return q0(job)}}
// 승강기 창
function liftWin(k){dlgOff();return new Promise(res=>{const shut=f=>{winShut();res();if(typeof f=='number')setTimeout(()=>{if(mode=='map'&&!B)f?cvGo(k,f):cvOut()},60)},w=winOpen(`${MAPS[k].n} 승강기`,0,()=>shut()),mx=cvMax(k),n=mkEl('p',`가 본 층까지 한 번에 오르내린다. (가장 깊이 간 층 ${mx} / ${cvTop(k)}층)`,'note');n.style.margin='0 46px 6px 0';w.append(n);let to=null;
 for(let f=1;f<=cvTop(k);f++){const M=MAPS[cvId(k,f)];if(!M)continue;const ok=f<=mx,here=S.map==cvId(k,f),r=mkEl('div',null,'mkr'),t=mkEl('div'),e=M.enc,G=M.k38;t.append(mkEl('b',`${f}층`+(ok&&G=='h'?' · 레벨업 명당':ok&&G=='r'?' · 쉼터':ok&&G=='b'?' · 굴 주인':'')),mkEl('small',!ok?'아직 가 보지 않았다':e?`권장 Lv${e.lv[0]}~${e.lv[1]}`:'짐승이 나오지 않는다'));t.firstChild.style.cssText="font-weight:400;font-family:'Jua',sans-serif;font-size:16px";if(G=='h'&&ok)t.firstChild.style.color='#ffe066';const b=btn(here?'지금 여기':ok?'가기':'잠김',()=>{snd('warp');shut(f)},here||!ok);if(ok&&!here&&G=='h')b.className='go';r.append(mkEl('span',ok?(G=='h'?'★':G=='r'?'♨':G=='b'?'♛':'▾'):'·'),t,b);w.append(r);if(here)to=r}
 const a=mkEl('div',null,'acts');a.style.marginTop='8px';a.append(btn(CV38.list[k].up?'신전 밖으로 나가기':'굴 밖으로 나가기',()=>shut(0)),btn('닫기',()=>shut()));w.append(a);if(to)setTimeout(()=>{try{w.scrollTop=Math.max(0,to.offsetTop-80)}catch(e){}},30)})}
// 굴 주인
async function cvBoss(k,id){const C=CV38.list[k],F=C.f[C.f.length-1],lv=Math.min(LVMAX,F.lv[1]+1),n=(C.bn||'굴 주인')+' '+SP[C.boss].n,A0=S.fl.cb||(S.fl.cb={}),first=!A0[k];await talk([`${n}${j(n,'이','가')} ${C.up?'황금빛':'어둠'} 속에서 눈을 뜬다. (Lv${lv} · 권장 Lv${lv}~${Math.min(LVMAX,lv+4)}${first?'':` · ${A0[k]}번 쓰러뜨림`})`]);if(await choose(['싸운다','물러난다'])!=0)return;
 const b=mk(C.boss,lv);b.g=[1.05,1.05,1.05,1.05];b.t={hp:CV38.bhp,atk:CV38.batk};b.name=n;b.hp=st(b).mhp;let won=false;await battle([b],true,{id:'cv_'+k,title:n,soft:1,flee:1,nc:1,area:id,bz:2.2,bp:C.bp||CV38.bp,intro:`${n}${j(n,'이','가')} 굴이 울리도록 포효한다!`,nocap:'굴 주인은 길들일 수 없다.',onWin:async()=>{won=true}});mode='talk';ui();
 if(!won){await talk(['밀려났다… 정신을 차려 보니 기운이 돌아와 있다. (잃은 것은 없다)']);return}A0[k]=(A0[k]|0)+1;const R=first?C.first:{sh:lv*30,mat:[['hmark',Math.max(5,Math.round(lv/5))]]},t=rwd(R);snd('level');const L=[`${n}${j(n,'을','를')} 쓰러뜨렸다!`,`${first?'첫 승리의 보상: ':'얻은 것: '}${t}`];for(const a of achNew())L.push(`업적 「${a[1]}」 달성! 「이벤트 → 업적」에서 보상을 받자.`);save();hud();await talk(L)}
if(CV38)ACH.push(['cvb','굴 정복자','굴 주인을 모두 쓰러뜨리기',()=>Object.keys(S.fl.cb||{}).length,()=>CVK.length],['cvx','굴 속의 보물','아래층의 보물상자 10개 열기',()=>Object.keys(S.fl.cx||{}).length,10],['cv10','땅속 끝까지','땅속 깊은 굴 10층에 닿기',()=>(S.fl.cv||{}).abyss|0,10]);
