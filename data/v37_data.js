// 돌바람 부족 v3.7 자료: 낮과 밤, 거대 보스, 후반 성장, 태고의 섬 (2026-12-25). 값만 바꾸려면 이 파일만 고치면 된다 (index.html 은 고치지 않는다).
// 지형은 data/world3.js, 새 짐승은 data/species.js, 지역의 레벨과 출현은 data/balance.js. 코드는 game/src/patches/v37_*.js.
// 보상 꼴: {sh:스톤, item:[[도구, 수]], mat:[[재료, 수]], gear:[[종류, 장비]], egg:[등급]}
window.V37 = {
 v: '3.7',
 /* ----- 낮과 밤 ----- min: 게임의 한 시간이 실제로 몇 분인지 (1이면 하루가 24분). 해 지는 때 18~20시, 해 뜨는 때 5~7시
    xp: 밤에 야생에서 얻는 경험치 배수, mix: 밤에 만나는 짐승 한 마리가 밤 짐승일 확률, moon: 며칠마다 보름달이 뜨는지, moonRate: 보름달 밤에 루나레오가 섞일 확률 (지역 레벨 moonLv 이상) */
 day: {on: true, min: 1, xp: 1.15, mix: .4, moon: 3, moonRate: .12, moonLv: 12},
 // 밤에만 나오는 짐승 {지역: [[종, 빈도]..]}
 night: {
  grass: [['moonear', 3], ['glowtail', 1]], lake: [['glowtail', 4], ['moonear', 1]], south: [['moonear', 3], ['glowtail', 2]], coast: [['glowtail', 4], ['gloombeak', 1]],
  jungle: [['moonear', 2], ['glowtail', 2], ['gloombeak', 1]], volcano: [['gloombeak', 1]], dry: [['gloombeak', 3], ['shadefang', 1]], highland: [['shadefang', 2], ['gloombeak', 2], ['starhorn', 1]],
  snow: [['moonear', 3], ['shadefang', 1]], pine: [['gloombeak', 3], ['shadefang', 2]], icelake: [['glowtail', 3], ['starhorn', 1]], steam: [['glowtail', 3], ['gloombeak', 2]],
  glacier: [['starhorn', 2], ['shadefang', 2]], aurora: [['starhorn', 3], ['shadefang', 2]], primal: [['shadefang', 3], ['gloombeak', 2]], starfall: [['starhorn', 3], ['shadefang', 2]]},
 // 밤장수: 밤에만 돌바람 마을과 모락 마을에 온다. 달빛 조각과 바꿔 주는 것 [달빛 조각 수, 보상, 글]
 trade: [[3, {item: [['lure', 5]]}, '향긋한 미끼 5개'], [6, {item: [['honey', 5]]}, '꿀 열매 5개'], [10, {gear: [['acc', 'moonlamp']]}, '달빛 등불 (장신구)'], [20, {mat: [['core', 2]]}, '신수의 정수 2개']],

 /* ----- 음악 ----- 자리마다 n 이름, d 어디인지, maps 마을(그 집 안까지), file 기본 곡, tn 곡 이름, ls 초부터 len 초를 되풀이한다. bgm: 기본 곡이 나올 가락 이름 (field 는 지역의 bgm, battle 은 battle·boss·giant), fight: 전투 음악
    rms: 고른 음악의 크기를 맞출 값. 마을을 옮기려면 maps 와 d 를 고친다 */
 music: {rms: .15, slots: {
  town: {n: '큰 마을', d: '돌바람 마을, 모락 마을', maps: ['village', 'morak'], file: 'assets/music/town.mp3', tn: '돌바람 장날', ls: .1, len: 60},
  small: {n: '작은 마을', d: '해안 마을, 태고의 섬', maps: ['port', 'isle'], file: 'assets/music/village.mp3', tn: '모닥불 곁의 저녁', ls: .1, len: 72},
  field: {n: '마을 밖', d: '들판, 숲, 굴', bgm: ['grass'], file: 'assets/music/field.mp3', tn: '바람을 따라 걷는 길', ls: .1, len: 71.11111},
  battle: {n: '전투', d: '파일을 고르면 보스 전투까지', bgm: ['battle'], file: 'assets/music/battle.mp3', tn: '뿔나팔이 울리면', ls: .1, len: 53.33333, fight: 1}}},

 /* ----- 거대 보스 ----- 월요일마다 바뀐다. tiers: 토벌의 크기 (lv 보스 레벨, hp·atk 배수, x 는 장비 이름 끝 글자). 깎은 체력 는 그 주 동안 남는다
    forms: 모습마다 {sp 그림을 빌리는 종, n 이름, at 이 체력 비율 아래에서 바뀐다, say 바뀔 때의 글, z 크기 배수, bp 패턴(v34_battle.js), stop 큰 공격을 끊는 데 필요한 피해(최대 체력의 비율)} */
 giant: {
  at: 'isle', order: ['taesan', 'byeorak', 'geumeum'], bz: 3.1,
  tiers: [{k: 'a', n: '작은 토벌', lv: 18, rec: 'Lv16~20', hp: 5, atk: 1}, {k: 'b', n: '큰 토벌', lv: 36, rec: 'Lv34~40', hp: 6.8, atk: 1.02}, {k: 'c', n: '태고의 토벌', lv: 54, rec: 'Lv50~60', hp: 7.8, atk: 1.04}],
  // 주마다 토벌 크기별로 처음 쓰러뜨렸을 때(장비는 보스마다 따로), 그 주에 다시 쓰러뜨렸을 때
  first: {a: {sh: 1200, mat: [['giantheart', 1], ['starstone', 1]], egg: [2]}, b: {sh: 4000, mat: [['giantheart', 2], ['starstone', 3], ['core', 1]], egg: [2]}, c: {sh: 10000, mat: [['giantheart', 3], ['starstone', 6], ['core', 2]], egg: [3]}},
  again: {a: {sh: 200}, b: {sh: 600, mat: [['starstone', 1]]}, c: {sh: 1500, mat: [['starstone', 2]]}},
  boss: {
   taesan: {n: '태산등', t: '산을 짊어진 거인', el: '땅', gear: 'arm', tall: 1.06, hint: '느리지만 매우 단단하다. 등이 갈라지면 용암이 새어 나와 모두를 태운다. 땅을 울리기 전에 많이 때리면 끊을 수 있다.', forms: [
     {sp: 'taesan', at: 1, n: '태산등', bp: {sk: [{kind: 'atk', w: 2}, {n: '바위 구르기', kind: 'all', m: .8, w: 2}, {n: '산사태', kind: 'all', m: 1.7, charge: '등의 바위가 우르르 흔들린다…', w: 2}, {n: '웅크리기', kind: 'buff', fx: 'wall', w: 1}]}},
     {sp: 'taesan2', at: .66, z: 1.04, n: '갈라진 태산등', say: '쩌적! 등의 산이 갈라지고 붉은 용암이 새어 나온다!', bp: {sk: [{kind: 'atk', w: 2}, {n: '용암 흘리기', kind: 'all', m: .9, fx: 'brk', w: 2}, {n: '달군 바위 던지기', kind: 'one', m: 1.7, w: 2}, {n: '용암 분출', kind: 'all', m: 1.8, charge: '등의 틈에서 붉은 빛이 부풀어 오른다…', w: 2}]}},
     {sp: 'taesan3', at: .33, z: 1.1, n: '불타는 태산등', say: '태산등의 온몸이 시뻘겋게 달아올랐다! 껍질이 물러졌지만 더 사납다!', fx: 'brk', bp: {acts: 2, sk: [{kind: 'atk', w: 2}, {n: '불바다', kind: 'all', m: .75, w: 2}, {n: '짓밟기', kind: 'one', m: 1.35, fx: 'stun', w: 1}, {n: '산이 터진다', kind: 'all', m: 2, charge: '온몸이 하얗게 빛나기 시작한다…', w: 1}]}}]},
   byeorak: {n: '벼락뿔', t: '폭풍을 부르는 거인', el: '바람', gear: 'wep', tall: 1, hint: '돌진이 매섭다. 번개를 두르면 두 번씩 움직이고, 뿔에 번개를 모은 다음 차례에 벼락을 떨어뜨린다. 모으는 동안 많이 때리면 끊을 수 있다.', forms: [
     {sp: 'byeorak', at: 1, n: '벼락뿔', bp: {sk: [{kind: 'atk', w: 2}, {n: '뿔 치받기', kind: 'one', m: 1.5, w: 2}, {n: '먹구름 콧김', kind: 'all', m: .75, fx: 'weak', w: 2}, {n: '폭풍 돌진', kind: 'one', m: 2.4, charge: '발굽으로 땅을 긁으며 뿔을 낮춘다…', w: 2}]}},
     {sp: 'byeorak2', at: .66, z: 1.04, n: '번개 두른 벼락뿔', say: '하늘이 번쩍이더니 벼락뿔의 털에 푸른 번개가 감긴다!', bp: {acts: 2, sk: [{kind: 'atk', w: 2}, {n: '번개 튀기기', kind: 'all', m: .62, w: 2}, {n: '찌릿한 뿔', kind: 'one', m: 1.1, fx: 'stun', w: 1}, {n: '벼락 떨구기', kind: 'all', m: 1.8, charge: '두 뿔 사이에 번개가 모여든다…', w: 1}]}},
     {sp: 'byeorak3', at: .33, z: 1.1, n: '폭풍의 벼락뿔', say: '벼락뿔이 황금빛 번개 그 자체가 되었다! 눈을 뜨기 어렵다!', fx: 'up', bp: {acts: 2, sk: [{kind: 'atk', w: 2}, {n: '천둥 울음', kind: 'all', m: .7, fx: 'weak', w: 2}, {n: '번개 꿰뚫기', kind: 'one', m: 1.4, w: 2}, {n: '하늘이 무너진다', kind: 'all', m: 2.1, charge: '온 하늘의 번개가 뿔로 모여든다…', w: 1}]}}]},
   geumeum: {n: '그믐', t: '달을 삼킨 거인', el: '불', gear: 'acc', tall: 1.42, hint: '싸우는 동안 달의 모습에 따라 달라진다. 그믐에는 재우고, 반달에는 상처를 다스리고, 붉은 달에는 미쳐 날뛴다. 달을 삼키려 할 때 많이 때리면 끊을 수 있다.', forms: [
     {sp: 'geumeum', at: 1, n: '그믐', bp: {sk: [{kind: 'atk', w: 2}, {n: '어둠 숨결', kind: 'all', m: .75, fx: 'sleep', w: 2}, {n: '그림자 발톱', kind: 'one', m: 1.6, w: 2}, {n: '달 삼키기', kind: 'all', m: 1.7, charge: '커다란 입을 벌려 달빛을 빨아들인다…', w: 2}]}},
     {sp: 'geumeum2', at: .66, z: 1.04, n: '반달 그믐', say: '구름 사이로 반달이 떠오르자 그믐의 몸이 은빛으로 물든다!', bp: {every: {n: 4, nm: '달빛 머금기', kind: 'heal', m: .03}, sk: [{kind: 'atk', w: 2}, {n: '은빛 칼바람', kind: 'all', m: .95, fx: 'brk', w: 2}, {n: '달빛 창', kind: 'one', m: 1.8, w: 2}, {n: '달 떨구기', kind: 'all', m: 1.8, charge: '반달이 천천히 내려오기 시작한다…', w: 1}]}},
     {sp: 'geumeum3', at: .33, z: 1.1, n: '붉은달 그믐', say: '달이 핏빛으로 물들었다! 그믐이 미친 듯이 날뛴다!', fx: 'up', bp: {acts: 2, sk: [{kind: 'atk', w: 3}, {n: '붉은 할퀴기', kind: 'one', m: 1.3, fx: 'poison', w: 2}, {n: '핏빛 포효', kind: 'all', m: .72, w: 2}, {n: '붉은 달의 심판', kind: 'all', m: 2.1, charge: '붉은 달이 눈앞까지 다가온다…', w: 1}]}}]}}},
 stop: .035, // 큰 공격을 모으는 동안 최대 체력의 이만큼을 깎으면 끊긴다

 /* ----- 후반 성장 ----- */
 lvmax: 60,
 // 강화: 드는 강화석은 v38_data.js 의 ore.enh (01-01. 별 조각은 강화에서 뺐다). up: +6 부터 한 번에 오르는 값
 enh: {max: 10, up: 3, sh: 240, ore: 2, star: [1, 2, 3, 4, 6]},
 // 나루의 새 기술
 skill: [{lv: 34, n: '급소 꿰뚫기', tgt: 1, m: 1.95, fx: 'brk'}, {lv: 42, n: '땅울림 베기', all: 1, m: 1.5}, {lv: 50, n: '부족의 함성', buff: 'wall'}, {lv: 56, n: '태고의 일격', tgt: 1, m: 2.7}],

 /* ----- 태고의 섬 ----- */
 zones: {
  isle: {n: '태고의 섬', bgm: 'isle', tx: ['primal', 'giantfloor', 'dirt', 'water'], dk: ['o_fern', 'o_boulder_moss', 'o_bush'], enc: 0, c3: 1},
  primal: {n: '태고의 밀림', bgm: 'primal', tx: ['primal', 'primaldeep', 'dirt', 'water'], dk: ['o_fern_giant', 'o_boulder_moss', 'o_tree_p', 'o_fern_giant'], herb: 0, c3: 1, enc: {t: [['fossilcrest', 5]], lv: [36, 41], n: [2, 4], rows: ['front', 'mixed', 'back']}},
  starfall: {n: '별똥별 분지', bgm: 'starfall', tx: ['stardust', 'starglass', 'stardust', 'water'], dk: ['o_crystal_star', 'o_boulder_star', 'o_crag_star'], c3: 1, enc: {t: [['magmahorn', 4]], lv: [42, 48], n: [2, 4], rows: ['front', 'mixed', 'back']}}},
 nodes: {primal: ['fossil', '#ffe2b0'], starfall: ['starstone', '#c79bff']},
 fboss: ['primal', 'starfall'],
 fly: {isle: {n: '태고의 섬', d: '거대 보스가 잠든 섬. 선착장은 안전하다 (둘레 권장 Lv36 이상)'}},
 sqMat: {i_bone: 'fossil', i_star: 'starstone'}
};

/* ---------- 아래는 앞선 자료 표에 새 줄을 더하는 부분 ---------- */
(() => {
 const A = window.V34, B = window.V35, C = window.V36, V = window.V37; if (!A || !B || !C) return;
 Object.assign(A.mat, {moonshard: {n: '달빛 조각', p: 40}, fossil: {n: '태고의 뼈', p: 70}, starstone: {n: '별 조각', p: 120}, giantheart: {n: '거인의 심장', p: 500}});
 Object.assign(A.wep, {fossilblade: {n: '태고뼈 칼', v: 78, lv: 45, g: 4}, staraxe: {n: '별쇠 도끼', v: 90, lv: 52, g: 4},
  byeorak_a: {n: '벼락 뿔칼', v: 33, lv: 18, g: 3}, byeorak_b: {n: '벼락 뿔창', v: 65, lv: 36, g: 4}, byeorak_c: {n: '벼락왕의 뿔창', v: 98, lv: 52, g: 4}});
 Object.assign(A.arm, {fossilmail: {n: '태고뼈 갑옷', v: 68, lv: 45, g: 4}, starmail: {n: '별쇠 갑주', v: 79, lv: 52, g: 4},
  taesan_a: {n: '태산 조끼', v: 28, lv: 18, g: 3}, taesan_b: {n: '태산 갑옷', v: 56, lv: 36, g: 4}, taesan_c: {n: '태산왕의 갑주', v: 86, lv: 52, g: 4}});
 Object.assign(A.acc, {moonlamp: {n: '달빛 등불', d: '공격력 +10 · 순발력 +6 · 밤에 둘레가 더 밝다', a: 10, s: 6, g: 3, lv: 14, lamp: 1}, fossilfang: {n: '태고의 송곳니', d: '공격력 +27 · 체력 +70', need: 1, a: 27, h: 70, g: 4, lv: 45}, starring: {n: '별똥 고리', d: '순발력 +13 · 방어력 +16 · 체력 +90', need: 1, s: 13, d2: 16, h: 90, g: 4, lv: 52},
  geumeum_a: {n: '그믐의 눈동자', d: '공격력 +12 · 순발력 +6 · 체력 +40', need: 1, a: 12, s: 6, h: 40, g: 3, lv: 18}, geumeum_b: {n: '반달의 눈동자', d: '공격력 +24 · 순발력 +11 · 체력 +80', need: 1, a: 24, s: 11, h: 80, g: 4, lv: 36}, geumeum_c: {n: '붉은 달의 눈동자', d: '공격력 +38 · 순발력 +17 · 방어력 +12 · 체력 +130', need: 1, a: 38, s: 17, d2: 12, h: 130, g: 4, lv: 52}});
 A.craft.push({out: ['wep', 'fossilblade'], need: {fossil: 8, iceshard: 6, starstone: 2}, sh: 7000, lv: 45}, {out: ['arm', 'fossilmail'], need: {fossil: 8, warmstone: 6, starstone: 2}, sh: 7000, lv: 45}, {out: ['acc', 'fossilfang'], need: {fossil: 10, moonshard: 6}, sh: 6000, lv: 45},
  {out: ['wep', 'staraxe'], need: {starstone: 10, fossil: 8, core: 2}, sh: 16000, lv: 52}, {out: ['arm', 'starmail'], need: {starstone: 10, fossil: 8, core: 2}, sh: 16000, lv: 52}, {out: ['acc', 'starring'], need: {starstone: 8, moonshard: 10, core: 1}, sh: 14000, lv: 52});
 // 거인의 심장으로 다른 거인의 장비도 만들 수 있다
 for (const [k, n, sh, lv] of [['a', 2, 1500, 18], ['b', 4, 5000, 36], ['c', 7, 14000, 52]]) A.craft.push({out: ['arm', 'taesan_' + k], need: {giantheart: n}, sh, lv}, {out: ['wep', 'byeorak_' + k], need: {giantheart: n}, sh, lv}, {out: ['acc', 'geumeum_' + k], need: {giantheart: n}, sh, lv});
 A.shop.isle = {n: '떠돌이 상인 너울', hi: '이 섬까지 오는 손님은 드물지. 가장 좋은 것만 골라 왔어.', item: ['big', 'elixir', 'hotegg', 'antidote', 'honey', 'lure'], wep: ['icicle'], arm: ['icemail'], acc: ['snowflake']};
 A.shop.night = {n: '밤장수 어스름', hi: '쉿, 낮에는 볼 수 없는 물건들이야.', item: ['elixir', 'lure', 'honey', 'antidote'], acc: ['wolffang', 'snowflake']};
 B.bookShop.night = ['bk_sleep', 'bk_poison', 'bk_weak']; B.bookShop.isle = ['bk_mend', 'bk_brk', 'bk_drain'];
 Object.assign(A.drop, {primal: [['wep', 'fossilblade', .004], ['arm', 'fossilmail', .004]], starfall: [['acc', 'fossilfang', .006], ['wep', 'staraxe', .002]], abyss: [['arm', 'starmail', .003], ['acc', 'starring', .004]]});
 Object.assign(A.rarity, {glowtail: 2, moonear: 2, gloombeak: 3, shadefang: 4, starhorn: 4, moonmane: 5, fossilcrest: 3, amberneck: 4, magmahorn: 4, boltfang: 4, primelion: 5});
 Object.assign(A.skill4, {glowtail: ['어둠 밝히기', 'up'], moonear: ['달빛 자장가', 'sleep'], gloombeak: ['깃털 그늘', 'weak'], shadefang: ['그늘 숨통 물기', 'mega'], starhorn: ['별빛 장막', 'wall'], moonmane: ['보름달 강림', 'storm', {m: 1.25}],
  fossilcrest: ['굳은 발톱', 'brk'], amberneck: ['호박 굳히기', 'wall'], magmahorn: ['용암 파도', 'storm'], boltfang: ['벼락 내리치기', 'mega'], primelion: ['태초의 불길', 'storm', {m: 1.25}]});
 A.evo.push({from: 'shadefang', to: 'moonmane', lv: 36, bond: 70, item: {moonshard: 10, core: 1}}, {from: 'boltfang', to: 'primelion', lv: 50, bond: 80, item: {starstone: 6, core: 2}});
 A.dexReward.push([75, {sh: 20000, mat: [['core', 4], ['starstone', 6]]}]);
 // 밤 짐승과 섬 짐승이 떨어뜨리는 재료
 Object.assign(C.drops, {glowtail: [['moonshard', .25]], moonear: [['moonshard', .25]], gloombeak: [['moonshard', .3]], shadefang: [['moonshard', .45]], starhorn: [['moonshard', .45], ['starstone', .06]], moonmane: [['moonshard', 1], ['core', .1]],
  fossilcrest: [['fossil', .16]], amberneck: [['fossil', .2], ['amber', .3]], magmahorn: [['starstone', .1]], boltfang: [['starstone', .1]], primelion: [['starstone', .5], ['fossil', .5]]});
 // 지역, 캐는 자리, 필드 보스, 마을 이동에 태고의 섬을 더한다 (지형 파일이 있을 때만)
 if (window.WORLD3) { Object.assign(C.zones, V.zones); Object.assign(C.nodes, V.nodes); Object.assign(C.fly, V.fly); Object.assign(C.sqMat, V.sqMat); }
 // 세트, 업적, 칭호
 B.sets.push({k: 'fossil', n: '태고의 사냥꾼', wep: 'fossilblade', arm: 'fossilmail', acc: 'fossilfang', two: {a: 12, h: 40}, three: {a: 26, h: 90, d: 14}}, {k: 'star', n: '별을 벼린 자', wep: 'staraxe', arm: 'starmail', acc: 'starring', two: {a: 14, d: 10}, three: {a: 32, d: 22, s: 10, h: 120}},
  {k: 'giant_a', n: '거인 사냥꾼', wep: 'byeorak_a', arm: 'taesan_a', acc: 'geumeum_a', two: {h: 25, a: 4}, three: {h: 60, a: 9, d: 7}}, {k: 'giant_b', n: '거인을 쓰러뜨린 자', wep: 'byeorak_b', arm: 'taesan_b', acc: 'geumeum_b', two: {h: 60, a: 9}, three: {h: 130, a: 20, d: 15, s: 6}},
  {k: 'giant_c', n: '거인왕', wep: 'byeorak_c', arm: 'taesan_c', acc: 'geumeum_c', two: {h: 110, a: 16, d: 8}, three: {h: 240, a: 38, d: 28, s: 14}});
 Object.assign(B.ach, {ng6: {sh: 2500, egg: [2]}, gb1: {sh: 1500, mat: [['giantheart', 1]]}, gb3: {sh: 8000, mat: [['giantheart', 3], ['core', 2]]}, c3a: {sh: 5000, mat: [['starstone', 4]]}, fb3: {sh: 4000, mat: [['fossil', 6], ['core', 1]]}, lv60: {sh: 20000, mat: [['core', 5]]}, en10: {sh: 8000, mat: [['starstone', 5]]}});
 Object.assign(B.title, {ng6: {s: 4, h: 10}, gb1: {h: 20, d: 1}, gb3: {a: 6, h: 30, d: 3}, c3a: {s: 3, h: 15}, fb3: {a: 4, h: 15}, lv60: {a: 5, d: 5, h: 40, s: 3}, en10: {a: 6, d: 4}});
 // 도감의 소개와 애칭
 const I = {glowtail: ['반디', '꼬리의 빛으로 밤 물가를 밝힌다'], moonear: ['달이', '달이 뜨면 큰 귀를 세우고 춤을 춘다'], gloombeak: ['', '깃 끝이 푸른 불씨처럼 빛난다. 낮에는 어디 있는지 아무도 모른다'], shadefang: ['', '그늘에서 그늘로 걸어 다닌다. 보랏빛 줄무늬만 보인다'], starhorn: ['', '털 사이로 별자리가 흐른다'], moonmane: ['', '보름달이 뜬 밤에만 모습을 보이는 은빛 사자'],
  fossilcrest: ['', '먼 옛날의 뼈를 갑옷처럼 두른 볏이'], amberneck: ['', '굳은 호박 진액이 몸을 감싸고 있다'], magmahorn: ['', '털 틈으로 용암이 흐른다. 가까이 가면 뜨겁다'], boltfang: ['', '달리면 등 뒤로 푸른 번개가 남는다'], primelion: ['', '첫 새벽부터 살아왔다는 사자. 갈기가 해처럼 타오른다']};
 for (const k in I) B.petInfo[k] = {...(I[k][0] ? {nk: I[k][0]} : {}), d: I[k][1]};
})();
