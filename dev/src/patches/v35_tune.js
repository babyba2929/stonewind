/* ---------- v3.5 다듬기: 자동 전투는 기본 공격, 사냥 결과 창은 고른 줄만 ---------- */
// 자동 전투는 기본 공격만 한다 (V35.autoBasic). 전체 기술은 적마다 한 번씩 때려서 혼자 여러 번 치는 것처럼 보였다.
// 주인공이 HP가 낮을 때 약초를 쓰거나 회복하거나 달아나는 판단은 그대로 둔다. 직접 명령할 때는 기술을 그대로 쓴다
{const p0=autoPet;autoPet=function(p,al){return V35.autoBasic?{u:p,t:'atk',tg:autoTg(p,al)}:p0(p,al)}}
{const h0=autoHero;autoHero=function(al){let a=h0(al);
  // 숨 고르기만 되풀이하면 싸움이 끝나지 않는다(펫이 모두 쓰러진 보스 싸움). 한 번 쉬었으면 다음 두 차례는 친다
  if(a&&a.t=='skill'&&a.sk&&a.sk.heal){if(B.hlr&&B.round-B.hlr<=2)a={t:'atk',tg:autoTg(S.hero,al)};else B.hlr=B.round}
  return V35.autoBasic&&a&&a.t=='skill'&&!(a.sk&&a.sk.heal)?{t:'atk',tg:autoTg(S.hero,al)}:a}}

// 사냥 결과 창: V35.resultShow 에 적힌 줄만 남긴다 (경험치, 재료와 얻은 물건, 진행 중인 부탁). 레벨이 오른 알림은 그대로 나온다.
// 뺀 줄(물리친 짐승, 돈, 친밀도, 연승)의 계산과 지급은 전과 같다. 줄 이름은 화폐 이름을 바꾸기 전의 글자가 아니라 화면에 나오는 글자로 견준다
{const r0=resultWin;resultWin=function(o){const p=r0(o);try{const keep=V35.resultShow,dl=$('win').querySelector('dl');if(keep&&dl){const ks=[...dl.children];for(let i=0;i+1<ks.length;i+=2)if(!keep.includes(ks[i].textContent)){ks[i].remove();ks[i+1].remove()}}}catch(e){}return p}}

// 아이콘 항목표: 장비·재료·도구마다 전용 아이콘 ID(wep_<키>, arm_<키>, acc_<키>, mat_<키>, item_<키>)를 넣어 둔다. 그림이 패키지에 들어오면 코드 수정 없이 읽힌다.
// 펫에게 명령할 때의 단추 그림은 주인공 것과 따로다: icon_pet_attack, icon_pet_skill, icon_pet_guard, icon_swap. 없으면 주인공 그림을 쓰고 단추 색만 바꾼다(#btns.petc)
for(const k in GT.wep)UIT['wep_'+k]=UIT['wep_'+k]||['c',96,96];for(const k in GT.arm)UIT['arm_'+k]=UIT['arm_'+k]||['c',96,96];for(const k in GT.acc)UIT['acc_'+k]=UIT['acc_'+k]||['c',96,96];
for(const k in MAT)UIT['mat_'+k]=UIT['mat_'+k]||['c',96,96];for(const k in ITEM)UIT['item_'+k]=UIT['item_'+k]||['c',96,96];
for(const k of['icon_pet_attack','icon_pet_skill','icon_pet_guard','icon_swap','item_book'])UIT[k]=UIT[k]||['c',96,96];
Object.defineProperties(UIIC,{patk:{get:()=>UISK.icon_pet_attack?'icon_pet_attack':'icon_attack'},pskill:{get:()=>UISK.icon_pet_skill?'icon_pet_skill':'icon_skill'},pguard:{get:()=>UISK.icon_pet_guard?'icon_pet_guard':'icon_guard'},swap:{get:()=>UISK.icon_swap?'icon_swap':void 0}});
ICON.patk=ICON.atk;ICON.pskill=ICON.skill;ICON.pguard=ICON.guard;
{const e=document.createElement('style');e.textContent=`#btns.petc button{filter:hue-rotate(58deg) saturate(1.2)}
#ui.bt #btns:empty{display:none!important}
#ui.bt #btns.petg button{position:relative}
#ui.bt #btns.petg button::before{content:'';position:absolute;inset:-6px;border-radius:9px;background:rgba(44,170,84,.34);box-shadow:inset 0 0 0 2px rgba(150,235,130,.45);pointer-events:none}
#ui.bt #btns.petg button>*{position:relative;z-index:1}
#ui.bt #btns.cmd button .uic{width:33px;height:33px}
button.hbtn .uic{width:35px;height:35px;margin:-3px 0 -1px}
#ui.bt #btns.cmd button .uic,button.hbtn .uic,#mapB .uic{filter:brightness(1.28) contrast(1.04) drop-shadow(0 0 1.5px rgba(255,226,170,.55))}
#win select,#win input{background:#2a1d16;color:#f8e9cd;border:1px solid #7a5a3c;border-radius:6px}`;document.head.append(e)}

// 물체 그림 자리: 코드로 그리던 물체(상자, 채집 자리, 비석, 제단, 벽화, 틈, 반짝임, 가구)와 동굴·방 벽에 그림 ID 를 준다. 그림이 없으면 전과 같은 모양이다.
// [이름, 화면 기준 높이]. 패키지에서는 environment/<키> 또는 buildings/<키> 로 적는다
const OBJ3={chest:['보물상자',34],node_plant:['채집: 풀잎',30],node_shell:['채집: 조개',26],node_ore:['채집: 광석',34],node_crystal:['채집: 결정',34],crack:['갈라진 땅',20],monolith:['돌비석',54],mural:['옛 벽화',64],altar:['신수의 제단',64],sparkle:['반짝임',26],
 cave_rock_a:['굴 바위 1',46],cave_rock_b:['굴 바위 2',46],cave_rock_c:['굴 돌기둥',62],room_wall_a:['방 벽 1',50],room_wall_b:['방 벽 2',50],furn_bed:['짚 침대',34],furn_shelf:['선반',52],furn_counter:['계산대',40],furn_vault:['돌 금고',42],furn_hearth:['화덕',38],furn_table:['탁자',28]};
for(const k in OBJ3){const o='o_'+k;if(!AT[o])AT[o]=AT.o_boulder;OBJN[o]=OBJ3[k][0];REFH[o]=OBJ3[k][1]}
const OBK={stone:'monolith',shrine:'altar',spot:'sparkle',crack:'crack',chest:'chest',mural:'mural'},NODK={frond:'node_plant',amber:'node_plant',shell:'node_shell',ore:'node_ore'};
{const o0=obDraw;obDraw=function(c,n,x,y,tm){const k=n.ob=='node'?NODK[n.m]||'node_crystal':OBK[n.ob]||(FURN[n.ob]?'furn_'+n.ob:''),o='o_'+k;if(!k||!CUST[o])return o0(c,n,x,y,tm);
  if(k=='sparkle'){c.save();c.globalAlpha=.45+.55*Math.abs(Math.sin(tm/420+n.x));A(c,o,x,y,1);c.restore();return}
  A(c,o,x,y,1);if(k=='altar'){c.save();c.strokeStyle=n.c||'#ffd98a';c.lineWidth=2;c.globalAlpha=.35+.4*Math.abs(Math.sin(tm/520));c.beginPath();c.ellipse(x,y+2,30,12,0,0,7);c.stroke();c.restore()}
  if(n.n&&!FURN[n.ob]&&n.ob!='node'&&n.ob!='spot'&&n.ob!='crack')label(c,n.n,x,y-OBJ3[k][1]-6)}}
// 동굴과 건물 안의 벽: 들어온 그림이 있으면 바위 대신 섞어 쓴다 (tkind 가 부른다)
const ROOMM=new Set(Object.keys(MAPS).filter(k=>k.startsWith('b_')).map(k=>MAPS[k]));
window.CAVK=(M,x,y)=>{const L=(ROOMM.has(M)?['o_room_wall_a','o_room_wall_b']:['o_cave_rock_a','o_cave_rock_b','o_cave_rock_c']).filter(k=>CUST[k]);return L.length?L[Math.floor(hash(x*5+3,y*7+1)*L.length)%L.length]:null};

// 새 벽 그림이 있을 때의 놓는 법. 건물 안: 뒤쪽 두 변에만 이어 세우고(왼쪽 변은 좌우를 뒤집는다) 앞쪽 두 변은 비워 방 안이 보이게 한다.
// 동굴: 이끼 바위를 바탕으로 벽화 바위와 돌기둥을 가끔 섞고, 좌우를 뒤집어 되풀이가 덜 보이게 한다. 그림이 없으면 전과 같다
{const o0=obj;obj=function(c,M,t,x,y,cx,cy,sc){
 if(t==1&&ROOMM.has(M)&&CUST.o_room_wall_a){const h=M.m.length,w=M.m[0].length;if(x<0||y<0||x>=w||y>=h||(x&&y))return;const k=CUST.o_room_wall_b&&hash(x+3,y+5)<.34?'o_room_wall_b':'o_room_wall_a';return A(c,k,cx,cy,sc*1.12,!x&&y>0)}
 if(t==1&&M.cave&&!ROOMM.has(M)&&CUST.o_cave_rock_a){const r=hash(x*5+3,y*7+1),k=r<.06&&CUST.o_cave_rock_b?'o_cave_rock_b':r<.13&&CUST.o_cave_rock_c?'o_cave_rock_c':'o_cave_rock_a';return A(c,k,cx,cy,sc*(.74+hash(x,y)*.24),hash(y+2,x+9)<.5)}
 return o0(c,M,t,x,y,cx,cy,sc)}}

// 타격 효과 그림: 가로 4칸 띠(1024×256). 주인공 fx_slash, 펫과 짐승 fx_claw, 속성 기술 fx_el_<earth|water|fire|wind>. 없으면 전과 같이 코드로 그린다
for(const k of['fx_slash','fx_claw','fx_el_earth','fx_el_water','fx_el_fire','fx_el_wind'])UIT[k]=['i',1024,256];
const FXEL={땅:'fx_el_earth',물:'fx_el_water',불:'fx_el_fire',바람:'fx_el_wind'};
function fxStrip(id,b,z,k){const q=UISK[id];if(!q||k<0||k>=1)return false;const im=q.im,w=im.naturalWidth/4,h=im.naturalHeight,i=Math.min(3,Math.floor(k*4)),s=78*z;g.save();g.imageSmoothingEnabled=true;g.drawImage(im,i*w,0,w,h,b.x-s/2,b.y-28*z-s/2,s,s);g.restore();return true}
window.FXHIT=(f,b,k,z)=>fxStrip(f.by&&!f.by.hero?'fx_claw':'fx_slash',b,z,k);
{const b0=burst;burst=function(f,tm){if(!fxStrip(FXEL[f.el],bx(f.u),(f.u.hero?1:SP[f.u.id].z)*1.25,(tm-f.t0)/620))b0(f,tm)}}

// 아래 단추 줄의 「도감」 그림(icon_dex): 인터페이스 그림을 읽은 뒤에 바꿔 끼운다
UIT.icon_dex=['c',96,96];
{const u0=uiFresh;uiFresh=function(){u0();try{const v=$('bsp');if(v&&UISK.chip&&!v.classList.contains('chip')){v.style.cssText='position:absolute;left:calc(8px + var(--sl,0px));top:8px;z-index:3;font:400 13px Jua,sans-serif;min-height:34px;padding:0 9px;white-space:nowrap;cursor:pointer';v.classList.add('chip')}}catch(e){}try{const o=$('b3')&&$('b3').firstElementChild;if(o&&UISK.icon_dex)o.replaceWith(uiIco('icon_dex','',30))}catch(e){}}}

// 애칭: V35.petInfo 에 적힌 종은 길들이거나 받았을 때 애칭이 첫 이름이 된다 (빛나는 개체는 "빛나는 ○○" 그대로)
const PINFO=V35.petInfo||{},nickOn=m=>{if(m&&PINFO[m.id]&&PINFO[m.id].nk&&!m.shy&&!m.name)m.name=PINFO[m.id].nk;return m};
{const g0=petGive;petGive=function(id,lv,shy){const r=g0(id,lv,shy);if(r)nickOn(r.m);return r}}
{const t0=tamed;tamed=function(t){return nickOn(t0(t))}}

// 이벤트 띠 그림: 이벤트 도전과 선물 줄 위에 놓는다 (pic 에 인터페이스 그림 ID)
UIT.banner_brothers=['i',900,300];
function evPic(box,id){const q=id&&UISK[id];if(!q)return;const i=document.createElement('img');i.src=q.src;i.alt='';i.draggable=false;i.style.cssText='display:block;width:min(100%,390px);margin:8px auto 0';box.append(i)}

// 이 종에 그 동작의 그림이 있는지 (전투에서 매 프레임 부르므로 종마다 한 번만 센다. 그림이 바뀌면 다시 센다)
const PACTC=new Map;window.PACT=(id,act)=>{const q=CUST[id];if(!q)return false;const k=id+act,v=PACTC.get(k);if(v&&v[0]===q&&v[1]===q.fr.length)return v[2];const r=q.act.some((a,i)=>a==act&&q.fr[i]&&q.map[i]);PACTC.set(k,[q,q.fr.length,r]);return r};

// 줄거리 3장 신수의 시련: 어디로 가야 하는지 목표 글과 노란 화살표로 알려 준다 (전에는 이 단계에서만 화살표가 없었다). 증표가 없는 신수를 권장 레벨 순서로
const nextSac=()=>SACRED.find(k=>BOSS[k]&&!S.fl['tk_'+k]);
{const g0=chGoal;chGoal=function(){const k=S.ch==11&&nextSac();return k?`[3장] 네 신수의 시련 (증표 ${tokN()}/${SACRED.length}). 다음은 ${BOSS[k].n}: ${BOSS[k].where} (권장 ${BOSS[k].rec})`:g0()}}
{const t0=chTarget;chTarget=function(){const k=S.ch==11&&nextSac();return k&&W34.npc['b_'+k]||t0()}}
