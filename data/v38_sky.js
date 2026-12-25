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

 // ----- 재료, 장비, 제작 -----
 Object.assign(A.mat,{cloudwool:{n:'구름솜',p:130},bloomdew:{n:'꽃이슬',p:150},sungem:{n:'햇살 수정',p:260}});
 Object.assign(A.wep,{skyspear:{n:'하늘창',v:106,lv:58,g:4},sunblade:{n:'해돋이 칼',v:168,lv:86,g:4}});Object.assign(A.arm,{skymail:{n:'하늘 갑옷',v:93,lv:58,g:4},sunmail:{n:'해돋이 갑옷',v:146,lv:86,g:4}});
 const ac=(n,a,s,d2,h,lv)=>({n,d:`공격력 +${a} · 순발력 +${s} · 방어력 +${d2} · 체력 +${h}`,need:1,a,s,d2,h,g:4,lv});Object.assign(A.acc,{skyfeather:ac('하늘 깃 장식',42,18,13,150,58),suncrown:ac('해돋이 팔찌',68,26,24,260,86)});
 B.sets.push({k:'sky',n:'구름 위의 사냥꾼',wep:'skyspear',arm:'skymail',acc:'skyfeather',two:{a:14,s:6},three:{a:32,s:14,h:120}},{k:'sunrise',n:'해돋이의 주인',wep:'sunblade',arm:'sunmail',acc:'suncrown',two:{a:26,d:12},three:{a:58,d:28,h:220,s:10}});
 for(const[t,k]of[['wep','skyspear'],['arm','skymail'],['acc','skyfeather']])A.craft.push({out:[t,k],need:{cloudwool:8,bloomdew:6,starstone:3},sh:12000});for(const[t,k]of[['wep','sunblade'],['arm','sunmail'],['acc','suncrown']])A.craft.push({out:[t,k],need:{sungem:12,bloomdew:8,core:4},sh:40000});
 Object.assign(C.nodes,{goldfield:['cloudwool','#fff4ff'],bloomwood:['bloomdew','#ffb0d8'],mirrorlake:['sungem','#ffe27a'],skytemple:['sungem','#ffe27a']});
 Object.assign(C.drops,{cloudsheep:[['cloudwool',.22]],cloudcrest:[['cloudwool',.16]],bloomhare:[['bloomdew',.2]],pearlneck:[['bloomdew',.18]],skyfang:[['sungem',.12],['cloudwool',.1]],goldhorn:[['sungem',.12]],dawnwing:[['sungem',.35],['bloomdew',.3]],sunmane:[['sungem',.6],['core',.12]]});
 // ----- 하늘 신전: 굴과 같은 틀(V38.caves)의 일곱 층 -----
 const K=W.caves;Object.assign(K.theme,{marble:{tx:['skymarble','skystone','skypath','skylake'],gr:'#e6e2ea',gr2:'#cfcde0',pc:'#f6f2e8',vig:'60,70,130',water:3,bgm:'skytemple',dk:['o_sky_pillar','o_crystal_sky','o_sky_pillar','o_boulder_sky']},cloudhall:{tx:['skystone','skybloom','skymarble','skylake'],gr:'#dcdcec',gr2:'#b9d8ae',pc:'#f3efe6',vig:'70,60,140',water:5,bgm:'skytemple',dk:['o_crystal_sky','o_bush_bloom','o_sky_pillar','o_bush_bloom']},sunhall:{tx:['skymarble','skygold','skypath','skylake'],gr:'#f0e4c0',gr2:'#e6b84e',pc:'#fff6dc',vig:'120,70,20',water:1,bgm:'skytemple',dk:['o_sky_pillar','o_bush_gold','o_crystal_sky','o_sky_pillar']}});
 K.list.skyhall={up:1,seed:7600,at:[19,7],boss:'sunmane',ms:2.4,lh:150,bn:'신전의 주인',bp:{sk:[{kind:'atk',w:3},{n:'햇살 쏟아 내리기',kind:'all',m:.9,w:2},{n:'타오르는 발톱',kind:'one',m:1.7,w:2},{n:'해돋이',kind:'all',m:1.8,charge:'갈기가 태양처럼 달아오른다…',w:1}],phase:[{hp:.4,msg:'신전의 주인이 황금빛으로 타오른다!',fx:'up',t:5}]},first:{sh:50000,egg:[3,3],mat:[['sungem',12],['core',4],['hmark',80]]},ore:[['sungem','#ffe27a'],['bloomdew','#ffb0d8'],['core','#ffb0ff']],f:[
  {k:'n',lv:[78,82],th:'marble',t:[['goldhorn',4],['skyfang',3],['cloudcrest',3]],chest:[{sh:7000,mat:[['cloudwool',6]]},{sh:3500,item:[['elixir',4]]}]},
  {k:'h',lv:[80,86],th:'marble',t:[['goldhorn',4],['pearlneck',4],['skyfang',2]],boss:'goldhorn',chest:[{sh:8000,mat:[['hmark',40]]},{sh:4000,egg:[2]}]},
  {k:'n',lv:[84,89],th:'cloudhall',t:[['bloomhare',4],['pearlneck',3],['dawnwing',2]],chest:[{sh:9000,mat:[['bloomdew',8]]},{sh:4500,item:[['feather',5]]}]},
  {k:'r',th:'cloudhall',chest:[{sh:9000,item:[['elixir',6]]}]},
  {k:'h',lv:[88,95],th:'cloudhall',t:[['skyfang',4],['bloomhare',4],['dawnwing',2]],boss:'dawnwing',chest:[{sh:10000,mat:[['hmark',60]]},{sh:5000,egg:[3]}]},
  {k:'b',lv:[94,100],th:'sunhall',t:[['skyfang',3],['goldhorn',3],['dawnwing',2],['sunmane',1]],chest:[{sh:13000,mat:[['sungem',8]]},{sh:6500,egg:[3]}]}]};
 // ----- 5장의 우두머리 셋 -----
 W.sky={kill:12,dew:8,fboss:['goldfield','bloomwood','mirrorlake','skytemple'],
  boss:{s_gold:{n:'들판의 왕',sp:'goldhorn',lv:60,up:20,rec:'Lv58~62',where:'황금 들판 끝 바람 언덕',t:{hp:3.4,atk:.92},bz:2.2,intro:'황금 물결을 가르며 들판의 왕이 땅을 울린다!',hint:'느리지만 단단하다. 뿔을 낮춘 다음 차례에 큰 돌진이 온다. 그 차례에는 방어하자.',
    bp:{sk:[{kind:'atk',w:2},{n:'황금 먼지',kind:'all',m:.85,fx:'weak',w:2},{n:'뿔 돌진',kind:'one',m:2.3,charge:'뿔을 낮추고 땅을 긁는다…',w:2},{n:'햇살 갑옷',kind:'buff',fx:'wall',w:1}],phase:[{hp:.45,msg:'들판의 왕이 콧김을 뿜으며 날뛴다!',fx:'up',t:5}]},first:{sh:12000,mat:[['cloudwool',8],['core',2]],egg:[2]},again:[.35,{sh:2400,mat:[['cloudwool',4]]}]},
   s_bloom:{n:'꽃보라 여왕',sp:'dawnwing',lv:66,up:18,rec:'Lv64~68',where:'꽃비 숲 끝 벼랑',t:{hp:3.6,atk:.66},bz:2.1,intro:'꽃잎이 회오리치더니 꽃보라 여왕이 내려앉는다!',hint:'한 차례에 두 번 움직인다. 꽃향기로 재우고 상처를 스스로 다스린다. 한꺼번에 몰아붙이자.',
    bp:{acts:2,sk:[{kind:'atk',w:2},{n:'꽃보라',kind:'all',m:.8,w:2},{n:'졸음 꽃향기',kind:'one',m:.6,fx:'sleep',w:1},{n:'불꽃 날개',kind:'one',m:1.5,w:2}],phase:[{hp:.5,msg:'꽃보라 여왕이 꽃잎으로 상처를 감싼다!',heal:.12}]},first:{sh:15000,mat:[['bloomdew',8],['core',2]],egg:[2]},again:[.35,{sh:3000,mat:[['bloomdew',4]]}]},
   s_lake:{n:'거울못의 수호자',sp:'pearlneck',lv:72,up:16,rec:'Lv70~74',where:'거울 하늘못 북쪽 물가',t:{hp:3.8,atk:1},bz:2.3,intro:'잔잔하던 물이 솟구치며 거울못의 수호자가 고개를 든다!',hint:'물보라로 모두를 때리고 체력을 채운다. 숨을 들이쉰 다음 차례에 큰 물벼락이 온다.',
    bp:{sk:[{kind:'atk',w:2},{n:'물보라',kind:'all',m:.95,w:2},{n:'물벼락',kind:'all',m:1.8,charge:'하늘못의 물을 크게 들이마신다…',w:1},{n:'꼬리 휘두르기',kind:'one',m:1.6,fx:'brk',w:2}],every:{n:5,nm:'맑은 물 머금기',kind:'heal',m:.04},phase:[{hp:.4,msg:'수호자의 비늘이 무지갯빛으로 빛난다!',fx:'wall',t:5}]},first:{sh:18000,mat:[['sungem',8],['core',3]],egg:[3]},again:[.35,{sh:3600,mat:[['sungem',3]]}]}},
  end:{sh:80000,egg:[3,3],pet:[['sunmane',1,1]],mat:[['sungem',10]]}};
 Object.assign(B.title,{sky5:{h:140,a:16,d:14,s:8},fb4:{h:90,a:10,d:10},c4a:{s:8,h:80}});Object.assign(B.ach,{sky5:{sh:60000,egg:[3]},fb4:{sh:40000,egg:[3]},c4a:{sh:20000,mat:[['sungem',6]]}});
 Object.assign(V.music.slots.town,{d:'돌바람 마을, 모락 마을'});
})();
