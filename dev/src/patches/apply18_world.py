"""2026-12-24 통합 업데이트: 대륙(넓은 필드)과 마을 개편.
쓰는 법: python3 apply18_world.py <고치기 전 index.html> <고친 뒤 index.html>   (apply17_ext.py 다음 단계)
새 코드는 world_rt.js (읽기 편한 형태)에 있고, 여기서는 그것을 넣고 기존 코드의 이음매만 바꾼다.
1. 지도: data/world.js 의 큰 칸 지도 한 장을 지역 10곳(MAPS 항목)이 함께 쓴다. 걸어서 경계를 넘으면 S.map 만 바뀐다.
   굴(붉은 산 동굴, 모래굴, 바람굴)은 따로 된 작은 지도이고 대륙의 입구 칸으로 드나든다.
2. 그리기: 바닥은 화면만 한 조각으로 나눠 굽고, 칸은 화면에 걸치는 범위만 돈다. 새 건물 칸(가죽 집, 시장 천막, 화분, 우물, 돌기둥, 횃불, 돌담, 큰 돌집)과 절벽을 그린다.
3. 지도 창과 작은 지도: 확정된 대륙 그림 위에 지금 자리, 사람, 굴 입구, 가 본 거점을 따로 그린다.
4. 이동: 잠긴 지역(밀림은 촌장의 첫 부탁 뒤)은 경계에서 막고 알려 준다. 길 찾기는 둘레 6000칸까지만 본다.
5. 저장: 예전 저장(S.wv 없음)은 마을, 초원, 밀림의 자리를 대륙의 그 지역으로 옮긴다. 지역 이름(village, grass, jungle, cave)과 부탁 진행은 그대로다.
6. data/world.js 가 없으면 예전 지도 네 장으로 돈다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
rt = open(os.path.join(HERE, 'world_rt.js'), encoding='utf8').read().rstrip('\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---------- 대륙 자료를 읽는 스크립트 태그: species.js 앞 ----------
rep('<script src="data/species.js"></script>', '<script src="data/world.js"></script>\n<script src="data/species.js"></script>')

# ---------- 새 코드 넣기: 지도 자료(MAPS) 바로 뒤 ----------
# 바닥 무늬가 바뀐 횟수(TEXV)는 외부 그래픽 단계(apply17)가 만든다. 그 단계 없이 빌드해도 돌게 한다
pre = '' if 'let TEXV=' in s else 'let TEXV=0;\n'
rep("\nconst DX=[0,-1,1,0],DY=[1,0,0,-1];", "\n" + pre + rt + "\nconst DX=[0,-1,1,0],DY=[1,0,0,-1];")

# ---------- 새 건물·꾸밈 그림 이름 ----------
# 전용 그림(외부 그래픽 폴더)이 없을 때 빌려 쓸 그림, 리소스 관리에 적는 이름, 그림 높이(화면 px, 밀도 2.4 기준)
rep("const refH=k=>{const a=", "const REFH={},refH=k=>{if(REFH[k])return REFH[k];const a=")
rep("\nconst CUST={};", """\nconst CUST={};
const OBJ2={o_house_hide:['o_house','가죽 집',113],o_tent_market:['o_stall','시장 천막',100],o_pot_flower:['o_jar','화분',40],o_well:['o_jar','우물',75],o_totem:['o_statue','돌기둥',100],o_torch:['o_jar','횃불',70],o_wall_low:['o_fence','돌담',42],o_flower:['o_tuft','들꽃',20],o_grass_tall:['o_tuft','긴 풀',30],o_rock_small:['o_boulder','작은 돌',20]};
for(const k in OBJ2){if(!AT[k]&&AT[OBJ2[k][0]])AT[k]=AT[OBJ2[k][0]];if(!OBJN[k])OBJN[k]=OBJ2[k][1];REFH[k]=OBJ2[k][2]}""")

# ---------- 음악: 지역마다 정한 곡 ----------
rep("const want=B?(B.boss?'boss':'battle'):S.map;", "const want=B?(B.boss?'boss':'battle'):(MAPS[S.map].bgm||S.map);")

# ---------- 지도 창 ----------
rep("function areaMap(c){const M=MAPS[S.map],", "function areaMap(c){if(MAPS[S.map].land)return landArea(c);const M=MAPS[S.map],")
rep("function worldMap(c){const{pos,open}=worldPlan(),", "function worldMap(c){if(LAND)return landWorld(c);const{pos,open}=worldPlan(),")
rep("let open=worldPlan().open;", "let open=LAND?lopen():worldPlan().open;")
rep("ol.style.margin='0';WAY.forEach(", "ol.style.margin='0';if(LAND){ol.style.maxHeight='calc(var(--H) - 210px)';ol.style.overflowY='auto'}(LAND?LWAY():WAY).forEach(")
rep("w=winOpen(tab=='area'?M.n:'세계 지도',1,shut)", "w=winOpen(tab=='area'?M.n:LAND?'대륙 지도':'세계 지도',1,shut)")

# ---------- 향긋풀 자리 ----------
rep("const M=MAPS[k],o=[];if(k!='grass'&&k!='jungle')return GA[k]=o;", "const M=MAPS[k],o=[];if(M.land)return GA[k]=landSpots(k);if(k!='grass'&&k!='jungle')return GA[k]=o;")

# ---------- 자동 사냥: 지금 지역 안에서만 돌아다닌다 ----------
rep("if((t!==0&&t!==2)||Math.max(Math.abs(x-S.x),Math.abs(y-S.y))<2||!okT(M,x,y)||near(x,y))continue;",
    "if((t!==0&&t!==2)||Math.max(Math.abs(x-S.x),Math.abs(y-S.y))<2||!okT(M,x,y)||near(x,y)||(M.land&&zkey(x,y)!=S.map))continue;")
rep("const r=route(x,y);if(!r||!r.length||r.length>12||", "const r=route(x,y,0,500);if(!r||!r.length||r.length>12||(M.land&&r.some(([a,b])=>zkey(a,b)!=S.map))||")

# ---------- 길잡이 화살표 ----------
rep("function guide(){const M=MAPS[S.map],back=", "function guide(){if(LAND)return landGuide();const M=MAPS[S.map],back=")

# ---------- 싸움에 졌을 때 깨어나는 자리 ----------
rep("S.map='village';S.x=S.fx=4;S.y=S.fy=10;S.dir=0;", "S.map='village';[S.x,S.y]=LAND?landHeal():[4,10];S.fx=S.x;S.fy=S.y;S.dir=0;")

# ---------- 그리기 ----------
rep("if(cam.m!=S.map||cam.vw!=VW||", "if(cam.m!=(M.land?'land':S.map)||cam.vw!=VW||")
rep("cam.m=S.map;cam.vw=VW;", "cam.m=M.land?'land':S.map;cam.vw=VW;")
rep("g.fillStyle=M.cave?'#140c0a':'#1c2a18';g.fillRect(0,0,W,H);g.save();g.scale(ZM,ZM);g.translate(cam.x,cam.y);",
    "g.fillStyle=M.cave?'#140c0a':M.land?'#2f7fcf':'#1c2a18';g.fillRect(0,0,W,H);g.save();g.scale(ZM,ZM);g.translate(cam.x,cam.y);")
rep("const L=[],vis=(cx,cy)=>cx+cam.x>-110&&cx+cam.x<VW+110&&cy+cam.y>-40&&cy+cam.y<VH+150;",
    "const L=[],vm=M.land?[130,190]:[110,150],vis=(cx,cy)=>cx+cam.x>-vm[0]&&cx+cam.x<VW+vm[0]&&cy+cam.y>-40&&cy+cam.y<VH+vm[1];")
rep("if(!M.bk)M.bk=bake(M);g.drawImage(M.bk.c,-M.bk.ox,-M.bk.oy,M.bk.w,M.bk.h);",
    "if(M.land)landFloor(VW,VH);else{if(!M.bk)M.bk=bake(M);g.drawImage(M.bk.c,-M.bk.ox,-M.bk.oy,M.bk.w,M.bk.h)}const[vx0,vx1,vy0,vy1]=M.land?landRange(VW,VH):[-PAD,mw+PAD,-PAD,mh+PAD];")
rep("for(let y=-PAD;y<mh+PAD;y++)for(let x=-PAD;x<mw+PAD;x++){const[cx,cy]=iso(x,y);if(!vis(cx,cy))continue;const od=",
    "for(let y=vy0;y<vy1;y++)for(let x=vx0;x<vx1;x++){const[cx,cy]=iso(x,y);if(!vis(cx,cy))continue;if(M.land){landTile(L,M,x,y,cx,cy,tm);continue}const od=")
rep("for(const n of M.npcs)if(!(n.hide&&n.hide())){const[cx,cy]=iso(n.x,n.y);L.push({d:n.x+n.y,",
    "for(const n of M.npcs)if(!(n.hide&&n.hide())){const[cx,cy]=iso(n.x,n.y);if(!vis(cx,cy))continue;L.push({d:n.x+n.y,")
rep("for(const a of M.crit||[]){const r=roam(a,tm),[cx,cy]=iso(r.x,r.y);", "for(const a of M.crit||[]){const r=roam(a,tm),[cx,cy]=iso(r.x,r.y);if(!vis(cx,cy))continue;")
rep("if(S.map=='village')for(const[who,s]of marks())", "if(S.map=='village'||M.land)for(const[who,s]of marks())")
rep("let mm=SC.get('mm'+S.map);if(!mm){mm=document.createElement('canvas');", "if(M.land)landMini(tm);else{let mm=SC.get('mm'+S.map);if(!mm){mm=document.createElement('canvas');")
rep("\n miniDraw(mm,M,tm);\n", "\n miniDraw(mm,M,tm)}\n")
rep("function obj(c,M,t,x,y,cx,cy,sc){const n=t==1?tkind(M,x,y):", "function obj(c,M,t,x,y,cx,cy,sc){if(M.land)return objL(c,M,t,x,y,cx,cy,sc);const n=t==1?tkind(M,x,y):")

# ---------- 이동 ----------
rep("const okT=(M,x,y)=>{const t=M.m[y]?.[x];return(t===0||t===2||t===4)&&!npcAt(M,x,y)};",
    "const okT=(M,x,y)=>{const t=M.m[y]?.[x];return(t===0||t===2||t===4)&&!npcAt(M,x,y)&&!(M.land&&zlock(x,y))};")
rep("function route(tx,ty,adj){", "function route(tx,ty,adj,cap=6000){")
rep("for(let i=0;i<q.length;i++){const[x,y]=q[i],d=adj?", "for(let i=0;i<q.length&&i<cap;i++){const[x,y]=q[i],d=adj?")
rep(" if(ex&&ex.need&&S.q<ex.need){path=[];held=null;JD=null;say([ex.msg]);return}",
    " if(ex&&ex.need&&S.q<ex.need){path=[];held=null;JD=null;say([ex.msg]);return}\n if(landLockAt(x,y)){path=[];held=null;JD=null;say([MAPS[zkey(x,y)].msg]);return}")
rep("function arrive(){const M=MAPS[S.map],ex=M.exits.find(e=>e.x==S.x&&e.y==S.y);",
    "function arrive(){if(MAPS[S.map].land)landArrive();const M=MAPS[S.map],ex=M.exits.find(e=>e.x==S.x&&e.y==S.y);")
rep("if(ex){snd('warp');S.map=ex.to;S.x=S.fx=ex.tx;S.y=S.fy=ex.ty;path=[];dest=null;save();idle();return}",
    "if(ex){snd('warp');if(LAND)S.seen['d_'+(M.land?ex.to:S.map)]=1;S.map=ex.to;S.x=S.fx=ex.tx;S.y=S.fy=ex.ty;if(MAPS[S.map].land)S.map=zkey(S.x,S.y)||S.map;LZP=null;path=[];dest=null;save();idle();return}")
rep("if(canGo(d[0],d[1])||MAPS[S.map].exits.some(e=>e.x==S.x+d[0]&&e.y==S.y+d[1]))return stepTo(",
    "if(canGo(d[0],d[1])||landLockAt(S.x+d[0],S.y+d[1])||MAPS[S.map].exits.some(e=>e.x==S.x+d[0]&&e.y==S.y+d[1]))return stepTo(")
# 지역별 난이도: 나루가 up 을 넘게 자라면 그 지역 짐승도 max 까지 따라 오른다
rep("const TOUGH={jungle:{hp:1.1,atk:1.03,up:4,max:3},cave:{hp:1.1,atk:1.03,up:8,max:4}};",
    "const TOUGH={jungle:{hp:1.1,atk:1.03,up:4,max:3},cave:{hp:1.1,atk:1.03,up:8,max:4},lake:{hp:1.04,atk:1,up:5,max:2},south:{hp:1.04,atk:1,up:5,max:2},coast:{hp:1.07,atk:1.02,up:6,max:3},dry:{hp:1.1,atk:1.03,up:7,max:3},"
    "highland:{hp:1.1,atk:1.03,up:8,max:4},volcano:{hp:1.1,atk:1.03,up:8,max:4},sandcave:{hp:1.1,atk:1.03,up:8,max:4},windcave:{hp:1.1,atk:1.03,up:8,max:4}};")

# ---------- 사람을 더하고 빼기: 대륙의 사람 목록은 여러 지역이 함께 쓰므로 그 자리에서 고친다 ----------
rep("delNpc(key);M.npcs.push({x:sp.x|0,y:sp.y|0,n:sp.n||k,",
    "delNpc(key);const[nx,ny]=M.land&&!lwalk(sp.x|0,sp.y|0)?landNear(WD.start[0]+2,WD.start[1]+2):[sp.x|0,sp.y|0];M.npcs.push({x:nx,y:ny,n:sp.n||k,")
rep("function delNpc(key){for(const M of Object.values(MAPS))M.npcs=M.npcs.filter(n=>n.cu!=key)}",
    "function delNpc(key){for(let i=LNPC.length-1;i>=0;i--)if(LNPC[i].cu==key)LNPC.splice(i,1);for(const M of Object.values(MAPS))if(!M.land)M.npcs=M.npcs.filter(n=>n.cu!=key)}")

# ---------- 시작과 저장 ----------
rep("function boot(){fixPets();fixGrow();fixHunt();fixPos();", "function boot(){fixPets();fixGrow();fixHunt();landFix();fixPos();")
# 모르는 지역 이름이 든 저장(대륙 자료를 못 읽은 채 열렸을 때)도 버리지 않고 마을에서 잇는다
rep("if(v&&v.hero&&MAPS[v.map]){S=Object.assign(fresh(),v);", "if(v&&v.hero&&!MAPS[v.map]){v.map='village';v.x=v.fx=10;v.y=v.fy=8;delete v.wv}if(v&&v.hero&&MAPS[v.map]){S=Object.assign(fresh(),v);")

# ---------- 글: 새 대륙의 방향에 맞춘다 ----------
rep("문지기: 저 푸른 빛기둥을 지나면 바람풀 초원이다. 다치면 약초꾼에게 가 보거라.", "문지기: 이 문을 나서면 바람풀 초원이다. 멀리 갈수록 짐승이 사나워지니 지도를 보며 다녀라. 다치면 약초꾼에게 가 보거라.")
rep("'마을 위쪽 움막 앞에 있는 촌장을 눌러 말을 걸어 보자.'", "'마을 북서쪽 큰 돌집 앞에 있는 촌장을 눌러 말을 걸어 보자.'")
rep("`북쪽 밀림에서 짐승을 물리치자. (${Math.min(S.kills,6)}/6) 다 하면 촌장에게.`", "`동북쪽 안개 밀림에서 짐승을 물리치자. (${Math.min(S.kills,6)}/6) 다 하면 촌장에게.`")
rep("'밀림 동쪽 붉은 산 동굴 깊은 곳의 주인을 쓰러뜨리자.'", "'마을 북쪽 붉은 산 동굴 깊은 곳의 주인을 쓰러뜨리자.'")
rep("'촌장: 요즘 북쪽 안개 밀림의 짐승들이 사나워졌단다. 여섯 마리만 물리쳐 기세를 꺾어 다오.','조개 100개와 약초 3개를 받았다! 북쪽 밀림으로 가는 길이 열렸다.'",
    "'촌장: 요즘 동북쪽 안개 밀림의 짐승들이 사나워졌단다. 여섯 마리만 물리쳐 기세를 꺾어 다오.','촌장: 동문을 나서 호숫가 길을 따라가다 다리를 건너면 밀림이란다.','조개 100개와 약초 3개를 받았다! 안개 밀림으로 가는 길이 열렸다.'")
rep("'뼈창을 받았다! 밀림 동쪽 동굴로 가는 길이 열렸다.'", "'뼈창을 받았다! 마을 북쪽 붉은 산 동굴로 가는 길이 열렸다.'")
rep("'촌장: 타오름은 밀림 동쪽 붉은 산 동굴 가장 깊은 곳에 있단다.'", "'촌장: 타오름은 마을 북쪽 붉은 산 기슭의 동굴 가장 깊은 곳에 있단다.'")
rep("'먼저 마을 위쪽 움막 앞에 서 있는 촌장을 찾아가 보자. 왼쪽 아래 둥근 패드를 밀거나 땅을 누르면 걸어간다.'",
    "'먼저 마을 북서쪽 큰 돌집 앞에 서 있는 촌장을 찾아가 보자. 왼쪽 아래 둥근 패드를 밀거나 땅을 누르면 걸어간다.'")

open(dst, 'w', encoding='utf8').write(s)
print('apply18_world ok', len(s))
