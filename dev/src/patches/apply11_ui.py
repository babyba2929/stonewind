"""2026-12-24 인터페이스 개편: UI 그림 패키지(ui 묶음) 등록, 확정 시안 기준의 화면 배치, HP만 쓰기(기력 제거).
쓰는 법: python3 apply11_ui.py <고치기 전 index.html> <고친 뒤 index.html>
같은 폴더의 res_ui.js (UI 그림 엔진), res_ui2.css (새 배치와 단색 모양), res_hud.js (탐험 화면 단추), res_win2.js (창)을 함께 읽는다.
전투 배치(10대10, 양 팀 2열)는 apply12_battle.py 가 이어서 넣는다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
R = lambda f: open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


def _find(L, prefix):
    ix = [i for i, l in enumerate(L) if l.startswith(prefix)]
    assert len(ix) == 1, (prefix[:70], len(ix))
    return ix[0]


def cutl(prefix, new=None):
    """prefix 로 시작하는 한 줄을 지우거나(new 없음) new 로 바꾼다."""
    global s
    L = s.split('\n')
    i = _find(L, prefix)
    L[i:i + 1] = [] if new is None else [new]
    s = '\n'.join(L)


def cutr(a, b, new=None):
    """a 로 시작하는 줄부터 b 로 시작하는 줄 앞까지를 지우거나 new 로 바꾼다."""
    global s
    L = s.split('\n')
    i, k = _find(L, a), _find(L, b)
    assert i < k, (a[:50], b[:50])
    L[i:k] = [] if new is None else [new]
    s = '\n'.join(L)


# ================= 1. 파일과 화면 틀 =================
rep('<script src="data/art.default.js"></script>', '<script src="data/art.default.js"></script>\n<script src="data/ui.default.js"></script>')
# 예전 모양 규칙 가운데 새 배치와 부딪히는 것(왼쪽 위 이름 칩, 오른쪽 위 묶음, 오른쪽 아래 둥근 단추)은 지우고 res_ui2.css 가 새로 정한다
for p in ('#who{position:absolute', '#who:hover', '#who.low', '#who.dot::after', '#tr .col{', '#sh{padding', '#menuB{width:46px', '#menuB:hover'):
    cutl(p)
cutr('#act{position:absolute', '/* 대화창: 말할 때와 고를 때만 뜬다 */')
rep('</style>\n</head>', R('res_ui2.css') + '\n</style>\n</head>')
# 화면 요소: 왼쪽 위 이름 칩을 없애고, 위 가운데(지역 이름, 차례, 목표), 오른쪽 위(지도 단추, 작은 지도, 메뉴), 오른쪽 아래 단추, 아래 가운데 정보 띠
cutl('<button id="who" class="chip"')
cutl('<div id="mid">', '<div id="mid"><div id="loc"></div><div id="round" aria-live="polite"></div><button id="goal" class="chip" aria-label="목표와 부탁 보기"></button><div id="tip" role="status" hidden></div><div id="toast" role="status" hidden></div></div>')
cutl('<div id="tr">', '<div id="tr"><button id="mapB" aria-label="지도 보기"></button><canvas id="mini" role="button" tabindex="0" aria-label="지도 보기" width="60" height="42"></canvas><button id="menuB" aria-label="메뉴" aria-haspopup="true" aria-expanded="false"><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M5 8c6-2 16 2 22 0M5 16c6-2 16 2 22 0M5 24c6-2 16 2 22 0" fill="none" stroke="#f7eeda" stroke-width="3.2" stroke-linecap="round"/></svg></button></div>')
cutl('<div id="act">', '<div id="act"><button id="a0" class="rbtn big"></button><button id="a1" hidden></button><button id="a2" class="hbtn"></button><button id="a3" class="hbtn"></button><button id="a4" hidden></button><button id="a5" hidden></button><button id="b0" class="hbtn"></button><button id="b1" class="hbtn"></button><button id="b2" class="hbtn"></button></div>\n'
     '<button id="info" class="chip" aria-label="목표와 부탁 보기"><span id="sh"></span><span id="qi" hidden></span></button>')

# ================= 2. UI 그림 엔진과 가져오기 =================
rep("/* ---------- 내보내기와 가져오기 (ZIP) ----------", R('res_ui.js') + "\n\n/* ---------- 내보내기와 가져오기 (ZIP) ----------")
# 시작할 때 기본 인터페이스와 올린 인터페이스를 읽는다 (늦게 읽혀도 읽히는 대로 입힌다)
rep("return Promise.race([artLoad().then(()=>artDefault()),new Promise(r=>setTimeout(r,4000))])", "return Promise.race([Promise.all([artLoad().then(()=>artDefault()),uiLoad()]),new Promise(r=>setTimeout(r,4000))])")
# 리소스 패키지: resources 없이 ui 묶음만 있어도 읽는다
rep("if(man.format!='stonewind-pack'||!Array.isArray(man.resources))throw artErr('resource-pack.json의 format은 \"stonewind-pack\", resources는 목록이어야 한다.');if(man.resources.length>60)throw artErr('한 패키지에는 리소스를 60개까지만 담을 수 있다.');",
    "const hasUi=man.ui&&typeof man.ui=='object'&&Array.isArray(man.ui.items);if(man.format!='stonewind-pack'||!(Array.isArray(man.resources)||hasUi))throw artErr('resource-pack.json의 format은 \"stonewind-pack\" 이고, resources 목록이나 ui 묶음이 있어야 한다.');if(!Array.isArray(man.resources))man.resources=[];if(man.resources.length>60)throw artErr('한 패키지에는 리소스를 60개까지만 담을 수 있다.');")
rep("const seen={};for(const it of items)if(it.key){if(seen[it.key])it.err.push('같은 id가 패키지에 두 번 있다.');seen[it.key]=1}return{name:String(man.name||file.name||'리소스 패키지').slice(0,60),items}}",
    "const seen={};for(const it of items)if(it.key){if(seen[it.key])it.err.push('같은 id가 패키지에 두 번 있다.');seen[it.key]=1}return{name:String(man.name||file.name||'리소스 패키지').slice(0,60),items,ui:hasUi?await uiPackRead(man.ui,files):null}}")
# 미리보기: 인터페이스 항목 수, 항목별 그림, 오류와 주의
rep("const ok=P.items.filter(i=>i.q&&!i.err.length),bad=P.items.length-ok.length;say.textContent=`\"${P.name}\": ${P.items.length}개 중 ${ok.length}개를 등록할 수 있다.${bad?` ${bad}개는 오류가 있어 건너뛴다.`:''} 아직 아무것도 바뀌지 않았다.`;if(bad)say.classList.add('bad');",
    "const ok=P.items.filter(i=>i.q&&!i.err.length),UP=P.ui,uok=UP?UP.items.filter(i=>i.rec&&!i.err.length):[],tot=P.items.length+(UP?UP.items.length:0),bad=tot-ok.length-uok.length;say.textContent=`\"${P.name}\": ${tot}개 중 ${ok.length+uok.length}개를 등록할 수 있다.${UP?` (인터페이스 그림 ${uok.length}개 포함)`:''}${bad?` ${bad}개는 오류가 있어 건너뛴다.`:''} 아직 아무것도 바뀌지 않았다.`;if(bad)say.classList.add('bad');")
rep("for(const m of it.err)t.append(E('p','오류: '+m,'er'));for(const m of it.warn)t.append(E('p','주의: '+m,'wn'));b.append(c,t);list.append(b)}",
    "for(const m of it.err)t.append(E('p','오류: '+m,'er'));for(const m of it.warn)t.append(E('p','주의: '+m,'wn'));b.append(c,t);list.append(b)}\n"
    " if(UP){const h=E('h3',`인터페이스 그림 ${UP.items.length}개`);h.id='uipk';h.style.gridColumn='1/-1';list.append(h);for(const m of UP.warn)list.append(E('p','주의: '+m,'wn'));\n"
    "  for(const it of UP.items){const b=E('div',null,'box'),c=E('canvas'),t=E('div');c.width=c.height=96;c.style.background='#6f8f6a';if(it.im){const k=Math.min(92/it.im.naturalWidth,92/it.im.naturalHeight,2),x=c.getContext('2d');x.imageSmoothingEnabled=k<1;x.drawImage(it.im,48-it.im.naturalWidth*k/2,48-it.im.naturalHeight*k/2,it.im.naturalWidth*k,it.im.naturalHeight*k)}\n"
    "   const st=it.rec?UIST.filter(s=>it.rec[s]):[];t.append(E('b',it.id||'(id 없음)'),E('p',it.err.length?'등록 안 함':(UISK[it.id]&&!UISK[it.id].def?'올린 그림을 교체':'인터페이스 그림 등록')+(it.im?` · ${it.im.naturalWidth}×${it.im.naturalHeight}`:'')+(st.length?` · 상태 그림 ${st.join(', ')}`:''),it.err.length?'er':'okk'));for(const m of it.err)t.append(E('p','오류: '+m,'er'));for(const m of it.warn)t.append(E('p','주의: '+m,'wn'));b.append(c,t);list.append(b)}}")
rep("const go=E('button',`등록하기 (${ok.length}개)`);go.id='packok';go.disabled=!ok.length;go.onclick=async()=>{go.disabled=back.disabled=true;say.classList.remove('bad');say.textContent='등록하는 중…';const n=await packApply(ok);fixPets();hud();done(n)};",
    "const go=E('button',`등록하기 (${ok.length+uok.length}개)`);go.id='packok';go.disabled=!(ok.length+uok.length);go.onclick=async()=>{go.disabled=back.disabled=true;say.classList.remove('bad');say.textContent='등록하는 중…';const n=await packApply(ok)+await uiPackApply(UP);fixPets();hud();done(n)};")
# 리소스 관리 창: 인터페이스 칸(지금 쓰는 그림 수, 모두 되돌리기)
rep("w.append(acts,bk,E('p','올린 그림은 이 기기의 이 브라우저에만 저장되고", "w.append(acts,uiBox(E,tell),bk,E('p','올린 그림은 이 기기의 이 브라우저에만 저장되고")
# 백업 ZIP: 올린 인터페이스 그림을 함께 담고 다시 읽는다. 게임 본체 묶음에는 기본 인터페이스 파일도 넣는다
rep("files.push({name:'data/custom-resources.json',data:enc.encode(JSON.stringify(man,null,1))},", "uiExport(files,enc);files.push({name:'data/custom-resources.json',data:enc.encode(JSON.stringify(man,null,1))},")
rep("...(window.ART_DEFAULT?.items?['data/art.default.js',...Object.values(window.ART_DEFAULT.items).map(v=>v.file)]:[]),", "...(window.ART_DEFAULT?.items?['data/art.default.js',...Object.values(window.ART_DEFAULT.items).map(v=>v.file)]:[]),...(window.UI_DEFAULT?.items?['data/ui.default.js',...Object.values(window.UI_DEFAULT.items).flatMap(v=>[v.file,v.pressed,v.disabled,v.alert].filter(Boolean))]:[]),")
rep("assets/ : 개발자 메뉴에서 올린 그림 (리소스마다 한 장으로 이어 붙인 PNG)\\n", "assets/ : 개발자 메뉴에서 올린 그림 (리소스마다 한 장으로 이어 붙인 PNG). assets/ui/ 는 올린 인터페이스 그림\\ndata/ui-skin.json : 올린 인터페이스 그림의 기록 (9분할 여백, 글자색, 막대 자리)\\n")
rep("if(z['data/encounters.json'])try{const e=JSON.parse(dec.decode(z['data/encounters.json']));", "n+=await uiImport(z,dec);if(z['data/encounters.json'])try{const e=JSON.parse(dec.decode(z['data/encounters.json']));")

# ================= 3. 탐험 화면 =================
cutl('// 행동 단추 여섯 개. 지도: 공격(싸움 걸기)')
cutl("const AMAP=[['atk','공격']")
cutl("let actKey='';")
cutl('function actUI(){')
cutr('function ui(){', 'const ICON={', R('res_hud.js'))
cutl('function hud(){', "function hud(){if(S.ride){const p=activePet();if(!p||!canRide(p.id))S.ride=false}const h=S.hero,L=sideLines();$('loc').textContent=MAPS[S.map].n;$('loc').title=`동 ${S.x} 남 ${S.y}`;"
     "$('sh').textContent='조개 '+S.sh.toLocaleString('en-US');$('qi').textContent=L.length?'부탁 · '+L[0]:'';$('qi').hidden=!L.length;$('b0').classList.toggle('low',h.hp<st(h).mhp*.35);actKey='';actUI();miniKey=''}")
# 고르는 단추의 아이콘도 인터페이스 그림을 쓴다. 노릴 상대를 고를 때는 화면의 짐승을 누르게 하고 목록은 숨긴다(키보드 숫자키와 뒤로 단추는 그대로)
rep("b.className=opts.some(o=>o.ic)?'cmd':'';", "b.className=(opts.some(o=>o.ic)?'cmd':'')+(B&&B.tg?' tgm':'');")
rep("if(o.ic){e.innerHTML='<svg viewBox=\"0 0 32 32\" width=\"34\" height=\"34\" aria-hidden=\"true\">'+ICON[o.ic]+'</svg>';e.append(document.createElement('span'));e.lastChild.textContent=o.t}",
    "if(o.ic){e.append(uiIco(UIIC[o.ic],ICON[o.ic],28),mkEl('span',o.t))}")
# 단추 연결
cutl("[0,1,2,3,4,5].forEach(i=>press($('a'+i),", "[['a0',hunt],['a2',()=>sys(rideToggle)],['a3',interact],['b0',openWin],['b1',()=>sys(bagWin)],['b2',()=>sys(petMenu)]].forEach(([id,f])=>press($(id),()=>{audio();if(!B)later(f)}));")
rep("$('who').onclick=()=>later(openWin);$('goal').onclick=", "$('mapB').onclick=()=>later(()=>sys(mapWin));$('info').onclick=()=>later(()=>sys(questWin));$('goal').onclick=")
rep("else if(k=='r')later(()=>sys(rideToggle));", "else if(k=='r')later(()=>sys(rideToggle));else if(k=='p')later(()=>sys(petMenu));")
# 지도 위 표시: 목적지 화살표, 부탁 느낌표, 다음에 갈 곳 화살표
rep("g.fillStyle='rgba(0,0,0,.3)';el(g,cx,cy,9,4);g.fillStyle='#ffd21f';g.strokeStyle='#5a3a00';g.lineWidth=1.5;g.beginPath();g.moveTo(cx,cy-4-b);g.lineTo(cx-9,cy-18-b);g.lineTo(cx-3,cy-18-b);g.lineTo(cx-3,cy-28-b);g.lineTo(cx+3,cy-28-b);g.lineTo(cx+3,cy-18-b);g.lineTo(cx+9,cy-18-b);g.closePath();g.fill();g.stroke()}",
    "g.fillStyle='rgba(0,0,0,.3)';el(g,cx,cy,9,4);if(!(UISK.arrow_dest?uiDraw(g,'arrow_dest',cx-9,cy-28-b,18,24):uiDraw(g,'arrow_target',cx-9,cy-27-b,18,23))){g.fillStyle='#ffd21f';g.strokeStyle='#5a3a00';g.lineWidth=1.5;g.beginPath();g.moveTo(cx,cy-4-b);g.lineTo(cx-9,cy-18-b);g.lineTo(cx-3,cy-18-b);g.lineTo(cx-3,cy-28-b);g.lineTo(cx+3,cy-28-b);g.lineTo(cx+3,cy-18-b);g.lineTo(cx+9,cy-18-b);g.closePath();g.fill();g.stroke()}}")
rep("Y=cy-hy(n)-8;g.fillStyle=s=='ready'?'#4fbf5a':'#ffd21f';g.strokeStyle='#3a2416';g.lineWidth=2;g.beginPath();g.arc(cx,Y,10,0,7);g.fill();g.stroke();g.font='17px '+FONT;g.textAlign='center';g.fillStyle='#3a2416';g.fillText('!',cx,Y+6)}",
    "Y=cy-hy(n)-8;if(uiDraw(g,s=='ready'?'mark_quest_done':'mark_quest',cx-11,Y-11,22,22))continue;g.fillStyle=s=='ready'?'#4fbf5a':'#ffd21f';g.strokeStyle='#3a2416';g.lineWidth=2;g.beginPath();g.arc(cx,Y,10,0,7);g.fill();g.stroke();g.font='17px '+FONT;g.textAlign='center';g.fillStyle='#3a2416';g.fillText('!',cx,Y+6)}")
rep("g.rotate(an);g.fillStyle='#ffd21f';g.strokeStyle='#5a3a00';g.lineWidth=2;g.beginPath();g.moveTo(12,0);g.lineTo(-3,-11);g.lineTo(-3,-5);g.lineTo(-14,-5);g.lineTo(-14,5);g.lineTo(-3,5);g.lineTo(-3,11);g.closePath();g.fill();g.stroke();g.restore()}",
    "g.rotate(an);if(!uiDraw(g,'arrow_guide',-13,-11,26,22)){g.fillStyle='#ffd21f';g.strokeStyle='#5a3a00';g.lineWidth=2;g.beginPath();g.moveTo(12,0);g.lineTo(-3,-11);g.lineTo(-3,-5);g.lineTo(-14,-5);g.lineTo(-14,5);g.lineTo(-3,5);g.lineTo(-3,11);g.closePath();g.fill();g.stroke()}g.restore()}")

# ================= 4. 창 (가방, 상태, 펫, 지도, 목표) =================
cutr('function openWin(){', '/* ---------- 전투 ---------- */', '')
cutr('async function skillMenu(){', '// 누르는 즉시 반응하는 단추.')
cutr('const mkEl=(t,x,c)=>', 'async function sndMenu(){')
cutl('/* ---------- 가방 창과 지도 창 ---------- */', R('res_win2.js'))

# ================= 5. 기력을 없애고 HP만 쓴다 (전투 안쪽은 apply12_battle.py) =================
rep("hero:{hero:1,lv:1,xp:0,hp:44,mp:10,wep:'club'", "hero:{hero:1,lv:1,xp:0,hp:44,wep:'club'")
rep("return{mhp:44+5*l+5*u.a[0]+(c.h||0),mmp:10+3*l+(c.m||0),atk:", "return{mhp:44+5*l+5*u.a[0]+(c.h||0),atk:")
rep("*(u.w?.7:1)*(u.t?.hp||1)),mmp:6+2*l,atk:", "*(u.w?.7:1)*(u.t?.hp||1)),atk:")
rep("const s=st(m);m.hp=s.mhp;m.mp=s.mmp;return m}", "m.hp=st(m).mhp;return m}")
rep("u.hp+=n.mhp-o.mhp;u.mp+=n.mmp-o.mmp;let t=", "u.hp+=n.mhp-o.mhp;let t=")
rep("function healAll(){const h=S.hero,s=st(h);h.hp=s.mhp;h.mp=s.mmp;S.pets.forEach(p=>{const q=st(p);p.hp=q.mhp;p.mp=q.mmp})}", "function healAll(){S.hero.hp=st(S.hero).mhp;S.pets.forEach(p=>{p.hp=st(p).mhp})}")
rep("const KIND={one:{mp:4,m:1.6,d:'한 마리에게 강한 공격'},all:{mp:7,m:.85,d:'적 모두를 공격'},big:{mp:9,m:2.2,d:'한 마리에게 아주 강한 공격'},drain:{mp:6,m:1.3,d:'공격하고 준 피해의 절반만큼 회복'},stun:{mp:6,m:1.1,d:'공격하고 반쯤의 확률로 한 번 쉬게 한다'},mend:{mp:6,h:.35,d:'가장 다친 우리 편을 회복'}};",
    "const KIND={one:{m:1.6,d:'한 마리에게 강한 공격'},all:{m:.85,d:'적 모두를 공격'},big:{m:2.2,d:'한 마리에게 아주 강한 공격'},drain:{m:1.3,d:'공격하고 준 피해의 절반만큼 회복'},stun:{m:1.1,d:'공격하고 반쯤의 확률로 한 번 쉬게 한다'},mend:{h:.35,d:'가장 다친 우리 편을 회복'}};")
rep("const HSK=[{lv:3,n:'돌팔매',mp:4,tgt:1,m:1.6},{lv:6,n:'휩쓸기',mp:7,all:1,m:.9},{lv:9,n:'숨 고르기',mp:5,heal:.35}];", "const HSK=[{lv:3,n:'돌팔매',tgt:1,m:1.6},{lv:6,n:'휩쓸기',all:1,m:.9},{lv:9,n:'숨 고르기',heal:.35}];")
# 종 자료의 skills[].mp 는 예전 패키지와 맞추려고 읽기만 하고 쓰지 않는다
rep("if(s.mp!=null)o.mp=Math.round(num(s.mp,4,20,KIND[k].mp,`skills[${i}].mp`));return[", "return[")
rep("skills[{name,kind,power,mp}] (차례로 Lv4, 7, 11)", "skills[{name,kind,power}] (차례로 Lv4, 7, 11. 예전 자료의 mp 는 기력이 없어져 쓰지 않는다)")
# 기력수: 기력이 없어져 HP 80 회복약으로 쓴다 (사용자 결정, 2026-12-24 09:39Z). 약초 40, 기력수 80, 큰 약초 120. 상점 값은 그대로 30
# ITEM[k].off 는 쓸 수도 살 수도 없게 잠그는 칸이다. 지금은 켜진 아이템이 없다
rep("tonic:{n:'기력수',d:'기력 20 회복',p:30", "tonic:{n:'기력수',d:'HP 80 회복',p:30")
rep(" if(k=='tonic'){const v=Math.min(s.mmp-u.mp,20);u.mp+=v;return`${nm(u)}의 기력이 ${v} 회복되었다.`}\n", "")
rep("function useItem(k,u){snd('heal');S.inv[k]--;const s=st(u);\n if(k=='herb'||k=='big'){const v=Math.min(s.mhp-u.hp,k=='herb'?40:120);u.hp+=v;",
    "const HEAL={herb:40,tonic:80,big:120};\nfunction useItem(k,u){snd('heal');S.inv[k]--;const s=st(u);\n if(HEAL[k]){const v=Math.min(s.mhp-u.hp,HEAL[k]);u.hp+=v;")
# 자동 사냥도 기력수를 회복약으로 쓴다. 기력수가 없으면 예전과 똑같이 고른다 (70 넘게 다쳤으면 큰 약초, 아니면 약초)
rep("// 약초 고르기: 많이 다쳤거나 약초가 없으면 큰 약초\nconst autoHerb=u=>S.inv.big>0&&(st(u).mhp-u.hp>=70||!(S.inv.herb>0))?'big':S.inv.herb>0?'herb':'';",
    "// 회복약 고르기: 다친 만큼에 맞는 것부터 (110 넘게 큰 약초, 70 넘게 기력수, 그 아래 약초). 없으면 다음 것\nconst autoHerb=u=>{const d=st(u).mhp-u.hp;return(d>=110?['big','tonic','herb']:d>=70?['tonic','big','herb']:['herb','tonic','big']).find(k=>S.inv[k]>0)||''};")
rep("(u.hero||(S.inv.herb||0)+(S.inv.big||0)>2)){useItem(autoHerb(u),u);used++}", "(u.hero||(S.inv.herb||0)+(S.inv.tonic||0)+(S.inv.big||0)>2)){useItem(autoHerb(u),u);used++}")
rep("(남은 약초 ${S.inv.herb||0}, 큰 약초 ${S.inv.big||0})", "(남은 약초 ${S.inv.herb||0}, 기력수 ${S.inv.tonic||0}, 큰 약초 ${S.inv.big||0})")
rep("const ks=['herb','big','tonic','feather'].filter(k=>S.inv[k]>0);if(!ks.length){await msg('쓸 수 있는 도구가 없다.');return null}", "const ks=Object.keys(ITEM).filter(k=>S.inv[k]>0&&!ITEM[k].off);if(!ks.length){await msg('쓸 수 있는 아이템이 없다.');return null}")
rep(" log('어떤 도구를 쓸까?\\n'+ks.map(", " log('어떤 아이템을 쓸까?\\n'+ks.map(")
rep("const list=i==0?Object.entries(ITEM).map(([k,v])=>", "const list=i==0?Object.entries(ITEM).filter(e=>!e[1].off).map(([k,v])=>")
rep("// 장신구: 하나만 걸 수 있다. a 공격, d 방어, s 속도, h HP, m 기력, c 길들이기 확률 배수", "// 장신구: 하나만 걸 수 있다. a 공격, d2 방어, s 속도, h HP, c 길들이기 확률 배수")
rep("bead:{n:'네 기운 구슬',d:'방어 +4, 기력 +12',d2:4,m:12}", "bead:{n:'네 기운 구슬',d:'방어 +4',d2:4}")
rep("b.hp=Math.round(s.mhp*(1-Math.min(.4,.1*(S.bl||0))));b.mp=99;return b}", "b.hp=Math.round(s.mhp*(1-Math.min(.4,.1*(S.bl||0))));return b}")

# ================= 6. 안내 글을 새 화면에 맞춘다 =================
rep("pet:'새 동료입니다! 오른쪽 위 메뉴의 「동료」에서 자질과 기술을 볼 수 있습니다. 함께 싸우면 자랍니다.'", "pet:'새 동료입니다! 오른쪽 아래 「펫」에서 자질과 기술을 볼 수 있습니다. 함께 싸우면 자랍니다.'")
rep("level:'성장 점수를 얻었습니다. 왼쪽 위 이름을 누르고 + 를 눌러 올리세요.'", "level:'성장 점수를 얻었습니다. 오른쪽 아래 「캐릭터」를 누르고 + 를 눌러 올리세요.'")
rep("low:'HP가 얼마 없습니다. 오른쪽 위 메뉴의 「가방」에서 약초를 쓰거나 마을 약초꾼에게 돌아가세요.'", "low:'HP가 얼마 없습니다. 오른쪽 아래 「가방」에서 약초를 쓰거나 마을 약초꾼에게 돌아가세요.'")
rep("ride:'이 동료는 이제 탈 수 있습니다. 앞장세운 뒤 「탑승」을 눌러 보세요.'", "ride:'이 동료는 이제 탈 수 있습니다. 「펫」에서 동행으로 고른 뒤 「탑승」을 눌러 보세요.'")
rep("auto:'왼쪽 위 「자동」을 누르면 알아서 돌아다니며 사냥합니다.", "auto:'마을 밖에서 「사냥」 왼쪽의 「자동」을 누르면 알아서 돌아다니며 사냥합니다.")
rep("mkEl('li','「공격」 단추는 마을 밖에서 바로 싸움을 겁니다. 「대화」는 가까운 사람에게 말을 겁니다.')", "mkEl('li','「사냥」 단추는 마을 밖에서 바로 싸움을 겁니다. 「상호작용」은 가까운 사람에게 말을 겁니다.')")
rep("키보드: 방향키 이동, Space 대화, F 공격, R 탑승, C 상태, I 가방, M 지도, ", "키보드: 방향키 이동, Space 상호작용, F 사냥, R 탑승, C 캐릭터, I 가방, P 펫, M 지도, ")
# 자동 사냥: 기력이 없으니 기술은 언제나 쓸 수 있다. 싸움 밖에서 숨 고르기로 거듭 회복하던 것은 없앤다(약초로만 회복)
rep("const autoPay=(u,c)=>u.mp>=c,autoSpare=u=>u.mp>=st(u).mmp*.5;", "const autoPay=()=>true,autoSpare=()=>true;")
rep(" const hs=HSK.find(q=>q.heal);while(o.sk&&hs&&h.lv>=hs.lv&&autoPay(h,hs.mp)&&low(h)){const m=st(h).mhp;h.hp+=Math.min(m-h.hp,Math.round(m*hs.heal));h.mp-=hs.mp;used++}\n", "")

# 걸을 때도 이름판에는 지역 이름만 (좌표는 title 과 지도 창에)
rep("$('loc').textContent=`${M.n} · 동 ${S.x} 남 ${S.y}`;S.steps++;", "$('loc').textContent=M.n;$('loc').title=`동 ${S.x} 남 ${S.y}`;S.steps++;")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
