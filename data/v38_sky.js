// 돌바람 부족 v3.8 자료: 하늘마루(네 번째 땅)의 지역, 짐승, 재료, 장비, 상점 (2026-12-26). 지형은 data/world4.js, 코드는 game/src/patches/v38_sky.js.
(()=>{const A=window.V34,B=window.V35,C=window.V36,V=window.V37,W=window.V38;if(!window.WORLD4||!A||!B||!C||!V||!W)return;
 const E=(lv,t,n,rows)=>({t,lv,yg:.05,n:n||[2,4],rows:rows||['front','mixed','back']});
 Object.assign(C.zones,{
  skyhold:{n:'하늘마루',bgm:'skyhold',tx:['skymarble','skygold','skypath','skylake'],dk:['o_bush_gold','o_boulder_sky','o_tree_gold'],gr:'#e9d7a4',gr2:'#e6c26a',pc:'#f3efe6',enc:0,c4:1},
  goldfield:{n:'황금 들판',bgm:'goldfield',tx:['skygold','skygold2','skypath','skylake'],dk:['o_tree_amber','o_bush_gold','o_tree_gold','o_boulder_sky'],gr:'#e6b84e',gr2:'#c98f34',pc:'#e6dfcf',c4:1,enc:E([54,60],[['cloudsheep',5],['cloudcrest',4],['suncrest',2],['goldhorn',2],['lion_gold',1]])},
  bloomwood:{n:'꽃비 숲',bgm:'bloomwood',tx:['skybloom','skybloom2','skypath','skylake'],dk:['o_tree_blossom','o_tree_violet','o_bush_bloom','o_tree_bloom'],gr:'#a9cfa0',gr2:'#b58ccc',pc:'#e6dfcf',c4:1,enc:E([60,66],[['bloomhare',5],['cloudsheep',3],['leafcrest',2],['skyfang',2],['dawnwing',1]])},
  mirrorlake:{n:'거울 하늘못',bgm:'bloomwood',tx:['skystone','skybloom','skymarble','skylake'],dk:['o_boulder_sky','o_crystal_sky','o_bush_bloom'],gr:'#dcdcec',gr2:'#b9d8ae',pc:'#f3efe6',c4:1,enc:E([66,72],[['pearlneck',4],['cloudcrest',3],['icegator',2],['skyfang',2],['bloomhare',2]])},
  skytemple:{n:'신전 언덕',bgm:'skytemple',tx:['skystone','skymarble','skymarble','skylake'],dk:['o_crag_sky','o_boulder_sky','o_crystal_sky'],gr:'#dcdcec',gr2:'#c9c9e0',pc:'#f3efe6',c4:1,enc:E([72,80],[['goldhorn',4],['skyfang',3],['pearlneck',3],['dawnwing',2],['sunmane',1]])}});
 Object.assign(C.fly,{skyhold:{n:'하늘마루',d:'구름 위의 흰 도시. 도시 안은 안전하다 (둘레 권장 Lv54 이상)'}});
 Object.assign(V.night,{goldfield:[['moonear',3],['starhorn',1]],bloomwood:[['moonear',3],['glowtail',2],['moonmane',1]],mirrorlake:[['glowtail',3],['starhorn',2]],skytemple:[['starhorn',3],['moonmane',1]]});
 Object.assign(A.rarity,{cloudsheep:2,bloomhare:3,cloudcrest:3,pearlneck:4,skyfang:4,goldhorn:4,dawnwing:5,sunmane:5});
 A.shop.skyhold={n:'하늘 상인 노을',hi:'구름 위까지 물건 나르느라 힘들었어. 그래도 있을 건 다 있지!',item:['big','elixir','feather','antidote','honey','lure','hotegg']};
})();
