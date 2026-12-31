/* ---------- v3.5 창으로 바꾼 화면: 상점(사기·팔기), 대장간, 펫 보관소, 은행. 도감 모두 보기 (2026-12-25) ----------
 전에는 대화창의 선택지로 고르던 것을 화면 가운데 창으로 바꿨다. 사람에게 말을 걸면 창이 뜨고, 닫으면 대화가 이어진다.
 하는 일(값, 조건, 저장)은 예전 함수와 같다: shop34, sell34, forge34, boxWin, bank35 */
// 도감: V35.dexAll 이 참이면 아직 만나지 못한 종도 그림과 정보를 모두 보여 준다 (길들임·만남 표시와 수집 수는 그대로)
// 게임 안에서 켜고 끈다: 메뉴의 「도감 모두 보기」와 도감 창 위쪽의 단추. 고른 값은 저장(S.fl.dxa)에 남고, 고른 적이 없으면 V35.dexAll 을 따른다
function DEXALL(){return S.fl&&S.fl.dxa!=null?!!S.fl.dxa:!!V35.dexAll}
const DXB=mkEl('button','');
function dexSet(v){S.fl.dxa=v?1:0;save();dexLab()}
function dexLab(){DXB.textContent='도감 모두 보기: '+(DEXALL()?'켬':'끔')}
{const box=$('menu').firstElementChild,ref=$('m5');DXB.setAttribute('role','menuitem');DXB.onclick=()=>{snd('tap');dexSet(!DEXALL());toast(DEXALL()?'도감에서 모든 펫을 볼 수 있다.':'도감에서 만나지 못한 펫은 가려진다.',2200)};box.insertBefore(DXB,ref)}
{const h1=hud;hud=function(){h1();try{dexLab()}catch(e){}}}
// 도감 창 위쪽에 놓는 단추
function dexTog(draw){const b=btn('모두 보기 '+(DEXALL()?'켬':'끔'),()=>{snd('tap');dexSet(!DEXALL());draw()});b.style.cssText='min-height:32px;padding:2px 8px;font-size:13px';return b}
// 창을 띄우기 전에 아래 대화창을 치운다
function dlgOff(){dlgT='';$('dlg').hidden=true}
// 물건 그림: 도구, 무기, 갑옷, 장신구, 재료
function icoOf(T,k,size=36){if(T=='item'){const pc=UISK['item_'+k]?k:ITEM[k]&&ITEM[k].book&&UISK.item_book?'book':(ITEM[k]&&ITEM[k].pic)||k;return uiIco('item_'+pc,PIC[k]||PIC[pc]||ICON.item,size)}
 if(T=='wep')return uiIco(UISK['wep_'+k]?'wep_'+k:'item_weapon',PIC.wep,size);if(T=='arm')return uiIco(UISK['arm_'+k]?'arm_'+k:'item_armor',PIC.arm,size);
 if(T=='acc')return uiIco(UISK['acc_'+k]?'acc_'+k:'item_acc',PIC.acc,size);return uiIco('mat_'+k,ICON.item,size)}
// 창의 공통 모양: 왼쪽에 탭과 물건 칸, 오른쪽에 가진 조개·고른 물건·단추·알림
function shopFrame(title,shut,tabs,tab,setTab){const w=winOpen(title,1,shut),C=cols('minmax(0,1.15fr)','minmax(0,1fr)'),L=mkEl('div',null,'col'),R=mkEl('div',null,'col');
 if(tabs.length>1){const tb=mkEl('div',null,'tabs');for(const[k,t]of tabs){const b=btn(t,()=>setTab(k));if(k==tab)b.className='on';tb.append(b)}L.append(tb)}
 const gr=mkEl('div',null,'grid');gr.style.cssText='max-height:calc(var(--H) - 176px);grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:20px 6px;padding:18px 2px 4px';L.append(gr);C.append(L,R);w.append(C);return{gr,R}}
function shopSlot(gr,ic,top,cnt,on,off,lab,f){const b=mkEl('button',null,'slot'+(on?' on':'')+(off?' off':''));b.style.width='100%';b.append(ic);if(top)b.append(mkEl('small',top));if(cnt!=null)b.append(mkEl('u','×'+cnt));b.setAttribute('aria-label',lab);b.onclick=f;gr.append(b)}
function shopSide(R,o){const sh=mkEl('span',`가진 조개 ${S.sh.toLocaleString('en-US')}개`,'chip');sh.style.cssText='display:inline-flex;align-items:center;justify-self:start';const dt=mkEl('div',null,'boxd det');
 if(o.ic){const t=mkEl('div');t.append(mkEl('b',o.name),...o.lines.filter(Boolean).map(x=>mkEl('span',x)));dt.append(o.ic,t)}else dt.append(mkEl('span'),mkEl('span',o.empty||''));
 const ac=mkEl('div',null,'acts');ac.style.marginTop='0';for(const[t,f,dis]of o.btns||[])ac.append(btn(t,f,dis));R.append(sh,dt,ac);
 if(o.note){const p=mkEl('p',o.note,'note');p.setAttribute('role','status');p.style.margin='0';R.append(p)}const c=btn('닫기',o.shut);c.style.width='100%';R.append(c)}

/* ----- 상점: 사기와 팔기 ----- */
function shopWin(id){const P=V34.shop[id];eqSync();dlgOff();return new Promise(res=>{const CATS=[['item','도구'],['wep','무기'],['arm','갑옷'],['acc','장신구']].filter(c=>P[c[0]]&&P[c[0]].some(k=>GT[c[0]][k]));CATS.push(['sell','팔기']);
 let tab=CATS[0][0],sel=null,note=`${P.n}: ${P.hi}`;const shut=()=>{winShut();save();hud();res()};
 const buyL=T=>P[T].filter(k=>GT[T][k]).map(k=>({T,k,n:GT[T][k].n,p:GT[T][k].p||0,own:T!='item'&&gOwn(T,k),lv:T=='item'?0:gLv(T,k),c:T=='item'?S.inv[k]||0:null}));
 const sellL=()=>[...Object.keys(MAT).filter(k=>matN(k)>0).map(k=>({T:'mat',k,n:MAT[k].n,p:MAT[k].p||5,c:matN(k)})),...S.eq.wep.filter(k=>k!=S.hero.wep&&k!='club').map(k=>({T:'wep',k,n:gName('wep',k),p:Math.round((WEP[k].p||300)*.4)})),...S.eq.arm.filter(k=>k!=S.hero.arm&&k!='none').map(k=>({T:'arm',k,n:gName('arm',k),p:Math.round((ARM[k].p||300)*.4)}))];
 const draw=()=>{const sell=tab=='sell',list=sell?sellL():buyL(tab);if(!list.some(e=>e.T+e.k==sel))sel=list[0]?list[0].T+list[0].k:null;const cur=list.find(e=>e.T+e.k==sel),{gr,R}=shopFrame(P.n,shut,CATS,tab,k=>{tab=k;sel=null;note='';draw()});
  for(const e of list)shopSlot(gr,icoOf(e.T,e.k),e.own?'보유':e.p+'조개',e.c,e.T+e.k==sel,!sell&&(e.own||S.sh<e.p),e.n,()=>{sel=e.T+e.k;note='';draw()});
  if(!list.length)gr.append(mkEl('p',sell?'팔 만한 것이 없다.':'파는 물건이 없다.','note'));
  const buy=n=>{const o=cur;if(S.sh<o.p*n)return;S.sh-=o.p*n;snd('buy');if(o.T=='item'){S.inv[o.k]=(S.inv[o.k]||0)+n;note=`${o.n} ${n}개를 샀다.`}else{gearGet(o.T,o.k);const on=gearAuto(o.T,o.k);note=on?`${o.n}${j(o.n,'을','를')} 사서 바로 들었다.`:S.hero.lv<o.lv?`${o.n}${j(o.n,'을','를')} 샀다. Lv${o.lv}부터 쓸 수 있다.`:`${o.n}${j(o.n,'을','를')} 샀다. 메뉴의 「장비」에서 바꿔 든다.`}hud();draw()};
  const sellN=n=>{const o=cur;if(o.T=='mat'){n=Math.min(n,matN(o.k));S.mat[o.k]=matN(o.k)-n;S.sh+=o.p*n;note=`${o.n} ${n}개를 ${o.p*n}조개에 팔았다.`}else{S.sh+=o.p;S.eq[o.T]=S.eq[o.T].filter(x=>x!=o.k);delete S.enh[(o.T=='wep'?'w_':'a_')+o.k];note=`${o.n}${j(o.n,'을','를')} ${o.p}조개에 팔았다.`}snd('buy');hud();draw()};
  shopSide(R,{shut,note,empty:sell?'재료와 쓰지 않는 장비를 팔 수 있다.':'',ic:cur&&icoOf(cur.T,cur.k,40),name:cur&&cur.n,
   lines:cur?(sell?[cur.T=='mat'?`재료 · 가진 수 ${cur.c}`:gDesc(cur.T,cur.k),cur.T=='mat'?`1개에 ${cur.p}조개 (부탁에 쓸 재료는 남겨 두자)`:`팔면 ${cur.p}조개`]:[gDesc(cur.T,cur.k),cur.T=='item'?`가진 수 ${cur.c}`:`${GRN[gGr(cur.T,cur.k)]} · Lv${cur.lv}부터${cur.own?' · 가지고 있다':''}`,`값 ${cur.p}조개`]):[],
   btns:!cur?[]:sell?(cur.T=='mat'?[['1개 팔기',()=>sellN(1)],['모두 팔기',()=>sellN(cur.c)]]:[['팔기',()=>sellN(1)]]):cur.T=='item'?[['1개',()=>buy(1),S.sh<cur.p],['5개',()=>buy(5),S.sh<cur.p*5],['10개',()=>buy(10),S.sh<cur.p*10]]:[['사기',()=>buy(1),cur.own||S.sh<cur.p]]})};draw()})}
{const s0=shop34;shop34=function(id){return V34.shop&&V34.shop[id]?shopWin(id):s0(id)}}

/* ----- 대장간: 만들기와 강화 ----- */
function forgeWin(){eqSync();dlgOff();return new Promise(res=>{let tab='make',sel=0,note='무쇠: 재료만 가져오면 뭐든 두드려 주지.';const shut=()=>{winShut();save();hud();res()},h=S.hero;
 const RC=()=>(V34.craft||[]).filter(r=>GT[r.out[0]]&&GT[r.out[0]][r.out[1]]),has=r=>r.out[0]!='item'&&gOwn(r.out[0],r.out[1]),can=r=>h.lv>=(r.lv||1)&&S.sh>=(r.sh||0)&&Object.keys(r.need).every(k=>matN(k)>=r.need[k])&&!has(r);
 const EN=()=>[['wep',h.wep,'w_'],['arm',h.arm,'a_']].filter(x=>x[1]!='none'),cost=(t,k,p)=>{const e=enhN(p+k);return{sh:120*(e+1)*gGr(t,k),ore:e+1,e}};
 const draw=()=>{const mk=tab=='make',list=mk?RC():EN();sel=Math.min(sel,Math.max(0,list.length-1));const cur=list[sel],{gr,R}=shopFrame('대장간',shut,[['make','만들기'],['enh','강화']],tab,k=>{tab=k;sel=0;note='';draw()});
  list.forEach((e,i)=>mk?shopSlot(gr,icoOf(e.out[0],e.out[1]),has(e)?'보유':can(e)?'가능':'',null,i==sel,!can(e),GT[e.out[0]][e.out[1]].n,()=>{sel=i;note='';draw()}):shopSlot(gr,icoOf(e[0],e[1]),'+'+enhN(e[2]+e[1]),null,i==sel,false,gName(e[0],e[1]),()=>{sel=i;note='';draw()}));
  if(!list.length)gr.append(mkEl('p',mk?'만들 수 있는 것이 없다.':'강화할 장비를 들고 있지 않다.','note'));
  if(mk)shopSide(R,{shut,note,ic:cur&&icoOf(cur.out[0],cur.out[1],40),name:cur&&GT[cur.out[0]][cur.out[1]].n,lines:cur?[gDesc(cur.out[0],cur.out[1])+(h.lv<(cur.lv||1)?` · Lv${cur.lv}부터`:''),'재료: '+needTxt(cur.need),`조개 ${cur.sh||0}`+(has(cur)?' · 가지고 있다':'')]:[],
   btns:cur?[['만들기',()=>{const r=cur;for(const k in r.need)S.mat[k]=matN(k)-r.need[k];S.sh-=r.sh||0;const t=gearGet(r.out[0],r.out[1]);if(r.out[0]!='item')gearAuto(r.out[0],r.out[1]);snd('level');note=`무쇠: 좋아, 다 됐다! ${t}${j(t,'을','를')} 얻었다.`;hud();draw()},!can(cur)]]:[]});
  else{const q=cur&&cost(...cur);shopSide(R,{shut,note,empty:'강화할 장비를 들고 있지 않다.',ic:cur&&icoOf(cur[0],cur[1],40),name:cur&&gName(cur[0],cur[1]),lines:cur?[gDesc(cur[0],cur[1])+' · 강화하면 2씩 오른다 (최대 +'+ENHMAX+')',q.e>=ENHMAX?'더 강화할 수 없다':`조개 ${q.sh} · 단단한 광석 ${matN('ore')}/${q.ore}`,'단단한 광석은 붉은 산과 굴의 바위에서 캔다.']:[],
   btns:cur?[['강화',()=>{const[t,k,p]=cur;S.sh-=q.sh;S.mat.ore=matN('ore')-q.ore;S.enh[p+k]=q.e+1;snd('level');note=`무쇠: 쾅, 쾅! …됐다. ${gName(t,k)}${j(GT[t][k].n,'이','가')} 되었다.`;hud();draw()},q.e>=ENHMAX||S.sh<q.sh||matN('ore')<q.ore]]:[]})}};draw()})}
if(W34.npc.smith)W34.npc.smith.f=forgeWin;

/* ----- 펫 보관소: 왼쪽은 데리고 있는 펫, 오른쪽은 맡긴 펫. 누르면 옮긴다 ----- */
boxWin=function(who='조련사'){dlgOff();return new Promise(res=>{let note=`${who}: 맡길 아이와 데려갈 아이를 눌러 줘. 맡긴 펫은 어느 보관소에서나 찾을 수 있어.`;const shut=()=>{winShut();save();hud();res()};
 const row=(p,f,dis)=>{const b=mkEl('button',null,'rowp'),t=mkEl('span');b.style.cssText='display:grid;grid-template-columns:44px 1fr;gap:8px;align-items:center;width:100%;text-align:left;margin-bottom:5px;min-height:52px;padding:3px 8px';t.style.lineHeight='1.3';
  t.append(mkEl('b',`${nm(p)} Lv${p.lv}`),mkEl('br'),document.createTextNode(`${eaTxt(eaOf(p.id))} · ${RARN[rar(p.id)]||''} · 자질 ${grade(p)}`));b.append(petMini(p.id,true,40),t);b.disabled=!!dis;b.onclick=f;return b};
 const draw=()=>{const w=winOpen('펫 보관소',1,shut),C=cols('minmax(0,1fr)','minmax(0,1fr)'),col=t=>{const d=mkEl('div',null,'col'),s=mkEl('div');s.style.cssText='max-height:calc(var(--H) - 196px);overflow:auto;touch-action:pan-y';d.append(mkEl('b',t),s);return[d,s]};
  const[A,a]=col(`데리고 있는 펫 ${S.pets.length}/5 · 누르면 맡긴다`),[Bx,b]=col(`맡긴 펫 ${S.box.length}/${BOXMAX} · 누르면 데려간다`);
  S.pets.forEach((p,k)=>a.append(row(p,()=>{if(S.ride&&activePet()==p)S.ride=false;p.hp=st(p).mhp;S.pets.splice(k,1);S.box.push(p);S.act=0;activePet();snd('buy');note=`${nm(p)}${j(nm(p),'을','를')} 맡겼다.`;hud();draw()},S.box.length>=BOXMAX)));if(!S.pets.length)a.append(mkEl('p','데리고 있는 펫이 없다.','note'));
  S.box.slice().sort((x,y)=>y.lv-x.lv).forEach(p=>b.append(row(p,()=>{S.box.splice(S.box.indexOf(p),1);S.pets.push(p);snd('buy');note=`${nm(p)}${j(nm(p),'을','를')} 데려왔다.`;hud();draw()},S.pets.length>=5)));if(!S.box.length)b.append(mkEl('p','맡긴 펫이 없다.','note'));
  C.append(A,Bx);const n=mkEl('p',note,'note');n.setAttribute('role','status');n.style.margin='6px 0';const c=btn('닫기',shut);c.style.width='100%';w.append(C,n,c)};draw()})};

/* ----- 은행 ----- */
bank35=function(){dlgOff();return new Promise(res=>{let note='은행지기 조약돌: 조개를 맡아 드려요. 맡긴 조개는 싸움에서 져도 줄지 않아요.';const shut=()=>{winShut();save();hud();res()};
 const mv=(v,dep)=>{const b=S.fl.bank|0;v=Math.min(v,dep?S.sh:b);if(v<1)return;if(dep){S.sh-=v;S.fl.bank=b+v}else{S.sh+=v;S.fl.bank=b-v}snd('buy');note=dep?`조개 ${v}개를 맡겼다.`:`조개 ${v}개를 찾았다.`;save();hud();draw()};
 const draw=()=>{const w=winOpen('은행',0,shut),b=S.fl.bank|0,dl=mkEl('dl',null,'kv');dl.style.cssText='grid-template-columns:auto 1fr;font-size:17px;margin:4px 0 10px';dl.append(mkEl('dt','가진 조개'),mkEl('dd',S.sh.toLocaleString('en-US')+'개'),mkEl('dt','맡긴 조개'),mkEl('dd',b.toLocaleString('en-US')+'개'));w.append(dl);
  for(const[t,dep,have]of[['맡기기',1,S.sh],['찾기',0,b]]){const r=mkEl('div',null,'acts');r.style.cssText='margin:0 0 8px;align-items:center';const l=mkEl('b',t);l.style.cssText='flex:none;min-width:52px';r.append(l);for(const v of[100,1000,10000])r.append(btn(v.toLocaleString('en-US'),()=>mv(v,dep),have<v));r.append(btn('전부',()=>mv(have,dep),have<1));w.append(r)}
  const n=mkEl('p',note,'note');n.setAttribute('role','status');n.style.margin='4px 0 8px';const c=btn('닫기',shut);c.style.width='100%';w.append(n,c)};draw()})};

/* ----- 펫 기술 고르기 -----
 펫이 아는 기술(종의 기술 넷 + 기술서 한 칸) 가운데 싸움에 쓸 것을 4개까지 고른다. 끈 기술의 이름을 p.so 에 적는다.
 고르는 곳: 「동료」 창 → 「기술」 → 기술을 누른다. 아는 기술이 4개를 넘는데 고른 적이 없으면 먼저 배운 것부터 끈다 */
const SKMAX=4;
function skNorm(p){const kn=skills0(p).filter(q=>p.lv>=q[2]).map(q=>q[0]);let so=(Array.isArray(p.so)?p.so:[]).filter(n=>kn.includes(n));for(const n of kn){if(kn.length-so.length<=SKMAX)break;if(!so.includes(n))so.push(n)}if(so.length)p.so=so;else delete p.so;return so}
window.SKSEL=(p,L)=>B&&Array.isArray(p.so)&&p.so.length?L.filter(q=>!p.so.includes(q[0])):L;
// 싸움이 시작될 때 데리고 있는 펫의 고른 기술을 정리한다
{const b0=battle;battle=function(foes,boss,opt={}){try{for(const p of S.pets)skNorm(p)}catch(e){}return b0(foes,boss,opt)}}
// 펫 창의 기술 줄에 쓰기/안 쓰기 표시를 달고 누르면 바뀌게 한다
function skTog(li,p,n,draw){const so=skNorm(p),off=so.includes(n),kn=skills0(p).filter(q=>p.lv>=q[2]).length,t=mkEl('b',off?'안 씀':'쓰는 중');t.style.cssText='display:inline-block;font-weight:400;font-size:12px;line-height:1.3;padding:1px 7px;border-radius:9px;margin-left:8px;vertical-align:middle;background:'+(off?'rgba(0,0,0,.35)':'#3f5a2a')+';color:'+(off?'#c9b99a':'#eaffd0');
 (li.querySelector('span')||li).append(t);li.style.cursor='pointer';if(off)li.style.opacity='.6';li.setAttribute('role','button');li.onclick=()=>{snd('tap');const cur=p.so||[];
  if(off){if(kn-cur.length>=SKMAX)return toast(`싸움에 쓸 기술은 ${SKMAX}개까지다. 먼저 다른 기술을 끄자.`);p.so=cur.filter(x=>x!=n)}else{if(kn-cur.length<=1)return toast('기술을 하나는 남겨 두어야 한다.');p.so=[...cur,n]}if(!p.so.length)delete p.so;save();draw()}}

/* ----- 칭호 -----
 업적을 이루면 그 업적의 이름을 칭호로 달 수 있다 (「이벤트 → 업적」). 달고 있는 동안 나루의 능력치가 조금 오른다 (V35.title). 고른 칭호는 S.fl.ttl */
const TTLN={h:'체력',a:'공격',d:'방어',s:'순발'};
function titleOf(){const k=S.fl&&S.fl.ttl,a=k&&ACH.find(x=>x[0]==k);return a&&achDone(a)?{k,n:a[1],b:(V35.title||{})[k]||{}}:null}
function titleTxt(){const t=titleOf();return t?`[${t.n}] `:''}
const titleBonus=k=>{const b=(V35.title||{})[k]||{};return Object.keys(TTLN).filter(x=>b[x]).map(x=>`${TTLN[x]} +${b[x]}`).join(', ')};
{const s0=st;st=function(u){const s=s0(u);if(u===S.hero&&S.fl&&S.fl.ttl){const t=titleOf();if(t){s.mhp+=t.b.h|0;s.atk+=t.b.a|0;s.def+=t.b.d|0;s.spd+=t.b.s|0}}return s}}
function titleSet(k){if(S.fl.ttl==k)delete S.fl.ttl;else S.fl.ttl=k;const h=S.hero;h.hp=Math.max(1,Math.min(h.hp,st(h).mhp));save();hud()}

/* ----- 고르는 화면을 가운데 창으로 -----
 사람에게 말을 걸었을 때와 메뉴에서 여는 화면의 선택지(둘 이상)를 아래 대화창 대신 화면 가운데 창으로 보여 준다.
 여관, 돌탑, 투기장, 사냥 의뢰, 길잡이, 조련사, 설정, 자동 사냥 설정이 모두 여기에 해당한다. 싸움 중의 명령과 "다음 ▸" 한 줄은 예전 그대로다 */
const BACKRE=/^(뒤로|닫기|나가기|나간다|다음에|아니오|물러난다|그만둔다)$/;
{const c0=choose;choose=function(opts,top){if(B||opts.length<2||(mode!='talk'&&mode!='menu')||!$('win').hidden||opts.some(o=>o&&o.ic))return c0(opts,top);
 return new Promise(res=>{if(skipT){skipT=false;if(skipL)log(skipL);skipL=''}const txt=dlgT||'',m=/^([가-힣 ]{1,10}): ([^]*)$/.exec(txt),lab=o=>typeof o=='string'?o:o.t,bi=opts.findIndex(o=>BACKRE.test(lab(o))),done=i=>{pending=null;winShut();dlgT='';$('dlg').hidden=true;ui();res(i)};
  dlgOff();const short=!m&&txt&&txt.length<=14&&!txt.includes('\n'),w=winOpen(m?m[1]:short?txt:'선택',0,()=>done(opts.x!=null?opts.x:bi>=0?bi:opts.length-1)),body=mkEl('p',m?m[2]:short?'':txt);body.style.cssText='white-space:pre-line;word-break:keep-all;margin:2px 0 10px;padding-right:36px;line-height:1.45;max-height:calc(var(--H)*.34);overflow:auto;font-size:15px';if(body.textContent)w.append(body);
  const g=mkEl('div');g.style.cssText='display:grid;gap:6px;grid-template-columns:'+(opts.length>4||opts.length>3&&$('ui').clientHeight<=360/* 좁은 화면에서 넷째 단추가 잘리던 것 */?'1fr 1fr':'1fr')+';max-height:calc(var(--H)*.5);overflow:auto;padding:2px';
  opts.forEach((o,i)=>{const b=btn(lab(o),()=>{snd('tap');done(i)},!!(o&&o.dis));b.style.cssText='width:100%;min-height:44px;word-break:keep-all';g.append(b)});w.append(g);pending=g;ui()})}}
