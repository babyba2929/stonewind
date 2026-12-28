"""2026-12-25 v3.7: 낮과 밤(밤에만 나오는 짐승, 횃불, 밤장수), 주마다 바뀌는 거대 보스, 후반 성장(레벨 60, 강화 +10, 새 지역 「태고의 섬」).
쓰는 법: python3 apply25_v37.py <고치기 전 index.html> <고친 뒤 index.html>   (apply24_v36.py 다음 단계)
- 새 코드는 v37_look.js(새 짐승·보스·사물·바닥의 모습), v37_day.js(낮과 밤), v37_isle.js(태고의 섬), v37_giant.js(거대 보스), v37_grow.js(레벨과 강화), v37_music.js(큰 마을·작은 마을·마을 밖의 음악), 표로 고치는 값은 game/data/v37_data.js
- 지형은 game/data/world3.js (game/src/world3/make_world3.py 가 만든다). 앞의 두 대륙의 칸 배열 아래에 이어 붙으므로 칸, 지역, 저장은 그대로다
- 기존 코드는 "원래 글자 -> 새 글자" 바꾸기로만 고친다. 바꿀 자리를 정확히 n번 찾지 못하면 멈춘다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---- 자료 파일 ----
rep('<script src="data/world2.js"></script>', '<script src="data/world2.js"></script>\n<script src="data/world3.js"></script>')
rep('<script src="data/v36_data.js"></script>', '<script src="data/v36_data.js"></script>\n<script src="data/v37_data.js"></script>')

# ---- 대륙 엔진: 세 번째 땅(태고의 섬, y 가 C3Y 이상) ----
rep("C2Y=C2?C2.y0:1e9,isC2=y=>y>=C2Y,", "C2Y=C2?C2.y0:1e9,C3=WD&&WD.c3||null,C3Y=C3?C3.y0:1e9,isC3=y=>y>=C3Y,isC2=y=>y>=C2Y&&y<C3Y,")
rep("im:'world2',sea:'#2a6aa8',n:'하얀숨 대륙'},LC=y=>isC2(y)?LCB:LCA;", "im:'world2',sea:'#2a6aa8',n:'하얀숨 대륙'},LCC=C3&&{K:C3.K,ox:C3.ox,oy:C3.oy,px:(C3.ox-C3.oy)*32,py:(C3.ox+C3.oy)*16,pic:C3.pic,im:'world3',sea:'#216ca3',n:'태고의 섬'},LC=y=>isC3(y)?LCC:isC2(y)?LCB:LCA;")
rep("return M.land?(k==S.map?S.y:M.c2?C2Y:0)", "return M.land?(k==S.map?S.y:M.c3?C3Y:M.c2?C2Y:0)")
rep("inC2=()=>!!C2&&isC2(contY()),", "inC2=()=>!!C2&&isC2(contY()),inC3=()=>!!C3&&isC3(contY()),contOf=y=>isC3(y)?3:isC2(y)?2:1,")
rep("same=n=>isC2(n.y)==isC2(S.y)", "same=n=>contOf(n.y)==contOf(S.y)", 2)
rep("same=n=>isC2(n.y)==isC2(MCY)", "same=n=>contOf(n.y)==contOf(MCY)")
rep("if(isC2(py)==isC2(MCY)){const[X,Y]", "if(contOf(py)==contOf(MCY)){const[X,Y]")
rep("w=(MCY=tab=='world2'?C2Y:0,tab=='world2'&&!IM.world2&&loadW2().then(()=>{if(IM.world2&&tab=='world2'&&!$('win').hidden)draw()}),winOpen(",
    "w=(MCY=tab=='world2'?C2Y:tab=='world3'?C3Y:0,(tab=='world2'||tab=='world3')&&!IM[tab]&&loadWn(tab).then(()=>{if(IM[tab]&&!$('win').hidden&&(tab=='world2'||tab=='world3'))draw()}),winOpen(")
rep("['world','돌바람'],['world2','하얀숨']]", "['world','돌바람'],['world2','하얀숨'],...(C3?[['world3','태고']]:[])]")
rep("mapC2(k)==(tab=='area'?inC2():tab=='world2')", "contOf(mapY(k))==(tab=='area'?contOf(contY()):tab=='world2'?2:tab=='world3'?3:1)")
# 굴: 땅속 깊은 굴
rep(" (WD.crit||[]).forEach((p,i)=>LCRIT.push(",
    " // 태고의 섬의 땅속 깊은 굴\n"
    " if(D.abyss_d&&(o=door('abyss_d','abyss',1,8)))MAPS.abyss={n:'땅속 깊은 굴',m:gen(32,17,83,{grass:0,water:.05,wall:.08,path:[[0,8],[7,8],[7,13],[15,13],[15,4],[23,4],[23,11],[29,11]]}),...CV,npcs:[],gr:'#4a3a3c',gr2:'#5a4644',pc:'#7a5a4a',tx:['volcanic','stone','cpath','lava'],vig:'30,6,0',c3:1,exits:[{x:0,y:8,to:'starfall',tx:o[0],ty:o[1]}],enc:E([['magmahorn',3]],[47,53],[2,4],['front','mixed','back'])};\n"
    " (WD.crit||[]).forEach((p,i)=>LCRIT.push(")
rep("function landHeal(){if(inC2())return landNear(...WD.starts[0]);", "function landHeal(){if(inC3())return landNear(...C3.start);if(inC2())return landNear(...WD.starts[0]);")
rep("inC2()?'정신을 차려 보니 모락 마을의 따뜻한 온천가였다. 스톤을 조금 잃어버렸다.':", "inC3()?'정신을 차려 보니 태고의 섬 선착장의 천막이었다. 스톤을 조금 잃어버렸다.':inC2()?'정신을 차려 보니 모락 마을의 따뜻한 온천가였다. 스톤을 조금 잃어버렸다.':")
rep("{const c2=inC2(),p=LAND?landHeal():[4,10];S.map=c2?'morak':'village';", "{const c2=inC2(),c3=inC3(),p=LAND?landHeal():[4,10];S.map=c3?'isle':c2?'morak':'village';")
rep("mapC2(k)==inC2()&&MAPS[k].enc.lv[0]<=S.hero.lv+1", "contOf(mapY(k))==contOf(contY())&&MAPS[k].enc.lv[0]<=S.hero.lv+1")
# 마을 이동
rep("async function flyTo(k,why){const F=T36.fly[k];if(!F)return false;const far=isC2(F.to[1])!=inC2(),", "async function flyTo(k,why){const F=T36.fly[k];if(!F)return false;const far=contOf(F.to[1])!=contOf(contY()),")
rep("if(isC2(F.to[1]))await Promise.race([loadW2(),sleep(1500)]);", "if(contOf(F.to[1])>1)await Promise.race([loadWn('world'+contOf(F.to[1])),sleep(1500)]);")
rep("if(isC2(S.y))S.seen.morak=1;save();hud();", "if(isC2(S.y))S.seen.morak=1;if(isC3(S.y))S.seen.isle=1;save();hud();")
rep("new0=k=='morak'&&S.fl.n4==null;", "new0=k=='morak'&&S.fl.n4==null||k=='isle'&&!(S.seen&&S.seen.isle);")
rep("' · 새로운 대륙!'", "(k=='isle'?' · 새로운 섬!':' · 새로운 대륙!')")
rep("{const b0=boot;boot=function(){const r=b0();if(inC2())loadW2();return r}}", "{const b0=boot;boot=function(){const r=b0();if(inC2()||inC3())loadWn('world'+contOf(contY()));return r}}")
rep("const flyHere=()=>{const k=S.map=='village'||S.map=='port'||S.map=='morak'?", "const flyHere=()=>{const k=S.map=='village'||S.map=='port'||S.map=='morak'||S.map=='isle'?")
rep("return{village:'start',port:'port',morak:'morak'}[k]||null}", "return{village:'start',port:'port',morak:'morak',isle:'isle'}[k]||null}")
rep("(돌바람 마을, 해안 마을, 모락 마을)", "(돌바람 마을, 해안 마을, 모락 마을, 태고의 섬 선착장)")
rep("A(c,isC2(n.y)?'o_statue_snow':'o_statue',x,y,1.3)", "A(c,isC2(n.y)?'o_statue_snow':isC3(n.y)?'o_statue_moss':'o_statue',x,y,1.3)")
# 자동 퀘스트: 어느 땅에 있든 석상으로 가서 건너간다
rep("const want=map&&!MAPS[map].land?mapC2(map):isC2(y),cur=inC2();if(want==cur)return a0(map,x,y,npc);const f=W34.npc[cur?'fly_morak':'fly_start'];if(!f)return false;AQ.fly=want?'morak':'start';",
    "const want=contOf(map&&!MAPS[map].land?mapY(map):y),cur=contOf(contY());if(want==cur)return a0(map,x,y,npc);const f=W34.npc[['','fly_start','fly_morak','fly_isle'][cur]];if(!f)return false;AQ.fly=['','start','morak','isle'][want];")

# ---- 그림: 빛깔을 바꾼 칸에 테두리 빛깔, 점, 두 배로 키우기 ----
rep("if(l<.075)q=[20,26,52];", "if(l<.075)q=P.ol||[20,26,52];")
# sh: 바탕 그림의 그림자가 오른쪽 끝에서 네모나게 잘린 것을 옅게 풀어 준다
rep("d[k]=v>>16;d[k+1]=v>>8&255;d[k+2]=v&255}\n x.putImageData(I,0,0);return c}",
    "d[k]=v>>16;d[k+1]=v>>8&255;d[k+2]=v&255;if(P.dot){const p=k>>2,q=P.dot(lh(p%w,p/w|0,77),(Math.max(r,g0,b)+Math.min(r,g0,b))/510);if(q){d[k]=q[0];d[k+1]=q[1];d[k+2]=q[2]}}}\n if(P.sh)for(let k=3;k<d.length;k+=4)if(d[k]&&d[k]<200)d[k]=d[k]*cl01((w-1-(k>>2)%w)/(w*P.sh));\n x.putImageData(I,0,0);let o=c;for(let n=P.up|0;n>0;n--)o=up2(o);return o}")
rep("const n=[X,0,...a.slice(2,7),'d36_'+id];L.push([a,n]);AT[`m_${id}_${d}`]=n;X+=a[2]+2;H0=Math.max(H0,a[3])}", "const U=1<<(P.up|0),n=[X,0,...a.slice(2,7).map(v=>v*U),'d36_'+id];L.push([a,n]);AT[`m_${id}_${d}`]=n;X+=a[2]*U+2;H0=Math.max(H0,a[3]*U)}")
rep("c.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f[2],f[3],-f[4],-f[5],f[2],f[3]);c.restore()}", "c.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f.cv?f.cv.width:f[2],f.cv?f.cv.height:f[3],-f[4],-f[5],f[2],f[3]);c.restore()}")
rep("function A(c,n,x,y,k,flip){const cq=n[0]=='o'&&(CUST[n]||der36(n));", "function A(c,n,x,y,k,flip){const cq=n[0]=='o'&&(CUST[n]||der36(n)||der37(n));")
# 큰 짐승(거대 보스)의 이름은 머리 위에 적고, 위쪽을 눌러도 고를 수 있다
rep("label(g,n.n,cx,cy-(n.mon?96:n.ride?84:", "label(g,n.n,cx,cy-(n.mon?n.lh||96:n.ride?84:")
rep("wy-cy>-(n.mon?100:n.tall||60)})", "wy-cy>-(n.tall||(n.mon?100:60))})")
rep("const hy=n=>n.ob?n.hy||64:n.mon?112:", "const hy=n=>n.ob?n.hy||64:n.mon?(n.lh?n.lh+16:112):")

# ---- 낮과 밤 (v37_day.js) ----
rep("L.sort((a,b)=>a.d-b.d).forEach(o=>o.f());", "mapNight37(tm,()=>L.sort((a,b)=>a.d-b.d).forEach(o=>o.f()));")
rep(" const up=f=>f.hp>0||(!f.cap&&tm-bx(f).dt<900),us=[", " batNight37(tm);if(B.opt&&B.opt.giant)giantBg(tm);const up=f=>f.hp>0||(!f.cap&&tm-bx(f).dt<900),us=[")
rep("$('loc').textContent=MAPS[S.map].n+calmT();", "locSet(MAPS[S.map]);")
rep("$('loc').textContent=M.n+calmT();", "locSet(M);")
rep("const want=B?(B.boss?'boss':'battle'):(MAPS[S.map].bgm||S.map);", "const want=B?(B.opt&&B.opt.bgm&&BGM[B.opt.bgm]?B.opt.bgm:B.boss?'boss':'battle'):bgm37(MAPS[S.map].bgm||S.map);")
rep("const spZones=id=>Object.keys(MAPS)", "const spZones=id=>[...spZ0(id),...nightZ37(id)],spZ0=id=>Object.keys(MAPS)")
rep("await talk(['푹 쉬었다. 나루와 동료들이 모두 기운을 되찾았다! (쓰러진 동료도 일어났다)']);save();hud()}", "await talk(['푹 쉬었다. 나루와 동료들이 모두 기운을 되찾았다! (쓰러진 동료도 일어났다)']);save();hud();await sleep37()}")
rep("await talk(['파도 소리를 들으며 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud()}", "await talk(['파도 소리를 들으며 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud();await sleep37()}")
rep("await talk(['장작불 곁에서 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud()}", "await talk(['장작불 곁에서 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud();await sleep37()}")
rep("bed:async()=>{await talk(['푹신한 짚 침대다. 잠깐 눈을 붙인다…']);healAll();snd('heal');save();hud();await talk(['나루와 동료들이 모두 기운을 되찾았다!'])},", "bed:async()=>{await talk(['푹신한 짚 침대다. 잠깐 눈을 붙인다…']);healAll();snd('heal');save();hud();await talk(['나루와 동료들이 모두 기운을 되찾았다!']);await sleep37()},")

# ---- 거대 보스 (v37_giant.js) ----
# 큰 짐승은 3×3 칸을 차지한다 (n.big: 가운데에서 몇 칸까지)
rep("const npcAt=(M,x,y)=>M.npcs.find(n=>n.x==x&&n.y==y&&!(n.hide&&n.hide()));", "const npcAt=(M,x,y)=>M.npcs.find(n=>(n.big?Math.max(Math.abs(n.x-x),Math.abs(n.y-y))<=n.big:n.x==x&&n.y==y)&&!(n.hide&&n.hide()));")
rep("d=adj?(Math.max(Math.abs(x-tx),Math.abs(y-ty))==1?0:99)", "d=adj?(Math.max(Math.abs(x-tx),Math.abs(y-ty))==+adj?0:99)")
rep("function goTo(tx,ty,npc){const r=route(tx,ty,!!npc);", "function goTo(tx,ty,npc){const r=route(tx,ty,npc?1+(npc.big|0):0);")
rep("if(n&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1)talkTo(n)}", "if(n&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1+(n.big|0))talkTo(n)}")
rep("if(d<bd&&route(n.x,n.y,true)){bd=d;bn=n}}", "if(d<bd&&route(n.x,n.y,1+(n.big|0))){bd=d;bn=n}}")
rep("for(const n of M.npcs)if(!(n.hide&&n.hide()))bad.add(K(n.x,n.y));for(const e of M.exits)", "for(const n of M.npcs)if(!(n.hide&&n.hide())){const r=n.big|0;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)bad.add(K(n.x+a,n.y+b))}for(const e of M.exits)")
rep("if(adj?Math.max(Math.abs(x-tx),Math.abs(y-ty))==1:k==g){end=k;break}", "if(adj?Math.max(Math.abs(x-tx),Math.abs(y-ty))==+adj:k==g){end=k;break}")
rep("function aqWalk(M,x,y,npc){const r=aqPath(M,x,y,!!npc);", "function aqWalk(M,x,y,npc){const r=aqPath(M,x,y,npc?1+(npc.big|0):0);")
rep("&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1,s=[AQ.job", "&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1+(n.big|0),s=[AQ.job")
rep("if(AQ.on&&n&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1){dest=null;return aqTalk(n)}", "if(AQ.on&&n&&Math.max(Math.abs(n.x-S.x),Math.abs(n.y-S.y))==1+(n.big|0)){dest=null;return aqTalk(n)}")
# 거인의 이름과 HP 는 머리 위 대신 화면 위에 크게 적는다 (giantTop). 지도에서 거인 가까이 가면 화면이 조금 위를 본다
rep("if(B.boss&&foe&&!B.tg)label(g,", "if(B.boss&&foe&&!B.tg&&!(B.opt&&B.opt.giant))label(g,")
rep("cx0=VW/2-px,cy0=VH/2+20-py,", "cx0=VW/2-(HP37.x=px),cy0=VH/2+20-(HP37.y=py)+camUp37(),")
# 진형의 크기를 셀 때 키가 큰 거인(opt.tall)의 머리까지 넣는다. 끝까지 이어지는 상태에는 남은 차례를 적지 않는다
rep("hw=26+z*16,h=z*64+26;", "hw=26+z*16,h=z*64*(B.boss&&B.opt&&B.opt.tall&&B.foes.includes(u)?B.opt.tall:1)+26;")
rep("(k=='stun'?'':f[k])", "(k=='stun'||f[k]>20?'':f[k])")
# 물러날 수 있는 보스 싸움 (opt.flee)
rep("if(ha.t=='run'){if(boss)await msg(", "if(ha.t=='run'){if(boss&&opt.flee){await msg('뒤로 물러났다.',700);return end('run')}else if(boss)await msg(")
# 몇 차례마다 회복하는 보스의 글에 기술 이름 대신 숫자가 나오던 것
rep("return msg(`${nm(u)}의 ${s.n}! HP가 ${v} 회복되었다.`,850)}\n if(s.kind=='all')", "return msg(`${nm(u)}의 ${s.nm||(typeof s.n=='string'?s.n:'숨 고르기')}! HP가 ${v} 회복되었다.`,850)}\n if(s.kind=='all')")
# 이벤트 창의 바로 가기
rep("for(const G of STG){evPic(box,G.pic);", "giantRow(line,()=>shut({k:'giant37'}));for(const G of STG){evPic(box,G.pic);")
rep("const G=await eventWin();if(G)await evStage(G)", "const G=await eventWin();if(G)await(G.k=='giant37'?giantGo():evStage(G))")

# ---- 후반 성장 (v37_grow.js) ----
rep("LVMAX=50;", "LVMAX=window.V37&&window.V37.lvmax||50;")
rep("ENHMAX=5,GT=", "ENHMAX=window.V37&&window.V37.enh&&window.V37.enh.max||5,GT=")
rep("wepV=k=>(WEP[k]||WEP.club).v+enhN('w_'+k)*2,armV=k=>(ARM[k]||ARM.none).v+enhN('a_'+k)*2;", "enhUp=e=>Math.min(e,5)*2+Math.max(0,e-5)*(window.V37&&window.V37.enh?window.V37.enh.up:2),wepV=k=>(WEP[k]||WEP.club).v+enhUp(enhN('w_'+k)),armV=k=>(ARM[k]||ARM.none).v+enhUp(enhN('a_'+k));")
rep("cost=(t,k,p)=>{const e=enhN(p+k);return{sh:120*(e+1)*gGr(t,k),ore:e+1,e}};\n const draw=()=>{const mk=tab=='make'", "cost=(t,k,p)=>{const e=enhN(p+k),X=V37.enh||{};return e<5?{sh:120*(e+1)*gGr(t,k),ore:e+1,e,star:0}:{sh:(X.sh||240)*(e+1)*gGr(t,k),ore:e+1+(X.ore||0),e,star:(X.star||[])[e-5]||1}};\n const draw=()=>{const mk=tab=='make'")
rep("' · 강화하면 2씩 오른다 (최대 +'+ENHMAX+')',q.e>=ENHMAX?'더 강화할 수 없다':`스톤 ${q.sh} · 단단한 광석 ${matN('ore')}/${q.ore}`,'단단한 광석은 붉은 산과 굴의 바위에서 캔다.']",
    "(q.e>=ENHMAX?'':` · 강화하면 ${enhUp(q.e+1)-enhUp(q.e)} 오른다 (최대 +${ENHMAX})`),q.e>=ENHMAX?'끝까지 강화했다. 더 강화할 수 없다.':`스톤 ${q.sh.toLocaleString('en-US')} · 단단한 광석 ${matN('ore')}/${q.ore}${q.star?` · 별쇠돌 ${matN('starstone')}/${q.star}`:''}`,q.e>=ENHMAX?'':q.star?'별쇠돌은 태고의 섬(별똥별 분지, 별똥돌)과 거대 보스에게서 얻는다.':'단단한 광석은 붉은 산과 굴의 바위에서 캔다.'].filter(Boolean)")
rep("S.mat.ore=matN('ore')-q.ore;S.enh[p+k]=q.e+1;snd('level');note=", "S.mat.ore=matN('ore')-q.ore;if(q.star)S.mat.starstone=matN('starstone')-q.star;S.enh[p+k]=q.e+1;snd('level');note=")
rep("q.e>=ENHMAX||S.sh<q.sh||matN('ore')<q.ore]]:[]", "q.e>=ENHMAX||S.sh<q.sh||matN('ore')<q.ore||matN('starstone')<q.star]]:[]")
rep("const lv=arr(z.level,2,1,40),", "const lv=arr(z.level,2,1,99),")
# 조사: 숫자로 끝나는 말 (레벨이 50으로, +10이). ㄹ 받침 뒤에는 "로"
rep("const j=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28>0)?a:b};",
    "const j=(w,a,b)=>{const c=w.charCodeAt(w.length-1),f=c>=0xAC00&&c<=0xD7A3?(c-0xAC00)%28:{48:21,49:8,51:16,54:1,55:8,56:8}[c]|0;return f>0&&!(f==8&&a=='으로')?a:b};")
rep("note=`${who}: 쾅, 쾅! …됐다. ${gName(t,k)}${j(GT[t][k].n,'이','가')} 되었다.`", "note=`${who}: 쾅, 쾅! …됐다. ${gName(t,k)}${j(gName(t,k),'이','가')} 되었다.`")
# 대륙마다 따로 세기: 상자와 숨은 곳(c3), 필드 보스
rep("obN=(k,c2=0)=>W34.ob.filter(n=>n.ob==k&&!!n.c2==!!c2)", "obN=(k,c2=0)=>W34.ob.filter(n=>n.ob==k&&(n.c3?2:n.c2?1:0)==c2)")

rep("Object.keys(PET36).filter(k=>SP[k]&&!SP[k].boss36&&S.dex[k]).length,8]", "Object.keys(PET36).filter(k=>SP[k]&&!SP[k].boss36&&!NEW37.has(k)&&S.dex[k]).length,8]")

# 자동 레벨 올리기는 지금 있는 대륙에서만
rep("aqOpen(z)&&mapC2(z)==inC2()&&MAPS[z].enc.lv[1]<=lv+mg)", "aqOpen(z)&&contOf(mapY(z))==contOf(contY())&&MAPS[z].enc.lv[1]<=lv+mg)")
rep("aqOpen(k)&&!mapC2(k)&&MAPS[k].enc.lv[1]<=lv+1)", "aqOpen(k)&&contOf(mapY(k))==1&&MAPS[k].enc.lv[1]<=lv+1)")

rep("...(S.fl.n4>=1?['snow','pine','icelake','steam','glacier','aurora']:[])]", "...(S.fl.n4>=1?['snow','pine','icelake','steam','glacier','aurora']:[]),...(S.seen&&S.seen.isle?['primal','starfall']:[])]")

# 가방의 「장비」 탭: 가진 무기와 옷을 모두 보여 주고 여기서 바로 바꿔 든다 (전에는 지금 든 것만 보였다. 목록은 v37_grow.js)
rb = "if(cur.t=='acc'){const b=btn(cur.on?'빼기':'걸기',()=>{"
rep("else " + rb, "else if(cur.g&&!cur.on){const t=cur.t,b=btn(t=='wep'?'들기':'입기',()=>{if(!gearOn(t,cur.g))return;snd('buy');sel=t;note=`${cur.n}${j(cur.n,'을','를')} ${t=='wep'?'들었다':'입었다'}.`;save();draw()},h.lv<gLv(t,cur.g));b.setAttribute('aria-label',cur.n+(t=='wep'?' 들기':' 입기'));ac.append(b)}\n   else " + rb)
rep("' 이제 다시 짐승이 덤빈다.':'');draw()});b.setAttribute('aria-label',cur.n+(cur.on?' 빼기':' 걸기'))", "' 이제 다시 짐승이 덤빈다.':'');draw()},!cur.on&&!!ACC[cur.a].need&&h.lv<ACC[cur.a].lv);b.setAttribute('aria-label',cur.n+(cur.on?' 빼기':' 걸기'))")
rep("for(const e of list){const b=slot(e);b.onclick=()=>{sel=e.k;", "for(const e of list){const b=slot(e);if(tab=='equip'&&e.on){b.classList.add('eqd');b.append(mkEl('em','★'))}b.onclick=()=>{sel=e.k;")

# ---- 음악 (v37_music.js) ----
rep("bgm37(MAPS[S.map].bgm||S.map);if(want!=bgmNow)", "bgm37(MAPS[S.map].bgm||S.map);trkTick(want);if(want!=bgmNow)")
rep("while(bgmT<AC.currentTime+.3){if(SO.m){const i=bgmI,", "while(bgmT<AC.currentTime+.3){if(SO.m&&!trkHush()){const i=bgmI,")

# ---- 새 구획 ----
MARK = '/* ---------- 시작 ---------- */'
assert s.count(MARK) == 1
MODS = [f for f in ['v37_look.js', 'v37_day.js', 'v37_isle.js', 'v37_giant.js', 'v37_grow.js', 'v37_music.js'] if os.path.exists(os.path.join(HERE, f))]
s = s.replace(MARK, '\n\n'.join(open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n') for f in MODS) + '\n\n' + MARK)
open(dst, 'w', encoding='utf8').write(s)
print('apply25_v37 ok', len(s), MODS)
