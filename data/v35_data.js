// 돌바람 부족 v3.5 자료: 펫 선물 이벤트, 도전의 돌탑, 업적 보상. 값만 바꾸려면 이 파일만 고치면 된다 (index.html 은 고치지 않는다)
// 보상 꼴: {sh:스톤(돈), item:[[도구 ID, 수]], mat:[[재료 ID, 수]], gear:[[종류, 장비 ID]], pet:[[펫 ID, 레벨, 빛나는 개체면 1]]}
// 펫은 데리고 있는 펫이 5마리면 보관소로 간다. 자리가 전혀 없으면 받기 단추가 막힌다.
window.V35 = {
 v: '3.5',
 // 출석 선물: 날짜가 바뀌면 다음 칸을 받는다. 7칸을 다 받으면 처음으로 돌아간다.
 // rand 는 두 번째 바퀴부터 pet 대신 쓰는 무작위 펫 (ids 가운데 하나, 레벨 lv)
 attend: [
  {sh: 100, item: [['herb', 3]]},
  {item: [['meat', 2], ['lure', 1]]},
  {pet: [['wavecrest', 5]], rand: {ids: ['wavecrest', 'flamecrest', 'suncrest', 'ashcrest', 'leafcrest'], lv: 8}},
  {sh: 300, item: [['big', 2], ['antidote', 2]]},
  {mat: [['ore', 3], ['amber', 2]], item: [['feather', 1]]},
  {sh: 400, item: [['honey', 2], ['elixir', 1]]},
  {sh: 500, pet: [['lion_green', 8]], rand: {ids: ['lion_green', 'lion_red', 'lion_tawny', 'dino_red', 'dino_brown', 'dino_yellow', 'emberhorn', 'jadehorn', 'tidehorn'], lv: 12}}
 ],
 // 환영 선물: 촌장의 첫 퀘스트를 마친 뒤 셋 가운데 하나를 한 번만 고른다. 레벨은 나루 레벨 (lv[0]~lv[1] 사이)
 welcome: {ids: ['lion_green', 'dino_blue', 'flamecrest'], lv: [5, 15]},
 // 나루 레벨 달성 선물
 level: [
  [5, {sh: 200, item: [['big', 3], ['lure', 2]]}],
  [10, {sh: 300, pet: [['leafcrest', 8]]}],
  [15, {sh: 500, item: [['elixir', 2], ['honey', 2]]}],
  [20, {sh: 800, pet: [['lion_tawny', 16]]}],
  [30, {sh: 1500, pet: [['tidehorn', 25]]}],
  [40, {sh: 3000, pet: [['lion_gold', 35, 1]]}]
 ],
 // 이벤트 도전: 무리를 차례로 물리치고 마지막 우두머리까지 이기면 깬 것이다. 처음 깨면 rw (펫), 다시 깨면 again.
 // lv 는 짐승 레벨(우두머리는 +2), hp 는 우두머리의 체력 배수. 전투 사이에 체력은 돌아오지 않고, 져도 잃는 것은 없다
 stages: [
  {k: 'crest', n: '볏이 무리의 장난', d: '마을 곳간을 어지럽히는 볏이 무리를 쫓아내자', lv: 6, rec: 'Lv5~8', hp: 3.4, boss: '우두머리 실버러너',
   waves: [['leafcrest', 'wavecrest'], ['flamecrest', 'suncrest'], ['ashcrest']], rw: {sh: 300, pet: [['ashcrest', 6]]}, again: {sh: 80}},
  {k: 'bro', n: '뚱띠 오형제의 도전장', d: '다섯 형제가 힘을 겨뤄 보자며 찾아왔다', lv: 9, rec: 'Lv10~12', hp: 3.2, boss: '맏형 뚱띠', pic: 'banner_brothers',
   waves: [['mallang', 'tosil'], ['ppangppang', 'tongtong'], ['ttungtti']], rw: {sh: 500, pet: [['ttungtti', 10]]}, again: {sh: 110}},
  {k: 'lion', n: '사자 떼의 습격', d: '초원에 나타난 사자 떼를 막아 내자', lv: 13, rec: 'Lv12~15', hp: 3.8, boss: '갈기왕 레드레오',
   waves: [['lion_tawny', 'lion_tawny'], ['lion_green', 'lion_tawny'], ['lion_red']], rw: {sh: 700, pet: [['lion_red', 13]]}, again: {sh: 150}},
  {k: 'dino', n: '가시룡의 골짜기', d: '골짜기를 차지한 가시룡 무리를 몰아내자', lv: 20, rec: 'Lv19~22', hp: 4.1, boss: '골짜기의 주인 옐로라키오',
   waves: [['dino_brown', 'dino_red'], ['dino_yellow', 'dino_brown', 'dino_red'], ['dino_yellow']], rw: {sh: 1200, pet: [['dino_yellow', 20]]}, again: {sh: 250}},
  {k: 'horn', n: '뿔 짐승 대행진', d: '고원을 내달리는 뿔 짐승 떼를 멈춰 세우자', lv: 28, rec: 'Lv27~30', hp: 4.5, boss: '선두의 리프혼',
   waves: [['emberhorn', 'tidehorn'], ['silverhorn', 'emberhorn', 'tidehorn'], ['jadehorn']], rw: {sh: 2000, pet: [['jadehorn', 28]]}, again: {sh: 400}},
  {k: 'king', n: '사자왕의 포효', d: '대륙의 사자들을 이끄는 황금 사자왕에게 도전하자', lv: 36, rec: 'Lv35~40', hp: 4.5, boss: '황금 사자왕',
   waves: [['lion_red', 'lion_green', 'lion_tawny'], ['lion_red', 'lion_red', 'lion_green'], ['lion_gold']], rw: {sh: 4000, pet: [['lion_red', 36, 1]]}, again: {sh: 800}}
 ],
 // 이벤트 도전의 무리(hp, atk)와 우두머리 공격력(batk) 배수
 stageT: {hp: 1.5, atk: 1.12, batk: 1.25},
 // 보스를 처음 물리쳤을 때 함께 받는 펫 (보스 이름표: [펫 ID, 레벨])
 bossPet: {sand: ['dino_brown', 18], wind: ['silverhorn', 26]},
 // 전투에 펫이 한 마리만 나서게 되면서 보스의 체력을 이만큼 곱해 낮춘다 (v3.4 의 값은 펫 둘 기준이었다)
 bossHp: .72,
 // 신수의 공격력 배수: 줄거리를 처음부터 끝까지 돌려 보니 자동 전투(기본 공격)로 백호와 주작을 권장 레벨에서 자주 져서 조금 낮췄다
 bossAtk: {baekho: .88, jujak: .84},
 // 도전의 돌탑: 수호자 층(5층마다)을 처음 넘을 때의 보상
 towerMax: 40,
 tower: {
  5: {sh: 300, item: [['big', 3], ['lure', 2]]},
  10: {sh: 600, pet: [['suncrest', 12]]},
  15: {sh: 900, mat: [['ore', 6], ['e_earth', 1], ['e_water', 1]]},
  20: {sh: 1400, pet: [['emberhorn', 22]]},
  25: {sh: 2000, mat: [['e_fire', 2], ['e_wind', 2], ['windstone', 3]]},
  30: {sh: 3000, pet: [['dino_red', 30]]},
  35: {sh: 4000, mat: [['core', 2]]},
  40: {sh: 8000, pet: [['dino_blue', 40, 1]], mat: [['core', 2]]}
 },
 // 업적 보상 (조건은 v35_fun.js 의 ACH 표)
 ach: {
  set1: {sh: 500, mat: [['ore', 3]]}, dq7: {sh: 1500, item: [['elixir', 2]], egg: [2]}, hm5: {sh: 600, item: [['honey', 3]]},
  k50: {sh: 200, item: [['big', 2]]}, k300: {sh: 800, item: [['elixir', 2]]}, k1000: {sh: 3000, mat: [['core', 1]]},
  c10: {sh: 400, item: [['lure', 3]]}, call: {sh: 1500, mat: [['core', 1]]}, hall: {sh: 1200, item: [['elixir', 3]]},
  e1: {sh: 300, item: [['honey', 2]]}, e5: {sh: 1500, mat: [['e_earth', 1], ['e_water', 1], ['e_fire', 1], ['e_wind', 1]]},
  s1: {sh: 1000, item: [['honey', 3]]}, w10: {sh: 300, item: [['meat', 3]]}, w30: {sh: 1200, item: [['elixir', 2]]},
  bd: {sh: 500, item: [['honey', 2]]}, b4: {sh: 3000, mat: [['core', 2]]}, g4: {sh: 10000, pet: [['lion_gold', 40, 1]]},
  t20: {sh: 1000, item: [['elixir', 2]]}, t40: {sh: 5000, mat: [['core', 3]]},
  fb: {sh: 2500, egg: [2]}, ar6: {sh: 1500, item: [['bk_drain', 1]]}, ar12: {sh: 6000, mat: [['core', 3]]}, eg5: {sh: 800, egg: [2]}, bk3: {sh: 600, item: [['honey', 3]]}
 },
 // 기술서: 「가방」에서 펫에게 쓰면 그 기술을 배운다 (펫마다 한 칸. 다시 쓰면 바뀐다). book: [기술 이름, 종류]. p 는 상점 값
 books: {
  bk_poison: {n: '기술서 「맹독 가시」', book: ['맹독 가시', 'poison'], p: 900},
  bk_sleep: {n: '기술서 「자장가 바람」', book: ['자장가 바람', 'sleep'], p: 1100},
  bk_stun: {n: '기술서 「정신 흔들기」', book: ['정신 흔들기', 'stun'], p: 900},
  bk_drain: {n: '기술서 「기운 빨기」', book: ['기운 빨기', 'drain'], p: 1200},
  bk_weak: {n: '기술서 「기세 꺾기」', book: ['기세 꺾기', 'weak'], p: 800},
  bk_brk: {n: '기술서 「껍질 부수기」', book: ['껍질 부수기', 'brk'], p: 1000},
  bk_mend: {n: '기술서 「보듬기」', book: ['보듬기', 'mend'], p: 1400},
  bk_wall: {n: '기술서 「버티기」', book: ['버티기', 'wall'], p: 1200},
  bk_up: {n: '기술서 「북돋기」', book: ['북돋기', 'up'], p: 0},
  bk_storm: {n: '기술서 「휘몰아치기」', book: ['휘몰아치기', 'storm'], p: 0},
  bk_mega: {n: '기술서 「혼신의 일격」', book: ['혼신의 일격', 'mega'], p: 0}
 },
 // 상점에서 파는 기술서 (상점 이름표: 기술서 목록). 값이 0인 기술서는 보상으로만 얻는다
 bookShop: {camp: ['bk_weak', 'bk_stun', 'bk_poison'], high: ['bk_drain', 'bk_mend', 'bk_wall', 'bk_sleep', 'bk_brk']},
 // 알: 품고 걸으면 부화한다. 한 번에 3개까지. 등급 1 보통, 2 귀한, 3 빛나는. steps 는 부화까지의 걸음, shiny 는 빛나는 개체로 태어날 확률
 egg: {max: 3, steps: [0, 300, 500, 800], shiny: [0, .08, .15, 1], drop: .025, rare: .2},
 // 필드 보스: 지역마다 한 마리. 물리치면 respawn 걸음 뒤에 다시 나타난다. hp, atk 는 배수, lv 는 그 지역 가장 높은 레벨에 더하는 값
 fboss: {zones: ['lake', 'south', 'jungle', 'coast', 'volcano', 'dry', 'highland'], lv: 3, hp: 4.4, atk: 1.28, respawn: 500, egg: .35, book: .2,
  books: ['bk_poison', 'bk_stun', 'bk_weak', 'bk_brk', 'bk_drain', 'bk_sleep']},
 // 투기장: 차례로 이겨 올라간다. team 은 상대의 펫(한꺼번에 나온다), lv 는 레벨. 처음 이기면 rw, 다시 이기면 스톤 lv×12
 // arenaT: 상대 펫의 체력과 공격력 배수 [첫 상대의 값, 한 명 올라갈 때마다 더하는 값]
 arenaT: {hp: [2.6, .09], atk: [1.15, .018]},
 arena: [
  {n: '풋내기 조련사 도토리', lv: 5, team: ['ppul', 'leaf'], rw: {sh: 200, item: [['herb', 5]]}},
  {n: '물가의 조련사 미르', lv: 8, team: ['pond', 'brook'], rw: {sh: 300, egg: [1]}},
  {n: '숲지기 솔잎', lv: 11, team: ['vine', 'leaf', 'fang'], rw: {sh: 400, item: [['bk_poison', 1]]}},
  {n: '들판의 조련사 바우', lv: 14, team: ['sand', 'rock', 'ppul'], rw: {sh: 600, item: [['elixir', 2]]}},
  {n: '불씨 조련사 아라', lv: 17, team: ['ember', 'coal', 'dusk'], rw: {sh: 800, item: [['bk_brk', 1]]}},
  {n: '볏이 조련사 나래', lv: 20, team: ['wavecrest', 'flamecrest', 'leafcrest'], rw: {sh: 1000, egg: [2]}},
  {n: '사자 조련사 한별', lv: 24, team: ['lion_tawny', 'lion_green', 'lion_red'], rw: {sh: 1400, item: [['bk_storm', 1]]}},
  {n: '가시룡 조련사 마루', lv: 28, team: ['dino_red', 'dino_brown', 'dino_yellow'], rw: {sh: 1800, mat: [['core', 1]]}},
  {n: '뿔 조련사 가람', lv: 32, team: ['emberhorn', 'jadehorn', 'tidehorn'], rw: {sh: 2400, item: [['bk_mega', 1]]}},
  {n: '고원의 조련사 설희', lv: 36, team: ['silverhorn', 'lion_gold', 'dino_blue'], rw: {sh: 3000, egg: [2, 2]}},
  {n: '사천왕 온새미', lv: 40, team: ['lion_gold', 'dino_blue', 'silverhorn'], rw: {sh: 4000, item: [['bk_up', 1]], mat: [['core', 2]]}},
  {n: '투기장의 주인 천둥', lv: 45, team: ['lion_gold', 'dino_blue', 'emberhorn'], rw: {sh: 8000, egg: [3], pet: [['silverhorn', 40, 1]]}}
 ],
 // 마을 건물 안으로 들어가기: at 은 그 집이 놓인 대륙 칸. 문 칸은 집 아래쪽의 걸을 수 있는 칸으로 저절로 잡힌다 (door: [x, y] 로 직접 정할 수도 있다)
 // room 은 방의 종류(hospital 병원, store 상점, bank 은행, chief 족장의 집), n 은 이름, shop 은 그 상점이 쓰는 판매 목록, who 는 안에 있는 사람 이름
 bld: {chief: {at: [95, 164], room: 'chief'}, hospital: {at: [101, 175], room: 'hospital'}, store: {at: [98, 157], room: 'store', shop: 'village'}, bank: {at: [113, 168], room: 'bank'},
  p_hospital: {at: [169, 108], room: 'hospital', n: '해안 병원', who: '의원 물보라'}, p_store: {at: [174, 106], room: 'store', n: '해안 상점', shop: 'port', who: '점원 갈매'}},
 // 도감에서 아직 만나지 못한 종도 그림과 정보를 모두 보여 줄지 (false 로 바꾸면 예전처럼 그림자와 ??? 로 나온다)
 dexAll: true,
 // 칭호: 업적을 이루면 그 업적 이름을 칭호로 달 수 있다. 달고 있는 동안의 능력치 (h 체력, a 공격, d 방어, s 순발)
 title: {set1: {a: 2}, dq7: {h: 15, s: 1}, hm5: {h: 10}, k50: {h: 5}, k300: {a: 2}, k1000: {a: 4, h: 10}, w10: {s: 1}, w30: {s: 3}, c10: {h: 8}, call: {h: 20}, hall: {d: 2}, e1: {h: 5}, e5: {a: 2, d: 2}, bd: {h: 10}, s1: {s: 2},
  t20: {d: 3}, t40: {a: 5, d: 5}, b4: {a: 3, h: 15}, g4: {a: 6, d: 4, h: 20, s: 2}, fb: {a: 3}, ar6: {d: 2, s: 1}, ar12: {a: 5, s: 3}, eg5: {h: 8}, bk3: {d: 1}},
 // 시험용 선물: 「이벤트 → 펫 선물」 맨 위에서 한 번 받는다. 이름표(k)를 바꾸면 다시 받을 수 있고, gift 줄을 지우면 사라진다
 gift: {k: 't3', n: '뚱띠 다섯 형제', pic: 'banner_brothers', rw: {
  pet: [['ttungtti', 15], ['tongtong', 15], ['ppangppang', 15], ['mallang', 15], ['tosil', 15]], item: [['honey', 5], ['meat', 5]]}},
 // 펫의 애칭과 소개. 애칭(nk)은 길들이거나 받았을 때 처음 이름이 되고(「이름 변경」으로 바꿀 수 있다), 소개(d)는 도감에 나온다
 petInfo: {
  ttungtti: {nk: '뚱띠', d: '씩씩한 리더. 다섯 형제의 맏이'},
  tongtong: {nk: '통통', d: '침착한 전략가. 서두르는 법이 없다'},
  ppangppang: {nk: '빵빵', d: '먹보 분위기 메이커. 먹을 것 앞에서는 못 참는다'},
  mallang: {nk: '말랑', d: '다정한 치유 담당. 다친 친구를 그냥 지나치지 못한다'},
  tosil: {nk: '토실', d: '재빠른 장난꾸러기. 눈 깜짝할 새 뒤에 와 있다'}},
 release: false,   // 펫 창의 「놓아주기」 단추 (누르면 펫이 영영 사라진다)
 // 확률
 shinyRate: .012,  // 야생 전투 한 번에 빛나는 짐승이 나올 확률
 findRate: .012,   // 한 걸음마다 길에서 무언가를 주울 확률
 gangRound: .5,    // 자동 전투에서 한 차례를 "함께 공격"으로 맞추는 확률 (순발력이 비슷한 펫이 있을 때)
 gangBonus: .15,   // 합동 공격: 함께한 수가 하나 늘 때마다 더해지는 피해 비율
 batEl: false,     // 전투 화면에 속성 그림과 「상성 좋음/나쁨」 알림을 보일지 (계산은 그대로 한다)
 batLv: true,      // 전투 화면에서 우리 편(주인공, 펫, 탄 펫)의 레벨도 적는다
 rideFix: true,    // 탈 때 사람이 펫 그림에 가려지면 바로잡는다 (등을 보이는 방향은 사람을 앞에, 그 밖에는 조금 올려 앉힌다)
 rideHug: .88,    // 탄 사람의 다리가 펫 몸에 닿는 비율이 이보다 작으면 몸 쪽으로 붙여 앉힌다 (0 이면 끈다)
 rideTop: 1,      // 등을 보이는 방향에서 앞에 그리는 범위: 1 = 다리까지 온몸, .62 = 윗몸만 (다리는 펫 몸에 가린다)
 rideLeg: .45,     // 왼쪽 위·오른쪽 위로 갈 때 보는 사람 쪽 다리가 이 비율 넘게 가리면 사람을 앞에 그린다
 // 타고 싸우기: 동작은 v35_rideb.js. 값은 없다
 // 자동 퀘스트(퀘스트 창을 누르면 시작): rest 쉬는 시간, read + char×글자 수(최대 readMax) 뒤에 이야기를 넘긴다 (밀리초). cap 첫 짐승에게 손을 내미는 확률 기준
 quest: {rest: 2600, read: 900, char: 42, readMax: 3800, cap: .5},
 // 동작 그림이 없는 펫의 움직임 세기 (0 이면 끈다)
 petMove: 1,
 // 장비 세트: k 이름표, wep/arm/acc 짝(acc 가 목록이면 아무거나 하나), two 두 개, three 세 개를 맞췄을 때의 능력치 (h 체력, a 공격, d 방어, s 순발력)
 sets: [
  {k: 'fern', n: '풀숲 사냥꾼', wep: 'flintaxe', arm: 'vinecoat', acc: 'fern', two: {h: 10}, three: {h: 25, a: 2, s: 1}},
  {k: 'bone', n: '뼈 사냥꾼', wep: 'spear', arm: 'bone', acc: 'fangs', two: {a: 2}, three: {a: 5, h: 15}},
  {k: 'sea', n: '바다 사냥꾼', wep: 'harpoon', arm: 'shellmail', acc: 'shellcharm', two: {h: 20}, three: {h: 40, d: 4}},
  {k: 'fire', n: '불의 전사', wep: 'blade', arm: 'scale', acc: 'embercharm', two: {a: 3}, three: {a: 8, h: 20}},
  {k: 'drake', n: '용 사냥꾼', wep: 'fangblade', arm: 'drakemail', acc: 'shield', two: {d: 4}, three: {d: 9, a: 6, h: 20}},
  {k: 'sand', n: '모래바람', wep: 'sunspear', arm: 'sandplate', acc: 'sandanklet', two: {s: 3}, three: {s: 7, a: 8, h: 25}},
  {k: 'high', n: '설산 늑대', wep: 'galespear', arm: 'furcoat', acc: 'wolffang', two: {a: 6}, three: {a: 14, s: 4, h: 30}},
  {k: 'moon', n: '달빛 파수꾼', wep: 'moonblade', arm: 'galeplate', acc: 'frostcloak', two: {d: 8}, three: {d: 16, a: 10, h: 50}},
  {k: 'god', n: '신수의 사도', wep: 'godspear', arm: 'godmail', acc: ['tk_hyeonmu', 'tk_baekho', 'tk_jujak', 'tk_cheongryong'], two: {a: 10, d: 8}, three: {a: 22, d: 16, h: 80, s: 6}}],
 // 오늘의 할 일: kinds 세 묶음에서 하나씩 [종류, 바탕 수, 레벨마다 더하는 수]. rw 묶음마다의 보상(sh + shLv×레벨), all 셋을 다 끝냈을 때 (알 하나, rare 귀한 알일 확률, book 기술서가 붙을 확률)
 daily: {kinds: [[['kill', 12, .3], ['zone', 8, .1], ['streak', 6, .1]], [['gather', 4], ['walk', 400], ['tame', 1], ['feed', 2]], [['tower', 3], ['arena', 1], ['boss', 1]]],
  rw: [{sh: 80, shLv: 14, item: [['big', 1]]}, {sh: 60, shLv: 10, item: [['honey', 1], ['herb', 2]]}, {sh: 120, shLv: 18, item: [['lure', 1]]}], all: {sh: 150, shLv: 25, rare: .25, book: .35}},
 // 내 움집: at 집의 자리(대륙 칸), w×h 방 크기, show 돌아다니는 펫 수. furn 가구 {n 이름, p 값, d 설명, at 처음부터 놓여 있는 칸}
 home: {at: [97, 170], n: '내 움집', w: 11, h: 9, show: 8, stew: 20, stewUp: 20, meal: 5, train: .5, shelf: [['herb', 3], ['big', 1]], jar: [['honey', 2]],
  furn: {bed: {n: '짚 침대', p: 0, d: '누우면 나루와 펫들이 모두 회복한다.', at: [1, 1]}, pot: {n: '꽃 화분', p: 200, d: '집에서 펫을 쓰다듬을 때 친밀도가 1 더 오른다.'}, hearth: {n: '화덕', p: 400, d: '하루 한 번 국을 끓인다. 전투 20번 동안 경험치 +20%.'},
   table: {n: '탁자', p: 600, d: '하루 한 번 함께 밥을 먹는다. 데리고 있는 펫의 친밀도 +5.'}, shelf: {n: '약초 선반', p: 800, d: '하루 한 번 약초 3개와 큰 약초 1개를 꺼낸다.'}, jar: {n: '꿀 항아리', p: 1000, d: '하루 한 번 꿀 열매 2개를 꺼낸다.'},
   vault: {n: '돌 금고', p: 1500, d: '집에서도 스톤을 맡기고 찾는다.'}, nest: {n: '알 둥지', p: 2500, d: '품고 있는 알이 두 배 빨리 부화한다.'}, totem: {n: '훈련 말뚝', p: 4000, d: '하루 한 번 집에 있는 펫들이 모두 경험치를 얻는다.'}}},
 autoBasic: true, // 자동 전투는 기본 공격만 한다 (false 면 「자동 사냥」 설정의 기술 쓰기를 따른다)
 resultShow: ['경험치', '재료', '주운 것', '장비', '알', '줄거리', '사냥 의뢰']   // 사냥 결과 창에 남길 줄. 지우면(null) 모든 줄이 나온다: 물리친 짐승, 스톤, 친밀도, 연승
};
