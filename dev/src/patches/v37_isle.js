/* ---------- v3.7 태고의 섬 ----------
   새 석상(또는 바람 뿔피리, 메뉴의 「마을 이동」)으로 가는 세 번째 땅. 선착장과 거인의 들은 싸움이 없고, 그 너머 태고의 밀림(Lv36~), 별똥별 분지(Lv42~), 땅속 깊은 굴(Lv47~)은 다 키운 뒤에 가는 곳이다.
   지형은 data/world3.js, 이름과 값은 data/v37_data.js 의 zones·nodes·fly. 앞의 두 대륙과 같은 칸 배열의 아래쪽(y 가 C3Y 이상)에 있다.
   저장: S.fl 의 c_(상자) h_(숨은 곳) g_(캐는 자리) sk_i_*(부탁으로 센 수) fb_/fk_(필드 보스) bw_ 없음, S.sq.i_* 부탁, S.fl.met 별똥돌을 두드린 날짜 */
// 대륙 지도 그림은 갈 때 한 번만 읽는다 (n: 'world2', 'world3')
const WNL={};function loadWn(n){if(n=='world2')return loadW2();if(n!='world3'||!C3)return Promise.resolve();return WNL[n]||(WNL[n]=new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;TEXV++;miniKey='';r()};i.onerror=()=>{WNL[n]=null;r()};i.src=C3.img}))}
const PIL37=new Set,MET37=C3?C3.meteor[1]*LAND.w+C3.meteor[0]:-1;if(C3)for(const[x,y]of C3.pillars||[])PIL37.add(y*LAND.w+x);
if(C3)Object.assign(ZEL,{primal:'땅',starfall:'바람',abyss:'불'});
{const k0=lkind;lkind=function(x,y){if(!isC3(y))return k0(x,y);const f=lfl(x,y),r=lh(x,y,3),low=[[1,1],[2,2],[1,2],[2,1],[1,0],[0,1]].some(([a,b])=>LAND.m[y-b]?.[x-a]===4||LAND.m[y-b]?.[x-a]===22); // 길을 가리는 자리에는 낮은 것만
 if(low&&(f=='Y'||f=='y'))return r<.42?'o_boulder_moss':r<.9?'o_fern':'o_rock_small_moss';
 if(f=='Y')return r<.26?'o_tree_primal':r<.5?'o_fern_giant':r<.64?cu36('palm','tree_p'):r<.76?'o_tree_n':r<.92?'o_boulder_moss':'o_fern';
 if(f=='z'||f=='Z')return r<.34?'o_crystal_star':r<.58?'o_crag_star':r<.84?'o_boulder_star':'o_tree_dry_star';
 if(f=='b')return r<.6?cu36('palm','tree_p'):'o_boulder';if(f=='l')return cu36('rock_lava','boulder');
 return r<.2?'o_tree_primal':r<.42?'o_fern_giant':r<.62?cu36('palm','tree_p'):r<.88?'o_boulder_moss':'o_fern'}}
{const o0=objL;objL=function(c,M,t,x,y,cx,cy,sc){if(!isC3(y)||B)return o0(c,M,t,x,y,cx,cy,sc);
 if(t==1){const n=lkind(x,y);A(c,n,cx,cy,sc*((n=='o_tree_primal'?.8:n=='o_crystal_star'?.8:.72)+lh(x,y,5)*.26),lh(x,y,7)>.5);return}
 if(t==6){const st=zkey(x,y)=='starfall';A(c,st?'o_cliff_b_star':CUST.o_cliff_a?'o_cliff_a':'o_crag',cx,cy,sc*(.8+lh(x,y,5)*.2));return}
 if(t==15)return A(c,'o_totem_moss',cx,cy,sc*OBJS[15]);if(t==9)return A(c,'o_statue_moss',cx,cy,sc*OBJS[9]);
 return o0(c,M,t,x,y,cx,cy,sc)}}
{const c0=caveMouth;caveMouth=function(cx,cy,door){return door=='abyss_d'?A(g,CUST.o_cave_mouth?'o_cave_mouth':'o_cave_mouth_wind',cx,cy,1.1):c0(cx,cy,door)}}
{const t0=landTile;landTile=function(L,M,x,y,cx,cy,tm){if(!isC3(y))return t0(L,M,x,y,cx,cy,tm);const t=LAND.m[y]?.[x]??3,f=lfl(x,y),K=y*LAND.w+x;
 if(PIL37.has(K)){L.push({d:x+y,f:()=>A(g,'o_pillar_giant',cx,cy+4,1.1,lh(x,y,14)>.5)});return}
 if(t==3||t==22||DOORAT.has(K))return t0(L,M,x,y,cx,cy,tm);const fl=lh(x,y,14)>.5,ox=(lh(x,y,12)-.5)*22,oy=(lh(x,y,13)-.5)*9;
 if(t==2){const h=lh(x,y,9);if(h<.5)L.push({d:x+y,f:()=>A(g,h<.16?'o_fern':h<.3?'o_grass_tall':'o_tuft',cx+ox,cy+oy,h<.16?.8:1.1,fl)});return}
 if(t==0){const h=lh(x,y,11),s=f=='z'||f=='Z',n=s?(h<.05?'o_rock_small_star':h<.058?'o_crystal_star':null):f=='y'||f=='Y'?(h<.05?'o_flower':h<.08?'o_rock_small_moss':h<.13?'o_grass_tall':null):null;if(n)L.push({d:x+y-.3,f:()=>A(g,n,cx+ox,cy+oy,n=='o_crystal_star'?.5:1,fl)});return}
 if(t==4)return;
 if(t==6&&!(lwalk(x+1,y)||lwalk(x-1,y)||lwalk(x,y+1)||lwalk(x,y-1)||lh(x,y,15)<.3))return;
 const jit=t==1||t==6,jx=jit?(lh(x,y,16)-.5)*22:0,jy=jit?(lh(x,y,17)-.5)*10:0;L.push({d:x+y,f:()=>objL(g,M,t,x,y,cx+jx,cy+jy,1.3)})}}
// 섬의 사물: 큰 뼈, 머리뼈, 별똥돌
{const o0=obDraw;obDraw=function(c,n,x,y,tm){if(n.ob!='art37')return o0(c,n,x,y,tm);const a=reduce?.6:.5+.5*Math.sin(tm/600);if(n.glow){c.save();c.globalAlpha=.3+.35*a;const q=c.createRadialGradient(x,y-18,6,x,y-18,74);q.addColorStop(0,n.glow);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(x-80,y-96,160,160);c.restore()}A(c,n.art,x,y+4,n.s||1);if(n.n)label(c,n.n,x,y-(n.hy||80))}}

/* ----- 부탁 셋 ----- */
if(C3)Object.assign(SQ,{
 i_bone:{who:'뼈 학자 마루한',t:'태고의 뼈 5개',ask:['마루한: 이 섬의 짐승들은 아주 옛날 모습 그대로란다. 뼈를 보면 알 수 있지.','마루한: 밀림의 반짝이는 자리에서 태고의 뼈 다섯 개만 캐다 주겠니?'],end:['마루한: 놀라워! 우리 할아버지의 할아버지 때보다 훨씬 오래된 뼈야.','마루한: 답례로 별 조각을 주마. 대장장이라면 이걸로 장비를 더 단단하게 벼릴 수 있단다.'],prog:mq('fossil',5),pay:mp('fossil',5),rw:{sh:3000,mat:[['starstone',4]]}},
 i_primal:{who:'망보기 솔개',t:'태고의 밀림에서 짐승 12마리 물리치기',kz:'primal',ask:['솔개: 밀림 짐승들이 야영지까지 내려와 잠을 못 자겠어.','솔개: 열두 마리만 쫓아 줘. 네 실력이면 할 수 있을 거야.'],end:['솔개: 이제 두 다리 뻗고 자겠네! 약속한 거야.'],prog:kq('i_primal',12),rw:{sh:3500,item:[['elixir',5]],egg:[2]}},
 i_star:{who:'별지기 하람',t:'별 조각 6개',ask:['하람: 저 구덩이는 내가 태어나던 해에 별이 떨어진 자리래.','하람: 별에서 온 돌 여섯 개만 모아 주면, 별빛으로 만든 고리를 줄게.'],end:['하람: 귀에 대면 아주 먼 곳의 소리가 들려… 고마워. 이건 네 거야.'],prog:mq('starstone',6),pay:mp('starstone',6),rw:{sh:5000,gear:[['acc','starring']]}}});

/* ----- 사람과 물체 놓기 ----- */
if(C3&&W34.ok){const H=k=>[C3.hubs[k].x,C3.hubs[k].y],[bx,by]=C3.start,rest=async t=>{healAll();snd('heal');await talk([t]);save();hud()};
 const who=(key,name,k,at,f,hide)=>{PALS[key]={k,skin:'#d9a57c',fur:'#6f9a5a',spot:'#f7eeda',hair:'#3a2418'};return addNpc34(key,name,key,at,f,hide)};
 // 새 석상
 {const[x,y]=C3.statue,to=at36(x+2,y+2)||C3.start;if(V36.fly.isle){T36.fly.isle={to,at:[x,y]};T36.fly.isle.npc=addOb('fly_isle','fly36','섬의 새 석상',[x,y],async function(){const id=await flyPick('isle');if(id)await flyTo(id)},{stat:1,tall:96,hy:120,fly:'isle'})}}
 who('i_shop','상인 너울','shop',at36(bx+5,by-3),()=>shop34('isle'));
 who('i_heal','약초꾼 이끼','healer',at36(bx-4,by+2),()=>rest('이끼의 천막에서 쓴 약초물을 마셨다. 나루와 동료들이 모두 기운을 되찾았다!'));
 who('i_smith','대장장이 돌망치','guard',at36(bx+6,by+3),()=>forgeWin('돌망치'));
 who('i_box','조련사 버들','trainer',at36(bx-2,by+7),async()=>{for(;;){log('버들: 여기 짐승들은 덩치가 커서 정도 크단다. 무엇을 도와줄까?');const i=await choose(['펫을 맡기거나 데려간다','펫 육성 (먹이, 진화)','섬 이야기를 듣는다','나간다']);if(i==0)await boxWin('버들');else if(i==1){await raiseWin(S.act);mode='talk';ui()}else if(i==2)await talk(['버들: 선착장 동쪽 길을 따라가면 태고의 밀림이야. Lv36은 넘어야 해.','버들: 밀림 너머 별똥별 분지는 Lv42, 땅속 깊은 굴은 Lv47부터 가렴.','버들: 거인의 들에는 주마다 다른 거대 보스가 온단다. 작은 토벌도 있으니 겁먹지 말고 가 봐.']);else break}});
 const[cx,cy]=H('primalcamp'),[sx,sy]=H('crater');
 who('i_prof','뼈 학자 마루한','elder',at36(cx-3,cy-3),async()=>{if(!await sqTalk('i_bone'))await rest('마루한의 천막에서 잠깐 눈을 붙였다. 모두 기운을 되찾았다!')});
 who('i_scout','망보기 솔개','hunter',at36(cx+4,cy+3),async()=>{if(!await sqTalk('i_primal'))await rest('솔개가 나눠 준 구운 고기를 먹었다. 모두 기운을 되찾았다!')});
 who('i_star','별지기 하람','healer36',at36(sx-3,sy+3),async()=>{if(!await sqTalk('i_star'))await rest('하람이 별빛에 우린 차를 내주었다. 모두 기운을 되찾았다!')});
 // 풍경과 숨은 곳
 const art=(k,name,at,o,f)=>addOb(k,'art37',name,at,f,{tall:o.hy||80,c3:1,...o}),[mx,my]=C3.meteor,[ox,oy]=H('bonecape'),[gx,gy]=H('oldgrove');
 art('i_meteor','별똥돌',[mx,my],{art:'o_meteor',s:1.6,hy:150,glow:'rgba(150,130,255,.9)'},async function(){const t0=today();if(S.fl.met===t0)return talk(['별똥돌이 낮게 웅웅거린다. 오늘은 더 떨어질 조각이 없어 보인다. 내일 다시 오자.']);S.fl.met=t0;const n=ri(1,3);snd('level');await talk(['하늘에서 떨어진 커다란 돌이다. 가만히 두드리자 맑은 소리가 나며 조각이 떨어졌다.','얻은 것: '+rwd({mat:[['starstone',n]]})]);save();hud()});
 art('h_ribs','커다란 갈비뼈',at36(ox+1,oy+1),{art:'o_bone_ribs',s:1.45,hy:124,rw:{mat:[['fossil',5]]},say:['바닷가에 산만 한 짐승의 갈비뼈가 솟아 있다.','뼈 사이에 들어가 보니 배 속만큼이나 넓다.']},function(){return hideFind(this)});
 art('h_skull','고대 짐승의 머리뼈',at36(gx+1,gy+1),{art:'o_bone_skull',s:1.35,hy:78,rw:{sh:2000,mat:[['core',1]]},say:['태초의 숲 한가운데 머리뼈가 누워 있다. 눈구멍에서 꽃이 자란다.','이빨 하나가 아직도 날카롭게 빛난다.']},function(){return hideFind(this)});
 for(const[k,at,o]of[['h_wave',zspot('isle',.06),{rw:{sh:900,mat:[['shell',5]]},say:['모래톱에 먼 바다에서 떠내려온 통나무배가 묻혀 있다.','배 바닥에 조개껍데기로 만든 돈이 그대로 있다.']}],['h_giantfoot',zspot('primal',.55),{heal:1,rw:{mat:[['giantheart',1]]},say:['거인의 발자국이다! 빗물이 고여 작은 연못이 되었다.']}],['h_wish',zspot('starfall',.93),{rw:{egg:[3]},say:['별똥별이 떨어진 자리마다 돌이 둥글게 놓여 있다. 누군가 소원을 빈 모양이다.','돌 한가운데에 반짝이는 알이 놓여 있다.']}]])addOb(k,'spot','',at,function(){return hideFind(this)},{...o,c3:1});
 for(const[k,z,fr,rw]of[['c_isle0','isle',.35,{sh:1500,item:[['elixir',2]]}],['c_primal0','primal',.22,{sh:2200,mat:[['fossil',4]]}],['c_primal1','primal',.8,{sh:2000,item:[['elixir',3]],mat:[['starstone',1]]}],['c_starfall0','starfall',.3,{sh:3000,mat:[['starstone',4]]}],['c_starfall1','starfall',.7,{sh:3000,mat:[['core',1],['moonshard',4]]}]])addOb(k,'chest','보물상자',zspot(z,fr),function(){return chestOpen(this)},{c3:1,rw,hide(){return!!S.fl[this.v34]}});
 if(MAPS.abyss){const M=MAPS.abyss;addOb('c_abyss','chest','보물상자',cspot(M,29,11),function(){return chestOpen(this)},{c3:1,M,rw:{sh:6000,mat:[['starstone',6],['core',2]],gear:[['arm','starmail']]},hide(){return!!S.fl[this.v34]}});
  [['starstone','#c79bff',8,12],['fossil','#ffe2b0',15,5],['starstone','#c79bff',23,10],['fossil','#ffe2b0',26,12]].forEach(([m,c,x,y],i)=>addOb('g_abyss'+i,'node','',cspot(M,x,y),function(){return nodeTake(this)},{c3:1,M,m,c,z:'abyss',hide(){return!nodeOn(this)}}))}
 // 필드 보스 (앞의 대륙의 업적 수에 섞이지 않게 여기서 따로 세운다)
 (V37.fboss||[]).forEach((z,i)=>{if(!MAPS[z]||!MAPS[z].enc)return;const at=zspot(z,.46+.14*i);if(!at)return;const{id}=fbMake(z),n={x:at[0],y:at[1],n:'거대한 '+SP[id].n,mon:id,ms:1.55,f:()=>fbTalk(z),hide:()=>!fbUp(z),v34:'fbz_'+z};LNPC.push(n);W34.npc[n.v34]=n});
 LCRIT.push(['fossilcrest',bx+6,by+9,3],['fossilcrest',cx-6,cy+5,1],['amberneck',cx+8,cy-7,2])}

/* ----- 섬에 있을 때의 목표, 화살표, 자동 진행 ----- */
const isleGoal=()=>S.hero.lv<34?'[태고의 섬] 거인의 들에서 작은 토벌에 도전해 보자. 밀림은 Lv36을 넘긴 뒤에.':'[태고의 섬] 거인의 들에서 거대 보스에 도전하고, 밀림과 별똥별 분지를 탐험하자.';
{const g0=goal;goal=function(){return C3&&S.fl&&inC3()?isleGoal():g0()}}
{const l0=landGuide;landGuide=function(){if(!inC3())return l0();const M=MAPS[S.map];return M.land?W34.npc.giant37||null:M.exits[0]||null}}
{const m0=marks;marks=function(){const o=m0();if(C3&&inC3())for(const[k]of[...o])if(!LNPC.some(n=>n.n==k&&isC3(n.y)))o.delete(k);return o}}
{const z0=aqZone;aqZone=function(){if(!C3||!inC3())return z0();const lv=S.hero.lv;return Object.keys(MAPS).filter(k=>aqOpen(k)&&contOf(mapY(k))==3&&MAPS[k].enc.lv[0]<=lv+1).sort((a,b)=>MAPS[b].enc.lv[1]-MAPS[a].enc.lv[1])[0]||'primal'}}
// 섬의 공기: 밀림에는 떠다니는 홀씨, 분지에는 피어오르는 별가루
const AIR37=[];function air37(tm){const Z=S.map,k=Z=='primal'?1:Z=='starfall'?2:Z=='abyss'?3:0;if(!k||reduce)return;const n=k==1?16:26;while(AIR37.length<30)AIR37.push([Math.random(),Math.random(),Math.random()]);g.save();g.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){const[a,b,c]=AIR37[i],q=((tm/(9000+c*9000)+b)%1),x=((a*W+Math.sin(tm/1700+i)*26-cam.x*ZM*.25)%W+W)%W,y=H*(1.05-q*1.15),al=Math.sin(q*Math.PI)*(k==1?.5:.8),r=k==1?1.8+c*1.6:1+c*1.8;g.fillStyle=k==1?`rgba(190,240,120,${al})`:k==2?`rgba(${c>.5?'170,220,255':'214,170,255'},${al})`:`rgba(255,${120+c*80|0},40,${al})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.restore()}
{const d0=drawMap;drawMap=function(tm){d0(tm);if(C3)air37(tm)}}
// 눈 나라 사람들의 새 그림(npcs/elder36 …)도 패키지로 받을 수 있게 이름을 올려 둔다
if(typeof WHO36=='object')for(const k in WHO36)if(!NPC0[k])NPC0[k]=NPC0[WHO36[k][0]]||k;
// 새 소식: 처음 한 번만 알린다
{const b0=boot;boot=function(){const r=b0();if(C3&&V37.giant&&news36()&&S.pets.length&&!S.fl.c3tip){const say=()=>{if(S.fl.c3tip)return;if(mode!='map'||pending||B||!$('toast').hidden||(C2&&S.fl.n4==null&&!S.fl.n4tip))return setTimeout(say,1500);S.fl.c3tip=1;toast('이제 밤이 온다. 밤에만 나오는 짐승도 있다!\n이번 주 거대 보스에게는 메뉴의 「이벤트 → 이벤트 도전」에서 바로 갈 수 있다.',7000)};setTimeout(say,5200)}return r}}
