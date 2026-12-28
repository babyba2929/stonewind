/* ---------- v3.8 단순한 펫 기술 ----------
   모든 펫은 「공격」과 「방어」만 할 줄 안다. 나머지는 어느 펫이나 똑같이 배우는 공통 기술 여덟 가지(V38.skills.list)다. 기술 칸은 넷이고 공격과 방어가 두 칸을 차지하므로 두 개(max)까지 배운다. 전에 세 개나 네 개를 배운 펫의 기술은 지우지 않는다.
   다섯 가지는 「펫 기술 상점」에서 스톤을 내고 배우고, 세 가지는 퀘스트(q)를 해내면 상점에서 배울 수 있게 된다. 보상으로 얻는 기술서는 가방에서 바로 쓰거나 상점에서 공짜로 배우는 데 쓴다.
   - 눌러서 쓰는 기술 여섯, 저절로 되는 기술 둘(auto: 충견 진돗개, 반격). 자동 전투는 기본 공격만 하고, 펫 창에서 켠 기술 하나(p.au)만 알아서 쓴다
   - 종마다 다르던 기술(SP.sk, PSK, sk4)은 쓰지 않는다. 야생 짐승은 보통 공격과 「힘껏 덮치기」만 한다. 보스의 기술(패턴표)은 그대로다
   - 저장: 펫마다 ls 배운 기술의 이름표들, au 자동 전투에 쓸 기술. S.fl.sk38 옛 저장을 바꿨음, S.fl.skq 알려 준 퀘스트 기술. 예전의 xs(기술서로 배운 것)와 so(끈 기술)는 읽어서 바꾼 뒤 지운다 */
const SKMX=window.V38&&V38.skills&&V38.skills.max||2,skHas=(p,k)=>!!SKL&&Array.isArray(p.ls)&&p.ls.includes(k),skAct=p=>(p.ls||[]).filter(k=>SKL[k]&&!SKL[k].auto),skRow=k=>[SKL[k].n,'s_'+k,1];
const SKQ={win:()=>S.bw|0,arena:()=>S.fl.ar|0,hunt:()=>S.fl.hqn|0,ground:()=>S.fl.hgw|0},skQst=k=>{const q=SKL[k].q;return q?[Math.min(q.n,SKQ[q.f]()),q.n]:null},skOpen=k=>{const q=skQst(k);return!q||q[0]>=q[1]};
const SKOLD={big:'deadly',mega:'deadly',drain:'double',all:'sweep',storm:'sweep',stun:'bash',sleep:'bash',poison:'bash',mend:'lick',wall:'guard',up:'charge',weak:'counter',brk:'deadly'};
// 옛 저장의 기술을 새 기술로. 전부터 키우던 펫이 있으면 기술서 네 권을 준다
function skFix(){if(!SKL||!S||!S.fl)return;const all=[...(S.pets||[]),...(S.box||[])];for(const p of all){if(!Array.isArray(p.ls))p.ls=[];p.ls=[...new Set(p.ls.filter(k=>SKL[k]))].slice(0,4);if(p.xs){const k=SKOLD[p.xs[1]]||(String(p.xs[1]).startsWith('s_')?p.xs[1].slice(2):'');if(SKL[k]&&!p.ls.includes(k))p.ls.push(k);delete p.xs}delete p.so;if(!p.ls.length)delete p.ls;if(p.au&&!skHas(p,p.au))delete p.au}
 for(const[o,n]of[['bk_poison','bk_stun'],['bk_sleep','bk_stun'],['bk_brk','bk_mega']])if(S.inv[o]){S.inv[n]=(S.inv[n]||0)+S.inv[o];delete S.inv[o]}
 if(!S.fl.sk38){S.fl.sk38=1;if(all.some(p=>p.lv>=4)){for(const k of V38.skills.gift||[])S.inv[SKL[k].bk]=(S.inv[SKL[k].bk]||0)+1;S.fl.sk38=2}}}
function skLearn(p,k){if(!Array.isArray(p.ls))p.ls=[];p.ls.push(k);S.fl.bkn=(S.fl.bkn|0)+1;snd('level')}
{const u0=useItem;useItem=function(k,u){const I=ITEM[k]||{},key=I.book&&String(I.book[1]).slice(2);if(!SKL||!I.book||!SKL[key])return u0(k,u);if(u.hero)return'나루는 기술서로 배울 수 없다. 펫에게 쓰자.';const n=SKL[key].n;
 if(skHas(u,key))return`${nm(u)}${j(nm(u),'은','는')} 이미 「${n}」${j(n,'을','를')} 알고 있다.`;if((u.ls||[]).length>=SKMX)return`기술 칸이 꽉 찼다. 펫 창의 「기술」에서 하나를 잊은 뒤 쓰자.`;skLearn(u,key);S.inv[k]--;return`${nm(u)}${j(nm(u),'이','가')} 「${n}」${j(n,'을','를')} 배웠다! ${SKL[key].d}.`}}

/* ----- 싸움 ----- */
// 싸움에 한 번이라도 나선 펫을 적어 둔다 (쓰러지거나 교체되어 물러난 펫도 경험치를 받는다)
{const p0=place;place=function(){const r=p0.apply(this,arguments);if(B)for(const p of B.pets)(B.in38||(B.in38=new Set)).add(p);return r}}
if(SKL)SFX.cg={n:'기',c:'#ffd84a',t:99,good:1};
// 모아 둔 기를 쓴다: 다음 공격이 그만큼 아프다
const chg38=u=>{const f=sfx(u);if(!f.cg)return 1;delete f.cg;B.ft.push({u,t:'모은 기!',t0:now(),c:'#ffd84a',dy:-22});return SKL&&SKL.charge?SKL.charge.k.up:1};
// 한 번 휘둘러 적 모두를 함께 맞힌다 (전에는 한 마리씩 차례로 때려서 혼자 여러 번 치는 것처럼 보였다)
async function sweep38(u,T,mult,label){T=T.filter(t=>t.hp>0);if(!T.length)return;if(T.length==1)return hit(u,T[0],mult*1.25,label,1);const a=bSt(u),b=bx(u),X=T.reduce((q,t)=>q+bx(t).x,0)/T.length,Y=T.reduce((q,t)=>q+bx(t).y,0)/T.length;log(`${nm(u)}의 ${label}!`);snd('swing');
 if(!reduce){b.at=now();b.sk=1;b.big=0;b.lx=(X-b.x)*.55;b.ly=(Y-b.y)*.55+6;await sleep(380)}else{b.lt=now();b.lx=(X-b.x)*.4;b.ly=(Y-b.y)*.4;await sleep(170)}
 const dn=[],hp=T.map(t=>{const d=bSt(t),mv=bx(t);if(bDodge(u,t,a,d)){B.ft.push({u:t,t:'빗나감',t0:now(),c:'#cfe3ff'});return}const e=a.ea&&d.ea?emul2(a.ea,d.ea):1,cr=Math.random()<bCrit(a,d);let dm=Math.max(1,Math.round((a.atk*mult*e-d.def*.4)*rnd(.9,1.1)));if(cr)dm=Math.round(dm*1.5);if(mv.guard)dm=Math.ceil(dm/2);t.hp=Math.max(0,t.hp-dm);bWake(t);mv.fl=now();mv.rx=Math.sign(mv.x-b.x)*(reduce?9:14);B.fx.push({u:t,t0:now(),el:a.el||0,by:u,cr,ko:t.hp<=0,all:1});B.ft.push({u:t,t:'-'+dm,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});if(t.hp<=0){bKill([u],t);mv.dt=now()+120;dn.push(t)}});
 snd('crit');if(a.el)snd(a.el);hud();await sleep(640);if(dn.length){snd('faint');await msg(dn.length>1?`짐승 ${dn.length}마리가 쓰러졌다!`:`${nm(dn[0])}${j(nm(dn[0]),'이','가')} 쓰러졌다.`,520)}}
async function petSk38(u,a,tf){const k=a.k[1].slice(2),D=SKL[k],K=D.k;
 if(K.h){const al=[...bAl(),...bRp()].sort((p,q)=>p.hp/st(p).mhp-q.hp/st(q).mhp)[0],m=st(al).mhp,v=Math.min(m-al.hp,Math.round(m*K.h));al.hp+=v;snd('heal');B.ft.push({u:al,t:'+'+v,t0:now(),c:'#9f9'});return msg(`${nm(u)}의 ${D.n}! ${nm(al)}의 HP가 ${v} 회복되었다.`,850)}
 if(K.up){sfx(u).cg=99;snd('roar',.75);B.ft.push({u,t:'기 모으기!',t0:now(),c:'#ffd84a'});return msg(`${nm(u)}${j(nm(u),'이','가')} 숨을 크게 들이쉬며 기를 모은다…`,700)}
 const c=chg38(u);if(K.all)return sweep38(u,B.foes,K.m*c,D.n);
 for(let i=0;i<(K.x||1);i++){const t=tf();if(!t||t.hp<=0||u.hp<=0)return;if(K.miss&&Math.random()<K.miss)return bMiss(u,t,D.n);await hit(u,t,K.m*(i?1:c),D.n,1);if(K.fx&&t.hp>0)await bFx(u,t,K.fx)}}
// 저절로 되는 기술: 충견 진돗개(나루가 맞을 것을 대신 맞는다), 반격(맞으면 되받아친다)
if(SKL){const h0=hit;let ct=0;hit=async function(u,t,mult,label,pow){const foe=B&&B.foes.includes(u);
 if(foe&&t===S.hero&&!ct){const g=B.pets.find(p=>p.hp>0&&skHas(p,'guard')&&!sfx(p).sleep&&!sfx(p).stun);if(g&&Math.random()<SKL.guard.k.p){B.ft.push({u:g,t:'내가 막는다!',t0:now(),c:'#ffe066',dy:-20});snd('guard');t=g;await sleep(160)}}
 const h1=t.hp,r=await h0(u,t,mult,label,pow);if(foe&&!ct&&t!==S.hero&&t.hp>0&&t.hp<h1&&u.hp>0&&skHas(t,'counter')&&!sfx(t).sleep&&!sfx(t).stun&&Math.random()<SKL.counter.k.p){ct=1;try{await h0(t,u,SKL.counter.k.m,'반격',0)}finally{ct=0}}return r}}
// 자동 전투: 펫 창에서 켠 기술 하나만 알아서 쓴다
if(SKL){const a0=autoPet;autoPet=function(p,al){const k=p.au,q=()=>({u:p,t:'pskill',tg:autoTg(p,al),k:skRow(k)});if(!k||!skHas(p,k)||SKL[k].auto)return a0(p,al);const K=SKL[k].k;if(K.all)return al.length>=2?q():a0(p,al);if(K.h)return[S.hero,...B.pets,...bRp()].some(u=>u.hp>0&&u.hp<st(u).mhp*.55)?q():a0(p,al);if(K.up)return sfx(p).cg||al.length<2&&!B.boss?a0(p,al):q();return q()}}

/* ----- 창 ----- */
if(SKL){const s=mkEl('style');s.textContent=`#win .skt{display:inline-block;font:400 11.5px/1.3 'Jua',sans-serif;padding:1px 7px;border-radius:9px;margin-left:6px;vertical-align:1px;background:#3a5a78;color:#e4f4ff}
#win .skg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}#win .skc{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:center;padding:7px 9px;border-radius:7px;background:rgba(0,0,0,.24);border:1px solid rgba(201,162,94,.45)}#win .skc.has{border-color:#8fc46a;background:rgba(63,90,42,.4)}
#win .skc b{font:400 16px/1.25 'Jua',sans-serif}#win .skc small{grid-column:1;font-size:12.5px;line-height:1.35;opacity:.92}#win .skc button,#win .skc>i{grid-column:2;grid-row:1/3;min-width:78px;min-height:40px;padding:2px 8px;font-size:13.5px;line-height:1.25;font-style:normal;text-align:center;align-content:center}
#win .skl{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:0 0 7px;font-size:13.5px}#win .skl button{min-height:30px;padding:2px 9px;font-size:13px}#win .sk1{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:center;padding:6px 9px;border-radius:6px;background:rgba(0,0,0,.22);border:1px solid rgba(201,162,94,.5)}#win .sk1 small{font-size:12.5px;line-height:1.35;opacity:.9}#win .sk1 button{min-height:32px;padding:2px 9px;font-size:12.5px}#win .sk1.no{opacity:.55}
@media (max-width:700px){#win .skg{grid-template-columns:1fr}}`;document.head.append(s)}
const skTag=k=>SKL[k].auto?[Object.assign(mkEl('span','저절로'),{className:'skt'})]:[];
// 펫 창의 「기술」: 배운 기술 네 칸. 눌러서 쓰는 기술은 자동 전투에도 쓸지 고른다
function skTab38(R,p,draw,fin){const L=p.ls||[];let ask=SKTAB.ask;if(ask&&(ask[0]!==p||!L.includes(ask[1])))ask=SKTAB.ask=null;for(const k of L){const r=mkEl('div',null,'sk1'),t=mkEl('div'),b=mkEl('b',SKL[k].n),x=mkEl('span');b.style.fontWeight='400';b.append(...skTag(k));t.append(b,mkEl('br'),mkEl('small',SKL[k].d));x.style.cssText='display:flex;gap:5px';
  if(ask){if(ask[1]==k)x.append(btn('정말 잊기',()=>{p.ls=L.filter(q=>q!=k);if(!p.ls.length)delete p.ls;if(p.au==k)delete p.au;SKTAB.ask=null;snd('tap');save();draw()}),btn('그만둔다',()=>{SKTAB.ask=null;draw()}))}
  else{if(!SKL[k].auto){const on=p.au==k,a=btn(on?'자동 켬':'자동 끔',()=>{if(on)delete p.au;else p.au=k;snd('tap');save();draw()});a.title='자동 전투에서도 이 기술을 쓴다';if(on)a.className='go';x.append(a)}x.append(btn('잊기',()=>{SKTAB.ask=[p,k];draw()}))}r.append(t,x);R.append(r)}
 for(let i=L.length;i<SKMX;i++)if(i==L.length||i<2)R.append(Object.assign(mkEl('div',i==L.length?`빈 칸 ${SKMX-i}개 · 기술을 배울 수 있다`:'','sk1 no')));
 const q=mkEl('p',L.some(k=>!SKL[k].auto)?'「자동 켬」인 기술은 자동 전투에서도 쓴다. 하나만 켤 수 있다.':'모든 펫은 공격과 방어를 할 줄 안다. 기술은 마을의 「펫 기술 상점」에서 배운다.','note');q.style.margin='0';R.append(q);const g=btn('펫 기술 상점으로 가기 (자동)',()=>fin('sk38'));g.className='go';R.append(g)}
const SKTAB={ask:null};
// 펫 기술 상점
function skillWin(who){dlgOff();return new Promise(res=>{let i=Math.max(0,S.pets.indexOf(batPet())),note='',ask='';const shut=()=>{winShut();save();hud();res()};if(!S.fl.sk1st){S.fl.sk1st=1;S.inv[SKL.double.bk]=(S.inv[SKL.double.bk]||0)+1;note=`${who}: 처음 왔구나! 「더블공격」 기술서 한 권은 그냥 줄게. 가르칠 펫을 골라 봐.`}
 const draw=()=>{const w=winOpen('펫 기술 상점',1,shut),C=cols('minmax(128px,170px)','1fr'),L=mkEl('div',null,'plist'),R=mkEl('div'),p=S.pets[i],n=mkEl('p',note||`${who}: 공격과 방어 말고 ${SKMX}개를 더 배울 수 있어. (가진 스톤 ${S.sh.toLocaleString('en-US')})`,'note');n.setAttribute('role','status');n.style.margin='0 46px 6px 0';if(note)n.style.color='#ffe066';w.append(n);
  S.pets.forEach((q,k)=>{const b=mkEl('button',null,'rowp'+(k==i?' on':'')),t=mkEl('span',`${nm(q)} Lv${q.lv}`);b.append(petMini(q.id,true,40),t,mkEl('small',`기술 ${(q.ls||[]).length+2}/${Math.max(SKMX,(q.ls||[]).length)+2}`));b.onclick=()=>{i=k;note=ask='';snd('tap');draw()};L.append(b)});if(!p)R.append(mkEl('p','가르칠 펫이 없다.','note'));
  else{const l=mkEl('div',null,'skl');l.append(mkEl('span',`${nm(p)}의 기술`),mkEl('span','공격','skt'),mkEl('span','방어','skt'));for(const k of p.ls||[]){const b=btn(ask==k?`「${SKL[k].n}」 정말 잊기`:SKL[k].n+' ✕',()=>{snd('tap');if(ask!=k){ask=k;return draw()}p.ls=p.ls.filter(q=>q!=k);if(!p.ls.length)delete p.ls;if(p.au==k)delete p.au;note=`${nm(p)}${j(nm(p),'이','가')} 「${SKL[k].n}」${j(SKL[k].n,'을','를')} 잊었다.`;ask='';save();draw()});b.setAttribute('aria-label',SKL[k].n+' 잊기');l.append(b)}for(let q=(p.ls||[]).length;q<SKMX;q++)l.append(mkEl('span','빈 칸','note'));R.append(l);
   const g=mkEl('div',null,'skg');for(const k in SKL){const D=SKL[k],has=skHas(p,k),bk=S.inv[D.bk]|0,pr=famePrice(D.p),q=skQst(k),op=skOpen(k),c=mkEl('div',null,'skc'+(has?' has':'')),b=mkEl('b',D.n);b.append(...skTag(k));c.append(b,mkEl('small',!op&&!bk?`${D.d} · 퀘스트: ${D.q.t}`:D.d));
    if(has)c.append(mkEl('i','배움'));else if(!op&&!bk)c.append(mkEl('i',`${q[0]}/${q[1]}`));else{const e=btn(bk?`기술서 ${bk}권\n배우기`:`${pr.toLocaleString('en-US')}스톤\n배우기`,()=>{if((p.ls||[]).length>=SKMX){note='기술 칸이 꽉 찼다. 위에서 하나를 잊은 뒤 배우자.';snd('miss');return draw()}if(bk)S.inv[D.bk]--;else S.sh-=pr;skLearn(p,k);note=`${nm(p)}${j(nm(p),'이','가')} 「${D.n}」${j(D.n,'을','를')} 배웠다! ${D.d}.`;ask='';save();hud();draw()},!bk&&S.sh<pr);e.style.whiteSpace='pre-line';if(bk||S.sh>=pr)e.className='go';c.append(e)}g.append(c)}R.append(g)}
  C.append(L,R);w.append(C);const x=btn('닫기',shut);x.style.cssText='width:100%;margin-top:8px';w.append(x)};draw()})}
// 상점 세 곳: 조련사 가까이
const SKNPC=['','펫 기술 상점 두리','펫 기술 상점 도담','펫 기술 상점 여울'];
if(SKL&&typeof LNPC!='undefined'&&W34.ok)['조련사','조련사 눈결','조련사 버들'].forEach((t,i)=>{const n=LNPC.find(q=>q.n==t);if(!n)return;let at=null;for(const[a,b]of[[3,1],[-3,1],[1,3],[-1,3],[3,-2],[-3,-2],[4,3]]){const q=at36(n.x+a,n.y+b,1);if(q){at=q;break}}at=at||at36(n.x+3,n.y+2);if(!at)return;const nm0=SKNPC[i+1],me=nm0.split(' ').pop(),o={x:at[0],y:at[1],n:nm0,p:{k:['hunter','stall36','shop'][i],skin:'#d9a57c',fur:['#7a4ab0','#5a8ac0','#4f8f4a'][i],spot:'#ffe9a8',hair:'#2b1a10'},f:async()=>{if(AQ.on&&AQ.job=='sk38')aqStop(`${nm0}에게 왔다.`);if(!S.pets.length){await talk([`${me}: 펫에게 기술을 가르치는 곳이야. 먼저 짐승을 한 마리 길들여 오렴.`]);return}await skillWin(me)},v34:'sk38_'+i};LNPC.push(o);W34.npc['sk38_'+i]=o});
{const j0=aqJobs;aqJobs=function(){const o=j0();if(SKL&&AQ.on&&AQ.job=='sk38')o.push({k:'sk38',t:'펫 기술 상점에 가기',plan:()=>{const p=aqNpc(SKNPC[contOf(contY())])||aqNpc(SKNPC[1]);return p?{to:p,txt:'펫 기술 상점에 가기'}:{stop:'펫 기술 상점을 찾지 못했다.'}}});return o}}
// 퀘스트로 여는 기술이 열리면 한 번 알려 준다
{const i0=idle;idle=function(){i0();try{if(SKL&&S.fl&&mode=='map'){const Q=S.fl.skq||(S.fl.skq={});for(const k in SKL)if(SKL[k].q&&!Q[k]&&skOpen(k)){Q[k]=1;if(S.pets.length)setTimeout(()=>toast(`퀘스트 「${SKL[k].q.t}」을 해냈다!\n이제 펫 기술 상점에서 「${SKL[k].n}」${j(SKL[k].n,'을','를')} 배울 수 있다.`,4600),4800);break}}}catch(e){}}}
{const b0=boot;boot=function(){try{skFix()}catch(e){console.warn('skill',e)}const r=b0();if(SKL&&S.fl.sk38==2){S.fl.sk38=3;save();const say=()=>{if(mode!='map'||pending||B||!$('toast').hidden)return setTimeout(say,1300);toast('펫 기술이 쉬워졌다! 모든 펫은 공격과 방어를 하고, 나머지는 「펫 기술 상점」에서 똑같이 배운다.\n그동안 키운 펫을 위해 기술서 네 권을 가방에 넣어 두었다.',7000)};setTimeout(say,15000)}return r}}
