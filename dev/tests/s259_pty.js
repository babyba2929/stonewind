// 파티는 센 보스에게 막혔을 때(할 일 0-22). NA=1. HM=e,a,w,f  길 P=lose,win  화면 /tmp/sw/pt_*.png
// lose: 첫 큰 보스에게 진다 → 권하는 말 → 손가락 → 초대 → 메뉴 → 함께 이긴다 → 헤어지는 말 → 내보내기 → 이야기가 하나 나아간 뒤 신청.  win: 혼자 이긴다 → 초대 → 들판에서 함께 → 내보내기
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x===''?'':JSON.stringify(x));if(!v)bad.push(n)},Z=process.env.VW||932;
 for(const k of(process.env.HM||'e,a,w,f').split(','))for(const P of(process.env.P||'lose,win').split(',')){const T=k+' '+P+': ',sh=n=>p.screenshot({path:`/tmp/sw/pt_${k}_${P}_${n}_${Z}.png`});
  await L.start(ev,W,{k,...(k=='f'?{hat:'horn'}:{home:1}),i:0,lv:20,wep:'fangblade',arm:'drakemail',acc:'fern'});
  await ev(k=>{const F=S.fl,E=ST40.home(k);for(const q of GD39.L2.p)F.gd[q]=1;for(const q of['inv','pwin','out','req'])delete F.gd[q];for(const q of['pty','ptt','ptb','ptq','ptb0','gdo','gdp','gdr'])delete F[q];delete F.mo.chat;F.cr={ps:[],d:Math.floor(Date.now()/864e5)};F[E.K]=E.D.list.findIndex(q=>q.id==PB40[k]);F[E.K+'s']=1;F[E.K+'p']=0;F.atkm=1;save();hud();idle();aqUI();window.__said=[];if(!window.__ts){window.__ts=1;const t0=talk;talk=async function(l){for(const s of l)__said.push(s);return t0(l)}}},k);await W(700);
  ck(T+'전에는 파티에 관한 것이 없다',await ev(()=>!MENU38.find(m=>m.id=='chat').on()&&$('ui').classList.contains('nc39')&&LRN39.noask()&&!GD39.now()),await ev(()=>[goal(),(GD39.now()||{}).txt]));
  const set=v=>ev(([v,k])=>{const Q=ST40.home(k).D.list.find(q=>q.id==PB40[k]);if(!window.__b0)window.__b0={};const b=__b0[k]=__b0[k]||{...Q.b};Q.b.hp=v?b.hp*.06:b.hp*9;Q.b.atk=v?b.atk*.1:b.atk*40},[v,k]);
  // 손가락을 따라가며 until 까지
  const run=async(until,ms,o={})=>{const t0=Date.now(),seen=[];while(Date.now()-t0<ms){await W(90);if(await ev(c=>!!eval(c),until))return{ok:1,seen};const s=await ev(()=>{const m=$('gd39'),r=m&&!m.hidden?m.getBoundingClientRect():null;return{b:!!B,pd:!!pending,on:AQ.on,f:r?[r.left+r.width/2,r.top+(m.classList.contains('mn')?r.height*.12:r.height/2),m.querySelector('b').textContent]:null,lf:!!$('lf38'),md:mode}});
    if(s.b){await L.hand(ev);continue}if(s.f&&!(await ev(()=>!!$('bg39')))){if(seen[seen.length-1]!=s.f[2]){seen.push(s.f[2]);await sh('f'+seen.length)}await p.touchscreen.tap(s.f[0],s.f[1]);await W(260);continue}
    if(s.lf&&!o.nolf){await ev(()=>$('lf38').querySelector('button').click());continue}await L.step(ev,0);if(!s.on&&!s.pd&&s.md=='map'&&!o.noaq)await ev(()=>{if(mode=='map'&&!mv&&!path.length&&!pending&&!B&&$('win').hidden&&!S.fl.__no)$('goal').click()})}return{ok:0,seen}};
  await set(P=='win');await ev(()=>$('goal').click());let r=await run(P=='lose'?'S.fl.pty==1&&S.fl.ptt':'S.fl.pty==2&&S.fl.ptt',120000);await W(300);
  ck(T+(P=='lose'?'지면 석상 앞에서 사냥꾼이 권한다':'혼자 이기면 사냥꾼이 권한다'),r.ok,await ev(()=>__said.slice(-4)));
  if(P=='lose')ck(T+'석상이 있는 마을이고 말이 차례대로다',await ev(()=>{const i=__said.findIndex(s=>/정신을 차려/.test(s)),j=__said.findIndex(s=>/벅차죠/.test(s));return i>=0&&j>i&&S.map==TR39[S.fl.tr].vm}));
  await set(true);if(P=='lose')await W(1300),await sh('hand');
  r=await run("GD39.has('inv')",60000);ck(T+'손가락을 따라 초대한다',r.ok&&r.seen.length>=2,r.seen);await W(900);ck(T+'채팅·파티 메뉴가 열린다',await ev(()=>MENU38.find(m=>m.id=='chat').on()),await ev(()=>CRW.log.slice(-2).map(e=>e.t)));
  if(P=='lose'){ck(T+'스스로 나가지 않는다',await ev(()=>CRW.ps()[0][2]>999));r=await run("GD39.has('pwin')",120000);ck(T+'함께 그 보스를 이긴다',r.ok)}else{r=await run("GD39.has('pwin')",150000);ck(T+'들판에서 함께 이긴다',r.ok,await ev(()=>S.map))}
  r=await run('S.fl.ptb',60000);ck(T+'헤어지는 말',r.ok,await ev(()=>__said.slice(-2)));
  r=await run("GD39.has('out')",60000);ck(T+'손가락을 따라 내보낸다',r.ok&&await ev(()=>!CRW.ps().length&&!!S.fl.gdo),[r.seen,await ev(()=>[CRW.ps().length,S.fl.gdo,S.fl.gd.out,(GD39.cur()||{}).k,mode,$('win').hidden])]);await W(700);
  ck(T+'바로 신청이 오지는 않는다',await ev(()=>!LRN39.ptReq()&&LRN39.noask()));await ev(k=>{const E=ST40.home(k);S.fl[E.K]++;S.fl[E.K+'s']=0;S.fl[E.K+'p']=0;save();idle();aqUI()},k);r=await run("GD39.has('req')",60000);await W(1500);ck(T+'하나 더 나아간 뒤 신청, 받으면 함께 다닌다',r.ok&&await ev(()=>CRW.ps().length==1&&!LRN39.noask()),r.seen);await ev(()=>{if(AQ.on)aqStop()});await ev(([k])=>{const Q=ST40.home(k).D.list.find(q=>q.id==PB40[k]);Object.assign(Q.b,__b0[k])},[k]);await W(400)}
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
