/* ---------- 김돌마당 (2027-01-01) ---------- 불에 손님으로 온 저장의 큰 이야기(v38_fire3.js)에서 가는 새 땅 fr_ring. 짐승과 레벨은 data/v38_fire3.js 의 maps
   잿빛 들 오른쪽 위 → fr_ring → 데운샘골 아래. 식은 용암이 둥글게 굳은 마당(CX, CY, R)을 바위와 숲이 두르고, 둘레에 김이 오르는 샘과 화덕이 있다. 안쪽 끝은 넓은 돌밭
   마당 가운데의 둥근 바닥은 deck39 가 한 장만 크게 그린다: 평소 fr3_lava, 불티가 모래를 뿌린 동안(g15~g21) fr3_sand. 그림과 바닥을 받는 법은 다른 불의 땅과 같다(M.ks39, M.tex39, M.tx2)
   손님에게는 불의 땅이 모두 이야기 끝난 뒤의 모습이다(숯잎숲의 붉은 잎, 데워진 샘. v38_fland.js 의 did) */
if(FRD&&window.FG40&&TR39.f&&TR39.f.tool&&globalThis.landKit){
const T=TR39.f,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('fg',id)),guest=()=>!!(window.ST40&&ST40.came('f')),{dyn,clear,pickW,hs,K}=landKit(T,'g2'),fx=()=>window.ST40&&ST40.fg?ST40.fg.fx:{},hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()},now=()=>{const q=guest()&&ST40.fg&&ST40.fg.Q();return q?q.id:''};
FRD.zones.fr_ring={n0:[1,3],...FG40.maps.fr_ring};
{const CX=20,CY=16,R=8.2,m=gen(46,32,2011,{grass:0,water:0,wall:.055,path:[[3,8],[10,8],[10,16],[30,16],[30,24],[42,24]]}),din=(x,y)=>Math.hypot(x-CX,y-CY);
 for(let y=0;y<32;y++)for(let x=0;x<46;x++)if(din(x,y)<=R+2.6&&m[y][x]!=4)m[y][x]=0;
 const M=mk0('fr_ring',{m,gr:'#7c524c',gr2:'#625058',pc:'#96704e',bgm:'grass',sh39:'rgba(60,24,18,.5)',mixAt:(x,y)=>din(x,y)<R+3.4?.2:hs(x>>2,y>>2)>.78?.5:9,tx:['dirt','stone','cv_firep','lava'],tx2:['fr3_leaf','fr3_mud','fr3_mud','lava'],tex39:['fr3_leaf','fr3_mud','fr3_lava','fr3_sand'],ks39:K(['fw_redtree','fw_rock','fw_bush','fs_reed','fg_vent','fg_rock','fg_post','fg_mat','fg_mud','fg_sand','fg_pile','fg_slab','fg_fire','fg_ember','fg_prize','fg_pot','fg_pot2','fg_bowl','fg_water']),
  bt39:[['fg_post',170],['fw_rock',84],['fg_fire',110],['fw_redtree',170],['fg_rock',92],['fw_bush',90],['fw_redtree',150],['fg_mat',86],['fw_rock',90]],
  rim39:pickW(q=>q<.56?['fw_redtree',215+q*60]:q<.8?['fg_rock',150]:['fw_rock',170],q=>q<.34?['fw_redtree',160+q*90]:q<.56?['fg_rock',96]:q<.76?['fw_bush',96]:['fs_reed',96],q=>q<.5?['fw_bush',76]:q<.8?['fw_rock',72]:['fs_reed',74],q=>q<.5?['fw_bush',104]:q<.8?['fw_rock',112]:['fs_reed',100])});M.inn39=M.rim39;
 for(const[x,y,r]of[[5,9,3],[10,12,2.6],[30,19,3],[32,24,3.4],[38,24,5],[42,23,2.6]])clear(M,x,y,r);
 // 둘레: 각도는 칸에서 잰다. 화면의 위쪽은 225도, 아래쪽은 45도. 아래쪽에는 낮은 것만
 const at=(a,r)=>[CX+Math.cos(a*Math.PI/180)*r,CY+Math.sin(a*Math.PI/180)*r],P=(k,a,r,w,o)=>{const[x,y]=at(a,r);put(M,k,x,y,w,o)};
 for(const a of[204,226,248,272,296,322,126,150])P('fg_post',a,R+2.5,150,{oy:12,r:.4});
 for(const[a,w]of[[215,150],[284,140],[138,140],[72,130]])P('fg_vent',a,R+3.1,w,{oy:14,r:.9});
 const ember=()=>/^g3[5-8]$/.test(now())||did('g38');for(const a of[193,237,260,309,165,104])dyn(M,...at(a,R+1.9),()=>[ember()?'fg_ember':'fg_fire',92],{r:.7,oy:10});
 for(const a of[200,220,242,266,278,302,316,336,118,144,158,84,60,40]){P('fg_mat',a,R+1,62,{oy:6,dd:-.8});hd(M,()=>did('g14')||!!fx().mats)}
 for(const[x,y,w]of[[36.4,20.6,110],[42.6,27.4,120],[34.4,28.2,104],[28,27,100],[7.4,13.6,104],[13.4,5.2,110]]){clear(M,x,y,1);put(M,'fg_rock',x,y,w,{r:.8,oy:14})}
 // 손바닥과 발을 찍는 진흙판, 상으로 걸린 숯, 모래가 막힌 돌틈(g21), 길을 막은 짐과 그 밑의 돌판(g32), 덩실이의 물그릇
 put(M,'fg_mud',13.6,13.4,138,{oy:12,dd:-3.4});put(M,'fg_prize',19.4,6.6,74,{r:.5,oy:8});hd(M,()=>guest()&&!did('g35'));
 for(const[x,y]of[[13.2,20.6],[25.6,10.2],[27.6,20.6]]){put(M,'fg_sand',x,y,104,{oy:10});hd(M,()=>now()=='g21'&&!fx().swept)}
 for(const[x,y,w]of[[31.6,21,120],[33.2,20,110],[30,22.4,104]]){put(M,'fg_pile',x,y,w,{oy:12});hd(M,()=>guest()&&did('g27')&&!did('g32')&&!fx().slab)}put(M,'fg_slab',32,21,150,{oy:12,dd:-3});hd(M,()=>did('g32')||!!fx().slab);
 put(M,'fg_water',40.6,22.6,88,{oy:8});hd(M,()=>did('g37'));
 const sandy=()=>did('g14')&&!did('g21')&&!fx().swept;
 M.deck39=r=>{const im=IM[sandy()?'fr3_sand':'fr3_lava'];if(!im)return;const q=1.5,x=r.c.getContext('2d');x.save();x.setTransform(32*q,16*q,-32*q,16*q,r.ox*q,r.oy*q);const edge=p=>{x.beginPath();for(let i=0;i<=72;i++){const a=i/72*6.2832,k=R+p+Math.sin(a*5+1)*.16+Math.sin(a*9)*.1;x[i?'lineTo':'moveTo'](CX+Math.cos(a)*k,CY+Math.sin(a)*k)}x.closePath()};
  x.fillStyle='rgba(30,12,10,.34)';edge(.42);x.fill();const pt=x.createPattern(im,'repeat'),z=(R*2+1)/im.width;pt.setTransform(new DOMMatrix().translate(CX-R-.5,CY-R-.5).scale(z));x.fillStyle=pt;edge(0);x.fill();
  // 굳은 물결: 가운데로 갈수록 좁아지는 결
  for(let i=1;i<6;i++){const k=R*i/6.2;x.beginPath();for(let j=0;j<=60;j++){const a=j/60*6.2832,v=k+Math.sin(a*4+i)*.09+Math.sin(a*7+i*2)*.06;x[j?'lineTo':'moveTo'](CX+Math.cos(a)*v,CY+Math.sin(a)*v)}x.closePath();x.strokeStyle='rgba(24,10,12,.32)';x.lineWidth=.13;x.stroke();x.strokeStyle='rgba(255,120,50,.10)';x.lineWidth=.05;x.stroke()}x.restore()};
 // 바닥의 모습이 바뀌면 다시 굽는다
 {let k0=null;setInterval(()=>{if(!S||!S.fl||S.map!='fr_ring'||B)return;const k=sandy()+''+!!IM.fr3_lava;if(k!==k0){if(k0!==null){bkFree(M);SC.delete('mmfr_ring')}k0=k}},700)}
 M.exits.push({x:3,y:8,to:'fr_ash',tx:35,ty:14},{x:42,y:24,to:'fr_spring',tx:22,ty:25,lk:()=>guest()&&did('g27'),msg:'데운샘골로 가는 길이다. 아직 갈 일이 없다.'});m[24][42]=4}
// 잿빛 들과 데운샘골에서 들어가는 길
{const A=MAPS.fr_ash;clear(A,34,14,3);way(A,[[23,13],[29,15],[36,14]],.8);A.m[14][36]=4;A.exits.push({x:36,y:14,to:'fr_ring',tx:4,ty:8,lk:()=>guest()&&did('g13'),get msg(){return guest()?'뭉실이들이 수염을 휘날리며 길을 막고 섰다.':'김이 자욱해서 앞이 안 보인다.'}});
 const P=MAPS.fr_spring;clear(P,22,24,2.4);way(P,[[22,20],[22,26]],.8);P.m[26][22]=4;P.exits.push({x:22,y:26,to:'fr_ring',tx:41,ty:24,lk:()=>guest()&&did('g27'),msg:'김이 자욱해서 앞이 안 보인다.'})}
/* ----- 짐승과 레벨 ----- 손님에게는 불의 땅의 짐승과 레벨이 다르다. 태어난 저장은 그대로 */
{const DD=()=>ST40.fg?ST40.fg.D:FG40;for(const k in FG40.maps){const M=MAPS[k],q=FG40.maps[k];if(!M||!M.enc)continue;const own=M.enc,t=q.t.filter(e=>SP[e[0]]).map(e=>[...e]),g={get lv(){return DD().maps[k].lv},n:q.n0||[1,3],rows:own.rows,get t(){return t},set t(v){}};Object.defineProperty(M,'enc',{configurable:true,enumerable:true,get:()=>guest()?g:own,set(){}});
  const own1=TOUGH[k],w=()=>DD().maps[k].tw||DD().tw,z={get hp(){return w()[0]},get atk(){return w()[1]},up:99,max:0};Object.defineProperty(TOUGH,k,{configurable:true,enumerable:true,get:()=>guest()?z:own1,set(){}})}
 const H=MAPS.fr_ash;let v=H.xp38;Object.defineProperty(H,'xp38',{configurable:true,enumerable:true,get:()=>guest()?1:v,set(q){v=q}})}
T.maps.push('fr_ring');
Object.assign(T.isl.at,{fr_ring:trAff([[3,8],[458,222]],[[42,24],[520,196]],[[20,16],[486,204]])});
}
