/* ---------- 반지와 기력 ---------- (12-31 밤, 사용자 결정. 기획은 dev/docs/기획_반지.md, 값과 글은 data/v38_ring.js)
   캐릭터는 스스로 가진 기술이 없다. 반지를 두 개 끼고, 낀 반지의 기술만 쓴다. 기술 목록 HSK 를 통째로 반지로 바꾼다(전에 배우던 열한 가지는 없다)
   - 기술에는 기력이 든다. 기력은 100 고정: 기본 공격 +10, 방어 +20, 전투가 끝나면 +30, 마을에서 쉬거나 레벨이 오르면 가득. 캐릭터에게만 있다
   - 저장: S.rings 가진 반지의 종류, S.ringx 더 가진 수, S.fl.rgs 마지막 하나까지 판 것, hero.rg 낀 것 둘(빈 칸은 null), hero.ki 남은 기력(없으면 100). 예전 hero.mp 는 쓰지 않는다
   - 하던 저장: due() 가 이미 받았어야 할 반지를 알려 주고, 없으면 idle 에서 한 번만 넣어 준다
   - 자동 전투는 회복 반지와 전체 회복 반지만 쓴다. 다른 반지는 직접 싸울 때만
   - 상에는 ring:'키'. 그림은 ext/ui/ring_<키>.png 와 빈칸 item_ring.png, 효과는 fx2_stone, fx2_mirror (dev/tools/art_v36/cut.py) */
const RG40=window.RG40=window.RING?(()=>{const D=RING,L=D.list,BY={};for(const r of L)BY[r.k]=r;
const own=()=>S.rings||[],on=()=>S.hero.rg||(S.hero.rg=[null,null]),has=k=>own().includes(k),worn=k=>on().includes(k),any=()=>on().some(Boolean);
const val=(k,lv=S.hero.lv)=>{let v=0;for(const[l,x]of BY[k].tb)if(lv>=l)v=x;return v},num=(k,lv)=>BY[k].pc?Math.round(val(k,lv)*100)+'%':''+val(k,lv),txt=k=>BY[k].d.replace('{v}',num(k));
const ki=()=>S.hero.ki==null?D.ki.max:S.hero.ki,add=n=>{S.hero.ki=Math.max(0,Math.min(D.ki.max,ki()+n))};
for(const r of L)UIT['ring_'+r.k]=['c',96,96];UIT.item_ring=['c',96,96]; // 그림(v36). 빈칸은 item_ring
const ic=(k,sz=42)=>uiIco(k&&UISK['ring_'+k]?'ring_'+k:UISK.item_ring?'item_ring':'item_acc',PIC.acc,sz);
MGD.stone=1100;MGD.mirror=950;MGC.stone='#cdbfa2';MGC.mirror='#ff6a5a';
// 같은 반지를 또 얻으면 수가 는다 (01-02, 추가할 일 0-51). S.rings 는 가진 종류, S.ringx 는 {키: 하나 말고 더 가진 수}
const cnt=k=>has(k)?1+((S.ringx||{})[k]|0):0;
const give=(k,wear=1)=>{if(!BY[k])return'';if(has(k)){const x=S.ringx||(S.ringx={});x[k]=(x[k]|0)+1;return BY[k].n}(S.rings||(S.rings=[])).push(k);if(wear){const i=on().indexOf(null);if(i>=0)on()[i]=k}return BY[k].n};
const put=(k,i)=>{const o=on();if(!has(k)||o.includes(k))return;if(i==null)i=o.indexOf(null);o[i<0?0:i]=k},off=k=>{const i=on().indexOf(k);if(i>=0)on()[i]=null};
// 팔기 (0-52): 살 때 값의 rate, 상점에 없으면 만드는 스톤의 rate. 만들어 파는 것이 이득이 되지 않게 재료 값까지 더한 만드는 값 아래로. 낀 것은 팔 수 없다(더 가진 것만)
const mcost=r=>{const M=r.make,pr=m=>{for(const t of window.SHOP40?SHOP40.tabs:[])for(const q of t.L||[])if(q[0]=='mat'&&q[1]==m&&q[2])return q[2];return(MAT[m]||{}).p||0};return M?Object.keys(M.need).reduce((s,m)=>s+pr(m)*M.need[m],M.sh||0):1e9},
 price=k=>{const r=BY[k],v=r.sell||Math.round((r.buy||r.make&&r.make.sh||0)*D.rate);return Math.max(1,Math.min(v,Math.floor(mcost(r)*.9)))},spare=k=>cnt(k)-(worn(k)?1:0),
 sell=k=>{if(spare(k)<1)return 0;const x=S.ringx||{};if((x[k]|0)>0){if(--x[k]<1)delete x[k]}else{S.rings=own().filter(q=>q!=k);(S.fl.rgs||(S.fl.rgs={}))[k]=1/* 이야기에서 받은 것을 팔면 다시 저절로 주지 않는다 */}const v=price(k);S.sh+=v;return v};
// 지금까지 한 것으로 보아 가지고 있어야 할 반지
const due=()=>{const f=S.fl,lv=S.hero.lv,q=[],sold=f.rgs||{};if(f.gl2?f.hs39:lv>=3)q.push('heal');if(q.length&&!FR39.on())q.push('smash');return q.filter(k=>!sold[k])};/* 퀘스트로 주는 것은 이 둘뿐 (01-02 사용자, 0-53). 나머지는 사냥, 제작, 상점으로. 이미 받은 반지는 그대로 둔다 */
/* ----- 기술 목록 ----- lv 는 낀 것만 1, 안 낀 것은 999 (레벨로 고르던 옛 코드가 그대로 걸러 준다) */
HSK.length=0;for(const r of L)HSK.push({n:r.s,ring:r.k,tgt:r.tgt,get lv(){return worn(r.k)?1:999}});
/* ----- 전투에서 쓰기 ----- */
// 이번 차례에 이미 움직인 짐승. 늦게 걸어도 두 차례를 다 쉬게 한다
const mark=u=>{if(!B)return;const d=B.dn40;if(!d||d.r!=B.round)B.dn40={r:B.round,s:new Set};B.dn40.s.add(u)},acted=u=>!!B.dn40&&B.dn40.r==B.round&&B.dn40.s.has(u)?1:0;
// 이미 움직인 뒤에 걸리면 이번 차례 끝에는 줄지 않는다
const hold=(t,k,n)=>{sfx(t)[k]=n;if(acted(t))(B.kp40=B.kp40||[]).push([t,k])};
const mir=()=>B&&B.mir40&&B.round<=B.mir40?B.mir40-B.round+1:0,foes=()=>B.foes.filter(f=>f.hp>0);
// 못 쓰는 까닭: 기력이 모자라거나 보스에게 안 듣는다
const no=k=>{const r=BY[k];if(ki()<r.c)return'ki';if(!B)return'';const F=foes();if(r.noBoss&&F.every(bossOf))return'boss';if(k=='stone'&&B.st40&&F.every(bossOf))return'boss';return''};
const fill=(t,v)=>{const rp=t.hero&&rdPet(),m=st(t).mhp,x=rp?rdHeal(v)[0]:Math.max(0,Math.min(m-t.hp,v));if(!rp)t.hp+=x;B.ft.push({u:t,t:'+'+Math.round(x),t0:now(),c:'#9f9'});return Math.round(x)};
async function use(u,s,tf){const r=BY[s.ring],k=r.k,v=val(k);if(no(k)){await msg(no(k)=='ki'?'기력이 모자라다.':'보스에게는 통하지 않는다.',700);return}add(-r.c);hud();
 if(k=='heal'){await cast38(u,r.s,'heal');const x=fill(u,v);snd('heal');hud();await msg(`나루의 체력이 ${x} 회복되었다.`,850)}
 else if(k=='healall'){await cast38(u,r.s,'heal');for(const t of bAl())fill(t,v);snd('heal');hud();await msg('우리 편 모두의 체력이 회복되었다.',850)}
 else if(k=='smash')await hit(u,tf(),v,r.s,1);
 else if(k=='sweep'){const F=foes();if(F.length==1)await hit(u,F[0],v,r.s,1);else await sweep38(u,F,v,r.s)}
 else if(k=='mirror'){await cast38(u,r.s,'fire');B.mir40=B.round+D.turns-1+(foes().some(acted)?1:0);for(const t of bAl()){B.ft.push({u:t,t:'반사!',t0:now(),c:'#ffb04a',dy:-18});mgAdd('mirror',t)}snd('guard');await msg('우리 편이 맞은 피해를 되돌려 준다.',800)}
 else if(k=='sleep'){await cast38(u,r.s,'sleep');let n=0;for(const t of foes()){if(bossOf(t)||Math.random()>=v)continue;hold(t,'sleep',D.sleep[1]);B.ft.push({u:t,t:SFX.sleep.n,t0:now(),c:SFX.sleep.c,dy:-18});n++}snd(n?'heal':'miss');await msg(n?`짐승 ${n}마리가 잠들었다!`:'아무도 잠들지 않았다.',750)}
 else if(k=='stone'){const t=tf(),b=bossOf(t);await cast38(u,r.s,'earth');if(b)B.st40=1;hold(t,'stone',D.stone[b?1:0]);B.ft.push({u:t,t:'석화!',t0:now(),c:SFX.stone.c,dy:-18});mgAdd('stone',t);snd('guard');await msg(`${nm(t)}${j(nm(t),'이','가')} 돌이 되었다!`,750)}}
// 반사: [때린 쪽, 준 피해] 마다 절반을 되돌린다. V 는 맞은 우리 편(막이 잠깐 보인다)
async function back(Q,V){if(!mir())return;const dn=[];let n=0;for(const[u,d]of Q){if(u.hp<=0||d<=0)continue;const x=Math.max(1,Math.round(d*D.back)),b=bx(u);u.hp=Math.max(bMercy(u),u.hp-x);b.fl=now();n++;B.ft.push({u,t:'-'+x,t0:now(),c:'#ffb04a'});mgAdd('fire',u);if(u.hp<=0){bKill([S.hero],u);b.dt=now()+120;dn.push(u)}}
 if(!n)return;for(const t of new Set(V||[]))if(t.hp>0)mgAdd('mirror',t,{dl:-200});snd('hit');hud();await sleep(420);if(dn.length){snd('faint');await msg(dn.length>1?`짐승 ${dn.length}마리가 쓰러졌다!`:`${nm(dn[0])}${j(nm(dn[0]),'이','가')} 쓰러졌다.`,520)}}
SFX.stone={n:'석화',c:'#cdbfa2',t:2};
{const e0=bRoundEnd;bRoundEnd=async function(f){for(const[u,k]of B&&B.kp40||[])if(sfx(u)[k])sfx(u)[k]++;if(B)B.kp40=null;return e0(f)};
 const s0=bSkip;bSkip=async function(u){if(sfx(u).stone){mark(u);await msg(`${nm(u)}${j(nm(u),'은','는')} 돌이 되어 움직이지 못한다.`,600);return true}const r=await s0(u);if(r)mark(u);return r};
 const f0=foeAct;foeAct=async function(u,...a){mark(u);return f0(u,...a)};const p0=pack38;pack38=async function(fs){const r=p0(fs);for(const f of fs)mark(f);return r};
 const d0=bDodge;bDodge=function(u,t,a,d){return sfx(t).stone?false:d0(u,t,a,d)};
 const h0=hit;hit=async function(u,t,m,l,p){if(!B)return h0(u,t,m,l,p);if(u===S.hero&&(!l||l=='공격'))add(D.ki.atk);if(!B.foes.includes(u)||!mir())return h0(u,t,m,l,p);
  const T=[...bAl(),...bRp()],b=T.map(q=>q.hp),r=await h0(u,t,m,l,p);if(B)await back([[u,T.reduce((x,q,i)=>x+Math.max(0,b[i]-q.hp),0)]],T.filter((q,i)=>b[i]>q.hp));return r};
 const g0=gang;gang=async function(us,t){if(us.includes(S.hero))add(D.ki.atk);return g0(us,t)};
 const b0=battle;battle=async function(...a){const r=await b0(...a);add(D.ki.end);return r};
 const a0=healAll;healAll=function(){const r=a0();S.hero.ki=D.ki.max;return r}}
/* ----- 레벨이 오르면 ----- 기력이 가득 차고, 세진 반지가 있으면 알린다 */
let UPQ=[];{const g0=gain;gain=function(u,x){if(!u||!u.hero)return g0(u,x);const l0=u.lv,r=g0(u,x);if(u.lv>l0){u.ki=D.ki.max;for(const k of own())if(BY[k]&&val(k,l0)!=val(k,u.lv))UPQ.push(`${BY[k].n}${j(BY[k].n,'이','가')} 세졌다! ${num(k,l0)} → ${num(k,u.lv)}`)}return r}}
/* ----- 자동 전투 ----- 기본 공격만. 체력이 낮으면 회복 반지(기력이 될 때), 아니면 약 */
{const h0=autoHero;autoHero=function(al){const h=S.hero,low=(S.ao.hp||35)/100;if(h.hp>0&&h.hp<st(h).mhp*low&&B.hl40!=B.round-1)for(const k of['heal','healall'])if(worn(k)&&!no(k)){B.hl40=B.round;return{t:'skill',sk:HSK.find(q=>q.ring==k)}}const a=h0(al);return a&&a.t=='skill'?{t:'atk',tg:a.tg||autoTg(h,al)}:a};
 const m0=autoMend;autoMend=function(){const h=S.hero;let n=0;while(worn('heal')&&h.hp<st(h).mhp*.5&&ki()>=BY.heal.c){h.hp=Math.min(st(h).mhp,h.hp+val('heal'));add(-BY.heal.c);n++}if(n)hud();return m0()}}
/* ----- 낀 반지가 없으면 전투의 「기술」을 숨긴다 ----- */
{const c0=choose;choose=function(o,top){const p=c0(o,top);if(B&&pending&&!any()&&o.some(q=>q&&q.ic=='skill'))[...pending.children].forEach((b,i)=>{if(o[i]&&o[i].ic=='skill')b.style.display='none'});return p}}
/* ----- 전투의 기력 막대 ----- 체력 막대 바로 아래의 얇은 파란 막대. 반사가 이어지는 동안은 남은 차례를 우리 편 위에 */
const bar=()=>own().length>0;
{const b0=bBar;bBar=function(u,b,foe,s){b0(u,b,foe,s);if(u.hp>0&&b.fx&&b.fx.stone&&!reduce){const z=mgZ(u);g.save();g.globalAlpha=.6;mgSheet('stone',b.x,b.y+8*z,138*z,.56);g.restore()}/* 돌이 된 동안 */if(foe)return;if(u===S.hero&&bar()){const fq=UISK.bar_frame_foe,bw=46,bh=fq&&UISK.bar_hp?fq.h*bw/fq.w:7,x=b.x-bw/2,y=b.y+5+bh+1;g.fillStyle='#1c1410';g.fillRect(x+1,y,bw-2,4);g.fillStyle='#4aa8f0';g.fillRect(x+2,y+1,(bw-4)*ki()/D.ki.max,2)}
 const m=mir();if(m&&u.hp>0){const y=b.y-4;g.font='bold 9px '+FONT;g.textAlign='center';g.fillStyle='rgba(30,16,8,.85)';g.fillRect(b.x-9,y-9,18,11);g.fillStyle='#ffb04a';g.fillText('반'+Math.min(D.turns,m),b.x,y)}}}
/* ----- 보스에게서 나오기 (01-01) ----- 자료의 drop. 이미 가진 것도 또 나온다(수가 는다). 잃는 것이 없는 겨루기와 시험은 빼고 */
const got=[],dropAt=()=>{if(!B||B.test||!B.boss||B.opt&&(B.opt.soft||B.opt.duel))return;const a=S.map,at=w=>w=='field'||!!(window.TR39&&TR39[w]&&TR39[w].maps.includes(a));for(const r of L)if(r.drop&&own().length&&at(r.drop[0])&&Math.random()<r.drop[1]){give(r.k);got.push(r.k)}};
{const w0=winExtra;winExtra=function(o){got.length=0;const ex=w0(o);try{dropAt();for(const k of got)ex.push(['반지',BY[k].n])}catch(e){console.warn('ringdrop',e)}return ex}}
// 이야기의 상을 주기 바로 앞에서 부른다. 전에는 이미 가진 반지를 스톤으로 바꿨다. 지금은 그대로 준다(수가 는다)
const rw=r=>r;
/* ----- 상 ----- */
{const r0=rwd;rwd=function(r,...z){const n=r&&r.ring?give(r.ring):'',t=r0(r,...z);return n?[t,n].filter(Boolean).join(', '):t};
 const c0=rwCells;rwCells=function(r,sz=40,nm0){const o=c0(r,sz,nm0);if(r&&r.ring&&BY[r.ring]){const d=mkEl('div',null,'rwc'),n=BY[r.ring].n;d.title=n;d.setAttribute('role','img');d.setAttribute('aria-label',n);d.append(ic(r.ring,sz));if(nm0)d.append(mkEl('b',n));o.prepend(d)}return o}}
/* ----- 하던 저장, 그리고 이야기가 아닌 데서 열리는 반지 ----- 지도에서 한가할 때 한 번 */
const card=k=>LRN39.show({h:'받았다!',ic:()=>ic(k,78),t:BY[k].n,d:txt(k)});
const fix=q=>{if(!S||!S.fl||!S.hero)return;const old=!S.rings,G=[];if(old)S.rings=[];for(const k of due())if(!has(k)){give(k);G.push(k)}if(!G.length||q)return;save();if(old)LRN39.show({h:'기술이 반지로 바뀌었다',ic:()=>{const d=mkEl('div');d.style.cssText='display:flex;gap:10px;justify-content:center';for(const k of G)d.append(ic(k,56));return d},t:G.map(k=>BY[k].n).join(', '),d:'낀 반지의 기술을 쓴다. 두 개까지 낀다'});else G.forEach(card)};
{const i0=idle;idle=function(){i0();try{if(mode!='map'||B||!S.fl||S.hero.lv<1)return;fix();if(UPQ.length){const t=UPQ.join('\n');UPQ=[];setTimeout(()=>toast(t,3600),900)}}catch(e){console.warn('ring',e)}}}
const use40={D,L,mark,BY,own,on,has,worn,any,val,num,txt,ki,add,ic,give,put,off,due,no,use,back,mir,bar,fix,card,got,rw,cnt,price,spare,sell};return use40})():null;
