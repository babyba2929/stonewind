// 쓰러진 뒤(추가할 일 0-45, 0-47~0-50): 누운 펫, 내가 쓰러져도 파티가 이어 싸우기, 멀리 날아가기. NA=1 로 돌린다. 화면 /tmp/sw/fl_*.png. ONLY=lie,go,fly
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x===''?'':JSON.stringify(x));if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/fl_${n}.png`}),ON=k=>!process.env.ONLY||process.env.ONLY.includes(k);
 await L.start(ev,W,{k:'a',i:3,lv:34,wep:'moonblade',arm:'galeplate'});
 await ev(()=>{for(const q of GD39.L2.p)S.fl.gd[q]=1;window.__t=[];const t0=toast;toast=function(m){__t.push(m);return t0.apply(this,arguments)};window.__log=[];const m0=msg;msg=function(s,ms){__log.push(s);return m0(s,ms)};const k0=talk;talk=function(l){__log.push(...l);return k0(l)};S.sh=5000});
 const go=(o={})=>ev(o=>{const Q={n:3,hp:8,atk:.05,id:'mungsil_w',cr:[],pets:['neukdae_f','mungsil_a'],o:{},...o};S.pets=Q.pets.map(k=>mk(k,34));if(S.pets[0])S.pets[0].fgt=1;S.fl.rl={g:3,t:9};S.ride=!!Q.ride;S.act=Q.ride?1:0;S.fl.cr={ps:Q.cr.map(i=>[i,0,400,0,99]),d:Math.floor(Date.now()/864e5)};hud();healAll();S.ao.bt=Q.auto?1:0;__log.length=__t.length=0;const f=[];for(let i=0;i<Q.n;i++){const m=mk(Q.id,30);m.w=1;m.t={hp:Q.hp,atk:Q.atk};m.hp=st(m).mhp;f.push(m)}window.__r=null;battle(f,!!Q.boss,Q.o).then(r=>window.__r=r)},o),
  cmd=async(k=300)=>{for(let i=0;i<k;i++){if(await ev(()=>!!(B&&pending&&pending.classList.contains('cmd'))))return 1;if(await ev(()=>!B))return 0;await ev(()=>{if(resShut)resShut(1)});await W(60)}return 0},
  turn=async(n=1)=>{const r=await ev(()=>B?B.round:0);for(let i=0;i<500&&await ev(([r,n])=>!!B&&B.round<r+n,[r,n]);i++){await L.hand(ev);await W(50)}},
  quit=async(win=1)=>{if(win)await ev(()=>{for(const f of B?B.foes:[])f.hp=Math.min(f.hp,1)});for(let i=0;i<900&&await ev(()=>!!B||window.__r==null||!!resShut||!$('win').hidden||!!pending);i++){await L.hand(ev);await ev(()=>{if(resShut)resShut(1);if(!B&&pending&&pending.children[0])pending.children[0].click();if(!B&&!$('win').hidden){const x=$('win').querySelector('.xbtn');x&&x.click()}});await W(60)}await W(900);return ev(()=>[__r,S.hero.hp,S.map,S.ao.bt,AQ.on])};
 if(ON('lie')){
  await go({cr:[8,4],n:3});await cmd();await ev(()=>{B.pets[0].hp=0;bx(B.pets[0]).dt=now();B.ex[0].pet.hp=0;bx(B.ex[0].pet).dt=now()});await W(300);await sh('lie0');await W(1700);await sh('lie1');
  ck('펫 둘이 누워 있다',await ev(()=>B.ly45.length)==2);ck('누운 펫은 고를 수 없다',await ev(()=>bAl().every(u=>u.hp>0)));
  await turn();await cmd();await W(300);ck('다음 차례에도 누워 있다',await ev(()=>B.ly45.length==2&&!B.pets.length));
  await ev(()=>{const b=[...pending.children].find(b=>/교체/.test(b.textContent));b&&b.click()});await W(300);await ev(()=>{pending&&pending.children[0].click()});await turn();await cmd();await W(900);await sh('lie2');ck('새 펫이 나서고 누운 펫은 비켜 있다',await ev(()=>B.pets.length==1&&B.ly45.some(q=>Math.hypot(q.ox,q.oy)>15)),await ev(()=>[B.pets.length,B.ly45.map(q=>[q.ox,q.oy])]));
  const u=await ev(()=>{const a=B.ex[0].pet;return[FL45.up(a,40),a.hp,B.ly45.length,bAl().includes(a)]});ck('되살리는 길(검사만)',u[0]&&u[1]==40&&u[2]==1&&u[3],u);await W(600);await sh('lie3');ck('일어난 펫이 싸운다',await(async()=>{await turn();return ev(()=>!!B)})());await quit();
  }
 if(ON('pic')){// 그림이 없는 펫과 탄 펫
  await go({cr:[],pets:['brownboar','mungsil_a']});await cmd();await ev(()=>{B.pets[0].hp=0;bx(B.pets[0]).dt=now()});await W(1900);await sh('lie4');await quit();
  await go({pets:['neukdae_f','lion_green'],ride:1});await cmd();const rd=await ev(()=>{const m=B.rp;if(!m)return'안 탔다';m.hp=0;rideOff(m);return 1});await W(1900);await sh('lie5');ck('탔다가 쓰러진 펫도 눕는다',rd==1&&await ev(()=>B.ly45.length)==1,rd);await quit();
  for(const k of['wyvern','ruby_frill','ruby_cragdragon','mammoth']){await go({pets:[k]});await cmd();await ev(()=>{B.pets[0].hp=0;bx(B.pets[0]).dt=now()});await W(1900);await sh('pic_'+k);await quit()}}
 if(ON('go')){
  // 파티가 이긴다
  await go({cr:[8,4],auto:1,hp:2});await cmd(8);await W(1500);await ev(()=>{S.hero.hp=0;bx(S.hero).dt=now();B.man=0});for(let i=0;i<60&&!await ev(()=>!!$('gv47'));i++)await W(50);await sh('go1');ck('「마을로 돌아가기」가 보이고 명령은 없다',await ev(()=>!!$('gv47')&&!(pending&&pending.classList.contains('cmd'))));
  const t0=Date.now(),r=await quit(0);ck('파티가 이기면 이긴 것, 체력 1, 그 자리, 자동은 꺼진다',r[0]=='win'&&r[1]==1&&!r[3]&&!r[4],r);ck('단추가 사라진다',await ev(()=>!$('gv47')));ck('캄캄해졌다고 하지 않는다',!await ev(()=>__log.some(s=>/캄캄/.test(s))));
  // 손으로 하던 중에도 펫이 저절로 친다
  await go({cr:[8],hp:3});await cmd();await ev(()=>{const b=pending.children[2];S.hero.hp=1;for(const f of B.foes)f.t={...f.t,atk:3}});await turn();await ev(()=>{for(const f of B?B.foes:[])f.t={...f.t,atk:.01}});const hp0=await ev(()=>B&&S.hero.hp);if(hp0)await ev(()=>{S.hero.hp=0});await turn(2);ck('내가 누운 뒤에도 차례가 이어진다(수동)',await ev(()=>!B||B.round>2),await ev(()=>B&&[B.round,S.hero.hp]));await sh('go2');
  // 되살아나면 다시 명령
  if(await ev(()=>!!B)){await ev(()=>FL45.up(S.hero,50));ck('체력을 주면 다음 차례부터 명령을 받는다',await cmd()==1&&await ev(()=>!$('gv47')));}await quit();
  // 마을로 돌아가기
  await go({cr:[8],hp:30});await cmd();await ev(()=>{S.hero.hp=0;const b=[...pending.children].find(b=>/방어/.test(b.textContent));b.click()});for(let i=0;i<60&&!await ev(()=>!!$('gv47'));i++)await W(50);await ev(()=>$('gv47').click());const g=await quit(0);ck('누르면 진다',g[0]=='lose'&&await ev(()=>__log.some(s=>/캄캄/.test(s))),g);
  // 파티원이 모두 쓰러지면 진다(펫만 남아도)
  await go({cr:[8],hp:30});await cmd();await ev(()=>{S.hero.hp=0;B.ex[0].u.hp=0;const b=[...pending.children].find(b=>/방어/.test(b.textContent));b.click()});const q=await quit(0);ck('파티원이 모두 쓰러지면 진다',q[0]=='lose',q);
  await go({cr:[],hp:30});await cmd();await ev(()=>{S.hero.hp=0;const b=[...pending.children].find(b=>/방어/.test(b.textContent));b.click()});const s=await quit(0);ck('혼자면 전처럼 진다',s[0]=='lose',s)}
 if(ON('fly')){
  const lim=await ev(()=>{const o=[];const t=mk('mungsil_w',30);t.w=1;t.hp=st(t).mhp;B={foes:[t],boss:false,opt:{},pets:[],ex:[],test:0,ft:[],fx:[]};const h=S.hero,m=st(h).mhp,M=st(t).mhp;const f=(u,d,g)=>{bx(u).guard=g;B.fl45=null;u.hp=5;flyHp(u,d);const r=FL45.flown(u);bx(u).guard=0;return r};o.push(f(h,m*1.15),f(h,m*1.25),f(h,m*1.5,1),f(h,m*1.65,1),f(t,M*1.4),f(t,M*1.55),f(t,M*1.9,1),f(t,M*2.05,1));B.boss=true;o.push(f(t,M*3));B=null;h.hp=m;FL45.GO.out.clear();return o.map(Number).join('')});ck('기준: 우리 1.2/1.6, 짐승 1.5/2, 보스는 아니다',lim=='010101010',lim);
  // 내 펫이 날아간다
  await go({cr:[],hp:30,auto:0});await cmd();await ev(()=>{const t=B.pets[0];window.__p=t;const f=B.foes[0];t.hp=3;hit(f,t,4000)});await W(700);await sh('fly1');await W(250);await sh('fly2');await W(350);await sh('fly3');await W(900);ck('눕지 않고 사라진다',await ev(()=>FL45.flown(__p)&&!(B.ly45||[]).some(q=>q.u==__p)),await ev(()=>__log.slice(-1)));
  const r=await quit();await W(600);ck('전투 뒤: 체력 1, 대기, 저절로 정하지 않는다',await ev(()=>__p.hp==1&&__p.rst==1&&!__p.fgt&&!batPet()),await ev(()=>[__p.hp,__p.rst,__p.fgt,S.pets.indexOf(batPet())]));ck('알려 준다',await ev(()=>__t.some(s=>/대기 중/.test(s))),await ev(()=>__t));ck('펫 단추의 빨간 점',await ev(()=>{const d=document.querySelector('#b2 .rs45');return d&&!d.hidden}));await sh('rest');
  await ev(()=>{S.ao.bt=1;healAll();const m=mk('mungsil_w',20);m.w=1;m.t={hp:.1,atk:.05};m.hp=1;window.__r=null;battle([m],false,{}).then(r=>window.__r=r)});await W(900);ck('펫 없이 혼자 싸운다',await ev(()=>!B||!B.pets.length),await ev(()=>B&&[B.pets.map(nm),B.pmax,S.pets.map(p=>[p.fgt,p.rst,p.hp]),S.ride]));const k=await quit();ck('막히지 않는다',k[0]=='win',k);
  await ev(()=>{sys(petMenu)});await W(500);await ev(()=>$('win').querySelector('.pr38').click());await W(200);await sh('petwin');ck('펫 창에 「대기」',await ev(()=>/대기/.test($('win').innerText)));await ev(()=>{[...$('win').querySelectorAll('button')].find(b=>/전투에 내보내기/.test(b.textContent)).click()});await W(200);ck('내보내면 풀린다',await ev(()=>!S.pets.some(p=>p.rst)&&!!batPet()));await ev(()=>$('win').querySelector('.xbtn').click());await W(300);
  // 짐승이 날아간다: 전투가 길어지지 않는다
  for(const at of[0,1]){await go({n:3,hp:.05,auto:1});await ev(a=>{V38.fly43.foe=a?1.5:1e9},at);const t=Date.now();let sn=0;while(await ev(()=>window.__r==null)){await ev(()=>{if(resShut)resShut(1)});if(at&&!sn&&await ev(()=>B&&B.fl45&&B.fl45.size)){sn=1;await W(330);await sh('beast')}await W(40)}console.log(at?'  날아갈 때':'  안 날아갈 때',((Date.now()-t)/1000).toFixed(1)+'초');await quit(0)}
  // 내가 날아간다: 파티가 있어도 진다
  await go({cr:[8],hp:30});await cmd();await ev(()=>{const f=B.foes[0];S.hero.hp=3;window.__sh=S.sh;const b=[...pending.children].find(b=>/방어/.test(b.textContent));const h0=foeTg;const o=S.hero;for(const q of B.foes)q.t={...q.t,atk:60};foeTg===h0;B.pets.length=0;b.click()});for(let i=0;i<200&&!await ev(()=>B&&FL45.flown(S.hero));i++)await W(40);await W(420);await sh('me');const z=await quit(0);ck('내가 날아가면 바로 진다',z[0]=='lose'&&await ev(()=>__log.some(s=>/멀리 날아가 버렸다/.test(s))&&S.sh==__sh),[z,await ev(()=>__log.slice(-4))])}
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
