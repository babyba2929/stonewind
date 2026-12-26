/* v3.8 의 숫자와 글. 코드는 src/patches/v38_*.js */
window.V38={
 /* 주인공 다섯. n 이름(이야기의 「나루」를 이 이름으로 바꿔 보여 준다. 받침이 없는 이름만), d 한 줄 소개. 그림은 ext/characters/<키>/ */
 heroes:{hero:{n:'나루',d:'바람처럼 잘 뛰는 더벅머리 사냥꾼'},hero2:{n:'두루',d:'숲에서 자라 어디든 길을 찾아내는 소년'},hero3:{n:'하루',d:'겁이 없고 웃음이 많은 붉은 머리 소녀'},hero4:{n:'미루',d:'물가 마을에서 조개를 모으며 자란 소녀'},hero5:{n:'우루',d:'맨손으로 들소를 넘긴다는 힘센 사냥꾼'}},
 /* 전투에 들어가는 장면 (밀리초). [「!」가 뜨고 둘레가 어두워진다, 발톱 자국이 검게 덮는다, 깜깜하다, 전투 장소가 드러난다]
    wild 보통 전투, fast 자동으로 돌아다니며 알아서 싸울 때, boss 보스, back 지도로 돌아올 때 걷히는 시간. null 이면 예전처럼 바로 들어간다 */
 enc:{wild:[390,240,140,360],fast:[230,150,80,240],boss:[600,300,820,480],back:300},
 /* 부족 명성. pt 한 번에 오르는 명성, ranks 등급 {at 명성, n 이름, d 좋은 점, rw 한 번 받는 선물}, sale 이 등급부터 상점 물건이 off 만큼 싸다 */
 fame:{pt:{win:1,ask:20,hunt:20,boss:50,giant:30,day:30,story:20},sale:{rank:4,off:.1},ranks:[
  {at:0,n:'떠돌이',d:''},
  {at:50,n:'새내기 사냥꾼',d:'초급 탑승서',rw:{sh:200,item:[['big',2]]}},
  {at:300,n:'믿음직한 사냥꾼',d:'중급 탑승서',rw:{sh:600,item:[['honey',2]],egg:[1]}},
  {at:1000,n:'부족의 용사',d:'고급 탑승서',rw:{sh:2000,egg:[2]}},
  {at:2500,n:'부족의 영웅',d:'상점 물건 10% 싸게',rw:{sh:6000,egg:[2,2]}},
  {at:5000,n:'돌바람의 전설',d:'온 부족이 우러러본다',rw:{sh:15000,egg:[3]}}]},
 /* 펫 탑승서. n 이름, d 탈 수 있는 무리, rank 받을 수 있는 부족 명성 등급, pets 탈 수 있는 펫 (여기 적힌 것만 탈 수 있다), gift 받을 때 하나 고르는 펫 (레벨 1)
    more 지역마다 이 펫들이 더 자주 나오게 하는 값 [지역, 펫, 무게] */
 ride:{tiers:[
  {n:'초급 탑승서',d:'레오 둘, 라키오 둘',rank:1,pets:['lion_green','lion_tawny','dino_blue','dino_yellow'],gift:['lion_green','lion_tawny','dino_blue','dino_yellow']},
  {n:'중급 탑승서',d:'타이거 둘, 러너 둘',rank:2,pets:['sand','brook','flamecrest','wavecrest'],gift:['sand','brook','flamecrest','wavecrest']},
  {n:'고급 탑승서',d:'귀한 펫과 사신수',rank:3,pets:['lion_gold','silverhorn','silver_cragdragon','wyvern','cheongryong','baekho','jujak','hyeonmu'],gift:['lion_gold','silverhorn']}],
  more:[['grass','lion_tawny',3],['grass','dino_yellow',3],['south','lion_tawny',3],['south','dino_yellow',3],['jungle','lion_green',3],['jungle','dino_blue',3],['lake','brook',3],['coast','brook',4],['dry','sand',5],['volcano','flamecrest',4],['jungle','wavecrest',3],['aurora','lion_gold',2],['highland','silverhorn',3]]},
 /* 펫 기술. 모든 펫은 공격과 방어를 할 줄 알고, 나머지는 여기 있는 공통 기술을 배운다. n 이름, d 한 줄 설명, p 값, bk 기술서의 물건 이름표, auto 저절로 되는 기술, q 상점에서 열리는 퀘스트 {t 글, f 세는 것, n 수}
    k: m 위력, x 때리는 횟수, all 적 모두, miss 빗나갈 확률, h 회복, fx 상태 이상, up 다음 공격이 몇 배, p 저절로 될 확률. max 한 마리가 더 배우는 수(공격, 방어를 빼고), gift 예전부터 키우던 펫이 있으면 주는 기술서 */
 skills:{max:2,gift:['double','sweep','deadly','guard'],list:{
  double:{n:'더블공격',d:'같은 상대를 두 번 때린다',p:600,bk:'bk_drain',k:{m:.8,x:2}},
  sweep:{n:'휩쓸기',d:'적 모두를 한꺼번에 때린다',p:1500,bk:'bk_storm',k:{m:.8,all:1}},
  deadly:{n:'일격필살',d:'아주 세게 때린다. 가끔 빗나간다',p:1500,bk:'bk_mega',k:{m:2.6,miss:.22}},
  lick:{n:'상처 핥기',d:'가장 다친 우리 편의 체력을 채운다',p:800,bk:'bk_mend',k:{h:.35}},
  guard:{n:'충견 진돗개',d:'나루가 맞을 것을 절반은 대신 맞는다',p:2000,bk:'bk_wall',auto:1,k:{p:.5}},
  bash:{n:'박치기',d:'때리고 가끔 기절시킨다',p:1000,bk:'bk_stun',k:{m:1.15,fx:'stun'},q:{t:'전투 100번 이기기',f:'win',n:100}},
  charge:{n:'기 모으기',d:'한 번 쉬고, 다음 공격이 세 배로 아프다',p:1000,bk:'bk_up',k:{up:3},q:{t:'투기장에서 3명 이기기',f:'arena',n:3}},
  counter:{n:'반격',d:'맞으면 가끔 바로 되받아친다',p:2000,bk:'bk_weak',auto:1,k:{p:.4,m:.9},q:{t:'사냥꾼의 의뢰 5번 끝내기',f:'hunt',n:5}}}},
 /* 레벨업 사냥터. 짐승이 다섯 마리씩 나온다. list 의 lv 레벨대, t 나오는 짐승 [종, 빈도], boss 우두머리의 종, xp 경험치 배수, mark 이길 때마다 얻는 징표, tx 바닥, dk 둘레의 나무와 바위, bgm 가락
    hp, atk 짐승이 약해지는 정도, bhp, batk 우두머리의 세기, bxp 우두머리의 경험치 배수, bossAt 몇 번 이길 때마다 우두머리가 나오는지, gold 복덩이 무리의 확률, heal 이길 때마다 되찾는 체력 비율, trade 징표 바꾸기 [징표 수, 보상] */
 ground:{hp:.62,atk:.9,bhp:6,batk:1.1,bxp:7,bossAt:25,gold:.04,heal:.4,
  bp:{sk:[{kind:'atk',w:3},{n:'짓밟기',kind:'one',m:1.5,w:2},{n:'울부짖기',kind:'all',m:.75,w:2},{n:'힘껏 들이받기',kind:'one',m:2,charge:'몸을 낮추고 힘을 모은다…',w:1}]},
  list:[
   {id:'hg1',n:'깡총 들판',lv:[5,14],xp:.7,mark:1,seed:311,tx:['grass','dirt','sand','water'],dk:['o_tree_g','o_bush','o_boulder','o_tree_v'],bgm:'grass',t:[['leaf',4],['ppul',4],['moonear',2]],boss:'moonear'},
   {id:'hg2',n:'돌진 언덕',lv:[15,24],xp:1,mark:1,seed:322,tx:['dirt','grass','dirt','water'],gr:'#dcbb7c',gr2:'#86b54e',dk:['o_tree_dry','o_boulder','o_crag','o_bush'],bgm:'grass',t:[['ember',5],['suncrest',3],['sand',2]],boss:'ember'},
   {id:'hg3',n:'첨벙 늪',lv:[25,34],xp:1.1,mark:1,water:4,seed:333,tx:['jungle','grass','dirt','water'],gr:'#4f8f42',gr2:'#3f7a3a',dk:['o_tree_j','o_fern','o_tree_n','o_bush'],bgm:'jungle',t:[['swamp',4],['pond',4],['glowtail',2]],boss:'swamp'},
   {id:'hg4',n:'꽁꽁 벌판',lv:[35,44],xp:1.2,mark:1,seed:344,tx:['snow','snowdeep','snow','ice'],gr:'#eaf2fa',gr2:'#d4e2f0',pc:'#f6fbff',dk:['o_tree_pine_snow','o_bush_snow','o_boulder_snow'],bgm:'snow',t:[['snowbull',4],['frostleaf',3],['frostmane',3]],boss:'snowbull'},
   {id:'hg5',n:'검은날개 골짜기',lv:[45,54],xp:1.3,mark:1,water:0,seed:355,tx:['volcanic','stone','cpath','lava'],gr:'#5e5753',gr2:'#6d6560',pc:'#857a72',dk:['o_crag','o_boulder','o_tree_dry'],bgm:'cave',t:[['coal',4],['gloombeak',4],['snowbird',2]],boss:'gloombeak'},
   {id:'hg6',n:'송곳니 고개',lv:[55,64],xp:1.5,mark:2,seed:366,tx:['jungle','dirt','sand','water'],gr:'#4f8f42',gr2:'#a8793f',dk:['o_tree_n','o_tree_p','o_crag','o_fern'],bgm:'jungle',t:[['fang',3],['sand',3],['dusk',2],['brook',2]],boss:'dusk'},
   {id:'hg7',n:'바람 달리기터',lv:[65,74],xp:1.7,mark:2,seed:377,tx:['sand','dryland','dirt','water'],gr:'#e2cf98',gr2:'#cdb676',dk:['o_palm','o_shrub_dry','o_boulder','o_tree_dry'],bgm:'grass',t:[['wavecrest',3],['flamecrest',3],['ashcrest',2],['leafcrest',2]],boss:'flamecrest'},
   {id:'hg8',n:'뿔왕 목장',lv:[75,84],xp:1.8,mark:3,seed:388,tx:['grass','jungle','dirt','water'],dk:['o_tree_c','o_boulder','o_fence','o_bush'],bgm:'grass',t:[['emberhorn',3],['jadehorn',3],['tidehorn',3],['silverhorn',1]],boss:'silverhorn'},
   {id:'hg9',n:'라키오 숲',lv:[85,94],xp:2,mark:3,seed:399,tx:['primal','primaldeep','dirt','water'],gr:'#4a8a3a',gr2:'#3a6a30',dk:['o_fern','o_boulder_moss','o_tree_p','o_fern'],bgm:'primal',t:[['dino_red',3],['dino_blue',3],['dino_brown',2],['dino_yellow',2]],boss:'amberneck'},
   {id:'hg10',n:'레오 언덕',lv:[95,104],xp:2,mark:4,seed:410,tx:['dirt','sand','grass','water'],gr:'#d9b26a',gr2:'#e2cf98',dk:['o_crag','o_tree_v','o_boulder','o_tree_dry'],bgm:'grass',t:[['lion_green',3],['lion_tawny',4],['lion_red',2],['lion_gold',1]],boss:'lion_gold'},
   {id:'hg11',n:'얼음 왕국',lv:[105,114],xp:2,mark:4,seed:421,tx:['glacier','ice','snow','water'],gr:'#b8dcf0',gr2:'#9cc8e8',pc:'#eaf6ff',dk:['o_crag_ice','o_boulder_ice','o_tree_pine_snow'],bgm:'aurora',t:[['icegator',3],['frosthorn',3],['frostneck',2],['snowtiger',2]],boss:'steamback'},
   {id:'hg12',n:'별밤 끝',lv:[115,120],xp:1.8,mark:5,water:0,seed:432,tx:['stardust','starglass','stardust','water'],gr:'#3c2c5c',gr2:'#4c3a70',pc:'#5c4a80',dk:['o_crystal_star','o_boulder_star','o_crag_star'],bgm:'starfall',t:[['starhorn',3],['shadefang',3],['boltfang',3],['moonmane',1]],boss:'primelion'}],
  trade:[[3,{item:[['big',3]],d:'체력 120 회복 약 세 개'}],[25,{egg:[2],d:'품고 걸으면 귀한 펫이 나온다'}],[120,{egg:[3],d:'품고 걸으면 빛나는 펫이 나온다'}],
   [45,{gear:[['wep','g65']]}],[45,{gear:[['arm','g65']]}],[45,{gear:[['acc','g65']]}],[90,{gear:[['wep','g80']]}],[90,{gear:[['arm','g80']]}],[90,{gear:[['acc','g80']]}],
   [150,{gear:[['wep','g95']]}],[150,{gear:[['arm','g95']]}],[150,{gear:[['acc','g95']]}],[240,{gear:[['wep','g110']]}],[240,{gear:[['arm','g110']]}],[240,{gear:[['acc','g110']]}]]},
 /* 여러 층으로 된 굴. list 의 f 는 2층부터 차례로 {k 종류(n 보통, h 레벨업 명당, r 쉼터, b 맨 아래층), lv 레벨, th 모습(theme), t 나오는 짐승, chest 상자 둘, boss 명당의 우두머리}
    at 1층에서 내려가는 계단의 자리, boss 굴 주인의 종, first 처음 쓰러뜨렸을 때, ore 캐는 자리 [재료, 빛깔] (깊어질수록 뒤의 것). xp 보통 층의 경험치 배수, hx 명당은 같은 레벨대 사냥터의 몇 배, bhp, batk 굴 주인의 세기 */
 /* 환생. lv 할 수 있는 레벨, rate 물려받는 몫, xpMul 전에 가 본 레벨까지의 경험치 배수, over 이만큼 넘게 높은 짐승은 경험치를 더 쳐 주지 않는다, gifts [이름, 설명, 한 번 고를 때마다 늘어나는 몫], ghost 전생의 나 */
 rebirth:{lv:100,rate:.2,xpMul:2,over:10,gifts:{x:['빠른 발자국','경험치를 20% 더 받는다',.2],s:['부자의 손','스톤을 30% 더 받는다',.3],c:['짐승의 마음','포획이 15% 더 잘 된다',.15]},
  ghost:{hp:4.5,atk:.6,bp:{sk:[{kind:'atk',w:3},{n:'지난 생의 일격',kind:'one',m:1.5,w:2},{n:'별빛 휩쓸기',kind:'all',m:.9,w:2}],phase:[{hp:.4,msg:'그림자가 푸르게 타오른다!',fx:'up',t:4}]}}},
 caves:{xp:1.3,hx:1.2,bhp:6.5,batk:1.1,
  bp:{sk:[{kind:'atk',w:3},{n:'굴 무너뜨리기',kind:'all',m:.85,w:2},{n:'짓밟기',kind:'one',m:1.6,w:2},{n:'천장 떨어뜨리기',kind:'all',m:1.7,charge:'굴 천장이 우르르 흔들린다…',w:1}],phase:[{hp:.35,msg:'굴 주인이 미친 듯이 날뛰기 시작한다!',fx:'up',t:5}]},
  theme:{
   stone:{tx:['stone','rock','cpath','lava'],gr:'#5e5753',gr2:'#6d6560',pc:'#857a72',vig:'20,6,2',dk:['o_cave_rock_a','o_cave_rock_a','o_cave_rock_b','o_cave_rock_c','o_boulder']},
   ember:{tx:['volcanic','stone','cpath','lava'],gr:'#4a3a3c',gr2:'#5a4644',pc:'#7a5a4a',vig:'34,8,0',water:3,dk:['o_cave_rock_a','o_cave_rock_b','o_crag','o_boulder']},
   sand:{tx:['dryland','sand','cpath','water'],gr:'#c9ab72',gr2:'#d8c08c',pc:'#e6d6aa',vig:'30,18,4',water:1,dk:['o_crag','o_boulder','o_cave_rock_c']},
   wind:{tx:['rock','stone','cpath','water'],gr:'#6f7a84',gr2:'#808c96',pc:'#a6b2ba',vig:'8,14,24',dk:['o_cave_rock_a','o_cave_rock_c','o_crag','o_node_crystal']},
   ice:{tx:['icefloor','glacier','icepath','water'],gr:'#5f86b0',gr2:'#6f98c4',pc:'#a8cbe6',vig:'6,14,40',dk:['o_cave_rock_a_ice','o_crag_ice','o_boulder_ice','o_cave_rock_c_ice']},
   deepice:{tx:['glacier','ice','icepath','water'],gr:'#86b8de',gr2:'#6a9ccc',pc:'#d2ecfb',vig:'4,10,46',dk:['o_crag_ice','o_crag_ice','o_boulder_ice','o_cave_rock_b_ice']},
   warm:{tx:['warmsoil','icefloor','icepath','hotspring'],gr:'#9a7a5c',gr2:'#7d98b4',pc:'#c8dcea',vig:'30,18,14',water:4,bgm:'morak',dk:['o_boulder_ice','o_crag_ice','o_bush_snow']},
   moss:{tx:['primaldeep','volcanic','cpath','water'],gr:'#3a5a30',gr2:'#4a3a3c',pc:'#8a7a5a',vig:'4,18,6',dk:['o_boulder_moss','o_fern','o_cave_rock_a','o_boulder_moss']},
   garden:{tx:['primal','primaldeep','cpath','water'],gr:'#4a8a3a',gr2:'#3a6a30',pc:'#a89a72',vig:'6,20,8',water:4,bgm:'isle',dk:['o_fern','o_boulder_moss','o_bush','o_fern']},
   star:{tx:['starglass','stardust','starglass','water'],gr:'#2c2450',gr2:'#3c2c5c',pc:'#6a58a0',vig:'8,2,34',water:0,bgm:'starfall',dk:['o_crystal_star','o_crag_star','o_boulder_star']},
   heart:{tx:['starglass','volcanic','stardust','lava'],gr:'#2c2450',gr2:'#5a2a2a',pc:'#7a5a9a',vig:'36,2,18',water:3,bgm:'starfall',dk:['o_crag_star','o_crystal_star','o_cave_rock_b','o_crag_star']}},
  list:{
   cave:{seed:7100,at:[10,5],boss:'rock',ms:1.7,first:{sh:4000,item:[['bk_stun',1]],egg:[2],mat:[['hmark',10]]},ore:[['ore','#c8b090'],['cinder','#ff9a5c']],f:[
     {k:'h',lv:[14,18],th:'stone',t:[['coal',4],['ember',4],['dusk',1]],boss:'ember',chest:[{sh:500,item:[['big',3]]},{sh:300,mat:[['ore',4]]}]},
     {k:'b',lv:[17,21],th:'ember',t:[['rock',4],['coal',3],['lion_red',1],['dusk',2]],chest:[{sh:700,item:[['elixir',2]]},{sh:400,egg:[1]}]}]},
   sandcave:{seed:7200,at:[10,6],boss:'boltfang',ms:2,first:{sh:6000,egg:[2],mat:[['hmark',14],['core',1]]},ore:[['sandglass','#ffe2a0'],['ore','#c8b090']],f:[
     {k:'n',lv:[19,23],th:'sand',t:[['rock',3],['sand',4],['coal',2]],chest:[{sh:700,item:[['big',4]]},{sh:400,mat:[['sandglass',4]]}]},
     {k:'h',lv:[22,27],th:'sand',t:[['sand',3],['ashcrest',4],['ember',3]],boss:'ashcrest',chest:[{sh:900,item:[['honey',2]]},{sh:500,mat:[['hmark',8]]}]},
     {k:'b',lv:[26,30],th:'ember',t:[['dino_brown',3],['rock',3],['sand',3]],chest:[{sh:1200,item:[['elixir',2]]},{sh:600,egg:[2]}]}]},
   windcave:{seed:7300,at:[12,6],boss:'shadefang',ms:2,first:{sh:9000,item:[['bk_up',1]],egg:[2],mat:[['hmark',20],['core',1]]},ore:[['windstone','#bfe8ff'],['ore','#c8b090'],['core','#ffb0ff']],f:[
     {k:'n',lv:[27,31],th:'wind',t:[['dusk',3],['fang',3],['coal',2]],chest:[{sh:1200,item:[['big',5]]},{sh:600,mat:[['windstone',4]]}]},
     {k:'h',lv:[30,35],th:'wind',t:[['fang',4],['gloombeak',4],['shadefang',1]],boss:'gloombeak',chest:[{sh:1400,item:[['elixir',2]]},{sh:700,mat:[['hmark',10]]}]},
     {k:'n',lv:[34,38],th:'stone',t:[['silverhorn',2],['dusk',3],['rock',3]],chest:[{sh:1600,item:[['feather',3]]},{sh:800,egg:[1]}]},
     {k:'b',lv:[38,42],th:'wind',t:[['silverhorn',3],['jadehorn',2],['shadefang',3]],chest:[{sh:2200,egg:[2]},{sh:1000,mat:[['core',1]]}]}]},
   icecave:{seed:7400,at:[17,6],boss:'snowtiger',ms:2.1,first:{sh:16000,item:[['bk_weak',1]],egg:[2,2],mat:[['hmark',35],['core',2]]},ore:[['frost','#bfe8ff'],['iceshard','#8fd0ff'],['aurorashard','#b8ffd8']],f:[
     {k:'n',lv:[30,34],th:'ice',t:[['icegator',3],['snowbull',3],['frostmane',3]],chest:[{sh:1500,item:[['big',5]]},{sh:800,mat:[['iceshard',3]]}]},
     {k:'h',lv:[34,39],th:'ice',t:[['snowbull',4],['frostleaf',4],['snowbird',2]],boss:'snowbird',chest:[{sh:1800,item:[['elixir',2]]},{sh:900,mat:[['hmark',12]]}]},
     {k:'r',th:'warm',chest:[{sh:2000,item:[['hotegg',5]]}]},
     {k:'n',lv:[40,45],th:'deepice',t:[['frosthorn',3],['icegator',3],['frostneck',2]],chest:[{sh:2400,item:[['feather',3]]},{sh:1200,egg:[2]}]},
     {k:'h',lv:[45,51],th:'deepice',t:[['icegator',3],['frostmane',4],['snowcrest',3]],boss:'frosthorn',chest:[{sh:2800,item:[['elixir',3]]},{sh:1400,mat:[['hmark',18]]}]},
     {k:'b',lv:[50,56],th:'deepice',t:[['snowtiger',2],['frosthorn',4],['steamback',2]],chest:[{sh:4000,egg:[2]},{sh:2000,mat:[['core',2]]}]}]},
   abyss:{seed:7500,at:[18,7],boss:'primelion',ms:2.6,lh:150,first:{sh:60000,egg:[3,3],mat:[['hmark',120],['core',5],['giantheart',3]]},ore:[['fossil','#ffe2b0'],['starstone','#c79bff'],['core','#ffb0ff']],f:[
     {k:'n',lv:[53,58],th:'ember',t:[['magmahorn',3],['amberneck',3],['rock',2]],chest:[{sh:4000,item:[['elixir',3]]},{sh:2000,mat:[['fossil',4]]}]},
     {k:'h',lv:[57,63],th:'moss',t:[['fossilcrest',5],['gloombeak',3],['boltfang',2]],boss:'fossilcrest',chest:[{sh:4500,mat:[['hmark',20]]},{sh:2200,egg:[2]}]},
     {k:'n',lv:[62,68],th:'moss',t:[['boltfang',3],['magmahorn',3],['amberneck',3]],chest:[{sh:5000,item:[['feather',5]]},{sh:2500,mat:[['starstone',2]]}]},
     {k:'r',th:'garden',chest:[{sh:6000,item:[['elixir',5]]}]},
     {k:'h',lv:[68,75],th:'ember',t:[['magmahorn',3],['emberhorn',3],['coal',4]],boss:'magmahorn',chest:[{sh:6500,mat:[['hmark',30]]},{sh:3000,egg:[2]}]},
     {k:'n',lv:[75,82],th:'star',t:[['starhorn',3],['amberneck',2],['boltfang',3]],chest:[{sh:7500,mat:[['starstone',4]]},{sh:3500,item:[['elixir',5]]}]},
     {k:'h',lv:[82,90],th:'star',t:[['starhorn',3],['shadefang',4],['glowtail',3]],boss:'starhorn',chest:[{sh:9000,mat:[['hmark',50]]},{sh:4500,egg:[3]}]},
     {k:'n',lv:[90,100],th:'star',t:[['starhorn',3],['moonmane',1],['boltfang',4]],chest:[{sh:11000,mat:[['core',3]]},{sh:5500,mat:[['starstone',6]]}]},
     {k:'b',lv:[100,112],th:'heart',t:[['primelion',1],['starhorn',3],['magmahorn',4],['boltfang',3]],chest:[{sh:15000,egg:[3]},{sh:8000,mat:[['hmark',80]]}]}]}}}
};
/* ---------- 만렙 120: 앞선 표에 새 줄을 더한다 ---------- */
(()=>{const A=window.V34,B=window.V35,V=window.V37;if(!A||!B||!V||!window.V38.ground)return;V.lvmax=120;
 A.mat.hmark={n:'사냥 징표',p:8};
 Object.assign(A.wep,{g65:{n:'바람깃털 창',v:118,lv:65,g:4},g80:{n:'뿔왕 도끼',v:148,lv:80,g:4},g95:{n:'레오 발톱칼',v:180,lv:95,g:4},g110:{n:'별밤 창',v:216,lv:110,g:4},byeorak_d:{n:'벼락신의 뿔창',v:192,lv:90,g:4}});
 Object.assign(A.arm,{g65:{n:'바람깃털 옷',v:102,lv:65,g:4},g80:{n:'뿔왕 갑옷',v:128,lv:80,g:4},g95:{n:'레오 갈기옷',v:156,lv:95,g:4},g110:{n:'별밤 갑주',v:188,lv:110,g:4},taesan_d:{n:'태산신의 갑주',v:166,lv:90,g:4}});
 const ac=(n,a,s,d2,h,lv)=>({n,d:`공격력 +${a} · 순발력 +${s} · 방어력 +${d2} · 체력 +${h}`,need:1,a,s,d2,h,g:4,lv});
 Object.assign(A.acc,{g65:ac('바람깃털 장식',46,19,15,170,65),g80:ac('뿔왕 피리',58,23,20,220,80),g95:ac('레오 송곳니',72,27,26,280,95),g110:ac('별밤 고리',90,32,33,350,110),geumeum_d:ac('검은 달의 눈동자',78,30,28,300,90)});
 B.sets.push({k:'g65',n:'바람을 가르는 자',wep:'g65',arm:'g65',acc:'g65',two:{a:18,s:6},three:{a:40,s:16,h:140}},{k:'g80',n:'뿔왕을 이긴 자',wep:'g80',arm:'g80',acc:'g80',two:{h:120,d:12},three:{h:260,d:32,a:36}},
  {k:'g95',n:'사자의 심장',wep:'g95',arm:'g95',acc:'g95',two:{a:30,d:12},three:{a:66,d:30,h:240,s:10}},{k:'g110',n:'별밤의 주인',wep:'g110',arm:'g110',acc:'g110',two:{a:40,h:160},three:{a:90,d:44,h:360,s:18}},
  {k:'giant_d',n:'신이 된 사냥꾼',wep:'byeorak_d',arm:'taesan_d',acc:'geumeum_d',two:{h:180,a:28,d:12},three:{h:380,a:70,d:42,s:18}});
 for(const[t,k]of[['arm','taesan_d'],['wep','byeorak_d'],['acc','geumeum_d']])A.craft.push({out:[t,k],need:{giantheart:12},sh:40000,lv:90});
 // 거대 보스의 네 번째 토벌
 const G=V.giant;if(G){G.tiers.push({k:'d',n:'신의 토벌',lv:92,rec:'Lv90~120',hp:8.6,atk:1.05});G.first.d={sh:30000,mat:[['giantheart',5],['starstone',10],['core',3]],egg:[3]};G.again.d={sh:4000,mat:[['starstone',4]]}}
 // 도전의 돌탑 100층
 B.towerMax=100;const T=B.tower,P=(f,r)=>T[f]=T[f]||r;P(45,{sh:9000,egg:[2]});P(50,{sh:10000,mat:[['starstone',4],['core',1]]});P(55,{sh:11000,mat:[['hmark',30]]});P(60,{sh:14000,pet:[['starhorn',60,1]]});P(65,{sh:14000,mat:[['hmark',50]]});P(70,{sh:16000,egg:[3]});
 P(75,{sh:18000,mat:[['core',3],['starstone',6]]});P(80,{sh:22000,pet:[['magmahorn',80,1]]});P(85,{sh:22000,mat:[['hmark',100]]});P(90,{sh:26000,egg:[3,3]});P(95,{sh:30000,mat:[['core',5],['giantheart',5]]});P(100,{sh:60000,pet:[['primelion',100,1]],mat:[['hmark',200]]});
 A.shop.deep={n:'굴 장수 두더지',hi:'이 깊은 데까지 온 손님은 오랜만이야. 필요한 건 다 있어.',item:['big','elixir','feather','antidote','lure','honey']};
 Object.assign(B.ach,{cvb:{sh:40000,mat:[['hmark',100]],egg:[3]},cvx:{sh:5000,item:[['elixir',5]]},cv10:{sh:15000,egg:[3]}});Object.assign(B.title,{cvb:{a:8,d:8,h:60},cvx:{s:3,h:20},cv10:{a:6,h:50}});
 // 레벨 선물과 업적 보상
 B.level.push([70,{sh:15000,egg:[2,2]}],[80,{sh:20000,mat:[['hmark',40]],egg:[2]}],[90,{sh:26000,egg:[3]}],[100,{sh:40000,pet:[['moonmane',60,1]]}],[110,{sh:50000,mat:[['hmark',120]],egg:[3]}],[120,{sh:100000,egg:[3,3,3]}]);
 Object.assign(B.ach,{hg100:{sh:3000,mat:[['hmark',10]]},hg1000:{sh:20000,mat:[['hmark',80]],egg:[3]},hgb:{sh:30000,mat:[['hmark',100]],egg:[3]},lv90:{sh:30000,mat:[['core',5]]},lv120:{sh:80000,mat:[['core',10]],egg:[3]}});
 Object.assign(B.title,{hg100:{h:15,a:1},hg1000:{a:8,h:60,d:4},hgb:{a:8,d:8,h:60},lv90:{a:8,d:8,h:70,s:4},lv120:{a:15,d:15,h:150,s:8}})})();
/* 기술서를 새 기술에 맞춘다: 물건 이름표(bk_*)는 그대로 두고 가르치는 기술만 바꾼다. 없어진 기술서(맹독, 자장가, 껍질)는 비슷한 것으로 바꿔 준다. 상점에서는 「펫 기술 상점」만 판다 */
(()=>{const A=window.V35,K=window.V38.skills;if(!A||!K)return;const N={bk_poison:'bk_stun',bk_sleep:'bk_stun',bk_brk:'bk_mega'},fix=o=>{if(!o||typeof o!='object')return;if(Array.isArray(o)&&typeof o[0]=='string'&&N[o[0]])o[0]=N[o[0]];for(const v of Object.values(o))fix(v)};
 A.books={};for(const k in K.list){const s=K.list[k];A.books[s.bk]={n:`기술서 「${s.n}」`,book:[s.n,'s_'+k],p:0}}A.bookShop={};if(A.fboss)A.fboss.books=['bk_stun','bk_up','bk_weak'];for(const k in A)if(k!='books'&&k!='fboss')fix(A[k])})();
/* ---------- 환생 업적과 칭호 ---------- */
(()=>{const B=window.V35;if(!B||!window.V38.rebirth)return;Object.assign(B.title||(B.title={}),{rb1:{h:120,a:14,d:12,s:5},rb3:{h:220,a:26,d:22,s:9},rb7:{h:400,a:48,d:40,s:16}});Object.assign(B.ach||(B.ach={}),{rb1:{sh:50000,egg:[3]},rb3:{sh:120000,egg:[3,3]},rb7:{sh:300000,egg:[3,3,3]}})})();
/* ---------- 제작 ---------- 희귀(g 3) 이상 장비는 상점에서 팔지 않는다. 만들거나, 짐승과 보스에게서 얻거나, 사냥 징표로 바꾼다. 없던 제작법을 더한다 (out 만들 것, need 재료, sh 스톤) */
(()=>{const A=window.V34;if(!A||!A.craft)return;const has=(t,k)=>A.craft.some(r=>r.out[0]==t&&r.out[1]==k),add=(t,k,need,sh)=>{if(!has(t,k))A.craft.push({out:[t,k],need,sh})};
 add('wep','flintaxe',{flint:4,cord:2},60);add('arm','bone',{bone:5,hide:3},90);add('wep','blade',{flint:6,bone:4},160);add('arm','scale',{scale:6,hide:4},160);
 add('wep','galespear',{windstone:5,ore:5,tusk:6},900);add('arm','sandplate',{sandglass:5,scale:6,ore:3},480);add('arm','furcoat',{hide:12,down:8,frost:4},850);add('wep','moonblade',{windstone:8,sandglass:6,ore:8},1500);add('arm','galeplate',{windstone:8,hide:10,ore:6},1400);
 add('acc','wolffang',{tusk:10,windstone:4,cord:6},800);add('acc','snowflake',{iceshard:6,snowbloom:8},900);add('acc','glacierring',{iceshard:10,warmstone:5,ore:6},2600);add('acc','aurorafeather',{aurorashard:10,down:10,core:1},6000);
 for(const[g,n]of[['g65',45],['g80',90],['g95',150],['g110',240]])for(const t of['wep','arm','acc'])add(t,g,{hmark:n},0);
 for(const k in A.shop)for(const t of['wep','arm','acc'])if(A.shop[k][t]){A.shop[k][t]=A.shop[k][t].filter(x=>!(({...A[t]}[x]||{}).g>=3));if(!A.shop[k][t].length)delete A.shop[k][t]}})();
/* 모든 펫과 보스의 속성 [지,수,화,풍], 합 10. 이 표가 species.js 의 값보다 앞선다.
   이웃한 속성끼리만 섞인다: 지수, 수화, 화풍, 풍지. 지화, 수풍은 서로 지워져서 쓰지 않는다 (잘못 적으면 게임이 고쳐 읽는다).
   그림의 색을 따른다: 초록·갈색 지, 파랑·하늘 수, 빨강·주황 화, 노랑·하양·은색 풍, 보라는 수화. 사신수 넷은 네 제단에 맞춰 하나씩 */
window.V38.elems={
  ppul:[0,0,6,4],leaf:[7,0,0,3],pond:[0,10,0,0],vine:[7,0,0,3],swamp:[4,6,0,0],fang:[8,0,0,2],sand:[0,0,3,7],brook:[2,8,0,0],
  dusk:[0,0,9,1],ember:[0,0,10,0],rock:[10,0,0,0],coal:[0,0,6,4],lord:[0,0,10,0],lion_green:[7,3,0,0],lion_red:[0,0,9,1],lion_tawny:[6,0,0,4],
  lion_gold:[0,0,2,8],dino_red:[0,0,7,3],dino_blue:[3,7,0,0],dino_brown:[8,0,0,2],dino_yellow:[4,0,0,6],wavecrest:[0,8,2,0],flamecrest:[0,0,8,2],suncrest:[0,0,3,7],
  ashcrest:[0,0,2,8],leafcrest:[8,0,0,2],emberhorn:[0,0,8,2],jadehorn:[6,4,0,0],silverhorn:[3,0,0,7],tidehorn:[3,7,0,0],apricot_pig:[0,0,6,4],wyvern:[0,0,10,0],
  goldboar:[0,0,0,10],horned_boar:[0,0,0,10],greenboar:[10,0,0,0],mammoth:[7,3,0,0],spotted_pig:[0,0,0,10],silver_pig:[1,0,0,9],brownboar:[8,0,0,2],cerulean_frill:[0,8,2,0],
  cinder_frill:[0,0,6,4],gold_frill:[0,0,3,7],ruby_frill:[0,0,8,2],fern_frill:[7,3,0,0],ruby_cragdragon:[0,0,9,1],jade_cragdragon:[6,4,0,0],silver_cragdragon:[2,0,0,8],river_cragdragon:[1,9,0,0],
  hyeonmu:[10,0,0,0],baekho:[0,10,0,0],jujak:[0,0,10,0],cheongryong:[0,0,0,10],ttungtti:[7,0,0,3],tongtong:[3,7,0,0],ppangppang:[0,0,3,7],mallang:[0,0,6,4],
  tosil:[0,6,4,0],snowbull:[2,0,0,8],frostleaf:[2,8,0,0],snowcrest:[0,0,3,7],snowbird:[3,7,0,0],frostmane:[0,7,3,0],frostneck:[3,7,0,0],icegator:[2,8,0,0],
  frosthorn:[1,9,0,0],snowtiger:[0,0,1,9],steamback:[0,5,5,0],aurorabird:[0,6,4,0],glowtail:[6,4,0,0],moonear:[0,5,5,0],gloombeak:[0,7,3,0],shadefang:[0,4,6,0],
  starhorn:[2,8,0,0],moonmane:[0,0,3,7],fossilcrest:[7,0,0,3],amberneck:[0,0,6,4],magmahorn:[0,0,10,0],boltfang:[0,0,2,8],primelion:[5,0,0,5],cloudsheep:[0,0,3,7],
  bloomhare:[0,0,7,3],cloudcrest:[0,0,1,9],pearlneck:[3,7,0,0],skyfang:[2,8,0,0],goldhorn:[4,0,0,6],dawnwing:[0,0,8,2],sunmane:[0,0,4,6],icelord:[1,9,0,0],
  taesan:[9,0,0,1],taesan2:[7,0,0,3],taesan3:[0,0,8,2],byeorak:[2,0,0,8],byeorak2:[2,8,0,0],byeorak3:[0,0,2,8],geumeum:[0,4,6,0],geumeum2:[0,6,4,0],
  geumeum3:[0,0,9,1]};
