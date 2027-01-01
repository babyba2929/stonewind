/* ---------- 바람의 부족: 손님의 큰 이야기 (30~45레벨, 12-31) ----------
   불의 부족 이야기를 끝낸 저장(f3b 뒤)이 배로 바람재에 오면 w11 부터 이어진다. 바람에서 태어난 저장에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_wind2.js, 설명은 dev/docs/기획_바람부족.md
   손님일 때만 달라지는 것: 땅마다의 짐승과 레벨(WS40.maps), 벼랑과 굴의 문(ST40.did), 마을 사람의 인사, 멈춘 바람개비, 온이와 산들
   저장: S.fl.w2 몇째 이야기, w2s, w2p, w2x (불의 f2… 와 같은 뜻) */
if(TR39.a&&TR39.a.tool&&window.WS40&&ST40.f){
const T=TR39.a,{put,man}=T.tool,guest=()=>ST40.came('a'),DD=()=>ST40.a?ST40.a.D:WS40,did=id=>ST40.did('a',id),V=MAPS.ai_vil,K=L=>L.map(k=>'o_ai_'+k);
T.fig={oni:'fr_oni',garam:'fr_garam',garam_m:'fr_garam_m',maru:'fr_maru',maru_m:'fr_maru_m',yunseul:'wa_yunseul',dodam:'ea_dodam'}; // 불의 부족에서 온 사람은 그쪽 그림을 쓴다
/* ----- 짐승 ----- 손님에게는 그 땅의 짐승과 레벨이 다르다. 태어난 저장은 그대로 */
for(const k in WS40.maps){const M=MAPS[k],q=WS40.maps[k];if(!M||!M.enc)continue;const own=M.enc,t=q.t.filter(e=>SP[e[0]]).map(e=>[...e]),g={get lv(){return DD().maps[k].lv},n:q.n0||[1,3],rows:own.rows,get t(){return t},set t(v){}};Object.defineProperty(M,'enc',{configurable:true,enumerable:true,get:()=>guest()?g:own,set(){}})}
{const M=MAPS.ai_hill;let v=M.xp38;Object.defineProperty(M,'xp38',{configurable:true,enumerable:true,get:()=>guest()?1:v,set(q){v=q}})} // 첫 사냥터의 덤 경험치도 태어난 저장만
for(const k in WS40.maps){const own=TOUGH[k],w=()=>DD().maps[k].tw||DD().tw,t={get hp(){return w()[0]},get atk(){return w()[1]},up:99,max:0};Object.defineProperty(TOUGH,k,{configurable:true,enumerable:true,get:()=>guest()?t:own,set(){}})} // 야생 짐승의 세기
/* ----- 문 ----- */
{const gate=(m,to,id,msg)=>{const e=MAPS[m].exits.find(e=>e.to==to),k0=e.lk,m0=e.msg;e.lk=()=>(!k0||k0())&&(!guest()||did(id));Object.defineProperty(e,'msg',{get:()=>guest()?msg:m0})};
 gate('ai_hill','ai_cliff','w21','벼랑으로 가는 다리 앞에 밧줄이 쳐져 있다.');gate('ai_cliff','ai_cave','w25','굴 앞이 조용하다. 아직 들어갈 일이 없다.');gate('ai_cave','ai_cave2','w31','굴 안쪽으로 가는 길에 줄이 겹겹이 쳐져 있다.');const o0=T.open;T.open=k=>o0(k)&&(!guest()||(k=='ai_cliff'?did('w21'):k=='ai_cave'?did('w25'):k=='ai_cave2'?did('w31'):1))}
const on=()=>guest()&&!!ST40.a,out=k=>ST40.a.out(k);
/* ----- 깃털 언덕 끝의 긴 밧줄 울타리 ----- 화면에서 가로로 놓인다 */
{const M=MAPS.ai_hill;M.ks39=K(['ak_fence','ak_post','ak_gnawed']);const cut=()=>did('w35')||!!(on()&&ST40.a.fx.cut&&ST40.a.Q()&&ST40.a.Q().id=='w35');for(let i=0;i<4;i++){const x=31.4+i*2.2,y=20-i*2.2;put(M,'ak_fence',x,y,150,{oy:10});M.fr[M.fr.length-1].hd=cut;put(M,'ak_gnawed',x-.9,y+.9,112,{oy:10});M.fr[M.fr.length-1].hd=()=>!cut();for(let q=-1;q<=1;q+=.5){const a=Math.round(x+q),b=Math.round(y-q);if(M.m[b]&&(M.m[b][a]===0||M.m[b][a]===1))M.m[b][a]=22}}}
/* ----- 온이와 산들 ----- 풍경 곁에 서 있다. 이야기에서 다른 자리에 나와 있으면 마을에는 없다. 다 끝나면(w38) 함께 떠난다 */
{let sd='';const a=man(V,'fr_oni',21,17,async()=>{if(S.fl.tr!='f'&&window.FG40&&sd!=today()){/* 불씨골에서 막 함께 왔다 */sd=today();await talk(FG40.later['불지기 온이']);return}await talk(['온이: 바람은 없어도 하늘은 참 가깝다.'])}),b=man(V,'ai_sandeul',24,16,async()=>{await talk([did('w13')?'산들: 앉아 있는 것도 해 보니까 괜찮더라. 조금만!':'산들: 바람아, 바람아. 오늘도 안 부니?'])});a.hide=()=>!on()||did('w38')||out('fr_oni');b.hide=()=>!on()||did('w38')||!did('w11')||out('ai_sandeul');
 // 물이나 땅에서 시작해 함께 온 친구(GS40)
 for(const[k,x,y,nm,say]of[['wa_yunseul',19,18,'윤슬','윤슬: 여긴 물이 하나도 없네.'],['ea_dodam',25,19,'도담','도담: …풀도 안 움직여.']]){const n=man(V,k,x,y,async()=>{await talk([say])});n.hide=()=>!on()||did('w38')||!(DD().pals||[]).includes(nm)||out(k)}}
T.N.ai_tailor.hide=()=>on()&&out('ai_tailor'); // 땅에 나와 있는 동안에는 거기서 만들기와 강화를 해 준다
/* ----- 마을 사람의 인사 ----- 바람이 멎은 동안에는 풍경 소리 이야기를 하지 않는다 */
{const say={ai_elder:'높새: 먼 길을 왔으니 푹 쉬다 가거라. 바람은 아직 늦잠을 자는구나.',ai_keeper:'소슬: 바람은 멎었지만 쉬어 갈 자리는 있어요. 잠깐 앉았다 가세요.',ai_kid:'팔랑: 바람개비가 안 돌아. 후 불어도 안 돌아!'};for(const k in say){const n=T.N[k],f0=n.f;n.f=async function(){if(!on())return f0.apply(this,arguments);if(did('w38')){const L=WS40.later[n.n];if(!L)return f0.apply(this,arguments);await talk(L);if(k=='ai_keeper'){healAll();snd('heal');await talk(['모두 기운을 되찾았다!']);save();hud()}return}await talk([say[k]]);if(k=='ai_keeper'){healAll();snd('heal');await talk(['모두 기운을 되찾았다!']);save();hud()}}}}
{let said='';const n=T.N.ai_tailor,f0=n.f;n.f=async function(){if(on()&&did('w38')&&said!=today()){said=today();await talk(WS40.later[n.n])}return f0.apply(this,arguments)}}
// 바람개비: 이야기 동안은 멎어 있고, 다 끝나면 돌다가 멎다가 한다
{const h0=T.hot;T.hot=()=>!on()?h0():did('w38')?Math.floor(Date.now()/40000)%2?1:.3:ST40.a.fx.wind?1:.3}
/* ----- 이야기 ----- */
// 시작한 원소마다 글과 레벨이 다른 이야기를 따로 올린다(ST40.mkGuest). 아래의 하루 한 번도 이야기마다 붙는다
ST40.mkGuest({k:'a',D:WS40,p:'w2',svc:/무두|보따리/,field:/tailor/,keep:()=>['h_fr_oni','h_ai_sandeul','kongbat_f','dungji_a',...((DD().pals||[]).includes('윤슬')?['h_wa_yunseul','jogaesudal_w']:[]),...((DD().pals||[]).includes('도담')?['h_ea_dodam','ttangkko_e']:[])]},'f',(E,WS40)=>{const on=()=>guest()&&ST40.a===E;
/* ----- 하루 한 번 ----- 이야기 동안은 보따리의 배달, 다 끝나면(w38) 팔랑의 바람길. 둘이 함께 나오지 않는다. 저장 S.fl.w2g 마친 날, w2gn 마친 수, w2gs 오늘 어디까지 [날, 단계, 한 일] */
{const st=()=>{const q=S.fl.w2gs;return q&&q[0]==today()?q:[today(),0,0]},put2=(a,b=0)=>{S.fl.w2gs=[today(),a,b];save();hud();try{aqUI()}catch(e){}},no=()=>S.fl.w2gn|0,free=()=>S.fl.w2g!=today(),npc=n=>Object.values(T.N).find(p=>p.n==n),
  done=async(L,r)=>{await talk([L]);S.fl.w2g=today();S.fl.w2gn=no()+1;delete S.fl.w2gs;E.pay(r,no())},take=async(hi,skip)=>{if(!AQ.on){log(hi);const i=await choose(Object.assign(['맡는다',...(skip?[skip]:[])],{x:-1}));if(i!=0)return i<0?1:0}else await talk([hi]);return 2};
 const G=WS40.gift,RW=[['meat',2],['big',1],['honey',1],['tonic',1]],to=()=>G.list[no()%G.list.length];
 E.days.push({id:'gift',busy:()=>st()[1]>0,t:'보따리: 배달 부탁',d:'하루 한 번 보따리의 물건을 마을 사람에게 가져다준다.',on:()=>on()&&S.hero.lv>=G.lv&&!!E.Q()&&E.i()>0&&!did(G.till)&&free()&&!(npc(to()[0]).hide&&npc(to()[0]).hide()&&st()[1]<2),marks:()=>[[st()[1]==1?to()[0]:G.who,st()[1]?'ready':'new']],
  plan:()=>{const s=st()[1],q=to(),n=npc(s==1?q[0]:G.who);return{to:n,txt:s==1?`${q[0].split(' ').pop()}에게 ${q[1]} 가져다주기`:s?'보따리에게 돌아가기':'보따리에게 가기'}},rw:()=>({sh:6*Math.max(8,S.hero.lv),xp:Math.round(need(S.hero.lv)*.08),item:[RW[no()%RW.length]]}),
  meet:async n=>{const s=st()[1],q=to();if(n==G.who){if(!s){const v=await take(G.hi,'물건을 본다');if(v==2){put2(1);snd('buy');toast(`${q[1]}${j(q[1],'을','를')} 받았다. ${q[0].split(' ').pop()}에게 가져다주자.`,2800)}return v>0}if(s==2){await done(G.bye,RW);return true}return false}if(s==1&&n==q[0]){await talk([q[2]]);put2(2);snd('level');return true}return false}});
 const P=WS40.path,PS=P.list.map(q=>ST40.spot(q[0],q[1])),pk=()=>[0,1,2].map(i=>(no()+i*2)%P.list.length),left=()=>pk().filter((q,i)=>!(st()[2]>>i&1));
 P.list.forEach((q,k)=>{const at=PS[k];if(!at)return;MAPS[q[0]].npcs.push({x:at[0],y:at[1],n:q[2],ob:'spot',hy:56,v34:'wp_'+k,hide:()=>!(on()&&did(P.from)&&free()&&st()[1]==1&&left().includes(k)),f:async()=>{const i=pk().indexOf(k);await talk([q[3]]);if(i==1){const r=await syFight([P.f[0],P.f[1],P.f[0]],{lv:S.hero.lv,hp:WS40.tf[0],atk:WS40.tf[1],z:q[0],name:P.fn,it:`${P.fn}${j(P.fn,'이','가')} 뛰어든다!`});mode='talk';if(!r){await talk(['숨을 고르고 다시 오자.']);return}}const b=st()[2]|1<<i,n=[0,1,2].filter(i=>b>>i&1).length;snd('level');put2(n>2?2:1,b);await talk([n>2?'팔랑에게 돌아가자.':`바람이 지나간 자리 (${n}/3)`])}})});
 E.days.push({id:'path',busy:()=>st()[1]>0,t:'팔랑: 오늘의 바람길',d:'하루 한 번 바람이 지나간 자리 셋을 찾는다.',on:()=>on()&&did(P.from)&&free(),marks:()=>st()[1]==1?[]:[[P.who,st()[1]?'ready':'new']],plan:()=>{const s=st()[1];if(s!=1)return{to:npc(P.who),txt:s?'팔랑에게 돌아가기':'팔랑에게 가기'};const L=left().map(k=>MAPS[P.list[k][0]].npcs.find(n=>n.v34=='wp_'+k&&!n.hide())).filter(Boolean),q=L.find(n=>MAPS[S.map].npcs.includes(n))||L[0];return{to:q,txt:`바람이 지나간 자리 찾기 (${3-L.length}/3)`}},rw:()=>({sh:6*Math.max(8,S.hero.lv),xp:Math.round(need(S.hero.lv)*.08),item:[RW[no()%RW.length]]}),
  meet:async n=>{if(n!=P.who)return false;const s=st()[1];if(!s){if(await take(P.hi)==2){put2(1);snd('buy')}return true}if(s==2){await done(P.bye,RW);return true}return false}})}
});
// 배: 바람 나루에서 다른 부족과 돌바람으로
T.sail=auto=>ST40.sail(T,auto,()=>{S.x=S.fx=S.x-1});
/* ----- 못 나는 새 포롱이 ----- 등을 돌리고 앉은 뒤(w13)로는 산들의 발치를 떠나지 않는다 */
{const p0=person,W={wa_yunseul:['jogaesudal_w',26,8,.5],ea_dodam:['ttangkko_e',-24,6,.5]};person=function(c,x,y,dir,t,p,...r){if(c===g&&!B&&p&&p.k=='ai_sandeul'&&did('w13')){if(!CUST0.dungji_a)extNeed('dungji_a');else mon(c,'dungji_a',x-25,y+5,.5,1,t)}const q=c===g&&!B&&p&&W[p.k];if(q&&frAt()===T&&on()){if(!CUST0[q[0]])extNeed(q[0]);else mon(c,q[0],x+q[1],y+q[2],q[3],q[1]<0?1:-1,t)}return p0(c,x,y,dir,t,p,...r)}}
/* ----- 구름뿔 ----- 하늘등의 둥근 길을 쉬지 않고 걷는다(w33~w37). 걷는 여덟 칸(윗줄 오른쪽 아래, 아랫줄 왼쪽 위. 반대쪽은 뒤집는다)은 그 땅에 있을 때만 받는다
   장면(E.fx)에 따라: run 놀라 달린다, stop 앞에 멈춘다, nose 코를 댄다, maru 마루 앞을 지나간다, leave 길을 벗어나 떠난다 */
Object.defineProperty(SP,'gureum',{enumerable:false,value:{...SP.mungsil_a,n:'구름뿔',z:1.2,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,'gureum',{enumerable:false,value:[]});
{const M=MAPS.ai_ridge,[CX,CY,R]=T.ring39,IM2={},fx=new Proxy({},{get:(_,k)=>ST40.a.fx[k]}),G={a:-2.4,t:0,x:CX,y:CY,dx:1,dy:0,w:0,al:1,k:'',k0:0},Z=236,bits=()=>{let n=0,v=S.fl.w2p|0;for(;v;v>>=1)n+=v&1;return n},
  load=()=>{for(const k of['walk','nose'])if(!IM2[k]){IM2[k]=1;uiImg(`${EXTD}pets/gureum/${k}.webp`).then(im=>{IM2[k]=im||0})}},
  see=()=>{const Q=on()&&ST40.a.Q();if(!Q)return false;const s=S.fl.w2s|0;return Q.id=='w33'?s>0&&bits()>=2:Q.id=='w34'?s!=1||!!fx.run:/w3[567]/.test(Q.id)},
  // 장면의 자리: [x, y, 빠르기]
  TO={stop:[19.2,9.2,2.6],nose:[20,9.7,.9],maru:[23,7.6,1.7],leave:[9.5,1.5,2.4]};
 const go=dt=>{const k=['leave','maru','nose','stop'].find(k=>fx[k])||(fx.run?'run':'');if(k!=G.k){G.k=k;G.k0=0;if(k=='run'){G.a=-2.36;G.x=CX+Math.cos(G.a)*R;G.y=CY+Math.sin(G.a)*R}}G.k0+=dt;const ox=G.x,oy=G.y;
  if(TO[k]){if(k=='stop'&&G.k0==dt&&Math.hypot(G.x-19.2,G.y-9.2)>5){G.a=-2.95;G.x=CX+Math.cos(G.a)*R;G.y=CY+Math.sin(G.a)*R}const[x,y,v]=TO[k],d=Math.hypot(x-G.x,y-G.y),m=Math.min(d,v*dt);if(d>.02){G.x+=(x-G.x)/d*m;G.y+=(y-G.y)/d*m}if(k=='leave')G.al=Math.max(0,Math.min(1,(d-1)/3))}
  else{G.al=1;G.a+=(k=='run'&&G.k0<7?4.6:1.05)*dt/R;const x=CX+Math.cos(G.a)*R,y=CY+Math.sin(G.a)*R,d=Math.hypot(x-G.x,y-G.y);if(d>1.2&&d<6&&G.k0<9){G.x+=(x-G.x)*Math.min(1,dt*1.5);G.y+=(y-G.y)*Math.min(1,dt*1.5)}else{G.x=x;G.y=y}}
  const vx=G.x-ox,vy=G.y-oy,v=Math.hypot(vx,vy);G.mv=v>.004;if(G.mv){G.dx=vx-vy;G.dy=vx+vy;G.w+=v}};
 const n={get x(){return G.x},get y(){return G.y},n:'',ob:'gureum40',v34:'ai_gureum',f(){},/* 화면 밖에 있을 때도 걷는다 */hide:()=>{if(!see())return true;if(S.map=='ai_ridge'&&!B){const t=performance.now();if(!G.t)G.t=t;const d=(t-G.t)/1000;if(d>.012){G.t=t;go(Math.min(.12,d))}}return false}};M.npcs.push(n);
 T.ob.gureum40=(c,q,x,y,tm)=>{load();const nose=G.k=='nose'&&!G.mv,im=IM2[nose?'nose':'walk'];if(!im||!im.width)return;
  const dn=G.dy>=0||nose,rt=nose||G.dx>=0,row=dn?0:1,fl=dn?!rt:rt,f=nose?0:G.mv?Math.floor(G.w/.42)%4:0;c.save();c.globalAlpha*=G.al;c.fillStyle='rgba(20,34,52,.22)';el(c,x,y+4,58,17);c.translate(x,y+8);if(fl)c.scale(-1,1);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,f*384,row*384,384,384,-Z/2,-Z*.91,Z,Z);c.restore()};
 // 앉아서 기다린다(w37): 온이와 산들은 무릎을 꿇은 칸으로 그린다
 {const p0=person;person=function(c,x,y,dir,t,p,...r){const k=p&&{fr_oni:'oni',ai_sandeul:'sandeul',wa_yunseul:'yunseul',ea_dodam:'dodam'}[p.k];if(k&&fx.ok&&c===g&&!B&&S.map=='ai_ridge'){ST40.sheet(T,k);if(ST40.has(k)){c.fillStyle='rgba(0,0,0,.24)';el(c,x,y,17,7);ST40.man8(c,k,x,y,1,0,1);return}}return p0(c,x,y,dir,t,p,...r)}}}
}
