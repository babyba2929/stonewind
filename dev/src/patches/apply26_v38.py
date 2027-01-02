"""2026-12-26 v3.8: 싸움에 들어가는 장면, 펫 탑승서, 쉬운 펫 이름, GPT 그림 172장의 자리.
쓰는 법: python3 apply26_v38.py <고치기 전 index.html> <고친 뒤 index.html>   (apply25_v37.py 다음 단계)
- 새 코드는 v38_enc.js(싸움에 들어가는 장면), v38_ride.js(펫 탑승서), 표로 고치는 숫자와 글은 game/data/v38_data.js 에 있다
- 기존 코드는 "원래 글자 -> 새 글자" 바꾸기로만 고친다. 바꿀 자리를 정확히 n번 찾지 못하면 멈춘다."""
import os, re, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---- 자료 파일 ----
rep('<script src="data/v37_data.js"></script>', '<script src="data/v37_data.js"></script>\n<script src="data/v38_data.js"></script>\n<script src="data/v38_sky.js"></script>\n<script src="data/v38_fam.js"></script>\n<script src="data/v38_kind.js"></script>\n<script src="data/v38_move.js"></script>\n<script src="data/v38_crowd.js"></script>\n<script src="data/v38_life.js"></script>\n<script src="data/v38_ring.js"></script>\n<script src="data/world45.js"></script>\n<script src="data/v38_shop.js"></script>\n<script src="data/v38_talk.js"></script>\n<script src="data/v38_fire.js"></script>\n<script src="data/v38_fire2.js"></script>\n<script src="data/v38_water.js"></script>\n<script src="data/v38_water2.js"></script>\n<script src="data/v38_earth.js"></script>\n<script src="data/v38_earth2.js"></script>\n<script src="data/v38_wind.js"></script>\n<script src="data/v38_wind2.js"></script>\n<script src="data/v38_wind3.js"></script>\n<script src="data/v38_earth3.js"></script>\n<script src="data/v38_water3.js"></script>\n<script src="data/v38_fire3.js"></script>\n<script src="data/v38_guest.js"></script>')

# ---- 싸움에 들어가는 장면 (v38_enc.js) ----
# 마주친 순간부터 마을 밖 음악을 멈춘다. 싸움 음악은 싸움터가 드러날 때 나온다
rep("TRK.hush=!!(k&&B&&B.won&&!TRK.pre);", "TRK.hush=!!(window.ENC38&&ENC38.on&&!TRK.pre||k&&B&&B.won&&!TRK.pre);")
rep("if(T.src&&!on)trkStop(T,TRK.hush?.6:", "if(T.src&&!on)trkStop(T,TRK.hush?(B?.6:.3):")
# 거대 보스의 처음 상태는 싸움이 만들어진 직후에 넣는다 (전에는 setTimeout 0)
rep("if(f.fx)setTimeout(()=>{if(B&&B.foes[0]==u)sfx(u)[f.fx]=99},0);", "")
rep("const r=await battle([u],true,{id:'g_'+id,giant:G,", "const r=await battle([u],true,{onStart:()=>{if(f.fx)sfx(u)[f.fx]=99},title:G.n,id:'g_'+id,giant:G,")

# ---- 부족 명성 (v38_fame.js) ----
rep("questWin=function(){return new Promise(r=>{let tab='q';", "questWin=function(){return new Promise(r=>{let tab=window.QTAB||'q';")
rep("for(const[k,t]of[['q','목표와 부탁'],['b','보스 정보'],['e','탐험 기록']])", "for(const[k,t]of[['q','목표와 부탁'],...(FM38?[['f','부족 명성']]:[]),['b','보스 정보'],['e','탐험 기록']])")
rep("else if(tab=='b'){row('타오름',", "else if(tab=='f')fameTab(box,draw);else if(tab=='b'){row('타오름',")
rep("map(k=>({T,k,n:GT[T][k].n,p:GT[T][k].p||0,", "map(k=>({T,k,n:GT[T][k].n,p:famePrice(GT[T][k].p||0),")
rep("else await talk([c>=12?'촌장: 대륙의 지킴이 나루야, 오늘도 벗들과 좋은 하루 보내거라.':'촌장: '+chGoal().replace(/^\\[\\d장\\] /,'')]);", "else await talk([c>=12?'촌장: 대륙의 지킴이 나루야, 오늘도 벗들과 좋은 하루 보내거라.':'촌장: '+chGoal().replace(/^\\[\\d장\\] /,''),...(FM38?[`촌장: 부족 사람들이 너를 「${fameName()}」${j(fameName(),'이라고','라고')} 부르더구나. (부족 명성 ${fame()})`]:[])]);")

# ---- 펫 탑승서 (v38_ride.js) ----
# 타고 있는데 탑승서가 모자라면 내린다. 단추에는 「탑승서」라고 적는다
rep("if(S.ride){const p=activePet();if(!p||!canRide(p.id))S.ride=false}const h=S.hero,L=sideLines();", "if(S.ride){const p=activePet();if(!p||!rideOK(p.id))S.ride=false}const h=S.hero,L=sideLines();")
rep("key=[S.ride?1:0,rd?1:0,enc?1:0,", "lk=!S.ride&&p&&canRide(p.id)&&!rideOK(p.id),key=[S.ride?1:0,rd?1:0,lk?1:0,enc?1:0,")
rep("t=id=='a2'&&S.ride?'내리기':t0;e.textContent='';", "t=id=='a2'&&S.ride?'내리기':id=='a2'&&lk?'탑승서':t0;if(id=='a2')e.classList.toggle('lock',!!lk);e.textContent='';")
rep("if(p&&canRide(p.id)&&p.lv>=5&&!S.ride)tip('ride')", "if(p&&rideOK(p.id)&&p.lv>=5&&!S.ride)tip('ride')")
rep("['탑승',!canRide(p.id)?'못 탐':", "['탑승',!canRide(p.id)?'못 탐':!rideOK(p.id)?licNm(licOf(p.id)):")
rep("can=canRide(p.id)&&p.lv>=5&&p.hp>0,isB=", "lk=canRide(p.id)&&!rideOK(p.id),can=lk||canRide(p.id)&&p.lv>=5&&p.hp>0,isB=")
rep("b1=btn(riding?'내리기':'탑승',()=>{if(S.ride&&!lead)", "b1=btn(riding?'내리기':lk?'탑승서':'탑승',()=>{if(lk)return fin('lic');if(S.ride&&!lead)")
rep("if(r.a=='ride'){await rideToggle();return}if(r.a=='art')", "if(r.a=='ride'){await rideToggle();return}if(r.a=='lic'){if(await licWin(''))return;continue}if(r.a=='art')")
rep("row('탑승',canRide(sel)?'탈 수 있다 (Lv5부터)':'탈 수 없다')", "row('탑승',canRide(sel)?window.V38&&V38.ride?`${licNm(licOf(sel))}가 있으면 탈 수 있다 (Lv5부터)`:'탈 수 있다 (Lv5부터)':'탈 수 없다')")
rep("const sideLines=()=>sideL0().concat(reqLines(),window.V34W?q34Lines():[]),", "const sideLines=()=>(licReady()?[licLine()]:[]).concat(sideL0(),reqLines(),window.V34W?q34Lines():[]),")
rep("ride:'이 동료는 이제 탈 수 있습니다. 메뉴의 「동료」 창에서 「탑승」을 눌러 보세요.", "ride:'이 동료는 이제 탈 수 있습니다. 화면 오른쪽의 「탑승」을 눌러 보세요.")
# 조련사들의 메뉴
rep("const i=await choose(['펫을 맡기거나 데려간다','펫 육성 (먹이, 진화)','다음에']);if(i==0)await boxWin();else if(i==1){await raiseWin(S.act);mode='talk';ui()}else break}", "const i=await choose(['펫을 맡기거나 데려간다','펫 육성 (먹이, 진화)','펫 탑승서','다음에']);if(i==0)await boxWin();else if(i==1){await raiseWin(S.act);mode='talk';ui()}else if(i==2){await licWin('조련사');mode='talk';ui()}else break}")
rep("'눈 나라 짐승 이야기','나간다']);if(i==0)await boxWin('눈결');", "'펫 탑승서','눈 나라 짐승 이야기','나간다']);if(i==2){await licWin('조련사 눈결');mode='talk';ui();continue}if(i>2)i--;if(i==0)await boxWin('눈결');")
rep("'섬 이야기를 듣는다','나간다']);if(i==0)await boxWin('버들');", "'펫 탑승서','섬 이야기를 듣는다','나간다']);if(i==2){await licWin('조련사 버들');mode='talk';ui();continue}if(i>2)i--;if(i==0)await boxWin('버들');")
rep("log('눈결: 눈 나라 짐승은 처음엔 낯을 가려도 금방 친해져. 무엇을 도와줄까?');const i=", "log('눈결: 눈 나라 짐승은 처음엔 낯을 가려도 금방 친해져. 무엇을 도와줄까?');let i=")
rep("log('버들: 여기 짐승들은 덩치가 커서 정도 크단다. 무엇을 도와줄까?');const i=", "log('버들: 여기 짐승들은 덩치가 커서 정도 크단다. 무엇을 도와줄까?');let i=")

# ---- 단순한 펫 기술 (v38_skill.js) ----
rep("const KIND={one:{m:1.6,", "const SKL=window.V38&&V38.skills?V38.skills.list:null;\nconst KIND={...(SKL?Object.fromEntries(Object.entries(SKL).map(([k,s])=>['s_'+k,{...s.k,d:s.d}])):{}),one:{m:1.6,")
rep("const skills0=p=>{const s=SP[p.id];return[[s.sk,", "const skills0=p=>{if(SKL&&window.V34ON)return(p.ls||[]).filter(k=>SKL[k]).map(k=>[SKL[k].n,'s_'+k,1]);const s=SP[p.id];return[[s.sk,")
# 싸움의 명령: 눌러서 쓰는 기술이 있을 때만 「기술」
rep("{t:pet.lv>=4?'기술':'기술 (Lv4)',ic:'pskill',dis:pet.lv<4}", "SKL?{t:'기술',ic:'pskill',dis:!skAct(pet).length}:{t:pet.lv>=4?'기술':'기술 (Lv4)',ic:'pskill',dis:pet.lv<4}")
rep("const ks=skills(pet).filter(q=>pet.lv>=q[2]);log(", "const ks=skills(pet).filter(q=>pet.lv>=q[2]&&!(SKL&&(SKL[q[1].slice(2)]||{}).auto));log(")
rep("t=kd.h||kd.b||q[1]=='all'||q[1]=='storm'?1:await pickFoe();if(t){acts.push({u:pet,t:'pskill'", "t=kd.h||kd.b||kd.all||kd.up||q[1]=='all'||q[1]=='storm'?1:await pickFoe();if(t){acts.push({u:pet,t:'pskill'")
rep("else if(a.t=='atk')await hit(u,tf(),1);\n", "else if(a.t=='atk')await hit(u,tf(),SKL&&sfx(u).cg?chg38(u):1);\n   else if(a.t=='pskill'&&SKL&&a.k[1].startsWith('s_'))await petSk38(u,a,tf);\n")
# 나루의 전체 공격도 한 번에 함께 맞힌다
rep("else if(s.all){for(const t of alive())await hit(u,t,s.m,s.n)}else{const t=tf();await hit(u,t,s.m,s.n);", "else if(s.all)await sweep38(u,alive(),s.m,s.n);else{const t=tf();await hit(u,t,s.m,s.n);")
# 야생 짐승: 보통 공격과 「힘껏 덮치기」만
rep("q=ks.length?pick(ks):null;if(!q)return hit(u,pick(al),1.5,SP[u.id].sk);", "q=ks.length?pick(ks):null;if(!q)return SKL?hit(u,foeTg(al),1.45,'힘껏 덮치기',1):hit(u,pick(al),1.5,SP[u.id].sk);")
# 펫 창, 도감, 진화 창, 가방
rep("  else{const sl=mkEl('ul',null,'sks');for(const[n,k,l]of skills(p)){", "  else if(SKL)skTab38(R,p,draw,fin);else{const sl=mkEl('ul',null,'sks');for(const[n,k,l]of skills(p)){")
rep("if(r.a=='lic'){if(await licWin(''))return;continue}", "if(r.a=='lic'){if(await licWin(''))return;continue}if(r.a=='sk38'){setTimeout(()=>{if(mode=='map'&&!pending&&!B)aqStart('sk38')},60);return}")
rep("row('성장',spGrow(sel));row('기술',skills({id:sel}).map(q=>`${q[0]} (Lv${q[2]})`).join(', '))}", "row('성장',spGrow(sel));if(!SKL)row('기술',skills({id:sel}).map(q=>`${q[0]} (Lv${q[2]})`).join(', '))}")
rep("'길들이면 능력치, 성장, 기술을 알 수 있다'", "'길들이면 능력치와 성장을 알 수 있다'")
rep("mkEl('p','기술: '+skills({id:e.to}).map(x=>x[0]).join(', '),", "mkEl('p',SKL?'배운 기술은 그대로 이어진다.':'기술: '+skills({id:e.to}).map(x=>x[0]).join(', '),")
rep("Object.keys(ITEM).filter(k=>!ITEM[k].keep||S.inv[k]>0).map(", "Object.keys(ITEM).filter(k=>!ITEM[k].keep&&!(SKL&&ITEM[k].book)||S.inv[k]>0).map(")
rep("pet:'새 동료입니다! 오른쪽 아래 「펫」에서 자질과 기술을 볼 수 있습니다. 함께 싸우면 자랍니다.'", "pet:'새 동료입니다! 오른쪽 아래 「펫」에서 살펴볼 수 있습니다. 함께 싸우면 자랍니다. 기술은 마을의 「펫 기술 상점」에서 가르칩니다.'")

# ---- 레벨업 사냥터와 만렙 120 (v38_ground.js) ----
# 다섯 마리는 한꺼번에 덤벼든다
rep("   if(a.foe){const al=bAl();\n", "   if(a.foe&&opt.pack){await pack38(acts.filter(b=>b.foe&&!b.used));continue}\n   if(a.foe){const al=bAl();\n")
# 자동 사냥: 사냥터에서는 가까운 곳만 돈다. 줄거리 자동 진행, 의뢰, 재료 모으기는 사냥터를 고르지 않는다
rep("for(let i=0;i<40;i++){const x=S.x+ri(-6,6),y=S.y+ri(-6,6),", "const AR=M.hg?3:6;for(let i=0;i<40;i++){const x=S.x+ri(-AR,AR),y=S.y+ri(-AR,AR),")
rep("aqOpen=z=>MAPS[z]&&MAPS[z].enc&&", "aqOpen=z=>MAPS[z]&&MAPS[z].enc&&!MAPS[z].hg&&!MAPS[z].base38&&")
rep("const zs=Object.keys(MAPS).filter(k=>MAPS[k].enc&&contOf(", "const zs=Object.keys(MAPS).filter(k=>MAPS[k].enc&&!MAPS[k].hg&&!MAPS[k].base38&&contOf(")
# 레벨 한도가 올라도 예전 업적은 60 그대로
rep("ACH.push(['lv60','끝까지 자란 자','나루의 레벨을 '+LVMAX+'까지 올리기',()=>S.hero.lv,LVMAX],", "ACH.push(['lv60','예순 고개','나루의 레벨을 60까지 올리기',()=>S.hero.lv,60],")
# 돌탑 100층: 40층까지는 예전과 같은 짐승, 그 위는 하얀숨과 태고의 섬
rep("const twZone=f=>TWZ[Math.min(TWZ.length-1,Math.floor((f-1)*TWZ.length/TWMAX))],", "const TWZ2=['steam','glacier','icecave','aurora','primal','starfall','abyss'].filter(k=>MAPS[k]&&MAPS[k].enc),twZone=f=>f>40&&TWZ2.length?TWZ2[Math.min(TWZ2.length-1,Math.floor((f-41)*TWZ2.length/Math.max(1,TWMAX-40)))]:TWZ[Math.min(TWZ.length-1,Math.floor((f-1)*TWZ.length/40))],")
rep("b.t={hp:2+f*.05,atk:1.1+f*.004};", "b.t={hp:2+Math.min(40,f)*.05+Math.max(0,f-40)*.02,atk:1.1+Math.min(40,f)*.004+Math.max(0,f-40)*.001};")
rep("m.t={hp:1.05+f*.012,atk:1+f*.004};", "m.t={hp:1.05+Math.min(40,f)*.012,atk:1+Math.min(40,f)*.004};")

# ---- 경험치는 싸움에 나선 쪽만 받는다 (쉬고 있던 펫이 절반을 받던 것을 없앤다) ----
rep(" 쉬고 있던 펫은 절반을 받는다. 상대보다 레벨이 많이 높으면", " 쉬고 있던 펫은 받지 않는다(v3.8). 상대보다 레벨이 많이 높으면")
rep("const inb=B.pets.includes(p)||p==B.rp||kx.has(p),up=", "const inb=B.pets.includes(p)||p==B.rp||kx.has(p)||!!(B.in38&&B.in38.has(p));if(!inb)continue;const up=")

# ---- 여러 층으로 된 굴 (v38_cave.js) ----
# 아래층은 1층이 있는 땅에 딸린 것으로 본다. 세계 지도의 지역 목록에는 1층만 나온다. 계단을 그린다
rep("const mapY=k=>{const M=MAPS[k];return M.land?", "const mapY=k=>{const M=MAPS[k];if(M.base38)return mapY(M.base38);return M.land?")
rep("filter(k=>MAPS[k].land||MAPS[k].cave).map(k=>{const M=MAPS[k],t=TOUGH[k];", "filter(k=>MAPS[k].land||MAPS[k].cave&&!MAPS[k].base38).map(k=>{const M=MAPS[k],t=TOUGH[k];")
rep("f:()=>{const a=reduce?.5:.42+Math.sin(tm/260)*.12,gr=g.createLinearGradient(0,cy-84,0,cy);", "f:()=>{if(e.st38)hole38(g,cx,cy,e.st38);const a=reduce?.5:.42+Math.sin(tm/260)*.12,gr=g.createLinearGradient(0,cy-84,0,cy);")

# ---- 빠르게 켜기 (v38_fast.js) ----
rep("const CUST={};", "let LZ=null;const CUST0={},LZU={n:1},CUST=new Proxy(CUST0,{get(t,k){const v=t[k];if(LZ!==null&&typeof k=='string'){if(v===void 0){const z=LZ[k];if(z&&!z.p&&!z.bad)extNeed(k)}else if(v&&v.ext)v.u=LZU.n}return v}});")
rep("tex:{},skip:0};", "tex:{},skip:0,usr:new Set,bk:null};")
rep("...m2.resources.filter(r=>r&&!have.has(r.id))]", "...m2.resources.filter(r=>r&&!have.has(r.id)&&EXT.usr.add(r.id))]")
rep(" const want=new Set(),add=f=>{if(!extPath(f))return;if(f.includes('{dir}'))for(const d of DIR8)want.add(f.replace('{dir}',d));else want.add(f)};\n for(const r of(Array.isArray(man.resources)?man.resources:[]).slice(0,EXTMAX)){if(!r||typeof r!='object')continue;for(const s of Array.isArray(r.sheets)?r.sheets:[])if(s)add(s.file);if(r.ride&&r.ride.front)add(r.ride.front.file)}\n",
    " if(!window.BAKE38)try{const b=await bk0;if(b&&b.items){EXT.bk=b.items;EXT.mini=b.mini;EXT.big=b.big}}catch(e){}\n extLzAll(man);const want=new Set(),add=f=>{if(!extPath(f))return;if(f.includes('{dir}'))for(const d of DIR8)want.add(f.replace('{dir}',d));else want.add(f)};\n")
rep(" let man=null;\n try{const r=await fetch(EXTD+EXTF,extOpt());", " let man=null;const bk0=fetch(EXTD+'baked/index.json',extOpt()).then(r=>r.ok?r.json():null).catch(()=>null);\n try{const r=await fetch(EXTD+EXTF,extOpt());")
rep("async function artDefault(only){if(only&&extPut(only))return 1;const I=window.ART_DEFAULT&&window.ART_DEFAULT.items;if(!I)return 0;let n=0;", "async function artDefault(only){if(only&&extPut(only))return 1;const I=window.ART_DEFAULT&&window.ART_DEFAULT.items;if(!I)return 0;let n=0;if(!only)await Promise.race([EXT.mp,extGo()]);")
rep("const v=I[k];if(!v||CUST[k]||typeof v.file!='string'||!Array.isArray(v.fr))return;", "const v=I[k];if(!v||CUST0[k]||!only&&LZ&&LZ[k]&&!LZ[k].bad||typeof v.file!='string'||!Array.isArray(v.fr))return;")
rep("async function artSave(id,q){delete q.def;delete q.ext;", "async function artSave(id,q){delete q.def;delete q.ext;if(!q.cv.toDataURL){const c=document.createElement('canvas');c.width=q.cv.width;c.height=q.cv.height;c.getContext('2d').drawImage(q.cv,0,0);q.cv=c}")
rep("boot();warm();requestAnimationFrame(frame);", "boot();warm();return Promise.race([Promise.all(LZ?S.pets.map(p=>extNeed(p.id)):[]),new Promise(r=>setTimeout(r,2500))])}).then(()=>{requestAnimationFrame(frame);")
rep("Math.sqrt(2.2e6/(w*h))", "Math.sqrt([2.2e6,1.35e6,.85e6][UI.q|0]/(w*h))")
rep(" if(B)drawBattle(tm);else drawMap(tm);requestAnimationFrame(frame)}", " frTick(tm);if(B)drawBattle(tm);else drawMap(tm);requestAnimationFrame(frame)}")
rep(" if(!made)out:for(let j=j0-1;", " if(!made&&LTICK%3==0)out:for(let j=j0-1;")

rep("const ZM=1.35,BZ=1.15;", "let ZM=1.35;const BZ=1.15;")
rep("LOV=2,LMAX=64,", "LOV=2,LMAX=84,")
rep("['저장','소리','진행 백업과 복구','도움말','처음부터','닫기']", "['저장','소리','진행 백업과 복구','도움말','처음부터','화면 크기','닫기']")
rep("else if(i==1)await sndMenu();else if(i==2)await codeWin();", "else if(i==1)await sndMenu();else if(i==5)await zoomWin();else if(i==2)await codeWin();")
# ---- 캐릭터 창과 가방 창 (v38_win.js) ----
rep("function winOpen(title,wide,onClose){const w=$('win');w.hidden=false;w.textContent='';w.scrollTop=0;w.classList.toggle('wide',!!wide);", "function winOpen(title,wide,onClose){const w=$('win');scKeep(w,title);w.hidden=false;w.textContent='';w.scrollTop=0;w.classList.toggle('wide',!!wide);w.classList.toggle('full',wide===2);")
rep("w.hidden=true;w.classList.remove('wide')};", "w.hidden=true;w.classList.remove('wide','full');scEnd()};")
rep("function openWin(){if(mode!='map'||mv||pending)return;", "function openWin(){if(window.charWin)return charWin();if(mode!='map'||mv||pending)return;")
rep("['상태',()=>openWin()]", "['캐릭터',()=>openWin()]")
rep("!ok?'':!got?'받기':on?'칭호 떼기':'칭호 달기',!ok?null:!got?()=>take(r,()=>{S.fl['a_'+a[0]]=1}):()=>{snd('tap');titleSet(a[0]);note=S.fl.ttl==a[0]?`칭호 [${a[1]}]${j(a[1],'을','를')} 달았다.`:'칭호를 뗐다.';draw()},!ok,ok&&!got||on)}}",
    "!ok?'':!got?'받기':'받음',ok&&!got?()=>take(r,()=>{S.fl['a_'+a[0]]=1}):null,!ok||!!got,ok&&!got,'t:'+a[0])}}")
rep("`업적을 이루면 보상을 받고, 그 이름을 칭호로 달 수 있다. 칭호를 달면 나루의 능력치가 조금 오른다.${T?` 지금 칭호: [${T.n}] (${titleBonus(T.k)||'효과 없음'})`:' 지금은 단 칭호가 없다.'}`", "`업적을 이루면 보상과 칭호를 받는다. 칭호는 캐릭터 창의 「칭호」에서 바꾼다.${T?` 지금 칭호: ${T.n} (${titleBonus(T.k)||'능력치 없음'})`:''}`")
rep("line(a[1]+(on?' (다는 중)':''),", "line(a[1]+(on?' (장착 중)':''),")
rep("if(ic)try{const c=petMini(ic,true,40);", "if(ic&&ic.startsWith&&ic.startsWith('t:'))r.append(titleMedal(ic.slice(2),46));else if(ic)try{const c=petMini(ic,true,40);")

# ---- 장비는 레벨과 상관없이 장착한다 (좋은 것은 구하기 어렵다). 표의 lv 는 좋은 정도를 견줄 때만 쓴다 ----
rep("gLv=(t,k)=>GT[t][k].lv||1,", "gLv=()=>1,gTr=(t,k)=>GT[t][k].lv||1,")

# 상점 글 줄이기: 등급과 레벨 글자를 빼고, 「장착」으로 말을 맞춘다
rep("cur.T=='item'?`가진 수 ${cur.c}`:`${GRN[gGr(cur.T,cur.k)]} · Lv${cur.lv}부터${cur.own?' · 가지고 있다':''}`,", "cur.T=='item'?`가진 수 ${cur.c}개`:cur.own?'가지고 있다':shopCmp(cur.T,cur.k),")
rep("note=on?`${o.n}${j(o.n,'을','를')} 사서 바로 들었다.`:S.hero.lv<o.lv?`${o.n}${j(o.n,'을','를')} 샀다. Lv${o.lv}부터 쓸 수 있다.`:`${o.n}${j(o.n,'을','를')} 샀다. 메뉴의 「장비」에서 바꿔 든다.`}", "note=on?`${o.n}${j(o.n,'을','를')} 사서 바로 장착했다.`:`${o.n}${j(o.n,'을','를')} 샀다. 가방에서 장착할 수 있다.`}")
rep("const buy=n=>{const o=cur;if(S.sh<o.p*n)return;", "const shopCmp=(t,k)=>{if(t=='item')return'';const o=t=='acc'?S.hero.acc:S.hero[t],h=S.hero,a=st(h);if(t=='acc')h.acc=k;else h[t]=k;const z=st(h);if(t=='acc')h.acc=o;else h[t]=o;return STN38.map(([n,q])=>z[q]!=a[q]?`${n} ${a[q]} → ${z[q]}`:'').filter(Boolean).join(', ')},buy=n=>{const o=cur;if(S.sh<o.p*n)return;")
# ---- 환생 (v38_reb.js) ----
rep("sh+=Math.round(SP[f.id].sh*(1+.3*(f.lv-1)));if(S.map=='jungle'", "sh+=Math.round(SP[f.id].sh*(1+.3*(f.lv-1))*(window.rbSh?rbSh():1));if(S.map=='jungle'")
rep("const capRate=t=>Math.min(.95,capMod(t)*", "const capRate=t=>Math.min(.95,(window.rbCp?rbCp():1)*capMod(t)*")
rep("hd&&tm-b.fl<360){CA='hit';CAT=0}}mon(g,u.id,0,0,sc,", "hd&&tm-b.fl<360){CA='hit';CAT=0}}(HU38=u,u.gh38?gh38:mon)(g,u.id,0,0,sc,")
# ---- 장비 외형 (v38_wear.js) ----
rep('<script src="data/v38_data.js"></script>', '<script src="data/v38_data.js"></script>\n<script src="data/wear.js"></script>')
rep("c.drawImage(q.cv,r[0],r[1]+cut,r[2],r[3]-cut,-r[4],-r[5]+cut,r[2],r[3]-cut);", "const rc=r.cv||q.cv,rx=r.cv?0:r[0],ry=r.cv?0:r[1],ac=a.cv||q.cv,ax=a.cv?0:a[0],ay=a.cv?0:a[1];c.drawImage(rc,rx,ry+cut,r[2],r[3]-cut,-r[4],-r[5]+cut,r[2],r[3]-cut);")
rep("c.drawImage(q.cv,a[0],a[1],a[2],top,-a[8],-a[9],a[2],top);", "c.drawImage(ac,ax,ay,a[2],top,-a[8],-a[9],a[2],top);")
rep("if(w>0&&h>0)c.drawImage(q.cv,a[0],a[1]+top,w,h,", "if(w>0&&h>0)c.drawImage(ac,ax,ay+top,w,h,")
# 위험한 곳에 들어갈 때 묻는 글 (사용자 요청: 「돌아간다」와 「들어간다」가 헷갈린다)
rep("log(`이 앞은 ${M.n} (${zLv(z)}).\\n지금 나루는 Lv${S.hero.lv}이라 짐승들이 훨씬 세다. 들어갈까?`);const i=await choose(['돌아간다','들어간다']);", "log(`${M.n}: 권장 레벨 ${M.enc.lv[0]}~${M.enc.lv[1]}, 지금 레벨 ${S.hero.lv}\\n짐승이 훨씬 세서 위험하다.`);const i=await choose(['취소','들어가기']);")
rep("const BACKRE=/^(뒤로|닫기|", "const BACKRE=/^(취소|뒤로|닫기|")
# ---- 주는 펫은 모두 레벨 1, 탑승은 레벨과 상관없이 (사용자 요청) ----
rep("function petGive(id,lv,shy){if(", "function petGive(id,lv,shy){lv=1;if(")
rep("${SP[id].n} Lv${lv}`:'')", "${SP[id].n} Lv1`:'')")
rep("rideOK(p.id)&&p.lv>=5&&!S.ride", "rideOK(p.id)&&!S.ride")
rep(":p.lv>=5?'탈 수 있음':'Lv5부터']]", ":'탈 수 있음']]")
rep("can=lk||canRide(p.id)&&p.lv>=5&&p.hp>0", "can=lk||canRide(p.id)&&p.hp>0")
rep("if(p.lv<5)return msg(`${nm(p)}${j(nm(p),'은','는')} 아직 어리다. Lv5 이상인 동료만 탈 수 있다.`,1200);", "")
rep("${j(nm(p),'은','는')} 몸집이 작아 탈 수 없다. 덩치 큰 동료를 맨 앞에 세우자.`,1400)", "${j(nm(p),'은','는')} 탈 수 없는 펫이다. 「탑승서」에서 탈 수 있는 펫을 볼 수 있다.`,1400)")
rep("`${licNm(licOf(sel))}가 있으면 탈 수 있다 (Lv5부터)`:'탈 수 있다 (Lv5부터)'", "`${licNm(licOf(sel))}가 있으면 탈 수 있다`:'탈 수 있다'")
rep("lv=Math.max(3,Math.round(S.hero.lv*.6)),q=petGive(", "lv=1,q=petGive(")
rep("if(W){const lv=Math.max(W.lv[0],Math.min(W.lv[1],S.hero.lv));", "if(W){const lv=1;")
rep("`무작위 펫 1마리 Lv${r.rand.lv}`", "`무작위 펫 1마리 Lv1`")
rep("사냥꾼: 동료가 Lv5까지 자라면 등에 탈 수 있어.", "사냥꾼: 탑승서가 있으면 펫의 등에 탈 수 있어.")
# ---- 성장률 등급에 D 를 더한다 (v38_pet.js) ----
rep("a>=1.04?'A':a>=.96?'B':'C'};", "a>=1.04?'A':a>=.96?'B':a>=.88?'C':'D'};")
rep("{S:'으뜸 자질! 아주 드물다.',A:'좋은 자질이다.',B:'보통 자질이다.',C:'조금 느리게 자란다.'}[gr]", "(p.wl>1?`야생 Lv${p.wl}에서 만났다. 레벨 1부터 키운 펫보다 조금 약하다. `:'')+GRD38[gr][0]")
# ---- 큰 보스 그림: 항목의 cap 으로 몸 높이 상한을 올리고 smooth 면 부드럽게 줄여 그린다 ----
rep("act=='ride'),tp=='o'?OC:180)}catch", "act=='ride'),tp=='o'?OC:Math.min(520,r.cap|0||180))}catch")
rep("q.meta={src:String(r.source||'').slice(0,200),", "q.meta={...(r.smooth?{sm:1}:{}),src:String(r.source||'').slice(0,200),")
rep("c.scale(fl?-k*u:k*u,k*u);c.imageSmoothingEnabled=false;", "c.scale(fl?-k*u:k*u,k*u);c.imageSmoothingEnabled=!!(q.meta&&q.meta.sm);")
# ---- 네 번째 땅 「하늘마루」 (v38_sky.js, data/world4.js) ----
rep('<script src="data/world3.js"></script>', '<script src="data/world3.js"></script>\n<script src="data/world4.js"></script>')
rep("isC3=y=>y>=C3Y,isC2=", "C4=WD&&WD.c4||null,C4Y=C4?C4.y0:1e9,isC4=y=>y>=C4Y,isC3=y=>y>=C3Y&&y<C4Y,isC2=")
rep("LC=y=>isC3(y)?LCC:", "LCD=C4&&{K:C4.K,ox:C4.ox,oy:C4.oy,px:(C4.ox-C4.oy)*32,py:(C4.ox+C4.oy)*16,pic:C4.pic,im:'world4',sea:'#a9cdf2',n:'하늘마루'},LC=y=>isC4(y)?LCD:isC3(y)?LCC:")
rep("(k==S.map?S.y:M.c3?C3Y:", "(k==S.map?S.y:M.c4?C4Y:M.c3?C3Y:")
rep("contOf=y=>isC3(y)?3:", "inC4=()=>!!C4&&isC4(contY()),contY0=c=>[0,0,C2Y,C3Y,C4Y][c]||0,contOf=y=>isC4(y)?4:isC3(y)?3:")
rep("function landHeal(){if(inC3())", "function landHeal(){if(inC4())return landNear(...C4.start);if(inC3())")
rep("tab=='world3'?C3Y:0,(tab=='world2'||tab=='world3')&&", "tab=='world3'?C3Y:tab=='world4'?C4Y:0,/^world[234]$/.test(tab)&&")
rep("&&(tab=='world2'||tab=='world3'))draw()", "&&/^world[234]$/.test(tab))draw()")
rep("...(C3?[['world3','태고']]:[])]", "...(C3?[['world3','태고']]:[]),...(C4?[['world4','하늘']]:[])]")
rep("tab=='world3'?3:1)", "tab=='world3'?3:tab=='world4'?4:1)")
rep("['눈앞이 캄캄해졌다…',inC3()?", "['눈앞이 캄캄해졌다…',inC4()?'정신을 차려 보니 하늘마루의 분수 곁이었다. 스톤을 조금 잃어버렸다.':inC3()?")
rep("(n.c3?2:n.c2?1:0)==c2", "(n.c4?3:n.c3?2:n.c2?1:0)==c2")
rep("if(isC3(S.y))S.seen.isle=1;", "if(isC3(S.y))S.seen.isle=1;if(isC4(S.y))S.seen.skyhold=1;")
rep("k=='isle'&&!(S.seen&&S.seen.isle);", "(k=='isle'||k=='skyhold')&&!(S.seen&&S.seen[k]);")
rep("isC2(n.y)?'o_statue_snow':", "isC4(n.y)?'o_statue_sky':isC2(n.y)?'o_statue_snow':")
rep("if(inC2()||inC3())loadWn(", "if(inC2()||inC3()||inC4())loadWn(")
rep("if(n!='world3'||!C3)return Promise.resolve();", "if(n!='world3'&&n!='world4'||!(n=='world4'?C4:C3))return Promise.resolve();")
rep("i.src=C3.img}))}", "i.src=(n=='world4'?C4:C3).img}))}")
rep("if(by.s){tr(x);x.fillStyle=landPat(x,'sea');full(x)}", "const sky4=isC4(b1);if(by.s){tr(x);x.fillStyle=landPat(x,sky4&&IM.cloudsea?'cloudsea':'sea');full(x);if(sky4)skyCliff(x,by.s,X0,Y0)}")
rep("cold?2:2.6,null,cold?'#cfe9f8':", "sky4?1.2:cold?2:2.6,null,sky4?'#ffffff':cold?'#cfe9f8':")
rep(":'#9be4ee',cold?.72:.6);", ":'#9be4ee',sky4?.5:cold?.72:.6);")
rep("cold?'rgb(96,140,186)':'rgb(60,40,20)',.45);layer(by.w,.8,0,landPat(z,'water'))", "sky4?'rgb(120,130,190)':cold?'rgb(96,140,186)':'rgb(60,40,20)',.45);layer(by.w,.8,0,landPat(z,sky4&&IM.skylake?'skylake':'water'))")
rep("r.push([x,84,'176,140,255',.55,.2,20])}LT37.push(r)}", "r.push([x,84,'176,140,255',.55,.2,20])}if(isC4(y))for(const q of skyLight(y))r.push(q);LT37.push(r)}")
rep("if(lv||lh(x,y,8)<.4){", "if(isC4(y)?lfl(x,y)=='w'&&lh(x,y,8)<.55:lv||lh(x,y,8)<.4){")
# ---- 밤 짐승도 드물게 레벨 1로 (v38_dex.js) ----
import re as _re
_n=s.count("mk(id,Math.max(2,lv))");print("밤 짐승 레벨 1 자리",_n)
if _n: s=s.replace("mk(id,Math.max(2,lv))","mk(id,Math.random()<(window.V38&&V38.wild&&V38.wild.night||.06)?1:Math.max(2,lv))")
# ---- 타격감 (v38_juice.js): 맞은 순간의 정보(치명타, 쓰러짐)를 효과에 적고, 숫자와 등장을 새로 그린다 ----
rep("B.fx.push({u:t,t0:now(),el:sk?a.el:0,by:mt||u});", "B.fx.push({u:t,t0:now(),el:sk?a.el:0,by:mt||u,cr,ko:t.hp<=0});")
rep("B.gm={u:t,t0:now()};B.fx.push({u:t,t0:now(),el:0});", "B.gm={u:t,t0:now()};B.fx.push({u:t,t0:now(),el:0,cr,ko:t.hp<=0,gang:1,us});")
rep("x=b.x+qa*(b.lx||0)+rc*(b.rx||0),y=b.y+qa*(b.ly||0)-rc*3,", "jo=jIn(u,tm),x=b.x+qa*(b.lx||0)+rc*(b.rx||0)+jo[0],y=b.y+qa*(b.ly||0)-rc*3+jo[1],")
rep("  BARS.push(()=>{bBar(u,b,foe,s);if(foe", "  if(!jo[0]&&!jo[1])BARS.push(()=>{bBar(u,b,foe,s);if(foe")
rep("  if(B.cur==u&&pending&&!B.tg)bRing(", "  if(!jo[0]&&!jo[1]&&B.cur==u&&pending&&!B.tg)bRing(")
rep("const run=bk>=0&&(bk<240||bk>500),", "const run=jo[2]||bk>=0&&(bk<240||bk>500),")
rep("tm,fl&&!dd,false,!foe,0,run?bk/300:null)", "tm,fl&&!dd,false,!foe,0,run?(jo[2]?tm/260:bk/300):null)")
rep("B.ft=B.ft.filter(f=>tm-f.t0<800);for(const f of B.ft){", "B.ft=B.ft.filter(f=>tm-f.t0<900);jFt(tm);if(0)for(const f of B.ft){")
# ---- 주인공 고르기 (v38_hero.js) ----
rep("if(cat=='characters'){if(nm0!='hero')return bad('characters에는 hero만 있다.');key='h_hero'}", "if(cat=='characters'){if(nm0!='hero'&&!(HR38&&HR38[nm0.replace(/_a[12]$/,'')]))return bad('characters에는 hero(와 V38.heroes 의 주인공)만 있다.');key='h_'+nm0}")
rep("q=`h_${p.k}_${pose}_`,cq=CUST['h_'+p.k];", "q=`h_${p.k}_${pose}_`,cq=CUST['h_'+p.k]||(HR38&&HR38[p.k]?CUST.h_hero:void 0);")
rep("const mkEl=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;", "const mkEl=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=hnm(x);")
rep("const log=t=>{if(skipT){", "const log=t=>{t=hnm(t);if(skipT){")
rep("function toast(t,ms=2600){const e=$('toast');e.textContent=t;", "function toast(t,ms=2600){const e=$('toast');e.textContent=hnm(t);")
rep("if(!S.intro){S.intro=true;say(['해가 뜨는 돌바람 마을.", "if(!S.intro){S.intro=true;heroFirst().then(()=>say(['해가 뜨는 돌바람 마을.")
rep("땅을 누르면 걸어간다.']).then(()=>tip('move'))}", "땅을 누르면 걸어간다.'])).then(()=>tip('move'))}")

rep("const eaOf=id=>{const s=SP[id]", "let eaOf=id=>{const s=SP[id]")

# ---- 다른 사냥꾼들 (v38_crowd.js) ----
rep(" spots(S.map).forEach(([x,y],i)=>{if(!grown(S.map,i))return;const[cx,cy]=iso(x,y);if(vis(cx,cy))L.push(", " CRW.draw&&CRW.draw(L,tm,vis);\n spots(S.map).forEach(([x,y],i)=>{if(!grown(S.map,i))return;const[cx,cy]=iso(x,y);if(vis(cx,cy))L.push(")
rep(" if(n)return goTo(n.x,n.y,n);goTo(Math.round((wx/32+wy/16)/2)", " if(window.GD39&&GD39.tap&&GD39.tap(wx,wy))return;if(n)return goTo(n.x,n.y,n);if(CRW.tap&&CRW.tap(wx,wy))return;goTo(Math.round((wx/32+wy/16)/2)")
rep("const exAct=(u,al)=>", "let exAct=(u,al)=>")
rep("   else if(a.t=='guard'){snd('guard');", "   else if(a.t=='ph38')await ph38(u,a,tf);\n   else if(a.t=='guard'){snd('guard');")
rep("if(!jo[0]&&!jo[1])BARS.push(()=>{bBar(u,b,foe,s);", "if(u.ci!=null&&!jo[0]&&u.hp>0)BARS.push(()=>label(g,u.name,b.x,b.y-74));\n  if(!jo[0]&&!jo[1])BARS.push(()=>{bBar(u,b,foe,s);")

rep("ui.items.slice(0,200)", "ui.items.slice(0,600)")

rep("w=winOpen(m?m[1]:short?txt:'선택',0,", "w=winOpen(m?m[1]:short?txt:dlgNm(txt),0,")

rep(" snd('roar',boss?1.6:1/SP[foes[0].id].z+.2);await msg(", " cryMeet(foes,boss);await msg(")
rep("snd(S.ride&&activePet()?'hoof':'step',M.cave?'stone':M.m[y][x]==4||S.map=='village'?'dirt':'grass');", "snd(S.ride&&activePet()?'hoof':'step',stepOn(M,x,y));")

# 쓰러지는 순간 짐승이 잠깐 사라졌다가 다시 나타나던 것
rep("up=f=>f.hp>0||(!f.cap&&tm-bx(f).dt<900)", "up=f=>f.hp>0||(!f.cap&&!(tm-bx(f).dt>=900))")

# 자동 진행이 하늘마루와 다른 대륙 사이도 석상으로 건너게
rep("['','fly_start','fly_morak','fly_isle'][cur]", "['','fly_start','fly_morak','fly_isle','fly_sky'][cur]")
rep("AQ.fly=['','start','morak','isle'][want]", "AQ.fly=['','start','morak','isle','skyhold'][want]")

rep("「펫」에서 한 마리를 놓아주면 들어온다.", "여관에서 한 마리를 맡기면 들어온다.")

rep("기력수", "체력수", 4)

# 걷기 묶음의 메모리를 제한한다 (v38_fast.js gaitKeep)
rep("let G=M.get(key);if(G!==undefined)return G;M.set(key,null);","let G=M.get(key);if(G!==undefined){if(G)G.u=LZU.n;return G}M.set(key,null);LZU.gm=[M,key];")
# 펫의 꼬리와 귀 (v38_limb.js)
rep("const at=q.map[fi]||'sw',G=ph==null||a!='idle'?null:gait('c'+fi+at,","const at=q.map[fi]||'sw',LO=a=='idle'&&cnt==1&&limbOn(c,id)?limbOf(q,fi,id):null,G=ph==null||a!='idle'||LO&&!(q.gc&&q.gc.get('l'+fi+at)===null)?null:gait('c'+fi+at,")
rep("c.imageSmoothingEnabled=!!(q.meta&&q.meta.sm);if(G)c.drawImage(G.cv[gf(ph)],-G.ax,-G.ay);else c.drawImage(","c.imageSmoothingEnabled=!!(q.meta&&q.meta.sm)||idS(c,id);const LT=performance.now(),LH=LO?lh(fi,id.length*7+id.charCodeAt(0)+(x/96|0)*13+(y/96|0)*31,5)*97|0:0;if(LO&&ph!=null){const G2=gait('l'+fi+at,LO.b,[0,0,LO.w,LO.h,f[4],f[5]],at,false,q.gc);if(G2){q.gc.delete('c'+fi+at);c.drawImage(G2.cv[gf(ph)],-G2.ax,-G2.ay);limbDraw(c,LO,f,LT,LH,ph,G2.bob[gf(ph)])}else if(G)c.drawImage(G.cv[gf(ph)],-G.ax,-G.ay);else c.drawImage(LO.b,0,0,LO.w,LO.h,-f[4],-f[5],LO.w,LO.h),limbDraw(c,LO,f,LT,LH)}else if(G)c.drawImage(G.cv[gf(ph)],-G.ax,-G.ay);else if(LO){c.drawImage(LO.b,0,0,LO.w,LO.h,-f[4],-f[5],LO.w,LO.h);limbDraw(c,LO,f,LT,LH)}else c.drawImage(")
rep("G=ph==null?null:gaitA(n);if(G)drawG(c,G,ph,AT[n][6],x,y,k);else A(c,n,x,y,k)}c.globalAlpha=1}","G=ph==null?null:gaitA(n);if(!white&&limbMon(c,n,id,x,y,k,ph));else if(G)drawG(c,G,ph,AT[n][6],x,y,k);else A(c,n,x,y,k)}c.globalAlpha=1}")
# 걷는 그림이 있는 펫을 타면 앞쪽 목과 머리도 그 걷는 그림에서 떼어 덧그린다 (v38_ride.js rideOv)
rep("if(ov){const u=refH(m.id)/cq.H*cq.o.s*k,G=","if(ov&&ph!=null&&rideOv(c,cq,ov,m.id,x,y,k,d8||(bk?'n':'s')+(hd<0?'w':'e'),ph));else if(ov){const u=refH(m.id)/cq.H*cq.o.s*k,G=")
# 처음 능력치 20점 (v38_start.js)
rep("sp=Math.round(8+.6*l)+u.a[3]","sp=Math.round((u.n20?4:8)+.6*l)+u.a[3]")
rep("return{mhp:44+5*l+5*u.a[0]","return{mhp:(u.n20?30:44)+5*l+5*u.a[0]")
rep("atk:Math.round(10+1.3*l)+u.a[1]","atk:Math.round((u.n20?5:10)+1.3*l)+u.a[1]")
rep("def:Math.round(7+.9*l)+u.a[2]","def:Math.round((u.n20?3:7)+.9*l)+u.a[2]")
# 도망: 도망을 고른 턴에는 펫 명령창이 안 뜨고, 달아나는 모습을 보여 준다
rep("if(Math.random()<.7){await msg('무사히 도망쳤다.',700);return end('run')}else await msg('도망치지 못했다!',700)}",
    "if(Math.random()<.7){await fleeRun(true);await msg('무사히 도망쳤다.',700);return end('run')}else{await fleeRun(false);await msg('도망치지 못했다!',700)}}")
rep("await msg('뒤로 물러났다.',700);return end('run')", "await fleeRun(true);await msg('뒤로 물러났다.',700);return end('run')")
rep("for(const pet of[...B.pets])if(pet.hp>0){for(;;){", "for(const pet of[...B.pets])if(pet.hp>0&&ha.t!='run'){for(;;){")
rep("if(mtd){CA=null;rideBat(g,B.rp,x,y,1.3,tm,fl,b,bk)}", "if(jo[3]==3&&!mtd){window.HATK=0;person(g,x,y,0,tm,u.pal||PAL,false,HS,false,1,jo[4]>.12&&jo[4]<.88?'atk1':0)}else if(jo[3]&&jo[3]<3){const N=jo[3]==2;CA=null;mtd?rider(g,B.rp,x,y,1.3,N?-1:1,N?3:0,tm,false,PAL,N?'nw':'se',jo[4]):person(g,x,y,N?3:0,tm,u.pal||PAL,jo[4],HS,false,N?-1:1,void 0,N?'nw':'se')}else if(mtd){CA=null;rideBat(g,B.rp,x,y,1.3,tm,fl,b,bk)}")
rep("(g,u.id,0,0,sc,foe?1:-1,tm,fl&&!dd,false,!foe,0,run?(jo[2]?tm/260:bk/300):null)", "(g,u.id,0,0,sc,jo[3]==2?-1:foe||jo[3]?1:-1,tm,fl&&!dd,false,jo[3]==2||!foe&&!jo[3],0,run?(jo[4]!=null?jo[4]:jo[2]?tm/260:bk/300):null)")
rep("if(!jo[0]&&!jo[1]&&B.cur==u", "g.globalAlpha=jo[5]==null?1:jo[5];if(!jo[0]&&!jo[1]&&B.cur==u")
rep("for(const f of BARS)f();BARS.length=0;", "g.globalAlpha=1;for(const f of BARS)f();BARS.length=0;")
# 포획할 짐승은 쓰러지지 않게 (bMercy, v38_flee.js). 포획 시도는 그 차례에 가장 먼저 한다
rep("if(a.t=='swap')a.s=1e8", "if(a.t=='swap')a.s=1e8;if(a.t=='cap'){a.s=2e8;B.capT=a.tg}")
rep("await bRoundEnd(foes);[hero,", "await bRoundEnd(foes);B.capT=null;[hero,")
rep("if(t){ha={t:'cap',tg:t};break}}", "if(t){ha={t:'cap',tg:t};B.man=1;ui();break}}")
rep("u.hp=Math.max(0,u.hp-d);B.ft.push({u,t:'-'+d", "u.hp=Math.max(bMercy(u),u.hp-d);B.ft.push({u,t:'-'+d")
rep("function autoTap(){audio();snd('tap');", "function autoTap(){if(window.apTap&&apTap())return;audio();snd('tap');")
# 포획 모션 (capRun, v38_flee.js)
rep("%)`);await sleep(900);\n    if(Math.random()<capRate(t)){", "%)`);const ok38=Math.random()<capRate(t);await capRun(t,ok38);\n    if(ok38){")
rep("     snd('catch');await msg(`${SP[m.id].n}", "     if(B.pets.includes(m)){B.cm=null;B.cj=now()}else if(reduce)snd('catch');await msg(`${SP[m.id].n}")
rep(":'처음 능력치 · '+v0Txt(m),1500);tip('pet')}", ":'처음 능력치 · '+v0Txt(m),1500);B.cm=null;B.cj=0;tip('pet')}")
rep("up=f=>f.hp>0||(", "up=f=>f.hp>0||cmOf(f)||(")
rep("dd=u.hp<=0?Math.min(1,", "dd=u.hp<=0&&!cmOf(u)?Math.min(1,")
rep("b.at&&tm-b.at<820?tm-b.at:-1,ak=u.hero&&!mtd&&b.at?tm-b.at:-1", "b.at&&tm>=b.at&&(tm-b.at)*(b.av||1)<820?(tm-b.at)*(b.av||1):-1,ak=u.hero&&!mtd&&b.at?(tm-b.at)*(b.av||1):-1")
# 펫 꺼내기 (v38_auto.js): 쓰러진 펫은 물러나기만 하고, 다음 펫은 주인공이 차례를 써서 꺼낸다
rep("if(B.pets[i].hp<=0){const nx=S.pets.find(p=>p.hp>0&&p!=B.rp&&!B.pets.includes(p));if(nx){B.pets[i]=nx;place();await msg(`${nm(nx)}${j(nm(nx),'이','가')} 대신 앞으로 나섰다!`,800)}else B.pets.splice(i,1)}", "if(B.pets[i].hp<=0)B.pets.splice(i,1);B.aim=null;")
rep("{t:'도망',ic:'run'}],1);if(i<0)continue;", "{t:'도망',ic:'run'},...(petSpare()?[{t:'펫',ic:'pet'}]:[])],1);if(i<0)continue;if(i==6){const L=S.pets.filter(p=>p.hp>0&&p!=B.rp&&!B.pets.includes(p));if(L.length==1){ha={t:'out',to:L[0]};break}log('누구를 꺼낼까?');const k=await choose([...L.map(p=>`${nm(p)} Lv${p.lv}`),'뒤로']);if(L[k]){ha={t:'out',to:L[k]};break}continue}")
rep("else if(a.t=='ph38')", "else if(a.t=='out')await petOut(a.to);\n   else if(a.t=='ph38')")
rep("if(a.t=='swap')a.s=1e8;", "if(a.t=='swap'||a.t=='out')a.s=1e8;")
# 돌바람 마을 새 배치 (v38_vilmap.js): 지형을 읽은 바로 뒤에 끼운다
rep("// 두 번째 대륙(data/world2.js)은 같은 칸 배열의", open(os.path.join(HERE, 'v38_vilmap.js'), encoding='utf8').read() + "\n// 두 번째 대륙(data/world2.js)은 같은 칸 배열의")
rep("if(CRW.tap&&CRW.tap(wx,wy))return;goTo(", "if(CRW.tap&&CRW.tap(wx,wy))return;if(vlGo(wx,wy))return;goTo(")
rep("label(g,MAPS[e.to].n,cx,cy-90)", "if(!(VL38&&S.map=='village'&&VB38[e.to.slice(2)]))label(g,MAPS[e.to].n,cx,cy-90)")
# 지도 그림: 실제 지형을 줄여 그린 것 (assets/maps/real1~4.webp). 예전 그림 world*.jpg 는 그대로 두고 쓰지 않는다
rep("window.RES.textures.world=WD.img||'assets/maps/world.jpg'}", "window.RES.textures.world=WD.img||'assets/maps/world.jpg';if(window.V38&&V38.maps&&window.RES&&window.RES.textures)window.RES.textures.world=V38.maps[0]}")
# 지도 창 「이 지역」: 마을 건물은 건물 이름 하나만 적고, 건물에 딸린 사람 이름은 뺀다
rep("dot(X,Y,'#6fe6ff',8);lab(X,Y+28,MAPS[e.to].n,'#c8f4ff',19)}}", "dot(X,Y,'#6fe6ff',8);if(!vlOwn(e))lab(X,Y+28,MAPS[e.to].n,'#c8f4ff',19)}}vlLabs(at,same,inb,lab);")
rep("dot(X,Y,'#ffe066',7);lab(X,Y-12,n.n,'#fff',18)}}", "dot(X,Y,'#ffe066',7);if(!vlOwn(n))lab(X,Y-12,n.n,'#fff',18)}}")
rep("for(const e of LANDX){if(!same(e))continue;const[X,Y]=at(e.x,e.y),ok=", "for(const e of LANDX){if(!same(e)||vlOwn(e))continue;const[X,Y]=at(e.x,e.y),ok=")
# 화면 반복: 1초에 60번까지, 한 장을 그리다 오류가 나도 멈추지 않는다 (v38_light.js)
rep("function frame(tm){if(mv&&", "function frame(tm){requestAnimationFrame(frame);if(tm-LG38.l<LG38.hz&&tm>=LG38.l)return;LG38.l=tm;try{frameGo(tm)}catch(e){if(LG38.er++<5)console.error('화면',e)}}\nfunction frameGo(tm){if(mv&&")
rep("frTick(tm);if(B)drawBattle(tm);else drawMap(tm);requestAnimationFrame(frame)}", "frTick(tm);if(B)drawBattle(tm);else drawMap(tm)}")
# 합동 공격으로 쓰러뜨린 짐승(f.gk)은 한 마리마다 경험치 V38.gangXp 배
rep("const foeXp=f=>Math.round(SP[f.id].xp*(1+.35*(f.lv-1)));", "const foeXp=f=>Math.round(SP[f.id].xp*(1+.35*(f.lv-1))*(f.gk?(window.V38&&V38.gangXp)||1:1));")
rep("t.hp-sum);if(t.hp<=0)bKill(us,t);", "t.hp-sum);if(t.hp<=0){t.gk=1;syGang();bKill(us,t);if(B.foes.includes(t)&&window.V38&&V38.gangXp>1)B.ft.push({u:t,t:`경험치 ×${V38.gangXp}`,t0:now()+260,c:'#b6f28a',dy:us.length>2?52:24})}")
rep('const gangNear=(a,b)=>Math.random()<gangP(a,b);','const gangNear=(a,b)=>!!syGk()||Math.random()<gangP(a,b);')
# 퀘스트 자동 진행도 펫이 있으면 스스로 포획하지 않는다 (자동은 공격만)
rep("AQ.on&&!B.boss&&!B.opt.nc&&!B.test&&S.pets.length<3&&S.q>=1", "AQ.on&&!B.boss&&!B.opt.nc&&!B.test&&!S.pets.length&&S.q>=1")
# 자동 이동을 뺐다: 도움말과 안내의 글
s = s.replace("'마을 밖을 걷거나 자동 이동을 켠다.'", "'마을 밖을 걷는다.'").replace("Q 자동 사냥, ", "").replace("「자동」을 누르면 알아서 돌아다니며 사냥합니다. 다시 누르거나 직접 움직이면 멈춥니다. 메뉴의 「자동 사냥」에서 기술과 약초를 쓸지 정합니다.", "전투 화면의 「자동 전투」를 누르면 알아서 공격합니다. 다음 전투에도 이어지고, 다시 누르면 꺼집니다. 1레벨 짐승이 나오면 잠깐 기다립니다.")
# 화면에는 칸 하나씩 잘라 둔 작은 조각만 그린다 (v38_light.js 의 pcAt, pcF, bmOf). 큰 묶음을 그대로 그리면 폰의 그래픽 메모리가 차서 다시 올리는 일이 되풀이되어 버벅인다
rep("c.drawImage(sheetOf(a),a[0],a[1],a[2],a[3],-a[4]/u,-a[5]/u,a[2]/u,a[3]/u);c.restore()}", "const pc=pcAt(a);pc?c.drawImage(pc,-a[4]/u,-a[5]/u,a[2]/u,a[3]/u):c.drawImage(sheetOf(a),a[0],a[1],a[2],a[3],-a[4]/u,-a[5]/u,a[2]/u,a[3]/u);c.restore()}")
rep("else c.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f.cv?f.cv.width:f[2],f.cv?f.cv.height:f[3],-f[4],-f[5],f[2],f[3]);c.restore()}", "else{const pc=f.cv?null:pcF(q,f);pc?c.drawImage(pc,-f[4],-f[5],f[2],f[3]):c.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f.cv?f.cv.width:f[2],f.cv?f.cv.height:f[3],-f[4],-f[5],f[2],f[3])}c.restore()}")
rep("c.drawImage(ov.cv||cq.cv,ov.cv?0:ov[0],ov.cv?0:ov[1],ov[2],ov[3],-ov[4],-ov[5]-ob,ov[2],ov[3])", "{const pc=ov.cv?null:pcF(cq,ov);pc?c.drawImage(pc,-ov[4],-ov[5]-ob,ov[2],ov[3]):c.drawImage(ov.cv||cq.cv,ov.cv?0:ov[0],ov.cv?0:ov[1],ov[2],ov[3],-ov[4],-ov[5]-ob,ov[2],ov[3])}")
rep("const c=document.createElement('canvas');c.width=W;c.height=HH;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.buffer),W,HH),0,0);cv.push(c)", "cv.push(bmOf(new ImageData(new Uint8ClampedArray(o.buffer),W,HH)))")
rep("return aqLv(13,'타오름과 싸우기')||", "return aqLv(12,'타오름과 싸우기')||")
# ---- 새 구획 ----
MARK = '/* ---------- 시작 ---------- */'
assert s.count(MARK) == 1
MODS = [f for f in ['v38_fast.js', 'v38_zoom.js', 'v38_hero.js', 'v38_enc.js', 'v38_fame.js', 'v38_sky.js', 'v38_ride.js', 'v38_skill.js', 'v38_ground.js', 'v38_cave.js', 'v38_win.js', 'v38_reb.js', 'v38_sky5.js', 'v38_wear.js', 'v38_pet.js', 'v38_pwin.js', 'v38_dex.js', 'v38_music1.js', 'v38_menu.js', 'v38_craft.js', 'v38_store.js', 'v38_crowd.js', 'v38_juice.js', 'v38_event.js', 'v38_duel.js', 'v38_team.js', 'v38_wins.js', 'v38_sound.js', 'v38_emote.js', 'v38_wins2.js', 'v38_limb.js', 'v38_new.js', 'v38_start.js', 'v38_flee.js', 'v38_auto.js', 'v38_first.js', 'v38_tier.js', 'v38_village.js', 'v38_lotto.js', 'v38_sell.js', 'v38_story.js', 'v38_quest.js', 'v38_coin.js', 'v38_rev.js', 'v38_result.js', 'v38_look.js', 'v38_gift.js', 'v38_land.js', 'v38_light.js', 'v38_field.js', 'v38_noegg.js', 'v38_noshy.js', 'v38_magic.js', 'v38_cut.js', 'v38_boot.js', 'v38_slice.js', 'v38_world.js', 'v38_tiles.js', 'v38_gang.js', 'v38_dodge.js', 'v38_over.js', 'v38_party.js', 'v38_life.js', 'v38_tribe.js', 'v38_fire.js', 'v38_water.js', 'v38_earth.js', 'v38_wind.js', 'v38_fland.js', 'v38_fire2.js', 'v38_wland.js', 'v38_wind2.js', 'v38_eland.js', 'v38_earth2.js', 'v38_sea.js', 'v38_water2.js', 'v38_days.js', 'v38_pass.js', 'v38_wind3.js', 'v38_band.js', 'v38_earth3.js', 'v38_isle.js', 'v38_water3.js', 'v38_arena.js', 'v38_fire3.js', 'v38_guest.js', 'v38_down.js', 'v38_again.js', 'v38_ring.js', 'v38_guide.js', 'v38_exit.js', 'v38_gear.js', 'v38_drop.js', 'v38_talk.js', 'v38_dlg.js', 'v38_learn.js', 'v38_cmd.js', 'v38_noauto.js', 'v38_foetag.js', 'v38_each.js', 'v38_elm.js', 'v38_statue.js', 'v38_pty.js', 'v38_fall.js', 'v38_ios.js', 'v38_calm.js', 'v38_pm.js', 'v38_wall.js', 'v38_ore.js', 'v38_wide.js', 'v38_town.js', 'v38_fill.js', 'v38_ko.js', 'v38_body.js', 'v38_forge.js', 'v38_brace.js', 'v38_kind.js', 'v38_idle.js', 'v38_hit.js', 'v38_make.js', 'v38_use.js', 'v38_mount.js', 'v38_foegang.js', 'v38_ask.js', 'v38_rec.js'] if os.path.exists(os.path.join(HERE, f))]
s = s.replace(MARK, '\n\n'.join(open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n') for f in MODS) + '\n\n' + MARK)
_k = s.count('t.hp=Math.max(0,t.hp-'); assert _k >= 4, _k; s = s.replace('t.hp=Math.max(0,t.hp-', 't.hp=Math.max(bMercy(t),t.hp-'); print('포획 보호 자리', _k)
# ---- 펫 이름과 용어 통일: 만들어진 글 전체에 마지막으로 (tools/text/words38.py) ----
sys.path.insert(0, os.path.join(HERE, '..', '..', 'tools', 'text'))
from words38 import convert
s = convert(s)
# 첫걸음 (v38_first.js): 첫 퀘스트는 열매 도둑 쫓기. 촌장의 보상은 그림으로 보여 준다. 용어를 바꾼 뒤의 글로 찾는다
assert s.count("q==1&&S.pets.length") == 3
s = s.replace("S.q==1&&S.pets.length)", "S.q==1&&q1ok())").replace("(q==1&&S.pets.length)", "(q==1&&q1ok())")
rep("if(S.q==1)return S.map=='grass'?null:zonePt('grass');", "if(S.q==1)return e1Guide();")
rep("if(q==1)return{hunt:'grass',cap:1,txt:'초원에서 짐승 포획'};", "if(q==1){const p=e1Plan();if(p)return p}")
rep("'초원에서 짐승을 포획해 촌장에게 돌아가자.'", "e1Goal()")
rep("mon(g,n.mon,cx,cy+6,n.ms||1.9,-1,tm)", "mon(g,n.mon,cx,cy+6,n.ms||1.9,n.fc||-1,tm,false,false,false,0,n.run?tm/230:null)")
_i = s.index("if(S.q==0){await talk("); _j = s.index("else if(S.q==2){if(S.kills<6)", _i)
s = s[:_i] + """if(S.q==0){await talk(['촌장: 왔구나, 나루야. 오늘은 네 성년식이란다.','촌장: 부족의 사냥꾼은 평생을 함께할 벗과 길을 떠나지. 이 피치피그가 네 벗이 되고 싶다는구나.']);if(!S.fl.st0)await starterWin();mode='talk';ui();await talk([S.fl.gl2?'촌장: 펫은 늘 네 곁에서 함께 싸운단다. 먼저 한번 쓰다듬어 주거라.':'촌장: 좋은 눈빛이구나. 나무 몽둥이와 가죽옷을 가방에 넣어 두었다. 둘 다 장착하고 나서거라.','촌장: 먼저 마을 밖 초원에서 벗과 손발을 맞춰 보거라. 세 번만 이기면 감이 올 게다.']);S.q=1;S.fl.e1=0;S.fl.ew=0;tip('mark')}
 else if(S.q==1){if(!q1ok())await talk([['촌장: 초원에서 짐승과 세 번 겨뤄 이겨 보거라.','촌장: 간밤에 곳간의 열매가 사라졌는데, 초원으로 달아난 녀석을 보았다더구나.','촌장: 대장장이 무쇠가 재료만 있으면 좋은 도끼를 만들어 준단다.','촌장: 물빛 호숫가에 대왕 퐁당이가 눌러앉아 물을 못 긷는구나.'][E1()]]);else{await talk(['촌장: 벌써 이만큼 해냈구나! 훌륭하다.','촌장: 요즘 동북쪽 안개 밀림의 짐승들이 사나워졌단다. 여섯 마리만 물리쳐 기세를 꺾어 다오.','촌장: 동문을 나서 호숫가 길을 따라가다 다리를 건너면 밀림이란다.','안개 밀림으로 가는 길이 열렸다.']);rwd({...ST38.q1,xp:qXp()});S.q=2;S.kills=0;save()}}
 """ + s[_j:]
rep("if(q==2)return aqLv(4,'안개 밀림에 가기')||{hunt:'jungle',", "if(q==2)return{hunt:'jungle',")
rep("if(WEP[S.hero.wep].v<WEP.spear.v)S.hero.wep='spear';S.q=3}", "if(WEP[S.hero.wep].v<WEP.spear.v)S.hero.wep='spear';rwd({...ST38.q2,xp:qXp()});S.q=3}")
rep("if(!w.hidden&&w.querySelector('.ev38')||!(r.sh||", "if(!w.hidden&&w.querySelector('.ev38')||!(r.sh||r.xp||")
# 펫 서열 (v38_tier.js): 희귀한 짐승, 발자국, 알에서는 그 지역의 흔한 펫만. 사신수는 환생한 뒤에만 포획한다
rep("const fs=w0(M),t=M.enc&&M.enc.t;if(t&&Math.random()<", "const fs=w0(M),t=M.enc&&tCom(M.enc.t);if(t&&Math.random()<")
rep("delete S.fl.trk;const top=Math.max(...A.t.map(e=>rar(e[0]))),id=pick(A.t.filter(", "delete S.fl.trk;const top=Math.max(...tCom(A.t).map(e=>rar(e[0]))),id=pick(tCom(A.t).filter(")
rep("(MAPS[e.z]&&MAPS[e.z].enc||MAPS[TWZ[0]].enc).t.map(q=>q[0])", "tCom((MAPS[e.z]&&MAPS[e.z].enc||MAPS[TWZ[0]].enc).t).map(q=>q[0])")
rep("...(e.ch?[[e.chn||'줄거리를 더 진행한다',S.ch>=e.ch]]:[])]", "...(e.ch?[[e.chn||'줄거리를 더 진행한다',S.ch>=e.ch]]:[]),...(e.rb?[[`환생 ${e.rb}번 (지금 ${rebN()}번)`,rebN()>=e.rb]]:[])]")
rep("const cap=!!(D.cap&&w>0);await battle(", "const cap=!!(D.cap&&w>0&&sealOK(D.sp));await battle(")
rep("nocap:D.cap?'신수는 증표를 얻은 뒤의 재도전에서만 포획할 수 있다.'", "nocap:D.cap?SEAL38.has(D.sp)?'사신수는 환생한 사람만 주인으로 받아들인다.':'한 번 이긴 뒤의 재도전에서만 포획할 수 있다.'")
rep("의 증표를 얻었다. 이제 다시 도전하면 전투 중에 「포획」으로 포획할 수 있다. 체력을 많이 깎고, 재우거나 독을 걸면 더 잘 된다.`", "의 증표를 얻었다. `+(sealOK(D.sp)?'다시 도전하면 「포획」할 수 있다. 체력을 많이 깎고, 재우거나 독을 걸면 더 잘 된다.':'환생한 뒤에 다시 도전하면 포획할 수 있다.')")
# 환영 선물(셋 중 한 마리)은 붉은 산 이야기를 마친 뒤에 고른다
s = s.replace("S.q>=2&&!S.fl.wl&&V35.welcome", "S.q>=4&&!S.fl.wl&&V35.welcome")
# 「도구」 → 「소모품」 (가방, 상점, 제작)
for a, b, n in [("'도구'", "'소모품'", 5), ('도구와 장비는', '소모품과 장비는', 1)]:
    assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
# 포획한 뒤에는 성장률과 처음 능력치를 알려 주지 않는다. 펫 창에서 본다
_a = "(Lv${m.lv} · 성장률 ${grade(m)})`,1500);await msg(m.wl?"; assert s.count(_a) == 1; _i = s.index(_a); _j = s.index("B.cm=null;B.cj=0;", _i); s = s[:_i] + "(Lv${m.lv})`,1500);" + s[_j:]
# 조련사: 펫 팔기 (v38_sell.js)
_a = "'펫 탑승서','다음에']);if(i==0)await boxWin();"; assert s.count(_a) == 1; s = s.replace(_a, "'펫 탑승서','펫 팔기','다음에']);if(i==3){await sellWin();mode='talk';ui();continue}if(i==0)await boxWin();")
# 밀림을 마치면 바로 산으로 보내지 않고 마을 이야기부터 (v38_story.js)
_a = "'뼈창을 받았다! 마을 북쪽 붉은 산 동굴로 가는 길이 열렸다.'"; assert s.count(_a) == 1; s = s.replace(_a, "'뼈창을 받았다!','촌장: 하지만 지금 가기에는 이르단다. 산에서 날아온 재로 마을 샘물이 탁해졌다는구나. 먼저 약초꾼을 찾아가 보거라.'")
# 깨움 깃털을 없앤다 (전투가 끝나면 쓰러진 펫도 체력 1로 일어난다, v38_rev.js). 상으로 주던 곳은 큰 약초 두 개씩
def one(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a); s = s.replace(a, b)
one(",feather:{n:'깨움 깃털',d:'쓰러진 펫을 깨운다',p:80}}", "}")
# 반지와 기력(12-31): 캐릭터의 기술은 반지에서 나온다(v38_ring.js)
one("else if(a.t=='guard'){snd('guard');", "else if(a.t=='guard'){if(RG40&&u===hero)RG40.add(RG40.D.ki.guard);snd('guard');")
one("ty=rd?top+bh/2+3.5:top+bh+10;", "k4=RG40&&u==S.hero&&RG40.bar()?4:0,ty=rd?top+bh/2+3.5:top+bh+10+k4;")
one("if(rd)bBarRide(B.rp,b,top+bh+4)", "if(rd)bBarRide(B.rp,b,top+bh+4+k4)")
one("깨움 깃털 1개를 받았다!'],give(){S.inv.feather++;", "큰 약초 2개를 받았다!'],give(){S.inv.big=(S.inv.big||0)+2;")
one("it:['feather',1]", "it:['big',2]"); one("item:[['feather',1]]", "item:[['big',2]]")
s = s.replace(" (쓰러진 펫도 일어났다)", "")
# 주인공의 기본 성장: 한 레벨에 공격력 1.3 · 방어력 0.9 · 순발력 0.6 (2.8) 이던 것을 V38.heroGr (합 1.2) 로. 직접 찍는 3점과 체력 5는 그대로
one("Math.round((u.n20?4:8)+.6*l)", "Math.round((u.n20?4:8)+HGR38[2]*l)"); one("Math.round((u.n20?5:10)+1.3*l)", "Math.round((u.n20?5:10)+HGR38[0]*l)"); one("Math.round((u.n20?3:7)+.9*l)", "Math.round((u.n20?3:7)+HGR38[1]*l)")
one("const b=mk('lord',14);b.g=[1,1,1,1];", "const b=mk('lord',14);b.g=[1,1,1,1];{const e=window.V38&&V38.bossEase;if(e)b.t={hp:e.first[0],atk:e.first[1]}}")
one("const batPet=()=>S.pets.find(p=>p.fgt)||", "const batPet=()=>S.pets.find((p,i)=>p.fgt&&!(S.ride&&i==S.act))||")
one("v=Math.min(m-u.hp,Math.round(m*s.heal));u.hp+=v;snd('heal');", "rv=Math.round(m*s.heal),rp=u.hero&&rdPet(),v=rp?rdHeal(rv)[0]:Math.min(m-u.hp,rv);if(!rp)u.hp+=v;snd('heal');")
# 탑승 중 순발력: 둘 중 빠른 쪽만 쓰던 것(찍어도 안 오름)을 나루의 순발력에 탄 펫 순발력의 RIDE.sp 배를 더하는 것으로
one("spd:q?Math.max(sp,q.spd)+RIDE.spd:sp", "spd:q?sp+Math.round(q.spd*RIDE.sp)+RIDE.spd:sp"); one("const RIDE={atk:.6,def:.3,spd:2,share:.6};", "const RIDE={atk:.6,def:.3,sp:.5,spd:2,share:.6};"); one("순발력은 둘 중 빠른 쪽 + RIDE.spd", "순발력에 탄 펫 순발력의 RIDE.sp 배 + RIDE.spd 가 더해지고")
# 탑승 중 속성: 때릴 때와 나루가 맞을 때는 나루의 속성, 탄 펫이 맞는 몫은 펫의 속성
one("el:q?q.el:null,ea:q?q.ea:null}}", "el:null,ea:null}}"); one("const q=st(m);let d2=Math.max(1,Math.round((a.atk*mult*e-q.def*.4)", "const q=st(m),e2=a.ea&&q.ea?emul2(a.ea,q.ea):1;let d2=Math.max(1,Math.round((a.atk*mult*e2-q.def*.4)")
one("속성은 탄 펫의 것이다.", "속성은 나루의 것이다. 맞을 때는 나루와 탄 펫이 저마다 제 속성으로 피해를 셈한다."); one("펫의 공격력과 방어력 일부, 속성이 나루에게 더해지고", "펫의 공격력, 방어력, 순발력 일부가 나루에게 더해지고")
s = s.replace("탑승 중에는 펫의 속성을 쓴다.", "탑승 중에 맞으면 나루와 펫이 각자 자기 속성으로 피해를 받는다."); s = s.replace("탑승 중에는 예전처럼 탄 펫의 속성을 쓴다.", "탑승해도 나루의 속성을 쓴다.")
# 전투 중에 창 보기 (v38_look.js): 창이 열려 있어도 전투는 진행되고, 저장하지 않고, 화면 상태를 건드리지 않는다
one("function save(){if(noSave)return;", "function save(){if(noSave||window.LK38&&!window.LK38.sv)return;")
one("const end=async r=>{\n  if(B.test)", "const end=async r=>{\n  if(r!='win')await lookEnd(r);\n  if(B.test)")
one("foes.forEach(f=>delete f.nick);B=null;", "await lookEnd(r);foes.forEach(f=>delete f.nick);B=null;")
one("function charWin(tab0){if(mode!='map'||mv||pending)return;mode='menu';path=[];dest=null;ui();", "function charWin(tab0){if(!window.LK38){if(mode!='map'||mv||pending)return;mode='menu';path=[];dest=null;ui()}")
one("const shut=()=>{const left=PD.some(x=>x);winShut();save();mode='map';idle();", "const shut=()=>{const left=PD.some(x=>x);if(window.LK38){winShut();window.LK38.end();if(left)toast('저장하지 않은 점수는 그대로 남아 있다.');return}winShut();save();mode='map';idle();")
# 1장이 끝나기 전에는 알이 나오지 않는다 (v38_gift.js eggOK)
one("else if(r<.94&&typeof eggAdd=='function'){", "else if(r<.94&&typeof eggAdd=='function'&&eggOK()){")
one("if(B&&!B.test&&!B.opt.soft&&Math.random()<(EGG.drop||0)", "if(B&&!B.test&&!B.opt.soft&&eggOK()&&Math.random()<(EGG.drop||0)")
# 땅 조각: 그릴 것의 목록(landOps)과 그리기(landPaint)를 나눈다. 그리기는 워커에서 한다 (v38_land.js)
_i = s.index("function landChunk(ci,cj){"); _j = s.index(" return c}\n", _i) + len(" return c}\n")
_old = s[_i:_j]; assert _old.count("layer(") == 9 and len(_old) < 6000, (_old.count("layer("), len(_old))
s = s[:_i] + open('v38_landops.js', encoding='utf8').read() + s[_j:]
one("cap=LCHUNK.size<2?99:1;let made=0;LTICK++;", "cap=LCHUNK.size<2?99:1;let made=0;LTICK++;if(landWk(i0,i1,j0,j1))return;")
# 화면 전체를 덮는 칠 줄이기 (v38_land.js 의 veil38): 둘레를 어둡게 하던 그러데이션은 매 장 칠하지 않고 화면 위에 얹은 요소 하나로, 바탕색은 땅 조각이 다 있으면 칠하지 않는다
one("const cv=$('cv'),g=cv.getContext('2d'),", "const cv=$('cv'),g=cv.getContext('2d',{alpha:false}),")
one("g.fillStyle=M.cave?'#140c0a':M.land?'#2f7fcf':'#1c2a18';g.fillRect(0,0,W,H);", "if(!M.land||!landAll(VW,VH)){g.fillStyle=M.cave?'#140c0a':M.land?'#2f7fcf':'#1c2a18';g.fillRect(0,0,W,H)}")
one("const fd=g.createRadialGradient(W/2,H/2,Math.max(W,H)*.34,W/2,H/2,Math.max(W,H)*.64);fd.addColorStop(0,'rgba(0,0,0,0)');fd.addColorStop(1,'rgba(10,8,4,.2)');g.fillStyle=fd;g.fillRect(0,0,W,H);", "veil38(M.cave?'c'+(M.vig||'20,6,2'):'m');")
one("if(M.cave){const r=g.createRadialGradient(W/2,H/2,90,W/2,H/2,420);r.addColorStop(0,`rgba(${M.vig||'20,6,2'},0)`);r.addColorStop(1,`rgba(${M.vig||'20,6,2'},.65)`);g.fillStyle=r;g.fillRect(0,0,W,H)}", "")
one("{const v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.36,W/2,H/2,Math.hypot(W,H)*.56);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,M.cave?'rgba(20,6,2,.6)':'rgba(20,30,10,.18)');g.fillStyle=v;g.fillRect(0,0,W,H)}", "veil38(M.cave?'bc':'b');")
# 필드 끊김: 걷는 그림의 원래 함수를 워커에 보낼 수 있게 남기고, 탄 자리 값은 그림마다 따로 적는다 (v38_field.js)
one("const gf=ph=>Math.floor((ph%1+1)%1*GF);", "const GAIT0=gait,gf=ph=>Math.floor((ph%1+1)%1*GF);")
one("const v=RFX.get(key);if(v&&v.sig==sig)return v;", "const k2=key+'~'+sig+(f?'~'+f.slice(2,6).join():''),v=RFX.get(k2);if(v)return v;if(rfWait(m))return null;")
one("RFXB=0;if(o)RFX.set(key,o);return o}", "RFXB=0;if(o){RFX.set(k2,o);rfSave()}return o}")
one("if(wild)o.push('나오는 지역에서 얻은 알');else if(hg.length)o.push(`사냥터 「${hg[0]}」에서 얻은 알`);return o}", "if(window.V38&&V38.lotto)V38.lotto.rank.forEach((r,i)=>{if((r.pets||[]).includes(id))o.push(`마을 복권 ${i+1}등`)});return o}")
# 새 그림 v9: 무늬 수 한도를 늘리고, 굴 밖의 벽은 그리지 않는다 (v38_world.js)
one("for(const name of Object.keys(T).slice(0,40))", "for(const name of Object.keys(T).slice(0,90))")
one("/^o_(b_|symbol$)/.test(k)?1:0", "/^o_(b_|symbol$|cl_|dc_|pt_)/.test(k)?1:0")
one("t=M.m[y]?.[x]??(hash(x*3+1,y*5+2)>", "t=M.m[y]?.[x]??(M.cv39?0:hash(x*3+1,y*5+2)>")
# 사용자 목록(resource-pack.user.json)에 같이 적힌 예전 바탕 무늬(textures/dirt.jpg 처럼 이름이 같은 파일)는 새 무늬를 덮지 않는다. 다른 파일을 적었으면 그것을 쓴다
one("man.textures={...(man.textures||{}),...m2.textures}", "{const T=man.textures||{};man.textures={...T,...Object.fromEntries(Object.entries(m2.textures).filter(([k,f])=>!T[k]||!new RegExp('^textures/'+k+'[.](jpe?g|png|webp)$').test(String(f))))}}")
# 기술 모션 (v38_magic.js): 짐승 아래와 위에 효과를 그리고, 회복 기술과 물약에도 붙인다
one(" batNight37(tm);if(B.opt&&B.opt.giant)giantBg(tm);", " batNight37(tm);if(B.opt&&B.opt.giant)giantBg(tm);mgUnder(tm);")
one(" B.ft=B.ft.filter(f=>tm-f.t0<900);jFt(tm);", " mgOver(tm);B.ft=B.ft.filter(f=>tm-f.t0<900);jFt(tm);")
one("const s=a.sk;if(s.heal){const m=st(u).mhp", "const s=a.sk;if(s.heal){await cast38(u,s.n,'heal');const m=st(u).mhp")
one("else if(kd.h){const al=[...bAl(),...bRp()]", "else if(kd.h){await cast38(u,n,'heal');const al=[...bAl(),...bRp()]")
one("else await msg(useItem(a.it,a.tg),850)}", "else{const h=a.tg.hp,s=useItem(a.it,a.tg),v=a.tg.hp-h;if(v>0&&(a.tg==hero||B.pets.includes(a.tg)))B.ft.push({u:a.tg,t:'+'+v,t0:now(),c:'#9f9'});await msg(s,850)}}")
one("돌 한가운데에 반짝이는 알이 놓여 있다.", "돌 한가운데에 스톤이 수북이 쌓여 있다.")
# 전투 진형: 간격을 넓히고 양쪽을 뒤로 물린다 (값은 V38.form). 1열 = 뒷줄, 2열 = 앞줄. 다섯 마리까지는 모두 앞줄, 넘으면 나머지가 뒷줄에 선다
one("BSX=74,BSY=27,HS=1.25", "BF38=window.V38&&V38.form||{sx:[74,74],sy:27,far:[92,.42],gap:[66,.42]},BSX=BF38.sx[1],BSY=BF38.sy,HS=1.25")
one("const k=col-2,o=(team?1:-1)*(92+row*66);return{x:360+o+k*BSX,y:250+o*.42-k*BSY}", "const k=col-2,d=team?1:-1,Q=B&&B.ex&&(B.ex.length>=3?BF38.big:!B.boss&&!B.ex.length&&B.foes.length<=3&&BF38.solo)||BF38,F=Q.far,G=team?Q.ug||Q.gap:B&&B.fm=='team'&&Q.tg||Q.gap,U=team&&Q.us||!team&&B&&B.fm=='team'&&Q.ts||[0,0,Q.sy];return{x:360+d*(F[0]+row*G[0])+k*(!team&&B&&B.fm=='team'&&Q.tx&&Q.tx[0]||Q.sx[team?1:0])+U[0],y:250+d*(F[0]*F[1]+row*G[0]*G[1])-k*U[2]+U[1]}")
# 보스 이름표가 화면 위로 나가지 않게
one("label(g,`${nm(u)} Lv${u.lv}`,b.x,b.y-(u.hero?(B.rp?44*1.3*z+44:84):sc*z*(foe&&B.boss?62:50)*(CUST[u.id]?.o.s||1))-6-5)", "label(g,`${nm(u)} Lv${u.lv}`,b.x,Math.max(250+(18-bY())/bZ(),b.y-(u.hero?(B.rp?44*1.3*z+44:84):sc*z*(foe&&B.boss?62:50)*(CUST[u.id]?.o.s||1))-6-5))")
# 인원이 적어 세로로 자리가 남으면 가운데가 아니라 아래쪽에 세운다 (V38.form.low: 남는 자리의 몇 배만큼 내릴지, 0 이면 가운데)
one("bY=()=>{if(!B||!B.box)return H/2;const a=bSafe();return a.y+a.h/2-((B.box[1]+B.box[3])/2-250)*bZ()}", "bY=()=>{if(!B||!B.box)return H/2;const a=bSafe(),z=bZ();return a.y+a.h/2-((B.box[1]+B.box[3])/2-250)*z+(W<600?0:Math.max(0,a.h-(B.box[3]-B.box[1])*z)/2*(BF38.low||0))}")
# 우리 편도 사람 수가 짝수면 반 칸 옮겨 줄 가운데에 맞춘다
one("pl.forEach((p,i)=>{const c=BORD[i%5];put(p.u,1,c)", "pl.forEach((p,i)=>{const c=BORD[i%5]+(pl.length%2||B.pmax>1?0:.5);put(p.u,1,c)")
# 화면에 그릴 때의 부드럽게 단계: 'high' 는 그림마다 작은 판을 새로 만들고 열여섯 점씩 읽어서 한 장 값이 두 배쯤 든다. 밤에는 화면 전체에 한 번 더 걸려 더 느렸다. 'low' 와 눈으로는 같다
one("g.setTransform(DK,0,0,DK,0,0);g.imageSmoothingQuality='high'}", "g.setTransform(DK,0,0,DK,0,0);g.imageSmoothingQuality='low'}")
# 전투 빠르기(1.5, 2, 3배)는 없앴다. 하던 저장도 1배로 돌린다. S.bs 를 읽는 코드는 그대로 둔다(시험에서만 바꾼다)
one("if(typeof S.bs!='number'||!(S.bs>=1&&S.bs<=3))S.bs=1", "S.bs=1")
one("$('bsp').textContent='빠르기 ×'+S.bs", "")
one("{const e=mkEl('button','빠르기 ×1');e.id='bsp';", "if(0){const e=mkEl('button','빠르기 ×1');e.id='bsp';")
# 전투 차례: 양쪽을 섞어 순발력으로 정하되 확률로 뽑는다. 먼저 움직일 확률 = 내 순발력^K / (내 순발력^K + 상대 순발력^K), K 는 V38.spdK
one("const gangP=(a,b)=>", "const spdRoll=u=>Math.log(Math.max(1,st(u).spd))*(window.V38&&V38.spdK||3)-Math.log(-Math.log(Math.random()||1e-9));\nconst gangP=(a,b)=>")
one("a.s=st(a.u).spd*rnd(.85,1.15);", "a.s=spdRoll(a.u);")
# 합동 공격: 먼저 둘의 순발력이 비슷한지를 본다. 차이가 빠른 쪽의 30% 안이거나 3 이하(GANG.r, GANG.d, v3.5 에서 세운 기준)면 V38.gang.hi, 벗어날수록 줄어 차이가 far 를 넘으면 lo
# 느린 쪽이 살아 있는 가장 빠른 상대보다도 느리면 (느린 쪽/상대)² 만큼 더 줄어든다. 상대가 몇 마리인지는 보지 않는다
# 묶이면 사이에 상대의 차례가 있어도 앞선 쪽의 차례에 함께 친다. 안 묶이면 저마다 제 차례에 친다 (펫이 훨씬 빠르면 펫이 먼저 튀어나간다)
one("function gangPlan(acts){for(let i=0;", "function gangOdds(x,y,f){const Q=window.V38&&V38.gang||{hi:.9,lo:.08,far:.6},mn=Math.max(1,Math.min(x,y)),d=Math.abs(x-y),r=d/Math.max(1,x,y),w=ggOn()?GG38:{r:GANG.r,far:Q.far},s=d<=GANG.d||r<=w.r?1:Math.max(0,1-(r-w.r)/(w.far-w.r));return(Q.lo+(ggHi(Q.hi)-Q.lo)*s)*ggSlow(Math.min(1,mn/f)**2)}\nfunction gangPlan(acts){const fs=Math.max(1,...acts.filter(a=>a.foe&&a.u.hp>0).map(a=>st(a.u).spd)),near=(m,b)=>!!syGk()||ggRoll()<Math.max(...m.map(q=>gangOdds(st(q.u).spd,st(b).spd,fs)));for(let i=0;")
one("&&!b.grp&&gangNear(a.u,b.u))m.push(b)", "&&!b.grp&&near(m,b.u))m.push(b)")
# 레벨업 사냥터의 짐승도 한꺼번에 덤비지 않고 저마다 제 차례에 친다 (한 마리가 주는 피해는 그대로)
one("await pack38(acts.filter(b=>b.foe&&!b.used));continue", "await pack38([a]);continue")
one("B.ft.push({u:t,t:'모두 피했다!'", "B.ft.push({u:t,t:L.length>1?'모두 피했다!':'피했다!'")
one("snd(bk.length?'hit':'miss');hud();await sleep(600);", "snd(bk.length?'hit':'miss');hud();await sleep(L.length>1?600:420);")
# 빛나는 펫은 없앴다 (v38_noshy.js). 상의 셋째 값 1 은 S급 확정이라는 뜻이다
one("`펫 ${shy?'빛나는 ':''}${SP[id].n} Lv1`", "`펫 ${shy?'S급 ':''}${SP[id].n} Lv1`")
one("`맡겨 둔 펫: ${q[2]?'빛나는 ':''}", "`맡겨 둔 펫: ${q[2]?'S급 ':''}")
one("(shy?'빛나는 ':'')+SP[id].n", "(shy?'S급 ':'')+SP[id].n")
one("`${n} 님이 빛나는 ${SP[crPet(i)].n}", "`${n} 님이 S급 ${SP[crPet(i)].n}")
# 파티원이 탄 채로 싸우고, 내가 노린 적을 같이 노린다 (v38_party.js)
one("}else if(mtd){CA=null;rideBat(g,B.rp,x,y,1.3,tm,fl,b,bk)}else if(!fl)person(", "}else if(mtd){CA=null;rideBat(g,B.rp,x,y,1.3,tm,fl,b,bk)}else if(u.rm&&u.hp>0){CA=null;pyRide(u,x,y,tm,ak,fl,jo)}else if(!fl)person(")
one("else if(jo[3]&&jo[3]<3){const N=jo[3]==2;CA=null;mtd?", "else if(u.rm&&u.hp>0&&jo[3]&&jo[3]<3){CA=null;rider(g,u.rm,x,y,1.3,jo[3]==2?-1:1,jo[3]==2?3:0,tm,false,u.pal||PAL,jo[3]==2?'nw':'se',jo[4])}else if(jo[3]&&jo[3]<3){const N=jo[3]==2;CA=null;mtd?")
one("SP[B.rp.id].z*1.5:1.2):SP[u.id].z*(CUST[u.id]?.o.s||1)*(B.boss", "SP[B.rp.id].z*1.5:u.rm?SP[u.rm.id].z*1.4:1.2):SP[u.id].z*(CUST[u.id]?.o.s||1)*(B.boss")
one("for(const p of B.ex){if(p.u.hp>0)acts.push(exAct(", "pyPlan(acts,ha);for(const p of B.ex){if(p.u.hp>0)acts.push(exAct(")
one("u.lv>=4&&Math.random()<.35){const ks=skills(u)", "u.lv>=4&&Math.random()<.2){const ks=skills(u)")
# 그림 등록 수 제한 (펫 64마리를 더해 400 을 넘었다)
one("EXTMAX=400", "EXTMAX=1200")
# 경험치는 잡은 쪽이 가져간다: B.kx 에 적어 둔 몫. 다굴은 함께 친 모두. 우두머리 전투는 함께 싸운 모두가 받는다
one("out=[[h,Math.max(1,Math.round(tot*xpAdj(h,fl)))]];", "mine=u=>B.boss?tot:(kx.get(u)||0)+(B.kp||0)*(window.V38&&V38.partyXp||0),out=[[h,Math.round(mine(h)*xpAdj(h,fl))]];")
one("let x=tot*xpAdj(p,fl)*up*", "let x=mine(p)*xpAdj(p,fl)*up*")
# 치는 순간에 적을 정한다: 맨 위 적, 쓰러지면 아무나 (v38_party.js tgNow)
one("if(a.used)continue;{const gm=gangNow(a);", "if(a.used)continue;tgNow(a,alive());{const gm=gangNow(a);")
# 꼬리 움직임과 걷는 그림을 같이 쓸 때 걷는 그림 자리가 아직 없으면 그리다 멈추던 버그
one("LO.w,LO.h,f[4],f[5]],at,false,q.gc);if(G2){q.gc.delete(", "LO.w,LO.h,f[4],f[5]],at,false,q.gc||(q.gc=new Map()));if(G2){q.gc.delete(")
# 사냥꾼들의 일상 (v38_life.js): 대련이 끝난 말, 말 걸기 끄기
one("await msg(r=='win'?'시험 전투에서 이겼다.':r=='lose'?'시험 전투에서 졌다.':'시험 전투를 그만두었다.',700)", "{const n=opt.tm||'시험 전투';await msg(r=='win'?n+'에서 이겼다.':r=='lose'?n+'에서 졌다.':n+j(n,'을','를')+' 그만두었다.',700)}")
one("else UI.ch=0;saveUI();CRW.strip()})}", "else UI.ch=0;saveUI();CRW.strip()});if(UI.cw!==0&&LF)sw('사냥꾼이 말 걸기',UI.cl!==0,()=>{if(UI.cl===0)delete UI.cl;else UI.cl=0;saveUI();CRW.life.shut()})}")
# 파티 다굴: 공격력이 높은 사람의 피해가 더 크고, 피해가 한 사람씩 뜬 뒤 합친 피해가 뜬다 (v38_gang.js)
one("const d=st(t),gd=bx(t).guard,ps=us.map(", "const d=st(t),gd=bx(t).guard,av=ggAvg(us),ps=us.map(")
one("gangBonus||0)*(us.length-1))));", "gangBonus||0)*(us.length-1))*ggPow(us,a.atk,av)));")
one("snd(gd?'guard':cr?'crit':'hit');B.ft.push({u:t,t:'-'+sum,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});hud();\n log(`합동 공격!", "snd(gd?'guard':cr?'crit':'hit');ggShow(us,t,ps,sum)||B.ft.push({u:t,t:'-'+sum,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});hud();\n log(`합동 공격!")
one("await sleep(700);\n if(t.hp<=0){bx(t).dt=now();snd('faint');", "await sleep(GG38&&us.length>2?620:700);\n if(t.hp<=0){bx(t).dt=now();snd('faint');")
one("acts.sort((a,b)=>b.s-a.s);gangPlan(acts);", "acts.sort((a,b)=>b.s-a.s);gangPlan(acts);ggSort(acts);")
# 피하면 살짝 뒤로 물러난다 (v38_dodge.js)
one("x=b.x+qa*(b.lx||0)+rc*(b.rx||0)+jo[0],y=b.y+qa*(b.ly||0)-rc*3+jo[1],", "x=b.x+qa*(b.lx||0)+rc*(b.rx||0)+jo[0]+dgX(b,tm),y=b.y+qa*(b.ly||0)-rc*3+jo[1]+dgY(b,tm),")
one("if(bDodge(u,t,a,d)){B.ft.push({u:t,t:'빗나감'", "if(bDodge(u,t,a,d)){dgGo(u,t);B.ft.push({u:t,t:'빗나감'")
one("else B.ft.push({u:t,t:L.length>1?'모두 피했다!'", "else{const k=L.find(q=>q[1]==t);if(k)dgGo(k[0],t);B.ft.push({u:t,t:L.length>1?'모두 피했다!'")
one("'피했다!',t0:now(),c:'#cfe3ff'})}if(mt)B.ft.push(", "'피했다!',t0:now(),c:'#cfe3ff'})}}if(mt)B.ft.push(")
# 우리 팀 쪽(도망가는 쪽)에는 바위, 돌문 같은 꾸밈을 두지 않는다 (12-29 사용자 요청)
one("for(let i=0;i<9;i++){obj(g,M,1,i,i,360+([30,110,600,690,20,660,560,150,700][i]", "for(let i=0;i<9;i++){if([2,3,5,6,8].includes(i))continue;obj(g,M,1,i,i,360+([30,110,600,690,20,660,560,150,700][i]")

# 탄 펫의 체력 막대 한 줄을 더 비운다
one("B.box=[x0,y0,x1,y1]}", "B.box=[x0,y0,x1,y1+(B.rp?13:0)]}")
one("const t=H*.05,bt=H*(W<600?.3:.14)", "const t=H*(W<600?.05:.065),bt=H*(W<600?.3:.165)")
# 오른쪽 위 명령창에 우리 편이 가리면 왼쪽 빈자리만큼 옮긴다
one("const a=bSafe();return a.x+a.w/2-((B.box[0]+B.box[2])/2-360)*bZ()}", "const a=bSafe(),z=bZ(),x0=a.x+a.w/2-((B.box[0]+B.box[2])/2-360)*z+(W>=600&&B.ex&&B.ex.length>=3?Math.min(130,Math.max(0,(a.w-(B.box[2]-B.box[0])*z)/2))+(BF38.big.us[3]||0)*z:0);return x0-bHide(x0,z)}") # 넷 이상이면 오른쪽에 맞춘다. 짐승이 몇 마리든 우리 팀은 같은 자리에 선다 (form.big.us 의 넷째 값은 여백 안으로 더 들어가는 폭)
one("const bSafe=()=>", """let BHK=null,BHV=0;
// 서 있는 그림의 진짜 키와 폭 [위로, 오른쪽으로, 왼쪽으로]. 그림이 아직 없으면 0 을 돌려 어림값을 쓰게 한다
const BBD={};let BBC=null;function bBody(id,F){const K=F?id+'+':id;if(BBD[K])return BBD[K];try{const c=BBC||(BBC=document.createElement('canvas')),n=240;c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});mon(x,id,n/2,n-20,1.25,F?1:-1,0,false,false,!F,0,null);const d=x.getImageData(0,0,n,n).data;let t=n,r=0,l=n;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>120){const y=k/n|0,X=k%n;if(y<t)t=y;if(X>r)r=X;if(X<l)l=X}if(t>=n)return 0;const v=[n-20-t,r-n/2,n/2-l];if(CUST[id])BBD[K]=v;return v}catch(e){return 0}}
function bHide(x0,z){if(W<600)return 0;if(BHK&&BHK[0]==B.box&&BHK[1]==W&&BHK[2]==H)return BHV;const PL=W-240,PB=Math.min(142,H*.4),y0=bY(),big=B.ex&&B.ex.length>=3;let m=0;for(const u of[S.hero,...B.pets,...bExU()]){const b=bx(u),q=u.hero?1.2:SP[u.id].z*(CUST[u.id]?.o.s||1),e=big&&!u.hero&&bBody(u.id),top=y0+(b.y-(e?e[0]:q*62)-250)*z,r=x0+(b.x+(e?e[1]:q*60)-360)*z;if(top<PB&&r>PL)m=Math.max(m,r-PL)}
 BHK=[B.box,W,H];return BHV=Math.max(0,Math.min(m,x0+(B.box[0]-360)*z-6))}
const bSafe=()=>""")
one("foes.forEach(f=>{if(cnt[f.id]>1){", "foes.forEach(f=>{if(cnt[f.id]>1&&f.ci==null){") # 상대 사냥꾼은 여럿이어도 제 이름으로 부른다
one("const nf=fm=='back'?Math.max(0,n-5):fm=='mixed'?Math.ceil(n/2):Math.min(n,5),a=[]", "const nf=fm=='pair'?1:fm=='team'?Math.ceil(n/2):Math.min(n,5),a=[]")
# 한 줄에 선 수가 짝수면 반 칸 옮겨 줄 가운데에 맞춘다 (두 마리면 가운데를 두고 양옆)
one("for(let i=0;i<n;i++)a.push(i<nf?[0,BORD[i%5]]:[1,BORD[(i-nf)%5]]);return a}", "const h0=nf%2?0:.5,h1=(n-nf)%2?0:.5;for(let i=0;i<n;i++)a.push(i<nf?[0,BORD[i%5]+h0]:[1,BORD[(i-nf)%5]+h1]);return a}")
# 자동 전투는 앞줄(2열)의 맨 위부터 친다
one("const p=bx(f),v=Math.round(p.y)*1e5+p.x;", "const p=bx(f),v=(p.row|0)*1e9+Math.round(p.y)*1e5+p.x;")
one("function st(u){const l=u.lv-1;", "const HGR38=window.V38&&V38.heroGr||[1.3,.9,.6];\nfunction st(u){const l=u.lv-1;")
# 원소: 땅, 물, 불, 바람. 한 마리에 하나 (12-29 사용자 결정, v38_fast.js · v38_start.js · v38_new.js)
one("ELN={땅:'지',물:'수',불:'화',바람:'풍'}", "ELN={땅:'땅',물:'물',불:'불',바람:'바람'}"); one("바람:{beats:'땅',c:'#3fa07c'}", "바람:{beats:'땅',c:'#d69a24'}"); one("땅:{beats:'물',c:'#9a7a4a'}", "땅:{beats:'물',c:'#4f8a34'}")
one("a[i]?ELN[k]+a[i]:''", "a[i]?ELN[k]:''"); one("c.append(ELN[k]+ea[i]);d.append(c)", "c.append(ELN[k]);d.append(c)")
one("const ELB=ELK.map(a=>ELK.map(d=>EL[a].beats===d?.5:EL[d].beats===a?-.3:0", "const ELM38=window.V38&&V38.elm||{hi:.5,lo:.3},ELB=ELK.map(a=>ELK.map(d=>EL[a].beats===d?ELM38.hi:EL[d].beats===a?-ELM38.lo:0")
# 불의 부족 (12-29, v38_fire.js): 따로 된 지도 다섯. 시작 글, 진 뒤의 자리, 마을 이동, 느낌표
one("(M.cv39?0:hash(x*3+1,y*5+2)>", "(M.cv39||M.no39?0:hash(x*3+1,y*5+2)>")
one("if(S.map=='village'||M.land)for(const[who,s]of marks())", "if(S.map=='village'||M.land||M.fr39)for(const[who,s]of marks())")
one("heroFirst().then(()=>say(['해가 뜨는", "heroFirst().then(()=>S.fl.tr&&FR39.hello?FR39.hello():say(['해가 뜨는")
one("S.map=c3?'isle':c2?'morak':'village';[S.x,S.y]=p}", "S.map=c3?'isle':c2?'morak':'village';[S.x,S.y]=p;FR39.lose&&FR39.lose(B.area)}")
one("await talk(['눈앞이 캄캄해졌다…',inC4()?", "await talk(['눈앞이 캄캄해졌다…',MAPS[B.area]&&MAPS[B.area].fr39?FR39.lost(B.area):inC4()?")
one("const flyOpen=k=>", "let flyOpen=k=>")
one("||S.map=='isle'?S.map:MAPS[S.map].room", "||S.map=='isle'?S.map:FR39.here&&FR39.here()?S.map:MAPS[S.map].room")
one("t==3?(M.cave?'#e2521c':'#3f9ad6'):t==4?M.pc:t>=5?'#d6d1c4'", "t==3?(M.cave&&M.fr39!='w'||M.hot39?'#e2521c':'#3f9ad6'):t==4?M.pc:M.fr39&&t==22?M.c22||'#3a2620':t>=5?'#d6d1c4'")
one("if(t==3&&!reduce){g.fillStyle=M.cave?", "if(t==3&&!reduce){g.fillStyle=M.cave&&M.fr39!='w'||M.hot39?")
# 물가의 띠: 흰 모래에서는 갈색 대신 흰 거품 (물의 부족)
one("z.fillStyle='rgba(60,40,20,.5)';for(let y=0;y<mh;y++)", "z.fillStyle=M.sh39||'rgba(60,40,20,.5)';for(let y=0;y<mh;y++)")
one("isle:'isle'}[k]||null}", "isle:'isle'}[k]||(FR39.here?FR39.here():null)}")
# 불의 땅: 세계 지도와 지역 목록, 바다, 배
one("layer(M.tx[3],t=>t==3,.9)", "layer(M.tx[3],(t,i,y)=>t==3||M.sea39&&M.sea39(i,y),.9)")
one("label(g,MAPS[e.to].n,cx,cy-90)", "label(g,e.lb||MAPS[e.to].n,cx,cy-90)")
one("Object.keys(MAPS).filter(k=>MAPS[k].land||MAPS[k].cave&&!MAPS[k].base38)", "Object.keys(MAPS).filter(k=>MAPS[k].land||MAPS[k].fr39||MAPS[k].cave&&!MAPS[k].base38).sort((a,b)=>MAPS[S.map].fr39?(MAPS[b].fr39==MAPS[S.map].fr39)-(MAPS[a].fr39==MAPS[S.map].fr39):0)")
one("o[k]=!zshut(M)&&!(e&&e.need&&S.q<e.need)}return o}", "o[k]=M.fr39?FR39.open(k):!zshut(M)&&!(e&&e.need&&S.q<e.need)}return o}")
one("winOpen(tab=='area'?M.n:", "winOpen(tab=='area'?(M.fr39?FR39.n(M)+' · ':'')+M.n:")
one('xs:xs.map(([u,x])=>[nm(u),x])', 'xs:xs.map(([u,x])=>[nm(u),x,u])')
# 함께 공격을 배우는 동안은 같은 상대를 누르면 꼭 함께 공격한다
one("near=(m,b)=>!!syGk()||", "near=(m,b)=>!!syGk()||!!(window.GD39&&GD39.is('gang'))||")
# 가이드 퀘스트로 포획을 배우는 동안은 잘 잡힌다
one("const capRate=t=>Math.min(.95,", "const capRate=t=>window.GD39&&GD39.cap()&&!B.boss?1:Math.min(.95,")
one("for(;;){if(autoOn()){acts.push(autoPet(pet,alive()));break}", "for(;;){if(autoOn()||ha.t=='cap'&&window.GD39&&GD39.cap()){acts.push(autoPet(pet,alive()));break}")
# 새 게임은 맨손으로 시작한다. 첫 무기는 나무 몽둥이, 돌도끼는 첫 사냥을 마친 뒤 (12-29 사용자)
one("hp:44,wep:'club',arm:'none'", "hp:44,wep:'none',arm:'none'")
# 직접 명령할 때는 상대가 한 마리여도 눌러서 고른다 (12-29 사용자). 자동일 때만 바로 고른다
one("const pickFoe=async(a=alive())=>{if(a.length==1)return a[0];", "const pickFoe=async(a=alive())=>{if(a.length==1&&autoOn())return a[0];")
# 드나드는 자리를 넓게 (v38_exit.js)
one("if(vis(cx,cy))L.push({d:e.x+e.y+.02,f:()=>{if(e.st38)", "if(vis(cx,cy)&&exGround39(L,g,cx,cy,e,tm))L.push({d:e.x+e.y+.02,f:()=>{if(e.st38)")
one("g.fillStyle=gr;g.fillRect(cx-15,cy-84,30,84);g.fillStyle=`rgba(200,245,255,${a+.2})`;el(g,cx,cy,20,8);", "g.fillStyle=gr;exBeam39(g,cx,cy,a,e);")
# 자동 전투를 배우기 전에는 자동 진행이 전투를 직접 하게 둔다. 그때 결과 창은 잠시 뒤 스스로 닫힌다 (v38_guide.js)
one("if(!S.ao.bt)return aqStop('자동 전투를 꺼서", "if(!S.ao.bt&&!(window.GD39&&GD39.hand&&GD39.hand()))return aqStop('자동 전투를 꺼서")
one("resShut=shut;if(autoOn())tm=setTimeout(()=>shut(1),o.ups.length?2600:1500)", "resShut=shut;if(autoOn()||AQ.on)tm=setTimeout(()=>shut(1),o.ups.length||!autoOn()?2600:1500)")
# 자동 진행: 잠깐 기다리는 할 일({wait:1}). 열매 도둑이 달아나는 동안 멈춰 버렸다
one("if(!P||P.stop||(!P.to&&!P.hunt&&!P.cell&&!P.zone))return aqStop(", "if(P&&P.wait){AQ.nx=tm+250;return}if(!P||P.stop||(!P.to&&!P.hunt&&!P.cell&&!P.zone))return aqStop(")
# 투구와 신발 (12-29): 장비 칸 둘. 물건 표는 data/v38_data.js 의 hat, shoe
one("GT={wep:WEP,arm:ARM,acc:ACC,item:ITEM};", """HAT={...(window.V38&&V38.hat||{})},SHOE={...(window.V38&&V38.shoe||{})},GT={wep:WEP,hat:HAT,arm:ARM,shoe:SHOE,acc:ACC,item:ITEM};
/* 투구(hat)와 신발(shoe): v 는 가장 큰 능력치(투구 방어력, 신발 순발력), 투구의 h 체력, 신발의 d2 방어력. 강화하면 한 단계에 v 가 1 오른다. 빈칸은 null 이고 저장은 S.hero.hat / S.hero.shoe, 가진 것은 S.eq.hat / S.eq.shoe, 강화는 S.enh 의 h_키 / f_키 */
const EK39={wep:'w_',hat:'h_',arm:'a_',shoe:'f_'},GX39={hat:1,shoe:1},MS39={wep:'공격력',hat:'방어력',arm:'방어력',shoe:'순발력'},SI39={wep:'item_weapon',hat:'item_hat',arm:'item_armor',shoe:'item_shoe',acc:'item_acc'},ST39=[['wep','무기'],['hat','투구'],['arm','방어구'],['shoe','신발'],['acc','장신구']],
 GV39=(t,k)=>t=='wep'?wepV(k):t=='arm'?armV(k):GT[t]&&GT[t][k]?GT[t][k].v+enhN(EK39[t]+k):0;
PIC.hat='<path d="M7 14C2 13 1 7 4 3c1 4 3 6 6 7zM25 14c5-1 6-7 3-11-1 4-3 6-6 7z" fill="#efe3c4" stroke="#3a2a1c" stroke-width="1.5"/><path d="M5 22c0-10 5-15 11-15s11 5 11 15z" fill="#c98a3c" stroke="#3a2a1c" stroke-width="1.5"/><path d="M16 7v15" stroke="#6b3f1a" stroke-width="2.5"/><path d="M4 21h24v5H4z" fill="#8a5a2a" stroke="#3a2a1c" stroke-width="1.5"/>';
PIC.shoe='<path d="M8 5h10v12c4 1 10 2 10 7v3H8z" fill="#c98a3c" stroke="#3a2a1c" stroke-width="1.5"/><path d="M7 3h12v5H7z" fill="#efe3c4" stroke="#3a2a1c" stroke-width="1.5"/><path d="M7 26h22v3.500H7z" fill="#6b3f1a" stroke="#3a2a1c" stroke-width="1.5"/><path d="M12 13h6M12 17h6" stroke="#6b3f1a" stroke-width="2"/>';""")
one("const gName=(t,k)=>{const n=GT[t][k].n,e=t=='wep'?enhN('w_'+k):t=='arm'?enhN('a_'+k):0;", "const gName=(t,k)=>{const n=GT[t][k].n,e=EK39[t]?enhN(EK39[t]+k):0;")
one("t=='acc'?ACC[k].d:ITEM[k].d;", "GX39[t]?[`${MS39[t]} +${GV39(t,k)}`,GT[t][k].d2&&`방어력 +${GT[t][k].d2}`,GT[t][k].h&&`체력 +${GT[t][k].h}`].filter(Boolean).join(' · '):t=='acc'?ACC[k].d:ITEM[k].d;")
one("function eqSync(){", "function eqSync(){for(const t of['hat','shoe']){if(!Array.isArray(S.eq[t]))S.eq[t]=[];const k=S.hero[t];if(k&&!S.eq[t].includes(k))S.eq[t].push(k)}")
one("if(!Array.isArray(S.eq.arm))S.eq.arm=[];", "if(!Array.isArray(S.eq.arm))S.eq.arm=[];for(const t of['hat','shoe']){if(!Array.isArray(S.eq[t]))S.eq[t]=[];if(!GT[t][S.hero[t]])S.hero[t]=null}")
one("if(t=='arm'&&ARM[k].v>ARM[S.hero.arm].v)return gearOn(t,k);return false}", "if(t=='arm'&&ARM[k].v>ARM[S.hero.arm].v)return gearOn(t,k);if(GX39[t]&&GV39(t,k)>GV39(t,S.hero[t]))return gearOn(t,k);return false}")
one("if(T=='arm')return uiIco(UISK['arm_'+k]?'arm_'+k:'item_armor',PIC.arm,size);", "if(T=='arm')return uiIco(UISK['arm_'+k]?'arm_'+k:'item_armor',PIC.arm,size);if(GX39[T])return uiIco(UISK[T+'_'+k]?T+'_'+k:SI39[T],PIC[T],size);")
one("function st(u){const l=u.lv-1;", "const g39=(u,k)=>u.hat||u.shoe?(k=='h'?0:k=='s'?GV39('shoe',u.shoe):GV39('hat',u.hat))+['hat','shoe'].reduce((a,t)=>a+((GT[t][u[t]]||{})[k]||0),0):0;\nfunction st(u){const l=u.lv-1;")
one("+u.a[3]+(ACC[u.acc]?.s||0);", "+u.a[3]+(ACC[u.acc]?.s||0)+g39(u,'s');")
one("+5*u.a[0]+(c.h||0),", "+5*u.a[0]+(c.h||0)+g39(u,'h'),")
one("+armV(u.arm)+(c.d2||0)+", "+armV(u.arm)+(c.d2||0)+g39(u,'d2')+")
one("CATS=[['item','소모품'],['wep','무기'],['arm','방어구'],['acc','장신구']].filter(c=>P[c[0]]&&", "CATS=[['item','소모품'],...ST39].filter(c=>P[c[0]]&&")
one("map(k=>({T:'arm',k,n:gName('arm',k),p:Math.round((ARM[k].p||300)*.4)}))];", "map(k=>({T:'arm',k,n:gName('arm',k),p:Math.round((ARM[k].p||300)*.4)})),...['hat','shoe'].flatMap(T=>S.eq[T].filter(k=>GT[T][k]&&k!=S.hero[T]).map(k=>({T,k,n:gName(T,k),p:Math.round((GT[T][k].p||300)*.4)})))];")
one("delete S.enh[(o.T=='wep'?'w_':'a_')+o.k]", "delete S.enh[EK39[o.T]+o.k]")
# 자동 진행: 체력이 낮으면 멈춰 쉬지 않고 그 자리에서 바로 채우고 이어 간다 (12-29 사용자)
# 대화창과 자동 진행 (v38_dlg.js, 12-30): 글을 꾸미고, 읽을 시간을 한곳에서 재고, 져도 꺼지지 않게
one("L.textContent='';L.append(p);L.scrollTop=0;$('dlg').hidden=false};", "L.textContent='';L.append(p);L.scrollTop=0;dlgSkin(m?m[1]:'',p);$('dlg').hidden=false};")
one("Math.min(AQV.readMax||3800,(AQV.read||900)+n*(AQV.char||42)))}return p}}", "aqRead(n))}return p}}\nfunction aqRead(n=($('log').innerText||'').length){return Math.max(AQV.readMin||1500,Math.min(AQV.readMax||3000,(AQV.read||900)+n*(AQV.char||42)))}")
one("if(AQ.on&&r=='lose'&&!o.test){", "if(AQ.on&&r=='lose'&&!o.test)aqLose(b||o.duel);else if(0){")
one("{AQ.rest=1;AQ.nx=tm+(AQV.rest||2600);AUTO.go=0;toast('잠깐 자리를 펴고 쉰다…',2200);return}", "{healAll();hud()}")
# 첫 투구와 첫 신발은 이야기에서 받는다 (v38_gear.js)
one("비늘갑옷과 스톤 300개를 받았다!", "비늘갑옷, 뿔 가죽 투구, 스톤 300개를 받았다!")
one("const t=rwd({sh:400,gear:[['acc','shellcharm']]});", "const t=rwd({sh:400,gear:[['acc','shellcharm'],['shoe','horn']]});")
# 버린 펫은 살짝살짝 움직인다 (v38_drop.js)
one("if(n.hpet){homePet(n,tm,L,vis);continue}", "if(n.hpet){homePet(n,tm,L,vis);continue}if(n.dp){dpDraw(n,tm,L,vis);continue}")
# 인터페이스 그림은 받아서 글자로 바꾸지 않고 주소를 그대로 쓴다 (12-30, v38_boot.js)
one(" if(man.ui&&Array.isArray(man.ui.items))for(const it of man.ui.items)if(it&&typeof it=='object')for(const k of['file',...UIST])add(it[k]);\n", "")
one("uiLoad().then(extUi)", "extUi().then(n=>n||uiLoad())")
one("if(n){gaitA(n);setTimeout(go,30)}", "if(n){if(n[1]!='_'||!CUST0.h_hero)gaitA(n);setTimeout(go,30)}")
# 올라간 원본이 바뀐 것을 알고 다시 받을 때는 저장해 둔 것을 거치지 않는다 (서비스 워커의 파일표)
one("try{const q=await fetch(EXTD+f,extOpt());if(!q.ok)return;const b=await q.arrayBuffer();files[f]=new Uint8Array(b);size.push", "try{const o=extOpt();if(z.raw)o.cache='reload';const q=await fetch(EXTD+f,o);if(!q.ok)return;const b=await q.arrayBuffer();files[f]=new Uint8Array(b);size.push")
# 대륙이 아닌 지도의 바닥은 보이는 조각만 굽고 그린다 (12-30, v38_slice.js)
one("else{if(!M.bk)M.bk=bake(M);g.drawImage(M.bk.c,-M.bk.ox,-M.bk.oy,M.bk.w,M.bk.h)}", "else bkShow(M,VW,VH);")
# 한 번 누른 「공격」을 다음 턴부터 눌린 채로 (12-30 사용자, v38_again.js)
one("const i=await choose([{t:'공격',ic:'atk'}", "const am=await atkM(hero,[{t:'공격',ic:'atk'}")
one("...(petSpare()?[{t:'펫',ic:'pet'}]:[])],1);if(i<0)continue;", "...(petSpare()?[{t:'펫',ic:'pet'}]:[])],alive);if(am.tg){ha={t:'atk',tg:am.tg};break}const i=am.i;if(i<0)continue;")
one("if(i==0){const t=await pickFoe();if(t){ha={t:'atk',tg:t};break}}", "if(i==0){const t=await pickFoe();if(t){atkS(hero);ha={t:'atk',tg:t};break}}")
one("const i=await choose([{t:'공격',ic:'patk'}", "const am=await atkM(pet,[{t:'공격',ic:'patk'}")
one("{t:'교체',ic:'swap',dis:!others.length}],1);if(i<0)continue;", "{t:'교체',ic:'swap',dis:!others.length}],alive);if(am.tg){acts.push({u:pet,t:'atk',tg:am.tg});break}const i=am.i;if(i<0)continue;")
one("if(i==0){const t=await pickFoe();if(t){acts.push({u:pet,t:'atk',tg:t});break}}", "if(i==0){const t=await pickFoe();if(t){atkS(pet);acts.push({u:pet,t:'atk',tg:t});break}}")
one("if(bi>=0)pending.children[bi].click()}", "if(bi>=0)(pending.tgb||pending.children)[bi].click()}")
one("B.cur==u&&pending&&!B.tg)bRing", "B.cur==u&&pending&&(!B.tg||B.mm39))bRing")
# 짐승의 기술은 보스만 쓴다. 나머지 짐승, 결투와 투기장의 상대, 보스 곁의 부하는 기본 공격만 한다 (12-29 사용자)
one("t:(f.lv>=4&&Math.random()<(boss?.4:.25))?'skill':'atk'", "t:f.lv>=4&&bossOf(f)&&Math.random()<.4?'skill':'atk'")
one("async function foeAct(u,a,al,boss,opt){if(!al.length)return;", "// 이 전투의 진짜 보스인가. 이야기 전투(sy38)는 이름 있는 한 마리만 보스로 친다\nconst bossOf=u=>!!(B&&B.boss&&B.foes[0]===u&&(B.opt.id!='sy38'||B.foes.length==1&&(B.opt.title||B.opt.bp)));\nasync function foeAct(u,a,al,boss,opt){if(!al.length)return;if(!bossOf(u))return hit(u,foeTg(al),1);")
# 이긴 뒤의 환호는 펫을 잡았거나 보스를 이겼을 때만 (12-29 사용자: 일반 전투마다 환호하니 조잡해 보인다)
one("B.won=now();snd('win');", "B.won=now();B.chr=!!boss||foes.some(f=>f.cap);snd('win');")
one("if(B.won){CA='victory';CAT=tm-B.won}", "if(B.won&&B.chr){CA='victory';CAT=tm-B.won}")
one("CA=dd?'death':B.won&&!foe?'victory'", "CA=dd?'death':B.won&&B.chr&&!foe?'victory'")
one("!dd&&!(B.won&&!foe)", "!dd&&!(B.won&&B.chr&&!foe)")
one("dd,!!B.won&&!foe)", "dd,!!(B.won&&B.chr)&&!foe)")
# 이야기의 사냥꾼(hk)은 져도 사라지지 않고 무릎을 꿇은 채 남는다 (v38_fire2.js)
one("const up=f=>f.hp>0||cmOf(f)||", "const up=f=>f.hp>0||f.hk||f.dn40||cmOf(f)||")
# 마을 바닥이 물인 물너울에서 싸울 때의 바닥(M.btx). 없으면 그 땅의 첫 바닥
one("M.bp=g.createPattern(IM[M.tx[0]],'repeat')","M.bp=g.createPattern(IM[M.btx]||IM[M.tx[0]],'repeat')")
# 체력이 0 이면 나가떨어진다 (v38_down.js)
one("  if(u.hero){window.HATK=(ak-160)/360;", "  if(u.hp<=0&&window.DN40&&DN40.draw(u,x,y,tm,foe)){if(foe)continue}else if(u.hero){window.HATK=(ak-160)/360;")
one("if(hero.hp<=0)return end('lose');if(!alive().length)return end('win');", "if(hero.hp<=0){if(window.DN40)await DN40.wait(hero);return end('lose')}if(!alive().length)return end('win');")
# 메뉴를 두 번 빠르게 누르면 열렸다가 바깥을 누른 것으로 쳐 바로 닫혔다 (12-31, v38_menu.js)
one("$('menu').addEventListener('pointerdown',e=>{if(e.target==$('menu'))menuShut()});", "$('menu').addEventListener('pointerdown',e=>{if(e.target==$('menu')&&!(window.MENUAT&&performance.now()-MENUAT()<320))menuShut()});")
# 이야기의 장면에서 주인공 없이 다른 곳을 보여 줄 때 (v38_fire2.js 의 ST40.off)
one("L.push({d:fx+fy+.01,f:()=>{if(rd)", "if(!ST40.off)L.push({d:fx+fy+.01,f:()=>{if(rd)")
one("L.push({d:qx+qy-.01,f:()=>{", "if(!ST40.off)L.push({d:qx+qy-.01,f:()=>{")
# 쓰러지면 저장한 마을의 석상 앞으로, 자동은 모두 끈다 (01-01, v38_statue.js). 마을마다 다르던 자리와 글은 쓰지 않는다
_i = s.index("if(r=='lose'&&!B.test&&opt.soft){snd('lose');healAll()}else if(r=='lose'&&!B.test){snd('lose');await talk(["); _e = "autoSet(0,'전투에서 져서 자동 사냥을 멈췄다.')}"; _j = s.index(_e, _i) + len(_e)
s = s[:_i] + "if(r=='lose'&&!B.test){snd('lose');if(SV40.fell(opt)){SV40.off();if(boss&&!opt.id)S.bl=(S.bl||0)+1;await talk(['눈앞이 캄캄해졌다…'])}healAll()}" + s[_j:]
# 기력 막대가 들어가는 만큼 캐릭터의 체력 막대를 조금 올린다. 안 그러면 체력 숫자가 아래 설명 칸에 가린다 (01-01)
one("bw=big?72:46,top=b.y+(big?16:9),x=b.x-bw/2", "bw=big?72:46,top=b.y+(big?16:RG40&&u==S.hero&&RG40.bar()?5:9),x=b.x-bw/2")
one("b.y+9+bh/2+3.5)}}", "b.y+(RG40&&u==S.hero&&RG40.bar()?5:9)+bh/2+3.5)}}")
# 전투의 「교체」는 캐릭터의 명령으로 (01-01, v38_cmd.js). 펫 명령은 공격, 기술, 방어만
one("...(petSpare()?[{t:'펫',ic:'pet'}]:[])]", "...(swapL().length?[{t:'교체',ic:'swap'}]:[])]")
_i = s.index("if(i==6){const L=S.pets.filter("); _j = s.index("\n   if(i==0){const t=await pickFoe();if(t){atkS(hero)", _i)
s = s[:_i] + "if(i==6){const r=await swap40();if(r){ha=r;break}continue}" + s[_j:]
one(",{t:'방어',ic:'pguard'},{t:'교체',ic:'swap',dis:!others.length}]", ",{t:'방어',ic:'pguard'}]")
# 기술을 쓰는 신호: 한 팔을 번쩍 든다 (v38_magic.js 의 cast38)
one("if(jo[3]==3&&!mtd){window.HATK=0;person(g,x,y,0,tm,u.pal||PAL,false,HS,false,1,jo[4]>.12&&jo[4]<.88?'atk1':0)}", "if(jo[3]==3&&!mtd){window.HATK=0;person(g,x,y,0,tm,u.pal||PAL,false,HS,false,1,jo[4]>.12&&jo[4]<.88?'atk1':0)}else if(b.cs40>tm&&!mtd&&!reduce&&u.hp>0&&!(u.rm&&u.rm.hp>0)){window.HATK=0;CA=null;person(g,x,y,3,tm,u.pal||PAL,false,HS,false,-1,'atk1')}")
# 반지의 기술은 v38_ring.js 가 맡는다
one("else if(a.t=='skill'){const s=a.sk;if(s.heal){", "else if(a.t=='skill'){const s=a.sk;if(s.ring)await RG40.use(u,s,tf);else if(s.heal){")
one("level:'성장 점수를 얻었습니다.", "level:'올릴 수 있는 점수를 얻었습니다.")
# 상대팀은 체력 막대 없이 레벨과 이름만 (01-02, v38_foetag.js)
one("function bBar(u,b,foe,s){const big=", "function bBar(u,b,foe,s){if(foe)return foeTag(u);const big=")
one("bBar(u,b,foe,s);if(foe&&!B.boss&&u.hp>0)lvTag(u,b)}", "bBar(u,b,foe,s)}")
one("if(B.boss&&foe&&!B.tg&&!(B.opt&&B.opt.giant))label(g,", "if(0)label(g,")
one("if(u.ci!=null&&!jo[0]&&u.hp>0)BARS.push", "if(u.ci!=null&&!foe&&!jo[0]&&u.hp>0)BARS.push")
one("if(B.tg.length<=5)label(g,nm(u),b.x,ty-14)}", "if(B.tg.length<=5&&!B.foes.includes(u))label(g,nm(u),b.x,ty-14)}")
# 마을 상점의 팔기에 반지도 (01-02, 추가할 일 0-52. 값은 v38_ring.js)
one("p:Math.round((GT[T][k].p||300)*.4)})))];", "p:Math.round((GT[T][k].p||300)*.4)}))),...(window.RG40?RG40.L.filter(r=>RG40.spare(r.k)>0).map(r=>({T:'ring',k:r.k,n:r.n,p:RG40.price(r.k),c:RG40.cnt(r.k)})):[])];let ask40='';")
one("note=`${o.n} ${n}개를 ${o.p*n}스톤에 팔았다.`}else{S.sh+=o.p;", "note=`${o.n} ${n}개를 ${o.p*n}스톤에 팔았다.`}else if(o.T=='ring'){if(o.c==1&&ask40!=o.k){ask40=o.k;note='마지막 하나다. 정말 팔까? 한 번 더 누르면 판다.';snd('tap');draw();return}ask40='';RG40.sell(o.k);note=`${o.n}${j(o.n,'을','를')} ${o.p}스톤에 팔았다.`}else{S.sh+=o.p;")
one("lines:cur?(sell?[cur.T=='mat'?`재료 · 가진 수 ${cur.c}`:gDesc(cur.T,cur.k),", "lines:cur?(sell?[cur.T=='mat'?`재료 · 가진 수 ${cur.c}`:cur.T=='ring'?`가진 수 ${cur.c}`:gDesc(cur.T,cur.k),cur.T=='ring'&&RG40.txt(cur.k),")
# 같은 짐승의 이름 뒤에 A B 를 붙이지 않는다 (01-02 사용자, 추가할 일 0-44)
one("{seen[f.id]=(seen[f.id]||0)+1;f.nick=SP[f.id].n+' '+'ABCDE'[seen[f.id]-1]}", "{}")
# 타격 효과에 상성을 적는다 (01-02, v38_elm.js). 이기는 원소면 그냥 공격도 그 원소의 효과가 터진다
one("el:sk?a.el:0,by:mt||u,cr,ko:t.hp<=0}", "el:sk||e>=EGOOD?a.el:0,e,by:mt||u,cr,ko:t.hp<=0}")
one("el:a.el||0,by:u,cr,ko:t.hp<=0,all:1}", "el:a.el||0,e,by:u,cr,ko:t.hp<=0,all:1}")
one("e=ps.reduce((x,p)=>x+p.e,0)/ps.length,who=", "e=Math.max(...ps.map(p=>p.e)),who=")
one("el:0,cr,ko:t.hp<=0,gang:1,us}", "el:e>=EGOOD?st(ps.find(p=>p.e==e).u).el:0,e,cr,ko:t.hp<=0,gang:1,us}")
one("ggShow(us,t,ps,sum)||", "ggShow(us,t,ps,sum,e)||")
# 사람과 겨루는 전투는 상대 사냥꾼이 모두 쓰러지면 바로 이긴다. 남은 펫 몫의 경험치도 준다 (01-02, v38_each.js)
one(" const alive=()=>foes.filter(f=>f.hp>0);", " const alive=()=>men41(foes)?[]:foes.filter(f=>f.hp>0);")
one("if(r=='win'&&!B.test){B.won=now();", "if(r=='win')left41(foes);if(r=='win'&&!B.test){B.won=now();")
import os as _os, sys as _sys; _sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
from elem_text import elem_text
# 「자동」을 처음 배울 때 한 번 알려 준다 (01-01 사용자, 할 일 0-19). 이때는 이미 켜져 있어 GD39.is('auto') 로는 알 수 없다
one("toast(S.ao.bt?'자동 전투를 켰다. 알아서 전투한다.':'자동 전투를 껐다. 직접 명령한다.',1800)", "{const q=S.ao.bt&&S.fl.gl&&!(S.fl.gd&&S.fl.gd.auto)&&!S.fl.au40;if(q)S.fl.au40=1;toast(q?'자동 전투를 켰다. 쓰러지면 꺼진다.':S.ao.bt?'자동 전투를 켰다. 알아서 전투한다.':'자동 전투를 껐다. 직접 명령한다.',q?2800:1800)}")
# 쓰러진 뒤 (01-02, 추가할 일 0-45, 0-47~0-50. v38_fall.js): 누운 펫, 날아가기, 내가 쓰러져도 파티가 이어 싸우기
one("t.hp=Math.max(bMercy(t),t.hp-dm)", "t.hp=flyHp(t,dm)", 3)
one("t.hp=Math.max(bMercy(t),t.hp-sum)", "t.hp=flyHp(t,sum)")
one("rm.hp=Math.max(0,rm.hp-dm2)", "rm.hp=Math.max(0,rm.hp-dm2);if(rm.hp<=0)FL45.mark(rm,dm2)")
one("rs[2].hp=Math.max(0,rs[2].hp-rs[1])", "rs[2].hp=Math.max(0,rs[2].hp-rs[1]);if(rs[2].hp<=0)FL45.mark(rs[2],rs[1])")
one("`${nm(t)}${j(nm(t),'이','가')} 쓰러졌다.`", "FL45.tx(t)", 3)
one("us.sort((p,q)=>bx(p).y-bx(q).y);", "FL45.us(us);FL45.under(tm);us.sort((p,q)=>bx(p).y-bx(q).y);")
one("mgOver(tm);B.ft=", "FL45.over(tm);mgOver(tm);B.ft=")
one("for(;;){if(autoOn()){ha=autoHero(alive());break}", "for(;;){if(hero.hp<=0){ha={t:'lie'};break}if(autoOn()){ha=autoHero(alive());break}")
one("if(pet.hp>0&&ha.t!='run'){for(;;){if(autoOn()||", "if(pet.hp>0&&ha.t!='run'){for(;;){if(autoOn()||hero.hp<=0||")
one("if(u.hp<=0||hero.hp<=0||!alive().length)continue;", "if(u.hp<=0||hero.hp<=0&&!FL45.on47()||!alive().length)continue;")
one("if(hero.hp<=0){if(window.DN40)await DN40.wait(hero);return end('lose')}", "if(hero.hp<=0&&!FL45.on47()){await FL45.wait(hero);return end('lose')}")
one("if(u.hp<=0||!live.length||S.hero.hp<=0)return;", "if(u.hp<=0||!live.length||S.hero.hp<=0&&!FL45.on47())return;")
one("await talk(['눈앞이 캄캄해졌다…'])", "await talk([FL45.flown(hero)?'멀리 날아가 버렸다…':'눈앞이 캄캄해졌다…'])")
one("(B.rp?null:activePet())", "(B.rp||rest45()?null:activePet())")
one("for(const q of S.pets)if(q.hp>0&&q!=B.rp&&!B.pets.includes(q)&&B.pets.length<B.pmax)B.pets.push(q)", "if(!rest45())for(const q of S.pets)if(q.hp>0&&q!=B.rp&&!B.pets.includes(q)&&B.pets.length<B.pmax)B.pets.push(q)")
one("(S.ride?null:S.pets[S.act]||null)", "(S.ride||rest45()?null:S.pets[S.act]||null)")

# 파티가 넷 이상이면 이름을 머리에 가깝게 붙여 앞줄 펫의 체력 막대를 덮지 않게 한다 (01-02, 추가할 일 0-46)
one("label(g,u.name,b.x,b.y-74)", "label(g,u.name,b.x,b.y-(B.ex.length>=3&&!(u.rm&&u.rm.hp>0)?66:74))")

# 아이폰 소리 (01-02, 할 일 0-25. v38_ios.js)
one("d[i]=Math.random()*2-1;setInterval(sched,120)}", "d[i]=Math.random()*2-1;if(!window.schd40)window.schd40=setInterval(sched,120)}")
one("if(!C)return;try{AC=new C()}", "if(!C)return;sndKind();try{AC=new C()}")
one("const setSnd=()=>{try{localStorage", "const setSnd=()=>{sndKind();try{localStorage")
# 들판을 걷다가 스톤을 줍지 않는다(01-02 사용자, 추가할 일 0-54). 그 몫은 아무 일도 없고 나머지의 확률은 그대로다
one("if(r<.5){const n=ri(4,10)+lv*2;S.sh+=n;toast(`${inC2()&&S.map!='steam'?'눈 속':'풀숲'}에서 스톤 ${n}개를 주웠다.`);hud()}", "if(r<.5)return;")

# 전투 화면 비우기 (01-02 사용자, 추가할 일 0-55 ~ 0-59. v38_calm.js)
one("bt=H*(W<600?.3:.165)", "bt=H*(W<600?.3:B&&B.ex&&B.ex.length>=3?.02:.165)")
one("BARS.push(()=>label(g,u.name,", "0&&BARS.push(()=>label(g,u.name,")
one("if(!jo[0]&&!jo[1])BARS.push(()=>{bBar(u,b,foe,s)});", "if(!jo[0]&&!jo[1]&&(foe||u.hp>0))BARS.push(()=>{bBar(u,b,foe,s)});")
one("if(!foe){const t=u.hp+' / '+s.mhp;g.font='bold 10px '+FONT;", "if(!foe){const pn=u.hero&&u!==S.hero&&u.name,t=pn||u.hp+' / '+s.mhp;g.font=pn?Math.round(Math.min(13,Math.max(11,10.5/bZ()))*10)/10+'px '+FONT:'bold 10px '+FONT;")
one("ty=rd?top+bh/2+3.5:top+bh+10+k4;", "ty=rd?top+bh/2+3.5:top+bh+(pn?11.5:10)+k4;")
one("await talk([FL45.flown(hero)?'멀리 날아가 버렸다…':'눈앞이 캄캄해졌다…'])}healAll()}", "SV40.fly=FL45.flown(hero);await QT56.brief(SV40.fly?'멀리 날아가 버렸다…':'눈앞이 캄캄해졌다…')}if(SV40.fell(opt)&&!SV40.fly)SV40.up();else healAll()}")
one("if(AUTO.on){AUTO.n++;AUTO.xp+=(B.kx&&B.kx.get(hero))||0;", "if(AUTO.on){AUTO.n++;AUTO.xp+=dn57(hero)?0:(B.kx&&B.kx.get(hero))||0;")
# 쓰러진 쪽은 경험치 자리에 「쓰러짐」
one("for(const[n,x,u]of o.xs||[]){const up=", "for(const[n,x,u]of o.xs||[]){if(u&&B&&dn57(u)){X.push([n,'쓰러짐','x dn']);continue}const up=")
# 글로만 알 수 있는 것(보스가 기를 모으는 것, 보스의 말, 끊김)은 위쪽 한 줄로 보인다
one("await msg(ph.msg,1300)", "QT56.say(ph.msg,2000);await msg(ph.msg,1300)")
one("return msg(`${nm(u)}${j(nm(u),'이','가')} ${s.charge}`,1000)", "{const t=`${nm(u)}${j(nm(u),'이','가')} ${s.charge}`;QT56.say(t,2000);return msg(t,1000)}")
one("await msg(f.say,1500)}", "QT56.say(f.say,2200);await msg(f.say,1500)}")
one("return msg(`몰아친 공격에 ${nm(u)}의", "QT56.say(`몰아친 공격에 「${n}」${j(n,'이','가')} 끊겼다!`,1800);return msg(`몰아친 공격에 ${nm(u)}의")
one("await msg('타오름의 몸에서 불길이 솟구친다! 공격이 더 거세졌다. 방어와 약초를 아끼지 말자.',1500)", "QT56.say('타오름의 불길이 솟구친다! 공격이 더 거세졌다',2200);await msg('타오름의 몸에서 불길이 솟구친다! 공격이 더 거세졌다. 방어와 약초를 아끼지 말자.',1500)")

one("const rd=u==S.hero&&B.rp,tx=rd?x+bw+3:b.x,", "const rd=u==S.hero&&B.rp,rm59=rd&&on59(),tx=rm59?b.x:rd?x+bw+3:b.x,")
one("g.textAlign=rd?'left':'center';if(rd)", "g.textAlign=rd&&!rm59?'left':'center';if(rd)")
one("g.textAlign='left';g.lineWidth=3;g.strokeStyle='#2b1a10';g.fillStyle='#ffe9b8';g.strokeText(t,x+bw+3,y+bh/2+3.5);g.fillText(t,x+bw+3,y+bh/2+3.5);", "const r59=on59(),X59=r59?b.x:x+bw+3;g.textAlign=r59?'center':'left';g.lineWidth=3;g.strokeStyle='#2b1a10';g.fillStyle='#ffe9b8';g.strokeText(t,X59,y+bh/2+3.5);g.fillText(t,X59,y+bh/2+3.5);")
one("async function gang(us,t){const d=st(t),gd=bx(t).guard,av=ggAvg(us),ps=us.map(u=>{const a=st(u),", "async function gang(us,t){const d=st(t),gd=bx(t).guard,av=ggAvg(us),l55=late55(),ps=us.map(u=>{const a=st(u),")
one("let dm=Math.max(1,Math.round((a.atk*e-d.def*.4)*rnd(.9,1.1)*(1+((window.V35||{}).gangBonus||0)", "let dm=Math.max(1,Math.round((a.atk*l55*e-d.def*.4)*rnd(.9,1.1)*(1+((window.V35||{}).gangBonus||0)")

# 중요한 싸움은 몇 명이 가나 (01-02 사용자, 추가할 일 0-60. v38_pm.js)
one("battle=async function(foes,boss,opt={}){const P=S.fl?crS().ps:[],on=", "battle=async function(foes,boss,opt={}){const P=S.fl?await PM60.who(crS().ps,foes,boss,opt):[];if(!P){mode='map';ui();return'run'}const on=")
one("hp:((f.t&&f.t.hp)||1)*crBoss(P.length)}", "hp:((f.t&&f.t.hp)||1)*crBoss(P.length)*(window.ptEase?ptEase(foes,boss,opt):1)}")
one("...(top?{id:'event',bp:twBp(G.lv),bz:1.8,onWin:async()=>{}}:{})", "...(top?{id:'event',bp:twBp(G.lv),bz:1.8,onWin:async()=>{}}:{id:'event'})")
one("const i=await choose([w?'다시 도전한다':'전투하기','취소']);if(i==0)await bossFight(id)", "const c60=choose([w?'다시 도전한다':'전투하기','취소']);pmHead(V38.pm[id]||5);if(await c60==0)await bossFight(id)")
one("label(g,n.n,cx,cy-n.lh)}})}", "label(g,n.n,cx,cy-n.lh);PM60.tag(g,n,cx,cy-n.lh)}})}")
one("label(g,n.n,cx,cy-(n.mon?n.lh||96:", "if(n.mon)PM60.tag(g,n,cx,cy-(n.lh||96));label(g,n.n,cx,cy-(n.mon?n.lh||96:")
one("h.append(mkEl('span',cur.t));if(cur.c)", "h.append(mkEl('span',cur.t));{const c=cur.k=='main'&&PM60.chipQ(PM60.cur());if(c)h.firstChild.append(c)}if(cur.c)")
one("if(n&&r=='win'&&!(o&&o.test)){S.fl.gdp=1;save()}", "if(n&&PM60.n&&r=='win'&&!(o&&o.test)){S.fl.gdp=1;save()}")

# 몸은 내가 찍은 점수로만, 장비는 낮추고, 짐승을 거기에 맞춘다 (01-02 사용자, 추가할 일 0-82 와 0-76. v38_body.js, 값은 V38.body)
one("mhp:(u.n20?30:44)+5*l+5*u.a[0]", "mhp:(u.n20?30:44)+HGH38*l+5*u.a[0]")
one("const HGR38=window.V38&&V38.heroGr||[1.3,.9,.6];", "const HGR38=window.V38&&V38.heroGr||[1.3,.9,.6],HGH38=window.V38&&V38.heroHp!=null?V38.heroHp:5;")
one("mhp:Math.round(v[0]*(u.w?.7:1)*(u.t?.hp||1))", "mhp:Math.round(v[0]*(u.w?.7:1)*(u.t?.hp||1)*bdH(u))")
one("*(u.rage?RAGE:1)),def:Math.round(v[2])", "*(u.rage?RAGE:1)),def:Math.round(v[2]*bdH(u))")
one("wepV=k=>(WEP[k]||WEP.club).v+enhUp(enhN('w_'+k)),armV=k=>(ARM[k]||ARM.none).v+enhUp(enhN('a_'+k))", "wepV=k=>(WEP[k]||WEP.club).v+bdE(WEP[k],enhN('w_'+k)),armV=k=>(ARM[k]||ARM.none).v+bdE(ARM[k],enhN('a_'+k))")
one("${enhUp(q.e+1)-enhUp(q.e)} 오른다", "${bdE(GT[cur[0]][cur[1]],q.e+1)-bdE(GT[cur[0]][cur[1]],q.e)} 오른다")
one("v+(GX39[t]?1:enhUp(q.e+1)-enhUp(q.e))", "v+(GX39[t]?1:bdE(GT[t][k],q.e+1)-bdE(GT[t][k],q.e))")
one("B={foes,boss,opt,bp:opt.bp||null,", "bdFoes(foes);B={foes,boss,opt,bp:opt.bp||null,")
one("function ggTough(foes,n){if(!GG38||!n||!foes.length)return;", "function ggTough(foes,n){if(!GG38||!n||!foes.length)return;bdFoes(foes);")
one("arm:'none',acc:null}).atk;", "arm:'none',acc:null}).atk/bdT(BD45.kr,lv)*bdT(BD45.kh,lv);")
# 탄 펫이 사람에게 더해 주는 몫도 사람이 약해진 만큼
one("const RIDE={atk:.6,def:.3,sp:.5,", "const RIDE={atk:.35,def:.18,sp:.5,")
# 때리는 자리 여섯
one("(a.atk*l55*e-d.def*.4)", "(a.atk*bdA(u,t)*l55*e-d.def*.4)")
one("Math.round((a.atk*mult*e2-q.def*.4)", "Math.round((a.atk*bdA(u,m)*mult*e2-q.def*.4)")
one("(a.atk*mult*e-d.def*.4)", "(a.atk*bdA(u,t)*mult*e-d.def*.4)", 2)
one("(a.atk*e-d.def*.4)", "(a.atk*bdA(u,t)*e-d.def*.4)")
one("a.atk*(a.ea&&d.ea?emul2(a.ea,d.ea):1)-d.def*.4)", "a.atk*bdA(u,t)*(a.ea&&d.ea?emul2(a.ea,d.ea):1)-d.def*.4)")
# 상대가 체력이 가장 낮은 쪽을 노리는 몫 (0-97)
one("foeTg=al=>Math.random()<.3?al", "foeTg=al=>Math.random()<(window.V38&&V38.foeLow!=null?V38.foeLow:.3)?al")
one("al.slice().sort((p,q)=>p.hp-q.hp)[0]:pick(al);\n// 이 전투의", "al.slice().sort((p,q)=>bdHp(p)-bdHp(q))[0]:pick(al);\n// 이 전투의")
# 순발력을 견주는 자리
one("Math.log(Math.max(1,st(u).spd))*", "Math.log(Math.max(1,bdS(u)))*")
one("const x=st(a).spd,y=st(b).spd,d=Math.abs(x-y)", "const x=bdS(a),y=bdS(b),d=Math.abs(x-y)")
one(".map(a=>st(a.u).spd)),near=", ".map(a=>bdS(a.u))),near=")
one("gangOdds(st(q.u).spd,st(b).spd,fs)", "gangOdds(bdS(q.u),bdS(b),fs)")
one("function pySpd(q,i){const H=st(S.hero).spd,", "function pySpd(q,i){const H=bdS(S.hero),")
one("const a=st(q.u).spd,b=st(q.pet).spd;[q.u.xs", "const a=bdS(q.u),b=bdS(q.pet);[q.u.xs")
one("(v=>`${v[0][1]} · 펫 ${v[1][1]} (나 ${st(S.hero).spd})`)", "(v=>`${Math.max(1,v[0][1]-bdS(D.u)+st(D.u).spd)} · 펫 ${v[1][1]} (나 ${st(S.hero).spd})`)")
one("t+='\\n성장 점수 3점을 얻었다. 「캐릭터」 창에서 저장한다.'", "t+=`\\n체력 ${V38.heroHp||0} · 성장 점수 3`")

# 탄 펫의 체력은 누구든 같은 규칙으로, 주인이 누우면 그 펫은 가만히 (01-02 사용자, 추가할 일 0-99, 0-100. v38_mount.js)
one("const m=t==S.hero&&B.rp&&B.rp.hp>0?B.rp:null;if(!m)return[dm,0,null];", "const m=mt99(t);if(!m)return[dm,0,null];")
one("B.ft.push({u:t,t:'-'+dm2,t0:now(),c:'#ffc680',dy:24});if(rm.hp<=0)", "B.ft.push({u:t,t:'-'+dm2,t0:now(),c:'#ffb04a',jx:34,dy:26,cr:0,mt:1});if(rm.hp<=0)")
one("B.ft.push({u:t,t:'-'+dm,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff'});if(V35.batEl", "B.ft.push({u:t,t:'-'+dm,t0:now(),c:e>=EGOOD?'#ffe066':e<=EBAD?'#bcd':'#fff',...(rm?{jx:-14}:{})});if(V35.batEl")
one("if(fell&&t.hp>0){snd('faint');await msg(`${nm(fell)}${j(nm(fell),'이','가')} 쓰러졌다. 나루는 땅으로 내려섰다.`,900)}", "if(fell&&t.hp>0){snd('faint');await sleep(260)}")
one("let mt=0,fell=null;const bk=[];", "const mt=new Map;let fell=null;const bk=[];")
one("mt+=rs[1];if(rs[2].hp<=0){fell=rs[2];rideOff(rs[2])}", "mt.set(t,(mt.get(t)||0)+rs[1]);if(rs[2].hp<=0){fell=rs[2];rideOff(rs[2])}")
one("b.rx=reduce?8:13;B.ft.push({u:t,t:'-'+v,t0:now(),c:'#fff'})", "b.rx=reduce?8:13;B.ft.push({u:t,t:'-'+v,t0:now(),c:'#fff',...(mt.has(t)?{jx:-14}:{})})")
one("if(mt)B.ft.push({u:S.hero,t:'-'+mt,t0:now(),c:'#ffc680',dy:24});", "for(const[t,v]of mt)B.ft.push({u:t,t:'-'+v,t0:now(),c:'#ffb04a',jx:34,dy:26,cr:0,mt:1});")
one("if(fell&&S.hero.hp>0){snd('faint');await msg(`${nm(fell)}${j(nm(fell),'이','가')} 쓰러졌다. 나루는 땅으로 내려섰다.`,900)}", "if(fell)snd('faint');")
one("const b=bx(t==B.rp?S.hero:t),d=foe(t)", "const b=bx(ow99(t)||t),d=foe(t)")
one("if(S.pets.includes(t))GO.out.add(t);return true};", "if(S.pets.includes(t))GO.out.add(t);{const m=t.hero&&mt99(t);if(m)F().set(m,{...F().get(t),t0:now()+60,y:b.y+6})}return true};")
one("f.jx=(hash(f.t0|0,i)-.5)*22}", "f.jx=f.jx||(hash(f.t0|0,i)-.5)*22}")
one("us&&f.c=='#ffc680'?19:", "f.mt?22:")
one("us?'#ff6a55':f.sz?f.c:'#fff'", "f.mt?'#ffab3d':us?'#ff6a55':f.sz?f.c:'#fff'")
# 막대
one("const rd=u==S.hero&&B.rp,rm59=rd&&on59(),tx=rm59?b.x:rd?x+bw+3:b.x,k4=RG40&&u==S.hero&&RG40.bar()?4:0,ty=rd?top+bh/2+3.5:top+bh+(pn?11.5:10)+k4;g.textAlign=rd&&!rm59?'left':'center';if(rd)g.font='bold 9px '+FONT;", "const rd=mt99(u),me=u==S.hero,rm59=rd&&me&&on59(),tx=rm59||pn?b.x:rd?x+bw+3:b.x,k4=RG40&&me&&RG40.bar()?4:0,ty=pn?top+bh+11.5+(rd?bh+2:0):rd?top+bh/2+3.5:top+bh+10+k4;g.textAlign=rd&&me&&!rm59?'left':'center';if(rd&&me)g.font='bold 9px '+FONT;")
one("if(rd)bBarRide(B.rp,b,top+bh+4+k4)}", "if(rd)bBarRide(rd,b,top+bh+(me?4+k4:2),me)}")
one("function bBarRide(m,b,y){const s=st(m)", "function bBarRide(m,b,y,me){const s=st(m)")
one("uiDraw(g,'mark_mount',x-14,y+bh/2-5.5,11,11);g.font='bold 9px '+FONT;", "uiDraw(g,'icon_pet',x-14,y+bh/2-6,12,12);if(!me)return;g.font='bold 9px '+FONT;")
one("bBarRide=function(m,b,y){r0(m,b,y);if(!V35.batLv||m.hp<=0)return;const fq=UISK.bar_frame_foe,bh=fq&&UISK.bar_hp?fq.h*46/fq.w:5;lvMine(m.lv,b.x-23-4,y+bh/2+3.5)}", "bBarRide=function(m,b,y,me){r0(m,b,y,me)}")
one("B.box=[x0,y0,x1,y1+(B.rp?13:0)]", "B.box=[x0,y0,x1,y1+(B.rp||B.ex.some(e=>mt99(e.u))?13:0)]")
one("bx(u).y+(u==S.hero&&B.rp?41:28)", "bx(u).y+(u==S.hero&&B.rp?41:mt99(u)?37:28)")
one("bx(u).y+(u==S.hero&&B.rp?44:30)", "bx(u).y+(u==S.hero&&B.rp?44:mt99(u)?39:30)")
# 파티원이 탄 펫은 진짜 체력이 있다
one("q.u.rm=m?{id:m}:null;q.u.xr=pyRB(i)}", "q.u.rm=m?pm99(i,m):null;q.u.xr=pyRB(i)}")
one("const n=pyNext(p[0],c);if(n==c)continue;", "const n=p[5]?(p.length=5,pick(pyPool(p[0]))||0):pyNext(p[0],c);if(n==c)continue;")
# 회복: 탄 사람에게 쓰면 펫도 함께
one("function rdHeal(raw){const h=S.hero,m=rdPet(),", "function rdHeal(raw,h=S.hero){const m=h==S.hero?rdPet():mt99(h),")
one("const rp=t.hero&&rdPet(),m=st(t).mhp,x=rp?rdHeal(v)[0]", "const rp=t==S.hero?rdPet():t.hero?mt99(t):null,m=st(t).mhp,x=rp?rdHeal(v,t)[0]")
one("v=Math.max(0,Math.min(m-t.hp,Math.round(m*.28)));t.hp+=v;snd('heal');", "rp=t==S.hero?rdPet():t.hero?mt99(t):null,v=rp?rdHeal(Math.round(m*.28),t)[0]:Math.max(0,Math.min(m-t.hp,Math.round(m*.28)));if(!rp)t.hp+=v;snd('heal');")
one("const al=[...bAl(),...bRp()].sort((p,q)=>p.hp/st(p).mhp-q.hp/st(q).mhp)[0]", "const al=[...bAl(),...bRa()].sort((p,q)=>p.hp/st(p).mhp-q.hp/st(q).mhp)[0]", 2)
one("B.ft.push({u:al,t:'+'+v", "B.ft.push({u:ow99(al)||al,t:'+'+v", 2)
one("else if(p.rst)tg.append(mkEl('span','대기','tag'))", "else if(p.rst||p.rw9)tg.append(mkEl('span','대기','tag'))")
# 주인이 누우면 그 펫은 가만히
one("acts.forEach(a=>{a.s=spdRoll(a.u);if(a.t=='guard')", "for(let i=acts.length-1;i>=0;i--)if(hold100(acts[i].u))acts.splice(i,1);acts.forEach(a=>{a.s=spdRoll(a.u);if(a.t=='guard')")
one("for(const a of acts){const u=a.u;if(u.hp<=0||", "for(const a of acts){const u=a.u;if(u.hp<=0||hold100(u)||")
one("const m=a.grp.filter(b=>b.u.hp>0&&!b.used);", "const m=a.grp.filter(b=>b.u.hp>0&&!b.used&&!hold100(b.u));")
one("u.hp>0&&skHas(t,'counter')&&!sfx(t).sleep", "u.hp>0&&skHas(t,'counter')&&!hold100(t)&&!sfx(t).sleep")
one("t.hp>0&&u.hp>0&&skHas(t,'counter')&&Math.random()", "t.hp>0&&u.hp>0&&skHas(t,'counter')&&!hold100(t)&&Math.random()")
one("const petSpare=()=>!B||", "const petSpare=()=>!B||S.hero.hp<=0||")

# 상대팀도 다굴을 친다 (01-02 사용자, 추가할 일 0-101. v38_foegang.js, 값은 V38.fgang)
one("acts.sort((a,b)=>b.s-a.s);gangPlan(acts);", "acts.sort((a,b)=>b.s-a.s);fgPlan(acts);gangPlan(acts);")
one("   if(a.used)continue;tgNow(a,alive());", "   if(a.used)continue;{const gf=fgNow(a);if(gf){for(const b of gf)b.used=1;await fgHit(gf,a.ft);continue}}tgNow(a,alive());")
one("if(!bossOf(u))return hit(u,foeTg(al),1);", "if(!bossOf(u))return hit(u,fgT(a,al),1);")
one("let t=foeTg(al);if(SKL&&t===S.hero)", "let t=fgT(f,al);if(SKL&&t===S.hero)")
one("g.fillStyle='#fff';g.fillText(f.lb,0,-36)}", "g.fillStyle=f.lc||'#fff';g.fillText(f.lb,0,-36)}")
one("f.sz?250+((f.lb?90:62)-bY())/bZ():-1e9)", "f.sz&&!f.fq?250+((f.lb?90:62)-bY())/bZ():-1e9)")

# 시험용으로 받은 펫(tst)은 도감과 퀘스트에 치지 않는다 (0-109)
one("for(const p of[...S.pets,...S.box]){S.sn[p.id]=1;S.dex[p.id]=1;", "for(const p of[...S.pets,...S.box]){if(!p.tst){S.sn[p.id]=1;S.dex[p.id]=1}")
one("for(const p of S.pets)S.dex[p.id]=1;", "for(const p of S.pets)if(!p.tst)S.dex[p.id]=1;")
one("S.pets.some(p=>p.id=='leaf')?1:0", "S.pets.some(p=>p.id=='leaf'&&!p.tst)?1:0")
one("when:()=>S.pets.length<2,done:()=>S.pets.length>1||", "when:()=>petN()<2,done:()=>petN()>1||")

# 큰 기술을 방어하면 넷에 하나만 맞는다 (0-83)
assert s.count('if(bx(t).guard)dm=Math.ceil(dm/2)')==2
s = s.replace('if(bx(t).guard)dm=Math.ceil(dm/2)', 'if(bx(t).guard)dm=Math.ceil(dm/brN())')
one('if(bx(t).guard)d2=Math.ceil(d2/2)', 'if(bx(t).guard)d2=Math.ceil(d2/brN())')

# 기다리는 펫이 살아 있게 (v38_idle.js, 0-111)
one("if(u.hp<=0&&window.DN40&&DN40.draw(u,x,y,tm,foe))", "if(IDL)IDL.unit(u,b,tm,hp?1:bk,ak,jo);if(u.hp<=0&&window.DN40&&DN40.draw(u,x,y,tm,foe))")

# 때리고 맞는 몸의 무게 (v38_hit.js, 0-115)
one("const b=bx(u),lp=(tm-b.lt)/320,q=", "const b=bx(u),hp=HT15?HT15.at(u,b,tm,B.foes.includes(u)):null,lp=(tm-b.lt)/320,q=")
one("bk=(!u.hero||mtd)&&b.at&&tm>=b.at&&", "bk=hp?hp.bk:(!u.hero||mtd)&&b.at&&tm>=b.at&&")
one("ak=u.hero&&!mtd&&b.at?(tm-b.at)*(b.av||1):-1", "ak=hp&&hp.ak!=null?hp.ak:u.hero&&!mtd&&b.at?(tm-b.at)*(b.av||1):-1")
one("x=b.x+qa*(b.lx||0)+rc*(b.rx||0)+jo[0]+dgX(b,tm),y=b.y+qa*(b.ly||0)-rc*3+jo[1]+dgY(b,tm),fl=tm-b.fl<260&&", "x=b.x+(hp&&hp.m?0:qa*(b.lx||0))+(hp?hp.x:rc*(b.rx||0))+jo[0]+dgX(b,tm),y=b.y+(hp&&hp.m?0:qa*(b.ly||0))+(hp?hp.y-hp.z:-rc*3)+jo[1]+dgY(b,tm),fl=!(hp&&hp.nf)&&tm-b.fl<260&&")
one("jo=jIn(u,tm),", "jo=hp&&hp.jo||jIn(u,tm),")
one("hop=bk>=330&&bk<500?Math.sin((bk-330)/170*Math.PI)*16*z:0", "hop=!hp&&bk>=330&&bk<500?Math.sin((bk-330)/170*Math.PI)*16*z:0")
one("(HU38=u,u.gh38?gh38:mon)(", "(hp&&!dd&&HT15.ca(hp),HU38=u,u.gh38?gh38:mon)(")
one("us.sort((p,q)=>bx(p).y-bx(q).y);", "us.sort((p,q)=>HY15(p)-HY15(q));")
one("b.ly=dy*f+(hs?10:4);await sleep(hs?340:380)}else{b.lt=now();b.lx=(bx(t).x-b.x)*.5;b.ly=(bx(t).y-b.y)*.5;await sleep(170)}", "b.ly=dy*f+(hs?10:4);const hw=HT15?HT15.go(u,t,{sk}):0;await sleep(hw||(hs?340:380))}else{b.lt=now();b.lx=(bx(t).x-b.x)*.5;b.ly=(bx(t).y-b.y)*.5;await sleep(170)}")
one("bx(t).fl=now();bx(t).rx=Math.sign(bx(t).x-b.x)*(ha?16:9);", "bx(t).fl=now();bx(t).rx=Math.sign(bx(t).x-b.x)*(ha?16:9);if(HT15)HT15.land(t,u,{ko:t.hp<=0});")
one("snd(bx(t).guard?'guard':cr?'crit':'hit');if(sk)snd(a.el);B.ft.push({u:t,t:'-'+dm,t0:now(),", "bx(t).guard||cr||!HT15?snd(bx(t).guard?'guard':cr?'crit':'hit'):snd('hit',HT15.wt(u));if(sk)snd(a.el);B.ft.push({u:t,t:'-'+dm,t0:now(),wk:HT15?HT15.wk(u):1,")
one("await sleep(620);\n if(fell&&t.hp>0)", "await sleep(HT15?HT15.tail(u,t.hp<=0):620);\n if(fell&&t.hp>0)")
one(" await sleep(run?380:170);\n t.hp=flyHp(t,sum);if(t.hp<=0){t.gk=1;", " const gh=run&&HT15?HT15.gang(us,t,ps.map(p=>({...p,big:p.dm>=sum/ps.length*1.3})),{gd}):null;await sleep(gh?gh.wait:run?380:170);if(!B)return;\n t.hp=flyHp(t,sum);if(t.hp<=0){t.gk=1;")
one("snd(gd?'guard':cr?'crit':'hit');ggShow(us,t,ps,sum,e)||B.ft.push(", "if(!gh)snd(gd?'guard':cr?'crit':'hit');else if(cr)snd('crit');gh?HT15.sum(t,sum,us.length,e):ggShow(us,t,ps,sum,e)||B.ft.push(")
one("await sleep(GG38&&us.length>2?620:700);", "await sleep(gh?gh.tail():GG38&&us.length>2?620:700);")

# 펫 그림을 원본 그대로 (0-122): 전에는 칸을 잘라 낼 때 몸 높이를 180 으로 줄이고 가장자리의 흐린 점을 있음/없음으로 바꿨다(도트처럼 깨졌다).
# 이제 가장자리를 원본 그대로 두고, 높이는 전투에서 배율 3 인 폰의 점으로 보이는 만큼까지 쓴다(capP. 원본이 그보다 작으면 원본 그대로). 만 이상의 cap 이 그 표시다
one("const miss=box.filter(b=>!b).length;for(let i=0;i<N;i++)if(!on[i]||cm[lab[i]].k<0)p[i*4+3]=0;else p[i*4+3]=255;",
 "const miss=box.filter(b=>!b).length,soft=cap>8999&&clear>N*.05,PD=soft?2:0,Hraw=Math.max(...box.filter(b=>b).map(b=>b.d-b.b+1));if(soft){for(let t=0;t<3;t++){const ad=[];for(let i=0;i<N;i++){if(on[i]||lab[i]||!p[i*4+3])continue;const a=i%w;for(const j of[a?i-1:-1,a<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<N&&lab[j]&&cm[lab[j]].k>=0){ad.push(i,lab[j]);break}}for(let j=0;j<ad.length;j+=2)lab[ad[j]]=ad[j+1]}for(let i=0;i<N;i++)if(!lab[i]||cm[lab[i]].k<0)p[i*4+3]=0;for(const b of box)if(b){b.a=Math.max(0,b.a-PD);b.b=Math.max(0,b.b-PD);b.c=Math.min(w-1,b.c+PD);b.d=Math.min(h-1,b.d+PD)}}else for(let i=0;i<N;i++)if(!on[i]||cm[lab[i]].k<0)p[i*4+3]=0;else p[i*4+3]=255;")
one("const H=Math.max(...box.filter(b=>b).map(b=>b.d-b.b+1)),N0=norm", "if(cap>8999)cap-=1e4;const H=Hraw,N0=norm")
one("m[i]=q[i*4+3]>=128?1:0;q[i*4+3]=m[i]?255:0;", "m[i]=q[i*4+3]>=128?1:0;if(!soft)q[i*4+3]=m[i]?255:0;")
one("const fy=H2-Math.max(2,H2*.03);", "const fy=H2-PD*r-Math.max(2,H2*.03);")
one("m[sy*OW+sx]){q[i*4]=22;q[i*4+1]=18;q[i*4+2]=12;q[i*4+3]=96}", "m[sy*OW+sx]){const A=q[i*4+3]/255;if(A>0){const B=.376*(1-A),T1=A+B;q[i*4]=(q[i*4]*A+22*B)/T1;q[i*4+1]=(q[i*4+1]*A+18*B)/T1;q[i*4+2]=(q[i*4+2]*A+12*B)/T1;q[i*4+3]=T1*255}else{q[i*4]=22;q[i*4+1]=18;q[i*4+2]=12;q[i*4+3]=96}}")
one("tp=='o'?OC:Math.min(520,r.cap|0||180))}catch", "tp=='o'?OC:tp=='m'&&!(r.cap|0)?capA(r,cur0)||capP(key):Math.min(520,r.cap|0||180))}catch")
one("b0?[b0.raw,b0.da]:norm,1)}catch", "b0?[b0.raw,b0.da]:norm,1,tp=='m'&&!(r.cap|0)?capP(o.key):180)}catch")

one("1920/w,Math.sqrt([2.2e6,1.35e6,.85e6][UI.q|0]/(w*h)))", "(window.HB122?2800:1920)/w,Math.sqrt([window.HB122?3.5e6:2.2e6,1.35e6,.85e6][UI.q|0]/(w*h)))")

# 이름은 어디서나 레벨 먼저 (0-124): 「Lv100 청룡」. 한 줄에 나란히 나오는 것만. 레벨이 오른 것을 알리는 글(「청룡 Lv8!」)과 「권장 Lv5~8」 같은 설명은 그대로
def lvfirst(s):
    n0 = 0
    for a, b in [
        (r"\$\{(nm\((?:[^{}`()]|\([^()]*\))*\))\}(?: ·)? Lv ?\$\{([^{}`]+)\}(?!!)", r"Lv${\2} ${\1}"),
        (r"\$\{(SP\[[^{}`]*?\]\.n)\} Lv ?\$\{([^{}`]+)\}", r"Lv${\2} ${\1}"),
        (r"\$\{(ARN\[i\+1\]\.n|nx\.n)\} \(Lv\$\{([^{}`]+)\}\)", r"Lv${\2} ${\1}"),
    ]:
        s, n = re.subn(a, b, s); n0 += n
    print('레벨 먼저', n0)
    return s
for a, b in [
    ("nr.append(mkEl('span','나루'),mkEl('b','Lv '+h.lv));", "nr.append(mkEl('b','Lv'+h.lv),mkEl('span','나루'));"),
    ("n.append(mkEl('span',nm(p)),mkEl('b','Lv '+p.lv),e)", "n.append(mkEl('b','Lv'+p.lv),mkEl('span',nm(p)),e)"),
    ("mkEl('b',me?CRW.me():CRD.list[i].n),mkEl('span','Lv'+(me?S.hero.lv:CRW.lvOf(i)))", "mkEl('span','Lv'+(me?S.hero.lv:CRW.lvOf(i))),mkEl('b',me?CRW.me():CRD.list[i].n)"),
    ("n:nm(p),d:`체력 ${hp40(p)}`,r:'Lv'+p.lv", "n:nm(p),d:`체력 ${hp40(p)}`,lv:p.lv"),
    ("n:nm(u),d:`체력 ${hp40(u)}`,r:'Lv'+u.lv", "n:nm(u),d:`체력 ${hp40(u)}`,lv:u.lv"),
    ("x.dataset.n=t;x.textContent=t;x.append(mkEl('small',r.d||'')", "x.dataset.n=t;x.textContent=(r.lv?'Lv'+r.lv+' ':'')+t;x.append(mkEl('small',r.d||'')"),
    ("x.setAttribute('aria-label',[r.n,r.r,r.d]", "x.setAttribute('aria-label',[(r.lv?'Lv'+r.lv+' ':'')+r.n,r.r,r.d]"),
    ("g.fillText(nm(u),x+9,y+17);g.textAlign='right';", "g.fillText('Lv'+u.lv+' '+nm(u),x+9,y+17);g.textAlign='right';"),
    ("g.fillText('Lv'+u.lv+' · '+(u.hp>0?pct37(r):'0%'),x+bw-9,y+17);", "g.fillText(u.hp>0?pct37(r):'0%',x+bw-9,y+17);"),
    ("mkEl('b',`${T.n} `),mkEl('small',`Lv${T.lv} · 권장", "mkEl('b',`Lv${T.lv} ${T.n} `),mkEl('small',`권장"),
    ("c.append(f,mkEl('span',CRD.list[i].n),mkEl('small','Lv'+crLv(i)));", "c.append(f,mkEl('small','Lv'+crLv(i)),mkEl('span',CRD.list[i].n));"),
    ("n=mkEl('span',CRD.list[i].n);n.append(mkEl('small','Lv'+crLv(i)));", "n=mkEl('span');n.append(mkEl('small','Lv'+crLv(i)+' '),CRD.list[i].n);"),
    ("(CRW.fr&&CRW.fr(i)?'♥ ':'')+CRD.list[i].n);n.append(mkEl('small','Lv'+crLv(i)));", "CRW.fr&&CRW.fr(i)?'♥ ':'');n.append(mkEl('small','Lv'+crLv(i)+' '),CRD.list[i].n);"),
    ("`${T.n} Lv${T.lv}`),'뒤로'", "`Lv${T.lv} ${T.n}`),'뒤로'"),
    ("`${i+1}. ${i<=w?T.n:'???'} Lv${T.lv}${i<w?", "`${i+1}. Lv${T.lv} ${i<=w?T.n:'???'}${i<w?"),
    ("log(`${n} Lv${p.lv} · 친밀도", "log(`Lv${p.lv} ${n} · 친밀도"),
    ("${SP[id].n} Lv1을 펫으로 받았다", "Lv1 ${SP[id].n}${j(SP[id].n,'을','를')} 펫으로 받았다"),
    ("`펫 ${shy?'S급 ':''}${SP[id].n} Lv1`", "`펫 ${shy?'S급 ':''}Lv1 ${SP[id].n}`"),
    ("intro:`${T.n}${j(T.n,'이','가')} 승부를 걸어왔다! (펫 ${foes.length}마리 · Lv${T.lv})`", "intro:`Lv${T.lv} ${T.n}${j(T.n,'이','가')} 승부를 걸어왔다! (펫 ${foes.length}마리)`"),
    # 들판 아래 단추의 차례 (0-125): 왼쪽부터 캐릭터, 펫, 가방, 상호작용, 도감
    ("#a3{right:0;bottom:0}#b2{right:60px;bottom:0}#b1{right:120px;bottom:0}#b0{right:180px;bottom:0}", "#a3{right:60px;bottom:0}#b2{right:180px;bottom:0}#b1{right:120px;bottom:0}#b0{right:240px;bottom:0}"),
    ("b.id='b3';b.style.cssText='right:240px;bottom:0'", "b.id='b3';b.style.cssText='right:0;bottom:0'"),
    ("mapNight37(tm,()=>L.sort(", "NM24.f();mapNight37(tm,()=>L.sort("),
    ("crTag=(a,cx0,Y0)=>crZ(cx0,Y0,", "crTag=(a,cx0,Y0)=>crZ(cx0,Y0+NM24.y(CRD.list[a.i].n,cx0,Y0),"),
]:
    one(a, b)
s = lvfirst(s)

s = elem_text(s)
open(dst, 'w', encoding='utf8').write(s)
print('apply26_v38 ok', len(s), MODS)
