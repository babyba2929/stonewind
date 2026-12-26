// 돌바람 부족 v3.4 자료 표 (2026-12-25). 숫자와 목록만 여기서 고친다. 게임 코드는 game/src/patches/v34_*.js 에 있다.
// 이 파일이 없어도 게임은 돈다 (그때는 코드 안의 기본값을 쓴다).
window.V34={v:1,
 // 사신수의 펫 ID (data/species.js 에 등록된 것만 쓰인다)
 sacred:['hyeonmu','baekho','jujak','cheongryong'],
 // 희귀도를 직접 정할 종 {펫 ID: 1 일반, 2 고급, 3 희귀, 4 영웅, 5 전설, 6 신수}. 적지 않은 종은 Lv1 능력치의 힘으로 정해진다
 rarity:{hyeonmu:6,baekho:6,jujak:6,cheongryong:6,lord:5,wyvern:4,mammoth:5,ttungtti:3,tongtong:3,ppangppang:3,mallang:3,tosil:3},
 // 넷째 기술 (Lv15, 사신수는 Lv13) {펫 ID: [이름, 종류, {m:위력}]}. 종류: poison 독, sleep 수면, weak 공격↓, brk 방어↓, stun 기절, wall 우리 편 방어↑, up 우리 편 공격↑, mega 엄청난 한 방, storm 센 전체 공격
 // 적지 않은 종은 대표 속성에 따라 정해진다 (지 독, 수 공격↓, 화 방어↓, 풍 수면. 방어가 가장 높은 종은 우리 편 방어↑)
 skill4:{hyeonmu:['현무의 수호','wall'],baekho:['백호의 일섬','mega'],jujak:['주작의 겁화','storm',{m:1.35}],cheongryong:['청룡의 뇌우','storm',{m:1.25}],
  mammoth:['얼음 발 구르기','stun'],wyvern:['노을 불비','storm'],lion_gold:['황금 갈기 포효','up'],rock:['바위 웅크리기','wall'],leaf:['풀잎 자장가','sleep'],pond:['거품 장막','wall'],
  ttungtti:['모두 모여라!','up'],tongtong:['약점 간파','brk'],ppangppang:['신나는 빵빵춤','up'],mallang:['포근히 감싸기','wall'],tosil:['간질간질 가루','weak']},

 /* ----- 장비 -----  v 공격(무기)·방어(갑옷), lv 착용 레벨, g 등급 1 일반 2 고급 3 희귀 4 전설, p 상점 값(스톤). 기존 장비는 lv, g, p 만 덧붙인다 */
 wep:{club:{lv:1,g:1},axe:{lv:2,g:1,p:120},spear:{lv:6,g:1,p:320},blade:{lv:10,g:2,p:650},
  flintaxe:{n:'부싯돌 도끼',v:9,lv:4,g:1,p:210},harpoon:{n:'고래뼈 작살',v:14,lv:8,g:2,p:460},fangblade:{n:'송곳니 칼',v:22,lv:13,g:2},
  sunspear:{n:'햇살창',v:27,lv:17,g:3,p:1500},galespear:{n:'바람살 창',v:33,lv:22,g:3,p:2600},moonblade:{n:'달빛 흑요검',v:40,lv:26,g:3},godspear:{n:'사신의 창',v:52,lv:30,g:4}},
 arm:{none:{lv:1,g:1},hide:{lv:1,g:1,p:100},bone:{lv:6,g:1,p:280},scale:{lv:10,g:2,p:620},
  vinecoat:{n:'덩굴 엮은 옷',v:5,lv:3,g:1,p:170},shellmail:{n:'조개 갑옷',v:11,lv:8,g:2,p:500},drakemail:{n:'용비늘 갑옷',v:19,lv:13,g:2},
  sandplate:{n:'모래거북 갑주',v:24,lv:17,g:3},furcoat:{n:'설산 털옷',v:29,lv:22,g:3,p:2400},galeplate:{n:'바람지기 갑주',v:35,lv:26,g:3},godmail:{n:'사신의 갑주',v:45,lv:30,g:4}},
 // 장신구: h HP, a 공격, d2 방어, s 순발, c 포획 배수. d 는 설명
 acc:{fern:{g:1},plume:{g:1},fangs:{g:1},pipe:{g:2},bead:{g:2},shield:{g:2},
  shellcharm:{n:'물결 조개 목걸이',d:'체력 +40',h:40,g:2,lv:8,p:520},embercharm:{n:'불씨 부적',d:'공격력 +9',a:9,g:2,lv:10},sandanklet:{n:'모래 발찌',d:'순발력 +7',s:7,g:2,lv:14,p:900},
  tamebell:{n:'포획 방울',d:'포획이 훨씬 잘 된다',c:1.6,g:3,lv:8},wolffang:{n:'고원 늑대 송곳니',d:'공격력 +14',a:14,g:3,lv:20,p:2200},frostcloak:{n:'서리 망토',d:'방어력 +12 · 체력 +30',d2:12,h:30,g:3,lv:20},
  tk_hyeonmu:{n:'현무의 등껍질 조각',d:'방어력 +16 · 체력 +50',d2:16,h:50,g:4,lv:28},tk_baekho:{n:'백호의 송곳니',d:'공격력 +16 · 순발력 +5',a:16,s:5,g:4,lv:28},tk_jujak:{n:'주작의 깃',d:'공격력 +21',a:21,g:4,lv:28},tk_cheongryong:{n:'청룡의 비늘',d:'순발력 +13 · 공격력 +8',s:13,a:8,g:4,lv:28}},
 // 도구: cure 상태 이상을 풀고 그만큼 회복, full 모두 회복, bond 친밀도(펫 전용), lure 이번 전투의 포획 확률 1.5배, nb 전투 중에는 못 쓴다
 item:{antidote:{n:'해독초',d:'독·수면·기절·약화를 풀고 체력 20 회복',p:25,cure:20,pic:'herb'},elixir:{n:'생기 열매',d:'체력을 모두 회복',p:240,full:1,pic:'big'},
  meat:{n:'말린 고기',d:'펫에게 준다. 친밀도 +4',p:30,bond:4,nb:1,pic:'tonic'},honey:{n:'꿀 열매',d:'펫에게 준다. 친밀도 +10',p:90,bond:10,nb:1,pic:'big'},
  lure:{n:'향긋한 미끼',d:'이번 전투에서 짐승이 손을 더 잘 따른다',p:60,lure:1,pic:'herb'}},
 // 재료: p 는 팔 때 값. e_* 는 진화에 쓰는 속성 결정, core 는 신수의 정수
 mat:{hide:{p:6},bone:{p:6},tusk:{p:8},horn:{p:7},scale:{p:7},down:{p:6},frond:{p:4},cord:{p:5},cinder:{p:8},flint:{p:8},
  shell:{n:'무지개 조개',p:14},amber:{n:'호박 조각',p:16},ore:{n:'단단한 광석',p:18},sandglass:{n:'모래 수정',p:24},frost:{n:'서리 결정',p:30},windstone:{n:'바람돌',p:36},
  e_earth:{n:'대지의 씨앗',p:60},e_water:{n:'맑은 이슬',p:60},e_fire:{n:'불꽃 심지',p:60},e_wind:{n:'바람 깃',p:60},core:{n:'신수의 정수',p:300}},
 // 대장간 제작: out [종류(wep, arm, acc, item), 키], need {재료: 개수}, sh 스톤(돈), lv 나루의 레벨
 craft:[{out:['arm','vinecoat'],need:{cord:5,frond:5},sh:40,lv:3},{out:['wep','fangblade'],need:{tusk:6,flint:4,ore:3},sh:200,lv:12},{out:['arm','drakemail'],need:{scale:8,bone:5,ore:3},sh:220,lv:12},
  {out:['acc','embercharm'],need:{cinder:6,amber:2},sh:150,lv:10},{out:['acc','frostcloak'],need:{frost:6,down:8,hide:6},sh:600,lv:20},{out:['wep','sunspear'],need:{sandglass:6,ore:6,bone:6},sh:500,lv:17},
  {out:['wep','godspear'],need:{core:2,windstone:8,ore:10},sh:3000,lv:30},{out:['arm','godmail'],need:{core:2,frost:8,sandglass:8},sh:3000,lv:30},{out:['item','elixir'],need:{amber:2,shell:2},sh:30,lv:8}],
 // 상점마다 파는 것 (n 주인 이름, hi 인사말)
 shop:{village:{n:'상인',hi:'좋은 물건 많아!',item:['herb','big','tonic','feather'],wep:['axe','flintaxe','spear','blade'],arm:['hide','vinecoat','bone','scale']},
  stall:{n:'노점 주인',hi:'잡화라면 여기지. 펫 먹이도 있어.',item:['herb','antidote','meat','honey','lure']},
  port:{n:'해안 상인',hi:'바다 건너온 물건도 있다네.',item:['herb','big','antidote','feather','lure'],wep:['harpoon','blade'],arm:['shellmail','scale'],acc:['shellcharm']},
  camp:{n:'떠돌이 상인 모래발',hi:'마른 들까지 오다니 대단하군. 싸게 줄게.',item:['big','tonic','antidote','feather','elixir','honey'],wep:['sunspear'],acc:['sandanklet']},
  high:{n:'고원 사냥꾼 눈매',hi:'고원의 추위를 견디려면 좋은 장비가 있어야지.',item:['big','elixir','feather','antidote','honey'],wep:['galespear'],arm:['furcoat'],acc:['wolffang']}},
 // 지역마다 짐승이 가끔 떨어뜨리는 장비 [종류, 키, 전투마다 확률]
 drop:{jungle:[['arm','vinecoat',.03]],coast:[['acc','shellcharm',.02],['wep','harpoon',.02]],volcano:[['acc','embercharm',.025]],cave:[['wep','fangblade',.02]],dry:[['acc','sandanklet',.025]],sandcave:[['arm','drakemail',.03],['wep','sunspear',.012]],
  highland:[['acc','wolffang',.015],['arm','furcoat',.012]],windcave:[['acc','frostcloak',.015],['wep','galespear',.015]]},

 /* ----- 진화 -----  from → to. lv 레벨, bond 친밀도, item {재료: 개수}, ch 줄거리 단계(8 = 2장을 끝냄), chn 그 조건의 설명
  표에 없는 종은 각성(같은 모습, 능력치 12% 오름: Lv24, 친밀도 60, 대표 속성 결정 3개)을 할 수 있다. 새 모습이 필요한 진화형은 docs 의 그래픽 요청서에 있다 */
 evo:[{from:'apricot_pig',to:'brownboar',lv:12,bond:20,item:{e_earth:1}},{from:'brownboar',to:'greenboar',lv:22,bond:40,item:{e_earth:2}},{from:'spotted_pig',to:'horned_boar',lv:16,bond:30,item:{e_wind:2}},
  {from:'fang',to:'lion_green',lv:35,bond:70,item:{e_earth:8,core:1}},{from:'dusk',to:'lion_red',lv:40,bond:70,item:{e_fire:8,core:1}},{from:'sand',to:'lion_tawny',lv:35,bond:70,item:{e_wind:8,core:1}},{from:'lion_tawny',to:'lion_gold',lv:60,bond:90,item:{e_wind:15,core:5}},
  {from:'cerulean_frill',to:'river_cragdragon',lv:85,bond:100,item:{e_water:30,core:15},ch:12,chn:'3장을 끝낸다'},{from:'fern_frill',to:'jade_cragdragon',lv:85,bond:100,item:{e_earth:30,core:15},ch:12,chn:'3장을 끝낸다'},
  {from:'ruby_frill',to:'ruby_cragdragon',lv:95,bond:100,item:{e_fire:40,core:20},rb:1},{from:'gold_frill',to:'silver_cragdragon',lv:110,bond:100,item:{e_wind:50,core:30,giantheart:10},rb:2}],
 // 도감 수집 보상 [포획한 종 수, 보상], 탐험 보상 [찾은 곳 수, 보상]
 dexReward:[[5,{sh:200,item:[['honey',2]]}],[10,{sh:400,mat:[['e_earth',1],['e_water',1],['e_fire',1],['e_wind',1]]}],[20,{sh:800,gear:[['acc','tamebell']]}],[30,{sh:1500,item:[['elixir',5]],mat:[['core',1]]}],[40,{sh:3000,mat:[['core',2]]}],[52,{sh:8000,mat:[['core',3]]}],[57,{sh:10000,mat:[['core',3]]}]],
 exploreReward:[[8,{sh:200,item:[['lure',3]]}],[16,{sh:500,mat:[['ore',5]],item:[['elixir',1]]}],[26,{sh:1000,mat:[['e_earth',1],['e_water',1],['e_fire',1],['e_wind',1]]}],[36,{sh:2500,mat:[['core',1]]}]]
};
