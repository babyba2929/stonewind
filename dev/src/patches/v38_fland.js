/* ---------- 불의 땅 넓히기 (12-31) ---------- 큰 이야기(v38_fire2.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_fire2.js 의 maps
   잿빛 들 북서쪽 → fr_wood 숯잎숲(11~16) → fr_spring 데운샘골(17~20) → fr_river 붉은내(22~24) → fr_roar 울림굴(25~28) → fr_heart 화산의 심장(28~30)
   그림과 바닥은 그 땅이나 바로 옆 땅에 있을 때만 받는다: M.ks39 그림, M.tex39 바닥, M.tx2 다 받은 뒤에 까는 바닥 (받기 전에는 M.tx). FR39.land(땅) 이 받는다
   이야기에 따라 모습이 바뀌는 것은 dyn: 식은 샘이 다시 데워지고(f28 뒤), 재를 턴 나무가 붉어진다(f24 뒤 몇 그루, 불메가 잠든 f3a 뒤 모두) */
// 넓힌 땅을 만드는 도구 (불과 바람이 함께 쓴다). key 는 이야기가 어디까지 왔는지 적힌 저장 이름
globalThis.landKit=(T,key)=>{const{put}=T.tool,hs=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5453;return v-Math.floor(v)};
// 이야기에 따라 그림이 바뀌는 물건. f 는 지금의 [무엇, 너비]. r 은 막는 넓이
const dyn=(M,x,y,f,o)=>{put(M,f()[0],x,y,f()[1],o);const e=M.fr[M.fr.length-1],Z=T.Z;for(const[n,g]of Object.entries({k:q=>'o_'+T.p+'_'+q[0],s:q=>q[1]/Z[q[0]][0],w:q=>q[1],h:q=>Z[q[0]][1]*q[1]/Z[q[0]][0]}))Object.defineProperty(e,n,{enumerable:true,configurable:true,get:()=>g(f())});return e};
const deco=(M,L,p=.045)=>{const w=M.m[0].length;for(let y=1;y<M.m.length-1;y++)for(let x=1;x<w-1;x++){const h=hs(x+.3,y+.7);if(M.m[y][x]===0&&h<p&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>M.m[y+b][x+a]==3)){const[k,s]=L[Math.floor(h/p*L.length)];put(M,k,x+(hs(y,x)-.5)*.5,y,s,{dd:-.4})}}},clear=(M,x,y,r)=>{for(let b=0;b<M.m.length;b++)for(let a=0;a<M.m[0].length;a++)if((a-x)**2+(b-y)**2<=r*r&&M.m[b][a]==1&&a&&b&&a<M.m[0].length-1&&b<M.m.length-1)M.m[b][a]=0};
// 자리마다 무엇이 서 있나. 한 번 정해 적어 두고 이야기가 나아가 모습이 바뀔 때만 다시 정한다
// 아래쪽 가장자리와 길 바로 앞(화면에서 길의 아래)에는 낮은 것만 둔다. 큰 나무를 두면 걷는 사람이 가려진다
const pickW=(rim,inn,low,edge)=>{const C=new Map;let k0='';return(h,M,x,y)=>{const st=S&&S.fl?S.fl[key]|0:0;if(st!==k0){k0=st;C.clear()}const k=y*99+x;let v=C.get(k);if(!v){const w=M.m[0].length,e=M.m.length,q=hs(x,y),R=x<=0||y<=0||x>=w-1||y>=e-1,p=(a,b)=>M.m[b]?.[a]==4;v=R?x>=w-1||y>=e-1?edge(q):rim(q,x,y):[1,2,3,4].some(i=>p(x-i,y-i)||p(x-i+1,y-i)||p(x-i,y-i+1))?low(q):inn(q,x,y);C.set(k,v)}return v}};
return{dyn,deco,clear,pickW,hs,K:L=>L.map(k=>'o_'+T.p+'_'+k)}};
if(FRD&&window.FS40&&TR39.f&&TR39.f.tool){
const T=TR39.f,{mk0,put,way}=T.tool,guest=()=>!!(window.ST40&&ST40.came('f')),gd=id=>id!='-'&&!!(window.ST40&&ST40.did('fg',id)),did=id=>guest()||!!(window.ST40&&ST40.did('f',id))/* 손님에게는 이야기가 모두 끝난 뒤의 모습이다. 문은 아래의 gate 가 따로 막는다 */,{dyn,deco,clear,pickW,hs,K}=landKit(T,'f2');
for(const k in FS40.maps)FRD.zones[k]={n0:[1,3],...FS40.maps[k]};
/* ----- 숯잎숲 ----- 까만 재를 뒤집어쓴 숲. 바위 밑에 짐승들이 자는 굴, 안쪽에 쓰러진 큰 나무 */
{const RED=[[15,9],[26,23],[29,13]],all=()=>did('f3a'),some=()=>did('f24'),near=(x,y)=>RED.some(([a,b])=>(a-x)**2+(b-y)**2<11),
 m=gen(46,28,527,{grass:0,water:0,wall:.062,path:[[3,20],[12,20],[12,12],[22,12],[22,19],[33,19],[33,8],[42,8]]}),
 M=mk0('fr_wood',{m,gr:'#8f8688',gr2:'#5c5558',pc:'#7a4a44',bgm:'jungle',tx:['dirt','stone','cv_firep','lava'],tx2:['fr2_ash','fr2_leaf','cv_firep','lava'],tex39:['fr2_ash','fr2_leaf'],ks39:K(['fw_tree','fw_sapling','fw_redtree','fw_bush','fw_rock','fw_den','fw_log']),mixAt:(x,y)=>all()?.58:some()&&near(x,y)?.3:9,
  bt39:[['fw_rock',84],['fw_sapling',96],['fw_tree',170],['fw_bush',96],['fw_rock',74],['fw_tree',150],['fw_sapling',90],['fw_bush',88],['fw_rock',90]],
  rim39:pickW(q=>all()?q<.75?['fw_redtree',215+q*50]:['fw_rock',150]:q<.62?['fw_tree',205+q*80]:q<.8?['fw_rock',170]:['fw_sapling',130],(q,x,y)=>q<.42?[all()||some()&&near(x,y)?'fw_redtree':'fw_tree',150+q*90]:q<.6?['fw_sapling',92]:q<.82?['fw_bush',96]:['fw_rock',92],q=>q<.6?['fw_bush',76]:['fw_rock',72],q=>q<.55?['fw_bush',104]:q<.85?['fw_rock',112]:['fw_sapling',88])});M.inn39=M.rim39;
 for(const[x,y,r]of[[6,18,2.8],[18,16,3.4],[38,11,3.4],[36,5,2]])clear(M,x,y,r);
 for(const[x,y]of RED){clear(M,x,y,2.2);dyn(M,x,y,()=>[all()||some()?'fw_redtree':'fw_tree',210],{r:.9})}
 put(M,'fw_den',18,16,236,{r:2});deco(M,[['fw_bush',54],['fw_bush',62],['fw_rock',46]],.028);
 // 쓰러진 큰 나무: 치우고 나면(f27) 없다
 {put(M,'fw_log',38,11,300,{oy:26});const e=M.fr[M.fr.length-1];e.hd=()=>did('f27')||!!ST40.f.fx.log;Object.defineProperty(e,'oy',{get:()=>26+(ST40.f.Q()&&ST40.f.Q().id=='f27'?(S.fl.f2p|0)*7:0)})}
 M.exits.push({x:3,y:20,to:'fr_ash',tx:3,ty:5},{x:42,y:8,to:'fr_spring',tx:4,ty:23,lk:()=>did('f27'),msg:'쓰러진 큰 나무가 길을 막고 있다.'})}
/* ----- 데운샘골 ----- 층층이 샘이 있는 골짜기. 반은 식어 있다가 이야기를 따라 다시 데워진다. 안쪽에 큰 샘 */
{const warm=()=>did('f28')||!!(window.ST40&&ST40.f&&ST40.f.fx.warm),m=gen(46,28,611,{grass:0,water:0,wall:.055,path:[[3,23],[12,23],[12,13],[22,13],[22,20],[34,20],[34,10],[42,10]]}),strm=y=>28.6+Math.sin(y*.42)*1.7,
 M=mk0('fr_spring',{m,gr:'#8f8486',gr2:'#5a5054',pc:'#7a4a44',tx:['dirt','stone','cv_firep','water'],tx2:['fr2_ash','fr2_leaf','cv_firep','fr2_pebble'],tex39:['fr2_ash','fr2_leaf','fr2_pebble'],ks39:K(['fs_pool','fs_cold','fs_big','fs_crust','fs_bridge','fs_vent','fs_reed','fs_cairn','fs_stones','fw_rock']),mixAt:(x,y)=>hs(x>>2,y>>2)>.72?.42:9,sh39:'rgba(40,34,36,.45)',
  bt39:[['fw_rock',84],['fs_cairn',96],['crag',150],['fs_reed',96],['fw_rock',74],['sapling',92],['fs_crust',110],['bush',90],['fw_rock',88]],
  rim39:pickW(q=>q<.5?['crag',190+q*90]:q<.72?['fw_rock',170]:q<.9?['tree',215]:['fs_crust',170],q=>q<.3?['fw_rock',96]:q<.52?['sapling',92]:q<.7?['fs_reed',98]:q<.84?['crag',128]:q<.93?['fs_cairn',92]:['fs_vent',98],q=>q<.5?['fw_rock',74]:q<.8?['bush',80]:['fs_reed',76],q=>q<.5?['fw_rock',112]:q<.8?['bush',104]:['fs_reed',100])});M.inn39=M.rim39;
 for(let y=0;y<28;y++)for(let x=1;x<45;x++){const d=Math.abs(x-strm(y));if(y<8)continue;if(Math.abs(y-20)<=1){if(d<3)m[y][x]=4}else if(d<1.25)m[y][x]=3;else if(d<2.4&&m[y][x]==1)m[y][x]=0}
 // 작은 샘: hot 은 처음부터 따뜻한 하나
 for(const[x,y,hot]of[[8,17,0],[17,18,1],[18,7,0],[30,25.5,0],[39,17,0],[27,14.5,0]]){clear(M,x,y,3);dyn(M,x,y,()=>[hot||warm()?'fs_pool':'fs_cold',190],{r:1.9})}
 clear(M,34,4.6,4.4);put(M,'fs_big',33.5,4.6,350,{r:3});
 for(const[k,x,y,w]of[['fs_crust',29,3.5,130],['fs_crust',38.5,3.6,120],['fs_vent',14.5,20.6,96],['fs_cairn',22,8,96],['fs_reed',11,16.6,96],['fs_reed',20.6,19,90],['fs_vent',36.6,14.6,92],['fs_reed',26,24.5,96]]){clear(M,x,y,1.2);put(M,k,x,y,w,{r:.7,oy:10})}
 put(M,'fs_bridge',strm(20)+.6,19.9,250,{oy:38,dd:-2.4});for(const y of[11,15,24])put(M,'fs_stones',strm(y),y,92,{dd:-.5});deco(M,[['sprout',34],['bush',50],['fw_rock',44]]);
 M.exits.push({x:3,y:23,to:'fr_wood',tx:41,ty:8},{x:42,y:10,to:'fr_spring',tx:41,ty:10,lb:'화산 가는 길',lk:()=>false,msg:'화산으로 가는 길이다. 아직은 너무 뜨거워 지나갈 수 없다.'})}
/* ----- 붉은내 ----- 검은 바위 벌판을 용암 강이 가로지른다. 건너는 다리는 잠든 돌말이들이었다(f34). 그 뒤로는 옛 돌길로 건넌다. 강 너머 바위 그늘에 가죽 그늘막 둘 */
{const c=y=>21.6+Math.sin(y*.38)*2.2,road=()=>did('f34')||!!(window.ST40&&ST40.f&&ST40.f.fx.steps),m=gen(46,28,719,{grass:0,water:0,wall:.055,path:[[3,6],[12,6],[12,14],[30,14],[30,22],[38,22],[38,12],[42,12]]}),X=[],
 M=mk0('fr_river',{m,hot39:1,gr:'#4a4040',gr2:'#3a3232',pc:'#7a4a44',tx:['stone','dirt','cv_firep','lava'],tx2:['fr2_basalt','fr2_ash','cv_firep','lava'],tex39:['fr2_ash','fr2_basalt'],ks39:K(['fw_rock','fv_step','fv_shade']),mixAt:(x,y)=>hs(x>>2,y>>2)>.78?.5:9,sh39:'rgba(20,10,8,.6)',
  sea39:(x,y)=>Math.abs(y-14)<=1&&Math.abs(x-c(y))<2.1,
  bt39:[['fw_rock',84],['crack',130],['crag',150],['bush',96],['rock',74],['sapling',90],['fw_rock',90],['crack',120],['rock',70]],
  rim39:pickW(q=>q<.46?['crag',200+q*90]:q<.66?['crack',190]:q<.86?['fw_rock',170]:['tree',210],q=>q<.3?['fw_rock',98]:q<.5?['crag',130]:q<.68?['bush',92]:q<.84?['sapling',90]:['crack',120],q=>q<.55?['fw_rock',74]:q<.8?['bush',80]:['rock',64],q=>q<.55?['fw_rock',112]:q<.85?['bush',104]:['rock',80])});M.inn39=M.rim39;
 for(let y=0;y<28;y++)for(let x=1;x<45;x++){const d=Math.abs(x-c(y));if(Math.abs(y-14)<=1){if(d<4.4)m[y][x]=4;if(d<2.1)X.push([x,y])}else if(d<1.9)m[y][x]=3;else if(d<3&&m[y][x]==1)m[y][x]=0}
 // 건널 수 있나: 옛 돌길이 드러나기 전에는 막혀 있다
 T.river=()=>{const t=road()?4:3;for(const[x,y]of X)m[y][x]=t};
 for(const x of[-1.7,.1,1.9]){put(M,'fv_step',c(14)+x,14+(x>1?.5:x<0?-.5:0),104,{dd:-1.2,oy:18});M.fr[M.fr.length-1].hd=()=>!road()}
 for(const[x,y]of[[33.4,18.6],[41,17.6]]){clear(M,x,y,3.2);put(M,'fv_shade',x,y,176,{r:1.5})}
 for(const[k,x,y,w]of[['crag',35.4,16.6,170],['crag',43,15.4,170],['crack',8.6,11,120],['crack',26,8,120]]){clear(M,x,y,1.2);put(M,k,x,y,w,{r:.9,oy:14})}deco(M,[['sprout',34],['bush',50],['fw_rock',44]],.035);
 M.exits.push({x:3,y:6,to:'fr_spring',tx:41,ty:10},{x:42,y:12,to:'fr_roar',tx:4,ty:11,st38:2,lk:()=>did('f35'),msg:'굴 안에서 땅이 웅웅 울린다. 먼저 발자국을 따라가 보자.'})}
/* ----- 울림굴 ----- 화산으로 들어가는 굴. 화롱이 돌로 막은 옛길이 있다(f37 에서 치우면 발톱 자국이 드러난다) */
const cave=(id,w,h,seed,path,o)=>{const m=gen(w,h,seed,{grass:0,water:o.lava||0,wall:o.wall==null?.06:o.wall,path});for(const[a,b]of[path[0],path[path.length-1]])for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(m[b+j][a+i]!=4)m[b+j][a+i]=0;const C=CVT39.fire;return mk0(id,{m,cave:1,hot39:1,cv39:'fire',cs39:true,vig:C[1],gr:C[2],gr2:C[3],pc:C[4],bgm:'cave',tx:['stone','volcanic','cpath','lava'],...o})};
{const M=cave('fr_roar',36,20,823,[[3,11],[10,11],[10,6],[19,6],[19,14],[27,14],[27,8],[32,8]],{lava:2,ks39:K(['fv_heap','fv_claw'])}),open=()=>did('f37')||!!(window.ST40&&ST40.f&&ST40.f.fx.heap);
 clear(M,15,3,2.6);for(let a=12;a<19;a++)for(let b=2;b<6;b++)if(M.m[b][a]==3)M.m[b][a]=0;dyn(M,15,2.6,()=>open()?['fv_claw',196]:['fv_heap',214],{r:1.5});
 M.exits.push({x:3,y:11,to:'fr_river',tx:41,ty:12,st38:1},{x:32,y:8,to:'fr_heart',tx:4,ty:19,st38:2,lk:()=>did('f39'),msg:'안쪽에서 산이 무너지는 소리가 들린다. 아직은 들어갈 수 없다.'})}
/* ----- 화산의 심장 ----- 넓고 둥근 방. 마을 쪽에서 내려온 옛 돌 물길 끝에 불씨를 올리는 돌, 그 뒤에 불메 */
{const M=cave('fr_heart',30,24,907,[[3,19],[11,19],[11,14],[17,14],[17,12]],{wall:.03,ks39:K(['fv_altar','fv_channel'])});for(let y=1;y<23;y++)for(let x=1;x<29;x++){const d=Math.hypot((x-14.5)/13.6,(y-12)/11.2);if(d>1.02&&M.m[y][x]!=4)M.m[y][x]=1;else if(d<.82&&M.m[y][x]==1)M.m[y][x]=0}
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(M.m[19+j][3+i]!=4)M.m[19+j][3+i]=0;
 put(M,'fv_channel',19.5,18.4,250,{oy:8,dd:-3});put(M,'fv_altar',18.4,11.4,176,{r:1.3});
 M.exits.push({x:3,y:19,to:'fr_roar',tx:31,ty:8,st38:1})}
{const e=MAPS.fr_spring.exits[1];Object.assign(e,{to:'fr_river',tx:4,ty:6,lk:()=>did('f32')});delete e.lb}
/* ----- 불메 ----- 싸움이 끝나면 엎드리고, 불을 돌려받은 뒤에는 잠들어 있다 */
{const M=MAPS.fr_heart,F=()=>window.ST40&&ST40.f?ST40.f.fx:{},zz=()=>did('f3a')||!!F().sleep;M.ks39.push(...K(['bulme_lie','bulme_sleep']));for(let y=3;y<9;y++)for(let x=6;x<14;x++)if(M.m[y][x]==1&&Math.hypot((x-14.5)/13.6,(y-12)/11.2)<1)M.m[y][x]=0;
 const e=dyn(M,FS40.pos.f3a[0][0],FS40.pos.f3a[0][1],()=>[zz()?'bulme_sleep':'bulme_lie',300],{oy:30});e.hd=()=>!(zz()||F().lie)}
/* ----- 불씨골의 옛 벽화 ----- 옛 문 곁의 돌. 돌려주는 모습만 긁혀 있다가(f31), 불을 돌려준 뒤(f3a) 온전해진다 */
{const V=MAPS.fr_vil;V.ks39=K(['fv_mural','fv_mural2']);dyn(V,30.2,24.2,()=>[did('f3a')?'fv_mural':'fv_mural2',170],{r:1.4});
 // 바람도 없는데 우는 뼈 풍경: 문에 걸려 있다 (f3b)
 V.ks39.push(...K(['fv_chime']));put(V,'fv_chime',29.2,29.2,58,{oy:-62,dd:.2});V.fr[V.fr.length-1].hd=()=>!did('f3a')}
/* ----- 드나드는 길 ----- */
{const A=MAPS.fr_ash;way(A,[[3,16],[3,3]],.6);for(let y=2;y<6;y++)for(let x=1;x<6;x++)if(A.m[y][x]==1)A.m[y][x]=0;A.exits.push({x:3,y:3,to:'fr_wood',tx:4,ty:20,lk:()=>did('f21'),msg:'북쪽 숲에서 까만 재가 날아온다. 아직은 갈 때가 아니다.'})}
T.maps.push('fr_wood','fr_spring','fr_river','fr_roar','fr_heart'); // 강은 열린 채로 시작해 자리를 잡고(ST40.spot), 1초마다 이야기에 맞춰 막거나 연다
{const o0=T.open;T.open=k=>k=='fr_wood'?did('f21'):k=='fr_spring'?did('f27'):k=='fr_river'?did('f32'):k=='fr_roar'?did('f35'):k=='fr_heart'?did('f39'):o0(k)}
Object.assign(T.isl.at,{fr_wood:trAff([[3,20],[312,174]],[[42,8],[330,70]],[[22,12],[240,104]]),fr_spring:trAff([[3,23],[462,94]],[[42,10],[600,100]],[[22,13],[508,84]]),fr_river:trAff([[3,6],[612,106]],[[42,12],[640,196]],[[20,20],[600,160]]),fr_roar:()=>[575,262],fr_heart:()=>[592,218]});
// 손님의 문: 손님의 이야기(v38_fire3.js)를 따라 하나씩 열린다
{const GT={fr_wood:'g15',fr_spring:'g27',fr_river:'g31',fr_roar:'g31',fr_heart:'-'},MS={fr_wood:'북쪽 숲으로 가는 길이다. 아직 갈 일이 없다.',fr_spring:'데운샘골로 가는 길이다. 아직 갈 일이 없다.',fr_river:'안쪽에서 뜨거운 바람이 분다. 아직 갈 일이 없다.',fr_roar:'안쪽에서 뜨거운 바람이 분다. 아직 갈 일이 없다.',fr_heart:'안쪽은 너무 뜨거워 들어갈 수 없다.'};for(const m of T.maps)for(const e of MAPS[m].exits)if(GT[e.to]){const k0=e.lk,m0=Object.getOwnPropertyDescriptor(e,'msg');e.lk=()=>guest()?gd(GT[e.to]):!k0||k0();Object.defineProperty(e,'msg',{configurable:true,enumerable:true,get:()=>guest()?MS[e.to]:m0?m0.value:''})}
 const o0=T.open;T.open=k=>guest()&&GT[k]?gd(GT[k]):guest()&&k=='fr_ring'?gd('g13'):k=='fr_ring'?false:o0(k)}
// 이야기가 나아가 모습이 바뀌면 바닥을 다시 굽는다
{let k0='';setInterval(()=>{if(!S||!S.fl||S.fl.tr!='f'&&!guest()||frAt()!==T)return;T.river();const k=[did('f24'),did('f3a')].join();if(k!=k0){k0=k;bkFree(MAPS.fr_wood);SC.delete('mmfr_wood')}},1000)}
}
