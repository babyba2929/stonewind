// 전투 화면 비우기(추가할 일 0-55 ~ 0-59): 설명 칸, 위쪽 한 줄, 누운 나, 경험치, 그 자리에서 일어나기. NA=1 로 돌린다. 화면 /tmp/sw/cl_*.png. ONLY=log,down,xp,stay,far
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x===''?'':JSON.stringify(x));if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/cl_${n}.png`}),ON=k=>!process.env.ONLY||process.env.ONLY.split(',').includes(k);
 await L.start(ev,W,{k:'a',i:3,lv:34,wep:'moonblade',arm:'galeplate'});
 await ev(()=>{for(const q of GD39.L2.p)S.fl.gd[q]=1;window.__n=[];const q0=QT56.say;S.sh=5000;S.inv.herb=9;
  // 위쪽 한 줄을 모은다
  setInterval(()=>{const t=QT56.on();if(t&&__n[__n.length-1]!=t)__n.push(t)},30);
  // 전투 중에 설명 칸이 보인 적이 있나
  window.__dlg=[];setInterval(()=>{if(B&&!B.won&&getComputedStyle($('dlg')).display!='none'&&!$('dlg').hidden){const t=$('log').innerText;if(__dlg[__dlg.length-1]!=t)__dlg.push(t)}},30);
  window.__x=[];const r0=resultWin;resultWin=function(o){const r=r0.apply(this,arguments);__x.push([...(o.xs||[]).map(([n,x])=>[n,x])]);return r};setInterval(()=>{const e=document.querySelector('.rs38');if(e&&__x[__x.length-1]!=e.innerText)__x.push(e.innerText)},30)});
 const go=(o={})=>ev(o=>{const Q={n:3,hp:8,atk:.05,id:'mungsil_w',cr:[],pets:['neukdae_f','mungsil_a'],o:{},map:'ai_hill',...o};if(Q.at){S.map=Q.map;S.x=S.fx=Q.at[0];S.y=S.fy=Q.at[1]}S.pets=Q.pets.map(k=>mk(k,34));if(S.pets[0])S.pets[0].fgt=1;S.fl.rl={g:3,t:9};S.ride=!!Q.ride;S.act=Q.ride?1:0;S.fl.cr={ps:Q.cr.map(i=>[i,0,400,0,99]),d:Math.floor(Date.now()/864e5)};hud();healAll();S.ao.bt=Q.auto?1:0;__n.length=__dlg.length=__x.length=0;const f=[];for(let i=0;i<Q.n;i++){const m=mk(Q.id,Q.lv||30);m.w=1;m.t={hp:Q.hp,atk:Q.atk};m.hp=st(m).mhp;f.push(m)}window.__r=null;battle(f,!!Q.boss,Q.o).then(r=>window.__r=r)},o),
  cmd=async(k=300)=>{for(let i=0;i<k;i++){if(await ev(()=>!!(B&&pending&&pending.classList.contains('cmd'))))return 1;if(await ev(()=>!B))return 0;await W(50)}return 0},
  press=t=>ev(t=>{const b=[...(pending?pending.children:[])].find(b=>new RegExp('^'+t).test(b.textContent));if(b)b.click();return!!b},t),
  tgt=()=>ev(()=>{if(B&&B.tg&&pending&&pending.tgb&&pending.tgb.length)pending.tgb[0].click();else if(B&&B.tg&&pending)pending.children[0].click()}),
  done=async()=>{for(let i=0;i<900&&await ev(()=>!!B||window.__r==null||!!resShut||!$('win').hidden||!!pending);i++){await L.hand(ev);await ev(()=>{if(resShut)resShut(1);if(!B&&pending&&pending.children[0])pending.children[0].click();if(!B&&!$('win').hidden){const x=$('win').querySelector('.xbtn');x&&x.click()}});await W(60)}await W(600);return ev(()=>[__r,S.hero.hp,S.map,S.x,S.y,S.ao.bt,AQ.on,S.safe])};
 if(ON('log')){
  await go({n:2,hp:1,atk:.3});await cmd();ck('도감, 캐릭터, 가방, 펫 단추는 없고 자동만',await ev(()=>[...$('lkb38').children].filter(b=>getComputedStyle(b).display!='none'&&!b.hidden).map(b=>b.id).join())=='auto');
  await press('공격');await W(200);await sh('tg');await tgt();await cmd();await press('방어');await cmd();
  await press('포획');await W(200);await tgt();await W(900);await cmd();await ev(()=>{for(const f of B.foes)f.hp=1});await done();
  const d=await ev(()=>[__dlg,__n]);ck('전투 중에 설명 칸이 한 번도 안 보인다',!d[0].length,d[0]);ck('위쪽 한 줄: 포획 결과',d[1].some(t=>/^포획 (실패|성공)!/.test(t)),d[1]);
  // 도망
  await go({n:1,hp:5});for(let i=0;i<8&&await cmd();i++){await press('도망');await W(700)}await done();ck('위쪽 한 줄: 도망',await ev(()=>__n.some(t=>/^도망쳤다|도망치지 못했다/.test(t))),await ev(()=>__n));
  // 기술 이름, 기력 모자람
  await go({n:2,hp:9});await cmd();await ev(()=>{S.hero.ki=100;S.hero.hp=Math.round(S.hero.hp*.5)});await press('기술');await W(300);await sh('skill');await ev(()=>{pending.children[0].click()});await W(200);await tgt();await W(700);await sh('name');await cmd();ck('위쪽 한 줄: 기술 이름',await ev(()=>__n.length>0),await ev(()=>__n));
  // 독: 걸리고 풀린다
  await ev(()=>{__n.length=0;const q=SFX.poison.p;SFX.poison.p=9;return bFx(B.foes[0],S.hero,'poison').then(()=>{SFX.poison.p=q;sfx(S.hero).poison=1})});ck('독에 걸린 것이 보인다',await ev(()=>__n.some(t=>/독에 걸렸다/.test(t))),await ev(()=>__n));await press('방어');await cmd();await press('방어');await W(900);await cmd();ck('독이 풀린 것이 보인다',await ev(()=>__n.some(t=>/독이 풀렸다/.test(t))),await ev(()=>__n));
  await ev(()=>{for(const f of B.foes)f.hp=1});await done();ck('이때도 설명 칸은 안 보인다',!await ev(()=>__dlg.length),await ev(()=>__dlg));
  // 이긴 뒤의 이야기 말은 보인다
  await ev(()=>{window.__say=0});await go({n:1,hp:.01,o:{}});await done()}
 if(ON('down')){
  await go({cr:[8,4],hp:2,auto:1});await cmd(8);await W(1200);await ev(()=>{S.hero.hp=0;bx(S.hero).dt=now();B.man=0});await W(1500);await sh('lie');ck('단추가 없다',await ev(()=>!$('gv47')&&![...document.querySelectorAll('#ui button')].some(b=>/마을로 돌아가기/.test(b.textContent)&&b.offsetWidth)));
  const r=await done();ck('파티가 이기면 끝난다, 체력 1, 자동 꺼짐',r[0]=='win'&&r[1]==1&&!r[5],r);ck('나는 경험치가 없고 「쓰러짐」',await ev(()=>{const q=__x.find(x=>Array.isArray(x)),t=__x.filter(x=>typeof x=='string').join(' ');return q[0][1]===0&&/쓰러짐/.test(t)}),await ev(()=>__x));
  // 서로 거의 못 다치는 싸움도 끝난다
  for(const[n,hp,atk]of[['짐승이 아주 질기고 약할 때',60,.001],['짐승이 질기고 셀 때',60,1.2]]){await go({cr:[8],hp,atk,n:2,auto:1});await cmd(8);await W(600);await ev(()=>{S.hero.hp=0;bx(S.hero).dt=now();for(const p of B.pets)p.hp=0;S.bs=2});const t=Date.now();let rd=0;for(let i=0;i<4000&&await ev(()=>window.__r==null);i++){rd=await ev(()=>B?B.round:0)||rd;await ev(()=>{if(resShut)resShut(1)});await W(50)}ck(`갇히지 않는다(${n})`,await ev(()=>window.__r!=null),[await ev(()=>__r),rd+'차례',Math.round((Date.now()-t)/1000)+'초']);await ev(()=>{S.bs=1});await done()}}
 if(ON('xp')){
  await go({n:3,hp:.3,auto:1});await ev(()=>{window.__h=[S.hero.xp,S.hero.lv]});await cmd(6);for(let i=0;i<200&&!await ev(()=>B&&B.foes.some(f=>f.hp<=0));i++)await W(30);await ev(()=>{if(B){B.pets[0].hp=0;bx(B.pets[0]).dt=now()}});const r=await done();const x=await ev(()=>__x.find(x=>Array.isArray(x)));ck('쓰러진 펫은 0, 서 있는 나는 받는다',r[0]=='win'&&x&&x[0][1]>0&&x.some(q=>q[1]===0),x);ck('결과 창에 「쓰러짐」',await ev(()=>__x.some(x=>typeof x=='string'&&/쓰러짐/.test(x))));
  await go({n:2,hp:.3,auto:1,ride:1,pets:['neukdae_f','lion_green']});await cmd(6);await ev(()=>{if(B&&B.rp){const m=B.rp;m.hp=0;rideOff(m)}});await done();const y=await ev(()=>__x.find(x=>Array.isArray(x)));ck('탔다가 쓰러진 펫도 0',y&&y.length==3&&y[2][1]===0&&y[0][1]>0,y)}
 if(ON('stay')){
  await go({map:'ai_hill',at:[20,20],n:3,hp:5,atk:1});await cmd();await ev(()=>{window.__at=[S.map,S.x,S.y,S.sh]});await ev(()=>{S.hero.hp=1;B.pets[0].hp=1;for(const f of B.foes)f.t={...f.t,atk:1};Object.assign(V38.fly43,{us:1e9})});
  for(let i=0;i<400&&await ev(()=>!!B&&S.hero.hp>0);i++){await L.hand(ev);await W(50)}for(let i=0;i<60&&!await ev(()=>/캄캄/.test($('log').innerText));i++)await W(50);await W(120);await sh('dark');ck('「눈앞이 캄캄해졌다…」는 대화창 모양으로',await ev(()=>getComputedStyle($('dlg')).display!='none'));
  for(let i=0;i<100&&await ev(()=>window.__r==null);i++)await W(60);await W(700);const r=await ev(()=>[__r,S.hero.hp,S.map,S.x,S.y,S.ao.bt,S.safe,S.sh,mode,!!pending]);ck('그 자리에서 체력 1로',r[0]=='lose'&&r[1]==1&&r.slice(2,5).join()==(await ev(()=>__at.slice(0,3))).join()&&!r[5]&&r[6]>=20&&r[7]==await ev(()=>__at[3])&&r[8]=='map'&&!r[9],r);await sh('stay');
  ck('쓰러진 펫도 체력 1',await ev(()=>S.pets[0].hp)==1,await ev(()=>S.pets.map(p=>p.hp)));
  // 날아가면 마을로
  await ev(()=>{Object.assign(V38.fly43,{us:.5})});await go({map:'ai_hill',at:[20,20],n:3,hp:5,atk:30});await cmd();await ev(()=>{S.hero.hp=3;B.pets[0].hp=1});for(let i=0;i<400&&!await ev(()=>!B&&/석상 앞/.test($('log').innerText));i++){await L.hand(ev);await W(50)}await W(900);await sh('fly');const t9=await ev(()=>$('log').innerText);await done();const f=[...await ev(()=>[__r,S.hero.hp,S.map]),t9];ck('날아가면 석상의 마을',f[0]=='lose'&&/_vil$/.test(f[2])&&f[1]>1&&/석상 앞/.test(f[3]),f);
  // 이야기의 싸움: 이야기가 부르는 그대로
  for(const ty of['boss','waves','hunter']){await ev(()=>{Object.assign(V38.fly43,{us:1e9});S.ao.bt=1});const q=await ev(ty=>{const E=ST40.a,Q=E.L.find(q=>q.ty==ty&&!q.lose);if(!Q)return'없다';S.fl.w2=E.L.indexOf(Q);S.fl.w2s=1;S.fl.w2p=0;S.map=Q.z;const M=MAPS[Q.z],b=M.npcs.find(n=>!(n.hide&&n.hide())&&(n.mon||n.p)&&ty!='waves');const c=b?landN(M,Math.round(b.x),Math.round(b.y)):[20,20];window.__b0=b?[b.n,b.x,b.y]:0;S.x=S.fx=c[0];S.y=S.fy=c[1];window.__at=[S.map,S.x,S.y];healAll();mode='talk';ui();window.__r=null;const a0=Q;(async()=>{const s=st;S.hero.hp=1;const P=S.pets.map(p=>p.hp);const r=await(async()=>{const iv=setInterval(()=>{if(B){S.hero.hp=Math.min(S.hero.hp,1);for(const p of B.pets)p.hp=Math.min(p.hp,1);for(const f of B.foes){f.t={...f.t,atk:3};f.hp=Math.max(f.hp,st(f).mhp*.9)}for(const e of B.ex){e.u.hp=Math.min(e.u.hp,1)}}},100);try{return await E.bout[ty](Q)}finally{clearInterval(iv)}})();window.__r=r?'win':'lose';mode='map';ui();idle()})();return Q.id;function landN(M,x,y){for(let r=1;r<6;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(okT(M,x+a,y+b))return[x+a,y+b];return[x,y]}},ty);
   for(let i=0;i<700&&await ev(()=>window.__r==null);i++){await L.hand(ev);await W(60)}await W(2200);const r=await ev(()=>[__r,S.map,S.x,S.y,__at,S.hero.hp,mode,!!pending,S.safe,__b0]);ck(`이야기 ${ty}(${q}): 그 땅에 남아 걸을 수 있다`,r[0]=='lose'&&r[1]==r[4][0]&&Math.abs(r[2]-r[4][1])<8&&Math.abs(r[3]-r[4][2])<8&&r[6]=='map'&&!r[7]&&await ev(()=>okT(MAPS[S.map],S.x,S.y)),r)}}
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
