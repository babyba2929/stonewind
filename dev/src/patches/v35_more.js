/* ---------- v3.5 더 즐길 거리: 기술서, 알 부화, 필드 보스, 투기장 (2026-12-25) ----------
 값은 game/data/v35_data.js (books, bookShop, egg, fboss, arena). 저장은 S.fl:
  eggs 품고 있는 알 [{r:등급, n:남은 걸음, z:얻은 지역}] · egn 부화시킨 수 · bkn 기술서를 쓴 수 · fb_<지역> 필드 보스가 다시 나타날 걸음 · fk_<지역> 물리친 적 있음 · ar 투기장에서 이긴 상대 수 */

/* ----- 기술서 -----
 도구(ITEM)로 들어간다. 「가방」에서 펫에게 쓰면 그 펫의 기술 한 칸(p.xs = [이름, 종류])에 적힌다. 싸움 중에는 쓸 수 없다 */
for(const k in V35.books||{}){const b=V35.books[k];if(KIND[b.book[1]])ITEM[k]={n:b.n,d:`펫에게 「${b.book[0]}」 기술을 가르친다 · ${KIND[b.book[1]].d}`,p:b.p||0,book:b.book,nb:1,pic:'feather'}}
for(const k in V35.bookShop||{})if(V34.shop&&V34.shop[k]){V34.shop[k].item=[...(V34.shop[k].item||[]),...V35.bookShop[k].filter(b=>ITEM[b]&&ITEM[b].p>0)]}
{const u0=useItem;useItem=function(k,u){const I=ITEM[k]||{};if(!I.book)return u0(k,u);if(u.hero)return'나루는 기술서로 배울 수 없다. 펫에게 쓰자.';
  if(skills(u).some(q=>q[0]==I.book[0]))return`${nm(u)}${j(nm(u),'은','는')} 이미 「${I.book[0]}」${j(I.book[0],'을','를')} 알고 있다.`;
  const old=u.xs&&u.xs[0];u.xs=[I.book[0],I.book[1]];S.inv[k]--;S.fl.bkn=(S.fl.bkn|0)+1;snd('level');return`${nm(u)}${j(nm(u),'이','가')} 「${I.book[0]}」${j(I.book[0],'을','를')} 배웠다!${old?` (「${old}」 대신)`:''} ${KIND[I.book[1]].d}.`}}

/* ----- 알 -----
 싸움에서 이기거나 길에서 줍거나 보상으로 얻는다. 품고 걸으면 부화해 펫이 된다 (얻은 지역에 사는 종, 귀한 알은 그 지역의 가장 귀한 종) */
const EGG=V35.egg||{max:3,steps:[0,300,500,800],shiny:[0,.08,.15,1],drop:0,rare:.2},EGGN=['','알','귀한 알','빛나는 알'];
const eggs=()=>Array.isArray(S.fl.eggs)?S.fl.eggs:(S.fl.eggs=[]),eggZone=()=>MAPS[S.map]&&MAPS[S.map].enc?S.map:(TWZ[Math.min(TWZ.length-1,Math.floor(S.hero.lv/4.5))]||TWZ[0]);
// 알을 하나 얻는다. 자리가 없으면 조개로 바꿔 준다. 알림에 쓸 글을 돌려준다
function eggAdd(r=1){r=Math.max(1,Math.min(3,r|0));const E=eggs();if(E.length>=EGG.max){const v=r*150;S.sh+=v;return`${EGGN[r]} (품을 자리가 없어 조개 ${v}개로 바꿨다)`}E.push({r,n:EGG.steps[r],z:eggZone()});return`${EGGN[r]} (${EGG.steps[r]}걸음 품으면 부화한다)`}
function eggHatch(e){const A=(MAPS[e.z]&&MAPS[e.z].enc||MAPS[TWZ[0]].enc).t.map(q=>q[0]).filter(k=>SP[k]&&k!='lord'),top=Math.max(...A.map(rar)),P=e.r>=2?A.filter(k=>rar(k)==top):A,id=pick(P.length?P:A),lv=Math.max(3,Math.round(S.hero.lv*.6)),q=petGive(id,lv,Math.random()<EGG.shiny[e.r]);
 if(q){S.fl.egn=(S.fl.egn|0)+1;snd('catch');toast(`알이 부화했다! ${nm(q.m)} Lv${lv}${j(nm(q.m),'이','가')} 태어났다.${q.box?' (보관소로 갔다)':''}`,4200)}return!!q}
// 한 걸음마다: 맨 앞의 알부터 품는다. 다 품었는데 펫 자리가 없으면 기다린다
function eggStep(){const E=eggs();if(!E.length||B)return;const e=E[0];if(e.n>0){e.n--;if(e.n>0)return}if(petFree()<1){if(!e.w){e.w=1;toast('알이 부화하려 한다! 펫을 둘 자리를 비워 주자. (조련사나 여관의 보관소)',3600)}return}if(eggHatch(e)){E.shift();save()}}
{const g0=gather;gather=function(){g0();try{eggStep()}catch(e){}}}
// 보상 표의 egg:[등급, …]
{const r0=rwd;rwd=function(r){const t=r0(r),out=t?[t]:[];for(const g of(r&&r.egg)||[])out.push(eggAdd(g));return out.join(', ')}}
const rw36Txt=r=>rw35Txt(r);
// 싸움에서 이기면 가끔 알이 나온다 (돌탑, 이벤트, 투기장 제외)
{const w0=winExtra;winExtra=function(o){const ex=w0(o);try{if(B&&!B.test&&!B.opt.soft&&Math.random()<(EGG.drop||0)*(B.boss?4:1))ex.push(['알',eggAdd(Math.random()<EGG.rare?2:1)])}catch(e){}return ex}}

/* ----- 필드 보스 -----
 지역마다 그 지역의 가장 귀한 종이 크게 나타나 한자리에 서 있다 (지도에 이름이 보인다). 물리치면 한동안 사라졌다가 다시 나타난다 */
const FB=V35.fboss||{zones:[]},fbUp=z=>(S.fl['fb_'+z]|0)<=S.steps;
function fbMake(z){const A=MAPS[z].enc,top=Math.max(...A.t.map(e=>rar(e[0]))),id=A.t.filter(e=>rar(e[0])==top).map(e=>e[0])[0],lv=Math.min(LVMAX,A.lv[1]+(FB.lv||3));return{id,lv}}
async function fbTalk(z){const{id,lv}=fbMake(z),n='거대한 '+SP[id].n;await talk([`${n}${j(n,'이','가')} 길을 막고 서 있다. 이 지역의 터줏대감이다. (Lv${lv} · 권장 Lv${lv}~${lv+3})`]);if(await choose(['싸운다','물러난다'])!=0)return;
 const b=mk(id,lv);b.t={hp:FB.hp||2.6,atk:FB.atk||1.12};b.name=n;b.hp=st(b).mhp;let won=false;
 await battle([b],true,{id:'fb',soft:1,area:z,bp:twBp(lv),bz:2.1,intro:`${n}${j(n,'이','가')} 땅을 울리며 달려든다!`,nocap:'터줏대감은 길들일 수 없다.',onWin:async()=>{won=true}});mode='talk';ui();
 if(!won){await talk(['밀려났다… 정신을 차려 보니 기운이 돌아와 있다. (잃은 것은 없다)']);return}
 S.fl['fb_'+z]=S.steps+(FB.respawn||500);S.fl['fk_'+z]=1;const el=EST[ZEL[z]],R={sh:lv*30,mat:el?[[el,1]]:[]};if(Math.random()<(FB.book||0)&&(FB.books||[]).length)R.item=[[pick(FB.books.filter(k=>ITEM[k])),1]];if(Math.random()<(FB.egg||0))R.egg=[2];
 const L=[`${n}${j(n,'을','를')} 물리쳤다!`,'얻은 것: '+rwd(R)];for(const a of achNew())L.push(`업적 「${a[1]}」 달성! 「이벤트 → 업적」에서 보상을 받자.`);L.push(`${n}${j(n,'은','는')} 숲으로 물러났다. ${FB.respawn||500}걸음쯤 뒤에 다시 나타난다.`);save();hud();await talk(L)}
if(W34.ok)(FB.zones||[]).forEach((z,i)=>{if(!MAPS[z]||!MAPS[z].enc)return;const at=zspot(z,.28+.09*(i%5));if(!at)return;const{id}=fbMake(z),n={x:at[0],y:at[1],n:'거대한 '+SP[id].n,mon:id,ms:1.55,f:()=>fbTalk(z),hide:()=>!fbUp(z),v34:'fbz_'+z};LNPC.push(n);W34.npc[n.v34]=n});

/* ----- 투기장 -----
 돌바람 마을의 투기장지기 불끈. 조련사를 차례로 이겨 올라간다. 싸움 앞뒤로 기운을 채워 준다. 져도 잃는 것은 없다 */
const ARN=V35.arena||[];
async function arenaFight(i){const T=ARN[i],foes=T.team.filter(k=>SP[k]).map(k=>{const f=mk(k,Math.min(LVMAX,T.lv));f.w=1;{const A=V35.arenaT||{hp:[1.15,.03],atk:[1,.01]};f.t={hp:A.hp[0]+i*A.hp[1],atk:A.atk[0]+i*A.atk[1]}}f.hp=st(f).mhp;return f});healAll();
 const r=await battle(foes,false,{soft:1,nc:1,area:TWZ[Math.min(TWZ.length-1,Math.floor(T.lv/4.5))],nocap:'남의 펫은 길들일 수 없다.',intro:`${T.n}${j(T.n,'이','가')} 승부를 걸어왔다! (펫 ${foes.length}마리 · Lv${T.lv})`});mode='talk';ui();healAll();hud();
 if(r!='win'){await talk([r=='lose'?`${T.n}에게 졌다. 불끈: 괜찮아, 다시 준비해서 오라고! (잃은 것은 없다)`:'승부를 그만두었다.']);return false}
 const first=i>=(S.fl.ar|0),L=[`${T.n}${j(T.n,'을','를')} 이겼다!`];if(first){S.fl.ar=i+1;L.push('승리 보상: '+rwd(T.rw));if(i+1<ARN.length)L.push(`다음 상대: ${ARN[i+1].n} (Lv${ARN[i+1].lv})`);else L.push('불끈: 투기장의 주인이 바뀌었군! 네가 대륙 제일의 조련사다!')}else{const v=T.lv*12;S.sh+=v;L.push(`다시 이긴 보상: 조개 ${v}개`)}
 for(const a of achNew())L.push(`업적 「${a[1]}」 달성! 「이벤트 → 업적」에서 보상을 받자.`);save();hud();await talk(L);return true}
async function arena35(){S.fl.arv=1;for(;;){const w=Math.min(ARN.length,S.fl.ar|0),nx=ARN[w];
  log(`불끈: 여기는 조련사들이 실력을 겨루는 투기장이다! 싸움 앞뒤로 기운은 내가 채워 주지.\n이긴 상대 ${w} / ${ARN.length}${nx?` · 다음 상대: ${nx.n} (Lv${nx.lv}, 펫 ${nx.team.length}마리)`:' · 투기장의 주인'}`);
  const o=[];if(nx)o.push('도전한다');if(w>0)o.push('이긴 상대와 다시 겨룬다');o.push('상대와 보상 보기','나간다');const t=o[await choose(o)];
  if(t=='나간다'||t==null)return;
  if(t=='도전한다'){if(!S.pets.length){await talk(['불끈: 펫도 없이 투기장에 서겠다고? 먼저 짐승을 길들이고 오라고.']);continue}await arenaFight(w)}
  else if(t=='이긴 상대와 다시 겨룬다'){log('누구와 다시 겨룰까?');const k=await choose([...ARN.slice(0,w).map(T=>`${T.n} Lv${T.lv}`),'뒤로']);if(k>=0&&k<w)await arenaFight(k)}
  else await talk([ARN.map((T,i)=>`${i+1}. ${i<=w?T.n:'???'} Lv${T.lv}${i<w?' ✔':` · ${rw36Txt(T.rw)}`}`).slice(Math.max(0,w-2),w+4).join('\n')])}}
if(W34.ok){const V=hubAt('start');PALS.arena={k:'guard',skin:'#b97b55',fur:'#a8452f',spot:'#f7eeda',hair:'#2a1a12'};addNpc34('arena','투기장지기 불끈','arena',spot(V[0]+11,V[1]+9,0,12),arena35)}
{const m0=marks;marks=function(){const o=m0();if(!S.fl.arv&&S.pets.length&&!o.has('투기장지기 불끈'))o.set('투기장지기 불끈','new');return o}}

/* ----- 마을 건물 안: 병원, 상점, 은행, 족장의 집 -----
 돌바람 마을의 집 네 채에 들어갈 수 있다. 문 앞 칸(이름표가 떠 있다)을 밟으면 안으로, 안에서 아래쪽 문을 밟으면 밖으로 나온다.
 안은 작은 방 지도(MAPS.b_…)이고 사람이 한두 명 있다. 집의 자리(대륙 칸)는 V35.bld, 문 칸은 집 아래쪽에서 걸을 수 있는 가장 가까운 칸으로 잡는다 */
const BLD=V35.bld||{},BLDN={};
// 방 지도: 돌벽(1)으로 둘러싸인 w×h 칸. 바닥은 길(4, 나무 바닥 무늬), 문은 아래쪽 벽 가운데. 돌집 안이라 굴과 같은 방식으로 그린다
function roomMap(w,h,deco=[]){const m=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>(x==0||y==0||x==w-1||y==h-1)?1:4));m[h-1][w>>1]=4;for(const[x,y,t]of deco)if(m[y]&&m[y][x]===4)m[y][x]=t;return m}
// 문 앞 칸에는 굴 입구 그림을 그리지 않는다 (집 그림에 문이 있고, 나가는 길 표시와 이름은 게임이 알아서 띄운다)
function bldDoor(cx,cy,id){}
// 은행: 조개를 맡기고 찾는다. 맡긴 조개는 싸움에서 져도 줄지 않는다
async function bank35(){for(;;){const b=S.fl.bank|0;log(`은행지기 조약돌: 조개를 맡아 드려요. 맡긴 조개는 싸움에서 져도 줄지 않아요.\n가진 조개 ${S.sh} · 맡긴 조개 ${b}`);const i=await choose([{t:'맡긴다',dis:S.sh<1},{t:'찾는다',dis:b<1},'나간다']);if(i!=0&&i!=1)return;
  const have=i==0?S.sh:b,A=[100,500,1000,5000].filter(v=>v<have);log(i==0?'얼마나 맡길까?':'얼마나 찾을까?');const k=await choose([...A.map(v=>`${v}개`),`전부 (${have}개)`,'뒤로']);if(k<0||k>A.length)continue;const v=k==A.length?have:A[k];
  if(i==0){S.sh-=v;S.fl.bank=b+v}else{S.sh+=v;S.fl.bank=b-v}snd('buy');save();hud();await talk([i==0?`조개 ${v}개를 맡겼다. (맡긴 조개 ${S.fl.bank})`:`조개 ${v}개를 찾았다. (가진 조개 ${S.sh})`])}}
/* 가구: 코드로 그린 임시 모양 (전용 그림이 오면 obDraw 대신 그 그림을 쓰면 된다). 방 안의 물체(ob)로 놓이고 지나갈 수 없다 */
const FURN={
 bed:(c,x,y)=>{c.fillStyle='#7a5230';c.beginPath();c.moveTo(x-26,y-2);c.lineTo(x,y-15);c.lineTo(x+26,y-2);c.lineTo(x,y+11);c.closePath();c.fill();c.stroke();c.fillStyle='#e9dcc0';c.beginPath();c.moveTo(x-22,y-6);c.lineTo(x,y-17);c.lineTo(x+22,y-6);c.lineTo(x,y+5);c.closePath();c.fill();c.stroke();
  c.fillStyle='#c2573a';c.beginPath();c.moveTo(x-22,y-6);c.lineTo(x-6,y-14);c.lineTo(x+16,y-3);c.lineTo(x,y+5);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(x+11,y-11,7,4,-.45,0,7);c.fill();c.stroke()},
 shelf:(c,x,y)=>{c.fillStyle='#6b4426';c.fillRect(x-17,y-44,34,46);c.strokeRect(x-17,y-44,34,46);c.fillStyle='#3a2416';for(const yy of[-40,-26,-12])c.fillRect(x-14,y+yy,28,11);
  const J=['#c2573a','#e2bd84','#4aa3d8','#8fd05a','#e9a02f','#b9824a'];for(let i=0;i<6;i++){c.fillStyle=J[i];c.beginPath();c.arc(x-9+(i%3)*9,y-33+Math.floor(i/3)*14,3.4,0,7);c.fill()}c.fillStyle='#8a5a2c';c.fillRect(x-19,y-47,38,5);c.strokeRect(x-19,y-47,38,5)},
 counter:(c,x,y)=>{c.fillStyle='#8a5a2c';c.beginPath();c.moveTo(x-28,y-12);c.lineTo(x,y-26);c.lineTo(x+28,y-12);c.lineTo(x,y+2);c.closePath();c.fill();c.stroke();c.fillStyle='#5a3a1e';c.beginPath();c.moveTo(x-28,y-12);c.lineTo(x,y+2);c.lineTo(x,y+13);c.lineTo(x-28,y-1);c.closePath();c.fill();c.stroke();
  c.fillStyle='#6b4426';c.beginPath();c.moveTo(x+28,y-12);c.lineTo(x,y+2);c.lineTo(x,y+13);c.lineTo(x+28,y-1);c.closePath();c.fill();c.stroke()},
 vault:(c,x,y)=>{c.fillStyle='#8f867a';c.fillRect(x-17,y-34,34,36);c.strokeRect(x-17,y-34,34,36);c.fillStyle='#6b635a';c.fillRect(x-12,y-29,24,26);c.strokeRect(x-12,y-29,24,26);c.fillStyle='#ffd98a';c.beginPath();c.arc(x,y-16,6,0,7);c.fill();c.stroke();c.fillStyle='#7a4a00';c.fillRect(x-1,y-21,2,10);c.fillRect(x-5,y-17,10,2)},
 hearth:(c,x,y,tm)=>{c.fillStyle='#6b635a';for(let i=0;i<7;i++){const a=i/7*6.283;c.beginPath();c.ellipse(x+Math.cos(a)*15,y-3+Math.sin(a)*7,6,4,0,0,7);c.fill();c.stroke()}const f=Math.sin(tm/110)*2;c.fillStyle='#e2552d';c.beginPath();c.moveTo(x-9,y-3);c.quadraticCurveTo(x-7,y-20-f,x,y-27-f);c.quadraticCurveTo(x+7,y-20+f,x+9,y-3);c.fill();
  c.fillStyle='#ffd23f';c.beginPath();c.moveTo(x-5,y-3);c.quadraticCurveTo(x-3,y-13+f,x,y-17+f);c.quadraticCurveTo(x+3,y-13-f,x+5,y-3);c.fill()},
 table:(c,x,y)=>{c.fillStyle='#5a3a1e';c.fillRect(x-2,y-12,4,13);c.fillStyle='#a8743c';c.beginPath();c.ellipse(x,y-13,19,10,0,0,7);c.fill();c.stroke();c.fillStyle='#e9dcc0';c.beginPath();c.ellipse(x-5,y-14,5,3,0,0,7);c.fill();c.stroke();c.fillStyle='#c2573a';c.beginPath();c.arc(x+6,y-14,3,0,7);c.fill()}};
{const o0=obDraw;obDraw=function(c,n,x,y,tm){const f=FURN[n.ob];if(!f)return o0(c,n,x,y,tm);c.save();c.lineWidth=1.4;c.strokeStyle='#2b1a10';c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y+3,22,9,0,0,7);c.fill();f(c,x,y,tm,n);c.restore()}}
const FSAY={bed:'푹신한 짚 침대다.',shelf:'약초 단지와 물건이 가지런히 놓여 있다.',counter:'잘 닦인 나무 계산대다.',vault:'단단한 돌 금고다. 조개가 가득 들어 있는 것 같다.',hearth:'화덕의 불이 따뜻하다.',table:'나무 탁자에 그릇이 놓여 있다.'};
if(W34.ok&&LAND){const P=(k,skin,fur,hair)=>({k,skin,fur,spot:'#f7eeda',hair});
 // 방의 종류마다: 크기, 가구 [x, y, 종류], 사람을 만드는 함수 (b: 그 건물의 설정)
 const heal=who=>async()=>{await talk([`${who}: 어서 오세요. 다친 곳을 봐 드릴게요.`]);healAll();snd('heal');await talk(['나루와 동료들이 모두 기운을 되찾았다! (쓰러진 동료도 일어났다)',`${who}: 치료는 언제든 그냥 해 드려요. 무리하지 마세요.`]);save();hud()};
 const ROOMS={
  hospital:{n:'병원',w:9,h:8,furn:[[1,2,'bed'],[1,4,'bed'],[7,2,'bed'],[6,1,'shelf'],[2,1,'shelf'],[7,5,'hearth']],npcs:b=>{const w=(b.who||'의원 새벽'),nm0=w.split(' ').pop();return[{x:4,y:2,n:w,p:P('healer','#eab890','#f1efe6','#3a2418'),f:heal(nm0)}]}},
  store:{n:'상점',w:9,h:8,furn:[[2,1,'shelf'],[3,1,'shelf'],[5,1,'shelf'],[6,1,'shelf'],[2,3,'counter'],[6,3,'counter'],[1,5,'table']],npcs:b=>{const w=(b.who||'점원 다솜'),nm0=w.split(' ').pop();return[{x:4,y:2,n:w,p:P('stall','#d9a57c','#b9824a','#5a2e1a'),f:async()=>{await talk([`${nm0}: 어서 오세요! 도구와 장비는 여기서 다 살 수 있어요. 안 쓰는 물건은 팔아도 돼요.`]);await shop34(b.shop||'village')}}]}},
  bank:{n:'은행',w:9,h:8,furn:[[2,1,'vault'],[3,1,'vault'],[5,1,'vault'],[6,1,'vault'],[2,3,'counter'],[6,3,'counter']],npcs:b=>[{x:4,y:2,n:b.who||'은행지기 조약돌',p:P('guard','#c98f66','#4a6a8a','#2b1a10'),f:()=>bank35()}]},
  chief:{n:'족장의 집',w:11,h:9,furn:[[1,1,'bed'],[1,3,'bed'],[9,1,'shelf'],[8,1,'shelf'],[5,4,'hearth'],[9,6,'table']],npcs:b=>[
   {x:3,y:3,n:'족장의 손녀 이슬',p:P('kid','#eab890','#c2573a','#6a3a1e'),f:async()=>{const L=['이슬: 어서 와, 나루! 여기는 족장님 댁이야. 할아버지는 늘 집 앞에 나와 계셔.',`이슬: 지금 할 일은 이거야. 「${goal()}」`];if(!S.fl.chg){S.fl.chg=1;L.push('이슬: 참, 이건 할아버지가 나루에게 주라고 하신 거야.\n얻은 것: '+rwd({sh:200,item:[['big',2],['lure',1]]}))}else L.push('이슬: 다치면 병원, 물건은 상점, 조개는 은행에 맡기면 돼. 모두 마을 안에 있어.');await talk(L);save();hud()}},
   {x:7,y:3,n:'족장의 아내 달님',p:P('stall','#e0b090','#7a5a9a','#d8d8d8'),f:async()=>{await talk(['달님: 먼 길 다니느라 고생이 많구나. 여기서 쉬었다 가렴.']);healAll();snd('heal');await talk(['따뜻한 자리에서 푹 쉬었다. 나루와 동료들이 모두 기운을 되찾았다!']);save();hud()}}]}};
 for(const k in BLD){const b=BLD[k],R=b&&ROOMS[b.room||k];if(!R)continue;const free=(x,y)=>{const t=LAND.m[y]?.[x];return(t===0||t===4)&&!LNPC.some(n=>n.x==x&&n.y==y)&&!LANDX.some(e=>e.x==x&&e.y==y)};
  const d=b.door||[[0,1],[0,2],[-1,2],[1,2],[-1,1],[1,1],[0,3],[-1,3],[1,3]].map(([dx,dy])=>[b.at[0]+dx,b.at[1]+dy]).find(([x,y])=>free(x,y));if(!d)continue;
  const out=[[0,1],[-1,1],[1,1],[0,2],[-1,0],[1,0]].map(([dx,dy])=>[d[0]+dx,d[1]+dy]).find(([x,y])=>free(x,y)&&!(x==d[0]&&y==d[1]))||landNear(d[0],d[1]+1),id='b_'+k,dx=R.w>>1,name=b.n||R.n;
  const M=MAPS[id]={n:name,m:roomMap(R.w,R.h),gr:'#8a6a48',gr2:'#8a6a48',mix:1.5,pc:'#b08a5c',tx:b.tx||['stone','stone','plank','lava'],cave:1,bgm:'village',npcs:R.npcs(b),exits:[{x:dx,y:R.h-1,to:'village',tx:out[0],ty:out[1]}],room:1};
  R.furn.forEach(([x,y,kind],i)=>{if(!M.npcs.some(n=>n.x==x&&n.y==y))M.npcs.push({x,y,n:'',ob:kind,f:()=>talk([FSAY[kind]||'']),v34:id+'_f'+i})});
  LANDX.push({x:d[0],y:d[1],to:id,tx:dx,ty:R.h-2});DOORAT.set(d[1]*LAND.w+d[0],id);BLDN[id]=name}}

/* ----- 업적 추가, 이벤트 창의 알 목록 ----- */
ACH.push(['fb','터줏대감 사냥꾼','필드 보스를 지역마다 한 번씩 물리치기',()=>(FB.zones||[]).filter(z=>S.fl['fk_'+z]).length,()=>(FB.zones||[]).length],
 ['ar6','떠오르는 조련사','투기장에서 6명 이기기',()=>S.fl.ar|0,6],['ar12','투기장의 주인','투기장의 조련사를 모두 이기기',()=>S.fl.ar|0,()=>ARN.length],
 ['eg5','알 품는 사람','알 5개 부화시키기',()=>S.fl.egn|0,5],['bk3','가르치는 재미','기술서를 3번 쓰기',()=>S.fl.bkn|0,3]);
// 「이벤트 → 펫 선물」 맨 위에 품고 있는 알을 보여 준다 (eventWin 이 부른다)
function eggLines(box){const E=eggs(),p=mkEl('p',E.length?`품고 있는 알 ${E.length}/${EGG.max} · `+E.map((e,i)=>`${EGGN[e.r]}${i==0?(e.n>0?` (부화까지 ${e.n}걸음)`:' (부화 준비 끝: 펫 자리 필요)'):' (기다리는 중)'}`).join(', '):'품고 있는 알이 없다. 알은 싸움에서 이기거나 길에서 줍거나, 투기장과 필드 보스의 보상으로 얻는다.','note');p.style.margin='4px 0';box.append(p)}
