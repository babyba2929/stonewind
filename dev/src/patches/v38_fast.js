/* v3.8 속성: 이웃한 속성끼리만 섞인다(지수, 수화, 화풍, 풍지). 표는 data/v38_data.js 의 V38.elems. 표에 없는 종이 지화, 수풍이면 작은 쪽을 옆 속성으로 옮긴다 */
const eaFix=a=>{for(const[i,k,t]of[[0,2,3],[1,3,0]])if(a[i]&&a[k]){const m=a[i]<a[k]?i:k;a[t]+=a[m];a[m]=0}for(const[i,k,t]of[[0,2,3],[1,3,0]])if(a[i]&&a[k]){const m=a[i]<a[k]?i:k,b=a[i]<a[k]?k:i;a[b]+=a[m];a[m]=0}return a};
{const T=window.V38&&V38.elems||{};for(const k in SP){const s=SP[k],a=T[k];if(Array.isArray(a)&&a.length==4&&a.reduce((x,y)=>x+y,0)==10)s.ea=a.slice();else eaOf(k);const t=eaFix(s.ea);if(t[ELK.indexOf(s.el)]!=Math.max(...t))s.el=eaTop(t);s.ea=eaPure(s.el)}
 // 원소는 한 마리에 하나 (12-29 사용자 결정). 나중에 더해지는 종도 가장 큰 쪽 하나로 읽는다
 const eo=eaOf;eaOf=id=>{const a=eo(id),s=SP[id];if(a.filter(v=>v).length<2)return a;s.el=eaTop(a);return s.ea=eaPure(s.el)};
 // 보스 힌트의 「잘 듣는 원소」는 표에서 읽는다 (모래울음과 오로라윙의 힌트가 실제 상성과 달랐다)
 for(const k in BOSS){const D=BOSS[k],w=ELK.find(e=>EL[e].beats==SP[D.sp].el);if(D.hint)D.hint=D.hint.replace(/(땅|물|불|바람) 원소가 잘 듣는다/,w+' 원소가 잘 듣는다')}
 const e0=eaOf;eaOf=id=>{const a=e0(id),n=a.filter(v=>v).length;if(n>1){eaFix(a);const s=SP[id];if(a[ELK.indexOf(s.el)]!=Math.max(...a))s.el=eaTop(a)}return a}}
/* ---------- v3.8 빠르게 켜고 부드럽게 걷기 ----------
   예전에는 켤 때 ext/ 의 그림 100여 종을 모두 받아 한 칸씩 잘라 다듬었다. 그동안 화면이 끊기고 메모리도 많이 썼다. 이제는
   1) 다듬은 결과를 미리 만들어 둔다: ext/baked/<종류>_<이름>.webp 와 ext/baked/index.json (tools/bake_ext.js 가 만든다). 원본(ext/pets/… 와 resource-pack.json)은 그대로 두고, 원본의 항목이나 파일이 바뀌었으면 원본을 쓴다
   2) 짐승 그림은 필요할 때만 받는다: 지금 지역의 짐승, 데리고 있는 펫, 화면에 나온 것. 오래 안 쓴 것은 메모리에서 비운다
   3) 미리 만들지 않은 그림(사용자가 직접 넣은 ext/resource-pack.user.json 의 그림)은 이 기기에서 처음 한 번 다듬고 그 결과를 이 기기에만 저장해 둔다 (IndexedDB 'stonewind-cut')
   LZ: 리소스 키 → {r 항목, ver, p 읽는 중인 약속, bad 못 읽음}. CUST[키] 를 읽으려 할 때 아직 없으면 저절로 받기 시작한다 (CUST 는 v3.8 부터 Proxy) */
EXT.mp=new Promise(r=>{EXT.mr=r});
const LZQ={run:0,q:[]},LZTX=t=>new Promise(r=>setTimeout(r,t));
// 다듬는 일은 한 번에 하나씩, 받는 일은 여섯까지 함께
const lzSlot=async(f,n=6)=>{while(LZQ.run>=n)await new Promise(r=>LZQ.q.push(r));LZQ.run++;try{return await f()}finally{LZQ.run--;const g=LZQ.q.shift();g&&g()}};
let LZCUT=Promise.resolve();const lzOne=f=>{const p=LZCUT.then(f,f);LZCUT=p.catch(()=>{});return p};
// 펫 그림의 높이 (0-122): 전투에서 배율 3 인 폰(폭 2577)에 보이는 점의 수. 종의 키에 맞춘다. 원본이 이보다 작으면 원본 그대로 쓴다. 만을 더한 것은 「가장자리를 원본 그대로」라는 표시다
const capP=id=>{if(window.BIG122)return 19999;const K=V38.kind,h=K&&K.hOf&&K.hOf[id];return 1e4+(h?Math.max(180,Math.round(h*203)):260)};
// 선 그림에 다른 동작을 더하는 펫(add: 팬서 넷, 라키오 넷)은 선 그림과 같은 배율로 자른다. 따로 크게 자르면 걸을 때만 몸이 커진다 (2027-01-03)
const capA=(r,c)=>r.mode=='add'&&c&&c.raw&&c.H&&!c.part?1e4+c.H:0;
const lzSig=r=>{const s=JSON.stringify(r);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)+s.length.toString(36)+(String(r.id).startsWith('pets/')&&!(r.cap|0)?'n'+(r.mode=='add'?'a':'')+capP(String(r.id).slice(5)):'')};
const lzKey=id=>{const m=/^([a-z]+)\/([a-z0-9_]+)$/.exec(String(id||'')),t=m&&CATS[m[1]];return t?(t=='m'?m[2]:t+'_'+m[2]):null};
const lzFiles=r=>{const o=new Set,add=f=>{if(!extPath(f))return;if(f.includes('{dir}'))for(const d of DIR8)o.add(f.replace('{dir}',d));else o.add(f)};for(const s of Array.isArray(r.sheets)?r.sheets:[])if(s)add(s.file);if(r.ride&&r.ride.front)add(r.ride.front.file);return[...o]};
// 목록(resource-pack.json)을 읽자마자 부른다. 건물, 자연물, 사람은 바로 받고 짐승과 고르지 않은 주인공은 필요할 때 받는다
function extLzAll(man){const o={},ver=+man.version||1;for(const r of(Array.isArray(man.resources)?man.resources:[]).slice(0,EXTMAX)){if(!r||typeof r!='object')continue;const k=lzKey(r.id);if(k&&!o[k])o[k]={r,ver,p:null,bad:0,now:k[1]=='_'&&(k[0]=='o'&&(window.BAKE38||window.VLBAKE||lgNow(k))||k[0]=='h')&&!r.lazy}}
 EXT.lz=LZ=o;const hc=S&&S.fl&&S.fl.hc;EXT.eager=Object.keys(o).filter(k=>o[k].now||hc&&k=='h_'+hc);for(const k of EXT.eager)extNeed(k);EXT.mr(1)}
// 그림판 하나에 줄을 맞춰 다시 담는다. 폭이 2048 을 넘으면 폰의 그래픽 장치가 한 번에 다루지 못해 느려진다
function lzPack(q){const ix=q.fr.map((f,i)=>f?i:-1).filter(i=>i>=0).sort((a,b)=>q.fr[b][3]-q.fr[a][3]),MX=2048,at={};let x=0,y=0,h=0,w=0;for(const i of ix){const f=q.fr[i];if(x+f[2]>MX){y+=h+2;x=0;h=0}at[i]=[x,y];x+=f[2]+2;h=Math.max(h,f[3]);w=Math.max(w,x)}
 const cv=document.createElement('canvas');cv.width=Math.max(1,w);cv.height=Math.max(1,y+h);const c=cv.getContext('2d',{willReadFrequently:true}),fr=q.fr.map((f,i)=>{if(!f)return null;c.drawImage(q.cv,f[0],f[1],f[2],f[3],at[i][0],at[i][1],f[2],f[3]);return[...at[i],...f.slice(2)]});return{...q,cv,fr,gc:null}}
const lzRec=(v,cv)=>({cv,fr:v.fr,map:v.map||[],act:v.act||v.fr.map(()=>'idle'),o:Object.assign({s:1,dx:0,dy:0,seat:0},v.o),H:v.H,raw:v.raw,dim:v.dim,lay:v.lay,flip:v.flip!==false,fps:v.fps||{},meta:v.meta||{},rd:v.rd,part:v.part});
async function lzImg(b){if(typeof createImageBitmap=='function')try{return await createImageBitmap(b)}catch(e){}const u=URL.createObjectURL(b),i=new Image();try{await new Promise((r,x)=>{i.onload=r;i.onerror=x;i.src=u});const c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);return c}finally{URL.revokeObjectURL(u)}}
const cutDB=()=>new Promise((r,x)=>{const q=indexedDB.open('stonewind-cut',1);q.onupgradeneeded=()=>q.result.createObjectStore('cut');q.onsuccess=()=>r(q.result);q.onerror=()=>x(q.error);q.onblocked=()=>x(new Error('blocked'))});
const cutTx=async(m,f)=>{const d=await cutDB();try{return await new Promise((r,x)=>{const t=d.transaction('cut',m),q=f(t.objectStore('cut'));t.oncomplete=()=>r(q.result);t.onerror=t.onabort=()=>x(t.error||new Error('abort'))})}finally{d.close()}};
// 원본에서 새로 다듬는다 (예전에 켤 때마다 하던 일)
async function lzRaw(k,z){const r=z.r,files={},size=[];await Promise.all(lzFiles(r).map(async f=>{try{const q=await fetch(EXTD+f,extOpt());if(!q.ok)return;const b=await q.arrayBuffer();files[f]=new Uint8Array(b);size.push([f,b.byteLength])}catch(e){}}));
 return lzOne(async()=>{await LZTX(0);const L={};if(r.mode=='add'){const b=await extBase(k);if(b)L[k]=b}const it=await packItem(r,files,z.ver,L,EXTOC);if(!it.err.length&&(it.sp||it.isNew))it.err.push('게임에 등록되지 않은 종이나 인물이다. ext 폴더는 그림만 바꾸므로, 새 종은 data/species.js 에 먼저 등록한다.');if(it.err.length||!it.q)throw new Error((it.err.join(' ')||'쓸 수 있는 그림이 없다.').replace(/ZIP/g,'ext 폴더'));
  let q=artCopy(it.q);if(it.add){q=packAdd(it,q,L[k]);if(!q)throw new Error('mode "add" 로 동작을 더할 그림이 없다')}q=lzPack(q);
  if(!window.BAKE38)try{q.cv.toBlob(b=>{if(b)cutTx('readwrite',s=>s.put({s:lzSig(r),z:size,b,p:artPack(q)},r.id)).catch(()=>{})},'image/png')}catch(e){}return q})}
// 원본 파일이 바뀌었는지 크기로 견준다. 한가할 때 하나씩, 켤 때마다 키 하나에 한 번
const LZCK=[];let LZCT=0;function lzCheck(k,list,drop){LZCK.push([k,list,drop]);if(LZCT)return;const go=async()=>{const e=LZCK.shift();if(!e){LZCT=0;return}try{for(const[f,n]of e[1]){const r=await fetch(EXTD+f,{method:'HEAD',cache:'no-cache'}),l=+r.headers.get('content-length');if(r.ok&&l&&!r.headers.get('content-encoding')&&l!=n){if(e[2])await e[2]();const z=LZ[e[0]];if(z){z.raw=1;z.p=null;extNeed(e[0])}break}}}catch(x){}LZCT=setTimeout(go,900)};LZCT=setTimeout(go,window.LZCHK0||15000)}
async function lzGet(k,z){const r=z.r;let q=null;const b=!z.raw&&!window.BAKE38&&EXT.bk&&EXT.bk[r.id];
   if(b&&b.s==lzSig(r))q=await lzSlot(async()=>{const a=await fetch(`${EXTD}baked/${b.f}?h=${b.h}`,(()=>{const o=extOpt();o.cache='default';return o})());if(!a.ok)return null;const c=await lzImg(await a.blob());if(!z.ck){z.ck=1;lzCheck(k,b.z)}return lzRec(b.p,c)}).catch(()=>null);
   if(!q&&!z.raw&&!window.BAKE38){let c=null;try{c=await cutTx('readonly',s=>s.get(r.id))}catch(e){}if(c&&c.s==lzSig(r)&&c.b)try{q=lzRec(c.p,await lzImg(c.b));if(!z.ck){z.ck=1;lzCheck(k,c.z,()=>cutTx('readwrite',s=>s.delete(r.id)))}}catch(e){q=null}}
   return kndArt(k,q||await lzRaw(k,z))}
function extNeed(k){const z=LZ&&LZ[k];if(!z)return Promise.resolve(!!CUST0[k]);if(z.p)return z.p;return z.p=(async()=>{const r=z.r;try{let q=await lzGet(k,z);
   if(k[1]!='_'&&!window.BAKE38)q=lzLite(q);q.def=1;q.ext=1;q.u=LZU.n;if(z.raw&&CUST0[k]&&CUST0[k].ext)delete CUST0[k];EXT.items[k]=q;const c=CUST0[k];if(c&&c.der36)delete CUST0[k];if(!CUST0[k]||CUST0[k].def&&!CUST0[k].ext)CUST0[k]=q;if(k[1]!='_')lzTrim();return true}
  catch(e){extWarn(`${r.id}: ${String(e&&e.message||e).slice(0,260)} → 건너뛴다`);z.bad=1;try{await artDefault(k)}catch(x){}setTimeout(()=>{z.bad=0;z.p=null},6e4);return false}})()}
// 시작할 때: 바로 쓸 것(건물, 자연물, 사람, 고른 주인공)을 다 받을 때까지 기다린다
extArt=async function(){let P=null,n=0;try{P=await extGo();if(P&&EXT.eager)n=(await Promise.all(EXT.eager.map(extNeed))).filter(x=>x).length;if(n)extFresh()}catch(e){try{console.warn('ext: 리소스를 읽다 멈췄다. '+(e&&e.message||e))}catch(x){}}extEnd(P);return n};
// 아직 못 받은 짐승은 옛 그림 대신 그림자만 그린다. 창에 그리는 중이면 다 받은 뒤 그 자리에 다시 그린다
const lzWait=id=>LZ!==null&&!CUST0[id]&&LZ[id]&&!LZ[id].bad;let LZM=null;
{const m0=mon;mon=function(c,id,x,y,s,dir,t,white,noSh,back,d8,ph){if(!lzWait(id))return m0(c,id,x,y,s,dir,t,white,noSh,back,d8,ph);const p=extNeed(id);if(LZM){LZM.push(p);return}const r=17*s*SP[id].z;
  if(c===g){if(!noSh){c.fillStyle='rgba(0,0,0,.24)';el(c,x,y,r,r*.42)}return}const T=c.getTransform();p.then(ok=>{c.save();c.setTransform(T);m0(c,id,x,y,s,dir,t,white,noSh,back,d8,ph);c.restore()})}}
{const f0=fitDraw;fitDraw=function(x,W,H,draw,pad){const o=LZM;LZM=[];let r=false,m;try{r=f0(x,W,H,draw,pad)}finally{m=LZM;LZM=o}if(!m.length)return r;const tk=x.canvas.lz38=(x.canvas.lz38||0)+1;Promise.all(m).then(()=>{if(x.canvas.lz38!=tk)return;x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,x.canvas.width,x.canvas.height);x.restore();fitDraw(x,W,H,draw,pad)});return true}}
// 제 그림이 따로 있는 종은 여기서 아무것도 하지 않는다. hud() 가 부를 때마다 모든 종의 그림을 불러와 메모리가 가득 차던 곳이다
{const p0=pet36;pet36=function(id){if(LZ!==null&&LZ[id]&&!LZ[id].bad)return;const s=PET36[id]&&PET36[id].src;if(s&&!CUST0[id]&&lzWait(s)){extNeed(s);return}return p0(id)}}
{const c0=canRide;canRide=function(id,q){if(q===void 0){q=CUST0[id];if(!q&&LZ&&LZ[id]){const R=LZ[id].r.ride;if(R&&R.enabled!=null)return!!R.enabled}}return c0(id,q||null)}}
// 지금 지역에 나오는 짐승을 미리 받고, 오래 안 쓴 것은 비운다
function lzZone(k){const M=MAPS[k],o=new Set;if(!M)return o;for(const e of M.enc&&M.enc.t||[])o.add(e[0]);for(const e of(V37&&V37.night||{})[k]||[])o.add(e[0]);for(const n of M.npcs||[])if(n.mon&&(!M.land||zkey(n.x,n.y)==k))o.add(n.mon);for(const a of M.crit||[])if(!M.land||zkey(a[1],a[2])==k)o.add(a[0]);try{const q=typeof hgOf=='function'&&hgOf(k);if(q)for(const e of q.f||q.t||[])o.add(Array.isArray(e)?e[0]:e)}catch(e){}return o}
/* 메모리: 짐승 그림은 LZMB 를 넘으면 오래 안 그린 것부터 비운다 (CUST 를 읽을 때마다 q.u 에 때를 적는다). 지금 지역과 데리고 있는 펫(LZH)은 나중에, 방금 그린 것은 비우지 않는다
   서 있는 그림만(lite): 공격, 맞기, 쓰러지기, 기뻐하기는 전투에서만 쓰므로 평소에는 서 있는 칸만 남긴다. 전투가 시작되거나 그 동작이 필요하면 extFull 이 온전한 그림으로 바꾼다 */
const LZMB=130/* 원본 크기라 한 벌이 전의 1.6배(0-122) */,LZACT=/^(attack|skill|hit|death|victory)$/,lzMB=q=>q&&q.cv?q.cv.width*q.cv.height/262144:0;let LZH=new Set;
const lzShut=q=>{if(!q)return;q.gc=null;q.lm=null;const c=q.cv;if(c&&c.close&&!q.shared)setTimeout(()=>{try{c.close()}catch(e){}},3000)};
function lzDrop(k){const q=CUST0[k];delete CUST0[k];delete EXT.items[k];const z=LZ[k];z.p=null;z.fp=null;z.raw=0;lzShut(q)}
function lzTrim(){if(LZ===null)return;const L=[];let t=0;for(const k in LZ){if(k[1]=='_')continue;const q=CUST0[k];if(!q||!q.ext)continue;t+=lzMB(q);if(LZU.n-(q.u||0)>3)L.push([k,q])}if(t<=LZMB)return;L.sort((a,b)=>LZH.has(a[0])-LZH.has(b[0])||(a[1].u||0)-(b[1].u||0));for(const[k,q]of L){if(t<=LZMB*.8)break;t-=lzMB(q);lzDrop(k)}}
function lzLite(q,keep){if(!q.cv||!q.fr.some((f,i)=>f&&LZACT.test(q.act[i]||'')))return q;const fr=q.fr.map((f,i)=>f&&LZACT.test(q.act[i]||'')?null:f);if(!fr.some(f=>f)||fr.some(f=>f&&f.cv))return q;const o=lzPack({...q,fr});o.lite=1;if(!keep&&q.cv.close)try{q.cv.close()}catch(e){}return o}
// 온전한 그림으로 바꾼다. 칸 번호가 같으므로 걷기 묶음과 꼬리는 그대로 이어 쓴다
function extFull(k){const z=LZ&&LZ[k],q=CUST0[k];if(!z||!q||!q.lite)return Promise.resolve();if(z.fp)return z.fp;return z.fp=(async()=>{try{const n=await lzGet(k,z);if(CUST0[k]===q&&n){n.def=1;n.ext=1;n.gc=q.gc;n.lm=q.lm;n.u=n.fu=LZU.n;CUST0[k]=n;EXT.items[k]=n;q.gc=q.lm=null}}catch(e){}z.fp=null})()}
{const p0=window.PACT;window.PACT=(id,act)=>{const q=CUST0[id];if(q&&LZACT.test(act)){q.fu=LZU.n;if(q.lite)extFull(id)}return p0(id,act)}}
{const b0=battle;battle=function(foes,...a){for(const id of new Set([...foes.map(f=>f.id),...(S.pets[S.act]?[S.pets[S.act].id]:[])]))if(LZ&&LZ[id])extNeed(id).then(()=>B&&extFull(id));return b0(foes,...a)}}
// 전투에서 받은 온전한 그림은 지도로 돌아오면 서 있는 칸만 남긴 것으로 되돌린다 (한 번에 하나씩, 데리고 나가는 펫은 그대로 둔다).
// 두지 않으면 싸울수록 메모리가 차서 지도 그림을 비우고 다시 받는 일이 되풀이되어 느려진다
function lzBack(){if(LZ===null||B||mode!='map'||!$('win').hidden)return;const own=S&&S.pets&&S.pets[S.act];for(const k in LZ){if(k[1]=='_'||own&&k==own.id)continue;const q=CUST0[k];if(!q||!q.ext||q.lite||q.nl||q.shared||LZ[k].fp||LZ[k].raw||LZU.n-(q.fu||0)<4)continue;const n=lzLite(q,1);if(n===q){q.nl=1;continue}n.u=q.u;n.gc=q.gc;n.lm=q.lm;q.gc=q.lm=null;CUST0[k]=n;EXT.items[k]=n;lzShut(q);return}}
let LZZ='';function lzTick(){if(LZ===null||!S||!S.pets||B)return;const own=S.pets.map(p=>p.id),key=S.map+'|'+own.join();if(key==LZZ)return;LZZ=key;const want=[...new Set([...own,...lzZone(S.map)])].filter(k=>LZ[k]);
 LZH=new Set(want);lzTrim();
 (async()=>{for(const k of want){if(LZZ!=key)return;if(CUST0[k]||LZ[k].p)continue;await extNeed(k);await LZTX(60)}})()}
setInterval(()=>{LZU.n++;try{lzTick();lzBack();if(!B&&LZU.n%4==0)lzTrim()}catch(e){}},1200);
// 싸움: 검은 화면 동안 상대 그림을 받아 둔다 (너무 오래 기다리지는 않는다)
const lzFoes=(foes,ms)=>LZ===null||!foes.some(f=>lzWait(f.id))?null:Promise.race([Promise.all(foes.map(f=>extNeed(f.id))),LZTX(ms)]);
{const e0=encIn;encIn=async function(foes,boss,opt){const w=lzFoes(foes,2600),d=await e0(foes,boss,opt);if(w)await w;return d}}
// 사용자가 넣은 그림은 가만히 서 있는 틈에 하나씩 미리 다듬어 둔다. 한 번 해 두면 다음부터는 바로 나온다
let LZID=0;setInterval(async()=>{if(LZID||LZ===null||!S||mode!='map'||mv||B||path.length||JD||held||document.hidden)return;if(performance.now()-mvEnd<4000)return;const k=Object.keys(LZ).find(k=>!LZ[k].idle&&!CUST0[k]&&!LZ[k].p&&EXT.usr&&EXT.usr.has(LZ[k].r.id));if(!k)return;LZID=1;LZ[k].idle=1;try{const c=await cutTx('readonly',s=>s.getKey(LZ[k].r.id)).catch(()=>1);if(!c)await extNeed(k)}catch(e){}LZID=0},2500);

/* ----- 화면이 느리면 그림판의 점 수를 줄인다 ----- 걷는 동안 한 장에 걸린 시간을 재서, 느리면 한 단계 내리고 기억해 둔다 (UI.q: 0 또렷하게, 1, 2). 설정의 「화면 품질」에서 바꿀 수 있다 */
const PXQ=[2.2e6,1.35e6,.85e6];const FR38={n:0,s:0,l:0};
function frTick(tm){const d=tm-FR38.l;FR38.l=tm;if(mode!='map'||!mv||d>250||d<=0||document.hidden||UI.qm||window.FR_OFF)return;FR38.s+=d;if(++FR38.n<150)return;const a=FR38.s/FR38.n;FR38.n=FR38.s=0;if(a>21&&(UI.q|0)<2){UI.q=(UI.q|0)+1;saveUI();fit()}}

/* ----- 작은 그림 모음 ----- ext/baked/mini.webp: 미리 다듬은 짐승의 얼굴 그림(한 칸 112). 도감, 가방, 보상 칸은 이것만 쓰고 큰 그림을 받지 않는다. tools/bake_ext.js 가 만든다. 직접 넣은 그림은 여기에 없다 */
const MN38={im:null,p:null,ix:null};
const mini38=id=>{const m=EXT.bk&&EXT.mini,z=LZ&&LZ[id];if(!m||!z||z.raw||EXT.usr&&EXT.usr.has(z.r.id))return-1;const i=m.k.indexOf(id);if(i<0||!EXT.bk[z.r.id]||EXT.bk[z.r.id].s!=lzSig(z.r))return-1;if(!MN38.p)MN38.p=(async()=>{const o=extOpt();o.cache='default';const a=await fetch(`${EXTD}baked/${m.f}?h=${m.h}`,o);MN38.im=await lzImg(await a.blob())})().catch(()=>{MN38.im=0});return MN38.im===0?-1:i};
const mini38To=(c,i,W,after)=>{const go=()=>{if(!MN38.im)return;const x=c.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,W);const Z=EXT.mini.s||112;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(MN38.im,i%12*Z,(i/12|0)*Z,Z,Z,0,0,W,W);if(after)after(x);x.restore()};if(MN38.im)go();else MN38.p.then(go)};
// 한 칸이 156 이라 화면에서 52(배율 3) 까지는 이것으로 또렷하다. 그보다 크게 보이는 것은 이것을 먼저 보이고 원본이 오면 원본에서 한 번에 그린다(petSharp, 0-122)
const PXR=()=>Math.max(1.5,Math.min(3,window.devicePixelRatio||1));
function petSharp(c,id,px,after){const W=Math.round(px*PXR()),i=SP[id]?mini38(id):-1,x=c.getContext('2d');c.width=c.height=W;if(i>=0)mini38To(c,i,W,after);const dr=()=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,W);const ok=monFit(x,id,W,W);if(ok&&after){x.save();after(x);x.restore()}return ok};if(CUST0[id])dr();else if(LZ&&LZ[id])extNeed(id).then(ok=>{c.lz38=(c.lz38||0)+1;if(CUST0[id])dr()});else dr();return c}
petPic=function(id,cw=88){const pc=petSharp(mkEl('canvas',null,'pt'),id,cw);pc.style.width=pc.style.height=cw+'px';pc.setAttribute('role','img');pc.setAttribute('aria-label',SP[id].n+'의 모습');return pc};
{const p0=petMini;petMini=function(id,known=true,px=48){const i=SP[id]?mini38(id):-1,sil=known?null:x=>{x.globalCompositeOperation='source-in';x.fillStyle='#1a120c';x.fillRect(0,0,x.canvas.width,x.canvas.height)};if(known&&SP[id]&&px>52){const c=petSharp(mkEl('canvas'),id,px);c.style.width=c.style.height=px+'px';return c}if(i<0)return p0(id,known,px);const c=mkEl('canvas');c.width=c.height=156;mini38To(c,i,156,sil);c.style.width=c.style.height=px+'px';return c}}

// 걷기 묶음(한 방향 여덟 장)은 GTMB 까지만 두고, 오래 안 쓴 것부터 버린다. 다시 걸으면 새로 만든다
const GTMB=32,GTL=[];let GTS=0;{const g0=gait;gait=function(key,...a){LZU.gm=null;const G=g0(key,...a);if(!G||!LZU.gm)return G;const mb=G.cv.reduce((s,c)=>s+c.width*c.height/262144,0);G.u=LZU.n;GTL.push([LZU.gm[0],key,G,mb]);GTS+=mb;LZU.gm=null;if(GTS>GTMB){GTL.sort((x,y)=>x[2].u-y[2].u);while(GTL.length&&GTS>GTMB*.8&&GTL[0][2].u<LZU.n-1){const[M,k,o,m]=GTL.shift();if(M.get(k)===o)M.delete(k);GTS-=m;bmFree(o.cv)}}return G}}

/* ---------- 지역 짐승 그림을 필요한 만큼만 미리 받기 ----------
   지역에 발을 들이는 순간 거기 나오는 짐승을 모두 미리 받았다. 짐승이 64종 늘면서 지나가기만 해도 받고 푸는 양이 14MB 에서 22MB 로 늘고, 둘 수 있는 양(LZMB)을 넘겨 버렸다 다시 받는 일도 잦아졌다.
   이제 한 지역에 wait 만큼 머물 때만, 자주 나오는 짐승(나올 확률을 더해 share 가 될 때까지)만 미리 받는다. 나머지는 전투로 들어가는 검은 화면 동안 받는다 (encIn 이 기다려 준다) */
const LZPF={wait:3500,share:.6,min:3,gap:[90,420]};let LZA=['',0];
const lzOften=k=>{const M=MAPS[k],o=new Set;if(!M)return o;let q=null;try{q=typeof hgOf=='function'&&hgOf(k)}catch(e){}
 for(const T of[M.enc&&M.enc.t,q&&(q.f||q.t),typeof night37=='function'&&night37()&&V37.night&&V37.night[k]]){if(!T)continue;const L=T.map(e=>Array.isArray(e)?e:[e,1]).sort((a,b)=>(b[1]||1)-(a[1]||1)),all=L.reduce((s,e)=>s+(e[1]||1),0);let c=0,n=0;for(const e of L){if(n>=LZPF.min&&c>=all*LZPF.share)break;o.add(e[0]);c+=e[1]||1;n++}}
 return o};
lzTick=function(){if(LZ===null||!S||!S.pets||B)return;const own=S.pets.map(p=>p.id),key=S.map+'|'+own.join(),now=performance.now();if(key==LZZ)return;
 const get=async want=>{for(const k of want){if(LZA[0]!=key)return;if(!LZ[k]||CUST0[k]||LZ[k].p)continue;await extNeed(k);await LZTX(LZPF.gap[mv?1:0])}};
 if(key!=LZA[0]){LZA=[key,now];LZH=new Set([...own,...lzZone(S.map)].filter(k=>LZ[k]));lzTrim();get(own);return}
 if(now-LZA[1]<LZPF.wait)return;LZZ=key;get(lzOften(S.map))};
