/* 돌바람 부족 v3.8 자료: 불의 부족 「잿불 부족」 (2026-12-29, 테스트판). 불 원소를 고르면 여기서 시작한다. 코드는 dev/src/patches/v38_fire.js
   기획은 dev/docs/기획_원소부족.md. S.fl.tr 부족, S.fl.f0 이야기 단계(0~8, 9 끝), S.fl.fw 첫 사냥에서 이긴 수 */
if(window.V38)V38.fire={vil:'불씨골',tribe:'잿불 부족',pet:'neukdae_f',wins:3,need:3,herd:4,
 zones:{fr_ash:{n:'잿빛 들',lv:[1,3],n0:[1,2],t:[['dotoram_f',5],['dungji_f',5],['gaegol_f',3],['dodomong_f',2]]},
  fr_creek:{n:'불씨 개울',lv:[3,6],n0:[1,3],t:[['ttangkko_f',4],['gaegol_f',3],['bamtol_f',4],['sorakong_f',3],['sutneogul_f',.8]]},
  fr_cave:{n:'불숨 굴',lv:[5,7],n0:[1,2],t:[['kongbat_f',4],['sorakong_f',4],['ttangkko_f',3],['bamnun_f',1]]},
  fr_cave2:{n:'불숨 굴 안쪽',lv:[6,7],n0:[1,3],t:[['kongbat_f',4],['bamnun_f',2],['dolmari_f',2]]}},
 rw:{hunt:{gear:[['wep','axe']],item:[['herb',3]]},stone:{item:[['big',1]],sh:60},glut:{sh:150,item:[['big',2]],gear:[['acc','fern']]},make:{mat:[['flint',4],['cord',2]],sh:60},axe:{sh:50},fc:{sh:60,item:[['herb',2]]},fv:{sh:80,item:[['big',1]]},mother:{sh:100,item:[['herb',3],['tonic',1]]},leave:{sh:100,item:[['big',2]],gear:[['wep','spear']]}},
 glut:{sp:'dolpaeng_f',lv:5,t:{hp:2.3,atk:.9}},mother:{sp:'ppulpung_f',lv:7,t:{hp:2.4,atk:.93}},
 // 가이드 퀘스트의 보상 (v38_guide.js). 경험치는 그 레벨에 필요한 것의 gxp 배
 gd:{wep:{item:[['herb',2]]},stat:{sh:50},cap:{sh:50,item:[['big',1]]},pet:{sh:30},arm:{item:[['herb',2]]},acc:{item:[['tonic',1]]},atk:{item:[['herb',2]]},gang:{sh:50},pat:{sh:30},auto:{sh:50},herb:{item:[['herb',2]]},aq:{sh:50}},gxp:.15,
 // 첫 불 지키기: 하루 한 번, 세 무리를 이어서 막는다. 내 레벨에 맞춰 나온다
 guard:{t:['kongbat_f','bamnun_f','dolmari_f','ppulpung_f','sutneogul_f'],n:[2,2,3],hp:.8,atk:.8,heal:.5,sh:40,rw:{mat:[['cinder',3]],item:[['big',2]]}},
 shop:{n:'보따리',hi:'재 묻은 물건이 더 튼튼한 법이지!',item:['herb','big','tonic'],wep:['axe','flintaxe'],arm:['hide','vinecoat']}};
// 불씨골 음악 (사용자가 고른 시안 2). 만드는 법은 dev/tools/music/fire_town.py. 파일 끝에 처음 0.8초를 덧붙여 두어 ls 부터 len 만큼 되풀이하면 이음매가 없다
if(window.V37&&V37.music&&V37.music.slots)V37.music.slots.fire={n:'불씨골',d:'불의 부족 마을',maps:['fr_vil'],file:'assets/music/fire.mp3',tn:'꺼지지 않는 불',ls:.1,len:86.4};
