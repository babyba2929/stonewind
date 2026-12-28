/* ---------- 인터페이스(UI) 그림 ----------
 화면의 판, 단추, 아이콘, 막대 그림을 리소스 패키지(resource-pack.json 의 ui 묶음)로 바꾼다. 규격: docs/돌바람부족_인터페이스_그래픽연동명세서.md
 기본 그림: data/ui.default.js (window.UI_DEFAULT) 와 assets/ui/*.png. game/src/bake_ui.py 가 패키지에서 만든다.
 이 브라우저에 올린 그림: 그림 저장소의 '~ui' 기록 하나(항목별 data URL). 올린 항목이 기본 그림을 덮는다.
 그림이 없는 항목은 CSS와 캔버스로 그린 단색 모양 그대로다. 화면 배치와 기능은 그림과 상관없이 같다. */
// 항목표 [종류, 권장 PNG 너비, 높이, 상태 그림]. 종류: p 판(9분할) f 테두리(9분할, 가운데 투명) i 그림 c 아이콘 b 막대 틀 l 막대 채움
const UIT={
 chip:['p',120,54],chip_name:['p',160,88,'alert'],goal:['p',240,60],toast:['p',160,64],tip:['p',240,96],btn_menu:['i',92,92,'pressed'],minimap:['f',120,84],
 joy_base:['i',252,252,'pressed'],joy_knob:['i',112,112,'pressed'],btn_act:['i',128,128,'pressed disabled'],btn_act_big:['i',160,160,'pressed disabled'],
 icon_attack:['c',96,96],icon_skill:['c',96,96],icon_ride:['c',96,96],icon_talk:['c',96,96],icon_capture:['c',96,96],icon_guard:['c',96,96],icon_item:['c',96,96],icon_run:['c',96,96],
 icon_character:['c',96,96],icon_bag:['c',96,96],icon_pet:['c',96,96],icon_map:['c',96,96],
 dialog:['p',320,120],dialog_battle:['p',320,72],nametag:['p',120,48],btn_close:['i',76,76,'pressed'],button:['p',160,92,'pressed disabled'],
 menu_panel:['p',240,200],window:['p',280,280],window_title:['p',280,56],label:['p',96,48],row:['p',280,80],row_active:['p',280,80],portrait:['f',152,152],box_dark:['p',280,120],input:['p',240,88],
 gauge:['p',240,24],gauge_fill:['p',120,24],gauge_fill_high:['p',120,24],grade_s:['i',96,96],grade_a:['i',96,96],grade_b:['i',96,96],grade_c:['i',96,96],
 bar_frame:['b',184,48],bar_frame_foe:['b',184,28],bar_hp:['l',176,20],bar_hp_mid:['l',176,20],bar_hp_low:['l',176,20],bar_mp:['l',176,16],
 el_earth:['c',72,72],el_water:['c',72,72],el_fire:['c',72,72],el_wind:['c',72,72],
 arrow_target:['i',72,92],guard_ring:['i',240,288],arrow_dest:['i',72,96],arrow_guide:['i',104,88],mark_quest:['i',80,80],mark_quest_done:['i',80,80],mark_dot:['i',48,48],
 item_herb:['c',96,96],item_big:['c',96,96],item_tonic:['c',96,96],item_feather:['c',96,96],item_weapon:['c',96,96],item_armor:['c',96,96],item_acc:['c',96,96],
 wep_club:['c',96,96],wep_axe:['c',96,96],wep_spear:['c',96,96],wep_blade:['c',96,96],arm_none:['c',96,96],arm_hide:['c',96,96],arm_bone:['c',96,96],arm_scale:['c',96,96],
 acc_fern:['c',96,96],acc_plume:['c',96,96],acc_fangs:['c',96,96],acc_pipe:['c',96,96],acc_bead:['c',96,96],acc_shield:['c',96,96],
 item_fern:['c',96,96],mat_hide:['c',96,96],mat_bone:['c',96,96],mat_tusk:['c',96,96],mat_horn:['c',96,96],mat_scale:['c',96,96],mat_down:['c',96,96],mat_frond:['c',96,96],mat_cord:['c',96,96],mat_cinder:['c',96,96],mat_flint:['c',96,96]
};
const UISK={},UIKEY='~ui',UIST=['pressed','disabled','alert'],UIKEEP=['slice','edge','color','pressedColor','padding','hp','mp'];
let UIU=null; // 올린 인터페이스 그림 기록 {v:1,ui:1,items:{id:{png,pressed,disabled,alert,slice,…,d,px}}}
const uiImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
// 기록 한 줄(파일 경로 또는 data URL)을 그림으로 읽어 쓸 수 있는 항목으로 만든다
async function uiItem(id,v,d,px,def){const t=UIT[id],src=v&&(v.png||v.file);if(!t||!src)return null;const im=await uiImg(src);if(!im)return null;
 const q={id,im,src,d:v.d||d||2,px:v.px!=null?!!v.px:!!px,def:def?1:0,w:im.naturalWidth,h:im.naturalHeight};
 for(const s of UIST)if(v[s]&&(t[3]||'').includes(s)){const i2=await uiImg(v[s]);if(i2){q[s]=i2;q[s+'Src']=v[s]}}
 for(const k of UIKEEP)if(v[k]!=null)q[k]=v[k];return q}
async function uiLoad(){const D=window.UI_DEFAULT,jobs=[],N={};let U=null;
 try{U=await artTx('readonly',s=>s.get(UIKEY))}catch(e){}if(!U)try{U=JSON.parse(localStorage.getItem(LK+UIKEY))}catch(e){}UIU=U&&U.ui&&U.items?U:null;
 for(const id in UIT){const u=UIU&&UIU.items[id],d=D&&D.items&&D.items[id];if(!u&&!d)continue;
  jobs.push((async()=>{let q=u?await uiItem(id,u,2,true,0):null;if(!q&&d)q=await uiItem(id,d,D.density,D.pixelated,1);if(q)N[id]=q})())}
 await Promise.all(jobs);for(const k in UISK)delete UISK[k];Object.assign(UISK,N);uiCss();uiFresh()}
// 그림이 바뀌면 이미 그려 둔 화면(행동 단추, 정보 띠)을 다시 만든다
function uiFresh(){try{actKey='';if(S&&S.hero)hud()}catch(e){}}
async function uiStore(){try{navigator.storage?.persist?.()?.catch?.(()=>{})}catch(e){}
 if(!UIU||!Object.keys(UIU.items).length){UIU=null;try{await artTx('readwrite',s=>s.delete(UIKEY))}catch(e){}try{localStorage.removeItem(LK+UIKEY)}catch(e){}return true}
 try{await artTx('readwrite',s=>s.put(UIU,UIKEY));try{localStorage.removeItem(LK+UIKEY)}catch(e){}return true}catch(e){}
 try{localStorage.setItem(LK+UIKEY,JSON.stringify(UIU));return true}catch(e){return false}}
// 올린 인터페이스 그림을 모두 지우고 게임의 기본 인터페이스로 돌아간다
async function uiReset(){UIU=null;await uiStore();await uiLoad()}
const uiCount=()=>{let a=0,b=0;for(const k in UISK)UISK[k].def?a++:b++;return[a,b]};

/* 화면에 입히기: 항목마다 정해진 요소에 CSS를 만든다.
 판(9분할)은 요소의 테두리 두께를 바꾸지 않고 border-image 만 겹치므로 그림이 있든 없든 배치가 같다.
 pixelated 패키지는 그림이 원래 크기보다 크게 보일 때만 픽셀을 또렷하게 하고, 줄여 보일 때는 부드럽게 줄인다. */
function uiCss(){let st=$('uiskin');if(!st){st=document.createElement('style');st.id='uiskin';document.head.append(st)}
 const dpr=window.devicePixelRatio||1,o=[],U=u=>`url("${u}")`,pxl=(q,up)=>q.px&&up?'image-rendering:pixelated;':'image-rendering:auto;',
  pan=(id,sel,x={})=>{const q=UISK[id];if(!q||!q.slice)return;const s=q.slice,fv=s[0]+s[2]>=q.h,fh=s[1]+s[3]>=q.w,w=s.map((v,i)=>(i%2?fh:fv)?'50%':+(v/q.d).toFixed(2)+'px').join(' '),
    r=(im,c)=>`border-style:solid;border-color:transparent;border-image:${U(im)} ${s.join(' ')} fill / ${w} / 0 ${q.edge=='repeat'?'round':'stretch'};background:none;box-shadow:none;${c?`color:${c};`:''}`;
   o.push(`${sel}{${r(q.src,q.color)}${q.padding?`padding:${q.padding.map(v=>v+'px').join(' ')};`:''}${x.css||''}${pxl(q,dpr>=q.d)}}`);
   if(x.pressed)o.push(`${x.pressed}{${r(q.pressedSrc||q.src,q.pressedColor||q.color)}}`);
   if(x.disabled&&q.disabled)o.push(`${x.disabled}{${r(q.disabledSrc,q.color)}opacity:1}`);
   if(x.alert&&q.alert)o.push(`${x.alert}{${r(q.alertSrc,q.color)}}`)},
  img=(id,sel,x={})=>{const q=UISK[id];if(!q)return;const r=im=>`border-image:none;border-color:transparent;background:${U(im)} center/100% 100% no-repeat;background-origin:border-box;box-shadow:none;`;
   o.push(`${sel}{${r(q.src)}${x.css||''}${pxl(q,x.size&&dpr*x.size>=q.w)}}`);if(x.pressed)o.push(`${x.pressed}{${r(q.pressedSrc||q.src)}}`);if(x.disabled&&q.disabled)o.push(`${x.disabled}{${r(q.disabledSrc)}opacity:1}`)},
  frm=(id,sel)=>{const q=UISK[id];if(!q||!q.slice)return;const s=q.slice,w=s.map(v=>+(v/q.d).toFixed(2)+'px').join(' ');
   o.push(`${sel}{border-style:solid;border-color:transparent;border-width:${w};border-image:${U(q.src)} ${s.join(' ')} / ${w} / 0 stretch;border-radius:0;box-shadow:none;${pxl(q,dpr>=q.d)}}`)};
 // 일반 단추가 먼저, 모양이 따로 있는 단추가 뒤에 와서 덮는다
 pan('button','button,button:hover',{pressed:'button:active,button.on',disabled:'button:disabled'});
 pan('chip','.chip,.chip:hover,.chip:active');pan('chip_name','.nmchip',{alert:'.nmchip.low'});pan('goal','#goal,#goal:hover,#goal:active');pan('toast','#toast');pan('tip','#tip');
 pan('window_title','#loc,#round,#win h2');pan('dialog','#dlg');pan('dialog_battle','#ui.bt #dlg');pan('nametag','#spk');
 pan('menu_panel','#menu div,#ui.bt #btns');pan('window','#win');pan('label','#win dt,#win .lbl');pan('row','#win .rowp,#win .sks li,#win .way li');pan('row_active','#win .rowp.on,#win .way li[aria-current]');
 pan('box_dark','#win .boxd,#win .slot,#win .slot:hover,#win .slot:active');pan('input','#win input');pan('gauge','.gauge',{css:'border-radius:0;'});pan('gauge_fill','.gauge>i');pan('gauge_fill_high','.gauge>i.hi');
 frm('minimap','#mini');frm('portrait','#win canvas.pt');
 img('btn_menu','#menuB,#menuB:hover',{size:46,pressed:'#menuB:active'});if(UISK.btn_menu)o.push('#menuB svg{display:none}');img('btn_close','#dx,#dx:hover,button.xbtn,button.xbtn:hover',{size:38,pressed:'#dx:active,button.xbtn:active',css:'font-size:0;'});
 img('joy_base','#joy',{size:126,pressed:'#joy.on'});img('joy_knob','#joy i',{size:56,pressed:'#joy.on i'});
 img('btn_act','button.rbtn,button.rbtn:hover',{size:56,pressed:'button.rbtn:active,button.rbtn.on',disabled:'button.rbtn:disabled'});
 img(UISK.btn_act_big?'btn_act_big':'btn_act','button.rbtn.big,button.rbtn.big:hover',{size:78,pressed:'button.rbtn.big:active,button.rbtn.big.on',disabled:'button.rbtn.big:disabled'});
 for(const k of'sabc')img('grade_'+k,'.grade.g'+k.toUpperCase(),{size:44,css:'color:transparent;border-radius:0;'});img('mark_dot','.mdot',{size:12});
 // 막대: 틀 그림 위에, 틀이 정한 자리(hp)에 채움을 놓는다. 채움은 가득 찬 그림을 왼쪽부터 남은 만큼만 보여 준다
 {const f=UISK.bar_frame_foe||UISK.bar_frame;if(f){const h=f.hp||[0,0,f.w,f.h];o.push(`.hpb{background:${U(f.src)} center/100% 100% no-repeat;border:0;border-radius:0;aspect-ratio:${f.w}/${f.h};height:auto;${pxl(f,0)}}`,
   `.hpb>i{left:${(h[0]/f.w*100).toFixed(2)}%;top:${(h[1]/f.h*100).toFixed(2)}%;height:${(h[3]/f.h*100).toFixed(2)}%;--fw:${(h[2]/f.w*100).toFixed(2)}%;border-radius:0}`)}
  for(const[k,c]of[['bar_hp',''],['bar_hp_mid','.mid'],['bar_hp_low','.low']]){const q=UISK[k];if(q)o.push(`.hpb${c}>i{background:${U(q.src)} left center/calc(100%/max(var(--r),.001)) 100% no-repeat}`)}}
 st.textContent=o.join('\n')}
// 캔버스에 인터페이스 그림을 그린다. 그림이 없으면 false 를 돌려주고, 부르는 쪽이 예전 모양을 그린다
function uiDraw(c,id,x,y,w,h,state){const q=UISK[id];if(!q)return false;const im=state&&q[state]||q.im,sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=!(q.px&&Math.abs(c.getTransform().a)*w>=im.naturalWidth);c.drawImage(im,x,y,w,h);c.imageSmoothingEnabled=sm;return true}
// 아이콘 요소: 인터페이스 그림이 있으면 그 그림, 없으면 예전 SVG
function uiIco(id,svg,size=36){const q=UISK[id];if(q){const i=document.createElement('img');i.src=q.src;i.alt='';i.className='uic';i.draggable=false;i.width=i.height=size;i.style.imageRendering=q.px&&(window.devicePixelRatio||1)*size>=q.w?'pixelated':'auto';return i}
 const s=document.createElement('span');s.innerHTML=`<svg class="uic" viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">${svg||''}</svg>`;return s.firstChild}
const UIEL={땅:'el_earth',물:'el_water',불:'el_fire',바람:'el_wind'};

/* 패키지의 ui 묶음 검사. 돌려주는 값: {items:[{id,err:[],warn:[],rec,im}],warn:[]}. rec 은 저장할 기록(그림은 data URL) */
const uiB64=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return'data:image/png;base64,'+btoa(s)};
const uiPng=u=>u&&u.length>24&&u[0]==0x89&&u[1]==0x50&&u[2]==0x4E&&u[3]==0x47;
async function uiPackRead(ui,files){const out={items:[],warn:[]},d=typeof ui.density=='number'&&ui.density>=1&&ui.density<=4?ui.density:2,px=ui.pixelated!==false,seen={};
 if(ui.density!=null&&d!==ui.density)out.warn.push('density는 1~4의 숫자여야 한다. 2로 읽는다.');if(!String(ui.license||'').trim())out.warn.push('license(사용 권한)가 비어 있다.');
 const list=Array.isArray(ui.items)?ui.items.slice(0,200):[],num4=a=>Array.isArray(a)&&a.length==4&&a.every(v=>typeof v=='number'&&isFinite(v)&&v>=0),col=c=>typeof c=='string'&&/^#[0-9a-f]{6}$/i.test(c);
 for(const r0 of list){const r=r0&&typeof r0=='object'?r0:{},id=String(r.id||''),it={id,err:[],warn:[],rec:null,im:null},t=UIT[id];out.items.push(it);
  if(!t){it.err.push(id?'표에 없는 id다.':'id가 없다.');continue}if(seen[id]){it.err.push('같은 id가 패키지에 두 번 있다.');continue}seen[id]=1;
  const get=async(f,what)=>{if(typeof f!='string'||!files[f]){(what?it.warn:it.err).push(what?`${what} 그림 파일(${f})이 없어 기본 모습을 쓴다.`:`그림 파일(${f||'file'})이 ZIP에 없다.`);return null}const u=files[f];
   if(!uiPng(u)){(what?it.warn:it.err).push(`${f}: PNG가 아니다.`);return null}if(u.length>2.5e6){(what?it.warn:it.err).push(`${f}: 파일이 너무 크다 (2.5MB까지).`);return null}
   const url=uiB64(u),im=await uiImg(url);if(!im){(what?it.warn:it.err).push(`${f}: 그림을 읽지 못했다.`);return null}if(im.naturalWidth>1024||im.naturalHeight>1024){(what?it.warn:it.err).push(`${f}: 그림이 너무 크다 (1024픽셀까지).`);return null}return{url,im}};
  const a=await get(r.file);if(!a)continue;const w=a.im.naturalWidth,h=a.im.naturalHeight,rec={png:a.url,d,px:px?1:0};it.im=a.im;
  if(t[0]=='p'||t[0]=='f'){if(!num4(r.slice)){it.err.push('판과 테두리는 slice [위, 오른쪽, 아래, 왼쪽] 이 있어야 한다.');continue}if(r.slice[0]+r.slice[2]>h||r.slice[1]+r.slice[3]>w){it.err.push(`slice 여백의 합이 그림 크기(${w}×${h})를 넘는다.`);continue}rec.slice=r.slice.map(v=>Math.round(v));if(r.edge=='repeat')rec.edge='repeat'}
  else if(Math.abs(w/h/(t[1]/t[2])-1)>.1)it.warn.push(`가로세로 비율이 권장(${t[1]}×${t[2]})과 10% 넘게 다르다. 찌그러져 보일 수 있다.`);
  if(t[0]=='b'){let bad=false;for(const k of['hp','mp']){const v=r[k];if(v==null)continue;if(!num4(v)||v[0]+v[2]>w||v[1]+v[3]>h||!v[2]||!v[3]){bad=true;it.err.push(`${k} 자리가 그림(${w}×${h}) 밖이거나 [x, y, 너비, 높이] 꼴이 아니다.`)}else rec[k]=v.map(q=>Math.round(q))}if(bad)continue;if(!rec.hp)it.warn.push('hp 자리가 없어 그림 전체를 막대 자리로 쓴다.')}
  if('icf'.includes(t[0])){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(a.im,0,0);const p=x.getImageData(0,0,w,h).data;let cl=false;for(let i=3;i<p.length;i+=4)if(p[i]<250){cl=true;break}if(!cl)it.warn.push('그림에 투명한 곳이 전혀 없다. 배경을 지우지 않은 것일 수 있다.')}
  for(const k of['color','pressedColor'])if(r[k]!=null){if(col(r[k]))rec[k]=r[k];else it.warn.push(`${k} 가 #rrggbb 꼴이 아니어서 쓰지 않는다.`)}
  if(r.padding!=null){if(num4(r.padding))rec.padding=r.padding;else it.warn.push('padding 은 [위, 오른쪽, 아래, 왼쪽] 숫자 넷이어야 한다. 쓰지 않는다.')}
  for(const s of UIST)if(r[s]!=null){if(!(t[3]||'').includes(s)){it.warn.push(`${s} 상태 그림은 이 항목에서 쓰지 않는다.`);continue}const b=await get(r[s],s);if(b){if(b.im.naturalWidth!=w||b.im.naturalHeight!=h)it.warn.push(`${s} 그림의 크기가 기본 그림과 다르다.`);rec[s]=b.url}}
  if(r.source||ui.source)rec.src=String(r.source||ui.source).slice(0,200);if(r.license||ui.license)rec.lic=String(r.license||ui.license).slice(0,200);it.rec=rec}
 return out}
// 검사를 통과한 항목만 넣는다. 같은 id는 그 항목만 덮어쓴다
async function uiPackApply(P){if(!P)return 0;let n=0;UIU=UIU||{v:1,ui:1,items:{}};for(const it of P.items)if(it.rec&&!it.err.length){UIU.items[it.id]=it.rec;n++}if(n){await uiStore();await uiLoad()}return n}
// 리소스 관리 창의 인터페이스 칸
function uiBox(E,tell){const b=E('div',null,'box'),p=E('p'),rs=E('button','인터페이스 그림 모두 되돌리기'),say=()=>{const[a,u]=uiCount();p.textContent=`지금 쓰는 인터페이스 그림: 게임 기본 ${a}개, 이 브라우저에 올린 것 ${u}개. 새 인터페이스 패키지(ZIP)는 아래 "가져오기"에서 고른다.`;rs.disabled=!u};
 rs.id='uireset';rs.onclick=async()=>{rs.disabled=true;await uiReset();say();tell('올린 인터페이스 그림을 지우고 게임의 기본 인터페이스로 되돌렸다.')};say();b.append(E('h3','인터페이스 그림'),p,rs);return b}
// 백업 ZIP에 올린 인터페이스 그림을 담고(파일은 assets/ui/, 기록은 data/ui-skin.json), 다시 읽는다
function uiExport(files,enc){if(!UIU)return 0;const man={v:1,ui:1,items:{}},bin=u=>{const s=atob(u.slice(u.indexOf(',')+1)),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a};let n=0;
 for(const id in UIU.items){const v=UIU.items[id],m={...v};for(const[k,suf]of[['png',''],['pressed','_pressed'],['disabled','_disabled'],['alert','_alert']])if(v[k]){const path=`assets/ui/${id}${suf}.png`;files.push({name:path,data:bin(v[k])});m[k]=path}man.items[id]=m;n++}
 files.push({name:'data/ui-skin.json',data:enc.encode(JSON.stringify(man,null,1))});return n}
async function uiImport(z,dec){const mj=z['data/ui-skin.json'];if(!mj)return 0;let man;try{man=JSON.parse(dec.decode(mj))}catch(e){return 0}if(!man||!man.items)return 0;let n=0;UIU=UIU||{v:1,ui:1,items:{}};
 for(const id in man.items){const v=man.items[id];if(!UIT[id]||!v||!uiPng(z[v.png]))continue;const m={...v};for(const k of['png',...UIST])if(v[k]){if(uiPng(z[v[k]]))m[k]=uiB64(z[v[k]]);else delete m[k]}UIU.items[id]=m;n++}
 if(n){await uiStore();await uiLoad()}return n}
