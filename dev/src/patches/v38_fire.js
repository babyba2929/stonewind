/* ---------- 불의 부족 「잿불 부족」 (12-29, 테스트판) ----------
   함께 쓰는 틀은 v38_tribe.js. 땅: fr_vil 불씨골, fr_ash 잿빛 들, fr_creek 불씨 개울, fr_cave·fr_cave2 불숨 굴. 「불의 땅」은 돌바람 대륙 남동쪽 바다의 섬이고, 새 석상이나 잿빛 들 물가의 배로 오간다. 자료는 data/v38_fire.js
   이야기 단계 S.fl.f0: 0 성년식 1 첫 사냥 2 불지기 3 불씨 돌 4 대장장이 5 개울의 먹보 6 불숨 굴 7 첫 불 되살리기 8 떠나기 9 끝. S.fl.fg 첫 불을 지킨 날 */
const FRD=window.V38&&V38.fire||null;
if(FRD&&LAND&&W34.ok){
const T=trMk&&{k:'f',id:'fire',p:'fr',el:'불',nm:'불의 부족',vil:FRD.vil,vm:'fr_vil',land:'불의 땅',D:FRD,pet:FRD.pet,home:[18,23],fly:[21,23],lose:[20,22],lost:'정신을 차려 보니 첫 불 곁이었다.',z1:'fr_ash',z2:'fr_creek',sm:'모루',maps:['fr_vil','fr_ash','fr_creek','fr_cave','fr_cave2'],base:{gr:'#a89a94',gr2:'#6a5c58',pc:'#8a5a4c',bgm:'grass',tx:['dirt','rock','cpath','lava']},doll:{skin:'#e8b58a',fur:'#c2573a',spot:'#f7eeda',hair:'#3a2418'},
 glow:'255,140,50',veil:'radial-gradient(ellipse at 50% 62%,#b4431c 0%,#5c1d10 45%,#1c0a08 100%)',rdy:[1,3,7,8],
 Z:{bush:[346,195],chief:[465,469],crack:[409,217],crag:[467,266],gate:[523,386],hearth:[433,405],inn:[446,413],pool:[431,341],rock:[219,114],sapling:[216,294],smith:[458,408],sprout:[158,136],store:[460,407],torch:[157,340],tree:[507,348]},
 P:{fr_elder:['족장 화롱',1],fr_smithman:['대장장이 모루',1.05],fr_keeper:['불지기 온이',.97],fr_trader:['상인 보따리',1],fr_kid:['꼬마 불티',.8]},
 Z2:{fw_sack:[292,191],fw_bowl:[291,185],fw_tree:[307,297],fw_sapling:[182,178],fw_redtree:[319,298],fw_bush:[212,143],fw_rock:[291,129],fw_log:[488,204],fw_den:[407,246],
  fs_pool:[352,234],fs_cold:[357,152],fs_big:[492,284],fs_crust:[326,196],fs_bridge:[375,140],fs_vent:[314,242],fs_reed:[285,209],fs_cairn:[282,228],fs_stones:[290,137],
  fv_step:[309,183],fv_shade:[380,269],fv_heap:[395,226],fv_claw:[362,264],fv_altar:[351,241],fv_channel:[423,221],fv_mural:[417,275],fv_mural2:[422,275],fv_chime:[245,301],bulme_lie:[362,212],bulme_sleep:[341,219],fg_boat:[476,190],fg_bowl:[314,226],fg_ember:[329,227],fg_fire:[325,231],fg_mat:[364,201],fg_mud:[444,282],fg_pile:[420,311],fg_post:[465,295],fg_pot:[279,274],fg_pot2:[378,226],fg_prize:[318,213],fg_rice:[394,225],fg_rock:[308,273],fg_sack:[351,311],fg_sand:[374,235],fg_slab:[476,278],fg_vent:[386,280],fg_water:[400,235]},P2:{ai_byeori:['벼리',1],ai_sandeul:['소식꾼 산들',.98],ea_dodam:['도담',1.14],wa_yunseul:['윤슬',.98],fr_garam_m:['재 가면',1.03],fr_garam:['가람',1.03],fr_maru_m:['재 가면 대장',1.12],fr_maru:['마루',1.12],fr_oni:['온이',.97]},
 tx:{fr_vil:['dirt','rock','fr_pave','lava'],fr_ash:['fr_ash','stone','cv_firep',IM.sea?'sea':'water'],fr_creek:['stone','fr_ash','cv_firep','lava']},tex:['fr_ash','fr_pave','cv_firep'],
 bt:[['rock',70],['sapling',86],['crag',150],['bush',100],['rock',64],['crack',130],['sapling',80],['rock',74],['bush',96]],
 rim:h=>[h<.42?'crag':h<.56?'crack':'tree',h<.56?168+h*80:210+h*50],inn:h=>h<.3?['rock',74]:h<.5?['sapling',84]:h<.72?['bush',94]:h<.88?['crack',118]:['crag',132],
 won:'손발이 척척 맞는다! 족장 화롱에게 돌아가자.',herds:[[5,'f0c','fr_creek',4,'개울이 조용해졌다! 이제 먹보 달팽이를 쫓아내자.','fc'],[6,'f0v','fr_cave',6,'짐승 떼가 물러났다! 굴 안쪽으로 가 보자.','fv']],
 open:k=>k=='fr_creek'?trS('f')>=5:/cave/.test(k)?trS('f')>=6:1,
 chief:'fr_elder',give:{wep:[`화롱: 벌써 정이 들었구나. 그런데 빈손으로 나설 셈이냐?`,`화롱: 첫 불에 그을려 단단하게 만든 나무 몽둥이란다. 이제 네가 쓰거라.`,`화롱: 장착하고 아래쪽 뼈 문을 나서면 잿빛 들이란다. 한 번 이기면 나에게 알려 주렴.`],arm:[`화롱: 첫 사냥에서 이겼다고? 장하구나!`,`화롱: 그런데 옷이 다 해졌구나. 잿불 부족은 첫 사냥을 마친 사냥꾼에게 가죽옷을 지어 준단다.`,`화롱: 입고 다시 나가 보거라. ${FRD.wins}번은 이겨 봐야 어엿한 사냥꾼이지.`]},
 ask:['화롱: 돌바람 마을까지 하얀 새가 데려다줄 게다. 떠날 준비가 되었느냐?','화롱: 준비가 되면 말하거라. 「새 석상」이나 잿빛 들 물가의 배로도 갈 수 있단다.'],
 first3:['돌바람 대륙의 돌바람 마을. 네 원소의 부족이 만나는 가운데 땅이다.','화롱 할머니의 말대로 이곳 하늘에도 붉은 산의 재가 날린다. 먼저 약초꾼을 찾아가 보자.','불의 땅에는 새 석상으로 언제든 돌아갈 수 있다.'],
 hello:['바다 건너 불의 땅. 잠든 화산의 품속에 불씨골이 있다. 오늘은 나루가 처음으로 사냥꾼의 길에 나서는 날이다.','먼저 화로 위쪽 큰 집 앞에 서 있는 족장 화롱을 찾아가 보자. 왼쪽 아래 둥근 패드를 밀거나 땅을 누르면 걸어간다.'],
 isl:{src:'assets/maps/fire_land.webp',x:.632,y:.7,z:.76,w:720,h:400,vil:[165,306],cave:[582,278],name:[385,378],at:{fr_vil:(x,y)=>[165+(x-y)*4.6,254+(x+y-36)*3],fr_ash:trAff([[3,18],[226,316]],[[36,21],[448,294]],[[27,7],[402,168]]),fr_creek:trAff([[3,8],[436,294]],[[36,8],[574,280]],[[20,0],[528,222]]),fr_cave:()=>[582,268],fr_cave2:()=>[592,228]}}},
 {mk0,put,man,way,ring,ob,inn,bird}=trMk(T),FRN=T.N,frS=()=>trS('f');
/* ----- 땅 ----- */
{const C=18,R=14.2,N=36,m=Array.from({length:N},(_,y)=>Array.from({length:N},(_,x)=>Math.hypot(x-C,y-C)<=R?0:22)),M=mk0('fr_vil',{m,lowlv:12,hot39:1,no39:1,n:FRD.vil,gr:'#c89a5c',gr2:'#8a8a4a',pc:'#8f8378',bgm:'village',mix:.5}),P=(k,x,y,w,o)=>put(M,k,C+x,C+y,w,o);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x-C,y-C)<6.4)m[y][x]=4;
 for(const[x,y,w]of[[-6.4,-6.4,1.2],[-7,1.6,1],[1.6,-7,1],[7.4,-2.6,1],[2.6,7.6,.9],[14.6,14.6,1.2]])way(M,[[C,C],[C+x,C+y]],w);
 for(let i=8;i<15;i++)for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]])m[C+i+b][C+i+a]=4; // 문을 지나 밖으로 나가는 길
 P('hearth',0,0,218,{r:2.1,gl:[-120,190,1]});P('chief',-9.2,-9.2,318,{r:2.7});P('smith',-10.7,1.5,262,{r:2.4});P('store',1.5,-10.7,262,{r:2.4});P('inn',10.6,-4.6,262,{r:2.4});
 // 문은 양쪽 기둥 자리만 막는다
 P('gate',11.2,11.2,300,{oy:16,dd:-.6});for(const[a,b]of[[13,9],[14,8],[13,8],[9,13],[8,14],[8,13],[14,9],[9,14]])m[C+b][C+a]=22;
 P('pool',2,11,214,{r:1.9});P('tree',-7.8,8.6,300,{r:1});P('tree',13,3.4,270,{r:.9,fl:1});
 for(const[x,y]of[[-5,-3],[-3,-5],[-6.6,4.6],[4.6,-6.6],[8.8,-.8],[2.6,7],[-2.6,7.4]])P('torch',x,y,46,{r:.4,oy:8,gl:[-86,92,.75]});
 for(const[k,x,y,w,fl]of[['bush',-12.4,-2,92],['bush',-2.2,-12.2,96,1],['sapling',-3.6,-12,78],['bush',5.6,-8.6,84],['sapling',-12,6,76,1],['rock',-5.6,11.2,62],['bush',-4,12,92],['bush',8,9.6,84,1],['rock',6.4,10.6,56],['sapling',12,-.6,80],['bush',12.4,1.2,80],['rock',-6.6,-12,60],['bush',-13,-4.4,80,1],['sapling',5.4,12,84]])P(k,x,y,w,{r:.6,oy:8,fl});
 for(const[x,y]of[[-10.4,-3.2],[-3.2,-8.2],[-8.4,5.6],[5.4,11.6],[9.3,6.8],[-2.4,10.3],[5.7,-11.2],[-5.4,8.2],[10,1]])P('sprout',x,y,34,{dd:-.4});
 // 마을을 둘러싼 분화구 벽과 숲. 문 쪽(화면 아래)은 비운다
 ring(M,C,15.2,30,[['crag',190],['crag',210],['crack',190],['crag',200]],0,.17);ring(M,C,18,25,[['crag',240],['tree',270],['crag',230]],1,.2);ring(M,C,21.4,24,[['tree',330],['tree',300],['crag',240]],2,.17);ring(M,C,25,26,[['tree',330],['crag',250]],3,.14);
 M.crit=[['neukdae_f',C-5,C+6,0],['neukdae_f',C-7,C+4,3]].filter(q=>SP[q[0]]);M.exits.push({x:C+14,y:C+14,to:'fr_ash',tx:4,ty:18,lk:()=>frS()>0,msg:'혼자 나가면 위험하다. 큰 집 앞의 족장 화롱에게 첫 펫부터 받자.'})}
const deco=M=>{const w=M.m[0].length;for(let y=1;y<M.m.length-1;y++)for(let x=1;x<w-1;x++){const h=hash(x*5+3,y*7+2);if(M.m[y][x]===0&&h<.045&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>M.m[y+b][x+a]==3))put(M,h<.034?'sprout':'bush',x+(h*400%1-.5)*.5,y,h<.034?34+h*300:46,{dd:-.4})}};
// 잿빛 들의 위쪽은 바다다. 배를 타고 돌바람 대륙으로 건너간다. sea39 는 지도 밖까지 바다인 자리
{const g0=gen(40,24,391,{grass:0,water:0,wall:.05,path:[[3,12],[11,12],[11,7],[23,7],[23,15],[36,15]]}),sea=(i,y)=>y<5.2+Math.sin(i*.5)*1.1-Math.max(0,10-i)*.9,m=[...Array.from({length:6},()=>Array(40).fill(0)),...g0];for(let y=0;y<9;y++)for(let x=0;x<40;x++)if(sea(x,y))m[y][x]=3;else if(y<=6)m[y][x]=x==0||x==39||y==0?1:0;
 const M=mk0('fr_ash',{m,sea39:sea,tx:['cpath','stone','dirt','water']});way(M,[[23,13],[26,12],[27,8]],.6);for(let b=6;b<9;b++)for(let a=25;a<30;a++)if(m[b][a]==1)m[b][a]=0;m[7][27]=4;deco(M);M.fr.push({k:'o_boat',x:28.7,y:5.3,s:1.7,w:130,h:92,oy:0,dd:0},{k:'o_dock_post',x:26,y:6.6,s:1.2,w:30,h:50,oy:0,dd:0});m[7][26]=22;
 M.exits.push({x:3,y:18,to:'fr_vil',tx:29,ty:29},{x:36,y:21,to:'fr_creek',tx:4,ty:8,lk:()=>frS()>=5,msg:'개울 쪽에서 뜨거운 바람이 불어온다. 불씨골의 일을 먼저 끝내자.'},{x:27,y:7,to:'village',tx:0,ty:0,boat:1,lb:'돌바람 대륙 가는 배',lk:()=>frS()>=8,msg:'돌바람 대륙으로 가는 배다. 아직 불씨골에서 할 일이 남아 있다.'})}
{const m=gen(40,24,407,{grass:0,water:0,wall:.05,path:[[3,8],[13,8],[13,14],[28,14],[28,8],[36,8]]}),M=mk0('fr_creek',{m,hot39:1,gr:'#7a6660',gr2:'#5a4a48',tx:['stone','cpath','dirt','lava']});for(let y=0;y<24;y++)for(let x=1;x<39;x++){const c=20+Math.sin(y*.42)*2.6,d=Math.abs(x-c);if(Math.abs(y-14)<=1){if(d<3.4)m[y][x]=4}else if(d<1.7)m[y][x]=3;else if(d<2.8&&m[y][x]==1)m[y][x]=0}
 deco(M);M.exits.push({x:3,y:8,to:'fr_ash',tx:35,ty:21},{x:36,y:8,to:'fr_cave',tx:4,ty:9,st38:2,lk:()=>frS()>=6,msg:'굴 앞을 커다란 먹보 달팽이가 막고 있다.'})}
{const cv=(id,seed,path,o)=>{const m=gen(28,18,seed,{grass:0,water:2,wall:.07,path});for(const[a,b]of[path[0],path[path.length-1]])for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(m[b+j][a+i]!=4)m[b+j][a+i]=0;const C=CVT39.fire;return mk0(id,{m,cave:1,hot39:1,cv39:'fire',cs39:true,vig:C[1],gr:C[2],gr2:C[3],pc:C[4],bgm:'cave',tx:['stone','volcanic','cpath','lava'],...o})};
 const A=cv('fr_cave',423,[[3,9],[9,9],[9,4],[18,4],[18,13],[24,13]]),D=cv('fr_cave2',431,[[3,5],[10,5],[10,12],[19,12],[19,7],[23,7]]);
 A.exits.push({x:3,y:9,to:'fr_creek',tx:35,ty:8,st38:1},{x:24,y:13,to:'fr_cave2',tx:4,ty:5,st38:2});D.exits.push({x:3,y:5,to:'fr_cave',tx:23,ty:13,st38:1})}
/* ----- 사람 ----- */
const V=MAPS.fr_vil;
man(V,'fr_elder',12,12,()=>frElder());man(V,'fr_keeper',21,20,()=>frKeeper());man(V,'fr_smithman',10,20,()=>frSmith());man(V,'fr_trader',20,10,async()=>{await shop34('fire')});
man(V,'fr_kid',15,23,async()=>{const s=frS();await talk([s<1?'불티: 오늘 성년식이지? 화롱 할머니가 아까부터 기다리셔!':s<5?'불티: 불빛 늑돌이는 불씨골에서만 태어나. 배를 쓸어 주면 꼬리에서 불티가 튀어!':s<7?'불티: 개울 돌다리는 밟아도 안 뜨거워. 용암만 조심하면 돼.':s<9?'불티: 불꽃이 다시 춤춘다! 나도 크면 사냥꾼 할래.':'불티: 밖에 나가면 다른 부족도 있다며? 물 위에 집을 짓는 부족도 있대!'])});
inn(V,25,15,70,'fr_inn','따뜻한 돌침대와 짐승 우리가 있다.','따끈한 돌침대에서 푹 쉬었다. 모두 기운을 되찾았다!');
bird(V,24,21,'바다 건너 불의 땅, 잿불 부족의 마을. 하루 한 번 「첫 불 지키기」');
// 불씨 돌 셋, 개울의 먹보, 굴의 어미
[[9,23],[17,10],[30,24]].forEach(([x,y],i)=>{const at=cvSpot(MAPS.fr_ash,x,y);if(at)ob(MAPS.fr_ash,{x:at[0],y:at[1],n:'불씨 돌',ob:'fr_stone',hy:56,v34:'fr_st'+i,st:i,f:()=>frStone(i),hide:()=>frS()!=3||(S.fl.fs|0)>>i&1})});
{const q=FRD.glut,at=cvSpot(MAPS.fr_creek,33,9,{path:0})||[33,9];FRN.glut=ob(MAPS.fr_creek,{x:at[0],y:at[1],n:'먹보 달팽이',mon:q.sp,ms:2.4,lh:86,v34:'fr_glut',f:()=>frGlut(),hide:()=>frS()!=5})}
{const q=FRD.mother,at=cvSpot(MAPS.fr_cave2,22,8,{path:0})||[22,8];FRN.mother=ob(MAPS.fr_cave2,{x:at[0],y:at[1],n:'성난 뿔풍이',mon:q.sp,ms:2.4,lh:96,v34:'fr_mother',f:()=>frMother(),hide:()=>frS()!=6})}
V34.shop.fire=FRD.shop;
/* ----- 화로 ----- 첫 불이 약해진 동안(2~7단계)은 빛이 여리다 */
const frHot=T.hot=()=>{const s=frS();return s>1&&s<8?.35:1};
T.fx=(o,cx,y,tm)=>{if(o.k!='o_fr_hearth'||frHot()<=.6)return;y-=108;for(let i=0;i<9;i++){const p=((tm/(1500+i*110)+i*.37)%1+1)%1,a=cx+Math.sin(tm/420+i*2.1)*(8+p*20)+(hash(i,3)-.5)*56,b=y-p*92;g.globalAlpha=Math.sin(p*Math.PI)*.95;g.fillStyle=i%3?'#ffb53c':'#ffe88a';const z=2.6*(1-p*.5);g.fillRect(a-z/2,b-z/2,z,z)}g.globalAlpha=1};
T.ob={fr_stone:(c,n,x,y,tm)=>{if(CUST.o_fr_crack)A(c,'o_fr_crack',x,y+6,104/T.Z.crack[0]);const a=reduce?.6:.5+.5*Math.sin(tm/300);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.3+.3*a;c.drawImage(glowOf('255,150,50'),x-46,y-52,92,74);c.restore();label(c,n.n,x,y-58)}};
/* ----- 이야기 ----- */
const frUp=trUp,frFight=trFight,frLeft=FR39.left,frCnt=FR39.cnt;
async function frElder(){const s=frS();
 if(s==0){await talk(['화롱: 왔구나, 나루야. 오늘은 네가 사냥꾼이 되는 날이란다.','화롱: 우리 잿불 부족은 세상의 「첫 불」을 지켜 왔지. 저 화로의 불이 바로 그 불이야.','화롱: 이 늑돌이가 너와 함께 불을 지키고 싶다는구나.']);await trPet(T);
  await talk([S.fl.gl2?'화롱: 펫은 늘 네 곁에서 함께 싸운단다. 먼저 한번 쓰다듬어 주거라.':'화롱: 좋은 눈빛이구나. 나무 몽둥이와 가죽옷을 가방에 넣어 두었다. 둘 다 장착하고 나서거라.',S.fl.gl2?'화롱: 그러고 나면 다시 나에게 오너라. 줄 것이 있단다.':`화롱: 아래쪽 뼈 문을 나서면 잿빛 들이란다. ${FRD.wins}번만 이기고 돌아오너라.`]);S.fl.f0=1;S.fl.fw=0;save();tip('mark')}
 else if(s==1&&await LRN39.gift(T));
 else if(s==1){if((S.fl.fw|0)<FRD.wins)await talk([`화롱: 잿빛 들에서 늑돌이와 손발을 맞춰 보거라. (${S.fl.fw|0}/${FRD.wins})`]);else{await talk(['화롱: 벌써 이만큼 해냈구나! 장하다.','휘익… 화로의 불길이 갑자기 잦아들었다.','화롱: 이런, 첫 불이 약해지다니… 태어나 처음 보는 일이야. 불지기 온이에게 가 보거라. 화로 곁에 있을 게다.']);const r=S.fl.gl2?{sh:FRD.rw.hunt.sh}:FRD.rw.hunt;frUp(2,r);gotBar(r)}}
 else if(s==8){await talk(['화롱: 첫 불이 되살아났구나! 네가 해냈어, 나루야.','화롱: 하지만 불기운을 끌어간 것은 따로 있다. 붉은 산의 주인 타오름이 깨어나 온 땅의 불기운을 모으고 있어.',`${FAR40.shut()?'화롱: 언젠가 바다 건너 돌바람 마을로 가야 한다. 네 원소의 부족이 만나는 곳이란다. 이 뼈창이 너를 지켜 줄 게다.':'화롱: 바다 건너 돌바람 마을로 가거라. 네 원소의 부족이 만나는 곳이란다. 이 뼈창이 너를 지켜 줄 게다.'}`,...(ST40.f?[FAR40.shut()?'화롱: 하지만 먼 길을 가려면 더 단단해져야지. 이 땅의 일부터 살펴 주겠니?':'화롱: 배는 열어 두었단다. 하지만 이 땅의 일부터 살펴 주겠니?']:[])]);
  if(!RG40.has('smash'))await talk([RING.smash.f]);await trDone(T,{...FRD.rw.leave,ring:'smash'},!!ST40.f);if(ST40.f)ST40.f.hint()}
 else if(s==9&&S.fl.tr=='f')await trAsk(T);
 else if(s==9)await talk(['화롱: 먼 길을 왔구나. 여기는 잠든 화산 속 불씨골, 잿불 부족의 마을이란다.','화롱: 밤이면 짐승들이 첫 불을 노린단다. 불지기 온이를 도와주면 고맙겠구나.']);
 else await talk([['','','화롱: 불지기 온이가 화로 곁에 있을 게다.','화롱: 온이가 말한 불씨 돌은 잿빛 들에 있단다.','화롱: 대장장이 모루에게 들렀느냐? 집 왼쪽에 있단다.','화롱: 불씨 개울은 잿빛 들 끝에 있다. 먹보 달팽이를 조심하거라.','화롱: 불숨 굴 안쪽으로 가 보거라. 약초를 넉넉히 챙기고.','화롱: 어서 온이에게 불숨을 가져다주거라!'][s]]);save()}
async function frKeeper(){const s=frS();
 if(s==2){await talk(['온이: 큰일이야, 첫 불이 자꾸 작아져. 장작을 아무리 넣어도 소용없어.',`온이: 잿빛 들에 빛이 새어 나오는 「불씨 돌」이 있어. ${FRD.need}개만 찾아다 줄래?`,S.fl.gl2?RING.teach.f:'온이: 이제 전투가 손에 익었지? 「자동」을 켜면 펫과 알아서 싸울 수 있어. 가는 길에 짐승도 한 마리 더 벗으로 삼아 봐!']);if(S.fl.gl2)LRN39.teach();S.fl.f0=3;S.fl.fs=0;snd('buy');save();hud();try{aqUI()}catch(e){}return}
 if(s==3){const n=frCnt();if(n<FRD.need)await talk([`온이: 불씨 돌은 잿빛 들에서 붉게 빛나고 있어. (${n}/${FRD.need})`]);else{await talk(['온이: 고마워! 자, 넣는다…','불씨 돌이 화로 안에서 타닥타닥 튀었다. 하지만 불꽃은 조금밖에 자라지 않았다.','온이: 이걸로는 며칠뿐이야. 불숨 굴에서 올라오던 뜨거운 바람이 끊긴 게 틀림없어.','온이: 굴로 가려면 개울을 건너야 해. 먼저 모루 아저씨에게 도끼를 부탁해!']);frUp(4,gOwn('arm','hide')?FRD.rw.stone:{...FRD.rw.stone,gear:[['arm','hide']]})}return}
 if(s==7){await talk(['온이: 그게 「불숨」이야? 따뜻하다… 화로에 넣어 볼게!','화아악! 불길이 하늘 높이 솟구쳤다.','온이: 살아났어! 첫 불이 살아났어! 어서 화롱 할머니께 알려 드려!']);snd('elfire');frUp(8,FRD.rw.mother);return}
 if(s<9){await talk([s<2?'온이: 난 첫 불을 지키는 온이야. 다치면 언제든 불 곁으로 와. 따뜻해지면 금방 나을 거야.':'온이: 조심해서 다녀와. 불은 내가 지키고 있을게.']);healAll();snd('heal');await talk(['첫 불의 온기로 모두 기운을 되찾았다!']);save();hud();return}
 for(;;){const dn=S.fl.fg==today();log(`온이: ${dn?'오늘은 덕분에 첫 불이 무사해. 내일 또 부탁할게!':'밤만 되면 짐승들이 첫 불을 노리고 몰려와. 오늘도 도와줄래?'}`);const i=await choose([{t:dn?'첫 불 지키기 (내일 다시)':'첫 불 지키기 (하루 한 번)',dis:dn},'불 곁에서 쉰다','닫기']);if(i==0){await frGuard();return}if(i==1){healAll();snd('heal');await talk(['첫 불의 온기로 모두 기운을 되찾았다!']);save();hud();continue}return}}
// 만드는 것을 배우기 전(새 게임)에는 제작 창을 열지 않는다 (12-31)
async function frSmith(){if(LRN39.on()&&!window.GDOFF&&frS()<4){await talk(['모루: 지금은 손이 없구나. 때가 되면 네 무기 만드는 법을 가르쳐 주마.']);return}if(frS()==4){if(!S.fl.f0m&&!gOwn('wep','flintaxe')){await talk(['모루: 온이가 보냈다고? 어디 보자… 그 무기로는 어림도 없지.','모루: 재료는 내가 주마. 사냥꾼이라면 제 무기는 제 손으로 두드릴 줄 알아야지!']);S.fl.f0m=1;rwd(FRD.rw.make);snd('buy');save();hud();gotBar(FRD.rw.make);try{aqUI()}catch(e){}}if(!gOwn('wep','flintaxe'))await craftWin('모루','wep');mode='talk';ui();await frMade();return}
 // 온이가 떠난 뒤에는 모루가 불을 맡는다
 if(frAway())for(;;){const dn=S.fl.fg==today();log(`모루: ${dn?'오늘 밤은 조용하겠다.':'밤만 되면 짐승들이 첫 불로 몰려온다. 거들어 주겠느냐?'}`);const i=await choose(['만들기와 강화',{t:dn?'첫 불 지키기 (내일 다시)':'첫 불 지키기 (하루 한 번)',dis:dn},'불 곁에서 쉰다','닫기']);if(i==1){await frGuard();return}if(i==2){healAll();snd('heal');await talk(['첫 불의 온기로 모두 기운을 되찾았다!']);save();hud();continue}if(i!=0)return;break}
 await forgeWin('모루')}
// 부싯돌 도끼를 만들었으면 다음 이야기로 (퀘스트 칸에서 연 제작 창을 닫을 때도 부른다)
async function frMade(){if(frS()!=4||!gOwn('wep','flintaxe'))return;await talk(['모루: 하하, 첫 솜씨치고 훌륭하구나!','모루: 개울 건너 굴 앞에 먹보 달팽이가 눌러앉았다. 불씨를 찾는 짐승들까지 몰려들어 야단이야.','모루: 개울의 짐승 무리부터 몰아내고, 먹보도 쫓아내 다오.']);frUp(5,FRD.rw.axe);gotBar(FRD.rw.axe)}
const frStone=i=>frS()==3?FR39.bit(i,['돌 틈에서 따뜻한 불씨 돌을 꺼냈다!'],['불씨 돌을 다 모았다. 온이에게 가져다주자.']):0;
async function frGlut(){if(frS()!=5)return;if(frLeft('f0c')){await talk([`먹보 달팽이 둘레에 짐승들이 잔뜩 몰려 있다. 개울의 짐승부터 몰아내자. (${S.fl.f0c|0}/${FRD.herd})`]);return}await talk(['커다란 달팽이가 용암 가의 불씨를 우물우물 먹고 있다.']);if(!await frFight(FRD.glut,{bz:2.1,name:'먹보 달팽이',it:'먹보 달팽이가 껍데기를 세웠다!',sk:[{kind:'atk',w:3},{n:'불씨 뱉기',kind:'all',m:.7,w:1},{n:'껍데기 굴리기',kind:'one',m:1.4,charge:'껍데기 속으로 쏙 들어간다…',w:1}]})){await talk(['달팽이가 다시 불씨를 먹기 시작했다. 체력을 채우고 다시 오자.']);return}
 await talk(['달팽이는 불씨를 토해 내고 느릿느릿 개울로 돌아갔다.','굴 안에서 구슬픈 울음소리가 들려온다…']);const r=LRN39.noAcc(FRD.rw.glut);frUp(6,r,1);gotBar(r)}
async function frMother(){if(frS()!=6)return;if(frLeft('f0v')){await talk([`굴 안에 짐승 떼가 가득해 다가갈 수 없다. 불숨 굴의 짐승부터 몰아내자. (${S.fl.f0v|0}/${FRD.herd})`]);return}await talk(['굴이 무너져 바람길이 막혔다. 그 앞에서 뿔풍이가 거칠게 울부짖는다.','돌 더미 아래 새끼가 갇혀 있다! 하지만 어미는 다가오는 모두를 적으로 여긴다.']);if(!await frFight(FRD.mother,{bz:2.2,name:'성난 뿔풍이',it:'성난 뿔풍이가 땅을 박찼다!',sk:[{kind:'atk',w:3},{n:'뜨거운 콧김',kind:'all',m:.75,w:1},{n:'큰 뿔 들이받기',kind:'one',m:1.5,charge:'뿔을 낮추고 힘을 모은다…',w:1}]})){await talk(['어미 뿔풍이는 아직도 새끼 곁을 지키고 있다. 체력을 채우고 다시 오자.']);return}
 await talk(['지친 어미가 주저앉았다. 나루와 늑돌이는 함께 돌 더미를 치웠다.','새끼가 어미 품으로 달려간다. 막혔던 굴에서 뜨거운 바람이 화악 불어왔다!','어미 뿔풍이가 고개를 숙이고 붉게 빛나는 숨결 하나를 내밀었다. 「불숨」을 받았다!']);S.fl.f0=7;LRN39.giveAcc();healAll();save();hud();try{aqUI()}catch(e){}
 log('불씨골로 돌아갈까?');if(AQ.on||await choose(['바로 돌아간다','걸어서 간다'])==0)await FR39.go('fr_vil',21,22,'불씨골',null)}
// 첫 불 지키기: 하루 한 번, 세 무리. 무리 사이에 조금 쉰다. 지면 그날 다시 할 수 있다
// 온이가 마을에 없나: 이야기를 하러 땅에 나와 있거나, 다 마치고 떠났을 때. 그동안은 모루가 첫 불을 맡는다
const frAway=()=>ST40.did('f','f3b')||!!(ST40.f&&ST40.f.out('fr_keeper'))||!!ST40.fg&&(ST40.did('fg','g38')||ST40.fg.out('fr_keeper'));
async function frGuard(){const G=FRD.guard,gone=frAway(),L=G.t.filter(k=>SP[k]),lv=Math.max(5,S.hero.lv);for(let i=0;i<G.n.length;i++){const f=Array.from({length:G.n[i]},()=>pick(L));if(!await syFight(f,{lv:lv-2+(i>1?1:0),hp:G.hp+lv/150,atk:G.atk+lv/400,z:'fr_vil',it:`${i+1}번째 무리가 첫 불로 달려든다!`,name:'첫 불을 노리는 무리'})){S.map='fr_vil';await talk([gone?'모루: 괜찮으냐? 불은 내가 지켰다. 숨 돌리고 다시 해 보자.':'온이: 괜찮아? 불은 내가 지켰어. 숨 돌리고 다시 해 보자.']);return}for(const u of[S.hero,...S.pets])if(u.hp>0){const m=st(u).mhp;u.hp=Math.min(m,Math.round(u.hp+m*G.heal))}hud()}
 S.fl.fg=today();const w={...G.rw,sh:G.sh*lv,xp:Math.round(qXp()*.6)};rwd(w);snd('level');save();hud();await talk([gone?'모루: 해냈구나. 첫 불이 한 번도 흔들리지 않았다. 이건 부족의 선물이다.':'온이: 해냈다! 첫 불이 한 번도 흔들리지 않았어. 이건 부족의 선물이야.']);let g=null;if(!S.dex[FRD.pet]&&SP[FRD.pet]&&(g=petGive(FRD.pet,1))){save();hud();await talk(['꼬리에 불티를 단 늑돌이 한 마리가 졸졸 따라온다. 함께 가고 싶은 모양이다!'])}gotBig(g?{...w,pet:[[FRD.pet,1]]}:w,()=>{})}
T.plan=s=>{const N=FRN,to=(n,txt,o)=>({to:n,txt,...o}),frWin=FR39.herd;switch(s){case 0:return to(N.fr_elder,'족장 화롱에게 가기');case 1:return(S.fl.fw|0)<FRD.wins?{hunt:'fr_ash',txt:`잿빛 들에서 짐승과 싸워 이기기 (${S.fl.fw|0}/${FRD.wins})`}:to(N.fr_elder,'족장 화롱에게 돌아가기');case 2:return to(N.fr_keeper,'불지기 온이에게 가기');
  case 3:{const n=FR39.near('fr_ash','fr_stone');return n&&frCnt()<FRD.need?to(n,`잿빛 들에서 불씨 돌 찾기 (${frCnt()}/${FRD.need})`):to(N.fr_keeper,'온이에게 불씨 돌 가져다주기')}
  case 4:return to(N.fr_smithman,'대장장이 모루에게 가기');case 5:return frLeft('f0c')?{hunt:'fr_creek',txt:frWin('f0c','fr_creek')}:to(N.glut,'불씨 개울의 먹보 달팽이 쫓아내기',{boss:1});case 6:return frLeft('f0v')?{hunt:'fr_cave',txt:frWin('f0v','fr_cave')}:to(N.mother,'불숨 굴 안쪽 살펴보기',{boss:1});case 7:return to(N.fr_keeper,'온이에게 불숨 가져다주기');case 8:return to(N.fr_elder,'족장 화롱에게 알리기')}return null};
T.made=frMade;FR39.guard=frGuard;T.day=()=>S.fl.fg!=today()?(frAway()?FRN.fr_smithman:FRN.fr_keeper).n:null;
// 잿빛 들의 배: 갈 수 있는 다른 부족으로(v38_fire2.js 의 ST40.sail)
T.sail=auto=>ST40.sail(T,auto,()=>{S.y=S.fy=S.y+1});
FR39.ready(T);
}
