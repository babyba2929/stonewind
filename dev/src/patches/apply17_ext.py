"""2026-12-24 외부 그래픽 폴더(game/ext/) 읽기.
쓰는 법: python3 apply17_ext.py <고치기 전 index.html> <고친 뒤 index.html>   (apply16_grow.py 다음 단계)
새 코드는 res_ext.js (읽기 편한 형태)에 있고, 여기서는 그것을 넣고 기존 코드의 이음매만 바꾼다.
고치는 곳은 리소스/그림/인터페이스 그림 코드, 리소스 관리 창, start() 뿐이다. boot, fresh, MAPS, 그리기, 이동, 전투, 지도 창은 건드리지 않는다.

소유자의 결정: 게임 기능은 여기서 만들고, 최종 그래픽은 다른 도구(GPT)가 만들어 프로젝트 폴더(game/ext/)에 직접 넣는다.
1. 시작할 때 ext/resource-pack.json 을 읽어 resources, ui, textures 를 "외부 기본 그림"으로 쓴다.
   층의 순서: 이 브라우저에 올린 그림(IndexedDB) > ext 폴더 > 구워 넣은 기본 그림(art.default.js, ui.default.js) > atlas.
2. ext 그림은 저장소와 백업 ZIP 에 넣지 않는다 (기록에 def:1, ext:1). "기본 그림으로 되돌리기"는 ext 그림으로 돌아간다.
3. 바닥 질감: 같은 이름은 바꾸고 새 이름(pave 등)은 IM 에 더한다. 바뀌면 TEXV 가 오르고 구운 바닥(M.bk, M.bp)을 다시 만든다.
4. 리소스 관리 창에 외부 그림의 수를 한 줄로 적는다.
5. 함께 고친 것: 가져오기의 가장 작은 그림 크기를 48픽셀에서 24픽셀로 낮췄다 (풀포기처럼 작은 물체의 그림이 44픽셀이라 걸렸다).
   ext 의 건물과 자연물은 몸 높이 360픽셀까지 원래 해상도로 둔다 (가져오기와 사람, 짐승은 예전대로 180픽셀)."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
ext = open(os.path.join(HERE, 'res_ext.js'), encoding='utf8').read().rstrip('\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---------- 새 코드 넣기: 리소스 패키지 구획 뒤, 진행 백업 구획 앞 (packItem, uiPackRead, artUnpack 이 정해진 뒤. IM 이 정해지는 그리기 구획보다 앞) ----------
rep("\n/* ---------- 진행 백업과 복구 (글자 코드) ----------", "\n" + ext + "\n\n/* ---------- 진행 백업과 복구 (글자 코드) ----------")

# ---------- 그림 기록 (CUST) ----------
# 저장하면 올린 그림이 된다: ext 표시도 함께 뗀다
rep("async function artSave(id,q){delete q.def;", "async function artSave(id,q){delete q.def;delete q.ext;")
# 되돌리기(artDefault(키)): ext 그림이 있으면 그것이 먼저다. 없으면 예전대로 구워 넣은 기본 그림
rep("async function artDefault(only){const I=window.ART_DEFAULT&&window.ART_DEFAULT.items;if(!I)return 0;let n=0;",
    "async function artDefault(only){if(only&&extPut(only))return 1;const I=window.ART_DEFAULT&&window.ART_DEFAULT.items;if(!I)return 0;let n=0;")

# ---------- 가져오기 검사 (packItem, cutSheet): ext 도 같은 길을 쓴다 ----------
# 작은 물체(풀포기 64×44 등)도 읽게 가장 작은 크기를 낮춘다
rep("if(im.width<48||im.height<48)throw artErr('그림이 너무 작다. 가로세로 48픽셀은 넘어야 한다.');",
    "if(im.width<24||im.height<24)throw artErr('그림이 너무 작다. 가로세로 24픽셀은 넘어야 한다.');")
# mode "add" 가 더할 바탕 그림을 밖에서 줄 수 있게 한다 (ext 는 올린 그림이 아니라 아래층 위에 더한다). 주지 않으면 예전대로 CUST
rep("async function packItem(r,files,ver=1){", "async function packItem(r,files,ver=1,CU=CUST,OC=180){")
rep("cur0=add?CUST[key]:null,", "cur0=add?CU[key]:null,")
# 건물과 자연물의 몸 높이 상한(OC)을 밖에서 줄 수 있게 한다. 주지 않으면 예전대로 180픽셀이라 가져오기의 결과는 그대로다.
# ext 는 360을 준다: 돌집처럼 큰 그림(몸 높이 268픽셀)을 줄였다가 화면에서 다시 늘리면 흐려지기 때문이다. 화면 크기는 상한과 상관없이 같다
rep("async function cutSheet(file,lay,norm,plain){", "async function cutSheet(file,lay,norm,plain,cap=180){")
rep("T=Math.min(180,N0),r=T/N0", "T=Math.min(cap,N0),r=T/N0")
rep("&&act=='ride'))}catch(e)", "&&act=='ride'),tp=='o'?OC:180)}catch(e)")
# 동작 덧붙이기를 함수로 꺼내 가져오기와 ext 가 함께 쓴다 (하는 일은 그대로)
rep("""  if(it.add){const cur=CUST[it.key];if(cur){const acts=new Set(q.act.filter((a,i)=>q.fr[i])),k0=artCopy(cur);k0.fr=k0.fr.map((f,i)=>f&&acts.has(k0.act[i])?null:f);const m=artTrim(artJoin(k0,q));m.fps={...cur.fps,...q.fps};if(q.rd)m.rd=q.rd;q=m}
   else if(it.add==2){const a=AT[it.key+'_sit_sw'],b=AT[it.key+'_stand_sw'];q.part=a&&b?(a[3]/a[6])/(b[5]/b[6]):.92}else continue;CUST[it.key]=q;await artSave(it.key,q);n++;continue}
""", """  if(it.add){q=packAdd(it,q,CUST[it.key]);if(!q)continue;CUST[it.key]=q;await artSave(it.key,q);n++;continue}
""")
rep("async function packApply(items){let n=0;",
    """function packAdd(it,q,cur){if(cur){const acts=new Set(q.act.filter((a,i)=>q.fr[i])),k0=artCopy(cur);k0.fr=k0.fr.map((f,i)=>f&&acts.has(k0.act[i])?null:f);const m=artTrim(artJoin(k0,q));m.fps={...cur.fps,...q.fps};if(q.rd)m.rd=q.rd;return m}
 if(it.add==2){const a=AT[it.key+'_sit_sw'],b=AT[it.key+'_stand_sw'];q.part=a&&b?(a[3]/a[6])/(b[5]/b[6]):.92;return q}return null}
async function packApply(items){let n=0;""")

# ---------- 인터페이스 그림 (UISK): 올린 그림 > ext > 기본 그림 ----------
rep("""async function uiLoad(){const D=window.UI_DEFAULT,jobs=[],N={};let U=null;
 try{U=await artTx('readonly',s=>s.get(UIKEY))}catch(e){}if(!U)try{U=JSON.parse(localStorage.getItem(LK+UIKEY))}catch(e){}UIU=U&&U.ui&&U.items?U:null;
 for(const id in UIT){const u=UIU&&UIU.items[id],d=D&&D.items&&D.items[id];if(!u&&!d)continue;
  jobs.push((async()=>{let q=u?await uiItem(id,u,2,true,0):null;if(!q&&d)q=await uiItem(id,d,D.density,D.pixelated,1);if(q)N[id]=q})())}
 await Promise.all(jobs);for(const k in UISK)delete UISK[k];Object.assign(UISK,N);uiCss();uiFresh()}
""", """let UILG=0; // 겹쳐 불렸을 때는 나중에 시작한 것만 화면에 입힌다
async function uiLoad(){const D=window.UI_DEFAULT,jobs=[],N={},gen=++UILG;let U=null;
 try{U=await artTx('readonly',s=>s.get(UIKEY))}catch(e){}if(!U)try{U=JSON.parse(localStorage.getItem(LK+UIKEY))}catch(e){}UIU=U&&U.ui&&U.items?U:null;
 for(const id in UIT){const u=UIU&&UIU.items[id],x=EXT.ui[id],d=D&&D.items&&D.items[id];if(!u&&!x&&!d)continue;
  jobs.push((async()=>{let q=u?await uiItem(id,u,2,true,0):null;if(!q&&x){q=await uiItem(id,x,2,true,1);if(q)q.ext=1}if(!q&&d)q=await uiItem(id,d,D.density,D.pixelated,1);if(q)N[id]=q})())}
 await Promise.all(jobs);if(gen!=UILG)return;for(const k in UISK)delete UISK[k];Object.assign(UISK,N);uiCss();uiFresh()}
""")
# 수 세기: [기본(ext 포함), 올린 것, 그 가운데 ext]
rep("const uiCount=()=>{let a=0,b=0;for(const k in UISK)UISK[k].def?a++:b++;return[a,b]};",
    "const uiCount=()=>{let a=0,b=0,x=0;for(const k in UISK){UISK[k].def?a++:b++;if(UISK[k].ext)x++}return[a,b,x]};")

# ---------- 리소스 관리 창 ----------
rep("const[a,u]=uiCount();p.textContent=`지금 쓰는 인터페이스 그림: 게임 기본 ${a}개, 이 브라우저에 올린 것 ${u}개.",
    "const[a,u,x]=uiCount();p.textContent=`지금 쓰는 인터페이스 그림: 게임 기본 ${a-x}개${x?`, 외부 폴더(ext) ${x}개`:''}, 이 브라우저에 올린 것 ${u}개.")
rep("rs.disabled=!u};", "rs.disabled=!u;extSayUp()};")
rep("opt(g,k,resName(k)+(CUST[k]?' (바꾼 그림)':''))", "opt(g,k,resName(k)+(CUST[k]?(CUST[k].ext?' (외부 폴더 그림)':' (바꾼 그림)'):''))")
rep("const names=()=>{sel.textContent='';", "const names=()=>{extSayUp();sel.textContent='';")
rep("tell(q?(CUST[k]?.def?'게임에 든 기본 패키지 그림을 쓰고 있다.",
    "tell(q?(CUST[k]?.ext?'외부 그래픽 폴더(ext)의 그림을 쓰고 있다. 고쳐서 저장하면 이 브라우저에서는 고친 그림을 쓰고, 되돌리면 다시 이 그림이 된다.':CUST[k]?.def?'게임에 든 기본 패키지 그림을 쓰고 있다.")
# 외부 그림의 수 한 줄 (인터페이스 칸 아래)
rep("w.append(acts,uiBox(E,tell),bk,", "const xs=E('p',extSay(),'note');xs.id='extsay';w.append(acts,uiBox(E,tell),xs,bk,")

# ---------- 시작 ----------
# resource-pack.json 과 그림 파일은 맨 먼저 받기 시작한다 (기본 그림판을 읽는 동안 함께 받는다)
rep("log('그림을 불러오는 중…');", "log('그림을 불러오는 중…');extGo();")
# 올린 그림을 먼저 읽고, 그 뒤 ext 와 구워 넣은 기본 그림을 함께 넣는다. 인터페이스와 바닥 질감도 같은 묶음(4초 제한) 안에서 읽는다.
# 제한 시간을 넘겨 늦게 끝나도 그때 화면에 반영된다 (extFresh, uiFresh, TEXV)
rep("Promise.all([artLoad().then(()=>artDefault()),uiLoad()])",
    "Promise.all([artLoad().then(()=>Promise.all([artDefault(),extArt()])),uiLoad().then(extUi),extTex()])")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
