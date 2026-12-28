"""2026-12-25 v3.6: 두 번째 대륙 「하얀숨 대륙」과 「모락 마을」, 마을 사이 이동(새 석상), 눈 덮인 풍경과 날씨, 새 짐승, 장비와 재료, 4장 줄거리.
쓰는 법: python3 apply24_v36.py <고치기 전 index.html> <고친 뒤 index.html>   (apply23_v35.py 다음 단계)
- 새 코드는 v36_snow.js(바닥 무늬, 눈 덮인 사물, 날씨), v36_pets.js(새 짐승의 모습), v36_town.js(모락 마을과 이동), v36_story.js(4장, 보스, 부탁, 자동 퀘스트), v36_item.js(특수템), 표로 고치는 값은 game/data/v36_data.js
- 지형은 game/data/world2.js (game/src/world2/make_world2.py 가 만든다). 첫 대륙의 칸 배열 아래에 이어 붙으므로 첫 대륙의 칸, 지역, 저장은 그대로다
- 기존 코드는 "원래 글자 -> 새 글자" 바꾸기로만 고친다. 바꿀 자리를 정확히 n번 찾지 못하면 멈춘다. 화폐 이름은 앞 단계에서 바뀌었으므로 여기서는 처음부터 「스톤」으로 적는다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---- 자료 파일: 지형은 world.js 바로 다음에, 표는 v35_data.js 다음에 읽는다 ----
rep('<script src="data/world.js"></script>', '<script src="data/world.js"></script>\n<script src="data/world2.js"></script>')
rep('<script src="data/v35_data.js"></script>', '<script src="data/v35_data.js"></script>\n<script src="data/v36_data.js"></script>')

# ---- 대륙 엔진: 대륙마다 지도 그림과 좌표가 다르다. y 가 C2Y 이상인 칸이 두 번째 대륙 ----
rep("const wpt=v=>Array.isArray(v)?v:[v.x,v.y];",
    "// 두 번째 대륙(data/world2.js)은 같은 칸 배열의 아래쪽에 이어 붙어 있다. LC(y) 는 그 줄이 속한 대륙의 지도 그림 정보 (v3.6)\n"
    "const C2=WD&&WD.c2||null,C2Y=C2?C2.y0:1e9,isC2=y=>y>=C2Y,LCA=LAND&&{K:LAND.K,ox:LAND.ox,oy:LAND.oy,px:LAND.px,py:LAND.py,pic:WD.pic,im:'world',sea:'#2f7fcf',n:'돌바람 대륙'},"
    "LCB=C2&&{K:C2.K,ox:C2.ox,oy:C2.oy,px:(C2.ox-C2.oy)*32,py:(C2.ox+C2.oy)*16,pic:C2.pic,im:'world2',sea:'#2a6aa8',n:'하얀숨 대륙'},LC=y=>isC2(y)?LCB:LCA;\n"
    "// 지금 있는 대륙 (굴이나 집 안이면 나가는 문이 있는 쪽)\n"
    "const mapY=k=>{const M=MAPS[k];return M.land?(k==S.map?S.y:M.c2?C2Y:0):(M.exits&&M.exits[0]&&M.exits[0].ty)||0},contY=()=>mapY(S.map),inC2=()=>!!C2&&isC2(contY()),mapC2=k=>!!C2&&isC2(mapY(k));\n"
    "// 아직 열리지 않은 지역: 촌장의 부탁(need)이나 그 지역의 조건(lock)\n"
    "const zshut=M=>!!(M&&(M.need&&S.q<M.need||M.lock&&M.lock()));\n"
    "const wpt=v=>Array.isArray(v)?v:[v.x,v.y];")
rep("const zlock=(x,y)=>{const M=MAPS[zkey(x,y)];return!!(M&&M.need&&S.q<M.need)}", "const zlock=(x,y)=>zshut(MAPS[zkey(x,y)])")
rep("const g2p=(gx,gy)=>[32*((gx-LAND.ox)-(gy-LAND.oy))/LAND.K,16*((gx-LAND.ox)+(gy-LAND.oy))/LAND.K];",
    "const g2p=(gx,gy)=>{const c=LC(gy);return[32*((gx-c.ox)-(gy-c.oy))/c.K,16*((gx-c.ox)+(gy-c.oy))/c.K]};")
rep("[5,7],[2,3],['front','mixed'])}};\n for(const k of WD.zones){", "[5,7],[2,3],['front','mixed'])},...(C2&&window.V36&&window.V36.zones||{})};\n for(const k of WD.zones){")
rep(" (WD.crit||[]).forEach((p,i)=>LCRIT.push(",
    " // 하얀숨 대륙의 얼음 굴: 가장 안쪽에 빙하의 주인이 있다\n"
    " if(D.icecave_d&&(o=door('icecave_d','icecave',1,8)))MAPS.icecave={n:'얼음 굴',m:gen(30,16,59,{grass:0,water:0,wall:.09,path:[[0,8],[6,8],[6,3],[13,3],[13,12],[20,12],[20,6],[26,6],[26,10]]}),...CV,npcs:[],gr:'#5f86b0',gr2:'#6f98c4',pc:'#a8cbe6',tx:['icefloor','icefloor','icepath','water'],vig:'6,14,40',c2:1,exits:[{x:0,y:8,to:'glacier',tx:o[0],ty:o[1]}],enc:E([['icegator',3]],[24,28],[2,4],['front','mixed','back'])};\n"
    " (WD.crit||[]).forEach((p,i)=>LCRIT.push(")
rep("o[k]=!(M.need&&S.q<M.need)&&!(e&&e.need&&S.q<e.need)", "o[k]=!zshut(M)&&!(e&&e.need&&S.q<e.need)")
# 걸어서 닿는 땅과 대표 자리: 두 번째 대륙의 시작 자리에서도 퍼져 나간다
rep(" put(...wpt(WD.start));for(const k in MAPS)if(!MAPS[k].land)", " put(...wpt(WD.start));for(const s of WD.starts||[])put(...s);for(const k in MAPS)if(!MAPS[k].land)")
rep("  run();for(const id in MAPS)if(!MAPS[id].land)", "  run();for(const[a,b]of WD.starts||[])if(!seen[b*w+a]){seen[b*w+a]=1;const z=zkey(a,b);if(z)ZPT[z]={x:a,y:b};q.push(a,b);run()}\n  for(const id in MAPS)if(!MAPS[id].land)")
rep("if(k&&MAPS[k]&&!(MAPS[k].need&&S.q<MAPS[k].need))S.map=k}", "if(k&&MAPS[k]&&!zshut(MAPS[k]))S.map=k}")
rep("function landHeal(){const n=LNPC.find(q=>q.n=='약초꾼');", "function landHeal(){if(inC2())return landNear(...WD.starts[0]);const n=LNPC.find(q=>q.n=='약초꾼');")
# 바닥: 얼음 바다와 온천물
rep("if(by.s&&land.length)layer(land,2.6,null,IM.shallow?landPat(z,'shallow'):'#9be4ee',.6);",
    "const cold=isC2(b0);if(by.s&&land.length)layer(land,cold?2:2.6,null,cold?'#cfe9f8':IM.shallow?landPat(z,'shallow'):'#9be4ee',cold?.72:.6);")
rep("if(by.w){layer(by.w,1.2,null,'rgb(60,40,20)',.45)", "if(by.O){layer(by.O,1.35,null,'rgb(94,80,64)',.62);layer(by.O,.84,0,landPat(z,'hotspring'))}\n if(by.w){layer(by.w,1.2,null,cold?'rgb(96,140,186)':'rgb(60,40,20)',.45)")
rep("function landRough(i,j){const im=IM.world;if(!im||!im.width)return;const s=im.width/WD.pic[0],K=LAND.K;g.drawImage(im,(i*LCW-LAND.px)/K*s,(j*LCH-LAND.py)/K*s,",
    "function landRough(i,j){const C=LC(S.y),im=IM[C.im];if(!im||!im.width)return;const s=im.width/C.pic[0],K=C.K;g.drawImage(im,(i*LCW-C.px)/K*s,(j*LCH-C.py)/K*s,")
# 지도: 지금 있는(또는 고른) 대륙의 그림과 사람만 보인다
rep("const landIm=()=>{const im=IM.world;return im&&im.width>64?im:null};", "const landIm=(y=contY())=>{const im=IM[LC(y).im];return im&&im.width>64?im:null};\nlet MCY=0; // 「대륙 지도」 창에서 보고 있는 대륙 (그 대륙의 아무 y)")
rep("q=w/(2*RW),im=landIm();\n x.fillStyle='#2f7fcf';x.fillRect(0,0,w,h);if(im){const s=im.width/WD.pic[0];", "q=w/(2*RW),im=landIm(),C=LC(S.y),same=n=>isC2(n.y)==isC2(S.y);\n x.fillStyle=C.sea;x.fillRect(0,0,w,h);if(im){const s=im.width/C.pic[0];")
rep(" for(const n of LNPC)if(!n.ob&&!(n.hide&&n.hide()))dot(n.x,n.y,'#ffe066',3);for(const e of LANDX)dot(e.x,e.y,'#6fe6ff',4);", " for(const n of LNPC)if(!n.ob&&same(n)&&!(n.hide&&n.hide()))dot(n.x,n.y,'#ffe066',3);for(const e of LANDX)if(same(e))dot(e.x,e.y,'#6fe6ff',4);")
rep("function landWorld(c){const PW=WD.pic[0],PH=WD.pic[1],w=836,h=Math.round(w*PH/PW),x=c.getContext('2d'),q=w/PW,im=landIm(),M=MAPS[S.map];c.width=w;c.height=h;x.fillStyle='#2f7fcf';",
    "function landWorld(c){const C=LC(MCY),PW=C.pic[0],PH=C.pic[1],w=836,h=Math.round(w*PH/PW),x=c.getContext('2d'),q=w/PW,im=landIm(MCY),M=MAPS[S.map],same=n=>isC2(n.y)==isC2(MCY);c.width=w;c.height=h;x.fillStyle=C.sea;")
rep("const small=/^gate_|^cross$|^dock$/.test(id)||!!WD.doors[id];if(WD.doors[id])continue;", "const small=/^m?gate_|^cross$|^dock$/.test(id)||!!WD.doors[id];if(WD.doors[id]||!same(hb))continue;")
rep(" for(const e of LANDX){const[X,Y]=at(e.x,e.y),ok=", " for(const e of LANDX){if(!same(e))continue;const[X,Y]=at(e.x,e.y),ok=")
rep("if(e){px=e.x;py=e.y}}const[X,Y]=at(px,py);dot(X,Y,'#fff',10);dot(X,Y,'#e2452c',7);lab(X,Y-16,'나','#ffe066',22);", "if(e){px=e.x;py=e.y}}if(isC2(py)==isC2(MCY)){const[X,Y]=at(px,py);dot(X,Y,'#fff',10);dot(X,Y,'#e2452c',7);lab(X,Y-16,'나','#ffe066',22)}")
rep("c.setAttribute('aria-label',`대륙 지도. 지금 있는 곳은 ${M.n}.`)", "c.setAttribute('aria-label',`${C.n} 지도. 지금 있는 곳은 ${M.n}.`)")
rep("q=w/(2*RW),im=landIm();c.width=w;c.height=h;x.fillStyle='#2f7fcf';x.fillRect(0,0,w,h);if(im){const s=im.width/WD.pic[0];", "q=w/(2*RW),im=landIm(),C=LC(S.y),same=n=>isC2(n.y)==isC2(S.y);c.width=w;c.height=h;x.fillStyle=C.sea;x.fillRect(0,0,w,h);if(im){const s=im.width/C.pic[0];")
rep("if(inb(X,Y)&&S.seen&&S.seen[id]){dot(X,Y,'#fff3c2',6)", "if(same(hb)&&inb(X,Y)&&S.seen&&S.seen[id]){dot(X,Y,'#fff3c2',6)")
rep(" for(const e of LANDX){const[X,Y]=at(e.x,e.y);if(inb(X,Y)){", " for(const e of LANDX){const[X,Y]=at(e.x,e.y);if(same(e)&&inb(X,Y)){")
rep(" for(const n of LNPC){if(n.ob||(n.hide&&n.hide()))continue;const[X,Y]=at(n.x,n.y);", " for(const n of LNPC){if(n.ob||!same(n)||(n.hide&&n.hide()))continue;const[X,Y]=at(n.x,n.y);")
rep("V.x=Math.max(-P[0],Math.min(WD.pic[0]-P[0],V.x));V.y=Math.max(-P[1],Math.min(WD.pic[1]-P[1],V.y));", "const pc=LC(S.y).pic;V.x=Math.max(-P[0],Math.min(pc[0]-P[0],V.x));V.y=Math.max(-P[1],Math.min(pc[1]-P[1],V.y));")
rep("w=winOpen(tab=='area'?M.n:LAND?'대륙 지도':'세계 지도',1,shut)", "w=(MCY=tab=='world2'?C2Y:0,tab=='world2'&&!IM.world2&&loadW2().then(()=>{if(IM.world2&&tab=='world2'&&!$('win').hidden)draw()}),winOpen(tab=='area'?M.n:LAND?LC(MCY).n:'세계 지도',1,shut))")
rep("for(const[k,t]of[['area','이 지역'],['world','세계']]){", "for(const[k,t]of C2?[['area','이 지역'],['world','돌바람'],['world2','하얀숨']]:[['area','이 지역'],['world','세계']]){")
rep("(LAND?LWAY():WAY).forEach(([k,d])=>{", "(LAND?LWAY().filter(([k])=>!C2||mapC2(k)==(tab=='area'?inC2():tab=='world2')):WAY).forEach(([k,d])=>{")
rep("tb.setAttribute('role','tablist');for(const[k,t]of C2?", "tb.setAttribute('role','tablist');if(C2)tb.style.paddingRight='38px';for(const[k,t]of C2?")
# 얼음 굴은 붉은 그늘 대신 푸른 그늘
rep("r.addColorStop(0,'rgba(20,6,2,0)');r.addColorStop(1,'rgba(20,6,2,.65)');g.fillStyle=r;g.fillRect(0,0,W,H)}}", "r.addColorStop(0,`rgba(${M.vig||'20,6,2'},0)`);r.addColorStop(1,`rgba(${M.vig||'20,6,2'},.65)`);g.fillStyle=r;g.fillRect(0,0,W,H)}}")
# 사물: 이름 끝이 _snow, _ice 면 눈을 얹은 그림 (v36_snow.js)
rep("function A(c,n,x,y,k,flip){const cq=n[0]=='o'&&CUST[n];", "function A(c,n,x,y,k,flip){const cq=n[0]=='o'&&(CUST[n]||der36(n));")
# 짐승: 다른 종의 그림에서 빛깔만 바꾼 칸(f.cv)은 제 캔버스에 따로 들어 있다 (v36_pets.js)
rep("G=ph==null||a!='idle'?null:gait('c'+fi+at,q.cv,f,at,", "G=ph==null||a!='idle'?null:gait('c'+fi+at,f.cv||q.cv,f.cv?[0,0,...f.slice(2)]:f,at,")
rep("else c.drawImage(q.cv,f[0],f[1],f[2],f[3],-f[4],-f[5],f[2],f[3]);c.restore()}", "else c.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f[2],f[3],-f[4],-f[5],f[2],f[3]);c.restore()}")
rep("c.drawImage(cq.cv,ov[0],ov[1],ov[2],ov[3],-ov[4],-ov[5]-ob,ov[2],ov[3]);", "c.drawImage(ov.cv||cq.cv,ov.cv?0:ov[0],ov.cv?0:ov[1],ov[2],ov[3],-ov[4],-ov[5]-ob,ov[2],ov[3]);")
# 싸움에서 지면: 하얀숨 대륙에서는 모락 마을의 온천가에서 깨어난다
rep("'정신을 차려 보니 마을 약초꾼의 움막이었다. 스톤을 조금 잃어버렸다.'", "inC2()?'정신을 차려 보니 모락 마을의 따뜻한 온천가였다. 스톤을 조금 잃어버렸다.':'정신을 차려 보니 마을 약초꾼의 움막이었다. 스톤을 조금 잃어버렸다.'")
rep("S.sh=Math.round(S.sh*.8);S.map='village';[S.x,S.y]=LAND?landHeal():[4,10];", "S.sh=Math.round(S.sh*.8);{const c2=inC2(),p=LAND?landHeal():[4,10];S.map=c2?'morak':'village';[S.x,S.y]=p}")
# 사냥 의뢰: 그 대륙의 짐승만 맡긴다
rep("async function hunt34(){const h=S.hq;", "async function hunt34(who='사냥꾼'){const h=S.hq;")
rep("await talk([`사냥꾼: ${SP[h.id].n} ${h.n}마리 의뢰는", "await talk([`${who}: ${SP[h.id].n} ${h.n}마리 의뢰는")
rep("await talk([`사냥꾼: 솜씨가 좋군!", "await talk([`${who}: 솜씨가 좋군!")
rep("filter(k=>MAPS[k].enc&&MAPS[k].enc.lv[0]<=S.hero.lv+1&&!(MAPS[k].need&&S.q<MAPS[k].need))", "filter(k=>MAPS[k].enc&&mapC2(k)==inC2()&&MAPS[k].enc.lv[0]<=S.hero.lv+1&&!zshut(MAPS[k]))")
rep("await talk(['사냥꾼: 아직 맡길 만한 의뢰가 없군.']);return}log('사냥꾼: 사냥 의뢰를", "await talk([who+': 아직 맡길 만한 의뢰가 없군.']);return}log(who+': 사냥 의뢰를")
rep("`사냥꾼: ${MAPS[h.z].n}의 ${SP[h.id].n} ${h.n}마리 (${n}/${h.n})", "`${mapC2(h.z)?'서리매':'사냥꾼'}: ${MAPS[h.z].n}의 ${SP[h.id].n} ${h.n}마리 (${n}/${h.n})", 2)
rep("n>=h.n?who('사냥꾼'):aqHunt(h.z,", "n>=h.n?who(mapC2(h.z)?'사냥꾼 서리매':'사냥꾼'):aqHunt(h.z,")
rep("if(S.hq&&SP[S.hq.id]&&kc(S.hq.id)-S.hq.b>=S.hq.n&&!o.has('사냥꾼'))o.set('사냥꾼','ready');return o}}", "if(S.hq&&SP[S.hq.id]&&kc(S.hq.id)-S.hq.b>=S.hq.n){const w=mapC2(S.hq.z)?'사냥꾼 서리매':'사냥꾼';if(!o.has(w))o.set(w,'ready')}return o}}")
# 오늘의 할 일: 하얀숨 대륙에 가 본 뒤에는 그쪽 지역도 나온다
rep("const Z=['grass','lake','south','jungle','coast','volcano','dry','highland'].filter(z=>MAPS[z]&&MAPS[z].enc&&!(MAPS[z].need&&S.q<MAPS[z].need)),", "const Z=['grass','lake','south','jungle','coast','volcano','dry','highland',...(S.fl.n4>=1?['snow','pine','icelake','steam','glacier','aurora']:[])].filter(z=>MAPS[z]&&MAPS[z].enc&&!zshut(MAPS[z])).sort((a,b)=>MAPS[a].enc.lv[0]-MAPS[b].enc.lv[0]),")
# 보스: 나루가 많이 자랐으면 D.up 만큼까지 따라 자란다 (하얀숨 대륙의 보스)
rep("b=mk(D.sp,Math.min(LVMAX,D.lv+Math.min(6,w*2)));", "b=mk(D.sp,bLv36(D,w));")
rep("지금 상대 Lv${Math.min(LVMAX,D.lv+Math.min(6,w*2))}`:''}", "지금 상대 Lv${bLv36(D,w)}`:''}")
rep("const bwN=id=>S.fl['bw_'+id]|0,", "const bLv36=(D,w)=>Math.min(LVMAX,D.lv+Math.min(6,w*2)+(D.up?Math.max(0,Math.min(D.up,S.hero.lv-D.lv-3)):0));\nconst bwN=id=>S.fl['bw_'+id]|0,")
# 상자와 숨은 곳의 수: 하얀숨 대륙의 것(c2)은 따로 센다 (전부터 있던 업적의 목표 수가 바뀌지 않게)
rep("obN=k=>W34.ob.filter(n=>n.ob==k),", "obN=(k,c2=0)=>W34.ob.filter(n=>n.ob==k&&!!n.c2==!!c2),")
rep("obGot=k=>obN(k).filter(n=>S.fl[n.v34]).length;", "obGot=(k,c2=0)=>obN(k,c2).filter(n=>S.fl[n.v34]).length;")
rep("else{const ch=W34.ob.filter(n=>n.ob=='chest'),hd=W34.ob.filter(n=>n.ob=='spot');", "else{const ch=obN('chest'),hd=obN('spot');")
rep("row('숨은 곳',`${hd.filter(n=>S.fl[n.v34]).length} / ${hd.length}`);", "row('숨은 곳',`${hd.filter(n=>S.fl[n.v34]).length} / ${hd.length}`);if(C2&&S.fl.n4!=null)row('하얀숨 대륙',`보물상자 ${obGot('chest',1)} / ${obN('chest',1).length} · 숨은 곳 ${obGot('spot',1)} / ${obN('spot',1).length}`);")
# 대장간: 마을마다 대장장이 이름이 다르다
rep("function forgeWin(){eqSync();dlgOff();return new Promise(res=>{let tab='make',sel=0,note='무쇠: 재료만 가져오면 뭐든 두드려 주지.';", "function forgeWin(who){who=typeof who=='string'?who:'무쇠';eqSync();dlgOff();return new Promise(res=>{let tab='make',sel=0,note=who+': 재료만 가져오면 뭐든 두드려 주지.';")
rep("note=`무쇠: 좋아, 다 됐다!", "note=`${who}: 좋아, 다 됐다!")
rep("note=`무쇠: 쾅, 쾅!", "note=`${who}: 쾅, 쾅!")
rep("강화와 제작은 돌바람 마을의 대장장이 무쇠에게 맡긴다.", "강화와 제작은 돌바람 마을의 무쇠나 모락 마을의 얼음쇠에게 맡긴다.")
# 키가 큰 사물(새 석상)은 위쪽을 눌러도 고를 수 있다
rep("wy-cy>-(n.mon?100:60)})", "wy-cy>-(n.mon?100:n.tall||60)})")
rep("const hy=n=>n.ob?64:", "const hy=n=>n.ob?n.hy||64:")
# 도감: 소개만 있고 애칭이 없는 종
rep("row('소개',`${I.d} · 애칭 ${I.nk}`)", "row('소개',I.d+(I.nk?` · 애칭 ${I.nk}`:''))")
# 도감: 보스로만 나오는 종(boss36)은 목록에서 뺀다
rep("dexIds=()=>Object.keys(SP),", "dexIds=()=>Object.keys(SP).filter(k=>!SP[k].boss36),")
rep("SACRED.includes(sel)?'신수의 시련 (3장)':", "SACRED.includes(sel)?'신수의 시련 (3장)':sel=='aurorabird'?'오로라 언덕의 빛 둥지 (4장)':")
# 길에서 줍기: 눈밭에서는 눈 속에서 줍는다
rep("toast(`풀숲에서 스톤 ${n}개를 주웠다.`)", "toast(`${inC2()&&S.map!='steam'?'눈 속':'풀숲'}에서 스톤 ${n}개를 주웠다.`)")
rep("toast('풀숲에서 알을 주웠다! '+eggAdd(1),3400)", "toast((inC2()&&S.map!='steam'?'눈 속':'풀숲')+'에서 알을 주웠다! '+eggAdd(1),3400)")
# 자동 퀘스트: 대륙을 가려 레벨을 올리고, 닫힌 지역은 지나가지 않는다
rep("v=z&&MAPS[z]&&MAPS[z].need&&S.q<MAPS[z].need?-1:zHigh(z)?6:0;", "v=z&&zshut(MAPS[z])?-1:zHigh(z)?6:0;")
rep("aqOpen=z=>MAPS[z]&&MAPS[z].enc&&!(MAPS[z].need&&S.q<MAPS[z].need)&&", "aqOpen=z=>MAPS[z]&&MAPS[z].enc&&!zshut(MAPS[z])&&")
rep("c=Object.keys(MAPS).filter(z=>aqOpen(z)&&MAPS[z].enc.lv[1]<=lv+mg)", "c=Object.keys(MAPS).filter(z=>aqOpen(z)&&mapC2(z)==inC2()&&MAPS[z].enc.lv[1]<=lv+mg)")
rep("SM={lake:'scale',bridge:'amber',volcano:'ore',port:'shell',dry:'sandglass',high:'frost'};", "SM={lake:'scale',bridge:'amber',volcano:'ore',port:'shell',dry:'sandglass',high:'frost',...(window.V36&&V36.sqMat||{})};")
rep("k=='south'?aqHunt('south',`${q.t} (${a}/${b})`):SM[k]?", "k=='south'||q.kz?aqHunt(q.kz||'south',`${q.t} (${a}/${b})`):SM[k]?")
# 목표 창의 머리글과 「줄거리 자동으로 하기」: 하얀숨 대륙에 있으면 4장
rep("row(S.q<4?'1장 촌장의 부탁':S.ch<8?'2장 대륙의 이상 현상':S.ch<12?'3장 고대 신수의 전설':'이야기 끝',goal());if(S.q<4||S.ch<12)aqBtn(box,null,shut);",
    "row(inC2()?(S.fl.n4>=12?'하얀숨 대륙 이야기 끝':'4장 하얀숨의 온기'):S.q<4?'1장 촌장의 부탁':S.ch<8?'2장 대륙의 이상 현상':S.ch<12?'3장 고대 신수의 전설':'이야기 끝',goal());if(inC2()?!(S.fl.n4>=12):S.q<4||S.ch<12)aqBtn(box,null,shut);if(C2)box.append(mkEl('p',inC2()?'돌바람 대륙의 이야기는 새 석상으로 돌아가서 이어 한다.':'돌바람 마을의 새 석상을 누르면 하얀숨 대륙으로 갈 수 있다. (4장, 권장 Lv10 이상)','note'));")

# ---- 특수템: 고요의 목걸이와 바람 뿔피리 (v36_item.js) ----
# 걸고 있으면 걸어 다닐 때 싸움이 걸리지 않고, 센 지역 앞에서 묻지도 않는다 (자동 이동과 자동 퀘스트 중에는 전처럼 묻는다)
rep("if(M.enc&&t!=4&&(S.safe=(S.safe||0)-1)<=0&&Math.random()<.11){", "if(M.enc&&t!=4&&!calm36()&&(S.safe=(S.safe||0)-1)<=0&&Math.random()<.11){")
rep("zHigh(z)&&!zlock(x,y)&&okT(M,x,y)){", "zHigh(z)&&!(calm36()&&!AUTO.on&&!AQ.on)&&!zlock(x,y)&&okT(M,x,y)){")
rep("$('loc').textContent=MAPS[S.map].n;", "$('loc').textContent=MAPS[S.map].n+calmT();")
rep("$('loc').textContent=M.n;", "$('loc').textContent=M.n+calmT();")
# 가방: 특수 도구(keep)는 맨 앞에 두고 버릴 수 없다. 뿔피리를 쓰면 마을을 고르는 창이 뜬다
rep("if(tab=='bag')return Object.keys(ITEM).map(k=>({k,t:'item',", "if(tab=='bag')return Object.keys(ITEM).filter(k=>!ITEM[k].keep||S.inv[k]>0).map(k=>({k,t:'item',")
rep("L=L.filter(e=>e.c>0||e.k=='herb').sort((a,b)=>", "L=L.filter(e=>e.c>0||e.k=='herb'||ITEM[e.k].keep).sort((a,b)=>(ITEM[b.k].keep|0)-(ITEM[a.k].keep|0)||")
rep("n:ITEM[k].n,c:S.inv[k]||0,d:ITEM[k].d,off:ITEM[k].off}));", "n:ITEM[k].n,c:ITEM[k].keep?null:S.inv[k]||0,d:ITEM[k].d,off:ITEM[k].off}));")
rep("list=bagList(tab);if(!list.some(e=>e.k==sel))sel=list[0]?list[0].k:null;", "list=bagList(tab);if(!list.some(e=>e.k==sel))sel=(list.find(e=>e.t!='item'||!ITEM[e.k].keep)||list[0]||{}).k||null;")
rep("else if(cur.t=='item'){const u=btn('쓰기',", "else if(cur.t=='item'&&ITEM[cur.k].fly){const u=btn('쓰기',async()=>{snd('tap');if(await horn36(cur.k))res();else draw()});u.setAttribute('aria-label',cur.n+' 쓰기');ac.append(u)}\n   else if(cur.t=='item'){const u=btn('쓰기',")
rep("${cur.on?'뺐다':'걸었다'}.`;draw()});", "${cur.on?'뺐다':'걸었다'}.`+(ACC[cur.a].calm?h.acc==cur.a?' 이제 짐승이 덤비지 않는다.':' 이제 다시 짐승이 덤빈다.':'');draw()});")

# ---- 새 구획 ----
MARK = '/* ---------- 시작 ---------- */'
assert s.count(MARK) == 1
MODS = [f for f in ['v36_snow.js', 'v36_pets.js', 'v36_town.js', 'v36_story.js', 'v36_item.js'] if os.path.exists(os.path.join(HERE, f))]
s = s.replace(MARK, '\n\n'.join(open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n') for f in MODS) + '\n\n' + MARK)
open(dst, 'w', encoding='utf8').write(s)
print('apply24_v36 ok', len(s), MODS)
