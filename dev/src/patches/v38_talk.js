/* ---------- 채팅에서 알아듣고 대답하기 (12-30) ----------
   사용자: 「파티사냥 구한다」 해도 반응이 별로 없다. AI처럼 생각하면서 답하면 좋겠다. 통신도 이용료도 없이, 말뜻을 가려 듣고(의도, 땅·펫·보스·장비·사람 이름) 지금 게임 상태를 실제로 따져서 답한다
   - 파티 구하기: 레벨과 자리와 땅의 원소에 맞는 사람 두셋이 저마다 말하고, 어디로 갈지 묻고, 오라고 하면 모두 들어온다. 채팅 창을 닫으면 「모두 초대」 카드가 뜬다
   - 이어지는 말을 안다: 「네」「거기 가자」「왜?」「달리는곰님만」. 마지막 이야기는 TK 에 둔다 (저장하지 않는다)
   - 말은 data/v38_talk.js. CRW.brain(글) 이 1 을 돌려주면 답한 것이고, 0 이면 예전 방식(crReply)으로 답한다. 진짜 사람인지 물으면 게임이 움직이는 사냥꾼이라고 솔직히 말한다 */
if(CRD&&V38.talk&&typeof recZ=='function'){
const TD=V38.talk,TK={off:[],ask:'',till:0,z:null,t:null,why:'',who:null,n:{},lz:[]},nw=()=>Date.now(),nr=t=>(t||'').toLowerCase().replace(/[\s~!?.…,^*'"‘’“”「」·]+/g,'').replace(/(그린|브라운|레드|골드)레오/g,'$1팬서').replace(/실버피그/g,'그린피그')/* 옛 이름으로 물어도 알아듣게 (0-114) */;
CRD.quick=TD.quick;
// 같은 말을 이어서 쓰지 않는다
const PK=(k,L)=>{let i=Math.floor(Math.random()*L.length);if(L.length>1&&TK.n[k]===i)i=(i+1)%L.length;TK.n[k]=i;return L[i]},
 F=(t,o={})=>{const q={me:CRW.me(),l:S.hero.lv,...o};return t.replace(/\{([a-z]\w*)(?::([^/}]*)\/([^}]*))?\}/g,(s,k,a,b)=>q[k]==null?s:q[k]+(a!=null?j(''+q[k],a,b):''))},
 lvO=i=>CRW.lvOf(i),petN=i=>SP[CRW.petOf(i)].n,elI9=id=>{const e=eaOf(id);return e?e.indexOf(Math.max(...e)):-1},elN=id=>ELK[elI9(id)]||'',beat=e=>ELK[(ELK.indexOf(e)+3)%4]; // beat(물)=땅: 물을 이기는 원소
const P0=()=>CRW.ps().map(p=>p[0]),room9=()=>CRD.party-CRW.ps().length;
// 말하기: 글 길이만큼 쓰는 시간을 두고, 채팅 창에는 「쓰는 중」이 보인다
let free9=0;const say9=(i,t,o={},gap=0)=>{const T0=performance.now(),d=Math.min(2300,420+t.length*34+Math.random()*420),at=Math.max(T0+300,free9+gap)+d;free9=at;CRW.later(Math.max(30,at-T0-d),()=>CRW.ty&&CRW.ty(i));CRW.later(at-T0,()=>{CRW.ty&&CRW.ty(null);CRW.say(i,t,o)});TK.who=i;return at-T0};
const tone=(i,t)=>/[ㅎㅋ?]$/.test(t)?t:i%4==1&&Math.random()<.5?t.replace(/[.!~]$/,'')+' ㅎㅎ':i%4==2?t.replace(/요\.?$/,'요~'):t;
const tell=(i,k,L,o,x,gap)=>say9(i,tone(i,F(PK(k,L),o)),{k:CRW.inP(i)?'pt':'',...(x||{})},gap);
// ----- 이름 알아듣기 -----
const zOpen=z=>{const M=MAPS[z];return!!M&&(M.fr39?FR39.open(z)&&frAt(z).vm!=z:aqOpen(z))},zL=()=>Object.keys(MAPS).filter(z=>MAPS[z].enc&&MAPS[z].enc.lv&&!MAPS[z].hg&&!MAPS[z].base38&&MAPS[z].n);
function zoneIn(t){const L=zL().map(z=>[nr(MAPS[z].n),z]).concat(Object.entries(TD.zal).filter(e=>MAPS[e[1]])).sort((a,b)=>b[0].length-a[0].length);for(const[n,z]of L)if(n.length>1&&t.includes(n))return z;return null}
const namesIn=(t,o,f)=>Object.keys(o).filter(k=>f(k)).map(k=>[nr(f(k)),k]).filter(e=>e[0].length>1&&t.includes(e[0])).sort((a,b)=>b[0].length-a[0].length).filter((e,i,A)=>!A.slice(0,i).some(q=>q[0].includes(e[0]))).map(e=>e[1]),
 whoIn=t=>CRD.list.map((h,i)=>[nr(h.n),i]).filter(e=>t.includes(e[0])).map(e=>e[1]);
// ----- 따져 보기 -----
const rec9=()=>{if(frAt()&&FR39.on()){const T=frAt();return S.hero.lv>=4&&FR39.open(T.z2)?T.z2:T.z1}const L=S.hero.lv,c=contOf(contY()),A=zL().filter(z=>MAPS[z].land&&zOpen(z)&&contOf(mapY(z))==c&&MAPS[z].enc.lv[1]<=L+2&&MAPS[z].enc.lv[1]>=L-4).sort((a,b)=>MAPS[b].enc.lv[1]-MAPS[a].enc.lv[1]);return A[0]||recZ(L)},zi=z=>({z:MAPS[z].n,a:MAPS[z].enc.lv[0],b:MAPS[z].enc.lv[1]}),
 topM=z=>[...MAPS[z].enc.t].filter(e=>SP[e[0]]&&e[1]>0).sort((a,b)=>b[1]-a[1]),zEl=z=>{const c=[0,0,0,0];for(const[id,w]of topM(z)){const i=elI9(id);if(i>=0)c[i]+=w}const s=c.reduce((a,b)=>a+b,0),i=c.indexOf(Math.max(...c));return s&&c[i]/s>.36?ELK[i]:''},
 alt9=z=>{const L=zL().filter(q=>q!=z&&!TK.lz.includes(q)&&zOpen(q)&&MAPS[q].fr39==MAPS[S.map].fr39&&MAPS[q].enc.lv[0]<=S.hero.lv+1&&MAPS[q].enc.lv[1]>=S.hero.lv-4);return L.sort((a,b)=>Math.abs(MAPS[a].enc.lv[1]-S.hero.lv)-Math.abs(MAPS[b].enc.lv[1]-S.hero.lv))[0]||null};
const bestG=t=>(V34.craft||[]).filter(r=>r.out[0]==t&&GT[t][r.out[1]]&&!gOwn(t,r.out[1])&&(typeof GXO!='function'||GXO(t))&&(GT[t][r.out[1]].lv||1)<=S.hero.lv+1&&GT[t][r.out[1]].v>((GT[t][S.hero[t]]||{}).v||0)).sort((a,b)=>GT[t][b.out[1]].v-GT[t][a.out[1]].v)[0];
// 나에게 하는 조언: 급한 것부터 [글, 까닭]
function advise(){const h=S.hero,A=TD.adv,O=[],s=st(h),p=batPet()||S.pets[0],pu=(k,o,w)=>O.push([F(PK('a'+k,A[k]),o),w,k]);
 if(!S.pets.length)pu('nopet',{},'혼자 싸우면 맞는 횟수가 두 배라서요');if(h.hp<s.mhp*.4)pu('hp',{},'체력이 절반도 안 남았어요');if(h.pts>0)pu('pts',{n:h.pts},'점수 1점이면 공격력이나 방어력이 1씩 올라요');
 for(const t of['wep','arm']){const r=bestG(t);if(r){const k=r.out[1],v=GT[t][k].v-((GT[t][h[t]]||{}).v||0);if(v>=Math.max(3,h.lv*.12))pu(t,{o:GT[t][h[t]].n,w:GT[t][k].n,n:v},`레벨에 비해 ${t=='wep'?'무기':'방어구'}가 약하면 전투가 길어져요`)}}
 if(p&&p.lv<h.lv-4)pu('petlv',{p:nm(p),n:h.lv-p.lv},'펫이 약하면 다굴 피해도 같이 줄어요');
 if(typeof GXO=='function'&&GXO('hat'))for(const t of['hat','shoe'])if(!h[t])pu(t,{},'빈칸은 채우기만 해도 이득이에요');if(!h.acc&&S.accs.length)pu('acc',{},'가방에 있는데 안 끼고 계셔서요');
 if(p&&p.hp>0){const d=Math.abs(bdS(h)-bdS(p));if(d>Math.max(6,bdS(h)*.35))pu('gang',{p:nm(p),n:d},'순발력이 비슷할수록 같이 때려요')}
 return O}
const petEv=id=>{const s=SP[id],V=[['공격력',s.atk*1],['방어력',s.def*1.25],['순발력',s.spd*1.35],['체력',s.hp*.36]].sort((a,b)=>b[1]-a[1]);return{p:s.n,r:RARN[rar(id)],e:elN(id),s:V[0][0]+j(V[0][0],'이','가')}};
// ----- 데려다주기: 채팅의 단추를 누르면 창을 닫고 함께 간다 -----
let GZ=null;{const j0=aqJobs;aqJobs=function(){const o=j0();if(AQ.on&&AQ.job=='tk39'&&GZ)o.push({k:'tk39',t:'함께 가기',plan:()=>S.map==GZ?{stop:`${MAPS[GZ].n}에 도착했다.`}:{zone:GZ,txt:`${MAPS[GZ].n}에 가기`,stop:''}});return o}}
const boat9=()=>{const T=frAt();return!!T&&T.maps.some(m=>MAPS[m].exits.some(e=>!MAPS[e.to].fr39&&(!e.lk||e.lk())))},goX=z=>S.map==z||!zOpen(z)||MAPS[z].fr39!=MAPS[S.map].fr39&&(MAPS[z].fr39||!boat9())?{}:{x:[`${MAPS[z].n} 가기`,()=>{GZ=z;setTimeout(()=>aqStart('tk39'),80)}]};
{const s0=aqStop;aqStop=function(w){const at=AQ.on&&AQ.job=='tk39'&&GZ&&S.map==GZ,r=s0.apply(this,arguments);if(at&&P0().length)CRW.later(700,()=>{const i=pick(P0());if(i!=null)CRW.say(i,pick(['도착! 시작할까요?','다 왔다. 사냥해요!','여기네요 ㅎㅎ 가시죠']),{k:'pt'})});return r}}
// ----- 파티 구하기 -----
function cand(n,z){const el=z&&zEl(z),c=el?beat(el):'';return[...CRD.list.keys()].filter(i=>!CRW.inP(i)&&!(CRW.inG&&CRW.inG(i))&&Math.abs(lvO(i)-S.hero.lv)<=8).map(i=>{const a=CRW.at(i);return[(a?-2.5:0)+(CRW.fr&&CRW.fr(i)?-4:0)+Math.abs(lvO(i)-S.hero.lv)*.55+(c&&elN(CRW.petOf(i))==c?-1.6:0)+Math.random()*3.4,i]}).sort((a,b)=>a[0]-b[0]).slice(0,n).map(q=>q[1])}
function seek(t,z){const K=TD.seek,P=P0(),r=room9();if(r<1){tell(pick(P),'full',K.full,{});return 1}const m=/(하나|둘|셋|넷|한|두|세|네|[1-4])(명|분|사람|자리)/.exec(t),w=m?{하나:1,한:1,둘:2,두:2,셋:3,세:3,넷:4,네:4}[m[1]]||+m[1]:0,L=cand(Math.min(r,w||Math.min(r,ri(2,3))),z);if(!L.length){say9(CRW.free(),F(PK('none',K.none)));return 1}
 const zz=z||rec9(),el=zEl(zz),c=el?beat(el):'',op=K.open.slice().sort(()=>Math.random()-.5);L.forEach((i,k)=>{const id=CRW.petOf(i),o={l:lvO(i),p:SP[id].n,p2:'',z:MAPS[zz].n,e:el,c},R=ggRole(i),rl=R&&Object.keys(K.role).find(q=>R.n.includes(q));let b=F(PK('lv',K.lv),o);if(c&&elN(id)==c&&k)b=F(PK('hit',K.hit),o);else if(k==L.length-1&&k&&rl)b=F(PK('role',K.role[rl]),o);say9(i,`${op[k%op.length]} ${tone(i,b)}`,{b:1},k?120:0)});
 const q=zi(zz),low=z&&MAPS[z].enc.lv[0]>S.hero.lv+3;say9(L[0],low?F(PK('low',K.low),{...q,r:MAPS[rec9()].n}):S.map==zz?F(PK('here',K.here)):z?F(PK('ask2',K.ask2),q):F(PK('ask',K.ask),q),{},300);
 Object.assign(TK,{off:L,ask:'come',till:nw()+150000,z:low?rec9():zz,nud:0});const at=nw();TK.at=at;CRW.later(34000,()=>{if(TK.ask=='come'&&TK.at==at&&TK.off.some(i=>!CRW.inP(i))&&room9()>0)say9(TK.off.find(i=>!CRW.inP(i)),F(PK('wait',K.wait)),{b:1})});return 1}
function comeAll(L,z){const K=TD.seek,A=L.filter(i=>!CRW.inP(i)).slice(0,room9());if(!A.length)return 0;const g=K.come.slice().sort(()=>Math.random()-.5);A.forEach((i,k)=>CRW.later(500+k*750,()=>{CRW.join(i,{quiet:1});if(!k)snd('level')}));free9=performance.now()+500+A.length*750;A.forEach((i,k)=>say9(i,g[k%g.length],{k:'pt'},k?60:0));if(z)say9(A[0],F(PK(S.map==z?'gohere':'cgo',S.map==z?K.gohere:K.go),zi(z)),{k:'pt',...goX(z)},350);Object.assign(TK,{ask:'',off:[],t:z?{z}:TK.t,z});return 1}
// 채팅 창을 닫았는데 오겠다는 사람이 남아 있으면 지도에서 한 번에 부를 수 있게 카드를 띄운다
CRW.closed=()=>{const L=TK.ask=='come'&&nw()<TK.till?TK.off.filter(i=>!CRW.inP(i)).slice(0,room9()):[];if(!L.length||!CRW.life||TK.card==TK.at)return;TK.card=TK.at;CRW.later(500,()=>{if(mode!='map'||B||CRW.life.c)return;const L2=L.filter(i=>!CRW.inP(i));if(!L2.length)return;CRW.life.card({i:L2[0],far:1},{t:L2.length>1?`저 포함해서 ${L2.length}명 갈 수 있어요!`:'저 갈 수 있어요! 불러 주세요',ms:16000,b:[[L2.length>1?`모두 초대 (${L2.length}명)`:'초대',()=>comeAll(L2,TK.z)],['괜찮아요',()=>{TK.ask='';TK.off=[]}]]})})};
// ----- 알아듣기 -----
const YES=/^(네|넵|넹|넴|예|옙|응|웅|ㅇㅇ|ㅇㅋ|오케|ok|콜|좋아|좋죠|좋습|그래|그럼|당근|환영|고고|ㄱㄱ|고$|가자|가요|가시죠|갑시다|출발)|오세요|와요|와주|와줘|오라|들어와|들어오|초대할|다와|모두와|부탁/,NO=/^(아니|아뇨|아냐|노|ㄴㄴ|괜찮|됐|싫|안돼|안해)|다음에|나중에|취소/,
 SEEK=/(파티|팟|파사|ㅍㅌ).*(구|모집|모아|하실|할사람|할분|하자|할래|합시다|해요|해여|고고|ㄱㄱ|ㄱ$|갈사람|가실|갈분|사냥|들어오실|와요|오세요|필요|원해|받아|받습|없나|있나|같이)|^(파티|팟)(요|여|용|해|함)?$|(파티|팟)(요|여|용)$|(같이|함께).*(사냥|갈사람|가실|갈분|할사람|하실분|하실래|잡으실|잡을|갈래|할래|놀)|사냥.*(같이|함께|갈사람|갈분|가실|하실|할사람|할분|구해|구함|구한)|파구|쩔/,
 HOWQ=/어떻게|방법|뭐야|뭐예요|뭐에요|뭔가요|뭐임|무엇|알려|가르쳐|하는법|왜|언제|몇|어디|어때|뭐가|되나|돼요|인가|나요|까요|할까/;
function brain(txt){const raw=txt.trim(),t=nr(raw),isQ=/\?|？/.test(raw)||HOWQ.test(t),P=P0(),W=whoIn(t),n0=nw(),ans=()=>W[0]!=null?W[0]:P.length&&Math.random()<.78?pick(P):CRW.free(i=>Math.abs(lvO(i)-S.hero.lv)<=14),z=zoneIn(t);free9=Math.max(performance.now(),Math.min(free9,performance.now()+2200));if(!t)return 0;
 const pend=TK.ask&&n0<TK.till?TK.ask:'',S0=()=>{TK.why='';TK.t=null};
 // 1) 하던 이야기에 이어지는 말
 if(pend=='come'){const mine=W.filter(i=>TK.off.includes(i));if(mine.length)return comeAll(mine,z||TK.z);if(NO.test(t)&&!z){tell(TK.off[0],'no',TD.seek.no);TK.ask='';TK.off=[];return 1}if(/잠깐|잠시|기다|좀이따/.test(t)){tell(TK.off[0],'later',TD.seek.later);TK.till=n0+240000;return 1}
  if(z&&zOpen(z)){return comeAll(TK.off,z)}if(YES.test(t)||/아무데|아무곳|추천|몰라|모르|거기|그래요|여기/.test(t)&&t.length<14)return comeAll(TK.off,/여기/.test(t)&&MAPS[S.map].enc?S.map:TK.z)}
 // 2) 파티
 if(/(파티|팟)(를|을|은)?(해산|끝|종료|깨|그만|쫑)/.test(t)&&P.length){P.forEach((i,k)=>CRW.later(900+k*650,()=>CRW.leave(i,1)));S0();return 1}
 if(SEEK.test(t)&&!/어떻게|방법|몇명|뭐야|뭐예요/.test(t)){S0();return seek(t,z)}
 // 3) 게임이 움직이는 인물인지: 솔직히
 if(/(^|[^a-z])ai([^a-z]|$)|에이아이|인공지능|봇이|봇인|로봇|npc|컴퓨터|사람이야|사람이에요|사람인가|사람임|진짜사람|사람맞/i.test(t)){tell(ans(),'bot',TD.bot);return 1}
 // 4) 까닭
 if(/^(왜|왜요|이유|어째서|왜그래요|그건왜|왜죠)/.test(t)&&t.length<8){const i=TK.who!=null?TK.who:ans();if(TK.why)say9(i,TK.why);else tell(i,'whyno',TD.whyno);return 1}
 // 5) 보스
 {const b=namesIn(t,BOSS,k=>BOSS[k].n)[0]||(/보스|우두머리/.test(t)&&isQ?recB(S.hero.lv):null);if(b&&BOSS[b].rec){const B0=BOSS[b],i=ans(),el=B0.sp&&SP[B0.sp]?elN(B0.sp):'',lv=b=='lord'&&!S.boss?12:+(/\d+/.exec(B0.rec)||[0])[0];S0();tell(i,'boss',TD.boss,{b:B0.n,r:b=='lord'&&!S.boss?'Lv12쯤':B0.rec,w:B0.where.replace(/\s*\([^)]*\)/g,'')});tell(i,'bv',S.hero.lv<lv?TD.bno:TD.bok,{},{},60);if(el){TK.why=F(TD.bel[0],{e:el,c:beat(el)});if(Math.random()<.6)tell(P.find(q=>q!=i)??i,'bel',TD.bel,{e:el,c:beat(el)},{},120)}return 1}}
 // 6) 내 상태 묻기
 if(/(내|나|제|저).{0,6}(어때|어떰|어떤|약해|약한|괜찮|센가|쎈가|부족|문제|상태)|뭐가부족|(뭐|뭘|무엇)부터|뭐해야|세지려|쎄지려|강해지|(장비|무기|방어구).{0,5}(어때|어떰|뭐가좋|뭐좋|바꿀|바꾸|추천)|왜.{0,5}(지|져|죽|약)/.test(t)&&!z&&!/다음|이제|퀘스트/.test(t)){const i=ans(),gq=/장비|무기|방어구|투구|신발|장신구/.test(t),pq=/펫/.test(t),O=advise().filter(o=>gq?['wep','arm','hat','shoe','acc'].includes(o[2]):pq?['nopet','petlv','gang'].includes(o[2]):1);S0();const L=O.length?O.slice(0,2):[[F(PK('aok',TD.adv.ok)),'무기, 방어구, 펫, 점수까지 다 봤는데 빠진 게 없어요']];L.forEach(([q],k)=>say9(i,(k?'그리고 ':'')+q,{k:CRW.inP(i)?'pt':''},k?120:0));TK.why=L[0][1];return 1}
 // 7) 다음 할 일
 if(/퀘스트|줄거리|이야기.*(다음|진행)|(다음|이제).{0,3}(뭐|뭘|할일)|뭐하지|할거없|할게없|뭐할까|뭐해야돼/.test(t)&&!/공짜/.test(t)){const g=(goal()||'').replace(/^\[[^\]]*\]\s*/,'').replace(/[.。]$/,'').replace(/^「([^」]+)」\s*/,'$1: '),i=ans();S0();if(g){tell(i,'quest',TD.quest,{g});return 1}}
 // 8) 펫: 둘 견주기, 어디서, 어떤지, 탈 수 있는지
 {const L=namesIn(t,SP,k=>SP[k].n).filter(k=>k!='h38');if(L.length>1&&/보다|중에|랑|vs|아니면|중|이랑|누가|뭐가|어느/.test(t)){const[a,b]=L,w=(k=>rar(k)*9+spPow(SP[k]))(a)>=(k=>rar(k)*9+spPow(SP[k]))(b)?a:b,o=w==a?b:a,i=ans();S0();const why=rar(w)>rar(o)?`${RARN[rar(w)]} 펫이라 ${SP[o].n}보다 능력치가 잘 올라요`:`둘 다 ${RARN[rar(w)]} 펫인데 처음 능력치가 조금 더 좋아요`;tell(i,'pvs',TD.pvs,{p:SP[w].n,why});TK.why=`원소도 봐야 해요. ${SP[w].n}${j(SP[w].n,'은','는')} ${elN(w)}, ${SP[o].n}${j(SP[o].n,'은','는')} ${elN(o)}의 원소예요`;TK.t={p:w};return 1}
  const id=L[0]||(/^(걔|그거|그펫|그건)/.test(t)&&TK.t&&TK.t.p);if(id){const i=ans(),wh=/어디|나와|나오|잡아|잡으|구해|구하|위치|서식/.test(t);S0();TK.t={p:id};if(/타|탑승|라이딩/.test(t)&&typeof licOf=='function'&&licOf(id)){tell(i,'pride',TD.pride,{p:SP[id].n,t:licNm(licOf(id))});return 1}if(wh){say9(i,CRW.fact(raw)||`${SP[id].n}${j(SP[id].n,'은','는')} 도감에서 보면 나와요`);return 1}tell(i,'pet',TD.pet,petEv(id));if(isQ||Math.random()<.6)say9(P.find(q=>q!=i)??CRW.free(q=>q!=i),CRW.fact(SP[id].n)||PK('echo',TD.echo),{},200);return 1}}
 // 9) 장비 만드는 법
 for(const T of['wep','hat','arm','shoe','acc']){const k=namesIn(t,GT[T],k=>k=='none'?'':GT[T][k].n)[0];if(!k)continue;const r=(V34.craft||[]).find(r=>r.out[0]==T&&r.out[1]==k),i=ans();if(!r)break;const N=Object.entries(r.need),ms=N.filter(([m,n])=>matN(m)<n).map(([m,n])=>`${MAT[m].n} ${n-matN(m)}개`);S0();tell(i,'make',TD.make,{g:GT[T][k].n,m:N.map(([m,n])=>`${MAT[m].n} ${n}`).join(', '),x:gOwn(T,k)?'이미 가지고 계시네요!':ms.length?`${ms.join(', ')} 더 모으면 돼요`:'재료 다 있으신데요? 지금 만드세요!'});return 1}
 // 10) 땅: 가자, 어때, 추천
 if(z){const i=ans(),q=zi(z),o=zOpen(z);S0();TK.t={z};TK.z=z;const lv=S.hero.lv;if(!o){tell(i,'zl',TD.zlock,q);return 1}if(/가자|가요|갈래|갈까|가시|갑시다|고고|ㄱㄱ|출발|이동|가보/.test(t)&&P.length){tell(i,'go',S.map==z?TD.gohere:TD.go,q,goX(z));if(lv<q.a-3)tell(P.find(k=>k!=i)??i,'zlow',TD.zlow,{},{},100);return 1}
  tell(i,'zone',TD.zone,{...q,m:topM(z).slice(0,2).map(e=>SP[e[0]].n).join(', ')});tell(P.find(k=>k!=i)??i,'zv',lv<q.a-2?TD.zlow:lv>q.b+4?TD.zhi:TD.zok,{},goX(z),80);const el=zEl(z);if(el)TK.why=F(TD.wtip.no[0],{e:el,c:beat(el)});return 1}
 if(/어디.{0,6}(갈|가|사냥|좋|렙|레벨|잡|돌)|사냥터|사냥.{0,4}(어디|추천)|추천.{0,5}(사냥|장소|지역|땅|곳)|(심심|갈데|갈곳)|어디로/.test(t)&&!/언제/.test(t)){const i=ans(),again=TK.lw&&n0-TK.lw<90000,r=again&&alt9(TK.lz[TK.lz.length-1])||rec9();if(!again)TK.lz=[];TK.lw=n0;TK.lz.push(r);S0();TK.t={z:r};TK.z=r;const q=zi(r),el=zEl(r),c=el?beat(el):'',mp=c&&S.pets.find(p=>elN(p.id)==c);tell(i,again?'wh2':'wh',again?TD.where2:TD.where,{...q,m:SP[topM(r)[0][0]].n},goX(r));
  if(el){const w=F(PK('tip',mp?TD.wtip.have:TD.wtip.no),{e:el,c,p:mp&&nm(mp)});TK.why='권장 레벨이 맞아야 경험치를 다 받고, 짐승도 너무 세지 않아서요';if(!again)say9(P.find(k=>k!=i)??CRW.free(k=>k!=i),w,{},160)}else TK.why=`권장 레벨이 딱 맞아서 경험치를 온전히 받아요`;return 1}
 if(/^(가자|가요|갑시다|가시죠|출발|고고|ㄱㄱ|고$|이동|거기가|거기로|데려다)/.test(t)&&t.length<12&&(P.length||TK.z)){const r=TK.z&&zOpen(TK.z)?TK.z:rec9();tell(ans(),'go',S.map==r?TD.gohere:TD.go,zi(r),goX(r));return 1}
 // 11) 하는 법 (물을 때, 또는 낱말만 던졌을 때)
 for(const[r,a]of TD.how)if(new RegExp(r).test(t)&&(isQ||t.length<=6||/법$/.test(t))){const i=ans();S0();say9(i,tone(i,a));if(Math.random()<.3)say9(P.find(k=>k!=i)??CRW.free(k=>k!=i),PK('echo',TD.echo),{},260);return 1}
 // 12) 재료처럼 게임 자료에 있는 것
 {const f=CRW.fact(raw);if(f){S0();say9(ans(),f);return 1}}
 // 13) 상대에 대한 물음
 if(/(몇|무슨).{0,2}(렙|레벨|펫)|레벨몇|렙몇|너는|님은|님들은|그쪽|뭐하세요|뭐해요|뭐하|뭐키우|무슨펫|펫뭐/.test(t)){const i=ans(),u=CRW.unit(i),id=CRW.petOf(i);S0();if(/뭐하|너는|님은/.test(t)&&Math.random()<.5){const Z=zL().filter(q=>!MAPS[q].fr39&&MAPS[q].enc.lv[0]<=lvO(i)&&MAPS[q].enc.lv[1]>=lvO(i)-6&&aqOpen(q));tell(i,'self2',TD.self2,{z:MAPS[Z.length?pick(Z):rec9()].n})}else tell(i,'self',TD.self,{l:lvO(i),p:SP[id].n,e:elN(id),w:WEP[u.u.wep].n});TK.t={p:id};return 1}
 if(/몇시|시간이|무슨요일|며칠|날짜/.test(t)){const d=new Date(),h=d.getHours();tell(ans(),'time',TD.time,{t:/요일|며칠|날짜/.test(t)?`${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`:`${h<12?'오전':'오후'} ${h%12||12}시 ${d.getMinutes()}분`});return 1}
 // 14) 가벼운 이야기
 for(const[r,a]of TD.chat)if(new RegExp(r).test(t)){const i=/고마|감사|미안|죄송/.test(t)&&TK.who!=null?TK.who:ans();if(a[0]=='adv'){const O=advise(),A=O[0]||[F(PK('aok',TD.adv.ok)),''];say9(i,'아이고 ㅠㅠ '+A[0]);TK.why=A[1];return 1}tell(i,r,a);if(/안녕|축하|잘자|나갈게/.test(r)&&(P.length>1||Math.random()<.5))tell(P.find(k=>k!=i)??CRW.free(k=>k!=i),r,a,{},{},140);return 1}
 // 15) 모르겠으면
 const i=ans();if(isQ)tell(i,'dq',TD.dunnoq);else if(CRW.inP(i))tell(i,'sp',TD.stmtp);else tell(i,'st',TD.stmt);return 1}
CRW.brain=brain;CRW.mind=TK;CRW.advise=advise;
{const b0=boot;boot=function(){Object.assign(TK,{off:[],ask:'',till:0,z:null,t:null,why:'',who:null,lz:[],lw:0});free9=0;return b0.apply(this,arguments)}}
}
