// 불의 부족 작은 퀘스트 여섯과 오늘의 손님: 레벨이 되면 하나씩 나오고, 퀘스트 창의 「부탁」에서 자동으로 끝까지 된다. 손으로 맡을 때는 고르는 창. 숯콩이가 온이 어깨에 앉는다. 화면은 /tmp/sw/sd_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/sd_${n}.png`});
 await L.start(ev,W,{i:5,lv:8});await ev(()=>{S.fl.gd.evt=1;S.fl.gd.tm=1;S.fl.tmo=1;idle()});await W(1500);await sh('bat');
 // 손으로: 고르는 창과 「다음에」
 await ev(()=>{talkTo(TR39.f.N.fr_elder)});for(let k=0;k<8;k++){await W(300);if(await ev(()=>pending&&pending.children.length==2))break;await ev(()=>{if(pending)pending.children[0].click()})}await sh('ask');await ev(()=>pending.children[1].click());await W(400);ck('다음에 하면 그대로 남는다',await ev(()=>!((S.fl.f2x||{}).fs1)&&[...marks()].some(q=>q[0]=='족장 화롱'&&q[1]=='new')));
 await ev(()=>{sys(questWin)});await W(500);await ev(()=>{const b=[...document.querySelectorAll('#win .q9 .l button')].find(b=>/간식/.test(b.textContent));if(b)b.click()});await W(200);await sh('q');ck('퀘스트 창에 보인다',await ev(()=>/숨겨 둔 간식/.test($('win').textContent)));await ev(()=>$('win').querySelector('.xbtn').click());await W(300);
 for(const id of await ev(()=>FS40.side.map(q=>q.id))){const lv=await ev(id=>{const q=FS40.side.find(q=>q.id==id);while(S.hero.lv<q.lv)gain(S.hero,need(S.hero.lv)-S.hero.xp);for(const p of S.pets)while(p.lv<S.hero.lv-1)gain(p,need(p.lv)-p.xp);S.hero.pts=0;healAll();return S.hero.lv},id);
  await ev(id=>aqStart('k_'+id),id);let pic=0,t=Date.now(),ok=0;while(Date.now()-t<70000){await W(150);const q=await ev(id=>[S.fl.f2x[id]|0,AQ.on,!$('dlg').hidden&&!B&&S.fl.f2x[id]==1,!!B,$('log').innerText.slice(0,30)],id);if(q[2]&&!pic){pic=1;await sh(id)}if(q[0]==3){ok=1;break}await ev(()=>{if(resShut)resShut(1)});if(!q[1]&&!q[3]&&await ev(()=>mode=='map'&&!pending)){await ev(id=>aqStart('k_'+id),id);pic=pic||0}}
  ck(`${id} 끝까지 (Lv${lv})`,ok,Math.round((Date.now()-t)/1000)+'초');await W(500)}
 // 오늘의 손님
 ck('손님이 와 있다',await ev(()=>!ST40.f.guest.hide()));await ev(()=>{if(AQ.on)aqStop();S.x=S.fx=18;S.y=S.fy=23;S.map='fr_vil';idle()});await W(900);await sh('guest');const s0=await ev(()=>S.sh);await ev(()=>aqStart('k_guest'));for(let k=0;k<80&&!await ev(()=>S.fl.f2g==today());k++)await W(200);ck('달래면 상을 받고 오늘은 돌아간다',await ev(s=>S.sh>s&&ST40.f.guest.hide(),s0));await W(700);await sh('guest2');
 ck('손님 여덟 모두 그림이 있다',await ev(()=>FS40.guest.list.every(q=>SP[q[0]]&&q[2][q[3]])));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
