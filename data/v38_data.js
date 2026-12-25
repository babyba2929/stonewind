/* v3.8 의 숫자와 글. 코드는 src/patches/v38_*.js */
window.V38={
 /* 싸움에 들어가는 장면 (밀리초). [「!」가 뜨고 둘레가 어두워진다, 발톱 자국이 검게 덮는다, 깜깜하다, 싸움터가 드러난다]
    wild 보통 싸움, fast 자동으로 돌아다니며 알아서 싸울 때, boss 보스, back 지도로 돌아올 때 걷히는 시간. null 이면 예전처럼 바로 들어간다 */
 enc:{wild:[390,240,140,360],fast:[230,150,80,240],boss:[600,300,820,480],back:300},
 /* 부족 명성. pt 한 번에 오르는 명성, ranks 등급 {at 명성, n 이름, d 좋은 점, rw 한 번 받는 선물}, sale 이 등급부터 상점 물건이 off 만큼 싸다 */
 fame:{pt:{win:1,ask:20,hunt:20,boss:50,giant:30,day:30,story:20},sale:{rank:4,off:.1},ranks:[
  {at:0,n:'떠돌이',d:''},
  {at:50,n:'새내기 사냥꾼',d:'초급 탑승서',rw:{sh:200,item:[['big',2]]}},
  {at:300,n:'믿음직한 사냥꾼',d:'중급 탑승서',rw:{sh:600,item:[['honey',2]],egg:[1]}},
  {at:1000,n:'부족의 용사',d:'고급 탑승서',rw:{sh:2000,egg:[2]}},
  {at:2500,n:'부족의 영웅',d:'상점 물건 10% 싸게',rw:{sh:6000,egg:[2,2]}},
  {at:5000,n:'돌바람의 전설',d:'온 부족이 우러러본다',rw:{sh:15000,egg:[3]}}]},
 /* 펫 탑승서. n 이름, d 탈 수 있는 무리, rank 받을 수 있는 부족 명성 등급, pets 이 등급부터 탈 수 있는 펫('*' 은 나머지 모두), show 창에 먼저 보여 줄 펫 */
 ride:{tiers:[
  {n:'초급 탑승서',d:'사자와 공룡',rank:1,show:['lion_tawny','dino_yellow','lion_green','vine','ttungtti'],
   pets:['lion_green','lion_red','lion_tawny','lion_gold','moonmane','primelion','vine','dino_red','dino_blue','dino_brown','dino_yellow','frostneck','amberneck','ttungtti','tongtong','ppangppang','mallang','tosil']},
  {n:'중급 탑승서',d:'호랑이, 타조, 악어, 멧돼지',rank:2,show:['fang','flamecrest','swamp','sand'],
   pets:['fang','sand','brook','dusk','snowtiger','shadefang','boltfang','wavecrest','flamecrest','suncrest','ashcrest','leafcrest','snowcrest','fossilcrest','swamp','icegator','apricot_pig','spotted_pig','silver_pig','brownboar','goldboar','horned_boar','greenboar']},
  {n:'고급 탑승서',d:'들소, 거북, 용, 나머지 모두',rank:3,show:['silverhorn','rock','steamback','aurorabird'],pets:'*'}]},
 /* 펫 기술. 모든 펫은 공격과 방어를 할 줄 알고, 나머지는 여기 있는 공통 기술을 배운다. n 이름, d 한 줄 설명, p 값, bk 기술서의 물건 이름표, auto 저절로 되는 기술, q 상점에서 열리는 퀘스트 {t 글, f 세는 것, n 수}
    k: m 위력, x 때리는 횟수, all 적 모두, miss 빗나갈 확률, h 회복, fx 상태 이상, up 다음 공격이 몇 배, p 저절로 될 확률. max 한 마리가 배우는 수, gift 예전부터 키우던 펫이 있으면 주는 기술서 */
 skills:{max:4,gift:['double','sweep','deadly','guard'],list:{
  double:{n:'더블공격',d:'같은 상대를 두 번 때린다',p:600,bk:'bk_drain',k:{m:.8,x:2}},
  sweep:{n:'휩쓸기',d:'적 모두를 한꺼번에 때린다',p:1500,bk:'bk_storm',k:{m:.8,all:1}},
  deadly:{n:'일격필살',d:'아주 세게 때린다. 가끔 빗나간다',p:1500,bk:'bk_mega',k:{m:2.6,miss:.22}},
  lick:{n:'상처 핥기',d:'가장 다친 우리 편의 HP를 채운다',p:800,bk:'bk_mend',k:{h:.35}},
  guard:{n:'충견 진돗개',d:'나루가 맞을 것을 절반은 대신 맞는다',p:2000,bk:'bk_wall',auto:1,k:{p:.5}},
  bash:{n:'박치기',d:'때리고 가끔 기절시킨다',p:1000,bk:'bk_stun',k:{m:1.15,fx:'stun'},q:{t:'싸움 100번 이기기',f:'win',n:100}},
  charge:{n:'기 모으기',d:'한 번 쉬고, 다음 공격이 세 배로 아프다',p:1000,bk:'bk_up',k:{up:3},q:{t:'투기장에서 3명 이기기',f:'arena',n:3}},
  counter:{n:'반격',d:'맞으면 가끔 바로 되받아친다',p:2000,bk:'bk_weak',auto:1,k:{p:.4,m:.9},q:{t:'사냥꾼의 의뢰 5번 끝내기',f:'hunt',n:5}}}}
};
/* 기술서를 새 기술에 맞춘다: 물건 이름표(bk_*)는 그대로 두고 가르치는 기술만 바꾼다. 없어진 기술서(맹독, 자장가, 껍질)는 비슷한 것으로 바꿔 준다. 상점에서는 「펫 기술 상점」만 판다 */
(()=>{const A=window.V35,K=window.V38.skills;if(!A||!K)return;const N={bk_poison:'bk_stun',bk_sleep:'bk_stun',bk_brk:'bk_mega'},fix=o=>{if(!o||typeof o!='object')return;if(Array.isArray(o)&&typeof o[0]=='string'&&N[o[0]])o[0]=N[o[0]];for(const v of Object.values(o))fix(v)};
 A.books={};for(const k in K.list){const s=K.list[k];A.books[s.bk]={n:`기술서 「${s.n}」`,book:[s.n,'s_'+k],p:0}}A.bookShop={};if(A.fboss)A.fboss.books=['bk_stun','bk_up','bk_weak'];for(const k in A)if(k!='books'&&k!='fboss')fix(A[k])})();
