/* ---------- 리소스 패키지 (밖에서 만든 ZIP) ----------
 resource-pack.json 과 PNG 시트가 든 ZIP을 읽어, 검사하고 미리 보여 준 뒤 등록한다. 규격은 그래픽 연동 명세서를 따른다. */
const NPC0={};for(const M of Object.values(MAPS))for(const n of M.npcs)if(n.p&&n.p.k!='hero')NPC0[n.p.k]=n.n;
function addNpc(key,sp){const b=sp.base,k=key.slice(2),M=MAPS[sp.map];if(!NPC0[b]||!M)return false;for(const n in AT)if(n.startsWith(`h_${b}_`)&&!AT[`h_${k}_`+n.slice(b.length+3)])AT[`h_${k}_`+n.slice(b.length+3)]=AT[n];
 delNpc(key);M.npcs.push({x:sp.x|0,y:sp.y|0,n:sp.n||k,p:{k},cu:key,f:()=>talk(String(sp.say||'…').split('\n').slice(0,6).map(l=>`${sp.n||k}: ${l}`))});return true}
function delNpc(key){for(const M of Object.values(MAPS))M.npcs=M.npcs.filter(n=>n.cu!=key)}
// 지역별 출현표. 기본표(ENC0)는 그대로 두고, 바꾼 내용만 이 브라우저에 따로 저장한다
const EK='stonewind-enc',ENC0={};for(const k in MAPS)if(MAPS[k].enc)ENC0[k]=MAPS[k].enc.t.map(e=>[...e]);
let ENCU={};try{ENCU=JSON.parse(localStorage.getItem(EK))||{}}catch(e){}
function encApply(){for(const k in ENC0){const t=(ENCU[k]||ENC0[k]).filter(e=>SP[e[0]]&&e[0]!='lord'&&e[1]>0).map(e=>[e[0],+e[1]]);MAPS[k].enc.t=t.length?t:ENC0[k].map(e=>[...e])}}
function encSave(){try{localStorage.setItem(EK,JSON.stringify(ENCU))}catch(e){}encApply()}
function encSet(map,id,w){if(!ENC0[map])return;const t=(ENCU[map]||ENC0[map]).map(e=>[...e]).filter(e=>e[0]!=id);if(w>0)t.push([id,w]);ENCU[map]=t;encSave()}
function encDrop(id){for(const k in ENCU)ENCU[k]=ENCU[k].filter(e=>e[0]!=id);encSave()}
function encWin(){return new Promise(res=>{const w=$('art'),E=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};w.textContent='';w.hidden=false;w.scrollTop=0;
 const draw=()=>{w.textContent='';w.append(E('h2','지역별 출현 설정 (개발자용)'),E('p','숫자가 클수록 자주 나온다. 0으로 하면 그 지역에 나오지 않는다. 레벨과 무리 크기는 지역 설정을 그대로 따른다.','note'));
  for(const k in ENC0){const box=E('div',null,'box'),t=MAPS[k].enc.t;box.append(E('h3',`${MAPS[k].n} (Lv${MAPS[k].enc.lv.join('~')})`));
   for(const[id,wt]of t){const r=E('label',SP[id].n+(SP[id].custom?' (새 펫)':''),'fld'),n=E('input');n.type='number';n.min=0;n.max=20;n.value=wt;n.inputMode='numeric';n.onchange=()=>{encSet(k,id,Math.max(0,Math.min(20,+n.value||0)));draw()};r.append(n);box.append(r)}
   const add=E('div',null,'two'),s=E('select'),b=E('button','추가');s.setAttribute('aria-label',MAPS[k].n+'에 추가할 종');for(const id in SP)if(id!='lord'&&!t.some(e=>e[0]==id)){const o=E('option',SP[id].n);o.value=id;s.append(o)}b.disabled=!s.options.length;b.onclick=()=>{encSet(k,s.value,2);draw()};add.append(s,b);box.append(add);
   if(ENCU[k]){const rb=E('button','이 지역을 처음 설정으로');rb.onclick=()=>{delete ENCU[k];encSave();draw()};box.append(rb)}w.append(box)}
  const cl=E('button','닫기');cl.id='encclose';cl.onclick=()=>{w.hidden=true;w.textContent='';res()};w.append(cl)};draw()})}

const PKF='resource-pack.json',CATS={characters:'h',npcs:'h',pets:'m',monsters:'m',bosses:'m',buildings:'o',environment:'o'};
// 패키지 한 항목을 검사하고 그림을 나눈다. 돌려주는 값: {id,key,name,isNew,q,err:[],warn:[],r}
async function packItem(r,files){const o={id:String(r.id||''),name:r.name||'',err:[],warn:[],r},bad=t=>(o.err.push(t),o),m=/^([a-z]+)\/([a-z0-9_]{1,24})$/.exec(o.id);
 if(!m||!CATS[m[1]])return bad('id는 "종류/이름" 꼴이어야 한다. 종류는 characters, npcs, pets, monsters, bosses, buildings, environment, 이름은 영어 소문자와 숫자와 밑줄.');
 const[,cat,nm0]=m,tp=CATS[cat];let key;
 if(tp=='m'){if(SP[nm0]&&!SP[nm0].custom)key=nm0;else{const b=r.base;if(!SP[b]||SP[b].custom||b=='lord')return bad(`새 펫은 base에 바탕 종이 필요하다. 쓸 수 있는 값: ${Object.keys(SP).filter(k=>k!='lord'&&!SP[k].custom).join(', ')}`);key=`${b}__${nm0}`;o.isNew=!SP[key];o.sp={n:String(r.name||nm0).slice(0,8),base:b,el:EL[r.element]?r.element:SP[b].el};if(r.element&&!EL[r.element])o.warn.push('element는 땅, 물, 불, 바람 중 하나여야 한다. 바탕 종의 기운을 쓴다.')}
  if(r.wild){if(!ENC0[r.wild.map])o.warn.push(`wild.map은 ${Object.keys(ENC0).join(', ')} 중 하나여야 한다. 야생 출현은 건너뛴다.`);else o.wild=[r.wild.map,Math.max(1,Math.min(20,+r.wild.weight||2))]}}
 else if(tp=='h'){if(cat=='characters'){if(nm0!='hero')return bad('characters에는 hero만 있다.');key='h_hero'}else if(NPC0[nm0])key='h_'+nm0;
  else{const b=r.base,n=r.npc||{};if(!NPC0[b])return bad(`새 NPC는 base에 바탕 인물이 필요하다. 쓸 수 있는 값: ${Object.keys(NPC0).join(', ')}`);const M=MAPS[n.map];if(!M)return bad(`새 NPC는 npc.map이 필요하다. 쓸 수 있는 값: ${Object.keys(MAPS).join(', ')}`);
   const x=n.x|0,y=n.y|0;if(!(y>=0&&y<M.m.length&&x>=0&&x<M.m[0].length))return bad(`npc.x, npc.y가 지도 밖이다. ${M.n}은 가로 0~${M.m[0].length-1}, 세로 0~${M.m.length-1}.`);if(M.npcs.some(q=>q.x==x&&q.y==y&&q.cu!=`h_${b}__${nm0}`))return bad('그 자리에는 이미 다른 사람이 서 있다.');
   key=`h_${b}__${nm0}`;o.isNew=!CUST[key];o.sp={npc:1,n:String(r.name||nm0).slice(0,8),base:b,map:n.map,x,y,say:String(n.say||'…').slice(0,300)}}}
 else{key='o_'+nm0;if(!AT[key]||!OBJN[key])return bad(`건물과 자연물은 지금 있는 것만 바꿀 수 있다. 쓸 수 있는 이름: ${Object.keys(OBJN).filter(k=>AT[k]).map(k=>k.slice(2)).join(', ')}`)}
 o.key=key;if(!o.name)o.name=o.sp?.n||resName(key);
 const sh=Array.isArray(r.sheets)?r.sheets:[];if(!sh.length)return bad('sheets가 비어 있다. 그림 파일을 하나 이상 적어야 한다.');
 let q=null,norm=null;
 for(const s of sh){const f=files[s.file];if(!f){o.err.push(`그림 파일이 ZIP에 없다: ${s.file}`);continue}const rows=s.rows|0||1,cols=s.cols|0||1,act=s.action||'idle';if(!ACTS[act]){o.err.push(`${s.file}: action "${act}"은 없는 동작이다. 쓸 수 있는 값: ${Object.keys(ACTS).join(', ')}`);continue}
  let p;try{p=await cutSheet(new Blob([f],{type:'image/png'}),`${rows}x${cols}`,norm)}catch(e){o.err.push(`${s.file}: ${e.say?e.message:'그림을 읽지 못했다.'}`);continue}
  if(!norm)norm=[p.raw,p.dim];const D=s.directions,n=rows*cols;
  if(Array.isArray(D)&&(D.length==n||D.length==rows)){if(D.some(d=>d!==''&&!ALLD.includes(d))){o.err.push(`${s.file}: directions에는 ${ALLD.join(', ')} 또는 빈 글자만 쓸 수 있다.`);continue}p.map=p.fr.map((_,i)=>D.length==n?D[i]:D[i/cols|0])}
  else{if(D)o.warn.push(`${s.file}: directions 개수가 칸 수(${n})나 행 수(${rows})와 달라 기본 순서를 썼다.`);if(rows==1&&cols==1)p.map=['sw']}
  if(Array.isArray(s.anchors))s.anchors.forEach((a,i)=>{const fr=p.fr[i];if(fr&&Array.isArray(a)&&a.length==2){fr[4]=Math.max(0,Math.min(fr[2],a[0]*fr[2]));fr[5]=Math.max(0,Math.min(fr[3],a[1]*fr[3]))}});
  p.act=p.fr.map(()=>act);if(p.miss)o.warn.push(`${s.file}: ${n}칸 중 ${p.miss}칸이 비어 있다.`);q=q?artJoin(q,p):p}
 if(!q||!q.fr.some(f=>f))return bad('쓸 수 있는 그림이 한 칸도 없다.');if(o.err.length)return o;
 const num=(v,a,b,d)=>typeof v=='number'&&isFinite(v)?Math.max(a,Math.min(b,v)):d;q.fr=q.fr.map(x=>x||null);q.o={s:num(r.scale,.3,3,1),dx:num(r.offsetX,-60,60,0),dy:num(r.offsetY,-60,60,0),seat:num(r.seat,-40,40,0)};q.flip=r.flip!==false;q.fps={};
 for(const a in r.fps||{})if(ACTS[a])q.fps[a]=num(r.fps[a],1,24,8);q.meta={src:String(r.source||'').slice(0,200),lic:String(r.license||'').slice(0,200),note:String(r.note||'').slice(0,200)};if(o.sp)q.sp=o.sp;
 if(!q.meta.lic)o.warn.push('license(사용 권한)가 비어 있다.');if(tp!='o'&&!q.fr.some((f,i)=>f&&q.map[i]&&q.act[i]=='idle'))o.warn.push('대기(idle) 그림이 없어 다른 동작의 첫 칸을 서 있는 모습으로 쓴다.');
 o.q=q;return o}
async function packRead(file){const z=await zipRead(await file.arrayBuffer()),mp=Object.keys(z).find(k=>k==PKF||k.endsWith('/'+PKF));if(!mp)throw artErr('resource-pack.json이 없는 ZIP이다. 리소스 패키지나 이 게임의 백업 ZIP을 골라 주자.');
 let man;try{man=JSON.parse(new TextDecoder().decode(z[mp]))}catch(e){throw artErr('resource-pack.json을 읽지 못했다. JSON 문법을 확인해 주자.')}
 if(man.format!='stonewind-pack'||!Array.isArray(man.resources))throw artErr('resource-pack.json의 format은 "stonewind-pack", resources는 목록이어야 한다.');if(man.resources.length>60)throw artErr('한 패키지에는 리소스를 60개까지만 담을 수 있다.');
 const pre=mp.slice(0,mp.length-PKF.length),files={};for(const k in z)if(k.startsWith(pre))files[k.slice(pre.length)]=z[k];const items=[];for(const r of man.resources)items.push(await packItem(r||{},files));
 const seen={};for(const it of items)if(it.key){if(seen[it.key])it.err.push('같은 id가 패키지에 두 번 있다.');seen[it.key]=1}return{name:String(man.name||file.name||'리소스 패키지').slice(0,60),items}}
async function packApply(items){let n=0;for(const it of items)if(it.q&&!it.err.length){const q=artCopy(it.q);if(q.sp){if(q.sp.npc){if(!addNpc(it.key,q.sp))continue}else{if(SP[it.key])Object.assign(SP[it.key],{n:q.sp.n,el:q.sp.el});else if(!addSpecies(it.key,q.sp))continue}}CUST[it.key]=q;await artSave(it.key,q);if(it.wild)encSet(it.wild[0],it.key,it.wild[1]);n++}return n}
// 미리보기와 검사 결과를 보여 주고, 등록을 누르면 넣는다
function packWin(file){return new Promise(async res=>{const w=$('art'),E=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};w.textContent='';w.hidden=false;w.scrollTop=0;
 const say=E('p','패키지를 읽고 그림을 나누는 중…','say');say.setAttribute('role','status');w.append(E('h2','리소스 패키지 가져오기'),say);const done=v=>{w.textContent='';res(v)},back=E('button','돌아가기');back.id='packback';back.onclick=()=>done(0);
 let P;try{await new Promise(r=>setTimeout(r,30));P=await packRead(file)}catch(e){say.textContent=e.say?e.message:'ZIP을 읽지 못했다.';say.classList.add('bad');w.append(back);return}
 const ok=P.items.filter(i=>i.q&&!i.err.length),bad=P.items.length-ok.length;say.textContent=`"${P.name}": ${P.items.length}개 중 ${ok.length}개를 등록할 수 있다.${bad?` ${bad}개는 오류가 있어 건너뛴다.`:''} 아직 아무것도 바뀌지 않았다.`;if(bad)say.classList.add('bad');
 const list=E('div',null,'pk');for(const it of P.items){const b=E('div',null,'box'),c=E('canvas'),t=E('div');c.width=c.height=96;const q=it.q;if(q){const fr=frameOf(q,'sw','idle',0)[0];if(fr){const k=Math.min(92/fr[2],92/fr[3]),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(q.cv,fr[0],fr[1],fr[2],fr[3],48-fr[2]*k/2,94-fr[3]*k,fr[2]*k,fr[3]*k)}}
  const acts=q?[...new Set(q.act.filter((a,i)=>q.fr[i]&&q.map[i]))].map(a=>`${ACTS[a]} ${q.act.filter((x,i)=>x==a&&q.fr[i]&&q.map[i]).length}칸`).join(', '):'';
  t.append(E('b',`${it.name||it.id||'(이름 없음)'}`),E('span',` · ${it.id}`),E('p',it.err.length?'등록 안 함':(it.isNew?(it.sp?.npc?'새 NPC 등록':'새 펫 등록'):'지금 그림을 교체')+(acts?` · ${acts}`:'')+(it.wild?` · ${MAPS[it.wild[0]].n}에 출현`:'')+(it.sp?.npc?` · ${MAPS[it.sp.map].n} (${it.sp.x}, ${it.sp.y})`:''),it.err.length?'er':'okk'));
  for(const m of it.err)t.append(E('p','오류: '+m,'er'));for(const m of it.warn)t.append(E('p','주의: '+m,'wn'));b.append(c,t);list.append(b)}
 const go=E('button',`등록하기 (${ok.length}개)`);go.id='packok';go.disabled=!ok.length;go.onclick=async()=>{go.disabled=back.disabled=true;say.classList.remove('bad');say.textContent='등록하는 중…';const n=await packApply(ok);fixPets();hud();done(n)};
 const acts=E('div',null,'acts');acts.style.gridTemplateColumns='1.6fr 1fr';acts.append(go,back);w.append(list,acts)})}
const zipHas=async(file,name)=>{try{const z=await zipRead(await file.arrayBuffer());return Object.keys(z).some(k=>k==name||k.endsWith('/'+name))}catch(e){return false}};

/* ---------- 진행 백업과 복구 (글자 코드) ----------
 내려받기가 막힌 화면에서도 진행을 밖에 보관할 수 있게, 저장 내용을 글자로 보여 주고 다시 붙여 넣어 복구한다. */
const saveCode=()=>'SW1.'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function readCode(t){t=String(t).replace(/\s+/g,'');if(!t.startsWith('SW1.'))return null;try{const d=JSON.parse(decodeURIComponent(escape(atob(t.slice(4)))));return d&&d.hero&&MAPS[d.map]&&Array.isArray(d.pets)?d:null}catch(e){return null}}
function codeWin(){return new Promise(res=>{const w=$('art'),E=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};w.textContent='';w.hidden=false;w.scrollTop=0;save();
 const say=E('p','아래 글자가 지금 진행 전체다. 복사해서 메모장이나 나에게 보내는 메시지에 붙여 두면, 저장이 사라져도 되살릴 수 있다.','say'),out=E('textarea'),cp=E('button','글자 복사'),inp=E('textarea'),go=E('button','이 글자로 복구'),cl=E('button','닫기');say.setAttribute('role','status');
 out.id='codeout';out.readOnly=true;out.rows=4;out.value=saveCode();out.setAttribute('aria-label','진행 백업 글자');out.onfocus=()=>out.select();inp.id='codein';inp.rows=4;inp.placeholder='보관해 둔 글자를 여기에 붙여 넣기';inp.setAttribute('aria-label','복구할 글자');cp.id='codecopy';go.id='codego';cl.id='codeclose';
 cp.onclick=async()=>{out.focus();out.select();let ok=false;try{await navigator.clipboard.writeText(out.value);ok=true}catch(e){try{ok=document.execCommand('copy')}catch(e2){}}say.classList.toggle('bad',!ok);say.textContent=ok?'복사했다. 메모장 같은 곳에 붙여 넣어 보관하자.':'자동 복사가 막혀 있다. 글자 칸을 길게 눌러 전체 선택한 뒤 복사하자.'};
 go.onclick=()=>{const d=readCode(inp.value);if(!d){say.classList.add('bad');say.textContent='알맞은 백업 글자가 아니다. 처음(SW1.)부터 끝까지 빠짐없이 붙여 넣었는지 확인하자.';return}
  if(go.dataset.sure!='1'){go.dataset.sure='1';go.textContent='정말 복구 (지금 진행을 덮어쓴다)';say.classList.remove('bad');say.textContent=`나루 Lv${d.hero.lv}, 동료 ${d.pets.length}마리의 진행이다. 한 번 더 누르면 지금 진행 대신 이 진행으로 바뀐다.`;return}
  try{localStorage.setItem(KEY,JSON.stringify(d));noSave=true;say.textContent='복구했다. 게임을 다시 연다…';setTimeout(()=>location.reload(),800)}catch(e){say.classList.add('bad');say.textContent='이 브라우저가 저장을 막아 복구하지 못했다.'}};
 inp.oninput=()=>{go.dataset.sure='';go.textContent='이 글자로 복구'};cl.onclick=()=>{w.hidden=true;w.textContent='';res()};
 const b1=E('div',null,'box'),b2=E('div',null,'box');b1.append(E('h3','백업'),out,cp);b2.append(E('h3','복구'),inp,go);w.append(E('h2','진행 백업과 복구'),say,b1,b2,cl,E('p','이 글자에는 게임 진행만 들어 있다. 개발자 메뉴에서 올린 그림은 원본 PNG나 리소스 패키지 ZIP을 다시 가져오면 된다.','note'))})}
