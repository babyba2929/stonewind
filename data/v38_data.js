/* v3.8 의 숫자와 글. 코드는 src/patches/v38_*.js */
window.V38={
 /* 싸움에 들어가는 장면 (밀리초). [「!」가 뜨고 둘레가 어두워진다, 발톱 자국이 검게 덮는다, 깜깜하다, 싸움터가 드러난다]
    wild 보통 싸움, fast 자동으로 돌아다니며 알아서 싸울 때, boss 보스, back 지도로 돌아올 때 걷히는 시간. null 이면 예전처럼 바로 들어간다 */
 enc:{wild:[390,240,140,360],fast:[230,150,80,240],boss:[600,300,820,480],back:300},
 /* 부족 명성. pt 한 번에 오르는 명성, ranks 등급 {at 명성, n 이름, d 좋은 점, rw 한 번 받는 선물}, sale 이 등급부터 상점 물건이 off 만큼 싸다 */
 fame:{pt:{win:1,ask:20,hunt:20,boss:50,giant:30,day:30,story:20},sale:{rank:4,off:.1},ranks:[
  {at:0,n:'떠돌이',d:''},
  {at:50,n:'새내기 사냥꾼',d:'초급 탑승서',rw:{sh:200,item:[['big',2]]}},
  {at:300,n:'믿음직한 사냥꾼',d:'중급 탑승서',rw:{sh:600,item:[['honey',2]],egg:[1]}},
  {at:1000,n:'부족의 용사',d:'고급 탑승서',rw:{sh:2000,egg:[2]}},
  {at:2500,n:'부족의 영웅',d:'상점 물건 10% 싸게',rw:{sh:6000,egg:[2,2]}},
  {at:5000,n:'돌바람의 전설',d:'온 부족이 우러러본다',rw:{sh:15000,egg:[3]}}]},
 /* 펫 탑승서. n 이름, d 탈 수 있는 무리, rank 받을 수 있는 부족 명성 등급, pets 이 등급부터 탈 수 있는 펫('*' 은 나머지 모두), show 창에 먼저 보여 줄 펫 */
 ride:{tiers:[
  {n:'초급 탑승서',d:'사자와 공룡',rank:1,show:['lion_tawny','dino_yellow','lion_green','vine','ttungtti'],
   pets:['lion_green','lion_red','lion_tawny','lion_gold','moonmane','primelion','vine','dino_red','dino_blue','dino_brown','dino_yellow','frostneck','amberneck','ttungtti','tongtong','ppangppang','mallang','tosil']},
  {n:'중급 탑승서',d:'호랑이, 타조, 악어, 멧돼지',rank:2,show:['fang','flamecrest','swamp','sand'],
   pets:['fang','sand','brook','dusk','snowtiger','shadefang','boltfang','wavecrest','flamecrest','suncrest','ashcrest','leafcrest','snowcrest','fossilcrest','swamp','icegator','apricot_pig','spotted_pig','silver_pig','brownboar','goldboar','horned_boar','greenboar']},
  {n:'고급 탑승서',d:'들소, 거북, 용, 나머지 모두',rank:3,show:['silverhorn','rock','steamback','aurorabird'],pets:'*'}]},
 /* 펫 기술. 모든 펫은 공격과 방어를 할 줄 알고, 나머지는 여기 있는 공통 기술을 배운다. n 이름, d 한 줄 설명, p 값, bk 기술서의 물건 이름표, auto 저절로 되는 기술, q 상점에서 열리는 퀘스트 {t 글, f 세는 것, n 수}
    k: m 위력, x 때리는 횟수, all 적 모두, miss 빗나갈 확률, h 회복, fx 상태 이상, up 다음 공격이 몇 배, p 저절로 될 확률. max 한 마리가 배우는 수, gift 예전부터 키우던 펫이 있으면 주는 기술서 */
 skills:{max:4,gift:['double','sweep','deadly','guard'],list:{
  double:{n:'더블공격',d:'같은 상대를 두 번 때린다',p:600,bk:'bk_drain',k:{m:.8,x:2}},
  sweep:{n:'휩쓸기',d:'적 모두를 한꺼번에 때린다',p:1500,bk:'bk_storm',k:{m:.8,all:1}},
  deadly:{n:'일격필살',d:'아주 세게 때린다. 가끔 빗나간다',p:1500,bk:'bk_mega',k:{m:2.6,miss:.22}},
  lick:{n:'상처 핥기',d:'가장 다친 우리 편의 HP를 채운다',p:800,bk:'bk_mend',k:{h:.35}},
  guard:{n:'충견 진돗개',d:'나루가 맞을 것을 절반은 대신 맞는다',p:2000,bk:'bk_wall',auto:1,k:{p:.5}},
  bash:{n:'박치기',d:'때리고 가끔 기절시킨다',p:1000,bk:'bk_stun',k:{m:1.15,fx:'stun'},q:{t:'싸움 100번 이기기',f:'win',n:100}},
  charge:{n:'기 모으기',d:'한 번 쉬고, 다음 공격이 세 배로 아프다',p:1000,bk:'bk_up',k:{up:3},q:{t:'투기장에서 3명 이기기',f:'arena',n:3}},
  counter:{n:'반격',d:'맞으면 가끔 바로 되받아친다',p:2000,bk:'bk_weak',auto:1,k:{p:.4,m:.9},q:{t:'사냥꾼의 의뢰 5번 끝내기',f:'hunt',n:5}}}},
 /* 레벨업 사냥터. 짐승이 다섯 마리씩 나온다. list 의 lv 레벨대, t 나오는 짐승 [종, 빈도], boss 우두머리의 종, xp 경험치 배수, mark 이길 때마다 얻는 징표, tx 바닥, dk 둘레의 나무와 바위, bgm 가락
    hp, atk 짐승이 약해지는 정도, bhp, batk 우두머리의 세기, bxp 우두머리의 경험치 배수, bossAt 몇 번 이길 때마다 우두머리가 나오는지, gold 복덩이 무리의 확률, heal 이길 때마다 되찾는 HP 비율, trade 징표 바꾸기 [징표 수, 보상] */
 ground:{hp:.62,atk:.9,bhp:6,batk:1.1,bxp:7,bossAt:25,gold:.04,heal:.4,
  bp:{sk:[{kind:'atk',w:3},{n:'짓밟기',kind:'one',m:1.5,w:2},{n:'울부짖기',kind:'all',m:.75,w:2},{n:'힘껏 들이받기',kind:'one',m:2,charge:'몸을 낮추고 힘을 모은다…',w:1}]},
  list:[
   {id:'hg1',n:'깡총 들판',lv:[5,14],xp:.7,mark:1,seed:311,tx:['grass','dirt','sand','water'],dk:['o_tree_g','o_bush','o_boulder','o_tree_v'],bgm:'grass',t:[['leaf',4],['ppul',4],['moonear',2]],boss:'moonear'},
   {id:'hg2',n:'돌진 언덕',lv:[15,24],xp:1,mark:1,seed:322,tx:['dirt','grass','dirt','water'],gr:'#dcbb7c',gr2:'#86b54e',dk:['o_tree_dry','o_boulder','o_crag','o_bush'],bgm:'grass',t:[['ember',5],['suncrest',3],['sand',2]],boss:'ember'},
   {id:'hg3',n:'첨벙 늪',lv:[25,34],xp:1.1,mark:1,water:4,seed:333,tx:['jungle','grass','dirt','water'],gr:'#4f8f42',gr2:'#3f7a3a',dk:['o_tree_j','o_fern','o_tree_n','o_bush'],bgm:'jungle',t:[['swamp',4],['pond',4],['glowtail',2]],boss:'swamp'},
   {id:'hg4',n:'꽁꽁 벌판',lv:[35,44],xp:1.2,mark:1,seed:344,tx:['snow','snowdeep','snow','ice'],gr:'#eaf2fa',gr2:'#d4e2f0',pc:'#f6fbff',dk:['o_tree_pine_snow','o_bush_snow','o_boulder_snow'],bgm:'snow',t:[['snowbull',4],['frostleaf',3],['frostmane',3]],boss:'snowbull'},
   {id:'hg5',n:'까옥 골짜기',lv:[45,54],xp:1.3,mark:1,water:0,seed:355,tx:['volcanic','stone','cpath','lava'],gr:'#5e5753',gr2:'#6d6560',pc:'#857a72',dk:['o_crag','o_boulder','o_tree_dry'],bgm:'cave',t:[['coal',4],['gloombeak',4],['snowbird',2]],boss:'gloombeak'},
   {id:'hg6',n:'어흥 고개',lv:[55,64],xp:1.5,mark:2,seed:366,tx:['jungle','dirt','sand','water'],gr:'#4f8f42',gr2:'#a8793f',dk:['o_tree_n','o_tree_p','o_crag','o_fern'],bgm:'jungle',t:[['fang',3],['sand',3],['dusk',2],['brook',2]],boss:'dusk'},
   {id:'hg7',n:'타조 달리기터',lv:[65,74],xp:1.7,mark:2,seed:377,tx:['sand','dryland','dirt','water'],gr:'#e2cf98',gr2:'#cdb676',dk:['o_palm','o_shrub_dry','o_boulder','o_tree_dry'],bgm:'grass',t:[['wavecrest',3],['flamecrest',3],['ashcrest',2],['leafcrest',2]],boss:'flamecrest'},
   {id:'hg8',n:'우르스 목장',lv:[75,84],xp:1.8,mark:3,seed:388,tx:['grass','jungle','dirt','water'],dk:['o_tree_c','o_boulder','o_fence','o_bush'],bgm:'grass',t:[['emberhorn',3],['jadehorn',3],['tidehorn',3],['silverhorn',1]],boss:'silverhorn'},
   {id:'hg9',n:'라키오 숲',lv:[85,94],xp:2,mark:3,seed:399,tx:['primal','primaldeep','dirt','water'],gr:'#4a8a3a',gr2:'#3a6a30',dk:['o_fern_giant','o_boulder_moss','o_tree_p'],bgm:'primal',t:[['dino_red',3],['dino_blue',3],['dino_brown',2],['dino_yellow',2]],boss:'amberneck'},
   {id:'hg10',n:'레오 언덕',lv:[95,104],xp:2,mark:4,seed:410,tx:['dirt','sand','grass','water'],gr:'#d9b26a',gr2:'#e2cf98',dk:['o_crag','o_tree_v','o_boulder','o_tree_dry'],bgm:'grass',t:[['lion_green',3],['lion_tawny',4],['lion_red',2],['lion_gold',1]],boss:'lion_gold'},
   {id:'hg11',n:'얼음 왕국',lv:[105,114],xp:2,mark:4,seed:421,tx:['glacier','ice','snow','water'],gr:'#b8dcf0',gr2:'#9cc8e8',pc:'#eaf6ff',dk:['o_crag_ice','o_boulder_ice','o_tree_pine_snow'],bgm:'aurora',t:[['icegator',3],['frosthorn',3],['frostneck',2],['snowtiger',2]],boss:'steamback'},
   {id:'hg12',n:'별밤 끝',lv:[115,120],xp:1.8,mark:5,water:0,seed:432,tx:['stardust','starglass','stardust','water'],gr:'#3c2c5c',gr2:'#4c3a70',pc:'#5c4a80',dk:['o_crystal_star','o_boulder_star','o_crag_star'],bgm:'starfall',t:[['starhorn',3],['shadefang',3],['boltfang',3],['moonmane',1]],boss:'primelion'}],
  trade:[[3,{item:[['big',3]],d:'HP 120 회복 약 세 개'}],[25,{egg:[2],d:'품고 걸으면 귀한 펫이 나온다'}],[120,{egg:[3],d:'품고 걸으면 빛나는 펫이 나온다'}],
   [45,{gear:[['wep','g65']]}],[45,{gear:[['arm','g65']]}],[45,{gear:[['acc','g65']]}],[90,{gear:[['wep','g80']]}],[90,{gear:[['arm','g80']]}],[90,{gear:[['acc','g80']]}],
   [150,{gear:[['wep','g95']]}],[150,{gear:[['arm','g95']]}],[150,{gear:[['acc','g95']]}],[240,{gear:[['wep','g110']]}],[240,{gear:[['arm','g110']]}],[240,{gear:[['acc','g110']]}]]}
};
/* ---------- 만렙 120: 앞선 표에 새 줄을 더한다 ---------- */
(()=>{const A=window.V34,B=window.V35,V=window.V37;if(!A||!B||!V||!window.V38.ground)return;V.lvmax=120;
 A.mat.hmark={n:'사냥 징표',p:8};
 Object.assign(A.wep,{g65:{n:'타조깃 창',v:118,lv:65,g:4},g80:{n:'우르스 도끼',v:148,lv:80,g:4},g95:{n:'레오 발톱칼',v:180,lv:95,g:4},g110:{n:'별밤 창',v:216,lv:110,g:4},byeorak_d:{n:'벼락신의 뿔창',v:192,lv:90,g:4}});
 Object.assign(A.arm,{g65:{n:'타조깃 옷',v:102,lv:65,g:4},g80:{n:'우르스 갑옷',v:128,lv:80,g:4},g95:{n:'레오 갈기옷',v:156,lv:95,g:4},g110:{n:'별밤 갑주',v:188,lv:110,g:4},taesan_d:{n:'태산신의 갑주',v:166,lv:90,g:4}});
 const ac=(n,a,s,d2,h,lv)=>({n,d:`공격 +${a} · 순발 +${s} · 방어 +${d2} · HP +${h}`,need:1,a,s,d2,h,g:4,lv});
 Object.assign(A.acc,{g65:ac('타조깃 장식',46,19,15,170,65),g80:ac('우르스 뿔피리',58,23,20,220,80),g95:ac('레오 송곳니',72,27,26,280,95),g110:ac('별밤 고리',90,32,33,350,110),geumeum_d:ac('검은 달의 눈동자',78,30,28,300,90)});
 B.sets.push({k:'g65',n:'바람을 가르는 자',wep:'g65',arm:'g65',acc:'g65',two:{a:18,s:6},three:{a:40,s:16,h:140}},{k:'g80',n:'우르스를 이긴 자',wep:'g80',arm:'g80',acc:'g80',two:{h:120,d:12},three:{h:260,d:32,a:36}},
  {k:'g95',n:'사자의 심장',wep:'g95',arm:'g95',acc:'g95',two:{a:30,d:12},three:{a:66,d:30,h:240,s:10}},{k:'g110',n:'별밤의 주인',wep:'g110',arm:'g110',acc:'g110',two:{a:40,h:160},three:{a:90,d:44,h:360,s:18}},
  {k:'giant_d',n:'신이 된 사냥꾼',wep:'byeorak_d',arm:'taesan_d',acc:'geumeum_d',two:{h:180,a:28,d:12},three:{h:380,a:70,d:42,s:18}});
 for(const[t,k]of[['arm','taesan_d'],['wep','byeorak_d'],['acc','geumeum_d']])A.craft.push({out:[t,k],need:{giantheart:12},sh:40000,lv:90});
 // 거대 보스의 네 번째 토벌
 const G=V.giant;if(G){G.tiers.push({k:'d',n:'신의 토벌',lv:92,rec:'Lv90~120',hp:8.6,atk:1.05});G.first.d={sh:30000,mat:[['giantheart',5],['starstone',10],['core',3]],egg:[3]};G.again.d={sh:4000,mat:[['starstone',4]]}}
 // 도전의 돌탑 100층
 B.towerMax=100;const T=B.tower,P=(f,r)=>T[f]=T[f]||r;P(45,{sh:9000,egg:[2]});P(50,{sh:10000,mat:[['starstone',4],['core',1]]});P(55,{sh:11000,mat:[['hmark',30]]});P(60,{sh:14000,pet:[['starhorn',60,1]]});P(65,{sh:14000,mat:[['hmark',50]]});P(70,{sh:16000,egg:[3]});
 P(75,{sh:18000,mat:[['core',3],['starstone',6]]});P(80,{sh:22000,pet:[['magmahorn',80,1]]});P(85,{sh:22000,mat:[['hmark',100]]});P(90,{sh:26000,egg:[3,3]});P(95,{sh:30000,mat:[['core',5],['giantheart',5]]});P(100,{sh:60000,pet:[['primelion',100,1]],mat:[['hmark',200]]});
 // 레벨 선물과 업적 보상
 B.level.push([70,{sh:15000,egg:[2,2]}],[80,{sh:20000,mat:[['hmark',40]],egg:[2]}],[90,{sh:26000,egg:[3]}],[100,{sh:40000,pet:[['moonmane',60,1]]}],[110,{sh:50000,mat:[['hmark',120]],egg:[3]}],[120,{sh:100000,egg:[3,3,3]}]);
 Object.assign(B.ach,{hg100:{sh:3000,mat:[['hmark',10]]},hg1000:{sh:20000,mat:[['hmark',80]],egg:[3]},hgb:{sh:30000,mat:[['hmark',100]],egg:[3]},lv90:{sh:30000,mat:[['core',5]]},lv120:{sh:80000,mat:[['core',10]],egg:[3]}});
 Object.assign(B.title,{hg100:{h:15,a:1},hg1000:{a:8,h:60,d:4},hgb:{a:8,d:8,h:60},lv90:{a:8,d:8,h:70,s:4},lv120:{a:15,d:15,h:150,s:8}})})();
/* 기술서를 새 기술에 맞춘다: 물건 이름표(bk_*)는 그대로 두고 가르치는 기술만 바꾼다. 없어진 기술서(맹독, 자장가, 껍질)는 비슷한 것으로 바꿔 준다. 상점에서는 「펫 기술 상점」만 판다 */
(()=>{const A=window.V35,K=window.V38.skills;if(!A||!K)return;const N={bk_poison:'bk_stun',bk_sleep:'bk_stun',bk_brk:'bk_mega'},fix=o=>{if(!o||typeof o!='object')return;if(Array.isArray(o)&&typeof o[0]=='string'&&N[o[0]])o[0]=N[o[0]];for(const v of Object.values(o))fix(v)};
 A.books={};for(const k in K.list){const s=K.list[k];A.books[s.bk]={n:`기술서 「${s.n}」`,book:[s.n,'s_'+k],p:0}}A.bookShop={};if(A.fboss)A.fboss.books=['bk_stun','bk_up','bk_weak'];for(const k in A)if(k!='books'&&k!='fboss')fix(A[k])})();
