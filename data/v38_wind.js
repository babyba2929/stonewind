/* 돌바람 부족 v3.8 자료: 바람의 부족 「깃바람 부족」 (2026-12-30). 바람의 원소를 고르면 여기서 시작한다. 코드는 dev/src/patches/v38_wind.js, 함께 쓰는 틀은 v38_tribe.js
   기획은 dev/docs/기획_원소부족.md. 이야기 단계는 S.fl.f0 (0~8, 9 끝). 가이드 퀘스트의 보상은 data/v38_fire.js 의 gd, gxp 를 함께 쓴다 */
if(window.V38)V38.wind={vil:'바람재',tribe:'깃바람 부족',pet:'neukdae_a',wins:3,need:3,herd:4,
 zones:{ai_hill:{n:'깃털 언덕',lv:[1,3],n0:[1,2],t:[['dungji_a',5],['dotoram_a',5],['dodomong_a',3],['gaegol_a',2]]},
  ai_cliff:{n:'메아리 벼랑',lv:[3,6],n0:[1,3],t:[['mungsil_a',4],['bamtol_a',4],['ppulpung_a',3],['neurit_a',3],['ttangkko_a',.8]]},
  ai_cave:{n:'휘파람 굴',lv:[5,7],n0:[1,2],t:[['kongbat_a',4],['ttangkko_a',4],['sorakong_a',3],['sutneogul_a',1]]},
  ai_cave2:{n:'휘파람 굴 안쪽',lv:[6,7],n0:[1,3],t:[['kongbat_a',4],['sutneogul_a',2],['ttangkko_a',2]]}},
 rw:{hunt:{gear:[['wep','axe']],item:[['herb',3]]},chime:{item:[['big',1]],sh:60},thief:{sh:150,item:[['big',2]],gear:[['acc','fern']]},make:{mat:[['flint',4],['cord',2]],sh:60},axe:{sh:50},fc:{sh:60,item:[['herb',2]]},fv:{sh:80,item:[['big',1]]},wind:{sh:100,item:[['herb',3],['tonic',1]]},leave:{sh:100,item:[['big',2]],gear:[['wep','spear']]}},
 thief:{sp:'sutneogul_a',lv:5,t:{hp:1.95,atk:.72}},sleeper:{sp:'bamnun_a',lv:7,t:{hp:2.8,atk:.8}},
 shop:{n:'보따리',hi:'바람 따라 여기저기 다니며 모은 물건이라오. 골라 보시오!',item:['herb','big','tonic'],wep:['axe','flintaxe'],arm:['hide','vinecoat']}};
// 바람재 음악 (시안 2). 만드는 법은 dev/tools/music/wind_town.py. 파일 끝에 처음 0.8초를 덧붙여 두어 ls 부터 len 만큼 되풀이하면 이음매가 없다
if(window.V37&&V37.music&&V37.music.slots)V37.music.slots.wind={n:'바람재',d:'바람의 부족 마을',maps:['ai_vil'],file:'assets/music/wind.mp3',tn:'바람개비 춤',ls:.1,len:75.78947};
