// 돌바람 부족 추가 종 등록부. 새 펫과 몬스터는 여기에 한 묶음씩 더한다 (index.html 은 고치지 않는다)
// 칸의 뜻과 범위는 docs/돌바람부족_8방향_그래픽연동명세서.md 의 "펫 등록 정보" 장과 같다.
//  id       펫 ID. 영어 소문자, 숫자, 밑줄. 저장 데이터와 리소스 ID(pets/<id>)에 그대로 쓰이므로 한번 정하면 바꾸지 않는다
//  element  대표 속성 (땅, 물, 불, 바람 = 지, 수, 화, 풍). elements 를 적지 않으면 이 속성 하나가 10이다
//  elements 속성 수치 {지, 수, 화, 풍}. 합이 10 (아니면 비율대로 10에 맞춘다). 지 > 수 > 화 > 풍 > 지. 그림의 색을 따른다: 초록 지, 빨강 화, 파랑 수, 노랑·하양 풍
//  base     전용 그림이 없을 때 그림을 빌리고, 적지 않은 값을 채울 종 (선택)
//  size     몸 크기 배율 (호랑이 1.25, 뿔몽이 1)
//  stats    Lv1 기본 능력치 (개체마다 이 값에서 ±12% 안으로 다르게 태어난다). growth 는 종마다의 성장률 배수 (1 = 기존 펫과 같은 속도. 레벨마다 오르는 폭은 그때그때 다르다)
//  skills   차례로 Lv4, Lv7, Lv11 에 배운다. kind: one, all, big, drain, stun, mend. power 와 mp 는 선택
//  ride     펫마다 탈 수 있는지 정한다. false 면 못 탄다. true 면 바탕 종의 자리 값을 쓴다. 자리 값을 직접 적으려면
//           {front:[꼬리 쪽으로, 위로], back:[..]} 를 몸 높이의 배수로. front 는 앞모습, back 은 뒷모습일 때
//           방향마다 정확한 자리와 그리는 순서, 앞 레이어는 그림과 함께 리소스 패키지의 ride 칸에 적는다 (탑승 리소스 연동 명세서)
//  wild     야생으로 나오는 지역과 빈도 (개발자 메뉴의 지역별 출현 설정에서 바꿀 수 있다)
//  solo     true 면 한 무리에 한 마리만 나온다 (호랑이와 같은 규칙)
//  drops    물리쳤을 때 나오는 재료 [{item, rate}] (세 가지까지, 선택). rate 는 한 마리마다 나올 확률 0~1. 적지 않으면 바탕 종의 재료를 따른다
//           item: hide 두꺼운 가죽, bone 단단한 뼈, tusk 날카로운 송곳니, horn 굽은 뿔, scale 매끈한 비늘, down 고운 깃털, frond 넓은 잎사귀, cord 질긴 덩굴, cinder 불씨 돌, flint 부싯돌
window.SPECIES={v:1,species:[
 {id:'lion_green',name:'초록사자',element:'땅',elements:{지:7,풍:3},base:'fang',size:1.3,
  stats:{hp:29,atk:13,def:6,spd:11},growth:{hp:1,atk:1.05,def:.95,spd:1.1},capture:.25,reward:{xp:21,shells:15},
  skills:[{name:'바람 발톱',kind:'one'},{name:'숲바람 포효',kind:'all'},{name:'잎그늘 숨결',kind:'mend'}],
  ride:{front:[.3,.72],back:[.1,.75]},drops:[{item:'hide',rate:.5},{item:'tusk',rate:.35}],wild:[{map:'jungle',weight:1}],solo:true},
 {id:'lion_red',name:'붉은사자',element:'불',elements:{화:9,풍:1},base:'dusk',size:1.3,
  stats:{hp:28,atk:15,def:6,spd:10},growth:{hp:.95,atk:1.12,def:.95,spd:1.05},capture:.22,reward:{xp:23,shells:17},
  skills:[{name:'불꽃 발톱',kind:'one'},{name:'달군 송곳니',kind:'drain'},{name:'붉은 포효',kind:'all'}],
  ride:{front:[.3,.72],back:[.1,.75]},drops:[{item:'hide',rate:.5},{item:'tusk',rate:.35}],wild:[{map:'cave',weight:1}],solo:true},
 {id:'lion_tawny',name:'황갈사자',element:'바람',elements:{풍:6,지:4},base:'sand',size:1.3,
  stats:{hp:32,atk:12,def:8,spd:8},growth:{hp:1.08,atk:1,def:1.08,spd:.95},capture:.28,reward:{xp:18,shells:13},
  skills:[{name:'앞발 내리치기',kind:'one'},{name:'들판의 포효',kind:'stun'},{name:'대지 가르기',kind:'big'}],
  ride:{front:[.3,.72],back:[.1,.75]},drops:[{item:'hide',rate:.5},{item:'tusk',rate:.35}],wild:[{map:'grass',weight:1}],solo:true},
 {id:'lion_gold',name:'황금사자',element:'바람',elements:{풍:8,화:2},base:'sand',size:1.4,
  stats:{hp:34,atk:14,def:9,spd:9},growth:{hp:1.1,atk:1.08,def:1.05,spd:1.05},capture:.15,reward:{xp:28,shells:24},
  skills:[{name:'황금 발톱',kind:'one',power:1.7},{name:'눈부신 갈기',kind:'stun'},{name:'왕의 포효',kind:'all',power:.95,mp:8}],
  ride:{front:[.3,.72],back:[.1,.75]},drops:[{item:'hide',rate:.5},{item:'tusk',rate:.35}],wild:[{map:'cave',weight:1}],solo:true},
 {id:'dino_red',name:'붉은가시룡',element:'불',elements:{화:7,풍:3},base:'swamp',size:1.5,
  stats:{hp:33,atk:14,def:8,spd:6},growth:{hp:1.05,atk:1.1,def:1,spd:.95},capture:.26,reward:{xp:22,shells:16},
  skills:[{name:'가시 들이받기',kind:'one'},{name:'불가시 세우기',kind:'stun'},{name:'달군 꼬리 휘두르기',kind:'all'}],
  ride:{front:[.2,.62],back:[.1,.7]},drops:[{item:'horn',rate:.4},{item:'bone',rate:.3}],wild:[{map:'cave',weight:1}]},
 {id:'dino_blue',name:'파란공룡',element:'물',elements:{수:7,지:3},base:'vine',size:1.3,
  stats:{hp:30,atk:11,def:7,spd:9},growth:{hp:1.05,atk:1,def:1,spd:1.05},capture:.35,reward:{xp:16,shells:12},
  skills:[{name:'물보라 꼬리',kind:'one'},{name:'물안개 숨결',kind:'mend'},{name:'큰물결 치기',kind:'all'}],
  ride:{front:[.22,.56],back:[.12,.56]},drops:[{item:'scale',rate:.5},{item:'bone',rate:.25}],wild:[{map:'jungle',weight:2}]},
 {id:'dino_brown',name:'갈색가시룡',element:'땅',elements:{지:8,풍:2},base:'swamp',size:1.55,
  stats:{hp:38,atk:11,def:11,spd:4},growth:{hp:1.1,atk:.95,def:1.12,spd:.9},capture:.3,reward:{xp:20,shells:15},
  skills:[{name:'가시등 박치기',kind:'one'},{name:'땅울림 발구르기',kind:'stun'},{name:'가시 구르기',kind:'big'}],
  ride:{front:[.2,.62],back:[.1,.7]},drops:[{item:'horn',rate:.4},{item:'bone',rate:.3}],wild:[{map:'cave',weight:1}]},
 {id:'dino_yellow',name:'노란줄무늬룡',element:'바람',elements:{풍:5,지:5},base:'vine',size:1.25,
  stats:{hp:26,atk:13,def:5,spd:12},growth:{hp:.95,atk:1.08,def:.92,spd:1.12},capture:.32,reward:{xp:18,shells:13},
  skills:[{name:'줄무늬 돌진',kind:'one'},{name:'회오리 꼬리',kind:'all'},{name:'바람 가르는 질주',kind:'big'}],
  ride:{front:[.22,.56],back:[.12,.56]},drops:[{item:'scale',rate:.4},{item:'bone',rate:.3}],wild:[{map:'grass',weight:1}],solo:true},
 // ----- 새 펫 9종 (2026-12-24). 이름과 ID는 소유자가 정했고, 수치·속성·기술·출현은 이 게임의 기존 종을 기준으로 새로 정한 값이다 (docs/돌바람부족_신규펫9종_연동정보.md)
 //  그림은 리소스 ID pets/<id> 로 따로 등록한다 (지금은 game/ext/pets/<id>/ 의 임시 그림). 그림이 없으면 base 종의 예비 그림으로 보인다
 //  wild 의 지역 가운데 아직 게임에 없는 지역은 건너뛴다는 알림만 콘솔에 남고, 그 지역이 생기면 그대로 쓰인다
 // 볏이 가족: 가볍고 빠르다 (순발이 높고 HP와 방어는 낮다). 무리를 짓고, 길들이기 쉽다
 {id:'wavecrest',name:'물볏이',element:'물',elements:{수:8,풍:2},base:'dino_blue',size:1.25,
  stats:{hp:23,atk:11,def:5,spd:12},growth:{hp:1,atk:1.02,def:.95,spd:1.12},capture:.46,reward:{xp:15,shells:11},
  skills:[{name:'물볏 쪼기',kind:'one'},{name:'물기 빨아들이기',kind:'drain'},{name:'잔물결 몰이',kind:'all'}],
  ride:{front:[.22,.56],back:[.12,.56]},drops:[{item:'down',rate:.4},{item:'scale',rate:.35}],wild:[{map:'jungle',weight:3}],solo:false},
 {id:'flamecrest',name:'불볏이',element:'불',elements:{화:8,풍:2},base:'dino_blue',size:1.3,
  stats:{hp:25,atk:14,def:5,spd:13},growth:{hp:.95,atk:1.12,def:.9,spd:1.12},capture:.32,reward:{xp:21,shells:15},
  skills:[{name:'불볏 쪼기',kind:'one'},{name:'불꼬리 휘젓기',kind:'all'},{name:'화르르 박차기',kind:'big'}],
  ride:{front:[.22,.56],back:[.12,.56]},drops:[{item:'down',rate:.4},{item:'cinder',rate:.35}],wild:[{map:'volcano',weight:2}],solo:false},
 {id:'suncrest',name:'금볏이',element:'바람',elements:{풍:7,화:3},base:'dino_yellow',size:1.2,
  stats:{hp:20,atk:10,def:4,spd:11},growth:{hp:.95,atk:1.06,def:.92,spd:1.14},capture:.5,reward:{xp:12,shells:8},
  skills:[{name:'금볏 쪼기',kind:'one'},{name:'햇살 눈부심',kind:'stun'},{name:'한낮의 질주',kind:'big'}],
  ride:{front:[.22,.56],back:[.12,.56]},drops:[{item:'down',rate:.45},{item:'bone',rate:.2}],wild:[{map:'grass',weight:2}],solo:false},
 {id:'ashcrest',name:'잿볏이',element:'바람',elements:{풍:6,화:4},base:'dino_yellow',size:1.25,
  stats:{hp:24,atk:12,def:6,spd:13},growth:{hp:.98,atk:1.05,def:.98,spd:1.1},capture:.38,reward:{xp:18,shells:13},
  skills:[{name:'잿볏 쪼기',kind:'one'},{name:'잿가루 흩기',kind:'stun'},{name:'불씨 삼키기',kind:'drain'}],
  ride:{front:[.22,.56],back:[.12,.56]},drops:[{item:'down',rate:.4},{item:'cinder',rate:.25},{item:'flint',rate:.2}],wild:[{map:'dry',weight:3}],solo:false},
 {id:'leafcrest',name:'풀볏이',element:'땅',elements:{지:8,풍:2},base:'dino_yellow',size:1.2,
  stats:{hp:18,atk:9,def:4,spd:10},growth:{hp:1,atk:.98,def:.95,spd:1.12},capture:.58,reward:{xp:10,shells:7},
  skills:[{name:'풀볏 쪼기',kind:'one'},{name:'새순 돌보기',kind:'mend'},{name:'풀숲 떼달리기',kind:'all'}],
  ride:{front:[.22,.56],back:[.12,.56]},drops:[{item:'down',rate:.4},{item:'frond',rate:.35}],wild:[{map:'grass',weight:3}],solo:false},
 // 뿔 가족: 무겁게 들이받는다 (HP, 공격, 방어가 높고 느리다). 한 무리에 한 마리만 나오고, 길들이기 어렵다
 {id:'emberhorn',name:'불꽃뿔',element:'불',elements:{화:7,지:3},base:'dino_red',size:1.65,
  stats:{hp:37,atk:15,def:10,spd:4},growth:{hp:1.05,atk:1.14,def:1.02,spd:.9},capture:.2,reward:{xp:25,shells:19},
  skills:[{name:'불꽃뿔 치받기',kind:'one'},{name:'뜨거운 콧김',kind:'stun'},{name:'용암길 돌진',kind:'big'}],
  ride:{front:[.2,.62],back:[.1,.7]},drops:[{item:'horn',rate:.5},{item:'cinder',rate:.35},{item:'bone',rate:.2}],wild:[{map:'volcano',weight:1}],solo:true},
 {id:'jadehorn',name:'비취뿔',element:'땅',elements:{지:6,수:4},base:'dino_brown',size:1.55,
  stats:{hp:36,atk:12,def:10,spd:4},growth:{hp:1.1,atk:.98,def:1.12,spd:.9},capture:.24,reward:{xp:20,shells:15},
  skills:[{name:'비취뿔 받기',kind:'one'},{name:'묵직한 어깨치기',kind:'stun'},{name:'샘물 머금기',kind:'mend'}],
  ride:{front:[.2,.62],back:[.1,.7]},drops:[{item:'horn',rate:.5},{item:'hide',rate:.3}],wild:[{map:'lake',weight:1},{map:'coast',weight:1}],solo:true},
 {id:'silverhorn',name:'은빛뿔',element:'바람',elements:{풍:7,지:3},base:'dino_brown',size:1.65,
  stats:{hp:38,atk:13,def:11,spd:5},growth:{hp:1.1,atk:1.04,def:1.1,spd:.95},capture:.18,reward:{xp:26,shells:21},
  skills:[{name:'은빛뿔 가르기',kind:'one'},{name:'서릿바람 콧김',kind:'all'},{name:'산마루 돌진',kind:'big'}],
  ride:{front:[.2,.62],back:[.1,.7]},drops:[{item:'horn',rate:.5},{item:'flint',rate:.3},{item:'hide',rate:.25}],wild:[{map:'highland',weight:1}],solo:true},
 {id:'tidehorn',name:'파도뿔',element:'물',elements:{수:7,지:3},base:'dino_red',size:1.6,
  stats:{hp:34,atk:14,def:9,spd:5},growth:{hp:1.06,atk:1.1,def:1,spd:.92},capture:.22,reward:{xp:21,shells:16},
  skills:[{name:'파도뿔 밀치기',kind:'one'},{name:'밀물 덮치기',kind:'all'},{name:'썰물 끌어당기기',kind:'drain'}],
  ride:{front:[.2,.62],back:[.1,.7]},drops:[{item:'horn',rate:.5},{item:'scale',rate:.3},{item:'bone',rate:.2}],wild:[{map:'coast',weight:1},{map:'lake',weight:1}],solo:true}
,
{"id":"apricot_pig","name":"살구콩","element":"땅","base":"ppul","size":1,"stats":{"hp":21,"atk":9,"def":6,"spd":9},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.46,"reward":{"xp":12,"shells":8},"skills":[{"name":"살구콩 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"grass","weight":1}],"solo":true},
{"id":"wyvern","name":"노을날개","element":"불","base":"dusk","size":1.45,"stats":{"hp":30,"atk":13,"def":9,"spd":14},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.31724137931034485,"reward":{"xp":17,"shells":12},"skills":[{"name":"노을날개 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"volcano","weight":1}],"solo":true},
{"id":"goldboar","name":"금갈기","element":"바람","base":"ppul","size":1.3,"stats":{"hp":27,"atk":12,"def":8,"spd":8},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.35384615384615387,"reward":{"xp":16,"shells":10},"skills":[{"name":"금갈기 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"dry","weight":1}],"solo":true},
{"id":"horned_boar","name":"백돌가시","element":"바람","base":"ppul","size":1.4,"stats":{"hp":29,"atk":13,"def":8,"spd":7},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.3285714285714286,"reward":{"xp":17,"shells":11},"skills":[{"name":"백돌가시 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"cave","weight":1}],"solo":true},
{"id":"greenboar","name":"숲송곳","element":"땅","base":"ppul","size":1.32,"stats":{"hp":28,"atk":12,"def":8,"spd":8},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.3484848484848485,"reward":{"xp":16,"shells":11},"skills":[{"name":"숲송곳 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"jungle","weight":1}],"solo":true},
{"id":"mammoth","name":"털보설산","element":"물","base":"rock","size":1.75,"stats":{"hp":37,"atk":16,"def":11,"spd":6},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.26285714285714284,"reward":{"xp":21,"shells":14},"skills":[{"name":"털보설산 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"highland","weight":1}],"solo":true},
{"id":"spotted_pig","name":"점박콩","element":"바람","base":"ppul","size":1,"stats":{"hp":21,"atk":9,"def":6,"spd":9},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.46,"reward":{"xp":12,"shells":8},"skills":[{"name":"점박콩 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"coast","weight":1}],"solo":true},
{"id":"silver_pig","name":"은줄콩","element":"물","base":"ppul","size":1,"stats":{"hp":21,"atk":9,"def":6,"spd":9},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.46,"reward":{"xp":12,"shells":8},"skills":[{"name":"은줄콩 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"lake","weight":1}],"solo":true},
{"id":"brownboar","name":"황토등","element":"땅","base":"ppul","size":1.22,"stats":{"hp":26,"atk":11,"def":7,"spd":8},"growth":{"hp":1,"atk":1,"def":1,"spd":1},"capture":0.3770491803278689,"reward":{"xp":15,"shells":10},"skills":[{"name":"황토등 돌진","kind":"one"},{"name":"흙먼지","kind":"all"},{"name":"기세 꺾기","kind":"stun"}],"ride":{"front":[0.2,0.62],"back":[0.1,0.7]},"wild":[{"map":"grass","weight":1}],"solo":true}
,
// 별도 신규 공룡 9종 (v3.2)
{"id":"cerulean_frill","name":"하늘솔룡","element":"물","elements":{"수":6,"풍":4},"base":"dino_blue","size":1.32,"stats":{"hp":30,"atk":12,"def":7,"spd":10},"growth":{"hp":1,"atk":1.03,"def":1,"spd":1.03},"capture":0.32,"reward":{"xp":19,"shells":14},"skills":[{"name":"솔룡 돌진","kind":"one"},{"name":"물안개 휘감기","kind":"all"},{"name":"꼬리 반격","kind":"stun"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23}],"wild":[{"map":"lake","weight":1}],"solo":true},
{"id":"cinder_frill","name":"숯불솔룡","element":"불","elements":{"화":6,"지":4},"base":"dino_red","size":1.37,"stats":{"hp":33,"atk":13,"def":9,"spd":7},"growth":{"hp":1,"atk":1.03,"def":1,"spd":1.03},"capture":0.28,"reward":{"xp":19,"shells":14},"skills":[{"name":"솔룡 돌진","kind":"one"},{"name":"불씨 흩뿌리기","kind":"all"},{"name":"꼬리 반격","kind":"stun"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23}],"wild":[{"map":"cave","weight":1}],"solo":true},
{"id":"gold_frill","name":"햇살솔룡","element":"바람","elements":{"풍":8,"지":2},"base":"dino_yellow","size":1.3,"stats":{"hp":28,"atk":11,"def":6,"spd":13},"growth":{"hp":1,"atk":1.03,"def":1,"spd":1.03},"capture":0.34,"reward":{"xp":19,"shells":14},"skills":[{"name":"솔룡 돌진","kind":"one"},{"name":"돌풍 꼬리","kind":"all"},{"name":"꼬리 반격","kind":"stun"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23}],"wild":[{"map":"dry","weight":1}],"solo":true},
{"id":"ruby_frill","name":"노을솔룡","element":"불","elements":{"화":8,"풍":2},"base":"dino_red","size":1.38,"stats":{"hp":32,"atk":15,"def":7,"spd":8},"growth":{"hp":1,"atk":1.03,"def":1,"spd":1.03},"capture":0.27,"reward":{"xp":19,"shells":14},"skills":[{"name":"솔룡 돌진","kind":"one"},{"name":"불씨 흩뿌리기","kind":"all"},{"name":"꼬리 반격","kind":"stun"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23}],"wild":[{"map":"volcano","weight":1}],"solo":true},
{"id":"fern_frill","name":"이끼솔룡","element":"땅","elements":{"지":7,"수":3},"base":"dino_brown","size":1.35,"stats":{"hp":36,"atk":10,"def":11,"spd":6},"growth":{"hp":1,"atk":1.03,"def":1,"spd":1.03},"capture":0.34,"reward":{"xp":19,"shells":14},"skills":[{"name":"솔룡 돌진","kind":"one"},{"name":"흙먼지 파동","kind":"all"},{"name":"꼬리 반격","kind":"stun"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23}],"wild":[{"map":"jungle","weight":1}],"solo":true},
{"id":"ruby_cragdragon","name":"붉은벼랑룡","element":"불","elements":{"화":7,"지":3},"base":"dino_red","size":1.62,"stats":{"hp":41,"atk":16,"def":10,"spd":7},"growth":{"hp":1.08,"atk":1.03,"def":1.06,"spd":0.97},"capture":0.19,"reward":{"xp":28,"shells":20},"skills":[{"name":"벼랑 들이받기","kind":"one"},{"name":"불씨 흩뿌리기","kind":"all"},{"name":"묵직한 내려찍기","kind":"big"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23},{"item":"horn","rate":0.28}],"wild":[{"map":"volcano","weight":1}],"solo":true},
{"id":"jade_cragdragon","name":"옥빛벼랑룡","element":"땅","elements":{"지":7,"풍":3},"base":"dino_brown","size":1.6,"stats":{"hp":44,"atk":13,"def":13,"spd":5},"growth":{"hp":1.08,"atk":1.03,"def":1.06,"spd":0.97},"capture":0.22,"reward":{"xp":28,"shells":20},"skills":[{"name":"벼랑 들이받기","kind":"one"},{"name":"흙먼지 파동","kind":"all"},{"name":"묵직한 내려찍기","kind":"big"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23},{"item":"horn","rate":0.28}],"wild":[{"map":"highland","weight":1}],"solo":true},
{"id":"silver_cragdragon","name":"은갑벼랑룡","element":"바람","elements":{"풍":6,"수":4},"base":"dino_brown","size":1.68,"stats":{"hp":46,"atk":14,"def":15,"spd":5},"growth":{"hp":1.08,"atk":1.03,"def":1.06,"spd":0.97},"capture":0.16,"reward":{"xp":28,"shells":20},"skills":[{"name":"벼랑 들이받기","kind":"one"},{"name":"돌풍 꼬리","kind":"all"},{"name":"묵직한 내려찍기","kind":"big"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23},{"item":"horn","rate":0.28}],"wild":[{"map":"windcave","weight":1}],"solo":true},
{"id":"river_cragdragon","name":"물결벼랑룡","element":"물","elements":{"수":9,"풍":1},"base":"dino_blue","size":1.62,"stats":{"hp":39,"atk":14,"def":9,"spd":10},"growth":{"hp":1.08,"atk":1.03,"def":1.06,"spd":0.97},"capture":0.22,"reward":{"xp":28,"shells":20},"skills":[{"name":"벼랑 들이받기","kind":"one"},{"name":"물안개 휘감기","kind":"all"},{"name":"묵직한 내려찍기","kind":"big"}],"ride":{"front":[0.19,0.66],"back":[0.1,0.7]},"drops":[{"item":"scale","rate":0.42},{"item":"bone","rate":0.23},{"item":"horn","rate":0.28}],"wild":[{"map":"coast","weight":1}],"solo":true},
 // ----- 사신수 4종 (2026-12-25, v3.4). 야생에는 나오지 않는다. 3장의 신수 시련에서 만나고, 증표를 얻은 뒤의 재도전에서만 길들일 수 있다 -----
 // 지 현무: 체력·방어 특화 / 수 백호: 공격·민첩 균형 / 화 주작: 공격 특화 / 풍 청룡: 민첩 특화. 넷째 기술(전용)은 data/v34_data.js 의 skill4
 {id:'hyeonmu',name:'현무',element:'땅',elements:{지:10},base:'rock',size:1.45,
  stats:{hp:56,atk:15,def:18,spd:5},growth:{hp:1.2,atk:1.04,def:1.22,spd:.9},capture:.06,reward:{xp:70,shells:80},
  skills:[{name:'등껍질 들이받기',kind:'one'},{name:'대지의 숨결',kind:'mend'},{name:'천근 지울림',kind:'all'}],
  ride:{front:[-.02,.58],back:[.02,.62]},drops:[{item:'scale',rate:.6},{item:'bone',rate:.6}],wild:[],solo:true},
 {id:'baekho',name:'백호',element:'물',elements:{수:10},base:'brook',size:1.4,
  stats:{hp:44,atk:19,def:12,spd:14},growth:{hp:1.05,atk:1.15,def:1.02,spd:1.12},capture:.06,reward:{xp:70,shells:80},
  skills:[{name:'서릿발 발톱',kind:'one'},{name:'물안개 도약',kind:'drain'},{name:'백호의 포효',kind:'all'}],
  ride:true,drops:[{item:'tusk',rate:.6},{item:'hide',rate:.6}],wild:[],solo:true},
 {id:'jujak',name:'주작',element:'불',elements:{화:10},base:'flamecrest',size:1.4,
  stats:{hp:40,atk:22,def:10,spd:13},growth:{hp:1,atk:1.22,def:.98,spd:1.1},capture:.06,reward:{xp:70,shells:80},
  skills:[{name:'불깃 쪼기',kind:'one'},{name:'홍염 날갯짓',kind:'all'},{name:'주작 낙하',kind:'big'}],
  ride:true,drops:[{item:'down',rate:.6},{item:'cinder',rate:.6}],wild:[],solo:true},
 {id:'cheongryong',name:'청룡',element:'바람',elements:{풍:10},base:'dino_blue',size:1.45,
  stats:{hp:42,atk:17,def:11,spd:19},growth:{hp:1.02,atk:1.1,def:1,spd:1.22},capture:.06,reward:{xp:70,shells:80},
  skills:[{name:'회오리 꼬리',kind:'one'},{name:'바람 가르기',kind:'all'},{name:'청룡 승천',kind:'big'}],
  ride:{front:[.12,.52],back:[.12,.58]},drops:[{item:'scale',rate:.6},{item:'flint',rate:.6}],wild:[],solo:true},
 // ----- 뚱띠 다섯 형제 (2026-12-25). 이름, 애칭, 성격, 그림은 소유자가 만들었고 수치·속성·기술은 등급 3(좋음) 기준으로 새로 정했다. 애칭과 소개는 v35_data.js 의 petInfo, 출현은 balance.js 의 zones
 {id:'ttungtti',name:'뚱띠노사우르스',element:'땅',elements:{지:7,풍:3},base:'dino_blue',size:1.3,
  stats:{hp:33,atk:13,def:8,spd:8},growth:{hp:1.04,atk:1.06,def:1.02,spd:1},capture:.3,reward:{xp:19,shells:15},
  skills:[{name:'뚱띠 펀치',kind:'one',power:1.7},{name:'꼬리 한 바퀴',kind:'all'},{name:'오형제의 힘',kind:'big'}],
  ride:true,drops:[{item:'frond',rate:.4},{item:'scale',rate:.3}],wild:[],solo:true},
 {id:'tongtong',name:'통통케라톱스',element:'물',elements:{수:7,지:3},base:'dino_blue',size:1.28,
  stats:{hp:34,atk:10,def:12,spd:6},growth:{hp:1.05,atk:1,def:1.12,spd:.96},capture:.3,reward:{xp:18,shells:14},
  skills:[{name:'통통 박치기',kind:'one'},{name:'물방울 작전',kind:'stun'},{name:'차분한 파도',kind:'all'}],
  ride:true,drops:[{item:'scale',rate:.4},{item:'bone',rate:.3}],wild:[],solo:true},
 {id:'ppangppang',name:'빵빵고사우르스',element:'바람',elements:{풍:6,화:4},base:'dino_blue',size:1.34,
  stats:{hp:40,atk:12,def:7,spd:6},growth:{hp:1.12,atk:1.02,def:1,spd:.96},capture:.32,reward:{xp:18,shells:14},
  skills:[{name:'빵빵 배치기',kind:'one'},{name:'한 입만!',kind:'drain'},{name:'데굴데굴 구르기',kind:'all'}],
  ride:true,drops:[{item:'hide',rate:.4},{item:'bone',rate:.3}],wild:[],solo:true},
 {id:'mallang',name:'말랑키오사우르스',element:'물',elements:{수:5,풍:5},base:'dino_blue',size:1.22,
  stats:{hp:32,atk:10,def:9,spd:9},growth:{hp:1.06,atk:.98,def:1.06,spd:1.02},capture:.32,reward:{xp:18,shells:14},
  skills:[{name:'말랑 볼 부비기',kind:'one'},{name:'다정한 손길',kind:'mend',power:.45},{name:'분홍 물안개',kind:'all'}],
  ride:true,drops:[{item:'down',rate:.4},{item:'frond',rate:.3}],wild:[],solo:true},
 {id:'tosil',name:'토실랩터',element:'바람',elements:{풍:8,화:2},base:'dino_blue',size:1.18,
  stats:{hp:25,atk:13,def:5,spd:15},growth:{hp:.96,atk:1.06,def:.94,spd:1.16},capture:.3,reward:{xp:19,shells:15},
  skills:[{name:'토실 할퀴기',kind:'one'},{name:'메롱 장난',kind:'stun'},{name:'번개 발차기',kind:'big'}],
  ride:true,drops:[{item:'tusk',rate:.35},{item:'down',rate:.3}],wild:[],solo:true}
]};
