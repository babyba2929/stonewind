/* 스톤으로 사는 상점 (2027-01-01, 사용자 결정). 메뉴의 「상점」. 파는 것과 값은 여기서만 고친다. 코드는 dev/src/patches/v38_store.js
   tabs 탭: k 키, n 이름, L 파는 것 [갈래, 키, 값, 한 줄]. 갈래는 item(소모품)이나 mat(재료). 값을 비우면 그 물건의 원래 값(ITEM 의 p)
   L 대신 ring:1 이면 data/v38_ring.js 에서 buy 가 적힌 반지가 저절로 나온다. 탭이나 물건을 더하려면 한 줄만 더 적는다
   n 여러 개 살 때 몇 개씩 */
window.SHOP40={n:[1,10],tabs:[
{k:'use',n:'소모품',L:[['item','herb'],['item','tonic'],['item','big'],['item','antidote'],['item','elixir']]},
{k:'mat',n:'재료',L:[['mat','ore',300,'장비를 강화하고 만들 때 쓴다'],['mat','e_earth',300,'땅의 펫을 진화시킬 때 쓴다'],['mat','e_water',300,'물의 펫을 진화시킬 때 쓴다'],['mat','e_fire',300,'불의 펫을 진화시킬 때 쓴다'],['mat','e_wind',300,'바람의 펫을 진화시킬 때 쓴다']]},
{k:'ring',n:'반지',ring:1}]};
