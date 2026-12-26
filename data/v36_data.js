// 돌바람 부족 v3.6 자료: 하얀숨 대륙과 모락 마을 (2026-12-25). 값만 바꾸려면 이 파일만 고치면 된다 (index.html 은 고치지 않는다).
// 지형은 data/world2.js, 새 짐승은 data/species.js, 지역의 레벨과 출현은 data/balance.js 에 있다. 코드는 game/src/patches/v36_*.js.
// 이 파일과 world2.js 를 index.html 에서 빼면 첫 대륙만으로 예전처럼 돈다.
window.V36 = {
 v: '3.6',
 // 지역: n 이름, bgm 음악, tx 전투 장소 바닥, dk 전투 장소 둘레의 사물. enc 의 t 는 balance.js 의 wild 가 채운다. msg 는 아직 못 들어갈 때의 글
 zones: {
  morak: {n: '모락 마을', bgm: 'morak', tx: ['snowpath', 'snow', 'pave', 'hotspring'], dk: ['o_tree_pine_snow', 'o_bush_snow', 'o_boulder_snow'], enc: 0, c2: 1},
  snow: {n: '눈꽃 벌판', bgm: 'snow', tx: ['snow', 'snowdeep', 'snowpath', 'water'], dk: ['o_tree_pine_snow', 'o_tree_dry_snow', 'o_boulder_snow', 'o_bush_snow'], c2: 1, enc: {t: [['snowbull', 5]], lv: [10, 13], n: [1, 3], rows: ['front', 'front', 'mixed']}},
  pine: {n: '솔눈 숲', bgm: 'snow', tx: ['snowdeep', 'snow', 'snowpath', 'water'], dk: ['o_tree_pine_snow', 'o_tree_pine_snow', 'o_bush_snow', 'o_boulder_snow'], c2: 1, enc: {t: [['snowbird', 4]], lv: [13, 16], n: [1, 3], rows: ['front', 'mixed']}},
  icelake: {n: '거울 호수', bgm: 'snow', tx: ['ice', 'snow', 'snowpath', 'water'], dk: ['o_boulder_ice', 'o_tree_pine_snow', 'o_boulder_snow'], c2: 1, enc: {t: [['icegator', 4]], lv: [16, 19], n: [2, 3], rows: ['front', 'mixed']}},
  steam: {n: '김나는 골짜기', bgm: 'jungle', tx: ['warmsoil', 'dirt', 'dirt', 'hotspring'], dk: ['o_tree_g', 'o_fern', 'o_boulder', 'o_bush'], c2: 1, enc: {t: [['ember', 4]], lv: [18, 21], n: [2, 3], rows: ['front', 'mixed', 'back']}},
  glacier: {n: '푸른 빙하', bgm: 'aurora', tx: ['glacier', 'ice', 'snow', 'water'], dk: ['o_crag_ice', 'o_boulder_ice', 'o_boulder_snow'], c2: 1, enc: {t: [['frostmane', 3]], lv: [22, 26], n: [2, 4], rows: ['front', 'mixed', 'back']}},
  aurora: {n: '오로라 언덕', bgm: 'aurora', tx: ['snowaurora', 'snow', 'snowpath', 'water'], dk: ['o_crag_ice', 'o_tree_pine_snow', 'o_boulder_ice'], c2: 1, enc: {t: [['snowcrest', 3]], lv: [28, 33], n: [2, 4], rows: ['front', 'mixed', 'back']},
   msg: '언덕으로 오르는 길을 매서운 눈보라가 막고 있다. 얼음 굴의 주인을 잠재워야 길이 열릴 것 같다.'}
 },
 // 짐승이 떨어뜨리는 새 재료 (한 마리마다 나올 확률). species.js 의 재료에 더해진다
 drops: {snowbull: [['snowbloom', .3]], frostleaf: [['snowbloom', .35]], snowcrest: [['snowbloom', .25]], snowbird: [['frost', .2]], frostmane: [['frost', .22]], frostneck: [['frost', .25]], icegator: [['iceshard', .28]],
  frosthorn: [['iceshard', .35]], snowtiger: [['iceshard', .3], ['frost', .3]], steamback: [['warmstone', .5]], aurorabird: [['aurorashard', .7]]},
 // 지역에서 캐는 재료 [재료, 빛깔]
 nodes: {snow: ['snowbloom', '#ffffff'], pine: ['snowbloom', '#ffffff'], icelake: ['frost', '#bfe8ff'], steam: ['warmstone', '#ffb06a'], glacier: ['iceshard', '#8fd0ff'], aurora: ['aurorashard', '#b6a0ff']},
 // 부탁마다 모으는 재료 (자동 퀘스트가 읽는다)
 sqMat: {n_snow: 'snowbloom', n_glacier: 'iceshard', n_steam: 'warmstone', n_aurora: 'aurorashard'},
 // 필드 보스가 서 있는 지역
 fboss: ['snow', 'pine', 'icelake', 'steam', 'glacier', 'aurora'],
 // 새 석상으로 가는 곳: n 이름, d 설명
 fly: {start: {n: '돌바람 마을', d: '나루의 고향. 촌장, 병원, 상점, 은행이 있다'}, port: {n: '해안 마을', d: '동쪽 바닷가 마을'}, morak: {n: '모락 마을', d: '하얀숨 대륙의 온천 마을 (둘레 권장 Lv10 이상)'}},
 // 특수템(시험용): 게임을 열 때 없으면 가방에 넣어 준다. 그만 주려면 give 를 false 로 (이미 받은 것은 남는다)
 special: {give: true, acc: ['calm'], item: ['windhorn']},
 // 온천욕(4장에서 온천을 되살린 뒤 하루 한 번): 전투 bath 번 동안 경험치가 오른다 (움집의 국과 같은 효과)
 bath: 20,
 // 모락 마을의 집 (자리는 world2.js 의 bld). room 은 방의 종류, who 는 안에 있는 사람
 bld: {chief: {n: '족장의 큰 집', room: 'chief2'}, hospital: {n: '모락 약방', room: 'hospital', who: '약방지기 하늘'}, store: {n: '모락 상점', room: 'store', who: '점원 방울', shop: 'morak'}, hut1: {n: '모락 은행', room: 'bank', who: '은행지기 차돌'}, hut2: {n: '모락 여관', room: 'inn2', who: '여관 주인 솜이'}}
};

/* ---------- 아래는 앞선 자료 표에 새 줄을 더하는 부분 ---------- */
(() => {
 const A = window.V34, B = window.V35, W2 = window.WORLD2; if (!A || !B || !W2) return;
 // 재료: p 는 팔 때 값
 Object.assign(A.mat, {snowbloom: {n: '눈꽃', p: 26}, iceshard: {n: '빙하 조각', p: 42}, warmstone: {n: '온기돌', p: 46}, aurorashard: {n: '오로라 조각', p: 80}});
 // 장비: v 공격·방어, lv 착용 레벨, g 등급, p 값(스톤. 없으면 제작이나 보상으로만)
 Object.assign(A.wep, {frostblade: {n: '서리칼', v: 25, lv: 14, g: 2, p: 1300}, icicle: {n: '고드름 창', v: 37, lv: 23, g: 3, p: 3200}, glacieraxe: {n: '빙하 도끼', v: 57, lv: 32, g: 4}, auroraspear: {n: '오로라 창', v: 68, lv: 40, g: 4}});
 Object.assign(A.arm, {snowcoat: {n: '눈토끼 털옷', v: 21, lv: 14, g: 2, p: 1200}, icemail: {n: '고드름 갑옷', v: 32, lv: 23, g: 3, p: 3000}, glacierplate: {n: '빙하 갑주', v: 49, lv: 32, g: 4}, auroramail: {n: '오로라 갑주', v: 59, lv: 40, g: 4}});
 Object.assign(A.acc, {warmcharm: {n: '온기 목걸이', d: '체력 +60 · 방어력 +3', h: 60, d2: 3, g: 2, lv: 12, p: 1300}, steamshell: {n: '김등 부적', d: '체력 +80 · 공격력 +8', h: 80, a: 8, g: 3, lv: 18}, snowflake: {n: '눈결정 귀걸이', d: '순발력 +11', s: 11, g: 3, lv: 22, p: 2600},
  glacierring: {n: '빙하 고리', d: '방어력 +18 · 체력 +60', d2: 18, h: 60, g: 4, lv: 28}, aurorafeather: {n: '오로라 깃', d: '공격력 +22 · 순발력 +9', a: 22, s: 9, g: 4, lv: 32}});
 // 도구: 온천 달걀은 상태 이상을 풀고 체력 150 을 채운다
 Object.assign(A.item, {hotegg: {n: '온천 달걀', d: '독·수면·기절·약화를 풀고 체력 150 회복', p: 90, cure: 150, pic: 'big'}});
 // 특수템: calm 장착하면 짐승이 덤비지 않는다, fly 어디서든 마을로 간다, keep 써도 없어지지 않고 버릴 수 없다, nb 전투 중에는 쓸 수 없다
 A.acc.calm = {n: '고요의 목걸이', d: '장착하면 걸어 다녀도 짐승이 덤비지 않는다 (퀘스트 자동 진행과 보스는 그대로)', calm: 1, g: 5, lv: 1};
 A.item.windhorn = {n: '바람 뿔피리', d: '어디서든 불면 하얀 바람이 고른 마을로 데려다준다. 써도 없어지지 않는다', fly: 1, keep: 1, nb: 1, p: 0, pic: 'feather'};
 A.craft.push({out: ['item', 'hotegg'], need: {warmstone: 1, snowbloom: 1}, sh: 20, lv: 10}, {out: ['acc', 'warmcharm'], need: {snowbloom: 6, hide: 5}, sh: 150, lv: 12}, {out: ['wep', 'icicle'], need: {frost: 6, iceshard: 4, bone: 6}, sh: 700, lv: 23},
  {out: ['arm', 'icemail'], need: {frost: 6, iceshard: 4, scale: 6}, sh: 700, lv: 23}, {out: ['wep', 'glacieraxe'], need: {iceshard: 10, windstone: 6, ore: 8}, sh: 2600, lv: 32}, {out: ['arm', 'glacierplate'], need: {iceshard: 10, warmstone: 6, hide: 10}, sh: 2600, lv: 32},
  {out: ['wep', 'auroraspear'], need: {aurorashard: 10, iceshard: 8, core: 1}, sh: 6000, lv: 40}, {out: ['arm', 'auroramail'], need: {aurorashard: 10, warmstone: 8, core: 1}, sh: 6000, lv: 40});
 // 상점
 A.shop.morak = {n: '상인 곱슬', hi: '눈길 뚫고 잘 왔어! 따뜻한 물건이 많아.', item: ['herb', 'big', 'tonic', 'hotegg', 'antidote', 'feather', 'elixir', 'meat', 'honey', 'lure'], wep: ['frostblade', 'icicle'], arm: ['snowcoat', 'icemail'], acc: ['warmcharm', 'snowflake']};
 A.shop.glacier = {n: '탐험가 고드름', hi: '빙하 앞까지 온 손님이라니! 넉넉히 챙겨 가.', item: ['big', 'hotegg', 'elixir', 'feather', 'antidote', 'honey'], wep: ['icicle'], arm: ['icemail'], acc: ['snowflake']};
 B.bookShop.morak = ['bk_mend', 'bk_wall', 'bk_sleep']; B.bookShop.glacier = ['bk_drain', 'bk_brk', 'bk_stun'];
 // 짐승이 가끔 떨어뜨리는 장비 [종류, 키, 전투마다 확률]
 Object.assign(A.drop, {snow: [['arm', 'snowcoat', .02]], pine: [['wep', 'frostblade', .02]], icelake: [['acc', 'warmcharm', .02]], steam: [['acc', 'embercharm', .02]], glacier: [['wep', 'icicle', .015], ['arm', 'icemail', .015]], icecave: [['acc', 'snowflake', .015], ['wep', 'glacieraxe', .005]], aurora: [['arm', 'glacierplate', .005], ['acc', 'glacierring', .006]]});
 // 희귀도, 넷째 기술, 진화
 Object.assign(A.rarity, {snowtiger: 4, steamback: 4, aurorabird: 5, frosthorn: 4});
 Object.assign(A.skill4, {snowbull: ['눈이불 덮기', 'wall'], frostleaf: ['졸린 눈송이', 'sleep'], snowcrest: ['눈보라 몰이', 'weak'], snowbird: ['깃털 고드름', 'brk'], frostmane: ['얼음 불꽃', 'storm'], frostneck: ['맑은 얼음 장막', 'wall'], icegator: ['얼음 물어뜯기', 'mega'],
  frosthorn: ['빙벽 세우기', 'wall'], snowtiger: ['눈사태', 'storm'], steamback: ['펄펄 끓는 김', 'poison'], aurorabird: ['오로라의 노래', 'up']});
 A.evo.push({from: 'snowbull', to: 'frosthorn', lv: 22, bond: 40, item: {e_water: 2, iceshard: 3}}, {from: 'frostleaf', to: 'snowcrest', lv: 16, bond: 25, item: {e_wind: 1, snowbloom: 5}}, {from: 'brook', to: 'snowtiger', lv: 24, bond: 40, item: {e_wind: 2, iceshard: 4}}, {from: 'snowbird', to: 'aurorabird', lv: 38, bond: 80, item: {aurorashard: 8, core: 1}});
 A.dexReward.push([64, {sh: 12000, mat: [['core', 3], ['aurorashard', 5]]}]);
 A.exploreReward.push([48, {sh: 4000, mat: [['core', 1], ['aurorashard', 3]]}], [58, {sh: 6000, mat: [['core', 2]]}]);
 // 장비 세트, 업적, 칭호, 이벤트 도전
 B.sets.push({k: 'hare', n: '눈토끼', wep: 'frostblade', arm: 'snowcoat', acc: 'warmcharm', two: {h: 20}, three: {h: 50, s: 4}}, {k: 'icicle', n: '고드름 사냥꾼', wep: 'icicle', arm: 'icemail', acc: 'snowflake', two: {s: 5}, three: {s: 10, a: 12, h: 40}},
  {k: 'berg', n: '빙하의 주인', wep: 'glacieraxe', arm: 'glacierplate', acc: 'glacierring', two: {d: 12}, three: {d: 22, a: 18, h: 90}}, {k: 'light', n: '오로라의 벗', wep: 'auroraspear', arm: 'auroramail', acc: 'aurorafeather', two: {a: 14, s: 5}, three: {a: 28, s: 12, d: 14, h: 100}});
 Object.assign(B.ach, {n4: {sh: 4000, mat: [['aurorashard', 5], ['core', 1]]}, fb2: {sh: 3000, egg: [2]}, c2a: {sh: 2000, item: [['elixir', 3]], mat: [['iceshard', 5]]}, dx2: {sh: 2500, egg: [2]}});
 Object.assign(B.title, {n4: {h: 25, a: 3, d: 3}, fb2: {a: 3, s: 2}, c2a: {h: 15}, dx2: {s: 3, h: 10}});
 B.stages.push({k: 'snow', n: '눈보라 속의 그림자', d: '눈보라를 틈타 모락 마을로 내려온 짐승 떼를 막아 내자', lv: 24, rec: 'Lv23~27', hp: 4.2, boss: '눈보라의 블리자드팽',
  waves: [['snowcrest', 'frostleaf'], ['frosthorn', 'snowbird'], ['snowtiger']], rw: {sh: 1600, pet: [['snowtiger', 24]]}, again: {sh: 320}});
 Object.assign(B.bossPet, {steam: ['steamback', 20], ice: ['frosthorn', 28]});
 // 펫 소개(도감)와 애칭
 const I = {snowbull: ['뭉치', '눈밭을 구르며 노는 순한 털북숭이'], frostleaf: ['폴짝', '서리 앉은 큰 귀로 눈 밟는 소리를 듣는다'], snowcrest: ['', '눈빛 볏을 세우고 얼음 위를 미끄러지듯 달린다'], snowbird: ['', '날개를 털면 고운 눈가루가 날린다'], frostmane: ['', '차가운 불꽃 갈기를 지녔다. 만지면 시리다'],
  frostneck: ['', '꼬리 끝의 얼음 잎으로 맑은 소리를 낸다'], icegator: ['', '언 호수 아래에서 숨구멍을 지킨다'], frosthorn: ['', '빙하를 들이받아 길을 낸다'], snowtiger: ['', '눈보라가 치는 밤에만 모습을 보인다'], steamback: ['', '등에서 온천물이 솟는 느긋한 거북'], aurorabird: ['', '하늘에 빛의 커튼을 치는 새']};
 for (const k in I) B.petInfo[k] = {...(I[k][0] ? {nk: I[k][0]} : {}), d: I[k][1]};
})();
