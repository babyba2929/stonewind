/* ---------- 처음에 하나씩 배우기 ---------- (12-30 사용자. 차례는 dev/docs/처음퀘스트.md 의 표, 자세한 것은 버그목록 5·6·9·10·11번)
   하나 열기 → 한 줄 설명 → 직접 해 보기 → 보상 → 다음 것. 배우지 않은 것(기술, 포획, 자동, 채팅·파티, 파티 신청, 칭호, 메뉴)은 화면에 보이지 않는다
   12-30 뒤에 시작한 새 게임(S.fl.gl2)에만 해당한다. 하던 저장은 아무것도 잠그지 않는다. 환생해도 다시 잠그지 않는다
   - 엔진은 v38_guide.js. 여기서는 할 일(G)과 차례(L2), 보상(rw2)을 더하고 잠그는 것을 맡는다. f 는 부족 이야기의 단계, b 는 돌바람 마을에서 시작한 1장 첫머리, p 는 부족 이야기를 마치고 돌바람 마을에 온 뒤
   - LRN39: teach 체력 채우는 기술을 가르친다, noAcc·giveAcc 장신구는 중간 보스가 아니라 굴의 보스 뒤에 준다, open(id) 메뉴가 열렸나, noask 파티 신청을 아직 받지 않나, tab·draw 퀘스트 창의 「배우기」
   - 저장: S.fl.gl2, S.fl.mo {메뉴:1}, S.fl.mn 새 메뉴를 아직 안 봄, hs39 기술을 배운 레벨, gdk 기술을 씀, gdp 파티로 이김, gdr 신청에 답함, gdf 고향에 다녀옴, hgo 열린 사냥터 수, vt39 {부족 마을:1} */
const LRN39=window.LRN39={on:()=>!!(S&&S.fl&&S.fl.gl2),noAcc:r=>{if(!LRN39.on())return r;const o={...r};delete o.gear;return o},giveAcc(){if(!LRN39.on()||S.accs.includes('fern'))return;const r={gear:[['acc','fern']]};rwd(r);LRN39.big(r)},teach(){}};
{const on=LRN39.on,G=GD39.G,has=k=>!!(S.fl.gd&&S.fl.gd[k]),T1=e=>(e&&e.textContent||'').trim(),qa=(w,s)=>[...w.querySelectorAll(s)],wT=w=>T1(w.querySelector('h2')),qt=(w,s,re)=>qa(w,s).find(b=>re.test(T1(b))&&!b.disabled);
// 아직 배우지 않았나 (차례에 있고 그 앞이면)
// 파티(초대, 채팅·파티 메뉴, 신청)는 차례가 아니라 센 보스에게 막혔을 때 배운다 (01-01 사용자, 할 일 0-22. v38_pty.js). 그 전에는 나오지 않는다. 이미 열려 있던 저장은 잠그지 않는다
const PT40=['inv','pwin','out','req'],ptLock=()=>on()&&!window.GDOFF&&!has('inv')&&!(S.fl.mo&&S.fl.mo.chat)&&(!!S.fl.tr||S.q<2);LRN39.ptLock=ptLock;
const lock=k=>on()&&!window.GDOFF&&!has(k)&&(PT40.includes(k)?ptLock():GD39.lock(k));LRN39.lock=lock;
const calm=()=>mode=='map'&&!B&&!pending&&$('win').hidden&&$('menu').hidden&&!resShut;
/* ----- 크게 보여 주기 ----- 받은 물건이나 열린 메뉴를 가운데에 한 번. 누르거나 잠깐 뒤에 사라진다 */
{const e=mkEl('style');e.textContent=`#bg39{position:absolute;inset:0;z-index:44;display:grid;place-items:center;background:rgba(10,6,3,.42);cursor:pointer;animation:bg39 .2s ease-out}#bg39>div{display:grid;justify-items:center;gap:8px;min-width:210px;max-width:min(430px,86%);padding:16px 26px 18px;border-radius:16px;background:rgba(43,26,15,.97);border:2px solid #ffd257;box-shadow:0 8px 30px rgba(0,0,0,.6);text-align:center;color:#fff3da;font:400 16px/1.4 'Jua',sans-serif}#bg39 h3{margin:0;font:400 15px 'Jua',sans-serif;color:#ffe066}#bg39 b{font-weight:400;font-size:21px}#bg39 p{margin:0;color:#eadbbd;font-size:15.5px;word-break:keep-all}@keyframes bg39{from{opacity:0}}
#ui.nc39 #cr38{display:none!important}#menuB .mdot{position:absolute;right:1px;top:1px}
#gd5{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:6;width:min(430px,92%);box-sizing:border-box;padding:14px 18px;border-radius:14px;background:rgba(38,23,13,.985);border:2px solid #ffd257;box-shadow:0 6px 26px rgba(0,0,0,.7);display:grid;gap:10px;justify-items:center;text-align:center;color:#fff3da;font:400 15.5px/1.45 'Jua',sans-serif;word-break:keep-all}#gd5 p{margin:0}#gd5 .g{display:flex;gap:8px}#gd5 .g>div{width:52px;height:52px;display:grid;place-items:center;border-radius:11px;background:rgba(0,0,0,.35);border:2px solid rgba(201,162,94,.4)}#gd5 .g>div.on{border-color:#ffe066;box-shadow:0 0 12px 2px rgba(255,205,60,.7);background:rgba(255,211,77,.16)}#gd5 button{min-width:120px;margin-top:30px}#gd5 .gr{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;font:400 21px/1 'Jua',sans-serif;color:#fff;font-style:normal}
#win .ln39{display:grid;grid-template-columns:28px minmax(0,1fr);gap:0 8px;align-items:center;padding:7px 11px;border-radius:9px;background:rgba(0,0,0,.24);color:#bfae90;font:400 15.5px/1.35 'Jua',sans-serif}#win .ln39 i{font-style:normal;color:#8fd06a;text-align:center}#win .ln39 small{grid-column:2;color:#eadbbd;font-size:13.5px}#win .ln39.on{background:rgba(255,211,77,.14);border:1px solid rgba(255,211,77,.6);color:#ffe066}#win .ln39.on i{color:#ffe066}#win .ln39.dn{color:#d9cbb0}`;document.head.append(e)}
const BQ=[];let bgT=0;LRN39.busy=()=>on()&&(BQ.length>0||!!$('bg39'));
// 작은 보상 줄: 같은 것을 두 번 띄우지 않고, 창이나 큰 알림이나 전투와 겹치지 않게 기다린다 (12-31)
{const g0=gotBar;let lk='',lt=0;const free=()=>$('win').hidden&&!B&&!$('bg39')&&!BQ.length&&!$('lf38');gotBar=function(r){if(window.GOTX)return;if(!on()||window.GDOFF||!r)return g0(r);const k=JSON.stringify(r),t=performance.now();if(k==lk&&t-lt<4500)return;lk=k;lt=t;const go=n=>{if(free()){lt=performance.now();AQ.nx=Math.max(AQ.nx||0,lt+1400);return g0(r)}if(n<60)setTimeout(()=>go(n+1),250)};go(0)};
setInterval(()=>{const e=$('got38');if(e&&on()&&!free())e.remove();
 // 큰 알림이 떠 있는데 창이나 말이 열리면 알림을 걷는다. 뜨자마자였으면 창을 닫은 뒤에 다시 보여 준다 (12-31)
 const b=$('bg39');if(b&&b.cut&&on()&&!calm())b.cut()},120)}
function bigNext(){if($('bg39')||!BQ.length)return;if(!calm()){return void setTimeout(bigNext,250)}if($('got38'))$('got38').remove();const o=BQ.shift(),d=mkEl('div'),c=mkEl('div'),shut=()=>{clearTimeout(bgT);d.remove();setTimeout(bigNext,180)};d.id='bg39';const t0=performance.now();d.cut=()=>{if(performance.now()-t0<1200)BQ.unshift(o);shut()};d.setAttribute('role','status');if(o.h)c.append(mkEl('h3',o.h));c.append(o.ic());if(o.t)c.append(mkEl('b',o.t));if(o.d)c.append(mkEl('p',o.d));d.append(c);for(const n of['pointerdown','pointerup'])d.addEventListener(n,e=>e.stopPropagation());d.onclick=e=>{e.stopPropagation();shut()};$('ui').append(d);snd('level');AQ.nx=Math.max(AQ.nx||0,performance.now()+2300);bgT=setTimeout(shut,AQ.on?2200:4200)}
{const w0=winOpen;winOpen=function(){if(on()){const e=$('got38'),b=$('bg39');if(e)e.remove();if(b&&b.cut)b.cut()}return w0.apply(this,arguments)}}
LRN39.show=o=>{BQ.push(o);bigNext()};GD39.big=LRN39.big=r=>{const g=r.gear&&r.gear[0],d=g?{wep:'무기는 공격력을 올린다',arm:'방어구는 방어력을 올린다',acc:'장신구도 능력치를 올린다'}[g[0]]:'';LRN39.show({h:'받았다!',ic:()=>rwCells(g?{gear:r.gear}:r,78,1),d})};
/* ----- 체력을 채우는 기술 ----- 지킴이가 회복 반지를 준다. 반지는 가방에서 직접 낀다(rng). 다른 반지는 이야기에서 하나씩 (v38_ring.js) */
const HL=RG40&&HSK.find(k=>k.ring=='heal');
LRN39.teach=()=>{if(S.fl.hs39||!HL)return;S.fl.hs39=Math.max(1,S.hero.lv);if(RG40.give('heal',0)){save();RG40.card('heal')}};
/* ----- 전투 명령에서 안 배운 것 숨기기 ----- */
{const c0=choose;choose=function(opts,top){const p=c0(opts,top);if(B&&on()&&!window.GDOFF){if(HL&&opts.some(o=>o===HL.n))p.then(i=>{if(opts[i]===HL.n)S.fl.gdk=1});if(opts.some(o=>o&&o.ic)&&pending)for(const b of pending.children){const t=T1(b);if(t.startsWith('기술')&&(b.disabled||!S.fl.hs39)||t.startsWith('포획')&&lock('cap'))b.style.display='none'}}return p}}
/* ----- 파티를 배울 사냥꾼 ----- 내 레벨과 비슷한 사람을 곁에 세워 둔다 */
let BUD=null;
function buddy(ask){const ok=a=>a&&CRW.act.includes(a)&&!CRW.inP(a.i)&&Math.hypot(a.x-S.x,a.y-S.y)<7;if(BUD&&BUD.m==S.map&&ok(BUD.a))return BUD.a;if(!CRD||!CRW.on())return null;const lv=S.hero.lv,L=[...CRD.list.keys()].filter(i=>!CRW.inP(i)&&Math.abs(CRW.lvOf(i)-lv)<=4),near=CRW.act.find(a=>L.includes(a.i)&&!a.gp&&!a.fol&&ok(a)&&a.st!='fight');let a=near;
 if(!a){const F=L.filter(i=>!CRW.at(i)),i=(F.length?F:[...CRD.list.keys()].filter(i=>!CRW.inP(i)&&!CRW.at(i)&&CRD.list[i].near!=null))[0];if(i==null)return null;let at=null;for(let r=2;r<6&&!at;r++)for(const[x,y]of[[r,0],[0,r],[-r,0],[0,-r],[r,r],[-r,r],[r,-r],[-r,-r]])if(!at&&CRW.ok(S.x+x,S.y+y)&&!CRW.act.some(q=>q.x==S.x+x&&q.y==S.y+y))at=[S.x+x,S.y+y];if(!at)return null;extNeed('h_'+CRW.keyOf(i));a={i,x:at[0],y:at[1],fx:at[0],fy:at[1],t0:0,dur:0,d:at[0]>S.x||at[1]<S.y?'sw':'se',hd:1,wd:0,ride:0,st:'idle',u:0,pet:0,pq:null};CRW.act.push(a)}
 a.st='idle';a.u=performance.now()+6e5;a.path=null;BUD={a,m:S.map};return a}
// 지도에 서 있는 사냥꾼의 화면 자리
const mapR=a=>{if(!a||a.cx==null)return null;const c=cv.getBoundingClientRect(),rt=ROT(),lw=rt?c.height:c.width,lh=rt?c.width:c.height,k=Math.min(lw/W,lh/H),z=k*ZM,X=(a.cx+cam.x)*z+(lw-W*k)/2,Y=(a.cy+cam.y)*z+(lh-H*k)/2,w=44*z,h=72*z,l=X-w/2,t=Y-h+6*z;return{isConnected:true,closest:()=>null,getBoundingClientRect:()=>rt?{left:c.right-t-h,top:c.top+l,right:c.right-t,bottom:c.top+l+w,width:h,height:w}:{left:c.left+l,top:c.top+t,right:c.left+l+w,bottom:c.top+t+h,width:w,height:h}}};
// 지금 있는 마을의 새 석상과 그 화면 자리(멀면 없다)
const stat40=()=>{const k=mode!='map'||MAPS[S.map].room?null:flyHere(),n=k&&T36.fly[k]&&T36.fly[k].npc;return n&&(MAPS[S.map].land||MAPS[S.map].npcs.includes(n))?n:null},statR=n=>{if(!n||Math.abs(n.x-S.x)>6||Math.abs(n.y-S.y)>6)return null;const[x,y]=iso(n.x,n.y),r=mapR({cx:x,cy:y,H:118});if(!r)return null;return[r,'석상을 눌러 보자']};
/* ----- 새로 배우는 것 ----- */
const Z2=()=>FR39.on()?Object.keys(TR39[S.fl.tr].D.zones)[1]:'grass',kids=()=>CRW.ps().length,ttDone=()=>ACH.filter(a=>achDone(a)).sort((a,b)=>(titleBonus(b[0])?1:0)-(titleBonus(a[0])?1:0))[0],hub=()=>{const h=myHome();return h&&V36.fly[h.id]};
const chiefN=()=>{const T=myHome();return T&&T.N[T.chief]||null},noWep=()=>FR39.on()&&!S.eq.wep.some(k=>k!='none'),noArm=()=>FR39.on()&&!S.eq.arm.includes('hide')&&ARM[S.hero.arm].v<ARM.hide.v;
LRN39.gift=async T=>{if(!on()||window.GDOFF||!T.give)return false;const a=noWep()?['wep','club']:has('atk')&&noArm()?['arm','hide']:null;if(!a)return false;await talk(T.give[a[0]]);const r={gear:[a]};rwd(r);(S.fl.gd=S.fl.gd||{})[a[0]=='wep'?'gwep':'garm']=1; // 바로 끝난 것으로 적는다. 안 그러면 자동 진행이 나아간 것이 없다고 보고 멈춘다
 if($('got38'))$('got38').remove();save();hud();LRN39.big(r);try{aqUI()}catch(e){}return true};
const enhAny=()=>Object.values(S.enh||{}).some(v=>v>0),myHome=()=>S.fl.tr&&TR39[S.fl.tr]||null,evOpen=()=>/^이벤트/.test(wT($('win')));
Object.assign(G,{
 // 무기와 방어구는 들판에서 갑자기 생기지 않는다. 족장을 찾아가 받는다 (12-31 사용자). 말은 부족 파일의 T.give, 주는 것은 LRN39.gift
 gwep:{t:'족장에게 무기 받기',d:'사냥을 나가려면 무기가 있어야 한다',to:()=>chiefN(),when:()=>on()&&noWep(),done:()=>!noWep()},
 garm:{t:'족장에게 첫 사냥 알리기',d:'첫 사냥을 마치면 방어구를 준다',to:()=>chiefN(),when:()=>on()&&has('atk')&&noArm(),done:()=>!noArm()},
 atk2:{t:'짐승 한 번 더 이기기',get d(){return FR39.on()?'가죽옷을 입었으니 덜 아프다':'방어구를 얻을 수 있다'},hunt:1,when:on,done:()=>!!S.fl.gda2},
 rng:{t:'가방을 열어 회복 반지 장착하기',d:'반지를 끼면 기술이 생긴다',b:'b1',bt:'가방',go:()=>sys(()=>bagWin('ring')),when:()=>on()&&!!RG40&&RG40.has('heal')&&!RG40.worn('heal')&&!has('skl'),done:()=>!!RG40&&RG40.worn('heal'),at:w=>{if(!wT(w).startsWith('가방'))return null;const t=qa(w,'.tabs button').find(b=>b.classList.contains('on'));if(T1(t)!='반지')return[qt(w,'.tabs button',/^반지/),'반지 탭'];const b=qt(w,'.ac button',/^장착$/);return b&&/회복/.test(T1(w.querySelector('.dt38 .hd b')))?[b,'장착!']:[qa(w,'.i38').find(x=>/회복/.test(T1(x))),'회복 반지']}},
 skl:{t:'전투에서 기술 써 보기',d:'기술은 전투에서 쓴다. 체력이 줄었을 때 써 보자',hunt:1,off:()=>!S.fl.gdk&&RG40.has('heal')&&!RG40.worn('heal'),when:()=>{if(!on()||!S.fl.hs39)return false;if(!G.skl.off())return true;/* 그사이 반지를 뺐으면 끼는 것부터 다시(버그 49) */if(has('rng')){delete S.fl.gd.rng;S.fl.rg2=1;save()}return false},done:()=>!!S.fl.gdk,inB:(bt,pt)=>{if(S.fl.gdk||pt)return null;const L=qa($('btns'),'button'),h=L.find(b=>(b.dataset.n||T1(b).replace(/^\d+\. /,''))==HL.n);return h?[h,'눌러 보자!']:B.tg&&!B.mm39?null:[bt('기술'),'기술!']}},
 grd:{t:'펫 창에서 등급 보기',d:'같은 펫도 등급이 다르다',b:'b2',bt:'펫',go:()=>sys(petMenu),when:()=>on()&&S.pets.length>1,done:()=>GD39.seen&&$('win').hidden,at:w=>{if(!wT(w).startsWith('펫'))return null;const L=qa(w,'.pr38'),n=L[L.length-1];if(!n)return null;if(!n.classList.contains('on')&&!$('gd5'))return[n,'새 펫'];if(GD39.seen)return[w.querySelector('.xbtn'),'닫기'];return[gradeCard(w,S.pets[L.indexOf(n)])||null,'알겠다']}},
 inv:{t:'사냥꾼을 파티에 초대하기',d:'사냥꾼을 누르면 초대할 수 있다',when:()=>on()&&!!CRD&&CRW.on()&&!!S.fl.ptt,done:()=>kids()>0,calm:2500,walk:()=>buddy(),mp:()=>{const a=buddy();return a?[mapR(a),'눌러 보기']:null},go:()=>{const a=buddy();if(a)sys(()=>hunterWin(a.i))},at:w=>[qt(w,'button',/초대/),'']},
 pwin:{t:'파티와 함께 이기기',d:'여럿이 같이 치면 더 세다',hunt:1,z:()=>LRN39.ptZone?LRN39.ptZone():Z2(),when:()=>on()&&S.fl.pty==2&&has('inv')&&(kids()>0||!!S.fl.gdp),done:()=>!!S.fl.gdp||!kids()},
 req:{stay:1,t:'먼저 온 파티 신청에 답하기',d:'다른 사냥꾼이 먼저 신청할 수도 있다. 싫으면 거절해도 된다',when:()=>on()&&!!CRW.ask1&&!!LRN39.ptReq&&LRN39.ptReq(),done:()=>!!S.fl.gdr,mp:()=>{ask1();const c=$('lf38');return c?[c.querySelector('button'),'답해 보기']:null},go:()=>ask1()},
 out:{t:'파티에서 내보내기',d:'언제든 파티에서 내보낼 수 있다',when:()=>on()&&!!S.fl.ptb&&(kids()>0||!!S.fl.gdo)/* 다 한 뒤에도 참이어야 끝난 것으로 적힌다(GD39.po) */,done:()=>!!S.fl.gdo||!kids(),fin:()=>{if(LRN39.ptOut)LRN39.ptOut()},go:()=>sys(chatWin),b:'menuB',bt:'메뉴',mn:'chat',at:w=>[qa(w,'.pl38 .hu.on button')[0],'내보내기']},
 ttl:{t:'첫 칭호 얻기',d:'무엇을 해내면 칭호를 얻는다',get hunt(){return ttDone()?0:1},z:()=>FR39.on()?Object.keys(TR39[S.fl.tr].D.zones)[2]:'grass',when:on,done:()=>!!ttDone(),go(){},fin:()=>{const a=ttDone();if(a)LRN39.show({h:'칭호를 얻었다!',ic:()=>titleMedal(a[0],92),t:a[1],d:a[2]})}},
 ttw:{t:'캐릭터 창에서 칭호 달기',d:'달면 능력치가 오른다',b:'b0',bt:'캐릭터',go:()=>{ttS=st(S.hero);charWin('tt')},when:()=>on()&&!!ttDone()&&!S.fl.ttl,done:()=>!!S.fl.ttl,at:w=>{if(!wT(w).startsWith('캐릭터'))return null;if(!ttS)ttS=st(S.hero);const b=qa(w,'.tg38 button.tt38').find(b=>!/칭호 없음/.test(T1(b)));return b?[b,'이 칭호!']:[qt(w,'.tabs button',/^칭호/),'칭호 탭']},fin:()=>{const a=ttS,b=st(S.hero);ttS=null;if(!a)return;const L=STO38.map(([n,k])=>b[k]>a[k]?`${n} ${a[k]} → ${b[k]}`:'').filter(Boolean);if(L.length)toast(L.join(' · '),3400)}},
 // 석상에 저장하기(4-1): 능력치 올리기 다음, 마을에 있을 때. 석상 곁까지 걸어가 손가락이 석상을 가리킨다
 sav:{t:'새 석상에 저장하기',d:'멀리 날아가면 저장한 마을로 돌아온다',when:()=>on()&&!S.fl.sv&&!!stat40(),done:()=>!!S.fl.sv,walk:()=>stat40(),mp:()=>statR(stat40()),go:()=>{const n=stat40();if(n)talkTo(n)},at:w=>{const b=/석상/.test(wT(w))&&qt(w,'button',/^이 마을에 저장/);return b?[b,'저장!']:null}},
 // 상점에서 약초 사 보기(9-1): 장인의 가르침 다음. 메뉴 → 상점 → 약초 → 사기
 shp:{t:'상점에서 약초 사 보기',d:'스톤으로 산다',when:()=>on()&&(S.sh>=ITEM.herb.p||!!S.fl.shp),done:()=>!!S.fl.shp,go:()=>sys(storeWin),b:'menuB',bt:'메뉴',mn:'shop',nb:()=>!moS().shop,at:w=>{if(wT(w)!='상점')return null;const t=qa(w,'.tabs button')[0];if(t&&!t.classList.contains('on'))return[t,'소모품'];const h=w.querySelector('.dt38 .hd b');if(!h||T1(h)!=ITEM.herb.n)return[qa(w,'.i38').find(b=>T1(b).startsWith(ITEM.herb.n)),'약초'];return[qa(w,'.ac button')[0],'사기!']}},
 fly:{t:'새 석상으로 고향에 다녀오기',d:'가 본 마을로 날아갈 수 있다',when:()=>on()&&!!hub()&&moS().fly,done:()=>!!S.fl.gdf,to:()=>flyHere()||frAt()?null:T36.fly.start&&T36.fly.start.npc,walk:()=>stat40(),mp:()=>statR(stat40()),go:()=>{const n=stat40();if(n)talkTo(n)},at:w=>{const h=hub(),r=h&&qa(w,'.flyr').find(r=>T1(r).includes(h.n));return r?[r.querySelector('button'),'고향으로']:null}},
 evt:{t:'이벤트 창 열어 보기',d:'날마다 새로 할 수 있다',when:()=>on()&&moS().event,done:()=>GD39.seen&&$('win').hidden,go:()=>EVB.onclick(),b:'menuB',bt:'메뉴',mn:'event',at:w=>{if(!evOpen())return null;if(!evT)evT=performance.now();if(performance.now()-evT<2200)return[qa(w,'.tabs button'),'날마다 새로 할 수 있다'];GD39.seen=1;return[w.querySelector('.xbtn'),'닫기']},fin:()=>{evT=0}},
 // 불의 이야기 f15 뒤: 이벤트 창의 「도전」에서 한 번 겨루어 본다
 tm:{t:'사냥꾼 파티와 겨루어 보기',d:'우리와 같은 수가 나온다. 져도 잃는 것이 없다',when:()=>on()&&moS().event&&!!window.TM39&&ST40.mile('evt'),done:()=>!!S.fl.tmo,go:()=>sys(async()=>{const G=await eventWin('e');if(G)await evStage(G)}),b:'menuB',bt:'메뉴',mn:'event',at:w=>{if(!evOpen())return null;const t=qt(w,'.tabs button',/^도전/);if(t&&!t.classList.contains('on'))return[t,'도전'];const r=qa(w,'.er').find(r=>/사냥꾼 파티와 겨루기/.test(T1(r)));return r?[r.querySelector('button'),'겨루기']:null}},
 // 불의 이야기 f24 뒤: 모루에게서 장비 강화. f2b 뒤: 결투장
 enh:{t:'장비 한 번 강화해 보기',d:'강화하면 장비가 더 세진다',when:()=>on()&&!!ST40.at()&&ST40.mile('enh')&&(matN('ore')>0||!S.fl.f2o||enhAny()),done:enhAny,pre:()=>ST40.enhGive(),go:()=>{ST40.enhGive();sys(()=>craftWin('모루','enh'))},b:'menuB',bt:'메뉴',mn:'craft',at:w=>{if(wT(w)!='제작')return null;const t=qt(w,'.tabs button',/^강화/);if(t&&!t.classList.contains('on'))return[t,'강화 탭'];const b=qt(w,'.ac button',/^강화/);return b?[b,'강화!']:[qa(w,'.i38')[0],'장비']}},
 duel:{t:'결투장에서 겨루어 보기',d:'다른 사냥꾼과 순위를 겨룬다. 져도 잃는 것이 없다',when:()=>on()&&!!ST40.at()&&moS().duel&&ST40.mile('duel'),done:()=>!!(S.fl.dl&&S.fl.dl.n>0),go:()=>sys(duelWin),b:'menuB',bt:'메뉴',mn:'duel',at:w=>/결투장/.test(wT(w))?[qt(w,'.er button',/^결투/),'결투']:null},
 hg:{t:'첫 사냥터에서 이기기',d:'짐승이 다섯 마리씩 나온다. 져도 잃는 것이 없다',when:()=>on()&&moS().ground&&!!HG38&&hgOK(),done:()=>(S.fl.hgw|0)>0,get hunt(){return hgHere()?1:0},z:()=>S.map,go:()=>{if(hgHere())return;sys(groundGo)},b:'menuB',bt:'메뉴',mn:'ground',nb:()=>!!hgHere(),fin:()=>{if(AQ.on&&hgHere()){aqStop();aqStart()}},at:w=>/사냥터/.test(wT(w))?[qa(w,'.hgg button').find(b=>!b.disabled),'들어가기']:null}});
LRN39.noEnh=()=>on()&&!window.GDOFF&&!!ST40.at()&&!ST40.mile('enh')&&!enhAny();
LRN39.hgOn=()=>on()&&!has('hg')&&!!GD39.cur()&&GD39.cur().k=='hg';
// 자동 진행으로 사냥터에 들어왔으면 거기서도 이어 간다
{const h0=hgEnter;hgEnter=function(id){const w=AQ.on&&LRN39.hgOn(),r=h0.apply(this,arguments);if(w)setTimeout(()=>{if(hgHere()&&!AQ.on&&calm()&&LRN39.hgOn())aqStart()},1500);return r}}
let ttS=null,evT=0,askN=0;for(const k in G)G[k].k=k;
// 등급 설명 카드: 글은 둘만, 다섯 칸 가운데 내 펫의 등급에 테두리. 확률은 말하지 않는다
function gradeCard(w,p){let c=$('gd5');if(c)return c.querySelector('button');c=mkEl('div');c.id='gd5';const g=mkEl('div',null,'g');for(const k of['S','A','B','C','D']){const d=mkEl('div',null,k==grade(p)?'on':'');d.append(gr38(k));g.append(d)}const b=btn('알겠다',()=>{snd('tap');c.remove();GD39.seen=1;const x=$('win').querySelector('.xbtn');if(x)x.click()});c.append(mkEl('p','1레벨 짐승을 잡으면 S, A, B, C, D 가운데 하나가 나온다.'),g,mkEl('p','등급마다 성장률이 다르다. 높을수록 레벨이 오를 때 더 많이 강해진다.'),b);w.append(c);return b}
function ask1(){if($('lf38')||$('got38')||!calm()||performance.now()<askN)return;const a=buddy();if(!a||!CRW.ask1)return;askN=performance.now()+3500;CRW.ask1(a.i,()=>{S.fl.gdr=1;save()})}
LRN39.noask=()=>on()&&!window.GDOFF&&!has('req')&&(ptLock()||!!S.fl.pty);
// 초대를 배우는 동안에는 거절하지 않는다. 배우고 나면 명성에 따른다 (12-31)
LRN39.sure=()=>{const c=on()&&!window.GDOFF&&!has('inv')&&GD39.cur();return!!c&&c.k=='inv'};
// 칭호 탭과 이름 위의 리본, 기술 탭
LRN39.tabs=L=>on()&&!window.GDOFF?L.filter(([k])=>!(k=='tt'&&lock('ttw')&&!(GD39.cur()||{k:''}).k.startsWith('ttw')||k=='sk'&&!S.fl.hs39)):L;LRN39.noTt=()=>on()&&lock('ttw');
/* ----- 차례와 보상 ----- */
const V1=['pat','atk','wep','atk2','arm','stat','sav'],VF=['pat','gwep','wep','atk','garm','arm','atk2','stat','sav'],V3=['rng','skl','auto','cap','grd'];
GD39.L2={'':['aq'],f0:['aq'],f1:VF,f2:['stat','sav'],f3:['sav',...V3],f4:['sav','make'],f5:['sav','shp','elm'],f6:['sav','ttl','ttw'],f7:['sav','acc'],f8:['sav','acc'],b0:V1,b1:['stat',...V3],b2:[],b3:[],b4:['ttl','ttw','acc'],p:['inv','pwin','out','req','sav','fly','evt','tm','enh','duel','hg']};
GD39.rw2={pat:{sh:30},get atk(){return FR39.on()?{sh:30}:{gear:[['wep','club']]}},wep:{item:[['herb',1]]},get atk2(){return FR39.on()?{sh:30}:{gear:[['arm','hide']]}},arm:{item:[['herb',1]]},stat:{sh:50},get rng(){return S.fl.rg2?{}:{sh:30}},sav:{sh:50},shp:{item:[['herb',2]]},elm:{sh:60,item:[['herb',2]]},skl:{item:[['herb',2]]},auto:{sh:50},cap:{item:[['big',1]]},grd:{sh:50},inv:{sh:50},pwin:{item:[['big',1]]},req:{sh:50},out:{sh:30},ttl:{sh:50},ttw:{item:[['tonic',1]]},fly:{sh:100},evt:{sh:100},tm:{sh:100},enh:{item:[['big',2]]},duel:{sh:200},hg:{item:[['big',2]]}};
GD39.po=()=>on()&&!FR39.on()&&!S.fl.rb&&S.q>=3&&(['inv','pwin','out','req','sav','fly','evt','tm','enh','duel','hg'].some(k=>!has(k)&&G[k].when()))&&contOf(contY())==1;
// 다굴은 처음 저절로 나왔을 때 한 줄로 알린다
{const g0=gang;gang=async function(us,t){if(on()&&!S.fl.gdg&&us.some(u=>u.hero)){S.fl.gdg=1;toast(`함께 공격! 순발력이 비슷하면 펫과 같이 친다. 경험치 ×${window.V38&&V38.gangXp||1.2}`,3000)}return g0(us,t)}}
// 기술 배우기는 체력이 조금 준 채로. 파티로 이긴 것을 적는다
{const b0=battle;battle=async function(f,b,o){if(on()&&GD39.is('skl')&&!S.fl.gdk){const h=S.hero;h.hp=Math.min(h.hp,Math.ceil(st(h).mhp*.6));h.ki=100}const n=on()?kids():0,r=await b0(f,b,o);if(n&&r=='win'&&!(o&&o.test)){S.fl.gdp=1;save()}return r}}
// 배우기 전에 사냥꾼을 누르면 인사만 한다
{const t0=CRW.tap;if(t0)CRW.tap=(x,y)=>{if(!lock('inv'))return t0(x,y);const a=CRW.act.filter(a=>a.cx!=null&&Math.abs(x-a.cx)<25&&y-a.cy<10&&y-a.cy>-(a.H||70)).sort((p,q)=>q.cy-p.cy)[0];if(!a)return 0;snd('tap');a.say=[pick(['안녕하세요~','오늘 처음이시죠? 화이팅!','즐거운 사냥 하세요 ㅎㅎ']),performance.now()+2600];return 1}}
/* ----- 메뉴 하나씩 열기 ----- */
const moS=()=>S.fl.mo||(S.fl.mo={}),f0=()=>S.fl.f0|0,step=()=>S.q>3?99:S.q==3?syI():-1,MO=[
 ['craft','제작','재료를 모아 장비를 만든다',()=>FR39.on()?f0()>4||!!S.fl.f0m:S.q>1||S.q==1&&E1()>=3],
 ['shop','상점','스톤으로 산다',()=>!!moS().craft&&(!FR39.on()||f0()>=5)],
 ['chat','채팅·파티','함께 갈 사냥꾼을 찾고 이야기한다',()=>!ptLock()],
 ['event','이벤트','날마다 새로 할 수 있다',()=>!FR39.on()&&step()>=1||ST40.mile('evt')],
 ['ground','사냥터','짐승이 다섯 마리씩 나온다',()=>hgOK()&&!FR39.on()],
 ['duel','결투장','다른 사냥꾼과 겨룬다',()=>!FR39.on()&&step()>=3&&has('evt')||step()>8||ST40.mile('duel')],
 ['market','장터','사냥꾼들과 물건을 사고판다',()=>!FR39.on()&&step()>=4&&has('evt')||step()>8]];
LRN39.open=id=>!on()||window.GDOFF||!MO.some(m=>m[0]==id)||!!moS()[id];
for(const m of MENU38)if(MO.some(q=>q[0]==m.id)){const o=m.on;m.on=()=>(!o||o())&&LRN39.open(m.id)}
// 「장착」을 두 번 누르면 둘째 손이 같은 자리에 생긴 「해제」에 닿아 도로 벗겨지던 것(버그 49)
{let t=0;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#win .ac button');if(!b)return;const q=T1(b),n=performance.now();if(q=='장착')t=n;else if(q=='해제'&&n-t<600){e.stopImmediatePropagation();e.preventDefault()}},true)}
{const m0=$('menuB').onclick;$('menuB').onclick=function(){const r=m0.apply(this,arguments);if(S.fl.mn){delete S.fl.mn;save()}return r}}
// 다른 부족의 마을: 배우기를 모두 마치고 레벨 12 부터. 가 본 마을만 보이게 하면 처음 갈 길이 없었다
const othTr=()=>S.hero.lv>=12&&!ST40.at()&&!FR39.on();
// 석상 창과 가 본 마을은 v38_statue.js
// 사냥터: 처음에는 첫 곳 하나. 이야기가 한 걸음 나아갈 때마다 레벨이 맞는 다음 곳이 하나씩
const hgN=()=>on()&&!window.GDOFF?Math.max(1,S.fl.hgo|0):99,prog=()=>[S.q,S.ch,S.q==3?syI():0,S.fl.n4|0,S.fl.s5|0].join();
{const w0=groundWin;groundWin=function(){const r=w0.apply(this,arguments);if(hgN()<99){const g=$('win').querySelector('.hgg');if(g)[...g.children].forEach((e,i)=>{if(i>=hgN())e.remove()})}return r}}
/* ----- 살피기 ----- 0.4초마다 */
let pg='';
setInterval(()=>{try{if(!S||!S.fl)return;$('ui').classList.toggle('nc39',on()&&!window.GDOFF&&!LRN39.open('chat'));let d=$('menuB').querySelector('.mdot');const w=on()&&!!S.fl.mn;if(w&&!d){d=mkEl('i',null,'mdot');$('menuB').append(d)}if(d)d.hidden=!w;
 {const c=$('b0');let e=c&&c.querySelector('.mdot');const t=on()&&!!S.fl.ntt&&has('ttw');if(t&&!$('win').hidden&&$('win').querySelector('.tg38')&&!S.fl.ntn)delete S.fl.ntt;if(c&&t&&!e){e=mkEl('i',null,'mdot');c.append(e)}if(e)e.hidden=!t||S.hero.pts>0;if(window.PTDOT)PTDOT()}
 if(!on()||window.GDOFF)return;
 if($('gd5')&&$('win').hidden)$('gd5').remove();
 const fr=MAPS[S.map]&&MAPS[S.map].fr39;if(fr&&TR39[fr]){const V=S.fl.vt39||(S.fl.vt39={});if(!V[TR39[fr].id])V[TR39[fr].id]=1;if(!FR39.on()&&S.fl.tr==fr&&S.map==TR39[fr].vm&&moS().fly&&!S.fl.gdf){S.fl.gdf=1;save()}}
 if(!calm()||$('bg39')||BQ.length||document.getElementById('nw38'))return;
 for(const[id,n,t,c]of MO)if(!moS()[id]&&c()){moS()[id]=1;S.fl.mn=1;S.fl.mnl=[...(S.fl.mnl||[]),id];save();const m=MENU38.find(m=>m.id==id);if(m&&id!='chat')LRN39.show({h:'새 메뉴가 열렸다!',ic:()=>uiIco(UISK['menu_'+id]?'menu_'+id:m.ic,'',78),t:n,d:t});break}
 if(!moS().fly&&!FR39.on()&&S.q>=3&&!ST40.at())moS().fly=1;
 if(moS().fly&&othTr()&&!S.fl.trv){S.fl.trv=1;save();toast('이제 새 석상에서 다른 부족의 마을에도 갈 수 있다.',3600)}
 if(moS().ground&&has('hg')&&hgOK()){const p=prog();if(!S.fl.hgo){S.fl.hgo=1;S.fl.hgp=p;save()}else if(p!=S.fl.hgp){const q=HGL[S.fl.hgo];if(q&&S.hero.lv>=q.lv[0]){S.fl.hgp=p;S.fl.hgo++;S.fl.mn=1;S.fl.mnl=[...(S.fl.mnl||[]),'ground'];save();toast(`새 사냥터 「${q.n}」에 갈 수 있다. (메뉴 → 사냥터)`,3600)}}}}catch(e){console.warn('learn',e)}},400);
// 예전의 「사냥터가 열렸다」 알림은 배우기 전에는 띄우지 않는다 (hgs 에 알린 레벨을 적어 두면 뜨지 않는다)
{const i0=idle;idle=function(){if(on()&&!window.GDOFF&&S.hero)S.fl.hgs=999;return i0()}}
/* ----- 퀘스트 창의 「배우기」 ----- 끝낸 것은 체크, 지금 할 것은 밝게, 다음 것은 이름만 */
const ptOld=()=>!S.fl.pty&&(has('inv')||!ptLock()),past=n=>!FR39.on()&&S.q>=3||f0()>=n,Q17=[['첫 벗','펫은 늘 함께 싸운다',()=>has('pat')],['첫 사냥','무기는 공격력을 올린다',()=>has('wep')],['짐승 더 이기기','방어구는 방어력을 올린다',()=>has('arm')],['강해지기','레벨이 오르면 점수를 받는다',()=>has('stat')],['마을의 새 석상','쓰러지면 저장한 마을로 돌아온다',()=>has('sav')||!!S.fl.sv],['지킴이의 부탁','반지를 끼면 기술이 생긴다',()=>has('skl')],['셋을 모으는 부탁','켜 두면 알아서 공격한다',()=>has('auto')],['새 벗 잡기','체력을 줄이면 잘 잡힌다',()=>has('cap')],['펫 등급 보기','같은 펫도 등급이 다르다',()=>has('grd')],['장인의 가르침','재료를 모아 만든다',()=>has('make')||past(5)||S.q==1&&E1()>=3],['상점에서 사기','스톤으로 산다',()=>has('shp')||past(6)],['원소의 힘겨루기','이기는 원소를 치면 더 아프다',()=>has('elm')||past(6)],['중간 보스','체력을 채우고 만나자',()=>past(6)||S.q==1&&E1()>=4],['첫 칭호','달면 능력치가 오른다',()=>has('ttw')||!!S.fl.ttl],['굴의 보스','장신구를 얻는다',()=>has('acc')||!!S.hero.acc],['함께 갈 사람','여럿이 치면 더 세다',()=>has('pwin')||ptOld()],['파티에서 내보내기','언제든 내보낼 수 있다',()=>has('out')||ptOld()],['먼저 온 신청','싫으면 거절해도 된다',()=>has('req')||ptOld()],['돌바람 마을로','가 본 마을만 갈 수 있다',()=>has('fly')||!S.fl.tr&&S.q>=3],['돌바람의 첫 퀘스트','날마다 새로 할 수 있다',()=>has('evt')],['첫 사냥터','다섯 마리씩 나온다',()=>has('hg')]];
// 새 칭호(버그목록 10번): 칭호를 배운 뒤에 능력치가 붙은 업적을 이루면 화면 위에 짧게 알리고 캐릭터 단추에 노란 점. 이벤트 메뉴가 열리기 전에는 「이벤트에서 보상을 받자」를 말하지 않는다(보상은 그대로 남아 있다)
{const a0=achNew;achNew=function(){const L=a0();if(!on()||window.GDOFF||!L.length)return L;const T=L.filter(a=>titleBonus(a[0]));if(T.length&&has('ttw')){S.fl.ntt=1;S.fl.ntn=[...(S.fl.ntn||[]),...T.map(a=>a[1])].slice(-12);setTimeout(()=>toast('새 칭호: '+T.map(a=>a[1]).join(', '),2600),900)}return LRN39.open('event')?L:[]}}
LRN39.list=()=>Q17.map(([n,d,f])=>[n,!!f()]);LRN39.tab=()=>on()&&!window.GDOFF&&Q17.some(q=>!q[2]());
LRN39.draw=box=>{let cur=1;Q17.forEach(([n,d,f],i)=>{const ok=f(),now=!ok&&cur;if(now)cur=0;const r=mkEl('div',null,'ln39'+(ok?' dn':now?' on':''));r.append(mkEl('i',ok?'✔':now?'▶':String(i+1)),mkEl('span',n));if(now){r.append(mkEl('small',d));setTimeout(()=>r.scrollIntoView({block:'center'}),40)}box.append(r)})};
}
