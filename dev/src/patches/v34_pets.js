/* ---------- v3.4 펫: 도감, 친밀도, 진화와 각성, 보관소 (2026-12-25) ----------
 도감은 종 등록부(SP)를 그대로 읽으므로 species.js 에 종을 더하면 저절로 늘어난다. 진화표는 data/v34_data.js 의 evo.
 저장: S.sn 만난 종, S.dex 길들인 종(예전 그대로), 펫마다 bd 친밀도(0~100), aw 각성했는지, S.box 맡긴 펫 */
// 보상 주기 {sh, item:[[키,개수]], mat:[[키,개수]], gear:[[종류,키]]} → 알림 글
function rwd(r){const out=[];if(!r)return'';if(r.sh){S.sh+=r.sh;out.push(`조개 ${r.sh}개`)}for(const[k,n]of r.item||[])if(ITEM[k]){S.inv[k]=(S.inv[k]||0)+n;out.push(`${ITEM[k].n} ×${n}`)}for(const[k,n]of r.mat||[])if(MAT[k]){S.mat[k]=matN(k)+n;out.push(`${MAT[k].n} ×${n}`)}for(const[t,k]of r.gear||[]){const x=gearGet(t,k);if(x)out.push(x)}return out.join(', ')}
const rwdTxt=r=>[r.sh?`조개 ${r.sh}`:'',...(r.item||[]).map(([k,n])=>ITEM[k]?`${ITEM[k].n} ×${n}`:''),...(r.mat||[]).map(([k,n])=>MAT[k]?`${MAT[k].n} ×${n}`:''),...(r.gear||[]).map(([t,k])=>GT[t]&&GT[t][k]?GT[t][k].n:'')].filter(Boolean).join(', ');
function bondAdd(p,n){const o=p.bd||0;p.bd=Math.max(0,Math.min(100,o+n));return p.bd-o}
const dexSt=id=>S.dex[id]?2:S.sn[id]?1:0,dexIds=()=>Object.keys(SP),dexN=()=>dexIds().filter(k=>S.dex[k]).length;
// 그 종이 나오는 지역과 레벨
const spZones=id=>Object.keys(MAPS).filter(k=>MAPS[k].enc&&MAPS[k].enc.t.some(e=>e[0]==id&&e[1]>0)).map(k=>`${MAPS[k].n} Lv${MAPS[k].enc.lv[0]}~${MAPS[k].enc.lv[1]}`);
const GRT=['체력','공격','방어','순발'],spGrow=id=>{const G=SP[id].gr||[1,1,1,1],m=Math.max(...G);return GRT[G.indexOf(m)]+'형 · '+G.map((v,i)=>`${GRT[i]} ${(+v).toFixed(2)}`).join(' ')};

/* ----- 진화 -----
 표 한 줄: {from, to, lv, bond, item:{재료:개수}, ch:줄거리 단계}. to 가 다른 종이면 그 종으로 바뀌고 쌓인 능력치를 종 능력치 비율만큼 옮긴다 (줄어들지는 않는다).
 표에 없는 종은 각성한다 (같은 모습, 능력치 12% 오름): Lv24, 친밀도 60, 대표 속성 결정 3개. 사신수는 Lv38, 신수의 정수 3개. 보스는 못 한다 */
const EVO=(V34.evo||[]).filter(e=>SP[e.from]&&SP[e.to]),EST={땅:'e_earth',물:'e_water',불:'e_fire',바람:'e_wind'};
function evoOf(p){const e=EVO.find(e=>e.from==p.id);if(e)return e;if(p.aw||p.id=='lord')return null;return SACRED.includes(p.id)?{aw:1,lv:38,bond:80,item:{core:3}}:{aw:1,lv:24,bond:60,item:{[EST[SP[p.id].el]]:3}}}
const evoConds=(p,e)=>[[`Lv${e.lv} 이상`,p.lv>=e.lv],[`친밀도 ${e.bond||0} 이상 (지금 ${p.bd||0})`,(p.bd||0)>=(e.bond||0)],...Object.keys(e.item||{}).map(k=>[`${MAT[k]?MAT[k].n:k} ${matN(k)}/${e.item[k]}`,matN(k)>=e.item[k]]),...(e.ch?[[e.chn||'줄거리를 더 진행한다',S.ch>=e.ch]]:[])];
function evoApply(p,e){petFix(p);const a=SP[p.id];if(e.aw){p.v=p.v.map(x=>+(x*1.12).toFixed(3));p.aw=1;p.name='각성 '+SP[p.id].n}
 else{const b=SP[e.to];p.v=p.v.map((x,i)=>+Math.max(x,x*b[STK[i]]/a[STK[i]]).toFixed(3));if(petOk(p.v0))p.v0=p.v0.map((x,i)=>Math.max(1,Math.round(x*b[STK[i]]/a[STK[i]])));p.id=e.to;delete p.name;S.dex[e.to]=1;S.sn[e.to]=1}p.hp=st(p).mhp;return p}
const evoName=(p,e)=>e.aw?'각성 '+SP[p.id].n:SP[e.to].n;

/* ----- 도감 ----- */
function dexWin(){return new Promise(res=>{let sel=null,fe='',fr=0,fs=-1,fn='';const shut=()=>{winShut();save();res()};
 const draw=()=>{const w=winOpen('펫 도감',1,shut),ids=dexIds(),cn=dexN(),sn=ids.filter(k=>S.sn[k]||S.dex[k]).length,C=mkEl('div');C.style.cssText='display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:10px';
  const top=mkEl('div',null,'v34row');top.append(mkEl('b',`길들임 ${cn}/${ids.length} (${Math.round(cn/ids.length*100)}%) · 만남 ${sn}`));
  const mkSel=(opts,v,f)=>{const s=mkEl('select');s.style.cssText='font:inherit;padding:2px 4px;max-width:92px';for(const[a,b]of opts){const o=mkEl('option',b);o.value=a;if(a==v)o.selected=true;s.append(o)}s.onchange=()=>f(s.value);return s};
  const inp=mkEl('input');inp.placeholder='이름';inp.value=fn;inp.style.cssText='font:inherit;width:70px;padding:2px 4px';inp.onchange=()=>{fn=inp.value.trim();draw()};
  top.append(inp,mkSel([['','속성'],...ELK.map(k=>[k,ELN[k]])],fe,v=>{fe=v;draw()}),mkSel([[0,'희귀도'],...[1,2,3,4,5,6].map(r=>[r,RARN[r]])],fr,v=>{fr=+v;draw()}),mkSel([[-1,'상태'],[2,'길들임'],[1,'만남'],[0,'미발견']],fs,v=>{fs=+v;draw()}));
  const G=mkEl('div',null,'v34grid'),list=ids.filter(k=>{const s=dexSt(k);return(!fe||SP[k].el==fe)&&(!fr||rar(k)==fr)&&(fs<0||s==fs)&&(!fn||(s&&SP[k].n.includes(fn)))});if(sel==null||!list.includes(sel))sel=list[0]||null;
  for(const k of list){const s=dexSt(k),b=mkEl('button',null,'v34cell'+(k==sel?' on':'')+(s?'':' un'));b.append(petMini(k,s>0),mkEl('span',s?SP[k].n:'???'));const m=mkEl('i',s==2?'●':s==1?'○':'');m.style.color=RARC[rar(k)];b.append(m);b.setAttribute('aria-label',s?SP[k].n:'아직 만나지 못한 짐승');b.onclick=()=>{sel=k;draw()};G.append(b)}
  if(!list.length)G.append(mkEl('p','조건에 맞는 짐승이 없다.','note'));
  const R=mkEl('div',null,'col');R.style.cssText='max-height:calc(var(--H) - 110px);overflow:auto;font-size:14px';
  if(sel){const s=dexSt(sel),sp=SP[sel],r=rar(sel),hd=mkEl('div',null,'v34row');hd.append(petMini(sel,s>0,64),mkEl('b',s?sp.n:'???'),tagEl(RARN[r],RARC[r]),mkEl('span',s==2?'길들임':s==1?'만남':'미발견'));R.append(hd);
   if(!s)R.append(mkEl('p','아직 만나지 못했다. 여러 지역을 돌아다니며 찾아보자.','note'));
   else{const dl=mkEl('dl',null,'kv');dl.style.gridTemplateColumns='auto 1fr';const row=(a,b)=>dl.append(mkEl('dt',a),typeof b=='string'?mkEl('dd',b):b);
    row('속성',eaEl(eaOf(sel)));row('출현',sel=='lord'?'붉은 산 동굴 가장 안쪽':SACRED.includes(sel)?'신수의 시련 (3장)':spZones(sel).join(', ')||'야생에는 나오지 않는다');row('탑승',canRide(sel)?'탈 수 있다 (Lv5부터)':'탈 수 없다');
    const ev=EVO.find(e=>e.from==sel),fm=EVO.filter(e=>e.to==sel).map(e=>SP[e.from].n);row('진화',sel=='lord'?'없음':ev?`${SP[ev.to].n} (Lv${ev.lv})`+(fm.length?` · ${fm.join(', ')}에서 진화`:''):(fm.length?`${fm.join(', ')}에서 진화 · `:'')+'각성할 수 있다');
    if(s==2){row('능력치',`HP ${sp.hp} · 공격 ${sp.atk} · 방어 ${sp.def} · 순발 ${sp.spd} (Lv1)`);row('성장',spGrow(sel));row('기술',skills({id:sel}).map(q=>`${q[0]} (Lv${q[2]})`).join(', '))}
    else row('능력치','길들이면 능력치, 성장, 기술을 알 수 있다');R.append(dl)}}
  const rw=(V34.dexReward||[]).filter(([n])=>!S.fl['dx'+n]);if(rw.length){const[n,r]=rw[0],b=btn(cn>=n?`수집 보상 받기 (${n}종)`:`다음 수집 보상: ${n}종 · ${rwdTxt(r)}`,()=>{S.fl['dx'+n]=1;const t=rwd(r);snd('level');toast('도감 수집 보상: '+t,4000);draw()},cn<n);R.append(b)}
  const c=btn('닫기',shut);R.append(c);const Lc=mkEl('div',null,'col');Lc.append(top,G);C.append(Lc,R);w.append(C)};draw()})}

/* ----- 육성: 친밀도, 먹이, 진화 ----- */
function raiseWin(i0){return new Promise(res=>{let i=i0|0,cmp=null,note='';const shut=()=>{winShut();save();hud();res()};
 const draw=()=>{if(!S.pets.length){winShut();toast('데리고 있는 펫이 없다.');return res()}i=Math.max(0,Math.min(S.pets.length-1,i));const p=S.pets[i],w=winOpen('펫 육성',1,shut),C=mkEl('div');C.style.cssText='display:grid;grid-template-columns:minmax(120px,170px) minmax(0,1fr);gap:10px';
  const L=mkEl('div',null,'plist');S.pets.forEach((q,k)=>{const b=mkEl('button',null,'rowp'+(k==i?' on':''));b.append(petMini(q.id,true,40),mkEl('span',`${nm(q)} Lv${q.lv}`));b.onclick=()=>{i=k;cmp=null;note='';draw()};L.append(b)});
  const R=mkEl('div',null,'col');R.style.fontSize='14px';const e=evoOf(p);
  if(cmp){const q=evoApply(JSON.parse(JSON.stringify(p)),e),a=st(p),b=st(q);R.append(mkEl('b',`${nm(p)} → ${evoName(p,e)}`));const cm=mkEl('div',null,'v34cmp');for(const[t,k]of[['HP','mhp'],['공격력','atk'],['방어력','def'],['순발력','spd']]){const d=b[k]-a[k];cm.append(mkEl('span',t),mkEl('span',a[k]+''),mkEl('span','→'),mkEl('span',b[k]+(d?` (+${d})`:''),d>0?'v34up':''))}R.append(cm);
   if(!e.aw){R.append(mkEl('p',`속성 ${eaTxt(eaOf(p.id))} → ${eaTxt(eaOf(e.to))} · 희귀도 ${RARN[rar(p.id)]} → ${RARN[rar(e.to)]}`,'note'),mkEl('p','기술: '+skills({id:e.to}).map(x=>x[0]).join(', '),'note'))}
   R.append(mkEl('p','레벨, 자질, 친밀도, 이름은 그대로 이어진다. 되돌릴 수 없다.','note'));const ac=mkEl('div',null,'acts');ac.append(btn('그만둔다',()=>{cmp=null;draw()}),btn(e.aw?'각성시킨다':'진화시킨다',()=>{for(const k in e.item||{})S.mat[k]=matN(k)-e.item[k];const was=nm(p);evoApply(p,e);cmp=null;snd('level');note=`${was}${j(was,'이','가')} ${nm(p)}${j(nm(p),'으로','로')} ${e.aw?'각성했다':'진화했다'}!`;hud();save();draw()}));R.append(ac)}
  else{const hd=mkEl('div',null,'v34row');hd.append(mkEl('b',`${nm(p)} · Lv${p.lv}`),tagEl(RARN[rar(p.id)],RARC[rar(p.id)]));R.append(hd,gaugeEl((p.bd||0)/100,`친밀도 ${p.bd||0} / 100`));R.lastChild.style.height='16px';
   R.append(mkEl('p','함께 싸워 이기면 조금씩 오르고, 먹이를 주면 많이 오른다. 친밀도가 높으면 경험치를 더 받는다 (최대 +20%).','note'));
   const fd=mkEl('div',null,'acts');for(const k of Object.keys(ITEM).filter(k=>ITEM[k].bond))fd.append(btn(`${ITEM[k].n} 주기 (${S.inv[k]||0})`,()=>{note=useItem(k,p);draw()},!(S.inv[k]>0)||(p.bd||0)>=100));R.append(fd);
   if(e){const cs=evoConds(p,e),ok=cs.every(c=>c[1]);R.append(mkEl('b',(e.aw?'각성: ':'진화: ')+evoName(p,e)));const ul=mkEl('div');for(const[t,o]of cs){const l=mkEl('div',(o?'✔ ':'· ')+t);l.className=o?'v34up':'';ul.append(l)}R.append(ul);const ac=mkEl('div',null,'acts');ac.append(btn(ok?'진화 전후 견주기':'조건이 모자라다',()=>{cmp=1;draw()},!ok),btn('닫기',shut));R.append(ac)}
   else{R.append(mkEl('p',p.aw?'이미 각성했다. 더 진화하지 않는다.':'이 짐승은 진화하지 않는다.','note'),btn('닫기',shut))}}
  if(note)R.append(mkEl('p',note,'note'));C.append(L,R);w.append(C)};draw()})}

/* ----- 보관소: 조련사에게 펫을 맡기고 찾는다 (30마리까지) ----- */
const BOXMAX=30;
async function boxWin(who='조련사'){for(;;){log(`${who}: 맡길 아이와 데려갈 아이를 골라 줘. (맡긴 펫은 어느 보관소에서나 찾을 수 있다)\n데리고 있는 펫 ${S.pets.length}/5 · 맡긴 펫 ${S.box.length}/${BOXMAX}`);const i=await choose([{t:'맡긴다',dis:!S.pets.length||S.box.length>=BOXMAX},{t:'데려간다',dis:!S.box.length||S.pets.length>=5},'나가기']);if(i!=0&&i!=1)break;
  if(i==0){log('누구를 맡길까?');const k=await choose([...S.pets.map(p=>`${nm(p)} Lv${p.lv} [${eaTxt(eaOf(p.id))}]`),'뒤로']);const p=S.pets[k];if(!p)continue;if(S.ride&&activePet()==p)S.ride=false;p.hp=st(p).mhp;S.pets.splice(k,1);S.box.push(p);S.act=0;activePet();snd('buy');hud()}
  else{log('누구를 데려갈까?');const L=S.box.slice().sort((a,b)=>b.lv-a.lv).slice(0,12),k=await choose([...L.map(p=>`${nm(p)} Lv${p.lv} [${eaTxt(eaOf(p.id))}]`),'뒤로']);const p=L[k];if(!p)continue;S.box.splice(S.box.indexOf(p),1);S.pets.push(p);snd('buy');hud()}}
 save()}
