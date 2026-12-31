/* ---------- 땅의 부족: 손님의 큰 이야기 (45~60레벨, 2027-01-01) ----------
   바람의 부족 이야기를 끝낸 저장(w38 뒤)이 배로 뿌리터에 오면 e11 부터 이어진다. 땅에서 태어난 저장에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_earth2.js, 설명은 dev/docs/기획_땅부족.md
   손님일 때만 달라지는 것: 땅마다의 짐승과 레벨(ES40.maps), 골짜기와 굴의 문, 마을 사람의 인사, 온이와 산들과 도담, 씨앗 바구니와 발판
   저장: S.fl.e2 몇째 이야기, e2s, e2p, e2x, e2r (불의 f2… 와 같은 뜻) */
if(TR39.e&&TR39.e.tool&&window.ES40&&ST40.a){
const T=TR39.e,{put,man}=T.tool,guest=()=>ST40.did('a','w38'),did=id=>ST40.did('e',id),V=MAPS.ea_vil,{dyn,K,clear}=landKit(T,'e2'),C=20,vp=(h,v)=>[C+(v+h)/2,C+(v-h)/2];
T.fig={oni:'fr_oni',sandeul:'ai_sandeul',byeori:'ai_byeori',garam:'fr_garam',maru:'fr_maru',maru_m:'fr_maru_m'}; // 다른 부족에서 온 사람은 그쪽 그림을 쓴다
/* ----- 짐승 ----- 손님에게는 그 땅의 짐승과 레벨이 다르다. 태어난 저장은 그대로 */
for(const k in ES40.maps){const M=MAPS[k],q=ES40.maps[k];if(!M||!M.enc||M.tx2)continue;/* 새 땅은 손님만 간다 */const own=M.enc,t=q.t.filter(e=>SP[e[0]]).map(e=>[...e]),g={lv:q.lv,n:q.n0||[1,3],rows:own.rows,get t(){return t},set t(v){}};Object.defineProperty(M,'enc',{configurable:true,enumerable:true,get:()=>guest()?g:own,set(){}})}
{const M=MAPS.ea_hill;let v=M.xp38;Object.defineProperty(M,'xp38',{configurable:true,enumerable:true,get:()=>guest()?1:v,set(q){v=q}})} // 첫 사냥터의 덤 경험치도 태어난 저장만
for(const k in ES40.maps){const own=TOUGH[k],t={hp:ES40.tw[0],atk:ES40.tw[1],up:99,max:0};Object.defineProperty(TOUGH,k,{configurable:true,enumerable:true,get:()=>guest()?t:own,set(){}})} // 야생 짐승의 세기
/* ----- 문 ----- */
{const gate=(m,to,id,msg)=>{const e=MAPS[m].exits.find(e=>e.to==to),k0=e.lk,m0=e.msg;e.lk=()=>(!k0||k0())&&(!guest()||did(id));Object.defineProperty(e,'msg',{get:()=>guest()?msg:m0})};
 gate('ea_hill','ea_vale','e15','골짜기로 건너가는 뿌리 다리 앞이다. 아직 갈 일이 없다.');gate('ea_vale','ea_cave','e24','굴 앞이 조용하다. 아직 들어갈 일이 없다.');gate('ea_cave','ea_cave2','e26','굴 안쪽에서 흙이 우르르 쏟아진다. 아직 들어갈 수 없다.');const o0=T.open;T.open=k=>o0(k)&&(!guest()||(k=='ea_vale'?did('e15'):k=='ea_cave'?did('e24'):k=='ea_cave2'?did('e26'):1))}
const on=()=>guest()&&!!ST40.e,out=k=>ST40.e.out(k),fx=()=>ST40.e?ST40.e.fx:{};
/* ----- 뿌리터의 물건 ----- 씨앗 곳간은 누구에게나 보인다. 나머지는 손님에게만 */
{const P=(k,h,v,w,o,f)=>{const[x,y]=vp(h,v);put(V,k,x,y,w,o);if(f)V.fr[V.fr.length-1].hd=()=>!f()};V.ks39=K(['es_store','es_basket','es_planks','es_mark']);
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
// 갈라진 흙과 마지막 웅덩이(e22), 굴 안쪽의 마른 뿌리 더미(e27)
{const H=MAPS.ea_hill,D=MAPS.ea_cave2,s2=()=>on()&&did('e18');H.ks39.push(...K(['el_dry','el_pool']));put(H,'el_dry',13.4,13.4,150,{dd:-1.6,oy:14});H.fr[H.fr.length-1].hd=()=>!s2()||did('e38');put(H,'el_pool',23.2,16.2,150,{oy:18});H.fr[H.fr.length-1].hd=()=>!s2();
 clear(MAPS.ea_cave,20,5,2.6);clear(MAPS.ea_vale,33,9,3);clear(MAPS.ea_vale,17,12,2.4);clear(MAPS.ea_vale,27,12,2.4);clear(D,15,5,3);clear(D,22,10,2.4);D.ks39=K(['el_roots']);for(const[x,y,w]of[[23.4,9.4,140],[22.2,8.2,120],[24.4,10.8,120]]){put(D,'el_roots',x,y,w,{oy:14});D.fr[D.fr.length-1].hd=()=>!on()||did('e27')||!!fx().roots}}
/* ----- 온이와 산들, 도담 ----- 이야기에서 다른 자리에 나와 있으면 마을에는 없다. 다 끝나면(e38) 함께 떠난다 */
{const a=man(V,'fr_oni',26,30,async()=>{await talk(['온이: 저게 전부 나무 한 그루라니, 봐도 봐도 안 믿겨.'])}),b=man(V,'ai_sandeul',29,25,async()=>{await talk(['산들: 꼭대기까지 올라가 보고 싶다!'])}),c=man(V,'ea_dodam',25,20,async()=>{await talk([did('e18')?'도담: …오늘은 콩굴이가 더 많이 팠어.':'도담: …응. 발밑 조심해.'])});
 a.hide=()=>!on()||did('e38')||out('fr_oni');b.hide=()=>!on()||did('e38')||out('ai_sandeul');c.hide=()=>!on()||did('e38')||out('ea_dodam')}
// 콩굴이: 도담 곁에 붙어 다니는 작은 땅꼬마
{const p0=person;person=function(c,x,y,dir,t,p,...r){if(c===g&&!B&&p&&p.k=='ea_dodam'){if(!CUST0.ttangkko_e)extNeed('ttangkko_e');else mon(c,'ttangkko_e',x-24,y+6,.5,1,t)}return p0(c,x,y,dir,t,p,...r)}}
/* ----- 마을 사람의 인사 ----- */
{const heal=async()=>{healAll();snd('heal');await talk(['나무 그늘에서 쉬고 모두 기운을 되찾았다!']);save();hud()},say={ea_elder:'아름: 먼 길을 왔으니 큰 나무 그늘에서 푹 쉬다 가거라.',ea_keeper:'새움: 씨앗에서 눈을 뗄 수가 없네요. 그늘에서 쉬었다 가세요.',ea_kid:'토리: 쉿! 땅에 귀를 대 봐. 뭐가 쿵쿵거려.'};
 for(const k in say){const n=T.N[k],f0=n.f;n.f=async function(){if(!on())return f0.apply(this,arguments);await talk(did('e38')&&ES40.later[n.n]||[say[k]]);if(k=='ea_keeper')await heal()}}
 let sd={};for(const k of['ea_smithw','ea_trader']){const n=T.N[k],f0=n.f;n.f=async function(){if(on()&&did('e38')&&sd[k]!=today()){sd[k]=today();await talk(ES40.later[n.n])}return f0.apply(this,arguments)}}}
/* ----- 이야기 ----- */
const E=ST40.mk({k:'e',D:ES40,p:'e2',may:guest,svc:/옹이|광주리/,keep:()=>['h_fr_oni','h_ai_sandeul','h_ea_dodam','kongbat_f','dungji_a','ttangkko_e']});
// 굴길: 뿌리터에서 바람재, 불씨골, 돌바람으로 (손님만)
T.sail=async auto=>{if(!guest())return false;if(auto){const P=E.leave&&E.leave();if(!P)return false;await flyTo(P.sail);return true}log('어디로 갈까?');const i=await choose(['바람재로 간다','불씨골로 간다','돌바람 마을로 간다','더 있다 간다']);if(i==0)await flyTo(TR39.a.id,'');else if(i==1)await flyTo(TR39.f.id,'');else if(i==2)return false;else{S.x=S.fx=S.x-1}return true};
// 바람의 부족 이야기가 끝나면 다음 할 일은 배를 타고 뿌리터로 가는 것
ST40.a.leave=()=>guest()&&E.Q()?{to:T.N.fr_oni,txt:'배를 타고 뿌리터로 가기',gt:'배를 타고 뿌리터로 가기',sail:T.id,mk:[]}:null;
}
