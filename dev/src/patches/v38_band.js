/* ---------- 땅의 고향 넓히기 (2027-01-01) ---------- 땅에서 태어난 저장의 큰 이야기(v38_earth3.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_earth3.js 의 maps
   뿌리 굴 안쪽 위 → ea_band 겹빛벼랑(16~20): 층마다 흙빛이 다른 땅속 벼랑. 무너진 발판(d28), 어미와 새끼의 잠자리 터, 속 빈 뿌리의 물길
   겹빛벼랑 밑 → ea_glow 속별숲(22~30): 빛나는 버섯과 큰 뿌리의 땅속 숲. 안쪽에 마른 흙마당과 어미가 판 깊은 골(d38)
   버섯 골짜기는 d15 뒤로 11~15레벨이 된다(이 이야기를 하는 저장만). 그림과 바닥을 받는 법은 불의 땅과 같다(M.ks39, M.tex39, M.tx2. v38_fland.js 의 설명). 땅속의 어둠은 M.ug40, 빛나는 것은 M.lit40 (v38_sea.js 의 달밤과 같은 막) */
if(EAD&&window.EH40&&TR39.e&&TR39.e.tool&&globalThis.landKit){
const T=TR39.e,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('eh',id)),{dyn,clear,pickW,hs,K}=landKit(T,'d2'),born=()=>!!(S&&S.fl&&S.fl.tr=='e'),fx=()=>window.ST40&&ST40.eh?ST40.eh.fx:{},hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()},TEAL='110,255,226';
for(const k of['ea_band','ea_glow'])EAD.zones[k]={n0:[1,3],...EH40.maps[k]};
/* ----- 버섯 골짜기 ----- */
{const M=MAPS.ea_vale,q=EH40.maps.ea_vale,t=q.t.filter(e=>SP[e[0]]).map(e=>[...e]),d0=Object.getOwnPropertyDescriptor(M,'enc'),own=d0.get||(()=>d0.value),on=()=>born()&&did(q.from),g={lv:q.lv,n:[1,3],get rows(){return own().rows},get t(){return t},set t(v){}};Object.defineProperty(M,'enc',{configurable:true,enumerable:true,get:()=>on()?g:own(),set(){}});
 const d1=Object.getOwnPropertyDescriptor(TOUGH,'ea_vale'),own1=d1&&d1.get||(()=>d1&&d1.value);Object.defineProperty(TOUGH,'ea_vale',{configurable:true,enumerable:true,get:()=>on()?undefined:own1(),set(){}})}
/* ----- 겹빛벼랑 ----- */
{const m=gen(46,30,1733,{grass:0,water:0,wall:.05,path:[[3,5],[12,5],[12,12],[23,12],[23,19],[34,19],[34,25],[42,25]]}),band=(x,y)=>Math.floor((x+y+1)/8),
 M=mk0('ea_band',{m,gr:'#a4684a',gr2:'#bf9654',pc:'#70543a',bgm:'jungle',bg39:'#24140a',mixAt:(x,y)=>band(x,y)%2?-1:9,tx:['dirt','grass','cpath','water'],tx2:['ea3_red','ea3_yellow','ea3_dark','ea_moss'],tex39:['ea3_red','ea3_yellow','ea3_dark'],ks39:K(['eh_rock','eh_pillar','eh_roots','eh_pipe','eh_pool','eh_fall','eh_step','eh_nest','eh_nest2','eh_mud','ek_ash','ek_board']),
  bt39:[['eh_pillar',130],['rock',84],['eh_rock',170],['mushes',90],['root',140],['eh_pillar',110],['rock',74],['bush',92]],
  rim39:pickW(q=>q<.62?['eh_rock',230+q*90]:q<.84?['eh_pillar',170+q*40]:['root',200],q=>q<.3?['rock',78]:q<.5?['eh_pillar',112]:q<.66?['bush',78]:q<.84?['mushes',76]:['root',120],q=>q<.55?['rock',62]:['mushes',62],q=>q<.45?['rock',110]:q<.75?['bush',108]:['mushes',104])});M.inn39=M.rim39;
 for(const[x,y,r]of[[5,6,3],[8,7,2.6],[14,13,3],[21.6,13,3.2],[25,16,2.6],[28,18,3],[34,22,3],[38,25,4.6],[41,23.6,3]])clear(M,x,y,r);
 // 옛 발판: 무너져 있다가 d28 에서 고친다
 dyn(M,14.8,10.6,()=>[did('d28')||fx().steps?'eh_step':'eh_fall',196],{r:.9,oy:18});
 // 잠자리 터 둘, 물가, 속 빈 뿌리
 put(M,'eh_nest',19.8,14.4,150,{oy:12,dd:-1.6});put(M,'eh_nest2',21.8,15,92,{oy:8,dd:-1.6});put(M,'eh_pool',26.4,14.8,170,{r:1,oy:18});put(M,'eh_pipe',29.4,16.6,196,{r:1.1,oy:20});
 for(const[x,y,w]of[[7,11.4,150],[17.8,8,170],[30,11.6,160],[39.4,15.6,180],[18.6,20.4,150],[11,19.4,170],[28.4,25.4,150],[43.2,20.6,160]])put(M,'eh_pillar',x,y,w,{r:.8,oy:14});
 for(const[x,y,w]of[[23.4,6.4,210],[6.4,17,200],[36.4,10.4,210],[15.4,25.4,210]]){put(M,'eh_rock',x,y,w,{r:1,oy:18});put(M,'eh_roots',x+.3,y+.5,w*.62,{oy:-w*.2,dd:.6})}
 put(M,'eh_mud',35.6,28,100,{oy:10});hd(M,()=>did('d2a'));
 // 가람의 재 주머니(d2b), 어미의 발자국 곁 갈라진 바닥
 put(M,'ek_ash',39.8,24.8,62,{oy:6});hd(M,()=>!!ST40.eh&&born()&&(ST40.eh.Q()||{}).id=='d2b'&&!fx().ash&&!fx().big);
 // 흙의 층: 빛깔이 바뀌는 자리마다 화면 가로로 턱이 진다
 M.deck39=r=>{const q=1.5,x=r.c.getContext('2d');x.save();x.setTransform(q,0,0,q,0,0);for(let b=1;b<10;b++){const y0=r.oy+(b*8-1)*16,Y=a=>y0+Math.sin(a/61+b)*5+(hs(Math.round(a/22),b)-.5)*9;const a0=r.ox-46*32,a1=r.ox+46*32;x.beginPath();x.moveTo(a0,Y(a0));for(let a=a0;a<=a1;a+=22)x.lineTo(a,Y(a));for(let a=a1;a>=a0;a-=22)x.lineTo(a,Y(a)+20);x.closePath();const G=x.createLinearGradient(0,y0-6,0,y0+28);G.addColorStop(0,'rgba(46,22,8,.62)');G.addColorStop(.45,'rgba(46,22,8,.3)');G.addColorStop(1,'rgba(46,22,8,0)');x.fillStyle=G;x.fill();x.strokeStyle='rgba(255,226,170,.5)';x.lineWidth=2;x.beginPath();for(let a=a0;a<=a1;a+=22)a==a0?x.moveTo(a,Y(a)-1):x.lineTo(a,Y(a)-1);x.stroke()}x.restore()};
 M.exits.push({x:3,y:5,to:'ea_cave2',tx:13,ty:3,st38:1},{x:42,y:25,to:'ea_glow',tx:4,ty:5,st38:2,lk:()=>born()&&did('d32'),msg:'바닥이 갈라져 있다. 밑에서 푸른빛이 번진다. 아직 내려갈 일이 없다.'})}
// 뿌리 굴 안쪽에서 벼랑으로
{const A=MAPS.ea_cave2;clear(A,13,3,1.8);way(A,[[13,5],[13,2]],.6);A.m[2][13]=4;A.exits.push({x:13,y:2,to:'ea_band',tx:4,ty:5,st38:2,lk:()=>born()&&did('d26'),msg:'줄무늬 진 흙이 깔린 내리막이다. 아직 내려갈 일이 없다.'})}
/* ----- 속별숲 ----- */
{const m=gen(48,32,1847,{grass:0,water:0,wall:.05,path:[[3,5],[11,5],[11,13],[22,13],[22,20],[33,20],[33,26],[43,26]]}),yard=(x,y)=>Math.hypot(x-38,(y-25)*1.1),
 M=mk0('ea_glow',{m,gr:'#6a5036',gr2:'#6e6660',pc:'#8a6c3c',bgm:'jungle',bg39:'#0d0c12',mixAt:(x,y)=>yard(x,y)<6.4?.16:hs(x>>2,y>>2)>.78?.55:9,tx:['dirt','stone','cpath','water'],tx2:['ea3_dark','ea3_ash','ea_cpath','ea_moss'],tex39:['ea3_dark','ea3_ash'],ks39:K(['eg_big','eg_small','eg_root','eg_spike','eg_dish','eg_scratch','eg_heap','eg_fan','eg_ditch','ek_board2','ek_rake','eh_pool','eh_roots']),
  bt39:[['eg_big',150],['eg_small',100],['eg_root',200],['rock',84],['eg_small',92],['root',140],['eg_big',120],['rock',74]],
  rim39:pickW(q=>q<.34?['eg_root',240+q*120]:q<.72?['eg_big',190+q*70]:['root',190],q=>q<.34?['eg_small',92]:q<.5?['rock',76]:q<.68?['eg_big',112]:q<.84?['bush',76]:['root',116],q=>q<.55?['eg_small',66]:['rock',60],q=>q<.5?['eg_small',116]:q<.78?['rock',104]:['bush',106])});M.inn39=M.rim39;
 for(const[x,y,r]of[[5,6,3],[9,10,3],[14,13,2.8],[18.6,11,3.4],[23,18,3],[28,22,3.4],[34,22,3],[38,25.6,5.4],[35,25,3]])clear(M,x,y,r);
 // 뾰족한 돌(d34), 등 긁는 바위(d36), 어미의 밥상(d35)
 for(const[x,y,w]of[[14.6,11.4,96],[16,14.6,104],[12.6,15.4,92]]){put(M,'eg_spike',x,y,w,{oy:10});hd(M,()=>!did('d34')&&!fx().road)}
 put(M,'eg_scratch',24.8,16.2,186,{r:1,oy:20});put(M,'eg_dish',26,18.4,92,{oy:10});
 put(M,'eg_heap',25.4,23.6,124,{oy:12});put(M,'eh_pool',8,15.6,160,{r:1,oy:18});
 // 어미가 판 골(d38 에서 드러난다)과 부채꼴 무늬
 for(const[k,x,y,w]of[['eg_ditch',37,29,176],['eg_ditch',41.4,22.6,176],['eg_fan',39.6,28.4,150],['eg_fan',42.6,24.6,150],['eg_fan',38.8,21.8,140]]){put(M,k,x,y,w,{oy:14,dd:-1.6});hd(M,()=>did('d38')||!!fx().ditch)}
 put(M,'ek_board2',36.2,23,150,{oy:8});hd(M,()=>did('d37')&&!did('d3a')&&(ST40.eh.Q()||{}).id!='d3a');
 for(const[x,y,w]of[[9.6,5.4,150],[16.4,6.8,180],[26.6,11.4,190],[14.6,18.6,180],[20.8,24.6,170],[30,15.4,180],[39.6,16.6,190],[44,20.6,160],[28.6,27.4,170],[45.4,29.4,150]]){put(M,'eg_big',x,y,w,{r:.7,oy:16})}
 for(const[x,y,w]of[[6,3.4,84],[13,8.4,92],[20.2,9.2,88],[24.2,14.2,84],[18.4,16,90],[31,18.4,92],[35.4,19.4,88],[29.6,24,84],[43.6,28,96]])put(M,'eg_small',x,y,w,{oy:8});
 for(const[x,y,w]of[[20,5.6,250],[34.4,10.8,260],[5.8,20.6,240]])put(M,'eg_root',x,y,w,{r:1.1,oy:20});
 M.ug40=1;M.nt40=()=>true;M.tint40=[150,154,186];M.exits.push({x:3,y:5,to:'ea_band',tx:41,ty:25,st38:1})}
// 도토리 언덕 가장자리에 한줌이가 새로 다진 길(d3c 뒤)
{const H=MAPS.ea_hill;H.ks39=(H.ks39||[]).concat(K(['eg_fan']));for(const[x,y,w]of[[22.4,21.6,110],[24.6,22.4,120],[27,22.2,110],[29.4,21.4,120]]){put(H,'eg_fan',x,y,w,{oy:10,dd:-1.6});hd(H,()=>born()&&did('d3c'))}}
T.maps.push('ea_band','ea_glow');{const o0=T.open;T.open=k=>k=='ea_band'?born()&&did('d26'):k=='ea_glow'?born()&&did('d32'):o0(k)}
Object.assign(T.isl.at,{ea_band:trAff([[3,5],[380,88]],[[42,25],[404,116]],[[23,12],[390,100]]),ea_glow:trAff([[3,5],[396,118]],[[43,26],[352,136]],[[22,16],[378,126]])});
}
