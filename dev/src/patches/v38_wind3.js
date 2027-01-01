/* ---------- 바람의 부족: 태어난 사람의 큰 이야기 (8~30레벨, 2027-01-01) ----------
   바람의 원소로 시작해 고향의 첫 이야기(S.fl.f0 9)를 마친 저장에서 h11 부터 이어진다. 손님으로 온 저장(v38_wind2.js)에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_wind3.js, 새 땅은 v38_pass.js, 설명은 dev/docs/기획_바람고향.md
   이야기 하나는 ST40.ah 로 부른다(ST40.a 는 손님의 이야기). 저장: S.fl.h2 몇째 이야기, h2s, h2p, h2x, h2r, h2g (불의 f2… 와 같은 뜻) */
if(TR39.a&&TR39.a.tool&&window.WH40&&ST40.a){
const T=TR39.a,{put,man}=T.tool,V=MAPS.ai_vil,{dyn,K}=landKit(T,'h2'),did=id=>ST40.did('ah',id),on=()=>!!(S&&S.fl&&S.fl.tr=='a'&&(S.fl.f0|0)>=9&&ST40.ah),out=k=>ST40.ah.out(k),fx=()=>ST40.ah?ST40.ah.fx:{},qid=()=>{const q=on()&&ST40.ah.Q();return q?q.id:''},hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()};
/* ----- 두볼 ----- 도감과 야생에 나오지 않는 이야기 속의 큰 하늘다람쥐. 포획할 수 없다
   우스운 여덟 모습(0 날개막 펴기 1 딱딱 2 알밤 먹기 3 손 씻기 4 소식나무 내밀기 5 놀란 얼굴 6 둥지 고치기 7 웅크려 자기)은 ext/pets/dubol/play.webp 한 장. 쓸 때 받는다 */
Object.defineProperty(SP,'dubol',{enumerable:false,value:{...SP.dotoram_a,n:'두볼',z:1.25,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,'dubol',{enumerable:false,value:[]});
const DB={im:null,p:null},dub=(z,x,y,f,w,see)=>MAPS[z].npcs.push({x,y,n:'',ob:'db40',get f40(){return typeof f=='function'?f():f},w40:w,v34:'ai_db'+z+Math.round(x),hide:()=>!see(),f(){}});
T.ob=T.ob||{};T.ob.db40=(c,n,x,y)=>{if(!DB.p)DB.p=uiImg(EXTD+'pets/dubol/play.webp').then(im=>{DB.im=im;if(!im)DB.p=null});const im=DB.im;if(!im)return;const k=n.f40,w=n.w40;c.save();c.fillStyle='rgba(40,30,20,.24)';el(c,x,y+4,w*.32,w*.09);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,k%4*384,(k>>2)*384,384,384,x-w/2,y+8-w*.91,w,w);c.restore()};
{const F=fx,q=qid;dub('ai_crag',24.6,9.4,6,230,()=>!!F().tail);dub('ai_crag',30.4,10.6,()=>F().dubol?1:7,290,()=>q()=='h37');
 dub('ai_crag',36.2,16.4,()=>F().clack?1:F().eat?2:5,250,()=>!!F().calm);dub('ai_crag',36.8,18.6,()=>F().give?4:3,240,()=>!!F().wash);
 dub('ai_crag',38.8,16,7,220,()=>on()&&did('h38')&&!did('h3c')&&!F().wash&&!F().calm&&q()!='h38');dub('ai_vil',22.8,21.4,2,200,()=>!!F().dubol2);dub('ai_hill',28.4,14.4,()=>Math.floor(Date.now()/20000)%2?2:5,200,()=>on()&&did('h3c')&&Math.floor(Date.now()/60000)%2==0)}
/* ----- 마을의 물건 ----- 풍경 아래의 가죽 그릇(h15), 답을 실은 배(h3c) */
V.ks39=(V.ks39||[]).concat(K(['wl_bowl','wl_boat']));put(V,'wl_bowl',29.8,16.3,70,{oy:-64});hd(V,()=>qid()=='h15'&&!fx().bowl);put(V,'wl_boat',31.4,21.3,150,{oy:-34});hd(V,()=>!!fx().boat);
{const M=MAPS.ai_cave,p=ST40.spot('ai_cave',.35);M.ks39=(M.ks39||[]).concat(K(['wp_twigs']));if(p){put(M,'wp_twigs',p[0]+.8,p[1]+.6,110,{oy:10});hd(M,()=>qid()=='h26'&&!fx().twigs)}}
/* ----- 산들과 보늬 ----- 산들은 손님의 이야기와 같은 사람이라 서 있는 자리를 함께 쓴다. 다 끝나면(h3c) 함께 떠난다. 보늬는 그 뒤로 저녁마다 바람재에 와 있다 */
{const n=T.N.ai_sandeul,h0=n.hide,f0=n.f;n.hide=()=>on()?!did('h11')||did('h3c')||out('ai_sandeul'):h0();n.f=async function(){if(!on())return f0.apply(this,arguments);await talk([did('h2a')?'산들: 톡. 헤헤, 나도 해 봤어. 여기 있다고!':'산들: 다음 소식은 누구 거야? 얼른 가자!'])}
 const b=man(V,'ai_bonui',18,16,async()=>{await talk(WH40.later['사냥꾼 보늬'])});b.hide=()=>!on()||!did('h3c')}
// 포롱이: 산들의 발치를 떠나지 않는다
{const p0=person;person=function(c,x,y,dir,t,p,...r){if(c===g&&!B&&p&&p.k=='ai_sandeul'&&on()&&frAt()===T){if(!CUST0.dungji_a)extNeed('dungji_a');else mon(c,'dungji_a',x-25,y+5,.5,1,t)}return p0(c,x,y,dir,t,p,...r)}}
/* ----- 이야기 ----- */
const E=ST40.mk({k:'a',id:'ah',D:WH40,p:'h2',stay:'높새: 나루는 열어 두마. 하지만 이 땅의 일부터 살펴 주겠니?',svc:/무두|보따리|소슬/,keep:()=>['h_ai_sandeul','dungji_a']});
E.op.h21=()=>ST40.ride();E.op.h24=()=>ST40.enhGive();
// 다 끝난 뒤의 말. 하루에 한 번만 먼저 하고, 그다음에는 하던 말과 일을 한다
{let sd={};for(const k of['ai_elder','ai_keeper','ai_tailor','ai_kid','ai_trader']){const n=T.N[k],f0=n.f;n.f=async function(){if(on()&&did('h3c')&&sd[k]!=today()&&!E.days.some(d=>d.on()&&(d.marks().some(m=>m[0]==n.n)||d.busy()))){sd[k]=today();await talk(WH40.later[n.n]);if(/keeper|kid/.test(k))return}return f0.apply(this,arguments)}}}
/* ----- 하루 한 번 ----- 이야기 동안은 무두의 털갈이, 끝난 뒤(h3c)에는 소슬의 작은 풍경. 둘이 함께 나오지 않는다 */
{const D=ST40.dayKit(E);D.soothe(WH40.fur,{id:'fur',at:['ai_vil',18,28],on:()=>on()&&did('h13')&&!did('h3c'),d:'하루 한 번 털이 엉킨 짐승을 시원하게 해 준다.',txt:'무두 곁의 짐승 돌봐 주기'});D.bed(WH40.bed,{id:'bell',hunt:'ai_crag',on:()=>on()&&did('h3c'),d:'하루 한 번 작은 풍경을 손본다.'})}
}
