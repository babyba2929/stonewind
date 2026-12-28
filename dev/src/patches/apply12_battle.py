"""2026-12-24 전투 개편: 양 팀 2열(앞줄 5 + 뒷줄 5) 진형, 최대 10 대 10, HP 한 줄 막대, 전투 안의 기력 제거, ROUND 표시, 진형 시험 전투.
쓰는 법: python3 apply12_battle.py <고치기 전 index.html> <고친 뒤 index.html>   (apply11_ui.py 다음 단계)
같은 폴더의 res_battle2.js (진형, HP 막대, 시험 전투)를 함께 읽는다.
전투 규칙(피해 계산, 차례 순서, 포획, 도망, 보상, 자동 전투)은 그대로 두고 자리와 표시만 바꾼다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
R = lambda f: open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


def cutr(a, b, new):
    """a 로 시작하는 줄부터 b 로 시작하는 줄 앞까지를 new 로 바꾼다."""
    global s
    L = s.split('\n')
    ia = [i for i, l in enumerate(L) if l.startswith(a)]
    ib = [i for i, l in enumerate(L) if l.startswith(b)]
    assert len(ia) == 1 and len(ib) == 1 and ia[0] < ib[0], (a[:60], len(ia), len(ib))
    L[ia[0]:ib[0]] = [new]
    s = '\n'.join(L)


# ---------- 1. 지역마다 적이 서는 줄 규칙 (자료) ----------
rep("lv:[2,3],n:[1,3]},npcs:[]},", "lv:[2,3],n:[1,3],rows:['front']},npcs:[]},")
rep("lv:[3,5],n:[1,3]},npcs:[]},", "lv:[3,5],n:[1,3],rows:['front','front','mixed']},npcs:[]},")
rep("lv:[7,9],n:[2,3]},npcs:[{x:20,y:7,n:'타오름'", "lv:[7,9],n:[2,3],rows:['front','mixed','back']},npcs:[{x:20,y:7,n:'타오름'")

# ---------- 2. 사람 단위를 여럿 둘 수 있게 (시험 전투의 가상 인원) ----------
rep("if(u.hero){const m=S.ride&&activePet(),", "if(u.hero){const m=!u.vp&&S.ride&&activePet(),")
rep("const nm=u=>u.hero?'나루':(u.nick||u.name||SP[u.id].n);", "const nm=u=>u.hero?(u.vp&&u.name||'나루'):(u.nick||u.name||SP[u.id].n);")
rep("ha=!reduce&&!(u.hero&&B.rp),hs=!!u.hero,", "ha=!reduce&&!(u==S.hero&&B.rp),hs=!!u.hero,")

# ---------- 3. 진형 ----------
cutr("function place(){", "const now=()=>performance.now();", R('res_battle2.js'))

# ---------- 4. 싸움의 흐름: 기력 없이, 여러 사람, ROUND ----------
rep("async function battle(foes,boss){mode='battle';held=null;const hero=S.hero;", "async function battle(foes,boss,opt={}){mode='battle';held=null;const hero=S.hero;")
rep("B={foes,boss,area:S.map,ft:[],fx:[],rp:S.ride?activePet():null,pets:[]};AUTO.go=0;",
    "B={foes,boss,area:opt.area||S.map,ft:[],fx:[],rp:S.ride?activePet():null,pets:[],ex:opt.ex||[],test:opt.test,fm:opt.rows||bRows(boss),round:1,pmax:opt.pets||2};AUTO.go=0;")
rep("&&!B.pets.includes(q)&&B.pets.length<2)B.pets.push(q)}place();ui();", "&&!B.pets.includes(q)&&B.pets.length<B.pmax)B.pets.push(q)}place();ui();")
rep("log('누구를 노릴까? 화면의 짐승을 눌러도 된다.');", "log('노릴 상대를 누르자.');")
rep("  if(r=='win'){B.won=now();snd('win');", "  if(B.test)await msg(r=='win'?'시험 전투에서 이겼다.':r=='lose'?'시험 전투에서 졌다.':'시험 전투를 그만두었다.',700);\n  if(r=='win'&&!B.test){B.won=now();snd('win');")
rep("  if(r=='lose'){snd('lose');", "  if(r=='lose'&&!B.test){snd('lose');")
rep("  for(;;){if(autoOn()){ha=autoHero(alive());break}log(`나루의 차례. 무엇을 할까?`);", "  for(;;){if(autoOn()){ha=autoHero(alive());break}B.cur=hero;log(`나루의 차례. 무엇을 할까?`);")
rep("{t:'포획',ic:'cap'},{t:'도구',ic:'item'},{t:'도망',ic:'run'}],1);", "{t:'포획',ic:'cap'},{t:'아이템',ic:'item'},{t:'도망',ic:'run'}],1);")
rep("const k=await choose([...sk.map(s=>({t:`${s.n} (기력 ${s.mp})`,dis:hero.mp<s.mp})),'뒤로']);", "const k=await choose([...sk.map(s=>s.n),'뒤로']);")
rep("if(autoOn()){acts.push(autoPet(pet,alive()));break}log(`${nm(pet)}에게 무엇을 시킬까?`);", "if(autoOn()){acts.push(autoPet(pet,alive()));break}B.cur=pet;log(`${nm(pet)}에게 무엇을 시킬까?`);")
rep("const i=await choose(['공격',{t:pet.lv>=4?'기술':'기술 (Lv4)',dis:pet.lv<4||pet.mp<4},'방어',{t:'교체',dis:!others.length}],1);",
    "const i=await choose([{t:'공격',ic:'atk'},{t:pet.lv>=4?'기술':'기술 (Lv4)',ic:'skill',dis:pet.lv<4},{t:'방어',ic:'guard'},{t:'교체',ic:'swap',dis:!others.length}],1);")
rep("const k=await choose([...ks.map(q=>({t:`${q[0]} (기력 ${skd(q).mp})`,dis:pet.mp<skd(q).mp})),'뒤로']);", "const k=await choose([...ks.map(q=>q[0]),'뒤로']);")
rep("  alive().forEach(f=>acts.push({u:f,foe:1,t:(f.lv>=4&&f.mp>=4&&Math.random()<(boss?.4:.25))?'skill':'atk'}));",
    "  B.cur=null;for(const p of B.ex){if(p.u.hp>0)acts.push(exAct(p.u,alive()));if(p.pet&&p.pet.hp>0)acts.push(exAct(p.pet,alive()))}\n"
    "  alive().forEach(f=>acts.push({u:f,foe:1,t:(f.lv>=4&&Math.random()<(boss?.4:.25))?'skill':'atk'}));")
rep("   if(a.foe){const al=[hero,...B.pets.filter(q=>q.hp>0)];\n    if(a.t=='skill'){u.mp-=4;if(boss)", "   if(a.foe){const al=bAl();\n    if(a.t=='skill'){if(boss)")
rep("kd=skd(a.k);u.mp-=kd.mp;if(kd.h){const al=[hero,...B.pets].filter(q=>q.hp>0).sort(", "kd=skd(a.k);if(kd.h){const al=bAl().sort(")
rep("const s=a.sk;u.mp-=s.mp;if(s.heal)", "const s=a.sk;if(s.heal)")
rep("m.hp=Math.max(1,Math.round(q.mhp*t.hp/st(t).mhp));m.mp=q.mmp;t.cap=1;", "m.hp=Math.max(1,Math.round(q.mhp*t.hp/st(t).mhp));t.cap=1;")
rep("if(B.pets.length<2){B.pets.push(m);if(S.pets.length==1)S.act=0;place()}", "if(B.pets.length<B.pmax){B.pets.push(m);if(S.pets.length==1)S.act=0;place()}")
rep("  [hero,...S.pets,...foes].forEach(u=>bx(u).guard=0);\n  if(hero.hp<=0)return end('lose');if(!alive().length)return end('win')}}",
    "  [hero,...S.pets,...foes,...bExU()].forEach(u=>bx(u).guard=0);\n  if(hero.hp<=0)return end('lose');if(!alive().length)return end('win');B.round++;$('round').textContent='ROUND '+B.round}}")
rep('const ICON={"atk":', 'const ICON={"swap":"<path d=\\"M6 11h17l-4-4M26 21H9l4 4\\" fill=\\"none\\" stroke=\\"#f3e7cf\\" stroke-width=\\"3\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"/>","atk":')

# 자동 전투 (apply10): 기력이 없어 숨 고르기를 끝없이 쓸 수 있으므로, HP가 20% 아래로 내려가면 먼저 도망친다 (우두머리는 예전처럼 도망 없음)
rep("if(hs&&h.lv>=hs.lv&&autoPay(h,hs.mp))return{t:'skill',sk:hs};if(!B.boss&&h.hp<s.mhp*.3)return{t:'run'}}",
    "if(!B.boss&&h.hp<s.mhp*.2)return{t:'run'};if(hs&&h.lv>=hs.lv)return{t:'skill',sk:hs};if(!B.boss&&h.hp<s.mhp*.3)return{t:'run'}}")

# ---------- 5. 화면 배율과 그리기 ----------
cutr("const bZ=()=>Math.min(BZ,", "function drawBattle(tm){",
     "// 진형(B.box)이 다 보이게 배율과 가운데를 정한다. 위는 이름판, 아래는 안내 글 자리를 비운다\n"
     "const bSafe=()=>{const t=H*.05,bt=H*(W<600?.3:.14);return{x:W*.03,y:t,w:W*.94,h:H-t-bt}},bZ=()=>{if(!B||!B.box)return BZ;const q=B.box,a=bSafe();return Math.min(BZ,a.w/(q[2]-q[0]),a.h/(q[3]-q[1]))},"
     "bX=()=>{if(!B||!B.box)return W/2;const a=bSafe();return a.x+a.w/2-((B.box[0]+B.box[2])/2-360)*bZ()},bY=()=>{if(!B||!B.box)return H/2;const a=bSafe();return a.y+a.h/2-((B.box[1]+B.box[3])/2-250)*bZ()},BARS=[];")
rep("us=[...B.foes.filter(up),S.hero,...B.pets.filter(up)];", "us=[...B.foes.filter(up),S.hero,...B.pets.filter(up),...bExU().filter(up)];")
rep("z=u.hero?(B.rp?SP[B.rp.id].z:1):SP[u.id].z;", "z=u.hero?(u==S.hero&&B.rp?SP[B.rp.id].z:1):SP[u.id].z;")
rep("  if(u.hero){if(B.won){CA='victory';CAT=tm-B.won}if(B.rp)rider(g,B.rp,x,y,1.3,-1,3,tm,fl);else if(!fl)person(g,x,y,3,tm,PAL,false,1.5,false,-1,ps);CA=null}",
    "  if(B.cur==u&&pending&&!B.tg)bRing(b.x,b.y,z,'#8be34f');else if(B.tg&&B.tg.includes(u))bRing(b.x,b.y,z,'#ffd21f');\n"
    "  if(u.hero){if(B.won){CA='victory';CAT=tm-B.won}if(u==S.hero&&B.rp)rider(g,B.rp,x,y,1.3,-1,3,tm,fl);else if(!fl)person(g,x,y,3,tm,u.pal||PAL,false,HS,false,-1,ps);CA=null}")
# HP 막대 한 줄 (기력 줄 없음), 막기 고리
L = s.split('\n')
i0 = [i for i, l in enumerate(L) if l.startswith("  // HP와 기력은 발밑에.")]
i1 = [i for i, l in enumerate(L) if l.startswith("  if(b.guard){g.strokeStyle='rgba(255,255,255,.8)';")]
assert len(i0) == 1 and len(i1) == 1 and i1[0] == i0[0] + 4, (i0, i1)
L[i0[0]:i1[0] + 1] = [
    "  // HP는 발밑에 한 줄. 다른 그림에 가리지 않게 모두 그린 뒤에 그린다",
    "  BARS.push(()=>bBar(u,b,foe,s));",
    "  if(b.guard&&!uiDraw(g,'guard_ring',b.x-30,b.y-62,60,72)){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.ellipse(b.x,b.y-24,30,36,0,0,7);g.stroke()}}"]
s = '\n'.join(L)
# 고를 상대 위의 화살표: 그림(arrow_target)이 있으면 그것으로. 이름은 상대가 다섯 이하일 때만 적는다 (열 마리면 겹친다)
rep("g.fillStyle='#ffd21f';g.strokeStyle='#5a3a00';g.lineWidth=1.5;g.beginPath();g.moveTo(b.x,ty+14);g.lineTo(b.x-9,ty);g.lineTo(b.x-3,ty);g.lineTo(b.x-3,ty-9);g.lineTo(b.x+3,ty-9);g.lineTo(b.x+3,ty);g.lineTo(b.x+9,ty);g.closePath();g.fill();g.stroke();label(g,nm(u),b.x,ty-14)}",
    "if(!uiDraw(g,'arrow_target',b.x-10,ty-11,20,25.5)){g.fillStyle='#ffd21f';g.strokeStyle='#5a3a00';g.lineWidth=1.5;g.beginPath();g.moveTo(b.x,ty+14);g.lineTo(b.x-9,ty);g.lineTo(b.x-3,ty);g.lineTo(b.x-3,ty-9);g.lineTo(b.x+3,ty-9);g.lineTo(b.x+3,ty);g.lineTo(b.x+9,ty);g.closePath();g.fill();g.stroke()}if(B.tg.length<=5)label(g,nm(u),b.x,ty-14)}")

# ---------- 6. 개발자 메뉴: 진형 시험 전투 ----------
rep("const i=await choose(['리소스 관리','지역별 출현 설정','개발자 메뉴 숨기기','닫기']);if(i==0)await artWin();else if(i==1)await encWin();else if(i==2)devOn(0)}",
    "const i=await choose(['리소스 관리','지역별 출현 설정','진형 시험 전투','개발자 메뉴 숨기기','닫기']);if(i==0)await artWin();else if(i==1)await encWin();else if(i==2)await formTest();else if(i==3)devOn(0)}")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
