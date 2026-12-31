/* ---------- 바람의 땅 넓히기 (12-31) ---------- 손님의 큰 이야기(v38_wind2.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_wind2.js 의 maps
   메아리 벼랑 아래 → ai_knot 매듭골(36~39): 이끼 낀 바위 골짜기. 낡은 밧줄이 얽혀 있고, 한가운데에 발굽에 패인 둥근 흙길이 있다
   그림과 바닥을 받는 법은 불의 땅과 같다(M.ks39, M.tex39, M.tx2. v38_fland.js 의 설명) */
if(AID&&window.WS40&&TR39.a&&TR39.a.tool&&globalThis.landKit){
const T=TR39.a,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('a',id)),guest=()=>!!(window.ST40&&ST40.did('f','f3b')),{dyn,deco,clear,pickW,hs,K}=landKit(T,'w2'),now=id=>!!(window.ST40&&ST40.a&&ST40.a.Q()&&ST40.a.Q().id==id);
for(const k of['ai_knot'])AID.zones[k]={n0:[1,3],...WS40.maps[k]};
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
T.maps.push('ai_knot');{const o0=T.open;T.open=k=>k=='ai_knot'?guest()&&did('w24'):o0(k)}
Object.assign(T.isl.at,{ai_knot:trAff([[3,22],[300,96]],[[42,9],[352,104]],[[24,15],[326,112]])});
}
