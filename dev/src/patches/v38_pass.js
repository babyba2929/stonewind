/* ---------- 바람의 고향 넓히기 (2027-01-01) ---------- 바람에서 태어난 저장의 큰 이야기(v38_wind3.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_wind3.js 의 maps
   메아리 벼랑 오른쪽 → ai_pass 솔잠고개(11~19): 은빛 풀밭에 굽은 솔나무. 보늬의 집, 배나무, 고개 꼭대기 쉼터
   솔잠고개 위 → ai_crag 구름듬(21~30): 구름 위로 솟은 바위와 큰 나무. 막힌 발판(h32), 귀처럼 생긴 바위, 두볼의 둥지
   그림과 바닥을 받는 법은 불의 땅과 같다(M.ks39, M.tex39, M.tx2. v38_fland.js 의 설명) */
if(AID&&window.WH40&&TR39.a&&TR39.a.tool&&globalThis.landKit){
const T=TR39.a,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('ah',id)),{dyn,clear,pickW,hs,K}=landKit(T,'h2'),born=()=>!!(S&&S.fl&&S.fl.tr=='a'),fx=()=>window.ST40&&ST40.ah?ST40.ah.fx:{},hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()};
for(const k of['ai_pass','ai_crag'])AID.zones[k]={n0:[1,3],...WH40.maps[k]};
/* ----- 솔잠고개 ----- */
{const m=gen(46,30,1931,{grass:0,water:0,wall:.05,path:[[3,24],[12,24],[12,15],[23,15],[23,22],[34,22],[34,12],[42,12]]}),
 M=mk0('ai_pass',{m,gr:'#a9b88c',gr2:'#a4b093',pc:'#a88a66',bgm:'grass',mixAt:(x,y)=>hs(x>>2,y>>2)>.72?.4:9,tx:['grass','grass','cpath','water'],tx2:['ai4_silver','ai4_moss','ai4_needle','ai_grass2'],tex39:['ai4_silver','ai4_moss','ai4_needle'],ks39:K(['wp_pine','wp_twigs','wp_cairn','wp_trough','wp_shoe','wp_hut','wp_pear','wp_rest','wp_barrel','wl_drum']),
  bt39:[['wp_pine',190],['rock',84],['wp_cairn',96],['reed',104],['wp_pine',160],['wp_twigs',104],['rock',72],['reed',96]],
  rim39:pickW(q=>q<.7?['wp_pine',230+q*110]:q<.88?['crag',150]:['tree',240],q=>q<.34?['wp_pine',150]:q<.56?['reed',98]:q<.72?['rock',74]:q<.86?['wp_cairn',86]:['bush',84],q=>q<.55?['rock',58]:['reed',64],q=>q<.5?['reed',116]:q<.8?['bush',104]:['rock',100])});M.inn39=M.rim39;
 for(const[x,y,r]of[[5,23,3],[21,12.6,4],[24,15,2.4],[30,19.6,3.4],[33,18,2],[37,12,3.4],[41,12,2.6],[12,21,2]])clear(M,x,y,r);
 // 보늬의 집과 신발 바위, 솔가지 더미
 put(M,'wp_hut',21.4,11.8,232,{r:1.5,oy:26});put(M,'wp_shoe',9.2,21.6,120,{r:.7,oy:12});put(M,'wp_twigs',18.4,12.8,84,{oy:8});put(M,'wp_twigs',26.2,18.8,78,{oy:8,fl:true});
 // 배나무와 그 둘레
 put(M,'wp_pear',31,18.6,156,{r:.6,oy:12});put(M,'wp_cairn',28,24.2,92,{r:.5,oy:8});
 // 고개 꼭대기 쉼터: 빗물통은 h39 뒤에 메는 답통으로 밝혀진다. 넓은 돌홈
 put(M,'wp_rest',38.4,8.6,230,{r:1.4,oy:26});put(M,'wp_barrel',35.6,9.6,74,{r:.5,oy:8});hd(M,()=>!did('h39')&&!fx().drum);put(M,'wl_drum',36,9.8,66,{oy:6});hd(M,()=>did('h3c'));put(M,'wp_trough',33.6,8.8,112,{r:.7,oy:12});
 for(const[x,y,w,fl]of[[15.4,19.4,190],[7,17.6,176,1],[28.6,11.4,186,1],[19.6,25,180],[38.2,18.4,196],[42.4,8.6,170,1],[15.6,10.4,170]])put(M,'wp_pine',x,y,w,{r:.6,oy:12,fl:!!fl});
 for(const[x,y]of[[6.4,26],[25.6,24.6],[36.2,24]])put(M,'wp_cairn',x,y,84,{r:.4,oy:8});
 M.exits.push({x:3,y:24,to:'ai_cliff',tx:35,ty:14,st38:1},{x:42,y:12,to:'ai_crag',tx:4,ty:25,st38:2,lk:()=>born()&&did('h2b'),msg:'고개 위는 구름에 덮여 있다. 아직 오를 일이 없다.'})}
// 메아리 벼랑에서 고개로
{const A=MAPS.ai_cliff;clear(A,34,14,2);way(A,[[27,14],[36,14]],.8);A.m[14][36]=4;A.exits.push({x:36,y:14,to:'ai_pass',tx:4,ty:24,st38:2,lk:()=>born()&&did('h21'),get msg(){return born()?'고개로 오르는 길이다. 아직 갈 일이 없다.':'솔나무 고개로 오르는 길이다. 지금은 갈 일이 없다.'}})}
/* ----- 구름듬 ----- */
{const m=gen(46,30,2027,{grass:0,water:0,wall:.055,path:[[3,25],[10,25],[10,16],[20,16],[20,10],[31,10],[31,18],[41,18]]}),ash=()=>did('h33')&&!did('h3c'),
 M=mk0('ai_crag',{m,gr:'#8d9696',gr2:'#707478',pc:'#9a9488',bgm:'jungle',mixAt:(x,y)=>x>16&&hs(x>>2,y>>2)>.5?.5:9,tx:['stone','stone','cpath','water'],tx2:['ai4_moss','ai4_ash','ai_rockf','ai_grass2'],tex39:['ai4_moss','ai4_ash'],ks39:K(['wc_rock','wc_cloud','wc_branch','wc_trunk','wc_steps','wc_steps2','wc_ear','wc_ash','wc_nest','wl_pile','wl_whole']),
  bt39:[['wc_ash',130],['reed',96],['wc_branch',170],['crag',96],['wc_cloud',190],['rock',84],['crag',110],['reed',104]],
  rim39:pickW(q=>q<.56?['wc_cloud',230+q*110]:q<.8?['crag',170]:['arch',190],q=>q<.3?['crag',92]:q<.5?['reed',92]:q<.66?['rock',78]:q<.82?['wc_ash',112]:['wc_branch',150],q=>q<.55?['rock',62]:['reed',66],q=>q<.6?['wc_cloud',180]:q<.84?['reed',112]:['rock',104])});M.inn39=M.rim39;
 for(const[x,y,r]of[[5,24,3],[15,15,3],[19,15,2.6],[22,11,2.6],[31,14,2.6],[35,18,4.6],[40,17,3]])clear(M,x,y,r);
 // 옛 발판: 막혀 있다가 h32 에서 치운다
 dyn(M,15.6,13.4,()=>[did('h32')||fx().steps?'wc_steps2':'wc_steps',196],{r:.9,oy:18});put(M,'wc_ear',19.4,12.8,150,{r:.8,oy:14});
 // 큰 나무: 위가 잘린 밑동은 구름과 가지로 가린다
 for(const[x,y]of[[26.4,14.6],[12.4,20.8]]){put(M,'wc_trunk',x,y,210,{r:1.2,oy:18});put(M,'wc_cloud',x+.5,y+.45,216,{oy:-92,dd:.6});put(M,'wc_branch',x-.9,y+.9,170,{oy:-44,dd:.7})}
 for(const[x,y,w,fl]of[[7,20.6,190],[24.6,6.8,200,1],[36.4,11.6,210],[42.6,13.4,190,1],[28,22.6,200],[18,21.4,180,1]])put(M,'wc_cloud',x,y,w,{r:.9,oy:16,fl:!!fl});
 // 넓은 바위와 두볼의 둥지. 재가 내려앉은 바위(h33~h3b)
 put(M,'wc_rock',35.6,21,210,{oy:18,dd:-1.6});put(M,'wc_nest',39.4,14.8,196,{r:1.2,oy:20});put(M,'wl_pile',37.6,20,92,{oy:8});hd(M,()=>!!fx().pile||did('h3b')&&!did('h3c'));put(M,'wl_whole',38.8,20.9,40,{oy:4});hd(M,()=>!!fx().whole);
 for(const[x,y,w]of[[33,14.2,130],[23.4,8.4,120],[29,16.4,112]]){put(M,'wc_ash',x,y,w,{r:.6,oy:12});hd(M,ash)}
 M.exits.push({x:3,y:25,to:'ai_pass',tx:41,ty:12,st38:1})}
T.maps.push('ai_pass','ai_crag');{const o0=T.open;T.open=k=>k=='ai_pass'?born()&&did('h21'):k=='ai_crag'?born()&&did('h2b'):o0(k)}
Object.assign(T.isl.at,{ai_pass:trAff([[3,24],[330,126]],[[42,12],[384,104]],[[23,15],[356,108]]),ai_crag:trAff([[3,25],[384,100]],[[41,18],[414,84]],[[20,10],[398,76]])});
}
