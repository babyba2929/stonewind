/* ---------- 바람의 땅 넓히기 (12-31) ---------- 손님의 큰 이야기(v38_wind2.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_wind2.js 의 maps
   메아리 벼랑 아래 → ai_knot 매듭골(36~39): 이끼 낀 바위 골짜기. 낡은 밧줄이 얽혀 있고, 한가운데에 발굽에 패인 둥근 흙길이 있다
   휘파람 굴 안쪽 → ai_ridge 하늘등(40~45): 산꼭대기의 은백색 억새 벌판. 한가운데에 풀 한 포기 없이 닳은 큰 둥근 길
   그림과 바닥을 받는 법은 불의 땅과 같다(M.ks39, M.tex39, M.tx2. v38_fland.js 의 설명) */
if(AID&&window.WS40&&TR39.a&&TR39.a.tool&&globalThis.landKit){
const T=TR39.a,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('a',id)),guest=()=>!!(window.ST40&&ST40.did('f','f3b')),{dyn,deco,clear,pickW,hs,K}=landKit(T,'w2'),now=id=>!!(window.ST40&&ST40.a&&ST40.a.Q()&&ST40.a.Q().id==id);
for(const k of['ai_knot','ai_ridge'])AID.zones[k]={n0:[1,3],...WS40.maps[k]};
/* ----- 매듭골 ----- */
{const R=[24,15,8.2],m=gen(46,30,1013,{grass:0,water:0,wall:.06,path:[[3,22],[11,22],[11,20]]}),
 M=mk0('ai_knot',{m,gr:'#7f8a96',gr2:'#7d9645',pc:'#a58f86',bgm:'jungle',mixAt:(x,y)=>Math.hypot(x-24,y-15)<7?.3:hs(x>>2,y>>2)>.6?.4:9,tx:['stone','grass','cpath','water'],tx2:['ai_rockf','ai3_moss','ai3_earth','ai_grass2'],tex39:['ai3_moss','ai3_earth'],ks39:K(['ak_rock','ak_post','ak_tangle','ak_hoof','ak_fence','ak_gnawed','ak_knife']),
  bt39:[['ak_rock',120],['reed',96],['crag',110],['ak_tangle',150],['reed',110],['ak_rock',150],['arch',130],['rock',84]],
  rim39:pickW(q=>q<.56?['ak_rock',205+q*110]:q<.78?['crag',170+q*50]:q<.92?['arch',205]:['tree',230],q=>q<.34?['ak_rock',118]:q<.56?['reed',98]:q<.72?['crag',88]:q<.86?['ak_rock',92]:['arch',112],q=>q<.55?['rock',72]:['reed',76],q=>q<.45?['ak_rock',120]:q<.8?['reed',108]:['rock',112])});M.inn39=M.rim39;
 for(let y=1;y<29;y++)for(let x=1;x<45;x++){const d=Math.hypot(x-R[0],y-R[1]);if(Math.abs(d-R[2])<=1.15)m[y][x]=4;else if(d<R[2]+2.6&&m[y][x]==1)m[y][x]=0}
 way(M,[[11,22],[13.5,20.5],[16.6,18.2]],.8);way(M,[[31.4,11.4],[35,9],[41,9]],.8);for(const[x,y,r]of[[5,22,3],[12,21,2.4],[39,9,2.8],[35,9,2]])clear(M,x,y,r);
 // 둥근 길 안쪽의 얽힌 바위와 길 둘레의 말뚝
 for(const[k,x,y,w,o]of[['ak_tangle',21.6,12.2,178,{r:1}],['ak_rock',26.4,13.4,166,{r:1}],['ak_tangle',26.6,18,166,{r:1}],['ak_rock',21.6,17.6,120,{r:.7}],['reed',24,15.4,104],['reed',19.4,14.6,92],['reed',28.6,15.6,96],
  ['ak_post',15.4,12.6,52,{r:.4}],['ak_post',18.6,7.4,52,{r:.4}],['ak_post',27.6,5.2,52,{r:.4}],['ak_post',33.6,14.6,52,{r:.4}],['ak_post',31.6,21.4,52,{r:.4}],['ak_post',23.4,25,52,{r:.4}],['ak_post',16.8,22.2,52,{r:.4}],
  ['ak_fence',21.6,5.6,150,{oy:10}],['ak_gnawed',34.2,17.6,118,{oy:8}],['ak_post',33.8,8.2,56,{r:.4}],['ak_tangle',39.6,7,190,{r:1.2}],['ak_fence',5.6,18.4,150,{oy:10}]])put(M,k,x,y,w,o);
 // 도랑처럼 패인 길의 발굽 자국. 바닥에 붙은 그림이라 늘 발밑에 그린다
 for(let i=0;i<16;i++){const a=i/16*6.283+.2;put(M,'ak_hoof',R[0]+Math.cos(a)*R[2],R[1]+Math.sin(a)*R[2],66,{oy:12,dd:-1.6,fl:i%2==0})}
 // 무두가 꽂아 둔 돌칼 (w25 를 하는 동안)
 put(M,'ak_knife',15.6,20.4,30,{oy:8});M.fr[M.fr.length-1].hd=()=>!(now('w25')&&ST40.a.st(ST40.a.Q())>0);
 M.exits.push({x:3,y:22,to:'ai_cliff',tx:27,ty:19})}
// 메아리 벼랑에서 아래로 내려가는 길
{const A=MAPS.ai_cliff;clear(A,27,18,2.6);way(A,[[27,14],[27,20]],.6);A.exits.push({x:27,y:20,to:'ai_knot',tx:4,ty:22,lk:()=>guest()&&did('w24'),get msg(){return guest()?'골짜기로 내려가는 길에 낡은 줄이 거미줄처럼 얽혀 있다.':'벼랑 아래로 내려가는 길이다. 낡은 줄로 막혀 있다.'}});
 A.ks39=K(['ar_knot','ak_fence']);put(A,'ar_knot',34.6,6.4,104,{r:.6})}
// 휘파람 굴의 바람구멍: 가죽으로 막혀 있다가 이야기(w26)에서 연다
{const A=MAPS.ai_cave,p=WS40.pos.w26[0],op=()=>did('w26')||!!(ST40.a&&ST40.a.fx.hole);A.ks39=K(['ak_hole','ak_hole2']);dyn(A,p[0]+.9,p[1]-2.1,()=>[op()?'ak_hole2':'ak_hole',164],{r:1})}
/* ----- 하늘등 ----- RG 는 둥근 길의 한가운데와 반지름. 구름뿔이 이 길을 돈다(v38_wind2.js) */
const RG=T.ring39=[26,16,9.4];
{const m=gen(50,33,1187,{grass:0,water:0,wall:.035,path:[[3,26],[11,26],[11,25]]}),cut=()=>did('w36')||!!(ST40.a&&ST40.a.fx.cut&&ST40.a.Q().id=='w36'),far=(x,y)=>Math.hypot(x-RG[0],y-RG[1])-RG[2],
 M=mk0('ai_ridge',{m,gr:'#b9cbdc',gr2:'#a8bccf',pc:'#b7a196',bgm:'grass',mix:9,tx:['grass','grass','cpath','water'],tx2:['ai3_reed','ai3_earth','ai3_grit','ai_grass2'],tex39:['ai3_reed','ai3_earth','ai3_grit'],ks39:K(['ar_reed','ar_pillar','ar_rock','ar_knot','ar_knot2','ak_fence','ak_post','ar_sprout','ar_rope']),
  bt39:[['ar_reed',120],['ar_rock',96],['ar_reed',96],['ar_pillar',150],['ar_reed',130],['ar_rock',84],['ar_reed',104]],
  rim39:pickW(q=>q<.42?['ar_reed',190+q*80]:q<.78?['ar_pillar',190+q*70]:['ar_rock',170],q=>q<.5?['ar_reed',104]:q<.8?['ar_rock',86]:['ar_pillar',120],q=>q<.6?['ar_rock',70]:['ar_reed',72],q=>q<.62?['ar_reed',112]:['ar_rock',108])});M.inn39=M.rim39;
 for(let y=1;y<32;y++)for(let x=1;x<49;x++){const d=far(x,y);if(Math.abs(d)<=1.25)m[y][x]=4;else if(d<2.8&&m[y][x]==1)m[y][x]=0}
 way(M,[[11,26],[14.6,24.6],[18.6,22]],.8);for(const[x,y,r]of[[5,26,3],[13,25,2.4]])clear(M,x,y,r);
 // 둘레의 바위 기둥과 낡은 줄. 줄은 w36 에서 끊긴다
 for(const[k,x,y,w,o]of[['ar_pillar',13.4,11.4,190,{r:.9}],['ar_pillar',20.4,4.2,170,{r:.8}],['ar_pillar',35.4,4.6,210,{r:.9}],['ar_pillar',39,14,180,{r:.9}],['ar_rock',37.4,22.6,130,{r:.7}],['ar_pillar',31.6,28.4,130,{r:.7}],['ar_rock',17,28.6,120,{r:.6}],['ar_rock',26,15.4,120,{r:.6}]])put(M,k,x,y,w,o);
 for(const[x,y,w]of[[14.8,15.6,66],[23.6,3.8,66],[33.8,6.4,66],[38,18.4,66],[33.4,25.6,66],[21,27.2,66]])dyn(M,x,y,()=>[cut()?'ar_knot2':'ar_knot',w],{r:.4,oy:8});
 dyn(M,20,14,()=>[cut()?'ar_knot2':'ar_knot',cut()?128:100],{r:.7,oy:8}); // 할아버지의 매듭
 // 다 끝난 뒤(w38) 둥근 길에 어린 억새가 돋는다
 for(let i=0;i<34;i++){const a=i/34*6.283+hs(i,1)*.1,r=RG[2]+(hs(i,5)-.5)*1.9;put(M,'ar_sprout',RG[0]+Math.cos(a)*r,RG[1]+Math.sin(a)*r,34+hs(i,9)*14,{oy:6,dd:-.5,fl:i%2==0});M.fr[M.fr.length-1].hd=()=>!did('w38')}
 for(const[x,y]of[[17.4,7.6],[36.6,10],[36.8,21.6]]){put(M,'ak_fence',x,y,150,{oy:10});M.fr[M.fr.length-1].hd=cut}
 // 길가의 억새: 지나가는 데에는 걸리지 않는다. 길 위와 길 바로 아래에는 두지 않는다
 for(let i=0;i<150;i++){const x=2+hs(i,3)*45,y=2+hs(i,7)*28,d=far(x,y);if(Math.abs(d)<2.3||m[Math.round(y)][Math.round(x)]!==0||Math.hypot(x-9,y-26)<7||Math.hypot(x-22,y-11.4)<6)continue;/* 이야기의 자리는 비워 둔다 */const low=d>0&&d<5&&x+y>RG[0]+RG[1];put(M,hs(i,11)<.84?'ar_reed':'ar_rock',x,y,(low?56:74)+hs(i,13)*(low?16:34),{dd:-.4,fl:hs(i,17)<.5})}
 M.exits.push({x:3,y:26,to:'ai_cave2',tx:22,ty:11,st38:2})}
// 휘파람 굴 안쪽에서 하늘등으로 오르는 길. 줄이 겹겹이 막고 있다가 w32 에서 풀린다
{const A=MAPS.ai_cave2;for(let j=-1;j<=1;j++)for(let i=-2;i<=1;i++)if(A.m[11+j][23+i]==1)A.m[11+j][23+i]=0;A.m[11][23]=4;A.exits.push({x:23,y:11,to:'ai_ridge',tx:4,ty:26,st38:1,lk:()=>guest()&&did('w32'),get msg(){return guest()?'높은 벌판으로 오르는 길을 줄이 겹겹이 막고 있다.':'위로 오르는 길이다. 낡은 줄로 막혀 있다.'}});
 A.fr=A.fr.filter(o=>!(o.k=='o_ai_lamp'&&Math.abs(o.x-24)<1.6&&Math.abs(o.y-13)<1.6)); // 오르는 길을 가리던 등불
 A.ks39=K(['ak_fence','ak_tangle']);for(const[x,y]of[[22.6,10],[24.6,12]]){put(A,'ak_fence',x,y,132,{oy:10});M39cut(A)}function M39cut(M){M.fr[M.fr.length-1].hd=()=>guest()&&(did('w32')||!!ST40.a.fx.free)}}
T.maps.push('ai_knot','ai_ridge');{const o0=T.open;T.open=k=>k=='ai_knot'?guest()&&did('w24'):k=='ai_ridge'?guest()&&did('w32'):o0(k)}
Object.assign(T.isl.at,{ai_knot:trAff([[3,22],[300,96]],[[42,9],[352,104]],[[24,15],[326,112]]),ai_ridge:trAff([[3,26],[368,54]],[[44,16],[404,40]],[[26,16],[386,44]])});
}
