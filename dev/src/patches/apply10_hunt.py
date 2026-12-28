"""2026-12-24 재료, 재료 부탁, 사냥 결과 창, 자동 사냥을 index.html 에 넣는다.
쓰는 법: python3 apply10_hunt.py <apply9_dir8.py 로 만든 index.html> <고친 뒤 index.html>
같은 폴더의 hunt.js (새 코드, 읽기 편한 형태)를 함께 읽는다. 한 번에 다 만들려면 build.py 를 쓴다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
R = lambda f: open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---- 새 코드 한 묶음 (재료, 재료 부탁, 사냥 결과 창, 자동 사냥)
rep("/* ---------- 안내 ---------- */", R('hunt.js') + "\n\n/* ---------- 안내 ---------- */")

# ---- 저장: 재료(mat), 재료 부탁(rq), 자동 사냥 방식(ao), 이긴 싸움 수(bw). 예전 저장에는 기본값으로 채워진다
rep("ga:{},steps:0,tips:{},fb:{}});",
    "ga:{},steps:0,tips:{},fb:{},mat:{},rq:{a:[],h:{},c:{},d:{},p:0},ao:{sk:1,herb:1,young:1},bw:0});")
rep("function boot(){fixPets();", "function boot(){fixPets();fixHunt();")

# ---- 종 등록부: drops 칸 [{item, rate}]. 적지 않으면 바탕 종의 재료를 따른다
rep(" return{d,warn}}",
    " d.drop=Array.isArray(r.drops)?r.drops.filter(x=>{if(x&&MAT[x.item])return true;warn.push(`drops.item은 ${Object.keys(MAT).join(', ')} 중 하나여야 한다. 그 재료는 건너뛴다.`);return false}).slice(0,3).map(x=>[x.item,num(x.rate,0,1,.3,'drops.rate')]):null;\n"
    " return{d,warn}}")
rep(" PSK[id]=sk.slice(1).map(s=>[s[0],s[1],s[2]]);",
    " PSK[id]=sk.slice(1).map(s=>[s[0],s[1],s[2]]);DROP[id]=(d.drop||(d.base&&DROP[d.base])||[]).map(x=>[...x]);")

# ---- 화면: 「자동」 단추 하나 (기존 칩 모양). 지도에서는 이름 칩 아래, 전투에서는 왼쪽 위(좁은 화면은 왼쪽 아래)
rep("#mid{position:absolute;left:50%;",
    "#auto{position:absolute;left:calc(var(--sl) + 10px);top:calc(var(--st) + 58px);min-height:40px;padding:4px 14px}\n"
    "#auto[hidden]{display:none}\n"
    "#auto:hover,#auto:active{background:rgba(31,19,12,.8);color:#fff}\n"
    "#auto.run,#auto.run:hover{background:rgba(23,128,122,.9);border-color:#bff3ec;color:#fff}\n"
    "#mid{position:absolute;left:50%;")
rep("#joy,#act{visibility:hidden}",
    "#ui.bt #auto{top:calc(var(--st) + 8px)}\n"
    "#ui.bt.nar #auto{top:auto;bottom:calc(var(--sb) + 10px)}\n"
    "#ui.bt.nar #mid{bottom:calc(var(--sb) + 58px)}\n"
    "#joy,#act{visibility:hidden}")
rep('<button id="who" class="chip" aria-label="나루의 상태 보기"></button>',
    '<button id="who" class="chip" aria-label="나루의 상태 보기"></button>\n<button id="auto" class="chip" aria-pressed="false" hidden>자동</button>')
rep("function ui(){const idleM=mode==='map'&&!pending,U=$('ui');U.classList.toggle('bt',!!B);",
    "function ui(){const idleM=mode==='map'&&!pending,U=$('ui');U.classList.toggle('bt',!!B);U.classList.toggle('nar',stage.clientWidth<700);autoUI();")

# ---- 고르기(choose): 밖에서 닫을 수 있게 한다. top 이 참이면 전투의 맨 위 명령 고르기다
rep("function choose(opts){return new Promise(res=>{const b=$('btns');",
    "let chRes=null,chTop=false;\nfunction choose(opts,top){return new Promise(res=>{const b=$('btns');")
rep("e.onclick=()=>{snd('tap');b.textContent='';pending=null;ui();res(i)};b.append(e)});pending=b;ui()})}",
    "e.onclick=()=>{snd('tap');chRes=null;b.textContent='';pending=null;ui();res(i)};b.append(e)});chRes=()=>{chRes=null;b.textContent='';pending=null;ui();res(-1)};chTop=!!top;pending=b;ui()})}")
# 자동으로 싸울 때는 알림을 조금 짧게 보여 준다
rep("async function msg(t,ms=750){log(t);hud();await sleep(ms)}",
    "async function msg(t,ms=750){log(t);hud();await sleep(B&&autoOn()?ms*.6:ms)}")

# ---- 전투: 자동이면 명령을 알아서 고른다
rep("B={foes,boss,area:S.map,ft:[],fx:[],rp:S.ride?activePet():null,pets:[]};",
    "B={foes,boss,area:S.map,ft:[],fx:[],rp:S.ride?activePet():null,pets:[]};AUTO.go=0;")
rep("나타났다!`,1000);", "나타났다!`,1000);await autoMeet(foes,boss);")
rep("for(;;){log(`나루의 차례. 무엇을 할까?`);hud();", "for(;;){if(autoOn()){ha=autoHero(alive());break}log(`나루의 차례. 무엇을 할까?`);hud();")
rep("{t:'도구',ic:'item'},{t:'도망',ic:'run'}]);", "{t:'도구',ic:'item'},{t:'도망',ic:'run'}],1);if(i<0)continue;")
rep("if(pet.hp>0){for(;;){log(`${nm(pet)}에게 무엇을 시킬까?`);", "if(pet.hp>0){for(;;){if(autoOn()){acts.push(autoPet(pet,alive()));break}log(`${nm(pet)}에게 무엇을 시킬까?`);")
rep("'방어',{t:'교체',dis:!others.length}]);", "'방어',{t:'교체',dis:!others.length}],1);if(i<0)continue;")

# ---- 싸움에서 이겼을 때: 재료를 굴리고, 얻은 것을 사냥 결과 창 하나에 모아 보여 준다 (전에는 알림을 차례로 띄웠다)
rep("if(xp){S.sh+=sh;let t=`싸움에서 이겼다! 경험 ${xp}, 조개 ${sh}개를 얻었다.`;if(Math.random()<.18){S.inv.herb++;t+='\\n약초를 하나 주웠다.'}await msg(t,1100);",
    "if(xp){S.sh+=sh;S.bw++;const got=dropRoll(foes),herb=Math.random()<.18;if(herb)S.inv.herb++;if(AUTO.on){AUTO.n++;AUTO.xp+=xp;AUTO.sh+=sh;for(const k in got)AUTO.mt+=got[k]}await msg('싸움에서 이겼다!',700);")
rep("for(const u of ups){snd('level');await msg(u,1200)}}",
    "if(ups.length)snd('level');hud();await resultWin({foes,xp,sh,got,herb,ups})}")
rep("S.map='village';S.x=S.fx=4;S.y=S.fy=10;S.dir=0;healAll()}",
    "S.map='village';S.x=S.fx=4;S.y=S.fy=10;S.dir=0;healAll();autoSet(0,'싸움에서 져서 자동 사냥을 멈췄다.')}")
rep("foes.forEach(f=>delete f.nick);B=null;", "foes.forEach(f=>delete f.nick);B=null;AUTO.nx=now()+450;")

# ---- 지도: 가만히 서 있을 때 자동 사냥이 다음 걸음을 정한다. 직접 움직이면 자동을 끈다
rep("else if(held)stepTo(S.x+held[0],S.y+held[1],tm)}", "else if(held)stepTo(S.x+held[0],S.y+held[1],tm);else if(AUTO.on)autoStep(tm)}")
rep("JOY.addEventListener('pointerdown',e=>{if(jid!=null||e.button>0)return;e.preventDefault();",
    "JOY.addEventListener('pointerdown',e=>{if(jid!=null||e.button>0)return;e.preventDefault();autoSet(0);")
rep("cv.addEventListener('pointerdown',e=>{if(e.button>0)return;", "cv.addEventListener('pointerdown',e=>{if(e.button>0)return;if(resShut)return resShut();")
rep(" if(mode!='map')return;const M=MAPS[S.map],wx=x/ZM-cam.x,", " if(mode!='map')return;autoSet(0);const M=MAPS[S.map],wx=x/ZM-cam.x,")
rep("addEventListener('keydown',e=>{if(!$('art').hidden)return;const k=e.key.length==1?e.key.toLowerCase():e.key;",
    "addEventListener('keydown',e=>{if(!$('art').hidden)return;const k=e.key.length==1?e.key.toLowerCase():e.key;\n"
    " if(resShut){if(k=='Enter'||k==' '||k=='Escape'){e.preventDefault();resShut()}return}\n"
    " if(k=='q'&&$('menu').hidden&&!$('auto').hidden){autoTap();return}")
rep(" if(k in KD){held=KD[k];path=[];dest=null;e.preventDefault()}", " if(k in KD){autoSet(0);held=KD[k];path=[];dest=null;e.preventDefault()}")
rep("// 조이스틱: 화면에서 민 방향 여덟 가지를 칸 이동으로 바꾼다 (오른쪽부터 시계 방향)",
    "press($('auto'),autoTap);\n// 조이스틱: 화면에서 민 방향 여덟 가지를 칸 이동으로 바꾼다 (오른쪽부터 시계 방향)")

# ---- 마을 사람: 재료 부탁을 듣고 건넨다. 느낌표와 목표 창에도 나온다
rep("await n.f();if(mode=='talk'){mode='map';idle()}}", "await npcTalk(n);if(mode=='talk'){mode='map';idle()}}")
rep("if(S.map=='village')for(const k in SIDE){const s=sideOf(k);if(s!='new'&&s!='ready')continue;const n=M.npcs.find(q=>q.n==SIDE[k].who),[cx,cy]=iso(n.x,n.y),",
    "if(S.map=='village')for(const[who,s]of marks()){const n=M.npcs.find(q=>q.n==who);if(!n)continue;const[cx,cy]=iso(n.x,n.y),")
rep("const sideLines=()=>Object.keys(SIDE).filter(", "const sideLines=()=>sideL0().concat(reqLines()),sideL0=()=>Object.keys(SIDE).filter(")
# 가방 창에 가진 재료를 한 줄로 보여 준다
rep("w.append(mkEl('p',`조개 ${S.sh}개 · 향긋풀 ${S.fern}포기`,'note'));",
    "w.append(mkEl('p','재료 · '+(matText()||'아직 없다. 짐승을 물리치면 가끔 나온다.'),'note'),mkEl('p',`조개 ${S.sh}개 · 향긋풀 ${S.fern}포기`,'note'));")

# ---- 메뉴, 안내, 도움말
rep("['개발자',()=>sys(devMenu)]];", "['개발자',()=>sys(devMenu)],['자동 사냥',()=>sys(autoMenu)]];")
rep("ride:'이 동료는 이제 탈 수 있습니다. 앞장세운 뒤 「탑승」을 눌러 보세요.'};",
    "ride:'이 동료는 이제 탈 수 있습니다. 앞장세운 뒤 「탑승」을 눌러 보세요.',auto:'왼쪽 위 「자동」을 누르면 알아서 돌아다니며 사냥합니다. 다시 누르거나 직접 움직이면 멈춥니다.'};")
rep("if(p&&canRide(p.id)&&p.lv>=5&&!S.ride)tip('ride')}}", "if(p&&canRide(p.id)&&p.lv>=5&&!S.ride)tip('ride');else if(MAPS[S.map].enc&&S.bw>=3&&!AUTO.on)tip('auto')}}")
rep("Esc 메뉴, 숫자키로 고르기.'),", "Q 자동 사냥, Esc 메뉴, 숫자키로 고르기.'),"
    "mkEl('li','「자동」을 누르면 알아서 돌아다니며 사냥합니다. 다시 누르거나 직접 움직이면 멈춥니다. 메뉴의 「자동 사냥」에서 기술과 약초를 쓸지 정합니다.'),"
    "mkEl('li','짐승을 물리치면 가끔 재료가 나옵니다. 마을 사람이 찾는 재료를 가져다주면 보답을 받습니다. 가진 재료는 가방에서 볼 수 있습니다.'),")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
