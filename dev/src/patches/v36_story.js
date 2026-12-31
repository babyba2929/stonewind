/* ---------- v3.6 하얀숨 대륙의 이야기: 4장 「하얀숨의 온기」, 보스 셋, 부탁, 상자와 캐는 자리, 자동 퀘스트 ----------
   첫 대륙의 1~3장(S.q, S.ch)과 따로 간다. 하얀숨 대륙에 있을 때는 목표 창, 노란 화살표, 자동 퀘스트가 4장을 가리키고, 돌바람 대륙으로 돌아가면 전처럼 1~3장을 가리킨다.
   S.fl.n4: 0 족장 1 온천지기 온새 2 눈꽃 모으기 3 솔눈 숲 짐승 8마리 4 썰매꾼 미끌 5 김뿜는 등딱지 6 샘 셋 데우기 7 온새에게 8 빙하의 주인 9 이야기꾼 별누리 10 오로라새 11 족장 12 끝
   그 밖의 저장: S.fl.n4k 솔눈 숲에서 물리친 수, sp_<샘> 데운 샘, bw_/bs_<보스>, S.sq.n_* 부탁, sk_<부탁> 부탁으로 센 수, bth 온천욕을 한 날짜, fb_/fk_<지역> 필드 보스 */
const n4=()=>S.fl.n4|0,warm36=()=>S.fl&&n4()>=8?1.15:.62,SPR36=['sp_pine','sp_lake','sp_glacier'],SPRN={sp_pine:'숲의 샘',sp_lake:'호수의 샘',sp_glacier:'빙하의 샘'},sprN=()=>SPR36.filter(k=>S.fl[k]).length;
if(C2)MAPS.aurora.lock=()=>n4()<9;
if(C2)Object.assign(ZEL,{snow:'바람',pine:'땅',icelake:'물',steam:'불',glacier:'물',icecave:'물',aurora:'바람'});

/* ----- 보스 ----- up: 나루가 권장 레벨보다 많이 자랐으면 이만큼까지 따라 자란다 (다 키운 뒤에 와도 싱겁지 않게) */
if(C2)Object.assign(BOSS,{
 steam:{n:'김뿜는 등딱지',sp:'steamback',lv:20,up:14,rec:'Lv19~22',where:'김나는 골짜기 안쪽',t:{hp:2.7,atk:1.22},bz:2.1,intro:'땅이 들썩이더니 산만 한 등딱지가 김을 뿜으며 일어섰다!',hint:'뜨거운 김으로 모두를 데이게 하고 등딱지로 버틴다. HP가 반 아래면 온천물로 몸을 다스린다. 지 속성이 잘 듣는다.',
  bp:{sk:[{kind:'atk',w:2},{n:'뜨거운 김',kind:'all',m:.85,fx:'poison',w:2},{n:'등딱지 짓누르기',kind:'one',m:1.8,w:2},{n:'웅크리기',kind:'buff',fx:'wall',w:1}],phase:[{hp:.5,msg:'김뿜는 등딱지가 온천물을 끼얹어 상처를 다스린다!',heal:.12}]},
  first:{sh:700,mat:[['warmstone',3],['e_fire',1]],gear:[['acc','steamshell']]},again:[.35,{mat:[['warmstone',2]],sh:260}]},
 ice:{n:'빙하의 주인',sp:'icelord',lv:28,up:14,rec:'Lv27~30',where:'얼음 굴 가장 안쪽',t:{hp:1.28,atk:.82},bz:2.3,intro:'얼음벽이 갈라지며 빙하의 주인이 눈을 떴다!',hint:'얼음 숨결로 모두를 얼리고, 숨을 모은 다음 차례에 큰 고드름을 떨어뜨린다. 그 차례에는 방어하자. 지 속성이 잘 듣는다.',
  bp:{sk:[{kind:'atk',w:2},{n:'얼음 숨결',kind:'all',m:.95,fx:'weak',w:3},{n:'고드름 떨구기',kind:'one',m:2.3,charge:'천장의 고드름이 흔들린다… 다음 차례에 큰 공격이 온다!',w:2},{n:'꼬리 후려치기',kind:'one',m:1.5,fx:'brk',w:1}],phase:[{hp:.45,msg:'빙하의 주인을 눈보라가 감쌌다! 공격이 거세진다.',fx:'up',t:5}]},
  first:{sh:1400,mat:[['iceshard',6],['e_water',2]],gear:[['acc','glacierring']]},again:[.35,{mat:[['iceshard',3]],sh:420,gear:[['wep','glacieraxe']]}]},
 aurora:{n:'오로라새',sp:'aurorabird',lv:32,up:14,rec:'Lv31~34',where:'오로라 언덕 꼭대기의 빛 둥지',t:{hp:2.5,atk:.55},bz:2,cap:1,intro:'빛의 커튼이 걷히고 오로라새가 날개를 펼쳤다!',hint:'빠르고 두 번 움직인다. 졸음 빛으로 재우고 날갯짓으로 모두를 친다. 화 속성이 잘 듣는다.',
  bp:{acts:2,sk:[{kind:'atk',w:2},{n:'빛의 날갯짓',kind:'all',m:.85,w:2},{n:'졸음 빛',kind:'one',m:.7,fx:'sleep',w:1},{n:'별똥 내리꽂기',kind:'one',m:1.45,w:2}],phase:[{hp:.4,msg:'오로라새의 깃이 눈부시게 빛난다! 공격이 거세진다.',fx:'up',t:5}]},
  first:{sh:2000,mat:[['aurorashard',5],['core',1]],gear:[['acc','aurorafeather']]},again:[.5,{mat:[['aurorashard',3]],sh:600}]}});
for(const k of['steam','ice','aurora'])if(BOSS[k]&&!SP[BOSS[k].sp])delete BOSS[k];

/* ----- 줄거리 4장 ----- */
function w4Goal(){const c=S.fl.n4;if(c==null)return'돌바람 마을의 새 석상이 하얗게 빛난다. 눌러 보자.';const b=k=>BOSS[k]?`${BOSS[k].where} (권장 ${BOSS[k].rec})`:'';
 return c==0?'[4장] 모락 마을의 족장 한결에게 말을 걸어 보자.':c==1?'[4장] 온천가의 온천지기 온새를 찾아가자.':c==2?(matN('snowbloom')>=5?'[4장] 눈꽃을 다 모았다. 온새에게 가져다주자.':`[4장] 눈꽃 벌판에서 눈꽃을 모으자. (${Math.min(5,matN('snowbloom'))}/5) 반짝이는 자리에서 캐거나 짐승이 떨어뜨린다.`):
 c==3?((S.fl.n4k|0)>=8?'[4장] 숲이 조용해졌다. 온새에게 알리자.':`[4장] 솔눈 숲에서 샘길을 막는 짐승을 물리치자. (${Math.min(8,S.fl.n4k|0)}/8) 권장 Lv13~16`):c==4?'[4장] 거울 호수의 썰매꾼 미끌을 찾아가자.':c==5?`[4장] 김뿜는 등딱지에게서 온기돌을 얻자. ${b('steam')}`:
 c==6?`[4장] 온기돌로 얼어붙은 샘 셋을 데우자. (${sprN()}/3) 다음: ${SPRN[SPR36.find(k=>!S.fl[k])]||'온새에게'}`:c==7?'[4장] 샘 셋이 모두 녹았다. 모락 마을의 온새에게 돌아가자.':c==8?`[4장] 추위를 몰고 오는 빙하의 주인을 잠재우자. ${b('ice')}`:c==9?'[4장] 눈보라가 걷혔다. 오로라 언덕의 이야기꾼 별누리를 찾아가자. (권장 Lv28 이상)':
 c==10?`[4장] 빛 둥지의 오로라새에게 인정받자. ${b('aurora')}`:c==11?'[4장] 모락 마을의 족장 한결에게 돌아가자.':'하얀숨 대륙에 온기가 돌아왔다. 오로라새에게 다시 도전하고, 눈 나라 짐승들과 친구가 되어 보자.'}
// 다음에 갈 사람이나 물체
function w4Target(){const c=n4(),N=W34.npc;if(c==0||c==11)return N.w_chief;if(c==1||c==7)return N.w_spa;if(c==2){if(matN('snowbloom')>=5)return N.w_spa;return W34.ob.filter(n=>n.ob=='node'&&n.z=='snow'&&!n.hide()).sort((a,b)=>Math.hypot(a.x-S.x,a.y-S.y)-Math.hypot(b.x-S.x,b.y-S.y))[0]||zonePt('snow')}
 if(c==3)return(S.fl.n4k|0)>=8?N.w_spa:S.map=='pine'?null:zonePt('pine');if(c==4)return N.w_sled;if(c==5)return N.b_steam;if(c==6)return SPR36.map(k=>N[k]).find(n=>n&&!S.fl[n.v34])||N.w_spa;if(c==8)return N.b_ice;if(c==9)return N.w_teller;if(c==10)return N.b_aurora;return null}
{const g0=goal;goal=function(){if(!C2||!S.fl)return g0();if(inC2())return w4Goal();return S.q>=4&&S.ch>=12&&S.fl.n4==null?'대륙에 평화가 돌아왔다. '+w4Goal():g0()}}
{const l0=landGuide;landGuide=function(){if(!inC2())return S.q>=4&&S.ch>=12&&S.fl.n4==null?W34.npc.fly_start||null:l0();const M=MAPS[S.map],t=w4Target();if(!t)return M.land?null:M.exits[0]||null;const cv=Object.keys(MAPS).find(k=>!MAPS[k].land&&MAPS[k].npcs.includes(t));if(!M.land)return cv==S.map?t:M.exits[0]||null;return cv?LANDX.find(e=>e.to==cv)||null:t}}
{const m0=marks;marks=function(){const o=m0();if(!C2||!inC2())return o;const t=w4Target();if(t&&t.n&&!t.ob&&!t.mon&&!o.has(t.n))o.set(t.n,[2,3,7,11].includes(n4())?'ready':'new');if(n4()>=8&&bathOk()&&!o.has('온천지기 온새'))o.set('온천지기 온새','new');return o}}
async function first36(){await talk(['하얀 바람이 걷히자 눈 덮인 마을이 모습을 드러냈다.','지붕마다 눈이 소복하고, 마을 한가운데 온천에서 김이 모락모락 오른다.','낯선 사람: 새 석상을 타고 온 거야? 백 년 만의 손님이네! 어서 족장님께 가 봐.','[4장] 하얀숨의 온기 · 모락 마을의 족장 한결을 찾아가자.\n(돌아갈 때는 이 석상을 다시 누르면 된다)']);idle()}
async function chief36(){const c=n4();
 if(c==0){S.fl.n4=1;const t=rwd({sh:200,item:[['hotegg',2]]});await talk(['한결: 바다 건너 돌바람 부족의 아이가 왔구나! 모락 마을에 온 걸 환영한다.','한결: 이 마을은 온천 덕분에 산단다. 그런데 몇 해 전부터 물이 식어 가고 있어.','한결: 온천이 얼면 마을도, 이 땅의 짐승들도 겨울을 나지 못한다. 네 힘을 빌려 다오.','한결: 온천지기 온새가 까닭을 알아보고 있단다. 저 아래 온천가에 있으니 만나 보거라.',`얻은 것: ${t}`])}
 else if(c==11){S.fl.n4=12;const t=rwd({sh:5000,mat:[['aurorashard',5],['core',2]],gear:[['arm','glacierplate']],egg:[3]});snd('win');await talk(['한결: 보아라, 하늘에 빛의 커튼이 걸렸구나! 내 어릴 적에 본 그 하늘이야.','한결: 온천도, 하늘도 네가 돌려주었다. 모락 마을은 이 온기를 잊지 않을 게다.','한결: 이것은 우리 부족에 내려오는 보물이다. 부디 받아 주렴.',`얻은 것: ${t}`,'[4장 끝] 이제 밤하늘 아래에서 오로라새에게 다시 도전해 길들일 수 있다.'])}
 else await talk(['한결: '+(c>=12?'어서 오너라, 하얀숨의 은인아. 오늘도 온천이 뜨끈하구나.':w4Goal().replace(/^\[4장\] /,''))]);save();idle()}
const bathOk=()=>S.fl.bth!==today();
async function spa36(){const c=n4(),say=async L=>{await talk(L);save();idle()};
 if(c==1){S.fl.n4=2;return say(['온새: 족장님이 보내셨구나. 온천이 식는 까닭을 이제야 알 것 같아.','온새: 이 물은 숲, 호수, 빙하의 세 샘에서 흘러와. 그런데 샘이 하나씩 얼어붙고 있어.','온새: 먼저 식은 물을 달랠 약이 필요해. 눈꽃 벌판에 피는 눈꽃 다섯 송이만 모아다 줄래?','[4장] 눈꽃 다섯 송이를 모으자. 반짝이는 자리에서 캘 수 있다.'])}
 if(c==2){if(matN('snowbloom')<5)return say([`온새: 눈꽃은 벌판의 반짝이는 자리에 피어. (${matN('snowbloom')}/5) 몸이 얼면 여기서 녹이고 가.`,...await soak36()]);S.mat.snowbloom=matN('snowbloom')-5;S.fl.n4=3;S.fl.n4k=0;return say(['온새: 곱게도 피었네! 이걸 물에 풀면… 자, 조금은 버틸 거야.','온새: 이제 샘으로 가 보려는데, 솔눈 숲의 짐승들이 사나워져서 샘길에 들어갈 수가 없어.','온새: 숲에서 여덟 마리만 쫓아 줘. 그러면 길이 트일 거야.','[4장] 솔눈 숲의 짐승 여덟 마리를 물리치자.'])}
 if(c==3){if((S.fl.n4k|0)<8)return say([`온새: 솔눈 숲은 마을에서 서북쪽이야. (${S.fl.n4k|0}/8) 다치면 무리하지 말고 돌아와.`,...await soak36()]);S.fl.n4=4;const t=rwd({sh:500,item:[['hotegg',3]],mat:[['e_water',1]]});return say(['온새: 숲길이 열렸구나! 그런데 다녀온 사람들 말이, 샘이 아주 돌처럼 얼었대.','온새: 보통 불로는 녹일 수 없어. 땅의 열을 품은 온기돌이 있어야 해.','온새: 거울 호수의 썰매꾼 미끌이라면 온기돌을 어디서 구하는지 알 거야. 안 가 본 데가 없거든.',`얻은 것: ${t}`])}
 if(c==7){S.fl.n4=8;snd('level');const t=rwd({sh:1000,item:[['elixir',2]],mat:[['snowbloom',3]]});return say(['세 샘의 물이 한데 모이자 온천이 부글부글 끓어오른다. 하얀 김이 온 마을을 감싼다!','온새: 돌아왔어! 이 냄새, 이 온기… 정말 고마워, 나루야!','온새: 이제 하루에 한 번 온천에 몸을 담그고 가. 힘이 솟을 거야.',`얻은 것: ${t}`,'온새: 하지만 누군가 샘을 얼린 거라면 또 얼어붙겠지. 푸른 빙하 끝 얼음 굴에서 찬 바람이 나온대.','[4장] 얼음 굴 가장 안쪽의 빙하의 주인을 잠재우자. (권장 Lv27~30)'])}
 const L=[c>=8?'온새: 어서 와! 물이 딱 좋아.':c==0?'온새: 처음 보는 얼굴이네. 족장님께 먼저 인사드려. 우리 온천은… 요즘 좀 미지근해.':'온새: '+w4Goal().replace(/^\[4장\] /,'')];return say([...L,...await soak36()])}
// 온천에 몸 담그기: 늘 모두 회복. 온천이 살아난 뒤에는 하루 한 번 경험치가 오르는 힘도 얻는다
async function soak36(){healAll();snd('heal');const L=['온천에 몸을 담갔다. 나루와 동료들이 모두 기운을 되찾았다!'];if(n4()>=8&&bathOk()){S.fl.bth=today();S.fl.stew=Math.max(S.fl.stew|0,V36.bath||20);L.push(`뜨끈한 온기가 몸에 스몄다! 앞으로 싸움 ${S.fl.stew}번 동안 경험치가 ${(V35.home||{}).stewUp||20}% 늘어난다.`)}return L}
async function sled36(){const c=n4();
 if(c==4){S.fl.n4=5;await talk(['미끌: 온기돌? 물론 알지! 내가 이 호수에서 썰매로 못 가는 데가 없거든.','미끌: 동남쪽에 김나는 골짜기가 있어. 겨울에도 풀이 나는 따뜻한 곳이지.','미끌: 거기 안쪽에 산만 한 거북이가 살아. 김뿜는 등딱지라고, 등에 온기돌이 주렁주렁 박혔다니까.','미끌: 순순히 주진 않을걸? 지 속성의 벗이 있으면 좋아. Lv19는 넘겨서 가.','[4장] 김나는 골짜기의 김뿜는 등딱지에게서 온기돌을 얻자.'])}
 else if(await sqTalk('n_lake')){save();idle();return}
 else await talk(['미끌: '+(c<4?'얼음 위에서는 뛰지 말고 미끄러져! 그게 요령이야.':c==5?'김나는 골짜기는 호수에서 길 따라 동남쪽이야. 김이 보이면 다 온 거야.':'네 덕에 호수의 샘에서도 김이 나더라! 짐승들도 순해졌어.')]);save();idle()}
async function teller36(){const c=n4();
 if(c==9){S.fl.n4=10;await talk(['별누리: 눈보라가 걷혔구나. 얼음 굴의 울음이 멎은 게 네 덕이지?','별누리: 빙하의 주인은 나쁜 짐승이 아니란다. 하늘의 빛이 사라지자 외로워서 울었던 거야.','별누리: 이 언덕 꼭대기 빛 둥지에는 오로라새가 산단다. 인간에게 실망해 빛을 거두고 숨어 버렸지.','별누리: 네 마음을 보여 주렴. 힘으로 이기는 게 아니라, 끝까지 물러서지 않는 걸 보여 주는 거야.','[4장] 빛 둥지의 오로라새에게 인정받자. (권장 Lv31~34)'])}
 else if(c>10&&await sqTalk('n_aurora')){save();idle();return}
 else await talk(['별누리: '+(c==10?'빛 둥지는 언덕 가장 안쪽이란다. 충분히 자란 뒤에 가렴.':c>=12?'오늘 밤에도 빛의 커튼이 걸리겠구나. 고맙다, 나루야.':'하늘의 빛이 돌아왔어! 어서 족장에게 알려 주렴.')]);save();idle()}
{const h0=chHook;chHook=async function(ev,id){await h0(ev,id);if(ev!='boss'||!C2)return;const c=n4();
  if(id=='steam'&&c==5){S.fl.n4=6;await talk(['김뿜는 등딱지가 끙 하고 돌아눕자 등에서 온기돌이 우르르 떨어졌다.','손에 쥐니 몸속까지 따뜻해진다. 이걸로 얼어붙은 샘을 녹일 수 있겠다.','[4장] 숲의 샘, 호수의 샘, 빙하의 샘을 데우자.'])}
  if(id=='ice'&&c==8){S.fl.n4=9;await talk(['빙하의 주인이 길게 한 번 울고 깊은 잠에 들었다. 굴을 채우던 찬 바람이 멎는다.','밖으로 나오자 동북쪽 언덕을 막던 눈보라가 걷혀 있다. 하늘 끝에 희미한 빛이 일렁인다.','[4장] 오로라 언덕의 이야기꾼 별누리를 찾아가자.'])}
  if(id=='aurora'&&c==10){S.fl.n4=11;await talk(['오로라새가 나루의 눈을 가만히 들여다보더니, 날개를 활짝 펴고 하늘로 날아올랐다.','그 자리마다 초록과 보랏빛 커튼이 번져 간다. 하얀숨 대륙의 밤하늘에 오로라가 돌아왔다!','[4장] 족장 한결에게 알리자.'])}
  idle()}}
// 샘: 얼어 있다가 온기돌로 데우면 김이 오른다. 데운 샘에서는 언제든 기운을 되찾는다
async function spring36(n){const k=n.v34,c=n4();if(S.fl[k]){healAll();snd('heal');return talk([`${n.n}에서 따뜻한 김이 오른다. 손을 담그자 나루와 동료들이 모두 기운을 되찾았다!`])}
 if(c<6)return talk([`${n.n}이 꽁꽁 얼어붙었다. 두드려도 꿈쩍하지 않는다.`]);S.fl[k]=1;snd('level');const d=sprN();await talk([`온기돌을 얼음 위에 올려놓았다. 쩍, 쩍… 얼음이 갈라지며 맑은 물이 솟는다!`,{sp_pine:'눈 덮인 가지에서 물방울이 떨어지고, 숨어 있던 새들이 노래한다.',sp_lake:'호수의 짐승들이 하나둘 샘가로 모여든다.',sp_glacier:'푸른 얼음 사이로 무지개가 걸렸다.'}[k],`샘을 데웠다. (${d}/3)`+(d>=3?' 온새에게 돌아가자.':'')]);if(d>=3&&n4()==6)S.fl.n4=7;save();idle()}
{const o0=obDraw;obDraw=function(c,n,x,y,tm){
 if(n.ob=='spring36'){const w=!!S.fl[n.v34];c.save();c.fillStyle='rgba(60,80,120,.2)';c.beginPath();c.ellipse(x,y+5,57,27,0,0,7);c.fill();
  const rock=(a,b,k,q)=>A(c,q?'o_boulder_snow':'o_rock_small_snow',a,b,k,(a+b)%2>1);for(let i=0;i<7;i++){const a=Math.PI+(i+.5)/7*Math.PI;rock(x+Math.cos(a)*51,y+Math.sin(a)*23+5,i%3==1?.6:1.05,i%3==1)}
  const gr=c.createRadialGradient(x,y,4,x,y,46);if(w){gr.addColorStop(0,'#d6fff8');gr.addColorStop(.55,'#66d8d2');gr.addColorStop(1,'#2f9fae')}else{gr.addColorStop(0,'#ffffff');gr.addColorStop(.55,'#d3ebfa');gr.addColorStop(1,'#8cbce2')}c.fillStyle=gr;c.beginPath();c.ellipse(x,y+1,45,20,0,0,7);c.fill();c.strokeStyle=w?'rgba(30,110,130,.6)':'rgba(90,140,190,.7)';c.lineWidth=1.6;c.stroke();
  if(w){c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.3;for(let i=0;i<3;i++){const r=((tm/2600+i/3)%1);c.globalAlpha=1-r;c.beginPath();c.ellipse(x,y+1,8+r*32,3.5+r*14,0,0,7);c.stroke()}c.globalAlpha=1}
  else{c.strokeStyle='rgba(90,150,205,.75)';c.lineWidth=1.4;c.beginPath();c.moveTo(x-30,y-4);c.lineTo(x-9,y+1);c.lineTo(x+3,y-8);c.moveTo(x-9,y+1);c.lineTo(x+2,y+13);c.moveTo(x+9,y+2);c.lineTo(x+31,y-2);c.stroke();for(const[a,b,k]of[[-17,-3,.55],[13,-1,.42],[1,6,.8]])A(c,CUST.o_node_crystal?'o_node_crystal':'o_boulder_ice',x+a,y+b,k)}
  for(let i=0;i<6;i++){const a=(i+.5)/6*Math.PI;rock(x+Math.cos(a)*52,y+Math.sin(a)*23+6,i%3==2?.55:1,i%3==2)}if(w)for(const q of[-18,4,22])steam36(c,x+q,y-2,tm,1.15,1,n.x*.13+q*.03);c.restore();label(c,n.n,x,y-(w?46:44));return}
 if(n.ob=='snowman'){c.save();c.lineWidth=1.6;c.strokeStyle='#5f7fae';c.fillStyle='rgba(60,80,120,.24)';c.beginPath();c.ellipse(x+3,y+3,22,8,0,0,7);c.fill();const B=(yy,r)=>{const q=c.createRadialGradient(x-r*.3,y-yy-r*.4,r*.2,x,y-yy,r);q.addColorStop(0,'#fff');q.addColorStop(.7,'#eef5ff');q.addColorStop(1,'#c4d8f0');c.fillStyle=q;c.beginPath();c.arc(x,y-yy,r,0,7);c.fill();c.stroke()};B(13,17);B(38,12.5);
  c.strokeStyle='#6b4426';c.lineWidth=2.4;c.beginPath();c.moveTo(x-15,y-20);c.lineTo(x-29,y-32);c.moveTo(x-24,y-28);c.lineTo(x-31,y-26);c.moveTo(x+15,y-20);c.lineTo(x+29,y-30);c.stroke();c.fillStyle='#22303f';for(const[a,b,r]of[[-4.5,41,1.9],[4.5,41,1.9],[0,19,1.7],[0,11,1.7]]){c.beginPath();c.arc(x+a,y-b,r,0,7);c.fill()}c.fillStyle='#f28a2e';c.beginPath();c.moveTo(x,y-39);c.lineTo(x+11,y-36);c.lineTo(x,y-35);c.fill();
  c.fillStyle='#c2573a';c.beginPath();c.ellipse(x,y-27.5,11,3.4,0,0,7);c.fill();c.fillRect(x+4,y-28,5,13);c.restore();label(c,n.n,x,y-58);return}
 if(n.ob=='nest36'){c.save();const a=reduce?.6:.5+.5*Math.sin(tm/700),gr=c.createLinearGradient(0,y-120,0,y);gr.addColorStop(0,'rgba(120,255,210,0)');gr.addColorStop(.55,`rgba(120,220,255,${.2+.18*a})`);gr.addColorStop(1,`rgba(190,140,255,${.4+.25*a})`);c.fillStyle=gr;c.beginPath();c.moveTo(x-26,y);c.lineTo(x-40,y-120);c.lineTo(x+40,y-120);c.lineTo(x+26,y);c.fill();c.restore();A(c,'o_altar_ice',x,y,1.05);label(c,n.n,x,y-78);return}
 return o0(c,n,x,y,tm)}}

/* ----- 부탁 ----- kz: 그 지역의 짐승을 물리치는 부탁 (수는 S.fl.sk_<이름>) */
const kq=(k,n)=>()=>[Math.min(n,S.fl['sk_'+k]|0),n],mq=(m,n)=>()=>[Math.min(n,matN(m)),n],mp=(m,n)=>()=>{S.mat[m]=matN(m)-n};
if(C2)Object.assign(SQ,{
 n_snow:{who:'꼬마 송이',t:'눈꽃 3송이',ask:['송이: 저기, 나 엄마 생일에 눈꽃 목걸이를 만들어 주고 싶어!','송이: 눈꽃 세 송이만 구해다 줄래? 벌판은 무서워서 못 나가.'],end:['송이: 우와, 반짝반짝해! 고마워! 이건 내 보물인데, 너 줄게.'],prog:mq('snowbloom',3),pay:mp('snowbloom',3),rw:{sh:250,item:[['honey',3]]}},
 n_pine:{who:'나무꾼 통나무',t:'솔눈 숲에서 짐승 10마리 물리치기',kz:'pine',ask:['통나무: 나무를 하려는데 서리갈기 떼가 도끼 자루를 다 씹어 놨어.','통나무: 숲의 짐승 열 마리만 쫓아 주면 내 겨울옷을 주지.'],end:['통나무: 이제 도끼질 좀 하겠군! 약속한 옷이야. 토끼털이라 가볍고 따뜻해.'],prog:kq('n_pine',10),rw:{sh:200,gear:[['arm','snowcoat']]}},
 n_lake:{who:'썰매꾼 미끌',t:'거울 호수에서 짐승 8마리 물리치기',kz:'icelake',ask:['미끌: 요즘 얼음톱니들이 숨구멍마다 지키고 있어서 썰매를 못 띄워.','미끌: 호수에서 여덟 마리만 쫓아 줄래? 답례는 확실히 하지!'],end:['미끌: 씽씽 달린다! 이 귀걸이 가져. 바람을 타는 기분이 들 거야.'],prog:kq('n_lake',8),rw:{sh:400,gear:[['acc','snowflake']]}},
 n_steam:{who:'온천 박사 보글',t:'온기돌 4개',ask:['보글: 이 골짜기의 김이 어디서 오는지 평생 연구하고 있단다.','보글: 실험에 쓸 온기돌 네 개만 구해다 주겠나? 반짝이는 자리에서 캘 수 있네.'],end:['보글: 오오, 아직도 뜨끈하군! 이 심지와 약을 받게. 연구비에서 나온 거라네.'],prog:mq('warmstone',4),pay:mp('warmstone',4),rw:{sh:600,mat:[['e_fire',2]],item:[['hotegg',5]]}},
 n_glacier:{who:'탐험가 고드름',t:'빙하 조각 5개',ask:['고드름: 빙하 속에는 만 년 전의 바람이 갇혀 있대. 조각을 모아 지도를 그리고 있어.','고드름: 빙하 조각 다섯 개만 캐다 주면 넉넉히 보답할게.'],end:['고드름: 이 푸른빛 좀 봐! 덕분에 지도가 거의 다 됐어.'],prog:mq('iceshard',5),pay:mp('iceshard',5),rw:{sh:1000,mat:[['windstone',4],['e_water',1]]}},
 n_aurora:{who:'이야기꾼 별누리',t:'오로라 조각 5개',ask:['별누리: 하늘에서 떨어진 빛의 조각이 언덕에 박혀 있단다.','별누리: 다섯 개만 모아 주면 밤하늘 이야기를 책으로 엮어 볼 생각이야.'],end:['별누리: 이 빛이면 백 년은 읽히겠구나. 답례로 하늘의 정수를 주마.'],prog:mq('aurorashard',5),pay:mp('aurorashard',5),rw:{sh:2000,mat:[['core',1]],egg:[2]}}});
{const w0=winExtra;winExtra=function(o){const ex=w0(o);try{if(B&&!B.test&&C2){const op=B.opt||{},z=op.soft?null:B.area,n=(o.foes||[]).filter(f=>!f.cap).length;if(z&&n){if(z=='pine'&&n4()==3){S.fl.n4k=(S.fl.n4k|0)+n;ex.push(['줄거리',`솔눈 숲 짐승 ${Math.min(8,S.fl.n4k)}/8`])}for(const k in SQ)if(SQ[k].kz==z&&sqOf(k)==1)S.fl['sk_'+k]=(S.fl['sk_'+k]|0)+n}}}catch(e){}return ex}}

/* ----- 사람과 물체 놓기 ----- */
if(C2&&W34.ok){const[px,py]=C2.pool,H=k=>[C2.hubs[k].x,C2.hubs[k].y];
 const who=(key,name,k,at,f)=>{PALS[key]={k,skin:'#e8b58a',fur:'#5f8fc0',spot:'#f7eeda',hair:'#3a2418'};return addNpc34(key,name,key,at,f)},rest=(nm0,t)=>async()=>{healAll();snd('heal');await talk([t]);save();hud()};
 who('w_chief','족장 한결','elder36',at36(px-4,py-6),chief36);who('w_spa','온천지기 온새','healer36',at36(px+4,py+3),spa36);
 who('w_shop','상인 곱슬','shop36',at36(px+8,py+1),()=>shop34('morak'));who('w_smith','대장장이 얼음쇠','guard36',at36(px+2,py+9),()=>forgeWin('얼음쇠'));
 who('w_train','조련사 눈결','trainer36',at36(px-9,py+10),async()=>{for(;;){log('눈결: 눈 나라 짐승은 처음엔 낯을 가려도 금방 친해져. 무엇을 도와줄까?');const i=await choose(['펫을 맡기거나 데려간다','펫 육성 (먹이, 진화)','눈 나라 짐승 이야기','나간다']);if(i==0)await boxWin('눈결');else if(i==1){await raiseWin(S.act);mode='talk';ui()}else if(i==2)await talk(['눈결: 눈꽃 벌판에는 눈뭉치와 서리귀가 많아. 순하니까 처음 친구로 딱 좋지.','눈결: 거울 호수에는 얼음톱니, 솔눈 숲에는 눈깃과 서리갈기, 빙하에는 얼음뿔이 살아.','눈결: 눈범은 정말 드물어. 김등거북은 김나는 골짜기에서만 볼 수 있고.']);else break}});
 who('w_hunt','사냥꾼 서리매','hunter36',at36(px-7,py-1),()=>hunt34('서리매'));who('w_kid','꼬마 송이','kid36',at36(px-1,py+7),async()=>{if(!await sqTalk('n_snow'))await talk(['송이: '+(n4()>=8?'온천이 뜨거워져서 이제 발가락이 안 시려!':'눈꽃 곶에 가 봤어? 내가 만든 눈사람이 지키고 있어!')])});
 // 마을 밖
 who('w_wood','나무꾼 통나무','hunter36',at36(...(([x,y])=>[x+2,y+1])(H('pinehut'))),async()=>{if(!await sqTalk('n_pine'))await rest('','통나무네 모닥불 곁에서 몸을 녹였다. 모두 기운을 되찾았다!')()});
 who('w_sled','썰매꾼 미끌','trainer36',at36(...(([x,y])=>[x+1,y+2])(H('lakecamp'))),async()=>{await sled36();if(mode=='talk'&&S.hero.hp<st(S.hero).mhp*.7)await rest('','썰매 쉼터의 난롯가에서 몸을 녹였다. 모두 기운을 되찾았다!')()});
 who('w_expl','탐험가 고드름','guard36',at36(...(([x,y])=>[x-1,y+2])(H('glaciergate'))),async()=>{if(await sqTalk('n_glacier'))return;log('고드름: 빙하에 오르기 전에 채비는 단단히 했어?');const i=await choose(['장비와 도구를 본다','천막에서 쉰다','나간다']);if(i==0)await shop34('glacier');else if(i==1)await rest('','두꺼운 천막 안에서 눈을 붙였다. 모두 기운을 되찾았다!')()});
 who('w_prof','온천 박사 보글','elder36',at36(...(([x,y])=>[x+1,y+2])(H('geyser'))),async()=>{if(!await sqTalk('n_steam'))await rest('','보글 박사의 따뜻한 돌침대에 누웠다. 모두 기운을 되찾았다!')()});
 who('w_teller','이야기꾼 별누리','healer36',at36(...(([x,y])=>[x,y+2])(H('auroratop'))),teller36);
 // 얼어붙은 샘 셋
 for(const k of SPR36){const p=C2.springs[k];if(p)addOb(k,'spring36',SPRN[k],p,function(){return spring36(this)},{c2:1,tall:40})}
 // 보스: 김나는 골짜기 안쪽, 얼음 굴 끝, 언덕 가장 안쪽
 const gy=H('geyser'),tp=H('auroratop');
 if(BOSS.steam){const at=at36(gy[0]+9,gy[1]+5,10);if(at){const n={x:at[0],y:at[1],n:'김뿜는 등딱지',mon:'steamback',ms:1.7,f:()=>bossTalk34('steam'),v34:'b_steam'};LNPC.push(n);W34.npc.b_steam=n}}
 if(BOSS.ice&&MAPS.icecave){const M=MAPS.icecave,at=cspot(M,26,10);if(at){const n={x:at[0],y:at[1],n:'빙하의 주인',mon:'icelord',ms:1.5,f:()=>bossTalk34('ice'),v34:'b_ice'};M.npcs.push(n);W34.npc.b_ice=n}}
 if(BOSS.aurora)addOb('b_aurora','nest36','빛 둥지',at36(tp[0]+7,tp[1]+15,12),()=>n4()<10?talk(['얼음으로 된 커다란 둥지다. 안쪽에서 희미한 빛이 새어 나온다.']):bossTalk34('aurora'),{c2:1,tall:90});
 // 보물상자, 캐는 자리, 숨은 곳
 const CH={snow:[{sh:260,item:[['hotegg',2]]},{sh:220,mat:[['snowbloom',4]]}],pine:[{sh:320,item:[['big',3]]},{sh:280,mat:[['snowbloom',3],['e_earth',1]]}],icelake:[{sh:420,item:[['elixir',1]]},{sh:380,mat:[['frost',4],['e_water',1]]}],steam:[{sh:500,mat:[['warmstone',3]]},{sh:460,item:[['hotegg',4]],mat:[['e_fire',1]]}],glacier:[{sh:800,mat:[['iceshard',4]]},{sh:700,item:[['elixir',2]],mat:[['e_water',2]]}],aurora:[{sh:1200,mat:[['aurorashard',3]]},{sh:1100,item:[['elixir',3]],mat:[['core',1]]}]};
 for(const z in CH)CH[z].forEach((rw,i)=>addOb(`c_${z}${i}`,'chest','보물상자',zspot(z,[.29,.74][i]),function(){return chestOpen(this)},{c2:1,rw,hide(){return!!S.fl[this.v34]}}));
 addOb('c_icecave','chest','보물상자',cspot(MAPS.icecave,13,9),function(){return chestOpen(this)},{c2:1,M:MAPS.icecave,rw:{sh:1200,mat:[['iceshard',5]],gear:[['arm','icemail']]},hide(){return!!S.fl[this.v34]}});
 for(const z in V36.nodes){const[m,c]=V36.nodes[z];if(MAT[m])[.09,.24,.41,.58,.77,.93].slice(0,z=='snow'?6:4).forEach((fr,i)=>addOb(`g_${z}${i}`,'node','',zspot(z,fr),function(){return nodeTake(this)},{c2:1,m,c,z,hide(){return!nodeOn(this)}}))}
 [['iceshard','#8fd0ff',4,4],['iceshard','#8fd0ff',16,8],['frost','#bfe8ff',23,3]].forEach(([m,c,x,y],i)=>addOb('g_icecave'+i,'node','',cspot(MAPS.icecave,x,y),function(){return nodeTake(this)},{c2:1,M:MAPS.icecave,m,c,z:'icecave',hide(){return!nodeOn(this)}}));
 const cape=H('snowcape');
 addOb('h_snowman','snowman','송이의 눈사람',at36(cape[0]-1,cape[1]-3),async function(){const d=S.fl.h_snowman,t0=today();if(!d){S.fl.h_snowman=1;S.fl.smd=t0;snd('level');await talk(['눈꽃 곶 끝에 눈사람이 바다를 보고 서 있다. 목도리가 삐뚤어졌다.','목도리를 바로 매어 주자 눈사람 발치에서 무언가 반짝인다.','얻은 것: '+rwd({sh:300,item:[['honey',2],['hotegg',2]]})])}
  else if(S.fl.smd!==t0){S.fl.smd=t0;snd('buy');await talk(['눈사람의 어깨에 쌓인 눈을 털어 주었다. 발치에 작은 선물이 놓여 있다.','얻은 것: '+rwd(pick([{item:[['honey',1]]},{item:[['hotegg',2]]},{mat:[['snowbloom',2]]},{sh:200}]))])}else await talk(['눈사람이 웃고 있는 것 같다. 내일 또 오자.']);save();hud()},{c2:1,tall:62});
 const HD=[['h_whale',zspot('snow',.03),{rw:{mat:[['bone',6],['iceshard',1]]},say:['눈 속에 커다란 고래 뼈가 묻혀 있다. 이 벌판도 옛날에는 바다였나 보다.','뼈 사이에 오래된 물건이 끼어 있다.']}],['h_owl',zspot('pine',.97),{rw:{sh:350,mat:[['e_wind',1]]},say:['가장 큰 소나무 구멍에 눈깃의 둥지가 있다.','반짝이는 것을 모으는 버릇이 있는 모양이다. 하나 얻어 가자.']}],['h_hole',zspot('icelake',.52),{rw:{mat:[['frost',4],['scale',4]]},say:['얼음 아래로 커다란 그림자가 천천히 지나간다.','숨구멍 둘레에 고운 비늘과 서리 결정이 흩어져 있다.']}],
  ['h_bath',zspot('steam',.96),{heal:1,rw:{mat:[['warmstone',2]]},say:['풀숲 뒤에 짐승들만 아는 작은 온천이 숨어 있다.']}],['h_arrow',zspot('glacier',.95),{rw:{sh:800,mat:[['windstone',3]]},say:['얼음 속에 옛 사냥꾼의 창이 박혀 있다.','창 자루에 매달린 주머니는 아직 멀쩡하다.']}],['h_star',zspot('aurora',.04),{rw:{mat:[['aurorashard',3],['e_wind',1]]},say:['별똥별이 떨어진 자리다. 눈이 둥글게 녹아 있다.','바닥에서 무지갯빛 조각이 반짝인다.']}]];
 for(const[k,at,o]of HD)addOb(k,'spot','',at,function(){return hideFind(this)},{...o,c2:1});
 // 필드 보스: 지역마다 하나 (첫 대륙과 같은 규칙. 업적은 따로 센다)
 (V36.fboss||[]).forEach((z,i)=>{if(!MAPS[z]||!MAPS[z].enc)return;const at=zspot(z,.34+.07*(i%5));if(!at)return;const{id}=fbMake(z),n={x:at[0],y:at[1],n:'거대한 '+SP[id].n,mon:id,ms:1.55,f:()=>fbTalk(z),hide:()=>!fbUp(z),v34:'fbz_'+z};LNPC.push(n);W34.npc[n.v34]=n});
 ACH.push(['n4','하얀숨의 은인','하얀숨 대륙의 이야기를 끝까지 보기',()=>Math.min(12,n4()),12],['fb2','눈땅의 터줏대감 사냥꾼','하얀숨 대륙의 필드 보스를 지역마다 한 번씩 물리치기',()=>(V36.fboss||[]).filter(z=>S.fl['fk_'+z]).length,()=>(V36.fboss||[]).length],
  ['c2a','눈 속의 보물','하얀숨 대륙의 보물상자를 모두 열기',()=>obGot('chest',1),()=>obN('chest',1).length],['dx2','눈 나라의 벗','하얀숨 대륙의 짐승을 8종 길들이기',()=>Object.keys(PET36).filter(k=>SP[k]&&!SP[k].boss36&&S.dex[k]).length,8])}

/* ----- 자동 퀘스트: 하얀숨 대륙에 있으면 4장을 이어 간다. 다른 대륙의 일이면 새 석상으로 건너간다 ----- */
function w4Plan(){const c=n4();if(c>=12)return{stop:'하얀숨 대륙의 이야기를 모두 끝냈다. 부탁은 아래 가운데 줄을 눌러 시킬 수 있다.'};
 if(c==2&&matN('snowbloom')<5)return aqLv(9,'눈꽃 벌판에 가기')||aqMat('snowbloom',`눈꽃 모으기 (${matN('snowbloom')}/5)`);if(c==3&&(S.fl.n4k|0)<8)return aqLv(12,'솔눈 숲에 가기')||{hunt:'pine',txt:`솔눈 숲의 짐승 물리치기 (${S.fl.n4k|0}/8)`};
 const t=w4Target();if(!t)return{stop:'다음에 갈 곳을 찾지 못했다.'};const id=t.v34&&t.v34.startsWith('b_')?t.v34.slice(2):'';if(id)return aqLv(aqRec(id),`${BOSS[id].n}${j(BOSS[id].n,'과','와')} 싸우기`)||{to:t,boss:1,txt:`${BOSS[id].n}에게 가기`};
 if(c==4)return aqLv(14,'거울 호수에 가기')||{to:t,txt:'썰매꾼 미끌에게 가기'};if(c==6&&t.v34=='sp_glacier')return aqLv(20,'푸른 빙하에 가기')||{to:t,txt:'빙하의 샘 데우기'};if(c==9)return aqLv(26,'오로라 언덕에 가기')||{to:t,txt:'이야기꾼 별누리에게 가기'};return{to:t,txt:t.ob?`${t.n} 데우기`:`${t.n}에게 가기`}}
{const m0=aqMain;aqMain=function(){if(!C2)return m0();if(inC2())return w4Plan();return S.q>=4&&S.ch>=12&&n4()<12?{to:W34.npc.fly_start,fly:'morak',txt:'새 석상을 타고 하얀숨 대륙으로 가기'}:m0()}}
// 건너갈 대륙이 다르면: 굴이나 집이면 먼저 밖으로, 밖이면 새 석상 옆까지 걸어가 바로 날아간다
{const a0=aqTo;aqTo=function(map,x,y,npc){if(!C2)return a0(map,x,y,npc);const want=map&&!MAPS[map].land?mapC2(map):isC2(y),cur=inC2();if(want==cur)return a0(map,x,y,npc);const f=W34.npc[cur?'fly_morak':'fly_start'];if(!f)return false;AQ.fly=want?'morak':'start';AQ.why=!want&&!AQ.job?'지금 레벨로는 눈 나라가 버거워서 돌바람 대륙에서 힘을 기른다.':'';if(MAPS[S.map].land&&Math.max(Math.abs(f.x-S.x),Math.abs(f.y-S.y))==1){aqFly();return true}return a0(null,f.x,f.y,f)}}
async function aqFly(){const k=AQ.fly;AQ.fly=null;if(!k||mode!='map')return;mode='talk';ui();await flyTo(k,AQ.why||'');AQ.why='';if(mode=='talk'){mode='map';idle()}}
{const t0=aqTalk;aqTalk=function(n){if(n&&n.fly){const p=!AQ.job&&aqMain();if(AQ.fly||p&&p.fly){AQ.fly=AQ.fly||p.fly;return aqFly()}}return t0(n)}}
{const s0=aqStop;aqStop=function(w){AQ.fly=null;return s0(w)}}
// 이 대륙에 알맞은 사냥터가 없으면(레벨이 너무 낮으면) 첫 대륙에서 기른다
{const z0=aqZone;aqZone=function(){const z=z0();if(z!='grass'||!inC2())return z;const lv=S.hero.lv;return MAPS.snow&&lv>=MAPS.snow.enc.lv[0]-1?'snow':Object.keys(MAPS).filter(k=>aqOpen(k)&&!mapC2(k)&&MAPS[k].enc.lv[1]<=lv+1).sort((a,b)=>MAPS[b].enc.lv[1]-MAPS[a].enc.lv[1])[0]||'grass'}}
// 새 대륙이 생겼다는 알림: 첫 부탁을 받은 뒤 한 번
{const b0=boot;boot=function(){const r=b0();if(C2&&news36()&&S.fl.n4==null&&!S.fl.n4tip){const say=()=>{if(S.fl.n4!=null)return;if(window.TR39&&frAt()&&LRN39.on())return setTimeout(say,9000); /* 새 게임은 부족의 땅에 있는 동안 알리지 않는다 (12-31) */if(mode!='map'||pending||B||!$('toast').hidden)return setTimeout(say,1200);S.fl.n4tip=1;toast('새 대륙이 열렸다! 돌바람 마을 광장의 새 석상(메뉴의 「마을 이동」도 같다)을 누르면 눈 덮인 하얀숨 대륙으로 갈 수 있다.',6200)};setTimeout(say,3200)}return r}}
