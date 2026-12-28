/* ---------- v3.4 장비와 도구: 등급, 착용 레벨, 가진 장비 목록, 강화, 제작, 상점, 드롭 (2026-12-25) ----------
 장비·도구·재료의 목록과 값은 data/v34_data.js (wep, arm, acc, item, mat, craft, shop, drop). 여기는 그 표를 읽어 돌리는 코드다.
 저장: S.eq.wep / S.eq.arm 가진 무기와 갑옷, S.accs 가진 장신구(예전 그대로), S.enh {w_키|a_키: 강화 단계} */
const GRN=['','일반','고급','희귀','전설'],GRC=['','#d9d2c0','#8fd68a','#7fc4ff','#ffc14d'],ENHMAX=5,GT={wep:WEP,arm:ARM,acc:ACC,item:ITEM};
for(const[T,D]of[[WEP,V34.wep],[ARM,V34.arm],[ACC,V34.acc],[ITEM,V34.item],[MAT,V34.mat]])if(D)for(const k in D)T[k]={...(T[k]||{}),...D[k]};
for(const k in ITEM)if(!PIC[k])PIC[k]=PIC[ITEM[k].pic]||PIC.herb;
Object.assign(HEAL,{elixir:99999});
const enhN=k=>(S.enh&&S.enh[k])|0,wepV=k=>(WEP[k]||WEP.club).v+enhN('w_'+k)*2,armV=k=>(ARM[k]||ARM.none).v+enhN('a_'+k)*2;
const gName=(t,k)=>{const n=GT[t][k].n,e=t=='wep'?enhN('w_'+k):t=='arm'?enhN('a_'+k):0;return n+(e?' +'+e:'')},gLv=(t,k)=>GT[t][k].lv||1,gGr=(t,k)=>GT[t][k].g||1;
const gDesc=(t,k)=>t=='wep'?`공격 +${wepV(k)}`:t=='arm'?`방어 +${armV(k)}`:t=='acc'?ACC[k].d:ITEM[k].d;
const gOwn=(t,k)=>t=='acc'?S.accs.includes(k):t=='item'?false:S.eq[t].includes(k);
function eqSync(){for(const[t,k]of[['wep',S.hero.wep],['arm',S.hero.arm]])if(!S.eq[t].includes(k))S.eq[t].push(k)}
// 장비나 도구를 얻는다. 이미 가진 장비면 조개로 바꿔 준다. 돌려주는 값: 알림 글
function gearGet(t,k,n=1){if(!GT[t]||!GT[t][k])return'';if(t=='item'){S.inv[k]=(S.inv[k]||0)+n;return`${ITEM[k].n} ×${n}`}
 if(gOwn(t,k)){const v=Math.round((GT[t][k].p||200)*.3);S.sh+=v;return`${GT[t][k].n} (이미 있어 조개 ${v}개로 바꿨다)`}
 if(t=='acc')S.accs.push(k);else{eqSync();S.eq[t].push(k)}return`${GT[t][k].n} [${GRN[gGr(t,k)]}]`}
function gearOn(t,k){const h=S.hero;if(h.lv<gLv(t,k))return false;if(t=='acc')h.acc=k;else h[t]=k;h.hp=Math.min(h.hp,st(h).mhp);hud();return true}
// 지금 것보다 좋고 입을 수 있으면 바로 바꿔 든다 (상점, 제작)
function gearAuto(t,k){if(t=='wep'&&WEP[k].v>WEP[S.hero.wep].v)return gearOn(t,k);if(t=='arm'&&ARM[k].v>ARM[S.hero.arm].v)return gearOn(t,k);return false}

/* ----- 도구 쓰기 ----- */
{const u0=useItem;useItem=function(k,u){const I=ITEM[k]||{},s=st(u);
 if(I.cure){snd('heal');S.inv[k]--;if(B){const f=sfx(u);for(const x of['poison','sleep','stun','weak','brk'])delete f[x]}const v=Math.max(0,Math.min(s.mhp-u.hp,I.cure));u.hp+=v;return`${nm(u)}의 몸에서 나쁜 기운이 가셨다. HP가 ${v} 회복되었다.`}
 if(I.bond){if(u.hero)return'나루가 먹을 것은 아니다. 펫에게 주자.';snd('heal');S.inv[k]--;const b=bondAdd(u,I.bond);return`${nm(u)}${j(nm(u),'이','가')} 맛있게 먹었다. 친밀도 +${b} (지금 ${u.bd})`}
 if(I.lure){S.inv[k]--;snd('heal');if(B)B.lure=1;return B?'향긋한 냄새가 퍼진다. 이번 싸움에서는 짐승이 손을 더 잘 따른다.':'향긋한 냄새가 퍼졌지만 둘레에 짐승이 없다.'}
 return u0(k,u)}}
// 싸움에서 고를 수 있는 도구 (먹이처럼 싸움 중에 못 쓰는 것은 뺀다)
pickItem=async function(){const ks=Object.keys(ITEM).filter(k=>S.inv[k]>0&&!ITEM[k].off&&!ITEM[k].nb);if(!ks.length){await msg('쓸 수 있는 아이템이 없다.');return null}
 log('어떤 아이템을 쓸까?\n'+ks.map(k=>`${ITEM[k].n} ×${S.inv[k]} · ${ITEM[k].d}`).join('\n'));
 const i=await choose([...ks.map(k=>`${ITEM[k].n} ×${S.inv[k]}`),'뒤로']);if(i<0||i==ks.length)return null;const k=ks[i];if(ITEM[k].lure)return{it:k,tg:S.hero};
 const tg=k=='feather'?S.pets.filter(p=>p.hp<=0):[S.hero,...S.pets.filter(p=>p.hp>0)];if(!tg.length){await msg('쓸 상대가 없다.');return null}
 log('누구에게 쓸까?');const t=await choose([...tg.map(u=>`${nm(u)} ${u.hp}/${st(u).mhp}`),'뒤로']);if(t<0||t==tg.length)return null;return{it:k,tg:tg[t]}};
// 가방: 가진 것만 보이고, 회복약 → 그 밖의 도구 차례. 재료는 많은 것부터
{const b0=bagList,ORD=['herb','tonic','big','elixir','antidote','feather','lure','meat','honey'];bagList=function(tab){let L=b0(tab);
 if(tab=='bag')L=L.filter(e=>e.c>0||e.k=='herb').sort((a,b)=>(ORD.indexOf(a.k)+99)%99-(ORD.indexOf(b.k)+99)%99);else if(tab=='mat')L=[L[0],...L.slice(1).sort((a,b)=>b.c-a.c)].filter(Boolean);return L}}

/* ----- 장비 창: 가진 장비 보기, 지금 것과 견주기, 바꿔 들기 ----- */
function equipWin(){return new Promise(res=>{let tab='wep',sel=null,note='';eqSync();const shut=()=>{winShut();save();res()},h=S.hero;
 const draw=()=>{const w=winOpen('장비',1,shut),C=mkEl('div');C.style.cssText='display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:10px';
  const tb=mkEl('div',null,'tabs');for(const[k,t]of[['wep','무기'],['arm','갑옷'],['acc','장신구']]){const b=btn(t,()=>{tab=k;sel=null;note='';draw()});if(k==tab)b.className='on';tb.append(b)}
  const cur=tab=='acc'?h.acc:h[tab],own=(tab=='acc'?S.accs:S.eq[tab]).filter(k=>GT[tab][k]).sort((a,b)=>gLv(tab,a)-gLv(tab,b));if(sel==null||!own.includes(sel))sel=own.includes(cur)?cur:own[0];
  const L=mkEl('div',null,'v34list');for(const k of own){const b=mkEl('button');b.append(tagEl(GRN[gGr(tab,k)],GRC[gGr(tab,k)]),' '+gName(tab,k)+(k==cur?' ★':''));if(k==sel)b.className='on';b.onclick=()=>{sel=k;note='';draw()};L.append(b)}
  if(!own.length)L.append(mkEl('p','가진 장신구가 없다. 마을 사람들의 부탁, 상점, 보물상자에서 얻는다.','note'));
  const R=mkEl('div',null,'col');if(sel){const lv=gLv(tab,sel),ok=h.lv>=lv,was=st(h);let now=was;if(ok&&sel!=cur){const keep=tab=='acc'?h.acc:h[tab];if(tab=='acc')h.acc=sel;else h[tab]=sel;now=st(h);if(tab=='acc')h.acc=keep;else h[tab]=keep}
   const t=mkEl('p');t.style.margin='0';t.append(mkEl('b',gName(tab,sel)),` · ${GRN[gGr(tab,sel)]} · Lv${lv}부터`,mkEl('br'),gDesc(tab,sel));R.append(t);
   const cm=mkEl('div',null,'v34cmp');for(const[a,b]of[['HP','mhp'],['공격력','atk'],['방어력','def'],['순발력','spd']]){const d=now[b]-was[b];cm.append(mkEl('span',a),mkEl('span',was[b]+''),mkEl('span','→'),mkEl('span',now[b]+(d?` (${d>0?'+':''}${d})`:''),d>0?'v34up':d<0?'v34dn':''))}R.append(cm);
   const ac=mkEl('div',null,'acts');if(tab=='acc'&&sel==cur)ac.append(btn('빼기',()=>{h.acc=null;h.hp=Math.min(h.hp,st(h).mhp);snd('buy');hud();note='장신구를 뺐다.';draw()}));else ac.append(btn(sel==cur?'쓰는 중':ok?'바꿔 들기':`Lv${lv}부터`,()=>{gearOn(tab,sel);snd('buy');note=`${gName(tab,sel)}${j(GT[tab][sel].n,'으로','로')} 바꿨다.`;draw()},sel==cur||!ok));
   ac.append(btn('닫기',shut));R.append(ac)}else R.append(btn('닫기',shut));
  if(note)R.append(mkEl('p',note,'note'));R.append(mkEl('p','강화와 제작은 돌바람 마을의 대장장이 무쇠에게 맡긴다.','note'));const Lc=mkEl('div',null,'col');Lc.append(tb,L);C.append(Lc,R);w.append(C)};draw()})}

/* ----- 상점 (지역마다 파는 것이 다르다), 팔기 ----- */
async function shop34(id){const P=V34.shop&&V34.shop[id];if(!P)return shop();eqSync();
 for(;;){log(`${P.n}: ${P.hi} (가진 조개 ${S.sh})`);const cats=[['도구','item'],['무기','wep'],['갑옷','arm'],['장신구','acc']].filter(c=>P[c[1]]&&P[c[1]].some(k=>GT[c[1]][k]));const i=await choose([...cats.map(c=>c[0]),'팔기','나가기']);if(i<0||i>cats.length)break;if(i==cats.length){await sell34();continue}
  const T=cats[i][1];for(;;){const list=P[T].filter(k=>GT[T][k]).map(k=>({k,n:GT[T][k].n,p:GT[T][k].p||0,own:T!='item'&&gOwn(T,k),lv:T=='item'?0:gLv(T,k)}));
   log(`가진 조개 ${S.sh}\n`+list.map(o=>`${o.n} ${o.p}조개 · ${gDesc(T,o.k)}${T=='item'?' · 보유 '+(S.inv[o.k]||0):o.own?' · 가지고 있다':` · Lv${o.lv}부터`}`).join('\n'));
   const c=await choose([...list.map(o=>({t:`${o.n} ${o.p}`,dis:S.sh<o.p||o.own})),'뒤로']);if(c<0||c==list.length)break;const o=list[c];snd('buy');S.sh-=o.p;if(T=='item')S.inv[o.k]=(S.inv[o.k]||0)+1;else{gearGet(T,o.k);const on=gearAuto(T,o.k);toast(on?`${o.n}${j(o.n,'을','를')} 바로 들었다.`:S.hero.lv<o.lv?`${o.n}${j(o.n,'은','는')} Lv${o.lv}부터 쓸 수 있다. 메뉴의 「장비」에 넣어 두었다.`:`${o.n}${j(o.n,'을','를')} 샀다. 메뉴의 「장비」에서 바꿔 든다.`)}hud()}}
 save()}
async function sell34(){for(;;){const ms=Object.keys(MAT).filter(k=>matN(k)>0),gs=[...S.eq.wep.filter(k=>k!=S.hero.wep&&k!='club').map(k=>['wep',k]),...S.eq.arm.filter(k=>k!=S.hero.arm&&k!='none').map(k=>['arm',k])];
  if(!ms.length&&!gs.length){await msg('팔 만한 것이 없다.');return}log(`무엇을 팔까? (가진 조개 ${S.sh})\n재료는 가진 만큼 모두 판다. 부탁에 쓸 재료는 남겨 두자.`);
  const o=[...ms.map(k=>({t:`${MAT[k].n} ×${matN(k)} → ${(MAT[k].p||5)*matN(k)}조개`,f:()=>{S.sh+=(MAT[k].p||5)*matN(k);S.mat[k]=0}})),...gs.map(([t,k])=>({t:`${gName(t,k)} → ${Math.round((GT[t][k].p||300)*.4)}조개`,f:()=>{S.sh+=Math.round((GT[t][k].p||300)*.4);S.eq[t]=S.eq[t].filter(x=>x!=k);delete S.enh[(t=='wep'?'w_':'a_')+k]}}))];
  const i=await choose([...o.map(x=>x.t),'뒤로']);if(i<0||i==o.length)return;o[i].f();snd('buy');hud()}}

/* ----- 대장간: 제작과 강화 ----- */
const needTxt=n=>Object.keys(n).map(k=>`${MAT[k]?MAT[k].n:k} ${matN(k)}/${n[k]}`).join(', ');
async function forge34(){eqSync();await talk(['무쇠: 어서 와. 재료만 가져오면 뭐든 두드려 주지.']);
 for(;;){log(`무쇠: 뭘 해 줄까? (가진 조개 ${S.sh})`);const i=await choose(['장비 만들기','지금 든 장비 강화하기','나가기']);if(i!=0&&i!=1)break;
  if(i==0)for(;;){const R=(V34.craft||[]).filter(r=>GT[r.out[0]]&&GT[r.out[0]][r.out[1]]),can=r=>S.hero.lv>=(r.lv||1)&&S.sh>=(r.sh||0)&&Object.keys(r.need).every(k=>matN(k)>=r.need[k])&&!(r.out[0]!='item'&&gOwn(r.out[0],r.out[1]));
    log('만들 수 있는 것\n'+R.map(r=>`${GT[r.out[0]][r.out[1]].n} · ${gDesc(r.out[0],r.out[1])} · ${needTxt(r.need)}, 조개 ${r.sh||0}${S.hero.lv<(r.lv||1)?` · Lv${r.lv}부터`:''}${r.out[0]!='item'&&gOwn(r.out[0],r.out[1])?' · 가지고 있다':''}`).join('\n'));
    const c=await choose([...R.map(r=>({t:GT[r.out[0]][r.out[1]].n,dis:!can(r)})),'뒤로']);if(c<0||c==R.length)break;const r=R[c];for(const k in r.need)S.mat[k]=matN(k)-r.need[k];S.sh-=r.sh||0;const t=gearGet(r.out[0],r.out[1]);if(r.out[0]!='item')gearAuto(r.out[0],r.out[1]);snd('level');await talk([`무쇠: 좋아, 다 됐다!\n${t}${j(t,'을','를')} 얻었다.`]);hud()}
  else for(;;){const h=S.hero,L=[['wep',h.wep,'w_'],['arm',h.arm,'a_']].filter(x=>x[1]!='none'),cost=(t,k,p)=>{const e=enhN(p+k);return{sh:120*(e+1)*gGr(t,k),ore:e+1,e}};
    log('강화하면 무기는 공격, 갑옷은 방어가 2씩 오른다 (최대 +5).\n'+L.map(([t,k,p])=>{const c=cost(t,k,p);return`${gName(t,k)} · ${c.e>=ENHMAX?'더 강화할 수 없다':`조개 ${c.sh}, 단단한 광석 ${matN('ore')}/${c.ore}`}`}).join('\n')+'\n단단한 광석은 붉은 산과 굴의 바위에서 캔다.');
    const c=await choose([...L.map(([t,k,p])=>{const q=cost(t,k,p);return{t:gName(t,k)+' 강화',dis:q.e>=ENHMAX||S.sh<q.sh||matN('ore')<q.ore}}),'뒤로']);if(c<0||c==L.length)break;const[t,k,p]=L[c],q=cost(t,k,p);S.sh-=q.sh;S.mat.ore=matN('ore')-q.ore;S.enh[p+k]=q.e+1;snd('level');await talk([`무쇠: 쾅, 쾅! …됐다.\n${gName(t,k)}${j(GT[t][k].n,'이','가')} 되었다.`]);hud()}}
 save()}

/* ----- 싸움에서 장비가 나온다 (지역 표 V34.drop, 보스는 보스 표) ----- */
function gearDrop(area){const out=[];for(const[t,k,p]of(V34.drop&&V34.drop[area])||[])if(GT[t]&&GT[t][k]&&!gOwn(t,k)&&Math.random()<p)out.push(gearGet(t,k));return out}
