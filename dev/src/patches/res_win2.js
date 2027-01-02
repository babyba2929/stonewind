/* ---------- 창: 가방, 상태, 펫, 지도, 목표 (확정 시안 02, 04, 05, 06) ----------
 가로로 넓은 창 하나에 두세 칸으로 나눠 보여 준다. 보여 주는 값은 모두 저장 데이터(S)와 st() 에서 읽고, 누르는 단추는 예전부터 있던 기능에 이어져 있다.
 내구력은 HP 한 가지만 쓴다(기력 없음). */
const mkEl=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
// 창을 열고 제목과 닫기(✕)를 단다. wide: 가로로 넓은 창
function winOpen(title,wide,onClose){const w=$('win');w.hidden=false;w.textContent='';w.scrollTop=0;w.classList.toggle('wide',!!wide);const x=mkEl('button','✕','xbtn');x.setAttribute('aria-label','창 닫기');x.onclick=()=>{snd('tap');onClose()};w.append(x,mkEl('h2',title));return w}
const winShut=()=>{const w=$('win');w.hidden=true;w.classList.remove('wide')};
// HP 막대 한 줄. 색은 전투와 같다: 반보다 많으면 초록, 4분의 1보다 많으면 노랑, 그 아래는 빨강
function hpBar(u,txt=true){const s=st(u),r=Math.max(0,Math.min(1,u.hp/s.mhp)),e=mkEl('div',null,'hpb'+(r>.5?'':r>.25?' mid':' low'));e.style.setProperty('--r',r.toFixed(3));const f=mkEl('i');if(r<=0)f.hidden=true;e.append(f);if(txt)e.append(mkEl('b',`${u.hp} / ${s.mhp}`));e.setAttribute('role','img');e.setAttribute('aria-label',`HP ${u.hp} / ${s.mhp}`);return e}
function gaugeEl(r,txt,hi){const e=mkEl('div',null,'gauge'),i=mkEl('i');r=Math.max(0,Math.min(1,r||0));i.style.width=r*100+'%';if(r<=0)i.hidden=true;if(hi)i.className='hi';e.append(i);if(txt)e.append(mkEl('b',txt));return e}
const cols=(...w)=>{const e=mkEl('div',null,'cols');e.style.gridTemplateColumns=w.join(' ');return e};
const btn=(t,f,dis)=>{const b=mkEl('button',t);b.onclick=f;if(dis)b.disabled=true;return b};
const PIC={herb:'<path d="M16 29V13" stroke="#3b6b22" stroke-width="3"/><path d="M16 17C6 17 4 9 5 5c8 0 12 5 11 12zM16 21c9 0 12-7 11-12-8 0-12 5-11 12z" fill="#7cc04a" stroke="#2c4f18" stroke-width="1.5"/>',
 big:'<path d="M16 30V10" stroke="#3b6b22" stroke-width="3"/><path d="M16 13C9 11 9 4 12 1c6 2 7 8 4 12zM16 20C5 20 3 12 3 8c9 0 14 5 13 12zM16 25c10 0 13-8 12-13-9 0-13 5-12 13z" fill="#57a83c" stroke="#234512" stroke-width="1.5"/><circle cx="23" cy="8" r="3.5" fill="#f2b632" stroke="#7a4a00" stroke-width="1.5"/>',
 tonic:'<path d="M12 4h8v6c5 3 7 7 7 11 0 6-5 8-11 8S5 27 5 21c0-4 2-8 7-11z" fill="#b9824a" stroke="#3a2a1c" stroke-width="1.5"/><path d="M7 19h18c1 6-3 8-9 8s-10-2-9-8z" fill="#4aa3d8"/>',
 feather:'<path d="M5 28C9 12 17 4 28 3c0 11-7 20-19 21z" fill="#f4f1e6" stroke="#5b554b" stroke-width="1.5"/><path d="M5 28 22 9" stroke="#c2452d" stroke-width="2"/>',
 acc:'<path d="M6 5c0 12 4 17 10 17S26 17 26 5" fill="none" stroke="#6b3f1a" stroke-width="2.5"/><path d="M16 20l5 5-5 6-5-6z" fill="#4fb6a8" stroke="#1c3a36" stroke-width="1.5"/><circle cx="9" cy="15" r="2" fill="#e9a02f"/><circle cx="23" cy="15" r="2" fill="#e9a02f"/>',wep:ICON.atk,arm:'<path d="M9 4l7 4 7-4 6 6-4 5v13H7V15l-4-5z" fill="#c98a3c" stroke="#3a2a1c" stroke-width="1.5"/><path d="M11 15h3M18 20h3M12 24h3" stroke="#6b3f1a" stroke-width="2.5"/>',
 fern:'<path d="M16 30V16" stroke="#3b6b22" stroke-width="2.5"/><path d="M16 20C8 20 6 13 7 9c6 1 10 5 9 11zM16 17c7 0 10-6 9-10-6 1-10 4-9 10z" fill="#8fd05a" stroke="#2c4f18" stroke-width="1.5"/><circle cx="12" cy="6" r="3" fill="#ff8cc6" stroke="#8a2f5f" stroke-width="1.2"/><circle cx="21" cy="4.5" r="2.5" fill="#ff8cc6" stroke="#8a2f5f" stroke-width="1.2"/>'};
// 나루의 모습을 그림판에 그린다 (상태창과 가방 왼쪽)
function heroPic(cw=100){const pc=mkEl('canvas',null,'pt');pc.width=152;pc.height=176;pc.style.width=cw+'px';pc.style.height=Math.round(cw*176/152)+'px';const x=pc.getContext('2d');x.scale(4,4);person(x,19,42,0,0,PAL,false,1.05);pc.setAttribute('role','img');pc.setAttribute('aria-label','나루의 모습');return pc}
function petPic(id,cw=88){const pc=mkEl('canvas',null,'pt');pc.width=pc.height=152;pc.style.width=pc.style.height=cw+'px';const x=pc.getContext('2d');x.scale(2,2);mon(x,id,38,66,1.25/Math.max(1,SP[id].z),1,0,false,true);pc.setAttribute('role','img');pc.setAttribute('aria-label',SP[id].n+'의 모습');return pc}

/* ----- 가방 (시안 04): 왼쪽에 나루와 장비 칸, 오른쪽에 탭(가방, 장비, 재료)과 물건 칸, 아래에 고른 물건의 설명과 단추 ----- */
const BAGT=[['bag','가방'],['equip','장비'],['mat','재료']];
// 재료 탭에 보일 것: 향긋풀과 짐승에게서 나온 재료(MAT, 가진 것만)
const matList=()=>[...(S.fern>0?[{k:'fern',t:'mat',ic:'item_fern',svg:PIC.fern,n:'향긋풀',c:S.fern,d:'초원과 밀림의 반짝이는 풀에서 캔다.'}]:[]),...Object.keys(MAT).filter(k=>matN(k)>0||matWant().includes(k)).map(k=>({k:'m_'+k,t:'mat',ic:'mat_'+k,svg:ICON.item,n:MAT[k].n,c:matN(k),d:'짐승을 물리치면 가끔 나온다. 마을 사람이 찾으면 가져다준다.'}))];
function bagList(tab){const h=S.hero;
 if(tab=='bag')return Object.keys(ITEM).map(k=>({k,t:'item',ic:'item_'+k,svg:PIC[k],n:ITEM[k].n,c:S.inv[k]||0,d:ITEM[k].d,off:ITEM[k].off}));
 if(tab=='mat')return matList();
 return[{k:'wep',t:'wep',ic:UISK['wep_'+h.wep]?'wep_'+h.wep:'item_weapon',svg:PIC.wep,n:WEP[h.wep].n,d:`들고 있는 무기 · 공격 +${WEP[h.wep].v}`,on:1,sl:'무기'},
  {k:'arm',t:'arm',ic:UISK['arm_'+h.arm]?'arm_'+h.arm:'item_armor',svg:PIC.arm,n:ARM[h.arm].n,d:`입고 있는 옷 · 방어 +${ARM[h.arm].v}`,on:1,sl:'옷'},
  ...S.accs.map(k=>({k:'acc_'+k,t:'acc',a:k,ic:UISK['acc_'+k]?'acc_'+k:'item_acc',svg:PIC.acc,n:ACC[k].n,d:'장신구 · '+ACC[k].d,on:h.acc==k}))]}
function bagWin(){return new Promise(res=>{let tab='bag',sel=null,note='',drop=false;const shut=()=>{winShut();save();res()};
 const slot=(e,lab)=>{const b=mkEl('button',null,'slot'+(e&&sel==e.k?' on':'')+(e&&e.c===0?' off':''));if(e){b.append(uiIco(e.ic,e.svg,36));if(e.c!=null)b.append(mkEl('u','×'+e.c));b.setAttribute('aria-label',e.n+(e.c!=null?` ${e.c}개`:'')+(e.on&&e.t=='acc'?' (걸고 있음)':''))}else b.setAttribute('aria-label',(lab||'')+' 칸 비어 있음');if(lab)b.append(mkEl('small',lab));return b};
 const draw=()=>{const h=S.hero,w=winOpen('가방',1,shut),C=cols('minmax(128px,168px)','1fr'),L=mkEl('div',null,'col'),R=mkEl('div',null,'col'),list=bagList(tab);if(!list.some(e=>e.k==sel))sel=list[0]?list[0].k:null;const cur=list.find(e=>e.k==sel),eq=bagList('equip');
  // 왼쪽: 나루와 지금 쓰는 장비 (칸을 누르면 장비 탭에서 그 물건을 고른다)
  const er=mkEl('div');er.style.cssText='display:flex;gap:6px;justify-content:center;margin-top:14px';L.style.justifyItems='center';
  for(const[lab,e]of[['무기',eq[0]],['옷',eq[1]],['장신구',eq.find(x=>x.t=='acc'&&x.on)]]){const b=slot(e&&{...e,c:null},lab);b.classList.remove('on');b.onclick=()=>{tab='equip';if(e)sel=e.k;drop=false;draw()};er.append(b)}L.append(heroPic(92),er);
  // 오른쪽: 탭, 물건 칸, 고른 물건
  const tb=mkEl('div',null,'tabs');tb.setAttribute('role','tablist');for(const[k,t]of BAGT){const b=btn(t,()=>{tab=k;sel=null;drop=false;note='';draw()});b.setAttribute('role','tab');b.setAttribute('aria-selected',k==tab);if(k==tab)b.className='on';tb.append(b)}
  const gr=mkEl('div',null,'grid');for(const e of list){const b=slot(e);b.onclick=()=>{sel=e.k;drop=false;note='';draw()};gr.append(b)}if(!list.length)gr.append(mkEl('p','아직 아무것도 없다.','note'));
  const dt=mkEl('div',null,'boxd det'),ac=mkEl('div',null,'acts');ac.style.marginTop='0';
  if(cur){const t=mkEl('div');t.append(mkEl('b',cur.n+(cur.c!=null?` ×${cur.c}`:'')+(cur.t=='acc'&&cur.on?' (걸고 있음)':'')),mkEl('span',drop?`${cur.n} 하나를 버릴까? 버린 물건은 되찾을 수 없다.`:cur.d));dt.append(uiIco(cur.ic,cur.svg,40),t);
   if(drop)ac.append(btn('그만둔다',()=>{drop=false;draw()}),btn('버린다',()=>{S.inv[cur.k]=Math.max(0,(S.inv[cur.k]||0)-1);drop=false;note=`${cur.n} 하나를 버렸다.`;snd('tap');save();draw()}));
   else if(cur.t=='item'){const u=btn('쓰기',()=>who(cur.k),!cur.c||cur.off);u.setAttribute('aria-label',cur.n+' 쓰기');ac.append(u,btn('버리기',()=>{drop=true;draw()},!cur.c))}
   else if(cur.t=='acc'){const b=btn(cur.on?'빼기':'걸기',()=>{h.acc=cur.on?null:cur.a;h.hp=Math.min(h.hp,st(h).mhp);snd('buy');hud();note=`${cur.n}${j(cur.n,'을','를')} ${cur.on?'뺐다':'걸었다'}.`;draw()});b.setAttribute('aria-label',cur.n+(cur.on?' 빼기':' 걸기'));ac.append(b)}}
  else dt.append(mkEl('span'),mkEl('span','이 탭에는 아직 아무것도 없다.'));
  if(note){const p=mkEl('p',note,'note');p.setAttribute('role','status');p.style.margin='0';R.append(tb,gr,dt,p)}else R.append(tb,gr,dt);
  const ft=mkEl('div');ft.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap';const sh=mkEl('span',`조개 ${S.sh.toLocaleString('en-US')}개`,'chip');sh.style.cssText='display:inline-flex;align-items:center;flex:none';ac.style.flex='1';ac.append(btn('닫기',shut));ft.append(sh,ac);R.append(ft);C.append(L,R);w.append(C)};
 // 쓰기: 누구에게 쓸지 고른다 (예전과 같은 규칙. 깨움 깃털은 쓰러진 동료에게만)
 const who=k=>{const tg=k=='feather'?S.pets.filter(p=>p.hp<=0):[S.hero,...S.pets.filter(p=>p.hp>0)],full=u=>k!='feather'&&u.hp>=st(u).mhp;if(!tg.length){note='지금은 쓰러진 동료가 없다.';return draw()}
  const w=winOpen(`${ITEM[k].n}, 누구에게 쓸까?`,0,()=>draw());for(const u of tg){const b=mkEl('button',null,'rowp'),t=mkEl('span',`${nm(u)} Lv${u.lv}`);b.style.cssText='display:grid;grid-template-columns:1fr 1.2fr;gap:8px;align-items:center;width:100%;margin-bottom:6px;text-align:left';b.append(t,hpBar(u));b.setAttribute('aria-label',`${nm(u)} Lv${u.lv} HP ${u.hp}/${st(u).mhp}`);b.disabled=full(u);b.onclick=()=>{note=useItem(k,u);hud();save();draw()};w.append(b)}
  const c=btn('뒤로',()=>draw());c.style.width='100%';w.append(c)};
 draw()})}

/* ----- 상태 (시안 05): 나루만 보여 준다. 왼쪽에 모습, 이름, 레벨, HP, 경험치. 오른쪽에 성장 점수와 능력치, 장비, 기술 ----- */
function openWin(){if(mode!='map'||mv||pending)return;mode='menu';path=[];dest=null;ui();const shut=()=>{winShut();save();mode='map';idle()};
 const draw=()=>{const h=S.hero,s=st(h),m=S.ride&&activePet(),w=winOpen('상태',1,shut),C=cols('minmax(130px,170px)','minmax(170px,1fr)','minmax(190px,1.15fr)'),L=mkEl('div',null,'col'),M=mkEl('div',null,'col'),R=mkEl('div',null,'col');L.style.justifyItems='center';
  const nc=mkEl('div','나루 · Lv '+h.lv,'nmchip'+(h.hp<s.mhp*.35?' low':'')),hb=hpBar(h),xb=gaugeEl(h.xp/need(h.lv),`경험치 ${h.xp} / ${need(h.lv)}`);hb.style.width=xb.style.width='100%';xb.style.height='14px';xb.setAttribute('role','img');xb.setAttribute('aria-label',`경험치 ${h.xp}, 다음 레벨까지 ${need(h.lv)-h.xp}`);L.append(heroPic(88),nc,hb,xb);
  // 성장 점수: + 를 누르면 바로 오른다 (체력은 HP +5, 나머지는 +1)
  const bx=mkEl('div',null,'boxd'),hd=mkEl('p',h.pts?`남은 성장 점수 ${h.pts}점. + 를 눌러 올리자.`:'레벨이 오르면 성장 점수 3점을 얻는다.'),g=mkEl('div');hd.style.margin='0 0 6px';g.style.cssText='display:grid;gap:5px';
  [['체력',s.mhp],['공격력',s.atk],['방어력',s.def],['순발력',s.spd]].forEach(([n,v],i)=>{const r=mkEl('div',null,'stat'),b=mkEl('button','+','rbtn');b.disabled=!h.pts;b.setAttribute('aria-label',n+' 올리기');b.onclick=()=>{h.a[i]++;h.pts--;if(i==0)h.hp+=5;snd('tap');hud();draw()};r.append(mkEl('span',n,'lbl'),mkEl('b',v+(h.a[i]?` (+${h.a[i]})`:'')),b);g.append(r)});bx.append(hd,g);
  const kv=mkEl('dl',null,'kv');for(const[a,b]of[['무기',WEP[h.wep].n],['갑옷',ARM[h.arm].n],['장신구',ACC[h.acc]?.n||'없음'],['탄 짐승',m?nm(m):'없음'],['기운',s.el||'없음']])kv.append(mkEl('dt',a),mkEl('dd',b));
  const sk=mkEl('ul',null,'sks one');for(const k of HSK){const on=h.lv>=k.lv,li=mkEl('li',null,on?'':'no');li.append(mkEl('span',on?k.n:`Lv${k.lv}에 새 기술`),mkEl('small',on?(k.heal?'HP를 회복한다':k.all?'적 모두를 공격한다':'한 마리를 세게 공격한다'):'레벨이 오르면 배운다'));sk.append(li)}
  const cl=btn('닫기',shut);cl.style.width='100%';L.append(cl);M.append(bx);R.append(kv,sk);C.append(L,M,R);w.append(C)};draw()}

/* ----- 펫 (시안 06): 왼쪽에 데리고 있는 펫 목록, 가운데에 고른 펫, 오른쪽에 능력과 기술, 아래에 동행, 탑승, 이름 변경, 놓아주기 -----
 앞장선 펫(S.act) 하나가 따라다니는 펫이자 탈 수 있는 펫이고 싸움에 먼저 나서는 펫이다. 같은 펫을 따로 두 번 두지 않는다. */
function petWin(i0){return new Promise(res=>{let i=Math.max(0,Math.min(S.pets.length-1,i0|0)),view='stat',ask=false,ren=false;const fin=a=>{winShut();save();res(a?{a,i}:null)};
 const draw=()=>{if(!S.pets.length)return fin();i=Math.min(i,S.pets.length-1);const p=S.pets[i],s=st(p),sp=SP[p.id],w=winOpen('펫',1,()=>fin()),C=cols('minmax(140px,180px)','minmax(140px,180px)','1fr'),L=mkEl('div',null,'plist'),M=mkEl('div',null,'col'),R=mkEl('div',null,'col');M.style.justifyItems='center';
  S.pets.forEach((q,k)=>{const b=mkEl('button',null,'rowp'+(k==i?' on':'')),c=mkEl('canvas'),x=c.getContext('2d');c.width=c.height=80;x.scale(2,2);mon(x,q.id,20,35,.66/Math.max(1,SP[q.id].z),1,0,false,true);b.append(c,mkEl('span',`${k==S.act?'★ ':''}${nm(q)} Lv${q.lv}`),hpBar(q,false));b.setAttribute('aria-label',`${nm(q)} Lv${q.lv} HP ${q.hp}/${st(q).mhp}${k==S.act?' 앞장선 펫':''}`);if(k==i)b.setAttribute('aria-current','true');b.onclick=()=>{i=k;ask=ren=false;draw()};L.append(b)});
  const gr=grade(p),av=Math.round((p.g.reduce((a,b)=>a+b)/4-1.015)*100),top=mkEl('div'),gb=mkEl('b',gr,'grade g'+gr),hb=hpBar(p),xb=gaugeEl(p.xp/need(p.lv),`경험치 ${p.xp} / ${need(p.lv)}`);top.style.cssText='display:flex;gap:8px;align-items:center;justify-content:center';gb.setAttribute('aria-label','자질 '+gr);
  top.append(petPic(p.id,84),gb);hb.style.width=xb.style.width='100%';xb.style.height='14px';M.append(top,mkEl('div',`${i==S.act?'★ ':''}${nm(p)} · Lv ${p.lv}`,'nmchip'+(p.hp<s.mhp*.35?' low':'')),hb,xb);
  if(view=='stat'){const kv=mkEl('dl',null,'kv'),bt=EL[sp.el].beats,wk=Object.keys(EL).find(k=>EL[k].beats==sp.el),ed=mkEl('dd');kv.style.gridTemplateColumns='auto 1fr auto 1fr';ed.style.cssText='display:flex;gap:5px;align-items:center';if(UISK[UIEL[sp.el]])ed.append(uiIco(UIEL[sp.el],'',20));ed.append(sp.el);
   kv.append(mkEl('dt','종류'),mkEl('dd',sp.n),mkEl('dt','기운'),ed);for(const[a,b]of[['공격력',s.atk],['방어력',s.def],['순발력',s.spd],['탑승',!canRide(p.id)?'못 탐':p.lv>=5?'탈 수 있음':'Lv5부터']])kv.append(mkEl('dt',a),mkEl('dd',b));
   const qb=mkEl('div',null,'q');['체력','힘','맷집','빠르기'].forEach((n,k)=>{const v=p.g[k],ge=gaugeEl((v-.85)/.33,'',v>=1.1);ge.firstChild.style.minWidth='6px';qb.append(mkEl('span',n),ge,mkEl('span','×'+v.toFixed(2)))});
   R.append(kv,mkEl('p',`${sp.el}의 기운: ${bt}에 강하고 ${wk}에 약하다.`,'note'),qb,mkEl('p',{S:'으뜸 자질! 아주 드물다.',A:'좋은 자질이다.',B:'보통 자질이다.',C:'조금 느리게 자란다.'}[gr]+` 같은 종의 ${Math.abs(av)<1?'평균과 비슷하다.':`평균보다 ${Math.abs(av)}% ${av>0?'높다':'낮다'}.`}`,'note'));for(const e of R.querySelectorAll('.note'))e.style.margin='0'}
  else{const sl=mkEl('ul',null,'sks');for(const[n,k,l]of skills(p)){const on=p.lv>=l,li=mkEl('li',null,on?'':'no');li.append(mkEl('span',on?n:`Lv${l}에 새 기술`),mkEl('small',on?KIND[k].d:'레벨이 오르면 배운다'));sl.append(li)}R.append(sl,mkEl('p','기술은 싸울 때 「기술」에서 고른다.','note'))}
  const ac=mkEl('div',null,'acts');
  if(ren){const inp=mkEl('input'),ok=()=>{const v=inp.value.trim().slice(0,8);if(v)p.name=v;else delete p.name;ren=false;save();hud();draw()};inp.id='petname';inp.maxLength=8;inp.value=p.name||'';inp.placeholder='새 이름 (8자까지, 비우면 원래 이름)';inp.setAttribute('aria-label','펫 이름');inp.style.flex='2 1 160px';inp.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')ok()};ac.append(inp,btn('확인',ok),btn('그만둔다',()=>{ren=false;draw()}))}
  else if(ask){const t=mkEl('span',`${nm(p)}${j(nm(p),'을','를')} 숲으로 돌려보낼까?`);t.style.cssText='flex:2 1 160px;align-self:center';ac.append(t,btn('아니오',()=>{ask=false;draw()}),btn('놓아준다',()=>{S.pets.splice(i,1);S.act=0;activePet();ask=false;i=0;hud();draw()}))}
  else{const lead=i==S.act,riding=S.ride&&lead,can=canRide(p.id)&&p.lv>=5&&p.hp>0,b0=btn(lead?'동행 중':'동행',()=>{S.act=i;hud();draw()},p.hp<=0||lead),b1=btn(riding?'내리기':'탑승',()=>{if(S.ride&&!lead)S.ride=false;S.act=i;fin('ride')},!riding&&!can);b0.setAttribute('aria-label',lead?'앞장선 펫':'앞장세우기');
   ac.append(b0,b1,btn(view=='stat'?'기술':'능력',()=>{view=view=='stat'?'skill':'stat';draw()}),btn('이름 변경',()=>{ren=true;draw()}),btn('놓아주기',()=>{ask=true;draw()}));if(UI.dev)ac.append(btn('그림 바꾸기',()=>fin('art')));ac.append(btn('닫기',()=>fin()))}
  C.append(L,M,R);w.append(C,ac);if(ren)$('petname').focus({preventScroll:true})};draw()})}
async function petMenu(){if(!S.pets.length){await msg('아직 동료가 없다.',800);return}let i=S.act;
 for(;;){const r=await petWin(i);if(!r)return;i=r.i;if(r.a=='ride'){await rideToggle();return}if(r.a=='art'){await artWin(S.pets[i].id);hud();if(!S.pets.length)return}}}

/* ----- 지도 (시안 02): 이 지역 지도와 세계 지도. 세계 지도는 지역 자료(MAPS)의 이름, 나가는 길, 갈 수 있는지를 읽어 그린다 ----- */
const WAY=[['village','쉬고 물건을 살 수 있다'],['grass','짐승 Lv1~3'],['jungle','짐승 Lv1, Lv3~8'],['cave','짐승 Lv1, Lv7~13']];
const tileCol=(M,t,i,y)=>t==1?(M.cave?'#3a3330':'#2f5a2c'):t==3?(M.cave?'#e2521c':'#3f9ad6'):t==4?M.pc:t>=5?'#a8743c':gsel(M,i,y)?M.gr2:M.gr;
function areaMap(c){const M=MAPS[S.map],mw=M.m[0].length,mh=M.m.length,z=Math.floor(560/mw),x=c.getContext('2d');c.width=mw*z;c.height=mh*z;c.setAttribute('role','img');c.setAttribute('aria-label',`${M.n} 지도. 지금 동 ${S.x} 남 ${S.y}`);
 for(let y=0;y<mh;y++)for(let i=0;i<mw;i++){x.fillStyle=tileCol(M,M.m[y][i],i,y);x.fillRect(i*z,y*z,z,z)}
 const mark=(a,b,col,t,dn)=>{const X=(a+.5)*z,Y=(b+.5)*z;x.fillStyle=col;x.strokeStyle='#24160d';x.lineWidth=2;x.beginPath();x.arc(X,Y,z*.42,0,7);x.fill();x.stroke();if(t){x.font='22px '+FONT;x.textAlign='center';const q=x.measureText(t).width/2+3,U=Math.max(q,Math.min(c.width-q,X)),V=Y<34||(dn&&Y<c.height-40)?Y+z*.5+22:Y-z*.55;x.lineWidth=5;x.strokeStyle='rgba(30,16,8,.9)';x.strokeText(t,U,V);x.fillStyle='#fff';x.fillText(t,U,V)}};
 for(const e of M.exits)mark(e.x,e.y,'#6fe6ff',MAPS[e.to].n,1);for(const n of M.npcs)if(!(n.hide&&n.hide()))mark(n.x,n.y,'#ffe066',n.n);spots(S.map).forEach((q,i)=>{if(grown(S.map,i))mark(q[0],q[1],'#ff9ed2','')});mark(S.x,S.y,'#e2452c','나')}
// 지역이 놓일 자리: 마을에서 시작해 나가는 길이 지도의 어느 변에 있는지(서, 동, 북, 남)를 따라 한 칸씩 놓는다. 열쇠가 되는 진행(need)을 못 채웠으면 잠긴 지역
function worldPlan(){const pos={village:[0,0]},open={village:1},q=['village'];while(q.length){const k=q.shift(),M=MAPS[k],mw=M.m[0].length,mh=M.m.length;for(const e of M.exits){const d=e.x<=0?[-1,0]:e.x>=mw-1?[1,0]:e.y<=0?[0,-1]:e.y>=mh-1?[0,1]:[1,0];
   if(open[k]&&!(e.need&&S.q<e.need))open[e.to]=1;if(pos[e.to])continue;let p=[pos[k][0]+d[0],pos[k][1]+d[1]];while(Object.values(pos).some(o=>o[0]==p[0]&&o[1]==p[1]))p=[p[0]+d[0],p[1]+d[1]];pos[e.to]=p;q.push(e.to)}}
 for(let ch=1;ch;){ch=0;for(const k in pos)if(open[k])for(const e of MAPS[k].exits)if(!open[e.to]&&!(e.need&&S.q<e.need)){open[e.to]=1;ch=1}}return{pos,open}}
function worldMap(c){const{pos,open}=worldPlan(),ks=Object.keys(pos),x=c.getContext('2d'),W0=560,H0=380,cw=176,ch=150,xs=ks.map(k=>pos[k][0]),ys=ks.map(k=>pos[k][1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),
  sc=Math.min(1,(W0-20)/((x1-x0+1)*cw),(H0-20)/((y1-y0+1)*ch)),at=k=>[W0/2+(pos[k][0]-(x0+x1)/2)*cw*sc,H0/2+(pos[k][1]-(y0+y1)/2)*ch*sc-8];c.width=W0;c.height=H0;
 const bg=x.createLinearGradient(0,0,0,H0);bg.addColorStop(0,'#3b6f86');bg.addColorStop(1,'#2a5167');x.fillStyle=bg;x.fillRect(0,0,W0,H0);
 // 땅: 지역들을 감싸는 부드러운 덩어리
 x.fillStyle='#d9c28a';for(const k of ks){const[X,Y]=at(k);x.beginPath();x.ellipse(X,Y+4,cw*sc*.62,ch*sc*.6,0,0,7);x.fill()}x.fillStyle='#8fb85a';for(const k of ks){const[X,Y]=at(k);x.beginPath();x.ellipse(X,Y+4,cw*sc*.54,ch*sc*.5,0,0,7);x.fill()}
 // 길
 x.lineCap='round';for(const k of ks)for(const e of MAPS[k].exits)if(k<e.to||!MAPS[e.to].exits.some(b=>b.to==k)){const[a,b]=at(k),[p,q]=at(e.to);x.strokeStyle='rgba(60,36,18,.85)';x.lineWidth=9*sc;x.setLineDash([]);x.beginPath();x.moveTo(a,b);x.lineTo(p,q);x.stroke();x.strokeStyle=open[k]&&open[e.to]?'#f2dfae':'#8a7a5e';x.lineWidth=5*sc;x.setLineDash([2,10*sc]);x.beginPath();x.moveTo(a,b);x.lineTo(p,q);x.stroke()}x.setLineDash([]);
 for(const k of ks){const M=MAPS[k],mw=M.m[0].length,mh=M.m.length,[X,Y]=at(k),z=Math.min(112*sc/mw,78*sc/mh),w=mw*z,h=mh*z,L=X-w/2,T=Y-h/2,here=k==S.map;
  x.fillStyle='rgba(30,16,8,.9)';x.fillRect(L-4,T-4,w+8,h+8);for(let y=0;y<mh;y++)for(let i=0;i<mw;i++){x.fillStyle=tileCol(M,M.m[y][i],i,y);x.fillRect(L+i*z,T+y*z,z+.5,z+.5)}
  if(!open[k]){x.fillStyle='rgba(20,12,8,.72)';x.fillRect(L,T,w,h)}x.strokeStyle=here?'#ffd21f':'#c9a25e';x.lineWidth=here?4:2;x.strokeRect(L-3,T-3,w+6,h+6);
  if(here){const px=L+(S.x+.5)*z,py=T+(S.y+.5)*z;x.fillStyle='#fff';x.beginPath();x.arc(px,py,6,0,7);x.fill();x.fillStyle='#e2452c';x.beginPath();x.arc(px,py,4,0,7);x.fill()}
  x.font=`${Math.round(19*Math.max(.8,sc))}px ${FONT}`;x.textAlign='center';x.lineWidth=5;x.strokeStyle='rgba(30,16,8,.9)';const t=M.n+(open[k]?'':' (잠김)');x.strokeText(t,X,T+h+24);x.fillStyle=here?'#ffe066':open[k]?'#fff':'#c9b89a';x.fillText(t,X,T+h+24)}
 c.setAttribute('role','img');c.setAttribute('aria-label','세계 지도. '+ks.map(k=>MAPS[k].n+(k==S.map?' (지금 있는 곳)':open[k]?'':' (아직 갈 수 없다)')).join(', '));return open}
function mapWin(){return new Promise(res=>{let tab='area';const shut=()=>{winShut();res()};
 const draw=()=>{const M=MAPS[S.map],w=winOpen(tab=='area'?M.n:'세계 지도',1,shut),C=cols('minmax(0,1.25fr)','minmax(0,1fr)'),R=mkEl('div',null,'col'),c=mkEl('canvas',null,'mapc');let open=worldPlan().open;if(tab=='area')areaMap(c);else worldMap(c);c.style.maxHeight='calc(var(--H) - 96px)';c.style.objectFit='contain';
  const tb=mkEl('div',null,'tabs');tb.setAttribute('role','tablist');for(const[k,t]of[['area','이 지역'],['world','세계']]){const b=btn(t,()=>{tab=k;draw()});b.setAttribute('role','tab');b.setAttribute('aria-selected',k==tab);if(k==tab)b.className='on';tb.append(b)}
  const ol=mkEl('ol',null,'way');ol.style.margin='0';WAY.forEach(([k,d])=>{const li=mkEl('li');if(k==S.map)li.setAttribute('aria-current','true');li.append(mkEl('b',MAPS[k].n),mkEl('span',k==S.map?`지금 있는 곳 · 동 ${S.x} 남 ${S.y}`:!open[k]?'아직 갈 수 없다':d));ol.append(li)});
  const a=mkEl('div',null,'acts'),b=btn('',()=>{S.nomap=!S.nomap;miniKey='';draw()});b.textContent=S.nomap?'작은 지도 켜기':'작은 지도 끄기';a.style.marginTop='0';a.append(b,btn('닫기',shut));R.append(tb,ol,mkEl('p','목표: '+goal(),'note'),a);R.querySelector('.note').style.margin='0';C.append(c,R);w.append(C)};draw()})}

/* ----- 목표와 부탁 ----- */
function questWin(){return new Promise(r=>{const shut=()=>{winShut();r()},w=winOpen('목표와 부탁',0,shut),L=sideLines(),row=(a,b)=>{const p=mkEl('p',null,'rowp');p.style.margin='0 0 6px';p.append(mkEl('b',a+' · '),b);p.firstChild.style.fontWeight='400';p.firstChild.style.fontFamily="'Jua',sans-serif";return p};
 w.append(row('목표',goal()));for(const t of L)w.append(row('부탁',t));if(!L.length)w.append(mkEl('p','맡은 부탁이 없다. 마을에서 머리 위에 느낌표가 뜬 사람을 찾아보자.','note'));const c=btn('닫기',shut);c.style.width='100%';w.append(c)})}
