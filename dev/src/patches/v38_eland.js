/* ---------- 땅의 땅 넓히기 (2027-01-01) ---------- 손님의 큰 이야기(v38_earth2.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_earth2.js 의 maps
   뿌리 굴 안쪽 너머 → ea_loam 몽글밭(56~59): 뒤집이가 갈아 놓은 부드러운 흙밭. 마른 물길이 등긁개 바위에 막혀 있다가 e36 에서 흐른다
   뿌리터 맨 위 발판 → ea_bough 햇가지(57~60): 큰 나무의 높은 가지. 둘레는 모두 잎이고 가지 위로만 걷는다. 가지는 deck39 가 그린다
   그림과 바닥을 받는 법은 불의 땅과 같다(M.ks39, M.tex39, M.tx2. v38_fland.js 의 설명) */
if(EAD&&window.ES40&&TR39.e&&TR39.e.tool&&globalThis.landKit){
const T=TR39.e,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('e',id)),guest=()=>!!(window.ST40&&ST40.did('a','w38')),{dyn,clear,pickW,hs,K}=landKit(T,'e2'),fx=()=>window.ST40&&ST40.e?ST40.e.fx:{},hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()};
for(const k of['ea_loam','ea_bough'])EAD.zones[k]={n0:[1,3],...ES40.maps[k]};
/* ----- 몽글밭 ----- */
{const m=gen(46,30,1409,{grass:0,water:0,wall:.045,path:[[3,21],[13,21],[13,12],[25,12],[25,19],[37,19],[37,9]]}),
 M=mk0('ea_loam',{m,gr:'#80603e',gr2:'#8a7a36',pc:'#c8a878',bgm:'jungle',mixAt:(x,y)=>hs(x>>2,y>>2)>.74?.45:9,tx:['grass','dirt','cpath','water'],tx2:['ea2_loam','ea_moss','ea2_dry','ea_moss'],tex39:['ea2_loam','ea2_dry'],ks39:K(['el_mound','el_paw','el_pool','el_roots','el_scratch','el_heap','el_channel','el_bed','es_mark','es_sprout']),
  bt39:[['rock',84],['el_mound',120],['mushes',90],['root',150],['el_roots',130],['mush',110],['rock',74],['bush',92]],
  rim39:pickW(q=>q<.4?['root',190+q*80]:q<.62?['tree',220+q*60]:q<.8?['mush',150+q*40]:['rock',130],q=>q<.3?['rock',78]:q<.52?['bush',80]:q<.72?['el_mound',104]:q<.88?['mushes',78]:['el_roots',110],q=>q<.55?['rock',62]:['mushes',62],q=>q<.45?['bush',120]:q<.75?['mushes',104]:['rock',104])});M.inn39=M.rim39;
 for(const[x,y,r]of[[5,21,3],[26,14,4],[36,9,3.4],[39.6,13,3],[17,14,2.4],[30,12,3]])clear(M,x,y,r);
 way(M,[[25,13],[27.4,13.6]],.8);
 // 물길: 화면에서 오른쪽 위에서 왼쪽 아래로. 위에서 바위와 돌더미가 막고 있다. e36 에서 물이 흐른다
 const wet=()=>did('e36')||!!fx().water;
 dyn(M,31.4,5,()=>[wet()?'el_channel':'el_heap',190],{r:1.1,oy:16});for(const[x,y]of[[31.2,8.8],[30.6,12.2]]){put(M,'el_channel',x,y,178,{oy:14,dd:-1.6});hd(M,wet)}
 for(const[x,y,w]of[[31.6,8,60],[30.2,9.4,54],[31.4,11.2,58],[29.8,12.8,56]]){put(M,'rock',x,y,w,{oy:6});hd(M,()=>!wet())} // 마른 물길에 남은 돌
 // 등긁개 바위: 물길을 막고 있다가 볕 드는 데로 옮겨진다
 const mv=()=>did('e36')||!!fx().moved;put(M,'el_scratch',33.4,6.6,170,{r:1,oy:20});hd(M,()=>!mv());
 put(M,'el_pool',15.4,15.8,166,{r:1,oy:18});put(M,'el_pool',8.4,15.4,130,{r:.8,oy:14});put(M,'el_pool',40.6,22.6,150,{r:.9,oy:16});
 // 고른 밭과 도담의 표시(e33 뒤), 그 곁의 싹(e36 뒤)
 const bed=()=>did('e33')||!!fx().bed;for(const[x,y]of[[27.2,15.6],[29.4,15]]){put(M,'el_bed',x,y,150,{oy:14,dd:-1.6});hd(M,bed)}
 for(const[x,y]of[[26.6,15],[27.8,16.2],[29,14.4],[30.2,15.6]]){put(M,'es_mark',x,y,34,{oy:4});hd(M,bed)}
 for(const[x,y,f]of[[27.4,15.2,()=>did('e36')||fx().spr],[29.6,14.8,()=>did('e37')],[28.4,16.4,()=>did('e38')],[30.4,15,()=>did('e38')]]){put(M,'es_sprout',x,y,34,{oy:4});hd(M,()=>!!f())}
 for(const[x,y,w]of[[9,18.6,64],[17.4,9,66],[21,14.4,60],[34,15.6,62],[41,17.6,66],[22.4,22.4,64]])put(M,'el_mound',x,y,w*1.9,{oy:10});
 for(const[x,y,fl]of[[8,20],[11.4,18.2,1],[14.6,14.2],[18.4,10.6,1],[28.4,18],[33.6,17.4,1],[38.4,15.4]])put(M,'el_paw',x,y,104,{oy:12,dd:-1.6,fl:!!fl});
 for(const[x,y,w]of[[20.4,6.4,170],[11.4,8.6,150],[35.6,24.4,160],[43,12.4,150]])put(M,'root',x,y,w,{r:.8,oy:10});
 M.exits.push({x:3,y:21,to:'ea_cave2',tx:22,ty:11,st38:1})}
// 뿌리 굴 안쪽에서 몽글밭으로. 마른 뿌리 더미(e27)를 치우면 열린다. 가장 깊은 뿌리가 품은 첫 씨앗
{const A=MAPS.ea_cave2;A.m[11][23]=4;A.exits.push({x:23,y:11,to:'ea_loam',tx:4,ty:21,st38:2,lk:()=>guest()&&did('e27'),get msg(){return guest()?'마른 뿌리가 길을 막고 있다.':'굴 깊은 곳이다. 마른 뿌리로 막혀 있다.'}});
 way(A,[[18,10],[16,12.4],[14,13]],.8);clear(A,14,13,2.4);A.ks39=[...(A.ks39||[]),...K(['es_first'])];A.fr=A.fr.filter(o=>!(o.k=='o_ea_root'&&Math.abs(o.x-16)<1.6&&Math.abs(o.y-13)<1.6));
 put(A,'root',12.4,14.2,190,{r:.9,oy:16});put(A,'es_first',13,14.1,54,{oy:2,gl:[-34,86,1]});hd(A,()=>guest()&&did('e28')&&!did('e38')&&!fx().plant)}
/* ----- 햇가지 ----- BR 가지마다 [꺾이는 점들, 반너비] */
const BR=T.bough39=[[[[2,26],[10,22.6],[17,18.4],[24,16],[31,14],[39,9.4]],2.1],[[[17,18.4],[17.6,11.6],[21.6,6.4]],1.7],[[[24,16],[29.6,20.8],[37,22.6]],1.7]];
{const w=44,h=30,near=(x,y,p=0)=>BR.some(([L,r])=>L.some((q,i)=>{if(!i)return false;const[a,b]=L[i-1],[c,d]=q,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));return Math.hypot(x-a-(c-a)*t,y-b-(d-b)*t)<=r+p})),
 m=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x&&y&&x<w-1&&y<h-1&&near(x,y,-.35)?0:22)),
 M=mk0('ea_bough',{m,gr:'#c9a63e',gr2:'#9a7446',pc:'#b08a58',bgm:'grass',mixAt:(x,y)=>near(x,y)?-1:9,tx:['grass','dirt','cpath','water'],tx2:['ea2_gold','ea2_bark','ea2_bark','ea2_gold'],tex39:['ea2_gold','ea2_bark'],ks39:K(['eb_leaf','eb_branch','eb_nest','eb_acorn','eb_shelf','eb_step','eb_stump','eb_stump2','eb_tied']),
  bt39:[['eb_leaf',150],['eb_acorn',130],['eb_leaf',120],['eb_branch',150],['eb_shelf',110],['eb_leaf',140],['eb_nest',110],['eb_leaf',110]]});
 for(const[L]of BR)way(M,L.map(([x,y])=>[Math.round(x),Math.round(y)]),.8);
 // 가지: 어두운 테두리와 그늘, 나무껍질, 위쪽의 볕. 칸의 자(칸 하나 = 1)로 그린다
 M.deck39=r=>{const bk=IM.ea2_bark;if(!bk)return;const q=1.5,x=r.c.getContext('2d'),pt=x.createPattern(bk,'repeat');x.save();x.setTransform(32*q,16*q,-32*q,16*q,r.ox*q,r.oy*q);pt.setTransform(new DOMMatrix([1/64,-1/64,1/32,1/32,0,0]).scale(.55));x.lineCap='round';x.lineJoin='round';
  const line=(L,lw,st,dx=0,dy=0)=>{x.lineWidth=lw;x.strokeStyle=st;x.beginPath();x.moveTo(L[0][0]+dx,L[0][1]+dy);for(let i=1;i<L.length-1;i++){const[a,b]=L[i],[c,d]=L[i+1];x.quadraticCurveTo(a+dx,b+dy,(a+c)/2+dx,(b+d)/2+dy)}const e=L[L.length-1];x.lineTo(e[0]+dx,e[1]+dy);x.stroke()};
  for(const[L,R]of BR)line(L,R*2+1.3,'rgba(58,40,8,.34)',.9,.9);for(const[L,R]of BR)line(L,R*2+.8,'#4a2c12');for(const[L,R]of BR)line(L,R*2+.46,'#8a5e30');for(const[L,R]of BR)line(L,R*2+.1,pt);
  x.globalCompositeOperation='multiply';for(const[L,R]of BR)line(L,R*.7,'rgba(120,84,48,.42)',R*.62,R*.62);x.globalCompositeOperation='lighter';for(const[L,R]of BR)line(L,R*.8,'rgba(120,96,40,.28)',-R*.42,-R*.42);x.restore()};
 // 가지 둘레의 잎. 아래쪽(사람 앞)에는 작은 것만, 위쪽에는 크게
 for(let i=0;i<520;i++){const x=.5+hs(i,3)*(w-1),y=.5+hs(i,7)*(h-1);if(near(x,y,.75))continue;const front=near(x-1.2,y-1.2,1.1)||near(x-2.2,y-2.2,1.1),k=hs(i,11);if(front&&k>.5)continue;put(M,front?'eb_leaf':k<.72?'eb_leaf':k<.84?'eb_acorn':k<.94?'eb_branch':'tree',x,y,front?58+hs(i,13)*22:k<.72?110+hs(i,13)*70:k<.84?120:k<.94?170:230,{oy:front?6:12,fl:hs(i,17)<.5,dd:front?-.4:-1})}
 for(const[k,x,y,w0,o]of[['eb_nest',22.4,5.4,120,{r:.9}],['eb_shelf',16,12.6,88,{oy:8}],['eb_shelf',33.6,21.2,92,{oy:8}],['eb_acorn',38.6,23.6,104,{oy:8}],['eb_acorn',25.6,14.2,84,{oy:4}],['eb_leaf',12.6,20,74,{oy:6}],['eb_leaf',20,18.8,66,{oy:6}],['eb_leaf',28.4,13.2,70,{oy:4}],['eb_step',8.4,24.2,120,{oy:14,dd:-1.6}]])put(M,k,x,y,w0,o);
 // 마을에서 가장 넓은 가지: 밑동 → 벤 밑동과 밧줄로 받친 가지 (e37)
 const cut=()=>did('e37')||!!fx().bough;dyn(M,32.4,11.6,()=>[cut()?'eb_stump2':'eb_stump',150],{r:.8,oy:16});put(M,'eb_tied',29.2,12.6,150,{oy:12});hd(M,cut);
 M.exits.push({x:3,y:25,to:'ea_vil',tx:10,ty:18})}
// 뿌리터 맨 위 발판에서 가지로 오르는 길
{const V=MAPS.ea_vil;V.ks39=[...(V.ks39||[]),...K(['eb_branch'])];put(V,'eb_branch',12.2,15.6,150,{oy:6});hd(V,guest);V.exits.push({x:11,y:17,to:'ea_bough',tx:5,ty:25,lk:()=>guest()&&did('e33'),get msg(){return guest()?'큰 나무 위로 오르는 가지다. 아직 오를 일이 없다.':'큰 나무 위로 오르는 가지다. 족장 아름이 위험하다고 했다.'}})}
T.maps.push('ea_loam','ea_bough');{const o0=T.open;T.open=k=>k=='ea_loam'?guest()&&did('e27'):k=='ea_bough'?guest()&&did('e33'):o0(k)}
{const f=T.isl.at.ea_cave2;Object.assign(T.isl.at,{ea_loam:trAff([[3,21],[366,44]],[[42,9],[404,36]],[[25,12],[384,40]]),ea_bough:trAff([[3,25],[92,84]],[[39,9],[128,66]],[[24,16],[110,74]])})}
}
