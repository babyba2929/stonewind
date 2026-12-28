module.exports=async(ev,p,W)=>{await ev(()=>{S.fl.mu38=1;S.fl.hcs=1;S.fl.rlg=1;S.fl.crt=1;S.fl.hea=1;S.fl.eas=1;S.pets=[mk('leaf',12)];S.act=0;S.q=2;S.ao={sk:1,herb:1,tame:0,bt:0,cap:1};S.hero.lv=12;S.map='grass';healAll();S.bs=2;window.wild0=wild});
 const lab=()=>p.evaluate(()=>document.getElementById('auto').textContent);
 // 포획이 계속 실패해도 펫이 죽이지 않는다
 await ev(()=>{S.ao.bt=1;S.ao.cap=1;window.__h=[];const f=[mk('pond',1)];window.__f=f;const r=capRate;window.__n=0;const h=autoHero;autoHero=al=>{const a=h(al);__h.push(a.t+f[0].hp);return a};window.__R=Math.random;Math.random=()=>__h.length<6?.97:.01;window.__r=0;(async()=>{__r=await battle(f,false,{noenc:1})})()});
 for(let i=0;i<150&&!(await ev(()=>__r&&!B));i++){await W(250);await ev(()=>{const x=document.querySelector('#win button');if(x&&!$('win').hidden)x.click()})}
 console.log(await ev(()=>{Math.random=__R;return __h.join(' ')+' → '+__r+' '+S.pets.map(q=>q.id+q.lv)}));
 // 전투 중 끄기
 await ev(()=>{(async()=>{await battle([mk('ppul',12)],false,{noenc:1})})()});await W(1500);await ev(()=>autoTap());await W(2500);console.log('전투 중 끔',await lab(),await ev(()=>!!document.querySelector('.au2')+' 명령창 '+!!pending))};
