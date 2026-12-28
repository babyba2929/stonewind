/* ---------- 재료, 재료 부탁, 사냥 결과, 자동 사냥 (2026-12-24) ----------
 재료: 짐승을 물리치면 종마다 정해진 재료가 가끔 나온다 (DROP). 새 종은 species.js 의 drops 칸을 쓰고, 없으면 바탕 종의 값을 쓴다.
 재료 부탁: 마을 사람이 재료를 찾는다 (REQ). 한 번에 REQN 가지까지 열리고, 건네면 다음 부탁으로 돌아가며 바뀐다. 줄거리와 상관없는 곁가지다.
 사냥 결과: 싸움에서 이기면 얻은 것을 한 창에 모아 보여 준다 (resultWin).
 자동 사냥: 켜 두면 싸움은 알아서 하고(autoHero, autoPet), 지도에서는 가까운 곳을 돌아다니며 싸움을 건다(autoStep). */
const MAT={hide:{n:'두꺼운 가죽'},bone:{n:'단단한 뼈'},tusk:{n:'날카로운 송곳니'},horn:{n:'굽은 뿔'},scale:{n:'매끈한 비늘'},down:{n:'고운 깃털'},frond:{n:'넓은 잎사귀'},cord:{n:'질긴 덩굴'},cinder:{n:'불씨 돌'},flint:{n:'부싯돌'}};
// 종마다 [재료, 한 마리를 물리쳤을 때 나올 확률]
const DROP={ppul:[['horn',.5],['hide',.15]],leaf:[['frond',.5]],pond:[['scale',.5]],vine:[['cord',.5]],swamp:[['bone',.45],['scale',.25]],fang:[['tusk',.5],['hide',.35]],sand:[['hide',.5],['tusk',.3]],brook:[['hide',.5],['tusk',.3]],dusk:[['hide',.5],['tusk',.3]],ember:[['cinder',.5]],rock:[['flint',.5],['bone',.25]],coal:[['down',.5],['cinder',.2]],lord:[['cinder',1],['flint',1]]};
const matN=k=>S.mat[k]||0;
const matText=()=>Object.keys(MAT).filter(k=>matN(k)>0).map(k=>`${MAT[k].n} ×${matN(k)}`).join(', ');
// 물리친 짐승마다 재료를 굴려 가방에 넣고, 이번에 나온 것을 돌려준다 (길들인 짐승은 떨어뜨리지 않는다)
function dropRoll(foes){const got={};for(const f of foes)if(!f.cap)for(const[k,p]of DROP[f.id]||[])if(MAT[k]&&Math.random()<p){got[k]=(got[k]||0)+1;S.mat[k]=matN(k)+1}return got}

// 재료 부탁. q: 이 줄거리 단계부터 나온다, m 재료, n 개수, sh 조개, it [도구, 개수]
const REQ=[
 {who:'노점 주인',q:1,m:'frond',n:4,sh:60,it:['herb',2],ask:'노점 주인: 열매를 쌀 넓은 잎사귀가 모자라. 초원의 잎새비가 가끔 떨어뜨린대.',end:'노점 주인: 딱 좋은 크기야! 열매가 한결 싱싱하겠어.'},
 {who:'사냥꾼',q:1,m:'horn',n:3,sh:70,it:['herb',2],ask:'사냥꾼: 사냥 나팔을 깎을 굽은 뿔이 필요해. 초원의 뿔몽이한테서 나오지.',end:'사냥꾼: 소리가 멀리까지 울리겠군. 고맙다.'},
 {who:'약초꾼',q:1,m:'scale',n:2,sh:70,it:['big',1],ask:'약초꾼: 약초를 곱게 긁어내려면 매끈한 비늘이 있어야 해. 물가의 퐁당이를 찾아보렴.',end:'약초꾼: 이걸로 긁으면 약이 훨씬 고와진단다.'},
 {who:'문지기',q:2,m:'cord',n:4,sh:110,it:['big',1],ask:'문지기: 울타리를 다시 묶을 질긴 덩굴이 필요하다. 밀림의 덩굴꼬리가 떨어뜨린다더군.',end:'문지기: 이제 울타리가 든든하겠다.'},
 {who:'상인',q:2,m:'hide',n:3,sh:150,it:['tonic',1],ask:'상인: 겨울옷을 지을 두꺼운 가죽을 구하고 있어. 범이나 사자 같은 큰 짐승에게서 나와.',end:'상인: 털이 아주 좋아! 값은 넉넉히 쳐 줄게.'},
 {who:'조련사',q:2,m:'bone',n:3,sh:120,it:['tonic',1],ask:'조련사: 짐승 털을 빗길 뼈 빗을 깎으려고 해. 단단한 뼈를 구해 줄래? 밀림의 늪턱이한테서 나와.',end:'조련사: 이 정도면 빗살이 촘촘하게 나오겠어.'},
 {who:'아이',q:2,m:'tusk',n:2,sh:90,it:['herb',3],ask:'아이: 나도 사냥꾼 아저씨처럼 송곳니 목걸이를 걸고 싶어! 날카로운 송곳니 두 개만 구해 줘.',end:'아이: 우아, 진짜 송곳니다! 나 이제 사냥꾼 같아?'},
 {who:'약초꾼',q:2,m:'cinder',n:2,sh:130,it:['big',2],ask:'약초꾼: 약초탕을 데우던 불씨 돌이 식어 버렸어. 불갈기가 품고 다닌다던데.',end:'약초꾼: 따뜻해라. 약초탕이 다시 끓겠구나.'},
 {who:'사냥꾼',q:3,m:'flint',n:4,sh:180,it:['big',2],ask:'사냥꾼: 창날을 벼릴 부싯돌이 다 닳았어. 동굴의 바위등 등에서 떨어진다지.',end:'사냥꾼: 불꽃이 잘 튀는군. 좋은 돌이야.'},
 {who:'노점 주인',q:3,m:'down',n:4,sh:170,it:['feather',1],ask:'노점 주인: 머리 장식에 꽂을 고운 깃털을 찾는 손님이 많아. 동굴의 숯부리 깃털이 으뜸이래.',end:'노점 주인: 빛깔 좀 봐! 금방 다 팔리겠어.'}];
const REQN=3;
// 지금 열려 있는 부탁의 번호들. 빈 자리가 있으면 차례가 된 부탁으로 채운다 (한 사람에 하나, 방금 끝낸 부탁은 싸움을 세 번 이긴 뒤에 다시 나온다)
function reqAct(){const R=S.rq,N=REQ.length;R.a=R.a.filter(i=>REQ[i]);
 while(R.a.length<REQN){let f=-1;for(let k=0;k<N&&f<0;k++){const i=(R.p+k)%N,r=REQ[i];if(S.q>=r.q&&!R.a.includes(i)&&!R.a.some(a=>REQ[a].who==r.who)&&(R.c[i]||0)<=S.bw)f=i}if(f<0)break;R.a.push(f);R.p=(f+1)%N}
 return R.a}
const reqReady=i=>!!S.rq.h[i]&&matN(REQ[i].m)>=REQ[i].n;
const reqLines=()=>reqAct().filter(i=>S.rq.h[i]).map(i=>{const r=REQ[i],a=matN(r.m);return a>=r.n?`${r.who}: ${MAT[r.m].n} ${r.n}개 (다 모았다. 가져다주자)`:`${r.who}: ${MAT[r.m].n} ${r.n}개 모으기 (${a}/${r.n})`});
// 머리 위 느낌표: 사람 이름 → new(노랑) 또는 ready(초록). 기존 부탁이 먼저다
function marks(){const o=new Map();for(const k in SIDE){const s=sideOf(k);if(s=='new'||s=='ready')o.set(SIDE[k].who,s)}
 for(const i of reqAct()){const r=REQ[i];if(o.has(r.who))continue;if(!S.rq.h[i])o.set(r.who,'new');else if(reqReady(i))o.set(r.who,'ready')}return o}
async function reqDone(i){const r=REQ[i],R=S.rq,[k,c]=r.it;S.mat[r.m]=matN(r.m)-r.n;S.sh+=r.sh;S.inv[k]=(S.inv[k]||0)+c;R.a=R.a.filter(a=>a!=i);delete R.h[i];R.c[i]=S.bw+3;R.d[i]=(R.d[i]||0)+1;snd('win');hud();
 await talk([r.end,`${MAT[r.m].n} ${r.n}개를 건넸다.\n조개 ${r.sh}개와 ${ITEM[k].n} ${c}개를 받았다!`]);save()}
// 마을 사람에게 말을 걸 때: 다 모은 재료가 있으면 먼저 건네고, 평소 대화가 끝난 뒤 새 재료 부탁이 있으면 듣는다
async function npcTalk(n){const mine=()=>reqAct().find(i=>REQ[i].who==n.n),busy=Object.keys(SIDE).some(k=>SIDE[k].who==n.n&&['new','ready'].includes(sideOf(k)));let i=mine();
 if(i!=null&&reqReady(i)){await reqDone(i);if(n.f!=healer)return}
 await n.f();if(mode!='talk'||busy)return;
 i=mine();if(i!=null&&!S.rq.h[i]){const r=REQ[i];S.rq.h[i]=1;snd('buy');await talk([r.ask,`재료 부탁이 생겼다: ${MAT[r.m].n} ${r.n}개 (지금 ${matN(r.m)}개)\n짐승을 물리치다 보면 가끔 나온다. 다 모이면 ${r.who}에게 가져다주자.`]);save()}}

// 사냥 결과 창. o: foes 싸운 짐승들, xp, sh, got {재료:개수}, herb 약초를 주웠는지, ups 레벨이 오른 알림들
// 단추, 창, 화면 아무 곳이나 누르면 닫힌다. 자동 사냥 중에는 잠깐 보여 주고 스스로 닫힌다
let resShut=null;
function resultWin(o){return new Promise(res=>{const w=$('win'),cnt={},dl=mkEl('dl'),row=(a,b)=>dl.append(mkEl('dt',a),mkEl('dd',b)),ks=Object.keys(o.got),t0=now();let tm=0;
 o.foes.forEach(f=>{if(!f.cap)cnt[SP[f.id].n]=(cnt[SP[f.id].n]||0)+1});
 w.hidden=false;w.textContent='';w.scrollTop=0;w.append(mkEl('h2','사냥 결과'));
 row('물리친 짐승',Object.entries(cnt).map(([n,c])=>n+(c>1?' ×'+c:'')).join(', '));row('경험치','+'+o.xp);row('조개',`+${o.sh} (가진 조개 ${S.sh})`);
 row('재료',ks.length?ks.map(k=>`${MAT[k].n} ×${o.got[k]}`).join(', '):'나오지 않았다');if(o.herb)row('주운 것','약초 ×1');w.append(dl);
 for(const t of o.ups)for(const l of t.split('\n'))w.append(mkEl('p',l,'note'));
 const b=mkEl('button','확인'),shut=f=>{if(resShut!=shut||(!f&&now()-t0<350))return;resShut=null;clearTimeout(tm);w.onclick=null;w.hidden=true;res()};
 w.append(b);w.onclick=()=>shut();resShut=shut;if(autoOn())tm=setTimeout(()=>shut(1),o.ups.length?2600:1500)})}

// 자동 사냥. 켜고 끈 상태는 저장하지 않는다(다시 열면 꺼져 있다). 고른 방식(S.ao)은 저장한다: sk 기술을 쓴다, herb 약초를 알아서 쓴다, young 처음 보는 어린 짐승을 만나면 그 싸움은 직접 한다
const AUTO={on:false,go:0,nx:0,n:0,xp:0,sh:0,mt:0};
const autoOn=()=>AUTO.on&&!(B&&B.man);
// 기술을 쓸 수 있는지(autoPay)와 공격 기술을 써도 될 만큼 기력이 남았는지(autoSpare: 회복 기술 몫으로 절반은 남긴다). 기력 규칙이 바뀌면 이 두 줄과 autoMend 의 기력 빼기만 고치면 된다
const autoPay=(u,c)=>u.mp>=c,autoSpare=u=>u.mp>=st(u).mmp*.5;
function autoUI(){const e=$('auto');e.hidden=!(B||(mode=='map'&&!pending));e.classList.toggle('run',AUTO.on);e.setAttribute('aria-pressed',AUTO.on?'true':'false');e.textContent=!AUTO.on?'자동':B&&B.man?'자동 잠깐 멈춤':'자동 중'}
function autoSet(v,why){if(!v==!AUTO.on)return;
 if(v){if(!B){if(mode!='map'||pending)return;if(!MAPS[S.map].enc)return toast('마을에서는 자동 사냥을 할 수 없다. 마을 밖에서 켜 보자.')}
  AUTO.on=true;AUTO.go=0;AUTO.nx=0;AUTO.n=AUTO.xp=AUTO.sh=AUTO.mt=0;stopAll();path=[];dest=null;if(B)B.man=0;hideTip('auto');
  toast('자동 사냥을 시작한다.\n「자동 중」을 누르거나 직접 움직이면 멈춘다.',3200);ui();if(resShut)resShut(1);else autoKick();return}
 AUTO.on=false;AUTO.go=0;if(!B){path=[];dest=null}
 const t=AUTO.n?`\n싸움 ${AUTO.n}번 · 경험 ${AUTO.xp} · 조개 ${AUTO.sh}`+(AUTO.mt?` · 재료 ${AUTO.mt}개`:''):'';toast((why||'자동 사냥을 멈췄다.')+t,why||t?5200:2000);ui()}
// 「자동」 단추. 직접 싸우느라 잠깐 멈춘 싸움에서 누르면 다시 알아서 싸운다
function autoTap(){audio();snd('tap');if(AUTO.on&&B&&B.man){B.man=0;ui();toast('다시 알아서 싸운다.',1500);autoKick();return}autoSet(!AUTO.on)}
// 전투에서 명령을 고르던 중에 자동이 켜지면 그 고르기를 닫는다. 맨 위 명령 고르기(chTop)는 -1로 끝내고, 그 아래 고르기는 「뒤로」를 눌러 맨 위로 돌아가게 한다
function autoKick(){if(!B||!pending||!autoOn())return;if(chTop&&chRes)chRes();else if(pending.children.length>1)backOpt()?.click()}
// 누구를 노릴까: 남은 HP가 적고 기운의 상성이 좋은 상대
const autoTg=(u,al)=>{const e=st(u).el;let b=null,bv=1e9;for(const f of al){const v=f.hp/(e?emul(e,SP[f.id].el):1);if(v<bv){bv=v;b=f}}return b};
// 약초 고르기: 많이 다쳤거나 약초가 없으면 큰 약초
const autoHerb=u=>S.inv.big>0&&(st(u).mhp-u.hp>=70||!(S.inv.herb>0))?'big':S.inv.herb>0?'herb':'';
// 나루의 차례. al: 살아 있는 적들. 전투 코드의 ha 와 같은 꼴을 돌려준다
function autoHero(al){const h=S.hero,s=st(h),o=S.ao;
 if(h.hp<s.mhp*.35){const k=o.herb?autoHerb(h):'';if(k)return{t:'item',it:k,tg:h};const hs=HSK.find(q=>q.heal);if(hs&&h.lv>=hs.lv&&autoPay(h,hs.mp))return{t:'skill',sk:hs};if(!B.boss&&h.hp<s.mhp*.3)return{t:'run'}}
 if(o.herb&&(S.inv.herb||0)>2){const p=B.pets.find(p=>p.hp>0&&p.hp<st(p).mhp*.3);if(p)return{t:'item',it:'herb',tg:p}}
 if(o.sk&&autoSpare(h)){const a=HSK.find(q=>q.all),b=HSK.find(q=>q.tgt);if(a&&h.lv>=a.lv&&autoPay(h,a.mp)&&al.length>=3)return{t:'skill',sk:a};if(b&&h.lv>=b.lv&&autoPay(h,b.mp))return{t:'skill',sk:b,tg:autoTg(h,al)}}
 return{t:'atk',tg:autoTg(h,al)}}
// 동료의 차례. 전투 코드의 acts 한 칸과 같은 꼴을 돌려준다
function autoPet(p,al){const ks=S.ao.sk?skills(p).filter(q=>p.lv>=q[2]&&autoPay(p,skd(q).mp)):[],team=[S.hero,...B.pets].filter(u=>u.hp>0);
 const mend=ks.find(q=>skd(q).h);if(mend&&team.some(u=>u.hp<st(u).mhp*.5))return{u:p,t:'pskill',tg:0,k:mend};
 const all=ks.find(q=>q[1]=='all');if(all&&al.length>=3)return{u:p,t:'pskill',tg:0,k:all};
 const one=ks.filter(q=>!skd(q).h&&q[1]!='all').sort((a,b)=>skd(b).m-skd(a).m)[0];if(one)return{u:p,t:'pskill',tg:autoTg(p,al),k:one};
 return{u:p,t:'atk',tg:autoTg(p,al)}}
// 싸움이 시작될 때: 아직 길들여 보지 못한 어린 짐승이 있으면 이번 싸움은 직접 하게 한다
async function autoMeet(foes,boss){if(!AUTO.on||boss||!S.ao.young||S.pets.length>=5)return;const f=foes.find(f=>f.lv==1&&!S.dex[f.id]);if(!f)return;B.man=1;ui();
 await msg(`아직 길들여 보지 못한 어린 ${SP[f.id].n}${j(SP[f.id].n,'이','가')} 있다!\n이번 싸움은 직접 한다. 「자동 잠깐 멈춤」을 누르면 다시 알아서 싸운다.`,1800)}
// 지도에서 싸움 사이에 숨을 돌린다. 계속해도 되면 true, 멈췄으면 false
function autoMend(){const h=S.hero,o=S.ao,low=u=>u.hp<st(u).mhp*.5;let used=0;
 if(o.herb)for(const u of[h,...S.pets.filter(p=>p.hp>0)])while(low(u)&&autoHerb(u)&&(u.hero||(S.inv.herb||0)+(S.inv.big||0)>2)){useItem(autoHerb(u),u);used++}
 const hs=HSK.find(q=>q.heal);while(o.sk&&hs&&h.lv>=hs.lv&&autoPay(h,hs.mp)&&low(h)){const m=st(h).mhp;h.hp+=Math.min(m-h.hp,Math.round(m*hs.heal));h.mp-=hs.mp;used++}
 if(used){hud();toast(`잠깐 쉬며 기운을 차렸다. (남은 약초 ${S.inv.herb||0}, 큰 약초 ${S.inv.big||0})`,1800)}
 if(h.hp<st(h).mhp*.45){autoSet(0,'HP가 낮아 자동 사냥을 멈췄다. 약초를 쓰거나 마을 약초꾼에게 가자.');return false}
 if(S.pets.length&&!S.pets.some(p=>p.hp>0)){autoSet(0,'동료가 모두 쓰러져 자동 사냥을 멈췄다. 마을 약초꾼에게 가자.');return false}
 return true}
// 지도에서 한 번씩 불린다(가만히 서 있을 때): 가까운 곳으로 걸어가고, 닿으면 싸움을 건다. 나가는 길은 밟지 않는다
function autoStep(tm){if(tm<AUTO.nx||!$('menu').hidden)return;const M=MAPS[S.map];if(!M.enc)return autoSet(0,'여기에는 싸울 짐승이 없어 자동 사냥을 멈췄다.');
 if(!autoMend())return;if(AUTO.go){AUTO.go=0;S.safe=7;battle(wild(M));return}
 const near=(x,y)=>M.exits.some(e=>Math.max(Math.abs(e.x-x),Math.abs(e.y-y))<2);
 for(let i=0;i<40;i++){const x=S.x+ri(-6,6),y=S.y+ri(-6,6),t=M.m[y]?.[x];if((t!==0&&t!==2)||Math.max(Math.abs(x-S.x),Math.abs(y-S.y))<2||!okT(M,x,y)||near(x,y))continue;
  const r=route(x,y);if(!r||!r.length||r.length>12||r[r.length-1][0]!=x||r[r.length-1][1]!=y||r.some(([a,b])=>M.exits.some(e=>e.x==a&&e.y==b)))continue;path=r;dest={x,y};AUTO.go=1;return}
 S.safe=7;battle(wild(M))}
async function autoMenu(){for(;;){const o=S.ao;log('자동 사냥\n켜 두면 싸움은 알아서 하고, 마을 밖에서는 가까운 곳을 돌아다니며 싸움을 건다. HP가 낮아지면 스스로 멈춘다.\n'+`기술: ${o.sk?'쓴다':'아낀다'} · 약초: ${o.herb?'알아서 쓴다':'쓰지 않는다'} · 처음 보는 어린 짐승: ${o.young?'직접 싸운다':'그냥 싸운다'}`);
 const i=await choose([{t:'자동 사냥 시작',dis:!MAPS[S.map].enc},`기술 ${o.sk?'아끼기':'쓰기'}`,`약초 ${o.herb?'쓰지 않기':'알아서 쓰기'}`,`어린 짐승 ${o.young?'그냥 싸우기':'직접 싸우기'}`,'닫기']);
 if(i==4)return;if(i==0){mode='map';idle();autoSet(1);return}const k=['sk','herb','young'][i-1];o[k]=o[k]?0:1;save()}}
// 예전 저장에 없는 칸을 채운다
function fixHunt(){const f=fresh(),ob=v=>v&&typeof v=='object'&&!Array.isArray(v);if(!ob(S.mat))S.mat={};S.ao={...f.ao,...(ob(S.ao)?S.ao:{})};S.rq={...f.rq,...(ob(S.rq)?S.rq:{})};for(const k of['h','c','d'])if(!ob(S.rq[k]))S.rq[k]={};if(!Array.isArray(S.rq.a))S.rq.a=[];S.rq.p|=0;S.bw|=0}
