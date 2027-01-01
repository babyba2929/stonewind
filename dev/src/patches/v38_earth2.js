/* ---------- 땅의 부족: 손님의 큰 이야기 (45~60레벨, 2027-01-01) ----------
   바람의 부족 이야기를 끝낸 저장(w38 뒤)이 배로 뿌리터에 오면 e11 부터 이어진다. 땅에서 태어난 저장에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_earth2.js, 설명은 dev/docs/기획_땅부족.md
   손님일 때만 달라지는 것: 땅마다의 짐승과 레벨(ES40.maps), 골짜기와 굴의 문, 마을 사람의 인사, 온이와 산들과 도담, 씨앗 바구니와 발판
   저장: S.fl.e2 몇째 이야기, e2s, e2p, e2x, e2r (불의 f2… 와 같은 뜻) */
if(TR39.e&&TR39.e.tool&&window.ES40&&ST40.a){
const T=TR39.e,{put,man}=T.tool,guest=()=>ST40.came('e'),DD=()=>ST40.e?ST40.e.D:ES40,did=id=>ST40.did('e',id),V=MAPS.ea_vil,{dyn,K,clear}=landKit(T,'e2'),C=20,vp=(h,v)=>[C+(v+h)/2,C+(v-h)/2];
T.fig={oni:'fr_oni',sandeul:'ai_sandeul',byeori:'ai_byeori',garam:'fr_garam',maru:'fr_maru',maru_m:'fr_maru_m',yunseul:'wa_yunseul'}; // 다른 부족에서 온 사람은 그쪽 그림을 쓴다
/* ----- 짐승 ----- 손님에게는 그 땅의 짐승과 레벨이 다르다. 태어난 저장은 그대로 */
for(const k in ES40.maps){const M=MAPS[k],q=ES40.maps[k];if(!M||!M.enc)continue;const own0=Object.getOwnPropertyDescriptor(M,'enc'),own1=M.enc,own=()=>own0.get?own0.get.call(M):own1,t=q.t.filter(e=>SP[e[0]]).map(e=>[...e]),g={get lv(){return DD().maps[k].lv},n:q.n0||[1,3],rows:own1.rows,get t(){return t},set t(v){}};Object.defineProperty(M,'enc',{configurable:true,enumerable:true,get:()=>guest()?g:own(),set(){}})}
{const M=MAPS.ea_hill;let v=M.xp38;Object.defineProperty(M,'xp38',{configurable:true,enumerable:true,get:()=>guest()?1:v,set(q){v=q}})} // 첫 사냥터의 덤 경험치도 태어난 저장만
for(const k in ES40.maps){const own=TOUGH[k],w=()=>DD().maps[k].tw||DD().tw,t={get hp(){return w()[0]},get atk(){return w()[1]},up:99,max:0};Object.defineProperty(TOUGH,k,{configurable:true,enumerable:true,get:()=>guest()?t:own,set(){}})} // 야생 짐승의 세기
/* ----- 문 ----- */
{const gate=(m,to,id,msg)=>{const e=MAPS[m].exits.find(e=>e.to==to),k0=e.lk,m0=e.msg;e.lk=()=>(!k0||k0())&&(!guest()||did(id));Object.defineProperty(e,'msg',{get:()=>guest()?msg:m0})};
 gate('ea_hill','ea_vale','e15','골짜기로 건너가는 뿌리 다리 앞이다. 아직 갈 일이 없다.');gate('ea_vale','ea_cave','e24','굴 앞이 조용하다. 아직 들어갈 일이 없다.');gate('ea_cave','ea_cave2','e26','굴 안쪽에서 흙이 우르르 쏟아진다. 아직 들어갈 수 없다.');const o0=T.open;T.open=k=>o0(k)&&(!guest()||(k=='ea_vale'?did('e15'):k=='ea_cave'?did('e24'):k=='ea_cave2'?did('e26'):1))}
const on=()=>guest()&&!!ST40.e,out=k=>ST40.e.out(k),fx=()=>ST40.e?ST40.e.fx:{};
/* ----- 뿌리터의 물건 ----- 씨앗 곳간은 누구에게나 보인다. 나머지는 손님에게만 */
{const P=(k,h,v,w,o,f)=>{const[x,y]=vp(h,v);put(V,k,x,y,w,o);if(f)V.fr[V.fr.length-1].hd=()=>!f()};V.ks39=(V.ks39||[]).concat(K(['es_store','es_basket','es_planks','es_mark','es_sprout','es_young']));
 P('es_store',5.9,.7,126,{r:.6,oy:10});P('es_basket',3.7,.9,46,{oy:4},on);P('es_planks',2,12,126,{oy:8,dd:-.6},()=>on()&&!did('e17')&&!fx().mark);P('es_mark',2.4,11.4,40,{oy:4},()=>on()&&(did('e17')||!!fx().mark))}
// 도토리 언덕: 기운 받침대(e13 에서 고친다), 도담이 꽂아 둔 붉은 표시들(e17 뒤)
{const M=MAPS.ea_hill,p=ST40.spot('ea_hill',.2);M.ks39=K(['es_prop','es_prop2','es_mark']);if(p){const e=dyn(M,p[0]-.8,p[1]-2,()=>[did('e13')||fx().prop?'es_prop2':'es_prop',128],{oy:8});e.hd=()=>!on()}
 clear(MAPS.ea_vale,8,9,3.2);/* e16 의 온이가 큰 버섯에 가리지 않게 */const w=M.m[0].length;let n=0;for(let i=0;i<240&&n<26;i++){const x=Math.round(3+hash(i,31)*(w-6)),y=Math.round(3+hash(i,47)*22);if(M.m[y]?.[x]!==0||x<20&&y>14)continue;n++;put(M,'es_mark',x+hash(i,3)*.5-.25,y,34+hash(i,5)*8,{oy:4,fl:i%2==0});M.fr[M.fr.length-1].hd=()=>!(on()&&did('e17'))}}
/* ----- 뒤집이 ----- 도감과 야생에 나오지 않는 이야기 속의 커다란 땅꼬마. 포획할 수 없다
   우스운 여덟 모습(0 코만 1 두리번 2 땅 파기 3 말뚝 4 버섯 5 등 비비기 6 바위에 긁기 7 잠자기)은 ext/pets/dwijip/play.webp 한 장. 쓸 때 받아 그 칸을 그대로 세워 둔다 */
Object.defineProperty(SP,'dwijip',{enumerable:false,value:{...SP.ttangkko_e,n:'뒤집이',z:1.25,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,'dwijip',{enumerable:false,value:[]});
const DW={im:null,p:null},dwij=(z,x,y,f,w,see)=>{MAPS[z].npcs.push({x,y,n:'',ob:'dw40',f40:f,w40:w,v34:'ea_dw'+z+f,hide:()=>!see(),f(){}})};
T.ob=T.ob||{};T.ob.dw40=(c,n,x,y)=>{if(!DW.p)DW.p=uiImg(EXTD+'pets/dwijip/play.webp').then(im=>{DW.im=im;if(!im)DW.p=null});const im=DW.im;if(!im)return;const k=n.f40,w=n.w40;c.save();if(k){c.fillStyle='rgba(40,26,8,.26)';el(c,x,y+4,w*.33,w*.09)}c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,k%4*384,(k>>2)*384,384,384,x-w/2,y+8-w*.91,w,w);c.restore()};
// 저 혼자 걸어가는 버섯(e23). 끝에 그 밑에서 코가 나온다
{const p=ES40.pos.e23[0],Q=()=>on()&&ST40.e.Q(),at=()=>{const q=Q();return!!q&&q.id=='e23'&&(S.fl.e2s==2||!!fx().walk)};MAPS.ea_vale.npcs.push({x:p[0]+1,y:p[1]-1,n:'',ob:'wm40',v34:'ea_wm',hide:()=>!at(),f(){}});dwij('ea_vale',p[0]+1.1,p[1]-.9,0,104,()=>at()&&!!fx().nose);
 T.ob.wm40=(c,n,x,y,tm)=>{const st=!!fx().nose;if(CUST.o_ea_mush)A(c,'o_ea_mush',x+(st||reduce?0:Math.sin(tm/1100)*20),y+4-(st?10:reduce?0:Math.abs(Math.sin(tm/170))*4),.3)}}
// 막아 세운 뒤(e26): 새 굴을 파다가, 버섯을 먹고 등을 비빈다
{const p=ES40.pos.e26[0];dwij('ea_cave',p[0]+1.6,p[1]-.8,2,190,()=>!!fx().dig&&!fx().rub);dwij('ea_cave',p[0]+1.6,p[1]-.8,5,190,()=>!!fx().rub)}
// 몽글밭: 도담의 밭 반대편을 신나게 판다(e33). 바위를 옮겨 놓은 뒤에는 볕 드는 데서 등을 비빈다(e36 뒤). 언덕에서는 가끔 코만 내민다(e38 뒤)
{const now=()=>on()&&ST40.e.Q()?ST40.e.Q().id:'';dwij('ea_loam',21,16.6,2,184,()=>!!fx().dig2||on()&&did('e33')&&!did('e35')&&!/e36/.test(now()));dwij('ea_loam',40,12.6,6,196,()=>on()&&(did('e36')||!!fx().moved));
 dwij('ea_hill',26.4,15.6,0,110,()=>on()&&did('e38')&&Math.floor(Date.now()/90000)%2==0);dwij('ea_loam',21,16.6,7,184,()=>on()&&did('e38')&&Math.floor(Date.now()/60000)%3==0)}
/* ----- 볕 드는 자리와 첫 씨앗의 나무 ----- 가지를 내린 뒤(e37) 마을 한가운데에 밝은 빛 한 겹. 첫 씨앗(e38)은 싹에서 어린 나무로 자란다 */
{const sun=()=>on()&&(did('e37')||!!fx().sun),SP2=[28.6,26.6];V.npcs.push({x:SP2[0],y:SP2[1]-1,n:'',ob:'sun40',v34:'ea_sun',hide:()=>!sun(),f(){}});T.ob.sun40=(c,n,x,y)=>{c.save();c.globalCompositeOperation='lighter';c.translate(x,y+16);c.scale(1,.5);const r=190,G=c.createRadialGradient(0,0,10,0,0,r);G.addColorStop(0,'rgba(255,226,140,.42)');G.addColorStop(.55,'rgba(255,214,120,.2)');G.addColorStop(1,'rgba(255,206,110,0)');c.fillStyle=G;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.restore()};
 dyn(V,SP2[0],SP2[1],()=>[did('e38')&&!fx().plant?'es_young':'es_sprout',did('e38')&&!fx().plant?96:44],{oy:4});V.fr[V.fr.length-1].hd=()=>!(on()&&(did('e38')||!!fx().sprout))}
// 갈라진 흙과 마지막 웅덩이(e22), 굴 안쪽의 마른 뿌리 더미(e27)
{const H=MAPS.ea_hill,D=MAPS.ea_cave2,s2=()=>on()&&did('e18');H.ks39.push(...K(['el_dry','el_pool']));put(H,'el_dry',13.4,13.4,150,{dd:-1.6,oy:14});H.fr[H.fr.length-1].hd=()=>!s2()||did('e38');put(H,'el_pool',23.2,16.2,150,{oy:18});H.fr[H.fr.length-1].hd=()=>!s2();
 clear(MAPS.ea_cave,20,5,2.6);clear(MAPS.ea_vale,33,9,3);clear(MAPS.ea_vale,17,12,2.4);clear(MAPS.ea_vale,27,12,2.4);clear(D,15,5,3);clear(D,22,10,2.4);D.ks39=(D.ks39||[]).concat(K(['el_roots']));for(const[x,y,w]of[[23.4,9.4,140],[22.2,8.2,120],[24.4,10.8,120]]){put(D,'el_roots',x,y,w,{oy:14});D.fr[D.fr.length-1].hd=()=>!on()||did('e27')||!!fx().roots}}
/* ----- 온이와 산들, 도담 ----- 이야기에서 다른 자리에 나와 있으면 마을에는 없다. 다 끝나면(e38) 함께 떠난다 */
{const a=man(V,'fr_oni',26,30,async()=>{await talk(['온이: 저게 전부 나무 한 그루라니, 봐도 봐도 안 믿겨.'])}),b=man(V,'ai_sandeul',30,24,async()=>{await talk(['산들: 꼭대기까지 올라가 보고 싶다!'])}),c=man(V,'ea_dodam',25,20,async()=>{await talk([did('e18')?'도담: …오늘은 콩굴이가 더 많이 팠어.':'도담: …응. 발밑 조심해.'])});
 const P=nm=>(DD().pals||[]).includes(nm),d=man(V,'wa_yunseul',33,28,async()=>{await talk(['윤슬: 난 저 뿌리가 어디까지 가는지 궁금해.'])});d.hide=()=>!on()||did('e38')||!P('윤슬')||out('wa_yunseul');a.hide=()=>!on()||did('e38')||!P('온이')||out('fr_oni');b.hide=()=>!on()||did('e38')||out('ai_sandeul');c.hide=()=>!on()||did('e38')||out('ea_dodam')}
// 콩굴이: 도담 곁에 붙어 다니는 작은 땅꼬마
{const p0=person;person=function(c,x,y,dir,t,p,...r){if(c===g&&!B&&p&&p.k=='wa_yunseul'&&frAt()===T){if(!CUST0.jogaesudal_w)extNeed('jogaesudal_w');else mon(c,'jogaesudal_w',x+26,y+8,.5,-1,t)}if(c===g&&!B&&p&&p.k=='ea_dodam'){if(!CUST0.ttangkko_e)extNeed('ttangkko_e');else mon(c,'ttangkko_e',x-24,y+6,.5,1,t)}return p0(c,x,y,dir,t,p,...r)}}
/* ----- 마을 사람의 인사 ----- */
{const heal=async()=>{healAll();snd('heal');await talk(['나무 그늘에서 쉬고 모두 기운을 되찾았다!']);save();hud()},say={ea_elder:'아름: 먼 길을 왔으니 큰 나무 그늘에서 푹 쉬다 가거라.',ea_keeper:'새움: 씨앗에서 눈을 뗄 수가 없네요. 그늘에서 쉬었다 가세요.',ea_kid:'토리: 쉿! 땅에 귀를 대 봐. 뭐가 쿵쿵거려.'};
 for(const k in say){const n=T.N[k],f0=n.f;n.f=async function(){if(!on())return f0.apply(this,arguments);await talk(did('e38')&&ES40.later[n.n]||[say[k]]);if(k=='ea_keeper')await heal()}}
 let sd={};for(const k of['ea_smithw','ea_trader']){const n=T.N[k],f0=n.f;n.f=async function(){if(on()&&did('e38')&&sd[k]!=today()){sd[k]=today();await talk(ES40.later[n.n])}return f0.apply(this,arguments)}}}
/* ----- 이야기 ----- */
T.N.ea_smithw.hide=()=>on()&&out('ea_smithw'); // 몽글밭에 나와 있는 동안에는(e36) 거기서 만들기와 강화를 해 준다
// 시작한 원소마다 글과 레벨이 다른 이야기를 따로 올린다(ST40.mkGuest). 아래의 하루 한 번도 이야기마다 붙는다
ST40.mkGuest({k:'e',D:ES40,p:'e2',svc:/옹이|광주리/,field:/ea_smithw/,keep:()=>[...((DD().pals||[]).includes('온이')?['h_fr_oni','kongbat_f']:[]),...((DD().pals||[]).includes('윤슬')?['h_wa_yunseul','jogaesudal_w']:[]),'h_ai_sandeul','h_ea_dodam','dungji_a','ttangkko_e']},'f',(E,ES40)=>{const on=()=>guest()&&ST40.e===E;
/* ----- 하루 한 번 ----- 뒤집이를 만난 뒤(e26)에는 뒷정리, 첫 씨앗을 심은 뒤(e38)에는 작은 밭. 둘이 함께 나오지 않는다. 저장 S.fl.e2g 마친 날, e2gn 마친 수, e2gs 오늘 어디까지 [날, 단계, 센 수] */
{const mhp=u=>st(u).mhp;{const sg=()=>{const q=S.fl.e2gs;return q&&q[0]==today()?q:[today(),0,0]},put2=(a,b=0)=>{S.fl.e2gs=[today(),a,b];save();hud();try{aqUI()}catch(e){}},no=()=>S.fl.e2gn|0,free=()=>S.fl.e2g!=today(),npc=n=>Object.values(T.N).find(p=>p.n==n),RW=[['meat',2],['big',1],['honey',1],['tonic',1]],rw=()=>({sh:6*Math.max(8,S.hero.lv),xp:Math.round(need(S.hero.lv)*.08),item:[RW[no()%RW.length]]}),
  done=async L=>{await talk(L);S.fl.e2g=today();S.fl.e2gn=no()+1;delete S.fl.e2gs;E.pay(RW,no())},take=async L=>{if(!AQ.on){log(L[L.length-1]);if(L.length>1)await talk(L.slice(0,-1));log(L[L.length-1]);if(await choose(['맡는다','다음에 한다'])!=0)return false}else await talk(L);return true};
 // 뒷정리: 뒤집이 때문에 놀란 짐승 셋을 이기거나 포획
 const D=ES40.tidy,td=()=>D.list[no()%D.list.length],tidyOn=()=>on()&&did(D.from)&&!did(D.till)&&free(),n3=()=>Math.min(D.k,sg()[2]);
 E.days.push({id:'tidy',busy:()=>sg()[1]>0,t:'옹이: '+D.n,d:'하루 한 번 뒤집이 때문에 놀란 짐승을 진정시킨다.',on:tidyOn,marks:()=>sg()[1]==1?[]:[[D.who,sg()[1]?'ready':'new']],plan:()=>{const s=sg()[1],q=td();return s==1?{hunt:q[1],mk:[],txt:`${SP[q[0]].n} 이기거나 포획하기 (${n3()}/${D.k})`}:{to:npc(D.who),txt:s?'옹이에게 돌아가기':'옹이에게 가기'}},rw,
  meet:async n=>{if(n!=D.who)return false;const s=sg()[1],q=td();if(!s){if(await take([D.hi,`${SP[q[0]].n} · ${MAPS[q[1]].n}\n${q[2]}`])){put2(1);snd('buy')}return true}if(s==2){await done([D.bye]);return true}return false}});
 const at=()=>tidyOn()&&sg()[1]==1&&S.map==td()[1]?td()[0]:'';
 {const w0=wild;wild=function(M){const f=w0(M),k=at();if(!k||!f.length||f.some(u=>u.id==k)||Math.random()<.2)return f;const n=mk(k,f[0].lv);n.w=1;n.t=f[0].t;n.hp=mhp(n);f[0]=n;return f}}
 {const b0=battle;battle=async function(f,b,o){const k=o&&o.id?'':at(),n=k&&Array.isArray(f)?f.filter(u=>u.id==k).length:0,r=await b0.apply(this,arguments);if(n&&r=='win'&&at()==k){const c=sg()[2]+n;put2(c>=D.k?2:1,c);setTimeout(()=>{if(mode=='map')toast(c>=D.k?'옹이에게 돌아가자.':`${SP[k].n} ${c}/${D.k}`,2400)},900)}return r}}
 // 작은 밭: 재료 셋을 모아 오면 함께 돌본다. 땅의 부족 땅에서 이길 때마다 모자란 재료가 하나는 나온다
 const B2=ES40.bed,bd=()=>B2.list[no()%B2.list.length],bedOn=()=>on()&&did(B2.from)&&free(),mats=()=>Object.keys(bd()[1]).map(m=>[m,Math.min(bd()[1][m],matN(m)),bd()[1][m]]),full=()=>mats().every(q=>q[1]>=q[2]),mt=()=>mats().map(([m,a,b])=>`${MAT[m].n} ${a}/${b}`).join(', ');
 E.days.push({id:'bed',busy:()=>sg()[1]>0,t:'새움: '+B2.n,d:'하루 한 번 첫 씨앗 곁의 작은 밭을 돌본다.',on:bedOn,marks:()=>[[B2.who,!sg()[1]?'new':full()?'ready':'']].filter(q=>q[1]),plan:()=>{const s=sg()[1];return s&&!full()?{hunt:'ea_loam',mk:[],txt:`${bd()[0]} (${mt()})`}:{to:npc(B2.who),txt:s?'새움에게 돌아가기':'새움에게 가기'}},rw,
  meet:async n=>{if(n!=B2.who)return false;const s=sg()[1],q=bd();if(!s){if(await take([B2.hi,`${q[0]} (${mt()})`])){put2(1);snd('buy');if(!full())return true}else return true}if(!full()){await talk([`새움: 오늘은 ${q[0]}예요. (${mt()})`]);return false}for(const m in q[1])S.mat[m]=matN(m)-q[1][m];snd('heal');await done([q[2],B2.bye]);return true}});
 {const d0=dropRoll;dropRoll=function(f){const g=d0(f);if(bedOn()&&sg()[1]==1&&T.maps.includes(S.map)){const R=mats().filter(q=>q[1]<q[2]);if(R.length&&!R.some(q=>g[q[0]])){const k=R[0][0];g[k]=1;S.mat[k]=matN(k)+1}}return g}}}}
});
// 굴길: 뿌리터에서 다른 부족과 돌바람으로
T.sail=auto=>ST40.sail(T,auto,()=>{S.x=S.fx=S.x-1});
}
