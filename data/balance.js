// 돌바람 부족 밸런스 표 (2026-12-24). 숫자만 여기서 고친다. 게임 코드(index.html)와 그림은 건드리지 않는다.
// 이 파일은 data/species.js 와 게임 안 기본 13종의 "숫자"만 덮어쓴다. 펫 ID, 이름, 속성, 기술, 그림, 탑승 자리는 바꾸지 않는다.
// 이 파일이 없거나 어떤 종이 여기에 없으면 species.js (기본 13종은 게임 안의 값) 그대로 돈다. 새 펫은 species.js 에만 더해도 나온다.
// 이미 가진 펫의 능력치는 저장에 적혀 있어 바뀌지 않는다. 바뀌는 것은 앞으로 만나는 짐승과 앞으로의 레벨업이다.
//
// species  종마다 고칠 값만 적는다 (적지 않은 값은 그대로)
//   stats   [HP, 공격, 방어, 순발]  Lv1 기준 능력치 (개체마다 ±12%)
//   growth  [HP, 공격, 방어, 순발]  성장률 배수 (1 = 기본 속도)
//   capture 길들이기 기본 확률 0~1,  reward [경험치, 스톤(돈)]  Lv1 기준 (레벨마다 경험치 +35%, 스톤 +30%)
//   등급 기준 (힘 = HP×0.35 + 공격 + 방어×0.9 + 순발×0.6):
//     1 흔함 23~27 / 2 보통 29~33 / 3 좋음 33~37 / 4 귀함 35~39 / 5 아주 귀함 40~44.  성장률 합: 4.06 / 4.06 / 4.08 / 4.12 / 4.2 안팎
// zones    지역마다 적정 레벨과 출현표
//   level [낮은, 높은] 야생 레벨,  count [적게, 많게] 한 번에 나오는 수,  young 어린(Lv1) 짐승이 섞이는 비율
//   tough {hp, atk 야생에 곱하는 값, up 나루가 이 레벨을 넘으면 야생 레벨도 따라 오르기 시작, max 따라 오르는 한도}
//   wild  {펫 ID: 빈도}. 적힌 종은 이 빈도로 나오고 0 이면 안 나온다. 적히지 않은 종은 species.js 의 wild 그대로
//   (개발자 메뉴의 "지역별 출현 설정"에서 바꾼 값이 있으면 그 브라우저에서는 그 값이 먼저다)
window.BALANCE={v:1,
species:{
 // ----- 기본 13종: 능력치는 그대로, 성장률에 성격만 준다 -----
 ppul:{growth:[1.05,1,1.05,.96]}, leaf:{growth:[.96,1,.98,1.12]}, pond:{growth:[1.02,1,1.02,1.02]},
 vine:{growth:[1.02,1.02,1,1.02]}, swamp:{growth:[1.08,1,1.04,.94]}, ember:{growth:[.96,1.1,.94,1.06]},
 sand:{growth:[1.04,1,1.06,.98]}, brook:{growth:[1.02,1.02,1,1.04]}, coal:{growth:[.94,1.08,.94,1.12]},
 fang:{growth:[.98,1.08,.96,1.1]}, dusk:{growth:[.96,1.1,.96,1.1]}, rock:{growth:[1.1,.98,1.12,.92]},
 // ----- 사자 4, 공룡 4, 볏이 5, 뿔 4: 설계된 값 그대로 (손대지 않음) -----
 // ----- 콩 3종 (등급 1): 같은 수치였던 셋을 땅·바람·물 성격으로 나눔 -----
 apricot_pig:{stats:[22,9,7,7],growth:[1.04,1,1.06,.96],capture:.46,reward:[11,8]},
 spotted_pig:{stats:[20,9,5,11],growth:[.96,1.02,.96,1.12],capture:.46,reward:[13,9]},
 silver_pig:{stats:[21,10,6,8],growth:[1.02,1.04,1,1],capture:.46,reward:[12,8]},
 // ----- 멧돼지류 4종 (등급 2~3) -----
 brownboar:{stats:[26,11,7,8],growth:[1.06,1,1.04,.96],capture:.38,reward:[14,10]},
 goldboar:{stats:[27,12,8,8],growth:[1,1.06,1,1.02],capture:.35,reward:[17,12]},
 greenboar:{stats:[29,12,9,7],growth:[1.06,1,1.06,.96],capture:.35,reward:[17,12]},
 horned_boar:{stats:[29,13,8,7],growth:[1.02,1.08,1.02,.96],capture:.33,reward:[19,14]},
 // ----- 노을날개 (등급 4, 가장 빠름), 털보설산 (등급 5, 묵직함) -----
 wyvern:{stats:[30,13,7,14],growth:[.98,1.06,.96,1.12],capture:.24,reward:[23,17]},
 mammoth:{stats:[40,15,11,5],growth:[1.1,1.06,1.06,.98],capture:.18,reward:[27,20]},
 // ----- 솔룡 5종 (등급 3): 같은 성장률이던 다섯을 성격별로 -----
 cerulean_frill:{stats:[30,12,7,10],growth:[1,1.03,.98,1.08],capture:.32,reward:[17,12]},
 cinder_frill:{stats:[33,13,9,7],growth:[1.04,1.06,1.02,.97],capture:.28,reward:[20,15]},
 gold_frill:{stats:[28,11,6,13],growth:[.96,1.04,.95,1.14],capture:.34,reward:[19,14]},
 ruby_frill:{stats:[32,15,7,8],growth:[.98,1.12,.96,1.03],capture:.27,reward:[21,15]},
 fern_frill:{stats:[36,10,11,6],growth:[1.08,.96,1.1,.95],capture:.34,reward:[18,13]},
 // ----- 벼랑룡 4종 (등급 5): 은갑벼랑룡이 혼자 너무 세던 것을 맞춤 -----
 ruby_cragdragon:{stats:[40,16,10,6],growth:[1.06,1.1,1.04,1],capture:.18,reward:[28,21]},
 jade_cragdragon:{stats:[44,12,13,5],growth:[1.1,1,1.1,1],capture:.2,reward:[27,20]},
 silver_cragdragon:{stats:[44,13,14,5],growth:[1.08,1.02,1.1,1],capture:.14,reward:[30,23]},
 river_cragdragon:{stats:[39,14,9,10],growth:[1.04,1.04,1.02,1.1],capture:.2,reward:[26,19]}
},
zones:{
 // 마을 둘레에서 멀어질수록 레벨이 오른다. 이름 옆은 적정 레벨
 grass:{level:[1,3],count:[1,3],young:.35,tough:{hp:.9,atk:.9,up:5,max:2}, // 바람풀 초원 Lv1~5
  wild:{ppul:5,leaf:5,pond:3,leafcrest:3,suncrest:2,apricot_pig:2,brownboar:1,sand:1,lion_tawny:1,dino_yellow:1,ttungtti:1}},
 lake:{level:[3,5],count:[1,3],young:.3,tough:{hp:1,atk:1,up:7,max:2}, // 물빛 호숫가 Lv3~7
  wild:{pond:5,leaf:3,silver_pig:3,swamp:2,ppul:2,brook:2,cerulean_frill:1,jadehorn:1,tidehorn:1,tongtong:1}},
 south:{level:[4,7],count:[1,3],young:.25,tough:{hp:1.04,atk:1,up:9,max:3}, // 남쪽 곶 Lv4~10
  wild:{ppul:4,sand:3,leaf:3,vine:2,brownboar:2,suncrest:2,fang:1,dino_yellow:1,lion_tawny:1,ppangppang:1}},
 jungle:{level:[4,6],count:[1,3],young:.25,tough:{hp:1.06,atk:1.02,up:9,max:3}, // 안개 밀림 Lv4~9
  wild:{vine:4,swamp:4,wavecrest:3,dino_blue:2,ember:2,greenboar:2,fang:1,brook:1,lion_green:1,fern_frill:1,mallang:1}},
 coast:{level:[6,9],count:[2,3],young:.2,tough:{hp:1.07,atk:1.02,up:11,max:3}, // 동쪽 해안 Lv6~12
  wild:{pond:4,brook:3,swamp:3,sand:2,spotted_pig:2,wavecrest:2,jadehorn:1,tidehorn:1,river_cragdragon:1,tosil:1}},
 volcano:{level:[8,11],count:[2,3],young:.2,tough:{hp:1.1,atk:1.03,up:13,max:3}, // 붉은 산 Lv8~14
  wild:{ember:4,coal:4,rock:3,flamecrest:2,dusk:1,emberhorn:1,wyvern:1,ruby_frill:1,ruby_cragdragon:1}},
 cave:{level:[10,13],count:[2,3],young:.18,tough:{hp:1.1,atk:1.03,up:15,max:3}, // 붉은 산 동굴 Lv10~16 (주인 타오름 Lv14)
  wild:{rock:4,coal:4,ember:3,dusk:2,dino_red:2,dino_brown:2,horned_boar:1,cinder_frill:1,lion_red:1,lion_gold:1}},
 dry:{level:[12,16],count:[2,3],young:.15,tough:{hp:1.12,atk:1.05,up:18,max:4}, // 마른 들 Lv12~20
  wild:{sand:4,ashcrest:3,fang:2,coal:2,rock:2,goldboar:2,gold_frill:1,dusk:1,lion_tawny:1}},
 sandcave:{level:[15,19],count:[2,4],young:.15,tough:{hp:1.15,atk:1.06,up:21,max:4}, // 모래굴 Lv15~23
  wild:{rock:4,sand:3,coal:3,dusk:2,dino_brown:2,horned_boar:2,goldboar:1,cinder_frill:1,gold_frill:1}},
 highland:{level:[18,23],count:[2,4],young:.12,tough:{hp:1.18,atk:1.08,up:25,max:5}, // 북쪽 고원 Lv18~28
  wild:{fang:3,dusk:3,rock:3,brook:2,silverhorn:2,mammoth:2,jade_cragdragon:1,lion_green:1}},
 windcave:{level:[22,27],count:[2,4],young:.12,tough:{hp:1.2,atk:1.1,up:29,max:6}, // 바람굴 Lv22~33
  wild:{rock:4,dusk:3,fang:2,coal:2,silver_cragdragon:1,silverhorn:1,mammoth:1,jade_cragdragon:1,wyvern:1,lion_gold:1}},
 // ----- 하얀숨 대륙 (v3.6). 새 석상으로 언제든 갈 수 있어서, 나루가 많이 자랐으면 야생 레벨도 더 멀리(max) 따라 오른다. 이 표의 까닭: 다 키운 뒤에도 갈 만한 곳이 되도록 -----
 snow:{level:[10,13],count:[1,3],young:.15,tough:{hp:1.06,atk:1.02,up:14,max:14}, // 눈꽃 벌판 Lv10~27
  wild:{snowbull:5,frostleaf:5,snowcrest:3,snowbird:1,frostmane:1}},
 pine:{level:[13,16],count:[1,3],young:.15,tough:{hp:1.08,atk:1.03,up:17,max:14}, // 솔눈 숲 Lv13~30
  wild:{frostleaf:3,snowbird:4,frostmane:3,snowbull:2,frostneck:2,fang:1}},
 icelake:{level:[16,19],count:[2,3],young:.12,tough:{hp:1.1,atk:1.04,up:20,max:15}, // 거울 호수 Lv16~34
  wild:{icegator:4,frostneck:3,snowcrest:3,pond:2,tidehorn:1,brook:1}},
 steam:{level:[18,21],count:[2,3],young:.12,tough:{hp:1.12,atk:1.05,up:22,max:15}, // 김나는 골짜기 Lv18~36
  wild:{ember:4,vine:3,swamp:2,flamecrest:2,steamback:1,emberhorn:1}},
 glacier:{level:[22,26],count:[2,4],young:.1,tough:{hp:1.16,atk:1.07,up:27,max:15}, // 푸른 빙하 Lv22~41
  wild:{frostmane:3,icegator:3,snowbird:3,frosthorn:2,mammoth:2,snowtiger:1,silverhorn:1}},
 icecave:{level:[24,28],count:[2,4],young:.1,tough:{hp:1.18,atk:1.08,up:29,max:15}, // 얼음 굴 Lv24~43
  wild:{icegator:3,frostneck:3,frosthorn:2,rock:2,snowtiger:1,silver_cragdragon:1}},
 aurora:{level:[28,33],count:[2,4],young:.08,tough:{hp:1.2,atk:1.1,up:34,max:14}, // 오로라 언덕 Lv28~47
  wild:{snowcrest:3,snowbird:3,frosthorn:3,snowtiger:3,frostneck:2,lion_gold:1}},
 // ----- 태고의 섬 (v3.7). 다 키운 뒤에 가는 곳. 선착장(isle)은 싸움이 없다. 밤에는 v37_data.js 의 night 표가 더해진다 -----
 primal:{level:[36,41],count:[2,4],young:0,tough:{hp:1.26,atk:1.1,up:43,max:8}, // 태고의 밀림 Lv36~49
  wild:{fossilcrest:5,amberneck:4,dino_yellow:2,boltfang:1}},
 starfall:{level:[42,48],count:[2,4],young:0,tough:{hp:1.3,atk:1.12,up:50,max:7}, // 별똥별 분지 Lv42~55
  wild:{magmahorn:4,boltfang:3,fossilcrest:2,amberneck:2,primelion:1}},
 abyss:{level:[47,53],count:[2,4],young:0,tough:{hp:1.34,atk:1.14,up:55,max:5}, // 땅속 깊은 굴 Lv47~58
  wild:{magmahorn:4,amberneck:3,boltfang:2,primelion:1}}
}};
