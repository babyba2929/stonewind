// 첫 포획: 자동 전투를 켜 두어도 직접 하게 되고, 세게 쳐도 쓰러지지 않는다
module.exports=async(ev,p,W)=>{await ev(()=>{S.fl.mu38=1;S.fl.hcs=1;S.fl.rlg=1;S.fl.crt=1;S.fl.hea=1;S.fl.eas=1;S.pets=[];S.q=1;S.ao.bt=1;S.hero.a=[0,999,0,0];healAll()});
 await ev(()=>{S.safe=0;window.__r=0;const f=wild(MAPS.grass);window.__f=f;sys(async()=>{__r=await battle(f,false,{noenc:1})})});
 const click=async t=>{for(let i=0;i<50;i++){if(await ev(t=>{const b=pending&&[...pending.children].find(x=>x.textContent.includes(t));if(b){b.click();return 1}},t))return 1;await W(200)}return 0};
 for(let i=0;i<50&&!(await ev(()=>!!pending));i++)await W(200);console.log('자동 켠 채 직접 명령',await ev(()=>B.man),'상대',await ev(()=>__f.length));
 await click('공격');await W(300);await ev(()=>{if(pending&&!pending.textContent.includes('포획'))pending.children[0].click()});
 for(let i=0;i<40&&!(await ev(()=>!!pending));i++)await W(200);console.log('세게 친 뒤 남은 체력',await ev(()=>__f.map(f=>f.hp).join()));
 await ev(()=>{window.__m=Math.random;Math.random=()=>0});await click('포획');await W(300);await ev(()=>{if(pending&&!pending.textContent.includes('공격'))pending.children[0].click()});
 for(let i=0;i<60&&!(await ev(()=>__r));i++){await W(250);await ev(()=>{const x=document.querySelector('#win button');if(x&&!$('win').hidden)x.click()})}await ev(()=>Math.random=__m);console.log('펫',await ev(()=>S.pets.map(q=>q.id+' Lv'+q.lv).join()),'결과',await ev(()=>__r))};
