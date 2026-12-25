/* v3.8 의 숫자와 글. 코드는 src/patches/v38_*.js */
window.V38={
 /* 싸움에 들어가는 장면 (밀리초). [「!」가 뜨고 둘레가 어두워진다, 발톱 자국이 검게 덮는다, 깜깜하다, 싸움터가 드러난다]
    wild 보통 싸움, fast 자동으로 돌아다니며 알아서 싸울 때, boss 보스, back 지도로 돌아올 때 걷히는 시간. null 이면 예전처럼 바로 들어간다 */
 enc:{wild:[390,240,140,360],fast:[230,150,80,240],boss:[600,300,820,480],back:300},
 /* 펫 탑승서. n 이름, d 탈 수 있는 무리, lv 나루의 레벨, step 펫을 타고 걸을 걸음, win 탄 채로 이길 싸움, pets 이 등급부터 탈 수 있는 펫('*' 은 나머지 모두), show 창에 먼저 보여 줄 펫
    old: 이 레벨이나 걸음을 넘은 저장은 예전부터 하던 것으로 보고 걸음과 싸움 조건을 채운 것으로 친다 */
 ride:{old:{lv:10,steps:400},tiers:[
  {n:'초급 탑승서',d:'사자와 공룡',lv:5,show:['lion_tawny','dino_yellow','lion_green','vine','ttungtti'],
   pets:['lion_green','lion_red','lion_tawny','lion_gold','moonmane','primelion','vine','dino_red','dino_blue','dino_brown','dino_yellow','frostneck','amberneck','ttungtti','tongtong','ppangppang','mallang','tosil']},
  {n:'중급 탑승서',d:'호랑이, 타조, 악어, 멧돼지',lv:15,step:300,show:['fang','flamecrest','swamp','sand'],
   pets:['fang','sand','brook','dusk','snowtiger','shadefang','boltfang','wavecrest','flamecrest','suncrest','ashcrest','leafcrest','snowcrest','fossilcrest','swamp','icegator','apricot_pig','spotted_pig','silver_pig','brownboar','goldboar','horned_boar','greenboar']},
  {n:'고급 탑승서',d:'들소, 거북, 용, 나머지 모두',lv:30,win:20,show:['silverhorn','rock','steamback','aurorabird'],pets:'*'}]}
};
