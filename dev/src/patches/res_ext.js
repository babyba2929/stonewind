/* ---------- 외부 그래픽 폴더 (game/ext/) ----------
 최종 그래픽은 다른 도구(GPT)가 game/ext/ 폴더에 직접 넣는다. 게임은 시작할 때 ext/resource-pack.json 을 읽고, 거기 적힌 그림 파일을 받아
 리소스 패키지(ZIP) 가져오기와 같은 검사와 나누기(packItem, uiPackRead)를 거쳐 "외부 기본 그림"으로 쓴다. 게임 코드를 고치지 않고 그림만 바뀐다.
 층의 순서: 이 브라우저에 올린 그림(IndexedDB) > ext 폴더 > 구워 넣은 기본 그림(art.default.js, ui.default.js) > atlas.
 ext 그림은 IndexedDB, localStorage, 백업 ZIP 어디에도 넣지 않는다. 기록에는 def:1 과 ext:1 을 함께 표시해 def 기록의 동작(되돌리면 이 그림)을 그대로 따른다.
 resource-pack.json 이 없거나(404) 읽을 수 없는 곳(file://)이면 아무 일도 하지 않는다. 틀린 항목은 console.warn 한 줄을 남기고 그 항목만 건너뛴다.
 ext 는 그림만 다룬다: 게임에 없는 종, 인물, 건물은 건너뛴다(게임에 등록되면 그때부터 적용된다). 규격: docs/돌바람부족_외부그래픽_연동명세서.md */
// EXTOC: 건물과 자연물의 몸 높이 상한(픽셀). 이보다 큰 그림만 줄인다 (가져오기는 180). 화면 크기는 이 값과 상관없이 같다
const EXTD='ext/',EXTF='resource-pack.json',EXTMAX=400,EXTOC=360;
// st: 0 아직 안 읽음, 1 읽는 중, 2 읽음, -1 없음. items: 리소스 키 → 그림 기록(CUST 와 같은 꼴), ui: UI id → 기록, tex: 질감 이름 → 파일 경로, skip: 건너뛴 항목 수
const EXT={st:0,p:null,name:'',items:{},ui:{},tex:{},skip:0};
// 바닥 질감 그림이 시작 뒤에 바뀔 때마다 1씩 는다. 질감으로 만들어 둔 것(구운 바닥 등)은 이 값이 달라지면 다시 만든다
let TEXV=0;
const extWarn=t=>{EXT.skip++;try{console.warn('ext: '+t)}catch(e){}};
// 폴더 안의 상대 경로만 받는다 (위 폴더로 올라가거나 다른 주소를 가리키는 경로는 읽지 않는다)
const extPath=f=>typeof f=='string'&&f.length<200&&/^[A-Za-z0-9_][A-Za-z0-9_.\-\/{}]*$/.test(f)&&!f.includes('..')&&!f.includes('//');
// 응답이 끝내 오지 않는 파일 하나 때문에 나머지 그림까지 못 쓰는 일이 없게, 파일마다 20초까지만 기다린다
const extOpt=()=>{const o={cache:'no-cache'};try{o.signal=AbortSignal.timeout(20000)}catch(e){}return o};
const extKind=u=>u[0]==0xFF&&u[1]==0xD8?'image/jpeg':uiPng(u)?'image/png':u[0]==0x52&&u[1]==0x49&&u[8]==0x57&&u[9]==0x45?'image/webp':'';
/* resource-pack.json 과 거기 적힌 파일을 받는다. 돌려주는 값: {man, files:{경로: Uint8Array}} 또는 null(없음).
 files 는 ZIP 을 푼 것과 같은 꼴이라 packItem, uiPackRead 에 그대로 넘긴다. 받지 못한 파일은 빠져 있고, 그 항목을 검사할 때 걸린다.
 그림을 같은 이름으로 바꿔 넣어도 바로 보이도록 cache:'no-cache' 로 받는다(바뀌지 않았으면 서버가 304 로 답해 다시 받지 않는다) */
async function extFetch(){
 if(location.protocol=='file:'||typeof fetch!='function')return null;
 let man=null;
 try{const r=await fetch(EXTD+EXTF,extOpt());if(!r.ok)return null;const t=(await r.text()).replace(/^\uFEFF/,'').trim();if(t[0]!='{')return null; // 없는 주소에 HTML 을 돌려주는 서버
  try{man=JSON.parse(t)}catch(e){console.warn('ext: resource-pack.json 을 읽지 못했다. JSON 문법을 확인하자. ('+e.message+')');return null}}catch(e){return null}
 if(!man||typeof man!='object'||man.format!='stonewind-pack'){console.warn('ext: resource-pack.json 의 format 이 "stonewind-pack" 이 아니어서 외부 그래픽을 쓰지 않는다.');return null}
 const want=new Set(),add=f=>{if(!extPath(f))return;if(f.includes('{dir}'))for(const d of DIR8)want.add(f.replace('{dir}',d));else want.add(f)};
 for(const r of(Array.isArray(man.resources)?man.resources:[]).slice(0,EXTMAX)){if(!r||typeof r!='object')continue;for(const s of Array.isArray(r.sheets)?r.sheets:[])if(s)add(s.file);if(r.ride&&r.ride.front)add(r.ride.front.file)}
 if(man.ui&&Array.isArray(man.ui.items))for(const it of man.ui.items)if(it&&typeof it=='object')for(const k of['file',...UIST])add(it[k]);
 if(man.textures&&typeof man.textures=='object')for(const k in man.textures)add(man.textures[k]);
 const files={};
 await Promise.all([...want].map(async f=>{try{const r=await fetch(EXTD+f,extOpt());if(!r.ok)return;const b=await r.arrayBuffer();if(b.byteLength<=16e6)files[f]=new Uint8Array(b)}catch(e){}}));
 return{man,files,left:3}}
// 한 번만 받는다. 시작할 때 start() 가 가장 먼저 불러 두고, 아래 세 함수가 같은 결과를 기다린다
const extGo=()=>EXT.p||(EXT.st=1,EXT.p=extFetch().then(P=>{EXT.st=P?2:-1;if(P)EXT.name=String(P.man.name||'').slice(0,60);return P},()=>{EXT.st=-1;return null}));
// 세 함수가 다 쓰고 나면 받아 둔 파일을 놓아준다
const extEnd=P=>{if(P&&--P.left<=0)P.files={}};
// 그림이 늦게 바뀌었을 때(시작 제한 시간을 넘긴 뒤) 이미 그려 둔 화면을 다시 만든다. 가져오기 뒤에 하는 일과 같다
let extT=0;
const extFresh=()=>{if(extT)return;extT=setTimeout(()=>{extT=0;try{if(S&&S.hero)hud()}catch(e){}extSayUp()},40)};
// 구워 넣은 기본 그림(art.default.js)의 기록 하나를 새로 읽는다. mode "add" 인 ext 항목은 이 위에 동작을 더한다
async function extBase(k){const v=window.ART_DEFAULT&&window.ART_DEFAULT.items&&window.ART_DEFAULT.items[k];if(!v||typeof v.file!='string'||!Array.isArray(v.fr))return null;try{return await artUnpack(v,v.file)}catch(e){return null}}
/* ext 그림을 쓸 자리(CUST)에 넣는다. 올린 그림이 있는 키는 건드리지 않고, 구워 넣은 기본 그림(def 만 있는 기록)은 ext 그림으로 바꾼다.
 only 를 주면 그 키만 본다: "기본 그림으로 되돌리기"가 artDefault(키) 로 이 함수를 먼저 부른다 */
function extPut(only){let n=0;for(const k of only?[only]:Object.keys(EXT.items)){const q=EXT.items[k],c=CUST[k];if(!q||(c&&!(c.def&&!c.ext)))continue;CUST[k]=artCopy(q);n++}if(n)extFresh();return n}
/* resources: 항목마다 가져오기와 같은 검사(packItem)를 거쳐 EXT.items 에 두고, 올린 그림이 없는 키에 넣는다.
 올린 그림을 먼저 읽은 뒤(artLoad)에 부른다. 구워 넣은 기본 그림(artDefault)과는 어느 쪽이 먼저 끝나도 결과가 같다 */
async function extArt(){let P=null,n=0;
 try{P=await extGo();if(!P)return 0;const ver=+P.man.version||1,seen={};let t0=performance.now();
  for(const r0 of(Array.isArray(P.man.resources)?P.man.resources:[]).slice(0,EXTMAX)){const r=r0&&typeof r0=='object'?r0:{},id=String(r.id||'(id 없음)');
   try{const m=/^([a-z]+)\/([a-z0-9_]{1,24})$/.exec(id),tp=m&&CATS[m[1]],L={};
    // mode "add": 이 브라우저에 올린 그림이 아니라 아래층(구워 넣은 기본 그림, 없으면 atlas) 위에 동작을 더한다
    if(r.mode=='add'&&tp){const k=tp=='m'?m[2]:tp=='o'?'o_'+m[2]:m[1]=='characters'?'h_hero':'h_'+m[2],b=await extBase(k);if(b)L[k]=b}
    const it=await packItem(r,P.files,ver,L,EXTOC);
    if(!it.err.length&&it.key&&seen[it.key])it.err.push('같은 id가 두 번 적혀 있다.');
    if(!it.err.length&&(it.sp||it.isNew))it.err.push('게임에 등록되지 않은 종이나 인물이다. ext 폴더는 그림만 바꾸므로, 새 종은 data/species.js 에 먼저 등록한다.');
    if(tp=='o'&&!it.key&&it.err.length)it.err=['게임에 아직 없는 건물이나 자연물이다. 게임에 등록되면 그때부터 이 그림을 쓴다.'];
    if(it.err.length||!it.q){extWarn(`${id}: ${(it.err.join(' ')||'쓸 수 있는 그림이 없다.').replace(/ZIP/g,'ext 폴더').slice(0,260)} → 건너뛴다`);continue}
    let q=artCopy(it.q);if(it.add){q=packAdd(it,q,L[it.key]);if(!q){extWarn(`${id}: mode "add" 로 동작을 더할 그림이 없다 → 건너뛴다`);continue}}
    seen[it.key]=1;q.def=1;q.ext=1;EXT.items[it.key]=q;n+=extPut(it.key);
    if(it.warn.length)try{console.debug('ext: '+id+': '+it.warn.join(' '))}catch(e){}
   }catch(e){extWarn(`${id}: ${e&&e.message||e} → 건너뛴다`)}
   // 그림이 많으면 화면이 멈추지 않게 사이사이 쉰다
   if(performance.now()-t0>30){await new Promise(r=>setTimeout(r,0));t0=performance.now()}}
 }catch(e){try{console.warn('ext: 리소스를 읽다 멈췄다. '+(e&&e.message||e))}catch(x){}}
 extEnd(P);return n}
/* ui: 가져오기와 같은 검사(uiPackRead)를 거쳐 EXT.ui 에 두고 인터페이스를 다시 입힌다. uiLoad 가 올린 그림 > ext > 기본 그림 순서로 고른다 */
async function extUi(){let P=null,n=0;
 try{P=await extGo();const ui=P&&P.man.ui;if(!ui||typeof ui!='object'||!Array.isArray(ui.items)){extEnd(P);return 0}
  const R=await uiPackRead(ui,P.files);
  for(const it of R.items){if(it.rec&&!it.err.length){EXT.ui[it.id]=it.rec;n++}else extWarn(`ui/${it.id||'(id 없음)'}: ${(it.err.join(' ')||'그림이 없다.').replace(/ZIP/g,'ext 폴더').slice(0,260)} → 건너뛴다`)}
  if(R.warn.length)try{console.debug('ext: ui: '+R.warn.join(' '))}catch(e){}
  if(n)await uiLoad();
 }catch(e){try{console.warn('ext: 인터페이스 그림을 읽다 멈췄다. '+(e&&e.message||e))}catch(x){}}
 extEnd(P);return n}
/* textures: {"질감 이름": "파일 경로"}. 기본 질감(RES.textures)을 다 읽은 뒤에 부른다. 같은 이름이면 그 그림(IM[이름])을 바꾸고, 새 이름이면 IM[이름]으로 더한다.
 바뀌면 TEXV 를 올리고, 질감으로 구워 둔 바닥(M.bk)과 전투 바닥 무늬(M.bp)를 지워 다시 만들게 한다. 작은 지도는 질감을 쓰지 않아 그대로 둔다 */
async function extTex(){let P=null,n=0;
 try{P=await extGo();const T=P&&P.man.textures;if(!T||typeof T!='object'||Array.isArray(T)){extEnd(P);return 0}
  for(const name of Object.keys(T).slice(0,40)){const f=T[name],bad=t=>extWarn(`textures/${name}: ${t} → 건너뛴다`);
   try{if(!/^[a-z][a-z0-9_]{0,23}$/.test(name)||name=='ph'||RES.sheets[name]){bad('질감 이름은 영어 소문자, 숫자, 밑줄만 쓰고, 그림판 이름(atlas 등)과 겹치면 안 된다.');continue}
    const u=P.files[f];if(!u){bad(`그림 파일(${f})이 ext 폴더에 없다.`);continue}const tp=extKind(u);if(!tp){bad(`${f}: JPG, PNG, WebP 그림이 아니다.`);continue}
    const im=await uiImg(URL.createObjectURL(new Blob([u],{type:tp})));if(!im){bad(`${f}: 그림을 읽지 못했다.`);continue}
    if(im.naturalWidth<16||im.naturalHeight<16||im.naturalWidth>2048||im.naturalHeight>2048){bad(`${f}: 질감은 가로세로 16~2048픽셀이어야 한다.`);continue}
    IM[name]=im;EXT.tex[name]=f;TEXV++;n++}catch(e){bad(String(e&&e.message||e))}}
  if(n){for(const M of Object.values(MAPS)){M.bk=null;M.bp=null}extFresh()}
 }catch(e){try{console.warn('ext: 바닥 질감을 읽다 멈췄다. '+(e&&e.message||e))}catch(x){}}
 extEnd(P);return n}
// 리소스 관리 창의 한 줄: 지금 쓰이는 외부 그림의 수
function extSay(){const a=Object.keys(CUST).filter(k=>CUST[k].ext).length,b=Object.keys(UISK).filter(k=>UISK[k].ext).length,c=Object.keys(EXT.tex).length,
  hid=Object.keys(EXT.items).filter(k=>CUST[k]&&!CUST[k].ext).length+Object.keys(EXT.ui).filter(k=>UISK[k]&&!UISK[k].ext).length;
 return`외부 그래픽 폴더(ext): 리소스 ${a}개, 인터페이스 ${b}개, 바닥 ${c}개`+(EXT.st<0?' · ext/resource-pack.json 이 없어 쓰지 않는다':EXT.st<2?' · 읽는 중…':'')+(hid?` · 이 브라우저에 올린 그림에 가려진 것 ${hid}개`:'')+(EXT.skip?` · 건너뛴 항목 ${EXT.skip}개 (이유는 브라우저 콘솔에 적힌다)`:'')}
function extSayUp(){const e=$('extsay');if(e)e.textContent=extSay()}
