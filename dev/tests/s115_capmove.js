// 포획 모션: 다가가기, 손 뻗기, 따라오기, 실패/성공. 걷는 주인공, 탄 주인공, 펫이 없을 때
module.exports=async(ev,p,W)=>{await ev(()=>{S.fl.mu38=1;S.fl.hcs=1;S.fl.rlg=1;S.fl.crt=1;S.fl.hea=1;S.fl.eas=1;S.q=2;S.hero.lv=12;S.map='grass';S.bs=1;S.ao.bt=0;window.__R=Math.random});
 const run=async(tag,ok,pets,ride)=>{await ev(([pets,ride])=>{S.pets=pets.map(k=>mk(k,12));S.act=0;S.ride=!!ride;healAll();window.__r=0;const f=window.__f=[mk('pond',1),mk('ppul',3)];(async()=>{__r=await battle(f,false,{noenc:1})})()},[pets,ride]);
  for(let i=0;i<50&&!(await ev(()=>!!pending));i++)await W(200);await W(900);
  await ev(ok=>{const c=capRun;window.__c0=c;capRun=(t,o)=>{window.__t0=performance.now();return c(t,ok)};Math.random=()=>ok?.001:.96},ok);
  const press=t=>ev(t=>{const b=[...pending.children].find(x=>x.textContent.includes(t))||pending.children[0];b.click()},t);
  await press('포획');await W(150);await press('퐁당');await W(100);
  for(let i=0;i<200;i++){if(await ev(()=>!!window.__t0))break;if(await ev(()=>!!pending))await press('방어');await W(20)}
  const T=[250,640,1200,1650,2050,2900];for(let i=0;i<T.length;i++){const n=await ev(()=>performance.now()-__t0);if(T[i]>n)await W(T[i]-n);await p.screenshot({path:`/tmp/sw/cm_${tag}_${i}.png`})}
  console.log(tag,await ev(()=>JSON.stringify({cm:!!B.cm,펫:S.pets.map(q=>q.id).join()})));
  await ev(()=>{Math.random=__R;capRun=__c0;window.__t0=0;S.hero.a=[0,300,0,300]});await W(3500);await ev(()=>{S.bs=3;__f.forEach(f=>f.hp=Math.min(f.hp,1));B&&(B.man=0);S.ao.bt=1;S.ao.cap=0;autoKick()});for(let i=0;i<220&&!(await ev(()=>__r&&!B));i++){await W(200);await ev(()=>{const x=document.querySelector('#win button');if(x&&!$('win').hidden)x.click()})}
  await ev(()=>{S.ao.bt=0;S.bs=1;AUTO.on=false;S.hero.a=[0,0,0,0]});console.log(tag,'끝',await ev(()=>__r+' '+S.pets.map(q=>q.id)))};
 await run('fail',false,['leaf']);await run('ok',true,['leaf']);await run('ride',true,['sand'],1);await run('first',true,[])};
