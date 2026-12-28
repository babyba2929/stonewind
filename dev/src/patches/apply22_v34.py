"""2026-12-25 v3.4: 도감, 진화와 친밀도, 상태 이상과 보스 패턴, 장비와 제작, 지역 콘텐츠, 2·3장 줄거리, 사신수.
쓰는 법: python3 apply22_v34.py <고치기 전 index.html> <고친 뒤 index.html>   (apply21_balance.py 다음 단계)
- 새 코드는 이 폴더의 v34_*.js 에 읽기 편한 형태로 있고, 「시작」 구획 바로 앞에 차례로 끼워 넣는다.
- 기존 코드는 아래의 "원래 글자 -> 새 글자" 바꾸기로만 고친다. 바꿀 자리를 정확히 n번 찾지 못하면 멈춘다.
- 표로 고치는 값은 game/data/v34_data.js (window.V34)."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---- 자료 파일 ----
rep('<script src="data/balance.js"></script>', '<script src="data/balance.js"></script>\n<script src="data/v34_data.js"></script>')

# ---- 1. 기존 오류 ----
# 시험용 지급을 없앤다 (이미 받은 펫은 저장에 그대로 남는다)
rep("const GIFTS={t1:['lion_gold','dino_blue']};", "const GIFTS={};")
# 지역 레벨 표기를 하나로: 지도 창과 지역에 들어설 때의 알림 모두 "권장 Lv 낮은~높은"
rep("`짐승 Lv${M.enc.lv[0]}~${M.enc.lv[1]+(t?t.max:0)}`", "`권장 Lv${M.enc.lv[0]}~${M.enc.lv[1]}`")
rep("` · 짐승 Lv${M.enc.lv[0]}~${M.enc.lv[1]}`", "` · 권장 Lv${M.enc.lv[0]}~${M.enc.lv[1]}`")
# 낮은 화면에서 지도 창의 아래 단추가 잘리지 않게
rep("ol.style.maxHeight='calc(var(--H) - 210px)'", "ol.style.maxHeight='max(64px,calc(var(--H) - 268px))'")
# 자동 이동: 레벨이 높은 이웃 지역 가까이로 가지 않는다
rep("near(x,y)||(M.land&&zkey(x,y)!=S.map))continue;", "near(x,y)||(M.land&&(zkey(x,y)!=S.map||zEdge(x,y))))continue;")

# ---- 2. 성장 ----
rep("const need=l=>Math.round(18*l**1.6);", "const need=l=>Math.round(18*l**1.6*(1+Math.max(0,l-12)*.035));")
rep("u.lv<40", "u.lv<LVMAX")

# 장비 강화가 능력치에 들어간다, 지역 부탁과 사냥 의뢰가 목표 줄에 보인다
rep("u.a[1]+WEP[u.wep].v+(c.a||0)", "u.a[1]+wepV(u.wep)+(c.a||0)")
rep("u.a[2]+ARM[u.arm].v+(c.d2||0)", "u.a[2]+armV(u.arm)+(c.d2||0)")
rep("sideL0().concat(reqLines())", "sideL0().concat(reqLines(),window.V34W?q34Lines():[])")

# ---- 5. 전투 ----
rep("const sleep=ms=>new Promise(r=>setTimeout(r,reduce?Math.min(ms,150):ms));",
    "const sleep=ms=>new Promise(r=>setTimeout(r,(reduce?Math.min(ms,150):ms)/(B&&S.bs>1?S.bs:1)));")
rep("const skills=p=>{const s=SP[p.id];return[[s.sk,s.k1||'one',4,s.o1],...PSK[p.id].map(([n,k,o],i)=>[n,k,[7,11][i],o])]};",
    "const skills=p=>{const s=SP[p.id];return[[s.sk,s.k1||'one',4,s.o1],...PSK[p.id].map(([n,k,o],i)=>[n,k,[7,11][i],o]),...(window.V34ON?sk4(p.id):[])]};")
rep("const capRate=t=>Math.min(.95,SP[t.id].cap*", "const capRate=t=>Math.min(.95,capMod(t)*SP[t.id].cap*")
# hit: 상태에 따른 능력치, 빗나감, 치명타, 맞으면 잠에서 깬다, 상성 글
rep("async function hit(u,t,mult,label,pow){const a=st(u),d=st(t),e=", "async function hit(u,t,mult,label,pow){const a=bSt(u),d=bSt(t);if(bDodge(u,t,a,d))return bMiss(u,t,label);const e=")
rep("const cr=Math.random()<.08;if(cr)dm=Math.round(dm*1.5);if(bx(t).guard)", "const cr=Math.random()<bCrit(a,d);if(cr)dm=Math.round(dm*1.5);if(bx(t).guard)")
rep("t.hp=Math.max(0,t.hp-dm);if(t.hp<=0)bKill([u],t);", "t.hp=Math.max(0,t.hp-dm);bWake(t);if(t.hp<=0)bKill([u],t);")
rep("B.ft.push({u:t,t:'-'+dm,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});",
    "B.ft.push({u:t,t:'-'+dm,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});if(e>=EGOOD||e<=EBAD)B.ft.push({u:t,t:e>=EGOOD?'상성 좋음':'상성 나쁨',t0:now()+90,c:e>=EGOOD?'#ffe066':'#bcd',dy:-16});")
rep("(u.w?[.8,.8,.7,.6,.5][B.foes.length-1]||.5:1)", "(u.w?[.9,.85,.78,.7,.62][B.foes.length-1]||.6:1)", 2)
# battle: 보스마다 다른 글과 끝맺음, 패턴, 길들일 수 있는 보스
rep("B={foes,boss,area:opt.area||S.map,", "B={foes,boss,opt,bp:opt.bp||null,area:opt.area||S.map,")
rep("await msg(boss?'붉은 산의 주인 타오름이 덤벼든다!':", "await msg(boss?(opt.intro||'붉은 산의 주인 타오름이 덤벼든다!'):")
rep("if(boss){S.boss=true;await talk(['타오름은 불길을 거두고 깊은 잠에 빠져들었다.','동굴의 열기가 서서히 식어 간다. 촌장에게 돌아가자.'])}}",
    "if(boss){if(opt.onWin)await opt.onWin();else{S.boss=true;await talk(['타오름은 불길을 거두고 깊은 잠에 빠져들었다.','동굴의 열기가 서서히 식어 간다. 촌장에게 돌아가자.'])}}}")
rep("if(boss){S.bl=(S.bl||0)+1;await talk(['약초꾼: 타오름과 싸웠구나.", "if(boss&&!opt.id){S.bl=(S.bl||0)+1;await talk(['약초꾼: 타오름과 싸웠구나.")
rep("if(boss)await msg('타오름이 길을 막고 있다. 도망칠 수 없다!',800)", "if(boss)await msg(opt.id?'물러설 틈이 없다. 도망칠 수 없다!':'타오름이 길을 막고 있다. 도망칠 수 없다!',800)")
rep("if(boss){await msg('이 상대는 길들일 수 없다.',800);continue}", "if(boss&&!opt.cap){await msg(opt.nocap||'이 상대는 길들일 수 없다.',800);continue}")
rep("if(boss&&!foes[0].rage&&foes[0].hp>0", "if(boss&&!opt.id&&!foes[0].rage&&foes[0].hp>0")
rep("?2.1:1),hw=26+z*16", "?(B.opt&&B.opt.bz||2.6)*.81:1),hw=26+z*16")
rep("sc=u.hero?1.5:B.boss&&foe?2.6:1.25", "sc=u.hero?1.5:B.boss&&foe?(B.opt&&B.opt.bz||2.6):1.25")
# 차례: 기절·수면은 누구든, 적의 행동은 foeAct, 차례 끝에 독
rep("if(a.foe&&bx(u).stun){bx(u).stun=0;await msg(`${nm(u)}${j(nm(u),'은','는')} 비틀거리느라 움직이지 못했다.`,650);continue}", "if(await bSkip(u))continue;")
rep("if(a.t=='skill'){if(boss){for(const t of al)if(t.hp>0)await hit(u,t,1.1,SP[u.id].sk)}else await hit(u,pick(al),1.5,SP[u.id].sk)}else await hit(u,pick(al),1)}",
    "await foeAct(u,a,al,boss,opt)}")
rep("[hero,...S.pets,...foes,...bExU()].forEach(u=>bx(u).guard=0);", "await bRoundEnd(foes);[hero,...S.pets,...foes,...bExU()].forEach(u=>bx(u).guard=0);")
# 펫 기술: 강화(b), 새 종류
rep("else if(a.t=='pskill'){const[n,k]=a.k,kd=skd(a.k);if(kd.h){", "else if(a.t=='pskill'){const[n,k]=a.k,kd=skd(a.k);if(kd.b){await bBuff(u,n,kd.b)}else if(kd.h){")
rep("else if(k=='all'){for(const t of alive())await hit(u,t,kd.m,n,1)}", "else if(k=='all'||k=='storm'){for(const t of alive())await hit(u,t,kd.m,n,1)}")
rep("else if(k=='stun'&&t.hp>0){if(!boss&&Math.random()<.5){bx(t).stun=1;await msg(`${nm(t)}${j(nm(t),'이','가')} 비틀거린다!`,600)}}", "else if(SFX[k]&&t.hp>0)await bFx(u,t,k)")
rep("kd.h||q[1]=='all'?1:await pickFoe()", "kd.h||kd.b||q[1]=='all'||q[1]=='storm'?1:await pickFoe()")
# 나루의 기술: 강화, 상태 이상
rep("else if(s.all){for(const t of alive())await hit(u,t,s.m,s.n)}else await hit(u,tf(),s.m,s.n)}",
    "else if(s.buff){await bBuff(u,s.n,s.buff)}else if(s.all){for(const t of alive())await hit(u,t,s.m,s.n)}else{const t=tf();await hit(u,t,s.m,s.n);if(s.fx&&t.hp>0)await bFx(u,t,s.fx)}}")
rep("log(`나루는 ${nm(t)}에게 조심스레 손을 내밀었다…`)", "log(`나루는 ${nm(t)}에게 조심스레 손을 내밀었다… (될 가능성 ${Math.round(capRate(t)*100)}%)`)")

# ---- 6. 지도 위의 물체 (상자, 채집 자리, 돌비석 …): 사람 목록에 ob 칸을 가진 항목으로 넣는다 ----
rep("L.push({d:n.x+n.y,f:()=>{if(n.mon)mon(g,n.mon,cx,cy+6,1.9,-1,tm);", "L.push({d:n.x+n.y,f:()=>{if(n.ob){obDraw(g,n,cx,cy,tm);return}if(n.mon)mon(g,n.mon,cx,cy+6,n.ms||1.9,-1,tm);")
rep("const hy=n=>n.mon?112:", "const hy=n=>n.ob?64:n.mon?112:")
rep("for(const n of LNPC)dot(n.x,n.y,'#ffe066',3);", "for(const n of LNPC)if(!n.ob&&!(n.hide&&n.hide()))dot(n.x,n.y,'#ffe066',3);")
rep("for(const n of LNPC){const[X,Y]=at(n.x,n.y);if(inb(X,Y)){dot(X,Y,'#ffe066',7)", "for(const n of LNPC){if(n.ob||(n.hide&&n.hide()))continue;const[X,Y]=at(n.x,n.y);if(inb(X,Y)){dot(X,Y,'#ffe066',7)")
rep("for(const n of M.npcs)if(!(n.hide&&n.hide()))mark(n.x,n.y,'#ffe066',n.n);", "for(const n of M.npcs)if(!(n.hide&&n.hide()))mark(n.x,n.y,n.ob?'#9fe8ff':'#ffe066',n.ob?'':n.n);")
rep("x.fillStyle='#ffe066';x.fillRect(n.x*3,n.y*3,3,3)", "x.fillStyle=n.ob?'#9fe8ff':'#ffe066';x.fillRect(n.x*3,n.y*3,3,3)")

# ---- 새 코드 끼워 넣기 ----
MODS = ['v34_core.js', 'v34_battle.js', 'v34_items.js', 'v34_pets.js', 'v34_world.js', 'v34_ui.js']
code = '\n'.join(open(os.path.join(HERE, f), encoding='utf8').read() for f in MODS if os.path.exists(os.path.join(HERE, f)))
A = "/* ---------- 시작 ---------- */"
rep(A, code + '\n' + A)
open(dst, 'w', encoding='utf8').write(s)
print('apply22_v34 ok', len(s))
