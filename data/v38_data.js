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
  {at:50,n:'새내기 사냥꾼',d:'초급 탑승서의 조건',rw:{sh:200,item:[['big',2]]}},
  {at:300,n:'믿음직한 사냥꾼',d:'스톤 선물',rw:{sh:600,item:[['honey',2]],egg:[1]}},
  {at:1000,n:'부족의 용사',d:'스톤 선물',rw:{sh:2000,egg:[2]}},
  {at:2500,n:'부족의 영웅',d:'중급 탑승서의 조건 · 상점 10% 싸게',rw:{sh:6000,egg:[2,2]}},
  {at:5000,n:'돌바람의 전설',d:'고급 탑승서의 조건',rw:{sh:15000,egg:[3]}}]},
 /* 펫 탑승서. n 이름, d 탈 수 있는 무리, pets 탈 수 있는 펫 (여기 적힌 것만 탈 수 있다. 펫은 주지 않는다. 직접 포획한다)
    need 조건: lv 레벨, q 이야기 단계(3 밀림 퀘스트를 마침), rank 부족 명성 등급, tok 물리친 사신수 수, rb 환생 횟수, duel 결투장에서 올라 본 순위
    old 12월 26일 밤 전의 등급표. 그때 받은 탑승서로 타던 펫(타이거, 러너, 와이번)은 계속 탈 수 있다 (S.fl.rl.old) */
 ride:{tiers:[
  {n:'초급 탑승서',d:'레오, 라키오',need:{lv:10,q:3,rank:1},pets:['lion_green','lion_tawny','lion_red','lion_gold','dino_blue','dino_yellow','dino_brown','dino_red']},
  {n:'중급 탑승서',d:'혼, 라노, 맘모스',need:{lv:60,rank:4,tok:4},pets:['tidehorn','jadehorn','emberhorn','silverhorn','river_cragdragon','jade_cragdragon','ruby_cragdragon','silver_cragdragon','mammoth_green','mammoth','mammoth_red','mammoth_gold']},
  {n:'고급 탑승서',d:'사신수',need:{lv:120,rank:5,rb:3,duel:1},pets:['hyeonmu','baekho','jujak','cheongryong']}],
  old:{sand:2,brook:2,flamecrest:2,wavecrest:2,wyvern:3}},
 /* ===== 펫 서열 (2026-12-26 정함. 새 펫을 만들 때도 지킨다) =====
    1 사신수 넷: 환생한 뒤에만 포획할 수 있고 언제나 가장 세다. 새로 만드는 펫은 사신수보다 세거나 비슷하게 생기면 안 된다
    2 라노: 골라노가 가장 세고 가장 구하기 어렵다. 그다음 모가라노, 그다음 오가라노와 올라노
    3 랩터 다섯. 그 아래가 나머지 모든 펫 (tests/v38/s118_tier.js 가 순서를 확인한다)
    pow 데리고 있는 펫의 능력치에 곱하는 값 (야생과 보스는 그대로), cap 포획 기본 확률, seal 환생해야 포획할 수 있는 펫, noegg 알과 장터와 선물에서 나오지 않는 펫 */
 /* 레벨 1에서 얻는 펫의 등급 비율 (%) */
 gr1:{S:4,A:16,B:40,C:28,D:12}, // 12-30 사용자. 화면에는 확률을 보이지 않는다
 /* 전투 차례: 클수록 순발력 차이가 크게 듣는다. 3 이면 100 대 90 은 58%, 100 대 50 은 89% 로 먼저 움직인다 */
 spdK:3,
 /* 파티 다굴. hp 짐승의 체력: 그 레벨 보통 사냥꾼의 한 대를 1로 보고 [바탕, 파티원 한 사람마다 더하는 값]. 나는 보통 장비로 탔을 때 1.7, 좋은 장비 2, 최고 장비 2.5~3 쯤이다
    vary 짐승마다 체력이 다른 폭, weak 약한 놈이 섞이는 [비율, 체력 폭] (장비가 아주 좋으면 혼자 한 방), field 들판과 굴에서는 그 몇 배인지(사냥터와 명당은 1), atk 파티일 때 짐승의 공격력 배수 [바탕, 한 사람마다], all 모두 기본 공격을 하는 차례의 비율, full 그 가운데 모두가 한 적에게 몰리는 비율
    same 함께 칠지를 한 번에 정하는 비율, over 이만큼 넘치게 모이면 나머지는 다음 적으로, pow 다굴에서 공격력이 평균보다 높은 만큼 피해를 더 주는 정도(max 까지), much 모두 치면 이만큼 넘칠 때는 두 무리로 나눠 친다, hi 순발력이 비슷할 때 함께 칠 확률, slow 짐승보다 느려서 깎이는 몫의 바닥, r 과 far 파티일 때 순발력 차이를 봐주는 폭(혼자일 때는 30%와 60%), mix 사냥꾼 다섯마다의 싸움 방식, role 그 능력치 배수 */
 pgang:{hp:[2.4,1.05],vary:[.85,1.3],weak:[.25,.35,.48],field:.6,atk:[1.5,.25],all:.95,full:.92,much:3,same:.9,hi:.98,slow:.92,r:.4,far:.85,over:1.25,pow:.5,max:2,mix:['atk','mid','def','atk','mid'],
  role:{atk:{n:'공격형',atk:1.4,hp:.85,def:.85},mid:{n:'균형형',atk:1,hp:1,def:1},def:{n:'방어형',atk:.75,hp:1.35,def:1.25}}},
 /* 이벤트 「사냥꾼 파티와 겨루기」(v38_team.js): hp atk 상대 사냥꾼의 체력과 공격력 배수, php patk 그 펫의 배수. 배수는 [혼자일 때, 파티원 한 사람마다 더하는 값]. day 하루 첫 승리 보상(sh 는 내 레벨마다), again 다시 이겼을 때 */
 team:{hp:[1.3,.06],atk:[.95,-.04],php:[1.3,.06],patk:[.95,-.04],day:{sh:25,item:[['big',2],['tonic',1]]},again:{sh:6}},
 gang:{hi:.9,lo:.08,far:.6}, // 합동 공격 확률: 캐릭터와 펫의 순발력이 비슷하면(차이 30% 안) hi, 차이가 far(60%)를 넘으면 lo
 /* 전투 진형: sx 옆 사람과의 간격 [짐승 쪽, 우리 쪽], sy 줄이 기우는 정도, far 가운데에서 앞줄까지 [거리, 아래로 내려가는 비율], gap 앞줄과 뒷줄 사이(펫과 주인) [거리, 비율] */
 /* 중요한 싸움에 나까지 몇 명이 가나(v38_pm.js, 01-02 추가할 일 0-60). 안 적은 것은 다섯. 이야기의 보스는 그 자료의 pm. boss 는 처음 깨우는 타오름, lord 는 다시 깨어난 타오름 */
 pm:{boss:5,lord:5,sand:3,wind:3,hyeonmu:1,baekho:1,jujak:1,cheongryong:1,tower:1},
 /* 혼자 하게 되어 다시 맞춘 세기(s269_solo). 현무와 청룡만 조금 올렸다. 나머지는 전과 같다. tower 는 20층부터 지킴이에 곱하는 [체력, 공격력] */
 pmt:{hyeonmu:{hp:5.2,atk:1.25},cheongryong:{hp:4,atk:.57},tower:[1,1]},
 /* 전투 화면 비우기(v38_calm.js, 01-02): ms 위쪽 한 줄이 보이는 시간, lose 졌을 때의 글, late 내가 누운 뒤 몇 차례부터 서로 세지나, up 그 뒤 차례마다 얼마나, safe 지고 일어난 뒤 짐승을 만나지 않는 걸음 */
 calm:{ms:1200,lose:1700,late:6,up:.2,safe:20},
 form:{low:1,dn:40,sx:[76,76],sy:27,far:[118,.33],gap:[114,.36],tg:[118,.5],ts:[-34,0,34],tx:[97,86],
  big:{sx:[84,84],sy:18,far:[142,.27],gap:[104,.55],tg:[126,.62],ts:[-90,0,18],tx:[101,93],ug:[126,.454],us:[162,94,18,20],ev:[1,.7,1.25],pw:[1.2,-24,-11]}}, // pw 우리 펫 줄만 [옆으로 벌리는 배수, 오른쪽으로 옮김, 아래로 옮김]. big 은 파티가 넷 이상일 때. tg 상대가 사냥꾼 파티일 때 펫과 사람 사이(사람이 큰 펫에 가리지 않게), ts 그때 상대를 옮기는 거리 [오른쪽, 아래, 줄 기울기], tx 그때 상대끼리의 옆 간격 [펫, 사람]. us 우리 팀만 더 물리는 거리 [오른쪽, 아래, 줄 기울기(짐승 쪽 sy 와 같게), 오른쪽 여백 안으로 더 들어가는 폭], ug 우리 팀의 앞줄과 뒷줄 사이(폭은 sx 의 1.5배라 펫이 사람과 사람 사이 가운데에 선다), ev 몸집에 맞춰 틈을 고르게 하는 [정도 0~1, 가장 좁은 간격, 가장 넓은 간격(sx 의 배수)]
 /* 화면에 그리는 크기만 바꾼다(능력치와 그림 파일은 그대로). z 종 크기, ride 탈 때 곱하는 값, bz 보스로 나올 때 곱하는 값 */
 size:{z:{hyeonmu:1.72,lion_gold:.95,lion_red:.93,lion_green:.93,lion_tawny:.93},ride:{lion_gold:.98,lion_red:.98,lion_green:.98,lion_tawny:.98},bz:{hyeonmu:1.9}},
 tier:{seal:{pets:['hyeonmu','baekho','jujak','cheongryong'],rb:1},
  pow:{hyeonmu:1.43,baekho:1.51,jujak:1.55,cheongryong:1.48,silver_cragdragon:1.6,ruby_cragdragon:1.54,jade_cragdragon:1.5,river_cragdragon:1.46,cerulean_frill:1.78,cinder_frill:1.56,gold_frill:1.63,ruby_frill:1.54,fern_frill:1.63},
  cap:{silver_cragdragon:.03,ruby_cragdragon:.05,jade_cragdragon:.07,river_cragdragon:.07,cerulean_frill:.13,cinder_frill:.12,gold_frill:.13,ruby_frill:.12,fern_frill:.13,tidehorn:.16,jadehorn:.16,emberhorn:.15,silverhorn:.14,wyvern:.12,mammoth:.12},
  noegg:['hyeonmu','baekho','jujak','cheongryong','silver_cragdragon','ruby_cragdragon','jade_cragdragon','river_cragdragon','cerulean_frill','cinder_frill','gold_frill','ruby_frill','fern_frill','tidehorn','jadehorn','emberhorn','silverhorn','lion_green','lion_tawny','lion_red','lion_gold','dino_blue','dino_yellow','dino_brown','dino_red','wyvern','mammoth','primelion','sunmane','moonmane','dawnwing','aurorabird'],
  rare:3}, // 지역 출현표에서 이 퍼센트보다 드문 펫은 「희귀한 짐승」, 발자국, 알, 의뢰로 앞당겨 만날 수 없다
 // 1레벨 짐승(굴과 사냥터는 0). rate 희귀도마다 한 마리가 1레벨일 확률. few 그 땅에서 나올 비율이 이보다 낮은 종은 만나기부터 어려우니 up, 그 가운데 라노 넷은 rano (12-30 사용자). wait 자동 사냥이 기다리는 초
 lv1: {rate:{1:.05,2:.04,3:.03,4:.02,5:.015}, few:.02, up:.2, rano:.05, ranos:['jade_cragdragon','river_cragdragon','ruby_cragdragon','silver_cragdragon'], wait:10},
 // 투구와 신발(12-29): 키:{n 이름, lv 어울리는 레벨, g 등급 1~4, p 값(팔 때는 이것의 40%), v 큰 능력치(투구 방어력, 신발 순발력), 투구 h 체력, 신발 d2 방어력}. 그림은 ui/hat_키, ui/shoe_키 (요청 v15)
 // 초반에는 주지 않는다(사용자 결정). 첫 투구(horn)는 타오름을 이기고 촌장에게, 첫 신발(horn)은 2장 물마루 어른에게 받는다. 나머지는 hsc 의 재료로 만든다 [종류, 키, 재료, 스톤]
 hat:{horn:{n:'뿔 가죽 투구',v:2,h:12,lv:12,g:2,p:260},sand:{n:'모래거북 투구',v:3,h:18,lv:17,g:3,p:600},fur:{n:'설산 털모자',v:4,h:25,lv:24,g:3,p:1100},glacier:{n:'빙하 투구',v:6,h:35,lv:32,g:4,p:2000},fossil:{n:'태고뼈 투구',v:8,h:50,lv:45,g:4,p:3200},sky:{n:'하늘깃 투구',v:11,h:70,lv:58,g:4,p:4800},g80:{n:'뿔왕 투구',v:16,h:100,lv:80,g:4,p:6500},g110:{n:'별밤 투구',v:24,h:150,lv:110,g:4,p:9000}},
 shoe:{horn:{n:'가죽 신',v:2,d2:1,lv:12,g:2,p:240},sand:{n:'모래거북 신',v:3,d2:1,lv:17,g:3,p:560},fur:{n:'설산 털신',v:4,d2:2,lv:24,g:3,p:1000},glacier:{n:'빙하 신',v:5,d2:2,lv:32,g:4,p:1900},fossil:{n:'태고뼈 신',v:6,d2:3,lv:45,g:4,p:3000},sky:{n:'하늘깃 신',v:8,d2:4,lv:58,g:4,p:4500},g80:{n:'뿔왕 신',v:10,d2:6,lv:80,g:4,p:6200},g110:{n:'별밤 신',v:13,d2:9,lv:110,g:4,p:8600}},
 hsc:[['hat','sand',{sandglass:4,scale:4},380],['shoe','sand',{sandglass:3,hide:5},340],['hat','fur',{hide:8,down:8,frost:3},700],['shoe','fur',{hide:8,frost:3,cord:4},620],['hat','glacier',{iceshard:8,warmstone:4},2000],['shoe','glacier',{iceshard:6,hide:8},1800],['hat','fossil',{fossil:6,starstone:2},5500],['shoe','fossil',{fossil:5,starstone:1,hide:10},5000],
  ['hat','sky',{cloudwool:6,bloomdew:5,starstone:2},9000],['shoe','sky',{cloudwool:6,bloomdew:4,starstone:2},8000],['hat','g80',{hmark:70},0],['shoe','g80',{hmark:60},0],['hat','g110',{hmark:190},0],['shoe','g110',{hmark:170},0]],
 // 처음 사냥터(바람풀 초원, 잿빛 들): 1레벨 짐승이 흔하고 모두 약하다. 여기서는 「1레벨 발견」을 알리지 않는다(흔한 펫뿐이라). one 캐릭터 레벨마다 한 마리가 1레벨일 확률, hp·atk 체력과 공격력 배수, xp 경험치 배수(레벨이 낮아 줄어든 만큼)
 /* 원소의 힘겨루기를 배울 때(v38_elm.js): win 내가 이기는 짐승, lose 나를 이기는 짐승. sp 종, lv 내 레벨에 더하는 값, hp·atk 곱. lose 는 이 레벨 보통 장비로 약초를 쓰면 열에 일곱쯤 이긴다
    say: 지킴이의 말. a 처음(둘째 줄부터 둥근 그림), b 이긴 뒤, c 진 짐승까지 마친 뒤, no 졌을 때. {나} 내 원소, {이} 내가 이기는 원소, {져} 나를 이기는 원소 */
 el43: {win:{sp:'dotoram',lv:0,hp:4,atk:.6}, lose:{sp:'ppulpung',lv:0,hp:2.25,atk:1.12,ez:.88/* 질 때마다 이만큼 약해진다 */}, say:{
  f:{a:['온이: 가기 전에 하나만! 짐승도 저마다 원소가 있어.','온이: 땅은 물을, 물은 불을, 불은 바람을, 바람은 땅을 이겨.','온이: {나:은} {이:을} 이겨. 먼저 {이}의 짐승을 만나 봐!'],b:['온이: 봤지? 이기는 원소를 치면 훨씬 아파해.','온이: 이번엔 거꾸로야. {져:은} {나:을} 이겨. 힘들면 약초를 써!'],c:['온이: 거꾸로 만나면 이렇게 힘들어. 그럴 땐 원소가 다른 펫을 데려가 봐.'],no:'온이: 괜찮아, 잃은 건 없어. 다시 해 볼래?'},
  w:{a:['옹달: 가기 전에 하나만 알려 드릴게요. 짐승도 저마다 원소가 있어요.','옹달: 땅은 물을, 물은 불을, 불은 바람을, 바람은 땅을 이겨요.','옹달: {나:은} {이:을} 이겨요. 먼저 {이}의 짐승을 만나 보세요!'],b:['옹달: 봤죠? 이기는 원소를 치면 훨씬 아파해요.','옹달: 이번에는 거꾸로예요. {져:은} {나:을} 이겨요. 힘들면 약초를 쓰세요!'],c:['옹달: 거꾸로 만나면 이렇게 힘들어요. 그럴 땐 원소가 다른 펫을 데려가 봐요.'],no:'옹달: 괜찮아요, 잃은 것은 없어요. 다시 해 볼까요?'},
  e:{a:['새움: 가기 전에 하나만 알려 드릴게요. 짐승도 저마다 원소가 있어요.','새움: 땅은 물을, 물은 불을, 불은 바람을, 바람은 땅을 이겨요.','새움: {나:은} {이:을} 이겨요. 먼저 {이}의 짐승을 만나 보세요!'],b:['새움: 봤죠? 이기는 원소를 치면 훨씬 아파해요.','새움: 이번에는 거꾸로예요. {져:은} {나:을} 이겨요. 힘들면 약초를 쓰세요!'],c:['새움: 거꾸로 만나면 이렇게 힘들어요. 그럴 땐 원소가 다른 펫을 데려가 봐요.'],no:'새움: 괜찮아요, 잃은 것은 없어요. 다시 해 볼까요?'},
  a:{a:['소슬: 가기 전에 하나만 알려 드릴게요. 짐승도 저마다 원소가 있어요.','소슬: 땅은 물을, 물은 불을, 불은 바람을, 바람은 땅을 이겨요.','소슬: {나:은} {이:을} 이겨요. 먼저 {이}의 짐승을 만나 보세요!'],b:['소슬: 봤죠? 이기는 원소를 치면 훨씬 아파해요.','소슬: 이번에는 거꾸로예요. {져:은} {나:을} 이겨요. 힘들면 약초를 쓰세요!'],c:['소슬: 거꾸로 만나면 이렇게 힘들어요. 그럴 땐 원소가 다른 펫을 데려가 봐요.'],no:'소슬: 괜찮아요, 잃은 것은 없어요. 다시 해 볼까요?'}}},
 first: {maps:['grass','fr_ash','wa_beach','ea_hill','ai_hill'], one:[.85,.65,.45,.3], hp:.85, atk:.72, xp:1.3},
 // 마을 복권: 한 장 값, 하루에 살 수 있는 수(0 이면 제한 없음), 등수마다 [확률, 상]. 1등은 골드레오, 2등은 타이거 넷 가운데 하나 (1레벨, 성장률 무작위. 파이어러너는 12-30 에 뺐다)
 lotto: {price:200, day:0, rank:[
  {p:.003,pets:['lion_gold']},{p:.01,pets:['dusk','brook','sand','fang']},
  {p:.03,r:{sh:2000}},{p:.07,r:{sh:600}},{p:.18,r:{sh:150,item:[['big',1]]}}]},
 /* ===== 1장 뒷이야기 (Lv5~13) ===== 밀림 퀘스트를 마친 뒤 타오름과 싸우기 전까지. 코드는 v38_story.js
    who 맡기는 사람, t 제목, d 퀘스트 창의 설명, ask 맡길 때, g 할 일, end 끝낼 때, rw 상, back:0 이면 돌아가지 않고 그 자리에서 끝난다
    ty 종류: spots 자리 찾기(at: 지역, 자리 0~1, 글, 덤비는 짐승), track 발자국을 차례로, gang 합동 공격으로 잡기, boss 우두머리, mat 재료, waves 이어지는 전투, calm 짐승 달래기, talks 여러 사람 만나기
    xp 지금 레벨에 필요한 경험치에서 이만큼을 준다 */
 story: {xp:.45, list:[
  {id:'spring',lv:5,who:'약초꾼',t:'재가 내린 샘',ty:'spots',ob:'spot',on:'맑은 물풀',d:'붉은 산에서 날아온 재로 마을 샘물이 탁해졌다. 물을 맑게 하는 풀이 물빛 호숫가에 자란다고 한다.',
   ask:['약초꾼: 나루야, 이 재를 좀 보렴. 며칠째 붉은 산 쪽에서 날아와 샘물이 새까매졌어.','약초꾼: 호숫가의 맑은 물풀이 있으면 물을 거를 수 있단다. 세 포기만 찾아다 줄래?'],g:'물빛 호숫가에서 맑은 물풀 찾기',
   at:[['lake',.25,['바위 틈에서 맑은 물풀을 찾았다.']],['lake',.55,['물가에 잠긴 풀잎이 반짝인다. 맑은 물풀이다.']],['lake',.85,['마지막 물풀을 뽑자, 물 위로 회색 재가 떠내려온다…']]],
   end:['약초꾼: 고맙다! 봐, 물이 다시 맑아졌어.','약초꾼: 그런데 재가 점점 많아지는구나. 산에 무슨 일이 있는 게 틀림없어.'],rw:{item:[['big',2],['herb',3]]}},
  {id:'kong',lv:5,who:'아이',t:'사라진 콩이',ty:'track',on:'발자국',d:'아이가 돌보던 새끼 뿔몽이 콩이가 재에 놀라 달아났다. 남쪽 곶에 작은 발자국이 이어져 있다.',
   ask:['아이: 으앙! 콩이가 없어졌어. 하늘에서 까만 게 떨어지니까 깜짝 놀라서 뛰어갔어.','아이: 남쪽으로 갔는데 나는 무서워서 못 가겠어. 콩이 좀 찾아 줘!'],g:'남쪽 곶에서 콩이의 발자국 따라가기',
   at:[['south',.05,['작은 발자국이 찍혀 있다. 콩이의 것이다.']],['south',.25,['발자국 옆에 열매 껍질이 흩어져 있다. 배가 고팠나 보다.']],['south',.35,['큰 발자국이 콩이의 발자국을 뒤쫓고 있다!']],['south',.65,['콩이가 바위 뒤에서 떨고 있다. 커다란 짐승들이 둘러쌌다!'],{f:['vine','sand'],hp:1.1,atk:.9,n:'콩이를 둘러싼 짐승'}]],
   end:['아이: 콩이야! 어디 갔었어, 걱정했잖아!','콩이가 아이의 품에 뛰어들었다.','아이: 이건 할머니가 엮어 준 옷이야. 고마우니까 줄게!'],rw:{gear:[['arm','vinecoat']],sh:150}},
  {id:'gang',lv:6,who:'사냥꾼',t:'함께 치는 법',ty:'gang',n:5,d:'산에서 쫓겨 내려온 짐승들은 혼자서는 버겁다. 사냥꾼이 펫과 힘을 모으는 법을 가르쳐 준다고 한다.',
   ask:['사냥꾼: 콩이를 구했다며? 제법인데. 하지만 산에서 내려오는 놈들은 더 거칠어.','사냥꾼: 펫과 같은 짐승을 노리면 합동 공격이 나온다. 경험치도 더 받지.','사냥꾼: 합동 공격으로 다섯 마리만 잡아 봐. 몸이 기억할 때까지.'],g:'합동 공격으로 짐승 잡기',
   end:['사냥꾼: 숨이 딱 맞는군. 이제 어디 내놔도 되겠어.','사냥꾼: 문지기가 자네를 찾더군. 해안 길에 골칫거리가 생겼다던데.'],rw:{sh:200,item:[['tonic',3]]}},
  {id:'croc',lv:7,who:'문지기',t:'해안 길의 말썽꾼',ty:'boss',back:0,z:'coast',fr:.25,b:{sp:'swamp',n:'길막이 머드크록',lv:7,hp:3,atk:1.05,z:1.7,it:'길막이 머드크록이 길 한가운데서 입을 벌렸다!',sk:[{kind:'atk',w:3},{n:'꼬리 휩쓸기',kind:'all',m:.75,w:1},{n:'진흙 덮치기',kind:'one',m:1.45,charge:'진흙 속으로 몸을 낮춘다…',w:1}]},d:'동쪽 해안으로 가는 길을 덩치 큰 머드크록이 막고 있다. 해안 마을과 소식이 끊겼다.',
   ask:['문지기: 해안 마을에서 오던 짐꾼들이 다 되돌아왔다.','문지기: 엄청나게 큰 머드크록이 길을 막고 비키질 않는다는군.','문지기: 녀석을 쫓고 해안 마을의 어부에게 길이 열렸다고 전해 다오.'],g:'동쪽 해안의 길막이 머드크록 물리치기',
   end:['길막이 머드크록이 물속으로 달아났다. 해안 길이 열렸다!'],rw:{sh:250,item:[['big',3]]}},
  {id:'drift',lv:7,who:'어부',t:'떠내려온 상자',ty:'spots',ob:'chest',on:'떠내려온 상자',d:'폭풍이 지나간 뒤 해안에 오래된 상자들이 떠내려왔다. 어부는 거기서 이상한 돌조각을 보았다고 한다.',
   ask:['어부: 길이 열렸다고? 살았다! 자네가 그 나루구먼.','어부: 어젯밤 바닷가에 상자 세 개가 떠내려왔는데, 짐승들이 어슬렁거려서 열어 보질 못했어.','어부: 자네가 열어 봐 주겠나? 하나에서 붉은 빛이 새어 나오더라고.'],g:'동쪽 해안에 떠내려온 상자 열기',
   at:[['coast',.15,['젖은 밧줄과 조개뿐이다.']],['coast',.55,['상자를 열려는 순간, 뒤에서 짐승이 덤벼들었다!'],{f:['wavecrest','swamp'],hp:1.05,atk:.95,n:'상자를 노리는 짐승'}],['coast',.85,['상자 바닥에 그을린 돌조각이 있다. 불꽃 무늬가 새겨져 있고, 아직 따뜻하다.']]],
   end:['어부: 이건… 옛날 돌탑에 있던 글씨 같은데. 나는 못 읽겠어.','어부: 자네 마을의 돌탑지기 한울이라면 알 거야. 이건 답례일세.'],rw:{gear:[['acc','shellcharm']],sh:200}},
  {id:'beacon',lv:8,who:'돌탑지기 한울',t:'세 개의 봉화',ty:'spots',ob:'bcn39',on:'봉화',d:'그을린 돌조각에는 「산이 노하면 세 봉화를 밝혀라」라고 적혀 있었다. 오래전에 꺼진 봉화가 초원, 호숫가, 남쪽 곶에 남아 있다.',
   ask:['한울: 이 돌조각은 우리 조상이 남긴 경고로구나.','한울: 「산이 노하면 세 봉화를 밝혀라. 불길이 불길을 부르지 못하게 하라.」','한울: 초원과 호숫가와 남쪽 곶에 옛 봉화가 있단다. 모두 밝혀 다오.'],g:'꺼진 봉화에 불 붙이기',
   at:[['grass',.4,['부싯돌을 치자 봉화가 활활 타오른다!']],['lake',.85,['봉화에 불이 붙자 물안개가 걷힌다.']],['south',.15,['봉화 뒤에서 불씨를 삼키려던 짐승이 튀어나왔다!'],{f:['ember','ember'],hp:1.05,atk:.95,n:'불씨를 노리는 짐승'}]],
   end:['세 봉화의 불빛이 하늘에서 하나로 이어졌다.','한울: 보이느냐? 산의 붉은 빛이 잠깐 약해졌어. 하지만 오래 버티지는 못할 게다.','한울: 산에 가려면 불을 견디는 옷이 필요하겠구나. 무쇠를 찾아가 보렴.'],rw:{sh:250,item:[['honey',2]]}},
  {id:'armor',lv:8,who:'대장장이 무쇠',t:'불을 견디는 갑옷',ty:'mat',need:{cinder:3,bone:3},d:'붉은 산은 맨몸으로 갈 수 없을 만큼 뜨겁다. 무쇠가 불씨 돌과 단단한 뼈로 열을 막는 갑옷을 만들 수 있다고 한다.',
   ask:['무쇠: 붉은 산에 가겠다고? 그 차림으로는 문턱에서 익어 버릴 거다.','무쇠: 불씨 돌 세 개와 단단한 뼈 세 개를 가져와라. 열을 막는 갑옷을 만들어 주마.'],g:'갑옷 재료 모으기',
   end:['땅, 땅, 땅… 뼈갑옷이 완성되었다!','무쇠: 이 정도면 불똥쯤은 튕겨 낼 거다. 붉은 산에서 광부 숯검댕을 만나거든 안부 전해라.','무쇠: 그러고 보니 요 며칠 소식이 없군…'],rw:{gear:[['arm','bone']],item:[['big',2]]}},
  {id:'miner',lv:9,who:'광부 숯검댕',t:'숯검댕을 구하라',ty:'waves',d:'붉은 산에서 광석을 캐던 숯검댕이 성난 짐승 떼에 갇혔다. 몰려오는 짐승을 세 번 막아 내야 한다.',
   ask:['숯검댕: 이쪽이야! 다리를 삐어서 움직일 수가 없어.','숯검댕: 산이 뜨거워지니까 짐승들이 떼로 몰려다녀. 조금만 막아 주면 내가 길을 뚫을게!'],g:'숯검댕 곁에서 짐승 떼 막기',
   wv:[['ember','coal'],['coal','coal'],['rock','ember']],hp:.95,atk:.9,
   end:['숯검댕: 뚫렸다! 자네 덕에 살았어.','숯검댕: 이 작살은 고래뼈로 깎은 거야. 산에서 만난 짐승들에게는 이게 제격이지.','숯검댕: 조심해. 저 위에 재를 뒤집어쓴 커다란 놈이 짐승들을 몰고 다녀.'],rw:{gear:[['wep','harpoon']],sh:300}},
  {id:'calm',lv:10,who:'조련사',t:'겁먹은 짐승들',ty:'calm',d:'붉은 산의 짐승들은 사나워진 것이 아니라 겁에 질린 것이다. 조련사가 짐승을 달래는 법을 알려 준다.',
   ask:['조련사: 산에서 도망쳐 온 짐승들을 살펴봤어. 화난 게 아니라 무서워하고 있더라.','조련사: 붉은 산에 다친 짐승 세 마리가 남아 있어. 가만히 살펴보고, 필요한 걸 해 줘.'],g:'붉은 산의 겁먹은 짐승 달래기',
   at:[['volcano',.35,'ember','발바닥이 빨갛게 데었다. 발을 바닥에 대지 못하고 동동거린다.',['발에 물을 뿌려 준다','꼬리를 잡아당긴다','크게 소리친다'],0,'시원한지 콧김을 내뿜고 머리를 비빈다.'],['volcano',.45,'rock','등껍질이 뒤집혀 버둥거린다.',['먹이를 던져 준다','힘껏 뒤집어 준다','모래를 덮어 준다'],1,'벌떡 일어나 고개를 꾸벅 숙인다.'],['volcano',.75,'coal','깃털이 재로 엉겨 붙어 날지 못한다.',['깃을 뽑아 준다','횃불을 비춰 준다','재를 살살 털어 준다'],2,'날개를 활짝 펴고 하늘을 한 바퀴 돈다.']],
   end:['조련사: 셋 다 무사하다니 다행이다. 너는 짐승의 마음을 볼 줄 아는구나.','조련사: 이 꿀 열매를 가져가. 네 펫도 좋아할 거야.'],rw:{item:[['honey',2]],sh:400}},
  {id:'ash',lv:11,who:'촌장',t:'잿불 우두머리',ty:'boss',z:'volcano',fr:.55,b:{sp:'dusk',n:'잿불 파이어타이거',lv:11,hp:3,atk:1.05,z:1.6,it:'재를 뒤집어쓴 파이어타이거가 으르렁거린다!',sk:[{kind:'atk',w:3},{n:'잿불 바람',kind:'all',m:.75,w:1},{n:'불꽃 도약',kind:'one',m:1.45,charge:'몸을 웅크리고 불꽃을 모은다…',w:1}]},d:'붉은 산 중턱에서 짐승들을 몰고 다니는 놈이 있다. 녀석을 막아야 타오름의 동굴로 갈 수 있다.',
   ask:['촌장: 네가 한 일을 모두 들었다. 샘도, 봉화도, 숯검댕도.','촌장: 이제 산이 왜 노했는지 알겠구나. 타오름의 불씨를 삼킨 놈이 짐승들을 몰아세우고 있어.','촌장: 붉은 산 중턱의 잿불 우두머리를 막아 다오.'],g:'붉은 산의 잿불 파이어타이거 물리치기',
   end:['촌장: 해냈구나! 녀석이 품고 있던 불씨로 부적을 만들었단다. 몸에 지니거라.','촌장: 하지만 산은 아직 뜨겁다. 타오름이 깨어난 게야.'],rw:{gear:[['acc','embercharm']],sh:400}},
  {id:'eve',lv:12,who:'촌장',t:'떠나기 전날 밤',ty:'talks',to:[['여관 주인 다래',['다래: 내일 떠난다면서? 든든히 먹고 가. 꿀을 넣은 주먹밥이야.'],{item:[['honey',2]]}],['대장장이 무쇠',['무쇠: 날은 내가 갈아 뒀다. 부러지면 가만 안 둔다. …무사히 돌아와라.'],{item:[['tonic',3]]}],['약초꾼',['약초꾼: 화상에는 이게 최고야. 꼭 챙겨 가렴.'],{item:[['big',4]]}]],d:'타오름을 만나러 가기 전날 밤. 마을 사람들이 나루에게 무언가를 전해 주고 싶어 한다.',
   ask:['촌장: 내일은 타오름의 동굴로 가야겠구나.','촌장: 떠나기 전에 다들 너에게 할 말이 있다는구나. 만나 보고 오너라.'],g:'마을 사람들에게 인사하기',
   end:['촌장: 모두의 마음을 받았구나. 이제 너는 혼자가 아니란다.','촌장: 붉은 산 동굴 가장 깊은 곳, 타오름이 기다린다. 다녀오너라, 나루야.'],rw:{item:[['elixir',1]],sh:300}}],
  // 퀘스트 창의 설명: 앞부분(S.q, S.fl.e1)과 뒤의 장들
  base:{q0:['성년식','오늘은 나루가 사냥꾼으로 인정받는 날이다. 촌장이 큰 돌집 앞에서 기다린다.'],
   e0:['첫 사냥','새로 만난 벗과 손발을 맞춰 볼 차례다. 초원에서 짐승과 겨뤄 이기자.'],e1:['열매 도둑','간밤에 곳간의 열매가 사라졌다. 초원에 열매를 흘리며 달아나는 녀석이 있다.'],e2:['무쇠의 도끼','대장장이 무쇠가 재료만 있으면 더 좋은 도끼를 만들어 준다고 한다.'],e3:['샘을 막은 대왕','물빛 호숫가에 덩치 큰 퐁당이가 눌러앉아 마을 사람들이 물을 긷지 못한다.'],e4:['촌장의 부름','도둑도 쫓고 샘도 되찾았다. 촌장에게 알리자.'],
   q2:['안개 밀림의 이변','동북쪽 안개 밀림의 짐승들이 갑자기 사나워졌다. 여섯 마리를 물리쳐 기세를 꺾어야 한다.'],q3:['동굴의 주인 타오름','온 숲을 달구던 열기의 주인, 타오름이 붉은 산 동굴 깊은 곳에서 깨어났다. 물을 두려워한다고 한다.'],q3b:['돌아가는 길','타오름이 다시 잠들었다. 촌장과 마을 사람들이 소식을 기다린다.'],
   c2:['대륙의 이상 현상','타오름이 잠든 뒤에도 대륙 곳곳의 짐승이 사납다. 해안과 마른 들에서 그 까닭을 찾는다.'],c3:['고대 신수의 전설','옛 벽화에 네 신수가 그려져 있다. 땅이 흔들린 까닭이 그들에게 있다고 한다.'],end:['으뜸 사냥꾼','돌바람 대륙에 평화가 돌아왔다. 새 석상을 타고 다른 땅으로 가 보자.'],
   s4:['하얀숨의 온기','눈 덮인 땅의 샘이 얼어붙었다. 온기돌을 찾아 샘을 녹이고, 추위를 몰고 오는 주인을 만난다.'],isle:['태고의 섬','거인과 별똥별이 잠든 오래된 섬이다. 강한 짐승과 거대 보스가 기다린다.'],s5:['가라앉는 하늘','하늘마루를 떠받치던 빛의 깃 셋이 사라졌다. 깃을 되찾고 신전의 주인을 만난다.']},
  // 마을 부탁의 상 (퀘스트 창에 그림으로 보여 준다)
  side:{herb:{gear:[['acc','fern']],item:[['big',2]]},leaf:{gear:[['acc','plume']],item:[['big',2]]},swamp:{gear:[['acc','fangs']],sh:120},raise:{gear:[['acc','pipe']],item:[['tonic',3]]},four:{gear:[['acc','bead']]},rock:{gear:[['acc','shield']],item:[['big',3]]}}},
 /* ===== 펫의 성장률 (12-27 정함) ===== 한 레벨에 오르는 공격력+방어력+순발력. 주인공은 4.2(찍는 3점 + 저절로 1.2). 가장 낮은 일반 S 5.3 에서 가장 높은 사신수 S 7.0 까지로 간격을 좁게 둔다. 데리고 있는 펫에만 쓰고 야생은 그대로
    base 희귀도마다 B급의 총 성장률. 일반이면 D 4.5 · C 4.7 · B 4.9 · A 5.1 · S 5.3 쯤이 된다. pets 는 따로 정한 펫
    step 등급에 따른 차이. 사신수는 flat 이라 등급이 달라도 거의 같다. v0 초기치에 곱하는 값
    순서: 사신수 > 골라노 > 모가라노 > 오가라노·올라노 > 랩터 > 혼 > 나머지 (tests/v38/s118_tier.js) */
 grow:{base:{1:4.9,2:5.05,3:5.2,4:5.4,5:5.6},step:2.5,flat:{hyeonmu:.8,baekho:.8,jujak:.8,cheongryong:.8},
  pets:{hyeonmu:6.9,baekho:6.9,jujak:6.9,cheongryong:6.9,silver_cragdragon:6.35,ruby_cragdragon:6.15,jade_cragdragon:5.95,river_cragdragon:5.95,cerulean_frill:5.75,cinder_frill:5.75,gold_frill:5.75,ruby_frill:5.75,fern_frill:5.75,emberhorn:5.55,tidehorn:5.55,jadehorn:5.55,silverhorn:5.55},
  v0:{1:1,2:1.05,3:1.1,4:1.12,5:1.1},v0p:{hyeonmu:2.2,baekho:2.2,jujak:2.2,cheongryong:2.2,silver_cragdragon:2,ruby_cragdragon:1.84,jade_cragdragon:1.72,river_cragdragon:1.72,cerulean_frill:1.78,cinder_frill:1.78,gold_frill:1.78,ruby_frill:1.78,fern_frill:1.78,emberhorn:1.35,tidehorn:1.35,jadehorn:1.35,silverhorn:1.35}},
 // 조련사에게 펫을 팔 때의 값: 희귀도(1 일반 ~ 6 신수)마다의 바탕 값 × 등급 × (1 + 레벨마다 lv), 빛나는 펫은 shy 배
 sell:{base:[0,40,90,260,900,2500,9000],grade:{S:3,A:1.8,B:1,C:.8,D:.6},lv:.06,shy:4},
 heroGr: [0,0,0], heroHp: 3, // 캐릭터가 한 레벨에 저절로 오르는 공격력, 방어력, 순발력과 체력. 01-02 사용자: 셋은 내가 찍은 점수(레벨마다 3)로만 오르고, 체력만 레벨마다 3 씩 오른다(0-105). 전에는 [.55,.4,.25] 와 5
 /* 캐릭터와 장비의 힘, 거기에 맞춘 짐승 (01-02, v38_body.js 에 설명). 모두 [레벨, 값] 이고 사이는 고르게 잇는다
    hp 보통 사람의 체력이 전의 몇 배인가(「가장 약한 쪽」을 고를 때만 쓴다), gear 모든 장비가 더하는 힘에 곱하는 수(장비의 레벨로). title 칭호의 큰 수를 낮추는 몫. 나머지 넷은 CALC=1 bash dev/test.sh s275_body 가 뽑은 것 */
 body:{hp:[[1,1],[10,.86],[30,.79],[60,.76],[150,.75]],gear:[[10,.7],[20,.5],[30,.42],[45,.36]],title:.45,
  kh:[[1,.96],[3,.91],[5,.885],[7,.87],[10,.84],[13,.81],[16,.775],[20,.74],[25,.71],[30,.685],[37,.66],[45,.645],[52,.635],[60,.63],[80,.625],[100,.62],[120,.618],[150,.625]],
  pk:[[5,1],[10,.93],[20,.84],[30,.8],[45,.78],[150,.78]],
  ka:[[1,.965],[3,.855],[5,.79],[7,.75],[10,.71],[13,.68],[16,.65],[20,.622],[25,.6],[30,.575],[37,.55],[45,.54],[60,.516],[80,.508],[120,.5],[150,.49]],
  kr:[[1,.917],[3,.84],[5,.806],[7,.788],[10,.767],[13,.73],[16,.697],[20,.66],[25,.633],[30,.597],[37,.567],[45,.55],[60,.528],[80,.522],[120,.516],[150,.53]],
  sp:[[1,0],[3,.5],[5,1],[7,1.5],[10,2.5],[13,3.8],[16,4.7],[20,5.7],[25,7],[30,8.3],[37,10],[45,12],[52,13.8],[60,16.5],[70,19.3],[80,22.3],[90,25.3],[100,28],[120,34.7],[150,42.2]]},
 // 주인공의 기본 성장을 낮춘 만큼 초중반 보스를 덜어 준다: [체력 배수, 공격력 배수]. first 는 1장의 타오름 (tests/v38/s124_boss.js)
 bossEase: {first:[.76,.88],lord:[.74,.85],wind:[.85,.92],hyeonmu:[.66,.88],jujak:[.9,.95],cheongryong:[.8,.9]},
 rideXp: .8, // 탄 채로 싸우면 탄 펫은 전투 펫으로 나섰을 때 자기 레벨로 받을 경험치의 이만큼을 받는다 (나루와 전투 펫은 그대로)
 gangXp: 1.2, // 합동 공격으로 쓰러뜨린 짐승 한 마리의 경험치 배수
 ore: {p: .2, enh: [1, 2, 3, 4, 5, 11, 15, 19, 23, 30]}, // 강화석(01-01): p 짐승 한 마리에 나올 확률, enh +1 부터 +10 까지 드는 수
 test:{give:1}, // **시험용 스위치. 출시하기 전에 꼭 0 으로.** give: 도감에 「받기 (시험)」 단추 (01-02 사용자, 0-109). 받은 펫에는 tst:1 이 적힌다
 foeLow:.15, // 상대의 공격 가운데 체력이 가장 낮은 쪽을 노리는 몫. 나머지는 아무나 (01-02 사용자: 15 대 85. 전에는 30 대 70)
 // 상대팀의 다굴(0-101): max 한 번에 몇까지 [들판과 사냥터, 퀘스트와 보스의 무리](사냥꾼 팀은 모두), lv 들판에서 이 레벨까지는 안 나온다, 서 있는 우리 편이 few 이하면 half 배, spd [맞는 쪽이 얼마나 빠른가, 그때의 확률]. v38_foegang.js
 fgang:{max:[3,4],lv:10,few:3,half:.5,spd:[[1,1],[1.1,.85],[1.25,.6],[1.5,.3],[2,.1]]},
 brace:4, // 보스가 기를 모았다가 쓰는 큰 기술을 그 턴에 방어하면 몇에 하나만 맞나. 보통 공격은 반. v38_brace.js
 fly43:{us:1.2,gus:1.6,foe:1.5,gfoe:2,ms:[820,560]}, // 한 번에 최대 체력의 몇 배를 맞고 쓰러지면 멀리 날아가나: 우리 편, 우리 편이 방어할 때, 짐승과 상대, 상대가 방어할 때. ms 는 날아가는 시간(우리, 상대). v38_fall.js
 partyXp: .5, // 파티원만으로 쓰러뜨린 짐승의 경험치 가운데 나와 내 펫이 저마다 받는 몫. 0 이면 못 받고 1 이면 다 받는다. 나와 펫이 잡은 것은 잡은 쪽이 다 받는다 (12-28)
 maps:['assets/maps/real1.webp','assets/maps/real2.webp','assets/maps/real3.webp','assets/maps/real4.webp'], // 지도 창과 작은 지도의 그림 (대륙 넷). 지형이나 건물이 바뀌면 tools/bake_map.js 로 다시 만든다
 /* 돌바람 마을 (v38_vilmap.js 가 터를 다시 쓴다). 자리는 화면에서 본 거리 [u 오른쪽, v 아래]. u 와 v 는 둘 다 짝수이거나 둘 다 홀수
    c 광장 가운데 칸, r 터의 크기, b 건물 {at, t 그림 칸 종류, n 간판 글, i 간판 그림, art 전용 그림이 오면 쓰는 이름(ext/buildings/<art>)}
    who 그 건물에서 일하는 사람을 문 옆에 세운다, npc·post 사람 자리 (건물 이름을 적으면 그 문에서 떨어진 칸), hubs 마을 문, crit 돌아다니는 짐승, deco 장식 [칸 종류, u, v] */
 village:{c:[104,162],r:[34,32],bird:[17,3],sym:{n:'부족의 수호석',h:207,w:240}, // bird 새 석상(마을 이동) 자리, sym 광장 한가운데의 큰 석상 (그림 o_symbol. 01-02 에 v45 st_hand 로 바꿈, h 높이 w 너비. 받침의 마름모가 칸 가운데에 온다)
  b:{inn:{at:[-25,-15],t:41,n:'여관',i:'item_honey',art:'b_inn',who:'여관 주인 다래'},
   chief:{at:[-14,-20],t:42,n:'족장의 집',i:'mark_quest',art:'b_chief',h:185,who:'촌장'},
   store:{at:[4,-20],t:43,n:'상점',i:'icon_bag',art:'b_store',who:'상인'},
   smith:{at:[16,-20],t:44,n:'대장간',i:'item_weapon',art:'b_smith',who:'대장장이 무쇠'},
   hospital:{at:[-27,1],t:45,n:'병원',i:'item_herb',art:'b_hospital',who:'약초꾼'},
   skill:{at:[28,0],t:46,n:'펫 기술 상점',i:'item_book',art:'b_skill',who:'펫 기술 상점 두리'},
   lotto:{at:[-15,5],t:52,n:'복권',i:'stone_pile',art:'b_lotto',fb:'o_tent_market',who:'복권 장수 또또',h:120},
   home:{at:[-25,17],t:47,n:'내 움집',i:'icon_character',art:'b_home'},
   pets:{at:[-14,20],t:48,n:'펫 보관소',i:'icon_pet',art:'b_pets',h:120,who:'조련사'},
   bank:{at:[4,20],t:49,n:'은행',i:'stone_pile',art:'b_bank'},
   arena:{at:[17,19],t:50,n:'결투장',i:'icon_attack',art:'b_arena',h:150,who:'투기장지기 불끈'}},
  npc:{elder:['chief',3,0],shop:['store',3,0],healer:['hospital',3,0],trainer:['pets',3,0],stall:[13,-7],hunter:[-12,-4],kid:[-9,7],guard:[26,-10]},
  post:{'대장장이 무쇠':['smith',3,0],'여관 주인 다래':['inn',3,0],'펫 기술 상점 두리':['skill',3,0],'투기장지기 불끈':['arena',3,0],'길잡이 바람이':[12,4],'돌탑지기 한울':[-17,-7],'밤장수 어스름':[17,7]},
  hubs:{start:[-2,8],gate_n:[-6,-28,'마을 북문'],gate_e:[30,-12,'마을 동문'],gate_w:[-5,29,'마을 남문']},
  crit:[[-13,9],[15,9],[-30,10],[31,13],[-15,29],[17,-29]],
  patch:[[-17,-1,3.2],[17,1,3.2],[-3,-13,2],[9,-13,2],[-5,13,2],[10,14,2.4],[27,11,3],[-33,8,3],[25,-19,3],[-31,-23,3]], // 풀밭 [u, v, 반지름]
  deco:[[14,-13,1],[10,16,-8],[12,20,-8],[12,16,-4],[10,-16,8],[15,[-12,12],-10],[15,[-12,12],10],[16,[-9,-3,9],-27],[16,[-9,-1],25],[16,[11,23],25],[16,[-19,21],-9],[16,[-19,21],9],[13,[-19,-15],-3],[13,[15,19],3],[13,[-4,-2],-12],[13,[8,10],-12],[13,[-6,-4],12],[13,[9,11],13],[8,[-9,8,21],-16],[8,[-19,9,22],23],
   [1,[-18,-16],0],[1,[17,19],1],[1,[26,28],10],[1,[27,29],13],[1,[-34,-32],8],[1,-33,5],[1,[24,26],-20],[1,[-32,-30],-22],[1,[-34,34],-8],[1,[-34,34],16],[1,[-32,32],26],[1,[-18,18],-30],[1,[-20,20],30],[5,[-34,33],-16],[11,[-32,31],24],[7,[-22,-21,-20,-19],29],[7,[22,23,24,25],29],[7,[21,22,23,24],-27]]},
 /* 야생 출현표: 땅마다 나오는 짐승은 모두 여기서 정한다 (12-30 다시 짬. 까닭은 dev/docs/펫배치.md). 부족의 땅은 v38_fire.js, v38_water.js, v38_earth.js, v38_wind.js 의 zones
    - 땅마다 주제 하나, 다섯에서 일곱 종: 주인공 두셋(합쳐 70쯤), 곁의 짐승 두셋(28쯤), 귀한 짐승 하나나 둘(2 아래). 숫자는 빈도이고 합이 100
    - 2 아래인 종은 만났을 때 1레벨일 확률이 높다(lv1). 2 로 올리면 그 덕을 못 받는다
    - 같은 모양의 다른 빛깔을 한 땅에 섞지 않는다(북쪽 고원의 호랑이 셋만 예외). 어느 종도 얻을 길이 없어지면 안 된다: 고친 뒤 bash dev/test.sh s207_zones
    - 뚱띠 오형제는 이벤트 펫이라 야생에 넣지 않는다(사용자). 퀘스트가 찾는 짐승은 남긴다: 초원의 뿔몽이와 리프래빗, 밀림의 머드크록, 붉은 산 동굴의 록터틀
    여기 없는 지역은 balance.js 와 지역 표 그대로 */
 // 덤으로 떨어뜨리는 재료. 질긴 덩굴은 돌바람 대륙에서 그린라키오만 주는데 귀한 자리로 옮겨서, 얻는 양이 줄지 않게 밀림의 리프뿔풍이도 준다
 drops:{ppulpung_e:[['cord',.13]]},
 wild:{
  // 풀밭의 순한 짐승
  grass:{ppul:36,leaf:34,dotoram_e:11,dungji_a:10,brownboar:9},
  // 물가
  lake:{pond:28,gaegol_w:22,dolpaeng_w:20,dungji_w:10,dotoram_w:9,silver_pig:9.4,dino_blue:1.6},
  // 초록 숲
  jungle:{swamp:37,greenboar:33,neurit_e:10,ppulpung_e:9,gaegol_e:7.8,vine:1.7,lion_green:1.5},
  // 바람 부는 풀 언덕
  south:{suncrest:36,dodomong_a:34,ttangkko_a:10,dotoram_a:9,apricot_pig:9.1,sand:1.9},
  // 바닷가
  coast:{jogaesudal_w:36,sorakong_w:34,wavecrest:10,dodomong_w:9,spotted_pig:9.1,brook:1.9},
  // 화산
  volcano:{ember:37,coal:33,ttangkko_f:10,dolpaeng_f:9,sutneogul_f:8.3,dino_red:1.5,lion_red:1.2},
  // 모래 벌판
  dry:{sand:36,dolmari_a:33,ashcrest:10,sutneogul_a:9,goldboar:8.5,dino_yellow:1.9,lion_tawny:1.6},
  // 호랑이의 땅
  highland:{fang:26,dusk:25,brook:20,rock:10,mungsil_a:9,bamnun_e:8.4,lion_tawny:1.6},
  // 굴: 붉은 산 동굴은 불의 바위굴, 모래굴은 모래와 박쥐
  cave:{rock:37,kongbat_f:33,horned_boar:11,dolmari_f:10,sorakong_f:7,dino_brown:1.1,lion_red:.9},
  sandcave:{sand:37,kongbat_a:34,horned_boar:10,dolpaeng_a:9,bamtol_a:8.4,dino_brown:1.6},
  windcave:{rock:26.3,dusk:21.4,fang:16.4,coal:16.4,lion_red:1.5,lion_gold:.5,kongbat_w:9.2,bamnun_a:8.3},
  // 눈 덮인 땅 (고르다고 보아 그대로. 전에는 v38_fam.js 가 섞던 것을 풀어 적었다)
  snow:{snowbull:70,mungsil_w:12,bamtol_w:9,ttangkko_w:9},
  pine:{snowbird:70.7,bamnun_w:11.1,sutneogul_w:10.1,ppulpung_w:8.1},
  icelake:{icegator:24,frostneck:17.6,snowcrest:17.6,pond:11.2,brook:9.6,jogaesudal_a:12,neurit_a:8},
  steam:{ember:23.6,vine:13.9,swamp:15.2,flamecrest:11.1,steamback:5.6,neurit_f:6.9,ppulpung_f:6,mungsil_f:5.9,bamnun_f:5.9,jogaesudal_f:5.9},
  glacier:{frostmane:19.3,icegator:18.5,snowbird:18.5,frosthorn:12.1,snowtiger:5.7,rock:5.7,mammoth:1,dolmari_w:10.1,neurit_w:9.1},
  aurora:{snowcrest:20,snowbird:20,frosthorn:20,snowtiger:20,frostneck:19.2,lion_gold:.8},
  icecave:{icegator:28,frostneck:27,frosthorn:18,rock:18,snowtiger:9},
  primal:{fossilcrest:42,amberneck:32,vine:16,boltfang:8.4,jadehorn:.8,fern_frill:.8},
  starfall:{magmahorn:33,boltfang:25,fossilcrest:20,amberneck:19,primelion:1.4,emberhorn:.8,cinder_frill:.8},
  abyss:{magmahorn:40,amberneck:33,boltfang:24,primelion:1.5,emberhorn:1.5},
  goldfield:{cloudsheep:38,cloudcrest:30,suncrest:15,goldhorn:15,silverhorn:.8,gold_frill:.7,lion_gold:.5},
  bloomwood:{bloomhare:40,cloudsheep:25,leafcrest:17,skyfang:15.8,dawnwing:1.5,ruby_frill:.7},
  mirrorlake:{pearlneck:32,cloudcrest:23,icegator:14,skyfang:14,bloomhare:14.5,tidehorn:1.5,cerulean_frill:.7,river_cragdragon:.3},
  skytemple:{goldhorn:33,skyfang:26,pearlneck:25,bloomhare:12.7,dawnwing:2,sunmane:1,jade_cragdragon:.3},
  cave_3:{rock:42,coal:33,dusk:23.5,lion_red:1.5},
  sandcave_4:{rock:40,sand:40,horned_boar:18,dino_brown:2},
  windcave_4:{dusk:40,rock:38,shadefang:20.5,silverhorn:1.5},
  windcave_5:{shadefang:42,dusk:30,fang:25,silverhorn:1.5,jadehorn:1.5},
  icecave_7:{frosthorn:49,snowtiger:25,steamback:24.5,tidehorn:1.5},
  abyss_6:{magmahorn:34,coal:40,gloombeak:24,emberhorn:2},
  abyss_7:{starhorn:38,amberneck:25,boltfang:36.5,wyvern:.5},
  abyss_9:{starhorn:42,boltfang:54.4,moonmane:3,river_cragdragon:.3,jade_cragdragon:.3},
  abyss_10:{starhorn:30,magmahorn:38,boltfang:29.6,primelion:2,ruby_cragdragon:.3,silver_cragdragon:.1},
  skyhall_6:{skyfang:42,bloomhare:41,dawnwing:17},
  skyhall_7:{skyfang:36,goldhorn:36,dawnwing:25,sunmane:3}},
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
  trade:[[3,{item:[['big',3]],d:'체력 120 회복 약 세 개'}],[25,{item:[['elixir',3]],d:'체력을 모두 회복하는 약 세 개'}],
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
     {k:'n',lv:[34,38],th:'stone',t:[['silverhorn',2],['dusk',3],['rock',3]],chest:[{sh:1600,item:[['big',6]]},{sh:800,egg:[1]}]},
     {k:'b',lv:[38,42],th:'wind',t:[['silverhorn',3],['jadehorn',2],['shadefang',3]],chest:[{sh:2200,egg:[2]},{sh:1000,mat:[['core',1]]}]}]},
   icecave:{seed:7400,at:[17,6],boss:'snowtiger',ms:2.1,first:{sh:16000,item:[['bk_weak',1]],egg:[2,2],mat:[['hmark',35],['core',2]]},ore:[['frost','#bfe8ff'],['iceshard','#8fd0ff'],['aurorashard','#b8ffd8']],f:[
     {k:'n',lv:[30,34],th:'ice',t:[['icegator',3],['snowbull',3],['frostmane',3]],chest:[{sh:1500,item:[['big',5]]},{sh:800,mat:[['iceshard',3]]}]},
     {k:'h',lv:[34,39],th:'ice',t:[['snowbull',4],['frostleaf',4],['snowbird',2]],boss:'snowbird',chest:[{sh:1800,item:[['elixir',2]]},{sh:900,mat:[['hmark',12]]}]},
     {k:'r',th:'warm',chest:[{sh:2000,item:[['hotegg',5]]}]},
     {k:'n',lv:[40,45],th:'deepice',t:[['frosthorn',3],['icegator',3],['frostneck',2]],chest:[{sh:2400,item:[['big',6]]},{sh:1200,egg:[2]}]},
     {k:'h',lv:[45,51],th:'deepice',t:[['icegator',3],['frostmane',4],['snowcrest',3]],boss:'frosthorn',chest:[{sh:2800,item:[['elixir',3]]},{sh:1400,mat:[['hmark',18]]}]},
     {k:'b',lv:[50,56],th:'deepice',t:[['snowtiger',2],['frosthorn',4],['steamback',2]],chest:[{sh:4000,egg:[2]},{sh:2000,mat:[['core',2]]}]}]},
   abyss:{seed:7500,at:[18,7],boss:'primelion',ms:2.6,lh:150,first:{sh:60000,egg:[3,3],mat:[['hmark',120],['core',5],['giantheart',3]]},ore:[['fossil','#ffe2b0'],['starstone','#c79bff'],['core','#ffb0ff']],f:[
     {k:'n',lv:[53,58],th:'ember',t:[['magmahorn',3],['amberneck',3],['rock',2]],chest:[{sh:4000,item:[['elixir',3]]},{sh:2000,mat:[['fossil',4]]}]},
     {k:'h',lv:[57,63],th:'moss',t:[['fossilcrest',5],['gloombeak',3],['boltfang',2]],boss:'fossilcrest',chest:[{sh:4500,mat:[['hmark',20]]},{sh:2200,egg:[2]}]},
     {k:'n',lv:[62,68],th:'moss',t:[['boltfang',3],['magmahorn',3],['amberneck',3]],chest:[{sh:5000,item:[['big',10]]},{sh:2500,mat:[['starstone',2]]}]},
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
 A.shop.deep={n:'굴 장수 두더지',hi:'이 깊은 데까지 온 손님은 오랜만이야. 필요한 건 다 있어.',item:['big','elixir','antidote','lure','honey']};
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
/* 모든 펫과 보스의 원소 [땅,물,불,바람]. 이 표가 species.js 의 값보다 앞선다.
   원소는 한 마리에 하나다(12-29 사용자 결정). 섞어 적힌 것은 게임이 가장 큰 쪽 하나로 읽는다(v38_fast.js).
   그림의 색을 따른다: 초록·갈색 땅, 파랑·하늘 물, 빨강·주황 불, 노랑·하양·은색 바람. 사신수 넷은 네 제단에 맞춰 하나씩 */
window.V38.elm={hi:.4,lo:.25}; // 상성: 이기는 원소로 치면 피해 +40%, 지는 원소로 치면 -25% (섞이던 때의 1.5/0.7 과 전체 차이가 같도록 맞춘 값)
window.V38.elems={
  ppul:[0,0,6,4],leaf:[7,0,0,3],pond:[0,10,0,0],vine:[7,0,0,3],swamp:[4,6,0,0],fang:[8,0,0,2],sand:[0,0,3,7],brook:[2,8,0,0],
  dusk:[0,0,9,1],ember:[0,0,10,0],rock:[10,0,0,0],coal:[0,0,6,4],lord:[0,0,10,0],lion_green:[7,3,0,0],lion_red:[0,0,9,1],lion_tawny:[6,0,0,4],
  lion_gold:[0,0,2,8],dino_red:[0,0,7,3],dino_blue:[3,7,0,0],dino_brown:[8,0,0,2],dino_yellow:[4,0,0,6],wavecrest:[0,8,2,0],flamecrest:[0,0,8,2],suncrest:[0,0,3,7],
  ashcrest:[0,0,2,8],leafcrest:[8,0,0,2],emberhorn:[0,0,8,2],jadehorn:[6,4,0,0],silverhorn:[3,0,0,7],tidehorn:[3,7,0,0],apricot_pig:[10,0,0,0],wyvern:[0,0,10,0],
  goldboar:[0,0,0,10],horned_boar:[0,0,0,10],greenboar:[10,0,0,0],mammoth:[0,10,0,0],spotted_pig:[0,0,0,10],silver_pig:[0,10,0,0],brownboar:[8,0,0,2],cerulean_frill:[0,8,2,0],
  cinder_frill:[0,0,6,4],gold_frill:[0,0,3,7],ruby_frill:[0,0,8,2],fern_frill:[7,3,0,0],ruby_cragdragon:[0,0,9,1],jade_cragdragon:[6,4,0,0],silver_cragdragon:[2,0,0,8],river_cragdragon:[1,9,0,0],
  hyeonmu:[10,0,0,0],baekho:[0,10,0,0],jujak:[0,0,10,0],cheongryong:[0,0,0,10],ttungtti:[7,0,0,3],tongtong:[3,7,0,0],ppangppang:[0,0,3,7],mallang:[0,0,6,4],
  tosil:[0,6,4,0],snowbull:[2,0,0,8],frostleaf:[2,8,0,0],snowcrest:[0,0,3,7],snowbird:[3,7,0,0],frostmane:[0,7,3,0],frostneck:[3,7,0,0],icegator:[2,8,0,0],
  frosthorn:[1,9,0,0],snowtiger:[0,0,1,9],steamback:[0,10,0,0],aurorabird:[0,6,4,0],glowtail:[6,4,0,0],moonear:[0,10,0,0],gloombeak:[0,7,3,0],shadefang:[0,4,6,0],
  starhorn:[2,8,0,0],moonmane:[0,0,3,7],fossilcrest:[7,0,0,3],amberneck:[0,0,6,4],magmahorn:[0,0,10,0],boltfang:[0,0,2,8],primelion:[10,0,0,0],cloudsheep:[0,0,3,7],
  bloomhare:[0,0,7,3],cloudcrest:[0,0,1,9],pearlneck:[7,3,0,0],skyfang:[2,8,0,0],goldhorn:[4,0,0,6],dawnwing:[0,0,8,2],sunmane:[0,0,4,6],icelord:[1,9,0,0],
  taesan:[9,0,0,1],taesan2:[7,0,0,3],taesan3:[0,0,8,2],byeorak:[2,0,0,8],byeorak2:[2,8,0,0],byeorak3:[0,0,2,8],geumeum:[0,4,6,0],geumeum2:[0,6,4,0],
  geumeum3:[0,0,9,1]};
/* ----- 만드는 장비 (01-02, 할 일 0-78. 쓰는 곳 v38_forge.js) -----
   장비는 두 갈래다. 「보통」은 퀘스트와 상점에서 얻고 만들 수 없다(keep 의 것). 「제작」은 만들기로만 얻고 같은 레벨의 보통 것보다 15~20% 세다(make 의 것).
   make: [종류, 장비, 레벨, 힘(v. 낮춘 뒤의 값 그대로. 0 이면 바꾸지 않는다), 재료, 스톤]. 재료는 흔한 것 하나, 그 레벨의 귀한 것 하나(, 강화석)
   tier: 귀한 재료. [짐승의 레벨부터, 재료]. 땅마다 가장 드물게 나오는 짐승이 떨어뜨린다. rate: 짐승 한 마리를 잡을 때마다 평균으로 나오는 수. 부족의 땅에서도 레벨만 맞으면 나온다 */
V38.mk={tier:[[8,'amber'],[16,'sandglass'],[21,'frost'],[28,'iceshard'],[38,'aurorashard'],[44,'fossil'],[51,'starstone'],[57,'cloudwool'],[64,'bloomdew'],[76,'sungem']],rate:.078,
 keep:['wep:fangblade','wep:galespear','wep:moonblade','wep:fossilblade','wep:skyspear','wep:g80','arm:drakemail','arm:galeplate','arm:auroramail','arm:starmail','arm:g65'],
 make:[
 ['wep','blade',12,16,{flint:5,amber:4,ore:3},300],['wep','sunspear',18,20,{bone:7,sandglass:5,ore:5},600],['wep','icicle',24,23,{tusk:4,frost:5,ore:6},1000],['wep','glacieraxe',32,28,{flint:5,iceshard:5,ore:8},2600],['wep','auroraspear',42,34,{bone:8,aurorashard:5,ore:10},6000],['wep','staraxe',52,40,{flint:6,starstone:5,ore:12},14000],['wep','g65',65,50,{down:10,bloomdew:5,ore:14},20000],['wep','sunblade',78,62,{tusk:5,sungem:5,ore:16},40000],['wep','g95',95,74,null,0],['wep','g110',110,88,null,0],
 ['wep','byeorak_a',18,21,null,0],['wep','byeorak_b',36,31,null,0],['wep','byeorak_c',52,41,null,0],['wep','byeorak_d',90,75,null,0],['wep','godspear',30,27,null,0],
 ['arm','scale',12,14,{scale:7,amber:4,ore:3},300],['arm','sandplate',18,17,{scale:8,sandglass:5,ore:5},600],['arm','icemail',24,20,{hide:8,frost:5,ore:6},1000],['arm','glacierplate',32,24,{hide:9,iceshard:5,ore:8},2600],['arm','fossilmail',45,31,{bone:9,fossil:5,ore:10},7000],['arm','skymail',58,39,{down:10,cloudwool:5,ore:12},14000],['arm','g80',78,53,{hide:10,sungem:5,ore:16},40000],['arm','sunmail',88,60,null,0],['arm','g95',95,65,null,0],['arm','g110',110,78,null,0],
 ['arm','furcoat',22,18,{hide:8,down:5,frost:3},850],['arm','taesan_a',18,18,null,0],['arm','taesan_b',36,26,null,0],['arm','taesan_c',52,36,null,0],['arm','taesan_d',90,67,null,0],['arm','godmail',30,23,null,0],
 ['hat','horn',12,0,{horn:5,amber:2},200],['hat','sand',18,0,{horn:5,sandglass:3},400],['hat','fur',24,0,{hide:5,frost:3},700],['hat','glacier',32,0,{horn:6,iceshard:3},2000],['hat','fossil',45,0,{bone:6,fossil:3},5000],['hat','sky',58,0,{down:7,cloudwool:3},9000],['hat','g80',78,0,{horn:6,sungem:4},24000],
 ['shoe','horn',12,0,{hide:5,amber:2},200],['shoe','sand',18,0,{scale:5,sandglass:3},400],['shoe','fur',24,0,{down:5,frost:3},700],['shoe','glacier',32,0,{scale:7,iceshard:3},2000],['shoe','fossil',45,0,{hide:6,fossil:3},5000],['shoe','sky',58,0,{scale:8,cloudwool:3},9000],['shoe','g80',78,0,{hide:8,sungem:4},24000],
 ['acc','warmcharm',12,0,{hide:5,amber:3},200],['acc','steamshell',18,0,{scale:7,sandglass:4},500],['acc','frostcloak',20,0,{down:5,frost:4},600],['acc','glacierring',28,0,{bone:8,iceshard:5},2600],['acc','aurorafeather',42,0,{down:9,aurorashard:5},6000],['acc','fossilfang',45,0,{tusk:4,fossil:5},6000],['acc','starring',52,0,{bone:9,starstone:5},14000],['acc','skyfeather',58,0,{down:10,cloudwool:5},14000],['acc','g65',65,0,{horn:8,bloomdew:5},20000],['acc','g80',78,0,{horn:9,sungem:6},40000]]};
