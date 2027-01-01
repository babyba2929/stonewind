/* ---------- 물의 고향 넓히기 (2027-01-01) ---------- 물에서 태어난 저장의 큰 이야기(v38_water3.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_water3.js 의 maps
   산호 숲 바깥 → wa_isle 징검모래섬(11~20): 옥빛 바다 위의 작은 섬들. 물이 빠져 드러난 모래길로 이어진다. IS 섬 [x, y, 반지름], BG 모래길 [섬, 섬]
   징검모래섬 끝 → wa_yard 껍질마당(20~30): 큰 빈 소라와 조개껍데기가 쌓인 바닷가. 안쪽 위가 바깥 물가
   그림과 바닥을 받는 법은 불의 땅과 같다(M.ks39, M.tex39, M.tx2. v38_fland.js 의 설명) */
if(WAD&&window.SH40&&TR39.w&&TR39.w.tool&&globalThis.landKit){
const T=TR39.w,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('wh',id)),{dyn,clear,pickW,hs,K}=landKit(T,'m2'),born=()=>!!(S&&S.fl&&S.fl.tr=='w'),fx=()=>window.ST40&&ST40.wh?ST40.wh.fx:{},now=()=>{const q=born()&&window.ST40&&ST40.wh&&ST40.wh.Q();return q?q.id:''},hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()};
for(const k of['wa_isle','wa_yard'])WAD.zones[k]={n0:[1,3],...SH40.maps[k]};
/* ----- 산호 숲에서 나가는 뱃길 ----- 나뭇가지와 잎양산이 막고 있다가 m21 에서 열린다 */
{const C=MAPS.wa_coral,open=()=>did('m21')||!!fx().way;way(C,[[12,15],[12,19],[9,21]],.8);clear(C,11,19,2.2);C.m[21][9]=4;C.ks39=(C.ks39||[]).concat(K(['wi_drift','ws_boat2']));
 C.exits.push({x:9,y:21,to:'wa_isle',tx:5,ty:25,lk:()=>born()&&did('m21'),get msg(){return born()&&now()=='m21'?'나뭇가지가 뱃길을 막고 있다.':'산호 숲 바깥의 뱃길이다. 지금은 물이 깊다.'}});
 for(const[x,y,w]of[[10.4,20.4,140],[12.6,20.6,120],[9,19.4,118]]){put(C,'wi_drift',x,y,w,{oy:10});hd(C,()=>born()&&!open())}
 put(C,'ws_boat2',7.4,20.6,150,{r:.7,oy:14});hd(C,()=>born()&&open())}
/* ----- 징검모래섬 ----- */
{const IS=[[5,25,3.6],[13.5,21.6,3.6],[20.5,15.4,4.2],[29,18.6,3.6],[34.6,12.2,4.3],[41,7.2,3.8],[19.6,25.4,2.7],[13,11,2.8],[33.6,24.4,2.8],[27.2,7.8,2.8]],BG=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[2,7],[3,8],[4,9]],w=47,h=31,
 sg=(x,y,a,b)=>{const t=Math.max(0,Math.min(1,((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/((b[0]-a[0])**2+(b[1]-a[1])**2)));return Math.hypot(x-a[0]-(b[0]-a[0])*t,y-a[1]-(b[1]-a[1])*t)},
 near=(x,y,p=0)=>IS.some(([a,b,r],i)=>Math.hypot(x-a,(y-b)*1.06)<=r+p+Math.sin(Math.atan2(y-b,x-a)*3+i)*.45)||BG.some(([a,b])=>sg(x,y,IS[a],IS[b])<=1.25+p+Math.sin(x*1.1+y*.8)*.2),
 m=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x&&y&&x<w-1&&y<h-1&&near(x,y)?0:3)),isl=(x,y,p=0)=>IS.some(([a,b,r])=>Math.hypot(x-a,y-b)<=r+p),
 M=mk0('wa_isle',{m,sea39:(x,y)=>x<0||y<0||x>=w||y>=h||m[y][x]==3,gr:'#f0dec0',gr2:'#ecd0b0',pc:'#ecdcb8',bgm:'grass',mixAt:(x,y)=>isl(x,y)?9:.34,tx:['sand','dirt','cpath','water'],tx2:['wa3_white','wa3_wave','wa3_white','wa3_jade'],tex39:['wa3_white','wa3_wave','wa3_jade'],ks39:K(['wi_rock','wi_isle','wi_pool','wi_red','wi_black','wi_dent','wi_oar','wi_drift','wm_weed','wk_shop','wk_roof','wk_boat']),
  bt39:[['wi_isle',150],['wi_rock',150],['coral',92],['wi_isle',130],['clam',84],['wi_rock',130],['weed',84],['wi_isle',140]]});
 for(const[a,b]of BG)way(M,[IS[a],IS[b]].map(([x,y])=>[Math.round(x),Math.round(y)]),.8);
 // 바다 위의 바위와 물풀 섬. 걷는 길 앞(화면 아래)에는 낮은 것만
 for(let i=0;i<170;i++){const x=1+hs(i,3)*(w-2),y=1+hs(i,7)*(h-2);if(near(x,y,1.2))continue;const front=near(x-1.5,y-1.5,1.2)||near(x-2.8,y-2.8,1.2),k=hs(i,11);if(M.fr.some(o=>Math.hypot(o.x-x,o.y-y)<2.4))continue;put(M,k<.42?'wi_rock':k<.74?'wi_isle':k<.88?'coral':'weed',x,y,k<.42?front?78:128+hs(i,13)*36:k<.74?front?76:124+hs(i,13)*34:k<.88?front?54:82:front?50:74,{oy:8,fl:hs(i,17)<.5,dd:front?-.4:0})}
 // 섬마다 가장자리의 바위와 물풀
 for(const[a,b,r]of IS)for(let i=0;i<5;i++){const t=hs(a+i,b)*6.283,X=a+Math.cos(t)*(r-.5),Y=b+Math.sin(t)*(r-.5),fr=Math.cos(t)+Math.sin(t)>.3;if(BG.some(([p,q])=>sg(X,Y,IS[p],IS[q])<1.9)||M.fr.some(o=>Math.hypot(o.x-X,o.y-Y)<1.8))continue;const k=hs(i*3+a,b+5);put(M,k<.4?'wi_isle':k<.7?'wi_rock':k<.86?'coral':'clam',X,Y,k<.4?fr?66:110:k<.7?fr?72:116:k<.86?60:52,{oy:8,r:fr?0:.5,fl:i%2==0,dd:fr?-.4:0})}
 put(M,'wi_pool',14.8,10.2,128,{oy:12});put(M,'wi_pool',20.2,26,120,{oy:12});
 // 이야기의 자리: 섬이 있던 눌린 모래(m22), 없어진 가게(m23), 지붕과 배 뼈대(m26), 여벌 노(m2a 뒤부터 m33 까지)
 put(M,'wi_dent',8.2,24.2,148,{oy:12,dd:-1.6});hd(M,()=>/^m22$/.test(now()));put(M,'wi_dent',21.6,17.4,130,{oy:10,dd:-1.6});hd(M,()=>did('m22')&&!did('m28'));
 put(M,'wk_shop',19.4,13.2,150,{r:1,oy:16});hd(M,()=>now()=='m23'&&!fx().shop);
 put(M,'wk_roof',30.4,17,156,{r:.9,oy:14});hd(M,()=>now()=='m26'&&!fx().roof);put(M,'wk_boat',27.2,16.4,128,{r:.7,oy:12});hd(M,()=>now()=='m26'&&!fx().roof);
 put(M,'wi_oar',39.4,7.2,82,{oy:8});hd(M,()=>did('m2a')&&!did('m33')&&!fx().oar||!!fx().planted);
 // 옆섬이의 등인 줄 모르고 올라선 섬(m28): 갈라진 붉은 돌과 흰 줄이 있는 검은 돌
 for(const[k,x,y,s]of[['wi_red',33.2,10,104],['wi_black',36.4,11,120]]){put(M,k,x,y,s,{r:.7,oy:12});hd(M,()=>now()=='m28'&&!fx().walk)}
 M.exits.push({x:3,y:26,to:'wa_coral',tx:10,ty:19,lb:'산호 숲'},{x:43,y:5,to:'wa_yard',tx:4,ty:7,lk:()=>born()&&did('m2b'),msg:'물이 빠지면 껍질마당까지 걸어서 간다. 아직 갈 일이 없다.'});
 m[26][3]=4;m[26][4]=4;m[5][43]=4;m[6][42]=4}
/* ----- 껍질마당 ----- */
{const sea=(x,y)=>y<Math.max(0,(x-16)*.34)+1.6+Math.sin(x*.5)*.5&&y<6.4+Math.sin(x*.5)*.5,m=gen(47,30,1907,{grass:0,water:0,wall:.05,path:[[3,7],[11,7],[11,15],[21,15],[21,22],[32,22],[32,13],[43,13]]});
 for(let y=0;y<9;y++)for(let x=0;x<47;x++)if(sea(x,y))m[y][x]=3;else if(y<=7&&x>18&&m[y][x]==1)m[y][x]=x==46?1:0;
 const M=mk0('wa_yard',{m,sea39:sea,gr:'#ecd6b4',gr2:'#ecd0b0',pc:'#f0dec0',bgm:'grass',mixAt:(x,y)=>hs(x>>2,y>>2)>.62?.3:9,tx:['sand','dirt','cpath','water'],tx2:['wa3_shell','wa3_wave','wa3_white','wa3_jade'],tex39:['wa3_shell','wa3_wave','wa3_white','wa3_jade'],ks39:K(['wy_big','wy_long','wy_clam','wy_line','wy_shard','wy_home','wy_stuck','wy_pile','wy_wave','wk_haul','wi_rock']),
  bt39:[['wy_big',170],['coral',92],['wy_pile',150],['wy_clam',130],['clam',84],['wy_long',160],['wy_shard',120],['coral',88]],
  rim39:pickW(q=>q<.3?['wy_big',210+q*120]:q<.56?['wy_clam',200+q*50]:q<.78?['wy_pile',200]:['wy_long',220],q=>q<.3?['coral',84]:q<.5?['rock',68]:q<.68?['wy_stuck',92]:q<.84?['wy_pile',104]:['weed',72],q=>q<.5?['wy_shard',74]:q<.8?['rock',56]:['clam',54],q=>q<.45?['wy_pile',112]:q<.8?['coral',118]:['wy_shard',110])});M.inn39=M.rim39;
 for(const[x,y,r]of[[5,8,3.2],[11,12,2.6],[14,16,3.4],[20,16,2.8],[22,21,3],[27,22,3.4],[32,19,3],[35,13,3.6],[40,13,4],[42,11,3]])clear(M,x,y,r);
 // 커다란 것들
 for(const[k,x,y,s,fl]of[['wy_big',8,4.6,190],['wy_clam',13.6,5.4,180],['wy_long',16.6,11.8,190],['wy_big',24.6,17.4,200,1],['wy_clam',26.6,25.6,170],['wy_pile',17.4,19,170],['wy_long',28.6,17.6,180,1],['wy_pile',36.6,18.4,170],['wy_big',6.4,12.4,190],['wy_stuck',14,12.6,104],['wy_stuck',30,26,110],['wy_clam',41,18.6,180,1]]){clear(M,x,y,1);put(M,k,x,y,s,{r:1,oy:16,fl:!!fl})}
 for(const[x,y,s]of[[9.6,9.4,150],[18.4,16.8,160],[28.8,20.4,160],[37.6,14.6,170]])put(M,'wy_wave',x,y,s,{oy:12,dd:-1.8});
 // 흰 줄이 감긴 소라: 여기 있는 것이 모두 그렇다(m31). 이웃이 모여 사는 소라 집(m36). 속까지 곧은 소라(m37): m38 에서 굴림받침에 싣는다
 for(const[x,y,s]of[[7.4,6.2,112],[12.8,9.6,104],[9.2,14.4,108],[15.8,14.2,96]])put(M,'wy_line',x,y,s,{r:.6,oy:10});
 put(M,'wy_home',29.4,23.8,200,{r:1.1,oy:18});
 dyn(M,40.6,10.4,()=>[fx().haul?'wk_haul':'wy_long',fx().haul?250:260],{r:1.2,oy:22});hd(M,()=>!did('m38'));
 M.exits.push({x:3,y:7,to:'wa_isle',tx:42,ty:7,st38:1,lb:'징검모래섬'})}
T.maps.push('wa_isle','wa_yard');{const o0=T.open;T.open=k=>k=='wa_isle'?born()&&did('m21'):k=='wa_yard'?born()&&did('m2b'):o0(k)}
Object.assign(T.isl.at,{wa_isle:trAff([[5,25],[262,146]],[[41,7],[330,142]],[[20,15],[294,140]]),wa_yard:trAff([[3,7],[338,142]],[[43,13],[398,146]],[[21,22],[364,154]])});
}
