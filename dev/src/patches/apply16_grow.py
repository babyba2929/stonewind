"""2026-12-24 사용자 요청: 능력치 분배, 펫의 성장, 속성, 합동 공격, 잡은 만큼 받는 경험치, 탑승.
쓰는 법: python3 apply16_grow.py <고치기 전 index.html> <고친 뒤 index.html>   (apply15_fix.py 다음 단계)
새 코드는 grow.js (읽기 편한 형태)에 있고, 여기서는 그것을 넣고 기존 코드의 이음매만 바꾼다.
1. 성장 점수: 상태 창에서 + 와 − 로 올리고 내린 뒤 「저장」을 눌러야 반영된다 (예전에는 + 를 누르면 바로 확정).
2. 펫의 성장: Lv1 처음 능력치를 개체마다 다르게 뽑고, 레벨이 오를 때마다 오르는 폭도 다르다 (펫마다 v0, v). 예전 저장의 펫은 그때 능력치 그대로 옮긴다.
3. 속성: 종마다 [지, 수, 화, 풍] 합 10. 지 > 수 > 화 > 풍 > 지. species.js 와 패키지의 elements 칸. 화면의 '기운'은 '속성'으로 적는다.
4. 합동 공격: 순발력이 비슷한 우리 편이 같은 적을 「공격」으로 노리면 함께 달려들고 피해를 더한다.
5. 경험치: 쓰러뜨린 쪽이 받는다. 합동 공격으로 쓰러뜨리면 함께한 모두가 받는다. 사냥 결과 창에 받는 쪽마다 적는다.
6. 탑승: 공격력 +탄 펫의 60%, 방어력 +30%. HP는 따로이고 맞으면 둘이 함께 다친다 (각자의 방어력으로 셈하고 60%씩). 탄 펫이 쓰러지면 내린다.
7. 길들이기: 어느 레벨이든. 확률에 레벨 보정. 길들인 짐승은 레벨 그대로이고 야생에서 자란 몫은 70%만.
8. 화면: 목표는 오른쪽 위 작은 지도 아래, 싸움 중의 자동 칩은 오른쪽 아래."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
grow = open(os.path.join(HERE, 'grow.js'), encoding='utf8').read().rstrip('\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---------- 새 코드 넣기: 종 등록부 바로 앞 (SP, EL, st, mk 가 정해진 뒤) ----------
rep("\n/* ---------- 종 등록부 ----------", "\n" + grow + "\n\n/* ---------- 종 등록부 ----------")

# ---------- 능력치 계산 ----------
# 탄 동안 더해지는 값은 RIDE 표, 속성은 수치(ea)도 함께 돌려준다
rep("(q?Math.round(q.atk*.5):0),def:", "(q?Math.round(q.atk*RIDE.atk):0),def:")
rep("(q?Math.round(q.def*.3):0),spd:q?Math.max(sp,q.spd)+2:sp,el:q?q.el:null}}",
    "(q?Math.round(q.def*RIDE.def):0),spd:q?Math.max(sp,q.spd)+RIDE.spd:sp,el:q?q.el:null,ea:q?q.ea:null}}")
# 펫: 쌓인 능력치 v 를 쓴다. v 가 없으면(타오름) 예전 식
rep(" const s=SP[u.id],G=s.gr||GR1;return{mhp:Math.round(s.hp*(1+.2*l*u.g[0]*G[0])*(u.w?.7:1)*(u.t?.hp||1)),atk:Math.round(s.atk*(1+.13*l*u.g[1]*G[1])*(u.t?.atk||1)*(u.rage?RAGE:1)),def:Math.round(s.def*(1+.13*l*u.g[2]*G[2])),spd:Math.round(s.spd*(1+.1*l*u.g[3]*G[3])),el:s.el}}",
    " const s=SP[u.id],v=u.v||petOld(u);return{mhp:Math.round(v[0]*(u.w?.7:1)*(u.t?.hp||1)),atk:Math.round(v[1]*(u.t?.atk||1)*(u.rage?RAGE:1)),def:Math.round(v[2]),spd:Math.round(v[3]),el:s.el,ea:eaOf(u.id)}}")
# 새 개체: Lv1 처음 능력치를 뽑고 레벨만큼 자라게 한다
rep("function mk(id,lv){const m={id,lv,g:[0,0,0,0].map(()=>+rnd(.85,1.18).toFixed(2)),xp:0};m.hp=st(m).mhp;return m}",
    "function mk(id,lv){const m={id,lv:1,g:[0,0,0,0].map(()=>+rnd(.85,1.18).toFixed(2)),xp:0};petInit(m);for(let i=1;i<lv;i++)petGrow(m);m.lv=lv;m.hp=st(m).mhp;return m}")
# 타오름은 예전과 똑같은 능력치 (v 없이 예전 식)
rep("const mkBoss=()=>{const b=mk('lord',14);b.g=[1,1,1,1];const s=st(b);", "const mkBoss=()=>{const b=mk('lord',14);b.g=[1,1,1,1];delete b.v;delete b.v0;const s=st(b);")

# ---------- 레벨업 ----------
rep("u.xp-=need(u.lv);const o=st(u);u.lv++;const n=st(u);u.hp+=n.mhp-o.mhp;", "u.xp-=need(u.lv);const o=st(u);if(!u.hero)petGrow(u);u.lv++;const n=st(u);u.hp+=n.mhp-o.mhp;")
rep("if(k)t+=`\\n새 기술 「${k.n}」을 익혔다!`}else{const k=skills(u).find(q=>q[2]==u.lv);",
    "if(k)t+=`\\n새 기술 「${k.n}」을 익혔다!`}else{t=`${nm(u)} Lv${u.lv}! HP +${n.mhp-o.mhp} · 공격 +${n.atk-o.atk} · 방어 +${n.def-o.def} · 순발 +${n.spd-o.spd}`;const k=skills(u).find(q=>q[2]==u.lv);")
rep("t+='\\n성장 점수 3점을 얻었다. 상태창에서 올릴 수 있다.';", "t+='\\n성장 점수 3점을 얻었다. 「캐릭터」 창에서 저장한다.';")
rep("level:'성장 점수를 얻었습니다. 오른쪽 아래 「캐릭터」를 누르고 + 를 눌러 올리세요.'", "level:'성장 점수를 얻었습니다. 오른쪽 아래 「캐릭터」를 누르고 + 와 − 로 고른 뒤 「저장」을 누르세요.'")

# ---------- 상태 창: 성장 점수를 올리고 내린 뒤 저장 ----------
rep("function openWin(){if(mode!='map'||mv||pending)return;mode='menu';path=[];dest=null;ui();const shut=()=>{winShut();save();mode='map';idle()};",
    "function openWin(){if(mode!='map'||mv||pending)return;mode='menu';path=[];dest=null;ui();const PD=[0,0,0,0],shut=()=>{const left=PD.some(x=>x);winShut();save();mode='map';idle();if(left)toast('저장하지 않은 성장 점수는 그대로 남아 있다.')};")
rep("""  // 성장 점수: + 를 누르면 바로 오른다 (체력은 HP +5, 나머지는 +1)
  const bx=mkEl('div',null,'boxd'),hd=mkEl('p',h.pts?`남은 성장 점수 ${h.pts}점. + 를 눌러 올리자.`:'레벨이 오르면 성장 점수 3점을 얻는다.'),g=mkEl('div');hd.style.margin='0 0 6px';g.style.cssText='display:grid;gap:5px';
  [['체력',s.mhp],['공격력',s.atk],['방어력',s.def],['순발력',s.spd]].forEach(([n,v],i)=>{const r=mkEl('div',null,'stat'),b=mkEl('button','+','rbtn');b.disabled=!h.pts;b.setAttribute('aria-label',n+' 올리기');b.onclick=()=>{h.a[i]++;h.pts--;if(i==0)h.hp+=5;snd('tap');hud();draw()};r.append(mkEl('span',n,'lbl'),mkEl('b',v+(h.a[i]?` (+${h.a[i]})`:'')),b);g.append(r)});bx.append(hd,g);
""", """  // 성장 점수: + 와 − 로 올리고 내린 뒤 「저장」을 눌러야 반영된다 (체력은 HP +5, 나머지는 +1). PD 는 아직 저장하지 않은 점수다
  const used=PD.reduce((a,b)=>a+b,0),rest=h.pts-used,s2=used?st({...h,a:h.a.map((x,i)=>x+PD[i])}):s,bx=mkEl('div',null,'boxd'),hd=mkEl('p',used?`남은 ${rest}점 · 저장해야 반영된다`:PD.say?PD.say+(h.pts?` 남은 성장 점수 ${h.pts}점`:''):h.pts?`성장 점수 ${h.pts}점 · + − 로 고르고 저장`:'레벨이 오르면 성장 점수 3점을 얻는다.'),g=mkEl('div');if(PD.say){hd.style.color='#ffe066';PD.say=''}hd.style.margin='0 0 6px';g.style.cssText='display:grid;gap:5px';hd.id='ptsay';
  [['체력','mhp'],['공격력','atk'],['방어력','def'],['순발력','spd']].forEach(([n,k],i)=>{const r=mkEl('div',null,'stat two'),dn=mkEl('button','−','rbtn'),up=mkEl('button','+','rbtn'),v=mkEl('b',PD[i]?`${s[k]} → ${s2[k]}`:s[k]+(h.a[i]?` (+${h.a[i]})`:''));v.dataset.s=PD[i]?'→ '+s2[k]:''+s[k];if(PD[i])v.style.color='#ffe066';
   if(UISK.icon_minus){dn.textContent='';dn.append(uiIco('icon_minus','',22))}if(UISK.icon_plus){up.textContent='';up.append(uiIco('icon_plus','',22))}dn.disabled=!PD[i];up.disabled=rest<=0;dn.setAttribute('aria-label',n+' 내리기');up.setAttribute('aria-label',n+' 올리기');dn.onclick=()=>{PD[i]--;snd('tap');draw()};up.onclick=()=>{PD[i]++;snd('tap');draw()};r.append(mkEl('span',n,'lbl'),v,dn,up);g.append(r)});bx.append(hd,g);
  if(h.pts){const sv=mkEl('div'),b0=btn('되돌리기',()=>{PD.fill(0);snd('tap');draw()},!used),b1=btn('저장',()=>{h.a=h.a.map((x,i)=>x+PD[i]);h.pts-=used;h.hp+=5*PD[0];PD.fill(0);PD.say='능력치를 저장했다.';snd('buy');save();hud();draw()},!used);sv.className='ptbtn';b0.id='ptundo';b1.id='ptsave';sv.append(b0,b1);bx.append(sv)}
""")
rep("['탄 짐승',m?nm(m):'없음'],['기운',s.el||'없음']]", "['탄 짐승',m?nm(m):'없음'],['속성',s.ea?eaTxt(s.ea):'없음']]")

# ---------- 펫 창: 속성 수치와 처음 능력치 ----------
rep("const kv=mkEl('dl',null,'kv'),bt=EL[sp.el].beats,wk=Object.keys(EL).find(k=>EL[k].beats==sp.el),ed=mkEl('dd');kv.style.gridTemplateColumns='auto 1fr auto 1fr';ed.style.cssText='display:flex;gap:5px;align-items:center';if(UISK[UIEL[sp.el]])ed.append(uiIco(UIEL[sp.el],'',20));ed.append(sp.el);",
    "const kv=mkEl('dl',null,'kv'),ed=eaEl(s.ea);kv.style.gridTemplateColumns='auto 1fr auto 1fr';")
rep("mkEl('dt','종류'),mkEl('dd',sp.n),mkEl('dt','기운'),ed);", "mkEl('dt','종류'),mkEl('dd',sp.n),mkEl('dt','속성'),ed);")
rep("R.append(kv,mkEl('p',`${sp.el}의 기운: ${bt}에 강하고 ${wk}에 약하다.`,'note'),qb,", "R.append(kv,mkEl('p',eaNote(s.ea),'note'),qb,")
rep("hb.style.width=xb.style.width='100%';xb.style.height='14px';M.append(top,mkEl('div',`${i==S.act?'★ ':''}${nm(p)} · Lv ${p.lv}`,'nmchip'+(p.hp<s.mhp*.35?' low':'')),hb,xb);",
    "hb.style.width=xb.style.width='100%';xb.style.height='14px';M.append(top,mkEl('div',`${i==S.act?'★ ':''}${nm(p)} · Lv ${p.lv}`,'nmchip'+(p.hp<s.mhp*.35?' low':'')),hb,xb);if(v0Txt(p)){const n0=mkEl('p',null,'note');n0.id='v0say';n0.style.cssText='margin:0;text-align:center;font-size:12.5px;line-height:1.45';n0.append(p.wl?`Lv${p.wl} 야생에서 길들임 · Lv1 때`:'처음 능력치 (Lv1)',mkEl('br'),v0Txt(p));M.append(n0)}")
rep("`${nm(p)} Lv${p.lv} [${SP[p.id].el}]`", "`${nm(p)} Lv${p.lv} [${eaTxt(eaOf(p.id))}]`")

# ---------- 종 등록부와 패키지: elements 칸 ----------
rep("if(r.element&&!EL[r.element])warn.push('element는 땅, 물, 불, 바람 중 하나여야 한다.');", "if(r.element&&!EL[ELA[r.element]||r.element])warn.push('element는 지, 수, 화, 풍 (또는 땅, 물, 불, 바람) 중 하나여야 한다.');")
rep(" const T=r.stats||{},G=r.growth||{},R=r.reward||{};if(!b&&!r.stats)",
    " const e0=ELA[r.element]||r.element,eaR=eaRead(r.elements,warn),ea1=eaR||(EL[e0]?eaPure(e0):b?eaOf(bk).slice():eaPure('땅')),el1=EL[e0]&&ea1[ELK.indexOf(e0)]==Math.max(...ea1)?e0:!eaR&&b?b.el:eaTop(ea1),T=r.stats||{},G=r.growth||{},R=r.reward||{};if(!b&&!r.stats)")
rep("base:bk,el:EL[r.element]?r.element:b?b.el:'땅',z:num(r.size,", "base:bk,el:el1,ea:ea1,z:num(r.size,")
rep("SP[id]={z:d.z,n:d.n,el:d.el,hp:d.hp,", "SP[id]={z:d.z,n:d.n,el:d.el,ea:d.ea,hp:d.hp,")
rep("t.append(E('p',`펫 ID ${it.key} · ${d.el} · HP ${d.hp}", "t.append(E('p',`펫 ID ${it.key} · ${eaTxt(d.ea||eaPure(d.el))} · HP ${d.hp}")

# ---------- 전투 ----------
# 속성 상성은 수치로 셈한다. 탄 나루가 맞으면 탄 펫도 함께 다친다
rep("async function hit(u,t,mult,label,pow){const a=st(u),d=st(t),e=a.el&&d.el?emul(a.el,d.el):1;let dm=Math.max(1,",
    "async function hit(u,t,mult,label,pow){const a=st(u),d=st(t),e=a.ea&&d.ea?emul2(a.ea,d.ea):1;let dm=Math.max(1,")
rep("const cr=Math.random()<.08;if(cr)dm=Math.round(dm*1.5);if(bx(t).guard)dm=Math.ceil(dm/2);\n log(`${nm(u)}의 ${label||'공격'}!`);",
    "const cr=Math.random()<.08;if(cr)dm=Math.round(dm*1.5);if(bx(t).guard)dm=Math.ceil(dm/2);const rs=rideSplit(u,t,a,mult,e,cr,dm),dm2=rs[1],rm=rs[2];dm=rs[0];let fell=null;\n log(`${nm(u)}의 ${label||'공격'}!`);")
rep(" t.hp=Math.max(0,t.hp-dm);bx(t).fl=now();bx(t).rx=Math.sign(bx(t).x-b.x)*(ha?16:9);B.fx.push({u:t,t0:now(),el:sk?a.el:0});snd(bx(t).guard?'guard':cr?'crit':'hit');if(sk)snd(a.el);B.ft.push({u:t,t:'-'+dm,t0:now(),c:e>1?'#ffe066':e<1?'#bcd':'#fff'});hud();",
    " t.hp=Math.max(0,t.hp-dm);if(t.hp<=0)bKill([u],t);if(rm){rm.hp=Math.max(0,rm.hp-dm2);B.ft.push({u:t,t:'-'+dm2,t0:now(),c:'#ffc680',dy:24});if(rm.hp<=0){rideOff(rm);fell=rm}}bx(t).fl=now();bx(t).rx=Math.sign(bx(t).x-b.x)*(ha?16:9);B.fx.push({u:t,t0:now(),el:sk?a.el:0});snd(bx(t).guard?'guard':cr?'crit':'hit');if(sk)snd(a.el);B.ft.push({u:t,t:'-'+dm,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});hud();")
rep(" log(`${nm(u)}의 ${label||'공격'}! ${nm(t)}에게 ${dm}의 피해.${cr?' 제대로 들어갔다!':''}${e>1?' 기운의 상성이 좋다!':e<1?' 기운의 상성이 나쁘다…':''}`);await sleep(620);",
    " log(`${nm(u)}의 ${label||'공격'}! ${nm(t)}에게 ${dm}${rm?`, ${nm(rm)}에게 ${dm2}`:''}의 피해.${cr?' 제대로 들어갔다!':''}${e>=EGOOD?' 속성 상성이 좋다!':e<=EBAD?' 속성 상성이 나쁘다…':''}`);await sleep(620);\n if(fell&&t.hp>0){snd('faint');await msg(`${nm(fell)}${j(nm(fell),'이','가')} 쓰러졌다. 나루는 땅으로 내려섰다.`,900)}")
# 떠오르는 숫자의 높이를 따로 줄 수 있다 (탄 펫이 받은 피해는 조금 아래)
rep("g.strokeText(f.t,b.x,b.y-50-k*26);g.fillStyle=f.c;g.fillText(f.t,b.x,b.y-50-k*26)}", "g.strokeText(f.t,b.x,b.y-50-k*26+(f.dy||0));g.fillStyle=f.c;g.fillText(f.t,b.x,b.y-50-k*26+(f.dy||0))}if(B.gm&&tm-B.gm.t0<700&&UISK.fx_gang){const b=bx(B.gm.u),k=(tm-B.gm.t0)/700;g.globalAlpha=k<.7?1:Math.max(0,(1-k)/.3);uiDraw(g,'fx_gang',b.x-40,b.y-110-k*8,80,40);g.globalAlpha=1}")
# 탄 펫의 자리와 HP 막대
rep("B.pets.push(q)}place();ui();", "B.pets.push(q)}rideBox();place();ui();")
# 탄 동안에는 나루와 탄 펫의 막대를 바짝 붙여 두 줄로 놓고 숫자를 막대 오른쪽에 적는다 (아래 설명 창에 가리지 않게)
rep("g.textAlign='center';g.lineWidth=3;g.strokeStyle='#2b1a10';g.fillStyle='#fff';g.strokeText(t,b.x,top+bh+10);g.fillText(t,b.x,top+bh+10)}",
    "const rd=u==S.hero&&B.rp,tx=rd?x+bw+3:b.x,ty=rd?top+bh/2+3.5:top+bh+10;g.textAlign=rd?'left':'center';if(rd)g.font='bold 9px '+FONT;g.lineWidth=3;g.strokeStyle='#2b1a10';g.fillStyle='#fff';g.strokeText(t,tx,ty);g.fillText(t,tx,ty);g.textAlign='center';if(rd)bBarRide(B.rp,b,top+bh+4)}")
# HP 막대 옆 속성: 글자는 지수화풍, 둘째 속성도 작게
rep("g.fillText(s.el[0],ex,ey+4)}}}", "g.fillText(ELN[s.el],ex,ey+4)}if(s.ea)bEl2(s,ex,ey)}}")
# 합동 공격: 차례를 정한 뒤 묶고, 차례가 오면 함께 친다
rep("acts.sort((a,b)=>b.s-a.s);", "acts.sort((a,b)=>b.s-a.s);gangPlan(acts);")
rep("   const tf=()=>a.tg&&a.tg.hp>0?a.tg:pick(alive());",
    "   if(a.used)continue;{const gm=gangNow(a);if(gm){for(const b of gm)b.used=1;await gang(gm.map(b=>b.u),a.tg);continue}}\n   const tf=()=>a.tg&&a.tg.hp>0?a.tg:pick(alive());")
# 회복 기술은 탄 펫도 살핀다
rep("if(kd.h){const al=bAl().sort((p,q)=>p.hp/st(p).mhp-q.hp/st(q).mhp)[0],", "if(kd.h){const al=[...bAl(),...bRp()].sort((p,q)=>p.hp/st(p).mhp-q.hp/st(q).mhp)[0],")
# 경험치: 쓰러뜨린 쪽이 받는다
rep("const ups=gain(hero,xp);S.pets.forEach(p=>{if(p.hp>0)ups.push(...gain(p,B.pets.includes(p)||p==B.rp?xp:Math.round(xp/2)))});if(ups.length)snd('level');hud();await resultWin({foes,xp,sh,got,herb,ups})}",
    "const xs=xpShare(),ups=[];for(const[u,x]of xs){const dn=u.hp<=0;ups.push(...gain(u,x));if(dn)u.hp=0}if(ups.length)snd('level');hud();await resultWin({foes,xp,sh,got,herb,ups,xs:xs.map(([u,x])=>[nm(u),x])})}")
rep("row('경험치','+'+o.xp);", "row('경험치',o.xs?o.xs.filter(q=>q[1]>0).map(([n,x])=>`${n} +${x}`).join(' · ')||'없음':'+'+o.xp);")
# 길들이기: 어느 레벨이든 고를 수 있고, 확률에 레벨 보정이 들어가고, 길들인 짐승은 레벨 그대로 (야생에서 자란 몫은 덜 쳐 준다)
rep("const c=alive().filter(f=>f.lv==1);if(!c.length){await msg('다 자란 짐승은 사람을 따르지 않는다. Lv1인 어린 짐승만 길들일 수 있다.',1200);continue}const t=await pickFoe(c);", "const t=await pickFoe();")
rep("if(Math.random()<SP[t.id].cap*(ACC[hero.acc]?.c||1)*(1.3-t.hp/st(t).mhp)){const m={id:t.id,lv:1,g:t.g,xp:0};const q=st(m);", "if(Math.random()<capRate(t)){const m=tamed(t);const q=st(m);")
rep("새 동료가 되었다. (자질 ${grade(m)})`,1500);", "새 동료가 되었다. (Lv${m.lv} · 자질 ${grade(m)})`,1500);await msg(m.wl?'야생에서 자란 짐승이라 Lv1부터 키운 것보다는 약하다.':'처음 능력치 · '+v0Txt(m),1500);")
rep("if(!S.pets.length&&alive().some(f=>f.lv==1)&&S.tips.fight&&tipNow!='fight')tip('tame');", "if(!S.pets.length&&!boss&&S.tips.fight&&tipNow!='fight')tip('tame');")
rep("tame:'Lv1 짐승은 길들일 수 있습니다. HP를 반 아래로 줄인 다음 「포획」을 누르세요. 약할수록 잘 됩니다.'", "tame:'짐승은 길들일 수 있습니다. HP를 줄인 다음 「포획」을 누르세요. HP가 적고 내 레벨이 높을수록 잘 됩니다.'")
# 이야기 속 설명도 새 규칙에 맞춘다
rep("'초원에서 Lv1 어린 짐승을 길들여 촌장에게 돌아가자.'", "'초원에서 짐승을 길들여 촌장에게 돌아가자.'")
rep("'촌장: 초원에서 어린 짐승 한 마리를 길들여 오너라. 다 자란 짐승은 사람을 따르지 않으니, Lv1인 어린 녀석을 찾아야 한다.'", "'촌장: 초원에서 짐승 한 마리를 길들여 오너라. 다 자란 짐승도 따르지만, Lv1인 어린 녀석부터 키워야 가장 튼튼하게 자란단다.'")
rep("싸움에서 Lv1 짐승을 약하게 만든 뒤 「포획」을 고르면 된다.", "싸움에서 짐승을 약하게 만든 뒤 「포획」을 고르면 된다.")
rep("걷다 보면 짐승을 만날 게다. Lv1인 어린 녀석을 노리거라.", "걷다 보면 짐승을 만날 게다. 약하게 만든 뒤 손을 내밀거라.")
rep("'조련사: 짐승에게는 네 가지 기운이 있어. 땅은 물을, 물은 불을, 불은 바람을, 바람은 땅을 이기지.','조련사: 길들일 수 있는 건 Lv1 어린 짐승뿐이야. 어릴 때부터 키운 아이는 자질에 따라 쑥쑥 자라지.'",
    "'조련사: 짐승에게는 지, 수, 화, 풍 네 속성이 있어. 지는 수를, 수는 화를, 화는 풍을, 풍은 지를 이기지. 두 속성이 섞인 짐승도 많아.','조련사: 다 자란 짐승도 길들일 수 있지만 야생에서 자란 만큼은 힘이 덜 붙어. Lv1 어릴 때부터 키운 아이가 자질에 따라 가장 세게 자라지.'")
rep("세 마리만 물리쳐 줘. 바람의 기운은 땅에, 땅의 기운은 물에 강하다는 걸 잊지 말고.", "세 마리만 물리쳐 줘. 풍은 지에, 지는 수에 강하다는 걸 잊지 말고.")
rep("'노점 주인: 땅, 물, 불, 바람. 네 기운의 짐승과 모두 벗이 된 사람이 있다던데, 정말일까?'", "'노점 주인: 지, 수, 화, 풍. 네 속성의 짐승과 모두 벗이 된 사람이 있다던데, 정말일까?'")
rep("t:'네 기운의 짐승을 모두 길들여 보기'", "t:'네 속성의 짐승을 모두 길들여 보기'")
# 자동 사냥의 「처음 보는 짐승은 직접」: 레벨을 가리지 않는다
rep("const f=foes.find(f=>f.lv==1&&!S.dex[f.id]);if(!f)return;B.man=1;ui();", "const f=foes.find(f=>!S.dex[f.id]);if(!f)return;B.man=1;ui();")
rep("await msg(`아직 길들여 보지 못한 어린 ${SP[f.id].n}", "await msg(`아직 길들여 보지 못한 ${SP[f.id].n}")
rep("· 처음 보는 어린 짐승: ${o.tame?'직접 싸운다':'그냥 싸운다'}", "· 처음 보는 짐승: ${o.tame?'직접 싸운다':'그냥 싸운다'}")
rep("`어린 짐승 ${o.tame?'그냥 싸우기':'직접 싸우기'}`", "`처음 보는 짐승 ${o.tame?'그냥 싸우기':'직접 싸우기'}`")

# ---------- 자동 사냥 ----------
rep("const autoTg=(u,al)=>{const e=st(u).el;let b=null,bv=1e9;for(const f of al){const v=f.hp/(e?emul(e,SP[f.id].el):1);",
    "const autoTg=(u,al)=>{const e=st(u).ea;let b=null,bv=1e9;for(const f of al){const v=f.hp/(e?emul2(e,eaOf(f.id)):1);")
rep("// 누구를 노릴까: 남은 HP가 적고 기운의 상성이 좋은 상대", "// 누구를 노릴까: 남은 HP가 적고 속성 상성이 좋은 상대")
rep("{const p=B.pets.find(p=>p.hp>0&&p.hp<st(p).mhp*.3);if(p)return{t:'item',it:'herb',tg:p}}", "{const p=[...B.pets,...bRp()].find(p=>p.hp>0&&p.hp<st(p).mhp*.3);if(p)return{t:'item',it:'herb',tg:p}}")
rep("team=[S.hero,...B.pets].filter(u=>u.hp>0);", "team=[S.hero,...B.pets,...bRp()].filter(u=>u.hp>0);")

# ---------- 탑승 안내, 예전 저장 옮기기 ----------
rep("타고 있는 동안 동료의 힘과 기운이 나루에게 더해지고 걸음이 빨라진다. 대신 동료는 따로 싸우지 않는다.",
    "타고 있는 동안 동료의 공격력과 방어력 일부, 속성이 나루에게 더해지고 걸음이 빨라진다.\\n싸움에서는 함께 싸우고, 맞으면 나루와 동료가 피해를 나눠 받는다.")
rep("function boot(){fixPets();fixHunt();", "function boot(){fixPets();fixGrow();fixHunt();")

# ---------- 화면: 목표는 오른쪽 위 작은 지도 아래, 싸움 중의 자동 칩은 오른쪽 아래 ----------
rep('<button id="goal" class="chip" aria-label="목표와 부탁 보기"></button><div id="tip" role="status" hidden>', '<div id="tip" role="status" hidden>')
rep('\n<div id="joy" aria-hidden="true">', '\n<button id="goal" class="chip" aria-label="목표와 부탁 보기"></button>\n<div id="joy" aria-hidden="true">')
rep("</style>", """/* --- 2026-12-24 사용자 요청: 목표는 오른쪽 위 작은 지도 아래 빈 자리에 여러 줄로, 싸움 중의 자동 칩은 오른쪽 아래에 --- */
#goal{position:absolute;right:calc(var(--sr) + 10px);top:calc(var(--st) + 14px + max(46px,60px*var(--k)));width:min(184px,25%);max-width:none;min-height:0;padding:6px 10px;text-align:left;white-space:normal;word-break:keep-all;font-size:12px;line-height:1.4;pointer-events:auto}
#ui.bt #auto,#ui.bt.nar #auto{left:auto;top:auto;right:calc(var(--sr) + 12px);bottom:calc(var(--sb) + 10px)}
/* 싸움 중 아래 설명 창: 오른쪽 아래 자동 칩(--cw: 칩 너비와 오른쪽 여백)을 가리지 않게 좁은 화면에서는 왼쪽으로 붙는다 */
#ui.bt #dlg{--cw:100px;--dw:min(460px,calc(100% - var(--sl) - var(--sr) - var(--cw) - 20px));width:var(--dw);left:min(50%,calc(100% - var(--sr) - var(--cw) - 8px - var(--dw)/2))}
/* 탐험 중 알림과 도움말은 오른쪽 목표 판보다 위에 그려서 「알겠어요」 단추가 가리지 않게 한다 */
#ui:not(.bt) #mid{z-index:1}
/* 상태 창의 성장 점수: 내리기와 올리기 단추 두 개가 한 줄에 들어가게 조금 작게, 아래에 되돌리기와 저장 */
#win .stat.two{grid-template-columns:auto 1fr auto auto;gap:4px 6px}
#win .stat.two .rbtn{width:38px;height:38px}
#win .stat.two b{white-space:nowrap;min-width:0;overflow:hidden}
@media(max-width:620px){#win .stat.two{gap:4px 5px}#win .stat.two .rbtn{width:34px;height:34px}}
#win .ptbtn{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
#win .ptbtn button{min-height:38px;padding:2px 8px}
</style>""")

# ---------- 검토에서 나온 것 ----------
# 부탁 「네 속성의 짐승」: 길들인 종 가운데 그 속성을 조금이라도 가진 종이 있으면 채운 것으로 본다 (대표 속성이 바뀐 종 때문에 예전 저장의 진행이 줄지 않게)
rep("prog:()=>[new Set(Object.keys(S.dex).map(k=>SP[k].el)).size,4]", "prog:()=>{const d=Object.keys(S.dex).filter(k=>SP[k]);return[ELK.filter((e,i)=>d.some(k=>eaOf(k)[i]>0||EL0[k]==e)).length,4]}")
# pet 칸이 있는 패키지에서 바깥에 적은 elements 도 넘긴다
rep("specNorm({name:r.name,element:r.element,", "specNorm({name:r.name,element:r.element,elements:r.elements,")
rep("'네 기운 구슬과 조개 200개를 받았다!'", "'네 속성 구슬과 조개 200개를 받았다!'")
rep("bead:{n:'네 기운 구슬',", "bead:{n:'네 속성 구슬',")
# 부탁 「Lv8까지 키우기」: 야생에서 높은 레벨로 잡은 개체는 잡은 뒤 한 레벨이라도 올라야 센다
rep("prog:()=>[Math.min(8,Math.max(0,...S.pets.map(p=>p.lv))),8]", "prog:()=>[Math.min(8,Math.max(0,...S.pets.map(p=>p.wl&&p.lv<=p.wl?0:p.lv))),8]")
# 도움말의 상성 설명
rep("'땅은 물에, 물은 불에, 불은 바람에, 바람은 땅에 강합니다.'", "'속성은 지, 수, 화, 풍 네 가지입니다. 지는 수에, 수는 화에, 화는 풍에, 풍은 지에 강합니다. 두 속성이 섞인 짐승은 수치만큼 따집니다.'")
# 바탕 종을 빌리는 새 펫(그림만 바꾼 펫)도 지수화풍 이름과 elements 를 받는다
rep("o.sp={n:String(r.name||nm0).slice(0,8),base:b,el:EL[r.element]?r.element:SP[b].el};if(r.element&&!EL[r.element])o.warn.push('element는 땅, 물, 불, 바람 중 하나여야 한다. 바탕 종의 기운을 쓴다.')}",
    "{const e0=ELA[r.element]||r.element,ea1=eaRead(r.elements,o.warn);o.sp={n:String(r.name||nm0).slice(0,8),base:b,el:EL[e0]?e0:SP[b].el};if(ea1)o.sp.ea=ea1;if(r.element&&!EL[e0])o.warn.push('element는 지, 수, 화, 풍 (또는 땅, 물, 불, 바람) 중 하나여야 한다. 바탕 종의 속성을 쓴다.')}}")
rep("SP[id]={...b,n:sp.n||b.n,el:EL[sp.el]?sp.el:b.el,custom:sp.base};", "SP[id]={...b,n:sp.n||b.n,...spEl(sp,b),custom:sp.base};")
rep("if(SP[it.key])Object.assign(SP[it.key],{n:q.sp.n,el:q.sp.el});", "if(SP[it.key])Object.assign(SP[it.key],{n:q.sp.n,...spEl(q.sp,SP[q.sp.base]||SP[it.key])});")
rep("for(const k in EL)opt(nel,k,k);", "for(const k in EL)opt(nel,k,ELN[k]);")
rep("lb('기운',nel)", "lb('속성',nel)")

# 성장 점수가 있을 때는 가운데 칸(능력치와 단추)을 넓게 잡고, 그래도 값이 넘치면 짧은 표기로 바꾼다
rep("C=cols('minmax(130px,170px)','minmax(170px,1fr)','minmax(190px,1.15fr)')", "C=S.hero.pts>0?cols('minmax(112px,170px)','minmax(196px,1.3fr)','minmax(170px,1fr)'):cols('minmax(130px,170px)','minmax(170px,1fr)','minmax(190px,1.15fr)')")
rep("R.append(kv,sk);C.append(L,M,R);w.append(C)};draw()}", "R.append(kv,sk);C.append(L,M,R);w.append(C);for(const v of w.querySelectorAll('.stat.two b'))if(v.scrollWidth>v.clientWidth+1)v.textContent=v.dataset.s};draw()}")
# 자동 칩의 긴 글을 줄인다 (오른쪽 아래에서 설명 창과 겹치지 않게)
rep("e.textContent=!AUTO.on?'자동':B&&B.man?'자동 잠깐 멈춤':'자동 중'}", "e.textContent=!AUTO.on?'자동':B&&B.man?'자동 멈춤':'자동 중'}")
# 이야기 속 남은 예전 속성 이름
rep("불의 짐승에게는 물의 벗이 힘이 될 게다.", "화 속성 짐승에게는 수 속성의 벗이 힘이 될 게다.")
rep("물의 벗을 앞세우고 큰 약초를", "수 속성의 벗을 앞세우고 큰 약초를")
rep("Lv12쯤 자란 뒤에 물의 벗을 데리고,", "Lv12쯤 자란 뒤에 수 속성의 벗을 데리고,")

# 자동 사냥을 멈출 때 알리는 경험치는 나루가 실제로 받은 몫이다
rep("AUTO.xp+=xp;", "AUTO.xp+=(B.kx&&B.kx.get(hero))||0;")
# 같은 차례에 먼저 쓰러진 탄 펫에게 회복약을 쓰려던 차례는 약을 쓰지 않고 넘긴다 (탄 펫은 이번부터 다치므로 새로 생긴 경우다. 싸움에 나선 펫과 나루는 예전 동작 그대로 둔다)
rep("else if(a.t=='item')await msg(useItem(a.it,a.tg),850);", "else if(a.t=='item'){if(HEAL[a.it]&&a.tg.hp<=0&&a.tg!=hero&&!B.pets.includes(a.tg))await msg(`${nm(a.tg)}${j(nm(a.tg),'은','는')} 이미 쓰러져 있어 약을 쓰지 못했다.`,800);else await msg(useItem(a.it,a.tg),850)}")

# ---------- 이번 화면 요소에 쓰는 선택 UI 그림 (없으면 지금 모양 그대로) ----------
# icon_plus / icon_minus: 성장 점수 + − 단추 위 그림. mark_mount: 탄 펫 HP 막대 옆 표식. fx_gang: 합동 공격 때 적 위에 잠깐 뜨는 그림.
rep("mat_cinder:['c',96,96],mat_flint:['c',96,96]\n};", "mat_cinder:['c',96,96],mat_flint:['c',96,96],\n icon_plus:['c',96,96],icon_minus:['c',96,96],mark_mount:['c',72,72],fx_gang:['i',320,160]\n};")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
