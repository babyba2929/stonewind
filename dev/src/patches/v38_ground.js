/* ---------- v3.8 레벨업 사냥터와 만렙 120 ----------
   사냥터(V38.ground.list): 레벨대마다 하나씩 있는 작은 들판. 짐승이 늘 다섯 마리씩 나오고, 약한 대신 경험치를 많이 준다. 싸움에서 이길 때마다 기운을 조금 되찾아 자동 사냥으로 오래 돌 수 있고, 져도 잃는 것이 없다.
   - 가는 길: 메뉴의 「사냥터」, 또는 퀘스트 창의 추천. 걸어 다니면 짐승이 나온다. 나올 때는 사냥터지기에게 말을 걸거나 같은 창에서 「나가기」
   - bossAt 번 이길 때마다 우두머리가 나온다. 처음 쓰러뜨리면 선물과 부족 명성을 얻는다. 가끔 경험치가 세 배인 복덩이 무리가 나온다
   - 이길 때마다 「사냥 징표」(재료 hmark)를 얻는다. 창의 「징표 바꾸기」에서 장비와 알로 바꾼다
   - 다섯 마리는 한꺼번에 덤벼든다 (pack38). 그래서 싸움이 짧다
   저장: S.fl.hg {사냥터: {w 이긴 횟수, b 우두머리를 쓰러뜨린 횟수}}, S.fl.hgw 사냥터에서 이긴 모든 횟수, S.fl.hgb 들어오기 전에 있던 자리 {m,x,y}, S.fl.hgs 안내한 가장 높은 사냥터
   레벨 한도는 V37.lvmax(120), 돌탑은 V35.towerMax(100층) */
// 80레벨 전에는 사냥터가 없다. 80이 되고 돌바람에 있으면 열린다 (01-01 사용자)
const HGLV=80,hgOK=()=>!!S&&!!S.hero&&S.hero.lv>=HGLV&&!frAt();
const HG38=window.V38&&V38.ground||null,HGL=HG38?HG38.list:[],hgOf=k=>HGL.find(q=>q.id==k)||HGC.find(q=>q.id==k),hgHere=()=>MAPS[S.map]&&MAPS[S.map].hg?hgOf(S.map):null;
const hgS=k=>{const A=S.fl.hg&&typeof S.fl.hg=='object'?S.fl.hg:(S.fl.hg={});return A[k]||(A[k]={w:0,b:0})};
for(const q of HGL){const T=q.t.filter(e=>SP[e[0]]);if(!T.length)continue;const w=24,h=18,m=gen(w,h,q.seed,{grass:7,water:q.water==null?1:q.water,wall:.035,path:[[2,9],[9,9],[9,5],[16,5],[16,12],[21,12]]});for(let y=8;y<=10;y++)for(let x=2;x<=4;x++)if(m[y][x]!=4)m[y][x]=0;
 MAPS[q.id]={n:q.n,m,gr:q.gr||'#8fc04e',gr2:q.gr2||'#cdb676',mix:.6,pc:q.pc||'#dcc48c',tx:q.tx,bgm:BGM[q.bgm]?q.bgm:'grass',exits:[],hg:1,x38:1,dk38:q.dk,enc:{t:T.map(e=>[...e]),lv:[q.lv[0],q.lv[1]],n:[5,5],rows:['mixed','front']},npcs:[]};
 MAPS[q.id].npcs.push({x:2,y:8,n:'사냥터지기 바우',p:{k:'guard',skin:'#c98f66',fur:'#7a5a2a',spot:'#f7eeda',hair:'#2b1a10'},f:hgKeeper});ENC0[q.id]=T.map(e=>[...e])}
// 둘레의 나무와 바위를 사냥터에 맞는 것으로
if(HG38){const o0=obj;obj=function(c,M,t,x,y,cx,cy,sc){if(t==1&&M.dk38){const L=M.dk38,k=L[Math.floor(hash(x*3+7,y*5+1)*L.length)%L.length];return A(c,k,cx,cy,sc*(.74+hash(x,y)*.22),hash(y+2,x+9)<.5)}return o0(c,M,t,x,y,cx,cy,sc)}}

/* ----- 드나들기 ----- */
function hgMove(m,x,y){path=[];dest=null;held=null;JD=null;mv=null;fol=null;cam.m=null;S.map=m;S.x=S.fx=x;S.y=S.fy=y;S.dir=0;S.safe=3;miniKey='';if(ENCT&&!reduce){encSize();encRun('back',420)}snd('warp')}
function hgEnter(id){const q=hgOf(id);if(!q||!MAPS[id])return;if(!MAPS[S.map].hg||MAPS[S.map].base38)S.fl.hgb={m:S.map,x:S.x,y:S.y};if(window.AQ&&AQ.on)aqStop('사냥터로 간다.');autoSet(0);hgMove(id,4,9);S.fl.hgl=0;save();hud();setTimeout(()=>{if(S.map==id&&mode=='map'&&!B){toast(`${q.n} (Lv${q.lv[0]}~${q.lv[1]})\n돌아다니면 짐승이 다섯 마리씩 나온다!`,3600)}},ENCT&&!reduce?450:80)}
function hgLeave(){if(MAPS[S.map].base38)return cvOut();const b=S.fl.hgb;autoSet(0);if(b&&MAPS[b.m]&&(!MAPS[b.m].hg||MAPS[b.m].base38))hgMove(b.m,b.x,b.y);else{const p=LAND?landHeal():[4,10];hgMove('village',p[0],p[1])}if(MAPS[S.map].land)S.map=zkey(S.x,S.y)||S.map;delete S.fl.hgb;if(inC2()||inC3()||inC4())loadWn('world'+contOf(contY()));LZP=null;save();hud();setTimeout(()=>toast(MAPS[S.map].n,1500),200)}
async function hgKeeper(){for(;;){const q=hgHere(),s=q&&hgS(q.id);log(`바우: 다치면 내가 돌봐 줄게. 우두머리는 ${HG38.bossAt}번 이길 때마다 나온다네.${s?` (지금 ${s.w%HG38.bossAt}/${HG38.bossAt})`:''}\n가진 사냥 징표 ${matN('hmark')}개`);const i=await choose(['사냥터에서 나간다','다른 사냥터로 간다','징표 바꾸기','다음에']);
  if(i==0){mode='map';hgLeave();return}if(i==1){const id=await groundWin();if(id){mode='map';setTimeout(()=>hgEnter(id),60);return}}else if(i==2)await markWin();else return;mode='talk';ui()}}

/* ----- 만나는 짐승과 싸움 ----- */
const hgLv=q=>Math.max(1,Math.min(LVMAX,Math.max(q.lv[0],Math.min(q.lv[1]+1,S.hero.lv))));
function hgFoes(q){const T=MAPS[q.id].enc.t,tot=T.reduce((a,e)=>a+e[1],0),L=hgLv(q),o=[];for(let i=0;i<5;i++){let r=Math.random()*tot,id=T[0][0];for(const e of T){r-=e[1];if(r<0){id=e[0];break}}const f=mk(id,Math.max(1,Math.min(LVMAX,L+ri(-1,1))));f.w=1;f.t={hp:HG38.hp,atk:HG38.atk};f.hp=st(f).mhp;o.push(f)}return o}
if(HG38){const w0=wild;wild=function(M){return M.hg?hgFoes(hgHere()||hgOf(S.map)):w0(M)};
 const b0=battle;battle=async function(foes,boss,opt={}){const q=!boss&&!opt.test&&!opt.id&&hgHere();if(!q)return b0(foes,boss,opt);const s=hgS(q.id),due=s.w>0&&s.w%HG38.bossAt==0&&!s.sk;let r;
  if(due){const top=q.boss&&SP[q.boss]?q.boss:foes[0].id,b=mk(top,Math.min(LVMAX,hgLv(q)+1));b.g=[1,1,1,1];b.t={hp:HG38.bhp*(CRD&&opt.ex?crBoss(opt.ex.length):1),atk:HG38.batk};b.name='우두머리 '+SP[top].n;b.hp=st(b).mhp;const first=!s.b;
   r=await b0([b],true,{ex:opt.ex,id:'hgb',title:b.name,soft:1,nc:1,flee:1,area:q.id,bz:1.9,hgx:HG38.bxp*(q.xp||1),bp:HG38.bp,intro:`${b.name}${j(b.name,'이','가')} 나타났다!`,nocap:'우두머리는 길들일 수 없다.',onWin:async()=>{}});
   if(r=='win'){s.w++;s.b++;S.fl.hgw=(S.fl.hgw|0)+1;S.mat.hmark=matN('hmark')+q.mark*10;const R=first?{sh:q.lv[0]*80,egg:[2]}:{sh:q.lv[0]*20};const t=rwd(R);snd('level');setTimeout(()=>toast(`${b.name}${j(b.name,'을','를')} 쓰러뜨렸다! 사냥 징표 +${q.mark*10}\n${first?'첫 승리의 선물: ':'얻은 것: '}${t}`,first?5200:2600),450)}
   else{s.sk=1;setTimeout(()=>toast(`${b.name}에게 밀려났다. 이 사냥터에서 한 번 더 이기면 다시 도전한다.`,3600),600)}}
  else{const gold=Math.random()<HG38.gold;r=await b0(foes,false,{...opt,soft:1,pack:1,hgx:(q.xp||1)*(gold?3:1),...(gold?{intro:'복덩이 무리다! 경험치가 세 배!'}:{})});if(r=='win'){if(s.sk)delete s.sk;else s.w++;S.fl.hgw=(S.fl.hgw|0)+1;S.mat.hmark=matN('hmark')+q.mark*(gold?3:1)}}
  if(r=='win'){S.fl.hgl=0;for(const u of[S.hero,...S.pets]){const m=st(u).mhp;u.hp=Math.max(u.hp,Math.min(m,Math.max(Math.round(u.hp+m*HG38.heal),Math.round(m*.6))))}}
  else if(r=='lose'){S.fl.hgl=(S.fl.hgl|0)+1;if(S.fl.hgl>=2&&AUTO.on)setTimeout(()=>{S.fl.hgl=0;autoSet(0,'이 사냥터는 아직 버겁다. 한 단계 낮은 사냥터로 가거나 장비를 갖추고 오자.')},300)}
  save();hud();return r};
 const x0=xpShare;xpShare=function(){const r=x0(),k=B&&B.opt&&B.opt.hgx;return k?r.map(([u,x])=>[u,Math.round(x*k)]):r};
 // 자동 사냥 중에는 결과 창 대신 짧은 알림으로 (레벨이 오르면 잠깐 창을 띄운다)
 const w0r=resultWin;resultWin=function(o){const q=hgHere();if(!q||!autoOn()||o.ups.length)return w0r(o);const x=(o.xs||[]).find(e=>e[0]=='나루'),ks=Object.keys(o.got);toast(`경험치 +${(x?x[1]:o.xp).toLocaleString('en-US')} · 다음 레벨까지 ${Math.max(0,need(S.hero.lv)-S.hero.xp).toLocaleString('en-US')}${ks.length?`\n재료 ${ks.map(k=>`${MAT[k].n} ×${o.got[k]}`).join(', ')}`:''}`,1700);return new Promise(r=>setTimeout(r,260))};
 // 화면이 꺼지지 않게 한다 (자동 사냥을 하는 동안)
 const a0=autoSet;autoSet=function(v,why){const r=a0(v,why);try{if(!AQ.on)aqWake(AUTO.on)}catch(e){}return r}}
// 짐승 여럿이 한꺼번에 덤벼든다. 같은 상대에게 준 피해는 모아서 보여 준다
async function pack38(fs){const L=[],sm=new Map;for(const f of fs)f.used=1;for(const f of fs){const u=f.u;if(u.hp<=0||await bSkip(u))continue;const al=bAl().filter(t=>t.hp>0);if(!al.length)return;let t=foeTg(al);if(SKL&&t===S.hero){const g=B.pets.find(p=>p.hp>0&&skHas(p,'guard')&&!sfx(p).sleep&&!sfx(p).stun);if(g&&Math.random()<SKL.guard.k.p){t=g;if(!sm.has(g))B.ft.push({u:g,t:'내가 막는다!',t0:now(),c:'#ffe066',dy:-22})}}sm.set(t,sm.get(t)||0);L.push([u,t])}
 if(!L.length)return;for(const[u,t]of L){const b=bx(u),q=bx(t),dx=q.x-b.x,dy=q.y-b.y,D=Math.hypot(dx,dy)||1;if(!reduce){b.at=now();b.sk=0;b.big=0;const k=1-Math.min(.6,(30+18*SP[u.id].z)/D);b.lx=dx*k+rnd(-10,10);b.ly=dy*k+4+rnd(-6,6)}else{b.lt=now();b.lx=dx*.5;b.ly=dy*.5}}
 log(L.length>1?'짐승들이 한꺼번에 덤벼든다!':`${nm(L[0][0])}의 공격!`);snd('swing');await sleep(reduce?170:390);let mt=0,fell=null;const bk=[];
 for(const[u,t]of L){if(t.hp<=0)continue;const a=bSt(u),d=bSt(t);if(bDodge(u,t,a,d))continue;const e=a.ea&&d.ea?emul2(a.ea,d.ea):1,cr=Math.random()<bCrit(a,d);let dm=Math.max(1,Math.round((a.atk*e-d.def*.4)*rnd(.9,1.1)*([.9,.85,.78,.7,.62][B.foes.length-1]||.6)));if(cr)dm=Math.round(dm*1.5);if(bx(t).guard)dm=Math.ceil(dm/2);const rs=rideSplit(u,t,a,1,e,cr,dm);dm=rs[0];t.hp=Math.max(0,t.hp-dm);bWake(t);sm.set(t,sm.get(t)+dm);B.fx.push({u:t,t0:now()+bk.length*50,el:0,by:u,cr,ko:t.hp<=0});bk.push([u,t,dm+(rs[2]?rs[1]:0)]);if(rs[2]){rs[2].hp=Math.max(0,rs[2].hp-rs[1]);mt+=rs[1];if(rs[2].hp<=0){fell=rs[2];rideOff(rs[2])}}}
 for(const[t,v]of sm){const b=bx(t);if(v){b.fl=now();b.rx=reduce?8:13;B.ft.push({u:t,t:'-'+v,t0:now(),c:'#fff'})}else B.ft.push({u:t,t:'모두 피했다!',t0:now(),c:'#cfe3ff'})}if(mt)B.ft.push({u:S.hero,t:'-'+mt,t0:now(),c:'#ffc680',dy:24});snd(bk.length?'hit':'miss');hud();await sleep(600);
 if(fell&&S.hero.hp>0){snd('faint');await msg(`${nm(fell)}${j(nm(fell),'이','가')} 쓰러졌다. 나루는 땅으로 내려섰다.`,900)}for(const t of sm.keys())if(t.hp<=0){bx(t).dt=now();snd('faint');await msg(`${nm(t)}${j(nm(t),'이','가')} 쓰러졌다.`,600)}
 if(RG40)await RG40.back(bk.map(q=>[q[0],q[2]]),bk.map(q=>q[1])); // 반사 반지
 if(SKL)for(const[u,t]of bk)if(t!==S.hero&&t.hp>0&&u.hp>0&&skHas(t,'counter')&&Math.random()<SKL.counter.k.p*.7){await hit(t,u,SKL.counter.k.m,'반격');break}}

/* ----- 창 ----- */
if(HG38){const s=mkEl('style');s.textContent=`#win .hgg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}#win .hgc{position:relative;display:grid;gap:3px;align-content:start;padding:7px 9px 8px;border-radius:8px;background:rgba(0,0,0,.24);border:1px solid rgba(201,162,94,.45)}#win .hgc.best{border:2px solid #ffd66b;background:rgba(120,84,24,.42)}#win .hgc.no{opacity:.5}
#win .hgc b{font:400 16.5px/1.25 'Jua',sans-serif}#win .hgc small{font-size:12.5px;line-height:1.35;opacity:.92}#win .hgc .pp{display:flex;gap:1px;height:34px}#win .hgc .pp canvas{width:32px;height:32px}#win .hgc button{min-height:36px;padding:2px 8px;font-size:14px}#win .hgc em{position:absolute;right:6px;top:5px;font:400 11.5px/1.3 'Jua',sans-serif;padding:1px 8px;border-radius:9px;background:#ffd66b;color:#3a2006}
#win .mkr{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:2px 9px;align-items:center;padding:5px 2px;border-bottom:1px solid rgba(255,230,180,.18)}#win .mkr small{display:block;font-size:12.5px;opacity:.9;line-height:1.3}#win .mkr button{min-width:92px;min-height:38px;font-size:13.5px}
@media (max-width:640px){#win .hgg{grid-template-columns:repeat(2,minmax(0,1fr))}}`;document.head.append(s)}
const hgBest=()=>{const L=HGL.filter(q=>MAPS[q.id]&&S.hero.lv>=q.lv[0]);return L.length?L[L.length-1]:HGL[0]};
function groundWin(){dlgOff();return new Promise(res=>{const shut=v=>{winShut();res(typeof v=='string'?v:null)},w=winOpen('레벨업 사냥터',1,()=>shut()),best=hgBest(),here=hgHere(),n=mkEl('p','짐승이 다섯 마리씩 나오고 경험치를 많이 준다. 이길 때마다 기운을 되찾고, 져도 잃는 것이 없다.','note'),g=mkEl('div',null,'hgg');n.style.margin='0 46px 7px 0';w.append(n);let to=null;
 for(const q of HGL){if(!MAPS[q.id])continue;const ok=S.hero.lv>=q.lv[0]-2,s=(S.fl.hg||{})[q.id]||{w:0,b:0},c=mkEl('div',null,'hgc'+(q==best?' best':ok?'':' no')),pp=mkEl('div',null,'pp');for(const e of MAPS[q.id].enc.t.slice(0,5))pp.append(petMini(e[0],true,32));if(q==best)c.append(mkEl('em','추천'));
  c.append(mkEl('b',q.n),mkEl('small',`Lv${q.lv[0]}~${q.lv[1]} · 우두머리 ${s.w%HG38.bossAt}/${HG38.bossAt}${s.b?` · ${s.b}번 쓰러뜨림`:''}`),pp);const b=btn(here==q?'지금 여기':ok?'가기':`Lv${q.lv[0]-2}부터`,()=>{snd('tap');shut(q.id)},!ok||here==q);if(q==best&&here!=q)b.className='go';c.append(b);g.append(c);if(q==best)to=c}
 w.append(g);const a=mkEl('div',null,'acts');a.style.marginTop='8px';if(here)a.append(btn(here.cave?'굴 밖으로 나가기':'사냥터에서 나가기',()=>shut('out')));a.append(btn(`징표 바꾸기 (${matN('hmark')}개)`,()=>shut('mark')),btn('닫기',()=>shut()));w.append(a);if(to)setTimeout(()=>{try{w.scrollTop=Math.max(0,to.offsetTop-w.clientHeight/2+to.offsetHeight/2)}catch(e){}},30)})}
async function groundGo(){if(!hgOK())return toast('사냥터는 80레벨이 되면 돌바람에서 갈 수 있다.',2600);const v=await groundWin();if(v=='mark')return markWin();if(v=='out'){setTimeout(()=>{if(mode=='map')hgLeave()},60);return}if(v)setTimeout(()=>{if(mode=='map'&&!B)hgEnter(v)},60)}
// 사냥 징표를 장비와 알로 바꾸기
function markWin(){dlgOff();return new Promise(res=>{let note='';const shut=()=>{winShut();save();hud();res()},draw=()=>{const w=winOpen('사냥 징표 바꾸기',1,shut),n=mkEl('p',note||`사냥터에서 이길 때마다 얻는 징표다. (가진 징표 ${matN('hmark')}개)`,'note');n.style.margin='0 46px 6px 0';if(note)n.style.color='#ffe066';n.setAttribute('role','status');w.append(n);const top=w.scrollTop;
  for(const[c,R]of HG38.trade){const g=(R.gear||[])[0],T=g&&g[0],k=g&&g[1];if(g&&(!GT[T]||!GT[T][k]))continue;const own=g&&gOwn(T,k),r=mkEl('div',null,'mkr'),t=mkEl('div'),lv=g?gLv(T,k):0;t.append(mkEl('b',g?GT[T][k].n:rw35Txt(R)),mkEl('small',g?`${gDesc(T,k)} · Lv${lv}부터`:R.d||''));t.firstChild.style.cssText="font-weight:400;font-family:'Jua',sans-serif;font-size:15.5px";
   const b=btn(own?'보유':`징표 ${c}개`,()=>{S.mat.hmark=matN('hmark')-c;const x0=rwd({...R,d:undefined}),x=g?GT[T][k].n:x0;if(g)gearAuto(T,k);snd('level');note=`${x}${j(x,'을','를')} 얻었다! (남은 징표 ${matN('hmark')}개)`;save();hud();const st0=w.scrollTop;draw();$('win').scrollTop=st0},own||matN('hmark')<c||!!R.pet&&!rwOk(R));if(!own&&matN('hmark')>=c)b.className='go';r.append(g?icoOf(T,k,34):icoOf('item',R.egg?'honey':((R.item||[])[0]||['big'])[0],34),t,b);w.append(r)}
  const x=btn('닫기',shut);x.style.cssText='width:100%;margin-top:8px';w.append(x)};draw()})}
if(HG38){// 메뉴와 「자동 이동」
 const box=$('menu').firstElementChild,ref=$('m5'),b=mkEl('button','사냥터');b.id='mhg';b.setAttribute('role','menuitem');b.onclick=()=>{snd('tap');menuShut();sys(groundGo)};box.insertBefore(b,ref);
 const a0=autoSet;autoSet=function(v,why){if(v&&!AUTO.on&&!B&&mode=='map'&&!pending&&!MAPS[S.map].enc&&S.pets.length&&hgOK()){later(()=>sys(groundGo));return}return a0(v,why)};
 const q0=aqStart;aqStart=function(job){if(hgHere()&&!(window.LRN39&&LRN39.hgOn())&&!MAPS[S.map].base38&&mode=='map'&&!B&&!pending){hgLeave();setTimeout(()=>{if(mode=='map'&&!B)q0(job)},500);return}return q0(job)};
 // 알맞은 사냥터가 새로 열리면 알려 준다
 const i0=idle;idle=function(){i0();try{const q=hgBest();if(mode!='map'||!q||!hgOK()||S.hero.lv<q.lv[0]||!S.pets.length||S.q<2||AUTO.on||AQ.on||(S.fl.hgs|0)>=q.lv[0])return;const first=!S.fl.hgs;S.fl.hgs=q.lv[0];if(hgHere())return;setTimeout(()=>{if(mode=='map'&&!B)toast(first?`레벨업 사냥터가 열렸다! 짐승이 다섯 마리씩 나온다.\n메뉴의 「사냥터」를 눌러 보자. (추천: ${q.n})`:`새 사냥터 「${q.n}」에 갈 수 있다. (메뉴 → 사냥터)`,4600)},first?9000:3200)}catch(e){}}}

/* ----- 업적 ----- */
if(HG38)ACH.push(['hg100','사냥터 단골','사냥터에서 100번 이기기',()=>S.fl.hgw|0,100],['hg1000','사냥터의 주인','사냥터에서 1000번 이기기',()=>S.fl.hgw|0,1000],['hgb','우두머리 사냥꾼','사냥터의 우두머리를 모두 쓰러뜨리기',()=>HGL.filter(q=>((S.fl.hg||{})[q.id]||{}).b>0).length,()=>HGL.length],['lv90','아흔 고개','나루의 레벨을 90까지 올리기',()=>S.hero.lv,90],['lv120','끝까지 자란 자','나루의 레벨을 120까지 올리기',()=>S.hero.lv,120]);
