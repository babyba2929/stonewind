/* ---------- 물의 부족: 손님의 큰 이야기 (60~80레벨, 2027-01-01) ----------
   땅의 부족 이야기를 끝낸 저장(e38 뒤)이 배로 물의 땅에 오면 s11 부터 이어진다. 물에서 태어난 저장에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_water2.js, 설명은 dev/docs/기획_물부족.md
   1장(s17 전)에는 물너울에 들어가지 못한다: 배가 조개 모래벌에 닿고, 망태와 뚝딱과 찰랑과 윤슬이 모래벌에 나와 있다. 쓰러져도 모래벌에서 일어난다(E.alt)
   손님일 때만 달라지는 것: 땅마다의 짐승과 레벨(SS40.maps), 물너울·산호 숲·달물 굴의 문, 마을 사람의 인사, 온이와 산들과 도담과 윤슬, 물통과 배
   저장: S.fl.s2 몇째 이야기, s2s, s2p, s2x, s2r (불의 f2… 와 같은 뜻) */
if(TR39.w&&TR39.w.tool&&window.SS40&&ST40.e){
const T=TR39.w,{put,man}=T.tool,guest=()=>ST40.came('w'),DD=()=>ST40.w?ST40.w.D:SS40,did=id=>ST40.did('w',id),V=MAPS.wa_vil,BE=MAPS.wa_beach,{dyn,K,clear}=landKit(T,'s2'),LAND1=['wa_beach',27,9,'조개 모래벌'];
T.fig={oni:'fr_oni',sandeul:'ai_sandeul',dodam:'ea_dodam',byeori:'ai_byeori',garam:'fr_garam',maru:'fr_maru',maru_m:'fr_maru_m'}; // 다른 부족에서 온 사람은 그쪽 그림을 쓴다
const on=()=>guest()&&!!ST40.w,out=k=>ST40.w.out(k),fx=()=>ST40.w?ST40.w.fx:{},qid=()=>{const q=on()&&ST40.w.Q();return q?q.id:''},shut=()=>guest()&&!did('s17'),hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()};
/* ----- 짐승 ----- 손님에게는 그 땅의 짐승과 레벨이 다르다. 태어난 저장은 그대로 */
for(const k in SS40.maps){const M=MAPS[k],q=SS40.maps[k];if(!M||!M.enc)continue;const own=M.enc,t=q.t.filter(e=>SP[e[0]]).map(e=>[...e]),g={get lv(){return DD().maps[k].lv},n:q.n0||[1,3],rows:own.rows,get t(){return t},set t(v){}};Object.defineProperty(M,'enc',{configurable:true,enumerable:true,get:()=>guest()?g:own,set(){}})}
{let v=BE.xp38;Object.defineProperty(BE,'xp38',{configurable:true,enumerable:true,get:()=>guest()?1:v,set(q){v=q}})} // 첫 사냥터의 덤 경험치도 태어난 저장만
for(const k in SS40.maps){const own=TOUGH[k],w=()=>DD().maps[k].tw||DD().tw,t={get hp(){return w()[0]},get atk(){return w()[1]},up:99,max:0};Object.defineProperty(TOUGH,k,{configurable:true,enumerable:true,get:()=>guest()?t:own,set(){}})} // 야생 짐승의 세기
/* ----- 문 ----- */
{const GT0={wa_vil:'s17',wa_coral:'s21',wa_cave:'s25',wa_cave2:'s2a'},gate=(m,to,msg)=>{const e=MAPS[m].exits.find(e=>e.to==to),k0=e.lk,m0=e.msg;e.lk=()=>(!k0||k0())&&(!guest()||did(GT0[to]));Object.defineProperty(e,'msg',{get:()=>guest()?typeof msg=='function'?msg():msg:m0})};
 gate('wa_beach','wa_vil',()=>S.fl.tr=='f'?'윤슬: 거기서 멈춰. 불의 사냥꾼은 못 들어와.':'윤슬: 거기서 멈춰. 지금은 아무도 못 들어와.');gate('wa_beach','wa_coral','산호 숲으로 가는 길이다. 아직 갈 일이 없다.');gate('wa_coral','wa_cave','굴 앞에서 뿔풍이들이 콧김을 뿜는다. 아직 들어갈 수 없다.');gate('wa_cave','wa_cave2','안쪽에서 재 가면의 불빛이 보인다. 아직 들어갈 수 없다.');
 const o0=T.open;T.open=k=>o0(k)&&(!guest()||!GT0[k]||did(GT0[k]))}
/* ----- 닿는 자리 ----- 1장 동안에는 새나 배로 와도, 쓰러져도 모래벌이다 */
{const f0=flyTo;flyTo=async function(k,why){if(k!=T.id||!shut())return f0(k,why);(S.seen=S.seen||{})[T.id]=1;await FR39.go(...LAND1,why||'');return true}}
/* ----- 모래벌의 물건 ----- 타고 온 배, 막힌 뱃길 문, 뚝딱의 배(s14 에서 바로 세운다) */
{const boat=()=>did('s14')||!!fx().boat,open=()=>did('s17')||!!fx().gate,sail=async()=>{if(await T.sail(false)===false)await flyTo('start','')};BE.ks39=(BE.ks39||[]).concat(K(['ws_gate','ws_gate2','ws_boat','ws_boat2','ws_ship','wm_conch','wm_oar','ws_salt','wm_drift','wr_fallen']));
 dyn(BE,1.8,19.4,()=>[open()||guest()&&S.fl.tr!='f'?'ws_gate2':'ws_gate',210],{oy:18,dd:-.6});hd(BE,on);/* 불에서 시작하지 않았으면 불꽃을 지운 판이 아니라 커다란 통나무가 막고 있다 */put(BE,'wr_fallen',3.1,20.3,176,{oy:12});hd(BE,()=>on()&&S.fl.tr!='f'&&!open());
 dyn(BE,13.4,15.4,()=>[boat()?'ws_boat2':'ws_boat',150],{r:1,oy:18});hd(BE,shut);
 put(BE,'ws_ship',28.6,4.8,190,{oy:16});hd(BE,()=>shut()||on()&&!did('s48')&&(did('s41')||!!fx().ship));BE.npcs.push({x:28,y:6,n:'타고 온 배',ob:'tr_tag',v34:'wa_ship',hide:()=>!shut(),f:sail});
 BE.npcs.push({x:14,y:16,n:'뚝딱의 배',ob:'tr_tag',v34:'wa_boat2',hide:()=>!shut()||!did('s14'),f:async()=>{log('뚝딱이 내준 배다. 안에 마른 풀이 깔려 있다.');const i=await choose(['쉬어 간다','펫 보관소','닫기']);if(i==0){healAll();snd('heal');await talk(['배 안에서 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud()}else if(i==1)await boxWin('뚝딱의 배')}});
 for(const[k,x,y,w]of[['ws_salt',21.6,14.4,66],['wm_oar',19.4,8.6,70],['wm_drift',31.4,8.4,120],['ws_salt',30.6,12.8,58]]){put(BE,k,x,y,w,{oy:6});hd(BE,shut)}
 put(BE,'wm_conch',25.4,20.2,64,{oy:6});hd(BE,()=>shut()&&did('s16')||shut()&&did('s15'))}
// 물결 사냥꾼 셋: 윤슬과 겨루는 동안(s17) 뱃길 앞에 함께 선다
for(const[i,x,y]of[[0,6,22],[1,4,21],[2,7,19]])BE.npcs.push({x,y,n:'물결 사냥꾼',get p(){return CRW.palOf(ST40.crowd(i))},v34:'wa_hunt'+i,hide:()=>qid()!='s17'||!!fx().gate,f:async()=>{await talk([DD().list.find(q=>q.id=='s17').ask[0]])}});
/* ----- 물너울의 물건 ----- 소금 낀 물통(모두 끝나면 맑은 물통) */
{V.ks39=(V.ks39||[]).concat(K(['ws_salt','ws_water','ws_drum']));put(V,'ws_drum',13.2,11.4,96,{oy:8,r:.4});hd(V,()=>on()&&(did('s33')||!!fx().drum)&&!did('s48'));for(const[x,y,w]of[[11.2,13,80],[20.2,12.4,66],[21.2,13,58],[22.6,21.4,62]]){dyn(V,x,y,()=>[did('s48')?'ws_water':'ws_salt',w],{oy:8,r:x<12?.4:0});hd(V,on)}}
// 산호 숲의 까맣게 변한 산호(s25 에서 주저앉는다), 달물 굴 어귀를 막은 더미(s26 에서 치운다)
{const C=MAPS.wa_coral,D=MAPS.wa_cave;C.ks39=(C.ks39||[]).concat(K(['wr_black','wr_heap']));clear(C,33,11,2.4);for(const[x,y,w]of[[34,11.4,150],[31.6,12.6,120]]){dyn(C,x,y,()=>[did('s25')||fx().black?'wr_heap':'wr_black',did('s25')||fx().black?w*.8:w],{oy:12});hd(C,()=>on()&&did('s17'))}
 D.ks39=(D.ks39||[]).concat(K(['wr_heap']));put(D,'wr_heap',9,12.6,150,{oy:14});hd(D,()=>on()&&!did('s26')&&!fx().heap)}
/* ----- 너울등 ----- 도감과 야생에 나오지 않는 이야기 속의 큰 고래. 포획할 수 없다. 여섯 칸 한 장씩(칸 512, 가로 셋 세로 둘, 물 밑이 0.92). 쓸 때 받는다
   scene: 0 솟은 등 1 물속 그림자 2 꼬리 3 산호 틈에 등을 댄 모습 4 기우는 모습 5 받침에 기대 쉬는 모습 · battle: 0 가만히 1 지느러미 들기 2 물줄기 3 움찔 4 힘 빠짐 5 물기둥 */
Object.defineProperty(SP,'neoul',{enumerable:false,value:{...SP.ppulpung_w,n:'너울등',z:1.25,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,'neoul',{enumerable:false,value:[]});
const NU=T.nu={},nuGet=k=>NU[k]||(NU[k+'_']||(NU[k+'_']=uiImg(`${EXTD}pets/neoul/${k}.webp`).then(im=>{if(im)NU[k]=im;else NU[k+'_']=null})),null),nuDraw=(c,k,f,x,y,w)=>{const im=nuGet(k);if(!im)return;c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,f%3*512,(f/3|0)*512,512,512,x-w/2,y-w*.92,w,w);c.restore()},
 nu=(z,x,y,w,f,see)=>MAPS[z].npcs.push({x,y,n:'',ob:'nu40',w40:w,get f40(){return f()},v34:'wa_nu'+z+Math.round(x),hide:()=>!on()||!see(),f(){}});
T.ob=T.ob||{};T.ob.nu40=(c,n,x,y,tm)=>{const q=[].concat(n.f40),b=q[0]=='b',f=b?q[1]:q[0],sh=!b&&f==1;c.save();if(sh)c.globalAlpha=reduce?.7:.62+.16*Math.sin(tm/900);nuDraw(c,b?'battle':'scene',f,x+(sh&&!reduce?Math.sin(tm/2600)*26:0),y+14+(reduce?0:Math.sin(tm/1100)*2.5),n.w40);c.restore()};
{const q=()=>qid(),F=()=>fx(),s=()=>S.fl.s2s|0;
 // 둑 바깥의 그림자(s31~s34), 틈에 댄 등(s37 이긴 뒤), 기운 모습(~s46), 받침에 기댄 모습(s47 끝)
 nu('wa_reef',14.6,5.8,240,()=>1,()=>/^s3[1-6]$/.test(q())&&!F().tail);
 nu('wa_reef',39,8.4,262,()=>F().spout&&!F().calm?['b',5]:F().rest?5:F().tilt?4:F().gap?3:F().up?0:did('s46')?0:4,()=>(!did('s48')||!!F().rest)&&(did('s37')||!!F().gap||!!F().tilt)&&!(did('s47')&&!F().rest)&&!(q()=='s47'&&s()==1&&!F().lie));
 // 여울: 꼬리(s34), 달빛 아래 솟은 등(s36). 모두 끝나면 숨돌이 만에서 받침에 기대 쉰다. 가끔 물기둥
 nu('wa_shoal',20.6,12.4,230,()=>2,()=>!!F().tail);nu('wa_shoal',19.4,14.4,260,()=>0,()=>!!F().back);
 nu('wa_shoal',41.8,19.4,290,()=>Math.floor(Date.now()/9000)%6==0?['b',5]:5,()=>did('s48'))}
/* ----- 함께 온 친구와 윤슬 ----- 이야기에서 다른 자리에 나와 있으면 마을에는 없다. 다 끝나면(s48) 함께 떠난다 */
{const L=[['fr_oni',13,15,()=>['온이: 여기서는 불씨를 꺼내지 않기로 했어.']],['ai_sandeul',15,13,()=>['산들: 여기 샘물, 원래는 진짜 달았는데.']],['ea_dodam',16,14,()=>['도담: …응. 널빤지가 삐걱거려.']],['wa_yunseul',23,23,()=>[did('s37')||S.fl.tr!='f'?'윤슬: 뱃길은 내가 볼게. …고마워.':'윤슬: 불은 안 피웠지?']],
 ['fr_maru',20,24,()=>['마루: 물통이라도 나르게 해 다오.'],'s41'],['ai_byeori',18,24,()=>['벼리: 매듭은 내가 볼게. 한쪽만 잡아 줘.'],'s41'],['fr_garam',16,23,()=>['가람: 여기 재는 다 긁어냈어. 잿발이가 도와줬거든.'],'s41']];for(const[k,x,y,say,fr]of L){const n=man(V,k,x,y,async()=>{await talk(say())}),nm={fr_oni:'온이',ai_sandeul:'산들',ea_dodam:'도담'}[k];n.hide=()=>!on()||!did(fr||'s17')||did('s48')||nm&&!(DD().pals||[]).includes(nm)||out(k)}}
// 콩굴이와 물콩이: 도담과 윤슬 곁에 붙어 다니는 작은 짐승
{const p0=person,W={ea_dodam:['ttangkko_e',-24,6,.5],wa_yunseul:['jogaesudal_w',26,8,.5]};person=function(c,x,y,dir,t,p,...r){const q=c===g&&!B&&p&&W[p.k];if(q&&frAt()===T){if(!CUST0[q[0]])extNeed(q[0]);else mon(c,q[0],x+q[1],y+q[2],q[3],q[1]<0?1:-1,t)}return p0(c,x,y,dir,t,p,...r)}}
/* ----- 마을 사람의 인사 ----- */
{const heal=async()=>{healAll();snd('heal');await talk([did('s48')?'맑은 샘물을 마시고 모두 기운을 되찾았다!':'조개 등불 곁에서 쉬고 모두 기운을 되찾았다!']);save();hud()},say={wa_elder:'한바다: 하하, 손님은 걱정 말고 푹 쉬다 가거라.',wa_keeper:'옹달: 먼 길을 오셨으니 잠시 앉았다 가세요.',wa_kid:'찰랑: 쉿! 밤이 되면 바다에서 우는 소리가 들려.'};
 for(const k in say){const n=T.N[k],f0=n.f;n.f=async function(){if(!on())return f0.apply(this,arguments);await talk(did('s48')&&SS40.later[n.n]||[say[k]]);if(k=='wa_keeper')await heal()}}
 let sd={};for(const k of['wa_boatman','wa_trader']){const n=T.N[k],f0=n.f;n.f=async function(){if(on()&&did('s48')&&k=='wa_boatman'&&FAR40.shut()&&DD().list.find(q=>q.id=='s48').g80)await talk(DD().list.find(q=>q.id=='s48').g80);else if(on()&&did('s48')&&sd[k]!=today()){sd[k]=today();await talk(SS40.later[n.n])}return f0.apply(this,arguments)}}}
/* ----- 이야기 ----- */
for(const k of['wa_trader','wa_boatman','wa_kid','wa_keeper','wa_elder'])T.N[k].hide=()=>on()&&out(k); // 땅에 나와 있는 동안에는 거기서 상점과 만들기를 해 준다
// 시작한 원소마다 글과 레벨이 다른 이야기를 따로 올린다(ST40.mkGuest). 아래의 하루 한 번도 이야기마다 붙는다
ST40.mkGuest({k:'w',D:SS40,p:'s2',svc:/뚝딱|망태|옹달/,field:/boatman|trader|keeper/,keep:()=>{const P=DD().pals||[];return[...(P.includes('온이')?['h_fr_oni','kongbat_f']:[]),...(P.includes('산들')?['h_ai_sandeul','dungji_a']:[]),'h_ea_dodam','h_wa_yunseul','ttangkko_e','jogaesudal_w']}},'f',(E,SS40)=>{const on=()=>guest()&&ST40.w===E;
// 불의 사냥꾼이 물의 땅에서 지면 까닭을 한 줄로 알려 준다. 땅 펫을 앞세우고 있으면 말하지 않는다
E.tip=()=>{const h=S.hero.ea,p=typeof activePet=='function'&&activePet();return h&&h[2]>0&&(ST40.foes||[]).some(k=>/_w$|^neoul$/.test(k))&&!(p&&/_e$/.test(p.id))?'물은 불을 이긴다. 땅 펫을 앞세워 보자.':''};
E.alt=()=>shut()&&(S.map=='wa_beach'||SV40.key()==T.id)?LAND1:null; // 쓰러졌을 때 일어날 자리(v38_statue.js)
/* ----- 하루 한 번 ----- 뱃길이 열린 뒤(s17)에는 오늘의 첫 배, 모두 끝난 뒤(s48)에는 밀물이 데려온 손님. 둘이 함께 나오지 않는다. 저장 S.fl.s2g 마친 날, s2gn 마친 수, s2gs 오늘 어디까지 [날, 단계, 센 수] */
{const sg=()=>{const q=S.fl.s2gs;return q&&q[0]==today()?q:[today(),0,0]},put2=(a,b=0)=>{S.fl.s2gs=[today(),a,b];save();hud();try{aqUI()}catch(e){}},no=()=>S.fl.s2gn|0,free=()=>S.fl.s2g!=today(),npc=n=>Object.values(T.N).find(p=>p.n==n),RW=[['meat',2],['big',1],['honey',1],['tonic',1]],rw=()=>({sh:6*Math.max(8,S.hero.lv),xp:Math.round(need(S.hero.lv)*.08),item:[RW[no()%RW.length]]}),
  done=async L=>{await talk(L);S.fl.s2g=today();S.fl.s2gn=no()+1;delete S.fl.s2gs;E.pay(RW,no())},take=async L=>{if(!AQ.on){log(L[L.length-1]);if(L.length>1)await talk(L.slice(0,-1));log(L[L.length-1]);if(await choose(['맡는다','다음에 한다'])!=0)return false}else await talk(L);return true};
 // 첫 배: 배 앞을 막은 것 하나를 세 번 눌러 치운다
 const B1=SS40.boat,IM=[['wm_drift',130],['wm_weed',110],['ws_salt',88],['wr_prop',112],['wm_oar',96]],bt=()=>B1.list[no()%B1.list.length],bOn=()=>on()&&did(B1.from)&&!did(B1.till)&&free();
 const ob={x:27,y:8,get n(){return bt()[0]},ob:'st_img',hy:74,get k(){return'o_wa_'+IM[no()%IM.length][0]},get w(){const q=IM[no()%IM.length];return q[1]/T.Z[q[0]][0]},v34:'wa_block',hide:()=>!(bOn()&&sg()[1]==1),f:async()=>{const c=sg()[2]+1;snd(c>=B1.k?'crit':'hit');if(c<B1.k){put2(1,c);toast(`${bt()[0]} 치우기 (${c}/${B1.k})`,1500);await sleep(reduce?120:420);return}put2(2,c);await talk([bt()[1],'뚝딱에게 돌아가자.'])}};BE.npcs.push(ob);BE.ks39.push(...K(['wm_weed','wr_prop']));
 E.days.push({id:'boat',busy:()=>sg()[1]>0,t:'뚝딱: '+B1.n,d:'하루 한 번 모래벌의 뱃길을 막은 것을 치운다.',on:()=>bOn()&&!(npc(B1.who).hide&&npc(B1.who).hide()&&sg()[1]!=1),marks:()=>sg()[1]==1?[]:[[B1.who,sg()[1]?'ready':'new']],plan:()=>{const s=sg()[1];return s==1?{to:ob,mk:[],txt:`${bt()[0]} 치우기 (${sg()[2]}/${B1.k})`}:{to:npc(B1.who),txt:s?'뚝딱에게 돌아가기':'뚝딱에게 가기'}},rw,
  meet:async n=>{if(n!=B1.who)return false;const s=sg()[1];if(!s){if(await take([B1.hi])){put2(1);snd('buy')}return true}if(s==2){await done([B1.bye]);return true}return false}});
 // 밀물이 데려온 손님: 찰랑 곁의 짐승 하나를 달랜다
 const D2=SS40.tide,td=()=>D2.list[no()%D2.list.length],tOn=()=>on()&&did(D2.from)&&free(),gu={x:17,y:24,n:'밀물이 데려온 손님',get mon(){return td()[0]},ms:1.1,lh:60,v34:'wa_tide',hide:()=>!tOn(),f:async()=>{if(!sg()[1])put2(1);if(await E.soothe(td()))await done([D2.bye])}};V.npcs.push(gu);
 E.days.push({id:'tide',busy:()=>sg()[1]>0,t:'찰랑: '+D2.n,d:'하루 한 번 떠밀려 온 짐승을 달래 바다로 보낸다.',on:tOn,marks:()=>sg()[1]?[]:[[D2.who,'new']],plan:()=>sg()[1]?{to:gu,mk:[],txt:'떠밀려 온 짐승 달래기'}:{to:npc(D2.who),txt:'찰랑에게 가기'},rw,meet:async n=>{if(n!=D2.who||sg()[1])return false;if(await take([D2.hi])){put2(1);snd('buy')}return true}})}
});
// 배: 물너울에서 다른 부족과 돌바람으로. 모두 끝났는데 80 이 안 되었으면 여울에서 마저 올린다(ST40.leave)
T.sail=auto=>ST40.sail(T,auto,()=>{if(S.map==T.vm)S.x=S.fx=S.x-1});
}
