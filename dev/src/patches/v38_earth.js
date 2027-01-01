/* ---------- 땅의 부족 「뿌리 부족」 (12-30) ----------
   함께 쓰는 틀은 v38_tribe.js. 땅: ea_vil 뿌리터(큰 나무 앞에 층층이 놓인 나무 발판 마을), ea_hill 도토리 언덕, ea_vale 버섯 골짜기, ea_cave·ea_cave2 뿌리 굴. 다른 땅과는 배가 아니라 굴길로 오간다. 자료는 data/v38_earth.js
   마을의 자리는 화면을 따라 [옆, 아래] 로 적는다: 옆 h 는 32점, 아래 v 는 16점(칸으로는 x=(v+h)/2, y=(v-h)/2). 발판과 층계, 골짜기는 deck 이 바닥 그림에 그려 둔다. 걸을 수 있는 칸도 같은 모양(FL, SR)에서 만든다
   이야기 단계 S.fl.f0: 0 첫 펫 1 첫 사냥 2 씨앗지기 3 시든 싹 셋 4 장인 5 버섯 도둑 6 뿌리 굴 7 나무 살리기 8 떠나기 9 끝 */
const EAD=window.V38&&V38.earth||null;
if(EAD&&window.TR39&&window.trMk&&LAND&&W34.ok){
const T={k:'e',id:'earth',p:'ea',el:'땅',nm:'땅의 부족',vil:EAD.vil,vm:'ea_vil',land:'뿌리의 땅',D:EAD,pet:EAD.pet,home:[27,27],fly:[20,24],lose:[23,21],lost:'정신을 차려 보니 큰 나무 아래였다.',by:'굴길을 지나 돌바람 대륙으로',z1:'ea_hill',z2:'ea_vale',sm:'옹이',maps:['ea_vil','ea_hill','ea_vale','ea_cave','ea_cave2'],base:{gr:'#c9ae62',gr2:'#b99c50',pc:'#e0bf8a',bgm:'grass',tx:['grass','dirt','cpath','water'],c22:'#8f7a3e',bg39:'#3a2c14'},doll:{skin:'#e8b58a',fur:'#a8793f',spot:'#e8c878',hair:'#4a3424'},
 glow:'255,214,120',veil:'radial-gradient(ellipse at 50% 60%,#e8c060 0%,#8a6424 48%,#2c1c08 100%)',rdy:[1,3,7,8],
 Z:{bigtree:[671,496],chief:[586,488],gate:[629,397],tunnel:[680,401],smith:[587,463],store:[611,464],inn:[583,477],pen:[616,469],tree:[362,319],sapling:[219,278],mush:[278,324],mushes:[289,197],root:[476,209],rock:[301,190],acorn:[297,272],bush:[419,245],lamp:[301,312]},
 Z2:{eg_big:[360,301],eg_dish:[445,257],eg_ditch:[444,277],eg_fan:[440,254],eg_heap:[465,252],eg_root:[476,293],eg_scratch:[415,267],eg_small:[321,209],eg_spike:[352,268],eh_fall:[414,296],eh_mud:[364,202],eh_nest:[303,200],eh_nest2:[176,149],eh_pillar:[299,307],eh_pipe:[450,311],eh_pool:[417,248],eh_rock:[410,307],eh_roots:[338,303],eh_step:[418,292],ek_ash:[329,311],ek_basket:[361,215],ek_bed:[427,284],ek_board:[322,256],ek_board2:[476,299],ek_cone:[358,203],ek_dish:[417,209],ek_knot:[339,311],ek_rake:[380,311],es_store:[289,305],es_basket:[294,240],es_mark:[206,308],es_prop:[384,249],es_prop2:[401,203],es_planks:[430,199],es_first:[217,216],es_sprout:[188,177],es_young:[267,297],el_mound:[414,245],el_paw:[408,250],el_pool:[420,256],el_roots:[427,247],el_scratch:[424,263],el_heap:[422,244],el_channel:[427,260],el_bed:[415,259],el_dry:[417,252],eb_leaf:[445,295],eb_branch:[464,269],eb_nest:[420,273],eb_acorn:[409,298],eb_shelf:[360,303],eb_step:[476,260],eb_stump:[414,287],eb_stump2:[414,267],eb_tied:[473,286]},
 P2:{ea_dodam:['도담',1.14],fr_oni:['불지기 온이',.97],ai_sandeul:['소식꾼 산들',.98],ai_byeori:['벼리',1],fr_garam:['가람',1.03],fr_maru:['마루',1.12],fr_maru_m:['마루',1.12],wa_yunseul:['윤슬',.98]}, // 손님의 이야기에 쓰는 것 (v38_earth2.js)
 P:{ea_elder:['족장 아름',1.1],ea_smithw:['장인 옹이',1],ea_keeper:['씨앗지기 새움',1.1],ea_trader:['상인 광주리',1],ea_kid:['꼬마 토리',.84]},
 tx:{ea_vil:['ea_leaf','ea_moss','ea_path','ea_moss'],ea_hill:['ea_leaf','ea_moss','ea_path','ea_moss'],ea_vale:['ea_moss','ea_leaf','ea_path','ea_moss'],ea_cave:['ea_cave','ea_cave','ea_cpath','ea_cave'],ea_cave2:['ea_cave','ea_cpath','ea_cpath','ea_cave']},tex:['ea_leaf','ea_moss','ea_path','ea_cave','ea_cpath','ea_plank','ea_post.png','rock.png'],
 bt:[['rock',84],['mushes',92],['tree',170],['bush',96],['acorn',88],['root',130],['mush',110],['rock',74],['sapling',84]],
 rim:(h,M,x,y)=>M.exits.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<8&&x+y>e.x+e.y)?[h<.5?'bush':'rock',88]:x>=M.m[0].length-1||y>=M.m.length-1?(h<.4?['bush',130+h*80]:h<.6?['root',170]:h<.8?[M.val?'mushes':'acorn',110+h*20]:['rock',120]):M.val?(h<.4?['mush',150+h*120]:h<.7?['tree',210+h*70]:h<.86?['root',190]:['mushes',120]):h<.62?['tree',210+h*80]:h<.78?['root',180]:h<.9?['bush',120]:['acorn',110],
 inn:(h,M)=>M.val?(h<.4?['mush',96+h*110]:h<.62?['mushes',92]:h<.76?['root',120]:h<.9?['sapling',86]:['rock',84]):h<.24?['rock',64+h*90]:h<.46?['bush',70+h*60]:h<.62?['acorn',66+h*30]:h<.82?['sapling',62+h*30]:h<.92?['root',116]:['tree',150],
 cvIn:h=>h<.36?['mushes',62+h*50]:h<.56?['root',84+h*40]:h<.8?['rock',44+h*46]:['mush',72],
 won:'손발이 척척 맞는다! 족장 아름에게 돌아가자.',herds:[[5,'f0c','ea_vale',4,'골짜기가 조용해졌다! 이제 버섯 도둑을 찾아가자.','fc'],[6,'f0v','ea_cave',6,'짐승 떼가 물러났다! 굴 안쪽으로 가 보자.','fv']],
 open:k=>k=='ea_vale'?trS('e')>=5:/cave/.test(k)?trS('e')>=6:1,
 chief:'ea_elder',give:{wep:[`아름: 허허, 벌써 친해졌구나. 그런데 빈손으로 나갈 셈이냐?`,`아름: 큰 나무에서 떨어진 가지를 깎아 만든 나무 몽둥이다. 이제 네가 쓰거라.`,`아름: 장착하고 층계를 내려가 아래쪽 문을 나서면 도토리 언덕이다. 한 번 이기면 내게 알려 다오.`],arm:[`아름: 첫 사냥에서 이겼다고? 장하구나!`,`아름: 그런데 무릎이 까졌구나. 뿌리 부족은 첫 사냥을 마친 사냥꾼에게 가죽옷을 지어 준단다.`,`아름: 입고 다시 나가 보거라. ${EAD.wins}번은 이겨 봐야 어엿한 사냥꾼이지.`]},
 ask:['아름: 돌바람 마을까지 하얀 새가 데려다줄 거다. 떠날 준비가 되었느냐?','아름: 준비가 되면 말하거라. 「새 석상」이나 문 옆의 굴길로도 갈 수 있다.'],
 first3:['돌바람 대륙의 돌바람 마을. 네 원소의 부족이 만나는 가운데 땅이다.','아름 족장의 말대로 하늘에서 붉은 산의 재가 날려 샘과 시내에 내려앉는다. 먼저 약초꾼을 찾아가 보자.','뿌리의 땅에는 새 석상으로 언제든 돌아갈 수 있다.'],
 hello:['바다 건너 뿌리의 땅. 하늘을 가린 큰 나무 앞에 층층이 발판을 놓아 만든 뿌리터가 있다. 오늘은 나루가 처음으로 사냥꾼의 길에 나서는 날이다.','먼저 층계 맨 위, 나뭇잎 지붕 집 앞에 서 있는 족장 아름을 찾아가 보자. 왼쪽 아래 둥근 패드를 밀거나 땅을 누르면 걸어간다.'],
 isl:{src:'assets/maps/earth_land.webp',c:'#ffe6a0',x:.826,y:.597,w:420,h:196,z:.76,vil:[98,132],cave:[372,92],name:[236,18],at:{ea_vil:(x,y)=>[98+(x-y)*4,112+(x+y-42)*1.9],ea_hill:trAff([[3,20],[142,122]],[[36,22],[262,104]],[[20,8],[210,60]]),ea_vale:trAff([[3,8],[262,106]],[[36,8],[352,96]],[[20,0],[312,62]]),ea_cave:()=>[366,78],ea_cave2:()=>[374,58]}}},
 {mk0,put,man,way,ring,ob,inn,bird}=trMk(T),EN=T.N,eaS=()=>trS('e');
/* ----- 뿌리터 ----- FL 발판 [왼쪽, 오른쪽, 위, 아래, 다리 길이], SR 층계 [가운데, 반너비, 위, 아래] */
const C=20,FL=[[-14,-4.8,-13.6,-7.4,46],[-11.2,11.2,.2,6,28]],SR=[[-8.6,1.95,-7.4,.2],[-3.4,1.95,6,11]],hv=(x,y)=>[x-y,x+y-2*C],xy=(h,v)=>[C+(v+h)/2,C+(v-h)/2],
 onFl=(h,v)=>FL.some(([a,b,c,d])=>h>=a+.9&&h<=b-.9&&v>=c+1.6&&v<=d-.8)||SR.some(([m,w,a,b])=>Math.abs(h-m)<=w-.55&&v>=a-1.2&&v<=b+.8),
 onGr=(h,v)=>v>=11&&(h/10.5)**2+((v-15.5)/5.6)**2<=1||Math.abs(h)<=2.2&&v>=15&&v<=29.5||h>0&&h<=12&&Math.abs(v-17.4)<=1.3,
 onPt=(h,v)=>Math.abs(h)<=1.6&&v>=15||v>=10&&v<=16.4&&Math.abs(h-(-3.4+(v-10)*.6))<=1.7||h>=0&&h<=12&&Math.abs(v-17.2)<=1.2;
{const N=2*C,m=Array.from({length:N},(_,y)=>Array.from({length:N},(_,x)=>{const[h,v]=hv(x,y);return onFl(h,v)?0:onGr(h,v)?onPt(h,v)?4:0:22})),M=mk0('ea_vil',{m,lowlv:12,no39:1,n:EAD.vil,bgm:'village',mix:2}),P=(k,h,v,w,o)=>{const[x,y]=xy(h,v);put(M,k,x,y,w,o)};
 P('bigtree',2.6,-3.8,570,{oy:22,gl:[-230,230,.7]});P('chief',-18,-7.4,326,{oy:26});P('smith',15.2,3,296,{oy:34});P('inn',-15.2,3,296,{oy:34});P('store',13.2,11.6,290,{oy:34});P('pen',-14.4,15,280,{oy:44,dd:-4});P('tunnel',13.4,18.6,250,{oy:18});
 P('gate',0,21.4,320,{oy:18,dd:-.6});
 for(const[h,v]of[[-15,13],[-13,13],[-14,14],[-15,15],[-13,15]]){const[x,y]=xy(h,v);m[y][x]=0} // 우리 안: 짐승이 노닌다. 마당과 이어져 있지 않다
 for(const[h,v,fl]of[[-9,12.4],[9,13,1],[-3,20.4],[3,20.4,1],[-12.4,-3.8],[-4.6,-6.4,1],[-11.6,6.8],[11.4,6.6,1]])P('lamp',h,v,62,{oy:8,gl:[-60,84,.85],fl:!fl});
 // 발판 앞과 마당 둘레
 for(const[k,h,v,w,fl]of[['bush',-4.6,-1.6,92],['mushes',-12.6,-1.6,88],['rock',10.6,-1.2,76,1],['acorn',-11,-1,66],['mush',12.6,-4.6,112],['bush',12.4,-1.8,96],['bush',1.8,8.8,92,1],['mushes',4.4,9,84],['acorn',8.6,9.2,74],['rock',-9.6,9,74],['tree',14.6,-10.6,250,1],['sapling',17.4,-5.4,120],['mushes',-17,-3.2,96],['tree',20.4,-4.6,240],['rock',-13.6,-3.4,72],['mushes',18,7.6,90],['bush',-18.6,8.4,96],['sapling',-19.6,11.6,120],['mush',19.4,13.2,128,1],['rock',-8.6,18.2,72],['bush',-10.8,17.2,100,1],['acorn',-6.2,19.6,70],['mushes',6.4,20.2,82,1],['root',-14.2,19,150],['tree',-19.6,17.6,230],['tree',19.8,21,220,1]])P(k,h,v,w,{oy:8,fl});
 ring(M,C,16.6,28,[['tree',250],['tree',290],['mush',170],['tree',270]],0,.3,20);ring(M,C,19,26,[['tree',300],['tree',330]],1,.24,20);ring(M,C,22.4,26,[['tree',330],['tree',300]],2,.2,20);ring(M,C,25.8,28,[['tree',340]],3,.16,20);
 // 굴길과 마당을 가리는 앞쪽의 큰 나무는 뺀다
 M.fr=M.fr.filter(o=>{if(o.rg==null)return true;const h=o.x-o.y,v=o.x+o.y-2*C;return!(o.h>110&&v>12&&v<25&&Math.abs(h)<17||h<-12&&h>-25&&v<0&&v>-13)});
 const at=(h,v)=>{const[x,y]=xy(h,v);return[Math.round(x),Math.round(y)]};
 M.crit=[['neukdae_e',...at(-15,13),0],['neukdae_e',...at(-13,15),3]].filter(q=>SP[q[0]]);
 M.exits.push({x:C+14,y:C+14,to:'ea_hill',tx:4,ty:20,lk:()=>eaS()>0,msg:'혼자 나가면 위험하다. 층계 맨 위의 족장 아름에게 첫 펫부터 받자.'},{x:at(11,17)[0],y:at(11,17)[1],to:'village',tx:0,ty:0,boat:1,lb:'돌바람 대륙 가는 굴길',lk:()=>eaS()>=8,msg:'돌바람 대륙으로 이어지는 굴길이다. 아직 뿌리터에서 할 일이 남아 있다.'});
 M.deck39=r=>{const pl=IM.ea_plank,ps=IM.ea_post;if(!pl||!ps)return;const q=1.5,x=r.c.getContext('2d'),X=h=>r.ox+h*32,Y=v=>r.oy+(2*C+v)*16;x.save();x.setTransform(q,0,0,q,0,0);
  let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b,c,d,e)=>{x.beginPath();x.roundRect(a,b,c-a,d-b,e)},
  // 널 한 장: 세로(발판)와 가로(층계)
  bd=(a,b,w,h,k,up)=>{const L=Math.min(700,(up?h:w)*2.6),sx=rnd()*(740-L);x.save();x.translate(a,b);if(up){x.rotate(Math.PI/2);x.drawImage(pl,sx,(k%10)*50.7+5,L,42,0,-w,h,w)}else x.drawImage(pl,sx,(k%10)*50.7+5,L,42,0,0,w,h);x.restore();x.fillStyle=`rgba(${rnd()<.5?'255,232,180':'70,38,12'},${(rnd()*.14).toFixed(3)})`;x.fillRect(a,b,w,h);x.strokeStyle='rgba(66,36,14,.75)';x.lineWidth=1.2;x.strokeRect(a,b,w,h)},
  post=(a,b,w,h,cut=1)=>x.drawImage(ps,0,0,ps.width,ps.height*cut,a-w/2,b-h*cut,w,h*cut),
  rope=(a,b,c,d,s)=>{for(const[w,cl]of[[4.6,'#5a3514'],[2.6,'#e2bb6c']]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2,(b+d)/2+s,c,d);x.stroke()}};
  FL.forEach(([a,b,c,d,lg],fi)=>{const x0=X(a),x1=X(b),y0=Y(c),y1=Y(d),R=26;
   // 땅의 그늘, 다리, 발판 밑
   x.fillStyle='rgba(44,28,6,.3)';rr(x0-6,y1-34,x1+10,y1+lg+12,30);x.fill();x.fillStyle='rgba(44,28,6,.32)';rr(x0+4,y1-30,x1-2,y1+lg+2,24);x.fill();
   {const G=x.createLinearGradient(0,y1-6,0,y1+lg);G.addColorStop(0,'#2e1a0a');G.addColorStop(.55,'rgba(52,32,12,.78)');G.addColorStop(1,'rgba(60,38,14,.2)');x.fillStyle=G;rr(x0+12,y1-24,x1-12,y1+lg-2,14);x.fill()}
   const n=Math.round((x1-x0)/76);for(let i=0;i<=n;i++){const px=x0+24+(x1-x0-48)*i/n;x.fillStyle='rgba(40,24,6,.35)';x.beginPath();x.ellipse(px+3,y1+lg-1,15,5,0,0,7);x.fill();x.drawImage(ps,2,46,ps.width-4,ps.height-48,px-8.5,y1-8,17,lg+8)}
   // 발판: 앞뒤로 놓은 널
   x.save();rr(x0,y0,x1,y1,R);x.clip();const w=15.5,k0=Math.ceil((x1-x0)/w);for(let i=0;i<k0;i++)bd(x0+i*w,y0,w,y1-y0,i*7+fi,1);{const G=x.createLinearGradient(0,y0,0,y1);G.addColorStop(0,'rgba(60,34,10,.3)');G.addColorStop(.25,'rgba(60,34,10,0)');G.addColorStop(1,'rgba(255,236,180,.12)');x.fillStyle=G;x.fillRect(x0,y0,x1-x0,y1-y0)}x.fillStyle='rgba(66,34,12,.34)';x.fillRect(x0,y0,x1-x0,y1-y0);x.restore(); // 사람과 옷이 밝은 갈색이라 널은 짙게
   // 테두리 통나무
   for(const[lw,cl]of[[11,'#4a2a12'],[7.4,'#b98246'],[2.6,'#e6bd7c']]){x.strokeStyle=cl;x.lineWidth=lw;const o=lw<3?-1.6:0;rr(x0+2+o*0,y0+2+o,x1-2,y1-2+o,R-2);x.stroke()}
   // 뒤쪽 난간. 층계가 닿는 자리는 비운다
   const gp=SR.filter(s=>Math.abs(s[3]-c)<.5),N1=Math.round((x1-x0-40)/84),pt=[];for(let i=0;i<=N1;i++)pt.push(x0+20+(x1-x0-40)*i/N1);let pv=null;for(const px of pt){const h=(px-r.ox)/32;if(gp.some(s=>Math.abs(h-s[0])<s[1]+.25)){pv=null;continue}const by=y0+12;if(pv!=null){rope(pv,by-27,px,by-27,9);rope(pv,by-15,px,by-15,8)}pv=px}for(const px of pt){const h=(px-r.ox)/32;if(!gp.some(s=>Math.abs(h-s[0])<s[1]+.25))post(px,y0+14,19,40)}});
  // 층계
  SR.forEach(([m0,w0,a,b],si)=>{const x0=X(m0-w0),x1=X(m0+w0),y0=Y(a)-5,y1=Y(b)+(si?6:2),n=Math.round((y1-y0)/13),h=(y1-y0)/n;x.fillStyle='rgba(44,28,6,.34)';rr(x0+2,y0+20,x1+14,y1+7,8);x.fill();x.fillStyle='#3a200c';x.fillRect(x0,y0,x1-x0,y1-y0);for(let i=0;i<n;i++){bd(x0+3,y0+i*h,x1-x0-6,h-3.4,i*3+si+2);x.fillStyle='rgba(255,240,196,.34)';x.fillRect(x0+3,y0+i*h,x1-x0-6,1.6)}
   for(const ex of[x0,x1]){for(const[lw,cl]of[[10,'#4a2a12'],[6.6,'#a8743a'],[2.2,'#e0b472']]){x.strokeStyle=cl;x.lineWidth=lw;x.beginPath();x.moveTo(ex-(lw<3?1.4:0),y0+2);x.lineTo(ex-(lw<3?1.4:0),y1);x.stroke()}}
   for(const ex of[x0-2,x1+2]){const L=[y0+8,(y0+y1)/2+4,y1+2];for(let i=1;i<3;i++)rope(ex,L[i-1]-26,ex,L[i]-26,0);for(const yy of L)post(ex,yy,17,36)}});x.restore()}}
/* ----- 들판 ----- */
const deco=(M,D)=>{const w=M.m[0].length;for(let y=1;y<M.m.length-1;y++)for(let x=1;x<w-1;x++){const h=hash(x*5+3,y*7+2);if(M.m[y][x]!==0)continue;for(const[p,k,w0]of D)if(h<p){put(M,k,x+(h*400%1-.5)*.5,y,w0*(.85+(h*900%1)*.3),{dd:-.4,fl:h*70%1<.5});break}}};
// 도토리 언덕: 굽이굽이 풀길. 골짜기 쪽 문에는 뿌리 다리가 걸려 있다
{const m=gen(40,28,707,{grass:0,water:0,wall:.05,path:[[3,20],[10,20],[10,11],[20,11],[20,19],[29,19],[29,13],[36,13]]}),M=mk0('ea_hill',{m,mix:2});deco(M,[[.016,'acorn',50],[.03,'bush',62],[.046,'rock',52],[.054,'sapling',62]]);
 M.exits.push({x:3,y:20,to:'ea_vil',tx:33,ty:33},{x:36,y:13,to:'ea_vale',tx:4,ty:8,lk:()=>eaS()>=5,msg:'골짜기로 건너가는 뿌리 다리가 끊어져 있다. 뿌리터의 일을 먼저 끝내자.'})}
// 버섯 골짜기: 가운데로 마른 골짜기가 갈라져 있고 널다리로 건넌다. 골짜기는 막힌 칸(22)이고 deck 이 그린다
{const m=gen(40,24,719,{grass:0,water:0,wall:.08,path:[[3,8],[12,8],[12,15],[27,15],[27,8],[36,8]]}),rv=y=>20+Math.sin(y*.36+.6)*2.6,rw=y=>1.6+Math.sin(y*.9)*.25,BR=[15,1.9],M=mk0('ea_vale',{m,val:1,mix:2,gr:'#a88a48',gr2:'#c9ae62'});for(let y=0;y<24;y++)for(let x=1;x<39;x++){const d=Math.abs(x-rv(y));if(Math.abs(y-BR[0])<=1){if(d<4)m[y][x]=4}else if(d<rw(y)+.25)m[y][x]=22;else if(d<3.2&&m[y][x]==1)m[y][x]=0}
 deco(M,[[.03,'mushes',64],[.046,'mush',74],[.062,'rock',54],[.072,'bush',60]]);M.exits.push({x:3,y:8,to:'ea_hill',tx:35,ty:13},{x:36,y:8,to:'ea_cave',tx:4,ty:9,st38:2,lk:()=>eaS()>=6,msg:'굴 앞에 덩치 큰 수달이 버티고 있다.'});
 for(let i=0;i<26;i++){const y=1+i*.88,s=i%2?1:-1,h=hash(i*7+1,3);if(Math.abs(y-BR[0])<2.6)continue;put(M,h<.5?'rock':h<.7?'mushes':h<.86?'bush':'root',rv(y)+s*(rw(y)+.42),y,{0:62+h*50}[0],{oy:8,fl:h*50%1<.5})}for(let i=0;i<9;i++){const y=1.5+i*2.5;if(Math.abs(y-BR[0])>2.2)put(M,'rock',rv(y)+(hash(i,2)-.5)*.7,y,58+hash(i,8)*30,{oy:10})}
 M.deck39=r=>{const rk=IM.rock,pl=IM.ea_plank,ps=IM.ea_post;if(!rk||!pl||!ps)return;const q=1.5,x=r.c.getContext('2d'),I=(a,b,z=0)=>[r.ox+(a-b)*32,r.oy+(a+b)*16+z],edge=(s,z,p=0)=>{const L=[];for(let i=0;i<=44;i++){const y=-3+i*.7;L.push(I(rv(y)+s*(rw(y)+p+(hash(i*3+7,s+5)-.5)*.5),y,z+(z?hash(i,9)*14-4:0)))}return L},poly=(A,B)=>{x.beginPath();A.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));for(let i=B.length-1;i>=0;i--)x.lineTo(...B[i]);x.closePath()};x.save();x.setTransform(q,0,0,q,0,0);
  const pt=x.createPattern(rk,'repeat'),A=edge(-1,0),B=edge(1,0),A2=edge(-1,46,-.12),B2=edge(1,0,.02);
  x.save();poly(A,B);x.clip();pt.setTransform(new DOMMatrix().scale(.5));x.fillStyle=pt;x.fillRect(-60,-60,1400,1400);x.fillStyle='rgba(58,40,20,.46)';x.fillRect(-60,-60,1400,1400);
  // 뒤쪽 벼랑: 위 가장자리에서 아래로 떨어지는 돌벽
  poly(A,A2);x.save();x.clip();pt.setTransform(new DOMMatrix().scale(.42,.6));x.fillStyle=pt;x.fillRect(-60,-60,1400,1400);x.restore();for(let i=0;i<A.length-1;i++){const G=x.createLinearGradient(0,Math.min(A[i][1],A[i+1][1]),0,A2[i][1]+6);G.addColorStop(0,'rgba(255,226,160,.16)');G.addColorStop(.5,'rgba(50,32,14,.36)');G.addColorStop(1,'rgba(20,12,4,.72)');x.fillStyle=G;x.beginPath();x.moveTo(...A[i]);x.lineTo(...A[i+1]);x.lineTo(A2[i+1][0],A2[i+1][1]+6);x.lineTo(A2[i][0],A2[i][1]+6);x.fill();x.fillStyle=hash(i,3)<.5?`rgba(255,232,190,${(.05+hash(i,4)*.16).toFixed(3)})`:`rgba(16,8,0,${(.06+hash(i,6)*.26).toFixed(3)})`;x.fill();x.strokeStyle='rgba(20,10,2,.55)';x.lineWidth=1.6;x.beginPath();x.moveTo(...A[i]);x.lineTo(A2[i][0],A2[i][1]+6);x.stroke()}
  x.lineJoin='round';x.strokeStyle='rgba(18,10,2,.4)';x.lineWidth=26;x.beginPath();B2.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.restore();
  for(const E of[A,B]){for(const[lw,cl]of[[7,'#4a3414'],[4,'#c49a48']]){x.strokeStyle=cl;x.lineWidth=lw;x.lineJoin='round';x.beginPath();E.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}}
  // 널다리: x 쪽으로 건넌다
  const y0=BR[0],c=rv(y0),a0=c-2.7,a1=c+2.7,w=1.45,n=17;x.fillStyle='rgba(20,12,2,.4)';x.beginPath();x.moveTo(...I(a0,y0-w,20));x.lineTo(...I(a1,y0-w,20));x.lineTo(...I(a1,y0+w,20));x.lineTo(...I(a0,y0+w,20));x.fill();
  x.setTransform(32*q,16*q,-32*q,16*q,r.ox*q,r.oy*q);x.fillStyle='#3a200c';x.fillRect(a0,y0-w,a1-a0,2*w);let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const s=(a1-a0)/n;x.save();x.translate(a0+(i+.5)*s,y0);x.rotate(Math.PI/2);x.drawImage(pl,rnd()*380,(i*3%10)*50.7+5,340,42,-w,-s/2,2*w,s*.9);x.restore();x.fillStyle=`rgba(${rnd()<.5?'255,232,180':'70,38,12'},${(rnd()*.16).toFixed(3)})`;x.fillRect(a0+i*s,y0-w,s*.9,2*w)}
  for(const s of[-1,1])for(const[lw,cl]of[[.26,'#4a2a12'],[.17,'#a8743a'],[.05,'#e0b472']]){x.strokeStyle=cl;x.lineWidth=lw;x.beginPath();x.moveTo(a0-.2,y0+s*w);x.lineTo(a1+.2,y0+s*w);x.stroke()}
  x.setTransform(q,0,0,q,0,0);for(const s of[-1,1]){const L=[a0,c-.9,c+.9,a1].map(a=>I(a,y0+s*w));for(let i=1;i<4;i++)for(const[lw,cl]of[[4.6,'#5a3514'],[2.6,'#e2bb6c']]){x.strokeStyle=cl;x.lineWidth=lw;x.beginPath();x.moveTo(L[i-1][0],L[i-1][1]-24);x.quadraticCurveTo((L[i-1][0]+L[i][0])/2,(L[i-1][1]+L[i][1])/2-15,L[i][0],L[i][1]-24);x.stroke()}for(const[a,b]of L)x.drawImage(ps,a-9,b-33,18,36)}x.restore()}}
// 뿌리 굴: 벽은 있는 굴 그림(이끼 낀 굴), 바닥과 안의 물건은 땅의 부족 것
{const cv=(id,seed,path,o)=>{const m=gen(28,18,seed,{grass:0,water:0,wall:.07,path});for(const[a,b]of[path[0],path[path.length-1]])for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(m[b+j][a+i]!=4)m[b+j][a+i]=0;return mk0(id,{m,cave:1,cv39:'sand',vig:'34,20,4',gr:'#6a5128',gr2:'#5e4722',pc:'#8a6c3c',c3:'#4a3414',bgm:'cave',tx:['stone','stone','cpath','water'],mix:2,...o})};
 const A1=cv('ea_cave',733,[[3,9],[8,9],[8,13],[16,13],[16,5],[24,5]]),D1=cv('ea_cave2',751,[[3,12],[9,12],[9,5],[18,5],[18,11],[23,11]]);
 A1.exits.push({x:3,y:9,to:'ea_vale',tx:35,ty:8,st38:1},{x:24,y:5,to:'ea_cave2',tx:4,ty:12,st38:2});D1.exits.push({x:3,y:12,to:'ea_cave',tx:23,ty:5,st38:1})}
// 굴 안의 빛: 꽃 등불, 버섯, 솟은 뿌리
for(const[id,L]of[['ea_cave',[[6,7,'lamp'],[11,12,'mushes'],[13,6,'root'],[18,8,'lamp'],[21,3,'mushes'],[20,13,'mush'],[5,14,'mushes'],[25,8,'lamp']]],['ea_cave2',[[6,10,'lamp'],[12,8,'root'],[7,4,'mushes'],[15,3,'lamp'],[20,7,'mush'],[16,13,'root'],[24,13,'lamp'],[11,14,'mushes']]]])for(const[a,b,k]of L){const at=cvSpot(MAPS[id],a,b);if(at)put(MAPS[id],k,at[0],at[1],{lamp:66,mushes:74,mush:80,root:110}[k],{r:.4,oy:8,gl:k=='lamp'?[-70,120,1]:k=='root'?0:[-24,80,.5]})}
/* ----- 사람 ----- */
const V=MAPS.ea_vil,vp=(h,v)=>[C+(v+h)/2,C+(v-h)/2];
man(V,'ea_elder',...vp(-11,-9),()=>eaElder());man(V,'ea_keeper',...vp(3,3),()=>eaKeeper());man(V,'ea_smithw',...vp(8,2),()=>eaSmith());man(V,'ea_trader',...vp(8,12),async()=>{await shop34('earth')});
man(V,'ea_kid',...vp(-6,14),async()=>{const s=eaS();await talk([s<1?'토리: 오늘 사냥꾼 되는 날이지? 아름 할아버지가 맨 위 발판에서 기다리셔!':s<5?'토리: 땅빛 늑돌이는 큰 나무 밑에서만 태어나. 등에 난 나뭇잎 무늬 봤어?':s<7?'토리: 버섯 골짜기 버섯은 나보다 커! 우산으로 써도 된다니까.':s<9?'토리: 잎이 다시 났다! 나도 크면 사냥꾼 할래.':'토리: 땅에 귀를 대면 멀리서 쿵쿵 소리가 들려. 화산 속에 사는 부족도 있대!'])});
inn(V,...vp(-10,2),70,'ea_inn','그물 침대가 흔들리고, 토끼풀 방석에서 풀 냄새가 난다.','토끼풀 방석에서 푹 쉬었다. 모두 기운을 되찾았다!');
bird(V,...vp(-3,1),'바다 건너 뿌리의 땅, 뿌리 부족의 마을. 큰 나무 앞의 층층 발판');
// 시든 싹 셋, 버섯 도둑, 굴 안쪽의 잠꾸러기
[[8,12],[19,22],[30,9]].forEach(([x,y],i)=>{const at=cvSpot(MAPS.ea_hill,x,y);if(at)ob(MAPS.ea_hill,{x:at[0],y:at[1],n:'시든 싹',ob:'ea_sprout',hy:56,v34:'ea_sprout'+i,st:i,f:()=>eaSprout(i),hide:()=>eaS()!=3||(S.fl.fs|0)>>i&1})});
{const q=EAD.otter,at=cvSpot(MAPS.ea_vale,33,9,{path:0})||[33,9];EN.otter=ob(MAPS.ea_vale,{x:at[0],y:at[1],n:'버섯 도둑 수달',mon:q.sp,ms:2.2,lh:100,v34:'ea_otter',f:()=>eaOtter(),hide:()=>eaS()!=5})}
{const q=EAD.sleeper,at=cvSpot(MAPS.ea_cave2,22,12,{path:0})||[22,12];EN.sleeper=ob(MAPS.ea_cave2,{x:at[0],y:at[1],n:'잠꾸러기 돌말이',mon:q.sp,ms:2.4,lh:90,v34:'ea_sleeper',f:()=>eaSleeper(),hide:()=>eaS()!=6})}
V34.shop.earth=EAD.shop;
/* ----- 큰 나무 ----- 나무가 시든 동안(2~7단계)은 빛이 여리고 마른 잎이 떨어진다 */
const eaHot=T.hot=()=>{const s=eaS();return s>1&&s<8?.3:1};
T.fx=(o,cx,y,tm)=>{if(o.k!='o_ea_bigtree'||eaHot()>.6)return;for(let i=0;i<14;i++){const p=((tm/(4200+i*260)+i*.37)%1+1)%1,a=cx+(hash(i,5)-.5)*o.w*.86+Math.sin(p*9+i)*14,b=y-o.h*.62+p*o.h*.66;g.save();g.globalAlpha=Math.min(1,(1-p)*3)*.95;g.translate(a,b);g.rotate(Math.sin(p*11+i)*1.1);g.fillStyle=i%3?'#a8702c':'#d9a441';g.beginPath();g.ellipse(0,0,4.6,2.1,0,0,7);g.fill();g.restore()}};
T.ob={ea_sprout:(c,n,x,y,tm)=>{if(CUST.o_ea_sapling){c.save();c.filter='saturate(.35) brightness(.86)';A(c,'o_ea_sapling',x,y+10,70/T.Z.sapling[0]);c.restore()}const a=reduce?.6:.5+.5*Math.sin(tm/300);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.3*a;c.drawImage(glowOf('255,220,120'),x-48,y-44,96,70);c.restore();label(c,n.n,x,y-88)}};
/* ----- 이야기 ----- */
async function eaElder(){const s=eaS();
 if(s==0){await talk(['아름: 허허, 왔구나 나루야! 오늘은 네가 사냥꾼이 되는 날이지.','아름: 우리 뿌리 부족은 「가장 오래된 씨앗」에서 자란 큰 나무를 지켜 왔단다. 이제껏 한 번도 시든 적이 없는 나무야.','아름: 이 늑돌이가 아침부터 네 곁을 떠나지 않더구나. 함께 가겠다는 뜻이지.']);await trPet(T);
  await talk([S.fl.gl2?'아름: 펫은 늘 네 곁에서 함께 싸운단다. 먼저 한번 쓰다듬어 주거라.':'아름: 좋은 눈빛이다. 나무 몽둥이와 가죽옷을 가방에 넣어 두었다. 둘 다 장착하고 나서거라.',S.fl.gl2?'아름: 그러고 나면 다시 내게 오너라. 줄 것이 있다.':`아름: 층계를 내려가 아래쪽 문을 나서면 도토리 언덕이다. ${EAD.wins}번만 이기고 돌아오너라.`]);S.fl.f0=1;S.fl.fw=0;save();tip('mark')}
 else if(s==1&&await LRN39.gift(T));
 else if(s==1){if((S.fl.fw|0)<EAD.wins)await talk([`아름: 도토리 언덕에서 늑돌이와 손발을 맞춰 보거라. (${S.fl.fw|0}/${EAD.wins})`]);else{await talk(['아름: 벌써 이만큼 해냈구나! 장하다.','우수수… 머리 위에서 마른 잎이 쏟아져 내렸다.','아름: 나무가 시들다니… 평생 처음 보는 일이다. 씨앗지기 새움에게 가 보거라. 나무 밑에 있을 거다.']);const r=S.fl.gl2?{sh:EAD.rw.hunt.sh}:EAD.rw.hunt;trUp(2,r);gotBar(r)}}
 else if(s==8){await talk(['아름: 새잎이 돋았구나! 네가 해냈다, 나루야.','아름: 하지만 뿌리에 묻은 이 검은 재는 바다 건너 붉은 산의 것이다. 산의 주인 타오름이 깨어난 모양이야.',FAR40.shut()?'아름: 언젠가 바다 건너 돌바람 마을로 가야 한다. 네 원소의 부족이 만나는 곳이란다. 이 뼈창이 너를 지켜 줄 거다.':'아름: 돌바람 마을로 가거라. 네 원소의 부족이 만나는 곳이란다. 이 뼈창이 너를 지켜 줄 거다.',...(ST40.home('e')?[FAR40.shut()?'아름: 하지만 먼 길을 가려면 더 단단해져야지. 그 전에 이 땅의 일을 좀 도와주겠느냐?':'아름: 굴길은 열어 두마. 그런데 그 전에 이 땅의 일을 좀 도와주겠느냐?']:[])]);if(!RG40.has('smash'))await talk([RING.smash.e]);await trDone(T,{...EAD.rw.leave,ring:'smash'},!!ST40.home('e'));if(ST40.home('e'))ST40.home('e').hint()}
 else if(s==9&&S.fl.tr=='e')await trAsk(T);
 else if(s==9)await talk(['아름: 먼 길을 왔구나! 여기는 큰 나무 앞의 뿌리터, 뿌리 부족의 마을이란다.','아름: 나무 그늘에서 푹 쉬다 가거라. 지친 몸이 금세 가벼워질 거다.']);
 else await talk([['','','아름: 씨앗지기 새움이 나무 밑에 있을 거다.','아름: 시든 싹은 도토리 언덕에 있단다. 노랗게 빛나는 자리를 찾아보거라.','아름: 장인 옹이에게 들렀느냐? 가운데 발판 오른쪽 끝에 있단다.','아름: 버섯 골짜기는 언덕 끝에 있다. 버섯 도둑을 조심하거라.','아름: 뿌리 굴 안쪽으로 가 보거라. 약초를 넉넉히 챙기고.','아름: 어서 새움에게 첫 씨앗을 가져다주거라!'][s]]);save()}
async function eaKeeper(){const s=eaS(),rest=async()=>{healAll();snd('heal');await talk(['나무 그늘에서 쉬고 모두 기운을 되찾았다!']);save();hud()};
 if(s==2){await talk(['새움: 큰일이에요, 잎이 자꾸 떨어져요!',`새움: 도토리 언덕에 이 나무의 싹이 자라는데, 그 싹들도 고개를 떨궜어요. 「시든 싹」 ${EAD.need}곳을 깨워 주세요. 흙을 북돋아 주면 돼요.`,S.fl.gl2?RING.teach.e:'새움: 이제 전투가 손에 익었죠? 「자동」을 켜면 펫과 알아서 싸울 수 있어요. 가는 길에 짐승도 한 마리 더 벗으로 삼아 보세요!']);if(S.fl.gl2)LRN39.teach();S.fl.f0=3;S.fl.fs=0;snd('buy');save();hud();try{aqUI()}catch(e){}return}
 if(s==3){const n=FR39.cnt();if(n<EAD.need)await talk([`새움: 시든 싹은 도토리 언덕에서 노랗게 빛나고 있어요. (${n}/${EAD.need})`]);else{await talk(['새움: 싹들이 깨어났군요! 나무도 숨을 돌렸어요.','떨어지던 잎이 조금 잦아들었다. 하지만 아직 다 나은 것은 아니다.','새움: 이 나무의 가장 깊은 뿌리는 버섯 골짜기 너머 뿌리 굴에 있어요. 거기서도 무슨 일이 생겼나 봐요.','새움: 그런데 골짜기로 가는 뿌리 다리가 끊어졌어요. 장인 옹이에게 도끼와 다리를 부탁해 보세요!']);trUp(4,gOwn('arm','hide')?EAD.rw.sprout:{...EAD.rw.sprout,gear:[['arm','hide']]})}return}
 if(s==7){await talk(['새움: 그게 「첫 씨앗」이에요? 나무 밑에 묻어 볼게요!','솨아아! 가지마다 새잎이 한꺼번에 돋아났다.','새움: 살아났어요, 나무가 살아났어요! 그런데… 뿌리 끝에 검은 재가 묻어 있어요. 어서 아름 족장님께 알려 주세요!']);snd('heal');trUp(8,EAD.rw.tree);return}
 await talk([s<2?'새움: 저는 나무와 씨앗을 돌보는 새움이에요. 다치면 언제든 오세요. 나무 그늘에서 쉬면 금방 나아요.':s<9?'새움: 조심해서 다녀오세요. 나무는 제가 지키고 있을게요.':'새움: 덕분에 나무가 하루가 다르게 푸르러져요. 쉬었다 가세요!']);await rest()}
// 만드는 것을 배우기 전(새 게임)에는 제작 창을 열지 않는다 (12-31)
async function eaSmith(){if(LRN39.on()&&!window.GDOFF&&eaS()<4){await talk(['옹이: 지금은 발판을 고치느라 바빠. 때가 되면 무기 만드는 법을 가르쳐 줄게!']);return}if(eaS()==4){if(!S.fl.f0m&&!gOwn('wep','flintaxe')){await talk(['옹이: 새움이가 보냈다고? 어디 보자… 그 무기로는 나뭇가지 하나 못 베겠는데.','옹이: 재료는 내가 줄게. 사냥꾼이라면 제 무기는 제 손으로 만들 줄 알아야지!']);S.fl.f0m=1;rwd(EAD.rw.make);snd('buy');save();hud();gotBar(EAD.rw.make);try{aqUI()}catch(e){}}if(!gOwn('wep','flintaxe'))await craftWin('옹이','wep');mode='talk';ui();await eaMade();return}await forgeWin('옹이')}
// 부싯돌 도끼를 만들었으면 다음 이야기로 (퀘스트 칸에서 연 제작 창을 닫을 때도 부른다)
async function eaMade(){if(eaS()!=4||!gOwn('wep','flintaxe'))return;await talk(['옹이: 하하, 첫 솜씨치고 훌륭한걸! 그 도끼로 굵은 가지 몇 개만 다듬어 줘.','뚝딱뚝딱! 옹이와 함께 끊어진 뿌리 다리를 다시 이었다.','옹이: 버섯 골짜기에 덩치 큰 수달이 눌러앉았대. 마을에서 모아 둔 버섯 바구니까지 들고 갔지 뭐야.','옹이: 사나워진 골짜기의 짐승 무리부터 몰아내고, 바구니도 찾아와 줘.']);trUp(5,EAD.rw.axe);gotBar(EAD.rw.axe)}
const eaSprout=i=>eaS()==3?FR39.bit(i,['흙을 북돋아 주자 시든 싹이 고개를 들었다!'],['시든 싹을 모두 깨웠다. 새움에게 알리자.']):0;
async function eaOtter(){if(eaS()!=5)return;if(FR39.left('f0c')){await talk([`수달 둘레에 짐승들이 잔뜩 몰려 있다. 버섯 골짜기의 짐승부터 몰아내자. (${S.fl.f0c|0}/${EAD.herd})`]);return}await talk(['덩치 큰 수달이 버섯 바구니를 끌어안고 볼이 미어지게 먹고 있다.']);if(!await trFight(EAD.otter,{bz:2,name:'버섯 도둑 수달',it:'수달이 바구니를 등 뒤로 감추고 이를 드러냈다!',sk:[{kind:'atk',w:3},{n:'버섯 던지기',kind:'all',m:.7,w:1},{n:'배치기',kind:'one',m:1.4,charge:'배를 깔고 미끄러질 준비를 한다…',w:1}]})){await talk(['수달이 다시 바구니를 끌어안았다. 체력을 채우고 다시 오자.']);return}
 await talk(['수달은 바구니를 슬그머니 내려놓고 덤불 속으로 달아났다. 버섯 바구니를 되찾았다!','굴 안에서 드르렁, 낮게 코 고는 소리가 들려온다…']);const r=LRN39.noAcc(EAD.rw.otter);trUp(6,r,1);gotBar(r)}
async function eaSleeper(){if(eaS()!=6)return;if(FR39.left('f0v')){await talk([`굴 안에 짐승 떼가 가득해 다가갈 수 없다. 뿌리 굴의 짐승부터 몰아내자. (${S.fl.f0v|0}/${EAD.herd})`]);return}await talk(['나무의 가장 깊은 뿌리를 커다란 돌말이가 깔고 누워 있다. 쿨쿨 잠들었다!','살살 흔들어 깨워 보았지만, 단잠을 깨운 것이 몹시 못마땅한 모양이다.']);if(!await trFight(EAD.sleeper,{bz:2.2,name:'잠꾸러기 돌말이',it:'잠에서 깬 돌말이가 등껍질을 곤두세웠다!',sk:[{kind:'atk',w:3},{n:'데굴데굴',kind:'all',m:.75,w:1},{n:'등껍질 박치기',kind:'one',m:1.5,charge:'몸을 둥글게 말고 힘을 모은다…',w:1}]})){await talk(['돌말이는 하품을 하고 다시 뿌리 위에서 잠들었다. 체력을 채우고 다시 오자.']);return}
 await talk(['돌말이가 데굴데굴 굴러 뿌리에서 비켜났다. 하품을 하더니 그 자리에서 또 잠든다.','꿀꺽꿀꺽, 눌려 있던 뿌리가 땅의 물을 힘차게 빨아올린다.','뿌리 틈에서 금빛으로 빛나는 씨앗 하나가 굴러 나왔다. 「첫 씨앗」을 받았다!']);S.fl.f0=7;LRN39.giveAcc();healAll();save();hud();try{aqUI()}catch(e){}
 log('뿌리터로 돌아갈까?');if(AQ.on||await choose(['바로 돌아간다','걸어서 간다'])==0)await FR39.go('ea_vil',...vp(3,5),'뿌리터',null)}
T.plan=s=>{const N=EN,to=(n,txt,o)=>({to:n,txt,...o});switch(s){case 0:return to(N.ea_elder,'족장 아름에게 가기');case 1:return(S.fl.fw|0)<EAD.wins?{hunt:'ea_hill',txt:`도토리 언덕에서 짐승과 싸워 이기기 (${S.fl.fw|0}/${EAD.wins})`}:to(N.ea_elder,'족장 아름에게 돌아가기');case 2:return to(N.ea_keeper,'씨앗지기 새움에게 가기');
  case 3:{const n=FR39.near('ea_hill','ea_sprout');return n&&FR39.cnt()<EAD.need?to(n,`도토리 언덕에서 시든 싹 깨우기 (${FR39.cnt()}/${EAD.need})`):to(N.ea_keeper,'새움에게 알리기')}
  case 4:return to(N.ea_smithw,'장인 옹이에게 가기');case 5:return FR39.left('f0c')?{hunt:'ea_vale',txt:FR39.herd('f0c','ea_vale')}:to(N.otter,'버섯 골짜기의 버섯 도둑 찾아가기',{boss:1});case 6:return FR39.left('f0v')?{hunt:'ea_cave',txt:FR39.herd('f0v','ea_cave')}:to(N.sleeper,'뿌리 굴 안쪽 살펴보기',{boss:1});case 7:return to(N.ea_keeper,'새움에게 첫 씨앗 가져다주기');case 8:return to(N.ea_elder,'족장 아름에게 알리기')}return null};
T.made=eaMade;FR39.ready(T);
}
