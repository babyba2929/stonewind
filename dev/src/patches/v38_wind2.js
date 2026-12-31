/* ---------- 바람의 부족: 손님의 큰 이야기 (30~45레벨, 12-31) ----------
   불의 부족 이야기를 끝낸 저장(f3b 뒤)이 배로 바람재에 오면 w11 부터 이어진다. 바람에서 태어난 저장에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_wind2.js, 설명은 dev/docs/기획_바람부족.md
   손님일 때만 달라지는 것: 땅마다의 짐승과 레벨(WS40.maps), 벼랑과 굴의 문(ST40.did), 마을 사람의 인사, 멈춘 바람개비, 온이와 산들
   저장: S.fl.w2 몇째 이야기, w2s, w2p, w2x (불의 f2… 와 같은 뜻) */
if(TR39.a&&TR39.a.tool&&window.WS40&&ST40.f){
const T=TR39.a,{put,man}=T.tool,guest=()=>ST40.did('f','f3b'),did=id=>ST40.did('a',id),V=MAPS.ai_vil,K=L=>L.map(k=>'o_ai_'+k);
T.fig={oni:'fr_oni',garam:'fr_garam',garam_m:'fr_garam_m',maru:'fr_maru',maru_m:'fr_maru_m'}; // 불의 부족에서 온 사람은 그쪽 그림을 쓴다
/* ----- 짐승 ----- 손님에게는 그 땅의 짐승과 레벨이 다르다. 태어난 저장은 그대로 */
for(const k in WS40.maps){const M=MAPS[k],q=WS40.maps[k];if(!M||!M.enc||M.ks39&&M.tx2)continue;/* 새 땅은 손님만 간다 */const own=M.enc,t=q.t.filter(e=>SP[e[0]]).map(e=>[...e]),g={lv:q.lv,n:q.n0||[1,3],rows:own.rows,get t(){return t},set t(v){}};Object.defineProperty(M,'enc',{configurable:true,enumerable:true,get:()=>guest()?g:own,set(){}})}
{const M=MAPS.ai_hill;let v=M.xp38;Object.defineProperty(M,'xp38',{configurable:true,enumerable:true,get:()=>guest()?1:v,set(q){v=q}})} // 첫 사냥터의 덤 경험치도 태어난 저장만
for(const k in WS40.maps){const own=TOUGH[k],t={hp:WS40.tw[0],atk:WS40.tw[1],up:99,max:0};Object.defineProperty(TOUGH,k,{configurable:true,enumerable:true,get:()=>guest()?t:own,set(){}})} // 야생 짐승의 세기
/* ----- 문 ----- */
{const gate=(m,to,id,msg)=>{const e=MAPS[m].exits.find(e=>e.to==to),k0=e.lk,m0=e.msg;e.lk=()=>(!k0||k0())&&(!guest()||did(id));Object.defineProperty(e,'msg',{get:()=>guest()?msg:m0})};
 gate('ai_hill','ai_cliff','w21','벼랑으로 가는 다리 앞에 밧줄이 쳐져 있다.');gate('ai_cliff','ai_cave','w25','굴 앞이 조용하다. 아직 들어갈 일이 없다.');gate('ai_cave','ai_cave2','w31','굴 안쪽으로 가는 길에 줄이 겹겹이 쳐져 있다.');const o0=T.open;T.open=k=>o0(k)&&(!guest()||(k=='ai_cliff'?did('w21'):k=='ai_cave'?did('w25'):k=='ai_cave2'?did('w31'):1))}
/* ----- 깃털 언덕 끝의 긴 밧줄 울타리 ----- 화면에서 가로로 놓인다 */
{const M=MAPS.ai_hill;M.ks39=K(['ak_fence','ak_post']);for(let i=0;i<4;i++){const x=31.4+i*2.2,y=20-i*2.2;put(M,'ak_fence',x,y,150,{oy:10});for(let q=-1;q<=1;q+=.5){const a=Math.round(x+q),b=Math.round(y-q);if(M.m[b]&&(M.m[b][a]===0||M.m[b][a]===1))M.m[b][a]=22}}}
/* ----- 온이와 산들 ----- 풍경 곁에 서 있다. 이야기에서 다른 자리에 나와 있으면 마을에는 없다 */
const on=()=>guest()&&!!ST40.a,out=k=>ST40.a.out(k);
{const a=man(V,'fr_oni',21,17,async()=>{await talk(['온이: 바람은 없어도 하늘은 참 가깝다.'])}),b=man(V,'ai_sandeul',24,16,async()=>{await talk([did('w13')?'산들: 앉아 있는 것도 해 보니까 괜찮더라. 조금만!':'산들: 바람아, 바람아. 오늘도 안 부니?'])});a.hide=()=>!on()||out('fr_oni');b.hide=()=>!on()||!did('w11')||out('ai_sandeul')}
/* ----- 마을 사람의 인사 ----- 바람이 멎은 동안에는 풍경 소리 이야기를 하지 않는다 */
{const say={ai_elder:'높새: 먼 길을 왔으니 푹 쉬다 가거라. 바람은 아직 늦잠을 자는구나.',ai_keeper:'소슬: 바람은 멎었지만 쉬어 갈 자리는 있어요. 잠깐 앉았다 가세요.',ai_kid:'팔랑: 바람개비가 안 돌아. 후 불어도 안 돌아!'};for(const k in say){const n=T.N[k],f0=n.f;n.f=async function(){if(!on())return f0.apply(this,arguments);await talk([say[k]]);if(k=='ai_keeper'){healAll();snd('heal');await talk(['모두 기운을 되찾았다!']);save();hud()}}}}
{const h0=T.hot;T.hot=()=>on()&&!did('w38')?.3:h0()}
/* ----- 이야기 ----- */
const E=ST40.mk({k:'a',D:WS40,p:'w2',may:guest,svc:/무두|보따리/,keep:()=>['h_fr_oni','h_ai_sandeul','kongbat_f','dungji_a']});
// 배: 바람 나루에서 불씨골과 돌바람으로 (손님만)
T.sail=async auto=>{if(!guest())return false;if(auto){const P=E.leave&&E.leave();if(!P)return false;await flyTo(P.sail);return true}log('어디로 갈까?');const i=await choose(['불씨골로 간다','돌바람 마을로 간다','더 있다 간다']);if(i==0)await flyTo(TR39.f.id,'');else if(i==1)return false;else{S.x=S.fx=S.x-1}return true};
// 불의 부족 이야기가 끝나면 다음 할 일은 배를 타고 바람재로 가는 것
ST40.f.leave=()=>guest()&&E.Q()?{to:T.N.fr_oni,txt:'배를 타고 바람재로 가기',gt:'배를 타고 바람재로 가기',sail:T.id,mk:[]}:null;ST40.f.op.f3b=()=>setTimeout(()=>{if(mode=='map')toast('잿빛 들의 배가 바람재까지 간다',3200)},2600);
/* ----- 못 나는 새 포롱이 ----- 등을 돌리고 앉은 뒤(w13)로는 산들의 발치를 떠나지 않는다 */
{const p0=person;person=function(c,x,y,dir,t,p,...r){if(c===g&&!B&&p&&p.k=='ai_sandeul'&&did('w13')){if(!CUST0.dungji_a)extNeed('dungji_a');else mon(c,'dungji_a',x-25,y+5,.5,1,t)}return p0(c,x,y,dir,t,p,...r)}}
}
