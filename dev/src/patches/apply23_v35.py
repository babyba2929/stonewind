"""2026-12-25 v3.5: 펫 선물 이벤트(출석·환영·레벨), 도전의 돌탑, 업적, 빛나는 짐승, 연승, 길에서 줍기,
자동 전투의 대상 고르기(위쪽 적부터), 합동 공격 확률(순발력이 비슷할수록 높다)과 피해 보너스,
이벤트 도전(깨면 펫을 받는다), 전투 펫과 탑승 펫 따로 고르기(싸움에는 펫 한 마리), 창 속 그림을 칸에 맞추기.
쓰는 법: python3 apply23_v35.py <고치기 전 index.html> <고친 뒤 index.html>   (apply22_v34.py 다음 단계)
- 새 코드는 v35_fun.js, v35_more.js(투기장, 알, 필드 보스, 기술서, 건물 안), v35_ui.js(상점·대장간·보관소·은행 창), v35_ride.js(탑승 모습 바로잡기, 우리 편 레벨), v35_tune.js(자동 전투 기본 공격, 사냥 결과 창), 표로 고치는 값은 game/data/v35_data.js (window.V35).
- 기존 코드는 "원래 글자 -> 새 글자" 바꾸기로만 고친다. 바꿀 자리를 정확히 n번 찾지 못하면 멈춘다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


rep('<script src="data/v34_data.js"></script>', '<script src="data/v34_data.js"></script>\n<script src="data/v35_data.js"></script>')

# ---- 자동 전투: 화면 위쪽에 있는 적부터 친다 (같은 높이면 왼쪽부터). 모두가 같은 적을 노리므로 합동 공격도 잘 나온다 ----
rep("const autoTg=(u,al)=>{const e=st(u).ea;let b=null,bv=1e9;for(const f of al){const v=f.hp/(e?emul2(e,eaOf(f.id)):1);if(v<bv){bv=v;b=f}}return b};",
    "const autoTg=(u,al)=>{let b=null,bv=1e18;for(const f of al){const p=bx(f),v=Math.round(p.y)*1e5+p.x;if(v<bv){bv=v;b=f}}return b};")

# ---- 합동 공격: 순발력이 비슷할수록 잘 나온다 ----
# 차이가 빠른 쪽의 30% 안이거나 3 이하면 반드시, 그보다 벌어질수록 확률이 줄어 80% 차이에서 15%까지 내려간다 (그 밖은 15%)
rep("const GANG={r:.25,d:2}; // 순발력 차이가 빠른 쪽의 25% 안이거나 2 이하면 비슷하다고 본다",
    "const GANG={r:.3,d:3,far:.8,min:.15}; // 순발력 차이가 빠른 쪽의 30% 안이거나 3 이하면 반드시 함께 치고, 벌어질수록 확률이 줄어든다 (v3.5)")
rep("const gangNear=(a,b)=>{const x=st(a).spd,y=st(b).spd;return Math.abs(x-y)<=Math.max(GANG.d,Math.max(x,y)*GANG.r)};",
    "const gangP=(a,b)=>{const x=st(a).spd,y=st(b).spd,d=Math.abs(x-y),r=d/Math.max(1,x,y);return d<=GANG.d||r<=GANG.r?1:Math.max(GANG.min,1-(r-GANG.r)/(GANG.far-GANG.r)*(1-GANG.min))};\n"
    "const gangNear=(a,b)=>Math.random()<gangP(a,b);")
# 함께한 수가 많을수록 피해가 는다
rep("let dm=Math.max(1,Math.round((a.atk*e-d.def*.4)*rnd(.9,1.1)));const cr=Math.random()<.08;",
    "let dm=Math.max(1,Math.round((a.atk*e-d.def*.4)*rnd(.9,1.1)*(1+((window.V35||{}).gangBonus||0)*(us.length-1))));const cr=Math.random()<.08;")

# ---- 싸움 선택지: 돌탑처럼 져도 잃지 않는 싸움(opt.soft), 길들일 수 없는 무리(opt.nc), 무리 싸움의 시작 글(opt.intro) ----
rep("if(r=='lose'&&!B.test){snd('lose');await talk(['눈앞이 캄캄해졌다…',",
    "if(r=='lose'&&!B.test&&opt.soft){snd('lose');healAll()}else if(r=='lose'&&!B.test){snd('lose');await talk(['눈앞이 캄캄해졌다…',")
rep("if(boss&&!opt.cap){await msg(opt.nocap||'이 상대는 길들일 수 없다.',800);continue}",
    "if((boss||opt.nc)&&!opt.cap){await msg(opt.nocap||'이 상대는 길들일 수 없다.',800);continue}")
rep("await msg(boss?(opt.intro||'붉은 산의 주인 타오름이 덤벼든다!'):", "await msg(boss||opt.intro?(opt.intro||'붉은 산의 주인 타오름이 덤벼든다!'):")

# ---- 창 속의 그림이 네모에 잘리지 않게: 그림의 실제 테두리를 재서 칸 안에 맞춰 넣는다 (fitDraw, monFit 은 v35_fun.js) ----
rep("x.scale(2,2);mon(x,id,38,66,1.25/Math.max(1,SP[id].z),1,0,false,true);pc.setAttribute('role','img')",
    "if(!monFit(x,id,152,152)){x.scale(2,2);mon(x,id,38,66,1.25/Math.max(1,SP[id].z),1,0,false,true)}pc.setAttribute('role','img')")
rep("c.width=c.height=80;x.scale(2,2);mon(x,q.id,20,35,.66/Math.max(1,SP[q.id].z),1,0,false,true);",
    "c.width=c.height=80;if(!monFit(x,q.id,80,80)){x.scale(2,2);mon(x,q.id,20,35,.66/Math.max(1,SP[q.id].z),1,0,false,true)}")
rep("try{mon(x,id,24,40,.72/Math.max(1,SP[id].z),1,0,false,true)}catch(e){}",
    "try{if(!monFit(x,id,96,96))mon(x,id,24,40,.72/Math.max(1,SP[id].z),1,0,false,true)}catch(e){}")
rep("x.scale(4,4);person(x,19,42,0,0,PAL,false,1.05);",
    "if(!fitDraw(x,152,176,(o,N)=>person(o,N/2,N*.82,0,0,PAL,false,3.4),.06)){x.scale(4,4);person(x,19,42,0,0,PAL,false,1.05)}")

# ---- 전투 펫과 탑승 펫을 따로 고른다. 싸움에는 펫이 한 마리만 나선다 (쓰러지면 다음 펫이 대신 나온다) ----
rep("pmax:opt.pets||2};", "pmax:opt.pets||1};")
rep("{const a=activePet();if(a&&!B.rp)B.pets.push(a);for(const q of S.pets)",
    "{const a=S.pets.find(p=>p.fgt&&p.hp>0&&p!=B.rp)||(B.rp?null:activePet());if(a)B.pets.push(a);for(const q of S.pets)")
rep("b0=btn(lead?'동행 중':'동행',()=>{S.act=i;hud();draw()},p.hp<=0||lead),",
    "isB=batPet()==p,b0=btn(isB?'전투 중':'전투',()=>{[...S.pets,...(S.box||[])].forEach(q=>{delete q.fgt});p.fgt=1;if(!S.ride)S.act=i;hud();draw()},p.hp<=0||isB),")
rep("b0.setAttribute('aria-label',lead?'앞장선 펫':'앞장세우기');", "b0.setAttribute('aria-label',isB?'전투에 나서는 펫':'전투에 내보내기');")
rep("mkEl('span',`${k==S.act?'★ ':''}${nm(q)} Lv${q.lv}`)", "mkEl('span',`${batPet()==q?'⚔ ':''}${S.ride&&k==S.act?'♞ ':''}${nm(q)} Lv${q.lv}`)")
rep("「펫」에서 동행으로 고른 뒤 「탑승」을 눌러 보세요.", "메뉴의 「동료」 창에서 「탑승」을 눌러 보세요. 싸움에 내보낼 펫은 「전투」로 따로 고릅니다.")

# ---- 화면의 「사냥」 단추를 없앤다 (싸움은 걷다가 벌어지고, 자동 사냥은 「자동」 단추로 한다. 키보드 F 는 그대로 둔다) ----
rep("$('a0').hidden=!enc;", "$('a0').hidden=true;")
rep("마을 밖에서 「사냥」 왼쪽의 「자동」을 누르면", "마을 밖에서 화면 오른쪽 아래의 「자동」을 누르면")
rep("'「사냥」 단추는 마을 밖에서 바로 싸움을 겁니다. 「상호작용」은 가까운 사람에게 말을 겁니다.'", "'싸움은 마을 밖을 걷다 보면 벌어집니다. 「상호작용」은 가까운 사람에게 말을 겁니다.'")

# ---- 지도 창: 확대·축소 (단추, 마우스 휠, 두 손가락 벌리기). mapZoom 은 v35_fun.js ----
rep("C.append(c,R);w.append(C)};draw()})}", "C.append(mapZoom(c,tab),R);w.append(C)};draw()})}")
# 「이 지역」 지도(대륙)는 보는 자리와 배율을 바꿔 다시 그릴 수 있게 한다 (MAPV: 그림 좌표로 옮긴 거리 x, y 와 배율 k. mapZoom 이 그릴 때만 켠다)
rep("[pu,pv]=g2p(S.x,S.y),RW=200,RH=RW*h/w,q=w/(2*RW),im=landIm();c.width=w;c.height=h;x.fillStyle='#2f7fcf'",
    "[pu0,pv0]=g2p(S.x,S.y),MV=window.MAPV&&window.MAPV.on?window.MAPV:{x:0,y:0,k:1},pu=pu0+MV.x,pv=pv0+MV.y,RW=200/MV.k,RH=RW*h/w,q=w/(2*RW),im=landIm();c.width=w;c.height=h;x.fillStyle='#2f7fcf'")
rep("dot(w/2,h/2,'#fff',10);dot(w/2,h/2,'#e2452c',7);lab(w/2,h/2+30,'나','#ffe066',22);\n c.setAttribute('role','img');c.setAttribute('aria-label',`${M.n} 둘레 지도.",
    "{const X=(pu0-pu+RW)*q,Y=(pv0-pv+RH)*q;if(inb(X,Y)){dot(X,Y,'#fff',10);dot(X,Y,'#e2452c',7);lab(X,Y+30,'나','#ffe066',22)}}\n c.setAttribute('role','img');c.setAttribute('aria-label',`${M.n} 둘레 지도.")

# ---- 기술서로 배운 기술(p.xs)을 펫의 기술 목록에 더한다. 먹이·기술서·미끼는 HP가 가득 차 있어도 쓸 수 있게 한다 ----
rep("const skills=p=>{const s=SP[p.id];return[", "const skills0=p=>{const s=SP[p.id];return[")
rep("...(window.V34ON?sk4(p.id):[])]};", "...(window.V34ON?sk4(p.id):[]),...(p.xs&&KIND[p.xs[1]]?[[p.xs[0],p.xs[1],1]]:[])]};\n"
    "// 싸움 중에는 펫마다 골라 둔 기술(최대 4개)만 돌려준다. 고르는 규칙은 v35_ui.js 의 SKSEL (그 구획이 읽히기 전에는 모두 돌려준다)\n"
    "const skills=p=>{const L=skills0(p);return window.SKSEL?window.SKSEL(p,L):L};")
rep("full=u=>k!='feather'&&u.hp>=st(u).mhp;", "full=u=>k!='feather'&&!ITEM[k].bond&&!ITEM[k].book&&u.hp>=st(u).mhp;")

# ---- 마을 건물에 들어가기: 문 앞 칸의 표지를 그린다 (bldDoor 는 v35_more.js). 굴 입구 그림 대신 건물 이름표가 뜬다 ----
rep("function caveMouth(cx,cy,door){", "function caveMouth(cx,cy,door){if(door[0]=='b'&&door[1]=='_')return bldDoor(cx,cy,door);")

# ---- 도감: V35.dexAll 이 참이면 만나지 못한 종도 모두 보여 준다 (표시와 수집 수는 실제 상태 그대로). DEXALL 은 v35_ui.js ----
rep("for(const k of list){const s=dexSt(k),b=mkEl('button',null,'v34cell'", "for(const k of list){const s0=dexSt(k),s=DEXALL()?2:s0,b=mkEl('button',null,'v34cell'")
rep("const m=mkEl('i',s==2?'●':s==1?'○':'');m.style.color=RARC[rar(k)];", "const m=mkEl('i',s0==2?'●':s0==1?'○':'');m.style.color=RARC[rar(k)];")
rep("if(sel){const s=dexSt(sel),sp=SP[sel],r=rar(sel),hd=mkEl('div',null,'v34row');", "if(sel){const s0=dexSt(sel),s=DEXALL()?2:s0,sp=SP[sel],r=rar(sel),hd=mkEl('div',null,'v34row');")
rep("mkEl('span',s==2?'길들임':s==1?'만남':'미발견'));R.append(hd);", "mkEl('span',s0==2?'길들임':s0==1?'만남':'미발견'));R.append(hd);")
rep("(!fn||(s&&SP[k].n.includes(fn)))", "(!fn||((s||DEXALL())&&SP[k].n.includes(fn)))")
rep("top.append(inp,mkSel([['','속성'],", "top.append(dexTog(draw),inp,mkSel([['','속성'],")

# ---- 사용자 그림 목록: ext/resource-pack.user.json 이 있으면 그 resources 를 덧붙여 읽는다 (같은 id 는 기본 목록이 먼저다) ----
# ui.items 와 textures 도 덧붙인다. 이 둘은 같은 id 면 사용자 목록이 이긴다 (인터페이스 그림을 바꿔 끼우는 용도)
# 배포 스크립트(tools/make_pages.py)는 ext/ 아래에 사용자가 직접 넣은 파일을 지우지 않는다
rep(" const want=new Set(),add=f=>{if(!extPath(f))return;",
    " try{const r2=await fetch(EXTD+'resource-pack.user.json',extOpt());if(r2.ok){const t2=(await r2.text()).replace(/^\\uFEFF/,'').trim();if(t2[0]=='{'){const m2=JSON.parse(t2),have=new Set((Array.isArray(man.resources)?man.resources:[]).map(r=>r&&r.id));if(m2&&Array.isArray(m2.resources))man.resources=[...(Array.isArray(man.resources)?man.resources:[]),...m2.resources.filter(r=>r&&!have.has(r.id))];if(m2&&m2.ui&&Array.isArray(m2.ui.items)){if(!man.ui||typeof man.ui!='object')man.ui={density:m2.ui.density||2,pixelated:!!m2.ui.pixelated,items:[]};if(!Array.isArray(man.ui.items))man.ui.items=[];const ids=new Set(m2.ui.items.map(i=>i&&i.id));man.ui.items=[...man.ui.items.filter(i=>i&&!ids.has(i.id)),...m2.ui.items.filter(i=>i&&i.id)]}if(m2&&m2.textures&&typeof m2.textures=='object')man.textures={...(man.textures||{}),...m2.textures}}}}catch(e){}\n"
    " const want=new Set(),add=f=>{if(!extPath(f))return;")

# ---- 펫 창의 기술 보기: 배운 기술을 눌러 싸움에 쓸지 고른다 (최대 4개). 상태 창의 이름 앞에 칭호 ----
rep("mkEl('small',on?KIND[k].d:'레벨이 오르면 배운다'));sl.append(li)}R.append(sl,mkEl('p','기술은 싸울 때 「기술」에서 고른다.','note'))}",
    "mkEl('small',on?KIND[k].d:'레벨이 오르면 배운다'));if(on)skTog(li,p,n,draw);sl.append(li)}R.append(sl,mkEl('p','싸움에 쓸 기술은 4개까지다. 기술을 누르면 쓰기/안 쓰기가 바뀐다.','note'))}")
rep("const nc=mkEl('div','나루 · Lv '+h.lv,", "const nc=mkEl('div',titleTxt()+'나루 · Lv '+h.lv,")

# ---- 탑승 모습: 탄 사람이 펫 그림에 가려지지 않게 한다 (rideFix, rideTop 은 v35_ride.js). 그림 파일과 목록은 그대로 둔다 ----
rep("const ry=ph!=null?y-Math.abs(Math.sin(gf(ph)/GF*2*Math.PI))*H*.016:y,pet=()=>mon(c,m.id,x,y,sc,hd,tm,fl,false,bk,d8,ph),",
    "const RN=window.RNO,rf=RN||fl?null:rideFix(m,hd,dir,pal,d8),ry=(ph!=null?y-Math.abs(Math.sin(gf(ph)/GF*2*Math.PI))*H*.016:y)-(rf?rf.lift*psc:0),rx=rf?(rf.dx||0)*psc:0,pet=()=>mon(c,m.id,x,y,sc,hd,tm,fl,false,bk,d8,ph),")
rep(" if(fl)return pet();if(beh){man();pet()}else{pet();man()}\n if(ov){",
    " if(fl)return pet();if(RN=='m')return man();if(RN=='c'){if(beh)return pet()}else if(beh){man();pet()}else{pet();man()}\n if(ov){")
rep("c.drawImage(cq.cv,ov[0],ov[1],ov[2],ov[3],-ov[4],-ov[5]-ob,ov[2],ov[3]);c.restore()}}",
    "c.drawImage(cq.cv,ov[0],ov[1],ov[2],ov[3],-ov[4],-ov[5]-ob,ov[2],ov[3]);c.restore()}\n if(rf&&rf.top&&ov)rideTop(c,rf,x,y,ry-y,psc,man)}")

# ---- 전투 화면: 속성 그림과 「상성 좋음/나쁨」 알림을 끈다 (V35.batEl 을 true 로 하면 다시 나온다). 우리 편 레벨은 v35_ride.js ----
rep("if(s.el){const ex=x-10,ey=top+bh/2;if(!uiDraw(g,UIEL[s.el],ex-8,ey-8,16,16)){", "if(s.el&&V35.batEl){const ex=x-10,ey=top+bh/2;if(!uiDraw(g,UIEL[s.el],ex-8,ey-8,16,16)){")
rep("if(e>=EGOOD||e<=EBAD)B.ft.push({u:t,t:e>=EGOOD?'상성 좋음':'상성 나쁨',", "if(V35.batEl&&(e>=EGOOD||e<=EBAD))B.ft.push({u:t,t:e>=EGOOD?'상성 좋음':'상성 나쁨',")
rep("${e>=EGOOD?' 속성 상성이 좋다!':e<=EBAD?' 속성 상성이 나쁘다…':''}", "${!V35.batEl?'':e>=EGOOD?' 속성 상성이 좋다!':e<=EBAD?' 속성 상성이 나쁘다…':''}", 2)

# ---- 펫에게 명령하는 단추: 주인공과 다른 그림 ID 를 쓴다 (patk, pskill, pguard 는 v35_tune.js). 그림이 없으면 단추 색을 바꿔 구분한다 ----
rep("choose([{t:'공격',ic:'atk'},{t:pet.lv>=4?'기술':'기술 (Lv4)',ic:'skill',dis:pet.lv<4},{t:'방어',ic:'guard'},{t:'교체',ic:'swap',dis:!others.length}],1)",
    "choose([{t:'공격',ic:'patk'},{t:pet.lv>=4?'기술':'기술 (Lv4)',ic:'pskill',dis:pet.lv<4},{t:'방어',ic:'pguard'},{t:'교체',ic:'swap',dis:!others.length}],1)")
rep("b.className=(opts.some(o=>o.ic)?'cmd':'')+(B&&B.tg?' tgm':'');", "b.className=(opts.some(o=>o.ic)?'cmd':'')+(B&&B.tg?' tgm':'')+(opts.some(o=>o.ic=='patk')?UISK.icon_pet_attack?' petg':' petc':'');")

# ---- 그림 자리 더하기: 동굴 벽(CAVK), 타격 효과(FXHIT), 장비 창과 가방의 아이콘. 그림이 없으면 전과 같다 (v35_tune.js) ----
rep("const tkind=(M,x,y)=>{const h=hash(x*3+7,y*5+1);", "const tkind=(M,x,y)=>{if(M.cave&&window.CAVK){const q=window.CAVK(M,x,y);if(q)return q}const h=hash(x*3+7,y*5+1);")
rep("B.fx.push({u:t,t0:now(),el:sk?a.el:0});", "B.fx.push({u:t,t0:now(),el:sk?a.el:0,by:u});")
rep("zz=f.u.hero?1:SP[f.u.id].z;g.strokeStyle=`rgba(255,255,255,${1-k})`;", "zz=f.u.hero?1:SP[f.u.id].z;if(window.FXHIT&&window.FXHIT(f,b,k,zz))continue;g.strokeStyle=`rgba(255,255,255,${1-k})`;")
rep("const b=mkEl('button');b.append(tagEl(GRN[gGr(tab,k)],GRC[gGr(tab,k)]),' '+gName(tab,k)+(k==cur?' ★':''));", "const b=mkEl('button');b.style.cssText='display:flex;align-items:center;gap:6px';b.append(icoOf(tab,k,26));b.append(tagEl(GRN[gGr(tab,k)],GRC[gGr(tab,k)]),' '+gName(tab,k)+(k==cur?' ★':''));")
rep("({k,t:'item',ic:'item_'+k,svg:PIC[k],", "({k,t:'item',ic:!UISK['item_'+k]&&ITEM[k].book&&UISK.item_book?'item_book':'item_'+k,svg:PIC[k],")

# ---- 주인공 공격 그림: 새 그림이 들어오면 네 칸을 차례로 쓴다 (전에는 첫 칸과 끝 칸만 썼다). 기본 그림은 전과 같다 ----
rep("ps=='atk1'?0:ps=='atk2'?99:null)", "ps?Math.max(0,Math.min(3,Math.floor((window.HATK||0)*4))):null)")
rep("  if(u.hero){if(B.won){CA='victory';CAT=tm-B.won}", "  if(u.hero){window.HATK=(ak-160)/360;if(B.won){CA='victory';CAT=tm-B.won}")

# ---- 노리는 상대 화살표를 조금 크게 ----
rep("uiDraw(g,'arrow_target',b.x-10,ty-11,20,25.5)", "uiDraw(g,'arrow_target',b.x-14,ty-20,28,35.7)")

# ---- 도감의 소개 줄(V35.petInfo). 「놓아주기」 단추는 뺐다: 누르면 펫이 영영 사라져서 위험하다는 요청 (V35.release 를 true 로 하면 다시 나온다) ----
rep("row('속성',eaEl(eaOf(sel)));row('출현',", "{const I=V35.petInfo&&V35.petInfo[sel];if(I)row('소개',`${I.d} · 애칭 ${I.nk}`)}row('속성',eaEl(eaOf(sel)));row('출현',")
rep("btn('놓아주기',()=>{ask=true;draw()})", "...(V35.release?[btn('놓아주기',()=>{ask=true;draw()})]:[])")
rep("길들인 뒤에 놓아주어도 괜찮아.", "길들인 뒤에 조련사에게 맡겨 두어도 괜찮아.")

# ---- 도감 칸: 긴 이름은 글자를 줄여 칸 안에 넣는다 ----
rep("b.append(petMini(k,s>0),mkEl('span',s?SP[k].n:'???'));", "const ns=mkEl('span',s?SP[k].n:'???');if(s&&SP[k].n.length>5)ns.style.cssText='white-space:nowrap;letter-spacing:-.06em;font-size:'+(SP[k].n.length>7?10:SP[k].n.length>6?11:12)+'px';b.append(petMini(k,s>0),ns);")

# ---- 펫 전투 동작 그림이 있는 종: 웅크리기, 뛰기, 때리기, 돌아오기를 움직임에 맞춰 보여 준다. 그림이 없는 종은 전과 같다 (PACT 는 v35_tune.js) ----
rep("up=f=>f.hp>0||(!f.cap&&tm-bx(f).dt<560)", "up=f=>f.hp>0||(!f.cap&&tm-bx(f).dt<900)")
rep("dd=u.hp<=0?Math.min(1,(tm-b.dt)/560):0;", "hd=!!(window.PACT&&window.PACT(u.id,'death')),ha=!!(window.PACT&&window.PACT(u.id,'attack')),dd=u.hp<=0?Math.min(1,(tm-b.dt)/(hd?900:560)):0;")
rep("g.save();g.translate(x,y-hop);if(dd){g.globalAlpha=1-dd;g.translate(0,dd*6);g.scale(1,1-dd*.45)}else if(sq!=1)g.scale(2-sq,sq);",
    "g.save();g.translate(x,y-(ha?hop*.4:hop));if(dd&&hd)g.globalAlpha=dd<.6?1:Math.max(0,1-(dd-.6)/.4);else if(dd){g.globalAlpha=1-dd;g.translate(0,dd*6);g.scale(1,1-dd*.45)}else if(sq!=1&&!ha)g.scale(2-sq,sq);")
rep("CAT=dd?tm-b.dt:CA=='victory'?tm-B.won:CA=='hit'?tm-b.fl:bk-240;",
    "CAT=dd?tm-b.dt:CA=='victory'?tm-B.won:CA=='hit'?tm-b.fl:bk-240;if(!dd&&!(B.won&&!foe)){if(ha&&bk>=0){CA=b.sk?'skill':'attack';CAT=[32,97,162,227][bk<140?0:bk<300?1:bk<560?2:3]}else if(hd&&tm-b.fl<360){CA='hit';CAT=0}}")

# ---- 타고 싸우기: 탄 채로 공격하면 펫의 공격과 같은 시간표로 뛰어들고, 나루가 등 위에서 휘두른다 (rideBat 은 v35_rideb.js) ----
rep("bk=!u.hero&&b.at&&tm-b.at<820?tm-b.at:-1,ak=u.hero&&b.at?tm-b.at:-1,", "mtd=u==S.hero&&B.rp,bk=(!u.hero||mtd)&&b.at&&tm-b.at<820?tm-b.at:-1,ak=u.hero&&!mtd&&b.at?tm-b.at:-1,")
rep("if(u==S.hero&&B.rp)rider(g,B.rp,x,y,1.3,-1,3,tm,fl);else", "if(mtd){CA=null;rideBat(g,B.rp,x,y,1.3,tm,fl,b,bk)}else")
rep("ha=!reduce&&!(u==S.hero&&B.rp),hs=!!u.hero,", "mt=u==S.hero&&B.rp,ha=!reduce,hs=!!u.hero&&!mt,")
rep("zz=u.hero?1:SP[u.id].z;snd('swing');", "zz=mt?SP[mt.id].z:u.hero?1:SP[u.id].z;snd('swing');")
rep("for(const u of us){const b=bx(u),hs=!!u.hero,zz=hs?1:SP[u.id].z;", "for(const u of us){const b=bx(u),mt=u==S.hero&&B.rp,hs=!!u.hero&&!mt,zz=hs?1:SP[(mt||u).id].z;")
rep("if(!reduce&&!(u==S.hero&&B.rp)){b.at=now();", "if(!reduce){b.at=now();")

# ---- 타고 때리면 펫이 때린 것으로 보인다: 맞은 자리에 무기 자국이 아니라 발톱 자국 ----
rep("B.fx.push({u:t,t0:now(),el:sk?a.el:0,by:u});", "B.fx.push({u:t,t0:now(),el:sk?a.el:0,by:mt||u});")

# ---- 탄 사람을 펫 몸에 붙인다 (rf.dx, rideFit 은 v35_ride.js) ----
rep("man=()=>person(c,x+ox,ry-oy-(cq?.o.seat||0)*k*.5,", "man=()=>person(c,x+ox+rx,ry-oy-(cq?.o.seat||0)*k*.5,")

# ---- 아래 가운데 알림(스톤과 부탁)이 「도감」 단추를 덮던 것: 단추가 다섯 개가 된 만큼 폭을 줄이고 조금 왼쪽으로 ----
rep("#info{position:absolute;left:50%;", "#info{position:absolute;left:calc(50% - 34px*var(--k));")
rep("max-width:max(150px,calc(100% - 2*(var(--sr) + 252px*var(--k))));display:flex;gap:8px;", "max-width:max(150px,calc(100% - 2*(var(--sr) + 284px*var(--k))));display:flex;gap:8px;")

# ---- 자동 퀘스트 (v35_quest.js): 가만히 있을 때 aqStep 을 부르고, 「목표와 부탁」 창에 단추를 단다 ----
rep("else if(AUTO.on)autoStep(tm)}", "else if(window.AQ&&AQ.on)aqStep(tm);else if(AUTO.on)autoStep(tm)}")
rep("const L=sideLines();for(const t of L)row('부탁',t);if(!L.length)box.append(", "if(S.q<4||S.ch<12)aqBtn(box,null,shut);const L=aqJobs();for(const q of L){row('부탁',q.t);aqBtn(box,q,shut)}if(!L.length)box.append(")

# ---- 동작 그림이 없는 펫: 서 있는 그림을 움직여 때리고 맞고 쓰러지게 한다 (petMove 는 v35_pmove.js) ----
rep("(tm-b.dt)/(hd?900:560)", "(tm-b.dt)/900")
rep("else if(dd){g.globalAlpha=1-dd;g.translate(0,dd*6);g.scale(1,1-dd*.45)}else if(sq!=1&&!ha)g.scale(2-sq,sq);", "else petMove(g,u,b,bk,tm,foe?1:-1,sc,dd,!!B.won&&!foe);")
rep("g.translate(x,y-(ha?hop*.4:hop));", "g.translate(x,y-hop*(ha?.4:.5));")

# ---- 장비 세트: 장비 창에 세트 설명을 넣는다 (setBox 는 v35_set.js) ----
rep("if(note)R.append(mkEl('p',note,'note'));R.append(mkEl('p','강화와 제작은", "if(sel)setBox(R,tab,sel);if(note)R.append(mkEl('p',note,'note'));R.append(mkEl('p','강화와 제작은")

# ---- 내 움집: 집 안을 돌아다니는 펫 (homePet 은 v35_home.js) ----
rep("for(const n of M.npcs)if(!(n.hide&&n.hide())){const[cx,cy]=iso(n.x,n.y);", "for(const n of M.npcs)if(!(n.hide&&n.hide())){if(n.hpet){homePet(n,tm,L,vis);continue}const[cx,cy]=iso(n.x,n.y);")
rep("for(const n of M.npcs)if(!(n.hide&&n.hide())){x.fillStyle=n.ob?", "for(const n of M.npcs)if(!n.hpet&&!(n.hide&&n.hide())){x.fillStyle=n.ob?")

# ---- 새 구획 ----
MARK = '/* ---------- 시작 ---------- */'
assert s.count(MARK) == 1
s = s.replace(MARK, '\n\n'.join(open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n') for f in ['v35_fun.js', 'v35_more.js', 'v35_ui.js', 'v35_ride.js', 'v35_pmove.js', 'v35_rideb.js', 'v35_set.js', 'v35_daily.js', 'v35_home.js', 'v35_tune.js', 'v35_quest.js']) + '\n\n' + MARK)

# ---- 화폐 이름: 화면에 나오는 「조개」를 「스톤」으로 바꾼다 (맨 마지막에 한 번, 위에서 넣은 새 구획까지 포함) ----
# 저장 값(S.sh)과 코드 이름은 그대로다. 물건·재료 이름(무지개 조개, 조개 갑옷 등)과 대사 속의 진짜 조개는 바꾸지 않는다.
# 되돌리려면 CUR 를 '조개' 로 둔다. 이 뒤에 붙는 패치는 화폐를 '스톤' 으로 적는다
CUR = '스톤'
if CUR != '조개':
    for a, n in [('무지개 조개', 2), ('조개탕', 1), ('조개바위', 1), ('만들 조개도', 1)]:
        assert s.count(a) == n, (a, s.count(a))
        s = s.replace(a, a.replace('조개', '\x00'))
    for a, b in [('조개를', '을'), ('조개가', '이'), ('조개는', '은'), ('조개로', '으로'), ('조개와', '과')]:
        s = s.replace(a, CUR + b)
    s = s.replace('조개', CUR).replace('\x00', '조개')
open(dst, 'w', encoding='utf8').write(s)
print('apply23_v35 ok', len(s))
