/* 돌바람 부족 v3.8 자료: 물의 부족 「물결 부족」 (2026-12-30). 물 원소를 고르면 여기서 시작한다. 코드는 dev/src/patches/v38_water.js, 함께 쓰는 틀은 v38_tribe.js
   기획은 dev/docs/기획_원소부족.md. 이야기 단계는 S.fl.f0 (0~8, 9 끝). 가이드 퀘스트의 보상은 data/v38_fire.js 의 gd, gxp 를 함께 쓴다 */
if(window.V38)V38.water={vil:'물너울',tribe:'물결 부족',pet:'neukdae_w',wins:3,need:3,herd:4,
 zones:{wa_beach:{n:'조개 모래벌',lv:[1,3],n0:[1,2],t:[['dotoram_w',5],['dungji_w',5],['gaegol_w',3],['dolpaeng_w',2]]},
  wa_coral:{n:'산호 숲',lv:[3,6],n0:[1,3],t:[['sorakong_w',4],['gaegol_w',3],['bamtol_w',4],['ttangkko_w',3],['sutneogul_w',.8]]},
  wa_cave:{n:'달물 굴',lv:[5,7],n0:[1,2],t:[['kongbat_w',4],['sorakong_w',4],['ttangkko_w',3],['bamnun_w',1]]},
  wa_cave2:{n:'달물 굴 안쪽',lv:[6,7],n0:[1,3],t:[['kongbat_w',4],['bamnun_w',2],['neurit_w',2]]}},
 rw:{hunt:{gear:[['wep','axe']],item:[['herb',3]]},dam:{item:[['big',1]],sh:60},otter:{sh:150,item:[['big',2]],gear:[['acc','fern']]},make:{mat:[['flint',4],['cord',2]],sh:60},axe:{sh:50},fc:{sh:60,item:[['herb',2]]},fv:{sh:80,item:[['big',1]]},spring:{sh:100,item:[['herb',3],['tonic',1]]},leave:{sh:100,item:[['big',2]],gear:[['wep','spear']]}},
 otter:{sp:'jogaesudal_w',lv:5,t:{hp:1.95,atk:.76}},sleeper:{sp:'dolmari_w',lv:7,t:{hp:2.4,atk:.93}},
 shop:{n:'망태',hi:'방금 건져 올린 물건이라 싱싱해요!',item:['herb','big','tonic'],wep:['axe','flintaxe'],arm:['hide','vinecoat']}};
// 물너울 음악 (사용자가 고른 시안 3, 밝은 왈츠). 만드는 법은 dev/tools/music/water_town.py. 파일 끝에 처음 0.8초를 덧붙여 두어 ls 부터 len 만큼 되풀이하면 이음매가 없다
if(window.V37&&V37.music&&V37.music.slots)V37.music.slots.water={n:'물너울',d:'물의 부족 마을',maps:['wa_vil'],file:'assets/music/water.mp3',tn:'물결 왈츠',ls:.1,len:81.81818};
