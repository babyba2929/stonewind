/* 돌바람 부족 v3.8 자료: 땅의 부족 「뿌리 부족」 (2026-12-30). 땅의 원소를 고르면 여기서 시작한다. 코드는 dev/src/patches/v38_earth.js, 함께 쓰는 틀은 v38_tribe.js
   기획은 dev/docs/기획_원소부족.md. 이야기 단계는 S.fl.f0 (0~8, 9 끝). 가이드 퀘스트의 보상은 data/v38_fire.js 의 gd, gxp 를 함께 쓴다 */
if(window.V38)V38.earth={vil:'뿌리터',tribe:'뿌리 부족',pet:'neukdae_e',wins:3,need:3,herd:4,
 zones:{ea_hill:{n:'도토리 언덕',lv:[1,3],n0:[1,2],t:[['dotoram_e',5],['dungji_e',5],['dodomong_e',3],['dolpaeng_e',2]]},
  ea_vale:{n:'버섯 골짜기',lv:[3,6],n0:[1,3],t:[['bamtol_e',4],['mungsil_e',4],['sorakong_e',3],['jogaesudal_e',3],['sutneogul_e',.8]]},
  ea_cave:{n:'뿌리 굴',lv:[5,7],n0:[1,2],t:[['kongbat_e',4],['ttangkko_e',4],['sorakong_e',3],['bamnun_e',1]]},
  ea_cave2:{n:'뿌리 굴 안쪽',lv:[6,7],n0:[1,3],t:[['kongbat_e',4],['bamnun_e',2],['dolmari_e',2]]}},
 rw:{hunt:{gear:[['wep','axe']],item:[['herb',3]]},sprout:{item:[['big',1]],sh:60},otter:{sh:150,item:[['big',2]],gear:[['acc','fern']]},make:{mat:[['flint',4],['cord',2]],sh:60},axe:{sh:50},fc:{sh:60,item:[['herb',2]]},fv:{sh:80,item:[['big',1]]},tree:{sh:100,item:[['herb',3],['tonic',1]]},leave:{sh:100,item:[['big',2]],gear:[['wep','spear']]}},
 otter:{sp:'jogaesudal_e',lv:5,t:{hp:1.95,atk:.76}},sleeper:{sp:'dolmari_e',lv:7,t:{hp:2.4,atk:.93}},
 shop:{n:'광주리',hi:'오늘 아침에 딴 버섯도 있단다. 천천히 골라 보렴!',item:['herb','big','tonic'],wep:['axe','flintaxe'],arm:['hide','vinecoat']}};
// 뿌리터 음악 (사용자가 고른 시안 2, 북이 주인공). 만드는 법은 dev/tools/music/earth_town.py. 파일 끝에 처음 0.8초를 덧붙여 두어 ls 부터 len 만큼 되풀이하면 이음매가 없다
if(window.V37&&V37.music&&V37.music.slots)V37.music.slots.earth={n:'뿌리터',d:'땅의 부족 마을',maps:['ea_vil'],file:'assets/music/earth.mp3',tn:'큰 나무의 북소리',ls:.1,len:77.14286};
